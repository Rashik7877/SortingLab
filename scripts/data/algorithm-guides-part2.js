/**
 * SortingLab — Deep Algorithm Guides (Part 2: Shell, Counting, Radix, Bucket, Cocktail, Tim)
 * Unique, technically verified educational content covering Introduction, How It Works,
 * Concrete Worked Dry Runs, Mathematical Complexity Derivations, and Further Reading.
 */

export const DEEP_GUIDES_PART2 = {
  shell: {
    introDetails: {
      whatItDoes: 'Shell Sort generalizes Insertion Sort by sorting elements separated by a diminishing gap h, shrinking h across passes until a final gap = 1 insertion pass finishes the sort.',
      whyItExists: 'Donald Shell invented it in 1959 to fix Insertion Sort’s single-slot movement bottleneck so out-of-place values can leap long distances early.',
      problemSolved: 'Breaks the O(n²) barrier using strictly iterative loops, zero recursion, and O(1) auxiliary memory.',
      whenUseful: 'Medium-sized arrays in stack-constrained embedded firmware or C subsystems where recursion and heap allocation are disallowed.',
      whenNotSuitable: 'Huge datasets where O(n log n) Quick/Merge/Heap Sort scales better, or applications requiring stability.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Instead of sliding an out-of-place number one neighbor at a time, jump it across gaps of 13, then 4, then 1—so by the last step almost nothing is far from home.',
      internalLogic: 'Start at h = 1 and update h to 3h + 1 while h is below floor(n / 3) (e.g. 1, 4, 13, 40...). For each gap, perform gapped Insertion Sort comparing arr[j - gap] > temp and shifting by gap. Then set gap = (gap - 1) / 3 until gap == 1 completes a standard Insertion Sort.',
      workedExample: 'On [9, 8, 3, 7, 5, 6], gap = 4 pairs index 0 with 4 (9 and 5 -> swap to [5, 8, 3, 7, 9, 6]) and index 1 with 5 (8 and 6 -> [5, 6, 3, 7, 9, 8]). Now only 3 and 8 are mildly displaced when gap = 1 runs.',
      keyOperations: [
        'Gap schedule: Knuth sequence h = 3h + 1 prevents odd/even parity isolation.',
        'Gapped shift: moves arr[j - gap] -> arr[j], eliminating up to gap inversions per shift.',
        'Final gap = 1 pass: guarantees total ordering on a nearly sorted array.'
      ]
    },
    dryRun: {
      initialArray: [9, 8, 3, 7, 5, 6],
      summary: 'Tracing Knuth-gap Shell Sort on [9, 8, 3, 7, 5, 6] (n = 6). The first update takes the gap from 1 to 4, followed by gap = 1.',
      steps: [
        { step: 'Gap=4, i=4', op: 'Compare arr[0]=9 > temp=5 -> shift 9 to idx 4, write 5 at idx 0', cmp: 1, moves: 2, state: '[5, 8, 3, 7, 9, 6]', why: 'Long-distance jump moves 5 four positions left in one step.' },
        { step: 'Gap=4, i=5', op: 'Compare arr[1]=8 > temp=6 -> shift 8 to idx 5, write 6 at idx 1', cmp: 2, moves: 4, state: '[5, 6, 3, 7, 9, 8]', why: 'Long-distance jump moves 6 four positions left.' },
        { step: 'Gap=1, i=1', op: 'Compare 5 > 6 (false) -> 6 stays at idx 1', cmp: 3, moves: 4, state: '[5, 6, 3, 7, 9, 8]', why: 'Prefix [5, 6] is already ordered.' },
        { step: 'Gap=1, i=2', op: 'Shift 6 and 5 right -> insert 3 at idx 0', cmp: 5, moves: 7, state: '[3, 5, 6, 7, 9, 8]', why: 'Key 3 settles at the front.' },
        { step: 'Gap=1, i=3..4', op: 'Compare 6 > 7 (false), 7 > 9 (false) -> no shifts', cmp: 7, moves: 7, state: '[3, 5, 6, 7, 9, 8]', why: '7 and 9 are already in sorted relative positions.' },
        { step: 'Gap=1, i=5', op: 'Compare 9 > 8 -> shift 9 right, 7 > 8 false -> insert 8 at idx 4', cmp: 9, moves: 9, state: '[3, 5, 6, 7, 8, 9]', why: 'Final insertion completes the sorted array.' }
      ],
      finalArray: [3, 5, 6, 7, 8, 9],
      totalsNote: 'Total: 9 comparisons, 9 array writes—fewer moves than pure Insertion Sort on [9, 8, 3, 7, 5, 6].'
    },
    complexityReasons: {
      bestReason: 'O(n log n): Each of the O(log n) gap passes scans n - gap elements once with 0 shifts when already sorted.',
      averageReason: 'O(n^(4/3)) to O(n^(3/2)): Empirical and analytical bounds depend on the chosen gap sequence; Knuth’s 3h + 1 sequence removes multiple inversions per shift.',
      worstReason: 'O(n^(3/2)) for Knuth gaps (proven by Pratt/Knuth), whereas Shell’s original n/2 sequence suffers O(n²) because powers of 2 share common factors until gap = 1.',
      spaceReason: 'O(1): Purely iterative gapped shifts inside the input array.',
      stabilityReason: 'Unstable: Gapped jumps (j - gap) can move an element over an equal key belonging to a different residue class.',
      inPlaceReason: 'In-place: Zero auxiliary buffers or recursion frames.'
    },
    furtherReading: [
      { title: 'Donald L. Shell — A High-Speed Sorting Procedure (Communications of the ACM, 1959)', url: 'https://dl.acm.org/doi/10.1145/368370.368387' },
      { title: 'Donald E. Knuth — TAOCP Vol. 3, Section 5.2.1: Shellsort & Gap Sequences', url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html' }
    ]
  },

  counting: {
    introDetails: {
      whatItDoes: 'Counting Sort sorts discrete integer keys in linear O(n + k) time by counting key frequencies, computing prefix sums, and writing each element straight to its destination slot.',
      whyItExists: 'All comparison sorts hit the Ω(n log n) decision-tree barrier. When keys are integers in a bounded range k = max - min + 1, direct array indexing avoids pairwise comparisons altogether.',
      problemSolved: 'Sorts large volumes of bounded integers (ages, test scores, 8-bit pixel intensities) faster than O(n log n) and serves as the stable subroutine inside LSD Radix Sort.',
      whenUseful: 'Dense discrete integer keys where k = O(n) or smaller, or multi-digit Radix Sort passes where k = b (base 10 or 256).',
      whenNotSuitable: 'Floating-point/continuous keys, arbitrary strings, or sparse integer ranges where k >> n (e.g., sorting 5 numbers up to 10⁹).'
    },
    howItWorksDeep: {
      simpleLanguage: 'Instead of comparing numbers to each other, tally how many times each value appears, add up the running totals to find where each value’s block ends, and drop every item straight into its reserved slot.',
      internalLogic: 'Find min and max to define k = max - min + 1 and shift keys via val - min (handling negative numbers cleanly). Count occurrences in count[k], convert count to cumulative prefix sums, then iterate backwards from i = n - 1 down to 0 placing arr[i] at output[--count[arr[i] - min]].',
      workedExample: 'For [4, 2, 2, 8, 3], min=2 and max=8 give k=7. Frequencies for values [2,3,4,5,6,7,8] are [2,1,1,0,0,0,1]. Prefix sums [2,3,4,4,4,4,5] tell us 2s occupy indices 0..1, 3 occupies 2, 4 occupies 3, and 8 occupies 4.',
      keyOperations: [
        'Offset mapping: val - min shifts negative or positive ranges into zero-based indices 0..k-1.',
        'Prefix sum scan: count[i] += count[i - 1] turns frequencies into ending positions.',
        'Reverse placement: scanning n - 1 down to 0 guarantees later duplicates land at higher indices (stability).'
      ]
    },
    dryRun: {
      initialArray: [4, 2, 2, 8, 3],
      summary: 'Tracing stable Counting Sort on [4, 2, 2, 8, 3]. Range k = 8 - 2 + 1 = 7 (offset -2 maps keys 2..8 to count indices 0..6).',
      steps: [
        { step: '1. Find Range', op: 'Scan min=2, max=8 -> k = 7', cmp: 4, moves: 0, state: 'count = [0,0,0,0,0,0,0]', why: 'Establishes exact auxiliary count array size and offset.' },
        { step: '2. Count Frequencies', op: 'Tally [4, 2, 2, 8, 3] at (val - 2)', cmp: 4, moves: 0, state: 'count = [2,1,1,0,0,0,1]', why: 'Value 2 appears twice (idx 0); 3, 4, 8 appear once each.' },
        { step: '3. Prefix Sums', op: 'Accumulate count[i] += count[i - 1]', cmp: 4, moves: 0, state: 'count = [2,3,4,4,4,4,5]', why: 'Cumulative totals encode exact 1-based end slots for every key.' },
        { step: '4. Place i=4, i=3', op: 'Place 3 -> output[2], place 8 -> output[4]', cmp: 4, moves: 2, state: 'output = [_,_,3,_,8]', why: 'Reverse loop decrements count[1] to 2 and count[6] to 4.' },
        { step: '5. Place i=2, 1, 0', op: 'Place second 2 -> output[1], first 2 -> output[0], 4 -> output[3]', cmp: 4, moves: 5, state: 'output = [2, 2, 3, 4, 8]', why: 'Second 2 lands after first 2, preserving input order (stability).' }
      ],
      finalArray: [2, 2, 3, 4, 8],
      totalsNote: 'Zero key-to-key comparisons! Only 4 min/max scans + O(n + k) counting and copy writes.'
    },
    complexityReasons: {
      bestReason: 'O(n + k): Always scans n elements to tally counts, k slots for prefix sums, and n elements to build output.',
      averageReason: 'O(n + k): Runtime depends only on input count n and key range k, independent of input permutation.',
      worstReason: 'O(n + k): Even on reverse-sorted arrays, complexity stays linear in n + k—but degrades severely if k >> n.',
      spaceReason: 'O(n + k): Allocates a count array of length k and an output buffer of length n for stable placement.',
      stabilityReason: 'Stable: Iterating backwards (n - 1 down to 0) places the rightmost duplicate at the highest slot in its prefix block.',
      inPlaceReason: 'Out-of-place: Writing directly into the input array would overwrite unplaced elements.'
    },
    furtherReading: [
      { title: 'CLRS — Introduction to Algorithms, Section 8.2: Counting Sort', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
      { title: 'NIST Dictionary of Algorithms and Data Structures — Counting Sort', url: 'https://xlinux.nist.gov/dads/HTML/countingsort.html' }
    ]
  },

  radix: {
    introDetails: {
      whatItDoes: 'Radix Sort sorts integer keys digit-by-digit from least significant digit to most significant digit (LSD), using a stable Counting Sort pass for each digit position.',
      whyItExists: 'Counting Sort fails when key range k is huge (e.g. 10⁹). Radix Sort breaks large keys into d small digits in base b (such as b = 10 or b = 256) so auxiliary memory stays tiny.',
      problemSolved: 'Delivers O(d · (n + b)) linear-time sorting for large fixed-width integer keys, timestamps, IPv4 addresses, and GPU/SIMD key arrays.',
      whenUseful: 'Sorting many fixed-width integers (32-bit/64-bit) or fixed-length strings where d is small compared to log₂ n.',
      whenNotSuitable: 'Small arrays, variable-length arbitrary strings with huge max length d, or strict O(1) RAM environments.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Sort numbers first by their ones digit, then by their tens digit, then by their hundreds digit—making sure ties keep their previous order at every step.',
      internalLogic: 'Partition negative numbers and non-negatives so magnitudes sort cleanly. For each place value exp = 1, 10, 100..., extract digit = Math.floor(v / exp) % 10, run stable Counting Sort over base b = 10, and overwrite the slice. Reverse negative results at the end.',
      workedExample: 'Sorting [170, 45, 75, 90, 802, 24]: Pass 1 (ones) groups 170,90 then 802, 24, 45,75. Notice 45 stays before 75 in Pass 1 and stays before 75 again if tens differed; stability ensures Pass 1 order breaks ties in Pass 2.',
      keyOperations: [
        'Digit extraction: (val / exp) % 10 isolates the current decimal digit.',
        'Stable digit pass: preserves ordering established by all less-significant digits.',
        'Signed split: negates negative values into magnitudes, sorts, and reverses with minus signs.'
      ]
    },
    dryRun: {
      initialArray: [170, 45, 75, 90, 802, 24],
      summary: 'Tracing base-10 LSD Radix Sort on [170, 45, 75, 90, 802, 24] (max = 802 -> d = 3 digit passes).',
      steps: [
        { step: 'Pass 1 (exp=1, 1s)', op: 'Digits: 170(0), 45(5), 75(5), 90(0), 802(2), 24(4)', cmp: 0, moves: 6, state: '[170, 90, 802, 24, 45, 75]', why: 'Stably groups by units digit: 0s (170, 90), 2 (802), 4 (24), 5s (45, 75).' },
        { step: 'Pass 2 (exp=10, 10s)', op: 'Digits: 170(7), 90(9), 802(0), 24(2), 45(4), 75(7)', cmp: 0, moves: 12, state: '[802, 24, 45, 170, 75, 90]', why: '170 and 75 both have tens digit 7; stability keeps 170 (0 units) before 75 (5 units).' },
        { step: 'Pass 3 (exp=100, 100s)', op: 'Digits: 802(8), 24(0), 45(0), 170(1), 75(0), 90(0)', cmp: 0, moves: 18, state: '[24, 45, 75, 90, 170, 802]', why: 'All two-digit numbers have hundreds digit 0 and stay in their sorted order from Pass 2.' }
      ],
      finalArray: [24, 45, 75, 90, 170, 802],
      totalsNote: 'Total: 0 element-to-element comparisons; 3 passes × 6 output writes = 18 writes.'
    },
    complexityReasons: {
      bestReason: 'O(d · (n + b)): Even if sorted, LSD Radix Sort inspects all d digits across n elements and b buckets.',
      averageReason: 'O(d · (n + b)): Each of the d passes takes Θ(n + b) via Counting Sort.',
      worstReason: 'O(d · (n + b)): Bounded strictly by max digit count d = floor(log_b(max)) + 1; unaffected by initial inversions.',
      spaceReason: 'O(n + b): Needs an output buffer of size n and a tiny count array of size b (e.g., 10 or 256).',
      stabilityReason: 'Stable: Mandatory for correctness—LSD Radix Sort would produce wrong answers if digit passes reordered ties.',
      inPlaceReason: 'Out-of-place: Each Counting Sort pass uses an O(n) output buffer.'
    },
    furtherReading: [
      { title: 'CLRS — Introduction to Algorithms, Section 8.3: Radix Sort', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
      { title: 'Pierre Terdiman — Radix Sort Revisited (Floating-point & Byte-Pass Optimization)', url: 'http://codercorner.com/RadixSortRevisited.htm' }
    ]
  },

  bucket: {
    introDetails: {
      whatItDoes: 'Bucket Sort scatters elements across k range-based buckets, sorts each bucket individually (typically with Insertion Sort), and concatenates all buckets in order.',
      whyItExists: 'Real-valued or uniformly distributed numbers cannot directly index a Counting Sort array; grouping them into k uniform interval buckets keeps each bucket small (O(1) expected items).',
      problemSolved: 'Achieves expected linear O(n + k) sorting on uniformly distributed numeric ranges and enables parallel/distributed sorting across independent buckets.',
      whenUseful: 'Uniformly distributed floating-point scores, normalized probabilities [0, 1), or parallel/MapReduce range partitioning.',
      whenNotSuitable: 'Heavily skewed or clustered inputs (where most elements land in one bucket, degrading to O(n²)), or strict O(1) space budgets.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Divide the number range into equal-sized bins (like 30–39, 40–49, 50–59), toss each number into its matching bin, sort each small bin, and pour the bins back together.',
      internalLogic: 'Compute min and max in one linear pass. Partition [min..max] into k buckets of width span = (max - min + 1) / k (clamping max to k - 1). Scatter each element to floor((val - min) / span), sort each bucket stably, and concatenate sequentially.',
      workedExample: 'For [42, 32, 33, 52, 37, 47] with k = 3, span = (52 - 32 + 1) / 3 = 7. Bucket 0 gets [32..38], Bucket 1 gets [39..45], Bucket 2 gets [46..52]. Every bucket holds at most 3 items.',
      keyOperations: [
        'Range normalization: maps arbitrary [min, max] intervals to bucket index 0..k-1.',
        'Scatter phase: appends elements in original arrival order to preserve stability.',
        'Per-bucket sort & gather: sorts small buckets locally and writes back consecutively.'
      ]
    },
    dryRun: {
      initialArray: [42, 32, 33, 52, 37, 47],
      summary: 'Tracing Bucket Sort on [42, 32, 33, 52, 37, 47] with k = 3 buckets (min = 32, max = 52, width = 7).',
      steps: [
        { step: '1. Find Range', op: 'min=32, max=52 -> bucket width = (52 - 32 + 1) / 3 = 7.0', cmp: 0, moves: 0, state: 'B0:[], B1:[], B2:[]', why: 'Creates 3 equal intervals: [32..38], [39..45], [46..52].' },
        { step: '2. Scatter Values', op: '42->B1, 32->B0, 33->B0, 52->B2, 37->B0, 47->B2', cmp: 0, moves: 6, state: 'B0:[32,33,37], B1:[42], B2:[52,47]', why: 'Each element lands in its normalized range bucket in O(1) time.' },
        { step: '3. Sort Buckets', op: 'Sort B0 [32,33,37], B1 [42], B2 [52,47]->[47,52]', cmp: 3, moves: 7, state: 'B0:[32,33,37], B1:[42], B2:[47,52]', why: 'Only B2 requires swapping 52 and 47; B0 and B1 are already ordered.' },
        { step: '4. Gather Output', op: 'Concatenate B0 + B1 + B2 into main array', cmp: 3, moves: 13, state: '[32, 33, 37, 42, 47, 52]', why: 'Every element in B0 < B1 < B2, so concatenation completes the sort.' }
      ],
      finalArray: [32, 33, 37, 42, 47, 52],
      totalsNote: 'Total: only 3 within-bucket comparisons + 6 scatter writes + 6 gather writes.'
    },
    complexityReasons: {
      bestReason: 'O(n + k): When elements distribute evenly (n/k per bucket, ~1 item each), sorting every bucket takes O(1) time.',
      averageReason: 'O(n + k): Under uniform independent distribution with k = Θ(n), expected squared bucket size E[n_i²] = O(1), summing to O(n) total work.',
      worstReason: 'O(n²): If skewed input clusters all n elements into a single bucket, Insertion Sort on that bucket takes Θ(n²) time (or O(n log n) if falling back to Merge/Tim Sort).',
      spaceReason: 'O(n + k): Allocates k bucket lists holding a combined total of n elements.',
      stabilityReason: 'Stable: Preserving arrival order during scatter and sorting each bucket with a stable sort keeps equal keys in original order.',
      inPlaceReason: 'Out-of-place: Requires separate bucket list containers.'
    },
    furtherReading: [
      { title: 'CLRS — Introduction to Algorithms, Section 8.4: Bucket Sort', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
      { title: 'NIST Dictionary of Algorithms and Data Structures — Bucket Sort', url: 'https://xlinux.nist.gov/dads/HTML/bucketsort.html' }
    ]
  },

  cocktail: {
    introDetails: {
      whatItDoes: 'Cocktail Sort (Bidirectional Bubble Sort) alternates left-to-right passes that push large elements right with right-to-left passes that pull small elements left.',
      whyItExists: 'Standard Bubble Sort suffers from the "turtle problem": a tiny value near the end moves left only 1 index per outer pass. Reversing direction fixes trailing small outliers immediately.',
      problemSolved: 'Can reduce the number of passes on inputs with small outliers near the tail while remaining simple, stable, and O(1) in-place.',
      whenUseful: 'Teaching bidirectional loop invariants or sorting tiny nearly-ordered lists where a single minimum element starts near the right end.',
      whenNotSuitable: 'General-purpose or medium/large sorting (Insertion Sort and O(n log n) sorts remain strictly superior).'
    },
    howItWorksDeep: {
      simpleLanguage: 'Like shaking a cocktail bottle back and forth: sweep left-to-right to drop the heaviest number at the right end, then immediately sweep right-to-left to carry the lightest number to the left start.',
      internalLogic: 'Maintain shrinking boundaries start and end. A forward loop sweeps [start .. end-1], decrements end, and exits early if swapped is false. A backward loop sweeps [end-1 .. start], increments start, and exits early if no swap occurred.',
      workedExample: 'On [2, 3, 4, 5, 1], Bubble Sort needs 4 passes to drag 1 from index 4 to index 0. Cocktail Sort bubbles 5 to index 4 on the first forward sweep, then drags 1 all the way to index 0 on the very first backward sweep.',
      keyOperations: [
        'Forward sweep: locks the largest remaining item at end.',
        'Backward sweep: locks the smallest remaining item at start, solving trailing turtles.',
        'Double-ended shrinking + early exit: stops immediately when either sweep makes zero swaps.'
      ]
    },
    dryRun: {
      initialArray: [2, 3, 4, 5, 1],
      summary: 'Tracing Cocktail Sort on [2, 3, 4, 5, 1]—demonstrating how a single backward pass eliminates a trailing "turtle" (1).',
      steps: [
        { step: 'Forward 1 (0..3)', op: 'Compare (2,3), (3,4), (4,5) -> ok; compare (5,1) -> Swap', cmp: 4, moves: 1, state: '[2, 3, 4, 1, 5]', why: '5 bubbles to end (idx 4); end shrinks from 4 to 3.' },
        { step: 'Backward 1 (2..0)', op: 'Swap (4,1), swap (3,1), swap (2,1)', cmp: 7, moves: 4, state: '[1, 2, 3, 4, 5]', why: 'Turtle 1 travels 3 slots left in one backward sweep; start becomes 1.' },
        { step: 'Forward 2 (1..2)', op: 'Compare (2,3) and (3,4) -> 0 swaps (Early Exit)', cmp: 9, moves: 4, state: '[1, 2, 3, 4, 5]', why: 'No swaps occurred in [1..3], proving the entire array is sorted.' }
      ],
      finalArray: [1, 2, 3, 4, 5],
      totalsNote: 'Total: 9 comparisons, 4 swaps in just 1 bidirectional cycle + 1 verification check.'
    },
    complexityReasons: {
      bestReason: 'O(n): On already sorted data, Forward Pass 1 makes n - 1 comparisons with swapped = false and terminates immediately.',
      averageReason: 'O(n²): Still eliminates only 1 inversion per adjacent swap, so random permutations with Θ(n²) inversions take Θ(n²) swaps.',
      worstReason: 'O(n²): Reverse-sorted data contains n(n - 1)/2 inversions, requiring n(n - 1)/2 adjacent swaps across alternating sweeps.',
      spaceReason: 'O(1): Tracks only start, end, i, temp, and swapped.',
      stabilityReason: 'Stable: Both forward and backward loops swap only on strict > (arr[i] > arr[i + 1]).',
      inPlaceReason: 'In-place: Mutates the input array directly without auxiliary storage.'
    },
    furtherReading: [
      { title: 'Donald E. Knuth — TAOCP Vol. 3, Section 5.2.2 (Cocktail-Shaker Sort / Bidirectional Exchange)', url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html' },
      { title: 'NIST Dictionary of Algorithms and Data Structures — Cocktail Shaker Sort', url: 'https://xlinux.nist.gov/dads/HTML/cocktailShakerSort.html' }
    ]
  },

  tim: {
    introDetails: {
      whatItDoes: 'Tim Sort is an adaptive, stable hybrid of Insertion Sort and Merge Sort that discovers natural sorted runs, reverses descending runs, extends short runs, and merges them on a balanced stack.',
      whyItExists: 'Created by Tim Peters in 2002 for Python because real-world datasets contain pre-existing ordered slices ("runs") rather than pure uniform randomness.',
      problemSolved: 'Delivers O(n) speed on sorted/partially ordered real-world data while strictly guaranteeing O(n log n) worst-case runtime and stability—powering Python and Java object sorting.',
      whenUseful: 'Sorting real-world objects, database query rows, multi-field records requiring stability, and general standard-library collections.',
      whenNotSuitable: 'Strict O(1) RAM embedded systems (requires O(n) temporary merge memory) or tiny primitive arrays where simpler sorts have smaller binary size.'
    },
    howItWorksDeep: {
      simpleLanguage: 'Spot stretches of numbers that are already climbing (or falling, and flip them), top up tiny stretches with Insertion Sort so every chunk has a good minimum length, then merge neighboring chunks cleanly.',
      internalLogic: 'Compute minRun (typically 32–64 in production so n/minRun sits near a power of 2). Scan for natural runs; reverse strictly descending runs in-place. Extend runs shorter than minRun using Binary Insertion Sort. Push runs onto a stack and merge adjacent runs whenever stack invariants (A > B + C and B > C) are violated, using galloping mode when one run dominates.',
      workedExample: 'In [10, 15, 20, 8, 5, 12, 18], [10, 15, 20] is already an ascending run. Next, [8, 5] is strictly descending and flips to [5, 8], which extends with 12, 18 into [5, 8, 12, 18]. One merge combines the two runs into [5, 8, 10, 12, 15, 18, 20].',
      keyOperations: [
        'Natural run detection: recognizes existing ascending and strictly descending segments in O(n).',
        'Run extension: uses cache-friendly Insertion Sort to pad runs up to minRun.',
        'Balanced run merging: preserves stability (left <= right) and bounds merge stack height to O(log n).'
      ]
    },
    dryRun: {
      initialArray: [10, 15, 20, 8, 5, 12, 18],
      summary: 'Tracing Tim Sort run detection, descending reversal, extension, and stable merge on [10, 15, 20, 8, 5, 12, 18] (illustrative minRun = 3).',
      steps: [
        { step: '1. Detect Run 1', op: 'Scan 10 <= 15 <= 20; 20 > 8 ends Run 1 at [10, 15, 20]', cmp: 3, moves: 0, state: 'Run1:[10,15,20] | Rem:[8,5,12,18]', why: 'Run 1 already satisfies ascending order and length >= 3.' },
        { step: '2. Detect & Flip Run 2', op: 'Scan 8 > 5 (strictly descending) -> reverse to [5, 8]', cmp: 5, moves: 2, state: 'Run1:[10,15,20] | Run2:[5,8,12,18]', why: 'Strictly descending runs reverse in-place without breaking stability; 12, 18 insert cleanly to reach minRun.' },
        { step: '3. Merge Start', op: 'Compare Run1[0]=10 vs Run2[0]=5 -> write 5; 10 vs 8 -> write 8', cmp: 7, moves: 4, state: '[5, 8, _, _, _, _, _]', why: 'Smaller head elements from Run 2 enter the merged output first.' },
        { step: '4. Merge Middle', op: '10 <= 12 -> write 10; 15 > 12 -> write 12; 15 <= 18 -> write 15', cmp: 10, moves: 7, state: '[5, 8, 10, 12, 15, _, _]', why: 'Stable <= comparison picks Run 1 on ties.' },
        { step: '5. Merge Finish', op: '20 > 18 -> write 18; flush remaining 20', cmp: 11, moves: 9, state: '[5, 8, 10, 12, 15, 18, 20]', why: 'Run 2 exhausts after 18, flushing 20 completes the sorted array.' }
      ],
      finalArray: [5, 8, 10, 12, 15, 18, 20],
      totalsNote: 'Total: 11 comparisons across natural run discovery and a single merge pass.'
    },
    complexityReasons: {
      bestReason: 'O(n): Already sorted or strictly reverse-sorted inputs form a single natural run; Tim Sort scans once (reversing if descending) with zero merges.',
      averageReason: 'O(n log n): Explores O(k) natural runs where k << n on real data; merging balanced runs on the stack takes O(n log k) <= O(n log n).',
      worstReason: 'O(n log n): Stack merge invariants (len[i-2] > len[i-1] + len[i] and len[i-1] > len[i]) enforce Fibonacci-like exponential growth, capping stack depth at O(log n).',
      spaceReason: 'O(n): Merging two adjacent runs copies at most the smaller run into a temporary buffer (up to n/2 elements).',
      stabilityReason: 'Stable: Strictly descending runs only reverse strict > (never >=), Insertion Sort is stable, and merges break ties in favor of the earlier run.',
      inPlaceReason: 'Out-of-place: Temporary run buffer memory up to O(n) is required during merges.'
    },
    furtherReading: [
      { title: 'Tim Peters — CPython listsort.txt (Original 2002 TimSort Design Notes)', url: 'https://github.com/python/cpython/blob/main/Objects/listsort.txt' },
      { title: 'OpenJDK TimSort.java — Java Standard Library Object Sorting Implementation', url: 'https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/TimSort.java' }
    ]
  }
};
