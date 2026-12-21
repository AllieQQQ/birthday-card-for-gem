// A single closed skin from the back to the four sets of toe pads.
// Use the actual rim of each opening in the barrel as the limb's first
// ring. Even the normals are shared across the shoulder and haunch.
function makeKittenCoat(T,parent,paint,legs,L,palette){
  const {sin,cos,PI,min,max,abs,hypot,atan2}=Math,TAU=2*PI;
  const {coat,deep,milk,silver,paw}=palette;
  const V=()=>new T.Vector3(),mix=(a,b,u)=>a+(b-a)*u;
  const clamp=x=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const verts=[],tri=[],pigment=[],shade=[],radius=[],tone=new T.Color();
  let seed=L?1987:654;
  const nick=()=>((seed=seed*16807%2147483647)/2147483647-.5);
  function vertex(c,occlusion=0){
    const index=verts.length;
    verts.push(V());radius.push(1+nick()*.019);shade.push(occlusion);
    tone.copy(c).multiplyScalar(.99+nick()*.065);
    pigment.push(tone.r,tone.g,tone.b);
    return index;
  }
  const ink=new T.Color(),band=new T.Color(deep),base=new T.Color(coat);
  const bib=new T.Color(milk),light=new T.Color(silver),sock=new T.Color(paw);
  const toe=new T.Color(L?0x603f4b:0xffa89b);
  const n=32,steps=30;
  function bridge(a,b,reverse=false,cut=null){
    for(let i=0;i<n;i++){
      if(cut&&cut(i))continue;
      const k=(i+1)%n,l=a[i],r=a[k],s=b[i],t=b[k];
      if(reverse)tri.push(l,r,s,r,t,s);
      else tri.push(l,s,r,r,s,t);
    }
  }
  function close(row,reverse){
    for(let i=1;i<n-1;i++){
      if(reverse)tri.push(row[0],row[i+1],row[i]);
      else tri.push(row[0],row[i],row[i+1]);
    }
  }
  const section=[],tube=[];
  // y(z) and lateral radius along a neutral cat, from rump to bib.
  const lengths=[-100,-96,-89,-80,-69,-54,-37,-19,0,19,37,54,69,84,98,112,126,141,155,172,189,206,223,240,257,274,288,301,312,319,321];
  const widths=[8,31,50,68,79,90,98,103,106,106,105,102,98,95,93,92,91,91,92,94,96,97,97,96,93,88,79,66,50,29,9];
  const heights=[10,30,51,69,83,95,104,108,110,110,109,106,103,100,98,97,98,100,102,104,106,107,107,104,100,95,84,70,51,32,10];
  for(let j=0;j<=steps;j++){
    const ring=[],row=[];
    for(let i=0;i<n;i++){
      const q=TAU*i/n,a=q+.018*sin(3*q+j*2.4),top=cos(a),flank=sin(a);
      const side=abs(flank),angle=min(i,n-i);
      const inHole=angle>6&&angle<14&&((j>4&&j<12)||(j>18&&j<26));
      if(inHole){ring.push(-1);continue}
      const z=lengths[j];
      const hue=(j+1)%5;
      // Taper the ends into the pale belly. The stripes only cross the
      // back and fixed roots, never the flexing wrists or hocks.
      const line=(hue===1||hue===2)?1:0;
      const fall=smooth((top+(L?.51:.19)+.12*sin(j*8.4+flank*3))*4.7);
      const stripe=line*fall*(j<3||j>28?.24:1);
      const belly=smooth((-top-(L?.56:.23)+.07*cos(z*.05))*4.6);
      ink.copy(base).lerp(band,stripe*.93).lerp(light,belly).lerp(bib,belly*smooth((-top-.7)*4));
      const k=vertex(ink,.05*belly);
      ring.push(k);
      const curve=flank*flank*(10+6*sin(.041*z))+side*3.2*sin(q*3.1+j*.8);
      row.push({k,x:widths[j]*flank*radius[k],h:heights[j]*top*radius[k],
        longitudinal:z,bow:curve,side:Math.sign(flank),root:smooth((angle-3)/4),
        nearHip:smooth(1-abs(z)/89),nearChest:smooth(1-abs(z-222)/83)});
    }
    if(j){
      const gap=(j>4&&j<=12)||(j>18&&j<=26);
      bridge(tube[j-1],ring,false,i=>gap&&((i>=6&&i<14)||(i>=18&&i<26)));
    }
    tube.push(ring);section.push(row);
  }
  close(tube[0],false);close(tube[steps],true);
  // Broad rounded haunch, tighter front sleeve and a tapered pastern.
  // Last six rows form the toe box, with no separate rotating paw piece.
  const frontShape=[[41,56],[42,54],[41,49],[39,43],[37,40],[35,36],[33,33],[31,31],[30,29],[29,28],[29,28],[30,30]];
  const hindShape=[[52,75],[55,77],[55,74],[53,68],[48,60],[43,51],[38,42],[33,36],[30,32],[29,29],[29,28],[30,30]];
  const shoes=[[46,31,32,1],[36,34,40,6],[26,37,47,11],[15,37.5,48,12],[7.5,35,45,12],[3.5,30,40,13],[1.3,23,33,14],[.5,13,23,14]];
  const cross=Array.from({length:n},(_,i)=>{
    const a=TAU*i/n;
    return {x:sin(a),z:cos(a),a,split:Math.exp(-((abs(a>PI?a-TAU:a)-.322)**2)/.008)};
  });
  const branches=legs.map(({front,s})=>{
    const first=front?18:4;
    const index=(j,i)=>tube[first+j][(n+s*i)%n];
    let rim=[];
    for(let i=0;i<n;i++){
      const m=(i+4)%n;
      rim.push(m<8?index(8,14-m):m<16?index(16-m,6):m<24?index(0,m-10):index(m-24,14));
    }
    const sizes=front?frontShape:hindShape,rows=[],boundary=rim;
    for(let j=0;j<20;j++){
      const row=[];
      for(let i=0;i<n;i++){
        const {x,z,a}=cross[i],inner=smooth((-x+.04)*1.3);
        const white=smooth((j-(front?.2:3.4)+.35*z+.25*sin(3*a))*1.09);
        const outside=smooth((x+.21)*1.4);
        const mark=(L?(j===2||j===3?.74:j===7?.55:0):(j===2&&!front?.43:0))*outside;
        ink.copy(base).lerp(bib,L?0:white).lerp(band,mark);
        if(L)ink.lerp(sock,smooth((j-8.75+.62*z)/2.7));
        if(j>17)ink.lerp(toe,.83);
        const k=vertex(ink,inner*.13+(j>16?.08:0));
        row.push(k);
      }
      bridge(rim,row,s<0);rim=row;
      rows.push(row);
    }
    close(rim,s>0);
    return {rows,sizes,rim:boundary};
  });
  const meshG=new T.BufferGeometry();
  const position=new T.BufferAttribute(new Float32Array(verts.length*3),3);
  position.setUsage(T.DynamicDrawUsage);
  meshG.setIndex(tri);meshG.setAttribute('position',position);
  meshG.setAttribute('color',new T.Float32BufferAttribute(pigment,3));
  meshG.setAttribute('woodShadow',new T.Float32BufferAttribute(shade,1));
  meshG.boundingSphere=new T.Sphere(new T.Vector3(0,158,0),657);
  const mesh=new T.Mesh(meshG,paint);
  parent.add(mesh);mesh.name='Continuous tabby coat';
  const a=V(),b=V(),center=V(),p=V(),wrist=V(),hock=V(),elbow=V();
  const points=Array.from({length:12},V);
  function limb(l,part,rest){
    const {s,front,foot,top,mid,air}=l,{rows,sizes}=part;
    const landing=foot.position;
    const tucked=rest;
    // Follow the carpus on a forward reach, and the high rear hock on
    // push-off. The foot itself keeps its measured world orientation.
    wrist.set(0,53,-4).applyQuaternion(foot.quaternion).add(landing);
    elbow.copy(mid);
    const stretch=clamp((top.y-wrist.y)/115);
    const vertical=(1-tucked)*stretch;
    hock.lerpVectors(elbow,wrist,front?.69:.62);
    hock.z-=(front?4:31)*vertical+(front?-6:10)*air;
    hock.y+=(front?0:4)*vertical;
    if(!front){
      elbow.z+=9*vertical;
      elbow.y+=7*vertical;
    }
    a.lerpVectors(top,elbow,.42);a.x+=s*(front?3:7);
    b.lerpVectors(elbow,hock,.55);
    // Quadratic curves through the three bony landmarks keep the skin round
    // across the shoulder, knee and hock even at maximum flexion.
    const blend=(out,v0,v1,v2,t)=>out.copy(v0).multiplyScalar((1-t)**2)
      .addScaledVector(v1,2*t*(1-t)).addScaledVector(v2,t*t);
    points[0].lerpVectors(top,a,.32);
    points[1].lerpVectors(top,a,.95);
    blend(points[2],a,elbow,b,.25);blend(points[3],a,elbow,b,.51);
    blend(points[4],a,elbow,b,.76);points[5].copy(b);
    blend(points[6],b,hock,wrist,.24);blend(points[7],b,hock,wrist,.46);
    blend(points[8],b,hock,wrist,.64);blend(points[9],b,hock,wrist,.79);
    blend(points[10],b,hock,wrist,.908);points[11].copy(wrist);
    for(let j=0;j<12;j++){
      const hi=points[max(0,j-2)],lo=points[min(11,j+2)];
      let roll=atan2(lo.z-hi.z,max(11,hi.y-lo.y))*(.46+.27*tucked);
      // A lifted foreleg passes horizontal as the paw reaches up. Keep
      // the coat perpendicular to the forearm through that turn.
      if(l.swat){
        const raised=atan2(max(1,lo.z-hi.z),hi.y-lo.y);
        roll+=(raised-roll)*l.swat;
      }
      const up=sin(roll),fwd=cos(roll);
      const [w,d]=sizes[j];
      for(let i=0;i<n;i++){
        const k=rows[j][i],v=verts[k],{x,z}=cross[i];
        const inner=smooth((.44-x)/1.4),rr=radius[k];
        const skew=(3.2*inner+.5*abs(z))*smooth(1-j/6);
        const m=min(10,j+Math.floor(skew));
        center.lerpVectors(points[m],points[m+1],j===11?1:skew%1);
        const tuck=1-.185*inner*smooth(1-j/6);
        v.set(center.x+s*w*x*rr,center.y+(up*d*z*rr)-inner*9*smooth(1-j/4),
          center.z+fwd*d*z*rr*tuck);
        if(j<3){
          const rim=verts[part.rim[i]];
          v.lerp(rim,[.59,.22,.052][j]);
        }
        if(j>=9){
          p.set(s*x*w,53+(11-j)*7,-4+d*z).applyQuaternion(foot.quaternion).add(landing);
          v.lerp(p,smooth((j-8)/3));
        }
        if(landing.y>-.8&&top.y>0)v.y=max(2,v.y);
      }
    }
    for(let j=0;j<shoes.length;j++){
      const [y,w,d,offset]=shoes[j];
      for(let i=0;i<n;i++){
        const k=rows[12+j][i],v=verts[k],{x,z,split}=cross[i];
        const toeLine=split*smooth((j-.5)/2)*smooth((6.8-j)/2);
        v.set(s*x*w*radius[k],y-3.2*toeLine,d*z*radius[k]+offset-4.8*toeLine)
          .applyQuaternion(foot.quaternion).add(landing);
      }
    }
  }
  function animate(hip,chest,sit,lie,corner,walk){
    const dy=chest.y-hip.y,dz=chest.z-hip.z,len=hypot(dy,dz);
    const cy=dy/len,cz=dz/len;
    for(const row of section)for(const q of row){
      const {k,h,x,root,nearHip,nearChest,side}=q;
      const hind=legs[side>0?1:0],fore=legs[side>0?3:2];
      const u=q.longitudinal,along=u<0?u:u>226?len+u-226:u*len/226;
      const move=root*(nearHip*hind.slide+nearChest*fore.slide);
      const advance=along+q.bow*min(1,len/226)+move*.26;
      const t=clamp(along/len);
      const flex=sin(PI*t);
      const up=h+flex*(2.7+2*walk)+root*(nearHip*hind.air+nearChest*fore.air)*5;
      verts[k].set(mix(hip.x,chest.x,t)+x-12*corner*flex,
        hip.y+cy*advance+cz*up,hip.z+cz*advance-cy*up);
    }
    for(let i=0;i<4;i++)limb(legs[i],branches[i],clamp(sit+lie));
    for(let i=0;i<verts.length;i++){
      const v=verts[i];position.setXYZ(i,v.x,v.y,v.z);
    }
    position.needsUpdate=true;
    meshG.computeVertexNormals();
    if(!meshG.attributes.coatBind)meshG.setAttribute('coatBind',position.clone());
  }
  return {mesh,animate};
}
