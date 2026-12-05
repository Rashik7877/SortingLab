/**
 * Shell Sort (Gapped Insertion Sort using Knuth Gap Sequence)
 * 
 * Gap sequence: h = 3*h + 1 (1, 4, 13, 40, 121, ...)
 * Decrements: h = Math.floor(h / 3) until h = 1.
 */
import { OperationTracker } from '../js/operation-history.js';

export function shellSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Shell Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const shouldShift = (element, key) => order === 'asc' ? element > key : element < key;

  // Compute largest Knuth gap < Math.floor(n / 3) (strictly < n)
  let gap = 1;
  while (gap < Math.floor(n / 3)) {
    gap = gap * 3 + 1;
  }

  while (gap >= 1) {
    tracker.custom('gap_phase', {
      message: `Starting Shell Sort phase with Knuth gap = ${gap}.`,
      meta: { gap }
    });

    for (let i = gap; i < n; i++) {
      const temp = tracker.currentArray[i];
      let j = i;

      tracker.custom('shell_pick', {
        indices: [i],
        values: [temp],
        message: `Evaluating element index ${i} (${temp}) with gap ${gap}.`,
        highlights: { [i]: 'pivot' }
      });

      while (j >= gap) {
        tracker.compare(j - gap, j, 
          `Comparing index ${j - gap} (${tracker.currentArray[j - gap]}) with key (${temp}) spaced by gap ${gap}.`,
          [tracker.currentArray[j - gap], temp]);

        if (shouldShift(tracker.currentArray[j - gap], temp)) {
          const shiftedVal = tracker.currentArray[j - gap];
          tracker.write(j, shiftedVal, 
            `Shifted ${shiftedVal} from index ${j - gap} forward by gap ${gap} to index ${j}.`,
            { [j - gap]: 'auxiliary', [j]: 'write' });
          j -= gap;
        } else {
          break;
        }
      }

      if (j !== i) {
        tracker.write(j, temp, 
          `Placed stored element ${temp} into gap-sorted index ${j}.`,
          { [j]: 'pivot' });
      }
    }

    gap = Math.floor(gap / 3);
  }

  // Mark all sorted
  for (let i = 0; i < n; i++) {
    tracker.markSorted(i);
  }
  tracker.complete('Shell Sort finished.');
  return tracker;
}
