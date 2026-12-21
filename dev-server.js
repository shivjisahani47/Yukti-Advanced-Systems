// Lightweight zero-dependency development server for Yukti Advanced Systems
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jsx': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  // Clean URL support for legal pages
  const cleanReqPath = reqPath.replace(/\/+$/, '');
  if (cleanReqPath === '/privacy-policy') {
    reqPath = '/privacy-policy.html';
  } else if (cleanReqPath === '/terms-of-use') {
    reqPath = '/terms-of-use.html';
  }

  // Priority search locations: workspace root, public/, src/
  let filePath = path.join(__dirname, reqPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(__dirname, 'public', reqPath);
  }

  if (!fs.existsSync(filePath)) {
    // Single page app fallback to index.html if request is html/page navigation
    if (!path.extname(reqPath)) {
      filePath = path.join(__dirname, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found: ' + reqPath);
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 Server Error');
      return;
    }
    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`  YUKTI ADVANCED SYSTEMS DEFENSE PLATFORM SERVER`);
  console.log(`  Local URL: http://localhost:${PORT}`);
  console.log(`  Headquarters: Mumbai, Maharashtra, India`);
  console.log(`======================================================\n`);
});
