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
import { SoundEngine } from './sound.js';
import {
  buildShareUrl,
  parseSharedConfig,
  copyTextToClipboard,
  triggerNativeShare,
  isMobileDevice,
  isWebShareSupported
} from './share.js';
import { exportExecutionToPdf } from './pdf-export.js';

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
    this.soundEngine = new SoundEngine();
    this.currentTracker = null;
    this.challengeEngine = null;
    this._codeModulePromise = null;
    this._initialJavaCode = '';
    this._userTriggeredStep = false;
    this._toastTimer = null;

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

    // 1. Check for shared visualization URL parameters before generating defaults
    const sharedConfig = typeof window !== 'undefined' && window.location
      ? parseSharedConfig(window.location.search, window.location.hash)
      : { hasSharedParams: false, valid: true };

    if (sharedConfig.order) {
      setSortOrder(sharedConfig.order);
    }

    const initialArray = (sharedConfig.hasSharedParams && Array.isArray(sharedConfig.array))
      ? sharedConfig.array
      : generateRandomArray6();
    setOriginalArray(initialArray);

    // 3. Render Page Header & Dropdown
    this.renderHeader();

    // 4. Initialize Input Configuration & Pattern Laboratory
    this.initInputControls();

    // 5. Initialize Visualizer (NatureView mode with random or shared bird)
    const visArea = document.getElementById('visualizer-workspace');
    const auxArea = document.getElementById('auxiliary-workspace');
    this.visualizer = new Visualizer(visArea, auxArea);
    if (sharedConfig.bird) {
      this.visualizer.setBirdSpecies(sharedConfig.bird);
    }
    this.updateBirdBadge();

    // 6. Bind Randomize Array & New Bird Button
    const newBirdBtn = document.getElementById('btn-new-bird');
    if (newBirdBtn) {
      newBirdBtn.addEventListener('click', () => {
        this.visualizer.selectNewRandomBird();
        this.updateBirdBadge();
        const fresh = generateRandomArray6();
        setOriginalArray(fresh);
        this.inputManager.updateUIFromState();
      });
    }

    // 7. Initialize Statistics Manager
    this.statsManager.init({
      comparisons: document.getElementById('stat-comparisons'),
      swaps: document.getElementById('stat-swaps'),
      writes: document.getElementById('stat-writes'),
      runtime: document.getElementById('stat-runtime')
    });

    // 8. Initialize Animation Engine (manual by default)
    this.animator = new AnimationEngine({
      onStepChange: (stepIndex, event, totalSteps) => {
        this.handleStepChange(stepIndex, event, totalSteps);
      },
      onPlayStateChange: playing => {
        document.getElementById('run-steps').textContent = playing ? 'Pause' : 'Play';
      },
      onComplete: () => {
        this.updateStatusBadge('SORTED');
      }
    });

    // 9. Bind Step Navigation Controls & Feature Controls (Sound, Share, PDF Export)
    this.bindStepControls();
    document.getElementById('run-steps').addEventListener('click', () => this.animator.togglePlay());
    document.getElementById('step-speed').addEventListener('change', e => this.animator.setSpeed(e.target.value));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.animator.pause();
    });
    this.bindSoundControl();
    this.bindShareControl();
    this.bindPdfExportControl();

    // 10. Section shortcuts use native fragment navigation.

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

    // 17. Prepare Initial Visualization Run (paused at Step 0 or shared step)
    this.prepareRun();

    if (sharedConfig.hasSharedParams) {
      if (!sharedConfig.valid && sharedConfig.error) {
        this.showActionStatus(sharedConfig.error, 'error');
      } else if (sharedConfig.array) {
        if (sharedConfig.step > 0 && this.animator.events.length > 1) {
          this.animator.jumpToStep(sharedConfig.step);
        }
        this.showActionStatus('Shared visualization configuration loaded.', 'success');
      }
    }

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
    const rawCopy = [...AppState.originalArray];
    const order = AppState.sortOrder;

    // Measure the instrumented sort, including snapshot creation
    const measuredMs = this.statsManager.measureRuntime(this.algo.id, rawCopy, order, 7);
    AppState.measuredRuntimeMs = measuredMs;

    // Generate structured operation history
    this.currentTracker = this.algo.sort([...rawCopy], order);
    const events = this.currentTracker.getEvents();

    // Load into animation engine (defaults to step 0)
    this._userTriggeredStep = false;
    this.animator.loadEvents(events);
    this.updateStatusBadge('READY');
  }

  handleStepChange(stepIndex, event, totalSteps) {
    if (!event) return;

    // 1. Render NatureView birds and auxiliary views
    this.visualizer.render(event, this.algo.id);

    // 2. Play subtle audio cue only for user-initiated step transitions
    if (this._userTriggeredStep) {
      this._userTriggeredStep = false;
      this.soundEngine.playForEvent(event);
    }

    // 3. Update real-time statistics counters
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
    } else if (event.type === 'write') {
      this.updateStatusBadge('WRITING');
    } else if (event.type === 'swap') {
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
        this.animator.pause();
        this._userTriggeredStep = true;
        this.animator.stepBackward();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.animator.pause();
        this._userTriggeredStep = true;
        this.animator.stepForward();
        this.ensureExplanationVisibleOnMobile();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this._userTriggeredStep = false;
        this.animator.reset();
      });
    }
  }

  showActionStatus(message, type = 'info') {
    const toast = document.getElementById('vis-status-toast');
    if (!toast) return;

    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }

    toast.textContent = message;
    toast.className = `vis-status-toast visible ${type}`;

    this._toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 4500);
  }

  bindSoundControl() {
    const btn = document.getElementById('btn-sound-toggle');
    if (!btn) return;

    const updateUI = () => {
      const enabled = this.soundEngine.isEnabled();
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('title', enabled ? 'Mute sorting sound effects' : 'Enable subtle sorting sound effects');
      const label = btn.querySelector('.sound-label');
      if (label) {
        label.textContent = enabled ? 'Sound: ON' : 'Sound: OFF';
      }
      const iconOff = btn.querySelector('.icon-sound-off');
      const iconOn = btn.querySelector('.icon-sound-on');
      if (iconOff) iconOff.style.display = enabled ? 'none' : 'inline';
      if (iconOn) iconOn.style.display = enabled ? 'inline' : 'none';
    };

    updateUI();

    btn.addEventListener('click', () => {
      const next = this.soundEngine.toggle();
      updateUI();
      this.showActionStatus(next ? 'Sound effects enabled.' : 'Sound effects muted.', 'info');
    });
  }

  bindShareControl() {
    const shareBtn = document.getElementById('btn-share-vis');
    const modal = document.getElementById('share-modal-backdrop');
    const closeBtn = document.getElementById('btn-close-share-modal');
    const urlInput = document.getElementById('share-url-input');
    const copyBtn = document.getElementById('btn-copy-share-link');
    const nativeBtn = document.getElementById('btn-native-share');
    const modalFeedback = document.getElementById('share-modal-feedback');

    if (!shareBtn) return;

    const getUrl = () => buildShareUrl({
      slug: this.currentSlug,
      algoId: this.currentAlgoId,
      array: [...AppState.originalArray],
      order: AppState.sortOrder,
      bird: this.visualizer ? this.visualizer.getBirdSpecies() : null,
      step: this.animator ? this.animator.currentIndex : 0
    });

    const setModalFeedback = (msg, type = 'success') => {
      if (!modalFeedback) return;
      modalFeedback.textContent = msg;
      modalFeedback.className = `share-modal-feedback ${type}`;
    };

    const openModal = (url) => {
      this.animator.pause();
      if (!modal || !urlInput) return;
      urlInput.value = url;
      setModalFeedback('');
      if (nativeBtn) {
        nativeBtn.style.display = isWebShareSupported() ? 'inline-flex' : 'none';
      }
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setTimeout(() => {
        urlInput.focus();
        urlInput.select();
      }, 20);
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    shareBtn.addEventListener('click', async () => {
      const url = getUrl();
      const shareTitle = `${this.algo.name} Visualization — SortingLab`;
      const shareText = `Explore ${this.algo.name} (${AppState.sortOrder === 'desc' ? 'descending' : 'ascending'}) on [${AppState.originalArray.join(', ')}]`;

      if (isMobileDevice() && isWebShareSupported()) {
        const res = await triggerNativeShare({ url, title: shareTitle, text: shareText });
        if (res.shared) {
          this.showActionStatus('Visualization link shared!', 'success');
          return;
        }
        if (res.cancelled) {
          return;
        }
      }

      openModal(url);
    });

    if (copyBtn && urlInput) {
      copyBtn.addEventListener('click', async () => {
        const res = await copyTextToClipboard(urlInput.value);
        if (res.success) {
          setModalFeedback('Share link copied to clipboard!', 'success');
          this.showActionStatus('Share link copied to clipboard!', 'success');
        } else {
          setModalFeedback('Clipboard access failed. Please select and copy the URL manually.', 'error');
          this.showActionStatus('Could not copy automatically — please copy the link from the box.', 'error');
        }
      });
    }

    if (nativeBtn && urlInput) {
      nativeBtn.addEventListener('click', async () => {
        const res = await triggerNativeShare({
          url: urlInput.value,
          title: `${this.algo.name} Visualization — SortingLab`,
          text: `Explore ${this.algo.name} on [${AppState.originalArray.join(', ')}]`
        });
        if (res.shared) {
          setModalFeedback('Shared via device sheet!', 'success');
          closeModal();
        } else if (!res.cancelled) {
          setModalFeedback('Native share unavailable; use Copy Link instead.', 'error');
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
          closeModal();
        }
      });
    }
  }

  bindPdfExportControl() {
    const pdfBtn = document.getElementById('btn-download-pdf');
    if (!pdfBtn) return;

    pdfBtn.addEventListener('click', async () => {
      if (!this.currentTracker) {
        this.showActionStatus('No sorting execution available to export.', 'error');
        return;
      }

      const labelEl = pdfBtn.querySelector('.pdf-btn-label');
      const originalLabel = labelEl ? labelEl.textContent : 'Download PDF';
      pdfBtn.disabled = true;
      if (labelEl) labelEl.textContent = 'Generating PDF...';

      try {
        const result = await exportExecutionToPdf({
          algorithmName: this.algo.name,
          algoId: this.algo.id,
          slug: this.currentSlug,
          complexity: this.complexity,
          tracker: this.currentTracker,
          sortOrder: AppState.sortOrder,
          measuredRuntimeMs: AppState.measuredRuntimeMs
        });
        this.showActionStatus(`PDF exported (${result.pages} page${result.pages > 1 ? 's' : ''}): ${result.filename}`, 'success');
      } catch (err) {
        console.error('PDF generation failed:', err);
        this.showActionStatus(err?.message || 'PDF export failed. Please try again.', 'error');
      } finally {
        pdfBtn.disabled = false;
        if (labelEl) labelEl.textContent = originalLabel;
      }
    });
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
      const { ChallengeEngine } = await import('./challenge.js');
      if (this.challengeEngine) return;
      const nav = getAlgorithmNav(this.currentSlug);
      const nextUrl = nav.next ? `/algorithms/${nav.next.slug}/` : '/algorithms/';

      this.challengeEngine = new ChallengeEngine(this.currentAlgoId, container, {
        algoName: this.algo.name,
        nextAlgoUrl: nextUrl
      });
      this.challengeEngine.init();
    };

    document.querySelector('a[href="#challenge-section"]')?.addEventListener('click', mount, { once: true });
    if (location.hash === '#challenge-section') {
      mount();
    } else if (typeof window.IntersectionObserver === 'function') {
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


  ensureExplanationVisibleOnMobile() {
    if (window.innerWidth < 1024) {
      const expEl = document.getElementById('explanation-section') || document.querySelector('.explanation-card');
      if (expEl) {
        const rect = expEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top > vh - 120) {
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
      // Don't trigger shortcuts if focus is inside an input field or modal
      if (e.ctrlKey || e.metaKey || e.altKey || document.getElementById('share-modal-backdrop')?.classList.contains('open')) return;
      const activeTag = document.activeElement?.tagName;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(activeTag)) {
        return;
      }

      if (e.code === 'ArrowRight' || e.code === 'KeyN') {
        e.preventDefault();
        this.animator.pause();
        this._userTriggeredStep = true;
        this.animator.stepForward();
        this.ensureExplanationVisibleOnMobile();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyP') {
        e.preventDefault();
        this.animator.pause();
        this._userTriggeredStep = true;
        this.animator.stepBackward();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        this._userTriggeredStep = false;
        this.animator.reset();
      }
    });
  }
}

// Auto-boot on DOM ready (handles both loading and already-interactive states)
function bootAlgorithmPage() {
  const controller = new AlgorithmPageController();
  controller.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAlgorithmPage);
  } else {
    bootAlgorithmPage();
  }
}
