  // Re-use the two carvings. Their parents and normal motion controllers
  // stay intact; a temporary world-space arc blends out at both ends.
  function orbitTokens(d){
    const star=d.girl.body.star;
    if(duetSparkles)duetSparkles.visible=false;
    if(d.phase!=='play'&&d.phase!=='turn')return;
    const play=d.phase==='play',kind=d.kind,k=d.k||0;
    const magic=kind==='magic',lean=kind==='lean',hold=kind==='hold';
    const u=play?d.time:0,center=d.frame;
    // The sofa skips the standing turn. Ease into its orbit as they settle.
    const enter=play&&!lean?1:smooth(0,.46,d.time);
    const fade=enter*(d.release?k/max(.01,d.release.k):1);
    const a=yaw-azimuth;
    const f=sin(a),r=cos(a);
    function place(token,side,y,z,w){
      const x=center.x+side*r+f*z,b=center.z-side*f+r*z;
      const pos=S.V().copy(nav.world(x,b,y+3.29*up));
      const local=token.parent.worldToLocal(pos);
      token.position.lerp(local,w);
      const facing=token.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(cam.quaternion);
      facing.multiply(new T.Quaternion().setFromEuler(new T.Euler(.09*sin(t*3.3),.14*cos(t*1.58),.12*sin(t*2+side))));
      token.quaternion.slerp(facing,w);
    }
    const height=up?0:pairFloor(center.x,center.z);
    const half=duetBlocking(kind,k).gap*.5;
    const width=hold?.726:lean?.68:kind==='hug'?.62:half+.377;
    const limit=max(.47,boom*cam.aspect*Math.tan(cam.fov*PI/360)-.19);
    const span=min(width,limit),heartSpan=min(limit,max(width,half+.41));
    const pulse=sin(t*2.9)*.053;
    const meet=magic?smooth(.18,1.64,u)*(1-smooth(4.25,5.63,u)):0;
    const turn=PI*2*smooth(1.7,4.17,u);
    const y=1.78+.077*cos(2*turn);
    const x=.223*cos(turn),z=.209*sin(turn);
    place(heart,mix(lean?span:-heartSpan,-x,meet),
      height+mix((lean?1.346:1.014)+pulse,y+z,meet),.06+meet*(.06-z*.49),fade);
    if(!lean)place(star,mix(span,x,meet),height+mix(.87-pulse,y-z,meet),.06+meet*(.06+z*.49),fade);
    if(!magic||meet<.01)return;
    heart.children[0].material.emissiveIntensity+=meet*.42;
    star.children[0].material.emissiveIntensity+=meet*1.65;
    if(!duetSparkles){
      const shape=new T.Shape();
      for(let i=0;i<8;i++){
        const s=(i%2?.24:1),q=i*PI/4;
        shape[i?'lineTo':'moveTo'](.73*s*sin(q),s*cos(q));
      }
      shape.closePath();
      const cut=new T.ExtrudeGeometry(shape,{bevelEnabled:false,depth:.09});
      const inks=[0xffdb6b,0xfffcce,0xffb896].map(color=>new T.MeshBasicMaterial({color}));
      duetSparkles=new T.Group();house.scene.add(duetSparkles);
      for(let i=0;i<16;i++){const p=new T.Mesh(cut,inks[i%3]);p.raycast=()=>{};duetSparkles.add(p)}
    }
    duetSparkles.visible=true;
    const face=house.scene.getWorldQuaternion(new T.Quaternion()).invert().multiply(cam.quaternion);
    duetSparkles.children.forEach((p,i)=>{
      const phase=(u*.81+i*.618)%1,angle=i*2.4+u*.66;
      const scale=.054*sin(phase*PI)**2*fade*meet;
      const offset=sin(angle)*(.39+.17*phase);
      p.position.set(center.x+r*offset,3.29*up+y+height+.30*cos(angle)+.20*(phase-.5),center.z-f*offset);
      p.quaternion.copy(face);p.rotateZ(.36*sin(3*u+i));p.scale.setScalar(max(.0001,scale));
    });
  }
