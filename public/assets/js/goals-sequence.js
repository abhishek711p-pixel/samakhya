(() => {
 const list=document.querySelector('.show-4 .journey-list');
 if(!list)return;
 const cards=[...list.children].filter(el=>el.querySelector('a'));
 function highlight(current){cards.forEach(card=>card.classList.toggle('goal-active',card===current))}
 cards.forEach(card=>{
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')highlight(card)});
  card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')highlight(card.contains(document.activeElement)?card:null)});
  card.addEventListener('focusin',()=>highlight(card));
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget))highlight(null)});
 });
 highlight(null);
})();
