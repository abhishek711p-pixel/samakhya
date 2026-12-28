(() => {
  const section = document.querySelector('#categories');
  const grid = section?.querySelector('.source-grid');
  if (!grid) return;
  const links = [...grid.querySelectorAll('.category-card')];
  if (!links.length) return;
  const palettes = [
    ['#bcebd2','#66bc95','#08764f'], ['#c5e2ef','#79b5d1','#225c79'],
    ['#f4df9e','#d4ac54','#805d22'], ['#d6d5f3','#9b96d1','#514c91'],
    ['#b7e5e1','#6db9b2','#246d66'], ['#f2cdb8','#d69779','#914f3a'],
    ['#d9e7b3','#a3bd6b','#56732f'], ['#f0d4a8','#d5a15c','#885820']
  ];
  const titles = links.map(a => a.querySelector('h3').textContent.trim());
  const descriptions = links.map(a => a.querySelector('p').textContent.trim());
  const drawings = [
    // Layered generative image planes
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round">
      <path d="m36 138 65-32 70 31-66 34z" fill="url(#shade)"/><path d="m36 126 65-32 70 31-66 34z" fill="#e8fff0"/>
      <path d="m36 108 65-32 70 31-66 34z" fill="url(#shade)"/><path d="m36 96 65-32 70 31-66 34z" fill="#d9ffe8"/>
      <path d="m36 78 65-32 70 31-66 34z" fill="url(#shade)"/><path d="m36 66 65-32 70 31-66 34z" fill="#eaffed"/>
      <path d="m75 67 26-15 29 14-26 15z" fill="${c}"/><path d="m100 56 3 8 9 3-9 3-3 8-3-8-9-3 9-3z" fill="#eaffed" stroke="none"/></g>`,
    // Browser and code
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round"><path d="m30 65 115-20 27 17v87L57 171l-27-17z" fill="url(#shade)"/><path d="m30 65 115-20v86L30 154z" fill="#effaff"/><path d="m30 65 115-20v19L30 85z" fill="${c}"/>
      <g fill="#effaff" stroke="none"><circle cx="40" cy="72" r="2.5"/><circle cx="49" cy="70" r="2.5"/><circle cx="58" cy="68" r="2.5"/></g>
      <path d="m67 98-13 13 13 9m38-30 13 9-13 13m-11-22-12 34" fill="none" stroke-width="5" stroke-linecap="round"/></g>`,
    // Connected data nodes
    c => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="m101 56-48 39 48 35 49-39-49-35zm0 0v74m-48-35 97-4m-49 39v28" fill="none"/>
      ${[[101,56],[53,95],[150,91],[101,130],[101,158]].map(([x,y])=>`<g><circle cx="${x+4}" cy="${y+5}" r="13" fill="url(#shade)"/><circle cx="${x}" cy="${y}" r="13" fill="#fff2ca"/><circle cx="${x}" cy="${y}" r="4" fill="${c}"/></g>`).join('')}</g>`,
    // Satellite with solar wings
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round"><path d="m22 92 37-24 26 13-37 26zM125 76l38-25 25 13-37 26z" fill="url(#shade)"/>
      <path d="m34 85 25 13m-12-21 25 13m65-22 25 13m-12-21 25 13" fill="none"/>
      <path d="m75 85 33-22 28 15v34l-33 23-28-16z" fill="url(#shade)"/><path d="m75 85 28 16 33-23-28-15z" fill="#f3efff"/>
      <path d="m103 101 0 34m-2-62-8-23m-12-6q12 14 27 3-10 21-27-3z" fill="#ece8ff"/></g>`,
    // Cloud infrastructure cubes
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round">${[[32,98],[91,98],[62,49]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="m0 13 28-14 28 14-28 16z" fill="#eafffa"/><path d="M0 13v28l28 16V29z" fill="url(#shade)"/><path d="m28 29 28-16v28L28 57z" fill="#8acbc4"/></g>`).join('')}</g>`,
    // Test checklist
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round"><path d="m54 49 86-13 15 10v104l-86 15-15-12z" fill="url(#shade)"/><path d="m54 49 86-13v104l-86 13z" fill="#fff0e5"/>
      ${[69,94,119].map(y=>`<path d="m65 ${y} 5 4 9-12m9 1 37-6" fill="none" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</g>`,
    // Portfolio folder with project cards
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linejoin="round"><path d="m42 76 35-9 14 8 63-15 16 10v72l-111 25-17-12z" fill="url(#shade)"/>
      <path d="m66 65 61-16 18 11v63l-61 16-18-10z" fill="#f5ffdc"/><path d="m42 96 112-25 16 10-112 26z" fill="#f1ffd5"/><path d="m42 96 16 11 112-26-11 63-110 25z" fill="url(#shade)"/>
      <path d="m75 120 46-10m-48 21 34-8" stroke-width="3" stroke-linecap="round"/></g>`,
    // Startup idea bulb
    c => `<g stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M72 79c0-24 17-39 39-39s38 16 38 39c0 19-13 28-23 39l-3 12H95l-4-13C82 106 72 97 72 79z" fill="url(#shade)"/>
      <path d="M94 128h31v13l-7 8h-17l-7-8z" fill="#fff0c9"/><path d="M96 135h27m-24 7h21m-14-16-7-31 12 8 12-8-8 31M55 73l-11-4m115 4 12-4M70 44l-8-9m79 9 8-10m-38-3V20" fill="none"/></g>`
  ];
  function artwork(i) {
    const [light, mid, dark] = palettes[i % palettes.length];
    return `<svg viewBox="0 0 210 195" aria-hidden="true" class="category-art">
      <defs><linearGradient id="cat-shade-${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
      <ellipse cx="105" cy="174" rx="69" ry="9" fill="${dark}" opacity=".13"/>
      ${drawings[i % drawings.length](dark).replaceAll('url(#shade)', 'url(#cat-shade-' + i + ')')}
    </svg>`;
  }
  const reel = document.createElement('div');
  reel.className = 'category-reel';
  reel.innerHTML = `<div class="category-track" aria-label="Explore program categories"></div>
    <div class="category-reel-controls"><button type="button" data-back aria-label="Previous category">←</button><span class="category-count"></span><button type="button" data-forward aria-label="Next category">→</button></div>
    <div class="category-detail"><div><span class="category-detail-label">SELECTED PATH</span><h3></h3><p></p></div><a class="category-detail-link">Explore program <span aria-hidden="true">→</span></a></div>`;
  const track = reel.querySelector('.category-track');
  const buttons = links.map((link, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-panel';
    const [light, mid, dark] = palettes[i % palettes.length];
    button.style.setProperty('--panel-light', light);
    button.style.setProperty('--panel-mid', mid);
    button.style.setProperty('--panel-dark', dark);
    button.setAttribute('aria-label', titles[i]);
    button.innerHTML = `<span class="category-panel-number">${String(i+1).padStart(2,'0')} / ${String(links.length).padStart(2,'0')}</span>${artwork(i)}<span class="category-panel-title"></span>`;
    button.querySelector('.category-panel-title').textContent = titles[i];
    track.append(button);
    return button;
  });
  let selected = 0;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = n => ((n % buttons.length) + buttons.length) % buttons.length;
  function navigate(index) {
    const normalized = wrap(index);
    const base = Math.round(target);
    const distance = wrap(normalized - wrap(base) + buttons.length / 2) - buttons.length / 2;
    drive(base + distance);
  }
  function show(index) {
    selected = wrap(index);
    buttons.forEach((button, i) => {
      button.dataset.active = String(i === selected);
      button.setAttribute('aria-pressed', String(i === selected));
    });
    reel.querySelector('.category-count').textContent = String(selected+1).padStart(2,'0') + ' / ' + String(buttons.length).padStart(2,'0');
    reel.querySelector('[data-back]').disabled = false;
    reel.querySelector('[data-forward]').disabled = false;
    const detail = reel.querySelector('.category-detail');
    detail.querySelector('h3').textContent = titles[selected];
    detail.querySelector('p').textContent = descriptions[selected];
    detail.querySelector('a').href = links[selected].getAttribute('href');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      detail.querySelector('div').animate([{opacity:0, transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'});
    }
  }
  // Render fractional positions so both scrolling and pointer movement glide.
  let visual = 0, target = 0, frame = 0, lastTime = 0;
  function paint(position) {
    buttons.forEach((button, i) => {
      let offset = wrap(i - position + buttons.length / 2) - buttons.length / 2;
      const distance = Math.abs(offset);
      button.style.setProperty('--slot', offset.toFixed(4));
      button.style.setProperty('--depth', Math.min(distance, 4).toFixed(4));
      button.style.setProperty('--turn', Math.max(-32, Math.min(32, -offset * 12)) + 'deg');
      button.style.zIndex = String(100 - Math.round(distance * 10));
      button.dataset.visible = distance < 3.55 ? 'true' : 'false';
      button.style.opacity = String(Math.min(1, Math.max(0, (3.55 - distance) / .55)));
      button.tabIndex = distance < 2.5 ? 0 : -1;
      button.setAttribute('aria-hidden', distance < 2.5 ? 'false' : 'true');
    });
    const index = wrap(Math.round(position));
    if (index !== selected) show(index);
  }
  function tick(time) {
    const dt = lastTime ? Math.min(40, time - lastTime) : 16;
    lastTime = time;
    visual += (target - visual) * (1 - Math.pow(.65, dt / 16));
    if (Math.abs(target - visual) < .002) {
      visual = target; paint(visual); frame = 0; lastTime = 0; return;
    }
    paint(visual);
    frame = requestAnimationFrame(tick);
  }
  function drive(position) {
    target = position;
    if (motion.matches) { visual = target; paint(visual); return; }
    if (!frame) frame = requestAnimationFrame(tick);
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    if (i !== selected) navigate(i);
  }));
  // Wheel movement loops while the pointer is over the gallery.
  // Scrolling outside the gallery continues to move the page.
  track.addEventListener('wheel', event => {
    if (event.ctrlKey) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
    const delta = (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * unit;
    if (!delta) return;
    event.preventDefault();
    drive(target + delta / 185);
  }, {passive:false});
  reel.querySelector('[data-back]').addEventListener('click', () => navigate(selected-1));
  reel.querySelector('[data-forward]').addEventListener('click', () => navigate(selected+1));
  reel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = wrap(selected + (event.key === 'ArrowRight' ? 1 : -1));
    navigate(next);
    if (track.contains(document.activeElement)) buttons[next].focus({preventScroll:true});
  });
  let startX = null;
  track.addEventListener('touchstart', e => {startX = e.changedTouches[0].clientX;}, {passive:true});
  track.addEventListener('touchend', e => {
    if (startX === null) return;
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 35) navigate(selected + (delta < 0 ? 1 : -1));
    startX = null;
  }, {passive:true});
  grid.replaceWith(reel);
  show(0);
  paint(0);
})();
