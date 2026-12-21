// A single paper control stays in the same place from invitation to release.
// The gesture sheet opens only on request. All names remain accessible.
function makeDuetMenu(stage,onChoose,onClose){
  const make=(tag,parent,cls)=>{
    const el=document.createElement(tag);
    el.className=cls;parent.append(el);return el;
  };
  const layer=make('div',stage,'duet-menu');
  const toggle=make('button',layer,'duet-invite');
  toggle.type='button';
  toggle.dataset.duet='menu';
  toggle.setAttribute('aria-label','和她互动');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','duet-gestures');
  const options=make('div',layer,'duet-card');
  options.id='duet-gestures';
  options.setAttribute('role','group');
  options.setAttribute('aria-label','和她互动');
  layer.inert=options.inert=true;
  const list=make('div',options,'duet-list');
  // Small blocks of colour stay legible on the phone. Draw in a 48 × 42 box.
  const red='#df5149',wine='#ad3a35',sun='#ffce59',ochre='#c67526',
    honey='#f4b776',milk='#fff5dd',skin='#ffdaa2',hair='#533731',ink='#763b2e';
  const d=(fill,path,stroke=ink,w=1.6)=>'<path stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+w+'" d="'+path+'"/>';
  const line=(p,color=ink,w=1.8)=>d('none',p,color,w);
  const dot=(x,y,r,color=ink)=>'<circle fill="'+color+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  const at=(transform,art)=>'<g transform="'+transform+'">'+art+'</g>';
  const heart=d(red,'M0-5C-9-17-22-3-8 8L0 14Q17 3 13-5C11-11 4-11 0-5Z',wine,1.9)
    +d('#bd332c','M-11 1Q-5 8 0 10Q10 4 13-3Q15 3 0 14Q-8 8-11 1Z','none')
    +line('M-9-3Q-8-6-5-6','#ffe7be',2.4);
  const star=d(sun,'M-2-12Q0-16 2-12L5-5L13-4Q16-3 13 0L8 5L9 12Q9 15 6 13L0 10L-7 13Q-10 14-9 11L-8 4L-13-1Q-16-4-12-5L-5-6Z',ochre,2)
    +d('#f39b39','M-9 9L0 5L6 8L6 3L13-2L8 5L9 12L0 9L-8 12Z','none')
    +line('M-8-2L-3-3L0-9','#fff6c8',2.5);
  const spark=line('M0-2.5V2.5M-2.4 0H2.4',ochre,1.8);
  const magic=at('translate(31 15) rotate(13) scale(.99)',star)
    +at('translate(16.5 25) rotate(-10) scale(1.04)',heart)
    +at('translate(9 7)',spark)+at('translate(39 34) scale(.77)',spark);
  const boy=d(honey,'M-10 0A10 10 0 1 1 9 3Q6 10-2 10Q-10 9-10 0Z')
    +d('#c98240','M-10 0C-13-12 5-15 9-5L10 0Q6-2 5-5Q3-1-5-1L-4-4Q-7-1-10 0Z')
    +d(red,'M-8-8L-5-18L2-10Z',wine,1.4)+at('translate(-5 -18) scale(.25)',star)
    +line('M-3 2q1.4 2.5 3 .1M4 2q1.6 2.4 3-.2',hair,1.5)+dot(1.9,5,1,ink);
  const girl=dot(1,-9,5,hair)+d(hair,'M-10 2C-11-13 10-13 10 1Q9 8 1 8Q-6 9-10 2Z',hair)
    +d(skin,'M-9 2Q-6 0-3-4Q0 1 8 1Q9 10 0 10Q-9 10-9 2Z',hair,1.3)
    +d(red,'M1-8Q-6-14-5-8Q-5-5 1-7Q8-4 7-10Q7-12 1-8Z',wine,1)
    +line('M-7 3q1.5 2.4 3 0M0 3q1.5 2.3 3 0',hair,1.5)+dot(-2,5,1,ink);
  const hug=d(milk,'M7 38Q8 25 18 24H30Q42 24 41 38Z')
    +at('translate(16 19) rotate(-10)',boy)+at('translate(33 20) rotate(12)',girl)
    +d(red,'M8 28Q2 34 11 37L26 35L30 30L22 30Q12 31 8 28Z',wine)
    +d(milk,'M40 28Q46 34 37 37L20 35L17 31L24 30Q34 31 40 28Z')
    +dot(19,32,3.5,honey)+at('translate(25 32) scale(.58)',heart);
  const lean=d(wine,'M4 35V20Q3 15 9 15H38Q44 15 44 20V36Z')
    +d(red,'M10 29Q15 20 31 24Q36 24 40 31V37H9Z',wine)
    +d(milk,'M11 36Q13 25 20 26L30 27Q35 27 36 36Z')
    +at('translate(17 19) rotate(-6) scale(.94)',boy)
    +at('translate(33 22) rotate(-25) scale(.89)',girl)
    +d(red,'M3 37V30Q3 24 8 24Q13 24 13 31V37ZM35 37V30Q35 24 40 24Q45 24 45 31V37Z',wine)
    +line('M5 37H43',wine,3.5)+line('M5 29Q6 26 9 27M37 29Q39 26 41 27','#ffd4b0',1.7);
  const pat=at('translate(24 28) scale(1.18)',girl)
    +d(skin,'M7 12Q14 3 22 3L35 4Q39 5 39 9L20 9L26 12Q26 16 22 15L15 13L11 17Z')
    +d(red,'M2 12L8 8L15 16L9 22L2 17Z',wine)+line('M21 6H35','#bf7548',1.2)
    +at('translate(41 18)',spark)+line('M31 14L34 16',ochre,2.1);
  const wave=d(skin,'M16 35Q7 31 7 20Q7 16 10 17L14 22L10 11Q10 7 14 8L19 17L17 6Q18 2 21 4L24 16L25 6Q28 3 30 7L29 18L33 12Q36 10 37 14L33 27Q31 34 26 35Z')
    +line('M14 22Q22 21 22 28','#bf7548',1.5)
    +d(red,'M15 33L28 31L30 37L16 39Z',wine)
    +line('M8 5Q3 7 3 14M38 22Q42 18 41 13M40 26Q46 22 45 17',ochre,2);
  const hold=d(honey,'M9 17L15 15Q18 14 22 18L31 25Q34 29 29 29L26 32L23 33Q19 34 14 29L8 25Z')
    +d(skin,'M40 18L33 16Q29 13 25 16L17 20Q14 24 19 25L24 23L31 29L40 26Z')
    +line('M17 29L21 33M21 27L25 31M25 26L29 29','#ad643e',1.45)
    +d(red,'M2 15L11 16L9 30L2 28Z',wine)
    +d(milk,'M46 15L37 16L39 30L46 28Z')
    +at('translate(24 7) scale(.52)',heart)+dot(6,26,1.5,milk)+dot(42,26,1.5,ochre);
  const bedFrame=d(honey,'M3 11Q6 6 9 11V27H39V19Q42 15 45 19V38H39V34H9V38H3Z')
    +d(milk,'M8 27V21Q15 17 22 22H40V29H8Z')
    +d(red,'M17 28V22Q21 19 25 20H40V29H17Z',wine)
    +line('M20 24H38M23 21V28M31 21V28',milk,1.3);
  const together=at('translate(15 18) rotate(6) scale(.86)',boy)
    +at('translate(32 19) rotate(-9) scale(.86)',girl)
    +d(red,'M5 29H43V34H5Z',wine)+line('M9 34V38M39 34V38',ink,3)
    +line('M12 29V34M20 29V34M28 29V34M36 29V34',milk,2);
  const nap=bedFrame+d(sun,'M31 2Q27 11 38 12Q34 19 27 16Q19 12 24 5Z',ochre)
    +at('translate(16 12)',spark)+at('translate(40 5) scale(.74)',spark);
  const skyWatch=at('translate(23 21) rotate(-10) scale(1.18)',star)
    +at('translate(40 8) scale(.45)',star)+at('translate(7 9)',spark)+at('translate(40 31)',spark)
    +line('M5 35Q18 41 39 35',wine,2);
  const sunrise=dot(24,21,10,sun)+line('M24 3V7M24 35V39M6 21H10M38 21H42M11 8L14 11M11 34L14 31M37 8L34 11M37 34L34 31',ochre,3);
  const sitHere=bedFrame+at('translate(23 14) scale(.72)',boy);
  // A small ribbon cross with two gold stitches uses the same paper backing
  // as the heart. It stays unchanged when a choice becomes a live gesture.
  const finish=at('translate(7 13) scale(.71)',spark)+at('translate(41 30) scale(.75)',spark)
    +d(red,'M12 13Q9 9 13 7Q15 6 18 9L36 29Q39 33 35 35Q33 36 30 33Z',wine,1.5)
    +d(red,'M13 29Q10 32 13 35Q15 36 18 33L36 13Q39 10 36 7Q34 5 31 8Z',wine,1.5)
    +line('M14 10L18 14M28 14L33 9','#ffb998',1.9);
  const svg=(art,width=48)=>'<svg aria-hidden="true" viewBox="0 0 '+width+' 42" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
  toggle.innerHTML=svg('<g class="duet-heart">'+magic+'</g><g class="duet-finish">'+finish+'</g>');
  const entries=[['hold','牵手',hold],['hug','拥抱',hug],['pat','摸摸头',pat],
                 ['wave','挥挥手',wave],['magic','星与心',magic],['lean','靠一靠',lean]];
  const bedOptions=[['sitBed','坐床边',sitHere],['nap','打个盹',nap],
    ['together','一起坐',together],['stars','看星星',skyWatch],
    ['daylight','收起星星',sunrise],['awaken','坐起来',sitHere]];
  const waiting=make('div',layer,'bed-wait'),lapWait=make('div',options,'bed-wait');
  for(const badge of [waiting,lapWait]){
    badge.setAttribute('role','status');badge.hidden=true;
  }
  const dots=offset=>[32,38,44].map(x=>dot(x+offset,23,2,wine)).join('');
  function waitForCats(cats){
    const pending=cats.filter(cat=>!cat.settled);
    lapWait.hidden=!pending.length;
    if(!pending.length)return;
    const spacing=34,extra=3+spacing*(pending.length-1);
    const portraits=pending.map(({actor},i)=>
      '<g data-cat="'+actor.id+'">'+at('translate('+(15+spacing*i)+' 21) scale(.78)',petArt.portrait)+'</g>'
    ).join('');
    lapWait.setAttribute('aria-label','等待 '+pending.map(c=>c.actor.leo?'Leo':'Whiskey').join(' 和 '));
    lapWait.innerHTML=svg(portraits+dots(extra),48+extra);
  }
  const choices=[...entries,...bedOptions].map(([id,name,art])=>{
    const b=make('button',list,'duet-option');
    b.dataset.duet=id;b.type='button';b.setAttribute('aria-label',name);
    b.innerHTML=svg(art);b.hidden=bedOptions.some(([key])=>key===id);
    if(b.hidden)b.title=name;
    return b;
  });
  // Shape the same cream paper sprite used by the book and sound controls.
  const scallops=Array.from({length:168},(_,i)=>{
    const a=i*Math.PI/84,r=46.4+2.4*Math.cos(14*a);
    return (50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%';
  });
  toggle.style.setProperty('--duet-edge','polygon('+scallops.join(',')+')');
  for(const type of ['pointerdown','pointerup','pointermove','pointercancel','touchstart','touchend','touchmove']){
    layer.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  }
  layer.addEventListener('keydown',e=>{
    if(e.code==='Space'||e.key==='Enter')e.stopPropagation();
  });
  layer.addEventListener('click',e=>{
    e.stopPropagation();
    const b=e.target.closest('button[data-duet]');
    if(!b||b.hidden||b.closest('[inert]'))return;
    const id=b.dataset.duet;
    if(id==='close'||id==='end')onClose();
    else onChoose(id);
  });
  // Availability changes as the player enters, sits or switches floors.
  // While a pair owns the two rigs, its cancel control remains available.
  function invite(show){
    if(toggle.dataset.duet!=='menu'||show===!layer.inert)return;
    if(!show&&layer.contains(document.activeElement))document.activeElement.blur();
    layer.inert=!show;
    layer.classList.toggle('is-present',show);
  }
  function mode(id,name){
    const open=id==='close';
    if(!open&&options.contains(document.activeElement))toggle.focus({preventScroll:true});
    toggle.dataset.duet=id;
    toggle.setAttribute('aria-label',name);
    if(id==='end')toggle.removeAttribute('aria-expanded');
    else toggle.setAttribute('aria-expanded',String(open));
    options.inert=!open;
    layer.classList.toggle('is-open',open);
  }
  function offer(names){
    for(const b of choices)b.hidden=!names.includes(b.dataset.duet);
    options.dataset.size=names.length;
  }
  return {
    invite,waitForCats,
    bed(state){
      invite(true);
      waiting.hidden=lapWait.hidden=true;
      if(state==='walk'||state==='invite'||state==='kitten'){
        mode('end','取消');
        if(state!=='walk'){
          waiting.setAttribute('aria-label',state==='invite'?'等她上楼':'等小猫跳下来');
          const portrait=state==='invite'?at('translate(15 23) scale(1.01)',girl):
            d(honey,'M4 16L5 6L12 12H19L25 6L26 18Q28 31 15 32Q2 31 4 16Z')+
            dot(10,20,1.6)+dot(20,20,1.6)+dot(15,23,1.3,wine);
          waiting.innerHTML=svg(portrait+dots(0));
          waiting.hidden=false;
        }
        return;
      }
      const list={menu:['sitBed','nap','together','stars'],solo:['nap','together'],
        two:['stars'],stars:['daylight'],nap:['awaken']}[state];
      offer(list);
      options.setAttribute('aria-label','草莓床');
      mode('close',state==='menu'?'关闭互动菜单':'起身');
      toggle.title=state==='menu'?'关闭':'起身';
    },
    open(up){
      offer(['hold','hug','pat','wave','magic',up?'together':'lean']);
      options.setAttribute('aria-label','和她互动');
      invite(true);
      mode('close','关闭互动菜单');
    },
    close(){waiting.hidden=lapWait.hidden=true;toggle.removeAttribute('title');mode('menu','和她互动')},
    during(kind){
      const name=entries.find(([id])=>id===kind)[1];
      mode('end',kind==='hold'?'松手':'结束'+name);
    },
    get visible(){return !options.inert}
  };
}
