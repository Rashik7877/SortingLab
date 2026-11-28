/**
 * Quick Sort (Lomuto Partition with Explicit Pivot Tracking)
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

  function partition(low, high) {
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

  function sortRange(low, high) {
    if (low < high) {
      tracker.range(low, high, 'partition_range', `Partitioning range [${low}..${high}].`);
      const pi = partition(low, high);

      sortRange(low, pi - 1);
      sortRange(pi + 1, high);
    } else if (low === high) {
      tracker.markSorted(low, `Single element at index ${low} (${tracker.currentArray[low]}) is sorted.`);
    }
  }

  sortRange(0, n - 1);
  tracker.complete('Quick Sort finished.');
  return tracker;
}
