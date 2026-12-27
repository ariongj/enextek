'use strict';
(() => {
  const index = JSON.parse(document.getElementById('equipment-index').textContent);
  const lang = document.documentElement.lang;
  const t = (sq,en) => lang==='sq'?sq:window.ENX_I18N.translate(lang,en);
  const storeKey = 'enextek.equipment.v1';
  const valid = values => Array.isArray(values)
    ? [...new Set(values.filter(key => typeof key==='string' && Object.hasOwn(index,key)))]
    : [];
  const readSaved = () => {
    try { return valid(JSON.parse(localStorage.getItem(storeKey) || '[]')); }
    catch { return []; }
  };
  const current = new URL(location.href);
  let picks = current.searchParams.has('kit')
    ? valid([...readSaved(), ...current.searchParams.get('kit').split(',')])
    : readSaved();
  let persistent = location.protocol!=='file:';
  function save() {
    try {localStorage.setItem(storeKey,JSON.stringify(picks));}
    catch {persistent=false;}
  }
  if(current.searchParams.has('kit')) save();
  else {try {localStorage.getItem(storeKey);} catch {persistent=false;}}
  function countLabel(){
    if(!picks.length)return '';
    return t('Pajisjet e përzgjedhura','Selected equipment') + ' · ' + picks.length;
  }
  function transferLinks(){
    document.querySelectorAll('a[data-kit-nav],a[data-lang],a[href*="index.html"],a[href*="studio.html"]').forEach(link=>{
      const url = new URL(link.href);
      if (url.origin!==location.origin) return;
      if(!persistent && picks.length) url.searchParams.set('kit',picks.join(','));
      else url.searchParams.delete('kit');
      link.href=url.href;
    });
    const url = new URL(location.href);
    if (!persistent && picks.length) url.searchParams.set('kit',picks.join(','));
    else url.searchParams.delete('kit');
    if(url.href!==location.href){try{history.replaceState(null,'',url);}catch{}}
  }
  function switchItem(id){
    if(!Object.hasOwn(index,id))return;
    if(persistent)picks=readSaved();
    picks=picks.includes(id)?picks.filter(key=>key!==id):[...picks,id];
    save();refresh();
  }
  const form=document.querySelector('#brief');
  function briefRows(){
    const list=document.querySelector('#kit-list');
    if(!list||!form)return;
    list.hidden=!picks.length;
    const rows=list.querySelector('ul');
    const focusId=document.activeElement?.dataset.remove;
    const focusIndex=[...rows.querySelectorAll('button')].findIndex(button=>button.dataset.remove===focusId);
    rows.replaceChildren();
    for(const key of picks){
      const item=index[key],li=document.createElement('li'),caption=document.createElement('div');
      const name=document.createElement('strong'),detail=document.createElement('small'),remove=document.createElement('button');
      name.textContent=item.name;detail.textContent=item.sectorName+' · '+item.partners;
      remove.type='button';remove.dataset.remove=key;remove.textContent=t('Hiq','Remove');
      remove.setAttribute('aria-label',t('Hiq ','Remove ')+item.name);
      caption.append(name,detail);li.append(caption,remove);rows.append(li);
    }
    if(focusIndex>=0){
      const buttons=rows.querySelectorAll('button');
      (buttons[Math.min(focusIndex,buttons.length-1)]||document.querySelector('#brief [name="requirements"]')).focus();
    }
    form.elements.requirements.required=!picks.length;
    if(picks.length) form.elements.requirements.setCustomValidity('');
  }
  function refresh(){
    document.querySelectorAll('[data-add]').forEach(button=>{
      const present=picks.includes(button.dataset.add);
      button.hidden=false;
      button.setAttribute('aria-pressed',String(present));
      button.textContent=present?t('Hiq nga kërkesa','Remove from brief'):t('Shto në kërkesë','Add to brief');
    });
    document.querySelectorAll('[data-kit-count]').forEach(el=>el.textContent=countLabel());
    briefRows();transferLinks();
  }
  const atlas=document.querySelector('[data-atlas]');
  if(atlas)atlas.querySelector('.atlas-notes').setAttribute('aria-live','polite');
  const zoom=atlas?.querySelector('#atlas-zoom');
  if(zoom){
    zoom.hidden=false;
    zoom.addEventListener('click',()=>{
      const on=zoom.getAttribute('aria-pressed')!=='true';
      zoom.setAttribute('aria-pressed',String(on));
      zoom.textContent=on?t('Pamje e plotë','Full view'):t('Zmadho detajin','Magnify detail');
      atlas.querySelector('.atlas-picture').classList.toggle('zoomed',on);
    });
  }
  function select(id,update){
    if(!atlas)return;
    const notes=[...atlas.querySelectorAll('[data-note]')];
    const active=notes.find(el=>el.dataset.note===id)||notes[0];
    notes.forEach(note=>note.hidden=note!==active);
    atlas.querySelectorAll('[data-pick]').forEach(link=>{
      if(link.dataset.pick===active.dataset.note)link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    });
    const activePin=atlas.querySelector('.atlas-pin[aria-current="true"]');
    const plane=atlas.querySelector('.atlas-plane');
    plane.style.transformOrigin=activePin.style.getPropertyValue('--x')+' '+activePin.style.getPropertyValue('--y');
    atlas.querySelector('.atlas-spread').dataset.ready='';
    if(update){const u=new URL(location.href);u.hash=active.dataset.note;try{history.replaceState(null,'',u);}catch{}}
    document.querySelectorAll('a[data-lang]').forEach(link=>{
      const u=new URL(link.href);u.hash=active.dataset.note;link.href=u.href;
    });
  }
  document.addEventListener('click',event=>{
    const el=event.target.closest('[data-pick],[data-add],[data-remove]');
    if(!el)return;
    if(el.dataset.pick){
      if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
      event.preventDefault();
      select(el.dataset.pick,true);
    }
    else switchItem(el.dataset.add||el.dataset.remove);
  });
  addEventListener('hashchange',()=>select(location.hash.slice(1),false));
  addEventListener('storage',event=>{
    if(event.key===storeKey || event.key===null){picks=readSaved();refresh();}
  });
  addEventListener('pageshow',event=>{if(event.persisted && persistent){picks=readSaved();refresh();}});
  window.EnexEquipment={
    suggestedSector(){
      const sectors=[...new Set(picks.map(key=>index[key].sector))];
      return sectors.length>1?'multi':sectors[0]||'';
    },
    exportLines(){
      if(!picks.length)return [];
      return ['',t('Pajisjet e përzgjedhura','Selected equipment'),...picks.map(key=>{
        const item=index[key];return '• '+item.name+' — '+item.sectorName+' — '+item.partners;
      })];
    }
  };
  select(location.hash.slice(1),false);refresh();
})();
