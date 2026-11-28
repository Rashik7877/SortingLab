/**
 * SortingLab — Master Application Coordinator
 */

import { ALGORITHMS, getAlgorithm, getAllAlgorithms } from '../algorithms/index.js';
import { AppState, setOriginalArray, setSelectedAlgorithm, setSortOrder, subscribe } from './state.js';
import { InputManager } from './input.js';
import { Visualizer } from './visualizer.js';
import { AnimationEngine } from './animation.js';
import { StatisticsManager } from './statistics.js';
import { getComplexity } from './complexity.js';
import { generateExplanation } from './explanations.js';
import { ComparisonEngine } from './comparison.js';
import { EDUCATIONAL_CONTENT } from './educational.js';

class App {
  constructor() {
    this.inputManager = new InputManager();
    this.visualizer = null;
    this.animator = null;
    this.statsManager = new StatisticsManager();
    this.comparisonEngine = new ComparisonEngine();
    this.currentTracker = null;
  }

  init() {
    console.log('Initializing SortingLab...');

    // 1. Initialize DOM references
    const elements = {
      customInput: document.getElementById('custom-array-input'),
      validationMsg: document.getElementById('input-validation-msg'),
      sizeSlider: document.getElementById('array-size-slider'),
      sizeDisplay: document.getElementById('array-size-val'),
      orderToggle: document.getElementById('sort-order-toggle'),
      generateRandomBtn: document.getElementById('btn-random-array'),
      resetSampleBtn: document.getElementById('btn-reset-sample'),
      applyCustomBtn: document.getElementById('btn-apply-custom')
    };

    this.inputManager.init(elements);

    // 2. Initialize Visualizer
    const visArea = document.getElementById('visualizer-workspace');
    const auxArea = document.getElementById('auxiliary-workspace');
    this.visualizer = new Visualizer(visArea, auxArea);

    // 3. Initialize Statistics Manager
    this.statsManager.init({
      comparisons: document.getElementById('stat-comparisons'),
      swaps: document.getElementById('stat-swaps'),
      writes: document.getElementById('stat-writes'),
      runtime: document.getElementById('stat-runtime')
    });

    // 4. Initialize Animation Engine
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

    // 5. Build Algorithm Selector Bar
    this.renderAlgorithmSelector();

    // 6. Bind Animation Controls
    this.bindAnimationControls();

    // 7. Initialize Comparison Engine
    this.comparisonEngine.init({
      comparisonGrid: document.getElementById('comparison-grid'),
      chartCanvas: document.getElementById('comparison-chart'),
      selectorContainer: document.getElementById('comparison-selectors')
    });

    this.bindComparisonControls();

    // 8. Render Educational Accordion
    this.renderEducationalContent();

    // 9. Subscribe to State Changes
    subscribe((key, val) => {
      if (key === 'originalArray' || key === 'sortOrder' || key === 'selectedAlgorithm') {
        this.prepareAlgorithmRun();
        this.comparisonEngine.setupComparisonRun();
      }
    });

    // 10. Bind Global Keyboard Shortcuts
    this.bindKeyboardShortcuts();

    // 11. Initial Run Preparation
    this.prepareAlgorithmRun();

    console.log('SortingLab initialized successfully.');
  }

  renderAlgorithmSelector() {
    const container = document.getElementById('algorithm-tabs');
    if (!container) return;

    const all = getAllAlgorithms();
    container.innerHTML = all.map(algo => `
      <button type="button" 
              class="algo-tab-btn ${algo.id === AppState.selectedAlgorithm ? 'active' : ''}" 
              data-algo="${algo.id}">
        <span class="algo-tab-name">${algo.name}</span>
        <span class="algo-tab-badge">${algo.category}</span>
      </button>
    `).join('');

    container.querySelectorAll('.algo-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-algo');
        setSelectedAlgorithm(id);
        
        container.querySelectorAll('.algo-tab-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
      });
    });
  }

  prepareAlgorithmRun() {
    this.animator.stop();

    const algo = getAlgorithm(AppState.selectedAlgorithm);
    const rawCopy = [...AppState.originalArray];
    const order = AppState.sortOrder;

    // Run pure performance benchmark on isolated copy
    const measuredMs = this.statsManager.measureRuntime(algo.id, rawCopy, order, 7);
    AppState.measuredRuntimeMs = measuredMs;

    // Generate full operation history
    this.currentTracker = algo.sort([...rawCopy], order);
    const events = this.currentTracker.getEvents();

    // Load events into animation engine
    this.animator.loadEvents(events);

    // Update scrubber bounds
    const scrubber = document.getElementById('progress-scrubber');
    if (scrubber) {
      scrubber.min = 0;
      scrubber.max = Math.max(0, events.length - 1);
      scrubber.value = 0;
    }

    // Update Complexity Analysis Panel
    this.updateComplexityPanel(AppState.selectedAlgorithm);

    // Update Active Educational Tab
    this.highlightEducationalCard(AppState.selectedAlgorithm);
  }

  handleStepChange(stepIndex, event, totalSteps) {
    if (!event) return;

    // 1. Render bars and auxiliary structures
    this.visualizer.render(event, AppState.selectedAlgorithm);

    // 2. Update live statistics
    this.statsManager.updateFromEvent(event);

    // 3. Update Current Operation Explanation Panel
    this.updateExplanationPanel(event, totalSteps);

    // 4. Update scrubber slider and label
    const scrubber = document.getElementById('progress-scrubber');
    const stepLabel = document.getElementById('step-counter-label');
    if (scrubber) scrubber.value = stepIndex;
    if (stepLabel) stepLabel.textContent = `Step ${stepIndex + 1} / ${totalSteps}`;
  }

  updateExplanationPanel(event, totalSteps) {
    const exp = generateExplanation(event, AppState.selectedAlgorithm, AppState.sortOrder, totalSteps);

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

  updateComplexityPanel(algoId) {
    const comp = getComplexity(algoId);

    const titleEl = document.getElementById('complexity-algo-title');
    const bestEl = document.getElementById('comp-best');
    const avgEl = document.getElementById('comp-avg');
    const worstEl = document.getElementById('comp-worst');
    const spaceEl = document.getElementById('comp-space');
    const stableEl = document.getElementById('comp-stable');
    const inPlaceEl = document.getElementById('comp-inplace');
    const adaptiveEl = document.getElementById('comp-adaptive');
    const notesEl = document.getElementById('comp-notes');

    if (titleEl) titleEl.textContent = comp.name;
    if (bestEl) bestEl.textContent = comp.timeBest;
    if (avgEl) avgEl.textContent = comp.timeAverage;
    if (worstEl) worstEl.textContent = comp.timeWorst;
    if (spaceEl) spaceEl.textContent = comp.spaceComplexity;
    if (stableEl) stableEl.textContent = comp.stable ? 'Yes (Preserves relative order)' : 'No (May alter equal order)';
    if (inPlaceEl) inPlaceEl.textContent = comp.inPlace ? 'Yes (O(1) auxiliary)' : `No (${comp.spaceComplexity} auxiliary)`;
    if (adaptiveEl) adaptiveEl.textContent = comp.adaptive ? 'Yes (Runs faster on pre-sorted data)' : 'No (Equal steps regardless of order)';

    if (notesEl) {
      notesEl.innerHTML = `
        <p><strong>Best Case:</strong> ${comp.bestCaseDesc}</p>
        <p><strong>Average Case:</strong> ${comp.averageCaseDesc}</p>
        <p><strong>Worst Case:</strong> ${comp.worstCaseDesc}</p>
        <p><strong>Space Complexity:</strong> ${comp.spaceDesc}</p>
        <p><strong>Theoretical Assumptions:</strong> ${comp.assumptions}</p>
      `;
    }
  }

  bindAnimationControls() {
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

  bindComparisonControls() {
    const startBtn = document.getElementById('btn-comp-start');
    const pauseBtn = document.getElementById('btn-comp-pause');
    const resetBtn = document.getElementById('btn-comp-reset');

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        this.comparisonEngine.play();
      });
    }

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        this.comparisonEngine.pause();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.comparisonEngine.reset();
      });
    }
  }

  renderEducationalContent() {
    const container = document.getElementById('educational-accordion-container');
    if (!container) return;

    const all = getAllAlgorithms();
    container.innerHTML = all.map(algo => {
      const data = EDUCATIONAL_CONTENT[algo.id] || {};
      const isSelected = algo.id === AppState.selectedAlgorithm;

      return `
        <div class="edu-card ${isSelected ? 'active-edu-card' : ''}" id="edu-${algo.id}">
          <div class="edu-card-header" data-toggle="edu-${algo.id}">
            <div class="edu-title-group">
              <span class="edu-algo-name">${data.title || algo.name}</span>
              <span class="edu-algo-badge">${algo.category}</span>
            </div>
            <span class="edu-chevron">▼</span>
          </div>
          <div class="edu-card-body" style="display: ${isSelected ? 'block' : 'none'};">
            <div class="edu-section">
              <h4>1. Introduction</h4>
              <p>${data.intro || ''}</p>
            </div>

            <div class="edu-section">
              <h4>2. How the Algorithm Works</h4>
              <p>${data.howItWorks || ''}</p>
            </div>

            <div class="edu-section">
              <h4>3. Step-by-Step Execution</h4>
              <ol class="edu-steps-list">
                ${(data.stepByStep || []).map(s => `<li>${s}</li>`).join('')}
              </ol>
            </div>

            <div class="edu-section code-section">
              <div class="code-header">
                <span>4. Pseudocode</span>
              </div>
              <pre class="code-block"><code>${this.escapeHTML(data.pseudocode || '')}</code></pre>
            </div>

            <div class="edu-section code-section">
              <div class="code-header">
                <span>5. Verified Java Implementation</span>
              </div>
              <pre class="code-block"><code>${this.escapeHTML(data.javaCode || '')}</code></pre>
            </div>

            <div class="edu-section">
              <h4>6. Time Complexity Explanation</h4>
              <p>${data.timeComplexity || ''}</p>
            </div>

            <div class="edu-section">
              <h4>7. Space Complexity Explanation</h4>
              <p>${data.spaceComplexity || ''}</p>
            </div>

            <div class="edu-grid-two">
              <div class="edu-section">
                <h4>8. Advantages</h4>
                <ul>
                  ${(data.advantages || []).map(a => `<li>${a}</li>`).join('')}
                </ul>
              </div>

              <div class="edu-section">
                <h4>9. Disadvantages</h4>
                <ul>
                  ${(data.disadvantages || []).map(d => `<li>${d}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="edu-section">
              <h4>10. Common Real-World Use Cases</h4>
              <ul>
                ${(data.useCases || []).map(u => `<li>${u}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Accordion toggle events
    container.querySelectorAll('.edu-card-header').forEach(hdr => {
      hdr.addEventListener('click', () => {
        const card = hdr.closest('.edu-card');
        const body = card.querySelector('.edu-card-body');
        const isOpen = body.style.display === 'block';

        // Close other open cards or toggle current
        body.style.display = isOpen ? 'none' : 'block';
        card.classList.toggle('active-edu-card', !isOpen);
      });
    });
  }

  highlightEducationalCard(algoId) {
    const card = document.getElementById(`edu-${algoId}`);
    if (!card) return;

    // Open target card
    const body = card.querySelector('.edu-card-body');
    if (body) body.style.display = 'block';
    card.classList.add('active-edu-card');
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Ignore if typing inside input fields
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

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

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
