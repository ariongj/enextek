'use strict';
window.addEventListener('DOMContentLoaded',()=>window.EnextekMark?.mount(),{once:true});
const sq = document.documentElement.lang === 'sq';
const tr = (albanian, english) => sq ? albanian : window.ENX_I18N.translate(document.documentElement.lang, english);
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const sectorKeys = ['solar','hydro','steel'];

function keepQuery(){
 document.querySelectorAll('[data-lang]').forEach(link=>{
  const url = new URL(link.href);
  url.search = location.search;
  url.hash = location.hash;
  if(page==='brief'||page.startsWith('installation-')){
   const previous=new URL(link.href);
   if(previous.searchParams.has('kit'))url.searchParams.set('kit',previous.searchParams.get('kit'));
  }
  link.href = url.href;
 });
}
keepQuery();
window.addEventListener('hashchange',keepQuery);

// Keep equipment selected in browsers that block local storage.
if(page==='studio' && params.has('kit')){
 const ids=params.get('kit').split(',').filter(id=>/^[a-z0-9-]+$/i.test(id));
 function carrySelection(scope){
  if(!ids.length)return;
  scope.querySelectorAll('a[href*="index.html"],a[href*="installation-"]').forEach(link=>{
   const url=new URL(link.href);
   if(url.origin!==location.origin)return;
   url.searchParams.set('kit',ids.join(','));
   link.href=url.href;
  });
 }
 carrySelection(document);
 const changed=new MutationObserver(records=>records.forEach(({target})=>carrySelection(target)));
 for(const id of ['scene-text','assembly-tools'])changed.observe(document.getElementById(id),{childList:true,subtree:true});
}

// Honour bookmarks from the original presentation.
if(page==='index' && (location.hash || params.has('lang'))){
 const [group,id] = location.hash.slice(1).split('/');
 const pages = {home:'index',directory:'partners',projects:'projects',sectors:'sectors'};
 const partnerIds=['oneness','solarkit','solis','neopet','energinex','koch-de','koch-tr','atomsteel','atompoles','eurotray','cemesan'];
 const target = sectorKeys.includes(group) ? 'sector-'+group : Object.hasOwn(pages,group) ? pages[group] :
  group==='partner' && partnerIds.includes(id) ? 'partner-'+id :
  ['project','sector'].includes(group) && sectorKeys.includes(id) ? group+'-'+id : null;
 const language=params.get('lang');
 if(target || ['sq','en'].includes(language)){
  const prefix=language==='en' && sq?'en/':language==='sq' && !sq?'../':'';
  location.replace(prefix+(target||'index')+'.html');
 }
}
const menu=document.querySelector('#menu'), mobile=document.querySelector('#mobile');
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));mobile.hidden=!open;
 if(open){
  document.querySelector('.locale-menu').open=false;
  mobile.querySelector('a').focus({preventScroll:true});
 }
}
document.addEventListener('focusin',event=>{if(!mobile.hidden&&!event.target.closest('#site-header'))setMenu(false);});
menu.addEventListener('click',()=>setMenu(mobile.hidden));
document.addEventListener('keydown',event=>{if(event.key==='Escape' && !mobile.hidden){setMenu(false);menu.focus();}});
document.addEventListener('click',event=>{if(!mobile.hidden && !event.target.closest('header'))setMenu(false);});
matchMedia('(min-width:1081px)').addEventListener('change',event=>{if(event.matches)setMenu(false);});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window && !reduced.matches){
 const observer = new IntersectionObserver(entries=>{
  entries.filter(x=>x.isIntersecting).forEach(({target})=>{target.classList.add('revealed');observer.unobserve(target);});
 });
 document.querySelectorAll('.discipline,.partner,.story,.factlist>div,.sectorrows article,.projectrows article,.sectionhead,.feature figure,.briefband h2').forEach(el=>observer.observe(el));
}
if(page==='partners'){
 const search=document.querySelector('#search'),buttons=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('.partner')];
 const normalize=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 let sector=params.get('sector');
 if(!sectorKeys.includes(sector))sector='all';
 search.value=params.get('q')||'';
 function filter(writeURL){
  const words=normalize(search.value).split(/\s+/);
  let matches=0;
  cards.forEach(card=>{
   const terms=normalize(card.dataset.terms+' '+card.textContent);
   const visible=(sector==='all'||card.dataset.sector===sector)&&words.every(w=>terms.includes(w));
   card.hidden=!visible;if(visible)matches++;
  });
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===sector)));
  document.querySelector('#empty').hidden=matches>0;
  document.querySelector('#results').textContent=sector==='all'&&!search.value.trim()?'':matches+' '+(matches===1?tr('partner','partner'):tr('partnerë','partners'));
  if(writeURL){
   const url=new URL(location.href);
   if(search.value)url.searchParams.set('q',search.value);else url.searchParams.delete('q');
   if(sector!=='all')url.searchParams.set('sector',sector);else url.searchParams.delete('sector');
   try{history.replaceState(null,'',url);keepQuery();}catch{}
  }
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{sector=b.dataset.filter;filter(true);}));
 search.addEventListener('input',()=>filter(true));
 document.querySelector('#clear').addEventListener('click',()=>{search.value='';sector='all';filter(true);search.focus();});
 filter(false);
}
const familyFilter=document.querySelector('#catalog-filter');
if(familyFilter){
 const groups=[...document.querySelectorAll('[data-family]')];
 const applyFamily=()=>groups.forEach(group=>group.hidden=!!familyFilter.value && group.dataset.family!==familyFilter.value);
 familyFilter.closest('label').hidden=false;
 familyFilter.addEventListener('change',applyFamily);
 window.addEventListener('hashchange',()=>{
  const target=document.getElementById(location.hash.slice(1));
  if(target?.closest('[data-family]')?.hidden){familyFilter.value='';applyFamily();target.scrollIntoView();}
 });
}
if(page==='brief'){
 const form=document.querySelector('#brief'),fields=['name','sector','location','requirements'],status=document.querySelector('#saved');
 const application=form.elements.application;
 const answerLabels=[...form.querySelectorAll('[data-answer]')];
 fields.push('application',...answerLabels.map(label=>label.dataset.answer));
 const key='enextek.project-brief.v1';
 form.elements.sector.required=true;
 try{const data=JSON.parse(localStorage.getItem(key)||'{}');for(const name of fields){if(typeof data?.[name]==='string')form.elements[name].value=data[name];}}catch{}
 if(sectorKeys.includes(params.get('sector'))){
  form.elements.sector.value=params.get('sector');
  const url=new URL(location.href);
  url.searchParams.delete('sector');
  try{history.replaceState(null,'',url);keepQuery();}catch{}
 }
 function syncApplication(){
  const sector=form.elements.sector.value;
  const options=[...application.options].filter(option=>option.value);
  for(const option of options) option.hidden=option.disabled=option.dataset.sector!==sector;
  if(application.selectedOptions[0]?.disabled)application.value='';
  document.getElementById('application-fields').hidden=!sectorKeys.includes(sector);
  const visible=(application.selectedOptions[0]?.dataset.fields||'').split(' ');
  for(const label of answerLabels)label.hidden=!visible.includes(label.dataset.answer);
  const linkParams=new URL(location.href);
  if(application.value){
   linkParams.searchParams.set('application',application.value);
   linkParams.searchParams.set('sector',sector);
  }else{
   linkParams.searchParams.delete('application');
   linkParams.searchParams.delete('sector');
  }
  if(linkParams.href!==location.href){try{history.replaceState(null,'',linkParams);}catch{}}
  keepQuery();
 }
 if(params.has('application')){
  const requested=[...application.options].find(option=>option.value===params.get('application') && option.dataset.sector===form.elements.sector.value);
  if(requested)application.value=requested.value;
 }
 form.addEventListener('change',event=>{
  if(event.target===application || event.target===form.elements.sector){syncApplication();remember();}
 });
 function remember(){
  const data=Object.fromEntries(fields.map(name=>[name,form.elements[name].value]));
  try{localStorage.setItem(key,JSON.stringify(data));}catch{}
 }
 if(!form.elements.sector.value && window.EnexEquipment)form.elements.sector.value=window.EnexEquipment.suggestedSector();
 syncApplication();remember();
 form.addEventListener('input',e=>{if(e.target.setCustomValidity)e.target.setCustomValidity('');status.textContent='';remember();});
 form.addEventListener('submit',event=>{
  event.preventDefault();
  for(const name of ['name','requirements']){
   const input=form.elements[name];
   if(input.required && !input.value.trim()){input.setCustomValidity(tr('Plotësoni këtë fushë.','Please fill in this field.'));input.reportValidity();return;}
  }
  const output=['ENEXTEK · '+tr('Kërkesë për projektin','Project brief'),'',tr('Projekti','Project')+' — '+form.elements.name.value.trim(),tr('Sektori','Sector')+' — '+form.elements.sector.selectedOptions[0].textContent];
  if(form.elements.location.value.trim())output.push(tr('Vendndodhja','Location')+' — '+form.elements.location.value.trim());
  if(application.value){
   output.push(tr('Aplikimi','Application')+' — '+application.selectedOptions[0].textContent);
   for(const label of answerLabels){
    const input=label.querySelector('input');
    if(!label.hidden && input.value.trim())output.push(label.textContent.trim()+' — '+input.value.trim());
   }
  }
  if(window.EnexEquipment)output.push(...window.EnexEquipment.exportLines());
  if(form.elements.requirements.value.trim()) output.push('',tr('Pajisjet dhe kërkesat teknike','Equipment and technical requirements'),form.elements.requirements.value.trim());
  const url=URL.createObjectURL(new Blob(['\uFEFF'+output.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='Enextek-'+tr('kerkese','project-brief')+'.txt';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
  remember();status.textContent=tr('Kopja është përgatitur për shkarkim.','Your copy is ready to download.');
 });
}
