(function (root) {
  'use strict';
  const names = {sq:'Shqip', en:'English', it:'Italiano', de:'Deutsch', sr:'Српски', mk:'Македонски'};
  const labels = {sq:'Gjuha',en:'Language',it:'Lingua',de:'Sprache',sr:'Језик',mk:'Јазик'};
  const globe = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
  function picker(lang, pageHref) {
    const options = Object.entries(names).map(([code,name]) => {
      const attrs = ' lang="'+code+'" data-lang="'+code+'"';
      if (pageHref) return '<a'+attrs+' hreflang="'+code+'" href="'+pageHref(code)+'"'+(lang===code?' aria-current="true"':'')+'>'+name+'</a>';
      return '<button type="button"'+attrs+' data-act="lang" aria-pressed="'+(lang===code)+'">'+name+'</button>';
    }).join('');
    return '<details class="locale-menu"><summary id="locale-trigger" aria-label="'+labels[lang]+' · '+names[lang]+'">'+globe+'<span>'+lang.toUpperCase()+'</span></summary><div class="locale-list">'+options+'</div></details>';
  }
  function translate(lang, value) {
    if (Array.isArray(value)) return value.map(entry=>translate(lang,entry));
    const dict = root.ENX_TRANSLATIONS && root.ENX_TRANSLATIONS[lang];
    if (!dict || typeof value !== 'string') return value;
    const key = value.trim();
    return Object.hasOwn(dict,key) ? value.replace(key,()=>dict[key]) : value;
  }
  const api = {names, picker, translate};
  if(typeof module!=='undefined' && module.exports) module.exports = api;
  else {
    root.ENX_I18N = api;
    document.addEventListener('click', event=>{
      const open=document.querySelector('.locale-menu[open]');
      if(open && !open.contains(event.target)) open.open=false;
    });
    document.addEventListener('keydown', event=>{
      const open=document.querySelector('.locale-menu[open]');
      if(open && event.key==='Escape'){open.open=false;open.querySelector('summary').focus();}
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
