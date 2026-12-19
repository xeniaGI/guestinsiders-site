// Spinning globe with a pin for every city in cities.js, plus a few palm islands. Live cities are coral and labeled.
{
const cv=document.getElementById('globe');
if(cv){
const ctx=cv.getContext('2d'),R=Math.PI/180,tilt=26*R,C=window.GIG_CITIES||[];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let rot=84,run=false,last=0;
// Little palm islands in warm waters away from the city pins.
const PALMS=[[20.8,-156.3],[-17.6,-149.4],[-17.8,178],[-8.4,115.2],[3.2,73.2],[-4.6,55.5],[-13,-38.5],[9.6,-85.5],[-0.8,-90.9],[7.5,134.6]];
const palm=(px,py,s)=>{
  ctx.fillStyle='#f1dfae';ctx.beginPath();ctx.ellipse(px,py,s*.95,s*.3,0,0,7);ctx.fill();
  ctx.strokeStyle='#8a5a32';ctx.lineWidth=Math.max(1.5,s*.16);ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(px-s*.1,py);ctx.quadraticCurveTo(px+s*.3,py-s*.7,px+s*.1,py-s*1.35);ctx.stroke();
  const tx=px+s*.1,ty=py-s*1.35;ctx.fillStyle='#2f9e5b';
  for(const a of [-2.7,-2,-1.2,-.5,.25]){ctx.save();ctx.translate(tx,ty);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.45,-s*.32,s*.95,s*.12);ctx.quadraticCurveTo(s*.45,-s*.05,0,0);ctx.fill();ctx.restore()}
  ctx.fillStyle='#7a4a24';ctx.beginPath();ctx.arc(tx,ty+s*.08,s*.1,0,7);ctx.fill();
};
const proj=(lat,lon)=>{const p=lat*R,l=(lon+rot)*R;return[Math.cos(p)*Math.sin(l),Math.cos(tilt)*Math.sin(p)-Math.sin(tilt)*Math.cos(p)*Math.cos(l),Math.sin(tilt)*Math.sin(p)+Math.cos(tilt)*Math.cos(p)*Math.cos(l)]};
function draw(){
  const w=cv.clientWidth;if(!w)return;const dpr=devicePixelRatio||1;
  if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(w*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,w);
  const r=w/2-14,cx=w/2,cy=w/2,ink=getComputedStyle(cv).color;
  const g=ctx.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,'#4fb0bd');g.addColorStop(1,'#1b2e45');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=1;
  const line=pts=>{ctx.beginPath();let on=false;for(const[a,b]of pts){const[x,y,z]=proj(a,b);if(z>0){on?ctx.lineTo(cx+r*x,cy-r*y):ctx.moveTo(cx+r*x,cy-r*y);on=true}else on=false}ctx.stroke()};
  for(let lon=-180;lon<180;lon+=20){const p=[];for(let la=-90;la<=90;la+=4)p.push([la,lon]);line(p)}
  for(let la=-60;la<=60;la+=20){const p=[];for(let lo=-180;lo<=180;lo+=4)p.push([la,lo]);line(p)}
  ctx.strokeStyle=ink;ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(cx,cy,r+8,0,7);ctx.stroke();ctx.globalAlpha=1;
  for(const[a,b]of PALMS){const[x,y,z]=proj(a,b);if(z<=.05)continue;ctx.globalAlpha=Math.min(1,z*3);palm(cx+r*x,cy-r*y,r*(.065+.035*z));ctx.globalAlpha=1}
  for(const c of [...C].sort((a,b)=>GIG_OPEN(a)-GIG_OPEN(b))){
    const[x,y,z]=proj(c.lat,c.lon);if(z<=0)continue;const px=cx+r*x,py=cy-r*y,live=GIG_OPEN(c);
    if(live){ctx.fillStyle='rgba(210,82,74,.3)';ctx.beginPath();ctx.arc(px,py,14,0,7);ctx.fill()}
    ctx.fillStyle=live?'#d2524a':'#fff';ctx.beginPath();ctx.arc(px,py,live?6:3.5,0,7);ctx.fill();
    if(live){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();if(z>.35){ctx.fillStyle='#fff';ctx.font='700 14px "DM Sans",sans-serif';ctx.fillText(c.n,px+12,py-10)}}
  }
}
const tick=t=>{if(!run)return;if(last)rot+=(t-last)*.012;last=t;draw();requestAnimationFrame(tick)};
new IntersectionObserver(([en])=>{run=en.isIntersecting&&!still;last=0;if(run)requestAnimationFrame(tick);else draw()}).observe(cv);
new ResizeObserver(draw).observe(cv);
}
}
