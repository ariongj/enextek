const photoPoints = require('./photo-points.cjs');
const drawPlate = require('./engineering-plates.cjs');

// Equipment suppliers linked to the corresponding published system descriptions.
const makers = {
  solar:[['oneness'],['solarkit','solis','energinex'],['neopet']],
  hydro:[['koch-tr'],['koch-de','koch-tr'],['koch-de']],
  steel:[['cemesan'],['atomsteel','atompoles'],['eurotray']]
};

module.exports = function detailViews({t,local,l,img,sectorName,SECTORS,PARTNERS}){
 const stepNames={
  solar:[t('Montimi','Mounting'),t('Prodhimi','Generation'),t('Rrjeti','Grid connection')],
  hydro:[t('Marrja e ujit','Intake'),t('Turbina','Turbine'),t('Rikonstruksioni','Overhaul')],
  steel:[t('Përpunimi','Processing'),t('Struktura','Structure'),t('Kabllot','Cable routing')]
 };
 const groupLabel=t('Zgjidhni pamjen','Choose a view');
 const pause=t('Ndalo lëvizjen','Pause motion'),resume=t('Aktivizo lëvizjen','Enable motion');
 const motionButton=`<button class="motion-switch" data-motion-switch data-on="${pause}" data-off="${resume}" aria-pressed="false" hidden>${resume}</button>`;
 const escape=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
 function system(id){
  const s=SECTORS[id], names=stepNames[id];
  return `<div class="system-view" data-inspector="system"><div class="plate-stage"><div class="plate-heading"><span>${t('Skemë konceptuale','Concept diagram')}</span>${motionButton}</div>${s.parts.map(([name],i)=>`<div class="plate-panel" data-plate="${i}" ${i?'hidden':''}>${drawPlate(id,i)}</div>`).join('')}</div>
  <div class="plate-controls" role="group" aria-label="${groupLabel}" hidden>${names.map((name,i)=>`<button data-step="${i}" aria-controls="system-copy-${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
  <div class="system-copy">${s.parts.map(([name,desc],i)=>`<section id="system-copy-${i}" data-explanation="${i}" ${i?'hidden':''}><h2>${local(name)}</h2><p>${local(desc)}</p><div class="maker-links">${makers[id][i].map(m=>l('partner-'+m,PARTNERS[m].name,'textlink')).join('')}</div></section>`).join('')}</div>
  <noscript>${s.parts.slice(1).map(([name,desc])=>`<h3>${local(name)}</h3><p>${local(desc)}</p>`).join('')}</noscript></div>`;
 }
 function photograph(id){
  const p=PARTNERS[id],spec=photoPoints[id],caption=local(p.caption);
  const choices=[t('Pamja e plotë','Overview'),...spec.points.map(v=>t(v[2],v[3]))];
  return `<figure class="photo-view" data-inspector="photo"><div class="photo-stage ${p.product?'studio':''}" style="--image-ratio:${spec.size[0]/spec.size[1]}"><div class="photo-window"><div class="photo-camera">
  ${img('partners/'+id+'.webp',caption,'','fetchpriority="high" width="'+spec.size[0]+'" height="'+spec.size[1]+'"')}
  ${spec.points.map(([x,y],i)=>`<button type="button" class="detail-pin" data-point="${i+1}" data-x="${x}" data-y="${y}" style="left:${x}%;top:${y}%" aria-label="${escape(choices[i+1])}" aria-pressed="false" hidden><i aria-hidden="true">+</i></button>`).join('')}</div></div></div>
  <div class="photo-choices" role="group" aria-label="${groupLabel}" hidden>${choices.map((name,i)=>`<button data-step="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
  <figcaption><span>${escape(caption)} · ${p.name}</span></figcaption><div class="photo-tools" hidden>${motionButton}<button type="button" data-tour-play aria-pressed="false" data-start="${t('Nis prezantimin','Play close-ups')}" data-pause="${t('Ndalo prezantimin','Pause close-ups')}">${t('Nis prezantimin','Play close-ups')}</button></div></figure>`;
 }
 function sectorEntry(id){
  const sector=PARTNERS[id].sector;
  const step=makers[sector].findIndex(items=>items.includes(id));
  return `<a class="textlink" href="sector-${sector}.html?view=${Math.max(0,step)}">${sectorName(sector)} · ${stepNames[sector][Math.max(0,step)]}</a>`;
 }
 return {photograph,system,sectorEntry};
};
