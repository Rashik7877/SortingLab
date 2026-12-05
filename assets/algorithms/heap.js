/**
 * Heap Sort (Binary Heap with Visual Heapify and Extraction)
 */
import { OperationTracker } from '../js/operation-history.js';

export function heapSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Heap Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  // For ascending sort, we use a Max-Heap so the max element moves to the root and gets swapped to the end.
  // For descending sort, we use a Min-Heap.
  const isBetterThan = (candidate, root) => order === 'asc' ? candidate > root : candidate < root;
  const heapType = order === 'asc' ? 'Max-Heap' : 'Min-Heap';

  function heapify(size, rootIdx) {
    let current = rootIdx;
    while (true) {
      let extremumIdx = current;
      const left = 2 * current + 1;
      const right = 2 * current + 2;

      if (left < size) {
        tracker.compare(left, extremumIdx, 
          `Heapify: Comparing left child index ${left} (${tracker.currentArray[left]}) with root index ${extremumIdx} (${tracker.currentArray[extremumIdx]}).`);

        if (isBetterThan(tracker.currentArray[left], tracker.currentArray[extremumIdx])) {
          extremumIdx = left;
        }
      }

      if (right < size) {
        tracker.compare(right, extremumIdx, 
          `Heapify: Comparing right child index ${right} (${tracker.currentArray[right]}) with current extreme at index ${extremumIdx} (${tracker.currentArray[extremumIdx]}).`);

        if (isBetterThan(tracker.currentArray[right], tracker.currentArray[extremumIdx])) {
          extremumIdx = right;
        }
      }

      if (extremumIdx !== current) {
        tracker.swap(current, extremumIdx, 
          `Sift down: Swapped root index ${current} with child index ${extremumIdx} to maintain ${heapType} property.`);
        current = extremumIdx;
      } else {
        break;
      }
    }
  }

  // 1. Build initial heap
  tracker.custom('build_heap_start', {
    message: `Building initial ${heapType} across all ${n} elements.`,
    indices: Array.from({ length: n }, (_, i) => i)
  });

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  tracker.custom('build_heap_done', {
    message: `${heapType} construction complete. Root index 0 (${tracker.currentArray[0]}) holds the extremum element.`,
    indices: [0],
    highlights: { 0: 'pivot' }
  });

  // 2. Extract elements one by one from heap
  for (let i = n - 1; i > 0; i--) {
    tracker.swap(0, i, 
      `Extract root: Swapped current top element (${tracker.currentArray[0]}) at root index 0 with position index ${i}.`);
    
    tracker.markSorted(i, `Element ${tracker.currentArray[i]} at index ${i} is now in its final sorted position.`);

    // Heapify the reduced heap
    heapify(i, 0);
  }

  tracker.markSorted(0, `First element (${tracker.currentArray[0]}) is the final remaining sorted element.`);
  tracker.complete('Heap Sort finished.');
  return tracker;
}
