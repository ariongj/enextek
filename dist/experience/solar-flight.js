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
    mk: ['Панели','Батерии','Складирање енергија','Батериите го складираат вишокот сончева енергија за периоди кога производството се намалува.','Погледнете ги батериите','Пелтонова турбина','Воден млаз удира во лопатките на работното коло. Вратилото се врти и го придвижува генераторот.','Погледнете ги турбините','Челични тунелски лакови','Продолжете кон страницата']
  };
  const stopsAt = [0, .46, .69, .94];
  const sectorStarts = [0, .35, .575, .795];
  const sceneText = {
    sq: ['Pamje ilustruese','Modulet e baterisë','Kupat e rotorit','Lidhja me bulona','Pamja e plotë','Harqet ndjekin formën e tunelit dhe mbështesin shkëmbin gjatë gërmimit.','Projekti në Porto'],
    en: ['Illustrative view','Battery modules','Runner buckets','Bolted splice','Full view','Curved steel ribs follow the tunnel profile and support the rock as excavation advances.','View the Porto project'],
    it: ['Scena illustrativa','Moduli batteria','Pale a cucchiaio','Giunto bullonato','Vista completa','Le centine seguono il profilo della galleria e sostengono la roccia durante lo scavo.','Progetto di Porto'],
    de: ['Illustration','Batteriemodule','Laufradbecher','Schraubverbindung','Gesamtansicht','Stahlbögen folgen dem Tunnelprofil und stützen das Gestein beim Vortrieb.','Projekt in Porto'],
    sr: ['Илустрација','Батеријски модули','Лопатице кола','Вијчани спој','Цео приказ','Челични лукови прате профил тунела и подупиру стену током ископавања.','Пројекат у Порту'],
    mk: ['Илустрација','Батериски модули','Лопатки на колото','Спој со завртки','Целосен приказ','Челичните лакови го следат профилот на тунелот и ја потпираат карпата при ископувањето.','Проектот во Порто']
  };
  function cabinetLights() {
    const lights = [267,335,404,472,541,609,678,747];
    return `<svg class="cabinet-lights" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g>${lights.map((y,i)=>`<ellipse cx="1113" cy="${y}" rx="13" ry="3" style="--delay:${i*-.51}s"/>`).join('')}</g></svg>`;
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
  // Coordinates follow the glass faces in the meadow artwork at half resolution.
  function reflection() {
    return `<svg class="flight-sun" viewBox="0 0 1086 362" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="flight-glass"><path d="M90 185L657 218 824 266 263 301Z M716 232L753 229 957 235 986 248 797 255Z"/></clipPath>
        <radialGradient id="flight-glow"><stop stop-color="#fffce2" stop-opacity=".83"/><stop offset=".14" stop-color="#ffefc2" stop-opacity=".64"/><stop offset=".42" stop-color="#ffeaca" stop-opacity=".31"/><stop offset="1" stop-color="#d4e7ff" stop-opacity="0"/></radialGradient>
        <radialGradient id="flight-flare"><stop stop-color="#fff" stop-opacity=".96"/><stop offset=".19" stop-color="#fff9d8" stop-opacity=".86"/><stop offset="1" stop-color="#fff4cc" stop-opacity="0"/></radialGradient>
      </defs>
      <g clip-path="url(#flight-glass)"><g class="flight-sunlight">
        <ellipse cx="0" cy="0" rx="140" ry="30" fill="url(#flight-glow)" transform="rotate(-7)"/>
        <ellipse cx="0" cy="0" rx="42" ry="4" fill="url(#flight-flare)" transform="rotate(-7)"/>
        <ellipse cx="0" cy="0" rx="6" ry="7" fill="url(#flight-flare)"/>
      </g></g></svg>`;
  }
  function turbine(i) {
    const id = 'turbine-' + i;
    const blades = [0,120,240].map(a => '<g transform="rotate(' + a + ')"><path fill="url(#' + id + 'b)" d="M-2.5 1Q-5 -10 -4 -23L.4 -96Q1 -101 2 -96L3 -22Q4 -9 2 0Z"/><path fill="#748274" opacity=".4" d="M-2.5 -2L0 -90L-3 -14Z"/></g>').join('');
    return '<svg aria-hidden="true" class="flight-turbine turbine-' + i + '" viewBox="0 0 210 280"><defs><linearGradient id="' + id + 't"><stop stop-color="#9ca39a"/><stop offset=".43" stop-color="#f9f9ee"/><stop offset=".68" stop-color="#e3e5d8"/><stop offset="1" stop-color="#a3ada4"/></linearGradient><linearGradient id="' + id + 'b"><stop stop-color="#8a948a"/><stop offset=".4" stop-color="#c6ccbd"/><stop offset=".72" stop-color="#f3f3e8"/><stop offset="1" stop-color="#bec4b4"/></linearGradient></defs><path fill="url(#' + id + 't)" d="M102.5 100h5l3.3 180h-11.3Z"/><g transform="translate(105 101)"><g class="flight-rotor">' + blades + '<circle r="4.4" fill="#b5bcae"/><circle cx="-1" cy="-1" r="2.6" fill="#ebecdf"/></g></g></svg>';
  }
  function html(d) {
    const l = labels[d.lang] || labels.en;
    const c = chapters[d.lang] || chapters.en;
    return `<section class="flight" id="hero"><div class="flight-pin">
      <div class="flight-view">
        <div class="flight-turbines" aria-hidden="true">${[1,2,3,4].map(turbine).join('')}</div>
        <div class="flight-meadow"><img class="flight-field" width="2172" height="724" fetchpriority="high" alt="${l[7]}" src="${d.base}assets/landscape/solar-meadow.webp" srcset="${d.base}assets/landscape/solar-meadow-small.webp 1101w, ${d.base}assets/landscape/solar-meadow.webp 2172w" sizes="(max-width:700px) 190vw, 100vw">${reflection()}</div>
        <div class="flight-intro">
          <a class="flight-sector" href="#solar">${d.solar}</a>
          <h1 id="page-title" tabindex="-1">${d.title}</h1><p>${d.lead}</p>
          <div class="flight-actions"><a href="#home-products">${d.products}</a><a href="#home-references">${d.references}</a></div>
        </div>
        <div class="flight-detail" inert aria-hidden="true"><h2>${l[3]}</h2><p>${l[4]}</p></div>
        <div class="flight-case" inert aria-hidden="true">
          <picture><source media="(max-width:700px)" srcset="${d.base}assets/cases/flagship-solar-small.webp"><img alt="${d.photoAlt}" width="2000" height="827" src="${d.base}assets/cases/flagship-solar.webp" loading="lazy"></picture>
          <div class="flight-case-copy"><span>Solis <b aria-hidden="true">·</b> ${d.place}</span><h2>${d.project}</h2><p>${d.capacity}</p><a href="#project-${d.id}">${d.open}</a></div>
        </div>
        ${sectorScenes(d,c)}
      </div>
      <div class="flight-bar"><div class="flight-stops" role="group" aria-label="${d.sectors}">${[c[0],c[1],d.hydro,d.steel].map((s,i)=>`<button type="button" data-flight-stop="${i}" aria-pressed="${i===0}"><i></i>${s}</button>`).join('')}</div>
        <a class="flight-exit" href="#home-explore"><span>${c[9]}</span></a>
        <button class="flight-pause" type="button" aria-label="${l[5]}" title="${l[5]}" data-resume="${l[6]}" data-pause="${l[5]}" aria-pressed="false"><span>${l[5]}</span></button>
      </div></div></section>`;
  }
  function ramp(a,b,p) {
    const n = Math.max(0, Math.min(1,(p-a)/(b-a)));
    return n*n*(3-2*n);
  }
  let cleanup = () => {};
  function mount(section) {
    const pin = section.querySelector('.flight-pin');
    const scenes = Array.from(section.querySelectorAll('.energy-scene'));
    for (const scene of scenes) {
      const image = scene.querySelector('.scene-camera img');
      if (image.decode) image.decode().catch(() => {});
    }
    const layers = [section.querySelector('.flight-intro'),section.querySelector('.flight-detail'),section.querySelector('.flight-case'),...scenes];
    const stops = Array.from(section.querySelectorAll('[data-flight-stop]'));
    const pause = section.querySelector('.flight-pause');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const view = section.querySelector('.flight-view');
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
      if(next>=0 && next<stops.length) seek(stopsAt[next]);
    }
    function cancelSwipe(){swipeStart=null;}
    let frame = 0, selected = -1, paused = false, manualProgress = 0, progress = 0;
    function staticMode() { return motion.matches || paused; }
    function update() {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const span = Math.max(1, bounds.height - pin.offsetHeight);
      const p = staticMode() ? manualProgress : Math.max(0,Math.min(1,(top-bounds.top)/span));
      progress = p;
      const solar = Math.min(1,p/.31);
      const set = (name,v)=>pin.style.setProperty('--'+name,v);
      const flight = ramp(0,.78,solar);
      set('flight-scale',1+1.42*flight);
      set('flight-pan',(-5*flight)+'%');
      set('turbine-scale',1+.32*flight);
      set('intro-alpha',1-ramp(.01,.21,solar));
      set('intro-y',(-55*ramp(0,.25,solar))+'px');
      set('detail-alpha',ramp(.19,.34,solar)*(1-ramp(.55,.70,solar)));
      set('case-alpha',ramp(.59,.84,solar));
      set('case-scale',1.085-.085*ramp(.59,1,solar));
      scenes.forEach((scene,i)=>{
        const start = sectorStarts[i+1], end = sectorStarts[i+2] || 1;
        const reveal = ramp(start-.04,start+.04,p);
        const travel = ramp(start-.04,end+.025,p);
        scene.style.opacity = reveal;
        scene.style.visibility = reveal > 0 && p <= end+.041 ? 'visible' : 'hidden';
        scene.style.setProperty('--scene-shift',(18*(1-reveal))+'px');
        scene.style.setProperty('--scene-zoom',1+.13*travel);
        if (reveal === 0 || p > end+.041) setDetail(scene,false);
      });
      let chapter = 0;
      for (let i=1;i<sectorStarts.length;i++) if (p>=sectorStarts[i]) chapter=i;
      const active = chapter ? chapter+2 : solar < .22 ? 0 : solar < .71 ? 1 : 2;
      if (selected !== active) {
        selected = active;
        layers.forEach((el,i)=>{el.inert=i!==active;el.setAttribute('aria-hidden',String(i!==active));});
        stops.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===chapter)));
      }
      section.classList.toggle('flight-away', chapter>0 || bounds.bottom <= top || bounds.top >= innerHeight);
      section.classList.toggle('flight-past-solar', p >= sectorStarts[1] + .04);
    }
    function queue() { if (!frame) frame = requestAnimationFrame(update); }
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
    function seek(position) {
      manualProgress = position;
      if (!staticMode()) {
        const y = section.offsetHeight - pin.offsetHeight;
        const top = parseFloat(getComputedStyle(pin).top) || 0;
        window.scrollTo({top:scrollY + section.getBoundingClientRect().top-top+y*position, behavior:'instant'});
      }
      update();
    }
    function applyMode() {
      section.classList.toggle('flight-static',staticMode());
      pause.hidden = motion.matches;
      pause.setAttribute('aria-pressed',String(paused));
      pause.title = pause.getAttribute('aria-label') || '';
      update();
    }
    function click(e) {
      const detail=e.target.closest('.scene-inspect');
      if(detail) return setDetail(detail.closest('.energy-scene'),detail.getAttribute('aria-pressed')!=='true');
      const stop = e.target.closest('[data-flight-stop]');
      if (stop) return seek(stopsAt[Number(stop.dataset.flightStop)]);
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
    section.addEventListener('click',click);
    view.addEventListener('touchstart',touchStart,{passive:true});
    view.addEventListener('touchend',touchEnd,{passive:true});
    view.addEventListener('touchcancel',cancelSwipe);
    section.addEventListener('keydown',keydown);
    addEventListener('scroll',queue,{passive:true});
    addEventListener('resize',queue);
    motion.addEventListener('change',applyMode);
    applyMode();
    cleanup = () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll',queue);removeEventListener('resize',queue);
      motion.removeEventListener('change',applyMode);
      section.removeEventListener('click',click);
      view.removeEventListener('touchstart',touchStart);
      view.removeEventListener('touchend',touchEnd);
      view.removeEventListener('touchcancel',cancelSwipe);
      section.removeEventListener('keydown',keydown);
    };
  }
  window.EnextekFlight = {html,mount,unmount(){cleanup();cleanup=()=>{};}};
})();
