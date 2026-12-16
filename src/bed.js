function buildBedroom(){
  const tau=Math.PI*2, ivory=0xffefd1, honey=0xc48243, rose=0xc13b34, leaf=0x6d853b;
  function panel(p,geometry,material){
    const o=new T.Mesh(geometry,material);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;
  }
  // Parametric fabric: the checked pattern follows stitched squares,
  // the embroidery stays registered across both bends of the comforter.
  function cloth(p,material,nu,nv,point){
    const geometry=new T.PlaneGeometry(1,1,nu,nv),{uv,position}=geometry.attributes;
    for(let k=0;k<position.count;k++)position.setXYZ(k,...point(uv.getX(k),1-uv.getY(k)));
    geometry.computeVertexNormals();
    const m=material.clone();m.side=T.DoubleSide;
    return panel(p,geometry,m);
  }
  function print(n,draw){
    const sheet=document.createElement('canvas');sheet.width=sheet.height=n;
    const c=sheet.getContext('2d');draw(c);
    const map=new T.CanvasTexture(sheet);
    if(T.SRGBColorSpace)map.colorSpace=T.SRGBColorSpace;else map.encoding=T.sRGBEncoding;
    map.anisotropy=4;return new T.MeshStandardMaterial({map,roughness:1});
  }
  function applique(c,x,y,size,turn=0){
    c.save();c.translate(x,y);c.scale(size,size);c.rotate(turn);
    c.fillStyle='#be3129';c.beginPath();c.moveTo(0,.52);
    c.bezierCurveTo(-.14,.52,-.8,-.45,0,-.3);
    c.bezierCurveTo(.8,-.45,.14,.52,0,.52);c.fill();
    c.save();c.clip();c.strokeStyle='#ffe2a74a';c.lineWidth=.006;
    for(let i=-30;i<=30;i++){
      c.beginPath();c.moveTo(.016*i,-.33);
      c.quadraticCurveTo(.018*i,.06,.008*i,.53);c.stroke();
    }
    c.restore();
    c.save();c.lineWidth=.013;c.strokeStyle='#8f2822';c.setLineDash([.027,.014]);
    c.beginPath();c.moveTo(0,.52);c.bezierCurveTo(-.14,.52,-.8,-.45,0,-.3);
    c.bezierCurveTo(.8,-.45,.14,.52,0,.52);c.stroke();c.restore();
    for(let i=-2;i<=2;i++){
      c.fillStyle=i%2?'#75853c':'#647238';c.save();c.translate(0,-.27);c.rotate(i*.69+.35);
      c.beginPath();c.ellipse(0,-.12,.072,.17,0,0,tau);c.fill();c.restore();
    }
    c.fillStyle='#ffde8a';
    for(const [a,b] of [[0,.32],[.09,.14],[-.09,.14],[-.19,-.04],[0,-.04],[.19,-.04]]){
      c.beginPath();c.ellipse(a,b,.02,.035,0,0,tau);c.fill();
    }
    c.restore();
  }
  const quilt=print(1200,c=>{
    for(let j=0;j<5;j++)for(let i=0;i<5;i++){
      c.save();c.translate(240*i,240*j);
      const plaid=(i+j)%2===0,berry=(j+3*i)%4===1;
      c.fillStyle=plaid||berry?'#ffefd6':'#bd322d';c.fillRect(0,0,240,240);
      if(plaid){
        c.fillStyle='rgba(185,29,21,.64)';
        for(let k=0;k<240;k+=60){c.fillRect(k,0,30,240);c.fillRect(0,k,240,30)}
      }else{
        c.beginPath();for(let k=0;k<=240;k+=80){
          c.moveTo(k,0);c.lineTo(240,240-k);c.moveTo(k,240);c.lineTo(0,240-k);
          c.moveTo(0,k);c.lineTo(k,0);c.moveTo(240-k,240);c.lineTo(240,240-k);
        }
        c.lineWidth=3;c.strokeStyle='#5e20131d';c.stroke();c.setLineDash([7,5]);
        c.lineWidth=2;c.strokeStyle='#fff5d684';c.stroke();c.setLineDash([]);
        if(berry)applique(c,120,120,189,.05);
      }
      c.lineWidth=6;c.strokeStyle='#6c34222a';c.strokeRect(0,0,240,240);
      c.lineWidth=2;c.setLineDash([7,4]);c.strokeStyle='#fef1c7bd';c.strokeRect(5,5,230,230);
      c.restore();
    }
    for(let i=0;i<1200;i+=3){
      c.fillStyle='#6816080d';c.fillRect(i,0,1,1200);
      c.fillStyle='#fff4d512';c.fillRect(0,i,1200,1);
    }
  });
  // Reserve a full shoulder's width at the landing, beyond the footboard.
  const bed=G(wall(0,0),-.211,0,-.615);
  bed.scale.x=.888;
  feature('bed',bed);
  // Arched headboard spans only the left short edge.
  const arch=G(bed,-1.962,.14,0,Math.PI/2);
  const outer=new T.Shape();outer.moveTo(-.5,0);outer.lineTo(.5,0);outer.lineTo(.5,.83);
  outer.bezierCurveTo(.5,1.36,-.5,1.36,-.5,.83);outer.closePath();
  panel(arch,new T.ExtrudeGeometry(outer,{depth:.046,bevelThickness:.024,bevelSize:.023,bevelSegments:4}),
    new T.MeshStandardMaterial({color:W,roughness:.65}));
  const rim=[];
  for(let i=0;i<=20;i++)rim.push([.441*Math.cos(i*Math.PI/20),.8+.36*Math.sin(i*Math.PI/20),.069]);
  tube(arch,L,[[-.441,.19,.069],...rim.reverse(),[.441,.19,.069]],.022);
  tube(arch,honey,Array.from({length:19},(_,i)=>{
    const a=i*Math.PI/18;
    return [.394*Math.cos(a),.799+.315*Math.sin(a),.071];
  }),.012);
  for(const side of [-1,1]){
    tube(arch,L,[[0,.87,.075],[side*.093,.879,.075],[side*.198,.943,.074]],.007);
    ball(arch,honey,side*.111,.916,.077,.073,.047,.019).rotation.z=side*.49;
  }
  for(let i=0;i<6;i++){
    const a=tau*i/6;
    ball(arch,L,.043*Math.cos(a),.922+.043*Math.sin(a),.077,.062,.033,.019).rotation.z=a;
  }
  ball(arch,B,0,.922,.084,.046);
  for(const s of [-1,1]){
    box(bed,W,-.8,.223,s*.483,2.26,.163,.082,.021);
    box(bed,L,-.8,.284,s*.523,2.23,.025,.018,.007);
    for(const x of [-1.94,.328]){
      const ht=x<0?.95:.735;
      ball(bed,honey,x,.05,.49*s,.108,.11,.108);
      box(bed,W,x,(.05+ht)/2,.49*s,.098,ht-.05,.098,.018);
      cyl(bed,L,x,ht,.49*s,.061,.048);
      ball(bed,honey,x,ht+.07,.49*s,.126);
    }
  }
  box(bed,honey,.323,.38,0,.078,.415,.93,.027);
  box(bed,L,.32,.563,0,.105,.083,.96,.031);
  box(bed,D,-.817,.226,0,2.215,.102,.9,.04);
  box(bed,ivory,-.824,.396,0,2.17,.269,.987,.11);
  const pillow=G(bed,-1.627,.602,0);
  pillow.rotation.z=-.15;
  const pillowCase=G(pillow);
  pillowCase.rotation.x=-Math.PI/2;
  sewnCushion(pillowCase,ivory,0,0,0,.537,.813,.207,0xe6bb8a);
  for(const side of [-1,1]){
    for(let i=-6;i<=6;i++)ball(pillow,ivory,.257*side,0,i*.059,.071,.042,.068);
    for(let i=-3;i<=3;i++)ball(pillow,ivory,i*.062,0,.4*side,.076,.046,.062);
  }
  const pMark=G(pillowCase);pMark.rotation.z=Math.PI/2;
  sewnBerry(pMark,0,0,.097,.173);
  function spread(u,v){
    const a=(v-.5)*1.73,d=Math.abs(a),s=Math.sign(a),t=Math.min(Math.PI/2,Math.max(0,(d-.405)/.139));
    const puff=.021*(1-Math.pow(Math.cos(u*Math.PI*5),8))*(1-Math.pow(Math.cos(v*Math.PI*5),8));
    const r=.139+puff+.004*Math.sin(26*u+5*v)+.002*Math.sin(31*v);
    const z=d<.405?d:.405+r*Math.sin(t);
    return [-1.345+1.611*u,.467+r*Math.cos(t)-Math.max(0,d-.405-.139*Math.PI/2),s*z];
  }
  quilt.bumpMap=quilt.map;quilt.bumpScale=.002;
  cloth(bed,quilt,85,90,spread);
  for(const [u,col,rad] of [[0,ivory,.024],[.027,C,.012],[1,R,.011]]){
    tube(bed,col,Array.from({length:31},(_,i)=>spread(u,i/30)),rad);
  }
  for(let i=0;i<27;i++){
    const [x,y,z]=spread(0,(i+.5)/27);ball(bed,ivory,x-.02,y,z,.054,.049,.055);
  }
  function stool(base,x,z,r,h,seat){
    const s=G(base,x,0,z);
    cyl(s,W,0,h-.07,0,r,.077);cyl(s,honey,0,h-.029,0,r*.986,.055);
    if(seat)ball(s,seat,0,h+.018,0,r*1.9,.115,r*1.9);
    for(let i=0;i<4;i++){
      const a=(i+.5)*tau/4,u=r*Math.cos(a),v=r*Math.sin(a);
      rod(s,W,[.85*u,.019,.85*v],[.58*u,h-.076,.58*v],.032);
      ball(s,L,u*.8,.094,v*.8,.077,.085,.077);
    }
    return s;
  }
  function buildPictureBook(book){
    const cover=movingPart(G(book)),page=movingPart(G(book)),leaf=movingPart(G(book));
    for(const [g,s] of [[book,-1],[cover,1]]){
      box(g,R,0,.023*s,.079,.233,.012,.158,.004);
      box(g,C,0,.010*s,.079,.217,.014,.146,.002);
      box(g,rose,0,.013*s,0,.233,.03,.01,.004);
      box(g,0xe1ad68,0,.010*s,.152,.216,.002,.001);
    }
    // A gold-tooled cover and a little red silk marker.
    const badge=print(256,c=>{
      c.fillStyle='#be3029';c.fillRect(0,0,256,256);
      c.strokeStyle='#ffce76';c.lineWidth=4;c.strokeRect(8,7,240,242);
      c.setLineDash([6,4]);c.lineWidth=2;c.strokeRect(16,13,224,230);
      c.fillStyle='#ffebba';c.beginPath();c.ellipse(128,128,81,59,0,0,tau);c.fill();
      c.scale(1.24,.85);applique(c,103,155,107);
    });
    const face=new T.PlaneGeometry(.146,.217).rotateX(-pi/2).rotateY(pi/2);
    M(cover,badge,0,.0295,.079,face);
    box(book,rose,.113,-.001,.043,.039,.002,.016,.001);
    // One continuous illustration. The left half stays on the page block
    // and the right half appears on the reverse of the last turning leaf.
    const spread=texture(512,352,c=>{
      function dot(x,y,r,color){
        c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
      }
      function star(x,y,r){
        c.fillStyle='#ffc751';c.beginPath();
        for(let j=0;j<10;j++){
          const a=j*pi/5,l=j%2?.51*r:r;
          c.lineTo(x+l*Math.sin(a),y-l*Math.cos(a));
        }
        c.fill();
      }
      c.fillStyle='#fff0d2';c.fillRect(0,0,512,352);
      c.save();c.beginPath();c.roundRect(18,21,476,310,77);c.clip();
      c.fillStyle='#485481';c.fillRect(0,0,512,352);
      dot(101,116,59,'#ffcb60');dot(123,95,52,'#485481');
      for(const p of [[158,65,11],[191,135,19],[56,193,10],[323,62,13],[436,105,15],[412,195,55]])star(...p);
      c.fillStyle='#ee5550';c.beginPath();c.moveTo(325,202);
      c.bezierCurveTo(239,144,290,87,325,130);
      c.bezierCurveTo(360,87,411,144,325,202);c.fill();
      for(let x=0;x<540;x+=50)dot(x,326+26*Math.cos(x*.027),72,'#f6d2ae');
      for(const [x,color] of [[114,'#cf7840'],[189,'#fff1d0']]){
        dot(x,244,42,color);
        for(const s of [-1,1]){
          c.fillStyle=color;c.beginPath();c.moveTo(x+s*39,240);
          c.lineTo(x+s*36,187);c.lineTo(x,220);c.fill();
          c.strokeStyle='#4f3029';c.lineWidth=4;
          c.beginPath();c.arc(x+15*s,240,8,.16*pi,.84*pi);c.stroke();
        }
        dot(x,250,4,'#733929');
      }
      for(let x=0;x<540;x+=50)dot(x,351+17*Math.cos(x*.024),73,'#fff1d0');
      c.restore();weave(c,512,352);
    });
    const ink=new T.MeshStandardMaterial({map:spread,roughness:1});
    for(const side of [0,1]){
      const geo=face.clone(),uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)+side)*.5);
      if(side)geo.rotateX(pi);
      M(side?leaf:book,ink,0,side?-.0006:-.0025,.079,geo);
    }
    box(page,ivory,0,.0016,.079,.217,.001,.146);
    box(leaf,ivory,0,0,.079,.217,.001,.146);
    feature('storybook',book,u=>{
      const turn=delay=>{
        const v=Math.min(1,Math.max(0,(u-delay)/.65));
        return -pi*v*v*(3-2*v);
      };
      cover.rotation.x=turn(0);
      page.rotation.x=turn(.17);
      leaf.rotation.x=turn(.35);
    },{toggle:true,duration:1.63});
  }
  makeBerryGarland();
  function disc(p,col,x,y,z,r,th){
    const o=cyl(p,col,x,y,z,r,th,r,64);o.rotation.x=Math.PI/2;return o;
  }
  const appliqueFrame=G(wall(5.9,2.35),0,.54,0);
  appliqueFrame.scale.setScalar(.699);
  const art=print(512,c=>{
    c.fillStyle='#ffedd0';c.fillRect(0,0,512,512);
    for(let i=0;i<512;i+=4){c.fillStyle='#75320d11';c.fillRect(0,i,512,1);c.fillRect(i,0,1,512)}
    c.beginPath();c.arc(256,256,228,0,tau);c.lineWidth=4;c.setLineDash([10,6]);c.strokeStyle='#d7946e';c.stroke();
    applique(c,256,256,328,.04);
  });
  disc(appliqueFrame,honey,0,1.787,.01,.382,.07);
  for(let i=0;i<24;i++)ball(appliqueFrame,L,.37*Math.cos(tau*i/24),1.787+.37*Math.sin(tau*i/24),.024,.116,.116,.069);
  ring(appliqueFrame,ivory,0,1.787,.076,.332,.017);
  const sampler=panel(appliqueFrame,new T.CircleGeometry(.322,64),art);
  sampler.position.set(0,1.787,.078);
  const lamp=wall(-67,2.347);
  disc(lamp,W,0,1.838,.023,.146,.073);disc(lamp,B,0,1.838,.068,.112,.037);
  tube(lamp,B,[[0,1.838,.065],[0,1.874,.177],[0,2.125,.29],[0,2.16,.434],[0,2.033,.517]],.023);
  cyl(lamp,B,0,2.012,.517,.071,.081);
  cloth(lamp,glow,96,8,(u,v)=>{
    const a=u*tau,r=.092+.148*v+.012*Math.sin(16*a);
    return [r*Math.sin(a),1.982-.258*v+.01*v*Math.cos(16*a),.517+r*Math.cos(a)];
  });
  ball(lamp,glow,0,1.739,.517,.136);ring(lamp,L,0,1.727,.517,.24,.009).rotation.x=Math.PI/2;
  const chain=movingPart(G(lamp,-.23,1.728,.56));
  rod(chain,B,[0,0,0],[0,-.145,0],.003);
  for(let i=0;i<9;i++)ball(chain,B,0,-.016*i,0,.008);
  ball(chain,B,0,-.142,0,.035,.026,.035);
  ball(chain,rose,0,-.164,0,.043,.045,.043);
  ball(chain,B,0,-.187,0,.016);
  bindLamp(lamp,null,chain);
  // The side of the room seen when the camera swings around.
  const cupboard=wall(map.layout.wardrobe,2.244);
  // A hollow linen press with a slatted back, brass rail and low shelf.
  box(cupboard,D,0,1.015,.025,1.251,1.717,.048,.014);
  for(let i=-3;i<=3;i++)box(cupboard,0x92532f,i*.162,1.042,.057,.161,1.554,.023,.006);
  for(const s of [-1,1]){
    box(cupboard,W,s*.596,1.015,.25,.059,1.717,.496,.014);
    box(cupboard,L,s*.605,1.048,.5,.024,1.526,.017,.007);
    box(cupboard,D,s*.556,.541,.269,.024,.061,.392,.009);
    ball(cupboard,B,s*.552,1.659,.292,.046,.076,.074);
  }
  box(cupboard,W,0,.572,.274,1.145,.045,.438,.008);
  box(cupboard,L,0,.577,.491,1.148,.021,.018,.006);
  rod(cupboard,B,[-.571,1.659,.292],[.571,1.659,.292],.017);
  /* wardrobe outfits */
  // Hand-folded linens and a small hatbox, visible below the hems.
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const t=G(cupboard,s<0?-.364:-.03,.317+.074*i,.302+i*.003,(i-1)*s*.037);
    box(t,(s<0?[C,rose,ivory]:[0x7c8f64,ivory,0xe8a862])[i],0,0,0,.306,.075,.305,.035);
    for(const h of [-.105,-.079])box(t,s<0&&i===1?ivory:0xd19361,h,.008,.151,.013,.042,.007,.003);
  }
  cyl(cupboard,rose,.334,.368,.28,.169,.18);
  cyl(cupboard,ivory,.334,.455,.28,.179,.044);
  ball(cupboard,B,.334,.367,.447,.058,.044,.015);
  box(cupboard,D,0,.188,.264,1.334,.117,.569,.037);
  box(cupboard,L,0,.254,.265,1.29,.046,.549,.012);
  box(cupboard,D,0,1.866,.257,1.324,.081,.581,.021);
  box(cupboard,honey,0,1.936,.251,1.376,.102,.607,.033);
  ball(cupboard,W,0,1.984,.248,1.195,.309,.453);
  tube(cupboard,L,[[-.487,1.98,.341],[-.301,2.04,.445],[0,2.058,.462],[.301,2.04,.445],[.487,1.98,.341]],.014);
  const pivots=[];
  for(const s of [-1,1]){
    for(const d of [.081,.451])ball(cupboard,W,s*.531,.087,d,.164,.196,.151);
    const hinge=G(cupboard,s*.585,0,.555);
    movingPart(hinge);
    pivots.push({hinge,s});
    // Keep the carved face in its original coordinates at rest.
    const door=G(hinge,-s*.585,0,-.555);
    box(door,honey,.296*s,1.044,.533,.571,1.49,.062,.021);
    for(const [y,h] of [[1.27,.88],[.555,.363]]){
      box(door,D,.296*s,y,.566,.46,h,.025,.011);
      box(door,W,.296*s,y,.583,.422,h-.045,.031,.013);
      box(door,honey,.296*s,y,.602,.355,h-.125,.019,.009);
      box(door,W,.296*s,y,.501,.462,h,.023,.009);
      box(door,honey,.296*s,y,.49,.401,h-.069,.019,.008);
    }
    disc(door,B,.092*s,.787,.596,.047,.047);
    ball(door,B,.092*s,.787,.641,.083);
    for(const y of [.487,1.594]){
      box(cupboard,B,.6*s,y,.519,.034,.142,.042,.01);
      cyl(cupboard,B,.585*s,y,.555,.018,.142);
      box(door,B,.562*s,y,.558,.052,.104,.022,.005);
    }
    ball(door,leaf,.362*s,1.302,.631,.13,.062,.037).rotation.z=-s*.45;
    for(let k=0;k<6;k++){
      const a=k*tau/6;
      ball(door,ivory,.296*s+.056*Math.cos(a),1.405+.056*Math.sin(a),.633,.09,.059,.036).rotation.z=a;
    }
    ball(door,B,.296*s,1.405,.662,.076);
    const x=.296*s;
    tube(door,leaf,[[x,1.367,.622],[x+.029*s,1.256,.622],[x-.029*s,1.11,.622],[x,1.016,.622]],.009);
    ball(door,leaf,x-.053*s,1.172,.626,.108,.051,.035).rotation.z=-s*.591;
    for(const sign of [-1,1]){
      tube(door,L,[[x,1.606,.618],[x+sign*.086,1.565,.618],[x+sign*.12,1.495,.618]],.009);
      tube(door,L,[[x,.941,.618],[x+sign*.09,.971,.618],[x+sign*.118,1.06,.618]],.009);
    }
  }
  feature('wardrobe',cupboard,u=>{
    for(const {hinge,s} of pivots)hinge.rotation.y=s*72*rad*u;
  });
  const vanity=wall(map.layout.vanity,2.246);
  box(vanity,D,0,.63,.069,1.251,.192,.042,.009);
  box(vanity,W,0,.542,.296,1.253,.021,.494,.008);
  box(vanity,W,0,.634,.296,.037,.169,.49,.008);
  box(vanity,honey,0,.76,.306,1.349,.084,.606,.032);
  for(const s of [-1,1]){
    for(const z of [.12,.483]){
      cyl(vanity,W,s*.542,.287,z,.047,.517,.032);
      ball(vanity,honey,s*.542,.43,z,.136,.168,.136);
      cyl(vanity,L,s*.542,.354,z,.065,.037);
      ball(vanity,W,s*.542,.048,z,.098);
    }
    box(vanity,W,s*.606,.634,.296,.041,.17,.493,.01);
    // Separate wooden trays clear the padded stool even when both
    // are pulled out. Their contents travel with the lining.
    const drawer=G(vanity,s*.306,0,0);
    box(drawer,L,0,.63,.551,.564,.151,.035,.012);
    box(drawer,honey,0,.63,.572,.496,.117,.027,.011);
    ball(drawer,B,0,.63,.611,.069);
    box(drawer,W,0,.568,.319,.535,.021,.429,.006);
    box(drawer,L,0,.625,.115,.535,.117,.02,.005);
    for(const k of [-1,1])box(drawer,L,.257*k,.625,.325,.021,.117,.413,.005);
    box(drawer,s<0?0x922e37:0x63765b,0,.582,.328,.494,.014,.405,.006);
    if(s<0){
      // Pearl strand, brass clasp, ruby and miniature comb.
      for(let j=0;j<22;j++){
        const a=j*tau/22;
        ball(drawer,j?ivory:B,.102*Math.cos(a)-.102,.608,.383+.112*Math.sin(a),.032);
      }
      ball(drawer,B,-.102,.603,.377,.083,.032,.083);
      ball(drawer,rose,-.102,.624,.377,.061,.034,.061);
      const comb=G(drawer,.126,.6,.384,-.25);
      box(comb,honey,-.043,0,0,.043,.024,.225,.009);
      for(let j=-6;j<=6;j++)box(comb,ivory,.02,0,j*.016,.104,.014,.01,.004);
    }else{
      // Velvet ring slots and a pair of folded satin ribbons.
      for(let j=-1;j<=1;j++)box(drawer,0x819369,.109+j*.068,.609,.382,.067,.054,.207,.026);
      for(let j=0;j<2;j++){
        const x=.075+j*.068,z=.338+.075*j;
        ring(drawer,B,x,.621,z,.035,.007).rotation.y=Math.PI/2;
        ball(drawer,j?rose:ivory,x,.66,z,.033);
      }
      for(const j of [-1,1]){
        const bow=G(drawer,-.115,.614,.384+j*.066,j*.118),col=j<0?ivory:rose;
        for(const k of [-1,1])ball(bow,col,k*.044,0,0,.1,.048,.076).rotation.y=.15*k;
        box(bow,B,0,0,0,.032,.058,.059,.011);
      }
    }
    feature(s<0?'vanity-L':'vanity-R',drawer,u=>{drawer.position.z=.308*u});
    cyl(vanity,honey,s*.46,1.143,.149,.031,.691,.056);
    ball(vanity,B,s*.46,1.508,.149,.11);
    rod(vanity,B,[s*.39,1.355,.148],[s*.489,1.355,.148],.021);
  }
  const oval=G(vanity,0,1.385,.155);oval.scale.y=1.322;
  disc(oval,D,0,0,0,.422,.063);ring(oval,honey,0,0,.029,.394,.048);
  ring(oval,B,0,0,.068,.355,.011);
  const glass=print(256,c=>{
    const g=c.createLinearGradient(31,48,233,217);
    for(const [n,v] of [[0,'#92aebb'],[.26,'#c8dcde'],[.275,'#eef6f2'],[.32,'#f8fbf3'],[.33,'#c7dada'],[.42,'#bfd3d8'],[.45,'#fcfaf1'],[.64,'#d3e7e8'],[.65,'#b1cad0'],[1,'#91b3c0']])g.addColorStop(n,v);
    c.fillStyle=g;c.fillRect(0,0,256,256);
  });
  panel(oval,new T.CircleGeometry(.35,64),glass).position.z=.063;
  for(const [x,h,col,z] of [[.462,.181,0xe3a488,.336],[.283,.125,ivory,.414],[-.521,.123,0x9eaf78,.307]]){
    objectShade(vanity,x,.802,z,.092,.087);
    ball(vanity,col,x,.804+h/2,z,.129,h,.122);
    cyl(vanity,col,x,.811,z,.053,.019);
    cyl(vanity,B,x,.806+h,z,.029,.057);
    ball(vanity,B,x,.838+h,z,.071,.055,.07);
    ball(vanity,ivory,x-.028,.807+h*.66,z+.051,.017,.034,.014).rotation.z=-.36;
    disc(vanity,honey,x,.805+h*.5,z+.061,.021,.008);
  }
  box(vanity,R,-.302,.865,.412,.265,.125,.189,.027);
  objectShade(vanity,-.302,.802,.412,.198,.146);
  box(vanity,rose,-.302,.945,.412,.276,.053,.2,.02);ball(vanity,B,-.302,.917,.511,.041);
  // The binding faces the stool. Both covers clear the mirror, jewellery
  // box and perfume bottles even when the book lies fully open.
  const album=G(vanity,.026,.834,.406,-pi/2+.039);
  album.scale.setScalar(1.08);
  objectShade(vanity,.026,.802,.406,.205,.166);
  buildPictureBook(album);
  const seat=stool(vanity,0,.902,.256,.388);
  const pad=new T.SphereGeometry(.242,36,16,0,tau,0,Math.PI*.5);
  const {position,uv}=pad.attributes;
  for(let i=0;i<position.count;i++)uv.setXY(i,.5+position.getX(i)*1.24,.5+position.getZ(i)*1.24);
  M(seat,check,0,.401,0,pad).scale.y=.288;
  cyl(seat,R,0,.389,0,.241,.031,.241,44);
  ring(seat,C,0,.408,0,.24,.007).rotation.x=Math.PI/2;

  feature('vanitySeat',seat);
  buildStarPerch();
}
