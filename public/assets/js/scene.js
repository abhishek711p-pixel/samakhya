(() => {
  const stage = document.querySelector('#scene');
  const canvas = document.querySelector('#sculpture');
  const toggle = document.querySelector('#motion-toggle');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches, visible = true, frame = 0, time = 0, last = 0;
  let width = 1, height = 1, targetX = 0, targetY = 0, tiltX = 0, tiltY = 0;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = box.width; height = box.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  function project(p, yaw, pitch) {
    const [x,y,z] = p;
    const a = x*Math.cos(yaw) + z*Math.sin(yaw);
    const b = -x*Math.sin(yaw) + z*Math.cos(yaw);
    const c = y*Math.cos(pitch) - b*Math.sin(pitch);
    const d = y*Math.sin(pitch) + b*Math.cos(pitch);
    const scale = Math.min(width/570, height/445) * 920/(920-d);
    return [width/2 + a*scale, height*.49 - c*scale, d];
  }
  function line(points, color, thickness = 1) {
    ctx.beginPath(); points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.strokeStyle = color; ctx.lineWidth = thickness; ctx.stroke();
  }
  function polygon(points, fill, stroke) {
    ctx.beginPath(); points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = .85; ctx.stroke(); }
  }
  const shape = [[-78,140],[-12,140],[117,0],[-12,-140],[-78,-140],[51,0]];
  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    const yaw = -.34 + Math.sin(time*.7)*.10 + tiltY*.35;
    const pitch = .12 + Math.cos(time*.6)*.035 + tiltX*.35;
    const P = p => project(p,yaw,pitch);
    const glow = ctx.createRadialGradient(width*.51,height*.44,0,width*.51,height*.44,width*.47);
    glow.addColorStop(0,'rgba(44,220,110,.23)'); glow.addColorStop(.55,'rgba(16,150,76,.10)'); glow.addColorStop(1,'rgba(0,70,35,0)');
    ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    // Perspective floor and orbital guides.
    for(let n=-5;n<=5;n++){
      line([P([n*46,-167,-220]),P([n*46,-167,180])],'rgba(110,234,151,.18)');
      line([P([-230,-167,n*38]),P([230,-167,n*38])],'rgba(110,234,151,.18)');
    }
    const orbit=[];
    for(let i=0;i<=120;i++){const a=i/120*Math.PI*2;orbit.push(P([220*Math.cos(a),-142+12*Math.sin(a),150*Math.sin(a)]))}
    line(orbit,'rgba(105,255,153,.38)');
    for(let i=0;i<24;i++){
      const a=i*2.39996+time*.13;
      const q=P([215*Math.cos(a),-130+(i%7)*42,145*Math.sin(a)]);
      ctx.beginPath();ctx.arc(q[0],q[1],i%4===0?1.7:1,0,Math.PI*2);
      ctx.fillStyle=i%4===0?'rgba(185,255,188,.8)':'rgba(94,230,138,.4)';ctx.fill();
    }
    const faces=[];
    for(const offset of [-85,63]){
      const front=shape.map(([x,y])=>P([x+offset,y,40]));
      const back=shape.map(([x,y])=>P([x+offset,y,-40]));
      const add=(points,type)=>faces.push({points,type,z:points.reduce((s,p)=>s+p[2],0)/points.length});
      add(back,'back');
      for(let i=0;i<shape.length;i++){
        const j=(i+1)%shape.length;
        add([front[i],front[j],back[j],back[i]],i===0?'top':i===1?'upper':i===2?'side':'inner');
      }
      add(front,'front');
    }
    faces.sort((a,b)=>Number(a.type==='front')-Number(b.type==='front') || a.z-b.z);
    for(const {points,type} of faces){
      const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
      const g=ctx.createLinearGradient(Math.min(...xs),Math.min(...ys),Math.max(...xs)+1,Math.max(...ys)+1);
      const colors={
        front:['#c5ffce','#48e882','#0cad54','#08713b'],
        top:['#edffe6','#a4ffb8','#39c96c','#11954d'],
        upper:['#88fca4','#35d875','#07954c','#076737'],
        side:['#16b75d','#087c41','#04572e','#033e22'],
        inner:['#4adb79','#0d9649','#075b31','#034323'],
        back:['#198b46','#0b6c38','#064e29','#033c20']
      }[type];
      [0,.28,.65,1].forEach((v,i)=>g.addColorStop(v,colors[i]));
      polygon(points,g,type==='front'?'rgba(193,255,192,.8)':'rgba(75,220,118,.48)');
      if(type==='front'){
        const cx=points.reduce((s,p)=>s+p[0],0)/points.length;
        const cy=points.reduce((s,p)=>s+p[1],0)/points.length;
        const inset=points.map(([x,y])=>[cx+(x-cx)*.96,cy+(y-cy)*.97]);
        line([...inset,inset[0]],'rgba(221,255,210,.48)',1.1);
        line([points[0],points[1],points[2]],'rgba(238,255,220,.75)',1.4);
      }
    }
  }
  function updateToggle(){
    toggle.textContent=paused?'▶':'Ⅱ';
    toggle.setAttribute('aria-pressed',String(paused));
    toggle.setAttribute('aria-label',paused?'Play 3D animation':'Pause 3D animation');
  }
  function tick(now){
    frame=0;
    if(paused||!visible){last=0;return}
    if(last) time+=Math.min(40,now-last)/1000;
    last=now;
    tiltX+=(targetX-tiltX)*.075;tiltY+=(targetY-tiltY)*.075;
    draw();frame=requestAnimationFrame(tick);
  }
  function resume(){if(!paused&&visible&&!frame){last=0;frame=requestAnimationFrame(tick)}}
  toggle.addEventListener('click',()=>{
    paused=!paused;updateToggle();
    if(paused){cancelAnimationFrame(frame);frame=0;draw()}else resume();
  });
  stage.addEventListener('pointermove',e=>{
    if(paused||e.pointerType==='touch')return;
    const r=stage.getBoundingClientRect();
    targetY=((e.clientX-r.left)/r.width-.5)*2;
    targetX=((e.clientY-r.top)/r.height-.5)*2;
  });
  stage.addEventListener('pointerleave',()=>{targetX=0;targetY=0});
  preference.addEventListener('change',e=>{
    paused=e.matches;updateToggle();
    if(paused){cancelAnimationFrame(frame);frame=0;tiltX=tiltY=0;draw()}else resume();
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(!visible){cancelAnimationFrame(frame);frame=0;last=0}else resume();
  }).observe(stage);
  updateToggle();resize();resume();
})();

(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=document.querySelectorAll('.path-card,.featured,.program-card,.tool-panel,.method-grid article,.trust,.closing');
  if(!reduced.matches&&'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');observer.unobserve(e.target)}});
    },{threshold:.08});
    cards.forEach(el=>{el.classList.add('reveal');observer.observe(el)});
  }
  document.querySelectorAll('.path-card,.program-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return;
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.setProperty('--rx',(-y*7)+'deg');
      card.style.setProperty('--ry',(x*9)+'deg');
      card.style.setProperty('--mx',((x+.5)*100)+'%');
      card.style.setProperty('--my',((y+.5)*100)+'%');
    });
    card.addEventListener('pointerleave',()=>{
      card.style.removeProperty('--rx');card.style.removeProperty('--ry');
    });
  });
})();

(() => {
  const header=document.querySelector('.site-header');
  const progress=document.createElement('div');
  progress.className='reading-progress';progress.setAttribute('aria-hidden','true');
  header.append(progress);
  let scheduled=false;
  function update(){
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
    header.classList.toggle('scrolled',scrollY>12);
    scheduled=false;
  }
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',update);update();
})();
