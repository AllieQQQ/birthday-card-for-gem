const firstKnockPhase=.373;
function makeWoodenBoy(T){
  const {PI,cos,sin,max,min,pow}=Math,turn=2*PI;
  const V=(...v)=>new T.Vector3(...v),up=V(0,1,0),axis=V();
  const ramp=(a,b,x)=>{const v=min(1,max(0,(x-a)/(b-a)));return v*v*(3-2*v)};
  const root=new T.Group();root.name='Birthday boy';
  function place(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
  const group=(p,...at)=>place(p,new T.Group(),...at);
  const model=group(root);model.scale.setScalar(.00122);
  let seed=462;
  const chip=()=>((seed=seed*16807%2147483647)/2147483647-.5);
  const paints=new Map();
  function wood(color,opts={}){
    const key=color+'-'+!!opts.vertexColors;
    if(!paints.has(key)){
      const m=new T.MeshStandardMaterial({color,roughness:1,metalness:0,...opts});
      m.defines.CARVED_WOOD=1;paints.set(key,m);
    }
    return paints.get(key);
  }
  // Carve a run of shallow knife planes. The top of each shoe is offset
  // from the toe, so the feet remain recognisable from the side and back.
  function carve(p,material,rows,n=18,soft=.26){
    const pos=[],tri=[];
    for(let j=0;j<rows.length;j++){
      const [y,w,d,z=0,dx=0]=rows[j];
      for(let i=0;i<n;i++){
        const angle=(i+.18*(j%2)+.19*chip())*turn/n;
        const size=1+chip()*.036;
        const k=j*n+i,l=j*n+(i+1)%n;
        pos.push(dx+w*sin(angle)*size,y+(j&&j<rows.length-1?chip()*3:0),z+d*cos(angle)*size);
        if(j>0)tri.push(k-n,l-n,k,k,l-n,l);
      }
    }
    const end=n*(rows.length-1);
    for(let i=1;i<n-1;i++)tri.push(0,i+1,i,end,end+i,end+i+1);
    let g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(tri);g.computeVertexNormals();g=g.toNonIndexed();
    const a=g.attributes.normal.clone();g.computeVertexNormals();
    const b=g.attributes.normal,vec=V();
    for(let i=0;i<b.count;i++){
      vec.fromBufferAttribute(b,i).lerp(axis.fromBufferAttribute(a,i),soft).normalize();
      b.setXYZ(i,vec.x,vec.y,vec.z);
    }
    return place(p,new T.Mesh(g,material));
  }
  const maple=wood(0xf4be83),birch=wood(0xe9b57e),ash=wood(0xffca90);
  const cocoa=wood(0x7b462d),leather=wood(0x8a4e2f);
  const body=group(model,0,234,0);
  // The coat pivots about the hips; the offset group keeps measurements
  // in the same coordinates as the unposed figure.
  const coat=group(body,0,-234,0);
  const shirt=carve(coat,birch,[[262,116,78],[268,141,99],[282,153,107],[301,155,111],
    [350,143,108],[392,134,101],[448,126,98],[510,118,92],[545,102,84],
    [570,90,80],[587,78,74],[601,61,58]],26,.35);
  carve(coat,maple,[[577,54,54],[597,62,61],[651,62,61]],18);
  const neck=group(coat,0,606,0);
  const head=place(neck,makeCarvedHead(T,wood),0,174,0);
  const hat=place(head,makePartyHat(T,wood),-52,155,12);
  hat.rotation.set(.045,0,.209);
  let cycle=0,walk=0;
  const heart=place(coat,makeWoodHeart(T,wood));
  const red=heart.children[0].material;
  function holdHeart(){
    cycle=walk=0;
    coat.add(heart);
    heart.position.set(0,475,141);
    heart.rotation.set(0,0,-.065);
    heart.scale.setScalar(1);
    red.emissiveIntensity=0;
  }
  red.emissive.copy(red.color);
  holdHeart();
  const limbs=[];
  function segment(m,a,b,r1,r2){
    const height=a.distanceTo(b);
    const o=carve(model,m,[[-11,.73*r1,.73*r1],[0,.95*r1,.95*r1],[.24*height,r1,r1],
      [.67*height,r2,r2],[.94*height,r2,r2],[height,.88*r2,.88*r2],[height+7,.64*r2,.64*r2]],15);
    return (from,to)=>{
      axis.subVectors(to,from);
      o.position.copy(from);o.scale.y=axis.length()/height;
      o.quaternion.setFromUnitVectors(up,axis.normalize());
    };
  }
  for(const side of [-1,1]){
    const shoulder=V(94*side,531,0),elbow=V(),wrist=V();
    const sleeve=makeSleeve(T,birch,coat);
    const hand=carve(coat,ash,[[-43,12,12],[-38,25,24],[-24,38,34],[0,43,42],[25,35,34],[40,20,19],[44,8,8]],16);
    const hip=group(model,side*64,285,-2);
    carve(hip,cocoa,[[-106,59,75],[-101,68,83],[-64,69,85],[-1,61,78],[27,52,66]],19);
    const shoe=group(model);
    carve(shoe,leather,[[0,58,75,19],[6,69,89,19],[32,71,88,18],[58,68,85,16],
      [78,61,69,7],[92,55,53,-3],[111,51,48,-5],[115,43,41,-5]],19);
    const knee=V(),ankle=V(),leg=segment(maple,V(0,218,0),V(0,91,1),42,39);
    limbs.push({side,shoulder,elbow,wrist,sleeve,hand,hip,shoe,leg,knee,ankle});
  }
  let previousRelease=-1;
  const contacts=[];
  function shadePose(release){
    if(release===previousRelease)return;
    previousRelease=release;
    for(const {attr,held,free} of contacts){
      const values=attr.array;
      if(release===0||release===1)values.set(release?free:held);
      else for(let i=0;i<values.length;i++)values[i]=Math.round(held[i]+(free[i]-held[i])*release);
      attr.needsUpdate=true;
    }
  }
  const upper=V(),lower=V(),direction=V();
  const blend=(a,b,x)=>a+(b-a)*x;
  let knocking=0,rap=0,wasSeated=false;
  function poseArm(l,free,stride,wave,climb,reach,p,spread){
    const {side:s,shoulder,elbow,wrist,hand,sleeve}=l;
    // Fixed bone lengths. Blending the directions gives a natural arc
    // at the palms instead of stretching the forearms to hit a target.
    upper.set(s*.46,-.86,.41).normalize();
    lower.set(-s*.405,-.075,.91).normalize();
    const swing=.49*stride;
    upper.lerp(direction.set(s*(.43+.22*spread),-cos(swing),-sin(swing)-.085).normalize(),free).normalize();
    lower.lerp(direction.set(s*(.16+.42*spread),-cos(.31-swing),sin(.31-swing)).normalize(),free).normalize();
    if(climb>0){
      upper.lerp(direction.set(s*.46,-.71+1.46*reach,.72).normalize(),climb).normalize();
      lower.lerp(direction.set(-s*.085,.38+.62*reach,.92-.59*reach).normalize(),climb).normalize();
    }
    if(s>0&&wave>0){
      const sweep=sin(turn*2.35*p);
      upper.lerp(direction.set(.92,-.04+.07*sweep,.34).normalize(),wave).normalize();
      // Lift with the elbow first, then rotate the wrist outwards.
      const angle=wave*(2.61+.28*sweep);
      lower.set(.16*(1-wave)+.9*sin(angle)-.34*wave,-cos(angle),.31+.18*sin(angle)).normalize();
    }
    // The heart has lifted away. The right elbow rises before the fist,
    // which swings from the elbow twice, keeping both bone lengths intact.
    if(s>0&&knocking){
      upper.lerp(direction.set(.53,-.5+.40*rap,.78+.28*rap).normalize(),knocking).normalize();
      lower.lerp(direction.set(-.19,.96-.63*rap,.12+.87*rap).normalize(),knocking).normalize();
    }
    elbow.copy(shoulder).addScaledVector(upper,120);
    wrist.copy(elbow).addScaledVector(lower,98);
    hand.position.copy(wrist).addScaledVector(lower,28);
    hand.position.z+=5;
    hand.quaternion.setFromUnitVectors(up,direction.copy(lower).negate());
    sleeve(shoulder,elbow,wrist);
  }
  // The same joint angles as the outdoor flight, in a separate pose to
  // leave the shoulder and foot IK of the knock and stair climb untouched.
  function poseInFlight({bend=0,push=0,open=0,tuck=0,land=0,forward=0}={}){
    walk=0;shadePose(1);
    const crouch=(bend+land-bend*land)*(1-tuck),sit=-25*crouch;
    const lean=(.2+.04*forward)*crouch+(.032+.063*forward)*tuck;
    const lift=-54*crouch,twist=.062*tuck*forward;
    body.position.set(0,234+lift,sit);
    body.rotation.set(lean,twist,0,'ZXY');
    neck.rotation.set(.012-lean-.056*push+.10*tuck+.086*land,-.86*twist,0,'ZXY');
    for(const {side:s,hip,shoe,knee,ankle,leg,shoulder,elbow,wrist,hand,sleeve} of limbs){
      const lead=forward*s,angle=tuck*(.125-.068*lead);
      shoe.rotation.set(angle,.063*s,0);
      shoe.position.set(s*(67+10*tuck),tuck*(27+3*lead)+max(94*angle,-58*angle),tuck*(5+53*lead));
      hip.position.set(64*s,285+lift+22*crouch+12*tuck,-2+sit);
      hip.rotation.set(-.74*crouch-(.63+.17*lead)*tuck,.052*s,0);
      knee.set(0,-61,0).applyQuaternion(hip.quaternion).add(hip.position);
      ankle.set(0,83,-3).applyQuaternion(shoe.quaternion).add(shoe.position);
      leg(knee,ankle);

      upper.set(s*.43,-1,-.085).normalize();
      lower.set(s*.16,-cos(.31),sin(.31)).normalize();
      upper.lerp(direction.set(s*.52,-.68,-.71).normalize(),bend).normalize();
      lower.lerp(direction.set(s*.25,-.94,-.35).normalize(),bend).normalize();
      upper.lerp(direction.set(s*.68,-.47,.62).normalize(),push).normalize();
      lower.lerp(direction.set(s*.42,-.03,.92).normalize(),push).normalize();
      upper.lerp(direction.set(s*.90,-.30-.08*lead,.15-.17*lead).normalize(),open).normalize();
      lower.lerp(direction.set(s*.86,.12-.10*lead,.37-.22*lead).normalize(),open).normalize();
      upper.lerp(direction.set(s*.64,-.78,.06).normalize(),land).normalize();
      lower.lerp(direction.set(s*.21,-.72,.62).normalize(),land).normalize();
      elbow.copy(shoulder).addScaledVector(upper,120);
      wrist.copy(elbow).addScaledVector(lower,98);
      hand.position.copy(wrist).addScaledVector(lower,28);
      hand.position.z+=5;
      hand.quaternion.setFromUnitVectors(up,direction.copy(lower).negate());
      sleeve(shoulder,elbow,wrist);
    }
  }
  // The seat plane is measured from the floor, not from the pelvis.
  // Keep the sole origin fixed so the walk-up can run in reverse on rising.
  function sit(t,p,{height=.5,kind='armchair'}={}){
    walk=knocking=rap=0;wasSeated=true;shadePose(1);
    const table=kind==='dining'||kind==='deskChair',bench=kind==='bench';
    const breath=sin(t*2.35),seat=height/model.scale.y;
    const brace=ramp(0,.16,p)*(1-ramp(.16,.32,p));
    const rise=ramp(.15,.635,p),fold=ramp(.245,.766,p),settle=ramp(.64,1,p);
    fitShorts(fold);
    const lap=ramp(.44,.961,p);
    // A small preparatory bend, then clear the seat before settling on it.
    const lift=(seat+90-285)*rise+32*ramp(.29,.55,p)*(1-ramp(.56,.94,p))-27*brace;
    const shift=-25*brace+16*fold;
    const lean=.218*brace-.053*sin(PI*rise)+(.036+(table?.065:0)+.008*breath)*fold;
    body.position.set(0,234+lift+2.6*breath,shift);
    body.rotation.set(lean,0,0,'ZXY');
    neck.rotation.set(.012+.012*breath-.66*lean+settle*(table?.112:.018),
      .029*sin(1.35*t)+.058*settle*sin(.89*t),.012*settle*sin(1.71*t),'ZXY');
    for(const {side:s,hip,shoe,knee,ankle,leg,shoulder,elbow,wrist,hand,sleeve} of limbs){
      // Swing alternate shoes a little, suspended below the cushion.
      // The shin retains its length while the toe rocks about the ankle.
      const rock=s*sin(t*2.73+.31)*settle;
      hip.position.set(s*(64+7*fold),285+lift+2.6*breath*(1-rise),-2+shift);
      hip.rotation.set(-.48*brace-1.486*fold,.052*s,.032*s);
      knee.set(0,-61-39*fold,0).applyQuaternion(hip.quaternion).add(hip.position);
      shoe.rotation.set(.119*fold-.042*rock,.063*s,0);
      ankle.set(0,83,-3).applyQuaternion(shoe.quaternion);
      const x=s*(67+12*fold),z=fold*(knee.z+(bench?68:54))+11*rock;
      const len=Math.sqrt(max(1,141**2-(z+ankle.z-knee.z)**2-(x+ankle.x-hip.position.x)**2));
      const y=max(0,knee.y-len-ankle.y)*ramp(.17,.34,p);
      shoe.position.set(x,y,z);
      ankle.add(shoe.position);leg(knee,ankle);
      // The hands swing gently out, then come to rest over the knees.
      const push=ramp(0,.23,p)*(1-ramp(.23,.63,p));
      upper.set(s*.43,-1,-.085).normalize();
      lower.set(s*.16,-cos(.31),sin(.31)).normalize();
      upper.lerp(direction.set(s*.635,-.8,-.46).normalize(),push).normalize();
      lower.lerp(direction.set(s*.21,-.95,-.29).normalize(),push).normalize();
      upper.lerp(direction.set(s*.6,-.797,.074).normalize(),lap).normalize();
      lower.lerp(direction.set(-s*.615,-.287,.735).normalize(),lap).normalize();
      elbow.copy(shoulder).addScaledVector(upper,120);
      wrist.copy(elbow).addScaledVector(lower,98);
      hand.position.copy(wrist).addScaledVector(lower,28);
      hand.position.z+=5;
      hand.quaternion.setFromUnitVectors(up,direction.copy(lower).negate());
      sleeve(shoulder,elbow,wrist);
    }
  }
  // First swing the feet up over the hem of the quilt. Roll the pelvis
  // toward the pillow afterwards, leaving the head free to turn on the linen.
  function recline(t,p){
    const curl=ramp(0,.31,p),sink=ramp(.46,.86,p),turn=ramp(.18,.68,p);
    const theta=-.827*curl-(PI/2-.092-.827)*sink;
    sit(t,1-ramp(.54,.94,p),{height:.590,kind:'bed'});
    const roll=ramp(.22,.95,p),extend=ramp(.42,.945,p),fold=1-extend;
    body.rotation.x=blend(body.rotation.x,.086+.004*sin(2.1*t),roll);
    neck.rotation.set(blend(neck.rotation.x,.20,roll),blend(neck.rotation.y,-.28,roll),
      blend(neck.rotation.z,.26,roll),'YXZ');
    eyelids(ramp(.81,.973,p));
    const hug=ramp(.10,.78,p);
    for(const l of limbs){
      const {side:s,hip,shoe,knee,ankle,leg,shoulder,elbow,wrist,hand,sleeve}=l;
      const rock=s*sin(t*2.73+.31);
      hip.rotation.x=-1.486*fold;
      knee.set(0,-61-39*fold,0).applyQuaternion(hip.quaternion).add(hip.position);
      shoe.rotation.x=fold*(.119-.042*rock);
      ankle.set(0,83,-3).applyQuaternion(shoe.quaternion);
      const x=s*(67+12*fold),z=knee.z+fold*(54+11*rock)+2*extend;
      const h=Math.sqrt(max(1,141**2-(z+ankle.z-knee.z)**2-(x+ankle.x-hip.position.x)**2));
      shoe.position.set(x,knee.y-h-ankle.y,z);
      ankle.add(shoe.position);leg(knee,ankle);
      upper.subVectors(elbow,shoulder).normalize().lerp(direction.set(s*.46,-.86,.41).normalize(),hug).normalize();
      lower.subVectors(wrist,elbow).normalize().lerp(direction.set(-s*.405,-.075,.91).normalize(),hug).normalize();
      elbow.copy(shoulder).addScaledVector(upper,120);
      wrist.copy(elbow).addScaledVector(lower,98);
      hand.position.copy(wrist).addScaledVector(lower,28);hand.position.z+=5;
      hand.quaternion.setFromUnitVectors(up,direction.copy(lower).negate());
      sleeve(shoulder,elbow,wrist);
    }
    // Keep the weight on the quilt as the ankle, pelvis and spine rotate.
    // The floor-level navigation anchor is independent of this local pivot.
    const hip=limbs[0].hip.position;
    const cy=blend(.6998,.74052,curl)-.007*sin(PI*turn)-.004*sin(PI*sink);
    model.rotation.x=theta;
    model.position.set(0,cy-(hip.y*cos(theta)-hip.z*sin(theta))*.00122,
      .01708*(1-turn)-(hip.y*sin(theta)+hip.z*cos(theta))*.00122);
  }
  // The two inlaid eyes are integral to the head. A closed eyelid is a
  // curved line, formed by rotating their ends up along the cheek.
  const lids=head.children.slice(1,3).map(eye=>{
    const p=eye.geometry.attributes.position,open=p.array.slice();
    const down=open.slice();
    for(let i=0;i<down.length;i+=3){
      const u=Math.abs(open[i])-69;
      down[i+1]=-47+(open[i+1]+44)*.164+.036*u*u;
      down[i+2]+=1.46;
    }
    return {p,open,down};
  });
  let blink=0;
  function eyelids(v){
    if(v===blink)return;
    for(const {p,open,down} of lids){
      for(let j=0;j<open.length;j++)p.array[j]=open[j]+v*(down[j]-open[j]);
      p.needsUpdate=true;
    }
    blink=v;
  }
  root.duet={neck,head,body,arms:limbs,coat,eyelids};
  function animate(t,dt,speed,mode,phase=0,turning=1,stair=null){
    if(blink)eyelids(0);
    if(mode==='nap')return recline(t,phase);
    model.rotation.x=0;model.position.set(0,0,0);
    if(mode==='sit')return sit(t,max(0,min(1,phase)),stair||undefined);
    if(wasSeated){
      fitShorts(0);
      for(const {hip} of limbs)hip.position.z=-2;
      wasSeated=false;
    }
    if(mode==='jump')return poseInFlight(arguments[6]);
    const p=max(0,min(1,phase)),isLanding=mode==='land';
    knocking=mode==='knock'?ramp(0,.26,p)*(1-ramp(.79,1,p)):0;
    rap=knocking*Math.pow(Math.max(0,1-Math.min(Math.abs(p-firstKnockPhase),Math.abs(p-.71))**2/.018),2);
    const fall=mode==='fall'?1-ramp(.82,.994,p):0;
    const onSteps=mode==='climb';
    const climb=onSteps?ramp(0,.21,p)*(1-ramp(.77,1,p)):0;
    const wave=mode==='wave'?ramp(0,.27,p)*(1-ramp(.7,1,p)):0;
    const landing=isLanding?ramp(0,.125,p)*(1-ramp(.125,.5,p)):0;
    const recover=isLanding?sin(PI*ramp(.4,.8,p)):0;
    const idle=mode==='idle'||mode==='watch'?1:0;
    const free=mode==='fall'||mode==='hug'?0:isLanding?ramp(.46,1.73,phase):1;
    const spread=isLanding?sin(PI*free):0;
    const gaze=isLanding?ramp(.54,2.32,phase):mode==='watch'?1:mode==='walk'?1-turning:0;
    const glance=isLanding?ramp(.16,.5,phase)*(1-ramp(.67,1.94,phase)):0;
    shadePose(free);
    const desired=mode==='walk'?speed:0;
    if(!free||onSteps)walk=0;
    else walk+= (desired-walk)*(1-Math.exp(-dt*(desired>walk?15:18)));
    if(walk<.002)walk=0;
    if(walk>0)cycle=(cycle+dt*turn*(1.13+.84*walk))%turn;
    const gait=stair?PI*stair.i*stair.dir:onSteps?turn*(3.16*p-.1):cycle;
    const tread=sin(gait),pass=cos(gait),breath=sin(2.35*t);
    const sway=walk*pass;
    const lift=walk*(13*pass*pass-5)-60*landing+5*recover+2.6*idle*breath;
    const twist=.092*walk*tread+.068*climb*tread;
    body.position.set(-8*sway,234+lift,-21*landing);
    body.rotation.set(.069*knocking+.048*rap+.068*walk+.105*climb+.22*landing-.03*recover-.035*fall,
      twist+.047*gaze,.025*sway+.048*fall*sin(3.7*t)-.023*wave,'ZXY');
    // The gaze is independent of the jaunty birthday hat. Stabilise the
    // eyes against the counter-rotation and sway of the shoulders.
    neck.rotation.set(.012+.012*idle*breath-.056*walk-.30*climb-.16*fall+.04*landing+
      .20*glance-.064*gaze-.05*wave-.13*knocking,
      -.86*twist+.29*gaze+.029*idle*sin(1.35*t),-.023*sway+.016*wave,'ZXY');
    for(const l of limbs){
      const {side:s,hip,shoe,knee,ankle,leg}=l;
      const swing=s*tread,high=max(0,s*pass),reach=.5-.5*swing;
      // The swing foot clears the floor, heel first on its return.
      // Keep the opposite sole down throughout its weight-bearing phase.
      const stride=walk*swing,clear=walk*pow(high,1.56);
      const footLift=42*clear+climb*(4+55*reach)+fall*(39+22*sin(5*t+s*1.3));
      const step=114*stride+climb*(20+50*reach)+fall*(48*sin(t*5+s*1.3)-66);
      const angle=walk*high*(.07-.23*swing)+.066*climb+.24*fall;
      shoe.rotation.set(angle,.063*s,.018*fall*s);
      shoe.position.set(s*(67+fall*30+climb*16),footLift+max(94*angle,-58*angle),step);
      if(stair){
        // Alternate support on the actual tread tops. The lifted shoe
        // rises first on ascent and drops last on the way back down.
        const {i,dir,amount}=stair,height=3.29/19/.00122;
        const u=i+.5,offset=s>0?1:0;
        const start=Math.floor((u+.5-offset)*.5)*2+offset;
        const f=ramp(.5,1.5,u-start),tip=ramp(.48,1.11,u-start);
        const level=k=>min(19,max(0,k));
        const sole=blend(level(start),level(start+2),tip)-level(u);
        shoe.position.y=blend(shoe.position.y,height*sole+21*sin(PI*f),amount);
        shoe.position.z=blend(step,(start+2*f-u)*dir*151-17,amount);
        shoe.rotation.x*=1-amount;
      }
      hip.position.y=285+lift;hip.position.x=64*s-5*sway;
      hip.rotation.set(-.42*stride-.43*clear-.72*climb*reach-.43*landing+.22*fall,.052*s,.032*s);
      knee.set(0,-61,0).applyQuaternion(hip.quaternion).add(hip.position);
      ankle.set(0,83,-3).applyQuaternion(shoe.quaternion).add(shoe.position);
      leg(knee,ankle);
      poseArm(l,free,s*walk*sin(gait-.11),wave,climb,1-reach,p,spread);
    }
  }
  animate(0,0,0,'hug',0);
  if(typeof woodContacts!=='undefined'){
    const shading=Uint8Array.from(atob(woodContacts),c=>c.charCodeAt(0));
    const released=Uint8Array.from(atob(freeContacts),c=>c.charCodeAt(0));
    let start=0;
    root.traverse(part=>{
      if(!part.isMesh)return;
      const g=part.geometry,end=start+g.attributes.position.count;
      const held=shading.subarray(start,end),free=released.subarray(start,end);
      // The shadow from the coat is only partial once the sleeve swings.
      if(part.name==='Continuous sleeve')for(let i=0;i<free.length;i++)free[i]*=.76;
      const attr=new T.BufferAttribute(held.slice(),1,true);
      g.setAttribute('woodShadow',attr);
      if(held.some((value,i)=>value!==free[i]))contacts.push({attr,held,free});
      start=end;
    });
  }
  // The baked wood shadows above are indexed in the original mesh order.
  // Add the continuous seat of the shorts after those have been assigned.
  const shorts=carve(coat,cocoa,[[220,68,49,-7],[238,110,73,-9],[276,138,90,-6],
    [318,146,101,-3],[351,147,107],[366,143,103],[381,117,80]],26,.35);
  const count=shorts.geometry.attributes.position.count;
  shorts.geometry.setAttribute('woodShadow',new T.BufferAttribute(new Uint8Array(count),1,true));
  function fitShorts(fold){
    // Keep the neckline fixed while the hem lifts above the bent thighs.
    shirt.scale.y=1-.31*fold;
    shirt.position.y=601*(1-shirt.scale.y);
    shorts.visible=fold>0;
    shorts.scale.set(.72+.28*fold,.2+.8*fold,.72+.28*fold);
    shorts.position.y=222*(1-fold);
  }
  // Paw interactions use the same carving. The caller supplies palm and
  // gaze targets in metres in the boy's floor frame, independent of yaw.
  const aim=V(),pole=V(),tip=V(),hinge=V(),socket=V(),inverse=new T.Quaternion();
  const down=V(0,-1,0),joint=V(),bend=new T.Quaternion();
  function bendJoint(base,end,u,v,x,y,z){
    aim.subVectors(end,base);
    const d=max(1e-6,aim.length());
    aim.divideScalar(d);
    const along=(u*u-v*v+d*d)/(2*d);
    pole.set(x,y,z);
    pole.addScaledVector(aim,-pole.dot(aim)).normalize();
    return hinge.copy(base).addScaledVector(aim,along)
      .addScaledVector(pole,Math.sqrt(max(0,u*u-along*along)));
  }
  function withPet(t,dt,pose={}){
    const k=max(0,min(1,pose.kneel||0)),reach=max(0,min(1,pose.reach||0));
    const {gaze,left,right}=pose,look=max(0,min(1,pose.attention??max(k,reach)));
    const breath=sin(t*2.35),unit=model.scale.x;
    const forward=reach*ramp(.22,.49,max(left?.[2]||0,right?.[2]||0));
    const side=(right?1:0)-(left?1:0);
    const step=ramp(0,.58,k),fold=ramp(.15,1,k);
    // Follow the petting hand back up so the chin stays clear of both
    // the raised fingers and the tips of the cat's ears.
    const high=k*reach*ramp(.407,.59,max(left?.[1]||0,right?.[1]||0));
    const lean=.435*k+.125*forward-.096*high;
    const twist=-.134*side*forward;
    const shift=44*k-13*sin(PI*k);
    const lift=2.6*breath+29*high-63*fold-12*sin(PI*k);
    // The forward foot plants before the hips sink. The rear heel rolls
    // off the floor around the ball of the shoe as the weight comes over.
    walk=knocking=rap=0;wasSeated=true;
    model.rotation.x=0;model.position.set(0,0,0);
    shadePose(1);fitShorts(.74*fold);
    body.position.set(-10*k,234+lift,shift);
    body.rotation.set(lean,twist,.019*k-.025*side*forward,'ZXY');
    inverse.copy(body.quaternion).invert();
    const nx=gaze?.[0]||0,ny=(gaze?.[1]??.36)/unit,nz=(gaze?.[2]??.62)/unit;
    const pitch=Math.atan2(body.position.y+372*cos(lean)-ny,max(138,nz-shift-372*sin(lean)));
    const yaw=Math.atan2(nx,max(.22,(nz-shift-372*sin(lean))*unit));
    neck.rotation.set(.012+.012*breath-lean+look*max(-.36,min(.53-.108*high,pitch*.74)),
      .029*sin(1.35*t)-.86*twist+look*max(-.58,min(.58,yaw)),
      (pose.tilt||0)+look*(.032*sin(1.72*t)-.038*side),'ZXY');
    eyelids(max(0,min(1,pose.blink||0)));
    const palms={};
    for(const {side:s,hip,shoe,knee,ankle,leg,elbow,wrist,hand,sleeve} of limbs){
      const front=s<0,heel=front?0:.36*fold;
      shoe.rotation.set(heel,s*(.063+.067*k),0);
      shoe.position.set(s*(67+(front?24*step:0)),
        front?31*sin(PI*step):93*sin(heel),front?125*step:93*(1-cos(heel)));
      ankle.set(0,83,-3).applyQuaternion(shoe.quaternion).add(shoe.position);
      hip.position.set(64*s-10*k,285+lift,shift-2);
      const thigh=61+36*k;
      bendJoint(hip.position,ankle,thigh,141-15*k,s*.48,0,1);
      joint.subVectors(hinge,hip.position).normalize();
      hip.rotation.set(0,.052*s,.032*s);
      direction.copy(down).applyQuaternion(hip.quaternion);
      joint.lerp(direction,1-ramp(0,.32,k)).normalize();
      hip.quaternion.premultiply(bend.setFromUnitVectors(direction,joint));
      knee.copy(hip.position).addScaledVector(joint,thigh);
      leg(knee,ankle);

      // The leading shoulder follows the palm a little. Rotate the
      // target back into the coat frame before solving the elbow.
      const target=s<0?left:right,w=target?reach:0;
      socket.set(s*94,531,(target?forward:0)*23);
      upper.set(s*.43,-1,-.085).normalize();
      lower.set(s*.16,-cos(.31),sin(.31)).normalize();
      // Lead with the elbow to clear the lifting knee, then brace the
      // free palm on the thigh without dragging it through the shorts.
      if(k){
        const arc=sin(PI*k),brace=ramp(0,.3,k);
        tip.set(s*(161-3*k+46*arc),307-40*k+19*arc,blend(24,front?184:166,k)+59*arc)
          .sub(body.position).applyQuaternion(inverse).sub(coat.position);
        bendJoint(socket,tip,120,126,s,-.46,-.54);
        lower.lerp(tip.sub(hinge).normalize(),brace).normalize();
        upper.lerp(hinge.sub(socket).normalize(),brace).normalize();
      }
      if(w){
        tip.fromArray(target).divideScalar(unit).sub(body.position)
          .applyQuaternion(inverse).sub(coat.position).sub(socket);
        const d=tip.length();
        // Ease the last few millimetres, never extend the forearm.
        tip.setLength(d>237?237+8.9*Math.tanh((d-237)/8.9):max(26,d)).add(socket);
        bendJoint(socket,tip,120,126,s,-.86,-.72);
        lower.lerp(tip.sub(hinge).normalize(),w).normalize();
        upper.lerp(hinge.sub(socket).normalize(),w).normalize();
      }
      elbow.copy(socket).addScaledVector(upper,120);
      wrist.copy(elbow).addScaledVector(lower,98);
      hand.position.copy(wrist).addScaledVector(lower,28);
      hand.position.z+=5*(1-w)*(1-k);
      hand.quaternion.setFromUnitVectors(up,direction.copy(lower).negate());
      sleeve(socket,elbow,wrist);
      palms[s<0?'left':'right']=tip.copy(hand.position).add(coat.position)
        .applyQuaternion(body.quaternion).add(body.position).multiplyScalar(unit).toArray();
    }
    return palms;
  }
  fitShorts(0);
  return {root,animate,heart,holdHeart,withPet};
}
