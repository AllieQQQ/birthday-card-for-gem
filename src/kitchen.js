// Small contact shadows stay with the shelves, even on the oblique cabinets.
// One translucent mesh per floor covers all the tableware, books and bottles.
const contactPrints=new WeakMap();
function objectShade(base,x,y,z,rx,rz=rx){
  const m=new T.Matrix4().makeScale(2*rx,1,2*rz);
  m.setPosition(x+.009,y+.0017,z+.004);
  let floor=base;
  while(floor!==bottom&&floor!==topStory){
    floor.updateMatrix();m.premultiply(floor.matrix);floor=floor.parent;
  }
  if(!contactPrints.has(floor)){
    const map=texture(96,96,c=>{
      const g=c.createRadialGradient(48,48,0,48,48,48);
      for(const [s,a] of [[0,.65],[.44,.39],[.74,.1],[1,0]])g.addColorStop(s,'rgba(72,26,13,'+a+')');
      c.fillStyle=g;c.fillRect(0,0,96,96);
    });
    const sheet=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    const ink=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
    const batch=new T.InstancedMesh(sheet,ink,48);
    batch.count=0;
    floor.add(batch);contactPrints.set(floor,batch);
  }
  const batch=contactPrints.get(floor);
  batch.setMatrixAt(batch.count++,m);batch.instanceMatrix.needsUpdate=true;
}

// A lightly stuffed cushion, with creases along the join between the panels.
function sewnCushion(p,c,x,y,z,w,h,depth,cord){
  const geo=new T.BoxGeometry(1,1,1,14,12,4),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i)*2,v=pos.getY(i)*2,t=pos.getZ(i)*2;
    const f=.5/Math.pow(u**6+v**6+t**6,1/6);
    const edge=Math.max(Math.abs(u*f),Math.abs(v*f))*2;
    const gathers=Math.sin(u*21+v*14)**6*edge**6;
    pos.setXYZ(i,u*w*f,v*h*f,t*depth*f*(1-.18*edge**2-.074*gathers));
  }
  geo.computeVertexNormals();
  const body=M(p,c,x,y,z,geo);
  if(cord){
    const pts=[];
    for(let i=0;i<=32;i++){
      const a=Math.PI*i/16,u=Math.cos(a),v=Math.sin(a),f=.5/Math.pow(u**6+v**6,1/6);
      pts.push([x+f*w*u,y+f*h*v,z]);
    }
    tube(p,cord,pts,.008);
  }
  return body;
}

// Slightly raised, tapered strawberry appliqué. The central stitch catches
// the light on each leaf and the seeds sit proud of the padded red felt.
function sewnBerry(p,x,y,z,size){
  const g=G(p,x,y,z);
  g.scale.setScalar(size);
  const geo=new T.SphereGeometry(.5,24,16),v=geo.attributes.position;
  for(let i=0;i<v.count;i++){
    const t=v.getY(i);
    v.setXYZ(i,v.getX(i)*(1+.87*t),t*1.10,v.getZ(i)*.32);
  }
  geo.computeVertexNormals();
  M(g,0xc2392b,0,-.035,0,geo);
  for(let s=-1;s<=1;s++){
    const leaf=G(g,s*.205,.407,.086);
    leaf.rotation.z=-s*1.03;
    ball(leaf,s?0x5a773f:0x819330,0,.033,0,.242,.514,.136);
    rod(leaf,0xa7a455,[0,-.091,.074],[0,.14,.064],.012);
  }
  for(const [u,v] of [[-.278,.176],[0,.194],[.278,.176],[-.16,-.056],[.16,-.056],[0,-.313]]){
    const z=.16*Math.sqrt(1-4*((v+.035)/1.1)**2-4*(u/(1+.87*v))**2);
    ball(g,0x87271e,u,v,z-.01,.082,.146,.035).rotation.z=-u*.9;
    ball(g,0xffd987,u,v+.01,z+.006,.067,.122,.039).rotation.z=-u*.9;
  }
}
// The two tiers and the biscuit dish share a porcelain pattern. The origin
// is the flat surface the food rests on, above the foot by .07 of the radius.
function dessertPlate(p,y,r){
  const plate=G(p,0,y,0);
  plate.scale.setScalar(r);
  function turn(name,color,profile){
    const shape=geom(name,()=>{
      const g=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),80);
      const v=g.attributes.position;
      for(let i=0;i<v.count;i++){
        const x=v.getX(i),z=v.getZ(i),edge=Math.max(0,Math.hypot(x,z)-.86);
        const scallop=1+.115*edge*Math.cos(16*Math.atan2(x,z));
        v.setXYZ(i,x*scallop,v.getY(i),z*scallop);
      }
      g.computeVertexNormals();
      return g;
    });
    M(plate,color,0,0,0,shape);
  }
  turn('dessert-ivory',0xfff2d8,[[0,-.07],[.63,-.07],[.81,-.042],[.94,.014],
    [.99,.048],[.976,.092],[.923,.061],[.86,.018],[.81,0],[0,0]]);
  turn('dessert-gilt',B,[[.99,.048],[1,.064],[.999,.087],[.984,.1],[.963,.095],[.94,.07]]);
  ring(plate,R,0,.026,0,.864,.013).rotation.x=pi/2;
}
function buildKitchen(){
  const pi=Math.PI, rad=pi/180, oak=0xbe7439, honey=0xd9914d, trim=0xf2b763;
  const milk=0xfff2cf, tea=0x873e17, copper=0xc7682c, iron=0x563932, sage=0x778234;
  const hoop=(p,c,x,y,z,r,t)=>{const h=ring(p,c,x,y,z,r,t);h.rotation.x=pi/2;return h};
  function berry(p,x,y,z,size){
    const g=G(p,x,y,z);
    g.scale.setScalar(size);
    ball(g,R,0,-.12,0,1.12,1.23,.35);
    for(const side of [-1,1]){
      ball(g,sage,side*.25,.43,0,.62,.26,.24).rotation.z=side*.54;
      ball(g,L,side*.2,-.07,.165,.085,.14,.045);
    }
    ball(g,L,0,-.4,.152,.09,.14,.045);
  }
  function cup(p,x,y,z,a,filled=false){
    const g=G(p,x,y,z,a);
    objectShade(p,x,y,z,.162,.147);
    cyl(g,milk,0,.012,0,.124,.023,.09);
    hoop(g,R,0,.024,0,.111,.005);
    const bowl=geom('teacup',()=>new T.LatheGeometry([[0,.023],[.052,.023],[.084,.127],
      [.076,.127],[.047,.036],[0,.036]].map(v=>new T.Vector2(...v)),28));
    M(g,milk,0,0,0,bowl);
    if(filled)cyl(g,tea,0,.12,0,.075,.004,.074,28);
    hoop(g,trim,0,.128,0,.082,.006);
    tube(g,milk,[[.076,.104,0],[.099,.116,0],[.123,.109,0],[.13,.083,0],
      [.117,.059,0],[.09,.049,0],[.06,.052,0]],.009);
    berry(g,0,.08,.071,.043);
  }
  function cakeStand(p,x,y,z){
    const g=G(p,x,y,z,.22);
    objectShade(p,x,y,z,.186,.167);
    cyl(g,B,0,.006,0,.081,.012,.087);
    cyl(g,milk,0,.023,0,.04,.024,.074);
    cyl(g,B,0,.19,0,.009,.326);
    const lower=.047,upper=.222;
    for(const [height,r] of [[lower,.201],[upper,.145]]){
      dessertPlate(g,height,r);
      ball(g,B,0,height-.018,0,.051,.047,.051);
      cyl(g,B,0,height+.005,0,.015,.012,.024);
    }
    // The brass stem ends in a heart-shaped carrying loop.
    ball(g,B,0,.35,0,.036);
    const arc=[[0,.354,0],[.027,.377,0],[.049,.402,0],[.054,.421,0],
      [.048,.437,0],[.031,.445,0],[.014,.441,0]];
    const mirror=arc.map(([x,y])=>[-x,y,0]).reverse();
    tube(g,B,[...arc,[0,.427,0],...mirror],.008);

    const flavours=[0xf77e96,0xa9cb68,0xf3a047,0xb396d9,0xcf6046,0x7ec6bd];
    for(let i=0;i<flavours.length;i++){
      const a=tau*i/flavours.length+.25,macaron=G(g,.122*Math.sin(a),lower,.122*Math.cos(a));
      cyl(macaron,milk,0,.033,0,.05,.016,.05,24);
      for(const s of [-1,1]){
        ball(macaron,flavours[i],0,.033+s*.016,0,.11,.035,.11);
        cyl(macaron,flavours[i],0,.033+s*.011,0,.053,.01,.053,24);
      }
    }

    // Cut three little wedges from a layered sponge, points toward the stem.
    const wedge=new T.Shape();
    wedge.moveTo(0,-.029);
    wedge.lineTo(-.051,-.103);
    wedge.quadraticCurveTo(0,-.129,.051,-.103);
    wedge.closePath();
    function layer(slice,color,y,h){
      const piece=geom('sponge/'+h,()=>new T.ExtrudeGeometry(wedge,{
        depth:h-.003,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:8
      }).rotateX(-pi/2));
      M(slice,color,0,y+.0015,0,piece);
    }
    const cream=0xfff9ed,sponge=0xf5b253;
    const fruit=new T.LatheGeometry([[0,0],[.015,0],[.021,.007],[.022,.016],
      [.018,.029],[.01,.041],[.005,.045],[0,.046]].map(v=>new T.Vector2(...v)),12);
    for(let i=0;i<3;i++){
      const slice=G(g,0,upper,0,tau*i/3+.23);
      layer(slice,sponge,0,.018);
      layer(slice,cream,.018,.012);
      layer(slice,0xd83346,.03,.007);
      layer(slice,sponge,.037,.018);
      layer(slice,cream,.055,.013);
      ball(slice,cream,0,.07,.083,.062,.025,.061);
      for(const s of [-1,1]){
        ball(slice,sage,s*.022,.079,.078,.034,.011,.015).rotation.y=s*.46;
      }
      M(slice,0xd92233,0,.077,.086,fruit);
      for(const s of [-1,1])ball(slice,0xffcf74,s*.01,.09,.105,.004,.007,.004);
      ball(slice,0xffcf74,0,.103,.105,.004,.006,.004);
    }
  }
  const burnished=new T.MeshStandardMaterial({color:0xe99549,roughness:.32,metalness:.37});
  function jug(p,x,y,z,scale=1,metal=false){
    const g=G(p,x,y,z);g.scale.setScalar(scale);
    objectShade(p,x,metal?.741:y,z,.21*scale,.188*scale);
    const c=metal?burnished:milk, dark=metal?iron:W;
    cyl(g,dark,0,.026,0,.126,.034,.136);
    ball(g,c,0,.124,0,.305,.253,.305);
    cyl(g,c,0,.219,0,.1,.056,.117);
    hoop(g,dark,0,.239,0,.102,.01);
    ball(g,c,0,.252,0,.2,.041,.2);
    ball(g,dark,0,.288,0,.045);
    tube(g,c,[[-.11,.092,0],[-.163,.13,0],[-.202,.207,0],[-.238,.225,0]],.025);
    if(metal){
      hoop(g,B,0,.068,0,.139,.006);
      hoop(g,B,0,.226,0,.104,.007);
      ball(g,B,0,.302,0,.069,.035,.069);
      const lip=G(g,-.239,.226,0);
      lip.rotation.z=1.12;
      cyl(lip,burnished,0,0,0,.038,.031,.023);
      cyl(lip,iron,0,.016,0,.033,.003);
      tube(g,iron,[[-.13,.186,0],[-.135,.302,0],[-.085,.37,0],[0,.398,0],[.085,.37,0],[.135,.302,0],[.13,.186,0]],.015);
      tube(g,W,[[-.08,.375,0],[0,.398,0],[.08,.375,0]],.026);
    }else{
      ring(g,c,.155,.14,0,.075,.014);
      berry(g,0,.137,.15,.089);
    }
  }
  function posy(p,x,y,z,scale=1){
    const g=G(p,x,y,z);g.scale.setScalar(scale);
    objectShade(p,x,y,z,.159*scale,.131*scale);
    ball(g,milk,0,.093,0,.191,.208,.191);
    cyl(g,milk,0,.178,0,.066,.057,.058);
    hoop(g,honey,0,.202,0,.066,.008);
    for(let j=0;j<7;j++){
      const a=j*2.4, d=j===0?0:.13+.03*Math.sin(j);
      const u=d*Math.sin(a),v=d*Math.cos(a),h=j===0?.493:.388+.038*Math.cos(j*4);
      rod(g,sage,[0,.185,0],[u,h,v],.008);
      ball(g,j%2?sage:0x99a346,u*.65,.277,v*.65,.065,.177,.055).rotation.z=-u*6;
      const flower=G(g,u,h,v,a);flower.rotation.x=-.65;
      for(let i=0;i<5;i++)ball(flower,milk,.031*Math.cos(1.257*i),.031*Math.sin(1.257*i),0,.043,.043,.032);
      ball(flower,B,0,0,.01,.04);
    }
  }
  // Joinery tapers back to the circular wall. Leave a hairline at each joint.
  function section(deg,span,oven=false){
    const g=wall(deg), slope=Math.tan(span*rad/2), width=2*3.82*slope;
    function board(c,y,h,back,front,round){
      const z=(back+front)/2;
      const m=box(g,c,0,y,z,2*(4.36-z)*slope-.004,h,front-back,round);
      const geo=m.geometry.clone(), points=geo.attributes.position;
      for(let i=0;i<points.count;i++)
        points.setX(i,points.getX(i)*(1-points.getZ(i)/(4.36-z)));
      geo.computeVertexNormals();m.geometry=geo;
    }
    board(oven?iron:D,.064,.116,.06,.467,.013);
    if(oven)board(C,.386,.58,.047,.513,.015);
    else{
      // A hollow carcase lets the trays slide under the worktop, and
      // leaves a genuinely deep cupboard behind the framed doors.
      board(0x783c1e,.386,.58,.047,.083,.009);
      board(oak,.113,.025,.081,.493,.005);
      for(const s of [-1,1])
        box(g,oak,s*(width*.5-.016),.389,.291,.034,.538,.416,.006);
    }
    board(oven?iron:W,.672,.04,.039,.55,.008);
    board(oven?0x826250:honey,.708,.064,.035,.598,.014);
    box(g,oven?iron:trim,0,.715,.596,width-.026,.026,.012,.005);
    return {g,width};
  }
  function panel(g,x,y,w,h,handleX=x){
    box(g,W,x,y,.519,w,h,.036,.012);
    box(g,honey,x,y,.54,w-.03,h-.03,.031,.01);
    if(h>.21)box(g,oak,x,y,.56,w-.085,h-.084,.015,.008);
    const knobY=h>.21?y+h*.23:y;
    ball(g,D,handleX,knobY,.577,.058,.058,.027);
    ball(g,B,handleX,knobY,.606,.053);
  }
  // Local +Z is the outward travel of every tray. The contents, bottom,
  // rails, face and handle all move together as one pickable object.
  function openingDrawer(g,id,y,width,height,travel){
    const drawer=G(g,0,y),w=width-.057;
    panel(drawer,0,0,width,height);
    box(drawer,0xcb8c54,0,-.059,.307,w,.016,.39,.003);
    box(drawer,oak,0,-.004,.122,w,.104,.019,.004);
    for(const side of [-1,1]){
      const x=side*(w*.5-.01);
      box(drawer,honey,x,-.004,.315,.021,.107,.371,.005);
      box(drawer,L,x,.048,.315,.018,.006,.366,.003);
    }
    feature('kitchen-'+id,drawer,t=>drawer.position.z=travel*t);
    return G(drawer,0,-.051,.347);
  }
  function hinge(g,id,x,y,w,h,handle,side,angle){
    // The pivot sits just outside the raised panel so neighbouring doors
    // on the concave kitchen wall cannot scrape one another.
    const px=x+side*(w/2-.005),pz=.569,door=G(g,px,y,pz);
    const face=G(door,-px,-y,-pz);
    panel(face,x,y,w,h,handle);
    for(const sign of [-1,1]){
      const yy=sign*h*.308;
      box(door,B,-side*.021,yy,-.018,.048,.04,.012,.004);
      cyl(door,B,0,yy,0,.009,.053);
    }
    feature('kitchen-'+id,door,t=>door.rotation.y=side*angle*rad*t);
  }
  function rail(g,w,y){
    box(g,oak,0,y,.289,w-.044,.02,.42,.005);
  }
  function folded(p,x,y,z,w,depth,count){
    for(let i=0;i<count;i++){
      const cloth=G(p,x,y+.021+i*.041,z,(i%2-.5)*.061);
      box(cloth,i%2?check:milk,0,0,0,w,.042,depth,.013);
      if(!(i%2))for(const s of [-1,1]){
        const u=s*w*.34;
        box(cloth,R,u,.021,0,.009,.002,depth-.016);
        box(cloth,R,u,0,depth*.5,.009,.025,.002);
      }
    }
  }
  function spoons(p){
    for(const side of [-1,1])box(p,oak,side*.093,.023,-.03,.01,.047,.327,.003);
    for(let i=0;i<6;i++){
      const spoon=G(p,[-.186,-.131,-.043,.026,.127,.192][i],.012,0,.042*(i%3-1));
      const col=i<2?copper:i<4?B:honey;
      rod(spoon,col,[0,0,-.048],[0,0,.107],.008);
      ball(spoon,col,0,0,.097,.029,.017,.045);
      ball(spoon,col,0,.002,-.073,.05,.021,.072);
      ball(spoon,i<2?0xa5572c:0xb07531,0,.012,-.073,.036,.005,.051);
    }
  }
  function shelf(g,w,y){
    box(g,W,0,y,.194,w,.056,.342,.012);
    box(g,L,0,y+.016,.36,w,.025,.026,.008);
    for(const s of [-1,1]){
      box(g,oak,s*(w/2-.074),y-.126,.068,.068,.219,.083,.02);
      rod(g,W,[s*(w/2-.074),y-.176,.082],[s*(w/2-.074),y-.029,.279],.027);
    }
  }
  // Open dresser, complete with a row of painted plates behind the guard rail.
  {
    const {g,width:w}=section(-59.5,9);
    for(const y of [.289,.47])rail(g,w,y);
    const towels=openingDrawer(g,'dresser-1',.199,w-.048,.17,.302);
    for(const side of [-1,1])folded(towels,side*.113,0,0,.2,.232,2);
    const plates=openingDrawer(g,'dresser-2',.38,w-.048,.17,.302);
    for(const side of [-1,1])for(let j=0;j<3;j++){
      const y=.014+j*.022,x=side*.11;
      cyl(plates,milk,x,y,.018,.103,.026,.075,20);
      hoop(plates,j===2?R:trim,x,y+.013,.018,.095,.004);
    }
    spoons(openingDrawer(g,'dresser-3',.561,w-.048,.17,.302));
    box(g,W,0,1.235,.077,.579,.974,.067,.02);
    ball(g,W,0,1.71,.074,.576,.317,.065);
    for(const side of [-1,1])box(g,oak,side*.273,1.244,.175,.04,1.02,.27,.018);
    for(const y of [1.086,1.407])box(g,honey,0,y,.191,.605,.049,.34,.011);
    jug(g,0,.74,.288,.94);
    for(const s of [-1,1]){
      cup(g,s*.126,1.111,.209,s*.18);
      ball(g,milk,s*.128,1.565,.182,.248,.248,.056);
      ring(g,trim,s*.128,1.565,.201,.107,.009);
      berry(g,s*.128,1.569,.211,.077);
    }
    rod(g,L,[-.288,1.473,.297],[.288,1.473,.297],.014);
  }
  // Enamel stove and copper kettle.
  {
    const {g,width:w}=section(-49.5,11,true);
    box(g,C,0,.296,.546,w-.068,.338,.072,.029);
    box(g,honey,0,.291,.584,w-.147,.255,.021,.018);
    box(g,milk,0,.291,.598,w-.168,.233,.024,.017);
    berry(g,0,.273,.614,.107);
    for(const s of [-1,1]){
      ball(g,B,s*.193,.437,.613,.052,.052,.092);
      for(const z of [.205,.455])hoop(g,iron,s*.158,.753,z,.097,.016);
    }
    rod(g,B,[-.212,.437,.65],[.212,.437,.65],.019);
    box(g,milk,0,.569,.54,w-.048,.134,.059,.018);
    for(let j=-1;j<=1;j++){
      ball(g,D,.162*j,.568,.579,.089,.089,.042);
      ball(g,B,.162*j,.568,.599,.071,.071,.042);
      box(g,iron,.162*j,.588,.621,.009,.021,.009,.003);
    }
    jug(g,.096,.768,.356,1.03,true);
    box(g,iron,0,1.459,.215,.693,.056,.411,.023);
    box(g,copper,0,1.428,.222,.697,.024,.414,.009);
    cyl(g,iron,0,1.737,.178,.082,.522);
    for(const y of [1.512,1.887])cyl(g,0x876250,0,y,.178,.096,.038);
    tube(g,iron,[[0,1.946,.178],[0,2.021,.152],[0,2.055,.079],[0,2.055,0]],.081);
  }
  {
    const {g,width:w}=section(-39,10);
    rail(g,w,.469);
    const tools=openingDrawer(g,'pan',.56,w-.042,.166,.28);
    for(let j=0;j<2;j++){
      const pin=G(tools,0,.043,.07-j*.14,pi/2);
      cyl(pin,j?honey:trim,0,0,0,.043,.288).rotation.x=pi/2;
      for(const s of [-1,1])cyl(pin,W,0,0,.183*s,.019,.081,.017).rotation.x=pi/2;
    }
    hinge(g,'pantry',0,.287,w-.042,.353,-.176,1,68);
    for(const j of [-1,0,1]){
      const jar=G(g,j*.171,.126,.331);
      cyl(jar,[0x93342c,0xd5883e,0xb7423c][j+1],0,.081,0,.073,.157,.066);
      cyl(jar,milk,0,.085,0,.074,.079,.072);
      berry(jar,0,.085,.073,.04);
      cyl(jar,check,0,.161,0,.073,.041,.084);
      hoop(jar,B,0,.145,0,.081,.005);
    }
    posy(g,-.041,.74,.292,1.14);
    rod(g,B,[-.295,1.89,.169],[.295,1.89,.169],.019);
    for(const s of [-1,1]){
      rod(g,D,[s*.273,1.89,.025],[s*.273,1.89,.172],.023);
      ball(g,B,s*.295,1.89,.169,.051);
    }
    for(let j=-1;j<=1;j++){
      const x=.195*j,r=.092+.011*j,y=1.555-.042*j;
      ring(g,B,x,1.865,.177,.039,.008).rotation.y=pi/2;
      rod(g,copper,[x,1.833,.184],[x,y,.184],.019);
      const disk=cyl(g,copper,x,y,.185,r,.084);disk.rotation.x=pi/2;
      ring(g,trim,x,y,.224,r-.005,.009);
      ball(g,0xe99441,x,y,.228,r*1.57,.025,r*1.57).rotation.x=pi/2;
    }
  }
  let sink;
  {
    const {g,width:w}=section(-26.5,15);
    for(const side of [-1,1])
      hinge(g,side<0?'sink-L':'sink-R',side*w*.246,.268,w*.466,.303,side*.096,side,68);
    box(g,oak,0,.541,.294,w-.042,.224,.416,.008);
    folded(g,-.194,.126,.307,.341,.265,4);
    const crock=G(g,.219,.126,.313);
    cyl(crock,milk,0,.063,0,.092,.123,.086);
    hoop(crock,sage,0,.124,0,.089,.007);
    cyl(crock,0xa97c51,0,.124,0,.082,.005);
    for(const i of [-1,1]){
      rod(crock,honey,[0,.035,0],[i*.05,.223,0],.011);
      ball(crock,i===1?sage:trim,i*.054,.217,0,.078,.071,.045);
    }
    box(g,milk,0,.597,.545,.756,.286,.246,.052);
    box(g,0xd6ae79,0,.746,.317,.665,.013,.399,.006);
    box(g,0xb38b60,0,.752,.322,.563,.011,.294,.005);
    for(const s of [-1,1])box(g,milk,s*.352,.752,.346,.06,.047,.538,.018);
    for(const z of [.113,.59])box(g,milk,0,.752,z,.749,.047,.093,.02);
    tube(g,B,[[0,.75,.113],[0,1.003,.113],[0,1.054,.179],[0,1.012,.258],[0,.931,.27]],.017);
    for(const s of [-1,1]){
      cyl(g,B,s*.139,.799,.118,.021,.074,.032);
      rod(g,B,[s*.139-.04,.842,.118],[s*.139+.04,.842,.118],.011);
    }
    // Pinch the towel around the rim and let its hem hang clear of the sink.
    const towel=new T.PlaneGeometry(1,1,21,27);
    const {position,uv}=towel.attributes;
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i),t=1-uv.getY(i),a=pi*.5*Math.min(1,Math.max(0,(t-.23)/.18));
      const fold=Math.sin(6*pi*u+.2*t);
      const y=.797+.006*fold*Math.cos(a)-.052*(1-Math.cos(a))-.468*Math.max(t-.41,0);
      const z=.523+.556*Math.min(t,.23)+.052*Math.sin(a)+.007*fold*Math.sin(a);
      position.setXYZ(i,.22+(u-.5)*.219,y,z);
      uv.setXY(i,u*.537,1-t);
    }
    towel.computeVertexNormals();M(g,check,0,0,0,towel);
    for(let i=0;i<=11;i++){
      const x=.111+i*.0198,z=.703+.007*Math.sin(6*pi*i/11+.2);
      rod(g,milk,[x,.469,z],[x+.002,.445+.004*Math.sin(i*2),z],.0037);
    }
    sink=g;
  }
  {
    const {g,width:w}=section(-13.5,11);
    rail(g,w,.471);
    spoons(openingDrawer(g,'cutlery',.56,w-.04,.162,.25));
    for(const s of [-1,1]){
      hinge(g,s<0?'bread-L':'bread-R',s*w*.24,.288,w*.461,.354,s*.066,s,72);
      const tin=G(g,s*.145,.126,.318);
      cyl(tin,milk,0,.098,0,.109,.194,.104);
      berry(tin,0,.103,.107,.056);
      cyl(tin,s<0?sage:R,0,.2,0,.112,.027);
      ball(tin,B,0,.224,0,.047);
    }
    shelf(g,.733,1.492);
    for(const j of [-1,0,1]){
      const x=j*.209,h=.25-.028*j;
      objectShade(g,x,1.52,.203,.124,.114);
      cyl(g,C,x,1.522+h/2,.203,.089,h,.088);
      ball(g,milk,x,1.524+h,.203,.19,.067,.19);
      hoop(g,honey,x,1.52+h,.203,.088,.009);
      ball(g,B,x,1.58+h,.203,.042);
      berry(g,x,1.525+h*.5,.293,.06);
    }
    for(const s of [-1,1]){
      const x=s*.126,y=1.049+.038*s;
      box(g,s===1?honey:W,x,1.211,.095,.075,.34,.045,.02);
      ball(g,s===1?honey:W,x,y,.089,.297,.349,.049);
      ball(g,D,x,1.354,.119,.028);
    }
    const tray=cyl(g,W,0,.763,.373,.229,.043,.205);tray.scale.z=.71;
    objectShade(g,0,.74,.373,.304,.211);
    for(let j=-1;j<=1;j++){
      ball(g,j===0?0xe69740:0xf3b865,.103*j,.844,.371,.135,.146,.2);
      for(let i=-1;i<=1;i++)
        ball(g,C,.103*j,.911-.012*Math.abs(i),.371+i*.045,.069,.012,.015).rotation.y=-.29;
    }
    shelf(g,.372,1.948);
    objectShade(g,0,1.976,.188,.12,.126);
    makeHerbRail(sink,g);
  }
  // A pedestal tea table, with a single bentwood chair tucked in at an angle.
  {
    const t=wall(-42,2.56);
    cyl(t,W,0,.048,0,.203,.082,.232);
    cyl(t,honey,0,.108,0,.137,.056,.194);
    cyl(t,oak,0,.298,0,.065,.356,.09);
    ball(t,oak,0,.317,0,.218,.239,.218);
    for(const y of [.182,.443])hoop(t,honey,0,y,0,.091,.018);
    cyl(t,W,0,.535,0,.186,.138,.077);
    cyl(t,oak,0,.606,0,.459,.064,.427,48);
    cyl(t,honey,0,.649,0,.465,.052,.465,48);
    hoop(t,trim,0,.663,0,.451,.015);
    const runner=G(t,0,0,0,-.34);
    box(runner,R,0,.68,0,.161,.014,.925,.006);
    for(const s of [-1,1]){
      box(runner,R,0,.563,s*.461,.161,.239,.019,.009);
      box(runner,trim,0,.468,s*.472,.156,.009,.005);
    }
    cakeStand(t,-.225,.675,.07);
    cup(t,.204,.675,.108,.65,true);
    posy(t,-.045,.689,-.179,.86);
    const bow=G(t,-.045,.823,-.121);
    for(const s of [-1,1]){
      ball(bow,R,s*.038,.011,0,.078,.042,.031).rotation.z=s*.38;
      tube(bow,R,[[0,0,.008],[s*.032,-.022,.023],[s*.042,-.075,.033]],.009);
    }
    ball(bow,0xcf433b,0,0,.018,.037);
    const chair=G(t,.637,0,.184,-1.88);
    feature('dining',chair);
    for(const a of [-1,1])for(const b of [-1,1]){
      rod(chair,W,[a*.193,.026,b*.171],[a*.132,.386,b*.121],.026);
      ball(chair,oak,a*.193,.029,b*.171,.061);
    }
    hoop(chair,oak,0,.182,0,.196,.019);
    cyl(chair,W,0,.374,0,.247,.054,.225);
    cyl(chair,honey,0,.408,0,.244,.032,.245);
    tube(chair,oak,[[-.15,.393,-.148],[-.168,.576,-.174],[-.204,.803,-.202],[-.151,.939,-.218],[0,.993,-.224],[.151,.939,-.218],[.204,.803,-.202],[.168,.576,-.174],[.15,.393,-.148]],.029);
    tube(chair,honey,[[-.064,.405,-.15],[-.083,.597,-.181],[-.126,.812,-.205],[0,.915,-.219],[.126,.812,-.205],[.083,.597,-.181],[.064,.405,-.15]],.019);
  }
}
