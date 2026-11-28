/**
 * SortingLab — Live Statistics Engine
 * Tracks exact logical metrics (comparisons, swaps, writes) from the operation history,
 * and performs independent high-precision runtime benchmarking using performance.now().
 */

import { getAlgorithm } from '../algorithms/index.js';

export class StatisticsManager {
  constructor() {
    this.cmpEl = null;
    this.swapEl = null;
    this.writeEl = null;
    this.runtimeEl = null;
    this.totalOpsEl = null;
  }

  init(elements = {}) {
    this.cmpEl = elements.comparisons;
    this.swapEl = elements.swaps;
    this.writeEl = elements.writes;
    this.runtimeEl = elements.runtime;
    this.totalOpsEl = elements.totalOps;
  }

  /**
   * Update live metrics from the current operation event
   */
  updateFromEvent(event) {
    if (!event || !event.stats) {
      this.reset();
      return;
    }

    if (this.cmpEl) this.cmpEl.textContent = event.stats.comparisons.toLocaleString();
    if (this.swapEl) this.swapEl.textContent = event.stats.swaps.toLocaleString();
    if (this.writeEl) this.writeEl.textContent = event.stats.writes.toLocaleString();
  }

  /**
   * Measure pure computational execution time (without event tracking overhead)
   * on an independent copy using performance.now().
   */
  measureRuntime(algoId, rawArray, order = 'asc', repetitions = 5) {
    const algo = getAlgorithm(algoId);
    if (!algo) return 0;

    // Warmup
    algo.sort([...rawArray], order);

    const samples = [];
    for (let r = 0; r < repetitions; r++) {
      const copy = [...rawArray];
      const t0 = performance.now();
      algo.sort(copy, order);
      const t1 = performance.now();
      samples.push(t1 - t0);
    }

    // Return median runtime
    samples.sort((a, b) => a - b);
    const medianMs = samples[Math.floor(samples.length / 2)];

    if (this.runtimeEl) {
      if (medianMs < 0.01) {
        this.runtimeEl.textContent = `< 0.01 ms`;
      } else {
        this.runtimeEl.textContent = `${medianMs.toFixed(3)} ms`;
      }
    }

    return medianMs;
  }

  setMeasuredRuntime(ms) {
    if (this.runtimeEl) {
      if (ms < 0.01) {
        this.runtimeEl.textContent = `< 0.01 ms`;
      } else {
        this.runtimeEl.textContent = `${ms.toFixed(3)} ms`;
      }
    }
  }

  reset() {
    if (this.cmpEl) this.cmpEl.textContent = '0';
    if (this.swapEl) this.swapEl.textContent = '0';
    if (this.writeEl) this.writeEl.textContent = '0';
    if (this.runtimeEl) this.runtimeEl.textContent = '0.00 ms';
  }
}
