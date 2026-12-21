// St. Augustine trip planner: builds a day-by-day plan from the guide's own listings
// (businesses.js) and adds what's on from events-st-augustine.js for the visitor's dates.
{
const $=s=>document.querySelector(s),{iso,dt,add,esc,today,hit,span,len,isFree}=GIG_EV,B=GIG_BUSINESSES;
const PG={h:'historic-attractions',w:'on-the-water',b:'beaches',s:'shopping-and-galleries',f:'waterfront-dining',o:'historic-dining',l:'breakfast-and-lunch',c:'coffee-and-bakeries',p:'pubs-and-taverns',g:'st-george-street'};
// [listing id, guide page, what it suits, why go]. i: interests hist beach food night art out; w: who it suits (blank = anyone)
const POOL={
Morning:[
['castillo','h','hist kids','Walk the fort walls and gun deck before the midday heat.'],
['lighthouse','h','hist out kids','Climb 219 steps for the view over Anastasia Island.'],
['anastasia','b','beach out kids','Protected shoreline, dunes and nature trails.'],
['fountain','h','hist kids out','An archaeological park by the water.'],
['alligator-farm','h','kids out','A zoological park, with a zip line above it.'],
['mission','h','hist out free','Quiet grounds and the historic shrine.'],
['getup-go','w','out beach couple','Paddle the calm water in a clear kayak.'],
['guy-harvey-yoga','b','beach out couple solo','Start with sunrise yoga on the sand.'],
['relampago','c','food solo','Coffee from a local roaster, then wander the old streets.'],
['surf','w','beach out friends kids','Take a surf lesson or rent a board.']],
Midday:[
['columbia','l','food hist','Spanish and Cuban classics on St. George Street.'],
['blue-hen','l','food kids','Southern cooking; ask for the peach butter.'],
['djs','l','food kids beach','Lobster rolls and seafood, nothing fancy.'],
['spanish-bakery','o','food hist kids','A casual bakery lunch in a shady courtyard.'],
['floridian','l','food couple friends','Southern and coastal, farm to table.'],
['beachcomber','f','beach kids friends','Lunch right on A Street Beach.'],
['iceplant','l','food hist friends couple','Lunch in the old ice factory.'],
['reef','l','beach food couple','Oceanfront seafood north of Vilano.']],
Afternoon:[
['lightner','h','hist art couple rain','Gilded Age collections in Flagler’s former hotel.'],
['vilano','b','beach free kids','Old Florida beach town with a fishing pier.'],
['colonial-quarter','h','hist kids','A blacksmith, a watchtower and live demonstrations.'],
['eco-tours','w','out kids beach','A naturalist-led trip to look for dolphins.'],
['st-aug-beach','b','beach free kids friends','Wide sand, a pier and cafés close by.'],
['market-to-market','s','art friends solo','Browse pottery and gifts, then the galleries nearby.'],
['oldest-house','h','hist art solo','A Spanish colonial home and its gardens.'],
['whetstone','c','food kids rain','Tour the chocolate makers and taste as you go.'],
['flagler-college','h','hist art couple','Tiffany glass inside the former Hotel Ponce de Leon.'],
['crescent','b','beach out free','A quiet stretch south of town.'],
['parasail','w','out friends beach','See the coast from the air.']],
Evening:[
['river-and-fort','f','food couple','Rooftop drinks and dinner facing the fort.'],
['casa-reina','f','food friends','Tacos and tequila on the bayfront.'],
['caps','f','food couple out','Oysters and sunset over the water.'],
['harrys','f','food kids night','New Orleans seafood in a courtyard.'],
['salt-life','f','beach kids friends','Rooftop deck across from the pier.'],
['collage','o','food couple','An intimate global menu. Book ahead.'],
['aunt-kates','o','hist food kids','Riverside seafood served here since 1900.'],
['meehans','f','food friends kids night','Irish pub plates and seafood on the bay.'],
['cordova','o','hist food couple','Fine dining in an 1888 hotel.']],
Night:[
['colonial-oak','p','night free friends','Live music under the oaks. Most shows are free.'],
['mayday','c','food kids','Artisan ice cream, then a slow walk along the bayfront.'],
['prohibition','p','night friends','Live music in a 1920s-style gastropub.'],
['boat-tours','w','out kids couple beach','See the city from the water after dark.'],
['drunken-horse','p','night couple food','A small French-style wine bar.'],
['ghost','','hist kids friends','Join a lantern-lit ghost walk.'],
['spinster','p','night solo','Craft beer and wine in uptown.'],
['peace-pie','c','food kids solo','An ice cream sandwich to finish the day.'],
['forgotten-tonic','p','night food friends','Craft cocktails on Aviles Street.']]};
const GHOST={n:'Ghost walk',img:'ghost-tours',web:'https://tourpass.com/st-augustine/max/'};
const TRIPS={
 classic:{t:'The classic weekend',d:'The fort, a museum, the beach and the bay',img:'castillo',s:{n:2,who:'couple',i:['hist','beach']}},
 family:{t:'Three days with kids',d:'Alligators, a watchtower and plenty of sand',img:'alligator-farm',s:{n:3,who:'family',i:['beach','out']}},
 couple:{t:'A romantic weekend',d:'Gilded Age rooms, sunsets and wine',img:'sa-flagler-fountain',s:{n:2,who:'couple',i:['food','art']}},
 beach:{t:'Beach and boats',d:'Three days mostly outdoors',img:'on-the-water',s:{n:3,who:'friends',i:['beach','out']}},
 food:{t:'Eat and drink your way through',d:'Two days from coffee to nightcap',img:'casa-reina',s:{n:2,who:'friends',i:['food','night']}},
 day:{t:'One perfect day',d:'If you only have today',img:'st-george-street',s:{n:1,who:'solo',i:['hist','food']}}};
let st={date:'',n:2,who:'couple',i:['hist','beach'],plan:[]};

const biz=id=>id==='ghost'?GHOST:B[id];
const find=(slot,id)=>POOL[slot].find(p=>p[0]===id);
const link=(p,id)=>p[1]?`${PG[p[1]]}.html#spot-${id}`:GHOST.web;
// with kids, only stops marked for kids
const fits=p=>st.who!=='family'||p[2].includes('kids');
const score=p=>st.i.reduce((s,k)=>s+(p[2].split(' ').includes(k)?3:0),0)+(p[2].split(' ').includes({couple:'couple',friends:'friends',solo:'solo',family:'kids'}[st.who])?2:0);
function build(){
  const used=new Set();
  st.plan=Array.from({length:st.n},(_,d)=>Object.keys(POOL).map(slot=>{
    // an interest leads on alternate days, so a mixed trip stays mixed
    const lead=st.i.length?st.i[d%st.i.length]:'';
    const c=POOL[slot].filter(p=>fits(p)&&!used.has(p[0])).sort((a,b)=>score(b)+(b[2].includes(lead)&&lead?2:0)-score(a)-(a[2].includes(lead)&&lead?2:0));
    const p=c[0]||POOL[slot].find(fits);used.add(p[0]);return p[0]}));
}
function swap(d,s){
  const slot=Object.keys(POOL)[s],used=new Set(st.plan.flat()),c=POOL[slot].filter(fits),i=c.findIndex(p=>p[0]===st.plan[d][s]);
  for(let k=1;k<=c.length;k++){const p=c[(i+k)%c.length];if(!used.has(p[0])){st.plan[d][s]=p[0];return}}
}
const evs=day=>GIG_EVENTS.items.map(e=>[e,hit(e,day,day)]).filter(r=>r[1]&&(r[0].k||len(r[1])<=5)&&r[0].c!=='more').sort((a,b)=>rank(b[0])-rank(a[0])||a[0].n.localeCompare(b[0].n));
const LIKE={music:'night',stage:'night',food:'food',market:'art',art:'art',tour:'hist',sport:'out',fest:'hist'};
const rank=e=>(e.k?6:0)+(st.i.includes(LIKE[e.c])?2:0)+(e.c==='fest'?2:0)+(isFree(e)?1:0);
const long=d=>dt(d).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
function save(){try{localStorage.setItem('gig-sa-trip',JSON.stringify(st))}catch(e){}}
function draw(){
  document.querySelectorAll('.opt').forEach(o=>o.querySelectorAll('button').forEach(b=>{const k=o.dataset.o,v=b.dataset.v;b.setAttribute('aria-pressed',String(k==='i'?st.i.includes(v):String(st[k])===v))}));
  $('#pDate').value=st.date;
  $('#pTitle').textContent=st.n===1?'Your day in St. Augustine':`Your ${st.n} days in St. Augustine`;
  $('#pSub').textContent=st.date?`${long(st.date)}${st.n>1?' to '+long(add(st.date,st.n-1)):''}`:'Add your arrival date to see what’s on while you’re here.';
  $('#pDays').innerHTML=st.plan.map((stops,d)=>{const day=st.date?add(st.date,d):'';const on=day?evs(day):[];
    return `<article class="pday"><h3>Day ${d+1}</h3>${day?`<p>${long(day)}</p>`:''}${stops.map((id,s)=>{const slot=Object.keys(POOL)[s],p=find(slot,id),b=biz(id);
      return `<div class="ps">${b.img?`<img src="images/${b.img}.jpg" alt="" loading="lazy">`:`<div class="no" aria-hidden="true">${esc(b.n[0])}</div>`}<div><small>${slot}</small><strong><a href="${esc(link(p,id))}">${esc(b.n)}</a></strong><span>${esc(p[3])}</span></div><button type="button" id="sw-${d}-${s}" data-d="${d}" data-s="${s}" aria-label="Swap ${esc(b.n)} for another idea" title="Swap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5"/></svg></button></div>`}).join('')}
      ${day?`<div class="pon"><b>On this day</b>${on.length?`<ul>${on.slice(0,4).map(([e])=>`<li><a href="${esc(e.u)}">${esc(e.n)}</a>${e.t?', '+esc(e.t):''}${isFree(e)?' (free)':''}</li>`).join('')}</ul>${on.length>4?`<p>${on.length-4} more in the <a href="st-augustine-events.html">events calendar</a></p>`:''}`:'<p>No listed events yet. Check the <a href="st-augustine-events.html">events calendar</a> closer to your trip.</p>'}</div>`:''}</article>`}).join('');
  save();
}
const text=()=>[$('#pTitle').textContent,st.date?$('#pSub').textContent:'',...st.plan.flatMap((p,d)=>['',`Day ${d+1}${st.date?', '+long(add(st.date,d)):''}`,...p.map((id,s)=>{const b=biz(id);return `${Object.keys(POOL)[s]}: ${b.n}${b.addr?' ('+b.addr+')':''}`}),...(st.date?evs(add(st.date,d)).slice(0,4).map(([e])=>`Event: ${e.n}${e.t?', '+e.t:''}`):[])])].filter((x,i)=>x||i>1).join('\n');

$('#trips').innerHTML=Object.entries(TRIPS).map(([k,t])=>`<button type="button" data-trip="${k}"><span class="cc"><img src="images/${t.img}.jpg" alt="" loading="lazy"><span class="ct">${t.s.n} ${t.s.n===1?'day':'days'}</span><span class="tx" style="display:block"><h3>${t.t}</h3><p>${t.d}</p></span></span></button>`).join('');
$('#trips').addEventListener('click',e=>{const b=e.target.closest('[data-trip]');if(!b)return;const t=TRIPS[b.dataset.trip];Object.assign(st,{...t.s,i:[...t.s.i]});build();draw();$('#plan').scrollIntoView()});
$('#pForm').addEventListener('click',e=>{const b=e.target.closest('.opt button');if(!b)return;const k=b.closest('.opt').dataset.o,v=b.dataset.v;
  if(k==='i')st.i=st.i.includes(v)?st.i.filter(x=>x!==v):[...st.i,v];else st[k]=k==='n'?+v:v;
  build();draw()});
$('#pForm').addEventListener('submit',e=>{e.preventDefault();$('#plan').scrollIntoView()});
$('#pDate').min=today;
$('#pDate').addEventListener('change',e=>{const v=e.target.value;st.date=v&&v>=today?v:'';draw()});
$('#pDays').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;swap(+b.dataset.d,+b.dataset.s);draw();document.getElementById(b.id).focus()});
$('#pCopy').addEventListener('click',()=>{const done=t=>{$('#pMsg').textContent=t};try{navigator.clipboard.writeText(text()).then(()=>done('Copied. Paste it into a message or your notes.'),()=>done('Your browser blocked copying. Select the plan and copy it by hand.'))}catch(e){done('Your browser blocked copying. Select the plan and copy it by hand.')}});
$('#pReset').addEventListener('click',()=>{st={date:st.date,n:2,who:'couple',i:['hist','beach'],plan:[]};build();draw();$('#pMsg').textContent='Started over.'});
let ok=false;
try{const s=JSON.parse(localStorage.getItem('gig-sa-trip'));
  if(s&&Array.isArray(s.i)&&Array.isArray(s.plan)&&s.n>=1&&s.n<=4&&s.plan.length===s.n&&s.plan.every(p=>p.length===5&&p.every((id,k)=>find(Object.keys(POOL)[k],id)))){st=s;if(st.date<today)st.date='';ok=true}}catch(e){}
if(!ok)build();
draw();
}
