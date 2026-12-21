  // The thread and portraits stay in the plane of the constellation.
  // Each point turns to face the lens at its own depth.
  let nightSky=null;
  function showConstellation(k,time,order){
    if(k<=0){if(nightSky)nightSky.mesh.visible=false;return}
    nightSky??=makeConstellation();
    nightSky.mesh.visible=true;
    nightSky.draw(k,time,reduced.matches,order);
  }
  // One painted plane keeps the couple and both cats on the same cue. The
  // outlines are rasterised only once, even when the scene is replayed.
  function makeStarPortrait(){
    const paper=document.createElement('canvas');
    paper.width=1536;paper.height=512;
    const p=paper.getContext('2d');
    p.translate(768,256);p.lineCap=p.lineJoin='round';
    const ivory='#fff1be',gold='#ffd581',rose='#ffb5a1',blue='#d3eaff';
    const ink='#37344e',hair='#514359',ivoryCoat='#514352';
    function at(x,y,angle,scale,draw){
      p.save();p.translate(x,y);p.rotate(angle*PI/180);p.scale(scale,scale);
      draw();p.restore();
    }
    function line(d,w=6.6,color=ivory,fill=null){
      const path=new Path2D(d);
      if(fill){p.fillStyle=fill;p.fill(path)}
      p.shadowColor=color===blue?'#87ceff':color===rose?'#ff926e':'#ffae44';
      p.shadowBlur=8;
      if(w){p.strokeStyle=color;p.lineWidth=w;p.stroke(path)}
      else{p.fillStyle=color;p.fill(path)}
      p.shadowBlur=0;
    }
    const silhouette=(d,fill=ink,w=6.6,color=ivory)=>line(d,w,color,fill);
    const solid=(d,color)=>line(d,0,color);
    function star(x,y,r,angle){
      at(x,y,angle,r/20,()=>solid('M-3-17Q0-23 3-17L7-9 17-7Q23-6 18-1L11 6 12 16Q12 22 7 19L0 15 -9 19Q-14 21-13 15L-12 6 -19-1Q-23-6-17-7L-7-9Z',gold));
    }
    function ribbon(x,y,s){
      at(x,y,-4,s,()=>{
        silhouette('M0-4C-23-19-36-27-33-2C-34 18-29 21-1 6C23 18 35 27 33-1C34-22 27-22 0-4Z','#9a5356',5.6,rose);
        solid('M-6 0a6 6 0 1 1 12 0a6 6 0 1 1-12 0',rose);
      });
    }
    // The same sole-to-crown ratio as the two wooden figures, before
    // adding the star-tipped party hat, ribbon and topknot.
    const ratio=homeSize.girlCm/homeSize.boyCm;
    at(-73,163-305,0,1,()=>{
      silhouette('M-34 211L-35 292Q-36 305-24 305H-16Q-5 305-5 292L0 244L6 293Q6 305 17 305H23Q36 305 35 292L34 222Z');
      silhouette('M-21 105Q-58 122-58 185C-59 216-32 212-31 191L-29 160L-41 221Q0 230 39 221L31 154Q37 180 68 202Q91 208 82 184Q54 166 49 135Q43 114 21 106Z',ivoryCoat);
      line('M-36 196Q1 204 34 196',5,gold);
      at(4,62,7,1,()=>{
        silhouette('M-65 14C-75-31-43-62-5-62C36-64 69-34 67 7Q66 32 44 47Q8 70-27 56Q-59 41-65 14Z',hair);
        line('M-61 26Q-47 26-35 16Q-35 31-45 38Q-24 39-15 28Q0 46 25 38L18 25Q42 41 57 28',5.3);
        at(-23,-53,-19,1,()=>{
          silhouette('M-33 4Q-37 2-31-8L-4-63Q0-71 4-63L33-6Q39 4 32 5Q0 14-33 4Z','#644555',5.8);
          line('M-23-25Q-2-18 21-25',5.1,gold);
          star(0,-68,15,10);
        });
      });
    });
    at(70,163-305*ratio,0,ratio,()=>{
      silhouette('M-32 230L-30 291Q-30 309-8 303L-5 234Z');
      silhouette('M8 238L11 302Q39 309 35 290L30 236Z');
      silhouette('M-19 118Q-39 146-80 156Q-99 174-72 183Q-42 180-27 162Q-38 202-67 237Q-3 261 68 237Q31 179 33 153C46 149 79 122 89 84Q94 62 78 62Q65 63 64 80Q39 121 11 120Z',ivoryCoat);
      line('M-31 169Q0 176 36 167',5.5,rose);ribbon(3,172,.73);
      at(-5,62,-14,1,()=>{
        silhouette('M-60 27C-84-26-46-62 0-62C43-62 78-25 62 22C48 67-38 79-60 27Z',hair);
        line('M-53 35Q0 69 52 35M-10-43Q-14-12-46 7M1-43Q10-18 41-4M-5-29Q-13-1-31 16',5);
        at(-6,-55,5,1,()=>{
          silhouette('M-27 4C-51-51 43-60 30 0Q2 14-27 4Z',hair,5.9);
          ribbon(0,1,.83);
        });
      });
    });
    at(4,54,13,.86,()=>{
      silhouette('M-17 0Q-15-12-6-11L1-10Q12-14 16-5Q21 5 10 11Q6 13 0 10Q-14 15-17 0Z','#ffda8e',4.1,'#fff9df');
      line('M-3-9Q-10-1 2 4L8 2',3.6,'#c3895b');
    });
    star(154,-75,22,12);
    for(const [x,y,s] of [[202,-105,.77],[196,-55,.5]])
      at(x,y,0,s,()=>solid('M0-17Q2-2 13 0Q2 2 0 17Q-2 2-13 0Q-2-2 0-17',ivory));
    for(const side of [-1,1]){
      const leo=side<0,col=leo?blue:gold;
      at(576*side,-50,-5.73*side,1,()=>{
        silhouette('M0 90C-76 90-123 47-99-20L-104-94Q-104-105-94-98L-43-64Q0-78 43-64L94-98Q104-105 104-94L99-20C123 47 76 90 0 90Z',ink,7.5,col);
        line('M-67 2Q-49 26-30 2M30 2Q49 26 67 2M-19 43Q-8 53 0 38Q8 53 19 43M-7 31H7L0 38Z',7,col);
        line('M-72 32L-139 23M-73 48L-134 62M72 32L139 23M73 48L134 62',7,col);
        line(leo?'M-35-64L-28-38M0-70V-32M35-64L28-38':'M-80-63L-65-46M80-63L65-46',7,col);
      });
    }
    const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;
    const layer=new T.Mesh(new T.PlaneGeometry(1.536,.512),
      new T.MeshBasicMaterial({map,transparent:true,alphaTest:.025,side:T.DoubleSide,forceSinglePass:true}));
    layer.position.z=.007;layer.raycast=()=>{};
    return layer;
  }
  function makeConstellation(){
    // Two soft star stamps and a narrow strip of gold thread, with a margin
    // for filtering between them at small projected sizes.
    const sheet=document.createElement('canvas');
    sheet.width=sheet.height=512;
    const c=sheet.getContext('2d');
    for(const x of [128,384]){
      c.save();c.translate(x,128);
      const glow=c.createRadialGradient(0,0,2,0,0,120);
      for(const [u,tone] of [[0,'#fffef1'],[.11,'#fff8bd'],[.19,'#ffd369c9'],
        [.34,'#ffb43868'],[.64,'#ff9c3222'],[1,'#ff983100']])glow.addColorStop(u,tone);
      c.fillStyle=glow;c.fillRect(-122,-122,244,244);
      if(x===128){
        c.scale(.78,1);
        c.beginPath();c.moveTo(0,-91);
        for(let i=0;i<4;i++){
          c.bezierCurveTo(7,-18,10,-10,91,0);
          c.rotate(PI/2);
        }
        c.closePath();c.fillStyle='#fffdeb';c.fill();
      }
      c.restore();
    }
    const thread=c.createLinearGradient(0,272,0,496);
    for(const u of [0,1]){
      thread.addColorStop(u,'#ff932600');
      thread.addColorStop(.25+.5*u,'#ffbd493e');
      thread.addColorStop(.438+.124*u,'#ffda7bc6');
    }
    thread.addColorStop(.5,'#fff9dc');
    c.fillStyle=thread;c.fillRect(0,272,512,224);
    const atlas=new T.CanvasTexture(sheet);atlas.colorSpace=T.SRGBColorSpace;

    const knots=[[0,-.299],[-.207,-.131],[-.344,.029],[-.349,.159],
      [-.264,.255],[-.132,.26],[0,.16]];
    for(let i=5;i>=0;i--)knots.push([-knots[i][0],knots[i][1]]);
    const end=knots.length-1;
    const dust=[[-.77,.23,-.11,.081],[.58,.31,.14,.059],[.83,-.12,-.25,.097],
      [-.52,.43,.08,.057],[-.48,-.09,-.26,.055],[.45,-.28,.15,.073]];
    let seed=4527;
    const rand=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let i=0;i<46;i++){
      const x=rand()*2.33-.98,y=rand()*1.29-.73,z=rand()*.81-.51;
      if(hypot(x,y)<.46||abs(x)<.8&&abs(y-.05)<.18||y<-.34&&x<.5)continue;
      dust.push([x,y,z,.021+.034*rand()]);
    }
    // Reuse the star atlas for a soft pool of light and a short glint at
    // each outer ear and the star she is pointing at.
    const lights=[[-.576,.05,-.673,.164],[0,0,.154,.075],[.576,.05,.673,.164]];
    const bloom=dust.length+end*2+1,glints=bloom+lights.length;
    const count=glints+lights.length,geo=new T.BufferGeometry(),indices=[];
    const xyz=new T.BufferAttribute(new Float32Array(12*count),3);
    const uv=new T.BufferAttribute(new Float32Array(8*count),2);
    const rgba=new T.BufferAttribute(new Float32Array(16*count).fill(1),4);
    for(let i=0;i<count;i++){
      const j=i*4,line=i>=dust.length&&i<dust.length+end;
      const node=i-dust.length-end;
      const star=i<6||i>=glints||node>=0&&node<=end&&(node%3===0||node===5||node===7);
      const u=line?.25:star?0:.5,v=line?.03125:.5,h=line?.4375:.5;
      uv.setXY(j,u,v);uv.setXY(j+1,u+.5,v);uv.setXY(j+2,u+.5,v+h);uv.setXY(j+3,u,v+h);
      indices.push(j,j+1,j+2,j,j+2,j+3);
    }
    geo.setAttribute('position',xyz);geo.setAttribute('uv',uv);
    geo.setAttribute('color',rgba);geo.setIndex(indices);
    const ink=new T.MeshBasicMaterial({map:atlas,transparent:true,vertexColors:true,
      side:T.DoubleSide,depthWrite:false,forceSinglePass:true});
    const mesh=new T.Mesh(geo,ink);
    mesh.position.set(-.79,3.29+2.115,-.61);mesh.rotation.y=.19;
    mesh.frustumCulled=false;mesh.raycast=()=>{};house.scene.add(mesh);
    const portrait=makeStarPortrait();
    portrait.renderOrder=1;mesh.add(portrait);
    const face=new T.Quaternion(),across=S.V(),above=S.V();
    let n;
    function stamp(x,y,z,r,alpha){
      for(let j=0;j<4;j++,n++){
        const a=j===0||j===3?-r:r,b=j<2?-r:r;
        xyz.setXYZ(n,x+across.x*a+above.x*b,y+across.y*a+above.y*b,z+across.z*a+above.z*b);
        rgba.setW(n,alpha);
      }
    }
    function draw(k,time,quiet,order){
      n=0;ink.opacity=k;
      mesh.position.x=-.79-.06*order*narrow();
      mesh.getWorldQuaternion(face).invert().multiply(cam.quaternion);
      across.set(1,0,0).applyQuaternion(face);above.set(0,1,0).applyQuaternion(face);
      const sec=quiet?0:time;
      for(let i=0;i<dust.length;i++){
        const [x,y,z,r]=dust[i],w=.5+.5*sin(i*2.4+sec*(1.2+.29*(i%5)));
        stamp(x,y+.022*sin(i+sec*.69),z,r*(.7+.36*w),.31+.57*w);
      }
      const start=.36,duration=2.78,closed=start+duration;
      const pen=quiet?end:clamp((time-start)/duration)*end;
      for(let i=0;i<end;i++){
        const [x,y]=knots[i],dx=knots[i+1][0]-x,dy=knots[i+1][1]-y;
        const width=.015/hypot(dx,dy),u=clamp(pen-i);
        for(let j=0;j<4;j++,n++){
          const v=j===1||j===2?u:0,w=j<2?-width:width;
          xyz.setXYZ(n,x+dx*v-dy*w,y+dy*v+dx*w,0);rgba.setW(n,.88);
        }
      }
      for(let i=0;i<end;i++){
        const [x,y]=knots[i],lit=quiet?1:smooth(i-.42,i+.08,pen);
        const pulse=quiet?0:.1*sin(2.31*sec+i*1.8)+.32*(1-smooth(0,.81,pen-i));
        stamp(x,y,.003,(i%3?.069:.096)*(1+pulse),lit);
      }
      const j=min(end-1,Math.floor(pen)),a=knots[j],b=knots[j+1];
      stamp(mix(a[0],b[0],pen-j),mix(a[1],b[1],pen-j),.006,.108,
        quiet?0:1-smooth(closed,closed+.51,time));

      // Let the heart close, then bring all four silhouettes into focus
      // together. Mirror the group when they swap seats on the bed.
      const age=time-closed-.26;
      const appear=quiet?1:smooth(.08,1.22,age);
      const rise=-.008-(quiet?0:.044*(1-smooth(0,1.38,age)));
      portrait.visible=appear>0;
      portrait.material.opacity=k*appear;
      portrait.position.y=rise;portrait.scale.x=order;
      const haze=quiet?0:smooth(0,.48,age)*(1-smooth(.48,1.27,age));
      const wink=quiet?0:smooth(.63,1.04,age)*(1-smooth(1.04,1.72,age));
      for(const [x,y] of lights)stamp(order*x,y+rise,.009,.19+.07*appear,.48*haze);
      for(const [,,x,y] of lights)stamp(order*x,y+rise,.01,.062*wink,wink);
      xyz.needsUpdate=rgba.needsUpdate=true;
    }
    return {mesh,draw};
  }
