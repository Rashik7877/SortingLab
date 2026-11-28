/**
 * SortingLab — Comparison Engine & Independence Test Suite
 */

import { ALGORITHMS } from '../assets/algorithms/index.js';

console.log('=== RUNNING COMPARISON & INDEPENDENCE TESTS ===\n');

let totalPassed = 0;
let totalFailed = 0;

const baseInput = [45, 12, 89, 2, 33, 10, 56, 21];

// 1. Verify that running multiple algorithms on copies leaves original pristine
const original = Object.freeze([...baseInput]);

const selectedAlgos = ['bubble', 'quick', 'merge', 'heap'];
const results = [];

for (const id of selectedAlgos) {
  const algo = ALGORITHMS[id];
  const inputCopy = [...original];

  const t0 = performance.now();
  const tracker = algo.sort(inputCopy, 'asc');
  const t1 = performance.now();

  results.push({
    id,
    name: algo.name,
    elapsedMs: t1 - t0,
    stats: {
      comparisons: tracker.comparisonCount,
      swaps: tracker.swapCount,
      writes: tracker.writeCount,
      totalOperations: tracker.events.length
    },
    final: tracker.getFinalArray()
  });
}

// Check that original wasn't mutated
if (JSON.stringify(original) === JSON.stringify(baseInput)) {
  console.log('[PASS] Original input remained completely unmodified across all runs.');
  totalPassed++;
} else {
  console.error('[FAIL] Original input was mutated!');
  totalFailed++;
}

// Check that all algorithms sorted correctly
let allSortedCorrectly = true;
const expectedSorted = [...baseInput].sort((a, b) => a - b);
for (const res of results) {
  if (JSON.stringify(res.final) !== JSON.stringify(expectedSorted)) {
    allSortedCorrectly = false;
    console.error(`[FAIL] ${res.name} produced incorrect sorted result:`, res.final);
  }
}

if (allSortedCorrectly) {
  console.log('[PASS] All compared algorithms yielded the identical valid sorted result.');
  totalPassed++;
} else {
  totalFailed++;
}

// Check that metrics are reasonable numbers
let metricsValid = true;
for (const res of results) {
  if (res.stats.comparisons < 0 || res.stats.writes < 0 || res.elapsedMs < 0) {
    metricsValid = false;
    console.error(`[FAIL] Invalid metrics for ${res.name}:`, res.stats);
  }
}

if (metricsValid) {
  console.log('[PASS] All metrics are verified non-negative numbers.');
  totalPassed++;
} else {
  totalFailed++;
}

console.log('\n==================================================');
console.log(`COMPARISON TEST SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log('==================================================');

if (totalFailed > 0) process.exit(1);
