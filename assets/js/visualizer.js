/**
 * SortingLab — Algorithm-Aware Dynamic Visualization Engine
 * 
 * Supports two distinct, high-fidelity rendering modes:
 * 1. Traditional Bar Mode: Proportional bars with semantic color highlights.
 * 2. Bird Mode: Uniform bird species across the entire array (Duck, Dove, Bird, Swan, Parrot)
 *    perched on proportional pedestals with distinct state animations and readable values.
 * 
 * Changing bird species or switching modes preserves exact algorithm state, steps, and highlights.
 */

export const BIRD_SPECIES = {
  duck: { id: 'duck', name: 'Duck', emoji: '🦆' },
  dove: { id: 'dove', name: 'Dove', emoji: '🕊️' },
  bird: { id: 'bird', name: 'Bird', emoji: '🐦' },
  swan: { id: 'swan', name: 'Swan', emoji: '🦢' },
  parrot: { id: 'parrot', name: 'Parrot', emoji: '🦜' }
};

export class Visualizer {
  constructor(containerEl, auxiliaryContainerEl) {
    this.container = containerEl;
    this.auxContainer = auxiliaryContainerEl;
    this.currentBars = [];

    // Visualization mode: 'bar' or 'bird' (persisted in localStorage)
    const savedMode = localStorage.getItem('sortinglab_vis_mode');
    this.mode = savedMode === 'bird' ? 'bird' : 'bar';

    // Bird species: 'duck', 'dove', 'bird', 'swan', 'parrot'
    const savedBird = localStorage.getItem('sortinglab_bird_species');
    this.selectedBird = BIRD_SPECIES[savedBird] ? savedBird : 'dove';

    // Cache last rendered event for instantaneous mode/bird toggling
    this.lastEvent = null;
    this.lastAlgoId = 'bubble';
  }

  setMode(mode) {
    if (mode !== 'bar' && mode !== 'bird') return;
    this.mode = mode;
    try {
      localStorage.setItem('sortinglab_vis_mode', mode);
    } catch (_) {}
    this.reRender();
  }

  getMode() {
    return this.mode;
  }

  setBirdSpecies(speciesId) {
    if (!BIRD_SPECIES[speciesId]) return;
    this.selectedBird = speciesId;
    try {
      localStorage.setItem('sortinglab_bird_species', speciesId);
    } catch (_) {}
    this.reRender();
  }

  getBirdSpecies() {
    return this.selectedBird;
  }

  reRender() {
    if (this.lastEvent) {
      this.render(this.lastEvent, this.lastAlgoId);
    }
  }

  /**
   * Main render dispatch: chooses Bar Mode or Bird Mode
   */
  render(event, algorithmId = 'bubble') {
    if (!event || !this.container) return;

    this.lastEvent = event;
    this.lastAlgoId = algorithmId;

    if (this.mode === 'bird') {
      this.renderBirdMode(event, algorithmId);
    } else {
      this.renderBarMode(event, algorithmId);
    }

    // Render auxiliary data structures (merge partitions, count array, radix buckets, etc.)
    this.renderAuxiliaryWorkspace(event, algorithmId);
  }

  /**
   * Traditional Bar Visualization Mode
   */
  renderBarMode(event, algorithmId) {
    const arr = event.arraySnapshot;
    const n = arr.length;
    const highlights = event.highlights || {};
    const sortedSet = new Set(event.sortedIndices || []);

    let minVal = Math.min(...arr);
    let maxVal = Math.max(...arr);

    if (minVal === maxVal) {
      minVal = minVal > 0 ? 0 : minVal - 10;
      maxVal = maxVal + 10;
    }

    const range = maxVal - minVal;

    this.container.innerHTML = '';
    this.currentBars = [];

    const showValues = n <= 32;
    const showIndices = n <= 36;

    const barsWrapper = document.createElement('div');
    barsWrapper.className = 'visualizer-bars-wrapper';

    for (let i = 0; i < n; i++) {
      const val = arr[i];
      const normalizedRatio = (val - minVal) / range;
      const heightPercent = Math.max(10, Math.round(normalizedRatio * 86 + 10));

      const barSlot = document.createElement('div');
      barSlot.className = 'bar-slot';
      barSlot.setAttribute('data-index', i);
      barSlot.setAttribute('title', `Index ${i}: Value ${val}`);

      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = `${heightPercent}%`;

      // Determine semantic color class
      let colorClass = 'bar-unprocessed';

      if (highlights[i]) {
        const hType = highlights[i];
        if (hType === 'comparing') {
          colorClass = 'bar-comparing';
        } else if (hType === 'swap') {
          colorClass = 'bar-swap';
        } else if (hType === 'write') {
          colorClass = 'bar-write';
        } else if (hType === 'pivot') {
          colorClass = 'bar-pivot';
        } else if (hType === 'sorted') {
          colorClass = 'bar-sorted';
        } else if (hType === 'auxiliary') {
          colorClass = 'bar-auxiliary';
        } else if (hType === 'range') {
          colorClass = 'bar-range';
        }
      } else if (sortedSet.has(i)) {
        colorClass = 'bar-sorted';
      }

      bar.classList.add(colorClass);

      if (showValues) {
        const valLabel = document.createElement('span');
        valLabel.className = 'bar-value';
        valLabel.textContent = val;
        bar.appendChild(valLabel);
      }

      barSlot.appendChild(bar);

      if (showIndices) {
        const idxLabel = document.createElement('span');
        idxLabel.className = 'bar-index';
        idxLabel.textContent = i;
        barSlot.appendChild(idxLabel);
      }

      barsWrapper.appendChild(barSlot);
      this.currentBars.push(bar);
    }

    this.container.appendChild(barsWrapper);
  }

  /**
   * Bird Visualization Mode — Uniform Species Across the Entire Array
   */
  renderBirdMode(event, algorithmId) {
    const arr = event.arraySnapshot;
    const n = arr.length;
    const highlights = event.highlights || {};
    const sortedSet = new Set(event.sortedIndices || []);

    const birdObj = BIRD_SPECIES[this.selectedBird] || BIRD_SPECIES.dove;
    const birdEmoji = birdObj.emoji;
    const birdName = birdObj.name;

    let minVal = Math.min(...arr);
    let maxVal = Math.max(...arr);

    if (minVal === maxVal) {
      minVal = minVal > 0 ? 0 : minVal - 10;
      maxVal = maxVal + 10;
    }

    const range = maxVal - minVal;

    this.container.innerHTML = '';
    this.currentBars = [];

    const showIndices = n <= 36;

    const wrapper = document.createElement('div');
    wrapper.className = 'visualizer-birds-wrapper';

    // Scale emoji size dynamically with count
    let birdFontSize = '36px';
    let slotMaxWidth = '58px';
    if (n > 24) {
      birdFontSize = '22px';
      slotMaxWidth = '32px';
    } else if (n > 14) {
      birdFontSize = '28px';
      slotMaxWidth = '42px';
    }

    for (let i = 0; i < n; i++) {
      const val = arr[i];
      const normalizedRatio = (val - minVal) / range;
      // Proportional pedestal height: 10% to 75%
      const pedestalHeight = Math.max(8, Math.round(normalizedRatio * 65 + 8));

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
      slot.className = `bird-slot ${stateClass}`;
      slot.setAttribute('data-index', i);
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
  }

  /**
   * Render specialized auxiliary data structure views
   */
  renderAuxiliaryWorkspace(event, algorithmId) {
    if (!this.auxContainer) return;

    const aux = event.auxiliary;

    // 1. Merge Sort Subarray Partitions
    if (aux && aux.type === 'merge_partitions') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel merge-panel">
          <div class="aux-header">
            <span class="aux-title">Merge Subarrays</span>
            <span class="aux-badge">Active Range: [${aux.leftRange[0]}..${aux.rightRange[1]}]</span>
          </div>
          <div class="merge-partitions-container">
            <div class="partition-box left-partition">
              <span class="partition-label">Left Buffer:</span>
              <div class="partition-items">
                ${aux.leftArray.map((v, idx) => `
                  <span class="aux-pill ${idx === aux.leftIndex ? 'active-left' : ''}">${v}</span>
                `).join('')}
              </div>
            </div>
            <div class="partition-divider">⟷</div>
            <div class="partition-box right-partition">
              <span class="partition-label">Right Buffer:</span>
              <div class="partition-items">
                ${aux.rightArray.map((v, idx) => `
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
    if (aux && aux.type === 'counting') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel counting-panel">
          <div class="aux-header">
            <span class="aux-title">Auxiliary Frequency Table (Offset: ${aux.minVal})</span>
            <span class="aux-badge">Range [${aux.minVal}..${aux.maxVal}] (Size ${aux.counts.length})</span>
          </div>
          <div class="counting-grid">
            ${aux.counts.map((count, idx) => `
              <div class="count-cell ${idx === aux.activeCountIndex ? 'active-cell' : ''}">
                <span class="count-key">${idx + aux.minVal}</span>
                <span class="count-val">${count}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 3. Radix & Bucket Sort Buckets
    if (aux && aux.type === 'buckets') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel bucket-panel">
          <div class="aux-header">
            <span class="aux-title">${algorithmId === 'radix' ? `Radix LSD Buckets (Digit Pass: ${aux.digitPass || 1})` : 'Distribution Buckets'}</span>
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
