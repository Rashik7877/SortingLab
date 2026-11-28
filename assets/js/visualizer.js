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
    const arr = event.arraySnapshot;
    const n = arr.length;
    const highlights = event.highlights || {};
    const sortedSet = new Set(event.sortedIndices || []);

    const birdObj = NATURE_BIRDS[this.selectedBird] || NATURE_BIRDS.duck;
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
