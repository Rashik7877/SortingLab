/**
 * SortingLab — Operation History & Tracking System
 * 
 * Records structured, immutable operations during algorithm execution.
 * Allows deterministic forward and backward stepping with exact state reconstruction.
 */

export const OperationType = {
  START: 'start',
  COMPARE: 'compare',
  SWAP: 'swap',
  WRITE: 'write',
  PIVOT: 'pivot',
  PARTITION: 'partition',
  MERGE: 'merge',
  MARK_SORTED: 'mark_sorted',
  RANGE_START: 'range_start',
  RANGE_END: 'range_end',
  AUXILIARY_WRITE: 'auxiliary_write',
  BUCKET_DISTRIBUTE: 'bucket_distribute',
  BUCKET_COLLECT: 'bucket_collect',
  COUNT_INCREMENT: 'count_increment',
  RUN_DETECT: 'run_detect',
  COMPLETE: 'complete'
};

export class OperationTracker {
  constructor(initialArray, algorithmName = '', order = 'asc') {
    this.originalArray = Object.freeze([...initialArray]);
    this.currentArray = [...initialArray];
    this.algorithmName = algorithmName;
    this.order = order;
    this.events = [];
    
    // Auxiliary state container for algorithms that use extra memory (Merge, Counting, Radix, Bucket, Tim)
    this.auxiliaryState = null;
    
    // Set of currently known sorted indices
    this.sortedIndices = new Set();

    // Statistics counters
    this.comparisonCount = 0;
    this.swapCount = 0;
    this.writeCount = 0;

    // Record initial step
    this._recordInitialState();
  }

  _recordInitialState() {
    this.events.push({
      step: 0,
      type: OperationType.START,
      indices: [],
      values: [],
      message: `Initial array ready for ${this.algorithmName || 'sorting'}.`,
      arraySnapshot: [...this.currentArray],
      auxiliary: null,
      sortedIndices: [],
      highlights: {},
      stats: {
        comparisons: 0,
        swaps: 0,
        writes: 0
      }
    });
  }

  /**
   * Helper to push an event with snapshot
   */
  _pushEvent(type, details = {}) {
    const step = this.events.length;
    const indices = details.indices ? [...details.indices] : [];
    const values = details.values ? [...details.values] : indices.map(i => this.currentArray[i]);
    
    // Compute highlights map: index -> color class
    const highlights = details.highlights || {};

    const event = {
      step,
      type,
      indices,
      values,
      message: details.message || '',
      arraySnapshot: [...this.currentArray],
      auxiliary: details.auxiliary !== undefined 
        ? JSON.parse(JSON.stringify(details.auxiliary)) 
        : (this.auxiliaryState ? JSON.parse(JSON.stringify(this.auxiliaryState)) : null),
      sortedIndices: Array.from(this.sortedIndices),
      highlights,
      meta: details.meta || {},
      stats: {
        comparisons: this.comparisonCount,
        swaps: this.swapCount,
        writes: this.writeCount
      }
    };

    this.events.push(event);
    return event;
  }

  /**
   * Record comparison of elements at index i and index j
   */
  compare(i, j, customMessage = null, customValues = null) {
    this.comparisonCount++;
    const valA = this.currentArray[i];
    const valB = this.currentArray[j];
    const values = Array.isArray(customValues) && customValues.length === 2
      ? [...customValues]
      : [valA, valB];
    
    const message = customMessage || 
      `Comparing index ${i} (${values[0]}) and index ${j} (${values[1]}).`;

    return this._pushEvent(OperationType.COMPARE, {
      indices: [i, j],
      values,
      message,
      highlights: {
        [i]: 'comparing',
        [j]: 'comparing'
      }
    });
  }

  /**
   * Record swap between index i and index j
   */
  swap(i, j, customMessage = null) {
    this.swapCount++;
    this.writeCount += 2; // Swapping involves 2 writes
    const valA = this.currentArray[i];
    const valB = this.currentArray[j];

    // Perform mutation on currentArray
    this.currentArray[i] = valB;
    this.currentArray[j] = valA;

    const message = customMessage || 
      `Swapped index ${i} (${valA}) with index ${j} (${valB}).`;

    return this._pushEvent(OperationType.SWAP, {
      indices: [i, j],
      values: [valB, valA],
      message,
      highlights: {
        [i]: 'swap',
        [j]: 'swap'
      }
    });
  }

  /**
   * Record overwriting index i with value
   */
  write(i, value, customMessage = null, extraHighlights = {}) {
    this.writeCount++;
    const oldValue = this.currentArray[i];
    this.currentArray[i] = value;

    const message = customMessage || 
      `Writing value ${value} to index ${i} (previous: ${oldValue}).`;

    return this._pushEvent(OperationType.WRITE, {
      indices: [i],
      values: [value],
      message,
      highlights: {
        [i]: 'write',
        ...extraHighlights
      }
    });
  }

  /**
   * Set or highlight a pivot element
   */
  pivot(index, customMessage = null) {
    const val = this.currentArray[index];
    const message = customMessage || `Selected index ${index} (${val}) as pivot.`;

    return this._pushEvent(OperationType.PIVOT, {
      indices: [index],
      values: [val],
      message,
      highlights: {
        [index]: 'pivot'
      }
    });
  }

  /**
   * Mark one or more indices as definitively sorted
   */
  markSorted(indices, customMessage = null) {
    const arrIndices = Array.isArray(indices) ? indices : [indices];
    for (const idx of arrIndices) {
      if (idx >= 0 && idx < this.currentArray.length) {
        this.sortedIndices.add(idx);
      }
    }

    const message = customMessage || 
      `Element(s) at [${arrIndices.join(', ')}] confirmed in final sorted position.`;

    const highlights = {};
    for (const idx of arrIndices) {
      highlights[idx] = 'sorted';
    }

    return this._pushEvent(OperationType.MARK_SORTED, {
      indices: arrIndices,
      values: arrIndices.map(i => this.currentArray[i]),
      message,
      highlights
    });
  }

  /**
   * Active range indicator (for Merge, Quick, Shell, Tim)
   */
  range(start, end, label = '', customMessage = null) {
    const message = customMessage || `Focusing on subarray range [${start}..${end}] ${label ? `(${label})` : ''}.`;
    const highlights = {};
    for (let k = start; k <= end; k++) {
      highlights[k] = 'range';
    }

    return this._pushEvent(OperationType.RANGE_START, {
      indices: [start, end],
      values: [],
      message,
      highlights,
      meta: { rangeStart: start, rangeEnd: end, label }
    });
  }

  /**
   * Auxiliary data update (for visual auxiliary display)
   */
  setAuxiliary(auxData, message = 'Updated auxiliary storage.') {
    this.auxiliaryState = auxData;
    return this._pushEvent(OperationType.AUXILIARY_WRITE, {
      indices: [],
      values: [],
      message,
      auxiliary: auxData
    });
  }

  /**
   * Custom event for algorithm-specific steps
   */
  custom(type, details) {
    return this._pushEvent(type, details);
  }

  /**
   * Mark execution complete
   */
  complete(customMessage = null) {
    // Mark all indices sorted
    for (let i = 0; i < this.currentArray.length; i++) {
      this.sortedIndices.add(i);
    }

    const message = customMessage || 
      `Sorting completed successfully! Total comparisons: ${this.comparisonCount}, Swaps: ${this.swapCount}, Writes: ${this.writeCount}.`;

    return this._pushEvent(OperationType.COMPLETE, {
      indices: Array.from({ length: this.currentArray.length }, (_, i) => i),
      values: [...this.currentArray],
      message,
      highlights: Object.fromEntries(this.currentArray.map((_, i) => [i, 'sorted']))
    });
  }

  getEvents() {
    return this.events;
  }

  getTotalSteps() {
    return this.events.length;
  }

  getFinalArray() {
    return [...this.currentArray];
  }
}
