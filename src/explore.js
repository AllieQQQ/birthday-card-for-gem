  // A single world, camera and articulated traveller, including the moments
  // when the lens and the traveller are on opposite sides of the threshold.
  const house=makeHouse(T,day,cake),nav=house.map;
  const {doorZ,baseY,azimuth,portal,portalGroup}=house;
  const stairAt=house.stairAt,stepHeight=3.29/19;
  let cast=null,residents=null;
  let indoors=false,up=0,sequence=null,steps=null,trip=[],onArrival=null;
  let boom=2.55,closeView=0,stairAim=0,roomDetail=0;
  let sawRear=false,roomReady=false;
  function prepareHome(){
    if(!roomReady){house.build();roomReady=true}
  }
  const project=(x,z,y)=>H.copy(nav.world(x,z,y));
  const rug=(x,z)=>.038*(1-smooth(.94,1.02,hypot(x/1.83,z/1.309)));
  const ground=(x,z)=>baseY+.01+.044*(1-smooth(.91,1.08,hypot(x/.695,(z-doorZ)/.805)));
  const backOfCake=()=>!deck&&H.z<doorZ+1.14&&abs(H.x)<5.5;
  const atArch=()=>!deck&&H.z<doorZ+.1&&abs(H.x)<1.48&&H.z>doorZ-2.54;
  const foot=()=>nav.landing[up];
  const portalStep=()=>nav.local({x:-.145,y:baseY,z:doorZ+1.56});
  const range=(p,q)=>hypot(p.x-q.x,p.z-q.z);
  function resetHome(){
    resetPets();resetBed();resetDuet();
    resetFurniture();
    sequence=steps=null;indoors=false;up=0;trip=[];onArrival=null;
    closeView=roomDetail=0;portal.set(0,0);
    house.scene.visible=false;sawRear=false;
    env.dessert.root.visible=true;hero.visible=true;heart.visible=true;
  }
  function doorFocus(){
    if(!backOfCake()||indoors)return 0;
    return (1-smooth(1.4,4.2,abs(H.x)))*smooth(doorZ+1.14,doorZ-.36,H.z)*smooth(.04,.82,-cos(yaw));
  }
  function canEnter(){return backOfCake()&&cam.position.z<doorZ-.06}
  // The door gets its own hit plane. A click on a dark gap in the piping
  // belongs to the door, never to the candle handler on the parent cake.
  function throughBalusters(ray,limit){
    // An open balustrade is one target, including the air between the
    // spindles. Reject the hit when another solid stands in front.
    for(let i=up?16:0;i<19;i++){
      const [x,y,z]=stairAt(i+.5);
      for(const s of [-.41,0,.41]){
        const [xx,,zz]=stairAt(i+.5,s);
        const p=nav.world(xx,zz,y+.34);
        vec.copy(p);
        if(ray.origin.distanceTo(vec)<limit+.22&&ray.distanceSqToPoint(vec)<.162&&
           vec.sub(ray.origin).dot(ray.direction)>.18)return true;
      }
    }
    return false;
  }
  function cottageTap(){
    if(sequence)return true;
    const r=ray.ray;
    if(!indoors){
      if(cam.position.z>doorZ-.01||r.direction.z<=0)return false;
      const p=r.at((doorZ-r.origin.z)/r.direction.z,S.V());
      if(abs(p.x)<1.015&&p.y>=-.16&&p.y<2.42){
        if(canEnter())approachDoor();
        return true;
      }
      return false;
    }
    if(steps)return true;
    const hit=furnishing(ray);
    if(petVisit?.playing){
      if(hit.pet===petVisit.id)petVisit.touch=t;
      else closePet();
      return true;
    }
    if(petVisit){
      if(hit.pet)hit.action();else closePet();
      return true;
    }
    if(bedTap(hit)||pairTap(hit))return true;
    const {owner,action:tapAction}=hit;
    if(owner)operate(owner);
    else if(tapAction)tapAction();
    return true;
  }
  function approachDoor(){
    if(indoors||deck||sequence)return;
    wantYaw=PI;wantPitch=0;zoom=1;
    approach(.083,doorZ-.57,throughDoor);
  }
  // An explicit floor tap uses the same physical stop as the stick.
  // Existing scripted walks to a seat, door or stair can plan around people.
  function approachRoute(p,target,auto){
    const bodies=residents?.contacts;
    if(auto&&bodies){
      const route=nav.path(p,target,up,.22,(x,z)=>bodies.blocks(x,z,p.y,.026));
      if(range(route.at(-1)||p,target)<.005)return route;
    }
    return nav.path(p,target,up);
  }
  let retryTrip=0,waitingSince=null;
  function goTo(target,callback){
    if(rest){stand(()=>goTo(target,callback));return}
    pending=null;onArrival=null;
    const current=nav.local(H);
    retryTrip=0;waitingSince=null;
    trip=approachRoute(current,target,!!callback);
    if(callback&&range(trip.at(-1)||current,target)>.065){trip=[];return}
    onArrival=callback;
    if(!trip.length){onArrival=null;callback?.()}
  }
  function goOut(){if(indoors&&!up&&!sequence&&!steps)goTo(portalStep(),()=>startPass(true))}
  // The rail has its own lane. Reserve a landing only during a leap or
  // boarding call. A passenger already travelling can pass the visitor.
  const stairInUse=()=>residents?.actors.some(c=>c.onStair&&
    (c.human||['call','board','exit'].includes(c.actions[0]?.trip?.stage)));
  function waitForFlight(){trip=[nav.local(H)];onArrival=waitForFlight}
  function takeStairs(){
    if(!indoors||sequence||steps)return;
    if(stairInUse()){
      goTo(up?{x:.51,z:-.37}:{x:2.69,z:1.35},waitForFlight);
    }else goTo(foot(),beginSteps);
  }
  function showAction(task,name){
    selected=task;
    action.hidden=!task;downButton.hidden=true;
    if(task&&action.getAttribute('aria-label')!==name)action.setAttribute('aria-label',name);
  }
  function houseAction(){
    if(petVisit||pair||bedtime){showAction(null);return}
    const p=nav.local(H);
    if(rest)showAction(stand,"起身");
    else if(steps||sequence||trip.length)showAction(null);
    else if(range(p,foot())<1.16)showAction(takeStairs,up?'下楼':'上楼');
    else if(!up&&hypot(H.x,H.z-doorZ)<2.18)showAction(goOut,'开门出去');
    else showAction(null);
  }
  const vec=S.V(),look=S.V();
  function startPass(out){
    clearHover();prepareHome();
    clearRoute();halt();trip=[];onArrival=null;faceGoal=null;wave=lookBack=-10;
    sequence={out,start:t,from:H.clone(),angle:hero.rotation.y,eye:cam.position.clone(),
      rot:cam.quaternion.clone(),fov:cam.fov};
    showAction(null);
    house.scene.visible=true;
    env.room.visible=true;env.wall.visible=out;blue.bow.visible=true;
    cameraLift=0;
    closeView=0;hero.visible=true;
  }
  function passage(dt){
    const q=sequence,out=q.out,u=(t-q.start)*(reduced.matches?1.5:1);
    const turn=smooth(0,.72,u),knock=clamp((u-.68)/1.22);
    const unlatch=out?.89:2.18;
    const open=smooth(unlatch+.21,unlatch+1.57,u);
    const launch=unlatch+1.44,span=out?2.45:3.15;
    const stride=smooth(launch,launch+span,u);
    const final=launch+span,finish=smooth(final,final+.97,u);
    const closed=out?smooth(final+.23,final+1.09,u):smooth(final-.23,final+.77,u);
    const lastX=out?.13:0,lastZ=doorZ+(out?-1.48:4.31);
    const startX=out?-.145:.09;
    const startZ=doorZ+(out?1.56:-.363);
    const oldX=H.x,oldZ=H.z;
    H.x=mix(mix(q.from.x,startX,turn),lastX,stride)-.127*sin(PI*stride);
    H.z=mix(mix(q.from.z,startZ,turn),lastZ,stride);
    // If a resident is still on the rug on re-entry, finish the walk
    // short of them. Don't pull the boy through them to match a camera cue.
    if(!out&&stride>0&&residents){
      const prev=nav.local({x:oldX,y:H.y,z:oldZ}),end=nav.local(H);
      const f=q.stopped?0:residents.contacts.fraction(prev.x,prev.z,prev.y,end.x-prev.x,end.z-prev.z);
      if(f<1){
        H.x=mix(oldX,H.x,f);H.z=mix(oldZ,H.z,f);q.stopped=true;
        q.shortfall=doorZ+4.31-H.z;
      }
    }
    const p=nav.local(H);
    const under=H.z-doorZ;
    const y=under<-.12?ground(H.x,H.z):baseY+rug(p.x,p.z);
    H.y=mix(y,baseY+.041,1-smooth(.12,.43,abs(under)))+.034*Math.exp(-((under+.04)**2)/.036);
    hero.rotation.y=q.angle+arc(q.angle,out?PI:0)*turn;
    if(out)hero.rotation.y+=finish*PI;
    speed=clamp(hypot(H.x-oldX,H.z-oldZ)/max(.0001,dt*2.18));
    boy.animate(t,dt,speed,!out&&knock>0&&knock<1?'knock':speed>.015?'walk':'idle',knock);
    if(!out&&knock>=firstKnockPhase&&knock<1)exploration.stamp('knock');
    portal.set(open*(1-closed),smooth(unlatch,unlatch+.26,u)*(1-smooth(unlatch+.42,unlatch+.95,u)));
    if(!out){
      const pan=smooth(1.63,launch+.83,u);
      const dolly=smooth(launch+.16,final+.03,u);
      const inside=smooth(.57,.99,dolly);
      cam.position.set(mix(1.51,-.067,pan)+inside*.067,
        mix(1.32,1.366,pan)+inside*.603,doorZ+mix(-2.43-.38*narrow(),1.89,dolly));
      look.set(mix(.04,-.06,pan),mix(1.08,1.155,dolly),doorZ+mix(.08,4.31,stride));
      if(q.stopped){
        cam.position.z-=q.shortfall*finish;
        look.z-=q.shortfall*finish;
      }
      cam.lookAt(look);
      fov(mix(55+narrow()*17,roomFov(),dolly));
    }else{
      // Follow from inside, cross the open aperture, then arc around
      // him on the paper plate so he can see the door settle shut.
      const dolly=smooth(launch-.16,final+.17,u),arcOut=smooth(final-.16,final+1.19,u);
      const a=PI*arcOut;
      const d=mix(1.12,3.13+.34*narrow(),arcOut);
      cam.position.set(mix(-.49,-.038,smooth(.08,.64,dolly))*(1-arcOut)+lastX*arcOut+d*sin(a),
        mix(1.48,1.3,dolly)+.33*arcOut,doorZ+mix(3.96,-1.48+1.12,dolly)+cos(a)*d-1.12);
      cam.lookAt(mix(-.11,H.x*(1-.28*narrow()*arcOut),dolly),mix(.93,.95,dolly),mix(doorZ+.38,H.z,dolly)+arcOut*.39);
      fov(mix(61+13*narrow(),55+17*narrow(),arcOut));
      env.wall.visible=cam.position.z> -10.35;
    }
    const blend=smooth(0,out?.83:.93,u);
    cam.position.lerp(q.eye,1-blend);cam.quaternion.slerp(q.rot,1-blend);
    fov(mix(q.fov,cam.fov,blend));
    env.dessert.root.visible=cam.position.z<doorZ+.02;
    if(u>final+(out?1.2:1.0)){
      indoors=!out;up=0;sequence=null;zoom=1;pitch=wantPitch=0;
      yaw=wantYaw=PI;boom=2.55;speed=0;portal.set(0,0);
      env.room.visible=out;house.scene.visible=!out;
      halt();if(out)nearby();else houseAction();
    }
  }
  const roomFov=()=>69+13*narrow();
  const desiredRadius=()=>up?2.14:2.55;
  function interiorCamera(dt){
    wantYaw+=held('KeyQ')*dt*1.65;
    const f=dt?1-Math.exp(-dt*10):1;
    yaw+=arc(yaw,wantYaw)*f;pitch=mix(pitch,wantPitch,f);
    const a=yaw-azimuth,p=nav.local(H),rise=clamp(.325+pitch,-.56,.99);
    const lens=bedLens(dt,p)||pairLens(dt,p)||petLens(dt,p);
    const visiting=!!lens&&lens===petFocus;
    const ux=sin(a),uz=cos(a),slope=Math.tan(rise);
    const high=up?2.76:2.97,base=up*3.29;
    const sitting=rest?.sit||0;
    const neutral=mix(1.155,rest?.height+.60||1.155,sitting);
    const focus=lens?mix(neutral,lens.focus,lens.weight):neutral;
    let distance=(lens?mix(desiredRadius(),lens.radius,lens.weight):desiredRadius())*zoom*cos(rise);
    if(slope>0)distance=min(distance,(high-focus)/slope);
    if(slope<0)distance=min(distance,1.02/-slope);
    for(let d=.09;d<distance+.06;d+=.055){
      const x=p.x+ux*d,z=p.z+uz*d,y=focus+slope*d;
      const sofaView=pair?.kind==='lean'&&p.z>2.54;
      // A low focal point can be just above a cushion or the stair rail.
      // Check clearance at lens level when looking down at the visitor.
      const clearance=visiting?max(y,up?1.09:.82):y;
      if((!((rest||sofaView)&&d<.8)&&nav.blocked(x,z,up,.125,clearance))||
         (!up&&y>1.87&&hypot(x+1.65,z+2.36)<.43)){
        distance=min(distance,max(.01,d-.085));break;
      }
      // Shorten the orbit gradually as its side brushes a nearby corner.
      if(visiting&&d>.86&&nav.blocked(x,z,up,.29,clearance)){
        const margin=nav.blocked(x,z,up,.18,clearance)?.13:
          nav.blocked(x,z,up,.235,clearance)?.34:.55;
        distance=min(distance,d+margin);
      }
    }
    // Where the wall is too close for a third-person boom, the lens
    // glides above the hat into an unobstructed eye-level view.
    boom=min(distance,mix(boom,distance,dt?1-Math.exp(-dt*5):1));
    const lift=1-smooth(.42,1.18,boom);
    const py=clamp(focus+boom*slope+(.48+.48*sitting)*lift,.16,high);
    cam.position.copy(nav.world(p.x+ux*boom,p.z+uz*boom,py+base));
    cam.rotation.set(-rise-.09*lift,yaw,0,'YXZ');
    // The two silhouettes and both tokens fit, including narrow phones.
    const two=lens?max(55+24*narrow(),min(lens.maxFov??99,360/PI*Math.atan(lens.width/(2*cam.aspect*max(.48,boom)))),min(88,360/PI*Math.atan((lens.height||1.888)*.5/max(.48,boom)))):roomFov();
    fov(mix(roomFov(),two,lens?.weight||0)+lift*6);closeView=lift;
    hero.visible=boom>.46;
    // In a tight turn, keep his hat and the companion clear of the lens.
    if(boom<.92)cam.position.y+=.17*(1-smooth(.35,.92,boom));
  }
  function beginSteps(){
    if(stairInUse()){takeStairs();return}
    clearHover();
    trip=[];onArrival=null;showAction(null);
    const from=up?19+(1.044-.66)/.194:(.65-1.085)/.185;
    const to=up?(.65-1.085)/.185:19+(1.044-.66)/.194;
    steps={start:t,from,to,eye:cam.position.clone(),rot:cam.quaternion.clone(),angle:hero.rotation.y,fov:cam.fov};
    stairAim=0;pitch=wantPitch=0;zoom=1;drag=null;wave=lookBack=-10;
  }
  function stairTravel(dt){
    const q=steps,sec=(t-q.start)*(reduced.matches?1.42:1);
    const turn=smooth(0,.48,sec),end=5.22;
    const u=clamp((sec-.34)/end),k=.09;
    const s=(u<k?u*u/(2*k):u>1-k?1-k-(1-u)**2/(2*k):u-k*.5)/(1-k);
    const i=mix(q.from,q.to,s),dir=up?-1:1;
    // A parked carrier also occupies the rail-side strip. Use the same
    // passing lane for the length of the climb, even when it is empty.
    const passing=residents?.lift||residents?.actors.some(c=>c.onStair);
    q.lane=mix(q.lane||0,passing?-.227:0,1-Math.exp(-dt*6));
    const [x,,z]=stairAt(i,q.lane*smooth(-2.3,.03,i)*smooth(20.95,18.67,i));
    const y=clamp(i+.5,0,19)*stepHeight;
    project(x,z,y);
    const a=azimuth+clamp(i/15)*PI/2+(up?0:PI);
    hero.rotation.y=q.angle+arc(q.angle,a)*turn;
    const amount=smooth(0,.09,u)*(1-smooth(.91,1,u));
    boy.animate(t,dt,.84*amount,'walk',0,1,{i,dir,amount});
    const align=smooth(0,.69,sec),release=smooth(.89,1,u);
    const tail=up?6.7:7.32;
    const behind=Math.max(-3.23,i-dir*tail);
    const p=stairAt(behind);
    // The boom follows the curve *behind* the boy. Its height is limited
    // by the soffit below and by the top edge of the dormer above.
    const low=clamp(behind,0,19)*stepHeight;
    const eye=clamp(y+(up?2.24:1.48),low+.58,mix(2.92,5.21,smooth(4.6,8.7,behind)));
    cam.position.copy(nav.world(p[0],p[2],eye));
    // At the base, the radial wall stops the straight camera arm.
    // Bring the camera in from the open side of the newel instead.
    const sideView=up?0:1-smooth(.65,5.2,i);
    cam.position.lerp(look.copy(nav.world(2.31,1.71,1.73+max(0,y)*.73)),sideView);
    const head=stairAt(i+dir*1.03);
    cam.lookAt(look.copy(nav.world(head[0],head[2],y+.965)));
    const moveYaw=up?azimuth+PI+.092:azimuth+PI/2+.10;
    if(release>0){
      const save=cam.position.clone(),rot=cam.quaternion.clone();
      up=1-up;yaw=wantYaw=moveYaw;boom=1.48;interiorCamera(0);up=1-up;
      cam.position.lerp(save,1-release);cam.quaternion.slerp(rot,1-release);
    }
    cam.position.lerp(q.eye,1-align);cam.quaternion.slerp(q.rot,1-align);
    if(!up&&align<1)cam.position.y+=.4*sin(PI*align);
    if(stairAim)cam.rotateY(stairAim*align*(1-release));
    fov(mix(q.fov,roomFov()+9*(1-release),align));
    hero.visible=cam.position.distanceTo(vec.copy(H).add(look.set(0,1.14,0)))>.39;
    if(u>=1){
      steps=null;up=1-up;speed=0;stairAim=0;
      yaw=wantYaw=moveYaw;halt();houseAction();
    }
  }
  function inRoom(dt){
    if(bedFrame(dt)||duetFrame(dt)||petFrame(dt))return;
    if(rest){seatFrame(dt);return}
    const p=nav.local(H),bx=H.x,bz=H.z;
    const x=joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA');
    const z=joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW');
    const push=hypot(x,z),a=yaw-azimuth,step=dt*(up?1.48:2.06);
    let task=null;
    // Finish lining up with the first tread while a direction is held.
    const aligning=onArrival===beginSteps&&trip.length===1&&range(p,foot())<.5;
    if(push>.075&&!aligning){
      trip=[];onArrival=null;pending=null;
      const k=step/max(1,push),dx=(x*cos(a)+z*sin(a))*k,dz=(z*cos(a)-x*sin(a))*k;
      const clear=nav.move(p,dx,dz,up,residents?.contacts);
      if(clear&&(up?p.x>.845&&abs(p.z+1.12)<.284&&dx>0:p.z<1.08&&p.z>.75&&abs(p.x-3.59)<.34&&dz<0))task=takeStairs;
    }else if(onArrival===waitForFlight&&trip.length===1&&range(p,trip[0])<.006){
      if(!stairInUse()){trip=[];onArrival=null;task=takeStairs}
    }else if(trip.length&&pending?.id==='sofa'&&residents?.actors.some(c=>c.spot==='sofa')&&
             range(p,trip.at(-1))<1.02){
      // Let Whiskey land before crossing the short strip in front of the sofa.
      waitingSince??=t;
      if(t-waitingSince>6){trip=[];onArrival=null;pending=null}
    }else if(trip.length){
      const target=trip[0],d=range(p,target),k=min(1,step/max(d,.0001));
      const dx=(target.x-p.x)*k,dz=(target.z-p.z)*k;
      const f=residents?.contacts.fraction(p.x,p.z,p.y,dx,dz)??1;
      p.x+=dx*f;p.z+=dz*f;
      if(f<1){
        waitingSince??=t;
        if(!onArrival||t-waitingSince>4.5){
          trip=[];onArrival=null;pending=null;
        }else if(t>=retryTrip){
          // Replan only on obstruction, never from manual input.
          retryTrip=t+.36;
          const goal=trip.at(-1),route=approachRoute(p,goal,true);
          if(route.length&&range(goal,route.at(-1))<.005)trip=route;
        }
      }else{
        if(d>.01)waitingSince=null;
        if(k===1){trip.shift();if(!trip.length){task=onArrival;onArrival=null;pending=null}}
      }
    }
    project(p.x,p.z,up?3.29:rug(p.x,p.z));
    const dx=H.x-bx,dz=H.z-bz;
    speed=clamp(hypot(dx,dz)/max(.001,dt*2.35));
    if(speed>.01){
      hero.rotation.y+=arc(hero.rotation.y,atan2(dx,dz))*(1-Math.exp(-dt*18));
      lookBack=-10;
    }else if(t-lookBack<.86)hero.rotation.y+=arc(hero.rotation.y,yaw)*(1-Math.exp(-dt*9.6));
    boy.animate(t,dt,speed,speed>.01?'walk':t-wave<1.4?'wave':'idle',(t-wave)/1.4);
    interiorCamera(dt);houseAction();task?.();
  }
  // Probe the unimpeded orbit, without its little vertical bob. If we
  // measured the displaced heart, it would keep clearing its own obstacle.
  function clearHeart(p){
    const seat=rest||pair?.form;
    const seated=seat?(seat.height-.25)*(rest?.sit||pair?.sit||0):0;
    const q=nav.local(p),floor=3.29*up,level=H.y-baseY+1.02+seated;
    const y=level-floor;
    let lift=0,tuck=0;
    function avoid(gap,top){
      if(gap>=.72||top<level-.28)return;
      // Rise first. Draw closer to the hat only for taller obstacles.
      const rise=top+.28-level;
      lift=max(lift,min(.75,rise)*smooth(.72,.23,gap));
      tuck=max(tuck,smooth(.53,.03,gap)*smooth(.41,.97,rise));
    }
    avoid((up?2.365:4.285)-hypot(q.x,q.z),floor+3);
    for(const b of nav.floors[up]){
      if(b.step!==undefined&&(b.step*.173-.19>y||b.step*.173+1.02<y))continue;
      avoid(b.dist(q.x,q.z),floor+b.h);
    }
    for(const b of house.sweeps[up])avoid(b.dist(q.x,q.z),floor+b.top);
    if(residents)for(const c of residents.actors){
      if(c.y>level+.3)continue;
      avoid(range(q,c)-(c.human?.26:.36),c.y+(c.human?1.17:.54));
    }
    p.x=mix(p.x,H.x,.9*tuck);p.z=mix(p.z,H.z,.9*tuck);
    p.y+=seated+lift;
  }
  function houseHeart(p){
    if(sequence){
      const narrow=1-smooth(.62,1.44,abs(H.z-doorZ));
      p.x=mix(p.x,H.x-.22,narrow);p.z=mix(p.z,H.z-.42,narrow);
      p.y=mix(p.y,H.y+.71,narrow);
    }else if(steps){
      p.copy(H);p.y+=1.61;p.x+=.106*cos(hero.rotation.y);p.z-=.106*sin(hero.rotation.y);
    }else clearHeart(p);
    littleShadow.visible=false;
  }
  // Follow the final pose, including interrupted gestures. Limit travel
  // relative to the boy so walking and climbing keep their normal pace.
  const heartGuide=S.V(),heartOffset=S.V();
  function glideHeart(dt){
    const p=heart.position;
    if(!indoors&&!sequence){
      // Keep the outdoor motion intact and seed the next doorway crossing.
      heartGuide.subVectors(p,H);heartOffset.copy(heartGuide);
      return;
    }
    heartGuide.add(p.sub(H).sub(heartGuide).clampLength(0,2.8*dt));
    p.copy(heartGuide);
    // A quick turn or a switch of shoulders arcs over the party hat.
    // Leave the scripted doorway, stair and bedtime poses alone.
    if(!sequence&&!steps&&!bedtime?.boy.sit){
      const across=smooth(.43,.20,hypot(p.x,p.z));
      p.y+=max(0,1.72-p.y)*across;
    }
    heartOffset.add(p.sub(heartOffset).multiplyScalar(1-Math.exp(-dt*18)).clampLength(0,3.4*dt));
    p.copy(H).add(heartOffset);
  }
