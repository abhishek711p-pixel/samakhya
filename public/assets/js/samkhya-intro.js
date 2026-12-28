(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let intro;
  function play() {
    if (reduced.matches || intro) return;
    intro = document.createElement('div');
    intro.id = 'samkhya-intro-overlay';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = `
      <div class="si-atmosphere"></div>
      <div class="si-particles"></div>
      <div class="si-orbit" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="si-lockup">
        <div class="si-word">${[...'SAMKHYA'].map((letter, i) =>
          `<span style="--i:${i}">${letter}</span>`).join('')}</div>
        <div class="si-tagline">LEARN · BUILD · MAKE IDEAS WORK</div>
        <div class="si-sweep"><i></i></div>
      </div>`;
    const particles = intro.querySelector('.si-particles');
    for (let i = 0; i < 36; i++) {
      const star = document.createElement('i');
      const angle = i * 2.39996;
      const radius = 20 + (i * 37 % 45);
      star.style.setProperty('--x', Math.cos(angle) * radius + 'vw');
      star.style.setProperty('--y', Math.sin(angle) * radius + 'vh');
      star.style.setProperty('--angle', angle + 'rad');
      star.style.setProperty('--delay', (i % 7) * 35 + 'ms');
      particles.append(star);
    }
    document.body.append(intro);
    const current = intro;
    const finish = () => {
      current.remove();
      if (intro === current) intro = null;
    };
    current.addEventListener('animationend', event => {
      if (event.target === current) finish();
    });
    setTimeout(finish, 2000);
  }
  window.addEventListener('samkhya:replay', play);
  if (!location.hash) play();
})();
