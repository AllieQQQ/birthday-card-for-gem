// The same object is the visible surface, ray-cast target and mechanism.
// Keep each hinge or drawer separate from static floor batches.
const fixtures=new Map(),parts=new Set(),sweeps=[[],[]];
const deskLight={value:1},sconceLight={value:1},worldToRoom={value:new T.Matrix4()};
function movingPart(g){parts.add(g);return g}
function feature(id,group,apply,{initial=0,toggle=false,duration=id==='wardrobe'?.84:.54}={}){
  if(fixtures.has(id))throw Error('Duplicate furniture: '+id);
  const f={id,group,apply,up:level===topStory?1:0,value:initial,goal:initial,
    initial,toggle,duration,limits:[]};
  group.userData.fixture=id;
  fixtures.set(id,f);movingPart(group);
  return f;
}
function bindLamp(g,dome,chain){
  if(dome)dome.material.emissive.setHex(0x14250a);
  const halo=texture(128,128,(c,w,h)=>{
    const r=c.createRadialGradient(64,64,1,64,64,64);
    r.addColorStop(0,'#ffffefba');r.addColorStop(.38,'#ffde8090');r.addColorStop(1,'#ffe3ab00');
    c.fillStyle=r;c.fillRect(0,0,w,h);
  });
  const fade=new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,transparent:true,
    blending:T.AdditiveBlending,color:0xffb663,opacity:.23}));
  g.add(fade);fade.raycast=()=>{};
  if(chain){fade.position.set(0,1.788,.517);fade.scale.set(.9,.74,1)}
  else{fade.position.set(0,.346,.07);fade.scale.set(.53,.38,1)}
  const light=chain?sconceLight:deskLight;
  feature(chain?'wallLamp':'lamp',g,v=>{
    light.value=v;fade.material.opacity=.26*v;
    if(chain){
      const tug=Math.sin(pi*v);
      chain.scale.y=1+.13*tug;chain.rotation.z=.19*tug*Math.cos(pi*v);
    }
    g.traverse(o=>{
      if(!o.isMesh||!o.material.emissive?.getHex())return;
      if(chain){
        o.material.color.setHex(0xffedd5).multiplyScalar(.42+.58*v);
        o.material.emissiveIntensity=.7*v;
        return;
      }
      const shade=o.material.emissive.getHex()===0x14250a;
      o.material.color.setHex(shade?0x81ad4e:0xffefd5).multiplyScalar((shade?.38:.28)+(shade?.68:.72)*v);
      o.material.emissiveIntensity=v*(shade?1.22:1.15);
    });
  },{toggle:true,initial:1,duration:chain?.49:.28});
}
function finishParts(){
  scene.updateWorldMatrix(true,true);
  worldToRoom.value.copy(scene.matrixWorld).invert();
  // Work in the actual piece's coordinates. The swept footprint accounts
  // for a rotating handle as well as the open face of the cupboard.
  function bounds(g){
    const inv=g.matrixWorld.clone().invert(),mat4=new T.Matrix4(),box=new T.Box3();
    g.traverse(m=>{
      if(!m.isMesh||m.material.transparent)return;
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
      box.union(m.geometry.boundingBox.clone().applyMatrix4(mat4.multiplyMatrices(inv,m.matrixWorld)));
    });
    return box;
  }
  for(const f of fixtures.values()){
    const g=f.group;
    if(!f.apply)continue;
    // Switches and book leaves stay inside their existing footprint.
    if(f.toggle){f.apply(f.initial);continue}
    const children=f.id==='wardrobe'?[...parts].filter(m=>m!==g&&g.getObjectById(m.id)):[g];
    for(const piece of children){
      f.apply(0);g.updateWorldMatrix(true,true);
      const box=bounds(piece),c=box.getCenter(V()),s=box.getSize(V());
      if(box.isEmpty())continue;
      if(piece===g){
        const slot=box.clone();
        slot.max.z-=.055;slot.min.z=slot.max.z-.022;
        f.recess={box:slot,world:g.matrixWorld.clone(),inv:g.matrixWorld.clone().invert()};
      }
      const local=new T.Matrix4();
      for(let k=1;k<=5;k++){
        f.apply(k/5);g.updateWorldMatrix(true,true);
        local.multiplyMatrices(worldToRoom.value,piece.matrixWorld);
        const center=c.clone().applyMatrix4(local),e=local.elements;
        const yaw=Math.atan2(e[8],e[10]),sn=Math.sin(yaw),cs=Math.cos(yaw);
        const w=s.x/2,d=s.z/2,top=center.y+s.y*.5-f.up*3.29;
        f.limits.push({top,dist(x,z){
          x-=center.x;z-=center.z;
          return Math.hypot(Math.max(0,Math.abs(cs*x-sn*z)-w),Math.max(0,Math.abs(sn*x+cs*z)-d));
        }});
      }
    }
    f.apply(0);g.updateWorldMatrix(true,true);
  }
}
function setSweep(){
  sweeps[0].length=sweeps[1].length=0;
  for(const f of fixtures.values())if(f.value>0||f.goal)sweeps[f.up].push(...f.limits);
}
function resetParts(){
  for(const f of fixtures.values()){
    f.goal=f.value=f.initial;
    f.bounce?.(2);
    f.apply?.(f.value);
  }
  setSweep();
}
function advanceParts(dt){
  let changed=false;
  for(const f of fixtures.values()){
    f.bounce?.(dt);
    if(f.goal===f.value)continue;
    const delta=dt/f.duration;
    f.value=f.goal?Math.min(1,f.value+delta):Math.max(0,f.value-delta);
    const u=f.value;
    f.apply(u*u*(3-2*u));
    if(u===0)changed=true;
  }
  if(changed)setSweep();
}
