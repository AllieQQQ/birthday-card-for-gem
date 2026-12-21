// The reverse of the cake. All furnishings use the same local +Z (inward) convention.
function buildLounge(){
  const {sin,cos,PI}=Math, tau=2*PI;
  const ivory=0xffefcf, rose=0xd74640, ruby=0x92242b, honey=0xd58c45, leaf=0x718347, dark=0x542a22, green=0x526c4b;
  const pair=[-1,1];
  function button(p,x,y,z){
    rod(p,D,[x,y,z],[x,y,z+.04],.025);
    ball(p,B,x,y,z+.05,.075);
  }
  function flower(p,x,y,z,size,hue=ivory){
    for(let i=0;i<6;i++){
      const a=tau*i/6;
      ball(p,hue,x+sin(a)*size*.58,y+cos(a)*size*.58,z,size*.48,size*.92,size*.28).rotation.z=-a;
    }
    ball(p,B,x,y,z+.014,size*.53,size*.53,size*.26);
  }
  function bookStack(p,x,y,z){
    [green,0xcd5d3c,R].forEach((color,i)=>{
      const q=G(p,x,y+i*.093+.047,z,[.1,-.13,.027][i]);
      const w=.344-.017*i;
      box(q,C,0,0,0,w,.066,.235,.008);
      for(const s of pair)box(q,color,0,s*.038,0,w+.02,.014,.26,.005);
      box(q,color,-w/2,0,0,.033,.088,.255,.01);
      if(i===2)box(q,B,0,.046,0,.117,.005,.067,.002);
    });
  }
  function cookiePlate(p,x,y,z){
    const g=G(p,x,y,z),r=.242,base=.07*r;
    objectShade(p,x,y,z,.296,.278);
    dessertPlate(g,base,r);
    // Round the baked edges and vary the outline just a little between chips.
    const dough=new T.LatheGeometry([[0,0],[.057,0],[.066,.003],[.07,.009],
      [.07,.021],[.065,.029],[.054,.033],[.029,.036],[0,.037]].map(v=>new T.Vector2(...v)),32);
    const v=dough.attributes.position;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),z=v.getZ(i),a=Math.atan2(x,z);
      const swell=1+.021*sin(6*a)+.017*cos(9*a);
      v.setXYZ(i,x*swell,v.getY(i),z*swell);
    }
    dough.computeVertexNormals();
    function cookie(x,y,z,a,tint){
      const q=G(g,x,base+y,z,a);
      M(q,tint,0,0,0,dough);
      for(const [u,d,size] of [[-.013,.004,.021],[.023,.017,.017],[-.039,-.026,.019],
          [-.032,.036,.016],[.012,-.034,.022],[.05,-.009,.016],[.006,.05,.013]]){
        const h=.035-1.9*(u*u+d*d);
        ball(q,0x522619,u,h,d,size,.013,size*.88).rotation.y=u*46;
      }
      ball(q,0x622818,.02,.016,.065,.019,.014,.011);
    }
    const baked=0xd9893c,butter=0xf0af57;
    for(let i=0;i<5;i++){
      const a=tau*i/5+.11;
      cookie(.124*sin(a),0,.124*cos(a),a*2.7,i%2?baked:butter);
    }
    cookie(-.076,.035,-.008,-.62,baked);
    cookie(.074,.035,-.037,1.23,butter);
  }
  buildFlowerNiches();
  // A cherry coloured, button-tufted settee and turned wooden feet.
  const sofa=wall(180,3.84);feature('sofa',sofa);
  for(const s of pair){
    for(const z of [.019,.787]){
      cyl(sofa,D,s*1.17,.127,z,.073,.233,.055);
      ball(sofa,W,s*1.17,.128,z,.155,.173,.155);
      cyl(sofa,B,s*1.17,.037,z,.061,.039);
    }
  }
  box(sofa,D,0,.213,.406,2.716,.125,.952,.053);
  box(sofa,ruby,0,.351,.408,2.793,.269,1.006,.118);
  box(sofa,R,0,.791,.043,2.64,.935,.363,.17);
  box(sofa,rose,0,.916,.04,1.53,.733,.388,.18);
  // Rounded wings angle in toward the two seats.
  for(const s of pair){
    const side=G(sofa,s*.797,0,.087,-s*.153);
    box(side,rose,0,.82,0,1.015,.79,.369,.175);
    const seat=G(sofa,s*.54,.505,.546);
    seat.rotation.x=-PI/2;
    sewnCushion(seat,0xdb4b41,0,0,0,1.10,.806,.266,0xf89170);
    const arm=G(sofa,1.24*s,.584,.5);
    box(arm,R,0,-.035,0,.342,.397,.858,.141);
    cyl(arm,rose,0,.129,0,.205,.908).rotation.x=PI/2;
    ring(arm,0xf19563,0,.129,.453,.159,.014);
    ball(arm,ruby,0,.129,.457,.088,.088,.032);
    for(let i=0;i<3;i++){
      ball(sofa,ruby,s*(.143+.253*i),1.016,.23,.043,.043,.022);
    }
    const p=G(sofa,s*.844,.864,.461,-s*.32);
    p.rotation.z=-s*.218;p.rotation.x=-.24;
    sewnCushion(p,ivory,0,0,0,.51,.492,.22,0xeac09a);
    tube(p,0xe8af78,Array.from({length:33},(_,i)=>{
      const a=i*PI/16,u=cos(a),v=sin(a),k=.764/(u**6+v**6)**(1/6);
      return [.255*u*k,.246*v*k,.095];
    }),.004);
    const embroidery=G(p,0,0,0);
    embroidery.rotation.z=.10*s;
    sewnBerry(embroidery,0,-.014,.109,.197);
  }
  const lap=G(sofa,-.448,.789,.541,.109);
  lap.rotation.z=.07;lap.rotation.x=-.19;
  sewnCushion(lap,check,0,0,0,.456,.355,.214,ivory);
  // Low, inlaid oval tea table.
  const t=wall(180,2.12);
  for(const sx of pair)for(const sz of pair){
    const x=sx*.447,z=sz*.225;
    rod(t,D,[x,.04,z],[x*.86,.42,z*.8],.046);
    ball(t,W,x,.056,z,.123,.109,.123);
    ball(t,W,x*.92,.321,z*.86,.123,.162,.123);
  }
  cyl(t,D,0,.402,0,.685,.11,.616,48).scale.z=.59;
  cyl(t,honey,0,.48,0,.732,.092,.736,48).scale.z=.594;
  const inlay=ring(t,C,0,.527,0,.64,.009);
  inlay.rotation.x=-PI/2;inlay.scale.y=.588;
  bookStack(t,-.262,.529,0);
  objectShade(t,-.262,.526,0,.268,.197);
  cookiePlate(t,.276,.526,0);
  // Walnut music cabinet, an open slot of LPs, panelled doors and brass pulls.
  const m=wall(135,4.18);
  for(const s of pair)for(const z of [.072,.571])ball(m,D,s*.739,.105,z,.134,.21,.134);
  box(m,D,0,.513,.322,1.71,.737,.599,.05);
  box(m,W,0,.513,.325,1.66,.671,.621,.025);
  box(m,D,0,.529,.637,.715,.575,.019,.008);
  for(const s of pair){
    const x=s*.59;
    box(m,honey,x,.537,.64,.439,.575,.049,.021);
    box(m,W,x,.537,.664,.352,.481,.042,.019);
    button(m,s*.47,.609,.686);
  }
  for(let i=0;i<10;i++){
    const x=-.295+.052*i;
    const color=[ruby,B,0x713d32,green,ivory][i%5];
    box(m,color,x,.484,.658,.048,.456,.098,.006);
    box(m,B,x,.62,.711,.047,.016,.01);
  }
  box(m,R,.238,.479,.665,.058,.45,.099,.006).rotation.z=-.254;
  box(m,W,0,.179,.325,1.829,.117,.702,.044);
  box(m,W,0,.894,.33,1.853,.108,.712,.032);
  box(m,L,0,.952,.33,1.886,.044,.737,.019);
  // The horn is a rolled sheet of brass with a fluted lip and a dark throat.
  const gr=G(m,-.174,.976,.354,.135);
  objectShade(m,-.174,.974,.354,.533,.341);
  objectShade(m,.579,.974,.362,.329,.315);
  box(gr,D,0,.09,0,.76,.171,.534,.046);
  box(gr,honey,0,.107,0,.71,.104,.544,.015);
  box(gr,W,0,.196,0,.776,.063,.55,.021);
  button(gr,0,.111,.278);
  cyl(gr,B,0,.233,0,.24,.031);
  const shellac=new T.MeshStandardMaterial({color:0x302628,roughness:.24,metalness:.21});
  cyl(gr,shellac,0,.259,0,.239,.021);
  for(const r of [.101,.121,.183,.195,.221])
    ring(gr,0x5b4440,0,.269,0,r,.002).rotation.x=PI/2;
  cyl(gr,R,0,.271,0,.066,.009);
  cyl(gr,B,0,.286,0,.015,.029);
  tube(gr,B,[[.304,.189,-.184],[.311,.35,-.197],[.229,.354,-.079],[.156,.28,.031]],.017);
  tube(gr,B,[[-.283,.209,-.185],[-.298,.493,-.216],[-.166,.646,-.18],[-.071,.696,-.083]],.046);
  const horn=G(gr,-.071,.696,-.083,.32);horn.rotation.x=-.455;
  const hgeo=new T.BufferGeometry(),pos=[],idx=[],edge=[];
  for(let i=0;i<=20;i++){
    const v=i/20;
    for(let j=0;j<=80;j++){
      const a=j*tau/80,r=.048+.375*v**2.45*(1+.054*cos(10*a)),k=i*81+j;
      const pt=[r*sin(a),r*cos(a),v*.54+.029*v**4*cos(a*10)];
      pos.push(...pt);
      if(i*j)idx.push(k-82,k-1,k,k,k-81,k-82);
      if(i===20)edge.push(pt);
    }
  }
  hgeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));hgeo.setIndex(idx);hgeo.computeVertexNormals();
  const hornMesh=new T.Mesh(hgeo,new T.MeshStandardMaterial({color:B,side:T.DoubleSide,roughness:.4,metalness:.28}));
  horn.add(hornMesh);tube(horn,0xffce64,edge,.019);
  cyl(horn,dark,0,0,.04,.048,.012).rotation.x=PI/2;
  for(let i=0;i<3;i++){
    const album=G(m,.579,.982+i*.026,.362,.22*i);
    box(album,[green,C,R][i],0,.01,0,.442,.02,.433,.006);
  }
  cyl(m,shellac,.579,1.071,.362,.19,.022);
  cyl(m,B,.579,1.084,.362,.056,.007);
  for(const r of [.071,.123,.141,.167])
    ring(m,0x624846,.579,1.082,.362,r,.0025).rotation.x=PI/2;
  cyl(m,dark,.579,1.088,.362,.01,.003);
  const frame=wall(128,4.322);
  box(frame,D,0,2.269,.064,.847,.905,.121,.038);
  box(frame,B,0,2.269,.127,.756,.807,.032,.014);
  box(frame,C,0,2.269,.145,.678,.733,.013,.006);
  for(const i of [-1,0,1]){
    const x=i*.198,y=2.414-.113*Math.abs(i);
    rod(frame,green,[0,1.985,.16],[x,y,.16],.011);
    flower(frame,x,y,.179,i?.117:.154,i?0xe99152:R);
    ball(frame,leaf,i*.114,2.105,.175,.077,.218,.034).rotation.z=-i*.75;
  }
  // Entry alcove. Little boots wait under a padded bench.
  const e=wall(237,4.16);feature('bench',e);
  box(e,D,0,.038,.339,1.702,.076,.591,.022);
  for(const s of pair)for(const z of [.101,.612])cyl(e,W,s*.816,.047,z,.058,.094,.042,16);
  box(e,D,0,.293,.294,1.793,.467,.572,.032);
  box(e,0x51291b,0,.292,.578,1.696,.334,.022,.01);
  box(e,W,0,.283,.613,.074,.413,.162,.016);
  box(e,W,0,.099,.341,1.858,.101,.736,.029);
  box(e,honey,0,.543,.331,1.901,.103,.701,.028);
  const cushion=box(e,check,0,.653,.325,1.748,.147,.579,.07);
  // Cut each section of checked fabric on the same grain, even on the
  // thin front band where stretching one full tile would turn it into stripes.
  cushion.geometry=cushion.geometry.clone();
  const attr=cushion.geometry.attributes;
  for(let i=0;i<attr.uv.count;i++){
    const pane=Math.floor(i/(attr.uv.count/6));
    const x=attr.position.getX(i),y=attr.position.getY(i),z=attr.position.getZ(i);
    attr.uv.setXY(i,.5+(pane<2?z:x)*.56,.475+(pane>1&&pane<4?z:y)*.56);
  }
  for(const z of [.052,.61])
    rod(e,0xd5775a,[-.842,.652,z],[.842,.652,z],.011);
  for(const s of pair)for(const j of pair){
    const color=s>0?0xa45526:R;
    const shoe=G(e,.43*s+.159*j,.148,.612,-.097*j);
    objectShade(e,.43*s+.159*j,.15,.556,.174,.166);
    box(shoe,dark,0,.029,0,.242,.046,.398,.022);
    ball(shoe,color,0,.087,.019,.249,.143,.399);
    cyl(shoe,color,0,.151,-.073,.102,.126,.119);
    cyl(shoe,dark,0,.217,-.073,.084,.008);
    box(shoe,B,0,.155,.078,.088,.038,.029,.012);
  }
  const hooks=wall(230,4.328);
  box(hooks,W,0,1.979,.113,1.256,.224,.175,.046);
  box(hooks,honey,0,2.131,.165,1.347,.1,.365,.028);
  for(const x of [-.406,0,.406]){
    tube(hooks,B,[[x,1.982,.194],[x,1.896,.306],[x,1.99,.345]],.023);
    ball(hooks,B,x,1.996,.344,.079);
  }
  const hat=G(hooks,-.338,1.953,.407);
  hat.rotation.x=1.288;hat.rotation.y=.268;
  cyl(hat,0xf6c97d,0,0,0,.366,.044,.371,56);
  ring(hat,honey,0,.017,0,.348,.012).rotation.x=PI/2;
  cyl(hat,L,0,.097,0,.178,.184,.209);
  ball(hat,0xf5bd6c,0,.183,0,.358,.094,.358);
  cyl(hat,ruby,0,.068,0,.207,.058,.215);
  // Plaited straw, ribbon and stitched leather.
  for(let i=0;i<6;i++)ring(hat,i%2?honey:0xf1b765,0,.021,0,.226+i*.023,.007).rotation.x=PI/2;
  for(let i=0;i<5;i++)ring(hat,i%2?0xe4a153:0xfcd390,0,.233-.00194*i*i,0,.025+i*.028,.008).rotation.x=PI/2;
  const bow=G(hooks,-.341,1.746,.533);
  for(const s of pair){
    ball(bow,ruby,.074*s,.022,0,.159,.098,.07).rotation.z=s*.33;
    ball(bow,R,.075*s,.017,.029,.126,.021,.017).rotation.z=s*.24;
    box(bow,R,s*.049,-.092,-.006,.059,.219,.027,.011).rotation.z=s*.4;
  }
  ball(bow,rose,0,0,.027,.075,.09,.061);
  tube(hooks,D,[[.139,1.434,.298],[.398,1.977,.329],[.664,1.434,.304]],.025);
  box(hooks,0xba5f2d,.401,1.228,.319,.594,.458,.232,.086);
  box(hooks,W,.401,1.315,.406,.576,.267,.112,.055);
  for(let i=0;i<11;i++)box(hooks,0xfac898,.189+i*.042,1.224,.463,.021,.006,.003);
  box(hooks,D,.401,1.201,.472,.1,.191,.034,.012);
  button(hooks,.401,1.169,.485);
  ring(hooks,B,.401,1.164,.511,.059,.011);
  const mirror=wall(245,4.314);
  ball(mirror,D,0,1.724,.088,.773,1.218,.136);
  const glass=texture(256,384,c=>{
    const g=c.createLinearGradient(0,0,234,336);
    for(const [t,v] of [[0,'#947559'],[.19,'#c18d6c'],[.36,'#dcb394'],[.368,'#fff2d6'],
      [.448,'#ffe7cd'],[.461,'#d8b39b'],[.51,'#e6c6ac'],[.52,'#fff7e6'],[.54,'#fff0d2'],
      [.55,'#e2b59a'],[1,'#b06d50']])g.addColorStop(t,v);
    c.fillStyle=g;c.fillRect(0,0,256,384);
  });
  M(mirror,new T.MeshStandardMaterial({map:glass,roughness:.21}),0,1.724,.166,new T.CircleGeometry(.334,48)).scale.y=1.608;
  ring(mirror,B,0,1.724,.168,.33,.026).scale.y=1.607;
  flower(mirror,0,2.287,.203,.111,honey);
}
