/**
 * SortingLab — Per-Question Distractor Explanations & Related Lessons (q1 - q100)
 * Supplies explicit reasons why incorrect options are wrong and links each question
 * to the relevant algorithm or DSA Learning Center lesson.
 */

const LESSONS = {
  bubble: { label: 'Bubble Sort Lesson & Visualizer', url: '/algorithms/bubble-sort/' },
  selection: { label: 'Selection Sort Lesson & Visualizer', url: '/algorithms/selection-sort/' },
  insertion: { label: 'Insertion Sort Lesson & Visualizer', url: '/algorithms/insertion-sort/' },
  merge: { label: 'Merge Sort Lesson & Visualizer', url: '/algorithms/merge-sort/' },
  quick: { label: 'Quick Sort Lesson & Visualizer', url: '/algorithms/quick-sort/' },
  heap: { label: 'Heap Sort Lesson & Visualizer', url: '/algorithms/heap-sort/' },
  shell: { label: 'Shell Sort Lesson & Visualizer', url: '/algorithms/shell-sort/' },
  counting: { label: 'Counting Sort Lesson & Visualizer', url: '/algorithms/counting-sort/' },
  radix: { label: 'Radix Sort Lesson & Visualizer', url: '/algorithms/radix-sort/' },
  bucket: { label: 'Bucket Sort Lesson & Visualizer', url: '/algorithms/bucket-sort/' },
  cocktail: { label: 'Cocktail Sort Lesson & Visualizer', url: '/algorithms/cocktail-sort/' },
  tim: { label: 'Tim Sort Lesson & Visualizer', url: '/algorithms/tim-sort/' },
  stability: { label: 'Stable vs. Unstable Sorting Guide', url: '/learn/stable-and-unstable-sorting/' },
  inplace: { label: 'In-Place Algorithms Guide', url: '/learn/in-place-algorithms/' },
  complexity: { label: 'Time Complexity & Big-O Guide', url: '/learn/time-complexity-explained/' },
  sortingOverview: { label: 'DSA Learning Center: Sorting Foundations', url: '/learn/' },
  javaSorting: { label: 'Java Sorting Fundamentals', url: '/learn/sorting-algorithms-in-java/' },
  divideConquer: { label: 'Divide and Conquer Paradigm', url: '/learn/divide-and-conquer/' }
};

export const CHALLENGE_FEEDBACK = {
  q1: {
    relatedLesson: LESSONS.bubble,
    optionReasons: [
      'O(n) on an already sorted array is the best case when early-exit is enabled, not the worst case.',
      'Bubble Sort never achieves O(n log n) on random permutations; it still needs O(n²) comparisons and swaps.',
      'Correct: reverse-sorted input maximizes inversions to n(n - 1)/2, yielding O(n²) worst-case time.',
      'When all elements are identical, zero swaps occur on the first pass, so early-exit finishes in O(n) time.'
    ]
  },
  q2: {
    relatedLesson: LESSONS.bubble,
    optionReasons: [
      'Bubble Sort already uses O(1) space regardless of whether the swapped flag is present.',
      'Correct: tracking whether any swap occurred stops execution after 1 pass (O(n)) when no inversions exist.',
      'The outer loop still runs up to n - 1 times whenever swaps keep occurring in each pass.',
      'The swapped flag only exits early; it never swaps equal elements and preserves stability.'
    ]
  },
  q3: {
    relatedLesson: LESSONS.bubble,
    optionReasons: [
      'Bubble Sort pushes largest elements to the right end first, so the prefix is not settled after k passes.',
      'Correct: each pass bubbles the next largest remaining element into the rightmost unsorted slot.',
      'Bubble Sort settles boundary elements from the right inward, not from the middle.',
      'Pass i permanently fixes element n - i - 1 in its final position, so the last k elements are guaranteed sorted.'
    ]
  },
  q4: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Using O(1) auxiliary space describes an in-place algorithm, which is independent of stability (Selection Sort is O(1) space but unstable).',
      'Correct: strict inequality (>) skips swapping equal keys, so duplicates never cross.',
      'Bubble Sort is iterative, not recursive, and recursion itself does not guarantee stability.',
      'All ascending sorting algorithms produce non-decreasing output, including unstable ones like Quick Sort.'
    ]
  },
  q5: {
    relatedLesson: LESSONS.bubble,
    optionReasons: [
      'Correct: 5 bubbles past 1, 4, and 2 via three adjacent swaps and stops before 8, leaving [1, 4, 2, 5, 8].',
      '[1, 2, 4, 5, 8] is the fully sorted result after Pass 2, not Pass 1.',
      '5 cannot remain at index 0 after Pass 1 because it is greater than 1 and must swap right.',
      'After swapping 5 and 1, Pass 1 continues comparing 5 with 4 and 2 rather than stopping at index 1.'
    ]
  },
  q6: {
    relatedLesson: LESSONS.bubble,
    optionReasons: [
      'n - 1 is the maximum number of swaps for Selection Sort (at most one per outer pass), not Bubble Sort.',
      'Correct: in reverse order, every pair (i, j) with i < j is inverted, giving n(n - 1)/2 adjacent swaps.',
      'Even on reverse-sorted data, pass i performs n - 1 - i swaps, whose sum is n(n - 1)/2, strictly less than n².',
      'Bubble Sort performs at most one swap per pair comparison, never exponential 2ⁿ swaps.'
    ]
  },
  q7: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'Selection Sort always runs in O(n²) time, never O(n log n).',
      'Correct: Selection Sort performs at most 1 swap per outer pass, bounding total swaps/writes to n - 1 = O(n).',
      'Standard array Selection Sort is unstable due to long-distance swaps.',
      'Selection Sort still scans the full unsorted suffix even on sorted input, remaining O(n²).'
    ]
  },
  q8: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'Scanning n elements cannot take O(1) time.',
      'Unlike Bubble Sort or Insertion Sort, Selection Sort has no early-exit condition and cannot finish in O(n).',
      'Selection Sort scans linearly rather than dividing the array logarithmically.',
      'Correct: it performs n(n - 1)/2 comparisons even on an already sorted array to verify each minimum.'
    ]
  },
  q9: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Selection Sort uses O(1) extra space, not O(n), and auxiliary space does not determine stability.',
      'Correct: swapping arr[i] with arr[minIdx] can jump arr[i] past an identical key in between.',
      'Comparison direction does not cause instability; long-distance swaps do.',
      'Selection Sort is iterative on a linear suffix rather than divide-and-conquer.'
    ]
  },
  q10: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      '[11, 12, 22, 25, 64] is the fully sorted array after 4 iterations, not 2 iterations.',
      '[11, 12, 64, 25, 22] would wrongly leave 64 at index 2; pass 2 swaps index 1 (25) with index 2 (12), leaving 25 at index 2.',
      '[11, 25, 12, 22, 64] is the state after only 1 iteration (swapping 64 and 11).',
      'Correct: pass 1 swaps 64 and 11 -> [11, 25, 12, 22, 64]; pass 2 swaps 25 and 12 -> [11, 12, 25, 22, 64].'
    ]
  },
  q11: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'n - 1 is the comparison count for a single outer pass (or best case of Insertion/Bubble Sort), not all passes.',
      'Selection Sort uses nested loops totaling a quadratic sum, not n log n.',
      'Correct: each pass i compares against all remaining n - 1 - i elements, summing to n(n - 1)/2 for any input.',
      'Unlike adaptive sorts, Selection Sort performs the exact same number of comparisons regardless of input order.'
    ]
  },
  q12: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'Selection Sort can be made stable if elements between i and minIdx are shifted instead of swapped.',
      'Correct: shifting preserves duplicate order at the cost of O(n²) array writes, losing Selection Sort’s O(n) write advantage.',
      'Converting the scan to a min-heap yields Heap Sort (O(n log n)), which is still unstable.',
      'Sign values do not make long-distance swaps stable.'
    ]
  },
  q13: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'The outer loop still checks each of the n - 1 elements against its predecessor, so it cannot be O(1).',
      'Correct: each key fails arr[j] > key on the very first check, yielding n - 1 comparisons and O(n) total time.',
      'There is no logarithmic splitting when the array is already sorted.',
      'O(n²) occurs on reverse-sorted or random inputs, not already sorted inputs.'
    ]
  },
  q14: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Correct: zero recursion, tight sequential cache access, and O(1) space make Insertion Sort fastest for tiny slices.',
      'Insertion Sort has O(n²) worst-case complexity, not O(n log n).',
      'Insertion Sort is a comparison sort that relies on pairwise comparisons.',
      'Insertion Sort is inherently sequential within a subarray, not chosen for GPU parallelism.'
    ]
  },
  q15: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Non-deterministic algorithms involve randomness or multiple choices, not sensitivity to input order.',
      'Correct: adaptive algorithms run faster when the input already has partial order (fewer inversions).',
      'External algorithms operate on disk/secondary storage when data exceeds RAM.',
      'Distributional sorts scatter elements into buckets or digit bins rather than adapting to inversions.'
    ]
  },
  q16: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Finding the slot with Binary Search takes O(log n), but shifting elements rightward in an array still takes O(n) per insertion.',
      'Correct: comparisons drop to O(n log n), while worst-case array shifts remain O(n²).',
      'Each insertion still performs O(log n) comparisons and up to O(n) shifts, so total time is not O(n).',
      'Binary Insertion Sort still shifts elements in-place using O(1) extra space.'
    ]
  },
  q17: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Correct: after inserting 5 gives [5, 9, 1, 4, 3], inserting key 1 shifts 9 and 5 right to place 1 at index 0 -> [1, 5, 9, 4, 3].',
      'Inserting 1 does not swap 9 and 5 out of sorted order; the prefix [5, 9] stays ordered as [1, 5, 9].',
      '[5, 9, 1, 4, 3] is the state before inserting 1 (right after inserting 5).',
      '[1, 3, 4, 5, 9] is the final array after also inserting 4 and 3.'
    ]
  },
  q18: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Counting/Radix/Bucket bounds need min/max ranges, whereas Insertion Sort only compares against the current sorted prefix.',
      'Correct: each newly arriving element can be inserted directly into the sorted prefix without re-sorting from scratch.',
      'Insertion Sort works even on linked lists; it does not need all items upfront.',
      'Online in algorithms means processing streaming input one item at a time, unrelated to network connectivity.'
    ]
  },
  q19: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'Standard array Merge Sort allocates temporary left/right buffers during merging, so it is not O(1) space.',
      'O(log n) is the recursion stack depth, which is dominated by the O(n) temporary merge array.',
      'Correct: merging two halves of total length n requires O(n) auxiliary buffer space.',
      'Buffers are reused or bounded by n at each level, never O(n²).'
    ]
  },
  q20: {
    relatedLesson: LESSONS.divideConquer,
    optionReasons: [
      'Greedy algorithms make locally optimal choices without combining independent subproblems.',
      'Dynamic Programming solves overlapping subproblems via memoization/tabulation; Merge Sort subarrays are disjoint.',
      'Correct: Merge Sort divides the array in half, conquers each half recursively, and merges the sorted halves.',
      'Branch and Bound is an optimization search strategy, not a sorting paradigm.'
    ]
  },
  q21: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'T(n) = T(n - 1) + O(1) describes linear recursion or insertion/bubble outer steps, not balanced halving.',
      'Correct: two recursive calls of size n/2 plus O(n) linear merge work gives T(n) = 2T(n/2) + O(n) = O(n log n).',
      'Merging two sorted arrays of size n/2 requires inspecting up to n elements, which is O(n), not O(1).',
      'T(n/2) + O(n) models a single branch (like quickselect), whereas Merge Sort recurses on both halves.'
    ]
  },
  q22: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'Correct: linked-list nodes can be re-linked in O(1) extra space during merge without random-access indexing.',
      'Both Merge Sort and Quick Sort average O(n log n); the advantage on linked lists is memory and access pattern.',
      'Quick Sort can compare negative numbers normally; linked lists simply lack O(1) random index access for fast partitioning.',
      'Merge Sort reuses existing list nodes without allocating new ones, rather than eliminating allocation in some hypothetical sense.'
    ]
  },
  q23: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'm * n is quadratic; merging advances one pointer per comparison, so it never compares every pair.',
      'Correct: each comparison appends 1 element until one array exhausts; alternating elements leave 1 item uncompared, totaling m + n - 1 comparisons.',
      'min(m, n) is the minimum possible comparisons (when all of one array is smaller than the other), not the maximum.',
      'If elements interleave, both arrays must be traversed nearly completely, exceeding max(m, n).'
    ]
  },
  q24: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Correct: using < instead of <= chooses right[j] on ties, reversing equal keys from the left and right halves.',
      'Merge Sort handles odd and even array lengths identically and remains stable.',
      'Descending order uses >= (not >) to preserve stability; direction alone does not break it.',
      'Stopping recursion at size 2 and sorting pairs stably still produces a stable merge sort.'
    ]
  },
  q25: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'Distinct elements with balanced pivots yield O(n log n) average time, not worst-case time.',
      'Correct: repeatedly picking an extremum produces 0 and n - 1 partitions, giving O(n) depth and O(n²) total comparisons.',
      'Already sorted input with a naive end/first pivot is actually Quick Sort’s worst case O(n²), not O(n).',
      'Recursion depth cannot exceed n because each partition places at least the pivot.'
    ]
  },
  q26: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'Quick Sort uses recursion stack frames proportional to tree depth, so space is not O(1).',
      'Correct: balanced partitions create O(log n) stack depth on average, while completely skewed partitions reach O(n) depth.',
      'Quick Sort partitions in-place without allocating O(n) temporary arrays.',
      'Stack depth is bounded by the number of elements n, never n log n or n².'
    ]
  },
  q27: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'Lomuto swaps every time arr[j] < pivot even when elements are already well distributed, doing roughly 3x more swaps.',
      'Correct: Hoare converges pointers from both ends and only swaps elements on the wrong sides of the pivot.',
      'The two schemes differ significantly in swap counts and duplicate handling.',
      'Both schemes partition by swapping elements in-place.'
    ]
  },
  q28: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'Always picking the first element triggers O(n²) worst-case behavior on sorted and reverse-sorted arrays.',
      'Correct: randomized or median-of-three pivot selection avoids systematic worst-case skewed splits.',
      'Increasing recursion limits only lets deeper stacks run; it does not change the O(n²) split pattern.',
      'Wrapping Quick Sort in Bubble Sort would degrade performance to O(n²).'
    ]
  },
  q29: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Standard Quick Sort is in-place (O(log n) stack), and extra memory is not the cause of instability.',
      'Correct: long-distance swaps across the pivot can move equal keys past one another.',
      'Recursion itself does not break stability (Merge Sort is recursive and stable).',
      'Quick Sort handles floating-point values cleanly with standard comparisons.'
    ]
  },
  q30: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'Correct: isolating == pivot keys in a middle band excludes duplicates from recursion, collapsing all-equal inputs to O(n).',
      '3-way partitioning still recurses on the < pivot and > pivot partitions.',
      'Swapping into 3 partitions still reorders distinct indices of equal or unequal keys across boundaries without stability.',
      'Worst-case stack depth on distinct skewed inputs remains O(n) unless combined with tail-call recursion on the smaller slice.'
    ]
  },
  q31: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'Inspecting every non-leaf node in an array of n items cannot take O(1) time.',
      'O(log n) is the cost of a single sift-down operation, not building the entire heap.',
      'Correct: bottom-up heapify sums n/2·0 + n/4·1 + n/8·2 + ..., which converges to O(n).',
      'O(n log n) occurs when inserting n elements one-by-one top-down, whereas bottom-up build-heap is O(n).'
    ]
  },
  q32: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'A Binary Search Tree does not guarantee O(log n) height without balancing and requires node pointers.',
      'Correct: mapping children to 2i + 1 and 2i + 2 lets a complete binary heap live inside the input array with O(1) extra space.',
      'Doubly linked lists lack O(1) parent-child index arithmetic.',
      'Hash tables do not maintain ordered max/min extraction.'
    ]
  },
  q33: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'Extracting from a Min-Heap places the smallest elements at the end, which would sort descending unless reversed.',
      'Correct: swapping the Max-Heap root to the end of the array builds the ascending sorted suffix in place.',
      'Fibonacci Heaps use complex pointer forests with high overhead, unsuitable for in-place array sorting.',
      'Binomial Heaps are linked tree collections, not flat in-place array heaps.'
    ]
  },
  q34: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'Heap Sort must extract n elements from a logarithmic heap, so it cannot run in O(n).',
      'Correct: O(n) heap construction plus n - 1 O(log n) sift-down extractions guarantees O(n log n) in every case.',
      'Because a binary heap is always complete with height floor(log₂ n), Heap Sort never degrades to O(n²).',
      'Heap Sort never exhibits exponential 2ⁿ runtime.'
    ]
  },
  q35: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'Heap Sort uses O(1) auxiliary memory, less than Quick Sort’s O(log n) stack.',
      'Correct: jumping from i to 2i + 1 scatters memory accesses across cache lines, causing frequent L1/L2 cache misses.',
      'Standard Heap Sort uses an iterative sift-down loop with no recursion overhead.',
      'Heap Sort handles negative numbers identically to positive numbers.'
    ]
  },
  q36: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Heap Sort frequently reorders equal keys during root extraction and sift-down.',
      'Correct: swapping root arr[0] with arr[i] jumps across the array and destroys relative duplicate ordering.',
      'Tree-based algorithms are not automatically stable.',
      'Sign of integers has no effect on Heap Sort stability.'
    ]
  },
  q37: {
    relatedLesson: LESSONS.shell,
    optionReasons: [
      'Bubble Sort swaps adjacent pairs; Shell Sort performs gapped insertion shifts.',
      'Selection Sort scans for minima rather than shifting keys into gapped sublists.',
      'Correct: Shell Sort runs gapped Insertion Sort passes that shrink down to gap = 1.',
      'Merge Sort divides arrays recursively and merges sorted buffers, unlike Shell Sort.'
    ]
  },
  q38: {
    relatedLesson: LESSONS.shell,
    optionReasons: [
      'Shell Sort never switches to Merge Sort.',
      'Correct: gap = 1 is ordinary Insertion Sort, which finishes rapidly because larger gaps already removed distant inversions.',
      'Skipping gap = 1 would leave sublists unsorted relative to each other.',
      'The gap sequence decreases monotonically until terminating after gap = 1.'
    ]
  },
  q39: {
    relatedLesson: LESSONS.shell,
    optionReasons: [
      'Correct: halving n/2 fails to mix odd and even indices until gap = 1, causing O(n²) worst-case time.',
      'Powers of 3 (1, 4, 13, 40...) is Knuth’s sequence (h = 3h + 1), not Shell’s original sequence.',
      'Sedgewick’s sequence came decades later and improves worst-case bounds to O(n^(4/3)).',
      'Pratt’s 2^p·3^q sequence achieves O(n log² n), not O(n log n), and is not Shell’s original sequence.'
    ]
  },
  q40: {
    relatedLesson: LESSONS.shell,
    optionReasons: [
      'h = 2h produces powers of two, which suffer from the same parity-isolation O(n²) problem as n/2.',
      'Correct: Knuth’s h = 3h + 1 (1, 4, 13, 40, 121...) mixes indices across passes and guarantees O(n^(3/2)) worst case.',
      'h = h² + 1 grows too rapidly and leaves too few intermediate gap passes.',
      'Fibonacci numbers are not Knuth’s 3h + 1 recurrence.'
    ]
  },
  q41: {
    relatedLesson: LESSONS.inplace,
    optionReasons: [
      'Correct: Shell Sort shifts elements directly in the input array using only O(1) scalar variables.',
      'Shell Sort is purely iterative and does not allocate O(log n) recursion frames.',
      'Shell Sort needs no O(n) auxiliary buffer.',
      'No sorting algorithm uses O(n²) space here.'
    ]
  },
  q42: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Although Insertion Sort is stable at gap = 1, earlier passes at gap > 1 jump over elements in other residue classes.',
      'Correct: gapped shifts move elements across intervening equal keys in other residue sublists, breaking stability.',
      'Changing the gap sequence affects time complexity, not stability.',
      'Array length being a power of two does not make gapped jumps stable.'
    ]
  },
  q43: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Counting Sort does not compare elements and is not bound by O(n log n).',
      'Correct: frequency tallying and output placement take O(n), while prefix sums over the range take O(k).',
      'The input pass and range pass are sequential (n + k), not nested (n * k).',
      'Counting Sort performs linear scans over the count array rather than logarithmic operations.'
    ]
  },
  q44: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Correct: the Ω(n log n) decision-tree bound applies only to pairwise comparison sorts; Counting Sort indexes directly by key value.',
      'Counting Sort actually requires O(n + k) auxiliary memory rather than avoiding it.',
      'Counting Sort can still suffer cache misses if range k is large.',
      'Counting Sort specifically relies on bounded integer key boundaries.'
    ]
  },
  q45: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Large n and small k is Counting Sort’s ideal case, running in O(n) time.',
      'Correct: when k dwarfs n (e.g. sorting 10 numbers up to 10⁹), allocating and scanning a k-sized count array wastes time and RAM.',
      'Identical elements yield range k = 1, which runs in O(n) time and O(1) count space.',
      'Initial order does not slow Counting Sort down; it always runs in O(n + k).'
    ]
  },
  q46: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Loop direction does not change CPU branch prediction here.',
      'Correct: prefix sums point to the end of each key’s slot block, so decrementing from n - 1 down to 0 places later duplicates at higher indices.',
      'Forward iteration accesses valid indices; it simply places earlier duplicates after later ones, breaking stability.',
      'Direction of the placement loop preserves ascending order because prefix sums already encode ascending slots.'
    ]
  },
  q47: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Counting Sort allocates both a count array and an output buffer, so space is not O(1).',
      'O(n) omits the count array of size k.',
      'O(k) omits the stable output buffer of size n.',
      'Correct: standard stable Counting Sort allocates an output array of size n plus a count array of size k.'
    ]
  },
  q48: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Negative integers work cleanly with a simple minimum-value shift.',
      'Correct: indexing by val - min shifts the minimum value to index 0 across a range of max - min + 1.',
      'Taking abs(x) would lose negative signs and produce wrong values (e.g. -5 sorted as +5).',
      'Converting integers to strings changes sorting to lexicographical order and breaks numeric magnitude.'
    ]
  },
  q49: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Radix Sort is a non-comparison sort whose cost depends on digit count d and base b, not n log n.',
      'Correct: each of the d digit passes runs Counting Sort with base b in O(n + b) time.',
      'Passes are independent per digit (d * (n + b)), not quadratic in d.',
      'Radix Sort never enumerates all b^d possible key values.'
    ]
  },
  q50: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Negative handling is separate from digit stability.',
      'Correct: stability preserves the ordering established on less significant digits whenever two numbers share the same current digit.',
      'LSD Radix Sort is iterative and does not use a recursive call stack.',
      'Memory deallocation is unaffected by stability.'
    ]
  },
  q51: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Correct: LSD works right-to-left over the full array iteratively; MSD works left-to-right and must recurse inside each bucket.',
      'Neither LSD nor MSD is comparison-based; both distribute keys by digit.',
      'LSD is naturally stable when backed by stable Counting Sort, while naive in-place MSD variants can be unstable.',
      'Neither runs in O(1) space or O(n²) space.'
    ]
  },
  q52: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Correct: when d is small and constant (e.g., 4 byte passes for 32-bit ints) and n is large, O(d·n) beats O(n log n).',
      'Arbitrarily long variable-length strings increase d and favor MSD or comparison/trie hybrids.',
      'Radix Sort requires O(n + b) auxiliary space, not O(1).',
      'Infinite-precision floats cannot be decomposed into a fixed finite number of digits.'
    ]
  },
  q53: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Base 2 requires 32 full passes over the array, creating excessive memory traffic.',
      'Base 10 takes 10 passes and requires slower integer division/modulo by 10.',
      'Correct: base 256 finishes 32-bit integers in just 4 passes using fast bit shifts (& 0xFF) and a 256-entry count array fitting in L1 cache.',
      'A count array of 2³² entries (16 GB) is infeasible in memory.'
    ]
  },
  q54: {
    relatedLesson: LESSONS.radix,
    optionReasons: [
      'Correct: grouping stably by units digit (0: 170, 90; 2: 802, 2; 4: 24; 5: 45, 75; 6: 66) produces [170, 90, 802, 2, 24, 45, 75, 66].',
      '[802, 2, 24, 45, 66, 75, 90, 170] would ignore the 100s place on 802 vs 2 and still mixes 10s digits.',
      '802 and 2 have units digit 2, so they belong right after 90 (digit 0), not at the end.',
      '[2, 24, 45, 66, 75, 90, 170, 802] is the final sorted array after all 3 passes, not Pass 1.'
    ]
  },
  q55: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Distributing and concatenating n elements always takes at least Ω(n) time.',
      'Correct: uniform distribution puts O(1) expected items in each bucket, yielding O(n) total work.',
      'Bucket Sort avoids O(n log n) comparison bottlenecks when inputs are uniformly distributed.',
      'O(n²) is the worst case when all elements fall into one bucket, not the uniform average case.'
    ]
  },
  q56: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Already sorted uniform inputs still distribute across buckets in O(n) time.',
      'Correct: if skewed data clusters all n elements into one bucket, Insertion Sort on that bucket takes O(n²) time.',
      'Worst-case skewed clustering degrades Bucket Sort beyond O(n).',
      'Negative keys are handled via min-max normalization and do not cause 2ⁿ behavior.'
    ]
  },
  q57: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Correct: scaling x ∈ [0, 1) by k produces [0, k), and floor yields valid integer bucket indices 0..k - 1.',
      'Dividing x by k gives values in [0, 1/k), whose ceiling is always 0 or 1.',
      'Modulo (%) is for integers and fails to partition [0, 1) floats into k range bins.',
      'k / x diverges near x = 0 and inverts the ordering.'
    ]
  },
  q58: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Bucket Sort allocates auxiliary bucket lists and copies elements, so it is not O(1) space.',
      'O(log n) does not account for storing n distributed elements.',
      'Correct: k bucket containers plus n total elements stored across them requires O(n + k) auxiliary space.',
      'Elements are not duplicated across every bucket; total items across all buckets is n, not n * k.'
    ]
  },
  q59: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Bucket Sort can be stable when scattering preserves order and each bucket uses a stable sort.',
      'Correct: appending to buckets in input order and sorting each bucket stably (e.g., Insertion Sort) preserves total stability.',
      'Bucket Sort works on floats and integers alike without affecting stability.',
      'The number of buckets affects clustering, not stability.'
    ]
  },
  q60: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Bucket Sort generalizes cleanly to any finite range [min, max] via linear normalization.',
      'Correct: mapping (val - min) / (max - min) scales any [min, max] interval into [0, 1] for bucket indexing.',
      'Rounding floats to integers loses fractional precision and breaks correctness.',
      'Modulo destroys monotonic order across buckets.'
    ]
  },
  q61: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'Comparing gap-h elements is Shell Sort, not Cocktail Shaker Sort.',
      'Correct: Cocktail Sort sweeps left-to-right to move maxima right, then right-to-left to move minima left.',
      'Partitioning around a pivot is Quick Sort.',
      'Binary search placement is Binary Insertion Sort.'
    ]
  },
  q62: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'Cocktail Sort remains O(n²) in the worst and average cases.',
      'Correct: the backward pass carries small trailing elements ("turtles") directly to the front in one sweep.',
      'Both Bubble Sort and Cocktail Sort use O(1) auxiliary space.',
      'Cocktail Sort is a comparison sort unaffected by floating-point rounding.'
    ]
  },
  q63: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'Checking all n - 1 adjacent pairs requires linear O(n) comparisons.',
      'Correct: the initial forward pass makes 0 swaps and exits early via the swapped flag in O(n) time.',
      'There is no logarithmic tree structure.',
      'O(n²) occurs on reverse-sorted or random arrays, not already sorted input.'
    ]
  },
  q64: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'O(n) is only the best case on already sorted arrays.',
      'Bidirectional adjacent passes still reduce the unsorted range by only 1 element per sweep direction, remaining quadratic.',
      'Correct: reverse-sorted inputs still require n(n - 1)/2 = O(n²) comparisons.',
      'Each pass shrinks the active bounds, so comparisons never reach cubic O(n³).'
    ]
  },
  q65: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'Standard Bubble Sort only moves 1 one index left per pass, so it needs 4 passes, not 1.',
      'Correct: Bubble Sort shifts 1 left one slot per pass (4 passes), whereas Cocktail Sort’s first backward pass sweeps 1 straight to index 0.',
      'Cocktail Sort’s backward pass eliminates the turtle in its very first iteration.',
      'Both algorithms sort [2, 3, 4, 5, 1] accurately.'
    ]
  },
  q66: {
    relatedLesson: LESSONS.cocktail,
    optionReasons: [
      'Correct: strict adjacent comparisons preserve duplicate order, and only start/end/swapped variables are needed (O(1) space).',
      'Adjacent-only swaps with > never reorder equal keys, so it is stable.',
      'Cocktail Sort modifies the array directly without O(n) extra buffers.',
      'Cocktail Sort is both stable and in-place.'
    ]
  },
  q67: {
    relatedLesson: LESSONS.tim,
    optionReasons: [
      'Combining Quick Sort and Heap Sort (plus Insertion Sort) describes Introsort, not TimSort.',
      'Correct: TimSort detects/extends runs with Binary Insertion Sort and merges them using an adaptive Merge Sort.',
      'Bubble and Selection Sort are quadratic teaching algorithms not used in TimSort.',
      'Radix and Counting Sort are non-comparison integer sorts.'
    ]
  },
  q68: {
    relatedLesson: LESSONS.tim,
    optionReasons: [
      'A run refers to an ordered data segment, not a loop iteration.',
      'Correct: TimSort identifies existing non-decreasing or strictly decreasing slices and reverses decreasing ones in-place.',
      'Runs have nothing to do with memory allocation errors.',
      'Standard TimSort is a single-threaded adaptive sort.'
    ]
  },
  q69: {
    relatedLesson: LESSONS.tim,
    optionReasons: [
      'minrun is unrelated to CPU core counts.',
      'Correct: boosting tiny runs to minrun (32–64) makes Insertion Sort fast in cache and keeps the merge stack balanced.',
      'minrun is a subarray length threshold, not a data value bound.',
      'Merge stack depth is governed by the merge invariant, not a fixed minrun minimum.'
    ]
  },
  q70: {
    relatedLesson: LESSONS.tim,
    optionReasons: [
      'Balanced stack merging guarantees O(n log n) worst-case time, never O(n²).',
      'Correct: single natural runs finish in O(n), while general inputs are strictly bounded by O(n log n).',
      'Scanning a single run of n elements still requires O(n) comparisons, not O(1).',
      'TimSort never degrades to O(n²) worst-case.'
    ]
  },
  q71: {
    relatedLesson: LESSONS.tim,
    optionReasons: [
      'Correct: when one run repeatedly wins comparisons, exponential + binary search ("galloping") finds block boundaries quickly.',
      'Pivot hopping is not a TimSort mechanism (TimSort has no pivots).',
      'Quick-stepping is not a sorting optimization term.',
      'Truncating runs would lose elements and produce incorrect results.'
    ]
  },
  q72: {
    relatedLesson: LESSONS.javaSorting,
    optionReasons: [
      'TimSort is widely used in standard language runtimes, not restricted to the Linux kernel.',
      'Correct: Python (list.sort/sorted), Java object Arrays.sort, Android, and V8 all rely on TimSort variants for guaranteed stability and adaptive speed.',
      'C qsort() typically uses Quicksort or Introsort/Merge variants, not TimSort.',
      'Database engines typically use B-Trees and external k-way merge sorts.'
    ]
  },
  q73: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Input validation / crash safety is unrelated to sorting stability.',
      'Correct: stability guarantees equal keys appear in the output in the same relative order as in the input.',
      'Having identical best and worst cases describes non-adaptive predictability (like Heap Sort, which is unstable).',
      'Using O(1) space defines in-place sorting, not stability.'
    ]
  },
  q74: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Merge Sort is stable when left <= right is used during merging.',
      'Insertion Sort is stable because it shifts only strictly greater keys.',
      'Correct: standard in-place Quick Sort performs long-distance swaps across the pivot that disrupt equal keys.',
      'Bubble Sort swaps only strictly greater adjacent pairs and is stable.'
    ]
  },
  q75: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Stability does not reduce asymptotic time complexity below O(n log n).',
      'Correct: stable sorts preserve previous sort keys as tie-breakers across multi-column sorts.',
      'Stability is a semantic ordering property, not a CPU cache optimization.',
      'Stability does not prevent integer arithmetic overflow.'
    ]
  },
  q76: {
    relatedLesson: LESSONS.stability,
    optionReasons: [
      'Selection Sort performs long-distance swaps that can jump equal elements past one another.',
      'Heap Sort swaps root and leaf nodes across the array, breaking stability.',
      'Shell Sort shifts elements across gap > 1 sublists, breaking relative order of equals.',
      'Correct: Insertion Sort shifts only strictly greater elements (arr[j] > key), keeping equal keys in input order.'
    ]
  },
  q77: {
    relatedLesson: LESSONS.complexity,
    optionReasons: [
      'Comparison sorts cannot distinguish all n! permutations in fewer than Ω(n log n) comparisons.',
      'Ω(log n) is the lower bound for binary search, not sorting n elements.',
      'Correct: a binary decision tree with n! leaves has height at least ceil(log₂(n!)) = Ω(n log n).',
      'Quadratic algorithms like Bubble Sort take O(n²), which is an upper bound for them, not the lower bound for all comparison sorts.'
    ]
  },
  q78: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'Single-threaded Counting and Radix Sort already run in O(n) under bounded-key assumptions.',
      'Correct: they index directly by integer keys or digit buckets instead of using pairwise comparisons, sidestepping the comparison decision tree.',
      'Iterative comparison sorts (like Selection Sort) are still bound by Ω(n log n).',
      'Both Counting Sort and Radix Sort produce exact sorted output.'
    ]
  },
  q79: {
    relatedLesson: LESSONS.complexity,
    optionReasons: [
      'n² grows much faster than log₂(n!).',
      'Correct: Stirling’s approximation ln(n!) ≈ n ln n - n translates directly to n log₂ n - n log₂ e in base 2.',
      '2ⁿ is exponential, whereas log₂(n!) is O(n log n).',
      'log₂(n) approximates log₂(n) itself, missing the factor of n.'
    ]
  },
  q80: {
    relatedLesson: LESSONS.complexity,
    optionReasons: [
      'Binary search cannot verify an unsorted array because an uninspected element could break order.',
      'Correct: if any adjacent pair (i, i+1) is never compared, an adversary could swap those two values without changing any other comparisons.',
      'Random sampling can miss a single out-of-order pair.',
      'Even with distinct elements, all n - 1 adjacent relationships must be established.'
    ]
  },
  q81: {
    relatedLesson: LESSONS.inplace,
    optionReasons: [
      'All algorithms consume CPU cycles; in-place measures memory, not time.',
      'Correct: in-place algorithms mutate the input buffer directly using O(1) extra space (or O(log n) balanced call stack).',
      'An algorithm that leaves the original array untouched must allocate a new O(n) copy, which is out-of-place.',
      'In-place algorithms can sort objects/references as well as primitives.'
    ]
  },
  q82: {
    relatedLesson: LESSONS.inplace,
    optionReasons: [
      'Heap Sort uses an implicit array heap in O(1) extra space.',
      'Selection Sort swaps within the input array using O(1) extra variables.',
      'Correct: standard array Merge Sort allocates O(n) temporary buffer memory to merge subarrays.',
      'Bubble Sort swaps adjacent elements directly in O(1) space.'
    ]
  },
  q83: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'External refers to external secondary storage (disk/SSD), not a software vendor.',
      'Correct: external sorting chunks data in RAM, writes sorted runs to disk, and merges them sequentially.',
      'Network transport is distributed sorting, not specifically external storage sorting.',
      'Container isolation has no connection to external sorting.'
    ]
  },
  q84: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'Bubble Sort performs up to O(n²) memory swaps/writes, causing heavy flash wear.',
      'Correct: Selection Sort performs at most n - 1 swaps, minimizing physical memory writes.',
      'Merge Sort writes every element O(log n) times across O(n) auxiliary buffers.',
      'Radix Sort writes all n elements d times into auxiliary buffers.'
    ]
  },
  q85: {
    relatedLesson: LESSONS.sortingOverview,
    optionReasons: [
      'Algorithms do not switch programming languages dynamically at runtime.',
      'Correct: adaptive algorithms exploit existing sorted runs or low inversion counts to run faster on partially ordered inputs.',
      'Type polymorphism is a language/comparator feature, not algorithmic adaptivity.',
      'Adaptive sorting refers to input order sensitivity, not responsive UI design.'
    ]
  },
  q86: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Neither Selection Sort nor Heap Sort adapts to pre-sorted input; both still perform full scans/extractions.',
      'Correct: Insertion Sort and early-exit Bubble Sort both run in O(n) time when given already sorted data.',
      'Lomuto Quick Sort actually degrades to its O(n²) worst case on sorted input!',
      'Radix Sort always executes d passes and Selection Sort always executes n(n-1)/2 comparisons.'
    ]
  },
  q87: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Correct: an inversion occurs whenever an earlier index i < j holds a larger value A[i] > A[j].',
      'If i > j and A[i] > A[j], those elements are already in ascending order relative to each other.',
      'i == j compares an element with itself, which is never an inversion.',
      'Equal values (A[i] == A[j]) are already in valid non-decreasing order and do not form an inversion.'
    ]
  },
  q88: {
    relatedLesson: LESSONS.merge,
    optionReasons: [
      'Bubble Sort can count inversions by counting swaps, but that takes O(n²) time.',
      'Correct: whenever right[j] < left[i] during merge, right[j] forms inversions with all remaining elements in left[i..mid], taking O(n log n) total time.',
      'Selection Sort swaps across distances and does not directly count pairwise inversions in O(n log n).',
      'Counting Sort counts key frequencies, not out-of-order pairs.'
    ]
  },
  q89: {
    relatedLesson: LESSONS.counting,
    optionReasons: [
      'CPUs compare floating-point numbers natively in hardware.',
      'Correct: Counting Sort requires discrete integer keys to compute array indices count[val - min]; real numbers are continuous.',
      'Floating-point stability is unrelated to array indexing.',
      'Even 32-bit floats cannot directly index a flat count array without bit-level tricks or bucketing.'
    ]
  },
  q90: {
    relatedLesson: LESSONS.bucket,
    optionReasons: [
      'Counting Sort cannot index continuous floating-point numbers directly.',
      'Correct: Bucket Sort maps uniform [0, 1) floats via floor(n * val) into buckets for O(n) expected runtime.',
      'Cocktail Sort takes O(n²) expected time on random floats.',
      'Base-10 Radix Sort expects fixed-digit integers rather than arbitrary continuous floats.'
    ]
  },
  q91: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'IntroSort stands for Introspective Sort, not an introductory teaching algorithm.',
      'Correct: IntroSort monitors Quick Sort’s recursion depth and falls back to Heap Sort to guarantee O(n log n) worst-case time.',
      'IntroSort inspects recursion depth, not hardware CPU cache registers.',
      'IntroSort is the real-world production algorithm behind C++ std::sort.'
    ]
  },
  q92: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'O(n²) Bubble Sort would be far too slow for a standard library.',
      'Standard std::sort is not required to be stable (std::stable_sort uses Merge Sort), so it avoids O(n) merge buffers.',
      'Correct: C++ std::sort uses IntroSort (Quick Sort + Heap Sort fallback + Insertion Sort base case) for fast average speed and O(n log n) worst-case guarantee.',
      'Pure Quick Sort cannot guarantee the C++ standard’s O(n log n) worst-case complexity requirement.'
    ]
  },
  q93: {
    relatedLesson: LESSONS.heap,
    optionReasons: [
      'Correct: Quick Sort’s linear partition scan reads contiguous cache lines, whereas Heap Sort jumps between i and 2i + 1.',
      'Asymptotically, both are O(n log n); the hardware difference comes from cache locality and constant factors.',
      'Neither sorting algorithm performs OS context switches.',
      'Standard Quick Sort runs on the CPU.'
    ]
  },
  q94: {
    relatedLesson: LESSONS.sortingOverview,
    optionReasons: [
      'Browser cookies have nothing to do with CPU memory caching.',
      'Correct: spatial and temporal cache locality keep memory accesses inside fast L1/L2 CPU caches instead of slow main RAM.',
      'Hardware socket placement is unrelated to memory access patterns.',
      'Network download speed is separate from CPU memory hierarchy.'
    ]
  },
  q95: {
    relatedLesson: LESSONS.javaSorting,
    optionReasons: [
      'Java supports both primitive arrays and object arrays natively.',
      'Correct: equal primitives are indistinguishable so stability does not matter, whereas objects often carry multi-field payloads requiring TimSort’s stability.',
      'Dual-Pivot Quicksort operates directly on primitive values, not 64-bit object pointers.',
      'TimSort works on any Object[] or Comparable/Comparator type, not only Strings.'
    ]
  },
  q96: {
    relatedLesson: LESSONS.quick,
    optionReasons: [
      'n - 1 is only the comparison count of the very first partition pass.',
      'n log n occurs only when partitions are reasonably balanced.',
      'Correct: choosing the smallest element every time yields (n-1) + (n-2) + ... + 1 = n(n - 1)/2 comparisons.',
      'Quick Sort never performs exponential 2ⁿ comparisons.'
    ]
  },
  q97: {
    relatedLesson: LESSONS.selection,
    optionReasons: [
      'Standard top-down Merge Sort is recursive.',
      'Standard Quick Sort is recursive.',
      'Correct: Selection Sort uses two simple nested iterative loops with no recursion.',
      'IntroSort begins with recursive Quick Sort.'
    ]
  },
  q98: {
    relatedLesson: LESSONS.complexity,
    optionReasons: [
      '1.0 second would reflect O(n) linear scaling (10x), not O(n²).',
      'Correct: 10x input size scales O(n²) runtime by 10² = 100x, so 0.1 s × 100 = 10.0 seconds.',
      '100.0 seconds would be a 1,000x increase (cubic O(n³)), not O(n²).',
      'Increasing input size cannot reduce runtime.'
    ]
  },
  q99: {
    relatedLesson: LESSONS.sortingOverview,
    optionReasons: [
      'Both categories run on standard CPUs.',
      'Correct: comparison sorts rely solely on pairwise ordering (<) and obey Ω(n log n), while non-comparison sorts exploit integer/digit structure.',
      'Comparison sorts cannot achieve O(n) worst-case time.',
      'Non-comparison sorts handle arbitrary input sizes n when key assumptions hold.'
    ]
  },
  q100: {
    relatedLesson: LESSONS.insertion,
    optionReasons: [
      'Correct: Insertion Sort avoids recursion frames, heap allocations, and complex setup, winning easily at small n.',
      'Insertion Sort is O(n²) worst-case regardless of n; its advantage at small n is tiny constant factors.',
      'Merge Sort works on arrays of any size (including n < 16).',
      'Quick Sort can pick pivots on any array with n >= 2.'
    ]
  }
};
