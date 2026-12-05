/**
 * Cocktail Shaker Sort (Bidirectional Bubble Sort)
 */
import { OperationTracker } from '../js/operation-history.js';

export function cocktailSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Cocktail Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const isOutOfOrder = (a, b) => order === 'asc' ? a > b : a < b;
  let start = 0;
  let end = n - 1;
  let swapped = true;

  while (swapped) {
    swapped = false;

    // Forward pass: move largest to the right
    tracker.custom('direction_forward', {
      message: `Forward pass from index ${start} to ${end}.`,
      indices: [start, end]
    });

    for (let i = start; i < end; i++) {
      tracker.compare(i, i + 1, 
        `Forward pass: Comparing index ${i} (${tracker.currentArray[i]}) and index ${i + 1} (${tracker.currentArray[i + 1]}).`);

      if (isOutOfOrder(tracker.currentArray[i], tracker.currentArray[i + 1])) {
        tracker.swap(i, i + 1, 
          `Forward pass: Swapped index ${i} (${tracker.currentArray[i]}) and index ${i + 1} (${tracker.currentArray[i + 1]}).`);
        swapped = true;
      }
    }

    tracker.markSorted(end, `Element at index ${end} (${tracker.currentArray[end]}) is in its final position.`);
    end--;

    if (!swapped) {
      break;
    }

    swapped = false;

    // Backward pass: move smallest to the left
    tracker.custom('direction_backward', {
      message: `Backward pass from index ${end} down to ${start}.`,
      indices: [end, start]
    });

    for (let i = end - 1; i >= start; i--) {
      tracker.compare(i, i + 1, 
        `Backward pass: Comparing index ${i} (${tracker.currentArray[i]}) and index ${i + 1} (${tracker.currentArray[i + 1]}).`);

      if (isOutOfOrder(tracker.currentArray[i], tracker.currentArray[i + 1])) {
        tracker.swap(i, i + 1, 
          `Backward pass: Swapped index ${i} (${tracker.currentArray[i]}) and index ${i + 1} (${tracker.currentArray[i + 1]}).`);
        swapped = true;
      }
    }

    tracker.markSorted(start, `Element at index ${start} (${tracker.currentArray[start]}) is in its final position.`);
    start++;

    if (start >= end) {
      break;
    }
  }

  tracker.complete('Cocktail Sort finished.');
  return tracker;
}
