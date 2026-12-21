  // A visit shares the house clock, camera, positions and collision map.
  let petVisit=null,petFocus=null;
  const petMoving=()=>hypot(joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA'),
    joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW'))>.075;
  const petMenu=makePetMenu(stage,openPet,pickPet,closePet);
  const petAvailable=()=>part==='play'&&indoors&&residents&&!pair&&!bedtime&&!steps&&!sequence&&
    (!rest||rest.v===1&&rest.dir>0||petVisit?.phase==='stand');
  function openPet(id){
    if(!petAvailable()||petVisit?.playing)return;
    clearHover();halt();trip=[];onArrival=pending=null;speed=0;
    petVisit={id,phase:'menu'};moments.invite(false);showAction(null);petMenu.open(id);
  }
  function petControls(){
    const ok=petAvailable();
    if(petVisit&&(!ok||petMoving()))closePet();
    petMenu.invite(!!ok);
  }

  function pickPet(kind,id=petVisit?.id){
    const d=petVisit;
    if(!d||d.playing||kind!=='chin'||!petAvailable())return;
    const actor=residents.actors.find(c=>!c.human&&c.id===id);
    if(!actor)return;
    Object.assign(d,{id,kind,actor,phase:'call',time:0,age:0,playing:true,blocked:0,retry:t});
    d.greeting=actor.u!==up||!!actor.spot||range(nav.local(H),actor)>1.85;
    if(rest){d.phase='stand';stand()}
    wave=lookBack=-10;clearHover();petMenu.during();
    canvas.focus({preventScroll:true});
  }
  function endPet(d,reopen=false){
    if(d.owned){
      const c=d.actor;
      c.paused=false;c.speed=c.yawRate=0;c.goal='visit';
      c.actions=[{kind:'rest',place:'visit',t:0,length:6,a:c.a,faced:true}];
      c.near=true;c.cool=residents.elapsed+4;c.attention=0;
      c.pose.q.play=null;c.pose.q.land=c.pose.q.jump=c.pose.q.crouch=0;
      c.y=c.shadow=pairFloor(c.x,c.z);
    }else if(d.actor)residents.cancelCall(d.actor);
    petVisit=null;clearHover();
    if(reopen&&petAvailable()&&!petMoving())openPet(d.id);
    else petMenu.close();
  }
  function closePet(){
    const d=petVisit;
    if(!d)return;
    // Ease out of the scratch before returning control to the player.
    if(d.phase==='play'){d.stopping=true;return}
    endPet(d);
    if(indoors&&!sequence&&!steps)houseAction();
  }
  function resetPets(){
    if(petVisit)endPet(petVisit);
    petFocus=null;petMenu.close();petMenu.invite(false);
    petDissolve?.remove();petDissolve=null;
  }
  addEventListener('keydown',e=>{
    if(!petVisit||!part||e.repeat)return;
    if(e.code==='Escape'||e.code==='KeyE'||e.code==='Space'&&!e.target.closest?.('button')){
      e.preventDefault();e.stopImmediatePropagation();closePet();
    }
  },true);

  function petFrame(dt){
    const d=petVisit;
    if(!d?.playing)return false;
    if(petMoving()){closePet();if(!petVisit)return false}
    if(d.phase==='stand'){
      if(rest){
        seatFrame(dt);
        if(rest?.held>.5)residents.clearForPair([rest.start,rest.front,rest.end],rest.kind==='sofa');
        return true;
      }
      d.phase='call';
    }
    const c=d.actor,b=nav.local(H);
    b.a=hero.rotation.y-azimuth;
    d.age+=dt;
    if(d.phase==='call'){
      if(!d.aside?.length&&residents.callPet(c,up)){
        c.paused=true;c.actions.length=0;
        d.phase='approach';d.owned=true;
      }else if(c.petLanding&&!d.aside?.length&&range(b,c.petLanding)<.68){
        petAside(d,b,c.petLanding);
      }
    }
    let step=0;
    if(d.aside?.length)step=stepAside(d,b,dt);
    else{
      const face=d.goal&&range(b,c)<1.36?d.a:yawOf(b,c.u!==up?ourSofa.boarding[up]:c);
      b.a=approachAngle(b.a,face,dt*4.22);
      if(d.phase==='approach')petApproach(d,b,dt);
    }
    if(d.phase==='play')b.a=d.a;
    project(b.x,b.z,b.y);hero.rotation.y=azimuth+b.a;
    speed=clamp(step/max(.001,dt*1.32));
    if(d.phase==='play')petGesture(d,b,dt);
    else if(d.greeting&&!step&&d.age<1.65)boy.animate(t,dt,0,'wave',clamp((d.age-.14)/1.45));
    else boy.animate(t,dt,speed,speed>.01?'walk':'idle');
    if(drag?.moved||held('KeyQ'))d.manual=true;
    if(!d.manual&&d.view&&range(c,b)<2.23){
      // Ease towards a clear view. Any camera drag hands the orbit back.
      wantYaw=approachAngle(wantYaw,azimuth+d.view.angle,dt*1.65);
      wantPitch=mix(wantPitch,(up?.068:-.039)+d.view.high,1-Math.exp(-dt*3));
    }
    interiorCamera(dt);
    if(d.phase!=='play'&&(d.age>36||d.blocked>6))endPet(d,true);
    return true;
  }
  function petLens(dt,p){
    const d=petVisit,active=d?.owned&&d.goal&&range(d.actor,p)<2.23;
    if(!active&&!petFocus)return null;
    const f=petFocus??={weight:0};
    if(active){
      const c=d.actor,gap=range(c,p);
      const close=1-smooth(.93,1.78,gap);
      f.x=(mix(d.goal.x,c.x,close)+p.x)*.5;
      f.z=(mix(d.goal.z,c.z,close)+p.z)*.5;
      f.focus=.693+.09*smooth(.94,2,gap);
      f.width=max(1.59,gap+1);f.height=1.87;
      f.radius=1.89+.38*narrow()+.44*smooth(.84,2.21,gap);
    }
    f.weight=mix(f.weight,active?1:0,1-Math.exp(-dt*3.6));
    if(!active&&f.weight<.002){petFocus=null;return null}
    p.x=mix(p.x,f.x,f.weight);p.z=mix(p.z,f.z,f.weight);
    return f;
  }
  function petGesture(d,b,dt){
    const {actor}=d,L=actor.leo,duration=6.46;
    const u=d.time=min(duration,d.time+(d.stopping?0:dt));
    const e=(a,b)=>smooth(a,b,u),windowed=(a,b,c,f)=>e(a,b)*(1-e(c,f));
    const wing=(a,b)=>sin(PI*clamp((u-a)/(b-a)))**2;
    const fade=1-e(duration-.89,duration-.12);
    const q={tail:L?.94:.81,look:0,lift:.38,blink:wing(.57,.75),play:{}},f=q.play;
    const hand={kneel:e(.33,1.35)*fade,reach:windowed(1,1.98,duration-1.39,duration-.51),
      attention:1,tilt:.031*sin(u*2.1),blink:wing(1.19,1.38)+wing(4.57,4.77)};
    const sniff=wing(1.43,2.25)+.43*wing(2.01,2.53);
    const sit=q.sit=windowed(1.46,2.23,duration-.91,duration-.16);
    let x=.096*sit,a=PI+.25+.22*sit;
    const z=petGap,press=windowed(2.04,2.72,duration-1.76,duration-.99);
    const beat=(u-2.26)*(L?4.8:4.34),sway=sin(beat),rub=cos(beat);
    f.nuzzle=18*sniff+(9+9*sway)*press;
    f.nod=5*sniff+press*(17+4*rub);
    f.rub=press*(L?.91:1)*10*sway;
    f.tilt=(L?-.11:.14)*press*rub;
    q.look=press*(.095+.119*sway);
    q.lift=.38-.20*sniff+press*(.39+.065*sway);
    q.blink=max(q.blink,press*(.92+.08*rub));
    hand.left=[-.024+.014*sway*press,.304+.061*press+.009*press*sin(13*u),
      .372+.070*press+.008*sin(16*u)*press];
    hand.blink=max(hand.blink,.94*wing(3.3,4.02));
    hand.gaze=[x,.365+.075*sit,z-.12];
    const token=[.073,.894+.041*sin(2*u),.841+.044*sin(1.8*u)];

    // A tap on the cat earns a little nudge, timed to the actual touch.
    if(d.touch!==undefined){
      const nudge=sin(PI*clamp((t-d.touch)/.81))**2;
      q.blink=max(q.blink,nudge);
      f.tilt+=.16*nudge;
      f.nod+=8*nudge;
      f.nuzzle+=16*nudge;
      hand.tilt+=.083*nudge;
    }
    // Move from the last real step into the gesture. Hands, feet and the
    // heart are all in the boy's local frame, including the rug's edge.
    const weight=e(0,.35);
    q.look=mix(d.initial.look??0,q.look,weight);
    q.lift=mix(d.initial.lift??0,q.lift,weight);
    q.tail=mix(d.initial.tail??0,q.tail,weight);
    hand.attention=weight*(1-e(duration-.54,duration));
    if(d.stopping){
      d.release=(d.release||0)+dt;
      const span=.49,exit=smooth(0,span,d.release);
      x*=1-exit;
      a+=arc(a,PI+.25)*exit;
      q.sit*=1-exit;q.blink*=1-exit;
      for(const k in f)f[k]*=1-exit;
      hand.kneel*=1-smooth(.48*span,span,d.release);
      hand.attention*=1-exit;hand.reach*=1-exit;
      d.done=exit===1;
    }
    const p=catPlace(b,d.a,x,z),floor=pairFloor(p.x,p.z);
    for(const target of [hand.left,hand.gaze])target[1]+=floor-b.y;
    actor.x=p.x;actor.z=p.z;actor.y=floor;actor.a=d.a+a;actor.shadow=floor;
    const pose=actor.pose.q;
    Object.assign(pose,{sit:0,jump:0,crouch:0,land:0,gaze:q.look,pitch:q.lift},q);
    actor.track(pose,dt,{kind:'walk'});
    boy.withPet(t,dt,hand);
    const tip=catPlace(b,d.a,token[0],token[2]);
    d.token=nav.world(tip.x,tip.z,b.y+token[1]);
    d.blend=e(0,1.19)*(1-e(duration-.96,duration))*(1-smooth(0,.47,d.release||0));
    if(u>=duration)d.done=true;
  }
  function petDetails(){
    const d=petVisit;
    if(d?.phase!=='play')return;
    heart.position.lerp(d.token,d.blend);
    heart.rotateZ(d.blend*.066*sin(3*d.time));
    if(d.done)endPet(d,!d.stopping);
  }
