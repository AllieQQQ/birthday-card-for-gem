// A drying rail sized for the gap between the copper pans and spice shelves.
// Both this and the little hanging plant are static parts of the kitchen mesh.
function makeHerbRail(p,spice){
  const {PI,sin,cos,sqrt,pow}=Math,brass=0xe1a544,clay=0xc76532;
  const stem=0x918041,flax=0xbc924f,cream=0xfffae3;
  let state=217;
  const pick=()=>((state=state*16807%2147483647)/2147483647);
  // Curved strips for the hems, petals and leaves. The outer edges and
  // midrib vary independently so they catch light from different angles.
  function sheet(nx,ny,point,su=1,sv=1){
    const g=new T.PlaneGeometry(1,1,nx,ny),{position:q,uv}=g.attributes;
    for(let i=0;i<q.count;i++){
      const u=uv.getX(i),v=uv.getY(i);
      q.setXYZ(i,...point(u,v));
      uv.setXY(i,su*u,sv*v);
    }
    g.computeVertexNormals();return g;
  }
  const matte=new Map();
  function paper(c){
    if(!matte.has(c))matte.set(c,new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.86}));
    return matte.get(c);
  }
  const leaflet=sheet(4,6,(u,t)=>{
    const s=u*2-1,d=Math.max(.002,sin(PI*t))*1.02;
    return [s*.5*pow(d,.67)*(1.19-.45*t),t,.16*d-.14*t*t-.065*Math.abs(s)*d];
  });
  const smooth=sheet(4,6,(u,t)=>{
    const s=u*2-1,d=Math.max(.002,sin(PI*t));
    return [s*.5*pow(d,.53),t,.1*d-.13*t*t-.045*s*s*d];
  });
  // A leaf grows along +Y. Yawing its blade allows the central vein to
  // stay attached on the drooping, curled leaves as well as the upright ones.
  function leaf(g,x,y,z,w,h,tilt,pitch,turn,c,sharp=false){
    const b=G(g,x,y,z);b.rotation.set(pitch,turn,tilt,'ZXY');
    const m=M(b,paper(c),0,0,0,sharp?leaflet:smooth);
    m.scale.set(w,h,h);
    const blade=m.geometry.attributes.position;
    const points=[0,1,2,3,4,5].map(i=>[0,h*i/6,h*blade.getZ((6-i)*5+2)+.0004]);
    for(let i=1;i<points.length;i++)stemLine(b,sharp?0xadb370:0xa9ae4d,points[i-1],points[i],w*.013);
  }
  // Simple buds and stems are combined with the other solid furniture.
  const tiny=new T.SphereGeometry(.5,5,4);
  const stalk=new T.CylinderGeometry(1,1,1,5,1,true);
  function bud(g,c,x,y,z,w,h=w,d=w){
    const o=M(g,c,x,y,z,tiny);o.scale.set(w,h,d);return o;
  }
  function stemLine(g,c,a,b,r){
    const v=V(...b).sub(V(...a)),l=v.length(),o=M(g,c,...a,stalk);
    o.position.addScaledVector(v,.5);
    o.scale.set(r,l,r);o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o;
  }
  // Three folded, checked bows. Each loop curves back into the knot.
  for(const s of [-1,1]){
    const x=s*.459;
    rod(p,D,[x,1.834,.041],[x,1.834,.139],.023);
    ball(p,brass,x,1.834,.043,.079,.079,.034);
    ball(p,0xda8f46,x+s*.046,1.834,.143,.081);
    cyl(p,brass,x,1.834,.143,.031,.023).rotation.z=PI/2;
  }
  rod(p,0xd38b47,[-.49,1.834,.143],[.49,1.834,.143],.022);
  function bunch(x,y,angle){
    const g=G(p,x,y,.157),h=1.834-y;g.rotation.z=angle;
    ring(p,brass,x,1.834,.143,.032,.007).rotation.y=PI/2;
    tube(p,brass,[[x,1.805,.143],[x,1.757,.146],[x-.016,1.734,.148],[x-.014,1.716,.156],[x+.009,1.714,.163],[x+.016,1.731,.164]],.006);
    for(const s of [-1,1]){
      stemLine(g,flax,[s*.024,0,0],[.002+(h-.122)*sin(angle),h-.121,.002],.0035);
      const loop=sheet(11,5,(u,v)=>{
        const f=sin(u*PI),d=v-.5;
        return [s*(.005+.067*f-.037*f*f*d*d),.022*f+d*(.016+.044*f),.038+.021*sin(2*PI*u)+.004*cos(PI*4*v)];
      },.57,.232);
      const tails=sheet(4,7,(u,v)=>{
        const t=1-v;
        return [s*(.004+.045*t+.024*(u-.5)+.003*sin(5*t)),-t*.067-.009*t*t*Math.abs(2*u-1),.039+.008*sin(5*t)+.003*sin(u*PI)];
      },.098,.264);
      M(g,check,0,0,0,loop);M(g,check,0,0,0,tails);
    }
    ball(g,0xa42b27,0,0,0,.079,.027,.072);
    ball(g,0xc42625,0,.002,.044,.037,.033,.025);
    bud(g,cream,0,.003,.056,.009,.016,.006);
    return g;
  }
  function sprig(g,to,i,c=stem){
    const turn=2.4*i;
    const at=[.018*cos(turn),.002,.019*sin(turn)];
    const cut=[.033*cos(turn),.083+pick()*.041,.026*sin(turn)];
    stemLine(g,c,at,cut,.005);
    const bend=to.map((s,k)=>.69*at[k]+.31*s+(k===1?0:.007*cos(turn+k)));
    stemLine(g,c,at,bend,.0035);
    stemLine(g,c,bend,to,.003);
  }
  // Lavender spikes. The tiny florets are in alternating whorls rather
  // than a single continuous cone. Keep this bundle longer than the others.
  {
    const g=bunch(-.332,1.572,-.075);
    for(let i=0;i<11;i++){
      const x=(i-5)*.029,z=.078*sin(i*2.4);
      const y=-.381-.11*(1-Math.abs(x)*6.6)-pick()*.029;
      const tint=[0x795891,0x9671ab,0x74548f,0x8367a4][i%4];
      sprig(g,[x,y,z],i,0x818248);
      const f=G(g,x,y,z);f.rotation.set(-z*2,0,x*1.9,'ZXY');
      for(let j=0;j<8;j++){
        const v=j*.022+.004*pick(),a=2.41*j,r=.008+.003*sin(j*.5);
        bud(f,tint,0,v,0,.022,.033,.021);
        for(const sign of [-1,1]){
          const b=bud(f,sign<0?0xb291c9:tint,sign*r*cos(a),v-.003,sign*r*sin(a),.013,.027,.013);
          b.rotation.z=sign*.59*cos(a);b.rotation.x=-sign*.59*sin(a);
        }
      }
    }
  }
  // The chamomile has a cup, a crown of ivory petals and a raised ochre eye.
  {
    const g=bunch(0,1.576,.036);
    const petal=sheet(2,4,(u,t)=>{
      const w=.018*pow(Math.max(.06,sin(PI*t)),.51)*(.56+.53*t);
      return [(u-.5)*w,.011+t*.026,.006*t*t-.008*t+.0015*sin(u*PI)];
    });
    const daisies=[
      [-.105,-.275,.016],[-.036,-.257,.059],[.048,-.237,.035],[.099,-.268,.05],
      [-.102,-.34,.068],[-.069,-.307,.097],[.005,-.304,.112],[.076,-.328,.096],
      [.126,-.299,.002],[-.029,-.37,.069],[.036,-.385,.052],[.025,-.343,.011],
      [-.081,-.384,-.006],[-.135,-.307,-.022],[.106,-.371,-.021]
    ];
    daisies.forEach(([x,y,z],i)=>{
      sprig(g,[x,y,z],i,i%2?0x9d9f4e:flax);
      const flower=G(g,x,y,z);
      flower.rotation.set(.34*sin(i*3.92)+.16,4*x+.19*cos(i*4.5),i*.81,'YXZ');
      flower.scale.setScalar(.86+.30*pick());
      bud(flower,0x9b8b3d,0,0,-.008,.031,.028,.018);
      for(let k=0;k<8;k++){
        const piece=M(flower,paper(k%2?cream:0xffedca),0,0,0,petal);
        piece.rotation.z=k*PI/4;
        piece.rotation.x=.12*sin(i+k*2.4);
      }
      ball(flower,0xe19520,0,0,.004,.031,.031,.018);
      bud(flower,0xffbe3e,0,0,.009,.023,.023,.013);
    });
  }
  // Papery, layered bracts and sage-coloured leaves on the globe amaranth.
  {
    const g=bunch(.328,1.565,.051);
    const heads=[
      [-.107,-.304,.018],[-.048,-.357,-.038],[.026,-.353,-.039],
      [.101,-.318,.014],[-.047,-.306,.084],[.054,-.301,.078],[.013,-.38,.063]
    ];
    for(let i=0;i<heads.length;i++){
      const [x,y,z]=heads[i],r=.041+.007*pick();
      sprig(g,[x,y,z],i,0x9a8c5a);
      const center=G(g,x,y,z);center.scale.setScalar(r);
      bud(center,0x9c2c37,0,0,0,1.98,2.29,1.98);
      for(let k=0;k<26;k++){
        const a=k*2.4,u=(k+.5)/13-1,d=sqrt(1-u*u),nx=cos(a)*d,nz=sin(a)*d;
        const bract=bud(center,[0xd8525a,0xe9797b,0xc43f50,0xdf636a][k%4],.89*nx,1.03*u,.89*nz,.56,.675,.52);
        bract.rotation.set(-nz*.64,0,nx*.64,'ZXY');
      }
    }
    for(let i=0;i<7;i++){
      const a=2.4*i;
      const pitch=sin(a)*(sin(a)<0?.265:.394);
      leaf(g,.011*cos(a),-.012,.023*sin(a),.072,.248+.042*pick(),PI+.54*cos(a),pitch,.21*cos(a),[0x648044,0x8a9c5b,0x75844d][i%3],true);
    }
  }
  // Terracotta pot on the short shelf, with one stem spilling over its end.
  {
    const h=G(spice,0,1.976,.192);
    cyl(h,clay,0,.067,0,.102,.134,.073,22);
    cyl(h,0xe68846,0,.132,0,.112,.036,.11,22);
    cyl(h,0x593923,0,.152,0,.096,.006,.096,22);
    const lip=ring(h,0xe98952,0,.148,0,.107,.007);
    lip.rotation.x=PI/2;
    for(let i=0;i<16;i++){
      const a=2.4*i,reach=.098+.073*pick(),y=.184+.089*pick(),x=reach*cos(a),z=.095*sin(a);
      const side=x<0?-1:1;
      const pt=[x,y,z];
      stemLine(h,0x718138,[x*.21,.15,z*.16],pt,.004);
      leaf(h,x,y,z,.073+.019*pick(),.096+.028*pick(),-side*(1.3+.78*pick()),.3*pick(),.5*cos(a),[0x779738,0x91aa42,0x63833b,0x88a241][i%4]);
    }
    for(let i=0;i<7;i++){
      const a=2.4*i,x=.112*cos(a),y=.23+.045*sin(a*2),z=.051+.054*sin(a);
      stemLine(h,0x778434,[0,.151,0],[x,y,z],.0038);
      leaf(h,x,y,z,.074,.107,1.28*sin(a*3),.52*sin(a),.2*cos(a),i%2?0x8ba944:0x7a9838);
    }
    const trail=[[-.022,.153,.04],[-.096,.214,.077],[-.189,.174,.116],[-.224,.095,.139],[-.245,.034,.147],
      [-.277,-.021,.152],[-.294,-.09,.16],[-.318,-.154,.163],[-.32,-.206,.161]];
    tube(h,0x697b2b,trail,.005);
    for(let i=2;i<trail.length;i++){
      const [x,y,z]=trail[i],s=i%2?-1:1;
      leaf(h,x,y,z,.073+.009*pick(),.105+.014*pick(),PI+s*(.53+.43*pick()),-.26,.35*s,[0x6b8c36,0x94ac3e,0x75953f][i%3]);
    }
  }
  // A single curved translucent layer for the gossamer shadows cast onto
  // the wall by the projecting rail, bouquets and potted vine.
  const marks=texture(576,384,(c,w,h)=>{
    c.setTransform(w/2.4,0,0,-h/1.6,w/3,h*2.48/1.6);
    function blot(x,y,u,v,a){
      c.save();c.translate(x,y);c.scale(u,v);
      const r=c.createRadialGradient(0,0,0,0,0,1);
      for(const [k,t] of [[0,a],[.55,a*.46],[1,0]])r.addColorStop(k,'rgba(97,45,23,'+t+')');
      c.fillStyle=r;c.fillRect(-1,-1,2,2);c.restore();
    }
    blot(.02,1.802,.692,.078,.27);
    for(let i=-1;i<=1;i++){
      blot(i*.469,1.828,.061,.068,.52);
      blot(i*.34+.028,1.489,.108,.279,.206);
      blot(i*.339+.035,i===-1?1.19:1.223,.213,i===-1?.278:.199,.334);
    }
    blot(1.008,1.882,.372,.099,.27);
    blot(1.026,2.018,.264,.245,.21);
    blot(.747,1.964,.179,.283,.14);
  });
  const wrap=sheet(28,1,(u,v)=>{
    const a=(u*2.4-.8)/4.358;
    return [4.348*sin(a),.88+v*1.6,4.36-4.348*cos(a)];
  });
  const shade=M(p,new T.MeshBasicMaterial({map:marks,transparent:true,depthWrite:false}),0,0,0,wrap);
  shade.castShadow=false;shade.raycast=()=>{};
}

