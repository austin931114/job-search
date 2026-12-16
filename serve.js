// Serves the practice pages to other devices on the same Wi-Fi, such as an iPad.
//
//   node serve.js          serves on port 8080
//   node serve.js 8081     serves on another port
//
// It prints the address to open on the other device. Press Ctrl+C to stop it.
// While it runs, anyone on the same network can open the pages, so use it on a network you trust.
// It only reads the top-level index.html, the site folder, and the redirect pages left in the old
// track folders listed in OLD. Everything else (.git, serve.js, README.md, research, private) is 404.
// It needs no packages.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = __dirname;
// The site, and the old one-role track folders, which now hold only pages that redirect into the site.
const SITE = 'site';
const OLD = ['aws-support-prep', 'pm-prep', 'analyst-prep', 'solutions-prep', 'data-ai-prep', 'datacenter-ops-prep', 'technician-prep'];
const port = Number(process.argv[2]) || Number(process.env.PORT) || 8080; // Windows reserves some ports, such as 8000 on this computer
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};
// Windows device names such as CON or NUL are never files.
const DEVICE = /^(con|prn|aux|nul|com\d|lpt\d)(\..*)?$/i;

function send(res, code, text) {
  res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
  res.end(text);
}

const seen = new Set();
const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch (e) { return send(res, 400, 'Bad request'); }
  if (rel.endsWith('/')) rel += 'index.html';
  const parts = rel.split(/[\\/]/).filter(Boolean);
  // No hidden files, no "..", no colons (Windows data streams), no device names, only the file types the pages use.
  if (rel.includes('\0') || parts.some((p) => p.startsWith('.') || p.includes(':') || DEVICE.test(p))) return send(res, 404, 'Not found');
  const file = path.join(root, ...parts);
  const type = TYPES[path.extname(file).toLowerCase()];
  // Only the landing page at the top, files inside the site folder, and the redirect pages of the old folders.
  const allowed = (parts.length === 1 && parts[0] === 'index.html') || (parts.length > 1 && parts[0] === SITE) ||
    (parts.length === 2 && OLD.indexOf(parts[0]) >= 0 && path.extname(parts[1]) === '.html');
  if (!type || !allowed || !file.startsWith(root + path.sep)) return send(res, 404, 'Not found');
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Not found');
    const who = req.socket.remoteAddress || '';
    if (!seen.has(who)) { seen.add(who); console.log('Connected: ' + who.replace(/^::ffff:/, '')); }
    // The browser checks each file on every load (no-cache) and gets a short 304 when it has not changed.
    const tag = '"' + st.size.toString(36) + '-' + Math.floor(st.mtimeMs).toString(36) + '"';
    if (req.headers['if-none-match'] === tag) { res.writeHead(304, { ETag: tag, 'Cache-Control': 'no-cache' }); return res.end(); }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, ETag: tag, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
});

server.on('error', (e) => {
  const busy = e.code === 'EADDRINUSE' || e.code === 'EACCES';
  console.error(busy ? 'Port ' + port + ' is in use or reserved by Windows. Try another one: node serve.js ' + (port + 1) : e.message);
  process.exit(1);
});

server.listen(port, '0.0.0.0', () => {
  const addrs = [];
  Object.values(os.networkInterfaces()).forEach((list) => (list || []).forEach((a) => {
    if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')) addrs.push(a.address);
  }));
  console.log('Serving ' + root);
  console.log('');
  console.log('On this computer:  http://localhost:' + port);
  if (addrs.length) addrs.forEach((a) => console.log('On your iPad:      http://' + a + ':' + port + '   (same Wi-Fi)'));
  else console.log('No network address found. Is Wi-Fi on?');
  console.log('');
  console.log('Anyone on this network can open the pages while this runs. Press Ctrl+C to stop.');
});
