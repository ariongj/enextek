// Orthographic projection of the folded initial in the wordmark's first 76 × 88 units.
// Only the small symbol is redrawn. Text, hit area and print artwork stay intact.
(function () {
  'use strict';
  if (!window.IntersectionObserver) return;
  const vertices = {
    A:[0,18.5], B:[34,0], C:[68,18.5], D:[68,33], E:[20,59.1], F:[34,66.7],
    G:[68,48.2], H:[68,63], I:[34,81.5], J:[0,63], K:[0,55.5],
    L:[13.6,25.9], M:[34,14.8], N:[54.4,25.9], P:[13.6,48.1], Q:[7,66.81]
  };
  const point = id => vertices[id];
  const faces = [
    ['AKPL','#468b1e','#b7ff36'], ['ABML','#eeff95','#9ee735'],
    ['BCNM','#9ee72c','#307f1e'], ['QEFI','#285c18','#87cb23'],
    ['FGHI','#68be1a','#e3ff75'], ['KPNCDEQJ','#93dc22','#edff9e']
  ].map(([ids,dark,light]) => {
    const path = new Path2D('M' + Array.from(ids,point).join(' ') + 'Z');
    return {path,dark,light};
  });
  // Outer perimeter clockwise, inner counter in the opposite direction.
  const edges = ['ABCDEFGHIQJK','PNML'].flatMap(loop => Array.from(loop,(id,i) => {
    const a=point(id), b=point(loop[(i+1)%loop.length]);
    const dx=b[0]-a[0], dy=b[1]-a[1];
    return {a,b,dx,dy,length:Math.hypot(dx,dy)};
  }));
  const pitch=-.16, cp=Math.cos(pitch), sp=Math.sin(pitch), depth=8;
  function draw(ctx,angle) {
    const c=Math.cos(angle), s=Math.sin(angle);
    const project=([x,y],z)=>[36+c*(x-34)+s*z,44+cp*(y-40.75)+sp*(c*z-s*(x-34))];
    ctx.setTransform(2,0,0,2,0,0);
    ctx.clearRect(0,0,76,88);
    ctx.lineJoin='round';
    ctx.lineWidth=.8;
    // Draw the visible sides from far to near, including the inside of the e.
    for (const edge of edges) {
      edge.facing=(sp*edge.dx-s*cp*edge.dy)/edge.length;
      edge.order=-s*cp*(edge.a[0]+edge.b[0])-sp*(edge.a[1]+edge.b[1]);
    }
    edges.sort((a,b)=>a.order-b.order);
    for (const {a,b,dx,length,facing} of edges) {
      if (facing<=0) continue;
      ctx.beginPath();
      ctx.moveTo(...project(a,depth));ctx.lineTo(...project(b,depth));
      ctx.lineTo(...project(b,-depth));ctx.lineTo(...project(a,-depth));
      ctx.closePath();
      const value=26+18*dx/length+13*facing;
      ctx.fillStyle=ctx.strokeStyle='hsl(88 72% '+value+'%)';
      ctx.fill();ctx.stroke();
    }
    if (Math.abs(c)<.008) return;
    const origin=project([0,0],c>0?depth:-depth);
    ctx.transform(c,-sp*s,0,cp,...origin);
    const highlight=14*Math.sin(angle);
    for (const {path,dark,light} of faces) {
      const shine=ctx.createLinearGradient(highlight,50,68+highlight,24);
      shine.addColorStop(0,dark);shine.addColorStop(1,light);
      ctx.fillStyle=ctx.strokeStyle=shine;
      ctx.fill(path);ctx.stroke(path);
    }
  }

  const idleRate=1/9000, fastRate=1/3000; // turns per millisecond
  const hover=matchMedia('(hover:hover) and (pointer:fine)');
  const spins=new WeakMap(), active=new Map();
  let frame=0, last=0;
  // A tap navigates home and rebuilds the logo, so keep the burst across mounts.
  let tapUntil=0, reflectOnMount=false;
  document.addEventListener('pointerup',event=>{
    if (event.pointerType!=='touch' || !event.isPrimary || !event.target.closest('.brand')) return;
    tapUntil=performance.now()+3000;
    reflectOnMount=true;
  });
  // Touchscreens with a mouse can keep :hover set after the finger lifts.
  document.addEventListener('pointermove',event=>{
    if (event.pointerType==='mouse') tapUntil=0;
  },{passive:true});
  function rotation(turn) {
    const phase=turn*2*Math.PI;
    // Ease past the readable front and move faster through the edge without stopping.
    return phase-.5*Math.sin(phase)-.27;
  }
  function tick(time) {
    const dt=last ? time-last : 0;
    last=time;
    for (const [ctx,{link,spin}] of active) {
      const fast=time<tapUntil || (hover.matches &&
        (link.matches(':focus-visible') || (!tapUntil && link.matches(':hover'))));
      const rate=fast ? fastRate : idleRate;
      // Ease the speed, keeping the angle continuous even on rapid re-entry.
      spin.rate+=(rate-spin.rate)*(1-Math.exp(-dt/(fast ? 140 : 260)));
      spin.turn=(spin.turn+dt*spin.rate)%1;
      draw(ctx,rotation(spin.turn));
    }
    frame=requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange',()=>{last=0;});
  const observer=new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      const ctx=target.getContext('2d');
      if (!ctx) continue;
      if (isIntersecting && target.isConnected) {
        const link=target.closest('.brand');
        const host=link.closest('#site-header,#site-footer');
        const spin=spins.get(host) || {turn:0,rate:idleRate};
        spins.set(host,spin);
        draw(ctx,rotation(spin.turn));
        active.set(ctx,{link,spin});
        target.parentElement.classList.add('spinning');
      } else {
        const entry=active.get(ctx);
        if (entry) entry.spin.rate=idleRate;
        active.delete(ctx);
      }
    }
    if (active.size && !frame) frame=requestAnimationFrame(tick);
    if (!active.size) {cancelAnimationFrame(frame);frame=last=0;}
  });
  // Gaps between n, e, x, t, e, k in the original 374-unit SVG.
  const cuts=[76,126.5,177,229,265.5,318,374];
  function mountLetters(art) {
    if (art.querySelector('.letter-light')) return;
    const light=document.createElement('span');
    light.className='letter-light';
    light.setAttribute('aria-hidden','true');
    for (let i=0;i<cuts.length-1;i++) {
      const letter=document.createElement('span');
      letter.style.left=100*cuts[i]/374+'%';
      letter.style.right=100*(374-cuts[i+1])/374+'%';
      letter.style.setProperty('--delay',(300+i*150)+'ms');
      light.append(letter);
    }
    art.append(light);
  }
  window.EnextekMark={mount(){
    observer.disconnect();
    observer.takeRecords();
    active.clear();
    cancelAnimationFrame(frame);
    frame=last=0;
    document.querySelectorAll('.brand-art canvas').forEach(canvas=>{
      mountLetters(canvas.parentElement);
      observer.observe(canvas);
    });
    // Both home links land at the header. Play once on the newly rendered mark.
    if (reflectOnMount && performance.now()<tapUntil && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
      const art=document.querySelector('#site-header .brand-art');
      const clear=event=>{
        if (event.animationName!=='logo-reflection') return;
        art.classList.remove('tap-reflection');
        art.removeEventListener('animationend',clear);
        art.removeEventListener('animationcancel',clear);
      };
      art.addEventListener('animationend',clear);
      art.addEventListener('animationcancel',clear);
      art.classList.add('tap-reflection');
    }
    reflectOnMount=false;
  }};
})();
