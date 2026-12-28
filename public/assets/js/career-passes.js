(() => {
  const explorer = document.querySelector('#tools .pass-experience');
  if (!explorer) return;
  const cards = [...explorer.querySelectorAll('.pass-card')];
  const controls = explorer.querySelector('.pass-controls');
  let active = 0;
  const dots = document.createElement('div');
  dots.className = 'pass-dots';
  dots.setAttribute('aria-label', 'Choose a tool');
  cards.forEach((card, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'pass-dot';
    dot.setAttribute('aria-label', 'Show tool ' + (i + 1));
    dot.addEventListener('click', () => select(i));
    dots.append(dot);
  });
  controls.append(dots);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Map();
  function select(index) {
    const previous = active;
    const next = (index + cards.length) % cards.length;
    const direction = ((next - previous + cards.length) % cards.length) <= cards.length / 2 ? 1 : -1;
    const moving = explorer.classList.contains('is-ready') && previous !== next && !reduced.matches;
    const before = cards.map(card => {
      const style = getComputedStyle(card);
      return {transform:style.transform, opacity:style.opacity, position:Number(card.dataset.position)};
    });
    animations.forEach(animation => animation.cancel());
    animations.clear();
    active = next;
    cards.forEach((card, i) => {
      const position = (i - active + cards.length + 2) % cards.length - 2;
      card.dataset.position = position;
      card.classList.remove('is-entering');
      card.querySelector('a').tabIndex = position === 0 ? 0 : -1;
      card.setAttribute('aria-hidden', position === 0 ? 'false' : 'true');
    });
    if (moving) {
      cards.forEach((card, i) => {
        const target = getComputedStyle(card);
        const transform = target.transform;
        const opacity = target.opacity;
        const wrapped = Math.abs(Number(card.dataset.position) - before[i].position) > 2;
        const frames = wrapped
          ? [{transform:transform + ' scale(.94)', opacity:0}, {transform, opacity}]
          : [{transform:before[i].transform, translate:'0 0', opacity:before[i].opacity},
             {translate:'0 ' + (-12 * direction * (Number(card.dataset.position) === 0 ? 1 : 0.5)) + 'px', offset:.48},
             {transform, translate:'0 0', opacity}];
        const animation = card.animate(frames, {
          duration:wrapped ? 380 : 680,
          easing:'cubic-bezier(.22,.75,.18,1)',
          fill:'none'
        });
        animations.set(card, animation);
        animation.onfinish = () => { if (animations.get(card) === animation) animations.delete(card); };
      });
    }
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
    explorer.querySelector('.pass-count').textContent = String(active + 1).padStart(2,'0') + ' / ' + String(cards.length).padStart(2,'0');
  }
  explorer.querySelector('[data-prev]').addEventListener('click', () => select(active - 1));
  explorer.querySelector('[data-next]').addEventListener('click', () => select(active + 1));
  cards.forEach((card, i) => card.addEventListener('click', event => {
    if (i !== active) { event.preventDefault(); select(i); }
  }));
  explorer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); select(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let lastWheel = 0, wheelDistance = 0, wheelTime = 0;
  explorer.querySelector('.pass-stage').addEventListener('wheel', event => {
    if (event.ctrlKey) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta || (delta < 0 && active === 0) || (delta > 0 && active === cards.length - 1)) return;
    event.preventDefault();
    const now = Date.now();
    if (now - wheelTime > 180 || Math.sign(wheelDistance) !== Math.sign(delta)) wheelDistance = 0;
    wheelTime = now;
    wheelDistance += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 300 : 1);
    if (Math.abs(wheelDistance) >= 45 && now - lastWheel >= 650) {
      lastWheel = now;
      select(active + Math.sign(wheelDistance));
      wheelDistance = 0;
    }
  }, {passive:false});
  let touchX = null;
  explorer.querySelector('.pass-stage').addEventListener('touchstart', event => { touchX = event.changedTouches[0].clientX; }, {passive:true});
  explorer.querySelector('.pass-stage').addEventListener('touchend', event => {
    if (touchX === null) return;
    const delta = event.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 45) select(active + (delta < 0 ? 1 : -1));
    touchX = null;
  }, {passive:true});
  select(0);
  explorer.classList.add('is-ready');
  controls.hidden = false;
})();
