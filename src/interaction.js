  // Standing waypoints are in the floor's plan. The final seat position is
  // measured from the actual cushion, after a chair has been pulled out.
  const places={
    vanitySeat:{height:.444,edge:.107, approach:[.142,.668],camera:-2.48},
    dining:    {height:.424,edge:.15,  approach:[-.96,-1.42],camera:.47, pull:[.166,.204,.55]},
    deskChair: {height:.484,edge:-.15, approach:[1.68,-1.94],camera:1.19,pull:[.02,.382,-.33]},
    armchair:  {height:.50, edge:.35,  approach:[-.18,-1.72],camera:.34},
    sofa:      {height:.636,edge:.85,  approach:[-1.16,2.50],camera:PI-.48,x:.19},
    bench:     {height:.726,edge:.57,  approach:[-2.29,1.47],camera:1.77,x:.045}
  };
  let rest=null,pending=null,mousePoint=null,lastPick=-1;
  function moveChair(q,v){
    if(!q.pull)return;
    const g=q.group,p=q.pull;
    g.position.copy(q.home);
    g.position.x+=p[0]*v;g.position.z+=p[1]*v;
    g.rotation.y=q.originalYaw+p[2]*v;
    g.updateWorldMatrix(true,true);
  }
  function requestSeat(f){
    if(rest){
      if(f.id===rest.kind)return stand();
      return stand(()=>requestSeat(f));
    }
    if(pending===f){pending=null;trip=[];onArrival=null;return}
    residents?.yieldSeat(f.id);
    const spec=places[f.id], [x,z]=spec.approach;
    // Pull the writing chair clear of the edges of any open desk drawers.
    if(f.id==='vanitySeat')for(const d of house.fixtures.values())if(d.id.startsWith('vanity-'))d.goal=0;
    if(f.id==='deskChair'){
      for(const d of house.fixtures.values())if(d.id.startsWith('desk-'))d.goal=0;
    }
    const g=f.group,originalYaw=g.rotation.y,home=g.position.clone();
    const parentTurn=f.id==='dining'?42*PI/180:0;
    const pull=spec.pull?.slice();
    if(pull){
      const [dx,dz]=pull;
      pull[0]=dx*cos(parentTurn)-dz*sin(parentTurn);
      pull[1]=dx*sin(parentTurn)+dz*cos(parentTurn);
    }
    const q={...spec,group:g,kind:f.id,home,originalYaw,pull};
    moveChair(q,1);
    q.end=nav.local(g.localToWorld(S.V(spec.x||0,0,spec.edge)));
    q.yaw=originalYaw+parentTurn+(pull?.[2]||0)+(f.id==='deskChair'?PI:0);
    if(f.id==='vanitySeat')q.yaw=-nav.layout.vanity*PI/180;
    if(f.id==='armchair')q.yaw+=2*PI/180;
    moveChair(q,0);
    q.start={x,z};q.front={x:q.end.x+.259*sin(q.yaw),z:q.end.z+.259*cos(q.yaw)};
    if(q.kind==='deskChair')q.front={x:1.64,z:-2.398};
    if(q.kind==='vanitySeat')q.front={x:.186,z:.877};
    if(q.kind==='sofa')q.front.z=2.706;
    if(q.kind==='bench')q.front={x:q.end.x+.31*sin(q.yaw),z:q.end.z+.31*cos(q.yaw)};
    wantYaw=azimuth+spec.camera;wantPitch=-.045;zoom=.87+.14*narrow();
    goTo(q.start,()=>{
      pending=null;rest=q;q.v=q.sit=0;q.dir=1;q.origin=hero.rotation.y;
      q.time=q.kind==='sofa'?1.98:q.pull?1.77:1.42;
      q.face=azimuth+atan2(q.front.x-x,q.front.z-z);
      wave=lookBack=-10;speed=0;
      showAction(stand,'起身');
    });
    if(!rest&&onArrival)pending=f;
  }
  function stand(then){
    if(!rest)return;
    rest.dir=-1;rest.then=typeof then==='function'?then:null;
  }
  function seatFrame(dt){
    const q=rest;
    const dx=joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA');
    const dz=joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW');
    if(hypot(dx,dz)>.075)stand();
    const v=clamp(q.v+q.dir*dt*(reduced.matches?1.55:1)/q.time);
    const walk=smooth(q.pull?.11:0,.49,v),face=smooth(.30,.61,v);
    const sit=smooth(.518,1,v),back=smooth(.36,.98,sit);
    const x=mix(mix(q.start.x,q.front.x,walk),q.end.x,back);
    const z=mix(mix(q.start.z,q.front.z,walk),q.end.z,back);
    const p=nav.local(H);
    if(residents&&residents.contacts.fraction(p.x,p.z,p.y,x-p.x,z-p.z)<1){
      q.held=(q.held||0)+dt;speed=0;
      if(q.held>2.5&&q.dir>0)stand();
      if(q.held>.28)residents.yieldSeat(q.kind);
      interiorCamera(dt);return;
    }
    q.held=0;q.sit=sit;q.v=v;
    moveChair(q,smooth(0,.33,v));
    const next=nav.world(x,z),d=hypot(H.x-next.x,H.z-next.z);
    project(x,z,up?3.29:rug(x,z)*(1-walk));
    const a=q.origin+arc(q.origin,q.face)*smooth(0,.21,v);
    hero.rotation.y=a+arc(a,azimuth+q.yaw)*face;
    speed=clamp(d/max(.0001,dt*1.86));
    if(v<.518)boy.animate(t,dt,speed,'walk');
    else boy.animate(t,dt,0,'sit',sit,1,q);
    interiorCamera(dt);
    if(q.dir<0&&v===0){
      rest=null;speed=0;houseAction();q.then?.();
    }
  }
  function operate(f){
    if(!f||f.up!==up)return;
    if(places[f.id]){requestSeat(f);return}
    if(f.id==='bed'){openBed();return}
    if(f.pluck){f.pluck();residents?.fixture(f);return}
    if(f.id==='perch'){house.bumpToys?.(1.6);residents?.fixture(f);return}
    if(f.toggle){f.goal=1-f.goal;return}
    if(rest?.kind==='vanitySeat'&&f.id.startsWith('vanity-')){
      stand(()=>operate(f));return;
    }
    if(rest&&rest.kind==='deskChair'&&f.id.startsWith('desk-')){
      stand(()=>operate(f));return;
    }
    if(pending===f){trip=[];pending=null;onArrival=null;return}
    const p=nav.local(H);
    const clear=(x,z)=>!f.limits.some(b=>b.dist(x,z)<.26);
    if(!f.goal&&!clear(p.x,p.z)){
      if(rest){stand(()=>operate(f));return}
      // Make space for the handle without letting an opening door push
      // the player through a wall. Walk around neighbouring obstacles.
      const a=atan2(-p.x,-p.z);
      for(let i=1;i<=13;i++)for(const sign of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
        const x=p.x+.11*i*sin(a+sign*PI/6),z=p.z+.11*i*cos(a+sign*PI/6);
        if(nav.blocked(x,z,up)||!clear(x,z))continue;
        goTo({x,z},()=>operate(f));
        if(onArrival){pending=f;return}
      }
      return;
    }
    if(!rest){trip=[];onArrival=null;pending=null}
    f.goal=1-f.goal;residents?.fixture(f);house.setSweep();
  }
  // Use the same ray for the hover cursor, a tap, and a click. Only an
  // actual visible hit counts, so there are no hidden wall-sized buttons.
  function furnishing(raycaster,onlyHover=false){
    const hits=raycaster.intersectObjects([portalGroup,house.scene,hero,heart],true);
    // Tapping the visible recess where a door was originally closed
    // also works from the side, even when its swung-out panel is edge on.
    let mouth=null,first=Infinity;
    for(const f of house.fixtures.values()){
      if(!f.goal||!f.recess||f.up!==up)continue;
      const {inv,box,world}=f.recess,local=raycaster.ray.clone().applyMatrix4(inv);
      const v=local.intersectBox(box,S.V());
      if(!v)continue;
      const depth=v.applyMatrix4(world).distanceTo(raycaster.ray.origin);
      if(depth<first){mouth=f;first=depth}
    }
    let boyHit=false;
    for(const hit of hits){
      let obj=hit.object,owner=null;
      if(obj.userData.pet||obj.parent===heart){
        if(petAvailable()&&!boyHit){
          const id=obj.userData.pet;
          return {pet:id||'heart',action:id?()=>openPet(id):()=>{openPet();pickPet('heart')}};
        }
        continue;
      }
      if(obj.userData.partner){
        if(bedtime&&bedtime.menu===false)return {action:momentPrompt};
        if((readyForTwo()||pair)&&!boyHit)return {action:momentPrompt};
        continue;
      }
      if(obj.material.transparent&&!obj.material.depthWrite)continue;
      while(obj&&obj!==portalGroup&&obj!==hero&&obj!==house.staircase&&obj!==house.scene){
        if(obj.userData.fixture)owner=house.fixtures.get(obj.userData.fixture);
        obj=obj.parent;
      }
      if(obj===hero){
        boyHit=hero.visible;
        if(boyHit&&bedtime)return {owner:house.fixtures.get('bed')};
        if(boyHit&&rest)return {owner:house.fixtures.get(rest.kind)};
        continue;
      }
      if(mouth&&first<hit.distance-.005)return {owner:mouth};
      if(owner&&owner.up===up)return {owner};
      const p=nav.local(hit.point);
      if(obj===portalGroup&&!up)return {action:goOut};
      if(obj===house.staircase||throughBalusters(raycaster.ray,hit.distance)||
         (up&&p.x>.81&&p.z<-.38&&p.z> -1.91&&p.y<4.16)||
         (!up&&p.x>2.96&&p.z>.42&&p.z<1.18&&p.y<.3))return {action:takeStairs};
      if(boyHit)return {action:greet};
      if(!onlyHover&&p.y>=3.29*up-.02&&p.y<=3.29*up+.075)return {floor:p,action:()=>goTo(p)};
      break;
    }
    return boyHit?{action:greet}:{};
  }
  function setHoverCursor(interactive){
    const cursor=interactive?'pointer':'';
    if(canvas.style.cursor!==cursor)canvas.style.cursor=cursor;
  }
  function clearHover(){mousePoint=null;setHoverCursor(false)}
  const sightRay=new T.Raycaster();
  function hoverFurniture(){
    if(!mousePoint||!indoors||sequence||steps||drag)return;
    if(!mousePoint.dirty&&t-lastPick<.21)return;
    if(t-lastPick<.066)return;
    lastPick=t;mousePoint.dirty=false;
    sightRay.setFromCamera(mousePoint,cam);
    const {owner,action}=furnishing(sightRay,true);
    setHoverCursor(owner||action);
  }
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||drag||!indoors||sequence||steps)return;
    const r=canvas.getBoundingClientRect();
    mousePoint=new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
    mousePoint.dirty=true;
  });
  canvas.addEventListener('pointerleave',clearHover);
  canvas.addEventListener('pointerdown',clearHover);
  function resetFurniture(){
    if(rest)moveChair(rest,0);
    rest=pending=null;clearHover();lastPick=-1;
    if(roomReady)house.resetParts();
  }
