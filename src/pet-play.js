  // A visit shares the house clock, camera, positions and collision map.
  let petVisit=null,lastPet='whiskey',petFocus=null;
  const petMoving=()=>hypot(joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA'),
    joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW'))>.075;
  const petMenu=makePetMenu(stage,openPet,pickPet,closePet);
  const petAvailable=()=>part==='play'&&indoors&&residents&&!pair&&!bedtime&&!steps&&!sequence&&
    (!rest||rest.v===1&&rest.dir>0||petVisit?.phase==='stand');
  const petLimit={pet:6.85,chin:6.46,heart:6.89,hold:8.6};
  function openPet(id=lastPet){
    if(!petAvailable()||petVisit?.playing)return;
    if(!residents.actors.some(c=>c.id===id&&!c.human))return;
    lastPet=id;clearHover();halt();trip=[];onArrival=pending=null;speed=0;
    petVisit={id,phase:'menu'};moments.invite(false);showAction(null);petMenu.open(id);
  }
  function petControls(){
    const ok=petAvailable();
    if(petVisit&&(!ok||petMoving()))closePet();
    petMenu.invite(!!ok);
  }

  function pickPet(kind){
    const d=petVisit;
    if(!d||d.playing||!petLimit[kind]||!petAvailable())return;
    const actor=residents.actors.find(c=>c.id===d.id);
    Object.assign(d,{kind,actor,phase:'call',time:0,age:0,playing:true,blocked:0,retry:t});
    d.greeting=actor.u!==up||!!actor.spot||range(nav.local(H),actor)>1.85;
    if(rest){d.phase='stand';stand()}
    wave=lookBack=-10;clearHover();petMenu.during(d.id,kind);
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
    // Lower a cat already in our arms before giving the controls back.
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
      f.focus=(d.kind==='heart'?.748:.693)+.09*smooth(.94,2,gap);
      f.width=max(1.59,gap+1);f.height=1.87;
      f.radius=1.89+.38*narrow()+.44*smooth(.84,2.21,gap);
    }
    f.weight=mix(f.weight,active?1:0,1-Math.exp(-dt*3.6));
    if(!active&&f.weight<.002){petFocus=null;return null}
    p.x=mix(p.x,f.x,f.weight);p.z=mix(p.z,f.z,f.weight);
    return f;
  }
  function petGesture(d,b,dt){
    const {actor,kind}=d,L=actor.leo,duration=petLimit[kind];
    const u=d.time=min(duration,d.time+(d.stopping?0:dt));
    const e=(a,b)=>smooth(a,b,u),windowed=(a,b,c,f)=>e(a,b)*(1-e(c,f));
    const arch=(a,b)=>{const v=clamp((u-a)/(b-a));return 4*v*(1-v)};
    const wing=(a,b)=>sin(PI*clamp((u-a)/(b-a)))**2;
    const fade=1-e(duration-.89,duration-.12);
    const q={tail:L?.94:.81,look:0,lift:.38,blink:wing(.57,.75),play:{}},f=q.play;
    const hand={kneel:e(.33,1.35)*fade,reach:windowed(1,1.98,duration-1.39,duration-.51),
      attention:1,tilt:.031*sin(u*2.1),blink:wing(1.19,1.38)+wing(4.57,4.77)};
    let x=0,z=.666,y=0,a=PI+.25,air=false;
    let token,bounce=0;
    if(kind==='pet'||kind==='chin'){
      const chin=kind==='chin';
      const curious=L?.91:1;
      const sniff=wing(1.43,2.25)+.43*wing(2.01,2.53);
      const sit=windowed(1.46,2.23,duration-.91,duration-.16);
      q.sit=sit;
      a+=.22*sit;
      x+=.096*sit;
      const press=windowed(2.04,2.72,duration-1.76,duration-.99);
      const beat=(u-2.26)*(L?4.8:4.34),sway=sin(beat),rub=cos(beat);
      f.nuzzle=18*sniff+(9+9*sway)*press;
      f.nod=5*sniff+press*(chin?17+4*rub:6*sway);
      f.rub=press*curious*(chin?10:15)*sway;
      f.tilt=(L?-.11:.14)*press*rub;
      q.look=press*(.095+.119*sway);
      q.lift=.38-.20*sniff+press*(chin?.39+.065*sway:-.24+.074*rub);
      q.blink=max(q.blink,press*(.92+.08*rub));
      if(!chin){
        const n=windowed(1.54,1.99,2.01,2.6);
        // The hand travels between the ears, the cheek follows a beat later.
        const stroke=windowed(1.87,2.67,5.01,5.53),ask=wing(5.0,5.84);
        hand.left=[-.023+.025*sway*stroke,.37+stroke*(.166+.011*rub)+.14*ask+.056*n,
          .342+.026*sniff+stroke*(.125-.045*sway)+.054*ask];
        f.nuzzle+=24*ask;q.lift+=.14*ask;
        q.blink=max(q.blink,ask*.87);hand.tilt+=.08*ask;
      }else{
        hand.left=[-.024+.014*sway*press,.304+.061*press+.009*press*sin(13*u),
          .372+.070*press+.008*sin(16*u)*press];
        hand.blink=max(hand.blink,.94*wing(3.3,4.02));
      }
      hand.gaze=[x,.365+.075*sit,z-.12];
      token=[.073,.894+.041*sin(2*u),.841+.044*sin(1.8*u)];
    }else if(kind==='hold'){
      const wrap=windowed(1.51,2.2,6.76,7.44),upward=windowed(2.14,3.62,5.77,7.04);
      const k=windowed(1.10,2.13,6.83,7.79);
      const sway=upward*sin((u-3.7)*2.82);
      hand.kneel=windowed(.28,1.38,2.36,3.67)+windowed(5.61,6.83,7.45,8.52);
      hand.reach=windowed(1.12,2.13,6.98,7.79);
      z=mix(.662,.441,k)-.178*upward-.029*sin(PI*upward);
      x=-.017*k-.022*sway;a=PI+.17+1.27*k+.07*sway;
      y=.386*upward+.013*sway;
      f.carry=smooth(0,.27,upward);q.tail=.8-.76*wrap;
      air=upward>0;
      q.lift=.34-.09*k+.16*sway;
      q.look=.14-.36*upward;f.tilt=.12*sway;
      const snug=windowed(3.54,4.08,5.12,5.74);
      q.blink=snug;hand.blink=.94*snug;hand.tilt=.10*snug;
      hand.left=[x-.125,.18+y-.076*upward,z-.014+.046*upward];
      hand.right=[x+.122,.157+y-.062*upward,z-.016+.044*upward];
      hand.gaze=[x-.109,y+.345,z];
      token=[-.08,1.084+.09*upward+.045*sin(2*u),.688];
    }else if(kind==='heart'){
      hand.kneel=windowed(.46,1.44,2.32,3.55)*.54;hand.reach=0;
      x=.02*windowed(.21,1.35,5.5,6.81);z=.913;a=PI+.21;
      const r1=windowed(1.84,2.51,2.78,3.46),r2=windowed(3.95,4.56,4.91,5.56);
      const ready=wing(1.42,2.08)+wing(3.51,4.16);
      const spring=arch(4.26,4.929);
      const slap=wing(2.24,2.89)+wing(4.25,4.99);
      q.crouch=.76*ready;q.land=wing(3.31,3.73)+wing(4.90,5.34);
      f.rear=r1+r2;q.tail=.62-.51*f.rear;
      f.pawR=[-6*slap,106*slap,18*slap,-.41*slap];
      f.pawL=[6*slap,47*slap,29*slap,-.26*slap];
      y=.173*spring;air=spring>0;
      q.lift=.69+.09*sin(3*u)-.16*f.rear;q.look=.07*cos(2*u);
      const swat=(at)=>{const v=max(0,u-at);return sin(v*5.1)*Math.exp(-v*2.1)};
      const pulse=swat(2.49)+1.22*swat(4.51);
      bounce=wing(2.45,3.29)+wing(4.48,5.4);
      const float=1-windowed(.51,2.39,4.56,6.14);
      token=[-.068-.11*pulse,.702+.36*float+.422*pulse+.171*windowed(3.38,4.41,4.8,5.28),
        .699-.131*float-.207*pulse];
      hand.gaze=token;hand.tilt=.105*bounce;
    }

    // A tap on the cat earns a little nudge, timed to the actual touch.
    if(d.touch!==undefined){
      const nudge=sin(PI*clamp((t-d.touch)/.81))**2;
      q.blink=max(q.blink,nudge);
      f.tilt=(f.tilt||0)+.16*nudge;
      f.nod=(f.nod||0)+8*nudge;
      if(kind!=='heart')f.nuzzle=(f.nuzzle||0)+16*nudge;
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
      const span=kind==='hold'?1.06:.49;
      const exit=smooth(0,span,d.release);
      const down=smooth(0,span*.71,d.release);
      x*=1-exit;z=mix(z,petGap(kind),exit);y*=1-down;
      a+=arc(a,PI+.25)*exit;
      for(const k of ['sit','jump','land','crouch','blink'])q[k]=(q[k]||0)*(1-exit);
      for(const k in f){
        if(Array.isArray(f[k]))f[k]=f[k].map(v=>v*(1-exit));
        else f[k]*=1-exit;
      }
      if(kind==='hold'&&air){
        hand.kneel=mix(hand.kneel,1,down);
        for(const arm of [hand.left,hand.right]){
          arm[1]=mix(arm[1],.14,down);arm[2]=mix(arm[2],z,down);
        }
      }
      hand.kneel*=1-smooth(.48*span,span,d.release);
      hand.attention*=1-exit;hand.reach*=1-exit;
      d.done=exit===1;
    }
    const p=catPlace(b,d.a,x,z),floor=pairFloor(p.x,p.z);
    for(const target of [hand.left,hand.right,hand.gaze])if(target)target[1]+=floor-b.y;
    actor.x=p.x;actor.z=p.z;actor.y=floor+y;actor.a=d.a+a;actor.shadow=floor;
    const pose=actor.pose.q;
    Object.assign(pose,{sit:0,jump:0,crouch:0,land:0,gaze:q.look,pitch:q.lift},q);
    actor.track(pose,dt,air?{kind:'jump',start:true}:{kind:'walk'});
    boy.withPet(t,dt,hand);
    const tip=catPlace(b,d.a,token[0],token[2]);
    d.token=nav.world(tip.x,tip.z,b.y+token[1]);
    d.blend=e(0,1.19)*(1-e(duration-.96,duration))*(1-smooth(0,.47,d.release||0));
    d.bounce=bounce;
    if(u>=duration)d.done=true;
  }
  function petDetails(){
    const d=petVisit;
    if(d?.phase!=='play')return;
    heart.position.lerp(d.token,d.blend);
    heart.rotateZ(d.blend*(.066*sin(3*d.time)+d.bounce*.33));
    heart.children[0].material.emissiveIntensity+=.38*d.bounce*d.blend;
    if(d.done)endPet(d,!d.stopping);
  }
