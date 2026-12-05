/**
 * SortingLab — Global Responsive Navigation, Theme & Mobile Drawer Controller
 */

import { initThemeToggle } from './theme.js';

export function initMobileNav() {
  initThemeToggle();

  const menuBtn = document.getElementById('btn-mobile-menu');
  const drawer = document.getElementById('mobile-nav-drawer');

  if (!menuBtn || !drawer) return;
  if (menuBtn.dataset.navBound === '1') return;
  menuBtn.dataset.navBound = '1';

  function toggleMenu(show) {
    const isExpanded = show !== undefined ? show : menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    menuBtn.classList.toggle('active', isExpanded);
    drawer.classList.toggle('open', isExpanded);
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when clicking any link inside drawer
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !menuBtn.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Close on Esc key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMenu(false);
    }
  });
}

// Auto-run if DOM is ready, or wait for DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMobileNav);
} else {
  initMobileNav();
}
