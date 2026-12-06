const {translate} = require('./dist/experience/languages.js');
const installations = require('./installations.cjs');
const { SECTORS, PARTNERS } = require('./content.cjs');

function equipmentIndex(lang) {
  const local=v=>Array.isArray(v)?(lang==='sq'?v[0]:translate(lang,v[1])):v;
  return Object.fromEntries(Object.entries(installations).flatMap(([key,scene]) =>
    scene.points.map(([slug,label,,partners])=>[key+'-'+slug,{
      name:local(label), sector:key, sectorName:local(SECTORS[key].name),
      partners:partners.map(p=>PARTNERS[p].name).join(' · ')
    }])
  ));
}
function renderExplorer(lang, key, base){
  const scene=installations[key];
  const t=(a,b)=>lang==='sq'?a:translate(lang,b);
  const local=v=>Array.isArray(v)?t(...v):v;
  const sectorNav=Object.keys(installations).map(sector=>
    `<a data-kit-nav href="installation-${sector}.html" ${sector===key?'aria-current="page"':''}>${local(SECTORS[sector].name)}</a>`).join('');
  const pins=scene.points.map(([slug,label,,,pos])=>
    `<a href="#${slug}" class="atlas-pin" data-pick="${slug}" style="--x:${pos[0]}%;--y:${pos[1]}%" title="${local(label)}" aria-label="${local(label)}" aria-controls="${slug}">+</a>`).join('');
  const selectors=scene.points.map(([slug,label])=>
    `<a href="#${slug}" data-pick="${slug}" aria-controls="${slug}">${local(label)}</a>`).join('');
  const notes=scene.points.map(([slug,label,desc,partners])=>{
    const primary=partners[0], photo=base+'assets/partners/'+primary+'.webp';
    return `<article id="${slug}" class="component-note" data-note="${slug}">
      <div class="atlas-part-title"><img src="${photo}" alt="" width="72" height="66"><h2>${local(label)}</h2></div>
      <p>${local(desc)}</p>
      <div class="atlas-suppliers"><h3>${t('Partnerët për këtë pajisje','Partners for this equipment')}</h3>
        ${partners.map(id=>`<a href="partner-${id}.html">${PARTNERS[id].name}</a>`).join('')}</div>
      <button type="button" class="atlas-add" data-add="${key}-${slug}" aria-pressed="false" hidden>${t('Shto në kërkesë','Add to brief')}</button>
    </article>`;
  }).join('');
  return `<div class="atlas-page" data-atlas>
  <div class="inner"><header class="atlas-heading"><div><h1>${local(scene.title)}</h1></div>
  <p>${local(scene.summary)}</p></header>
  <nav class="atlas-sectors" aria-label="${t('Zgjidhni instalimin','Choose an installation')}">${sectorNav}</nav>
  <div class="atlas-spread"><div class="atlas-board">
    <figure><div class="atlas-picture"><div class="atlas-plane"><img src="${base}assets/installations/${key}.webp" alt="${local(scene.alt)}" width="1536" height="1024" fetchpriority="high">${pins}</div><button type="button" id="atlas-zoom" aria-pressed="false" hidden>${t('Zmadho detajin','Magnify detail')}</button></div>
    <figcaption>${t('Instalim konceptual. Zgjidhni një pikë për të parë pajisjen.','Concept installation. Select a point to inspect the equipment.')}</figcaption></figure>
    <div class="atlas-legend" role="group" aria-label="${t('Pajisjet në skenë','Equipment in the scene')}">${selectors}</div>
  </div><section class="atlas-sidebar" aria-label="${t('Detajet e pajisjes','Equipment details')}"><div class="atlas-notes">${notes}</div>
  <div class="atlas-brief"><p data-kit-count role="status"></p><a data-kit-nav href="brief.html" class="btn ink">${t('Hap kërkesën e projektit','Open project brief')}</a></div>
  </section></div></div></div>`;
}
function briefSelection(lang){
  const t=(a,b)=>lang==='sq'?a:translate(lang,b);
  return `<fieldset class="kit-list" id="kit-list" hidden><legend>${t('Pajisjet e përzgjedhura','Selected equipment')}</legend><ul></ul>
  <a data-kit-nav class="textlink" href="installation-solar.html">${t('Zgjidh pajisje të tjera','Select more equipment')}</a></fieldset>`;
}
module.exports={renderExplorer,equipmentIndex,briefSelection};
