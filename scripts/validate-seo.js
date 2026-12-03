import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllIndexableRoutes } from './routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const ROUTES = getAllIndexableRoutes();
const EXPECTED_URLS = ROUTES.map(r => r.url);

let errors = [];

// 1. Verify robots.txt
console.log('--- Checking robots.txt ---');
const robotsPath = path.join(rootDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('robots.txt not found');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  for (const agent of ['User-agent: Googlebot', 'User-agent: OAI-SearchBot', 'User-agent: ChatGPT-User', 'User-agent: GPTBot', 'User-agent: *']) {
    if (!robots.includes(agent)) errors.push(`robots.txt missing ${agent}`);
  }
  if (!robots.includes('Allow: /')) errors.push('robots.txt missing Allow: /');
  if (!robots.includes('Sitemap: https://www.sortinglab.in/sitemap.xml')) errors.push('robots.txt missing Sitemap directive');
  console.log('✓ robots.txt verified');
}

// 2. Verify llms.txt
console.log('--- Checking llms.txt ---');
const llmsPath = path.join(rootDir, 'llms.txt');
if (!fs.existsSync(llmsPath)) {
  errors.push('llms.txt not found');
} else {
  const llms = fs.readFileSync(llmsPath, 'utf8');
  if (!llms.includes('https://www.sortinglab.in/')) errors.push('llms.txt missing canonical domain');
  if (!llms.includes('NatureView')) errors.push('llms.txt missing NatureView explanation');
  console.log('✓ llms.txt verified');
}

// 3. Verify 404.html
console.log('--- Checking 404.html ---');
const notFoundPath = path.join(rootDir, '404.html');
if (!fs.existsSync(notFoundPath)) {
  errors.push('404.html not found');
} else {
  const nf = fs.readFileSync(notFoundPath, 'utf8');
  if (!/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(nf)) {
    errors.push('404.html missing noindex directive');
  }
  console.log('✓ 404.html verified');
}

// 4. Verify sitemap.xml
console.log('--- Checking sitemap.xml ---');
const sitemapPath = path.join(rootDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('sitemap.xml not found');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    errors.push('sitemap.xml missing XML declaration');
  }
  if (!sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') || !sitemap.includes('</urlset>')) {
    errors.push('sitemap.xml invalid <urlset> root wrapper');
  }
  const locMatches = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const uniqueLocs = new Set(locMatches);
  if (uniqueLocs.size !== locMatches.length) {
    errors.push('sitemap.xml contains duplicate <loc> entries');
  }
  if (locMatches.length !== EXPECTED_URLS.length) {
    errors.push(`sitemap.xml URL count mismatch: expected ${EXPECTED_URLS.length}, got ${locMatches.length}`);
  }
  for (const url of EXPECTED_URLS) {
    if (!locMatches.includes(url)) {
      errors.push(`sitemap.xml missing URL: ${url}`);
    }
  }
  if (sitemap.includes('404.html') || sitemap.includes('template.html')) {
    errors.push('sitemap.xml contains non-indexable internal/error page');
  }
  console.log(`✓ sitemap.xml verified (${locMatches.length} URLs)`);
}

// 5. Verify HTML pages
console.log('--- Checking HTML Pages SEO & JSON-LD ---');
const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();

for (const route of ROUTES) {
  const { url, file: relativeFile } = route;
  const filePath = path.join(rootDir, relativeFile);
  if (!fs.existsSync(filePath)) {
    errors.push(`File missing for ${url}: ${relativeFile}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');

  // Robots noindex check
  if (/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    errors.push(`${relativeFile} contains accidental noindex directive`);
  }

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

  // Canonical (exactly 1, matching expected canonical URL)
  const canonicalMatches = [...html.matchAll(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/g)];
  if (canonicalMatches.length !== 1) {
    errors.push(`${relativeFile} expected 1 canonical link, got ${canonicalMatches.length}`);
  } else {
    const can = canonicalMatches[0][1];
    if (can !== url) {
      errors.push(`${relativeFile} canonical mismatch: expected ${url}, got ${can}`);
    }
    if (canonicals.has(can)) {
      errors.push(`Duplicate canonical across pages: ${can}`);
    }
    canonicals.add(can);
  }

  // Single H1
  const h1Matches = [...html.matchAll(/<h1[^>]*>[\s\S]*?<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${relativeFile} expected 1 <h1>, got ${h1Matches.length}`);
  }

  // Open Graph & Twitter
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image']) {
    if (!html.includes(`property="${prop}"`) && !html.includes(`property='${prop}'`)) {
      errors.push(`${relativeFile} missing ${prop}`);
    }
  }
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
      if (jsonLdMatch[1].includes('EducationalWebPage')) {
        errors.push(`${relativeFile} uses invalid Schema.org type EducationalWebPage`);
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
  console.log(`\n🎉 ALL SEO VALIDATIONS PASSED ACROSS ${ROUTES.length} PAGES! ZERO ERRORS FOUND.`);
}
