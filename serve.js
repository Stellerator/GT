// Kleiner Testserver für docs/  (node serve.js [port])  – verhält sich wie GitHub Pages (Cache 10 min)
const http = require('http'), fs = require('fs'), path = require('path');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf' };
function start(port, dir) {
  const root = dir || path.join(__dirname, 'docs');
  return http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
    fs.createReadStream(f).pipe(res);
  }).listen(port, '127.0.0.1');
}
module.exports = { start };
if (require.main === module) { const port = +process.argv[2] || 8099; start(port); console.log('http://127.0.0.1:' + port + '/'); }
