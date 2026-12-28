(() => {
 const header=document.querySelector('.site-header');if(!header)return;
 const root=document.documentElement;
 function measureHeader(){
  root.style.setProperty('--site-header-height',header.offsetHeight+'px');
 }
 measureHeader();
 if('ResizeObserver' in window)new ResizeObserver(measureHeader).observe(header);
 else addEventListener('resize',measureHeader);
 const hero=document.querySelector('main > .hero');
 function palette(){root.classList.toggle('header-garden',!!hero && hero.getBoundingClientRect().bottom>header.offsetHeight)}
 let last=Math.max(0,scrollY),direction=0,distance=0,queued=false;
 function show(){root.classList.remove('header-hidden')}
 function update(){
  queued=false;palette();const y=Math.max(0,scrollY),delta=y-last;last=y;
  if(y<Math.max(80,header.offsetHeight)){show();distance=0;direction=0;return}
  if(header.contains(document.activeElement)||header.querySelector('[aria-expanded="true"]')){show();return}
  if(Math.abs(delta)<1)return;
  const next=Math.sign(delta);
  if(next!==direction){direction=next;distance=0}
  distance+=Math.abs(delta);
  if(distance<14)return;
  if(direction>0)root.classList.add('header-hidden');else show();
  distance=0;
 }
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
 palette();
 header.addEventListener('focusin',show);
 addEventListener('pageshow',()=>{last=Math.max(0,scrollY);palette();show()});
})();
