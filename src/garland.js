// A textile swag built directly along the upstairs curved wall. Dimensions in
// this pattern are stitch coordinates. Local +Z points into the bedroom.
function makeBerryGarland(){
  const {sin,cos,pow,sqrt,abs}=Math;
  const radius=2.42,unit=.0043;
  const loom=wall(-25.4,0);
  // Each spray is tangent to its peg. Larger stems follow the wall itself.
  function where(x,y,d){
    const angle=(x-710)*unit/radius,r=radius-d*unit;
    return [r*sin(angle),2.49-(y-55)*unit-(x-710)*.00035,-r*cos(angle)];
  }
  function at(x,y,d,turn=0){
    const g=G(loom,...where(x,y,d),-(x-710)*unit/radius);
    g.rotateZ(turn*rad);g.scale.setScalar(unit);
    return g;
  }
  let s=3417;
  const twist=()=>((s=(s*16807)%2147483647)/2147483647-.5);
  const forest=0x758238,flax=0xb0844b,cream=0xffeed0,amber=0xe7a354;
  // Tiny needlework and berries share the same indexed geometry.
  function bead(g,col,x,y,z,a,b=a,d=a){
    const n=a>=12?10:a>=6?8:a>=3?6:5;
    const o=M(g,col,x,y,z,geom('felt'+n,()=>new T.SphereGeometry(.5,n,Math.ceil(n*.58))));
    o.scale.set(a,b,d);return o;
  }
  function strand(col,r,points,n){
    const curve=new T.CatmullRomCurve3(points.map(p=>V(...where(...p))));
    return M(loom,col,0,0,0,new T.TubeGeometry(curve,n||points.length*2,r*unit,5,false));
  }
  function surface(n,m,fn,clothScale){
    const geo=new T.PlaneGeometry(1,1,n,m),{position:p,uv}=geo.attributes;
    for(let i=0;i<p.count;i++){
      const u=uv.getX(i),v=uv.getY(i),q=fn(u,v);p.setXYZ(i,...q);
      if(clothScale)uv.setXY(i,.5+q[0]/clothScale,.5+q[1]/clothScale);
    }
    geo.computeVertexNormals();return geo;
  }
  // Shallow, softly folded leaves, each with its own central ridge, stitched
  // veins and sawtooth rim. Three leaflets grow from a common stem junction.
  const veins=texture(128,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    ['#788338','#a6a84e','#66722e','#959447','#627831'].forEach((v,i)=>g.addColorStop(i/4,v));
    c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<9;i++)for(const side of [0,w]){
      c.beginPath();c.moveTo(w/2,h-15-i*25);c.quadraticCurveTo(side*.8+w*.1,h-i*25-36,side,h-i*25-62);
      c.lineWidth=6;c.strokeStyle='#3c491b88';c.stroke();
      c.translate(0,-3);c.strokeStyle='#f3e79077';c.lineWidth=2;c.stroke();c.translate(0,3);
    }
    c.fillStyle='#b9b95d';c.fillRect(62,0,4,h);weave(c,w,h);
  });
  const felt=new T.MeshStandardMaterial({map:veins,roughness:1,side:T.DoubleSide});
  const leaflet=surface(4,12,(u,v)=>{
    const q=2*u-1,edge=(Math.round(v*12)%2?.94:1);
    const width=.354*pow(Math.max(0,sin(v*pi)),.6)*(.78+.45*v)*edge;
    return [q*width,v,(.16+.088*abs(q))*sin(v*pi)-.034*v*v];
  });
  function leaf(g,x,y,d,length,angle,width=1){
    const o=M(g,felt,x,y,d,leaflet);
    o.rotation.set(.12*twist(),.54*twist(),angle*rad,'ZXY');
    o.scale.set(length*width,length,length*.71);return o;
  }
  function spray(x,y,d,angle,size,spread=54){
    const g=at(x,y,d,angle);
    for(const side of [-1,1])leaf(g,0,0,-.7,size*(.80+.2*twist()),side*spread,.94);
    leaf(g,0,0,.86,size,0);
  }
  function flower(x,y,d,size,color=0xfff0d2,count=8){
    // A short wire stem keeps petals rooted in the backing from side views.
    strand(forest,size*.061,[[x,y+3,9],[x,y,d]],2);
    const g=at(x,y,d,17*twist());g.rotateY(twist()*.45);g.rotateX(twist()*.32);
    for(let j=0;j<count;j++){
      const a=tau*j/count;
      const p=bead(g,color,-.314*size*sin(a),.314*size*cos(a),0,
        size*(count===8?.258:.362),size*(.412+twist()*.035),size*.215);
      p.rotation.z=a;
    }
    bead(g,0xf4ae39,0,0,size*.099,.334*size,.334*size,.244*size);
    for(let k=0;k<6;k++)bead(g,0xffd477,.097*size*sin(k*pi/3),.097*size*cos(k*pi/3),size*.191,.044*size);
  }
  // Thread slubs are printed on the berry skin in UV space, then wrapped
  // around a closed, plump pear profile. The calyx is an independent fan.
  const fruit=texture(512,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    ['#882421','#d5382e','#d42a26','#bb241c','#961314'].forEach((v,i)=>g.addColorStop(i*.25,v));
    c.fillStyle=g;c.fillRect(0,0,w,h);
    weave(c,w,h);
    for(let i=0;i<6;i++){
      const num=[9,14,15,14,11,7][i];
      for(let j=0;j<num;j++){
        c.save();c.translate(w*(j+.34+(i%2)*.3)/num+twist()*7,44+i*30+twist()*7);
        c.scale(14/num,1);c.rotate(.42*twist());
        c.beginPath();c.ellipse(0,0,5.1,9,0,0,tau);
        c.fillStyle='#931e185c';c.fill();
        c.beginPath();c.ellipse(.25,1,2.65,6,0,0,tau);c.fillStyle='#ffdf9c';c.fill();c.restore();
      }
    }
  });
  const berryMat=new T.MeshStandardMaterial({map:fruit,roughness:.97});
  const berryForm=new T.SphereGeometry(1,18,12);
  const skin=berryForm.attributes.position;
  for(let i=0;i<skin.count;i++){
    const h=skin.getY(i),r=.459*(1+.43*h);
    skin.setXYZ(i,r*skin.getX(i),h*.544,r*skin.getZ(i)*.74);
  }
  berryForm.computeVertexNormals();
  function berry(x,y,d,size,angle=0){
    const g=at(x,y,d,angle);
    if(y<235)strand(forest,1.48,[[x,y-size*.54,9],[x,y-size*.54,d+size*.08]],2);
    const o=M(g,berryMat,0,0,0,berryForm);
    o.scale.setScalar(size);
    bead(g,forest,0,.531*size,.074*size,.317*size,.133*size,.381*size);
    for(const sign of [-1,1]){
      leaf(g,0,size*.58,size*.107,size*.611,sign*115,.61);
      leaf(g,0,size*.578,.202*size,size*.462,sign*133,.88).rotateX(.219);
    }
    leaf(g,0,size*.562,size*.252,size*.397,180,.88).rotateX(.277);
  }
  // Rolled fabric strips with tapered loops. Gingham follows each fold.
  function bow(x,y,d,k,turn){
    const g=at(x,y,d,turn);g.scale.multiplyScalar(k);
    for(const s of [-1,1]){
      const loop=surface(18,6,(u,v)=>{
        const a=tau*u,r=.5-.5*cos(a),t=2*v-1;
        return [s*(2+40*r-1.7*t*t*r),6*r+t*(5+8.2*r)+1.4*sin(a),
          9.4*sin(a)+2.3*cos(t*pi*1.64)*(1-r*.79)+1.92*cos(t*1.57)];
      },103);
      const tail=surface(9,6,(u,v)=>{
        const q=v-.5;
        return [s*(1+31*u+13*q),-3-34*u+11*q+2.7*cos(q*tau)*u**6,-6+4.6*sin(u*5)+1.5*cos(q*tau)];
      },103);
      M(g,check,0,0,0,loop);M(g,check,0,0,0,tail);
    }
    box(g,check,0,0,4,14,17,15,5.2);
  }
  // Soft occlusion of the sprays follows the actual wall radius. The
  // shadow stays behind all geometry, including the overhanging ribbons.
  const shadeMap=texture(512,422,c=>{
    c.translate(-460,6);
    function shade(x,y,w,h,k=.25){
      c.save();c.translate(x+3,y+6);c.scale(w,h);
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba(73,28,7,'+k+')');
      g.addColorStop(.5,'rgba(65,24,8,'+(k*.74)+')');
      g.addColorStop(1,'rgba(78,29,10,0)');
      c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    }
    for(const a of [[545,161,39,54],[562,173,60,63],[610,193,61,63],
      [649,219,55,54],[696,229,61,63],[743,216,59,58],[791,195,58,72],
      [833,163,58,64],[865,106,48,48],[885,161,25,48],[875,301,17,19],
      [557,237,16,17],[527,273,16,19],[614,316,34,32],[700,362,38,41],
      [791,335,29,29],[864,248,19,20],[842,370,16,16],[861,336,15,16],
      [553,123,38,22],[867,82,54,29]])shade(...a);
  });
  const shadow=surface(18,1,(u,v)=>where(460+u*512,-6+(1-v)*422,1));
  const ao=M(loom,new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false}),0,0,0,shadow);
  ao.raycast=()=>{};
  // The original maple pegs pass through the wall and carry both bows.
  for(const [x,y,bx,by,k,turn] of [[553,96,553,125,.72,5],[867,45,867,82,1.06,-4]]){
    const g=at(x,y,9);
    rod(g,flax,[0,0,-10],[0,0,2],3.25);
    bead(g,0xe6a153,0,0,2,17,17,17);
    for(const side of [-1,1])strand(flax,.87,[[x,y+4,8],[bx+side*4,by-8,13],[bx+side*5,by,16]],4);
    bow(bx,by,21,k,turn);
  }
  // The garland is tied to two nested bent twigs. Along its lower edge
  // hangs a hem of fine scalloped cotton crochet with maple beads.
  const twig=[[553,123,9],[553,158,9],[587,184,10],[640,214,11],[695,232,11],[748,220,12],[813,171,10],[855,122,11],[867,82,10]];
  for(let i=0;i<3;i++)strand(i===1?0x835128:0x90562a,2.8,twig.map(([x,y,d],j)=>[x,y+sin(j*2+i*2)*6,d+2*i]),38);
  const hem=u=>[700+154*u,273-76*u*u-3*u-54*u**4,12];
  strand(flax,1.75,Array.from({length:31},(_,i)=>hem((i-15)/15)),34);
  for(let k=-8;k<=8;k++)bead(at(...hem(k/10)),amber,0,0,2,9.1);
  for(let j=0;j<8;j++){
    const pt=(u,w)=>{
      const [x,y,d]=hem(-.78+.195*(u+j));return [x,y+4+w*(.22+.78*sin(pi*u)),d-3];
    };
    for(const w of [1,7,15])strand(cream,1.23,Array.from({length:9},(_,i)=>pt(i/8,w)),9);
    for(let i=0;i<5;i++)strand(cream,.97,[pt(i/5,4),pt((i+.5)/5,16),pt((i+1)/5,4)],4);
  }
  for(const [x,y,drop] of [[613,290,12],[700,321,44],[792,302,31]]){
    const p=hem((x-700)/154);
    strand(flax,1.56,[p,[x,y,17],[x,y+drop,18]],5);
    bead(at(x,y,18),amber,0,0,0,12);
  }
  function cushion(x,y,cloth,outline){
    const g=at(x,y,18);
    for(const side of [-1,1]){
      const face=surface(60,5,(u,v)=>{
        const [a,b]=outline(u*side),r=sin(pi*.5*v);
        return [a*r,b*r,side*7*cos(v*pi*.5)];
      },122);
      M(g,cloth,0,0,0,face);
    }
    for(let i=0;i<35;i++){
      const a=outline(i/35),b=outline((i+.68)/35);
      const o=bead(g,cream,(a[0]+b[0])*.46,(a[1]+b[1])*.46,2.64,
        .93*Math.hypot(a[0]-b[0],a[1]-b[1]),1.06,1.28);
      o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);
    }
  }
  cushion(613,315,check,u=>{
    const a=tau*u;
    return [24*sin(a)**3,3.3+1.41*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))];
  });
  const points=Array.from({length:10},(_,i)=>{
    const r=i%2?13.8:23;return V(r*sin(i*pi/5),r*cos(i*pi/5),0);
  });
  const star=new T.CatmullRomCurve3(points,true,'catmullrom',.34);
  cushion(792,333,0xffc453,u=>star.getPoint((u+1)%1).toArray());
  berry(700,363,19,49,-4);
  // Curling, loosely hanging tendrils at both sides.
  const tendrils=[
    [[553,130],[533,151],[514,155],[503,164],[507,172],[515,170],[514,164],[510,165]],
    [[550,142],[538,179],[520,199],[500,207],[496,222],[493,248],[481,254]],
    [[552,137],[531,183],[526,216],[532,246],[527,270]],
    [[547,175],[533,210],[554,242],[552,274],[538,313],[547,321],[554,314],[551,308],[548,312]],
    [[864,102],[892,125],[904,151],[917,166],[927,157],[923,151],[918,152]],
    [[874,97],[898,154],[898,189],[915,202]],
    [[854,112],[869,170],[882,215],[899,246],[908,261],[900,268],[897,261],[901,259]],
    [[840,156],[862,212],[884,258],[877,290]],
    [[855,180],[877,239],[853,283],[846,319],[852,342],[842,368]]
  ];
  for(const p of tendrils)strand(forest,1.13,p.map(([x,y])=>[x,y,9+twist()*3]),p.length*4);
  for(const [x,y,a,r] of [[520,199,30,19],[496,245,36,16],[535,251,127,16],[860,260,-53,23],[887,278,47,18],[855,284,-16,13],[848,348,31,16],[892,233,-120,16],[903,198,54,22],[898,175,-70,14],[538,184,41,21],[495,231,65,16],[530,242,-55,18],[545,293,-67,12],
    [877,218,24,20],[886,224,-38,21],[849,311,65,16],[860,272,36,16],[895,173,-64,19],
    [553,241,25,18],[848,345,-47,14],[846,320,82,10]])leaf(at(x,y,10),0,0,0,r,a);
  for(const p of [[481,254,10],[914,202,10],[518,206,12],[897,223,13],[550,277,12],[848,318,14]]){
    const g=at(...p);bead(g,cream,0,0,0,5,7,5);
    bead(g,cream,3,3,0,3.5);bead(g,cream,-2,4,0,4);
  }
  // Tiny sprays of cream buds peek above the leafy silhouette.
  for(const [x,y,rot,len] of [[595,169,-.21,44],[665,208,.16,42],[748,184,.3,49],[802,157,-.36,50],
    [865,166,.5,32],[542,210,-.81,24],[901,174,.64,44],[570,199,-.1,19],[799,191,-.4,28]]){
    for(const a of [-.5,0,.61]){
      const u=rot+a+twist()*.34,h=len*(1-.42*abs(a));
      const ex=x+h*sin(u),ey=y-h*cos(u);
      strand(forest,.79,[[x,y,10],[x+(ex-x)*.31,y+(ey-y)*.59,10],[ex,ey,11]],4);
      bead(at(ex,ey,12),a<.3?0xffedce:0xf8d5b1,0,0,0,6.4,8,6.1);
    }
  }
  for(const c of [
    [555,152,10,58,31],[583,181,8,50,43],[598,182,9,-51,37],
    [626,186,8,-7,35],[653,220,12,41,40],[693,224,9,-11,39],
    [736,220,8,-22,41],[750,198,9,7,39],[795,183,9,-54,45],
    [818,150,9,16,39],[863,121,10,21,41],[865,127,8,-109,38],
    [835,178,12,-164,44],[596,186,14,168,39],[667,213,13,176,38],
    [706,230,14,175,42],[750,216,14,177,34],[559,166,17,122,29],
    [755,189,14,0,26],[631,191,16,-14,30],[862,151,14,28,35],
    [600,191,18,186,36],[644,203,19,210,39],[688,225,15,11,39],
    [709,234,22,185,38],[735,214,19,183,47],[779,214,17,198,36],
    [817,170,19,201,39],[836,147,19,14,33],[561,170,15,-57,31],
    [565,189,15,195,30],[812,138,10,-19,29],[849,139,21,-61,35]
  ])spray(...c);
  for(const c of [
    [527,274,13,18,8],[556,199,24,23,5],[623,208,30,36,-5],
    [792,207,27,40,3],[877,186,24,25,-4],[878,301,14,24,6],[843,373,11,14,-7]
  ])berry(...c);
  for(const c of [[588,175,37,42],[677,218,38,44],[831,166,37,50],[863,250,15,27],[556,240,15,20],[859,337,17,22]])
    flower(...c);
  for(const [x,y,size] of [[561,151,21],[615,177,16],[649,201,15],[663,187,25],[727,210,30],
    [742,239,20],[756,196,15],[765,224,22],[789,148,22],[808,125,17],[862,196,15]])
    flower(x,y,31,size,0xf6ae8d,5);
}

