/*
 * Enextek demo: router, page components and the project dossier.
 * Drafts are kept in this tab. Nothing is sent. Text comes from content.js, the manufacturers'
 * profiles, products and references from site.js and catalog.js, and their pictures from img/.
 */
(function () {
  'use strict';

  var C = window.ENX_CONTENT;
  var D = window.ENX_SITE, T = D.t;
  var BUILD = window.ENX_BUILD || { preview: true, print: true };
  var SECTORS = C.sectorOrder;
  var ROUTES = ['home', 'solar', 'hydro', 'steel', 'projects', 'project', 'partners', 'partner', 'about', 'contact', 'review', 'dossier'];
  var HERO_ROUTES = { home: 1, solar: 1, hydro: 1, steel: 1, projects: 1, partners: 1, partner: 1, about: 1, contact: 1 };
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var TEXT_FIELDS = { location: 1, notes: 1, size: 1, existing: 1, goal: 1, quantity: 1, drawing: 1 };

  /* ------------------------------------------------------------------ state */
  function newDossier() {
    return {
      step: 1, sector: null, intent: null,
      app: { solar: null, hydro: null, steel: null },
      fam: { solar: [], hydro: [], steel: [] },
      common: { location: '', stage: '', priorities: [], notes: '' },
      spec: {
        solar: { size: '', sizeUnit: 'kWp', sizeUndefined: false },
        hydro: { existing: '', replace: [], goal: '' },
        steel: { quantity: '', drawing: '', lens: '' }
      },
      sample: false
    };
  }

  var S = {
    lang: 'sq', route: { name: 'home', tokens: [], raw: '' }, showTab: 'solar', refIdx: 0,
    sectorApp: { solar: 'rooftop', hydro: 'newplant', steel: 'lighting' },
    projFilter: 'all', menuOpen: false,
    d: newDossier(), dBackup: null, pendingOrigin: null, lastPrefill: null,
    copyState: '', confirmReset: false
  };
  S.lang = document.documentElement.lang;
  var requestedLanguage = new URLSearchParams(location.search).get('lang');
  var i18n = window.ENX_I18N;
  if (Object.hasOwn(i18n.names, requestedLanguage)) S.lang = requestedLanguage;
  function nativePage(name) {
    var path = window.ENX_BASE + (S.lang === 'sq' ? '' : S.lang + '/') + name + '.html';
    return path + withEquipment(new URL(path, location.href)).search;
  }
  function brandImage(reverse) {
    var path = window.ENX_BASE + 'assets/identity/enextek';
    var image = '<img width="374" height="88" src="' + path + '-reverse.svg?v=12" alt="Enextek">';
    return reverse ? '<span class="brand-art">' + image + '<canvas aria-hidden="true" width="152" height="176"></canvas></span>'
      : '<picture><source media="print" srcset="' + path + '.svg?v=12">' + image + '</picture>';
  }
  /* ---------------------------------------------------------------- helpers */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(o) { return (o && typeof o === 'object' && !Array.isArray(o) && 'sq' in o) ? (S.lang === 'sq' ? o.sq : i18n.translate(S.lang, o.en)) : o; }
  function phrase(sq, en) { return S.lang === 'sq' ? sq : i18n.translate(S.lang, en); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function h(o) { return esc(t(o)); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function toggle(list, v, on) { var i = list.indexOf(v); if (on && i < 0) list.push(v); if (!on && i >= 0) list.splice(i, 1); }
  function visible(claim) { return claim.status === 'approved' || (claim.status === 'proposed' && BUILD.preview); }
  function reviewTag(claim) { return claim.status === 'proposed' ? ' <span class="tag tag-review">' + h(C.ui.forReview) + '</span>' : ''; }



  function dossierHref(o) {
    var tokens = [o.sector, o.app, o.fam, o.intent].filter(Boolean);
    return '#dossier' + (tokens.length ? '-' + tokens.join('-') : '');
  }
  function plateSvg(scene, alt, cls) {
    return '<svg class="' + (cls || 'plate-art') + '" viewBox="' + (scene * 520) + ' 0 520 400" role="img" aria-label="' + h(alt) + '"><use href="#enx-atlas"/></svg>';
  }


  /* ------------------------------------------------------- dossier: logic */
  var briefCopy = {
    sq: {
      intro: 'Përgatitni kërkesën me të dhënat e projektit dhe pajisjet e zgjedhura. Kopjojeni ose shkarkojeni për ta ndarë me ekipin tuaj. Faqja nuk e dërgon automatikisht.',
      saved: 'Drafti ruhet në këtë skedë.', size: 'Shënoni një numër më të madh se zero ose lini fushën bosh.'
    },
    en: {
      intro: 'Prepare a brief with your project details and selected equipment. Copy or download it to share with your team. This site does not send it automatically.',
      saved: 'Your draft stays in this tab.', size: 'Enter a number greater than zero or leave this field blank.'
    },
    de: {
      intro: 'Erstellen Sie eine Anfrage mit Ihren Projektdaten und den ausgewählten Geräten. Kopieren Sie sie oder laden Sie sie herunter, um sie mit Ihrem Team zu teilen. Es erfolgt kein automatischer Versand.',
      saved: 'Ihr Entwurf bleibt in diesem Tab gespeichert.', size: 'Geben Sie eine Zahl größer als null ein oder lassen Sie das Feld leer.'
    },
    it: {
      intro: 'Prepara una richiesta con i dati del progetto e le apparecchiature selezionate. Copiala o scaricala per condividerla con il tuo team. Il sito non la invia automaticamente.',
      saved: 'La bozza resta in questa scheda.', size: 'Inserisci un numero maggiore di zero o lascia il campo vuoto.'
    },
    sr: {
      intro: 'Припремите упит са подацима о пројекту и изабраном опремом. Копирајте га или преузмите да бисте га поделили са тимом. Сајт га не шаље аутоматски.',
      saved: 'Нацрт се чува у овој картици.', size: 'Унесите број већи од нуле или оставите поље празно.'
    },
    mk: {
      intro: 'Подгответе барање со податоците за проектот и избраната опрема. Копирајте го или преземете го за да го споделите со тимот. Страницата не го испраќа автоматски.',
      saved: 'Нацртот останува во оваа картичка.', size: 'Внесете број поголем од нула или оставете го полето празно.'
    }
  };
  var draftKey = 'enextek.dossier.v1', draftStored = false;
  function saveDraft() {
    if (S.d.sample) return;
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ draft: S.d, route: S.lastPrefill }));
      draftStored = true;
    } catch (err) { draftStored = false; }
  }
  function validSize(solar) {
    var size = solar.size.trim().replace(',', '.');
    return solar.sizeUndefined || !size || (/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(size) && Number.isFinite(+size) && +size > 0);
  }
  function restoreDraft() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(draftKey));
      if (!saved || !saved.draft || saved.draft.sample) return;
      var d = newDossier(), raw = saved.draft;
      function choices(items, ids) {
        return Array.isArray(ids) ? uniq(ids.filter(function (id) { return !!find(items, id); })) : [];
      }
      if (SECTORS.includes(raw.sector)) d.sector = raw.sector;
      if (find(C.intents, raw.intent)) d.intent = raw.intent;
      SECTORS.forEach(function (s) {
        if (find(C.sectors[s].apps, raw.app[s])) d.app[s] = raw.app[s];
        d.fam[s] = choices(C.sectors[s].families, raw.fam[s]);
      });
      [d.common, d.spec.solar, d.spec.hydro, d.spec.steel].forEach(function (group, i) {
        var source = [raw.common, raw.spec.solar, raw.spec.hydro, raw.spec.steel][i];
        Object.keys(group).forEach(function (key) {
          if (TEXT_FIELDS[key] && typeof source[key] === 'string') group[key] = source[key];
        });
      });
      if (find(C.stages, raw.common.stage)) d.common.stage = raw.common.stage;
      d.common.priorities = choices(C.priorities, raw.common.priorities);
      d.spec.hydro.replace = choices(C.replaceOptions, raw.spec.hydro.replace);
      if (find(C.lensOptions, raw.spec.steel.lens)) d.spec.steel.lens = raw.spec.steel.lens;
      d.spec.solar.sizeUndefined = raw.spec.solar.sizeUndefined === true;
      if (raw.spec.solar.sizeUnit === 'MWp') d.spec.solar.sizeUnit = 'MWp';
      if (d.sector && [2, 3].includes(raw.step)) d.step = raw.step;
      if (d.sector === 'solar' && d.step === 3 && !validSize(d.spec.solar)) d.step = 2;
      S.d = d;
      S.lastPrefill = saved.route;
    } catch (err) { /* Ignore invalid or unavailable session data. */ }
  }
  restoreDraft();
  function currentApp(d) {
    if (!d.sector) return null;
    return find(C.sectors[d.sector].apps, d.app[d.sector]);
  }
  function autoHydro(d) {
    if (d.sector === 'hydro' && d.intent === 'modernize' && !d.app.hydro) d.app.hydro = 'modernization';
  }
  function fieldValue(d, f) {
    switch (f) {
      case 'location': return d.common.location.trim();
      case 'stage': var st = find(C.stages, d.common.stage); return st ? t(st.label) : '';
      case 'size':
        if (d.spec.solar.sizeUndefined) return t(C.dossier.sheet.sizeUndefined);
        return d.spec.solar.size.trim() ? d.spec.solar.size.trim() + ' ' + d.spec.solar.sizeUnit : '';
      case 'priorities': return d.common.priorities.map(function (id) { return t(find(C.priorities, id).label); }).join(', ');
      case 'notes': return d.common.notes.trim();
      case 'existing': return d.spec.hydro.existing.trim();
      case 'replace': return d.spec.hydro.replace.map(function (id) { return t(find(C.replaceOptions, id).label); }).join(', ');
      case 'goal': return d.spec.hydro.goal.trim();
      case 'quantity': return d.spec.steel.quantity.trim();
      case 'drawing': return d.spec.steel.drawing.trim();
      case 'lens': var l = d.spec.steel.lens; return (l === 'standard' || l === 'project') ? t(find(C.lensOptions, l).label) : '';
    }
    return '';
  }
  function setText(d, f, v) {
    if (f === 'location' || f === 'notes') d.common[f] = v;
    else if (f === 'size') d.spec.solar.size = v;
    else if (f === 'existing' || f === 'goal') d.spec.hydro[f] = v;
    else if (f === 'quantity' || f === 'drawing') d.spec.steel[f] = v;
  }

  /* One model feeds the sheet, the copied text, the review step and the counters. */
  function buildModel(d) {
    var L = C.dossier.sheet.labels, facts = [], open = [];
    var sec = d.sector ? C.sectors[d.sector] : null, app = currentApp(d);
    if (sec) facts.push({ k: 'sector', label: t(L.sector), value: t(sec.name) }); else open.push('sector');
    if (d.intent) facts.push({ k: 'intent', label: t(L.intent), value: t(find(C.intents, d.intent).fact) });
    if (sec) { if (app) facts.push({ k: 'application', label: t(L.application), value: t(app.dossierLabel) }); else open.push('application'); }
    var fams = sec ? d.fam[d.sector] : [];
    if (fams.length) facts.push({ k: 'families', label: t(L.families), value: fams.map(function (id) { return t(find(sec.families, id).name); }).join(', ') });
    if (!d.sample && equipment && equipment.length) {
      var selected = equipment.map(function(id) {
        var item = window.ENX_ITEMS[S.lang === 'sq' ? 'sq' : 'en'][id];
        return item && Object.assign({}, item, {name: i18n.translate(S.lang, item.name)});
      })
        .filter(function(item){return item && (!d.sector || item.sector === d.sector);});
      if(selected.length) facts.push({k:'equipment', label:phrase('Pajisjet e zgjedhura', 'Selected equipment'),
        value:selected.map(function(item){return item.name+' ('+item.partners+')';}).join(', ')});
    }
    var fields = app ? app.fields : ['location', 'stage', 'notes'];
    var key = app ? app.key : (sec ? ['location'] : []);
    fields.forEach(function (f) {
      var v = fieldValue(d, f);
      if (v) facts.push({ k: f, label: t(L[f]), value: v });
      else if (key.indexOf(f) >= 0) open.push(f);
    });
    if (app) app.open.forEach(function (o) {
      if (o === 'storage' && fams.indexOf('storage') >= 0) o = 'storageCap';
      if (open.indexOf(o) < 0) open.push(o);
    });
    var sub = sec ? t(sec.name) + (app ? ' · ' + t(app.dossierLabel) : '') : t(C.dossier.sheet.newRequest);
    return { facts: facts, open: open.map(function (o) { return t(C.openPhrases[o]); }), sub: sub, sample: d.sample, fields: fields, started: !!(sec || d.intent || facts.length) };
  }
  function sentence(list) {
    if (!list.length) return '';
    if (list.length === 1) return list[0];
    return list.slice(0, -1).join(', ') + ' ' + t(C.dossier.sheet.and) + ' ' + list[list.length - 1];
  }
  function todayText() {
    var n = new Date();
    return n.getDate() + ' ' + t(C.dossier.months)[n.getMonth()] + ' ' + n.getFullYear();
  }
  function copyText() {
    var m = buildModel(S.d), sh = C.dossier.sheet, out = [];
    out.push(t(sh.title).toUpperCase() + ' · ENEXTEK');
    out.push(m.sub);
    out.push(t(sh.status) + ': ' + t(m.sample ? sh.sampleStatus : sh.draft));
    out.push(t(sh.date) + ': ' + todayText());
    out.push('');
    out.push(t(sh.facts).toUpperCase());
    m.facts.forEach(function (f) { out.push(f.label + ': ' + f.value); });
    out.push('');
    out.push(m.open.length ? t(sh.open) + ': ' + sentence(m.open) + '.' : t(sh.nothingOpen));
    out.push('');
    out.push(t(sh.foot));
    return out.join('\n');
  }

  function sampleDossier() {
    var d = newDossier();
    d.sample = true; d.sector = 'solar'; d.intent = 'plan'; d.app.solar = 'commercial';
    d.common.stage = 'feasibility'; d.spec.solar.sizeUndefined = true;
    return d;
  }
  function loadSample() {
    if (!S.d.sample) S.dBackup = S.d;
    S.d = sampleDossier(); S.d.step = 2;
  }
  function removeSample() {
    S.d = S.dBackup || newDossier(); S.dBackup = null;
  }

  /* Deep links such as #dossier-solar-commercial or #dossier-steel-trays fill the builder in. */
  function applyPrefill(tokens) {
    var want = { sector: null, intent: null, app: null, fam: null, sample: false };
    tokens.forEach(function (tok) {
      if (SECTORS.indexOf(tok) >= 0) want.sector = tok;
      else if (find(C.intents, tok)) want.intent = tok;
      else if (tok === 'sample') want.sample = true;
      else SECTORS.forEach(function (s) {
        if (find(C.sectors[s].apps, tok)) { want.app = tok; want.sector = s; }
        if (find(C.sectors[s].families, tok)) { want.fam = tok; want.sector = s; }
      });
    });
    if (want.sample) { loadSample(); return; }
    var has = want.sector || want.intent;
    if (S.d.sample) removeSample();
    var d = S.d;
    if (want.sector) d.sector = want.sector;
    if (want.intent) d.intent = want.intent;
    if (want.app && find(C.sectors[d.sector].apps, want.app)) d.app[d.sector] = want.app;
    var fam = want.fam && find(C.sectors[d.sector].families, want.fam);
    if (fam) {
      toggle(d.fam[d.sector], fam.id, true);
      if (fam.implies && !d.app[d.sector]) d.app[d.sector] = fam.implies;
    }
    autoHydro(d);
    if (has) d.step = 1;
  }

  /* --------------------------------------------------------------- routing */
  function parse(hash) {
    var raw = String(hash || '').replace(/^#/, '').toLowerCase().replace(/[^a-z0-9-]/g, '');
    var parts = raw.split('-').filter(Boolean);
    var name = parts.shift() || 'home';
    if (ROUTES.indexOf(name) < 0 || (name === 'review' && !BUILD.review)) { name = 'home'; parts = []; }
    return { name: name, tokens: parts, raw: raw };
  }

  function navigate(initial, hash) {
    var r = parse(hash != null ? hash : location.hash), prev = S.route, anchor = null;
    S.route = r; S.menuOpen = false; S.copyState = ''; S.confirmReset = false;
    if (SECTORS.indexOf(r.name) >= 0) {
      r.tokens.forEach(function (tok) {
        if (find(C.sectors[r.name].apps, tok)) S.sectorApp[r.name] = tok; else anchor = tok;
      });
    } else if (r.name === 'projects') {
      S.projFilter = (r.tokens[0] && SECTORS.indexOf(r.tokens[0]) >= 0) ? r.tokens[0] : 'all';
    } else if (r.name === 'project') {
      r.projectId = r.tokens.join('-');
      r.ref = find(vRefs(), r.projectId);
      var p = find(C.projects, r.projectId);
      if (!r.ref && (!p || p.sample || p.status !== 'approved')) { r.name = 'projects'; S.projFilter = 'all'; }
    } else if (r.name === 'partner') {
      r.partner = find(vPartners(), r.tokens[0] || '');
      if (!r.partner) r.name = 'partners'; else anchor = r.tokens[1] || null;
    } else if (r.name === 'dossier') {
      var origin = S.pendingOrigin; S.pendingOrigin = null;
      if (origin || r.raw !== S.lastPrefill || (S.d.sample && !r.tokens.includes('sample'))) applyPrefill(r.tokens);
      S.lastPrefill = r.raw;
      readEquipment();
      if (!S.d.sector && equipment.length) {
        var sectors = uniq(equipment.map(function (id) { return window.ENX_ITEMS.sq[id].sector; }));
        if (sectors.length === 1) setSector(S.d, sectors[0]);
      }
      saveDraft();
    } else if (r.tokens.length) {
      anchor = r.tokens[0];
    }
    S.pendingOrigin = null;
    render();
    var target = anchor ? $('[data-anchor="' + anchor + '"]') : null;
    if (target) {
      scrollToEl(target);
      var th = $('h2,h3', target) || target;
      th.setAttribute('tabindex', '-1'); th.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      if (!initial && !(prev && prev.raw === r.raw)) { var title = $('#page-title'); if (title) title.focus({ preventScroll: true }); }
    }
  }

  /* ------------------------------------------------------------- chrome */
  function navLink(route, label, cls) {
    var on = S.route.name === route || (route === 'partners' && S.route.name === 'partner') || (route === 'projects' && S.route.name === 'project');
    return '<a href="#' + route + '"' + (cls ? ' class="' + cls + '"' : '') + (on ? ' aria-current="page"' : '') + '>' + h(label) + '</a>';
  }
  function Header() {
    var N = C.ui.nav;
    return '<div class="wrap header-in">' +
      '<a class="brand" href="#home" aria-label="' + h(C.ui.brandHome) + '">' + brandImage(true) + '</a>' +
      '<nav id="nav" class="nav' + (S.menuOpen ? ' open' : '') + '" aria-label="' + h(C.ui.mainNav) + '">' +
        '<ul class="nav-sectors">' + SECTORS.map(function (s) { return '<li>' + navLink(s, N[s]) + '</li>'; }).join('') + '</ul>' +
        '<ul class="nav-pages">' + ['projects', 'partners', 'about'].map(function (p) { return '<li>' + navLink(p, N[p]) + '</li>'; }).join('') + '</ul>' +
        (BUILD.preview ? '<a class="mobile-studio" href="' + nativePage('studio') + '">' + phrase('Studio e pajisjeve','Equipment studio') + '</a>' : '') +
        '<a class="btn btn-primary btn-sm nav-cta" href="#contact">' + h(C.ui.discuss) + '</a>' +
      '</nav>' +
      '<div class="header-tools">' +
        '<a class="saved-link" href="#dossier" data-origin="header" hidden><svg width="18" height="20" viewBox="0 0 20 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 2h9l5 5v13H3zM12 2v5h5M6 11h8M6 15h6"/></svg><span></span></a>' +
        i18n.picker(S.lang) +
        '<a class="btn btn-primary btn-sm header-cta" href="#contact">' + h(C.ui.discuss) + '</a>' +
        '<button type="button" class="menu-btn" id="menu-btn" data-act="menu" aria-controls="nav" aria-expanded="' + S.menuOpen + '">' +
          '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M2 5.5h16M2 10h16M2 14.5h16"/></svg><span class="vh">' + h(C.ui.menu) + '</span></button>' +
      '</div></div>';
  }
  function setMenu(open) {
    S.menuOpen = open;
    var nav = $('#nav'), button = $('#menu-btn');
    $('#site-header').classList.toggle('menu-open',open);
    nav.classList.toggle('open',open);
    button.setAttribute('aria-expanded',String(open));
    if (open) {
      var locale = $('.locale-menu');
      if (locale) locale.open = false;
      nav.style.setProperty('--nav-top', $('#site-header').getBoundingClientRect().bottom+'px');
      $('a',nav).focus({preventScroll:true});
    }
  }
  function bindPageIndex() {
    var bar = $('.anchorbar');
    if (!bar) return;
    var select = document.createElement('select');
    select.className = 'mobile-index';
    var title = bar.getAttribute('aria-label');
    select.setAttribute('aria-label',title);
    select.add(new Option(title,''));
    $$('.wrap > a:not(.btn)',bar).forEach(function(link) {
      select.add(new Option(link.textContent,link.getAttribute('href')));
    });
    if (Array.from(select.options).some(function(o){return o.value===location.hash;})) select.value=location.hash;
    select.addEventListener('change',function(){if(select.value)go(select.value);});
    $('.wrap',bar).appendChild(select);
    var entries = $$('.wrap > a:not(.btn)',bar).map(function (link) {
      var key = link.hash.split('-').pop();
      return { link: link, section: $('[data-anchor="' + key + '"]') };
    }).filter(function (item) { return item.section; });
    var last;
    trackSection = function () {
      var boundary = bar.getBoundingClientRect().bottom + 50;
      var fraction = 0;
      var current = entries.filter(function (item) {
        var bounds = item.section.getBoundingClientRect();
        if (bounds.top > boundary || bounds.bottom <= boundary) return false;
        fraction = (boundary - bounds.top) / bounds.height;
        return true;
      })[0];
      if (bar.classList.contains('directory')) bar.style.setProperty('--read',fraction.toFixed(3));
      if (current === last) return;
      if (last) last.link.removeAttribute('aria-current');
      if (current) current.link.setAttribute('aria-current','location');
      if (document.activeElement !== select) select.value = current ? current.link.hash : '';
      last = current;
    };
  }
  document.addEventListener('focusin',function(e) {
    if(S.menuOpen && !e.target.closest('#site-header')) setMenu(false);
  });
  window.matchMedia('(max-width:1080px)').addEventListener('change',function(e) {
    if(!e.matches && S.menuOpen) setMenu(false);
  });
  function Footer() {
    var F = C.ui.footer, N = C.ui.nav;
    var col = function (title, links, additional) {
      return '<div class="foot-col"><h2>' + h(title) + '</h2><ul>' + links.map(function (l) { return '<li><a href="#' + l[0] + '">' + h(l[1]) + '</a></li>'; }).join('') + (additional || '') + '</ul></div>';
    };
    return '<div class="wrap"><div class="foot-top"><div class="foot-brand"><a class="brand" href="#home" aria-label="' + h(C.ui.brandHome) + '">' + brandImage(true) + '</a><p>' + h(F.tagline) + '</p></div>' +
      col(F.sectors, SECTORS.map(function (s) { return [s, C.sectors[s].name]; })) +
      col(F.company, [['projects', N.projects], ['partners', N.partners], ['about', N.about]], BUILD.preview ? '<li><a href="' + nativePage('studio') + '">' + phrase('Studio e pajisjeve','Equipment studio') + '</a></li>' : '') +
      col(F.enquiry, [['contact', N.contact], ['dossier', N.dossier]],
        '<li><a href="' + nativePage('installation-solar') + '">' + (phrase('Instalimet', 'Installations')) + '</a></li><li><a href="' + window.ENX_BASE + 'assets/Enextek-Prezantim.pdf" download>' + (phrase('Prezantimi (PDF)', 'Presentation (PDF, Albanian)')) + '</a></li>') +
      '</div>' + (vPartners().length ? '<p class="foot-partners"><span>' + h(T.footer.partners) + '</span>' + vPartners().map(function (p) { return '<a href="#partner-' + p.id + '">' + esc(p.name) + '</a>'; }).join('') + '</p>' +
        '<p class="foot-credit">' + h(T.footer.credit) + '</p>' : '') +
      '<div class="foot-bottom"><span>' + h(F.rights) + '</span><span>' + phrase('Realizuar nga Departamenti i IT-së','Built by the IT Department') + '</span></div></div>';
  }

  /* ---------------------------------------------------------------- media */
  /* Photographs and logos belong to the manufacturers. Each one carries the id of its owner, so a
     picture is only ever shown together with a company whose relationship claim is visible. */
  function claimOf(p) { return find(C.claims, p.claim); }
  function pVisible(p) { var c = p && claimOf(p); return !!p && (!c || visible(c)); }
  function partner(id) { return find(D.partners, id); }
  function vPartners(sector) { return D.partners.filter(function (p) { return pVisible(p) && (!sector || p.sector === sector); }); }
  function vProducts(sector) { return D.products.filter(function (x) { return pVisible(partner(x.partner)) && (!sector || x.sector === sector); }); }
  var primaryRefs = window.ENX_FLAGSHIPS.map(function(r) {
    r.img.src = window.ENX_BASE + 'assets/' + r.img.asset;
    r.img.by = r.partner;
    r.flagship = true;
    return r;
  });
  var mainIds = new Set(primaryRefs.map(function(r){return r.id;}));
  D.references = primaryRefs.concat(D.references.filter(function(r){return !mainIds.has(r.id);}));
  function vRefs(sector) { return D.references.filter(function (x) { return pVisible(partner(x.partner)) && (!sector || x.sector === sector); }); }
  function imgOk(im) { return !!im && !!im.src && (!im.by || pVisible(partner(im.by))); }
  function pic(im, cls, eager) {
    if (!imgOk(im)) return '';
    var image = '<img class="' + (cls || 'cover') + '" src="' + esc(im.src) + '" width="' + im.w + '" height="' + im.h + '" alt="' + h(im.alt || '') + '"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"' + (im.pos ? ' style="object-position:' + esc(im.pos) + '"' : '') + '>';
    if (cls === 'cover' && /assets\/editorial\/(hydro|steel)\.webp$/.test(im.src)) {
      return '<picture class="art-directed"><source media="(max-width:600px)" srcset="' +
        esc(im.src.replace('.webp','-portrait.webp')) + '">' + image + '</picture>';
    }
    return image;
  }
  function credit(im, dark) {
    if (!imgOk(im) || !im.by) return '';
    return '<span class="credit' + (dark ? ' credit-dark' : '') + '">' + h(T.photo) + ': ' + (im.asset === 'cases/flagship-hydro.webp' ? '<a href="' + window.ENX_BASE + 'assets/cases/mapragg-credit.txt">' + esc(im.credit) + '</a>' : esc(im.credit || partner(im.by).name)) + '</span>';
  }
  function logo(p) {
    if (!p.logo) return '<span class="logo-word">' + esc(p.name) + '</span>';
    return '<img class="logo-img' + (p.logo.bg === 'dark' ? ' logo-dark' : '') + (p.logo.tall ? ' logo-tall' : '') + '" src="' + esc(p.logo.src) + '" width="' + p.logo.w + '" height="' + p.logo.h + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">';
  }
  function secHead(title, action) {
    return '<div class="sec-head rv"><h2 class="h2 h2-xl">' + h(title) + '</h2>' + (action || '') + '</div>';
  }
  function CtaPhoto(im, title, lead, href, label, attrs, second) {
    return '<section class="cta-photo band-tint">' + pic(im, 'cover') + '<div class="wrap">' +
      '<h2 class="display display-sm">' + h(title) + '</h2>' + (lead ? '<p class="lead">' + h(lead) + '</p>' : '') +
      '<div class="actions"><a class="btn btn-primary" href="' + href + '"' + (attrs || '') + '>' + h(label) + '</a>' + (second || '') + '</div>' +
      '</div>' + credit(im) + '</section>';
  }

  /* ----------------------------------------------------------------- home */
  function Hero() {
    var ref = window.ENX_FLAGSHIPS[0];
    var steel = window.ENX_FLAGSHIPS.find(function (item) { return item.sector === 'steel'; });
    var cabinet = find(vProducts('solar'), 'catl-enerone');
    return window.EnextekFlight.html({
      lang: S.lang, base: window.ENX_BASE, title: h(C.home.h1), lead: h(C.home.lead),
      products: h(T.sector.seeProducts), references: h(T.sector.refs), solar: h(C.ui.nav.solar),
      hydro: h(C.ui.nav.hydro), steel: h(C.ui.nav.steel), sectors: h(T.sectors.eyebrow),
      batteryName: h(cabinet.name), batteryCapacity: h(cabinet.specs[0].v),
      steelPlace: h(steel.place), steelId: steel.id,
      place: h(ref.place), project: h(ref.title), capacity: h(ref.facts[0].v),
      open: h(T.refs.open), id: ref.id, photoAlt: h(ref.img.alt)
    });
  }
  function LogoStrip() {
    var list = vPartners();
    if (!list.length) return '';
    return '<section class="logos" data-anchor="explore" aria-label="' + h(T.logosLabel) + '"><div class="wrap"><p class="logos-label">' + h(T.logosLabel) + '</p><ul class="logo-row">' +
      list.map(function (p) { return '<li><a href="#partner-' + p.id + '">' + logo(p) + '</a></li>'; }).join('') + '</ul></div></section>';
  }
  function SectorPanels() {
    return '<div class="spanels rv">' + SECTORS.map(function (s) {
      var sec = C.sectors[s], im = D.sectorImg[s].panel;
      return '<a class="spanel" data-sector="' + s + '" href="#' + s + '">' + pic(im, 'cover') + '<span class="spanel-top">' + credit(im) + '</span>' +
        '<span class="spanel-body"><span class="spanel-name">' + h(C.ui.nav[s]) + '</span>' +
        '<span class="chips on-photo">' + sec.families.map(function (f) { return '<span class="chip">' + h(D.famShort[f.id] || f.name) + '</span>'; }).join('') + '</span>' +
        '<span class="spanel-go">' + h(sec.explore) + '</span></span></a>';
    }).join('') + '</div>';
  }
  var equipmentKey = 'enextek.equipment.v1';
  var equipment = [];
  var picksInMemory = false;
  function knownEquipment(ids) {
    return Array.isArray(ids) ? uniq(ids.filter(function(id) {
      return typeof id === 'string' && Object.hasOwn(window.ENX_ITEMS.sq, id);
    })) : [];
  }
  function readEquipment() {
    if (picksInMemory) return;
    try {
      equipment = knownEquipment(JSON.parse(localStorage.getItem(equipmentKey) || '[]'));
    } catch (err) { /* Keep this page's picks when storage is unavailable. */ }
  }
  function withEquipment(url) {
    if ((picksInMemory || location.protocol === 'file:') && equipment.length) url.searchParams.set('kit', equipment.join(','));
    else url.searchParams.delete('kit');
    return url;
  }
  function storeEquipment() {
    try { localStorage.setItem(equipmentKey, JSON.stringify(equipment)); picksInMemory = false; }
    catch (err) { picksInMemory = true; }
    var url = withEquipment(new URL(location.href));
    if (url.href !== location.href) {
      try { history.replaceState(history.state, '', url); } catch (err) { /* Embedded viewer. */ }
    }
    $$('a[href*="installation-"], a[href*="studio.html"]').forEach(function (link) {
      var next = new URL(link.href);
      if (next.origin === location.origin) link.href = withEquipment(next).href;
    });
  }
  readEquipment();
  var incomingKit = new URLSearchParams(location.search).get('kit');
  if (incomingKit) {
    equipment = uniq(equipment.concat(knownEquipment(incomingKit.split(','))));
    storeEquipment();
  }
  function pickButton(x) {
    var id = 'catalog-' + x.id, picked = equipment.indexOf(id) >= 0;
    var label = picked ? phrase('Hiq nga dosja','Remove from dossier') : phrase('Shto në dosje','Add to dossier');
    return '<button class="link-btn product-pick" type="button" data-act="pick" data-id="' + esc(id) + '" aria-pressed="' + picked + '">' + label + '</button>';
  }
  function changePick(id) {
    if (!Object.hasOwn(window.ENX_ITEMS.sq, id)) return;
    readEquipment();
    toggle(equipment, id, equipment.indexOf(id) < 0);
    storeEquipment();
    syncPicks();
  }
  function syncPicks() {
    var link = $('.saved-link');
    if (!link) return;
    link.hidden = !equipment.length;
    $('span',link).textContent = equipment.length;
    link.setAttribute('aria-label', t(C.ui.nav.dossier) + ' · ' + equipment.length);
    link.title = t(C.ui.nav.dossier);
    $$('[data-act="pick"]').forEach(function(button) {
      var picked = equipment.includes(button.dataset.id);
      if (button.getAttribute('aria-pressed') === String(picked)) return;
      button.setAttribute('aria-pressed', String(picked));
      button.textContent = picked ? phrase('Hiq nga dosja','Remove from dossier') : phrase('Shto në dosje','Add to dossier');
    });
    $$('.equipment-summary .view-picks').forEach(function(a){
      a.hidden = !equipment.some(function(id){ return window.ENX_ITEMS.sq[id].sector === a.dataset.sector; });
    });
  }
  function refreshEquipment() {
    var previous = equipment.join(',');
    readEquipment();
    if (equipment.join(',') === previous) return;
    if (S.route.name === 'dossier' && !S.d.sample) render({keepFocus:true});
    else syncPicks();
  }
  window.addEventListener('pageshow',function(e){if (e.persisted) refreshEquipment();});
  window.addEventListener('storage',function(e){if (e.key === equipmentKey || e.key === null) refreshEquipment();});
  var productLabels = {
    sq: ['Shiko detajet', 'Mbyll'],
    en: ['View details', 'Close'],
    de: ['Details ansehen', 'Schließen'],
    it: ['Vedi dettagli', 'Chiudi'],
    sr: ['Прикажи детаље', 'Затвори'],
    mk: ['Погледни детали', 'Затвори']
  };
  function productSpecs(x) {
    if (!x.specs || !x.specs.length) return '';
    return '<dl class="specs">' + x.specs.map(function (s) {
      return '<div><dt>' + h(s.k) + '</dt><dd>' + h(s.v) + '</dd></div>';
    }).join('') + '</dl>';
  }
  function showProduct(trigger) {
    var item = find(vProducts(), trigger.dataset.product);
    if (!item) return;
    var maker = partner(item.partner);
    var viewer = document.createElement('dialog');
    viewer.className = 'equipment-viewer';
    viewer.dataset.sector = item.sector;
    viewer.setAttribute('aria-labelledby', 'equipment-name');
    viewer.innerHTML = '<form method="dialog"><button autofocus>' + productLabels[S.lang][1] + '</button></form>' +
      '<figure class="' + (item.fit === 'contain' ? 'isolated' : '') + '">' + pic(item.img, 'equipment-photo', true) + '</figure>' +
      '<div class="equipment-summary"><a href="#partner-' + maker.id + '">' + esc(maker.name) + '</a>' +
      '<h2 class="h2" id="equipment-name">' + h(item.name) + '</h2>' +
      (item.text ? '<p>' + h(item.text) + '</p>' : '') + productSpecs(item) +
      '<div class="equipment-actions">' + pickButton(item) +
      '<a class="view-picks" href="#dossier-' + item.sector + '" data-origin="sector" data-sector="' + item.sector + '"' +
      (equipment.length ? '' : ' hidden') + '>' + h(C.dossier.btn.viewDossier) + '</a></div></div>';
    viewer.addEventListener('click', function (event) {
      if (event.target === viewer || event.target.closest('a')) viewer.close();
    });
    viewer.addEventListener('close', function () { viewer.remove(); }, { once: true });
    document.body.appendChild(viewer);
    syncPicks();
    viewer.showModal();
  }
  var catalogueLabels = {
    sq: ['Kërko model ose prodhues', 'Të gjitha kategoritë', 'Nuk u gjet asnjë produkt.', 'Pastro filtrat', 'Fotografia e mëparshme', 'Fotografia tjetër'],
    en: ['Search by model or manufacturer', 'All categories', 'No matching equipment.', 'Clear filters', 'Previous photo', 'Next photo'],
    de: ['Modell oder Hersteller suchen', 'Alle Kategorien', 'Keine passenden Produkte.', 'Filter löschen', 'Vorheriges Foto', 'Nächstes Foto'],
    it: ['Cerca modello o produttore', 'Tutte le categorie', 'Nessun prodotto trovato.', 'Azzera filtri', 'Foto precedente', 'Foto successiva'],
    sr: ['Претражите модел или произвођача', 'Све категорије', 'Нема одговарајућих производа.', 'Обриши филтере', 'Претходна слика', 'Следећа слика'],
    mk: ['Пребарај модел или производител', 'Сите категории', 'Нема соодветни производи.', 'Исчисти филтри', 'Претходна фотографија', 'Следна фотографија']
  };
  // Save filters with the browser entry so returning from a profile restores the same list.
  function saveView(values) {
    try { history.replaceState(Object.assign({},history.state,values), ''); } catch (err) {}
  }
  function searchable(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  }
  function bindCatalogue() {
    var section = $('[data-anchor="products"]');
    if (!section || !$('.fam-row .pcard', section)) return;
    var labels = catalogueLabels[S.lang];
    var toolbar = document.createElement('div');
    toolbar.className = 'catalogue-tools';
    toolbar.innerHTML = '<label><span class="vh">' + labels[0] + '</span><input type="search" placeholder="' + labels[0] + '"></label>' +
      '<select aria-label="' + labels[1] + '"></select><button type="button" hidden>' + labels[3] + '</button>';
    var empty = document.createElement('p');
    empty.setAttribute('role','status');
    empty.className = 'catalogue-empty';
    var search = $('input',toolbar), family = $('select',toolbar), clear = $('button',toolbar);
    family.add(new Option(labels[1], ''));
    var rows = $$('.fam-row',section);
    var groups = rows.map(function(row, index) {
      var title = $('.fam-head h3',row).textContent;
      family.add(new Option(title, String(index)));
      return { row:row, cards:$$('.pcard',row).map(function (card) {
        return {element:card, terms:searchable(title + ' ' + card.textContent)};
      }) };
    });
    if (groups.length < 2) family.hidden = true;
    function update() {
      var terms = searchable(search.value.trim()).split(/\s+/);
      saveView({query:search.value, family:family.value});
      clear.hidden = !search.value && !family.value;
      groups.forEach(function(group, i) {
        var matches = family.value === '' || Number(family.value) === i;
        group.cards.forEach(function(card) {
          card.element.hidden = !terms.every(function (term) { return card.terms.includes(term); });
        });
        group.row.hidden = !matches || (search.value.trim() !== '' && !group.cards.some(function(c){return !c.element.hidden;}));
      });
      empty.textContent = rows.every(function(r){return r.hidden;}) ? labels[2] : '';
    }
    search.addEventListener('input',update);
    family.addEventListener('change',update);
    clear.addEventListener('click',function(){ search.value = family.value = ''; update(); search.focus(); });
    rows[0].before(toolbar,empty);
    if (history.state && (history.state.query || history.state.family)) {
      search.value = history.state.query || '';
      family.value = history.state.family || '';
      update();
    }
  }

  function ProductCard(x, tag) {
    var p = partner(x.partner); tag = tag || 'h3';
    return '<li class="pcard" data-sector="' + x.sector + '"><button type="button" class="pcard-media' + (x.fit === 'contain' ? ' contain' : '') +
      '" data-act="inspect-product" data-product="' + esc(x.id) + '" aria-haspopup="dialog" aria-label="' +
      productLabels[S.lang][0] + ' · ' + h(x.name) + '">' + pic(x.img, 'pimg') + '<span class="pcard-by">' + esc(p.name) +
      '</span><span class="inspect-label">' + productLabels[S.lang][0] + '</span></button>' +
      '<div class="pcard-body"><' + tag + ' class="pcard-name"><button type="button" aria-haspopup="dialog" data-act="inspect-product" data-product="' + esc(x.id) + '">' + h(x.name) + '</button></' + tag + '>' +
      (x.text ? '<p class="pcard-text">' + h(x.text) + '</p>' : '') +
      productSpecs(x) +
      pickButton(x) + '</div></li>';
  }
  function featured(s) {
    var all = vProducts(s), f = all.filter(function (x) { return x.featured; });
    return (f.length ? f : all).slice(0, 4);
  }
  function Showcase() {
    if (!vProducts().length) return '';
    var cur = S.showTab, W = T.showcase;
    return '<section class="band band-tint" data-anchor="products"><div class="wrap">' + secHead(W.eyebrow) +
      '<div class="tabs-line" role="tablist" aria-label="' + h(W.tabs) + '">' + SECTORS.map(function (s) {
        var on = s === cur;
        return '<button type="button" role="tab" id="show-tab-' + s + '" data-act="show" data-sector="' + s + '" aria-controls="show-panel-' + s + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '">' +
          h(C.ui.nav[s]) + '</button>';
      }).join('') + '</div>' +
      SECTORS.map(function (s) {
        return '<div id="show-panel-' + s + '" role="tabpanel" data-sector="' + s + '" aria-labelledby="show-tab-' + s + '"' + (s === cur ? '' : ' hidden') + '>' +
          '<ul class="pgrid">' + featured(s).map(function (x) { return ProductCard(x); }).join('') + '</ul>' +
          '<div class="showcase-foot"><a class="link-arrow" href="#' + s + '-products">' + h(W.all) + ': ' + h(C.ui.nav[s]) + '</a></div></div>';
      }).join('') + '</div></section>';
  }
  function setShow(s, focus) {
    S.showTab = s;
    SECTORS.forEach(function (k) {
      var tab = $('#show-tab-' + k), panel = $('#show-panel-' + k);
      if (!tab) return;
      tab.setAttribute('aria-selected', String(k === s)); tab.tabIndex = k === s ? 0 : -1; panel.hidden = k !== s;
      if (k === s && focus) tab.focus();
    });
  }
  function featuredRefs() { return vRefs().filter(function(r) { return r.flagship; }); }
  function RefDisplay(r) {
    return '<p class="reference-place">' + h(r.place) + '</p>' +
      '<h3>' + h(r.title) + '</h3><dl class="flagship-rating"><div><dt>' + h(r.facts[0].k) +
      '</dt><dd>' + h(r.facts[0].v) + '</dd></div></dl><p class="flagship-scope">' + h(r.text) + '</p>' +
      '<a class="flagship-open" href="#project-' + r.id + '">' + h(T.refs.open) + '</a>';
  }
  function refImage(r, active) {
    return '<img class="flagship-image' + (active ? ' selected' : '') + '" src="' + esc(r.img.src) +
      '" srcset="' + esc(r.img.src.replace('.webp','-small.webp')) + ' 800w, ' + esc(r.img.src) + ' ' + r.img.w +
      'w" sizes="(max-width:760px) 100vw, (max-width:1280px) 80vw, 1080px" width="' + r.img.w + '" height="' + r.img.h +
      '" alt="' + h(r.img.alt) + '" aria-hidden="' + !active + '" loading="lazy" decoding="async">';
  }
  function RefSlider() {
    var list = featuredRefs();
    if (!list.length) return '';
    var i = Math.min(S.refIdx, list.length - 1), current = list[i];
    return '<section class="band refs" data-anchor="references"><div class="wrap">' +
      secHead(T.refs.eyebrow) + '<div class="flagship rv" id="refslider" data-sector="' + current.sector + '">' +
        '<div class="flagship-picker" role="group" aria-label="' + h(T.refs.choose) + '" style="--slot:'+ i +'">' +
          list.map(function(r,k) {
            return '<button type="button" data-act="ref" data-i="' + k + '" aria-pressed="' + (k === i) +
              '" aria-controls="ref-card" aria-label="' + h(C.ui.nav[r.sector]) + ' · ' + h(r.title) + '">' + h(C.ui.nav[r.sector]) + '</button>';
          }).join('') + '</div>' +
        '<div class="flagship-body"><div class="flagship-copy" id="ref-card" aria-live="polite">' + RefDisplay(current) + '</div>' +
        '<figure class="flagship-media"><a class="flagship-stage" href="#project-' + current.id + '" aria-label="' + h(current.title) + '">' +
          list.map(function(r,k) {return refImage(r, k === i);}).join('') + '</a>' +
          '<figcaption class="flagship-credit">' + credit(current.img,true) + '</figcaption></figure></div></div></div></section>';
  }
  function setRef(i) {
    var list = featuredRefs(), box = $('#refslider');
    if (!box || !list[i] || i === S.refIdx) return;
    var r = list[i], stage = $('.flagship-stage',box);
    S.refIdx = i;
    box.dataset.sector = r.sector;
    $('.flagship-picker',box).style.setProperty('--slot',i);
    $$('.flagship-picker button',box).forEach(function(b,k) { b.setAttribute('aria-pressed',String(i===k)); });
    $$('.flagship-image',box).forEach(function(im,k) {
      im.classList.toggle('selected',i===k);
      im.setAttribute('aria-hidden',String(i!==k));
    });
    stage.href='#project-'+r.id;stage.setAttribute('aria-label',t(r.title));
    $('.flagship-credit',box).innerHTML=credit(r.img,true);
    $('#ref-card',box).innerHTML=RefDisplay(r);
  }
  function warmImages(scope, selector) {
    var box = $(scope);
    if (!box) return;
    var go = function () { $$(selector, box).forEach(function (im) { im.loading = 'eager'; if (im.decode) im.decode().catch(function () {}); }); };
    if (!('IntersectionObserver' in window)) return go();
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); go(); }
    }, { rootMargin: '700px 0px' });
    io.observe(box);
  }
  function bindPhotoViewer() {
    var figures = $$('.gallery figure, .rd-original');
    function caption(figure) {
      var label = $('figcaption',figure);
      return label ? label.textContent : $('img',figure).alt || $('#page-title').textContent;
    }
    figures.forEach(function(figure, index) {
      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'gallery-open';
      trigger.setAttribute('aria-label', caption(figure));
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.addEventListener('click',function(){
        var labels = catalogueLabels[S.lang], current = index;
        var dialog = document.createElement('dialog');
        dialog.className = 'photo-viewer';
        dialog.setAttribute('aria-labelledby','photo-caption');
        dialog.innerHTML = '<form method="dialog"><button autofocus>' + productLabels[S.lang][1] + '</button></form>' +
          '<figure><img alt=""><figcaption id="photo-caption" aria-live="polite"></figcaption></figure>' +
          (figures.length > 1 ? '<div><button type="button">' + labels[4] + '</button><button type="button">' + labels[5] + '</button></div>' : '');
        function present(step) {
          current = (current + step + figures.length) % figures.length;
          var source = figures[current];
          $('img',dialog).src = $('img',source).src;
          $('figcaption',dialog).textContent = caption(source);
        }
        $$('div button',dialog).forEach(function(b,i){b.onclick = function(){present(i ? 1 : -1);};});
        dialog.onkeydown = function(e){
          if(e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); present(e.key === 'ArrowRight' ? 1 : -1); }
        };
        dialog.onclick = function(e){if(e.target === dialog) dialog.close();};
        dialog.onclose = function(){dialog.remove();};
        document.body.appendChild(dialog);
        present(0);
        dialog.showModal();
      });
      figure.appendChild(trigger);
    });
  }
  function bindGallery() {
    bindPhotoViewer();
    warmImages('[data-anchor="products"]', '[role="tabpanel"] img');
    var box = $('#refslider');
    if (!box) return;
    warmImages('#refslider', '.flagship-image');
    var stage = $('.flagship-stage',box), start = null, suppressClick = false;
    stage.addEventListener('touchstart',function(e) {
      suppressClick=false;
      start=e.touches.length===1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;
    },{passive:true});
    stage.addEventListener('touchcancel',function(){start=null;});
    stage.addEventListener('touchend',function(e) {
      if(!start || !e.changedTouches.length)return;
      var dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;
      if(Math.abs(dx)<45 || Math.abs(dx)<Math.abs(dy)*1.5)return;
      var n=featuredRefs().length;
      suppressClick=true;setRef((S.refIdx+(dx<0?1:-1)+n)%n);
    },{passive:true});
    stage.addEventListener('click',function(e) {
      if(suppressClick){e.preventDefault();e.stopPropagation();suppressClick=false;}
    });
    $('.flagship-picker',box).addEventListener('keydown',function(e) {
      var buttons=$$('button',this),target=buttons.indexOf(e.target);
      if(target<0 || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();target=e.key==='Home'?0:e.key==='End'?buttons.length-1:(target+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      setRef(target);buttons[target].focus();
    });
  }
  function Home() {
    return Hero() + LogoStrip() +
      '<section class="band" data-anchor="sectors"><div class="wrap">' +
        secHead(T.sectors.eyebrow) + SectorPanels() + '</div></section>' +
      RefSlider() + Showcase() +
      CtaPhoto(D.pageImg.cta, C.ui.discuss, T.cta.lead, '#dossier', C.ui.buildBrief, ' data-origin="header"',
        '<a class="btn btn-ghost" href="' + nativePage('studio') + '">' + phrase('Studio e pajisjeve','Equipment studio') + '</a>');
  }

  /* --------------------------------------------------------------- sectors */
  function relLine(c) {
    var P = C.partnersPage, rel = P.rel[c.relation];
    return '<p class="node-rel rel-' + c.relation + '"><span class="rel-mark" aria-hidden="true"></span>' +
      esc(c.status === 'approved' ? t(rel.approved) : t(P.proposed) + ': ' + t(rel.short)) + '</p>';
  }
  function PBlock(p, tag, wide) {
    var c = claimOf(p), im = p.card || p.hero; tag = tag || 'h3';
    return '<li class="pblock' + (wide ? ' pblock-wide' : '') + '"><div class="pblock-top"><div class="pblock-media media">' + pic(im, 'cover') + '</div>' +
      '<span class="pblock-logo' + (p.logo && p.logo.bg === 'dark' ? ' dark' : '') + '">' + logo(p) + '</span></div>' +
      '<div class="pblock-body"><' + tag + ' class="pblock-name"><a href="#partner-' + p.id + '">' + esc(p.name) + '</a>' + (c ? reviewTag(c) : '') + '</' + tag + '>' +
      '<p class="pblock-role">' + h(p.role) + '</p>' +
      '<p class="pblock-meta chips">' + (p.country ? '<span class="chip">' + h(p.country) + '</span>' : '') +
        (p.lines || []).map(function (l) { return '<span class="chip">' + esc(l.name) + '</span>'; }).join('') +
        (p.brands || []).map(function (l) { return '<span class="chip">' + esc(l.name) + '</span>'; }).join('') + '</p>' +
      '<span class="link-arrow">' + h(T.partner.profile) + '</span></div></li>';
  }
  function RCard(r, tag) {
    var p = partner(r.partner); tag = tag || 'h3';
    return '<li class="rcard" data-sector="' + r.sector + '"><div class="rcard-media">' + pic(r.img, 'cover') + '<span class="rcard-tags"><span class="t-sector">' + h(C.ui.nav[r.sector]) + '</span>' +
      (r.country ? '<span>' + h(r.country) + '</span>' : '') + '</span></div>' +
      (r.img.credit ? '<small class="reference-rights">' + esc(r.img.credit) + '</small>' : '') +
      '<div class="rcard-body"><p class="rcard-by">' + h(T.refs.by) + ' ' + esc(p.name) + '</p>' +
      '<' + tag + ' class="rcard-t"><a href="#project-' + r.id + '">' + h(r.title) + '</a></' + tag + '>' +
      (r.facts && r.facts.length ? '<p class="rcard-facts">' + r.facts.slice(0, 3).map(function (f) { return '<span>' + h(f.k) + ' <b>' + h(f.v) + '</b></span>'; }).join('') + '</p>' : '') +
      '</div></li>';
  }

  var settings = {
    newplant: 'catalog/kochendoerfer/hall.webp',
    modernization: 'manufacturers/kochendoerfer/kaplan-turbinen-1.webp',
    lighting: 'partners/atompoles.webp',
    cablerouting: 'partners/eurotray.webp',
    components: 'manufacturers/atomsteel/welding.webp'
  };
  function applicationChoice(sec, a, active) {
    var solar = solarApplications[a.id];
    var photo = solar ? solar.photo : settings[a.id];
    return '<button type="button" role="tab" id="app-' + sec.id + '-' + a.id + '" data-act="app" data-sector="' + sec.id +
      '" data-app="' + a.id + '" aria-controls="app-panel" aria-selected="' + active + '" tabindex="' + (active ? 0 : -1) + '">' +
      '<img class="setting-photo" src="' + window.ENX_BASE + 'assets/' + photo + '" alt="" loading="lazy">' +
      '<span class="app-label">' + h(solar ? solar.title : a.label) + '</span><span class="app-sub">' + h(a.sub) + '</span></button>';
  }
  function AppPanel(sec, app) {
    var P = C.sectorPage, html = '';
    if (app.journey && app.journey.stages) {
      html += '<h3 class="h3">' + h(app.journey.title) + '</h3><p class="panel-lead">' + h(app.journey.lead) + '</p><ol class="ladder">' +
        app.journey.stages.map(function (s, i) {
          return '<li><span class="ladder-t">' + h(find(C.stages, s.id).label) + '</span><span class="ladder-d">' + h(s.what) + '</span></li>';
        }).join('') + '</ol>';
    } else if (app.journey) {
      html += '<h3 class="h3">' + h(app.journey.title) + '</h3><p class="panel-lead">' + h(app.journey.lead) + '</p><div class="inventory">' +
        '<div><h4 class="mono-label">' + h(app.journey.haveTitle) + '</h4><ul class="ticks">' + app.journey.have.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div><h4 class="mono-label">' + h(app.journey.changeTitle) + '</h4><ul class="ticks">' + app.journey.change.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul></div></div>';
    } else {
      html += '<h3 class="h3">' + h(app.label) + '</h3><p class="panel-lead">' + h(app.note) + '</p>';
    }
    html += '<div class="ask-grid"><div><h4 class="mono-label">' + h(P.weAsk) + '</h4><ul class="plain">' +
      app.fields.filter(function (f) { return f !== 'notes'; }).map(function (f) { return '<li>' + h(C.askLabels[f]) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h4 class="mono-label">' + h(P.staysOpen) + '</h4><ul class="plain open">' +
      app.open.map(function (o) { return '<li>' + esc(cap(t(C.openPhrases[o]))) + '</li>'; }).join('') + '</ul></div></div>' +
      '<a class="btn btn-primary" href="' + dossierHref({ sector: sec.id, app: app.id }) + '" data-origin="sector" data-sector="' + sec.id + '">' + h(P.continueWith) + ': ' + h(app.label) + '</a>';
    return '<div class="application-guide">' + html + '</div>';
  }

  var solarApplications = {
    rooftop: { photo: 'manufacturers/solis/roof.webp', product: 'solis-gr3p',
      title: {sq:'Për shtëpi', en:'Residential'},
      use: {sq:'Inverteri trefazor lidh modulet e çatisë me instalimin elektrik të shtëpisë.', en:'The three-phase inverter connects the rooftop modules to the home’s electrical system.'} },
    commercial: { photo: 'manufacturers/solis/ci-roofs.webp', product: 'huawei-100ktl',
      title: {sq:'Biznes dhe industri', en:'Commercial & industrial'},
      use: {sq:'Inverter trefazor për prodhimin fotovoltaik në ndërtesat komerciale dhe industriale.', en:'A three-phase string inverter for solar generation on commercial and industrial sites.'} },
    utility: { photo: 'editorial/solar.webp', product: 'oneness-2v',
      title: {sq:'Parqe diellore', en:'Utility-scale'},
      use: {sq:'Strukturat prej çeliku mbajnë rreshtat e moduleve në impiantet fotovoltaike në tokë.', en:'Steel supports carry the rows of modules in a ground-mounted solar plant.'} }
  };
  var applicationNotes = {
    de: {
      rooftop: 'Der dreiphasige Wechselrichter verbindet die Dachmodule mit der elektrischen Anlage des Hauses.',
      commercial: 'Dreiphasiger Stringwechselrichter für Photovoltaikanlagen auf Gewerbe- und Industriegebäuden.',
      utility: 'Stahlkonstruktionen tragen die Modulreihen einer Photovoltaik-Freiflächenanlage.'
    },
    it: {
      rooftop: 'L’inverter trifase collega i moduli sul tetto all’impianto elettrico dell’abitazione.',
      commercial: 'Inverter di stringa trifase per impianti fotovoltaici su edifici commerciali e industriali.',
      utility: 'Le strutture in acciaio sostengono le file di moduli negli impianti fotovoltaici a terra.'
    },
    sr: {
      rooftop: 'Трофазни инвертер повезује кровне модуле са електричном инсталацијом куће.',
      commercial: 'Трофазни стринг инвертер за фотонапонске системе на пословним и индустријским објектима.',
      utility: 'Челични носачи држе редове модула у соларној електрани на земљи.'
    },
    mk: {
      rooftop: 'Трифазниот инвертер ги поврзува кровните модули со електричната инсталација на домот.',
      commercial: 'Трифазен стринг инвертер за фотоволтаични системи на деловни и индустриски објекти.',
      utility: 'Челичните носачи ги држат редовите модули во фотоволтаична централа на земја.'
    }
  };
  function solarProduct(app) {
    var setting = solarApplications[app.id];
    var item = find(D.products, setting.product);
    var supplier = partner(item.partner);
    var attribution = phrase('Nga katalogu i ', 'From the catalog of ');
    var buttonText = phrase('Përgatit dosjen', 'Prepare project dossier');
    return '<article class="solar-product"><figure class="solar-product-photo' + (item.fit === 'contain' ? ' isolated' : '') + '">' + pic(item.img, 'solar-object') + '</figure>' +
      '<div class="solar-product-details"><p class="solar-supplier">' + attribution + '<a href="#partner-' + supplier.id + '">' + esc(supplier.name) + '</a></p>' +
      '<h3>' + h(item.name) + '</h3><p>' + h(applicationNotes[S.lang]?.[app.id] || setting.use) + '</p><dl>' + item.specs.map(function(spec) {
        return '<div><dt>' + h(spec.k) + '</dt><dd>' + h(spec.v) + '</dd></div>';
      }).join('') + '</dl><div class="actions">' + pickButton(item) + '<a class="link-arrow" href="' +
      dossierHref({sector:'solar', app:app.id}) + '">' + buttonText + '</a></div></div></article>';
  }

  function chooseApplication(tab) {
    var id = tab.dataset.sector, sec = C.sectors[id], app = find(sec.apps,tab.dataset.app);
    if (!app || S.sectorApp[id] === app.id) return;
    S.sectorApp[id] = app.id;
    replaceRoute(id + '-' + app.id + '-uses');
    $$('[role="tab"]',tab.parentNode).forEach(function(button) {
      button.setAttribute('aria-selected',String(button === tab));
      button.tabIndex = button === tab ? 0 : -1;
    });
    var panel = $('#app-panel');
    panel.setAttribute('aria-labelledby',tab.id);
    panel.innerHTML = (id === 'solar' ? solarProduct(app) : '') + AppPanel(sec,app);
    $$('a[data-origin="sector"][data-sector="' + id + '"]').forEach(function(link) {
      link.setAttribute('href',dossierHref({sector:id,app:app.id}));
    });
  }
  function SectorPage(id) {
    var sec = C.sectors[id], P = C.sectorPage, W = T.sector, app = find(sec.apps, S.sectorApp[id]) || sec.apps[0];
    var im = D.sectorImg[id].hero, makers = vPartners(id), refs = vRefs(id), prods = vProducts(id);
    var index = [['uses', id === 'hydro' ? P.usesHydro : P.uses], ['products', W.products]];
    if (makers.length) index.push(['makers', W.makers]);
    if (refs.length) index.push(['refs', W.refs]);
    index.push(['include', W.include]);
    var cta = '<a class="btn btn-primary" href="' + dossierHref({ sector: id, app: app.id }) + '" data-origin="sector" data-sector="' + id + '">' + h(sec.cta) + '</a>';

    var uses = '<section data-anchor="uses">' + secHead(id === 'hydro' ? P.usesHydro : P.uses) +
      (sec.path ? '<ol class="path">' + sec.path.map(function (s, i) { return '<li><span class="path-t">' + h(s.t) + '</span><span class="path-d">' + h(s.d) + '</span></li>'; }).join('') + '</ol>' : '') +
      '<div class="apps apps-' + sec.apps.length + '" role="tablist" aria-label="' + h(sec.appQuestion) + '">' + sec.apps.map(function (a) {
        return applicationChoice(sec, a, a.id === app.id);
      }).join('') + '</div>' +
      '<div class="app-panel" id="app-panel" role="tabpanel" aria-labelledby="app-' + id + '-' + app.id + '">' + (id === 'solar' ? solarProduct(app) : '') + AppPanel(sec, app) + '</div>' +
      (sec.lens ? '<aside class="lens"><h3 class="h3">' + h(sec.lens.title) + '</h3><p>' + h(sec.lens.text) + '</p></aside>' : '') +
      '</section>';

    var products = '<section data-anchor="products">' + secHead(W.products) +
      sec.families.map(function (f) {
        var list = prods.filter(function (x) { return x.fam === f.id; });
        return '<div class="fam-row" id="fam-' + id + '-' + f.id + '"' + (id === 'solar' && f.id === 'storage' ? ' data-anchor="batteries"' : '') + '><div class="fam-head"><div><h3 class="h3">' + h(f.name) + '</h3><p>' + h(f.desc) + '</p></div>' +
          '<a class="link-arrow" href="' + dossierHref({ sector: id, fam: f.id }) + '" data-origin="family" data-sector="' + id + '" data-fam="' + f.id + '">' + h(P.addToDossier) + '</a></div>' +
          (list.length ? '<ul class="pgrid">' + list.map(function (x) { return ProductCard(x, 'h4'); }).join('') + '</ul>' : '') +
          '<p class="fam-mention"><span class="mono-label">' + h(P.mention) + '</span>' + h(f.mention) + '</p></div>';
      }).join('') + '</section>';

    var makersHtml = makers.length ? '<section data-anchor="makers">' + secHead(W.makers) +
      '<ul class="pblocks' + (makers.length === 1 ? ' pblocks-1' : makers.length === 2 || makers.length === 4 ? ' pblocks-2' : '') + '">' + makers.map(function (p) { return PBlock(p, 'h3', makers.length === 1); }).join('') + '</ul></section>' : '';

    var refsHtml = refs.length ? '<section data-anchor="refs">' + secHead(T.refs.eyebrow, '<a class="link-arrow" href="#projects-' + id + '">' + h(W.allRefs) + '</a>') +
      '<ul class="rgrid">' + refs.slice(0, 6).map(function (r) { return RCard(r); }).join('') + '</ul></section>' : '';

    var include = '<section data-anchor="include"><div class="include-v3"><div><span class="eyebrow">' + h(W.include) + '</span><h2 class="h2 h2-xl">' + h(P.include) + '</h2>' +
      '<p class="include-note">' + h(sec.include.note) + '</p></div><div><ul class="ticks">' +
      sec.include.items.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul><div class="actions">' + cta + '</div></div></div></section>';

    return '<section class="shero band-tint">' + pic(im, 'cover', true) + '<div class="wrap shero-in">' +
        '<div class="shero-copy"><p class="eyebrow">' + h(sec.name) + '</p>' +
          '<h1 class="display" id="page-title" tabindex="-1">' + h(sec.headline) + '</h1><p class="lead">' + h(sec.intro) + '</p>' +
          '<div class="actions">' + cta + '<a class="btn btn-ghost" href="#' + id + '-products">' + h(W.seeProducts) + '</a><a class="link-arrow" href="' + nativePage('installation-' + id) + '">' + (phrase('Eksploro instalimin', 'Explore the installation')) + '</a></div></div>' +
      '</div>' + credit(im) + '</section>' +
      '<nav class="anchorbar" aria-label="' + h(P.index) + '"><div class="wrap">' +
        index.map(function (x) { return '<a href="#' + id + '-' + x[0] + '">' + h(x[1]) + '</a>'; }).join('') +
        '<a class="btn btn-primary" href="' + dossierHref({ sector: id, app: app.id }) + '" data-origin="sector" data-sector="' + id + '">' + h(C.ui.buildBrief) + '</a></div></nav>' +
      '<div class="band"><div class="wrap sector-body-v3">' + uses + products + makersHtml + refsHtml + include + '</div></div>' +
      CtaPhoto(D.sectorImg[id].cta || D.pageImg.cta, P.ctaTitle, P.ctaText, dossierHref({ sector: id, app: app.id }), sec.cta, ' data-origin="sector" data-sector="' + id + '"');
  }

  /* ------------------------------------------------------------- dossier UI */
  function Sheet(m, mini) {
    var sh = C.dossier.sheet, T = mini ? 'p' : 'h2', H3 = mini ? 'p' : 'h3';
    var facts = m.facts.length
      ? '<dl class="sheet-facts">' + m.facts.map(function (f) { return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>'; }).join('') + '</dl>'
      : '<p class="sheet-empty">' + h(sh.empty) + '</p>';
    var open = m.open.length
      ? '<ul class="sheet-open">' + m.open.map(function (o) { return '<li>' + esc(cap(o)) + '</li>'; }).join('') + '</ul>'
      : '<p class="sheet-empty">' + h(sh.nothingOpen) + '</p>';
    return '<article class="sheet' + (mini ? ' sheet-mini' : '') + '"' + (mini ? '' : ' id="sheet"') + '>' +
      '<header class="sheet-head"><span class="sheet-brand">' + brandImage(false) + '</span><div class="sheet-title"><' + T + ' class="sheet-h">' + h(sh.title) + '</' + T + '><p class="sheet-sub">' + esc(m.sub) + '</p></div></header>' +
      '<dl class="sheet-meta"><div><dt>' + h(sh.status) + '</dt><dd>' + h(m.sample ? sh.sampleStatus : sh.draft) + '</dd></div>' +
      '<div><dt>' + h(sh.date) + '</dt><dd>' + esc(todayText()) + '</dd></div></dl>' +
      '<section><' + H3 + ' class="sheet-sec">' + h(sh.facts) + '</' + H3 + '>' + facts + '</section>' +
      (m.started ? '<section><' + H3 + ' class="sheet-sec">' + h(sh.open) + '</' + H3 + '>' + open + '</section>' : '') +
      '<footer class="sheet-foot">' + h(sh.foot) + '</footer></article>';
  }

  function radioCards(key, legend, items, value, cls) {
    return '<fieldset class="q"><legend>' + esc(legend) + '</legend><div class="cards ' + (cls || '') + '">' + items.map(function (it) {
      return '<label class="card-radio"><input type="radio" name="d-' + key + '" id="d-' + key + '-' + it.id + '" value="' + it.id + '" data-d="' + key + '"' + (value === it.id ? ' checked' : '') + '>' +
        '<span class="card-body"><span class="card-t">' + esc(it.label) + '</span>' + (it.sub && it.sub !== it.label ? '<span class="card-s">' + esc(it.sub) + '</span>' : '') + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function chips(key, legend, items, values) {
    return '<fieldset class="q"><legend>' + esc(legend) + '</legend><div class="chips">' + items.map(function (it) {
      return '<label class="chip"><input type="checkbox" id="d-' + key + '-' + it.id + '" value="' + it.id + '" data-d="' + key + '"' + (values.indexOf(it.id) >= 0 ? ' checked' : '') + '><span>' + esc(it.label) + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function textField(key, F, value, area) {
    var attrs = ' id="d-' + key + '" data-d="' + key + '" autocomplete="off"' + (F.ph ? ' placeholder="' + h(F.ph) + '"' : '');
    return '<div class="field"><label for="d-' + key + '">' + h(F.label) + '</label>' +
      (area ? '<textarea rows="3"' + attrs + '>' + esc(value) + '</textarea>' : '<input type="text"' + attrs + ' value="' + esc(value) + '">') + '</div>';
  }
  function selectField(key, F, options, value) {
    return '<div class="field"><label for="d-' + key + '">' + h(F.label) + '</label><select id="d-' + key + '" data-d="' + key + '">' +
      '<option value="">' + h(F.none) + '</option>' + options.map(function (o) { return '<option value="' + o.id + '"' + (o.id === value ? ' selected' : '') + '>' + h(o.label) + '</option>'; }).join('') +
      '</select></div>';
  }
  function fieldHTML(f, d, app) {
    var F = C.dossier.f;
    switch (f) {
      case 'location':
        var lk = d.sector === 'hydro' && app ? (app.id === 'modernization' ? 'locationPlant' : 'locationSite') : 'location';
        return textField('location', F[lk], d.common.location);
      case 'stage': return selectField('stage', F.stage, C.stages, d.common.stage);
      case 'size':
        var s = d.spec.solar;
        return '<div class="field"><label for="d-size">' + h(F.size.label) + '</label><div class="size-row">' +
          '<input type="text" inputmode="decimal" id="d-size" data-d="size" autocomplete="off" placeholder="' + h(F.size.ph) + '" value="' + esc(s.size) + '"' + (s.sizeUndefined ? ' disabled' : '') + '>' +
          '<select id="d-sizeUnit" data-d="sizeUnit" aria-label="' + h(F.size.unit) + '"' + (s.sizeUndefined ? ' disabled' : '') + '>' +
          ['kWp', 'MWp'].map(function (u) { return '<option' + (u === s.sizeUnit ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select></div>' +
          '<label class="check"><input type="checkbox" id="d-sizeUndefined" data-d="sizeUndefined"' + (s.sizeUndefined ? ' checked' : '') + '><span>' + h(F.size.undefined) + '</span></label></div>';
      case 'priorities': return chips('priorities', t(F.priorities.label), C.priorities.map(function (p) { return { id: p.id, label: t(p.label) }; }), d.common.priorities);
      case 'notes': return textField('notes', F.notes, d.common.notes, true);
      case 'existing': return textField('existing', F.existing, d.spec.hydro.existing, true);
      case 'replace': return chips('replace', t(F.replace.label), C.replaceOptions.map(function (p) { return { id: p.id, label: t(p.label) }; }), d.spec.hydro.replace);
      case 'goal': return textField('goal', F.goal, d.spec.hydro.goal);
      case 'quantity': return textField('quantity', F.quantity, d.spec.steel.quantity);
      case 'drawing': return textField('drawing', F.drawing, d.spec.steel.drawing);
      case 'lens': return selectField('lens', F.lens, C.lensOptions, d.spec.steel.lens);
    }
    return '';
  }

  function StepProject(d) {
    var D = C.dossier, sec = d.sector ? C.sectors[d.sector] : null;
    var html = radioCards('sector', t(D.q.sector), SECTORS.map(function (s) { return { id: s, label: t(C.ui.nav[s]), sub: t(C.sectors[s].name) }; }), d.sector, 'cards-3') +
      radioCards('intent', t(D.q.intent), C.intents.map(function (i) { return { id: i.id, label: t(i.label) }; }), d.intent, 'cards-3 cards-plain');
    if (sec) {
      html += radioCards('application', t(sec.appQuestion), sec.apps.map(function (a) { return { id: a.id, label: t(a.label), sub: t(a.sub) }; }), d.app[d.sector], 'cards-' + sec.apps.length) +
        chips('families', t(D.q.families), sec.families.map(function (f) { return { id: f.id, label: t(f.name) }; }), d.fam[d.sector]);
    } else {
      html += '<p class="hint">' + h(D.q.chooseSector) + '</p>';
    }
    if (!d.sample && equipment.length) {
      var selected = equipment.filter(function (id) { return !d.sector || window.ENX_ITEMS.sq[id].sector === d.sector; });
      if (selected.length) html += '<fieldset class="q picked-equipment"><legend>' + phrase('Pajisjet e zgjedhura', 'Selected equipment') +
        '</legend><ul>' + selected.map(function (id) {
          var item = window.ENX_ITEMS[S.lang === 'sq' ? 'sq' : 'en'][id];
          var name = i18n.translate(S.lang, item.name);
          return '<li><span>' + esc(name) + '</span> <button class="link-btn" type="button" data-act="remove-pick" data-id="' + esc(id) + '">' +
            phrase('Hiq nga dosja', 'Remove from dossier') + '<span class="vh"> ' + esc(name) + '</span></button></li>';
        }).join('') + '</ul></fieldset>';
    }
    return html + '<div class="step-nav"><button type="button" class="btn btn-primary" id="d-next" data-act="step" data-step="2">' + h(D.btn.next) + '</button></div>';
  }
  function StepDetails(d, m) {
    var D = C.dossier, app = currentApp(d);
    return '<h2 class="h3 step-title">' + h(D.q.details) + '</h2><p class="hint">' + h(d.sector ? D.q.detailsLead : D.q.needSector) + '</p>' +
      '<div class="fields">' + m.fields.map(function (f) { return fieldHTML(f, d, app); }).join('') + '</div>' +
      '<div class="step-nav"><button type="button" class="btn btn-outline" id="d-back" data-act="step" data-step="1">' + h(D.btn.back) + '</button>' +
      '<button type="button" class="btn btn-primary" id="d-next" data-act="step" data-step="3">' + h(D.btn.toReview) + '</button></div>';
  }
  function ReviewSummary(m) {
    var D = C.dossier, top = ['sector', 'intent', 'application', 'families', 'equipment'];
    var group = function (title, rows, step) {
      return '<div class="rev-group"><div class="rev-head"><h3 class="mono-label">' + h(title) + '</h3><button type="button" class="link-btn" id="d-edit-' + step + '" data-act="step" data-step="' + step + '">' + h(D.btn.edit) + '</button></div>' +
        (rows.length ? '<dl class="rev-list">' + rows.map(function (f) { return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>'; }).join('') + '</dl>' : '<p class="hint">' + h(D.nothingYet) + '</p>') + '</div>';
    };
    return group(D.reviewGroups.project, m.facts.filter(function (f) { return top.indexOf(f.k) >= 0; }), 1) +
      group(D.reviewGroups.details, m.facts.filter(function (f) { return top.indexOf(f.k) < 0; }), 2);
  }
  function CopyStatus() {
    var D = C.dossier;
    if (S.copyState === 'copied') return '<span class="ok">' + h(D.copied) + '</span>';
    if (S.copyState === 'failed') return '<span class="warn">' + h(D.copyFail) + '</span>';
    return '';
  }
  function StepReview(d, m) {
    var D = C.dossier;
    return '<h2 class="h3 step-title">' + h(D.reviewTitle) + '</h2><p class="done">' + h(D.done) + '</p>' +
      '<div id="review-summary">' + ReviewSummary(m) + '</div>' +
      '<div class="out-actions"><button type="button" class="btn btn-primary" id="d-copy" data-act="copy">' + h(D.btn.copy) + '</button>' +
        '<button type="button" class="btn btn-outline" data-act="download">' + (phrase('Shkarko (.txt)', 'Download (.txt)')) + '</button>' +
        (BUILD.print ? '<button type="button" class="btn btn-outline" id="d-print" data-act="print">' + h(D.btn.print) + '</button>' : '') + '</div>' +
      '<p class="hint">' + h(BUILD.print ? D.printNote : D.printUnavailable) + '</p>' +
      '<p class="copy-status" id="copy-status" role="status" aria-live="polite">' + CopyStatus() + '</p>' +
      '<details class="copy-details" id="copy-details"' + (S.copyState === 'failed' ? ' open' : '') + '><summary>' + h(D.copyText) + '</summary>' +
        '<textarea id="copy-text" readonly rows="10" aria-label="' + h(D.copyText) + '">' + esc(copyText()) + '</textarea></details>' +
      '<div class="step-nav"><button type="button" class="btn btn-outline" id="d-back" data-act="step" data-step="2">' + h(D.btn.back) + '</button>' +
      (d.sample ? '' : S.confirmReset
        ? '<span class="confirm">' + h(D.btn.confirmReset) + ' <button type="button" class="link-btn" id="d-reset-yes" data-act="reset-yes">' + h(D.btn.yes) + '</button> <button type="button" class="link-btn" id="d-reset-no" data-act="reset-no">' + h(D.btn.no) + '</button></span>'
        : '<button type="button" class="link-btn" id="d-reset" data-act="reset">' + h(D.btn.reset) + '</button>') + '</div>';
  }
  function Dossier() {
    var D = C.dossier, d = S.d, m = buildModel(d);
    var steps = '<ol class="steps" aria-label="' + h(D.stepsLabel) + '">' + D.steps.map(function (s, i) {
      var n = i + 1;
      return '<li><button type="button" id="d-step-' + n + '" data-act="step" data-step="' + n + '"' + (d.step === n ? ' aria-current="step"' : '') + '>' +
        '<span><span class="vh">' + h(D.stepWord) + ' ' + n + ': </span>' + h(s) + '</span></button></li>';
    }).join('') + '</ol>';
    var body = d.step === 1 ? StepProject(d) : d.step === 2 ? StepDetails(d, m) : StepReview(d, m);
    var sampleCtl = d.sample
      ? '<div class="sample-banner" role="status"><p><strong>' + h(C.ui.sample) + '.</strong> ' + h(D.sampleBanner) + ' <span class="sample-desc">' + h(D.sampleDesc) + '</span></p>' +
        '<button type="button" class="btn btn-outline btn-sm" id="d-remove-sample" data-act="remove-sample">' + h(D.btn.removeSample) + '</button></div>'
      : '<div class="sample-offer"><button type="button" class="btn btn-outline btn-sm" id="d-sample" data-act="sample">' + h(C.ui.trySample) + '</button>' +
        '<p>' + h(D.sampleHint) + ' ' + h(D.sampleDesc) + '</p></div>';
    return '<section class="band dossier"><div class="wrap">' +
      '<header class="dossier-head"><div><h1 class="display display-sm" id="page-title" tabindex="-1">' + h(D.title) + '</h1>' +
        '<p class="lead-sm">' + h(D.lead) + ' ' + h(D.privacy) + (d.sample || !draftStored ? '' : ' ' + esc(briefCopy[S.lang].saved)) + '</p></div>' + sampleCtl + '</header>' +
      '<div class="builder" data-step="' + d.step + '">' +
        '<div class="builder-form">' + steps + '<div class="step-body">' + body + '</div>' +
          (d.step < 3 ? '<p class="bar"><button type="button" class="link-btn" id="d-view" data-act="step" data-step="3">' + h(D.btn.viewDossier) + '</button></p>' : '') +
        '</div>' +
        '<aside class="builder-sheet" aria-label="' + h(D.sheet.title) + '"><div id="sheet-wrap">' + Sheet(m) + '</div></aside>' +
      '</div></div></section>';
  }
  /* Typing must not rebuild the form, so only the live parts are refreshed. */
  function updateLive() {
    var m = buildModel(S.d);
    var wrap = $('#sheet-wrap'); if (wrap) wrap.innerHTML = Sheet(m);
    var rev = $('#review-summary'); if (rev) rev.innerHTML = ReviewSummary(m);
    var ta = $('#copy-text'); if (ta) ta.value = copyText();
  }

  /* ------------------------------------------------------------ page hero */
  function PageHero(o) {
    return '<section class="shero band-tint' + (o.tall ? '' : ' shero-sm') + '">' + pic(o.img, 'cover', true) + '<div class="wrap shero-in">' +
      '<div class="shero-copy">' + (o.crumbs ? '<p class="crumbs">' + o.crumbs + '</p>' : '') +
        '<h1 class="display" id="page-title" tabindex="-1">' + o.title + '</h1>' + (o.lead ? '<p class="lead">' + o.lead + '</p>' : '') +
        (o.actions ? '<div class="actions">' + o.actions + '</div>' : '') + '</div>' +
      '<div class="shero-side">' + (o.side || '') + '</div></div>' + credit(o.img) + '</section>';
  }
  function heroFacts(rows) {
    rows = rows.filter(function (r) { return r[1] !== 0 && r[1] !== ''; });
    return rows.length ? '<dl class="shero-facts">' + rows.map(function (r) { return '<div><dt>' + h(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '';
  }
  function uniq(list) { return list.filter(function (x, i) { return x && list.indexOf(x) === i; }); }

  /* -------------------------------------------------------------- projects */
  function approvedProjects() { return C.projects.filter(function(p) { return p.status === 'approved' && !p.sample; }); }
  var directoryText = {
    sq:['Shihni instalimet dhe pajisjet që kanë furnizuar prodhuesit për secilin projekt.', 'Gjeni prodhuesin sipas sektorit, pajisjeve ose markës.', 'Kërko projekt, vend ose prodhues', 'Kërko prodhues ose markë', 'Nuk u gjet asnjë rezultat.'],
    en:['Explore manufacturers’ installations and the equipment supplied for each project.', 'Find manufacturers by sector, equipment or brand.', 'Search projects, places or suppliers', 'Search manufacturers or brands', 'No matches found.'],
    de:['Entdecken Sie Referenzprojekte der Hersteller und die jeweils eingesetzten Komponenten.', 'Finden Sie Hersteller nach Branche, Ausrüstung oder Marke.', 'Projekt, Ort oder Hersteller suchen', 'Hersteller oder Marke suchen', 'Keine Treffer.'],
    it:['Scopri le installazioni dei produttori e le apparecchiature fornite per ogni progetto.', 'Trova i produttori per settore, apparecchiatura o marchio.', 'Cerca progetto, località o produttore', 'Cerca produttore o marchio', 'Nessun risultato.'],
    sr:['Истражите референтне пројекте произвођача и опрему испоручену за сваки пројекат.', 'Пронађите произвођаче по сектору, опреми или бренду.', 'Претражите пројекте, места или произвођаче', 'Пронађите произвођача или бренд', 'Нема резултата.'],
    mk:['Погледнете ги проектите на производителите и опремата испорачана за секој проект.', 'Најдете производители според сектор, опрема или бренд.', 'Пребарајте проекти, места или производители', 'Најдете производител или бренд', 'Нема резултати.']
  };
  function bindDirectory() {
    var projects = S.route.name === 'projects';
    if (!projects && S.route.name !== 'partners') return;
    var before = $(projects ? '.filters' : '.partner-sector');
    if (!before) return;
    var copy = directoryText[S.lang], label = copy[projects ? 2 : 3];
    var clear = {sq:'Pastro kërkimin',en:'Clear search',de:'Suche löschen',it:'Cancella ricerca',sr:'Обриши претрагу',mk:'Исчисти пребарување'};
    var tools = document.createElement('div');
    tools.className = 'catalogue-tools directory-search';
    tools.innerHTML = '<label><span class="vh">' + label + '</span><input type="search" placeholder="' + label + '"></label>' +
      '<button type="button" hidden>' + clear[S.lang] + '</button><p role="status"></p>';
    before.before(tools);
    var input = $('input',tools), reset = $('button',tools);
    var rows = $$(projects ? '.rgrid .rcard' : '.partner-sector .pblock').map(function(el){
      var id = $('.rcard-t a,.pblock-name a',el).hash.replace(/^#(project|partner)-/,'');
      var data = projects ? find(vRefs(),id) : partner(id);
      var extra = projects ? [t(data.place),t(data.text)] :
        [t(C.ui.nav[data.sector])].concat(vProducts(data.sector).filter(function(x){return x.partner===id;}).map(function(x){return t(x.name);}));
      return {el:el,text:searchable([el.textContent].concat(extra).join(' '))};
    });
    function update() {
      var terms = searchable(input.value.trim()).split(/\s+/);
      reset.hidden = !input.value;
      rows.forEach(function(row){row.el.hidden = !terms.every(function(term){return row.text.includes(term);});});
      $$('.partner-sector').forEach(function(section){
        section.hidden = !$('.pblock:not([hidden])',section);
        $$('.brands-block',section).forEach(function(block){block.hidden=!!input.value;});
      });
      $('p',tools).textContent = rows.length && rows.every(function(row){return row.el.hidden;}) ? copy[4] : '';
      saveView({directorySearch:input.value});
      onScroll();
    }
    input.value = history.state && history.state.directorySearch || '';
    input.addEventListener('input',update);
    reset.addEventListener('click',function(){ input.value=''; update(); input.focus(); });
    if (input.value) update();
  }
  function Projects() {
    var P = C.projectsPage, W = T.projects, all = vRefs(), f = S.projFilter, ownProjects = approvedProjects();
    var shown = all.filter(function (r) { return f === 'all' || r.sector === f; });
    var head = PageHero({ img: D.pageImg.projects, title: h(C.ui.nav.projects), lead: esc(directoryText[S.lang][0]) });
    if (!all.length && !ownProjects.length) return head + '<section class="band"><div class="wrap"><p class="notice">' + h(P.publicEmpty) + '</p></div></section>';

    var filters = '<div class="filters" role="group" aria-label="' + h(P.filter) + '">' + ['all'].concat(SECTORS).map(function (k) {
      return '<button type="button" id="pf-' + k + '" data-act="filter" data-filter="' + k + '" aria-pressed="' + (f === k) + '">' + h(k === 'all' ? P.all : C.ui.nav[k]) + '</button>';
    }).join('') + '</div>';
    var refs = all.length ? '<section class="band" data-anchor="references"><div class="wrap">' + secHead(W.refsTitle) + '<div class="project-tools">' + filters + '</div>' +
      (shown.length ? '<ul class="rgrid">' + shown.map(function (r) { return RCard(r); }).join('') + '</ul>' : '<p class="notice">' + h(W.none) + '</p>') + '</div></section>' : '';

    var own = ownProjects.length ? '<section class="band band-paper" data-anchor="own"><div class="wrap">' + secHead(W.ownTitle) +
      '<ul class="own-list">' + ownProjects.map(function (p) {
        return '<li><a href="#project-' + p.id + '"><span class="mono-label">' + h(C.ui.nav[p.sector]) +
          '</span><span class="own-t">' + h(p.title) + '</span></a></li>';
      }).join('') + '</ul></div></section>' : '';
    return head + refs + own + CtaPhoto(D.pageImg.cta, W.similar, T.cta.lead, '#dossier', C.ui.buildBrief, ' data-origin="header"');
  }

  function RefDetail(r) {
    var W = T.projects, p = partner(r.partner), sec = C.sectors[r.sector];
    var row = function (label, value) { return value ? '<div><dt>' + h(label) + '</dt><dd>' + value + '</dd></div>' : ''; };
    var items = (r.products || []).map(function (id) { return find(D.products, id); }).filter(Boolean);
    var more = vRefs().filter(function (x) { return x.id !== r.id && (x.partner === r.partner || x.sector === r.sector); }).slice(0, 3);
    return '<section class="band page-head ref-head"><div class="wrap"><p><a class="link-arrow back" href="#projects' + (S.projFilter === 'all' ? '' : '-' + S.projFilter) + '">' + h(W.back) + '</a></p>' +
        '<p class="rcard-by">' + h(T.refs.by) + ' ' + esc(p.name) + ' · ' + h(C.ui.nav[r.sector]) + '</p>' +
        '<h1 class="display display-sm" id="page-title" tabindex="-1">' + h(r.title) + '</h1></div></section>' +
      '<section class="band band-tight"><div class="wrap rd-grid">' +
        '<div><figure class="rd-photo rd-original">' + pic(r.img, 'reference-original', true) + '</figure>' +
          '<p class="rd-credit">' + credit(r.img, true) + '</p>' +
          '<div class="rd-text"><p class="lead-sm">' + h(r.text) + '</p></div></div>' +
        '<aside class="pd-card"><h2 class="mono-label">' + h(W.facts) + '</h2><dl>' +
          row(W.maker, '<a href="#partner-' + p.id + '">' + esc(p.name) + '</a>') + row(W.place, h(r.place)) + row(W.sector, h(sec.name)) + row(W.year, r.year ? esc(r.year) : '') +
          (r.facts || []).map(function (x) { return row(x.k, h(x.v)); }).join('') + row(W.source, esc(r.host || '')) + '</dl>' +
          '<a class="link-arrow" href="#partner-' + p.id + '">' + h(W.makerProfile) + '</a></aside>' +
      '</div></section>' +
      (items.length ? '<section class="band band-paper"><div class="wrap">' + secHead(W.equipment) + '<ul class="pgrid">' + items.map(function (x) { return ProductCard(x); }).join('') + '</ul></div></section>' : '') +
      (more.length ? '<section class="band"><div class="wrap">' + secHead(W.more, '<a class="link-arrow" href="#projects">' + h(W.back) + '</a>') + '<ul class="rgrid">' + more.map(function (x) { return RCard(x); }).join('') + '</ul></div></section>' : '') +
      CtaPhoto(D.sectorImg[r.sector].cta, W.similar, '', dossierHref({ sector: r.sector }), sec.cta, ' data-origin="sector" data-sector="' + r.sector + '"');
  }

  /* The layout an Enextek project will use once one is verified. Until then it is shown as a labelled sample. */
  function Project(id) {
    var P = C.projectsPage, p = find(C.projects, id), sec = C.sectors[p.sector], G = C.caseGuide, L = P.labels;
    var slot = function (o) { return p.sample ? '<span class="slot">' + h(o) + '</span>' : h(o); };
    var row = function (label, value) { return '<div><dt>' + h(label) + '</dt><dd>' + value + '</dd></div>'; };
    return '<section class="band page-head"><div class="wrap"><p><a class="link-arrow back" href="#projects">' + h(P.back) + '</a></p>' +
        (p.sample ? '<p><span class="tag tag-sample">' + h(P.sampleTag) + '</span></p>' : '') +
        '<h1 class="display display-sm" id="page-title" tabindex="-1">' + h(p.title) + '</h1></div></section>' +
      '<section class="band band-tight"><div class="wrap case-layout">' +
        '<div class="case-main">' +
          '<figure class="plate plate-light">' + plateSvg(sec.scene, sec.sceneAlt) + '<figcaption><span>' + h(C.ui.plate) + '</span><span>' + h(C.ui.illustrative) + '</span></figcaption></figure>' +
          '<div class="narrative">' + [['need', G.need], ['scope', G.scope], ['outcome', G.outcome]].map(function (x) {
            return '<section><h2 class="h3">' + h(L[x[0]]) + '</h2><p>' + slot(p[x[0]] || x[1]) + '</p></section>';
          }).join('') + '</div>' +
        '</div>' +
        '<aside class="case-facts"><h2 class="mono-label">' + h(P.factsTitle) + '</h2><dl class="facts">' +
          row(L.sector, h(sec.name)) + row(L.location, slot(p.location || G.location)) + row(L.stageYear, slot(p.stageYear || G.stageYear)) +
          row(L.role, slot(p.role || G.role)) + row(L.others, slot(p.others || G.others)) + '</dl>' +
          '<h2 class="mono-label">' + h(L.metrics) + '</h2><ul class="metrics">' + p.metrics.map(function (m) {
            return '<li><span class="metric-v">' + (m.value ? esc(m.value) : '<span aria-hidden="true">–</span><span class="vh">' + h(P.metricSlot) + '</span>') + ' <span class="metric-u">' + h(m.unit) + '</span></span><span class="metric-w">' + h(m.what) + '</span></li>';
          }).join('') + '</ul><p class="hint">' + h(P.metricsNote) + '</p></aside>' +
      '</div></section>' +
      '<section class="band band-deep"><div class="wrap cta-band"><div><h2 class="h2">' + h(P.caseCta) + '</h2></div>' +
        '<a class="btn btn-primary" href="' + dossierHref({ sector: p.sector }) + '" data-origin="sector" data-sector="' + p.sector + '">' + h(sec.cta) + '</a></div></section>';
  }

  /* -------------------------------------------------------------- partners */
  function BrandRow(p) {
    if (!p.brands || !p.brands.length) return '';
    return '<div class="brands-block"><h3 class="mono-label">' + h(T.partner.brands) + ' · ' + h(T.partner.via) + ' ' + esc(p.name) + '</h3><ul class="brand-row">' + p.brands.map(function (x) {
      return '<li class="brand-badge">' + (x.img ? '<img src="' + esc(x.img.src) + '" width="' + x.img.w + '" height="' + x.img.h + '" alt="" loading="lazy" decoding="async">' : '') +
        '<b>' + esc(x.name) + '</b><span>' + h(x.note) + '</span></li>';
    }).join('') + '</ul><p class="hint">' + h(T.partner.brandsNote) + '</p></div>';
  }
  function Partners() {
    var P = C.partnersPage, W = T.partnersPage, list = vPartners();
    var head = PageHero({ img: D.pageImg.partners, title: h(C.ui.nav.partners), lead: esc(directoryText[S.lang][1]) });
    if (!list.length) return head + '<section class="band"><div class="wrap"><p class="notice">' + h(P.publicEmpty) + '</p></div></section>';
    var proposed = list.some(function (p) { var c = claimOf(p); return c && c.status === 'proposed'; });
    var legend = '<div class="legend-block"><h2 class="mono-label">' + h(W.legendTitle) + '</h2><ul class="legend-v3">' + ['partner', 'distribution', 'technology'].map(function (k) {
      return '<li class="rel-' + k + '"><strong><span class="rel-mark" aria-hidden="true"></span>' + h(P.rel[k].approved) + '</strong><span>' + h(P.rel[k].desc) + '</span></li>';
    }).join('') + '</ul></div>';
    var sectors = SECTORS.map(function (s) {
      var sec = C.sectors[s], ps = vPartners(s);
      if (!ps.length) return '';
      return '<section class="partner-sector" data-sector="' + s + '" data-anchor="' + s + '"><div class="partner-sector-head"><h2 class="h2 h2-xl">' + h(sec.name) + '</h2>' +
        '<a class="link-arrow" href="#' + s + '">' + h(sec.explore) + '</a></div>' +
        '<ul class="pblocks' + (ps.length === 1 ? ' pblocks-1' : ps.length === 2 || ps.length === 4 ? ' pblocks-2' : '') + '">' + ps.map(function (p) { return PBlock(p, 'h3', ps.length === 1); }).join('') + '</ul>' +
        ps.map(BrandRow).join('') + '</section>';
    }).join('');
    var directory = '<nav class="anchorbar directory" aria-label="' + h(C.ui.nav.partners) + '"><div class="wrap">' +
      SECTORS.filter(function(s){return vPartners(s).length;}).map(function(s) {
        return '<a data-sector="' + s + '" href="#partners-' + s + '">' + h(C.sectors[s].name) + '</a>';
      }).join('') + '</div></nav>';
    return head + directory + '<section class="band"><div class="wrap">' + (proposed ? '<p class="notice notice-review">' + h(P.reviewNotice) + '</p>' : '') + legend + sectors +
      '</div></section>' +
      CtaPhoto(D.pageImg.cta, T.cta.title, T.cta.lead, '#dossier', C.ui.buildBrief, ' data-origin="header"');
  }

  function PartnerPage(p) {
    var W = T.partner, c = claimOf(p), sec = C.sectors[p.sector], prods = D.products.filter(function (x) { return x.partner === p.id; }), refs = vRefs().filter(function (r) { return r.partner === p.id; });
    var fams = uniq(prods.map(function (x) { return x.fam; }));
    var others = vPartners(p.sector).filter(function (x) { return x.id !== p.id; }).slice(0, 3);
    var index = [['about', W.about]];
    if (prods.length) index.push(['products', W.products]);
    if (refs.length) index.push(['refs', W.references]);
    if (p.gallery && p.gallery.length) index.push(['gallery', W.gallery]);
    var cta = '<a class="btn btn-primary" href="' + dossierHref({ sector: p.sector }) + '" data-origin="sector" data-sector="' + p.sector + '">' + h(sec.cta) + '</a>';
    var row = function (label, value) { return value ? '<div><dt>' + h(label) + '</dt><dd>' + value + '</dd></div>' : ''; };
    var famName = function (id) { var f = find(sec.families, id); return f ? t(f.name) : id; };

    var about = '<section data-anchor="about"><div class="pd-grid"><div class="pd-about rv"><span class="eyebrow eyebrow-light">' + h(W.about) + (p.legal ? ' · ' + esc(p.legal) : '') + '</span>' +
        '<h2 class="h2 h2-xl">' + h(p.role) + '</h2>' + p.about.map(function (x) { return '<p>' + h(x) + '</p>'; }).join('') +
        (p.certs && p.certs.length ? '<div class="certs"><h3 class="mono-label">' + h(W.certs) + '</h3><p class="cert-row">' + p.certs.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</p></div>' : '') + '</div>' +
      '<aside class="pd-card rv"><span class="logo-plate' + (p.logo && p.logo.bg === 'dark' ? ' dark' : '') + '">' + logo(p) + '</span>' +
        '<h2 class="mono-label">' + h(W.card) + '</h2><dl>' + row(W.sector, '<a href="#' + p.sector + '">' + h(sec.name) + '</a>') + row(W.country, h(p.country)) +
        row(W.families, esc(uniq((p.families || []).concat(fams)).map(famName).join(', '))) +
        '</dl>' +
        (c ? '<div class="pd-rel"><h3 class="mono-label">' + h(W.relation) + '</h3>' + relLine(c) + (c.status === 'proposed' ? '<p class="hint">' + h(c.responsibility) + '</p>' : '') + '</div>' : '') +
        '<p class="hint">' + h(W.source) + ': ' + h(W.sourceNote) + '</p></aside></div>' +
      (p.facts && p.facts.length ? '<h3 class="vh">' + h(W.facts) + '</h3><ul class="facts-grid rv">' + p.facts.map(function (x) { return '<li><span class="stat-v">' + h(x.v) + '</span><span class="stat-l">' + h(x.l) + '</span></li>'; }).join('') + '</ul>' : '') +
      (p.lines && p.lines.length ? '<div class="brands-block"><h3 class="mono-label">' + h(W.lines) + '</h3><ul class="line-row">' + p.lines.map(function (x) {
        return '<li class="line-card">' + (x.logo ? '<span class="logo-plate"><img class="logo-img" src="' + esc(x.logo.src) + '" width="' + x.logo.w + '" height="' + x.logo.h + '" alt="" loading="lazy" decoding="async"></span>' : '') +
          '<div><b>' + esc(x.name) + '</b><p>' + h(x.note) + '</p>' + '</div></li>';
      }).join('') + '</ul></div>' : '') + BrandRow(p) + '</section>';

    var products = prods.length ? '<section data-anchor="products">' + secHead(W.products) +
      fams.map(function (f) {
        var list = prods.filter(function (x) { return x.fam === f; });
        return '<div class="fam-row"><div class="fam-head"><div><h3 class="h3">' + esc(famName(f)) + '</h3></div>' +
          '<a class="link-arrow" href="' + dossierHref({ sector: p.sector, fam: f }) + '" data-origin="family" data-sector="' + p.sector + '" data-fam="' + f + '">' + h(C.sectorPage.addToDossier) + '</a></div>' +
          '<ul class="pgrid">' + list.map(function (x) { return ProductCard(x, 'h4'); }).join('') + '</ul></div>';
      }).join('') + '<p class="hint">' + h(T.showcase.note) + '</p></section>' : '';

    var refsHtml = refs.length ? '<section data-anchor="refs">' + secHead(T.refs.eyebrow) +
      '<ul class="rgrid">' + refs.map(function (r) { return RCard(r); }).join('') + '</ul></section>' : '';

    var gallery = p.gallery && p.gallery.length ? '<section data-anchor="gallery">' + secHead(W.gallery) + '<div class="gallery rv">' + p.gallery.map(function (g) {
      return '<figure' + (g.size ? ' class="' + g.size + '"' : '') + '>' + pic(g.img, 'cover') + '<figcaption>' + h(g.cap) + '</figcaption></figure>';
    }).join('') + '</div><p class="rd-credit">' + credit(p.gallery[0].img, true) + '</p></section>' : '';

    var othersHtml = others.length ? '<section>' + secHead(W.others, '<a class="link-arrow" href="#partners">' + h(W.back) + '</a>') +
      '<ul class="pblocks' + (others.length === 2 ? ' pblocks-2' : others.length === 1 ? ' pblocks-1' : '') + '">' + others.map(function (x) { return PBlock(x, 'h3', others.length === 1); }).join('') + '</ul></section>' : '';

    return PageHero({ tall: true, img: p.hero,
        crumbs: '<a href="#partners">' + h(C.ui.nav.partners) + '</a><span aria-hidden="true">/</span><a href="#' + p.sector + '">' + h(C.ui.nav[p.sector]) + '</a>',
        title: esc(p.name) + (c ? reviewTag(c) : ''), lead: h(p.tagline),
        actions: cta + (prods.length ? '<a class="btn btn-ghost" href="#partner-' + p.id + '-products">' + h(T.sector.seeProducts) + '</a>' : ''),
        side: heroFacts([[W.country, t(p.country)]]) }) +
      '<nav class="anchorbar" aria-label="' + h(C.sectorPage.index) + '"><div class="wrap">' +
        index.map(function (x) { return '<a href="#partner-' + p.id + '-' + x[0] + '">' + h(x[1]) + '</a>'; }).join('') +
        '<a class="btn btn-primary" href="' + dossierHref({ sector: p.sector }) + '" data-origin="sector" data-sector="' + p.sector + '">' + h(C.ui.buildBrief) + '</a></div></nav>' +
      '<div class="band"><div class="wrap sector-body-v3">' + about + products + refsHtml + gallery + othersHtml + '</div></div>' +
      CtaPhoto(D.sectorImg[p.sector].cta, W.cta, W.ctaLead, dossierHref({ sector: p.sector }), sec.cta, ' data-origin="sector" data-sector="' + p.sector + '"');
  }

  /* ----------------------------------------------------------------- about */
  function About() {
    var A = C.about, W = T.about, pos = find(C.claims, 'positioning'), list = vPartners(), im = D.sectorImg.solar.panel;
    return PageHero({ img: D.pageImg.about, title: h(A.title), lead: h(C.ui.footer.tagline),
      actions:'<a class="btn btn-primary" href="' + nativePage('studio') + '">' + phrase('Studio e pajisjeve','Equipment studio') + '</a>' }) +
      '<section class="band band-paper"><div class="wrap split">' +
        '<div class="split-copy rv"><h2 class="h2 h2-xl">' + h(W.splitTitle) + '</h2>' +
          (visible(pos) ? '<p class="lead-sm">' + h(pos.copy) + reviewTag(pos) + '</p>' : '') + W.splitText.map(function (x) { return '<p>' + h(x) + '</p>'; }).join('') +
          '<div class="actions"><a class="btn btn-primary" href="#dossier" data-origin="header">' + h(C.ui.buildBrief) + '</a></div></div>' +
        (imgOk(im) ? '<figure class="split-media rv">' + pic(im, 'cover') + credit(im) + '</figure>' : '') +
      '</div></section>' +
      '<section class="band"><div class="wrap">' + secHead(T.sectors.eyebrow) + '<div class="mosaic rv">' + SECTORS.map(function (s) {
        var sec = C.sectors[s];
        return '<a href="#' + s + '">' + pic(D.sectorImg[s].hero, 'cover') + '<span>' + h(C.ui.nav[s]) + '</span></a>';
      }).join('') + '</div></div></section>' +
      (list.length ? '<section class="band band-paper"><div class="wrap">' + secHead(C.ui.nav.partners, '<a class="link-arrow" href="#partners">' + h(T.cta.partners) + '</a>') +
        '<ul class="plates rv">' + list.map(function (p) {
          return '<li><a href="#partner-' + p.id + '"><span class="logo-plate' + (p.logo && p.logo.bg === 'dark' ? ' dark' : '') + '">' + logo(p) + '</span><span class="plate-name">' + esc(p.name) + '</span><span class="plate-role">' + h(C.ui.nav[p.sector]) + '</span></a></li>';
        }).join('') + '</ul></div></section>' : '') +
      CtaPhoto(D.pageImg.cta, C.ui.discuss, '', '#contact', C.ui.discuss, '', '<a class="btn btn-ghost" href="#partners">' + h(T.cta.partners) + '</a>');
  }

  /* --------------------------------------------------------------- contact */
  function Contact() {
    return PageHero({
      img: D.pageImg.contact,
      title: h(C.contact.title),
      lead: esc(briefCopy[S.lang].intro),
      actions: '<a class="btn btn-primary" href="#dossier" data-origin="contact">' + h(C.ui.buildBrief) + '</a>' +
        '<a class="btn btn-ghost" href="#dossier-sample">' + h(C.ui.trySample) + '</a>'
    }) + '<section class="band"><div class="wrap">' + secHead(T.sectors.eyebrow) + SectorPanels() + '</div></section>';
  }

  /* ---------------------------------------------------------------- review */
  function Review() {
    var R = C.review, W = T.review;
    return '<section class="band page-head"><div class="wrap"><p class="eyebrow eyebrow-light">' + h(C.ui.forReview) + '</p><h1 class="display display-sm" id="page-title" tabindex="-1">' + h(R.title) + '</h1><p class="lead-sm">' + h(R.lead) + '</p></div></section>' +
      '<section class="band band-tight"><div class="wrap">' +
        '<h2 class="h2">' + h(R.decisionsTitle) + '</h2><ol class="decisions">' + R.decisions.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ol>' +
        '<h2 class="h2">' + h(R.checklistTitle) + '</h2><ol class="checklist">' + R.checklist.map(function (x, i) {
          return '<li><span class="cl-t">' + h(x.t) + '</span><span class="cl-d">' + h(x.d) + '</span></li>';
        }).join('') + '</ol>' +
        '<h2 class="h2">' + h(W.mediaTitle) + '</h2><p class="block-lead">' + h(W.mediaLead) + '</p>' +
        '<div class="table-scroll" tabindex="0" role="region" aria-label="' + h(W.mediaTitle) + '"><table class="claims media-table"><thead><tr>' +
          ['company', 'logo', 'photos', 'products', 'refs', 'permission'].map(function (k) { return '<th scope="col">' + h(W.cols[k]) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          D.partners.map(function (p) {
            var n = mediaCount(p);
            return '<tr><td><a href="#partner-' + p.id + '">' + esc(p.name) + '</a></td><td>' + (p.logo ? '1' : '0') + ((p.lines || []).length ? ' + ' + p.lines.length : '') + '</td><td>' + n.photos + '</td><td>' + n.products + '</td><td>' + n.refs + '</td>' +
              '<td><span class="status status-proposed">' + h(W.pending) + '</span></td></tr>';
          }).join('') + '</tbody></table></div>' +
        '<h2 class="h2">' + h(R.claimsTitle) + '</h2><p class="block-lead">' + h(R.claimsLead) + '</p>' +
        '<div class="table-scroll" tabindex="0" role="region" aria-label="' + h(R.claimsTitle) + '"><table class="claims"><thead><tr>' +
          ['claim', 'sector', 'company', 'responsibility', 'source', 'status'].map(function (k) { return '<th scope="col">' + h(R.cols[k]) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          C.claims.map(function (c) {
            return '<tr><td><span class="mono-label">' + h(R.typeLabels[c.type]) + '</span>' + h(c.copy) + '</td><td>' + (c.sector === 'all' ? h(R.allSectors) : h(C.ui.nav[c.sector])) + '</td><td>' + esc(c.company) + '</td>' +
              '<td>' + h(c.responsibility) + '</td><td>' + esc(c.source) + '</td><td><span class="status status-' + c.status + '">' + h(R.status[c.status]) + '</span></td></tr>';
          }).join('') + '</tbody></table></div>' +
      '</div></section>';
  }
  /* how many of a company's pictures the demo uses, for the permission table */
  function mediaCount(p) {
    var seen = {}, add = function (im) { if (im && im.src && im.by === p.id) seen[im.src] = 1; };
    add(p.hero); add(p.card); (p.gallery || []).forEach(function (g) { add(g.img); });
    D.hero.forEach(function (x) { add(x.img); });
    SECTORS.forEach(function (s) { var x = D.sectorImg[s]; add(x.panel); add(x.hero); add(x.cta); });
    Object.keys(D.pageImg).forEach(function (k) { add(D.pageImg[k]); });
    var prods = D.products.filter(function (x) { return x.partner === p.id; }), refs = D.references.filter(function (x) { return x.partner === p.id; });
    prods.forEach(function (x) { add(x.img); }); refs.forEach(function (x) { add(x.img); });
    return { photos: Object.keys(seen).length, products: prods.length, refs: refs.length };
  }

  /* ---------------------------------------------------------------- render */
  function pageTitle() {
    var r = S.route, N = C.ui.nav;
    if (SECTORS.indexOf(r.name) >= 0) return t(C.sectors[r.name].name);
    if (r.name === 'project') return t((r.ref || find(C.projects, r.projectId)).title);
    if (r.name === 'partner') return r.partner.name;
    if (r.name === 'review') return t(C.review.title);
    if (r.name === 'home') return t(C.home.h1);
    return t(N[r.name]);
  }
  function Page() {
    var r = S.route;
    if (SECTORS.indexOf(r.name) >= 0) return SectorPage(r.name);
    switch (r.name) {
      case 'dossier': return Dossier();
      case 'projects': return Projects();
      case 'project': return r.ref ? RefDetail(r.ref) : Project(r.projectId);
      case 'partner': return PartnerPage(r.partner);
      case 'partners': return Partners();
      case 'about': return About();
      case 'contact': return Contact();
      case 'review': return Review();
    }
    return Home();
  }
  function render(opts) {
    var viewer = document.querySelector('dialog[open]');
    if (viewer) viewer.close();
    opts = opts || {};
    var keepId = opts.keepFocus && document.activeElement ? document.activeElement.id : null;
    document.documentElement.lang = S.lang;
    document.body.className = 'route-' + S.route.name + (HERO_ROUTES[S.route.name] ? ' has-hero' : '') + (BUILD.preview ? ' is-preview' : '');
    document.body.dataset.sector = S.route.partner?.sector || S.route.ref?.sector || S.route.name;
    $('#skip').textContent = t(C.ui.skip);
    var hd = $('#site-header'); hd.innerHTML = Header(); hd.classList.toggle('menu-open', S.menuOpen);
    window.EnextekFlight.unmount();
    window.EnextekSectorMotion?.unmount();
    trackSection = null;
    $('#main').innerHTML = Page();
    $$('.shero, .cta-photo').forEach(function (section) {
      var lines = document.createElement('canvas');
      lines.className = 'sector-lines';
      lines.setAttribute('aria-hidden', 'true');
      lines.width = 1500;
      lines.height = 540;
      section.prepend(lines);
      window.EnextekFlight.drawSky(lines, document.body.dataset.sector);
    });
    if (S.route.name === 'steel' || S.route.name === 'hydro') {
      window.EnextekSectorMotion?.mount(S.route.name, window.EnextekFlight.motionLabels(S.lang));
    }
    syncPicks();
    bindCatalogue();
    bindDirectory();
    bindPageIndex();
    bindScrollScenes();
    if (S.route.name === 'home') window.EnextekFlight.mount($('#hero'));
    $('#site-footer').innerHTML = Footer();
    window.EnextekMark?.mount();
    document.title = pageTitle() + ' · Enextek';
    var description = $('meta[name="description"]');
    var summary = $('#main .shero-copy .lead, #main .rd-text p, #main .dossier-head .lead-sm, #main .pd-about p');
    if (description) description.content = (summary ? summary.textContent : t(C.home.lead)).slice(0,220);
    if (keepId) { var el = document.getElementById(keepId); if (el) el.focus({ preventScroll: true }); }
    if (opts.keepFocus) revealAll(); else revealCheck();
    onScroll(); bindGallery();
  }

  /* Blocks marked .rv fade in as they come into view. Without motion, or on a re-render in place, they are simply shown. */
  var REVEAL = !REDUCED;
  if (REVEAL) document.documentElement.classList.add('js-reveal');
  function revealAll() { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }
  var revealIO = REVEAL && 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function revealCheck() {
    if (!REVEAL) return;
    if (revealIO) { revealIO.disconnect(); $$('.rv:not(.in)').forEach(function (el) { revealIO.observe(el); }); return; }
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    $$('.rv:not(.in)').forEach(function (el) { if (el.getBoundingClientRect().top < vh * 0.94) el.classList.add('in'); });
  }
  // Use the same scroll frame as the page index. Measure only the fixed frames,
  // never the images moving inside them. A route or filter rebuild replaces the list.
  var scrollScenes = [], motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  function bindScrollScenes() {
    scrollScenes = [];
    if (!['projects','project','partners','partner'].includes(S.route.name)) return;
    $$('#main :is(.shero,.cta-photo,.rcard,.pblock,.partner-sector,.gallery figure,.legend-v3,.sec-head)').forEach(function (el) {
      var kind = el.matches('.shero') ? 'hero' :
        el.matches('.rcard,.pblock,.cta-photo,figure') ? 'photo' : 'heading';
      var media = el.matches('.rcard,.pblock') ? $('.rcard-media,.pblock-media',el) : null;
      scrollScenes.push({ el:el, kind:kind, media:media });
    });
  }
  function updateScrollScenes() {
    if (!scrollScenes.length || motionPreference.matches) return;
    var height = window.innerHeight, top = $('#site-header').getBoundingClientRect().bottom;
    var clamp = function (value) { return Math.min(1,Math.max(0,value)); };
    scrollScenes.forEach(function (scene) {
      var box = scene.el.getBoundingClientRect();
      var parent = scene.media && scene.el.offsetParent;
      var start = parent ? parent.getBoundingClientRect().top + scene.el.offsetTop : box.top;
      var distance = height - start;
      // A small left-to-right offset separates cards in a row without a timed delay.
      var offset = scene.kind === 'photo' ? box.left / innerWidth * Math.min(70,height * .09) : 0;
      var entrance = clamp((distance - offset) / Math.min(height * .32,220));
      scene.enter = Math.round((1 - Math.pow(1 - entrance, 3)) * 1000) / 1000;
      // Start the logo and the light on the seam as the photo's lower edge
      // enters the viewport, accounting for the wide single-partner layout.
      if (scene.media) {
        var visible = clamp((distance - scene.media.offsetHeight + 52) / Math.min(180,height * .24));
        scene.reveal = Math.round(visible * visible * (3 - 2 * visible) * 1000) / 1000;
      }
      if (scene.kind === 'hero') scene.travel = clamp((top - box.top) / box.height);
      if (scene.kind === 'photo') scene.travel = clamp(distance / (height - top + box.height));
    });
    scrollScenes.forEach(function (scene) {
      if (scene.travel != null) {
        var travel = Math.round(scene.travel * 1000) / 1000;
        if (travel !== scene.lastTravel) scene.el.style.setProperty('--travel',travel);
        scene.lastTravel = travel;
      }
      if (scene.enter !== scene.lastEnter) scene.el.style.setProperty('--arrive',scene.enter);
      scene.lastEnter = scene.enter;
      if (scene.reveal !== scene.lastReveal) scene.el.style.setProperty('--seam',scene.reveal);
      scene.lastReveal = scene.reveal;
    });
  }
  motionPreference.addEventListener('change',updateScrollScenes);
  var trackSection, scrollTick = false;
  function onScroll() {
    var hd = $('#site-header'); if (hd) hd.classList.toggle('scrolled', (window.pageYOffset || 0) > 12);
    if (trackSection) trackSection();
    updateScrollScenes();
    if (!revealIO) revealCheck();
  }
  window.addEventListener('scroll', function () {
    if (scrollTick) return; scrollTick = true;
    (window.requestAnimationFrame || setTimeout)(function () { scrollTick = false; onScroll(); });
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('beforeprint', revealAll);

  /* ---------------------------------------------------------------- events */
  function setSector(d, s) { d.sector = s; autoHydro(d); }

  function briefError(el, message) {
    var container = el.closest('fieldset,.field');
    var warning = $('#brief-warning') || document.createElement('p');
    warning.id = 'brief-warning';
    warning.className = 'field-error';
    warning.setAttribute('role', 'alert');
    warning.textContent = message;
    container.appendChild(warning);
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', warning.id);
    el.focus({ preventScroll: true });
    scrollToEl(container);
  }
  function validateStep(next) {
    var d = S.d;
    if (next > 1 && !d.sector) {
      briefError($('#d-sector-solar'), t(C.dossier.q.needSector));
      return false;
    }
    if (next === 3 && d.sector === 'solar' && currentApp(d) && !validSize(d.spec.solar)) {
      if (d.step !== 2) { d.step = 2; render(); }
      briefError($('#d-size'), briefCopy[S.lang].size);
      return false;
    }
    return true;
  }
  function clearPrefill() {
    S.lastPrefill = 'dossier';
    try { history.replaceState(null, '', '#dossier'); } catch (err) { /* Embedded viewer. */ }
    S.route = parse('#dossier');
    S.confirmReset = false;
    S.copyState = '';
  }
  /* The sticky header covers the top of the viewport, so scrolling to an element has to clear it. */
  /* everything that stays pinned to the top: the header and, on pages that have one, the page index bar */
  function stickyH() { var hd = $('#site-header'), bar = $('.anchorbar'); return (hd ? hd.offsetHeight : 0) + (bar ? bar.offsetHeight : 0); }
  function scrollToEl(el) { window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - stickyH() - 16)); }

  /* Without the async clipboard (older browsers, some embedded viewers) copy from the visible text box.
     On success the box is put back as it was; on failure it stays open and selected for a manual copy. */
  function fallbackCopy() {
    try {
      var det = $('#copy-details'), ta = $('#copy-text'), wasOpen = det.open;
      det.open = true; ta.focus(); ta.select();
      var done = document.execCommand('copy');
      if (done) { ta.setSelectionRange(0, 0); det.open = wasOpen; focusId('d-copy'); }
      return done;
    } catch (e) { return false; }
  }
  function copyDone(ok) {
    S.copyState = ok ? 'copied' : 'failed';
    var st = $('#copy-status'); if (st) st.innerHTML = CopyStatus();
    if (!ok) { var det = $('#copy-details'), ta = $('#copy-text'); if (det && ta) { det.open = true; ta.focus(); ta.select(); } }
  }
  function doCopy() {
    var text = copyText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { copyDone(true); }, function () { copyDone(fallbackCopy()); });
    } else copyDone(fallbackCopy());
  }

  document.addEventListener('click', function (e) {
    if (S.menuOpen && !e.target.closest('#nav,#menu-btn')) setMenu(false);
    if (e.target.closest('#skip')) { e.preventDefault(); var m = $('#main'); m.focus({ preventScroll: true }); m.scrollIntoView(); return; }
    var origin = e.target.closest('a[data-origin]');
    if (origin) S.pendingOrigin = { type: origin.dataset.origin, sector: origin.dataset.sector, fam: origin.dataset.fam, intent: origin.dataset.intent };
    /* In-page links are routed here rather than left to the browser, so they behave the same from a
       file, from a server and inside an embedding viewer. Modified clicks keep their browser meaning. */
    var link = e.target.closest('a[href^="#"]');
    if (link && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault(); go(link.getAttribute('href')); return;
    }
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, d = S.d;
    if (act === 'inspect-product') { showProduct(el); return; }
    if(act==='pick'){changePick(el.dataset.id);return;}
    if(act==='download'){
      var url=URL.createObjectURL(new Blob(['\uFEFF'+copyText()],{type:'text/plain;charset=utf-8'}));
      var link=document.createElement('a');link.href=url;link.download='Enextek-'+(phrase('Dosja', 'Dossier'))+'.txt';
      document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},3000);return;
    }
    switch (act) {
      case 'lang':
        if (!Object.hasOwn(i18n.names, el.dataset.lang)) return;
        S.lang = el.dataset.lang;
        try { var localeUrl = new URL(location.href); localeUrl.searchParams.set('lang', S.lang); history.replaceState(history.state, '', localeUrl); } catch(err) {}
        try { sessionStorage.setItem('enx-lang', S.lang); } catch (err) { /* storage blocked */ }
        render(); focusId('locale-trigger'); break;
      case 'menu': setMenu(!S.menuOpen); break;
      case 'show': setShow(el.dataset.sector, false); break;
      case 'ref': setRef(+el.dataset.i); break;
      case 'app': chooseApplication(el); break;
      case 'filter':
        S.projFilter = el.dataset.filter;
        replaceRoute('projects' + (S.projFilter === 'all' ? '' : '-' + S.projFilter));
        render({ keepFocus: true }); break;
      case 'step':
        if (!validateStep(+el.dataset.step)) return;
        d.step = +el.dataset.step; S.copyState = ''; S.confirmReset = false; saveDraft(); render();
        var st = $('#d-step-' + d.step); if (st) st.focus({ preventScroll: true });
        var b = $('.builder'); if (b && b.getBoundingClientRect().top < stickyH()) scrollToEl(b);
        break;
      case 'remove-pick':
        readEquipment();
        toggle(equipment, el.dataset.id, false);
        storeEquipment(); render();
        var first = $('.picked-equipment button') || $('#d-next');
        first.focus();
        break;
      case 'sample': loadSample(); S.copyState = ''; S.confirmReset = false; render(); focusId('d-remove-sample'); break;
      case 'remove-sample': removeSample(); clearPrefill(); saveDraft(); render(); focusId('d-sample'); break;
      case 'copy': doCopy(); break;
      case 'print': window.print(); break;
      case 'reset': S.confirmReset = true; render(); focusId('d-reset-no'); break;
      case 'reset-no': S.confirmReset = false; render(); focusId('d-reset'); break;
      case 'reset-yes':
        if (!S.d.sample) {
          readEquipment();
          equipment = equipment.filter(function(id){return S.d.sector && window.ENX_ITEMS.sq[id].sector !== S.d.sector;});
          storeEquipment();
        }
        S.d = newDossier(); S.dBackup = null; clearPrefill();
        try { sessionStorage.removeItem(draftKey); } catch (err) { /* Memory only. */ }
        render(); focusId('d-step-1'); scrollToEl($('.builder')); break;
    }
  });
  function focusId(id) { var el = document.getElementById(id); if (el) el.focus({ preventScroll: true }); }

  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-d]');
    if (!el) return;
    var k = el.dataset.d, d = S.d;
    if (TEXT_FIELDS[k]) return;
    switch (k) {
      case 'sector': setSector(d, el.value); break;
      case 'intent': d.intent = el.value; autoHydro(d); break;
      case 'application': d.app[d.sector] = el.value; break;
      case 'families': toggle(d.fam[d.sector], el.value, el.checked); break;
      case 'stage': d.common.stage = el.value; break;
      case 'priorities': toggle(d.common.priorities, el.value, el.checked); break;
      case 'replace': toggle(d.spec.hydro.replace, el.value, el.checked); break;
      case 'sizeUnit': d.spec.solar.sizeUnit = el.value; break;
      case 'sizeUndefined': d.spec.solar.sizeUndefined = el.checked; break;
      case 'lens': d.spec.steel.lens = el.value; break;
      default: return;
    }
    saveDraft(); render({ keepFocus: true });
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-d]');
    if (!el || !TEXT_FIELDS[el.dataset.d]) return;
    setText(S.d, el.dataset.d, el.value);
    if (el.id === 'd-size' && validSize(S.d.spec.solar) && $('#brief-warning')) {
      $('#brief-warning').remove();
      el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
    }
    saveDraft();
    updateLive();
  });

  /* arrow keys inside tab lists */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.menuOpen) { setMenu(false); focusId('menu-btn'); return; }
    var tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    var dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    var tabs = $$('[role="tab"]', tab.parentNode), next = tabs[(tabs.indexOf(tab) + dir + tabs.length) % tabs.length];
    if (next.dataset.act === 'show') setShow(next.dataset.sector, true);
    else { chooseApplication(next); focusId(next.id); }
  });

  function replaceRoute(raw) {
    S.route = parse(raw);
    try { history.replaceState(history.state, '', '#' + raw); } catch (err) {}
  }
  function go(hash) {
    var target = '#' + String(hash).replace(/^#/, '');
    try { if (location.hash !== target) history.pushState(null, '', target); }
    catch (err) { try { location.hash = target; } catch (err2) { /* URL cannot change here; the page still does */ } }
    navigate(false, target);
  }
  /* Back, forward and hand-edited addresses. Both events can fire for one change, so skip repeats. */
  var pageLanguage = document.documentElement.lang;
  function onUrlChange() {
    var requested = new URLSearchParams(location.search).get('lang');
    var lang = Object.hasOwn(i18n.names, requested) ? requested : pageLanguage;
    if (lang === S.lang && parse(location.hash).raw === S.route.raw) return;
    S.lang = lang;
    navigate(false);
  }
  window.addEventListener('hashchange', onUrlChange);
  window.addEventListener('popstate', onUrlChange);
  var previousRoute = location.hash.slice(1).split('/');
  var alias = '';
  if (previousRoute[0] === 'sector' && SECTORS.includes(previousRoute[1])) alias = previousRoute[1];
  if (previousRoute[0] === 'directory') alias = 'partners';
  if (previousRoute[0] === 'partner' && previousRoute[1]) {
    var groups = {'koch-de':'kochendoerfer','koch-tr':'kochendoerfer',atompoles:'atomsteel',eurotray:'cemesan'};
    alias = 'partner-' + (groups[previousRoute[1]] || previousRoute[1]);
  }
  navigate(true, alias || location.hash);
})();
