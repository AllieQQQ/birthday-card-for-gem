  // Each doll approaches a separate patch of floor. Keep those anchors
  // while seated, so getting up can reverse even a half-finished motion.
  let bedtime=null,bedFocus=null;
  const bedsidePlace=x=>({target:{x,z:.254},v:0,sit:0,retry:0});
  function openBed(kind){
    if(!up||steps||sequence||bedtime)return;
    if(rest){stand(()=>openBed(kind));return}
    clearHover();halt();trip=[];pending=onArrival=null;speed=0;
    wave=lookBack=-10;showAction(null);
    bedtime={menu:true,boy:bedsidePlace(-.99),friend:bedsidePlace(-.37),
      nap:0,light:0,wide:0,clock:0,shared:0,waiting:0};
    if(kind)chooseBed(kind);else bedButtons(bedtime,'menu');
  }
  function bedButtons(d,name){
    if(d.buttons===name)return;
    d.buttons=name;moments.bed(name);
  }
  function chooseBed(kind){
    if(kind==='together'&&pair){
      detachPair();openBed(kind);return;
    }
    const d=bedtime;
    if(!d||d.leaving)return;
    if(kind==='riseBed'){leaveBed();return}
    if(kind==='daylight')kind='together';
    if(kind==='awaken')kind='sitBed';
    const first=d.menu;
    d.menu=false;d.kind=kind;d.waiting=0;
    if(first&&kind==='stars')d.wide=1;
    d.invite=kind==='together'||kind==='stars';
    const g=lady(),b=nav.local(H);
    if(first&&d.invite&&g.u===1&&!g.onStair){
      // Preserve their order in the narrow aisle, even when one of them
      // starts beyond the pillow. Whoever is nearer the headboard sits left.
      if(g.x<b.x&&g.x<.26)
        [d.boy,d.friend]=[d.friend,d.boy];
    }
    if(!first&&d.boy.v===1&&(!d.invite||d.friend.v===1))bedButtons(d,kind==='nap'?'nap':d.invite?(kind==='stars'?'stars':'two'):'solo');
    if(first||d.invite&&!d.girl)bedButtons(d,d.invite&&!g.u?'invite':'walk');
    bedView(d);canvas.focus({preventScroll:true});
  }
  function bedView(d){
    d.lens={age:0,yaw:wantYaw,pitch:wantPitch,zoom};
  }
  function releaseBed(d,reset=false){
    restoreBedLamp(d);
    resetLap(d);
    if(d.girl){
      const g=d.girl;
      if(reset&&d.friend.v){
        Object.assign(g,d.friend.target,{y:3.29,a:0});
        g.pose.q.sit=g.pose.q.star=0;
      }
      g.spot='';g.shadow=3.29;
      releaseGirl({girl:g,changed:true});
    }
    house.twilight.value=0;showConstellation(0,0);
    bedtime=null;moments.close();
    if(!reset){houseAction();d.after?.()}
  }
  function resetBed(){
    if(bedtime)releaseBed(bedtime,true);
    bedFocus=null;
  }
  function leaveBed(task){
    const d=bedtime;
    if(!d||d.leaving)return;
    d.after=task;d.leaving=true;d.invite=false;
    if(!d.boy.v&&!d.friend.v){releaseBed(d);return}
    moments.close();d.buttons=null;
  }
  function bedTap(hit){
    const d=bedtime;
    if(!d)return false;
    if(d.menu){leaveBed();return true}
    const f=hit.owner;
    if(f?.toggle||f?.pluck||f?.id==='perch'){operate(f);return true}
    if(hit.action===momentPrompt&&!d.invite&&!d.nap&&!d.leaving){
      chooseBed('together');return true;
    }
    if(f?.id==='bed'||hit.action===momentPrompt)leaveBed();
    else if(f||hit.action)leaveBed(()=>f?operate(f):hit.action());
    return true;
  }
  function walkBed(who,place,other,human,dt,leave){
    const goal=place.target,old={x:who.x,z:who.z};
    if(!place.ready&&!leave){
      if(range(goal,who)>.004){
        if(!place.route?.length&&t>=place.retry){
          place.route=walkingRoute(who,goal,human?.205:.22,other,true);
          place.needRoom=!place.route;place.retry=t+.32;
        }
        const v=place.route?.length?walkTo(who,place.route,dt,human?1.04:1.41,other,true):0;
        place.stall=v>0?0:(place.stall||0)+dt;
        if(place.stall>.55){place.route=null;place.stall=0;place.needRoom=true}
        if(human)who.stride+=v;
        return clamp(range(old,who)/(max(.001,dt)*(human?1.06:1.55)));
      }
      who.a=approachAngle(who.a,0,dt*4.55);
      if(abs(arc(who.a,0))>.008)return 0;
      place.needRoom=false;place.ready=true;
    }
    if(!place.ready)return 0;
    place.v=clamp(place.v+dt*(leave?-1:1)*(reduced.matches?1.45:1)/1.16);
    const u=place.sit=smooth(0,1,place.v);
    who.a=0;who.x=goal.x;
    who.z=mix(goal.z,human?-.127:-.153,smooth(.36,.98,u));
    who.y=3.29+(human?homeSize.seatY*u+.60*u*(1-u):0);
    return 0;
  }
  function restoreBedLamp(d){
    if(d.lamp){d.lamp.goal=1;d.lamp=null}
  }
  function starSequence(d,dt,full){
    const watching=d.kind==='stars'&&!d.leaving;
    if(watching&&full&&!d.kittens)startLap(d);
    // Each cat finishes turning and tucking its paws before lights out.
    const ready=watching&&full&&!d.kittens.back&&d.kittens.cats.every(cat=>cat.settled);
    if(ready&&!d.light){
      const lamp=house.fixtures.get('wallLamp');
      if(lamp.goal){d.lamp=lamp;lamp.goal=0}
    }else if(!ready)restoreBedLamp(d);
    d.light=clamp(d.light+dt*(ready?.92:-1.75));
    d.glow=smooth(0,1,d.light);
    // Hold the wide shot through the fade. Start tracing from the first
    // star only once the camera has finished moving in.
    const closeUp=ready&&d.light===1;
    d.wide=clamp(d.wide+dt*(closeUp?-1/1.65:watching?1/1.24:-1/1.28));
    if(!d.light)d.clock=0;
    else if(d.clock||closeUp&&!d.wide)d.clock+=dt;
  }
  function bedFrame(dt){
    const d=bedtime;
    if(!d)return false;
    const dx=joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA');
    const dz=joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW');
    if(hypot(dx,dz)>.075)leaveBed();
    if(!bedtime)return false;
    if(d.menu){boy.animate(t,dt,0,'idle');interiorCamera(dt);return true}
    const b=nav.local(H),g=lady(),seat=d.boy,friend=d.friend;
    b.a=hero.rotation.y-azimuth;
    if(d.invite&&!d.girl&&g.u===1&&!g.onStair){
      d.girl=g;g.pivot=null;g.headAim=null;g.followLook=false;g.lookSide=0;
      g.actions.length=0;
    }
    const occupied=residents.actors.some(c=>!c.human&&
      (c.spot==='bed'||c.actions[0]?.kind==='jump'&&c.actions[0].spot==='bed'&&c.actions[0].start));
    const waiting=occupied&&!d.leaving;
    const leaving=d.leaving&&!d.kittens&&d.light===0&&d.nap===0;
    const other=g.u&&!g.onStair?g:null;
    speed=waiting?0:walkBed(b,seat,other,false,dt,leaving);
    if(d.girl){
      const o=d.pose=soloGirl();
      o.walk=waiting?0:walkBed(g,friend,b,true,dt,leaving);
      o.sit=friend.sit;o.star=smooth(.08,.91,o.sit)*(1-(d.kittens?.light||0));
      o.look=clamp(arc(g.a,yawOf(g,b)),-.53,.53)*(1-o.walk);
      o.tilt=.07+.045*sin(t*1.48);
    }
    const full=seat.v===1&&(!d.invite||friend.v===1);
    if(!d.leaving&&!full){
      d.waiting+=dt;
      bedButtons(d,waiting?'kitten':d.invite&&!d.girl?'invite':'walk');
      if(d.waiting>32){leaveBed();if(!bedtime)return false}
    }
    if(full&&!d.leaving){
      if(d.invite)d.shared+=dt;
      const mode=d.kind==='nap'?'nap':d.invite?(d.kind==='stars'?'stars':'two'):'solo';
      bedButtons(d,mode);
    }
    const lying=full&&d.kind==='nap'&&!d.leaving;
    d.nap=clamp(d.nap+dt*(lying?1:-1)*(reduced.matches?1.55:1)/1.98);
    starSequence(d,dt,full);
    if(d.nap>0){
      const turn=smooth(.18,.68,d.nap);
      b.a=PI*.5*turn;
      b.x=mix(seat.target.x,-.796,turn);
      b.z=mix(-.153,-.615,smooth(.25,.72,d.nap));
    }
    project(b.x,b.z,3.29);hero.rotation.y=azimuth+b.a;
    if(d.nap)boy.animate(t,dt,0,'nap',d.nap);
    else if(seat.sit)boy.animate(t,dt,0,'sit',seat.sit,1,{height:.590,kind:'bed'});
    else boy.animate(t,dt,speed,speed>.01?'walk':'idle');
    if(d.lens){
      const l=d.lens;l.age+=dt;
      const k=smooth(0,reduced.matches?.3:.93,l.age);
      if(drag?.moved||held('KeyQ'))d.lens=null;
      else{
        const angle=azimuth+(d.kind==='nap'?.37:d.invite?.19:.28);
        wantYaw=l.yaw+arc(l.yaw,angle)*k;
        wantPitch=mix(l.pitch,d.kind==='nap'?.41:d.invite?-.158:-.052,k);
        zoom=mix(l.zoom,1,k);
        if(k===1)d.lens=null;
      }
    }
    interiorCamera(dt);
    if(d.leaving&&!seat.v&&!friend.v)releaseBed(d);
    return true;
  }
  function bedLens(dt,p){
    const d=bedtime,active=d&&!d.menu;
    if(!active&&!bedFocus)return;
    const f=bedFocus??={weight:0};
    if(active){
      const nap=smooth(0,.96,d.nap),wide=smooth(0,1,d.wide),k=mix(d.glow,1,wide);
      const seated=d.boy.sit;
      const join=d.invite?1:d.friend.sit;
      const cx=mix(d.boy.target.x,-.68+.23*narrow()*(d.boy.target.x+.68)*(1-wide),join);
      f.x=mix(p.x,mix(cx,-1.085,nap),seated);
      f.z=mix(p.z,mix(-.157,-.605,nap),seated);
      f.focus=mix(mix(1.02,1.28,k),.89,nap);
      f.width=mix(1.46+.28*join,1.98,nap);
      // Keep the orbit clear of the wardrobe as the view pans across
      // the bed, so collision checks never cut the zoom short.
      f.radius=mix(1.80+.18*join+.48*narrow(),1.62,k);
      f.height=mix(1.98,1.82,nap)+.57*k;
      // On phones keep the leftmost sitter and the approaching cat in view.
      f.maxFov=99+12*narrow()*wide;
      if(wide){
        f.x+=(.454-.065*narrow())*wide*seated;f.focus-=.435*wide;
        f.width+=1.91*wide;f.height+=.61*wide;
      }
    }
    f.weight=mix(f.weight,active?1:0,1-Math.exp(-dt*5));
    if(!active&&f.weight<.003){bedFocus=null;return}
    p.x=mix(p.x,f.x,f.weight);p.z=mix(p.z,f.z,f.weight);return f;
  }
  function bedDetails(d){
    if(d.menu)return;
    const k=d.glow,p=d.nap,b=hero.duet,g=d.girl?.body.root.duet;
    const joined=d.boy.sit*d.friend.sit;
    const look=smooth(.04,.9,joined),sign=d.boy.target.x<-.7?1:-1;
    if(d.invite&&look<1){
      const q=d.boy.sit*(1-look);
      b.neck.rotation.y+=q*sign*(.76+.11*sin(2*t));
      b.neck.rotation.z-=q*sign*.088;
    }
    if(g&&look>0){
      // Trade a glance and a nod. The second pair of eyes follows a beat later.
      const beat=d.shared,his=.65+.35*sin(1.26*beat),hers=.71+.29*sin(1.26*beat-.81);
      const nod=.083*sin(beat*5)*smooth(.74,1,sin(1.32*beat));
      const turn=(rig,x,y,z)=>{
        const r=rig.neck.rotation;
        r.set(mix(r.x,x,look),mix(r.y,y,look),mix(r.z,z,look),'YXZ');
      };
      turn(b,mix(.13+nod,-.48,k),sign*mix(.88*his,.33,k),-sign*.067);
      turn(g,mix(-.15+.04*sin(beat*2),-.55,k),-sign*mix(.87*hers,.32,k),sign*.101);
      b.eyelids(smooth(.98,1,sin(beat*1.4+.4))*look);
    }
    const u=d.boy.sit;
    if(u){
      const snuggle=smooth(.08,.78,p),hand=b.coat.localToWorld(S.V(0,475,141));
      const x=d.boy.target.x-.41*sign;
      const drift=S.V().copy(nav.world(x,-.025,3.29+1.06+.05*sin(t*2)));
      heart.position.lerp(drift.lerp(hand,snuggle),u);
      heart.quaternion.slerp(b.coat.getWorldQuaternion(new T.Quaternion()),snuggle);
    }
    house.twilight.value=k+.43*smooth(.36,1,p);
    showConstellation(k*smooth(0,.36,d.clock),d.clock,sign);
  }
