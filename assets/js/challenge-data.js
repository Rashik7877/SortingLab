/**
 * SortingLab — Curated 100-Question DSA Challenge Bank
 * Technically accurate, high-quality questions for all 12 sorting algorithms.
 * Exactly 100 unique questions (q1 to q100) mapped to 12 algorithm challenge sets (10 questions each).
 */

import { CHALLENGE_FEEDBACK } from './challenge-feedback.js';

export const QUESTION_BANK = {
  // ==========================================
  // BUBBLE SORT (q1 - q6)
  // ==========================================
  q1: {
    id: "q1",
    question: "What is the worst-case time complexity of Bubble Sort and when does it occur?",
    codeSnippet: null,
    options: [
      "O(n) when array is already sorted",
      "O(n log n) when array contains random numbers",
      "O(n²) when the array is sorted in reverse order",
      "O(n²) only when all elements are identical"
    ],
    correctIndex: 2,
    explanation: "In the worst case (reverse sorted array), every adjacent pair is inverted, requiring n(n - 1)/2 comparisons and the maximum number of swaps, leading to O(n²) time complexity.",
    type: "complexity",
    difficulty: "beginner"
  },
  q2: {
    id: "q2",
    question: "How does the 'swapped' boolean flag optimize Bubble Sort?",
    codeSnippet: `boolean swapped = false;
for (int j = 0; j < n - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
        swapped = true;
    }
}
if (!swapped) break;`,
    options: [
      "It reduces space complexity from O(n) to O(1)",
      "It allows early termination in O(n) time if no swaps occur during a pass",
      "It eliminates the outer loop entirely",
      "It converts Bubble Sort into an unstable sorting algorithm"
    ],
    correctIndex: 1,
    explanation: "If an entire pass completes without swapping any adjacent pair, the array is already sorted. Breaking immediately reduces best-case time complexity to linear O(n).",
    type: "code",
    difficulty: "beginner"
  },
  q3: {
    id: "q3",
    question: "After k passes of standard Bubble Sort on an array of size n, which portion of the array is guaranteed to be sorted?",
    codeSnippet: null,
    options: [
      "The first k elements",
      "The last k elements",
      "The middle k elements",
      "No portion is guaranteed until all n passes finish"
    ],
    correctIndex: 1,
    explanation: "In each pass, the largest remaining unsorted element 'bubbles up' to its correct final position at the end. After k passes, the last k elements are in their correct sorted order.",
    type: "trace",
    difficulty: "beginner"
  },
  q4: {
    id: "q4",
    question: "Why is standard Bubble Sort classified as a stable sorting algorithm?",
    codeSnippet: null,
    options: [
      "Because it runs in O(1) auxiliary space",
      "Because it never swaps adjacent elements when their values are equal (arr[j] > arr[j+1])",
      "Because it operates recursively",
      "Because it sorts elements in non-decreasing order"
    ],
    correctIndex: 1,
    explanation: "Stability is preserved because adjacent elements are only swapped when arr[j] is strictly greater than arr[j+1]. Equal elements never cross each other.",
    type: "stability",
    difficulty: "intermediate"
  },
  q5: {
    id: "q5",
    question: "Given array [5, 1, 4, 2, 8], what will the array look like after the first pass of Bubble Sort?",
    codeSnippet: null,
    options: [
      "[1, 4, 2, 5, 8]",
      "[1, 2, 4, 5, 8]",
      "[5, 1, 2, 4, 8]",
      "[1, 5, 4, 2, 8]"
    ],
    correctIndex: 0,
    explanation: "Pass 1 comparisons: (5,1)->swap [1,5,4,2,8], (5,4)->swap [1,4,5,2,8], (5,2)->swap [1,4,2,5,8], (5,8)->no swap [1,4,2,5,8].",
    type: "trace",
    difficulty: "beginner"
  },
  q6: {
    id: "q6",
    question: "What is the maximum number of swaps Bubble Sort can perform on an array of size n?",
    codeSnippet: null,
    options: [
      "n - 1",
      "n(n - 1) / 2",
      "n²",
      "2ⁿ"
    ],
    correctIndex: 1,
    explanation: "The maximum number of swaps equals the maximum number of inversions in an array of size n, which occurs when the array is in reverse order: n(n - 1) / 2.",
    type: "complexity",
    difficulty: "intermediate"
  },

  // ==========================================
  // SELECTION SORT (q7 - q12)
  // ==========================================
  q7: {
    id: "q7",
    question: "What is the primary advantage of Selection Sort over Bubble Sort and Insertion Sort?",
    codeSnippet: null,
    options: [
      "Selection Sort has O(n log n) average time complexity",
      "Selection Sort performs at most O(n) swaps (writes to memory)",
      "Selection Sort is stable by default on arrays",
      "Selection Sort runs in O(n) time on sorted inputs"
    ],
    correctIndex: 1,
    explanation: "Selection Sort performs at most n - 1 swaps regardless of input permutation, making it ideal when write operations to memory (e.g. Flash/EEPROM) are significantly more expensive than reads.",
    type: "concept",
    difficulty: "intermediate"
  },
  q8: {
    id: "q8",
    question: "What is the best-case time complexity of standard Selection Sort?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
    ],
    correctIndex: 3,
    explanation: "Even if the array is already sorted, Selection Sort still scans the entire remaining unsorted subarray to find the minimum element in every pass: (n-1) + (n-2) + ... + 1 = O(n²) comparisons.",
    type: "complexity",
    difficulty: "beginner"
  },
  q9: {
    id: "q9",
    question: "Why is standard array-based Selection Sort generally unstable?",
    codeSnippet: null,
    options: [
      "Because it uses O(n) extra space",
      "Because long-distance swaps can move an element past an identical element",
      "Because it compares elements in reverse order",
      "Because it divides the array into subproblems"
    ],
    correctIndex: 1,
    explanation: "Swapping the minimum element with the element at the beginning of the unsorted segment can jump over duplicate keys, altering their relative order (e.g. [4a, 4b, 2] -> 2 swaps with 4a -> [2, 4b, 4a]).",
    type: "stability",
    difficulty: "intermediate"
  },
  q10: {
    id: "q10",
    question: "Given array [64, 25, 12, 22, 11], what is the array after 2 iterations of Selection Sort?",
    codeSnippet: null,
    options: [
      "[11, 12, 22, 25, 64]",
      "[11, 12, 64, 25, 22]",
      "[11, 25, 12, 22, 64]",
      "[11, 12, 25, 22, 64]"
    ],
    correctIndex: 3,
    explanation: "Iteration 1 finds min 11 at index 4 and swaps it with index 0 (64) -> [11, 25, 12, 22, 64]. Iteration 2 scans [25, 12, 22, 64], finds min 12 at index 2, and swaps it with index 1 (25) -> [11, 12, 25, 22, 64].",
    type: "trace",
    difficulty: "intermediate"
  },
  q11: {
    id: "q11",
    question: "How many total comparisons does Selection Sort make on ANY array of size n?",
    codeSnippet: null,
    options: [
      "n - 1",
      "n log n",
      "n(n - 1) / 2",
      "Depends entirely on the input order"
    ],
    correctIndex: 2,
    explanation: "Selection Sort always performs exactly (n-1) + (n-2) + ... + 1 = n(n - 1) / 2 comparisons, completely independent of whether the input is sorted, reverse sorted, or random.",
    type: "complexity",
    difficulty: "beginner"
  },
  q12: {
    id: "q12",
    question: "Can Selection Sort be made stable? If so, what is the trade-off?",
    codeSnippet: null,
    options: [
      "No, it is mathematically impossible",
      "Yes, by shifting intermediate elements instead of swapping, but this increases writes from O(n) to O(n²)",
      "Yes, by using a min-heap, reducing time to O(log n)",
      "Yes, by checking if elements are negative"
    ],
    correctIndex: 1,
    explanation: "Instead of swapping the minimum into place, we can insert it and shift all intermediate elements rightward. This preserves stability but loses the O(n) write advantage.",
    type: "edge-case",
    difficulty: "advanced"
  },

  // ==========================================
  // INSERTION SORT (q13 - q18)
  // ==========================================
  q13: {
    id: "q13",
    question: "What is the time complexity of Insertion Sort on an array that is already sorted?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
    ],
    correctIndex: 1,
    explanation: "When already sorted, the while-loop condition (arr[j] > key) fails on the first comparison for every element, resulting in exactly n - 1 comparisons and 0 shifts: O(n) time.",
    type: "complexity",
    difficulty: "beginner"
  },
  q14: {
    id: "q14",
    question: "Why is Insertion Sort often used as the base case in hybrid algorithms like TimSort and IntroSort?",
    codeSnippet: null,
    options: [
      "It has O(1) space and very low constant factors on small arrays (n ≤ 32)",
      "It has O(n log n) worst-case time complexity",
      "It works without comparing keys",
      "It can be easily parallelized across GPU threads"
    ],
    correctIndex: 0,
    explanation: "Insertion Sort has minimal overhead, excellent cache locality, is adaptive, and outperforms O(n log n) divide-and-conquer algorithms on small sub-arrays (n < 16-32).",
    type: "concept",
    difficulty: "intermediate"
  },
  q15: {
    id: "q15",
    question: "What property describes an algorithm whose running time is proportional to the number of inversions in the input?",
    codeSnippet: null,
    options: [
      "Non-deterministic",
      "Adaptive",
      "External",
      "Distributional"
    ],
    correctIndex: 1,
    explanation: "Insertion Sort is adaptive: its running time is O(n + d), where d is the number of inversions. For nearly-sorted arrays where d is small, it runs in nearly linear time.",
    type: "concept",
    difficulty: "intermediate"
  },
  q16: {
    id: "q16",
    question: "If we use Binary Search to find the insertion position in Insertion Sort (Binary Insertion Sort), what becomes the overall time complexity?",
    codeSnippet: null,
    options: [
      "O(n log n) overall time",
      "O(n log n) comparisons, but still O(n²) shifts/data movement",
      "O(n) overall time",
      "O(1) auxiliary space becomes O(n)"
    ],
    correctIndex: 1,
    explanation: "Binary search reduces comparisons to O(n log n), but elements still need to be shifted rightward in an array, which takes O(n²) time in the worst case.",
    type: "edge-case",
    difficulty: "advanced"
  },
  q17: {
    id: "q17",
    question: "Given array [9, 5, 1, 4, 3], what is the array after inserting the element 1 into the sorted prefix?",
    codeSnippet: null,
    options: [
      "[1, 5, 9, 4, 3]",
      "[1, 9, 5, 4, 3]",
      "[5, 9, 1, 4, 3]",
      "[1, 3, 4, 5, 9]"
    ],
    correctIndex: 0,
    explanation: "Initial: [9, 5, 1, 4, 3]. After inserting 5: [5, 9, 1, 4, 3]. Now key is 1: shifts 9, shifts 5, inserts 1 at index 0 -> [1, 5, 9, 4, 3].",
    type: "trace",
    difficulty: "beginner"
  },
  q18: {
    id: "q18",
    question: "Is Insertion Sort an online sorting algorithm? Why?",
    codeSnippet: null,
    options: [
      "No, because it requires all elements upfront to compute ranges",
      "Yes, because it can sort a list as it receives it one element at a time",
      "No, because it requires random access memory",
      "Yes, because it requires internet connectivity to resolve collisions"
    ],
    correctIndex: 1,
    explanation: "An online algorithm processes input piece-by-piece in serial fashion. Insertion Sort can accept a continuous stream of elements and insert each into the already-sorted prefix immediately.",
    type: "concept",
    difficulty: "intermediate"
  },

  // ==========================================
  // MERGE SORT (q19 - q24)
  // ==========================================
  q19: {
    id: "q19",
    question: "What is the worst-case space complexity of standard array-based Merge Sort?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    correctIndex: 2,
    explanation: "Standard array merge requires an auxiliary array of size n to merge two sorted halves without overwriting elements before they are placed.",
    type: "complexity",
    difficulty: "beginner"
  },
  q20: {
    id: "q20",
    question: "What algorithmic paradigm does Merge Sort utilize?",
    codeSnippet: null,
    options: [
      "Greedy Method",
      "Dynamic Programming",
      "Divide and Conquer",
      "Branch and Bound"
    ],
    correctIndex: 2,
    explanation: "Merge Sort recursively divides the array into two halves until single-element subarrays remain (base case), then conquers by merging the sorted halves.",
    type: "concept",
    difficulty: "beginner"
  },
  q21: {
    id: "q21",
    question: "What recurrence relation describes the runtime of Merge Sort?",
    codeSnippet: null,
    options: [
      "T(n) = T(n - 1) + O(1)",
      "T(n) = 2T(n/2) + O(n)",
      "T(n) = 2T(n/2) + O(1)",
      "T(n) = T(n/2) + O(n)"
    ],
    correctIndex: 1,
    explanation: "Merge Sort splits into 2 subproblems of size n/2 (2T(n/2)) and spends linear time merging the sorted halves (O(n)). By the Master Theorem, this solves to O(n log n).",
    type: "complexity",
    difficulty: "intermediate"
  },
  q22: {
    id: "q22",
    question: "Why is Merge Sort preferred over QuickSort when sorting singly linked lists?",
    codeSnippet: null,
    options: [
      "Linked lists can be merged in O(1) auxiliary space without random access",
      "Merge Sort has a better average time complexity than QuickSort on lists",
      "QuickSort cannot sort lists with negative numbers",
      "Merge Sort eliminates all node allocations"
    ],
    correctIndex: 0,
    explanation: "Merge Sort on linked lists requires only O(1) extra space because nodes can be spliced and pointers re-linked without allocating auxiliary arrays, and it does not need O(1) random index access.",
    type: "edge-case",
    difficulty: "advanced"
  },
  q23: {
    id: "q23",
    question: "When merging two sorted arrays of size m and n, what is the maximum number of comparisons required?",
    codeSnippet: null,
    options: [
      "m * n",
      "m + n - 1",
      "min(m, n)",
      "max(m, n)"
    ],
    correctIndex: 1,
    explanation: "In the worst case (where elements alternate from each array until the very last element), each comparison places exactly one element into the merged array, taking m + n - 1 comparisons.",
    type: "complexity",
    difficulty: "intermediate"
  },
  q24: {
    id: "q24",
    question: "How can the stability of Merge Sort be broken during implementation?",
    codeSnippet: `if (left[i] <= right[j]) {
    merged[k++] = left[i++];
} else {
    merged[k++] = right[j++];
}`,
    options: [
      "By changing '<=' to '<' in the merge condition",
      "By using an odd array length",
      "By sorting descending instead of ascending",
      "By setting the base case to n <= 2"
    ],
    correctIndex: 0,
    explanation: "If '<=' is replaced by '<', equal elements from the right subarray are taken before equal elements from the left subarray, reversing their relative order and breaking stability.",
    type: "stability",
    difficulty: "intermediate"
  },

  // ==========================================
  // QUICK SORT (q25 - q30)
  // ==========================================
  q25: {
    id: "q25",
    question: "What is the worst-case time complexity of Quick Sort with naive pivot selection, and when does it happen?",
    codeSnippet: null,
    options: [
      "O(n log n) when elements are distinct",
      "O(n²) when the pivot is always the smallest or largest element",
      "O(n) when the array is already sorted",
      "O(n³) when recursive depth exceeds n"
    ],
    correctIndex: 1,
    explanation: "If the pivot consistently splits the array into sizes 0 and n - 1 (e.g. choosing first/last element on sorted input), recursion depth becomes n, yielding T(n) = T(n-1) + O(n) = O(n²).",
    type: "complexity",
    difficulty: "beginner"
  },
  q26: {
    id: "q26",
    question: "What is the auxiliary space complexity of Quick Sort due to recursive call stack in the average vs worst case?",
    codeSnippet: null,
    options: [
      "Average: O(1), Worst: O(1)",
      "Average: O(log n), Worst: O(n)",
      "Average: O(n), Worst: O(n log n)",
      "Average: O(n log n), Worst: O(n²)"
    ],
    correctIndex: 1,
    explanation: "In the balanced average case, recursion tree depth is O(log n). In the worst case (unbalanced linear recursion), stack frames reach O(n).",
    type: "complexity",
    difficulty: "intermediate"
  },
  q27: {
    id: "q27",
    question: "Between Lomuto and Hoare partitioning schemes, which one generally performs fewer swaps?",
    codeSnippet: null,
    options: [
      "Lomuto partition scheme",
      "Hoare partition scheme",
      "Both perform identical number of swaps",
      "Neither performs any swaps"
    ],
    correctIndex: 1,
    explanation: "Hoare's scheme uses two pointers moving towards each other and performs approximately 3x fewer swaps on average than Lomuto's scheme.",
    type: "concept",
    difficulty: "advanced"
  },
  q28: {
    id: "q28",
    question: "What strategy effectively protects Quick Sort against worst-case quadratic behavior on sorted or structured inputs?",
    codeSnippet: null,
    options: [
      "Always choosing the first element as pivot",
      "Randomized pivot selection or Median-of-Three pivot",
      "Increasing the recursion limit",
      "Using bubble sort as the outer loop"
    ],
    correctIndex: 1,
    explanation: "Choosing a random pivot or the median of (first, middle, last) elements prevents adversarial and common ordered inputs from triggering the O(n²) worst case.",
    type: "edge-case",
    difficulty: "intermediate"
  },
  q29: {
    id: "q29",
    question: "Why is standard Quick Sort unstable?",
    codeSnippet: null,
    options: [
      "It requires extra memory",
      "Partitioning swaps elements across the pivot without checking intermediate equal elements",
      "It uses recursive function calls",
      "It cannot handle floating-point values"
    ],
    correctIndex: 1,
    explanation: "During partitioning, elements are swapped over long distances across the pivot, which easily reorders equal keys that were originally separated.",
    type: "stability",
    difficulty: "intermediate"
  },
  q30: {
    id: "q30",
    question: "How does 3-Way Partitioning (Dutch National Flag algorithm) improve Quick Sort on arrays with many duplicate keys?",
    codeSnippet: null,
    options: [
      "It splits the array into < pivot, == pivot, and > pivot, sorting duplicate arrays in O(n) time",
      "It eliminates the need for recursion",
      "It makes Quick Sort stable",
      "It guarantees O(1) space complexity in the worst case"
    ],
    correctIndex: 0,
    explanation: "By grouping all elements equal to the pivot in the middle, they are excluded from further recursive subcalls. An array of all identical keys is sorted in a single linear O(n) pass.",
    type: "concept",
    difficulty: "advanced"
  },

  // ==========================================
  // HEAP SORT (q31 - q36)
  // ==========================================
  q31: {
    id: "q31",
    question: "What is the time complexity to build a binary heap from an unsorted array of size n (Build-Heap)?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    correctIndex: 2,
    explanation: "Using bottom-up heapification (sifting down starting from index n/2 down to 0), the sum of node heights forms a converging geometric series, running in linear O(n) time.",
    type: "complexity",
    difficulty: "intermediate"
  },
  q32: {
    id: "q32",
    question: "What data structure does Heap Sort use to achieve in-place O(n log n) sorting?",
    codeSnippet: null,
    options: [
      "Binary Search Tree",
      "Implicit Complete Binary Tree stored in an array",
      "Doubly Linked List",
      "Hash Table with chaining"
    ],
    correctIndex: 1,
    explanation: "A complete binary tree can be represented compactly in a flat array where for node i: left child is at 2i + 1 and right child is at 2i + 2, requiring zero pointer overhead.",
    type: "concept",
    difficulty: "beginner"
  },
  q33: {
    id: "q33",
    question: "What type of heap is used to sort an array in ascending order with in-place Heap Sort?",
    codeSnippet: null,
    options: [
      "Min-Heap",
      "Max-Heap",
      "Fibonacci Heap",
      "Binomial Heap"
    ],
    correctIndex: 1,
    explanation: "A Max-Heap has the largest element at the root (index 0). Swapping root with the end of the unsorted array and reducing heap size places the largest elements in ascending order at the end.",
    type: "concept",
    difficulty: "intermediate"
  },
  q34: {
    id: "q34",
    question: "What is the worst-case time complexity of Heap Sort?",
    codeSnippet: null,
    options: [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(2ⁿ)"
    ],
    correctIndex: 1,
    explanation: "Heap Sort guarantees O(n log n) time in the worst, best, and average cases because building the heap is O(n) and each of the n - 1 extractions takes O(log n) heapify time.",
    type: "complexity",
    difficulty: "beginner"
  },
  q35: {
    id: "q35",
    question: "Why is Heap Sort typically slower in practice than Quick Sort despite having the same O(n log n) asymptotic complexity?",
    codeSnippet: null,
    options: [
      "Heap Sort requires O(n) auxiliary memory",
      "Heap Sort has poor cache locality due to parent-child jumps (index 2i + 1)",
      "Heap Sort requires recursion while Quick Sort does not",
      "Heap Sort cannot sort negative numbers"
    ],
    correctIndex: 1,
    explanation: "Heap references jump by powers of two across memory lines (i to 2i + 1), causing frequent CPU cache misses compared to QuickSort's sequential scan.",
    type: "concept",
    difficulty: "advanced"
  },
  q36: {
    id: "q36",
    question: "Is standard Heap Sort stable?",
    codeSnippet: null,
    options: [
      "Yes, always stable",
      "No, because swapping root to array end and heapifying disrupts initial relative order of equal keys",
      "Yes, because it is based on a binary tree",
      "Only stable if elements are positive integers"
    ],
    correctIndex: 1,
    explanation: "Heap Sort is not stable. During sift-down and root extraction, equal elements are moved across distant indices without preserving their original relative order.",
    type: "stability",
    difficulty: "beginner"
  },

  // ==========================================
  // SHELL SORT (q37 - q42)
  // ==========================================
  q37: {
    id: "q37",
    question: "Shell Sort is a generalization of which elementary sorting algorithm?",
    codeSnippet: null,
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort"
    ],
    correctIndex: 2,
    explanation: "Shell Sort generalizes Insertion Sort by comparing and swapping elements separated by an increment gap h, allowing elements to take large leaps towards their final positions.",
    type: "concept",
    difficulty: "beginner"
  },
  q38: {
    id: "q38",
    question: "What happens when the gap in Shell Sort reaches 1 (h = 1)?",
    codeSnippet: null,
    options: [
      "The algorithm switches to Merge Sort",
      "It performs a standard Insertion Sort on an already nearly-sorted array",
      "The algorithm halts immediately without comparing",
      "It resets the gap to n/2"
    ],
    correctIndex: 1,
    explanation: "When h = 1, Shell Sort runs standard Insertion Sort. Because earlier large gaps eliminated long-distance inversions, the array is nearly sorted and h = 1 completes very quickly in near-linear time.",
    type: "concept",
    difficulty: "beginner"
  },
  q39: {
    id: "q39",
    question: "What was Donald Shell's original gap sequence, and what was its worst-case complexity?",
    codeSnippet: null,
    options: [
      "n/2, n/4, ..., 1 with O(n²) worst-case",
      "Powers of 3: 1, 4, 13, 40 with O(n^(4/3))",
      "Sedgewick sequence with O(n^(7/6))",
      "Primes sequence with O(n log n)"
    ],
    correctIndex: 0,
    explanation: "Shell originally proposed halving the gap (floor(n/2), floor(n/4), ..., 1). If even and odd elements are sorted independently until gap 1, worst-case time is O(n²).",
    type: "complexity",
    difficulty: "intermediate"
  },
  q40: {
    id: "q40",
    question: "Knuth's gap sequence is defined by which recurrence relation?",
    codeSnippet: null,
    options: [
      "h = 2h",
      "h = 3h + 1 (1, 4, 13, 40, 121...)",
      "h = h² + 1",
      "h = fibonacci(h)"
    ],
    correctIndex: 1,
    explanation: "Donald Knuth proposed h = 3h + 1 (1, 4, 13, 40, 121...), which yields an empirical running time of O(n^(3/2)) or O(n^(1.25)).",
    type: "concept",
    difficulty: "intermediate"
  },
  q41: {
    id: "q41",
    question: "What is the auxiliary space complexity of Shell Sort?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    correctIndex: 0,
    explanation: "Shell Sort is an strictly in-place algorithm requiring O(1) auxiliary memory because elements are shifted directly within the existing array.",
    type: "complexity",
    difficulty: "beginner"
  },
  q42: {
    id: "q42",
    question: "Is Shell Sort a stable sorting algorithm?",
    codeSnippet: null,
    options: [
      "Yes, because it is based on Insertion Sort",
      "No, because elements jump over equal keys during gap-h insertions",
      "Yes, if Knuth's gap sequence is used",
      "Only for power-of-two array lengths"
    ],
    correctIndex: 1,
    explanation: "Shell Sort is unstable. While individual h-sorter passes preserve stability within their own residue classes, elements in different sub-sequences jump past equal elements in other classes.",
    type: "stability",
    difficulty: "intermediate"
  },

  // ==========================================
  // COUNTING SORT (q43 - q48)
  // ==========================================
  q43: {
    id: "q43",
    question: "What is the time complexity of Counting Sort for n items where keys range from 0 to k?",
    codeSnippet: null,
    options: [
      "O(n log n)",
      "O(n + k)",
      "O(n * k)",
      "O(k log n)"
    ],
    correctIndex: 1,
    explanation: "Counting Sort counts frequencies in O(n) time, computes prefix sums in O(k) time, and builds the output array in O(n) time, totaling O(n + k).",
    type: "complexity",
    difficulty: "beginner"
  },
  q44: {
    id: "q44",
    question: "Counting Sort achieves linear time because it avoids which constraint?",
    codeSnippet: null,
    options: [
      "The Ω(n log n) lower bound for comparison-based sorting",
      "The need for auxiliary memory",
      "Cache line invalidation",
      "Integer boundary conditions"
    ],
    correctIndex: 0,
    explanation: "Counting Sort is non-comparison based. It uses keys as direct array indices, circumventing the mathematical Ω(n log n) decision-tree comparison lower bound.",
    type: "concept",
    difficulty: "intermediate"
  },
  q45: {
    id: "q45",
    question: "When does Counting Sort become inefficient and impractical?",
    codeSnippet: null,
    options: [
      "When n is very large and k is small",
      "When the range of keys k is significantly larger than n (e.g. k = O(n²))",
      "When all elements in the input are identical",
      "When elements are already sorted"
    ],
    correctIndex: 1,
    explanation: "If key range k is much larger than n (e.g. sorting 100 numbers where values reach 1,000,000,000), space and time O(k) dominate, making it vastly worse than O(n log n).",
    type: "edge-case",
    difficulty: "intermediate"
  },
  q46: {
    id: "q46",
    question: "Why does standard stable Counting Sort iterate backwards (from n-1 down to 0) when populating the output array?",
    codeSnippet: `for (int i = n - 1; i >= 0; i--) {
    output[count[arr[i]] - 1] = arr[i];
    count[arr[i]]--;
}`,
    options: [
      "To optimize CPU branch prediction",
      "To preserve stability by placing later duplicates at higher index positions",
      "Because forward iteration throws ArrayIndexOutOfBoundsException",
      "To reverse sort the numbers"
    ],
    correctIndex: 1,
    explanation: "Traversing backwards ensures the last occurrence of equal elements is placed into the highest available position determined by the prefix sum, preserving original relative order.",
    type: "stability",
    difficulty: "advanced"
  },
  q47: {
    id: "q47",
    question: "What is the auxiliary space complexity of standard stable Counting Sort?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(n)",
      "O(k)",
      "O(n + k)"
    ],
    correctIndex: 3,
    explanation: "Counting Sort requires a count array of size k + 1 and an output array of size n, making total auxiliary space O(n + k).",
    type: "complexity",
    difficulty: "beginner"
  },
  q48: {
    id: "q48",
    question: "How can Counting Sort handle arrays that include negative integers?",
    codeSnippet: null,
    options: [
      "It cannot handle negative numbers under any circumstances",
      "By offsetting all values by adding the absolute value of the minimum element",
      "By taking the absolute value of all keys directly",
      "By converting numbers to strings"
    ],
    correctIndex: 1,
    explanation: "By finding min_val and shifting every element index to arr[i] - min_val, all indices map to non-negative integers [0, max_val - min_val].",
    type: "edge-case",
    difficulty: "intermediate"
  },

  // ==========================================
  // RADIX SORT (q49 - q54)
  // ==========================================
  q49: {
    id: "q49",
    question: "What is the time complexity of LSD (Least Significant Digit) Radix Sort for n numbers with d digits in base b?",
    codeSnippet: null,
    options: [
      "O(n log n)",
      "O(d * (n + b))",
      "O(n * d²)",
      "O(b^d)"
    ],
    correctIndex: 1,
    explanation: "LSD Radix Sort makes d passes. In each pass, it uses a stable subroutine (like Counting Sort with base b) running in O(n + b), yielding total time O(d * (n + b)).",
    type: "complexity",
    difficulty: "intermediate"
  },
  q50: {
    id: "q50",
    question: "Why MUST the intermediate sorting subroutine used in LSD Radix Sort be stable?",
    codeSnippet: null,
    options: [
      "To ensure negative numbers are not misplaced",
      "So that sorting on more significant digits does not destroy the order established by less significant digits",
      "To prevent recursion stack overflow",
      "To ensure memory can be deallocated"
    ],
    correctIndex: 1,
    explanation: "If the digit-sorting subroutine were unstable, equal keys in the current digit would scramble the relative order sorted in previous less significant passes, yielding an incorrect final sort.",
    type: "stability",
    difficulty: "intermediate"
  },
  q51: {
    id: "q51",
    question: "What is the primary difference between LSD Radix Sort and MSD Radix Sort?",
    codeSnippet: null,
    options: [
      "LSD sorts from right to left non-recursively; MSD sorts from left to right recursively on sub-buckets",
      "LSD is comparison-based while MSD is not",
      "MSD is stable while LSD is always unstable",
      "LSD runs in O(1) space while MSD takes O(n²)"
    ],
    correctIndex: 0,
    explanation: "LSD starts at the least significant digit and processes the entire array iteratively. MSD starts at the most significant digit and recursively partitions into sub-buckets (like a trie).",
    type: "concept",
    difficulty: "intermediate"
  },
  q52: {
    id: "q52",
    question: "In what practical scenario does Radix Sort outperform Quick Sort?",
    codeSnippet: null,
    options: [
      "Sorting fixed-width integers or strings where d is small and constant relative to log n",
      "Sorting arbitrarily long text documents of variable lengths",
      "When auxiliary memory is strictly limited to O(1)",
      "When comparing floating-point numbers with infinite precision"
    ],
    correctIndex: 0,
    explanation: "When keys have fixed length (e.g. 32-bit integers, where d = 4 passes of base 256) and n is large (e.g. n = 10,000,000), Radix Sort's linear O(d * n) time beats O(n log n).",
    type: "concept",
    difficulty: "advanced"
  },
  q53: {
    id: "q53",
    question: "When sorting 32-bit integers with LSD Radix Sort, what is the most CPU-efficient base (radix) to use?",
    codeSnippet: null,
    options: [
      "Base 2 (1 bit per pass, 32 passes)",
      "Base 10 (decimal digits, 10 passes)",
      "Base 256 (8 bits per pass, 4 passes)",
      "Base 4,294,967,296 (32 bits, 1 pass)"
    ],
    correctIndex: 2,
    explanation: "Base 256 (2⁸) aligns with byte boundaries, allowing fast bitwise shifts/masks (x >> (8*pass) & 0xFF). It requires only 4 passes with a small count array of 256 integers that easily fits in CPU L1 cache.",
    type: "concept",
    difficulty: "advanced"
  },
  q54: {
    id: "q54",
    question: "Given numbers [170, 45, 75, 90, 802, 24, 2, 66], what is the order after the first pass of LSD Radix Sort (units digit)?",
    codeSnippet: null,
    options: [
      "[170, 90, 802, 2, 24, 45, 75, 66]",
      "[802, 2, 24, 45, 66, 75, 90, 170]",
      "[170, 90, 24, 45, 75, 66, 802, 2]",
      "[2, 24, 45, 66, 75, 90, 170, 802]"
    ],
    correctIndex: 0,
    explanation: "Units digits: 170(0), 90(0), 802(2), 2(2), 24(4), 45(5), 75(5), 66(6). Stable sorting on units digit gives [170, 90, 802, 2, 24, 45, 75, 66].",
    type: "trace",
    difficulty: "intermediate"
  },

  // ==========================================
  // BUCKET SORT (q55 - q60)
  // ==========================================
  q55: {
    id: "q55",
    question: "What is the expected average time complexity of Bucket Sort when input is uniformly distributed over [0, 1)?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
    ],
    correctIndex: 1,
    explanation: "Under uniform distribution, each bucket contains an expected O(1) elements. Sorting each bucket with Insertion Sort takes O(1) time on average, resulting in O(n) overall time.",
    type: "complexity",
    difficulty: "beginner"
  },
  q56: {
    id: "q56",
    question: "What is the worst-case time complexity of Bucket Sort and when does it occur?",
    codeSnippet: null,
    options: [
      "O(n log n) when elements are sorted",
      "O(n²) when all elements map into a single bucket and it is sorted with Insertion Sort",
      "O(n) always",
      "O(2ⁿ) on negative keys"
    ],
    correctIndex: 1,
    explanation: "If the distribution is heavily skewed such that all n elements fall into the same bucket, Bucket Sort degenerates to the complexity of the subroutine used (O(n²) for Insertion Sort).",
    type: "complexity",
    difficulty: "intermediate"
  },
  q57: {
    id: "q57",
    question: "Which formula is standardly used to map a floating-point value x ∈ [0, 1) into one of k buckets (indices 0 to k - 1)?",
    codeSnippet: null,
    options: [
      "floor(x * k)",
      "ceil(x / k)",
      "x % k",
      "floor(k / x)"
    ],
    correctIndex: 0,
    explanation: "Multiplying x ∈ [0, 1) by k scales it to the range [0, k). Taking floor yields integer bucket indices from 0 to k - 1.",
    type: "code",
    difficulty: "beginner"
  },
  q58: {
    id: "q58",
    question: "What is the auxiliary space complexity of Bucket Sort with n elements distributed across k buckets?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(log n)",
      "O(n + k)",
      "O(n * k)"
    ],
    correctIndex: 2,
    explanation: "Bucket Sort requires memory for k bucket headers (lists/vectors) plus storage for the n elements placed across the buckets, giving O(n + k) auxiliary space.",
    type: "complexity",
    difficulty: "intermediate"
  },
  q59: {
    id: "q59",
    question: "Is Bucket Sort stable?",
    codeSnippet: null,
    options: [
      "No, never stable",
      "Yes, provided the individual sorting subroutine for each bucket is stable",
      "Only if keys are integers",
      "Only if the number of buckets equals the number of elements"
    ],
    correctIndex: 1,
    explanation: "Bucket Sort distributes elements in original order and concatenates buckets sequentially. If the subroutine sorting each bucket is stable (e.g. Insertion Sort), stability is preserved.",
    type: "stability",
    difficulty: "intermediate"
  },
  q60: {
    id: "q60",
    question: "How can Bucket Sort be adapted when the input data range [min, max] is not pre-normalized to [0, 1)?",
    codeSnippet: null,
    options: [
      "It cannot be used outside [0, 1)",
      "By normalizing each element using (val - min) / (max - min)",
      "By rounding all values to the nearest integer",
      "By taking the modulo with the array length"
    ],
    correctIndex: 1,
    explanation: "By computing min and max in a linear scan, any element can be normalized to [0, 1] via normalized_val = (val - min) / (max - min), enabling bucket indexing.",
    type: "edge-case",
    difficulty: "beginner"
  },

  // ==========================================
  // COCKTAIL SHAKER SORT (q61 - q66)
  // ==========================================
  q61: {
    id: "q61",
    question: "How does Cocktail Shaker Sort differ mechanically from standard Bubble Sort?",
    codeSnippet: null,
    options: [
      "It compares elements that are gap-h apart",
      "It alternates traversal directions (left-to-right, then right-to-left) in each iteration",
      "It partitions around a pivot",
      "It uses binary search to place elements"
    ],
    correctIndex: 1,
    explanation: "Cocktail Shaker Sort is a bidirectional bubble sort. It sweeps forwards to bubble the largest item to the end, then immediately sweeps backwards to bubble the smallest item to the beginning.",
    type: "concept",
    difficulty: "beginner"
  },
  q62: {
    id: "q62",
    question: "What specific issue with Bubble Sort does Cocktail Shaker Sort help alleviate?",
    codeSnippet: null,
    options: [
      "Worst-case O(n²) time complexity",
      "The 'Turtle' problem, where small values near the end move towards the front very slowly (1 step per pass)",
      "Auxiliary memory overhead",
      "Floating-point rounding errors"
    ],
    correctIndex: 1,
    explanation: "In Bubble Sort, small elements at the end of the array ('turtles') move forward only one index per pass. The reverse pass in Cocktail Sort moves turtles to the beginning in a single pass.",
    type: "concept",
    difficulty: "intermediate"
  },
  q63: {
    id: "q63",
    question: "What is the best-case time complexity of Cocktail Shaker Sort on an already sorted array?",
    codeSnippet: null,
    options: [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
    ],
    correctIndex: 1,
    explanation: "If no elements are swapped during the very first forward pass, the algorithm terminates immediately via its swapped flag, achieving linear O(n) best-case time.",
    type: "complexity",
    difficulty: "beginner"
  },
  q64: {
    id: "q64",
    question: "What is the worst-case number of comparisons in Cocktail Shaker Sort?",
    codeSnippet: null,
    options: [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(n³)"
    ],
    correctIndex: 2,
    explanation: "Despite bidirectional passes, reverse-sorted inputs still require shrinking the bounds by 1 or 2 per double pass, resulting in O(n²) comparisons overall.",
    type: "complexity",
    difficulty: "beginner"
  },
  q65: {
    id: "q65",
    question: "Given array [2, 3, 4, 5, 1], how many full passes does Bubble Sort take vs Cocktail Sort to place '1' at the beginning?",
    codeSnippet: null,
    options: [
      "Bubble Sort takes 1 pass; Cocktail Sort takes 4 passes",
      "Bubble Sort takes 4 passes; Cocktail Sort takes 1 reverse pass",
      "Both take 4 passes",
      "Neither can sort this array"
    ],
    correctIndex: 1,
    explanation: "In Bubble Sort, 1 only moves left by one position per outer pass, requiring 4 passes. In Cocktail Sort, after the first forward pass, the immediate backward pass bubbles 1 all the way to index 0.",
    type: "trace",
    difficulty: "intermediate"
  },
  q66: {
    id: "q66",
    question: "Is Cocktail Shaker Sort stable and in-place?",
    codeSnippet: null,
    options: [
      "Yes, it is both stable and in-place with O(1) space",
      "It is in-place, but unstable",
      "It is stable, but requires O(n) space",
      "Neither stable nor in-place"
    ],
    correctIndex: 0,
    explanation: "Cocktail Sort only swaps strictly out-of-order adjacent elements (arr[j] > arr[j+1] or arr[j] < arr[j-1]) and uses only a few tracking pointers, maintaining stability and O(1) space.",
    type: "stability",
    difficulty: "beginner"
  },

  // ==========================================
  // TIMSORT (q67 - q72)
  // ==========================================
  q67: {
    id: "q67",
    question: "TimSort is a hybrid sorting algorithm combining which two algorithms?",
    codeSnippet: null,
    options: [
      "Quick Sort and Heap Sort",
      "Insertion Sort and Merge Sort",
      "Bubble Sort and Selection Sort",
      "Radix Sort and Counting Sort"
    ],
    correctIndex: 1,
    explanation: "Tim Peters designed TimSort in 2002 for Python by combining Insertion Sort (for small contiguous runs) with an adaptive bottom-up Merge Sort (to merge runs efficiently).",
    type: "concept",
    difficulty: "beginner"
  },
  q68: {
    id: "q68",
    question: "What is a 'run' in the context of TimSort?",
    codeSnippet: null,
    options: [
      "An iteration of an outer loop",
      "A contiguous sub-array that is already non-decreasing or strictly decreasing",
      "A failed memory allocation",
      "A thread running in parallel"
    ],
    correctIndex: 1,
    explanation: "TimSort exploits natural order by detecting existing runs (contiguous non-decreasing or strictly decreasing segments). Strictly decreasing runs are reversed in-place in linear time.",
    type: "concept",
    difficulty: "intermediate"
  },
  q69: {
    id: "q69",
    question: "What is the purpose of 'minrun' in TimSort?",
    codeSnippet: null,
    options: [
      "The minimum number of CPU cores required",
      "A threshold (usually 32 to 64) such that shorter runs are boosted using Insertion Sort to make merges balanced",
      "The minimum value allowed in the array",
      "The minimum stack depth allowed"
    ],
    correctIndex: 1,
    explanation: "If natural runs are shorter than minrun (typically 32–64), TimSort extends them to minrun using Binary Insertion Sort so that subsequent merges remain balanced like power-of-two trees.",
    type: "concept",
    difficulty: "advanced"
  },
  q70: {
    id: "q70",
    question: "What is the worst-case and best-case time complexity of TimSort?",
    codeSnippet: null,
    options: [
      "Worst: O(n²), Best: O(n log n)",
      "Worst: O(n log n), Best: O(n)",
      "Worst: O(n log n), Best: O(1)",
      "Worst: O(n²), Best: O(n)"
    ],
    correctIndex: 1,
    explanation: "TimSort guarantees O(n log n) in the worst case (via balanced merge invariants) and achieves linear O(n) time on already sorted or reverse-sorted data (a single natural run).",
    type: "complexity",
    difficulty: "beginner"
  },
  q71: {
    id: "q71",
    question: "What optimization does TimSort employ during merging when one run consistently wins over the other?",
    codeSnippet: null,
    options: [
      "Galloping Mode (exponential search then binary search)",
      "Pivot hopping",
      "Quick-stepping",
      "Run truncation"
    ],
    correctIndex: 0,
    explanation: "When one subarray wins many consecutive comparisons (MIN_GALLOP threshold, default 7), TimSort switches to 'galloping mode', using exponential search (1, 2, 4, 8...) to skip large chunks.",
    type: "concept",
    difficulty: "advanced"
  },
  q72: {
    id: "q72",
    question: "Which major programming platforms use TimSort as their default sorting algorithm for objects/references?",
    codeSnippet: null,
    options: [
      "Only the Linux Kernel",
      "Python (list.sort() and sorted()), Java (Arrays.sort for objects), Android, and V8 (Chrome/Node.js Array.prototype.sort)",
      "C standard library qsort()",
      "PostgreSQL and SQLite internal index engines"
    ],
    correctIndex: 1,
    explanation: "Because real-world data often contains natural order and stability is critical for multi-field object sorts, Python, Java, Android, and modern JavaScript engines adopted TimSort.",
    type: "concept",
    difficulty: "intermediate"
  },

  // ==========================================
  // GENERAL DSA CONCEPTS (q73 - q100)
  // Stability, Lower Bounds, In-Place, Trade-offs
  // ==========================================
  q73: {
    id: "q73",
    question: "What does it mean for a sorting algorithm to be 'stable'?",
    codeSnippet: null,
    options: [
      "It never crashes when provided with invalid inputs",
      "It preserves the original relative order of elements that have equal sorting keys",
      "Its runtime never varies between best and worst cases",
      "It uses O(1) auxiliary space"
    ],
    correctIndex: 1,
    explanation: "A sorting algorithm is stable if two items with equal keys appear in the sorted output in the exact same relative order as they were in the unsorted input.",
    type: "stability",
    difficulty: "beginner"
  },
  q74: {
    id: "q74",
    question: "Which of the following sorting algorithms is inherently UNSTABLE in its standard implementation?",
    codeSnippet: null,
    options: [
      "Merge Sort",
      "Insertion Sort",
      "Quick Sort",
      "Bubble Sort"
    ],
    correctIndex: 2,
    explanation: "Quick Sort is unstable because partitioning can swap equal elements across the pivot over long distances without considering their relative positions.",
    type: "stability",
    difficulty: "beginner"
  },
  q75: {
    id: "q75",
    question: "Why is stability particularly critical when sorting structured records (like database rows or spreadsheets)?",
    codeSnippet: null,
    options: [
      "It reduces time complexity from O(n log n) to O(n)",
      "It allows multi-column sorting (e.g. sorting by First Name without disrupting an earlier sort by Last Name)",
      "It avoids cache misses in hardware",
      "It prevents integer overflow"
    ],
    correctIndex: 1,
    explanation: "When sorting table records on multiple criteria (e.g., sort by date, then sort by department), stability ensures rows with the same department remain ordered by their previous date sort.",
    type: "stability",
    difficulty: "intermediate"
  },
  q76: {
    id: "q76",
    question: "Which of the following algorithms is STABLE?",
    codeSnippet: null,
    options: [
      "Selection Sort",
      "Heap Sort",
      "Shell Sort",
      "Insertion Sort"
    ],
    correctIndex: 3,
    explanation: "Insertion Sort only moves elements backwards past strictly greater elements (arr[j] > key). Equal keys are never shifted over each other, guaranteeing stability.",
    type: "stability",
    difficulty: "beginner"
  },
  q77: {
    id: "q77",
    question: "What is the theoretical lower bound for the worst-case number of comparisons in ANY comparison-based sorting algorithm?",
    codeSnippet: null,
    options: [
      "Ω(n)",
      "Ω(log n)",
      "Ω(n log n)",
      "Ω(n²)"
    ],
    correctIndex: 2,
    explanation: "An array of n elements has n! possible permutations. A binary decision tree must have at least n! leaves, meaning its height is at least log₂(n!) = Ω(n log n).",
    type: "concept",
    difficulty: "intermediate"
  },
  q78: {
    id: "q78",
    question: "Why can Counting Sort and Radix Sort achieve linear O(n) runtime despite the Ω(n log n) lower bound?",
    codeSnippet: null,
    options: [
      "They use multithreading",
      "They are non-comparison sorts that use keys as array indices and bitwise digit representations",
      "The lower bound only applies to algorithms using recursion",
      "They approximate the sorted order without full precision"
    ],
    correctIndex: 1,
    explanation: "The Ω(n log n) proof specifically bounds algorithms whose decisions are based exclusively on comparisons (a < b). Counting and Radix sorts inspect values directly via indexing.",
    type: "concept",
    difficulty: "intermediate"
  },
  q79: {
    id: "q79",
    question: "Using Stirling's approximation, log₂(n!) is approximately equal to:",
    codeSnippet: null,
    options: [
      "n²",
      "n log₂ n - n log₂ e",
      "2ⁿ",
      "log₂(n)"
    ],
    correctIndex: 1,
    explanation: "By Stirling's formula, ln(n!) ≈ n ln n - n. Converting to base 2 yields n log₂ n - n log₂ e, proving the asymptotic lower bound is Ω(n log n).",
    type: "concept",
    difficulty: "advanced"
  },
  q80: {
    id: "q80",
    question: "Can any comparison-based algorithm determine if an array of size n is already sorted using fewer than n - 1 comparisons in the worst case?",
    codeSnippet: null,
    options: [
      "Yes, in O(log n) using binary search",
      "No, an adversary can leave an unexamined adjacent pair out of order without n - 1 comparisons",
      "Yes, using random sampling",
      "Yes, if the array has no duplicates"
    ],
    correctIndex: 1,
    explanation: "To verify that arr[0] ≤ arr[1] ≤ ... ≤ arr[n-1], all n - 1 consecutive adjacent pairs must be checked. If any adjacent pair is skipped, it could contain an inversion.",
    type: "concept",
    difficulty: "advanced"
  },
  q81: {
    id: "q81",
    question: "What does it mean for an algorithm to be 'in-place' in standard algorithmic analysis?",
    codeSnippet: null,
    options: [
      "It requires no CPU cycles",
      "It requires O(1) auxiliary memory (or at most O(log n) for recursion stack)",
      "It does not mutate the original array",
      "It only works on primitive types"
    ],
    correctIndex: 1,
    explanation: "An in-place algorithm sorts elements within the input data structure itself, using only O(1) or O(log n) auxiliary space beyond the input buffer.",
    type: "concept",
    difficulty: "beginner"
  },
  q82: {
    id: "q82",
    question: "Which of the following sorting algorithms is NOT in-place in its standard implementation?",
    codeSnippet: null,
    options: [
      "Heap Sort",
      "Selection Sort",
      "Merge Sort",
      "Bubble Sort"
    ],
    correctIndex: 2,
    explanation: "Standard Merge Sort requires O(n) auxiliary space to merge two subarrays together without overwriting values prematurely.",
    type: "concept",
    difficulty: "beginner"
  },
  q83: {
    id: "q83",
    question: "What is an 'external sort' and when is it necessary?",
    codeSnippet: null,
    options: [
      "A sort developed by an external software vendor",
      "A sorting technique used when data is too large to fit in RAM and must reside on secondary storage (disk/SSD)",
      "A sorting algorithm executed over a network socket",
      "A sorting algorithm running in an isolated Docker container"
    ],
    correctIndex: 1,
    explanation: "External sorting (such as External K-way Merge Sort) handles massive datasets that exceed available RAM by sorting chunks in memory, writing runs to disk, and merging them.",
    type: "concept",
    difficulty: "intermediate"
  },
  q84: {
    id: "q84",
    question: "In memory-constrained embedded systems where RAM writes cause physical flash wear, which algorithm is preferred?",
    codeSnippet: null,
    options: [
      "Bubble Sort because it is simple",
      "Selection Sort because it performs at most O(n) writes/swaps",
      "Merge Sort because it is stable",
      "Radix Sort because it is linear"
    ],
    correctIndex: 1,
    explanation: "Selection Sort performs at most n - 1 swaps (O(n) writes), whereas Bubble Sort and Insertion Sort can perform up to O(n²) memory writes.",
    type: "edge-case",
    difficulty: "advanced"
  },
  q85: {
    id: "q85",
    question: "What does it mean for a sorting algorithm to be 'adaptive'?",
    codeSnippet: null,
    options: [
      "It automatically changes programming languages based on hardware",
      "Its runtime improves when the input exhibits existing sortedness or partial order",
      "It can accept both numbers and strings interchangeably",
      "It adapts its font size on mobile screens"
    ],
    correctIndex: 1,
    explanation: "An adaptive algorithm takes advantage of existing order in the input, completing in near-linear O(n) time on nearly-sorted data rather than its worst-case complexity.",
    type: "concept",
    difficulty: "beginner"
  },
  q86: {
    id: "q86",
    question: "Which pair of algorithms are naturally adaptive to nearly-sorted data?",
    codeSnippet: null,
    options: [
      "Selection Sort and Heap Sort",
      "Insertion Sort and Bubble Sort (with swapped flag)",
      "Quick Sort (Lomuto) and Heap Sort",
      "Radix Sort and Selection Sort"
    ],
    correctIndex: 1,
    explanation: "Insertion Sort and optimized Bubble Sort both detect pre-existing sortedness and run in O(n) time when elements are already in order or have few inversions.",
    type: "concept",
    difficulty: "intermediate"
  },
  q87: {
    id: "q87",
    question: "An inversion in an array A is defined as a pair of indices (i, j) such that:",
    codeSnippet: null,
    options: [
      "i < j and A[i] > A[j]",
      "i > j and A[i] > A[j]",
      "i == j and A[i] == 0",
      "i < j and A[i] == A[j]"
    ],
    correctIndex: 0,
    explanation: "An inversion represents two elements that are out of order relative to ascending sort: i appears before j, but A[i] is greater than A[j].",
    type: "concept",
    difficulty: "beginner"
  },
  q88: {
    id: "q88",
    question: "Which modified sorting algorithm can count the total number of inversions in an array in O(n log n) time?",
    codeSnippet: null,
    options: [
      "Modified Bubble Sort",
      "Modified Merge Sort (counting inversions during the merge step)",
      "Modified Selection Sort",
      "Counting Sort"
    ],
    correctIndex: 1,
    explanation: "During the merge step of Merge Sort, whenever an element is taken from the right subarray before elements in the left subarray, it forms an inversion with all remaining left elements.",
    type: "concept",
    difficulty: "advanced"
  },
  q89: {
    id: "q89",
    question: "Why can't Counting Sort be used directly to sort arbitrary floating-point numbers like 3.14159 or -0.002?",
    codeSnippet: null,
    options: [
      "Floating-point values cannot be compared in hardware",
      "Counting Sort relies on discrete integers to index the count array directly",
      "Floating-point numbers are always unstable",
      "Counting Sort requires memory equal to 2^64"
    ],
    correctIndex: 1,
    explanation: "Counting Sort requires discrete non-negative integer keys to serve as direct array indices into the count array. Continuous real numbers cannot directly index an array.",
    type: "edge-case",
    difficulty: "intermediate"
  },
  q90: {
    id: "q90",
    question: "Which sorting algorithm is commonly used for sorting floating-point numbers distributed uniformly across [0, 1)?",
    codeSnippet: null,
    options: [
      "Counting Sort",
      "Bucket Sort",
      "Cocktail Sort",
      "Radix Sort with base 10"
    ],
    correctIndex: 1,
    explanation: "Bucket Sort partitions the [0, 1) range into k buckets and assigns floats via index = floor(n * val), providing linear O(n) expected time for uniform distributions.",
    type: "concept",
    difficulty: "beginner"
  },
  q91: {
    id: "q91",
    question: "What is IntroSort (Introspective Sort)?",
    codeSnippet: null,
    options: [
      "A sorting algorithm taught in introductory courses",
      "A hybrid algorithm that begins with QuickSort and switches to HeapSort if recursion depth exceeds 2*log(n)",
      "An algorithm that introspects CPU cache registers",
      "A visualizer-only sorting algorithm"
    ],
    correctIndex: 1,
    explanation: "David Musser created IntroSort to combine QuickSort's fast average performance with HeapSort's guaranteed O(n log n) worst case by monitoring recursion depth.",
    type: "concept",
    difficulty: "intermediate"
  },
  q92: {
    id: "q92",
    question: "Which algorithm is the default implementation for `std::sort` in modern C++ STL (libstdc++ / libc++)?",
    codeSnippet: null,
    options: [
      "Pure Bubble Sort",
      "Merge Sort",
      "IntroSort (hybrid of QuickSort, HeapSort, and InsertionSort)",
      "Pure QuickSort"
    ],
    correctIndex: 2,
    explanation: "C++ requires `std::sort` to have guaranteed O(n log n) worst-case time without stability, making IntroSort the standard industry implementation.",
    type: "concept",
    difficulty: "intermediate"
  },
  q93: {
    id: "q93",
    question: "Why does QuickSort exhibit superior real-world performance compared to HeapSort on modern CPUs?",
    codeSnippet: null,
    options: [
      "QuickSort executes sequential spatial memory accesses, maximizing L1/L2 cache line hits",
      "QuickSort uses fewer total operations asymptotically",
      "HeapSort requires an operating system context switch",
      "QuickSort runs on the GPU by default"
    ],
    correctIndex: 0,
    explanation: "QuickSort's partitioning linearly scans contiguous memory blocks, preloading cache lines efficiently. HeapSort jumps between parent i and child 2i, constantly causing cache misses.",
    type: "concept",
    difficulty: "advanced"
  },
  q94: {
    id: "q94",
    question: "What is 'cache locality' and how does it influence sorting algorithm selection?",
    codeSnippet: null,
    options: [
      "Locality of data in browser cookies",
      "The tendency of processors to access memory addresses near recently accessed locations",
      "The location of the CPU motherboard socket",
      "The speed of network downloads"
    ],
    correctIndex: 1,
    explanation: "Cache locality refers to accessing contiguous memory addresses (spatial) or the same address repeatedly (temporal). Algorithms with high locality run much faster in hardware.",
    type: "concept",
    difficulty: "intermediate"
  },
  q95: {
    id: "q95",
    question: "Why does Java use Dual-Pivot Quicksort for primitive arrays (int[], double[]) but TimSort for object arrays (Object[])?",
    codeSnippet: null,
    options: [
      "Primitives cannot be stored in objects",
      "Primitive sorts do not require stability, prioritizing raw CPU speed; object sorts require stability so multi-field order is preserved",
      "Dual-Pivot Quicksort requires 64-bit pointers",
      "TimSort only works on Strings"
    ],
    correctIndex: 1,
    explanation: "For primitive values like integers, equal elements are indistinguishable so stability is meaningless; Dual-Pivot Quicksort is faster. For objects, preserving order of equal keys is essential.",
    type: "concept",
    difficulty: "advanced"
  },
  q96: {
    id: "q96",
    question: "What is the worst-case number of comparisons performed by QuickSort when the input array of size n is already sorted and the first element is chosen as pivot?",
    codeSnippet: null,
    options: [
      "n - 1",
      "n log n",
      "n(n - 1) / 2",
      "2ⁿ"
    ],
    correctIndex: 2,
    explanation: "The first element will be smaller than all remaining n - 1 elements, creating a subproblem of size n - 1. Total comparisons: (n - 1) + (n - 2) + ... + 1 = n(n - 1)/2.",
    type: "trace",
    difficulty: "beginner"
  },
  q97: {
    id: "q97",
    question: "Which of the following sorting algorithms is inherently non-recursive in its standard formulation?",
    codeSnippet: null,
    options: [
      "Merge Sort",
      "Quick Sort",
      "Selection Sort",
      "IntroSort"
    ],
    correctIndex: 2,
    explanation: "Selection Sort is naturally iterative with two nested for-loops and requires no recursion or stack frames.",
    type: "concept",
    difficulty: "beginner"
  },
  q98: {
    id: "q98",
    question: "If an algorithm takes 0.1 seconds to sort 1,000 items with O(n²) time complexity, approximately how long will it take to sort 10,000 items on the same hardware?",
    codeSnippet: null,
    options: [
      "1.0 second",
      "10.0 seconds",
      "100.0 seconds",
      "0.01 seconds"
    ],
    correctIndex: 1,
    explanation: "Increasing input size by a factor of 10 (from 1,000 to 10,000) causes an O(n²) algorithm to take 10² = 100 times longer: 0.1 s * 100 = 10 seconds.",
    type: "complexity",
    difficulty: "intermediate"
  },
  q99: {
    id: "q99",
    question: "What is the primary difference between comparison-based and non-comparison sorting algorithms?",
    codeSnippet: null,
    options: [
      "Comparison sorts require GPUs while non-comparison sorts run on CPUs",
      "Comparison sorts determine order solely by pairwise comparisons (a < b); non-comparison sorts exploit numerical or structural properties of keys",
      "Comparison sorts are always O(n)",
      "Non-comparison sorts can only sort 10 items"
    ],
    correctIndex: 1,
    explanation: "Comparison sorts only assume keys can be ordered using a '<' comparator (bounded by Ω(n log n)). Non-comparison sorts use key bit patterns or integer indices to achieve O(n) under specific conditions.",
    type: "concept",
    difficulty: "beginner"
  },
  q100: {
    id: "q100",
    question: "When sorting a tiny list of 5 to 10 elements, why is Insertion Sort almost universally preferred over Merge Sort or Quick Sort?",
    codeSnippet: null,
    options: [
      "Insertion Sort has zero function call overhead, no memory allocations, and minimal branch instructions",
      "Insertion Sort is O(log n) for n < 10",
      "Merge Sort fails with an exception on fewer than 16 elements",
      "Quick Sort cannot pick pivots on lists with fewer than 10 elements"
    ],
    correctIndex: 0,
    explanation: "For small n, the low constant overhead, lack of recursion/allocations, and cache locality of Insertion Sort easily beat the high setup costs of divide-and-conquer algorithms.",
    type: "concept",
    difficulty: "beginner"
  }
};

/**
 * Challenge Sets for all 12 Algorithms
 * Each algorithm receives exactly 10 questions:
 * 6-7 algorithm-specific questions + 3-4 relevant DSA concept questions from the bank.
 */
export const ALGO_CHALLENGE_SETS = {
  bubble: [
    'q1', 'q2', 'q3', 'q4', 'q5', 'q6', // 6 specific
    'q73', 'q81', 'q85', 'q86'          // 4 concepts: stability, in-place, adaptive, adaptive pair
  ],
  selection: [
    'q7', 'q8', 'q9', 'q10', 'q11', 'q12', // 6 specific
    'q74', 'q81', 'q84', 'q97'             // 4 concepts: unstable check, in-place, memory writes/flash, iterative
  ],
  insertion: [
    'q13', 'q14', 'q15', 'q16', 'q17', 'q18', // 6 specific
    'q76', 'q85', 'q87', 'q100'               // 4 concepts: stable check, adaptive, inversions, small lists
  ],
  merge: [
    'q19', 'q20', 'q21', 'q22', 'q23', 'q24', // 6 specific
    'q73', 'q77', 'q82', 'q88'                // 4 concepts: stability, lower bound, out-of-place, counting inversions
  ],
  quick: [
    'q25', 'q26', 'q27', 'q28', 'q29', 'q30', // 6 specific
    'q74', 'q77', 'q93', 'q96'                // 4 concepts: unstable, lower bound, cache locality, sorted pivot worst case
  ],
  heap: [
    'q31', 'q32', 'q33', 'q34', 'q35', 'q36', // 6 specific
    'q74', 'q77', 'q81', 'q93'                // 4 concepts: unstable, lower bound, in-place, cache locality vs quick
  ],
  shell: [
    'q37', 'q38', 'q39', 'q40', 'q41', 'q42', // 6 specific
    'q74', 'q81', 'q85', 'q100'               // 4 concepts: unstable, in-place, adaptive, small lists
  ],
  counting: [
    'q43', 'q44', 'q45', 'q46', 'q47', 'q48', // 6 specific
    'q73', 'q78', 'q89', 'q99'                // 4 concepts: stability, lower bound bypass, float limitation, comparison vs non-comp
  ],
  radix: [
    'q49', 'q50', 'q51', 'q52', 'q53', 'q54', // 6 specific
    'q73', 'q78', 'q82', 'q99'                // 4 concepts: stability, lower bound bypass, auxiliary memory, non-comp definition
  ],
  bucket: [
    'q55', 'q56', 'q57', 'q58', 'q59', 'q60', // 6 specific
    'q73', 'q78', 'q82', 'q90'                // 4 concepts: stability, lower bound bypass, auxiliary memory, uniform floats
  ],
  cocktail: [
    'q61', 'q62', 'q63', 'q64', 'q65', 'q66', // 6 specific
    'q73', 'q81', 'q85', 'q86'                // 4 concepts: stability, in-place, adaptive, adaptive pair
  ],
  tim: [
    'q67', 'q68', 'q69', 'q70', 'q71', 'q72', // 6 specific
    'q73', 'q75', 'q85', 'q95'                // 4 concepts: stability, multi-field stability, adaptive, java primitive vs object
  ]
};

for (const [qid, fb] of Object.entries(CHALLENGE_FEEDBACK)) {
  if (QUESTION_BANK[qid]) {
    QUESTION_BANK[qid].optionReasons = fb.optionReasons;
    QUESTION_BANK[qid].relatedLesson = fb.relatedLesson;
  }
}

export function getChallengeForAlgorithm(algoId) {
  const set = ALGO_CHALLENGE_SETS[algoId] || ALGO_CHALLENGE_SETS.bubble;
  return set.map(qid => QUESTION_BANK[qid]);
}
