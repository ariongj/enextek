/*
 * Enextek demo: structured SQ/EN content.
 * Every visible string lives here as a { sq, en } pair, so the two languages cannot drift.
 * Claims about Enextek, its partners and its projects sit in `claims` with a status:
 *   proposed  shown only in the private preview, labelled "for review"
 *   approved  shown everywhere
 *   hidden    never shown
 */
(function (root) {
  'use strict';
  var b = function (sq, en) { return { sq: sq, en: en }; };

  var ui = {
    skip: b('Kalo te përmbajtja', 'Skip to content'),
    brandHome: b('Enextek, ballina', 'Enextek, home'),
    preview: b('Parapamje private · draft për shqyrtim · nuk është publikuar', 'Private preview · draft for review · not launched'),
    previewLink: b('Lista e miratimit', 'Approval list'),
    menu: b('Menyja', 'Menu'),
    language: b('Gjuha', 'Language'),
    mainNav: b('Navigimi kryesor', 'Main navigation'),
    sectorNav: b('Sektorët', 'Sectors'),
    illustrative: b('Pamje ilustruese', 'Illustrative view'),
    plate: b('Fleta', 'Plate'),
    forReview: b('Për shqyrtim', 'For review'),
    sample: b('Shembull', 'Sample'),
    discuss: b('Diskuto projektin', 'Discuss your project'),
    buildBrief: b('Përgatit kërkesën', 'Build a project brief'),
    trySample: b('Provoje me shembull', 'Try it with a sample'),
    opensNewTab: b('hapet në skedë të re', 'opens in a new tab'),
    nav: {
      solar: b('Solar', 'Solar'), hydro: b('Hidro', 'Hydro'), steel: b('Çelik', 'Steel'),
      projects: b('Projektet', 'Projects'), partners: b('Partnerët', 'Partners'),
      about: b('Rreth nesh', 'About'), contact: b('Kontakt', 'Contact'),
      dossier: b('Dosja e projektit', 'Project dossier'), home: b('Ballina', 'Home')
    },
    footer: {
      tagline: b('Energji diellore, hidroenergji dhe sisteme çeliku.', 'Solar energy, hydropower and steel systems.'),
      sectors: b('Sektorët', 'Sectors'),
      company: b('Kompania', 'Company'),
      enquiry: b('Kërkesa', 'Enquiry'),
      demo: b('Prezantim privat.', 'Private presentation.'),
      rights: b('© 2026 Enextek', '© 2026 Enextek')
    },
    noscript: b(
      'Kjo demo përdor JavaScript për dosjen e projektit dhe për ndërrimin e gjuhës. Aktivizojeni për ta parë të plotë.',
      'This demo uses JavaScript for the project dossier and the language switch. Turn it on to see all of it.'
    )
  };

  /* ---------- shared vocabularies ---------- */
  var intents = [
    { id: 'plan', label: b('Po planifikoj një projekt', "I'm planning a project"), fact: b('Planifikim projekti', 'Planning a project'),
      desc: b('Kemi një ide ose një studim dhe duam ta strukturojmë kërkesën.', 'We have an idea or a study and want to structure the request.') },
    { id: 'equip', label: b('Po kërkoj pajisje', "I'm looking for equipment"), fact: b('Kërkesë për pajisje', 'Looking for equipment'),
      desc: b('E dimë çfarë na duhet dhe kërkojmë ofertë për pajisje.', 'We know what we need and want a quotation for equipment.') },
    { id: 'modernize', label: b('Po modernizoj një impiant', "I'm modernizing a plant"), fact: b('Modernizim impianti', 'Modernizing a plant'),
      desc: b('Kemi një impiant ekzistues dhe duam ta përmirësojmë.', 'We have an existing plant and want to improve it.') }
  ];

  var stages = [
    { id: 'idea', label: b('Ide fillestare', 'Initial idea') },
    { id: 'feasibility', label: b('Fizibilitet', 'Feasibility') },
    { id: 'design', label: b('Projektim', 'Design') },
    { id: 'procurement', label: b('Prokurim', 'Procurement') },
    { id: 'construction', label: b('Ndërtim', 'Construction') }
  ];

  var priorities = [
    { id: 'budget', label: b('Buxheti', 'Budget') },
    { id: 'schedule', label: b('Afati', 'Schedule') },
    { id: 'quality', label: b('Cilësia dhe jetëgjatësia', 'Quality and service life') },
    { id: 'docs', label: b('Dokumentacioni teknik', 'Technical documentation') },
    { id: 'support', label: b('Mbështetja teknike', 'Technical support') }
  ];

  var replaceOptions = [
    { id: 'turbine', label: b('Turbina', 'Turbine') },
    { id: 'generator', label: b('Gjeneratori', 'Generator') },
    { id: 'control', label: b('Sistemi i kontrollit', 'Control system') },
    { id: 'hydromech', label: b('Pajisjet hidromekanike', 'Hydromechanical equipment') }
  ];

  var lensOptions = [
    { id: 'standard', label: b('Produkt standard', 'Standard product') },
    { id: 'project', label: b('Sipas projektit', 'Project-specific') },
    { id: 'unsure', label: b('Nuk e di ende', 'Not sure yet') }
  ];

  /* What a sector page says it will ask. Keys match the dossier fields. */
  var askLabels = {
    location: b('Vendndodhja', 'Location'),
    stage: b('Faza e projektit', 'Project stage'),
    size: b('Madhësia e përafërt, nëse dihet', 'Approximate size, if known'),
    priorities: b('Prioritetet', 'Priorities'),
    existing: b('Pajisjet ekzistuese', 'Existing equipment'),
    replace: b('Çfarë doni të zëvendësoni ose përmirësoni', 'What you want to replace or improve'),
    goal: b('Çfarë doni të arrini', 'What you want to achieve'),
    quantity: b('Sasia', 'Quantity'),
    drawing: b('Referenca e vizatimit, nëse ka', 'Drawing reference, if any'),
    lens: b('Standard apo sipas projektit', 'Standard or project-specific')
  };

  /* Phrases for the "to be clarified" line. Lower case, they are joined into one sentence. */
  var openPhrases = {
    sector: b('sektori', 'the sector'),
    application: b('aplikimi', 'the application'),
    location: b('vendndodhja', 'the location'),
    stage: b('faza e projektit', 'the project stage'),
    size: b('madhësia e përafërt', 'the approximate size'),
    roofType: b('lloji dhe përmasat e çatisë', 'the roof type and dimensions'),
    roofArea: b('përmasat e çatisë', 'the roof dimensions'),
    timeline: b('afati', 'the timeline'),
    storage: b('nëse ruajtja e energjisë është pjesë e kërkesës', 'whether energy storage is part of the request'),
    storageCap: b('kapaciteti i ruajtjes në kWh ose MWh', 'the storage capacity in kWh or MWh'),
    landStatus: b('statusi i tokës', 'the land status'),
    gridStatus: b('statusi i lidhjes në rrjet', 'the grid connection status'),
    headFlow: b('të dhënat për rënien dhe prurjen', 'the head and flow data'),
    permits: b('statusi i lejeve', 'the permit status'),
    existing: b('pajisjet ekzistuese', 'the existing equipment'),
    replace: b('çfarë do të zëvendësohet ose përmirësohet', 'what is to be replaced or improved'),
    commissionYear: b('viti i vënies në punë', 'the year of commissioning'),
    documentation: b('dokumentacioni teknik ekzistues', 'the existing technical documentation'),
    outage: b('periudha e mundshme e ndalesës', 'the possible outage window'),
    quantity: b('sasia', 'the quantity'),
    drawing: b('referenca e vizatimit', 'the drawing reference'),
    lens: b('nëse kërkohet produkt standard apo sipas projektit', 'whether a standard or a project-specific product is needed'),
    heights: b('lartësitë e shtyllave', 'the pole heights'),
    finish: b('mbrojtja e sipërfaqes', 'the surface protection'),
    routeLength: b('gjatësia e trasës', 'the route length'),
    loads: b('ngarkesa e kabllove', 'the cable load'),
    drawingRev: b('revizioni i vizatimit', 'the drawing revision'),
    tolerances: b('tolerancat dhe mbrojtja e sipërfaqes', 'the tolerances and surface protection')
  };

  /* ---------- sectors ---------- */
  var sectors = {
    solar: {
      id: 'solar', num: '01', scene: 0,
      name: b('Energji diellore', 'Solar energy'),
      headline: b('Nga çatia te parku diellor.', 'From rooftop to solar park.'),
      heroLine: b('Nga çatia te parku diellor: module, montim, inverterë dhe ruajtje.', 'From rooftop to solar park: modules, mounting, inverters and storage.'),
      explore: b('Eksploro energjinë diellore', 'Explore solar'),
      intro: b(
        'Kërkesa për një çati nuk është e njëjtë me atë për një park diellor. Zgjidhni aplikimin dhe shihni çfarë na duhet për ta shqyrtuar kërkesën tuaj.',
        'A request for a rooftop is not the same as one for a solar park. Choose the application and see what we need in order to review your request.'
      ),
      sceneAlt: b('Ilustrim: tre rreshta modulesh fotovoltaike me hije të gjata, të parë nga lart.', 'Illustration: three rows of PV modules casting long shadows, seen from above.'),
      appQuestion: b('Cili është aplikimi?', 'What is the application?'),
      usesTitle: b('Niseni nga aplikimi', 'Start with the application'),
      usesLead: b('Aplikimi përcakton çfarë ju pyesim. Jo më shumë se sa i duhet një shqyrtimi të parë.', 'The application decides what we ask. No more than a first review needs.'),
      apps: [
        { id: 'rooftop', label: b('Çati', 'Rooftop'), sub: b('Shtëpi dhe objekte të vogla', 'Homes and small buildings'),
          dossierLabel: b('Çati (shtëpi dhe objekte të vogla)', 'Rooftop (homes and small buildings)'),
          fields: ['location', 'stage', 'size', 'priorities', 'notes'], key: ['location', 'stage', 'size'],
          open: ['roofType', 'timeline', 'storage'],
          note: b('Për një çati mjaftojnë pak të dhëna për të nisur. Lloji dhe përmasat e çatisë mbeten si pyetje e hapur në dosje.', 'A rooftop needs only a few facts to begin. Roof type and dimensions stay in the dossier as an open question.') },
        { id: 'commercial', label: b('Komercial dhe industrial', 'Commercial & industrial'), sub: b('Çatia e një objekti afarist ose prodhues', 'The roof of a business or production building'),
          dossierLabel: b('Komercial dhe industrial (çati)', 'Commercial & industrial (rooftop)'),
          fields: ['location', 'stage', 'size', 'priorities', 'notes'], key: ['location', 'stage', 'size'],
          open: ['roofArea', 'timeline', 'storage'],
          note: b('Për një objekt komercial pyesim vetëm për fazën, madhësinë e përafërt nëse dihet, vendndodhjen dhe prioritetet.', 'For a commercial building we ask only for the stage, the approximate size if known, the location and your priorities.') },
        { id: 'utility', label: b('Park diellor', 'Utility-scale'), sub: b('Impiante në tokë, në shkallë të madhe', 'Ground-mounted plants at large scale'),
          dossierLabel: b('Park diellor (në tokë)', 'Utility-scale (ground-mounted)'),
          fields: ['location', 'stage', 'size', 'priorities', 'notes'], key: ['location', 'stage', 'size'],
          open: ['landStatus', 'timeline', 'gridStatus'],
          note: b('Për një park diellor, statusi i tokës dhe i lidhjes në rrjet janë pyetje të hapura që i shënojmë, jo premtime që i japim.', 'For a solar park, land status and grid connection are open questions we record, not promises we make.') }
      ],
      families: [
        { id: 'modules', name: b('Module fotovoltaike', 'PV modules'),
          desc: b('Modulet për çati dhe për impiante në tokë.', 'Modules for rooftops and ground-mounted plants.'),
          mention: b('Aplikimin dhe madhësinë e përafërt, nëse dihet.', 'The application and the approximate size, if known.') },
        { id: 'mounting', name: b('Montim në çati dhe në tokë', 'Roof and ground mounting'),
          desc: b('Strukturat që mbajnë modulet, sipas çatisë ose terrenit.', 'The structures that carry the modules, by roof or terrain.'),
          mention: b('Llojin e çatisë ose të terrenit.', 'The roof type or the terrain.') },
        { id: 'inverters', name: b('Inverterë të lidhur në rrjet dhe hibridë', 'Grid-tied and hybrid inverters'),
          desc: b('Shndërrimi i energjisë dhe monitorimi i impiantit.', 'Power conversion and plant monitoring.'),
          mention: b('Nëse planifikoni ruajtje të energjisë.', 'Whether you plan energy storage.') },
        { id: 'storage', name: b('Ruajtje e energjisë me bateri', 'Battery storage'),
          desc: b('Bateri për objekte dhe për impiante.', 'Batteries for buildings and for plants.'),
          mention: b('Kapacitetin në kWh ose MWh, nëse dihet.', 'The capacity in kWh or MWh, if known.') },
        { id: 'substations', name: b('Nënstacione dhe pajisje elektrike', 'Substations and electrical equipment'),
          desc: b('Pajisjet elektrike ndërmjet impiantit dhe pikës së lidhjes.', 'The electrical equipment between the plant and the connection point.'),
          mention: b('Nivelin e tensionit, nëse dihet.', 'The voltage level, if known.') }
      ],
      include: {
        items: [
          b('Aplikimin: çati, komercial dhe industrial, ose park diellor.', 'The application: rooftop, commercial & industrial, or utility-scale.'),
          b('Fazën e projektit: ide, fizibilitet, projektim, prokurim ose ndërtim.', 'The project stage: idea, feasibility, design, procurement or construction.'),
          b('Madhësinë e përafërt në kWp ose MWp, vetëm nëse e dini.', 'The approximate size in kWp or MWp, only if you know it.'),
          b('Vendndodhjen dhe çfarë ka përparësi për ju.', 'The location and what matters most to you.')
        ],
        note: b(
          'Kjo faqe nuk bën dimensionim dhe nuk premton kursime, prodhim energjie ose lidhje në rrjet. Këto vijnë vetëm pas shqyrtimit të kërkesës.',
          'This page does no sizing and promises no savings, energy yield or grid connection. Those follow only after your request is reviewed.'
        )
      },
      cta: b('Përgatit kërkesën për solar', 'Build a solar brief')
    },

    hydro: {
      id: 'hydro', num: '02', scene: 1,
      name: b('Hidroenergji', 'Hydropower'),
      headline: b('Impiant i ri apo modernizim?', 'New plant or modernization?'),
      heroLine: b('Impiant i ri apo modernizim: turbina dhe paketa elektromekanike.', 'New plant or modernization: turbines and electromechanical packages.'),
      explore: b('Eksploro hidroenergjinë', 'Explore hydropower'),
      intro: b(
        'Dy rrugë që nisen nga pyetje të ndryshme. Për një impiant të ri na duhet terreni dhe faza. Për një modernizim na duhen pajisjet ekzistuese dhe çfarë doni të ndryshoni.',
        'Two routes that begin with different questions. For a new plant we need the site and the stage. For a modernization we need the existing equipment and what you want to change.'
      ),
      sceneAlt: b('Ilustrim: profili i një terreni hidroenergjetik, nga rezervuari te salla e turbinave.', 'Illustration: the profile of a hydro site, from the reservoir to the turbine hall.'),
      appQuestion: b('Impiant i ri apo modernizim?', 'New plant or modernization?'),
      usesTitle: b('Dy rrugë, jo dy skeda', 'Two routes, not two tabs'),
      usesLead: b('Zgjedhja juaj ndryshon pyetjet e dosjes. Nuk ndryshon dhe nuk rekomandon pajisje.', 'Your choice changes the questions in the dossier. It does not change or recommend equipment.'),
      apps: [
        { id: 'newplant', label: b('Impiant i ri', 'New plant'), sub: b('Nga terreni te projekti', 'From site to project'),
          dossierLabel: b('Impiant i ri', 'New plant'),
          fields: ['location', 'stage', 'notes'], key: ['location', 'stage'],
          open: ['headFlow', 'permits', 'timeline'],
          journey: {
            title: b('Ku ndodhet projekti sot?', 'Where does the project stand today?'),
            lead: b('Për një impiant të ri pyesim për terrenin dhe për fazën aktuale. Secila fazë sjell të dhëna të tjera në dosje.', 'For a new plant we ask about the site and the current stage. Each stage brings different information into the dossier.'),
            stages: [
              { id: 'idea', what: b('Vendndodhja e terrenit dhe çfarë dihet për rrjedhën ujore.', 'The site location and what is known about the watercourse.') },
              { id: 'feasibility', what: b('Studimet ose matjet që keni tashmë.', 'The studies or measurements you already have.') },
              { id: 'design', what: b('Projekti ekzistues dhe çfarë mbetet për t’u përcaktuar.', 'The existing design and what remains to be defined.') },
              { id: 'procurement', what: b('Pajisjet për të cilat kërkoni ofertë.', 'The equipment you are requesting a quotation for.') },
              { id: 'construction', what: b('Çfarë është kontraktuar dhe çfarë mungon ende.', 'What is contracted and what is still missing.') }
            ]
          } },
        { id: 'modernization', label: b('Modernizim', 'Modernization'), sub: b('Një impiant që punon tashmë', 'A plant already in operation'),
          dossierLabel: b('Modernizim', 'Modernization'),
          fields: ['location', 'existing', 'replace', 'goal', 'notes'], key: ['location', 'existing', 'replace'],
          open: ['commissionYear', 'documentation', 'outage'],
          journey: {
            title: b('Çfarë ka sot impianti dhe çfarë doni të ndryshoni?', 'What does the plant have today, and what do you want to change?'),
            lead: b('Një modernizim niset nga ajo që ekziston. Pa këto dy përgjigje nuk ka çfarë të shqyrtohet.', 'A modernization starts from what exists. Without these two answers there is nothing to review.'),
            haveTitle: b('Çfarë ekziston', 'What exists'),
            have: [
              b('Lloji i turbinës, nëse dihet: Kaplan, Francis ose Pelton.', 'The turbine type, if known: Kaplan, Francis or Pelton.'),
              b('Prodhuesi dhe viti i vënies në punë, nëse dihen.', 'The manufacturer and year of commissioning, if known.'),
              b('Gjendja e gjeneratorit dhe e sistemit të kontrollit.', 'The condition of the generator and the control system.')
            ],
            changeTitle: b('Çfarë doni të ndryshoni', 'What you want to change'),
            change: [
              b('Çfarë doni të zëvendësoni: turbinën, gjeneratorin, kontrollin ose pajisjet hidromekanike.', 'What you want to replace: turbine, generator, controls or hydromechanical equipment.'),
              b('Çfarë doni të përmirësoni dhe pse.', 'What you want to improve, and why.')
            ]
          } }
      ],
      families: [
        { id: 'turbines', name: b('Turbina', 'Turbines'),
          desc: b('Kaplan, Francis dhe Pelton. Llojin e përcakton terreni, jo kjo faqe.', 'Kaplan, Francis and Pelton. The site decides the type, not this page.'),
          mention: b('Llojin ekzistues, nëse është modernizim.', 'The existing type, if this is a modernization.') },
        { id: 'electromechanical', name: b('Paketa elektromekanike', 'Electromechanical packages'),
          desc: b('Turbina, gjeneratori dhe sistemi i kontrollit si një paketë.', 'Turbine, generator and control system as one package.'),
          mention: b('Cilat pjesë të paketës ju duhen.', 'Which parts of the package you need.') },
        { id: 'refurbishment', name: b('Rehabilitim', 'Refurbishment'),
          desc: b('Punime në pajisjet ekzistuese të një impianti.', "Work on a plant's existing equipment."),
          mention: b('Pajisjet ekzistuese dhe çfarë doni të ndryshoni.', 'The existing equipment and what you want to change.') }
      ],
      include: {
        items: [
          b('Nëse është impiant i ri ose modernizim.', 'Whether it is a new plant or a modernization.'),
          b('Për impiant të ri: vendndodhjen e terrenit dhe fazën aktuale.', 'For a new plant: the site location and the current stage.'),
          b('Për modernizim: pajisjet ekzistuese dhe çfarë doni të zëvendësoni ose përmirësoni.', 'For a modernization: the existing equipment and what you want to replace or improve.')
        ],
        note: b(
          'Kjo faqe nuk dimensionon dhe nuk rekomandon turbinë. Zgjedhja e pajisjeve vjen vetëm pas shqyrtimit të të dhënave të terrenit.',
          'This page does not size or recommend a turbine. Equipment selection follows only after the site data is reviewed.'
        )
      },
      cta: b('Përgatit kërkesën për hidro', 'Build a hydro brief')
    },

    steel: {
      id: 'steel', num: '03', scene: 2,
      name: b('Sisteme çeliku', 'Steel systems'),
      headline: b('Nga vizatimi te kërkesa për ofertë.', 'From drawing to request for quotation.'),
      heroLine: b('Nga vizatimi te kërkesa për ofertë: shtylla, fabrikim dhe trasa kabllore.', 'From drawing to request for quotation: poles, fabrication and cable routing.'),
      explore: b('Eksploro sistemet e çelikut', 'Explore steel systems'),
      intro: b(
        'Një kërkesë për çelik niset nga aplikimi, sasia dhe vizatimi. Me këto tri të qarta, kërkesa mund të shqyrtohet.',
        'A steel request starts from the application, the quantity and the drawing. With those three clear, the request can be reviewed.'
      ),
      sceneAlt: b('Ilustrim: detaj i një lidhjeje çeliku me bulona dhe pllakë bazamenti.', 'Illustration: detail of a bolted steel connection and a base plate.'),
      appQuestion: b('Cili është aplikimi?', 'What is the application?'),
      usesTitle: b('Për çfarë përdoret çeliku?', 'What is the steel for?'),
      usesLead: b('Aplikimi vendos çfarë mbetet për t’u sqaruar. Tri pyetjet bazë janë të njëjta: sasia, vizatimi dhe lloji i produktit.', 'The application decides what remains to be clarified. The three basic questions stay the same: quantity, drawing and product type.'),
      path: [
        { t: b('Vizatimi', 'The drawing'), d: b('Referenca ose revizioni që e përshkruan elementin.', 'The reference or revision that describes the element.') },
        { t: b('Sasia', 'The quantity'), d: b('Sa copë ose sa metra, edhe si vlerë e përafërt.', 'How many pieces or metres, even as an approximate figure.') },
        { t: b('Kërkesa për ofertë', 'The request for quotation'), d: b('Një faqe me të dhënat dhe me pyetjet e hapura.', 'One page with the facts and the open questions.') }
      ],
      apps: [
        { id: 'lighting', label: b('Ndriçim dhe hapësira publike', 'Lighting and public spaces'), sub: b('Shtylla dhe direkë për rrugë, sheshe dhe terrene', 'Poles and masts for roads, squares and grounds'),
          dossierLabel: b('Ndriçim dhe hapësira publike', 'Lighting and public spaces'),
          fields: ['location', 'stage', 'quantity', 'drawing', 'lens', 'notes'], key: ['location', 'quantity', 'drawing', 'lens'],
          open: ['heights', 'finish', 'timeline'],
          note: b('Për shtyllat, lartësitë dhe mbrojtja e sipërfaqes mbeten si pyetje e hapur në dosje.', 'For poles, the heights and the surface protection stay in the dossier as open questions.') },
        { id: 'cablerouting', label: b('Trasa kabllore', 'Cable routing'), sub: b('Kanalina, shkallë dhe mbajtëse për kabllo', 'Trays, ladders and supports for cables'),
          dossierLabel: b('Trasa kabllore', 'Cable routing'),
          fields: ['location', 'stage', 'quantity', 'drawing', 'lens', 'notes'], key: ['location', 'quantity', 'drawing', 'lens'],
          open: ['routeLength', 'loads', 'timeline'],
          note: b('Për trasat kabllore, gjatësia e trasës dhe ngarkesa e kabllove mbeten si pyetje e hapur në dosje.', 'For cable routes, the route length and the cable load stay in the dossier as open questions.') },
        { id: 'components', label: b('Komponentë çeliku sipas projektit', 'Engineered steel components'), sub: b('Elemente të fabrikuara sipas vizatimit', 'Elements fabricated to drawing'),
          dossierLabel: b('Komponentë çeliku sipas projektit', 'Engineered steel components'),
          fields: ['location', 'stage', 'quantity', 'drawing', 'lens', 'notes'], key: ['location', 'quantity', 'drawing', 'lens'],
          open: ['drawingRev', 'tolerances', 'timeline'],
          note: b('Për komponentët sipas projektit, revizioni i vizatimit dhe tolerancat mbeten si pyetje e hapur në dosje.', 'For engineered components, the drawing revision and the tolerances stay in the dossier as open questions.') }
      ],
      lens: {
        title: b('Standard apo sipas projektit?', 'Standard or project-specific?'),
        text: b(
          'Një pyetje që ia vlen ta shënoni në kërkesë: a mjafton një produkt standard, apo duhet prodhim sipas vizatimit? Është pyetje për t’u sqaruar, jo garanci për stok ose për prodhim.',
          'A question worth recording in your request: is a standard product enough, or is fabrication to drawing needed? It is a question to clarify, not a guarantee of stock or manufacture.'
        )
      },
      families: [
        { id: 'poles', implies: 'lighting', name: b('Shtylla dhe direkë', 'Poles and masts'),
          desc: b('Për ndriçim, hapësira publike dhe linja.', 'For lighting, public spaces and lines.'),
          mention: b('Sasinë dhe lartësinë, nëse dihen.', 'The quantity and the height, if known.') },
        { id: 'fabrication', implies: 'components', name: b('Fabrikim çeliku', 'Steel fabrication'),
          desc: b('Elemente dhe konstruksione sipas vizatimit.', 'Elements and structures made to drawing.'),
          mention: b('Referencën e vizatimit.', 'The drawing reference.') },
        { id: 'trays', implies: 'cablerouting', name: b('Kanalina dhe shkallë kabllore', 'Cable trays and ladders'),
          desc: b('Bartja e kabllove në objekte dhe në impiante.', 'Carrying cables in buildings and plants.'),
          mention: b('Gjatësinë e përafërt të trasës.', 'The approximate route length.') },
        { id: 'supports', name: b('Mbajtëse dhe elemente montimi', 'Supports and mountings'),
          desc: b('Elementet që i fiksojnë trasat dhe pajisjet.', 'The elements that fix routes and equipment in place.'),
          mention: b('Ku montohen dhe çfarë mbajnë.', 'Where they are fixed and what they carry.') }
      ],
      include: {
        items: [
          b('Aplikimin: ndriçim dhe hapësira publike, trasa kabllore ose komponentë sipas projektit.', 'The application: lighting and public spaces, cable routing or engineered components.'),
          b('Sasinë, në copë ose në metra.', 'The quantity, in pieces or in metres.'),
          b('Referencën e vizatimit, nëse ka.', 'The drawing reference, if there is one.'),
          b('Nëse kërkoni produkt standard apo prodhim sipas projektit.', 'Whether you need a standard product or project-specific fabrication.')
        ],
        note: b(
          'Kjo faqe nuk garanton stok, afat dorëzimi ose prodhim. Ajo e bën kërkesën të qartë.',
          'This page guarantees no stock, delivery time or manufacture. It makes the request clear.'
        )
      },
      cta: b('Përgatit kërkesën për çelik', 'Build a steel brief')
    }
  };

  var sectorPage = {
    index: b('Në këtë faqe', 'On this page'),
    uses: b('Aplikimet', 'Applications'),
    usesHydro: b('Dy rrugët', 'The two routes'),
    families: b('Familjet e produkteve', 'Product families'),
    familiesLead: b('Çdo familje hap dosjen me sektorin dhe familjen të plotësuara.', 'Each family opens the dossier with the sector and the family filled in.'),
    include: b('Çfarë të përfshini në kërkesë', 'What to include in your enquiry'),
    refs: b('Harta e referencave', 'Reference map'),
    refsLead: b('Kompanitë dhe fusha e secilës, sipas kategorive në faqet e tyre.', "The companies and each one's area, by the categories on their own websites."),
    weAsk: b('Në dosje ju pyesim për', 'In the dossier we ask for'),
    staysOpen: b('Mbetet për t’u sqaruar', 'Stays open to clarify'),
    continueWith: b('Vazhdo me', 'Continue with'),
    mention: b('Në kërkesë përmendni', 'In your enquiry, mention'),
    addToDossier: b('Hap dosjen me këtë familje', 'Open the dossier with this family'),
    ctaTitle: b('Gati për ta bërë kërkesën të qartë?', 'Ready to make the request clear?'),
    ctaText: b('Dosja hapet me sektorin dhe aplikimin që keni zgjedhur në këtë faqe.', 'The dossier opens with the sector and the application you chose on this page.'),
    stageAsk: b('Në këtë fazë përfshini', 'At this stage, include')
  };

  /* ---------- home ---------- */
  var home = {
    eyebrow: b('Nga terreni te projekti', 'From site to project'),
    h1: b('Nga prodhimi te rrjeti.', 'From generation to grid.'),
    lead: b(
      'Panele diellore, turbina hidraulike dhe struktura çeliku. Gjeni pajisjet dhe prodhuesit për projektin tuaj.',
      'Solar modules, hydro turbines and structural steel. Find the equipment and manufacturers for your project.'
    ),
    secondary: b('Shiko sektorët', 'Explore sectors'),
    selector: b('Zgjidhni pamjen e sektorit', 'Choose the sector view'),
    lineNote: b('Vija që i lidh tri pamjet është mjet vizual, jo skemë e një sistemi të lidhur.', 'The line joining the three views is a visual device, not a diagram of a connected system.'),
    sectorsTitle: b('Tre sektorë, tri rrugë të ndryshme', 'Three sectors, three different routes'),
    openSector: b('Hap sektorin', 'Open the sector'),
    intentTitle: b('Nga se po niseni?', 'Where are you starting from?'),
    intentLead: b('Zgjidhni atë që ju përshkruan më mirë. Dosja hapet me këtë zgjedhje të plotësuar.', 'Pick what describes you best. The dossier opens with that choice filled in.'),
    dossierTitle: b('Një kërkesë që mund të shqyrtohet', 'A request that can be reviewed'),
    dossierText: b(
      'Dosja e projektit i kthen zgjedhjet tuaja në një faqe të vetme: të dhënat që i dini dhe pyetjet që mbeten të hapura. Pa llogari, pa të dhëna kontakti, pa dërgim.',
      'The project dossier turns your choices into a single page: the facts you know and the questions still open. No account, no contact details, nothing sent.'
    ),
    dossierPoints: [
      b('Tri hapa të shkurtër', 'Three short steps'),
      b('Kopjohet ose printohet në një faqe A4', 'Copies or prints on one A4 page'),
      b('Shfaq vetëm atë që keni shënuar', 'Shows only what you entered')
    ],
    proofTitle: b('Çfarë mund të verifikoni', 'What you can verify'),
    proof: [
      { route: 'projects', title: b('Projektet', 'Projects'), text: b('Vetëm punë e verifikuar, me rolin e Enextek të shkruar qartë.', "Verified work only, with Enextek's role stated clearly.") },
      { route: 'partners', title: b('Partnerët', 'Partners'), text: b('Kush është partner, kush kanal distribucioni dhe kush referencë teknologjie.', 'Who is a partner, who is a distribution channel and who is a technology reference.') },
      { route: 'about', title: b('Rreth nesh', 'About'), text: b('Tre sektorë dhe mënyra si arrin një kërkesë te ne.', 'Three sectors and how a request reaches us.') }
    ]
  };

  /* ---------- dossier ---------- */
  var dossier = {
    title: b('Dosja e projektit', 'Project dossier'),
    lead: b('Tri hapa të shkurtër. Dosja plotësohet ndërsa zgjidhni dhe shkruani.', 'Three short steps. The dossier fills in as you choose and type.'),
    privacy: b('Pa llogari dhe pa të dhëna kontakti. Asgjë nuk dërgohet nga kjo faqe.', 'No account and no contact details. Nothing is sent from this page.'),
    steps: [b('Projekti', 'Project'), b('Detajet', 'Details'), b('Rishikimi', 'Review')],
    stepsLabel: b('Hapat e dosjes', 'Dossier steps'),
    stepWord: b('Hapi', 'Step'),
    q: {
      sector: b('Në cilin sektor është projekti?', 'Which sector is the project in?'),
      intent: b('Çfarë po bëni?', 'What are you doing?'),
      families: b('Familjet e produkteve (opsionale)', 'Product families (optional)'),
      chooseSector: b('Zgjidhni sektorin për të parë aplikimet.', 'Choose a sector to see the applications.'),
      details: b('Detajet e projektit', 'Project details'),
      detailsLead: b('Shënoni vetëm atë që dini. Fushat bosh shfaqen te “Për t’u sqaruar”.', 'Enter only what you know. Empty fields appear under “To be clarified”.'),
      needSector: b('Zgjidhni sektorin në hapin e parë për të parë fushat e duhura.', 'Choose the sector in step one to see the right fields.')
    },
    f: {
      location: { label: b('Vendndodhja', 'Location'), ph: b('p.sh. komuna ose qyteti', 'e.g. municipality or city') },
      locationSite: { label: b('Vendndodhja e terrenit', 'Site location'), ph: b('p.sh. lumi dhe komuna', 'e.g. river and municipality') },
      locationPlant: { label: b('Vendndodhja e impiantit', 'Plant location'), ph: b('p.sh. emri i impiantit dhe komuna', 'e.g. plant name and municipality') },
      stage: { label: b('Faza e projektit', 'Project stage'), none: b('Zgjidhni fazën', 'Choose the stage') },
      size: { label: b('Madhësia e përafërt (nëse dihet)', 'Approximate size (if known)'), unit: b('Njësia', 'Unit'), undefined: b('Ende e papërcaktuar', 'Not yet defined'), ph: b('p.sh. 250', 'e.g. 250') },
      priorities: { label: b('Prioritetet (opsionale)', 'Priorities (optional)') },
      notes: { label: b('Shënime (opsionale)', 'Notes (optional)'), ph: b('Çdo gjë tjetër që duhet ta dimë', 'Anything else we should know') },
      existing: { label: b('Pajisjet ekzistuese', 'Existing equipment'), ph: b('p.sh. lloji i turbinës, prodhuesi, viti', 'e.g. turbine type, manufacturer, year') },
      replace: { label: b('Çfarë doni të zëvendësoni ose përmirësoni?', 'What do you want to replace or improve?') },
      goal: { label: b('Çfarë doni të arrini me modernizimin? (opsionale)', 'What should the modernization achieve? (optional)'), ph: b('p.sh. më pak ndalesa', 'e.g. fewer outages') },
      quantity: { label: b('Sasia', 'Quantity'), ph: b('p.sh. 40 copë ose 600 m', 'e.g. 40 pieces or 600 m') },
      drawing: { label: b('Referenca e vizatimit (nëse ka)', 'Drawing reference (if any)'), ph: b('p.sh. numri ose revizioni i vizatimit', 'e.g. drawing number or revision') },
      lens: { label: b('Standard apo sipas projektit?', 'Standard or project-specific?'), none: b('Zgjidhni', 'Choose') }
    },
    btn: {
      next: b('Vazhdo', 'Continue'),
      back: b('Kthehu', 'Back'),
      toReview: b('Shko te rishikimi', 'Go to review'),
      edit: b('Ndrysho', 'Edit'),
      copy: b('Kopjo dosjen', 'Copy the brief'),
      print: b('Printo në A4', 'Print on A4'),
      reset: b('Fillo nga e para', 'Start over'),
      removeSample: b('Hiq shembullin', 'Remove the sample'),
      confirmReset: b('Të fshihen të dhënat e shënuara?', 'Clear what you entered?'),
      yes: b('Po, fshiji', 'Yes, clear'),
      no: b('Jo, mbaji', 'No, keep them'),
      viewDossier: b('Shiko dosjen', 'View dossier')
    },
    sampleDesc: b('Objekt komercial · çati · faza e fizibilitetit · madhësia ende e papërcaktuar', 'Commercial building · rooftop · feasibility stage · size not yet defined'),
    sampleBanner: b('Po shihni një shembull të identifikuar, jo një projekt real.', 'You are viewing an identified sample, not a real project.'),
    sampleHint: b('Ngarkon një shembull të identifikuar:', 'Loads one identified sample:'),
    done: b('Kërkesa është gati për kopjim. Asgjë nuk është dërguar.', 'The brief is ready to copy. Nothing has been sent.'),
    copied: b('Dosja u kopjua. Asgjë nuk është dërguar.', 'Brief copied. Nothing has been sent.'),
    copyFail: b('Kopjimi automatik nuk u lejua. Teksti më poshtë është i përzgjedhur: kopjojeni me Ctrl+C ose ⌘C.', 'Automatic copy was not allowed. The text below is selected: copy it with Ctrl+C or ⌘C.'),
    copyText: b('Teksti i dosjes', 'Brief text'),
    printNote: b('Printimi hap dritaren e shfletuesit. Zgjidhni “Ruaj si PDF” për një skedar.', 'Printing opens the browser dialog. Choose “Save as PDF” for a file.'),
    printUnavailable: b('Printimi në A4 punon në versionin lokal të demos. Këtu dosja kopjohet.', 'A4 printing works in the local version of the demo. Here the brief can be copied.'),
    reviewTitle: b('Rishikoni dosjen', 'Review the dossier'),
    reviewGroups: { project: b('Projekti', 'Project'), details: b('Detajet', 'Details') },
    nothingYet: b('Ende asgjë e shënuar.', 'Nothing entered yet.'),
    origin: {
      from: b('Erdhët nga', 'You came from'),
      prefilled: b('U plotësua paraprakisht', 'Prefilled'),
      none: b('Asgjë nuk u plotësua paraprakisht.', 'Nothing was prefilled.'),
      types: {
        home: b('Ballina', 'Home'),
        'home-intent': b('Ballina, rruga sipas qëllimit', 'Home, route by intent'),
        sector: b('Faqja e sektorit', 'Sector page'),
        family: b('Familja e produktit', 'Product family'),
        contact: b('Kontakti', 'Contact'),
        header: b('Menyja kryesore', 'Main menu'),
        direct: b('Lidhje e drejtpërdrejtë', 'Direct link'),
        sample: b('Shembulli', 'The sample')
      },
      keys: {
        sector: b('sektori', 'sector'), intent: b('qëllimi', 'intent'), application: b('aplikimi', 'application'),
        families: b('familja e produktit', 'product family'), stage: b('faza', 'stage'), size: b('madhësia', 'size')
      }
    },
    sheet: {
      title: b('Dosja e projektit', 'Project dossier'),
      status: b('Statusi', 'Status'),
      draft: b('Draft, i padërguar', 'Draft, not sent'),
      sampleStatus: b('Shembull i identifikuar, jo projekt real', 'Identified sample, not a real project'),
      date: b('Data', 'Date'),
      facts: b('Të dhënat e projektit', 'Project facts'),
      open: b('Për t’u sqaruar', 'To be clarified'),
      empty: b('Zgjidhni sektorin për të nisur. Dosja plotësohet ndërsa zgjidhni dhe shkruani.', 'Choose a sector to begin. The dossier fills in as you choose and type.'),
      nothingOpen: b('Asnjë pyetje e hapur nga kjo dosje.', 'No open questions from this dossier.'),
      foot: b('Përgatitur me Dosjen e projektit të Enextek. Asgjë nuk është dërguar.', 'Prepared with the Enextek project dossier. Nothing has been sent.'),
      newRequest: b('Kërkesë e re', 'New request'),
      and: b('dhe', 'and'),
      labels: {
        sector: b('Sektori', 'Sector'), intent: b('Qëllimi', 'Intent'), application: b('Aplikimi', 'Application'),
        families: b('Familjet e produkteve', 'Product families'), location: b('Vendndodhja', 'Location'), stage: b('Faza', 'Stage'),
        size: b('Madhësia', 'Size'), priorities: b('Prioritetet', 'Priorities'), existing: b('Pajisjet ekzistuese', 'Existing equipment'),
        replace: b('Për t’u zëvendësuar ose përmirësuar', 'To replace or improve'), goal: b('Synimi', 'Goal'),
        quantity: b('Sasia', 'Quantity'), drawing: b('Referenca e vizatimit', 'Drawing reference'),
        lens: b('Lloji i produktit', 'Product type'), notes: b('Shënime', 'Notes')
      },
      sizeUndefined: b('ende e papërcaktuar', 'not yet defined')
    },
    bar: { facts: b('të dhëna', 'facts'), open: b('për t’u sqaruar', 'to clarify') },
    months: b(['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'],
      ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'])
  };

  /* ---------- claims registry ---------- */
  var REL = {
    partner: { approved: b('Partner i konfirmuar', 'Confirmed partner'), short: b('partner', 'partner'),
      desc: b('Marrëdhënie e drejtpërdrejtë, e konfirmuar nga të dyja palët.', 'A direct relationship confirmed by both sides.') },
    distribution: { approved: b('Kanal distribucioni', 'Distribution channel'), short: b('kanal distribucioni', 'distribution channel'),
      desc: b('Rruga përmes së cilës sigurohen pajisjet.', 'The route through which equipment is sourced.') },
    technology: { approved: b('Referencë teknologjie', 'Technology reference'), short: b('referencë teknologjie', 'technology reference'),
      desc: b('Markë që arrihet përmes një kanali, pa marrëdhënie të drejtpërdrejtë.', 'A brand reached through a channel, with no direct relationship.') }
  };

  var toConfirm = function (name) {
    return b('Për t’u konfirmuar: çfarë dorëzon vetë Enextek dhe çfarë dorëzon ' + name + '.',
      'To confirm: what Enextek delivers itself and what ' + name + ' delivers.');
  };

  var claims = [
    { id: 'oneness', type: 'relationship', sector: 'solar', status: 'proposed', relation: 'partner', company: 'ONENESS',
      copy: b('Sisteme montimi për module fotovoltaike', 'Mounting systems for PV modules'),
      responsibility: toConfirm('ONENESS'), source: 'onenesspvsystems.com',
      links: [{ host: 'onenesspvsystems.com', url: 'https://onenesspvsystems.com/' }] },
    { id: 'solarkit', type: 'relationship', sector: 'solar', status: 'proposed', relation: 'distribution', company: 'SOLARKIT',
      copy: b('Rrugë distribucioni për pajisje fotovoltaike', 'Distribution route for PV equipment'),
      responsibility: toConfirm('SOLARKIT'), source: 'shop.solar-kit.eu',
      links: [{ host: 'shop.solar-kit.eu', url: 'https://shop.solar-kit.eu/en' }],
      children: [
        { name: 'Huawei', relation: 'technology' }, { name: 'LONGi', relation: 'technology' }, { name: 'Tongwei / TW Solar', relation: 'technology' }
      ],
      childNote: b('Marka të listuara te SOLARKIT. Nuk paraqiten si partneritete të drejtpërdrejta të Enextek. Formulimi pret miratim.',
        'Brands listed by SOLARKIT. They are not presented as direct Enextek partnerships. The wording awaits approval.') },
    { id: 'solis', type: 'relationship', sector: 'solar', status: 'proposed', relation: 'partner', company: 'Solis',
      copy: b('Inverterë dhe monitorim', 'Inverters and monitoring'),
      responsibility: toConfirm('Solis'), source: 'solisinverters.com',
      links: [{ host: 'solisinverters.com', url: 'https://www.solisinverters.com/' }] },
    { id: 'neopet', type: 'relationship', sector: 'solar', status: 'proposed', relation: 'partner', company: 'Neopet',
      copy: b('Nënstacione dhe pajisje elektrike', 'Substations and electrical equipment'),
      responsibility: toConfirm('Neopet'), source: 'neopet.bg',
      links: [{ host: 'neopet.bg', url: 'https://www.neopet.bg/' }] },
    { id: 'energinex', type: 'relationship', sector: 'solar', status: 'proposed', relation: 'partner', company: 'Energinex',
      copy: b('Pajisje energjetike dhe furnizim', 'Power equipment and sourcing'),
      responsibility: toConfirm('Energinex'), source: 'energinex.com',
      links: [{ host: 'energinex.com', url: 'https://energinex.com/' }] },
    { id: 'kochendoerfer', type: 'relationship', sector: 'hydro', status: 'proposed', relation: 'partner', company: 'Kochendörfer',
      copy: b('Turbina dhe pajisje për hidrocentrale', 'Turbines and hydropower plant equipment'),
      responsibility: toConfirm('Kochendörfer'), source: 'kochendoerfer.de, kochendoerfer.com.tr',
      links: [
        { host: 'kochendoerfer.de', url: 'https://www.kochendoerfer.de/en/', label: b('Gjermani', 'Germany') },
        { host: 'kochendoerfer.com.tr', url: 'https://www.kochendoerfer.com.tr/', label: b('Turqi', 'Türkiye') }
      ],
      note: b('Dy faqe të ndara nën një familje reference. Të drejtat, mbulimi dhe fushëveprimi i secilës konfirmohen veçmas.',
        'Two separate sites under one reference family. The rights, coverage and scope of each are confirmed separately.') },
    { id: 'atomsteel', type: 'relationship', sector: 'steel', status: 'proposed', relation: 'partner', company: 'ATOM STEEL',
      copy: b('Fabrikim çeliku', 'Steel fabrication'),
      responsibility: toConfirm('ATOM STEEL'), source: 'atomsteel.eu, atompoles.eu',
      links: [{ host: 'atomsteel.eu', url: 'https://www.atomsteel.eu/' }],
      children: [{ name: 'ATOM POLES', kind: 'line', url: 'https://atompoles.eu/', host: 'atompoles.eu',
        note: b('Linjë produkti e ATOM STEEL: shtylla dhe direkë', 'An ATOM STEEL product line: poles and masts') }] },
    { id: 'cemesan', type: 'relationship', sector: 'steel', status: 'proposed', relation: 'partner', company: 'Çemesan Group',
      copy: b('Grupi të cilit i përket Eurotray', 'The group Eurotray belongs to'),
      responsibility: toConfirm('Çemesan Group'), source: 'cemesangroup.com, eurotray.com',
      links: [{ host: 'cemesangroup.com', url: 'https://www.cemesangroup.com/' }],
      children: [{ name: 'Eurotray', kind: 'line', url: 'https://eurotray.com/', host: 'eurotray.com',
        note: b('Pjesë e Çemesan Group: kanalina dhe shkallë kabllore', 'Part of Çemesan Group: cable trays and ladders') }] },

    { id: 'positioning', type: 'positioning', sector: 'all', status: 'proposed', company: 'Enextek',
      copy: b(
        'Enextek punon në tre sektorë: energji diellore, hidroenergji dhe sisteme çeliku. Çdo kërkesë nis nga ajo që po ndërton klienti dhe bëhet një dosje e qartë projekti, para se të flitet për pajisje.',
        'Enextek works in three sectors: solar energy, hydropower and steel systems. Every request starts from what the client is building and becomes a clear project dossier before equipment is discussed.'
      ),
      responsibility: b('Për t’u konfirmuar: fushëveprimi i saktë i Enextek në secilin sektor.', "To confirm: Enextek's exact scope in each sector."),
      source: 'Enextek' },
    { id: 'process', type: 'positioning', sector: 'all', status: 'proposed', company: 'Enextek',
      copy: b('Pesë hapat e punës: kërkesa, përzgjedhja, oferta, furnizimi dhe dorëzimi.', 'The five working steps: brief, selection, quotation, supply and handover.'),
      responsibility: b('Për t’u konfirmuar: cilët nga pesë hapat i kryen vetë Enextek.', 'To confirm: which of the five steps Enextek carries out itself.'),
      source: 'Enextek' },
    { id: 'contact-details', type: 'contact', sector: 'all', status: 'hidden', company: 'Enextek',
      copy: b('Adresa, telefoni dhe emaili i Enextek.', "Enextek's address, phone and email."),
      responsibility: b('Për t’u dhënë nga Enextek.', 'To be supplied by Enextek.'), source: 'Enextek' }
  ];

  /* ---------- projects ---------- */
  var caseGuide = {
    location: b('Këtu shkruhet komuna ose qyteti i projektit.', "The project's municipality or city goes here."),
    stageYear: b('Këtu shkruhet faza e arritur dhe viti.', 'The stage reached and the year go here.'),
    role: b('Këtu shkruhet saktësisht çfarë ka dorëzuar vetë Enextek, me dokumentin që e vërteton.', 'Exactly what Enextek itself delivered goes here, with the document that proves it.'),
    others: b('Këtu shkruhet kush e ka bërë pjesën tjetër: prodhuesi, instaluesi, projektuesi.', 'Who did the rest goes here: manufacturer, installer, designer.'),
    need: b('Çfarë i duhej klientit dhe pse. Dy deri në tri fjali.', 'What the client needed and why. Two to three sentences.'),
    scope: b('Çfarë ka bërë Enextek, hap pas hapi, pa përfshirë punën e të tjerëve.', "What Enextek did, step by step, without including others' work."),
    outcome: b('Çfarë u dorëzua dhe si matet, vetëm me të dhëna të dokumentuara.', 'What was delivered and how it is measured, using documented data only.')
  };

  var projects = [
    { id: 'sample-solar', sector: 'solar', status: 'proposed', sample: true,
      title: b('Shembull strukture: çati komerciale', 'Structure sample: commercial rooftop'),
      metrics: [
        { unit: b('MWp', 'MWp'), what: b('Fuqia e instaluar e moduleve', 'Installed module capacity') },
        { unit: b('MW', 'MW'), what: b('Fuqia në anën AC', 'AC-side capacity') },
        { unit: b('MWh', 'MWh'), what: b('Kapaciteti i ruajtjes, nëse ka', 'Storage capacity, if any') }
      ] },
    { id: 'sample-hydro', sector: 'hydro', status: 'proposed', sample: true,
      title: b('Shembull strukture: modernizim hidrocentrali', 'Structure sample: hydropower modernization'),
      metrics: [
        { unit: b('MW', 'MW'), what: b('Fuqia e instaluar', 'Installed capacity') },
        { unit: b('m', 'm'), what: b('Rënia neto', 'Net head') },
        { unit: b('GWh', 'GWh'), what: b('Prodhimi vjetor i dokumentuar', 'Documented annual generation') }
      ] },
    { id: 'sample-steel', sector: 'steel', status: 'proposed', sample: true,
      title: b('Shembull strukture: shtylla dhe trasa kabllore', 'Structure sample: poles and cable routes'),
      metrics: [
        { unit: b('copë', 'pcs'), what: b('Sasia e shtyllave', 'Number of poles') },
        { unit: b('m', 'm'), what: b('Gjatësia e trasës kabllore', 'Cable route length') },
        { unit: b('t', 't'), what: b('Pesha e çelikut të fabrikuar', 'Weight of fabricated steel') }
      ] }
  ];

  var projectsPage = {
    title: b('Projektet', 'Projects'),
    lead: b('Këtu shfaqet vetëm punë e verifikuar: sektori, vendndodhja, faza, roli i Enextek dhe vlerat e dokumentuara.', "Only verified work appears here: sector, location, stage, Enextek's role and documented figures."),
    sampleNotice: b(
      'Asnjë projekt i Enextek nuk është miratuar ende për publikim. Rastet më poshtë janë shembuj të strukturës dhe nuk përshkruajnë punë reale.',
      'No Enextek project has been cleared for publication yet. The cases below are structure samples and do not describe real work.'
    ),
    publicEmpty: b('Projektet shtohen pasi të verifikohen dhe të miratohen për publikim.', 'Projects are added once they are verified and cleared for publication.'),
    filter: b('Filtro sipas sektorit', 'Filter by sector'),
    all: b('Të gjitha', 'All'),
    noneInSector: b('Asnjë rast në këtë sektor.', 'No case in this sector.'),
    openCase: b('Hap strukturën e rastit', 'Open the case layout'),
    sampleTag: b('Shembull strukture, jo projekt real', 'Structure sample, not a real project'),
    back: b('Kthehu te projektet', 'Back to projects'),
    factsTitle: b('Të dhënat e projektit', 'Project facts'),
    labels: {
      sector: b('Sektori', 'Sector'), location: b('Vendndodhja', 'Location'), stageYear: b('Faza dhe viti', 'Stage and year'),
      role: b('Roli i verifikuar i Enextek', "Enextek's verified role"), others: b('Kontributi i palëve të tjera', "Other parties' contribution"),
      metrics: b('Vlerat e dokumentuara', 'Documented figures'), need: b('Nevoja', 'The need'),
      scope: b('Fushëveprimi i Enextek', "Enextek's scope"), outcome: b('Rezultati', 'The outcome')
    },
    metricsNote: b('MW, MWp dhe MWh janë njësi të ndryshme dhe nuk përzihen. Shfaqen vetëm vlera me dokument.', 'MW, MWp and MWh are different units and are never mixed. Only documented values are shown.'),
    metricSlot: b('vlerë e dokumentuar', 'documented value'),
    caseCta: b('Keni një projekt të ngjashëm?', 'Do you have a similar project?')
  };

  /* ---------- partners ---------- */
  var partnersPage = {
    title: b('Partnerët', 'Partners'),
    lead: b(
      'Prodhuesit sipas sektorit: kush është kompania, cila është fusha e saj dhe çfarë marrëdhënieje ka me Enextek.',
      'A relationship map by sector: who the company is, what its area is, and what relationship it has with Enextek.'
    ),
    legend: b('Llojet e marrëdhënies', 'Relationship types'),
    reviewNotice: b(
      'Emrat më poshtë janë draft për shqyrtim. Lloji i marrëdhënies është propozim dhe nuk është konfirmuar. Versioni publik shfaq vetëm emrat e miratuar.',
      'The names below are a draft for review. The relationship type is a proposal and has not been confirmed. The public version shows approved names only.'
    ),
    publicEmpty: b('Lista e partnerëve publikohet pasi të miratohet nga secila palë.', 'The partner list is published once each party has approved it.'),
    proposed: b('Propozim', 'Proposed'),
    noLogos: b('Emrat shfaqen si tekst. Logot përdoren vetëm me leje.', 'Names are shown as text. Logos are used only with permission.'),
    via: b('përmes', 'via'),
    site: b('Faqja', 'Website'),
    line: b('Linjë produkti', 'Product line'),
    rel: REL
  };

  /* ---------- about ---------- */
  var about = {
    title: b('Rreth Enextek', 'About Enextek'),
    pathways: b('Tri rrugë sipas sektorit', 'Three routes by sector'),
    howTitle: b('Si arrin një kërkesë te ne', 'How a request reaches us'),
    how: [
      { t: b('Zgjidhni sektorin', 'Choose the sector'), d: b('Solar, hidro ose çelik. Secili ka pyetjet e veta.', 'Solar, hydro or steel. Each has its own questions.') },
      { t: b('Ndërtoni dosjen', 'Build the dossier'), d: b('Shënoni atë që dini. Pjesa tjetër mbetet si pyetje e hapur.', 'Record what you know. The rest stays as an open question.') },
      { t: b('E shqyrtojmë së bashku', 'We review it together'), d: b('Dosja bëhet baza e bisedës së parë.', 'The dossier becomes the basis of the first conversation.') }
    ],
    pendingTitle: b('Çfarë shtohet pasi të konfirmohet', 'What is added once confirmed'),
    pending: [
      b('Historiku dhe viti i themelimit', 'History and founding year'),
      b('Ekipi dhe zyrat', 'Team and offices'),
      b('Certifikimet dhe garancitë', 'Certifications and warranties'),
      b('Fushëveprimi i saktë në secilin sektor', 'The exact scope in each sector')
    ],
    pendingNote: b('Këto nuk shfaqen derisa t’i konfirmojë Enextek. Demo nuk i shpik.', 'These are not shown until Enextek confirms them. The demo does not invent them.'),
    publicIntro: b('Tre sektorë, një mënyrë pune: kërkesa bëhet e qartë para se të flitet për pajisje.', 'Three sectors, one way of working: the request is made clear before equipment is discussed.')
  };

  /* ---------- contact ---------- */
  var contact = {
    title: b('Diskutoni projektin', 'Discuss your project'),
    lead: b('Mënyra më e qartë për të nisur është një dosje projekti. Në këtë demo ajo mbetet te ju.', 'The clearest way to begin is a project dossier. In this demo it stays with you.'),
    howTitle: b('Si do të funksionojë dërgimi pas publikimit', 'How sending will work after launch'),
    how: [
      b('Ndërtoni dosjen në tri hapa.', 'Build the dossier in three steps.'),
      b('E rishikoni dhe vendosni vetë nëse doni ta dërgoni.', 'Review it and decide yourself whether to send it.'),
      b('Dosja shkon te adresa e miratuar e Enextek dhe ju merrni një konfirmim.', "The dossier goes to Enextek's approved address and you receive a confirmation.")
    ],
    demoNote: b(
      'Në këtë demo nuk dërgohet asgjë: as email, as të dhëna në ndonjë sistem. Dërgimi lidhet dhe testohet veçmas, pasi të miratohet adresa.',
      'Nothing is sent in this demo: no email and no data to any system. Sending is connected and tested separately once the address is approved.'
    ),
    detailsTitle: b('Të dhënat e kontaktit', 'Contact details'),
    pending: b('Adresa, telefoni dhe emaili shtohen pasi t’i konfirmojë Enextek.', 'Address, phone and email are added once Enextek confirms them.')
  };

  /* ---------- internal review page ---------- */
  var review = {
    title: b('Lista e miratimit', 'Approval list'),
    lead: b('Faqe e brendshme e parapamjes. Nuk shfaqet në versionin publik.', 'Internal preview page. It does not appear in the public version.'),
    decisionsTitle: b('Dy vendimet për takimin', 'The two decisions for the meeting'),
    decisions: [
      b('Cili sektor prin pas publikimit?', 'Which sector leads after launch?'),
      b('Çfarë dorëzon vetë Enextek, dhe cili është një projekt që mund të tregohet me dëshmi?', 'What does Enextek deliver itself, and which one project can be shown with evidence?')
    ],
    checklistTitle: b('Lista para publikimit', 'Launch checklist'),
    checklist: [
      { t: b('Fushëveprimi i saktë në secilin sektor', 'Actual scope per sector'),
        d: b('Çfarë dorëzon vetë Enextek në solar, hidro dhe çelik, dhe çfarë dorëzojnë partnerët?', 'What does Enextek deliver itself in solar, hydro and steel, and what do partners deliver?') },
      { t: b('Gjuha e marrëdhënieve dhe e territorit', 'Relationship and territory wording'),
        d: b('Për secilën kompani: partner i konfirmuar, kanal distribucioni apo referencë teknologjie? Për cilin territor?', 'For each company: confirmed partner, distribution channel or technology reference? For which territory?') },
      { t: b('Të drejtat për logot', 'Logo rights'),
        d: b('Logoja e miratuar e Enextek dhe leja me shkrim e çdo prodhuesi, logoja e të cilit shfaqet në këtë parapamje.',
          "Enextek's approved logo and written permission from every manufacturer whose logo appears in this preview.") },
      { t: b('Fotografitë dhe të dhënat e prodhuesve', "Manufacturers' photographs and data"),
        d: b('Parapamja përdor fotografi, produkte dhe referenca nga faqet e prodhuesve. Për publikim duhet leja me shkrim e secilit, ose zëvendësimi me materiale të Enextek.',
          "The preview uses photographs, products and references from the manufacturers' websites. Launch needs written permission from each, or replacement with Enextek's own material.") },
      { t: b('Fotografitë e projekteve të Enextek', "Photos of Enextek's own projects"),
        d: b('Fotografi të projekteve të vetë Enextek, me leje, për faqen e projekteve.', "Photos of Enextek's own projects, with permission, for the projects page.") },
      { t: b('Vlerat e projekteve', 'Project metrics'),
        d: b('Një projekt me dëshmi: roli i Enextek dhe vlerat në MW, MWp ose MWh, secila me dokument.', "One project with evidence: Enextek's role and figures in MW, MWp or MWh, each documented.") },
      { t: b('Kontaktet e kompanisë', 'Company contacts'),
        d: b('Adresa, telefoni, emaili dhe personi përgjegjës për kërkesat.', 'Address, phone, email and the person responsible for enquiries.') },
      { t: b('Dërgimi i kërkesave', 'Enquiry delivery'),
        d: b('Ku shkon dosja pas publikimit: email, CRM apo të dyja? Lidhet dhe testohet veçmas.', 'Where the dossier goes after launch: email, CRM or both? Connected and tested separately.') }
    ],
    claimsTitle: b('Regjistri i pohimeve', 'Claims register'),
    claimsLead: b('Çdo pohim ka status. Vetëm ata të miratuar shfaqen në versionin publik.', 'Every claim has a status. Only approved ones appear in the public version.'),
    cols: {
      claim: b('Pohimi', 'Claim'), sector: b('Sektori', 'Sector'), company: b('Kompania', 'Company'),
      responsibility: b('Përgjegjësia e Enextek', "Enextek's responsibility"), source: b('Burimi', 'Source'), status: b('Statusi', 'Status')
    },
    status: { proposed: b('i propozuar', 'proposed'), approved: b('i miratuar', 'approved'), hidden: b('i fshehur', 'hidden') },
    allSectors: b('Të gjithë', 'All'),
    typeLabels: {
      relationship: b('Marrëdhënie', 'Relationship'), positioning: b('Pozicionim', 'Positioning'),
      contact: b('Kontakt', 'Contact'), project: b('Projekt', 'Project')
    }
  };

  var CONTENT = {
    ui: ui, intents: intents, stages: stages, priorities: priorities, replaceOptions: replaceOptions, lensOptions: lensOptions,
    askLabels: askLabels, openPhrases: openPhrases, sectors: sectors, sectorOrder: ['solar', 'hydro', 'steel'], sectorPage: sectorPage,
    home: home, dossier: dossier, claims: claims, caseGuide: caseGuide, projects: projects, projectsPage: projectsPage,
    partnersPage: partnersPage, about: about, contact: contact, review: review
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CONTENT;
  else root.ENX_CONTENT = CONTENT;
})(typeof window !== 'undefined' ? window : this);
