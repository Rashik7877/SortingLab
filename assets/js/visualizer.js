/**
 * SortingLab — NatureView Dynamic Visualization Engine
 * 
 * NatureView is the premier visualization mode:
 * Uniform bird species (Duck, Dove, Eagle, Owl, Parrot, Penguin, Flamingo)
 * perched on proportional pedestals with distinct state animations and readable values.
 * 
 * One bird species is randomly selected for each new visualization session or fresh array.
 * Every element in that visualization uses the exact same bird without mixing.
 * The bird remains consistent throughout step-by-step navigation (Next / Previous Step).
 */

export const NATURE_BIRDS = {
  duck: { id: 'duck', name: 'Duck', emoji: '🦆' },
  dove: { id: 'dove', name: 'Dove', emoji: '🕊️' },
  eagle: { id: 'eagle', name: 'Eagle', emoji: '🦅' },
  owl: { id: 'owl', name: 'Owl', emoji: '🦉' },
  parrot: { id: 'parrot', name: 'Parrot', emoji: '🦜' },
  penguin: { id: 'penguin', name: 'Penguin', emoji: '🐧' },
  flamingo: { id: 'flamingo', name: 'Flamingo', emoji: '🦩' },
  // Backward compatibility aliases
  bird: { id: 'bird', name: 'Bird', emoji: '🐦' },
  swan: { id: 'swan', name: 'Swan', emoji: '🦢' }
};

export const BIRD_SPECIES = NATURE_BIRDS;

export const PRIMARY_BIRD_KEYS = ['duck', 'dove', 'eagle', 'owl', 'parrot', 'penguin', 'flamingo'];

export class Visualizer {
  constructor(containerEl, auxiliaryContainerEl) {
    this.container = containerEl;
    this.auxContainer = auxiliaryContainerEl;
    this.currentBars = [];

    // NatureView is the exclusive visualization mode
    this.mode = 'natureview';

    // Random bird selection for new visualization session
    this.selectedBird = this.selectRandomBird();

    // Cache last rendered event for re-renders
    this.lastEvent = null;
    this.lastAlgoId = 'bubble';
  }

  /**
   * Selects a random bird species from the 7 NatureView birds
   * @returns {string}
   */
  selectRandomBird() {
    const chosen = PRIMARY_BIRD_KEYS[Math.floor(Math.random() * PRIMARY_BIRD_KEYS.length)];
    this.selectedBird = chosen;
    return chosen;
  }

  /**
   * Generates a new random bird selection for a fresh array or new run
   */
  selectNewRandomBird() {
    return this.selectRandomBird();
  }

  setMode(mode) {
    // NatureView is the only mode, accept calls gracefully
    this.mode = 'natureview';
    this.reRender();
  }

  getMode() {
    return 'natureview';
  }

  setBirdSpecies(speciesId) {
    if (!NATURE_BIRDS[speciesId]) return;
    this.selectedBird = speciesId;
    this.reRender();
  }

  getBirdSpecies() {
    return this.selectedBird;
  }

  getBirdInfo() {
    return NATURE_BIRDS[this.selectedBird] || NATURE_BIRDS.duck;
  }

  reRender() {
    if (this.lastEvent) {
      this.render(this.lastEvent, this.lastAlgoId);
    }
  }

  /**
   * Main render dispatch — renders NatureView and auxiliary workspace
   */
  render(event, algorithmId = 'bubble') {
    if (!event || !this.container) return;

    this.lastEvent = event;
    this.lastAlgoId = algorithmId;

    this.renderNatureView(event, algorithmId);
    this.renderAuxiliaryWorkspace(event, algorithmId);
  }

  /**
   * Backwards-compatible alias for tests that call renderBarMode
   */
  renderBarMode(event, algorithmId = 'bubble') {
    this.renderNatureView(event, algorithmId);
  }

  /**
   * Backwards-compatible alias for tests that call renderBirdMode
   */
  renderBirdMode(event, algorithmId = 'bubble') {
    this.renderNatureView(event, algorithmId);
  }

  /**
   * NatureView Visualization Mode — Uniform Species Across the Entire Array
   */
  renderNatureView(event, algorithmId) {
    const arr = event.arraySnapshot || [];
    const n = arr.length;
    const highlights = event.highlights || {};
    const sortedSet = new Set(event.sortedIndices || []);

    const birdObj = NATURE_BIRDS[this.selectedBird] || NATURE_BIRDS.duck;
    const birdEmoji = birdObj.emoji;
    const birdName = birdObj.name;
    const previousScroll = this.container.querySelector?.('.visualizer-birds-wrapper')?.scrollLeft || 0;

    this.container.innerHTML = '';
    this.currentBars = [];

    if (n === 0) {
      const empty = document.createElement('div');
      empty.className = 'visualizer-empty-state';
      empty.textContent = 'Array is empty (0 elements).';
      this.container.appendChild(empty);
      return;
    }

    let minVal = Math.min(...arr);
    let maxVal = Math.max(...arr);

    if (minVal === maxVal) {
      minVal = minVal > 0 ? 0 : minVal - 10;
      maxVal = maxVal + 10;
    }

    const range = maxVal - minVal;

    const showIndices = n <= 36;

    const wrapper = document.createElement('div');
    wrapper.className = 'visualizer-birds-wrapper';

    // Scale emoji and pedestal size dynamically with count
    let birdFontSize = '38px';
    let slotMaxWidth = '68px';
    if (n > 24) {
      birdFontSize = '22px';
      slotMaxWidth = '32px';
    } else if (n > 14) {
      birdFontSize = '28px';
      slotMaxWidth = '44px';
    } else if (n <= 8) {
      birdFontSize = '42px';
      slotMaxWidth = '78px';
    }

    for (let i = 0; i < n; i++) {
      const val = arr[i];
      const normalizedRatio = (val - minVal) / range;
      // Proportional pedestal height: 12% to 75%
      const pedestalHeight = Math.max(10, Math.round(normalizedRatio * 65 + 10));

      let stateClass = 'bird-state-unprocessed';
      let pedestalColorClass = 'bar-unprocessed';

      if (highlights[i]) {
        const hType = highlights[i];
        if (hType === 'comparing') {
          stateClass = 'bird-state-comparing';
          pedestalColorClass = 'bar-comparing';
        } else if (hType === 'swap') {
          stateClass = 'bird-state-swap';
          pedestalColorClass = 'bar-swap';
        } else if (hType === 'write') {
          stateClass = 'bird-state-write';
          pedestalColorClass = 'bar-write';
        } else if (hType === 'pivot') {
          stateClass = 'bird-state-pivot';
          pedestalColorClass = 'bar-pivot';
        } else if (hType === 'sorted') {
          stateClass = 'bird-state-sorted';
          pedestalColorClass = 'bar-sorted';
        } else if (hType === 'auxiliary') {
          stateClass = 'bird-state-auxiliary';
          pedestalColorClass = 'bar-auxiliary';
        }
      } else if (sortedSet.has(i)) {
        stateClass = 'bird-state-sorted';
        pedestalColorClass = 'bar-sorted';
      }

      const slot = document.createElement('div');
      slot.className = `bird-slot ${stateClass} bar-slot`;
      slot.setAttribute('data-index', i);
      slot.setAttribute('aria-label', 'Index ' + i + ', value ' + val + ', ' + stateClass.slice(11));
      slot.setAttribute('role', 'img');
      slot.setAttribute('title', `Index ${i}: ${birdName} [Value: ${val}]`);
      slot.style.maxWidth = slotMaxWidth;

      slot.innerHTML = `
        <div class="bird-perch-column">
          <div class="bird-avatar-group">
            <span class="bird-emoji" style="font-size: ${birdFontSize};">${birdEmoji}</span>
            <span class="bird-value-pill">${val}</span>
          </div>
          <div class="bird-pedestal-stem ${pedestalColorClass}" style="height: ${pedestalHeight}%;"></div>
        </div>
        ${showIndices ? `<span class="bar-index">${i}</span>` : ''}
      `;

      wrapper.appendChild(slot);
      this.currentBars.push(slot);
    }

    this.container.appendChild(wrapper);
    wrapper.scrollLeft = previousScroll;
    const active = wrapper.querySelector?.('.bird-state-write,.bird-state-pivot,.bird-state-swap,.bird-state-comparing');
    if (active && wrapper.scrollWidth > wrapper.clientWidth) {
      const rect = active.getBoundingClientRect();
      const bounds = wrapper.getBoundingClientRect();
      if (rect.left < bounds.left || rect.right > bounds.right) {
        wrapper.scrollLeft += rect.left - bounds.left - (bounds.width - rect.width) / 2;
      }
    }
  }

  /**
   * Render specialized auxiliary data structure views
   */
  renderAuxiliaryWorkspace(event, algorithmId) {
    if (!this.auxContainer) return;

    const aux = event.auxiliary;

    // 1. Merge Sort & Tim Sort Subarray Partitions
    if (aux && (aux.type === 'merge_partitions' || aux.type === 'tim_merge_runs')) {
      const leftArr = aux.leftArray || aux.leftSubarray || [];
      const rightArr = aux.rightArray || aux.rightSubarray || [];
      const leftRange = aux.leftRange || aux.runA || [0, Math.max(0, leftArr.length - 1)];
      const rightRange = aux.rightRange || aux.runB || [0, Math.max(0, rightArr.length - 1)];
      const isTim = aux.type === 'tim_merge_runs';

      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel merge-panel">
          <div class="aux-header">
            <span class="aux-title">${isTim ? 'Tim Sort Run Merge' : 'Merge Subarrays'}</span>
            <span class="aux-badge">Active Range: [${leftRange[0]}..${rightRange[1]}]</span>
          </div>
          <div class="merge-partitions-container">
            <div class="partition-box left-partition">
              <span class="partition-label">${isTim ? 'Run A Buffer:' : 'Left Buffer:'}</span>
              <div class="partition-items">
                ${leftArr.map((v, idx) => `
                  <span class="aux-pill ${idx === aux.leftIndex ? 'active-left' : ''}">${v}</span>
                `).join('')}
              </div>
            </div>
            <div class="partition-divider">⟷</div>
            <div class="partition-box right-partition">
              <span class="partition-label">${isTim ? 'Run B Buffer:' : 'Right Buffer:'}</span>
              <div class="partition-items">
                ${rightArr.map((v, idx) => `
                  <span class="aux-pill ${idx === aux.rightIndex ? 'active-right' : ''}">${v}</span>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // 2. Counting Sort Frequency Grid
    if (aux && (aux.type === 'counting' || aux.type === 'cumulative_counting')) {
      const minVal = aux.minVal !== undefined ? aux.minVal : aux.min;
      const maxVal = aux.maxVal !== undefined ? aux.maxVal : aux.max;
      const activeIdx = aux.activeCountIndex !== undefined ? aux.activeCountIndex : aux.activeKey;
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel counting-panel">
          <div class="aux-header">
            <span class="aux-title">${aux.type === 'cumulative_counting' || aux.order ? 'Cumulative Prefix Table' : 'Auxiliary Frequency Table'} (Offset: ${-minVal})</span>
            <span class="aux-badge">Range [${minVal}..${maxVal}] (Size ${aux.counts.length})</span>
          </div>
          <div class="counting-grid">
            ${aux.counts.map((count, idx) => `
              <div class="count-cell ${idx === activeIdx ? 'active-cell' : ''}">
                <span class="count-key">${idx + minVal}</span>
                <span class="count-val">${count}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 2b. Counting Sort Sparse / Large-Range Summary
    if (aux && aux.type === 'counting_summary') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel counting-panel">
          <div class="aux-header">
            <span class="aux-title">Sparse Key-Frequency Table</span>
            <span class="aux-badge">Domain [${aux.minVal}..${aux.maxVal}]</span>
          </div>
          <div class="aux-summary-note">Active key: <strong>${aux.activeVal}</strong> · Tracking distinct keys in auxiliary frequency storage.</div>
        </div>
      `;
      return;
    }

    // 3. Radix & Bucket Sort Buckets
    if (aux && (aux.type === 'buckets' || aux.type === 'radix_buckets')) {
      const passLabel = aux.digitPass || aux.digitPlace || 1;
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel bucket-panel">
          <div class="aux-header">
            <span class="aux-title">${algorithmId === 'radix' ? `Radix LSD Buckets (Digit Pass: ${passLabel})` : 'Distribution Buckets'}</span>
            <span class="aux-badge">${aux.buckets.length} Buckets</span>
          </div>
          <div class="bucket-container">
            ${aux.buckets.map((b, idx) => `
              <div class="bucket-col ${idx === aux.activeBucket ? 'active-bucket' : ''}">
                <span class="bucket-label">[${idx}]</span>
                <div class="bucket-items">
                  ${b.length === 0 ? '<span class="empty-dash">—</span>' : b.map(v => `<span class="bucket-item">${v}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      return;
    }

    // Default: hide auxiliary container if not applicable
    this.auxContainer.style.display = 'none';
  }
}
