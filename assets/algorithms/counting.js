/**
 * Counting Sort (Non-Comparison Sort with Negative Value Offset & Frequency Array Visualization)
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

  const offset = -min;
  const range = max - min + 1;

  tracker.custom('range_found', {
    message: `Identified min = ${min}, max = ${max}. Frequency array range size = ${range} (offset = ${offset}).`,
    meta: { min, max, offset, range }
  });

  // Guard against unrealistic memory allocations for huge sparse ranges
  if (range > 1000) {
    tracker.custom('error', {
      message: `Value range [${min}..${max}] is too large for Counting Sort array allocation.`,
    });
    tracker.complete();
    return tracker;
  }

  const counts = new Array(range).fill(0);

  // 2. Tally frequencies
  for (let i = 0; i < n; i++) {
    const val = tracker.currentArray[i];
    const key = val + offset;
    counts[key]++;

    tracker.setAuxiliary({
      type: 'counting',
      min,
      max,
      offset,
      counts: [...counts],
      activeKey: key,
      activeVal: val
    }, `Counted value ${val} at index ${i}. Incrementing frequency at key ${key} to ${counts[key]}.`);
  }

  // 3. Compute cumulative counts for stable placement
  // For ascending: prefix sum from 0 to range - 1
  // For descending: suffix sum or inverse mapping
  if (order === 'asc') {
    for (let k = 1; k < range; k++) {
      counts[k] += counts[k - 1];
    }
  } else {
    for (let k = range - 2; k >= 0; k--) {
      counts[k] += counts[k + 1];
    }
  }

  tracker.setAuxiliary({
    type: 'cumulative_counting',
    min,
    max,
    offset,
    counts: [...counts],
    order
  }, `Computed cumulative counts to determine exact output positions.`);

  // 4. Place elements into output array
  const output = new Array(n);
  // Iterate in reverse to maintain stability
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
