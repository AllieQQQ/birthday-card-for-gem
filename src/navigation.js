// Plan view uses the same coordinates as the furniture. Distances are to
// actual round or oriented footprints, with separate clearances for the
// lens, shoes, and the wider top of the little carving.
function cottageMap(house){
  const {hypot,sin,cos,abs,max,min,PI,atan2}=Math,rad=PI/180;
  const floors=[[],[]];
  // Place both caves along the curved wall beyond the long side of the bed.
  // Coordinates, angles and clearance are shared by the meshes and routes.
  const layout={wardrobe:-143,vanity:168,
    dens:[
      {x:-.786,z:-1.827,angle:55,r:.352,berry:'strawberry'},
      {x:-.026,z:-1.99,angle:40,r:.354,berry:'blueberry'}
    ]};
  function add(up,x,z,w,d,yaw,h,round=false){
    const c=cos(yaw*rad),s=sin(yaw*rad);
    const q={x,z,h,w,d,yaw,round,dist(a,b){
      const u=a-x,v=b-z;
      if(round)return hypot(u,v)-w/2;
      const l=abs(u*c-v*s)-w/2,r=abs(u*s+v*c)-d/2;
      return min(max(l,r),0)+hypot(max(0,l),max(0,r));
    }};
    floors[up].push(q);
  }
  const disc=(up,x,z,r,h)=>add(up,x,z,2*r,2*r,0,h,true);
  // Shared by the bedroom mesh, camera clearance and Leo's paw targets.
  // u runs across the board, v from the wall towards the room.
  const angle=103,radius=2.368,a=angle*rad;
  const perch={angle,radius,width:1.13,depth:.75,top:1.046,board:.893,
    coords(u,v){
      return {x:(radius-v)*sin(a)+u*cos(a),z:-(radius-v)*cos(a)+u*sin(a)};
    }};
  function cushion(u,v,w,d,h){
    const {x,z}=perch.coords(u,v);
    add(1,x,z,w,d,-angle,h);
  }
  cushion(0,perch.depth/2,perch.width,perch.depth,perch.top);
  cushion(.017,.106,.953,.216,perch.top+.281);
  cushion(-.425,.143,.30,.127,1.57);
  function arc(a,b,r,depth,height){
    for(let i=a;i<b;i+=5){
      const u=min(b,i+5),t=(u+i)*rad/2;
      add(0,r*sin(t),-r*cos(t),4.4*(u-i)*rad+.016,depth,-t/rad,height);
    }
  }
  arc(-69,-3,4.025,.78,1.07);
  arc(-69,-55,4.11,.55,2.13);arc(-55,-5,4.22,.39,2.33);
  arc(7,47,4.14,.49,2.5);arc(47,57.5,4.14,.49,2.15);arc(57.5,68,4.14,.49,1.43);
  add(0,1.48,-3.17,1.68,.70,-25,1.28);
  disc(0,1.30,-2.79,.31,.99);
  disc(0,-1.713,-1.902,.48,1.14);disc(0,-1.116,-2.19,.307,1.03);
  add(0,-.095,-2.718,1.19,1.14,-1.4,1.27);
  disc(0,.726,-2.567,.27,.85);disc(0,.58,-2.08,.246,.58);
  add(0,0,3.44,2.96,1.16,180,1.36);add(0,0,2.12,1.47,.87,0,.87);
  add(0,2.72,2.72,1.89,.82,-135,2.32);
  add(0,-3.21,2.08,1.91,.84,-237,.78);
  add(0,-3.17,2.36,1.86,.65,-230,2.32);
  add(0,-1.9932,3.31724,.99,.315,-211,.11); // two pairs of shallow dishes
  add(0,-3.75,1.73,.86,.35,-245,2.22);
  // Under the long run, stop the head before the low stringer. Leave
  // the high final cantilever open so the centre of the rug is usable.
  for(let i=0;i<19;i++){
    const [x,,z]=house.stairAt(i+.5);
    add(0,x,z,1.1,i<15?.239:.205,min(90,(i+.5)*6),3.24);
    floors[0].at(-1).step=i;
  }
  add(1,-.935,-.615,2.17,1.126,0,.75);
  add(1,-1.938,-.615,.156,1.13,0,1.64);
  for(const d of layout.dens)disc(1,d.x,d.z,d.r+.012,.736);
  const arcFit=(a,r,w,d,h)=>add(1,r*sin(a*rad),-r*cos(a*rad),w,d,-a,h);
  arcFit(layout.wardrobe,1.93,1.38,.74,2.15);
  arcFit(layout.vanity,1.944,1.35,.63,1.98);
  disc(1,1.344*sin(layout.vanity*rad),-1.344*cos(layout.vanity*rad),.27,.47);
  add(1,1.82,-1.12,1.56,1.24,0,.79);floors[1].at(-1).rail=true;
  for(let i=9;i<16;i++){
    const [x,,z]=house.stairAt(i+.5);
    if(hypot(x,z)<3.15){add(1,x,z,1.27,.29,min(90,(i+.5)*6),.91);floors[1].at(-1).rail=true}
  }
  const sa=sin(house.azimuth),ca=cos(house.azimuth);
  function local(v){
    const {x}=v,z=v.z-house.cz;
    return {x:x*ca-z*sa,z:z*ca+x*sa,y:v.y-house.baseY};
  }
  function world(x,z,y=0){return {x:x*ca+z*sa,z:house.cz+z*ca-x*sa,y:y+house.baseY}}
  function blocked(x,z,up,pad=.22,lens=-1){
    const r=hypot(x,z),view=lens>=0;
    if(r>(up?2.365:4.285)-pad)return true;
    // The narrow recess behind the dining chairs and armchair can fit the
    // lens, but has no opening wide enough to admit the traveller.
    if(!view&&!up&&(
        (x<.74&&z< -2.21)||(x>3.49&&z<-.83)||(x>1.54&&z>3.27)
    ))return true;
    // Allow the eye to pan along the side of each hanging ornament.
    if(up&&z< -1.31&&x> -1.8&&x<.16){
      if(view&&lens>.94&&r>1.99)return true;
      if(!view&&r>1.92)return true;
    }
    if(view&&up&&lens>1.42&&hypot(x+1.66,z+.715)<.43)return true;
    if(!up&&z>2.86&&abs(x)<2.49&&r>3.51&&(!view||lens>.84))return true;
    if(!up && abs(x*ca+z*sa)<.94+pad && z*ca-x*sa< -4.085+pad)return true;
    for(const q of house.sweeps?.[up]||[]){
      if((!view||q.top>=lens-.07)&&q.dist(x,z)<pad+.015)return true;
    }
    for(const q of floors[up]){
      if(q.step!==undefined){
        if(!view&&q.step>=11)continue;
        if(view&&(q.step*.173-.19>lens||q.step*.173+1.02<lens))continue;
      }
      if(view&&q.h<lens-.06)continue;
      if(!view&&q.rail&&x<1.045 && abs(z+1.12)<.29)continue;
      if(q.dist(x,z)<pad+(!view&&q.h>1?.055:0))return true;
    }
    return false;
  }
  function move(p,dx,dz,up,contacts=null){
    function apply(x,z){
      const dx=x-p.x,dz=z-p.z;
      const f=contacts?contacts.fraction(p.x,p.z,p.y,dx,dz):1;
      p.x+=dx*f;p.z+=dz*f;
      return f===1;
    }
    const steps=Math.ceil(hypot(dx,dz)/.042);
    for(let i=0;i<steps;i++){
      const sx=dx/steps,sz=dz/steps;
      if(!blocked(p.x+sx,p.z+sz,up)){if(!apply(p.x+sx,p.z+sz))return false;continue}
      // Slide along the first available tangent instead of bouncing off a chair.
      const a=atan2(sx,sz),mag=hypot(sx,sz);
      for(const d of [.24,-.24,.5,-.5,.77,-.77,1,-1,1.25,-1.25,1.45,-1.45]){
        const k=mag*cos(d),x=p.x+sin(a+d)*k,z=p.z+cos(a+d)*k;
        if(!blocked(x,z,up)){if(!apply(x,z))return false;break}
      }
    }
    return p;
  }
  const landing=[{x:3.59,z:1.085},{x:.66,z:-1.12}];
  function path(start,goal,up,pad=.22,avoid=null){
    const solid=(x,z)=>blocked(x,z,up,pad)||(avoid&&avoid(x,z));
    const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
    // The stair opening is rectangular. Test both lips exactly, even if a
    // diagonal stride would skip the corner between two floor samples.
    function cutsRail(a,x,z){
      if(!up||Math.max(a.x,x)<1.04-pad)return false;
      for(const edge of [-1.41,-.83]){
        if((a.z<edge)!==(z<edge)&&a.x+(x-a.x)*(edge-a.z)/(z-a.z)>1.04-pad)return true;
      }
      return false;
    }
    function clear(a,b){
      if(cutsRail(a,b.x,b.z))return false;
      // Short samples catch the edges of treads and open wardrobe doors.
      const steps=Math.ceil(dist(a,b)/(up||pad<.18?.012:.058));
      for(let i=1;i<=steps;i++)if(solid(a.x+(b.x-a.x)*i/steps,a.z+(b.z-a.z)*i/steps))return false;
      return true;
    }
    if(clear(start,goal))return [goal];
    // A doll can walk into the gap between the duvet and the blueberry
    // den. Its centreline fits between grid rows, so lead her out along it.
    if(up&&start.x<.29&&start.z< -1.3&&goal.z> -1.3){
      const middle={x:start.x,z:-1.401},end={x:.51,z:middle.z};
      if(clear(start,middle)&&clear(middle,end)){
        const rest=path(end,goal,up,pad,avoid);
        if(rest.length&&dist(rest.at(-1),goal)<.01)return [middle,end,...rest];
      }
    }
    const q=[{...start,cost:0,f:0}],visited=new Set(),gap=up?.075:.115;
    let best=q[0],d=dist(start,goal);
    // A* only on demand, followed by line-of-sight smoothing.
    while(q.length){
      let j=0;for(let i=1;i<q.length;i++)if(q[i].f<q[j].f)j=i;
      const p=q[j];q[j]=q[q.length-1];q.pop();
      const id=Math.round(p.x/gap)*128+Math.round(p.z/gap);
      if(visited.has(id))continue;
      visited.add(id);
      const left=dist(p,goal);
      if(left<d){d=left;best=p}
      if(left<.23&&clear(p,goal)){best={...goal,prev:p};break}
      for(let i=0;i<8;i++){
        const dx=[1,1,0,-1,-1,-1,0,1][i],dz=[0,1,1,1,0,-1,-1,-1][i];
        if(visited.has(id+dx*128+dz))continue;
        const x=p.x+gap*dx,z=p.z+gap*dz;
        if(solid(x,z)||cutsRail(p,x,z)||dx&&dz&&solid(p.x+dx*gap*.5,p.z+dz*gap*.5))continue;
        const cost=p.cost+(dx&&dz?1.4142:1)*gap;
        q.push({x,z,cost,f:cost+1.035*hypot(x-goal.x,z-goal.z),prev:p});
      }
    }
    const nodes=[];
    while(best.prev){nodes.unshift({x:best.x,z:best.z});best=best.prev}
    const out=[];
    for(let i=0;i<nodes.length;){
      let j=nodes.length-1;
      while(j>i&&!clear(out.at(-1)||start,nodes[j]))j--;
      out.push(nodes[j]);i=j+1;
    }
    return out;
  }
  return {perch,layout,floors,world,local,move,blocked,path,landing};
}
