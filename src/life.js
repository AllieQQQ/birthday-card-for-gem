// A small, independently clocked schedule for each resident. No timers or
// animation callbacks survive the frame. Leaving the house freezes this clock.
function makeLife(house,cast,rug){
  const {sin,cos,PI,hypot,abs,max,min,atan2}=Math,nav=house.map;
  const {sites,high,ground,point,turn,stairs,leap,couch,dist,face,arc,mix,ease,sat,basketStop,lift,boarding}=householdRoutes(house,rug);
  const actors=cast.build();
  const [girl,whiskey,leo]=actors;
  const positionLift=cast.mount?.(lift.rail);
  let now=0,hero,ctx,sofaUntil=0,busyChair=null,noticed=null;
  let called=null;
  const sequence={
    girl:[['stove',22],['tea',20],['seat',30],['vanity',22],['toys',22],['bedside',19],
      ['view',21],['study',26],['tea',23],['seat',35],['desk',26]],
    whiskey:[['visit',6],['circle',8],['rug',18],['bed',54],['nook',14],['sofa',39],
      ['visit',9],['girl',14],['rug',18],['sofa',47],['bed',62]],
    leo:[['cloud',18],['book',16],['listen',6],['arm',29],['hall',9],
      ['study',19],['step',14],['cloud',26],['book',20],['arm',35]]
  };
  const shelf=lift.seat(lift.rail.perch,1);
  for(const [n,c] of actors.entries()){
    const start=[sites.desk,high.sofa,shelf][n];
    Object.assign(c,start,{
      actions:[],count:0,routeIndex:0,stride:0,seed:[3317,1984,4271][n],speed:0,
      spot:['','sofa','step'][n],pad:c.human?.205:.145,radius:c.human?.227:.174,
      attention:0,near:false,cool:4+n*2.8,offset:[.4,4.7,8.8][n],
      pose:makeExpression(c.id,[1.32,3.29,5.7][n]),onStair:n===2,
      paused:false,passed:0,evade:0
    });
    if(!c.human)c.track=makePawTracks(c,rug);
    c.actions.push({kind:'rest',place:['desk','sofa','step'][n],t:0,length:[20,3.52,13.2][n],first:true,a:c.a});
  }
  const contacts=makeResidentContacts(actors);
  const {catGap}=contacts;
  const random=c=>(c.seed=c.seed*16807%2147483647)/2147483647;
  const job=(kind,values={})=>({kind,t:0,...values});
  const walk=p=>job('walk',{to:p});
  const jump=(to,spot='')=>job('jump',{to,spot});
  const floorActors=c=>actors.filter(b=>b!==c&&!b.spot&&!b.onStair&&b.u===c.u);
  function toFloor(c){
    const s=c.spot;
    if(s!=='step'&&s!=='seat')c.actions.push(job('rise',{length:c.pose.q.roll?2.75:c.pose.q.side?1.82:.95}));
    if(s==='seat')c.actions.push(job('sit',{out:true}));
    if(s==='cloud')c.actions.push(jump(sites.cloud));
    if(s==='arm')c.actions.push(jump(sites.arm));
    if(s==='sofa'||s==='bed'){
      const off=s==='sofa'&&(ctx.seat==='sofa'||now<sofaUntil);
      c.actions.push(jump(off?point(-1.79,2.31):sites[s]));
    }
  }
  const free=(c,p)=>!nav.blocked(p.x,p.z,p.u,c.pad);
  function near(c,anchor,r,a){
    for(const add of [0,.49,-.49,.98,-.98,1.5,-1.5,2.08,-2.08,2.64,-2.64,PI]){
      const p=point(anchor.x+sin(a+add)*r,anchor.z+cos(a+add)*r,anchor.u);
      if(free(c,p)&&actors.every(b=>b===c||b.u!==p.u||dist(p,b)>.51)&&
         (hero.u!==p.u||dist(p,hero)>.59)){
        p.a=face(p,anchor);return p;
      }
    }
  }
  function schedule(c,where,length){
    c.goal=where;
    let p=sites[where];
    const taking=ctx.seat;
    if((where==='visit'||where==='circle')&&hero.u===c.u&&!ctx.hiking&&!taking){
      if(where==='circle'){
        const start=face(hero,c),nodes=[];
        for(let k=1;k<=24;k++){
          const a=start+2*PI*k/24;
          const d=.77+.04*sin(2*a);
          const pos=point(hero.x+sin(a)*d,hero.z+cos(a)*d,c.u,a+PI);
          if(!free(c,pos)||floorActors(c).some(b=>dist(pos,b)<.48))break;
          nodes.push(pos);
        }
        if(nodes.length>=16){
          toFloor(c);
          for(const to of nodes)c.actions.push(job('walk',{to,loop:true}));
          c.actions.push(job('rest',{place:'circle',a:nodes.at(-1).a,length}));
          return;
        }
      }
      p=near(c,hero,.77,face(hero,c)+(now<15?-.42:.35));
    }
    if(where==='girl'&&girl.u===c.u&&!girl.onStair)p=near(c,girl,.75,face(girl,c));
    if(!p&&where!=='step'){
      where=c.u?'upstairs':'nook';p=sites[where];
    }
    if(where==='sofa'&&(taking==='sofa'||now<sofaUntil)){
      where='rug';p=sites.rug;
    }
    if(where==='bed'&&ctx.bed){where='upstairs';p=sites.upstairs}
    if(where==='step')p=boarding[0];
    if(p.u===undefined)p={...p,u:0};
    toFloor(c);
    let deck=c.u;
    if(c.spot==='step'){
      const dir=p.u===1?1:-1;
      c.actions.push(job('stairs',{up:dir<0?1:0,i:2.336}));deck=p.u;
    }
    if(deck!==p.u){
      c.actions.push(walk(c.human?{...nav.landing[deck],u:deck}:boarding[deck]),job('stairs',{up:deck}));deck=p.u;
    }
    c.actions.push(walk(p));
    if(where==='seat')c.actions.push(job('sit'));
    if(where==='step')c.actions.push(job('stairs',{up:0,perch:true}));
    if(where==='sofa'||where==='bed')c.actions.push(jump(high[where],where));
    if(where==='arm')c.actions.push(jump(high.arm,'arm'));
    if(where==='cloud')c.actions.push(jump(high.cloud,'cloud'));
    c.actions.push(job('rest',{place:where,length,a:where==='step'?shelf.a:(high[where]||p).a}));
  }
  function next(c){
    let [tag,duration]=sequence[c.id][c.routeIndex++%sequence[c.id].length];
    // Quiet visits vary in length. Guard against trying to visit the same
    // perch while an earlier trip is still winding down.
    if(c.spot&&tag===c.spot)tag=c.u?'upstairs':'rug';
    schedule(c,tag,duration*(.91+.24*random(c)));
  }
  // Keep any leap or lift trip that has already started. Only replace
  // future stops, so a cancellation never drops a passenger in midair.
  function cancelCall(c){
    if(!c||called!==c)return;
    const j=c.actions[0];
    c.actions.length=j?.start||j?.trip?1:0;
    c.goal='';c.petLanding=null;called=null;
  }
  function callPet(c,level){
    if(!hero)return false;
    if(called!==c){
      if(called)cancelCall(called);
      const j=c.actions[0];
      c.actions.length=j?.start||j?.trip?1:0;
      called=c;c.goal='called';
    }
    if(!c.actions.length){
      const q=c.pose.q;
      if(c.spot==='step')c.actions.push(job('stairs',{up:1-level}));
      else if(c.spot||max(q.sit,q.lie,q.stretch,q.turn)>.04)toFloor(c);
      else if(c.u!==level)c.actions.push(walk(boarding[c.u]),job('stairs',{up:c.u}));
      else{cancelCall(c);return true}
    }
    const j=c.actions[0];
    if(j.kind!=='jump'||j.start)c.petLanding=null;
    if(c.u!==level||c.spot==='step'||j.trip){
      const other=c===leo?whiskey:leo;
      // The resident asleep in the parked basket first rides to the
      // nearest stop, then walks away from the boarding patch.
      if(other.spot==='step'&&!other.actions[0]?.trip&&!girl.onStair){
        other.actions.length=0;schedule(other,'hall',6);
      }
      for(const p of boarding){
        if(hero.u===p.u&&dist(hero,p)<.68)c.petLanding=p;
        for(const b of actors){
          const front=b.actions[0];
          if(b.u!==p.u||b.spot||b.onStair||!front)continue;
          if(b===c&&!actors.some(r=>r!==c&&r.onStair))continue;
          const waiting=front.kind==='stairs'||b.actions[1]?.kind==='stairs';
          if(dist(b,p)>(waiting?1.5:.71))continue;
          if(hero.u===p.u&&dist(b,hero)<.68)c.petLanding=b;
          // Leave room for a resident already on the landing to step
          // out into the aisle before the passenger can jump down.
          if(!c.petLanding&&hero.u===p.u&&dist(b,p)<.62&&dist(b,hero)<1.14&&
             j.trip?.stage==='dock'&&j.trip.clock>.65){
            const a=face(b,hero);
            c.petLanding=point(b.x+.49*sin(a),b.z+.49*cos(a),p.u);
          }
          if(front.kind==='stairs'){
            // A walker may already be at the threshold with no room to
            // enter. Return to the same patch after the passenger lands.
            b.actions.unshift(walk(point(b.x,b.z,b.u)));
          }
          makeSpace(b,p,true);
        }
      }
      if(girl.onStair&&dist(nav.landing[level],hero)<.68)c.petLanding=nav.landing[level];
    }
    return false;
  }
  const clearance=c=>c.human?.552:.612;
  const reservedForBed=(x,z)=>x<.03&&x>-1.5&&z<.69&&z>-.32;
  // Check the two residents independently of the player's right of way.
  // A resident already inside a newly reserved path may walk back out.
  function catBlocked(c,x,z,moving=false){
    if(c.human){
      if(moving)return contacts.fraction(c.x,c.z,c.y,x-c.x,z-c.z,c,true)<1;
      return contacts.blocks(x,z,c.u*3.29,.012,c,true);
    }
    const near=p=>hypot(x-p.x,z-p.z)<(moving?min(catGap,dist(c,p)):catGap+.012);
    if((girl.onStair?girl.y<=c.y+.54&&c.y<=girl.y+1.17:c.u===girl.u)&&
       (near(girl)||girl.actions[0]?.clear?.some(near)))return true;
    return c.u===hero.u&&!!ctx.reserved?.some(near)&&!(moving&&c.actions[0]?.flee);
  }
  function occupied(c,x,z,people,ignoreHero=false){
    if(catBlocked(c,x,z))return true;
    if(busyChair&&busyChair.until>now&&busyChair.u===c.u&&hypot(x-busyChair.x,z-busyChair.z)<.51)return true;
    if(!ignoreHero&&hero.u===c.u&&hypot(x-hero.x,z-hero.z)<clearance(c))return true;
    if(ctx.flight&&c.u!==hero.u&&dist(nav.landing[c.u],{x,z})<.69)return true;
    if(ctx.bed&&c.u&&reservedForBed(x,z))return true;
    if(ctx.chair&&c.u===(ctx.chair.kind==='vanitySeat'?1:0)&&[ctx.chair.start,ctx.chair.front,ctx.chair.end].some(p=>hypot(x-p.x,z-p.z)<clearance(c)))return true;
    return people.some(b=>hypot(x-b.x,z-b.z)<c.radius+b.radius+.063);
  }
  function plan(c,j){
    const others=floorActors(c),clear=(x,z)=>occupied(c,x,z,others);
    if(!free(c,j.to)||clear(j.to.x,j.to.z))return false;
    const fromD=dist(c,hero);
    const avoid=(x,z)=>{
      if(!clear(x,z))return false;
      if(fromD<clearance(c)&&hypot(x-hero.x,z-hero.z)>fromD)return false;
      if(c===called&&!catBlocked(c,x,z,true)&&others.every(b=>hypot(x-b.x,z-b.z)>=min(dist(c,b),c.radius+b.radius+.063)))return false;
      return true;
    };
    // At invitation speed a diagonal can just graze the first newel.
    const pad=c.pad+(c===called ? .01 : c.human&&!c.u&&ctx.bed?.invite ? .005 : 0);
    const nodes=nav.path(c,j.to,c.u,pad,avoid);
    if(dist(nodes.at(-1)||c,j.to)>.045)return false;
    j.path=nodes;return true;
  }
  function follow(c,j,o,dt){
    const threshold=c.actions[1]?.kind==='stairs';
    const invited=c.human&&ctx.bed?.invite;
    // Let the passenger walk off the landing before the girl steps into
    // the narrow gap between the cupboard and the bottom tread.
    const yielding=threshold&&invited&&!c.u&&actors.some(b=>!b.human&&!b.spot&&!b.onStair&&
      dist(b,nav.landing[b.u])<(b.u?1.02:1.33));
    if(threshold&&called&&called!==c&&called.u!==hero.u&&!j.flee){
      j.t=0;return;
    }
    // Don't enter a one-cat-wide aisle head on with someone disembarking.
    // Back up into the room until they have passed the foot of the bed.
    if(c===called&&threshold&&!j.flee){
      const gap=dist(c,j.to);
      const leaving=floorActors(c).find(b=>dist(b,j.to)<min(gap,1.56)&&
        (c.u?b.z<.12&&b.z>-1.81&&b.x>.15:b.x>2.63&&b.z>.52));
      if(leaving){
        makeSpace(leaving,j.to,true);
        if(gap<1.95||dist(c,leaving)<.9){
          makeSpace(c,j.to,true);
          return;
        }
      }
    }
    const flightBusy=yielding||threshold&&actors.some(b=>b!==c&&b.onStair&&
      !(invited&&(b.spot==='step'&&!b.actions[0]?.trip||dist(c,j.to)>1.04)));
    if(threshold&&!j.flee&&(flightBusy||ctx.flight||ctx.hiking)){
      // Wait clear of the landing, not in the centre of the doorway.
      j.t=0;
      // The upper landing has a single-file approach beside the footboard.
      // A resident already waiting there must leave room for a descending
      // visitor before waiting for the flight itself to clear.
      const besideRail=c.u&&(
        ctx.flight&&hero.u&&c.z>-.56&&c.z<.34&&c.x>.22&&c.x<1.22||
        !c.human&&girl.onStair&&dist(c,nav.landing[1])<.76&&c.z>-1.15);
      if(!besideRail&&dist(c,j.to)>.65)return;
      if(!j.held){
        const p=besideRail?point(1.335,-.063,1):c.u?point(.83,-1.95,1):point(2.74,.93);
        j.held=true;j.path=null;
        c.actions.unshift(walk(p));
      }
      return;
    }
    if(!j.flee&&j.t>19&&c!==called){
      c.actions.splice(1,Infinity,job('rest',{place:'wait',a:c.a,length:3.4}));return true;
    }
    if(c.goal==='visit'&&!j.flee&&c.u===hero.u&&now>(j.followAt||0)&&j.t<4.2&&dist(j.to,hero)>1.27){
      const side=near(c,hero,.748,face(hero,c));
      if(side){j.to=side;j.path=null}
      j.followAt=now+.66;
    }
    if(dist(j.to,c)<.006)return true;
    if(!j.path?.length){
      if(j.retry>now)return;
      if(!plan(c,j)){
        if(called&&j.flee&&j.t>.95)return true;
        j.retry=now+.54+random(c)*.38;
        if(c===called){
          for(const b of floorActors(c))if(dist(b,c)<.92||dist(b,j.to)<1.2)makeSpace(b,c,true);
          return;
        }
        if((j.failed=(j.failed||0)+1)>5){
          // A visitor is standing on our preferred patch. Rest where
          // there is room instead of cutting across the furniture.
          c.actions.splice(1,Infinity,job('rest',{place:'wait',a:c.a,length:3.2}));return true;
        }
        return;
      }
    }
    const target=j.path[0],d=dist(c,target);
    if(d<.004){j.path.shift();return !j.path.length}
    let angle=face(c,target);
    if(!c.human){
      // Steer the shoulders towards the next leg of the route before
      // arriving at the bend. The collision-tested route itself stays intact.
      const after=j.path[1]||(j.loop&&c.actions[1]?.loop?c.actions[1].to:null);
      if(after&&d<.27){
        const corner=arc(angle,face(target,after));
        angle+=max(-.5,min(.5,corner*.5))*ease(.28,.015,d);
      }
    }
    const v=turn(c,angle,dt,j.loop?4.1:c.human?4.8:4.3);
    const speed=c.human?(j.flee?(j.urgent?1.71:1.23):ctx.bed?.invite?1.25:.799):
      j.flee?(j.urgent?.86:.76):c.leo?.54:c.goal==='visit'?.722:.596;
    const throttle=(1-ease(.21,c.human?1.15:.82,v))*(j.loop?1:.39+.61*ease(0,.28,dist(c,j.to)));
    if(!c.human){
      const cornerSpeed=1-.40*ease(.92,2.6,abs(c.yawRate||0));
      const stopping=j.loop&&c.actions[1]?.loop?1:(.19+.81*ease(0,.34,dist(c,j.to)));
      const desired=speed*(1-ease(.15,.78,v))*cornerSpeed*stopping;
      c.speed+=max(-dt*3.5,min(dt*2.65,desired-c.speed));
      o.look=max(-.64,min(.64,arc(c.a,angle)*.7));
    }
    const amt=min(d,dt*(c.human?speed*throttle:c.speed));
    const x=mix(c.x,target.x,amt/d),z=mix(c.z,target.z,amt/d);
    const others=floorActors(c);
    const entering=hero.u===c.u&&hypot(x-hero.x,z-hero.z)<min(dist(c,hero),clearance(c));
    if(entering||catBlocked(c,x,z,true)||nav.blocked(x,z,c.u,c.pad)||occupied(c,x,z,others)&&
          !(dist(c,hero)<clearance(c)&&hypot(x-hero.x,z-hero.z)>=dist(c,hero))&&
          !((j.flee||c===called||catBlocked(c,c.x,c.z))&&others.every(b=>hypot(x-b.x,z-b.z)>=min(dist(c,b),c.radius+b.radius)))){
      j.path=null;j.retry=now+.26;return;
    }
    c.x=x;c.z=z;c.y=ground(c);
    c.stride+=amt;o.walk=sat(amt/max(.001,dt*speed)*1.25);
    o.tail=c.human?0:c.leo?.99:.61;
    if(amt>=d-.001){j.path.shift();return !j.path.length}
  }
  // Clear a genuinely blocked path in short steps while keeping her facing
  // the visitor. Advance the hips between the two grounded foot positions.
  function sideStep(c,j,o,dt){
    const s=j.aside,dx=j.to.x-s.x,dz=j.to.z-s.z;
    const k=min(s.count,s.progress+dt/s.duration);
    const i=min(s.count-1,Math.floor(k)),p=k-i;
    const first=sat(p*2),second=sat(p*2-1);
    const w=(i+.5*(ease(.035,.965,first)+ease(.035,.965,second)))/s.count;
    const x=s.x+dx*w,z=s.z+dz*w;
    if(catBlocked(c,x,z,true)||nav.blocked(x,z,c.u,c.pad)||hero.u===c.u&&hypot(x-hero.x,z-hero.z)<min(dist(c,hero),clearance(c))||floorActors(c).some(b=>hypot(b.x-x,b.z-z)<min(dist(b,c),b.radius+c.radius+.03))){
      j.aside=null;j.path=null;return false;
    }
    s.progress=k;c.x=x;c.z=z;c.y=ground(c);
    const lateral=dx*cos(c.a)-dz*sin(c.a);
    o.pivot={lead:lateral>=0?1:-1,angle:0,body:w*s.count-i,first,second,
      side:lateral/s.count,forward:(dx*sin(c.a)+dz*cos(c.a))/s.count};
    return k>=s.count;
  }
  function makeSpace(c,p,urgency){
    const job0=c.actions[0];
    if(c.spot||c.onStair||c.evade>now||!job0||!['walk','rest','rise'].includes(job0.kind))return;
    const clearing=called&&p===boarding[c.u];
    const d=dist(c,p),a=clearing&&d<.01?(c.u?0:-PI/2):face(p,c);
    const other=floorActors(c);
    const sideways=c.human&&job0.kind==='rest';
    const angles=sideways&&urgency?[1.36,-1.36,.89,-.89,0]:[0,.78,-.78,1.36,-1.36,1.94,-1.94,2.5,-2.5];
    for(const r of [.58,.85,1.14])for(const v of angles){
      const q=point(c.x+r*sin(a+v),c.z+r*cos(a+v),c.u);
      if(dist(q,p)<max(clearing&&!c.human?.51:.6,d+.12)||!free(c,q)||occupied(c,q.x,q.z,other))continue;
      let safe=true;
      for(let k=1;k<=12;k++){
        if(nav.blocked(mix(c.x,q.x,k/12),mix(c.z,q.z,k/12),c.u,c.pad)){safe=false;break}
      }
      if(!safe)continue;
      if(job0.flee)return;
      if(job0.kind==='walk')job0.path=null;
      const avoid=job('walk',{to:q,path:[q],flee:true,urgent:urgency});
      if(sideways)avoid.aside={x:c.x,z:c.z,count:Math.ceil(r/.201),progress:0,duration:urgency?.258:.354};
      if(job0.kind==='rise')c.actions.splice(1,0,avoid);
      else{
        c.actions.unshift(avoid);
        if(c.pose.q.sit>.1||c.pose.q.lie>.1)c.actions.unshift(job('rise',{length:c.pose.q.side?1.7:.55}));
      }
      c.evade=now+1.66;
      return;
    }
  }

  // Turn in place about the midpoint of the shoes. Commit a short pair of
  // steps at a time: changes in the visitor's bearing cannot drag a support
  // foot sideways, or reverse the swing leg while it is in the air.
  function pivot(c,delta,o,dt){
    if(!c.pivot){
      const angle=delta/Math.ceil(abs(delta)/.86);
      c.pivot={start:c.a,angle,t:0,duration:.319+.158*abs(angle)};
    }
    const beat=c.pivot;
    beat.t+=dt;
    const k=sat(beat.t/beat.duration),lead=Math.sign(beat.angle);
    const body=ease(.075,.925,k);
    c.a=beat.start+beat.angle*body;
    // A brief double-support between steps gives the hips time to shift.
    const first=sat((k-.025)/.438),second=sat((k-.523)/.442);
    o.pivot={lead,angle:beat.angle,body,first,second};
    if(k>=1)c.pivot=null;
  }
  function standingGaze(c,j,o,dt,watch){
    const greeting=j.first&&j.t<1.83;
    const restAngle=j.a??c.a;
    const previous=c.a,gap=arc(c.a,restAngle),age=now-(c.started??0);
    const focus=watch?face(c,hero):restAngle;
    let da=arc(c.a,focus);
    // A visitor crossing directly behind her should not send her head
    // around the long way just because atan2 crosses its branch cut.
    if(watch){
      if(abs(da)>2.62&&c.lookSide)da=c.lookSide*abs(da);
      else if(abs(da)>.12)c.lookSide=Math.sign(da);
    }
    const leading=greeting?j.t<.29:watch?age<.21:now<c.returnAfter;
    const settled=(c.pose.q.walk||0)<.01;
    // The shoulders cover casual glances. Keep a little head turn after
    // a bigger change, with hysteresis to avoid shuffling as he moves.
    if(watch&&abs(da)>1.04)c.followLook=true;
    if(!watch||abs(da)<.55)c.followLook=false;
    const step=watch?(c.followLook?da-Math.sign(da)*.41:0):gap;
    const timeLeft=watch?min(j.length-j.t,c.attention-now):j.length-j.t;
    const begin=!leading&&settled&&timeLeft>.48&&abs(step)>.063;
    if(c.pivot||begin)pivot(c,step,o,dt);
    if(watch||greeting||c.pivot||abs(gap)>.063){
      const angle=da-(c.a-previous);
      const target=max(-1.06,min(1.06,angle));
      const aim=greeting?ease(.05,.37,j.t):watch?ease(0,.22,age):ease(.01,.46,abs(angle));
      o.look=mix(o.look||0,target,aim);
    }
  }

  function rest(c,j,o,dt){
    const k=j.t,s=j.place,remaining=j.length-k,f=c.offset+k;
    c.speed=0;
    if(!c.human&&!j.first&&!j.faced){
      // Decide the resting direction once, while still on all fours.
      // A seated observer follows a moving visitor with the head only.
      if(j.bearing==null){
        const visitor=s==='girl'?girl:hero;
        const greet=['visit','circle','girl'].includes(s)&&visitor.u===c.u&&dist(c,visitor)<1.85;
        j.bearing=greet?face(c,visitor):(j.a??c.a);
      }
      const a=arc(c.a,j.bearing);
      o.look=max(-.86,min(.86,a*.82));o.tail=c.leo?.83:.52;
      j.prep=(j.prep||0)+dt;
      if(j.prep>.12||abs(a)<.19)turn(c,j.bearing,dt,2.94);
      if(abs(a)<.018)j.settle=(j.settle||0)+dt;
      j.t=0;j.faced=j.settle>.25&&!c.pose.q.pads;
      return false;
    }
    o.look=.24*sin(f*.65)*ease(.1,.78,sin(.47*f))+.062*cos(f*.81);
    o.lift=.033*cos(f*1.3);
    if(c.human){
      o.tilt=.055+.15*ease(.55,.98,sin(.96*f));
      if(s==='seat'){o.sit=1;o.star=1}
      if(['stove','tea','study','vanity','bedside'].includes(s)){
        o.lean=.46+.32*sin(.75*k);
        o.lift=-.115-.06*sin(k*.71);
      }
      if(s==='view')o.lift=.19;
      if(s==='toys')o.lift=.034+.085*sin(k*.84);
      if(j.first&&k<5.46){
        j.a=-1.035;
        o.tilt=.05+.197*ease(.43,1.46,k)*(1-ease(2.04,3.32,k));
        o.wave=ease(1.63,2.12,k)*(1-ease(3.82,4.41,k));
        o.lift+=.09*ease(.12,1.3,k)*(1-ease(4.5,5.4,k));
        o.blink=ease(.56,.65,k)*(1-ease(.69,.79,k));
      }
    }else if(c.leo){
      if(s==='step'||s==='cloud'||s==='arm'){
        o.sit=1;o.tight=true;
        if(s==='arm')o.tail=.64;
        if(s==='cloud'){
          // From a planted sit Leo follows the spring, then surveys the room.
          const glance=ease(.78,1.68,k)*(1-ease(3.15,4.04,k));
          o.look=.21*sin(f*.68)-.92*glance;
          o.lift=.06*cos(f*.74)+.10*glance;
        }
        if(j.first){o.look=-.42*ease(2.5,3.94,k)+.08*sin(1.22*k);o.lift=.151}
      }else if(s==='listen'||s==='hall'){
        o.turn=ease(.38,1.43,k)*(1-ease(3.85,4.86,k));o.tail=1;
        j.shoulder??=arc(c.a,face(c,hero))<0?-1:1;
        o.shoulder=j.shoulder;o.look=.21*j.shoulder;
      }else if(s==='study'||s==='book'){
        o.lift=-.433*ease(0,1.52,k)*(1-ease(4,5.11,k));
        o.sit=ease(4.9,5.95,k);
        o.wash=ease(7.8,8.44,k)*(1-ease(10.06,10.68,k));
      }else{
        o.stretch=ease(.22,1.21,k)*(1-ease(2.4,3.5,k));
        o.lie=ease(4.42,5.62,k);
      }
    }else if(s==='sofa'&&j.first){
      o.lie=1;o.loaf=1;o.sleep=1-ease(1.15,1.73,k);
      o.lift=.37*ease(1.12,2.18,k);o.look=.52*ease(1.24,2.27,k);
    }else if(s==='sofa'||s==='bed'){
      o.lie=1;
      if(s==='bed')o.side=ease(1.39,3.21,k);
      else o.loaf=1;
      o.sleep=ease(2.8,4.8,k)*ease(0,2.4,remaining);
    }else if(s==='rug'){
      o.stretch=ease(.18,1.22,k)*(1-ease(2.32,3.28,k));
      o.lie=ease(3.36,4.22,k);
      o.side=ease(4.66,5.98,k)*(1-ease(11.62,12.61,k));
      o.roll=ease(6.37,7.64,k)*(1-ease(9.11,10.44,k));
      o.loaf=ease(13.27,14.52,k);
    }else{
      o.sit=ease(.27,1.15,k);
      if(s==='visit'||s==='circle'||s==='girl'){
        const friend=s==='girl'?girl:hero;
        if(friend.u===c.u&&dist(c,friend)<1.8){
          o.lift=.43+.07*sin(f);o.look=watch(c,friend,1.19);
        }
      }
      if(s==='nook'||s==='circle'||s==='girl')o.wash=ease(2.71,3.45,k)*(1-ease(5.54,6.23,k));
    }
    return k>=j.length;
  }
  function watch(c,p,limit){
    const a=arc(c.a,face(c,p));
    // At the blind spot retain the previous side until the subject has
    // clearly crossed it, instead of flipping at the +/- pi discontinuity.
    const yaw=abs(a)>2.61&&c.lookSide?abs(a)*c.lookSide:a;
    if(abs(yaw)>.11)c.lookSide=Math.sign(yaw);
    return max(-limit,min(limit,yaw));
  }
  function observe(c,j,o,dt){
    const same=hero.u===c.u&&!ctx.hiking,d=same?dist(hero,c):20;
    if(d>2.25){
      c.near=false;
      if(c.human&&c.attention>now){c.attention=now;c.returnAfter=now+.14}
    }
    if(!c.near&&d<1.72&&now>=c.cool){
      c.near=true;c.cool=now+9+random(c)*6;c.attention=now+2.25+random(c);c.started=now;
      if(c.human){c.returnAfter=c.attention+.14;c.followLook=false;c.lookSide=0}
    }
    if(c.leo&&!o.jump&&!o.wash&&!o.stair&&noticed&&noticed.u===c.u&&noticed.end>now&&dist(noticed,c)<2.14){
      o.look=watch(c,noticed,1.12);o.lift=-.06;return;
    }
    const standing=c.human&&!c.spot&&j.kind==='rest'&&!c.onStair;
    const attentive=c.attention>now&&same;
    if(standing)standingGaze(c,j,o,dt,attentive);
    if(attentive&&!o.stair&&!o.jump&&!o.roll&&!o.side&&!o.wash&&!o.sleep){
      if(!standing)o.look=watch(c,hero,c.human?1.05:1.12);
      if(c.human)o.lean=0;
      o.lift=min(.49,atan2(c.human?homeSize.eyeGap:.61,d));
      if(c.human)o.tilt=.187;
      const k=now-c.started;o.blink=max(o.blink||0,ease(.24,.35,k)*(1-ease(.39,.52,k)));
    }
  }
  // Reserve the swept path for a step onto the sofa or a cat's leap.
  // Waiting happens before launch, never in mid-air.
  function pathClear(points,radius,visitor=hero){
    for(let i=1;i<points.length;i++){
      const p=points[i-1],q=points[i],x=q.x-p.x,z=q.z-p.z;
      const k=sat(((visitor.x-p.x)*x+(visitor.z-p.z)*z)/max(.00001,x*x+z*z));
      if(hypot(p.x+k*x-visitor.x,p.z+k*z-visitor.z)<radius)return false;
    }
    return true;
  }
  function tick(c,dt){
    if(c.action){
      c.pose.update(now,dt,c.action.pose);
      if((c.action.left-=dt)<=0)c.action=null;
      return;
    }
    if(c.paused)return;
    if(c===called&&!c.actions.length)return;
    if(!c.actions.length)next(c);
    const j=c.actions[0],o={};j.t+=dt;c.shadow=null;
    let done=false;
    if(j.kind==='rest'){
      if(j.place==='step'){
        j.faced=true;basketStop(c,o);
      }
      done=rest(c,j,o,dt);
    }
    if(j.kind==='walk'){
      if(c.human&&c.pivot)pivot(c,0,o,dt*(j.flee?3.2:1));
      else done=j.aside?sideStep(c,j,o,dt):follow(c,j,o,dt);
    }
    if(j.kind==='stairs'){
      done=stairs(c,j,o,dt,ctx,now);
      if(done){c.spot=j.perch?'step':'';if(j.perch)c.onStair=true}
    }
    if(j.kind==='rise'){
      if(c.spot==='arm'||c.spot==='sofa')o.tail=.81;
      if(c.pose.q.roll>.03)o.side=1;
      if(c.pose.q.side>.035)o.lie=1;
      done=j.t>=j.length&&c.pose.q.lie<.06&&(c.human||c.pose.q.sit<.036);
    }
    if(j.kind==='jump'){
      // A cat never launches straight at an occupied take-off or landing.
      // When the visitor is already on the mat use the free end of the seat.
      const clear=to=>{
        const path=[c,to];
        if(hero.u===c.u&&(!pathClear(path,.615)||ctx.reserved?.some(p=>!pathClear(path,catGap,p))))return false;
        return girl.u!==c.u||pathClear(path,catGap,girl)&&!girl.actions[0]?.clear?.some(p=>!pathClear(path,catGap,p));
      };
      // Check the whole arc before take-off. Once airborne the cat owns
      // its landing (contacts.refresh), so never interrupt the jump.
      if(!j.start&&!clear(j.to)&&!j.spot){
        const a=face(c,j.to);
        for(const da of [.68,-.68,1.17,-1.17,1.6,-1.6]){
          const p=point(c.x+1.13*sin(a+da),c.z+1.13*cos(a+da),c.u);
          if(free(c,p)&&clear(p)){j.to=p;break}
        }
        if(c===called&&!clear(j.to)){
          if(hero.u===c.u&&!pathClear([c,j.to],.615)){
            const dx=j.to.x-c.x,dz=j.to.z-c.z;
            const k=sat(((hero.x-c.x)*dx+(hero.z-c.z)*dz)/max(.00001,dx*dx+dz*dz));
            c.petLanding=point(c.x+dx*k,c.z+dz*k,c.u);
          }
          if(girl.u===c.u&&!pathClear([c,j.to],catGap,girl))makeSpace(girl,j.to,true);
        }
      }
      if(j.start||clear(j.to))done=leap(c,j,o,dt);
    }
    if(j.kind==='sit'){
      if(!j.clear){
        const points=[sites.seat,{x:.49,z:2.695},high.seat];
        if((hero.u||pathClear(points,.544))&&contacts.catsAt(0).every(p=>pathClear(points,p.girlR,p)))j.clear=points;
        else{
          j.t=0;
          if(j.out){o.sit=1;o.star=1}
        }
      }
      if(j.clear)done=couch(c,j,o);
      const age=j.out?1.98-j.t:j.t;
      o.star=ease(.75,1.97,age);
    }
    // Unwind the tail upward before extending the hind legs on the
    // narrow cushion. Carry it clear of the backrest through take-off.
    if(c.spot==='cloud'&&(j.kind==='rise'||j.kind==='jump'))o.tail=.94;
    if(!c.human&&c.u===girl.u&&dist(c,girl)<.93)o.tail=max(o.tail||0,.78);
    if(o.ride?.stage==='perch')o.look=1.02+.29*sin(.91*now);
    if(!o.ride||j.kind==='rest')observe(c,j,o,dt);
    o.stride=c.stride;
    const q=c.pose.update(now,dt,o);
    if(!c.human){
      if(j.kind!=='walk'||(!o.walk&&(!j.loop||j.path?.length)))c.speed=0;
      if(!o.walk&&j.kind!=='jump'&&j.kind!=='stairs'&&j.kind!=='walk'&&!(j.kind==='rest'&&!j.faced))c.yawRate=0;
      if(o.ride){
        q.sit=o.sit;q.tight=o.tight;q.tail=o.tail||0;
        q.walk=q.lie=q.stretch=q.wash=q.roll=q.side=q.loaf=0;
        // Tuck the plume over the end of the seat when footsteps approach.
        c.tuck=sat((c.tuck||0)+(ctx.hiking||girl.onStair?2.8:-1.55)*dt);
        o.ride.guard=ease(0,1,c.tuck);
      }else c.tuck=0;
      q.ride=o.ride;
      c.track(q,dt,j);
    }else{
      q.pivot=o.pivot;
      // Limit gaze velocity in the room, not relative to turning shoulders.
      // Subtract body yaw only after filtering the direction of her look.
      if(j.kind==='rest'&&!c.spot){
        c.headAim??=c.a+q.look;
        const error=arc(c.headAim,c.a+(o.look||0));
        c.headAim+=max(-3.1*dt,min(3.1*dt,error*(1-Math.exp(-dt*12))));
        q.look=max(-1.1,min(1.1,arc(c.a,c.headAim)));
      }else c.headAim=null;
      const shoulder=j.kind==='rest'&&!c.spot ? .29*(q.look||0) : 0;
      q.shoulder=mix(q.shoulder||0,shoulder,1-Math.exp(-dt*9));
    }
    if(j.kind==='sit'){q.sit=o.sit;q.star=o.star}
    if(done){
      c.actions.shift();c.count++;
      if(j.kind==='stairs')c.passed++;
    }
    c.shadow??=c.spot==='seat'?0:c.y;
  }
  // The star drifts alongside her in camera space, like the little red
  // heart. In a tight passage lift the orbit above the rail or furniture.
  function gold(c,dt){
    const q=c.pose.q,a=ctx.angle,theta=a-c.a;
    const x=c.x+homeSize.starRadius*cos(a),z=c.z-homeSize.starRadius*sin(a);
    const boarding=c.actions[0]?.kind==='sit', arm=c.pose.q.wave||0;
    const tight=!boarding&&(c.onStair||nav.blocked(x,z,c.u,.12*homeSize.ratio,c.y-3.29*c.u+homeSize.hover));
    const f=dt?1-Math.exp(-dt*6.9):1;
    // Cancel the change of body heading before smoothing camera motion.
    const angle=(q.starAngle??theta)+arc(c.a,c.previousYaw??c.a);
    c.previousYaw=c.a;
    q.starAngle=angle+arc(angle,theta)*f;
    q.starRadius=mix(q.starRadius??homeSize.starRadius,(tight?.347:.472+.085*arm)*homeSize.ratio,f);
    q.starLift=mix(q.starLift??0,tight?.43*homeSize.ratio:0,f);
  }
  // An invitation uses her normal chair, floor and stair transitions. Keep
  // the stairs under the resident controller until both feet are upstairs.
  function prepareBed(d){
    // A cat may be leaving the basket or returning from the cloud bed.
    // Use the normal two-person detour until both dolls are past the rail.
    if(d.invite&&!girl.u)d.fromBelow=true;
    if(d.fromBelow&&d.invite&&!d.friend.ready){
      d.aisle??=[nav.landing[1],point(.58,-.48,1),point(.39,.15,1),d.friend.target];
      clearForPair(d.aisle);
    }
    const first=girl.actions[0];
    if(d.invite&&!d.girl&&!girl.u&&!girl.onStair&&first?.kind!=='sit'&&first?.kind!=='stairs'){
      if(!girl.actions.some(j=>j.kind==='stairs')){
        girl.actions.length=0;girl.pivot=null;
        schedule(girl,'upstairs',6);
      }
    }
    for(const c of actors){
      if(c===girl&&(d.girl||d.invite))continue;
      const j=c.actions[0];
      if(c===whiskey){
        if(c.spot==='bed'){
          if(j?.kind==='rest'){
            c.actions.length=0;schedule(c,'upstairs',7);
          }
          const jump=c.actions.find(q=>q.kind==='jump');
          if(jump&&!jump.start&&!jump.reserved){
            // Jump clear of the two seating lanes. At the headboard
            // Whiskey can settle facing inward, with his tail by the wall.
            const left=point(-1.79,.273,1),right=point(.258,.366,1);
            const pt=[left,right,point(.451,.201,1),point(-1.52,.31,1),sites.bed]
              .find(p=>pathClear([c,p],.615)&&free(c,p)&&floorActors(c).every(b=>dist(b,p)>.538));
            if(pt){
              jump.to=pt;jump.reserved=true;
              if(pt===left)c.actions.splice(c.actions.indexOf(jump)+1,Infinity,
                job('rest',{place:'watch',a:PI/2,length:12}));
            }
          }
          continue;
        }
        if(!c.onStair&&!c.spot&&c.u&&c.actions.some(q=>q.spot==='bed'&&!q.start)){
          c.actions.length=0;schedule(c,'upstairs',6);
        }
      }
      if(!c.u||c.spot||c.onStair)continue;
      const a=d.boy.target,b=d.friend.target;
      if(c.human&&d.boy.needRoom&&now>=c.evade&&!j?.flee&&!reservedForBed(c.x,c.z)){
        // Find an actual waiting spot that leaves a passable route. A
        // single sidestep can still block the narrow corner by the stairs.
        const others=floorActors(c);
        for(const dest of [sites.toys,point(1.05,.86,1),point(-.43,.97,1),point(.51,-1.54,1),point(-1.75,.28,1)]){
          if(!free(c,dest)||occupied(c,dest.x,dest.z,others))continue;
          const path=nav.path(hero,a,1,.22,(x,z)=>hypot(x-dest.x,z-dest.z)<.55);
          if(!path.length||dist(path.at(-1),a)>.01)continue;
          const move=walk(dest);
          if(!plan(c,move))continue;
          move.flee=move.urgent=true;
          if(j?.kind==='walk')j.path=null;
          c.actions.unshift(move);c.evade=now+1.64;break;
        }
        if(c.evade>now)continue;
        makeSpace(c,hero,true);
        c.evade=max(c.evade,now+.32);
      }
      if(dist(c,a)<.78||dist(c,b)<.78){
        const near=dist(c,a)<dist(c,b)?a:b;
        makeSpace(c,near,true);
      }
    }
  }
  function update(dt,current){
    ctx=current;ctx.actors=actors;hero=ctx.hero;
    // Keep contacts and turns stable when a frame is late on touch devices.
    const count=max(1,Math.ceil(dt/.034));
    dt/=count;
    for(let n=0;n<count;n++){
      now+=dt;
      house.advanceToys?.(dt);
      if(ctx.seat==='sofa')sofaUntil=now+3;
      if(ctx.bed&&!ctx.bed.kittens)prepareBed(ctx.bed);
      for(const c of actors){
        if(!c.human&&ctx.bed?.kittens)continue;
        if(c.human&&ctx.partner){
          const o=ctx.partner;
          o.stride=c.stride;
          const q=c.pose.update(now,dt,o);
          q.pivot=null;q.shoulder=0;c.headAim=null;
          q.sit=o.sit||0;q.star=o.star||0;
          gold(c,dt);if(n===count-1)c.render(now+c.offset,c,q,o.sit?3.29*c.u:c.y);
          continue;
        }
        // The player must steer around a resident. Only a scripted passage,
        // pulling out a chair or opening a drawer can request extra space.
        if(!c.onStair&&!c.spot){
          if(ctx.passage&&!c.u&&dist(c,hero)<1.22)makeSpace(c,hero,true);
          if(ctx.flight&&dist(c,nav.landing[c.u])<.73)makeSpace(c,nav.landing[c.u],true);
        }
        // During an invitation, the hidden portion of her trip can run
        // ahead, in fixed substeps. Slow to the usual pace as she comes
        // into view. A resting cat stays tucked at the side of the step.
        const calling=ctx.bed?.invite&&!girl.u;
        const tucked=(calling||girl.onStair)&&c.spot==='step'&&!c.actions[0]?.trip;
        if(tucked&&c.pose.q.ride){
          // Retain the resting pose while the visitor passes the parked basket.
          const q=c.pose.q;
          c.tuck=sat((c.tuck||0)+2.8*dt);q.ride.guard=ease(0,1,c.tuck);
        }else{
          const j=c.actions[0],stage=j?.trip?.stage;
          const hidden=c===called&&c.u!==hero.u&&
            (!c.onStair||stage==='call'||stage==='board'||stage==='settle');
          const stride=calling&&c.human&&c.y<1.94?3:
            hidden?(j?.kind==='walk'||stage==='call'?4:2):
            called&&stage==='travel'?2:1;
          // A leap still needs distinct push-off, flight and landing frames
          // even when we are catching up on the other floor.
          const substep=hidden&&(j?.kind==='jump'||stage==='board')?1.24*dt/stride:dt;
          for(let k=0;k<stride;k++){
            tick(c,substep);
            if(c.u&&c.human&&calling||c===called&&(c.actions[0]!==j||stage!==j?.trip?.stage))break;
          }
        }
        if(c.human)gold(c,dt);
        if(n===count-1)c.render(now+c.offset,c,c.pose.q,c.shadow);
      }
    }
    contacts.refresh();
    if(!ctx.bed?.kittens)positionLift?.(lift.i);
  }
  function yieldSeat(id){
    if(!hero)return;
    if(id==='sofa'){
      sofaUntil=now+7;
      const q=whiskey.actions[0];
      if(whiskey.spot==='sofa'){
        if(q?.kind==='rest')q.length=q.t;
        const jump=whiskey.actions.find(j=>j.kind==='jump'&&!j.start);
        if(jump)jump.to=point(-1.79,2.31);
      }
      if(!whiskey.spot&&whiskey.goal==='sofa'&&q?.kind==='walk'&&whiskey.u===0){
        whiskey.actions.length=0;schedule(whiskey,'nook',8);
      }
    }
    const p={vanitySeat:sites.vanity,deskChair:point(1.61,-2.25),dining:point(-1.08,-1.85),sofa:sites.sofa,armchair:point(-.1,-1.99),bench:point(-2.44,1.6)}[id];
    if(!p)return;
    busyChair={...p,until:now+4.6};
    for(const c of actors)if(c.u===p.u&&dist(c,p)<.93)makeSpace(c,p,true);
  }
  function clearForPair(points,sofa=false){
    for(const c of [whiskey,leo]){
      if(c.u!==hero.u||c.spot||c.onStair)continue;
      const p=points.find(p=>p&&dist(c,p)<.91);
      if(!p)continue;
      const j=c.actions[0];
      if(!j||c.paused||c.actions.some(a=>a.exitLane&&a.path?.length))continue;
      if((j.kind==='jump'&&!j.start)||(j.flee&&!j.path))c.actions=[job('rest',{place:'wait',a:c.a,length:2})];
      // A single sidestep can trap the cat between furniture and the
      // incoming walker. Use the open end of the aisle as an exit.
      if((c.u||sofa&&c.z>1.3)&&['walk','rest'].includes(c.actions[0].kind)){
        const side=c.x<0?-1:1;
        const exits=c.u?[[1.24,.35],[-1.46,.36],[.65,-1.5],[1.24,1.08]]:
          [[1.84*side,.79],[.85*side,.79],[2.45*side,.79]];
        const avoid=(x,z)=>[girl,hero].some(q=>hypot(x-q.x,z-q.z)<min(catGap+.02,dist(c,q)-.001));
        for(const [x,z] of exits){
          const to=point(x,z,c.u);
          if(!free(c,to)||avoid(x,z)||dist(c,to)<.52||points.some(p=>p&&dist(to,p)<.69))continue;
          const path=nav.path(c,to,c.u,c.pad,avoid);
          if(dist(path.at(-1)||c,to)>.005)continue;
          const leave=job('walk',{to,path,flee:true,urgent:true,exitLane:true});
          if(c.actions[0].kind==='walk')c.actions[0].path=null;
          c.actions.unshift(leave);
          if(c.pose.q.sit>.1||c.pose.q.lie>.1)c.actions.unshift(job('rise',{length:c.pose.q.side?1.7:.55}));
          break;
        }
        if(c.actions.some(a=>a.exitLane))continue;
      }
      makeSpace(c,p,true);
    }
  }
  function fixture(f){
    if(!hero)return;
    const x=f.group.getWorldPosition(f.group.position.clone());
    noticed={...nav.local(x),u:f.up,end:now+1.86};
    if(!f.goal)return;
    for(const c of actors){
      if(c.u===f.up&&f.limits.some(b=>b.dist(c.x,c.z)<c.radius+.12))makeSpace(c,noticed,true);
    }
  }
  function pause(id,yes=true){const c=actors.find(a=>a.id===id);if(c)c.paused=yes}
  function perform(id,pose,duration){
    const c=actors.find(a=>a.id===id);
    if(!c)return;
    c.action={pose,left:duration};
  }
  return {actors,lift,positionLift,contacts,update,yieldSeat,clearForPair,makeSpace,fixture,pause,perform,callPet,cancelCall,get elapsed(){return now}};
}
