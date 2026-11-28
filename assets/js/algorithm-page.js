/**
 * SortingLab — Shared Reusable Algorithm Visualization Page Engine
 * Powers all 12 individual algorithm routes dynamically from route metadata.
 */

import { ALGORITHMS, getAlgorithm, getAllAlgorithms } from '../algorithms/index.js';
import { ALGO_SLUGS, ID_TO_SLUG, ALGORITHM_ORDER, getComplexity, getAlgorithmNav } from './complexity.js';
import { EDUCATIONAL_CONTENT } from './educational.js';
import { AppState, setOriginalArray, setSortOrder, subscribe } from './state.js';
import { InputManager } from './input.js';
import { Visualizer } from './visualizer.js';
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

    // Default to bubble-sort
    return 'bubble-sort';
  }

  init() {
    console.log(`Initializing Algorithm Page for [${this.algo.name}] (${this.currentSlug})...`);
    initMobileNav();

    // 1. Update Document Title & Meta
    document.title = `${this.algo.name} — Interactive Visualization & Guide | SortingLab`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = `Master ${this.algo.name} with step-by-step interactive animations, exact operation counters, complexity analysis, and verified Java implementation on SortingLab.`;
    }

    // 2. Render Page Header & Dropdown
    this.renderHeader();

    // 3. Initialize Input Configuration & Pattern Laboratory
    this.initInputControls();

    // 4. Initialize Visualizer
    const visArea = document.getElementById('visualizer-workspace');
    const auxArea = document.getElementById('auxiliary-workspace');
    this.visualizer = new Visualizer(visArea, auxArea);

    // 5. Initialize Statistics Manager
    this.statsManager.init({
      comparisons: document.getElementById('stat-comparisons'),
      swaps: document.getElementById('stat-swaps'),
      writes: document.getElementById('stat-writes'),
      runtime: document.getElementById('stat-runtime')
    });

    // 6. Initialize Animation Engine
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

    // 7. Bind Playback Toolbar Controls
    this.bindPlaybackControls();

    // 8. Render Complexity Breakdown
    this.renderComplexitySection();

    // 9. Render Comprehensive Learning Section
    this.renderLearningSection();

    // 10. Render Previous & Next Navigation
    this.renderPrevNextNav();

    // 11. Subscribe to State Changes (array updates, order changes)
    subscribe((key) => {
      if (key === 'originalArray' || key === 'sortOrder') {
        this.prepareRun();
      }
    });

    // 12. Bind Keyboard Shortcuts
    this.bindKeyboardShortcuts();

    // 13. Prepare Initial Visualization Run
    this.prepareRun();

    console.log(`${this.algo.name} page ready.`);
  }

  renderHeader() {
    const titleEl = document.getElementById('page-algo-title');
    const descEl = document.getElementById('page-algo-desc');
    const badgeCategory = document.getElementById('badge-category');
    const badgeDifficulty = document.getElementById('badge-difficulty');
    const badgeStability = document.getElementById('badge-stability');
    const badgeInplace = document.getElementById('badge-inplace');
    const badgeTime = document.getElementById('badge-time');
    const badgeSpace = document.getElementById('badge-space');

    if (titleEl) titleEl.textContent = this.algo.name;
    if (descEl) descEl.textContent = this.complexity.shortDesc;
    if (badgeCategory) badgeCategory.textContent = this.algo.category;
    if (badgeDifficulty) {
      badgeDifficulty.textContent = this.complexity.difficulty;
      badgeDifficulty.className = `badge difficulty-${this.complexity.difficulty.toLowerCase()}`;
    }
    if (badgeStability) {
      badgeStability.textContent = this.complexity.stable ? 'Stable' : 'Unstable';
      badgeStability.className = `badge ${this.complexity.stable ? 'stable-yes' : 'stable-no'}`;
    }
    if (badgeInplace) badgeInplace.textContent = this.complexity.inPlace ? 'In-Place' : 'Out-of-Place';
    if (badgeTime) badgeTime.textContent = `Avg: ${this.complexity.timeAverage}`;
    if (badgeSpace) badgeSpace.textContent = `Space: ${this.complexity.spaceComplexity}`;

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
          // Detect whether we are in a subfolder or root
          const isInAlgorithmsDir = window.location.pathname.includes('/algorithms/');
          const targetUrl = isInAlgorithmsDir ? `../${targetSlug}/` : `/algorithms/${targetSlug}/`;
          window.location.href = targetUrl;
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

    // Measure independent pure execution runtime (median of 7 runs)
    const measuredMs = this.statsManager.measureRuntime(this.algo.id, rawCopy, order, 7);
    AppState.measuredRuntimeMs = measuredMs;

    // Generate structured operation history
    this.currentTracker = this.algo.sort([...rawCopy], order);
    const events = this.currentTracker.getEvents();

    // Load into animation engine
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

    // 1. Render bars and auxiliary views
    this.visualizer.render(event, this.algo.id);

    // 2. Update real-time statistics counters
    this.statsManager.updateFromEvent(event);

    // 3. Update Natural Language Explanation Panel
    this.updateExplanationPanel(event, totalSteps);

    // 4. Update scrubber slider and label
    const scrubber = document.getElementById('progress-scrubber');
    const stepLabel = document.getElementById('step-counter-label');
    if (scrubber) scrubber.value = stepIndex;
    if (stepLabel) stepLabel.textContent = `Step ${stepIndex + 1} / ${totalSteps}`;
  }

  updateExplanationPanel(event, totalSteps) {
    const exp = generateExplanation(event, this.algo.id, AppState.sortOrder, totalSteps);

    const badgeEl = document.getElementById('exp-badge');
    const titleEl = document.getElementById('exp-title');
    const stepEl = document.getElementById('exp-step');
    const descEl = document.getElementById('exp-desc');
    const detailEl = document.getElementById('exp-detail');

    if (badgeEl) badgeEl.textContent = exp.badge;
    if (titleEl) titleEl.textContent = exp.title;
    if (stepEl) stepEl.textContent = exp.stepText;
    if (descEl) descEl.textContent = exp.description;
    if (detailEl) detailEl.textContent = exp.details;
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

    const bestEl = document.getElementById('comp-best');
    const avgEl = document.getElementById('comp-avg');
    const worstEl = document.getElementById('comp-worst');
    const spaceEl = document.getElementById('comp-space');
    const stableEl = document.getElementById('comp-stable');
    const inPlaceEl = document.getElementById('comp-inplace');
    const adaptiveEl = document.getElementById('comp-adaptive');
    const notesEl = document.getElementById('comp-notes');

    if (bestEl) bestEl.textContent = c.timeBest;
    if (avgEl) avgEl.textContent = c.timeAverage;
    if (worstEl) worstEl.textContent = c.timeWorst;
    if (spaceEl) spaceEl.textContent = c.spaceComplexity;
    if (stableEl) stableEl.textContent = c.stable ? 'Yes (Preserves relative order)' : 'No (May alter order of equals)';
    if (inPlaceEl) inPlaceEl.textContent = c.inPlace ? 'Yes (O(1) auxiliary)' : `No (${c.spaceComplexity} auxiliary)`;
    if (adaptiveEl) adaptiveEl.textContent = c.adaptive ? 'Yes (Faster on sorted data)' : 'No (Equal comparisons)';

    if (notesEl) {
      notesEl.innerHTML = `
        <div class="comp-desc-item">
          <strong>Best Case (${c.timeBest}):</strong> <span>${c.bestCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Average Case (${c.timeAverage}):</strong> <span>${c.averageCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Worst Case (${c.timeWorst}):</strong> <span>${c.worstCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Space Overhead (${c.spaceComplexity}):</strong> <span>${c.spaceDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Theoretical Assumptions:</strong> <span>${c.assumptions}</span>
        </div>
      `;
    }
  }

  renderLearningSection() {
    const edu = this.edu;
    const container = document.getElementById('learning-content-container');
    if (!container) return;

    container.innerHTML = `
      <!-- 1. What is this algorithm? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">1</span> What is ${this.algo.name}?</h3>
        <p class="learn-text">${edu.intro || ''}</p>
      </article>

      <!-- 2. How does it work? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">2</span> How Does it Work?</h3>
        <p class="learn-text">${edu.howItWorks || ''}</p>
      </article>

      <!-- 3. Step-by-Step Working Example -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">3</span> Step-by-Step Execution</h3>
        <ol class="learn-ordered-list">
          ${(edu.stepByStep || []).map(step => `<li>${step}</li>`).join('')}
        </ol>
      </article>

      <!-- 4. Pseudocode -->
      <article class="learn-article code-article">
        <div class="code-card-header">
          <span>4. Pseudocode Reference</span>
        </div>
        <pre class="code-block"><code>${this.escapeHTML(edu.pseudocode || '')}</code></pre>
      </article>

      <!-- 5. Verified Java Implementation -->
      <article class="learn-article code-article">
        <div class="code-card-header">
          <span>5. Verified Java Implementation</span>
          <span class="code-badge">Production Reference</span>
        </div>
        <pre class="code-block"><code class="language-java">${this.escapeHTML(edu.javaCode || '')}</code></pre>
      </article>

      <!-- 6 & 7. Advantages & Disadvantages -->
      <div class="learn-two-col">
        <article class="learn-article card-pro">
          <h3 class="learn-heading">6. Advantages</h3>
          <ul class="learn-bullet-list">
            ${(edu.advantages || []).map(adv => `<li>${adv}</li>`).join('')}
          </ul>
        </article>

        <article class="learn-article card-con">
          <h3 class="learn-heading">7. Disadvantages</h3>
          <ul class="learn-bullet-list">
            ${(edu.disadvantages || []).map(dis => `<li>${dis}</li>`).join('')}
          </ul>
        </article>
      </div>

      <!-- 8. When should you use it? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">8</span> When Should You Use ${this.algo.name}?</h3>
        <ul class="learn-bullet-list">
          ${(edu.whenToUse || edu.useCases || []).map(use => `<li>${use}</li>`).join('')}
        </ul>
      </article>

      <!-- 9. Common Mistakes -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">9</span> Common Pitfalls & Mistakes</h3>
        <ul class="learn-bullet-list">
          ${(edu.commonMistakes || []).map(m => `<li>${m}</li>`).join('')}
        </ul>
      </article>

      <!-- 10. Frequently Asked Questions -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">10</span> Interview & Exam Questions</h3>
        <div class="faq-list">
          ${(edu.interviewQuestions || []).map(faq => `
            <div class="faq-item">
              <div class="faq-question">Q: ${faq.q}</div>
              <div class="faq-answer">A: ${faq.a}</div>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  }

  renderPrevNextNav() {
    const nav = getAlgorithmNav(this.currentSlug);
    const container = document.getElementById('algorithm-prev-next-nav');
    if (!container) return;

    const isInAlgorithmsDir = window.location.pathname.includes('/algorithms/');
    const prefix = isInAlgorithmsDir ? '../' : '/algorithms/';

    const prevCard = nav.prev
      ? `<a href="${prefix}${nav.prev.slug}/" class="nav-prev-card" id="prev-algo-link">
          <span class="nav-dir-label">← Previous Algorithm</span>
          <span class="nav-algo-title">${nav.prev.name}</span>
        </a>`
      : `<div class="nav-prev-card nav-card-disabled" id="prev-algo-link" aria-disabled="true">
          <span class="nav-dir-label">First Algorithm</span>
          <span class="nav-algo-title">No Previous Algorithm</span>
        </div>`;

    const nextCard = nav.next
      ? `<a href="${prefix}${nav.next.slug}/" class="nav-next-card" id="next-algo-link">
          <span class="nav-dir-label">Next Algorithm →</span>
          <span class="nav-algo-title">${nav.next.name}</span>
        </a>`
      : `<div class="nav-next-card nav-card-disabled" id="next-algo-link" aria-disabled="true">
          <span class="nav-dir-label">Last Algorithm</span>
          <span class="nav-algo-title">No Next Algorithm</span>
        </div>`;

    container.innerHTML = `
      ${prevCard}

      <a href="${isInAlgorithmsDir ? '../' : '/algorithms/'}" class="nav-dir-all">
        <span class="nav-dir-icon">☰</span>
        <span>All Algorithms Directory</span>
      </a>

      ${nextCard}
    `;
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        this.animator.togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        this.animator.stepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        this.animator.stepBackward();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        this.animator.reset();
      }
    });
  }

  escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
}

// Auto-boot when page DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const controller = new AlgorithmPageController();
  controller.init();
});
