/**
 * Radix Sort (LSD Base-10 with BigInt Safe Arithmetic, Signed Handling & Stability)
 */
import { OperationTracker } from '../js/operation-history.js';

export function radixSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Radix Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  // Separate negatives and non-negatives to preserve numerical correctness and stability
  const negatives = [];
  const nonNegatives = [];

  for (let i = 0; i < n; i++) {
    const val = tracker.currentArray[i];
    const mag = BigInt(Math.trunc(val));
    if (val < 0) {
      negatives.push({ mag: -mag, originalVal: val, origIdx: i });
    } else {
      nonNegatives.push({ mag, originalVal: val, origIdx: i });
    }
  }

  tracker.custom('radix_partition', {
    message: `Separated ${negatives.length} negative values and ${nonNegatives.length} non-negative values for digit processing.`,
    meta: { negCount: negatives.length, posCount: nonNegatives.length }
  });

  /**
   * LSD radix sort on BigInt magnitudes.
   * Collects buckets 0..9 for ascending magnitude, or 9..0 for descending magnitude
   * so that equal-magnitude keys always preserve their original relative order (strict stability).
   */
  function lsdRadix(list, isNegativeGroup = false, descendingMagnitude = false) {
    if (list.length <= 1) return list;

    let maxMag = list[0].mag;
    for (let i = 1; i < list.length; i++) {
      if (list[i].mag > maxMag) maxMag = list[i].mag;
    }

    let exp = 1n;
    let pass = 1;

    while (maxMag / exp > 0n) {
      const buckets = Array.from({ length: 10 }, () => []);

      tracker.setAuxiliary({
        type: 'buckets',
        digitPass: pass,
        digitPlace: exp.toString(),
        group: isNegativeGroup ? 'negative' : 'positive',
        activeBucket: -1,
        buckets: buckets.map(b => [...b])
      }, `Pass ${pass} (place ${exp.toString()}): Initializing 10 digit buckets for ${isNegativeGroup ? 'negative' : 'non-negative'} values.`);

      // Distribute into buckets
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const digit = Number((item.mag / exp) % 10n);
        buckets[digit].push(item);

        tracker.setAuxiliary({
          type: 'buckets',
          digitPass: pass,
          digitPlace: exp.toString(),
          currentVal: item.originalVal,
          activeBucket: digit,
          buckets: buckets.map(b => b.map(x => x.originalVal))
        }, `Distributing ${item.originalVal} into bucket [${digit}] (digit ${digit} at place ${exp.toString()}).`);
      }

      // Collect from buckets in order that preserves relative order of equal keys
      let idx = 0;
      if (descendingMagnitude) {
        for (let d = 9; d >= 0; d--) {
          for (const item of buckets[d]) {
            list[idx++] = item;
          }
        }
      } else {
        for (let d = 0; d < 10; d++) {
          for (const item of buckets[d]) {
            list[idx++] = item;
          }
        }
      }

      exp *= 10n;
      pass++;
    }

    return list;
  }

  if (order === 'asc') {
    // Ascending: negatives need descending magnitude (-50 before -20 before -5), positives ascending magnitude
    lsdRadix(negatives, true, true);
    lsdRadix(nonNegatives, false, false);
  } else {
    // Descending: positives need descending magnitude, negatives ascending magnitude (-5 before -20 before -50)
    lsdRadix(nonNegatives, false, true);
    lsdRadix(negatives, true, false);
  }

  // Recombine without reversing so equal elements retain original input order
  const combined = order === 'asc'
    ? [...negatives.map(x => x.originalVal), ...nonNegatives.map(x => x.originalVal)]
    : [...nonNegatives.map(x => x.originalVal), ...negatives.map(x => x.originalVal)];

  // Write sorted elements back into the main array
  for (let i = 0; i < n; i++) {
    tracker.write(i, combined[i], 
      `Writing Radix-sorted element ${combined[i]} to index ${i}.`,
      { [i]: 'write' });
    tracker.markSorted(i);
  }

  tracker.setAuxiliary(null, 'Radix Sort finished.');
  tracker.complete('Radix Sort finished.');
  return tracker;
}
