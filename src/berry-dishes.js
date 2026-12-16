// A pair of low leaf mats in the space between the armrest and the shoe
// bench. Dimensions below are in thousandths of a room unit.
function buildBerryDishes(){
  const place=wall(211,3.87);
  const {sin,cos}=Math;
  let state=54091;
  const rand=()=>((state=state*16807%2147483647)/2147483647);
  const glaze=new Map();
  function enamel(color){
    if(!glaze.has(color)){
      const m=new T.MeshStandardMaterial({color,roughness:.38});
      m.userData.glaze=true;
      glaze.set(color,m);
    }
    return glaze.get(color);
  }
  // The common sphere helper chooses segment count by world diameter;
  // here stitches and appliqués are drawn in the larger local units.
  const pip=new T.SphereGeometry(.5,7,5),fruit=new T.SphereGeometry(.5,12,8);
  function bead(p,c,x,y,z,w,h,d){
    const o=M(p,c,x,y,z,w<16?pip:fruit);o.scale.set(w,h,d);return o;
  }
  const thread=new T.CylinderGeometry(1,1,1,5,1,true);
  const axis=V(0,1,0);
  function stitch(p,a,b,r){
    const u=V(...a),v=V(...b).sub(u),s=M(p,seam,0,0,0,thread);
    s.position.copy(u).addScaledVector(v,.5);
    s.scale.set(r,v.length(),r);s.quaternion.setFromUnitVectors(axis,v.normalize());
  }
  const cream=enamel(0xffe2b5),seam=0xf3c987,olive=0x76813e,edge=0x596031;
  const leafShape=new T.Shape();
  leafShape.moveTo(0,-94);
  // The two tips at the front are turned out, away from the bowl centres.
  for(const side of [-1,1]){
    const s=side,c=(a,b,d,e,x,z)=>leafShape.bezierCurveTo(a*s,-b,d*s,-e,x*s,-z);
    if(s===-1){
      c(34,137,89,134,157,149);
      c(211,107,232,52,224,-17);
      c(215,-125,84,-166,0,-103);
    }else{
      c(84,-166,215,-125,224,-17);
      c(232,52,211,107,157,149);
      c(89,134,34,137,0,94);
    }
  }
  leafShape.closePath();
  const felt=new T.ExtrudeGeometry(leafShape,{depth:7,steps:1,curveSegments:13,bevelThickness:3,bevelSize:3,bevelSegments:3});
  felt.rotateX(-pi/2);
  const outline=leafShape.getSpacedPoints(96);
  function matLeaf(g){
    M(g,edge,0,4,0,felt);
    // Light, top-stitched layer, backed by the deeper green edge binding.
    const face=M(g,olive,0,9,0,felt);
    face.scale.set(.987,.62,.981);
    for(let i=0;i<outline.length-1;i++){
      const a=outline[i],b=outline[i+1];
      const p=k=>[.951*(a.x+k*(b.x-a.x)),15.4,-.933*(a.y+k*(b.y-a.y))];
      stitch(g,p(.02),p(.62),1.33);
    }
    for(const sign of [-1,1]){
      const p=(x,z)=>[sign*x,15.6,z];
      stitch(g,p(84,49),p(145,130),2.25);
      for(let i=0;i<3;i++){
        const x=102+i*14,z=73+i*18.6;
        stitch(g,p(x,z),p(x-31+i*6,z+4),1.92);
        stitch(g,p(x,z),p(x+12,z-27+i*5),1.92);
      }
    }
  }
  // Each glazed stoneware vessel has a true hollow, a rolled lip and a foot.
  function turned(profile){
    return new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),44);
  }
  const belly=turned([[.01,0],[52,0],[60,1],[65,3],[69,6],[80,12],[86,20],[90,31],[91,45],[90,57],[87,68],[84,72]]);
  const lining=turned([[84,72],[84,74],[82,77],[79,78],[75,77],[73,75],[73,70],[76,60],[77,46],[75,32],[69,23],[59,17],[45,14],[.01,14]]);
  // Shape each strawberry leaf against the convex belly, with alternating
  // shallow and deep points and a tiny raised ridge along the top edge.
  const collar=new T.PlaneGeometry(1,1,112,4),cp=collar.attributes.position;
  for(let i=0;i<cp.count;i++){
    const a=tau*(i%113)/112,k=Math.floor(i/113)/4;
    const y=73-k*(7+(17+6*cos(a*7))*(.5+.5*cos(a*14))**.55);
    const r=93.4-.012*(y-46)**2;
    cp.setXYZ(i,r*sin(a),y,r*cos(a));
  }
  collar.computeVertexNormals();
  function pattern(g,red){
    if(red){
      M(g,enamel(0x798735),0,0,0,collar);
      for(let i=0;i<24;i++){
        const a=tau*i/24,high=i%2,y=high?38:21,r=high?90.5:86;
        const seed=bead(g,cream,r*sin(a),y,r*cos(a),6.6,11.5,4.2);
        seed.rotation.set(high?.14:.41,a,.16*sin(9*a),'YXZ');
      }
      return;
    }
    // Little applied blueberries with indented, five-lobed calyxes.
    for(const a of [0,pi/2,pi,-pi/2]){
      const pose=G(g,0,0,0,a);
      for(const s of [-1,1]){
        bead(pose,enamel(0x788f41),s*21,48,87,12,33,7).rotation.set(-.08,-.21*s,-.93*s,'YXZ');
        bead(pose,enamel(0xa7ac52),s*6,55,89,7,18,5).rotation.z=-s*.19;
        const b=G(pose,s*14,34,89,s*.16);
        bead(b,enamel(s<0?0x4b5482:0x394574),0,0,0,28,28,11);
        for(let j=0;j<5;j++){
          const t=tau*j/5;
          bead(b,0x242d55,sin(t)*2.6,-2+cos(t)*2.6,5.35,3.6,3.6,1.45);
        }
        bead(b,0xa8b3d5,-5,6,4.83,4.3,4.7,1.3);
      }
    }
  }
  // Hand-painted reflections and a raised meniscus catch light even when
  // the shaded side of the room is facing the camera.
  const surface=texture(256,256,(c,w,h)=>{
    const grad=c.createRadialGradient(128,142,4,128,128,129);
    for(const [at,color] of [[0,'#cae2e9'],[.65,'#accfdc'],[.92,'#8fb4c9'],[1,'#d5edf2']])grad.addColorStop(at,color);
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    for(const [r,degrees,len,width] of [[110,194,55,7],[102,209,22,4],[108,58,71,4],[91,90,19,3],[110,336,8,5]]){
      c.beginPath();c.arc(128,128,r,rad*degrees,rad*(degrees+len));
      c.lineCap='round';c.strokeStyle='#fffef2dc';c.lineWidth=width;c.stroke();
    }
    c.fillStyle='#fffef2bf';c.beginPath();c.ellipse(68,68,17,7,-.53,0,tau);c.fill();
  });
  const water=new T.MeshStandardMaterial({map:surface,roughness:.21});
  water.userData.glaze=true;
  const meniscus=turned([[75,59],[75,62],[74,63.6],[72,61.3],[70,60]]);
  const drink=new T.CircleGeometry(71,44).rotateX(-pi/2);
  const kibble=new T.DodecahedronGeometry(1,0);
  function contents(g,wet){
    if(wet){
      M(g,water,0,60,0,drink);
      M(g,enamel(0xc4e4ef),0,0,0,meniscus);
      return;
    }
    cyl(g,0x6b3717,0,46,0,73,18,73,28);
    const hues=[0x9e5221,0xad622c,0xbb6d32,0x99501f,0xba7738,0x914a22];
    for(const [r,count,y] of [[62,17,63],[44,12,69],[22,6,74],[0,1,76]]){
      const offset=rand();
      for(let i=0;i<count;i++){
        const a=tau*(i+offset)/count;
        const q=M(g,hues[Math.floor(rand()*hues.length)],sin(a)*r,y+rand()*4,cos(a)*r,kibble);
        const size=11.5+rand()*1.4;
        q.scale.set(size,size*.86,size*.94);q.rotation.set(rand(),6*rand(),rand());
      }
    }
  }
  for(const side of [-1,1]){
    const red=side<0,mat=G(place,side*.255,0,0);
    mat.scale.setScalar(.001);
    matLeaf(mat);
    for(const pos of [-1,1]){
      const cup=G(mat,97*pos,15.2,-9);
      M(cup,enamel(red?0xc5372d:0x7f8cb4),0,0,0,belly);
      M(cup,cream,0,0,0,lining);
      pattern(cup,red);
      contents(cup,pos===-1);
      objectShade(place,side*.255+.097*pos,.0152,-.009,.112,.109);
    }
  }
}
