/**
 * Tim Sort (Genuine Hybrid: Natural Run Identification, Run Extension via Insertion Sort, and Run Merging)
 */
import { OperationTracker } from '../js/operation-history.js';

export function timSort(arr, order = 'asc') {
  const tracker = new OperationTracker(arr, 'Tim Sort', order);
  const n = tracker.currentArray.length;
  if (n <= 1) {
    tracker.complete();
    return tracker;
  }

  const isOrdered = (a, b) => order === 'asc' ? a <= b : a >= b;
  const isStrictlyReverse = (a, b) => order === 'asc' ? a > b : a < b;
  const shouldShift = (element, key) => order === 'asc' ? element > key : element < key;

  // Compute adaptive minRun size suitable for visual exploration
  // For standard TimSort it's between 32 and 64, but for N <= 100 we choose 4 to 16
  function calculateMinRun(len) {
    if (len <= 8) return Math.max(2, Math.floor(len / 2));
    let r = 0;
    let nVal = len;
    while (nVal >= 16) {
      r |= (nVal & 1);
      nVal >>= 1;
    }
    return Math.max(4, nVal + r);
  }

  const minRun = calculateMinRun(n);
  tracker.custom('timsort_init', {
    message: `Initialized Tim Sort with calculated minRun size = ${minRun}.`,
    meta: { minRun }
  });

  // Insertion sort on a slice [start..end]
  function insertionSortSlice(start, end) {
    for (let i = start + 1; i <= end; i++) {
      const key = tracker.currentArray[i];
      let j = i - 1;

      while (j >= start) {
        tracker.compare(j, j + 1, 
          `Run extension: Comparing index ${j} (${tracker.currentArray[j]}) with key (${key}).`);

        if (shouldShift(tracker.currentArray[j], key)) {
          const shiftedVal = tracker.currentArray[j];
          tracker.write(j + 1, shiftedVal, 
            `Shifted ${shiftedVal} from index ${j} to ${j + 1}.`,
            { [j]: 'auxiliary', [j + 1]: 'write' });
          j--;
        } else {
          break;
        }
      }

      if (j + 1 !== i) {
        tracker.write(j + 1, key, 
          `Inserted key ${key} into position ${j + 1}.`,
          { [j + 1]: 'pivot' });
      }
    }
  }

  // Merging two adjacent runs: runA [startA, startA + lenA - 1] and runB [startB, startB + lenB - 1]
  function mergeRuns(startA, lenA, startB, lenB) {
    const leftPart = tracker.currentArray.slice(startA, startA + lenA);
    const rightPart = tracker.currentArray.slice(startB, startB + lenB);

    tracker.range(startA, startB + lenB - 1, 'tim_merge', 
      `Merging Run A [${startA}..${startA + lenA - 1}] and Run B [${startB}..${startB + lenB - 1}].`);

    tracker.setAuxiliary({
      type: 'tim_merge_runs',
      runA: [startA, startA + lenA - 1],
      runB: [startB, startB + lenB - 1],
      leftSubarray: [...leftPart],
      rightSubarray: [...rightPart]
    }, `Extracted Run A and Run B for merging.`);

    let i = 0;
    let j = 0;
    let k = startA;

    while (i < leftPart.length && j < rightPart.length) {
      tracker.comparisonCount++;
      const valL = leftPart[i];
      const valR = rightPart[j];

      tracker.custom('compare', {
        indices: [startA + i, startB + j],
        values: [valL, valR],
        message: `Merging runs: Comparing ${valL} and ${valR}.`,
        highlights: {
          [startA + i]: 'comparing',
          [startB + j]: 'comparing'
        }
      });

      if (isOrdered(valL, valR)) {
        tracker.write(k, valL, `Merged ${valL} into index ${k}.`, { [k]: 'write' });
        i++;
      } else {
        tracker.write(k, valR, `Merged ${valR} into index ${k}.`, { [k]: 'write' });
        j++;
      }
      k++;
    }

    while (i < leftPart.length) {
      const valL = leftPart[i];
      tracker.write(k, valL, `Flushed remaining element ${valL} into index ${k}.`, { [k]: 'write' });
      i++;
      k++;
    }

    while (j < rightPart.length) {
      const valR = rightPart[j];
      tracker.write(k, valR, `Flushed remaining element ${valR} into index ${k}.`, { [k]: 'write' });
      j++;
      k++;
    }

    tracker.setAuxiliary(null, `Merged runs into range [${startA}..${startB + lenB - 1}].`);
  }

  // 1. Identify natural runs and extend short runs
  const runs = []; // Array of { start, len }
  let i = 0;

  while (i < n) {
    let runStart = i;
    let runLen = 1;

    if (i < n - 1) {
      tracker.compare(i, i + 1, `Inspecting natural run start at index ${i}.`);
      if (isStrictlyReverse(tracker.currentArray[i], tracker.currentArray[i + 1])) {
        // Strictly descending natural run -> reverse it
        while (i < n - 1 && isStrictlyReverse(tracker.currentArray[i], tracker.currentArray[i + 1])) {
          runLen++;
          i++;
        }
        // Reverse descending run in-place
        let left = runStart;
        let right = runStart + runLen - 1;
        while (left < right) {
          tracker.swap(left, right, `Reversing descending run element at ${left} and ${right}.`);
          left++;
          right--;
        }
      } else {
        // Natural ascending/ordered run
        while (i < n - 1 && isOrdered(tracker.currentArray[i], tracker.currentArray[i + 1])) {
          runLen++;
          i++;
        }
      }
    }

    // Extend short run to minRun if needed
    if (runLen < minRun && runStart + runLen < n) {
      const targetEnd = Math.min(n - 1, runStart + minRun - 1);
      tracker.custom('extend_run', {
        indices: [runStart, targetEnd],
        message: `Extending short run (${runLen} elements) up to minRun (${targetEnd - runStart + 1} elements) using Insertion Sort.`,
        highlights: { [runStart]: 'pivot', [targetEnd]: 'pivot' }
      });

      insertionSortSlice(runStart, targetEnd);
      runLen = targetEnd - runStart + 1;
      i = targetEnd;
    }

    runs.push({ start: runStart, len: runLen });
    tracker.custom('run_detected', {
      indices: [runStart, runStart + runLen - 1],
      message: `Formed Run [${runStart}..${runStart + runLen - 1}] of length ${runLen}.`,
      meta: { runStart, runLen }
    });

    i++;
  }

  // 2. Merge runs on the stack until one run remains
  while (runs.length > 1) {
    const runB = runs.pop();
    const runA = runs.pop();
    mergeRuns(runA.start, runA.len, runB.start, runB.len);
    runs.push({ start: runA.start, len: runA.len + runB.len });
  }

  for (let k = 0; k < n; k++) {
    tracker.markSorted(k);
  }

  tracker.complete('Tim Sort completed.');
  return tracker;
}
