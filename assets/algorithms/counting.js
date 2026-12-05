/**
 * Counting Sort (Non-Comparison Sort with Negative Value Offset, Frequency Table Visualization, & Sparse Fallback)
 */
import { OperationTracker } from '../js/operation-history.js';

export function countingSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Counting Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  // 1. Find min and max to determine offset
  let min = tracker.currentArray[0];
  let max = tracker.currentArray[0];
  for (let i = 1; i < n; i++) {
    tracker.comparisonCount++;
    if (tracker.currentArray[i] < min) min = tracker.currentArray[i];
    if (tracker.currentArray[i] > max) max = tracker.currentArray[i];
  }

  if (min === max) {
    for (let i = 0; i < n; i++) tracker.markSorted(i);
    tracker.complete('All elements are identical; array is already sorted.');
    return tracker;
  }

  const offset = -min;
  const rangeBig = BigInt(Math.trunc(max)) - BigInt(Math.trunc(min)) + 1n;
  const useDenseArray = rangeBig <= 200000n && Number.isSafeInteger(max - min + 1);
  const range = useDenseArray ? Number(rangeBig) : -1;

  tracker.custom('range_found', {
    message: `Identified min = ${min}, max = ${max}. ${useDenseArray ? `Frequency array range size = ${range} (offset = ${offset}).` : 'Range is sparse; using key-indexed frequency table.'}`,
    meta: { min, max, offset, range: useDenseArray ? range : rangeBig.toString() }
  });

  if (!useDenseArray) {
    // Sparse coordinate-compressed frequency counting for extreme/sparse integer ranges
    const freqMap = new Map();
    for (let i = 0; i < n; i++) {
      const val = tracker.currentArray[i];
      freqMap.set(val, (freqMap.get(val) || 0) + 1);
      tracker.setAuxiliary({
        type: 'counting_summary',
        minVal: min,
        maxVal: max,
        activeVal: val,
        distinctCount: freqMap.size
      }, `Counted sparse key ${val} at index ${i} (frequency: ${freqMap.get(val)}).`);
    }

    const sortedKeys = Array.from(freqMap.keys()).sort((a, b) => order === 'asc' ? a - b : b - a);
    const startIdxMap = new Map();
    let running = 0;
    for (const k of sortedKeys) {
      running += freqMap.get(k);
      startIdxMap.set(k, running);
    }

    const output = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      const val = tracker.currentArray[i];
      const destIdx = startIdxMap.get(val) - 1;
      startIdxMap.set(val, destIdx);
      output[destIdx] = val;

      tracker.custom('place_auxiliary', {
        indices: [i],
        values: [val],
        message: `Placing element ${val} from index ${i} into output slot ${destIdx}.`,
        meta: { destIdx, val },
        highlights: { [i]: 'pivot' }
      });
    }

    for (let i = 0; i < n; i++) {
      tracker.write(i, output[i],
        `Writing sorted element ${output[i]} into index ${i}.`,
        { [i]: 'write' });
      tracker.markSorted(i);
    }

    tracker.setAuxiliary(null, 'Counting Sort finished.');
    tracker.complete('Counting Sort completed.');
    return tracker;
  }

  const counts = new Int32Array(range);
  const attachVisualCounts = range <= 64;

  // 2. Tally frequencies
  for (let i = 0; i < n; i++) {
    const val = tracker.currentArray[i];
    const key = val + offset;
    counts[key]++;

    if (attachVisualCounts) {
      tracker.setAuxiliary({
        type: 'counting',
        minVal: min,
        maxVal: max,
        offset,
        counts: Array.from(counts),
        activeCountIndex: key,
        activeVal: val
      }, `Counted value ${val} at index ${i}. Incrementing frequency at key ${key} to ${counts[key]}.`);
    } else {
      tracker.setAuxiliary({
        type: 'counting_summary',
        minVal: min,
        maxVal: max,
        range,
        activeVal: val
      }, `Counted value ${val} at index ${i}. Frequency at offset ${key} is ${counts[key]}.`);
    }
  }

  // 3. Compute cumulative counts for stable placement
  if (order === 'asc') {
    for (let k = 1; k < range; k++) {
      counts[k] += counts[k - 1];
    }
  } else {
    for (let k = range - 2; k >= 0; k--) {
      counts[k] += counts[k + 1];
    }
  }

  if (attachVisualCounts) {
    tracker.setAuxiliary({
      type: 'counting',
      minVal: min,
      maxVal: max,
      offset,
      counts: Array.from(counts),
      activeCountIndex: -1,
      order
    }, `Computed cumulative counts to determine exact output positions.`);
  }

  // 4. Place elements into output array (reverse iteration preserves stability)
  const output = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const val = tracker.currentArray[i];
    const key = val + offset;
    const destIdx = --counts[key];
    output[destIdx] = val;

    tracker.custom('place_auxiliary', {
      indices: [i],
      values: [val],
      message: `Placing element ${val} from index ${i} into output slot ${destIdx}.`,
      meta: { destIdx, val },
      highlights: { [i]: 'pivot' }
    });
  }

  // 5. Write back into original array
  for (let i = 0; i < n; i++) {
    tracker.write(i, output[i], 
      `Writing sorted element ${output[i]} into index ${i}.`,
      { [i]: 'write' });
    tracker.markSorted(i);
  }

  tracker.setAuxiliary(null, 'Counting Sort finished.');
  tracker.complete('Counting Sort completed.');
  return tracker;
}
