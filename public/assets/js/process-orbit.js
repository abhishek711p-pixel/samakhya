(() => {
  const heading = document.querySelector('#process');
  const original = heading?.nextElementSibling;
  const list = original?.querySelector('.journey-list');
  const Motion = window.Motion;
  if (!list || !Motion) return;
  const items = [...list.children].map(item => ({
    title: item.querySelector('h4').textContent.trim(),
    description: item.querySelector('p').textContent.trim(),
    icon: item.querySelector('svg').cloneNode(true)
  }));
  if (items.length !== 5) return;
  const labels = ['Assess','Learn','Build','Portfolio','Present'];
  const orbit = document.createElement('div');
  orbit.className = 'process-orbit';
  orbit.innerHTML = `
    <div class="orbit-visual" aria-label="Training process spiral">
      <svg class="orbit-lines" viewBox="0 0 400 360" aria-hidden="true">
        <defs>
          <linearGradient id="process-trail" x1="0" y1="1" x2="1" y2="0">
            <stop stop-color="#70c998"/><stop offset="1" stop-color="#008747"/>
          </linearGradient>
        </defs>
        <path class="spiral-shadow" fill="none" stroke="#cce7d3" stroke-width="13" stroke-linecap="round"/>
        <path class="spiral-track" fill="none" stroke="#a7d7b6" stroke-width="5" stroke-linecap="round"/>
        <path class="spiral-progress" fill="none" stroke="#007d41" stroke-width="6" stroke-linecap="round"/>
      </svg>
      
    </div>
    <div class="orbit-info">
      <div class="orbit-eyebrow">STEP BY STEP</div>
      <div class="orbit-copy" aria-live="off"><h4></h4><p></p></div>
      <div class="orbit-meter" aria-hidden="true"><span></span></div>
      <div class="orbit-controls">
        <button type="button" data-orbit-prev aria-label="Previous step">←</button>
        <button type="button" data-orbit-next aria-label="Next step">→</button>
      </div>
      <span class="orbit-status" role="status" aria-live="polite"></span>
    </div>`;
  const visual = orbit.querySelector('.orbit-visual');
  // An expanding spiral connects the five milestones from the centre outward.
  const point = t => {
    const angle = -Math.PI / 2 + t * Math.PI * 3.25;
    const radius = 35 + 117 * t;
    return {x:200 + radius * Math.cos(angle), y:180 + radius * Math.sin(angle)};
  };
  const points = Array.from({length:181}, (_,i) => point(i/180));
  const path = points.map((p,i) => (i ? 'L' : 'M') + p.x.toFixed(2) + ' ' + p.y.toFixed(2)).join(' ');
  orbit.querySelectorAll('.spiral-shadow,.spiral-track,.spiral-progress').forEach(el => el.setAttribute('d',path));
  const progress = orbit.querySelector('.spiral-progress');
  progress.setAttribute('pathLength','100');
  const nodes = items.map((item, i) => {
    const position = point(i / (items.length - 1));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'orbit-node';
    button.style.left = (position.x / 4) + '%';
    button.style.top = (position.y / 3.6) + '%';
    button.setAttribute('aria-label', 'Step ' + (i + 1) + ': ' + item.title);
    const icon = document.createElement('span');
    icon.className = 'orbit-node-icon';
    icon.append(item.icon);
    const label = document.createElement('span');
    label.className = 'orbit-node-label';
    label.textContent = labels[i];
    button.append(icon, label);
    visual.append(button);
    return button;
  });
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = orbit.querySelector('.orbit-copy');
  let active = 0, playing = !preference.matches, visible = false, timer = 0, rotor = null, copyAnimation = null;
  function clearTimer() { clearTimeout(timer); timer = 0; }
  function updatePlayback() {
    clearTimer();
    if (playing && visible && !preference.matches) {

      timer = setTimeout(() => select((active + 1) % items.length, false), 1800);
    }
  }
  function select(index, manual = true) {
    active = (index + items.length) % items.length;
    nodes.forEach((node, i) => {
      node.classList.toggle('is-active', i === active);
      node.setAttribute('aria-pressed', String(i === active));
    });
    orbit.querySelector('.orbit-eyebrow').textContent = 'STEP ' + String(active + 1).padStart(2,'0') + ' / 05';
    progress.style.strokeDasharray = '100';
    progress.style.strokeDashoffset = String(100 - active * 25);
    copy.querySelector('h4').textContent = items[active].title;
    copy.querySelector('p').textContent = items[active].description;
    orbit.querySelector('.orbit-meter span').style.transform = 'scaleX(' + ((active + 1) / items.length) + ')';
    if (copyAnimation) copyAnimation.stop();
    if (!preference.matches) {
      copyAnimation = Motion.animate(copy, {opacity:[.35,1], y:[7,0]}, {duration:.28, ease:'easeOut'});
    }
    if (manual) {
      orbit.querySelector('.orbit-status').textContent = 'Step ' + (active + 1) + ' of 5: ' + items[active].title;
    }
    updatePlayback();
  }
  nodes.forEach((node, i) => node.addEventListener('click', () => select(i)));
  orbit.querySelector('[data-orbit-prev]').addEventListener('click', () => select(active - 1));
  orbit.querySelector('[data-orbit-next]').addEventListener('click', () => select(active + 1));
  preference.addEventListener('change', () => {
    if (preference.matches) { playing = false; if (rotor) {rotor.stop(); rotor = null;} }
    updatePlayback();
  });
  original.replaceWith(orbit);
  select(0, false);
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    updatePlayback();
  }, {threshold:.25});
  observer.observe(orbit);
})();
