// In the couple's own frame +X runs from him to her and +Z is forward.
// The floor controller owns the roots; here we only work above the hips.
function duetBlocking(kind,k=0){
  const u=Math.max(0,Math.min(1,(k-.08)/.91)),v=u*u*(3-2*u);
  if(kind==='hug')return {gap:.68-.404*v,b:1.16+.29*k,g:-1.16-.33*k};
  if(kind==='pat')return {gap:.557,b:.38,g:-.42};
  if(kind==='wave')return {gap:.84,b:.95,g:-.95};
  if(kind==='magic')return {gap:.73,b:.39,g:-.39};
  if(kind==='lean')return {gap:.568,b:0,g:0};
  return {gap:.60,b:0,g:0};
}

// Solve a two-link chain in the shoulder's own coordinates. The elbow
// pole fixes the plane of the joint and avoids a sudden side flip.
function reachPalm(T,r,side,goal,pole,w){
  const {min,max,sqrt}=Math,V=(...v)=>new T.Vector3(...v),up=V(0,1,0);
  const l=r.arms[side>0?1:0],him=!!l.hand,hand=him?l.hand:l.palm;
  const {shoulder,elbow,wrist}=l,u=him?120:105.6,v=him?126:118.24;
  const tip=r.coat.worldToLocal(goal),axis=tip.sub(shoulder);
  const d=max(11,min(u+v-.25,axis.length()));
  axis.normalize();
  const across=(u*u-v*v+d*d)/(2*d),offset=sqrt(max(0,u*u-across*across));
  const normal=V(...pole);
  normal.addScaledVector(axis,-normal.dot(axis)).normalize();
  const first=axis.clone().multiplyScalar(across).addScaledVector(normal,offset);
  const second=axis.clone().multiplyScalar(d).sub(first);
  const prev=hand.position.clone().sub(elbow).normalize();
  const line=elbow.clone().sub(shoulder).normalize().lerp(first.normalize(),w).normalize();
  const end=prev.lerp(second.normalize(),w).normalize();
  elbow.copy(shoulder).addScaledVector(line,u);
  wrist.copy(elbow).addScaledVector(end,him?98:86.24);
  hand.position.copy(elbow).addScaledVector(end,v);
  hand.quaternion.setFromUnitVectors(up,end.negate());
  if(him)l.sleeve(shoulder,elbow,wrist);else l.join();
}

function duetPose(T,boy,girl,kind,k,a,time,motion=0){
  if(k<=0)return;
  const {sin,cos,PI,max,min}=Math;
  const smooth=(lo,hi,x)=>{const u=min(1,max(0,(x-lo)/(hi-lo)));return u*u*(3-2*u)};
  const V=(...v)=>new T.Vector3(...v);
  const sx=sin(a),cx=cos(a),t=time||0;
  const b=boy.root.duet,g=girl.root.duet;
  const B=boy.root.getWorldPosition(V()),G=girl.root.getWorldPosition(V());
  const relative=(origin,x,y,z)=>V(origin.x+cx*x+sx*z,origin.y+y,origin.z+cx*z-sx*x);
  const rest=sin(2.06*t),swell=sin(1.67*t-.5);
  function turn(r,x,y,z,w=k){
    const ang=r.neck.rotation;
    ang.set(ang.x+w*(x-ang.x),ang.y+w*(y-ang.y),ang.z+w*(z-ang.z),'YXZ');
  }
  const reach=(r,side,goal,pole,w=k)=>reachPalm(T,r,side,goal,pole,w);
  if(kind==='wave'){
    turn(b,.16+.022*rest,.53,.036);
    turn(g,-.21+.015*swell,-.48,.14+.032*rest);
  }
  if(kind==='magic'){
    const follow=smooth(.19,.76,k);
    turn(b,.07-.65*follow,.71-.20*follow,-.055+.047*rest);
    turn(g,-.14-.47*follow,-.61+.16*follow,.13+.023*swell);
  }
  if(kind==='hold'){
    const step=max(0,min(1,motion)),beat=sin(6.8*t);
    const meet=relative(B.clone().lerp(G,.5),.039,.497+.006*rest+.009*step*beat,.064+.034*step*beat);
    const linger=1-.81*step;
    turn(b,.14*linger+.022*rest,.63*linger,-.043*linger);
    turn(g,-.16*linger-.024*rest,-.72*linger,.145*linger);
    const lift=.045*sin(PI*k);
    reach(b,1,relative(meet,-.043,lift,.005),[.38,-.86,-.72]);
    reach(g,-1,relative(meet,.039,lift,-.005),[-.46,-.89,-.71]);
  }
  if(kind==='hug'){
    // The torsos pass on opposite sides of the same shoulder. Arms
    // sweep open first and close at two different levels around the back.
    const tuck=smooth(.04,.78,k),fold=smooth(.28,.97,k);
    const rock=.021*swell*tuck;
    b.body.rotation.z+=tuck*.312+rock;
    g.body.rotation.z+=tuck*.272-rock;
    b.body.rotation.x+=tuck*.097;
    g.body.rotation.x+=tuck*.106;
    turn(b,-.17,-.91,.142,tuck);
    turn(g,-.10,-.84,.145,tuck);
    b.eyelids(smooth(.36,.69,k));g.eyelids(smooth(.39,.72,k));
    for(const s of [-1,1]){
      const flare=.085*sin(fold*PI);
      reach(b,s,relative(G,-.083+.098*fold,.55-.007*s+.006*rest,
        -s*(.15+flare)-.029),[s,-.39,.12],tuck);
      reach(g,s,relative(B,.144-.064*fold,.451-.008*s+.005*swell,
        s*(.155+flare)+.042),[s,-.52,.18],tuck);
    }
  }
  if(kind==='pat'){
    const bow=smooth(.05,.72,k),touch=smooth(.66,.98,k);
    const stroke=.5+.5*sin(5.08*t-.25),dip=stroke*touch;
    b.body.rotation.z+=.064*bow;
    g.body.rotation.x+=.08*bow;
    g.body.rotation.z+=.152*bow;
    turn(b,.136,.64,-.026);
    turn(g,.08*bow+.036*dip,-.108,.196*bow+.031*dip);
    g.eyelids(smooth(.69,.91,k));
    // Trace the curved hair above the temple, forward of the high bun.
    const target=g.head.localToWorld(V(-129+23*dip,106+16*dip,117+9*dip));
    const top=relative(target,-.005-.027*(1-touch),.038+.038*(1-dip),.03);
    reach(b,1,top,[1,-.39,.43],smooth(.05,.83,k));
  }
  if(kind==='lean'){
    const sign=cx*(G.x-B.x)-sx*(G.z-B.z)<0?-1:1;
    const settle=smooth(.06,.96,k),ease=smooth(.54,.95,k);
    b.body.rotation.z-=.087*settle*sign;
    g.body.rotation.z+=.101*settle*sign;
    g.body.rotation.x+=.09*settle;
    turn(b,.071,.17*sign,(-.121+.013*swell)*sign,settle);
    turn(g,.063,-.11*sign,(.149+.016*rest)*sign,settle);
    // Recompute the token socket after tilting the chest. Both palms,
    // the medal and the sash now rotate about exactly the same joint.
    girl.grip.updateMatrix();g.coat.updateMatrix();g.body.updateMatrix();
    girl.star.position.copy(girl.grip.position).applyMatrix4(g.coat.matrix).applyMatrix4(g.body.matrix);
    girl.star.quaternion.copy(g.body.quaternion).multiply(girl.grip.quaternion);
    b.eyelids(ease);g.eyelids(smooth(.45,.83,k));
  }
}
