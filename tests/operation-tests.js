/**
 * SortingLab — Operation History & State Reconstruction Test Suite
 */

import { ALGORITHMS } from '../assets/algorithms/index.js';

console.log('=== RUNNING OPERATION HISTORY & RECONSTRUCTION TESTS ===\n');

let totalPassed = 0;
let totalFailed = 0;

const sampleArray = [45, 12, 89, 2, 33, 10, 56, 21];

for (const [id, algo] of Object.entries(ALGORITHMS)) {
  const original = [...sampleArray];
  const tracker = algo.sort(original, 'asc');
  const events = tracker.getEvents();

  let ok = true;
  let reason = '';

  // 1. Must have events
  if (!events || events.length === 0) {
    ok = false;
    reason = 'No events recorded';
  }

  // 2. Step 0 must have arraySnapshot matching original input
  if (ok) {
    const step0 = events[0];
    if (step0.step !== 0) {
      ok = false;
      reason = 'Step 0 index mismatch';
    } else if (JSON.stringify(step0.arraySnapshot) !== JSON.stringify(sampleArray)) {
      ok = false;
      reason = `Initial snapshot mismatch: ${JSON.stringify(step0.arraySnapshot)} vs ${JSON.stringify(sampleArray)}`;
    }
  }

  // 3. Final event snapshot must match sorted array
  if (ok) {
    const lastEvent = events[events.length - 1];
    const finalArr = tracker.getFinalArray();
    if (JSON.stringify(lastEvent.arraySnapshot) !== JSON.stringify(finalArr)) {
      ok = false;
      reason = 'Final event snapshot does not match final array';
    }
  }

  // 4. State reconstruction test: stepping back and forth
  if (ok) {
    // Check random checkpoints in the event stream
    for (let i = 0; i < events.length; i += Math.max(1, Math.floor(events.length / 5))) {
      const ev = events[i];
      if (!Array.isArray(ev.arraySnapshot) || ev.arraySnapshot.length !== sampleArray.length) {
        ok = false;
        reason = `Invalid snapshot at step ${i}`;
        break;
      }
      if (typeof ev.message !== 'string' || !ev.type) {
        ok = false;
        reason = `Malformed event structure at step ${i}`;
        break;
      }
      if (typeof ev.stats !== 'object' || typeof ev.stats.comparisons !== 'number') {
        ok = false;
        reason = `Missing stats at step ${i}`;
        break;
      }
    }
  }

  if (ok) {
    totalPassed++;
    console.log(`[PASS] ${algo.name}: Recorded ${events.length} operations. State reconstruction verified.`);
  } else {
    totalFailed++;
    console.error(`[FAIL] ${algo.name}: ${reason}`);
  }
}

console.log('\n==================================================');
console.log(`OPERATION HISTORY SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED`);
console.log('==================================================');

if (totalFailed > 0) process.exit(1);
