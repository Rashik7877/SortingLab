import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { getAllIndexableRoutes } from './routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getLastModDate(relFile) {
  const fullPath = path.join(rootDir, relFile);
  // Check if file has uncommitted modifications; if so use its file mtime, else use last git commit date
  try {
    const status = execSync(`git status --porcelain -- "${relFile}"`, { cwd: rootDir, encoding: 'utf8' }).trim();
    if (!status) {
      const gitDate = execSync(`git log -1 --format=%cs -- "${relFile}"`, { cwd: rootDir, encoding: 'utf8' }).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
        return gitDate;
      }
    }
  } catch {
    // Fall through to filesystem mtime
  }
  const stat = fs.statSync(fullPath);
  return stat.mtime.toISOString().split('T')[0];
}

export function generateSitemap() {
  const routes = getAllIndexableRoutes();
  const entries = [];

  for (const route of routes) {
    const fullPath = path.join(rootDir, route.file);
    if (!fs.existsSync(fullPath)) continue;

    const html = fs.readFileSync(fullPath, 'utf8');
    // Exclude any page with a noindex directive
    if (/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      continue;
    }

    const lastmod = getLastModDate(route.file);
    entries.push(`  <url>
    <loc>${escapeXml(route.url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;

  const outPath = path.join(rootDir, 'sitemap.xml');
  fs.writeFileSync(outPath, xml, 'utf8');
  console.log(`Generated sitemap.xml with ${entries.length} indexable canonical URLs.`);
  return entries.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  generateSitemap();
}
