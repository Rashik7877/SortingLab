/**
 * Bubble Sort (Optimized with Early-Exit)
 */
import { OperationTracker } from '../js/operation-history.js';

export function bubbleSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Bubble Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const isOutOfOrder = (a, b) => order === 'asc' ? a > b : a < b;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      tracker.compare(j, j + 1, 
        `Comparing index ${j} (${tracker.currentArray[j]}) and index ${j + 1} (${tracker.currentArray[j + 1]}).`);

      if (isOutOfOrder(tracker.currentArray[j], tracker.currentArray[j + 1])) {
        tracker.swap(j, j + 1, 
          `${tracker.currentArray[j]} is out of order with ${tracker.currentArray[j + 1]}. Swapped index ${j} and ${j + 1}.`);
        swapped = true;
      }
    }

    // Element at n - 1 - i is now at its final position
    tracker.markSorted(n - 1 - i, 
      `Pass ${i + 1} complete. Element ${tracker.currentArray[n - 1 - i]} at index ${n - 1 - i} is in its final sorted position.`);

    // Early exit optimization
    if (!swapped) {
      tracker.custom('early_exit', {
        message: 'No swaps occurred during this pass. The array is already completely sorted (Early Exit triggered).',
        indices: []
      });
      break;
    }
  }

  tracker.complete('Bubble Sort finished.');
  return tracker;
}
