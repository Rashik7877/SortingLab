/**
 * SortingLab — Sorting Algorithm Experiment Lab Controller
 */

import { initMobileNav } from './nav.js';
import { COMPLEXITY_DATA, ALGORITHM_ORDER } from './complexity.js';
import {
  newSeed,
  readExperimentQuery,
  experimentLink,
  experimentCsv,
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
    const shared = readExperimentQuery(window.location.search);
    if (shared) {
      this.selectedAlgos = shared.selectedAlgos;
      this.arraySize = shared.arraySize;
      this.pattern = shared.pattern;
    }
    this.seedInput = document.getElementById('exp-seed');
    this.seedInput.value = shared?.seed ?? newSeed();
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
          <span class="chip-status" aria-hidden="true">${active ? '✓' : '+'}</span>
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
      this.selectedAlgos = [...this.selectedAlgos, id];
    }
    if (feedback) feedback.style.display = 'none';
    this.renderAlgorithmChips();
    document.querySelector('#exp-algo-chips [data-algo="' + id + '"]')?.focus();
  }

  bindControls() {
    const bindGroup = (attribute, property, parse) => {
      const buttons = document.querySelectorAll(`[${attribute}]`);
      const sync = () => buttons.forEach(button => {
        const selected = parse(button.getAttribute(attribute)) === this[property];
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      buttons.forEach(button => button.addEventListener('click', () => {
        this[property] = parse(button.getAttribute(attribute));
        sync();
      }));
      sync();
    };
    bindGroup('data-exp-size', 'arraySize', Number);
    bindGroup('data-exp-pattern', 'pattern', String);
    document.getElementById('exp-new-seed').addEventListener('click', () => {
      this.seedInput.value = newSeed();
      this.executeExperiment();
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
    if (!this.seedInput.reportValidity()) return;
    const seed = this.seedInput.valueAsNumber;
    const { selectedAlgos, arraySize, pattern } = this;
    const runBtn = document.getElementById('btn-run-experiment');
    const newBtn = document.getElementById('exp-new-seed');
    newBtn.disabled = true;
    if (runBtn) {
      runBtn.disabled = true;
      runBtn.textContent = 'Running Experiment...';
    }

    // Defer slightly so button state paints before synchronous benchmark work
    setTimeout(() => {
      try {
        const experiment = runFullExperiment(selectedAlgos, arraySize, pattern, seed);
        this.lastExperiment = experiment;
        this.renderSummary(experiment);
        this.renderTable(experiment);
        this.renderCharts(experiment);
      } finally {
        newBtn.disabled = false;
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
        <h2 class="summary-title">Last run · ${experiment.size.toLocaleString()} items · ${experiment.pattern} · Seed ${experiment.seed}</h2>
        <p class="summary-text">${insight}</p>
        <p class="summary-note">First 10 values &nbsp; <code>[${experiment.input.slice(0, 10).join(', ')}]</code> · ${experiment.repetitions} timed runs after warm-up</p>
        <div class="study-actions">
          <a id="exp-replay">Permanent link to this setup</a>
          <a id="exp-export" download="sortinglab-${experiment.pattern}-${experiment.size}-${experiment.seed}.csv">Download results (CSV)</a>
        </div>
      </div>
    `;
    el.querySelector('#exp-replay').href = experimentLink(experiment);
    el.querySelector('#exp-export').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(experimentCsv(experiment));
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
      document.querySelector('.exp-charts-grid').hidden = true;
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

    document.querySelector('.exp-charts-grid').hidden = false;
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
          { label: 'Recorded checks', data: cmpData, backgroundColor: '#EAB308', borderRadius: 4 },
          { label: 'Main-array writes', data: writeData, backgroundColor: '#4F75FF', borderRadius: 4 }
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
