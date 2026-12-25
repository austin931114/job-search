// Tests serve.js: which files it serves, and the answer log endpoints (POST and GET /api/answers).
// Run from the repository root: node tests/serve-test.js
// It starts serve.js on a free port with ANSWERS_FILE set to a temporary file, so private/ is not touched.
'use strict';
const { spawn } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), net = require('net');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
function freePort() { return new Promise((r) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); }); }
function req(port, method, p, body, headers) {
  return new Promise((resolve) => {
    const h = Object.assign({}, headers || {});
    if (body != null && !h['Content-Type']) h['Content-Type'] = 'application/json';
    const r = http.request({ host: '127.0.0.1', port, method, path: p, headers: h }, (res) => {
      let data = ''; res.on('data', (c) => { data += c; }); res.on('end', () => resolve({ status: res.statusCode, body: data, headers: res.headers }));
    });
    r.on('error', (e) => resolve({ status: 0, body: String(e) }));
    if (body != null) r.write(typeof body === 'string' ? body : JSON.stringify(body));
    r.end();
  });
}
const uid = (n) => 'test' + String(n).padStart(6, '0');
const entry = (n, extra) => Object.assign({ v: 1, uid: uid(n), at: '2026-12-16T10:00:00.000Z', dev: 'testdevice', role: 'support', kind: 'quiz',
  id: 'net-01', topic: 'networking', chosen: [1], ok: true, guess: false, mode: 'practice', secs: 12.5 }, extra || {});

(async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'serve-test-'));
  const file = path.join(dir, 'answers.jsonl');
  const port = await freePort();
  const srv = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { env: Object.assign({}, process.env, { ANSWERS_FILE: file }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { const r = await req(port, 'GET', '/site/index.html'); if (r.status === 200) break; await new Promise((r2) => setTimeout(r2, 100)); }
  try {
    // Many files in one answer, zipped for a browser. Only .js files of the site: other names and missing files are left out.
    {
      const two = ['data/files.js', 'data/plans.js'], pack = async (names, headers) => req(port, 'GET', '/site/files?f=' + names, null, headers), r = await pack(two.join(','));
      const host = await req(port, 'GET', '/api/host'), said = host.status === 200 ? JSON.parse(host.body) : {};
      check('GET /api/host gives the address of this computer for other devices', new RegExp('^http://[\\w.-]+\\.[\\w-]+:' + port + '$').test(said.origin) && !/localhost|127\.0/.test(said.origin) && Object.keys(said).length === 1, host.status + ' ' + host.body.slice(0, 80));
      check('and only that way', (await req(port, 'POST', '/api/host', {})).status === 405);
      check('GET /site/files gives the texts of the files', r.status === 200 && two.every((f) => JSON.parse(r.body)[f] === fs.readFileSync(path.join(ROOT, 'site', f), 'utf8')) && Object.keys(JSON.parse(r.body)).join() === two.join(), r.status);
      const again = await pack(two.join(','), { 'If-None-Match': r.headers.etag }), other = await pack(two[0], { 'If-None-Match': r.headers.etag });
      check('unchanged files are a 304, and another list is a 200', again.status === 304 && again.body === '' && other.status === 200, again.status + ' ' + other.status);
      const zip = await pack(two.join(','), { 'Accept-Encoding': 'gzip' });
      check('a browser gets them zipped', zip.headers['content-encoding'] === 'gzip' && !r.headers['content-encoding'] && Number(zip.headers['content-length']) < r.body.length / 2, JSON.stringify(zip.headers));
      const bad = ['../serve.js', '..%2Fserve.js', '..%2F..%2Fprivate%2Fstate.json', 'data/../../serve.js', '/etc/passwd', '.git/config', 'index.html', 'data/no-such-file.js', '..%5Cserve.js', ''], none = await pack(bad.join(','));
      check('files outside the site, hidden ones, pages and missing ones are left out', none.status === 200 && none.body === '{}', none.body.slice(0, 80));
    }
    // A page and a script are zipped for a browser too, and come as they are for anybody else.
    for (const f of ['index.html', 'common.js', 'ui.css']) {
      const raw = await req(port, 'GET', '/site/' + f), zip = await new Promise((ok) => http.get({ host: '127.0.0.1', port, path: '/site/' + f, headers: { 'Accept-Encoding': 'gzip' } }, (r) => { const l = []; r.on('data', (c) => l.push(c)); r.on('end', () => ok({ headers: r.headers, body: Buffer.concat(l) })); }));
      const file0 = fs.readFileSync(path.join(ROOT, 'site', f));
      check(f + ' is zipped for a browser, and unzips to the same file', zip.headers['content-encoding'] === 'gzip' && zip.body.length < file0.length / 2 && require('zlib').gunzipSync(zip.body).equals(file0) && !raw.headers['content-encoding'] && Number(raw.headers['content-length']) === file0.length, zip.body.length + ' of ' + file0.length);
      check('... and an unchanged one is a 304', (await req(port, 'GET', '/site/' + f, null, { 'Accept-Encoding': 'gzip', 'If-None-Match': zip.headers.etag })).status === 304);
    }
    // Files served and refused.
    for (const p of ['/', '/index.html', '/site/index.html', '/site/data/files.js']) check('GET ' + p + ' is 200', (await req(port, 'GET', p)).status === 200);
    // The short plans: the page with a plan in its address, the code, the plan data, the list of cards and the text of one card.
    for (const p of ['/site/plan.html?job=aws-support&kind=tech&time=1h', '/site/plan.html?mix=My%20mix&time=all', '/site/learn.html?topic=dns&q=network%23dns', '/site/prepare.html?job=aws-support&kind=tech&time=1h', '/site/ask.js', '/site/old-links.js', '/site/data/asked.js', '/site/plan.js', '/site/data/plans.js', '/site/data/cards.js', '/site/learn/review.js', '/site/sections.js', '/site/interview.js']) check('GET ' + p + ' is 200', (await req(port, 'GET', p)).status === 200);
    const cardId = (/"id":"([^"]+)"/.exec(fs.readFileSync(path.join(ROOT, 'site', 'data', 'cards.js'), 'utf8')) || [])[1], card = await req(port, 'GET', '/site/data/card/' + cardId + '.js');
    check('GET the text of one employer card is 200 and sets window.CARD', card.status === 200 && card.body.indexOf('window.CARD[') >= 0, card.status);
    for (const p of ['/.git/HEAD', '/.git/config', '/serve.js', '/README.md', '/research/18-job-search-setup-2026-12-18.md', '/private/answers.jsonl', '/.gitignore',
      '/check-data.js', '/tests/serve-test.js', '/site/../serve.js', '/%2e%2e/serve.js', '/labs/support/README.md']) {
      const r = await req(port, 'GET', p); check('GET ' + p + ' is 404', r.status === 404, r.status);
    }
    for (const [p, to] of [['/site', '/site/'], ['/site?role=support', '/site/?role=support']]) {
      const r = await req(port, 'GET', p); check('GET ' + p + ' goes to ' + to, r.status === 302 && r.headers.location === to, r.status + ' ' + (r.headers && r.headers.location));
    }
    // The log starts empty.
    let r = await req(port, 'GET', '/api/answers');
    check('GET /api/answers on an empty log is 200 and empty', r.status === 200 && r.body === '', r.status + ' ' + r.body.slice(0, 40));
    // One answer, then a batch.
    r = await req(port, 'POST', '/api/answers', [entry(1)]);
    check('POST one answer is 201, saved 1', r.status === 201 && JSON.parse(r.body).saved === 1, r.status + ' ' + r.body);
    r = await req(port, 'POST', '/api/answers', [entry(2, { kind: 'scen', id: 'sup-j01', type: 'judge', got: 1, max: 2 }), entry(3, { kind: 'ws', mode: 'pairs', chosen: 'a' })]);
    check('POST a batch of 2 is 201, saved 2', r.status === 201 && JSON.parse(r.body).saved === 2, r.status + ' ' + r.body);
    // The same answer again is stored once.
    r = await req(port, 'POST', '/api/answers', [entry(1)]);
    check('POST a resent answer saves 0 and reports 1 duplicate', r.status === 200 && JSON.parse(r.body).duplicate === 1, r.status + ' ' + r.body);
    // GET returns the 3 lines, and unknown fields were dropped.
    r = await req(port, 'POST', '/api/answers', [entry(4, { secret: 'x' })]);
    r = await req(port, 'GET', '/api/answers');
    const lines = r.body.trim().split('\n').map((l) => JSON.parse(l));
    check('GET /api/answers returns 4 lines in order', lines.length === 4 && lines.map((e) => e.uid).join() === [1, 2, 3, 4].map(uid).join(), lines.length);
    check('unknown fields are dropped', lines[3].secret === undefined && lines[3].id === 'net-01');
    check('the log file is the one written', fs.readFileSync(file, 'utf8').trim().split('\n').length === 4);
    // Refused requests write nothing.
    const before = fs.readFileSync(file, 'utf8');
    const bad = [
      ['not JSON', 'not json', null, 400],
      ['wrong content type', JSON.stringify([entry(10)]), { 'Content-Type': 'text/plain' }, 415],
      ['empty list', [], null, 400],
      ['missing uid', [Object.assign(entry(11), { uid: undefined })], null, 400],
      ['bad role', [entry(12, { role: 'admin' })], null, 400],
      ['bad kind', [entry(13, { kind: 'shell' })], null, 400],
      ['bad id characters', [entry(14, { id: '<script>' })], null, 400],
      ['bad ok type', [entry(15, { ok: 'yes' })], null, 400],
      ['negative seconds', [entry(16, { secs: -1 })], null, 400],
      ['bad confidence', [entry(17, { conf: 'maybe' })], null, 400],
      ['bad rating', [entry(18, { kind: 'say', rate: 'great' })], null, 400],
      ['bad key points', [entry(19, { kind: 'say', rate: 'got', pts: ['a'] })], null, 400],
      ['too many answers', Array.from({ length: 501 }, (x, i) => entry(100 + i)), null, 400],
      ['body over 256 KB', JSON.stringify([entry(20, { id: 'x' })]) + ' '.repeat(300 * 1024), null, 413],
      ['cross-site origin', [entry(21)], { 'Content-Type': 'application/json', Origin: 'http://evil.example' }, 403]
    ];
    for (const [name, body, headers, code] of bad) {
      r = await req(port, 'POST', '/api/answers', body, headers || undefined);
      check('POST refused: ' + name + ' is ' + code, r.status === code, r.status + ' ' + r.body.slice(0, 80));
    }
    r = await req(port, 'POST', '/api/answers', [entry(28), entry(29, { kind: 'shell' })]);
    check('a refusal names the bad entry, so that a page can send the others again', JSON.parse(r.body).bad === 1, r.body.slice(0, 120));
    r = await req(port, 'PUT', '/api/answers', [entry(30)]);
    check('PUT /api/answers is 405', r.status === 405, r.status);
    r = await req(port, 'DELETE', '/api/answers');
    check('DELETE /api/answers is 405', r.status === 405, r.status);
    r = await req(port, 'POST', '/site/index.html', [entry(31)]);
    check('POST to a page is 405', r.status === 405, r.status);
    check('refused requests wrote nothing', fs.readFileSync(file, 'utf8') === before);
    // The same origin, as a page served by serve.js sends it, is accepted.
    r = await req(port, 'POST', '/api/answers', [entry(40)], { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:' + port });
    check('POST with the same origin is 201', r.status === 201, r.status + ' ' + r.body);
    // How sure an answer was, an answer said out loud (its key, rating, seconds and key points), and a term marked in the self-test.
    r = await req(port, 'POST', '/api/answers', [entry(41, { conf: 'sure' }), entry(42, { kind: 'say', id: 'network#t-dns', ok: undefined, chosen: undefined, rate: 'partly', secs: 64, of: 5, pts: [0, 2] }),
      entry(43, { kind: 'term', id: 'dns', ok: undefined, chosen: undefined, rate: 'missed' })]);
    check('POST confidence, a spoken answer and a term is 201', r.status === 201, r.status + ' ' + r.body);
    r = await req(port, 'GET', '/api/answers');
    const by = {}; r.body.trim().split('\n').forEach((l) => { const e = JSON.parse(l); by[e.uid] = e; });
    check('the log keeps how sure an answer was', by[uid(41)] && by[uid(41)].conf === 'sure', JSON.stringify(by[uid(41)]));
    const sayE = by[uid(42)] || {};
    check('the log keeps a spoken answer with its rating and key points', sayE.kind === 'say' && sayE.id === 'network#t-dns' && sayE.rate === 'partly' && sayE.secs === 64 && sayE.of === 5 && JSON.stringify(sayE.pts) === '[0,2]', JSON.stringify(sayE));
    check('the log keeps a term marked not sure', (by[uid(43)] || {}).kind === 'term' && by[uid(43)].rate === 'missed', JSON.stringify(by[uid(43)]));
    // Answers of every role on the site are saved. A role that serve.js does not know would lose them without a word.
    const roles = fs.readdirSync(path.join(__dirname, '..', 'site', 'roles')).map((f) => f.replace(/\.js$/, ''));
    r = await req(port, 'POST', '/api/answers', roles.map((x, i) => entry(50 + i, { role: x })));
    check('answers of all ' + roles.length + ' roles are accepted', r.status === 201, r.status + ' ' + r.body);

    // The note of a voice interview in Claude Code: one line.
    const noted = (note) => entry(80, { kind: 'say', id: 'network#t-dns', rate: 'got', of: 5, pts: [0], mode: 'voice', note });
    r = await req(port, 'POST', '/api/answers', [noted('two\nlines')]);
    check('a note of two lines is refused', r.status === 400 && JSON.parse(r.body).bad === 0, r.status + ' ' + r.body);
    r = await req(port, 'POST', '/api/answers', [noted('Say \u201cx\u201d first.')]);
    const kept = JSON.parse(fs.readFileSync(file, 'utf8').trim().split('\n').pop());
    check('the log keeps a note', r.status === 201 && kept.uid === uid(80) && kept.note === 'Say \u201cx\u201d first.', JSON.stringify(kept));
  } finally {
    srv.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
