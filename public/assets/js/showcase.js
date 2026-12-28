(() => {
 const dialog=document.querySelector('#showcase-dialog'), body=document.querySelector('#preview-body');
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#navigation');
 function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
 toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
 nav.addEventListener('click',closeMenu);
 document.querySelector('#replay-intro')?.addEventListener('click',()=>dispatchEvent(new Event('samkhya:replay')));
 let previousFocus, request=0;
 const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function previewTitle(title){return '<p class="show-kicker">SHOWCASE PREVIEW</p><h2 id="preview-title">'+escapeHtml(title)+'</h2>'}
 function sample(title,content){body.innerHTML=previewTitle(title)+content}
 function demo(path,label,link){
  if(/career-session|enquir|contact|demo\/|venture-studio\/apply/.test(path)){
   sample(label||'Book a career session','<p>Try the session enquiry flow in this showcase.</p><form class="demo-form"><label>Your name<input name="name" required placeholder="Your name"></label><label>Email<input type="email" name="email" required placeholder="you@example.com"></label><label>Interested in<select><option>Career guidance</option><option>Programs</option><option>Venture Launchpad</option></select></label><button class="show-button">Preview confirmation →</button></form>');
   body.querySelector('form').addEventListener('submit',e=>{e.preventDefault();sample('Enquiry preview complete','<p>Your sample enquiry has been prepared. No information was sent or stored.</p><button class="show-button" data-close-preview>Done</button>')});return true;
  }
  if(/career-assessment|ai-job|dashboard|\/tests/.test(path)){
   sample('Career assessment','<p>Explore a sample skills assessment.</p><form class="demo-form"><label>Which area interests you?<select name="area"><option>Software development</option><option>Data and AI</option><option>Digital marketing</option><option>Startup advisory</option></select></label><label>Experience level<select><option>Beginner</option><option>Some practice</option><option>Experienced</option></select></label><button class="show-button">See sample path →</button></form>');
   body.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const area=new FormData(e.currentTarget).get('area');sample('Your sample path','<p>Start with the fundamentals of '+escapeHtml(area)+', complete a guided project, and document your work.</p><a class="show-button" href="/programs/">Explore programs →</a>')});return true;
  }
  if(/ats-resume-checker/.test(path)){
   sample('ATS Resume Checker','<p>Try a local example with sample resume text.</p><form class="demo-form"><label>Resume text<textarea rows="5" required>Built a React application with SQL and REST APIs. Deployed a portfolio project and tested core features.</textarea></label><button class="show-button">Preview feedback →</button></form><div class="demo-result" aria-live="polite"></div>');
   body.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const text=body.querySelector('textarea').value;const hits=['project','skill','react','sql','api','test','deploy'].filter(w=>text.toLowerCase().includes(w));body.querySelector('.demo-result').textContent='Sample feedback: '+hits.length+' relevant terms found. Add measurable project outcomes and clear skill headings. This is an illustrative check.'});return true;
  }
  if(/resume\/|resume-builder|register|login|dashboard/.test(path)){
   sample(label||'Resume builder preview','<p>Edit this sample profile to explore the resume experience.</p><form class="demo-form"><label>Name<input value="Alex Sharma" required></label><label>Headline<input value="Junior Developer" required></label><label>Project summary<textarea rows="4">Built and deployed a full-stack portfolio application.</textarea></label><button class="show-button">Update preview →</button></form><div class="demo-result" aria-live="polite"></div>');
   body.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const fields=[...e.currentTarget.querySelectorAll('input,textarea')].map(x=>x.value);body.querySelector('.demo-result').innerHTML='<strong>'+escapeHtml(fields[0])+'</strong><p>'+escapeHtml(fields[1])+'</p><p>'+escapeHtml(fields[2])+'</p>'});return true;
  }
  if(/jobs\/view/.test(path)){
   const card=link.closest('article');
   sample(label||'Job opening',card?'<div class="preview-card">'+escapeHtml(card.innerText.replace(/View details/gi,'').trim())+'</div><p>Example opening from the landing page.</p>':'<p>Explore fresher openings in the Jobs preview.</p>');return true;
  }
  if(/interview|tracker|workshop/.test(path)){
   sample(label||'Career tool preview','<p>Explore this tool as part of the practice-first career journey.</p><div class="preview-card">1. Choose your goal<br>2. Practise a focused task<br>3. Review your progress</div><button class="show-button" data-close-preview>Back to showcase</button>');return true;
  }
  return false;
 }
 async function openPreview(link,url){
  if(!dialog.open)previousFocus=link;const label=link.textContent.trim()||link.getAttribute('aria-label')||'Explore';
  const path=url.pathname;const current=++request;
  body.innerHTML=previewTitle('Loading preview…');
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('.preview-close').focus();
  if(demo(path,label,link))return;
  if(url.origin!==location.origin){
   sample(label,'<p>This channel is part of the SamkhyaAcademy showcase.</p><button class="show-button" data-close-preview>Back to showcase</button>');return;
  }
  try{
   const res=await fetch(path+url.search,{headers:{Accept:'text/html'}});
   if(!res.ok)throw Error('Unavailable');
   const doc=new DOMParser().parseFromString(await res.text(),'text/html');
   const main=doc.querySelector('.source-page main');
   if(!main)throw Error('Unavailable');
   main.querySelectorAll('.live-notice,.source-form,.source-end,script,iframe').forEach(el=>el.remove());
   if(current!==request||!dialog.open)return;
   body.replaceChildren();
   const wrap=document.createElement('div');wrap.className='source-page preview-content';
   wrap.innerHTML=main.innerHTML;
   wrap.querySelectorAll('a').forEach(a=>{if(a.textContent.includes('Open official')||a.textContent.includes('Use this form on the official'))a.remove()});
   body.innerHTML='<p class="show-kicker">SHOWCASE PREVIEW</p>';
   body.append(wrap);
   const h=wrap.querySelector('h1');if(h){h.id='preview-title';h.setAttribute('tabindex','-1')}else body.insertAdjacentHTML('afterbegin','<h2 id="preview-title">'+escapeHtml(label)+'</h2>');
   body.scrollTop=0;
  }catch{
   if(current===request&&dialog.open)sample(label,'<p>This item is available as a showcase topic. Explore the related sections on the landing page.</p><button class="show-button" data-close-preview>Back to showcase</button>');
  }
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('.preview-close,[data-close-preview]')){dialog.close();return}
  // Links use their actual destinations and normal browser navigation.
  // Close the mobile menu without intercepting the link.
  if(e.target.closest('a[href]')) closeMenu();
 });
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{request++;previousFocus?.focus()});
})();
