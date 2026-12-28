(() => {
 const list=document.querySelector('.show-4 .journey-list');
 if(!list)return;
 const items=[...list.querySelectorAll('li:has(a)')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let timer=null,index=0,visible=false,paused=false;
 function select(i){index=i;items.forEach((el,n)=>el.classList.toggle('goal-active',n===i))}
 function sync(){clearInterval(timer);if(visible&&!paused&&!reduce.matches)timer=setInterval(()=>select((index+1)%items.length),1800)}
 items.forEach((el,i)=>{el.addEventListener('pointerenter',()=>{paused=true;select(i);sync()});el.addEventListener('focusin',()=>{paused=true;select(i);sync()})});
 list.addEventListener('pointerleave',()=>{paused=list.contains(document.activeElement);sync()});
 list.addEventListener('focusout',e=>{if(!list.contains(e.relatedTarget)){paused=false;sync()}});
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)select(0);sync()},{threshold:.2}).observe(list);
 reduce.addEventListener('change',()=>{if(reduce.matches)items.forEach(el=>el.classList.remove('goal-active'));sync()});
})();
