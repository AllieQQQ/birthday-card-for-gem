// Hollow felt caves. Each sewing pattern starts on the rim of the arch
// and closes at a single point behind the nest. The lining has its own
// curvature, so looking through the entrance reveals the padded back.
function buildBerryBeds(layout){
  const {sin,cos,atan2,hypot,exp,sqrt,abs,pow,max,min}=Math;
  let seed=98681;
  const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  const pile=texture(512,512,(c,w,h)=>{
    const data=c.createImageData(w,h), pixels=data.data;
    for(let i=0;i<pixels.length;i+=4){
      const k=220+54*(rand()+rand()-1);
      pixels[i]=pixels[i+1]=pixels[i+2]=k;pixels[i+3]=255;
    }
    c.putImageData(data,0,0);
    c.lineWidth=1.15;c.lineCap='round';
    for(let i=0;i<17000;i++){
      const x=rand()*w,y=rand()*h,a=tau*rand(),r=1+rand()*3;
      c.strokeStyle=i%2?'#fefefe58':'#6f4a3629';
      c.beginPath();c.moveTo(x,y);c.lineTo(x+r*cos(a),y+r*sin(a));c.stroke();
    }
  });
  pile.wrapS=pile.wrapT=T.RepeatWrapping;
  const felt=color=>new T.MeshStandardMaterial({color,map:pile,roughness:1,side:T.DoubleSide});
  const berry=felt(0xd63332),bilberry=felt(0x8793c8),wool=felt(0xffefd6),
        lining=felt(0xffdfbc),leaf=felt(0x95a643),bloom=felt(0x495689);
  function panel(g,m,cols,rows,fn,uvScale=1){
    const geom=new T.PlaneGeometry(1,1,cols,rows);
    const {position:p,uv}=geom.attributes,occlusion=new Float32Array(p.count);
    for(let j=0,k=0;j<=rows;j++)for(let i=0;i<=cols;i++,k++){
      const u=i/cols,v=j/rows,[x,y,z,tone=1]=fn(u,v);
      p.setXYZ(k,x,y,z);uv.setXY(k,u*uvScale,v*uvScale);occlusion[k]=tone;
    }
    geom.setAttribute('occlusion',new T.BufferAttribute(occlusion,1));
    geom.computeVertexNormals();
    // Average normals at the seam of the pattern.
    const n=geom.attributes.normal;
    for(let j=0;j<=rows;j++){
      const i=j*(cols+1),q=i+cols;
      const normal=V().fromBufferAttribute(n,i).add(V().fromBufferAttribute(n,q)).normalize();
      n.setXYZ(i,normal.x,normal.y,normal.z);n.setXYZ(q,normal.x,normal.y,normal.z);
    }
    M(g,m,0,0,0,geom);
  }
  const tuft=new T.SphereGeometry(.5,6,4);
  const yAxis=V(0,1,0);
  function dash(g,m,p,dir,w,h){
    const s=M(g,m,...p,tuft);
    s.scale.set(w,h,w);s.quaternion.setFromUnitVectors(yAxis,dir.normalize());
  }
  for(const d of layout.dens){
    const red=d.berry==='strawberry',g=G(topStory,d.x,0,d.z,d.angle*rad);
    const plush=feature(d.berry,g);
    plush.pluck=()=>{plush.age=0};
    plush.age=2;
    plush.bounce=dt=>{
      if(plush.age>=2)return;
      const t=plush.age+=dt,v=t>=2?0:Math.sin(13*t)*Math.exp(-3.6*t);
      g.scale.set(1+.075*v,1-.15*v,1+.055*v);
      g.rotation.z=(red?1:-1)*.082*v;
    };
    objectShade(g,0,.006,0,.433,.418);
    // Plump lobes, flat base, a narrow top, a slightly fuller bottom.
    function shape(x,y,z,shrink=1){
      const a=atan2(x,z),lobe=(1-y*y)*(.006-.023*pow(cos(4*a),8));
      const radius=d.r*(1-.12*y)*(1+lobe)*shrink;
      const h=.229+.364*y*shrink;
      return [x*radius,.008+.5*(h+sqrt(h*h+.00055)),z*radius*.978];
    }
    function shell(u,v,shrink=1){
      const t=tau*u,x=.614*cos(t),s=sin(t);
      const h=.048+(s>0?.616:.75)*s;
      const y=.5*(h-.469+sqrt((h+.469)**2+.0032));
      const a0=Math.asin(hypot(x,y)),a=a0+(pi-a0)*v,b=atan2(y,x);
      const ny=sin(a)*sin(b);
      const p=shape(sin(a)*cos(b),ny,cos(a),shrink);
      // The arch shades the lining. Darken the foot and the seat of the crown.
      p.push(shrink<1?.24+.54*max(0,cos(a))**2:
        .98-.41*exp(-p[1]*14)-.39*exp(-max(0,.603-p[1])*17)-.12*exp(-46*v));
      return p;
    }
    panel(g,red?berry:bilberry,80,35,shell,1.7);
    panel(g,lining,56,21,(u,v)=>shell(u,v,.898),1.2);
    panel(g,wool,80,3,(u,v)=>shell(u,0,.898+.102*v),2);
    const rim=new T.CatmullRomCurve3(Array.from({length:80},(_,i)=>V(...shell(i/80,0,.985))),true);
    M(g,wool,0,0,0,new T.TubeGeometry(rim,112,.0225,9,true));
    // A fleecy turned binding, slightly irregular, interrupted by overcast stitches.
    for(let i=0;i<88;i++){
      const u=i/88,p=rim.getPointAt(u),r=.045+rand()*.007;
      const s=M(g,0xffe5bd,p.x,p.y,p.z+.0017,tuft);
      s.scale.set(r,r*1.03,r);s.rotation.y=rand()*pi;
      if(i%3===0){
        const v=rim.getTangentAt(u);
        dash(g,0xeabd85,[p.x,p.y,p.z+.024],V(v.y,-v.x,0),.0031,.026);
      }
    }
    // Buttoned pillow, with short puckers radiating from each tuft.
    const knots=[[-.099,.104],[.099,.104],[-.099,-.098],[.099,-.098]];
    function cushion(u,r){
      const a=tau*u,x=.293*r*cos(a),z=.288*r*sin(a);
      let y=.133-.037*r**4+.003*sin(27*a)*r**6,tone=.26+.67*max(0,z+.19)*2.27;
      for(const [b,c] of knots){
        const m=hypot(x-b,z-c),f=exp(-620*m*m);
        y-=f*(.027+.004*cos(7*atan2(x-b,z-c)));tone-=f*.32;
      }
      return [x,y,z,min(1,tone-.33*r**6)];
    }
    panel(g,wool,64,24,cushion,.94);
    ball(g,0xf5cf99,0,.062,0,.583,.098,.565);
    for(const [x,z] of knots)ball(g,0xcf863c,x,.108,z,.018,.014,.018);
    function surface(a,h){
      const x=sin(a)*cos(h),y=sin(h),z=cos(a)*cos(h);
      if(z>0 && (y<.048?abs(x)<.703:hypot(x/.707,(y-.048)/.71)<1))return;
      const p=shape(x,y,z),q=shape(sin(a)*cos(h+.06),sin(h+.06),cos(a)*cos(h+.06));
      return [p,V(...q).sub(V(...p))];
    }
    for(let i=0;i<8;i++){
      for(let j=0;j<22;j++){
        const hit=surface(i*pi/4,-.593+.082*j);
        if(hit)dash(g,red?0xf9b985:0xffdf9e,...hit,red?.0036:.0055,.019);
      }
    }
    if(red)for(let row=0;row<6;row++){
      const h=-.465+row*.296;
      for(let i=0;i<16;i++){
        const a=(i+.5)*pi/8+.039*sin(row*1.8+i);
        const hit=surface(a,h+.043*sin(i*2.1+row));
        if(hit)dash(g,0xffdf8c,...hit,.019,.042);
      }
    }
    crown(g,red);
  }


  function crown(g,red){
    // Folded leaves form a low star on the strawberry. The calyx of the
    // blueberry curls up around a recessed centre.
    function petal(a,len,width,rise,m,tint){
      const p=G(g,0,m===bloom?.561:.587,0,a);
      function at(t){return .005+rise*t+.031*sin(pi*t)}
      panel(p,m,12,11,(u,t)=>{
        const s=sin(tau*u),k=cos(tau*u),envelope=.025+pow(sin(t*pi),.68);
        const x=width*envelope*k;
        return [x,at(t)+envelope*(.022*s+.009*abs(k))+.014*t**3,len*t,.73+.25*(s*.5+.5)];
      },.38);
      const rib=Array.from({length:7},(_,i)=>{
        const t=.11+.129*i;
        return [0,at(t)+.023*pow(sin(t*pi),.68)+.014*t**3,len*t];
      });
      tube(p,tint,rib,.0036);
    }
    if(red){
      for(let i=0;i<7;i++)petal(i*tau/7-.26,.217+.014*sin(i*4),.066,-.111+.016*cos(i*3),leaf,0x768230);
      tube(g,0x62722b,[[0,.586,0],[0,.645,0],[.019,.673,-.033]],.016);
      ball(g,0x768231,.02,.672,-.032,.032,.019,.034);
    }else{
      petal(1.21,.2,.069,.04,leaf,0x698035);
      ball(g,0x353d71,0,.579,0,.195,.061,.195);
      for(let i=0;i<6;i++)petal(i*tau/6+.19,.15,.058,.080+.026*cos(i*3),bloom,0x404779);
      ball(g,0x38416d,0,.616,0,.133,.061,.132);
    }
    const flower=red?G(g,.069,.605,.116):G(g,.111,.564,.119);
    flower.rotation.x=red?.56:.73;
    flower.rotation.z=-.32;
    for(let i=0;i<5;i++){
      const m=G(flower,0,0,0,i*tau/5);
      ball(m,0xfff5d9,0,.002,.046,.044,.035,.073).rotation.x=-.23;
    }
    ball(flower,0xffb623,0,.018,0,.059,.045,.059);
    for(let i=0;i<6;i++)ball(flower,0xffdf70,.015*sin(i*pi/3),.036,.015*cos(i*pi/3),.007);
  }
}
