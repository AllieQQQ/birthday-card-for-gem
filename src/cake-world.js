function makeBirthdayCake(T) {
  const root = new T.Group(), tau = Math.PI * 2;
  const {sin,cos,sqrt,abs} = Math;
  function put(parent, geometry, material, x=0, y=0, z=0) {
    const m = new T.Mesh(geometry,material);
    parent.add(m); m.position.set(x,y,z);
    return m;
  }
  function paper(color, extra={}) {
    // A little of the printed colour survives in the shadows. The bright
    // marks on the fruit and the paper are brushwork, not glossy reflections.
    const mat=new T.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.21,
      emissiveMap:extra.map || null,...extra});
    mat.color.multiplyScalar(.76);
    return mat;
  }
  function ink(w,h,draw) {
    const sheet = document.createElement('canvas');
    sheet.width=w; sheet.height=h;
    draw(sheet.getContext('2d'),w,h);
    const map=new T.CanvasTexture(sheet);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy=4;
    return map;
  }
  // Sew rings with a shared seam normal. Per-vertex tints softly shade
  // the valleys, lower edges and the paper under the overhangs.
  function rings(n,rows,sample) {
    const p=[],uv=[],tint=[],idx=[],g=new T.BufferGeometry();
    for(let j=0;j<rows;j++) {
      for(let i=0;i<=n;i++) {
        const u=i/n, a=tau*u;
        const [r,y,q=1,dx=0,dz=0,s=u,v=j/(rows-1)] = sample(a,j);
        p.push(sin(a)*r+dx,y,cos(a)*r+dz);
        uv.push(s,v); tint.push(q,q,q);
        if(i<n && j<rows-1) {
          const b=(n+1)*j+i, c=b+n+1;
          idx.push(b,b+1,c,c,b+1,c+1);
        }
      }
    }
    for(const [name,values,size] of [['position',p,3],['color',tint,3],['uv',uv,2]])
      g.setAttribute(name,new T.Float32BufferAttribute(values,size));
    g.setIndex(idx); g.computeVertexNormals();
    const normals=g.attributes.normal;
    for(let j=0;j<rows;j++) {
      const b=j*(n+1),e=b+n;
      const v=new T.Vector3().fromBufferAttribute(normals,b)
        .add(new T.Vector3().fromBufferAttribute(normals,e)).normalize();
      normals.setXYZ(b,v.x,v.y,v.z); normals.setXYZ(e,v.x,v.y,v.z);
    }
    return g;
  }
  function repeat(g,mat,items) {
    const batch=new T.InstancedMesh(g,mat,items.length), temp=new T.Object3D();
    items.forEach(([x,y,z,a,s=1],i)=>{
      temp.position.set(x,y,z); temp.rotation.set(0,a,0);
      temp.scale.setScalar(s); temp.updateMatrix(); batch.setMatrixAt(i,temp.matrix);
    });
    root.add(batch); return batch;
  }
  // Thinned pigment along the folds. Each painted edge follows its own
  // paper pleat and fades into the next wash near the bottom.
  function paintedFolds(count) {
    return ink(count*52,384,(c,w,h)=>{
      const ground=c.createLinearGradient(0,0,0,h);
      ground.addColorStop(0,'#af8789');ground.addColorStop(.46,'#c09c95');
      ground.addColorStop(.82,'#cba69a');ground.addColorStop(1,'#b18b89');
      c.fillStyle=ground;c.fillRect(0,0,w,h);
      for(let k=0;k<=count;k++){
        const d=sin(k*2.627)*2.25,e=cos(3.54*k)*1.65;
        c.save();c.translate(k*52,0);
        c.beginPath();c.moveTo(0,0);c.lineTo(25,0);
        c.bezierCurveTo(23+d,127,29+e,203,26,h);c.lineTo(0,h);
        c.bezierCurveTo(3+e,206,-2+d,113,0,0);
        c.fillStyle=k%3===1?'#83556d24':'#8c606626';c.fill();
        c.fillStyle='#ffe8ce33';
        c.beginPath();c.moveTo(-3,42);c.bezierCurveTo(-8+d,110,-4,248,-5+e,361);
        c.quadraticCurveTo(2,330,1,241);c.quadraticCurveTo(-2,121,-3,42);c.fill();
        c.strokeStyle='#fce4d488';c.lineWidth=1.6;
        c.beginPath();c.moveTo(-1,85+d);c.bezierCurveTo(d,150,-1+e,214,-1,h-7);c.stroke();
        c.restore();
      }
    });
  }
  function collar(count) {
    return ink(count*84,144,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#bab8d9');g.addColorStop(.34,'#e2e1f5');
      g.addColorStop(.77,'#fff8f3');g.addColorStop(.93,'#fffbff');
      g.addColorStop(1,'#e4d7eb');
      c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let k=0;k<count;k++){
        c.save();c.translate(84*k,0);
        c.fillStyle='#afa8d243';c.beginPath();c.moveTo(36,0);
        c.quadraticCurveTo(44,118,38,144);c.quadraticCurveTo(53,136,52,0);c.fill();
        const v=sin(k*2)*3;
        c.strokeStyle='#ffffffda';c.lineWidth=4.2;c.lineCap='round';
        c.beginPath();c.moveTo(10,132+v);c.quadraticCurveTo(45,129-v,74,134);c.stroke();
        c.restore();
      }
    });
  }
  const lace=paper(0xfff9ff,{vertexColors:true,side:T.DoubleSide});
  const berries=[],creams=[];
  function tier(y,h,r,lobes,pleats,small) {
    const top=y+h;
    const cocoa=paper(0xffffff,{map:paintedFolds(pleats),vertexColors:true});
    const icing=paper(0xffffff,{map:collar(lobes),vertexColors:true,side:T.DoubleSide});
    // Slightly softened turns between each mountain and valley fold.
    const folds=[1,.99,.96,.84,.66,.53,.66,.84,.96,.99];
    const bands=[[0,.6],[.09,.88],[.26,1],[h-1.44,.94],[h-1,.61],[h-.3,.34]];
    const pleated=put(root,rings(pleats*10,bands.length,(a,j)=>{
      const k= Math.round(a/tau*pleats*10)%10;
      const [v,q]=bands[j], fold=folds[k];
      return [r-.39+.23*fold, y+v,q*(.72+.28*fold),0,0,a/tau,v/(h-.3)];
    }),cocoa);
    // Leave a permanent opening for the arched doorway. Its jamb overlaps
    // the cut edges, and the pleats occlude it naturally from the front.
    if(!small){
      const g=pleated.geometry, n=pleats*10, index=[];
      for(let j=0;j<bands.length-1;j++)for(let i=0;i<n;i++){
        if(j<3 && Math.abs(i+.5-n/2)<10)continue;
        const a=j*(n+1)+i,b=a+n+1;
        index.push(a,a+1,b,b,a+1,b+1);
      }
      g.setIndex(index);
    }
    const sleeve=[[r-.27,.09,.68],[r-.12,.024,.9],[r-.053,.015,.99],
      [r-.022,.058,1],[r-.02,.13,1],[r-.02,.7,.93],[r-.02,.95,.75],[r-.02,1,.63]];
    put(root,rings(lobes*20,sleeve.length,(a,j)=>{
      const [rad,d,q] = sleeve[j];
      const lift=small?0:.34*Math.exp(-Math.pow((a-Math.PI)*6.9,2));
      const drop=.63+.49*sqrt(.5+.5*cos(lobes*a))+.068*cos(.5*lobes*a)-lift;
      return [rad,top-.12-(1-d)*drop,.22+.78*q,0,0,a/tau,d];
    }),icing);
    // A softly shadowed hem and die-cut flowers along both paper rims.
    const rim=a=>r+.01+.225*sqrt(.5+.5*cos(lobes*a));
    const edge=[[.82,-.155,.55],[.984,-.15,.78],[1,-.108,.95],[1,-.022,1],[.994,0,1]];
    put(root,rings(lobes*18,edge.length,(a,j)=>{
      const [f,dy,q]=edge[j];
      return [rim(a)*f,top+dy,q];
    }),lace);
    const cover=ink(1024,1024,(c,w)=>{
      c.translate(w/2,w/2); c.scale(w/2/(r+.25),-w/2/(r+.25));
      c.fillStyle='#f8f5ff'; c.fillRect(-6,-6,12,12);
      function hole(x,z,size,flower) {
        c.save();c.translate(x,z);
        c.shadowColor='#ffffff';c.shadowBlur=2;c.shadowOffsetY=2;
        c.fillStyle='#d8bed1'; c.beginPath();
        if(flower) for(let k=0;k<5;k++){
          const a=k*tau/5,xx=sin(a)*size*.6,zz=cos(a)*size*.6;
          c.moveTo(xx,zz);c.arc(xx,zz,.57*size,0,tau);
        }
        else c.ellipse(0,0,size*.97,size*1.07,.25,0,tau);
        c.fill();c.restore();
      }
      for(let k=0;k<lobes;k++){
        hole(0,r-.005,.106,true);
        for(const s of [-1,1]) {
          hole(s*.244,r-.049,.054);
          hole(s*.416,r-.122,.04);
        }
        c.rotate(tau/lobes);
      }
      if(!small) {
        const g=c.createRadialGradient(0,0,2.41,0,0,3.23);
        g.addColorStop(0,'#805052ac'); g.addColorStop(.25,'#97555c65');
        g.addColorStop(1,'#a3686500'); c.fillStyle=g;
        c.fillRect(-4,-4,8,8);
      }
      // Contact shadows on the disk match the placement of each decoration.
      const shadow=(x,z,rx,rz)=>{
        c.save(); c.translate(x,z); c.scale(rx,rz);
        const g=c.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,'#853638ac');g.addColorStop(.62,'#aa606443');
        g.addColorStop(1,'#ca7a7400');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
      };
      if(small){
        shadow(0,2.12,1.55,.45);
        for(const x of [-1.47,-.49,.49,1.47])shadow(x,abs(x)<1?-.31:.07,.62,.62);
      }
      const count=small?10:20;
      for(let i=0;i<count;i++){
        if(small&&i===0)continue;
        const a=small ? Math.PI+(i-5)*tau*.0875 : i*tau/count,dist=small?2.04:3.68;
        const x=sin(a)*dist,z=cos(a)*dist;
        const scale=(small?.93:1)*(1+.025*sin(i*42));
        (i%2?berries:creams).push([x,top-.012,z,a+.065*cos(4*i),scale]);
        shadow(x,z,.84*scale,.67*scale);
      }
    });
    const disk=rings(lobes*18,2,(a,j)=>{
      // Stitch inward to give the top its upward-facing winding.
      const d=.994*rim(a)*(1-j),u=d/(r+.25)*.5;
      return [d,top,1,0,0,.5+u*sin(a),.5+u*cos(a)];
    });
    put(root,disk,paper(0xffffff,{map:cover}));
  }
  tier(.01,3.29,4.65,20,40,false);
  tier(3.3,3.05,2.65,12,24,true);
  // A hand-piped helical flute curls gently away at the tip.
  const whip=[[0,0,0],[.47,0,0],[.57,.085,.0],[.607,.23,.01],
    [.58,.39,.025],[.52,.57,.05],[.41,.74,.077],[.32,.88,.068],
    [.258,1,.016],[.19,1.105,-.065],[.114,1.192,-.169],[.044,1.255,-.27],[.001,1.285,-.328]];
  const meringue=rings(42,whip.length,(a,j)=>{
    const [r,y,dx]=whip[j];
    const ridge=cos(7*(a-y*1.95));
    return [r*(.91+.12*ridge),y,(j<2?.75:.965)+.035*ridge,dx,.04*sin(y*4),
      (a-y*1.95)/tau,y/1.285];
  });
  // Wrap the painted lilac shadows into the grooves of the cream.
  const piped=ink(7*96,192,(c,w,h)=>{
    c.fillStyle='#fffaff';c.fillRect(0,0,w,h);
    for(let k=0;k<7;k++){
      c.save();c.translate(96*k,0);
      c.fillStyle='#cec4e75e';
      c.beginPath();c.moveTo(36,0);c.bezierCurveTo(26,83,22,144,31,h);
      c.lineTo(60,h);c.quadraticCurveTo(68,105,59,0);c.fill();
      c.strokeStyle='#b4a6d972';c.lineWidth=6+sin(k*8);
      c.beginPath();c.moveTo(46,0);c.bezierCurveTo(44,37,53,135,45,h);c.stroke();
      c.restore();
    }
  });
  piped.wrapS=T.RepeatWrapping;
  repeat(meringue,paper(0xffffff,{map:piped,vertexColors:true}),creams);
  const berryPrint=ink(512,640,(c,w,h)=>{
    c.fillStyle='#fff6ef';c.fillRect(0,0,w,h);
    const outline=new Path2D('M104 616 C40 601 23 542 28 456 C32 342 80 185 162 88 '+
      'Q214 22 258 24 Q312 25 358 95 C435 193 490 362 483 483 '+
      'Q485 600 404 616 Q239 623 104 616Z');
    const red=c.createLinearGradient(0,0,0,h);
    red.addColorStop(0,'#ffa19e');red.addColorStop(.33,'#f57c83');
    red.addColorStop(.86,'#df5f6d');red.addColorStop(1,'#cb5161');
    c.fillStyle=red;c.fill(outline);
    c.lineWidth=16;c.strokeStyle='#b4435c';c.stroke(outline);
    c.fillStyle='#ffc8b752';
    c.fill(new Path2D('M81 359 Q111 193 197 115 Q247 65 291 92 C196 142 148 292 81 359Z'));
    c.fillStyle='#b9294f30';
    c.fill(new Path2D('M60 527 Q270 601 424 495 Q454 465 464 411 Q481 591 388 605 '+
      'L126 608 Q82 602 60 527Z'));
    c.strokeStyle='#ffe4d2cb';c.lineWidth=11;c.lineCap='round';
    c.beginPath();c.moveTo(160,160);c.quadraticCurveTo(194,96,232,82);c.stroke();
    const seed=new Path2D('M-22 12 C-21 -14 -9 -33 1 -33 C17 -31 26 4 24 17 Q20 34 -4 33 Q-24 32 -22 12Z');
    for(const [x,y] of [[256,165],[176,310],[333,306],[113,454],[254,448],[393,456]]) {
      c.save();c.translate(x,y);c.rotate((256-x)*.0015);
      c.lineWidth=6;c.strokeStyle='#b94255aa';c.stroke(seed);
      c.fillStyle='#fff4df';c.fill(seed);
      c.restore();
    }
  });
  const fruit=[[0,0],[.34,0],[.484,.048],[.539,.15],[.557,.292],
    [.538,.496],[.48,.726],[.401,.928],[.301,1.108],[.19,1.238],[.097,1.302],[.001,1.326]];
  const berry=rings(30,fruit.length,(a,j)=>{
    const [r,y]=fruit[j];
    return [r,y,j<3?.68:.78+.22*abs(cos(a)),0,-.36*cos(a)*r,.5+r*sin(a)/1.13,y/1.33];
  });
  repeat(berry,paper(0xffffff,{map:berryPrint,vertexColors:true}),berries);
  function chocolateSign() {
    // Match the hand-lettered Gem on the paper card, including the curled G.
    const face=ink(768,384,(c,w,h)=>{
      c.translate(w/2,h/2);c.scale(5.65,5.12);
      const chocolate=c.createLinearGradient(0,-38,0,38);
      chocolate.addColorStop(0,'#a26a58');chocolate.addColorStop(1,'#6c3e3a');
      c.fillStyle=chocolate;c.fillRect(-70,-40,140,80);
      c.lineWidth=1.35;c.strokeStyle='#d19277';
      c.stroke(new Path2D('M-63 19 Q-64 -4 -63 -21 Q-63 -30 -55 -31 Q-23 -33 54 -31 '+
        'Q63 -31 63 -20 L63 22 Q63 32 55 32 L-55 32 Q-64 32 -63 19Z'));
      c.fillStyle='#f2bb9840';
      c.fill(new Path2D('M-59 -11 Q-61 -28 -53 -28 Q-11 -30 29 -27 Q-8 -24 -46 -23 Q-56 -23 -59 -11Z'));
      c.fillStyle='#4d263f40';
      c.fill(new Path2D('M-30 29 Q40 28 55 23 Q59 21 60 13 Q62 28 54 29Z'));
      const script=new Path2D('M25 13 C34 2 26 -2 16 4 C5 10 -3 29 5 33 C11 36 21 27 26 20 '+
        'M18 22 Q24 20 31 20 M26 21 C23 35 17 46 10 46 C2 45 12 37 22 34 Q28 32 33 27 '+
        'C40 26 46 17 41 17 C34 17 26 34 36 34 Q43 34 50 19 '+
        'M51 18 L46 34 C50 26 57 16 60 18 Q63 19 56 34 C62 23 68 16 71 18 C74 20 65 31 69 34 Q72 36 81 26');
      c.lineWidth=3.2;c.lineCap=c.lineJoin='round';
      c.fillStyle=c.strokeStyle='#fff5df'; c.shadowColor='#3b1917'; c.shadowOffsetY=6;c.shadowBlur=4;
      for(const x of [-49.5,49.5]){
        c.beginPath();
        for(let i=0;i<10;i++) {
          const a=i*tau/10, len=i%2?5.1:9.6;
          c.lineTo(x+sin(a)*len,-cos(a)*len);
        }
        c.closePath(); c.fill();
      }
      c.translate(-38,-23);c.scale(.94,1);c.stroke(script);
    });
    const shape=new T.Shape(),x=1.15,y=.594,r=.158;
    shape.moveTo(-x+r,-y);shape.lineTo(x-r,-y);shape.quadraticCurveTo(x,-y,x,-y+r);
    shape.lineTo(x,y-r);shape.quadraticCurveTo(x,y,x-r,y);shape.lineTo(-x+r,y);
    shape.quadraticCurveTo(-x,y,-x,y-r);shape.lineTo(-x,-y+r);shape.quadraticCurveTo(-x,-y,-x+r,-y);
    const slab=new T.ExtrudeGeometry(shape,{depth:.16,bevelThickness:.052,bevelSize:.05,bevelSegments:3});
    const p=slab.attributes.position,uv=slab.attributes.uv;
    for(let i=0;i<p.count;i++) uv.setXY(i,.5+p.getX(i)/(2*x),.5+p.getY(i)/(2*y));
    put(root,slab,[paper(0xffffff,{map:face}),paper(0x975543)],0,6.98,2.02);
  }
  chocolateSign();
  const wax=paper(0xfff2d8), wick=paper(0x542331);
  function striped(color) {
    return paper(0xffffff,{map:ink(256,512,(c,w,h)=>{
      c.fillStyle='#fffbfd';c.fillRect(0,0,w,h);
      c.save();c.transform(1,-.5,0,1,0,0);
      c.fillStyle=color;
      for(let y=-64;y<h+160;y+=128){
        const bend=4*sin(.11*y);
        c.beginPath();c.moveTo(0,y);c.bezierCurveTo(98,y+bend,146,y-3,w,y);
        c.lineTo(w,y+62);c.quadraticCurveTo(139,y+69+bend,0,y+62);c.fill();
        c.strokeStyle='#fffcf978';c.lineWidth=3;
        c.beginPath();c.moveTo(13,y+6);c.quadraticCurveTo(140,y+5+bend,210,y+7);c.stroke();
      }
      c.restore();
      c.fillStyle='#fff7dc5e';
      c.fill(new Path2D('M217 11 Q229 68 226 311 Q223 435 219 471 Q207 234 217 11Z'));
      c.strokeStyle='#ffffffa0';c.lineCap='round';c.lineWidth=3;
      c.beginPath();c.moveTo(219,55);c.quadraticCurveTo(220,143,218,266);c.stroke();
    })});
  }
  const wrappers=[striped('#ee7ca0'),striped('#7ed5ec')];
  const glowTexture=ink(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#fff0bb');g.addColorStop(.22,'#ffbc40aa');
    g.addColorStop(.54,'#ff96463d');g.addColorStop(1,'#ffb84800');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  const taper=[[0,.01],[.087,.127],[.211,.196],[.345,.183],[.54,.1],[.69,.029],[.775,.001]];
  const drop=rings(20,taper.length,(a,j)=>{
    const [y,r]=taper[j]; return [r,y,1,.074*y*y];
  });
  const outer=new T.MeshBasicMaterial({color:0xffac2c,transparent:true,opacity:.87,depthWrite:false});
  const heart=new T.MeshBasicMaterial({color:0xfff7c3});
  const flames=[];
  for(const [i,x] of [-1.47,-.49,.49,1.47].entries()) {
    const inner=abs(x)<1,z=inner?-.31:.07,h=inner?3.24:2.82,top=6.35+h;
    put(root,new T.CylinderGeometry(.292,.292,h,32,1,true),wrappers[i%2],x,6.35+h*.5,z);
    put(root,new T.CylinderGeometry(.27,.293,.056,32),wax,x,top,z);
    put(root,new T.CylinderGeometry(.016,.022,.166,8),wick,x,top+.102,z).rotation.z=.19;
    const light=new T.Group();
    light.position.set(x-.016,top+.105,z);root.add(light);
    const out=put(light,drop,outer),core=put(light,drop,heart,0,.016,0);
    core.scale.set(.65,.68,.65); out.renderOrder=2;
    core.material=heart;out.material.side=T.DoubleSide;
    core.position.z=.088;
    const glow=new T.Sprite(new T.SpriteMaterial({map:glowTexture,transparent:true,depthWrite:false}));
    light.add(glow);glow.position.y=.29;glow.renderOrder=1;
    flames.push({light,glow});
  }
  // One localized warm bounce allows the entire candle group to go dark
  // without rebuilding the renderer's light program on each wish.
  const bounce=new T.PointLight(0xffbc62,2,4,1.65);
  bounce.position.set(0,9.78,.24);root.add(bounce);
  let burning=true,strength=1,prev;
  function update(t) {
    const dt=prev===undefined?0:Math.min(.1,Math.max(0,t-prev));prev=t;
    strength=Math.min(1,Math.max(0,strength+dt*(burning?2.9:-4.5)));
    flames.forEach(({light,glow},i)=>{
      const f=t*6.3+2.4*i;
      light.visible=strength>0;
      const sway=.09*sin(f)+.04*sin(f*2.33);
      light.rotation.z=sway+(1-strength)*.7;
      light.scale.set(.92-sway*.26,1+sway,.97).multiplyScalar(strength);
      glow.scale.setScalar(2.72+.22*sin(f));
      glow.material.opacity=.78+sin(f)*.13;
    });
    bounce.intensity=(2.55+.18*sin(t*7.4))*strength;
  }
  function wish() {burning=!burning;return burning}
  update(0);
  return {root,update,wish};
}
