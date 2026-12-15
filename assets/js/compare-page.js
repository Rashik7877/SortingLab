/**
 * SortingLab — Dedicated Comparison Laboratory Controller
 * Manages side-by-side multi-algorithm execution, input pattern configuration,
 * high-precision isolated benchmarking, and interactive Chart.js visualization.
 */

import { ALGORITHMS, getAllAlgorithms } from '../algorithms/index.js';
import { getComplexity } from './complexity.js';
import { COMPARE_TRADEOFFS } from './compare-tradeoffs.js';
import { AppState, setOriginalArray, setSortOrder, subscribe } from './state.js';
import { InputManager } from './input.js';
import { initMobileNav } from './nav.js';

export class ComparePageController {
  constructor() {
    this.inputManager = new InputManager();
    this.selectedAlgos = ['bubble', 'insertion', 'merge', 'quick'];
    this.runners = new Map();
    this.isPlaying = false;
    this.rafId = null;
    this.lastTime = 0;
    this.chartInstance = null;
    this.benchmarkData = [];
  }

  init() {
    console.log('Initializing Dedicated Comparison Laboratory...');
    initMobileNav();

    // 1. Initialize Input Manager
    const inputElements = {
      customInput: document.getElementById('custom-array-input'),
      validationMsg: document.getElementById('input-validation-msg'),
      sizeSlider: document.getElementById('array-size-slider'),
      sizeDisplay: document.getElementById('array-size-val'),
      orderToggle: document.getElementById('sort-order-toggle'),
      generateRandomBtn: document.getElementById('btn-random-array'),
      resetSampleBtn: document.getElementById('btn-reset-sample'),
      applyCustomBtn: document.getElementById('btn-apply-custom'),
      patternButtons: document.querySelectorAll('[data-pattern]'),
      patternSelect: document.getElementById('input-pattern-select'),
      maxLength: 100
    };

    this.inputManager.init(inputElements);

    // 2. Render Selection Chips
    this.renderAlgorithmChips();

    // 3. Bind Comparison Toolbar
    this.bindControls();

    // 4. Setup Initial Comparison State
    this.setupComparisonRun();

    // 5. Subscribe to State changes (e.g. input array change)
    subscribe((key) => {
      if (key === 'originalArray' || key === 'sortOrder') {
        this.setupComparisonRun();
      }
    });

    // 6. Handle Window Resize & Theme Changes for responsive charts
    window.addEventListener('resize', () => {
      if (this._resizeTimeout) clearTimeout(this._resizeTimeout);
      this._resizeTimeout = setTimeout(() => {
        this.renderComparisonChart();
      }, 150);
    });

    window.addEventListener('sortinglab:themechange', () => {
      this.renderComparisonChart();
    });

    console.log('Comparison Laboratory ready.');
  }

  renderAlgorithmChips() {
    const container = document.getElementById('comparison-algo-chips');
    if (!container) return;

    const all = getAllAlgorithms();
    container.innerHTML = all.map(algo => {
      const isSelected = this.selectedAlgos.includes(algo.id);
      return `
        <button type="button" 
                class="comp-chip ${isSelected ? 'active' : ''}" 
                data-id="${algo.id}">
          <span class="chip-status">${isSelected ? '✓' : '+'}</span>
          <span>${algo.name}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.comp-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const id = chip.getAttribute('data-id');
        this.toggleAlgorithm(id);
      });
    });
  }

  toggleAlgorithm(id) {
    if (this.selectedAlgos.includes(id)) {
      if (this.selectedAlgos.length <= 2) {
        this.inputManager.showValidation('Please keep at least 2 algorithms for comparison.', 'error');
        return;
      }
      this.selectedAlgos = this.selectedAlgos.filter(x => x !== id);
    } else {
      if (this.selectedAlgos.length >= 6) {
        this.inputManager.showValidation('You can compare up to 6 algorithms concurrently.', 'error');
        return;
      }
      this.selectedAlgos.push(id);
    }

    this.renderAlgorithmChips();
    this.setupComparisonRun();
  }

  removeAlgorithm(id) {
    if (this.selectedAlgos.length <= 2) {
      this.inputManager.showValidation('At least two algorithms are required for comparison.', 'error');
      return;
    }
    this.selectedAlgos = this.selectedAlgos.filter(x => x !== id);
    this.renderAlgorithmChips();
    this.setupComparisonRun();
  }

  setupComparisonRun() {
    this.pause();
    this.runners.clear();
    this.benchmarkData = [];

    const baseInput = [...AppState.originalArray];
    const order = AppState.sortOrder;

    const grid = document.getElementById('comparison-cards-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (const id of this.selectedAlgos) {
      const algo = ALGORITHMS[id];
      if (!algo) continue;

      // Independent input copy
      const inputCopy = [...baseInput];

      // Warmup pass before isolated benchmark timing
      algo.sort([...baseInput], order);

      // Measure isolated benchmark runtime (median of 7 runs)
      const samples = [];
      for (let r = 0; r < 7; r++) {
        const copy = [...baseInput];
        const t0 = performance.now();
        algo.sort(copy, order);
        const t1 = performance.now();
        samples.push(t1 - t0);
      }
      samples.sort((a, b) => a - b);
      const measuredMs = samples[Math.floor(samples.length / 2)];

      // Generate operation history
      const tracker = algo.sort(inputCopy, order);
      const events = tracker.getEvents();
      const comp = getComplexity(id);

      // Create card DOM
      const card = document.createElement('div');
      card.className = 'comparison-card';
      card.setAttribute('data-id', id);

      card.innerHTML = `
        <div class="comp-card-header">
          <div>
            <div class="comp-card-title">${algo.name}</div>
            <div class="comp-card-category">${algo.category}</div>
          </div>
          <button class="comp-remove-btn" title="Remove algorithm" data-remove="${id}">✕</button>
        </div>

        <div class="comp-visualizer-canvas" id="comp-vis-${id}"></div>

        <div class="comp-metrics-table">
          <div class="metric-row">
            <span>Comparisons:</span>
            <strong class="metric-val" id="comp-cmp-${id}">0</strong>
          </div>
          <div class="metric-row">
            <span>Swaps:</span>
            <strong class="metric-val" id="comp-swap-${id}">0</strong>
          </div>
          <div class="metric-row">
            <span>Writes:</span>
            <strong class="metric-val" id="comp-write-${id}">0</strong>
          </div>
          <div class="metric-row">
            <span>Total Steps:</span>
            <strong class="metric-val">${events.length}</strong>
          </div>
          <div class="metric-row highlight">
            <span>Measured Runtime:</span>
            <strong class="metric-val">${measuredMs < 0.01 ? '< 0.01 ms' : `${measuredMs.toFixed(3)} ms`}</strong>
          </div>
          <div class="metric-row">
            <span>Theoretical Time:</span>
            <span class="badge-pill">${comp.timeAverage}</span>
          </div>
          <div class="metric-row">
            <span>Space Complexity:</span>
            <span class="badge-pill">${comp.spaceComplexity}</span>
          </div>
        </div>

        <div class="comp-card-footer">
          <span class="comp-status-badge" id="comp-status-${id}">Ready</span>
        </div>
      `;

      grid.appendChild(card);

      card.querySelector('[data-remove]').addEventListener('click', () => {
        this.removeAlgorithm(id);
      });

      const visContainer = card.querySelector(`#comp-vis-${id}`);

      this.runners.set(id, {
        id,
        name: algo.name,
        tracker,
        events,
        currentIndex: 0,
        visContainer,
        cmpEl: card.querySelector(`#comp-cmp-${id}`),
        swapEl: card.querySelector(`#comp-swap-${id}`),
        writeEl: card.querySelector(`#comp-write-${id}`),
        statusEl: card.querySelector(`#comp-status-${id}`),
        measuredMs,
        isDone: false
      });

      this.renderRunnerStep(this.runners.get(id), 0);

      this.benchmarkData.push({
        id,
        name: algo.name,
        comparisons: tracker.comparisonCount,
        swaps: tracker.swapCount,
        writes: tracker.writeCount,
        totalOps: events.length,
        measuredMs
      });
    }

    this.renderComparisonChart();
    this.renderComparisonSummary();
    this.renderTradeoffMatrix();
  }

  renderTradeoffMatrix() {
    const mount = document.getElementById('comparison-tradeoff-matrix');
    if (!mount) return;

    const rows = this.selectedAlgos.map(id => {
      const c = getComplexity(id);
      const t = COMPARE_TRADEOFFS[id] || {};
      return `
        <tr>
          <td><a href="/algorithms/${c.slug}/" class="inline-text-link"><strong>${c.name}</strong></a></td>
          <td><code>${c.timeBest}</code> / <code>${c.timeAverage}</code> / <code>${c.timeWorst}</code></td>
          <td><code>${c.spaceComplexity}</code></td>
          <td>${c.stable ? 'Stable' : 'Unstable'}</td>
          <td>${c.inPlace ? 'In-Place' : 'Out-of-Place'}</td>
          <td>${t.bestScenario || ''}</td>
          <td>${t.worstScenario || ''}</td>
          <td>${t.practicalTradeoff || ''}</td>
        </tr>
      `;
    }).join('');

    mount.innerHTML = `
      <div class="seo-table-wrap">
        <table class="seo-table">
          <thead>
            <tr>
              <th>Algorithm</th>
              <th>Time (Best / Avg / Worst)</th>
              <th>Space</th>
              <th>Stability</th>
              <th>Memory Model</th>
              <th>Best-Use Scenario</th>
              <th>Worst-Use Scenario</th>
              <th>Practical Trade-Off &amp; Why Choose It</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  renderRunnerStep(runner, stepIndex) {
    if (!runner || !runner.visContainer) return;
    const event = runner.events[stepIndex];
    if (!event) return;

    const arr = event.arraySnapshot;
    const n = arr.length;
    let minVal = Math.min(...arr);
    let maxVal = Math.max(...arr);
    if (minVal === maxVal) {
      minVal -= 5;
      maxVal += 5;
    }
    const range = maxVal - minVal;

    runner.visContainer.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'comp-bars-wrapper';

    for (let i = 0; i < n; i++) {
      const val = arr[i];
      const hPct = Math.max(8, Math.round(((val - minVal) / range) * 88 + 8));

      const bar = document.createElement('div');
      bar.className = 'comp-bar';
      bar.style.height = `${hPct}%`;

      if (event.highlights && event.highlights[i]) {
        bar.classList.add(`bar-${event.highlights[i]}`);
      } else if (event.sortedIndices && event.sortedIndices.includes(i)) {
        bar.classList.add('bar-sorted');
      } else {
        bar.classList.add('bar-unprocessed');
      }

      wrapper.appendChild(bar);
    }

    runner.visContainer.appendChild(wrapper);

    if (runner.cmpEl && event.stats) runner.cmpEl.textContent = event.stats.comparisons;
    if (runner.swapEl && event.stats) runner.swapEl.textContent = event.stats.swaps;
    if (runner.writeEl && event.stats) runner.writeEl.textContent = event.stats.writes;
  }

  play() {
    if (this.isPlaying) return;
    // If all runners already completed, reset to step 0 before replaying
    const allFinished = Array.from(this.runners.values()).every(
      r => r.currentIndex >= r.events.length - 1
    );
    if (allFinished) {
      this.reset();
    }
    this.isPlaying = true;
    this.lastTime = performance.now();
    this.loop();
  }

  pause() {
    this.isPlaying = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  reset() {
    this.pause();
    for (const runner of this.runners.values()) {
      runner.currentIndex = 0;
      runner.isDone = false;
      if (runner.statusEl) {
        runner.statusEl.textContent = 'Ready';
        runner.statusEl.className = 'comp-status-badge';
      }
      this.renderRunnerStep(runner, 0);
    }
  }

  loop() {
    if (!this.isPlaying) return;

    this.rafId = requestAnimationFrame((now) => {
      if (!this.isPlaying) return;

      const elapsed = now - this.lastTime;
      if (elapsed > 45) {
        this.lastTime = now;
        let allCompleted = true;

        for (const runner of this.runners.values()) {
          if (runner.currentIndex < runner.events.length - 1) {
            runner.currentIndex++;
            this.renderRunnerStep(runner, runner.currentIndex);
            allCompleted = false;

            if (runner.statusEl) {
              runner.statusEl.textContent = `Step ${runner.currentIndex + 1} / ${runner.events.length}`;
              runner.statusEl.className = 'comp-status-badge running';
            }
          } else {
            runner.isDone = true;
            if (runner.statusEl) {
              runner.statusEl.textContent = 'Completed';
              runner.statusEl.className = 'comp-status-badge completed';
            }
          }
        }

        if (allCompleted) {
          this.isPlaying = false;
          return;
        }
      }

      this.loop();
    });
  }

  bindControls() {
    const startBtn = document.getElementById('btn-comp-start');
    const pauseBtn = document.getElementById('btn-comp-pause');
    const resetBtn = document.getElementById('btn-comp-reset');

    if (startBtn) startBtn.addEventListener('click', () => this.play());
    if (pauseBtn) pauseBtn.addEventListener('click', () => this.pause());
    if (resetBtn) resetBtn.addEventListener('click', () => this.reset());
  }

  renderComparisonChart() {
    const canvas = document.getElementById('comparison-chart');
    const emptyState = document.getElementById('chart-empty-state');
    const chartWrapper = document.getElementById('chart-wrapper');
    const badge = document.getElementById('chart-engine-badge');

    if (!canvas) return;

    if (!this.benchmarkData || this.benchmarkData.length < 2) {
      if (emptyState) emptyState.style.display = 'block';
      if (chartWrapper) chartWrapper.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (chartWrapper) chartWrapper.style.display = 'block';

    if (window.Chart) {
      if (badge) badge.textContent = 'Chart.js Interactive';
      this.renderWithChartJs(canvas);
    } else {
      if (badge) badge.textContent = 'Native Canvas Engine';
      this.renderWithNativeCanvas(canvas);

      // Poll briefly if Chart.js is loading via CDN
      if (!this._chartPollStarted) {
        this._chartPollStarted = true;
        let attempts = 0;
        const interval = setInterval(() => {
          attempts++;
          if (window.Chart) {
            clearInterval(interval);
            this.renderComparisonChart();
          } else if (attempts >= 10) {
            clearInterval(interval);
          }
        }, 500);
      }
    }
  }

  getChartThemeColors() {
    const cs = typeof window !== 'undefined' && window.getComputedStyle
      ? window.getComputedStyle(document.documentElement)
      : null;
    const readVar = (name, fallback) => (cs ? cs.getPropertyValue(name).trim() : '') || fallback;
    return {
      textPrimary: readVar('--text-primary', '#0f172a'),
      textSecondary: readVar('--text-secondary', '#475569'),
      textMuted: readVar('--text-muted', '#64748b'),
      gridLine: readVar('--border-subtle', 'rgba(15, 23, 42, 0.1)'),
      tooltipBg: readVar('--bg-card', '#ffffff'),
      tooltipBorder: readVar('--border-focus', 'rgba(15, 23, 42, 0.2)')
    };
  }

  renderWithChartJs(canvas) {
    const labels = this.benchmarkData.map(d => d.name);
    const comparisons = this.benchmarkData.map(d => d.comparisons);
    const swaps = this.benchmarkData.map(d => d.swaps);
    const writes = this.benchmarkData.map(d => d.writes);
    const theme = this.getChartThemeColors();

    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    const ctx = canvas.getContext('2d');
    this.chartInstance = new window.Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Comparisons',
            data: comparisons,
            backgroundColor: '#EAB308',
            borderRadius: 4
          },
          {
            label: 'Swaps',
            data: swaps,
            backgroundColor: '#EF4444',
            borderRadius: 4
          },
          {
            label: 'Writes',
            data: writes,
            backgroundColor: '#4F75FF',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 300
        },
        plugins: {
          legend: {
            labels: {
              color: theme.textSecondary,
              font: { family: 'Inter, system-ui, sans-serif', size: 12 }
            }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.textPrimary,
            bodyColor: theme.textSecondary,
            borderColor: theme.tooltipBorder,
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: { color: theme.textSecondary },
            grid: { color: theme.gridLine }
          },
          y: {
            beginAtZero: true,
            ticks: { color: theme.textSecondary },
            grid: { color: theme.gridLine }
          }
        }
      }
    });
  }

  renderWithNativeCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement;
    const width = (wrapper && wrapper.clientWidth) ? wrapper.clientWidth : 600;
    const height = 260;
    const theme = this.getChartThemeColors();

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Find max value
    const maxVal = Math.max(
      ...this.benchmarkData.map(d => Math.max(d.comparisons, d.swaps, d.writes, 1))
    );

    const paddingTop = 40;
    const paddingBottom = 40;
    const paddingLeft = 45;
    const paddingRight = 20;
    const plotWidth = Math.max(100, width - paddingLeft - paddingRight);
    const plotHeight = Math.max(60, height - paddingTop - paddingBottom);

    // Background grid lines
    ctx.strokeStyle = theme.gridLine;
    ctx.lineWidth = 1;
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const y = paddingTop + (plotHeight / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(paddingLeft, y);
      ctx.lineTo(width - paddingRight, y);
      ctx.stroke();

      const val = Math.round(maxVal - (maxVal / gridLines) * i);
      ctx.fillStyle = theme.textMuted;
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(val.toString(), paddingLeft - 8, y);
    }

    // Legend
    const legends = [
      { label: 'Comparisons', color: '#EAB308' },
      { label: 'Swaps', color: '#EF4444' },
      { label: 'Writes', color: '#4F75FF' }
    ];
    let legendX = paddingLeft;
    for (const leg of legends) {
      ctx.fillStyle = leg.color;
      ctx.fillRect(legendX, 12, 10, 10);
      ctx.fillStyle = theme.textSecondary;
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(leg.label, legendX + 14, 17);
      legendX += ctx.measureText(leg.label).width + 24;
    }

    // Bars per algorithm group
    const n = this.benchmarkData.length;
    const groupWidth = plotWidth / n;
    const barWidth = Math.max(4, Math.min(22, (groupWidth - 24) / 3));

    this.benchmarkData.forEach((d, groupIdx) => {
      const groupCenterX = paddingLeft + groupIdx * groupWidth + groupWidth / 2;
      const groupStartX = groupCenterX - (barWidth * 3 + 6) / 2;

      const series = [
        { val: d.comparisons, color: '#EAB308' },
        { val: d.swaps, color: '#EF4444' },
        { val: d.writes, color: '#4F75FF' }
      ];

      series.forEach((s, barIdx) => {
        const barX = groupStartX + barIdx * (barWidth + 3);
        const barH = Math.max(2, (s.val / maxVal) * plotHeight);
        const barY = paddingTop + plotHeight - barH;

        ctx.fillStyle = s.color;
        ctx.fillRect(barX, barY, barWidth, barH);

        // Numeric value label if bar is wide enough
        if (barWidth >= 12 && barH > 14) {
          ctx.fillStyle = theme.textPrimary;
          ctx.font = '10px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(s.val > 999 ? `${(s.val / 1000).toFixed(1)}k` : s.val.toString(), barX + barWidth / 2, barY - 2);
        }
      });

      // Algorithm Label
      ctx.fillStyle = theme.textPrimary;
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const shortName = d.name.replace(' Sort', '');
      ctx.fillText(shortName, groupCenterX, paddingTop + plotHeight + 10);
    });

    ctx.restore();
  }

  renderComparisonSummary() {
    const summaryContainer = document.getElementById('comparison-summary-container');
    if (!summaryContainer || !this.benchmarkData.length) return;

    // Find lowest comparisons and fastest runtime
    const sortedByCmp = [...this.benchmarkData].sort((a, b) => a.comparisons - b.comparisons);
    const sortedByTime = [...this.benchmarkData].sort((a, b) => a.measuredMs - b.measuredMs);

    const lowestCmp = sortedByCmp[0];
    const lowestWrites = [...this.benchmarkData].sort((a, b) => a.writes - b.writes)[0];
    const fastest = sortedByTime[0];
    const stableWinner = this.selectedAlgos.find(id => getComplexity(id).stable);
    const inPlaceWinner = this.selectedAlgos.find(id => getComplexity(id).inPlace);
    const fastestTradeoff = COMPARE_TRADEOFFS[fastest.id];

    summaryContainer.innerHTML = `
      <div class="summary-card">
        <h3 class="summary-title">What changed on this input?</h3>
        <div class="seo-table-wrap"><table class="seo-table"><thead><tr><th>Algorithm</th><th>Comparisons</th><th>Writes</th></tr></thead><tbody>
          ${this.benchmarkData.map(row => `<tr><th scope="row">${row.name}</th><td>${row.comparisons}</td><td>${row.writes}</td></tr>`).join("")}
        </tbody></table></div>
        <p class="summary-text">
          On this <strong>${AppState.originalArray.length}-element</strong> dataset:
          <strong>${lowestCmp.name}</strong> performed the fewest comparisons (<strong>${lowestCmp.comparisons}</strong>),
          <strong>${lowestWrites.name}</strong> performed the fewest array writes (<strong>${lowestWrites.writes}</strong>),
          and <strong>${fastest.name}</strong> recorded the shortest median recorded run (${fastest.measuredMs < 0.01 ? '< 0.01 ms' : `${fastest.measuredMs.toFixed(3)} ms`}).
        </p>
        ${fastestTradeoff ? `<p class="summary-note" style="color: var(--text-secondary); margin-top: 8px;"><strong>Why choose ${fastest.name}:</strong> ${fastestTradeoff.whyPreferable}</p>` : ''}
        <p class="summary-note">
          ${stableWinner ? `Need stability? <strong>${getComplexity(stableWinner).name}</strong> preserves equal-key order. ` : 'None of the currently selected algorithms is stable. '}
          ${inPlaceWinner ? `Need O(1) / O(log n) in-place RAM? <strong>${getComplexity(inPlaceWinner).name}</strong> avoids extra array buffers.` : ''}
          For large-scale timing across N = 1,000–5,000 elements, launch the <a href="/experiment-lab/" class="inline-text-link">Experiment Lab</a>.
        </p>
      </div>
    `;
  }
}

function bootComparePage() {
  const compareLab = new ComparePageController();
  compareLab.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootComparePage);
  } else {
    bootComparePage();
  }
}
