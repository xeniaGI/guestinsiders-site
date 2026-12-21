// Events: shared date helpers (window.GIG_EV) plus the calendar on each city's events page.
// The rows come from events-<city>.js. Past dates drop off by themselves.
{
const DAY=864e5,p2=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const dt=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=iso(new Date());
const span=x=>{const [a,b]=x.split('/');return [a,b||a]};
const len=x=>{const [a,b]=span(x);return Math.round((dt(b)-dt(a))/DAY)+1};
// the first date of an event that touches from..to, or null
const hit=(e,from,to)=>{for(const x of e.x){const [a,b]=span(x);if(b>=from&&(!to||a<=to))return x}return null};
const KIND={music:'Music',fest:'Festivals & holidays',stage:'Comedy & theater',food:'Food & drink',market:'Markets & fairs',art:'Art & exhibits',tour:'Tours & cruises',sport:'Sports & outdoors',more:'More'};
const isFree=e=>/^free/i.test(e.p||'');
const md=s=>dt(s).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const when=x=>{const [a,b]=span(x);return a===b?dt(a).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}):`${md(a)} – ${md(b)}`};
window.GIG_EV={iso,dt,add,esc,today,span,len,hit,KIND,isFree,when,md};

const root=document.getElementById('evList'),D=window.GIG_EVENTS;
if(root&&D){
const $=s=>document.querySelector(s),L=D.items;
// anything running longer than three weeks without separate dates belongs in "all season"
const long=e=>e.x.some(x=>len(x)>21);
let st={from:today,to:'',quick:'all',kind:'',area:'',q:'',free:false},shown=30;
const live=L.filter(e=>hit(e,today));
const areas=[...new Set(live.map(e=>e.a).filter(Boolean))].sort();
$('#evArea').insertAdjacentHTML('beforeend',areas.map(a=>`<option>${esc(a)}</option>`).join(''));
if(areas.length<2)$('#evArea').closest('label').hidden=true;
$('#evFrom').min=$('#evTo').min=today;
const kinds=Object.keys(KIND).filter(k=>live.some(e=>e.c===k));
const tile=x=>{const [a,b]=span(x),d=dt(a<today?today:a);return `<div class="dt"><b>${d.toLocaleDateString('en-US',{month:'short'})}</b><strong>${d.getDate()}</strong><small>${b>a&&b>today?'to '+md(b):d.toLocaleDateString('en-US',{weekday:'short'})}</small></div>`};
const row=(e,x)=>{const rest=e.x.filter(y=>span(y)[0]>span(x)[1]);
  return `<article class="ev">${tile(x)}<div><h3><a href="${esc(e.u)}">${esc(e.n)}</a></h3><p>${[e.t,e.v,e.a!==e.v?e.a:''].filter(Boolean).map(esc).join(' · ')}</p>${e.r?`<p>${esc(e.r)}</p>`:rest.length?`<p>Also ${rest.slice(0,3).map(y=>{const [a,b]=span(y);return a===b?md(a):md(a)+'–'+md(b)}).join(', ')}${rest.length>3?` and ${rest.length-3} more dates`:''}</p>`:''}<div class="tg"><span>${KIND[e.c]}</span>${isFree(e)?`<span class="fr">${esc(e.p)}</span>`:e.p?`<span>${esc(e.p)}</span>`:''}</div></div><a class="btn ghost" href="${esc(e.u)}" aria-label="Details: ${esc(e.n)}">Details</a></article>`};
function match(e){const w=st.q.toLowerCase().split(/\s+/).filter(Boolean),t=(e.n+' '+(e.v||'')+' '+(e.a||'')+' '+KIND[e.c]).toLowerCase();
  return (!st.kind||e.c===st.kind)&&(!st.area||e.a===st.area)&&(!st.free||isFree(e))&&w.every(x=>t.includes(x))}
function draw(){
  const all=live.filter(match).map(e=>[e,hit(e,st.from<today?today:st.from,st.to)]).filter(r=>r[1]);
  const key=r=>{const a=span(r[1])[0];return a<st.from?st.from:a};
  const list=all.filter(r=>!long(r[0])).sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:(b[0].k||0)-(a[0].k||0)||a[0].n.localeCompare(b[0].n));
  const season=all.filter(r=>long(r[0])).sort((a,b)=>(b[0].k||0)-(a[0].k||0)||a[0].n.localeCompare(b[0].n));
  document.querySelectorAll('[data-quick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quick===st.quick)));
  $('#evKinds').innerHTML=[['','Everything'],...kinds.map(k=>[k,KIND[k]])].map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${st.kind===k}">${t}</button>`).join('')+`<button type="button" data-free aria-pressed="${st.free}">Free</button>`;
  const filtered=st.kind||st.area||st.q||st.free||st.quick!=='all';
  $('#evCount').innerHTML=`${list.length} ${list.length===1?'event':'events'}${season.length?`, plus ${season.length} running all season`:''}`+(filtered?' <button type="button" id="evClear">Clear filters</button>':'');
  let h='',mon='';
  for(const r of list.slice(0,shown)){const m=dt(key(r)).toLocaleDateString('en-US',{month:'long',year:'numeric'});if(m!==mon){mon=m;h+=`<h3 class="mon">${m}</h3>`}h+=row(...r)}
  root.innerHTML=h||'<p class="lede">Nothing dated matches those choices. Try a wider range of dates or clear a filter.</p>';
  $('#evMore').hidden=list.length<=shown;$('#evMore').textContent=`Show more (${list.length-shown} left)`;
  $('#season').hidden=!season.length;$('#evSeason').innerHTML=season.map(r=>row(...r)).join('');
  const c=$('#evClear');if(c)c.onclick=()=>{st={from:today,to:'',quick:'all',kind:'',area:'',q:'',free:false};$('#evQ').value='';$('#evArea').value='';$('#evFrom').value=$('#evTo').value='';shown=30;draw()};
}
const quick={all:()=>[today,''],today:()=>[today,today],
  weekend:()=>{const w=dt(today).getDay();const f=w===0?today:w===6?today:add(today,5-w);return [f,w===0?today:w===6?add(today,1):add(f,2)]},
  week:()=>[today,add(today,6)],month:()=>[today,add(today,29)]};
document.querySelectorAll('[data-quick]').forEach(b=>b.addEventListener('click',()=>{[st.from,st.to]=quick[b.dataset.quick]();st.quick=b.dataset.quick;$('#evFrom').value=st.quick==='all'?'':st.from;$('#evTo').value=st.to;shown=30;draw();$('#calendar').scrollIntoView()}));
$('#evKinds').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('free' in b.dataset)st.free=!st.free;else st.kind=b.dataset.k;shown=30;draw();
  (('free' in b.dataset)?$('#evKinds [data-free]'):$(`#evKinds [data-k="${b.dataset.k}"]`)).focus()});
$('#evArea').addEventListener('change',e=>{st.area=e.target.value;shown=30;draw()});
$('#evQ').addEventListener('input',e=>{st.q=e.target.value;shown=30;draw()});
const range=()=>{const f=$('#evFrom').value,t=$('#evTo').value;st.from=f&&f>today?f:today;st.to=t&&t<st.from?st.from:t;if(t&&t<st.from)$('#evTo').value=st.from;st.quick=f||t?'':'all';shown=30;draw()};
$('#evFrom').addEventListener('change',range);$('#evTo').addEventListener('change',range);
$('#evMore').addEventListener('click',()=>{shown+=30;draw()});
$('#evBig').innerHTML=live.filter(e=>e.k).map(e=>[e,hit(e,today)]).sort((a,b)=>span(a[1])[0]<span(b[1])[0]?-1:1).slice(0,9).map(([e,x])=>`<a href="${esc(e.u)}">${tile(x)}<div><h3>${esc(e.n)}</h3><p>${[span(x)[0]!==span(x)[1]?when(x):e.t,e.a].filter(Boolean).map(esc).join(' · ')}</p></div></a>`).join('');
$('#evUpd').textContent=dt(D.updated).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
draw();
addEventListener('claude:export',e=>e.detail.setRows('#evList',live.map(x=>({Event:x.n,Dates:x.x.map(when).join('; '),Time:x.t||'',Place:[x.v,x.a].filter(Boolean).join(', '),Price:x.p||'',Link:x.u}))));
}
}
