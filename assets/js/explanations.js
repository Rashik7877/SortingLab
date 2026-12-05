/**
 * SortingLab — Dynamic Operation Explanation Engine
 * 
 * Generates deep, algorithm-aware, mathematically accurate explanations for every step.
 * Explains:
 * 1. What happened?
 * 2. Which values or positions were involved?
 * 3. Why did the algorithm perform this operation?
 * 4. What does this mean for the sorting process?
 * 5. What happens next?
 */

import { OperationType } from './operation-history.js';

export function generateExplanation(event, algorithmId = 'bubble', sortOrder = 'asc', totalSteps = 0) {
  if (!event) {
    return {
      title: 'Initial Ready State',
      badge: 'READY',
      stepText: 'Step 0 of 0',
      description: 'Select an algorithm and press Next Step to begin manual execution.',
      reason: 'The array is currently in its initial unsorted state.',
      meaning: 'You are in manual step-by-step mode. Each click advances exactly one logical algorithm operation.',
      nextStep: 'Click Next Step to begin the first comparison or initialization.'
    };
  }

  const step = event.step || 0;
  const total = totalSteps || step + 1;
  const stepText = `Step ${step} of ${total - 1}`;
  const isAsc = sortOrder === 'asc';
  const orderWord = isAsc ? 'ascending (lowest to highest)' : 'descending (highest to lowest)';
  const targetCmpWord = isAsc ? 'greater than' : 'less than';
  const targetCorrectWord = isAsc ? 'less than or equal to' : 'greater than or equal to';

  const type = event.type;
  const indices = event.indices || [];
  const values = event.values || [];
  const meta = event.meta || {};

  switch (type) {
    case OperationType.START:
      return {
        badge: 'START',
        title: `Step 0 — Array Initialized (${algorithmId.toUpperCase()})`,
        stepText: `Step 0 of ${total - 1}`,
        description: `Array loaded with ${event.arraySnapshot.length} elements: [${event.arraySnapshot.slice(0, 10).join(', ')}${event.arraySnapshot.length > 10 ? '...' : ''}].`,
        reason: `Setting up the baseline array state before any algorithmic operations take place.`,
        meaning: `Sorting goal: Arrange all elements in ${orderWord} order.`,
        nextStep: `Click "Next Step" to execute the very first logical operation.`
      };

    case OperationType.COMPARE: {
      const [i, j] = indices;
      const [v1, v2] = values;
      const relation = v1 > v2 ? 'greater than' : v1 < v2 ? 'less than' : 'equal to';
      const needAction = isAsc ? v1 > v2 : v1 < v2;

      let algoContext = '';
      let meaning = '';
      let nextStep = '';

      switch (algorithmId) {
        case 'bubble':
          algoContext = needAction 
            ? `Since ${v1} is ${relation} ${v2}, they are out of order for ${sortOrder.toUpperCase()} sorting.`
            : `Since ${v1} is already ${relation} ${v2}, their relative order is correct.`;
          meaning = `Bubble Sort compares adjacent pairs (indices ${i} and ${j}). In each pass, the local maximum is bubbled towards the right boundary.`;
          nextStep = needAction 
            ? `Next: Elements ${v1} and ${v2} will swap positions.`
            : `Next: No swap needed. The pointer advances to compare index ${j} with the next element.`;
          break;

        case 'selection':
          algoContext = needAction
            ? `Candidate element ${v2} at index ${j} is smaller than the current candidate minimum ${v1}.`
            : `Candidate element ${v2} at index ${j} is not smaller than current minimum ${v1}.`;
          meaning = `Selection Sort scans the remaining unsorted subarray to find the absolute minimum value to place at the sorted prefix boundary.`;
          nextStep = needAction
            ? `Next: Updating candidate minimum index to ${j} (value ${v2}).`
            : `Next: Keeping current minimum and advancing scan pointer to index ${j + 1}.`;
          break;

        case 'insertion':
          algoContext = needAction
            ? `The sorted element ${v1} at index ${i} is ${targetCmpWord} the active key ${v2}.`
            : `The sorted element ${v1} at index ${i} is ${targetCorrectWord} the active key ${v2}.`;
          meaning = `Insertion Sort shifts elements that are larger than the active key one position to the right to open an insertion slot.`;
          nextStep = needAction
            ? `Next: Shift element ${v1} to the right to make space for the key.`
            : `Next: Found the correct insertion boundary. The key will be inserted here.`;
          break;

        case 'quick':
          algoContext = needAction
            ? `Element ${v1} at index ${i} is ${relation} pivot ${v2}.`
            : `Element ${v1} at index ${i} is ${relation} pivot ${v2}.`;
          meaning = `Quick Sort partitions elements into two groups: those smaller than the pivot go to the left subarray, and larger ones go to the right.`;
          nextStep = needAction
            ? `Next: Swap element into the lower partition boundary.`
            : `Next: Element already satisfies partition invariant; advance scanning pointer.`;
          break;

        case 'merge':
          algoContext = `Comparing left buffer head (${v1}) against right buffer head (${v2}).`;
          meaning = `Merge Sort combines two pre-sorted subarrays by taking the smaller head element at each step, maintaining stability.`;
          nextStep = needAction
            ? `Next: Write right buffer value (${v2}) into main array.`
            : `Next: Write left buffer value (${v1}) into main array.`;
          break;

        case 'heap':
          algoContext = `Comparing parent node (${v1} at index ${i}) with child node (${v2} at index ${j}).`;
          meaning = `Heap Sort ensures the heap invariant: in a max-heap, every parent node must be greater than or equal to both of its children.`;
          nextStep = needAction
            ? `Next: Parent node violates heap property; swap parent with largest child.`
            : `Next: Subtree satisfies heap property; sifting down can terminate.`;
          break;

        case 'shell':
          algoContext = `Comparing elements separated by gap h = ${meta.gap || Math.abs(j - i)}: index ${i} (${v1}) and index ${j} (${v2}).`;
          meaning = `Shell Sort performs gapped insertion sort. By exchanging elements over long distances, it eliminates large inversions quickly.`;
          nextStep = needAction
            ? `Next: Elements out of order at gap interval; shift or swap.`
            : `Next: Elements in order for current gap interval; advance pointer.`;
          break;

        case 'cocktail':
          algoContext = needAction
            ? `Adjacent elements ${v1} and ${v2} at indices ${i} and ${j} are out of order.`
            : `Adjacent elements ${v1} and ${v2} are already in correct relative order.`;
          meaning = `Cocktail Shaker Sort alternates directions: forward passes bubble maximums to the right, and backward passes bubble minimums to the left.`;
          nextStep = needAction
            ? `Next: Swap elements ${v1} and ${v2}.`
            : `Next: Move to the next adjacent pair in the current traversal direction.`;
          break;

        case 'tim':
          algoContext = `Comparing ${v1} (index ${i}) and ${v2} (index ${j}) during Tim Sort run detection/extension or merging.`;
          meaning = `Tim Sort detects natural runs, extends short runs via stable Insertion Sort, and merges adjacent runs on a balanced stack.`;
          nextStep = needAction ? `Next: Shift or merge the smaller key into position.` : `Next: Preserve relative order and advance pointer.`;
          break;

        default:
          algoContext = needAction
            ? `Elements ${v1} and ${v2} are out of order for ${sortOrder.toUpperCase()} sorting.`
            : `Elements ${v1} and ${v2} are in correct relative order.`;
          meaning = `Evaluating ordering invariant between index ${i} and index ${j}.`;
          nextStep = needAction ? `Next: Adjusting positions.` : `Next: Continuing traversal.`;
          break;
      }

      return {
        badge: 'COMPARE',
        title: `Comparing Elements (Index ${i} & ${j})`,
        stepText,
        description: `Comparing values ${v1} (index ${i}) and ${v2} (index ${j}).`,
        reason: algoContext,
        meaning: meaning,
        nextStep: nextStep
      };
    }

    case OperationType.SWAP: {
      const [i, j] = indices;
      const [v1, v2] = values;
      return {
        badge: 'SWAP',
        title: `Swapped Elements (Index ${i} ↔ ${j})`,
        stepText,
        description: `Exchanged values ${v1} and ${v2} at index ${i} and index ${j}.`,
        reason: `These elements were inverted relative to the target ${sortOrder.toUpperCase()} order.`,
        meaning: `In-place memory exchange: both elements have transposed positions in the array, reducing total inversions.`,
        nextStep: `Next: Checking next position or advancing pointer.`
      };
    }

    case OperationType.WRITE: {
      const [idx] = indices;
      const [val] = values;
      return {
        badge: 'WRITE',
        title: `Memory Write (Index ${idx} ← ${val})`,
        stepText,
        description: `Wrote value ${val} directly to index ${idx}.`,
        reason: `Placing an element into its computed destination or shifting an item during insertion/merging.`,
        meaning: `Direct array assignment updates index ${idx} with the sorted or shifted value.`,
        nextStep: `Next: Moving to the next destination index or restoring remaining elements.`
      };
    }

    case OperationType.PIVOT: {
      const [idx] = indices;
      const [val] = values;
      return {
        badge: 'PIVOT',
        title: `Selected Pivot (${val} at Index ${idx})`,
        stepText,
        description: `Chosen value ${val} at index ${idx} as the partitioning pivot.`,
        reason: `Quick Sort uses a pivot to split the current subarray into lower and upper partitions.`,
        meaning: `All elements in the active range will be compared against this pivot to determine whether they belong to its left or right.`,
        nextStep: `Next: Begin scanning the subarray from left to right against pivot ${val}.`
      };
    }

    case OperationType.MARK_SORTED: {
      const count = indices.length;
      return {
        badge: 'SORTED',
        title: `${count === 1 ? 'Element' : count + ' Elements'} Confirmed In Final Position`,
        stepText,
        description: `Index [${indices.join(', ')}] placed into permanent sorted position.`,
        reason: `This element now satisfies all ordering invariants relative to the rest of the array.`,
        meaning: `Confirmed sorted elements turn green and will never be moved again during execution.`,
        nextStep: `Next: Continuing sorting on the remaining unsorted portion.`
      };
    }

    case OperationType.RANGE_START: {
      const { rangeStart, rangeEnd, label } = meta;
      return {
        badge: 'PARTITION',
        title: `Subarray Focus: Range [${rangeStart}..${rangeEnd}]`,
        stepText,
        description: `Focusing divide-and-conquer execution on slice [${rangeStart}..${rangeEnd}].`,
        reason: `Recursive partitioning isolates independent subarrays for local processing.`,
        meaning: `Operations will be restricted to this window until it is completely sorted or merged.`,
        nextStep: `Next: Partitioning or merging within range [${rangeStart}..${rangeEnd}].`
      };
    }

    case OperationType.AUXILIARY_WRITE: {
      let auxDetail = 'Updated auxiliary working memory buffer.';
      if (event.auxiliary) {
        if (event.auxiliary.type === 'counting' || event.auxiliary.type === 'cumulative_counting') {
          auxDetail = event.auxiliary.activeVal !== undefined
            ? `Incremented frequency tally for value ${event.auxiliary.activeVal} in count array.`
            : `Updated cumulative prefix sums in auxiliary count table.`;
        } else if (event.auxiliary.type === 'counting_summary') {
          auxDetail = `Tallied key ${event.auxiliary.activeVal} in sparse frequency map for wide integer domain.`;
        } else if (event.auxiliary.type === 'buckets' || event.auxiliary.type === 'radix_buckets') {
          auxDetail = event.auxiliary.activeBucket !== undefined && event.auxiliary.activeBucket >= 0
            ? `Distributed value into Bucket ${event.auxiliary.activeBucket}.`
            : `Initialized distribution buckets for pass ${event.auxiliary.digitPass || 1}.`;
        } else if (event.auxiliary.type === 'merge_partitions' || event.auxiliary.type === 'tim_merge_runs') {
          auxDetail = `Populated left/right merge memory buffers for sequential comparison.`;
        }
      }
      return {
        badge: 'AUXILIARY',
        title: `Auxiliary Memory Operation`,
        stepText,
        description: event.message || `Writing to auxiliary working buffer.`,
        reason: auxDetail,
        meaning: `Non-in-place algorithms utilize extra auxiliary memory to achieve linear or optimal time complexity.`,
        nextStep: `Next: Processing auxiliary buffers or gathering values back into the main array.`
      };
    }

    case OperationType.COMPLETE: {
      const stats = event.stats || { comparisons: 0, swaps: 0, writes: 0 };
      return {
        badge: 'COMPLETE',
        title: `Sorting Completed Successfully`,
        stepText: `Step ${total - 1} of ${total - 1}`,
        description: `All ${event.arraySnapshot.length} elements are now in verified ${orderWord} sorted order.`,
        reason: `Every element satisfies the sorted invariant with zero remaining inversions.`,
        meaning: `Summary: ${stats.comparisons} comparisons, ${stats.swaps} swaps, ${stats.writes} array writes performed.`,
        nextStep: `Execution finished. Click "Restart" to run again or test another input pattern.`
      };
    }

    default:
      return {
        badge: 'STEP',
        title: `Step ${step} — ${event.type.replace(/_/g, ' ').toUpperCase()}`,
        stepText,
        description: event.message || `Performing ${event.type} operation.`,
        reason: `Executing scheduled algorithm operation at index [${indices.join(', ')}].`,
        meaning: `Updating array state according to ${algorithmId} rules.`,
        nextStep: `Next: Proceeding to next step.`
      };
  }
}
