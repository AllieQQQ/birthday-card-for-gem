// Safe take-off patches and the measured tops directly above the upholstery,
// blanket, arm roll and fleece. Units are those of cottageMap.
function householdRoutes(house,rug){
  const nav=house.map,{abs,hypot,atan2,sin,cos,min,max,PI}=Math;
  const point=(x,z,u=0,a=0,y=u*3.29+rug(x,z)*(1-u))=>({x,z,u,a,y});
  const sites={
    desk:point(1.72,-1.21,0,-2.92), study:point(2.26,-2.01,0,-2.52),
    stove:point(-2.63,-1.65,0,-2.81),tea:point(-1.87,-1.02,0,2.96),
    view:point(-1.77,2.10,0,.72),rug:point(.39,-.92,0,-1.22),
    book:point(1.04,-1.48,0,2.91), nook:point(-.84,-.78,0,.75),
    listen:point(1.59,.94,0,.69), hall:point(2.18,-.21,0,-1.4),
    toys:point(.99,.255,1,1.46),bedside:point(-.70,.39,1,PI),
    vanity:point(.142,.668,1,.21),upstairs:point(.68,.49,1,-.79),
    seat:point(1.08,2.49),sofa:point(-1.09,2.45),arm:point(1.24,1.975),
    bed:point(-.7,.508,1,PI)
  };
  const mat=nav.perch, nest=mat.coords(.036,.486), run=mat.coords(.036,1.494);
  const front=-mat.angle*PI/180;
  sites.cloud=point(run.x,run.z,1,front+PI);
  const high={
    sofa:point(-.46,3.10,0,1.83,.632),seat:point(.49,homeSize.seatZ,0,PI,homeSize.seatY),
    arm:point(1.24,3.103,0,PI,.912),cloud:point(nest.x,nest.z,1,front-.34,3.29+mat.top),
    bed:point(-.70,-.606,1,1.54,3.919)
  };
  const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
  const face=(a,b)=>atan2(b.x-a.x,b.z-a.z);
  const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
  const mix=(a,b,f)=>a+(b-a)*f;
  const sat=x=>max(0,min(1,x));
  const ease=(a,b,x)=>{const u=sat((x-a)/(b-a));return u*u*(3-2*u)};
  function turn(c,a,dt,rate=c.human?3.1:5.3){
    const v=arc(c.a,a);
    if(c.human){
      c.a+=max(-rate*dt,min(rate*dt,v));
      return abs(v);
    }
    // Accelerate into the turn. Brake in time for the forepaws to settle.
    const bound=min(1.81,rate,Math.sqrt(2*9*abs(v)),abs(v)*8);
    const goal=Math.sign(v)*bound;
    const speed=(c.yawRate||0)+max(-dt*9.6,min(dt*9.6,goal-(c.yawRate||0)));
    const delta=Math.sign(speed)===Math.sign(v)?Math.sign(v)*min(abs(v),abs(speed*dt)):0;
    c.a+=delta;c.yawRate=dt?delta/dt:0;
    return abs(v-delta);
  }
  const ground=c=>c.u?3.29:rug(c.x,c.z);
  const bottom=(.65-1.085)/.185,top=19+(1.044-.66)/.194;
  const atStair=(i,side)=>{
    const [x,,z]=house.stairAt(i,side);
    return {x,z,y:min(19,max(0,i+.5))*3.29/19};
  };
  const rail=kittenRail(house);
  const boarding=[point(3.80,1.24),point(.48,-1.38,1)];
  function seat(i,dir){
    const p=rail.at(i);
    return {x:p.x,y:p.y,z:p.z,u:0,a:p.yaw-dir*PI/2};
  }
  const lift={rail,i:rail.perch,seat};
  function aboard(c,o,dir,sit,paws,stage){
    const p=seat(lift.i,dir);
    c.x=p.x;c.z=p.z;c.y=p.y;c.a=p.a;c.shadow=p.y;
    o.ride={dir,index:lift.i,paws,stage};
    o.sit=sit;o.tight=sit;o.tail=.82*(1-sit);
  }
  function basketStop(c,o){aboard(c,o,1,1,1,'perch')}
  // Time integral of an eased velocity profile. Used for both an empty
  // return and a loaded journey so the truck never jumps between floors.
  function travel(r,t){
    const {from,to,duration}=r;
    const ramp=min(.87,duration*.44);
    function f(s){
      if(s<=0)return 0;
      if(s>=duration)return 1;
      if(s>duration/2)return 1-f(duration-s);
      const k=s/ramp;
      return (k<1?ramp*k*k*k*(1-.5*k):s-.5*ramp)/(duration-ramp);
    }
    return t>=duration?to:mix(from,to,f(t));
  }
  function drive(from,to,rate){
    return {from,to,elapsed:0,duration:.67+abs(to-from)/rate};
  }
  // One leap, measured from the end of the hind-foot push to first
  // forefoot contact. Pads are solved in the world along the leap chord.
  function hop(c,o,dir,into,src,dst,t){
    const vertical=dst.y-src.y,span=abs(vertical)>.45?.54:.446;
    const k=(t-.304)/span,air=sat(k),length=dist(src,dst);
    const bend=u=>{
      const f=sat(u),r=.26;
      if(f<r)return .5*f*f/r/(1-r);
      if(f>1-r)return 1-.5*(1-f)**2/r/(1-r);
      return (f-.5*r)/(1-r);
    };
    const high=ease(.18,.6,abs(vertical)),apex=.317+.139*high;
    const sweep=k+(into?-1:1)*sin(air*PI)*(.029+.066*high);
    const slide=bend((sweep+.135)/1.29);
    const rise=vertical*air+4*apex*air*(1-air);
    c.x=mix(src.x,dst.x,slide);c.z=mix(src.z,dst.z,slide);
    c.y=src.y+rise;c.shadow=into?src.y:dst.y;
    const bearing=face(src,dst),align=into?dst.a:src.a;
    c.a=align+arc(align,bearing)*(into?1-ease(.36,1,k):ease(-.56,.06,k));
    const squat=ease(0,.173,t)*(1-ease(.173,.332,t));
    const toes=ease(-.27,-.025,k)*(1-ease(0,.37,k));
    const first=ease(.95,1.117,k)*(1-ease(1.117,1.56,k));
    const last=ease(1.045,1.24,k)*(1-ease(1.24,1.7,k));
    const thrust=sin(PI*air);
    o.jump=thrust;o.jumpPhase=air;o.crouch=squat;o.press=toes;
    o.land=first;o.hipDip=last;o.tail=.82-(into?.53:.41)*thrust;
    o.lift=(into?.235:-.35)*(1-ease(.23,1.1,k))-.12*first;
    o.ride={stage:into?'board':'exit',dir,index:lift.i,phase:k,paws:0,
      steady:into?ease(-.54,.01,k):1-ease(.83,1.69,k),
      onFloor:into?1-ease(.015,.51,k):ease(.55,.98,k),
      chest:thrust*(into?35:-31)*(1-air)-8*first,
      hip:(into?-49:14)*thrust+40*thrust*air,pads:[]};
    for(let i=0;i<4;i++){
      const front=i>=2,lead=i%2===0?0:.039;
      const u=sweep-lead;
      const advance=front?bend((u+.142)/1.142):bend((u+.012)/1.161);
      const swing=front?ease(-.28,.21,u)*(1-ease(.21,.89,u)):
        ease(.01,.36,u)*(1-ease(.38,.88,u));
      const lift=front?ease(-.29,.015,u)*(1-ease(.23,.72,u)):
        ease(.05,.53,u)*(1-ease(.56,.91,u));
      const fold=front?0:ease(.43,.87,u)*(1-ease(.92,1.214,u));
      const delay=front?19*ease(.72,.97,k)*(1-ease(.97,1.043,k))*(lead?1:0):0;
      const z=(front?133:-140)+1000*length*(advance-slide)+(front?43:-34)*swing;
      const y=(front?(into?126:137):63)*lift+(into?127:124)*fold+delay;
      const pitch=(front?.32:-.72)*swing+(front?0:.26*fold);
      o.ride.pads.push({y,z,pitch});
    }
    return k>=1.72;
  }
  function basketRide(c,j,o,dt,ctx){
    const dir=j.up?-1:1,perched=c.spot==='step';
    const origin=perched?rail.perch:j.up?rail.last:rail.first;
    const dest=j.perch?rail.perch:j.up?rail.first:rail.last;
    const target=boarding[1-j.up],stop=seat(origin,dir);
    function occupied(p){
      return (ctx.hero.u===p.u&&(dist(ctx.hero,p)<.615||ctx.reserved?.some(b=>dist(b,p)<.62)))||
        ctx.actors.some(b=>b!==c&&b.u===p.u&&!b.spot&&!b.onStair&&dist(b,p)<(b.human?.62:.49));
    }
    if(!j.trip){
      if(!perched&&!c.onStair&&(ctx.hiking||ctx.flight||ctx.actors.some(b=>b!==c&&b.onStair)))return false;
      c.onStair=true;
      j.trip={stage:perched?'travel':'call',clock:0,
        start:{x:c.x,y:c.y,z:c.z},drive:drive(origin,dest,c.leo?3.96:3.8),
        call:drive(lift.i,origin,5.7),pause:perched?.63:0};
    }
    const r=j.trip;
    const transition=stage=>{r.stage=stage;r.clock=0};
    const t=r.clock+=dt;
    if(r.stage==='call'){
      const aim=face(c,stop);
      const error=turn(c,aim,dt,2.3);
      o.look=max(-.57,min(.57,arc(c.a,aim)*.75));o.tail=.82;o.lift=.19;
      if(r.call.from!==origin)lift.i=travel(r.call,t);
      if(lift.i===origin&&error<.006&&!c.pose.q.pads&&!ctx.hiking&&
         !occupied(boarding[j.up])&&t>(r.call.from===origin?.19:r.call.duration+.17)){
        c.a=aim;c.yawRate=c.speed=0;transition('board');
      }
    }else if(r.stage==='board'){
      if(hop(c,o,dir,true,r.start,stop,t))transition('settle');
    }else if(r.stage==='settle'){
      const sit=ease(.055,.805,t),paws=ease(.38,1.08,t);
      aboard(c,o,dir,sit,paws,r.stage);
      o.look=.27*dir*sit;o.lift=.12*dir*sit;
      if(t>=1.23)transition('travel');
    }else if(r.stage==='travel'){
      const near=t-r.pause,progress=sat(near/r.drive.duration);
      j.i=lift.i=travel(r.drive,near);
      aboard(c,o,dir,1,1,r.stage);
      const watch=ease(0,.19,progress)*(1-ease(.67,.96,progress));
      o.look=dir*(.31+.19*sin(t*2.11)+.61*watch);
      o.lift=dir*.13+.049*cos(t*2.3);
      if(near>r.drive.duration+.24){
        if(j.perch)return true;
        transition('dock');
      }
    }else if(r.stage==='dock'){
      aboard(c,o,dir,1,1,r.stage);
      o.look=.08*dir;o.lift=-.27;
      if(!ctx.hiking&&!ctx.approachingStairs&&!occupied(target)&&t>.26)transition('rise');
    }else if(r.stage==='rise'){
      const paws=1-ease(.025,.65,t),sit=1-ease(.18,.84,t);
      aboard(c,o,dir,sit,paws,r.stage);
      o.lift=-.29;o.look=.065*dir;
      if(t>.92&&!ctx.hiking&&!ctx.approachingStairs&&!occupied(target)){
        r.landing=target;transition('exit');
      }
    }else if(r.stage==='exit'){
      if(hop(c,o,dir,false,seat(dest,dir),target,t)){
        c.u=1-j.up;c.onStair=false;c.y=ground(c);return true;
      }
    }
    return false;
  }
  function stairs(c,j,o,dt,ctx,time){
    if(!c.human)return basketRide(c,j,o,dt,ctx);
    const i=j.i??(j.up?top:bottom);
    const dir=j.up?-1:1,dest=j.up?bottom:top;
    // Preserve the single-file landing and the invitation path in the loft.
    const occupiedExit=ctx.hero.u===1-j.up&&dist(ctx.hero,nav.landing[1-j.up])<(j.up?.87:1.65);
    if((ctx.flight||occupiedExit)&&!c.onStair)return false;
    const passing=ctx.bed?.invite&&ctx.actors.some(b=>b.spot==='step'&&!b.actions[0]?.trip);
    if(j.i==null&&(ctx.actors.some(b=>b!==c&&b.onStair&&!(passing&&b.spot==='step'))||ctx.hiking))return false;
    if(passing)j.outside=true;
    c.onStair=true;
    const angle=min(1,max(0,i/15))*PI/2+(j.up?0:PI);
    if(!j.aligned){
      const d=turn(c,angle,dt,4.45);
      if(d>.09||j.t<.27)return false;
      j.aligned=true;j.age=0;
    }
    j.age+=dt;
    const rate=ctx.bed?.invite?4.88:3.63;
    const speed=rate*min(1,.19+j.age*3.1,.29+abs(dest-i)*.97);
    const k=i+dir*min(abs(dest-i),dt*speed);
    const width=(j.outside?-.28:.185-.39*ease(6.65,2.72,abs(k-lift.i)))*ease(bottom,bottom+2.19,k)*ease(top,top-2.19,k);
    const pos=atStair(k,width);
    // Don't walk off a stair into somebody standing on the landing.
    const resident=ctx.actors.some(b=>b!==c&&b.human!==c.human&&!(j.outside&&b.spot==='step')&&
      pos.y+1.17>=b.y&&b.y+.54>=pos.y&&
      dist(pos,b)<min(.62,dist(c,b)));
    if(resident||!ctx.hiking&&ctx.hero.u===1-j.up&&abs(k-dest)<4.4&&
       dist(pos,ctx.hero)<.552&&dist(pos,ctx.hero)<dist(c,ctx.hero)){
      j.age-=dt;o.stair={i,amount:1,dir,height:c.y,width};return false;
    }
    j.i=k;
    const weight=ease(bottom,-.36,k)*ease(top,19,k);
    j.startOffset??=c.y-atStair(i,width).y;
    c.stride+=dist(c,pos);Object.assign(c,pos);
    c.y+=j.startOffset*(1-ease(0,.36,j.age));
    c.a=min(1,max(0,k/15))*PI/2+(j.up?0:PI);
    o.walk=.89;
    o.stair={i:k,amount:weight,dir,height:c.y,width};
    c.shadow=min(19,max(0,Math.ceil(k)))*3.29/19;
    if(k===dest){c.onStair=false;c.u=1-j.up;return true}
    return false;
  }
  function leap(c,j,o,dt){
    const near=j.to;
    if(!j.start){
      o.tail=.64;
      const d=turn(c,face(c,near),dt,5.22);
      o.look=max(-.7,min(.7,arc(c.a,face(c,near))*.66));
      if(d>.05){j.ready=0;return false}
      if((j.ready=(j.ready||0)+dt)<.22||c.pose.q.pads)return false;
      j.start={x:c.x,z:c.z,y:c.y};j.t=0;
    }
    const a=j.start,up=near.y>a.y,high=abs(a.y-near.y)>.78;
    const span=high?.62:.51;
    const k=sat((j.t-.275)/span),v=ease(0,1,k);
    const apex=high?.49:.44;
    // A ballistic arc, with separate paw extension and after-landing
    // compression. The floor shadow is never lifted into the air.
    c.x=mix(a.x,near.x,v);c.z=mix(a.z,near.z,v);
    c.y=mix(a.y,near.y,k)+4*apex*k*(1-k);
    c.shadow=k<(up?.54:.42)?a.y:near.y;
    o.crouch=ease(0,.195,j.t)*(1-ease(.195,.353,j.t));
    o.jump=Math.sin(PI*k);o.jumpPhase=k;o.tail=.65;
    o.lift=.14*(up?1:-1)*(1-k);
    const land=j.t-span-.275;
    if(!j.bump && ((j.spot==='cloud' && land>=0) || (c.spot==='cloud' && !up && k>0))){
      j.bump=true;house.bumpToys?.(up?1:-.68);
    }
    o.land=ease(-.047,.088,land)*(1-ease(.088,.34,land));
    // Load the haunches last, reach with the forepaws first. While the
    // front supports the landing, the back pads finish their own arc.
    o.press=ease(.14,.268,j.t)*(1-ease(.27,.388,j.t));
    o.hind=ease(-.126,-.022,land)*(1-ease(-.01,.11,land));
    o.hipDip=ease(-.006,.132,land)*(1-ease(.132,.34,land));
    if(land>.34){c.spot=j.spot||'';return true}
  }
  function couch(c,j,o){
    const t=j.out?1-sat(j.t/1.98):sat(j.t/1.98);
    const f=ease(0,.36,t),s=ease(.45,.99,t);
    j.from??=c.a;
    const side=sites.seat,target=high.seat;
    const angle=face(side,{x:target.x,z:2.695});
    const a=j.out?angle:j.from+arc(j.from,angle)*ease(0,.14,t);
    c.a=a+arc(a,PI)*ease(.27,.5,t);
    const x=mix(side.x,target.x,f),z=mix(side.z,2.695,f);
    c.stride+=hypot(x-c.x,z-(j.z??z));j.z=z;
    c.x=x;c.z=mix(z,target.z,ease(.33,1,s));c.y=target.y*s+.60*s*(1-s);
    c.shadow=0;
    o.walk=.87*ease(0,.087,t)*(1-ease(.29,.4,t));o.sit=s;
    if(j.t>=1.98){c.spot=j.out?'':'seat';return true}
  }
  return {sites,high,ground,point,turn,stairs,leap,couch,dist,face,arc,mix,ease,sat,basketStop,lift,boarding,hop,aboard};
}
