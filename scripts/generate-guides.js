import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COMPLEXITY_DATA, ALGORITHM_ORDER } from '../assets/js/complexity.js';
import { CODE_IMPLEMENTATIONS } from '../assets/js/code-implementations.js';
import { highlightCode } from '../assets/js/syntax-highlighter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderAll12Table() {
  const rows = ALGORITHM_ORDER.map(slug => {
    const id = slug.replace('-sort', '');
    const d = COMPLEXITY_DATA[id];
    return `
      <tr>
        <td><a href="/algorithms/${slug}/" class="inline-text-link"><strong>${escapeHTML(d.name)}</strong></a></td>
        <td>${escapeHTML(d.category)}</td>
        <td><code>${escapeHTML(d.timeBest)}</code></td>
        <td><code>${escapeHTML(d.timeAverage)}</code></td>
        <td><code>${escapeHTML(d.timeWorst)}</code></td>
        <td><code>${escapeHTML(d.spaceComplexity)}</code></td>
        <td>${d.stable ? 'Stable' : 'Unstable'}</td>
        <td>${d.inPlace ? 'In-Place' : 'Out-of-Place'}</td>
        <td>${d.adaptive ? 'Adaptive' : 'Non-Adaptive'}</td>
      </tr>`;
  }).join('\n');

  return `
    <div class="seo-table-wrap">
      <table class="seo-table">
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Family</th>
            <th>Best</th>
            <th>Average</th>
            <th>Worst</th>
            <th>Space</th>
            <th>Stability</th>
            <th>Memory</th>
            <th>Adaptivity</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>`;
}

function renderJavaSnippet(algoId, heading, summary) {
  const d = COMPLEXITY_DATA[algoId];
  const code = CODE_IMPLEMENTATIONS[algoId]?.java || '';
  return `
    <div style="margin-bottom: 24px;">
      <h3 class="learn-subsection-title">${escapeHTML(heading)}</h3>
      <p class="editorial-prose">${summary} <a href="/algorithms/${d.slug}/" class="inline-text-link">Open ${escapeHTML(d.name)} Visualizer →</a></p>
      <div class="editorial-code-box">
        <div class="editorial-code-header">
          <span>${escapeHTML(d.name)} — Java 17+ Implementation</span>
          <span class="editorial-code-badge">${escapeHTML(d.timeAverage)} · ${escapeHTML(d.spaceComplexity)}</span>
        </div>
        <pre class="editorial-code-pre"><code class="language-java">${highlightCode(code, 'java')}</code></pre>
      </div>
    </div>`;
}

const GUIDES = [
  {
    route: '/compare/bubble-sort-vs-selection-sort/',
    file: 'compare/bubble-sort-vs-selection-sort/index.html',
    sectionName: 'Compare',
    sectionUrl: 'https://www.sortinglab.in/compare/',
    activeNav: 'compare',
    title: 'Bubble Sort vs Selection Sort — Complexity & Swaps | SortingLab',
    description: 'Compare Bubble Sort vs Selection Sort across best-case O(n) adaptivity, O(n) maximum swaps, stability, memory writes, and interactive visualizers.',
    h1: 'Bubble Sort vs Selection Sort',
    subtitle: 'Both are elementary O(n²) comparison sorts using O(1) extra memory, yet they optimize opposite costs: Bubble Sort adapts to sorted data and stays stable, while Selection Sort strictly bounds writes to at most n - 1 swaps.',
    faqs: [
      {
        q: 'Which is better on an already sorted array: Bubble Sort or Selection Sort?',
        a: 'Bubble Sort with an early-exit swapped flag is better on an already sorted array because it finishes in a single O(n) pass with 0 swaps, whereas Selection Sort still performs n(n - 1) / 2 comparisons.'
      },
      {
        q: 'Why does Selection Sort perform fewer swaps than Bubble Sort?',
        a: 'Selection Sort scans the entire unsorted suffix to find the minimum index before executing at most one swap per outer pass (at most n - 1 swaps total). Bubble Sort swaps adjacent pairs whenever they are inverted, up to n(n - 1) / 2 swaps.'
      },
      {
        q: 'Which algorithm is stable: Bubble Sort or Selection Sort?',
        a: 'Bubble Sort is stable because it swaps adjacent elements only when arr[j] > arr[j + 1]. Standard array Selection Sort is unstable because long-distance swaps can move an equal key past its duplicate.'
      },
      {
        q: 'When would a developer choose Selection Sort over Bubble Sort?',
        a: 'Selection Sort is chosen when memory writes are far more expensive than reads—such as flash or EEPROM storage—or when deterministic O(n) write count matters.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Side-by-Side Comparison Table</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead>
              <tr><th>Property</th><th>Bubble Sort</th><th>Selection Sort</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Best-Case Time</strong></td><td><code>O(n)</code> (with early-exit flag)</td><td><code>O(n²)</code></td></tr>
              <tr><td><strong>Average-Case Time</strong></td><td><code>O(n²)</code></td><td><code>O(n²)</code></td></tr>
              <tr><td><strong>Worst-Case Time</strong></td><td><code>O(n²)</code></td><td><code>O(n²)</code></td></tr>
              <tr><td><strong>Auxiliary Space</strong></td><td><code>O(1)</code> (In-Place)</td><td><code>O(1)</code> (In-Place)</td></tr>
              <tr><td><strong>Maximum Swaps</strong></td><td><code>n(n - 1) / 2</code></td><td><code>n - 1</code></td></tr>
              <tr><td><strong>Stability</strong></td><td>Stable</td><td>Unstable</td></tr>
              <tr><td><strong>Adaptivity</strong></td><td>Adaptive</td><td>Non-Adaptive</td></tr>
            </tbody>
          </table>
        </div>
        <div class="contextual-links-bar">
          <a href="/algorithms/bubble-sort/" class="contextual-link-pill">Visualize Bubble Sort →</a>
          <a href="/algorithms/selection-sort/" class="contextual-link-pill">Visualize Selection Sort →</a>
          <a href="/compare/" class="contextual-link-pill">Run Both in Compare Lab →</a>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Core Mechanical Differences</h2>
        <p class="editorial-prose">
          <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble Sort</a> inspects adjacent pairs and swaps them immediately whenever <code>arr[j] &gt; arr[j + 1]</code>. Each pass pushes the largest remaining value to the right boundary. Because a boolean flag can detect whether any swap occurred during a pass, Bubble Sort exits early in linear <code>O(n)</code> time when given already sorted data.
        </p>
        <p class="editorial-prose">
          <a href="/algorithms/selection-sort/" class="inline-text-link">Selection Sort</a> avoids repeated intermediate swaps. Instead, it scans the remaining unsorted subarray to track <code>minIdx</code>, performing a single swap at the end of the pass only if <code>minIdx != i</code>. The trade-off is that it cannot tell whether the suffix is already sorted without scanning every element, locking its best case to <code>O(n²)</code> comparisons.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Stability vs. Write Count Trade-Off</h2>
        <p class="editorial-prose">
          Because Bubble Sort only transposes neighboring values when one is strictly larger, two equal values never cross one another—making it naturally <strong>stable</strong>. Selection Sort swaps across arbitrary distances: in <code>[4a, 4b, 1]</code>, swapping <code>4a</code> with <code>1</code> produces <code>[1, 4b, 4a]</code>, reversing the order of the two <code>4</code>s.
        </p>
        <p class="editorial-prose">
          However, when sorting records in write-limited memory (such as EEPROM or non-volatile flash cells), Selection Sort's upper bound of <code>n - 1</code> swaps makes it strictly superior to Bubble Sort's quadratic swap count. For general-purpose small arrays where both stability and low write counts are desired, <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a> usually outperforms both.
        </p>
      </section>
    `
  },
  {
    route: '/compare/merge-sort-vs-quick-sort/',
    file: 'compare/merge-sort-vs-quick-sort/index.html',
    sectionName: 'Compare',
    sectionUrl: 'https://www.sortinglab.in/compare/',
    activeNav: 'compare',
    title: 'Merge Sort vs Quick Sort — Speed, Memory & Stability | SortingLab',
    description: 'Compare Merge Sort vs Quick Sort across worst-case O(n log n) guarantees, O(n) vs O(log n) space, cache locality, stability, and linked lists.',
    h1: 'Merge Sort vs Quick Sort',
    subtitle: 'Both are classic O(n log n) divide-and-conquer algorithms, yet they represent the fundamental trade-off between Merge Sort’s guaranteed stability and Quick Sort’s in-place cache speed.',
    faqs: [
      {
        q: 'Why is Quick Sort often faster than Merge Sort on in-memory arrays?',
        a: 'Quick Sort partitions elements in place with sequential memory scans that fit CPU caches well and avoids allocating O(n) temporary merge buffers on every merge level.'
      },
      {
        q: 'When should you choose Merge Sort over Quick Sort?',
        a: 'Choose Merge Sort when you need guaranteed O(n log n) worst-case runtime without pivot risk, when stability is required for multi-key object sorting, or when sorting linked lists and external disk files.'
      },
      {
        q: 'What is the worst-case time complexity of Quick Sort and how is it avoided?',
        a: 'Standard Quick Sort degrades to O(n²) if the chosen pivot repeatedly lands at an extreme (such as the last element on already sorted data). Randomized pivots, median-of-three selection, or Introsort’s Heap Sort fallback prevent this.'
      },
      {
        q: 'How do their space complexities compare?',
        a: 'Array-based Merge Sort requires O(n) auxiliary buffer memory, whereas in-place Quick Sort requires O(log n) recursion stack space on balanced partitions (or O(n) in an unbalanced worst case).'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Side-by-Side Comparison Table</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead>
              <tr><th>Property</th><th>Merge Sort</th><th>Quick Sort</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Best-Case Time</strong></td><td><code>O(n log n)</code></td><td><code>O(n log n)</code></td></tr>
              <tr><td><strong>Average-Case Time</strong></td><td><code>O(n log n)</code></td><td><code>O(n log n)</code></td></tr>
              <tr><td><strong>Worst-Case Time</strong></td><td><code>O(n log n)</code> (Guaranteed)</td><td><code>O(n²)</code> (Unbalanced pivot)</td></tr>
              <tr><td><strong>Auxiliary Space</strong></td><td><code>O(n)</code> buffer</td><td><code>O(log n)</code> stack (balanced)</td></tr>
              <tr><td><strong>In-Place</strong></td><td>No (standard arrays)</td><td>Yes</td></tr>
              <tr><td><strong>Stability</strong></td><td>Stable</td><td>Unstable</td></tr>
              <tr><td><strong>Best Data Structure</strong></td><td>Linked lists, external files, objects</td><td>Contiguous primitive arrays</td></tr>
            </tbody>
          </table>
        </div>
        <div class="contextual-links-bar">
          <a href="/algorithms/merge-sort/" class="contextual-link-pill">Visualize Merge Sort →</a>
          <a href="/algorithms/quick-sort/" class="contextual-link-pill">Visualize Quick Sort →</a>
          <a href="/compare/" class="contextual-link-pill">Benchmark Both in Compare Lab →</a>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Divide Before Work vs. Work Before Divide</h2>
        <p class="editorial-prose">
          <a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a> performs trivial division first—splitting the array in half at <code>mid</code>—and executes all real work during the <code>merge()</code> combine phase. Because the split point is always exact, the recursion tree depth never exceeds <code>⌈log₂ n⌉</code>.
        </p>
        <p class="editorial-prose">
          <a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a> does the heavy lifting before recursing: its <code>partition()</code> step reorders elements around a chosen pivot so smaller keys sit left and larger keys sit right. Once partitioned, the pivot rests in its final sorted index, and the subproblems are solved independently with no combine step.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Real-World Language Choices</h2>
        <p class="editorial-prose">
          This contrast explains why standard libraries use both strategies. Java’s <code>Arrays.sort()</code> uses Dual-Pivot Quicksort for primitive <code>int[]</code> and <code>double[]</code> arrays (where equal numbers have no distinguishable identity), while object sorting in Java and Python relies on <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a>, a Merge Sort hybrid that preserves stability. Meanwhile, C++ <code>std::sort</code> uses Introsort, falling back from Quick Sort to <a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a> if recursion depth grows too deep.
        </p>
      </section>
    `
  },
  {
    route: '/compare/insertion-sort-vs-bubble-sort/',
    file: 'compare/insertion-sort-vs-bubble-sort/index.html',
    sectionName: 'Compare',
    sectionUrl: 'https://www.sortinglab.in/compare/',
    activeNav: 'compare',
    title: 'Insertion Sort vs Bubble Sort — Why Shifting Wins | SortingLab',
    description: 'Compare Insertion Sort vs Bubble Sort across memory writes, adaptive O(n) behavior, online streaming support, and hybrid sorting usage.',
    h1: 'Insertion Sort vs Bubble Sort',
    subtitle: 'Both are stable, in-place O(n²) comparison sorts with O(n) best-case complexity, yet Insertion Sort consistently beats Bubble Sort in practice and powers real-world hybrid sorts.',
    faqs: [
      {
        q: 'Why is Insertion Sort faster than Bubble Sort even though both are O(n²)?',
        a: 'Insertion Sort shifts elements directly into place with 1 array write per step, whereas Bubble Sort performs a full 3-assignment swap for every out-of-order adjacent pair and stops scanning only after reaching the unsorted boundary.'
      },
      {
        q: 'Can Bubble Sort work as an online algorithm like Insertion Sort?',
        a: 'No. Insertion Sort can insert each newly arriving element into an already sorted prefix without restarting from the beginning, whereas Bubble Sort requires repeated full passes over the list.'
      },
      {
        q: 'Which algorithm is used inside Tim Sort and Introsort?',
        a: 'Insertion Sort (specifically Binary Insertion Sort in Tim Sort) is used for small subarrays and short runs because of its minimal constant overhead and cache locality.'
      },
      {
        q: 'Are both Insertion Sort and Bubble Sort stable?',
        a: 'Yes. Both preserve the relative order of equal elements when strict inequality (> rather than >=) is used in comparisons.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Side-by-Side Comparison Table</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead>
              <tr><th>Property</th><th>Insertion Sort</th><th>Bubble Sort</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Best-Case Time</strong></td><td><code>O(n)</code></td><td><code>O(n)</code> (with early-exit flag)</td></tr>
              <tr><td><strong>Average-Case Time</strong></td><td><code>O(n²)</code> (~<code>n²/4</code> shifts)</td><td><code>O(n²)</code> (~<code>n²/4</code> swaps)</td></tr>
              <tr><td><strong>Worst-Case Time</strong></td><td><code>O(n²)</code></td><td><code>O(n²)</code></td></tr>
              <tr><td><strong>Writes per Inversion</strong></td><td>1 shift write (+1 final key placement)</td><td>1 full swap (3 temporary writes)</td></tr>
              <tr><td><strong>Auxiliary Space</strong></td><td><code>O(1)</code></td><td><code>O(1)</code></td></tr>
              <tr><td><strong>Stability</strong></td><td>Stable</td><td>Stable</td></tr>
              <tr><td><strong>Online Streaming</strong></td><td>Yes</td><td>No</td></tr>
            </tbody>
          </table>
        </div>
        <div class="contextual-links-bar">
          <a href="/algorithms/insertion-sort/" class="contextual-link-pill">Visualize Insertion Sort →</a>
          <a href="/algorithms/bubble-sort/" class="contextual-link-pill">Visualize Bubble Sort →</a>
          <a href="/compare/" class="contextual-link-pill">Run Both in Compare Lab →</a>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Shifts vs. Swaps &amp; Stopping Early</h2>
        <p class="editorial-prose">
          On a nearly sorted array, <a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a> stops scanning the sorted prefix as soon as it encounters an element less than or equal to the current <code>key</code>. Every comparison outside inversions terminates immediately, giving an exact runtime of <code>O(n + d)</code> where <code>d</code> is the number of inversions.
        </p>
        <p class="editorial-prose">
          <a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble Sort</a> must still sweep the entire remaining unsorted slice on every pass where at least one swap occurs. Even if only a single element near the end is out of place, Bubble Sort moves it left by only one slot per pass—a bottleneck known as the "turtle problem" that <a href="/algorithms/cocktail-sort/" class="inline-text-link">Cocktail Sort</a> partially mitigates.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Practical Engineering Takeaways</h2>
        <p class="editorial-prose">
          In real systems, Insertion Sort is genuinely useful: it serves as the small-array base case inside <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a> and C++ Introsort, and it generalizes to sub-quadratic <a href="/algorithms/shell-sort/" class="inline-text-link">Shell Sort</a> when run with diminishing gap sequences. Bubble Sort remains primarily a teaching tool for understanding swaps and loop invariants.
        </p>
      </section>
    `
  },
  {
    route: '/compare/counting-sort-vs-radix-sort/',
    file: 'compare/counting-sort-vs-radix-sort/index.html',
    sectionName: 'Compare',
    sectionUrl: 'https://www.sortinglab.in/compare/',
    activeNav: 'compare',
    title: 'Counting Sort vs Radix Sort — Linear Non-Comparison | SortingLab',
    description: 'Compare Counting Sort vs Radix Sort across O(n + k) vs O(d·(n+b)) complexity, key range limits, memory overhead, and digit-by-digit passes.',
    h1: 'Counting Sort vs Radix Sort',
    subtitle: 'Both bypass the Ω(n log n) comparison sorting lower bound, with Radix Sort repeatedly applying Counting Sort digit-by-digit to handle much larger integer ranges.',
    faqs: [
      {
        q: 'How are Counting Sort and Radix Sort connected?',
        a: 'Least Significant Digit (LSD) Radix Sort uses Counting Sort as its stable subroutine on each individual digit (base b, such as 10 or 256) so it does not have to allocate a count array of size max - min + 1.'
      },
      {
        q: 'When should you use Counting Sort instead of Radix Sort?',
        a: 'Use Counting Sort when the integer key range k = max - min + 1 is small or comparable to n (for example, sorting exam scores 0–100), because it completes in a single pass without multiple digit iterations.'
      },
      {
        q: 'When does Radix Sort outperform Counting Sort?',
        a: 'Radix Sort outperforms Counting Sort when keys span a huge numeric range (such as 32-bit IDs or values up to 10⁹) where Counting Sort would exhaust memory allocating a count array of size k.'
      },
      {
        q: 'Are both Counting Sort and Radix Sort stable?',
        a: 'Yes. Counting Sort preserves stability by placing elements from right to left using prefix sums, and LSD Radix Sort relies on that stability across every digit pass.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Side-by-Side Comparison Table</h2>
        <div class="seo-table-wrap">
          <table class="seo-table">
            <thead>
              <tr><th>Property</th><th>Counting Sort</th><th>Radix Sort (LSD)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Time Complexity</strong></td><td><code>O(n + k)</code></td><td><code>O(d · (n + b))</code></td></tr>
              <tr><td><strong>Auxiliary Space</strong></td><td><code>O(n + k)</code></td><td><code>O(n + b)</code></td></tr>
              <tr><td><strong>Key Variables</strong></td><td><code>k = max - min + 1</code></td><td><code>d = digits</code>, <code>b = base</code></td></tr>
              <tr><td><strong>Stability</strong></td><td>Stable</td><td>Stable</td></tr>
              <tr><td><strong>In-Place</strong></td><td>No</td><td>No</td></tr>
              <tr><td><strong>Best Input Shape</strong></td><td>Small dense integer range (<code>k ≤ O(n)</code>)</td><td>Fixed-width multi-digit integers or strings</td></tr>
            </tbody>
          </table>
        </div>
        <div class="contextual-links-bar">
          <a href="/algorithms/counting-sort/" class="contextual-link-pill">Visualize Counting Sort →</a>
          <a href="/algorithms/radix-sort/" class="contextual-link-pill">Visualize Radix Sort →</a>
          <a href="/compare/" class="contextual-link-pill">Compare Both in Compare Lab →</a>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Why Radix Sort Exists to Fix Counting Sort’s Range Limit</h2>
        <p class="editorial-prose">
          <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a> directly maps every distinct integer key into an auxiliary frequency array of length <code>k = max - min + 1</code>. That is fast when sorting 100,000 test scores between 0 and 100, but impractical if sorting 1,000 integers whose values reach <code>1,000,000,000</code>—allocating a billion-entry count array wastes gigabytes of RAM.
        </p>
        <p class="editorial-prose">
          <a href="/algorithms/radix-sort/" class="inline-text-link">Radix Sort</a> solves this by decomposing each number into <code>d</code> digits in base <code>b</code> (e.g., base 10 or base 256). Instead of one huge count array of size <code>k</code>, it runs <code>d</code> passes of stable Counting Sort over a tiny count array of size <code>b</code>, keeping auxiliary memory strictly <code>O(n + b)</code>.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Handling Negatives &amp; Choosing Bucket Sort</h2>
        <p class="editorial-prose">
          Both algorithms support negative integers cleanly: Counting Sort shifts indices via <code>val - min</code>, while Radix Sort partitions negative and non-negative values separately before recombining. If your keys are uniformly distributed continuous floating-point numbers rather than discrete integers, consider <a href="/algorithms/bucket-sort/" class="inline-text-link">Bucket Sort</a> instead.
        </p>
      </section>
    `
  },
  {
    route: '/compare/all-sorting-algorithms/',
    file: 'compare/all-sorting-algorithms/index.html',
    sectionName: 'Compare',
    sectionUrl: 'https://www.sortinglab.in/compare/',
    activeNav: 'compare',
    title: 'Comparison of All 12 Sorting Algorithms — Big-O Matrix | SortingLab',
    description: 'Complete comparison of all 12 sorting algorithms: best, average, and worst time complexity, space complexity, stability, adaptivity, and use cases.',
    h1: 'Comparison of All 12 Sorting Algorithms',
    subtitle: 'A unified technical reference comparing every sorting algorithm in SortingLab across asymptotic runtime, auxiliary space, stability, in-place execution, and practical selection criteria.',
    faqs: [
      {
        q: 'Which sorting algorithm has the best overall time and space balance?',
        a: 'No single algorithm wins every scenario. Quick Sort is fastest on average for in-memory primitives, Merge Sort guarantees O(n log n) stability, Heap Sort guarantees O(n log n) in O(1) space, Tim Sort excels on real-world partially ordered runs, and Counting/Radix Sort run in linear time for bounded integers.'
      },
      {
        q: 'Which sorting algorithms are both stable and O(n log n) in the worst case?',
        a: 'Merge Sort and Tim Sort both guarantee O(n log n) worst-case time complexity while preserving the relative order of equal keys, at the cost of O(n) auxiliary space.'
      },
      {
        q: 'Which sorting algorithms run in O(1) auxiliary space?',
        a: 'Bubble Sort, Selection Sort, Insertion Sort, Cocktail Sort, Shell Sort, and Heap Sort operate strictly in-place using O(1) extra memory.'
      },
      {
        q: 'Which sorting algorithms can run in O(n) linear time?',
        a: 'Counting Sort O(n + k), Radix Sort O(d·(n+b)), and Bucket Sort O(n + k) run in linear time under their input assumptions. Adaptive comparison sorts (Bubble, Insertion, Cocktail, and Tim Sort) also achieve O(n) best-case time on already sorted inputs.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Complete 12-Algorithm Complexity Matrix</h2>
        <p class="editorial-prose">
          Click any algorithm name below to launch its interactive NatureView step-by-step visualizer, or open the <a href="/compare/" class="inline-text-link">Side-by-Side Comparison Laboratory</a> to benchmark 2 to 6 algorithms live on identical datasets.
        </p>
        ${renderAll12Table()}
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Choosing by Engineering Constraint</h2>
        <div class="complexity-breakdown-grid">
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Fastest Average In-Memory Primitives</span><span class="complexity-breakdown-val">Quick Sort</span></div>
            <p class="complexity-breakdown-desc">Strong CPU cache locality and O(log n) stack space. Pair with Heap Sort fallback (Introsort) to prevent O(n²) pivot worst cases. <a href="/algorithms/quick-sort/" class="inline-text-link">Explore Quick Sort</a></p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Real-World Object &amp; Partially Sorted Data</span><span class="complexity-breakdown-val">Tim Sort</span></div>
            <p class="complexity-breakdown-desc">Exploits natural ascending/descending runs for O(n) best-case speed with strict O(n log n) stability. <a href="/algorithms/tim-sort/" class="inline-text-link">Explore Tim Sort</a></p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Guaranteed O(n log n) &amp; Stability</span><span class="complexity-breakdown-val">Merge Sort</span></div>
            <p class="complexity-breakdown-desc">Ideal for linked lists, external disk sorting, and multi-key records where O(n) buffer memory is acceptable. <a href="/algorithms/merge-sort/" class="inline-text-link">Explore Merge Sort</a></p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Strict O(1) RAM &amp; O(n log n) Bound</span><span class="complexity-breakdown-val">Heap Sort</span></div>
            <p class="complexity-breakdown-desc">Zero recursion stack risk and zero O(n²) degradation for embedded real-time systems. <a href="/algorithms/heap-sort/" class="inline-text-link">Explore Heap Sort</a></p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Tiny or Nearly Sorted Arrays</span><span class="complexity-breakdown-val">Insertion Sort</span></div>
            <p class="complexity-breakdown-desc">Minimal constant overhead and O(n + d) adaptive shifting. Used as the base case in hybrid sorters. <a href="/algorithms/insertion-sort/" class="inline-text-link">Explore Insertion Sort</a></p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Bounded Integers &amp; Fixed Keys</span><span class="complexity-breakdown-val">Counting / Radix</span></div>
            <p class="complexity-breakdown-desc">Bypass the Ω(n log n) comparison barrier via frequency tallying or digit buckets. <a href="/compare/counting-sort-vs-radix-sort/" class="inline-text-link">Compare Counting vs Radix</a></p>
          </div>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Focused Head-to-Head Comparisons</h2>
        <div class="contextual-links-bar">
          <a href="/compare/merge-sort-vs-quick-sort/" class="contextual-link-pill">Merge Sort vs Quick Sort</a>
          <a href="/compare/bubble-sort-vs-selection-sort/" class="contextual-link-pill">Bubble Sort vs Selection Sort</a>
          <a href="/compare/insertion-sort-vs-bubble-sort/" class="contextual-link-pill">Insertion Sort vs Bubble Sort</a>
          <a href="/compare/counting-sort-vs-radix-sort/" class="contextual-link-pill">Counting Sort vs Radix Sort</a>
          <a href="/learn/best-sorting-algorithms-for-beginners/" class="contextual-link-pill">Best Sorting Algorithms for Beginners</a>
          <a href="/learn/sorting-algorithms-in-java/" class="contextual-link-pill">Sorting Algorithms in Java</a>
        </div>
      </section>
    `
  },
  {
    route: '/learn/best-sorting-algorithms-for-beginners/',
    file: 'learn/best-sorting-algorithms-for-beginners/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Best Sorting Algorithms for Beginners — Study Path | SortingLab',
    description: 'Discover the best sorting algorithms to learn first, ordered from Bubble, Selection, and Insertion Sort to Merge, Quick, and Counting Sort.',
    h1: 'Best Sorting Algorithms for Beginners',
    subtitle: 'A structured progression for learning sorting algorithms from scratch—starting with intuitive O(n²) mechanics before advancing to divide-and-conquer, heaps, and linear-time integer sorts.',
    faqs: [
      {
        q: 'Which sorting algorithm should I learn first?',
        a: 'Start with Bubble Sort or Selection Sort to understand array indexing, nested loops, and swapping, then immediately learn Insertion Sort to see how adaptive key shifting reduces writes.'
      },
      {
        q: 'Why do textbooks still teach Bubble Sort if it is slow?',
        a: 'Bubble Sort makes loop invariants, inversion counting, stability, and early-exit optimization easy to trace visually step by step before introducing recursion.'
      },
      {
        q: 'Which O(n log n) algorithm should beginners learn after Insertion Sort?',
        a: 'Learn Merge Sort next because its midpoint splitting and two-pointer merging cleanly demonstrate recursion, divide-and-conquer, and the O(n log n) complexity bound, followed by Quick Sort for partitioning.'
      },
      {
        q: 'How can beginners practice tracing sorting algorithms effectively?',
        a: 'Step manually through small 6-element arrays using SortingLab’s NatureView Next Step and Previous Step controls, then test your understanding with the 10-question assessment on each algorithm page.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Stage 1: Elementary Sorts (Build Intuition First)</h2>
        <p class="editorial-prose">
          Begin with algorithms that mutate the array with simple loops and zero recursion. Use manual stepping in SortingLab to watch how each pass establishes a sorted boundary:
        </p>
        <ol class="editorial-list">
          <li><strong><a href="/algorithms/bubble-sort/" class="inline-text-link">Bubble Sort</a></strong> — Learn pairwise comparisons, adjacent swaps, stability, and how a boolean flag turns sorted inputs into an <code>O(n)</code> best case.</li>
          <li><strong><a href="/algorithms/selection-sort/" class="inline-text-link">Selection Sort</a></strong> — Contrast Bubble Sort by scanning for the minimum element first and performing at most <code>n - 1</code> swaps, seeing why long-distance swaps break stability.</li>
          <li><strong><a href="/algorithms/insertion-sort/" class="inline-text-link">Insertion Sort</a></strong> — Learn key shifting (just like sorting playing cards in your hand) and why shifting beats swapping on nearly sorted arrays.</li>
        </ol>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Stage 2: Divide &amp; Conquer (Master O(n log n))</h2>
        <p class="editorial-prose">
          Once nested loops feel natural, move to recursive algorithms that break the quadratic <code>O(n²)</code> ceiling down to <code>O(n log n)</code>:
        </p>
        <ol class="editorial-list">
          <li><strong><a href="/algorithms/merge-sort/" class="inline-text-link">Merge Sort</a></strong> — Understand recursive halving and stable two-way merging with auxiliary arrays.</li>
          <li><strong><a href="/algorithms/quick-sort/" class="inline-text-link">Quick Sort</a></strong> — Master pivot selection and in-place partitioning, then compare both in our <a href="/compare/merge-sort-vs-quick-sort/" class="inline-text-link">Merge Sort vs Quick Sort guide</a>.</li>
          <li><strong><a href="/algorithms/heap-sort/" class="inline-text-link">Heap Sort</a></strong> — See how mapping a binary max-heap onto array indices achieves guaranteed <code>O(n log n)</code> time in <code>O(1)</code> space.</li>
        </ol>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Stage 3: Linear-Time &amp; Real-World Hybrids</h2>
        <p class="editorial-prose">
          Finally, explore how <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a> and <a href="/algorithms/radix-sort/" class="inline-text-link">Radix Sort</a> bypass the <code>Ω(n log n)</code> comparison limit using integer frequencies and digit buckets, and inspect <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a> to see how Python and Java combine Insertion Sort and Merge Sort in production.
        </p>
        <div class="contextual-links-bar">
          <a href="/algorithms/" class="contextual-link-pill">Open All 12 Visualizers</a>
          <a href="/learn/" class="contextual-link-pill">DSA Learning Center &amp; Quiz</a>
          <a href="/compare/" class="contextual-link-pill">Side-by-Side Comparison Lab</a>
          <a href="/learn/sorting-algorithms-in-java/" class="contextual-link-pill">Sorting Algorithms in Java</a>
        </div>
      </section>
    `
  },
  {
    route: '/learn/sorting-algorithms-in-java/',
    file: 'learn/sorting-algorithms-in-java/index.html',
    sectionName: 'Learn',
    sectionUrl: 'https://www.sortinglab.in/learn/',
    activeNav: 'learn',
    title: 'Sorting Algorithms in Java — Verified Code & Guide | SortingLab',
    description: 'Learn sorting algorithms in Java with tested Java 17+ implementations for Insertion, Merge, Quick, Heap, Counting, and Tim Sort, plus Arrays.sort.',
    h1: 'Sorting Algorithms in Java',
    subtitle: 'Verified Java 17+ reference implementations, complexity trade-offs, and how Java’s standard library Arrays.sort() and Collections.sort() choose between Dual-Pivot Quicksort and TimSort.',
    faqs: [
      {
        q: 'Which sorting algorithm does Java Arrays.sort() use?',
        a: 'In OpenJDK, Arrays.sort() uses Dual-Pivot Quicksort for primitive arrays (such as int[] and double[]) and TimSort for object reference arrays (such as String[] or custom Comparable objects) where stability is guaranteed.'
      },
      {
        q: 'Why does Java use TimSort for objects and Quicksort for primitives?',
        a: 'Primitive values have no secondary fields, so reordering equal ints is invisible and Dual-Pivot Quicksort maximizes in-place cache speed. Object references may hold multi-field payloads, so Java guarantees stability via TimSort.'
      },
      {
        q: 'How do you avoid integer overflow when calculating the midpoint in Java Merge Sort?',
        a: 'Write int mid = left + (right - left) / 2 instead of (left + right) / 2 so very large array indices cannot overflow signed 32-bit int.'
      },
      {
        q: 'Where can I find all 12 Java sorting implementations on SortingLab?',
        a: 'Every individual algorithm page in SortingLab pre-renders a tested Java 17+ implementation alongside C, C++, Python, and JavaScript tabs and interactive step-by-step visualization.'
      }
    ],
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> How Java’s Standard Library Sorts Data</h2>
        <p class="editorial-prose">
          Before implementing a custom sort in Java, note how the JDK handles built-in sorting. For primitive arrays (<code>int[]</code>, <code>long[]</code>, <code>double[]</code>), <code>Arrays.sort()</code> uses Dual-Pivot Quicksort (unstable, in-place, high cache locality). For object arrays (<code>Object[]</code>) and <code>Collections.sort()</code>, Java uses <a href="/algorithms/tim-sort/" class="inline-text-link">Tim Sort</a>, guaranteeing <code>O(n log n)</code> worst-case runtime and strict stability.
        </p>
        <p class="editorial-prose">
          Studying custom Java implementations builds deep intuition for interviews, embedded constraints, and linear-time integer algorithms like <a href="/algorithms/counting-sort/" class="inline-text-link">Counting Sort</a> and <a href="/algorithms/radix-sort/" class="inline-text-link">Radix Sort</a> that the JDK does not expose directly.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Core Java Sorting Implementations</h2>
        ${renderJavaSnippet('insertion', 'Insertion Sort in Java (Adaptive O(n) Best Case)', 'Ideal for small arrays and nearly sorted slices with zero extra heap allocation.')}
        ${renderJavaSnippet('merge', 'Merge Sort in Java (Guaranteed O(n log n) & Stable)', 'Uses <code>left + (right - left) / 2</code> to prevent 32-bit midpoint overflow and <code>&lt;=</code> to preserve stability.')}
        ${renderJavaSnippet('quick', 'Quick Sort in Java (In-Place Partitioning)', 'Partitions around a pivot with <code>O(log n)</code> average stack space.')}
        ${renderJavaSnippet('counting', 'Counting Sort in Java (Linear O(n + k) Integer Sort)', 'Supports negative numbers via minimum-value offset mapping and reverse traversal for stability.')}
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Explore All 12 Java Implementations Visually</h2>
        <p class="editorial-prose">
          All 12 sorting algorithms on SortingLab include tested Java 17+ source code paired with interactive NatureView step-by-step animations and C, C++, Python, and JavaScript tabs:
        </p>
        <div class="contextual-links-bar">
          ${ALGORITHM_ORDER.map(slug => {
            const id = slug.replace('-sort', '');
            const d = COMPLEXITY_DATA[id];
            return `<a href="/algorithms/${slug}/" class="contextual-link-pill">${escapeHTML(d.name)} in Java</a>`;
          }).join('\n          ')}
        </div>
      </section>
    `
  }
];

function renderGuideHtml(guide) {
  const canonicalUrl = `https://www.sortinglab.in${guide.route}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: guide.title,
        description: guide.description,
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.sortinglab.in/#website',
          url: 'https://www.sortinglab.in/',
          name: 'SortingLab'
        },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        mainEntity: { '@id': `${canonicalUrl}#article` }
      },
      {
        '@type': ['Article', 'LearningResource'],
        '@id': `${canonicalUrl}#article`,
        url: canonicalUrl,
        headline: guide.h1,
        name: guide.h1,
        description: guide.description,
        learningResourceType: 'Technical Comparison & Educational Guide',
        educationalUse: 'instruction',
        inLanguage: 'en',
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://www.sortinglab.in/#organization',
          name: 'SortingLab',
          url: 'https://www.sortinglab.in/'
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sortinglab.in/' },
          { '@type': 'ListItem', position: 2, name: guide.sectionName, item: guide.sectionUrl },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: canonicalUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: guide.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const faqHtml = `
      <section id="faq-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">FAQ</span> Frequently Asked Questions</h2>
        <div class="editorial-faq-stack">
          ${guide.faqs.map(f => `
          <div class="editorial-faq-item">
            <h3 class="editorial-faq-q">${escapeHTML(f.q)}</h3>
            <p class="editorial-faq-a">${escapeHTML(f.a)}</p>
          </div>`).join('\n          ')}
        </div>
      </section>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('sortinglab_theme');
        document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    })();
  </script>
  <title>${escapeHTML(guide.title)}</title>
  <meta name="description" content="${escapeHTML(guide.description)}">
  <meta name="theme-color" content="#f8fafc">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">

  <!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8449670486875205"
     crossorigin="anonymous"></script>

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="SortingLab">
  <meta property="og:title" content="${escapeHTML(guide.title)}">
  <meta property="og:description" content="${escapeHTML(guide.description)}">
  <meta property="og:image" content="https://www.sortinglab.in/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHTML(guide.h1)} — SortingLab">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${canonicalUrl}">
  <meta name="twitter:title" content="${escapeHTML(guide.title)}">
  <meta name="twitter:description" content="${escapeHTML(guide.description)}">
  <meta name="twitter:image" content="https://www.sortinglab.in/assets/images/og-image.png">

  <!-- Structured Data (JSON-LD) -->
  <script type="application/ld+json">
  ${JSON.stringify(jsonLd, null, 2).split('\n').join('\n  ')}
  </script>

  <!-- Favicon -->
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2220%22 fill=%22%236366F1%22/><rect x=%2220%22 y=%2250%22 width=%2214%22 height=%2235%22 rx=%224%22 fill=%22%23FFFFFF%22/><rect x=%2243%22 y=%2230%22 width=%2214%22 height=%2255%22 rx=%224%22 fill=%22%23FFFFFF%22/><rect x=%2266%22 y=%2215%22 width=%2214%22 height=%2270%22 rx=%224%22 fill=%22%23FFFFFF%22/></svg>">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"></noscript>

  <link rel="stylesheet" href="/assets/css/style.css">
  <link rel="stylesheet" href="/assets/css/algorithm-page.css">
  <link rel="stylesheet" href="/assets/css/responsive.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <div class="brand-group">
        <a href="/" style="display: flex; align-items: center; gap: 12px;">
          <div class="brand-logo-icon">S</div>
          <div class="brand-wordmark">Sorting<span>Lab</span></div>
        </a>
      </div>

      <nav class="desktop-nav">
        <ul class="nav-links">
          <li><a href="/" class="nav-link">Home</a></li>
          <li><a href="/algorithms/" class="nav-link">Algorithms</a></li>
          <li><a href="/compare/" class="nav-link"${guide.activeNav === 'compare' ? ' style="color: var(--color-accent);"' : ''}>Compare</a></li>
          <li><a href="/learn/" class="nav-link"${guide.activeNav === 'learn' ? ' style="color: var(--color-accent);"' : ''}>Learn</a></li>
        </ul>
      </nav>

      <div class="nav-right-actions">
        <button type="button" id="btn-theme-toggle" class="btn-theme-toggle" aria-label="Switch to dark mode" aria-pressed="false" title="Switch to dark theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          <span class="theme-toggle-text">Dark</span>
        </button>
        <a href="https://github.com/Rashik7877/SortingLab" target="_blank" rel="noopener noreferrer" class="btn-github" title="View Source on GitHub">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          <span>GitHub</span>
        </a>
        <a href="/compare/" class="btn-cta">Compare Lab</a>
        <button type="button" class="btn-mobile-menu" id="btn-mobile-menu" aria-label="Toggle Navigation Menu" aria-expanded="false">
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
        </button>
      </div>
    </div>

    <div class="mobile-nav-drawer" id="mobile-nav-drawer">
      <ul class="mobile-nav-links">
        <li><a href="/" class="mobile-nav-link">Home</a></li>
        <li><a href="/algorithms/" class="mobile-nav-link">Algorithms Directory</a></li>
        <li><a href="/compare/" class="mobile-nav-link">Compare Laboratory</a></li>
        <li><a href="/learn/" class="mobile-nav-link">Learn DSA</a></li>
      </ul>
    </div>
  </header>

  <main class="container workspace-container" style="padding-bottom: 56px;">
    <div class="workspace-top-bar">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span class="breadcrumb-sep">/</span>
        <a href="${guide.activeNav === 'compare' ? '/compare/' : '/learn/'}">${escapeHTML(guide.sectionName)}</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHTML(guide.h1)}</span>
      </nav>
    </div>

    <section class="algo-editorial-header" style="padding-top: 12px;">
      <h1 class="algo-page-title">${escapeHTML(guide.h1)}</h1>
      <p class="algo-editorial-subtitle" style="margin-bottom: 0;">${escapeHTML(guide.subtitle)}</p>
    </section>

    <article class="algo-editorial-guide" style="margin-top: 24px;">
      ${guide.bodyHtml}
      ${faqHtml}
    </article>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>SortingLab</strong> — Understand Sorting. Visualize Every Step.</div>
      <div class="footer-links">
        <a href="/">Home</a>
        <a href="/algorithms/">Algorithms</a>
        <a href="/compare/">Compare</a>
        <a href="/compare/all-sorting-algorithms/">Complexity Table</a>
        <a href="/learn/">Learn</a>
      </div>
    </div>
  </footer>

  <script type="module" src="/assets/js/nav.js"></script>
</body>
</html>
`;
}

for (const guide of GUIDES) {
  const outPath = path.join(rootDir, guide.file);
  const dir = path.dirname(outPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(outPath, renderGuideHtml(guide), 'utf8');
  console.log(`Generated guide: ${guide.file}`);
}
