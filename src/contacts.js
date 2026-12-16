// The collision data is in the house frame. Keep it separate from the
// wall map: camera rays, chairs and the residents' own routes use that map.
function makeResidentContacts(actors){
  const {sin,cos,sqrt,max,min}=Math;
  const discs=[],tail=[0,.061,.077,.085,.079,.065,.032];
  let count=0;
  // A cat can turn its head or curl around on the spot between two steps.
  // Reserve this much room in both directions around the moving skirt.
  const catGap=.62;
  function add(c,x,z,r,low,high,girlR=r){
    const q=discs[count]??(discs[count]={});count++;
    q.owner=c;q.x=x;q.z=z;q.r=r;q.girlR=girlR;q.low=low;q.high=high;
  }
  // Radii already include the part of the boy at this height: the widest
  // part of his head is above a standing cat, but his walking shoe is not.
  function refresh(){
    count=0;
    for(const c of actors){
      const {x,y,z}=c,q=c.pose.q,j=c.actions[0];
      if(c.human){
        add(c,x,z,.538,y,y+1.17);
        if(j?.kind==='sit'&&j.clear){
          for(const p of j.clear)add(c,p.x,p.z,.538,0,1.52);
        }
        continue;
      }
      const a=cos(c.a),b=sin(c.a),head=c.body?.head?.position;
      const cap=(u,v,r,low=0,high=.54)=>add(c,x+a*u+b*v,z+a*v-b*u,r,y+low,y+high);
      add(c,x,z,.38,y,y+.54,catGap);
      cap(0,.024,.413);
      cap(0,-.132+.078*(q.sit||0),.397);
      cap((head?.x??0)*.001,(head?.z??171)*.001+.033*(q.roll||0),.411+.018*(q.side||0));
      const knots=c.body?.tail?.knots;
      if(knots)for(let i=1;i<knots.length;i++){
        const p=knots[i],t=tail[i];
        cap(p.x*.001,p.z*.001,.234+t,p.y*.001-t,p.y*.001+t);
      }
      // Once a cat has launched, don't let a player step into its landing.
      const dest=j?.kind==='jump'&&j.start?j.to:j?.trip?.landing;
      if(dest){
        for(let k=1;k<=5;k++){
          const u=k/5;
          add(c,x+(dest.x-x)*u,z+(dest.z-z)*u,.578,min(y,dest.y),max(y,dest.y)+.57,catGap);
        }
      }
    }
  }
  // Analytic swept point against expanded circles. Stop at the first
  // contact even on a long frame. Never push a resident, or select a
  // tangent for the player. Outward motion is legal even if a moving tail
  // entered the starting footprint between frames.
  function fraction(x,z,y,dx,dz,ignore=null,skirt=false){
    const len=dx*dx+dz*dz;
    if(len<1e-16)return 1;
    let t=1;
    for(let i=0;i<count;i++){
      const c=discs[i];
      if(c.owner===ignore||y>c.high||y+1.48<c.low)continue;
      const u=x-c.x,v=z-c.z,dot=u*dx+v*dz;
      if(dot>=-1e-12)continue;
      const r=skirt?c.girlR:c.r,d=u*u+v*v-r*r;
      const h=dot*dot-len*d;
      if(h<=0)continue;
      t=min(t,max(0,d/(sqrt(h)-dot)));
    }
    return t;
  }
  function blocks(x,z,y,margin=0,ignore=null,skirt=false){
    for(let i=0;i<count;i++){
      const c=discs[i];
      if(c.owner===ignore||y>c.high||y+1.48<c.low)continue;
      if((x-c.x)**2+(z-c.z)**2<((skirt?c.girlR:c.r)+margin)**2)return true;
    }
    return false;
  }
  // Reuse the same profiles for a held pair. Don't include the partner.
  const cats=[];
  function catsAt(y){
    cats.length=0;
    for(let i=0;i<count;i++){
      const c=discs[i];
      if(!c.owner.human&&y<=c.high&&y+1.48>=c.low)cats.push(c);
    }
    return cats;
  }
  refresh();
  return {refresh,fraction,blocks,catsAt,catGap};
}
