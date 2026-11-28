/**
 * SortingLab — Complete Educational Content Repository
 * Contains in-depth technical explanations, step-by-step algorithms,
 * clean and verified Java implementations, pseudocode, pros/cons, and real-world use cases.
 */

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
    useCases: [
      'Default general-purpose sorting algorithm in Python (sort, sorted) and Java (Arrays.sort for reference types).',
      'Industrial data pipelines sorting real-world data containing natural sub-runs.'
    ]
  }
};
