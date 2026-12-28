(() => {
  const base = '';
  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const programs = [
    ['engineering','Project Development Based Training with AI','React, .NET and SQL Server capstone from requirements to deployment.','12 weeks · 360 hours','₹25,000','project-development-ai'],
    ['engineering','Full-Stack Development','Build web applications across interfaces, APIs and databases.','10 modules · 3 projects','₹25,000','full-stack-development'],
    ['engineering','Testing Automation with AI','Practise browser and API testing with Selenium, Playwright and CI/CD.','Project-based training','₹25,000','testing-automation-ai'],
    ['engineering','Data Structures and Algorithms','Practise arrays, trees, graphs and dynamic programming.','Project-based training','₹25,000','data-structures-algorithms'],
    ['sap','SAP BTP Developer with CAPM for Freshers','Learn SAP cloud development with Node.js, Fiori and HANA Cloud.','24 weeks','₹60,000','sap-btp-capm-developer'],
    ['engineering','Space Technology & Satellite Systems','Explore mission design, telemetry and simulated space systems.','Project-based training','₹25,000','space-technology'],
    ['creative','Digital Marketing with AI','Plan measurable SEO, paid media and AI-assisted content campaigns.','Project-based training','₹25,000','digital-marketing-ai'],
    ['creative','Generative AI for Graphics and Videos','Create visual content with generative tools and responsible workflows.','Project-based training','₹25,000','generative-ai-graphics-video']
  ];
  const grid = document.querySelector('#program-grid');
  const more = document.querySelector('#show-all');
  let category = 'all', expanded = false;
  function renderPrograms() {
    const filtered = category === 'all' ? programs : programs.filter(p => p[0] === category);
    document.querySelector('.featured').hidden = category !== 'all' && category !== 'sap';
    const shown = category === 'all' && !expanded ? filtered.slice(0,3) : filtered;
    grid.innerHTML = shown.map(([cat,title,desc,meta,price,slug]) => `<article class="program-card">
      <span class="tag">${{engineering:'Engineering',sap:'SAP',creative:'Creative & marketing'}[cat]}</span>
      <h3>${title}</h3><p>${desc}</p><div class="meta">${meta}</div>
      <strong class="price">${price}</strong>
      <a class="text-link" href="${base}/programs/${slug}/">View program ${icon('arrow')}</a>
    </article>`).join('');
    more.hidden = category !== 'all' || expanded;
  }
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter; expanded = false;
    document.querySelectorAll('.filter').forEach(b => {
      const selected = b === button;
      b.classList.toggle('active', selected); b.setAttribute('aria-pressed', String(selected));
    });
    renderPrograms();
  }));
  more.addEventListener('click', () => { expanded = true; renderPrograms(); grid.querySelectorAll('a')[3]?.focus(); });
  renderPrograms();

  const tools = [
    ['ATS Resume Checker','file','Check your resume','Upload a PDF or DOCX to get an estimated ATS score and suggestions. A free account is required to view the score.','ats-resume-checker','Open ATS checker'],
    ['Resume Builder','file','Build your resume','Choose an ATS-friendly template and prepare a resume you can download.','free-resume-builder','Open resume builder'],
    ['Career Assessment','compass','Find your direction','Explore your starting point and identify skills to develop next.','career-assessment','Take assessment'],
    ['Job Listings','brief','Explore fresher roles','Browse entry-level openings and check the requirements before applying.','jobs','Browse jobs'],
    ['Practice Projects','code','Practise on projects','Explore working prototypes and use them to develop practical skills.','projects','Explore projects']
  ];
  const list = document.querySelector('#tool-list'), detail = document.querySelector('#tool-detail');
  function selectTool(index) {
    const [label, symbol, title, desc, path, cta] = tools[index];
    list.querySelectorAll('button').forEach((b,i) => {
      b.classList.toggle('active',i === index); b.setAttribute('aria-pressed',String(i === index));
    });
    detail.innerHTML = `<div><div class="eyebrow">Career tool / ${String(index+1).padStart(2,'0')}</div>
      <h3>${title}</h3><p>${desc}</p><a class="button" href="${base}/${path}/">${cta} ${icon('up')}</a></div>
      <div class="tool-visual" aria-hidden="true"><div class="preview-window"><div class="preview-chrome"><i></i><i></i><i></i></div><div class="preview-body">${icon(symbol)}<div class="preview-label">Tool preview</div><div class="visual-line"></div><div class="visual-line"></div><div class="visual-line"></div></div></div></div>`;
  }
  tools.forEach(([label,symbol],i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = icon(symbol) + label; b.addEventListener('click', () => selectTool(i)); list.append(b);
  });
  selectTool(0);

  const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('#navigation');
  function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); }
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) return closeMenu();
    nav.classList.add('open'); toggle.setAttribute('aria-expanded','true'); toggle.setAttribute('aria-label','Close navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); toggle.focus(); } });
  window.matchMedia('(min-width:701px)').addEventListener('change', e => { if(e.matches) closeMenu(); });
})();
