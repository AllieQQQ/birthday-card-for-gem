// Model origins are at floor level. All positions here and in the planner
// use the unrotated house coordinates, including both ends of the stair.
function makeHousehold(T,S,house,print){
  const family=new T.Group(),members=[];
  house.scene.add(family);
  family.name="Residents";
  const ignore=()=>{};
  function add(id,body){
    const human=id==='girl',leo=id==='leo',rig=new T.Group();
    const root=body.root;
    const shade=S.shade(rig,0,.009,0,human?.79*homeSize.ratio:.57,human?.53*homeSize.ratio:.81,.56);
    const contact=S.shade(rig,0,.008,.012,human?.44*homeSize.ratio:.36,human?.37*homeSize.ratio:.57,.47);
    contact.material.color.set(0x421c0d);shade.material.color.set(0x663020);
    // A separate small contact shadow fades as each toe leaves the ground.
    const prints=human?[]:body.legs.map(()=>{
      const mark=S.shade(rig,0,.003,0,.161,.19,.46);
      mark.material.color.set(0x53260f);
      return mark;
    });
    rig.add(root);family.add(rig);
    rig.traverse(o=>{
      if(!o.isMesh)return;
      // Only carvings receive taps. Leave the shadows click-through.
      if(human&&o!==shade&&o!==contact)o.userData.partner=true;
      else if(!human&&o!==shade&&o!==contact&&!prints.includes(o))o.userData.pet=id;
      else o.raycast=ignore;
      for(const m of [].concat(o.material)){
        if(!m.isMeshStandardMaterial)continue;
        if(!o.geometry.attributes.woodShadow)o.geometry.setAttribute('woodShadow',
          new T.BufferAttribute(new Uint8Array(o.geometry.attributes.position.count),1,true));
        m.defines.CARVED_WOOD=1;m.onBeforeCompile=print.paint;
      }
    });
    const who={id,human,leo,body,rig,root,shade,contact,render};
    members.push(who);
    function render(time,p,o,ground=p.y){
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.a;
      body.pose(time,o);
      const air=Math.max(0,p.y-ground);
      const floor=o.ride?o.ride.onFloor||0:1;
      const dim=(1-Math.min(.85,air*1.9))*(human?(1-.9*(o.sit||0)):1);
      for(let i=0;i<prints.length;i++){
        const mark=prints[i],leg=body.legs[i],pad=leg.foot.position;
        const lift=leg.air||Math.min(1,Math.max(0,pad.y/36));
        const height=o.pads?pad.y-lift*32:0;
        const heightFade=floor*Math.max(0,1-air*6);
        mark.material.opacity=.54*(1-.94*lift)*(1-(o.side||0))*heightFade;
        mark.visible=mark.material.opacity>.015;
        mark.position.set(.001*pad.x,.003+.001*height,.001*pad.z+.012);
      }
      const rest=o.sit||0;
      const widen=(o.side||0)*.22;
      for(const s of [contact,shade]){
        s.position.y=ground-p.y+(s===contact?.007:.009);
        s.material.opacity=floor*dim*(s===contact?.49:.50);
        if(!human)s.scale.set(1+widen,1-.31*rest+.07*(o.lie||0),1);
      }
    }
    return who;
  }
  function mount(rail){return makeStairLift(T,family,rail)}
  function prepare(){
    if(!members.length)add('girl',makeHouseGirl(T));
    else if(members.length<3)add(members.length===1?'whiskey':'leo',makeHouseCat(T,members.length===2));
    return members.length===3;
  }
  return {family,members,prepare,mount,build(){while(!prepare()){}return members}};
}
