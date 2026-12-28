
(() => {
 const section=document.querySelector('#jobs'),grid=section?.querySelector('.source-grid');if(!grid)return;
 const cards=[...grid.querySelectorAll(':scope > article')];if(!cards.length)return;
 const gallery=document.createElement('div');gallery.className='jobs-gallery';
 grid.before(gallery);gallery.append(grid);grid.classList.add('jobs-track');
 grid.tabIndex=0;grid.setAttribute('aria-label','Job opportunities gallery');
 const controls=document.createElement('div');controls.className='jobs-controls';
 controls.innerHTML='<button type="button" aria-label="Previous job">←</button><span class="jobs-count" aria-live="polite"></span><button type="button" aria-label="Next job">→</button>';
 gallery.append(controls);
 const [prev,next]=controls.querySelectorAll('button'),count=controls.querySelector('.jobs-count');
 let active=0,lastWheel=0,startX=0,startY=0,wheelSum=0,wheelTime=0;
 const animations=new Map(), reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 function stopAnimations(){animations.forEach(a=>a.cancel());animations.clear();}
 function select(i){
 const target=Math.max(0,Math.min(cards.length-1,i));if(target===active && cards[0].hasAttribute('data-job-position'))return;
 const old=active;
 const before=cards.map(c=>({rect:c.getBoundingClientRect(),opacity:Number(getComputedStyle(c).opacity)}));
 stopAnimations();active=target;
 cards.forEach((card,j)=>{const d=j-active;card.dataset.jobPosition=String(d);card.inert=d<0||d>2;});
 prev.disabled=active===0;next.disabled=active===cards.length-1;
 count.textContent=String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
 if(old===active||reduced.matches||!Element.prototype.animate)return;
 cards.forEach((c,j)=>{
 const was=j-old>=0&&j-old<=2,visible=j-active>=0&&j-active<=2;
 if(!visible)return;
 const end=c.getBoundingClientRect(),start=before[j].rect;
 if(!end.width||!end.height)return;
 const dx=was?start.left-end.left:Math.sign(active-old)*28;
 const dy=was?start.top-end.top:8;
 const sx=was?start.width/end.width:.97,sy=was?start.height/end.height:.97;
 const a=c.animate([
 {translate:dx+'px '+dy+'px',scale:sx+' '+sy,opacity:was?before[j].opacity:0},
 {translate:'0px 0px',scale:'1 1',opacity:1}
 ],{duration:620,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
 animations.set(c,a);a.onfinish=()=>{if(animations.get(c)===a){animations.delete(c);a.cancel();}};
 });
 }
 prev.onclick=()=>select(active-1);next.onclick=()=>select(active+1);
 gallery.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));}});
 gallery.addEventListener('wheel',e=>{
 if(e.ctrlKey)return;
 const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(!d||(d>0&&active===cards.length-1)||(d<0&&active===0))return;
 e.preventDefault();
 const now=Date.now();if(now-wheelTime>180||Math.sign(wheelSum)!==Math.sign(d))wheelSum=0;
 wheelTime=now;wheelSum+=d*(e.deltaMode===1?16:e.deltaMode===2?300:1);
 if(Math.abs(wheelSum)<45||now-lastWheel<650)return;
 lastWheel=now;wheelSum=0;select(active+Math.sign(d));
 },{passive:false});
 gallery.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
 gallery.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(active-Math.sign(dx));},{passive:true});
 cards.forEach((c,i)=>c.addEventListener('click',e=>{if(i!==active&&!e.target.closest('a'))select(i)}));
 select(0);
})();
