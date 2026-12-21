  // Only the player initiates a shared gesture.
  // The director borrows the two existing rigs and releases them in place.
  let pair=null,duetFocus=null,duetSparkles=null;
  const moments=makeDuetMenu(stage,chooseMoment,stopMoment);
  const ourSofa=householdRoutes(house,rug);
  const lady=()=>residents?.actors[0];
  const readyForTwo=()=>{
    const c=lady();
    return !!(c&&indoors&&!petVisit&&!bedtime&&!steps&&!sequence&&c.u===up&&!c.onStair&&
      !['stairs','sit'].includes(c.actions[0]?.kind)&&(!rest||rest.v===1&&rest.dir>0));
  };
  const pairFloor=(x,z)=>up?3.29:rug(x,z);
  const yawOf=(p,q)=>atan2(q.x-p.x,q.z-p.z);
  const approachAngle=(a,b,r)=>a+clamp(arc(a,b),-r,r);
  const soloGirl=()=>({walk:0,tilt:.055,look:0,lift:0});
  function momentPrompt(){
    if(pair||!readyForTwo())return;
    clearHover();trip=[];pending=onArrival=null;halt();
    moments.open(up);
    const g=lady();
    pair={phase:'menu',girl:g,initial:g.spot,pose:soloGirl(),time:0};
    showAction(null);
  }
  function releaseGirl(d){
    const g=d.girl;
    if(d.changed){
      // Invalidate any cached path from her previous location. A new
      // autonomous trip always starts at the current feet, even after a walk.
      g.actions.length=0;g.goal=g.spot==='seat'?'seat':'pause';
      g.actions.push({kind:'rest',t:0,place:g.goal,length:g.spot==='seat'?19:4.7,a:g.a});
      g.near=true;g.cool=residents.elapsed+5;g.attention=0;g.evade=0;
    }
  }
  function detachPair(){
    const d=pair;
    if(d)releaseGirl(d);
    pair=null;moments.close();
    if(duetSparkles)duetSparkles.visible=false;
    if(indoors&&!sequence&&!steps)houseAction();
    if(d?.reopen)momentPrompt();
  }
  function resetDuet(){
    moments.close();moments.invite(false);duetFocus=null;
    if(!pair)return;
    const g=pair.girl;
    // Only used on leaving the *whole card* during the scripted chair motion.
    if(pair.phase==='seat'||pair.phase==='rise'){
      Object.assign(g,ourSofa.high.seat,{spot:'seat'});
      g.pose.q.sit=g.pose.q.star=1;pair.changed=true;
    }
    pair.reopen=false;detachPair();
  }
  function stopMoment(){
    if(bedtime){leaveBed();return}
    const d=pair;
    if(!d)return;
    if(d.phase==='menu'||d.phase==='approach'||d.phase==='wait'){
      if(rest)rest.then=null;
      detachPair();return;
    }
    d.finish=true;
    if(d.phase==='play'&&!d.release)d.release={time:d.time,k:d.k};
  }
  function chooseMoment(kind){
    if(bedtime||kind==='together'){chooseBed(kind);return}
    if(kind==='menu'){momentPrompt();return}
    const d=pair;
    if(!d||d.phase!=='menu'||kind==='lean'&&up)return;
    d.kind=kind;d.time=0;d.k=0;d.motion=0;d.phase='wait';
    moments.during(kind);canvas.focus({preventScroll:true});
    clearHover();wave=lookBack=-10;
    if(rest&&!(kind==='lean'&&rest.kind==='sofa')){
      stand();return;
    }
    startPair(d);
  }
  function startPair(d){
    d.changed=true;d.aside=null;
    d.girl.pivot=null;d.girl.followLook=false;d.girl.lookSide=0;
    if(d.kind==='lean')residents.yieldSeat('sofa');
    if(d.girl.spot==='seat'&&d.kind!=='lean'){
      d.phase='rise';d.stand={t:0,out:true};d.reserved=girlAisle;return;
    }
    planPair(d);
  }
  const girlAisle=[ourSofa.sites.seat,{x:.79,z:2.59},{x:.49,z:2.695},ourSofa.high.seat];
  const boyAisle=[ourSofa.sites.sofa,{x:-.79,z:2.54},{x:-.49,z:2.62},{x:-.19,z:2.706},{x:-.19,z:2.99}];
  const stuckAfter=1.45;
  function aisleClear(points,skirt){
    return points.every(p=>!residents.contacts.blocks(p.x,p.z,0,.015,lady(),skirt));
  }
  // A menu freezes the girl's autonomous walk. If either walker is in
  // the other one's way when standing up, give them a short detour.
  function clearExit(d,who,other,aisle,dt){
    const girl=who===d.girl;
    if(!d.aside?.length){
      residents.clearForPair(aisle,aisle===girlAisle||rest?.kind==='sofa');
      const angle=atan2(-who.x,-who.z);
      for(let i=0;i<12;i++){
        const a=angle+i*PI/6,to={x:who.x+.83*sin(a),z:who.z+.83*cos(a)};
        if(aisle.some(p=>range(to,p)<.65)||nav.blocked(to.x,to.z,up,.23))continue;
        d.aside=walkingRoute(who,to,girl?.205:.22,other);
        if(d.aside)break;
      }
    }
    if(!d.aside)return 0;
    const step=walkTo(who,d.aside,dt,1.03,other,true);
    if(girl&&step)d.changed=true;
    d.sideWait=step?0:(d.sideWait||0)+dt;
    if(d.sideWait>=stuckAfter){d.aside=null;d.sideWait=0}
    return step;
  }
  function walkingRoute(from,to,pad,person,allowWait=false){
    if(range(from,to)<.002)return [];
    const margin=person?min(.548,range(from,person)-.001):0;
    const avoid=(x,z)=>person&&hypot(person.x-x,person.z-z)<margin;
    // A tail or a newly reserved landing can already touch a shoe. Allow
    // an exit in that case, without giving up collision tests further on.
    const zones=nearbyCats().map(c=>{
      const dist=range(from,c);
      return {x:c.x,z:c.z,r:min(c.girlR+.018,dist-.001),inside:dist<c.girlR};
    });
    const safe=(x,z)=>avoid(x,z)||zones.some(c=>hypot(x-c.x,z-c.z)<c.r||
      c.inside&&hypot(x-from.x,z-from.z)<.16&&(x-from.x)*(c.x-from.x)+(z-from.z)*(c.z-from.z)>0);
    const route=blocks=>{
      if(blocks(to.x,to.z))return null;
      const list=nav.path(from,to,up,pad,blocks);
      return range(list.at(-1)||from,to)<.004?list:null;
    };
    return route(safe)||(allowWait?route(avoid):null);
  }
  function lensRoom(frame,angle,goal,focus=.764){
    const sx=sin(angle),sz=cos(angle);
    for(let r=.09;r<goal;r+=.08){
      const x=frame.x+r*sx,z=frame.z+r*sz,h=focus+r*.18;
      if(nav.blocked(x,z,up,.14,h)||!up&&hypot(x+1.65,z+2.36)<.44&&h>1.85)return r;
    }
    return goal;
  }
  function gestureFits(kind,frame,cats){
    const gaps=kind==='hug'?[.68,.58,.45,.34,duetBlocking(kind,1).gap]:[duetBlocking(kind).gap];
    return gaps.every(h=>duetFits(nav,up,frame,h,cats)&&!residents.contacts.blocks(
      frame.x-cos(frame.a)*h*.5,frame.z+sin(frame.a)*h*.5,up*3.29,0,lady(),true));
  }
  function planPair(d,relocate=false){
    const g=d.girl,b=nav.local(H),kind=d.kind;
    if(d.finish){detachPair();return}
    d.phase='approach';d.time=d.blocked=d.waitB=d.waitG=0;
    d.bp=[];d.gp=[];d.pending=true;d.reserved=null;d.replan=false;
    if(kind==='lean'){
      d.bReady=rest?.kind==='sofa';d.gReady=g.spot==='seat';
      d.frame={x:0,z:2.97,a:PI};d.camA=PI-.23;
      // Free the route on each side of the coffee table before sitting.
      // Leave the exit on his side open while Whiskey is still on the sofa.
      d.reserved=residents.actors.some(c=>c.spot==='sofa')?girlAisle:girlAisle.concat(boyAisle);
      if(!relocate||d.bReady||d.gReady||range(b,boyAisle[0])<.04||range(g,girlAisle[0])<.04){
        const bp=d.bReady?[]:walkingRoute(b,boyAisle[0],.22,g)||walkingRoute(b,boyAisle[0],.22,null,true);
        const gp=d.gReady?[]:walkingRoute(g,girlAisle[0],.205,b)||walkingRoute(g,girlAisle[0],.205,null,true);
        if(bp&&gp){
          d.bp=bp;d.gp=gp;d.pending=false;
          staggerApproach(d,b,g);
        }
        startOrbit(d);return;
      }
    }
    // Normally she stays where she is. When blocked, evaluate a shared
    // destination and plan a walk there for each partner.
    const gap=duetBlocking(kind).gap,cats=nearbyCats(),initial=yawOf(b,g)-PI*.5;
    const options=[],focus=kind==='magic'?1.035:.764;
    function offer(target,a){
      const x=target.x-gap*cos(a)*.5,z=target.z+gap*sin(a)*.5;
      const center={x,z,a},to={x:2*x-target.x,z:2*z-target.z};
      if(relocate&&(range(b,to)<.14||range(g,target)<.14))return;
      if(!gestureFits(kind,center,cats))return;
      const effort=range(to,b)+range(target,g)*1.24;
      // A close destination beside the gramophone is unusable if the
      // camera would be pinned against its cabinet or the sofa back.
      const room=relocate&&kind!=='lean'?lensRoom(center,a,1.45,focus):1.45;
      const score=effort+.19*abs(arc(initial,a))+.21*hypot(x,z)+1.7*(1.45-room);
      options.push({score,effort,center,to,target});
    }
    if(!relocate){
      for(let i=0;i<24;i++)offer(g,initial+i*PI/12);
    }else{
      const inward=atan2(-g.x,-g.z);
      for(const r of [.34,.69,1.05,1.54,2.1])for(let i=0;i<12;i++){
        const angle=inward+i*PI/6;
        const p={x:g.x+r*sin(angle),z:g.z+r*cos(angle)};
        if(nav.blocked(p.x,p.z,up,.21))continue;
        for(let j=0;j<12;j++)offer(p,initial+j*PI/6);
      }
      // Both rooms have a central passage, including a slim one at the
      // bed's foot. These anchors also work when both walls are close.
      for(const [x,z] of up?[[.56,.32],[.57,-.35],[-.57,.39]]:[[0,0],[1.32,.72],[-1.32,.72],[0,-1]])
        for(let i=0;i<12;i++)offer({x,z},i*PI/6);
    }
    // Evaluate camera clearance on the nearest distinct placements only.
    options.sort((a,b)=>a.score-b.score);
    const shortlist=options.slice(0,24);
    // A narrow entrance can make the best-lit candidates unreachable.
    // Retain nearby side steps as a second choice in that case.
    if(relocate)for(const q of options.sort((a,b)=>a.effort-b.effort).slice(0,16)){
      if(!shortlist.includes(q))shortlist.push(q);
    }
    for(const item of shortlist){
      const {center}=item,a=center.a;
      let view=-Infinity;
      for(const offset of (kind==='hug'?[.21,.35,.46,-.28,-.53]:kind==='pat'?[-.16,0,.28,-.42]:[0,.30,-.30,.58,-.58])){
        const eye=a+offset,r=lensRoom(center,eye,2.26,focus);
        const score=1.7*r-abs(offset-(kind==='hug'?.21:kind==='pat'?-.16:0))*.84-abs(arc(yaw-azimuth,eye))*.238;
        if(score>view){view=score;item.camA=eye}
      }
      item.score=item.score*(relocate?1.2:.67)-view;
    }
    shortlist.sort((a,b)=>a.score-b.score);
    for(const item of shortlist){
      const {target,to,center}=item;
      const gp=relocate?walkingRoute(g,target,.205,b)||walkingRoute(g,target,.205,to):[];
      if(!gp)continue;
      const bp=walkingRoute(b,to,.22,g,!relocate)||(relocate&&walkingRoute(b,to,.22,target));
      if(!bp)continue;
      d.gp=gp;d.bp=bp;
      if(!staggerApproach(d,b,g))continue;
      d.pending=false;
      if(kind==='lean'){d.replan=true;return}
      d.frame=center;d.camA=item.camA;
      d.reserved=[to,{x:target.x,z:target.z}];
      if(kind==='hug')d.reserved.push(center);
      return;
    }
    // Do not start the gesture at the current, obstructed pose. Keep the
    // request cancellable while an animal finishes a jump or walks away.
    d.bp=[];d.gp=[];
  }
  function recoverPair(d,b,g){
    const obstacles=[b,g,d.bp[0],d.gp[0],...(d.reserved||[])];
    residents.clearForPair(obstacles,d.kind==='lean');
    if(d.kind==='lean')residents.yieldSeat('sofa');
    d.recoveries=(d.recoveries||0)+1;
    function letThrough(first,targets){
      const other=first===b?g:b;
      for(const target of targets){
        if(range(first,target)<.3)continue;
        const route=walkingRoute(first,target,first===b?.22:.205,other);
        if(!route)continue;
        d.bp=first===b?route:[];d.gp=first===g?route:[];
        d.time=d.waitB=d.waitG=d.blocked=0;
        d.pending=false;d.replan=true;return true;
      }
      return false;
    }
    // Leave an arrived partner on their side of the table. The other
    // steps out of the cat's exit lane before approaching the seat again.
    if(d.kind==='lean'&&!d.replan){
      if(!d.gReady&&(d.bReady||range(b,boyAisle[0])<.04)&&
         letThrough(g,[{x:2.22,z:1.88},{x:1.87,z:1.31}]))return;
      if(!d.bReady&&(d.gReady||range(g,girlAisle[0])<.04)&&
         letThrough(b,[{x:-1.82,z:1.62},{x:-1.27,z:1.21}]))return;
    }
    planPair(d,true);
    // A cat between two people in the upstairs aisle has no way out.
    // Clear the mouth first, then bring the other partner through it.
    if(d.pending&&up){
      const exits=[{x:-.57,z:.39},{x:1.24,z:.79},{x:.65,z:.92},{x:.66,z:-.97}];
      if(letThrough(b.z>g.z?b:g,exits)||letThrough(b.z>g.z?g:b,exits))return;
    }
    if(d.pending)planPair(d);
  }
  function nearbyCats(){
    return residents.contacts.catsAt(up*3.29);
  }
  function walkTo(who,list,dt,v,other,live=false){
    if(!list.length)return 0;
    const to=list[0],dist=range(who,to);
    if(dist<.003){list.shift();return 0}
    const a=yawOf(who,to),diff=abs(arc(who.a,a));
    who.a=approachAngle(who.a,a,dt*6.7);
    const advance=min(dist,dt*v*(1-smooth(.44,1.51,diff)));
    const x=who.x+sin(a)*advance,z=who.z+cos(a)*advance;
    if(other&&hypot(other.x-x,other.z-z)<min(.538,range(who,other)))return 0;
    if(live&&residents.contacts.fraction(who.x,who.z,up*3.29,x-who.x,z-who.z,lady(),true)<1)return 0;
    who.x=x;who.z=z;who.y=pairFloor(x,z);
    if(advance>=dist-.0001)list.shift();
    return advance;
  }
  // The table has a passage on either side. Preview both walking cycles
  // to let one walker through a shared passage before the other enters it.
  function staggerApproach(d,b,g){
    d.waitB=d.waitG=0;
    if(!d.bp.length||!d.gp.length)return true;
    const fps=24;
    function track(person,path,rate){
      const who={x:person.x,z:person.z,a:person.a},steps=path.slice(),out=[{...who}];
      while(steps.length&&out.length<fps*14){
        walkTo(who,steps,1/fps,rate);
        out.push({...who});
      }
      return out;
    }
    const a=track({...b,a:hero.rotation.y-azimuth},d.bp,d.kind==='lean'?1.35:1.48),c=track(g,d.gp,1.03);
    const margin=min(.538,range(b,g)-.002);
    function clear(left,right,delay){
      const n=max(left.length,right.length+delay);
      for(let i=0;i<n;i++){
        if(range(left[min(i,left.length-1)],right[clamp(i-delay,0,right.length-1)])<margin)return false;
      }
      return true;
    }
    for(let k=0;k<max(a.length,c.length);k+=3){
      if(clear(c,a,k)){d.waitB=k/fps;return true}
      if(clear(a,c,k)){d.waitG=k/fps;return true}
    }
    return false;
  }
  function pairArrival(d,b,g){
    d.time=0;
    if(d.kind==='lean'){
      d.phase='seat';d.chair={t:0};d.bFrom=b.a;
      if(d.bReady&&d.gReady)d.time=1.68;
      d.bStart={x:b.x,z:b.z};
      d.form={kind:'sofa',height:.636,v:1,sit:1,dir:1,time:1.98,
        camera:PI-.48,start:{x:-1.09,z:2.45},front:{x:-.19,z:2.706},
        end:{x:-.19,z:2.99},origin:azimuth+b.a,face:azimuth+1.29,yaw:PI};
      if(d.bReady)d.form=rest;
    }else d.phase='turn';
    if(d.kind!=='lean')startOrbit(d);
  }
  function startOrbit(d){
    // Ease the orbit instead of snapping to a front view as the feet stop.
    const turn=arc(wantYaw,azimuth+d.camA);
    d.camera={age:0,turn,yaw:wantYaw,pitch:wantPitch,zoom,span:.35+.228*abs(turn)};
  }
  function pairSeat(d,b,g,dt,o){
    const u=clamp(d.time/1.98);
    if(!d.gReady){
      d.chair.t=d.time;
      ourSofa.couch(g,d.chair,o);
      o.star=smooth(.75,1.97,d.time);
    }else{o.star=o.sit=1}
    if(!d.bReady){
      const seat=d.form,walk=smooth(0,.49,u),turn=smooth(.30,.61,u);
      d.sit=smooth(.518,1,u);
      const slide=smooth(.36,.98,d.sit);
      b.x=mix(mix(d.bStart.x,seat.front.x,walk),seat.end.x,slide);
      b.z=mix(mix(d.bStart.z,seat.front.z,walk),seat.end.z,slide);
      const a=d.bFrom+arc(d.bFrom,seat.face-azimuth)*smooth(0,.21,u);
      b.a=a+arc(a,PI)*turn;b.y=0;
    }else d.sit=1;
    if(u===1){
      d.phase='play';d.time=0;g.spot='seat';rest=d.form;
      d.bSeat=b.x;d.gSeat=g.x;
    }
  }
  function playMoment(d,b,g,dt,o,input){
    const kind=d.kind,elapsed=d.time;
    const end={wave:2.72,hug:3.36,pat:3.24,magic:5.69,lean:8.31,hold:Infinity}[kind];
    const length=kind==='hug'?1.22:kind==='lean'?1.46:kind==='hold'?.74:.92;
    if(elapsed>=end&&!d.release)d.release={time:elapsed,k:1};
    const off=d.release;
    if(off)d.k=off.k*(1-smooth(0,(kind==='hug'||kind==='lean'?.96:.65)*max(.3,off.k),elapsed-off.time));
    else d.k=smooth(0,length,elapsed);
    const k=d.k,pose=duetBlocking(kind,k);
    if(kind==='lean'){
      d.sit=o.sit=o.star=1;
      b.x=mix(d.bSeat,-.276,k);g.x=mix(d.gSeat,.292,k);b.a=g.a=PI;
    }else{
      if(kind==='hold'&&!off&&k>.70){
        d.reserved=null;
        const a=yaw-azimuth,{x,z}=input;
        let dx=x*cos(a)+z*sin(a),dz=z*cos(a)-x*sin(a);
        if(input.amt>.07)d.follow=null;
        else if(d.follow?.length){
          const to=d.follow[0],dist=range(to,d.frame);
          if(dist<.085)d.follow.shift();
          else{dx=(to.x-d.frame.x)/dist;dz=(to.z-d.frame.z)/dist}
        }
        const rate=dt*1.12/max(1,hypot(dx,dz));
        const last=d.frame;
        d.frame=duetWalk(nav,up,last,dx*rate,dz*rate,dt,pose.gap,nearbyCats());
        if(d.follow?.length){
          d.stall=range(d.frame,last)<.0001?(d.stall||0)+dt:0;
          if(d.stall>.89)d.follow=null;
        }
      }
      const {x,z,a}=d.frame,s=sin(a)*pose.gap*.5,c=cos(a)*pose.gap*.5;
      b.x=x-c;b.z=z+s;b.a=a+pose.b;b.y=pairFloor(b.x,b.z);
      g.x=x+c;g.z=z-s;g.a=a+pose.g;g.y=pairFloor(g.x,g.z);
      if(kind==='wave')o.wave=smooth(.84,1.39,elapsed)*(1-smooth(2.04,2.67,elapsed))*k;
    }
    if(off&&k<=.0001)d.done=true;
  }

  function duetFrame(dt){
    const d=pair;
    if(!d)return false;
    const g=d.girl,o=d.pose=soloGirl(),b=nav.local(H);
    b.a=hero.rotation.y-azimuth;
    const input={x:joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA'),
      z:joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW')};
    input.amt=hypot(input.x,input.z);
    if(input.amt>.075&&!(d.kind==='hold'&&d.phase!=='menu')){
      stopMoment();
      if(!pair)return false;
    }
    const old={x:g.x,z:g.z},start={x:b.x,z:b.z};
    d.time+=dt;
    if(g.spot==='seat'){o.sit=o.star=1}
    if(d.phase==='menu'||d.phase==='wait'){
      if(d.phase==='wait'&&!rest)startPair(d);
      else{
        o.look=clamp(arc(g.a,yawOf(g,b)),-.86,.86);
        o.lift=.11;o.tilt=.16;
        if(rest){
          seatFrame(dt);
          if(d.phase==='wait'&&rest&&(rest.held>=stuckAfter||d.aside?.length)&&g.spot!=='seat'){
            const aisle=[rest.start,rest.front,rest.end];
            if(d.aside?.length||aisle.some(p=>range(g,p)<.58)){
              const step=clearExit(d,g,nav.local(H),aisle,dt);
              g.stride+=step;o.walk=clamp(step/max(.001,dt*1.03));
            }else residents.clearForPair(aisle,rest.kind==='sofa');
          }
        }
        else{speed=0;boy.animate(t,dt,0,'idle');interiorCamera(dt)}
        return true;
      }
    }
    if(!pair)return false;
    if(d.phase==='rise'){
      const inWay=girlAisle.some(p=>range(p,b)<.55);
      if(!d.stand.t&&(inWay||d.aside?.length||!aisleClear(girlAisle,true))){
        if(d.finish){detachPair();return false}
        if(inWay||d.aside?.length)clearExit(d,b,g,girlAisle,dt);
        else residents.clearForPair(girlAisle,true);
      }else{
        d.stand.t+=dt;
        const done=ourSofa.couch(g,d.stand,o);
        o.star=smooth(.75,1.97,1.98-d.stand.t);
        if(done){g.spot='';planPair(d)}
      }
    }else if(d.phase==='approach'){
      const stool=d.kind==='lean';
      if(stool&&d.bReady)d.sit=1;
      const occupied=stool&&residents.actors.some(c=>c.spot==='sofa');
      if(stool&&!occupied&&d.reserved===girlAisle)d.reserved=girlAisle.concat(boyAisle);
      if(stool&&d.time<=dt)residents.clearForPair(d.reserved,true);
      const waiting=occupied&&!d.bReady&&range(b,ourSofa.sites.sofa)<1.02;
      const step=waiting||d.time<d.waitB?0:walkTo(b,d.bp,dt,stool?1.35:1.48,g,true);
      // Let a cat finish turning out of the sofa aisle before following it in.
      const waitForCat=stool&&!d.replan&&!aisleClear(girlAisle,true);
      const stride=d.time<d.waitG||waitForCat?0:walkTo(g,d.gp,dt,1.03,b,true);
      // Count time without real progress, including a blocked seat or
      // missing route. A normal walk across the room can take much longer.
      d.blocked=step+stride>.03*dt?0:d.blocked+dt;
      if(!d.gp.length&&!d.gReady){
        const angle=yawOf(g,b);
        g.a=approachAngle(g.a,angle,3.18*dt);
        o.look=clamp(arc(g.a,angle),-.68,.68);o.lift=.124;
      }
      const arrived=!d.pending&&!d.bp.length&&!d.gp.length;
      if(arrived&&d.replan)planPair(d);
      else if(arrived&&(stool?!occupied&&aisleClear(boyAisle,false)&&aisleClear(girlAisle,true):
              gestureFits(d.kind,d.frame,nearbyCats())))pairArrival(d,b,g);
      else if(d.blocked>=stuckAfter)recoverPair(d,b,g);
    }else if(d.phase==='turn'){
      const block=duetBlocking(d.kind),a=d.frame.a;
      b.a=approachAngle(b.a,a+block.b,dt*5.14);
      g.a=approachAngle(g.a,a+block.g,dt*4.93);
      o.lift=.108;
      if(d.finish){detachPair();return false}
      if(d.time>.46&&abs(arc(b.a,a+block.b))+abs(arc(g.a,a+block.g))<.015){
        if(gestureFits(d.kind,d.frame,nearbyCats())){d.phase='play';d.time=0}
        else recoverPair(d,b,g);
      }
    }else if(d.phase==='seat'){
      pairSeat(d,b,g,dt,o);
    }else if(d.phase==='play'){
      playMoment(d,b,g,dt,o,input);
    }
    if(!pair)return false;
    if(d.camera){
      const c=d.camera;
      c.age+=dt;
      const w=smooth(0,c.span,c.age);
      if(drag?.moved||held('KeyQ'))d.camera=null;
      else{
        wantYaw=c.yaw+c.turn*w;
        wantPitch=mix(c.pitch,d.kind==='lean'?-.093:-.146,w);zoom=mix(c.zoom,1,w);
        if(w>=1)d.camera=null;
      }
    }
    if(d.finish&&d.phase==='play'&&!d.release)d.release={time:d.time,k:d.k};
    const travelled=range(g,old);
    if(d.phase!=='seat'&&d.phase!=='rise'){
      g.stride+=travelled;
      o.walk=clamp(travelled/max(.001,dt*1.02));
    }
    o.stride=g.stride;
    project(b.x,b.z,b.y);hero.rotation.y=azimuth+b.a;
    speed=clamp(range(start,b)/max(.001,dt*1.65));
    d.motion=max(o.walk||0,speed);
    if(d.sit>0)boy.animate(t,dt,0,'sit',d.sit,1,d.form||rest);
    else if(d.phase==='play'&&d.kind==='wave')boy.animate(t,dt,0,'wave',clamp((d.time-.13)/1.86));
    else boy.animate(t,dt,speed,speed>.01?'walk':'idle');
    interiorCamera(dt);
    return true;
  }
  function pairLens(dt,p){
    const d=pair;
    const active=d&&(['seat','turn','play'].includes(d.phase)||d.kind==='lean'&&d.phase==='approach');
    if(!duetFocus&&!active)return null;
    const f=duetFocus??={weight:0};
    if(active){
      const g=d.girl;
      f.x=(p.x+g.x)*.5;f.z=(p.z+g.z)*.5;
      f.focus=d.kind==='lean'?1.035:d.kind==='magic'?1.035:.764;
      f.width=d.kind==='wave'?2.03:d.kind==='magic'?1.98:1.85;
      f.radius=(d.kind==='hold'?2.4:d.kind==='magic'?2.36:2.07)+narrow()*.48;
      if(d.kind==='lean'&&d.phase==='approach'){
        const gap=range(p,g);
        f.width=clamp(gap+1,1.85,3.6);
        f.radius+=min(.85,gap*.27);
      }
    }
    f.weight=mix(f.weight,active?1:0,1-Math.exp(-dt*4.3));
    if(!active&&f.weight<.002){duetFocus=null;return null}
    p.x=mix(p.x,f.x,f.weight);p.z=mix(p.z,f.z,f.weight);return f;
  }
  function pairTap(hit){
    if(!pair)return false;
    if(pair.phase==='menu'){
      stopMoment();if(hit.owner?.id==='bed')openBed();return true;
    }
    if(pair.kind==='hold'&&pair.phase==='play'&&hit.floor){
      pair.follow=nav.path(pair.frame,hit.floor,up,.334);
      pair.stall=0;return true;
    }
    if(hit.action===momentPrompt){
      pair.reopen=true;stopMoment();
    }else if(pair.kind==='hold'&&pair.phase==='play'&&(hit.owner||hit.action===takeStairs||hit.action===goOut)){
      pair.after=()=>hit.owner?operate(hit.owner):hit.action();
      stopMoment();
    }
    return true;
  }
  addEventListener('keydown',e=>{
    if(!(pair||bedtime)||part!=='play'||e.repeat)return;
    if(e.key==='Escape'||e.code==='KeyE'||e.code==='Space'&&!e.target.closest?.('button')){
      e.preventDefault();e.stopImmediatePropagation();stopMoment();
    }
  },true);
  function finishMoment(dt){
    moments.invite(part==='play'&&!pair&&readyForTwo());
    if(!pair)return;
    const d=pair,g=d.girl;
    if(d.phase==='play'&&d.k>0)duetPose(T,boy,g.body,d.kind,d.k,azimuth+d.frame.a,d.time,d.motion);
    orbitTokens(d);
    if(d.done){
      const task=d.after;
      detachPair();task?.();
    }
  }

