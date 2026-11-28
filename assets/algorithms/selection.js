/**
 * Selection Sort
 */
import { OperationTracker } from '../js/operation-history.js';

export function selectionSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Selection Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const isBetter = (candidate, currentBest) => order === 'asc' ? candidate < currentBest : candidate > currentBest;
  const label = order === 'asc' ? 'minimum' : 'maximum';

  for (let i = 0; i < n - 1; i++) {
    let bestIdx = i;
    tracker.custom('selection_start', {
      indices: [i],
      message: `Pass ${i + 1}: Initialized current ${label} candidate as index ${i} (${tracker.currentArray[i]}).`,
      highlights: { [i]: 'pivot' }
    });

    for (let j = i + 1; j < n; j++) {
      tracker.compare(j, bestIdx, 
        `Scanning: Comparing index ${j} (${tracker.currentArray[j]}) against current ${label} at index ${bestIdx} (${tracker.currentArray[bestIdx]}).`);

      if (isBetter(tracker.currentArray[j], tracker.currentArray[bestIdx])) {
        bestIdx = j;
        tracker.custom('new_extremum', {
          indices: [bestIdx],
          message: `Found new ${label}: index ${bestIdx} (${tracker.currentArray[bestIdx]}).`,
          highlights: { [bestIdx]: 'pivot' }
        });
      }
    }

    if (bestIdx !== i) {
      tracker.swap(i, bestIdx, 
        `Swapped current ${label} (${tracker.currentArray[bestIdx]}) at index ${bestIdx} into sorted position at index ${i}.`);
    } else {
      tracker.custom('in_place', {
        indices: [i],
        message: `Index ${i} (${tracker.currentArray[i]}) is already the correct ${label}. No swap needed.`,
        highlights: { [i]: 'sorted' }
      });
    }

    tracker.markSorted(i, `Index ${i} (${tracker.currentArray[i]}) is now sorted.`);
  }

  tracker.complete('Selection Sort finished.');
  return tracker;
}
