  let petDissolve=null;
  function petFade(){
    // Copy a just-rendered frame before the WebGL back buffer is released.
    if(reduced.matches)return;
    const cover=document.createElement('canvas');
    cover.width=canvas.width;cover.height=canvas.height;
    cover.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
    cover.getContext('2d').drawImage(canvas,0,0);
    petDissolve?.remove();stage.appendChild(cover);petDissolve=cover;
    cover.animate([{opacity:1},{opacity:0}],{duration:440,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{
      cover.remove();if(petDissolve===cover)petDissolve=null;
    };
  }
  function rememberPetFrame(){
    print.render(day,cam,null,0,1,1);petFade();
  }
  function petPuppet(actor,p){
    const puppet={...p,u:p.u||0,leo:actor.leo};
    const advance=makePawTracks(puppet,rug);
    const idle={kind:'walk'},hop={kind:'jump',start:true};
    return (dt,place,q,ground=place.y,air=false)=>{
      Object.assign(puppet,place);
      advance(q,dt,air?hop:idle);
      actor.rig.visible=true;
      actor.render(t+actor.offset,puppet,q,ground);
    };
  }
  // Borrow the existing carriage, cat rigs and paw solver for the night
  // scene. Their normal paths and reservations stay paused until daylight.
  function startLap(d){
    const {lift}=ourSofa;
    const cats=residents.actors.filter(c=>!c.human).map(c=>{
      const seat=c.leo?d.boy:d.friend,tx=seat.target.x;
      const side=tx<-.68?1:-1,delay=side>0?0:4.58;
      const floor=3.29,lap=floor+(c.leo?.727:.693);
      return {actor:c,tx,side,lap,delay,visible:c.rig.visible,
        draw:petPuppet(c,lift.seat(12,1))};
    });
    d.kittens={age:0,wide:0,light:0,cats,back:0};
    moments.waitForCats(cats);
    if(cats.some(o=>o.actor.u||o.actor.y>2.8))rememberPetFrame();
  }
  function resetLap(d){
    if(!d.kittens)return;
    for(const {actor:c,visible} of d.kittens.cats){
      c.rig.visible=visible;
      c.render(residents.elapsed+c.offset,c,c.pose.q,c.shadow??c.y);
    }
    residents.positionLift?.(residents.lift.i);
    d.kittens=null;
  }
  function lapScene(d,dt){
    const scene=d.kittens;
    if(!scene)return;
    const {lift,boarding,aboard,hop}=ourSofa;
    const leaving=d.leaving||d.kind!=='stars';
    if(leaving||scene.back)scene.back+=dt;
    else scene.age+=dt;
    const {age,back}=scene,top=lift.rail.last,floor=3.29;
    const depart=smooth(0,1.28,back);
    scene.wide=smooth(0,1.24,age)*(1-smooth(11.12,13.52,age))*(1-depart);
    scene.light=smooth(.41,1.66,age)*(1-smooth(.58,1.51,back));
    // The little star moves out of her hands as she makes room.
    if(scene.light){
      const star=d.girl.body.star;
      const end=S.V().copy(nav.world(d.friend.target.x+(d.friend.target.x<-.68?-.389:.389),-.051,4.31+.046*sin(2*t+.43)));
      star.position.lerp(star.parent.worldToLocal(end),scene.light);
    }
    const liftAt=u=>mix(12,top,smooth(0,1.43,u));
    lift.i=age<2.98?liftAt(age):age<4.58?mix(top,12,smooth(2.98,4.52,age)):liftAt(age-4.58);
    residents.positionLift?.(lift.i);
    for(const cat of scene.cats){
      const {tx,side,lap,actor,draw,delay}=cat;
      const u=age-delay,leo=actor.leo;
      const p={u:1,y:floor},q={tail:.85,look:0,lift:.2};
      if(u<0){actor.rig.visible=false;continue}
      if(u<2.13){
        aboard(p,q,1,1-smooth(1.44,2.12,u),1-smooth(1.36,1.95,u),'rise');
        q.lift=.13-.42*smooth(.7,1.8,u);q.look=.22*sin(u*2.2);
      }else if(u<3.22){
        hop(p,q,1,false,lift.seat(top,1),boarding[1],u-2.13);
      }else{
        // Round the footboard before turning to jump. The second cat
        // stops sooner and lands after the first has settled.
        const goal=side>0?7.17:6.55;
        const e=(a,b)=>smooth(a,b,u);
        const around=e(3.47,5.88),across=e(4.79,goal-.26);
        p.x=mix(.48,tx,across)-.051*sin(PI*e(3.22,4.57));
        p.z=mix(-1.38,.462,around)+.021*sin(PI*across);
        p.a=-PI/2*(1-e(3.22,4.05)+e(4.98,5.87)+e(goal-.79,goal-.12));
        q.lift=.11+.43*e(goal-.63,goal);
        const k=clamp((u-goal)/.56),push=sin(PI*k);
        // The dolls can swap seats, so clear each portrait on its own landing.
        if(k===1&&!cat.arrived&&!back){
          cat.arrived=true;moments.waitForCats(scene.cats);
        }
        const up=e(goal-.04,goal+.59),turn=e(goal+.28,goal+1.48);
        const nest=e(goal+1.06,goal+1.95),watch=e(goal+1.52,goal+2.51);
        const edge=leo?.064:.048,final=side*(leo?1.14:1.34);
        const seat=actor.leo?hero.duet:d.girl.body.root.duet;
        const down=clamp((back-.52)/.52),out=smooth(.48,1.1,back);
        const exit=down>0&&k===1,settle=nest*(1-smooth(.015,.53,back));
        if(k>0){
          p.spot='lap';p.x-=side*(leo?.002:.003)*turn;
          p.y=mix(floor,lap,k)+1.27*k*(1-k);
          p.z=mix(.462,edge,up);
          p.a=-PI+arc(-PI,final)*turn;
          p.shadow=mix(floor,lap,smooth(.59,1,k));
        }
        q.jump=push;q.jumpPhase=k;
        q.crouch=e(goal-.33,goal-.13)*(1-e(goal-.13,goal+.018));
        q.land=e(goal+.5,goal+.64)*(1-e(goal+.64,goal+.94));
        q.look=-side*(leo?.78:1.04)*turn+.11*watch*sin(t*1.14+delay);
        q.lift+=-.49*up+watch*((leo?.69:1.04)+.062*sin(1.33*t+delay));
        q.sit=leo?.83*settle:0;q.tight=settle;q.loaf=q.lie=leo?.17*settle:settle;
        q.tail=.85-.52*push-.74*turn;
        q.blink=smooth(.986,1,sin(1.53*t+delay));
        if(back&&k===1){
          const turnOut=smooth(.03,.67,back);
          p.a+=arc(p.a,0)*turnOut;
          q.lift=mix(q.lift,-.28,turnOut);q.look*=1-turnOut;
          q.crouch=.82*sin(PI*clamp((back-.18)/.34))**2;
          if(exit){
            p.y=mix(lap,floor,down)+1.1*down*(1-down);
            p.z=mix(edge,.531,out);p.shadow=floor;
            q.jump=sin(PI*down);q.jumpPhase=down;
            q.land=sin(PI*clamp((back-.98)/.43))**2;
          }
        }
        const attention=e(goal-1.11,goal+.09)*(1-e(goal+1,goal+2.64))*(1-depart);
        seat.neck.rotation.x+=attention*.77;
        const cuddle=e(goal+.31,goal+1.25)*(1-smooth(0,.62,back));
        if(cuddle){
          for(const s of [-1,1]){
            const y=lap+(leo?.13:.131)+.013*sin(2.4*t+s);
            const tip=S.V().copy(nav.world(tx+s*(leo?.135:.123),edge+.049,y));
            reachPalm(T,seat,s,tip,[s,-.72,-.44],cuddle);
          }
        }
      }
      draw(dt,p,q,p.shadow??p.y,!!q.ride||!!p.spot);
    }
    if(back>=(scene.cats.some(c=>age-c.delay>=(c.side>0?7.73:7.11))?1.53:.65)){
      rememberPetFrame();resetLap(d);
    }
  }
