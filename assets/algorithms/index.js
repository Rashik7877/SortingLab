/**
 * SortingLab — Algorithm Registry
 */
import { bubbleSort } from './bubble.js';
import { selectionSort } from './selection.js';
import { insertionSort } from './insertion.js';
import { mergeSort } from './merge.js';
import { quickSort } from './quick.js';
import { heapSort } from './heap.js';
import { shellSort } from './shell.js';
import { countingSort } from './counting.js';
import { radixSort } from './radix.js';
import { bucketSort } from './bucket.js';
import { cocktailSort } from './cocktail.js';
import { timSort } from './tim.js';

export const ALGORITHMS = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    category: 'Exchange Sort',
    sort: bubbleSort
  },
  selection: {
    id: 'selection',
    name: 'Selection Sort',
    category: 'Selection Sort',
    sort: selectionSort
  },
  insertion: {
    id: 'insertion',
    name: 'Insertion Sort',
    category: 'Insertion Sort',
    sort: insertionSort
  },
  merge: {
    id: 'merge',
    name: 'Merge Sort',
    category: 'Divide and Conquer',
    sort: mergeSort
  },
  quick: {
    id: 'quick',
    name: 'Quick Sort',
    category: 'Divide and Conquer',
    sort: quickSort
  },
  heap: {
    id: 'heap',
    name: 'Heap Sort',
    category: 'Selection Sort (Tree)',
    sort: heapSort
  },
  shell: {
    id: 'shell',
    name: 'Shell Sort',
    category: 'Diminishing Increment Sort',
    sort: shellSort
  },
  counting: {
    id: 'counting',
    name: 'Counting Sort',
    category: 'Distribution Sort (Non-comparison)',
    sort: countingSort
  },
  radix: {
    id: 'radix',
    name: 'Radix Sort',
    category: 'Distribution Sort (Non-comparison)',
    sort: radixSort
  },
  bucket: {
    id: 'bucket',
    name: 'Bucket Sort',
    category: 'Distribution Sort',
    sort: bucketSort
  },
  cocktail: {
    id: 'cocktail',
    name: 'Cocktail Sort',
    category: 'Exchange Sort',
    sort: cocktailSort
  },
  tim: {
    id: 'tim',
    name: 'Tim Sort',
    category: 'Hybrid Sort',
    sort: timSort
  }
};

export function getAlgorithm(id) {
  return ALGORITHMS[id] || ALGORITHMS.bubble;
}

export function getAllAlgorithms() {
  return Object.values(ALGORITHMS);
}
