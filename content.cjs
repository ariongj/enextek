// Text pairs are Albanian followed by English.
const pair = (sq,en) => [sq,en];
const SECTORS = {
  solar: {
    name:pair('Energji diellore','Solar energy'), short:pair('Diell','Solar'), photo:'solar.jpg',
    line:pair('Montim, prodhim dhe shndërrim i energjisë.','Mounting, generation and power conversion.'),
    intro:pair('Një sistem fotovoltaik fillon te baza e modulit dhe vazhdon deri te lidhja me rrjetin. Partnerët mbulojnë montimin, modulet, inverterët dhe nënstacionet.','A PV system spans everything from the rail beneath a module to the grid connection. The partners cover mounting, modules, inverters and substations.'),
    parts:[
      [pair('Mbështetja e modulit','Supporting the module'),pair('Oneness ofron montim me balast për çati të sheshta, si dhe profile të shkurtra për mbulesa metalike.','Oneness has ballasted mounts for flat roofs and short mounting rails for metal roofing.')],
      [pair('Prodhimi dhe ruajtja','Generation and storage'),pair('Solar Kit shpërndan pajisje Huawei dhe module LONGi e TW Solar. Solis ofron inverterë që lidhin panelet me bateritë, ndërsa Energinex ofron komplete fotovoltaike.','Solar Kit distributes Huawei equipment and LONGi and TW Solar modules. Solis offers inverters that connect panels to batteries, while Energinex supplies PV kits.')],
      [pair('Lidhja me rrjetin','Connecting to the grid'),pair('Krahas moduleve fotovoltaike, Neopet ofron stacione transformimi modulare për anën elektrike të impiantit.','Alongside PV modules, Neopet supplies modular transformer stations for the electrical side of a plant.')]
    ]
  },
  hydro: {
    name:pair('Hidroenergji','Hydropower'),short:pair('Ujë','Hydro'),photo:'hydro.jpg',
    line:pair('Nga vepra e marrjes deri te turbina.','From the water intake to the turbine.'),
    intro:pair('Lartësia e rënies dhe prurja përcaktojnë zgjedhjen e turbinës. Familjet Pelton, Francis dhe Kaplan të Kochendörfer mbulojnë kushte të ndryshme të rrjedhës.','Head and flow guide the choice of turbine. Kochendörfer’s Pelton, Francis and Kaplan families serve different hydraulic conditions.'),
    parts:[
      [pair('Marrja e ujit','Water intake'),pair('Kochendörfer Hydro në Turqi ofron porta, pajisje për pastrimin e grilave dhe tubacione nën presion që përcjellin ujin drejt turbinës.','Kochendörfer Hydro in Türkiye supplies gates, trash-rack cleaners and penstocks that carry water to the turbine.')],
      [pair('Zgjedhja e turbinës','Turbine selection'),pair('Për rënie të larta, një turbinë Pelton përdor rrymën e ujit për të vënë në lëvizje rotorin. Kochendörfer prodhon variante me bosht horizontal ose vertikal.','For high heads, a Pelton turbine uses water jets to drive its runner. Kochendörfer builds horizontal- and vertical-shaft versions.')],
      [pair('Rikonstruksioni','Refurbishment'),pair('Për hidrocentralet ekzistuese, Kochendörfer në Gjermani ofron riparimin dhe rikonstruksionin e turbinave.','For existing plants, Kochendörfer in Germany offers turbine overhaul and refurbishment.')]
    ]
  },
  steel: {
    name:pair('Konstruksione çeliku','Steel infrastructure'),short:pair('Çelik','Steel'),photo:'steel.jpg',
    line:pair('Nga bobina e çelikut te struktura e montuar.','From steel coil to installed structure.'),
    intro:pair('Një bobinë mund të bëhet profil, kanal kabllor ose pjesë e një konstruksioni. Partnerët përpunojnë çelikun dhe prodhojnë elemente për ndriçim, tunele dhe instalime industriale.','A coil can become a profile, a cable tray or part of a structure. The partners process steel and fabricate components for lighting, tunnels and industrial installations.'),
    parts:[
      [pair('Përpunimi','Steel processing'),pair('Çemesan përpunon çelikun e sheshtë me prerje gjatësore, prerje në gjatësi dhe profilim me rul.','Çemesan processes flat steel through slitting, cutting to length and roll forming.')],
      [pair('Strukturat dhe ndriçimi','Structures and lighting'),pair('Atom Steel prodhon trarë të salduar dhe struktura mbështetëse për tunele. Linja Atom Poles përfshin shtylla konike, tetëkëndore dhe kulla ndriçimi.','Atom Steel fabricates welded beams and tunnel supports. Its Atom Poles line includes conical columns, octagonal poles and high masts.')],
      [pair('Rrugët e kabllove','Cable routing'),pair('Eurotray prodhon kanalina, shkallë dhe mbajtëse mekanike për rrugët e kabllove në ndërtesa dhe infrastrukturë.','Eurotray makes trays, ladders and mechanical supports for cable routes in buildings and infrastructure.')]
    ]
  }
};
// Each entry contains a specialty, profile introduction, photo caption and technical details.
const PARTNERS = {
 oneness:{
  name:'Oneness',sector:'solar',
  role:pair('Montim fotovoltaik','PV mounting'),
  intro:pair('Sistemet e montimit përshtaten me sipërfaqen ku vendosen modulet. Oneness ofron mbështetëse me balast për çati të sheshta dhe profile për çati metalike.','The mounting system depends on the surface supporting the modules. Oneness supplies ballasted assemblies for flat roofs and rails for metal roofs.'),
  caption:pair('Profili NEO dhe blloku i balastit nën një modul.','A NEO rail and its ballast block beneath a module.'),
  facts:[
    ['NEO East–West',pair('Sistem me balast për vendosjen e moduleve në dy orientime mbi çati të sheshta.','A ballasted system for modules facing east and west on a flat roof.')],
    ['MRS-30',pair('Profil i shkurtër montimi për çati metalike.','A short mounting rail for metal roofing.')],
    ['UTR-50',pair('Profil montimi në formë U për fiksimin e moduleve.','A U-shaped mounting rail for securing modules.')]
  ]},
 solarkit:{
  name:'Solar Kit',sector:'solar',product:true,
  role:pair('Shpërndarje pajisjesh fotovoltaike','PV equipment distribution'),
  intro:pair('Solar Kit është partneri distributor për Huawei, LONGi dhe TW Solar. Gama përfshin inverterë, ruajtje energjie dhe module fotovoltaike.','Solar Kit is the distribution partner for Huawei, LONGi and TW Solar. Its range spans inverters, energy storage and PV modules.'),
  caption:pair('Modul Tongwei 470 Wp me kornizë të zezë.','Tongwei 470 Wp module with a black frame.'),
  facts:[['Huawei',pair('Inverterë fotovoltaikë dhe sisteme për ruajtjen e energjisë.','PV inverters and energy storage systems.')],['LONGi',pair('Module diellore në portofolin e shpërndarjes së Solar Kit.','Solar modules in Solar Kit’s distribution portfolio.')],['TW Solar / Tongwei',pair('Modeli TWMNH-48HW470W është një modul monokristalor i tipit N me fuqi 470 Wp.','The TWMNH-48HW470W is a 470 Wp N-type monocrystalline module.')]]},
 solis:{
  name:'Solis',sector:'solar',product:true,role:pair('Inverterë dhe ruajtje energjie','Inverters and energy storage'),
  intro:pair('Familja S6 lidh prodhimin fotovoltaik me bateritë. Solis ofron pajisje njëfazore dhe trefazore sipas instalimit elektrik.','The S6 family couples PV generation with battery storage. Solis offers single-phase and three-phase equipment to suit the electrical installation.'),
  caption:pair('Inverteri i ruajtjes së energjisë Solis S6-EH1P PLUS.','Solis S6-EH1P PLUS energy storage inverter.'),
  facts:[['S6-EH1P PLUS',pair('Inverter njëfazor për bateri me tension të ulët, në gamën 3–10 kW.','Single-phase, low-voltage battery inverter in the 3–10 kW range.')],['S6-EH3P',pair('Seria (3–12)K-H ofron një konfigurim trefazor për ruajtje energjie.','The (3–12)K-H series offers three-phase energy storage.')],[pair('Furnizimi rezervë','Backup power'),pair('Seria njëfazore PLUS mbështet integrimin e një gjeneratori për furnizim rezervë.','The single-phase PLUS series supports a generator for backup power.')]]},
 neopet:{
  name:'Neopet',sector:'solar',role:pair('Module dhe nënstacione','Modules and substations'),
  intro:pair('Neopet mbulon dy pjesë të impiantit fotovoltaik, modulet që prodhojnë energjinë dhe pajisjet që përgatisin lidhjen elektrike.','Neopet covers two parts of a PV plant, the modules that generate power and the equipment that prepares its electrical connection.'),
  caption:pair('Stacion transformimi Neopet me ndarjet e pajisjeve të hapura.','Neopet transformer station with its equipment compartments open.'),
  facts:[['SL65-54 TDP/TEP',pair('Module TOPCon në gamën 410–430 W.','TOPCon modules rated at 410–430 W.')],['SL85-66BDL',pair('Module dyfaqëshe me qeliza të përgjysmuara, në gamën 645–665 W.','Bifacial half-cut modules in the 645–665 W range.')],['MTS145C',pair('Nënstacion modular nga gama e stacioneve të transformimit të Neopet.','A modular substation in Neopet’s transformer station range.')]]},
 energinex:{
  name:'Energinex',sector:'solar',role:pair('Komplete dhe pajisje elektrike','Solar kits and electrical equipment'),
  intro:pair('Katalogu i Energinex bashkon panelet me pajisjet që duhen për të lidhur, kontrolluar dhe ruajtur energjinë e prodhuar.','Energinex pairs solar panels with equipment to connect a system, control charging and store the energy it produces.'),
  caption:pair('Panele monokristalore nga katalogu Energinex.','Monocrystalline panels from the Energinex catalogue.'),
  facts:[[pair('Panelet','Panels'),pair('Gama përfshin panele monokristalore, polikristalore dhe me shtresë të hollë.','The range includes monocrystalline, polycrystalline and thin-film panels.')],[pair('Kompletet','Kits'),pair('Kompletet diellore përfshijnë inverterë dhe rregullatorë karikimi.','Solar kits include inverters and charge controllers.')],[pair('Ruajtja dhe lidhja','Storage and connection'),pair('Bateri litiumi, kabllo dhe konektorë plotësojnë sistemin.','Lithium batteries, cabling and connectors complete the system.')]]},
 'koch-de':{
  name:'Kochendörfer',sector:'hydro',role:pair('Turbina dhe rikonstruksion · Gjermani','Turbines and refurbishment · Germany'),
  intro:pair('Kochendörfer Wasserkraftanlagen projekton turbina për hidrocentrale dhe rikonstrukton makineritë që janë tashmë në punë.','Kochendörfer Wasserkraftanlagen designs turbines for hydropower plants and refurbishes machines already in service.'),
  caption:pair('Montimi i një turbine Pelton dhe tubacioni hyrës.','A Pelton turbine assembly and its inlet piping.'),
  facts:[['Pelton',pair('Rotorë me bosht horizontal ose vertikal sipas konfigurimit të centralit.','Horizontal or vertical runners suit different plant layouts.')],['Francis & Kaplan',pair('Dy familje të tjera turbinash për kushte të ndryshme të rënies dhe prurjes.','Two further turbine families cover different head and flow conditions.')],[pair('Rikonstruksioni','Overhaul'),pair('Për centralet në shfrytëzim, shërbimet përfshijnë riparimin dhe rinovimin e turbinës.','Services for existing plants include turbine repair and refurbishment.')]]},
 'koch-tr':{
  name:'Kochendörfer Hydro',sector:'hydro',role:pair('Turbina dhe vepra e marrjes · Turqi','Turbines and intake equipment · Türkiye'),
  intro:pair('Kochendörfer Hydro në Ankara prodhon pajisje elektromekanike për rrugën që ndjek uji nga vepra e marrjes deri te rotori.','Ankara-based Kochendörfer Hydro manufactures electromechanical equipment for the water path from the intake to the runner.'),
  caption:pair('Detaj i një flete të rotorit dhe fiksimit të saj.','A runner blade and its bolted connection.'),
  facts:[[pair('Turbina hidraulike','Hydraulic turbines'),pair('Gama përfshin Pelton për rënie të larta, si dhe familjet Francis e Kaplan.','The range includes Pelton for high-head sites as well as Francis and Kaplan machines.')],[pair('Pastrimi i grilave','Trash-rack cleaning'),pair('Pajisjet ndihmojnë në heqjen e materialeve që grumbullohen në hyrjen e ujit.','Intake cleaners remove debris that collects at the water entrance.')],[pair('Porta dhe tubacione','Gates and penstocks'),pair('Portat kontrollojnë rrjedhën, ndërsa tubacioni nën presion e dërgon ujin drejt turbinës.','Gates control the flow and the penstock carries pressurised water to the turbine.')]]},
 atompoles:{
  name:'Atom Poles',sector:'steel',role:pair('Shtylla dhe kulla ndriçimi','Lighting poles and high masts'),
  intro:pair('Linja e shtyllave të Atom Steel përfshin kolona standarde dhe kulla shumëseksionale. Elementet formohen dhe saldohen në uzinën e Koçanit.','Atom Steel’s pole line spans standard columns and multi-section high masts. Sections are formed and welded at the Kočani plant.'),
  caption:pair('Shtylla tetëkëndore me pllaka bazamenti në uzinën e Koçanit.','Octagonal shafts with base plates at the Kočani plant.'),
  facts:[[pair('Shtylla tetëkëndore','Octagonal columns'),pair('Gama standarde ka lartësi nga 6 deri në 14 m.','The standard range runs from 6 to 14 m.')],[pair('Shtylla konike të rrumbullakëta','Round conical poles'),pair('Gama me trup njëpjesësh ka lartësi 3–12 m.','The single-piece conical range spans 3–12 m.')],[pair('Kulla ndriçimi','High masts'),pair('Trupat poligonalë përbëhen nga disa seksione që futen njëri brenda tjetrit.','Polygonal shafts use multiple slip-jointed sections.')]]},
 atomsteel:{
  name:'Atom Steel',sector:'steel',role:pair('Fabrikim strukturash metalike','Structural steel fabrication'),
  intro:pair('Atom Steel prodhon elemente metalike për objekte industriale dhe infrastrukturë, nga trarët e salduar deri te mbështetëset e tuneleve.','Atom Steel fabricates metalwork for industry and infrastructure, ranging from welded beams to tunnel supports.'),
  caption:pair('Trarë çeliku të salduar në linjën e fabrikimit.','Welded steel beams on the fabrication line.'),
  facts:[[pair('Trarë të salduar','Welded beams'),pair('Prodhim trarësh për montimin e konstruksioneve metalike.','Beam fabrication for structural assemblies.')],[pair('Mbështetëse tunelesh','Tunnel supports'),pair('Elemente metalike për mbështetjen e tuneleve.','Steel support structures for tunnel works.')],[pair('Depozita nëntokësore','Underground tanks'),pair('Portofoli përfshin depozita me një ose me dy mure.','The range includes both single- and double-skin storage tanks.')]]},
 eurotray:{
  name:'Eurotray',sector:'steel',role:pair('Rrugë kabllore dhe sisteme mbajtëse','Cable routing and support systems'),
  intro:pair('Eurotray, pjesë e Çemesan Group, prodhon sisteme për të mbajtur dhe drejtuar kabllot në ndërtesa, tunele dhe instalime industriale.','Part of Çemesan Group, Eurotray manufactures systems that support and route cables in buildings, tunnels and industrial installations.'),
  caption:pair('Kanalina dhe mbajtëse kabllosh mbi një tunel rrugor.','Overhead cable trays and support brackets in a road tunnel.'),
  facts:[[pair('Kanalina çeliku','Steel cable trays'),pair('Variante të shpuara ose të mbyllura për konfigurime të ndryshme të rrugëve kabllore.','Perforated and enclosed trays for different cable routes.')],['ELX & ETT',pair('Shkallë ELX për ngarkesa të rënda dhe kanalina ETT me rrjetë teli.','ELX extra-heavy-duty cable ladders and ETT wire-mesh trays.')],[pair('Mbajtëse modulare','Modular supports'),pair('Sisteme mekanike për ngarkesa të lehta, të mesme dhe të rënda.','Mechanical support systems for light, medium and heavy loads.')]]},
 cemesan:{
  name:'Çemesan Group',sector:'steel',role:pair('Përpunim i çelikut të sheshtë','Flat steel processing'),
  intro:pair('Përmes Çemesan Yassı Metal, grupi përpunon bobina çeliku në shirita, fletë dhe profile sipas kërkesave të prodhimit.','Through Çemesan Yassı Metal, the group turns steel coils into strip, sheet and profiles to suit manufacturing requirements.'),
  caption:pair('Çelik i sheshtë gjatë prerjes gjatësore në linjën e prodhimit.','Flat steel passing through a precision slitting line.'),
  facts:[[pair('Prerja gjatësore','Slitting'),pair('Bobinat ndahen në shirita më të ngushtë për përpunim të mëtejshëm.','Coils are divided into narrower strips for further processing.')],[pair('Prerja në gjatësi','Cut to length'),pair('Çeliku i sheshtë pritet në fletë sipas përmasave të kërkuara.','Flat stock is cut into sheets to the required dimensions.')],[pair('Profile me porosi','Custom profiles'),pair('Profilimi me rul, shpimi dhe saldimi krijojnë pjesë për përdorime të veçanta.','Roll forming, punching and welding produce application-specific sections.')]]}
};
const PROJECTS = require('./flagship-projects.json');
module.exports = { SECTORS, PARTNERS, PROJECTS };
