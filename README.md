# SortingLab 🧪

> **"Understand Sorting. Visualize Every Step."**

SortingLab is an interactive, multi-page educational laboratory for exploring, visualizing, and comparing sorting algorithms. Built with modern vanilla JavaScript and clean CSS, it delivers a developer-tool aesthetic with zero framework bloat.

---

## 🌟 Multi-Page Architecture & Routes

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Clean landing page with popular featured algorithms, platform highlights, interactive workflow, and direct CTAs. |
| `/algorithms/` | **Directory** | Complete sorting algorithms directory with instant text search, difficulty filters, time complexity filters, stability filters, and sorting. |
| `/algorithms/:slug/` | **Algorithm Laboratory** | Dedicated visualization page for each of the 12 algorithms with input pattern laboratory, deterministic playback, natural-language explanation, live statistics, complexity analysis, verified Java code, and sequence navigation. |
| `/compare/` | **Comparison Lab** | Replay two to six algorithms on identical copies. The four paired guides link to eight named inputs with counts calculated during the build. |
| `/experiment-lab/` | **Experiment Lab** | Compare seeded lists of 10 to 5,000 numbers. Bookmark the setup and export the counters and timing samples as CSV. |
| `/learn/searching-algorithms/` | **Search calculator** | Compare repeated scans with a one-time Merge Sort and binary lookups. Inspect every search probe and replay the setup sort. |
| `/learn/` | **Learning Center** | In-depth DSA conceptual guides (Stability, Memory efficiency, Decision tree bounds) and interactive **Challenge Mode** with instant feedback and score tracking. |

### Dedicated Algorithm URLs

1. [`/algorithms/bubble-sort/`](/algorithms/bubble-sort/) — Bubble Sort (Optimized Early Termination)
2. [`/algorithms/selection-sort/`](/algorithms/selection-sort/) — Selection Sort (Extremum Scanning)
3. [`/algorithms/insertion-sort/`](/algorithms/insertion-sort/) — Insertion Sort (Key Shifting)
4. [`/algorithms/merge-sort/`](/algorithms/merge-sort/) — Merge Sort (Divide & Conquer Subarray Partitions)
5. [`/algorithms/quick-sort/`](/algorithms/quick-sort/) — Quick Sort (Lomuto Partition with Explicit Pivot Tracking)
6. [`/algorithms/heap-sort/`](/algorithms/heap-sort/) — Heap Sort (Binary Tree Construction & Extraction)
7. [`/algorithms/shell-sort/`](/algorithms/shell-sort/) — Shell Sort (Donald Knuth Gap Sequence)
8. [`/algorithms/counting-sort/`](/algorithms/counting-sort/) — Counting Sort (Frequency Array & Offset Mapping for Negatives)
9. [`/algorithms/radix-sort/`](/algorithms/radix-sort/) — Radix Sort (LSD Base-10 with Signed Number Support)
10. [`/algorithms/bucket-sort/`](/algorithms/bucket-sort/) — Bucket Sort (Normalized Range Partitioning)
11. [`/algorithms/cocktail-sort/`](/algorithms/cocktail-sort/) — Cocktail Shaker Sort (Bidirectional Bubble Sort)
12. [`/algorithms/tim-sort/`](/algorithms/tim-sort/) — Tim Sort (Natural Runs, Short Run Extension & Stack Merging)

---

## 🔬 Core Capabilities

- **Shared Reusable Visualization Engine**: All 12 algorithm routes dynamically share a high-performance event-driven visualizer without duplicating rendering or playback logic.
- **Deterministic Operation History**: Every algorithm generates structured, immutable events (`compare`, `swap`, `write`, `pivot`, `range_start`, `auxiliary_write`, `complete`). Allows deterministic stepping forward and backward with $O(1)$ state reconstruction.
- **Algorithm-Aware Workspaces**: Specialized visual representations for Merge partitions, Counting frequency arrays, Radix digit buckets, Bucket sort containers, Heap tree relations, and Tim sort run stacks.
- **Input Pattern Laboratory**: Experiment with `🎲 Random`, `↗ Sorted`, `↘ Reverse Sorted`, `〰 Nearly Sorted`, `➿ Duplicate-Heavy`, `🔢 Few Unique`, and `∓ Mixed (±)` numbers.
- **Interactive Challenge Mode**: Test sorting comprehension with multiple-choice questions, instant explanations, and persistent session scoring.
- **Timing** measures elapsed time in the browser. Compare includes the cost of creating snapshots. Experiment Lab uses lighter routines that still increment counters. Neither times the animation.
- **10-Part Comprehensive Learning Guides**: Includes verified, beginner-friendly Java implementations, pseudocode, working examples, pros, cons, when to use, common pitfalls, and technical interview questions.

---

## Maintaining lessons

Edit the lesson sources in `scripts/data/` before rebuilding. The shared visualizer template is `scripts/algorithm-template.txt`. Keep draft HTML outside public routes. To change a paired experiment, edit `assets/js/comparison-cases.js` and check the interpretation in `scripts/data/comparison-studies.js` against both replays. Keep the sample IDs stable so saved links continue to work.

Run these commands with Node.js, Python, GCC, G++ and a JDK available on the path.

```bash
npm run build
npm test
npm run seo:audit
```

Commit regenerated pages and the sitemap with their sources. The tests check sorting, replays, the five language examples, lesson links, experiment exports and publisher settings. Recheck changed examples on a phone and desktop. Document meaningful corrections on the About page when they ship.

---

## 🚀 Local Development & Deployment

### Running Locally

```bash
# Python 3
python -m http.server 3000

# Or Node.js
npx serve .
```

Navigate to `http://localhost:3000`.

### Vercel Deployment

The project includes `vercel.json` with clean URL rewrites, security headers, and direct route support:

```bash
vercel deploy
```

---

## 🎨 Design System

- **Background**: `#090909` (Main), `#111111` (Secondary), `#161616` (Card)
- **Border**: `#262626`
- **Text**: `#F5F5F5` (Primary), `#A1A1AA` (Secondary), `#71717A` (Muted)
- **Accent**: `#6366F1` (Indigo)
- **Semantic Status**: `#22C55E` (Success / Sorted), `#EAB308` (Warning / Comparing), `#EF4444` (Error / Swap), `#A855F7` (Purple / Pivot)

---

## 📄 License

MIT License. Designed and engineered for algorithmic clarity and educational excellence.
