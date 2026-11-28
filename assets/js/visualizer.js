/**
 * SortingLab — Algorithm-Aware Dynamic Visualization Engine
 * Renders main array bars, semantic color states, and specialized auxiliary views
 * (Merge partitions, Counting frequency grid, Radix digit buckets, Heap tree, Tim runs).
 */

export class Visualizer {
  constructor(containerEl, auxiliaryContainerEl) {
    this.container = containerEl;
    this.auxContainer = auxiliaryContainerEl;
    this.currentBars = [];
  }

  /**
   * Render a snapshot of the array and auxiliary state from an operation event
   */
  render(event, algorithmId = 'bubble') {
    if (!event || !this.container) return;

    const arr = event.arraySnapshot;
    const n = arr.length;
    const highlights = event.highlights || {};
    const sortedSet = new Set(event.sortedIndices || []);

    // Calculate height range
    let minVal = Math.min(...arr);
    let maxVal = Math.max(...arr);

    // Ensure minVal and maxVal allow meaningful height calculation
    if (minVal === maxVal) {
      minVal = minVal > 0 ? 0 : minVal - 10;
      maxVal = maxVal + 10;
    }

    const range = maxVal - minVal;
    const baseHeight = 240; // Max bar height in pixels

    // Clear previous bars container
    this.container.innerHTML = '';
    this.currentBars = [];

    // Determine bar width and spacing based on element count
    const showValues = n <= 24;
    const showIndices = n <= 32;

    const barsWrapper = document.createElement('div');
    barsWrapper.className = 'visualizer-bars-wrapper';

    // Build bars
    for (let i = 0; i < n; i++) {
      const val = arr[i];
      // Normalize height between 12% and 98%
      const normalizedRatio = (val - minVal) / range;
      const heightPercent = Math.max(10, Math.round(normalizedRatio * 88 + 10));

      const barSlot = document.createElement('div');
      barSlot.className = 'bar-slot';
      barSlot.setAttribute('data-index', i);
      barSlot.setAttribute('title', `Index: ${i}, Value: ${val}`);

      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = `${heightPercent}%`;

      // Determine semantic color class
      // Priority: highlight from event > sorted > default
      let colorClass = 'bar-unprocessed'; // default blue

      if (highlights[i]) {
        const hType = highlights[i];
        if (hType === 'comparing') {
          colorClass = 'bar-comparing'; // yellow
        } else if (hType === 'swap') {
          colorClass = 'bar-swap'; // red
        } else if (hType === 'write') {
          colorClass = 'bar-write'; // orange-red
        } else if (hType === 'pivot') {
          colorClass = 'bar-pivot'; // purple
        } else if (hType === 'sorted') {
          colorClass = 'bar-sorted'; // green
        } else if (hType === 'auxiliary') {
          colorClass = 'bar-auxiliary'; // grey
        } else if (hType === 'range') {
          colorClass = 'bar-range'; // indigo
        }
      } else if (sortedSet.has(i)) {
        colorClass = 'bar-sorted';
      }

      bar.classList.add(colorClass);

      // Value label on top of or inside bar
      if (showValues) {
        const valLabel = document.createElement('span');
        valLabel.className = 'bar-value';
        valLabel.textContent = val;
        bar.appendChild(valLabel);
      }

      barSlot.appendChild(bar);

      // Index label below bar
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

    // Render algorithm-specific auxiliary workspace if available
    this.renderAuxiliaryWorkspace(event, algorithmId);
  }

  /**
   * Render specialized auxiliary data structure views
   */
  renderAuxiliaryWorkspace(event, algorithmId) {
    if (!this.auxContainer) return;

    const aux = event.auxiliary;
    const type = event.type;
    const meta = event.meta || {};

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
              <span class="partition-label">Left [${aux.leftRange[0]}..${aux.leftRange[1]}]:</span>
              <div class="partition-elements">
                ${aux.leftSubarray.map(v => `<span class="aux-pill">${v}</span>`).join('')}
              </div>
            </div>
            <div class="partition-box right-partition">
              <span class="partition-label">Right [${aux.rightRange[0]}..${aux.rightRange[1]}]:</span>
              <div class="partition-elements">
                ${aux.rightSubarray.map(v => `<span class="aux-pill">${v}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // 2. Counting Sort Frequency Array & Cumulative Counts
    if (aux && (aux.type === 'counting' || aux.type === 'cumulative_counting')) {
      this.auxContainer.style.display = 'block';
      const isCumulative = aux.type === 'cumulative_counting';
      this.auxContainer.innerHTML = `
        <div class="aux-panel counting-panel">
          <div class="aux-header">
            <span class="aux-title">${isCumulative ? 'Cumulative Count Array' : 'Frequency Count Array'}</span>
            <span class="aux-badge">Range [${aux.min}..${aux.max}] (Offset: ${aux.offset})</span>
          </div>
          <div class="counting-grid">
            ${aux.counts.map((cnt, idx) => {
              const actualVal = idx - aux.offset;
              const isActive = aux.activeKey === idx;
              return `
                <div class="counting-cell ${isActive ? 'active' : ''}">
                  <span class="cell-val">Val: ${actualVal}</span>
                  <span class="cell-count">${cnt}</span>
                  <span class="cell-key">Key: ${idx}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 3. Radix Sort Buckets (0-9)
    if (aux && aux.type === 'radix_buckets') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel radix-panel">
          <div class="aux-header">
            <span class="aux-title">Radix Buckets (0–9)</span>
            <span class="aux-badge">Current Digit Place: ${aux.digitPlace}s (${aux.group || 'Active'})</span>
          </div>
          <div class="radix-buckets-grid">
            ${aux.buckets.map((bItems, d) => {
              const isSelected = aux.currentDigit === d;
              return `
                <div class="radix-bucket ${isSelected ? 'active-bucket' : ''}">
                  <div class="bucket-header">Digit ${d}</div>
                  <div class="bucket-content">
                    ${bItems.length > 0 
                      ? bItems.map(item => `<span class="aux-pill">${item}</span>`).join('') 
                      : '<span class="empty-bucket">—</span>'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 4. Bucket Sort Buckets
    if (aux && aux.type === 'buckets') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel bucket-sort-panel">
          <div class="aux-header">
            <span class="aux-title">Partition Buckets</span>
            <span class="aux-badge">${aux.bucketCount} Buckets</span>
          </div>
          <div class="bucket-sort-grid">
            ${aux.buckets.map((items, bIdx) => {
              const isActive = aux.activeBucket === bIdx;
              return `
                <div class="bucket-box ${isActive ? 'active-bucket' : ''}">
                  <div class="bucket-header">Bucket ${bIdx}</div>
                  <div class="bucket-items">
                    ${items.length > 0 
                      ? items.map(val => `<span class="aux-pill">${val}</span>`).join('') 
                      : '<span class="empty-bucket">empty</span>'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    // 5. Tim Sort Runs & Merges
    if (aux && aux.type === 'tim_merge_runs') {
      this.auxContainer.style.display = 'block';
      this.auxContainer.innerHTML = `
        <div class="aux-panel tim-panel">
          <div class="aux-header">
            <span class="aux-title">Tim Sort Run Merging</span>
            <span class="aux-badge">Merging Adjacent Runs</span>
          </div>
          <div class="tim-runs-container">
            <div class="run-box">
              <span class="run-label">Run A [${aux.runA[0]}..${aux.runA[1]}]:</span>
              <div class="run-items">${aux.leftSubarray.map(v => `<span class="aux-pill">${v}</span>`).join('')}</div>
            </div>
            <div class="run-box">
              <span class="run-label">Run B [${aux.runB[0]}..${aux.runB[1]}]:</span>
              <div class="run-items">${aux.rightSubarray.map(v => `<span class="aux-pill">${v}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // 6. Heap Sort Tree Structure Hint
    if (algorithmId === 'heap') {
      const arr = event.arraySnapshot;
      if (arr.length <= 15) {
        this.auxContainer.style.display = 'block';
        this.auxContainer.innerHTML = this.buildHeapTreeHTML(arr, event.highlights);
        return;
      }
    }

    // Otherwise hide auxiliary panel
    this.auxContainer.style.display = 'none';
    this.auxContainer.innerHTML = '';
  }

  /**
   * Helper to render binary heap tree relations for small arrays
   */
  buildHeapTreeHTML(arr, highlights = {}) {
    let html = `
      <div class="aux-panel heap-panel">
        <div class="aux-header">
          <span class="aux-title">Binary Heap Tree Structure</span>
          <span class="aux-badge">Parent: ⌊(i-1)/2⌋ | Left: 2i+1 | Right: 2i+2</span>
        </div>
        <div class="heap-tree-nodes">
    `;

    for (let i = 0; i < Math.min(arr.length, 15); i++) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      const hasChildren = left < arr.length;
      const isHigh = highlights[i] ? `highlight-${highlights[i]}` : '';

      html += `
        <div class="heap-node-card ${isHigh}">
          <div class="node-badge">Node [${i}]</div>
          <div class="node-val">${arr[i]}</div>
          <div class="node-children">
            ${left < arr.length ? `<span>L: ${arr[left]} [${left}]</span>` : ''}
            ${right < arr.length ? `<span>R: ${arr[right]} [${right}]</span>` : ''}
          </div>
        </div>
      `;
    }

    html += `</div></div>`;
    return html;
  }
}
