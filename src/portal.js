// Positive Z faces the cake plate. The slab, its two escutcheons and glass
// travel together. The jamb is hollow all the way through to the kitchen.
function buildPortal(parent) {
  const {PI,sin,cos,sqrt,max}=Math, sides=[-1,1];
  const root=G(parent),frame=G(root),lights=G(root);
  const hinge=G(root,-.591,0,-.101),leaf=G(hinge,.591,0,.101);
  const knob=G(hinge,1.013,.826,.0535);
  const cream=0xffe5bd,sugar=0xfff4d9,toast=0xe2aa6a,walnut=0x67341e;
  const paint=(c,r=.76)=>new T.MeshStandardMaterial({color:c,roughness:r});
  let seed=591;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function extrude(group,m,shape,z,depth,bevel=.005){
    return M(group,m,0,0,z,new T.ExtrudeGeometry(shape,{depth,curveSegments:22,
      bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2}));
  }
  function arch(radius,y=.061){
    const a=new T.Shape();
    a.moveTo(-radius,y);a.lineTo(radius,y);a.lineTo(radius,1.24);
    a.absarc(0,1.24,radius,0,PI,false);a.closePath();return a;
  }
  function surround(r){
    // The square shoulders of the casing overlap the cut edges of the sleeve.
    const a=new T.Shape();
    a.moveTo(-r,-.006);a.lineTo(-.822,-.006);a.lineTo(-.822,1.29);
    a.bezierCurveTo(-.832,1.57,-.774,1.868,-.699,1.939);
    a.bezierCurveTo(-.611,2.025,-.228,2.157,0,2.157);
    a.bezierCurveTo(.228,2.157,.611,2.025,.699,1.939);
    a.bezierCurveTo(.774,1.868,.832,1.57,.822,1.29);
    a.lineTo(.822,-.006);a.lineTo(r,-.006);a.lineTo(r,1.24);
    a.absarc(0,1.24,r,0,PI,false);a.closePath();return a;
  }
  function cord(p,c,r,z,thickness,bottom=.038,close=false){
    for(const s of sides)rod(p,c,[s*r,bottom,z],[s*r,1.24,z],thickness);
    const arc=Array.from({length:23},(_,i)=>[r*cos(i*PI/22),1.24+r*sin(i*PI/22),z]);
    tube(p,c,arc,thickness);
    if(close)rod(p,c,[-r,bottom,z],[r,bottom,z],thickness);
  }
  extrude(frame,cream,surround(.674),-.286,.224,.009);
  extrude(frame,toast,surround(.613),-.063,.098,.006);
  extrude(frame,cream,surround(.61),.03,.119,.009);
  cord(frame,walnut,.604,.029,.019);
  cord(frame,sugar,.634,.144,.026);
  cord(frame,toast,.669,.151,.009);
  cord(frame,sugar,.705,-.285,.023);
  cord(frame,toast,.732,-.285,.007);
  box(frame,0xc88947,0,.011,-.104,1.44,.048,.441,.009);

  // Varnished cherry, with fine open pores and two small knots. The bevel
  // follows a true cut-out in the wood instead of painting a star on top.
  const grain=texture(512,768,(c,w,h)=>{
    const tint=c.createLinearGradient(0,0,0,h);
    tint.addColorStop(0,'#9e2925');tint.addColorStop(.19,'#bd3c32');
    tint.addColorStop(.7,'#af312c');tint.addColorStop(1,'#bd3a2d');
    c.fillStyle=tint;c.fillRect(0,0,w,h);
    for(let i=0;i<2450;i++){
      const x=rand()*w,y=rand()*h-135,len=rand()**3*275+6;
      c.beginPath();
      for(let d=0;d<=len;d+=6){
        const v=y+d;
        const wave=1.6*sin(v*.031+x*.07)+2.8*sin(v*.013+x*.021);
        const knot=(u,a)=>10*Math.tanh((x-u)/7)*Math.exp(-((x-u)**2/850+(v-a)**2/3300));
        c.lineTo(x+wave+knot(67,365)+knot(364,609),v);
      }
      c.strokeStyle=i%3?'#59180d':'#ffca99';c.lineWidth=.25+rand()**3*2.1;c.globalAlpha=.032+rand()*.125;c.stroke();
    }
    const pixels=c.getImageData(0,0,w,h);
    for(let i=0;i<pixels.data.length;i+=4){
      const n=(rand()-.5)*15;
      for(let j=i;j<i+3;j++)pixels.data[j]+=n;
    }
    c.putImageData(pixels,0,0);
  });
  grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.offset.set(.5,0);grain.repeat.set(.8,.54);
  const lacquer=new T.MeshStandardMaterial({map:grain,roughness:.68,bumpMap:grain,bumpScale:.0017});
  function star(r){
    const a=new T.Shape(),pts=Array.from({length:10},(_,i)=>{
      const edge=i%2?.553*r:r;
      return [edge*sin(i*PI/5),1.331+edge*cos(i*PI/5)];
    });
    for(let i=0;i<10;i++){
      const [x,y]=pts[i],p=pts[(i+9)%10],q=pts[(i+1)%10],f=i%2?.061:.112;
      a[i?'lineTo':'moveTo'](x+(p[0]-x)*f,y+(p[1]-y)*f);
      a.quadraticCurveTo(x,y,x+(q[0]-x)*f,y+(q[1]-y)*f);
    }
    a.closePath();return a;
  }
  const slab=arch(.584,.069);slab.holes.push(star(.229));
  extrude(leaf,lacquer,slab,-.073,.051,.006);
  const rim=arch(.583,.069);
  rim.holes.push(arch(.426,.26));
  for(const z of [-.089,-.025])extrude(leaf,lacquer,rim,z,.019,.006);
  for(const [z,sign] of [[0,1],[-.095,-1]]){
    cord(leaf,0x88271e,.42,z-.009*sign,.008,.26,true);
    cord(leaf,0xcc5340,.432,z-.004*sign,.005,.25,true);
  }
  const glazing=new T.MeshBasicMaterial({color:0xffea9d});
  const bead=star(.229);bead.holes.push(star(.208));
  extrude(leaf,0xd38029,bead,-.072,.049,.003);
  extrude(leaf,glazing,star(.215),-.069,.044,.001);

  // A tiny brass reflection map contains the amber floor and two softboxes.
  // Unlike a painted highlight, the glint stays on the lit side as we turn.
  const brassTexture=texture(256,256,c=>{
    const g=c.createLinearGradient(0,0,50,256);
    ['#7e471e','#fff6b9','#f9c564','#ce8a34','#93551b','#562c12','#b57832','#f8dc87'].forEach((s,i)=>g.addColorStop(i/7,s));
    c.fillStyle=g;c.fillRect(0,0,256,256);
    for(const [x,y,r] of [[97,78,72],[218,126,33],[55,129,17]]){
      const a=c.createRadialGradient(x,y,1,x,y,r);
      a.addColorStop(0,'#fffcec');a.addColorStop(.23,'#fff5b9c8');a.addColorStop(1,'#ffdd8800');
      c.fillStyle=a;c.fillRect(0,0,256,256);
    }
  });
  const gold=new T.MeshMatcapMaterial({matcap:brassTexture});
  const oldGold=new T.MeshMatcapMaterial({matcap:brassTexture,color:0xdebc8b});
  for(const loc of [.444,1.17]){
    for(const s of sides){
      const z=s>0?0:-.095;
      box(leaf,oldGold,-.552,loc,z+.011*s,.112,.224,.028,.009);
      for(const h of [-.068,.068]){
        ball(leaf,gold,-.53,loc+h,z+.026*s,.038,.038,.014);
        rod(leaf,walnut,[-.538,loc+h-.004,z+.033*s],[-.522,loc+h+.004,z+.033*s],.0025);
      }
      for(const j of [-1,0,1])cyl(s>0?frame:leaf,j?gold:oldGold,-.591,loc+j*.078,z+.02*s,.027,.076,.027,18);
      if(s<0)box(frame,oldGold,-.636,loc,-.101,.092,.226,.022,.006);
    }
  }
  for(const s of sides){
    const z=s>0?0:-.095,x=.422,y=.826;
    cyl(leaf,oldGold,x,y,z+.009*s,.094,.022).rotation.x=PI/2;
    ring(leaf,gold,x,y,z+.019*s,.085,.008);
    rod(knob,oldGold,[0,0,.06*s],[0,0,.128*s],.037);
    ball(knob,gold,0,0,.169*s,.181,.181,.149);
    // A petal engraved in the spherical grip makes its rotation readable.
    ball(knob,oldGold,0,.048,.233*s,.029,.058,.012).rotation.x=-s*.49;
    ball(knob,cream,0,.058,.227*s,.012);
  }

  // A small parametric patch shared by the piping, cloth and padded mat.
  function patch(nx,ny,point){
    const p=[],uv=[],ix=[];
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const u=i/nx,v=j/ny,k=j*(nx+1)+i;
      p.push(...point(u,v));uv.push(u,v);
      if(i&&j)ix.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(ix);g.computeVertexNormals();return g;
  }
  const shellGeo=patch(11,40,(t,f)=>{
    const a=t*PI,k=f*2*PI;
    const r=.57*sin(a)*(.83+.24*cos(a))*(1+.13*cos(8*k+1.5*t));
    return [sin(k)*r,.5*cos(a),cos(k)*r*.78];
  });
  const icing=new T.MeshStandardMaterial({roughness:.9,map:texture(64,256,(c,w,h)=>{
    // A baked contact tint sits down in each twisted channel.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const t=x/w,dip=(.5-.5*cos(16*PI*(1-y/h)+1.5*t))**3;
      const q=1-.25*dip-.16*t**5;
      c.fillStyle='rgb('+(255*q**.35)+','+(236*q**.8)+','+(198*q)+')';c.fillRect(x,y,1,1);
    }
  })});
  const pearl=paint(0xfff2d7,.32);
  const ribbonTex=texture(128,128,(c,w,h)=>{
    c.fillStyle='#bc282b';c.fillRect(0,0,w,h);
    for(let j=0;j<h;j+=3){
      c.fillStyle='#6018194a';c.fillRect(0,j,w,1);
      c.fillStyle='#f1a7963a';c.fillRect(0,j+1,w,1);
    }
    c.fillStyle='#7e1719';c.fillRect(0,2,w,2);c.fillRect(0,h-4,w,2);
  });
  const ribbon=new T.MeshStandardMaterial({map:ribbonTex,roughness:.81,side:T.DoubleSide});
  function trim(face,isFront){
    const offset=isFront?.079:.025;
    const shell=(x,y,w,h,a,d=0)=>{
      const m=M(face,icing,x,y,.038+d, shellGeo);
      m.rotation.z=a;m.scale.set(w,h,w);return m;
    };
    for(const s of sides){
      const x=.802*s;
      box(face,cream,x,.068,-.004,.246,.162,.152,.012);
      shell(x,.251,.224,.25,.12*s);
      for(let i=0;i<8;i++){
        const flip=i%2?1:-1;
        shell(x+flip*.009,.391+i*.092,.112,.153,s*flip*.39);
      }
      ball(face,pearl,x,1.155,.046,.117);
      shell(x,1.342,.252,.304,-s*.529);
      shell(x*.963,1.553,.151,.194,-s*.364);
      shell(x*.87,1.732,.209,.298,s*.687,.007);
      shell(x*.752,1.872,.134,.167,-s*.509,.028);
      shell(x*.594,1.972,.194,.281,s*.714,.042);
      shell(x*.337,2.069,.21,.293,s*.965,offset);
      // Pearl ropes sag slightly between four larger anchors at the crown.
      for(let i=0;i<=15;i++){
        const t=i/15,a=.202+t*1.115,r=.752-.056*Math.abs(sin(3*PI*t));
        ball(face,pearl,s*r*sin(a),1.24+r*cos(a),.038+.013*(1-t),i%5===0?.063:.044);
      }
      // Folded velvet loops have a convex front and a recessed return.
      const fold=(u,v,back)=>{
          const w=2*v-1,crimp=.019*sin(w*5.7+.9)*(1-.69*u);
          return [s*(.014+.242*u-.019*Math.pow(w,4)*u),
            2.037+.036*u+w*(.037+.06*sin(u*1.85)),
            offset+.109+.041*u+.029*sin(u*PI)+crimp-back*.082*sin(u*1.83)];
      };
      for(const back of [0,1]){
        M(face,back?0x791a1b:ribbon,0,0,0,patch(14,18,(u,v)=>fold(u,v,back)));
      }
      M(face,ribbon,0,0,0,patch(6,18,(a,v)=>{
        const p=fold(1,v,a);p[0]+=s*.011*sin(PI*a);return p;
      }));
      const tail=patch(13,9,(u,v)=>{
        const w=v-.5,t=u*(.214-.034*(1-Math.abs(w*2)));
        return [s*(.017+t+.076*w),2.032-.915*t+.084*w,
          .085+offset+.013*sin(u*5.6+.77)+.011*cos(w*5.3)];
      });
      M(face,ribbon,0,0,0,tail);
    }
    ball(face,cream,0,2.056,.014,.66,.235,.186);
    shell(0,2.134,.271,.239,0,offset);
    shell(0,1.906,.202,.215,0,.04);
    box(face,0xa62225,0,2.043,.138+offset,.115,.138,.108,.035);
  }
  trim(G(frame,0,0,.148),true);
  trim(G(frame,0,0,-.285,PI),false);

  // The semicircle is a shallow bent cushion, including a rolled edge and
  // a continuous plaid across the fold. Its flat side sits on the sill.
  const cotton=texture(512,288,(c,w,h)=>{
    const px=c.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const s=x+.8*sin(y*.15),t=y+.7*cos(x*.08),k=(x+y*w)*4;
      const dye=(sin(s*PI/39)>0?1:0)+(sin(t*PI/39)>0?1:0);
      const color=[[255,238,210],[219,136,116],[182,48,41]][dye];
      const fibre=21*(rand()-.5)+7*sin(x*2.3)+6*sin(y*2.3);
      for(let j=0;j<3;j++)px.data[k+j]=color[j]+fibre;
      px.data[k+3]=255;
    }
    c.putImageData(px,0,0);
  });
  const rugMat=new T.MeshStandardMaterial({map:cotton,roughness:.98,bumpMap:cotton,bumpScale:.001});
  const rug=patch(48,9,(u,v)=>{
    const a=u*PI,d=max(0,(v-.66)/.34),r=d>0?.951+.045*sin(PI*d):.951*v/.66;
    return [r*.67*cos(a),.053-.004*r*r-.038*d*d,.103+r*.68*sin(a)];
  });
  const rugUV=rug.attributes.uv,rugPos=rug.attributes.position;
  for(let i=0;i<rugPos.count;i++)rugUV.setXY(i,rugPos.getX(i)/1.36+.5,(rugPos.getZ(i)-.102)/.765);
  M(frame,rugMat,0,0,0,rug);
  const pad=new T.CylinderGeometry(.642,.633,.03,48,1,false,-PI/2,PI);
  M(frame,0xad3930,0,.002,.103,pad);
  box(frame,0xa1312c,0,.028,.108,1.271,.04,.04,.017);
  tube(frame,0xcf6049,Array.from({length:33},(_,i)=>[.663*cos(i*PI/32),.028,.103+.671*sin(i*PI/32)]),.005);

  // All light cards are depth-tested. None serves as a wall or a click target.
  const glowMap=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#ffffff');g.addColorStop(.31,'#fffdf384');g.addColorStop(.69,'#ffdbbb25');
    g.addColorStop(1,'#ffa43300');c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  function halo(group,w,h,x,y,z,opacity,horizontal=false,map=glowMap){
    const m=new T.MeshBasicMaterial({map,color:0xff9b2c,transparent:true,opacity,
      blending:T.AdditiveBlending,depthWrite:false});
    const o=new T.Mesh(new T.PlaneGeometry(w,h),m);
    o.position.set(x,y,z);if(horizontal)o.rotation.x=-PI/2;
    group.add(o);o.raycast=()=>{};return o;
  }
  const candle=G(lights);
  halo(candle,.99,.99,0,1.331,-.011,.45);
  halo(candle,.99,.99,0,1.331,-.084,.36).rotation.y=PI;
  const seam=box(lights,new T.MeshBasicMaterial({color:0xffc05b,transparent:true,depthWrite:false}),
    0,.054,.018,1.19,.045,.036,.005);
  seam.castShadow=seam.receiveShadow=false;
  const spill=halo(lights,1.91,.53,0,.061,.138,.83,true);
  const glowLine=halo(lights,1.66,.27,0,.074,.055,.72);
  glowLine.material.color.setHex(0xffaf32);
  const ground=halo(lights,2.22,1.75,0,.003,.219,.42,true);
  ground.material.blending=T.NormalBlending;ground.material.color.setHex(0x722512);
  const fanMap=texture(256,256,(c,w,h)=>{
    const px=c.createImageData(w,h);
    const smooth=t=>{t=max(0,Math.min(1,t));return t*t*(3-2*t)};
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=x/w,v=y/h,k=(y*w+x)*4;
      const f=smooth((.233+.24*v-Math.abs(u-.5))/(.045+.206*v))*(1-smooth(v));
      px.data[k]=255;px.data[k+1]=239;px.data[k+2]=199;px.data[k+3]=255*f;
    }
    c.putImageData(px,0,0);
  });
  const beam=halo(lights,2.74,1.95,0,.055,.987,0,true,fanMap);
  function set(open,turn){
    hinge.rotation.y=1.718*open;
    knob.rotation.z=-1.067*turn;
    candle.position.copy(hinge.position);
    candle.rotation.y=hinge.rotation.y;
    candle.translateX(.591);candle.translateZ(.101);
    seam.material.opacity=max(0,1-open*5);
    seam.visible=open<.2;
    spill.material.opacity=.92-.14*open;
    glowLine.material.opacity=1.09*(1-open);
    beam.material.opacity=.84*open;
    beam.scale.x=.19+.81*sqrt(open);
    beam.position.x=.47*(1-open);
  }
  set(0,0);
  return {root,frame,hinge,knob,leaf,lights,set};
}
