function insideCard(T,stage,exit,reduced){
  const get=s=>stage.querySelector(s),canvas=get('.dream');
  const stick=get('.stick'),knob=stick.firstElementChild,action=get('.story-do');
  const downButton=get('.story-down');
  const {atan2,sin,cos,PI,hypot,min,max,abs}=Math;
  const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,u)=>a+(b-a)*u;
  const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
  const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
  const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});
  const S=paperStudio(T),cam=new T.PerspectiveCamera(56,1,.045,108);
  const day=new T.Scene(),night=new T.Scene();
  const hole=makeFallingWorld(T,S),boy=makeWoodenBoy(T),hero=boy.root,H=hero.position;
  night.add(hole.root);hole.root.position.z=hole.centerZ;
  night.background=new T.Color(0x231b38);
  night.fog=new T.FogExp2(0x231b38,.049);
  const dusk=S.put(night,new T.HemisphereLight(0xe1e0ff,0xd396ad,1.15));
  const moon=S.put(night,new T.DirectionalLight(0xb9c6fc,1.07),-4,8,3);
  const rose=S.put(night,new T.DirectionalLight(0xffc4a7,.85),1,4,-6);
  const env=makePresents(T,S,day),gate=makeDoorway(T,S,night,hole.earth);
  const {boxes,cake}=env,[blue,gold,pink]=boxes;
  const front=b=>b.z+b.d/2;
  const ribbon={x:blue.x,z:front(blue)+.28,w:2.5,d:.70};
  const knot={x:gold.x-.04,z:gold.z-.64,w:.08,d:.06};
  const walk=makeWalkMap([blue,pink,ribbon],cake);
  const ledge=makeWalkMap([gold],null,blue),roof=makeWalkMap([knot],null,gold);
  const navigation=b=>b===blue?ledge:b===gold?roof:walk;
  day.fog=new T.FogExp2(0xffd8d6,.012);
  day.background=S.ink(16,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#efb1cb');g.addColorStop(.55,'#fff3d8');g.addColorStop(1,'#efb1b0');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const sky=S.put(day,new T.HemisphereLight(0xfff6f3,0xf8c8db,1.85));
  const key=S.put(day,new T.DirectionalLight(0xfff5de,2.04),-7,11,8);
  const rim=S.put(day,new T.DirectionalLight(0xffe3e9,1.1),4,6,-9);
  // Freeze the key-light shadow of the paper architecture. Only the
  // little traveller and moving trims need their own contact shadows.
  key.position.set(-12,28,9);
  key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:62});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias=.019;key.shadow.bias=-.00033;
  env.room.traverse(o=>{
    if(!o.isMesh||o.material.transparent||o.material.side===undefined)return;
    o.receiveShadow=true;
    o.castShadow=!o.isInstancedMesh&&o!==env.floorPlane&&o.geometry.type!=='PlaneGeometry';
  });
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;
  // Only the arrival tunnel uses a local clipping plane.
  renderer.localClippingEnabled=true;
  const shadow=S.shade(day,0,.02,0,1.32,.86,.55);
  const bridge=S.mesh(day,new T.PlaneGeometry(18,4),S.mat(0xffd8d8),0,-.008,16.48);
  bridge.rotation.x=-PI/2;bridge.visible=false;
  const print=makeCardPrint(T,renderer,[day,night,hero]);
  const marker=S.mesh(day,new T.RingGeometry(.2,.235,36),new T.MeshBasicMaterial({color:0xfff7da,transparent:true,opacity:.9}));
  marker.rotation.x=-PI/2;marker.visible=false;
  const ray=new T.Raycaster(),pointer=new T.Vector2(),keys=new Set();
  const floorAt=(x,z)=>hypot(x-cake.x,z-cake.z)<6.52?.051:.025;
  const joy={id:null,x:0,z:0};
  let t=0,age=0,frameID=0,last=0,part='',route=[],after=null,deck=null,climb=null,drag=null;
  let speed=0,yaw=0,pitch=0,wantYaw=0,wantPitch=0,wave=-10,lit=true;
  let edgeSince=0,pressedEdge=null,selected=null,zoom=1;
  const narrow=()=>smooth(.77,.43,cam.aspect);
  const entrance=()=>9.6+2.25*narrow();
  /* cottage controls */
  function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    cam.aspect=w/h;cam.updateProjectionMatrix();
    if(aim)aim.dirty=true;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(2300000/(w*h))));
    renderer.setSize(w,h,false);
    print.resize();
  }
  function fov(v){if(cam.fov!==v){cam.fov=v;cam.updateProjectionMatrix()}}
  addEventListener('resize',()=>{if(part)resize()});
  function mode(next){
    part=stage.dataset.part=next;age=0;
    downButton.hidden=true;action.hidden=true;
    if(next==='play')day.add(hero);else night.add(hero);
    gate.portal.visible=next!=='play';
    if(next==='wait'){
      action.setAttribute('aria-label','推开门');action.hidden=false;
    }
    if(next==='play'){
      H.set(0,.025,entrance());hero.rotation.set(0,PI,0,'XYZ');
      exploration.stamp('world');
      jumpHint.classList.add('is-visible');
    }
  }
  function halt(){
    joy.id=null;joy.x=joy.z=0;knob.style.transform='';keys.clear();drag=null;cancelAim();
  }
  function clearRoute(){
    route=[];after=null;marker.visible=false;speed=0;
  }
  function start(){
    resetJump();
    resize();clearRoute();halt();deck=climb=selected=pressedEdge=null;
    cameraLift=0;
    for(const {group} of balloonViews)setBalloonOpacity(group,1);
    boy.holdHeart();resetHome();
    pitch=yaw=wantYaw=wantPitch=0;zoom=1;wave=lookBack=-10;t=0;faceGoal=null;
    if(!lit)lit=env.dessert.wish();
    env.room.visible=true;env.wall.visible=true;blue.bow.visible=true;
    mode(reduced.matches?'wait':'fall');
    print.prime(day,cam);
    // Keep the outer card visible through initialization, including shader
    // compilation. The reveal only starts after tick has drawn frame one.
    last=performance.now();
    frameID=requestAnimationFrame(now=>{
      tick(now);
      if(part)stage.classList.add('has-picture');
    });
  }
  function stop(){
    resetPets();resetBed();resetDuet();
    clearHover();cancelAnimationFrame(frameID);frameID=0;part='';halt();clearRoute();resetJump();
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(part)exit()});
  addEventListener('blur',halt);
  function arrive(){if(part==='fall')mode('land')}
  function open(){if(part==='wait')mode(reduced.matches?'play':'opening')}
  get('.story-skip').onclick=()=>{arrive();canvas.focus({preventScroll:true})};
  get('.story-view').onclick=()=>{
    if(sequence||steps)return;
    if(bedtime&&!bedtime.menu){bedView(bedtime);return}
    if(rest){wantYaw=azimuth+rest.camera;wantPitch=-.045;zoom=.9;return}
    wantPitch=0;wantYaw=indoors?hero.rotation.y+PI:backOfCake()?PI:deck?atan2(H.x,H.z-cake.z):0;zoom=1;
    canvas.focus({preventScroll:true});
  };
  function lightScene(u){
    sky.intensity=mix(1.35,2.23,u);key.intensity=mix(.64,1.15,u);rim.intensity=mix(.47,.71,u);
  }
  // Two views share the same perspective through the open arch. Match
  // the camera's exit pose before pulling back to the walking distance.
  const exitZ=7.35,horizontal=S.V(1,0,0),exitPose=S.V(),exitAngle=new T.Quaternion();
  function vaultLight(u){
    dusk.intensity=mix(1.15,2.23,u);moon.intensity=mix(1.07,1.15,u);
    rose.intensity=mix(.85,.71,u);
    dusk.color.set(0xe1e0ff).lerp(sky.color,u);dusk.groundColor.set(0xd396ad).lerp(sky.groundColor,u);
    moon.color.set(0xb9c6fc).lerp(key.color,u);rose.color.set(0xffc4a7).lerp(rim.color,u);
    night.fog.density=mix(.049,.012,u);
  }
  // Stay three-quarter front for the release. His hands, the carved heart
  // and the first part of the arc are all visible before he faces the door.
  const landingYaw=.415,releaseStart=.51,releaseEnd=2.52,landTime=2.76;
  function threshold(dt){
    const cut=part==='opening',land=part==='land',stride=cut?smooth(.56,2.92,age):0;
    const pivot=cut?smooth(.03,.96,age):0;
    hole.update(t,hole.duration+(land?age:1.32),hero,cam,stride);
    hero.rotation.y=mix(landingYaw,PI,pivot);
    gate.update(t,cut?smooth(0,1.06,age):0);
    if(cut){
      const advance=smooth(.24,2.92,age),reveal=smooth(2.92,4.24,age);
      H.z=mix(hole.centerZ,exitZ,stride);
      H.y=.025*smooth(.42,.5,stride);
      const endFov=mix(58,72,narrow());
      cam.position.lerp(exitPose.set(0,1.52,11.08),advance);
      cam.quaternion.slerp(exitAngle.setFromAxisAngle(horizontal,-.114),advance);
      fov(mix(cam.fov,endFov,advance));
      lightScene(smooth(.12,2.92,age));
      vaultLight(smooth(.96,2.84,age));
      if(age>=2.92){
        if(hero.parent!==day)day.add(hero);
        H.set(0,.025,entrance());hero.rotation.set(0,PI,0,'XYZ');
        follow(0);
        cam.position.lerp(exitPose.set(0,1.52,entrance()+11.08-exitZ),1-reveal);
        cam.quaternion.slerp(exitAngle,1-reveal);
        fov(mix(endFov,cam.fov,reveal));
      }
    }
    const moving=cut?smooth(.02,.41,age)*(1-smooth(2.56,2.96,age)):0;
    boy.animate(t,dt,moving*(.51+.33*pivot),land?'land':cut?'walk':'watch',age,pivot);
    if(land&&age>=landTime)mode('wait');
    if(cut&&age>=4.24)mode('play');
  }
  const throughDoor=()=>startPass(false);
  const outdoors=()=>part==='play'&&!sequence&&!indoors&&!steps&&after!==throughDoor;
  const terrain=makeJumpTerrain(boxes,cake,(x,z)=>
    abs(x)<1.48&&z<doorZ+.1&&z>doorZ-2.54?ground(x,z):floorAt(x,z),navigation);
  const ring=makeLandingRing(T,S,day),jumpButton=get('.story-jump');
  const jumpHint=get('#jump-hint');
  const holdMs=185,aimRay=new T.Raycaster();
  let aim=null,flight=null,overview=0,lift=0,air=0,hover=0;
  function resetJump(){
    aim=flight=null;overview=lift=air=hover=0;ring.visible=false;
    delete stage.dataset.aiming;delete stage.dataset.onTier;
    jumpButton.hidden=true;
  }
  function syncJump(){
    const visible=outdoors();
    jumpButton.hidden=!visible;
    jumpButton.disabled=!!(climb||flight);
    if(jumpHint.classList.contains('is-visible')&&(!visible||aim||flight||climb||age>=6)){
      jumpHint.classList.remove('is-visible');
    }
    if(deck?.tier&&visible){
      if(!stage.dataset.onTier)stage.dataset.onTier='true';
    }else if(stage.dataset.onTier)delete stage.dataset.onTier;
  }
  function cancelAim(){
    if(!aim)return;
    aim=null;ring.visible=false;
    delete stage.dataset.aiming;
    edgeSince=t;
  }
  function steer(){
    const x=joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA');
    const z=joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW');
    return [x*cos(yaw)+z*sin(yaw),z*cos(yaw)-x*sin(yaw)];
  }
  function prepare(e){
    if(!outdoors()||climb||aim||flight)return;
    const [dx,dz]=steer();
    const moving=hypot(dx,dz)>.075;
    const angle=moving?atan2(dx,dz):hero.rotation.y;
    const step=moving||speed>.025;
    aim={id:e?.pointerId,start:t,clock:performance.now(),held:false,angle,
      dx:step?sin(angle):0,dz:step?cos(angle):0,cursor:null,dirty:true,
      x:e?.clientX,y:e?.clientY,target:null};
    clearRoute();drag=null;faceGoal=null;wave=lookBack=-10;
    selected=null;downButton.hidden=action.hidden=true;
    canvas.focus({preventScroll:true});
  }
  function pointAt(e){
    if(!aim)return;
    if(aim.id!=null&&hypot(e.clientX-aim.x,e.clientY-aim.y)<16&&!aim.cursor)return;
    aim.cursor={x:e.clientX,y:e.clientY};aim.dirty=true;
  }
  function aimAt(cursor){
    const r=canvas.getBoundingClientRect();
    pointer.set(2*(cursor.x-r.left)/r.width-1,1-2*(cursor.y-r.top)/r.height);
    if(abs(pointer.x)>1||abs(pointer.y)>1)return null;
    cam.updateMatrixWorld();
    aimRay.setFromCamera(pointer,cam);
    const {origin:o,direction:v}=aimRay.ray;
    if(v.y>-.02)return null;
    // Test horizontal planes in visibility order. A narrow band just beyond
    // each edge belongs to the lid, making the little ledges easy to catch.
    for(const b of terrain.shelves){
      const k=(terrain.height(b)-o.y)/v.y;
      if(k<=0)continue;
      const x=o.x+k*v.x,z=o.z+k*v.z;
      if(!terrain.inside(b,x,z,.24))continue;
      if(b===terrain.lower&&hypot(x-cake.x,z-cake.z)<2.88)continue;
      const j=terrain.snap(H,b,x,z,b.tier?.81:b===gold?.95:.63);
      if(j)return j;
      if(terrain.inside(b,x,z,-.02))return null;
    }
    const k=(.035-o.y)/v.y,x=o.x+k*v.x,z=o.z+k*v.z;
    // Pointing just below a tall lid or the frosting also selects its edge.
    for(const b of terrain.shelves){
      if(b===deck||terrain.height(b)<H.y+.3)continue;
      const k=(terrain.height(b)-o.y)/v.y;
      if(k<0)continue;
      for(const drop of [.47,.93]){
        const u=k-drop/v.y;
        const px=o.x+u*v.x,pz=o.z+u*v.z;
        if(terrain.inside(b,px,pz)&&(!b.tier||b.tier!==1||hypot(px,pz-cake.z)>2.85))
          return terrain.snap(H,b,px,pz,.72);
      }
    }
    return terrain.snap(H,null,x,z,.56);
  }
  function showTarget(){
    if(!aim?.held)return;
    if(aim.dirty||aim.zoom!==overview||abs(arc(wantYaw,yaw))>.001||abs(pitch-wantPitch)>.001){
      aim.target=aim.cursor?aimAt(aim.cursor):terrain.suggest(H,deck,aim.angle);
      aim.dirty=false;aim.zoom=overview;
    }
    const p=aim.target?.b;
    ring.visible=!!p;
    if(!p)return;
    ring.position.set(p.x,p.y+.007,p.z);
    ring.scale.setScalar((p.b?.tier?1.1:1.19)*(reduced.matches?1:1+.05*sin(t*5)));
  }
  function launch(j,compression=0){
    cancelAim();
    if(!j)return;
    clearRoute();wave=lookBack=-10;faceGoal=null;
    const forward=clamp(j.d/1.15);
    const turnTo=j.d>.06?atan2(j.b.x-H.x,j.b.z-H.z):hero.rotation.y;
    const prep=.18-.11*compression;
    flight={j,start:t,prep,compression,forward,turnTo,landed:false,view:overview};
    action.hidden=downButton.hidden=true;selected=null;
  }
  function release(){
    if(!aim)return;
    if(!aim.held&&performance.now()-aim.clock>=holdMs)aim.held=true;
    if(aim.held){
      showTarget();
      launch(aim.target,smooth(0,.17,t-aim.start));
    }else{
      const [x,z]=steer(),moving=hypot(x,z)>.075;
      const j=terrain.hop(H,deck,moving?x:aim.dx,moving?z:aim.dz);
      launch(j,smooth(0,.17,t-aim.start));
    }
  }
  function jumpDown(){
    if(!outdoors()||!deck?.tier||flight||aim||climb)return;
    const j=terrain.suggest(H,deck,hero.rotation.y,true);
    if(j)launch(j);
  }
  function jumping(dt){
    if(aim){
      if(!aim.held&&performance.now()-aim.clock>=holdMs){
        aim.held=true;stage.dataset.aiming='true';
      }
      const p=aim.target?.b;
      if(p&&hypot(p.x-H.x,p.z-H.z)>.08)
        hero.rotation.y+=arc(hero.rotation.y,atan2(p.x-H.x,p.z-H.z))*(1-Math.exp(-dt*14));
      boy.animate(t,dt,0,'jump',0,1,{bend:smooth(0,.17,t-aim.start),forward:p?1:0});
      return;
    }
    const f=flight,{j,start,prep,compression,forward,turnTo}=f;
    const since=t-start,fly=since-prep,after=fly-j.duration,u=clamp(fly/j.duration);
    const wind=smooth(0,max(.05,prep-.064),since);
    const bend=mix(compression,1,wind)*(1-smooth(-.07,.017,fly));
    const push=smooth(-.066,.075,fly)*(1-smooth(.12,.41,u));
    const tuck=smooth(0,.33,u)*(1-smooth(.61,.985,u));
    const open=smooth(.08,.38,u)*(1-smooth(-.145,.09,after));
    const land=smooth(-.016,.068,after)*(1-smooth(.068,.234,after));
    hero.rotation.y+=arc(hero.rotation.y,turnTo)*(1-Math.exp(-dt*19));
    terrain.sample(j,u,H);
    air=4*u*(1-u);
    lift=max(0,H.y-mix(j.a.y,j.b.y,u));
    hover=.21*air+.2*smooth(-.16,.01,after)*(1-smooth(.02,.235,after));
    if(u>=1&&!f.landed){
      deck=j.b.b;
      H.set(j.b.x,j.b.y,j.b.z);f.landed=true;edgeSince=t;
    }
    boy.animate(t,dt,0,'jump',u,1,{bend,push,tuck,open,land,forward});
    if(after>=.235){flight=null;lift=air=hover=0;edgeSince=t}
  }
  jumpButton.onpointerdown=e=>{
    if(!outdoors()||e.button!==0||aim||flight||climb)return;
    e.preventDefault();jumpButton.setPointerCapture(e.pointerId);prepare(e);
  };
  jumpButton.onpointermove=e=>{if(e.pointerId===aim?.id)pointAt(e)};
  jumpButton.onpointerup=e=>{if(e.pointerId===aim?.id)release()};
  jumpButton.onpointercancel=jumpButton.onlostpointercapture=e=>{if(e.pointerId===aim?.id)cancelAim()};
  jumpButton.oncontextmenu=e=>e.preventDefault();
  jumpButton.onclick=e=>{if(e.detail===0&&!aim&&!flight){prepare();release()}};
  addEventListener('keydown',e=>{
    if(outdoors()&&e.key==='Escape'&&(aim||e.repeat)){
      e.stopPropagation();e.preventDefault();cancelAim();
    }
  },true);
  const controls=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyE','KeyQ','KeyR'];
  addEventListener('keydown',e=>{
    if(!part||e.metaKey||e.ctrlKey||e.altKey||!controls.includes(e.code))return;
    if(e.target.tagName==='BUTTON'&&e.code==='Space'&&part!=='play')return;
    e.preventDefault();
    if(e.repeat)return;
    if(e.code==='Space'&&part==='play'&&!indoors){prepare();return}
    if(e.code==='Space'||e.code==='KeyE'){perform();return}
    if(e.code==='KeyR'){get('.story-view').click();return}
    keys.add(e.code);
    if(part==='wait'&&(e.code==='KeyW'||e.code==='ArrowUp'))open();
  });
  addEventListener('keyup',e=>{
    keys.delete(e.code);
    if(e.code==='Space'&&aim&&aim.id==null){e.preventDefault();release()}
  });
  const held=(a,b)=>keys.has(a)||keys.has(b)?1:0;
  stick.onpointerdown=e=>{
    if(joy.id!==null)return;joy.id=e.pointerId;
    stick.setPointerCapture(joy.id);stick.onpointermove(e);
  };
  stick.onpointermove=e=>{
    if(e.pointerId!==joy.id)return;
    const r=stick.getBoundingClientRect(),radius=r.width*.36;
    const x=e.clientX-r.left-r.width*.5,z=e.clientY-r.top-r.height*.5;
    const d=max(radius,hypot(x,z));
    joy.x=x/d;joy.z=z/d;knob.style.transform='translate('+joy.x*radius+'px,'+joy.z*radius+'px)';
  };
  stick.onlostpointercapture=e=>{if(joy.id===e.pointerId){joy.id=null;joy.x=joy.z=0;knob.style.transform=''}};
  canvas.onpointerdown=e=>{
    if(aim||flight)return;
    if(!sequence&&!steps&&indoors&&drag&&e.pointerType==='touch'){
      drag.multi=e.pointerId;drag.moved=true;
      drag.span=hypot(drag.x-e.clientX,drag.y-e.clientY);drag.factor=zoom;
      canvas.setPointerCapture(e.pointerId);return;
    }
    if(sequence||drag||e.button!==0)return;
    const {clientX:x,clientY:y,pointerId:id}=e;drag={x,y,id,angle:wantYaw,tilt:wantPitch,moved:false};
    canvas.setPointerCapture(id);canvas.focus({preventScroll:true});
  };
  canvas.onpointermove=e=>{
    if(aim&&aim.id==null){pointAt(e);return}
    if(drag?.multi!==undefined){
      if(e.pointerId===drag.multi)zoom=clamp(drag.factor*drag.span/max(12,hypot(e.clientX-drag.x,e.clientY-drag.y)),.04,1.55);
      else if(e.pointerId===drag.id){drag.x=e.clientX;drag.y=e.clientY}
      return;
    }
    if(!drag||e.pointerId!==drag.id||part!=='play')return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(hypot(dx,dy)>5)drag.moved=true;
    if(drag.moved){
      if(steps){stairAim=-dx*4/stage.clientWidth;return}
      wantYaw=drag.angle-dx*5/stage.clientWidth;
      wantPitch=clamp(drag.tilt+dy*1.6/stage.clientHeight,indoors?-.98:-.18,.82);
    }
  };
  canvas.onlostpointercapture=e=>{if(e.pointerId===drag?.id||e.pointerId===drag?.multi)drag=null};
  canvas.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved){
      if(part==='wait')open();else if(part==='play'&&!climb)tap(e);
    }
    drag=null;
  };
  canvas.onwheel=e=>{
    if(aim||flight)return;
    if(part!=='play'||sequence||steps||e.ctrlKey)return;
    zoom=clamp(zoom+e.deltaY*.001,indoors?.04:.65,1.55);e.preventDefault();
  };
  // A tap on a lid is a walk. Faces and the thin lip are for climbing.
  // Use the same corner graph for click-to-walk and the walk-up to a climb.
  function approach(x,z,task){
    clearRoute();
    const points=deck===pink?terrain.lidPath(pink,H,{x,z}):navigation(deck).path(H.x,H.z,x,z);
    const goal=points.at(-1);
    if(!goal){
      if(task&&hypot(H.x-x,H.z-z)<.04)task();
      return;
    }
    route=points;after=task;
    marker.visible=true;
    marker.position.set(goal.x,terrain.height(deck,goal.x,goal.z)+.014,goal.z);
  }
  const faces=[{x:0,z:1},{x:1,z:0},{x:0,z:-1},{x:-1,z:0}];
  const margin=(b,p,n)=>(p.x-b.x)*n.x+(p.z-b.z)*n.z-(n.x?b.w:b.d)/2;
  function sideOf(b,p){
    if(b===pink)return faces[0];
    let best=faces[0];
    for(const n of faces)if(margin(b,p,n)>margin(b,p,best))best=n;
    return best;
  }
  function tap(e){
    const r=canvas.getBoundingClientRect();
    pointer.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
    ray.setFromCamera(pointer,cam);
    if(cottageTap())return;
    const hits=ray.intersectObjects([hero,env.room],true);
    for(const hit of hits){
      // Let taps pass through contact shadows and glows.
      const mat=hit.object.material,p=hit.point;
      if(mat?.transparent&&mat.depthWrite===false)continue;
      let o=hit.object,id;
      while(o&&o.visible){
        if(o===hero)id='wave';
        if(o.userData.touch)id=o.userData.touch;
        o=o.parent;
      }
      if(!id||o)continue;
      if(id==='wave'){greet();return}
      if(id==='cake'){
        if(deck){
          lit=env.dessert.wish();wave=t;env.celebrate(H.x,H.y,H.z,t);
        }else{
          const a=atan2(p.x,p.z-cake.z);
          approach(5.66*sin(a),cake.z+5.66*cos(a),wish);
        }
        return;
      }
      if(id==='floor'){
        if(deck?.tier)jumpDown();
        else if(deck)beginClimb(deck,true,p);
        else approach(p.x,p.z);
        return;
      }
      if(deck===gold&&id==='strings'){tug();return}
      if(deck===gold&&id==='blue'){beginClimb(gold,true,p);return}
      if(deck&&id===deck.id){
        const n=sideOf(deck,p);
        if(margin(deck,p,n)>=(deck===pink?-.2:-.105))beginClimb(deck,true,p,n);
        else if(deck===pink){const target=onBox(deck,p.x,p.z);approach(target.x,target.z)}
        else approach(p.x,p.z);
        return;
      }
      if(!deck||(deck===blue&&(id==='gold'||id==='strings'))){
        const b=deck===blue?gold:id==='pink'?pink:blue;
        // Aim along the touched wall. For a balloon or a higher parcel,
        // approach the supporting box on the side nearest the traveller.
        const same=id===b.id,n=sideOf(b,p);
        if(!same)beginClimb(b);
        else if(p.y>=b.y+b.h-.03&&margin(b,p,n)<-.105)beginClimb(b,false,p,sideOf(b,H));
        else beginClimb(b,false,p,n);
      }
      return;
    }
  }
  function tug(){
    wave=t;env.tug(t);wantYaw=0;wantPitch=-.18;
    faceGoal=PI;
  }
  function wish(){
    lit=env.dessert.wish();env.celebrate(H.x,H.y,H.z,t);wave=t;
    wantYaw=atan2(H.x,H.z-cake.z);wantPitch=-.115;zoom=1.3;
    faceGoal=PI+wantYaw;
  }
  function onBox(b,x,z){
    if(b!==pink)return navigation(b).move(H.x,H.z,x-H.x,z-H.z);
    const q={x:clamp(x,b.x-b.w/2+.19,b.x+b.w/2-.19),z:clamp(z,b.z-b.d/2+.19,front(b)-.19)};
    if(!terrain.valid(pink,q.x,q.z))q.z=pink.z+.31;
    return q;
  }
  function beginClimb(b,down=false,point=H,n=sideOf(b,point),atRim=false){
    if(!outdoors()||aim||flight||climb||b.tier||deck!==(down?b:b===gold?blue:null))return;
    clearRoute();pressedEdge=null;
    // Slide along the edge to the tap, but leave both hands room at corners.
    const dx=b.w/2,dz=b.d/2;
    const edgeX=b.x+(n.x?n.x*dx:b===pink&&!atRim?0:clamp(point.x-b.x,-dx+.4,dx-.4));
    const edgeZ=b.z+(n.z?n.z*dz:clamp(point.z-b.z,-dz+.4,dz-.4));
    const bow=b===blue&&n.z===1&&abs(edgeX-b.x)<1.67;
    const outside=b===gold?.535:bow||b===pink?1.06:.61;
    const inside=b===gold?(n.z===-1?.31:.41):b===blue?.44:.5;
    const upper={x:edgeX-n.x*inside,y:b.y+b.h+.046,z:edgeZ-n.z*inside};
    // A held stick would cancel a short walk back to the normal handhold.
    // Instead, start the reverse motion immediately at the planted feet.
    if(atRim){upper.x=H.x;upper.z=H.z}
    const lower={x:edgeX+n.x*outside,z:edgeZ+n.z*outside};
    lower.y=b===gold?blue.h+.046:floorAt(lower.x,lower.z);
    const from=down?upper:lower;
    const attach=()=>{
      if(hypot(from.x-H.x,from.z-H.z)>.04)return;
      climb={b,n,upper,lower,edgeX,edgeZ,bow,down,start:t};
      faceGoal=null;lookBack=-10;
      const angle=atan2(n.x,n.z);
      wantYaw=b===pink?0:angle+clamp(arc(angle,wantYaw),-1.04,1.04);
      wantPitch=b===pink?0:.15;zoom=1;
      downButton.hidden=true;action.hidden=true;
    };
    if(hypot(from.x-H.x,from.z-H.z)<.025)attach();
    else approach(from.x,from.z,attach);
  }
  function climbing(dt){
    const {b,n,upper,lower,edgeX,edgeZ,bow,down,start}=climb;
    const progress=clamp((t-start)/(reduced.matches?.54:1.98)),v=down?1-progress:progress;
    const pull=smooth(.75,1,v),step=smooth(0,.22,v);
    // The same grip and foot path plays in reverse for a descent.
    // Only the front ribbon projects beyond the wrapping paper.
    const reach=.28+(bow?.63*Math.exp(-(((v-.43)*6)**2)):0);
    H.set(mix(mix(lower.x,edgeX+n.x*reach,step),upper.x,pull),
      mix(lower.y,upper.y,smooth(.11,.88,v))+.14*sin(PI*pull),
      mix(mix(lower.z,edgeZ+n.z*reach,step),upper.z,pull));
    const facingWall=atan2(-n.x,-n.z);
    hero.rotation.y+=arc(hero.rotation.y,facingWall)*(1-Math.exp(-17*dt));speed=0;
    boy.animate(t,dt,0,'climb',v);
    if(progress>=1){
      deck=down?(b===gold?blue:null):b;
      if(deck===pink){
        wantYaw=atan2(H.x,H.z-cake.z)*.84;wantPitch=.14;
        faceGoal=PI+wantYaw;
      }else wantPitch=deck===blue?.32:deck===gold?.21:0;
      if(deck&&deck!==blue)env.celebrate(H.x,H.y,H.z,t);
      climb=null;
    }
  }
  function nearby(){
    selected=null;
    downButton.hidden=!!(climb||route.length||aim||flight||sequence)||!(deck===blue||deck===gold||deck?.tier);
    const downLabel=deck?.tier?'跳下去':'爬下去';
    if(downButton.getAttribute('aria-label')!==downLabel)downButton.setAttribute('aria-label',downLabel);
    if(aim||flight||climb||route.length||sequence){action.hidden=true;return}
    let label;
    if(deck?.tier){
      label=lit?'吹蜡烛':'点亮蜡烛';selected=()=>{lit=env.dessert.wish();wave=t;env.celebrate(H.x,H.y,H.z,t)};
    }else if(deck){
      const n=sideOf(deck,H);
      const outward=sin(hero.rotation.y)*n.x+cos(hero.rotation.y)*n.z;
      if(deck===pink||(outward>.65&&margin(deck,H,n)>-.44)){
        label='爬下去';selected=()=>beginClimb(deck,true);
      }else if(deck===blue){label='爬上黄礼盒';selected=()=>beginClimb(gold)}
      else{label='拉拉气球';selected=tug}
    }else{
      for(const b of [blue,pink]){
        const n=sideOf(b,H),gap=margin(b,H,n);
        if(gap>=0&&gap<2.45&&(n.x?abs(H.z-b.z)<b.d/2+.75:abs(H.x-b.x)<b.w/2+.75)){
          label=b===blue?'爬上蓝礼盒':'爬上粉礼盒';selected=()=>beginClimb(b);break;
        }
      }
      if(atArch()){label='敲门';selected=approachDoor}
      if(!selected&&hypot(H.x,H.z-cake.z)<6.95){label=lit?'吹蜡烛':'点亮蜡烛';selected=wish}
    }
    action.hidden=!selected;
    if(label&&action.getAttribute('aria-label')!==label)action.setAttribute('aria-label',label);
  }
  function greet(){
    wave=t;
    // Turn to the reader when they tap the boy. Keep facing the chosen
    // object when celebrating an interaction at the cake or balloons.
    if(!route.length&&!climb){lookBack=t;faceGoal=null}
  }
  let lookBack=-10,faceGoal=null;
  function perform(){
    if(aim||flight)return;
    if(sequence||steps)return;
    if(part==='wait')open();
    else if(part==='play'&&!climb){
      if(selected&&!route.length)selected();
      else if(!route.length)greet();
    }
    canvas.focus({preventScroll:true});
  }
  action.onclick=perform;
  downButton.onclick=()=>{
    if(outdoors()&&deck&&!climb&&!aim&&!flight){if(deck.tier)jumpDown();else beginClimb(deck,true)}
    canvas.focus({preventScroll:true});
  };
  function travel(dt){
    if(aim||flight){pressedEdge=null;jumping(dt);nearby();return}
    if(climb){climbing(dt);nearby();return}
    let x=joy.x+held('ArrowRight','KeyD')-held('ArrowLeft','KeyA');
    let z=joy.z+held('ArrowDown','KeyS')-held('ArrowUp','KeyW');
    const push=hypot(x,z),beforeX=H.x,beforeZ=H.z;
    let task=null;
    if(push>.075){
      if(route.length)clearRoute();
      const d=(deck?2.05:4.02)*dt/max(1,push),dx=(x*cos(yaw)+z*sin(yaw))*d,dz=(z*cos(yaw)-x*sin(yaw))*d;
      const p=deck?.tier||deck===pink?terrain.move(deck,H,dx,dz):
        deck?onBox(deck,H.x+dx,H.z+dz):walk.move(H.x,H.z,dx,dz);
      H.x=p.x;H.z=p.z;
      // Pressing out over a rim deliberately is distinct from skimming it.
      // A change of edge or a release always restarts the hold.
      const rim=deck&&!deck.tier&&faces.find(n=>(deck!==pink||n.z===1)&&margin(deck,H,n)>=-.201&&
        dx*n.x+dz*n.z>.84*hypot(dx,dz)&&abs((H.x-beforeX)*n.x+(H.z-beforeZ)*n.z)<1e-6);
      if(!rim||rim!==pressedEdge){pressedEdge=rim;edgeSince=t}
      else if(t-edgeSince>.48)beginClimb(deck,true,H,rim,true);
    }else if(route.length){
      pressedEdge=null;
      const p=route[0],dx=p.x-H.x,dz=p.z-H.z,d=hypot(dx,dz),k=min(1,(deck?2.26:4.17)*dt/(d||1e-6));
      H.x+=dx*k;H.z+=dz*k;
      if(d<.025||k===1){
        H.x=p.x;H.z=p.z;route.shift();
        if(!route.length){task=after;clearRoute()}
      }
    }else pressedEdge=null;
    H.y=terrain.height(deck,H.x,H.z);
    const dx=H.x-beforeX,dz=H.z-beforeZ;
    speed=clamp(hypot(dx,dz)/max(.0001,4*dt));
    if(speed>.01){
      faceGoal=null;
      const angle=atan2(dx,dz);
      hero.rotation.y+=arc(hero.rotation.y,angle)*(1-Math.exp(-17*dt));
    }
    if(faceGoal!==null){
      const remaining=arc(hero.rotation.y,faceGoal);
      hero.rotation.y+=remaining*(1-Math.exp(-dt*7.3));
      if(abs(remaining)<.005)faceGoal=null;
    }else if(!push&&speed===0&&!route.length&&t-lookBack<.86){
      const angle=atan2(cam.position.x-H.x,cam.position.z-H.z);
      hero.rotation.y+=arc(hero.rotation.y,angle)*(1-Math.exp(-dt*9.6));
    }else if(push||speed>.01)lookBack=-10;
    boy.animate(t,dt,speed,speed>.01?'walk':t-wave<1.4?'wave':'idle',(t-wave)/1.4);
    if(task)task();
    nearby();
  }
  function gameFov(){return 63+19*clamp(1.33-cam.aspect)+narrow()*4}
  // Each balloon can drift between the lens and the traveller when looking
  // down the rear ledge. Fade just that string and its balloon together.
  const balloonViews=env.cords.children.map(group=>({
    group,oval:group.children.find(o=>o.geometry?.type==='SphereGeometry')
  }));
  const sight=S.V(),toBalloon=S.V();
  function setBalloonOpacity(group,alpha){
    group.visible=alpha>.005;
    for(const o of group.children){
      const m=o.material;
      if(!m||m.opacity===alpha)continue;
      const fading=alpha<1;
      if(m.transparent!==fading){m.transparent=fading;m.needsUpdate=true}
      m.opacity=alpha;m.depthWrite=!fading;
    }
  }
  function clearSight(){
    sight.copy(cam.position).sub(H);sight.y-=.78;
    const len=sight.length();sight.normalize();
    for(const {group,oval} of balloonViews){
      if(!oval)continue;
      oval.getWorldPosition(toBalloon);toBalloon.sub(H);toBalloon.y-=.78;
      const k=clamp(toBalloon.dot(sight),0,len);
      const gap=toBalloon.addScaledVector(sight,-k).length();
      setBalloonOpacity(group,smooth(1.49,2.14,gap));
    }
  }
  // Keep the camera on the same azimuth as the controls. For each point
  // along the boom we can either clear the top or stop short of its edge.
  // Rotating the arm up achieves both without slicing the paper models.
  let cameraLift=0;
  function passageView(angle,distance,focus,sx,sz,dt){
    const foot=min(H.y+.12,focus),step=.09;
    const length=distance*cos(angle);
    let target=angle,safe=angle,reach,margin;
    // The outer margin starts the move early. Only the inner margin is
    // mandatory, even during a fast orbit or a frame dropped on mobile.
    function clear(gap,top){
      if(gap>=margin||top<=foot)return;
      const need=min(Math.acos(reach/distance),atan2(top+.07-foot,reach));
      if(need<=safe)return;
      target=max(target,mix(angle,need,smooth(margin,.012,gap)));
      safe=max(safe,mix(angle,need,smooth(max(.032,margin-.12),.012,gap)));
    }
    for(let i=0;i*step<length;i++){
      const run=i*step,t=run+step*.5;
      const x=H.x+sx*t,z=H.z+sz*t;
      const r=hypot(x-cake.x,z-cake.z);
      reach=max(.012,run-.10);
      // Taper close to the player. The scalloped rim reaches r+0.235
      // and the closest walkable tangent is just beyond it at r+0.32.
      margin=min(1.15,.055+t*.30);
      clear(r-cake.r-.235,terrain.lower.h+.028);
      clear(r-terrain.upper.r-.235,terrain.upper.h+.028);
      // Keep the gaps between the fruit and candles usable on both tiers.
      if(r<4.35+margin){
        for(const p of terrain.toppings){
          const dx=x-p.x,dz=z-p.z;
          if(abs(dx)>.67+margin||abs(dz)>.67+margin)continue;
          clear(hypot(dx,dz)-.64,p.y+1.35);
        }
        for(const c of terrain.lights)clear(hypot(x-c.x,z-c.z)-.30,10.57);
        clear(max(abs(x)-1.23,abs(z-cake.z-2.10)-.16),7.67);
      }
      for(const b of boxes)clear(max(abs(x-b.x)-b.w/2,abs(z-b.z)-b.d/2)-.055,b.y+b.h+.035);
      clear(max(abs(x-blue.x)-1.51,abs(z-front(blue)-.39)-.41),2.6);
      clear(max(abs(x-pink.x)-1.68,abs(z-pink.z+.62)-.79),5.36);
    }
    const ease=dt?1-Math.exp(-dt*(target>cameraLift?12:6)):1;
    cameraLift=clamp(mix(cameraLift,target,ease),safe,PI/2-.004);
    return cameraLift;
  }
  function follow(dt){
    if(!aim&&!flight)wantYaw+=held('KeyQ')*dt*1.65;
    const u=dt?1-Math.exp(-dt*(climb&&climb.b!==pink?2.9:9)):1;
    yaw+=arc(yaw,wantYaw)*u;pitch=mix(pitch,wantPitch,u);
    fov(gameFov());
    if(aim?.held)overview=min(1,overview+dt/.36);
    else if(flight)overview=flight.view*(1-smooth(.02,flight.j.duration+.14,t-flight.start-flight.prep));
    else overview=max(0,overview-dt/.32);
    const wide=smooth(0,1,overview);
    const y0=H.y-lift*(.34+.12*wide),rise=clamp(y0/5);
    const usual=(6.1+1.4*clamp(1.37-cam.aspect)+1.64*narrow()*smooth(5,11.8,H.z))*zoom;
    const lane=smooth(3.1,4.85,abs(H.x))*smooth(7.8,5.55,abs(H.x))*
      smooth(5.4,2.4,abs(H.z-cake.z))*smooth(3.6,.55,y0);
    const arm=mix(usual,4.55*zoom,lane);
    const distance=mix(arm,max(usual,10.53+3.7*narrow()),wide)+(reduced.matches?0:air*.83);
    const high=flight?smooth(0,1,clamp((t-flight.start-flight.prep)/flight.j.duration)):1;
    const above=mix(deck===terrain.upper?1:0,(flight?flight.j.b.b:deck)===terrain.upper?1:0,high);
    const normal=.365+pitch+rise*.18+.32*above;
    const sx=sin(yaw),sz=cos(yaw);
    const angle=passageView(mix(min(1.46,normal),1.23,wide),distance,y0+.69,sx,sz,dt);
    const d=distance*cos(angle),dy=distance*sin(angle);
    env.wall.visible=H.z+sz*d>-10.36;
    cam.position.set(H.x+sx*d,y0+.69+dy,H.z+sz*d);
    cam.lookAt(H.x,y0+.69,H.z);
    cam.rotateX(mix(.304-.08*rise,.085,wide)*(1-.91*smooth(.42,1.53,angle))*gameFov()/63);
    // At the tightest bend even a vertical view leaves very little room
    // for the hat under the frosting. Shift the lens without flipping yaw.
    const rx=H.x-cake.x,rz=H.z-cake.z,r=hypot(rx,rz);
    if(lane>0&&r<cake.r+.7){
      const shift=lane*(cake.r+.7-r)*smooth(1.18,1.5,angle)*smooth(0,.55,-(sx*rx+sz*rz)/r);
      cam.position.x+=shift*rx/r;cam.position.z+=shift*rz/r;
    }
    const peek=doorFocus()*(1-wide)*(1-smooth(.11,1.47,H.y));
    if(peek>0){
      const orbit=(3.13+.34*narrow())*zoom;
      cam.position.lerp(vec.set(H.x+sx*orbit,1.63+2.22*pitch,H.z+sz*orbit),peek);
      const rot=cam.quaternion.clone();
      cam.lookAt(H.x*(1-.28*narrow()),.95,H.z+.39);cam.quaternion.slerp(rot,1-peek);
      fov(mix(cam.fov,55+17*narrow(),peek));
      env.wall.visible=cam.position.z>-10.35;
    }
    clearSight();
    if(H.z>doorZ+2.2)sawRear=false;
    if(backOfCake()&&H.z<doorZ+.14&&abs(H.x)<3.15){
      if(!sawRear&&!drag&&speed<.018&&!route.length){
        sawRear=true;
        if(cos(wantYaw)>-.6){wantYaw=PI;wantPitch=0;zoom=1}
      }
      prepareHome();
    }
  }
  // Keep the very same carving. The travelling heart lives directly in
  // the scene, outside both the avatar and the room's click targets.
  const heart=boy.heart,origin=S.V(),anchor=S.V(),lag=S.V(),right=S.V(),back=S.V();
  const initial=new T.Quaternion(),facing=new T.Quaternion(),tilt=new T.Quaternion();
  const turn=new T.Euler(),littleShadow=S.shade(day,0,.02,0,.65,.44,.19);
  littleShadow.visible=false;
  function castHeartShadow(p,amount){
    const surface=terrain.surface(p.x,p.z,p.y)-.004;
    littleShadow.position.set(p.x,surface,p.z);
    littleShadow.material.opacity=amount*.2*(1-smooth(1.04,1.72,p.y-surface));
    littleShadow.visible=!!littleShadow.material.opacity;
  }
  function avoidScenery(p){
    // Slide along the wrapping instead of disappearing inside a gift.
    for(const b of boxes){
      if(p.y>b.y+b.h+.21||p.y<b.y-.2)continue;
      const w=b.w/2+.19,d=b.d/2+.19,dx=p.x-b.x,dz=p.z-b.z;
      if(abs(dx)<w&&abs(dz)<d){
        if(w-abs(dx)<d-abs(dz))p.x=b.x+(dx<0?-w:w);
        else p.z=b.z+(dz<0?-d:d);
      }
    }
    const dx=p.x-cake.x,dz=p.z-cake.z,r=hypot(dx,dz);
    const wall=p.y<3.55?cake.r+.31:p.y<6.6?2.97:0;
    if(r<wall&&r>.001){
      p.x=cake.x+dx*wall/r;
      p.z=cake.z+dz*wall/r;
    }
    if(p.y>3.57&&r>2.96&&r<4.63){
      const near=smooth(2.96,3.36,r)*(1-smooth(4.02,4.63,r));
      p.y+=near*max(0,4.96-p.y);
    }
    if(p.y>6.58&&r<2.86){
      p.y+=smooth(1.25,1.78,r)*(1-smooth(2.49,2.86,r))*max(0,7.97-p.y);
    }
    // Taper the clearances around both bows so the companion glides
    // back into place as soon as the climber gets past the ribbon.
    if(H.z>front(blue)){
      const nearBow=1-smooth(1.3,1.71,abs(p.x-blue.x));
      const height=smooth(.12,.5,p.y)*(1-smooth(2.64,3.38,p.y));
      p.z=mix(p.z,max(p.z,front(blue)+.9),nearBow*height);
    }
    if(H.y>pink.h-.12){
      const nearBow=(1-smooth(1.57,2.14,abs(p.x-pink.x)))*
        (1-smooth(.77,1.27,abs(p.z-pink.z+.62)));
      p.y+=nearBow*max(0,pink.h+1.26-p.y);
    }
    p.z=max(-10.08,p.z);
    // If a wall squeezes it back towards his face, drift over the hat.
    const gap=abs((p.x-H.x)*right.x+(p.z-H.z)*right.z);
    p.y+=.83*(1-smooth(.12,.52,gap));
  }
  function accompany(dt,scene){
    littleShadow.visible=false;
    if(part==='fall'||(part==='land'&&age<=releaseStart))return;
    const release=part==='land'?smooth(releaseStart,releaseEnd,age):1;
    if(heart.parent!==scene){
      if(heart.parent!==night&&heart.parent!==day){
        scene.attach(heart);
        origin.copy(heart.position);initial.copy(heart.quaternion);
      }else scene.add(heart);
      // The two sides of the doorway have different world origins.
      anchor.copy(H);
    }
    const quiet=reduced.matches;
    const beat=quiet?0:sin(t*3.24),drift=quiet?0:sin(t*1.94);
    const outside=scene===day?(part==='opening'?smooth(2.92,4.24,age):1):0;
    right.set(1,0,0).applyQuaternion(cam.quaternion);right.y=0;right.normalize();
    back.set(-right.z,0,right.x);
    anchor.lerp(H,quiet?1:1-Math.exp(-dt*7.6));
    lag.subVectors(anchor,H);
    const doorway=scene===night?smooth(0,1.88,hole.centerZ-H.z):1;
    const side=mix(mix(.71,.604,doorway),.728,outside)+.033*drift+clamp(lag.dot(right),-.18,.37);
    const depth=.09+clamp(lag.dot(back),-.32,.49);
    const p=heart.position.copy(H).addScaledVector(right,side).addScaledVector(back,depth);
    p.y+=1.02+.069*beat+clamp(lag.y,-.29,.31)+hover;
    if(scene===day){
      if(indoors||sequence||steps)houseHeart(p);
      else{avoidScenery(p);castHeartShadow(p,outside)}
    }
    if(release<1){
      // Lead with a little depth, clearing his hands before moving
      // sideways. Ease the rise in after the heart clears his chin.
      const up=smooth(.16,1,release);
      p.x=mix(origin.x,p.x,release)+.049*sin(PI*release);
      p.z=mix(origin.z,p.z,release)+.19*sin(PI*release);
      p.y=mix(origin.y,p.y,.18*release+.82*up)+.053*sin(PI*up);
    }
    tilt.setFromEuler(turn.set(.06*beat,.21*drift,-.085+.095*beat,'YXZ'));
    facing.copy(cam.quaternion).multiply(tilt);
    heart.quaternion.copy(initial).slerp(facing,release);
    heart.children[0].material.emissiveIntensity=release*mix(mix(.48,.22,doorway),.09,outside);
  }
  function tick(now){
    if(!part)return;
    const dt=clamp((now-last)*.001,0,.085);last=now;t+=dt;age+=dt;
    if(part==='fall'&&age>=hole.duration)arrive();
    if(part==='fall'){
      hole.update(t,age,hero,cam);
      hero.rotation.y=mix(hero.rotation.y,landingYaw,smooth(hole.duration-2.1,hole.duration-.08,age));
      gate.update(t,0);
      boy.animate(t,dt,0,'fall',age/hole.duration);
    }else if(part!=='play')threshold(dt);
    else{
      lightScene(1);
      if(indoors)house.advanceParts(dt*(reduced.matches?1.6:1));
      if(sequence)passage(dt);
      else if(steps)stairTravel(dt);
      else if(indoors)inRoom(dt);
      else{travel(dt);if(!sequence)follow(dt)}
    }
    syncJump();showTarget();
    const scene=hero.parent;
    const through=part==='opening'&&scene===night;
    if(!through&&scene===night)vaultLight(0);
    if(scene===day&&sequence&&!sequence.out&&cam.position.z>doorZ+.08)env.room.visible=false;
    bridge.visible=through;
    if(scene===day||through){
      if(!indoors||sequence)env.update(t);
      marker.scale.setScalar(1+.14*sin(6*t));
      shadow.visible=!climb&&!steps&&hero.visible&&(!through||H.z<11.44);
      const under=flight?terrain.surface(H.x,H.z,H.y):H.y;
      const altitude=smooth(.01,2.86,H.y-under);
      shadow.position.set(H.x,under+.01,H.z+(through?entrance()-exitZ:0));
      shadow.scale.setScalar(1-.37*altitude);
      shadow.material.opacity=(.55-.43*altitude)*(1-.83*(bedtime?.boy?.sit||rest?.sit||0));
    }
    /* resident update */
    accompany(dt,scene);
    if(residents)finishMoment(dt);
    if(bedtime){bedDetails(bedtime);lapScene(bedtime,dt)}
    if(part==='play'){glideHeart(dt);petDetails()}
    const dayMix=scene===day?(part==='opening'?smooth(2.92,4.24,age):1):0;
    roomDetail=scene===day?(sequence||indoors?1:doorFocus()):0;
    print.render(scene,cam,through?day:null,entrance()-exitZ,dayMix,roomDetail);
    petControls();
    hoverFurniture();
    if(!roomReady&&t>.72)roomReady=house.prepare();
    frameID=requestAnimationFrame(tick);
  }
  return {start,stop};
}
