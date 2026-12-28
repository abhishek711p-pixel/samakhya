// Defer the optional animation library until interaction or browser idle.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let started = false;
  function load() {
    if (started) return;
    started = true;
    removeEventListener('pointerdown', load);
    removeEventListener('focusin', load);
    const vendor = document.createElement('script');
    vendor.src = '/assets/js/motion-vendor.js';
    vendor.onload = () => {
      const effects = document.createElement('script');
      effects.src = '/assets/js/samkhya-motion.js';
      document.head.append(effects);
    };
    document.head.append(vendor);
  }
  addEventListener('pointerdown', load, {once:true, passive:true});
  addEventListener('focusin', load, {once:true});
  if ('requestIdleCallback' in window) requestIdleCallback(load, {timeout:4000});
  else setTimeout(load, 2000);
})();
