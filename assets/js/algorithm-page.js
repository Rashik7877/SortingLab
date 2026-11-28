/**
 * SortingLab — Shared Reusable Algorithm Visualization Page Engine
 * Powers all 12 individual algorithm routes dynamically from route metadata.
 * Controls manual step-by-step stepping, Bird Mode vs Bar Mode, playback, and explanations.
 */

import { ALGORITHMS, getAlgorithm, getAllAlgorithms } from '../algorithms/index.js';
import { ALGO_SLUGS, ID_TO_SLUG, ALGORITHM_ORDER, getComplexity, getAlgorithmNav } from './complexity.js';
import { EDUCATIONAL_CONTENT } from './educational.js';
import { AppState, setOriginalArray, setSortOrder, subscribe } from './state.js';
import { InputManager } from './input.js';
import { Visualizer, BIRD_SPECIES } from './visualizer.js';
import { AnimationEngine } from './animation.js';
import { StatisticsManager } from './statistics.js';
import { generateExplanation } from './explanations.js';
import { initMobileNav } from './nav.js';

export class AlgorithmPageController {
  constructor() {
    this.currentSlug = this.detectSlugFromURL();
    this.currentAlgoId = ALGO_SLUGS[this.currentSlug] || 'bubble';
    this.algo = getAlgorithm(this.currentAlgoId);
    this.complexity = getComplexity(this.currentAlgoId);
    this.edu = EDUCATIONAL_CONTENT[this.currentAlgoId] || {};

    this.inputManager = new InputManager();
    this.visualizer = null;
    this.animator = null;
    this.statsManager = new StatisticsManager();
    this.currentTracker = null;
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

    // 1. Update Document Title & Meta
    document.title = `${this.algo.name} — Interactive Visualization & Complexity Guide | SortingLab`;

    // 2. Render Page Header & Dropdown
    this.renderHeader();

    // 3. Initialize Input Configuration & Pattern Laboratory
    this.initInputControls();

    // 4. Initialize Visualizer
    const visArea = document.getElementById('visualizer-workspace');
    const auxArea = document.getElementById('auxiliary-workspace');
    this.visualizer = new Visualizer(visArea, auxArea);

    // 5. Initialize Mode Switcher & Bird Species Selector
    this.bindModeControls();

    // 6. Initialize Statistics Manager
    this.statsManager.init({
      comparisons: document.getElementById('stat-comparisons'),
      swaps: document.getElementById('stat-swaps'),
      writes: document.getElementById('stat-writes'),
      runtime: document.getElementById('stat-runtime')
    });

    // 7. Initialize Animation Engine (defaults to paused manual mode)
    this.animator = new AnimationEngine({
      onStepChange: (stepIndex, event, totalSteps) => {
        this.handleStepChange(stepIndex, event, totalSteps);
      },
      onComplete: () => {
        this.updatePlayBtnIcon(false);
      },
      onPlayStateChange: (isPlaying) => {
        this.updatePlayBtnIcon(isPlaying);
      }
    });

    // 8. Bind Playback Toolbar Controls
    this.bindPlaybackControls();

    // 9. Render Complexity Metadata
    this.renderComplexitySection();

    // 10. Render Editorial Learning Section
    this.renderLearningSection();

    // 11. Render Previous & Next Navigation
    this.renderPrevNextNav();

    // 12. Subscribe to State Changes (array updates, order changes)
    subscribe((key) => {
      if (key === 'originalArray' || key === 'sortOrder') {
        this.prepareRun();
      }
    });

    // 13. Bind Keyboard Shortcuts
    this.bindKeyboardShortcuts();

    // 14. Prepare Initial Visualization Run (paused at Step 0)
    this.prepareRun();

    console.log(`${this.algo.name} page ready in manual mode.`);
  }

  renderHeader() {
    const titleEl = document.getElementById('page-algo-title');
    const descEl = document.getElementById('page-algo-desc');
    const badgeCategory = document.getElementById('badge-category');
    const badgeDifficulty = document.getElementById('badge-difficulty');
    const badgeStability = document.getElementById('badge-stability');
    const badgeInplace = document.getElementById('badge-inplace');
    const badgeTime = document.getElementById('badge-time');
    const compWorst = document.getElementById('comp-worst');
    const badgeSpace = document.getElementById('badge-space');

    if (titleEl) titleEl.textContent = this.algo.name;
    if (descEl) descEl.textContent = this.complexity.shortDesc;
    if (badgeCategory) badgeCategory.textContent = this.algo.category;
    if (badgeDifficulty) badgeDifficulty.textContent = this.complexity.difficulty;
    if (badgeStability) badgeStability.textContent = this.complexity.stable ? 'Stable' : 'Unstable';
    if (badgeInplace) badgeInplace.textContent = this.complexity.inPlace ? 'Yes' : 'No';
    if (badgeTime) badgeTime.textContent = `Avg: ${this.complexity.timeAverage}`;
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

  bindModeControls() {
    const modeBtns = document.querySelectorAll('.mode-btn');
    const birdSelector = document.getElementById('bird-species-selector');
    const birdChips = document.querySelectorAll('.bird-chip');

    const currentMode = this.visualizer.getMode();
    const currentBird = this.visualizer.getBirdSpecies();

    modeBtns.forEach(btn => {
      const mode = btn.getAttribute('data-mode');
      btn.classList.toggle('active', mode === currentMode);
    });

    if (birdSelector) {
      birdSelector.style.display = currentMode === 'bird' ? 'flex' : 'none';
    }

    birdChips.forEach(chip => {
      const bird = chip.getAttribute('data-bird');
      chip.classList.toggle('active', bird === currentBird);
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetMode = btn.getAttribute('data-mode');
        this.visualizer.setMode(targetMode);

        modeBtns.forEach(b => b.classList.toggle('active', b === btn));
        if (birdSelector) {
          birdSelector.style.display = targetMode === 'bird' ? 'flex' : 'none';
        }
      });
    });

    birdChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const targetBird = chip.getAttribute('data-bird');
        this.visualizer.setBirdSpecies(targetBird);

        birdChips.forEach(c => c.classList.toggle('active', c === chip));
      });
    });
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

    // Load into animation engine (defaults to step 0, paused)
    this.animator.loadEvents(events);

    // Update scrubber slider bounds
    const scrubber = document.getElementById('progress-scrubber');
    if (scrubber) {
      scrubber.min = 0;
      scrubber.max = Math.max(0, events.length - 1);
      scrubber.value = 0;
    }
  }

  handleStepChange(stepIndex, event, totalSteps) {
    if (!event) return;

    // 1. Render bars or birds and auxiliary views
    this.visualizer.render(event, this.algo.id);

    // 2. Update real-time statistics counters
    this.statsManager.updateFromEvent(event);

    // 3. Update Natural Language Explanation Panel
    this.updateExplanationPanel(event, totalSteps);

    // 4. Update scrubber slider and label
    const scrubber = document.getElementById('progress-scrubber');
    const stepLabel = document.getElementById('step-counter-label');
    if (scrubber) scrubber.value = stepIndex;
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

  bindPlaybackControls() {
    const playBtn = document.getElementById('btn-play-pause');
    const prevBtn = document.getElementById('btn-prev-step');
    const nextBtn = document.getElementById('btn-next-step');
    const resetBtn = document.getElementById('btn-reset-vis');
    const scrubber = document.getElementById('progress-scrubber');
    const speedSelect = document.getElementById('playback-speed-select');

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        this.animator.togglePlay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.animator.stepBackward();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.animator.stepForward();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.animator.reset();
      });
    }

    if (scrubber) {
      scrubber.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        this.animator.jumpToStep(val);
      });
    }

    if (speedSelect) {
      speedSelect.addEventListener('change', (e) => {
        const speed = parseFloat(e.target.value);
        this.animator.setSpeed(speed);
      });
    }
  }

  updatePlayBtnIcon(isPlaying) {
    const playBtn = document.getElementById('btn-play-pause');
    if (!playBtn) return;
    const icon = playBtn.querySelector('.btn-icon');
    const text = playBtn.querySelector('.btn-text');
    if (isPlaying) {
      if (icon) icon.innerHTML = '❚❚';
      if (text) text.textContent = 'Pause';
      playBtn.classList.add('playing');
    } else {
      if (icon) icon.innerHTML = '▶';
      if (text) text.textContent = 'Play';
      playBtn.classList.remove('playing');
    }
  }

  renderComplexitySection() {
    const c = this.complexity;
    const badgeCategory = document.getElementById('badge-category');
    const badgeDifficulty = document.getElementById('badge-difficulty');
    const badgeStability = document.getElementById('badge-stability');
    const badgeInplace = document.getElementById('badge-inplace');
    const badgeTime = document.getElementById('badge-time');
    const compWorst = document.getElementById('comp-worst');
    const badgeSpace = document.getElementById('badge-space');

    if (badgeCategory) badgeCategory.textContent = this.algo.category;
    if (badgeDifficulty) badgeDifficulty.textContent = c.difficulty;
    if (badgeStability) badgeStability.textContent = c.stable ? 'Stable' : 'Unstable';
    if (badgeInplace) badgeInplace.textContent = c.inPlace ? 'Yes' : 'No';
    if (badgeTime) badgeTime.textContent = `Avg: ${c.timeAverage}`;
    if (compWorst) compWorst.textContent = c.timeWorst;
    if (badgeSpace) badgeSpace.textContent = c.spaceComplexity;
  }

  renderLearningSection() {
    const edu = this.edu;
    const container = document.getElementById('learning-content-container');
    if (!container) return;

    container.innerHTML = `
      <!-- 1. Algorithm Overview & How It Works -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Algorithm Overview & How It Works</h2>
        <p class="editorial-prose">${edu.intro || ''}</p>
        <p class="editorial-prose">${edu.howItWorks || ''}</p>
      </section>

      <!-- 2. Step-by-Step Execution Walkthrough -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Step-by-Step Execution Walkthrough</h2>
        <ol class="editorial-list">
          ${(edu.stepByStep || []).map(step => `<li>${step}</li>`).join('')}
        </ol>
      </section>

      <!-- 3. Pseudocode Reference -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Pseudocode Reference</h2>
        <div class="editorial-code-box">
          <div class="editorial-code-header">
            <span>Algorithmic Pseudocode</span>
            <span class="editorial-code-badge">Formal Logic</span>
          </div>
          <pre class="editorial-code-pre"><code>${this.escapeHTML(edu.pseudocode || '')}</code></pre>
        </div>
      </section>

      <!-- 4. Verified Java Implementation -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">4</span> Verified Java Reference Implementation</h2>
        <div class="editorial-code-box">
          <div class="editorial-code-header">
            <span>Production Java Reference</span>
            <span class="editorial-code-badge">Java 17+</span>
          </div>
          <pre class="editorial-code-pre"><code class="language-java">${this.escapeHTML(edu.javaCode || '')}</code></pre>
        </div>
      </section>

      <!-- 5. Advantages & Disadvantages -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">5</span> Trade-offs & Engineering Considerations</h2>
        <div class="editorial-tradeoffs-grid">
          <div class="tradeoff-col tradeoff-pros">
            <h3 class="tradeoff-title">✓ Advantages</h3>
            <ul class="editorial-list">
              ${(edu.advantages || []).map(adv => `<li>${adv}</li>`).join('')}
            </ul>
          </div>
          <div class="tradeoff-col tradeoff-cons">
            <h3 class="tradeoff-title">✕ Disadvantages</h3>
            <ul class="editorial-list">
              ${(edu.disadvantages || []).map(dis => `<li>${dis}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 6. Real-World Applications & When To Use -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">6</span> When Should You Use ${this.algo.name}?</h2>
        <ul class="editorial-list">
          ${(edu.whenToUse || []).map(use => `<li>${use}</li>`).join('')}
        </ul>
      </section>

      <!-- 7. Common Pitfalls -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">7</span> Common Pitfalls & Edge Cases</h2>
        <ul class="editorial-list">
          ${(edu.commonMistakes || []).map(m => `<li>${m}</li>`).join('')}
        </ul>
      </section>

      <!-- 8. Technical Interview & Exam Questions -->
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">8</span> Technical Interview & Examination Questions</h2>
        <div class="editorial-faq-stack">
          ${(edu.interviewQuestions || []).map(faq => `
            <div class="editorial-faq-item">
              <div class="editorial-faq-q">Q: ${faq.q}</div>
              <div class="editorial-faq-a">A: ${faq.a}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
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

      if (e.code === 'Space') {
        e.preventDefault();
        this.animator.togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        this.animator.stepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        this.animator.stepBackward();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        this.animator.reset();
      }
    });
  }

  escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

// Auto-boot on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const controller = new AlgorithmPageController();
  controller.init();
});
