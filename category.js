// Category page template. Each page sets window.PAGE = {areas, goods, items, timeline?}
// and this script draws the area tiles, filters and listings from the shared business records.
{
const $=s=>document.querySelector(s);
const P=window.PAGE,B=window.GIG_BUSINESSES;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const spots=P.items.map(i=>({...B[i.id],...i}));
const dollars=p=>p?'$'.repeat(p[0])+(p[1]>p[0]?'–'+'$'.repeat(p[1]):''):'';
const maps=s=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([s.n,s.mapAddr||s.addr,P.city||"St. Augustine, FL"].filter(Boolean).join(", "));
const inArea=(s,k)=>[].concat(s.area).includes(k);
const areaNames=s=>[].concat(s.area).map(k=>P.areas[k][0]).join(", ");
const [one,many]=P.noun||["place","places"];
const hasPrice=!P.noPrice&&spots.some(s=>s.price);
let area='all',price='',want=new Set();
// a link like places.html#coffee opens with that tile picked
const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));if(P.areas[h]&&h!=='all')area=h};fromHash();

$('#areas').innerHTML=Object.entries(P.areas).map(([k,[t,img]])=>{const c=k==='all'?spots.length:spots.filter(s=>inArea(s,k)).length;return `<button class="area" id="area-${k}" data-a="${k}" aria-pressed="${k==='all'}"><img src="images/${img}.jpg" alt=""><b>${esc(t)}</b><span>${c} ${c===1?one:many}</span></button>`}).join('');
$('#filters').innerHTML=Object.entries(P.goods).map(([k,v])=>`<button class="f" id="good-${k}" data-g="${k}" aria-pressed="false">${esc(v)}</button>`).join('')+
 (hasPrice?'<span class="sep" aria-hidden="true"></span><label class="vh" for="price">Price</label><select id="price"><option value="">Any price</option><option value="lo">Casual ($–$$)</option><option value="hi">Splurge ($$$ and up)</option></select>':'');

const priceOk=s=>!price||(s.price&&(price==='lo'?s.price[0]<=2:s.price[1]>=3));

function render(){
  const list=spots.filter(s=>(area==='all'||inArea(s,area))&&priceOk(s)&&[...want].every(g=>s.good.includes(g)));
  document.querySelectorAll('.area').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===area)));
  document.querySelectorAll('.f').forEach(b=>b.setAttribute('aria-pressed',String(want.has(b.dataset.g))));
  const filtered=area!=='all'||price||want.size;
  $('#count').innerHTML=`${list.length} of ${spots.length} ${many}`+(filtered?'<button type="button" id="clr">Clear filters</button>':'');
  $('#spots').innerHTML=list.length?list.map(s=>`<article class="spot${s.img?"":" np"}" id="spot-${s.id}">
    ${s.img?`<div class="ph"><img src="images/${s.img}.jpg" alt="${esc(s.n)}" loading="lazy">${s.cr?`<small class="cr">${esc(s.cr)}</small>`:""}</div>`:""}
    <div class="bd">
      ${s.badges&&s.badges.length?`<div class="badges">${s.badges.map((b,i)=>`<span class="badge${i?' alt':''}">${esc(b)}</span>`).join('')}</div>`:''}
      <h3>${esc(s.n)}</h3>
      <p class="meta">${[dollars(s.price),s.kind,areaNames(s)].filter(Boolean).map(esc).join(' · ')}</p>
      ${s.note?`<blockquote>“${esc(s.note)}”</blockquote>`:''}
      ${s.d?`<p class="d">${esc(s.d)}</p>`:""}
      <div class="good">${s.good.map(g=>`<span>${esc(P.goods[g])}</span>`).join('')}</div>
      <dl>${s.addr?`<dt>Address</dt><dd>${esc(s.addr)}</dd>`:""}${s.hours?`<dt>Hours</dt><dd>${esc(s.hours)}</dd>`:''}${s.phone?`<dt>Phone</dt><dd>${esc(s.phone)}</dd>`:''}${(s.more||[]).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
      <div class="acts">
        ${s.web?`<a class="btn" href="${esc(s.web)}">Website</a>`:''}
        ${s.web2?`<a class="btn ghost" href="${esc(s.web2[1])}">${esc(s.web2[0])}</a>`:''}
        ${s.nodir?"":`<a class="btn ghost" href="${maps(s)}">Directions</a>`}
        ${s.phone?`<a class="btn ghost" href="tel:${s.phone.replace(/\D/g,'')}">Call</a>`:''}
      </div>
    </div></article>`).join(''):`<p class="lede">No ${many} match all of those. Try removing a filter.</p>`;
  const c=$('#clr');if(c)c.onclick=()=>{area='all';price='';want.clear();if(hasPrice)$('#price').value='';render()};
}
render();
$('#areas').addEventListener('click',e=>{const b=e.target.closest('.area');if(b){area=b.dataset.a;render()}});
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.f');if(!b)return;const g=b.dataset.g;want.has(g)?want.delete(g):want.add(g);render()});
if(hasPrice)$('#price').addEventListener('change',e=>{price=e.target.value;render()});

if(P.timeline&&$('#timeline')){
  $('#timeline').innerHTML=P.timeline.map(([y,t,id])=>`<a href="#spot-${id}" data-id="${id}"><b>${esc(y)}</b><span>${esc(t)}</span><strong>${esc(B[id].n)}</strong></a>`).join('');
  // a timeline jump must show its listing even if filters were hiding it
  $('#timeline').addEventListener('click',()=>{area='all';price='';want.clear();if(hasPrice)$('#price').value='';render()});
}
}
addEventListener('hashchange',()=>{const h=decodeURIComponent(location.hash.slice(1));if(window.PAGE.areas[h]){document.getElementById('area-'+h).click();document.getElementById('list').scrollIntoView()}});
// a link like waterfront-dining.html#spot-columbia opens at that listing (used in shared links)
(()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h.startsWith('spot-'))return;
  setTimeout(()=>{const el=document.getElementById(h);if(el){el.scrollIntoView({block:'center'});el.classList.add('hl')}},80)})();
