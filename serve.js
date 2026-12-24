// Serves the practice pages to other devices on the same Wi-Fi, such as an iPad.
//
//   node serve.js          serves on port 8080
//   node serve.js 8081     serves on another port
//
// It prints the address to open on the other device. Press Ctrl+C to stop it.
// While it runs, anyone on the same network can open the pages, so use it on a network you trust.
// It only reads the top-level index.html and the site folder. Everything else (.git, serve.js, README.md, research, private) is 404.
// The pages also send each answer to /api/answers, which appends it to private/answers.jsonl on this computer
// (git-ignored), so the laptop and an iPad share one record. GET /api/answers returns that log.
// GET /site/files?f=data/a.js,data/b.js gives many files of the site in one zipped answer, so that a page asks once and not 200 times.
// GET /api/host gives the address of this computer for other devices, for "Copy link" on a page that was opened with localhost.
// They send the plan, the stories and the drafts to /api/state the same way (site/sync.js), which keeps them in private/state.json. A
// text that another device replaced is kept in private/state-history.jsonl.
// POST /api/check checks one answer (check-answer.js): what was said, by Claude Code on this computer, or a query, on a database in memory.
// With RESTART=1 the server ends when this file or check-answer.js changes, so that a service such as launchd starts the new version.
// It needs no packages.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const zlib = require('zlib');
const crypto = require('crypto');
const check = require('./check-answer.js');

const root = __dirname;
const SITE = 'site';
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

// ---------------------------------------------------------------- answer log (POST and GET /api/answers)
// The pages send each answer here. One JSON line per answer is appended to private/answers.jsonl, which
// .gitignore keeps out of the public repository. Only this computer and devices on a private network may
// read or write the log, a request may carry at most 500 answers in 256 KB, and only known fields are kept.
const ANSWERS = process.env.ANSWERS_FILE || path.join(root, 'private', 'answers.jsonl');
const ROLES = ['support', 'pm', 'analyst', 'solutions', 'data-ai', 'dc-capacity', 'dc-tech', 'devops', 'bi-ae', 'all'];
// quiz: a question answered. say: an answer said out loud, with a rating (rate) and the key points covered (pts, of). term: a term
// marked in the terms self-test (rate). mark: a highlight (text, and the words before it) or an important question or topic, on or
// off (site/marks.js). The rest: exercises, the work-style run and stories.
const KINDS = ['quiz', 'say', 'term', 'scen', 'ws', 'ws-run', 'beh-choice', 'beh-story', 'mark'];
const CONF = ['sure', 'unsure', 'guess'], RATE = ['got', 'partly', 'missed'];
const MAX_BODY = 256 * 1024, MAX_ITEMS = 500;
// Field name -> check. Anything else in an entry is dropped.
const SHORT = (v) => typeof v === 'string' && v.length <= 80 && /^[A-Za-z0-9_.:,/# -]*$/.test(v); // # as in network#t-dns
const WORDS = (most) => (v) => typeof v === 'string' && v.length <= most && !/[\u0000-\u001f\u007f]/.test(v);
const NUM = (v) => typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1e7;
const FIELDS = {
  v: (v) => Number.isInteger(v) && v >= 1 && v <= 99,
  uid: (v) => typeof v === 'string' && /^[a-z0-9]{6,40}$/.test(v),
  at: (v) => typeof v === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(v),
  dev: (v) => typeof v === 'string' && /^[a-z0-9]{6,40}$/.test(v),
  role: (v) => ROLES.indexOf(v) >= 0,
  kind: (v) => KINDS.indexOf(v) >= 0,
  run: (v) => typeof v === 'string' && /^[a-z0-9]{6,40}$/.test(v),
  id: SHORT, topic: SHORT, type: SHORT, mode: SHORT, drill: SHORT,
  chosen: (v) => (Array.isArray(v) && v.length <= 20 && v.every((x) => Number.isInteger(x) && x >= 0 && x < 100)) || SHORT(v) || (Number.isInteger(v) && v >= 0 && v < 100),
  ok: (v) => typeof v === 'boolean', guess: (v) => typeof v === 'boolean', repeat: (v) => typeof v === 'boolean',
  conf: (v) => CONF.indexOf(v) >= 0, rate: (v) => RATE.indexOf(v) >= 0,
  pts: (v) => Array.isArray(v) && v.length <= 40 && v.every((x) => Number.isInteger(x) && x >= 0 && x < 100),
  on: (v) => typeof v === 'boolean', text: WORDS(600), before: WORDS(30),
  by: SHORT, note: WORDS(600), // of an answer said out loud: who found the key points (check: Claude), and what to change next time
  secs: NUM, got: NUM, max: NUM, n: NUM, avg: NUM, checks: NUM, of: NUM, words: NUM
};
const REQUIRED = ['uid', 'at', 'role', 'kind'];
// Loopback and private network addresses (IPv4 and IPv6), with or without the ::ffff: prefix.
function privateAddress(a) {
  a = String(a || '').replace(/^::ffff:/, '');
  // 100.64.0.0/10 is Tailscale, a private network between the owner's own devices.
  if (/^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(a)) return true;
  return a === '::1' || /^127\./.test(a) || /^10\./.test(a) || /^192\.168\./.test(a) || /^172\.(1[6-9]|2\d|3[01])\./.test(a) ||
    /^f[cd][0-9a-f]{2}:/i.test(a) || /^fe80:/i.test(a);
}
// Writes go only to a folder that .gitignore names, so results never reach the public repository.
function logIgnored() {
  if (process.env.ANSWERS_FILE) return true;
  try { return fs.readFileSync(path.join(root, '.gitignore'), 'utf8').split(/\r?\n/).some((l) => l.trim() === 'private/'); } catch (e) { return false; }
}
let known = null; // uids already in the log, so a resent answer is stored once
function loadKnown() {
  if (known) return known;
  known = new Set();
  try {
    fs.readFileSync(ANSWERS, 'utf8').split('\n').forEach((l) => { try { const e = JSON.parse(l); if (e && e.uid) known.add(e.uid); } catch (err) { /* skip a bad line */ } });
  } catch (e) { /* no log yet */ }
  return known;
}
// A page of another site can give its own name this computer's address. So the name in the request has to be one of this computer.
function ownName(host) {
  const h = String(host || '').replace(/:\d+$/, '').toLowerCase();
  return /^\[[0-9a-f:.]+\]$/.test(h) || /^\d+\.\d+\.\d+\.\d+$/.test(h) || /^[a-z0-9-]+(\.(local|lan|home|home\.arpa))?$/.test(h) || /^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net$/.test(h);
}
function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(obj));
}
function clean(e) {
  if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
  const out = {};
  for (const k of Object.keys(e)) {
    if (!FIELDS[k]) continue;
    if (!FIELDS[k](e[k])) return null;
    out[k] = e[k];
  }
  return REQUIRED.every((k) => k in out) ? out : null;
}
function api(req, res) {
  if (!privateAddress(req.socket.remoteAddress)) return json(res, 403, { error: 'Only this computer and the private network may use the answer log.' });
  if (!ownName(req.headers.host)) return json(res, 403, { error: 'Open the site at the address of this computer.' });
  if (req.method === 'GET' || req.method === 'HEAD') {
    fs.readFile(ANSWERS, (err, buf) => {
      const head = { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
      const zip = !err && req.method === 'GET' && buf.length > 2000 && zips(req);
      if (!zip) { res.writeHead(200, head); return res.end(req.method === 'HEAD' ? undefined : (err ? '' : buf)); }
      zlib.gzip(buf, { level: 1 }, (bad, z) => { if (!bad) head['Content-Encoding'] = 'gzip'; res.writeHead(200, head); res.end(bad ? buf : z); });
    });
    return;
  }
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, HEAD, POST'); return json(res, 405, { error: 'Method not allowed' }); }
  // A page of another site cannot send JSON here without a preflight this server never answers; a form post has no JSON type.
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return json(res, 415, { error: 'Send application/json.' });
  const origin = req.headers.origin;
  if (origin && origin !== 'http://' + req.headers.host) return json(res, 403, { error: 'Cross-site request refused.' });
  if (!logIgnored()) return json(res, 500, { error: 'private/ is not in .gitignore, so nothing is written.' });
  let size = 0, chunks = [], over = false;
  req.on('data', (c) => {
    if (over) return;
    size += c.length;
    if (size > MAX_BODY) {
      over = true;
      res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8', Connection: 'close' });
      res.end(JSON.stringify({ error: 'Too large: at most ' + MAX_BODY + ' bytes.' }));
      return;
    }
    chunks.push(c);
  });
  req.on('end', () => {
    if (over) return;
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return json(res, 400, { error: 'Not JSON.' }); }
    const list = Array.isArray(body) ? body : [body];
    if (!list.length || list.length > MAX_ITEMS) return json(res, 400, { error: 'Send 1 to ' + MAX_ITEMS + ' answers.' });
    const ok = list.map(clean);
    const badAt = ok.indexOf(null);
    if (badAt >= 0) return json(res, 400, { error: 'Answer ' + badAt + ' has a missing or invalid field.', bad: badAt });
    const seen = loadKnown(), fresh = ok.filter((e) => { if (seen.has(e.uid)) return false; seen.add(e.uid); return true; });
    if (!fresh.length) return json(res, 200, { saved: 0, duplicate: ok.length });
    fs.mkdir(path.dirname(ANSWERS), { recursive: true }, (err) => {
      if (err) return json(res, 500, { error: 'Cannot create the log folder.' });
      fs.appendFile(ANSWERS, fresh.map((e) => JSON.stringify(e)).join('\n') + '\n', (err2) => {
        if (err2) { fresh.forEach((e) => seen.delete(e.uid)); return json(res, 500, { error: 'Cannot write the log.' }); }
        json(res, 201, { saved: fresh.length, duplicate: ok.length - fresh.length });
      });
    });
  });
}

// ---------------------------------------------------------------- the state of all devices (POST /api/state)
// { id, since, changes: [{ p: path, at: ms, v: value }] } -> { id, rev, changes } with every part that changed after since. A change
// without v takes its part away. For one part the later time wins. private/state.json: { id, rev, parts: { path: { at, r, v } } }.
const STATE = process.env.STATE_FILE || path.join(path.dirname(ANSWERS), 'state.json'), HISTORY = path.join(path.dirname(STATE), 'state-history.jsonl');
const MAX_STATE = 8 * 1024 * 1024;
function goodPath(p) {
  if (typeof p !== 'string' || p.length > 600) return false;
  try { const l = JSON.parse(p); return Array.isArray(l) && l.length > 0 && l.length < 12 && l.every((x) => typeof x === 'string' && !/^(__proto__|constructor|prototype)$/.test(x)) && JSON.stringify(l) === p; } catch (e) { return false; }
}
function readState() {
  let s;
  try { s = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) {
    // A file that is there and cannot be read is never replaced by an empty one.
    if (e.code !== 'ENOENT') throw e;
    s = { id: require('crypto').randomBytes(8).toString('hex'), rev: 0, parts: {} };
  }
  s.parts = Object.assign(Object.create(null), s.parts);
  return s;
}
// merge(s, changes, now): changes s and gives the values that lost: [{ p, at, v }].
function merge(s, changes, now) {
  const lost = [];
  for (const c of changes) {
    const old = s.parts[c.p], at = Math.min(c.at, now), has = 'v' in c;
    if (old && ('v' in old) === has && JSON.stringify(old.v) === JSON.stringify(c.v)) continue;
    if (old && old.at > at || old && at === 1) { if (has) lost.push({ p: c.p, at, v: c.v }); continue; }
    if (old && 'v' in old) lost.push({ p: c.p, at: old.at, v: old.v });
    s.parts[c.p] = has ? { at, r: ++s.rev, v: c.v } : { at, r: ++s.rev };
  }
  return lost;
}
// post(req, res, most, then): who may send JSON here, and how much of it. Then then(what was sent).
function post(req, res, most, then) {
  if (!privateAddress(req.socket.remoteAddress)) return json(res, 403, { error: 'Only this computer and the private network may use this.' });
  if (!ownName(req.headers.host)) return json(res, 403, { error: 'Open the site at the address of this computer.' });
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { error: 'Method not allowed' }); }
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return json(res, 415, { error: 'Send application/json.' });
  if (req.headers.origin && req.headers.origin !== 'http://' + req.headers.host) return json(res, 403, { error: 'Cross-site request refused.' });
  if (!logIgnored()) return json(res, 500, { error: 'private/ is not in .gitignore, so nothing is written.' });
  let size = 0, chunks = [], over = false;
  req.on('data', (c) => { if (over) return; size += c.length; if (size > most) { over = true; res.setHeader('Connection', 'close'); return json(res, 413, { error: 'Too large.' }); } chunks.push(c); });
  req.on('end', () => {
    if (over) return;
    let b;
    try { b = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return json(res, 400, { error: 'Not JSON.' }); }
    then(b);
  });
}
function apiState(req, res) {
  post(req, res, MAX_STATE, (b) => {
    const now = Date.now(), ok = b && Array.isArray(b.changes) && b.changes.every((c) => c && goodPath(c.p) && Number.isFinite(c.at) && c.at > 0);
    if (!ok) return json(res, 400, { error: 'A change has a missing or invalid field.' });
    try {
      const s = readState(), rev = s.rev, fresh = !fs.existsSync(STATE), same = b.id === s.id, lost = same || !b.id ? merge(s, b.changes, now) : [];
      if (s.rev !== rev || fresh) {
        fs.mkdirSync(path.dirname(STATE), { recursive: true });
        fs.writeFileSync(STATE + '.new', JSON.stringify(s)); fs.renameSync(STATE + '.new', STATE);
      }
      // Texts that the learner wrote are never lost, even when two devices changed the same one.
      const keep = lost.filter((x) => typeof x.v === 'string' && x.v.trim().length > 1 && /^\["(beh|behOld|scen)"/.test(x.p));
      if (keep.length) fs.appendFileSync(HISTORY, keep.map((x) => JSON.stringify(Object.assign({ saved: new Date(now).toISOString() }, x))).join('\n') + '\n');
      const since = same ? Number(b.since) || 0 : 0;
      json(res, 200, { id: s.id, rev: s.rev, changes: Object.keys(s.parts).filter((p) => s.parts[p].r > since).map((p) => ('v' in s.parts[p] ? { p, v: s.parts[p].v } : { p })) });
    } catch (e) { console.error('State: ' + e.message); json(res, 500, { error: 'Cannot read or write the state.' }); }
  });
}

// ---------------------------------------------------------------- the check of one answer (POST /api/check, check-answer.js)
// { kind: 'say', ... } or { kind: 'sql', ... }. When the reader goes on before it is ready, the check ends too. error is one word that the
// page puts into a sentence: signin, limit, slow, none, busy or failed.
const CHECKS = path.join(path.dirname(ANSWERS), 'checks.jsonl');
let checking = 0;
function apiCheck(req, res) {
  post(req, res, MAX_BODY, async (b) => {
    const query = !!b && b.kind === 'sql';
    if (!(query ? check.goodSql(b) : check.goodSay(b))) return json(res, 400, { error: 'A field is missing or too long.' });
    if (checking >= 3) return json(res, 503, { error: 'busy' });
    const gone = new AbortController();
    res.on('close', () => { if (!res.writableEnded) gone.abort(); });
    checking++;
    try { json(res, 200, await (query ? check.sql(b, gone.signal) : check.say(b, CHECKS, gone.signal))); }
    catch (e) { if (!res.destroyed) { console.error('Check: ' + e.message); json(res, 503, { error: e.message }); } }
    finally { checking--; }
  });
}

// Many files of the site in one answer: {"data/a.js": "the text", ...}. site/common.js (fetchFiles) runs each text as a script of its
// own. Only .js files inside the site folder: a name has letters, digits, _ and - between its slashes, so no ".." and no hidden
// file. A file that can't be read is left out, and the page asks for it alone. The last answers stay in memory, zipped.
function zips(req) { return /\bgzip\b/.test(req.headers['accept-encoding'] || ''); }
const packs = new Map();
async function files(req, res, names) {
  const list = names.split(',').filter((n, i, a) => /^([\w-]+\/)*[\w-]+\.js$/.test(n) && a.indexOf(n) === i);
  const at = (n) => path.join(root, SITE, n), stats = await Promise.all(list.map((n) => fs.promises.stat(at(n)).then((s) => [n, s.size, s.mtimeMs].join(' '), () => '')));
  const tag = '"' + crypto.createHash('sha1').update(stats.join('\n')).digest('hex') + '"', head = { ETag: tag, 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); }
  let zip = packs.get(tag);
  if (!zip) {
    const texts = await Promise.all(list.map((n, i) => (stats[i] ? fs.promises.readFile(at(n), 'utf8').catch(() => null) : null))), out = {};
    list.forEach((n, i) => { if (texts[i] !== null) out[n] = texts[i]; });
    zip = await new Promise((ok, no) => zlib.gzip(JSON.stringify(out), (e, z) => (e ? no(e) : ok(z))));
    packs.set(tag, zip); if (packs.size > 12) packs.delete(packs.keys().next().value);
  }
  const body = zips(req) ? zip : zlib.gunzipSync(zip);
  if (zips(req)) head['Content-Encoding'] = 'gzip';
  res.writeHead(200, Object.assign(head, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length, 'X-Content-Type-Options': 'nosniff' }));
  res.end(req.method === 'HEAD' ? undefined : body);
}

const seen = new Set();
const server = http.createServer((req, res) => {
  let rel, query;
  try { const u = new URL(req.url, 'http://localhost'); rel = decodeURIComponent(u.pathname); query = u.search; } catch (e) { return send(res, 400, 'Bad request'); }
  if (rel === '/api/answers') return api(req, res);
  if (rel === '/api/state') return apiState(req, res);
  if (rel === '/api/check') return apiCheck(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  if (rel === '/api/host') {
    const name = os.hostname();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    return res.end(req.method === 'HEAD' ? undefined : JSON.stringify({ origin: 'http://' + (name.includes('.') ? name : name + '.local').toLowerCase() + ':' + port }));
  }
  if (rel === '/' + SITE + '/files') return files(req, res, new URLSearchParams(query).get('f') || '').catch(() => send(res, 500, 'Cannot read the files'));
  // An address without its last slash, such as /site, goes to the folder's page.
  if (rel === '/' + SITE) { res.writeHead(302, { Location: rel + '/' + query, 'Cache-Control': 'no-cache' }); return res.end(); }
  if (rel.endsWith('/')) rel += 'index.html';
  const parts = rel.split(/[\\/]/).filter(Boolean);
  // No hidden files, no "..", no colons (Windows data streams), no device names, only the file types the pages use.
  if (rel.includes('\0') || parts.some((p) => p.startsWith('.') || p.includes(':') || DEVICE.test(p))) return send(res, 404, 'Not found');
  const file = path.join(root, ...parts);
  const type = TYPES[path.extname(file).toLowerCase()];
  // Only the landing page at the top and files inside the site folder.
  const allowed = (parts.length === 1 && parts[0] === 'index.html') || (parts.length > 1 && parts[0] === SITE);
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

// The voice quiz (.claude/skills/voice-quiz/quiz.mjs) loads this file for clean(), so a line it writes to the log itself has
// the same fields. Only node serve.js starts the server.
module.exports = { clean };
if (require.main === module) {
  if (process.env.RESTART === '1') [__filename, require.resolve('./check-answer.js')].forEach((f) => fs.watchFile(f, { interval: 5000 }, () => { console.log(path.basename(f) + ' changed: starting again.'); process.exit(0); }));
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
}
