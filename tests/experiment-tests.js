/**
 * SortingLab — Sorting Experiment Engine Automated Tests
 * Verifies all 12 instrumented runners across random, sorted, reverse, and nearly-sorted inputs,
 * array immutability, N=5000 scalability, and timing summaries.
 */

import assert from 'assert';
import {
  generateExperimentArray,
  INSTRUMENTED_RUNNERS,
  runExperimentForAlgorithm,
  runFullExperiment,
  analyzeExperimentResults
} from '../assets/js/experiment-engine.js';
import { COMPLEXITY_DATA } from '../assets/js/complexity.js';

console.log('=== RUNNING SORTING EXPERIMENT LAB TESTS ===\n');

const ALGO_IDS = Object.keys(INSTRUMENTED_RUNNERS);
assert.strictEqual(ALGO_IDS.length, 12, 'All 12 algorithms present in INSTRUMENTED_RUNNERS');

// 1. Verify correctness and immutability across all 12 algorithms & all 4 patterns at N = 100
for (const pattern of ['random', 'sorted', 'reverse', 'nearly-sorted']) {
  const base = generateExperimentArray(100, pattern);
  const frozenCopy = Object.freeze([...base]);
  const expected = [...base].sort((a, b) => a - b);

  for (const id of ALGO_IDS) {
    const res = runExperimentForAlgorithm(id, frozenCopy, 3);
    assert.deepStrictEqual(res.sorted, expected, `${id} failed sorting on N=100 (${pattern})`);
    assert.deepStrictEqual(Array.from(frozenCopy), base, `${id} mutated input array`);
    assert.ok(res.comparisons >= 0 && res.swaps >= 0 && res.writes >= 0, `${id} counts must be non-negative`);
    assert.ok(res.timing.minMs <= res.timing.medianMs && res.timing.medianMs <= res.timing.maxMs, `${id} timing summary invalid`);
  }
}
console.log('✓ All 12 algorithms verified across random, sorted, reverse, and nearly-sorted (N = 100)');

// 2. Verify N = 5,000 full experiment runs fast & accurately
const exp5k = runFullExperiment(['insertion', 'merge', 'quick', 'heap', 'radix', 'tim'], 5000, 'random');
assert.strictEqual(exp5k.size, 5000);
const expected5k = [...exp5k.results[0].sorted];
assert.ok(expected5k.every((v, i) => i === 0 || expected5k[i - 1] <= v), 'N=5000 result is sorted');
for (const r of exp5k.results) {
  assert.deepStrictEqual(r.sorted, expected5k, `${r.algoId} N=5000 output matches`);
}
const summary = analyzeExperimentResults(exp5k, COMPLEXITY_DATA);
assert.ok(summary.includes('5,000') && summary.includes('random'), 'Experiment analysis text generated');
console.log('✓ N = 5,000 multi-algorithm experiment verified cleanly');

console.log('\n🎉 ALL EXPERIMENT LAB TESTS PASSED!');
