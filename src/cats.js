// Two carvings from the same workshop. Local lengths are thousandths of a
// room unit. Each moving piece keeps its own grain and knife marks.
function makeHouseCat(T, isLeo=false) {
  const {PI,sin,cos,max,min,abs,sqrt,atan2}=Math, tau=PI*2;
  const V=(...a)=>new T.Vector3(...a), mix=(a,b,t)=>a+(b-a)*t;
  const clamp=x=>min(1,max(0,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const L=isLeo;
  const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
  const joint=(p,...xyz)=>add(p,new T.Group(),...xyz);
  const root=new T.Group(),frame=joint(root),body=joint(frame);
  frame.scale.setScalar(.001);root.name=L?'Leo':'Whiskey';
  let seed=L?34523:175;
  const chip=()=>((seed=seed*16807%2147483647)/2147483647-.5);
  const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0});
  paint.defines.CARVED_WOOD=1;
  const coat=L?0x8993a6:0xe99846, deep=L?0x393d4d:0xb45622;
  const milk=L?0xdfdde0:0xffefd5, silver=L?0xabb3c3:0xffe6c4;
  const chin=L?0xe9dfcf:0xfff2e0, paw=L?0x3c4151:0xffefd5;
  const peach=L?0xb2777b:0xef9288,dark=L?0x2b303f:0x9e471b;
  const colors=new Map();
  function tint(c){
    if(!colors.has(c))colors.set(c,new T.Color(c));
    return colors.get(c);
  }
  // A join turns any number of hand-cut profiles into one rigid mesh.
  function join(parent,material=paint){
    const pos=[],idx=[],sh=[],rgb=[],uv=[];
    function lathe(rows,colour,n=16,cut=null) {
      const start=pos.length/3;
      for(let j=0;j<rows.length;j++){
        const [y,w,d,z=0,x=0,c=colour,shadow=0]=rows[j];
        for(let i=0;i<n;i++){
          const a=(i+.15*(j%2)+.16*chip())*tau/n;
          const f=1+chip()*.034;
          const q={x:x+w*sin(a)*f,y:y+(j&&j<rows.length-1?chip()*min(3,w*.13):0),z:z+d*cos(a)*f,c,a,j,shadow,u:0,v:0};
          if(cut)cut(q);
          pos.push(q.x,q.y,q.z);uv.push(q.u,q.v);sh.push(q.shadow);
          const col=tint(q.c),b=.996+.064*chip();
          rgb.push(col.r*b,col.g*b,col.b*b);
          const k=start+j*n+i,l=start+j*n+(i+1)%n;
          if(j)idx.push(k-n,l-n,k,k,l-n,l);
        }
      }
      const e=start+n*(rows.length-1);
      for(let i=1;i<n-1;i++)idx.push(start,start+i+1,start+i,e,e+i,e+i+1);
    }
    function round(c,x,y,z,w,h,d,n=12){
      lathe([[-1,.1],[-.84,.58],[-.46,.888],[0,1],[.47,.89],[.84,.55],[1,.1]]
        .map(([u,r])=>[y+h*u,w*r,d*r,z,x]),c,n);
    }
    function finish(soft=.46){
      let g=new T.BufferGeometry();
      const attr=(k,v,n)=>g.setAttribute(k,new T.Float32BufferAttribute(v,n));
      attr('position',pos,3);attr('color',rgb,3);attr('woodShadow',sh,1);
      if(material.map)attr('uv',uv,2);
      g.setIndex(idx);g.computeVertexNormals();g=g.toNonIndexed();
      if(material.map){
        const a=g.attributes.uv;
        for(let i=0;i<a.count;i+=3){
          if(max(a.getX(i),a.getX(i+1),a.getX(i+2))-min(a.getX(i),a.getX(i+1),a.getX(i+2))<.5)continue;
          for(let j=i;j<i+3;j++)if(a.getX(j)<.5)a.setX(j,a.getX(j)+1);
        }
      }
      const s=g.attributes.normal.clone();g.computeVertexNormals();
      const norm=g.attributes.normal,a=V(),b=V();
      for(let i=0;i<norm.count;i++){
        a.fromBufferAttribute(norm,i).lerp(b.fromBufferAttribute(s,i),soft).normalize();
        norm.setXYZ(i,a.x,a.y,a.z);
      }
      return add(parent,new T.Mesh(g,material));
    }
    return {lathe,round,finish};
  }
  // Brush the points of each stripe over the relief of the cheeks. The
  // whisker blaze and the irregular orange freckle are Whiskey's alone.
  function mask(){
    const canvas=document.createElement('canvas');canvas.width=768;canvas.height=384;
    const c=canvas.getContext('2d');
    const fill=(hex)=>c.fillStyle='#'+hex.toString(16).padStart(6,'0');
    c.translate(384,192);c.scale(1.6,-1.6);
    const stroke=(ink,...p)=>{
      fill(ink);c.beginPath();c.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
      c.closePath();c.fill();
    };
    const base=L?0x8e98ab:0xe79140;
    fill(base);c.fillRect(-241,-121,482,242);
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      stroke(L?0xb7bfca:0xf7b45f,-1,-59,0,57,9,40,17,55,25,28,57,51,54,39,83,45,112,21,133,23,117,8,145,-12,110,-12,138,-26,100,-39,108,-61,92,-61,95,-84,53,-101,-1,-104);
      stroke(L?0xcbd0d9:0xfab96a,17,-21,28,4,76,12,81,4,56,-22);
      stroke(L?0xd9d5cf:milk,-1,-18,25,-19,53,L?-32:-16,69,-14,86,L?-45:-17,125,L?-63:-3,117,L?-72:-19,151,L?-90:-21,142,-58,155,-76,142,-88,101,-104,-1,-107);
      if(!L)stroke(milk,-1,-24,-1,72,6,63,17,50,15,33,20,35,27,4,30,-3,53,-20,-1,-43);
      stroke(deep,6,112,23,110,34,79,27,64,24,36,17,51,12,80);
      stroke(dark,33,108,53,110,54,78,46,58,39,61,32,30,29,47,33,69);
      stroke(L?0x525967:deep,65,106,88,107,72,75,52,57,60,82);
      stroke(deep,60,10,86,29,120,19,115,27,155,8,180,5,145,0,111,9,91,13);
      stroke(L?dark:0xca702d,61,-15,96,1,102,-4,122,3,156,-15,182,-14,146,-29,104,-13);
      if(L){
        stroke(dark,55,-26,94,-23,90,-33,135,-32,149,-44,109,-49,87,-60,93,-42);
        stroke(dark,5,20,17,47,31,71,44,84,35,60,42,39,31,30,23,51);
        stroke(0x4b515e,23,13,53,29,90,25,82,21,48,22);
        stroke(deep,25,-6,45,-13,52,-12,70,-28,53,-24,35,-19);
      }
      for(let k=0;k<3;k++){
        const x=148+33*k;
        stroke(deep,x-14,107,x+10,107,x-6,55,x-3,35,x-20,12,x-14,46);
      }
      c.restore();
    }
    stroke(dark,-12,112,13,114,6,83,0,L?44:65,-10,87);
    if(!L)stroke(0xe18a36,-34,-43,-31,-33,-21,-26,-12,-29,-7,-30,-3,-35,-8,-47,-16,-51,-25,-50);
    // Two fine lines tuck up into the whisker pads.
    c.strokeStyle=L?'#59403b':'#aa6343';c.lineWidth=2.4;c.lineCap='round';
    c.beginPath();c.moveTo(0,-30);c.lineTo(0,-42);
    c.moveTo(-18,-48);c.quadraticCurveTo(-12,-52,0,-42);c.quadraticCurveTo(12,-52,18,-48);c.stroke();
    const map=new T.CanvasTexture(canvas);
    map.wrapS=T.RepeatWrapping;
    map.colorSpace=T.SRGBColorSpace;
    const m=paint.clone();m.map=map;
    return m;
  }
  const head=joint(frame),ears=[],eyes=[];
  {
    const skull=join(head,mask());
    skull.lathe([[-92,24,21,6],[-87,61,58,7],[-77,83,78,5],[-66,111,92,4],
      [-55,102,100,2],[-45,129,105,1],[-31,113,109,0],[-15,136,108,-2],
      [-3,121,106,-2],[11,131,103,-4],[27,118,99,-5],[46,111,94,-7],
      [65,98,83,-7],[82,77,69,-6],[95,51,47,-7],[101,24,24,-6],[103,6,7,-6]],
      0xffffff,32,p=>{
        const side=abs(sin(p.a)),front=cos(p.a);
        p.x*=1+(L?-.023:.015)*side;
        p.y+=max(0,side-.56)*(p.j<9?19:7);
        const flank=abs(sin(p.a));
        if(p.j<10)p.y+=flank*flank*13*(.8-sin(5*p.a)**2);
        if(p.j===5||p.j===7||p.j===3)p.x+=Math.sign(p.x)*max(0,side-.68)*13;
        if(p.j<9)p.z-=max(0,side-.6)*31;
        const x=p.x, y=p.y;
        if(p.j>1&&p.j<10){
          // The tiny cuts at the ears fade into a continuous rounded jowl.
          const widths=[24,61,83,101,112,118,122,125,126,125];
          p.x=mix(widths[p.j]*sin(p.a),p.x,flank**4);
        }
        if(front>0){
          p.z+=max(0,1-abs(y+30)/64)*max(0,1-abs(x)/76)*10;
          if(y<-3)p.z+=10*max(0,1-abs(y+43)/36)*max(0,1-abs(abs(x)-24)/35);
          if(y<-12&&p.j!==1&&p.j!==0)p.z+=cos(p.a*7)*.9;
          p.z-=max(0,1-abs(y-3)/23)*max(0,1-abs(abs(x)-45)/20)*4;
        }
        p.u=.5+(front>=0?x:Math.sign(sin(p.a))*(135-105*front))/480;
        p.v=.5+y/240;
        p.shadow=.1*max(0,1-abs(y+76)/20)+.13*max(0,1-abs(abs(x)-76)/28)*max(0,1-abs(y-72)/23);
      });
    skull.finish(.59);
    const muzzle=join(head);
    muzzle.lathe([[-35,3,4,117],[-31,8,8,117],[-24,14,11,116],[-20,14,9,116],[-16,10,7,115],[-15,4,5,115]],L?0x674238:0xf17d70,14);
    for(const s of [-1,1]){
      muzzle.round(L?0x422728:0xb95140,s*7,-24,125,2,1.5,1.5,7);
      const ear=joint(head,74*s,58,-13);
      const e=join(ear);
      e.lathe([[-22,40,32,-3,-7*s],[-5,47,34,-4,0],[10,48,36,-4,2*s],[30,44,32,-7,10*s],[53,35,26,-9,19*s],[77,22,18,-11,28*s],[96,10,11,-13,35*s],[101,4,6,-15,37*s]],L?0x717b8f:0xd07a32,18,p=>{
        const k=cos(p.a);
        if(k>.32){
          p.z-=max(0,k-.56)*32;
          p.c=p.j>=7?coat:k>.76?peach:k>.58?milk:coat;
          p.shadow=.15*(1-p.j/7);
        }
      });
      e.finish(.44);ear.rotation.y=s*.37;
      ears.push({ear,s});
      const blink=joint(head,s*46,3,93.5);
      blink.rotation.y=s*.34;blink.rotation.z=.24*s;
      const iris=join(blink);
      iris.round(0x1e2935,0,0,1,10,15,6.5,14);
      iris.round(0x56616a,-2,5,7,1.6,2.5,1,7);
      const bead=iris.finish(.72);
      const slit=join(blink);
      slit.lathe([[-22,1,1],[-14,2.6,2,0,3],[-7,3,2.3,0,5],[1,3,2.3,0,5.5],[10,3,2.3,0,4.5],[16,2.8,2.3,0,2.5],[22,1,1]],0x573423,9);
      const lid=slit.finish(.7);lid.position.z=4;lid.rotation.z=PI/2;
      eyes.push({blink,bead,lid,s});
    }
    muzzle.finish();
  }
  // The long fur of the bib sits over the continuous shoulder surface.
  const ruff=joint(body);
  {
    const r=join(ruff);
    r.lathe([[-92,8,10,14],[-76,48,52,17],[-65,72,79,18],[-41,88,93,13],[0,94,95,7],[52,91,81,2],[103,70,64],[116,44,38]],silver,20);
    // A flared, pointed tuft, with a gentle centre ridge in each leaf.
    function tuft(a,base,depth,h,w,c,offset=0){
      const sx=sin(a),cz=cos(a);
      r.lathe([[base,3,3,10], [base+h*.23,w*.65,12,7],[base+h*.43,w,19,3],
        [base+h*.66,w*.99,19,-3],[base+h*.87,w*.71,16,-12],[base+h,w*.34,11,-22]],c,12,p=>{
        const x=p.x,z=depth+p.z-p.j*2.2-abs(x)*.16;
        p.x=cz*x+sx*z+offset+sx*(19-7*p.j);p.z=-sx*x+cz*z;
        p.y+=4*sin(p.a*3);
        p.shadow=.22*clamp((p.j-2)/3);
      });
    }
    for(const s of [-1,1]){
      tuft(s*1.3,-30,89,112,44,L?0x919bae:0xfbe3c3);
      tuft(s*.84,-55,93,142,46, silver);
      tuft(s*.44,-78,99,142,49,L?0xc4cad3:milk);
      tuft(s*.78,-17,103,108,45,L?0x9ca5b9:milk);
    }
    tuft(0,-91,102,139,48,silver);
    tuft(0,-48,117,124,55,milk);
    r.finish(.33);
  }
  const legs=[];
  for(const front of [false,true])for(const s of [-1,1]){
    legs.push({front,s,top:V(),mid:V(),foot:joint(body),air:0,slide:0});
  }
  const fur=paint.clone();
  fur.defines.FIXED_COAT=1;
  const skin=makeKittenCoat(T,body,fur,legs,L,{coat,deep,milk,silver,paw});
  // Sweep a carved plume along a six-link spine. Rotate successive cross
  // sections by parallel transport so the tabby rings never flip.
  const tailRig=(()=>{
    const knots=Array.from({length:7},()=>V()),curve=new T.CatmullRomCurve3(knots,false,'catmullrom',.41);
    const rings=30,n=13,grid=Array.from({length:rings+1},()=>V());
    const edges=[],points=[],tints=[],vc=[],u=V(),v=V(),w=V();
    const shape=[34,39,41,45,51,55,62,65,66,65,70,73,78,76,75,78,82,83,82,80,81,78,76,67,60,54,44,34,23,12,1];
    for(let j=0;j<=rings;j++){
      const ion=(j+2)%6;
      const col=tint(L?(j>25||ion<=2?deep:0x9ba6b9):(j>26?0xffe2b7:ion<=2?0xf2aa51:0xffc374));
      for(let i=0;i<n;i++){
        const k=j*n+i,l=j*n+(i+1)%n;
        if(j)edges.push(k-n,l-n,k,k,l-n,l);
        const a=(i+.18*(j%2)+.21*chip())*tau/n;
        const r=shape[j]*.91*(.96+.10*chip());
        points.push([r*sin(a),r*cos(a),(5.5*sin(3*a+j*.12)+chip()*6)*sin(PI*j/rings)]);
        tints.push(col);
      }
    }
    const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(3*edges.length),3);
    const normals=new T.BufferAttribute(new Float32Array(3*edges.length),3);
    for(const i of edges){
      const a=tints[i],d=1+chip()*.098;
      vc.push(a.r*d,a.g*d,a.b*d);
    }
    g.setAttribute('position',p);g.setAttribute('normal',normals);
    g.setAttribute('color',new T.Float32BufferAttribute(vc,3));
    g.setAttribute('woodShadow',new T.BufferAttribute(new Float32Array(edges.length),1));
    const m=add(frame,new T.Mesh(g,fur));
    g.boundingSphere=new T.Sphere(V(),960);
    const px=points.map(()=>V()),dx=V(),dy=V(),dz=V(),tmp=V();
    function bend(hip,sit,lie,raise,t,motion,side,balance,lag,ride){
      // Bend directions in polar coordinates, never shorten the chain.
      // The same arc can settle beside a haunch or unfurl to a high curl.
      const nested=smooth(sit+lie),s=L?1:-1,rad=PI/180;
      knots[0].set(hip.x,hip.y+8,hip.z-58);
      for(let i=1;i<=6;i++){
        const f=i/6,k=i-1;
        const u=clamp(1.10*(sit+lie)-.095*f);
        const shift=mix(u,smooth(u),.32);
        const high=clamp(raise*(1.39-.22*f))*(1-nested);
        const wave=sin((L?1.48:1.66)*t-2.33*f)+.19*sin(t*3.05-4.41*f);
        const low=[19,27,30,34,12,-15][k],wrap=[52,102,151,177,194,223][k];
        let az=s*rad*mix(mix(low,12-24*f,high),wrap-16*side,shift)
          +(.18*wave*motion+.23*lag+.084*balance)*f*(1-.54*nested);
        const curl=[42,62,81,108,143,182][k],rest=[-20,-15,-9,1,11,33][k];
        const elevate=mix(mix(rest,curl,high),[-26,-4,2,2,-5,-15][k],shift)
          +sin(PI*shift)*f*23;
        let el=rad*elevate+motion*f*(.073*cos(1.77*t-2.77*f)+.09*high*wave)
          +f*.147*lag+.064*side;
        if(ride){
          // Lift the plume clear before curling it over the open side of
          // the rim. The tip trails the hips by a fraction of a beat.
          const guard=ride.guard||0;
          const stem=ride.dir*rad*(7-11*f)+.07*wave;
          if(sit>0){
            // Express both endpoint tangents on the same side of the
            // vertical. Blending a 180 degree curl directly into the
            // relaxed tip would swing it through the rail in mid-turn.
            const tuck=clamp((sit-.077*f)/.918);
            const restAz=ride.dir*rad*mix([32,81,99,137,148,189][k],[3,17,38,82,139,172][k],guard);
            const restEl=rad*[56,30,5,-27,-64,-80][k]+.072*wave*f;
            const raised=clamp(.82*(1.39-.22*f));
            const highEl=rad*mix(rest,curl,raised)
              +motion*f*(.073*cos(1.77*t-2.77*f)+.09*raised*wave);
            az=mix(stem+(k>=3?ride.dir*PI:0),restAz+.094*wave*f,tuck);
            el=mix(k>=3?PI-highEl:highEl,restEl,tuck)+.153*sin(PI*tuck);
          }else az=mix(az,stem,ride.steady??1);
        }
        const prev=knots[i-1],len=[78,82,84,86,83,79][k];
        const floor=[58,70,76,77,62,40][k];
        const rise=max(floor-prev.y,len*sin(el));
        const reach=Math.sign(cos(el))*sqrt(max(0,len*len-rise*rise));
        knots[i].set(prev.x+sin(az)*reach,prev.y+rise,prev.z-cos(az)*reach);
      }
      for(let j=0;j<=rings;j++)curve.getPoint(j/rings,grid[j]);
      u.set(1,0,0);
      for(let j=0;j<=rings;j++){
        w.subVectors(grid[min(rings,j+1)],grid[max(0,j-1)]).normalize();
        v.crossVectors(u,w).normalize();u.crossVectors(w,v).normalize();
        for(let i=j*n;i<(j+1)*n;i++){
          const [x,z,y]=points[i];
          px[i].copy(grid[j]).addScaledVector(u,x).addScaledVector(v,z).addScaledVector(w,y);
        }
      }
      for(let k=0;k<edges.length;k+=3){
        const a=px[edges[k]],b=px[edges[k+1]],c=px[edges[k+2]];
        dz.crossVectors(dx.subVectors(b,a),dy.subVectors(c,a)).normalize();
        for(let l=k;l<k+3;l++){
          const i=edges[l],pt=px[i];
          tmp.subVectors(pt,grid[(i/n)|0]).normalize().lerp(dz,.73).normalize();
          normals.setXYZ(l,tmp.x,tmp.y,tmp.z);p.setXYZ(l,pt.x,pt.y,pt.z);
        }
      }
      p.needsUpdate=normals.needsUpdate=true;
      if(!g.attributes.coatBind)g.setAttribute('coatBind',p.clone());
    }
    return {bend,knots,mesh:m};
  })();
  const hip=V(),chest=V(),top=V(),mid=V(),ankle=V(),d=V();
  // Feet are planted in room coordinates. Body, head, legs and tail
  // share the same phase but have different amplitudes and lead times.
  function pose(t,q={}){
    const {sit=0,loaf=0,sleep=0,roll=0,wash=0,stretch=0,
      turn=0,jump=0,jumpPhase=.5,crouch=0,land=0}=q;
    const walk=q.pace||0,travel=q.forward||0;
    const phase=(q.footfall||0)*tau;
    const follow=travel*walk;
    const side=max(q.side||0,roll),lie=max(q.lie||0,loaf,side);
    const f=(u,v,w)=>u+(v-u)*sit+(w-u)*lie;
    const live=q.still?0:1,clock=t+(L?4.9:0);
    const air=clamp(jump),launch=air*(1-jumpPhase),reach=air*jumpPhase;
    const dip=max(crouch,land);
    const wave=q.swing||0;
    const weight=walk*wave,corner=q.corner||0;
    const transfer=q.transfer||0;
    const cycle=sin(clock*(L?2.51:2.19)),breath=live*cycle*(1-.54*walk);
    const cheek=sin(5.35*clock),groom=wash*cheek;
    const awake=1-sleep;
    const gaze=q.gaze??q.look??0;
    const shoulder=q.overShoulder??(gaze<0?-1:1);
    const angle=mix(gaze,shoulder*(1.34+.052*cos(2.6*t)),turn);
    const look=angle+wash*(.34+.12*cheek);
    const lift=(q.pitch??q.lift??0)*(1-.23*follow)-.29*wash+.07*groom+.09*launch-.15*reach;
    const bob=walk*(4.7*(q.beat||0)-2.2);
    const bind=follow*sin(phase-.19);
    const cant=.051*weight-.028*breath+.21*stretch;
    const tight=Number(q.tight||0);
    const heel=1.34*side+1.64*roll+.064*roll*sin(3.1*t);
    body.rotation.z=heel;
    body.position.set(108*sin(heel),112*(1-cos(heel))+8*roll+8*side-11*roll,0);
    hip.set(-7.8*weight-9*corner+3*transfer,f(220,108,111)-bob+1.6*breath-74*max(crouch,q.hipDip??land)+28*stretch
      -22*launch+17*reach,f(-117,-61,-121)+1.8*bind-29*stretch);
    chest.set(5.2*weight+7*corner+4*transfer+13*turn*shoulder,f(221,281,119)+bob+3.4*breath-67*dip+21*(q.press||0)
      -91*stretch+21*launch-18*reach+6*roll,
      f(109,64,107)+3.4*follow+6*air+9*wash);

    const rail=q.ride,perch=rail?.paws||0;
    const play=q.play,rear=play?.rear||0,carry=play?.carry||0;
    if(play){
      // Shift the pelvis over the planted hind toes. The shoulder girdle
      // follows an arc of constant spine length as the front paws unfold.
      const theta=1.29*rear;
      hip.z-=19*rear;hip.y-=9*rear;
      chest.z+=222*(cos(theta)-1)-19*rear;
      chest.y+=222*sin(theta)-9*rear;
      chest.z+=play.nuzzle||0;
      chest.x+=play.lean||0;
      chest.y+=17*carry;hip.y-=11*carry;
    }
    if(rail){
      hip.y+=rail.hip||0;chest.y+=rail.chest||0;
      hip.y-=6*sit;
      chest.z+=55*perch;chest.y-=23*perch;
    }
    ruff.position.copy(chest);ruff.position.z+=19;
    ruff.position.y-=26*smooth((roll-.24)/.45);
    ruff.position.x-=3*sin(PI*roll);
    ruff.rotation.set(.043*breath+.16*stretch,.18*look+.092*weight,-cant*.48);
    const rest=lie*(1-side),bow=3.2*breath-20*wash+8*groom-17*stretch-.7*bob-22*follow;
    head.position.set(chest.x*.71+10*corner+19*sin(look)+29*turn*shoulder,
      chest.y+f(129,135,101)+bow-44*sleep*rest+13*loaf,
      chest.z+f(62,39,74)+25*follow+18*stretch+12*wash-30*turn);
    const tilt=live*(.024*sin(1.75*clock)+.075*sin(.86*clock)*awake)+.105*wash+.08*groom;
    const faceRest=.19*rest+.17*stretch;
    head.rotation.set(-lift+faceRest-.018*breath+.029*follow*sin(phase*2-.35),look+.019*bind,tilt*(1-.55*walk)-.016*weight,'YXZ');
    if(play){
      head.rotation.z+=play.tilt||0;
      head.position.y+=play.nod||0;
      head.position.z-=rear*23;
      head.position.x+=play.rub||0;
    }
    if(side>0){
      // Roll the ribcage around its long axis, leaving the cheek resting
      // on the cushion. The eyes and nose then tip up with the belly.
      head.position.x=mix(head.position.x,-34+35*roll,side);
      head.position.y=mix(head.position.y,136+13*roll+2*breath+17*sin(PI*roll),side);
      head.position.z=mix(head.position.z,209+36*roll,side);
      head.rotation.set(mix(-lift+faceRest-.018*breath,-.64-.66*roll+.03*breath,side),
        mix(look,.05+.04*roll,side),mix(tilt-.022*weight,1.18+1.45*roll,side),'YXZ');
    }
    const blink=max(q.blink||0,sleep,smooth((groom-.62)*3)*.9);
    for(const {blink:b,bead,lid,s} of eyes){
      b.rotation.z=.18*s*(1-blink);bead.visible=blink<.76;
      bead.scale.y=max(.02,1-blink);lid.visible=!bead.visible;
    }
    for(const {ear,s} of ears){
      const flick=live*max(0,sin(1.87*clock+s*2.4))**28;
      ear.rotation.set(-.05*breath+.2*flick-.25*sleep,
        s*(.37+.28*flick+.1*sleep)-.29*look,
        s*(.11*flick-.32*sleep-.15*air-.03*cycle*live),'YXZ');
    }
    for(const leg of legs){
      const {front,s,foot}=leg;
      const toe=foot.position;
      const cleaning=front&&s===1?wash:0;
      top.copy(front?chest:hip);
      top.x+=s*(front?51:59-13*tight*sit);top.y-=front?23*sit:0;
      toe.set(s*(front?41:67+(22-27*tight)*sit),0,front?f(133,110,225)-97*loaf:f(-140,-28,-95));
      foot.rotation.set(0,.06*s,0);
      if(sit>0&&sit<1&&!front&&!side){
        const fold=smooth((sit-(s>0?.08:.38))/.48);
        toe.z+=112*(fold-sit);
        toe.y+=17*sin(PI*fold)**2;
        foot.rotation.x=.19*sin(PI*fold)**2;
      }
      const pad=q.pads?.[(front?2:0)+(s>0?1:0)];
      leg.air=pad?.air||0;leg.swat=front?rear:0;
      leg.slide=pad?pad.z*(front?.29:.235):0;
      if(pad){
        toe.x+=pad.x;toe.z+=pad.z;toe.y+=pad.y;
        foot.rotation.x=pad.pitch;foot.rotation.y+=pad.yaw;
        // Let the scapula travel with the paw. Keeping the upper joint
        // completely rigid exaggerates the angular swing of a short leg.
        top.z+=leg.slide;
        top.x+=pad.x*.235;
        top.y+=pad.y*.19+pad.air*(front?6.4:4.6)-s*(front?5.3:4.8)*weight;
      }
      if(front){
        toe.z+=143*stretch+123*air;
        toe.y+=air*(119-105*jumpPhase)+25*(q.press||0);
        foot.rotation.x+=.2*air;
      }else{
        toe.z-=37*stretch+107*air;
        toe.y+=air*(38+66*jumpPhase)+37*(q.hind||0);
        foot.rotation.x-=.72*air;
      }
      if(rail){
        if(front){
          toe.z+=138*perch;
          toe.y+=106*perch+56*sin(PI*perch);
          foot.rotation.x+=.14*perch;
          top.z+=8*perch;
        }
        // Independent take-off and touchdown curves. The leader accepts
        // weight first, then the other paw and finally the hindquarters.
        if(rail.pads){
          const p=rail.pads[(front?2:0)+(s===1?1:0)];
          toe.z=p.z;toe.y=p.y;foot.rotation.x=p.pitch;
          top.z+=(toe.z-(front?133:-140))*.27;
        }
      }
      if(side){
        const knead=roll*sin(clock*4.25+s)*8;
        toe.x=mix(toe.x,s*(front?43+18*roll:53+24*roll)+s*knead,side);
        toe.y=mix(toe.y,front?-9-23*roll:-15-8*roll,side);
        toe.z=mix(toe.z,front?226-149*roll+16*s:-135+38*roll+14*s,side);
        foot.rotation.x=mix(foot.rotation.x,front?-.74+roll*.86:.05-roll*.27,side);
      }
      if(cleaning){
        const up=smooth(wash),wipe=.5+.5*cheek;
        toe.x=mix(toe.x,99-41*wipe,up)+39*sin(PI*wash);
        toe.y=mix(toe.y,283+73*wipe,up);
        toe.z=mix(toe.z,235-39*wipe,up)+104*sin(PI*wash);
        foot.rotation.x-=1.5*up;foot.rotation.y-=.44*up;foot.rotation.z-=.25*up;
      }
      if(play){
        if(front){
          const paw=(s>0?play.pawR:play.pawL);
          if(rear){
            const k=clamp((rear-(s>0?.08:0))/(s>0?.92:1));
            toe.y+=k*(406+57*k+14*s);
            toe.z+=k*61+81*sin(PI*k);
            toe.x+=s*36*k;
            foot.rotation.x-=k*1.34;
            top.z+=k*34;
          }
          if(paw){
            toe.x+=paw[0];toe.y+=paw[1];toe.z+=paw[2];
            foot.rotation.x+=paw[3]||0;
            top.z+=.23*paw[2];top.x+=.16*paw[0];
            leg.air=max(leg.air,clamp(toe.y/54));
          }
        }
        if(carry){
          toe.y+=(front?81:58)*carry;
          toe.z+=(front?53:28)*carry;
          foot.rotation.x+=(front?.38:-.59)*carry;
        }
      }
      ankle.set(0,34,0).applyQuaternion(foot.quaternion).add(toe);
      // Hinge planes bear alternately forwards and backwards like a real
      // wrist and hock. This also keeps the paws planted while breathing.
      const dz=ankle.z-top.z,dy=ankle.y-top.y,dist=max(1,Math.hypot(dz,dy));
      const room=102**2-.25*dist**2;
      // Soft reach at full extension. Let the leg retain a slight bend
      // rather than snapping straight on the edge of the reach sphere.
      const bend=sqrt(.5*(room+Math.hypot(room,1140)));
      const arch=(front?-.71:.87)*58*Math.tanh(bend/75);
      mid.lerpVectors(top,ankle,.5);
      mid.x+=s*(front?2:9);
      mid.z-=arch*dy/dist;
      mid.y+=arch*dz/dist;
      mid.y=max(min(ankle.y+8,top.y),mid.y);
      if(!front){
        mid.x+=s*(13-14*tight)*sit;
        mid.z=mix(mid.z,-9,sit);mid.y=mix(mid.y,65,sit);
      }
      if(cleaning)mid.lerp(d.set(113,196,147),cleaning);
      if(lie){
        mid.z=mix(mid.z,front?99+65*side:mix(-51,-65,side),lie);
        mid.y=mix(mid.y,front?54-19*side:54,lie);
        mid.x+=s*(11-14*side)*lie;
        if(s<0){
          // Fold the two lower paws up against the belly before shifting
          // onto the flank. Leave the other pair free to curl.
          const tuck=side*(1-roll);
          const up=sin(PI*side);
          mid.x+=tuck*(front?14:23);
          mid.y+=up*17;
          top.x+=tuck*(front?7:24);
          toe.y+=up*(front?29:55);
          ankle.set(0,34,0).applyQuaternion(foot.quaternion).add(toe);
        }
      }
      if(roll){
        mid.x+=s*30*roll;
        mid.z=mix(mid.z,front?117:-87,roll);
      }
      if(stretch&&front){
        mid.z=mix(mid.z,168,stretch);mid.y=mix(mid.y,49,stretch);
      }
      if(front){
        mid.z-=9*leg.air;
        mid.y+=4*leg.air;
      }else{
        mid.z+=10*leg.air;
        mid.y+=8*leg.air;
      }
      leg.top.copy(top);leg.mid.copy(mid);
    }
    skin.animate(hip,chest,sit,lie,corner,walk);
    const raised=max((q.tail||0)*(1-lie),turn*.86,stretch*.61);
    tailRig.bend(hip,sit,lie,raised,clock,live*(1-.94*sleep),side,weight*-.61,q.tailLag||0,q.ride);
  }
  pose(0,{still:true});
  return {root,pose,head,ears,legs,tail:tailRig,body,skin};
}
