const projects = require('./flagship-projects.json');
const pair = v => Array.isArray(v) ? {sq:v[0], en:v[1]} : {sq:v, en:v};
module.exports = Object.entries(projects).map(([sector,p])=>({
  id:p.id, sector, partner:p.partner === 'koch-de' ? 'kochendoerfer' : p.partner,
  title:pair(p.title), place:pair(p.place), text:pair(p.intro), featured:true, host:p.host,
  products:p.products, facts:p.facts.map(([label,value])=>({k:pair(label),v:pair(value)})),
  img:{asset:p.photo, alt:pair(p.alt), w:p.width, h:p.height, credit:p.credit}
}));
