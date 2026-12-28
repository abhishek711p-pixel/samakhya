(() => {
 const grid=document.querySelector('.show-4 .stage-grid');
 if(!grid)return;
 const cards=[...grid.querySelectorAll('.stage-card')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let timer;
 function activate(i){cards.forEach((c,n)=>c.classList.toggle('stage-current',n===i));grid.style.setProperty('--stage-progress',i/Math.max(1,cards.length-1))}
 cards.forEach((c,i)=>{
  c.style.setProperty('--stage-delay',i*110+'ms');
  c.addEventListener('pointerenter',()=>{clearInterval(timer);activate(i)});
  c.addEventListener('focusin',()=>{clearInterval(timer);activate(i)});
 });
 function cycle(){clearInterval(timer);if(reduce.matches)return;let i=0;activate(i);timer=setInterval(()=>{i=(i+1)%cards.length;activate(i)},2400)}
 if(!reduce.matches&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(([e])=>{
   grid.classList.toggle('stage-playing',e.isIntersecting);
   if(e.isIntersecting)cycle();else clearInterval(timer);
  },{threshold:.25});observer.observe(grid);
 }
 grid.addEventListener('pointerleave',()=>{if(grid.classList.contains('stage-playing')&&!grid.contains(document.activeElement))cycle()});
 grid.addEventListener('focusout',e=>{if(!grid.contains(e.relatedTarget)&&grid.classList.contains('stage-playing'))cycle()});
 reduce.addEventListener('change',()=>{clearInterval(timer);grid.classList.remove('stage-playing');cards.forEach(c=>c.classList.remove('stage-current'))});
})();
