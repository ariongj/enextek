/*
 * Enextek demo: the manufacturers. Interface strings for the photo-led pages, page pictures and the
 * company profiles. Every fact here was read on the company's own website (December 2026) and every
 * photograph and logo belongs to that company. Products and reference projects are in catalog.js.
 */
(function (root) {
  'use strict';
  var b = function (sq, en) { return { sq: sq, en: en }; };
  var mediaPaths = {
  "kochendoerfer/kaplan-runner.jpg": "assets/manufacturers/kochendoerfer/kaplan-runner.webp",
  "kochendoerfer/pelton-runners.jpg": "assets/manufacturers/kochendoerfer/pelton-runners.webp",
  "atomsteel/cutting-head.jpg": "assets/manufacturers/atomsteel/cutting-head.webp",
  "atomsteel/galvanized-sections.jpg": "assets/manufacturers/atomsteel/galvanized-sections.webp",
  "atomsteel/conical.jpg": "assets/catalog/atomsteel/conical.webp",
  "atomsteel/crane.jpg": "assets/catalog/atomsteel/crane.webp",
  "atomsteel/hall.jpg": "assets/catalog/atomsteel/hall.webp",
  "atomsteel/lighting.jpg": "assets/manufacturers/atomsteel/lighting.webp",
  "atomsteel/logo.png": "assets/manufacturers/atomsteel/logo.png",
  "atomsteel/octagonal.jpg": "assets/catalog/atomsteel/octagonal.webp",
  "atomsteel/penstock.jpg": "assets/catalog/atomsteel/penstock.webp",
  "atomsteel/poles-emblem.png": "assets/manufacturers/atomsteel/poles-emblem.png",
  "atomsteel/press.jpg": "assets/manufacturers/atomsteel/press.webp",
  "atomsteel/trailer.jpg": "assets/manufacturers/atomsteel/trailer.webp",
  "atomsteel/tunnel.jpg": "assets/catalog/atomsteel/tunnel.webp",
  "atomsteel/welding.jpg": "assets/manufacturers/atomsteel/welding.webp",
  "atomsteel/yard.jpg": "assets/editorial/steel.webp",
  "cemesan/coils.jpg": "assets/manufacturers/cemesan/coils.webp",
  "cemesan/eurotray-logo.png": "assets/manufacturers/cemesan/eurotray-logo.png",
  "cemesan/factory.jpg": "assets/manufacturers/cemesan/factory.webp",
  "cemesan/logo.png": "assets/manufacturers/cemesan/logo.png",
  "cemesan/p-cable-ladders.jpg": "assets/catalog/cemesan/p-cable-ladders.webp",
  "cemesan/p-cable-trays.jpg": "assets/catalog/cemesan/p-cable-trays.webp",
  "cemesan/p-conduits.jpg": "assets/catalog/cemesan/p-conduits.webp",
  "cemesan/p-mechanical-supports.jpg": "assets/catalog/cemesan/p-mechanical-supports.webp",
  "cemesan/p-seismic-bracing.jpg": "assets/catalog/cemesan/p-seismic-bracing.webp",
  "cemesan/p-solar-mounting.jpg": "assets/catalog/cemesan/p-solar-mounting.webp",
  "cemesan/p-wire-mesh-trays.jpg": "assets/catalog/cemesan/p-wire-mesh-trays.webp",
  "cemesan/steel.jpg": "assets/manufacturers/cemesan/steel.webp",
  "cemesan/tunnel.jpg": "assets/manufacturers/cemesan/tunnel.webp",
  "cemesan/warehouse.jpg": "assets/manufacturers/cemesan/warehouse.webp",
  "cemesan/worker.jpg": "assets/manufacturers/cemesan/worker.webp",
  "energinex/engine.jpg": "assets/manufacturers/energinex/engine.webp",
  "energinex/logo.png": "assets/manufacturers/energinex/logo.png",
  "energinex/ref-mall.jpg": "assets/catalog/energinex/ref-mall.webp",
  "energinex/ref-switchgear.jpg": "assets/manufacturers/energinex/ref-switchgear.webp",
  "energinex/ref-telecom.jpg": "assets/catalog/energinex/ref-telecom.webp",
  "energinex/solar.jpg": "assets/manufacturers/energinex/solar.webp",
  "energinex/trailer.jpg": "assets/manufacturers/energinex/trailer.webp",
  "kochendoerfer/ankara.jpg": "assets/manufacturers/kochendoerfer/ankara.webp",
  "kochendoerfer/casing.jpg": "assets/catalog/kochendoerfer/casing.webp",
  "kochendoerfer/dam.jpg": "assets/editorial/hydro.webp",
  "kochendoerfer/francis-turbinen-1.jpg": "assets/catalog/kochendoerfer/francis-turbinen-1.webp",
  "kochendoerfer/g03.jpg": "assets/catalog/kochendoerfer/g03.webp",
  "kochendoerfer/g08.jpg": "assets/catalog/kochendoerfer/g08.webp",
  "kochendoerfer/g09.jpg": "assets/manufacturers/kochendoerfer/g09.webp",
  "kochendoerfer/g15.jpg": "assets/manufacturers/kochendoerfer/g15.webp",
  "kochendoerfer/g17.jpg": "assets/catalog/kochendoerfer/g17.webp",
  "kochendoerfer/gate.jpg": "assets/catalog/kochendoerfer/gate.webp",
  "kochendoerfer/hall.jpg": "assets/catalog/kochendoerfer/hall.webp",
  "kochendoerfer/kaplan-rohrturbine.jpg": "assets/catalog/kochendoerfer/kaplan-rohrturbine.webp",
  "kochendoerfer/kaplan-turbinen-1.jpg": "assets/manufacturers/kochendoerfer/kaplan-turbinen-1.webp",
  "kochendoerfer/kochendorfer-cnc-fertigung.jpg": "assets/manufacturers/kochendoerfer/kochendorfer-cnc-fertigung.webp",
  "kochendoerfer/kochendorfer-werkhalle.jpg": "assets/manufacturers/kochendoerfer/kochendorfer-werkhalle.webp",
  "kochendoerfer/lake.jpg": "assets/manufacturers/kochendoerfer/lake.webp",
  "kochendoerfer/logo-hydro.png": "assets/manufacturers/kochendoerfer/logo-hydro.png",
  "kochendoerfer/logo.png": "assets/manufacturers/kochendoerfer/logo.png",
  "kochendoerfer/r-gries.jpg": "assets/catalog/kochendoerfer/r-gries.webp",
  "kochendoerfer/r-mapragg.jpg": "assets/catalog/kochendoerfer/r-mapragg.webp",
  "kochendoerfer/r-melikom.jpg": "assets/catalog/kochendoerfer/r-melikom.webp",
  "kochendoerfer/r-oder.jpg": "assets/catalog/kochendoerfer/r-oder.webp",
  "kochendoerfer/r-siebnen.jpg": "assets/catalog/kochendoerfer/r-siebnen.webp",
  "neopet/hero.jpg": "assets/manufacturers/neopet/hero.webp",
  "neopet/logo.png": "assets/manufacturers/neopet/logo.png",
  "neopet/open-doors.jpg": "assets/manufacturers/neopet/open-doors.webp",
  "neopet/overhead.jpg": "assets/manufacturers/neopet/overhead.webp",
  "neopet/p-station.jpg": "assets/catalog/neopet/p-station.webp",
  "neopet/p-substation.jpg": "assets/catalog/neopet/p-substation.webp",
  "neopet/switchgear-container.jpg": "assets/catalog/neopet/switchgear-container.webp",
  "neopet/switchgear-room.jpg": "assets/manufacturers/neopet/switchgear-room.webp",
  "neopet/topoloveni-front.jpg": "assets/manufacturers/neopet/topoloveni-front.webp",
  "neopet/topoloveni.jpg": "assets/editorial/topoloveni.webp",
  "neopet/workshop.jpg": "assets/manufacturers/neopet/workshop.webp",
  "oneness/carport.jpg": "assets/catalog/oneness/carport.webp",
  "oneness/factory.jpg": "assets/manufacturers/oneness/factory.webp",
  "oneness/ground-build.jpg": "assets/manufacturers/oneness/ground-build.webp",
  "oneness/hero.jpg": "assets/manufacturers/oneness/hero.webp",
  "oneness/logo.png": "assets/manufacturers/oneness/logo.png",
  "oneness/p-2v.jpg": "assets/catalog/oneness/p-2v.webp",
  "oneness/p-ballast.jpg": "assets/catalog/oneness/p-ballast.webp",
  "oneness/p-minirail.jpg": "assets/catalog/oneness/p-minirail.webp",
  "oneness/packaging.jpg": "assets/manufacturers/oneness/packaging.webp",
  "oneness/ref-albania.jpg": "assets/catalog/oneness/ref-albania.webp",
  "oneness/ref-kosovo.jpg": "assets/catalog/oneness/ref-kosovo.webp",
  "oneness/roofs.jpg": "assets/manufacturers/oneness/roofs.webp",
  "solarkit/b-deye.png": "assets/manufacturers/solarkit/b-deye.png",
  "solarkit/b-huawei.png": "assets/manufacturers/solarkit/b-huawei.png",
  "solarkit/b-longi.png": "assets/manufacturers/solarkit/b-longi.png",
  "solarkit/b-solax.png": "assets/manufacturers/solarkit/b-solax.png",
  "solarkit/b-tw.png": "assets/manufacturers/solarkit/b-tw.png",
  "solarkit/bess.jpg": "assets/manufacturers/solarkit/bess.webp",
  "solarkit/landing.jpg": "assets/manufacturers/solarkit/landing.webp",
  "solarkit/logo-white.png": "assets/manufacturers/solarkit/logo-white.png",
  "solarkit/p-catl.jpg": "assets/catalog/solarkit/p-catl.webp",
  "solarkit/p-deye-bos.jpg": "assets/catalog/solarkit/p-deye-bos.webp",
  "solarkit/p-huawei-100ktl.jpg": "assets/catalog/solarkit/p-huawei-100ktl.webp",
  "solarkit/p-longi-480.jpg": "assets/catalog/solarkit/p-longi-480.webp",
  "solarkit/p-longi-615.jpg": "assets/catalog/solarkit/p-longi-615.webp",
  "solarkit/p-tw-465.jpg": "assets/catalog/solarkit/p-tw-465.webp",
  "solarkit/p-tw-625.jpg": "assets/catalog/solarkit/p-tw-625.webp",
  "solarkit/park.jpg": "assets/manufacturers/solarkit/park.webp",
  "solarkit/warehouse.jpg": "assets/manufacturers/solarkit/warehouse.webp",
  "solis/ci-roofs.jpg": "assets/manufacturers/solis/ci-roofs.webp",
  "solis/ess.jpg": "assets/manufacturers/solis/ess.webp",
  "solis/farm.jpg": "assets/editorial/solar.webp",
  "solis/field.jpg": "assets/manufacturers/solis/field.webp",
  "solis/industrial.jpg": "assets/manufacturers/solis/industrial.webp",
  "solis/logo.png": "assets/manufacturers/solis/logo.png",
  "solis/mounted.jpg": "assets/manufacturers/solis/mounted.webp",
  "solis/p-eh1p.jpg": "assets/catalog/solis/p-eh1p.webp",
  "solis/p-eh3p.jpg": "assets/catalog/solis/p-eh3p.webp",
  "solis/p-gc3p.jpg": "assets/catalog/solis/p-gc3p.webp",
  "solis/p-gr3p.jpg": "assets/catalog/solis/p-gr3p.webp",
  "solis/p-gu3p.jpg": "assets/catalog/solis/p-gu3p.webp",
  "solis/roof.jpg": "assets/manufacturers/solis/roof.webp"
};
  var SZ = root.ENX_IMG_SIZES || {};
  /* picture: path under img/, owner (partner id), alt text, optional focal point */
  var I = function (path, by, alt, pos) {
    var s = SZ[path] || [1600, 900];
    return { src: root.ENX_BASE + mediaPaths[path], w: s[0], h: s[1], by: by, alt: alt || b('', ''), pos: pos || '' };
  };
  var L = function (path, bg, tall) { var s = SZ[path] || [300, 100]; return { src: root.ENX_BASE + mediaPaths[path], w: s[0], h: s[1], bg: bg || 'light', tall: !!tall }; };

  /* ---------- interface strings ---------- */
  var t = {
    photo: b('Foto', 'Photo'),
    pause: b('Ndalo ndërrimin automatik të pamjeve', 'Pause the automatic change of views'),
    play: b('Vazhdo ndërrimin automatik të pamjeve', 'Resume the automatic change of views'),
    logosLabel: b('Prodhuesit dhe furnitorët sipas sektorit', 'Manufacturers and suppliers by sector'),
    statement: b(
      'Çdo projekt nis me një pyetje të thjeshtë: *çfarë po ndërtoni?* Përgjigjja vendos për pajisjet, jo anasjelltas.',
      'Every project starts with a simple question: *what are you building?* The answer decides the equipment, not the other way round.'
    ),
    aboutLink: b('Rreth Enextek', 'About Enextek'),
    sectors: {
      eyebrow: b('Sektorët', 'Sectors'),
      lead: b('Secili sektor ka aplikimet, familjet e produkteve dhe prodhuesit e vet.', 'Each sector has its own applications, product families and manufacturers.')
    },
    showcase: {
      eyebrow: b('Produktet', 'Products'),
      title: b('Pajisje reale, nga prodhues realë', 'Real equipment from real manufacturers'),
      lead: b('Një përzgjedhje nga katalogët e prodhuesve, me të dhënat e tyre teknike.', "A selection from the manufacturers' catalogues, with their own technical data."),
      tabs: b('Zgjidhni sektorin e produkteve', 'Choose the product sector'),
      note: b('Të dhënat dhe fotografitë vijnë nga faqet e prodhuesve dhe mund të ndryshojnë. Vlerat përfundimtare i konfirmon oferta.',
        "Data and photographs come from the manufacturers' websites and may change. The quotation confirms the final values."),
      all: b('Të gjitha produktet', 'All products')
    },
    refs: {
      by: b('Referencë e', 'Reference by'),
      open: b('Hap referencën', 'Open the reference'),
      eyebrow: b('Referencat e prodhuesve', "Manufacturers' references"),
      title: b('Ku punojnë këto pajisje', 'Where this equipment is at work'),
      choose: b('Zgjidhni referencën', 'Choose a reference'),
      notice: b('Këto janë projekte të prodhuesve, të përshkruara në faqet e tyre. Nuk janë projekte të Enextek.',
        "These are the manufacturers' own projects, as described on their websites. They are not Enextek projects.")
    },
    cycle: {
      eyebrow: b('Si punojmë', 'How we work'),
      title: b('Nga kërkesa te dorëzimi', 'From request to handover'),
      lead: b('Pesë hapa, i njëjti rend në të tre sektorët.', 'Five steps, the same order in all three sectors.'),
      steps: [
        { t: b('Kërkesa', 'Brief'), d: b('Dosja e projektit mbledh çfarë dihet dhe çfarë mbetet e hapur.', 'The project dossier gathers what is known and what is still open.') },
        { t: b('Përzgjedhja', 'Selection'), d: b('Familjet e produkteve dhe prodhuesi që i përshtatet projektit.', 'The product families and the manufacturer that fits the project.') },
        { t: b('Oferta', 'Quotation'), d: b('Specifikimi teknik, sasitë dhe afatet, të konfirmuara nga prodhuesi.', 'Technical specification, quantities and lead times, confirmed by the manufacturer.') },
        { t: b('Furnizimi', 'Supply'), d: b('Prodhimi, transporti dhe dokumentet e pajisjeve.', 'Production, transport and the equipment documents.') },
        { t: b('Dorëzimi', 'Handover'), d: b('Pajisjet në terren, me dokumentacionin e prodhuesit.', "The equipment on site, with the manufacturer's documentation.") }
      ]
    },
    cta: {
      title: b('Keni një projekt në tavolinë?', 'Is there a project on your desk?'),
      lead: b('Niseni me dosjen e projektit ose shikoni prodhuesit sipas sektorit.', 'Start with the project dossier or see the manufacturers by sector.'),
      partners: b('Shiko partnerët', 'See the partners')
    },
    sector: {
      products: b('Produktet', 'Products'),
      makers: b('Prodhuesit', 'Manufacturers'),
      refs: b('Referencat', 'References'),
      include: b('Kërkesa', 'Your enquiry'),
      productsTitle: b('Familjet e produkteve dhe pajisjet', 'Product families and equipment'),
      productsLead: b('Çdo familje hap dosjen me sektorin dhe familjen të plotësuara. Kartat tregojnë pajisje konkrete nga katalogët e prodhuesve.',
        "Each family opens the dossier with the sector and the family filled in. The cards show actual equipment from the manufacturers' catalogues."),
      makersTitle: b('Kush i prodhon', 'Who makes it'),
      makersLead: b('Kompanitë pas pajisjeve të këtij sektori. Profili i secilës ka produktet, të dhënat dhe referencat.',
        "The companies behind this sector's equipment. Each profile has the products, the facts and the references."),
      refsTitle: b('Ku janë përdorur', 'Where it has been used'),
      refsLead: b('Projekte të prodhuesve, të përshkruara në faqet e tyre. Nuk janë projekte të Enextek.',
        "The manufacturers' own projects, as described on their websites. They are not Enextek projects."),
      allRefs: b('Të gjitha referencat', 'All references'),
      seeProducts: b('Shiko produktet', 'See the products'),
      factFamilies: b('Familje produktesh', 'Product families'),
      factMakers: b('Prodhues dhe furnitorë', 'Manufacturers and suppliers'),
      factProducts: b('Pajisje të shfaqura', 'Items shown'),
      factRefs: b('Referenca të prodhuesve', "Manufacturers' references")
    },
    partner: {
      profile: b('Hap profilin', 'Open the profile'),
      about: b('Kompania', 'The company'),
      facts: b('Me numra', 'In numbers'),
      products: b('Produktet', 'Products'),
      productsLead: b('Nga katalogu i prodhuesit, me të dhënat e tij.', "From the manufacturer's catalogue, with its own data."),
      references: b('Referencat', 'References'),
      gallery: b('Nga prodhimi dhe terreni', 'From production and from site'),
      certs: b('Standardet dhe certifikimet e deklaruara', 'Declared standards and certifications'),
      sites: b('Faqja e kompanisë', 'Company website'),
      lines: b('Linjat dhe kompanitë e grupit', 'Lines and group companies'),
      brands: b('Markat në katalog', 'Brands in the catalogue'),
      brandsNote: b('Simbolet janë të SOLARKIT dhe tregojnë statusin e tij te secila markë. Nuk janë partneritete të drejtpërdrejta të Enextek.',
        "The badges are SOLARKIT's and show its status with each brand. They are not direct Enextek partnerships."),
      via: b('përmes', 'via'),
      card: b('Të dhëna', 'Key facts'),
      sector: b('Sektori', 'Sector'),
      country: b('Vendi', 'Country'),
      families: b('Familjet', 'Families'),
      relation: b('Marrëdhënia me Enextek', 'Relationship with Enextek'),
      source: b('Burimi', 'Source'),
      sourceNote: b('Faqja e kompanisë, lexuar në dhjetor 2026.', "The company's website, read in December 2026."),
      cta: b('Kërkoni pajisje nga ky prodhues', 'Request equipment from this manufacturer'),
      ctaLead: b('Dosja hapet me sektorin të plotësuar. Prodhuesin e shënoni te shënimet.', 'The dossier opens with the sector filled in. Name the manufacturer in the notes.'),
      back: b('Të gjithë partnerët', 'All partners'),
      others: b('Prodhues të tjerë në këtë sektor', 'Other manufacturers in this sector')
    },
    partnersPage: {
      title: b('Prodhuesit pas çdo projekti', 'The manufacturers behind every project'),
      lead: b('Tetë kompani në tre sektorë: çfarë prodhon secila, ku e ka selinë dhe çfarë marrëdhënieje ka me Enextek.',
        'Eight companies in three sectors: what each one makes, where it is based and what relationship it has with Enextek.'),
      count: b('kompani', 'companies'),
      legendTitle: b('Si lexohet marrëdhënia', 'How to read the relationship'),
      mediaNote: b('Logot dhe fotografitë janë pronë e kompanive përkatëse dhe shfaqen këtu vetëm për shqyrtim të brendshëm. Para publikimit duhet leja me shkrim e secilës.',
        'Logos and photographs are the property of the respective companies and appear here for internal review only. Written permission from each is needed before launch.')
    },
    projects: {
      title: b('Projektet dhe referencat', 'Projects and references'),
      lead: b('Projektet e Enextek shtohen pasi të verifikohen. Deri atëherë, këtu janë referencat e prodhuesve: çfarë është ndërtuar me pajisjet e tyre.',
        "Enextek's own projects are added once they are verified. Until then, here are the manufacturers' references: what has been built with their equipment."),
      refsTitle: b('Referencat e prodhuesve', "Manufacturers' references"),
      ownTitle: b('Projektet e Enextek', "Enextek's own projects"),
      ownText: b('Asnjë projekt i Enextek nuk është miratuar ende për publikim. Faqja e projektit është gati: roli i Enextek, vendndodhja, faza dhe vlerat e dokumentuara.',
        "No Enextek project has been cleared for publication yet. The project page is ready for it: Enextek's role, location, stage and documented figures."),
      ownOpen: b('Shiko strukturën e faqes së projektit', 'See the project page layout'),
      none: b('Asnjë referencë në këtë sektor.', 'No reference in this sector.'),
      back: b('Të gjitha referencat', 'All references'),
      facts: b('Të dhënat e referencës', 'Reference facts'),
      maker: b('Prodhuesi', 'Manufacturer'),
      place: b('Vendi', 'Location'),
      sector: b('Sektori', 'Sector'),
      year: b('Viti', 'Year'),
      source: b('Burimi', 'Source'),
      equipment: b('Pajisjet në këtë referencë', 'Equipment in this reference'),
      more: b('Referenca të tjera', 'More references'),
      similar: b('Keni një projekt të ngjashëm?', 'Do you have a similar project?'),
      makerProfile: b('Profili i prodhuesit', "The manufacturer's profile")
    },
    about: {
      eyebrow: b('Rreth nesh', 'About'),
      title: b('Një adresë për tre sektorë', 'One address for three sectors'),
      splitTitle: b('Pse nisemi nga projekti', 'Why we start from the project'),
      splitText: [
        b('Një park diellor, një hidrocentral dhe një linjë ndriçimi kërkojnë pajisje krejt të ndryshme, por pyetjet e para janë të njëjta: ku, sa i madh, në çfarë faze dhe çfarë mbetet e pavendosur.',
          'A solar park, a hydropower plant and a lighting line need entirely different equipment, but the first questions are the same: where, how large, at what stage and what is still undecided.'),
        b('Prandaj çdo kërkesë bëhet së pari një dosje projekti. Vetëm pastaj flitet për prodhues, modele dhe sasi.',
          'That is why every request first becomes a project dossier. Only then do manufacturers, models and quantities come up.')
      ],
      sectorsTitle: b('Tre sektorë', 'Three sectors'),
      makersTitle: b('Prodhuesit me të cilët punohet', 'The manufacturers involved'),
      makersLead: b('Çdo kompani ka profilin e vet, me produktet dhe referencat.', 'Each company has its own profile, with products and references.')
    },
    contact: {
      eyebrow: b('Kontakt', 'Contact'),
      cardTitle: b('Niseni me dosjen', 'Start with the dossier'),
      cardText: b('Tri hapa të shkurtër. Në fund keni një faqe që mund ta kopjoni ose printoni.', 'Three short steps. At the end you have one page you can copy or print.'),
      sectorsTitle: b('Ose niseni nga sektori', 'Or start from the sector')
    },
    footer: {
      partners: b('Prodhuesit', 'Manufacturers'),
      credit: b('Fotografitë, logot dhe të dhënat teknike u përkasin kompanive përkatëse dhe janë marrë nga faqet e tyre për këtë parapamje private.',
        'Photographs, logos and technical data belong to the respective companies and were taken from their websites for this private preview.')
    },
    review: {
      mediaTitle: b('Logot dhe fotografitë e prodhuesve', "Manufacturers' logos and photographs"),
      mediaLead: b('Kjo parapamje përdor logot, fotografitë dhe të dhënat nga faqet e vetë kompanive. Për çdo kompani duhet leje me shkrim para publikimit. Pa leje, versioni publik i fsheh.',
        "This preview uses logos, photographs and data from the companies' own websites. Written permission is needed from each company before launch. Without it, the public version hides them."),
      cols: { company: b('Kompania', 'Company'), logo: b('Logo', 'Logo'), photos: b('Fotografi', 'Photographs'), products: b('Produkte', 'Products'), refs: b('Referenca', 'References'), permission: b('Leja', 'Permission') },
      pending: b('në pritje', 'pending')
    }
  };

  /* ---------- page pictures ---------- */
  var hero = [
    { sector: 'solar', img: I('solis/field.jpg', 'solis', b('Impiant diellor në tokë, në një fushë të gjelbër', 'Ground-mounted solar plant in a green field'), '40% 60%') },
    { sector: 'hydro', img: I('kochendoerfer/dam.jpg', 'kochendoerfer', b('Pamje nga lart e kurorës së digës, rezervuarit dhe ujit që shkarkohet poshtë saj.', 'Overhead view of the dam crest, reservoir and water discharging below.'), '52% 60%') },
    { sector: 'steel', img: I('atomsteel/yard.jpg', 'atomsteel', b('Saldator duke fiksuar një element metalik në një seksion çeliku në fabrikën e Atom Steel.', 'A welder fixes an attachment to a steel section in the Atom Steel workshop.'), '70% 53%') }
  ];
  var sectorImg = {
    solar: {
      panel: I('solis/roof.jpg', 'solis', b('Çati industriale me module dhe inverterë në agim', 'Industrial rooftop with modules and inverters at sunrise')),
      hero: I('solis/farm.jpg', 'solis', b('Park diellor në agim, me rreshta modulesh deri në horizont', 'Solar park at sunrise, rows of modules to the horizon'), '30% 50%'),
      cta: I('solarkit/park.jpg', 'solarkit', b('Park diellor në perëndim të diellit', 'Solar park at sunset'), '50% 70%')
    },
    hydro: {
      panel: I('kochendoerfer/kaplan-runner.jpg', 'kochendoerfer', b('Teknik pranë fletëve të një rotori Kaplan në repartin e montimit.', 'A technician stands beside the blades of a Kaplan turbine runner.'), '65% 50%'),
      hero: hero[1].img,
      cta: I('kochendoerfer/pelton-runners.jpg', 'kochendoerfer', b('Rotorë Pelton me lopata të dyfishta në repartin e Kochendörfer.', 'Pelton runners with split buckets in the Kochendörfer workshop.'), '53% 50%')
    },
    steel: {
      panel: I('atomsteel/cutting-head.jpg', 'atomsteel', b('Koka e prerjes plazmatike mbi një fletë çeliku.', 'A CNC plasma torch cuts through a steel plate.'), '46% 58%'),
      hero: hero[2].img,
      cta: I('atomsteel/galvanized-sections.jpg', 'atomsteel', b('Seksione të galvanizuara të shtyllave, të lidhura për transport.', 'Galvanized mast sections strapped to a trailer for dispatch.'), '65% 50%')
    }
  };
  var pageImg = {
    cta: I('neopet/hero.jpg', 'neopet', b('Park fotovoltaik me stacion transformator, pamje nga ajri', 'PV plant with a transformer station, aerial view'), '50% 55%'),
    partners: I('oneness/hero.jpg', 'oneness', b('Park diellor në tokë mes kodrave, pamje nga ajri', 'Ground-mounted solar park among hills, aerial view')),
    projects: I('neopet/topoloveni.jpg', 'neopet', b('Stacion transformator mes rreshtave të moduleve, pamje nga ajri', 'Transformer station between module rows, aerial view')),
    about: I('kochendoerfer/kaplan-turbinen-1.jpg', 'kochendoerfer', b('Teknik duke punuar brenda një turbine Kaplan', 'Technician working inside a Kaplan turbine')),
    contact: I('oneness/ground-build.jpg', 'oneness', b('Strukturë montimi në tokë gjatë ndërtimit', 'Ground-mounting structure under construction'))
  };

  /* short family names for chips */
  var famShort = {
    modules: b('Module', 'Modules'), mounting: b('Montim', 'Mounting'), inverters: b('Inverterë', 'Inverters'), storage: b('Bateri', 'Storage'),
    substations: b('Nënstacione', 'Substations'), turbines: b('Turbina', 'Turbines'), electromechanical: b('Elektromekanikë', 'Electromechanical'),
    refurbishment: b('Rehabilitim', 'Refurbishment'), poles: b('Shtylla', 'Poles'), fabrication: b('Fabrikim', 'Fabrication'),
    trays: b('Kanalina', 'Cable trays'), supports: b('Mbajtëse', 'Supports')
  };

  var stats = {
    home: [
      { v: b('100+', '100+'), l: b('vende ku përdoren inverterët e tij', 'countries where its inverters are in use'), by: 'solis' },
      { v: b('50 MW', '50 MW'), l: b('turbina Kaplan, Francis dhe Pelton deri në këtë fuqi', 'Kaplan, Francis and Pelton turbines up to this rating'), by: 'kochendoerfer' },
      { v: b('145 kV', '145 kV'), l: b('nënstacion modular MV/HV, 40 (50) MVA', 'modular MV/HV substation, 40 (50) MVA'), by: 'neopet' },
      { v: b('12 m', '12 m'), l: b('presë tandem për shtylla dhe direkë çeliku', 'tandem press brake for steel poles and masts'), by: 'atomsteel' }
    ]
  };

  /* ---------- the companies ---------- */
  var partners = [
    {
      id: 'oneness', claim: 'oneness', sector: 'solar', name: 'ONENESS', legal: 'SHANGHAI ONENESS TECH Co., Ltd.',
      country: b('Kinë · Bullgari', 'China · Bulgaria'),
      role: b('Sisteme montimi për module fotovoltaike: tokë, çati dhe parkingje', 'Mounting systems for PV modules: ground, rooftop and carports'),
      tagline: b('Strukturat që mbajnë parkun diellor', 'The structures that carry the solar park'),
      about: [
        b('ONENESS prodhon sisteme montimi prej çeliku dhe alumini për impiante në tokë, çati komerciale e industriale dhe parkingje diellore, dhe punon si partner inxhinierik i projektit.',
          'ONENESS manufactures steel and aluminium mounting systems for ground-mounted plants, commercial and industrial rooftops and solar carports, and works as the engineering partner on a project.'),
        b('Inxhinieria, prodhimi për BE-në, montimi, depoja dhe zyra janë në Varna të Bullgarisë. Fabrika është në Wuxi, selia në Shanghai.',
          'Engineering, EU production, assembly, warehouse and office are in Varna, Bulgaria. The factory is in Wuxi and the headquarters in Shanghai.'),
        b('Në faqen e kompanisë ka referenca nga Kosova, Shqipëria, Mali i Zi dhe Bullgaria. Planifikimi bëhet me veglën e tyre SmartPlan.',
          "The company's site shows references from Kosovo, Albania, Montenegro and Bulgaria. Layouts are planned with its SmartPlan tool.")
      ],
      logo: L('oneness/logo.png'),
      hero: I('oneness/hero.jpg', 'oneness', b('Park diellor në tokë mes kodrave, pamje nga ajri', 'Ground-mounted solar park among hills, aerial view')),
      card: I('oneness/ground-build.jpg', 'oneness', b('Strukturë montimi në tokë gjatë ndërtimit', 'Ground-mounting structure under construction')),
      facts: [
        { v: b('Varna', 'Varna'), l: b('inxhinieri, prodhim për BE-në, montim dhe depo në Bullgari', 'engineering, EU production, assembly and warehouse in Bulgaria') },
        { v: b('S355', 'S355'), l: b('çelik konstruktiv, i zinkuar në të nxehtë ≥ 80 µm', 'structural steel, hot-dip galvanised ≥ 80 µm') },
        { v: b('60 m/s', '60 m/s'), l: b('shpejtësia e erës deri ku projektohen strukturat 2V/3V', 'wind speed the 2V/3V structures are designed up to') },
        { v: b('5–35°', '5–35°'), l: b('këndi i pjerrësisë së strukturave në tokë', 'tilt range of the ground structures') }
      ],
      certs: [],
      families: ['mounting'],
      gallery: [
        { img: I('oneness/roofs.jpg', 'oneness', b('Çati metalike industriale me module, pamje nga ajri', 'Industrial metal roofs with modules, aerial view')), cap: b('Çati industriale', 'Industrial rooftops'), size: 'wide' },
        { img: I('oneness/carport.jpg', 'oneness', b('Parking diellor me strukturë çeliku', 'Solar carport with a steel structure')), cap: b('Parking diellor', 'Solar carport') },
        { img: I('oneness/factory.jpg', 'oneness', b('Ndërtesa e fabrikës së ONENESS', 'The ONENESS factory building')), cap: b('Fabrika', 'The factory'), size: 'half' },
        { img: I('oneness/packaging.jpg', 'oneness', b('Paketim i profileve në prodhim', 'Profiles being packed in production')), cap: b('Prodhim dhe paketim', 'Production and packing'), size: 'half' }
      ],
      sites: [{ host: 'onenesspvsystems.com', url: 'https://onenesspvsystems.com/' }]
    },
    {
      id: 'solarkit', claim: 'solarkit', sector: 'solar', name: 'SOLARKIT',
      country: b('Evropë', 'Europe'),
      role: b('Distributor B2B i pajisjeve fotovoltaike: module, inverterë, bateri', 'B2B distributor of PV equipment: modules, inverters, batteries'),
      tagline: b('Rruga e furnizimit për module, inverterë dhe bateri', 'The supply route for modules, inverters and batteries'),
      about: [
        b('SOLARKIT është distributor B2B i pajisjeve fotovoltaike me shërbime shtesë. Nisi në vitin 2016 si ekip instaluesish dhe sot furnizon projekte rezidenciale, komerciale e industriale.',
          'SOLARKIT is a value-added B2B distributor of PV equipment. It started in 2016 as a team of installers and today supplies residential, commercial and industrial projects.'),
        b('Ka menaxherë të zhvillimit të biznesit në gjuhën vendase në dhjetë vende. Katalogu përfshin module, inverterë, bateri, sisteme BESS për parqe diellore dhe struktura montimi.',
          'It has native-speaking business development managers in ten countries. The catalogue covers modules, inverters, batteries, BESS for solar parks and mounting structures.'),
        b('Në faqen e tij shfaqet si Huawei Enterprise Partner Gold dhe si distributor zyrtar i LONGi, TW Solar, SolaX dhe Deye.',
          'Its site shows it as a Huawei Enterprise Partner Gold and as an official distributor of LONGi, TW Solar, SolaX and Deye.')
      ],
      logo: L('solarkit/logo-white.png', 'dark'),
      hero: I('solarkit/park.jpg', 'solarkit', b('Park diellor në perëndim të diellit', 'Solar park at sunset'), '50% 70%'),
      card: I('solarkit/bess.jpg', 'solarkit', b('Kontejnerë baterish pranë një parku diellor', 'Battery containers beside a solar park')),
      facts: [
        { v: b('2016', '2016'), l: b('viti kur nisi, si ekip instaluesish', 'the year it started, as a team of installers') },
        { v: b('10', '10'), l: b('vende me menaxherë në gjuhën vendase', 'countries with native-speaking managers') },
        { v: b('5', '5'), l: b('marka me simbol partneri ose distributori zyrtar', 'brands with a partner or official-distributor badge') },
        { v: b('B2B', 'B2B'), l: b('furnizim për instalues dhe zhvillues projektesh', 'supply for installers and project developers') }
      ],
      certs: [],
      families: ['modules', 'inverters', 'storage'],
      brands: [
        { name: 'Huawei', img: L('solarkit/b-huawei.png'), note: b('Enterprise Partner Gold', 'Enterprise Partner Gold') },
        { name: 'LONGi', img: L('solarkit/b-longi.png'), note: b('Distributor zyrtar', 'Official distributor') },
        { name: 'Tongwei / TW Solar', img: L('solarkit/b-tw.png'), note: b('Distributor zyrtar', 'Official distributor') },
        { name: 'SolaX', img: L('solarkit/b-solax.png'), note: b('Distributor zyrtar', 'Official distributor') },
        { name: 'Deye', img: L('solarkit/b-deye.png'), note: b('Distributor zyrtar, Platinum', 'Official distributor, Platinum') }
      ],
      gallery: [
        { img: I('solarkit/bess.jpg', 'solarkit', b('Kontejnerë baterish pranë një parku diellor', 'Battery containers beside a solar park')), cap: b('BESS për parqe diellore', 'BESS for solar parks'), size: 'wide' },
        { img: I('solarkit/warehouse.jpg', 'solarkit', b('Pirun duke ngarkuar paleta në depo', 'Forklift loading pallets in the warehouse')), cap: b('Depoja', 'The warehouse') },
        { img: I('solarkit/landing.jpg', 'solarkit', b('Module fotovoltaike në një fushë', 'PV modules in a field')), cap: b('Furnizim për parqe diellore', 'Supply for solar parks'), size: 'wide' },
        { img: I('solarkit/p-catl.jpg', 'solarkit', b('Kabinet baterie CATL EnerOne+', 'CATL EnerOne+ battery cabinet')), cap: b('Ruajtje industriale', 'Industrial storage') }
      ],
      sites: [{ host: 'shop.solar-kit.eu', url: 'https://shop.solar-kit.eu/en' }]
    },
    {
      id: 'solis', claim: 'solis', sector: 'solar', name: 'Solis', legal: 'Ginlong Technologies',
      country: b('Kinë', 'China'),
      role: b('Inverterë fotovoltaikë dhe hibridë, nga shtëpia te parku diellor', 'PV and hybrid inverters, from the home to the solar park'),
      tagline: b('Inverterë për çdo shkallë impianti', 'Inverters for every plant scale'),
      about: [
        b('Solis është marka e inverterëve të Ginlong Technologies, e themeluar në vitin 2005 dhe e listuar në Bursën e Shenzhenit që nga viti 2019 (kodi 300763).',
          'Solis is the inverter brand of Ginlong Technologies, founded in 2005 and listed on the Shenzhen Stock Exchange since 2019 (code 300763).'),
        b('Produktet e saj përdoren në më shumë se 100 vende. Sipas faqes së kompanisë, ajo renditet si prodhuesi i tretë më i madh në botë i inverterëve fotovoltaikë.',
          "Its products are used in more than 100 countries. According to the company's site, it ranks as the world's third-largest PV inverter manufacturer."),
        b('Gama shkon nga inverterë trefazorë për shtëpi te seritë 1500 V për parqe diellore dhe inverterët hibridë për ruajtje. Monitorimi bëhet me SolisCloud.',
          'The range runs from three-phase home inverters to 1500 V series for solar parks and hybrid inverters for storage. Monitoring is through SolisCloud.')
      ],
      logo: L('solis/logo.png'),
      hero: I('solis/field.jpg', 'solis', b('Impiant diellor në tokë, në një fushë të gjelbër', 'Ground-mounted solar plant in a green field'), '50% 60%'),
      card: I('solis/mounted.jpg', 'solis', b('Inverter i montuar nën rreshtin e moduleve', 'Inverter mounted under the module row')),
      facts: [
        { v: b('2005', '2005'), l: b('viti i themelimit të Ginlong Technologies', 'the year Ginlong Technologies was founded') },
        { v: b('100+', '100+'), l: b('vende ku përdoren produktet', 'countries where the products are in use') },
        { v: b('Nr. 3', 'No. 3'), l: b('në botë për inverterë PV, sipas faqes së kompanisë', "worldwide in PV inverters, according to the company's site") },
        { v: b('99 %', '99 %'), l: b('efikasiteti maksimal i serisë S6-GU3P(275-350)K', 'maximum efficiency of the S6-GU3P(275-350)K series') }
      ],
      certs: ['BloombergNEF Tier 1', 'EuPD Research Top Inverter Brand', 'Shenzhen Stock Exchange 300763'],
      families: ['inverters', 'storage'],
      gallery: [
        { img: I('solis/farm.jpg', 'solis', b('Park diellor në agim', 'Solar park at sunrise'), '50% 62%'), cap: b('Parqe diellore', 'Solar parks'), size: 'wide' },
        { img: I('solis/ess.jpg', 'solis', b('Kabinete për ruajtjen e energjisë', 'Energy storage cabinets')), cap: b('Ruajtje e energjisë', 'Energy storage') },
        { img: I('solis/ci-roofs.jpg', 'solis', b('Çati komerciale me module', 'Commercial rooftops with modules')), cap: b('Çati komerciale dhe industriale', 'Commercial and industrial rooftops'), size: 'half' },
        { img: I('solis/industrial.jpg', 'solis', b('Park industrial me çati fotovoltaike, pamje nga ajri', 'Industrial park with PV rooftops, aerial view')), cap: b('Parqe industriale', 'Industrial parks'), size: 'half' }
      ],
      sites: [{ host: 'solisinverters.com', url: 'https://www.solisinverters.com/' }]
    },
    {
      id: 'neopet', claim: 'neopet', sector: 'solar', name: 'Neopet', legal: 'Neopet Ltd.',
      country: b('Bullgari', 'Bulgaria'),
      role: b('Stacione transformatore në kontejner, komutim MV dhe nënstacione', 'Containerised transformer stations, MV switchgear and substations'),
      tagline: b('Nga inverteri te pika e lidhjes', 'From the inverter to the connection point'),
      about: [
        b('Neopet punon në inxhinieri, furnizim dhe ndërtim për sektorin e energjisë dhe është në treg prej gati dhjetë vjetësh.',
          'Neopet works in engineering, procurement and construction for the energy sector and has been on the market for almost ten years.'),
        b('Prodhon stacione transformatore në kontejner për parqe diellore dhe eolike: transformator ngritës, komutim të tensionit të mesëm dhe panel të tensionit të ulët në një njësi 10\'HC ose 20\'HC.',
          "It builds containerised transformer stations for solar and wind parks: a step-up transformer, medium-voltage switchgear and a low-voltage panel in one 10'HC or 20'HC unit."),
        b('Ka projekte në Bullgari, Itali, Gjermani, Holandë, Serbi dhe Shqipëri.', 'It has projects in Bulgaria, Italy, Germany, the Netherlands, Serbia and Albania.')
      ],
      logo: L('neopet/logo.png'),
      hero: I('neopet/hero.jpg', 'neopet', b('Park fotovoltaik me stacion transformator, pamje nga ajri', 'PV plant with a transformer station, aerial view'), '50% 55%'),
      card: I('neopet/topoloveni-front.jpg', 'neopet', b('Stacion transformator në kontejner pranë moduleve', 'Containerised transformer station beside the modules')),
      facts: [
        { v: b('~10 vjet', '~10 years'), l: b('në tregun e energjisë', 'on the energy market') },
        { v: b('6', '6'), l: b('vende me projekte, mes tyre Shqipëria dhe Serbia', 'countries with projects, Albania and Serbia among them') },
        { v: b('145 kV', '145 kV'), l: b('nënstacion modular MV/HV, 40 (50) MVA', 'modular MV/HV substation, 40 (50) MVA') },
        { v: b('IP54', 'IP54'), l: b('kontejnerët e komutimit të tensionit të mesëm', 'the medium-voltage switchgear containers') }
      ],
      certs: [],
      families: ['substations'],
      gallery: [
        { img: I('neopet/workshop.jpg', 'neopet', b('Stacion transformator në punishte', 'Transformer station in the workshop')), cap: b('Montim në punishte', 'Assembly in the workshop'), size: 'wide' },
        { img: I('neopet/switchgear-room.jpg', 'neopet', b('Dhoma e komutimit të tensionit të mesëm', 'Medium-voltage switchgear room')), cap: b('Komutim MV', 'MV switchgear') },
        { img: I('neopet/open-doors.jpg', 'neopet', b('Stacion transformator me dyer të hapura', 'Transformer station with its doors open')), cap: b('Stacion në kontejner', 'Containerised station'), size: 'half' },
        { img: I('neopet/overhead.jpg', 'neopet', b('Punime në linjë ajrore, pamje nga ajri', 'Overhead line works, aerial view')), cap: b('Linja ajrore', 'Overhead lines'), size: 'half' }
      ],
      sites: [{ host: 'neopet.bg', url: 'https://www.neopet.bg/' }]
    },
    {
      id: 'energinex', claim: 'energinex', sector: 'solar', name: 'Energinex',
      country: b('Turqi · Senegal', 'Türkiye · Senegal'),
      role: b('Gjeneratorë, komutim, transformatorë dhe materiale elektrike', 'Generator sets, switchgear, transformers and electrical materials'),
      tagline: b('Energji rezervë dhe pajisje elektrike', 'Backup power and electrical equipment'),
      about: [
        b('Energinex ka selinë në Stamboll dhe një zyrë për Afrikën në Dakar. Ka mbi 15 vjet përvojë në gjeneratorë dhe materiale elektrike.',
          'Energinex is based in Istanbul with an Africa office in Dakar. It has more than 15 years of experience in generator sets and electrical materials.'),
        b('Gama përfshin gjeneratorë, kabllo, panele elektrike, transformatorë, UPS, ruajtje të energjisë, komutim dhe komplete diellore.',
          'The range covers generator sets, cables, electrical panels, transformers, UPS, energy storage, switchgear and solar kits.'),
        b('Dy nga referencat në faqen e saj janë në Kosovë: një gjenerator 1100 kVA për një qendër tregtare dhe dy njësi 275 kVA për një operator telekomi.',
          'Two of the references on its site are in Kosovo: an 1100 kVA generator set for a shopping mall and two 275 kVA units for a telecom operator.')
      ],
      logo: L('energinex/logo.png'),
      hero: I('energinex/ref-mall.jpg', 'energinex', b('Gjenerator me kabinë zëizoluese i vendosur në çati', 'Generator set with a sound-attenuated canopy installed on a roof'), '50% 45%'),
      card: I('energinex/ref-mall.jpg', 'energinex', b('Gjenerator me kabinë zëizoluese i vendosur në çati', 'Generator set with a sound-attenuated canopy installed on a roof')),
      facts: [
        { v: b('15+', '15+'), l: b('vjet përvojë në gjeneratorë dhe materiale elektrike', 'years of experience in generator sets and electrical materials') },
        { v: b('1100 kVA', '1100 kVA'), l: b('gjeneratori EB1100S i dorëzuar në Kosovë', 'the EB1100S generator set delivered in Kosovo') },
        { v: b('4 javë', '4 weeks'), l: b('afati i dorëzimit të asaj njësie', 'the delivery time of that unit') },
        { v: b('2', '2'), l: b('zyra: Stamboll dhe Dakar', 'offices: Istanbul and Dakar') }
      ],
      certs: ['ISO 9001', 'ISO 14001', 'ISO 45001'],
      families: ['substations', 'storage'],
      gallery: [
        { img: I('energinex/ref-telecom.jpg', 'energinex', b('Gjenerator pranë një ndërtese', 'Generator set beside a building')), cap: b('Gjenerator për telekom, Kosovë', 'Generator set for telecom, Kosovo'), size: 'half' },
        { img: I('energinex/trailer.jpg', 'energinex', b('Gjenerator i lëvizshëm në rimorkio', 'Mobile generator set on a trailer')), cap: b('Gjenerator i lëvizshëm', 'Mobile generator set'), size: 'half' },
        { img: I('energinex/engine.jpg', 'energinex', b('Motori i një gjeneratori', 'The engine of a generator set')), cap: b('Motori', 'The engine') },
        { img: I('energinex/ref-switchgear.jpg', 'energinex', b('Komutim 12 kV me veshje metalike', '12 kV metal-enclosed switchgear')), cap: b('Komutim 12 kV', '12 kV switchgear') },
        { img: I('energinex/solar.jpg', 'energinex', b('Module fotovoltaike', 'PV modules')), cap: b('Komplete diellore', 'Solar kits') }
      ],
      sites: [{ host: 'energinex.com', url: 'https://energinex.com/' }]
    },
    {
      id: 'kochendoerfer', claim: 'kochendoerfer', sector: 'hydro', name: 'Kochendörfer', legal: 'Kochendörfer Wasserkraftanlagen Turbinen-Maschinenbau e. K.',
      country: b('Gjermani · Turqi', 'Germany · Türkiye'),
      role: b('Turbina Kaplan, Francis dhe Pelton, rregullatorë dhe rehabilitim', 'Kaplan, Francis and Pelton turbines, governors and refurbishment'),
      tagline: b('Turbina uji që nga viti 1936', 'Water turbines since 1936'),
      about: [
        b('Kochendörfer ndërton turbina uji që nga viti 1936 në Pleystein të Gjermanisë. Është kompani familjare, sot në brezin e tretë.',
          'Kochendörfer has built water turbines in Pleystein, Germany, since 1936. It is a family company, now in its third generation.'),
        b('Prodhon turbina Kaplan, Francis dhe Pelton deri në 50 MW, rregullatorë turbinash që punojnë në qindra impiante dhe konstruksione hidromekanike. Rehabiliton të gjitha llojet e turbinave me diametër rotori deri në 5 m.',
          'It makes Kaplan, Francis and Pelton turbines up to 50 MW, turbine governors at work in hundreds of plants, and hydraulic steel structures. It refurbishes all turbine types with runner diameters up to 5 m.'),
        b('Kochendörfer Hydro në Ankara prodhon komponentë turbinash në uzinën e vet në Turqi. Faqja e saj ka edhe version në shqip.',
          'Kochendörfer Hydro in Ankara produces turbine components in its own plant in Türkiye. Its website also has an Albanian version.')
      ],
      logo: L('kochendoerfer/logo.png', 'light', true),
      hero: I('kochendoerfer/kaplan-runner.jpg', 'kochendoerfer', b('Teknik pranë fletëve të një rotori Kaplan në repartin e montimit.', 'A technician stands beside the blades of a Kaplan turbine runner.'), '65% 50%'),
      card: I('kochendoerfer/casing.jpg', 'kochendoerfer', b('Teknik pranë spirales së një turbine Francis', 'Technician at the spiral casing of a Francis turbine')),
      facts: [
        { v: b('1936', '1936'), l: b('viti i themelimit, kompani familjare në brezin e tretë', 'the founding year, a family company in its third generation') },
        { v: b('50 MW', '50 MW'), l: b('turbina Kaplan, Francis dhe Pelton deri në këtë fuqi', 'Kaplan, Francis and Pelton turbines up to this rating') },
        { v: b('> 94 %', '> 94 %'), l: b('efikasiteti maksimal i turbinave Francis, Kaplan deri 95 %', 'peak efficiency of Francis turbines, Kaplan up to 95 %') },
        { v: b('5 m', '5 m'), l: b('diametri i rotorit deri ku bëhet rehabilitimi', 'runner diameter up to which refurbishment is done') }
      ],
      certs: ['ISO 9001 (TÜV SÜD)', 'ISO 14001 (TÜV SÜD)'],
      families: ['turbines', 'electromechanical', 'refurbishment'],
      lines: [
        { name: 'Kochendörfer Hydro', logo: L('kochendoerfer/logo-hydro.png'), host: 'kochendoerfer.com.tr', url: 'https://www.kochendoerfer.com.tr/',
          note: b('Ankara, Turqi: komponentë turbinash, porta, pastrues grilash dhe tubacione', 'Ankara, Türkiye: turbine components, gates, trash-rack cleaners and penstocks') }
      ],
      gallery: [
        { img: I('kochendoerfer/kochendorfer-werkhalle.jpg', 'kochendoerfer', b('Punishtja e montimit me komponentë turbinash', 'Assembly workshop with turbine components')), cap: b('Punishtja në Pleystein', 'The workshop in Pleystein'), size: 'wide' },
        { img: I('kochendoerfer/g03.jpg', 'kochendoerfer', b('Rotor turbine Francis', 'Francis turbine runner')), cap: b('Rotor Francis', 'Francis runner') },
        { img: I('kochendoerfer/g17.jpg', 'kochendoerfer', b('Rotor turbine Pelton', 'Pelton turbine runner')), cap: b('Rotor Pelton', 'Pelton runner') },
        { img: I('kochendoerfer/g09.jpg', 'kochendoerfer', b('Rotor turbine Kaplan', 'Kaplan turbine runner')), cap: b('Rotor Kaplan', 'Kaplan runner') },
        { img: I('kochendoerfer/g15.jpg', 'kochendoerfer', b('Turbinë Francis e montuar në impiant', 'Francis turbine installed in a plant')), cap: b('Agregat i montuar', 'Installed unit') },
        { img: I('kochendoerfer/ankara.jpg', 'kochendoerfer', b('Uzina e Kochendörfer Hydro në Ankara, pamje nga ajri', 'The Kochendörfer Hydro plant in Ankara, aerial view')), cap: b('Uzina në Ankara', 'The plant in Ankara'), size: 'half' },
        { img: I('kochendoerfer/kochendorfer-cnc-fertigung.jpg', 'kochendoerfer', b('Operator në një makinë CNC', 'Operator at a CNC machine')), cap: b('Përpunim CNC', 'CNC machining'), size: 'half' }
      ],
      sites: [
        { host: 'kochendoerfer.de', url: 'https://www.kochendoerfer.de/en/', label: b('Gjermani', 'Germany') },
        { host: 'kochendoerfer.com.tr', url: 'https://www.kochendoerfer.com.tr/', label: b('Turqi', 'Türkiye') }
      ]
    },
    {
      id: 'atomsteel', claim: 'atomsteel', sector: 'steel', name: 'ATOM STEEL',
      country: b('Maqedoni e Veriut', 'North Macedonia'),
      role: b('Fabrikim çeliku dhe linja e shtyllave ATOM POLES', 'Steel fabrication and the ATOM POLES pole line'),
      tagline: b('Shtylla, direkë dhe konstruksione çeliku nga Koçani', 'Poles, masts and steel structures from Kočani'),
      about: [
        b('ATOM STEEL është kompani fabrikimi dhe inxhinierie çeliku në Koçan të Maqedonisë së Veriut. Bën shtylla, konstruksione çeliku, rezervuarë e silosë dhe mbështetëse për ndërtim tunelesh.',
          'ATOM STEEL is a steel fabrication and engineering company in Kočani, North Macedonia. It makes poles, structural steel, tanks and silos, and supports for tunnel construction.'),
        b('ATOM POLES është linja e saj e shtyllave: tetëkëndëshe 6–14 m (15–18 m me kërkesë), konike rrethore 3–12 m dhe direkë të lartë me bashkim me futje, të projektuar sipas projektit.',
          'ATOM POLES is its pole line: octagonal 6–14 m (15–18 m on request), round conical 3–12 m and slip-jointed high masts engineered per project.'),
        b('Shtyllat përkulen në një presë tandem 12 m (2 × 6 000 mm). Zinkimi në të nxehtë sipas EN ISO 1461 bëhet në uzina partnere.',
          'Poles are formed on a 12 m tandem press brake (2 × 6,000 mm). Hot-dip galvanising to EN ISO 1461 is done at partner plants.')
      ],
      logo: L('atomsteel/logo.png'),
      hero: I('atomsteel/hall.jpg', 'atomsteel', b('Sallë prodhimi me vinça urë, presë dhe prerje CNC', 'Production hall with overhead cranes, press brake and CNC cutting'), '50% 40%'),
      card: I('atomsteel/octagonal.jpg', 'atomsteel', b('Trupa shtyllash tetëkëndëshe në sallën e prodhimit', 'Octagonal pole shafts in the production hall')),
      facts: [
        { v: b('12 m', '12 m'), l: b('presë tandem për përkulje, 2 × 6 000 mm', 'tandem press brake, 2 × 6,000 mm') },
        { v: b('6–14 m', '6–14 m'), l: b('shtylla tetëkëndëshe standarde, 15–18 m me kërkesë', 'standard octagonal poles, 15–18 m on request') },
        { v: b('3–12 m', '3–12 m'), l: b('shtylla konike rrethore', 'round conical poles') },
        { v: b('EXC3', 'EXC3'), l: b('klasa e ekzekutimit sipas EN 1090-2', 'execution class under EN 1090-2') }
      ],
      certs: ['EN 1090-2 EXC3', 'EN ISO 3834-2', 'EN 40-5 · SR 10 / SR 13 (TÜV SÜD)', 'EN ISO 1461'],
      families: ['poles', 'fabrication'],
      lines: [
        { name: 'ATOM POLES', logo: L('atomsteel/poles-emblem.png'), host: 'atompoles.eu', url: 'https://atompoles.eu/',
          note: b('Linja e shtyllave të ATOM STEEL: ndriçim, hapësira publike dhe direkë të lartë', 'The ATOM STEEL pole line: lighting, public spaces and high masts') }
      ],
      gallery: [
        { img: I('atomsteel/press.jpg', 'atomsteel', b('Presë tandem për përkulje në sallën e prodhimit', 'Tandem press brake in the production hall')), cap: b('Presa tandem 12 m', 'The 12 m tandem press brake'), size: 'wide' },
        { img: I('atomsteel/crane.jpg', 'atomsteel', b('Seksion direku i ngritur me vinç', 'Mast section lifted by crane')), cap: b('Seksion direku', 'Mast section') },
        { img: I('atomsteel/lighting.jpg', 'atomsteel', b('Shtylla ndriçimi në prodhim', 'Lighting poles in production')), cap: b('Shtylla ndriçimi', 'Lighting poles') },
        { img: I('atomsteel/conical.jpg', 'atomsteel', b('Shtylla konike në prodhim serik', 'Conical poles in series production')), cap: b('Prodhim serik', 'Series production') },
        { img: I('atomsteel/welding.jpg', 'atomsteel', b('Saldim i një seksioni poligonal', 'Welding of a polygonal section')), cap: b('Saldim', 'Welding') },
        { img: I('atomsteel/trailer.jpg', 'atomsteel', b('Seksione direkësh të ngarkuara në kamion', 'Mast sections loaded on a truck')), cap: b('Gati për transport', 'Ready for transport'), size: 'half' },
        { img: I('atomsteel/tunnel.jpg', 'atomsteel', b('Konstruksion çeliku për ndërtim tuneli', 'Steel structure for tunnel construction')), cap: b('Mbështetëse për tunele', 'Tunnel supports'), size: 'half' }
      ],
      sites: [
        { host: 'atomsteel.eu', url: 'https://www.atomsteel.eu/' },
        { host: 'atompoles.eu', url: 'https://atompoles.eu/' }
      ]
    },
    {
      id: 'cemesan', claim: 'cemesan', sector: 'steel', name: 'Çemesan Group',
      country: b('Turqi · Gjermani', 'Türkiye · Germany'),
      role: b('Qendër shërbimi çeliku dhe Eurotray: kanalina, shkallë kabllore dhe mbajtëse', 'Steel service centre and Eurotray: cable trays, ladders and supports'),
      tagline: b('Nga rulonët e çelikut te trasa kabllore', 'From the steel coil to the cable route'),
      about: [
        b('Çemesan është qendër shërbimi çeliku që nga viti 1995, në Çayırova: prerje gjatësore, prerje në gjatësi, profilim në të ftohtë dhe profile sipas porosisë, përfshirë profile për montim diellor.',
          'Çemesan has been a steel service centre since 1995, in Çayırova: slitting, cut-to-length, cold forming and custom profiles, including profiles for solar mounting.'),
        b('Eurotray u themelua në vitin 2006 si pjesë e Çemesan Group. Fabrika në Dilovası punon që nga viti 2012, ndërsa Eurotray Stahl & Metall GmbH në Gjermani nga fundi i vitit 2023.',
          'Eurotray was founded in 2006 as part of Çemesan Group. The Dilovası factory has run since 2012 and Eurotray Stahl & Metall GmbH in Germany since the end of 2023.'),
        b('Në listën e referencave të Eurotray janë Parku Olimpik i Soçit, një fabrikë e Danone, DHL Operation Hub në Jordani, NNPC Towers në Abuja dhe një termocentral 450 MW në Irlandë.',
          "Eurotray's reference list includes the Sochi Olympic Park, a Danone factory, the DHL Operation Hub in Jordan, NNPC Towers in Abuja and a 450 MW power plant in Ireland.")
      ],
      logo: L('cemesan/logo.png'),
      hero: I('cemesan/warehouse.jpg', 'cemesan', b('Depo me rafte të larta çeliku dhe korridore të gjata', 'High-bay warehouse with tall steel racking and long aisles')),
      card: I('cemesan/tunnel.jpg', 'cemesan', b('Kanalina kabllore të montuara në një tunel', 'Cable trays installed in a tunnel')),
      facts: [
        { v: b('1995', '1995'), l: b('Çemesan si qendër shërbimi çeliku', 'Çemesan as a steel service centre') },
        { v: b('2006', '2006'), l: b('themelimi i Eurotray brenda grupit', 'Eurotray founded within the group') },
        { v: b('2012', '2012'), l: b('fabrika e Eurotray në Dilovası', "Eurotray's factory in Dilovası") },
        { v: b('2023', '2023'), l: b('Eurotray Stahl & Metall GmbH në Gjermani', 'Eurotray Stahl & Metall GmbH in Germany') }
      ],
      certs: [],
      families: ['trays', 'supports'],
      lines: [
        { name: 'Eurotray', logo: L('cemesan/eurotray-logo.png'), host: 'eurotray.com', url: 'https://eurotray.com/',
          note: b('Kanalina, kanalina rrjetë, shkallë kabllore, tuba, tokëzim dhe mbajtëse', 'Cable trays, wire-mesh trays, cable ladders, conduits, earthing and supports') }
      ],
      gallery: [
        { img: I('cemesan/worker.jpg', 'cemesan', b('Punëtor në linjën e prodhimit', 'Worker on the production line')), cap: b('Prodhimi', 'Production'), size: 'wide' },
        { img: I('cemesan/coils.jpg', 'cemesan', b('Rulonë çeliku pas prerjes gjatësore', 'Steel coils after slitting')), cap: b('Prerje gjatësore', 'Slitting') },
        { img: I('cemesan/factory.jpg', 'cemesan', b('Fabrika e Eurotray, pamje nga ajri', 'The Eurotray factory, aerial view')), cap: b('Fabrika në Dilovası', 'The Dilovası factory') },
        { img: I('cemesan/steel.jpg', 'cemesan', b('Profile çeliku', 'Steel profiles')), cap: b('Profile sipas porosisë', 'Custom profiles'), size: 'wide' }
      ],
      sites: [
        { host: 'cemesangroup.com', url: 'https://www.cemesangroup.com/' },
        { host: 'eurotray.com', url: 'https://eurotray.com/' }
      ]
    }
  ];

  var SITE = { t: t, hero: hero, sectorImg: sectorImg, pageImg: pageImg, famShort: famShort, stats: stats, partners: partners, products: [], references: [], img: I, b: b };

  if (typeof module !== 'undefined' && module.exports) module.exports = SITE;
  root.ENX_SITE = SITE;
})(typeof window !== 'undefined' ? window : this);
