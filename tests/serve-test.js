// Tests serve.js: which files it serves, the answer log endpoints (POST and GET /api/answers), and the check of one answer (POST /api/check).
// Run from the repository root: node tests/serve-test.js
// It starts serve.js on a free port with ANSWERS_FILE set to a temporary file, so private/ is not touched. A small program stands in for
// Claude Code (CLAUDE_BIN), so nothing is sent to a model.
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
  // The stand-in: it writes down how it was started, and the first word that was said tells it what to do.
  const claude = path.join(dir, 'claude'), started = path.join(dir, 'started.json');
  function standIn(file) {
    const fs = require('fs');
    let t = '';
    process.stdin.on('data', (c) => { t += c; }).on('end', () => {
      const word = (/WHAT WAS SAID[^\n]*\n"""\n(\w*)/.exec(t) || [])[1], out = (o) => process.stdout.write(JSON.stringify(o)), bad = (result) => out({ type: 'result', is_error: true, result });
      fs.writeFileSync(file, JSON.stringify({ args: process.argv.slice(2), env: process.env, cwd: process.cwd(), pid: process.pid, end: true }));
      if (word === 'signin') bad('Not logged in. Please run /login');
      else if (word === 'limit') bad('You have hit your usage limit.');
      else if (word === 'broken') process.stdout.write('oops');
      else if (word === 'wait') setTimeout(() => out({}), 20000);
      else out({ type: 'result', is_error: false, result: '', structured_output: { points: [{ n: 1, quote: 'maps names', verdict: 'said' }, { n: 2, quote: 'never said', verdict: 'said' }], wrong: [], fix: 'Say the rest.' } });
    });
  }
  fs.writeFileSync(claude, '#!' + process.execPath + '\n(' + standIn + ')(' + JSON.stringify(started) + ');\n', { mode: 0o755 });
  const srv = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { env: Object.assign({}, process.env, { ANSWERS_FILE: file, CLAUDE_BIN: claude, ANTHROPIC_API_KEY: 'a-key-of-something-else' }), stdio: 'ignore' });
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

    // ---------------------------------------------------------------- the check of one answer
    const checked = (n, note) => entry(n, { kind: 'say', id: 'network#t-dns', rate: 'got', of: 5, pts: [0], by: 'check', note });
    r = await req(port, 'POST', '/api/answers', [checked(80, 'fine'), checked(81, 'two\nlines')]);
    check('a note of two lines is refused', r.status === 400 && JSON.parse(r.body).bad === 1, r.status + ' ' + r.body);
    r = await req(port, 'POST', '/api/answers', [checked(80, 'Not right: \u201cx\u201d. Say y.')]);
    const kept = JSON.parse(fs.readFileSync(file, 'utf8').trim().split('\n').pop());
    check('the log keeps who found the points, and the note', kept.uid === uid(80) && kept.by === 'check' && kept.note === 'Not right: \u201cx\u201d. Say y.', JSON.stringify(kept));
    const say = (said, more) => Object.assign({ kind: 'say', ref: 'network#dns', ask: 'What is DNS?', points: ['It maps names to addresses.', 'The answer is cached.'], short: 'It maps names.', trap: '', said }, more), post = (b, h) => req(port, 'POST', '/api/check', b, h);
    r = await post(say('It maps names to numbers.'));
    check('POST /api/check gives each point, and only with words that were said', r.status === 200 && r.body === JSON.stringify({ points: [{ is: 'said', quote: 'maps names' }, { is: 'missing', quote: '' }], wrong: [], fix: 'Say the rest.' }), r.status + ' ' + r.body);
    const how = JSON.parse(fs.readFileSync(started, 'utf8')), arg = (k) => how.args[how.args.indexOf(k) + 1];
    check('Claude Code gets no tools, no settings and no other servers, and keeps no session', how.args[0] === '-p' && arg('--tools') === '' && arg('--setting-sources') === '' && ['--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence'].every((k) => how.args.includes(k)), how.args.filter((a) => a.length < 60).join(' '));
    check('it runs in an empty folder, without the key of something else and without a path of this repository', !fs.readdirSync(how.cwd).length && !('ANTHROPIC_API_KEY' in how.env) && !JSON.stringify([how.args, how.cwd]).includes(ROOT), how.cwd + ' ' + Object.keys(how.env).join());
    const log = fs.readFileSync(path.join(dir, 'checks.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    check('the check is kept beside the answer log, for the comparison with a stronger model', log.length === 1 && log[0].x.said === 'It maps names to numbers.' && log[0].x.points.length === 2 && log[0].out.points[0].is === 'said' && log[0].model === arg('--model') && !('kind' in log[0].x), JSON.stringify(log).slice(0, 300));
    for (const [word, want] of [['signin', 'signin'], ['limit', 'limit'], ['broken', 'failed']]) { r = await post(say(word)); check('when it fails, one word says why: ' + want, r.status === 503 && JSON.parse(r.body).error === want, r.status + ' ' + r.body); }
    for (const [name, body, headers, code] of [['no words', say(' '), null, 400], ['no points', say('x', { points: [] }), null, 400], ['too many words', say('x'.repeat(8001)), null, 400], ['no JSON', 'x', null, 400], ['another kind', say('', { kind: 'shell' }), null, 400], ['a list', [say('x')], null, 400],
      ['text', JSON.stringify(say('x')), { 'Content-Type': 'text/plain' }, 415], ['another site', say('x'), { 'Content-Type': 'application/json', Origin: 'http://evil.example' }, 403], ['another name', say('x'), { 'Content-Type': 'application/json', Host: 'evil.example' }, 403]]) {
      r = await post(body, headers || undefined); check('POST /api/check refused: ' + name + ' is ' + code, r.status === code, r.status + ' ' + r.body.slice(0, 80));
    }
    r = await req(port, 'GET', '/api/check'); check('GET /api/check is 405', r.status === 405, r.status);
    // At most 3 at the same time. When the reader goes on, the program ends too.
    fs.rmSync(started);
    const until = async (is) => { for (let i = 0; i < 80; i++) { if (await is()) return true; await new Promise((ok) => setTimeout(ok, 50)); } return false; }, now = () => { try { return JSON.parse(fs.readFileSync(started, 'utf8')); } catch (e) { return null; } };
    const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return false; } };
    const three = [1, 2, 3].map(() => { const q = http.request({ host: '127.0.0.1', port, method: 'POST', path: '/api/check', headers: { 'Content-Type': 'application/json' } }); q.on('error', () => {}); q.end(JSON.stringify(say('wait'))); return q; });
    check('three checks run at the same time', await until(() => !!now()));
    r = await post(say('x')); check('a fourth is refused', r.status === 503 && JSON.parse(r.body).error === 'busy', r.status + ' ' + r.body);
    const pid = now().pid, was = alive(pid);
    three.forEach((q) => q.destroy());
    check('a check that nobody waits for any more ends', was && await until(() => !alive(pid)));
    check('and makes room for the next one', await until(async () => (await post(say('It maps names.'))).status === 200));
    // SQL: a task of the site by its id. No model.
    const C = require('../check-answer.js'), task = C.tasks().find((t) => C.run(t, t.model).right) || {}, sql = (q, more) => Object.assign({ kind: 'sql', id: task.id, sql: q }, more), out = path.join(dir, 'taken.db');
    if (!task.id) console.log('skipped: SQL needs Node 22.16 or later');
    else for (const [name, q, more, want] of [
      ['a right query', task.model, null, (x) => x.ran && x.right && x.order && x.got === x.want],
      ['a wrong one gives both results', 'select 12345 as n', null, (x) => x.ran && !x.right && x.got === 'n\n12345' && x.want.includes('\n')],
      ['one that the database refuses', 'select nothing_here', null, (x) => x.ran === false && x.error === 'no such column: nothing_here' && !x.other],
      ['a task that nobody knows', 'select 1', { id: 'no-such-task' }, (x) => x.ran === null],
      ['a query without an end is ended', 'with recursive n(i) as (select 1 union all select i + 1 from n) select count(*) from n', null, (x) => x.ran === false && /5 seconds/.test(x.error)],
      ['tables, a script or a good query from outside are not looked at', 'select 1 as n', { exhibit: 'a:\nn\n1', setup: 'attach \'' + out + '\' as x; create table x.y (n)', model: 'select 1 as n', result: 'n\n1' }, (x) => x.ran && !x.right && !fs.existsSync(out)]
    ]) { r = await post(sql(q, more)); check('SQL: ' + name, r.status === 200 && want(JSON.parse(r.body)), r.status + ' ' + r.body.slice(0, 300)); }
    for (const x of [sql(' ', { id: 'a' }), sql('select 1', { id: '../x' }), sql('select 1', { id: undefined })]) { r = await post(x); check('SQL: without a query or a name of a task it is 400', r.status === 400, r.status); }
    check('and only words are kept, no query', !fs.readFileSync(path.join(dir, 'checks.jsonl'), 'utf8').includes('select'));
  } finally {
    srv.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
