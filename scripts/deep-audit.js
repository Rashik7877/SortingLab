import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const files = [
  'index.html',
  'algorithms/index.html',
  'algorithms/bubble-sort/index.html',
  'algorithms/selection-sort/index.html',
  'algorithms/insertion-sort/index.html',
  'algorithms/merge-sort/index.html',
  'algorithms/quick-sort/index.html',
  'algorithms/heap-sort/index.html',
  'algorithms/shell-sort/index.html',
  'algorithms/counting-sort/index.html',
  'algorithms/radix-sort/index.html',
  'algorithms/bucket-sort/index.html',
  'algorithms/cocktail-sort/index.html',
  'algorithms/tim-sort/index.html',
  'compare/index.html',
  'learn/index.html'
];

const audit = {};
const allLinks = [];

for (const relFile of files) {
  const filePath = path.join(rootDir, relFile);
  const content = fs.readFileSync(filePath, 'utf8');

  const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;

  const descMatch = content.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i);
  const metaDesc = descMatch ? descMatch[1].trim() : null;

  const canonicalMatch = content.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([\s\S]*?)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : null;

  const robotsMatch = content.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([\s\S]*?)["']/i);
  const robots = robotsMatch ? robotsMatch[1].trim() : null;

  const ogTitleMatch = content.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([\s\S]*?)["']/i);
  const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : null;

  const ogDescMatch = content.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([\s\S]*?)["']/i);
  const ogDesc = ogDescMatch ? ogDescMatch[1].trim() : null;

  const ogImageMatch = content.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([\s\S]*?)["']/i);
  const ogImage = ogImageMatch ? ogImageMatch[1].trim() : null;

  const twitterCardMatch = content.match(/<meta[^>]*name=["']twitter:card["'][^>]*content=["']([\s\S]*?)["']/i);
  const twitterCard = twitterCardMatch ? twitterCardMatch[1].trim() : null;

  const h1s = [...content.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h2s = [...content.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h3s = [...content.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());

  const imgs = [...content.matchAll(/<img([^>]*)>/gi)].map(m => {
    const attrs = m[1];
    const src = (attrs.match(/src=["'](.*?)["']/) || [])[1];
    const alt = (attrs.match(/alt=["'](.*?)["']/) || [])[1];
    const width = (attrs.match(/width=["'](.*?)["']/) || [])[1];
    const height = (attrs.match(/height=["'](.*?)["']/) || [])[1];
    const loading = (attrs.match(/loading=["'](.*?)["']/) || [])[1];
    return { src, alt: alt !== undefined ? alt : null, width, height, loading };
  });

  const links = [...content.matchAll(/<a\s+[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => {
    const href = m[1].trim();
    const text = m[2].replace(/<[^>]+>/g, '').trim();
    return { href, text, sourceFile: relFile };
  });
  allLinks.push(...links);

  const jsonLdScripts = [...content.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)].map(m => {
    try {
      return JSON.parse(m[1].trim());
    } catch (e) {
      return { parseError: e.message };
    }
  });

  const langMatch = content.match(/<html[^>]*lang=["'](.*?)["']/i);
  const lang = langMatch ? langMatch[1] : null;

  const viewportMatch = content.match(/<meta[^>]*name=["']viewport["'][^>]*content=["'](.*?)["']/i);
  const viewport = viewportMatch ? viewportMatch[1] : null;

  const charsetMatch = content.match(/<meta[^>]*charset=["'](.*?)["']/i);
  const charset = charsetMatch ? charsetMatch[1] : null;

  const hasGA = content.includes('googletagmanager.com') || content.includes('google-analytics.com') || /G-[A-Z0-9]+/i.test(content);

  audit[relFile] = {
    title,
    titleLength: title ? title.length : 0,
    metaDesc,
    descLength: metaDesc ? metaDesc.length : 0,
    canonical,
    robots,
    ogTitle,
    ogDesc,
    ogImage,
    twitterCard,
    h1s,
    h2s: h2s.slice(0, 5), // preview first 5
    h2Count: h2s.length,
    h3Count: h3s.length,
    imgs,
    internalLinksCount: links.filter(l => !l.href.startsWith('http') && !l.href.startsWith('#')).length,
    jsonLdCount: jsonLdScripts.length,
    jsonLdTypes: jsonLdScripts.flatMap(s => s['@graph'] ? s['@graph'].map(g => g['@type']) : [s['@type']]),
    lang,
    viewport,
    charset,
    hasGA
  };
}

console.log('=== AUDIT RESULTS BY PAGE ===');
for (const [file, data] of Object.entries(audit)) {
  console.log(`\n📄 [${file}]`);
  console.log(`  Title (${data.titleLength} chars): "${data.title}"`);
  console.log(`  Desc (${data.descLength} chars): "${data.metaDesc}"`);
  console.log(`  Canonical: ${data.canonical}`);
  console.log(`  Robots: ${data.robots || 'None (Defaults to index, follow)'}`);
  console.log(`  H1 (${data.h1s.length}): ${JSON.stringify(data.h1s)}`);
  console.log(`  H2 count: ${data.h2Count}, H3 count: ${data.h3Count}`);
  console.log(`  Images (${data.imgs.length}): ${JSON.stringify(data.imgs)}`);
  console.log(`  JSON-LD Schemas: ${JSON.stringify(data.jsonLdTypes)}`);
  console.log(`  Google Analytics: ${data.hasGA ? 'Detected' : 'NOT DETECTED'}`);
}

// Check internal links validity
console.log('\n=== CHECKING INTERNAL LINKS ===');
const brokenLinks = [];
for (const link of allLinks) {
  if (link.href.startsWith('http') || link.href.startsWith('mailto:') || link.href.startsWith('#') || link.href.startsWith('javascript:')) {
    continue;
  }
  let target = link.href.split('#')[0].split('?')[0];
  if (!target) continue;
  if (target.startsWith('/')) target = target.slice(1);
  
  let resolvedFile = null;
  if (target === '') {
    resolvedFile = 'index.html';
  } else if (target.endsWith('/')) {
    resolvedFile = path.join(target, 'index.html');
  } else if (fs.existsSync(path.join(rootDir, target))) {
    resolvedFile = target;
  } else if (fs.existsSync(path.join(rootDir, target + '.html'))) {
    resolvedFile = target + '.html';
  } else if (fs.existsSync(path.join(rootDir, target, 'index.html'))) {
    resolvedFile = path.join(target, 'index.html');
  }

  if (!resolvedFile || !fs.existsSync(path.join(rootDir, resolvedFile))) {
    brokenLinks.push({ from: link.sourceFile, href: link.href, text: link.text });
  }
}

if (brokenLinks.length > 0) {
  console.error(`Found ${brokenLinks.length} broken internal links:`, brokenLinks);
} else {
  console.log(`✓ All ${allLinks.length} internal links resolved successfully!`);
}
