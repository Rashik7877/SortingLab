import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COMPLEXITY_DATA, ALGORITHM_ORDER } from '../assets/js/complexity.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const templatePath = path.join(rootDir, 'algorithms', 'template.html');
const templateHtml = fs.readFileSync(templatePath, 'utf8');

for (const slug of ALGORITHM_ORDER) {
  const algoId = slug.replace('-sort', '');
  const data = COMPLEXITY_DATA[algoId];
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

  let customHtml = templateHtml
    .replaceAll('__ALGO_TITLE__', title)
    .replaceAll('__ALGO_DESCRIPTION__', description)
    .replaceAll('__ALGO_CANONICAL__', canonicalUrl)
    .replaceAll('__ALGO_NAME__', data.name)
    .replace('__ALGO_JSON_LD__', jsonLd)
    .replace('<h1 id="page-algo-title" class="algo-page-title">Loading...</h1>', `<h1 id="page-algo-title" class="algo-page-title">${data.name}</h1>`)
    .replace('<p id="page-algo-desc" class="algo-page-desc"></p>', `<p id="page-algo-desc" class="algo-page-desc">${data.shortDesc}</p>`)
    .replace('<span id="breadcrumb-current-algo" style="color: var(--text-primary);">Visualizer</span>', `<span id="breadcrumb-current-algo" style="color: var(--text-primary);">${data.name}</span>`);

  const destPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(destPath, customHtml, 'utf8');
  console.log(`Generated: algorithms/${slug}/index.html`);
}

console.log('All 12 algorithm routes generated successfully.');
