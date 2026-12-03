/**
 * SortingLab — Shared Reusable Algorithm Visualization Page Engine
 * Powers all 12 individual algorithm routes dynamically from route metadata.
 * Controls manual step-by-step navigation (Next/Prev Step), NatureView visualization,
 * 5-language reference implementations, complexity sidebar, and interactive assessment.
 */

import { ALGORITHMS, getAlgorithm, getAllAlgorithms } from '../algorithms/index.js';
import { ALGO_SLUGS, ID_TO_SLUG, ALGORITHM_ORDER, getComplexity, getAlgorithmNav } from './complexity.js';
import { AppState, setOriginalArray, setSortOrder, subscribe, generateRandomArray6 } from './state.js';
import { InputManager } from './input.js';
import { Visualizer, NATURE_BIRDS } from './visualizer.js';
import { AnimationEngine } from './animation.js';
import { StatisticsManager } from './statistics.js';
import { generateExplanation } from './explanations.js';
import { initMobileNav } from './nav.js';
import { highlightCode } from './syntax-highlighter.js';

export class AlgorithmPageController {
  constructor() {
    this.currentSlug = this.detectSlugFromURL();
    this.currentAlgoId = ALGO_SLUGS[this.currentSlug] || 'bubble';
    this.algo = getAlgorithm(this.currentAlgoId);
    this.complexity = getComplexity(this.currentAlgoId);

    this.inputManager = new InputManager();
    this.visualizer = null;
    this.animator = null;
    this.statsManager = new StatisticsManager();
    this.currentTracker = null;
    this.challengeEngine = null;
    this._codeModulePromise = null;
    this._initialJavaCode = '';

    // Active reference implementation language tab (defaults to Java)
    this.selectedLanguage = 'java';
  }

  detectSlugFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('algo')) {
      const q = params.get('algo').toLowerCase();
      if (ALGO_SLUGS[q]) return q;
      if (ID_TO_SLUG[q]) return ID_TO_SLUG[q];
    }

    const path = window.location.pathname.toLowerCase();
    for (const slug of ALGORITHM_ORDER) {
      if (path.includes(slug)) {
        return slug;
      }
    }

    return 'bubble-sort';
  }

  init() {
    console.log(`Initializing Algorithm Page for [${this.algo.name}] (${this.currentSlug})...`);
    initMobileNav();

    // 1. Generate 6 initial random values on page open
    const initialArray = generateRandomArray6();
    setOriginalArray(initialArray);

    // 3. Render Page Header & Dropdown
    this.renderHeader();

    // 4. Initialize Input Configuration & Pattern Laboratory
    this.initInputControls();

    // 5. Initialize Visualizer (NatureView mode with random bird)
    const visArea = document.getElementById('visualizer-workspace');
    const auxArea = document.getElementById('auxiliary-workspace');
    this.visualizer = new Visualizer(visArea, auxArea);
    this.updateBirdBadge();

    // 6. Bind Randomize Array & New Bird Button
    const newBirdBtn = document.getElementById('btn-new-bird');
    if (newBirdBtn) {
      newBirdBtn.addEventListener('click', () => {
        this.visualizer.selectNewRandomBird();
        this.updateBirdBadge();
        const fresh = generateRandomArray6();
        setOriginalArray(fresh);
      });
    }

    // 7. Initialize Statistics Manager
    this.statsManager.init({
      comparisons: document.getElementById('stat-comparisons'),
      swaps: document.getElementById('stat-swaps'),
      writes: document.getElementById('stat-writes'),
      runtime: document.getElementById('stat-runtime')
    });

    // 8. Initialize Animation Engine (pure manual step controller)
    this.animator = new AnimationEngine({
      onStepChange: (stepIndex, event, totalSteps) => {
        this.handleStepChange(stepIndex, event, totalSteps);
      },
      onComplete: () => {
        this.updateStatusBadge('SORTED');
      }
    });

    // 9. Bind Step Navigation Controls (Next Step, Previous Step, Restart)
    this.bindStepControls();

    // 10. Bind Section Quick Jump Shortcuts
    this.bindQuickJumpShortcuts();

    // 11. Render Complexity Metadata & Sidebar
    this.renderComplexitySection();

    // 12. Bind Verified Reference Implementations (5 Languages)
    this.bindCodeImplementationTabs();

    // 13. Initialize Interactive Challenge Mode
    this.initChallengeSection();

    // 14. Render Previous & Next Navigation
    this.renderPrevNextNav();

    // 15. Subscribe to State Changes (array updates, order changes)
    subscribe((key) => {
      if (key === 'originalArray' || key === 'sortOrder') {
        this.prepareRun();
      }
    });

    // 16. Bind Keyboard Shortcuts (Left/Right arrow, R to restart)
    this.bindKeyboardShortcuts();

    // 17. Prepare Initial Visualization Run (paused at Step 0, NatureView immediately visible)
    this.prepareRun();

    console.log(`${this.algo.name} page ready in manual NatureView mode.`);
  }

  updateBirdBadge() {
    const badge = document.getElementById('natureview-species-badge');
    if (badge && this.visualizer) {
      const bird = this.visualizer.getBirdInfo();
      badge.textContent = `${bird.emoji} ${bird.name} (Uniform Array)`;
    }
  }

  renderHeader() {
    const titleEl = document.getElementById('page-algo-title');
    const descEl = document.getElementById('page-algo-desc');
    const badgeCategory = document.getElementById('badge-category');
    const badgeDifficulty = document.getElementById('badge-difficulty');
    const badgeStability = document.getElementById('badge-stability');
    const badgeInplace = document.getElementById('badge-inplace');
    const badgeTimeBest = document.getElementById('badge-time-best');
    const badgeTime = document.getElementById('badge-time');
    const compWorst = document.getElementById('comp-worst');
    const badgeSpace = document.getElementById('badge-space');

    if (titleEl) titleEl.textContent = this.algo.name;
    if (descEl) descEl.textContent = this.complexity.shortDesc;
    if (badgeCategory) badgeCategory.textContent = this.algo.category;
    if (badgeDifficulty) badgeDifficulty.textContent = this.complexity.difficulty;
    if (badgeStability) badgeStability.textContent = this.complexity.stable ? '✓ Stable' : '✕ Unstable';
    if (badgeInplace) badgeInplace.textContent = this.complexity.inPlace ? 'In-Place' : 'Out-of-Place';
    if (badgeTimeBest) badgeTimeBest.textContent = this.complexity.timeBest;
    if (badgeTime) badgeTime.textContent = this.complexity.timeAverage;
    if (compWorst) compWorst.textContent = this.complexity.timeWorst;
    if (badgeSpace) badgeSpace.textContent = this.complexity.spaceComplexity;

    // Populate Algorithm Selector Dropdown
    const selectEl = document.getElementById('header-algo-select');
    if (selectEl) {
      const all = getAllAlgorithms();
      selectEl.innerHTML = all.map(a => {
        const slug = ID_TO_SLUG[a.id];
        const isCurrent = slug === this.currentSlug;
        return `<option value="${slug}" ${isCurrent ? 'selected' : ''}>${a.name}</option>`;
      }).join('');

      selectEl.addEventListener('change', (e) => {
        const targetSlug = e.target.value;
        if (targetSlug !== this.currentSlug) {
          window.location.href = `/algorithms/${targetSlug}/`;
        }
      });
    }
  }

  initInputControls() {
    const elements = {
      customInput: document.getElementById('custom-array-input'),
      validationMsg: document.getElementById('input-validation-msg'),
      sizeSlider: document.getElementById('array-size-slider'),
      sizeDisplay: document.getElementById('array-size-val'),
      orderToggle: document.getElementById('sort-order-toggle'),
      generateRandomBtn: document.getElementById('btn-random-array'),
      resetSampleBtn: document.getElementById('btn-reset-sample'),
      applyCustomBtn: document.getElementById('btn-apply-custom'),
      patternButtons: document.querySelectorAll('[data-pattern]'),
      patternSelect: document.getElementById('input-pattern-select')
    };

    this.inputManager.init(elements);
  }

  prepareRun() {
    this.animator.stop();

    const rawCopy = [...AppState.originalArray];
    const order = AppState.sortOrder;

    // Measure independent pure execution runtime
    const measuredMs = this.statsManager.measureRuntime(this.algo.id, rawCopy, order, 7);
    AppState.measuredRuntimeMs = measuredMs;

    // Generate structured operation history
    this.currentTracker = this.algo.sort([...rawCopy], order);
    const events = this.currentTracker.getEvents();

    // Load into animation engine (defaults to step 0)
    this.animator.loadEvents(events);
    this.updateStatusBadge('READY');
  }

  handleStepChange(stepIndex, event, totalSteps) {
    if (!event) return;

    // 1. Render NatureView birds and auxiliary views
    this.visualizer.render(event, this.algo.id);

    // 2. Update real-time statistics counters
    this.statsManager.updateFromEvent(event);

    // 3. Update Natural Language Explanation Panel
    this.updateExplanationPanel(event, totalSteps);

    // 4. Update step progress counter label
    const stepLabel = document.getElementById('step-counter-label');
    if (stepLabel) {
      stepLabel.textContent = `Step ${stepIndex} of ${Math.max(0, totalSteps - 1)}`;
    }

    // 5. Update Previous and Next buttons disabled states
    const prevBtn = document.getElementById('btn-prev-step');
    const nextBtn = document.getElementById('btn-next-step');
    const isFirst = stepIndex <= 0;
    const isLast = stepIndex >= totalSteps - 1;

    if (prevBtn) {
      prevBtn.disabled = isFirst;
      prevBtn.classList.toggle('disabled', isFirst);
    }
    if (nextBtn) {
      nextBtn.disabled = isLast;
      nextBtn.classList.toggle('disabled', isLast);
    }

    // 6. Update Live Status Pill
    if (isLast) {
      this.updateStatusBadge('SORTED');
    } else if (event.type === 'compare') {
      this.updateStatusBadge('COMPARING');
    } else if (event.type === 'swap' || event.type === 'write') {
      this.updateStatusBadge('SWAPPING');
    } else if (event.type === 'partition' || event.type === 'pivot') {
      this.updateStatusBadge('PARTITIONING');
    } else {
      this.updateStatusBadge('ACTIVE');
    }
  }

  updateStatusBadge(status) {
    const pill = document.getElementById('status-live-pill');
    if (!pill) return;
    pill.textContent = status;
    pill.className = `status-live-pill status-${status.toLowerCase()}`;
  }

  updateExplanationPanel(event, totalSteps) {
    const exp = generateExplanation(event, this.algo.id, AppState.sortOrder, totalSteps);

    const badgeEl = document.getElementById('exp-badge');
    const titleEl = document.getElementById('exp-title');
    const stepEl = document.getElementById('exp-step');
    const descEl = document.getElementById('exp-desc');
    const reasonEl = document.getElementById('exp-reason');
    const meaningEl = document.getElementById('exp-meaning');
    const nextEl = document.getElementById('exp-next');

    if (badgeEl) badgeEl.textContent = exp.badge;
    if (titleEl) titleEl.textContent = exp.title;
    if (stepEl) stepEl.textContent = exp.stepText;
    if (descEl) descEl.textContent = exp.description;
    if (reasonEl) reasonEl.textContent = exp.reason;
    if (meaningEl) meaningEl.textContent = exp.meaning;
    if (nextEl) nextEl.textContent = exp.nextStep;
  }

  bindStepControls() {
    const prevBtn = document.getElementById('btn-prev-step');
    const nextBtn = document.getElementById('btn-next-step');
    const resetBtn = document.getElementById('btn-reset-vis');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.animator.stepBackward();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.animator.stepForward();
        this.ensureExplanationVisibleOnMobile();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.animator.reset();
      });
    }
  }

  loadCodeModule() {
    if (!this._codeModulePromise) {
      this._codeModulePromise = import('./code-implementations.js');
    }
    return this._codeModulePromise;
  }

  bindCodeImplementationTabs() {
    const tabs = document.querySelectorAll('.lang-tab');
    const codePre = document.getElementById('code-display');
    const labelEl = document.getElementById('impl-lang-label');
    const badgeEl = document.getElementById('impl-lang-badge');
    const copyBtn = document.getElementById('btn-copy-code');

    if (codePre && !this._initialJavaCode) {
      this._initialJavaCode = codePre.textContent || '';
    }

    const updateDisplay = async (lang) => {
      this.selectedLanguage = lang;
      tabs.forEach(t => {
        const isSelected = t.getAttribute('data-lang') === lang;
        t.classList.toggle('active', isSelected);
        t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      });

      if (lang === 'java' && this._initialJavaCode && !this._codeModulePromise) {
        if (labelEl) labelEl.textContent = 'Java Reference Implementation';
        if (badgeEl) badgeEl.textContent = 'Java 17+';
        return;
      }

      const { CODE_IMPLEMENTATIONS, LANG_META } = await this.loadCodeModule();
      const meta = LANG_META[lang] || LANG_META.java;
      const impls = CODE_IMPLEMENTATIONS[this.currentAlgoId] || {};
      const rawCode = impls[lang] || '// Reference implementation not found.';

      if (labelEl) labelEl.textContent = `${meta.name} Reference Implementation`;
      if (badgeEl) badgeEl.textContent = meta.badge;
      if (codePre) {
        codePre.className = `language-${lang}`;
        codePre.innerHTML = highlightCode(rawCode, lang);
      }
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const lang = tab.getAttribute('data-lang');
        updateDisplay(lang);
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        let rawCode = '';
        if (this.selectedLanguage === 'java' && this._initialJavaCode && !this._codeModulePromise) {
          rawCode = this._initialJavaCode;
        } else {
          const { CODE_IMPLEMENTATIONS } = await this.loadCodeModule();
          const impls = CODE_IMPLEMENTATIONS[this.currentAlgoId] || {};
          rawCode = impls[this.selectedLanguage] || '';
        }
        try {
          await navigator.clipboard.writeText(rawCode);
          const copyLabel = copyBtn.querySelector('.copy-label') || copyBtn;
          const origText = copyLabel.textContent;
          copyLabel.textContent = '✓ Copied!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyLabel.textContent = origText;
            copyBtn.classList.remove('copied');
          }, 2000);
        } catch (e) {
          console.error('Failed to copy code to clipboard', e);
        }
      });
    }

    // Java is already pre-rendered and pre-highlighted in initial HTML; prefetch other languages on idle
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => this.loadCodeModule(), { timeout: 2500 });
    }
  }

  renderComplexitySection() {
    const c = this.complexity;
    const badgeCategory = document.getElementById('badge-category');
    const badgeDifficulty = document.getElementById('badge-difficulty');
    const badgeStability = document.getElementById('badge-stability');
    const badgeInplace = document.getElementById('badge-inplace');
    const badgeTimeBest = document.getElementById('badge-time-best');
    const badgeTime = document.getElementById('badge-time');
    const compWorst = document.getElementById('comp-worst');
    const badgeSpace = document.getElementById('badge-space');

    if (badgeCategory) badgeCategory.textContent = this.algo.category;
    if (badgeDifficulty) badgeDifficulty.textContent = c.difficulty;
    if (badgeStability) badgeStability.textContent = c.stable ? '✓ Stable' : '✕ Unstable';
    if (badgeInplace) badgeInplace.textContent = c.inPlace ? 'In-Place' : 'Out-of-Place';
    if (badgeTimeBest) badgeTimeBest.textContent = c.timeBest;
    if (badgeTime) badgeTime.textContent = c.timeAverage;
    if (compWorst) compWorst.textContent = c.timeWorst;
    if (badgeSpace) badgeSpace.textContent = c.spaceComplexity;
  }

  initChallengeSection() {
    const container = document.getElementById('challenge-container');
    if (!container) return;

    const mount = async () => {
      if (this.challengeEngine) return;
      const { ChallengeEngine } = await import('./challenge.js');
      const nav = getAlgorithmNav(this.currentSlug);
      const nextUrl = nav.next ? `/algorithms/${nav.next.slug}/` : '/algorithms/';

      this.challengeEngine = new ChallengeEngine(this.currentAlgoId, container, {
        algoName: this.algo.name,
        nextAlgoUrl: nextUrl
      });
      this.challengeEngine.init();
    };

    if (typeof window.IntersectionObserver === 'function') {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      }, { rootMargin: '300px 0px' });
      observer.observe(container);
    } else {
      mount();
    }
  }

  bindQuickJumpShortcuts() {
    const jumpLinks = document.querySelectorAll('.algo-jump-bar .jump-link');
    jumpLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  ensureExplanationVisibleOnMobile() {
    if (window.innerWidth < 1024) {
      const expEl = document.getElementById('explanation-section') || document.querySelector('.explanation-card');
      if (expEl) {
        const rect = expEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top > vh - 60) {
          expEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }
  }

  renderPrevNextNav() {
    const nav = getAlgorithmNav(this.currentSlug);
    const container = document.getElementById('algorithm-prev-next-nav');
    if (!container) return;

    const prevCard = nav.prev
      ? `<a href="/algorithms/${nav.prev.slug}/" class="nav-prev-card" id="prev-algo-link">
          <span class="nav-dir-label">← Previous Algorithm</span>
          <span class="nav-algo-title">${nav.prev.name}</span>
        </a>`
      : `<div class="nav-prev-card nav-card-disabled" id="prev-algo-link" aria-disabled="true">
          <span class="nav-dir-label">First Algorithm</span>
          <span class="nav-algo-title">No Previous Algorithm</span>
        </div>`;

    const nextCard = nav.next
      ? `<a href="/algorithms/${nav.next.slug}/" class="nav-next-card" id="next-algo-link">
          <span class="nav-dir-label">Next Algorithm →</span>
          <span class="nav-algo-title">${nav.next.name}</span>
        </a>`
      : `<div class="nav-next-card nav-card-disabled" id="next-algo-link" aria-disabled="true">
          <span class="nav-dir-label">Last Algorithm</span>
          <span class="nav-algo-title">No Next Algorithm</span>
        </div>`;

    container.innerHTML = `
      ${prevCard}

      <a href="/algorithms/" class="nav-dir-all">
        <span class="nav-dir-icon">☰</span>
        <span>All Algorithms Directory</span>
      </a>

      ${nextCard}
    `;
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Don't trigger shortcuts if focus is inside an input field
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        return;
      }

      if (e.code === 'ArrowRight' || e.code === 'KeyN') {
        e.preventDefault();
        this.animator.stepForward();
        this.ensureExplanationVisibleOnMobile();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyP') {
        e.preventDefault();
        this.animator.stepBackward();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        this.animator.reset();
      }
    });
  }
}

// Auto-boot on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const controller = new AlgorithmPageController();
  controller.init();
});
