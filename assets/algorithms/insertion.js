/**
 * Insertion Sort
 */
import { OperationTracker } from '../js/operation-history.js';

export function insertionSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Insertion Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const shouldShift = (element, key) => order === 'asc' ? element > key : element < key;

  tracker.markSorted(0, `First element (${tracker.currentArray[0]}) forms initial trivial sorted prefix.`);

  for (let i = 1; i < n; i++) {
    const key = tracker.currentArray[i];
    tracker.custom('pick_key', {
      indices: [i],
      values: [key],
      message: `Selected key = ${key} at index ${i} to insert into sorted prefix [0..${i - 1}].`,
      highlights: { [i]: 'pivot' }
    });

    let j = i - 1;
    while (j >= 0) {
      tracker.compare(j, j + 1, 
        `Comparing prefix element index ${j} (${tracker.currentArray[j]}) with key (${key}).`,
        [tracker.currentArray[j], key]);

      if (shouldShift(tracker.currentArray[j], key)) {
        // Shift tracker.currentArray[j] right to j + 1
        const shiftedVal = tracker.currentArray[j];
        tracker.write(j + 1, shiftedVal, 
          `Shifted ${shiftedVal} from index ${j} to index ${j + 1}.`,
          { [j]: 'auxiliary', [j + 1]: 'write' });
        j--;
      } else {
        tracker.custom('insert_found', {
          indices: [j],
          message: `${tracker.currentArray[j]} is not greater than key ${key}. Found insertion position at index ${j + 1}.`
        });
        break;
      }
    }

    if (j + 1 !== i) {
      tracker.write(j + 1, key, 
        `Inserted key ${key} into position ${j + 1}.`,
        { [j + 1]: 'pivot' });
    }

    // Indices 0 through i are sorted relative to each other
    for (let k = 0; k <= i; k++) {
      tracker.sortedIndices.add(k);
    }
    tracker.markSorted(Array.from({ length: i + 1 }, (_, k) => k), 
      `Subarray [0..${i}] is now sorted.`);
  }

  tracker.complete('Insertion Sort finished.');
  return tracker;
}
