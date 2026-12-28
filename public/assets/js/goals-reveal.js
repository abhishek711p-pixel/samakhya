(() => {
 const list=document.querySelector('.show-4 .journey-list');
 if(!list||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 [...list.children].forEach((el,i)=>el.style.setProperty('--reveal-delay',i*330+'ms'));
 list.classList.add('goals-reveal-ready');
 const observer=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){list.classList.add('goals-revealed');observer.disconnect()}
 },{threshold:.12});
 observer.observe(list);
 list.addEventListener('focusin',()=>list.classList.add('goals-revealed'));
})();
