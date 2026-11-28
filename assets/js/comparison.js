/**
 * SortingLab — Inline Algorithm Comparison Engine
 * Executes multiple algorithms on independent copies of the identical input.
 * Displays side-by-side live mini-visualizers, exact operation metrics,
 * independent benchmark timing, and an interactive Chart.js comparison graphic.
 */

import { ALGORITHMS, getAllAlgorithms } from '../algorithms/index.js';
import { getComplexity } from './complexity.js';
import { AppState } from './state.js';

export class ComparisonEngine {
  constructor() {
    this.container = null;
    this.chartCanvas = null;
    this.chartInstance = null;
    this.selectedAlgos = ['bubble', 'quick', 'merge', 'heap'];
    this.runners = new Map(); // id -> { tracker, events, currentIndex, container, bars, isDone }
    this.isPlaying = false;
    this.rafId = null;
    this.lastTime = 0;
    this.benchmarkData = [];
  }

  init(elements = {}) {
    this.container = elements.comparisonGrid;
    this.chartCanvas = elements.chartCanvas;
    this.selectorContainer = elements.selectorContainer;

    this.renderSelectors();
    this.setupComparisonRun();
  }

  renderSelectors() {
    if (!this.selectorContainer) return;

    const all = getAllAlgorithms();
    this.selectorContainer.innerHTML = `
      <div class="comparison-picker-bar">
        <span class="picker-label">Active Comparison Algorithms:</span>
        <div class="algo-chips">
          ${all.map(algo => {
            const isSelected = this.selectedAlgos.includes(algo.id);
            return `
              <button type="button" 
                      class="algo-chip ${isSelected ? 'active' : ''}" 
                      data-id="${algo.id}">
                ${algo.name}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Bind chip toggle
    this.selectorContainer.querySelectorAll('.algo-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.toggleAlgorithm(id);
      });
    });
  }

  toggleAlgorithm(id) {
    if (this.selectedAlgos.includes(id)) {
      if (this.selectedAlgos.length <= 2) {
        alert('Please keep at least 2 algorithms for comparison.');
        return;
      }
      this.selectedAlgos = this.selectedAlgos.filter(x => x !== id);
    } else {
      if (this.selectedAlgos.length >= 6) {
        alert('You can compare up to 6 algorithms simultaneously.');
        return;
      }
      this.selectedAlgos.push(id);
    }

    this.renderSelectors();
    this.setupComparisonRun();
  }

  removeAlgorithm(id) {
    if (this.selectedAlgos.length <= 2) {
      alert('At least two algorithms are required for comparison.');
      return;
    }
    this.selectedAlgos = this.selectedAlgos.filter(x => x !== id);
    this.renderSelectors();
    this.setupComparisonRun();
  }

  setupComparisonRun() {
    this.pause();
    this.runners.clear();
    this.benchmarkData = [];

    const baseInput = [...AppState.originalArray];
    const order = AppState.sortOrder;

    if (!this.container) return;
    this.container.innerHTML = '';

    // Initialize runners for each algorithm
    for (const id of this.selectedAlgos) {
      const algo = ALGORITHMS[id];
      if (!algo) continue;

      // Independent input copy
      const inputCopy = [...baseInput];

      // Measure isolated benchmark runtime (median of 5 runs)
      const samples = [];
      for (let r = 0; r < 5; r++) {
        const t0 = performance.now();
        algo.sort([...baseInput], order);
        const t1 = performance.now();
        samples.push(t1 - t0);
      }
      samples.sort((a, b) => a - b);
      const measuredMs = samples[Math.floor(samples.length / 2)];

      // Generate structured tracker events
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
            <span>Space Complexity:</span>
            <span class="badge-pill">${comp.spaceComplexity}</span>
          </div>
        </div>

        <div class="comp-card-footer">
          <span class="comp-status-badge running" id="comp-status-${id}">Ready</span>
        </div>
      `;

      this.container.appendChild(card);

      // Bind remove button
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

      // Render step 0
      this.renderRunnerStep(this.runners.get(id), 0);

      this.benchmarkData.push({
        id,
        name: algo.name,
        comparisons: tracker.comparisonCount,
        swaps: tracker.swapCount,
        writes: tracker.writeCount,
        totalOps: events.length,
        measuredMs: measuredMs
      });
    }

    this.renderComparisonChart();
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

    // Update numbers
    if (runner.cmpEl && event.stats) runner.cmpEl.textContent = event.stats.comparisons;
    if (runner.swapEl && event.stats) runner.swapEl.textContent = event.stats.swaps;
    if (runner.writeEl && event.stats) runner.writeEl.textContent = event.stats.writes;
  }

  play() {
    if (this.isPlaying) return;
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
      // Fixed step delay for comparison visualization
      if (elapsed > 40) {
        this.lastTime = now;
        let allCompleted = true;

        for (const runner of this.runners.values()) {
          if (runner.currentIndex < runner.events.length - 1) {
            runner.currentIndex++;
            this.renderRunnerStep(runner, runner.currentIndex);
            allCompleted = false;

            if (runner.statusEl) {
              runner.statusEl.textContent = `Step ${runner.currentIndex + 1}/${runner.events.length}`;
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

  renderComparisonChart() {
    if (!this.chartCanvas) return;

    const labels = this.benchmarkData.map(d => d.name);
    const comparisons = this.benchmarkData.map(d => d.comparisons);
    const swaps = this.benchmarkData.map(d => d.swaps);
    const writes = this.benchmarkData.map(d => d.writes);

    // If Chart.js is loaded in the window, use it
    if (window.Chart) {
      if (this.chartInstance) {
        this.chartInstance.destroy();
      }

      const ctx = this.chartCanvas.getContext('2d');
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
              backgroundColor: '#6366F1',
              borderRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: {
                color: '#A1A1AA',
                font: { family: 'Inter, system-ui, sans-serif', size: 12 }
              }
            },
            tooltip: {
              backgroundColor: '#161616',
              titleColor: '#FFFFFF',
              bodyColor: '#A1A1AA',
              borderColor: '#262626',
              borderWidth: 1
            }
          },
          scales: {
            x: {
              ticks: { color: '#A1A1AA' },
              grid: { color: '#1E1E1E' }
            },
            y: {
              beginAtZero: true,
              ticks: { color: '#A1A1AA' },
              grid: { color: '#1E1E1E' }
            }
          }
        }
      });
    }
  }
}
