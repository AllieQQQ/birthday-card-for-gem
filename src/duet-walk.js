// A rigid span, in cottageMap coordinates. The centre probe keeps the
// joined hands from straddling a narrow post or an open cupboard door.
function duetFits(nav,up,frame,gap,obstacles=[]){
  const {x,z,a}=frame,h=gap*.5,r=h*Math.cos(a),s=h*Math.sin(a);
  if(!Number.isFinite(x+z+r+s))return false;
  // The upper rail has a gap for the scripted stair approach. Two people
  // walking freely must keep both feet on the floor at that opening.
  if(up&&x+Math.abs(r)>.91&&(
    (x+r>.91&&Math.abs(z-s+1.12)<.31)||
    (x-r>.91&&Math.abs(z+s+1.12)<.31)))return false;
  if(nav.blocked(x-r,z+s,up,.22)||nav.blocked(x+r,z-s,up,.195)||
     nav.blocked(x,z,up,.126))return false;
  return !obstacles.length || duetCatSpace(frame,gap,obstacles)>=0;
}

function duetCatSpace({x,z,a},gap,cats){
  const r=Math.cos(a)*gap*.5,s=Math.sin(a)*gap*.5;
  let space=Infinity;
  for(const cat of cats){
    const dx=cat.x-x,dz=cat.z-z;
    const radius=cat.r??.394;
    space=Math.min(space,Math.hypot(dx+r,dz-s)-radius,
      Math.hypot(dx-r,dz+s)-(cat.girlR??radius),Math.hypot(dx,dz)-.27);
  }
  return space;
}

function duetWalk(nav,up,frame,dx,dz,dt,gap,obstacles=[]){
  const {abs,min,max,sin,cos,atan2,hypot}=Math;
  const pos={x:frame.x,z:frame.z,a:frame.a};
  const length=hypot(dx,dz);
  if(!(length>1e-8&&dt>0)||!Number.isFinite(length+dt))return pos;
  const ux=dx/length,uz=dz/length,target=atan2(dx,dz),half=gap*.5;
  const rate=3.65;
  // Substep slow frames, including the sweep made by the outside partner.
  const count=Math.ceil((length+dt*rate*half)/.046);
  const travel=length/count,tick=dt/count;
  const candidate={x:0,z:0,a:0};
  const firstRoom=obstacles.length?duetCatSpace(pos,gap,obstacles):Infinity;
  let room=firstRoom;

  let touched=false;
  function tryMove(x,z,da){
    const n=Math.ceil((hypot(x,z)+half*abs(da))/.014);
    if(!n)return false;
    // Check the destination first, then the interior of this short arc.
    let clearance=room;
    for(let k=n;k>0;k--){
      const u=k/n;
      candidate.x=pos.x+x*u;candidate.z=pos.z+z*u;candidate.a=pos.a+da*u;
      if(!duetFits(nav,up,candidate,gap))return false;
      if(obstacles.length){
        const next=duetCatSpace(candidate,gap,obstacles);
        // An animal may already be brushing a shoe. Allow departure but
        // never step closer until the animal has moved out of the way.
        if(next<min(0,room)-1e-7){touched=true;return false}
        if(k===n)clearance=next;
      }
    }
    // A slow rendered frame may span several different slide directions.
    // The visible arc from the original pose must also clear every corner.
    if(pos.a!==frame.a||pos.x!==frame.x||pos.z!==frame.z){
      const ax=pos.x+x-frame.x,az=pos.z+z-frame.z,aa=pos.a+da-frame.a;
      const probes=Math.ceil((hypot(ax,az)+half*abs(aa))/.013);
      for(let i=1;i<probes;i++){
        const w=i/probes;
        candidate.x=frame.x+w*ax;candidate.z=frame.z+w*az;candidate.a=frame.a+w*aa;
        if(!duetFits(nav,up,candidate,gap))return false;
        if(obstacles.length&&duetCatSpace(candidate,gap,obstacles)<min(0,firstRoom)-1e-7){touched=true;return false}
      }
    }
    pos.x+=x;pos.z+=z;pos.a+=da;room=clearance;
    return true;
  }
  for(let k=0;k<count;k++){
    const diff=atan2(sin(target-pos.a),cos(target-pos.a));
    const turn=Math.sign(diff)*min(rate*tick,abs(diff)*(1-Math.exp(-13*tick)));
    const advancing=cos(diff-turn*.5);
    // Pivot on a reversal and accelerate as both faces come round.
    let step=travel*max(0,min(1,(advancing+.45)/1.42));
    if(room<.28&&step){
      candidate.x=pos.x+ux*.06;candidate.z=pos.z+uz*.06;candidate.a=pos.a;
      if(duetCatSpace(candidate,gap,obstacles)<room)
        step*=.48+.52*max(0,room/.28);
    }
    touched=false;
    if(tryMove(ux*step,uz*step,turn))continue;
    // Auto-sliding is for furniture. Meeting a cat requires a new heading.
    if(touched){
      // Turning can sweep one partner into a cat even on a reversal.
      // First back or sidestep along the player's input with the span fixed.
      if(tryMove(ux*travel,uz*travel,0))continue;
      break;
    }
    // At grazing angles slide immediately instead of finishing a barely
    // perceptible rotation against a wall for several more frames.
    if(abs(diff)>.11){
      if(step&&tryMove(ux*step,uz*step,turn*.42))continue;
      if(tryMove(0,0,turn))continue;
      // A corner can pin one partner. Transfer the pivot to that foot.
      const px=half*(cos(pos.a+turn)-cos(pos.a));
      const pz=half*(sin(pos.a)-sin(pos.a+turn));
      const sign=px*ux+pz*uz<0?-1:1;
      if(tryMove(sign*px,sign*pz,turn)||tryMove(-sign*px,-sign*pz,turn))continue;
    }
    // In a recess there may be no room to turn. Keep the heading while
    // stepping sideways or backing out. No heading changes without input.
    const stride=travel*max(.48,advancing);
    if(tryMove(ux*stride,uz*stride,0))continue;
    let moved=false;
    for(const bend of [.23,.48,.73,.96,1.17,1.36]){
      const c=cos(bend),s=sin(bend),v=stride*c;
      if(tryMove((ux*c+uz*s)*v,(uz*c-ux*s)*v,0)||
         tryMove((ux*c-uz*s)*v,(uz*c+ux*s)*v,0)){moved=true;break}
    }
    if(!moved){
      if(tryMove(.25*stride*ux,.25*stride*uz,0))continue;
      break;
    }
  }
  return pos;
}
