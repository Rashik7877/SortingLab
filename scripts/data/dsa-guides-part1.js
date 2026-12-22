/**
 * SortingLab — Structured DSA Learning Library (Part 1)
 * Topics: What is an algorithm, Time complexity, Space complexity, Big-O notation,
 * Arrays, Linear Search, Binary Search.
 */

export const DSA_GUIDES_PART1 = [
  {
    route: '/learn/what-is-an-algorithm/',
    file: 'learn/what-is-an-algorithm/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'What Is an Algorithm? Properties & Examples | SortingLab',
    description: 'Understand what an algorithm is in computer science: inputs, finiteness, correctness, deterministic steps, worked examples, and how efficiency is measured.',
    h1: 'What Is an Algorithm?',
    subtitle: 'An algorithm is a finite, unambiguous, step-by-step procedure that transforms valid inputs into a desired output—independent of programming language or hardware.',
    faqs: [
      {
        q: 'What makes a set of instructions a true algorithm?',
        a: 'A valid algorithm must satisfy five classic properties (often summarized from Knuth): clearly defined input, clearly defined output, definiteness (unambiguous steps), finiteness (terminates after finite steps), and effectiveness (each step is basic enough to execute).'
      },
      {
        q: 'What is the difference between an algorithm and a computer program?',
        a: 'An algorithm is the abstract mathematical procedure; a program is a concrete implementation of that algorithm written in a specific programming language such as Java, C, C++, Python, or JavaScript.'
      },
      {
        q: 'Why can two correct algorithms for the same problem perform so differently?',
        a: 'Correctness only guarantees the right output. Efficiency depends on how the number of operations scales with input size n—for instance, Binary Search checks ~20 items out of a million, while Linear Search may check all 1,000,000.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Core Definition &amp; Five Essential Properties</h2>
        <p class="editorial-prose">
          In computer science, an <strong>algorithm</strong> is a finite sequence of well-defined instructions designed to solve a class of computational problems. To check a proposed solution, specify the valid inputs and acceptable outputs, then explain why each valid input leads to a result in finite time.
        </p>
        <ul class="editorial-list">
          <li><strong>Input:</strong> Zero or more well-typed values supplied before or during execution (for example, an integer array <code>[45, 12, 89]</code>).</li>
          <li><strong>Output:</strong> At least one result bearing a clear mathematical relationship to the input (such as the non-decreasing permutation <code>[12, 45, 89]</code>).</li>
          <li><strong>Definiteness:</strong> Every step is unambiguous—there is no guesswork about which comparison or branch executes next.</li>
          <li><strong>Finiteness:</strong> Every execution path terminates after a finite number of steps (no infinite loops).</li>
          <li><strong>Effectiveness:</strong> Each operation is elementary enough to be carried out mechanically in finite time.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Worked Example: Finding the Maximum Element</h2>
        <p class="editorial-prose">
          Suppose you want to find the largest number in <code>[14, 62, 9, 41, 75, 28]</code>. A valid algorithm initializes <code>maxVal = arr[0]</code> (14), scans each remaining element from index 1 to 5, and updates <code>maxVal</code> whenever <code>arr[i] &gt; maxVal</code>.
        </p>
        <p class="editorial-prose">
          Tracing the scan: <code>62 &gt; 14</code> updates <code>maxVal = 62</code>; <code>9</code> and <code>41</code> do not beat 62; <code>75 &gt; 62</code> updates <code>maxVal = 75</code>; <code>28</code> does not beat 75. After exactly <code>n - 1 = 5</code> comparisons, the loop halts and returns <code>75</code>.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Next Lessons in This Track</h2>
        <div class="contextual-links-bar">
          <a href="/learn/time-complexity-explained/" class="contextual-link-pill">Time Complexity Explained →</a>
          <a href="/learn/space-complexity-explained/" class="contextual-link-pill">Space Complexity Explained →</a>
          <a href="/learn/big-o-notation/" class="contextual-link-pill">Big-O Notation →</a>
          <a href="/learn/sorting-algorithms/" class="contextual-link-pill">Sorting Algorithms Overview →</a>
        </div>
      </section>
    `
  },
  {
    route: '/learn/time-complexity-explained/',
    file: 'learn/time-complexity-explained/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Time Complexity Explained — Operations & Scaling | SortingLab',
    description: 'Learn how time complexity counts elementary operations as input size n grows, why wall-clock seconds mislead, and how best, average, and worst cases differ.',
    h1: 'Time Complexity Explained',
    subtitle: 'Time complexity measures how the number of elementary computational steps grows as input size n increases—giving a hardware-independent lens on algorithm scalability.',
    faqs: [
      {
        q: 'Why do computer scientists analyze time complexity instead of just measuring seconds?',
        a: 'Wall-clock seconds depend on CPU clock speed, compiler flags, programming language, cache temperature, and background processes. Counting elementary operations as a function of n isolates the mathematical growth rate of the algorithm itself.'
      },
      {
        q: 'What is the difference between best-case, average-case, and worst-case time complexity?',
        a: 'Best case is the minimum operations for an optimal input of size n (e.g. sorted array in Insertion Sort). Average case is expected operations over a distribution of inputs. Worst case is the strict upper bound across any valid input of size n.'
      },
      {
        q: 'Can an O(n²) algorithm ever beat an O(n log n) algorithm in real milliseconds?',
        a: 'Yes, for very small n (such as n <= 20) or nearly sorted inputs. Insertion Sort has tiny constant overhead and sequential memory access, beating Quick Sort or Merge Sort on small subarrays—which is why Tim Sort uses Insertion Sort for short runs.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Counting Operations Instead of Seconds</h2>
        <p class="editorial-prose">
          If you time <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble Sort</a> in C++ on a desktop workstation and compare it to Python on an older laptop, raw milliseconds tell you more about the language runtime and CPU than the algorithm. <strong>Time complexity</strong> counts basic operations—comparisons, array reads/writes, and arithmetic steps—as a function <code>T(n)</code> of input length <code>n</code>.
        </p>
        <p class="editorial-prose">
          Test this distinction directly in the <a href="/experiment-lab/" class="inline-text-link">Sorting Algorithm Experiment Lab</a>, which separates exact operation counts from browser millisecond measurements.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Worked Scaling Comparison (n = 10 vs. n = 5,000)</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead>
              <tr><th>Growth Class</th><th>Example Algorithm</th><th>Ops at n = 10</th><th>Ops at n = 1,000</th><th>Ops at n = 5,000</th></tr>
            </thead>
            <tbody>
              <tr><td><code>O(log n)</code></td><td><a href="/learn/binary-search/" class="inline-text-link">Binary Search</a></td><td>~4</td><td>~10</td><td>~13</td></tr>
              <tr><td><code>O(n)</code></td><td><a href="/learn/linear-search/" class="inline-text-link">Linear Search</a> / <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a></td><td>10</td><td>1,000</td><td>5,000</td></tr>
              <tr><td><code>O(n log n)</code></td><td><a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> / <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a></td><td>~33</td><td>~10,000</td><td>~61,400</td></tr>
              <tr><td><code>O(n²)</code></td><td><a href="/algorithms/selection-sort/" class="inline-text-link">Selection Sort</a></td><td>45</td><td>499,500</td><td>12,497,500</td></tr>
            </tbody>
          </table>
        </div>
        <p class="editorial-prose">
          When <code>n</code> grows 5× from 1,000 to 5,000, an <code>O(n²)</code> algorithm jumps by roughly <code>5² = 25×</code> (from ~500k comparisons to ~12.5M), whereas an <code>O(n log n)</code> algorithm grows by only ~6×.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Related Lessons</h2>
        <div class="contextual-links-bar">
          <a href="/learn/big-o-notation/" class="contextual-link-pill">Big-O Notation →</a>
          <a href="/learn/space-complexity-explained/" class="contextual-link-pill">Space Complexity Explained →</a>
          <a href="/experiment-lab/" class="contextual-link-pill">Measure Scaling in Experiment Lab →</a>
        </div>
      </section>
    `
  },
  {
    route: '/learn/space-complexity-explained/',
    file: 'learn/space-complexity-explained/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Space Complexity Explained — Auxiliary Memory & Stack | SortingLab',
    description: 'Understand total space vs auxiliary space complexity, recursion call stack depth in Quick Sort and Merge Sort, and O(1) in-place sorting trade-offs.',
    h1: 'Space Complexity Explained',
    subtitle: 'Space complexity quantifies how much working memory an algorithm consumes as input size grows—distinguishing input storage from auxiliary buffers and call-stack frames.',
    faqs: [
      {
        q: 'What is the difference between total space and auxiliary space?',
        a: 'Total space includes the memory occupied by the input itself plus any extra memory created by the algorithm. Auxiliary space measures only the temporary extra memory (buffers, count arrays, recursion stack frames) beyond the input.'
      },
      {
        q: 'Does recursion count toward space complexity?',
        a: 'Yes. Every active nested function call pushes a stack frame holding local variables and return addresses. Balanced Quick Sort uses O(log n) stack space, while unbalanced recursion can reach O(n) stack space.'
      },
      {
        q: 'Why does Counting Sort sometimes use huge memory even when n is small?',
        a: 'Counting Sort allocates a frequency array of size k = max - min + 1. For five numbers spanning [0, 100000000], a dense implementation needs 100000001 slots. The visualizer switches to a sparse table for large ranges.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Auxiliary Space vs. Input Space</h2>
        <p class="editorial-prose">
          When comparing two sorting routines operating on the same <code>n</code>-element array, both receive an input of size <code>O(n)</code>. What separates them is <strong>auxiliary space</strong>: the extra RAM allocated during execution.
        </p>
        <ul class="editorial-list">
          <li><strong><code>O(1)</code> Constant Auxiliary Space:</strong> <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a>, <a href="/algorithms/selection-sort/" class="inline-text-link">Selection Sort</a>, <a href="/algorithms/shell-sort/" class="inline-text-link">Shell Sort</a>, and iterative <a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a> use only a handful of scalar variables regardless of whether <code>n</code> is 10 or 10 million.</li>
          <li><strong><code>O(log n)</code> Call Stack Space:</strong> <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> mutates the array in-place, but recursive calls consume stack frames proportional to recursion tree depth.</li>
          <li><strong><code>O(n)</code> Buffer Space:</strong> <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> and <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a> allocate temporary merge arrays to combine runs without overwriting unread elements.</li>
          <li><strong><code>O(n + k)</code> Key-Range Space:</strong> <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a> and <a href="/algorithms/bucket-sort/" class="inline-text-link">Bucket Sort</a> allocate bins proportional to key range or bucket count <code>k</code>.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> The Time–Memory Trade-Off</h2>
        <p class="editorial-prose">
          Memory and speed frequently trade against one another. Merge Sort spends <code>O(n)</code> extra memory to guarantee both <code>O(n log n)</code> worst-case speed and stability. Heap Sort eliminates that <code>O(n)</code> buffer to stay at <code>O(1)</code> space, but sacrifices stability and sequential cache locality. Explore these memory models further in our <a href="/learn/in-place-algorithms/" class="inline-text-link">In-Place Algorithms lesson</a>.
        </p>
      </section>
    `
  },
  {
    route: '/learn/big-o-notation/',
    file: 'learn/big-o-notation/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Big-O Notation Explained — Bounds, Omega & Theta | SortingLab',
    description: 'Master Big-O, Big-Omega (Ω), and Big-Theta (Θ) asymptotic notation with algebraic rules, dropping constants, and concrete sorting examples.',
    h1: 'Big-O Notation',
    subtitle: 'Asymptotic notation strips away machine-specific constant factors and low-order terms to classify how resource usage behaves as n grows large.',
    faqs: [
      {
        q: 'What is the difference between O, Ω, and Θ?',
        a: 'Big-O (O) gives an asymptotic upper bound (at most), Big-Omega (Ω) gives an asymptotic lower bound (at least), and Big-Theta (Θ) gives a tight bound from both above and below.'
      },
      {
        q: 'Why do we drop constant coefficients like 1/2 or 2 in Big-O?',
        a: 'Because Big-O captures growth rate shape as n -> infinity. Whether an algorithm does n²/2 or 3n² operations, doubling n always quadruples its work—while hardware speed only shifts the constant factor.'
      },
      {
        q: 'Why is the comparison sorting lower bound written as Ω(n log n) instead of O(n log n)?',
        a: 'Because Ω(n log n) means any valid comparison sort must perform AT LEAST c · n log n comparisons in the worst case—it is a mathematical floor proved via binary decision trees.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Formal Meaning of O, Ω, and Θ</h2>
        <p class="editorial-prose">
          Suppose an algorithm performs <code>T(n) = 3n² + 5n + 2</code> elementary operations on an array of size <code>n</code>. As <code>n</code> grows into the thousands, the <code>n²</code> term completely dominates <code>5n + 2</code>:
        </p>
        <ul class="editorial-list">
          <li><strong>Big-O <code>O(g(n))</code> (Upper Bound):</strong> <code>T(n)</code> grows no faster than a constant multiple of <code>g(n)</code> for sufficiently large <code>n</code>. For example, Quick Sort is <code>O(n²)</code> in its worst case, and Merge Sort is <code>O(n log n)</code>.</li>
          <li><strong>Big-Omega <code>Ω(g(n))</code> (Lower Bound):</strong> <code>T(n)</code> grows at least as fast as a constant multiple of <code>g(n)</code>. Any comparison sort requires <code>Ω(n log n)</code> comparisons in the worst case.</li>
          <li><strong>Big-Theta <code>Θ(g(n))</code> (Tight Bound):</strong> <code>T(n)</code> is bounded both above and below by <code>g(n)</code>. Selection Sort always performs <code>n(n - 1)/2 = Θ(n²)</code> comparisons.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Common Big-O Classes Ranked Fastest to Slowest</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Notation</th><th>Name</th><th>Typical Origin</th></tr></thead>
            <tbody>
              <tr><td><code>O(1)</code></td><td>Constant</td><td>Array index lookup <code>arr[i]</code>, swapping two elements</td></tr>
              <tr><td><code>O(log n)</code></td><td>Logarithmic</td><td><a href="/learn/binary-search/" class="inline-text-link">Binary Search</a> halving search space each step</td></tr>
              <tr><td><code>O(n)</code></td><td>Linear</td><td><a href="/learn/linear-search/" class="inline-text-link">Linear Search</a>, sorted-case <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a></td></tr>
              <tr><td><code>O(n log n)</code></td><td>Linearithmic</td><td><a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a>, <a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a>, balanced <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a></td></tr>
              <tr><td><code>O(n²)</code></td><td>Quadratic</td><td>Nested pairwise loops in <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble</a> / <a href="/algorithms/selection-sort/" class="inline-text-link">Selection</a></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `
  },
  {
    route: '/learn/arrays/',
    file: 'learn/arrays/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Arrays in Data Structures — Memory Layout & Ops | SortingLab',
    description: 'Understand contiguous array memory layout, O(1) random access address calculation, O(n) insertions/deletions, CPU cache locality, and why sorting algorithms rely on arrays.',
    h1: 'Arrays in Data Structures',
    subtitle: 'An array stores elements of uniform size in contiguous memory addresses, enabling O(1) index arithmetic and high CPU cache locality.',
    faqs: [
      {
        q: 'Why is accessing arr[i] an O(1) operation in an array?',
        a: 'Because elements sit contiguously in RAM, the CPU computes the address directly as base_address + i * element_size in a single arithmetic step without traversing prior elements.'
      },
      {
        q: 'Why is inserting or deleting in the middle of an array O(n)?',
        a: 'To maintain contiguous indexing without gaps, all elements to the right of the insertion or deletion index must be shifted by one slot—which takes up to n shifts.'
      },
      {
        q: 'How does contiguous array layout affect sorting performance?',
        a: 'Sequential scans (like Quick Sort partitioning or Insertion Sort shifting) load consecutive elements in the same CPU cache line, making them much faster than pointer-jumping structures.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Contiguous Memory &amp; Address Arithmetic</h2>
        <p class="editorial-prose">
          An <strong>array</strong> is a fixed-size or dynamically resized linear collection where elements reside side-by-side in consecutive memory slots. If a 32-bit integer array starts at memory address <code>1000</code> (4 bytes per integer), then:
        </p>
        <ul class="editorial-list">
          <li><code>arr[0]</code> sits at address <code>1000 + 0 × 4 = 1000</code>.</li>
          <li><code>arr[3]</code> sits at address <code>1000 + 3 × 4 = 1012</code>.</li>
          <li><code>arr[i]</code> sits at address <code>base + i × sizeof(element)</code>—computed in strict <code>O(1)</code> time regardless of array length.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Operation Complexities &amp; Cache Locality</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead><tr><th>Operation</th><th>Time Complexity</th><th>Reason</th></tr></thead>
            <tbody>
              <tr><td>Read / Write <code>arr[i]</code></td><td><code>O(1)</code></td><td>Direct offset arithmetic</td></tr>
              <tr><td>Append at end (dynamic array)</td><td><code>O(1)</code> amortized</td><td>Resizes by doubling capacity when full</td></tr>
              <tr><td>Insert / Delete at index <code>0</code></td><td><code>O(n)</code></td><td>Must shift all subsequent elements</td></tr>
              <tr><td>Unsorted Search</td><td><code>O(n)</code></td><td>Must inspect elements via <a href="/learn/linear-search/" class="inline-text-link">Linear Search</a></td></tr>
              <tr><td>Sorted Search</td><td><code>O(log n)</code></td><td>Random access enables <a href="/learn/binary-search/" class="inline-text-link">Binary Search</a></td></tr>
            </tbody>
          </table>
        </div>
        <p class="editorial-prose">
          Contiguous layout also gives arrays superior <strong>spatial cache locality</strong>. Modern CPUs fetch memory in 64-byte cache lines, so reading <code>arr[i]</code> preloads neighboring elements automatically—a huge real-world advantage for <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> and <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a>.
        </p>
      </section>
    `
  },
  {
    route: '/learn/linear-search/',
    file: 'learn/linear-search/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Linear Search Algorithm — Logic, Trace & Complexity | SortingLab',
    description: 'Learn Linear Search step-by-step: sequential checking on unsorted arrays, O(1) best vs O(n) worst case, a worked trace, a Java implementation and a ticket queue exercise.',
    h1: 'Linear Search',
    subtitle: 'Linear Search sequentially inspects elements from index 0 to n - 1 until the target key is found or the collection ends—requiring zero sorting preconditions.',
    faqs: [
      {
        q: 'When should you use Linear Search instead of Binary Search?',
        a: 'Use Linear Search when the array is unsorted and you only need a single lookup, when the collection is very small (e.g. n < 16), or when using a linked list that lacks O(1) random index access.'
      },
      {
        q: 'What are the best-case and worst-case time complexities of Linear Search?',
        a: 'Best case is O(1) when the target sits at index 0. A last-position hit or a miss costs n visits. If every position is equally likely and the key occurs once, the mean is (n + 1) / 2 visits.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> How Linear Search Works &amp; Worked Trace</h2>
        <p class="editorial-prose">
          Unlike <a href="/learn/binary-search/" class="inline-text-link">Binary Search</a>, Linear Search makes no assumptions about ordering. It starts at index <code>0</code> and checks each element one by one against <code>target</code>.
        </p>
        <p class="editorial-prose">
          <strong>Worked Example:</strong> Search for <code>23</code> in <code>[45, 12, 89, 23, 67]</code>:
          check index <code>0</code> (45 != 23) -> index <code>1</code> (12 != 23) -> index <code>2</code> (89 != 23) -> index <code>3</code> (23 == 23, return <code>3</code>). If searching for <code>99</code>, all 5 elements are checked before returning <code>-1</code>.
        </p>
        <div class="editorial-code-box">
          <div class="editorial-code-header"><span>Linear Search — Java Reference</span><span class="editorial-code-badge">O(n) Time · O(1) Space</span></div>
          <pre class="editorial-code-pre"><code>public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i &lt; arr.length; i++) {
        if (arr[i] == target) {
            return i; // Found at index i
        }
    }
    return -1; // Target absent
}</code></pre>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Complexity &amp; When Sorting Pays Off</h2>
        <p class="editorial-prose">
          Linear Search takes <code>O(1)</code> best case, <code>O(n)</code> average/worst case, and <code>O(1)</code> space. If you perform only one lookup on an unsorted array of length <code>n</code>, sorting first (<code>O(n log n)</code>) costs more than scanning once (<code>O(n)</code>). If you perform many lookups, sorting once with <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> or <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> unlocks repeated <code>O(log n)</code> <a href="/learn/binary-search/" class="inline-text-link">Binary Search</a> queries.
        </p>
      </section>
    `
  },
  {
    route: '/learn/binary-search/',
    file: 'learn/binary-search/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Binary Search Algorithm — Sorted Halving & Overflow Fix | SortingLab',
    description: 'Master Binary Search on sorted arrays: O(log n) midpoint halving, worked numerical trace, overflow-safe mid calculation, and boundary pitfalls.',
    h1: 'Binary Search',
    subtitle: 'Binary Search locates a target in a sorted array in O(log n) time by repeatedly comparing the midpoint and discarding half of the remaining search range.',
    faqs: [
      {
        q: 'Why must the input array be sorted before running Binary Search?',
        a: 'Binary Search assumes that if target > arr[mid], every element in arr[low..mid] is strictly smaller than target and can be safely discarded. Unsorted arrays violate this invariant.'
      },
      {
        q: 'Why should you write mid = low + (high - low) / 2 instead of (low + high) / 2?',
        a: 'In languages with fixed-width 32-bit signed integers (like Java, C, and C++), low + high can overflow past 2,147,483,647 and become negative when searching massive arrays.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Why Sorting Unlocks O(log n) Search</h2>
        <p class="editorial-prose">
          Sorted order is one of the highest-leverage invariants in computer science. By keeping an <a href="/learn/arrays/" class="inline-text-link">array</a> sorted using <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> or <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a>, each comparison eliminates half the search space—finding a key among 1,000,000 items in at most 20 steps instead of 1,000,000.
        </p>
        <p class="editorial-prose">
          <strong>Worked Trace:</strong> Search for <code>42</code> in <code>[5, 12, 23, 42, 67, 89, 95]</code> (<code>low=0, high=6</code>):
          <br>1. <code>mid = 3</code> -> <code>arr[3] = 42 == 42</code> -> found at index <code>3</code> in 1 check!
          <br>Search for <code>67</code>: 1. <code>mid=3</code> (42 &lt; 67 -> <code>low=4</code>); 2. <code>mid = 4 + (6-4)/2 = 5</code> (89 &gt; 67 -> <code>high=4</code>); 3. <code>mid=4</code> (67 == 67 -> return <code>4</code>).
        </p>
        <div class="editorial-code-box">
          <div class="editorial-code-header"><span>Binary Search — Overflow-Safe Java Reference</span><span class="editorial-code-badge">O(log n) Time · O(1) Space</span></div>
          <pre class="editorial-code-pre"><code>public static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low &lt;= high) {
        int mid = low + (high - low) / 2; // Prevents int overflow
        if (arr[mid] == target) return mid;
        if (arr[mid] &lt; target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}</code></pre>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Common Pitfalls</h2>
        <ul class="editorial-list">
          <li>Writing <code>while (low &lt; high)</code> when returning exact index without checking <code>arr[low]</code> at exit—use <code>low &lt;= high</code> for standard exact search.</li>
          <li>Setting <code>low = mid</code> or <code>high = mid</code> with <code>low &lt;= high</code>, causing an infinite loop when <code>low == high</code>.</li>
          <li>Running Binary Search on an unsorted array without sorting first.</li>
        </ul>
      </section>
    `
  }
];
