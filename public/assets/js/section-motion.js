(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const sections=[...document.querySelectorAll('[data-motion-section]')];
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('motion-visible');observer.unobserve(entry.target)}
  });
 },{threshold:.18});
 sections.forEach(section=>{section.classList.add('motion-ready');observer.observe(section)});
 reduced.addEventListener('change',event=>{
  if(event.matches){observer.disconnect();sections.forEach(s=>s.classList.remove('motion-ready','motion-visible'))}
 });
})();
