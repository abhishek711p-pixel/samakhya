(() => {
  const paths=[
    ['ACADEMY / 01','Project-based learning','Build technical skills through guided projects and mentor feedback.','Explore programs','#programs'],
    ['CAREER HUB / 02','Career tools and practice','Explore free resume tools, career assessment, projects and jobs.','Explore career tools','#tools'],
    ['VENTURE / 03','Startup advisory','Validate an idea and plan a first MVP with structured advisory support.','Visit Launchpad','https://samkhyaacademy.com/venture-studio/']
  ];
  const stage=document.querySelector('.path-stage');
  document.querySelectorAll('.path-option').forEach(button=>{
    button.addEventListener('click',()=>{
      const i=Number(button.dataset.path),[k,t,d,c,h]=paths[i];
      document.querySelectorAll('.path-option').forEach(b=>{
        b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));
      });
      stage.dataset.scene=String(i);
      document.querySelector('#path-kicker').textContent=k;
      document.querySelector('#path-title').textContent=t;
      document.querySelector('#path-desc').textContent=d;
      const link=document.querySelector('#path-link');
      link.href=h;link.firstChild.textContent=c+' ';
    });
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const chapters=[...document.querySelectorAll('.chapter')];
  chapters.forEach(el=>{
    el.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return;
      const r=el.getBoundingClientRect();
      el.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100)+'%');
      el.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100)+'%');
    });
    el.addEventListener('pointerleave',()=>{
      el.style.removeProperty('--light-x');el.style.removeProperty('--light-y');
    });
  });
  if(!reduced.matches && 'IntersectionObserver' in window){
    const reveal=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('chapter-entered');reveal.unobserve(e.target)}});
    },{threshold:.12});
    document.querySelectorAll('.chapter .section-head,.chapter .path-experience,.chapter .featured,.chapter .tool-panel,.chapter .method-grid').forEach(el=>{
      el.classList.add('chapter-animate');reveal.observe(el);
    });
  }
  let queued=false;
  function update(){
    chapters.forEach(el=>{
      const r=el.getBoundingClientRect();
      const v=Math.max(-1,Math.min(1,(r.top-innerHeight*.45)/innerHeight));
      el.style.setProperty('--chapter-drift',reduced.matches?'0px':(v*65)+'px');
    });
    queued=false;
  }
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',update);update();
})();
