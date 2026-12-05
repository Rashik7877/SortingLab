/**
 * Merge Sort (Divide and Conquer with Auxiliary Merge Tracking)
 */
import { OperationTracker } from '../js/operation-history.js';

export function mergeSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Merge Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const isOrdered = (a, b) => order === 'asc' ? a <= b : a >= b;

  function merge(left, mid, right) {
    tracker.range(left, right, 'merging', 
      `Merging subarrays [${left}..${mid}] and [${mid + 1}..${right}].`);

    const leftPart = tracker.currentArray.slice(left, mid + 1);
    const rightPart = tracker.currentArray.slice(mid + 1, right + 1);

    tracker.setAuxiliary({
      type: 'merge_partitions',
      leftRange: [left, mid],
      rightRange: [mid + 1, right],
      leftArray: [...leftPart],
      rightArray: [...rightPart],
      leftIndex: 0,
      rightIndex: 0
    }, `Extracted left subarray (${leftPart.join(', ')}) and right subarray (${rightPart.join(', ')}).`);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      tracker.comparisonCount++;
      const valL = leftPart[i];
      const valR = rightPart[j];
      const cmpMsg = `Comparing left partition element (${valL}) with right partition element (${valR}).`;

      tracker.custom('compare', {
        indices: [left + i, mid + 1 + j],
        values: [valL, valR],
        message: cmpMsg,
        auxiliary: {
          type: 'merge_partitions',
          leftRange: [left, mid],
          rightRange: [mid + 1, right],
          leftArray: [...leftPart],
          rightArray: [...rightPart],
          leftIndex: i,
          rightIndex: j
        },
        highlights: {
          [left + i]: 'comparing',
          [mid + 1 + j]: 'comparing'
        }
      });

      if (isOrdered(valL, valR)) {
        tracker.write(k, valL, 
          `Merged ${valL} from left subarray into index ${k}.`,
          { [k]: 'write' });
        i++;
      } else {
        tracker.write(k, valR, 
          `Merged ${valR} from right subarray into index ${k}.`,
          { [k]: 'write' });
        j++;
      }
      k++;
    }

    while (i < leftPart.length) {
      const valL = leftPart[i];
      tracker.auxiliaryState = {
        type: 'merge_partitions',
        leftRange: [left, mid],
        rightRange: [mid + 1, right],
        leftArray: [...leftPart],
        rightArray: [...rightPart],
        leftIndex: i,
        rightIndex: j
      };
      tracker.write(k, valL, 
        `Flushing remaining element ${valL} from left subarray into index ${k}.`,
        { [k]: 'write' });
      i++;
      k++;
    }

    while (j < rightPart.length) {
      const valR = rightPart[j];
      tracker.auxiliaryState = {
        type: 'merge_partitions',
        leftRange: [left, mid],
        rightRange: [mid + 1, right],
        leftArray: [...leftPart],
        rightArray: [...rightPart],
        leftIndex: i,
        rightIndex: j
      };
      tracker.write(k, valR, 
        `Flushing remaining element ${valR} from right subarray into index ${k}.`,
        { [k]: 'write' });
      j++;
      k++;
    }

    tracker.setAuxiliary(null, `Subarrays [${left}..${mid}] and [${mid + 1}..${right}] merged successfully.`);
  }

  function sortRange(left, right) {
    if (left >= right) return;

    const mid = left + Math.floor((right - left) / 2);

    tracker.range(left, mid, 'divide_left', `Splitting left branch [${left}..${mid}].`);
    sortRange(left, mid);

    tracker.range(mid + 1, right, 'divide_right', `Splitting right branch [${mid + 1}..${right}].`);
    sortRange(mid + 1, right);

    merge(left, mid, right);
  }

  sortRange(0, n - 1);
  tracker.complete('Merge Sort finished.');
  return tracker;
}
