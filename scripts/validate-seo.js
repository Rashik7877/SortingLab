import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const EXPECTED_URLS = [
  'https://www.sortinglab.in/',
  'https://www.sortinglab.in/algorithms/',
  'https://www.sortinglab.in/algorithms/bubble-sort/',
  'https://www.sortinglab.in/algorithms/selection-sort/',
  'https://www.sortinglab.in/algorithms/insertion-sort/',
  'https://www.sortinglab.in/algorithms/merge-sort/',
  'https://www.sortinglab.in/algorithms/quick-sort/',
  'https://www.sortinglab.in/algorithms/heap-sort/',
  'https://www.sortinglab.in/algorithms/shell-sort/',
  'https://www.sortinglab.in/algorithms/counting-sort/',
  'https://www.sortinglab.in/algorithms/radix-sort/',
  'https://www.sortinglab.in/algorithms/bucket-sort/',
  'https://www.sortinglab.in/algorithms/cocktail-sort/',
  'https://www.sortinglab.in/algorithms/tim-sort/',
  'https://www.sortinglab.in/compare/',
  'https://www.sortinglab.in/learn/'
];

const ROUTE_FILE_MAP = {
  'https://www.sortinglab.in/': 'index.html',
  'https://www.sortinglab.in/algorithms/': 'algorithms/index.html',
  'https://www.sortinglab.in/algorithms/bubble-sort/': 'algorithms/bubble-sort/index.html',
  'https://www.sortinglab.in/algorithms/selection-sort/': 'algorithms/selection-sort/index.html',
  'https://www.sortinglab.in/algorithms/insertion-sort/': 'algorithms/insertion-sort/index.html',
  'https://www.sortinglab.in/algorithms/merge-sort/': 'algorithms/merge-sort/index.html',
  'https://www.sortinglab.in/algorithms/quick-sort/': 'algorithms/quick-sort/index.html',
  'https://www.sortinglab.in/algorithms/heap-sort/': 'algorithms/heap-sort/index.html',
  'https://www.sortinglab.in/algorithms/shell-sort/': 'algorithms/shell-sort/index.html',
  'https://www.sortinglab.in/algorithms/counting-sort/': 'algorithms/counting-sort/index.html',
  'https://www.sortinglab.in/algorithms/radix-sort/': 'algorithms/radix-sort/index.html',
  'https://www.sortinglab.in/algorithms/bucket-sort/': 'algorithms/bucket-sort/index.html',
  'https://www.sortinglab.in/algorithms/cocktail-sort/': 'algorithms/cocktail-sort/index.html',
  'https://www.sortinglab.in/algorithms/tim-sort/': 'algorithms/tim-sort/index.html',
  'https://www.sortinglab.in/compare/': 'compare/index.html',
  'https://www.sortinglab.in/learn/': 'learn/index.html'
};

let errors = [];

// 1. Verify robots.txt
console.log('--- Checking robots.txt ---');
const robotsPath = path.join(rootDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('robots.txt not found');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes('User-agent: *')) errors.push('robots.txt missing User-agent: *');
  if (!robots.includes('Allow: /')) errors.push('robots.txt missing Allow: /');
  if (!robots.includes('Sitemap: https://www.sortinglab.in/sitemap.xml')) errors.push('robots.txt missing Sitemap directive');
  console.log('✓ robots.txt verified');
}

// 2. Verify sitemap.xml
console.log('--- Checking sitemap.xml ---');
const sitemapPath = path.join(rootDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('sitemap.xml not found');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    errors.push('sitemap.xml missing XML declaration');
  }
  const locMatches = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  if (locMatches.length !== EXPECTED_URLS.length) {
    errors.push(`sitemap.xml URL count mismatch: expected ${EXPECTED_URLS.length}, got ${locMatches.length}`);
  }
  for (const url of EXPECTED_URLS) {
    if (!locMatches.includes(url)) {
      errors.push(`sitemap.xml missing URL: ${url}`);
    }
  }
  console.log(`✓ sitemap.xml verified (${locMatches.length} URLs)`);
}

// 3. Verify HTML pages
console.log('--- Checking HTML Pages SEO & JSON-LD ---');
const titles = new Set();
const descriptions = new Set();

for (const [url, relativeFile] of Object.entries(ROUTE_FILE_MAP)) {
  const filePath = path.join(rootDir, relativeFile);
  if (!fs.existsSync(filePath)) {
    errors.push(`File missing for ${url}: ${relativeFile}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');

  // Title
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${relativeFile} missing <title>`);
  } else {
    const title = titleMatch[1].trim();
    if (titles.has(title)) {
      errors.push(`Duplicate title: "${title}" in ${relativeFile}`);
    }
    titles.add(title);
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${relativeFile} missing meta description`);
  } else {
    const desc = descMatch[1].trim();
    if (descriptions.has(desc)) {
      errors.push(`Duplicate meta description: "${desc}" in ${relativeFile}`);
    }
    descriptions.add(desc);
  }

  // Canonical
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/);
  if (!canonicalMatch) {
    errors.push(`${relativeFile} missing canonical link`);
  } else if (canonicalMatch[1] !== url) {
    errors.push(`${relativeFile} canonical mismatch: expected ${url}, got ${canonicalMatch[1]}`);
  }

  // Open Graph
  if (!html.includes('property="og:title"') && !html.includes('property=\'og:title\'')) {
    errors.push(`${relativeFile} missing og:title`);
  }
  if (!html.includes('property="og:description"') && !html.includes('property=\'og:description\'')) {
    errors.push(`${relativeFile} missing og:description`);
  }
  if (!html.includes('property="og:url"') && !html.includes('property=\'og:url\'')) {
    errors.push(`${relativeFile} missing og:url`);
  }
  if (!html.includes('property="og:image"') && !html.includes('property=\'og:image\'')) {
    errors.push(`${relativeFile} missing og:image`);
  }

  // Twitter
  if (!html.includes('name="twitter:card"')) {
    errors.push(`${relativeFile} missing twitter:card`);
  }

  // JSON-LD validation
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jsonLdMatch) {
    errors.push(`${relativeFile} missing JSON-LD structured data`);
  } else {
    try {
      const parsed = JSON.parse(jsonLdMatch[1].trim());
      if (!parsed['@context'] || (!parsed['@type'] && !parsed['@graph'])) {
        errors.push(`${relativeFile} invalid JSON-LD schema structure`);
      }
    } catch (e) {
      errors.push(`${relativeFile} invalid JSON in JSON-LD script: ${e.message}`);
    }
  }

  console.log(`✓ ${relativeFile} verified`);
}

if (errors.length > 0) {
  console.error('\n❌ SEO Validation Errors Found:');
  for (const err of errors) console.error('  - ' + err);
  process.exit(1);
} else {
  console.log('\n🎉 ALL SEO VALIDATIONS PASSED! ZERO ERRORS FOUND.');
}
