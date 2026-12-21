// The chin buttons and the bedside waiting indicator share the same two faces.
const petArt=(()=>{
  const ink='#753d31',red='#e6574e',wine='#a93832',gold='#c37224',
    pink='#ffac96',cream='#fff9e9',skin='#ffdaab';
  const path=(fill,d,stroke=ink,w=1.7)=>'<path fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" d="'+d+'"/>';
  const line=(d,stroke=ink,w=1.7)=>path('none',d,stroke,w);
  const dot=(x,y,r,c=ink)=>'<circle fill="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const at=(x,y,s,r,art)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+art+'</g>';
  const spark=(x,y,s=1)=>at(x,y,s,0,line('M-2.6 0H2.6M0-3V3',gold,1.9));
  const bean=path('#ef7567','M-4 0C-4-7 4-7 4 0C4 7-4 7-4 0Z',wine,1.6)
    +line('M-1.6-.7L-1.1-1.8','#ffdbb7',1.6);
  const paw=at(24,21,1,-12,at(-15,-1,.91,-27,bean)+at(-6,-10,1.06,-9,bean)
    +at(6,-10,1.06,9,bean)+at(15,-1,.91,27,bean)
    +path(red,'M-11 6C-7 3-6-2 0-2S7 3 10 6C15 10 12 18 5 16Q0 14-5 16C-12 18-15 10-11 6Z',wine,1.9)
    +line('M-7 7Q-4 3-3 3','#ffdfbf',2.4))+spark(40,7,.78);
  const close=path(red,'M12 12Q9 9 13 7Q15 6 18 9L24 15L30 9Q34 5 36 9Q38 11 34 15L29 21L36 29Q39 33 35 35Q33 36 30 33L24 27L17 34Q13 37 11 33Q10 31 13 28L19 21Z',wine)
    +line('M14 10L18 14M29 13L32 10','#ffbc98',2)+spark(7,14,.67)+spark(41,29,.76);

  const face=(eyesOpen=false)=>path('var(--fur)','M-15-3L-15-13Q-15-16-12-14L-5-9Q0-11 6-9L13-15Q15-16 15-12L14-3Q18 2 14 8Q9 14 0 14Q-9 14-14 8Q-18 3-15-3Z','var(--outline)',2)
    +path(pink,'M-13-11L-8-7L-13-5ZM12-11L8-7L12-5Z','none')
    +path('var(--stripe)','M-7-8L-4-3L-4-9ZM-2-9L0-3L2-9ZM5-9L4-3L8-8ZM-15 1L-10 3L-15 4ZM15 1L10 3L15 4Z','none')
    +path(cream,'M-13 7Q-5 6-2 1Q0-1 2 1Q6 6 13 7Q8 13 0 13Q-9 13-13 7Z','none')
    +(eyesOpen?dot(-6,1,2.1,'#472d2c')+dot(6,1,2.1,'#472d2c')+dot(-6.5,.4,.72,cream)+dot(5.5,.4,.72,cream):
       line('M-10 0Q-7 4-4 0M4 0Q7 4 10 0','#4f3130',2.1))
    +path('#b86252','M-2 4Q0 3 2 4L0 6Z','none')
    +line('M-4 7Q-2 9 0 6Q2 9 4 7M-11 6L-18 5M11 6L18 5','#6b3c2d',1.4);
  const cuff=path(red,'M1 12L8 9L14 17L7 22L1 18Z',wine)+line('M5 13L9 18',cream,1.5);
  const chin=at(22,16,.91,-10,face())
    +path(skin,'M9 29L17 28Q20 26 24 26L32 22Q37 22 34 27L24 33Q19 36 12 35Z')
    +line('M17 31L23 29','#c87a4a',1.3)+at(0,18,1,0,cuff)
    +line('M36 32L39 35M39 28L44 29',gold,2);
  return {paw,close,chin,portrait:face(true)};
})();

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
  const {paw,close,chin}=petArt;
  const layer=make('div',stage,'pet-menu');
  const toggle=button(layer,'pet-invite','和小猫互动','<g class="pet-paw">'+paw+'</g><g class="pet-cross">'+close+'</g>');
  const sheet=group(layer,'pet-sheet','和小猫互动');
  sheet.id='pet-gestures';layer.inert=sheet.inert=true;
  toggle.setAttribute('aria-controls',sheet.id);
  toggle.setAttribute('aria-expanded','false');
  // Use the same scallop count and paper sprite as the doll controls.
  const edge=Array.from({length:168},(_,i)=>{
    const a=i*Math.PI/84,r=46.4+2.4*Math.cos(14*a);
    return (50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%';
  });
  toggle.style.setProperty('--pet-edge','polygon('+edge.join(',')+')');
  const buttons=['Whiskey','Leo'].map(name=>{
    const b=button(sheet,'pet-action','挠 '+name+' 的下巴',chin);
    b.dataset.cat=name.toLowerCase();
    b.dataset.pet='chin';
    return b;
  });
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
    if(b.dataset.pet)onPick(b.dataset.pet,b.dataset.cat);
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
      for(const b of buttons)b.classList.toggle('is-selected',b.dataset.cat===id);
      setMode('choose','关闭猫咪互动菜单');
    },
    during(){
      present(true);
      setMode('playing','结束挠下巴');
    },
    close(){setMode('invite','和小猫互动')},
    get visible(){return !sheet.inert}
  };
}
