// Axonometric illustrations of the component families described in content.cjs.
const proj=([x,y,z])=>[300+x*.91-y*.72,224-x*.29-y*.40-z*.83];
const coords=v=>v.map(n=>Number(n.toFixed(1))).join(',');
const points=list=>list.map(p=>coords(proj(p))).join(' ');
const face=(list,cls='face')=>`<polygon class="${cls}" points="${points(list)}"/>`;
const line=(list,cls='edge')=>`<polyline class="${cls}" points="${points(list)}"/>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function box(x,y,z,w,d,h){
 const a=[x,y,z],b=[x+w,y,z],c=[x+w,y+d,z],u=[x,y,z+h],v=[x+w,y,z+h],s=[x+w,y+d,z+h],t=[x,y+d,z+h],d0=[x,y+d,z];
 return face([a,b,v,u],'side')+face([a,d0,t,u],'shade')+face([u,v,s,t],'top');
}
function mount(panel=false){
 const z=y=>48+.34*(y+28);
 let art=box(-135,-50,0,235,115,4);
 for(const x of [-104,65]){
  for(const y of [-31,36])art+=box(x,y,4,8,8,z(y)-5);
  art+=line([[x,-28,8],[x,42,z(42)]]);
 }
 art+=box(-122,-30,44,205,5,5)+box(-122,40,66,205,5,5);
 const quad=(x,y)=>[x,y,z(y)];
 art+=face([quad(-130,-44),quad(98,-44),quad(98,64),quad(-130,64)],'panel');
 art+=repeat(13,i=>line([quad(-130+i*19,-44),quad(-130+i*19,64)],'hair'));
 art+=repeat(7,i=>line([quad(-130,-44+i*18),quad(98,-44+i*18)],'hair'));
 const clip=panel?'pv-with-inverter':'pv-mount';
 art+=`<defs><clipPath id="${clip}"><polygon points="${points([quad(-130,-44),quad(98,-44),quad(98,64),quad(-130,64)])}"/></clipPath></defs><g clip-path="url(#${clip})"><path class="panel-glint" d="M96 80l10-3 65 193-10 3z"/></g>`;
 art+=line([quad(-130,-44),quad(98,-44),quad(98,64)],'trace');
 if(panel)art+=box(125,-56,3,50,32,66)+line([[84,-29,44],[86,-50,16],[122,-52,12],[127,-52,30]],'trace');
 return art;
}
function station(){
 let art=box(-118,-45,0,240,108,5)+box(-110,-40,5,225,94,92)+box(-116,-46,97,240,108,7);
 for(const x of [-99,-28,43]){
  art+=face([[x,-41,14],[x+62,-41,14],[x+62,-41,91],[x,-41,91]],'panel');
  art+=repeat(5,i=>line([[x+9,-42,36+i*7],[x+51,-42,36+i*7]],'hair'));
 }
 return art+line([[-100,-41,17],[100,-41,17],[100,-41,85]],'trace');
}
function intake(){
 let art=box(-116,-54,0,245,121,7)+box(-102,-40,7,12,99,78)+box(90,-40,7,12,99,78);
 art+=face([[-91,-31,15],[89,-31,15],[89,40,79],[-91,40,79]],'panel');
 art+=repeat(15,i=>line([[-87+i*12,-31,16],[-87+i*12,40,78]],'edge'));
 art+=box(-108,38,78,215,12,9);
 for(const x of [-55,3,61])art+=line([[x,67,60],[x,43,51],[x,-21,12],[x,-56,10]],'trace');
 return art;
}
function wheel(overhaul=false){
 const blades=repeat(16,i=>`<g transform="rotate(${i*22.5})"><path class="blade" d="M-6 -41 Q-27 -48 -22 -78 Q-8 -91 0 -66 Q13 -88 23 -80 Q27 -51 7 -42 Z"/><path class="hair" d="M0 -66 Q-3 -54 0 -44"/></g>`);
 const base=box(-105,-55,0,212,104,9)+box(-68,-24,9,24,43,39)+box(60,-24,9,24,43,39);
 const rim=`<g transform="translate(305 124) matrix(1 0 -.12 .90 0 0)"><g class="runner ${overhaul?'still':''}"><circle r="50" class="face"/>${blades}<circle r="29" class="top"/><circle r="12" class="shade"/>${repeat(8,i=>`<circle cx="${Math.cos(i*Math.PI/4)*21}" cy="${Math.sin(i*Math.PI/4)*21}" r="2" class="bolt"/>`)}</g></g>`;
 const service=overhaul?'<g class="inspect-mark"><path class="trace" d="M234 123 A71 71 0 0 1 373 101"/><path class="edge" d="M380 80h32m-24-7v15"/></g>':'<path class="side" d="M155 153l32-12 24 1 3 7-23 12-32 9z"/><path class="water-jet" d="M212 146l37-13"/>';
 return base+rim+service;
}
function coil(){
 let art=box(-127,-44,0,250,100,7);
 art+='<path class="side" d="M195 135c0-39 21-67 47-64l45 18c-31-1-46 31-45 63l-46 16z"/><ellipse cx="281" cy="138" rx="41" ry="54" class="top"/>';
 for(const r of [32,25,17,9])art+=`<ellipse cx="281" cy="138" rx="${r}" ry="${r*1.31}" class="hair"/>`;
 art+='<g transform="translate(281 138) scale(.75 1)"><g class="coil-spindle"><path class="edge" d="M-6 0h-23M6 0h23M0 6v23M0-6v-23"/></g></g><path class="panel" d="M282 191q34 7 58-10l69-32-27-12-65 32q-14 9-22 8z"/><path class="trace" d="M301 182q21 3 42-9l56-27"/>';
 return art;
}
function beam(){
 let art=box(-130,-46,0,245,105,5);
 for(const x of [-102,65])for(const y of [-26,45])art+=box(x,y,5,9,9,99);
 for(const y of [-26,45]){art+=box(-110,y-3,99,195,18,5)+box(-110,y+3,104,195,5,12)+box(-110,y-3,116,195,18,5);}
 for(const [i,x] of [-102,-48,8,65].entries())art+='<g class="assembly-member" style="--delay:'+i*75+'ms">'+box(x,-27,115,6,88,5)+'</g>';
 return art+line([[-100,-25,5],[-100,-25,119],[73,-25,119],[73,46,119]],'trace');
}
function tray(){
 let art=box(-132,-29,37,250,58,4)+box(-132,-30,38,250,4,22)+box(-132,26,38,250,4,22);
 for(const x of [-106,-53,0,53,97])art+=box(x,-34,0,5,69,4)+box(x,28,0,5,6,43);
 for(let i=0;i<14;i++)art+=line([[-120+i*17,-31,46],[-114+i*17,-31,46]],'hair');
 for(const y of [-10,1,12])art+=line([[-140,y,48],[-85,y,48],[3,y+2,48],[118,y,48]],'trace');
 return art;
}
const illustrations={solar:[()=>mount(),()=>mount(true),station],hydro:[intake,()=>wheel(),()=>wheel(true)],steel:[coil,beam,tray]};
module.exports=function plate(sector,step){
 return `<svg class="technical-plate" viewBox="112 9 380 286" fill="none" aria-hidden="true" focusable="false"><g>${illustrations[sector][step]()}</g></svg>`;
};
