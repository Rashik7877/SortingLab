/**
 * SortingLab — Theme Controller
 * Default theme is strictly LIGHT for first-time visitors.
 * Persists user preference in localStorage under 'sortinglab_theme'.
 */

export const THEME_STORAGE_KEY = 'sortinglab_theme';
export const DEFAULT_THEME = 'light';

const THEME_META_COLORS = {
  light: '#f8fafc',
  dark: '#0e1017'
};

const SUN_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
const MOON_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

export function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function getTheme() {
  if (typeof document !== 'undefined' && document.documentElement) {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return getSavedTheme();
}

export function applyTheme(theme, persist = false) {
  const normalized = theme === 'dark' ? 'dark' : DEFAULT_THEME;

  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('data-theme', normalized);
    if (typeof document.querySelector === 'function') {
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', THEME_META_COLORS[normalized]);
      }
    }
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  updateThemeButtons(normalized);

  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
    window.dispatchEvent(new CustomEvent('sortinglab:themechange', { detail: { theme: normalized } }));
  }

  return normalized;
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  return applyTheme(next, true);
}

export function updateThemeButtons(theme) {
  if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
  const buttons = document.querySelectorAll('#btn-theme-toggle, [data-theme-toggle]');
  const isDark = theme === 'dark';

  buttons.forEach(btn => {
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.innerHTML = `${isDark ? SUN_ICON : MOON_ICON}<span class="theme-toggle-text">${isDark ? 'Light' : 'Dark'}</span>`;
  });
}

export function initThemeToggle() {
  if (typeof document === 'undefined') return;

  const initial = getSavedTheme();
  applyTheme(initial, false);

  let btn = typeof document.getElementById === 'function' ? document.getElementById('btn-theme-toggle') : null;
  if (!btn && typeof document.querySelector === 'function' && typeof document.createElement === 'function') {
    const actions = document.querySelector('.nav-right-actions');
    if (actions) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-theme-toggle';
      btn.className = 'btn-theme-toggle';
      const mobileMenuBtn = document.getElementById('btn-mobile-menu');
      if (mobileMenuBtn) {
        actions.insertBefore(btn, mobileMenuBtn);
      } else {
        actions.appendChild(btn);
      }
    }
  }

  updateThemeButtons(initial);

  if (typeof document.querySelectorAll === 'function') {
    document.querySelectorAll('#btn-theme-toggle, [data-theme-toggle]').forEach(el => {
      if (el.dataset && el.dataset.themeBound === '1') return;
      if (el.dataset) el.dataset.themeBound = '1';
      el.addEventListener('click', () => {
        toggleTheme();
      });
    });
  }
}
