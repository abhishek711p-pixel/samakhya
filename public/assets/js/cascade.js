(() => {
 const section=document.querySelector('.cascade-section');
 if(!section)return;
 const sticky=section.querySelector('.cascade-sticky'),stage=section.querySelector('.cascade-stage');
 const cards=[...section.querySelectorAll('.cascade-card')];
 const dots=[...section.querySelectorAll('[data-cascade-go]')];
 const count=section.querySelector('.cascade-count b'),rail=section.querySelector('.cascade-rail-label');
 const copy=section.querySelector('.cascade-current'),title=copy.querySelector('h3'),kicker=copy.querySelector('.cascade-kicker');
 const description=copy.querySelector('.cascade-description');
 const progress=section.querySelector('.cascade-track i');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active=-1,position=0,queued=false;
 // Relative card positions follow a curved path through the crest.
 // [distance, vertical offset in card heights, depth in card heights, X rotation, scale]
 const keys=[
  [-2,2.15,.25,94,.98],[-1,1.03,.12,70,1.02],
  [0,0,0,0,1],[1,-.40,-.34,-16,.94],
  [2,-.65,-.68,-38,.87],[3,-.77,-1,-59,.81],
  [4,-.82,-1.3,-74,.75],[5,-.86,-1.6,-84,.7]
 ];
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function pose(distance){
  const d=clamp(distance,keys[0][0],keys[keys.length-1][0]);
  let j=1;while(j<keys.length-1&&d>keys[j][0])j++;
  const a=keys[j-1],b=keys[j],t=(d-a[0])/(b[0]-a[0]);
  return a.slice(1).map((v,i)=>v+(b[i+1]-v)*t);
 }
 function headerHeight(){
  const h=document.documentElement.classList.contains('header-hidden')?0:(document.querySelector('.site-header')?.getBoundingClientRect().height||68);
  section.style.setProperty('--cascade-header',h+'px');return h;
 }
 function select(index){
  if(index===active)return;
  active=index;const card=cards[index];
  cards.forEach((item,i)=>item.classList.toggle('is-current',i===index));
  title.textContent=card.dataset.title;kicker.textContent=card.dataset.kicker;
  description.textContent=card.dataset.description;
  count.textContent=String(index+1).padStart(2,'0');rail.textContent=card.dataset.kicker;
  dots.forEach((dot,i)=>{dot.setAttribute('aria-current',i===index?'step':'false')});
  section.querySelector('[data-cascade-step="-1"]').disabled=index===0;
  section.querySelector('[data-cascade-step="1"]').disabled=index===cards.length-1;
 }
 function update(){
  queued=false;
  if(reduced.matches){render(position);return}
  const h=headerHeight(),rect=section.getBoundingClientRect();
  const range=Math.max(1,section.offsetHeight-sticky.offsetHeight);
  position=clamp((h-rect.top)/range,0,1)*(cards.length-1);
  render(position);
 }
 function render(p){
  const h=cards[0].offsetHeight||300;
  cards.forEach((card,i)=>{
   const d=i-p,[y,z,angle,scale]=pose(d);
   // Fade off-stage cards before their edges reach the viewport boundary.
   const room=Math.max(0,stage.clientHeight/2-h*scale*.60-14);
   const offset=y*h;
   const edgeFade=room>0?clamp((room-Math.abs(offset)+18)/36,0,1):0;
   const safeY=room>0?clamp(offset,-room,room):0;
   card.style.transform='translate(-50%,-50%) translate3d(0,'+(safeY)+'px,'+(z*h)+'px) rotateX('+angle+'deg) scale('+scale+')';
   card.style.zIndex=String(100-Math.round(Math.abs(d)*10));
   card.style.opacity=String(clamp((d+2)*2,0,1)*clamp((5-d)*2,0,1)*(Math.abs(d)<.02?1:edgeFade));
  });
  progress.style.height=(p/Math.max(1,cards.length-1)*100)+'%';
  select(Math.round(p));
 }
 function go(index){
  const i=clamp(index,0,cards.length-1);
  if(reduced.matches){position=i;render(i);return}
  const h=headerHeight(),start=window.scrollY+section.getBoundingClientRect().top-h;
  const range=section.offsetHeight-sticky.offsetHeight;
  window.scrollTo({top:start+range*i/Math.max(1,cards.length-1),behavior:'smooth'});
 }
 section.querySelectorAll('[data-cascade-step]').forEach(b=>b.addEventListener('click',()=>go(Math.round(position)+Number(b.dataset.cascadeStep))));
 dots.forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.cascadeGo))));
 section.querySelector('.cascade-rail').addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go(Math.round(position)+1)}
  if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go(Math.round(position)-1)}
 });
 function motionChange(){
  section.classList.toggle('cascade-manual',reduced.matches);
  position=Math.round(position);update();
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 section.classList.add('cascade-ready');
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 reduced.addEventListener('change',motionChange);motionChange();
})();
