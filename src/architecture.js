// Metres in the model's local frame: the front room is on +Z.
// Each tread k occupies the interval [k-1,k], with the top at stairAt(k)[1].
// Continue the tangent on the two landings, for both walking and camera easing.
function stairAt(i,s=0,h=0){
 const a=Math.max(0,Math.min(15,i))*pi/30;
 return [1.82+(1.77+s)*Math.cos(a)-.194*Math.max(0,i-15),
         Math.max(0,Math.min(19,i))*3.29/19+h,
         .65-(1.77+s)*Math.sin(a)-.185*Math.min(0,i)];
}
const staircase=G(bottom);
let joinery;
function makeJoinery(){
 const R1=4.358,R2=2.42,loft=3.29,soffit=3.13,roof=2.90;
 const lip=.61,cut=4,arch=2.19;
 const {cos,sin,abs,hypot}=Math;
 const arc=(r,start,end,n)=>Array.from({length:n+1},(_,j)=>{
   const a=start+(end-start)*j/n; return [r*cos(a),-r*sin(a)];
 });
 const edge=(s,i)=>{const [x,,z]=stairAt(i,s);return [x,z]};
 function rim(s,i,j){
   const segments=Math.ceil(abs(j-i)*2);
   return Array.from({length:segments+1},(_,k)=>edge(s,i+(j-i)*k/segments));
 }
 // Intersect both edges of the stairwell with the real upper circular wall.
 // All three outlines reuse the same samples; the reveal is continuous.
 function crossing(s){
   let a=cut,b=19;
   for(let n=0;n<36;n++){
     const i=(a+b)/2;
     if(hypot(...edge(s,i))>R2)a=i;else b=i;
   }
   return (a+b)/2;
 }
 const inner=crossing(-lip),outer=crossing(lip);
 const phi=([x,z])=>Math.atan2(-z,x);
 const a=phi(edge(-lip,inner)),b=phi(edge(lip,outer));
 const east=arc(R2,a,b,28),west=arc(R2,b,a+tau,162);
 const upperEdge=[...rim(-lip,inner,19),...rim(lip,19,outer)];
 const dormer=[...rim(lip,outer,cut),...rim(-lip,cut,inner)];
 const opening=[...upperEdge,...dormer.slice(1,-1)];
 const apartment=[...upperEdge,...west.slice(1,-1)];
 const round=arc(R1,0,tau,192).slice(0,-1);
 const north=-83*rad,aperture=Math.asin(.675/R1);
 const doorAngle=pi/2-north;
 const walls=arc(R1,doorAngle+aperture,doorAngle+tau-aperture,178);
 const lintel=arc(R1,doorAngle-aperture,doorAngle+aperture,12);

 // Quiet light-to-dark shifts at planed edges, with long growth lines
 // deviating around small knots. A single sheet is shared by both floors.
 const plank=texture(1536,1536,(c,w,h)=>{
   let seed=11713;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   c.fillStyle='#94572f';c.fillRect(0,0,w,h);
   const timber=['#d2945e','#df9d62','#d9985c','#e4a36f','#dda16a','#d49560','#e3a16e'];
   for(let x=0;x<w;x+=64){
     for(let y=-500*rand();y<h;){
       const d=320+rand()*220;
       c.fillStyle=timber[Math.floor(rand()*timber.length)];
       c.fillRect(x+.7,y+.85,62.6,d-1.7);
       c.fillStyle='#ffe4b7a1';c.fillRect(x+.7,y+.87,1.2,d-1.7);c.fillRect(x+1,y+1,62,1.1);
       c.fillStyle='#7a381832';c.fillRect(x+62.2,y,.99,d);
       c.save();c.beginPath();c.rect(x+1,y+.85,62,d-1.7);c.clip();
       const X=x+8+rand()*48,Y=y+rand()*d,knot=rand()<.48;
       if(knot){
         c.lineWidth=.86;
         for(let i=0;i<6;i++){
           c.beginPath();c.ellipse(X,Y,1.6+i*.73,4+i*3,.035,0,tau);
           c.strokeStyle=i%2?'#88401c36':'#ffe2a934';c.stroke();
         }
       }
       for(let n=0;n<88;n++){
         const u=x+64*rand(),v=y+rand()*(d+60)-60,len=18+rand()*196;
         c.lineWidth=.4+rand()*.85;
         c.strokeStyle=n%2?'#fed6ae48':'#83401926';
         c.beginPath();c.moveTo(u,v);
         for(let j=1;j<=14;j++){
           const yy=v+len*j/14,du=u-X,dv=(yy-Y)*.21;
           const sw=knot?6*Math.sign(du)*Math.exp(-(du*du+dv*dv)*.0095):0;
           c.lineTo(u+sw+.38*sin(yy*.046)+.76*sin(yy*.015+x)+.23*rand(),yy);
         }
         c.stroke();
       }
       c.restore();y+=d;
     }
   }
 });
 plank.wrapS=plank.wrapT=T.RepeatWrapping;
 const floorMat=new T.MeshStandardMaterial({map:plank,roughness:.72,bumpMap:plank,bumpScale:.0023});
 const weave=texture(384,768,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h);
   for(const [f,col] of [[0,'#c98f62'],[.075,'#f5d7b2'],[.33,'#ffe6c5'],[.8,'#ffdfbb'],[1,'#c78d63']])g.addColorStop(f,col);
   c.fillStyle=g;c.fillRect(0,0,w,h);
   let seed=217;
   for(let x=0;x<w;x+=96){
     c.fillStyle='#bb795222';c.fillRect(x,0,1.4,h);
     c.fillStyle='#fffce376';c.fillRect(x+2,0,1.5,h);
     for(let y=0;y<h+1;y+=64){
       const a=x+48;
       for(const s of [-1,1])for(const k of [-1,1]){
         c.beginPath();c.ellipse(a+7*s,y+7*k,3.1,6.1,-.72*s*k,0,tau);c.fillStyle='#ba723910';c.fill();
         c.beginPath();c.ellipse(a+7*s+1,y+7*k+1,2.1,5,-.72*s*k,0,tau);c.fillStyle='#fff3dd47';c.fill();
       }
     }
   }
   const pixels=c.getImageData(0,0,w,h),p=pixels.data;
   for(let i=0;i<p.length;i+=4){
     const n=((seed=seed*16807%2147483647)/2147483647-.5)*13;
     for(let j=i;j<i+3;j++)p[j]+=n;
   }
   c.putImageData(pixels,0,0);
 });
 weave.wrapS=T.RepeatWrapping;
 const wallPaper=new T.MeshStandardMaterial({map:weave,roughness:1,bumpMap:weave,bumpScale:.0015,side:T.DoubleSide});
 const cream=new T.MeshStandardMaterial({color:0xffecce,side:T.DoubleSide,roughness:.96});
 const vanilla=new T.MeshStandardMaterial({color:0xfff4db,side:T.DoubleSide,roughness:.9});
 const honey=new T.MeshStandardMaterial({color:0xbc733f,side:T.DoubleSide,roughness:.76});

 function fit(parent,geo,col,y=0){
   const mesh=M(parent,col,0,y,0,geo);
   mesh.castShadow=false;return mesh;
 }
 // Simple planar outlines in XZ. Normals point up for boards and down for plaster.
 function face(parent,points,y,col,underside=false,hole=null){
   const edge=pts=>pts.map(([x,z])=>new T.Vector2(x,underside?z:-z));
   const shape=new T.Shape(edge(points));
   if(hole)shape.holes.push(new T.Path(edge(hole)));
   const geo=new T.ShapeGeometry(shape);
   geo.rotateX((underside?1:-1)*pi/2);
   const {position,uv}=geo.attributes;
   for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/8.89+.5,.5-position.getZ(i)/8.89);
   return fit(parent,geo,col,y);
 }
 // The same strip builder follows the annular walls, stair returns and
 // the exposed edge of the floor above the flight.
 function strip(parent,col,path,y0,y1,v0=0,v1=1){
   const xyz=[],uv=[],idx=[];let dist=0;
   path.forEach(([x,z],i)=>{
     if(i)dist+=hypot(x-path[i-1][0],z-path[i-1][1]);
     xyz.push(x,y0,z,x,y1,z);uv.push(dist/1.19,v0,dist/1.19,v1);
     const k=i*2;
     if(i)idx.push(k-2,k,k-1,k,k+1,k-1);
   });
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(idx);g.computeVertexNormals();
   return fit(parent,g,col);
 }
 function bead(parent,col,path,y,width){
   const n=path.length-1;
   const pts=path.map(([x,z])=>V(x,y,z));
   const curve=new T.CatmullRomCurve3(pts);
   return fit(parent,new T.TubeGeometry(curve,n,width,7,false),col);
 }
 const scaleTo=(path,r)=>path.map(([x,z])=>[x*r/hypot(x,z),z*r/hypot(x,z)]);
 function wainscot(parent,path,r){
   strip(parent,honey,scaleTo(path,r-.035),0,.119);
   bead(parent,D,scaleTo(path,r-.043),.019,.017);
   bead(parent,0xe6a86e,scaleTo(path,r-.026),.117,.032);
   bead(parent,0xffdbae,scaleTo(path,r-.025),.155,.0095);
 }
 // A continuous band of real pierced paper. The petals and small eyelets
 // open onto a recessed cream shadow liner, including above the entrance.
 function lace(parent,r,h,count){
   const inner=r-.069,w=tau*inner/count;
   const apron=new T.Shape();
   apron.moveTo(-w/2,0);apron.lineTo(w/2,0);
   for(let j=0;j<=20;j++){
     const x=(.5-j/20)*w;
     apron.lineTo(x,-.096-.13*Math.sqrt(Math.max(0,1-4*x*x/(w*w))));
   }
   apron.closePath();
   function opening(x,y,a,b,theta){
     const v=new T.Path();
     for(let i=0;i<9;i++){
       const px=a*cos(tau*i/9),py=b*sin(tau*i/9);
       v[i?'lineTo':'moveTo'](x+cos(theta)*px-sin(theta)*py,y+sin(theta)*px+cos(theta)*py);
     }
     v.closePath();apron.holes.push(v);
   }
   for(let i=0;i<6;i++){
     const a=tau*i/6;opening(.039*cos(a),-.116+.039*sin(a),.021,.011,a);
   }
   for(const s of [-1,1])for(const x of [.23,.4])opening(s*w*x,-.127+(.4===x?.032:0),.011,.011,0);
   const shape=new T.ShapeGeometry(apron);
   const liner=new T.ShapeGeometry(new T.Shape(apron.getPoints()));
   const p=shape.attributes.position;
   for(let i=0;i<p.count;i++){
     const a=p.getX(i)/inner;
     p.setXYZ(i,sin(a)*inner,p.getY(i),-cos(a)*inner);
   }
   shape.computeVertexNormals();
   const q=liner.attributes.position;
   for(let i=0;i<q.count;i++){
     const a=q.getX(i)/inner;
     q.setXYZ(i,sin(a)*(inner+.013),q.getY(i)*.97,-cos(a)*(inner+.013));
   }
   liner.computeVertexNormals();
   const peach=new T.MeshStandardMaterial({color:0xedb98b,roughness:.96,side:T.DoubleSide});
   for(let j=0;j<count;j++){
     fit(parent,shape,vanilla,h).rotation.y=j*tau/count;
     fit(parent,liner,peach,h).rotation.y=j*tau/count;
   }
   bead(parent,cream,arc(r-.056,0,tau,count*3),h-.008,.055);
 }
 function story(up){
   const home=up?topStory:bottom;
   const shell=G(home);shell.name=up?'Loft shell':'Parlour shell';
   if(!up){
     face(shell,round,0,floorMat);
     parlorPlaster(shell,wallPaper,R1,doorAngle+aperture,doorAngle+tau-aperture,soffit);
     strip(shell,wallPaper,lintel,1.91,soffit,1.91/soffit);
     face(shell,round,soffit,cream,true,opening);
     strip(shell,honey,[...opening,opening[0]],soffit,loft);
     bead(shell,L,[...opening,opening[0]],soffit,.019);
     wainscot(shell,walls,R1);
     lace(shell,R1,soffit,49);
     braidedRug(shell);
   }else{
     face(shell,apartment,0,floorMat);
     strip(shell,wallPaper,west,0,roof);
     strip(shell,wallPaper,east,arch,roof,arch/roof);
     face(shell,arc(R2,0,tau,192).slice(0,-1),roof,cream,true);
     wainscot(shell,west,R2);
     lace(shell,R2,roof,27);
     // A raised stair lantern outside the smaller bedroom's curved wall.
     // The entire gallery under its roof is open to the lower floor.
     strip(shell,wallPaper,dormer,0,arch);
     face(shell,[...dormer,...east.slice(1,-1)],arch,cream,true);
     bead(shell,0xffdda9,dormer,arch-.024,.031);
     bead(shell,W,east,arch,.033);
     bead(shell,L,east,arch-.026,.018);
     for(const i of [0,east.length-1]){
       const [x,z]=east[i];
       cyl(shell,W,x,arch/2,z,.036,arch,.036,14).castShadow=false;
     }
     stairGuards(shell,inner,outer);
   }
 }
 return {story};
}
function stageFloor(up){
 if(!joinery)joinery=makeJoinery();
 joinery.story(up);
}

// Alternating strands of crochet. The ridged hem and the oval field share
// the same UV centre, so the individual cords read continuously at a low angle.
function braidedRug(parent){
 const matTex=texture(1280,1280,(c,w,h)=>{
   c.translate(w*.5,h*.5);
   c.fillStyle='#dda872';c.fillRect(-640,-640,1280,1280);
   c.lineCap='round';
   for(let j=0;j<40;j++){
     const r=6+j*16,n=Math.max(6,Math.round(tau*r/14)),red=[30,33,34,35].includes(j);
     c.strokeStyle=red?'#a52e2a':'#d89d65';c.lineWidth=15.4;
     c.beginPath();c.arc(0,0,r,0,tau);c.stroke();
     for(const s of [-1,1]){
       c.save();if(s===1)c.rotate(pi/n);
       c.beginPath();
       for(let k=0;k<n;k++){
         c.moveTo(r-3*s,-6);
         c.quadraticCurveTo(r+5*s,-3,r+6*s,4);
         c.rotate(tau/n);
       }
       c.lineWidth=5.1;c.strokeStyle=red?'#de4a3b':j%4===0?'#ffe4b5':'#ffe9c5';c.stroke();
       c.lineWidth=1.6;c.strokeStyle=red?'#ff9778':'#fff6e3';c.stroke();
       c.restore();
     }
     if(j===34){
       c.lineWidth=4.4;c.strokeStyle='#fff4cf';c.setLineDash([8,32]);
       c.beginPath();c.arc(0,0,r,0,tau);c.stroke();c.setLineDash([]);
     }
   }
 });
 const rug=G(parent);rug.scale.z=.715;
 const m=new T.MeshStandardMaterial({map:matTex,bumpMap:matTex,bumpScale:.003,roughness:1});
 const disk=M(rug,m,0,.0375,0,new T.CircleGeometry(1.83,108));disk.rotation.x=-pi/2;
 const skirt=cyl(rug,0xe8b580,0,.016,0,1.822,.033,1.822,108);
 skirt.castShadow=disk.castShadow=false;
 for(const s of [-1,1]){
   const points=Array.from({length:448},(_,j)=>{
     const a=tau*j/448,r=1.823+.009*s*Math.cos(106*a);
     return V(r*Math.sin(a),.025+.009*s*Math.sin(106*a),r*Math.cos(a));
   });
   const twist=new T.CatmullRomCurve3(points,true);
   M(rug,s>0?0xffdfac:0xffecd0,0,0,0,new T.TubeGeometry(twist,448,.013,5,true)).castShadow=false;
 }
}

// Turned maple spindles, milled as a single profile. Longer terminal posts
// carry a round finial and a brass fillet at the shoulder of the handrail.
function baluster(parent,x,y,z,h,terminal=false){
 const profile=terminal?
   [[.053,0],[.053,.125],[.065,.14],[.067,.19],[.04,.225],[.063,.31],[.066,.4],[.04,.66],
    [.052,.7],[.052,.735],[.035,.758],[.035,.81],[.06,.85],[.06,.94],[.044,.97],[.043,1]]:
   [[.03,0],[.03,.162],[.04,.19],[.021,.25],[.037,.34],[.041,.415],[.021,.62],[.02,.737],
    [.034,.76],[.033,.804],[.02,.84],[.019,1]];
 const geo=geom('stair-post/'+terminal,()=>new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),terminal?14:10));
 const obj=M(parent,terminal?W:0xcc8545,x,y,z,geo);obj.scale.y=h;
 if(terminal){
   cyl(parent,B,x,y+h+.036,z,.052,.035,.056,16);
   ball(parent,0xe2a352,x,y+h+.109,z,.157);
 }
}
function stairGuards(parent,inner,outer){
 const rail=G(parent);
 for(const s of [-.61,.61]){
   const limit=s<0?inner:outer,segments=s<0?7:3;
   const edge=i=>stairAt(i,s);
   // Arc-length sampling keeps equal spacing around the inner bend.
   const length=(19-Math.max(15,limit))*.194+Math.max(0,15-limit)*pi/30*(1.77+s);
   function index(u){return u<=4*.194?19-u/.194:15-(u-4*.194)*30/pi/(1.77+s)}
   for(let k=0;k<=segments;k++){
     const [x,,z]=edge(index(length*k/segments));
     baluster(rail,x,0,z,.706,k===0);
   }
   for(const [height,r,c] of [[.705,.048,0xda924f],[.032,.034,W]]){
     const pts=Array.from({length:segments*2+1},(_,k)=>{
       const [x,,z]=edge(index(length*k/(segments*2)));return [x,height,z]
     });
     tube(rail,c,pts,r);
   }
 }
}

function spiral(){
 const rise=3.29/19,span=1.119;
 const at=(i,s,h)=>stairAt(i,s,h);
 function stringer(col,path,r){
   const spine=new T.CatmullRomCurve3(path.map(p=>V(...p)));
   M(staircase,col,0,0,0,new T.TubeGeometry(spine,40,r,8,false));
 }
 // The wedge sides meet along true radii. Its nosing overhangs the riser
 // by 20 mm, with the highest tread precisely flush with the floorboards.
 for(let k=1;k<=19;k++){
   const bend=k<=15;
   const [x,,z]=at(k-.5,0,0);
   const board=G(staircase,x,k*rise,z,bend?(k-.5)*pi/30:pi/2);
   const depth=bend?2*1.77*Math.tan(pi/60):.194;
   function tread(col,y,h,d,overhang,r){
     const plank=box(board,col,0,y,overhang,span,h,d,r);
     if(bend){
       plank.geometry=plank.geometry.clone();
       const p=plank.geometry.attributes.position;
       for(let j=0;j<p.count;j++)p.setZ(j,p.getZ(j)*(1+p.getX(j)/1.77));
       plank.geometry.computeVertexNormals();
     }
   }
   tread(W,-.108,.145,depth+.003,0,.007);
   tread(k%2?0xe19b56:0xe7a45f,-.022,.044,depth+.028,.011,.014);
   tread(0xae6234,-.056,.025,depth+.016,.006,.0075);
 }
 for(const s of [-.5,.5]){
   const railAt=(i,y=0)=>at(i,s*(1+.22*Math.max(0,i-18)),.742-i/19*.036+y);
   for(let i=0;i<=18;i++){
     const j=i===0?.21:i===18?18.25:i+.48;
     const [x,top,z]=railAt(j);
     const y=(i+1)*rise-.005;
     baluster(staircase,x,y,z,top-y,i===0);
   }
   const hand=Array.from({length:20},(_,i)=>railAt(i===0?.21:i));
   stringer(0xd68d46,hand,.048);
   stringer(W,hand.map(([x,y,z])=>[x,y-.041,z]),.027);
   stringer(D,Array.from({length:20},(_,i)=>at(i,s,-.09)),.071);
   stringer(W,Array.from({length:20},(_,i)=>at(i,s*1.056,-.066)),.047);
 }
 // Curved, continuous soffit to support the treads over the study aisle.
 const vertices=[],uv=[],tri=[];
 for(let i=0;i<=38;i++){
   const k=2*i;
   for(const s of [-.508,.508]){
     vertices.push(...at(i*.5,s,-.122));uv.push(s+.5,i/10);
   }
   if(i)tri.push(k-2,k,k-1,k,k+1,k-1);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(tri);geo.computeVertexNormals();
 M(staircase,new T.MeshStandardMaterial({color:0xb36f40,side:T.DoubleSide,roughness:.82}),0,0,0,geo);
}

function buildPendant(){
 const g=G(bottom,-1.651,0,-2.36);
 cyl(g,W,0,3.104,0,.12,.045,.089,24);
 cyl(g,B,0,3.067,0,.074,.037,.049,22);
 rod(g,D,[0,2.314,0],[0,3.074,0],.013);
 const chain=new T.TorusGeometry(.03,.0065,5,12);
 for(let j=0;j<11;j++){
   const link=M(g,B,0,2.345+j*.067,0,chain);
   link.scale.y=1.41;link.rotation.y=j%2?1.23:0;
 }
 ball(g,W,0,2.309,0,.12,.131,.12);
 cyl(g,B,0,2.264,0,.087,.066,.108,24);
 const fabric=glow.clone();fabric.side=T.DoubleSide;
 fabric.color.setHex(0xffdda3);fabric.emissiveIntensity=.54;
 const shade=new T.PlaneGeometry(1,1,96,8);
 const {position,uv}=shade.attributes;
 function profile(u,v){
   const a=tau*u,pleat=Math.cos(16*a);
   const r=.116+.174*v+.034*Math.sin(v*pi)+(.009+v*.01)*pleat;
   return [r*Math.sin(a),2.256-.285*v-.015*v*v*pleat,r*Math.cos(a)];
 }
 for(let i=0;i<position.count;i++)position.setXYZ(i,...profile(uv.getX(i),1-uv.getY(i)));
 shade.computeVertexNormals();
 M(g,fabric,0,0,0,shade).castShadow=false;
 for(const v of [0,1]){
   const contour=new T.CatmullRomCurve3(Array.from({length:96},(_,k)=>V(...profile(k/96,v))),true);
   M(g,0xf7c271,0,0,0,new T.TubeGeometry(contour,96,.008,6,true)).castShadow=false;
 }
 for(let i=0;i<16;i++){
   const a=(i+.5)/16;
   const rib=new T.CatmullRomCurve3([0,.33,.66,1].map(v=>V(...profile(a,v))));
   M(g,0xf7c271,0,0,0,new T.TubeGeometry(rib,6,.0045,5,false)).castShadow=false;
 }
 ball(g,glow,0,2.014,0,.18).castShadow=false;
}
