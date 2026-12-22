import { lessons } from './data/replay-lessons.js';
import { ADSENSE_SCRIPT } from './site-layout.js';
import { ALGORITHMS } from '../assets/algorithms/index.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COMPLEXITY_DATA, ALGORITHM_ORDER, getAlgorithmNav } from '../assets/js/complexity.js';
import { EDUCATIONAL_CONTENT, RELATED_ALGORITHMS } from '../assets/js/educational.js';
import { highlightCode } from '../assets/js/syntax-highlighter.js';
import { DEEP_GUIDES_PART1 } from './data/algorithm-guides-part1.js';
import { DEEP_GUIDES_PART2 } from './data/algorithm-guides-part2.js';

const DEEP_GUIDES = { ...DEEP_GUIDES_PART1, ...DEEP_GUIDES_PART2 };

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

const templatePath = path.join(__dirname, 'algorithm-template.txt');
const templateHtml = fs.readFileSync(templatePath, 'utf8').replace(/\r\n/g, '\n');

// Tailored, unique SEO titles (<= 65 chars) and meta descriptions (140-160 chars)
const ALGORITHM_SEO_METAS = {
  bubble: {
    title: 'Bubble Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Visualize Bubble Sort step-by-step with NatureView animations. Learn adjacent swap mechanics, early-exit O(n) best case, O(n²) bounds, stability, and Java code.'
  },
  selection: {
    title: 'Selection Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Explore Selection Sort with step-by-step animations. Learn unsorted minimum scanning, O(n) maximum swaps, O(n²) comparisons, instability, and Java implementation.'
  },
  insertion: {
    title: 'Insertion Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Learn Insertion Sort with step-by-step animations. See how key shifting delivers adaptive O(n) best-case speed, O(1) space, stability, and verified Java code.'
  },
  merge: {
    title: 'Merge Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Visualize Merge Sort with divide-and-conquer animations. Study guaranteed O(n log n) recursive splitting, stable two-way merging, O(n) space, and Java code.'
  },
  quick: {
    title: 'Quick Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Master Quick Sort with interactive partitioning animations. Learn pivot selection, O(n log n) average runtime, O(log n) stack space, and verified Java code.'
  },
  heap: {
    title: 'Heap Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Understand Heap Sort with interactive binary heap animations. Learn max-heapify sift-down, guaranteed O(n log n) time, O(1) in-place space, and Java code.'
  },
  shell: {
    title: 'Shell Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Visualize Shell Sort with diminishing Knuth gap sequences. Learn how gapped insertion passes eliminate distant inversions in O(1) space with Java code.'
  },
  counting: {
    title: 'Counting Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Master Counting Sort with interactive frequency array animations. Learn non-comparison O(n + k) sorting, prefix sums, stability, and verified Java code.'
  },
  radix: {
    title: 'Radix Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Explore Radix Sort with digit-by-digit LSD bucket animations. Understand non-comparison O(d·(n+b)) linear sorting, stability, and verified Java code.'
  },
  bucket: {
    title: 'Bucket Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Learn Bucket Sort with scatter-gather range animations. Explore interval hashing, per-bucket insertion sorting, O(n + k) average time, and Java code.'
  },
  cocktail: {
    title: 'Cocktail Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Visualize Cocktail Sort (bidirectional bubble sort). Learn how alternating forward and backward passes resolve trailing small elements with Java code.'
  },
  tim: {
    title: 'Tim Sort Visualizer, Complexity & Code | SortingLab',
    desc: 'Master Tim Sort with natural run animations. Discover the adaptive O(n log n) hybrid algorithm behind Python and Java combining Insertion and Merge Sort.'
  }
};

// Contextual comparison & learning guide links per algorithm
const ALGO_GUIDE_LINKS = {
  bubble: [
    { href: '/compare/bubble-sort-vs-selection-sort/', label: 'Bubble Sort vs Selection Sort' },
    { href: '/compare/insertion-sort-vs-bubble-sort/', label: 'Insertion Sort vs Bubble Sort' },
    { href: '/learn/best-sorting-algorithms-for-beginners/', label: 'Best Sorting Algorithms for Beginners' }
  ],
  selection: [
    { href: '/compare/bubble-sort-vs-selection-sort/', label: 'Bubble Sort vs Selection Sort' },
    { href: '/learn/best-sorting-algorithms-for-beginners/', label: 'Best Sorting Algorithms for Beginners' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' }
  ],
  insertion: [
    { href: '/compare/insertion-sort-vs-bubble-sort/', label: 'Insertion Sort vs Bubble Sort' },
    { href: '/learn/best-sorting-algorithms-for-beginners/', label: 'Best Sorting Algorithms for Beginners' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' }
  ],
  merge: [
    { href: '/compare/merge-sort-vs-quick-sort/', label: 'Merge Sort vs Quick Sort' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' }
  ],
  quick: [
    { href: '/compare/merge-sort-vs-quick-sort/', label: 'Merge Sort vs Quick Sort' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' }
  ],
  heap: [
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' },
    { href: '/compare/merge-sort-vs-quick-sort/', label: 'Merge Sort vs Quick Sort' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' }
  ],
  shell: [
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' },
    { href: '/compare/insertion-sort-vs-bubble-sort/', label: 'Insertion Sort vs Bubble Sort' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' }
  ],
  counting: [
    { href: '/compare/counting-sort-vs-radix-sort/', label: 'Counting Sort vs Radix Sort' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' }
  ],
  radix: [
    { href: '/compare/counting-sort-vs-radix-sort/', label: 'Counting Sort vs Radix Sort' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' }
  ],
  bucket: [
    { href: '/compare/counting-sort-vs-radix-sort/', label: 'Counting Sort vs Radix Sort' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' },
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' }
  ],
  cocktail: [
    { href: '/compare/bubble-sort-vs-selection-sort/', label: 'Bubble Sort vs Selection Sort' },
    { href: '/compare/insertion-sort-vs-bubble-sort/', label: 'Insertion Sort vs Bubble Sort' },
    { href: '/learn/best-sorting-algorithms-for-beginners/', label: 'Best Sorting Algorithms for Beginners' }
  ],
  tim: [
    { href: '/learn/sorting-algorithms-in-java/', label: 'Sorting Algorithms in Java' },
    { href: '/compare/merge-sort-vs-quick-sort/', label: 'Merge Sort vs Quick Sort' },
    { href: '/compare/all-sorting-algorithms/', label: 'Comparison of All 12 Algorithms' }
  ]
};

// 1. Generate All 12 Algorithm Pages with Pre-rendered SEO Content
for (const slug of ALGORITHM_ORDER) {
  const algoId = slug.replace('-sort', '');
  const data = COMPLEXITY_DATA[algoId];
  const edu = EDUCATIONAL_CONTENT[algoId] || {};
  const nav = getAlgorithmNav(slug);
  const meta = ALGORITHM_SEO_METAS[algoId] || {
    title: `${data.name} Visualizer, Complexity & Code | SortingLab`,
    desc: `Master ${data.name} with step-by-step interactive animations, exact operation counters, complexity analysis, and verified Java implementation on SortingLab.`
  };
  if (!data) continue;

  const targetDir = path.join(rootDir, 'algorithms', slug);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const title = meta.title;
  const description = meta.desc;
  const canonicalUrl = `https://www.sortinglab.in/algorithms/${slug}/`;

  // Pre-render navigation cards
  const prevCard = nav.prev
    ? `<a href="/algorithms/${nav.prev.slug}/" class="nav-prev-card" id="prev-algo-link">
          <span class="nav-dir-label">← Previous Algorithm</span>
          <span class="nav-algo-title">${nav.prev.name}</span>
        </a>`
    : `<div class="nav-prev-card nav-card-disabled" id="prev-algo-link" aria-disabled="true">
          <span class="nav-dir-label">First Algorithm</span>
          <span class="nav-algo-title">No Previous Algorithm</span>
        </div>`;

  const nextCard = nav.next
    ? `<a href="/algorithms/${nav.next.slug}/" class="nav-next-card" id="next-algo-link">
          <span class="nav-dir-label">Next Algorithm →</span>
          <span class="nav-algo-title">${nav.next.name}</span>
        </a>`
    : `<div class="nav-next-card nav-card-disabled" id="next-algo-link" aria-disabled="true">
          <span class="nav-dir-label">Last Algorithm</span>
          <span class="nav-algo-title">No Next Algorithm</span>
        </div>`;

  const prevNextHtml = `
      ${prevCard}

      <a href="/algorithms/" class="nav-dir-all">
        <span class="nav-dir-icon">☰</span>
        <span>All Algorithms Directory</span>
      </a>

      ${nextCard}
  `;

  // Pre-render FAQ section
  const [sample, topic, explanation, q, a] = lessons[algoId];
  const faqList = [{ q, a }, ...(edu.interviewQuestions || [])];
  const events = ALGORITHMS[algoId].sort([...sample]).getEvents();
  const changes = events.filter((e,i) => i && e.arraySnapshot.some((v,j) => v !== events[i-1].arraySnapshot[j]));
  const checkpoints = [...new Set([events[0], changes[0], changes[Math.floor(changes.length/2)], events.at(-1)])].filter(Boolean);
  const replay = `<section class="study-card" id="replay">
    <h2>${escapeHTML(topic)}</h2><p>${escapeHTML(explanation)}</p>
    <ol>${checkpoints.map(e=>`<li><a href="/algorithms/${slug}/?algo=${algoId}&amp;array=${sample.join(',')}&amp;order=ascending&amp;step=${e.step}#visualizer-section">Step ${e.step}</a> · <code>[${e.arraySnapshot.join(', ')}]</code><br>${escapeHTML(e.message)}</li>`).join('')}</ol>
    <p>Open any step to load this example in NatureView. Use Previous Step to see what changed.</p>
  </section>`;
  const deep = DEEP_GUIDES[algoId] || {};
  const intro = deep.introDetails || {};
  const how = deep.howItWorksDeep || {};
  const dry = deep.dryRun || {};
  const compReasons = deep.complexityReasons || {};
  const furtherReading = deep.furtherReading || [];

  const faqHtml = faqList.length > 0 ? `
      <!-- 7. Interview Questions & Frequently Asked Questions -->
      <section id="faq-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">7</span> ${data.name} Interview &amp; Frequently Asked Questions</h2>
        <div class="editorial-faq-stack">
          ${faqList.map(item => `<div class="editorial-faq-item">
            <h3 class="editorial-faq-q">${escapeHTML(item.q)}</h3>
            <p class="editorial-faq-a">${escapeHTML(item.a)}</p>
          </div>`).join('\n          ')}
        </div>
      </section>` : '';

  // Pre-render Related Algorithms, Further Reading & Contextual Learning Links
  const relatedList = RELATED_ALGORITHMS[algoId] || [];
  const guideLinks = ALGO_GUIDE_LINKS[algoId] || [];
  const relatedHtml = `
      <!-- 8. Related Algorithms, Guides & Further Reading -->
      <section id="related-algorithms-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">8</span> Related Algorithms, Guides &amp; Further Reading</h2>
        <p class="editorial-prose">Compare ${data.name} against companion algorithms, test it across large inputs in the <a href="/experiment-lab/" class="inline-text-link">Experiment Lab</a>, or inspect side-by-side metrics in the <a href="/compare/" class="inline-text-link">Comparison Laboratory</a>:</p>
        ${relatedList.length > 0 ? `<div class="related-algos-grid">
          ${relatedList.map(rel => `
          <a href="/algorithms/${rel.slug}/" class="related-algo-card">
            <div class="related-algo-name">
              <span>${rel.name}</span>
              <span class="related-algo-arrow">→</span>
            </div>
            <p class="related-algo-desc">${escapeHTML(rel.reason)}</p>
          </a>`).join('\n          ')}
        </div>` : ''}
        ${furtherReading.length > 0 ? `
        <h3 class="learn-subsection-title" style="margin-top: 22px;">Primary Technical Sources &amp; Further Reading</h3>
        <ul class="editorial-list">
          ${furtherReading.map(ref => `<li><a href="${escapeHTML(ref.url)}" target="_blank" rel="noopener noreferrer" class="inline-text-link">${escapeHTML(ref.title)} ↗</a></li>`).join('\n          ')}
        </ul>` : ''}
        <div class="contextual-links-bar" style="margin-top: 20px;">
          <a href="/experiment-lab/" class="contextual-link-pill">Benchmark ${data.name} in Experiment Lab</a>
          <a href="/compare/" class="contextual-link-pill">Compare ${data.name} Side-by-Side</a>
          <a href="/learn/" class="contextual-link-pill">DSA Learning Center</a>
          ${guideLinks.map(g => `<a href="${g.href}" class="contextual-link-pill">${escapeHTML(g.label)}</a>`).join('\n          ')}
        </div>
      </section>`;

  // JSON-LD: WebPage + TechArticle/LearningResource + BreadcrumbList + FAQPage
  const jsonLdObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.sortinglab.in/#website',
          url: 'https://www.sortinglab.in/',
          name: 'SortingLab'
        },
        breadcrumb: {
          '@id': `${canonicalUrl}#breadcrumb`
        },
        mainEntity: {
          '@id': `${canonicalUrl}#article`
        }
      },
      {
        '@type': ['TechArticle', 'LearningResource'],
        '@id': `${canonicalUrl}#article`,
        url: canonicalUrl,
        headline: `${data.name} — How It Works, Complexity Analysis & Java Implementation`,
        name: data.name,
        description,
        articleSection: 'Data Structures & Algorithms',
        learningResourceType: 'Interactive Visualizer & Reference Guide',
        educationalUse: 'instruction',
        teaches: `${data.name} algorithm, time complexity (${data.timeAverage}), space complexity (${data.spaceComplexity}), and stability`,
        inLanguage: 'en',
        mainEntityOfPage: {
          '@id': `${canonicalUrl}#webpage`
        },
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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.sortinglab.in/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Algorithms',
            item: 'https://www.sortinglab.in/algorithms/'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: data.name,
            item: canonicalUrl
          }
        ]
      }
    ]
  };

  if (faqList.length > 0) {
    jsonLdObj['@graph'].push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqList.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  const jsonLd = `<script type="application/ld+json">\n  ${JSON.stringify(jsonLdObj, null, 2).split('\n').join('\n  ')}\n  </script>`;

  // Pre-render comprehensive 8-section editorial learning content (Sections A-F)
  const realWorldList = edu.realWorldExamples || edu.useCases || [];
  const dryRunHtml = dry.steps && dry.steps.length > 0 ? `
      <!-- 3. Detailed Worked Dry Run -->
      <section id="dry-run-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Detailed Worked Dry Run</h2>
        <p class="editorial-prose">${escapeHTML(dry.summary || '')}</p>
        <div class="dry-run-meta-bar">
          <span><strong>Initial Array:</strong> <code>[${(dry.initialArray || []).join(', ')}]</code></span>
          <span><strong>Final Sorted Array:</strong> <code>[${(dry.finalArray || []).join(', ')}]</code></span>
        </div>
        <div class="seo-table-wrap">
          <table class="seo-table dry-run-table">
            <thead>
              <tr>
                <th>Step</th>
                <th>Operation</th>
                <th>Cmp</th>
                <th>Moves</th>
                <th>Array State</th>
                <th>Why This Operation Occurs</th>
              </tr>
            </thead>
            <tbody>
              ${dry.steps.map(s => `
              <tr>
                <td><strong>${escapeHTML(s.step)}</strong></td>
                <td>${escapeHTML(s.op)}</td>
                <td><code>${s.cmp}</code></td>
                <td><code>${s.moves}</code></td>
                <td><code>${escapeHTML(s.state)}</code></td>
                <td>${escapeHTML(s.why)}</td>
              </tr>`).join('\n              ')}
            </tbody>
          </table>
        </div>
        ${dry.totalsNote ? `<p class="editorial-prose"><strong>Dry-Run Summary:</strong> ${escapeHTML(dry.totalsNote)}</p>` : ''}
      </section>` : '';

  const eduContentHtml = `
      <!-- 1. Algorithm Introduction -->
      <section id="overview-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> ${data.name} Introduction &amp; Purpose</h2>
        <p class="editorial-prose">${escapeHTML(intro.whatItDoes || edu.intro || '')}</p>
        <div class="deep-intro-grid">
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Why It Exists &amp; Problem Solved</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(intro.whyItExists || '')} ${escapeHTML(intro.problemSolved || '')}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>When Useful vs. When Not Suitable</span></div>
            <p class="complexity-breakdown-desc"><strong>Useful:</strong> ${escapeHTML(intro.whenUseful || '')}<br><strong>Not suitable:</strong> ${escapeHTML(intro.whenNotSuitable || '')}</p>
          </div>
        </div>
      </section>

      <!-- 2. How It Works & Worked Example -->
      <section id="walkthrough-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> How ${data.name} Works</h2>
        <p class="editorial-prose"><strong>Intuition:</strong> ${escapeHTML(how.simpleLanguage || edu.howItWorks || '')}</p>
        <p class="editorial-prose"><strong>Internal Logic:</strong> ${escapeHTML(how.internalLogic || '')}</p>
        ${how.workedExample ? `<p class="editorial-prose"><strong>Worked Example:</strong> ${escapeHTML(how.workedExample)}</p>` : ''}
        ${how.keyOperations && how.keyOperations.length > 0 ? `
        <h3 class="learn-subsection-title">Key Operations</h3>
        <ul class="editorial-list">
          ${how.keyOperations.map(op => `<li>${escapeHTML(op)}</li>`).join('\n          ')}
        </ul>` : ''}
        <h3 class="learn-subsection-title">Algorithmic Steps</h3>
        <ol class="editorial-list">
          ${(edu.stepByStep || []).map(step => `<li>${escapeHTML(step)}</li>`).join('\n          ')}
        </ol>
      </section>
${dryRunHtml}
      <!-- 4. Complexity Analysis & Derivations -->
      <section id="complexity-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">4</span> Time &amp; Space Complexity, Stability &amp; In-Place Analysis</h2>
        <p class="editorial-prose">${escapeHTML(edu.timeComplexity || '')} ${escapeHTML(edu.spaceComplexity || '')}</p>
        <div class="complexity-breakdown-grid">
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Best-Case Time</span><span class="complexity-breakdown-val">${escapeHTML(data.timeBest)}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.bestReason || data.bestCaseDesc)}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Average-Case Time</span><span class="complexity-breakdown-val">${escapeHTML(data.timeAverage)}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.averageReason || data.averageCaseDesc)}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Worst-Case Time</span><span class="complexity-breakdown-val">${escapeHTML(data.timeWorst)}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.worstReason || data.worstCaseDesc)}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Space Complexity</span><span class="complexity-breakdown-val">${escapeHTML(data.spaceComplexity)}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.spaceReason || data.spaceDesc)}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Stability</span><span class="complexity-breakdown-val">${data.stable ? 'Stable' : 'Unstable'}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.stabilityReason || data.stabilityDesc)}</p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>In-Place Characteristic</span><span class="complexity-breakdown-val">${data.inPlace ? 'In-Place' : 'Out-of-Place'}</span></div>
            <p class="complexity-breakdown-desc">${escapeHTML(compReasons.inPlaceReason || data.assumptions)}</p>
          </div>
        </div>
        <p class="editorial-prose">Deepen your asymptotic intuition in the <a href="/learn/time-complexity-explained/" class="inline-text-link">Time Complexity Guide</a> and <a href="/learn/stable-and-unstable-sorting/" class="inline-text-link">Stability Guide</a>.</p>
      </section>

      <!-- 5. Pseudocode Reference -->
      <section id="pseudocode-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">5</span> ${data.name} Pseudocode</h2>
        <div class="editorial-code-box">
          <div class="editorial-code-header">
            <span>Algorithmic Pseudocode</span>
            <span class="editorial-code-badge">Formal Logic</span>
          </div>
          <pre class="editorial-code-pre"><code>${escapeHTML(edu.pseudocode || '')}</code></pre>
        </div>
      </section>

      <!-- 6. Practical Learning: Trade-offs, Applications & Common Mistakes -->
      <section id="applications-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">6</span> Practical Learning: Trade-Offs, Applications &amp; Pitfalls</h2>
        <div class="editorial-tradeoffs-grid">
          <div class="tradeoff-col tradeoff-pros">
            <h3 class="tradeoff-title">✓ Advantages</h3>
            <ul class="editorial-list">
              ${(edu.advantages || []).map(adv => `<li>${escapeHTML(adv)}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="tradeoff-col tradeoff-cons">
            <h3 class="tradeoff-title">✕ Disadvantages</h3>
            <ul class="editorial-list">
              ${(edu.disadvantages || []).map(dis => `<li>${escapeHTML(dis)}</li>`).join('\n              ')}
            </ul>
          </div>
        </div>
        <h3 class="learn-subsection-title">Real-World Engineering Applications</h3>
        <ul class="editorial-list">
          ${realWorldList.map(ex => `<li>${escapeHTML(ex)}</li>`).join('\n          ')}
        </ul>
        <h3 class="learn-subsection-title">Common Mistakes &amp; Edge Cases</h3>
        <ul class="editorial-list">
          ${(edu.commonMistakes || []).map(m => `<li>${escapeHTML(m)}</li>`).join('\n          ')}
        </ul>
      </section>
${faqHtml}
${relatedHtml}
  `;

  const highlightedJava = highlightCode(edu.javaCode || '', 'java');

  let customHtml = templateHtml
    .replace('__ADSENSE_SCRIPT__', ADSENSE_SCRIPT)
    .replaceAll('__ALGO_TITLE__', escapeHTML(title))
    .replaceAll('__ALGO_DESCRIPTION__', escapeHTML(description))
    .replaceAll('__ALGO_CANONICAL__', canonicalUrl)
    .replace('__REPLAY__', replay)
    .replaceAll('__ALGO_NAME__', escapeHTML(data.name))
    .replaceAll('__ALGO_DESC__', escapeHTML(data.shortDesc))
    .replace('__ALGO_JSON_LD__', jsonLd)
    // Metadata replacements
    .replace('<span id="badge-time-best" class="c-val green">O(n)</span>', `<span id="badge-time-best" class="c-val green">${data.timeBest}</span>`)
    .replace('<span id="badge-time" class="c-val amber">O(n log n)</span>', `<span id="badge-time" class="c-val amber">${data.timeAverage}</span>`)
    .replace('<span id="comp-worst" class="c-val red">O(n²)</span>', `<span id="comp-worst" class="c-val red">${data.timeWorst}</span>`)
    .replace('<span id="badge-space" class="c-val">O(1)</span>', `<span id="badge-space" class="c-val">${data.spaceComplexity}</span>`)
    .replace('<span id="badge-stability" class="prop-tag tag-green">✓ Stable</span>', `<span id="badge-stability" class="prop-tag ${data.stable ? 'tag-green' : 'tag-muted'}">${data.stable ? '✓ Stable' : '✕ Unstable'}</span>`)
    .replace('<span id="badge-inplace" class="prop-tag tag-blue">In-Place</span>', `<span id="badge-inplace" class="prop-tag ${data.inPlace ? 'tag-blue' : 'tag-muted'}">${data.inPlace ? 'In-Place' : 'Out-of-Place'}</span>`)
    .replace('<span id="badge-difficulty" class="prop-tag tag-purple">Easy</span>', `<span id="badge-difficulty" class="prop-tag tag-purple">${data.difficulty}</span>`)
    .replace('<span id="badge-category" class="badge-category">Comparison Sort</span>', `<span id="badge-category" class="badge-category">${data.category}</span>`)
    // Pre-render syntax-highlighted Java implementation in initial HTML
    .replace('<code id="code-display" class="language-java"><!-- Populated dynamically --></code>', `<code id="code-display" class="language-java">${highlightedJava}</code>`)
    // Content containers
    .replace('<div id="learning-content-container">\n        <!-- Populated cleanly by generator -->\n      </div>', `<div id="learning-content-container">${eduContentHtml}\n      </div>`)
    .replace('<nav id="algorithm-prev-next-nav" class="editorial-nav-bar" aria-label="Algorithm sequence navigation">\n      <!-- Populated dynamically -->\n    </nav>', `<nav id="algorithm-prev-next-nav" class="editorial-nav-bar" aria-label="Algorithm sequence navigation">${prevNextHtml}\n    </nav>`);

  const destPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(destPath, customHtml, 'utf8');
  console.log(`Generated: algorithms/${slug}/index.html`);
}

// 2. Pre-render 12 Algorithm Directory Cards in algorithms/index.html
const directoryIndexPath = path.join(rootDir, 'algorithms', 'index.html');
let directoryHtml = fs.readFileSync(directoryIndexPath, 'utf8');

const directoryCardsHtml = ALGORITHM_ORDER.map(slug => {
  const algoId = slug.replace('-sort', '');
  const data = COMPLEXITY_DATA[algoId];
  if (!data) return '';

  return `
      <div class="directory-card" onclick="window.location.href='/algorithms/${slug}/'">
        <div class="dir-card-header">
          <div>
            <span class="dir-category">${data.category}</span>
            <h3 class="dir-title">${data.name}</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="badge difficulty-${data.difficulty.toLowerCase()}">${data.difficulty}</span>
          </div>
        </div>

        <p class="dir-desc">${data.shortDesc}</p>

        <div class="dir-metrics-grid">
          <div class="dir-metric-cell">
            <span class="metric-label">Best</span>
            <span class="metric-value green">${data.timeBest}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Average</span>
            <span class="metric-value yellow">${data.timeAverage}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Worst</span>
            <span class="metric-value">${data.timeWorst}</span>
          </div>
          <div class="dir-metric-cell">
            <span class="metric-label">Space</span>
            <span class="metric-value">${data.spaceComplexity}</span>
          </div>
        </div>

        <div class="dir-card-footer">
          <div class="dir-property-tags">
            <span class="dir-tag ${data.stable ? 'tag-green' : 'tag-muted'}">${data.stable ? '✓ Stable' : '✕ Unstable'}</span>
            <span class="dir-tag ${data.inPlace ? 'tag-blue' : 'tag-muted'}">${data.inPlace ? 'In-Place' : 'Out-of-Place'}</span>
          </div>
          <a href="/algorithms/${slug}/" class="dir-explore-link">
            <span>Try ${data.name}</span>
            <span>→</span>
          </a>
        </div>
      </div>`;
}).join('\n');

const startMarker = '<!-- START_DIRECTORY_GRID -->';
const endMarker = '<!-- END_DIRECTORY_GRID -->';
const newGridContent = `${startMarker}\n    <div id="directory-cards-grid" class="directory-grid">\n${directoryCardsHtml}\n    </div>\n    ${endMarker}`;

if (directoryHtml.includes(startMarker) && directoryHtml.includes(endMarker)) {
  const markerRegex = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
  directoryHtml = directoryHtml.replace(markerRegex, newGridContent);
  fs.writeFileSync(directoryIndexPath, directoryHtml, 'utf8');
  console.log('Updated: algorithms/index.html with 12 pre-rendered static directory cards (using markers).');
} else {
  const directoryGridRegex = /<div id="directory-cards-grid" class="directory-grid">[\s\S]*?<\/main>/;
  if (directoryGridRegex.test(directoryHtml)) {
    directoryHtml = directoryHtml.replace(
      directoryGridRegex,
      `${newGridContent}\n  </main>`
    );
    fs.writeFileSync(directoryIndexPath, directoryHtml, 'utf8');
    console.log('Updated: algorithms/index.html with 12 pre-rendered static directory cards (cleared duplicates before </main>).');
  }
}

console.log('All algorithm pages and directory cards pre-rendered successfully.');
