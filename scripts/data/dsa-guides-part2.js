/**
 * SortingLab — Structured DSA Learning Library (Part 2)
 * Topics: Recursion, Sorting algorithms, Searching algorithms,
 * Divide and conquer, Stable and unstable sorting, In-place algorithms.
 */

export const DSA_GUIDES_PART2 = [
  {
    route: '/learn/recursion/',
    file: 'learn/recursion/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Recursion in Algorithms — Base Case, Call Stack & Depth | SortingLab',
    description: 'Learn recursion in DSA: base cases, recursive cases, call stack memory usage, tail recursion optimization, and how Merge Sort and Quick Sort use recursion.',
    h1: 'Recursion in Algorithms',
    subtitle: 'Recursion solves a problem by reducing it to smaller instances of itself until reaching a trivial base case—powering tree traversals, Merge Sort, and Quick Sort.',
    faqs: [
      {
        q: 'What happens if a recursive function lacks a reachable base case?',
        a: 'Every recursive invocation pushes a new stack frame onto the call stack. Without a reachable base case, the stack fills completely and terminates with a StackOverflowError or segmentation fault.'
      },
      {
        q: 'How deep is the recursion stack in Merge Sort vs. Quick Sort?',
        a: 'Merge Sort always halves the array, bounding stack depth strictly to O(log n). Quick Sort averages O(log n) stack depth, but unbalanced pivots can grow stack depth to O(n) unless tail-call recursion recurses on the smaller slice first.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Anatomy of a Recursive Function</h2>
        <p class="editorial-prose">
          Every sound recursive routine consists of two mandatory pieces:
        </p>
        <ul class="editorial-list">
          <li><strong>Base Case:</strong> The smallest input where the answer is immediate without further self-calls (for example, <code>if (left &gt;= right) return;</code> in <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> because a 0- or 1-element slice is already sorted).</li>
          <li><strong>Recursive Step:</strong> Breaking the current problem into strictly smaller subproblems that make measurable progress toward the base case.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> The Call Stack &amp; Sorting Examples</h2>
        <p class="editorial-prose">
          Each active recursive call allocates a <strong>stack frame</strong> storing local variables and the return address. That is why recursive algorithms consume auxiliary space proportional to maximum recursion depth:
        </p>
        <ul class="editorial-list">
          <li><strong><a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a>:</strong> Always splits at the midpoint, so call stack depth is bounded by <code>⌈log₂ n⌉ + 1</code> frames (though its <code>O(n)</code> merge buffers dominate space).</li>
          <li><strong><a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a>:</strong> Balanced pivots create <code>O(log n)</code> stack depth; poor pivots create <code>O(n)</code> depth unless the algorithm recurses on the smaller partition and loops iteratively on the larger one.</li>
          <li><strong><a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a> &amp; <a href="/algorithms/shell-sort/" class="inline-text-link">Shell Sort</a>:</strong> Can be written purely iteratively, avoiding call-stack frames entirely in stack-limited embedded systems.</li>
        </ul>
      </section>
    `
  },
  {
    route: '/learn/sorting-algorithms/',
    file: 'learn/sorting-algorithms/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Sorting Algorithms Guide — Families, Bounds & Selection | SortingLab',
    description: 'Complete taxonomy of sorting algorithms: comparison vs non-comparison families, elementary O(n²) vs O(n log n) vs hybrid engines, and how to choose one.',
    h1: 'Sorting Algorithms',
    subtitle: 'A structured overview of how sorting algorithms are classified—by comparison model, time scaling, memory footprint, stability, and adaptivity.',
    faqs: [
      {
        q: 'What are the main families of sorting algorithms?',
        a: 'Sorting algorithms divide broadly into comparison-based sorts (Exchange, Selection, Insertion, Merge, Heap, Quick, Shell, Tim) and non-comparison/distribution sorts (Counting, Radix, Bucket).'
      },
      {
        q: 'Which sorting algorithm is best overall?',
        a: 'There is no single winner for every workload: Quick Sort leads on in-memory primitives, Tim Sort leads on real-world object collections needing stability, Heap Sort leads under strict O(1) memory + O(n log n) guarantees, and Counting/Radix win on bounded integer keys.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Taxonomy of the 12 Sorting Algorithms</h2>
        <ul class="editorial-list">
          <li><strong>Elementary Comparison Sorts (<code>O(n²)</code>):</strong> <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble Sort</a>, <a href="/algorithms/cocktail-sort/" class="inline-text-link">Cocktail Sort</a>, <a href="/algorithms/selection-sort/" class="inline-text-link">Selection Sort</a>, and <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a>. Simple iterative loops; Insertion Sort remains vital as a fast base case for tiny slices.</li>
          <li><strong>Sub-Quadratic Gapped Sort:</strong> <a href="/algorithms/shell-sort/" class="inline-text-link">Shell Sort</a> accelerates Insertion Sort using diminishing increments (<code>O(n^(3/2))</code> worst case with Knuth gaps) with zero recursion.</li>
          <li><strong>Log-Linear Comparison Sorts (<code>O(n log n)</code>):</strong> <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a>, <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a>, and <a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a> reach the <code>Ω(n log n)</code> comparison lower bound with distinct space and stability trade-offs.</li>
          <li><strong>Production Adaptive Hybrid:</strong> <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a> merges natural runs detected in real-world data, powering Python and Java object sorting.</li>
          <li><strong>Non-Comparison &amp; Distribution Sorts:</strong> <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a>, <a href="/algorithms/radix-sort/" class="inline-text-link">Radix Sort</a>, and <a href="/algorithms/bucket-sort/" class="inline-text-link">Bucket Sort</a> achieve linear runtime when integer range, digit width, or uniform distribution assumptions hold.</li>
        </ul>
        <div class="contextual-links-bar">
          <a href="/algorithms/" class="contextual-link-pill">Interactive Directory (All 12) →</a>
          <a href="/compare/all-sorting-algorithms/" class="contextual-link-pill">Full Complexity Matrix →</a>
          <a href="/experiment-lab/" class="contextual-link-pill">Run Scale Experiments →</a>
        </div>
      </section>
    `
  },
  {
    route: '/learn/searching-algorithms/',
    file: 'learn/searching-algorithms/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Searching Algorithms — Linear vs Binary & Pre-Sorting | SortingLab',
    description: 'Compare searching algorithms: Linear Search O(n) vs Binary Search O(log n), preconditions, break-even analysis for sorting before searching, and key trade-offs.',
    h1: 'Searching Algorithms',
    subtitle: 'Understanding how data organization governs lookup speed—and when sorting an array first pays off across repeated searches.',
    faqs: [
      {
        q: 'When is it worth sorting an array before searching it?',
        a: 'Sorting takes O(n log n) time once. If you perform k searches, sorting + k Binary Searches costs O(n log n + k log n), which beats k Linear Searches O(k * n) whenever k exceeds roughly log₂ n.'
      },
      {
        q: 'What is the precondition for Binary Search?',
        a: 'The collection must already be sorted in monotonic order and support O(1) random access (such as a contiguous array).'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Comparing Search Strategies</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Algorithm</th><th>Precondition</th><th>Best Time</th><th>Worst Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr><td><a href="/learn/linear-search/" class="inline-text-link"><strong>Linear Search</strong></a></td><td>None (works on unsorted arrays &amp; lists)</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td><code>O(1)</code></td></tr>
              <tr><td><a href="/learn/binary-search/" class="inline-text-link"><strong>Binary Search</strong></a></td><td>Sorted random-access array</td><td><code>O(1)</code></td><td><code>O(log n)</code></td><td><code>O(1)</code> iterative</td></tr>
            </tbody>
          </table>
        </div>
        <p class="editorial-prose">
          <strong>Break-Even Intuition:</strong> On an unsorted array of 1,000,000 elements, 1 lookup via <a href="/learn/linear-search/" class="inline-text-link">Linear Search</a> takes at most 1,000,000 checks, whereas sorting first (~20,000,000 operations) only pays off once you run more than ~20 lookups. That direct connection is why sorting is a foundational preprocessing step across databases and search indices.
        </p>
      </section>
    `
  },
  {
    route: '/learn/divide-and-conquer/',
    file: 'learn/divide-and-conquer/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Divide and Conquer Paradigm — Merge Sort & Quick Sort | SortingLab',
    description: 'Understand the Divide, Conquer, and Combine paradigm through Merge Sort, Quick Sort, and Binary Search, including Master Theorem recurrence intuition.',
    h1: 'Divide and Conquer',
    subtitle: 'Divide and conquer breaks a problem into smaller independent subproblems, solves them recursively, and combines their solutions—turning quadratic O(n²) work into O(n log n).',
    faqs: [
      {
        q: 'How do Merge Sort and Quick Sort use Divide and Conquer differently?',
        a: 'Merge Sort does trivial splitting at the midpoint (divide) and heavy work during merging (combine). Quick Sort does heavy work before splitting (partitioning around a pivot) and needs zero combine step.'
      },
      {
        q: 'Is Binary Search a Divide and Conquer algorithm?',
        a: 'Yes—sometimes called decrease-and-conquer—because it compares the midpoint and recurses into only ONE half, solving T(n) = T(n/2) + O(1) = O(log n).'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> The Three Phases: Divide, Conquer, Combine</h2>
        <ol class="editorial-list">
          <li><strong>Divide:</strong> Split the input problem of size <code>n</code> into smaller subproblems of size ~<code>n / 2</code>.</li>
          <li><strong>Conquer:</strong> Solve each subproblem recursively until hitting a base case (size 0 or 1).</li>
          <li><strong>Combine:</strong> Merge subproblem answers into the final solution (if not already combined in-place).</li>
        </ol>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Recurrence Comparison: Merge Sort vs. Quick Sort</h2>
        <p class="editorial-prose">
          <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> satisfies <code>T(n) = 2T(n/2) + Θ(n)</code> cleanly on every input because its split at <code>mid</code> is always exact, yielding guaranteed <code>Θ(n log n)</code> time across <code>log₂ n</code> levels.
        </p>
        <p class="editorial-prose">
          <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> puts all work into <code>partition()</code> before recursing. When pivots split roughly evenly, <code>T(n) = 2T(n/2) + Θ(n)</code> gives <code>O(n log n)</code>; if a fixed pivot repeatedly lands at an extreme, <code>T(n) = T(n - 1) + Θ(n)</code> degrades to <code>O(n²)</code>—which is why median-of-three or randomized pivots matter. Compare both live in <a href="/compare/merge-sort-vs-quick-sort/" class="inline-text-link">Merge Sort vs Quick Sort</a>.
        </p>
      </section>
    `
  },
  {
    route: '/learn/stable-and-unstable-sorting/',
    file: 'learn/stable-and-unstable-sorting/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Stable and Unstable Sorting Explained — Tie-Breaking | SortingLab',
    description: 'Understand sorting stability with multi-key record examples, why <= vs < matters in Merge Sort, and which of the 12 sorting algorithms are stable or unstable.',
    h1: 'Stable and Unstable Sorting',
    subtitle: 'A stable sorting algorithm guarantees that elements with equal sort keys remain in their original relative input order—essential for multi-column data and Radix Sort.',
    faqs: [
      {
        q: 'Does stability matter when sorting a simple array of plain integers?',
        a: 'No, because two 5s in an int[] array are indistinguishable. Stability matters when sorting objects, database rows, or tuples where equal keys carry distinct secondary fields (like Name or Timestamp).'
      },
      {
        q: 'Can any unstable sorting algorithm be made stable?',
        a: 'Yes, by tagging each element with its original input index (key, originalIndex) as a tie-breaker—though that requires O(n) extra index storage.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Concrete Multi-Key Example</h2>
        <p class="editorial-prose">
          Suppose you have student records already sorted alphabetically by Name: <code>[(Asha, 90), (Bala, 85), (Dev, 90)]</code>. Now you sort them by Score ascending:
        </p>
        <ul class="editorial-list">
          <li><strong>Stable sort result:</strong> <code>[(Bala, 85), (Asha, 90), (Dev, 90)]</code> — Asha stays before Dev because both have score 90.</li>
          <li><strong>Unstable sort result:</strong> <code>[(Bala, 85), (Dev, 90), (Asha, 90)]</code> — still sorted by score, but the alphabetical tie-breaker is lost!</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Stability Across SortingLab’s 12 Algorithms</h2>
        <p class="editorial-prose">
          <strong>Stable (8 algorithms):</strong> <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble</a>, <a href="/algorithms/cocktail-sort/" class="inline-text-link">Cocktail</a>, <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion</a>, <a href="/algorithms/merge-sort/" class="inline-text-link">Merge</a>, <a href="/algorithms/tim-sort/" class="inline-text-link">Tim</a>, <a href="/algorithms/counting-sort/" class="inline-text-link">Counting</a>, <a href="/algorithms/radix-sort/" class="inline-text-link">Radix</a>, and <a href="/algorithms/bucket-sort/" class="inline-text-link">Bucket Sort</a> (with stable per-bucket sort).
        </p>
        <p class="editorial-prose">
          <strong>Unstable (4 algorithms):</strong> <a href="/algorithms/selection-sort/" class="inline-text-link">Selection</a>, <a href="/algorithms/quick-sort/" class="inline-text-link">Quick</a>, <a href="/algorithms/heap-sort/" class="inline-text-link">Heap</a>, and <a href="/algorithms/shell-sort/" class="inline-text-link">Shell Sort</a>—all because they perform long-distance swaps or shifts that jump equal keys past one another.
        </p>
      </section>
    `
  },
  {
    route: '/learn/in-place-algorithms/',
    file: 'learn/in-place-algorithms/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'In-Place Algorithms Explained — O(1) & O(log n) Space | SortingLab',
    description: 'Learn what in-place means in algorithm analysis, why Quick Sort is in-place despite O(log n) recursion stack, and when O(n) out-of-place Merge Sort is worth it.',
    h1: 'In-Place Algorithms',
    subtitle: 'An in-place algorithm transforms its input directly using only constant O(1) extra memory (or O(log n) stack frames for balanced recursion), avoiding O(n) buffer copies.',
    faqs: [
      {
        q: 'Why is Quick Sort considered in-place even though it uses O(log n) stack memory?',
        a: 'Because it partitions elements directly inside the original array without allocating a proportional O(n) copy; in algorithmic analysis, O(log n) stack space is widely accepted under the in-place umbrella (whereas strictly O(1) algorithms like Heap Sort use zero stack growth).'
      },
      {
        q: 'Which algorithm gives guaranteed O(n log n) time AND strict O(1) space?',
        a: 'Iterative Heap Sort is the classic comparison sort guaranteeing O(n log n) worst-case time using strictly O(1) auxiliary memory.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Strict O(1) vs. Logarithmic Stack In-Place</h2>
        <p class="editorial-prose">
          In memory-constrained environments such as microcontrollers or large in-memory datasets, duplicating an array of 100 million elements to sort it may double peak RAM usage. <strong>In-place</strong> algorithms rearrange elements inside the existing array buffer:
        </p>
        <ul class="editorial-list">
          <li><strong>Strictly <code>O(1)</code> In-Place:</strong> <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble</a>, <a href="/algorithms/selection-sort/" class="inline-text-link">Selection</a>, <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion</a>, <a href="/algorithms/cocktail-sort/" class="inline-text-link">Cocktail</a>, <a href="/algorithms/shell-sort/" class="inline-text-link">Shell</a>, and iterative <a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a>.</li>
          <li><strong><code>O(log n)</code> Stack In-Place:</strong> <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> mutates the array in place while using <code>O(log n)</code> call-stack frames on balanced splits.</li>
          <li><strong>Out-of-Place (<code>O(n)</code> / <code>O(n + k)</code>):</strong> <a href="/algorithms/merge-sort/" class="inline-text-link">Merge</a>, <a href="/algorithms/tim-sort/" class="inline-text-link">Tim</a>, <a href="/algorithms/counting-sort/" class="inline-text-link">Counting</a>, <a href="/algorithms/radix-sort/" class="inline-text-link">Radix</a>, and <a href="/algorithms/bucket-sort/" class="inline-text-link">Bucket Sort</a> allocate auxiliary arrays to guarantee stability or linear-time distribution.</li>
        </ul>
      </section>
    `
  }
];
