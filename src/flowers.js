// Each bay is cut directly into the paper cylinder, with a round-over,
// a return and a closed curved back. Arc lengths grow towards viewer right.
const bays=[
  {x:-1.396,r:.621,spring:1.949},
  {x:0,r:.75,spring:2.036},
  {x:1.396,r:.621,spring:1.949}
];
const ledgeY=1.464;
function parlorPlaster(parent,paper,wallRadius,start,end,height){
  const {sin,cos,abs,min,max,ceil}=Math;
  const R=wallRadius,base=ledgeY-.05,depth=.165,vs=[],uv=[],ix=[],occlusion=[];
  const first=(pi*1.5-end)*R,last=(pi*1.5-start)*R;
  function ease(v){v=min(1,max(0,v));return v*v*(3-2*v)}
  function vertex(u,y,d=0){
    const a=u/R;
    // Give the recesses extra wall thickness without changing the cake.
    const inner=.151*ease((2.657-abs(u))/.622)*ease((y-.32)/.95)*ease((height-.006-y)/.323);
    const r=R+d-inner;
    vs.push(-r*sin(a),y,r*cos(a));
    // Bake the soft shade of the shelf and the plants into the recessed paper.
    // Sampling this once at construction keeps it out of the real-time shader.
    let shade=0;
    if(d>0){
      const bay=bays.find(b=>abs(u-b.x)<=b.r+.001),x=u-bay.x,h=y-ledgeY;
      const reach=bay.x===0?1.02:.79;
      const penumbra=(s,t)=>Math.exp(-s*s-t*t);
      const foliage=penumbra(x/.425,(h-reach*.65)/.311);
      const pot=penumbra((x+.02)/.27,(h-.132)/.23);
      const distance=bay.r-Math.hypot(x,max(0,y-bay.spring));
      shade=(d/depth)*(.061+.25*foliage+.32*pot+.14*Math.exp(-10*max(0,h))+.18*Math.exp(-14*max(0,distance-.09)));
    }
    occlusion.push(1-shade);
    uv.push((last-u)/1.19,(y+.005)/(height+.005));
  }
  function grid(n,m,fn){
    const start=vs.length/3;
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
      fn(i/n,j/m,i,j);
      if(i&&j){
        const k=start+j*(n+1)+i;
        ix.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
      }
    }
  }
  // Match the edge vertices of the upper plaster, coving and back.
  // Join the arch and pier tops at a common horizontal band. The paper
  // rolls back to the cylinder at the cornice on exactly the same rows.
  const border=height-.323;
  const crown=(width,arc)=>grid(width,7,(u,v)=>vertex(arc(u),border+v*(height-border)));
  const outside=(l,r)=>{
    const far=r< -2.6||l>2.6;
    const width=ceil((r-l)/(far?.123:.046));
    grid(width,far?1:10,(u,v)=>vertex(l+(r-l)*u,-.005+v*(base+.005)));
    grid(width,far?1:4,(u,v)=>vertex(l+(r-l)*u,base+v*(border-base)));
    if(far)grid(width,1,(u,v)=>vertex(l+(r-l)*u,border+v*(height-border)));
    else crown(width,u=>l+(r-l)*u);
  };
  outside(first,-2.68);outside(-2.68,bays[0].x-bays[0].r);
  outside(bays[2].x+bays[2].r,2.68);outside(2.68,last);
  for(const [k,b] of bays.entries()){
    const {x,r,spring}=b;
    if(k)outside(bays[k-1].x+bays[k-1].r,x-r);
    const n=40;
    grid(n,10,(u,v)=>vertex(x-r*cos(pi*u),-.005+v*(base+.005)));
    grid(n,4,(u,v)=>{
      const y=spring+r*sin(pi*u);
      vertex(x-r*cos(pi*u),y+v*(border-y));
    });
    crown(n,u=>x-r*cos(pi*u));
    // Nested outlines form a soft continuous quarter-round edge inside the plaster.
    const profile=[];
    for(let j=0;j<=6;j++){
      const a=pi*j/12;profile.push([r-.058*sin(a),.058*(1-cos(a))]);
    }
    for(let j=0;j<=5;j++){
      const a=pi*j/10;profile.push([r-.058-.051*(1-cos(a)),depth-.051+.051*sin(a)]);
    }
    grid(n+2,profile.length-1,(u,v,i,j)=>{
      const [rad,d]=profile[j],a=pi*max(0,min(1,(i-1)/n));
      vertex(x-rad*cos(a),i===0||i===n+2?base:spring+rad*sin(a),d);
    });
    const back=profile.at(-1)[0];
    grid(n,15,(u,v)=>vertex(x-back*cos(pi*u),base+(spring-base+back*sin(pi*u))*v,depth));
    grid(n,1,(u,v)=>vertex(x-r*cos(pi*u),base+.002,v*depth));
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setAttribute('occlusion',new T.Float32BufferAttribute(occlusion,1));
  geo.setIndex(ix);geo.computeVertexNormals();
  M(parent,paper,0,0,0,geo);
}

function buildFlowerNiches(){
  for(const b of bays){
    const w=wall(180+b.x/4.358/rad,4.359),span=b.r*2+.024;
    const board=box(w,0xca8447,0,ledgeY-.064,.246,span,.128,.54,.048);
    board.geometry=board.geometry.clone();
    const points=board.geometry.attributes.position;
    for(let i=0;i<points.count;i++){
      const x=points.getX(i),a=x/4.358;
      const r=4.359-.246-points.getZ(i);
      points.setXYZ(i,r*Math.sin(a),points.getY(i),4.359-.246-r*Math.cos(a));
    }
    board.geometry.computeVertexNormals();
    arrangeFlowers(w,b);
  }
}

// All coordinates inside a bay are local to its tangent. Z points into the room.
// The pots sit on the shelf, while the runners bend over the front bullnose.
function arrangeFlowers(w,b){
  const p=G(w,0,ledgeY),{cos,sin,sqrt,hypot}=Math;
  const stem=0x69763a,greens=[0x647835,0x899443,0x718037,0x566831,0x839447];
  const glaze=color=>{
    const m=mat(color).clone();m.userData.glaze=true;return m;
  };
  function turned(base,c,profile,n=32){
    return M(base,c,0,0,0,new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),n));
  }
  function pot(x,z,color,profile,r){
    objectShade(p,x,0,z,r*1.29,r*.99);
    const parent=G(p,x,0,z);
    turned(parent,color,profile);
    return parent;
  }
  // Small folded blades share two-sided materials. Wider leaves have scalloped
  // margins, fine raised ribs and a curl towards the tip.
  const paints=new Map();
  function blade(base,a,end,width,color,style='leaf',roll=0){
    const axis=V(...end).sub(V(...a)),len=axis.length();
    axis.normalize();
    const lateral=V(axis.y,-axis.x,0).normalize().applyAxisAngle(axis,roll);
    const face=lateral.clone().cross(axis),big=style==='berry',petal=style==='petal';
    const rows=big?16:petal?7:5,cols=big?4:2;
    const mesh=new T.PlaneGeometry(1,1,cols,rows),attr=mesh.attributes;
    const loc=(u,t)=>{
      const rim=big?(.944+.056*cos((t*16+1)*pi)):1;
      const half=width*.5*sin(pi*t)**(petal?.46:.64)*(.77+t*.46)*rim;
      const h=petal?-.093*sin(pi*t)+u*u*.035:sin(pi*t)*(.12-.106*Math.abs(u))-.09*t**4;
      return axis.clone().multiplyScalar(len*t).addScaledVector(lateral,half*u).addScaledVector(face,h*len);
    };
    for(let j=0;j<attr.uv.count;j++){
      const v=loc(2*attr.uv.getX(j)-1,attr.uv.getY(j));
      attr.position.setXYZ(j,v.x,v.y,v.z);
    }
    mesh.computeVertexNormals();
    if(!paints.has(color)){
      const m=mat(color).clone();m.side=T.DoubleSide;paints.set(color,m);
    }
    const result=M(base,paints.get(color),...a,mesh);
    if(big){
      const rib=(u,t)=>loc(u,t).addScaledVector(face,.001).toArray();
      tube(result,0xb1ae57,[rib(0,.01),rib(0,.32),rib(0,.62),rib(0,.93)],.0025);
      for(const s of [-1,1])for(const t of [.24,.46,.64]){
        const v=V(...rib(0,t)),d=V(...rib(s*.82,t+.14)).sub(v);
        const line=M(result,0xa1a14c,...v.toArray(),geom('little-vein',()=>new T.CylinderGeometry(.0007,.0019,1,4,1,true)));
        line.scale.y=d.length();line.position.addScaledVector(d,.5);
        line.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());
      }
    }
  }
  function daisy(x,y,z,r,hue,angle,petals){
    const d=G(p,x,y,z,angle);
    d.rotation.x=-.24;d.rotation.z=1.8*y;
    const double=petals>12;
    for(let tier=0;tier<=(double?1:0);tier++){
      for(let i=0;i<petals;i++){
        const a=(i+.5*tier)*tau/petals,reach=r*(1+.061*sin(i*42))*(1-.24*tier);
        blade(d,[0,0,r*.095*tier],[reach*cos(a),reach*sin(a),r*(.09+.28*tier+.12*sin(i*7))],
          r*4.8/petals,i%3?hue:double?0xff9180:0xffe3b5,'petal',.09*cos(i));
      }
    }
    ball(d,0xe09827,0,0,.12*r,r*.69,r*.69,r*.42);
    for(let j=0;j<13;j++){
      const a=j*2.4,b=sqrt(j)*r*.076;
      ball(d,j%3?0xfacd58:0xffdc74,b*sin(a),b*cos(a),r*(.318-.007*j),r*.107);
    }
  }
  function berry(x,y,z,r,tilt){
    tube(p,stem,[[.01,.32,.28],[x*.84,y+r*1.85,z-.06],[x,y+r*.74,z]],.006);
    const g=G(p,x,y,z);g.rotation.z=tilt;g.scale.setScalar(r);
    turned(g,0xd53126,[[0,-1.22],[.26,-1.13],[.64,-.71],[.94,-.11],[.98,.21],[.84,.56],[.52,.78],[0,.83]],16);
    for(const [k,h,r,n] of [[0,-.77,.595,7],[1,-.42,.79,9],[2,-.07,.952,11],[3,.3,.955,10],[4,.57,.815,9]]){
      for(let j=0;j<n;j++){
        const a=(j+k*.5)*tau/n;
        if(cos(a)<-.65)continue;
        const seed=ball(g,0xffcd78,r*sin(a),h,r*cos(a),.105,.196,.12);
        seed.rotation.set(0,a,.11*sin(a));
      }
    }
    for(let i=0;i<6;i++){
      const f=G(g,0,.76,0,i*tau/6);
      // Bend each sepal over the shoulder of the fruit.
      const sepal=G(f);sepal.rotation.x=pi/2;
      blade(sepal,[0,0,0],[.02,.985,.335],.575,greens[i%4],'leaf',.17);
    }
  }
  function sprig(points,length,n,palette){
    const line=new T.CatmullRomCurve3(points.map(q=>V(...q)));
    tube(p,0x748041,points,.005);
    for(let i=1;i<=n;i++){
      const t=i/(n+1),v=line.getPoint(t),d=line.getTangent(t);
      const offset=V(d.y,-d.x,0).normalize(),len=length*(1-.2*t);
      for(const f of [-1,1]){
        const tip=v.clone().addScaledVector(d,len*.59).addScaledVector(offset,len*f*.76);
        tip.z+=.022*cos(i*7);
        blade(p,v.toArray(),tip.toArray(),len*.63,palette[(i+(f+1))%palette.length],'leaf',sin(i+f)*.56);
      }
    }
    const a=line.getPoint(.96);
    blade(p,a.toArray(),a.clone().addScaledVector(line.getTangent(1),length*.79).toArray(),length*.52,palette[1]);
  }
  if(b.x<0){
    const clay=pot(.027,.26,0xb76039,[[0,0],[.127,0],[.15,.012],[.153,.03],[.175,.058],
      [.196,.119],[.207,.179],[.215,.261],[.227,.282],[.226,.308],[.208,.319],[.187,.308],[.179,.25],[0,.24]],.203);
    for(let i=0;i<22;i++){
      const handle=G(clay,0,0,0,i*tau/22);
      tube(handle,0xc87140,[[0,.038,.153],[0,.105,.193],[0,.185,.207],[0,.274,.214]],.008);
    }
    ring(clay,0xdb8550,0,.297,0,.22,.013).rotation.x=pi/2;
    cyl(clay,0x5c301c,0,.286,0,.191,.017);
    function trefoil(x,y,z,size,alpha,k,drop=0){
      for(let i=-1;i<=1;i++){
        const a=alpha+.997*i,l=size*(1-.17*Math.abs(i));
        blade(p,[x,y,z],[x+l*sin(a),y+l*cos(a),z+l*(.12+.26*sin(k+i)+drop)],l*.696,greens[(k+i+5)%5],'berry',i*.33);
      }
    }
    const crown=[[-.225,.49,.276,.197,-.33],[-.075,.633,.218,.218,-.22],[.112,.617,.218,.183,.5],[.256,.51,.307,.221,1.128],
      [-.116,.448,.422,.196,-1.69],[.02,.492,.463,.21,-.18],[.173,.441,.431,.179,1.098],[-.27,.404,.343,.158,-1.57]];
    for(const [i,[x,y,z,l,a]] of crown.entries()){
      tube(p,stem,[[.018,.274,.27],[x*.4,.396,z*.8+.065],[x,y,z]],.009);
      trefoil(x,y,z,l,a,i);
    }
    tube(p,0x657732,[[-.03,.28,.26],[-.24,.352,.35],[-.472,.241,.415],[-.59,.083,.55],
      [-.675,.003,.591],[-.7,-.206,.555],[-.601,-.382,.501]],.01);
    trefoil(-.434,.28,.417,.169,-1.33,5);
    trefoil(-.58,.104,.532,.169,-1.44,4);
    trefoil(-.698,-.069,.577,.149,-2.64,1);
    trefoil(-.615,-.336,.519,.142,3.1,2);
    berry(.096,.327,.546,.093,.2);
    berry(.353,.217,.425,.072,-.21);
    for(const [x,y,z,a] of [[-.158,.568,.504,-.33],[.213,.656,.372,.33]]){
      tube(p,stem,[[.028,.296,.27],[x*.6,y-.11,z-.08],[x,y,z]],.007);
      daisy(x,y,z,.089,0xfff8dc,a,6);
    }
  }else if(b.x===0){
    const milk=glaze(0xffedcf);
    const urn=pot(-.082,.265,milk,[[0,0],[.128,0],[.146,.012],[.146,.03],[.169,.053],[.204,.11],[.22,.182],
      [.212,.237],[.188,.284],[.154,.329],[.14,.359],[.142,.392],[.157,.428],[.176,.445],[.155,.455],[.126,.412],[.118,.373],[0,.319]],.196);
    ring(urn,0xbd3932,0,.445,0,.17,.014).rotation.x=pi/2;
    ring(urn,0xe4bf8d,0,.416,0,.156,.005).rotation.x=pi/2;
    for(const s of [-1,1]){
      tube(urn,milk,[[s*.145,.396,0],[s*.223,.427,0],[s*.286,.398,0],[s*.292,.333,0],[s*.229,.232,0],[s*.194,.181,0]],.022);
    }
    const sage=[0x596330,0x687e43,0x83914f,0x4c693b];
    for(const [x,y,z,k] of [[-.43,.713,.276,5],[-.309,.906,.201,5],[-.162,.946,.209,5],[.134,1.038,.212,6],[.39,.836,.25,7],[.35,.642,.317,5]]){
      sprig([[-.078,.359,.257],[x*.54-.047,.553,z],[x,y,z]],.095,k,sage);
    }
    for(let i=0;i<12;i++){
      const a=i*tau/12;
      blade(p,[-.088,.365,.274],[-.073+.294*cos(a),.67+.119*sin(3*a),.32+.148*sin(a)],.097,greens[i%5],'leaf',cos(a));
    }
    const flowers=[[-.117,.903,.32,.153,0xfff4d5,-.12,12],[-.309,.772,.364,.095,0xfff8e6,-.39,10],
      [.134,.734,.408,.159,0xe65a57,.18,17],[-.103,.709,.462,.165,0xfff4d7,.014,12],[-.225,.557,.412,.098,0xffedd6,-.22,10]];
    for(const [x,y,z,r,hue,a,n] of flowers){
      tube(p,stem,[[-.08,.368,.265],[x*.51-.047,y*.61+.121,.3],[x,y,z]],.008);
      daisy(x,y,z,r,hue,a,n);
    }
    for(const [x,y,z] of [[-.473,.604,.23],[.275,.971,.24],[.421,.766,.321],[-.386,.84,.219]]){
      tube(p,0x798146,[[-.08,.38,.24],[x*.77,y-.16,z],[x,y,z]],.005);
      for(let k=0;k<5;k++){
        const a=k*tau/5;
        ball(p,k===2?0xf9ceb0:0xffe5b8,x+.029*sin(a),y+.034*cos(a),z+.019*cos(3*a),.039,.05,.038);
      }
    }
    const bud=pot(.369,.309,glaze(0xd7973d),[[0,0],[.074,0],[.102,.019],[.114,.065],[.108,.122],
      [.088,.153],[.055,.174],[.049,.202],[.06,.215],[.06,.23],[.038,.23],[.03,.192],[0,.17]],.113);
    ring(bud,0xf2b555,0,.22,0,.056,.007).rotation.x=pi/2;
    sprig([[.366,.162,.307],[.367,.304,.312],[.452,.448,.323],[.536,.483,.33]],.088,4,sage);
  }else{
    const ceramic=pot(-.02,.265,glaze(0x829459),[[0,0],[.132,0],[.153,.012],[.15,.033],[.188,.05],
      [.219,.104],[.232,.17],[.225,.226],[.205,.26],[.187,.275],[.186,.288],[.209,.303],
      [.212,.319],[.201,.329],[.178,.326],[.167,.307],[.155,.225],[0,.226]],.213);
    ring(ceramic,0xb3af78,0,.321,0,.199,.011).rotation.x=pi/2;
    ring(ceramic,0x62794f,0,.043,0,.17,.007).rotation.x=pi/2;
    cyl(ceramic,0x57311d,0,.299,0,.166,.018);
    const palette=[0x4d722d,0x698d32,0x748d35,0x52632a,0x819b47];
    // Pinnae follow the tangent of each arch, including the long hanging frond.
    function fern(points,n,len,phase){
      const curve=new T.CatmullRomCurve3(points.map(q=>V(...q)));
      tube(p,0x6c8132,points,.006);
      for(let i=1;i<=n;i++){
        const t=i/(n+1),d=curve.getTangent(t),v=curve.getPoint(t);
        const axis=V(d.y,-d.x,0).normalize().applyAxisAngle(d,.43*sin(phase+t*3));
        for(const s of [-1,1]){
          const tip=v.clone().addScaledVector(axis,s*len*(.82+.23*sin(pi*t)-.46*t**3))
            .addScaledVector(d,len*(.45+.15*t));
          tip.z+=.02*sin(s*i+phase);
          blade(p,v.toArray(),tip.toArray(),len*(.392-.086*t),palette[(i+phase)%5],'leaf',sin(i+phase)*.36);
        }
      }
      const tip=curve.getPoint(.97);
      blade(p,tip.toArray(),tip.clone().addScaledVector(curve.getTangent(1),len*.68).toArray(),len*.32,palette[1]);
    }
    const fronds=[[-.293,.804,.197,-.12,.644],[-.052,.779,.196,.015,.637],[.165,.881,.202,.021,.697],
      [.314,.746,.219,.115,.64],[.466,.512,.276,.246,.622],[-.452,.522,.258,-.233,.636],
      [-.46,.31,.405,-.28,.533],[.369,.363,.42,.184,.56],[-.172,.643,.398,-.052,.51],
      [-.233,.232,.459,-.199,.452],[.074,.49,.52,-.012,.48],[.243,.599,.413,.053,.512]];
    for(const [i,[x,y,z,u,h]] of fronds.entries()){
      fern([[-.025,.284,.28],[u*.46,.429,.278+.39*(z-.28)],[u,h,z],[x,y,z]],i<7?9:7,i<7?.105:.089,i);
    }
    fern([[0,.31,.301],[.265,.543,.363],[.481,.412,.435],[.548,.175,.566],[.614,-.028,.602],[.585,-.277,.531]],21,.093,3);
  }
}
