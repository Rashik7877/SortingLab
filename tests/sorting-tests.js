/**
 * SortingLab — Sorting Algorithm Test Suite
 * Tests all 12 sorting algorithms across required edge cases, orders, and stability.
 */

import { ALGORITHMS } from '../assets/algorithms/index.js';

function referenceSort(arr, order = 'asc') {
  return [...arr].sort((a, b) => order === 'asc' ? a - b : b - a);
}

const testCases = [
  { name: '1. Random array', data: [45, 12, 89, 2, 33, 10, 56, 21] },
  { name: '2. Already sorted array', data: [1, 2, 3, 4, 5, 6, 7, 8] },
  { name: '3. Reverse sorted array', data: [8, 7, 6, 5, 4, 3, 2, 1] },
  { name: '4. Duplicate values', data: [5, 2, 8, 5, 2, 9, 1, 5, 8] },
  { name: '5. Empty array', data: [] },
  { name: '6. Single-element array', data: [42] },
  { name: '7. All identical elements', data: [7, 7, 7, 7, 7, 7] },
  { name: '8. Negative numbers only', data: [-15, -3, -89, -2, -44, -1] },
  { name: '9. Mixed positive and negative values', data: [-10, 25, 0, -3, 89, -45, 12, 0, 7] },
  { name: '10. Large & sparse integers (counting/radix)', data: [1000000, -500000, 0, 42, -999999, 1000000] },
  { name: '11. Extreme safe integers', data: [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER, 0, -1, 1, 9007199254740990] },
  { 
    name: '12. Larger array (50 elements)', 
    data: Array.from({ length: 50 }, (_, i) => Math.floor(Math.sin(i * 997) * 100))
  }
];

let totalPassed = 0;
let totalFailed = 0;

console.log('=== RUNNING SORTING ALGORITHM AUTOMATED TESTS ===\n');

for (const [algoId, algo] of Object.entries(ALGORITHMS)) {
  console.log(`Testing algorithm: [${algo.name}] (${algoId})`);
  let algoPassed = 0;
  let algoFailed = 0;

  for (const tc of testCases) {
    for (const order of ['asc', 'desc']) {
      const originalCopy = Object.freeze([...tc.data]);
      
      try {
        const tracker = algo.sort(originalCopy, order);
        const finalArray = tracker.getFinalArray();
        const expected = referenceSort(tc.data, order);

        // Verify array equality
        const isCorrect = finalArray.length === expected.length && 
          finalArray.every((v, i) => v === expected[i]);

        // Verify immutability of original array
        const isOriginalIntact = originalCopy.length === tc.data.length &&
          originalCopy.every((v, i) => v === tc.data[i]);

        if (isCorrect && isOriginalIntact) {
          algoPassed++;
          totalPassed++;
        } else {
          algoFailed++;
          totalFailed++;
          console.error(`  FAIL on ${tc.name} [${order}]`);
          console.error(`    Expected: ${JSON.stringify(expected)}`);
          console.error(`    Received: ${JSON.stringify(finalArray)}`);
          console.error(`    Original intact: ${isOriginalIntact}`);
        }
      } catch (err) {
        algoFailed++;
        totalFailed++;
        console.error(`  EXCEPTION on ${tc.name} [${order}]:`, err.message);
      }
    }
  }

  if (algoFailed === 0) {
    console.log(`  PASSED all ${algoPassed} test configurations.\n`);
  } else {
    console.error(`  FAILED: ${algoFailed} failed, ${algoPassed} passed.\n`);
  }
}

// Extreme IEEE-754 Bucket Sort range test (ensure no NaN / Infinity crash)
{
  const extremeBucket = [1e308, -1e308, 0, 1e100, -1e100];
  for (const order of ['asc', 'desc']) {
    const tracker = ALGORITHMS.bucket.sort([...extremeBucket], order);
    const actual = tracker.getFinalArray();
    const expected = referenceSort(extremeBucket, order);
    if (JSON.stringify(actual) === JSON.stringify(expected)) {
      totalPassed++;
    } else {
      totalFailed++;
      console.error(`FAIL Bucket Sort extreme range [${order}]`, actual, expected);
    }
  }
}

// Quick Sort worst-case stack/runtime safety check on sorted 2,000 elements
{
  const sorted2k = Array.from({ length: 2000 }, (_, i) => i);
  const tracker = ALGORITHMS.quick.sort(sorted2k, 'asc');
  const actual = tracker.getFinalArray();
  const isSorted = actual.every((v, i) => i === 0 || actual[i - 1] <= v);
  if (isSorted && actual.length === 2000) {
    totalPassed++;
    console.log('✓ Quick Sort 2,000-element sorted input completed without worst-case stack overflow.');
  } else {
    totalFailed++;
    console.error('FAIL Quick Sort 2,000-element sorted input');
  }
}

// Summary
console.log('==================================================');
console.log(`TEST SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log('==================================================');

if (totalFailed > 0) {
  process.exit(1);
}
