// One passenger. Dimensions below are millimetres, with the cushion's
// walking surface at y=0 and a clear opening of 536 x 390 inside the lip.
function makeBambooCradle(T){
  const root=new T.Group(),{sin,cos,PI,min,max,pow}=Math,tau=2*PI;
  root.name='Bamboo stair basket';
  let seed=1253;
  const sample=()=>(seed=seed*16807%2147483647)/2147483647;
  // Small seamless material samples. Warp, weft and the binding have
  // independent grain directions, fixed to each piece as the seat moves.
  function swatch(n,ink){
    const data=new Uint8ClampedArray(n*n*4);
    for(let i=0,j=0;i<n*n;i++){
      const rgb=ink(i%n,i/n|0);
      for(let k=0;k<3;k++)data[j++]=rgb[k];
      data[j++]=255;
    }
    const tex=new T.DataTexture(new Uint8Array(data.buffer),n,n);
    tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=true;
    tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;tex.needsUpdate=true;
    return tex;
  }
  const split=swatch(128,(x,y)=>{
    const a=tau*x/128,b=tau*y/128;
    const u=y+.48*sin(a+2*b)+.33*cos(2*a+b);
    const f=5*sin(u*PI/2)+4*sin(u*PI/4+.4*sin(a))+3*sin(5*b+cos(a))
      -20*pow(.5+.5*cos(u*PI/8),8)+13*(sample()-.5);
    return [247+f,244+1.5*f,242+1.9*f];
  });
  const plaid=swatch(128,(x,y)=>{
    const band=(p,q)=>(p+.6*sin(q*PI/32)+128)%64<32;
    const col=[[255,246,218],[228,117,104],[177,34,32]][+band(x,y)+band(y,x)];
    const d=36*(sample()-.5)+((x+y)%2?4:-6)+(x%4===1||y%4===1?15:-4);
    return col.map(c=>c+d);
  });
  const fleece=swatch(128,(x,y)=>{
    const a=tau*x/128,b=tau*y/128;
    const puff=sin(9*a+1.7*cos(7*b))*cos(10*b+1.3*sin(6*a));
    const d=34*(sample()-.5)+15*puff+6*sin(21*a-11*b);
    return [253+d,228+d,188+d];
  });
  // A single indexed surface per material, including all the narrow reeds.
  const pts=[],rgb=[],uv=[],tri=[],inks=new Map();
  function node(x,y,z,tint,shade,u=0,v=0){
    if(!inks.has(tint))inks.set(tint,new T.Color(tint));
    const c=inks.get(tint);
    pts.push(x*.001,y*.001,z*.001);uv.push(u,v);
    rgb.push(c.r*shade,c.g*shade,c.b*shade);
  }
  function patch(nx,ny,draw){
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const k=pts.length/3;
      draw(i,j);
      if(i&&j)tri.push(k-nx-2,k-nx-1,k-1,k-1,k-nx-1,k);
    }
  }
  function join(name,map,finish={}){
    const geo=new T.BufferGeometry();
    for(const [id,arr,n] of [['position',pts,3],['color',rgb,3],['uv',uv,2]])
      geo.setAttribute(id,new T.Float32BufferAttribute(arr,n));
    geo.setIndex(tri.slice());geo.computeVertexNormals();
    const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,map,...finish});
    const mesh=new T.Mesh(geo,mat);mesh.name=name;mesh.raycast=()=>{};
    root.add(mesh);
    pts.length=rgb.length=uv.length=tri.length=0;
  }
  // Equal-length intervals on the ellipse keep the reeds evenly spaced
  // even where the weave curves tightly round the ends of the seat.
  function oval(t,y,r,c,d,u,v){
    const a=tau*t+.076*sin(2*tau*t);
    node(r*sin(a),y,(r-74)*cos(a),c,d,u,v);
  }
  function profile(rows,c,repeat,step){
    patch(96,rows.length-1,(i,j)=>{
      const [y,r,d,v]=rows[j];
      oval(i/96,y,r,c,d,i/96*repeat,v*step);
    });
  }
  // The dark backing closes just the tiny spaces at four-way crossings.
  profile([[-71,0,.75,0],[-71,247,.91,214],[-70,260,.84,228],[-67,268,.92,236],
    [-59,270,.99,244],[-55,269,.71,247],[-54,260,.32,257],
    [61,276,.36,372],[77,281,.42,386],[79,269,.38,398]],0xcd8040,9,.011);
  const rows=5,stakes=36,dy=24;
  // Bevels turn each narrow strip into a shallow arch, with the edges
  // dropping back into contact shadow. The two waves have opposite phase.
  const edge=[[-.5,-3.7,.51],[-.43,-.8,.89],[0,0,1],[.43,-.8,1.05],[.5,-3.7,.58]];
  const rAt=h=>267+3.25*h+.85*sin(PI*h/rows);
  for(let j=0;j<rows;j++){
    const honey=[0xf0a85c,0xfbb863,0xf5ae5d,0xf7b564,0xf4aa54][j];
    patch(stakes*5,4,(i,k)=>{
      const [dy0,dr,light]=edge[k],t=i/(stakes*5);
      const h=j+.5+.968*dy0+.032*sin(t*tau*6+3*j);
      const arc=cos(PI*(i/5+j));
      const shade=light*(.82+.18*arc)*(j===4?.81:1);
      oval(t,-55+dy*h,rAt(h)+dr+4.8*arc,honey,shade,t*10,j*.24+dy0*.35);
    });
  }
  for(let j=0;j<stakes;j++){
    const shade=.86+.19*sample();
    patch(4,rows*4,(i,k)=>{
      const [side,dr,light]=edge[i],t=(j+.59*side)/stakes,h=k/4;
      const arc=-cos(PI*(j+h-.5));
      oval(t,-55+dy*h,rAt(h)+dr+4.6*arc,0xec9f4e,
        shade*light*(.75+.24*arc),h*.17,side*.43+j*.61);
    });
  }
  // Wind a flat bamboo binding round the top hoop. Its oblique seams
  // continue underneath the roll, with a thin shadow under every overlap.
  const wind=66;
  patch(wind*4,10,(i,j)=>{
    const angle=tau*j/10,t=(i/4+j/10)/wind;
    const r=[13.4,15,15,14.9][i%4],shade=[.55,1.04,1,.92][i%4];
    oval(t,73+r*sin(angle),283+r*cos(angle)*(cos(angle)<0?.81:1),0xffbd65,
      shade*(.92+.1*sin(angle)+.045*cos(16*tau*t)),j*.1,i/4*.25);
  });
  join('Interlaced split bamboo',split);
  profile([[77,288,.74,0],[87,289,.95,10],[98,286,1,22],[103,281,1,29],
    [104,277,1,34],[101,272,1,40],[95,269,.97,47],[86,269,.94,56],
    [58,270,.88,84],[15,265,.74,127],[-10,263,.51,152]],0xffffff,23,1/66);
  join('Gingham lining',plaid);
  // Subtle puckering and a softly raised border around a flat sitting area.
  const quilt=[[264,-8,.52],[267,8,.72],[260,17,.92],[241,19,1.05],
    [222,12,1],[188,4,.99],[149,0,.96],[93,0,.93],[0,0,.87]];
  patch(96,quilt.length-1,(i,j)=>{
    const [r,h,shade]=quilt[j],theta=tau*i/96;
    const x=r*sin(theta),z=r*(195/268)*cos(theta);
    const tuft=.7*sin(theta*19)+.48*cos(theta*23+j*.3)+.32*sin(theta*31);
    node(x,h+(j<6?2.5*tuft:0),z,0xffffff,shade*(1+tuft*.055*r/268),x/126,z/126);
  });
  join('Cream cushion',fleece);
  // Five raised points with a fold from the centre to each point.
  function star(yaw,radius,size){
    function tip(k,scale,z,shade){
      const r=(k%2?.49:1)*size*scale;
      const a=k*PI/5,x=r*sin(a);
      node((radius+z)*sin(yaw)+x*cos(yaw),16+r*cos(a),
        (radius+z)*cos(yaw)-x*sin(yaw),0xffbe36,shade);
    }
    for(let k=0;k<10;k++){
      const off=pts.length/3;
      for(const m of [k,k+1]){
        tip(m,1,-16,.39);tip(m,1,1,.77);tip(m,.94,3,1.4);
      }
      for(let i=off;i<off+2;i++)tri.push(i,i+1,i+3,i+3,i+1,i+4);
      tip(k,.94,3,k%2?1.48:1.03);tip(k+1,.94,3,k%2?1.24:1.01);
      tip(k,0,11,k%2?2.1:1.4);tri.push(off+6,off+8,off+7);
    }
  }
  star(0,213,41);star(PI,213,41);

  join('Brass star',null,{metalness:.21,roughness:.38,emissive:0x462400});
  return root;
}
