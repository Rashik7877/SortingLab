/**
 * Quick Sort (Lomuto Partition with Median-of-Three Pivot & Tail-Call Optimization)
 */
import { OperationTracker } from '../js/operation-history.js';

export function quickSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Quick Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const shouldPrecedePivot = (val, pivotVal) => order === 'asc' ? val < pivotVal : val > pivotVal;

  function chooseMedianOfThreePivot(low, high) {
    if (high - low < 2) return;
    const mid = low + Math.floor((high - low) / 2);
    const a = tracker.currentArray[low];
    const b = tracker.currentArray[mid];
    const c = tracker.currentArray[high];

    // Find index of median value among (low, mid, high)
    let medianIdx = high;
    if ((a <= b && b <= c) || (c <= b && b <= a)) {
      medianIdx = mid;
    } else if ((b <= a && a <= c) || (c <= a && a <= b)) {
      medianIdx = low;
    }

    if (medianIdx !== high) {
      tracker.swap(medianIdx, high,
        `Median-of-three pivot selection: moved ${tracker.currentArray[medianIdx]} from index ${medianIdx} to pivot slot ${high}.`);
    }
  }

  function partition(low, high) {
    chooseMedianOfThreePivot(low, high);
    const pivotVal = tracker.currentArray[high];
    tracker.pivot(high, `Selected index ${high} (${pivotVal}) as partition pivot.`);

    let i = low - 1;

    for (let j = low; j < high; j++) {
      tracker.compare(j, high, 
        `Comparing index ${j} (${tracker.currentArray[j]}) against pivot (${pivotVal}) at index ${high}.`);

      if (shouldPrecedePivot(tracker.currentArray[j], pivotVal)) {
        i++;
        if (i !== j) {
          tracker.swap(i, j, 
            `${tracker.currentArray[j]} belongs before pivot. Swapped index ${i} (${tracker.currentArray[i]}) and index ${j} (${tracker.currentArray[j]}).`);
        }
      }
    }

    // Place pivot at its final partition index
    const pivotFinalIndex = i + 1;
    if (pivotFinalIndex !== high) {
      tracker.swap(pivotFinalIndex, high, 
        `Placed pivot ${pivotVal} into its final sorted position at index ${pivotFinalIndex}.`);
    }

    tracker.markSorted(pivotFinalIndex, `Pivot ${pivotVal} at index ${pivotFinalIndex} is now in its permanent sorted position.`);
    return pivotFinalIndex;
  }

  // Tail-call optimized recursion: always recurse into the smaller subarray first
  // so recursion depth is strictly bounded to O(log n).
  function sortRange(low, high) {
    while (low < high) {
      tracker.range(low, high, 'partition_range', `Partitioning range [${low}..${high}].`);
      const pi = partition(low, high);

      const leftSize = pi - low;
      const rightSize = high - pi;

      if (leftSize < rightSize) {
        if (low < pi - 1) {
          sortRange(low, pi - 1);
        } else if (low === pi - 1) {
          tracker.markSorted(low, `Single element at index ${low} (${tracker.currentArray[low]}) is sorted.`);
        }
        low = pi + 1;
      } else {
        if (pi + 1 < high) {
          sortRange(pi + 1, high);
        } else if (pi + 1 === high) {
          tracker.markSorted(high, `Single element at index ${high} (${tracker.currentArray[high]}) is sorted.`);
        }
        high = pi - 1;
      }
    }
    if (low === high) {
      tracker.markSorted(low, `Single element at index ${low} (${tracker.currentArray[low]}) is sorted.`);
    }
  }

  sortRange(0, n - 1);
  tracker.complete('Quick Sort finished.');
  return tracker;
}
