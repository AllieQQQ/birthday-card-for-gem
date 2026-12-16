function buildStudy(){
  const {PI,sin,cos}=Math, sides=[-1,1], chestnut=0x935128, dark=0x54291d, gold=0xe9b356, maple=0xd68b45;
  const linen=0xffefcf, red=0xc33432, cherry=0xd94740, wine=0x91282a, pine=0x4e6547, moss=0x889539;
  const hoop=(p,c,x,y,z,r,t)=>{const h=ring(p,c,x,y,z,r,t);h.rotation.x=PI/2;return h};
  // Very small repeated stitches and foil stamps are batched per piece of furniture.
  function inlays(p,geo,c,coords){
    const mat=new T.MeshStandardMaterial({color:c,roughness:.69});
    const mesh=new T.InstancedMesh(geo,mat,coords.length);
    coords.forEach(([x,y,z,w,h,d],i)=>mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)));
    mesh.receiveShadow=true;p.add(mesh);
  }
  function closedBook(p,x,y,z,a,c,w=.304){
    const q=G(p,x,y,z,a);
    box(q,linen,0,.039,0,w-.018,.052,.201,.007);
    for(const s of sides)box(q,c,0,.039+s*.034,0,w,.014,.221,.004);
    box(q,c,-w*.5+.008,.039,0,.019,.078,.221,.008);
    box(q,B,0,.081,0,w*.452,.005,.08,.002);
  }
  // Three full-height bays continue in two shorter bays below the curved stairs.
  const bindings=[0xb04730,0xae6130,0x77382c,0x96452b,0x855031,0xc3803c,0x744031,0x883827,0x687051,0x47504c,0x9c4c2d,0x642a24,0x487178,0xb59052,0xad554d];
  let seed=719;
  function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
  for(let bay=0;bay<5;bay++){
    const shelf=wall(bay<3?7+(bay+.5)*40/3:47+(bay-2.5)*10.5), foil=[];
    const rows=[5,5,5,4,2][bay],step=(5-rows)*.36;
    if(bay>=3)shelf.scale.x=.786;
    box(shelf,dark,0,1.229-step/2,.069,.992,2.442-step,.075,.012);
    box(shelf,D,0,.079,.219,.95,.138,.349,.015);
    box(shelf,chestnut,0,.368,.219,.912,.494,.321,.008);
    for(const side of sides){
      const post=G(shelf,side*.459,0,.232,-side*.116);
      box(post,D,0,1.256-step/2,0,.054,2.353-step,.369,.009);
      box(post,W,0,1.256-step/2,.187,.052,2.343-step,.03,.009);
      box(shelf,W,side*.211,.367,.389,.409,.454,.041,.016);
      box(shelf,chestnut,side*.211,.367,.412,.342,.392,.018,.009);
      ball(shelf,B,side*.065,.413,.433,.049);
    }
    for(let row=0;row<rows;row++){
      const floor=.662+.36*row;
      box(shelf,W,0,floor-.023,.246,.9,.046,.339,.008);
      box(shelf,maple,0,floor-.013,.414,.903,.012,.012,.004);
      const stacked=(row+bay*2)%4===2, left=(row+bay)%2===0;
      const n=stacked?5:8+Math.floor(random()*3);
      const usable=stacked?.501:.84;
      let cursor=-.42+(stacked&&left?.339:0);
      const weights=Array.from({length:n},()=>.63+random()*.71);
      const sum=weights.reduce((u,v)=>u+v,0);
      const set=Math.floor(random()*bindings.length);
      for(let i=0;i<n;i++){
        const w=usable*weights[i]/sum,h=.214+.089*random(),front=.331+.052*random();
        const x=cursor+w*.5,c=i<3&&row%2===0?bindings[set]:bindings[Math.floor(random()*bindings.length)];
        box(shelf,c,x,floor+h/2,front-.103,w-.004,h,.206,.009);
        if(i%5!==1){
          foil.push([x,floor+h-.037,front+.001,w*.83,.008,.004]);
          foil.push([x,floor+.036,front+.001,w*.83,.007,.004]);
        }
        if((i+row)%3===0)foil.push([x,floor+h-.079,front+.001,w*.54,.037,.004]);
        cursor+=w;
      }
      if(stacked)for(let j=0;j<3;j++)
        closedBook(shelf,left?-.249:.249,floor+.081*j,.251,(j-1)*.063,bindings[(set+j)%bindings.length],.286);
    }
    box(shelf,D,0,2.427-step,.236,.94,.062,.375,.009);
    box(shelf,W,0,2.466-step,.229,.95,.068,.427,.017);
    box(shelf,maple,0,2.468-step,.44,.939,.015,.012,.004);
    inlays(shelf,new T.BoxGeometry(1,1,1),0xe5ad62,foil);
    if(!bay || bay===3){
      const ivy=G(shelf,-.18,2.5-step,.239);
      objectShade(shelf,-.18,2.5-step,.239,.163,.156);
      cyl(ivy,linen,0,.089,0,.126,.179,.087);
      hoop(ivy,B,0,.169,0,.124,.009);
      sewnBerry(ivy,0,.085,.109,.101);
      for(let i=0;i<11;i++){
        const a=i*2.4, h=.251+.039*sin(i*3.4);
        ball(ivy,i%2?pine:moss,sin(a)*.119,h,cos(a)*.119,.107,.183,.06).rotation.z=-sin(a)*1.02;
      }
      for(const s of sides){
        const x=.168*s;
        tube(ivy,pine,[[0,.18,.054],[x,.21,.192],[x,.104,.251],[x*1.23,-.29,.251]],.0065);
        for(let j=0;j<7;j++)ball(ivy,j%3?moss:pine,x*(1+j*.033)+.044*(j%2?1:-1),
          .159-j*.078,.265,.087,.134,.049).rotation.z=j%2?.64:-.64;
      }
    }
  }
  // Writing desk with brass bail pulls and small pigeonholes along the back.
  {
    const d=wall(25,3.815);
    // Keep the writing materials below the runners of the next drawer.
    function stationery(drawer,side,row){
      const tray=G(drawer,0,-.053,.414);
      if(row===2&&side===1){
        for(let i=0;i<5;i++){
          const pen=G(tray,(i-2)*.049,.013,0,(i-2)*.046);
          const c=[wine,pine,maple,0x3a6880,red][i];
          cyl(pen,c,0,0,0,.011,.201,.011,8).rotation.x=PI/2;
          cyl(pen,0xecc18c,0,0,-.116,.011,.032,.002,8).rotation.x=PI/2;
          ball(pen,dark,0,0,-.131,.008);
          cyl(pen,B,0,0,.092,.012,.018).rotation.x=PI/2;
          ball(pen,0xda7970,0,0,.108,.021,.027,.021);
        }
      }else if(row===2){
        for(let i=0;i<4;i++){
          const letter=G(tray,0,.006+.012*i,.002,(i-1.5)*.048);
          box(letter,i%2?linen:C,0,0,0,.236,.012,.161,.003);
          if(i===3){
            for(const s of sides)rod(letter,0xd0a679,[.116*s,.006,-.077],[0,.006,.019],.0024);
            cyl(letter,wine,0,.01,.018,.022,.008);
            hoop(letter,0xcb4337,0,.015,.018,.015,.0028);
          }
        }
      }else if(row===1){
        // A tied stack of correspondence and a spool beside it.
        for(let i=0;i<4;i++)box(tray,i%2?C:linen,-.048,.01+i*.019,0,.182,.019,.218,.004);
        box(tray,R,-.048,.077,0,.021,.005,.218,.002);
        box(tray,R,-.048,.077,0,.182,.005,.021,.002);
        box(tray,R,-.048,.038,.109,.021,.076,.005,.002);
        for(const s of sides)box(tray,R,-.048+.091*s,.038,0,.005,.076,.021,.002);
        const roll=G(tray,.095,0,.037);
        cyl(roll,side<0?pine:red,0,.045,0,.034,.062);
        for(const y of [.008,.079])cyl(roll,maple,0,y,0,.041,.015);
        cyl(roll,dark,0,.087,0,.009,.002);
      }else{
        const book=G(tray,0,0,0,.09*side);
        closedBook(book,0,0,0,0,side<0?wine:pine,.251);
        box(book,linen,0,.084,0,.081,.004,.036,.002);
      }
    }
    for(const side of sides){
      const x=side*.545;
      box(d,dark,x,.376,.071,.414,.65,.04,.009);
      for(const s of sides)box(d,D,x+s*.192,.376,.322,.03,.65,.47,.007);
      for(const y of [.122,.309,.499,.684])box(d,D,x,y,.322,.376,.018,.47,.004);
      box(d,W,x,.074,.314,.438,.087,.552,.017);
      for(let row=0;row<3;row++){
        const drawer=G(d,x,.214+row*.189);
        box(drawer,0xc17d47,0,-.061,.338,.34,.016,.45,.003);
        box(drawer,chestnut,0,-.003,.122,.338,.104,.018,.003);
        for(const s of sides){
          box(drawer,W,s*.161,-.003,.344,.018,.112,.431,.004);
          box(drawer,maple,s*.161,.053,.344,.016,.005,.429,.002);
        }
        box(drawer,chestnut,0,0,.584,.388,.171,.048,.018);
        box(drawer,W,0,0,.607,.335,.126,.024,.01);
        for(const s of sides)ball(drawer,B,s*.055,.019,.629,.031);
        tube(drawer,B,[[-.055,.019,.631],[-.043,-.018,.65],[0,-.029,.654],[.043,-.018,.65],[.055,.019,.631]],.009);
        stationery(drawer,side,row);
        // A shorter stop on the left keeps the outer corner clear of the
        // reading table, even while the two upper drawers are both open.
        const travel=side<0?.224:.329;
        feature('desk-'+(side<0?'L-':'R-')+(row+1),drawer,t=>drawer.position.z=travel*t);
      }
    }
    box(d,D,0,.337,.068,1.21,.46,.057,.016);
    box(d,chestnut,0,.625,.311,.661,.129,.524,.014);
    box(d,W,0,.621,.586,.643,.119,.034,.012);
    ball(d,B,0,.618,.62,.044);
    box(d,D,0,.713,.313,1.646,.068,.651,.022);
    box(d,maple,0,.75,.313,1.677,.058,.677,.019);
    const hutch=G(d,-.256,.779,.027);
    box(hutch,dark,0,.189,.022,.859,.376,.044,.01);
    for(let i=-2;i<=2;i++)box(hutch,W,i*.21,.191,.091,.022,.359,.166,.006);
    for(const y of [.171,.371])box(hutch,W,0,y,.088,.878,.029,.182,.006);
    for(const [i,j] of [[0,0],[1,1],[2,1],[3,0]]){
      const x=(i-1.5)*.21,y=.079+j*.192;
      box(hutch,chestnut,x,y,.14,.175,.143,.059,.009);
      ball(hutch,B,x,y,.178,.035);
    }
    for(let j=0;j<3;j++)box(hutch,C,-.106,.02+j*.029,.105,.146,.026,.162,.004).rotation.y=j*.047;
    const journal=G(d,-.069,.783,.405,-.037);
    objectShade(d,-.069,.779,.405,.36,.214);
    for(const s of sides){
      const leaf=G(journal,0,0,0);
      leaf.rotation.z=s*.114;
      box(leaf,wine,.136*s,.012,0,.275,.021,.292,.007);
      box(leaf,C,.132*s,.035,0,.259,.037,.272,.009);
      const page=new T.PlaneGeometry(.263,.274,16,1);
      const attr=page.attributes.position;
      const height=u=>.055+.024*Math.max(0,sin(u*PI))**.72;
      for(let i=0;i<attr.count;i++){
        const u=attr.getX(i)/.263+.5;
        attr.setXYZ(i,.263*u*s,height(u),-attr.getY(i));
      }
      page.computeVertexNormals();
      M(leaf,new T.MeshStandardMaterial({color:linen,side:T.DoubleSide}),0,0,0,page);
      for(let n=0;n<6;n++)tube(leaf,0xad7855,Array.from({length:6},(_,k)=>{
        const u=.165+k*(n===5?.087:.132);
        return [.263*s*u,height(u)+.001,-.083+n*.031+.002*sin(k*4.1+n)];
      }),.0019);
    }
    tube(journal,red,[[0,.052,.051],[0,.056,.141],[-.011,.034,.182],[-.011,.003,.197]],.007);
    // Brass and apple green banker's lamp.
    const lamp=G(d,.403,.78,.219,-.12);
    objectShade(d,.403,.779,.219,.189,.173);
    cyl(lamp,B,0,.025,0,.092,.046,.121);
    cyl(lamp,gold,0,.061,0,.043,.034,.087);
    cyl(lamp,B,0,.213,0,.016,.28,.019);
    ball(lamp,gold,0,.125,0,.062,.103,.062);
    for(const side of sides){
      tube(lamp,B,[[0,.286,0],[side*.152,.317,0],[side*.152,.398,0]],.012);
      ball(lamp,gold,side*.147,.397,0,.049);
    }
    ball(lamp,glow,0,.369,.032,.189,.094,.097);
    const shade=G(lamp,0,.398,.031);
    shade.rotation.x=-.19;
    const dome=new T.Mesh(new T.SphereGeometry(1,32,16,0,PI*2,0,PI*.5),new T.MeshStandardMaterial({color:0x699445,roughness:.27,side:T.DoubleSide}));
    dome.scale.set(.162,.12,.112);dome.castShadow=dome.receiveShadow=true;shade.add(dome);
    hoop(shade,gold,0,0,0,.161,.008).scale.y=.7;
    rod(lamp,B,[.111,.4,.047],[.111,.249,.047],.003);
    ball(lamp,B,.111,.244,.047,.02);
    bindLamp(lamp,dome);
    const pot=G(d,.646,.779,.399);
    objectShade(d,.646,.779,.399,.111,.097);
    cyl(pot,linen,0,.081,0,.077,.162,.06);
    cyl(pot,dark,0,.163,0,.072,.003);
    hoop(pot,B,0,.164,0,.077,.006);
    sewnBerry(pot,0,.083,.073,.069);
    for(let i=0;i<5;i++){
      const u=(i-2)*.044,h=.31+.04*sin(i*3.7),z=.055*cos(i*3.7);
      rod(pot,[D,B,W,pine,R][i],[0,.067,0],[u,h,z],.009);
      cyl(pot,L,u,h+.013,z,.002,.029,.009);
    }
    const seat=wall(25,3.076);
    feature('deskChair',seat);
    for(const s of sides)for(const k of sides){
      rod(seat,W,[s*.195,.014,k*.176],[s*.15,.415,k*.132],.024);
      ball(seat,D,s*.194,.022,k*.177,.05);
    }
    for(const s of sides){
      rod(seat,W,[s*.17,.183,-.151],[s*.17,.183,.151],.017);
      rod(seat,W,[s*.172,.396,.159],[s*.206,.938,.224],.024);
    }
    rod(seat,W,[-.172,.185,.148],[.172,.185,.148],.017);
    cyl(seat,W,0,.405,0,.242,.068,.213);
    cyl(seat,wine,0,.454,0,.209,.059,.209);
    hoop(seat,0xe5976c,0,.46,0,.208,.007);
    for(const x of [-.104,0,.104])rod(seat,maple,[x,.419,.168],[x,.888,.216],.015);
    box(seat,W,0,.92,.223,.486,.101,.064,.024);
    box(seat,maple,0,.939,.255,.393,.018,.005,.002);
  }
  // A reading nook with a dotted, generously padded armchair and a knit throw.
  {
    const room=wall(-2,2.72), a=G(room,0,0,0,-.059),dots=[];
    feature('armchair',a);
    for(const s of sides)for(const k of sides){
      cyl(a,D,s*.371,.101,k*.297,.054,.184,.038);
      ball(a,W,s*.371,.087,k*.297,.097,.096,.097);
    }
    box(a,wine,0,.22,0,1.021,.197,.839,.089);
    box(a,red,0,.642,-.317,.982,.962,.273,.136);
    box(a,cherry,0,.757,-.254,.843,.742,.261,.124);
    box(a,cherry,0,.388,.111,.747,.223,.673,.109);
    for(let i=-4;i<=4;i++)for(let j=0;j<7;j++){
      const x=i*.077+(j%2)*.034,y=.519+j*.085;
      if(Math.abs(x)<.317)dots.push([x,y,-.119,.018,.018,.006]);
    }
    for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)
      dots.push([.086*i,.5,.061+j*.089,.018,.006,.018]);
    for(const s of sides){
      const g=G(a,.427*s,0,.041);
      box(g,red,0,.435,0,.239,.389,.784,.119);
      const scroll=cyl(g,cherry,0,.597,.051,.131,.715,.131);
      scroll.rotation.x=PI/2;
      ball(g,cherry,0,.597,.406,.26,.26,.108);
      ring(g,0xea7664,0,.597,.446,.087,.009);
      ball(g,red,0,.597,.46,.052);
      for(let j=0;j<6;j++)for(const k of [-1,0,1])dots.push([s*.427+k*.061,k?.714:.731,-.09+j*.082,.017,.006,.017]);
    }
    inlays(a,new T.SphereGeometry(.5,7,5),0xfdd3ae,dots);
    const pillow=G(a,.085,.718,.028,-.08);
    pillow.rotation.x=-.218;pillow.rotation.z=-.104;
    sewnCushion(pillow,linen,0,0,.013,.465,.433,.201,0xf6c685);
    for(const s of sides)for(let i=-3;i<=3;i++){
      ball(pillow,C,i*.058,s*.205,.013,.076,.06,.065);
      ball(pillow,C,s*.219,i*.056,.013,.057,.064,.063);
    }
    sewnBerry(pillow,0,-.014,.114,.221);
    const wool=texture(192,768,c=>{
      c.fillStyle='#e9bf88';c.fillRect(0,0,192,768);
      for(let j=0;j<800;j+=14)for(let i=0;i<192;i+=16)for(const s of sides){
        c.save();c.translate(i+8+s*3,j);c.rotate(s*.43);
        c.fillStyle=j===686||j===714?'#cc5748':'#fff0cd';
        c.beginPath();c.ellipse(0,0,3.9,8.5,0,0,2*PI);c.fill();c.restore();
      }
    });
    const throwGeo=new T.PlaneGeometry(1,1,18,30);
    const {position,uv}=throwGeo.attributes;
    const spine=new T.CatmullRomCurve3([[-.42,.748,-.131],[-.422,.76,.157],[-.426,.757,.413],
      [-.427,.69,.525],[-.427,.591,.565],[-.413,.29,.558]].map(point=>new T.Vector3(...point)));
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i),v=1-uv.getY(i),p=spine.getPointAt(v);
      const rib=.009*cos(8*PI*u+.56*sin(10*v));
      position.setXYZ(i,p.x+(u-.5)*.232,p.y+rib+.019*v**6*cos(u*9),p.z+rib);
    }
    throwGeo.computeVertexNormals();
    M(a,new T.MeshStandardMaterial({map:wool,bumpMap:wool,bumpScale:.002,roughness:1,side:T.DoubleSide}),0,0,0,throwGeo);
    for(let i=0;i<=18;i++){
      const k=position.count-19+i,x=position.getX(k),y=position.getY(k),z=position.getZ(k);
      rod(a,linen,[x,y+.003,z],[x+.007,y-.06+.014*sin(i*2),z+.008],.005);
    }
    const sideTable=G(room,.815,0,.18);
    cyl(sideTable,W,0,.045,0,.145,.075,.19);
    cyl(sideTable,maple,0,.257,0,.046,.399,.063);
    ball(sideTable,W,0,.241,0,.151,.173,.151);
    cyl(sideTable,W,0,.459,0,.138,.091,.055);
    cyl(sideTable,maple,0,.534,0,.251,.066,.23);
    hoop(sideTable,L,0,.546,0,.243,.011);
    objectShade(sideTable,0,.567,0,.227,.179);
    [pine,0xb67042,R].forEach((c,i)=>closedBook(sideTable,0,.568+i*.082,0,[.08,.31,-.034][i],c,.324-.017*i));
    const basket=G(room,.654,0,.659);
    cyl(basket,0xb46a31,0,.134,0,.205,.237,.166);
    for(let i=0;i<8;i++)hoop(basket,i%2?maple:L,0,.032+i*.03,0,.17+.0055*i,.014);
    for(let j=0;j<18;j++){
      const angle=j*PI/9;
      rod(basket,0xcb904e,[.18*sin(angle),.026,.18*cos(angle)],[.211*sin(angle),.244,.211*cos(angle)],.009);
    }
    hoop(basket,maple,0,.261,0,.21,.022);
    for(const [x,z,c,angle] of [[-.087,.055,C,.62],[.083,.049,red,-.59],[0,-.071,0xde8c61,.82]]){
      const yarn=G(basket,x,.279,z);
      yarn.rotation.z=angle;
      ball(yarn,c,0,0,0,.174);
      for(let i=-2;i<=2;i++)hoop(yarn,c,0,i*.023,0,Math.sqrt(.087**2-(i*.023)**2),.006);
    }
    for(const s of sides){
      rod(basket,W,[0,.204,-.076],[s*.145,.54,-.094],.01);
      ball(basket,B,s*.145,.543,-.094,.037);
    }
  }
}
