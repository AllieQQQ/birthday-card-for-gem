  // A single transparent batch. The sewn line stays in the plane of the
  // constellation, while each point turns to face the lens at its own depth.
  let nightSky=null;
  function showConstellation(k,time){
    if(k<=0){if(nightSky)nightSky.mesh.visible=false;return}
    nightSky??=makeConstellation();
    nightSky.mesh.visible=true;
    nightSky.draw(k,time,reduced.matches);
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
    const dust=[[-.69,.18,-.11,.081],[.58,.31,.14,.059],[.83,-.12,-.25,.097],
      [-.52,.43,.08,.057],[-.48,-.09,-.26,.055],[.45,-.28,.15,.073]];
    let seed=4527;
    const rand=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let i=0;i<46;i++){
      const x=rand()*2.33-.98,y=rand()*1.29-.73,z=rand()*.81-.51;
      if(hypot(x,y)<.46||y<-.34&&x<.5)continue;
      dust.push([x,y,z,.021+.034*rand()]);
    }
    const count=dust.length+end*2+1,geo=new T.BufferGeometry(),indices=[];
    const xyz=new T.BufferAttribute(new Float32Array(12*count),3);
    const uv=new T.BufferAttribute(new Float32Array(8*count),2);
    const rgba=new T.BufferAttribute(new Float32Array(16*count).fill(1),4);
    for(let i=0;i<count;i++){
      const j=i*4,line=i>=dust.length&&i<dust.length+end;
      const node=i-dust.length-end;
      const star=i<6||node>=0&&(node%3===0||node===5||node===7);
      const u=line?.25:star?0:.5,v=line?.03125:.5,h=line?.4375:.5;
      uv.setXY(j,u,v);uv.setXY(j+1,u+.5,v);uv.setXY(j+2,u+.5,v+h);uv.setXY(j+3,u,v+h);
      indices.push(j,j+1,j+2,j,j+2,j+3);
    }
    geo.setAttribute('position',xyz);geo.setAttribute('uv',uv);
    geo.setAttribute('color',rgba);geo.setIndex(indices);
    const ink=new T.MeshBasicMaterial({map:atlas,transparent:true,vertexColors:true,
      side:T.DoubleSide,depthWrite:false,forceSinglePass:true});
    const mesh=new T.Mesh(geo,ink);
    mesh.position.set(-.82,3.29+2.115,-.61);mesh.rotation.y=.354;
    mesh.frustumCulled=false;mesh.raycast=()=>{};house.scene.add(mesh);
    const face=new T.Quaternion(),across=S.V(),above=S.V();
    let n;
    function stamp(x,y,z,r,alpha){
      for(let j=0;j<4;j++,n++){
        const a=j===0||j===3?-r:r,b=j<2?-r:r;
        xyz.setXYZ(n,x+across.x*a+above.x*b,y+across.y*a+above.y*b,z+across.z*a+above.z*b);
        rgba.setW(n,alpha);
      }
    }
    function draw(k,time,quiet){
      n=0;ink.opacity=k;
      mesh.getWorldQuaternion(face).invert().multiply(cam.quaternion);
      across.set(1,0,0).applyQuaternion(face);above.set(0,1,0).applyQuaternion(face);
      const sec=quiet?0:time;
      for(let i=0;i<dust.length;i++){
        const [x,y,z,r]=dust[i],w=.5+.5*sin(i*2.4+sec*(1.2+.29*(i%5)));
        stamp(x,y+.022*sin(i+sec*.69),z,r*(.7+.36*w),.31+.57*w);
      }
      const pen=quiet?end:clamp((time-.36)/2.78)*end;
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
        quiet?0:1-smooth(3.14,3.65,time));
      xyz.needsUpdate=rgba.needsUpdate=true;
    }
    return {mesh,draw};
  }
