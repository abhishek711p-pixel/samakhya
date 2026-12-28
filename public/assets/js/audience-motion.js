(() => {
 const grid=document.querySelector('#goals .source-grid');
 if(!grid)return;
 const cards=[...grid.querySelectorAll(':scope > .source-card')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches&&'IntersectionObserver' in window){
  grid.classList.add('audience-ready');
  cards.forEach((c,i)=>c.style.setProperty('--audience-delay',i*180+'ms'));
  const observer=new IntersectionObserver(([e])=>{
   if(e.isIntersecting){grid.classList.add('audience-visible');observer.disconnect()}
  },{threshold:.12});
  observer.observe(grid);
  grid.addEventListener('focusin',()=>grid.classList.add('audience-visible'));
  reduced.addEventListener('change',()=>{if(reduced.matches){grid.classList.remove('audience-ready');observer.disconnect()}});
 }
 if(matchMedia('(pointer:fine)').matches)cards.forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--spot-x',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--spot-y',((e.clientY-r.top)/r.height*100)+'%')});
 });
})();
