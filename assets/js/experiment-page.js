/**
 * SortingLab — Sorting Algorithm Experiment Lab Controller
 */

import { initMobileNav } from './nav.js';
import { COMPLEXITY_DATA, ALGORITHM_ORDER } from './complexity.js';
import {
  runFullExperiment,
  analyzeExperimentResults
} from './experiment-engine.js';

const DEFAULT_SELECTED = ['insertion', 'merge', 'quick', 'heap'];

export class ExperimentPageController {
  constructor() {
    this.selectedAlgos = [...DEFAULT_SELECTED];
    this.arraySize = 1000;
    this.pattern = 'random';
    this.useLogScale = false;
    this.lastExperiment = null;
    this.opsChart = null;
    this.timeChart = null;
  }

  init() {
    initMobileNav();
    this.renderAlgorithmChips();
    this.bindControls();
    this.executeExperiment();

    window.addEventListener('sortinglab:themechange', () => {
      if (this.lastExperiment) {
        this.renderCharts(this.lastExperiment);
      }
    });
  }

  renderAlgorithmChips() {
    const mount = document.getElementById('exp-algo-chips');
    if (!mount) return;

    mount.innerHTML = ALGORITHM_ORDER.map(slug => {
      const id = slug.replace('-sort', '');
      const meta = COMPLEXITY_DATA[id];
      const active = this.selectedAlgos.includes(id);
      return `
        <button type="button" class="comp-chip ${active ? 'active' : ''}" data-algo="${id}" aria-pressed="${active ? 'true' : 'false'}">
          <span class="chip-status">${active ? '✓' : '+'}</span>
          <span>${meta.name}</span>
        </button>
      `;
    }).join('');

    mount.querySelectorAll('.comp-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-algo');
        this.toggleAlgo(id);
      });
    });
  }

  toggleAlgo(id) {
    const feedback = document.getElementById('exp-validation-msg');
    if (this.selectedAlgos.includes(id)) {
      if (this.selectedAlgos.length <= 2) {
        if (feedback) {
          feedback.textContent = 'Select at least 2 algorithms to run a comparative experiment.';
          feedback.style.display = 'block';
        }
        return;
      }
      this.selectedAlgos = this.selectedAlgos.filter(x => x !== id);
    } else {
      this.selectedAlgos.push(id);
    }
    if (feedback) feedback.style.display = 'none';
    this.renderAlgorithmChips();
  }

  bindControls() {
    const sizeBtns = document.querySelectorAll('[data-exp-size]');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.arraySize = parseInt(btn.getAttribute('data-exp-size'), 10);
        sizeBtns.forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    const patternBtns = document.querySelectorAll('[data-exp-pattern]');
    patternBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.pattern = btn.getAttribute('data-exp-pattern');
        patternBtns.forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    const runBtn = document.getElementById('btn-run-experiment');
    if (runBtn) {
      runBtn.addEventListener('click', () => this.executeExperiment());
    }

    const scaleToggle = document.getElementById('exp-log-scale-toggle');
    if (scaleToggle) {
      scaleToggle.addEventListener('change', (e) => {
        this.useLogScale = Boolean(e.target.checked);
        if (this.lastExperiment) this.renderCharts(this.lastExperiment);
      });
    }
  }

  executeExperiment() {
    const runBtn = document.getElementById('btn-run-experiment');
    if (runBtn) {
      runBtn.disabled = true;
      runBtn.textContent = 'Running Experiment...';
    }

    // Defer slightly so button state paints before synchronous benchmark work
    setTimeout(() => {
      try {
        const experiment = runFullExperiment(this.selectedAlgos, this.arraySize, this.pattern);
        this.lastExperiment = experiment;
        this.renderSummary(experiment);
        this.renderTable(experiment);
        this.renderCharts(experiment);
      } finally {
        if (runBtn) {
          runBtn.disabled = false;
          runBtn.textContent = 'Run Experiment';
        }
      }
    }, 10);
  }

  renderSummary(experiment) {
    const el = document.getElementById('exp-summary-box');
    if (!el) return;
    const insight = analyzeExperimentResults(experiment, COMPLEXITY_DATA);
    el.innerHTML = `
      <div class="summary-card" style="margin-bottom: 0;">
        <h3 class="summary-title">Experiment Findings (N = ${experiment.size.toLocaleString()}, Pattern: ${experiment.pattern}, ${experiment.repetitions} Timed Runs + Warmup)</h3>
        <p class="summary-text">${insight}</p>
        <p class="summary-note">Note: Each algorithm sorted an independent copy of the exact same generated input array. Timing reflects this browser’s current JavaScript engine and CPU load, while operation counts are deterministic.</p>
      </div>
    `;
  }

  renderTable(experiment) {
    const tbody = document.getElementById('exp-results-tbody');
    if (!tbody) return;

    tbody.innerHTML = experiment.results.map(r => {
      const meta = COMPLEXITY_DATA[r.algoId] || {};
      const fmtMs = (v) => v < 0.005 ? '< 0.005 ms' : `${v.toFixed(3)} ms`;
      return `
        <tr>
          <td><a href="/algorithms/${meta.slug}/" class="inline-text-link"><strong>${meta.name || r.algoId}</strong></a></td>
          <td><code>${meta.timeAverage || ''}</code></td>
          <td><code>${r.comparisons.toLocaleString()}</code></td>
          <td><code>${r.swaps.toLocaleString()}</code></td>
          <td><code>${r.writes.toLocaleString()}</code></td>
          <td><code>${fmtMs(r.timing.medianMs)}</code></td>
          <td><code>${fmtMs(r.timing.minMs)} – ${fmtMs(r.timing.maxMs)}</code></td>
        </tr>
      `;
    }).join('');
  }

  getChartColors() {
    const cs = window.getComputedStyle ? window.getComputedStyle(document.documentElement) : null;
    const read = (v, fb) => (cs ? cs.getPropertyValue(v).trim() : '') || fb;
    return {
      textPrimary: read('--text-primary', '#0f172a'),
      textSecondary: read('--text-secondary', '#475569'),
      gridLine: read('--border-subtle', 'rgba(15, 23, 42, 0.1)'),
      tooltipBg: read('--bg-card', '#ffffff'),
      tooltipBorder: read('--border-focus', 'rgba(15, 23, 42, 0.2)')
    };
  }

  renderCharts(experiment) {
    const opsCanvas = document.getElementById('exp-ops-chart');
    const timeCanvas = document.getElementById('exp-time-chart');
    if (!opsCanvas || !timeCanvas) return;

    if (!window.Chart) {
      if (!this._pollStarted) {
        this._pollStarted = true;
        let tries = 0;
        const t = setInterval(() => {
          tries++;
          if (window.Chart) {
            clearInterval(t);
            if (this.lastExperiment) this.renderCharts(this.lastExperiment);
          } else if (tries > 12) {
            clearInterval(t);
          }
        }, 400);
      }
      return;
    }

    const theme = this.getChartColors();
    const labels = experiment.results.map(r => (COMPLEXITY_DATA[r.algoId]?.name || r.algoId).replace(' Sort', ''));
    const cmpData = experiment.results.map(r => r.comparisons);
    const writeData = experiment.results.map(r => r.writes);
    const timeData = experiment.results.map(r => Number(r.timing.medianMs.toFixed(4)));

    if (this.opsChart) this.opsChart.destroy();
    if (this.timeChart) this.timeChart.destroy();

    const yScaleOps = this.useLogScale
      ? {
          type: 'logarithmic',
          ticks: { color: theme.textSecondary },
          grid: { color: theme.gridLine }
        }
      : {
          beginAtZero: true,
          ticks: { color: theme.textSecondary },
          grid: { color: theme.gridLine }
        };

    this.opsChart = new window.Chart(opsCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Comparisons', data: cmpData, backgroundColor: '#EAB308', borderRadius: 4 },
          { label: 'Array Writes / Movements', data: writeData, backgroundColor: '#4F75FF', borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: theme.textSecondary } },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.textPrimary,
            bodyColor: theme.textSecondary,
            borderColor: theme.tooltipBorder,
            borderWidth: 1
          }
        },
        scales: {
          x: { ticks: { color: theme.textSecondary }, grid: { color: theme.gridLine } },
          y: yScaleOps
        }
      }
    });

    this.timeChart = new window.Chart(timeCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Median Execution Time (ms)', data: timeData, backgroundColor: '#10B981', borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: theme.textSecondary } },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.textPrimary,
            bodyColor: theme.textSecondary,
            borderColor: theme.tooltipBorder,
            borderWidth: 1
          }
        },
        scales: {
          x: { ticks: { color: theme.textSecondary }, grid: { color: theme.gridLine } },
          y: { beginAtZero: true, ticks: { color: theme.textSecondary }, grid: { color: theme.gridLine } }
        }
      }
    });
  }
}

if (typeof document !== 'undefined') {
  const boot = () => {
    const ctrl = new ExperimentPageController();
    ctrl.init();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
