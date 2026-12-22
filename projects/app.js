const $=s=>document.querySelector(s);
const opts=new URLSearchParams(location.search);
if(opts.has('embed')){
 document.body.classList.add('embedded');
 document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('close-preview','*')});
}
const idx=Math.max(0,apps.findIndex(a=>a[0]===location.hash.slice(1)));
const [id,title,summary,provider,url,ink,paper,path,heading,hint,order,list]=apps[idx];
const key='june-project-v1-'+id;
const storage={};
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return storage[k]}}
function write(k,v){storage[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const chosen=new Map(idx===3?[]:read(key)||[]);
let data=samples[idx],only=false,query='',busy=false;
const staticDemo = location.protocol === 'file:' || location.hostname.endsWith('.github.io');
const initial=['FreeToGame snapshot · Browser games','Illustration only · Fictional scores, not current travel information','Sample products · Fictional prices in SGD','Sample menu · Fictional values.' + (staticDemo ? '' : ' Get live data for Five Guys US.'),'Racion snapshot · Chicken recipes'][idx];
document.title=title+' · June Nuñez';
document.body.dataset.project=id;
function setCover(items){
 const frame=photo(covers[idx]);
 $('header .photo')?.remove();
 $('header').prepend(frame);
 usePhoto(frame,items.find(r=>r.img));
}
setCover(data);
apps.forEach(a=>$('#choose').add(new Option(a[1],a[0])));
$('#choose').value=id;
$('#choose').onchange=e=>location.hash=e.target.value;
window.onhashchange=()=>location.reload();
const modes=[...document.querySelectorAll('.modes button')];
function setMode(v){
 $('#shell').className=v;
 modes.forEach(b=>b.setAttribute('aria-pressed',b.textContent.toLowerCase()===v));
 if(!opts.has('embed'))write('june-view',v);
}
modes.forEach(b=>b.onclick=()=>setMode(b.textContent.toLowerCase()));
setMode(opts.get('mode')||read('june-view')||'web');
$('.brand').innerHTML=mark(apps[idx])+provider;
$('h1').textContent=title;
$('#intro').textContent=summary;
$('input').placeholder=hint;
$('#sort').options[1].text=order;
$('#status').textContent=initial;
function el(tag,text,parent){
 const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;
}
function link(parent,text,href){
 if(!/^https:\/\//i.test(href))return;
 const anchor=el('a',text,parent);anchor.href=href;anchor.target='_blank';anchor.rel='noopener noreferrer';
}
const footer=$('footer');
footer.append('Images from providers when available. Other images are illustrations. · '+(idx===3?'Nutrition data: ':'Data source: '));
link(footer,provider,idx===0?'https://www.freetogame.com/':url);
footer.append(idx===3?' · Meal resets on reload or switching from sample to live. ':' · Saved on this browser. ');
if(idx===1) footer.append('Scores range from 1 to 5. Check current government advisories before making travel decisions.');
if(idx===3) footer.append('Values are per menu item. Check the restaurant’s current menu for changes.');
function tileFor(r,i){
 const n=r.n.toLowerCase();
 if(idx===0)return /space|star|galaxy/.test(n)?1:/racing|speed/.test(n)?3:/wars|dragon|hero/.test(n)?2:0;
 if(idx===1)return r.n.includes('North')?4:r.n.includes('West')?5:r.n.includes('Lake')?6:7;
 if(idx===2)return /speaker/.test(n)?9:/usb-c headphones/.test(n)?10:/charger/.test(n)?11:/headphone/.test(n)?8:null;
 if(idx===3)return /fries/.test(n)?13:/salad/.test(n)?15:/wrap/.test(n)?28:/shake/.test(n)?29:/sandwich/.test(n)?30:/burger/.test(n)?12:null;
 return /cutlet/.test(n)?31:/soup|stew/.test(n)?27:/noodle/.test(n)?25:/salad/.test(n)?24:/chicken/.test(n)?14:null;
}
const filters=[
 [['Strategy',r=>r.m==='Strategy'],['RPG',r=>/rpg/i.test(r.m)]],
 [['Score 1–2',r=>r.v<=2],['Score 3–5',r=>r.v>2]],
 [['Under $50',r=>r.v<50],['$50 and up',r=>r.v>=50]],
 [['Under 500 kcal',r=>r.cal<500],['20 g+ protein',r=>-r.v>=20]],
 [['≤ 30 min',r=>r.v<=30],['Over 30 min',r=>r.v>30]]
][idx];
let active=0;
const refine=document.createElement('div');
refine.id='refine';
$('.info').before(refine);
[['All',()=>true],...filters].forEach(([label,test],i)=>{
 const btn=el('button',label,refine);
 btn.onclick=()=>{active=i;draw()};
});
function draw(){
 [...refine.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
 const saved=[...chosen.values()];
 const rows=(only?saved:data).filter(r=>!active||filters[active-1][1](r)).filter(r=>[r.n,r.d,r.m].join(' ').toLowerCase().includes(query));
 if($('#sort').selectedIndex===1)rows.sort((a,b)=>a.v-b.v);
 if($('#sort').selectedIndex===2)rows.sort((a,b)=>a.n.localeCompare(b.n));
 $('#all').setAttribute('aria-pressed',!only);
 $('#saved').setAttribute('aria-pressed',only);
 $('#saved').textContent=list+' ('+saved.length+')';
 $('#group').textContent=(only?list:idx===3&&data===samples[idx]?'Sample menu':heading)+' · '+rows.length;
 $('#note').textContent=idx===3&&saved.length?'Meal total · '+saved.reduce((n,r)=>n+r.cal,0)+' kcal · '+Math.round(saved.reduce((n,r)=>n-r.v,0))+' g protein':'';
 const grid=$('#results');grid.replaceChildren();
 if(!rows.length)el('p',only&&!saved.length?'Use + Save in Explore to start your list.':'No matches. Clear the search or try another term.',grid);
 rows.forEach((r,i)=>{
  const card=el('article','',grid),bar=el('div','',card);
  const tile=tileFor(r,i);
  if(tile!==null||r.img){
   const frame=photo(tile??covers[idx]);
   card.prepend(frame);
   usePhoto(frame,r,true);
  }
  el('strong',r.m,bar);
  const k=r.u||r.n+' '+r.d;
  const btn=el('button',chosen.has(k)?'✓ Saved':'+ Save',bar);
  btn.setAttribute('aria-pressed',chosen.has(k));
  btn.setAttribute('aria-label',(chosen.has(k)?'Remove ':'Save ')+r.n);
  btn.onclick=()=>{
   if(chosen.has(k))chosen.delete(k);else chosen.set(k,r);
   if(idx!==3)write(key,[...chosen]);
   draw();
   const buttons=grid.querySelectorAll('button');
   (buttons[Math.min(i,buttons.length-1)] || $('#saved')).focus({preventScroll:true});
  };
  el('h2',r.n,card);el('p',r.d,card);
  if(r.u)link(card,['Game details ↗','','View offer ↗','Menu details ↗','Open recipe ↗'][idx],r.u);
 });
}
function showSaved(value){
 only=value;active=0;query='';$('input').value='';draw();
}
$('#saved').onclick=()=>showSaved(true);
$('#all').onclick=()=>showSaved(false);
$('#sort').onchange=draw;
$('input').oninput=e=>{query=e.target.value.trim().toLowerCase();draw()};
$('form').onsubmit=e=>{e.preventDefault();draw()};
async function live(){
 if(busy)return;
 const status=$('#status');
 if(staticDemo)return;
 busy=true;$('#refresh').disabled=true;status.textContent='Connecting to '+provider+'…';
 try{
  const q=$('input').value.trim();
  const response=await fetch('/api/'+id+'?q='+encodeURIComponent(q),{signal:AbortSignal.timeout(14000)});
  if(!response.ok)throw Error(response.status);
  const rows=await response.json();
  if(!Array.isArray(rows))throw Error();
  if(idx===3&&data===samples[idx]){chosen.clear();write(key,[])} data=rows;setCover(rows);showSaved(false);
  status.textContent='Live · '+provider+' · '+new Date().toLocaleString();
 }catch(err){
  status.textContent=(err.message==='503'?'API key required. ':'Live data unavailable. ')+(data===samples[idx]?initial:'Showing previous results.');
 }finally{busy=false;$('#refresh').disabled=false}
}
$('#refresh').hidden=staticDemo;
$('#refresh').onclick=live;
if(idx===2||idx===4)$('#refresh').textContent='↻ Search API';
draw();
