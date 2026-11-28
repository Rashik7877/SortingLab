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

  // Pre-customize title and description in the HTML shell
  let customHtml = templateHtml
    .replace('<title>Algorithm Visualizer — SortingLab</title>', `<title>${data.name} — Interactive Visualization & Guide | SortingLab</title>`)
    .replace(
      'content="Interactive sorting algorithm visualization, step-by-step operation explanations, live statistics, and educational reference on SortingLab."',
      `content="Master ${data.name} with step-by-step interactive animations, exact operation counters, complexity analysis, and verified Java implementation on SortingLab."`
    )
    .replace('<h1 id="page-algo-title" class="algo-page-title">Loading...</h1>', `<h1 id="page-algo-title" class="algo-page-title">${data.name}</h1>`)
    .replace('<p id="page-algo-desc" class="algo-page-desc"></p>', `<p id="page-algo-desc" class="algo-page-desc">${data.shortDesc}</p>`)
    .replace('<span id="breadcrumb-current-algo" style="color: var(--text-primary);">Visualizer</span>', `<span id="breadcrumb-current-algo" style="color: var(--text-primary);">${data.name}</span>`);

  const destPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(destPath, customHtml, 'utf8');
  console.log(`Generated: algorithms/${slug}/index.html`);
}

console.log('All 12 algorithm routes generated successfully.');
