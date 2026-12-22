/**
 * SortingLab — Deep Algorithm Guides (Part 1: Bubble, Selection, Insertion, Merge, Quick, Heap)
 * Unique, technically verified educational content covering Introduction, How It Works,
 * Concrete Worked Dry Runs, Mathematical Complexity Derivations, and Further Reading.
 */

export const DEEP_GUIDES_PART1 = {
  bubble: {
    introDetails: {
      whatItDoes: 'Bubble Sort repeatedly scans an array from left to right, compares adjacent pairs arr[j] and arr[j + 1], and swaps them whenever they appear in the wrong relative order.',
      whyItExists: 'It provides the simplest mechanical model for eliminating inversions one local pair at a time, making loop invariants and termination flags easy to reason about in introductory computer science.',
      problemSolved: 'Orders small or nearly ordered sequences in-place using only O(1) auxiliary memory, while confirming whether an input is already sorted in a single linear pass.',
      whenUseful: 'Teaching swap mechanics, verifying whether a tiny buffer (under ~10 elements) is already sorted, or handling rare adjacent edge crossings in graphics scanline lists.',
      whenNotSuitable: 'Any dataset larger than a few dozen items, performance-critical sorting pipelines, or write-limited flash storage where O(n²) swaps wear out memory.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Imagine bubbles rising in a glass of water: on every sweep across the array, the largest unsorted number drifts rightward step-by-step until it settles at the end.',
      internalLogic: 'An outer loop shrinks the unsorted boundary n - 1 - i from right to left. An inner loop scans j from 0 to n - 2 - i, swapping whenever arr[j] > arr[j + 1]. A boolean flag swapped tracks whether any exchange occurred; if false after a full pass, no inversions remain anywhere in the array.',
      workedExample: 'Take [7, 3, 5, 2]. Pass 1 compares (7,3) -> swap [3,7,5,2], (7,5) -> swap [3,5,7,2], and (7,2) -> swap [3,5,2,7]. Value 7 is now locked at index 3. Pass 2 only needs to inspect indices 0..2.',
      keyOperations: [
        'Adjacent comparison: evaluates arr[j] > arr[j + 1] (strict > keeps equal keys in original order).',
        'Pairwise swap: exchanges arr[j] and arr[j + 1] in 3 assignments, removing exactly 1 inversion.',
        'Early-exit check: halts immediately if swapped remains false after a pass.'
      ]
    },
    dryRun: {
      initialArray: [5, 1, 4, 2],
      summary: 'Tracing ascending Bubble Sort on [5, 1, 4, 2] (4 elements). Each pass locks one maximum element at the right boundary until a swap-free pass confirms sorted order.',
      steps: [
        { step: 'Pass 1, j=0', op: 'Compare arr[0]=5 and arr[1]=1 -> Swap', cmp: 1, moves: 1, state: '[1, 5, 4, 2]', why: '5 > 1 is an adjacent inversion, so 5 moves right.' },
        { step: 'Pass 1, j=1', op: 'Compare arr[1]=5 and arr[2]=4 -> Swap', cmp: 2, moves: 2, state: '[1, 4, 5, 2]', why: '5 > 4, so 5 continues bubbling toward the unsorted end.' },
        { step: 'Pass 1, j=2', op: 'Compare arr[2]=5 and arr[3]=2 -> Swap', cmp: 3, moves: 3, state: '[1, 4, 2, 5]', why: '5 > 2; index 3 (5) is now the global maximum and permanently sorted.' },
        { step: 'Pass 2, j=0', op: 'Compare arr[0]=1 and arr[1]=4 -> No swap', cmp: 4, moves: 3, state: '[1, 4, 2, 5]', why: '1 <= 4, so their relative order is already valid.' },
        { step: 'Pass 2, j=1', op: 'Compare arr[1]=4 and arr[2]=2 -> Swap', cmp: 5, moves: 4, state: '[1, 2, 4, 5]', why: '4 > 2; index 2 (4) settles into its final sorted position.' },
        { step: 'Pass 3, j=0', op: 'Compare arr[0]=1 and arr[1]=2 -> No swap (Early Exit)', cmp: 6, moves: 4, state: '[1, 2, 4, 5]', why: 'No swaps occurred in Pass 3 (swapped = false), proving [1, 2, 4, 5] is completely sorted.' }
      ],
      finalArray: [1, 2, 4, 5],
      totalsNote: 'Total: 6 comparisons, 4 swaps (early exit saved unnecessary work if already sorted).'
    },
    complexityReasons: {
      bestReason: 'O(n): On an already sorted array, Pass 1 executes n - 1 comparisons, finds zero inversions (swapped stays false), and breaks out of the outer loop immediately.',
      averageReason: 'O(n²): A random permutation of n distinct values contains n(n - 1)/4 inversions on average. Since each adjacent swap removes only 1 inversion, Bubble Sort requires Θ(n²) swaps and comparisons.',
      worstReason: 'O(n²): A reverse-sorted array has the maximum n(n - 1)/2 inversions. Pass i performs n - 1 - i comparisons and swaps, summing to (n - 1) + (n - 2) + ... + 1 = n(n - 1)/2.',
      spaceReason: 'O(1): Swaps happen directly inside the input array using only scalar variables (i, j, temp, swapped).',
      stabilityReason: 'Stable: Swaps trigger only on strict inequality (arr[j] > arr[j + 1]). Equal neighbors never cross each other.',
      inPlaceReason: 'In-place: No auxiliary array or recursion stack is allocated; memory usage stays constant regardless of n.'
    },
    furtherReading: [
      { title: 'Donald E. Knuth — The Art of Computer Programming, Vol. 3: Sorting and Searching (Section 5.2.2, Exchange Sorting)', url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html' },
      { title: 'NIST Dictionary of Algorithms and Data Structures — Bubble Sort', url: 'https://xlinux.nist.gov/dads/HTML/bubblesort.html' }
    ]
  },

  selection: {
    introDetails: {
      whatItDoes: 'Selection Sort partitions the array into a growing sorted prefix on the left and an unsorted suffix on the right, scanning the suffix each pass to swap the smallest element into position i.',
      whyItExists: 'When memory writes are far more expensive than reads (such as EEPROM or non-volatile flash cells), Selection Sort minimizes array writes to at most n - 1 swaps.',
      problemSolved: 'Achieves sorting with deterministic O(n) maximum writes and O(1) extra memory without recursion.',
      whenUseful: 'Write-constrained embedded storage, tiny fixed arrays where code simplicity matters, or learning how O(n²) linear selection generalizes into O(n log n) Heap Sort.',
      whenNotSuitable: 'Large inputs, streaming or nearly sorted data (cannot exit early), or multi-key object sorting where stability is required.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Think of organizing numbered cards on a table by scanning all remaining cards to pick up the smallest one, then placing it directly into the next open slot.',
      internalLogic: 'For each outer index i from 0 to n - 2, Selection Sort sets minIdx = i and scans j from i + 1 to n - 1. Only after inspecting the entire unsorted suffix does it perform a single swap between arr[i] and arr[minIdx] (if minIdx != i).',
      workedExample: 'Take [29, 10, 14, 37]. Pass 1 scans [10, 14, 37] to find minimum 10 at index 1 and swaps it once with 29 -> [10, 29, 14, 37]. Notice 29 moved right even though it was not compared with 14 yet.',
      keyOperations: [
        'Minimum scan: compares arr[j] < arr[minIdx] across the entire unsorted suffix [i+1 .. n-1].',
        'Deferred single swap: executes at most one swap per outer pass after the suffix scan finishes.',
        'Long-distance swap effect: swapping arr[i] across intermediate elements can jump over equal keys, breaking stability.'
      ]
    },
    dryRun: {
      initialArray: [64, 25, 12, 22, 11],
      summary: 'Tracing ascending Selection Sort on [64, 25, 12, 22, 11]. Every pass scans all remaining unsorted indices and performs at most one swap.',
      steps: [
        { step: 'Pass 1 (i=0)', op: 'Scan [64, 25, 12, 22, 11]: min is 11 (idx 4) -> Swap idx 0 and 4', cmp: 4, moves: 1, state: '[11, 25, 12, 22, 64]', why: '4 comparisons confirm 11 is the global minimum; 1 swap locks 11 at index 0.' },
        { step: 'Pass 2 (i=1)', op: 'Scan [25, 12, 22, 64]: min is 12 (idx 2) -> Swap idx 1 and 2', cmp: 7, moves: 2, state: '[11, 12, 25, 22, 64]', why: '3 comparisons identify 12 as smallest in suffix [1..4]; swapping places 12 at index 1.' },
        { step: 'Pass 3 (i=2)', op: 'Scan [25, 22, 64]: min is 22 (idx 3) -> Swap idx 2 and 3', cmp: 9, moves: 3, state: '[11, 12, 22, 25, 64]', why: '2 comparisons identify 22 < 25 < 64; 1 swap puts 22 at index 2.' },
        { step: 'Pass 4 (i=3)', op: 'Scan [25, 64]: min is 25 (idx 3) -> minIdx == i, 0 swaps', cmp: 10, moves: 3, state: '[11, 12, 22, 25, 64]', why: '1 comparison confirms 25 <= 64, so no swap is needed and index 4 (64) is implicitly sorted.' }
      ],
      finalArray: [11, 12, 22, 25, 64],
      totalsNote: 'Total: exactly 5(4)/2 = 10 comparisons and only 3 swaps.'
    },
    complexityReasons: {
      bestReason: 'O(n²): Selection Sort has no memory of suffix ordering—even when sorted, pass i must still inspect all n - 1 - i remaining elements to prove arr[i] is minimal.',
      averageReason: 'O(n²): Comparison count is strictly fixed at (n - 1) + (n - 2) + ... + 1 = n(n - 1)/2 for every possible permutation of size n.',
      worstReason: 'O(n²): Same n(n - 1)/2 comparisons; swaps never exceed n - 1 (O(n) writes).',
      spaceReason: 'O(1): Uses only scalar index variables (i, j, minIdx, temp).',
      stabilityReason: 'Unstable: In [4a, 4b, 1], swapping 4a (idx 0) with 1 (idx 2) yields [1, 4b, 4a], flipping the relative order of 4a and 4b.',
      inPlaceReason: 'In-place: All swaps occur directly within the input array with zero auxiliary buffers.'
    },
    furtherReading: [
      { title: 'Cormen, Leiserson, Rivest, Stein — Introduction to Algorithms (CLRS), Chapter 2: Getting Started', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
      { title: 'NIST Dictionary of Algorithms and Data Structures — Selection Sort', url: 'https://xlinux.nist.gov/dads/HTML/selectionsort.html' }
    ]
  },

  insertion: {
    introDetails: {
      whatItDoes: 'Insertion Sort grows a sorted prefix from left to right by taking each next element (the key), shifting larger sorted elements one position right, and dropping the key into the vacated slot.',
      whyItExists: 'It exploits partial order directly: instead of blind quadratic passes, work scales with the actual number of inversions d in the input.',
      problemSolved: 'Delivers fast adaptive sorting in O(n + d) time with tiny constant overhead, serving as the small-array engine inside Tim Sort and Introsort.',
      whenUseful: 'Small arrays (typically n <= 32), nearly sorted telemetry streams, or online sorting where elements arrive one at a time.',
      whenNotSuitable: 'Large unsorted or reverse-sorted arrays where each key shifts across half the array on average.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Just like sorting a hand of playing cards: you hold sorted cards on the left, pick up the next card, slide bigger cards right, and tuck the new card into place.',
      internalLogic: 'Starting at i = 1, save key = arr[i]. While j >= 0 and arr[j] > key, copy arr[j] to arr[j + 1] and decrement j. Once arr[j] <= key (or j = -1), write key into arr[j + 1]. Shifting uses 1 write per move instead of 3 writes for a full swap.',
      workedExample: 'Take [9, 5, 1, 4]. When i=2 (key=1), the sorted prefix is [5, 9]. Comparing 1 < 9 shifts 9 right, 1 < 5 shifts 5 right, and 1 drops into index 0 -> [1, 5, 9, 4].',
      keyOperations: [
        'Key extraction: stores arr[i] in a temporary register before shifting.',
        'Rightward shift: moves arr[j] -> arr[j+1] in a single write whenever arr[j] > key.',
        'Ordered insertion: places key at j + 1; using strict > preserves duplicate stability.'
      ]
    },
    dryRun: {
      initialArray: [9, 5, 1, 4, 3],
      summary: 'Tracing ascending Insertion Sort on [9, 5, 1, 4, 3]. Sorted prefix [0..0] starts with [9] and grows by inserting one key per outer iteration.',
      steps: [
        { step: 'i=1, key=5', op: 'Compare 9 > 5 -> shift 9 right, insert 5 at idx 0', cmp: 1, moves: 2, state: '[5, 9, 1, 4, 3]', why: '9 exceeds key 5, so 9 shifts to idx 1 and 5 lands at idx 0.' },
        { step: 'i=2, key=1', op: 'Compare 9 > 1 (shift), 5 > 1 (shift), insert 1 at idx 0', cmp: 3, moves: 5, state: '[1, 5, 9, 4, 3]', why: 'Key 1 is smaller than both 9 and 5, requiring two shifts before inserting at idx 0.' },
        { step: 'i=3, key=4', op: 'Compare 9 > 4 (shift), 5 > 4 (shift), 1 > 4 false -> insert 4 at idx 1', cmp: 6, moves: 8, state: '[1, 4, 5, 9, 3]', why: 'Loop stops immediately when encountering 1 <= 4, placing 4 at idx 1.' },
        { step: 'i=4, key=3', op: 'Shift 9, 5, 4 right; 1 > 3 false -> insert 3 at idx 1', cmp: 10, moves: 12, state: '[1, 3, 4, 5, 9]', why: 'Three shifts make room for 3 right after 1, completing the sort.' }
      ],
      finalArray: [1, 3, 4, 5, 9],
      totalsNote: 'Total: 10 comparisons, 8 shifts + 4 key placements = 12 array writes.'
    },
    complexityReasons: {
      bestReason: 'O(n): On already sorted input, arr[i - 1] > key is immediately false for every i = 1..n-1, performing n - 1 comparisons and 0 shifts.',
      averageReason: 'O(n²): A random array has n(n - 1)/4 inversions on average; each inversion causes one shift, yielding Θ(n²) total operations.',
      worstReason: 'O(n²): Reverse-sorted input forces key i to shift across all i preceding elements, totaling 1 + 2 + ... + (n - 1) = n(n - 1)/2 comparisons and shifts.',
      spaceReason: 'O(1): Uses only scalar variables (i, j, key) while shifting elements inside the input array.',
      stabilityReason: 'Stable: The loop condition stops when arr[j] <= key, so an equal key is always inserted strictly to the right of earlier duplicates.',
      inPlaceReason: 'In-place: Requires no auxiliary arrays or recursion stack.'
    },
    furtherReading: [
      { title: 'CLRS — Introduction to Algorithms, Section 2.1: Insertion Sort & Loop Invariants', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
      { title: 'Robert Sedgewick & Kevin Wayne — Algorithms, 4th Ed., Section 2.1', url: 'https://algs4.cs.princeton.edu/21elementary/' }
    ]
  },

  merge: {
    introDetails: {
      whatItDoes: 'Merge Sort recursively splits an array in half until single-element subarrays remain, then merges pairs of sorted halves back together using an auxiliary buffer.',
      whyItExists: 'Designed by John von Neumann in 1945 to guarantee O(n log n) worst-case runtime and sequential data access without any adversarial input degradation.',
      problemSolved: 'Guarantees predictable O(n log n) sorting with strict stability—ideal for multi-key records, linked lists, and external disk sorting.',
      whenUseful: 'When worst-case O(n log n) is mandatory, when sorting objects requiring stability, when sorting linked lists (O(1) extra space), or when sorting files larger than RAM.',
      whenNotSuitable: 'Memory-constrained embedded systems that cannot afford an O(n) auxiliary merge buffer, or tiny arrays where Insertion Sort has lower overhead.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Split a messy stack of papers in half repeatedly until each pile has 1 sheet (already sorted), then zip two sorted piles together by always picking the smaller top sheet.',
      internalLogic: 'Divide calculates mid = left + (right - left) / 2 and recurses on [left..mid] and [mid+1..right]. The merge() routine copies both halves into temporary buffers L and R and advances two pointers i and j, choosing L[i] whenever L[i] <= R[j].',
      workedExample: 'Sorting [38, 27, 43, 3] splits into [38, 27] and [43, 3], then into singletons [38], [27], [43], [3]. Merging [38] & [27] yields [27, 38]; merging [43] & [3] yields [3, 43]; final merge zips [27, 38] with [3, 43] -> [3, 27, 38, 43].',
      keyOperations: [
        'Overflow-safe midpoint: mid = left + (right - left) / 2 avoids signed 32-bit overflow.',
        'Stable tie-break: L[i] <= R[j] always picks from the left half on equal values.',
        'Tail flush: copies remaining unexhausted elements from L or R after one pointer finishes.'
      ]
    },
    dryRun: {
      initialArray: [38, 27, 43, 3],
      summary: 'Tracing bottom-up merge stages of top-down Merge Sort on [38, 27, 43, 3]. Splits reach singletons at depth 2, then merge cleanly.',
      steps: [
        { step: 'Divide Phase', op: 'Split [38, 27, 43, 3] -> [38, 27] & [43, 3] -> [38], [27], [43], [3]', cmp: 0, moves: 0, state: '[38, 27, 43, 3]', why: 'Subarrays of length 1 are trivially sorted base cases.' },
        { step: 'Merge [0..1]', op: 'Compare 38 <= 27 (false) -> write 27, flush 38', cmp: 1, moves: 2, state: '[27, 38, 43, 3]', why: 'Left subarray [0..1] becomes sorted as [27, 38].' },
        { step: 'Merge [2..3]', op: 'Compare 43 <= 3 (false) -> write 3, flush 43', cmp: 2, moves: 4, state: '[27, 38, 3, 43]', why: 'Right subarray [2..3] becomes sorted as [3, 43].' },
        { step: 'Merge [0..3] Step 1', op: 'Compare L=27 <= R=3 (false) -> write 3 at idx 0', cmp: 3, moves: 5, state: '[3, 38, 3, 43]', why: 'Smallest of [27, 38] and [3, 43] is 3.' },
        { step: 'Merge [0..3] Step 2', op: 'Compare L=27 <= R=43 (true) -> write 27 at idx 1', cmp: 4, moves: 6, state: '[3, 27, 3, 43]', why: '27 is smaller than 43, advancing left pointer.' },
        { step: 'Merge [0..3] Step 3', op: 'Compare L=38 <= R=43 (true) -> write 38 at idx 2, flush 43 at idx 3', cmp: 5, moves: 8, state: '[3, 27, 38, 43]', why: 'Left half exhausts after 38, flushing remaining 43 completes the sort.' }
      ],
      finalArray: [3, 27, 38, 43],
      totalsNote: 'Total: 5 comparisons, 8 array writes into the main array across 2 merge tree levels.'
    },
    complexityReasons: {
      bestReason: 'O(n log n): Top-down Merge Sort always splits at mid and traverses both halves during merge(), giving T(n) = 2T(n/2) + Θ(n) even on sorted data.',
      averageReason: 'O(n log n): The recursion tree has exactly ceil(log₂ n) levels, and the sum of subarray sizes merged across each level equals n.',
      worstReason: 'O(n log n): Midpoint splits guarantee balanced log₂ n tree height regardless of key values—no input can skew the tree.',
      spaceReason: 'O(n): Standard array merging allocates temporary arrays holding up to n elements (dominating the O(log n) recursion stack).',
      stabilityReason: 'Stable: Using <= when comparing L[i] and R[j] guarantees elements from the earlier left half always precede equal elements from the right half.',
      inPlaceReason: 'Out-of-place: Requires O(n) auxiliary buffer memory on contiguous arrays (though linked-list Merge Sort is O(1) auxiliary space).'
    },
    furtherReading: [
      { title: 'Donald E. Knuth — TAOCP Vol. 3, Section 5.2.4: Sorting by Merging', url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html' },
      { title: 'CLRS — Introduction to Algorithms, Section 2.3: Designing Algorithms (Merge Sort)', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' }
    ]
  },

  quick: {
    introDetails: {
      whatItDoes: 'Quick Sort selects a pivot value, partitions the array in-place so smaller items sit left and larger items sit right, then recursively sorts both partitions.',
      whyItExists: 'Invented by Tony Hoare in 1959 to achieve O(n log n) average sorting in-place with tight sequential memory access and low constant overhead.',
      problemSolved: 'Maximizes real-world in-memory throughput for primitive arrays when stability is not needed and auxiliary memory must stay small.',
      whenUseful: 'High-throughput sorting of contiguous primitive arrays in RAM, or as the core engine inside Introsort with depth fallback.',
      whenNotSuitable: 'When strict worst-case O(n log n) is required without randomization/fallback, when stability is required, or when sorting linked lists.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Pick one element as a divider (the pivot), move everyone smaller to its left and everyone larger to its right, then repeat on the left and right groups independently.',
      internalLogic: 'The visualizer samples the first, lower middle and last keys when possible. It moves their median to the last slot and scans the rest. Only a key strictly smaller than the pivot grows the left region. One final exchange places the pivot at the boundary.',
      workedExample: 'In [10, 7, 8, 9, 1, 5] the candidates are 10, 8 and 5. Moving 8 to the end gives [10, 7, 5, 9, 1, 8]. The scan moves 7, 5 and 1 ahead of the pivot. After the final swap the array is [7, 5, 1, 8, 10, 9]. The dry run below shows a different variant with a fixed final pivot.',
      keyOperations: [
        'Pivot selection and partitioning are separate choices. This replay combines median-of-three selection with a Lomuto partition.',
        'In-place partition: rearranges slice [low..high] in a single linear scan.',
        'Pivot lock: after partition(), the pivot never moves again; recursion only touches [low..pi-1] and [pi+1..high].'
      ]
    },
    dryRun: {
      initialArray: [10, 7, 8, 1, 5],
      summary: 'Tracing Lomuto Quick Sort on [10, 7, 8, 1, 5] (always choosing rightmost element as pivot for trace clarity).',
      steps: [
        { step: 'Partition [0..4], pivot=5', op: 'Check 10>5, 7>5, 8>5, 1<=5 (i=0, swap idx 0 & 3); swap pivot into idx 1', cmp: 4, moves: 2, state: '[1, 5, 8, 10, 7]', why: '1 is <= 5 so it moves left; pivot 5 locks permanently at index 1.' },
        { step: 'Left [0..0]', op: 'Base case (low >= high) -> [1] already sorted', cmp: 4, moves: 2, state: '[1, 5, 8, 10, 7]', why: 'Single-element slice requires zero comparisons.' },
        { step: 'Partition [2..4], pivot=7', op: 'Check 8>7, 10>7; i stays 1; swap pivot 7 into idx 2', cmp: 6, moves: 3, state: '[1, 5, 7, 10, 8]', why: 'No elements in [2..3] are <= 7, so pivot 7 moves to index 2.' },
        { step: 'Partition [3..4], pivot=8', op: 'Check 10>8; i stays 2; swap pivot 8 into idx 3', cmp: 7, moves: 4, state: '[1, 5, 7, 8, 10]', why: 'Pivot 8 locks at index 3, leaving single element [10] sorted at index 4.' }
      ],
      finalArray: [1, 5, 7, 8, 10],
      totalsNote: 'Total: 7 comparisons, 4 swaps. Note how sorted/unbalanced pivots shrink slice size by 1 when extreme.'
    },
    complexityReasons: {
      bestReason: 'O(n log n): When the pivot divides the array near the median on every call, recursion depth is log₂ n with O(n) partition work per level.',
      averageReason: 'O(n log n): Over uniformly random permutations, expected comparison count is ~1.39 n log₂ n because even unbalanced 9:1 splits still yield O(log n) tree height.',
      worstReason: 'O(n²): If the pivot is always the smallest or largest value (e.g., naive end-pivot on already sorted input), partitions have sizes 0 and n - 1, giving n(n - 1)/2 comparisons.',
      spaceReason: 'O(log n) average / O(n) worst: No auxiliary array is allocated, but recursion stack frames grow with tree depth (mitigated to O(log n) worst-case by tail-recursing only on the smaller slice).',
      stabilityReason: 'Unstable: Long-distance swaps in Lomuto or Hoare partitioning frequently jump equal elements past one another.',
      inPlaceReason: 'In-place: All swaps mutate the input buffer directly.'
    },
    furtherReading: [
      { title: 'C.A.R. Hoare — Algorithm 64: Quicksort (Communications of the ACM, 1961)', url: 'https://dl.acm.org/doi/10.1145/366622.366644' },
      { title: 'David R. Musser — Introspective Sorting and Selection Algorithms (1997)', url: 'https://onlinelibrary.wiley.com/doi/10.1002/(SICI)1097-024X(199708)27:8%3C983::AID-SPE117%3E3.0.CO;2-%23' }
    ]
  },

  heap: {
    introDetails: {
      whatItDoes: 'Heap Sort organizes the array into an implicit binary Max-Heap, then repeatedly swaps the maximum root at index 0 with the end of the heap and restores the heap property via sift-down.',
      whyItExists: 'Invented by J.W.J. Williams (1964) and refined by Robert Floyd to combine Selection Sort’s O(1) auxiliary space with Merge Sort’s guaranteed O(n log n) worst-case time.',
      problemSolved: 'Guarantees O(n log n) runtime with zero O(n²) vulnerability and zero extra memory allocation, making it safe for real-time systems and Introsort fallbacks.',
      whenUseful: 'Safety-critical or memory-locked environments requiring guaranteed O(n log n) in O(1) space, or extracting top-k elements via partial heapify.',
      whenNotSuitable: 'Cache-sensitive general sorting (Quick Sort has better spatial locality), or when stability is required.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Imagine building a tournament bracket right inside the array so the biggest number always stands at the top (index 0). Repeatedly move the champion to the end of the array and let the next runner-up bubble to the top.',
      internalLogic: 'A complete binary tree fits in a flat array via left = 2i + 1 and right = 2i + 2. Bottom-up build-heap runs heapify() from n/2 - 1 down to 0 in O(n) time. Next, n - 1 extraction steps swap arr[0] with arr[i] and sift the new root down in O(log i) time.',
      workedExample: 'In [4, 10, 3, 5, 1], index 1 (10) already beats children 5 and 1. Heapifying index 0 (4) compares 4 against children 10 and 3, swapping 4 with 10 -> [10, 4, 3, 5, 1], then 4 with 5 -> [10, 5, 3, 4, 1] (a valid Max-Heap).',
      keyOperations: [
        'Implicit tree math: left = 2i + 1, right = 2i + 2, parent = floor((i - 1) / 2).',
        'Bottom-up heapify: starts at floor(n/2) - 1, skipping all leaf nodes.',
        'Extract & shrink: swaps root arr[0] to arr[i] and runs heapify on heap size i.'
      ]
    },
    dryRun: {
      initialArray: [4, 10, 3, 5, 1],
      summary: 'Tracing Max-Heap construction and extraction on [4, 10, 3, 5, 1]. Leaves (indices 2..4) already satisfy heap order.',
      steps: [
        { step: 'Build Heap (i=1)', op: 'Heapify idx 1 (10) with children 5, 1 -> already max', cmp: 2, moves: 0, state: '[4, 10, 3, 5, 1]', why: '10 > 5 and 10 > 1, so subtree at index 1 needs no swap.' },
        { step: 'Build Heap (i=0)', op: 'Heapify idx 0 (4): swap 4 with 10, then swap 4 with 5', cmp: 6, moves: 2, state: '[10, 5, 3, 4, 1]', why: '4 sifts down two levels so the Max-Heap root is now 10.' },
        { step: 'Extract 1 (size=4)', op: 'Swap root 10 with idx 4 (1); heapify 1 -> swap with 5, then 4', cmp: 10, moves: 5, state: '[5, 4, 3, 1, 10]', why: '10 locks at index 4; new root 1 sifts down to restore Max-Heap [5, 4, 3, 1].' },
        { step: 'Extract 2 (size=3)', op: 'Swap root 5 with idx 3 (1); heapify 1 -> swap with 4', cmp: 12, moves: 7, state: '[4, 1, 3, 5, 10]', why: '5 locks at index 3; 4 rises to root of remaining heap [4, 1, 3].' },
        { step: 'Extract 3 (size=2)', op: 'Swap root 4 with idx 2 (3); heapify 3 -> 3 > 1 (done)', cmp: 13, moves: 8, state: '[3, 1, 4, 5, 10]', why: '4 locks at index 2; 3 stays root over child 1.' },
        { step: 'Extract 4 (size=1)', op: 'Swap root 3 with idx 1 (1); heap size becomes 1', cmp: 13, moves: 9, state: '[1, 3, 4, 5, 10]', why: '3 locks at index 1 and remaining root 1 at index 0 is sorted.' }
      ],
      finalArray: [1, 3, 4, 5, 10],
      totalsNote: 'Total: 13 comparisons, 9 swaps using 0 extra array allocations.'
    },
    complexityReasons: {
      bestReason: 'O(n log n): Even on already sorted input, building a Max-Heap rearranges elements (largest moves to index 0) and extracting all n - 1 elements takes Θ(n log n) sift-downs.',
      averageReason: 'O(n log n): Build-heap converges to O(n) via the series Σ (n / 2^(h+1)) · h <= n, and n - 1 extractions each cost at most 2 log₂ n comparisons.',
      worstReason: 'O(n log n): Because a complete binary tree always has exact height floor(log₂ n), sift-down depth never exceeds log₂ n.',
      spaceReason: 'O(1): Iterative heapify (or tail recursion) uses constant variables directly inside the flat array.',
      stabilityReason: 'Unstable: Swapping arr[0] with arr[i] and sifting down across branches disrupts original order of equal keys.',
      inPlaceReason: 'In-place: Tree structure is encoded arithmetically via 2i + 1 and 2i + 2 without pointers.'
    },
    furtherReading: [
      { title: 'J.W.J. Williams (1964) & R.W. Floyd (1964) — Algorithm 232 (Heapsort) & Algorithm 245 (Treesort 3)', url: 'https://dl.acm.org/doi/10.1145/364520.364540' },
      { title: 'CLRS — Introduction to Algorithms, Chapter 6: Heapsort', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' }
    ]
  }
};
