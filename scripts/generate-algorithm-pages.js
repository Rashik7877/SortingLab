import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COMPLEXITY_DATA, ALGORITHM_ORDER, getAlgorithmNav } from '../assets/js/complexity.js';
import { EDUCATIONAL_CONTENT } from '../assets/js/educational.js';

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
    .replace(/'/g, '&#39;');
}

const templatePath = path.join(rootDir, 'algorithms', 'template.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

// 1. Generate All 12 Algorithm Pages with Pre-rendered SEO Content
for (const slug of ALGORITHM_ORDER) {
  const algoId = slug.replace('-sort', '');
  const data = COMPLEXITY_DATA[algoId];
  const edu = EDUCATIONAL_CONTENT[algoId] || {};
  const nav = getAlgorithmNav(slug);
  if (!data) continue;

  const targetDir = path.join(rootDir, 'algorithms', slug);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const title = `${data.name} — Interactive Visualization & Complexity Guide | SortingLab`;
  const description = `Master ${data.name} with step-by-step interactive animations, exact operation counters, complexity analysis, and verified Java implementation on SortingLab.`;
  const canonicalUrl = `https://www.sortinglab.in/algorithms/${slug}/`;

  const jsonLd = `<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "${canonicalUrl}#article",
        "url": "${canonicalUrl}",
        "headline": "${data.name} — Interactive Visualization & Complexity Guide",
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
      }
    ]
  }
  </script>`;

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

  // Pre-render complexity notes
  const compNotesHtml = `
        <div class="comp-desc-item">
          <strong>Best Case (${data.timeBest}):</strong> <span>${data.bestCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Average Case (${data.timeAverage}):</strong> <span>${data.averageCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Worst Case (${data.timeWorst}):</strong> <span>${data.worstCaseDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Space Overhead (${data.spaceComplexity}):</strong> <span>${data.spaceDesc}</span>
        </div>
        <div class="comp-desc-item">
          <strong>Theoretical Assumptions:</strong> <span>${data.assumptions}</span>
        </div>
  `;

  // Pre-render educational content
  const eduContentHtml = `
      <!-- 1. What is this algorithm? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">1</span> What is ${data.name}?</h3>
        <p class="learn-text">${edu.intro || ''}</p>
      </article>

      <!-- 2. How does it work? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">2</span> How Does it Work?</h3>
        <p class="learn-text">${edu.howItWorks || ''}</p>
      </article>

      <!-- 3. Step-by-Step Working Example -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">3</span> Step-by-Step Execution</h3>
        <ol class="learn-ordered-list">
          ${(edu.stepByStep || []).map(step => `<li>${step}</li>`).join('\n          ')}
        </ol>
      </article>

      <!-- 4. Pseudocode -->
      <article class="learn-article code-article">
        <div class="code-card-header">
          <span>4. Pseudocode Reference</span>
        </div>
        <pre class="code-block"><code>${escapeHTML(edu.pseudocode || '')}</code></pre>
      </article>

      <!-- 5. Verified Java Implementation -->
      <article class="learn-article code-article">
        <div class="code-card-header">
          <span>5. Verified Java Implementation</span>
          <span class="code-badge">Production Reference</span>
        </div>
        <pre class="code-block"><code class="language-java">${escapeHTML(edu.javaCode || '')}</code></pre>
      </article>

      <!-- 6 & 7. Advantages & Disadvantages -->
      <div class="learn-two-col">
        <article class="learn-article card-pro">
          <h3 class="learn-heading">6. Advantages</h3>
          <ul class="learn-bullet-list">
            ${(edu.advantages || []).map(adv => `<li>${adv}</li>`).join('\n            ')}
          </ul>
        </article>

        <article class="learn-article card-con">
          <h3 class="learn-heading">7. Disadvantages</h3>
          <ul class="learn-bullet-list">
            ${(edu.disadvantages || []).map(dis => `<li>${dis}</li>`).join('\n            ')}
          </ul>
        </article>
      </div>

      <!-- 8. When should you use it? -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">8</span> When Should You Use ${data.name}?</h3>
        <ul class="learn-bullet-list">
          ${(edu.whenToUse || []).map(use => `<li>${use}</li>`).join('\n          ')}
        </ul>
      </article>

      <!-- 9. Common Mistakes -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">9</span> Common Pitfalls & Mistakes</h3>
        <ul class="learn-bullet-list">
          ${(edu.commonMistakes || []).map(m => `<li>${m}</li>`).join('\n          ')}
        </ul>
      </article>

      <!-- 10. Frequently Asked Questions -->
      <article class="learn-article">
        <h3 class="learn-heading"><span class="step-num">10</span> Interview & Exam Questions</h3>
        <div class="faq-list">
          ${(edu.interviewQuestions || []).map(faq => `
            <div class="faq-item">
              <div class="faq-question">Q: ${faq.q}</div>
              <div class="faq-answer">A: ${faq.a}</div>
            </div>
          `).join('\n          ')}
        </div>
      </article>
  `;

  let customHtml = templateHtml
    .replaceAll('__ALGO_TITLE__', title)
    .replaceAll('__ALGO_DESCRIPTION__', description)
    .replaceAll('__ALGO_CANONICAL__', canonicalUrl)
    .replaceAll('__ALGO_NAME__', data.name)
    .replace('__ALGO_JSON_LD__', jsonLd)
    .replace('<h1 id="page-algo-title" class="algo-page-title">Loading...</h1>', `<h1 id="page-algo-title" class="algo-page-title">${data.name}</h1>`)
    .replace('<p id="page-algo-desc" class="algo-page-desc"></p>', `<p id="page-algo-desc" class="algo-page-desc">${data.shortDesc}</p>`)
    .replace('<span id="breadcrumb-current-algo" style="color: var(--text-primary);">Visualizer</span>', `<span id="breadcrumb-current-algo" style="color: var(--text-primary);">${data.name}</span>`)
    // Static Badges
    .replace('<span id="badge-category" class="badge">Category</span>', `<span id="badge-category" class="badge">${data.category}</span>`)
    .replace('<span id="badge-difficulty" class="badge difficulty-easy">Easy</span>', `<span id="badge-difficulty" class="badge difficulty-${data.difficulty.toLowerCase()}">${data.difficulty}</span>`)
    .replace('<span id="badge-stability" class="badge stable-yes">Stable</span>', `<span id="badge-stability" class="badge ${data.stable ? 'stable-yes' : 'stable-no'}">${data.stable ? 'Stable' : 'Unstable'}</span>`)
    .replace('<span id="badge-inplace" class="badge">In-Place</span>', `<span id="badge-inplace" class="badge">${data.inPlace ? 'In-Place' : 'Out-of-Place'}</span>`)
    .replace('<span id="badge-time" class="badge">Avg: O(n log n)</span>', `<span id="badge-time" class="badge">Avg: ${data.timeAverage}</span>`)
    .replace('<span id="badge-space" class="badge">Space: O(1)</span>', `<span id="badge-space" class="badge">Space: ${data.spaceComplexity}</span>`)
    // Static Complexity values
    .replace('<span id="comp-best" class="comp-card-val green">O(n)</span>', `<span id="comp-best" class="comp-card-val green">${data.timeBest}</span>`)
    .replace('<span id="comp-avg" class="comp-card-val yellow">O(n²)</span>', `<span id="comp-avg" class="comp-card-val yellow">${data.timeAverage}</span>`)
    .replace('<span id="comp-worst" class="comp-card-val">O(n²)</span>', `<span id="comp-worst" class="comp-card-val">${data.timeWorst}</span>`)
    .replace('<span id="comp-space" class="comp-card-val">O(1)</span>', `<span id="comp-space" class="comp-card-val">${data.spaceComplexity}</span>`)
    .replace('<span id="comp-stable" class="prop-value">Yes</span>', `<span id="comp-stable" class="prop-value">${data.stable ? 'Yes' : 'No'}</span>`)
    .replace('<span id="comp-inplace" class="prop-value">Yes</span>', `<span id="comp-inplace" class="prop-value">${data.inPlace ? 'Yes' : 'No'}</span>`)
    .replace('<span id="comp-adaptive" class="prop-value">Yes</span>', `<span id="comp-adaptive" class="prop-value">${data.adaptive ? 'Yes' : 'No'}</span>`)
    // Pre-rendered Notes, Educational content, and Prev/Next nav
    .replace('<div id="comp-notes" class="complexity-notes">\n        <!-- Populated dynamically -->\n      </div>', `<div id="comp-notes" class="complexity-notes">${compNotesHtml}\n      </div>`)
    .replace('<div id="learning-content-container">\n        <!-- Populated dynamically -->\n      </div>', `<div id="learning-content-container">${eduContentHtml}\n      </div>`)
    .replace('<nav id="algorithm-prev-next-nav" class="prev-next-nav-bar" aria-label="Algorithm sequence navigation">\n      <!-- Populated dynamically -->\n    </nav>', `<nav id="algorithm-prev-next-nav" class="prev-next-nav-bar" aria-label="Algorithm sequence navigation">${prevNextHtml}\n    </nav>`);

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
          <span class="badge difficulty-${data.difficulty.toLowerCase()}">${data.difficulty}</span>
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

const directoryGridRegex = /<div id="directory-cards-grid" class="directory-grid">[\s\S]*?<\/div>/;
if (directoryGridRegex.test(directoryHtml)) {
  directoryHtml = directoryHtml.replace(
    directoryGridRegex,
    `<div id="directory-cards-grid" class="directory-grid">\n${directoryCardsHtml}\n    </div>`
  );
  fs.writeFileSync(directoryIndexPath, directoryHtml, 'utf8');
  console.log('Updated: algorithms/index.html with 12 pre-rendered static directory cards.');
}

console.log('All algorithm pages and directory cards pre-rendered successfully.');
