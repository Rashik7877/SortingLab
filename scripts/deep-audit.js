import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllIndexableRoutes } from './routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const files = getAllIndexableRoutes().map(r => r.file);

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

  const h1s = [...content.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h2s = [...content.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const h3s = [...content.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());

  const mainContent = (content.match(/<main[\s\S]*?<\/main>/i) || [''])[0];
  const plainWords = mainContent
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean).length;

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

  audit[relFile] = {
    title,
    titleLength: title ? title.length : 0,
    metaDesc,
    descLength: metaDesc ? metaDesc.length : 0,
    canonical,
    robots,
    h1s,
    h2Count: h2s.length,
    h3Count: h3s.length,
    mainWords: plainWords,
    internalLinksCount: links.filter(l => !l.href.startsWith('http') && !l.href.startsWith('#')).length,
    jsonLdTypes: jsonLdScripts.flatMap(s => s['@graph'] ? s['@graph'].flatMap(g => Array.isArray(g['@type']) ? g['@type'] : [g['@type']]) : [s['@type']])
  };
}

console.log('=== AUDIT RESULTS BY PAGE ===');
for (const [file, data] of Object.entries(audit)) {
  console.log(`\n📄 [${file}]`);
  console.log(`  Title (${data.titleLength} chars): "${data.title}"`);
  console.log(`  Desc (${data.descLength} chars): "${data.metaDesc}"`);
  console.log(`  Canonical: ${data.canonical}`);
  console.log(`  Robots: ${data.robots || 'None'}`);
  console.log(`  H1 (${data.h1s.length}): ${JSON.stringify(data.h1s)} | H2: ${data.h2Count} | H3: ${data.h3Count} | Words: ${data.mainWords}`);
  console.log(`  Internal links: ${data.internalLinksCount} | JSON-LD: ${JSON.stringify(data.jsonLdTypes)}`);
}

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
  process.exit(1);
} else {
  console.log(`✓ All ${allLinks.length} internal links resolved successfully!`);
}
