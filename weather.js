// Guest Insiders Guide: weather for every city, live from the US National Weather Service.
// City pages get a "Weather in ..." band above the footer; home and All cities get a line on each card.
// If the service is down, the weather simply does not appear.
{
const C=window.GIG_CITIES||[];
const here=document.body.dataset.city||'';

// WMO weather codes → words and an icon shape
const kind=c=>c===0||c===1?'sun':c===2?'part':c===3?'cloud':c===45||c===48?'fog':c>=95?'storm':(c>=51&&c<=67)||(c>=80&&c<=82)?'rain':(c>=71&&c<=86)?'snow':'cloud';
const words={0:'Clear',1:'Mostly clear',2:'Partly cloudy',3:'Cloudy',45:'Fog',48:'Fog',51:'Light drizzle',53:'Drizzle',55:'Drizzle',61:'Light rain',63:'Rain',65:'Heavy rain',80:'Showers',81:'Showers',82:'Heavy showers',95:'Thunderstorms',96:'Thunderstorms',99:'Thunderstorms'};
const moonP='<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z" fill="#ffe3a1"/>';
const say=c=>words[c]||({sun:'Sunny',part:'Partly cloudy',cloud:'Cloudy',fog:'Fog',rain:'Rain',storm:'Storms',snow:'Wintry mix'})[kind(c)];
const sunP='<circle cx="12" cy="12" r="4.2" fill="#ffc94d"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" stroke="#ffc94d" stroke-width="1.8" stroke-linecap="round"/>';
const cloudP=(x=0,y=0,f='#e9eef6')=>`<path transform="translate(${x} ${y})" d="M7 19h10.5a3.8 3.8 0 0 0 .4-7.6A5.5 5.5 0 0 0 7.4 10 4.5 4.5 0 0 0 7 19z" fill="${f}"/>`;
const icons={
 sun:sunP,moon:moonP,
 part:'<g transform="translate(-3 -3) scale(.8)">'+sunP+'</g>'+cloudP(1,2),
 cloud:cloudP(0,0,'#d5dde9'),
 fog:cloudP(0,-3,'#d5dde9')+'<path d="M5 19h14M7 22h10" stroke="#d5dde9" stroke-width="1.8" stroke-linecap="round"/>',
 rain:cloudP(0,-3,'#d5dde9')+'<path d="M8.5 19l-1 2.5M12.5 19l-1 2.5M16.5 19l-1 2.5" stroke="#7cc4ff" stroke-width="1.8" stroke-linecap="round"/>',
 storm:cloudP(0,-3,'#b9c3d3')+'<path d="M12.5 16.5 10 20.5h3l-1.5 3" stroke="#ffc94d" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 snow:cloudP(0,-3,'#d5dde9')+'<path d="M9 20.5h.01M12.5 21.5h.01M16 20.5h.01" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'};
const icon=(c,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${icons[c===-1?'moon':kind(c)]}</svg>`;
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const n=v=>Number.isFinite(+v)&&v!==null?Math.round(+v):null;   // numbers only, never markup
const deg=v=>n(v)===null?'–':n(v)+'°';
const dayName=(iso,i)=>i===0?'Today':new Date(iso+'T12:00:00').toLocaleDateString('en-US',{weekday:'short'});
const clock=hm=>{if(!/^\d\d:\d\d$/.test(hm||''))return '';const [h,m]=hm.split(':').map(Number);return `${(h+11)%12+1}:${String(m).padStart(2,'0')} ${h<12?'am':'pm'}`};

const css=`
.wxband{background:#0e1c33;color:#fff}
.wxband h2{color:#fff;margin:0 0 6px}.wxband .lede{color:#cfd7e6;margin:0}
.wxband .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
.wx{flex:0 1 440px;width:100%;max-width:440px;background:rgb(10 20 38/.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgb(255 255 255/.18);border-radius:18px;padding:14px 16px;color:#fff;font-size:14px}
.wx .now{display:flex;align-items:center;gap:12px}
.wx .t{font:700 38px/1 "Playfair Display",Georgia,serif;font-variant-numeric:tabular-nums}
.wx .c{display:grid;line-height:1.3}.wx .c b{font-size:15px}.wx .c span{color:#cfd7e6}
.wx .sea{margin-left:auto;text-align:right;display:grid;line-height:1.25;padding-left:12px;border-left:1px solid rgb(255 255 255/.2)}
.wx .sea b{font-size:20px;font-variant-numeric:tabular-nums}.wx .sea span{color:#cfd7e6;font-size:12px}
.wx ol{list-style:none;margin:12px 0 0;padding:10px 0 0;border-top:1px solid rgb(255 255 255/.15);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;text-align:center}
.wx li{display:grid;justify-items:center;gap:2px;font-variant-numeric:tabular-nums}
.wx li small{color:#cfd7e6;font-size:12px}.wx li .r{color:#9fd3ff;font-size:12px;min-height:16px}
.wx .ft{margin-top:8px;color:#c3ccdb;font-size:13px}.wx .ft a{color:inherit}
.wxb{display:inline-flex;align-items:center;gap:6px;margin-top:8px;font-size:14px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums}
.wxb span{font-weight:400;color:#dfe5ef}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

function panel(slug,w){
  const main=document.querySelector('main');if(!main||!w)return;
  const city=C.find(c=>c.slug===slug);
  let band=main.querySelector('.wxband');
  if(!band){band=document.createElement('section');band.className='band wxband';
    band.innerHTML=`<div class="wrap"><div><h2></h2><p class="lede">Right now, and the next few days.</p></div></div>`;
    band.querySelector('h2').textContent=`Weather in ${city?city.n:'this city'}`;
    main.appendChild(band)}
  let el=band.querySelector('.wx');
  if(!el){el=document.createElement('div');el.className='wx';band.querySelector('.wrap').appendChild(el)}
  el.setAttribute('aria-label',`Weather in ${city?city.n:'this city'}`);
  const days=(w.days||[]).slice(0,4);
  el.innerHTML=`<div class="now">${icon(w.code,40)}<span class="t">${deg(w.t)}</span><span class="c"><b>${esc(w.say)}</b><span>${n(w.wind)!==null?`Wind ${n(w.wind)} mph`:''}</span></span>${n(w.water)!==null?`<span class="sea"><b>${deg(w.water)}</b><span>Water${n(w.waves)!==null?`<br>${(+w.waves).toFixed(1)} ft waves`:''}</span></span>`:''}</div>`+
    (days.length?`<ol>${days.map((d,i)=>`<li><small>${dayName(String(d.d).slice(0,10),i)}</small>${icon(d.code,26)}<span>${n(d.hi)===null?'':`<b>${deg(d.hi)}</b> `}${n(d.lo)===null?'':deg(d.lo)}</span><span class="r">${n(d.rain)>=20?n(d.rain)+'% rain':''}</span></li>`).join('')}</ol>`:'')+
    `<p class="ft">${w.sunset?`Sunset ${clock(w.sunset)} · `:''}<a href="https://www.weather.gov/">National Weather Service</a></p>`;
}
function badges(all){
  const bySlug=new Map(C.map(c=>[GIG_CITY_URL(c),c.slug]));
  document.querySelectorAll('a.cc').forEach(a=>{
    const w=all[bySlug.get(a.getAttribute('href'))];const tx=a.querySelector('.tx');
    if(!w||!tx||tx.querySelector('.wxb'))return;
    const b=document.createElement('p');b.className='wxb';
    b.innerHTML=`${icon(w.code,20)}${w.k||''}${deg(w.t)}<span>${esc(w.say)}</span>`;
    tx.appendChild(b);
  });
}
function show(all){
  if(here&&all[here])panel(here,all[here]);
  badges(all);
  const grid=document.getElementById('cityGrid');   // the home grid redraws when a state chip is picked
  if(grid&&!grid._wx){grid._wx=new MutationObserver(()=>badges(all));grid._wx.observe(grid,{childList:true})}
}

// National Weather Service (api.weather.gov) and NOAA tide stations: free US government data, no key.
const NWS='https://api.weather.gov/';
// NOAA station on or beside each city's own water; a city without one shows no water temperature
const SEA={'jax-beach':8720218,'st-pete':8726520,clearwater:8726724,'fort-myers':8725520,miami:8723214,'key-west':8724580,savannah:8670870,charleston:8665530};
const get=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json()};
// "Mostly Cloudy then Chance Rain Showers" becomes "Mostly cloudy"; and a code that picks the icon
const short=s=>{const t=String(s||'').split(' then ')[0].replace(/^Slight Chance (.*)$/,'Slight chance of $1').replace(/^Chance (.*)$/,'Chance of $1').toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1)};
const codeOf=(s,day)=>{const t=String(s||'').split(' then ')[0].toLowerCase(),slight=t.includes('slight');
  return !slight&&t.includes('thunder')?95:!slight&&/rain|shower|drizzle/.test(t)?80:/snow|sleet|ice/.test(t)?71:/fog/.test(t)?45:/partly|mostly sunny/.test(t)?(day?2:3):/cloud|slight/.test(t)?3:day?0:-1};
// sunset for a place, in its own time (NOAA's standard formula)
function sunset(lat,lon,tz){
  const R=Math.PI/180,d=new Date(),N=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5),g=2*Math.PI/365*(N-1+.75);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const ha=Math.acos(Math.cos(90.833*R)/(Math.cos(lat*R)*Math.cos(dec))-Math.tan(lat*R)*Math.tan(dec))/R;
  const m=720-4*(lon-ha)-eq,t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())+m*6e4);
  return new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(t);
}
async function city(c,full){
  const key='gig-wx1-'+c.slug+(full?'-f':'');
  try{const s=JSON.parse(localStorage.getItem(key));if(s&&Date.now()-s.at<18e5)return s.w}catch(e){}
  const pt=(await get(NWS+'points/'+(+c.lat.toFixed(4))+','+(+c.lon.toFixed(4)))).properties;
  const [f,h,sea]=await Promise.all([get(pt.forecast),full?get(pt.forecastHourly).catch(()=>null):null,
    full&&SEA[c.slug]?get('https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station='+SEA[c.slug]+'&product=water_temperature&units=english&time_zone=gmt&format=json').catch(()=>null):null]);
  const P=f.properties.periods,hr=h&&h.properties.periods,now=hr?(hr.find(p=>new Date(p.endTime)>new Date())||hr[0]):P[0];
  const days=[];
  for(const p of P){const d=p.startTime.slice(0,10),late=!p.isDaytime&&+p.startTime.slice(11,13)<6;   // after midnight still belongs to the night before
    if(late&&!days.length&&P[1]&&P[1].startTime.slice(0,10)===d)continue;
    let x=days.find(y=>y.d===d);if(!x)days.push(x={d,hi:null,lo:null,rain:0,code:codeOf(p.shortForecast,p.isDaytime)});
    if(p.isDaytime)x.hi=p.temperature;else x.lo=p.temperature;
    x.rain=Math.max(x.rain,(p.probabilityOfPrecipitation||{}).value||0)}
  const wt=sea&&sea.data&&+sea.data[0].v;
  const w={k:hr?'':now.isDaytime?'High ':'Low ',t:now.temperature,say:short(now.shortForecast),code:codeOf(now.shortForecast,now.isDaytime),wind:(String(now.windSpeed).match(/\d+(?= mph)/)||[null])[0],
    water:wt>=40&&wt<=92?wt:null,waves:null,sunset:sunset(c.lat,c.lon,pt.timeZone),days:days.slice(0,4)};
  try{localStorage.setItem(key,JSON.stringify({at:Date.now(),w}))}catch(e){}
  return w;
}
(async()=>{
  const all={},cards=document.querySelector('#cityGrid,a.cc .tx');
  if(here){const c=C.find(x=>x.slug===here);if(c)try{all[here]=await city(c,true);show(all)}catch(e){}return}
  if(!cards)return;
  // home and All cities: a few at a time, each card fills in as its forecast arrives
  const q=[...C];
  await Promise.all([1,2,3,4,5].map(async()=>{for(let c;c=q.shift();)try{all[c.slug]=await city(c,false);show(all)}catch(e){}}));
})();
}
