(() => {
 const hero=document.querySelector('main > .hero');
 const backdrop=hero?.querySelector('.garden-backdrop');
 if(!backdrop||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canvas=document.createElement('canvas');
 canvas.className='garden-breeze';
 canvas.setAttribute('aria-hidden','true');
 backdrop.after(canvas);
 const ctx=canvas.getContext('2d');
 const layer=document.createElement('canvas');
 const paint=layer.getContext('2d',{willReadFrequently:true});
 if(!ctx||!paint)return;
 const image=new Image();
 let width=0,height=0,frame=0,visible=true,ready=false,last=0,started=0;
 function draw(time){
  frame=0;
  if(!ready||!visible||reduced.matches)return;
  if(!started)started=time;
  if(time-last>=32){
   last=time;
   const t=(time-started)/1000;
   ctx.clearRect(0,0,width,height);
   // Neighbouring strips share a slow travelling wave, like a light breeze.
   const strip=12;
   for(let y=0;y<height;y+=strip){
    const h=Math.min(strip,height-y);
    const wave=Math.sin(t*.85+y*.012)*.65+Math.sin(t*.53-y*.019)*.35;
    const dx=wave*1.6;
    ctx.drawImage(layer,0,y,width,h,dx,y,width,h);
   }
  }
  frame=requestAnimationFrame(draw);
 }
 function schedule(){
  if(!frame&&ready&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(draw);
 }
 function rebuild(){
  if(!image.complete||!image.naturalWidth)return;
  const resolution=Math.min(1,1100/Math.max(1,hero.clientWidth));
  width=Math.max(1,Math.round(hero.clientWidth*resolution));
  height=Math.max(1,Math.round(hero.clientHeight*resolution));
  // Use CSS pixels for the mask and animation to keep the work inexpensive.
  canvas.width=layer.width=width;canvas.height=layer.height=height;
  const mobile=matchMedia('(max-width:760px)').matches;
  const scale=mobile ? height*.56/image.naturalHeight :
    Math.max(width/image.naturalWidth,height/image.naturalHeight);
  const iw=image.naturalWidth*scale,ih=image.naturalHeight*scale;
  const ox=mobile?width-iw:(width-iw)/2,oy=mobile?height-ih:(height-ih)/2;
  paint.drawImage(image,ox,oy,iw,ih);
  const pixels=paint.getImageData(0,0,width,height),d=pixels.data;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const k=(y*width+x)*4;
   const r=d[k],g=d[k+1],b=d[k+2];
   // Isolate olive and green leaves, excluding stone and the book.
   const sx=(x-ox)/iw,sy=(y-oy)/ih;
   const region=(sx>.48&&sy<.57)||(sx>.79&&sy>.67)||(sx>.54&&sy>.82);
   const green=(g-r)*1.2+(g-b)*.48;
   const alpha=region?Math.max(0,Math.min(1,(green+4)/23)):0;
   d[k+3]=Math.round(alpha*255);
  }
  paint.putImageData(pixels,0,0);
  ready=true;schedule();
 }
 image.onload=rebuild;
 image.src='/assets/garden-atrium-hero.webp';
 new ResizeObserver(rebuild).observe(hero);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(!visible&&frame){cancelAnimationFrame(frame);frame=0}
  schedule();
 }).observe(hero);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){cancelAnimationFrame(frame);frame=0}
  else schedule();
 });
 reduced.addEventListener('change',()=>{
  if(reduced.matches){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,width,height)}
  else schedule();
 });
})();
