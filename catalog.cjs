const {translate} = require('./dist/experience/languages.js');
const editorial = require('./editorial.cjs');
const baseCatalog = require('./catalog-data.json');
const largeProjects = require('./flagship-refs.cjs');
const selectedIds = new Set(largeProjects.map(r=>r.id));
const catalog = {...baseCatalog, refs:[...largeProjects, ...baseCatalog.refs.filter(r=>!selectedIds.has(r.id))]};
const { PARTNERS, SECTORS } = require('./content.cjs');

function partnerId(row) {
  if (row.partner === 'kochendoerfer') return 'koch-de';
  if (row.id.startsWith('eurotray-')) return 'eurotray';
  if (row.fam === 'poles') return 'atompoles';
  return row.partner;
}
function catalogIndex(lang) {
  return Object.fromEntries(catalog.products.map(p => ['catalog-' + p.id, {
    name: lang==='sq'?p.name.sq:translate(lang,p.name.en), sector: p.sector, sectorName: lang==='sq'?SECTORS[p.sector].name[0]:translate(lang,SECTORS[p.sector].name[1]),
    partners: PARTNERS[partnerId(p)].name
  }]));
}
function views({lang, asset, e, t, sectorName}) {
  const word = v => e(t(v.sq,v.en));
  const photo = (p, eager=false) => '<img src="' + asset(p.asset || 'catalog/' + p.src) + '" alt="' + word(p.alt) + '" ' +
    (eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') + '>';
  const rows = values => '<dl>' + values.map(v => '<div><dt>'+word(v.k)+'</dt><dd>'+word(v.v)+'</dd></div>').join('') + '</dl>';
  const familyName = id => word(catalog.families[id]);
  const jump = (url, label) => '<a data-kit-nav href="'+url+'">'+label+'</a>';
  function sector(key) {
    const s = catalog.sectors[key], products = catalog.products.filter(p=>p.sector===key);
    const families = [...new Set(products.map(p=>p.fam))], refs = catalog.refs.filter(r=>r.sector===key);
    const source = editorial.photos[key].source;
    const intro = {
      solar:t('Krahasoni modulet, inverterët dhe sistemet e montimit për çatinë ose parkun tuaj.','Compare modules, inverters and mounting systems for your roof or solar park.'),
      hydro:t('Për një impiant të ri, filloni me vendndodhjen dhe fazën e projektit. Për një modernizim, nisuni nga pajisjet që punojnë sot.','For a new plant, start with the site and project stage. For a modernization, start with the equipment already in service.'),
      steel:t('Nga shtyllat e ndriçimit te mbajtëset e tuneleve, shihni çfarë ofrohet standard dhe çfarë prodhohet sipas vizatimit.','From lighting columns to tunnel supports, explore standard components and steelwork made to drawing.')
    };
    const hero = `<section class="cat-hero"><div class="inner cat-hero-grid"><div class="cat-lead"><h1>${sectorName(key)}</h1><p>${intro[key]}</p><div class="cat-actions"><a class="btn ink" href="#products">${t('Shiko pajisjet','Browse equipment')}</a>${jump('installation-'+key+'.html',t('Eksploro instalimin','Explore the installation'))}</div></div><figure>${editorial.picture(key,{asset,local:v=>t(...v)},true)}<figcaption>${source}</figcaption></figure></div></section>`;
    const rail = `<nav class="cat-rail" aria-label="${t('Në këtë sektor','In this sector')}"><div class="inner">${jump('#application',t('Aplikimi','Application'))}${jump('#products',t('Pajisjet','Equipment'))}${jump('#references',t('Referencat','References'))}${jump('#sector-partners',t('Partnerët','Partners'))}</div></nav>`;
    const apps = s.apps.map(a=>`<a class="cat-path" data-kit-nav href="brief.html?sector=${key}&amp;application=${a.id}"><strong>${word(a.label)}</strong><span>${word(a.sub)}</span><small>${t('Përgatit kërkesën','Prepare a brief')}</small></a>`).join('');
    const groups = families.map(fam=>`<section class="cat-family" id="family-${fam}" data-family="${fam}"><h3>${familyName(fam)}</h3><div class="cat-grid">${products.filter(p=>p.fam===fam).map(p=>`<article class="cat-item" id="item-${p.id}"><div class="cat-photo ${p.fit==='contain'?'contain':''}">${photo(p.img)}</div><div class="cat-item-copy"><a class="cat-maker" href="partner-${partnerId(p)}.html">${e(PARTNERS[partnerId(p)].name)}</a><h4>${word(p.name)}</h4>${p.text.en==='From the Solar Kit catalog.'?'':`<p>${word(p.text)}</p>`}${rows(p.specs)}<button class="atlas-add" type="button" data-add="catalog-${p.id}" aria-pressed="false" hidden>${t('Shto në kërkesë','Add to brief')}</button></div></article>`).join('')}</div></section>`).join('');
    const stories = refs.map(r=>`<article class="cat-ref" id="ref-${r.id}"><figure>${photo(r.img)}${r.img.credit?`<figcaption>${r.img.asset==='cases/flagship-hydro.webp'?`<a href="${asset('cases/mapragg-credit.txt')}">${e(r.img.credit)}</a>`:e(r.img.credit)}</figcaption>`: ''}</figure><div><span class="cat-maker">${e(PARTNERS[partnerId(r)].name)}</span><h3>${word(r.title)}</h3><p>${word(r.text)}</p>${rows(r.facts)}</div></article>`).join('');
    return hero + rail + `<div class="inner cat-body"><section id="application"><h2>${t('Çfarë po planifikoni?','What are you planning?')}</h2><div class="cat-paths">${apps}</div></section><section id="products"><div class="cat-bar"><div><h2>${t('Katalogu i pajisjeve','Equipment catalog')}</h2></div><label hidden data-family-control>${t('Familja e produkteve','Product family')}<select id="catalog-filter"><option value="">${t('Të gjitha familjet','All families')}</option>${families.map(f=>'<option value="'+f+'">'+familyName(f)+'</option>').join('')}</select></label></div>${groups}<div class="cat-basket"><span data-kit-count role="status"></span>${jump('brief.html?sector='+key,t('Hap kërkesën','Open project brief'))}</div></section><section id="references"><h2>${t('Referenca të prodhuesve','Manufacturer references')}</h2><div class="cat-refs">${stories}</div></section></div>`;
  }
  function form() {
    const options = Object.entries(catalog.sectors).flatMap(([sector,s])=>s.apps.map(a=>`<option data-sector="${sector}" value="${a.id}" data-fields="${a.fields.filter(k=>k!=='location').join(' ')}">${word(a.label)}</option>`)).join('');
    const keys = [...new Set(Object.values(catalog.sectors).flatMap(s=>s.apps.flatMap(a=>a.fields)))].filter(k=>k!=='location');
    return `<div id="application-fields" hidden><label>${t('Aplikimi','Project application')}<select name="application"><option value="">${t('Zgjidhni aplikimin','Choose application')}</option>${options}</select></label>${keys.map(k=>`<label data-answer="${k}" hidden>${word(catalog.fields[k])}<input name="${k}" maxlength="260"></label>`).join('')}</div>`;
  }
  function projectIndex() {
    return `<section class="inner cat-directory"><h2>${t('Referencat sipas sektorit','References by sector')}</h2><div>${Object.keys(catalog.sectors).map(key=>`<section><h3>${sectorName(key)}</h3><ul>${catalog.refs.filter(r=>r.sector===key).map(r=>`<li><a href="sector-${key}.html#ref-${r.id}">${word(r.title)}</a></li>`).join('')}</ul></section>`).join('')}</div></section>`;
  }
  return {sector, form, projectIndex};
}
module.exports = {views, catalogIndex, catalog, partnerId};
