/**
 * SortingLab — Algorithms Directory Engine
 * Handles searching, filtering, sorting, and dynamic card rendering for all 12 algorithms.
 */

import { getAllAlgorithms } from '../algorithms/index.js';
import { COMPLEXITY_DATA, ID_TO_SLUG, ALGORITHM_ORDER } from './complexity.js';

class DirectoryController {
  constructor() {
    this.searchInput = null;
    this.difficultyFilter = null;
    this.complexityFilter = null;
    this.stabilityFilter = null;
    this.sortSelect = null;
    this.cardsContainer = null;
    this.countEl = null;

    this.algorithms = this.loadAlgorithmsData();
  }

  loadAlgorithmsData() {
    const all = getAllAlgorithms();
    return all.map(algo => {
      const slug = ID_TO_SLUG[algo.id] || `${algo.id}-sort`;
      const meta = COMPLEXITY_DATA[algo.id] || {};
      return {
        id: algo.id,
        slug,
        name: algo.name,
        category: algo.category,
        difficulty: meta.difficulty || 'Medium',
        shortDesc: meta.shortDesc || '',
        timeBest: meta.timeBest || '',
        timeAverage: meta.timeAverage || '',
        timeWorst: meta.timeWorst || '',
        spaceComplexity: meta.spaceComplexity || '',
        stable: meta.stable,
        inPlace: meta.inPlace,
        adaptive: meta.adaptive
      };
    });
  }

  init() {
    this.searchInput = document.getElementById('search-input');
    this.difficultyFilter = document.getElementById('filter-difficulty');
    this.complexityFilter = document.getElementById('filter-complexity');
    this.stabilityFilter = document.getElementById('filter-stability');
    this.sortSelect = document.getElementById('sort-by-select');
    this.cardsContainer = document.getElementById('directory-cards-grid');
    this.countEl = document.getElementById('results-count');

    this.bindEvents();
    this.applyFiltersAndRender();
  }

  bindEvents() {
    if (this.searchInput) {
      this.searchInput.addEventListener('input', () => this.applyFiltersAndRender());
    }

    if (this.difficultyFilter) {
      this.difficultyFilter.addEventListener('change', () => this.applyFiltersAndRender());
    }

    if (this.complexityFilter) {
      this.complexityFilter.addEventListener('change', () => this.applyFiltersAndRender());
    }

    if (this.stabilityFilter) {
      this.stabilityFilter.addEventListener('change', () => this.applyFiltersAndRender());
    }

    if (this.sortSelect) {
      this.sortSelect.addEventListener('change', () => this.applyFiltersAndRender());
    }

    const resetBtn = document.getElementById('btn-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (this.searchInput) this.searchInput.value = '';
        if (this.difficultyFilter) this.difficultyFilter.value = 'all';
        if (this.complexityFilter) this.complexityFilter.value = 'all';
        if (this.stabilityFilter) this.stabilityFilter.value = 'all';
        if (this.sortSelect) this.sortSelect.value = 'default';
        this.applyFiltersAndRender();
      });
    }
  }

  applyFiltersAndRender() {
    let list = [...this.algorithms];

    // 1. Text Search Query
    const query = this.searchInput ? this.searchInput.value.trim().toLowerCase() : '';
    if (query) {
      list = list.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query)
      );
    }

    // 2. Difficulty Filter
    const diff = this.difficultyFilter ? this.difficultyFilter.value : 'all';
    if (diff !== 'all') {
      list = list.filter(item => item.difficulty.toLowerCase() === diff.toLowerCase());
    }

    // 3. Time Complexity Filter
    const comp = this.complexityFilter ? this.complexityFilter.value : 'all';
    if (comp !== 'all') {
      if (comp === 'n') {
        list = list.filter(item =>
          item.timeAverage.includes('O(n)') ||
          item.timeAverage.includes('n + k') ||
          item.timeAverage.includes('n + b') ||
          item.timeBest === 'O(n)'
        );
      } else if (comp === 'nlogn') {
        list = list.filter(item => item.timeAverage.includes('log n') || item.timeAverage.includes('log'));
      } else if (comp === 'n2') {
        list = list.filter(item => item.timeAverage.includes('n²') || item.timeWorst.includes('n²'));
      }
    }

    // 4. Stability Filter
    const stab = this.stabilityFilter ? this.stabilityFilter.value : 'all';
    if (stab !== 'all') {
      const isStable = stab === 'stable';
      list = list.filter(item => item.stable === isStable);
    }

    // 5. Sorting
    const sortVal = this.sortSelect ? this.sortSelect.value : 'default';
    if (sortVal === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortVal === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortVal === 'difficulty-asc') {
      const weight = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
      list.sort((a, b) => weight[a.difficulty] - weight[b.difficulty]);
    } else if (sortVal === 'difficulty-desc') {
      const weight = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
      list.sort((a, b) => weight[b.difficulty] - weight[a.difficulty]);
    } else {
      // Default to curated canonical algorithm order
      list.sort((a, b) => ALGORITHM_ORDER.indexOf(a.slug) - ALGORITHM_ORDER.indexOf(b.slug));
    }

    this.renderCards(list);
  }

  getSavedChallenges() {
    try {
      const raw = localStorage.getItem('sortinglab_challenges');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  renderCards(items) {
    if (this.countEl) {
      this.countEl.textContent = `${items.length} of ${this.algorithms.length} Algorithms`;
    }

    if (!this.cardsContainer) return;

    if (items.length === 0) {
      this.cardsContainer.innerHTML = `
        <div class="empty-results-box">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 12px; display: block; opacity: 0.5;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <h3>No matching algorithms found</h3>
          <p>Try clearing your search filters or adjusting criteria.</p>
        </div>
      `;
      return;
    }

    const savedChallenges = this.getSavedChallenges();

    this.cardsContainer.innerHTML = items.map(algo => {
      const ch = savedChallenges[algo.id];
      const challengeBadge = ch ? `
        <span class="badge-challenge-done" title="Assessment Score: ${ch.bestScore}/${ch.totalQuestions || 10}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-1px; margin-right:2px;"><polyline points="20 6 9 17 4 12"/></svg>${ch.bestScore}/${ch.totalQuestions || 10}
        </span>
      ` : '';

      return `
      <div class="directory-card" onclick="window.location.href='/algorithms/${algo.slug}/'">
        <div class="dir-card-header">
          <div>
            <span class="dir-category">${algo.category}</span>
            <h3 class="dir-title">${algo.name}</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            ${challengeBadge}
            <span class="badge difficulty-${algo.difficulty.toLowerCase()}">${algo.difficulty}</span>
          </div>
        </div>

        <p class="dir-desc">${algo.shortDesc}</p>

        <div class="dir-metrics-grid">
          <div class="dir-metric-cell">
            <span class="metric-label">Best</span>
            <span class="metric-value green">${algo.timeBest}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Average</span>
            <span class="metric-value yellow">${algo.timeAverage}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Worst</span>
            <span class="metric-value">${algo.timeWorst}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Space</span>
            <span class="metric-value">${algo.spaceComplexity}</span>
          </div>
        </div>

        <div class="dir-card-footer">
          <div class="dir-property-tags">
            <span class="dir-tag ${algo.stable ? 'tag-green' : 'tag-muted'}">${algo.stable ? '✓ Stable' : '✕ Unstable'}</span>
            <span class="dir-tag ${algo.inPlace ? 'tag-blue' : 'tag-muted'}">${algo.inPlace ? 'In-Place' : 'Out-of-Place'}</span>
          </div>
          <a href="/algorithms/${algo.slug}/" class="dir-explore-link">
            <span>Try ${algo.name}</span>
            <span>→</span>
          </a>
        </div>
      </div>
    `;
    }).join('');
  }
}

function bootDirectoryPage() {
  const directory = new DirectoryController();
  directory.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootDirectoryPage);
  } else {
    bootDirectoryPage();
  }
}
