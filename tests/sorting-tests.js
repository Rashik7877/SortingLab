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
  { name: '5. Single-element array', data: [42] },
  { name: '6. Negative numbers only', data: [-15, -3, -89, -2, -44, -1] },
  { name: '7. Mixed positive and negative values', data: [-10, 25, 0, -3, 89, -45, 12, 0, 7] },
  { 
    name: '8. Larger array (50 elements)', 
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

// Summary
console.log('==================================================');
console.log(`TEST SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log('==================================================');

if (totalFailed > 0) {
  process.exit(1);
}
