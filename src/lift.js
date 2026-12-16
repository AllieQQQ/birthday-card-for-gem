// The stair index is shared by the joinery, rail, carriage and passenger.
// X along the rim points downhill, +Z across the steps into the open lane.
function kittenRail(house){
  const {sin,cos,PI,max,min,atan2,hypot}=Math;
  const first=.84,last=18.06,perch=2.336,rise=3.29/19;
  function ease(a,b,x){
    const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t);
  }
  function at(i){
    const angle=min(15,max(0,i))*PI/30;
    const yaw=angle-PI/2;
    const s=.251-.003*ease(1.84,.35,i)+.022*ease(17.35,18.7,i);
    const [x,,z]=house.stairAt(i,s);
    const [rx,,rz]=house.stairAt(i,.429-.034*ease(1.82,.25,i));
    // Ease the incline into short level stops. Keep the underside above
    // the next two nosings, including the slightly deeper curved steps.
    const y=.518+rise*i+.018*ease(12,15,i)-.056*ease(1.73,.64,i)-.082*ease(17.15,18.35,i);
    return {x,y,z,rx,rz,ry:y-.275+.051*ease(2.96,.82,i)+.043*ease(16.38,last,i),yaw,i};
  }
  const rail={first,last,perch,at,stairAt:house.stairAt};
  return rail;
}

// Keep this one visible lift independent of the two articulated cats.
function makeStairLift(T,parent,rail){
  const {sin,cos,PI,atan2,hypot}=Math, V=(...v)=>new T.Vector3(...v);
  const group=(p,x=0,y=0,z=0)=>{
    const g=new T.Group();p.add(g);g.position.set(x,y,z);return g;
  };
  const root=group(parent);root.name='Bamboo stair lift';
  const station=group(root),truck=group(root),pivot=group(truck);
  const {at,first,last}=rail;
  function paint(color,metalness=.18,roughness=.41){
    return new T.MeshStandardMaterial({color,metalness,roughness});
  }
  const aged=paint(0x995526,.38),gold=paint(0xf0ad4e,.36,.29),
    honey=paint(0xc47e36,.36,.3),light=paint(0xffda84,.26,.33),
    dark=paint(0x683818),iron=paint(0x754426,.42,.38),oak=paint(0xb67034,.04,.62);
  function add(p,g,m,x=0,y=0,z=0){
    const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o;
  }
  function axle(p,m,x,y,z,r,l){
    const o=add(p,new T.CylinderGeometry(r,r,l,20),m,x,y,z);o.rotation.x=PI/2;return o;
  }
  function line(p,m,a,b,r){
    const middle=a.clone().lerp(b,.5),length=a.distanceTo(b);
    const o=add(p,new T.CylinderGeometry(r,r,length,12),m,...middle.toArray());
    o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o;
  }
  function plate(p,m,w,h,d,r,x,y,z){
    const shape=new T.Shape(),a=w/2,b=h/2;
    shape.moveTo(-a+r,-b);shape.lineTo(a-r,-b);shape.quadraticCurveTo(a,-b,a,-b+r);
    shape.lineTo(a,b-r);shape.quadraticCurveTo(a,b,a-r,b);shape.lineTo(-a+r,b);
    shape.quadraticCurveTo(-a,b,-a,b-r);shape.lineTo(-a,-b+r);shape.quadraticCurveTo(-a,-b,-a+r,-b);
    return add(p,new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:4}),m,x,y,z-d/2);
  }
  const trackPoint=(i,up=0,offset=0)=>{
    const p=at(i);return V(p.rx+sin(p.yaw)*offset,p.ry+up,p.rz+cos(p.yaw)*offset);
  };
  const start=first-.50,end=last+.53;
  // A shadowed bronze race and a fine brass bead down the outer lip.
  for(const [dy,off,r,m] of [[0,0,.021,aged],[.011,.014,.007,gold],[-.012,.013,.005,honey],[0,.020,.003,iron]]){
    const path=Array.from({length:91},(_,k)=>trackPoint(start+(end-start)*k/90,dy,off));
    add(station,new T.TubeGeometry(new T.CatmullRomCurve3(path,false,'catmullrom'),156,r,9,false),m);
  }
  for(let k=0;k<=18;k++){
    const i=k===0?.31:k===18?18.25:k+.48;
    const p=at(i),post=rail.stairAt(i,.5+.11*Math.max(0,i-18));
    const q=trackPoint(i,0,-.013),v=V(post[0],p.ry,post[2]);
    line(station,aged,v,q,.021);
    line(station,honey,v,q.clone().lerp(v,.43),.028);
    const pinch=group(station,p.rx,p.ry,p.rz);
    pinch.rotation.y=p.yaw;
    const a=at(i-.06),b=at(i+.06);
    const collar=group(pinch);collar.rotation.z=-atan2(b.ry-a.ry,hypot(b.rx-a.rx,b.rz-a.rz));
    add(collar,new T.BoxGeometry(.037,.054,.036),honey,0,0,-.009);
    axle(collar,gold,0,0,.012,.009,.007);
  }
  for(const i of [start,end]){
    const q=trackPoint(i);
    add(station,new T.SphereGeometry(.032,14,10),gold,q.x,q.y,q.z);
  }
  // Riveted brass rollers run on the cabin side of the curved rail.
  plate(pivot,iron,.213,.061,.019,.027,0,0,.034);
  const wheels=[];
  for(const s of [-1,1]){
    const wheel=group(pivot,s*.074,0,.053);
    axle(wheel,dark,0,0,-.004,.038,.028);
    axle(wheel,gold,0,0,.009,.035,.012);
    axle(wheel,aged,0,0,.016,.028,.006);
    axle(wheel,honey,0,0,.018,.024,.005);
    axle(wheel,light,0,0,.023,.013,.008);
    axle(wheel,aged,0,0,.027,.006,.002);
    axle(wheel,light,0,.021,.022,.0035,.004);
    wheels.push(wheel);
  }
  // The level link turns at the large pin independently of the wheel truck.
  // The shank reaches to the middle of the shelf. The pin stays on
  // the rail even where the lateral offset changes at the newel.
  const shank=plate(truck,oak,.071,.144,.044,.024,0,.050,.107);
  axle(truck,aged,0,0,.065,.023,.071);
  axle(truck,aged,0,0,.128,.023,.01);
  axle(truck,gold,0,0,.135,.019,.009);
  axle(truck,light,0,0,.142,.011,.007);
  const bed=group(truck),basket=makeBambooCradle(T);
  bed.add(basket);basket.scale.set(.953,1,.82);
  const sole=add(bed,new T.CylinderGeometry(1,.94,.032,42),oak,0,-.084,0);
  sole.scale.set(.194,1,.129);
  plate(bed,oak,.108,.04,.145,.012,0,-.112,-.053);
  // Merge fixed details, keeping only the two roller rotations and pitch live.
  function batch(p){
    const pos=[],rgb=[],nor=[],index=[];
    const normal=new T.Matrix3(),pt=V();
    p.updateWorldMatrix(true,true);
    const inv=p.matrixWorld.clone().invert(),mat=new T.Matrix4();
    p.traverse(o=>{
      if(!o.isMesh)return;
      mat.multiplyMatrices(inv,o.matrixWorld);normal.getNormalMatrix(mat);
      const g=o.geometry,{position:v,normal:n}=g.attributes,base=pos.length/3;
      for(let k=0;k<v.count;k++){
        pt.fromBufferAttribute(v,k).applyMatrix4(mat);pos.push(pt.x,pt.y,pt.z);
        pt.fromBufferAttribute(n,k).applyMatrix3(normal).normalize();nor.push(pt.x,pt.y,pt.z);
        const c=o.material.color;rgb.push(c.r,c.g,c.b);
      }
      for(let k=0;k<(g.index?g.index.count:v.count);k++)index.push(base+(g.index?g.index.getX(k):k));
      g.dispose();
    });
    p.clear();
    const g=new T.BufferGeometry();
    for(const [name,data] of [['position',pos],['normal',nor],['color',rgb]])g.setAttribute(name,new T.Float32BufferAttribute(data,3));
    g.setIndex(index);add(p,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.40,metalness:.23}));
  }
  batch(station);for(const w of wheels)batch(w);
  truck.remove(pivot,bed);batch(truck);truck.add(pivot,bed);
  root.traverse(o=>{o.raycast=()=>{}});
  let previous=-1,angle=0;
  function move(i){
    if(i===previous)return;
    const p=at(i),a=at(i-.2),b=at(i+.2);
    truck.position.set(p.rx,p.ry,p.rz);truck.rotation.y=p.yaw;
    pivot.rotation.z=-atan2(b.ry-a.ry,hypot(b.rx-a.rx,b.rz-a.rz));
    const clearance=p.y-p.ry;
    bed.position.set(0,clearance,hypot(p.rx-p.x,p.rz-p.z));
    shank.scale.y=(clearance-.099)/.127;
    shank.position.y=.072*shank.scale.y-.022;
    if(previous>=0){
      const q=at(previous);
      angle+=Math.sign(i-previous)*hypot(p.rx-q.rx,p.ry-q.ry,p.rz-q.rz)/.038;
      for(const o of wheels)o.rotation.z=angle;
    }
    previous=i;
  }
  move(rail.perch);return move;
}
