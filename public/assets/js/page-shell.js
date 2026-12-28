(() => {
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#navigation');
 function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')}
 toggle.addEventListener('click',()=>{if(nav.classList.contains('open'))close();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close navigation')}});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close()}});
})();
