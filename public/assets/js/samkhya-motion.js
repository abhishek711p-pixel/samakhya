(() => {
  const Motion = window.Motion;
  if (!Motion) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('#fresher-title + .source-grid > article')];
  const steps = [];
  const brands = [...document.querySelectorAll('.brand img')];
  let cleanups = [];
  const playing = new Set();
  const remember = animation => {
    if (animation) {
      playing.add(animation);
      animation.finished?.then(() => playing.delete(animation), () => playing.delete(animation));
    }
    return animation;
  };
  function setup() {
    cleanups.forEach(stop => stop());
    playing.forEach(animation => animation.stop());
    cleanups = []; playing.clear();
    if (preference.matches) return;
    const spring = {type:'spring', stiffness:420, damping:27};
    function reveal(elements) {
      elements.forEach((element, index) => {
        const stop = Motion.inView(element, () => {
          remember(Motion.animate(element, {opacity:[0,1], y:[18,0]}, {
            duration:.42, delay:Math.min(index, 5) * .055, ease:[.22,1,.36,1]
          }));
          const icon = element.querySelector('svg');
          if (icon) {
            const shapes = [...icon.querySelectorAll('path, circle, rect, line, polyline')];
            if (shapes.length) remember(Motion.animate(shapes, {pathLength:[0,1]}, {
              duration:.42, delay:Motion.stagger(.035, {startDelay:.09 + index*.055}), ease:'easeOut'
            }));
          }
        }, {amount:.22});
        cleanups.push(stop);
      });
    }
    reveal(cards);
    reveal(steps);
    const interactive = [...cards, ...steps];
    interactive.forEach(element => {
      const icon = element.querySelector('svg');
      const arrow = element.querySelector('a svg');
      const enter = () => {
        if (icon) remember(Motion.animate(icon, {rotate:[0,-7,0], scale:[1,1.13,1.05]}, {duration:.32, ease:'easeOut'}));
        if (arrow) remember(Motion.animate(arrow, {x:4}, spring));
      };
      const leave = () => {
        if (icon) remember(Motion.animate(icon, {rotate:0, scale:1}, spring));
        if (arrow) remember(Motion.animate(arrow, {x:0}, spring));
      };
      cleanups.push(Motion.hover(element, () => { enter(); return leave; }));
      element.addEventListener('focusin', enter);
      element.addEventListener('focusout', leave);
      cleanups.push(() => {element.removeEventListener('focusin', enter); element.removeEventListener('focusout', leave);});
    });
    brands.forEach(logo => {
      cleanups.push(Motion.hover(logo, () => {
        remember(Motion.animate(logo, {scale:1.035}, {type:'spring', stiffness:360, damping:26}));
        return () => remember(Motion.animate(logo, {scale:1}, {type:'spring', stiffness:360, damping:26}));
      }));
    });
  }
  setup();
  preference.addEventListener('change', setup);
})();
