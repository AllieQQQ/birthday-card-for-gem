  // The visitor is the anchor. Route the chosen cat to an open patch on
  // the same floor, keeping the furniture, other occupants and stairs live.
  const petGap=kind=>kind==='heart'?.913:kind==='hold'?.662:.666;
  function catPlace(b,a,x,z){
    return {x:b.x+cos(a)*x+sin(a)*z,z:b.z-sin(a)*x+cos(a)*z};
  }
  function petObstacles(c,b){
    const zones=[{p:b,r:.512}];
    for(const o of residents.actors){
      if(o===c||o.y>up*3.29+.56||o.y<up*3.29-1.05)continue;
      zones.push({p:o,r:o.human?.608:.449});
      const j=o.actions[0],to=j?.trip?.landing||(j?.start&&j.kind==='jump'&&j.to);
      if(to&&to.u===up)zones.push({p:to,r:.5});
    }
    // A moving resident may already have come close. Allow a step away.
    for(const zone of zones)zone.gap=min(zone.r,range(zone.p,c)-.001);
    return (x,z)=>zones.some(({p,gap})=>hypot(p.x-x,p.z-z)<gap);
  }
  function petView(b,p,a){
    const center={x:(b.x+p.x)/2,z:(b.z+p.z)/2};
    const current=yaw-azimuth;
    let best=-Infinity,angle=current,high=0;
    for(const offset of [-1.42,1.42,-1.12,1.12,-1.79,1.79,-.85,.85,-2.04,2.04,-.63,.63,-2.33,2.33]){
      const v=a+offset,room=lensRoom(center,v,2.05,up?1.09:.82);
      let score=1.8*room-.57*abs(arc(current,v))-.86*abs(abs(offset)-1.42);
      // The boy's hat masks a seated cat from over his shoulder.
      score-=4*smooth(1.67,2.3,abs(offset));
      // The human's face may be clear while a bed or a rail hides the
      // cat. Test sight lines from paw and cheek level, then a higher view.
      const reach=min(1.76,room),eye=catPlace(center,v,0,reach);
      const occluded=(target,base,slope)=>{
        const rise=.68+reach*slope-base;
        for(let k=.07;k<1;k+=.065){
          if(nav.blocked(mix(target.x,eye.x,k),mix(target.z,eye.z,k),up,.066,base+k*rise))return true;
        }
        return false;
      };
      const lift=occluded(p,.2,.36)||occluded(b,.48,.36);
      if(lift)score-=occluded(p,.25,.85)||occluded(b,.51,.85)?6:1.3;
      if(room<1.14)score-=4*(1.14-room);
      // Prefer the side of the reaching hand, unless it would spin the
      // camera around or put another resident in front of the gesture.
      if(offset<0)score+=.32;
      if(petVisit.kind==='hold')score+=.8*max(0,1-abs(offset+.93));
      for(const other of residents.actors){
        if(other===petVisit.actor||other.u!==up||other.onStair)continue;
        const dx=other.x-center.x,dz=other.z-center.z;
        const depth=dx*sin(v)+dz*cos(v);
        if(depth>.24&&depth<room+.22&&abs(dx*cos(v)-dz*sin(v))<.49)score-=other.human?2.5:.43;
      }
      if(score>best){best=score;angle=v;high=lift?.28:0}
    }
    return {angle,score:best,high};
  }
  function petPlan(d,b){
    const c=d.actor,gap=petGap(d.kind),avoid=petObstacles(c,b);
    const start=yawOf(b,c),choices=[];
    for(let i=0;i<24;i++){
      const a=start+i*PI/12,p=catPlace(b,a,0,gap);
      if(nav.blocked(p.x,p.z,up,c.pad)||avoid(p.x,p.z))continue;
      // Check the whole reach, including the slight shift as the cat sits.
      const free=(x,z,pad)=>{
        const point=catPlace(b,a,x,z);
        return !nav.blocked(point.x,point.z,up,pad);
      };
      if(!free(0,gap*.5,.156)||!free(.065,gap,.146))continue;
      if(d.kind==='hold'&&(!free(.203,.375,.13)||!free(-.21,.375,.13)))continue;
      const open=free(0,gap+.126,.132);
      const cost=range(c,p)+.14*abs(arc(start,a))+(open?0:.48);
      choices.push({p,a,cost});
    }
    choices.sort((a,b)=>a.cost-b.cost);
    let chosen,quality=Infinity;
    for(const option of choices){
      if(chosen&&option.cost>quality+.35)break;
      const {p,a}=option;
      const path=nav.path(c,p,up,c.pad,avoid);
      if(range(path.at(-1)||c,p)>.003)continue;
      let extra=0,last=c;
      for(const node of path){extra+=range(node,last);last=node}
      const view=petView(b,p,a);
      const rating=option.cost+.95*(extra-range(c,p))+.28*max(0,4.2-view.score);
      if(rating<quality){chosen={goal:p,a,path,view};quality=rating}
      if(rating<.09)break;
    }
    if(!chosen)return false;
    Object.assign(d,chosen,{blocked:0});
    return true;
  }
  // Take a short, collision-tested step clear of a landing. This is the
  // only time we move the visitor to make space for the arriving cat.
  function petAside(d,b,p){
    const start=yawOf(p,b);
    const blocked=(x,z)=>residents.contacts.blocks(x,z,b.y,.01);
    const radii=up&&range(p,ourSofa.boarding[1])<.02?[1.13,.96,.78]:[.78,.96,1.18];
    for(const r of radii){
      for(const offset of [0,.48,-.48,.94,-.94,1.47,-1.47,2.08,-2.08,PI]){
        const end=catPlace(p,start+offset,0,r);
        if(nav.blocked(end.x,end.z,up,.22)||blocked(end.x,end.z)||range(b,end)>1.48)continue;
        const path=nav.path(b,end,up,.22,blocked);
        if(range(path.at(-1)||b,end)>.005)continue;
        d.aside=path;d.path=null;d.goal=null;return;
      }
    }
  }
  function stepAside(d,b,dt){
    const route=d.aside;
    if(!route?.length)return 0;
    const to=route[0],gap=range(b,to);
    if(gap<.004){route.shift();return 0}
    const angle=yawOf(b,to);
    b.a=approachAngle(b.a,angle,6.2*dt);
    const step=min(gap,dt*1.1*(1-smooth(.36,1.48,abs(arc(b.a,angle)))));
    const dx=sin(angle)*step,dz=cos(angle)*step;
    if(residents.contacts.fraction(b.x,b.z,b.y,dx,dz)<1){d.aside=null;return 0}
    b.x+=dx;b.z+=dz;b.y=pairFloor(b.x,b.z);
    if(step>=gap)route.shift();
    return step;
  }
  function petApproach(d,b,dt){
    const c=d.actor,old={x:c.x,z:c.z};
    if(!d.path&&t>=d.retry){
      if(!petPlan(d,b)){
        d.retry=t+.52;
        for(const other of residents.actors){
          if(other===c||other.u!==up)continue;
          if(range(other,b)<1.55||range(other,c)<1.06)
            residents.makeSpace(other,range(other,b)<range(other,c)?b:c,true);
        }
        if(d.blocked>1.25&&range(c,b)<.61)petAside(d,b,c);
      }
    }
    while(d.path?.length&&range(c,d.path[0])<.003)d.path.shift();
    const node=d.path?.[0];
    const gap=node?range(c,node):0;
    const angle=node?yawOf(c,node):yawOf(c,b);
    // When making room for the heart after a stroke, take a small step
    // backwards without turning away from the hand and spinning back.
    const back=d.path?.length===1&&gap<.34&&abs(arc(angle,c.a))>PI/2&&abs(arc(c.a,yawOf(c,b)))<.85;
    const facing=node&&!back?angle:yawOf(c,b)+(d.kind==='hold'?.17:d.kind==='heart'?.21:.25);
    const da=abs(arc(c.a,facing));
    c.a=approachAngle(c.a,facing,dt*min(3.6,.46+da*6));
    let walk=0;
    if(node){
      const v=(back?.56:c.leo?.86:.96)*(1-smooth(.12,.94,da))*(.22+.78*smooth(0,.31,range(c,d.goal)));
      c.speed+=clamp(v-c.speed,-dt*4,dt*3);
      const step=min(gap,dt*c.speed);
      const x=c.x+step*sin(angle),z=c.z+step*cos(angle);
      if(nav.blocked(x,z,up,c.pad)||petObstacles(c,b)(x,z)){
        c.speed=0;d.path=d.goal=null;d.retry=t+.12;
      }else{
        c.x=x;c.z=z;c.y=pairFloor(x,z);
        if(step>=gap-.0001)d.path.shift();
      }
      const move=range(old,c);c.stride+=move;walk=clamp(move/max(.001,dt*.78));
    }else c.speed=0;
    d.blocked=walk>.016||da>.06?0:d.blocked+dt;
    const q=c.pose.update(residents.elapsed,dt,{stride:c.stride,walk,tail:c.leo?.94:.81,
      look:clamp(arc(c.a,back?yawOf(c,b):angle),-.57,.57),lift:.38-.29*walk});
    q.ride=null;c.shadow=c.y;c.track(q,dt,{kind:'walk'});
    if(!node&&d.path&&da<.013&&abs(arc(b.a,d.a))<.015&&!d.aside?.length){
      d.phase='play';d.time=0;d.initial={look:q.gaze,lift:q.pitch,tail:q.tail};
    }
  }
