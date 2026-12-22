import { mergeSort } from '../algorithms/merge.js';

// A search probe inspects one entry. A merge decision inspects the two
// current heads. Giving each a cost of one is a model, not a time estimate.
export function searchCosts(values, targets, batches) {
  const trace = mergeSort(values);
  const sorted = trace.currentArray;
  const searches = targets.map(target => {
    const linear = [];
    for (const value of values) {
      linear.push(value);
      if (value === target) break;
    }

    const binary = [];
    let low = 0;
    let high = sorted.length - 1;
    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      const value = sorted[mid];
      binary.push(value);
      if (value === target) break;
      if (value < target) low = mid + 1;
      else high = mid - 1;
    }
    return { target, linear, binary, found: binary.at(-1) === target };
  });

  const scan = searches.reduce((n, row) => n + row.linear.length, 0);
  const lookup = searches.reduce((n, row) => n + row.binary.length, 0);
  const setup = trace.comparisonCount;
  const saved = scan - lookup;
  return {
    sorted, searches, setup, scan, lookup,
    scanTotal: scan * batches,
    binaryTotal: setup + lookup * batches,
    firstWin: saved > 0 ? Math.floor(setup / saved) + 1 : null
  };
}

export function readIntegers(raw, min, max) {
  const parts = raw.split(',').map(x => x.trim());
  if (parts.length < min || parts.length > max ||
      parts.some(x => !/^-?\d+$/.test(x) || Math.abs(Number(x)) > 99999)) return null;
  return parts.map(Number);
}
