const { SECTORS, PARTNERS, PROJECTS } = require('./content.cjs');
const detailViews = require('./detail-views.cjs');
const createStudio = require('./dist/studio.js');
const {renderExplorer,equipmentIndex,briefSelection}=require('./explorer-view.cjs');
const {views, catalogIndex, catalog, partnerId} = require('./catalog.cjs');
const editorial = require('./editorial.cjs');
const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);
const sectors = Object.keys(SECTORS), partners = Object.keys(PARTNERS);
const origin = 'https://ariongj.github.io/enextek';
const e = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const routes = ['index','studio','sectors','partners','projects','brief',...sectors.map(k=>'installation-'+k),...sectors.map(x=>'sector-'+x),...partners.map(x=>'partner-'+x),...sectors.map(x=>'project-'+x)];
const i18n = require('./dist/experience/languages.js');
const locales = Object.keys(i18n.names);
const translations = Object.fromEntries(locales.filter(code=>!['sq','en'].includes(code)).map(code=>[
  code, JSON.parse(fs.readFileSync(path.join(__dirname,'locales',code+'.json'),'utf8'))
]));
globalThis.ENX_TRANSLATIONS = translations;
fs.writeFileSync('dist/experience/translations.js','window.ENX_TRANSLATIONS='+JSON.stringify(translations).replaceAll('<','\\u003c')+';\n');
fs.writeFileSync('dist/experience/flagships.js','window.ENX_FLAGSHIPS='+JSON.stringify(require('./flagship-refs.cjs'))+';\n');
const experience = fs.readFileSync('experience.html','utf8');
const equipment = Object.fromEntries(['sq','en'].map(lang=>[lang,{...equipmentIndex(lang),...catalogIndex(lang)}]));
fs.writeFileSync('dist/experience/equipment.js','window.ENX_ITEMS='+JSON.stringify(equipment).replaceAll('<','\\u003c')+';\n');
function build(lang,route){
 const sq=lang==='sq', t=(a,b)=>sq?a:i18n.translate(lang,b), local=v=>Array.isArray(v)?t(...v):v;
 const base=sq?'':'../';
 const file=r=>r+'.html', asset=p=>base+'assets/'+p;
 const brand=(reverse=false)=>`<img width="374" height="88" class="enextek-logo" src="${asset('identity/enextek'+(reverse?'-reverse':'')+'.svg')}" alt="Enextek">`;
 const l=(r,txt,cls='')=>`<a href="${file(r)}" class="${cls}">${txt}</a>`;
 const img=(p,alt='',classes='',attrs='loading="lazy"')=>`<img src="${asset(p)}" class="${classes}" alt="${e(alt)}" ${attrs}>`;
 const logo=id=>img('partners/'+id+'-logo.'+(PARTNERS[id].sector==='solar'?'png':'webp'),PARTNERS[id].name);
 const sectorName=k=>local(SECTORS[k].name), short=k=>t({solar:'Diellore',hydro:'Hidroenergji',steel:'Çelik'}[k],{solar:'Solar',hydro:'Hydro',steel:'Steel'}[k]);
 const cat=views({lang,asset,e,t,sectorName});
 const sect=t('Sektorët','Sectors'), net=t('Partnerët','Partners'), proj=t('Projektet','Projects'), brief=t('Përgatit kërkesën','Project brief');
 const crumb=(r,n)=>`<div class="crumb">${l('index','Enextek')} <span>/</span> ${l(r,n)}</div>`;
 const label=s=>`<span class="label">${s}</span>`;
 const {photograph,system,sectorEntry}=detailViews({t,local,l,img,sectorName,SECTORS,PARTNERS});
 const lead=(title,desc='')=>`<section class="pageintro"><div class="inner leadlayout"><div><div class="crumb">${l('index','Enextek')} <span>/</span> ${({partners:net,projects:proj,sectors:sect,brief})[route]}</div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div></div></section>`;
 const rowPhoto=(photo,alt,credit,first,creditPhoto)=>`<figure>${img(photo,alt,'rowphoto',first?'fetchpriority="high"':'loading="lazy"')}<figcaption>${creditPhoto==='cases/flagship-hydro.webp'?`<a href="${asset('cases/mapragg-credit.txt')}">${e(credit)}</a>`:e(credit)}</figcaption></figure>`;
 const head=(title,link='')=>`<div class="sectionhead"><h2>${title}</h2>${link}</div>`;
 const partnerCard=id=>{const p=PARTNERS[id];return `<article class="partner" data-sector="${p.sector}" data-terms="${e([p.name,local(p.role),sectorName(p.sector),...p.facts.flatMap(([a,b])=>[local(a),local(b)])].join(' '))}"><a href="${file('partner-'+id)}"><div class="directory-logo">${logo(id)}</div><div class="titlerow"><h3>${p.name}</h3></div><p>${local(p.role)}</p></a></article>`};
 const story=(k)=>{const c=PROJECTS[k];return `<a class="story" href="${file('project-'+k)}"><div class="pic">${img(c.photo,local(c.alt))}</div><div class="storytext">${label(local(c.place))}<h3>${local(c.title)}</h3><p>${PARTNERS[c.partner].name}</p></div></a>`};
 const storySet=(ks)=>`<div class="storygrid">${ks.map(story).join('')}</div>`;
 const facts=(items,title)=>`<section class="inner section two"><h2>${title}</h2><dl class="factlist">${items.map(([name,value])=>`<div><dt>${local(name)}</dt><dd>${local(value)}</dd></div>`).join('')}</dl></section>`;
 const callout=(k='')=>`<aside class="briefband"><div class="inner"><div><h2>${t('Çfarë pajisjesh ju duhen?','What equipment does your project need?')}</h2></div><a class="btn accent" href="brief.html${k?'?sector='+k:''}">${brief}</a></div></aside>`;
 let active='', title='',desc='',main='';
 if(route==='index'){
  return experience.replaceAll('{{LANG}}',lang).replaceAll('{{BASE}}',base)
    .replaceAll('{{TITLE}}',t('Energji dhe infrastrukturë','Energy and infrastructure'))
    .replaceAll('{{SOLAR}}',short('solar')).replaceAll('{{HYDRO}}',short('hydro')).replaceAll('{{STEEL}}',short('steel'));
 } else if(route==='studio'){
  title=t('Studio e pajisjeve','Equipment studio');
  desc=t('Shikoni filmin dhe eksploroni pajisjet pjesë pas pjese.','Watch the film and inspect the equipment component by component.');
  const studio=createStudio(lang,base,'solar');
  main='<div class="enextek-exhibit">'+studio.hero()+studio.indexStudies()+'</div>';
  main+=`<section class="inner section"><h2>${t('Instalimet konceptuale','Concept installations')}</h2> <figure class="model"><div class="model-window"><div class="model-art"><div class="model-surface">${img('energy-model.webp',t('Maket konceptual me panele diellore, hidrocentral dhe urë çeliku.','Concept model showing solar arrays, a hydropower station and a steel bridge.'),'model-image','fetchpriority="high"')}<canvas class="model-flow" aria-hidden="true"></canvas></div>${sectors.map(k=>`<a class="pin pin-${k}" href="${file('sector-'+k)}" aria-label="${sectorName(k)}"><i aria-hidden="true">+</i><span>${short(k)}</span></a>`).join('')}</div></div>
 <figcaption class="model-control"><span>${t('Maket konceptual','Concept model')}</span><div><button type="button" id="model-motion" hidden></button><button type="button" id="tour" aria-expanded="false" aria-controls="model-tour" hidden>${t('Nis prezantimin','Start tour')}</button></div></figcaption>
 <div class="model-tour" id="model-tour" hidden><div class="tour-stops" role="group" aria-label="${t('Sektori në fokus','Featured sector')}">${sectors.map(k=>`<button type="button" data-stop="${k}">${short(k)}</button>`).join('')}</div>${sectors.map(k=>`<p data-tour-copy="${k}" hidden>${local(SECTORS[k].line)} ${l('sector-'+k,t('Shiko sektorin','View sector'),'textlink')}</p>`).join('')}</div></figure></section>`;
 } else if(route.startsWith('installation-')){
   const key=route.slice('installation-'.length);
   active='installations';title=t('Instalimet','Installations')+' · '+sectorName(key);
   desc=t('Zgjidhni pajisjet në një instalim konceptual dhe shtojini në kërkesën për projektin.','Explore a concept installation and select equipment for your project brief.');
   main=renderExplorer(lang,key,base);
 } else if(route==='sectors'){
 active='sectors';title=sect;desc=t('Ndiqni rrugën nga komponenti te impianti. Çdo sektor lidh pajisjet me prodhuesit dhe shembuj nga terreni.','Trace each system from component to installation. Explore its equipment, manufacturers and field references.');
 main=lead(title)+`<div class="inner sectorrows">${sectors.map(k=>`<article>${rowPhoto('editorial/'+k+'.webp',local(editorial.photos[k].alt),editorial.photos[k].source,k===sectors[0])}<div><h2>${l('sector-'+k,sectorName(k))}</h2><p>${local(SECTORS[k].intro)}</p>${l('sector-'+k,t('Pajisjet dhe partnerët','Equipment and partners'),'textlink')}</div></article>`).join('')}</div>`+callout();
 } else if(route==='partners'){
 active=route;title=t('Partnerët dhe pajisjet','Partners and equipment');desc=t('Kërkoni sipas emrit, modelit ose llojit të pajisjes për të gjetur partnerin që ju duhet.','Search by company, model or equipment type to find the right partner for your project.');
 main=lead(title)+`<section class="inner directory"><div class="toolbar"><div class="filters" aria-label="${sect}">${['all',...sectors].map(k=>`<button type="button" data-filter="${k}" aria-pressed="${k==='all'}">${k==='all'?t('Të gjithë','All sectors'):short(k)}</button>`).join('')}</div><label class="search"><span class="lens" aria-hidden="true"></span><input type="search" id="search" aria-label="${t('Kërko partner ose pajisje','Search partners or equipment')}" placeholder="${t('Kërko partner ose pajisje','Search partners or equipment')}"></label></div><p id="results" class="result" role="status"></p><div class="cardgrid">${partners.map(partnerCard).join('')}</div><div id="empty" hidden><h2>${t('Nuk u gjet asnjë partner','No matching partners')}</h2><button class="btn outline" id="clear">${t('Pastro kërkimin','Clear search')}</button></div></section>`+callout();
 } else if(route==='projects'){
 active=route;title=t('Projektet e partnerëve','Partner projects');desc=t('Tri instalime tregojnë si përdoren pajisjet e partnerëve, nga një park fotovoltaik në Kinë deri te tuneli i metrosë në Porto.','Three installations show partner equipment in service, from a solar park in China to a metro tunnel in Porto.');
 main=lead(title)+`<section class="inner projectrows">${sectors.map(k=>{const c=PROJECTS[k];return `<article>${rowPhoto(c.photo,local(c.alt),local(c.place)+' · '+c.credit,k===sectors[0],c.photo)}<div><h2>${l('project-'+k,local(c.title))}</h2><p>${local(c.intro)}</p>${l('project-'+k,t('Lexo për projektin','Read project story'),'textlink')}</div></article>`}).join('')}</section>`+cat.projectIndex()+callout();
 } else if(route==='brief'){
 active=route;title=t('Kërkesa për projektin','Your project brief');desc=t('Përmblidhni nevojat teknike dhe shkarkoni një kopje për t’ia dërguar ekipit tuaj. Të dhënat mbeten në këtë pajisje.','Outline your technical requirements and download a copy to share with your team. Your entries stay on this device.');
 main=lead(title,desc)+`<section class="inner briefgrid"><form id="brief"><label>${t('Emri i projektit','Project name')}<input required maxlength="160" name="name" autocomplete="off"></label><label>${sect}<select name="sector"><option value="">${t('Zgjidhni sektorin','Choose a sector')}</option><option value="multi">${t('Disa sektorë','Multiple sectors')}</option>${sectors.map(k=>`<option value="${k}">${sectorName(k)}</option>`).join('')}</select></label><label>${t('Vendndodhja (opsionale)','Location (optional)')}<input name="location" maxlength="200"></label>${cat.form()}${briefSelection(lang)}<label>${t('Pajisjet dhe kërkesat teknike','Equipment and technical requirements')}<textarea required name="requirements" rows="5" maxlength="6000" placeholder="${t('P.sh. lloji i pajisjes, përmasat, kapaciteti ose afati.','For example, equipment type, dimensions, capacity or timing.')}"></textarea></label><button class="btn ink" type="submit">${t('Shkarko kërkesën (.txt)','Download brief (.txt)')}</button><p role="status" id="saved"></p></form><aside><h2>${t('Gjeni pajisjet për projektin tuaj.','Find equipment for your project.')}</h2><p>${t('Krahasoni familjet e produkteve dhe përfshini modelin ose partnerin përkatës në kërkesë.','Browse product families and include the relevant model or partner in your brief.')}</p>${l('partners',net,'textlink')}</aside></section>`;
 } else {
 const split=route.indexOf('-'),type=route.slice(0,split),id=route.slice(split+1);
 const p=PARTNERS[id],s=SECTORS[id],c=PROJECTS[id];
 const item=type==='partner'?p:type==='sector'?s:c;
 const k=type==='partner'?p.sector:id;
 active={partner:'partners',sector:'sectors',project:'projects'}[type];
 title=type==='partner'?p.name:type==='sector'?sectorName(id):local(c.title);desc=local(item.intro);
 const parent={sectors:sect,partners:net,projects:proj}[active];
 const photo=type==='partner'?'partners/'+id+'.webp':type==='project'?c.photo:s.photo;
 const caption=type==='partner'?local(p.caption)+' · '+p.name:type==='project'?local(c.alt)+' · '+c.credit:'';
 const introLabel=type==='partner'?local(p.role):type==='project'?local(c.place)+' / '+PARTNERS[c.partner].name:t('Teknologjia dhe pajisjet','Technology and equipment');
 main=`<section class="detailtop"><div class="inner">${crumb(active,parent)}<div class="feature"><div>${type==='partner'?`<div class="featurelogo">${logo(id)}</div>`:''}${label(introLabel)}<h1>${title}</h1><p>${desc}</p>${type==='project'?l('partner-'+c.partner,t('Profili i partnerit','Partner profile'),'textlink'):type==='partner'?sectorEntry(id):''}</div>${type==='partner'?photograph(id):type==='sector'?system(k):`<figure class="${item.product?'product':''}">${img(photo,caption,'','fetchpriority="high"')}${caption?`<figcaption>${photo==='cases/flagship-hydro.webp'?`<a href="${asset('cases/mapragg-credit.txt')}">${e(caption)}</a>`:e(caption)}</figcaption>`:''}</figure>`}</div></div></section>`;
 if(type==='sector')main=cat.sector(k)+`<section class="inner section">${system(k)}</section>`;
 if(type==='sector')main+=`<section class="pale" id="sector-partners"><div class="inner section">${head(t('Partnerët e sektorit','Sector partners'))}<div class="cardgrid">${partners.filter(id=>PARTNERS[id].sector===k).map(partnerCard).join('')}</div></div></section>`;
 if(type==='partner')main+=facts(p.facts,t('Pajisjet dhe përdorimi','Equipment and applications'));
 if(type==='project')main+=facts(c.facts,t('Të dhënat e projektit','Project details'));
 if(type==='partner'){
   const related=catalog.products.filter(p=>partnerId(p)===id || (id==='koch-tr'&&p.partner==='kochendoerfer') || (id==='cemesan'&&p.partner==='cemesan'));
   if(related.length)main+=`<div class="inner cat-related"><h2>${t('Në katalog','In the catalog')}</h2>${related.map(p=>`<a href="sector-${k}.html#item-${p.id}">${e(t(p.name.sq,p.name.en))}</a>`).join('')}</div>`;
 }
 const show=type==='project'?sectors.filter(x=>x!==k):type==='sector'||PROJECTS[k].partner===id?[k]:[];
 if(show.length)main+=`<section class="field"><div class="inner section">${head(t('Nga terreni','In the field'))}${storySet(show)}</div></section>`;
 main+=callout(k);
 }
 const studioEnabled=route==='studio';
 if(route.startsWith('installation-')||route.startsWith('sector-')){
   main+=`<div class="inner ed-studio-link">${l('studio',t('Shiko filmin dhe modelet e pajisjeve','View the film and equipment models'),'ed-textlink')}</div>`;
 }
 const nav=[['installations',t('Instalimet','Installations')],['sectors',sect],['partners',net],['projects',proj]].map(([r,txt])=>`<a href="${file(r==='installations'?'installation-solar':r)}" ${active===r?'aria-current="page"':''}>${txt}</a>`).join('');
 const pathFor = code => (code === 'sq' ? '' : code + '/') + file(route);
 const languageMenu = i18n.picker(lang, code=>base+pathFor(code));
 const alternates = locales.map(code=>`<link rel="alternate" hreflang="${code}" href="${origin}/${pathFor(code)}">`).join('');
 const localeScript = translations[lang] ? `<script defer src="${base}experience/translations.js"></script>` : '';
 const atlasEnabled=route.startsWith('installation-')||route.startsWith('sector-')||route==='brief';
 if (route.startsWith('installation-')||route==='brief') {
   main+=`<div class="inner atlas-download">${route.startsWith('installation-')?`<a data-kit-nav href="sector-${route.slice(13)}.html#products">${t('Shiko katalogun e pajisjeve','Browse the equipment catalog')}</a>`:''}<a href="${asset('Enextek-Prezantim.pdf')}" download="Enextek-Prezantim.pdf">${t('Shkarko prezantimin e Enextek (PDF)','Download the Enextek presentation (PDF, Albanian)')}</a></div>`;
 }
 const address=origin+'/'+pathFor(lang);
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${e(title)} | Enextek</title><meta name="description" content="${e(desc)}"><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="${address}">${alternates}<meta property="og:title" content="${e(title)} | Enextek"><meta property="og:description" content="${e(desc)}"><meta property="og:image" content="${origin}/assets/editorial/${route.startsWith('sector-')?route.slice(7):'solar'}.webp"><meta name="theme-color" content="#060809"><link rel="icon" href="${asset('icon.svg')}"><link rel="stylesheet" href="${base}style.css"><link rel="stylesheet" href="${base}experience/languages.css?v=8"><script defer src="${base}experience/languages.js"></script>${localeScript}<link rel="stylesheet" href="${base}catalog.css">${atlasEnabled?`<link rel="stylesheet" href="${base}atlas.css"><script type="application/json" id="equipment-index">${JSON.stringify({...equipmentIndex(lang),...catalogIndex(lang)}).replaceAll('<','\\u003c')}</script><script defer src="${base}atlas.js"></script>`:''}<script defer src="${base}app.js"></script>${studioEnabled?`<link rel="stylesheet" href="${base}studio.css"><script defer src="${base}models.js"></script><script defer src="${base}studio.js"></script>`: ''}${route==='studio'?`<script defer src="${base}model-motion.js"></script>`: /^(sector|partner)(s$|-)/.test(route)?`<link rel="stylesheet" href="${base}detail-motion.css"><script defer src="${base}detail-motion.js"></script>`:''}<link rel="stylesheet" href="${base}identity.css?v=8">${route.startsWith('sector-')?`<script>if(!location.hash&&!location.search)location.replace("index.html#${route.slice(7)}")</script>`:''}</head><body data-page="${route}"><a class="skip" href="#main">${t('Kalo te përmbajtja','Skip to content')}</a><header><div class="inner mast">${l('index',brand(true),'brand')}<nav aria-label="${t('Navigimi kryesor','Main navigation')}">${nav}</nav><div class="actions">${languageMenu}${l('brief',brief,'headbrief')}<button id="menu" aria-controls="mobile" aria-expanded="false" aria-label="${t('Menuja','Menu')}"><i></i><i></i></button></div></div><nav id="mobile" aria-label="${t('Menuja','Mobile menu')}" hidden>${nav}${l('brief',brief)}</nav></header><main id="main" tabindex="-1">${main}</main><footer><div class="inner"><div>${l('index',brand(true),'brand')}<p>${t('Energji dhe infrastrukturë','Energy and infrastructure')}</p></div><nav aria-label="${t('Navigimi në fund','Footer navigation')}">${nav}${l('studio',t('Studio','Studio'))}${l('brief',brief)}</nav></div><div class="footer-signature inner" aria-hidden="true"><img src="${asset('identity/enextek-reverse.svg')}" alt="" loading="lazy"></div><small class="inner footer-build-credit">${t('Realizuar nga Departamenti i IT-së','Built by the IT Department')}</small></footer></body></html>`;
}
for(const lang of locales){
 const out=lang==='sq'?'dist':path.join('dist',lang);fs.mkdirSync(out,{recursive:true});
 for(const route of routes)fs.writeFileSync(path.join(out,route+'.html'),build(lang,route));
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nDisallow: /\n');
fs.writeFileSync('dist/404.html','<!doctype html><html lang="sq"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 | Enextek</title><link rel="stylesheet" href="/enextek/style.css"><link rel="stylesheet" href="/enextek/identity.css?v=8"><main class="inner section"><h1>404</h1><p>Faqja nuk u gjet. / Page not found.</p>'+locales.map(code=>`<a class="btn outline" href="/enextek/${code==='sq'?'':code+'/'}index.html" lang="${code}">${i18n.names[code]}</a>`).join(' ')+'</main></html>');
