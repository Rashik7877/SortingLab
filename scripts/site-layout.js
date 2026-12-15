/**
 * SortingLab — Shared Header, Mobile Drawer & Footer HTML Fragments
 * Keeps navigation, theme anti-FOUC script, and trust/legal footer links consistent across every page.
 */

export function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const ANTI_FOUC_SCRIPT = `<script>
    (function () {
      try {
        var saved = localStorage.getItem('sortinglab_theme');
        document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    })();
  </script>`;

export const ADSENSE_SCRIPT = `<!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8449670486875205"
     crossorigin="anonymous"></script>`;

export function renderHeader(activeNav = '', ctaHref = '/algorithms/', ctaLabel = 'Explore Algorithms') {
  const activeStyle = ' style="color: var(--color-accent);"';
  return `<script defer src="/assets/js/brand-intro.js"></script>
  <header class="site-header">
    <div class="container nav-inner">
      <div class="brand-group">
        <a href="/" aria-label="SortingLab home">
          <img class="site-logo" src="/assets/images/sortinglab-logo.png" width="158" height="29" alt="SortingLab">
        </a>
      </div>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <ul class="nav-links">
          <li><a href="/" class="nav-link"${activeNav === 'home' ? activeStyle : ''}>Home</a></li>
          <li><a href="/algorithms/" class="nav-link"${activeNav === 'algorithms' ? activeStyle : ''}>Algorithms</a></li>
          <li><a href="/compare/" class="nav-link"${activeNav === 'compare' ? activeStyle : ''}>Compare</a></li>
          <li><a href="/experiment-lab/" class="nav-link"${activeNav === 'experiment' ? activeStyle : ''}>Experiment Lab</a></li>
          <li><a href="/learn/" class="nav-link"${activeNav === 'learn' ? activeStyle : ''}>Learn</a></li>
        </ul>
      </nav>

      <div class="nav-right-actions">
        <button type="button" id="btn-theme-toggle" class="btn-theme-toggle" aria-label="Switch to dark mode" aria-pressed="false" title="Switch to dark theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          <span class="theme-toggle-text">Dark</span>
        </button>
        <a href="https://github.com/Rashik7877/SortingLab" target="_blank" rel="noopener noreferrer" class="btn-github" title="View Source on GitHub">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          <span>GitHub</span>
        </a>
        <a href="${escapeHTML(ctaHref)}" class="btn-cta">${escapeHTML(ctaLabel)}</a>

        <button type="button" class="btn-mobile-menu" id="btn-mobile-menu" aria-label="Toggle Navigation Menu" aria-expanded="false">
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
        </button>
      </div>
    </div>

    <div class="mobile-nav-drawer" id="mobile-nav-drawer">
      <ul class="mobile-nav-links">
        <li><a href="/" class="mobile-nav-link">Home</a></li>
        <li><a href="/algorithms/" class="mobile-nav-link">Algorithms Directory</a></li>
        <li><a href="/compare/" class="mobile-nav-link">Compare Laboratory</a></li>
        <li><a href="/experiment-lab/" class="mobile-nav-link">Experiment Lab</a></li>
        <li><a href="/learn/" class="mobile-nav-link">Learn DSA</a></li>
        <li><a href="/about/" class="mobile-nav-link">About</a></li>
        <li><a href="/contact/" class="mobile-nav-link">Contact</a></li>
        <li><a href="https://github.com/Rashik7877/SortingLab" target="_blank" rel="noopener noreferrer" class="mobile-nav-link">GitHub Source ↗</a></li>
      </ul>
    </div>
  </header>`;
}

export function renderFooter() {
  return `<footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <a href="/" aria-label="SortingLab home"><img class="footer-logo" src="/assets/images/sortinglab-logo.png" width="125" height="23" alt="SortingLab"></a> — Interactive Computer Science &amp; Sorting Laboratory · <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a>
      </div>
      <div class="footer-links">
        <a href="/">Home</a>
        <a href="/algorithms/">Algorithms</a>
        <a href="/compare/">Compare</a>
        <a href="/experiment-lab/">Experiment Lab</a>
        <a href="/learn/">Learn</a>
        <a href="/about/">About</a>
        <a href="/contact/">Contact</a>
        <a href="/privacy-policy/">Privacy Policy</a>
        <a href="/terms/">Terms</a>
        <a href="/disclaimer/">Disclaimer</a>
      </div>
    </div>
  </footer>`;
}
