(() => {
 const loop=document.getElementById('xm-loop');
 if(!loop)return;
 const cards=[...loop.children].slice(1,-1);
 const fill=loop.querySelector('#xl4-fill');
 function highlight(index){
  cards.forEach((card,i)=>card.classList.toggle('is-active',i===index));
  if(fill)fill.style.transform='scaleX('+Math.max(0,index)/3+')';
 }
 cards.forEach((card,i)=>{
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')highlight(i)});
  card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')highlight(card.contains(document.activeElement)?i:-1)});
  card.addEventListener('focusin',()=>highlight(i));
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget))highlight(-1)});
 });
 highlight(-1);
})();
