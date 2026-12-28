(() => {
 const root=document.querySelector('[data-experience]');
 if(!root)return;
 const comparison=root.querySelector('.experience-comparison');
 comparison.querySelectorAll('i').forEach((bar,i)=>{bar.dataset.animatedBar='';bar.style.transitionDelay=(i*140)+'ms'});
 comparison.querySelectorAll('li').forEach((el,i)=>el.style.setProperty('--step',Math.min(i,7)*55+'ms'));
 const tools=root.querySelector('.experience-tools');
 const columns=[...tools.querySelectorAll(':scope > div:first-of-type > div')];
 const detail=document.createElement('p');detail.className='experience-detail';detail.setAttribute('aria-live','polite');
 detail.textContent='Explore a tool to see where it fits in your learning journey.';
 const descriptions={
 'Python':'Write scripts and build backend services.',
 'Git & GitHub':'Track changes and collaborate through repositories.',
 'SQL':'Query and update structured data.',
 'APIs':'Connect applications through service endpoints.',
 'Data structures':'Organise data for efficient operations.',
 'React / Angular':'Build interactive user interfaces.',
 'Node.js':'Create server-side JavaScript services.',
 'Databases':'Design and manage persistent application data.',
 'Testing':'Verify behaviour and catch regressions.',
 'Docker basics':'Package applications into reproducible containers.',
 'AI coding tools':'Use coding assistants to explore and review code.',
 'LLM APIs':'Integrate language models into applications.',
 'RAG':'Ground model responses in retrieved information.',
 'AI agents':'Build systems that coordinate tools and tasks.',
 'Prompt design':'Structure instructions for useful model responses.'
 };
 columns.forEach((column,c)=>{
  column.classList.add('tool-column');
  column.querySelectorAll(':scope > div:first-child > span').forEach((span,i)=>{
   const button=document.createElement('button');button.type='button';button.className='tool-pill';button.textContent=span.textContent;button.setAttribute('aria-pressed','false');button.style.setProperty('--step',(c*90+i*55)+'ms');span.replaceWith(button);
   button.addEventListener('click',()=>{
    tools.querySelectorAll('.tool-pill').forEach(b=>b.setAttribute('aria-pressed','false'));
    columns.forEach(col=>col.classList.remove('is-selected'));
    button.setAttribute('aria-pressed','true');column.classList.add('is-selected');
    detail.textContent=button.textContent+' · '+(descriptions[button.textContent]||'Practise this tool in a project.');
   });
  });
 });
 tools.append(detail);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches && 'IntersectionObserver' in window){
  root.classList.add('is-armed');
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){root.classList.add('is-visible');observer.disconnect()}}),{threshold:.12});
  observer.observe(root);
 }
 if(matchMedia('(pointer:fine)').matches){
  root.querySelectorAll('.source-card').forEach(card=>{
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--glow-x',(e.clientX-r.left)/r.width*100+'%');card.style.setProperty('--glow-y',(e.clientY-r.top)/r.height*100+'%')});
   card.addEventListener('pointerleave',()=>{card.style.removeProperty('--glow-x');card.style.removeProperty('--glow-y')});
  });
 }
})();
