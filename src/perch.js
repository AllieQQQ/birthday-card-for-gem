// D — Leo's wall-mounted bed. Coordinates run across the board (+X),
// up from the loft floor (+Y), and out into the room (+Z).
function buildStarPerch(){
  const spec=map.perch,{width,depth,top,board}=spec;
  const frame=wall(spec.angle,spec.radius);
  feature('perch',frame);
  const {sin,cos,pow,abs,max,min,sqrt,hypot,exp}=Math;
  let state=120293;
  const rand=()=>(state=state*16807%2147483647)/2147483647;
  const clamp=v=>max(0,min(1,v));

  // Two tenoned brackets and a bullnose edge. The tenons extend through
  // the curved lining so there is no daylight behind either bracket.
  for(const x of [-.365,.365]){
    box(frame,0x894626,x,.608,.055,.11,.449,.182,.039);
    box(frame,0xa8562b,x,.68,.235,.082,.482,.083,.028).rotation.x=.918;
    box(frame,W,x,.785,.265,.106,.069,.514,.025);
    cyl(frame,D,x,.49,.148,.019,.006,.02).rotation.x=pi/2;
  }
  box(frame,W,0,board-.067,depth*.483,width-.053,.084,depth-.007,.034);
  box(frame,0xd78a44,0,board-.035,depth*.49,width,.07,depth*1.02,.034);
  box(frame,0xf1a959,0,board-.035,depth-.003,width-.057,.009,.009,.004);

  // Tileable, locally seeded boucle yarn. Each curl has an uneven core,
  // a dark undercut and a small broken crest that catches the lamp.
  const loops=texture(512,512,(c,w,h)=>{
    // Build adjoining locks of wool at three scales. Close to the camera,
    // small curls soften the boundaries of the larger clumps.
    const layer=(count,r)=>{
      const data=new Float32Array(w*h);
      for(let i=0;i<count;i++){
        const x=rand()*w,y=rand()*h,rx=r*(.65+rand()*.7),ry=rx*(.75+rand()*.42),height=.63+rand()*.37;
        for(let j=Math.floor(y-ry);j<=y+ry;j++)for(let k=Math.floor(x-rx);k<=x+rx;k++){
          const id=(j+h)%h*w+(k+w)%w,d=1-((j-y)/ry)**2-((k-x)/rx)**2;
          if(d>0)data[id]=max(data[id],height*sqrt(d));
        }
      }
      return data;
    };
    const curls=layer(496,18),lint=layer(2941,6),fibres=layer(15568,2.6);
    const sheet=c.createImageData(w,h);
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){
      const u=(x+w+Math.round(3*sin(y*tau*17/h)+2.5*cos((x+y)*tau*24/w)))%w;
      const v=(y+h+Math.round(4*cos((x-y)*tau*15/w)+1.5*sin(y*tau*33/h)))%h;
      const k=v*w+u;
      const a=curls[k],b=lint[i],d=fibres[i];
      const shadow=curls[(v+6)%h*w+(u+2)%w]-curls[(v+h-6)%h*w+(u+w-2)%w];
      const tone=199+29*a+17*b+17*d+12*shadow+24*(rand()-.5);
      sheet.data[4*i]=tone+14;
      sheet.data[4*i+1]=tone;
      sheet.data[4*i+2]=tone-7;
      sheet.data[4*i+3]=255;
    }
    c.putImageData(sheet,0,0);
  });
  loops.wrapS=loops.wrapT=T.RepeatWrapping;
  const soft=color=>new T.MeshStandardMaterial({color,map:loops,roughness:1});
  const fleece=soft(0xfff2db);
  // Real relief around the silhouette, finer curls in the textile.
  const ripple=(x,y,z)=>.0024*sin(211*x+153*y+44*z)*cos(157*z-83*y)
                 +.0019*cos(188*z-113*x+78*y)+.0014*sin(491*x-213*y+319*z);
  function fabric(g,edit){
    const {position:P,normal:N,uv:U}=g.attributes;
    const ao=new T.Float32BufferAttribute(new Float32Array(P.count),1);
    for(let i=0;i<P.count;i++){
      const v=V().fromBufferAttribute(P,i),n=V().fromBufferAttribute(N,i);
      const [u,w,shade]=edit(v,n);
      const lift=ripple(v.x,v.y,v.z)*(1+.81*abs(n.z)+.42*abs(n.x));
      v.addScaledVector(n,lift);
      n.x+=.083*sin(v.x*379+v.y*80+v.z*125);
      n.y+=.109*cos(v.z*305+v.x*163+v.y*333);
      n.z+=.129*sin(v.y*216+v.x*214+v.z*271);n.normalize();
      P.setXYZ(i,v.x,v.y,v.z);N.setXYZ(i,n.x,n.y,n.z);
      U.setXY(i,u/.395,w/.395);ao.setX(i,clamp(shade+lift*10));
    }
    g.setAttribute('occlusion',ao);
    M(frame,fleece,0,0,0,g);
  }
  const dx=width*.494,dy=(top-board+.006)*.5,dz=(depth-.032)*.5;
  const round=.072,z0=depth-dz-.004;
  fabric(new T.BoxGeometry(2*dx,2*dy,2*dz,106,15,68),(v,n)=>{
    const ax=abs(n.x),ay=abs(n.y);
    const core=V(dx-round,dy-round,dz-round);
    core.set(Math.sign(v.x)*min(abs(v.x),core.x),Math.sign(v.y)*min(abs(v.y),core.y),
             Math.sign(v.z)*min(abs(v.z),core.z));
    n.subVectors(v,core).normalize();
    v.copy(core).addScaledVector(n,round);
    v.z+=z0;
    v.y+=top-dy;
    // A little extra padding along the seam, and the cleft for the post.
    const outer=clamp((abs(v.x)-.29)*4)+clamp((v.z-.598)*6);
    v.y+=.0028*outer*cos(57*v.x+40*v.z);
    v.x+=.117*clamp((-v.x-.425)*9)*clamp((.248-v.z)*9);
    const occlude=exp(-max(0,v.z-.19)*26)*clamp((.52-abs(v.x))/.11);
    return [ax?v.z:v.x,ay?v.z:v.y,1-.087*max(0,n.y)-.29*occlude-.26*clamp((board+.046-v.y)/.052)];
  });
  // A continuous half-ellipsoid, tucked into the seat. Embroidery follows
  // its actual front contour rather than a flat plane.
  const cx=.018,cy=top-.016,cz=.081,rx=.464,ry=.286,rz=.119;
  const front=(x,y)=>cz+rz*sqrt(max(0,1-((x-cx)/rx)**2-((y-cy)/ry)**2));
  fabric(new T.SphereGeometry(1,130,38,0,tau,0,1.69),(v,n)=>{
    n.set(v.x/rx,v.y/ry,v.z/rz).normalize();
    v.set(cx+rx*v.x,cy+ry*v.y,cz+rz*v.z);
    const x=v.x-cx,y=v.y-cy;
    return [x+.29*v.z,y-.36*v.z,1-.34*exp(-max(0,y-.01)*23)-.22*exp(-hypot(x,y-.18)*19)];
  });

  // Ragged silhouette of the fleece. Sink small tufts into the binding,
  // keeping the level patch under the four paws free of raised seams.
  const tufts=new T.SphereGeometry(1,7,5);
  const yarnUV=tufts.attributes.uv;
  for(let i=0;i<yarnUV.count;i++)yarnUV.setXY(i,.1+yarnUV.getX(i)*.21,.53+yarnUV.getY(i)*.12);
  function curl(x,y,z,s){
    const o=M(frame,fleece,x,y,z,tufts);
    o.scale.set(s*(.86+.33*rand()),s,s*(.79+.27*rand()));
    o.rotation.z=tau*rand();
  }
  for(let row=0;row<6;row++){
    const from=row===0?.04:.015;
    for(let x=-dx+round+from;x<dx-round;x+=.019+rand()*.013){
      const a=(row/5-.5)*2.41+rand()*.29-.14;
      const r=.015+.008*rand(),d=round-r+.004+.007*rand();
      curl(x,top-dy+d*sin(a),depth-.004-round+d*cos(a),r);
    }
  }
  for(const sign of [-1,1])for(let j=0;j<3;j++)
    for(let z=.238;z<depth-round;z+=.02+rand()*.014){
      const a=j*.74-.47+rand()*.26,r=.014+.009*rand(),d=round-r+.006;
      curl(sign*(dx-round+d*cos(a)),top-dy+d*sin(a),z,r);
    }
  for(let j=0;j<3;j++)for(let a=-1.46;a<1.47;a+=.056+rand()*.022){
    const u=.055*j+.008*rand(),s=.016+rand()*.006;
    const r=s-.006+.006*rand();
    const q=sqrt(1-(u/rz)**2);
    curl(cx+(rx-r)*sin(a)*q,cy+(ry-r)*cos(a)*q,cz+u*.79,s);
  }

  // Raised thread. Each row is broken into actual stitches.
  const honey=0xd98a26,lightThread=0xffdf8f;
  function stitches(parent,curve,count,radius,color){
    for(let i=0;i<count;i++){
      const a=curve((i+.16)/count),b=curve((i+.65)/count);
      rod(parent,color,a,b,radius);
      for(const p of [a,b])ball(parent,color,...p,radius*1.9);
    }
  }
  function line(t){
    const a=(t-.5)*1.85;
    const x=cx+.418*sin(a),y=cy+.186-.31*(1-cos(a));
    return [x,y,front(x,y)+.0045];
  }
  for(const start of [0,.58])stitches(frame,t=>line(start+.42*t),11,.0041,honey);
  for(const t of [.028,.216,.784,.972]){
    const [x,y]=line(t),a=(t-.5)*1.34;
    for(let i=0;i<4;i++){
      const u=a+i*pi/2,d=i%2?.023:.026;
      const v=x+cos(u)*d,w=y+sin(u)*d;
      const thread=ball(frame,honey,(x+v)/2,(y+w)/2,front((x+v)/2,(y+w)/2)+.006,d*1.16,.011,.012);
      thread.rotation.order='ZXY';thread.rotation.z=u;
      thread.rotation.y=-Math.atan2(front(v,w)-front(x,y),d);
    }
    ball(frame,0xffc656,x,y,front(x,y)+.008,.014);
  }

  // Both stars share this rounded, double-sided, softly stuffed profile.
  // Start at twelve o'clock and trace the outline counter-clockwise.
  const felt=soft(0xffbe3f);
  function stuffedStar(parent,x,y,z,r,angle){
    const star=G(parent,x,y,z);star.rotation.z=angle;
    const knots=Array.from({length:10},(_,i)=>{
      const u=i*pi/5,l=i%2?.54:1.13;
      return V(-l*sin(u),l*cos(u),0);
    });
    const curve=new T.CurvePath();
    for(let i=0;i<10;i++){
      const b=knots[i],a=knots[(i+9)%10],d=knots[(i+1)%10],l=i%2?.18:.37;
      const c=b.clone().lerp(d,l);
      curve.add(new T.QuadraticBezierCurve3(b.clone().lerp(a,l),b,c));
      curve.add(new T.LineCurve3(c,d.clone().lerp(b,i%2?.37:.18)));
    }
    const N=80,edge=curve.getSpacedPoints(N);
    const pts=[],uv=[],tri=[],shade=[];
    const layers=[[-.342,.001],[-.311,.36],[-.24,.71],[-.17,.92],[-.08,.99],[0,1],
                  [.079,.99],[.175,.92],[.24,.71],[.315,.38],[.347,.001]];
    for(const [k,[h,f]] of layers.entries())for(let j=0;j<N;j++){
      const v=edge[j],i=k*N+j,m=k*N+(j+1)%N;
      const u=v.x*f,w=v.y*f,d=h*(1.12-.33*hypot(u,w));
      pts.push(u*r,w*r,d*r);uv.push(u*.42+.5,w*.42+.5);
      shade.push(.82+.18*(1-f**4));
      if(k)tri.push(i-N,m-N,i,i,m-N,m);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('occlusion',new T.Float32BufferAttribute(shade,1));
    g.setIndex(tri);g.computeVertexNormals();
    M(star,felt,0,0,0,g);
    stitches(star,t=>{
      const v=curve.getPointAt(t);
      return [.856*r*v.x,.856*r*v.y,.211*r*(1.12-.28*v.length())];
    },30,r*.019,lightThread);
  }
  stuffedStar(frame,cx,cy+.183,front(cx,cy+.183)+.012,.066,-.035);

  // The post is sleeved through a small cut-out at the back of the mat.
  const sx=-.519,sz=.116;
  cyl(frame,0xba7236,sx,board+.059,sz,.046,.13);
  const spring=movingPart(G(frame,sx,board+.122,sz));
  buildFeatherSpring(spring,stuffedStar);

  function pom(x,len,r,color,wool){
    const group=movingPart(G(frame,x,board-.033,depth-.001));
    // Two twisted strands fall from a tiny brass eye.
    ring(frame,B,x,board-.036,depth,.0105,.0032);
    for(const s of [-1,1]){
      const points=Array.from({length:49},(_,i)=>{
        const t=i/48,a=t*tau*len*41;
        return [s*.0031*cos(a),-len*t,.003+s*.0031*sin(a)];
      });
      tube(group,s===1?0xffecd0:0xffd39f,points,.0045);
    }
    const yarn=new T.SphereGeometry(r,36,24),v=yarn.attributes.position;
    for(let i=0;i<v.count;i++){
      const point=V().fromBufferAttribute(v,i);
      const {x,y,z}=point;
      point.multiplyScalar(1+.047*cos(366*x+288*z)*sin(328*y)+.036*sin(711*y+517*z+196*x));
      v.setXYZ(i,point.x,point.y,point.z);
    }
    yarn.computeVertexNormals();
    const center=G(group,0,-len,.003);
    M(center,soft(color),0,0,0,yarn);
    // Short, interlocked loops, spread uniformly over the ball.
    for(let i=0;i<124;i++){
      const t=i*2.39996323,k=(i+.5)/62-1,d=sqrt(1-k*k);
      const n=V(d*cos(t),k,d*sin(t));
      const u=V(-sin(t),0,cos(t)),b=V().crossVectors(n,u);
      const p=n.clone().multiplyScalar(r*(.91+.09*rand()));
      const a=rand()*pi;
      const curl=ball(center,i%4?wool:color,p.x,p.y,p.z,.013,.012,.022);
      curl.quaternion.setFromUnitVectors(V(0,0,1),u.multiplyScalar(cos(a)).addScaledVector(b,sin(a)));
    }
    return group;
  }
  const gold=pom(.291,.156,.052,0xffbd49,0xffc657);
  const coral=pom(.389,.296,.066,0xdc5442,0xda6050);
  // One short, damped response to impulse. No new animation loop and
  // no constant sway while Leo sleeps or the scene is paused.
  let age=4,kick=0;
  shell.bumpToys=strength=>{age=0;kick=strength};
  shell.advanceToys=dt=>{
    if(age>=3)return;
    age+=dt;
    const a=age>=3?0:kick*exp(-1.78*age);
    spring.rotation.z=.128*a*sin(age*15.4);
    spring.rotation.x=.066*a*sin(age*12.6);
    gold.rotation.z=.24*a*sin(age*8.2);gold.rotation.x=.22*a*sin(age*7.7);
    coral.rotation.z=.17*a*sin(age*6.1);coral.rotation.x=.21*a*sin(age*5.8);
  };
}
