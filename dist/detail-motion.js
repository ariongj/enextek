(() => {
  const panel=document.querySelector('[data-inspector]');
  if (!panel) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const isPhoto=panel.dataset.inspector==='photo';
  const steps=[...panel.querySelectorAll('[data-step]')];
  const points=[...panel.querySelectorAll('[data-point]')];
  const camera=panel.querySelector('.photo-camera');
  const frame=panel.querySelector('.photo-window');
  const toggle=panel.querySelector('[data-motion-switch]');
  const play=panel.querySelector('[data-tour-play]');
  let index=0, timer=0, touring=false, visible=false, preference=true;
  try { preference=sessionStorage.getItem('enextek.detailMotion')!=='off'; } catch {}
  const allowed=()=>preference && !reduced.matches;

  function schedule(){
    clearTimeout(timer);
    if(touring && allowed() && visible && !document.hidden){
      timer=setTimeout(()=>{choose((index+1)%steps.length);schedule();},4800);
    }
  }
  function setTour(on){
    touring=on && allowed();
    if(play){
      play.setAttribute('aria-pressed',String(touring));
      play.textContent=touring?play.dataset.pause:play.dataset.start;
    }
    schedule();
  }
  function updateMotion(){
    panel.classList.toggle('moving',allowed() && visible && !document.hidden);
    panel.classList.toggle('quiet',!allowed());
    toggle.hidden=reduced.matches;
    toggle.textContent=allowed()?toggle.dataset.on:toggle.dataset.off;
    toggle.setAttribute('aria-pressed',String(allowed()));
    if(play)play.hidden=!allowed();
    if(!allowed())setTour(false);
    schedule();
  }
  function choose(next){
    index=next;
    steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    if(isPhoto){
      const point=points[index-1];
      points.forEach(p=>p.setAttribute('aria-pressed',String(p===point)));
      const zoom=panel.querySelector('.studio')?1.95:1.65;
      const pivot=percent=>Math.max(0,Math.min(100,(zoom*percent-50)/(zoom-1)))+'%';
      camera.style.setProperty('--focus-x',point?pivot(Number(point.dataset.x)):'50%');
      camera.style.setProperty('--focus-y',point?pivot(Number(point.dataset.y)):'50%');
      camera.style.setProperty('--photo-zoom',point?String(zoom):'1');
      panel.dataset.view=index?'detail':'overview';
    }else{
      panel.querySelectorAll('[data-plate]').forEach(el=>el.hidden=Number(el.dataset.plate)!==index);
      panel.querySelectorAll('[data-explanation]').forEach(el=>el.hidden=Number(el.dataset.explanation)!==index);
    }
    // Keep a selected close-up or system stage when switching languages.
    document.querySelectorAll('[data-lang]').forEach(link=>{
      const url=new URL(link.href);
      if(index)url.searchParams.set('view',index);else url.searchParams.delete('view');
      link.href=url.href;
    });
  }
  function selectManually(i){setTour(false);choose(i);}
  steps.forEach((button,i)=>{
    button.addEventListener('click',()=>selectManually(i));
    button.addEventListener('keydown',event=>{
      const targets={ArrowRight:(i+1)%steps.length,ArrowLeft:(i+steps.length-1)%steps.length,Home:0,End:steps.length-1};
      if(!Object.hasOwn(targets,event.key))return;
      event.preventDefault();const next=targets[event.key];selectManually(next);steps[next].focus();
    });
  });
  points.forEach((pin,i)=>{
    pin.hidden=false;pin.addEventListener('click',()=>selectManually(index===i+1?0:i+1));
  });
  panel.querySelector('.photo-choices,.plate-controls').hidden=false;
  if(play){
    panel.querySelector('.photo-tools').hidden=false;
    play.addEventListener('click',()=>{if(!touring)choose((index+1)%steps.length);setTour(!touring);});
    let start=null;
    frame.addEventListener('touchstart',event=>{
      const point=event.touches[0];
      start=event.touches.length===1 && !event.target.closest('button')?[point.clientX,point.clientY]:null;
    },{passive:true});
    frame.addEventListener('touchcancel',()=>start=null);
    frame.addEventListener('touchend',event=>{
      if(!start)return;
      const end=event.changedTouches[0],dx=end.clientX-start[0],dy=end.clientY-start[1];
      start=null;
      if(Math.abs(dx)>45 && Math.abs(dx)>1.5*Math.abs(dy))selectManually((index+(dx<0?1:steps.length-1))%steps.length);
    },{passive:true});
    panel.addEventListener('keydown',event=>{
      if(event.key==='Escape' && (index || touring)){selectManually(0);steps[0].focus();}
    });
  }
  toggle.addEventListener('click',()=>{
    preference=!preference;
    try{sessionStorage.setItem('enextek.detailMotion',preference?'on':'off');}catch{}
    updateMotion();
  });
  reduced.addEventListener('change',updateMotion);
  document.addEventListener('visibilitychange',updateMotion);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateMotion();},{threshold:.05}).observe(panel);
  }else visible=true;
  const requested=Number(new URLSearchParams(location.search).get('view'));
  choose(Number.isInteger(requested)&&requested>=0&&requested<steps.length?requested:0);
  updateMotion();
})();
