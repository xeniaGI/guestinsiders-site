// Guest Insiders Guide: header behaviour shared by every page.
{
const $=s=>document.querySelector(s);
const nav=$('#nav'),sheet=$('#sheet'),mb=$('#menuBtn'),pop=$('#mktPop'),mk=$('#mktBtn');
// city picker: filled from cities.js so a new city shows up on every page at once
const C=window.GIG_CITIES;
if(C&&pop){
  const here=document.body.dataset.city||'';
  const esc=s=>s.replace(/&/g,'&amp;');
  const row=c=>`<a href="${GIG_CITY_URL(c)}"${c.slug===here?' aria-current="page"':''}>${esc(GIG_WHERE(c))}<small>${GIG_LABEL(c)}</small></a>`;
  pop.classList.add('cities');
  pop.innerHTML=`<span>Guides you can browse</span>${C.filter(c=>GIG_OPEN(c)).map(row).join('')}<span>Coming soon</span><div class="soonlist">${C.filter(c=>!GIG_OPEN(c)).map(row).join('')}</div><a class="all" href="cities.html">All cities →</a>`;
}
const onScroll=()=>nav.classList.toggle('solid',scrollY>40||!sheet.hidden);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const setMenu=o=>{sheet.hidden=!o;mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Close':'Menu';onScroll()};
mb.addEventListener('click',()=>setMenu(sheet.hidden));
sheet.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
const closePop=()=>{pop.hidden=true;mk.setAttribute('aria-expanded','false')};
mk.addEventListener('click',e=>{e.stopPropagation();pop.hidden=!pop.hidden;mk.setAttribute('aria-expanded',String(!pop.hidden))});
pop.addEventListener('click',closePop);
document.addEventListener('click',e=>{if(!e.target.closest('.mkt'))closePop()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!sheet.hidden){setMenu(false);mb.focus()}if(!pop.hidden){closePop();mk.focus()}});
matchMedia('(min-width:1240px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
// light / dark switch: starts light for everyone; if the visitor picks dark, remembers it
const root=document.documentElement;
const isDark=()=>root.dataset.theme==='dark';
const tb=document.createElement('button');tb.id='themeBtn';tb.type='button';
const sun='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
const moon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
const paint=()=>{const d=isDark();tb.innerHTML=d?sun:moon;tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');tb.title=tb.getAttribute('aria-label')};
tb.addEventListener('click',()=>{const t=isDark()?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('gig-theme',t)}catch(e){}paint()});
mb.before(tb);paint();
}

// Forms: post a form in the background and show a status line.
// Paste the Web3Forms access key between the quotes (it is safe to be public).
const GIG_W3F_KEY='f2e4736b-15f7-428b-8ace-c3095686fc35';
window.GIG_SEND=(form,box,okText)=>{
  const btn=form.querySelector('[type=submit]');if(btn)btn.disabled=true;
  box.hidden=false;box.textContent='Sending…';
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);
  const mail=(document.querySelector('footer a[href^="mailto:"]')||{}).textContent||'us';
  const tel=(document.querySelector('footer a[href^="tel:"]')||{}).textContent;
  // Web3Forms when a key is set below; FormSubmit until then
  const fd=new FormData(form);let url,opts;
  if(GIG_W3F_KEY){const o={access_key:GIG_W3F_KEY,from_name:'Guest Insiders Guide website',subject:fd.get('_subject')||'Inquiry from guestinsidersguide.com',botcheck:fd.get('_honey')||''};
    for(const [k,v] of fd)if(!k.startsWith('_')&&k!=='form-name')o[k]=v;if(o.email)o.replyto=o.email;
    url='https://api.web3forms.com/submit';opts={headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(o)};}
  else{url='https://formsubmit.co/ajax/hello@guestinsiders.com';opts={headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body:new URLSearchParams(fd).toString()};}
  fetch(url,{method:'POST',signal:ctl.signal,...opts})
    .then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})
    .then(t=>{let j={};try{j=JSON.parse(t)}catch(e){}if(j.success===false||j.success==='false')throw new Error(j.message||'not sent');box.textContent=okText;form.reset()})
    .catch(()=>{
      // the send failed or took too long: offer the same inquiry as a ready-to-send email, so no lead is lost
      const lines=[...new FormData(form)].filter(([k,v])=>!k.startsWith('_')&&k!=='form-name'&&String(v).trim()).map(([k,v])=>k.replace(/[-_]/g,' ')+': '+v);
      const subj=(form.querySelector('[name=_subject]')||{}).value||'Inquiry from guestinsidersguide.com';
      const href='mailto:hello@guestinsiders.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'));
      box.innerHTML='Sorry, that didn’t go through. <a href="'+href+'" style="font-weight:700">Send it by email instead</a>'+(tel?' or call '+tel:'')+'.';})
    .finally(()=>{clearTimeout(timer);if(btn)btn.disabled=false});
};
