// One paw by the heart and star. Keep the same hit target to close the
// paper sheet, cancel an approach, or put the kitten down.
function makePetMenu(stage,onOpen,onPick,onClose){
  const make=(tag,parent,cls)=>{
    const el=document.createElement(tag);
    el.className=cls;parent.append(el);
    return el;
  };
  const label=(button,text)=>{
    button.setAttribute('aria-label',text);
  };
  const icon=art=>'<svg viewBox="0 0 48 42" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
  const button=(parent,cls,text,art)=>{
    const b=make('button',parent,cls);
    b.type='button';label(b,text);b.innerHTML=icon(art);
    return b;
  };
  const group=(parent,cls,name)=>{
    const g=make('div',parent,cls);
    g.setAttribute('role','group');g.setAttribute('aria-label',name);
    return g;
  };
  const ink='#753d31',red='#e6574e',wine='#a93832',gold='#c37224',
    pink='#ffac96',cream='#fff9e9',skin='#ffdaab';
  const path=(fill,d,stroke=ink,w=1.7)=>'<path fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" d="'+d+'"/>';
  const line=(d,stroke=ink,w=1.7)=>path('none',d,stroke,w);
  const dot=(x,y,r,c=ink)=>'<circle fill="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const at=(x,y,s,r,art)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+art+'</g>';
  const spark=(x,y,s=1)=>at(x,y,s,0,line('M-2.6 0H2.6M0-3V3',gold,1.9));
  const heart=path(red,'M0-6C-9-16-21-3-9 7L0 14C6 10 18 1 12-7Q6-14 0-6Z',wine,1.9)
    +path('#c7382d','M-11 1Q-5 7 0 10Q10 3 12-2Q13 3 0 13Q-9 6-11 1Z','none')
    +line('M-9-3Q-8-6-5-6','#ffeaca',2.4);
  const bean=path('#ef7567','M-4 0C-4-7 4-7 4 0C4 7-4 7-4 0Z',wine,1.6)
    +line('M-1.6-.7L-1.1-1.8','#ffdbb7',1.6);
  const paw=at(24,21,1,-12,at(-15,-1,.91,-27,bean)+at(-6,-10,1.06,-9,bean)
    +at(6,-10,1.06,9,bean)+at(15,-1,.91,27,bean)
    +path(red,'M-11 6C-7 3-6-2 0-2S7 3 10 6C15 10 12 18 5 16Q0 14-5 16C-12 18-15 10-11 6Z',wine,1.9)
    +line('M-7 7Q-4 3-3 3','#ffdfbf',2.4))+spark(40,7,.78);
  const close=path(red,'M12 12Q9 9 13 7Q15 6 18 9L24 15L30 9Q34 5 36 9Q38 11 34 15L29 21L36 29Q39 33 35 35Q33 36 30 33L24 27L17 34Q13 37 11 33Q10 31 13 28L19 21Z',wine)
    +line('M14 10L18 14M29 13L32 10','#ffbc98',2)+spark(7,14,.67)+spark(41,29,.76);

  // The portraits and the tiny gestures use the same markings. Colours
  // on the sheet follow the chosen cat without rebuilding any buttons.
  const face=(eyesOpen=false)=>path('var(--fur)','M-15-3L-15-13Q-15-16-12-14L-5-9Q0-11 6-9L13-15Q15-16 15-12L14-3Q18 2 14 8Q9 14 0 14Q-9 14-14 8Q-18 3-15-3Z','var(--outline)',2)
    +path(pink,'M-13-11L-8-7L-13-5ZM12-11L8-7L12-5Z','none')
    +path('var(--stripe)','M-7-8L-4-3L-4-9ZM-2-9L0-3L2-9ZM5-9L4-3L8-8ZM-15 1L-10 3L-15 4ZM15 1L10 3L15 4Z','none')
    +path(cream,'M-13 7Q-5 6-2 1Q0-1 2 1Q6 6 13 7Q8 13 0 13Q-9 13-13 7Z','none')
    +(eyesOpen?dot(-6,1,2.1,'#472d2c')+dot(6,1,2.1,'#472d2c')+dot(-6.5,.4,.72,cream)+dot(5.5,.4,.72,cream):
       line('M-10 0Q-7 4-4 0M4 0Q7 4 10 0','#4f3130',2.1))
    +path('#b86252','M-2 4Q0 3 2 4L0 6Z','none')
    +line('M-4 7Q-2 9 0 6Q2 9 4 7M-11 6L-18 5M11 6L18 5','#6b3c2d',1.4);
  const cuff=path(red,'M1 12L8 9L14 17L7 22L1 18Z',wine)+line('M5 13L9 18',cream,1.5);
  const pet=at(25,25,.96,3,face())+
    path(skin,'M6 12Q11 5 17 4L32 4Q37 4 37 8Q37 10 32 10L22 10L26 12Q29 17 23 16L16 14L11 17Z')
    +cuff+line('M22 7H32','#c87a4a',1.35)+spark(42,9,.83);
  const chin=at(22,16,.91,-10,face())
    +path(skin,'M9 29L17 28Q20 26 24 26L32 22Q37 22 34 27L24 33Q19 36 12 35Z')
    +line('M17 31L23 29','#c87a4a',1.3)+at(0,18,1,0,cuff)
    +line('M36 32L39 35M39 28L44 29',gold,2);
  const hold=at(24,15,.89,1,face())+path(cream,'M14 25Q24 30 34 25L39 37H10Z')
    +path(red,'M5 21Q8 20 11 24Q17 32 29 30L30 36Q20 42 7 33Q1 29 5 21Z',wine)
    +path(red,'M43 21Q40 19 37 24Q30 31 19 30L18 36Q29 42 41 33Q47 28 43 21Z',wine)
    +path(skin,'M20 30Q13 27 13 32Q13 37 20 36Z')+at(39,6,.41,14,heart);
  const catchHeart=at(18,15,.99,-12,heart)
    +path('var(--fur)','M30 39L25 31Q18 29 19 24Q19 21 22 22Q24 17 27 19Q30 15 34 19L45 33Z','var(--outline)')
    +path(cream,'M25 30Q20 29 20 24L23 23Q23 20 28 20Q31 17 34 21L36 25L33 25L32 30Z','none')
    +line('M23 22L25 25M27 20L29 23M38 26L36 30M42 30L39 34','var(--outline)',1.5)
    +spark(36,8)+line('M6 31L10 29M14 32L13 36',gold,2);
  const choices=[
    ['pet','摸摸头',pet],['chin','挠下巴',chin],['hold','抱抱',hold],
    ['heart','扑爱心',catchHeart]
  ];

  const layer=make('div',stage,'pet-menu');
  const toggle=button(layer,'pet-invite','和小猫互动','<g class="pet-paw">'+paw+'</g><g class="pet-cross">'+close+'</g>');
  const sheet=group(layer,'pet-sheet','和小猫互动');
  const cats=group(sheet,'pet-cats','选择小猫');
  const actions=group(sheet,'pet-actions','互动动作');
  sheet.id='pet-gestures';layer.inert=sheet.inert=true;
  toggle.setAttribute('aria-controls',sheet.id);
  toggle.setAttribute('aria-expanded','false');
  // Use the same scallop count and paper sprite as the doll controls.
  const edge=Array.from({length:168},(_,i)=>{
    const a=i*Math.PI/84,r=46.4+2.4*Math.cos(14*a);
    return (50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%';
  });
  toggle.style.setProperty('--pet-edge','polygon('+edge.join(',')+')');
  const portraits=['Whiskey','Leo'].map(name=>{
    const b=button(cats,'pet-portrait',name,at(24,22,1.26,0,face(true)));
    b.dataset.cat=name.toLowerCase();
    return b;
  });
  for(const [key,name,art] of choices){
    const b=button(actions,'pet-action',name,art);
    b.dataset.pet=key;
  }
  for(const type of ['pointerdown','pointerup','pointermove','pointercancel','touchstart','touchend','touchmove']){
    layer.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  }
  layer.addEventListener('keydown',e=>{
    if(e.code==='Space'||e.key==='Enter')e.stopPropagation();
  });
  layer.addEventListener('click',e=>{
    e.stopPropagation();
    const b=e.target.closest('button');
    if(!b||b.closest('[inert]'))return;
    if(b===toggle)return layer.dataset.mode==='invite'?onOpen():onClose();
    if(b.dataset.cat)return onOpen(b.dataset.cat);
    if(b.dataset.pet)onPick(b.dataset.pet);
  });
  function present(show){
    if(show===!layer.inert)return;
    if(!show&&layer.contains(document.activeElement))document.activeElement.blur();
    layer.inert=!show;
    layer.classList.toggle('is-present',show);
  }
  function setMode(mode,title){
    const expanded=mode==='choose';
    if(!expanded&&sheet.contains(document.activeElement))toggle.focus({preventScroll:true});
    layer.dataset.mode=mode;
    label(toggle,title);
    sheet.inert=!expanded;
    if(mode==='playing')toggle.removeAttribute('aria-expanded');
    else toggle.setAttribute('aria-expanded',String(expanded));
  }
  setMode('invite','和小猫互动');
  return {
    invite(show){if(layer.dataset.mode==='invite')present(!!show)},
    open(id){
      present(true);
      sheet.dataset.cat=id;
      for(const b of portraits)b.setAttribute('aria-pressed',String(b.dataset.cat===id));
      setMode('choose','关闭猫咪互动菜单');
    },
    during(id,kind){
      present(true);
      const action=choices.find(([key])=>key===kind);
      setMode('playing','结束'+(action?.[1]||'猫咪互动'));
    },
    close(){setMode('invite','和小猫互动')},
    get visible(){return !sheet.inert}
  };
}
