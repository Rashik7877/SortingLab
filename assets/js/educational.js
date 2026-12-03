/**
 * SortingLab — Complete Educational Content Repository
 * Contains in-depth technical explanations, step-by-step algorithms,
 * clean and verified Java implementations, pseudocode, pros/cons, and real-world use cases.
 */

import { CODE_IMPLEMENTATIONS } from './code-implementations.js';

export { CODE_IMPLEMENTATIONS };

export const EDUCATIONAL_CONTENT = {
  bubble: {
    title: 'Bubble Sort',
    intro: 'Bubble Sort is one of the most fundamental comparison-based sorting algorithms. It works by repeatedly traversing the array, comparing adjacent elements, and swapping them if they are in the wrong order.',
    howItWorks: 'In every pass, the largest remaining element "bubbles up" to its correct position at the end of the array, similar to an air bubble rising through water. With the early-exit optimization, if a full pass completes without any swaps, the algorithm recognizes the array is sorted and terminates early.',
    stepByStep: [
      'Start at the first pair of elements (index 0 and 1).',
      'Compare arr[j] and arr[j + 1]. If arr[j] > arr[j + 1], swap them.',
      'Move to the next adjacent pair and repeat until reaching the end of the unsorted segment.',
      'After pass i, the last i elements are guaranteed to be in their final sorted positions.',
      'If no swaps occurred throughout the pass, terminate early; otherwise repeat.'
    ],
    pseudocode: `function bubbleSort(arr):
    n = length(arr)
    for i from 0 to n - 1:
        swapped = false
        for j from 0 to n - i - 2:
            if arr[j] > arr[j + 1]:
                swap(arr[j], arr[j + 1])
                swapped = true
        if not swapped:
            break
    return arr`,
    javaCode: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        boolean swapped;
        for (int i = 0; i < n - 1; i++) {
            swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap adjacent elements
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            // If no elements were swapped, array is sorted
            if (!swapped) break;
        }
    }
}`,
    timeComplexity: 'Best Case: O(n) when array is already sorted (one pass with 0 swaps). Average & Worst Case: O(n²) comparisons and swaps when array is randomly ordered or reversed.',
    spaceComplexity: 'O(1) auxiliary space. In-place algorithm requiring only a few primitive integer variables.',
    advantages: [
      'Exceptionally simple to understand and implement.',
      'In-place with O(1) auxiliary memory overhead.',
      'Stable sort: preserves original relative order of equal keys.',
      'Adaptive: achieves linear O(n) runtime on already sorted inputs.'
    ],
    disadvantages: [
      'O(n²) time complexity makes it unfeasible for large datasets.',
      'High number of memory swap operations compared to Selection or Insertion sort.'
    ],
    whenToUse: [
      'In educational settings to introduce sorting mechanics and algorithm analysis.',
      'When checking if an array is already sorted or nearly sorted with negligible code overhead.',
      'When dealing with very small lists (n < 10) where simplicity outweighs asymptotic speed.'
    ],
    commonMistakes: [
      'Forgetting the early-exit swapped flag, causing the algorithm to always perform O(n²) comparisons even on sorted inputs.',
      'Looping up to n - 1 on the inner loop instead of n - i - 1, performing redundant comparisons on the already sorted suffix.',
      'Swapping elements on greater-than-or-equal (>=), which destroys the algorithm’s stability.'
    ],
    interviewQuestions: [
      {
        q: 'How does the early termination optimization improve Bubble Sort?',
        a: 'By tracking whether any swap occurred during a pass with a boolean flag, Bubble Sort can terminate after the first pass if the input is already sorted, reducing best-case runtime from O(n²) to O(n).'
      },
      {
        q: 'Is Bubble Sort stable and in-place?',
        a: 'Yes, Bubble Sort is both stable and in-place. Adjacent elements are only swapped when one is strictly greater than the other (arr[j] > arr[j+1]), preserving the relative order of equal keys using only O(1) extra memory.'
      },
      {
        q: 'What is the maximum number of swaps Bubble Sort can perform for an array of size n?',
        a: 'For a reverse-sorted array, every pair of elements forms an inversion. The total number of swaps is n(n - 1) / 2.'
      },
      {
        q: 'Why is Bubble Sort rarely used in production software?',
        a: 'Its O(n²) average and worst-case time complexity and high volume of adjacent memory writes make it orders of magnitude slower than O(n log n) algorithms like Merge Sort, Quick Sort, or Tim Sort on non-trivial datasets.'
      },
      {
        q: 'What is the difference between Bubble Sort and Cocktail Sort?',
        a: 'Standard Bubble Sort scans in one direction per pass, whereas Cocktail Sort alternates forward and backward passes to move small trailing elements ("turtles") toward the front faster.'
      }
    ],
    realWorldExamples: [
      'Classroom and introductory computer science exercises teaching loop invariants and inversion counting.',
      'Checking whether a tiny hardware buffer or configuration list (fewer than 10 items) is already ordered with minimal code footprint.',
      'Computer graphics polygon scanline edge sorting where adjacent edges only occasionally cross between scanlines.'
    ],
    useCases: [
      'Educational introduction to algorithm analysis and sorting concepts.',
      'Detecting whether a small list is already sorted with minimal code.'
    ]
  },

  selection: {
    title: 'Selection Sort',
    intro: 'Selection Sort divides the array into a sorted prefix on the left and an unsorted suffix on the right. In each pass, it selects the minimum element from the unsorted portion and swaps it with the first unsorted position.',
    howItWorks: 'The algorithm scans the unsorted subarray to find the smallest value. Once found, exactly one swap is executed to place this minimum at the boundary of the sorted prefix, growing the sorted segment by one in each iteration.',
    stepByStep: [
      'Initialize boundary index i = 0.',
      'Assume arr[i] is the current minimum; set minIdx = i.',
      'Iterate j from i + 1 to n - 1, updating minIdx whenever arr[j] < arr[minIdx].',
      'If minIdx != i, swap arr[i] with arr[minIdx].',
      'Increment i and repeat until the array is fully partitioned.'
    ],
    pseudocode: `function selectionSort(arr):
    n = length(arr)
    for i from 0 to n - 2:
        minIdx = i
        for j from i + 1 to n - 1:
            if arr[j] < arr[minIdx]:
                minIdx = j
        if minIdx != i:
            swap(arr[i], arr[minIdx])
    return arr`,
    javaCode: `public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
    }
}`,
    timeComplexity: 'Best, Average, and Worst Case: Always O(n²) comparisons because the unsorted region must be scanned completely on every pass to verify the absolute minimum.',
    spaceComplexity: 'O(1) auxiliary space. In-place sorting algorithm.',
    advantages: [
      'Performs at most O(n) memory write/swap operations, making it useful when flash memory writes are costly.',
      'Straightforward logic with minimal branching overhead.',
      'In-place with no extra dynamic memory allocations.'
    ],
    disadvantages: [
      'Always O(n²) comparisons even if input is already sorted (non-adaptive).',
      'Unstable in standard array implementations due to long-distance swaps.'
    ],
    whenToUse: [
      'When write cycles are severely expensive compared to reads (e.g. EEPROM, flash memory wear leveling).',
      'When sorting small arrays where code footprint must be minimal and memory is constrained.'
    ],
    commonMistakes: [
      'Assuming Selection Sort is stable; long-distance swaps can move equal keys past each other.',
      'Performing unnecessary swaps when minIdx == i without checking first.',
      'Thinking Selection Sort runs faster on already sorted input; it always takes O(n²) comparisons.'
    ],
    interviewQuestions: [
      {
        q: 'Why does Selection Sort perform at most O(n) swaps?',
        a: 'In each outer pass, Selection Sort finds the extremum of the unsorted segment and performs at most one swap. Over n passes, it performs at most n - 1 swaps.'
      },
      {
        q: 'Give an example showing that Selection Sort is unstable.',
        a: 'Consider array [4a, 4b, 1]. In the first pass, min is 1 at index 2, which swaps with 4a at index 0. The array becomes [1, 4b, 4a], reversing the original order of 4a and 4b.'
      },
      {
        q: 'Can Selection Sort achieve O(n) best-case time if the array is already sorted?',
        a: 'No. Standard Selection Sort must scan every unsorted element to verify that no smaller element exists, resulting in exactly n(n - 1) / 2 comparisons regardless of initial order.'
      },
      {
        q: 'When is Selection Sort preferred over Bubble Sort or Insertion Sort?',
        a: 'Selection Sort is preferred when memory writes are significantly more expensive than reads (such as flash or EEPROM storage), because it performs at most n - 1 swaps compared to up to O(n²) writes in Bubble or Insertion Sort.'
      },
      {
        q: 'What is the space complexity of Selection Sort?',
        a: 'Selection Sort uses O(1) auxiliary space because it tracks only loop counters and the index of the current minimum element within the input array.'
      }
    ],
    realWorldExamples: [
      'Embedded firmware sorting small tables directly in EEPROM or flash memory where minimizing write/erase cycles extends hardware life.',
      'Small fixed-size UI lists or embedded sensor calibration buffers where deterministic O(n) write count is desired.',
      'Teaching the selection paradigm that later scales to O(n log n) when the linear scan is replaced by a binary heap in Heap Sort.'
    ],
    useCases: [
      'Systems with severe write constraints (e.g., EEPROM/Flash memory where writes wear out cells).',
      'Small lists where code size is strictly constrained.'
    ]
  },

  insertion: {
    title: 'Insertion Sort',
    intro: 'Insertion Sort builds the final sorted array one item at a time. It works similarly to the way most people naturally sort playing cards in their hands.',
    howItWorks: 'The algorithm picks an element (the "key") and compares it with elements in the sorted subarray to its left, shifting greater elements one position to the right to create an opening, and then drops the key into its proper position.',
    stepByStep: [
      'Treat the first element (index 0) as an initial sorted subarray of length 1.',
      'Select the next element at index i as the key.',
      'Compare key backwards with elements from index i - 1 down to 0.',
      'Shift each element that is greater than key one position to the right.',
      'Insert the key into the resulting empty slot.',
      'Repeat for all subsequent elements.'
    ],
    pseudocode: `function insertionSort(arr):
    n = length(arr)
    for i from 1 to n - 1:
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j = j - 1
        arr[j + 1] = key
    return arr`,
    javaCode: `public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            // Shift elements of arr[0..i-1] that are greater than key
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
    timeComplexity: 'Best Case: O(n) on already sorted arrays (1 comparison per element, 0 shifts). Average and Worst Case: O(n²) comparisons and shifts.',
    spaceComplexity: 'O(1) auxiliary space. In-place memory shifting.',
    advantages: [
      'High efficiency for small arrays (n < 30) due to low constant factors.',
      'Adaptive: O(n + d) where d is the number of inversions; near-linear on nearly sorted data.',
      'Stable sorting algorithm.',
      'Online: can sort a stream of numbers as they arrive in real time.'
    ],
    disadvantages: [
      'Quadratic O(n²) scaling on reverse or random large datasets.',
      'Requires many shifts if small elements are situated towards the right.'
    ],
    whenToUse: [
      'When arrays are nearly sorted or have few inversions.',
      'As the base-case cutoff for small subarrays in hybrid algorithms like TimSort and IntroSort.',
      'For streaming data where items arrive incrementally over time.'
    ],
    commonMistakes: [
      'Swapping elements inside the inner loop instead of shifting; shifting requires only 1 write per shift rather than 2 writes per swap.',
      'Off-by-one errors with index j falling below 0.',
      'Using >= comparison which degrades stability.'
    ],
    interviewQuestions: [
      {
        q: 'Why is Insertion Sort preferred for small arrays over Quick Sort or Merge Sort?',
        a: 'Insertion Sort has virtually zero function call overhead, strong sequential cache locality, and very few instructions per iteration, making it faster in practice than divide-and-conquer sorts on very small arrays.'
      },
      {
        q: 'How does Insertion Sort behave on an array with k inversions?',
        a: 'Its runtime is proportional to O(n + k). When the number of inversions k is small (nearly sorted input), Insertion Sort executes in linear O(n) time.'
      },
      {
        q: 'Can Binary Search reduce Insertion Sort comparisons, and does it reduce total runtime?',
        a: 'Binary search reduces comparison count to O(n log n) (Binary Insertion Sort), but shifting elements in a contiguous array still requires O(n²) worst-case data movements.'
      },
      {
        q: 'Is Insertion Sort stable and online?',
        a: 'Yes. Because it shifts elements only when strictly greater than the key, equal keys preserve their original order (stable), and it can sort elements incrementally as they arrive in a stream (online).'
      },
      {
        q: 'How is Insertion Sort used inside Tim Sort and Introsort?',
        a: 'Production hybrid engines switch to Insertion Sort (or Binary Insertion Sort) for small subarrays and short natural runs, avoiding recursive partitioning or merge allocation overhead at small sizes.'
      }
    ],
    realWorldExamples: [
      'Small-run extension and base-case sorting inside Tim Sort (Python list.sort, Java object Arrays.sort) and C++ std::sort (Introsort).',
      'Maintaining sorted order in real-time telemetry or event streams where new timestamps arrive nearly in order.',
      'Re-sorting small UI tables or scoreboards after a single record changes.'
    ],
    useCases: [
      'Subroutine base-case for high-performance hybrid algorithms like TimSort and IntroSort.',
      'Incrementally sorting real-time streaming data.'
    ]
  },

  merge: {
    title: 'Merge Sort',
    intro: 'Merge Sort is an archetype of the divide-and-conquer algorithmic design pattern. Invented by John von Neumann in 1945, it provides guaranteed O(n log n) time complexity across all inputs.',
    howItWorks: 'Merge Sort recursively halves the input array until single-element subproblems remain (which are trivially sorted). It then systematically merges pairs of sorted subarrays into larger sorted subarrays using an auxiliary buffer.',
    stepByStep: [
      'Divide: Find the midpoint mid = floor((left + right) / 2).',
      'Conquer: Recursively sort left subarray [left..mid] and right subarray [mid+1..right].',
      'Combine: Allocate temporary storage and step two pointers through the sorted halves.',
      'Compare elements at both pointers; copy the smaller element into the target array.',
      'Flush any remaining elements once one half is exhausted.'
    ],
    pseudocode: `function mergeSort(arr, left, right):
    if left < right:
        mid = floor((left + right) / 2)
        mergeSort(arr, left, mid)
        mergeSort(arr, mid + 1, right)
        merge(arr, left, mid, right)

function merge(arr, left, mid, right):
    create leftCopy from arr[left..mid]
    create rightCopy from arr[mid+1..right]
    i = 0, j = 0, k = left
    while i < len(leftCopy) and j < len(rightCopy):
        if leftCopy[i] <= rightCopy[j]:
            arr[k] = leftCopy[i]; i++
        else:
            arr[k] = rightCopy[j]; j++
        k++
    copy remaining elements into arr`,
    javaCode: `public class MergeSort {
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;
        int[] L = new int[n1];
        int[] R = new int[n2];

        System.arraycopy(arr, left, L, 0, n1);
        System.arraycopy(arr, mid + 1, R, 0, n2);

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) {
                arr[k++] = L[i++];
            } else {
                arr[k++] = R[j++];
            }
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }
}`,
    timeComplexity: 'Best, Average, and Worst Case: Strictly O(n log n). The recursion tree always has log₂ n levels, each requiring O(n) total merge work.',
    spaceComplexity: 'O(n) auxiliary space required for temporary merge buffers.',
    advantages: [
      'Guaranteed O(n log n) runtime with no degenerate cases.',
      'Stable sorting: preserves original relative order.',
      'Excellent for external sorting and linked list sorting.'
    ],
    disadvantages: [
      'Requires O(n) auxiliary memory space.',
      'High constant factor compared to Quick Sort on standard memory architectures.'
    ],
    whenToUse: [
      'When guaranteed O(n log n) worst-case performance is required without risk of degradation.',
      'When stability is strictly mandatory for composite or multi-keyed records.',
      'For external sorting of huge files on disk or distributed storage.'
    ],
    commonMistakes: [
      'Using (left + right) / 2 which can integer-overflow for massive arrays instead of left + (right - left) / 2.',
      'Copying arrays at every recursive invocation rather than allocating one reusable auxiliary buffer.',
      'Breaking stability by writing leftCopy[i] < rightCopy[j] instead of <=.'
    ],
    interviewQuestions: [
      {
        q: 'Why is Merge Sort preferred for Linked Lists instead of Quick Sort?',
        a: 'Linked lists allow O(1) node pointer rewiring during the merge step without requiring O(n) auxiliary arrays. Furthermore, sequential traversal matches linked list properties, whereas Quick Sort benefits from contiguous random access.'
      },
      {
        q: 'Can Merge Sort be made in-place for arrays?',
        a: 'Yes, in-place merge sort algorithms exist (such as block merge sort), but they add significant implementation complexity and higher constant factors.'
      },
      {
        q: 'How does the auxiliary space requirement O(n) impact Merge Sort on large datasets?',
        a: 'Merge Sort requires an additional temporary buffer of size n. In memory-constrained environments this increases RAM footprint, though for external sorting on disk its sequential streaming I/O is ideal.'
      },
      {
        q: 'What makes Merge Sort guaranteed O(n log n) in all cases?',
        a: 'Because Merge Sort always splits the array at the midpoint regardless of element values, the recursion tree always has O(log n) levels and each level performs O(n) linear merging work.'
      },
      {
        q: 'How can Merge Sort be used to count inversions in an array?',
        a: 'During the merge step, whenever an element from the right subarray is smaller than the current element in the left subarray, it forms inversions with all remaining unmerged elements in the left half, allowing O(n log n) inversion counting.'
      }
    ],
    realWorldExamples: [
      'External k-way merge sorting in database engines (PostgreSQL, Spark, MapReduce) when datasets exceed available RAM.',
      'Sorting singly or doubly linked lists in standard libraries where pointer relinking requires zero extra array memory.',
      'Multi-key table sorting and inversion-count analytics where guaranteed O(n log n) stability is mandatory.'
    ],
    useCases: [
      'External sorting when datasets exceed available RAM (disk/tape sorting).',
      'Sorting linked lists where O(1) pointer-based merging is possible.'
    ]
  },

  quick: {
    title: 'Quick Sort',
    intro: 'Developed by Tony Hoare in 1959, Quick Sort is one of the most widely deployed sorting algorithms due to its superior cache locality and minimal constant overhead.',
    howItWorks: 'Quick Sort chooses a pivot element and partitions the array around it, such that all values smaller than the pivot appear before it and all values greater appear after it. The subarrays to the left and right are then recursively sorted.',
    stepByStep: [
      'Select a pivot element (e.g. Lomuto selects the rightmost element).',
      'Partition the array: reorder elements so items < pivot are moved left of partition boundary.',
      'Place the pivot into its final sorted position between the two partitions.',
      'Recursively apply Quick Sort to the subarray left of the pivot.',
      'Recursively apply Quick Sort to the subarray right of the pivot.'
    ],
    pseudocode: `function quickSort(arr, low, high):
    if low < high:
        p = partition(arr, low, high)
        quickSort(arr, low, p - 1)
        quickSort(arr, p + 1, high)

function partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j from low to high - 1:
        if arr[j] < pivot:
            i = i + 1
            swap(arr[i], arr[j])
    swap(arr[i + 1], arr[high])
    return i + 1`,
    javaCode: `public class QuickSort {
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }
}`,
    timeComplexity: 'Best and Average Case: O(n log n). Worst Case: O(n²) when pivot repeatedly isolates unbalanced partitions (e.g. sorted input with end pivot).',
    spaceComplexity: 'O(log n) auxiliary stack space for recursion (degrades to O(n) in worst case).',
    advantages: [
      'Extremely fast in practice due to tight inner loops and sequential cache access.',
      'In-place partition algorithm.',
      'Tail-call optimizable recursion.'
    ],
    disadvantages: [
      'O(n²) worst-case runtime without randomized/median pivot.',
      'Unstable: duplicate items can have relative order changed.'
    ],
    whenToUse: [
      'When general-purpose in-memory sorting speed is paramount.',
      'When O(1) to O(log n) auxiliary space is required and instability is acceptable.',
      'As the primary engine in hybrid introspection algorithms (e.g., C++ std::sort).'
    ],
    commonMistakes: [
      'Always picking the first or last element as pivot on already sorted data, causing O(n²) degradation.',
      'Incorrect recursion boundaries (e.g. including the pivot in subsequent recursive calls).',
      'Failing to recurse on the smaller partition first, resulting in O(n) call stack depth.'
    ],
    interviewQuestions: [
      {
        q: 'How can you prevent Quick Sort from hitting O(n²) worst case?',
        a: 'Use randomized pivot selection, median-of-three pivot selection, or switch to Heap Sort when recursion depth exceeds 2 * log(n) (Introsort).'
      },
      {
        q: 'Why is Quick Sort faster than Merge Sort in practice despite both having O(n log n) average time?',
        a: 'Quick Sort operates in-place with strong CPU cache spatial locality, avoids allocating O(n) temporary merge buffers, and executes a compact inner comparison loop.'
      },
      {
        q: 'What is the difference between Lomuto and Hoare partitioning schemes?',
        a: 'Lomuto partitioning scans from one end and swaps whenever an element is less than the pivot, whereas Hoare partitioning converges two pointers from both ends and swaps only inverted pairs, resulting in fewer swaps on average and better handling of duplicates.'
      },
      {
        q: 'What is the space complexity of Quick Sort?',
        a: 'Quick Sort partitions in-place without an auxiliary array, but recursion consumes O(log n) call stack space on balanced splits and O(n) in the worst case unless tail-call optimization recurses on the smaller partition first.'
      },
      {
        q: 'Is Quick Sort stable?',
        a: 'Standard in-place Quick Sort is unstable because swapping elements across the pivot partition boundary can change the relative order of duplicate keys.'
      }
    ],
    realWorldExamples: [
      'C standard library qsort implementations and C++ std::sort (Introsort, which starts with Quick Sort before falling back to Heap Sort).',
      'Java Arrays.sort() for primitive arrays (int[], double[]), which uses Dual-Pivot Quicksort for high cache throughput.',
      'In-memory analytical query engines sorting primitive numeric columns where stability is unnecessary.'
    ],
    useCases: [
      'Standard library sorting in C (qsort), C++ (std::sort utilizes introspective Quick Sort).',
      'High-throughput in-memory numerical sorting.'
    ]
  },

  heap: {
    title: 'Heap Sort',
    intro: 'Heap Sort is an elegant comparison-based sorting technique based on a Binary Heap data structure. It combines the O(1) auxiliary space of Selection Sort with the O(n log n) efficiency of Merge Sort.',
    howItWorks: 'The array is first converted into a Max-Heap in O(n) time. The root (maximum element) is repeatedly swapped with the last element of the heap, the effective heap size is decreased by one, and heapify is invoked on the root to restore the heap property.',
    stepByStep: [
      'Build a Max-Heap from the input array starting from the bottom-most non-leaf nodes.',
      'The largest value is now at root index 0.',
      'Swap root arr[0] with the last unsorted element arr[i].',
      'Reduce the logical heap size by 1.',
      'Call heapify on index 0 to sift the new root down to its proper position.',
      'Repeat until the entire array is sorted.'
    ],
    pseudocode: `function heapSort(arr):
    n = length(arr)
    // Build max heap
    for i from floor(n/2) - 1 down to 0:
        heapify(arr, n, i)
    // Extract elements
    for i from n - 1 down to 1:
        swap(arr[0], arr[i])
        heapify(arr, i, 0)`,
    javaCode: `public class HeapSort {
    public static void heapSort(int[] arr) {
        int n = arr.length;
        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }
        // Extract elements from heap one by one
        for (int i = n - 1; i > 0; i--) {
            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            heapify(arr, i, 0);
        }
    }

    private static void heapify(int[] arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;

        if (largest != i) {
            int swap = arr[i];
            arr[i] = arr[largest];
            arr[largest] = swap;
            heapify(arr, n, largest);
        }
    }
}`,
    timeComplexity: 'Best, Average, and Worst Case: O(n log n). Heap construction takes O(n) time, followed by n extractions of O(log n) each.',
    spaceComplexity: 'O(1) auxiliary space. Entirely in-place binary tree representation.',
    advantages: [
      'Guaranteed O(n log n) runtime with zero risk of O(n²) degradation.',
      'Minimal O(1) auxiliary memory footprint.',
      'Great worst-case predictability for safety-critical systems.'
    ],
    disadvantages: [
      'Poor cache locality: parent-child index jumps skip across memory pages.',
      'Unstable sort.',
      'Higher constant factors than Quick Sort on random memory.'
    ],
    whenToUse: [
      'When strict O(n log n) runtime guarantees are needed without any risk of quadratic degradation.',
      'When auxiliary memory allocation is restricted to O(1) in-place storage.',
      'Inside embedded real-time systems or priority queue structures.'
    ],
    commonMistakes: [
      'Building the heap top-down with n calls to insert (takes O(n log n)) instead of bottom-up heapify (takes O(n)).',
      'Forgetting that array indexes are 0-based: left is 2i + 1, right is 2i + 2, parent is (i - 1) / 2.',
      'Assuming Heap Sort is stable.'
    ],
    interviewQuestions: [
      {
        q: 'Why does bottom-up build-heap take O(n) time instead of O(n log n)?',
        a: 'Most nodes are located near the bottom of the tree (n/2 leaves at height 0, n/4 nodes at height 1). The sum of heights across all nodes converges to O(n) via an arithmetic-geometric series summation.'
      },
      {
        q: 'What is the main drawback of Heap Sort in practice compared to Quick Sort?',
        a: 'Heap Sort exhibits poor spatial cache locality. Sift-down steps jump across memory by indices 2i+1 and 2i+2, leading to frequent CPU L1/L2 cache misses.'
      },
      {
        q: 'Is Heap Sort stable, and why is it considered strictly in-place?',
        a: 'Heap Sort is unstable because swapping the root maximum element with leaf nodes disrupts the relative order of equal keys. It is strictly in-place because the binary tree structure is mapped directly onto array indices with O(1) extra space.'
      },
      {
        q: 'How is Heap Sort used inside C++ Introsort?',
        a: 'Introsort begins with Quick Sort for cache speed, but switches to Heap Sort whenever recursion depth exceeds 2 * floor(log2(n)) so worst-case O(n log n) time and bounded stack space are guaranteed.'
      },
      {
        q: 'Can Heap Sort find the k largest elements without sorting the whole array?',
        a: 'Yes. After building a max-heap in O(n) time, extracting the root k times takes O(n + k log n) time, which is faster than a full sort when k is small.'
      }
    ],
    realWorldExamples: [
      'Fallback safety algorithm in C++ std::sort (Introsort) to prevent quadratic worst-case attacks.',
      'Real-time and safety-critical embedded systems (avionics, kernel schedulers) requiring O(n log n) worst-case time and O(1) memory.',
      'Priority queue and top-K selection pipelines where elements are extracted incrementally.'
    ],
    useCases: [
      'Embedded and mission-critical systems requiring strict worst-case runtime bounds without dynamic memory allocation.',
      'Priority queue implementations.'
    ]
  },

  shell: {
    title: 'Shell Sort',
    intro: 'Invented by Donald Shell in 1959, Shell Sort is a generalization of Insertion Sort that eliminates the quadratic bottleneck of moving elements only one position at a time.',
    howItWorks: 'It sorts pairs of elements separated by a gap h. The gap decreases in successive passes according to a chosen gap sequence (such as Knuth’s h = 3h + 1). By the time the gap reduces to 1, the array is nearly sorted, enabling the final Insertion Sort pass to finish in linear time.',
    stepByStep: [
      'Determine the initial gap h using a defined sequence (e.g. Knuth: 1, 4, 13, 40...).',
      'Perform gapped insertion sort: compare and shift elements separated by h.',
      'Advance to the next element and repeat until the end of the array.',
      'Reduce the gap (e.g. h = floor(h / 3)).',
      'Continue until h = 1, which performs the final standard insertion pass.'
    ],
    pseudocode: `function shellSort(arr):
    n = length(arr)
    gap = 1
    while gap <= floor(n / 3):
        gap = gap * 3 + 1
    while gap >= 1:
        for i from gap to n - 1:
            temp = arr[i]
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j = j - gap
            arr[j] = temp
        gap = floor(gap / 3)
    return arr`,
    javaCode: `public class ShellSort {
    public static void shellSort(int[] arr) {
        int n = arr.length;
        // Knuth's gap formula: h = 3*h + 1
        int gap = 1;
        while (gap <= n / 3) {
            gap = gap * 3 + 1;
        }
        while (gap >= 1) {
            for (int i = gap; i < n; i++) {
                int temp = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > temp) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = temp;
            }
            gap /= 3;
        }
    }
}`,
    timeComplexity: 'Best Case: O(n log n). Average Case: ~O(n^(3/2)) to O(n^(4/3)) with Knuth sequence. Worst Case: O(n^(3/2)).',
    spaceComplexity: 'O(1) auxiliary space. In-place modification.',
    advantages: [
      'Substantially faster than O(n²) quadratic sorts without requiring recursion or call stacks.',
      'Simple implementation with tiny code footprint.',
      'Adaptive to initial ordering.'
    ],
    disadvantages: [
      'Unstable sort.',
      'Slightly slower than full O(n log n) divide-and-conquer sorts on massive inputs.'
    ],
    whenToUse: [
      'In embedded systems where call-stack memory for recursion is non-existent or dangerous.',
      'For medium-sized arrays (n < 5,000) where its simple non-recursive loops run fast.',
      'In legacy standard C libraries where simplicity and speed were balanced.'
    ],
    commonMistakes: [
      'Using the original Shell gap sequence (n/2, n/4...) which can degrade to O(n²) on certain inputs.',
      'Off-by-one errors in gapped index stepping (j -= gap).',
      'Forgetting that the final pass MUST be gap = 1.'
    ],
    interviewQuestions: [
      {
        q: 'How does Shell Sort achieve sub-quadratic complexity?',
        a: 'By performing insertion sort over gapped sublists, elements take long leaps toward their sorted positions. When the gap becomes 1, the array is already almost sorted, allowing insertion sort to finish in near-linear time.'
      },
      {
        q: 'Why is Knuth’s gap sequence preferred over n / 2?',
        a: 'Knuth’s sequence h = (3^k - 1) / 2 ensures that elements at odd and even positions mix across passes, preventing worst-case parity separation that causes O(n²) behavior.'
      },
      {
        q: 'Is Shell Sort stable, and does it require recursive call stacks?',
        a: 'Shell Sort is unstable because long-distance gap comparisons can jump equal elements past each other. It requires zero recursion and runs entirely with iterative loops, consuming strict O(1) auxiliary memory.'
      },
      {
        q: 'What is the time complexity of Shell Sort?',
        a: 'Shell Sort complexity depends on the gap sequence: Knuth gaps give O(n^(3/2)) worst-case time, while best-case performance on nearly sorted data approaches O(n log n).'
      },
      {
        q: 'When should you choose Shell Sort instead of Quick Sort?',
        a: 'Choose Shell Sort in constrained embedded systems or firmware where recursive call stacks are disallowed and a compact, iterative, in-place algorithm faster than O(n²) sorts is needed.'
      }
    ],
    realWorldExamples: [
      'Embedded microcontrollers and RTOS firmware (such as legacy uClibc and Linux kernel subsystems) where recursion is avoided to protect small stacks.',
      'In-place compression preprocessing and medium-sized lookup table initialization in C.',
      'Teaching how diminishing increments bridge quadratic Insertion Sort to sub-quadratic performance.'
    ],
    useCases: [
      'Microcontrollers and legacy embedded firmware with tiny stack memory.',
      'Medium-sized arrays where recursion overhead is unwanted.'
    ]
  },

  counting: {
    title: 'Counting Sort',
    intro: 'Counting Sort is a non-comparison integer sorting algorithm that runs in linear time by tallying the frequency of distinct key values.',
    howItWorks: 'It maps values to indices in an auxiliary frequency count array. By computing prefix sums (cumulative counts), each element’s exact destination index in the output array is determined directly without pairwise comparisons.',
    stepByStep: [
      'Scan array to find minimum and maximum values to determine offset and range k = max - min + 1.',
      'Allocate count array of size k initialized to 0.',
      'Count occurrences of each element: count[val - min]++.',
      'Compute prefix sums across count array to calculate destination offsets.',
      'Iterate backwards through original array and place each element into output[--count[val - min]].',
      'Copy output back into original array.'
    ],
    pseudocode: `function countingSort(arr):
    minVal = min(arr), maxVal = max(arr)
    k = maxVal - minVal + 1
    count = array of size k filled with 0
    output = array of size length(arr)

    for val in arr:
        count[val - minVal]++
    for i from 1 to k - 1:
        count[i] += count[i - 1]
    for i from length(arr) - 1 down to 0:
        val = arr[i]
        output[--count[val - minVal]] = val
    copy output to arr`,
    javaCode: `public class CountingSort {
    public static void countingSort(int[] arr) {
        if (arr.length <= 1) return;
        int min = arr[0], max = arr[0];
        for (int v : arr) {
            if (v < min) min = v;
            if (v > max) max = v;
        }
        int range = max - min + 1;
        int[] count = new int[range];
        int[] output = new int[arr.length];

        for (int v : arr) count[v - min]++;
        for (int i = 1; i < range; i++) count[i] += count[i - 1];
        for (int i = arr.length - 1; i >= 0; i--) {
            int v = arr[i];
            output[--count[v - min]] = v;
        }
        System.arraycopy(output, 0, arr, 0, arr.length);
    }
}`,
    timeComplexity: 'Best, Average, and Worst Case: O(n + k), where n is array size and k is the range of values (max - min + 1).',
    spaceComplexity: 'O(n + k) auxiliary space for count array and output buffer.',
    advantages: [
      'Strictly linear O(n + k) execution time, beating theoretical comparison-sort limit O(n log n).',
      'Stable sort when processed from right to left.'
    ],
    disadvantages: [
      'Only applicable to integer or discrete keys.',
      'Memory consumption explodes if range k is significantly larger than n.'
    ],
    whenToUse: [
      'When key values are small bounded integers (e.g. grades 0–100, ages 1–120).',
      'As the stable digit-sorting subroutine in Radix Sort.',
      'When sorting millions of items with few distinct discrete keys.'
    ],
    commonMistakes: [
      'Iterating forward (0 to n - 1) during the output placement pass, which breaks stability.',
      'Not supporting negative numbers with an offset (min offset mapping).',
      'Attempting Counting Sort on sparse 64-bit keys, causing OutOfMemoryError.'
    ],
    interviewQuestions: [
      {
        q: 'Why can Counting Sort beat the theoretical lower bound O(n log n)?',
        a: 'The O(n log n) bound applies strictly to comparison-based sorting models (decision trees). Counting Sort uses direct integer indexing instead of pairwise comparisons.'
      },
      {
        q: 'Why must we iterate in reverse during the placement phase?',
        a: 'To guarantee stability. When duplicate keys exist, iterating backwards ensures that the element appearing last in the input is placed at the highest available prefix slot.'
      },
      {
        q: 'When does Counting Sort become inefficient compared to comparison sorts?',
        a: 'When the key range k is much larger than n (e.g., k = O(n²)). In that scenario, both runtime O(n + k) and auxiliary count array space become prohibitive compared to O(n log n) comparison sorts.'
      },
      {
        q: 'Can Counting Sort handle negative integers?',
        a: 'Yes. By subtracting the minimum value (index = val - min), negative integers shift cleanly into zero-based array indices over a count array of size max - min + 1.'
      },
      {
        q: 'How is Counting Sort related to Radix Sort?',
        a: 'LSD Radix Sort relies on Counting Sort (with base b = 10 or 256) as its stable subroutine to sort keys one digit or byte at a time.'
      }
    ],
    realWorldExamples: [
      'Sorting bounded discrete records such as exam scores (0–100), HTTP status codes, character histograms, and age brackets.',
      'Serving as the stable digit-pass subroutine inside LSD Radix Sort and suffix array construction (SA-IS).',
      'Image processing histogram equalization and pixel intensity binning (8-bit values 0–255).'
    ],
    useCases: [
      'Subroutine inside Radix Sort.',
      'Sorting exam scores, ages, or dense integer keys with known bounded ranges.'
    ]
  },

  radix: {
    title: 'Radix Sort',
    intro: 'Radix Sort is a non-comparison integer sorting algorithm that avoids direct element-to-element comparisons by grouping keys by individual digits from least significant to most significant (LSD).',
    howItWorks: 'Starting with the 1s place digit, elements are stably distributed into 10 buckets (for base 10) and recollected. The process repeats for 10s, 100s, and higher place values. Negative numbers are handled by partitioning and recombining.',
    stepByStep: [
      'Partition array into negative and non-negative sets.',
      'Find the maximum absolute value to determine total digit passes d.',
      'Initialize exp = 1 (1s digit place).',
      'While max / exp > 0:',
      '  Distribute numbers into buckets [0..9] based on (val / exp) % 10.',
      '  Collect numbers back into array preserving stable bucket order.',
      '  exp *= 10.',
      'Recombine negative and non-negative partitions according to sort order.'
    ],
    pseudocode: `function radixSort(arr):
    maxVal = max(abs(x) for x in arr)
    exp = 1
    while maxVal / exp > 0:
        countingSortByDigit(arr, exp)
        exp *= 10`,
    javaCode: `public class RadixSort {
    public static void radixSort(int[] arr) {
        if (arr.length <= 1) return;
        // Separate negatives and non-negatives
        java.util.List<Integer> neg = new java.util.ArrayList<>();
        java.util.List<Integer> pos = new java.util.ArrayList<>();
        for (int v : arr) {
            if (v < 0) neg.add(-v);
            else pos.add(v);
        }
        sortLSD(pos);
        sortLSD(neg);
        int idx = 0;
        for (int i = neg.size() - 1; i >= 0; i--) arr[idx++] = -neg.get(i);
        for (int v : pos) arr[idx++] = v;
    }

    private static void sortLSD(java.util.List<Integer> list) {
        if (list.size() <= 1) return;
        int max = java.util.Collections.max(list);
        for (int exp = 1; max / exp > 0; exp *= 10) {
            int[] count = new int[10];
            int[] output = new int[list.size()];
            for (int v : list) count[(v / exp) % 10]++;
            for (int i = 1; i < 10; i++) count[i] += count[i - 1];
            for (int i = list.size() - 1; i >= 0; i--) {
                int v = list.get(i);
                output[--count[(v / exp) % 10]] = v;
            }
            for (int i = 0; i < list.size(); i++) list.set(i, output[i]);
        }
    }
}`,
    timeComplexity: 'Best, Average, and Worst Case: O(d · (n + b)), where d is number of digits and b is base (b = 10). When d is constant, this is effectively linear O(n).',
    spaceComplexity: 'O(n + b) auxiliary space for bucket counts and output buffer.',
    advantages: [
      'Linear time complexity O(n) for fixed-width keys.',
      'Preserves original relative order (stable).'
    ],
    disadvantages: [
      'Requires extra memory allocation.',
      'Slower than Quick Sort if digit width d is large compared to log n.'
    ],
    whenToUse: [
      'When keys have uniform fixed bit/digit length (e.g. 32-bit integers, ZIP codes, dates).',
      'When linear time sorting is required across multi-field records.'
    ],
    commonMistakes: [
      'Using an unstable subroutine for digit sorting (destroys prior digit order).',
      'Failing to handle negative numbers properly.',
      'Assuming it is faster than Quick Sort for all inputs without considering digit overhead d.'
    ],
    interviewQuestions: [
      {
        q: 'Why must the digit-sorting subroutine in LSD Radix Sort be stable?',
        a: 'If a subsequent digit sort is not stable, it will scramble the ordering already established by less significant digits, corrupting the final sorted result.'
      },
      {
        q: 'What is the difference between LSD and MSD Radix Sort?',
        a: 'LSD starts at the least significant digit and processes globally; MSD starts at the most significant digit and requires recursive sub-bucket partitioning.'
      },
      {
        q: 'Can Radix Sort handle floating point numbers or negative integers?',
        a: 'Yes. Negative numbers can be separated into negative and positive partitions or offset. IEEE 754 floating-point numbers can be sorted by mapping their bit representations to monotonic unsigned integer order.'
      },
      {
        q: 'What is the time and space complexity of Radix Sort?',
        a: 'Radix Sort runs in O(d · (n + b)) time and O(n + b) auxiliary space, where d is the number of digits and b is the radix base (such as 10 or 256).'
      },
      {
        q: 'When is Radix Sort slower than Quick Sort?',
        a: 'When datasets are small or keys require many digit passes d relative to log2(n), the memory allocation and pass overhead of Radix Sort can underperform in-place Quick Sort.'
      }
    ],
    realWorldExamples: [
      'High-throughput GPU and SIMD parallel sorting (e.g., NVIDIA CUB / Thrust radix sort) on 32-bit and 64-bit integer keys.',
      'Sorting fixed-width IPv4 addresses, timestamps, postal codes, and multi-field lexicographical strings.',
      'Suffix array construction and inverted index building in full-text search engines.'
    ],
    useCases: [
      'Sorting fixed-length strings, dates, IP addresses, and uniform integer IDs.',
      'Suffix array construction algorithms.'
    ]
  },

  bucket: {
    title: 'Bucket Sort',
    intro: 'Bucket Sort distributes elements into a series of distinct buckets based on value intervals. Each bucket is then sorted individually using an auxiliary algorithm (typically Insertion Sort) and concatenated.',
    howItWorks: 'The algorithm normalizes each input value across the range [min..max] to compute its corresponding bucket index. Assuming values are uniformly distributed, each bucket contains a small number of elements that sort in near-linear time.',
    stepByStep: [
      'Find the minimum and maximum values in the array.',
      'Create k empty buckets.',
      'For each element, calculate its target bucket index: floor((val - min) / range * k).',
      'Insert the element into its assigned bucket.',
      'Sort each bucket individually (using Insertion Sort).',
      'Concatenate all sorted buckets sequentially back into the main array.'
    ],
    pseudocode: `function bucketSort(arr, k):
    minVal = min(arr), maxVal = max(arr)
    buckets = array of k empty lists
    for val in arr:
        idx = floor(((val - minVal) / (maxVal - minVal)) * k)
        buckets[clamp(idx, 0, k - 1)].append(val)
    for b in buckets:
        insertionSort(b)
    return concatenate(buckets)`,
    javaCode: `public class BucketSort {
    public static void bucketSort(int[] arr) {
        if (arr.length <= 1) return;
        int min = arr[0], max = arr[0];
        for (int v : arr) {
            if (v < min) min = v;
            if (v > max) max = v;
        }
        if (min == max) return;

        int k = Math.max(3, (int) Math.sqrt(arr.length));
        java.util.List<Integer>[] buckets = new java.util.List[k];
        for (int i = 0; i < k; i++) buckets[i] = new java.util.ArrayList<>();

        double range = max - min;
        for (int v : arr) {
            int bIdx = (int) (((v - min) / range) * k);
            if (bIdx >= k) bIdx = k - 1;
            buckets[bIdx].add(v);
        }

        int writeIdx = 0;
        for (java.util.List<Integer> bucket : buckets) {
            java.util.Collections.sort(bucket);
            for (int v : bucket) arr[writeIdx++] = v;
        }
    }
}`,
    timeComplexity: 'Best and Average Case: O(n + k) on uniformly distributed data. Worst Case: O(n²) if all elements cluster into a single bucket.',
    spaceComplexity: 'O(n + k) auxiliary space for bucket containers.',
    advantages: [
      'Very fast linear expected runtime O(n) on uniformly distributed data.',
      'Naturally parallelizable: buckets can be processed simultaneously on different CPU threads.'
    ],
    disadvantages: [
      'Vulnerable to clustering (skewed data causes quadratic degradation).',
      'Requires extra memory allocation for bucket lists.'
    ],
    whenToUse: [
      'When inputs are uniformly distributed floating-point numbers or scores over a known range.',
      'In distributed computing systems (MapReduce partition phases).'
    ],
    commonMistakes: [
      'Index out of bounds when normalizing val == max (must clamp to k - 1).',
      'Applying Bucket Sort to heavily skewed or clustered data, degrading to O(n²).'
    ],
    interviewQuestions: [
      {
        q: 'Under what condition does Bucket Sort achieve O(n) linear performance?',
        a: 'When input values are uniformly and independently distributed across the numerical domain, so that the expected number of items in each bucket is small (O(1)).'
      },
      {
        q: 'What causes Bucket Sort to degrade to O(n²) worst-case performance?',
        a: 'If input data is severely skewed or contains clustered values that all hash into the same single bucket, the algorithm collapses into sorting that single bucket with the secondary sort (e.g., Insertion Sort), yielding O(n²) quadratic runtime.'
      },
      {
        q: 'How does Bucket Sort differ from Counting Sort?',
        a: 'Counting Sort tallies exact discrete integer values into precise count bins with zero collisions. Bucket Sort maps continuous or floating-point values into range intervals, requiring each non-empty bucket to be sorted independently before concatenation.'
      },
      {
        q: 'Is Bucket Sort stable and in-place?',
        a: 'Bucket Sort is out-of-place because it requires O(n + k) auxiliary bucket storage. It is stable as long as elements are appended to buckets in input order and each bucket is sorted with a stable algorithm such as Insertion Sort.'
      },
      {
        q: 'Why is Bucket Sort well suited for parallel or distributed systems?',
        a: 'Once elements are partitioned into disjoint value-range buckets, every bucket can be sorted independently on separate CPU threads or cluster worker nodes without synchronization.'
      }
    ],
    realWorldExamples: [
      'Sorting normalized floating-point scores, probabilities [0.0, 1.0), and uniform sensor telemetry.',
      'Distributed range partitioning in Apache Spark, Hadoop TeraSort, and MapReduce shuffle stages.',
      'Spatial hashing and bounding-box binning in computational geometry and collision detection.'
    ],
    useCases: [
      'Sorting floating point numbers uniformly distributed over a known interval.',
      'Distributed computing (MapReduce scatter-gather sorting).'
    ]
  },

  cocktail: {
    title: 'Cocktail Sort',
    intro: 'Cocktail Sort (also known as Bidirectional Bubble Sort, Cocktail Shaker Sort, or Ripple Sort) is a variation of Bubble Sort that traverses the array in both directions alternately.',
    howItWorks: 'While standard Bubble Sort only moves from left to right, Cocktail Sort alternates: a forward pass bubbles the largest unsorted element to the end, followed by a backward pass bubbling the smallest unsorted element to the beginning. This solves the "turtle problem" where small values at the end of the array move very slowly.',
    stepByStep: [
      'Initialize start = 0, end = n - 1, and swapped = true.',
      'Forward pass: iterate from start to end - 1, swapping adjacent elements if out of order.',
      'Decrement end and check if any swap occurred; if not, break.',
      'Backward pass: iterate from end - 1 down to start, swapping adjacent elements if out of order.',
      'Increment start and repeat until no swaps are made.'
    ],
    pseudocode: `function cocktailSort(arr):
    start = 0, end = length(arr) - 1, swapped = true
    while swapped:
        swapped = false
        for i from start to end - 1:
            if arr[i] > arr[i + 1]:
                swap(arr[i], arr[i + 1])
                swapped = true
        end = end - 1
        if not swapped: break
        swapped = false
        for i from end - 1 down to start:
            if arr[i] > arr[i + 1]:
                swap(arr[i], arr[i + 1])
                swapped = true
        start = start + 1`,
    javaCode: `public class CocktailSort {
    public static void cocktailSort(int[] arr) {
        boolean swapped = true;
        int start = 0;
        int end = arr.length - 1;

        while (swapped) {
            swapped = false;
            // Forward pass
            for (int i = start; i < end; i++) {
                if (arr[i] > arr[i + 1]) {
                    int temp = arr[i];
                    arr[i] = arr[i + 1];
                    arr[i + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
            swapped = false;
            end--;

            // Backward pass
            for (int i = end - 1; i >= start; i--) {
                if (arr[i] > arr[i + 1]) {
                    int temp = arr[i];
                    arr[i] = arr[i + 1];
                    arr[i + 1] = temp;
                    swapped = true;
                }
            }
            start++;
        }
    }
}`,
    timeComplexity: 'Best Case: O(n) when array is already sorted. Average and Worst Case: O(n²) comparisons and swaps.',
    spaceComplexity: 'O(1) auxiliary space. In-place bidirectional swaps.',
    advantages: [
      'Alleviates the "turtle problem" in Bubble Sort where small elements at the end take many passes to travel to the front.',
      'Stable in-place sorting.',
      'Adaptive to pre-sorted elements.'
    ],
    disadvantages: [
      'Still O(n²) asymptotic complexity on random permutations.',
      'More complex than simple Bubble Sort without improving theoretical asymptotic upper bounds.'
    ],
    whenToUse: [
      'When teaching directional comparison mechanics.',
      'On lists where extreme values occur near the wrong boundary.'
    ],
    commonMistakes: [
      'Forgetting to reset the swapped flag between forward and backward passes.',
      'Incorrect boundary updates for start and end.'
    ],
    interviewQuestions: [
      {
        q: 'What is the "turtle and rabbit" problem in Bubble Sort?',
        a: 'Large elements ("rabbits") move rapidly to the end in a single pass, but small elements near the end ("turtles") move only one index left per pass. Cocktail Sort solves this by reversing pass direction.'
      },
      {
        q: 'How does Cocktail Sort improve upon standard Bubble Sort?',
        a: 'Cocktail Sort shares the same O(n²) worst-case asymptotic bound as Bubble Sort, but its backward pass moves small trailing elements ("turtles") directly toward the front in each iteration rather than one slot per pass, reducing pass count on inputs with displaced boundary elements.'
      },
      {
        q: 'Is Cocktail Sort stable and in-place?',
        a: 'Yes, Cocktail Sort is strictly stable and in-place. Because it only swaps adjacent elements when one is strictly greater than its neighbor in both forward and backward passes, the relative order of identical elements is preserved with O(1) memory.'
      },
      {
        q: 'What is the best-case time complexity of Cocktail Sort?',
        a: 'On an already sorted array, Cocktail Sort completes in O(n) time because the first forward pass performs n - 1 comparisons with zero swaps and exits early.'
      },
      {
        q: 'Why does Insertion Sort still outperform Cocktail Sort on nearly sorted data?',
        a: 'Insertion Sort shifts elements directly into place with one write per move instead of swapping pairs back and forth, resulting in fewer memory writes and better cache efficiency.'
      }
    ],
    realWorldExamples: [
      'Algorithmic pedagogy demonstrating bidirectional boundary shrinking and symmetry in exchange sorts.',
      'Small nearly ordered lists where a single small outlier resides at the tail end (e.g., [2, 3, 4, 5, 1]).',
      'Hardware or visual demonstrations contrasting unidirectional vs. bidirectional pass propagation.'
    ],
    useCases: [
      'Educational comparisons highlighting directional bias in sorting algorithms.',
      'Lists with mostly sorted values where outliers occur at either extreme.'
    ]
  },

  tim: {
    title: 'Tim Sort',
    intro: 'Invented by Tim Peters in 2002 for the Python programming language, Tim Sort is a high-performance, adaptive hybrid sorting algorithm derived from Merge Sort and Insertion Sort.',
    howItWorks: 'Real-world data often contains pre-existing ascending or descending segments ("natural runs"). TimSort identifies these runs, reverses strictly descending runs to ascending in linear time, extends short runs to a threshold minRun using Insertion Sort, and pushes runs onto a stack where they are merged using balanced invariants.',
    stepByStep: [
      'Calculate minRun based on array size (typically 32 to 64).',
      'Scan array to identify natural runs (monotonically increasing or strictly decreasing).',
      'Reverse strictly decreasing runs in-place.',
      'If a run is shorter than minRun, extend it using Insertion Sort.',
      'Push run boundaries onto a stack.',
      'Merge adjacent runs on the stack maintaining stability and balanced run lengths.',
      'Repeat until all runs are consolidated into one sorted array.'
    ],
    pseudocode: `function timSort(arr):
    minRun = calculateMinRun(length(arr))
    runs = []
    i = 0
    while i < length(arr):
        run = findNaturalRun(arr, i)
        if length(run) < minRun:
            extendWithInsertionSort(arr, i, minRun)
        runs.push(run)
        collapseRunsOnStack(runs)
    mergeRemainingRuns(runs)`,
    javaCode: `public class TimSort {
    private static final int MIN_MERGE = 32;

    public static void timSort(int[] arr) {
        int n = arr.length;
        int minRun = minRunLength(n);

        // Sort individual subarrays of size minRun with Insertion Sort
        for (int i = 0; i < n; i += minRun) {
            insertionSort(arr, i, Math.min(i + minRun - 1, n - 1));
        }

        // Merge runs
        for (int size = minRun; size < n; size = 2 * size) {
            for (int left = 0; left < n; left += 2 * size) {
                int mid = left + size - 1;
                int right = Math.min((left + 2 * size - 1), (n - 1));
                if (mid < right) {
                    merge(arr, left, mid, right);
                }
            }
        }
    }

    private static int minRunLength(int n) {
        int r = 0;
        while (n >= MIN_MERGE) {
            r |= (n & 1);
            n >>= 1;
        }
        return n + r;
    }

    private static void insertionSort(int[] arr, int left, int right) {
        for (int i = left + 1; i <= right; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= left && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    private static void merge(int[] arr, int l, int m, int r) {
        int len1 = m - l + 1, len2 = r - m;
        int[] left = new int[len1];
        int[] right = new int[len2];
        System.arraycopy(arr, l, left, 0, len1);
        System.arraycopy(arr, m + 1, right, 0, len2);

        int i = 0, j = 0, k = l;
        while (i < len1 && j < len2) {
            if (left[i] <= right[j]) arr[k++] = left[i++];
            else arr[k++] = right[j++];
        }
        while (i < len1) arr[k++] = left[i++];
        while (j < len2) arr[k++] = right[j++];
    }
}`,
    timeComplexity: 'Best Case: O(n) on pre-sorted data. Average and Worst Case: O(n log n) with superior real-world constant factors.',
    spaceComplexity: 'O(n) auxiliary space for temporary merge buffers.',
    advantages: [
      'The gold standard for real-world sorting: default algorithm in Python, Java, Android, and V8 JavaScript engine.',
      'Super-adaptive: near O(n) on partially sorted data with existing runs.',
      'Stable sorting algorithm.'
    ],
    disadvantages: [
      'Significant code complexity and memory management logic compared to simple Quick Sort.',
      'Requires auxiliary merge memory.'
    ],
    whenToUse: [
      'When sorting real-world reference types or complex datasets.',
      'When stability and guaranteed O(n log n) are needed with exceptional adaptive speeds.',
      'Default standard in Python (list.sort) and Java (Arrays.sort(Object[])).'
    ],
    commonMistakes: [
      'Using arbitrary minRun sizes; minRun should be chosen in [32, 64] such that n / minRun is at or slightly less than a power of 2.',
      'Assuming TimSort is merely MergeSort renamed; genuine TimSort requires natural run detection and short run extension.'
    ],
    interviewQuestions: [
      {
        q: 'Why was TimSort adopted by Python and Java as their default sorting algorithm?',
        a: 'Because real-world data is rarely uniformly random; it typically contains pre-sorted or partially-sorted runs. TimSort exploits this pattern to approach O(n) time on structured data while preserving strict O(n log n) worst-case stability.'
      },
      {
        q: 'How does TimSort handle strictly descending natural runs?',
        a: 'It detects them and reverses them in-place in linear time before pushing them to the run stack, converting descending sequences to ascending order with minimal comparisons.'
      },
      {
        q: 'What is the minrun parameter in TimSort and why is it chosen between 32 and 64?',
        a: 'The minrun is calculated so that n / minrun is at or slightly less than a power of 2, ensuring balanced two-way merges on the stack. Between 32 and 64 elements, binary insertion sort operates with strong CPU cache locality.'
      },
      {
        q: 'What is the space complexity of Tim Sort and is it stable?',
        a: 'Tim Sort is stable and requires O(n) auxiliary space (up to n/2 temporary slots in the worst-case merge) to consolidate runs without breaking relative order.'
      },
      {
        q: 'How does galloping mode optimize merging in Tim Sort?',
        a: 'When one run repeatedly wins consecutive comparisons during a merge, Tim Sort switches to exponential (galloping) search followed by binary search to copy entire blocks of elements at once.'
      }
    ],
    realWorldExamples: [
      'Python built-in list.sort() and sorted() functions (originally designed by Tim Peters in 2002).',
      'Java Arrays.sort(Object[]) and Collections.sort() for reference types requiring guaranteed stability.',
      'Android OS (Java runtime) and V8 JavaScript Array.prototype.sort() (which uses a TimSort variant for spec-compliant stability).'
    ],
    useCases: [
      'Default general-purpose sorting algorithm in Python (sort, sorted) and Java (Arrays.sort for reference types).',
      'Industrial data pipelines sorting real-world data containing natural sub-runs.'
    ]
  }
};

// Augment each educational content item with all 5 verified language implementations
for (const [id, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  if (EDUCATIONAL_CONTENT[id]) {
    EDUCATIONAL_CONTENT[id].implementations = impls;
    EDUCATIONAL_CONTENT[id].javaCode = impls.java;
    EDUCATIONAL_CONTENT[id].cCode = impls.c;
    EDUCATIONAL_CONTENT[id].cppCode = impls.cpp;
    EDUCATIONAL_CONTENT[id].pythonCode = impls.python;
    EDUCATIONAL_CONTENT[id].jsCode = impls.javascript;
  }
}

/**
 * Contextually related algorithms for internal cross-linking.
 * Every algorithm links to 3 relevant companion sorting algorithms.
 */
export const RELATED_ALGORITHMS = {
  bubble: [
    { slug: 'cocktail-sort', name: 'Cocktail Sort', reason: 'Bidirectional variant that eliminates slow-moving turtle elements.' },
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'Adaptive O(n) companion with far fewer memory writes.' },
    { slug: 'selection-sort', name: 'Selection Sort', reason: 'Alternative elementary comparison sort with strictly O(n) swaps.' }
  ],
  selection: [
    { slug: 'heap-sort', name: 'Heap Sort', reason: 'Logarithmic priority-queue optimization of selection sort mechanics.' },
    { slug: 'bubble-sort', name: 'Bubble Sort', reason: 'Elementary exchange sort comparing adjacent pairs.' },
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'Stable elementary sort suited for nearly sorted inputs.' }
  ],
  insertion: [
    { slug: 'shell-sort', name: 'Shell Sort', reason: 'Generalized diminishing gap sequence extension of insertion sort.' },
    { slug: 'tim-sort', name: 'Tim Sort', reason: 'Industrial hybrid using binary insertion sort for small runs.' },
    { slug: 'bubble-sort', name: 'Bubble Sort', reason: 'Alternative elementary sort with O(n) best-case detection.' }
  ],
  merge: [
    { slug: 'tim-sort', name: 'Tim Sort', reason: 'Adaptive hybrid combining merge sort with natural run detection.' },
    { slug: 'quick-sort', name: 'Quick Sort', reason: 'Divide-and-conquer counterpart with in-place partitioning.' },
    { slug: 'heap-sort', name: 'Heap Sort', reason: 'Guaranteed O(n log n) comparison baseline with strict O(1) space.' }
  ],
  quick: [
    { slug: 'merge-sort', name: 'Merge Sort', reason: 'Stable divide-and-conquer alternative with guaranteed O(n log n).' },
    { slug: 'heap-sort', name: 'Heap Sort', reason: 'In-place O(n log n) sorting without worst-case quadratic degradation.' },
    { slug: 'shell-sort', name: 'Shell Sort', reason: 'Sub-quadratic in-place sort with zero recursion call stack overhead.' }
  ],
  heap: [
    { slug: 'selection-sort', name: 'Selection Sort', reason: 'The basic O(n²) selection concept that binary heaps accelerate.' },
    { slug: 'quick-sort', name: 'Quick Sort', reason: 'Faster average-case in-place sort with O(n log n) performance.' },
    { slug: 'merge-sort', name: 'Merge Sort', reason: 'Stable O(n log n) alternative when extra space is permissible.' }
  ],
  shell: [
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'The base algorithm executed across diminishing gap intervals.' },
    { slug: 'quick-sort', name: 'Quick Sort', reason: 'High-performance in-place comparator for general-purpose sorting.' },
    { slug: 'tim-sort', name: 'Tim Sort', reason: 'Modern hybrid algorithm outperforming classic gap sequences.' }
  ],
  counting: [
    { slug: 'radix-sort', name: 'Radix Sort', reason: 'Multi-digit extension using counting sort as its stable subroutine.' },
    { slug: 'bucket-sort', name: 'Bucket Sort', reason: 'Distribution sort partitioning values across interval buckets.' },
    { slug: 'bubble-sort', name: 'Bubble Sort', reason: 'Contrast linear non-comparison tallying with quadratic comparisons.' }
  ],
  radix: [
    { slug: 'counting-sort', name: 'Counting Sort', reason: 'The stable linear subroutine used to sort each individual digit.' },
    { slug: 'bucket-sort', name: 'Bucket Sort', reason: 'Alternative distribution sort grouping elements into buckets.' },
    { slug: 'quick-sort', name: 'Quick Sort', reason: 'General comparison baseline when keys are not discrete integers.' }
  ],
  bucket: [
    { slug: 'counting-sort', name: 'Counting Sort', reason: 'Integer distribution sort operating over discrete key ranges.' },
    { slug: 'radix-sort', name: 'Radix Sort', reason: 'Digit-by-digit distribution sort with predictable pass count.' },
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'The standard algorithm used to sort individual bucket lists.' }
  ],
  cocktail: [
    { slug: 'bubble-sort', name: 'Bubble Sort', reason: 'The unidirectional foundation that cocktail sort optimizes.' },
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'More efficient O(n²) adaptive sort for partially ordered arrays.' },
    { slug: 'shell-sort', name: 'Shell Sort', reason: 'Gap-based sort also designed to eliminate turtle elements quickly.' }
  ],
  tim: [
    { slug: 'merge-sort', name: 'Merge Sort', reason: 'The underlying balanced merge framework utilized for run consolidation.' },
    { slug: 'insertion-sort', name: 'Insertion Sort', reason: 'Binary insertion sort used to construct minimal run lengths.' },
    { slug: 'quick-sort', name: 'Quick Sort', reason: 'The primary general-purpose rival in language standard libraries.' }
  ]
};

