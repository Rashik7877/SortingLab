/**
 * SortingLab — Qualitative Trade-Off & Scenario Metadata for Compare Lab
 */

export const COMPARE_TRADEOFFS = {
  bubble: {
    bestScenario: 'Teaching swap invariants or verifying a tiny (< 10 item) buffer is already sorted in O(n) time.',
    worstScenario: 'Large unsorted or reverse-sorted arrays, or write-sensitive flash memory where O(n²) swaps cause heavy writes.',
    practicalTradeoff: 'Simple and stable in O(1) space, but performs far more array writes than Insertion Sort and scales quadratically.',
    whyPreferable: 'Preferable only when extreme code simplicity on tiny arrays or detecting already-sorted input with minimal logic is needed.'
  },
  selection: {
    bestScenario: 'Write-constrained storage (EEPROM/flash) where minimizing writes to at most n - 1 swaps outweighs comparison cost.',
    worstScenario: 'Already-sorted or nearly-sorted inputs (still scans all n(n - 1)/2 pairs) and multi-key records needing stability.',
    practicalTradeoff: 'Bounds swaps to O(n), but sacrifices adaptivity and stability.',
    whyPreferable: 'Preferable over Bubble or Insertion Sort strictly when write operations are orders of magnitude costlier than reads.'
  },
  insertion: {
    bestScenario: 'Tiny arrays (n <= 32), nearly-sorted streams with few inversions, and online incremental insertion.',
    worstScenario: 'Large reverse-sorted or random arrays where shifting costs grow as O(n²).',
    practicalTradeoff: 'Minimal constant overhead and stable O(1) shifting make it the fastest small-array subroutine inside hybrid sorters.',
    whyPreferable: 'Preferable over O(n log n) sorts when n is tiny or data is almost sorted because zero recursion/allocation overhead wins.'
  },
  merge: {
    bestScenario: 'Linked lists, external disk sorting, multi-key object sorting needing stability, and strict O(n log n) worst-case guarantees.',
    worstScenario: 'Memory-locked environments unable to allocate an O(n) auxiliary merge buffer.',
    practicalTradeoff: 'Trades O(n) extra space for guaranteed O(n log n) speed and strict stability.',
    whyPreferable: 'Preferable over Quick Sort when stability is required, data lives in linked nodes/disk files, or worst-case O(n²) is unacceptable.'
  },
  quick: {
    bestScenario: 'General-purpose in-memory sorting of contiguous primitive arrays where CPU cache locality drives throughput.',
    worstScenario: 'Naive fixed pivot on sorted/adversarial inputs (mitigated by median-of-three/random pivot) or when stability is mandatory.',
    practicalTradeoff: 'In-place O(log n) stack and tight sequential cache scans beat Merge/Heap Sort in practice, at the cost of instability.',
    whyPreferable: 'Preferable over Merge Sort and Heap Sort for in-memory primitives when raw speed and low memory footprint matter more than stability.'
  },
  heap: {
    bestScenario: 'Safety-critical real-time systems demanding guaranteed O(n log n) worst-case runtime with strict O(1) RAM and no recursion risk.',
    worstScenario: 'Cache-sensitive large in-memory sorting where Quick Sort’s sequential scans beat 2i+1 index jumps.',
    practicalTradeoff: 'Eliminates Quick Sort’s O(n²) risk and Merge Sort’s O(n) buffer, trading away cache locality and stability.',
    whyPreferable: 'Preferable over Quick Sort when hard O(n log n) worst-case latency and O(1) space are non-negotiable.'
  },
  shell: {
    bestScenario: 'Medium-sized arrays in stack-restricted C/embedded firmware needing sub-quadratic speed without recursion.',
    worstScenario: 'Huge datasets where O(n log n) algorithms scale significantly better, or workloads needing stability.',
    practicalTradeoff: 'Iterative O(1) space and faster than quadratic sorts, though asymptotic scaling trails O(n log n).',
    whyPreferable: 'Preferable over Quick/Merge Sort in small embedded firmware where recursive call stacks are forbidden.'
  },
  counting: {
    bestScenario: 'Dense discrete integer keys in a small known range k = O(n) (e.g., exam scores 0–100, ages, 8-bit bytes).',
    worstScenario: 'Sparse 64-bit integer keys (k >> n) or floating-point values where allocating size-k buffers wastes memory.',
    practicalTradeoff: 'Breaks the Ω(n log n) comparison barrier in O(n + k) time and stays stable, trading O(n + k) extra space and integer-only restriction.',
    whyPreferable: 'Preferable over all comparison sorts whenever keys are dense bounded integers.'
  },
  radix: {
    bestScenario: 'Large arrays of fixed-width integers (32/64-bit), timestamps, IPv4 addresses, or fixed-length strings.',
    worstScenario: 'Small arrays or long variable-length keys where d * (n + b) constant overhead exceeds n log n.',
    practicalTradeoff: 'Fixes Counting Sort’s range explosion by sorting digit-by-digit in O(n + b) space while staying stable.',
    whyPreferable: 'Preferable over Counting Sort when integer values span millions/billions, and faster than Quick Sort at large n with fixed key width.'
  },
  bucket: {
    bestScenario: 'Uniformly distributed floating-point values or continuous scores over a known interval, or parallel range partitioning.',
    worstScenario: 'Heavily skewed/clustered data that collapses into a single bucket and degrades to O(n²).',
    practicalTradeoff: 'Achieves expected O(n + k) linear speed and natural parallelism when inputs are uniform, risking quadratic collapse on skewed keys.',
    whyPreferable: 'Preferable over Counting Sort for continuous floats and over comparison sorts when uniform distribution holds.'
  },
  cocktail: {
    bestScenario: 'Tiny nearly-sorted arrays with small outlier elements ("turtles") trapped near the end.',
    worstScenario: 'Random or reverse-sorted medium/large datasets where asymptotic complexity stays O(n²).',
    practicalTradeoff: 'Fixes Bubble Sort’s trailing turtle bottleneck with bidirectional sweeps, but still performs more writes than Insertion Sort.',
    whyPreferable: 'Preferable over standard Bubble Sort when small values sit near the tail, though Insertion Sort still wins in practice.'
  },
  tim: {
    bestScenario: 'Real-world object arrays, database records, and partially sorted datasets containing natural ascending or descending runs.',
    worstScenario: 'Strict O(1) RAM budgets where O(n) temporary merge storage is unavailable.',
    practicalTradeoff: 'Combines O(n) adaptivity on natural runs, guaranteed O(n log n) worst case, and strict stability—at higher code complexity and O(n) buffer cost.',
    whyPreferable: 'Preferable over Quick Sort for object collections needing stability and over standard Merge Sort when real-world data has partial order.'
  }
};
