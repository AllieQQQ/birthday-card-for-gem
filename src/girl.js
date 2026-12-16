// The resident. Lengths below are in the same carving units as the traveller.
// +Z points out of the face. The parent controls the sole origin and heading.
function makeHouseGirl(T){
  const {PI,sin,cos,sqrt,hypot,min,max,abs}=Math,tau=2*PI;
  const V=(...v)=>new T.Vector3(...v),root=new T.Group();
  const attach=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
  const G=(p,...v)=>attach(p,new T.Group(),...v);
  const mix=(a,b,u)=>a+(b-a)*u;
  const smooth=(a,b,v)=>{const u=min(1,max(0,(v-a)/(b-a)));return u*u*(3-2*u)};
  const model=G(root),unit=homeSize.unit;
  model.scale.setScalar(unit);root.name='Star keeper';
  const upper=G(model,0,419),bodice=G(upper,0,-419),neck=G(bodice,0,621),head=G(neck,0,151);
  const ivory=0xffe8bc,maple=0xffca91,hair=0x322925,locks=0x453631,bow=0xc24032,red=0xa23627;
  const inks=new Map();
  function ink(color){
    if(!inks.has(color)){
      const m=new T.MeshStandardMaterial({color,roughness:1,metalness:0});
      m.defines.CARVED_WOOD=1;inks.set(color,m);
    }
    return inks.get(color);
  }
  let seed=237;
  const cut=()=>((seed=seed*16807%2147483647)/2147483647-.5);
  const axis=V(),normal=V(),up=V(0,1,0);
  function piece(p,col,g,soft=.32,shade=()=>0){
    g.computeVertexNormals();
    if(g.index)g=g.toNonIndexed();
    const n0=g.attributes.normal.clone(),pos=g.attributes.position;
    g.computeVertexNormals();
    const n=g.attributes.normal,ao=new Float32Array(n.count);
    for(let i=0;i<n.count;i++){
      normal.fromBufferAttribute(n,i).lerp(axis.fromBufferAttribute(n0,i),soft).normalize();
      n.setXYZ(i,normal.x,normal.y,normal.z);
      ao[i]=shade(pos.getX(i),pos.getY(i),pos.getZ(i));
    }
    g.setAttribute('woodShadow',new T.BufferAttribute(ao,1));
    return attach(p,new T.Mesh(g,ink(col)));
  }
  // Closed rings with deliberately uneven spacing between adjacent cuts.
  function loft(p,col,n,rows,point,soft,shade,flip=false){
    const pos=[],tri=[];
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      pos.push(...point(i,j));
      if(!j)continue;
      const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;
      if(cut()>.13)tri.push(a,b,b+n,a,b+n,a+n);
      else tri.push(a,b,a+n,b,b+n,a+n);
    }
    const e=n*(rows-1);
    for(let i=1;i<n-1;i++)tri.push(0,i+1,i,e,e+i,e+i+1);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(flip?tri.reverse():tri);
    return piece(p,col,g,soft,shade);
  }
  function turned(p,col,sections,n=18,soft=.35,shade,flute=0){
    return loft(p,col,n,sections.length,(i,j)=>{
      const [y,x,z=x,d=0,dx=0]=sections[j],a=tau*(i+.14*(j%2)+.16*cut())/n;
      const k=1+.024*cut()+flute*cos(9*a);
      return [dx+x*k*sin(a),y+(j&&j<sections.length-1?2*cut():0),d+z*k*cos(a)];
    },soft,shade);
  }
  turned(bodice,ivory,[[405,83,72],[417,101,81],[443,108,86],[481,107,91],
    [526,102,90],[552,99,83],[578,91,77],[606,69,63],[616,44,47]],
    24,.38,(x,y,z)=>.23*smooth(481,409,y)+.42*smooth(551,620,y)+.13*smooth(55,101,abs(x)));
  turned(bodice,maple,[[595,40],[610,48],[631,48],[671,44]],16,.46,()=>.3);
  const sash=turned(bodice,red,[[401,99,84],[406,109,90],[416,108,91],[431,107,90],[435,97,84]],26,.38);
  const skirt=G(model,0,419);
  const bell=turned(skirt,ivory,[[-209,151,114],[-204,168,126],[-192,177,132],
    [-169,170,129],[-133,155,120],[-92,141,108],[-47,122,98],[-13,105,87],[5,95,77]],
    36,.35,(x,y,z)=>.25*smooth(-51,-9,y)+.13*smooth(-190,-210,y),.014);

  // A rounded pear-shaped cheek blank with grain-size facets. The eye
  // inlays curve with the cheeks, including the tiny flicks at the ends.
  turned(head,maple,[[-148,28,31,21],[-142,61,59,21],[-126,95,88,22],
    [-106,122,111,22],[-78,145,129,22],[-50,156,140,22],[-24,160,145,22],
    [0,159,144,22],[29,155,141,21],[54,148,134,20],[83,132,124,17],
    [115,99,97,13],[139,64,56,10],[151,28,29,4]],36,.63,
    (x,y,z)=>.17*smooth(4,82,y)+.17*smooth(113,159,abs(x))
      +.14*smooth(-106,-152,y)+.31*smooth(38,11,hypot(x,y+21))*smooth(124,159,z));
  const eyes=[];
  for(const side of [-1,1]){
    const eye=G(head,side*74,-17,0);
    const outline=[[-19,0,-.2],[-14,6,-6],[-7,11,-10],[1,12,-11],[9,9,-9],
      [14,5,-4],[19,5,1],[24,8,6]];
    const eyeCut=[[0,-3],[0,1],[.19,2.8],[.5,3.1],[.84,2.6],[1,1],[1,-3],[.5,-6]];
    const lash=loft(eye,0x48261c,eyeCut.length,outline.length,(i,j)=>{
      const [u,h,l]=outline[j],[v,e]=eyeCut[i],y=mix(l,h,v);
      return [side*u,y,23+145*sqrt(1-((74+u)/160)**2)+e];
    },.75,undefined,side>0);
    // Curve the lashes during a blink. Retain a painted arc even at the
    // very smallest closed aperture instead of scaling it into the cheek.
    const p=lash.geometry.attributes.position,open=p.array.slice();
    const down=open.slice();
    for(let i=0;i<open.length;i+=3){
      const u=side*open[i];
      down[i+1]=.28*open[i+1]+.011*u*u-4;
      down[i+2]+=1.15;
    }
    eye.close=(v)=>{
      if(v===eye.closed)return;
      eye.closed=v;
      for(let i=0;i<open.length;i++)p.array[i]=mix(open[i],down[i],v);
      p.needsUpdate=true;
    };
    eyes.push(eye);
  }
  const nose=turned(head,0x793d24,[[-21,4],[-18,12],[-11,18],[0,21],[11,18],[18,11],[21,3]],13,.23,(x,y,z)=>.24*smooth(4,-15,z));
  nose.position.set(0,-17,173);

  // The hair has a closed cap, a distinct nape, and three overlapping
  // locks cut into curved sections of the same shell along a side part.
  const profile=[[-144,6,6,-26],[-131,67,66,-21],[-108,117,105,-17],
    [-79,156,132,-13],[-43,185,157,-12],[3,198,179,-8],[43,199,177,-10],
    [87,186,163,-11],[124,164,140,-14],[156,131,111,-17],
    [184,86,74,-18],[196,50,45,-18],[202,5,5,-19]];
  function shell(deg,y,h=0){
    const a=deg*PI/180;let j=1;
    while(j<profile.length-1&&y>profile[j][0])j++;
    const b=profile[j],c=profile[j-1],u=(y-c[0])/(b[0]-c[0]);
    const at=k=>mix(c[k],b[k],u);
    return [(at(1)+h)*sin(a),y,at(3)+(at(2)+h)*cos(a)];
  }
  loft(head,hair,44,16,(i,j)=>{
    const a=360*(i+.25*cut()+.14*(j%2))/44;
    const rim=-136+222*smooth(.23,.88,cos(a*PI/180));
    if(j===0)return [0,-13,-21];
    const v=(j-1)/14;
    return shell(a,mix(rim,202,1-(1-v)**1.7),j===1?-18:cut()*5);
  },.18,(x,y)=>.25*smooth(153,201,y));
  const ridge=[[0,-4],[.05,.4],[.17,.81],[.42,1],[.66,.95],[.85,.78],[.97,.4],[1,-.12],[.90,-.94],[.48,-1.2],[.10,-.93]];
  function lock(col,rows){
    loft(head,col,ridge.length,rows.length,(i,j)=>{
      const [a,y,b,h,r]=rows[j],[k,d]=ridge[i];
      return shell(mix(a,b,k)+cut()*.75,mix(y,h,k)+cut()*2.3,max(-1.2,d)*r+cut()*2);
    },.20,(x,y)=>.13*smooth(149,185,y),true);
  }
  for(let i=0;i<8;i++){
    const a=68+i*32,bend=10*cos(i*.82),end=-74-53*sin((i+.25)*PI/8);
    lock(i%2?0x342b28:0x382b27,[[a-8,190,a+12,190,3],[a-20,160,a+17,162,7],
      [a-20,114,a+16,136,9],[a-20,55,a+19,80,9],[a-22,2,a+17,18,13],
      [a-14+bend,-52,a+14+bend,-43,11],[a-5+bend,end,a+6+bend,end+4,6]]);
  }
  lock(locks,[[13,151,27,156,5],[13,131,43,139,14],[16,108,55,110,21],
    [22,78,62,85,25],[34,53,70,53,21],[48,32,69,33,13],[59,25,64,26,6]]);
  lock(0x463833,[[-28,150,18,152,6],[-39,128,22,128,16],[-48,103,16,91,26],
    [-48,81,4,62,26],[-45,61,-11,42,24],[-37,47,-24,36,20],[-34,36,-30,34,17]]);
  lock(0x3a2e29,[[-16,186,18,162,6],[-42,152,10,146,16],[-56,126,-7,109,23],
    [-65,89,-21,76,40],[-74,45,-35,45,33],[-75,18,-51,27,19],[-68,7,-64,9,7]]);
  const bun=turned(head,hair,[[-97,28],[-90,56],[-74,77],[-54,94],[-25,103],[7,106],
    [38,100],[62,85],[83,62],[96,33],[99,9]],19,.21,(x,y,z)=>.36*smooth(-33,-95,y),.014);
  bun.position.set(-6,270,-48);
  bun.rotation.z=.14;

  // Each ribbon loop folds back on itself with a recessed dark groove.
  const ribbon=G(head,0,199,73);
  ribbon.rotation.set(-.24,0,-.054);
  for(const s of [-1,1]){
    const rows=[[8,6,10,9],[23,11,15,15],[47,19,26,24],[68,25,33,28],[81,26,30,26],[90,25,19,18],[93,24,9,8]];
    const seam=[[1,0],[.90,.6],[.55,.95],[.32,1],[.22,.82],[0,-.43],[-.17,.70],
      [-.32,1],[-.63,.94],[-.88,.7],[-1,.15],[-.85,-.54],[-.39,-.94],[.47,-.94],[.86,-.6]];
    loft(ribbon,bow,seam.length,rows.length,(i,j)=>{
      const [x,y,h,d]=rows[j],[v,z]=seam[i];
      return [s*x,h*v+y*.67,d*z+.7*cut()];
    },.28,(x,y,z)=>.7*smooth(23,5,z)*smooth(-28,-8,z)+.3*smooth(34,8,abs(x)),s<0);
  }
  const knot=turned(ribbon,0xb03c2d,[[-21,9,13],[-18,15,17],[0,17,21],[17,16,17],[21,9,12]],12);
  knot.position.set(0,7,8);knot.rotation.z=.13;

  const star=G(model,0,531,140),grip=G(bodice,0,536,141);
  const palmTurn=new T.Quaternion(),floatTurn=new T.Quaternion(),glide=new T.Euler();
  const nearChest=V(),outside=V();
  let lastBearing;
  // Slightly rounded points with a convex face, wide bevel and a warmer edge.
  const outline=new T.Shape(),tips=[];
  for(let i=0;i<10;i++){
    const a=i*PI/5,r=i%2?53:98;
    tips.push([r*sin(a),r*cos(a)]);
  }
  for(let i=0;i<10;i++){
    const a=tips[(i+9)%10],b=tips[i],c=tips[(i+1)%10],rf=i%2?.19:.11;
    outline[i?'lineTo':'moveTo'](mix(b[0],a[0],rf),mix(b[1],a[1],rf));
    outline.quadraticCurveTo(...b,mix(b[0],c[0],rf),mix(b[1],c[1],rf));
  }
  outline.closePath();
  const medal=new T.ExtrudeGeometry(outline,{depth:27,curveSegments:3,bevelEnabled:true,bevelThickness:16,bevelSize:13,bevelSegments:4,steps:1});
  medal.translate(0,0,-13.5);
  const starMesh=piece(star,0xffce54,medal,0,(x,y,z)=>.33*smooth(54,20,hypot(abs(x)-67,y+53))+.16*smooth(27,12,abs(z)));
  starMesh.material.emissive.setHex(0x3d2005);

  const limbs=[];
  for(const s of [-1,1]){
    const foot=G(model,s*57);foot.rotation.y=.059*s;
    turned(foot,red,[[0,48,69,22],[5,56,79,22],[24,60,87,22],[46,59,85,20],[62,54,78,18],
      [72,50,70,15],[80,45,55,6],[88,39,39,-5],[95,31,32,-5]],18,.32,(x,y)=>.27*smooth(13,0,y));
    turned(foot,maple,[[62,34,54,30],[72,37,55,29],[86,35,42,25],[94,31,30,14],[100,28,21,11]],17,.43,()=>.11);
    // A low arch spans the instep and is pegged into each side of the shoe.
    const bridge=[[-51,59],[-47,77],[-38,89],[-25,98],[-9,102],[10,102],[26,98],[39,89],[47,76],[51,58]];
    loft(foot,0x932d22,12,bridge.length,(i,j)=>{
      const [x,y]=bridge[j],t=tau*i/12,uv=8*cos(t);
      return [x+uv*x/52,y+uv*min(1,(55-abs(x))/24),29+14*sin(t)];
    },.35);
    const shin=turned(model,maple,[[-22,32],[-10,34],[31,35],[72,38],[122,43],[163,46],[185,43]],17,.36,
      (x,y)=>.39*smooth(85,163,y)+.20*smooth(21,-5,y));
    shin.position.set(s*55,92,0);
    const palm=turned(bodice,maple,[[-39,10],[-33,23],[-19,35],[1,39],[18,35],[33,23],[40,10]],15,.31,(x,y,z)=>.19*smooth(3,-28,z));
    const sleeveRoot=G(bodice),scale=.88;sleeveRoot.scale.setScalar(scale);
    const sleeve=makeSleeve(T,ink(ivory),sleeveRoot);
    const sleeveGeo=sleeveRoot.children[0].geometry;
    sleeveGeo.setAttribute('woodShadow',new T.BufferAttribute(new Float32Array(sleeveGeo.attributes.position.count),1));
    const shoulder=V(s*78,563,0),elbow=V(),wrist=V();
    const a=V(),b=V(),c=V();
    function join(){
      sleeve(a.copy(shoulder).divideScalar(scale),b.copy(elbow).divideScalar(scale),c.copy(wrist).divideScalar(scale));
    }
    limbs.push({s,shin,foot,palm,shoulder,elbow,wrist,join});
  }

  // At the hinge of the skirt the front hem travels over both knees,
  // while the back of the bell comes to rest flat against the cushion.
  // The top ring remains registered to the sash throughout the motion.
  const g=bell.geometry,point=g.attributes.position,axisN=g.attributes.normal;
  const standPos=point.array.slice(),standN=axisN.array.slice();
  const folded=standPos.slice(),foldedN=standN.slice();
  const seat=homeSize.hem;
  for(let i=0;i<point.count;i++){
    const k=i*3,y=standPos[k+1],z=standPos[k+2];
    const h=Math.min(1,max(0,-y/209));
    folded[k+1]+=h*h*(seat-210);
    folded[k+2]+=h*h*(67+.34*z);
    // Inverse transpose of the local bend for these individual knife planes.
    normal.set(standN[k],standN[k+1],standN[k+2]);
    normal.z/=1+.34*h*h;
    normal.y=(normal.y+normal.z*2*h*(67+.34*z)/209)/(1-2*h*(seat-210)/209);
    normal.normalize().toArray(foldedN,k);
  }
  let lastFold=-1;
  function drape(v){
    if(v===lastFold)return;
    lastFold=v;
    for(let i=0;i<standPos.length;i++){
      point.array[i]=mix(standPos[i],folded[i],v);
      axisN.array[i]=mix(standN[i],foldedN[i],v);
    }
    point.needsUpdate=axisN.needsUpdate=true;
  }

  const arm=V(),fore=V(),target=V(),knee=V(),ankle=V();
  function swingArm(l,phase,hold,wave,lap,lift){
    const {s,shoulder,elbow,wrist,palm,join}=l;
    // Rotate two bones of fixed length. The hand continues the forearm
    // rather than being placed independently of the wooden sleeve.
    arm.set(.53*s,-cos(phase),-sin(phase)-.085).normalize();
    fore.set(.245*s,-cos(.32-phase),sin(.32-phase)).normalize();
    if(lap>0){
      arm.lerp(target.set(.61*s,-.86,.14).normalize(),lap).normalize();
      fore.lerp(target.set(-.58*s,-.34,.83).normalize(),lap).normalize();
    }
    if(hold>0){
      arm.lerp(target.set(46*s,-77+lift,64).normalize(),hold).normalize();
      fore.lerp(target.set(-42*s,1,111).normalize(),hold).normalize();
    }
    if(s===1&&wave>0){
      const v=wave,rock=l.rock;
      arm.lerp(target.set(.96,.15+.08*rock,.33).normalize(),v).normalize();
      // The hand first swings outward so the return arc clears the face.
      const angle=v*(2.58+.28*rock);
      fore.lerp(target.set(sin(angle),-cos(angle),.53+.27*sin(angle)).normalize(),smooth(0,.57,v)).normalize();
    }
    elbow.copy(shoulder).addScaledVector(arm,105.6);
    wrist.copy(elbow).addScaledVector(fore,86.24);
    palm.position.copy(wrist).addScaledVector(fore,32);
    palm.quaternion.setFromUnitVectors(up,axis.copy(fore).negate());
    join();
  }
  function plant(l,q,step,amount,gait,fold,rock,sway){
    const {s,foot,shin}=l;
    // Each planted sole moves back at exactly the travelled distance.
    // The other crosses in front and rolls down heel first.
    const u=step-Math.floor(step),v=max(0,2*u-1),lift=sin(v*PI);
    const dx=u<.5?1-4*u:2*smooth(0,1,v)-1;
    let z=amount*dx*homeSize.cycle*.25/unit;
    let angle=amount*lift*(.12-.34*dx);
    let y=amount*41*lift+max(90*angle,-49*angle);
    if(q.stair){
      const {i,dir=1,amount:strength=1}=q.stair;
      const d=i+.5,side=s>0?1:0,start=Math.floor((d+.5-side)/2)*2+side;
      const f=smooth(.5,1.5,d-start),raise=smooth(.46,1.07,d-start);
      const level=k=>min(19,max(0,k));
      const sole=mix(level(start),level(start+2),raise)-level(d);
      angle*=1-strength;
      y=mix(y,(3.29/19/unit)*sole+19*sin(PI*f),strength);
      z=mix(z,(start+2*f-d)*dir*(.18164/unit)-17,strength);
    }
    const x=s*(57+6*fold),seatZ=171+21*rock;
    z=mix(z,seatZ,fold);
    angle=mix(angle,.09+.126*rock,fold);
    const seatY=274-sqrt(max(1,186**2-(seatZ-110)**2))-89;
    y=mix(y,seatY,fold);
    let footX=x,footYaw=.059*s;
    if(q.pivot){
      // Inverse yaw keeps the planted sole at exactly its world position.
      // Turn the travelling shoe only once it has cleared the floor.
      const p=q.pivot,u=p.lead===s?p.first:p.second;
      const raise=sin(PI*u)**2;
      const yaw=p.angle*(smooth(.10,.90,u)-p.body);
      const radius=s*(57+9*raise);
      footX=radius*cos(yaw);z=-radius*sin(yaw);
      if(p.side!==undefined){
        const stride=(smooth(.035,.965,u)-p.body)/unit;
        footX+=stride*p.side;z+=stride*p.forward;
      }
      footYaw+=yaw;angle=raise*(.094-.19*u);
      y=raise*(32+10*abs(p.angle))+max(98*angle,-51*angle);
    }
    foot.rotation.set(angle,footYaw,0,q.pivot?'YXZ':'XYZ');
    foot.position.set(footX,y,z);
    // The upper joint remains under the skirt while the toe swings free.
    ankle.set(0,89,0).applyQuaternion(foot.quaternion).add(foot.position);
    knee.set(x+3*sway,270+4*fold,mix(.30*z+amount*24*lift,110,fold));
    if(q.pivot){
      knee.x=mix(x,footX,.55);knee.z=.57*z+.37*y;knee.y+=.56*y;
    }
    if(q.stair){
      const h=q.stair.amount??1;
      knee.y+=h*(.52*max(0,y)+.29*min(0,y));
      const clearance=max(35,59-.153*max(0,y));
      knee.z=mix(knee.z,max(-clearance,min(clearance,.44*z+14)),h);
    }
    axis.subVectors(knee,ankle);
    shin.position.copy(ankle);shin.scale.y=axis.length()/177;
    shin.quaternion.setFromUnitVectors(up,axis.normalize());
  }
  function surfaceDrift(t){return .042*sin(2.33*t)+.011*cos(1.7*t)}
  function pose(t,q={}){
    const paused=q.still?0:1;
    const sit=q.sit||0,fold=smooth(.06,.92,sit),lap=smooth(.32,.95,sit);
    const amount=(q.walk||0)*(1-fold),distance=q.stride||0,step=distance/homeSize.cycle;
    const gait=q.stair?PI*q.stair.i*q.stair.dir:tau*(step+.25);
    const wave=q.wave||0,hold=q.star??0,lean=q.lean||0;
    const toe=sin(gait),support=cos(gait);
    const breath=paused*sin(2.42*t+.48);
    const now=paused*(1-amount);
    const shift=now*(1-fold)*sin(1.03*t+.63);
    const brace=sin(sit*PI),sway=amount*support;
    const bend=.054*amount+.102*lean+.093*brace+.018*wave-.033*fold+.008*breath;
    const p=q.pivot;
    const weight=p?p.lead*(sin(PI*p.second)-sin(PI*p.first)):0;
    const shoulder=q.shoulder||0;
    const twist=.082*amount*toe-.071*wave+.025*shift;
    const swayX=-8*sway+5*shift+12*weight;
    const lift=amount*(10*support*support-3)+2.1*breath-10*brace+4*weight*weight;
    upper.position.set(swayX,419+lift,-6*brace);
    upper.rotation.set(bend,twist+shoulder,.021*sway+.013*shift+.041*wave-.022*weight,'ZXY');
    skirt.position.copy(upper.position);
    skirt.rotation.set(-.03*amount,.57*twist+.22*shoulder,.013*shift+.017*sway-.012*weight,'ZXY');
    drape(fold);
    const tilt=q.tilt??(q.still?.219:.027);
    const look=q.look||0,pitch=q.lift||0;
    neck.rotation.set(.012-.75*bend+.097*lean-pitch+.008*breath,
      look-.84*twist-shoulder,tilt-.017*sway+.045*wave,'YXZ');
    for(const eye of eyes)eye.close(q.blink||0);
    const hug=3.2*breath+2.6*now*sin(t*1.63);
    // One solid five-point carving. The moving anchor is expressed in the
    // model frame so the return arc follows both the waist and the hands.
    grip.position.set(0,536+hug,141+3.1*breath);
    grip.rotation.set(.146+.013*breath,0,-.057+.024*shift);
    grip.updateMatrix();bodice.updateMatrix();upper.updateMatrix();
    nearChest.copy(grip.position).applyMatrix4(bodice.matrix).applyMatrix4(upper.matrix);
    palmTurn.copy(upper.quaternion).multiply(grip.quaternion);
    const angle=q.starAngle||0,rock=now*.132*sin(t*2.28),span=q.starRadius??homeSize.starRadius;
    const hover=now*surfaceDrift(t)*homeSize.ratio;
    const drift=.045*homeSize.ratio;
    outside.set(span*cos(angle)+drift*sin(angle),homeSize.hover+hover+(q.starLift||0),-span*sin(angle)+drift*cos(angle));
    outside.multiplyScalar(1/unit);
    floatTurn.setFromEuler(glide.set(-.10+.4*rock,angle+1.4*rock,-.146+rock,'YXZ'));
    // Round the shoulder before closing the radius. Unwrap the bearing so
    // a camera pan across her back cannot switch sides in mid-flight.
    let bearing=Math.atan2(outside.x,outside.z);
    if(hold>0&&hold<1&&lastBearing!==undefined)
      bearing+=tau*Math.round((lastBearing-bearing)/tau);
    lastBearing=bearing;
    const arc=mix(bearing,Math.atan2(nearChest.x,nearChest.z),smooth(-.04,.85,hold)*smooth(0,.074,hold));
    const radius=mix(hypot(outside.x,outside.z),hypot(nearChest.x,nearChest.z),smooth(.145,1,hold));
    const height=mix(outside.y,nearChest.y,hold)-46*sin(PI*hold);
    star.position.set(sin(arc)*radius,height,cos(arc)*radius);
    star.quaternion.copy(floatTurn).slerp(palmTurn,hold);
    starMesh.material.emissiveIntensity=.87+.58*(1-hold)+rock*.76;
    // A few lazy kicks, with complete rests in between.
    const opening=paused*smooth(.13,.85,sin(t*.93-1.07))*lap;
    for(const l of limbs){
      const s=l.s;
      l.rock=sin(10.8*t+.12);
      swingArm(l,s*.47*amount*toe,hold,wave,lap,hug);
      plant(l,q,step+(s>0?.5:0),amount,gait,fold,s*opening*sin(4.92*t),sway);
    }
  }
  pose(0,{still:true});
  root.duet={neck,head,body:upper,arms:limbs,coat:bodice,eyelids:v=>{for(const eye of eyes)eye.close(Math.max(v,eye.closed||0))}};
  return {root,pose,star,head,neck,limbs,upper,skirt,eyes,grip};
}
