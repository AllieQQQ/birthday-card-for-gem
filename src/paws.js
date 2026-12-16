// Pad positions live in the same coordinate system as the floor, not the
// pelvis. A supporting foot keeps its contact point and yaw until toe-off.
// Only a swinging foot is allowed to choose a new place on the floor.
function makePawTracks(cat,rug){
  const {hypot,cos,sin,atan2,exp,abs,min,max,PI}=Math;
  const clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const diff=(a,b)=>atan2(sin(b-a),cos(b-a));
  const mix=(a,b,k)=>a+(b-a)*k;
  // Rear left, rear right, fore left, fore right. Hind foot leads the
  // shoulder on the same side. A short trot approaches a diagonal gait.
  const feet=[0,.5,.21,.71].map((phase,i)=>({
    i,phase,front:i>=2,side:i%2?1:-1,dx:(i%2?1:-1)*(i>=2?.041:.067),dz:i>=2?.133:-.14,
    step:null,local:{x:0,y:0,z:0,pitch:0,yaw:0,air:0}
  }));
  const pads=feet.map(p=>p.local);
  let x=cat.x,y=cat.y,z=cat.z,a=cat.a,vx=0,vz=0,omega=0;
  let phase=0,effort=0,still=1,travel=false,weight=0;
  function target(f,out,lead=0){
    const turn=max(-.45,min(.45,omega*lead));
    const yaw=cat.a+turn,co=cos(yaw),si=sin(yaw);
    // A turning cat opens its stance a little. Leave space for the
    // opposite paw to pass on the inside of the curve.
    const width=f.dx+f.side*(f.front?.034:.017)*ease(abs(omega)/1.49);
    const xx=cat.x+(vx*cos(turn*.5)+vz*sin(turn*.5))*lead+width*co+f.dz*si;
    const zz=cat.z+(vz*cos(turn*.5)-vx*sin(turn*.5))*lead+f.dz*co-width*si;
    out.x=xx;out.z=zz;out.a=yaw;
    out.y=cat.spot||cat.onStair?cat.y:cat.u?3.29:rug(xx,zz);
  }
  function start(f,duration){
    f.step={age:0,duration,x:f.x,z:f.z,y:f.y,a:f.a,to:{}};
  }
  function advance(q,dt,job){
    const da=diff(a,cat.a),dx=cat.x-x,dz=cat.z-z,dist=hypot(dx,dz);
    x=cat.x;y=cat.y;z=cat.z;a=cat.a;
    q.tailLag=q.ride?0:(q.tailLag||0)*exp(-dt*5.6)+da*1.55;
    const blocked=q.ride||q.stair||q.jump>0||q.land>.01||q.crouch>.02||
      (job.kind==='jump'&&job.start)||q.lie>.035||q.sit>.035||q.stretch>.04||q.wash>.03;
    if(blocked||!dt){
      travel=false;still=1;vx=vz=omega=effort=weight=0;
      q.pads=null;q.pace=q.forward=q.beat=0;q.swing=0;q.corner=0;q.transfer=0;
      return;
    }
    const moving=dist>.00002||abs(da)>.0014;
    const follow=1-exp(-dt*19);
    vx+=follow*(dx/dt-vx);vz+=follow*(dz/dt-vz);
    omega+=(1-exp(-dt*25))*(da/dt-omega);
    const speed=hypot(vx,vz),rot=abs(omega);
    // One stride contains four successive landings. Shorten steps through
    // turns, and stretch time at low speed instead of shuffling in place.
    const hz=min(2.64,max(1.41+.24*min(1,speed/.49),hypot(max(speed,dist/dt)/.323,rot/.806)));
    if(!travel&&moving){
      travel=true;phase=.08;
      for(const f of feet){
        const oldX=cat.x, oldZ=cat.z,oldA=cat.a;
        const co=cos(oldA-da),si=sin(oldA-da);
        f.x=oldX-dx+f.dx*co+f.dz*si;f.z=oldZ-dz+f.dz*co-f.dx*si;
        f.y=cat.spot||cat.onStair?y:cat.u?3.29:rug(f.x,f.z);
        f.a=oldA-da;f.step=null;f.last=-1;
        // Begin with a short diagonal two-paw pickup from a square stance.
        // Otherwise one foreleg would have to reach back almost a full stride.
        if(f.i===3)start(f,.125);
      }
    }
    if(!travel){q.pads=null;q.pace=q.forward=q.beat=0;q.swing=0;q.corner=0;q.transfer=0;return}
    still=moving?0:still+dt;
    const active=still<.027;
    const strength=clamp(speed/.57+rot*.23);
    effort+=follow*((active?strength:0)-effort);
    const prev=phase;
    if(active)phase+=hz*dt;
    let pending=false;
    const co=cos(a),si=sin(a);
    const trot=ease((speed-.715)/.23);
    for(const f of feet){
      const v=f.local;
      const homeX=x+f.dx*co+f.dz*si,homeZ=z+f.dz*co-f.dx*si;
      const gap=hypot(f.x-homeX,f.z-homeZ);
      const offset=f.phase+(f.front?.067*trot:0);
      const cycle=Math.floor(phase-offset);
      const pair=feet[f.i^1];
      const canStep=!pair.step||(f.i<pair.i&&pair.step.age+dt>=pair.step.duration);
      if(!f.step&&canStep&&active&&(cycle>f.last||gap>(f.front?.110:.113))){
        // Each side must wait for the opposite leg to take its weight.
        // Advancing a pickup at a tight bend consumes its scheduled beat.
        const first=prev<.16;
        start(f,first?.17:(f.front?.434:.406)/hz);
        f.last=Math.max(cycle,Math.round(phase-offset));
      }
      if(!f.step&&!active&&(gap>.00042||abs(diff(a,f.a))>.021)){
        // At the end of a turn set the paws down in two small diagonal steps.
        const second=f.front===(f.side>0);
        if(canStep&&(!second||still>.108))start(f,.117+.079*ease(gap/.076));
        pending=true;
      }
      v.air=v.pitch=0;
      if(f.step){
        const s=f.step,to=s.to;
        s.age+=dt;
        const u=clamp(s.age/s.duration);
        const horizon=(s.duration-s.age)+.292/hz;
        const movingFoot=active&&horizon>0;
        const look=movingFoot?min(horizon,.339):0;
        target(f,to,look);
        // Give the planted pad its full width. On a pivot the other foot
        // must go round it instead of stepping across the animal's midline.
        const sideGap=((to.x-pair.x)*co-(to.z-pair.z)*si)*f.side;
        if(movingFoot&&sideGap<.073){
          const add=min(.12,.073-sideGap)*f.side;
          to.x+=co*add;to.z-=si*add;
        }
        const reach=hypot(to.x-homeX,to.z-homeZ);
        if(reach>.167){
          const k=.167/reach;
          to.x=mix(homeX,to.x,k);to.z=mix(homeZ,to.z,k);
        }
        if(!cat.spot&&!cat.onStair&&!cat.u)to.y=rug(to.x,to.z);
        if(!s.goal)s.goal={...to};
        // Re-plan early in the swing; settle on the chosen spot before
        // touchdown, even if the body is already rounding another corner.
        const aim=s.goal,r=1-exp(-dt*33*(1-ease((u-.61)/.36)));
        aim.x=mix(aim.x,to.x,r);aim.z=mix(aim.z,to.z,r);aim.y=mix(aim.y,to.y,r);
        aim.a+=diff(aim.a,to.a)*r;
        const clip=kittenStep(f.front,u);
        const k=mix(clip.advance,ease(u),.55*ease(rot/1.5)),lift=clip.lift;
        const stepSize=hypot(s.x-aim.x,s.z-aim.z),reachScale=min(1,stepSize/.215);
        const bow=lift*f.side*(f.front?.005:.008)*reachScale;
        f.x=mix(s.x,aim.x,k)+co*bow;f.z=mix(s.z,aim.z,k)-si*bow;
        const floor=cat.u||cat.spot||cat.onStair?mix(s.y,aim.y,k):rug(f.x,f.z);
        f.y=max(floor,mix(s.y,aim.y,k))+lift*((f.front?.036:.031)*Math.sqrt(reachScale)+.0012)*(.25+.75*ease(stepSize/.029));
        f.a=s.a+diff(s.a,aim.a)*k;
        v.pitch=(clip.pitch+lift*(f.front?.31:.21)*(1.13-1.46*u))*reachScale;
        v.air=lift*Math.sqrt(reachScale);
        if(u>=1)f.step=null;
        pending=true;
      }
      const rx=f.x-x,rz=f.z-z;
      v.x=(co*rx-si*rz-f.dx)*1000;
      v.z=(si*rx+co*rz-f.dz)*1000;
      v.y=(f.y-y)*1000;
      v.yaw=diff(a,f.a);
    }
    weight+=(1-exp(-dt*14))*((pads[0].air-pads[1].air+pads[3].air-pads[2].air)-weight);
    q.pads=pads;q.pace=effort;q.swing=sin((phase-.12)*2*PI);q.beat=cos((phase-.08)*4*PI);
    q.corner=max(-1,min(1,omega*.27));
    q.transfer=weight;
    q.footfall=phase;q.forward=clamp(speed/.525);
    if(!active&&!pending){travel=false;q.pads=null}
  }
  return advance;
}
