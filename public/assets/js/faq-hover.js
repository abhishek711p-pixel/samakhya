(() => {
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');
  const openedByHover = new WeakSet();
  document.querySelectorAll('details > summary').forEach(summary => {
    if (summary.textContent.includes('?')) summary.parentElement.classList.add('faq-hover');
  });
  function faqFrom(target) {
    if (!(target instanceof Element)) return null;
    const details = target.closest('details');
    const summary = details?.querySelector(':scope > summary');
    return summary && summary.textContent.includes('?') ? details : null;
  }
  document.addEventListener('pointerover', event => {
    if (!canHover.matches || event.pointerType !== 'mouse') return;
    const faq = faqFrom(event.target);
    if (!faq || faq.contains(event.relatedTarget)) return;
    if (!faq.open) {
      faq.open = true;
      openedByHover.add(faq);
    }
  });
  document.addEventListener('pointerout', event => {
    if (!canHover.matches || event.pointerType !== 'mouse') return;
    const faq = faqFrom(event.target);
    if (!faq || faq.contains(event.relatedTarget)) return;
    if (openedByHover.has(faq)) {
      faq.open = false;
      openedByHover.delete(faq);
    }
  });
  document.addEventListener('click', event => {
    const faq = faqFrom(event.target);
    if (!faq || !canHover.matches || event.detail === 0) return;
    // Keep a hovered answer open while the pointer is inside it.
    if (event.target.closest('summary') && openedByHover.has(faq)) event.preventDefault();
  });
  document.addEventListener('keydown', event => {
    const faq = faqFrom(event.target);
    if (!faq) return;
    if (event.key === 'Escape' && faq.open) {
      faq.open = false;
      openedByHover.delete(faq);
      faq.querySelector(':scope > summary')?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      openedByHover.delete(faq);
    }
  });
})();
