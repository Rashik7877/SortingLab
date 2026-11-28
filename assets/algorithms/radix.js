/**
 * Radix Sort (LSD Base-10 with Negative and Positive Integer Handling)
 */
import { OperationTracker } from '../js/operation-history.js';

export function radixSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Radix Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  // Separate negatives and non-negatives to preserve numerical correctness
  const negatives = [];
  const nonNegatives = [];

  for (let i = 0; i < n; i++) {
    const val = tracker.currentArray[i];
    if (val < 0) {
      negatives.push({ val: Math.abs(val), originalVal: val, origIdx: i });
    } else {
      nonNegatives.push({ val, originalVal: val, origIdx: i });
    }
  }

  tracker.custom('radix_partition', {
    message: `Separated ${negatives.length} negative values and ${nonNegatives.length} non-negative values for digit processing.`,
    meta: { negCount: negatives.length, posCount: nonNegatives.length }
  });

  // Helper LSD radix on positive integers
  function lsdRadix(list, isNegativeGroup = false) {
    if (list.length <= 1) return list;

    let maxVal = Math.max(...list.map(item => item.val));
    let exp = 1;

    while (Math.floor(maxVal / exp) > 0) {
      const buckets = Array.from({ length: 10 }, () => []);
      
      tracker.setAuxiliary({
        type: 'radix_buckets',
        digitPlace: exp,
        group: isNegativeGroup ? 'negative' : 'positive',
        buckets: buckets.map(b => [...b])
      }, `Processing digit place ${exp} (${isNegativeGroup ? 'Negative values' : 'Non-negative values'}).`);

      // Distribute into buckets
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const digit = Math.floor(item.val / exp) % 10;
        buckets[digit].push(item);

        tracker.setAuxiliary({
          type: 'radix_buckets',
          digitPlace: exp,
          currentVal: item.originalVal,
          currentDigit: digit,
          buckets: buckets.map(b => b.map(x => x.originalVal))
        }, `Distributing ${item.originalVal} into bucket [${digit}] based on digit ${digit}.`);
      }

      // Collect from buckets
      let idx = 0;
      for (let d = 0; d < 10; d++) {
        for (const item of buckets[d]) {
          list[idx++] = item;
        }
      }

      exp *= 10;
    }

    return list;
  }

  // Sort both groups by magnitude
  lsdRadix(nonNegatives, false);
  lsdRadix(negatives, true);

  // Recombine based on order
  let combined = [];
  if (order === 'asc') {
    // Negatives in descending absolute value = ascending negative values (e.g. -50, -20, -5)
    for (let i = negatives.length - 1; i >= 0; i--) {
      combined.push(negatives[i].originalVal);
    }
    for (let i = 0; i < nonNegatives.length; i++) {
      combined.push(nonNegatives[i].originalVal);
    }
  } else {
    // Descending: positives descending, then negatives ascending in absolute value (-5, -20, -50)
    for (let i = nonNegatives.length - 1; i >= 0; i--) {
      combined.push(nonNegatives[i].originalVal);
    }
    for (let i = 0; i < negatives.length; i++) {
      combined.push(negatives[i].originalVal);
    }
  }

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
