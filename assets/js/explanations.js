/**
 * SortingLab — Current Operation Explanation Generator
 * Produces beginner-friendly, mathematically accurate context explanations for any step.
 */

import { OperationType } from './operation-history.js';

export function generateExplanation(event, algorithmId = 'bubble', sortOrder = 'asc', totalSteps = 0) {
  if (!event) {
    return {
      title: 'READY',
      badge: 'IDLE',
      stepText: 'Step 0 of 0',
      description: 'Select an algorithm and press Play or Next Step to begin visualization.',
      details: 'The array is currently in its initial input state.'
    };
  }

  const step = event.step || 0;
  const stepText = `Step ${step + 1} of ${totalSteps || step + 1}`;
  const orderText = sortOrder === 'asc' ? 'ascending (lowest to highest)' : 'descending (highest to lowest)';

  switch (event.type) {
    case OperationType.START:
      return {
        title: 'INITIAL STATE',
        badge: 'START',
        stepText,
        description: event.message || 'Array initialized and ready for execution.',
        details: `Goal: Sort ${event.arraySnapshot.length} elements in ${orderText} order.`
      };

    case OperationType.COMPARE: {
      const [i, j] = event.indices;
      const [v1, v2] = event.values;
      const relation = v1 > v2 ? 'greater than' : v1 < v2 ? 'less than' : 'equal to';
      const needSwap = (sortOrder === 'asc' && v1 > v2) || (sortOrder === 'desc' && v1 < v2);

      let detail = needSwap
        ? `Since ${v1} is ${relation} ${v2}, they are out of order for ${sortOrder.toUpperCase()} sorting and will be swapped or shifted.`
        : `Since ${v1} is already ${relation} ${v2}, they are in the correct relative order. No position change is required here.`;

      return {
        title: 'COMPARING ELEMENTS',
        badge: 'COMPARE',
        stepText,
        description: event.message || `Comparing index ${i} (${v1}) and index ${j} (${v2}).`,
        details: detail
      };
    }

    case OperationType.SWAP: {
      const [i, j] = event.indices;
      const [v1, v2] = event.values;
      return {
        title: 'SWAPPING ELEMENTS',
        badge: 'SWAP',
        stepText,
        description: event.message || `Exchanged elements at index ${i} and ${j}.`,
        details: `Elements were transposed in memory to move the out-of-order item toward its target sorted position.`
      };
    }

    case OperationType.WRITE: {
      const [idx] = event.indices;
      const [val] = event.values;
      return {
        title: 'ARRAY WRITE / SHIFT',
        badge: 'WRITE',
        stepText,
        description: event.message || `Written value ${val} to index ${idx}.`,
        details: `Direct memory assignment at index ${idx}. Overwriting with ${val} to reconstruct the sorted subarray.`
      };
    }

    case OperationType.PIVOT: {
      const [idx] = event.indices;
      const [val] = event.values;
      return {
        title: 'PIVOT SELECTION',
        badge: 'PIVOT',
        stepText,
        description: event.message || `Selected element ${val} at index ${idx} as pivot.`,
        details: `The partition step will rearrange elements so all values less than the pivot are on one side, and values greater are on the other.`
      };
    }

    case OperationType.MARK_SORTED: {
      const count = event.indices.length;
      return {
        title: 'ELEMENT CONFIRMED SORTED',
        badge: 'SORTED',
        stepText,
        description: event.message || `Element(s) placed into final sorted position.`,
        details: `${count} element(s) now satisfy all ordering invariants and will not be moved again.`
      };
    }

    case OperationType.RANGE_START: {
      const { rangeStart, rangeEnd, label } = event.meta || {};
      return {
        title: 'SUBARRAY PARTITION FOCUS',
        badge: 'RANGE',
        stepText,
        description: event.message || `Focusing on range [${rangeStart}..${rangeEnd}].`,
        details: `Divide-and-conquer recursion isolates this specific subarray slice (${label || 'active partition'}) for local processing.`
      };
    }

    case OperationType.AUXILIARY_WRITE: {
      let auxDetail = 'Auxiliary data structure updated.';
      if (event.auxiliary) {
        if (event.auxiliary.type === 'counting') {
          auxDetail = `Frequency count for value ${event.auxiliary.activeVal} updated in auxiliary count array.`;
        } else if (event.auxiliary.type === 'buckets') {
          auxDetail = `Element placed into Bucket ${event.auxiliary.activeBucket}.`;
        } else if (event.auxiliary.type === 'merge_partitions') {
          auxDetail = `Subarray split into independent left and right memory buffers for sequential comparison.`;
        }
      }
      return {
        title: 'AUXILIARY MEMORY UPDATE',
        badge: 'AUXILIARY',
        stepText,
        description: event.message || 'Updated auxiliary data buffer.',
        details: auxDetail
      };
    }

    case OperationType.COMPLETE:
      return {
        title: 'ALGORITHM EXECUTION COMPLETED',
        badge: 'COMPLETE',
        stepText,
        description: event.message || 'All elements are now in final sorted order.',
        details: `Execution complete. Total comparisons: ${event.stats.comparisons}, Swaps: ${event.stats.swaps}, Writes: ${event.stats.writes}.`
      };

    default:
      return {
        title: 'ALGORITHM STEP',
        badge: 'STEP',
        stepText,
        description: event.message || 'Processing current algorithm operation.',
        details: `Phase: ${event.type}. Array state updated accordingly.`
      };
  }
}
