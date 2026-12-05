/**
 * Bucket Sort (Range Partitioning with Negative Value Support and Bucket Animation)
 */
import { OperationTracker } from '../js/operation-history.js';

export function bucketSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Bucket Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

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

  // Choose reasonable number of buckets (between 3 and 7)
  const bucketCount = Math.max(3, Math.min(6, Math.floor(Math.sqrt(n)) + 1));
  const buckets = Array.from({ length: bucketCount }, () => []);

  tracker.setAuxiliary({
    type: 'buckets',
    bucketCount,
    min,
    max,
    buckets: buckets.map(b => [...b])
  }, `Created ${bucketCount} buckets across range [${min}..${max}].`);

  // Distribute elements into buckets using overflow-safe half-scaled normalization
  const halfMin = min * 0.5;
  const halfRange = max * 0.5 - halfMin;
  for (let i = 0; i < n; i++) {
    const val = tracker.currentArray[i];
    const ratio = halfRange === 0 ? 0 : (val * 0.5 - halfMin) / halfRange;
    let bucketIdx = Math.floor(ratio * bucketCount);
    if (!Number.isFinite(bucketIdx) || bucketIdx < 0) bucketIdx = 0;
    if (bucketIdx >= bucketCount) bucketIdx = bucketCount - 1;

    buckets[bucketIdx].push(val);

    tracker.setAuxiliary({
      type: 'buckets',
      bucketCount,
      min,
      max,
      activeVal: val,
      activeBucket: bucketIdx,
      buckets: buckets.map(b => [...b])
    }, `Distributing element ${val} at index ${i} into Bucket ${bucketIdx}.`);
  }

  // Sort each bucket (using insertion sort)
  for (let b = 0; b < bucketCount; b++) {
    const bucket = buckets[b];
    tracker.setAuxiliary({
      type: 'buckets',
      bucketCount,
      activeBucket: b,
      buckets: buckets.map(b => [...b])
    }, `Sorting Bucket ${b} (${bucket.length} elements).`);

    // In-place insertion sort on bucket
    for (let i = 1; i < bucket.length; i++) {
      const key = bucket[i];
      let j = i - 1;
      while (j >= 0) {
        tracker.comparisonCount++;
        const shouldShift = order === 'asc' ? bucket[j] > key : bucket[j] < key;
        if (shouldShift) {
          bucket[j + 1] = bucket[j];
          j--;
        } else {
          break;
        }
      }
      bucket[j + 1] = key;
    }
  }

  // Concatenate buckets back into main array
  let writeIdx = 0;
  const bucketOrder = order === 'asc' 
    ? Array.from({ length: bucketCount }, (_, i) => i) 
    : Array.from({ length: bucketCount }, (_, i) => bucketCount - 1 - i);

  for (const b of bucketOrder) {
    for (const val of buckets[b]) {
      tracker.write(writeIdx, val, 
        `Writing element ${val} from Bucket ${b} to index ${writeIdx}.`,
        { [writeIdx]: 'write' });
      tracker.markSorted(writeIdx);
      writeIdx++;
    }
  }

  tracker.setAuxiliary(null, 'Bucket Sort finished.');
  tracker.complete('Bucket Sort completed.');
  return tracker;
}
