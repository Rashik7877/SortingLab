import http from 'http';
import fs from 'fs';
import path from 'path';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const [rawPath, query] = req.url.split('?');
  const qs = query ? `?${query}` : '';

  // Mirror trailing-slash 301 redirect for directory routes without file extension
  if (rawPath !== '/' && !rawPath.endsWith('/') && !path.extname(rawPath)) {
    const dirIndex = path.join(process.cwd(), rawPath, 'index.html');
    if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
      res.writeHead(301, { Location: `${rawPath}/${qs}` });
      res.end();
      return;
    }
  }

  let p = rawPath;
  if (p.endsWith('/')) p += 'index.html';
  const full = path.join(process.cwd(), p);

  if (fs.existsSync(full) && fs.statSync(full).isFile()) {
    const ext = path.extname(full).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(full).pipe(res);
  } else {
    const notFoundPath = path.join(process.cwd(), '404.html');
    if (fs.existsSync(notFoundPath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  }
});

server.listen(PORT, () => {
  console.log(`Dev server running on http://localhost:${PORT}`);
});
