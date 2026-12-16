(function () {
  'use strict';
  const labels = {
    sq: ['Peizazhi', 'Panelet', 'Projekti', 'Fusha fotovoltaike', 'Qelizat e modulit e kthejnë dritën në energji elektrike. Inverteri e përshtat rrymën për rrjetin.', 'Ndalo lëvizjen', 'Rifillo lëvizjen', 'Panele diellore në një livadh me pemë. Peizazh ilustrues.'],
    en: ['Landscape', 'Panels', 'Project', 'The photovoltaic array', 'The cells in each module turn sunlight into electricity. An inverter converts the current for the grid.', 'Pause motion', 'Resume motion', 'Solar panels in a tree-lined meadow. Illustrative landscape.'],
    it: ['Paesaggio', 'Pannelli', 'Progetto', 'Il campo fotovoltaico', 'Le celle di ogni modulo trasformano la luce solare in energia elettrica. Un inverter converte la corrente per la rete.', 'Pausa animazione', 'Riprendi animazione', 'Pannelli solari in un prato alberato. Paesaggio illustrativo.'],
    de: ['Landschaft', 'Module', 'Projekt', 'Das Solarfeld', 'Die Zellen jedes Moduls wandeln Sonnenlicht in Strom um. Ein Wechselrichter erzeugt daraus Wechselstrom für das Netz.', 'Bewegung anhalten', 'Bewegung fortsetzen', 'Solarmodule auf einer Wiese mit Bäumen. Illustrative Landschaft.'],
    sr: ['Predeo', 'Paneli', 'Projekat', 'Fotonaponsko polje', 'Ćelije svakog modula pretvaraju sunčevu svetlost u električnu energiju. Inverter pretvara jednosmernu struju u naizmeničnu za mrežu.', 'Zaustavi animaciju', 'Nastavi animaciju', 'Solarni paneli na livadi okruženoj drvećem. Ilustrativni prikaz.'],
    mk: ['Пејзаж', 'Панели', 'Проект', 'Фотоволтаично поле', 'Ќелиите во секој модул ја претвораат сончевата светлина во електрична енергија. Инвертерот ја претвора струјата во наизменична за мрежата.', 'Запри го движењето', 'Продолжи го движењето', 'Соларни панели на ливада со дрвја. Илустративен пејзаж.']
  };
  const chapters = {
    sq: ['Panele','Bateri','Ruajtja e energjisë','Bateritë ruajnë energjinë e tepërt diellore për përdorim kur prodhimi bie.','Shiko bateritë','Turbina Pelton','Uji del nga gryka me shpejtësi dhe godet kupat e rotorit. Rrotullimi i tij vë në lëvizje gjeneratorin.','Shiko turbinat','Harqet prej çeliku','Vazhdo te faqja'],
    en: ['Panels','Batteries','Battery storage','Batteries store surplus solar electricity for use when generation falls.','Explore batteries','The Pelton turbine','A jet of water strikes the runner’s curved buckets. The turning shaft drives a generator.','Explore turbines','Steel tunnel arches','Continue to site'],
    it: ['Pannelli','Batterie','Accumulo a batterie','Le batterie accumulano l’energia solare in eccesso per usarla quando la produzione diminuisce.','Esplora le batterie','La turbina Pelton','Un getto d’acqua colpisce le pale a doppio cucchiaio della girante. L’albero in rotazione aziona il generatore.','Esplora le turbine','Centine in acciaio','Continua sul sito'],
    de: ['Module','Batterien','Batteriespeicher','Batterien speichern überschüssigen Solarstrom für Zeiten, in denen die Anlage weniger Strom erzeugt.','Batterien ansehen','Die Peltonturbine','Ein Wasserstrahl trifft auf die Becher des Laufrads. Die rotierende Welle treibt einen Generator an.','Turbinen ansehen','Stahlbögen im Tunnelbau','Weiter zur Website'],
    sr: ['Панели','Батерије','Складиштење енергије','Батерије чувају вишак соларне енергије за периоде када производња опадне.','Погледајте батерије','Пелтонова турбина','Млаз воде удара у лопатице радног кола. Вратило се окреће и покреће генератор.','Погледајте турбине','Челични тунелски лукови','Наставите на сајт'],
    mk: ['Панели','Батерии','Складирање енергија','Батериите го складираат вишокот сончева енергија за периоди кога производството се намалува.','Погледнете ги батериите','Пелтонова турбина','Воден млаз удира во лопатките на работното коло. Вратилото се врти и го придвижува генераторот.','Погледнете ги турбините','Челични тунелски лакови','Кон страницата']
  };
  // Positions along the hero, in units of its original scroll length. The Tengger photograph has .1 more than at first, so
  // the hero is 1.1 units long (solar-flight.css makes it taller by the same amount) and every chapter starts .1 later.
  const flightLength = 1.1;
  const stopsAt = [0, .56, .79, 1.04];
  const sectorStarts = [0, .45, .675, .895];
  const sceneText = {
    sq: ['Pamje ilustruese','Modulet e baterisë','Kupat e rotorit','Lidhja me bulona','Pamja e plotë','Harqet ndjekin formën e tunelit dhe mbështesin shkëmbin gjatë gërmimit.','Projekti në Porto'],
    en: ['Illustrative view','Battery modules','Runner buckets','Bolted splice','Full view','Curved steel ribs follow the tunnel profile and support the rock as excavation advances.','View the Porto project'],
    it: ['Scena illustrativa','Moduli batteria','Pale a cucchiaio','Giunto bullonato','Vista completa','Le centine seguono il profilo della galleria e sostengono la roccia durante lo scavo.','Progetto di Porto'],
    de: ['Illustration','Batteriemodule','Laufradbecher','Schraubverbindung','Gesamtansicht','Stahlbögen folgen dem Tunnelprofil und stützen das Gestein beim Vortrieb.','Projekt in Porto'],
    sr: ['Илустрација','Батеријски модули','Лопатице кола','Вијчани спој','Цео приказ','Челични лукови прате профил тунела и подупиру стену током ископавања.','Пројекат у Порту'],
    mk: ['Илустрација','Батериски модули','Лопатки на колото','Спој со завртки','Целосен приказ','Челичните лакови го следат профилот на тунелот и ја потпираат карпата при ископувањето.','Проектот во Порто']
  };
  // Work in the battery photograph's 1536 x 1024 coordinates. Only the strip
  // containing the array and the rack needs to be painted.
  function batteryFlow(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    ctx.translate(0,-200);
    ctx.lineCap = 'round';
    const lime = '#bdff64', mint = '#53ffa9';
    const rows = [747,678,609,541,472,404,335,267];
    function glow(x,y,w,h,color,a) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(w,h);
      const g = ctx.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,color);
      g.addColorStop(1,color+'00');
      ctx.globalAlpha = a;
      ctx.fillStyle = g;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    function stroke(path,color,width,a) {
      ctx.globalAlpha = a;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    // Sample the collector curves once. Pulses travel at constant speed even
    // around bends, with shorter, brighter strokes at the front.
    function wire(d) {
      const curve = document.createElementNS('http://www.w3.org/2000/svg','path');
      curve.setAttribute('d',d);
      const length = curve.getTotalLength();
      const points = Array.from({length:301},(_,i)=>curve.getPointAtLength(length*i/300));
      const line = new Path2D(d);
      return (phase,strength) => {
        stroke(line,'#063a28',7,.25*strength);
        stroke(line,mint,3,.86*strength);
        for(let i=0;i<3;i++) {
          const end = Math.round(((phase+i/3)%1)*360);
          const trail = new Path2D();
          const head=Math.min(300,end);
          for(let j=head;j>=Math.max(0,end-60);j--) {
            const p=points[j];
            if(j===head) trail.moveTo(p.x,p.y); else trail.lineTo(p.x,p.y);
            if(j===end-12) stroke(trail,'#ffffdd',5,strength);
            if(j===end-32) stroke(trail,lime,4,.85*strength);
          }
          stroke(trail,mint,12,.17*strength);
          stroke(trail,lime,2.6,.8*strength);
          if(end<=300) {
            const p=points[end];
            glow(p.x,p.y,22,22,lime,.7*strength);
            glow(p.x,p.y,8,8,'#ffffff',strength);
          }
        }
      };
    }
    const feed = wire('M210 496 L288 565 Q300 576 325 576 C465 576 530 501 690 572 S892 715 935 715');
    const strand = wire('M312 514 L366 562 Q382 575 395 572 C500 555 564 558 679 601 S842 705 935 715');
    const bus = wire('M935 754 L935 286');
    function paint(t) {
      ctx.clearRect(0,200,1230,620);
      const sun = .7+.25*Math.cos(t*4);
      const x = 300+37*Math.sin(t*1.5);
      glow(x,539,94,39,'#ffbb59',sun);
      glow(x,539,82,6,'#fff4b4',sun);
      glow(x,539,20,17,'#ffffff',1);
      strand((t/2.7+.12)%1,.72);
      feed((t/2.7)%1,1);
      bus((t/2.7+.07)%1,.9);
      glow(935,715,35,35,mint,sun);
      // Charge from the base of the rack upward, then hold the full bank.
      const cycle = t%5.4;
      rows.forEach((y,i)=>{
        const since = cycle-i*.42;
        const active = ramp(0,1.05,since)*(1-ramp(4.65,5.4,cycle));
        const level = 1+active*6;
        const light = .32+.68*active;
        glow(935,y+15,22,29,mint,.22+.6*Math.sin(active*Math.PI));
        glow(1112,y,33,16,lime,light);
        for(let j=0;j<4;j++) glow(1102+6.5*j,y,4.5,4.5,'#fbffdc',light);
        ctx.save();
        ctx.translate(1008,y+15);
        ctx.transform(1,.025-i*.014,0,1,0,0);
        glow(39,0,77,32,mint,.24*active);
        for(let j=0;j<7;j++){
          const fill = ramp(j,j+1,level);
          ctx.fillStyle = '#11241e';
          ctx.globalAlpha = .92;
          ctx.fillRect(j*12,-5,9,10);
          ctx.fillStyle = j===Math.floor(level)-1 ? '#dfff94' : mint;
          ctx.globalAlpha = fill;
          ctx.fillRect(j*12,-5,9,10);
          glow(j*12+4,0,13,13,lime,fill*.48);
        }
        ctx.restore();
      });
    }
    let frame=0, elapsed=1.1, last=0;
    function tick(now) {
      if(now-last>=30) {
        elapsed+=Math.min(now-last,80)/1000;
        last=now;
        paint(elapsed);
      }
      frame=requestAnimationFrame(tick);
    }
    paint(elapsed);
    return running=>{
      if(running && !frame) frame=requestAnimationFrame(tick);
      if(!running && frame) {cancelAnimationFrame(frame);frame=0;}
    };
  }
  function cabinetLights() {
    return '<div class="cabinet-lights" aria-hidden="true"><div class="cabinet-box"><canvas width="1230" height="620"></canvas></div></div>';
  }
  const sceneAlts = {
    sq:['Kabinet i hapur me module baterish pranë paneleve diellore.','Rotor Pelton me kupa të dyfishta metalike në sallën e turbinave.','Harqe çeliku të lidhura me bulona mbështesin hyrjen e tunelit.'],
    en:['An open cabinet reveals stacked battery modules beside a solar array.','A Pelton runner with polished split buckets stands in the turbine hall.','Bolted steel arches support a tunnel entrance in a rocky hillside.'],
    it:['Un armadio aperto mostra i moduli batteria accanto ai pannelli solari.','Girante Pelton con pale a doppio cucchiaio nella sala turbine.','Centine in acciaio imbullonate sostengono il portale della galleria.'],
    de:['Ein offener Schrank zeigt die Batteriemodule neben einer Solaranlage.','Peltonlaufrad mit glänzenden Doppelbechern in der Turbinenhalle.','Verschraubte Stahlbögen stützen ein Tunnelportal im Fels.'],
    sr:['Отворен орман са батеријским модулима поред соларних панела.','Пелтоново радно коло са двоструким лопатицама у машинској хали.','Челични лукови повезани вијцима подупиру улаз у тунел.'],
    mk:['Отворен орман со батериски модули покрај соларни панели.','Пелтоново работно коло со двојни лопатки во машинската сала.','Челични лакови поврзани со завртки го потпираат влезот во тунелот.']
  };
  function sectorScenes(d,c) {
    const asset = d.base + 'assets/';
    const t = sceneText[d.lang] || sceneText.en;
    const entries = [
      {key:'battery', title:c[2], body:c[3], detail:t[1], link:'#solar-batteries', action:c[4], source:d.batteryName+' · '+d.batteryCapacity, thumb:'catalog/solarkit/p-catl.webp'},
      {key:'hydro', title:c[5], body:c[6], detail:t[2], link:'#hydro-products', action:c[7], source:'Kochendörfer', thumb:'manufacturers/kochendoerfer/pelton-runners.webp'},
      {key:'steel', title:c[8], body:t[5], detail:t[3], link:'#project-'+d.steelId, action:t[6], source:'Atom Steel · '+d.steelPlace, thumb:'cases/flagship-steel-small.webp'}
    ];
    return entries.map(({key,title,body,detail,link,action,source,thumb},index)=>{
      const art = asset+'landscape/'+key+'-scene';
      const alt = (sceneAlts[d.lang] || sceneAlts.en)[index];
      return `<article class="energy-scene scene-${key}" inert aria-hidden="true">
        <figure class="scene-landscape">
          <div class="scene-camera"><div class="scene-film"><picture><img src="${art}.webp" srcset="${art}-small.webp 960w, ${art}.webp 1536w" sizes="(max-width: 950px) max(100vw, 105svh), 79vw" width="1536" height="1024" alt="${alt}" decoding="async" loading="eager" fetchpriority="low"></picture>${key==='battery'?cabinetLights():''}</div></div>
          <figcaption>${t[0]}</figcaption>
          <button type="button" class="scene-inspect" aria-pressed="false" data-wide="${t[4]}" data-detail="${detail}"><span>${detail}</span></button>
        </figure>
        <div class="energy-plate"><h2>${title}</h2><p>${body}</p>
          <a class="energy-link" href="${link}"><img width="48" height="48" loading="lazy" alt="" src="${asset}${thumb}"><span><strong>${action}</strong><small>${source}</small></span></a>
        </div>
      </article>`;
    }).join('');
  }
  // The mask follows the glass faces of the meadow array.
  function reflection() {
    return '<div class="flight-sun" aria-hidden="true"><i class="flight-sunlight"><b></b></i></div>';
  }
  function turbine(i) {
    const id = 'turbine-' + i;
    const blades = [0,120,240].map(a => '<g transform="rotate(' + a + ')"><path fill="url(#' + id + 'b)" d="M-2.5 1Q-5 -10 -4 -23L.4 -96Q1 -101 2 -96L3 -22Q4 -9 2 0Z"/><path fill="#748274" opacity=".4" d="M-2.5 -2L0 -90L-3 -14Z"/></g>').join('');
    // Tower and rotor are separate drawings: the rotor turns as a whole element, so the browser never repaints the blades.
    return '<div class="flight-turbine turbine-' + i + '"><svg class="turbine-tower" viewBox="0 0 210 280" focusable="false"><defs><linearGradient id="' + id + 't"><stop stop-color="#9ca39a"/><stop offset=".43" stop-color="#f9f9ee"/><stop offset=".68" stop-color="#e3e5d8"/><stop offset="1" stop-color="#a3ada4"/></linearGradient></defs><path fill="url(#' + id + 't)" d="M102.5 100h5l3.3 180h-11.3Z"/></svg>' +
      '<div class="flight-rotor"><svg viewBox="-105 -105 210 210" focusable="false"><defs><linearGradient id="' + id + 'b"><stop stop-color="#8a948a"/><stop offset=".4" stop-color="#c6ccbd"/><stop offset=".72" stop-color="#f3f3e8"/><stop offset="1" stop-color="#bec4b4"/></linearGradient></defs>' + blades + '<circle r="4.4" fill="#b5bcae"/><circle cx="-1" cy="-1" r="2.6" fill="#ebecdf"/></svg></div></div>';
  }
  function html(d) {
    const l = labels[d.lang] || labels.en;
    const c = chapters[d.lang] || chapters.en;
    const hydroLabel = { it: 'Idro', mk: 'Хидро', sr: 'Хидро' }[d.lang] || d.hydro;
    const thumbnails = ['solar-meadow-small', 'battery-scene-small', 'hydro-scene-small', 'steel-scene-small'];
    return `<section class="flight" id="hero"><div class="flight-pin">
      <div class="flight-view">
        <canvas class="sky-lines" width="2000" height="880" aria-hidden="true"></canvas>
        <div class="flight-turbines" aria-hidden="true">${[1,2,3,4].map(turbine).join('')}</div>
        <div class="flight-meadow"><img class="flight-field" width="2172" height="724" fetchpriority="high" alt="${l[7]}" src="${d.base}assets/landscape/solar-meadow.webp">${reflection()}</div>
        <div class="flight-intro">
          <a class="flight-sector" href="#solar">${d.solar}</a>
          <h1 id="page-title" tabindex="-1">${d.title}</h1><p>${d.lead}</p>
          <div class="flight-actions"><a href="#home-products">${d.products}</a><a href="#home-references">${d.references}</a></div>
        </div>
        <div class="flight-detail" inert aria-hidden="true"><h2>${l[3]}</h2><p>${l[4]}</p></div>
        <div class="flight-case" inert aria-hidden="true">
          <picture><source media="(max-width:700px)" srcset="${d.base}assets/cases/flagship-solar-small.webp"><img alt="${d.photoAlt}" width="2000" height="827" src="${d.base}assets/cases/flagship-solar.webp" decoding="async" loading="lazy"></picture>
          <div class="flight-case-copy"><span>Solis <b aria-hidden="true">·</b> ${d.place}</span><h2>${d.project}</h2><p>${d.capacity}</p><a href="#project-${d.id}">${d.open}</a></div>
        </div>
        ${sectorScenes(d,c)}
      </div>
      <div class="flight-bar"><div class="flight-stops" role="group" aria-label="${d.sectors}">${[c[0],c[1],hydroLabel,d.steel].map((s,i)=>`<button type="button" data-flight-stop="${i}" aria-pressed="${i===0}"><img src="${d.base}assets/landscape/${thumbnails[i]}.webp" alt="" decoding="async"><span>${s}</span></button>`).join('')}</div>
        <a class="flight-exit" href="#home-explore"><span>${c[9]}</span></a>
        <button class="flight-pause" type="button" aria-label="${l[5]}" title="${l[5]}" data-resume="${l[6]}" data-pause="${l[5]}" aria-pressed="false"><span>${l[5]}</span></button>
      </div></div></section>`;
  }
  function ramp(a,b,p) {
    const n = Math.max(0, Math.min(1,(p-a)/(b-a)));
    return n*n*(3-2*n);
  }
  let cleanup = () => {};
  function drawSky(canvas, sector) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(canvas.width / 2000, canvas.height / 880);
    const gradient = ctx.createLinearGradient(0,0,2000,0);
    const colors = {solar:'#b9fb70',hydro:'#51bcff',steel:'#e1e7ed'};
    const color = colors[sector];
    gradient.addColorStop(0,color || '#91fc96');
    gradient.addColorStop(.23,color || '#55df9d');
    gradient.addColorStop(.46,color ? color+'44' : '#50e9cd00');
    gradient.addColorStop(.58,color ? color+'00' : '#64c5ff00');
    gradient.addColorStop(.88,color || '#33c2ff');
    gradient.addColorStop(1,color || '#73d5ff');
    ctx.strokeStyle = gradient;
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.globalAlpha = .1 + .42 * Math.pow(Math.cos(i / 14), 4);
      ctx.lineWidth = i % 12 === 0 ? 1.9 : .9;
      if (sector === 'steel') {
        ctx.moveTo(-10, 220 + i * 17);
        ctx.lineTo(520 + i * 14, 840 - i * 7);
        ctx.lineTo(1160 + i * 12, 300 - i * 8);
        ctx.lineTo(2050, 520 + i * 7);
      } else {
        ctx.moveTo(-20, 160 + i * 9);
        ctx.bezierCurveTo(410, 620 - i * 10, 540, 490 + i * 9, 1000, 540);
        ctx.bezierCurveTo(1440, 600 - i * 6, 1550, 120 + i * 14, 2020, 66 + i * 9);
      }
      ctx.stroke();
    }
  }
  function mount(section) {
    drawSky(section.querySelector('.sky-lines'));
    const pin = section.querySelector('.flight-pin');
    const view = section.querySelector('.flight-view');
    const meadow = section.querySelector('.flight-meadow');
    const intro = section.querySelector('.flight-intro');
    const detail = section.querySelector('.flight-detail');
    const flightCase = section.querySelector('.flight-case');
    const caseImage = flightCase.querySelector('img');
    const caseCopy = flightCase.querySelector('.flight-case-copy');
    const scenes = Array.from(section.querySelectorAll('.energy-scene')).map(el => ({el, camera:el.querySelector('.scene-camera'), plate:el.querySelector('.energy-plate'), caption:el.querySelector('figcaption'), inspect:el.querySelector('.scene-inspect')}));
    for (const scene of scenes) {
      const image = scene.el.querySelector('.scene-camera img');
      if (image.decode) image.decode().catch(() => {});
    }
    const layers = [intro,detail,flightCase,...scenes.map(scene=>scene.el)];
    const stops = Array.from(section.querySelectorAll('[data-flight-stop]'));
    const pause = section.querySelector('.flight-pause');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let charge;
    // Where the browser can run animations straight from the scroll position (CSS scroll-driven animations, solar-flight.css),
    // every picture and text of the hero moves in the browser's own scrolling, in step with the finger, and this script only
    // keeps the page's pixel range and the buttons up to date. Elsewhere the script moves them on every frame; on phones the
    // photographs are then not zoomed while scrolling, and the meadow zoom is a paused animation that the scroll position moves.
    const touch = matchMedia('(hover: none) and (pointer: coarse)');
    const timeline = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()') && CSS.supports('animation-range: 1px 2px'));
    let frame = 0, selected = -1, paused = false, manualProgress = 0, progress = 0, geo = null;
    // Sizes are read once, and again only when something is resized, so scrolling never makes the browser re-measure the page.
    function measure() {
      const bounds = section.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const docTop = bounds.top + scrollY;
      geo = {top, docTop, docBottom: docTop + bounds.height, start: docTop - top, span: Math.max(1, bounds.height - pin.offsetHeight)};
      if (timeline) {
        put(section,'--flight-from',r1(geo.start)+'px');
        put(section,'--flight-to',r1(geo.start+geo.span)+'px');
      }
    }
    // Every value is written only when it changes; transforms and opacity go straight to the element that moves.
    let written = new WeakMap();
    function put(el, prop, value) {
      let seen = written.get(el);
      if (!seen) written.set(el, seen = {});
      if (seen[prop] === value) return;
      seen[prop] = value;
      if (prop.charCodeAt(0) === 45) el.style.setProperty(prop, value); else el.style[prop] = value;
    }
    const flags = {};
    function flag(name, on) {
      if (flags[name] === on) return;
      flags[name] = on;
      section.classList.toggle(name, on);
    }
    const r3 = n => Math.round(n * 1000) / 1000;
    const r1 = n => Math.round(n * 10) / 10;
    let swipeStart = null;
    function touchStart(e) {
      swipeStart = null;
      if(e.touches.length!==1 || e.target.closest('a,button') || !matchMedia('(pointer:coarse)').matches) return;
      const point=e.touches[0];
      if(point.clientX>22 && point.clientX<innerWidth-22) swipeStart=[point.clientX,point.clientY];
    }
    function touchEnd(e) {
      if(!swipeStart) return;
      const point=e.changedTouches[0], dx=point.clientX-swipeStart[0], dy=point.clientY-swipeStart[1];
      swipeStart=null;
      if(e.touches.length || Math.abs(dx)<55 || Math.abs(dx)<Math.abs(dy)*1.7) return;
      const current=stops.findIndex(stop=>stop.getAttribute('aria-pressed')==='true');
      const next=current+(dx<0?1:-1);
      if(next>=0 && next<stops.length) seek(stopsAt[next]/flightLength);
    }
    function cancelSwipe(){swipeStart=null;}
    function staticMode() { return motion.matches || paused; }
    let flightMotion = null, flightAt = -1, phoneOn = null, mode = '';
    // Everything the script writes while it moves the hero itself, cleared whenever the way of moving changes.
    const moved = [[meadow,'transform'],[intro,'opacity','--intro-y'],[detail,'opacity'],[flightCase,'opacity'],
      [caseImage,'transform'],[caseCopy,'transform','opacity'],
      ...scenes.flatMap(scene => [[scene.el,'visibility','opacity'],[scene.plate,'--scene-shift','opacity'],[scene.caption,'opacity'],[scene.inspect,'opacity'],[scene.camera,'transform']])];
    function setMode(next) {
      if (next === mode) return;
      mode = next;
      flag('flight-timeline', next === 'timeline');
      if (flightMotion) { flightMotion.forEach(a => a.cancel()); flightMotion = null; }
      for (const [el,...props] of moved) props.forEach(prop => el.style.removeProperty(prop));
      written = new WeakMap();
      if (geo) measure();
      flightAt = -1;
      phoneOn = next === 'phone';
      if (phoneOn && typeof meadow.animate === 'function') {
        flightMotion = [
          meadow.animate([{transform:'translateX(-50%) scale(1) translateX(0%)'},{transform:'translateX(-50%) scale(1.72) translateX(0%)'}],{duration:1000,fill:'both'}),
        ];
        flightMotion.forEach(a => a.pause());
      }
    }
    function update() {
      frame = 0;
      if (!geo) measure();
      const y = scrollY;
      const p = staticMode() ? manualProgress : Math.max(0,Math.min(1,(y-geo.start)/geo.span));
      progress = p;
      const at = p * flightLength;
      const solar = Math.min(1,at/.31);
      setMode(timeline && !staticMode() ? 'timeline' : touch.matches && !motion.matches ? 'phone' : 'script');
      if (mode === 'timeline') closeDetails(at); else scrub(at, solar);
      let chapter = 0;
      for (let i=1;i<sectorStarts.length;i++) if (at>=sectorStarts[i]) chapter=i;
      const active = chapter ? chapter+2 : solar < .22 ? 0 : solar < .71 ? 1 : 2;
      if (selected !== active) {
        selected = active;
        layers.forEach((el,i)=>{el.inert=i!==active;el.setAttribute('aria-hidden',String(i!==active));});
        stops.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===chapter)));
      }
      const away = geo.docBottom - y <= geo.top || geo.docTop - y >= innerHeight;
      if(chapter===1 && !charge) charge=batteryFlow(section.querySelector('.cabinet-box canvas'));
      if(charge) charge(chapter===1 && !away && !staticMode());
      flag('flight-away', chapter>0 || away);
      flag('flight-past-solar', at >= sectorStarts[1] + .04);
    }
    // p here is the position along the hero in units (0 to flightLength), like sectorStarts.
    function scrub(p, solar) {
      const flight = ramp(0,.78,solar);
      if (flightMotion) {
        const at = Math.round(flight*10000)/10;
        if (at !== flightAt) { flightAt = at; flightMotion.forEach(a => { a.currentTime = at; }); }
      } else {
        put(meadow,'transform','translateX(-50%) scale('+r3(1+.72*flight)+') translateX(0%)');
      }
      put(intro,'opacity',String(r3(1-ramp(.01,.21,solar))));
      put(intro,'--intro-y',r1(-55*ramp(0,.25,solar))+'px');
      // The Tengger photograph arrives like the chapter pictures: it dissolves in, the words swap halves, and it slowly zooms in.
      const caseAt = .22, caseIn = ramp(caseAt-.04,caseAt+.04,p), caseWords = ramp(caseAt,caseAt+.04,p);
      put(detail,'opacity',String(r3(ramp(.19,.34,solar)*(1-ramp(caseAt-.04,caseAt,p)))));
      put(flightCase,'opacity',caseIn > 0 ? String(r3(caseIn)) : !staticMode() && p > caseAt-.14 ? '0.002' : '0');
      if (!phoneOn) put(caseImage,'transform','scale('+r3(1+.13*ramp(caseAt-.04,sectorStarts[1]+.025,p))+')');
      put(caseCopy,'transform','translateY('+r1(18*(1-caseWords))+'px)');
      // While one picture dissolves into the next, the old words leave in the first half and the new ones arrive in the second, so two texts never overlap.
      put(caseCopy,'opacity',String(r3(caseWords*(1-ramp(sectorStarts[1]-.04,sectorStarts[1],p)))));
      scenes.forEach((scene,i)=>{
        const start = sectorStarts[i+1], end = sectorStarts[i+2] || flightLength;
        const reveal = ramp(start-.04,start+.04,p);
        const travel = ramp(start-.04,end+.025,p);
        const shown = reveal > 0 && p <= end+.041;
        // The next chapter is drawn a little before it fades in, nearly transparent, so its photograph is ready in time.
        const warm = !shown && !staticMode() && p > start-.14 && p <= start-.04;
        put(scene.el,'visibility',shown || warm ? 'visible' : 'hidden');
        put(scene.el,'opacity',shown ? String(r3(reveal)) : warm ? '0.002' : '0');
        const next = sectorStarts[i+2];
        const words = String(r3(ramp(start,start+.04,p)*(next ? 1-ramp(next-.04,next,p) : 1)));
        put(scene.plate,'--scene-shift',r1(18*(1-ramp(start,start+.04,p)))+'px');
        put(scene.plate,'opacity',words);
        put(scene.caption,'opacity',words);
        put(scene.inspect,'opacity',words);
        if (!phoneOn) put(scene.camera,'transform','scale('+r3(1+.13*travel)+')');
        if (reveal === 0 || p > end+.041) setDetail(scene.el,false);
      });
    }
    // A close-up left open is closed once its chapter is scrolled away (scrub does the same while the script moves the hero).
    function closeDetails(p) {
      scenes.forEach((scene,i)=>{
        const start = sectorStarts[i+1], end = sectorStarts[i+2] || flightLength;
        if (p <= start-.04 || p > end+.041) setDetail(scene.el,false);
      });
    }
    function queue() { if (!frame) frame = requestAnimationFrame(update); }
    function remeasure() { measure(); queue(); }
    function setDetail(scene,open) {
      if (scene.classList.contains('is-detail') === open) return;
      scene.classList.toggle('is-detail',open);
      const button=scene.querySelector('.scene-inspect');
      button.setAttribute('aria-pressed',String(open));
      button.querySelector('span').textContent=open?button.dataset.wide:button.dataset.detail;
    }
    function keydown(e) {
      if (e.key !== 'Escape') return;
      const scene=e.target.closest('.energy-scene.is-detail');
      if (scene) {setDetail(scene,false);scene.querySelector('.scene-inspect').focus({preventScroll:true});}
    }
    // A chapter button or a swipe jumps straight to the chapter.
    function seek(position) {
      manualProgress = position;
      if (!staticMode()) {
        measure();
        window.scrollTo({top:Math.round(geo.start + geo.span * position), behavior:'instant'});
      }
      update();
    }
    function applyMode() {
      section.classList.toggle('flight-static',staticMode());
      pause.hidden = motion.matches;
      pause.setAttribute('aria-pressed',String(paused));
      pause.title = pause.getAttribute('aria-label') || '';
      measure();
      update();
    }
    function click(e) {
      const detail=e.target.closest('.scene-inspect');
      if(detail) return setDetail(detail.closest('.energy-scene'),detail.getAttribute('aria-pressed')!=='true');
      const stop = e.target.closest('[data-flight-stop]');
      if (stop) return seek(stopsAt[Number(stop.dataset.flightStop)]/flightLength);
      if (!e.target.closest('.flight-pause')) return;
      const position = progress;
      paused = !paused;
      manualProgress = position;
      pause.setAttribute('aria-label',paused?pause.dataset.resume:pause.dataset.pause);
      pause.firstElementChild.textContent = paused?pause.dataset.resume:pause.dataset.pause;
      applyMode();
      seek(position);
      if(paused) section.scrollIntoView({block:'start',behavior:'instant'});
    }
    const resized = typeof ResizeObserver === 'function' ? new ResizeObserver(remeasure) : null;
    if (resized) resized.observe(section);
    section.addEventListener('click',click);
    view.addEventListener('touchstart',touchStart,{passive:true});
    view.addEventListener('touchend',touchEnd,{passive:true});
    view.addEventListener('touchcancel',cancelSwipe);
    section.addEventListener('keydown',keydown);
    addEventListener('scroll',queue,{passive:true});
    addEventListener('resize',remeasure);
    addEventListener('load',remeasure);
    motion.addEventListener('change',applyMode);
    touch.addEventListener('change',applyMode);
    applyMode();
    cleanup = () => {
      if(charge) charge(false);
      cancelAnimationFrame(frame);
      if (resized) resized.disconnect();
      removeEventListener('scroll',queue);removeEventListener('resize',remeasure);removeEventListener('load',remeasure);
      motion.removeEventListener('change',applyMode);
      touch.removeEventListener('change',applyMode);
      if (flightMotion) flightMotion.forEach(a => a.cancel());
      section.removeEventListener('click',click);
      view.removeEventListener('touchstart',touchStart);
      view.removeEventListener('touchend',touchEnd);
      view.removeEventListener('touchcancel',cancelSwipe);
      section.removeEventListener('keydown',keydown);
    };
  }
  window.EnextekFlight = {html,mount,drawSky,motionLabels(lang){return (labels[lang] || labels.en).slice(5,7);},unmount(){cleanup();cleanup=()=>{};}};
})();
