(() => {
  const figure = document.querySelector('.model');
  const stage = figure.querySelector('.model-window');
  const art = figure.querySelector('.model-art');
  const photo = figure.querySelector('.model-image');
  const canvas = figure.querySelector('.model-flow');
  const context = canvas.getContext('2d');
  const motion = figure.querySelector('#model-motion');
  const tour = figure.querySelector('#tour');
  const tourPanel = figure.querySelector('#model-tour');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sq = document.documentElement.lang === 'sq';
  const word = (a,b) => sq ? a : window.ENX_I18N.translate(document.documentElement.lang,b);
  const stops = ['solar','hydro','steel'];
  const views = {
    solar: ['24%','24%',1.34],
    hydro: ['55%','43%',1.37],
    steel: ['77%','67%',1.30]
  };

  // The paths use a 750 × 500 view of the illustrated landscape.
  const water = new Path2D('M315 254 Q334 239 351 244 Q382 250 407 239 Q443 251 458 234 Q488 238 506 216 Q523 225 541 244 L512 252 484 269 471 301 Q438 312 410 305 Q376 291 358 282 Q342 266 315 260 Z M524 328 L606 307 Q607 319 642 337 Q665 353 702 372 Q681 391 650 396 L573 416 Q552 413 546 395 Q547 376 537 361 Z M329 165 Q355 143 362 107 Q375 96 396 102 Q416 107 436 117 Q449 124 487 142 L486 153 334 180 Z');
  const falls = new Path2D('M335 199 L377 191 Q387 209 391 226 L343 234 Z M392 190 L433 181 Q444 199 449 218 L402 226 Z M451 181 L489 173 Q502 189 505 209 L457 218 Z');
  const panels = new Path2D('M47 75 L180 44 196 62 59 96 Z M71 102 L188 75 206 93 82 123 Z M95 134 L170 116 184 134 106 151 Z');
  const truss = new Path2D('M476 310 L505 260 536 305 557 251 586 287 611 241 638 269 661 233 689 265 M505 260 L661 233');
  const outlines = {solar:panels,hydro:falls,steel:truss};
  let highlighted = '';
  let enabled = !reducedMotion.matches;
  let onScreen = false;
  let ready = false;
  let touring = false;
  let stop = 0;
  let elapsed = 0;
  let stopTime = 0;
  let frame = 0;
  let previous = 0;
  let userPaused = false;

  function sizeCanvas(){
    const box = stage.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(box.width * ratio));
    canvas.height = Math.max(1, Math.round(box.height * ratio));
  }

  function draw(time){
    if (!context) return;
    const ctx = context;
    ctx.setTransform(canvas.width / 750,0,0,canvas.height / 500,0,0);
    ctx.clearRect(0,0,750,500);
    const sx = photo.naturalWidth / 750;
    const sy = photo.naturalHeight / 500;

    // Refract the existing water pixels. The concrete, steel and bank stay still.
    ctx.save();
    ctx.clip(water);
    for (let y=96; y<417; y+=3){
      const dx = 1.6*Math.sin(y*.27-time*2.7) + .7*Math.sin(y*.12+time*1.8);
      ctx.drawImage(photo,310*sx,y*sy,397*sx,3*sy,310+dx,y,397,3.25);
    }
    ctx.restore();
    ctx.save();
    ctx.clip(falls);
    for (let y=171; y<237; y+=2){
      const offset=1.8*Math.sin(y*.42-time*7);
      ctx.drawImage(photo,330*sx,(y+offset)*sy,180*sx,2*sy,330,y,180,2.25);
    }
    // Short moving highlights follow the three spillways.
    for(let i=0;i<27;i++){
      const band=i%3, phase=(time*.72+i*.379)%1;
      const x=338+band*58+(i*13%33)+phase*8;
      const y=197-band*9+phase*37;
      ctx.strokeStyle='rgba(238,251,255,'+(.14+.21*Math.sin(phase*Math.PI))+')';
      ctx.lineWidth=.9;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1.5,y+5);ctx.stroke();
    }
    ctx.restore();
    const light=(time%7.5)/2.6;
    if(light<1){
      ctx.save();ctx.clip(panels);
      const x=20+light*240;
      const shine=ctx.createLinearGradient(x-23,120,x+22,107);
      shine.addColorStop(0,'rgba(218,242,255,0)');
      shine.addColorStop(.5,'rgba(218,242,255,.46)');
      shine.addColorStop(1,'rgba(218,242,255,0)');
      ctx.fillStyle=shine;ctx.fillRect(41,40,170,116);ctx.restore();
    }
    // A travelling outline picks out the equipment when a visitor explores it.
    const phase = time % 12;
    const key = highlighted || (touring ? stops[stop] : stops[Math.floor(phase/4)]);
    const fade = highlighted || touring ? .8 : Math.max(0, Math.sin((phase%4)/4*Math.PI)*.57);
    if(fade>0){
      ctx.save();ctx.strokeStyle='rgba(120,206,255,'+fade+')';ctx.lineWidth=1.7;
      ctx.setLineDash([35,150]);ctx.lineDashOffset=-time*72;ctx.stroke(outlines[key]);ctx.restore();
    }
  }
  function setStop(index){
    stop=index;
    stopTime=0;
    const key=stops[index], [x,y,scale]=views[key];
    art.style.setProperty('--pivot-x',x);art.style.setProperty('--pivot-y',y);
    art.style.setProperty('--zoom',scale);
    figure.dataset.stop=key;
    tourPanel.querySelectorAll('[data-stop]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.stop===key)));
    tourPanel.querySelectorAll('[data-tour-copy]').forEach(copy=>copy.hidden=copy.dataset.tourCopy!==key);
  }
  function resetTilt(){
    stage.style.setProperty('--pitch','0deg');
    stage.style.setProperty('--yaw','0deg');
  }
  function tick(now){
    frame=0;
    if(!enabled || !onScreen || document.hidden || !ready) return;
    const delta=previous ? Math.min((now-previous)/1000,.12) : 0;
    if(!previous || delta>=1/26){
      previous=now;elapsed+=delta;stopTime+=delta;
      draw(elapsed);
      if(touring && stopTime>=6.5 && !tourPanel.matches(':focus-within,:hover') && !art.matches(':focus-within,:hover'))setStop((stop+1)%stops.length);
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);previous=0;
    const active=enabled && onScreen && !document.hidden;
    figure.classList.toggle('motion-active',active);
    motion.setAttribute('aria-pressed',String(enabled));
    motion.textContent=enabled?word('Ndalo lëvizjen','Pause motion'):word('Aktivizo lëvizjen','Enable motion');
    if(!enabled){
      resetTilt();
      if(context){context.setTransform(1,0,0,1,0,0);context.clearRect(0,0,canvas.width,canvas.height);}
    }
    if(active && ready)frame=requestAnimationFrame(tick);
  }
  function setTour(open){
    touring=open;
    tourPanel.hidden=!open;
    tour.setAttribute('aria-expanded',String(open));
    tour.textContent=open?word('Mbyll prezantimin','Close tour'):word('Nis prezantimin','Start tour');
    figure.classList.toggle('is-touring',open);
    resetTilt();
    if(open)setStop(0);
    else{art.style.setProperty('--zoom','1');delete figure.dataset.stop;}
  }
  tour.addEventListener('click',()=>setTour(!touring));
  figure.querySelectorAll('.pin').forEach((pin,index)=>{
    for(const type of ['pointerenter','focus'])pin.addEventListener(type,()=>{highlighted=stops[index];});
    for(const type of ['pointerleave','blur'])pin.addEventListener(type,()=>{highlighted='';});
  });
  tourPanel.querySelectorAll('[data-stop]').forEach((button,index)=>button.addEventListener('click',()=>setStop(index)));
  figure.addEventListener('keydown',event=>{
    if(event.key==='Escape' && touring){setTour(false);tour.focus();}
  });
  stage.addEventListener('pointermove',event=>{
    if(!enabled || touring || event.pointerType!=='mouse' || event.target.closest('.pin'))return;
    const bounds=stage.getBoundingClientRect();
    stage.style.setProperty('--yaw',((event.clientX-bounds.left)/bounds.width*2.6-1.3).toFixed(2)+'deg');
    stage.style.setProperty('--pitch',(1.1-(event.clientY-bounds.top)/bounds.height*2.2).toFixed(2)+'deg');
  });
  stage.addEventListener('pointerleave',resetTilt);
  motion.addEventListener('click',()=>{enabled=!enabled;userPaused=!enabled;sync();});
  reducedMotion.addEventListener('change',()=>{enabled=!reducedMotion.matches && !userPaused;sync();});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;sync();}).observe(figure);
  }else onScreen=true;
  if('ResizeObserver' in window)new ResizeObserver(sizeCanvas).observe(stage);
  else window.addEventListener('resize',sizeCanvas);
  const start=()=>{ready=photo.naturalWidth>0;sizeCanvas();sync();};
  if(photo.complete)start();else photo.addEventListener('load',start,{once:true});
  motion.hidden=false;tour.hidden=false;sync();
})();
