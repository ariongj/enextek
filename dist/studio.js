'use strict';
(function () {
  const pair = (sq, en) => [sq, en];
  // Editorial copy accompanies authentic media. The assembly studies below are illustrative.
  const FEATURES = {
    solar: {
      maker: 'Neopet',
      route: '#partner-neopet-products',
      still: 'motion/poster.webp',
      story: pair(
        'Në repartin e Neopet, pajisjet e transformimit montohen brenda një njësie që mund të transportohet si e tërë.',
        'Inside Neopet’s production yard, transformer equipment is assembled into a unit that can travel as a single module.',
      ),
      label: pair('Nënstacione modulare', 'Modular substations'),
      cta: pair('Eksploro pajisjet e Neopet', 'Explore Neopet equipment'),
      credit: pair('Film nga Neopet', 'Film by Neopet'),
    },
    hydro: {
      maker: 'Kochendörfer',
      route: '#project-kochendoerfer-gries',
      still: 'cases/hydro.webp',
      story: pair(
        'Në Gries, dy turbina vertikale Kaplan shfrytëzojnë një rënie prej 8,9 metrash në lumin Salzach. Kochendörfer furnizoi makineritë.',
        'At Gries, two vertical Kaplan turbines harness an 8.9-metre drop on the Salzach. Kochendörfer supplied the machinery.',
      ),
      label: pair('Hidrocentrali Gries', 'Gries hydropower plant'),
      cta: pair('Shiko projektin Gries', 'Explore the Gries project'),
      credit: '© Marco Riebler / Salzburg AG',
    },
    steel: {
      maker: 'Atom Steel',
      route: '#project-atomsteel-porto',
      still: 'cases/flagship-steel.webp',
      story: pair(
        'Atom Steel furnizoi harqet e çelikut për mbështetjen e tunelit në Galiza, pjesë e Linjës Rozë me katër stacione të metrosë së Portos.',
        'Atom Steel supplied steel arches for tunnel support at Galiza, part of Porto Metro’s four-station Pink Line.',
      ),
      label: pair('Metroja e Portos · Tuneli Galiza', 'Porto Metro · Galiza tunnel'),
      cta: pair('Shiko projektin në Porto', 'Explore the Porto project'),
      credit: 'Atom Steel',
    },
  };

  const STUDIES = {
    solar: {
      title: pair('Montimi i një moduli', 'Anatomy of a solar mount'),
      model: pair('Montim fotovoltaik me balast', 'Ballasted PV mount'),
      parts: [
        [
          pair('Moduli fotovoltaik', 'Photovoltaic module'),
          pair(
            'Qelizat e modulit shndërrojnë dritën në energji elektrike. Korniza e aluminit i jep panelit ngurtësi dhe një sipërfaqe për fiksim.',
            'The cells convert light to electricity. An aluminium frame stiffens the panel and provides a surface for its clamps.',
          ),
          'solarkit',
        ],
        [
          pair('Profilet e montimit', 'Mounting rails'),
          pair(
            'Profilet mbajnë modulin në këndin e zgjedhur dhe e kalojnë ngarkesën nga korniza te baza.',
            'Rails support the module at its installed angle and transfer load from the frame to the base.',
          ),
          'oneness',
        ],
        [
          pair('Balasti i betonit', 'Concrete ballast'),
          pair(
            'Pesha e bllokut i jep stabilitet sistemit mbi çati. Masa dhe vendosja përcaktohen për secilin instalim.',
            'The block’s weight stabilises the roof-mounted assembly. Ballast mass and placement are determined for each installation.',
          ),
          'oneness',
        ],
      ],
    },
    hydro: {
      title: pair('Brenda një rotori Pelton', 'Inside a Pelton runner'),
      model: pair('Rotor turbine Pelton', 'Pelton turbine runner'),
      parts: [
        [
          pair('Lopatat e dyfishta', 'Split buckets'),
          pair(
            'Ndarësi qendror e ndan rrymën e ujit në dy pjesë. Forma e lakuar ia ndryshon drejtimin ujit dhe vë në lëvizje rotorin.',
            'The central splitter divides the water jet. Each curved bucket turns the flow and drives the runner.',
          ),
          'koch-tr',
        ],
        [
          pair('Trupi i rotorit', 'Runner hub'),
          pair(
            'Trupi rrethor lidh lopatat me boshtin dhe përcjell momentin rrotullues nga uji drejt transmetimit.',
            'The circular hub joins the buckets to the shaft, transferring torque from the water to the drivetrain.',
          ),
          'koch-de',
        ],
        [
          pair('Boshti', 'Shaft'),
          pair(
            'Boshti përcjell rrotullimin e turbinës drejt gjeneratorit. Në impiantet Pelton boshti mund të jetë horizontal ose vertikal.',
            'The shaft carries rotation toward the generator. Pelton machines can use either a horizontal or vertical shaft.',
          ),
          'koch-de',
        ],
      ],
    },
    steel: {
      title: pair('Si ndërtohet një shtyllë', 'Anatomy of a lighting column'),
      model: pair('Shtyllë ndriçimi prej çeliku', 'Steel lighting column'),
      parts: [
        [
          pair('Pllaka e bazamentit', 'Base plate'),
          pair(
            'Pllaka e salduar shpërndan ngarkesën në themel. Bulonat e ankorimit e lidhin çelikun me betonin.',
            'The welded plate distributes the load to the foundation. Anchor bolts connect the steelwork to the concrete.',
          ),
          'atompoles',
        ],
        [
          pair('Trupi poligonal', 'Polygonal shaft'),
          pair(
            'Fleta e çelikut paloset për të formuar një profil të ngurtë që ngushtohet drejt majës.',
            'Folded sheet steel forms a stiff section that tapers towards the top.',
          ),
          'atompoles',
        ],
        [
          pair('Krahu i ndriçuesit', 'Luminaire arm'),
          pair(
            'Krahu vendos ndriçuesin mbi zonën që duhet ndriçuar. Lidhja me trupin përcakton pozicionin e tij.',
            'The arm positions the light over its intended area. Its connection to the shaft sets the mounting position.',
          ),
          'atompoles',
        ],
      ],
    },
  };

  const SECTORS = {
    solar: { name: pair('Energji diellore', 'Solar energy'), short: pair('Diell', 'Solar') },
    hydro: { name: pair('Hidroenergji', 'Hydropower'), short: pair('Ujë', 'Hydro') },
    steel: {
      name: pair('Konstruksione çeliku', 'Steel infrastructure'),
      short: pair('Çelik', 'Steel'),
    },
  };
  const PARTNERS = {
    'koch-de': { name: 'Kochendörfer' },
    'koch-tr': { name: 'Kochendörfer Hydro' },
    solarkit: { name: 'Solar Kit' },
    oneness: { name: 'Oneness' },
    atompoles: { name: 'Atom Poles' },
  };
  function createStudio(lang, base, initialSector = 'solar') {
    let scene = 'solar',
      playbackTimer;
    const reducedMotion =
      typeof window !== 'undefined'
        ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
        : null;
    let playing = !reducedMotion?.matches;
    function showScene(key, manual=false) {
      scene = key;
      document
        .querySelectorAll('[data-image]')
        .forEach((el) => el.classList.toggle('on', el.dataset.image === key));
      document
        .querySelectorAll('.field-hero [data-scene]')
        .forEach((el) => el.setAttribute('aria-pressed', el.dataset.scene === key));
      const copy=document.querySelector('#scene-text');
      copy.setAttribute('aria-live',manual?'polite':'off');
      copy.innerHTML = heroCopy();
      document.querySelector('#field-credit').textContent = local(FEATURES[key].credit);
      updatePlayback();
    }
    let reelObserver;
    let heroVisible = true;
    function updatePlayback() {
      clearTimeout(playbackTimer);
      const control = document.querySelector('#playback');
      if (!control) return;
      control.innerHTML = playing
        ? '<i class="pause-bars" aria-hidden="true"></i>'
        : '<i class="play-mark" aria-hidden="true"></i>';
      control.setAttribute(
        'aria-label',
        playing
          ? t('Ndalo prezantimin', 'Pause presentation')
          : t('Luaj prezantimin', 'Play presentation'),
      );
      control.title = control.getAttribute('aria-label');
      const film = document.getElementById('yard-film');
      film.classList.toggle('on', scene === 'solar' && playing);
      if (
        scene === 'solar' &&
        playing &&
        !document.hidden &&
        heroVisible &&
        !document.querySelector('#assembly-film[open]')
      ) {
        film.muted = true;
        const playback = film.play();
        playback?.catch(() => film.classList.remove('on'));
      } else {
        film.pause();
      }
      if (
        !playing ||
        document.hidden ||
        !heroVisible ||
        document.querySelector('#assembly-film[open]')
      )
        return;
      playbackTimer = setTimeout(() => {
        const hero = document.querySelector('.field-hero');
        if (!hero) return;
        if (hero.matches(':has(:focus-visible)') || (matchMedia('(hover:hover)').matches && hero.querySelector('.scene-tray').matches(':hover'))) {
          updatePlayback();
          return;
        }
        const sectors = Object.keys(FEATURES);
        showScene(sectors[(sectors.indexOf(scene) + 1) % sectors.length]);
      }, 12500);
    }
    function watchReel() {
      reelObserver?.disconnect();
      const hero = document.querySelector('.field-hero');
      heroVisible = true;
      if (hero && 'IntersectionObserver' in window) {
        reelObserver = new IntersectionObserver(([entry]) => {
          heroVisible = entry.isIntersecting;
          updatePlayback();
        });
        reelObserver.observe(hero);
      }
      updatePlayback();
    }
    function t(sq, en) {
      if (lang === 'sq') return sq;
      const i18n = typeof window === 'undefined' ? require('./experience/languages.js') : window.ENX_I18N;
      return i18n.translate(lang, en);
    }
    function local(value) {
      return Array.isArray(value) ? t(...value) : value;
    }
    function asset(path) {
      return base + 'assets/' + path;
    }
    function img(path, alt = '', extra = '') {
      return '<img src="' + asset(path) + '" alt="' + alt + '" ' + extra + '>';
    }
    function link(url, text, cls = '') {
      const [group, id] = url.split('/');
      const parent = {'koch-tr':'kochendoerfer','koch-de':'kochendoerfer',atompoles:'atomsteel'};
      const hash=group==='sector'?'#'+id:group==='partner'?'#partner-'+(parent[id]||id):url;
      return '<a class="' + cls + '" href="index.html' + hash + '">' + text + '</a>';
    }
    const keys = Object.keys(FEATURES);
    let studySector = initialSector;
    let studyPart = 0;
    let exploded = true;
    let assembly = null;

    function heroCopy() {
      const f = FEATURES[scene];
      return `<div class="eyeline"><span class="line"></span>${f.maker} <span class="divider">/</span> ${local(SECTORS[scene].name)}</div>
    <h1>${local(f.label)}</h1>
    <p>${local(f.story)}</p>
    ${link(f.route, local(f.cta), 'action-solid')}<a class="hero-atlas" href="installation-${scene}.html">${t('Eksploro instalimin','Explore the installation')}</a>`;
    }
    function hero() {
      const gallery = keys
        .map((key) =>
          img(
            FEATURES[key].still,
            '',
            'class="hero-shot ' +
              (key === scene ? 'on' : '') +
              '" data-image="' +
              key +
              '" ' +
              (key === scene ? 'fetchpriority="high"' : ''),
          ),
        )
        .join('');
      const selector = keys
        .map((key) => {
          const f = FEATURES[key];
          return `<button data-scene="${key}" aria-pressed="${key === scene}" aria-label="${local(f.label)} · ${f.maker}">
      ${img(f.still)}<span><small>${local(SECTORS[key].short)} / ${f.maker}</small><strong>${local(f.label)}</strong></span>
    </button>`;
        })
        .join('');
      return `<section class="field-hero" aria-label="${t('Nga partnerët e Enextek', 'From Enextek’s partners')}">
    <div class="field-media" aria-hidden="true">${gallery}<video id="yard-film" muted playsinline loop preload="none" poster="${asset(FEATURES.solar.still)}" src="${asset('motion/feature.mp4')}"></video></div>
    <div class="field-content wrap"><div id="scene-text" aria-live="off">${heroCopy()}</div></div>
    <div class="wrap field-controls"><div class="scene-tray" role="group" aria-label="${t('Zgjidh historinë', 'Select a story')}">${selector}</div>
    <div class="film-controls"><button id="playback" type="button"></button><span id="field-credit">${local(FEATURES[scene].credit)}</span></div></div>
  </section>`;
    }
    function indexStudies() {
      return `<section id="sectors-block" class="wrap section study-index"><div class="section-head">
    <div><h2>${t('Studio e pajisjeve','Equipment studio')}</h2></div>
    <p>${t('Zgjidhni një montim për ta rrotulluar, hapur dhe parë pjesë pas pjese.', 'Choose an assembly to rotate it, pull it apart and explore each component.')}</p></div>
    <button type="button" class="study-film-button" id="open-film"><i class="play-mark" aria-hidden="true"></i>${t('Shiko filmin e montimeve', 'Play assembly film · Albanian')}</button>
    <div class="study-tiles" role="group" aria-label="${t('Zgjidh pajisjen', 'Choose an assembly')}">
    ${keys
      .map(
        (
          key,
        ) => `<button class="study-tile" data-study="${key}" aria-pressed="${key === studySector}">
      ${img('studies/' + key + '.webp', '', 'loading="lazy"')}<span><small>${local(SECTORS[key].name)}</small><strong>${local(STUDIES[key].model)}</strong></span><i aria-hidden="true"></i></button>`,
      )
      .join('')}
    </div><div id="assembly-tools">${studyBench()}</div>
    <dialog id="assembly-film" aria-labelledby="film-title"><div class="film-heading"><h2 id="film-title">${t('Montimet në lëvizje', 'Assemblies in motion')}</h2><button type="button" id="close-film">${t('Mbyll', 'Close')}</button></div><video controls playsinline preload="none" aria-labelledby="film-title"></video></dialog>
  </section>`;
    }
    function studyCopy() {
      const [name, description, partner] = STUDIES[studySector].parts[studyPart];
      return `<h3>${local(name)}</h3><p>${local(description)}</p>
    ${link('partner/' + partner, t('Partneri', 'Partner') + ' · ' + PARTNERS[partner].name, 'end-link')}`;
    }
    function studyBench() {
      const study = STUDIES[studySector];
      return `<div class="bench">
    <div class="work-surface">
      <div class="bench-head"><span class="meta">${t('Model ilustrues 3D', 'Illustrative 3D model')}</span>
      <button type="button" id="explode" aria-pressed="${exploded}">${exploded ? t('Monto pjesët', 'Assemble') : t('Ndaj pjesët', 'Explode view')}</button></div>
      <canvas id="assembly" tabindex="0" aria-label="${local(study.model)}. ${t('Rrotulloje me tastet majtas e djathtas.', 'Use the left and right arrow keys to rotate.')}"></canvas>
      <img class="model-fallback" src="${asset('studies/' + studySector + '.webp')}" alt="${local(study.model)}" hidden>
      <div class="bench-foot"><span class="rotate-symbol" aria-hidden="true">⟳</span><span>${t('Tërhiq për ta rrotulluar', 'Drag to rotate')}</span></div>
    </div><div class="bench-side"><div class="meta">${t('Pjesët e montimit', 'Assembly components')}</div>
    <div class="component-list" role="group" aria-label="${t('Përzgjidh pjesën', 'Select a component')}">
      ${study.parts.map(([name], i) => `<button data-part="${i}" aria-pressed="${i === studyPart}"><i></i>${local(name)}</button>`).join('')}
    </div><div class="part-copy" aria-live="polite">${studyCopy()}</div>
    ${link('sector/' + studySector, t('Gjithçka për sektorin', 'Explore this sector'), 'text-action')}</div></div>`;
    }
    function mountAssembly() {
      assembly?.destroy();
      assembly = null;
      const canvas = document.getElementById('assembly');
      if (!canvas) return;
      try {
        if (window.EnexModel)
          assembly = window.EnexModel.mount(canvas, {
            sector: studySector,
            part: studyPart,
            exploded,
            reducedMotion: !!reducedMotion?.matches,
          });
      } catch {
        /* The component descriptions and still remain usable without canvas. */
      }
      if (!assembly) {
        canvas.hidden = true;
        document.querySelector('.model-fallback').hidden = false;
        document.querySelector('.bench-foot').hidden = true;
        document.querySelector('#explode').hidden = true;
      }
    }

    function attach() {
      reducedMotion?.addEventListener('change', (e) => {
        playing = !e.matches;
        updatePlayback();
      });
      document.addEventListener('visibilitychange', updatePlayback);
      document.addEventListener('click', (event) => {
        const el = event.target.closest('.enextek-exhibit button');
        if (!el) return;
        if (el.id === 'open-film') {
          const dialog = document.getElementById('assembly-film'),
            movie = dialog.querySelector('video');
          movie.src = asset('motion/assemblies.mp4');
          dialog.showModal();
          document.body.classList.add('watching-film');
          updatePlayback();
          movie.play()?.catch(() => {});
          dialog.addEventListener(
            'close',
            () => {
              movie.pause();
              document.body.classList.remove('watching-film');
              updatePlayback();
            },
            { once: true },
          );
          return;
        }
        if (el.id === 'close-film') {
          document.getElementById('assembly-film').close();
          return;
        }
        if (el.id === 'playback') {
          playing = !playing;
          updatePlayback();
          return;
        }
        if (el.dataset.scene) {
          showScene(el.dataset.scene,true);
          return;
        }
        if (el.dataset.study) {
          studySector = el.dataset.study;
          studyPart = 0;
          document
            .querySelectorAll('[data-study]')
            .forEach((b) => b.setAttribute('aria-pressed', b === el));
          document.getElementById('assembly-tools').innerHTML = studyBench();
          mountAssembly();
          return;
        }
        if (el.dataset.part !== undefined) {
          studyPart = Number(el.dataset.part);
          assembly?.set({ sector: studySector, part: studyPart, exploded });
          document
            .querySelectorAll('[data-part]')
            .forEach((b) => b.setAttribute('aria-pressed', b === el));
          document.querySelector('.part-copy').innerHTML = studyCopy();
          return;
        }
        if (el.id === 'explode') {
          exploded = !exploded;
          el.setAttribute('aria-pressed', exploded);
          el.textContent = exploded
            ? t('Monto pjesët', 'Assemble')
            : t('Ndaj pjesët', 'Explode view');
          assembly?.set({ sector: studySector, part: studyPart, exploded });
          return;
        }
      });
      mountAssembly();
      watchReel();
    }
    return { hero, indexStudies, attach };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = createStudio;
  else if (document.querySelector('.enextek-exhibit')) {
    const lang = document.documentElement.lang;
    createStudio(
      lang,
      lang === 'sq' ? '' : '../',
      document.body.dataset.page.replace('sector-', '') in SECTORS
        ? document.body.dataset.page.replace('sector-', '')
        : 'solar',
    ).attach();
  }
})();
