
(() => {
 const scene=document.querySelector('.program-cinema');
 if(!scene) return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false, frame=0, x=0,y=0,tx=0,ty=0,scroll=0;
 function draw(){
  frame=0;
  if(!visible||reduced.matches) return;
  x+=(tx-x)*.12;y+=(ty-y)*.12;
  scene.style.setProperty('--ribbon-x',x*12+'px');
  scene.style.setProperty('--ribbon-y',(y*9+scroll*14)+'px');
  scene.style.setProperty('--plaque-x',x*-5+'px');
  scene.style.setProperty('--plaque-y',y*-4+'px');
  if(Math.abs(tx-x)+Math.abs(ty-y)>.002) frame=requestAnimationFrame(draw);
 }
 function request(){if(!frame&&visible&&!reduced.matches)frame=requestAnimationFrame(draw);}
 scene.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=scene.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;request();},{passive:true});
 scene.addEventListener('pointerleave',()=>{tx=ty=0;request();});
 function onScroll(){if(!visible)return;const r=scene.getBoundingClientRect();scroll=Math.max(-1,Math.min(1,(innerHeight/2-r.top-r.height/2)/innerHeight));request();}
 addEventListener('scroll',onScroll,{passive:true});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)onScroll();}).observe(scene);
 reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(frame);frame=0;scene.removeAttribute('style');}else onScroll();});
})();
