const insideURL="@@inside.png@@";
// Short pieces of coloured paper, with the slightly skewed cut and dark edge
// of the printed confetti. The canvas shares the card's RAF, including pause.
function makeConfetti(host){
 const layer=document.createElement('canvas');
 layer.dataset.part='confetti';
 layer.setAttribute('aria-hidden','true');
 layer.style.pointerEvents='none';
 layer.hidden=true;
 host.appendChild(layer);
 const pen=layer.getContext('2d');
 // Front, underside and cut edge, in the six printed hues plus ivory.
 const palette=[
   ['#83d135','#b6ec5b','#54a524'],
   ['#f44f76','#ff91a0','#d53655'],
   ['#50b5fa','#87dffc','#2a8de6'],
   ['#9956f7','#c695ff','#7137db'],
   ['#ffb226','#ffdc69','#df8917'],
   ['#eb73b1','#ffadd6','#ce5095'],
   ['#fffefa','#fff2ca','#e4c3af']
 ];
 const pick=(a,b)=>a+Math.random()*(b-a);
 const tau=2*Math.PI;
 let w=0,h=0,dpr=1,age=0,bits=[];
 function resize(width,height){
   w=width;h=height;
   dpr=Math.min(2,devicePixelRatio||1,Math.sqrt(4400000/(w*h)));
   layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);
   layer.style.width=w+'px';layer.style.height=h+'px';
   pen.setTransform(dpr,0,0,dpr,0,0);
 }
 function clear(){
   if(!bits.length)return;
   pen.clearRect(0,0,w,h);layer.hidden=true;bits=[];
 }
 function fire(left,right){
   clear();age=0;layer.hidden=false;
   const count=Math.round(Math.min(112,53+Math.min(w,h)*.064));
   for(const side of [-1,1]){
     const [x,y]=side<0?left:right;
     const headroom=y/h;
     for(let i=0;i<count;i++){
       // Two fan-shaped jets, with a small number of faster pieces which cross
       // in front of the card. Vertical air resistance gives way to a slow fall.
       const crossing=Math.random()<.265;
       const spread=Math.random();
       const dx=side*(crossing?-pick(.095,.545):.035+spread*.382);
       const heightFactor=(crossing?pick(.74,1.23):pick(.36,1.33)-.24*spread);
       const rise=Math.max(.065,headroom*heightFactor);
       const drag=pick(3.7,6.5),fall=pick(.365,.74);
       const impulse=rise+fall*(1+Math.log1p(rise*drag/fall))/drag;
       const depth=Math.random();
       bits.push({
         x:x/w+pick(-.012,.012),y:headroom+pick(-.015,.015),dx,drag,fall,impulse,
         launch:i<count*.82?pick(0,.075):pick(.075,.195),
         drift:pick(-.026,.026),sway:pick(.009,.039),freq:pick(3.4,7.6),
         phase:pick(0,tau),pitch:pick(-1.1,1.1),tumble:pick(6,14)*(Math.random()<.5?-1:1),
         roll:pick(-1.6,1.6),spin:pick(-5.5,5.5),depth,
         aspect:pick(1.08,1.62),slant:pick(-.26,.26),
         tint:palette[(i+Math.floor(pick(0,6)))%palette.length]
       });
     }
   }
   bits.sort((a,b)=>a.depth-b.depth);
 }
 function draw(dt){
   if(!bits.length)return false;
   age+=dt;
   pen.clearRect(0,0,w,h);
   const size=Math.max(5.6,Math.min(14.5,Math.min(w,h)*.017));
   let live=false;
   for(const b of bits){
     const t=age-b.launch;
     if(t<0){live=true;continue}
     const out=1-Math.exp(-b.drag*t),phase=b.phase+b.freq*t;
     const x=w*(b.x+b.dx*out+b.drift*t)+Math.min(w,h)*b.sway*Math.sin(phase)*out;
     const y=h*(b.y-b.impulse*out+b.fall*t)+Math.min(w,h)*.018*Math.cos(phase*1.25)*out;
     if(y>h+36&&t>.58)continue;
     live=true;
     if(x< -40||x>w+40||y< -40)continue;
     const pitch=b.pitch+b.tumble*(t*.68+out*.32);
     const roll=b.roll+b.spin*(t*.46+out*.29)+.57*Math.sin(phase);
     const tilt=Math.cos(pitch),rotX=Math.cos(roll),rotY=Math.sin(roll);
     const width=size*(.56+.72*b.depth)*Math.min(1,.56+15*t);
     const height=width*b.aspect*Math.max(.072,Math.abs(tilt));
     const skew=width*(b.slant+.21*Math.sin(pitch));
     pen.setTransform(dpr*rotX,dpr*rotY,-dpr*rotY,dpr*rotX,dpr*x,dpr*y);
     pen.globalAlpha=(.86+.14*b.depth)*Math.min(1,Math.max(0,(3.44-age)*3.4));
     pen.fillStyle=b.tint[tilt>0?0:1];pen.strokeStyle=b.tint[2];
     pen.lineWidth=Math.min(.92,width*.085);
     pen.beginPath();
     pen.moveTo((-width-skew)/2,-height/2);pen.lineTo((width-skew)/2,-height/2);
     pen.lineTo((width+skew)/2,height/2);pen.lineTo((-width+skew)/2,height/2);
     pen.closePath();pen.fill();pen.stroke();
   }
   pen.setTransform(dpr,0,0,dpr,0,0);pen.globalAlpha=1;
   if(!live||age>3.44){clear();return false}
   return true;
 }
 return {resize,clear,fire,draw};
}

// Local paper coordinates. The wax stays fixed to its folding tab while the
// tip and the inner light bend by different amounts around the same wick.
function makeFlame(layer,x,y,index,wake){
 const pen=layer.canvas.getContext('2d');
 pen.translate(x,y);
 pen.lineCap='round';
 const phase=index*2.41, lean=index%2?-1:1;
 const button=document.createElement('button');
 button.type='button';
 button.className='wick';
 button.hidden=true;
 document.body.appendChild(button);
 let outAt=null,settled=false;
 function reset(){
   outAt=null;settled=false;
   button.removeAttribute('aria-disabled');
   button.setAttribute('aria-label','吹灭第 '+(index+1)+' 根蜡烛');
 }
 reset();
 button.addEventListener('click',()=>{
   // Leave the spent wick in place so a second tap cannot close the card.
   if(outAt!==null)return;
   outAt=performance.now();
   button.setAttribute('aria-disabled','true');
   button.setAttribute('aria-label','第 '+(index+1)+' 根蜡烛已熄灭');
   wake();
 });

 const glow=pen.createRadialGradient(0,-24,4,0,-24,49);
 glow.addColorStop(0,'#ffcc64b8');glow.addColorStop(.48,'#ffd6685c');glow.addColorStop(1,'#ffdb8500');
 const gold=pen.createLinearGradient(0,-50,0,0);
 gold.addColorStop(0,'#ffab57');gold.addColorStop(.64,'#ffbd55');gold.addColorStop(1,'#ff884c');
 function wick(){
   pen.beginPath();pen.ellipse(0,.6,20.5,4.2,0,0,Math.PI*2);
   pen.lineWidth=2.3;pen.strokeStyle='#fff7f5';pen.stroke();
   pen.fillStyle=index%2?'#a0ebf8':'#ffadc3';pen.fill();
   pen.beginPath();pen.moveTo(0,0);pen.quadraticCurveTo(-lean*2,-5,lean*1.2,-10);
   pen.lineWidth=3.8;pen.strokeStyle='#754347';pen.stroke();
 }
 function drop(tip,height,r,fill,edge){
   pen.beginPath();
   pen.moveTo(tip,-height);
   pen.bezierCurveTo(tip*.62+r*.55,-height*.79,r*1.08,-height*.57,r,-height*.33);
   pen.bezierCurveTo(r*.94,height*.105,-r*.94,height*.105,-r,-height*.33);
   pen.bezierCurveTo(-r*1.08,-height*.57,tip*.62-r*.55,-height*.79,tip,-height);
   pen.closePath();
   if(edge){
     pen.lineWidth=6.5;pen.strokeStyle='#fff8e7';pen.stroke();
     pen.lineWidth=2.6;pen.strokeStyle='#f48752';pen.stroke();
   }
   pen.fillStyle=fill;pen.fill();
 }
 function flame(time,blow){
   const t=time*(1+index*.037)+phase;
   const drift=3.2*Math.sin(t*4.3)+1.7*Math.sin(t*8.7+phase)+.75*Math.sin(16*t);
   const lift=2.3*Math.sin(6*t+phase)+1.5*Math.sin(t*11.6)+.6*Math.cos(21*t);
   const size=1-blow*blow;
   pen.save();
   pen.globalAlpha=size*(.9+.08*Math.sin(t*7));
   pen.fillStyle=glow;pen.fillRect(-50,-74,100,100);
   pen.globalAlpha=Math.min(1,size*2);
   pen.translate(0,-5-5*blow);
   pen.rotate(lean*blow*.97);
   pen.scale(size,size);
   drop(drift,48+lift,15.3-lift*.23,gold,true);
   pen.translate(0,-.6);
   drop(drift*.56,28+lift*.68,8.3,'#fff6c2',false);
   pen.restore();
 }
 function smoke(p){
   const h=50*p,spread=4+6*p;
   pen.save();
   pen.translate(lean*(1+8*p),-10-40*p*p);
   pen.globalAlpha=Math.sin(p*Math.PI)*.65;
   pen.beginPath();pen.moveTo(0,0);
   pen.bezierCurveTo(-lean*spread,-h*.3,lean*spread*1.65,-h*.51,lean*2,-h*.77);
   pen.quadraticCurveTo(-lean*spread,-h*.94,-lean*spread*.4,-h);
   pen.lineWidth=5+p*2;pen.strokeStyle='#fff9f3';pen.stroke();
   pen.lineWidth=2.8;pen.strokeStyle='#ae8d9d';pen.stroke();
   pen.restore();
 }
 function draw(now,still){
   if(settled)return false;
   pen.clearRect(-56,-126,112,158);
   wick();
   if(outAt===null){
     flame(still?0:now/1000,0);
     return !still;
   }
   const age=Math.max(0,now-outAt);
   if(still||age>=1120){settled=true;return false}
   if(age<195)flame(now/1000,age/195);
   if(age>120)smoke((age-120)/1000);
   return true;
 }
 return {button,layer,draw,reset};
}

// Keep the printed stars intact. Only the light falling on the ribbon changes.
function makeStars(layer,wake){
 const ctx=layer.canvas.getContext('2d');
 const centers=[[418,372],[498,354],[594,345.5],[690,354],[770,372]];
 const fadeOut=150,relightAt=1000,fadeIn=240;
 const smooth=t=>t*t*(3-2*t);
 const stars=centers.map(([x,y],i)=>{
   const cool=i%2;
   const halo=ctx.createRadialGradient(x,y,0,x,y,46);
   halo.addColorStop(0,cool?'#efffffaf':'#fffef6');
   halo.addColorStop(.34,cool?'#bdfaffcc':'#fff8d8e8');
   halo.addColorStop(.49,cool?'#b1eeff9e':'#ffe499b0');
   halo.addColorStop(1,cool?'#94deff00':'#ffca7200');
   const button=document.createElement('button');
   button.type='button';button.hidden=true;button.className='star';
   button.setAttribute('aria-label','让第 '+(i+1)+' 颗星星暗下去，一秒后重新亮起');
   document.body.appendChild(button);
   const star={x,y,halo,button,start:null,level:1,from:1};
   button.addEventListener('click',()=>{
     // A second tap extends the dark interval without a jump in brightness.
     star.from=star.level;
     star.start=performance.now();
     wake();
   });
   return star;
 });
 function place(project,active){
   const points=centers.map(([x,y])=>project(x,y));
   for(const [i,star] of stars.entries()){
     star.button.hidden=!active;
     if(!active){star.start=null;star.level=1;continue}
     const [x,y]=points[i];
     // Give small stars more room on touch screens, splitting the space
     // at the midpoint. Flames and balloons take priority at the edges.
     const r=Math.max(22,project(star.x+34,star.y)[0]-x);
     const left=i?Math.max(x-r,(x+points[i-1][0])/2):x-r;
     const right=i+1<points.length?Math.min(x+r,(x+points[i+1][0])/2):x+r;
     Object.assign(star.button.style,{left:left+'px',top:y-r+'px',
       width:right-left+'px',height:2*r+'px'});
   }
 }
 function draw(now,still){
   ctx.clearRect(layer.x,layer.y,464,138);
   const time=now*.001;
   let pending=false;
   for(const [i,star] of stars.entries()){
     const {x,y,halo,start}=star;
     const base=still ? .36 : .36+.105*Math.sin(time*(1.84+.12*i)+2.4*i)+.038*Math.sin(3.33*time-i);
     if(start!==null){
       const age=Math.max(0,now-start);
       if(!still&&age<fadeOut)star.level=star.from*(1-smooth(age/fadeOut));
       else if(age<relightAt)star.level=0;
       else if(!still&&age<relightAt+fadeIn)star.level=smooth((age-relightAt)/fadeIn);
       else{star.level=1;star.start=null}
       if(star.start!==null)pending=true;
     }
     if(star.level===0)continue;
     ctx.globalAlpha=base*star.level;
     ctx.fillStyle=halo;ctx.fillRect(x-46,y-46,92,92);
   }
   ctx.globalAlpha=1;
   return pending;
 }
 return {place,draw};
}

// Closed prisms in the card's upright reference view. The paper textures
// use the same pre-daylight colours as the supplied artwork.
function makeParcels(sheet,inside){
 const boxes=[
   {name:'blue',dx:21,dy:-49,depth:128,
    body:[170,817,142,104],lid:[167,796,147,25],
    paper:'#639eea',side:['#5797ee','#457dc4'],cap:['#77abf6','#578ddb'],
    band:[852,18,'#4589d5','#60a2ea','#3477c0']},
   {name:'gold',dx:16,dy:-36,depth:93,
    body:[188,713,104,77],lid:[186,698,108,19],
    paper:'#aaa67b',side:['#9f904b','#916d35'],cap:['#ab9d64','#997c45'],
    band:[735,19,'#924014','#a5531d','#813003']},
   {name:'lilac',dx:-22,dy:-59,depth:150,
    // The loose cap slips over the top 25 units of the walls.
    body:[888,801,153,137],lid:[882,796,169,30],
    paper:'#9773b4',side:['#8c629b','#754877'],cap:['#844a72','#6e395b']}
 ];
 function gradient(c,x,y,colors){
   const g=c.createLinearGradient(0,0,x,y);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
   return g;
 }
 // In local side coordinates u runs from the front edge to the back,
 // v runs down from the top. Both panels continue the same wrapping.
 function side(c,box,lid,y,h){
   const d=box.depth;
   c.fillStyle=gradient(c,d,0,lid?box.cap:box.side);c.fillRect(0,0,d,h);
   if(box.name==='blue'){
     // Match the light stripes crossing the front corner at y=810,868...
     c.fillStyle=lid?'#9db0fa99':'#9c9efb91';
     for(let v=810-y-58*3;v<h;v+=58){
       c.beginPath();c.moveTo(0,v);c.lineTo(0,v+27);
       c.lineTo(d,v+27+d);c.lineTo(d,v+d);c.fill();
     }
   }
   if(!lid&&box.band){
     const [at,size,base,highlight,edge]=box.band;
     c.fillStyle=base;c.fillRect(0,at-y,d,size);
     c.fillStyle=highlight;c.fillRect(0,at-y,d,2);
     c.fillStyle=edge;c.fillRect(0,at-y+size-2,d,2);
   }
   if(lid&&box.name==='gold'){
     c.fillStyle='#995125';c.fillRect(d*.42,0,d*.19,h);
   }
   if(!lid&&box.name!=='lilac'){
     c.fillStyle=gradient(c,0,15,['#4113359e','#41133500']);c.fillRect(0,0,d,15);
   }
   c.fillStyle='#fff5ed42';c.fillRect(0,0,d,1.8);
   c.fillStyle='#2c112c33';c.fillRect(0,h-2,d,2);
 }
 function face(c,box,lid,x,y,w,h){
   // Only sample the original front. The pale hollow edges are excluded.
   const crop=box.name==='blue'?[172,309]:box.name==='gold'?[189,290]:
     lid?[884,1050]:[890,1039];
   // Continue the paper and ribbon up to the actual rim, behind the cap.
   if(box.name==='lilac'&&!lid){
     c.drawImage(inside,890,832,149,3,x,y,w,35);
     c.drawImage(inside,890,835,149,y+h-835,x,835,w,y+h-835);
   }else c.drawImage(inside,crop[0],y,crop[1]-crop[0],h,x,y,w,h);
   if(lid){
     c.fillStyle='#fffbf550';c.fillRect(x,y,w,1.5);
     c.fillStyle='#45153133';c.fillRect(x,y+h-2,w,2);
   }else if(box.name!=='lilac'){
     const seam=c.createLinearGradient(0,y+3,0,y+11);
     seam.addColorStop(0,'#4516374a');seam.addColorStop(1,'#45163700');
     c.fillStyle=seam;c.fillRect(x,y,w,11);
   }
   c.fillStyle='#fff4f44a';c.fillRect(x,y,1.6,h);c.fillRect(x+w-1.6,y,1.6,h);
 }
 function top(c,box,lid,x,y,w){
   const {dx,dy,depth:d,name}=box;
   c.save();
   c.transform(1,0,dx/d,dy/d,x,y);
   c.beginPath();c.rect(0,0,w,d);c.clip();
   c.fillStyle=box.paper;c.fillRect(0,0,w,d);
   if(lid&&name==='blue'){
     // Complete the entire striped lid, including the part under the gold box.
     c.fillStyle='#74b7ff';c.fillRect(0,0,w,d);
     c.fillStyle='#9fb5ff';
     for(let u=42-62*2;u<w;u+=62){
       c.beginPath();c.moveTo(u,0);c.lineTo(u+31,0);
       c.lineTo(u+31+d*.55,d);c.lineTo(u+d*.55,d);c.fill();
     }
   }else if(lid&&name==='gold'){
     c.fillStyle='#b9bc9f';c.fillRect(0,0,w,d);
     c.fillStyle='#ae7e5b';c.fillRect(0,d*.42,w,d*.19);
   }else if(lid){
     c.fillStyle='#9f72af';c.fillRect(0,0,w,d);
     c.fillStyle='#acb3da';c.fillRect(61,0,43,d);
   }
   c.restore();
   if(!lid||name==='blue')return;
   // Retain the printed wrapping and the ivory bow.
   const print=name==='gold'
     ? 'M187 698 L202 662.4 H300.7 L291 698Z'
     : 'M880 737.5 H1029.3 L1039.6 765.4 1061.3 772.3 V780 L1045 780 1051 796 H892 L888 780 H860.5 V771 L886 762Z';
   c.save();c.clip(new Path2D(print));c.drawImage(inside,0,0);c.restore();
   if(name==='gold'){
     // The source print has a balloon knot on it. Continue the clean
     // cross-band and the lengthwise ribbon to the back lip instead.
     c.drawImage(inside,211,662,10,36,222,662,43,36);
     c.save();c.translate(225.5,698);c.transform(1,0,-.365,1,0,0);
     const ribbon=gradient(c,21,0,['#aa5926','#b07954','#b17c57','#ac7752','#a2653a']);
     c.fillStyle=ribbon;c.fillRect(0,-36,21,36);
     c.restore();
     // Extend only the plain end of the wrap to the new back corner.
     c.save();c.clip(new Path2D('M265 662 H310 L294 698 H265Z'));
     c.translate(310,662);c.transform(1.22,0,-.14,1,0,0);
     c.drawImage(inside,-301,-662);c.restore();
   }
 }
 function contact(c,x,y,w,dx,dy){
   c.save();
   c.translate(x,y+1.4);c.shadowBlur=7;c.shadowColor='#43163470';
   c.fillStyle='#42113347';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);
   c.lineTo(w+dx,dy);c.lineTo(dx,dy);c.closePath();c.fill();
   c.restore();
 }
 function part(box,lid){
   const [x,y,w,h]=lid?box.lid:box.body;
   const {dx,dy,depth:d}=box;
   return sheet(box.name+(lid?'-lid':'-parcel'),x+Math.min(0,dx)-12,y+dy-4,
     w+Math.abs(dx)+24,h-dy+8,c=>{
       if(!lid)contact(c,x,y+h,w,dx,dy);
       // A continuous opaque base closes the back and underside. A half
       // pixel of bleed seals the angled seams between adjacent panels.
       const span=dx>0?w:-w;
       const hull=new Path2D(`M${dx>0?x:x+w} ${y} l${dx} ${dy} h${span} v${h} l${-dx} ${-dy} h${-span}Z`);
       c.fillStyle=box.paper;c.fill(hull);
       c.strokeStyle=box.paper;c.lineWidth=1;c.stroke(hull);
       for(const edge of dx>0?[x,x+w]:[x+w,x]){
         c.save();c.transform(dx/d,dy/d,0,1,edge,y);
         c.beginPath();c.rect(0,0,d,h);c.clip();
         side(c,box,lid,y,h);c.restore();
       }
       face(c,box,lid,x,y,w,h);
       top(c,box,lid,x,y,w);
     },2);
 }
 return boxes.map(box=>{
   const body=part(box,false),lid=part(box,true);
   return {box,body,lid,at(bodyPose,lidPose=bodyPose){
     body.at(bodyPose);lid.at(lidPose);
   }};
 });
}

// The mounted print uses the boy's own single-figure photograph. Coordinates
// are in the 1254-pixel original, with the same cut-paper projection as the lid.
function makeKeepsake(sheet,frontEdge,redraw){
  const print=new Image();
  const cut=new Path2D(`
    M448 331 L445 321 L451 136 Q433 144 433 125 L430 105
    L407 94 Q396 85 406 75 Q411 70 433 59 L439 32
    Q443 15 458 27 L475 45 L504 42 Q527 37 503 75
    L516 99 Q523 117 507 117 L617 244
    Q656 235 684 248 L707 258 L741 277 L762 292 L783 310
    L787 325 L813 365 L818 376 L822 426 L820 439
    L806 480 L791 499 Q776 552 744 577 Q715 602 688 612
    L701 631 L713 644 Q748 634 771 655 Q797 679 788 721
    Q809 754 809 781 Q807 833 764 838 L774 892
    Q778 915 751 928 L752 1003 Q749 1020 716 1025
    L710 1076 L718 1089 L726 1110 L751 1135 Q760 1146 757 1176
    Q754 1206 677 1198 L639 1194 Q630 1209 555 1206
    Q492 1200 491 1177 L491 1150 L505 1096 L518 1079
    L520 1023 Q491 1016 490 1000 L497 924
    Q471 912 472 891 L490 826 Q466 798 469 771
    Q478 712 524 659 L546 632 L555 623 Q512 611 473 579
    L453 568 L430 547 L404 524 L394 499 L382 479 L386 425
    L385 406 Q406 350 448 331 Z
    M605 1032 L628 1025 L632 1026 L633 1078 L625 1085
    L617 1117 L609 1119 L602 1094 L596 1085 Z
  `);
  // Keep a full-resolution cutout just for the printed card.
  const paper=document.createElement('canvas');
  paper.width=512;paper.height=1256;
  const layer=sheet('wooden-keepsake',790,448,348,656,()=>{},3);
  const pen=layer.canvas.getContext('2d');
  const still=document.createElement('div');
  still.id='wooden-boy';still.setAttribute('role','img');still.setAttribute('aria-label','站在贺卡上的木雕小男孩');
  still.hidden=true;document.body.append(still);
  let loaded=false,inside=true,flight=0,active=false,project,pose;
  // The hat rests behind the front wall. The lid only uncovers it.
  const restX=976,restY=frontEdge+194,restScale=.197;
  const ease=(a,b,x)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)};
  const mix=(a,b,t)=>a+(b-a)*t;
  function draw(ctx,x,y,scale,angle){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(paper,352-620,-1207);
    ctx.restore();
  }
  function shade(x,y,width,h,opacity){
    pen.save();pen.translate(x,y);pen.scale(width,h);
    const g=pen.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(103,52,49,'+opacity+')');
    g.addColorStop(.52,'rgba(136,62,63,'+opacity*.53+')');
    g.addColorStop(1,'rgba(135,57,60,0)');
    pen.fillStyle=g;pen.fillRect(-1,-1,2,2);pen.restore();
  }
  function paint(){
    still.hidden=true;
    if(!active||!loaded||inside){layer.at(pose,0);return}
    // His hat is visible under the lid. Wait for his face to clear the rim.
    if(flight>=.2)exploration.stamp('boy');
    layer.at(pose);
    pen.clearRect(layer.x,layer.y,348,656);
    const lift=ease(0,.45,flight),place=ease(.45,1,flight);
    const across=ease(.29,.88,flight);
    const x=mix(restX,1007,across);
    const y=mix(mix(restY,754,lift),1046,place);
    const p=ease(.64,1,flight);
    shade(x-6,1045,54,10,p*.24);
    shade(x,1045,30,5,p*.39);
    pen.save();
    // Come straight up behind the lip before passing in front of the box.
    if(flight<.45){
      pen.beginPath();pen.rect(layer.x,layer.y,348,frontEdge-layer.y);pen.clip();
    }
    draw(pen,x,y,mix(restScale,.214,across),.052*Math.sin(flight*2*Math.PI));
    pen.restore();
    if(flight===1){
      const [left,top]=project(x-33,y-257),[right,bottom]=project(x+45,y+4);
      Object.assign(still.style,{left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px'});
      still.hidden=false;
    }
  }
  print.onload=()=>{
    const ink=paper.getContext('2d');
    ink.translate(-352,0);ink.clip(cut,'evenodd');ink.drawImage(print,0,0);
    // Lift the midtones most, keeping the eyes dark and highlights distinct.
    const light=new Uint8ClampedArray(256);
    for(let i=0;i<256;i++){
      const t=i/255;
      light[i]=i+(1-t)*(14+184*t);
    }
    const pixels=ink.getImageData(0,0,paper.width,paper.height),rgb=pixels.data;
    for(let i=0;i<rgb.length;i+=4){
      if(!rgb[i+3])continue;
      rgb[i]=light[rgb[i]];rgb[i+1]=light[rgb[i+1]];rgb[i+2]=light[rgb[i+2]];
    }
    ink.putImageData(pixels,0,0);
    loaded=true;if(active)redraw();
  };
  print.src='@@gift.png@@';
  return {
    get inside(){return inside},
    get moving(){return !inside&&flight<1},
    drawInside(ctx){
      if(loaded&&inside)draw(ctx,restX,restY,restScale,0);
    },
    take(){inside=false;flight=0},
    place(m,map,enabled,shut){
      pose=m;project=map;active=enabled;
      // Reset under the closed lid so folding cannot flash a second hat.
      if(!enabled&&shut){inside=true;flight=0}
      paint();
    },
    advance(dt,stillMotion){
      if(inside||flight===1)return false;
      flight=stillMotion?1:Math.min(1,flight+dt/1260);paint();
      return flight<1;
    }
  };
}

// A separate paper cap fits over the box. Carry it forward onto the
// card's floor, keeping the bow and all three printed faces together.
function makePinkGift(sheet,parcel,wake){
 const {box,lid}=parcel;
 const {dx,dy,depth}=box;
 const [x,y,w,h]=box.body,[lx,ly,width,thickness]=box.lid;
 const sx=-dx/depth,sy=-dy/depth;
 const layer=sheet('pink-cap',697,547,480,565,()=>{},2);
 const c=layer.canvas.getContext('2d');
 const frontEdge=y-1.6;
 const boy=makeKeepsake(sheet,frontEdge,paint);
 const button=document.createElement('button'),capHit=document.createElement('span');
 button.type='button';button.id='pink-gift';button.hidden=true;
 button.appendChild(capHit);document.body.appendChild(button);
 let pose,project,active=false,open=false,progress=0,takeRequested=false;
 function updateAction(){
   const take=open&&boy.inside;
   button.setAttribute('aria-label',take?'从粉色礼物盒拿出木雕小男孩':open?'合上粉色礼物盒':'打开粉色礼物盒');
   button.style.cursor=take?'grab':'pointer';
   if(active)hit(button,[[856,731],[1065,y+h+3]],take?6:0);
 }
 function setOpen(value){
   open=value;
   takeRequested=false;
   updateAction();
   button.setAttribute('aria-expanded',String(open));
 }
 setOpen(false);
 button.addEventListener('click',()=>{
   if(!active||boy.moving)return;
   // A second tap anywhere on the parcel can arrive before the lid lands.
   if(open&&boy.inside)takeRequested=true;
   else setOpen(!open);
   wake();
 });
 function ramp(a,b,t){
   const v=Math.max(0,Math.min(1,(t-a)/(b-a)));
   return v*v*(3-2*v);
 }
 function gradient(x0,y0,x1,y1,...colors){
   const g=c.createLinearGradient(x0,y0,x1,y1);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
   return g;
 }
 function path(points){
   c.beginPath();c.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
   c.closePath();
 }
 function panel(points,fill){path(points);c.fillStyle=fill;c.fill()}
 // A small stationary fleck pattern on the uncoated liner. Generate it
 // once so that its grain stays on the paper as the shadows move.
 function stock(){
   const paper=document.createElement('canvas');paper.width=paper.height=80;
   const ctx=paper.getContext('2d');
   let seed=17;
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   for(let i=0;i<3800;i++){
     ctx.fillStyle=random()<.5?'#87415e0c':'#fffdfc35';
     ctx.fillRect(random()*80,random()*80,.4+random()*1.5,.35+random()*.6);
   }
   return c.createPattern(paper,'repeat');
 }
 const grain=stock();
 const rear=x+dx,backY=y+dy;
 const rim=[[rear,backY],[rear+w,backY],[x+w,y],[x,y]];
 // Bake the fine texture into both pieces of wrapping, including when
 // shut, without altering the transparent areas around the ribbon.
 for(const part of [parcel.body,lid]){
   const face=part.canvas.getContext('2d');
   face.save();face.globalCompositeOperation='source-atop';
   face.globalAlpha=.23;face.fillStyle=grain;
   face.fillRect(part.x,part.y,part.canvas.width/2,part.canvas.height/2);
   face.restore();
 }
 function cavity(){
   // Paper turns over a thin board edge and down inside the tray. At
   // this viewing angle the far and right liners hide the bottom.
   panel(rim,'#fff4e9');
   const a=[rear+3.5,backY+1.5],b=[rear+w-2.5,backY+1.5];
   const d=[x+2.4,frontEdge],e=[x+w-3.6,frontEdge],corner=[b[0],e[1]];
   const inner=[a,b,e,d];
   panel(inner,gradient(rear,backY,rear,y,'#f8ccd3','#ffe4e1','#f7d4d5','#edbfc9'));
   panel([b,e,corner],gradient(...b,...e,'#e2a7b6','#edb7c3','#f6c9cf'));
   c.save();path(inner);c.clip();
   // The turn-ins meet at a short diagonal fold, above the pale lining.
   const fold=b[1]+9;
   c.fillStyle='#eda1bb';c.fillRect(a[0],a[1],w,9);
   panel([b,e,[e[0],e[1]+9],[b[0],fold]],'#d981a0');
   panel([b,[b[0],fold],[b[0]-8,fold]],'#eb90af');
   c.fillStyle='#bf667439';c.fillRect(a[0],fold,b[0]-a[0],1);
   c.fillStyle='#ab60753d';c.fillRect(b[0]-1,fold,1,dy*-1);
   boy.drawInside(c);
   c.fillStyle=gradient(0,y-8,0,y,'#bd597100','#b8577030');
   c.fillRect(rear,y-8,w-dx,8);
   c.restore();
   c.fillStyle='#fff9eb';c.fillRect(945,frontEdge,40,2.3);
   c.save();c.globalAlpha=.45;panel(rim,grain);c.restore();
 }
 // Rotate a rigid box in three dimensions, then use the same oblique
 // projection as the other parcels. z measures height above the card.
 function motion(t){
   const slide=ramp(.17,.89,t),reach=ramp(.24,.82,t);
   const arc=Math.sin(Math.PI*slide);
   const startX=lx+(width+dx)/2,startY=y+h+dy/2;
   const cx=startX+(855-startX)*slide+74*arc,cy=startY+(1021-startY)*reach;
   const height=(y+h-ly-thickness+128*ramp(0,.40,t))*(1-ramp(.41,1,t));
   const size=1+.075*reach;
   const yaw=(-14*slide-3*arc)*Math.PI/180;
   const roll=.070*arc,pitch=.105*Math.sin(2*Math.PI*slide);
   const ca=Math.cos(yaw),sa=Math.sin(yaw),cr=Math.cos(roll),sr=Math.sin(roll);
   const cp=Math.cos(pitch),sp=Math.sin(pitch);
   function point(u,v,z,ground=false){
     u=(u-width/2)*size;v=(v-depth/2)*size;z*=size;
     const forward=v*cp-z*sp,up=v*sp+z*cp;
     const right=u*cr-up*sr;
     const dist=right*sa+forward*ca;
     return [cx+right*ca-forward*sa+sx*dist,cy+sy*dist-(ground?0:height+u*sr+up*cr)];
   }
   const corners=(z,ground=false)=>[[0,0],[width,0],[width,depth],[0,depth]].map(([u,v])=>point(u,v,z,ground));
   return {top:corners(thickness),base:corners(0),foot:corners(0,true),height};
 }
 function shadow(foot,height){
   const near=(1-ramp(0,180,height))*ramp(.51,.71,progress);
   if(!near)return;
   c.save();
   // The shadow reaches the floor only after the lid clears the box.
   // Cast only the penumbra onto the floor. Shadow offsets are measured
   // in canvas pixels, so the light source itself stays outside the sheet.
   c.translate(-600,0);
   c.shadowOffsetX=1205+height*.16;c.shadowOffsetY=6+height*.12;
   c.globalAlpha=near;c.shadowColor='#8b405b55';c.shadowBlur=12+height*.56;
   panel(foot,'#000');
   c.shadowOffsetX=1201;c.shadowOffsetY=3;c.shadowBlur=4;
   c.globalAlpha=1-ramp(0,15,height);
   panel(foot,'#000');
   c.restore();
 }
 const lidTop=new Path2D('M860 737H1029L1051 796H882Z');
 const bow=new Path2D('M860 771L892 761 887 739 939 744 966 741 1015 739 1023 762 1062 772 1062 780 1032 780 1028 792 969 770 944 770 899 793 889 781 860 780Z');
 const band=new Path2D();band.rect(lx,ly,width,thickness);
 const side=new Path2D('M860 737L882 796V826L860 767Z');
 // Sample the supplied paper print in local coordinates on each face.
 // Each pair of basis vectors projects a different physical plane.
 function print(origin,u,v,clip){
   c.save();c.transform(...u,...v,...origin);c.translate(-lx,-ly);
   c.clip(clip);
   c.drawImage(lid.canvas,lid.x,lid.y,lid.canvas.width/2,lid.canvas.height/2);
   c.restore();
 }
 function drawLid({top,base}){
   const [a,b,f,d]=top;
   const along=(p,q,n)=>[(q[0]-p[0])/n,(q[1]-p[1])/n];
   const u=along(d,f,width),down=along(d,base[3],thickness);
   const v=along(d,a,dy).map((n,i)=>n-u[i]*dx/dy);
   const skew=along(d,a,dx).map((n,i)=>n-down[i]*dy/dx);
   panel([a,b,f,base[2],base[3],base[0]],'#df789e');
   print(d,skew,down,side);
   print(d,u,down,band);
   print(d,u,v,lidTop);
   print(d,u,v,bow);
 }
 function hit(target,points,pad=0){
   const pixels=points.map(p=>project(...p));
   const xs=pixels.map(p=>p[0]),ys=pixels.map(p=>p[1]);
   const left=Math.min(...xs)-pad,top=Math.min(...ys)-pad;
   const width=Math.max(...xs)-left+pad,height=Math.max(...ys)-top+pad;
   Object.assign(target.style,{left:left+'px',top:top-Math.max(0,44-height)/2+'px',
     width:width+'px',height:Math.max(44,height)+'px'});
 }
 function paint(){
   const moving=progress>0;
   lid.at(pose,moving?0:1);
   layer.at(pose,moving?1:0);
   capHit.hidden=!moving;
   if(moving){
     c.clearRect(layer.x,layer.y,layer.canvas.width/2,layer.canvas.height/2);
     const cap=motion(progress);
     cavity();
     c.save();c.globalAlpha=1-ramp(0,.39,progress);
     panel(rim,'#92264d75');c.restore();
     shadow(cap.foot,cap.height);
     drawLid(cap);
     if(active)hit(capHit,[...cap.top,...cap.base],5);
   }
   button.dataset.state=progress===1?'open':progress===0?'closed':open?'opening':'closing';
   boy.place(pose,project,active,!moving);
 }
 function place(matrix,projectPoint,enabled){
   pose=matrix;project=projectPoint;active=enabled;
   button.hidden=!active;
   if(!active&&open)setOpen(false);
   if(active)updateAction();
   paint();
 }
 function advance(dt,still){
   if(takeRequested&&progress===1){
     takeRequested=false;boy.take();updateAction();
     paint();
   }
   const lifting=boy.advance(dt,still);
   const target=open?1:0;
   if(progress===target)return lifting;
   const duration=!active?330:open?1190:1100;
   progress=still?target:Math.min(1,Math.max(0,progress+(open?dt:-dt)/duration));
   paint();
   return progress!==target||lifting||takeRequested;
 }
 return {place,advance};
}

// Match the same cake paper under the printed sign and the fruit cutouts.
// These colours go through the card's daylight correction with the photo.
function upperIcing(c){
 const g=c.createLinearGradient(0,541,0,629);
 g.addColorStop(0,'#acbcf8');g.addColorStop(.33,'#b3c4fa');
 g.addColorStop(.78,'#a8bafa');g.addColorStop(1,'#afc1ff');
 c.fillStyle=g;c.fillRect(435,541,315,88);
}
function clearPrintedSign(c,inside){
 c.save();
 c.beginPath();c.rect(507,543,170,85);c.clip();
 upperIcing(c);
 // The photo has dark chocolate showing through the inner edges of
 // both berries. Continue their clean outer halves down to the doily.
 for(const x of [507,677]){
   c.save();c.translate(2*x,0);c.scale(-1,1);
   const edge=x===507
     ? 'M507 537 Q499 533 490 545 C472 565 462 608 483 623 Q487 626 507 625'
     : 'M677 537 Q685 533 695 545 C713 565 723 608 702 623 Q697 626 677 625';
   const half=new Path2D(edge);
   c.strokeStyle='#b9c7ff';c.lineWidth=5;c.stroke(half);
   c.clip(half);c.drawImage(inside,0,0);c.restore();
 }
 c.restore();
}

// Share Jem's hand-piped lettering between the paper card and the 3D cake.
const jemLettering=new Path2D(
 'M9 9 C14 2 25 7 34 3 M24 5 C21 15 21 26 16 35 C10 46 0 42 4 31 '+
 'M16 35 Q25 28 33 27 C40 26 46 17 41 17 C34 17 26 34 36 34 Q43 34 50 19 '+
 'M51 18 L46 34 C50 26 57 16 60 18 Q63 19 56 34 C62 23 68 16 71 18 '+
 'C74 20 65 31 69 34 Q72 36 81 26');

// The high resolution print shares the upper tier's transform and stays
// behind the cover. Nothing is inserted or switched on during the unfold.
function chocolatePlaque(sheet){
 const x=592,y=584;
 const layer=sheet('chocolate-plaque',511,536,162,99,()=>{},4);
 const c=layer.canvas.getContext('2d');
 const button=document.createElement('button');
 button.id='jem-plaque';button.type='button';button.hidden=true;
 document.body.appendChild(button);
 let bites=0;
 const face=new Path2D('M535 548 Q592 543 649 548 Q660 549 660 560 L660 610 Q660 620 649 620 H535 Q524 620 524 610 V560 Q524 549 535 548Z');
 const inset=new Path2D('M537 553 Q592 549 647 553 Q654 553.5 654 561 V608 Q654 614 647 614 H537 Q530 614 530 608 V561 Q530 553.5 537 553Z');
 const bite=new Path2D();bite.arc(643,577,57,0,2*Math.PI);
 function gradient(top,bottom,...colors){
   const g=c.createLinearGradient(0,top,0,bottom);
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 // Rounded five-point sugar stars, like the original cut-paper star.
 const star=new Path2D('M-2 -8.6 Q0 -12 2 -8.6 L4 -5.4 8 -4.6 Q11.5 -4 9 -1 L6 2 6.5 6.4 Q6.8 10 3.6 8.4 L0 6.6 -3.6 8.4 Q-6.8 10 -6.5 6.4 L-6 2 -9 -1 Q-11.5 -4 -8 -4.6 L-4 -5.4Z');
 const pressure=new Path2D(
   'M23 5 Q22 25 14 38 Q21 32 25.5 5Z '+
   'M41 17 C36 19 29 34 38 33.5 C25 37 33 17 41 17Z '+
   'M49.8 18 L52.6 17.7 47 34 44.7 34Z '+
   'M59 18 C63 18 59 24 55 34 L57 34 Q66 16 59 18Z '+
   'M70 18 C73 19 61 36 71 34 C67 30 78 17 70 18Z');
 function inscription(){
   for(const px of [542.5,641.5]){
     c.save();c.translate(px,584);c.scale(.94,.94);c.fill(star);c.restore();
   }
   c.save();c.translate(554,560);c.scale(.94,1);
   c.lineJoin='round';c.lineCap='round';c.lineWidth=2.9;
   c.stroke(jemLettering);c.fill(pressure);c.restore();
 }
 function draw(){
   c.clearRect(511,536,162,99);
   button.dataset.bites=String(bites);
   button.setAttribute('aria-label',bites?'吃完 Jem 巧克力名牌':'咬一口 Jem 巧克力名牌');
   if(bites===2)return;
   c.save();
   if(bites){
     const rest=new Path2D();rest.rect(511,536,162,99);rest.addPath(bite);
     c.clip(rest,'evenodd');
   }
   c.save();
   c.translate(0,5);c.shadowColor='#783b4a56';c.shadowBlur=12;c.shadowOffsetY=6;
   c.fillStyle='#542e32';c.fill(face);c.restore();
   c.save();c.translate(0,2.5);c.fillStyle='#6b3936';c.fill(face);c.restore();
   c.fillStyle=gradient(546,620,'#b16c54','#925243','#814234','#6e3934');c.fill(face);
   c.strokeStyle=gradient(546,620,'#e8ad8a','#af6954','#81413d');
   c.lineWidth=1.5;c.stroke(face);
   c.fillStyle=gradient(550,614,'#793e37','#8a493c','#814337','#743a32');c.fill(inset);
   c.strokeStyle='#632f29';c.lineWidth=1.7;c.stroke(inset);
   c.save();c.translate(0,1);c.strokeStyle='#d9946fba';c.lineWidth=.85;c.stroke(inset);c.restore();
   c.save();c.translate(0,1.5);c.fillStyle=c.strokeStyle='#542523';inscription();c.restore();
   c.fillStyle=c.strokeStyle=gradient(560,606,'#fffef6','#fff6e4','#ffe5c5');inscription();
   if(bites){
     c.save();c.clip(face);
     c.strokeStyle='#b06b4d';c.lineWidth=9;c.stroke(bite);
     c.strokeStyle='#673327';c.lineWidth=3;c.stroke(bite);c.restore();
   }
   c.restore();
 }
 button.addEventListener('click',()=>{
   if(bites===2)return;
   bites++;draw();button.hidden=bites===2;
 });
 draw();
 function place(pose,project,active,reset){
   if(reset&&bites){bites=0;draw()}
   layer.at(pose,bites===2?0:1);
   button.hidden=!active||bites===2;
   if(button.hidden)return;
   const [cx,cy]=project(pose,x,y),scale=project(pose,x+1,y)[0]-cx;
   const w=136*scale,h=Math.max(80*scale,Math.min(38,100*scale));
   Object.assign(button.style,{left:cx-w/2+'px',top:cy-h/2+'px',width:w+'px',height:h+'px'});
 }
 return {place};
}

// Keep toppings on the original paper planes throughout the fold. Only
// repaint a cluster when one of its overlapping decorations is eaten.
function cakeToppings(inside,{topTier,bottom,berries,finish},lightPaper){
 const fruit=[
   {x:507,y:533,shape:'M465 595 C465 571 485 531 506 531 C526 529 549 570 549 596 Q549 625 526 627 H487 Q464 626 465 595Z'},
   {x:677,y:533,shape:'M636 595 C636 571 657 531 677 531 C697 530 719 570 719 596 Q719 625 698 627 H654 Q635 625 636 595Z'},
   // The rear two silhouettes follow the cream in front of them.
   {x:399,y:678,shape:'M359 744 C359 712 380 676 399 676 Q417 675 436 717 Q420 711 408 719 L410 735 Q397 747 389 765 L376 765 Q359 759 359 744Z'},
   {x:787,y:672,shape:'M749 716 Q767 670 787 670 C809 670 831 715 826 747 Q823 766 804 765 L795 765 Q793 749 771 727 Q760 717 749 716Z'},
   {x:497,y:732,shape:'M454 796 C454 768 478 730 497 730 C518 730 540 770 540 796 Q540 823 518 825 H477 Q454 824 454 796Z'},
   {x:686,y:732,shape:'M642 796 C642 770 666 730 686 730 C707 730 729 770 729 796 Q729 823 707 825 H665 Q642 824 642 796Z'}
 ];
 const swirls=[
   {x:480,y:526,shape:'M457 529 Q474 521 492 531 Q524 547 524 582 Q524 603 507 609 H454 Q436 604 438 578 Q439 563 458 547Z'},
   {x:705,y:526,shape:'M682 529 Q697 521 717 531 C740 539 753 570 745 592 Q740 607 730 609 H677 Q661 601 662 580 Q661 564 682 546Z'},
   {x:428,y:714,shape:'M406 717 Q426 707 445 720 C470 738 481 775 461 795 L450 799 H407 Q386 797 386 770 Q385 752 407 734Z'},
   {x:590,y:748,shape:'M564 749 Q586 739 612 756 C641 781 641 826 616 834 L567 835 C539 830 536 793 566 767Z'},
   {x:753,y:714,shape:'M729 717 Q750 706 772 722 Q806 753 793 785 Q787 800 773 799 H728 C699 789 703 755 730 735Z'}
 ];
 const width=104,height=104;
 const patch=document.createElement('canvas');
 patch.width=width;patch.height=height;
 const c=patch.getContext('2d',{willReadFrequently:true});
 // Reuse the unoccluded centre swirl and the fluted paper in the
 // original lighting. The card relights them once.
 const swirl=new Path2D('M567 751 Q585 739 611 760 C641 791 636 827 611 831 H570 C542 829 536 794 568 768Z');
 function cream(x,y,scale){
   c.save();c.translate(x,y);c.scale(scale,scale);c.translate(-589,-748);
   c.clip(swirl);c.drawImage(inside,0,0);c.restore();
 }
 function top(right,decorated=true){
   c.drawImage(inside,530,524,7,15,435,524,315,17);
   const candle=right?668:478;
   c.drawImage(inside,candle,491,43,16,candle,525,43,16);
   upperIcing(c);
   if(decorated)cream(right?705:480,526,.97);
 }
 // Continue the same soft shadow from the smaller tier across all
 // five overlapping cutouts on the lower paper doily.
 function icing(){
   c.save();
   c.translate(593,743);c.scale(1,.42);
   const g=c.createRadialGradient(0,0,35,0,0,216);
   g.addColorStop(0,'#98aafa');g.addColorStop(.5,'#a1b3ff');
   g.addColorStop(.82,'#a7baff');g.addColorStop(1,'#afc2ff');
   c.fillStyle=g;c.fillRect(-250,-64,500,305);c.restore();
 }
 const backRim=new Path2D('M346 747 Q389 730 456 719 V806 H346Z');
 function rear(right){
   // Continue the pink backing and the curved edge of the lower doily.
   if(right){
     c.drawImage(inside,811,669,4,16,728,669,105,16);
     c.drawImage(inside,829,685,4,62,728,685,105,62);
   }else c.drawImage(inside,351,669,6,78,350,669,108,78);
   c.save();
   if(right){c.translate(1185,0);c.scale(-1,1)}
   c.clip(backRim);icing();
   c.fillStyle='#92a2e9';
   for(const [x,y] of [[369,750],[383,747],[396,745],[410,742],[424,740],[397,788]]){
     c.beginPath();c.ellipse(x,y,4,1.8,0,0,2*Math.PI);c.fill();
   }
   c.restore();
 }
 function front(right,decorated=true){
   // The bottom edge steps down by one fold per vertical pleat.
   c.save();c.beginPath();c.rect(450,729,285,111);c.clip();icing();c.restore();
   c.save();
   const steps=new Path2D('M455 729 H730 V745 H708 V759 H678 V771 H644 V781 H611 V786 H574 V781 H541 V771 H506 V759 H476 V745 H455Z');
   c.shadowColor='#54466675';c.shadowOffsetY=2;c.shadowBlur=4;
   c.fillStyle='#64525e';c.fill(steps);
   c.shadowColor='transparent';c.clip(steps);
   c.drawImage(inside,454,727,278,3,454,729,278,57);
   c.lineWidth=3;c.strokeStyle='#4333434a';c.stroke(steps);
   c.restore();
   if(decorated)cream(right?753:428,714,.98);
 }
 // The area above the scalloped doily is transparent on the moving
 // tier. The final flat print uses the corresponding pink backing.
 const abovePlate=new Path2D('M428 520 H478 V541 Q460 545 458 564 Q442 569 443 594 L428 600Z');
 function upperPaper(right){
   top(right,false);
   c.save();
   if(right){c.translate(1187,0);c.scale(-1,1)}
   c.clip(abovePlate);
   c.drawImage(inside,418,520,10,81,428,520,51,81);
   c.restore();
   c.save();
   if(right){c.translate(1187,0);c.scale(-1,1)}
   c.fillStyle='#92a2e9';
   for(const [x,y] of [[451,593],[458,584],[467,577]]){
     c.beginPath();c.ellipse(x,y,3.6,1.6,0,0,2*Math.PI);c.fill();
   }
   c.restore();
 }
 const full=new Path2D();full.rect(325,500,535,365);
 function outside(path){
   const mask=new Path2D(full);mask.addPath(path);return mask;
 }
 function sidePaper(right){
   // Behind a side swirl the rear strawberry continues down to its foot.
   // Use the unobstructed print from the corresponding front strawberry.
   rear(right);
   c.drawImage(inside,454,727,278,3,454,711,278,22);
   front(right,false);
   const back=fruit[right?3:2];
   if(back.bites===2)return;
   c.save();
   if(back.bites===1)c.clip(outside(back.circle),'evenodd');
   const source=fruit[right?5:4];
   c.translate(back.x,back.y);c.scale(.945,right?1:.94);c.translate(-source.x,-source.y);
   c.clip(source.outline);c.drawImage(inside,0,0);
   c.restore();
 }
 function barePaper(item){
   c.save();c.translate(-item.left,-item.top);
   c.drawImage(inside,0,0);
   if(!item.cream)[top,rear,front][item.index>>1](item.index%2);
   else if(item.upper)upperPaper(item.index===1);
   else if(item.index===3)front(false,false);
   else sidePaper(item.index===4);
   c.restore();lightPaper(c);
 }
 // A group owns disjoint pristine pixels. Always rebuild from that
 // snapshot so the result is independent of click order.
 function group(rect,layers,items){
   const g={rect,layers:[...layers,finish],items};
   for(const item of items)item.group=g;
   return g;
 }
 const groups=[
   group([430,520,122,111],[topTier],[fruit[0],swirls[0]]),
   group([632,520,122,111],[topTier],[fruit[1],swirls[1]]),
   group([350,667,192,162],[bottom,berries],[fruit[2],fruit[4],swirls[2]]),
   group([543,741,97,98],[berries],[swirls[3]]),
   group([641,667,195,162],[bottom,berries],[fruit[3],fruit[5],swirls[4]])
 ];
 function capture(g){
   const [left,top,w,h]=g.rect;
   return g.layers.map(part=>{
     const ctx=part.canvas.getContext('2d');
     const x=left-part.x,y=top-part.y;
     return {ctx,x,y,original:ctx.getImageData(x,y,w,h)};
   });
 }
 function restore(g){
   for(const {ctx,x,y,original} of g.pieces)ctx.putImageData(original,x,y);
 }
 function cutEdge(ctx,item,edge=item.edge){
   ctx.save();ctx.clip(edge);ctx.globalCompositeOperation='source-atop';
   ctx.lineWidth=5;ctx.strokeStyle=item.cream?'#d7bddf':'#ff9b9b';ctx.stroke(item.circle);
   ctx.lineWidth=2;ctx.strokeStyle=item.cream?'#fffcff':'#ffe0cf';ctx.stroke(item.circle);
   ctx.restore();
 }
 function paint(ctx,item){
   ctx.save();
   ctx.clip(item.outline);
   if(item.bites===1)ctx.clip(item.circle);
   ctx.globalCompositeOperation='source-atop';
   ctx.drawImage(patch,item.left,item.top);
   // Continue the rear berry's cut edge where the cream used to hide it.
   if(item.cream&&!item.upper&&item.index!==3){
     const back=fruit[item.index===2?2:3];
     if(back.bites===1)cutEdge(ctx,back,back.uncoveredEdge);
   }
   if(item.rear&&ctx.canvas===bottom.canvas){
     if(item.index===3){ctx.translate(1185,0);ctx.scale(-1,1)}
     ctx.clip(outside(backRim),'evenodd');
     ctx.clearRect(346,665,95,90);
   }
   if(item.cream&&item.upper&&ctx.canvas===topTier.canvas){
     if(item.index===1){ctx.translate(1187,0);ctx.scale(-1,1)}
     ctx.clip(abovePlate);ctx.clearRect(428,520,51,81);
   }
   ctx.restore();
   if(item.bites===1)cutEdge(ctx,item);
 }
 function repaint(g){
   if(!g.pieces)g.pieces=capture(g);
   else restore(g);
   for(const item of g.items){
     if(!item.bites)continue;
     barePaper(item);
     for(const {ctx} of g.pieces){
       const front=item.cover;
       if(!front||front.bites===2){paint(ctx,item);continue}
       // Protect the foreground strawberry. After the first bite a small
       // portion of the cream also shows through the strawberry's notch.
       ctx.save();ctx.clip(front.outside,'evenodd');paint(ctx,item);ctx.restore();
       if(front.bites===1){
         ctx.save();ctx.clip(front.outline);ctx.clip(front.circle);
         paint(ctx,item);ctx.restore();
       }
     }
   }
 }
 function label(item){
   item.button.dataset.bites=String(item.bites);
   item.button.setAttribute('aria-label',(item.bites?'吃完':'咬一口')+'第 '+(item.index+1)+(item.cream?' 朵奶油花':' 颗草莓'));
 }
 const covers=[fruit[0],fruit[1],fruit[4],null,fruit[5]];
 const toppings=[...fruit,...swirls];
 const byDepth=[fruit[0],fruit[1],fruit[4],fruit[5],...swirls,fruit[2],fruit[3]];
 function bite(item,e){
   if(e.detail){
     // Prefer the visible silhouette over enlarged touch areas where a
     // flower and its neighbour meet. Keep the first bite clickable.
     const {ox,oy,scale}=item.screen;
     const x=(e.clientX-ox)/scale,y=(e.clientY-oy)/scale;
     item=byDepth.find(t=>!t.button.hidden&&c.isPointInPath(t.outline,x,y))||item;
   }
   if(item.bites===2)return;
   item.bites++;
   repaint(item.group);label(item);
   item.button.hidden=item.bites===2;
   if(item.upper&&!item.cream)position(swirls[item.index]);
 }
 for(const item of toppings){
   const isCream=swirls.includes(item),i=(isCream?swirls:fruit).indexOf(item);
   item.cream=isCream;item.upper=i<2;item.index=i;item.bites=0;
   item.rear=!isCream&&(i===2||i===3);
   item.cover=isCream?covers[i]:null;
   item.left=item.x-width/2;item.top=item.y-5;
   item.outline=new Path2D(item.shape);item.outside=outside(item.outline);
   item.edge=new Path2D();
   item.edge.addPath(item.outline,new DOMMatrix([.88,0,0,.94,item.x*.12,(item.y+46)*.06]));
   if(item.rear){
     item.uncoveredEdge=new Path2D();
     item.uncoveredEdge.ellipse(item.x,item.y+47,33,42,0,0,2*Math.PI);
   }
   item.circle=new Path2D();
   if(isCream){
     // Account for the part of each swirl hidden behind the fruit.
     const [dx,dy]=[[11,13],[-12,14],[5,10],[10,14],[-5,10]][i];
     item.circle.arc(item.x+dx,item.y+dy,43,0,Math.PI*2);
   }else item.circle.arc(item.x+(i%2?-10:10),item.y+(item.rear?4:15),item.rear?41:43,0,Math.PI*2);
   const button=item.button=document.createElement('button');
   button.type='button';button.className=isCream?'cream':'strawberry';button.hidden=true;
   label(item);document.body.appendChild(button);
   button.addEventListener('click',e=>bite(item,e));
 }
 function position(item){
   const {button,cream,upper:high,rear,index,screen:{ox,oy,scale}}=item;
   const covered=cream&&high&&!item.cover.bites;
   const dx=rear?(index===2?-8:7):covered?(index===0?-24:26):0;
   const x=ox+(item.x+dx)*scale,y=oy+(item.y+(cream?43:46))*scale;
   const w=covered?Math.max(58*scale,Math.min(37,88*scale)):
     Math.max((cream?88:82)*scale,Math.min(42,(rear?105:100)*scale));
   const h=Math.max((cream?86:92)*scale,Math.min(42,120*scale));
   Object.assign(button.style,{left:x-w/2+'px',top:y-h/2+'px',width:w+'px',height:h+'px'});
 }
 function place(upper,lower,project,active,reset){
   if(reset)for(const g of groups){
     if(!g.pieces)continue;
     restore(g);g.pieces=null;
     for(const item of g.items){item.bites=0;label(item)}
   }
   for(const item of toppings){
     const {button,upper:high,x:cx,y:cy}=item;
     button.hidden=!active||item.bites===2;
     if(button.hidden)continue;
     const pose=high?upper:lower;
     const [x,y]=project(pose,cx,cy);
     const scale=Math.abs(project(pose,cx+1,cy)[0]-x);
     item.screen={ox:x-cx*scale,oy:y-cy*scale,scale};
     position(item);
   }
 }
 return {place};
}

// All panel artwork is UV-mapped directly from the two supplied views.
// The scene uses a pinhole projection. Each cut-out is an actual paper plane,
// articulated at its foot, projected by a 3x3 plane homography, and composited
// in paper-stack order. No CDN, WebGL driver, network or runtime library required.
(async function(){
'use strict';
const card=document.getElementById('card'), outside=document.getElementById('initial');
const inside=new Image(); inside.src=insideURL;
let goal=0, play=null, lastPose=0, camera=null, width=0, height=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const piano=document.getElementById('piano'),sound=document.getElementById('sound');
piano.volume=.44;
function setMusic(enabled){
  sound.setAttribute('aria-pressed',String(enabled));
  if(!document.body.classList.contains('story-playing'))sound.title=enabled?'关闭音乐':'开启音乐';
  if(!enabled){piano.pause();return}
  piano.play().catch(error=>{
    if(error.name!=='AbortError'&&piano.paused)setMusic(false);
  });
}
sound.addEventListener('click',()=>setMusic(sound.getAttribute('aria-pressed')!=='true'));
card.addEventListener('click',()=>{
  goal=1-goal;
  // The first opening unlocks playback. Folding never overrides the listener's choice.
  if(goal&&piano.paused&&sound.getAttribute('aria-pressed')==='true')setMusic(true);
  card.setAttribute('aria-expanded',String(!!goal));
  card.setAttribute('aria-label',goal?'合上生日贺卡':'展开生日贺卡');
  if(play)play();
});
await Promise.all([outside.decode(),inside.decode()]);
const PI=Math.PI, sin=Math.sin,cos=Math.cos;
const unit=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,p)=>a+(b-a)*p;
function ramp(a,b,x){x=unit((x-a)/(b-a));return x*x*(3-2*x)}
const add=(a,b,q=1)=>a.map((v,i)=>v+q*b[i]), scale=(a,q)=>a.map(x=>x*q);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mul=([A,B,C],v)=>add(add(scale(A,v[0]),B,v[1]),C,v[2]);
const times=(m,n)=>n.map(v=>mul(m,v));
const translate=(x,y,w=1)=>[[w,0,0],[0,w,0],[x,y,1]];
const inverse=([a,b,c])=>{
  const x=cross(b,c),y=cross(c,a),z=cross(a,b),q=1/dot(a,x);
  return [0,1,2].map(i=>scale([x[i],y[i],z[i]],q));
};
function apply(m,x,y){const [a,b,w]=mul(m,[x,y,1]);return [a/w,b/w]}
function css(m){
 const [[a,b,c],[d,e,f],[g,h,i]]=m;
 return 'matrix3d('+[a/i,b/i,0,c/i,d/i,e/i,0,f/i,0,0,1,0,g/i,h/i,0,1].join(',')+')';
}
// End coordinates are measured on the supplied PNG and JPG. Every panel
// shares the 3D hinge C + uA. B is vertical, D projects toward the viewer.
function panel(x,y,w,l,t,s){
 const q=w/s;
 return [[w,0,0],[l*q-x,t*q-y,q-1],[x,y,1]];
}
const wall=panel(143,858,901,134,269,920), floor=panel(143,858,901,36,1128,1105);
const cover=panel(99,464.6,646,65.7,77.4,704.8);
const [A,B,C]=wall,D=floor[1], invWall=inverse(wall),invFloor=inverse(floor),invCover=inverse(cover);
const I=translate(0,0);
function rotateAround(x,y,angle){
 const c=cos(angle),s=sin(angle);
 return [[c,s,0],[-s,c,0],[x-c*x+s*y,y-s*x-c*y,1]];
}

// Bake daylight into the card's paper materials once. The neutral reference
// is the icing in the two night-lit views. A soft shoulder preserves the
// texture of the lightest paper, and never changes the background or alpha.
const daylight=new Uint8ClampedArray(544);
for(let i=0;i<daylight.length;i++){
 const x=i-84;
 daylight[i]=x<=218?x:218+37*(1-Math.exp((218-x)/37));
}
function lightPaper(ctx,name){
 if(['cover-shading','crease','cake-shadow'].includes(name))return;
 const img=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height);
 const px=img.data;
 for(let i=0;i<px.length;i+=4){
   if(!px[i+3])continue;
   const r=1.49*px[i]-1,g=1.35*px[i+1]-3,b=1.09*px[i+2]-4;
   const gray=.22*r+.70*g+.08*b;
   const offset=84.5-.18*gray;
   px[i]=daylight[(1.18*r+offset)|0];
   px[i+1]=daylight[(1.18*g+offset)|0];
   px[i+2]=daylight[(1.18*b+offset)|0];
 }
 ctx.putImageData(img,0,0);
}
function sheet(name,x,y,w,h,paint,ratio=1){
 const canvas=document.createElement('canvas');
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 canvas.style.width=w+'px';canvas.style.height=h+'px';canvas.dataset.part=name;
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);ctx.translate(-x,-y);ctx.lineJoin='round';
 paint(ctx);lightPaper(ctx,name);card.appendChild(canvas);
 const p={canvas,x,y,at(m=I,opacity=1){
   const style=canvas.style;
   if(opacity<=0){if(!this.hidden)style.visibility='hidden'; this.hidden=true;return}
   if(this.hidden)style.visibility='visible';this.hidden=false;
   const M=times(camera,m);
   const transform=css([M[0],M[1],mul(M,[x,y,1])]);
   if(style.transform!==transform)style.transform=transform;
   if(this.opacity!==opacity){style.opacity=opacity;this.opacity=opacity}
 }};
 return p;
}
function clipped(ctx,shape,img=inside){
 ctx.save();ctx.clip(new Path2D(shape));ctx.drawImage(img,0,0);ctx.restore();
}
const cut=(name,rect,path)=>sheet(name,...rect,c=>clipped(c,path));
const paths=window.popPaths;
const lower='M 338 759 Q338 748 363 743 Q370 697 390 681 Q402 673 415 685 Q434 700 435 720 L458 719 L467 745 L716 746 L730 716 L753 719 Q766 683 784 675 Q803 663 821 716 L825 742 Q850 747 848 767 L829 786 Q837 801 809 814 L810 930 H784 V946 H752 V961 H719 V973 H686 V980 H648 V985 H611 V989 H571 V984 H535 V980 H499 V972 H464 V961 H432 V947 H402 V930 H377 L376 819 Q347 810 360 785 Q337 780 338 759Z';
const tier='M456 719 L456 636 Q438 630 442 619 Q414 601 443 594 Q433 583 449 561 L461 550 L458 529 Q472 523 496 531 Q507 523 520 540 L665 540 Q677 523 690 529 Q713 522 733 544 Q753 567 742 594 Q771 602 744 619 Q749 632 732 636 L729 738 L692 786 H489 L456 754Z';
const frontDecor='M385 792 Q378 771 406 743 L407 717 Q431 707 455 735 L468 759 Q483 724 504 732 Q521 736 534 778 L535 800 Q540 785 566 768 L564 750 Q588 740 613 764 Q640 788 629 808 L647 803 Q652 742 681 732 Q703 725 719 752 L730 740 L730 717 Q758 706 781 733 Q803 753 792 786 L783 796 L730 794 L716 825 L645 821 L616 834 L557 832 L539 820 L472 820 L455 795Z';
const sleeve='M144 858 L135.5 270 L1052 270 L1042 858 Z';
const paper='M144 857 L1042 857 L1140 1128.5 L37.5 1128.5 Z';
const coverShape='M67 78.6 L769 78.6 L744 463.6 L100.2 463.6 Z';
const innerBack=sheet('standing-page',131,267,925,592,c=>{
 c.save();c.clip(new Path2D(sleeve));c.drawImage(inside,0,0);
 // Take the unprinted stock from the back board. Leave the garland flat
 // against the paper and use its right lace corner to complete the left one.
 const g=c.createLinearGradient(0,285,0,860);
 // Sample the stock beside the balloon strings at each height so the
 // restored paper meets the photograph at the same shade of pink.
 for(const [y,col] of [[285,'#aeafe9'],[395,'#adaee9'],[470,'#aeace6'],[484,'#adaae2'],
     [528,'#aca7de'],[550,'#aba6dc'],[590,'#a9a4d8'],[620,'#a7a1d4'],[644,'#a6a0d2'],
     [662,'#a49ecf'],[707,'#a29acb'],[806,'#a093c0'],[860,'#9d94be']]){
   g.addColorStop((y-285)/575,col);
 }
 c.fillStyle=g;
 c.fill(new Path2D('M151 289.5 H1036 L1027 858 H160 Z'));
 clipped(c,'M797 290 H1037 L1034 474 Q970 463 923 443 Q855 406 807 308Z');
 c.save();c.translate(1188,0);c.scale(-1,1);
 clipped(c,'M797 269 H1055 L1052 474 Q970 463 923 443 Q855 406 807 308Z');
 clipped(c,'M1029 450 L1053 450 L1044 858 H1026 Z');c.restore();
 // The ribbon tails and the coloured confetti are printed on this panel.
 clipped(c,paths.ribbon);
 // The far tail gives us the part hidden by the blue balloon, including
 // the narrow paper edge that otherwise peeks through when it swings left.
 c.save();c.translate(1188,0);c.scale(-1,1);
 clipped(c,'M814 370 L894 414 865 491 814 476 Z');c.restore();
 for(const [x,y,w,h] of [[175,610,32,23],[298,571,33,27],[374,555,27,38],[388,506,30,26],
 [308,658,36,27],[734,505,34,37],[916,526,32,25],[879,563,27,32],[975,595,33,26],
 [788,582,29,28],[748,631,29,35],[893,621,29,30],[825,666,32,27],[956,684,29,35]]){
   c.drawImage(inside,x,y,w,h,x,y,w,h);
 }
 c.drawImage(inside,1023,710,23,14,1023,704,23,154);
 c.fillStyle=g;c.fillRect(147,713,21,145);
 c.fillStyle='#924574';c.fill(new Path2D('M139 709 L157 709 L160 858 L142 858Z'));
 c.restore();
});
const spineShade=sheet('crease',132,269,922,591,c=>{
 c.clip(new Path2D(sleeve));
 const g=c.createLinearGradient(0,268,0,858);g.addColorStop(0,'#140e3400');g.addColorStop(.6,'#220f3661');g.addColorStop(1,'#1b112fe0');
 c.fillStyle=g;c.fillRect(130,268,930,600);
});
const base=sheet('inside-leaf',32,855,1112,282,c=>{
 c.save();c.clip(new Path2D(paper));c.drawImage(inside,0,0);
 const g=c.createLinearGradient(0,858,0,1000);g.addColorStop(0,'#a99ec7');g.addColorStop(1,'#b4aedd');c.fillStyle=g;
 c.fillRect(163,855,164,68);c.fillRect(872,855,173,85);
 c.beginPath();c.ellipse(593,881,234,126,0,0,Math.PI*2);c.fillStyle='#bdc2f5';c.fill();
 c.restore();
});
const lip=sheet('card-stock',0,0,1106,8,c=>{
 c.drawImage(inside,38,1128,1101,7,0,0,1106,8);
});
const baseShadow=sheet('cake-shadow',135,856,925,170,c=>{
 c.clip(new Path2D(paper));
 for(const [x,y,w,h] of [[591,894,280,127],[247,890,108,46],[953,889,108,64]]){
   c.save();c.translate(x,y);c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,.99);
   g.addColorStop(0,'#462051a6');g.addColorStop(.72,'#40275152');g.addColorStop(1,'#40275100');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
});

// The return folds are tucked under the visible paper. The feet attach to
// the moving leaf while the upper strips remain parallel to the back board.
const pinkLine=sheet('rose-string',142,406,134,283,()=>{});
const blueLine=sheet('blue-string',214,494,103,195,()=>{});
const pink=cut('rose-balloon',[105,265,141,190],paths.pinkBalloon);
const blue=cut('blue-balloon',[215,355,143,189],paths.blueBalloon);
// Each balloon swings around an anchor behind the parcel. Its string is
// drawn in the folding plane so only the free end follows the balloon.
function makeBalloon(face,cord,knotX,knotY,arm,side){
 const pen=cord.canvas.getContext('2d');
 const button=document.createElement('button');
 button.type='button';button.className='balloon';button.hidden=true;
 button.setAttribute('aria-label',side<0?'轻拍粉色气球':'轻拍蓝色气球');
 button.style.width=face.canvas.style.width;button.style.height=face.canvas.style.height;
 document.body.appendChild(button);
 let clock=0,offset=0,velocity=0,lastBrush=-Infinity,brushX=null;
 const frequency=side<0?6.6:7.2;
 function push(direction,force){
   if(reduced.matches||!goal)return;
   velocity=Math.max(-245,Math.min(245,velocity*.38+force*direction));
   play();
 }
 function away(e){
   const box=button.getBoundingClientRect();
   const dx=(e.clientX-box.left)/box.width-.5;
   return Math.abs(dx)<.09?side:-Math.sign(dx);
 }
 // A stationary pointer can receive pointerenter just from the idle sway.
 // Only a physical mouse movement should give the paper another impulse.
 button.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||e.buttons)return;
   if(brushX!==null&&Math.abs(e.clientX-brushX)<button.getBoundingClientRect().width*.43)return;
   if(e.timeStamp-lastBrush<350)return;
   const dx=brushX===null?e.movementX:e.clientX-brushX;
   brushX=e.clientX;
   lastBrush=e.timeStamp;
   push(Math.sign(dx)||away(e),145);
 });
 button.addEventListener('pointerleave',()=>{brushX=null});
 button.addEventListener('click',e=>push(e.detail?away(e):side,225));
 function advance(dt){
   if(reduced.matches||lastPose<.6){
     clock=offset=velocity=0;
     return;
   }
   clock+=dt;
   // Exact damped spring solution, independent of display refresh rate.
   const decay=Math.exp(-2.55*dt),c=cos(frequency*dt),s=sin(frequency*dt);
   const v=(velocity+2.55*offset)/frequency;
   const next=decay*(offset*c+v*s);
   velocity=decay*frequency*(v*c-offset*s)-2.55*next;
   offset=next;
 }
 function place(pivot,p){
   const free=reduced.matches?0:ramp(.65,.98,p);
   const t=clock*(side<0?1.54:1.77)+side*.67;
   const breeze=5.2*sin(t)+1.5*sin(2.08*t+.9);
   const swing=free*(breeze+25*Math.tanh(offset/25))/arm;
   const float=times(translate(0,free*1.8*sin(1.38*t)),rotateAround(244,680,swing));
   const [x,y]=apply(float,knotX,knotY);
   const lag=free*(3.6*sin(t-.8)-.025*velocity);
   pen.clearRect(cord.x,cord.y,cord.canvas.width,cord.canvas.height);
   pen.beginPath();pen.moveTo(244,680);
   pen.bezierCurveTo(side<0?222:256,626,x+lag-side*6,y+(680-y)*.34,x,y);
   for(const [width,color] of [[12,'#f6f5ff'],[7,'#a0a3c7'],[3,'#bbbfde']]){
     pen.lineWidth=width;pen.strokeStyle=color;pen.stroke();
   }
   cord.at(pivot);
   face.at(times(pivot,float));
   button.hidden=p<.8||!goal;
   if(!button.hidden)button.style.transform=face.canvas.style.transform;
 }
 return {advance,place};
}
const balloons=[makeBalloon(pink,pinkLine,186,441,328,-1),makeBalloon(blue,blueLine,272,528,240,1)];
const [leftBase,leftTop,right]=makeParcels(sheet,inside);
// Crop the printed fire off each tab at the top of the wax.
const wicks=[[499,490],[563,464],[626,464],[690,490]];
const stems=wicks.map(([x,y],i)=>cut('candle-'+(i+1),[x-26,y+1,53,546-y],paths['candle'+(i+1)]));
const bottom=sheet('chocolate-base',332,668,523,325,c=>{
 c.save();c.clip(new Path2D(lower));c.drawImage(inside,0,0);
 // Under the small tier the top of the lower tier is unprinted cream paper.
 c.fillStyle='#b7bef4';c.fill(new Path2D('M455 715 H732 V780 Q570 829 455 780Z'));
 c.fill(new Path2D(frontDecor));
 c.restore();
});
const topTier=sheet('strawberry-tier',425,521,339,277,c=>{
 c.save();c.clip(new Path2D(tier));c.drawImage(inside,0,0);
 clearPrintedSign(c,inside);
 c.save();c.clip(new Path2D('M457 718 Q506 696 550 729 L624 721 L718 700 L732 720 V792 H457 Z'));
 c.drawImage(inside,527,726,127,16,456,714,276,79);
 c.restore();
 c.restore();
});
const berries=cut('cream-and-berries',[377,706,430,140],frontDecor);
const plaque=chocolatePlaque(sheet);
const front=cutCover();
function cutCover(){
 return sheet('cover',63,75,710,393,c=>clipped(c,coverShape,outside));
}
const shadow=sheet('cover-shading',63,75,710,393,c=>{
  const g=c.createLinearGradient(0,78,0,466);
  g.addColorStop(0,'rgba(253,189,205,.3)');g.addColorStop(.48,'rgba(199,90,146,.04)');g.addColorStop(1,'rgba(60,12,53,.37)');
  c.fillStyle=g;c.fill(new Path2D(coverShape));
});
const rim=sheet('binding',0,0,1106,8,c=>{
 const g=c.createLinearGradient(0,0,0,8);g.addColorStop(0,'#c47aa2');g.addColorStop(.3,'#b56695');g.addColorStop(1,'#824267');c.fillStyle=g;c.fillRect(0,0,1106,8);
});
// Capture the exact illumination, recess shading and paper fibres in the
// reference pose. Only subpixel seams of the assembled cut-outs need resolving.
const finish=sheet('paper-detail',33,266,1112,873,c=>{
 const silhouette=new Path2D(sleeve);
 for(const shape of [paper,'M37.5 1127 H1140 V1134.5 H37.5 Z']){
   silhouette.addPath(new Path2D(shape));
 }
 c.clip(silhouette);c.drawImage(inside,0,0);
 // Leave the interactive plaque and the underlying icing visible.
 c.clearRect(505,541,174,92);
 // Reveal the restored lace and ribbon beneath the full sweep of both
 // moving cutouts. The strings disappear behind the gold lid.
 c.clearRect(100,266,300,294);
 c.clearRect(144,560,160,102);
 // Exclude the old flat parcels from the final photograph, preserving
 // the nearby lace and the three independent boxes beneath it.
 c.save();c.globalCompositeOperation='destination-out';
 c.fill(new Path2D('M186 695 L199 661 H312 V700 H336 V876 L318 926 H162 V790 L186.7 743Z'));
 c.fill(new Path2D('M856 724 H1065 V829 H1045 V943 H883 L855 878Z'));
 c.restore();
 // The final reference pose also contains printed fire. Continue the blank
 // paper from just beside each flame so it stays blank after a click.
 for(const [x,y] of wicks)c.drawImage(inside,x-30,y-62,4,63,x-25,y-62,50,63);
});
// Leave the original print and fold order intact until the first bite.
const toppings=cakeToppings(inside,{topTier,bottom,berries,finish},lightPaper);
outside.remove();
// The loose lid travels across the card surface, below the confetti.
const pinkGift=makePinkGift(sheet,right,()=>play());
const starlight=sheet('starlight',362,290,464,138,()=>{},2);
const stars=makeStars(starlight,()=>play());
const fires=wicks.map(([x,y],i)=>{
 const layer=sheet('flame-'+(i+1),x-56,y-126,112,158,()=>{},2);
 return makeFlame(layer,x,y,i,()=>play());
});
const confetti=makeConfetti(card);
const plane=(F,d)=>[A,B,add(C,F,d)];
const stand=(F,d)=>times(plane(F,d),inverse(plane(D,d)));
function hinge(F,depth,baseY,angle){
 const origin=add(C,D,depth);
 const lift=(baseY*origin[2]-origin[1])/(B[1]-baseY*B[2]);
 const anchor=add(add(C,F,depth),B,lift);
 const up=add(scale(B,cos(angle)),D,sin(angle));
 return times([A,up,anchor],inverse([A,B,add(origin,B,lift)]));
}
// Fit the cut paper itself, independent of the margins in each source view.
function framing(w,h){
 const nearScale=Math.min(.80*w,1.065*h,880)/704.8;
 const farScale=Math.min(.87*w,1.02*h,1030)/1105;
 const close=times(translate(w/2-418.1*nearScale,h/2-271*nearScale,nearScale),cover);
 const far=times(translate(w/2-588.5*farScale,h/2-702*farScale,farScale),wall);
 return [close,far];
}
let views;
function resize(){
 width=card.clientWidth;height=card.clientHeight;views=framing(width,height);
 confetti.resize(width,height);
 render(lastPose);
}
function render(p){
 lastPose=p;
 // Moving the camera back slightly before the opening fold gives the leading edge room.
 const travel=ramp(.005,.91,p);
 const film=views[0].map((v,i)=>v.map((n,j)=>mix(n,views[1][i][j],travel)));
 camera=times(film,invWall);
 const angle=PI*.5*(.5-.5*cos(p*PI));
 const F=add(scale(B,cos(angle)),D,sin(angle)),leaf=[A,F,C];
 const baseMatrix=times(leaf,invFloor);
 const [xl,yl]=apply(leaf,0,1),[xr]=apply(leaf,1,1);
 // A real fold brings the edge toward the viewer. Track its visible extents
 // without cropping it on narrow screens or letting the card drift upwards.
 const [edgeLeft,yEdge]=apply(camera,xl,yl),[edgeRight]=apply(camera,xr,yl);
 const top=apply(camera,134,269)[1],hingeY=apply(camera,143,858)[1];
 const bottomY=Math.max(hingeY,yEdge+7*film[0][0]/901);
 const cx=(edgeLeft+edgeRight)/2,cy=(top+bottomY)/2;
 const fit=Math.min(1,width*.91/(edgeRight-edgeLeft));
 camera=times(translate(width/2-fit*cx,height/2-fit*cy,fit),camera);
 innerBack.at(I);
 spineShade.at(I,.6*(1-ramp(.22,.98,p)));
 const showingInside=yl>858.05;
 const edgeMat=[[(xr-xl)/1106,0,0],[0,1,0],[xl,yl-1,1]];
 base.at(baseMatrix,showingInside?1:0);
 lip.at(edgeMat,showingInside?1:0);
 baseShadow.at(baseMatrix,showingInside?ramp(.63,.91,p):0);
 // Balloons fan out behind the gold box as the card unfolds.
 const fan=1-ramp(.29,1,p);
 const giftLeft=stand(F,.263),gold=giftLeft;
 const balloonPivot=times(hinge(F,.263,680,1.43*fan),rotateAround(244,680,.32*fan));
 const balloon2=times(hinge(F,.263,680,1.32*(1-ramp(.31,.95,p))),rotateAround(244,680,.16*fan));
 balloons[0].place(balloonPivot,p);balloons[1].place(balloon2,p);
 leftBase.at(giftLeft);leftTop.at(gold);
 const giftPose=hinge(F,.338,938,-.55*(1-ramp(.31,.86,p)));
 const giftScreen=times(camera,giftPose);
 right.body.at(giftPose);
 pinkGift.place(giftPose,(x,y)=>apply(giftScreen,x,y),p>=.82&&!!goal);
 // The four tabs fold behind the cake. Their tiny timing offsets make
 // the flames emerge one by one while both cardboard tiers separate.
 // As the base closes, its accordion feet tuck into the fold so the rear fruit
 // stays inside the cover. When upright the foremost tab reaches the doily.
 const frontOfCake=stand(F,.422+.114*ramp(.24,.594,p));
 const upperDepth=.382+.081*ramp(.295,.624,p);
 const upper=hinge(F,upperDepth,785,1.12*(1-ramp(.24,.828,p)));
 const carry=times(upper,inverse(stand(F,upperDepth)));
 const targets=[];
 for(let i=0;i<wicks.length;i++){
    const a=(1-ramp(.34+i*.028,.82+i*.036,p))*2.54;
    const pose=times(carry,hinge(F,upperDepth,542,a));
    stems[i].at(pose);
    fires[i].layer.at(pose,ramp(.65+i*.027,.73+i*.027,p));
    if(!p)fires[i].reset();
    fires[i].button.hidden=p<.82||!goal;
    if(!fires[i].button.hidden){
       const [x,y]=wicks[i], m=times(camera,pose);
       const [cx,tip]=apply(m,x,y-60),foot=apply(m,x,537)[1];
       targets.push({cx,tip,foot});
    }
 }
 // Split the tap area halfway between adjacent wicks even on narrow phones.
 for(const [i,{cx,tip,foot}] of targets.entries()){
    const left=i?(targets[i-1].cx+cx)/2:cx-Math.max(22,(targets[1].cx-cx)/2);
    const right=i+1<targets.length?(targets[i+1].cx+cx)/2:cx+Math.max(22,(cx-targets[i-1].cx)/2);
    // Keep the extra touch area above the flame and off the fruit.
    const pad=Math.max(8,44-(foot-tip));
    Object.assign(fires[i].button.style,{left:left+'px',top:tip-pad+'px',
      width:right-left+'px',height:foot-tip+pad+'px'});
 }
 bottom.at(frontOfCake);
 topTier.at(upper);
 berries.at(frontOfCake);
 const cakePoint=(pose,x,y)=>apply(times(camera,pose),x,y);
 const edible=p>=.90&&!!goal;
 toppings.place(upper,frontOfCake,cakePoint,edible,p===0);
 plaque.place(upper,cakePoint,edible,p===0);
 if(!showingInside){
    const M=times(leaf,invCover);
    front.at(M);shadow.at(M,.8*sin(angle));
 }else{front.at(I,0);shadow.at(I,0)}
 rim.at(edgeMat,Math.min(1,ramp(0,.28,p)*(1-ramp(.7,.79,p))));
 finish.at(I,ramp(.957,.997,p));
 // The stars are printed on the back board and share its projection.
 starlight.at(I,ramp(.6,.85,p));
 stars.place((x,y)=>apply(camera,x,y),p>=.78&&goal);
 card.dataset.state=p===0?'closed':p===1?'open':'folding';
}
let frameID=0,prev,progress=0,armed=true;
function tick(now){
 const dt=Math.min(64,Math.max(0,now-prev));prev=now;
 const delta=dt/(goal?1780:1480);
 const before=progress;
 progress=reduced.matches?goal:goal?Math.min(1,progress+delta):Math.max(0,progress-delta);
 for(const balloon of balloons)balloon.advance(dt/1000);
 if(progress!==before)render(progress);
 else if(progress===1)for(const balloon of balloons)balloon.place(I,1);
 if(before<1&&progress===1)exploration.prompt();
 if(before===1&&progress<1)exploration.dismiss();
 // Fire as the flap clears the two printed clusters by the cake. Treat a
 // direction change as a reversal, not a second explosion on the same opening.
 if(progress<.3)armed=true;
 if(!goal||reduced.matches)confetti.clear();
 else if(armed&&before<.638&&progress>=.638){
   armed=false;
   confetti.fire(apply(camera,366,625),apply(camera,824,625));
 }
 let live=confetti.draw(dt/1000);
 if(pinkGift.advance(dt,reduced.matches))live=true;
 if(!starlight.hidden&&stars.draw(now,reduced.matches))live=true;
 for(const fire of fires)if(!fire.layer.hidden&&fire.draw(now,reduced.matches))live=true;
 frameID=progress!==goal||live||(progress===1&&!reduced.matches)?requestAnimationFrame(tick):0;
}
play=()=>{if(frameID)return;prev=performance.now();frameID=requestAnimationFrame(tick)};
reduced.addEventListener('change',play);
addEventListener('resize',resize);resize();if(goal)play();
})();

