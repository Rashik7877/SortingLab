// Play on refresh or the first ordinary visit of a session.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (!isReload) {
    if (location.hash || location.search) return;
    try {
      if (sessionStorage.getItem('sortinglab-intro')) return;
    } catch { return; }
  }
  try {
    sessionStorage.setItem('sortinglab-intro', '1');
  } catch { /* Refresh still works when storage is unavailable. */ }

  const intro = document.createElement('div');
  intro.className = 'brand-intro';
  intro.setAttribute('aria-hidden', 'true');
  intro.innerHTML = '<img src="/assets/images/sortinglab-motion.svg" alt=""><img src="/assets/images/sortinglab-type.png" alt="">';
  const controller = new AbortController();
  function dismiss() {
    intro.remove();
    controller.abort();
  }
  for (const event of ['pointerdown', 'keydown', 'wheel', 'pagehide']) {
    window.addEventListener(event, dismiss, { signal: controller.signal, passive: true });
  }
  document.querySelector('.brand-group a')?.append(intro);
  setTimeout(dismiss, 1300);
})();
