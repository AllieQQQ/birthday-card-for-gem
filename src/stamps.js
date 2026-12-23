// The paper card and the world share one set of discoveries until the page reloads.
const exploration=(()=>{
  const hint=document.getElementById('explore-hint');
  const stamps=document.getElementById('stamps');
  const earned=new Set();
  let prompted=false;
  function dismiss(){hint.classList.remove('is-visible')}
  function prompt(){
    if(prompted)return;
    prompted=true;
    hint.classList.add('is-visible');
    setTimeout(dismiss,6000);
  }
  function stamp(name){
    if(earned.has(name))return;
    earned.add(name);
    dismiss();
    stamps.querySelector('[data-stamp="'+name+'"]').classList.add('earned');
    stamps.setAttribute('aria-label','探索进度，已收集 '+earned.size+' 枚蛋糕章，共 3 枚');
  }
  return {prompt,dismiss,stamp};
})();
