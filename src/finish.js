// The same doorway belongs to the exterior and the furnished room. The
// camera can see its edge even on the gift lids, before the room is built.
const portal=buildPortal(portalGroup);
for(const q of [portal.frame,portal.leaf,portal.knob])batch(q);
portalGroup.traverse(o=>{o.castShadow=false;o.receiveShadow=false});
const shell={baseY,twilight,cz:cake.z,azimuth,doorZ,scene,portal,portalGroup,stairAt,bottom,topStory,staircase,build,prepare,fixtures,sweeps,setSweep,resetParts,advanceParts};
const map=shell.map=cottageMap(shell);
scene.visible=false;
// Construct the concealed rooms in stages. Each frame can finish one job
// while the traveller is still outside. Opening the door also works if a
// player skips the introduction or the tab is briefly suspended.
const jobs=assemble();
let furnished=false;
function prepare(){return furnished||(furnished=jobs.next().done)}
function build(){while(!prepare()){}}
function *assemble(){
  joinery=makeJoinery();yield;
  stageFloor(false);yield;
  buildKitchen();yield;
  buildStudy();yield;
  buildLounge();yield;
  buildBerryDishes();yield;
  spiral();buildPendant();yield;
  level=topStory;
  stageFloor(true);yield;
  buildBedroom();yield;
  buildBerryBeds(map.layout);yield;
  // Bake soft footprints into two circular floor overlays. The ellipse on
  // the rug is reserved for the travelling shadow of the player.
  [bottom,topStory].forEach((floor,up)=>{
    const r=up?2.399:4.393;
    const ao=texture(768,768,(c,w,h)=>{
      c.translate(w/2,h/2);c.scale(w/(2*r),w/(2*r));
      for(const q of map.floors[up]){
        if(q.rail||q.step!==undefined&&q.step>9)continue;
        c.save();c.translate(q.x+.031,q.z+.022);c.rotate(-q.yaw*rad);
        for(let i=1;i<=13;i++){
          const b=.42*(i/13)**2;
          c.fillStyle=q.step!==undefined?'#57200e04':'#4d1e100b';
          c.beginPath();
          if(q.round)c.arc(0,0,.44*q.w+b,0,tau);
          else c.roundRect(-.465*q.w-b,-.455*q.d-b,.93*q.w+2*b,.91*q.d+2*b,.08+b);
          c.fill();
        }
        c.restore();
      }
      if(up)c.clearRect(1.04,-1.79,1.42,1.34);
    });
    const contact=M(floor,new T.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false}),0,.003,0,new T.CircleGeometry(r,128));
    contact.rotation.x=-pi/2;contact.castShadow=false;
  });
  // Keep stair geometry separate for hit testing.
  yield;
  for(const g of parts)g.visible=false;
  for(const g of parts){
    g.visible=true;batch(g,true);g.visible=false;
  }
  yield;
  batch(staircase,true);yield;
  bottom.remove(staircase);batch(bottom,true);bottom.add(staircase);yield;
  batch(topStory,true);
  for(const g of parts)g.visible=true;
  finishParts();
  geos.clear();colors.clear();
  scene.traverse(o=>{o.castShadow=false;o.receiveShadow=false});
  scene.updateMatrixWorld(true);
}
return shell;
