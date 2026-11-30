import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COMPLEXITY_DATA, ALGORITHM_ORDER, getAlgorithmNav } from '../assets/js/complexity.js';
import { EDUCATIONAL_CONTENT, RELATED_ALGORITHMS } from '../assets/js/educational.js';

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

const templatePath = path.join(rootDir, 'algorithms', 'template.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Tailored, unique SEO titles and meta descriptions for each algorithm
const ALGORITHM_SEO_METAS = {
  bubble: {
    title: 'Bubble Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Master Bubble Sort with step-by-step interactive animations. Explore adjacent swap mechanics, early-exit flag optimization, O(n) to O(n²) Big-O complexity, and verified code.'
  },
  selection: {
    title: 'Selection Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Explore Selection Sort with step-by-step interactive visualizers. Learn unsorted subarray scanning, minimal O(n) memory writes, O(n²) quadratic runtime, and verified implementations.'
  },
  insertion: {
    title: 'Insertion Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Learn Insertion Sort through interactive animations. Discover how it inserts keys into sorted prefixes with adaptive O(n) best-case performance and verified implementations.'
  },
  merge: {
    title: 'Merge Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Visualize Merge Sort with divide-and-conquer animations. Study guaranteed O(n log n) recursive splitting, stable two-way merging, O(n) space complexity, and verified code.'
  },
  quick: {
    title: 'Quick Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Master Quick Sort with interactive partitioning visualizers. Learn Lomuto and Hoare pivot strategies, O(n log n) average runtime, cache efficiency, and verified code.'
  },
  heap: {
    title: 'Heap Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Understand Heap Sort with interactive binary heap visualizations. Learn max-heapify sift-down operations, in-place guaranteed O(n log n) runtime, and verified code.'
  },
  shell: {
    title: 'Shell Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Visualize Shell Sort with interactive diminishing gap sequences. Learn how Knuth intervals eliminate distant inversions to bridge Insertion and Quick Sort performance.'
  },
  counting: {
    title: 'Counting Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Master Counting Sort through interactive key distribution visualizers. Understand non-comparison O(n + k) linear tallying, cumulative prefix sums, and stable placement.'
  },
  radix: {
    title: 'Radix Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Explore Radix Sort with digit-by-digit distribution animations. Learn least significant digit (LSD) passes, O(d·(n+b)) non-comparison runtime, and verified code.'
  },
  bucket: {
    title: 'Bucket Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Learn Bucket Sort with interactive scatter-gather visualizers. Explore interval hashing, individual bucket sorting, linear O(n + k) average performance, and verified code.'
  },
  cocktail: {
    title: 'Cocktail Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Visualize Cocktail Sort (bidirectional bubble sort). Understand alternating left-to-right and right-to-left passes to eliminate turtles and improve swap efficiency.'
  },
  tim: {
    title: 'Tim Sort — Interactive Visualization & Complexity Guide | SortingLab',
    desc: 'Master Tim Sort with interactive natural run visualizers. Discover Python and Java standard hybrid sorting algorithm combining binary insertion sort with merge sort.'
  }
};

// 1. Generate All 12 Algorithm Pages with Pre-rendered SEO Content
for (const slug of ALGORITHM_ORDER) {
  const algoId = slug.replace('-sort', '');
  const data = COMPLEXITY_DATA[algoId];
  const edu = EDUCATIONAL_CONTENT[algoId] || {};
  const nav = getAlgorithmNav(slug);
  const meta = ALGORITHM_SEO_METAS[algoId] || {
    title: `${data.name} — Interactive Visualization & Complexity Guide | SortingLab`,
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
  const faqList = edu.interviewQuestions || [];
  const faqHtml = faqList.length > 0 ? `
      <!-- 7. Frequently Asked Questions -->
      <section id="faq-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">7</span> Frequently Asked Questions</h2>
        <div class="editorial-faq-stack">
          ${faqList.map(item => `
          <div class="editorial-faq-item">
            <h3 class="editorial-faq-q">${escapeHTML(item.q)}</h3>
            <p class="editorial-faq-a">${escapeHTML(item.a)}</p>
          </div>`).join('\n          ')}
        </div>
      </section>` : '';

  // Pre-render Related Algorithms
  const relatedList = RELATED_ALGORITHMS[algoId] || [];
  const relatedHtml = relatedList.length > 0 ? `
      <!-- 8. Related Algorithms -->
      <section id="related-algorithms-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">8</span> Related Algorithms & Next Steps</h2>
        <p class="editorial-prose">Deepen your algorithmic understanding by comparing ${data.name} with these contextually related sorting algorithms:</p>
        <div class="related-algos-grid">
          ${relatedList.map(rel => `
          <a href="/algorithms/${rel.slug}/" class="related-algo-card">
            <div class="related-algo-name">
              <span>${rel.name}</span>
              <span class="related-algo-arrow">→</span>
            </div>
            <p class="related-algo-desc">${escapeHTML(rel.reason)}</p>
          </a>`).join('\n          ')}
        </div>
      </section>` : '';

  // JSON-LD with TechArticle, BreadcrumbList, and FAQPage
  const faqEntities = faqList.map(item => `          {
            "@type": "Question",
            "name": "${item.q.replace(/"/g, '\\"')}",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "${item.a.replace(/"/g, '\\"')}"
            }
          }`).join(',\n');

  const faqSchemaGraph = faqList.length > 0 ? `,
      {
        "@type": "FAQPage",
        "@id": "${canonicalUrl}#faq",
        "mainEntity": [
${faqEntities}
        ]
      }` : '';

  const jsonLd = `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "${canonicalUrl}#article",
        "url": "${canonicalUrl}",
        "headline": "${meta.title.replace(/"/g, '\\"')}",
        "name": "${data.name}",
        "description": "${description.replace(/"/g, '\\"')}",
        "articleSection": "Data Structures & Algorithms",
        "inLanguage": "en",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.sortinglab.in/#website",
          "url": "https://www.sortinglab.in/",
          "name": "SortingLab"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "${canonicalUrl}#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.sortinglab.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Algorithms",
            "item": "https://www.sortinglab.in/algorithms/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "${data.name}",
            "item": "${canonicalUrl}"
          }
        ]
      }${faqSchemaGraph}
    ]
  }
  </script>`;

  // Pre-render editorial learning content
  const eduContentHtml = `
      <!-- 1. Algorithm Overview & How It Works -->
      <section id="overview-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Algorithm Overview & How It Works</h2>
        <p class="editorial-prose">${edu.intro || ''}</p>
        <p class="editorial-prose">${edu.howItWorks || ''}</p>
      </section>

      <!-- 2. Step-by-Step Execution Walkthrough -->
      <section id="walkthrough-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Step-by-Step Execution Walkthrough</h2>
        <ol class="editorial-list">
          ${(edu.stepByStep || []).map(step => `<li>${step}</li>`).join('\n          ')}
        </ol>
      </section>

      <!-- 3. Pseudocode Reference -->
      <section id="pseudocode-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Pseudocode Reference</h2>
        <div class="editorial-code-box">
          <div class="editorial-code-header">
            <span>Algorithmic Pseudocode</span>
            <span class="editorial-code-badge">Formal Logic</span>
          </div>
          <pre class="editorial-code-pre"><code>${escapeHTML(edu.pseudocode || '')}</code></pre>
        </div>
      </section>

      <!-- 4. Trade-offs & Engineering Considerations -->
      <section id="tradeoffs-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">4</span> Trade-offs & Engineering Considerations</h2>
        <div class="editorial-tradeoffs-grid">
          <div class="tradeoff-col tradeoff-pros">
            <h3 class="tradeoff-title">✓ Advantages</h3>
            <ul class="editorial-list">
              ${(edu.advantages || []).map(adv => `<li>${adv}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="tradeoff-col tradeoff-cons">
            <h3 class="tradeoff-title">✕ Disadvantages</h3>
            <ul class="editorial-list">
              ${(edu.disadvantages || []).map(dis => `<li>${dis}</li>`).join('\n              ')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 5. Real-World Applications & When To Use -->
      <section id="applications-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">5</span> When Should You Use ${data.name}?</h2>
        <ul class="editorial-list">
          ${(edu.whenToUse || []).map(use => `<li>${use}</li>`).join('\n          ')}
        </ul>
      </section>

      <!-- 6. Common Pitfalls -->
      <section id="pitfalls-section" class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">6</span> Common Pitfalls & Edge Cases</h2>
        <ul class="editorial-list">
          ${(edu.commonMistakes || []).map(m => `<li>${m}</li>`).join('\n          ')}
        </ul>
      </section>
${faqHtml}
${relatedHtml}
  `;

  let customHtml = templateHtml
    .replaceAll('__ALGO_TITLE__', title)
    .replaceAll('__ALGO_DESCRIPTION__', description)
    .replaceAll('__ALGO_CANONICAL__', canonicalUrl)
    .replaceAll('__ALGO_NAME__', data.name)
    .replaceAll('__ALGO_DESC__', data.shortDesc)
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
    // Pre-render code in Java
    .replace('<code id="code-display" class="language-java"><!-- Populated dynamically --></code>', `<code id="code-display" class="language-java">${escapeHTML(edu.javaCode || '')}</code>`)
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
            <span>Explore</span>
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
