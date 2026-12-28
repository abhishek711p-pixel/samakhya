(() => {
 const page=document.querySelector('.source-page');if(!page)return;
 const main=page.querySelector('main');if(!main)return;
 // Some imported landing pages repeat the site header inside main.
 main.querySelectorAll(':scope > header').forEach(header=>{
  if(document.querySelector('body > .site-header')&&header.querySelector('a[href="/"] img[alt*="Samkhya"]'))header.classList.add('prototype-duplicate-header');
 });
 // Imported icons often have dimensions but no viewBox. Preserve their coordinates when resized.
 page.querySelectorAll('svg:not([viewBox])').forEach(svg=>svg.setAttribute('viewBox','0 0 '+(svg.getAttribute('width')||24)+' '+(svg.getAttribute('height')||24)));
 // Give imported, unlabelled groups a readable layout.
 page.querySelectorAll('.source-section div').forEach(group=>{
  const kids=[...group.children];
  if(kids.length>=3&&kids.length<=8&&kids.every(k=>k.tagName==='DIV')&&kids.some(k=>k.querySelector('small'))&&!group.classList.contains('source-grid'))group.classList.add('prototype-steps');
  else if(kids.length===2&&kids.every(k=>k.tagName==='DIV'&&k.querySelector('h3')&&k.querySelector('ul')))group.classList.add('prototype-comparison');
  else if(kids.length&&kids.every(k=>k.tagName==='A'))group.classList.add('prototype-actions');
  else if(kids.length&&kids.every(k=>k.tagName==='SPAN'))group.classList.add('prototype-tags');
 });
 const h=main.querySelector('h1'),parent=h?.parentElement,section=h?.closest('.source-section');
 if(!h||!parent)return;
 let hero=parent;
 if(parent.tagName!=='DIV'||!section||!section.contains(parent)||parent.querySelector('h2')){
  hero=document.createElement('div');
  const copyNodes=[];
  for(let n=parent.firstElementChild;n;n=n.nextElementSibling){
   if(n!==h&&!copyNodes.length&&n.contains(h))return;
   if(copyNodes.includes(h)&&!['P','UL'].includes(n.tagName))break;
   copyNodes.push(n);
  }
  if(!copyNodes.includes(h))return;
  parent.insertBefore(hero,copyNodes[0]);copyNodes.forEach(n=>hero.append(n));
 }
 // Preserve the source text and controls inside the hero.
 const children=[...hero.childNodes];
 const content=document.createElement('div');content.className='prototype-hero-copy';
 hero.classList.add('prototype-hero');
 children.forEach(n=>content.append(n));hero.append(content);
 const art=document.createElement('div');art.className='prototype-art';art.setAttribute('aria-hidden','true');
 const canvas=document.createElement('canvas');art.append(canvas);hero.append(art);
 const detailGrid=hero.closest('.source-grid');
 let artHost=hero;
 if(detailGrid){
  const column=[...detailGrid.children].find(n=>n.contains(hero));
  const sidebar=[...detailGrid.children].find(n=>n!==column);
  if(column&&sidebar){
   detailGrid.classList.add('prototype-detail-grid');
   column.classList.add('prototype-detail-main');
   sidebar.classList.add('prototype-detail-side');
   sidebar.prepend(art);artHost=sidebar;
  }
 }
 page.querySelectorAll('.prototype-hero-copy > div').forEach(group=>{
  if(group.querySelector(':scope > a'))group.classList.add('prototype-actions');
 });
 page.querySelectorAll('span[type="button"]').forEach(trigger=>{
  const popup=trigger.parentElement?.querySelector(':scope > div');
  if(!popup||!trigger.textContent.includes('Share'))return;
  const holder=trigger.parentElement,details=document.createElement('details'),summary=document.createElement('summary');
  details.className='prototype-share';summary.append(...trigger.childNodes);
  details.append(summary,popup);holder.replaceWith(details);
 });
 const ctx=canvas.getContext('2d');if(!ctx){art.remove();return}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,ht=0,visible=true,frame=0,last=0,angle=0,tx=0,ty=0,px=0,py=0;
 const rotate=(p,a,b,c)=>{
  let [x,y,z]=p;let t=y*Math.cos(a)-z*Math.sin(a);z=y*Math.sin(a)+z*Math.cos(a);y=t;
  t=x*Math.cos(b)+z*Math.sin(b);z=-x*Math.sin(b)+z*Math.cos(b);x=t;
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z]
 };
 const palettes=[[63,147,92],[137,173,99],[43,125,84]];
 function draw(time=0){
  frame=0;if(!w||!ht||!visible)return;
  if(!reduced.matches&&last&&time-last<32){frame=requestAnimationFrame(draw);return}
  const dt=Math.min(50,time-last||16);last=time;angle+=dt*.00022;px+=(tx-px)*.08;py+=(ty-py)*.08;
  ctx.clearRect(0,0,w,ht);
  const cx=w*.5,cy=ht*.48,unit=Math.min(w,ht)*.34;
  const shadow=ctx.createRadialGradient(cx,ht*.84,0,cx,ht*.84,w*.4);
  shadow.addColorStop(0,'rgba(55,95,53,.19)');shadow.addColorStop(1,'rgba(55,95,53,0)');
  ctx.save();ctx.translate(cx,ht*.84);ctx.scale(1,.19);ctx.translate(-cx,-ht*.84);ctx.fillStyle=shadow;ctx.fillRect(0,0,w,ht*2);ctx.restore();
  const faces=[];
  for(let ring=0;ring<3;ring++){
   const a=.48+ring*.66+py*.18,b=-.35+ring*.57+px*.18,c=ring*1.04+angle*.55;
   const point=(u,v)=>{
    const r=1+Math.cos(v)*.115;
    return rotate([r*Math.cos(u),r*Math.sin(u),Math.sin(v)*.065],a,b,c)
   };
   for(let i=0;i<100;i++)for(let j=0;j<12;j++){
    const u=i*Math.PI*2/100,v=j*Math.PI*2/12,du=Math.PI*2/100,dv=Math.PI*2/12;
    const ps=[point(u,v),point(u+du,v),point(u+du,v+dv),point(u,v+dv)];
    const A=ps[1].map((x,k)=>x-ps[0][k]),B=ps[3].map((x,k)=>x-ps[0][k]);
    const n=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
    const len=Math.hypot(...n)||1;
    const light=Math.abs((n[0]*-.38+n[1]*-.55+n[2]*.74)/len);
    const spec=Math.pow(light,16)*.52,base=palettes[ring];
    const rgb=base.map(k=>Math.min(255,Math.round(k*(.58+light*.48)+spec*135)));
    const projected=ps.map(([x,y,z])=>{const q=4.6/(4.6-z);return [cx+x*unit*q,cy+y*unit*q]});
    faces.push({z:ps.reduce((s,p)=>s+p[2],0)/4,points:projected,color:'rgb('+rgb.join(',')+')'});
   }
  }
  faces.sort((a,b)=>a.z-b.z);
  for(const f of faces){ctx.beginPath();f.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.lineWidth=.65;ctx.fill();ctx.stroke()}
  if(!reduced.matches)frame=requestAnimationFrame(draw);
 }
 function resize(){
  const r=art.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  w=r.width;ht=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(ht*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  if(!frame&&visible)frame=requestAnimationFrame(draw)
 }
 const observer=new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  if(!visible){cancelAnimationFrame(frame);frame=0}
  else if(!frame)frame=requestAnimationFrame(draw)
 });
 observer.observe(art);new ResizeObserver(resize).observe(art);
 artHost.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=artHost.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1});
 artHost.addEventListener('pointerleave',()=>{tx=ty=0});
 reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)});
 resize();
})();
