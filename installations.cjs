// Each entry connects a point in a concept illustration to the partner catalogue.
const p = (sq,en) => [sq,en];
const installations = {
  solar: {
    title:p('Park fotovoltaik','Solar park'),
    summary:p('Nga rreshtat e moduleve te nënstacioni, ndiqni pajisjet që prodhojnë, shndërrojnë dhe përcjellin energjinë.','Follow the equipment that generates, converts and transfers electricity, from the module rows to the substation.'),
    alt:p('Maket ilustrues i një parku diellor me rreshta panelesh, inverterë dhe nënstacion.','Concept model of a solar park with panel rows, inverter cabinets and a substation.'),
    points:[
      ['modules',p('Module fotovoltaike','PV modules'),p('Qelizat fotovoltaike prodhojnë rrymë të vazhduar. Solar Kit shpërndan module LONGi dhe TW Solar, ndërsa gama e Neopet përfshin module TOPCon dhe module dyfaqëshe.','PV cells generate direct current. Solar Kit distributes LONGi and TW Solar modules, while Neopet’s range includes TOPCon and bifacial modules.'),['solarkit','neopet','energinex'],[33,35]],
      ['mounting',p('Struktura e montimit','Module supports'),p('Profilet mbajnë modulet në këndin e instalimit dhe përcjellin ngarkesat në bazament. Oneness ofron familje të veçanta montimi për tokë dhe për çati.','The supporting frame sets the module angle and transfers loads to the foundations. Oneness has mounting families for both ground and roof installations.'),['oneness'],[39,60]],
      ['inverters',p('Inverterët','Inverters'),p('Inverteri kthen rrymën e vazhduar të paneleve në rrymë alternative. Solis prodhon inverterë fotovoltaikë dhe pajisje për ruajtje energjie. Solar Kit shpërndan inverterë Huawei.','An inverter converts the panels’ DC output to AC. Solis manufactures PV and storage inverters. Solar Kit distributes Huawei inverters.'),['solis','solarkit'],[73,54]],
      ['substation',p('Nënstacioni modular','Modular substation'),p('Nënstacioni bashkon pajisjet e transformimit dhe të lidhjes elektrike në një njësi. MTS145C është një nga modelet modulare të Neopet.','The substation brings transformation and electrical connection equipment together in one unit. The MTS145C is one of Neopet’s modular models.'),['neopet'],[78,25]]
    ]
  },
  hydro:{
    title:p('Hidrocentral me rrjedhje','Run-of-river hydropower'),
    summary:p('Ndiqni rrugën e ujit nga vepra e marrjes deri te makina që e kthen rrjedhën në rrotullim.','Trace the water from the intake to the machine that turns flow into rotation.'),
    alt:p('Maket i një hidrocentrali me grilë në hyrje, tubacion dhe sallë makinerish të hapur.','Cutaway hydropower model showing an intake screen, penstock and open powerhouse.'),
    points:[
      ['intake',p('Vepra e marrjes','Water intake'),p('Grilat kapin materiale që mund të hyjnë në rrugën e ujit. Kochendörfer Hydro ofron pajisje për pastrimin e grilave dhe porta që kontrollojnë rrjedhën.','Intake screens intercept debris before it enters the water passage. Kochendörfer Hydro supplies trash-rack cleaners and gates that control the flow.'),['koch-tr'],[21,32]],
      ['penstock',p('Tubacioni nën presion','Penstock'),p('Tubacioni e çon ujin nën presion nga vepra e marrjes drejt turbinës. Është pjesë e gamës së pajisjeve hidromekanike të Kochendörfer Hydro.','The penstock carries pressurised water from the intake towards the turbine. It is part of Kochendörfer Hydro’s range of hydromechanical equipment.'),['koch-tr'],[40,41]],
      ['turbine',p('Turbina hidraulike','Hydraulic turbine'),p('Turbina kthen energjinë e ujit në rrotullim të boshtit. Gama e Kochendörfer përfshin Pelton, Francis dhe Kaplan. Zgjedhja varet nga rënia dhe prurja në objekt.','The turbine turns the energy of moving water into shaft rotation. Kochendörfer’s range includes Pelton, Francis and Kaplan machines. The choice depends on site head and flow.'),['koch-de','koch-tr'],[65,52]]
    ]
  },
  steel:{
    title:p('Repart i konstruksioneve metalike','Structural steel workshop'),
    summary:p('Nga bobina te trari i montuar, shihni se ku përdoren çeliku i përpunuar, sistemet mbajtëse dhe shtyllat e ndriçimit.','From coil stock to installed beams, see where processed steel, support systems and lighting columns are used.'),
    alt:p('Maket i një reparti me skelet çeliku, kanalina, bobinë dhe shtyllë ndriçimi në oborr.','Open steel workshop with structural framing, cable trays, coil stock and a yard lighting column.'),
    points:[
      ['coil',p('Bobina e çelikut','Steel coil'),p('Çeliku i sheshtë mund të ndahet në shirita ose të pritet në fletë sipas gjatësisë së kërkuar. Këto procese janë pjesë e veprimtarisë së Çemesan Yassı Metal.','Flat steel can be slit into narrower strips or cut into sheets to length. These processes form part of Çemesan Yassı Metal’s operations.'),['cemesan'],[18,75]],
      ['beams',p('Trarë strukturorë','Structural beams'),p('Trarët dhe kolonat formojnë skeletin mbajtës të repartit. Atom Steel prodhon trarë të salduar dhe konstruksione çeliku për përdorime industriale.','Beams and columns form the building’s load-bearing frame. Atom Steel fabricates welded beams and structural steel for industrial applications.'),['atomsteel'],[31,14]],
      ['trays',p('Rruga e kabllove','Cable routing'),p('Kanalinat e mbajnë instalimin elektrik përgjatë strukturës. Eurotray prodhon kanalina të shpuara, shkallë kabllore dhe sisteme mekanike mbajtëse.','Trays carry electrical cables along the structure. Eurotray produces perforated trays, cable ladders and mechanical support systems.'),['eurotray'],[67,34]],
      ['column',p('Shtylla e ndriçimit','Lighting column'),p('Shtylla vendos ndriçuesin mbi zonën e shërbimit në oborr. Atom Poles ofron shtylla standarde tetëkëndore dhe variante konike të rrumbullakëta.','The column positions a luminaire over the service yard. Atom Poles offers standard octagonal columns and round conical poles.'),['atompoles'],[84,53]]
    ]
  }
};
module.exports = installations;
