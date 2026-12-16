/* Scene coordinates are measured on the original photographs. The browser still
   lays out the image. Each overlay uses the same cover crop as its photograph. */
(function () {
  'use strict';
  const tau = Math.PI * 2;
  const random = (a,b) => a + Math.random() * (b-a);
  const clamp = n => Math.max(0, Math.min(1,n));
  let paused = false;
  let dispose = null;

  function glow(c,x,y,r,color,alpha) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,color+'00');
    c.globalAlpha = alpha;
    c.fillStyle = g;
    c.fillRect(x-r,y-r,r*2,r*2);
  }
  function stroke(c,x,y,dx,dy,width) {
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x,y);
    c.lineTo(x+dx,y+dy);
    c.stroke();
  }

  // Wind ridges break up into little highlights as two wave fields cross.
  // Draw the texture once, then sample it with a different drift at each depth.
  function ripples() {
    const tile = document.createElement('canvas');
    tile.width = 480;
    tile.height = 256;
    const c = tile.getContext('2d');
    for (let i=0;i<5800;i++) {
      const x=random(0,480), y=random(0,256), len=random(2,11);
      c.globalAlpha = random(.07,.48);
      c.strokeStyle = '#031e28';
      stroke(c,x,y,len,-len*.32,1.35);
      c.strokeStyle = i%12 ? '#57d4d0' : '#d7faff';
      stroke(c,x,y-1,len,-len*.32,.8);
    }
    return tile;
  }

  function water() {
    const tile = ripples();
    const reservoir = new Path2D('M0 0 H1000 V295 Q788 233 537 237 L527 208 Q522 195 505 196 L463 198 Q442 198 438 216 L433 248 Q203 289 0 389 Z');
    const pool = new Path2D('M374 388 L418 356 Q491 339 574 338 L622 359 L644 450 L619 516 L601 528 L608 563 H364 L374 521 Z');
    const both = new Path2D(reservoir);
    both.addPath(pool);
    const streams = Array.from({length:152},()=>[Math.random(),random(-1,1),random(7,23),random(.45,1.6),random(.83,1.17)]);
    const spray = Array.from({length:180},()=>[Math.random(),random(0,tau),random(8,39),random(6,29)]);
    const glints = Array.from({length:620},()=>[random(0,1000),random(-8,563),random(0,tau),random(1,3.5)]);
    return function (c,t) {
      c.save();
      c.clip(reservoir);
      for (let layer=0; layer<2; layer++) {
        c.save();
        c.translate((t*(layer ? -9 : 16))%480,(t*(layer ? 6 : -8))%256);
        c.globalAlpha=layer ? .21 : .27;
        for(let y=-256;y<670;y+=256) for(let x=-480;x<1470;x+=480) c.drawImage(tile,x,y);
        c.restore();
      }
      c.restore();
      c.save();
      c.clip(pool);
      c.globalAlpha=.31;
      c.drawImage(tile,280,280+(t*22)%256-256);
      c.drawImage(tile,280,280+(t*22)%256);
      c.drawImage(tile,280,536+(t*22)%256);
      c.restore();
      c.save();
      c.clip(both);
      c.strokeStyle='#c8ffff';
      for (const [x,y,angle,v] of glints) {
        const a=Math.sin(t*v+angle);
        if(a<.65)continue;
        c.globalAlpha=(a-.65)*(.3+.85*x/1000);
        const len=(a-.65)*v*6;
        stroke(c,x+6*Math.cos(t*v+angle),y+4*a,len,-len*.28,.85);
      }
      // The ripples spread out from the impact, with broken crests at the edges.
      for(let i=0;i<7;i++) {
        const f=(i/7+t*.29)%1;
        c.globalAlpha=.5*(1-f);
        c.lineWidth=1.25-f*.7;
        for(let j=0;j<8;j++){
          const a=j*tau/8+.23*Math.sin(7*i+j+t);
          c.beginPath();
          c.ellipse(505,521,12+f*85,7+f*46,.1,a,a+.35+.18*Math.sin(j*5+t));
          c.stroke();
        }
      }
      c.restore();

      // Flow accelerates from the outlet and broadens into aerated water.
      c.save();
      c.beginPath();
      c.moveTo(482,344);c.lineTo(492,343);c.lineTo(516,528);c.lineTo(493,530);c.closePath();
      c.clip();
      c.lineCap='round';
      c.strokeStyle='#377688';
      c.globalAlpha=.55;
      stroke(c,487,343,18,180,13);
      for(const [seed,side,len,width,speed] of streams) {
        const f=(seed+t*speed)%1, p=f*(.42+.58*f);
        const x=487+18*p+side*(4+6*p*p)+Math.sin(p*21+seed*57+t*8)*p*1.6;
        c.globalAlpha=.45+.52*f;
        c.strokeStyle=seed<.25?'#98dce6':'#f6ffff';
        stroke(c,x,343+180*p,len*.1,len,width*(1+p));
      }
      c.restore();
      c.save();
      c.lineCap='round';
      c.strokeStyle='#eeffff';
      const pulse=1+.08*Math.sin(t*4)+.055*Math.sin(t*8);
      glow(c,505,518,36*pulse,'#e6ffff',.76);
      for(const [seed,a,r,h] of spray) {
        const f=(seed+t*(1.1+h*.035))%1;
        const x=505+Math.cos(a)*r*f*pulse, y=522+Math.sin(a)*r*.68*f-4*h*f*(1-f);
        c.globalAlpha=.83*(1-f*f);
        stroke(c,x,y,Math.cos(a)*1.2,1.2+f*1.6,1.85-f);
      }
      c.restore();
    };
  }

  // Hot particles cool from white to orange. Gravity bends the paths while
  // individual streaks shorten near the top of their flight.
  function welding(c,t,x,y,scale,industrial) {
    c.save();
    c.translate(x,y);
    c.scale(scale,scale);
    c.globalCompositeOperation='lighter';
    const arc=.58+.2*Math.sin(t*4.2)+.08*Math.sin(t*10.4)+.04*Math.sin(t*19);
    glow(c,0,-5,120,'#5fcfff',.52*arc);
    glow(c,0,-4,52,'#cfffff',.96*arc);
    for (let i=0;i<8;i++) {
      const f=(i/8+t*.33)%1;
      glow(c,12+f*27+Math.sin(t+i*5)*16,-140*f,25+f*49,'#73d9ff',.18*Math.sin(f*Math.PI));
    }
    c.lineCap='round';
    for(let i=0;i<148;i++) {
      const cycle=t*1.42+i*.618, age=cycle%1;
      const key=Math.floor(cycle)+i*31;
      const a=Math.sin(key*13.72)*1.38-.32;
      const speed=133+286*(.5+.5*Math.sin(key*37.22));
      const life=.36+.52*(speed/419);
      if(age>life || (i%3 && Math.sin((t-age/1.42)*7.7)<-.12))continue;
      const f=age/life, time=age/1.42;
      const direction = industrial ? -1 : 1;
      const vx=direction*speed*Math.cos(a), vy=speed*Math.sin(a);
      const px=vx*time,py=vy*time+248*time*time;
      const trail=Math.min(time,.025+.014*Math.sin(key));
      const dx=-vx*trail,dy=-(vy+496*time)*trail;
      c.globalAlpha=clamp((1-f)*1.55);
      c.strokeStyle='rgba(255,90,5,.45)';
      stroke(c,px,py,dx,dy,3.1-f);
      c.strokeStyle=f<.2?'#fff8c2':f<.52?'#ffc154':'#ff7518';
      stroke(c,px,py,dx,dy,1.5-f*.84);
      if(i%6===0)glow(c,px,py,4,'#ffb339',.75*(1-f));
    }
    c.restore();
  }


  function mount(sector,labels) {
    if (!window.ResizeObserver || !window.IntersectionObserver || !window.Path2D) return;
    const hero=document.querySelector('.shero');
    const picture=hero?.querySelector('picture.art-directed');
    if (!picture) return;
    const hydro=sector==='hydro';
    // The wider dam photo retains the reservoir and the pool even on phones.
    if (hydro) picture.querySelector('source')?.remove();
    hero.classList.add('motion-scene');
    const control=document.createElement('button');
    control.type='button';
    control.className='scene-toggle';
    hero.appendChild(control);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const layers=[];
    let frame=0, last=0, elapsed=0, flow=null, disposed=false;
    function addLayer(img,kind) {
      if(!img) return;
      const canvas=document.createElement('canvas');
      const ctx=canvas.getContext('2d');
      if(!ctx)return;
      canvas.className='live-detail';
      canvas.setAttribute('aria-hidden','true');
      img.after(canvas);
      const layer={img,canvas,ctx,kind,visible:false,ready:false};
      layers.push(layer);
      img.addEventListener('load',measure);
      resize.observe(img);
      visibility.observe(img);
    }
    function measure() {
      if(disposed)return;
      for(const layer of layers) {
        const {canvas,img,ctx}=layer;
        const w=img.clientWidth, h=img.clientHeight;
        layer.ready=!!(w && h && img.complete && img.naturalWidth);
        if(!layer.ready)continue;
        const density=Math.min(1.6,window.devicePixelRatio||1,1800/w);
        const key=[w,h,density,img.currentSrc].join(':');
        if(layer.crop===key)continue;
        layer.crop=key;
        canvas.width=Math.round(w*density);
        canvas.height=Math.round(h*density);
        const [left,top]=getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
        const sourceWidth=img.naturalWidth, sourceHeight=img.naturalHeight;
        const fit=Math.max(w/sourceWidth,h/sourceHeight);
        const dx=(w-sourceWidth*fit)*left/100;
        const dy=(h-sourceHeight*fit)*top/100;
        layer.portrait=img.currentSrc.includes('-portrait');
        const scale=fit*sourceWidth/(layer.portrait?500:1000);
        ctx.setTransform(scale*density,0,0,scale*density,dx*density,dy*density);
      }
      sync();
    }
    function draw(now) {
      frame=requestAnimationFrame(draw);
      if (now-last<1000/32) return;
      elapsed+=Math.min(.07,(now-last)/1000);
      last=now;
      for(const layer of layers) {
        if(!layer.visible || !layer.ready) continue;
        const {canvas,ctx,kind,portrait}=layer;
        ctx.save();
        ctx.resetTransform();
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.restore();
        if(kind==='hydro') {
          if(!flow)flow=water();
          flow(ctx,elapsed);
        } else if(kind==='steel') {
          if(portrait) welding(ctx,elapsed,342,346,.84,false);
          else welding(ctx,elapsed,817,415,1,false);
        } else {
          welding(ctx,elapsed,824,466,.56,true);
          welding(ctx,elapsed+2,960,507,.53,true);
        }
      }
    }
    function sync() {
      if(disposed)return;
      const active=!paused && !reduced.matches && !document.hidden && layers.some(l=>l.visible && l.ready);
      control.hidden=reduced.matches;
      control.classList.toggle('paused',paused);
      control.setAttribute('aria-label',labels[paused?1:0]);
      control.title=labels[paused?1:0];
      hero.querySelector('.sector-lines').style.animationPlayState=active?'running':'paused';
      picture.style.animationPlayState=paused?'paused':'running';
      if(active && !frame) {last=performance.now()-40; frame=requestAnimationFrame(draw);}
      if(!active && frame) {cancelAnimationFrame(frame); frame=0;}
    }
    const visibility=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        const layer=layers.find(l=>l.img===entry.target);
        if(layer)layer.visible=entry.isIntersecting;
      }
      sync();
    });
    const resize=new ResizeObserver(measure);
    control.onclick=()=>{paused=!paused;sync();};
    addLayer(picture.querySelector('img'),sector);
    if(!hydro) addLayer(document.querySelector('.apps [data-app=components] img'),'workshop');
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    measure();
    dispose=()=>{
      disposed=true;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
      layers.forEach(l=>l.img.removeEventListener('load',measure));
    };
  }
  window.EnextekSectorMotion={mount,unmount(){if(dispose)dispose();dispose=null;}};
})();
