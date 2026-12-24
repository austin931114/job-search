// Tests that every device has the same plan, stories and drafts: site/sync.js in two stand-ins for a browser, and the real serve.js.
// Run from the repository root: node tests/sync-test.js
// The server runs on a free port with its files in a temporary folder, so private/ is not touched.
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), net = require('net'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else fail++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')')); }
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const freePort = () => new Promise((r) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function post(port, body, headers) {
  return new Promise((resolve) => {
    const r = http.request({ host: '127.0.0.1', port, method: 'POST', path: '/api/state', headers: Object.assign({ 'Content-Type': 'application/json' }, headers) }, (res) => { let d = ''; res.on('data', (c) => { d += c; }); res.on('end', () => resolve({ status: res.statusCode, body: d })); });
    r.on('error', () => resolve({ status: 0 })); r.end(typeof body === 'string' ? body : JSON.stringify(body));
  });
}
// A device: its storage stays from page to page. ahead: ms that its next pages are later.
function device(port, start) {
  const box = {}, d = { on: true, ahead: 0 };
  if (start) box['prepSite.v1'] = JSON.stringify(start);
  d.load = () => JSON.parse(box['prepSite.v1'] || '{}');
  d.page = () => {
    class Now extends Date { constructor(...a) { super(...(a.length ? a : [Date.now() + d.ahead])); } static now() { return Date.now() + d.ahead; } }
    const w = { console, Date: Now, setTimeout: (f, ms) => setTimeout(f, ms), clearTimeout, setInterval() {}, addEventListener() {}, document: { addEventListener() {} }, location: { reload() {} },
      localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); } },
      fetch: (u, o) => (d.on ? post(port, o.body).then((r) => { const f = d.late; d.late = null; return f ? Promise.resolve(f()).then(() => r) : r; }).then((r) => ({ ok: r.status === 200, json: () => Promise.resolve(JSON.parse(r.body)) })) : Promise.reject(new Error('off'))) };
    w.window = w;
    w.Prep = { load: d.load, save: (s) => { box['prepSite.v1'] = JSON.stringify(s); } };
    vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'sync.js'), 'utf8'), w, { filename: 'sync.js' });
    return new Promise((r) => w.Sync.start(() => r(w)));
  };
  d.change = (fn) => { const s = d.load(); fn(s); box['prepSite.v1'] = JSON.stringify(s); };
  // Opens a page, and lets it send what it has.
  d.visit = async () => { const w = await d.page(); await new Promise((r) => w.Sync.run(false, r)); return d.load(); };
  return d;
}

(async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-test-')), file = path.join(dir, 'state.json'), port = await freePort();
  const srv = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { env: Object.assign({}, process.env, { ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '', RESTART: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50 && !(await post(port, {})).status; i++) await wait(100);
  try {
    const mac = device(port, { v: 1, log: [{ uid: 'x' }], role: 'support', beh: { stories: { one: { s: 'Mac one', t: 'Task' }, two: { s: 'Mac two' } } }, planPick: { job: 'support', kind: 'tech', time: '1d' }, quizHistory: [{ when: '1', right: 3 }] });
    const pad = device(port, { v: 1, role: 'pm', beh: { stories: { one: { s: 'Pad one' }, three: { s: 'Pad three' } } }, quizHistory: [{ when: '2', right: 4 }] });
    await mac.visit(); let p = await pad.visit();
    check('the second device gets the plan and the stories, and keeps its own', p.planPick.job === 'support' && p.beh.stories.two.s === 'Mac two' && p.beh.stories.three.s === 'Pad three', JSON.stringify(p));
    check('its role and its log are its own', p.role === 'pm' && !p.log);
    check('a text that lost against the server is in the history', p.beh.stories.one.s === 'Mac one' && /Pad one/.test(fs.readFileSync(path.join(dir, 'state-history.jsonl'), 'utf8')));
    await pad.visit(); let m = await mac.visit();
    check('the first device gets what the second one had', m.beh.stories.three.s === 'Pad three' && m.quizHistory.length === 2, JSON.stringify(m.quizHistory));
    const parts = Object.keys((await mac.page()).Sync.flat({ role: 'pm', log: [1], read: { v: '60', y: { p: { 60: 5 } }, open: { net: true }, mine: { p: 'z' } }, beh: { stories: { log: 'text' } } }));
    same('the place on a sheet stays on its device', parts, ['["read","v"]', '["read","mine","p"]', '["beh","stories","log"]']);
    // Both offline, different parts.
    mac.on = pad.on = false;
    mac.change((s) => { s.beh.stories.one.s = 'Mac again'; delete s.beh.stories.two; }); await mac.visit();
    pad.ahead = 60; pad.change((s) => { s.beh.stories.one.t = 'Pad task'; s.planPick = { mix: 'Mine', time: '1h' }; }); await pad.visit();
    mac.on = pad.on = true;
    await pad.visit(); await mac.visit(); p = await pad.visit(); m = await mac.visit();
    same('changes to different parts of one story are both there', [p.beh.stories.one, m.beh.stories.one], [{ s: 'Mac again', t: 'Pad task' }, { s: 'Mac again', t: 'Pad task' }]);
    same('a plan is taken over as a whole', m.planPick, { mix: 'Mine', time: '1h' });
    check('what was deleted stays deleted', !p.beh.stories.two && !m.beh.stories.two);
    // The same part: the later change wins, also when it arrives first.
    mac.on = false; mac.change((s) => { s.beh.stories.one.s = 'Early'; }); await mac.visit(); mac.on = true;
    await wait(80); pad.change((s) => { s.beh.stories.one.s = 'Late'; }); await pad.visit(); await mac.visit(); await pad.visit();
    same('the later change wins', [mac.load().beh.stories.one.s, pad.load().beh.stories.one.s], ['Late', 'Late']);
    check('and the other text is kept', /Early/.test(fs.readFileSync(path.join(dir, 'state-history.jsonl'), 'utf8')));
    // A page that is open only sends.
    const open = await pad.page(); mac.change((s) => { s.studyMode = 'deep'; }); await mac.visit(); await new Promise((r) => open.Sync.run(false, r, true));
    check('an open page is not changed under its reader', !pad.load().studyMode); await pad.visit();
    check('the next page has it', pad.load().studyMode === 'deep');
    // An answer that is given while a request is on its way: an older one from the server never takes its place.
    const list = await pad.page(); let drawn = 0; list.Sync.live(() => { drawn++; });
    mac.change((s) => { s.flows = { a: { got: 1 } }; }); await mac.visit();
    pad.late = () => pad.change((s) => { s.flows = { a: { got: 2 } }; }); await new Promise((r) => list.Sync.run(true, r));
    same('what changed during a request stays', pad.load().flows.a, { got: 2 }); await new Promise((r) => list.Sync.run(true, r)); await mac.visit();
    same('and goes to the other device', mac.load().flows.a, { got: 2 });
    // Two pages of one browser: the answer to the first one comes after that to the second one.
    const two = await pad.page(); mac.change((s) => { s.flows.a.got = 3; }); await mac.visit();
    pad.late = async () => { mac.change((s) => { s.flows.a.got = 4; }); await mac.visit(); await new Promise((r) => two.Sync.run(true, r)); }; two.Sync.live(() => {});
    await new Promise((r) => list.Sync.run(true, r)); same('an old answer of the server is left out', pad.load().flows.a, { got: 4 });
    mac.change((s) => { s.flows.a.got = 5; }); await mac.visit(); drawn = 0; await new Promise((r) => list.Sync.run(true, r));
    same('a page that shows progress takes over the news and draws it', [pad.load().flows.a.got, drawn], [5, 1]);
    // A new store, such as on a new computer.
    fs.unlinkSync(file); await mac.visit(); await mac.visit(); const fresh = device(port); await fresh.visit();
    check('a server that lost its file is filled again', fresh.load().beh.stories.one.s === 'Late', JSON.stringify(fresh.load()));
    // What the server refuses.
    const c = (p, x) => ({ id: '', since: 0, changes: [Object.assign({ p, at: 5, v: 1 }, x)] });
    const codes = []; for (const b of [c('["__proto__","x"]'), c('["a",1]'), c('a'), c('["a"]', { at: 'x' }), 'no', {}]) codes.push((await post(port, b)).status);
    same('paths and times that are wrong', codes, [400, 400, 400, 400, 400, 400]);
    same('other sites', [(await post(port, c('["a"]'), { Origin: 'http://evil.example' })).status, (await post(port, c('["a"]'), { Host: 'evil.example' })).status, (await post(port, c('["a"]'), { 'Content-Type': 'text/plain' })).status], [403, 403, 415]);
    const names = []; for (const h of ['some-mac.local:8080', 'some-mac:8080', 'mac.tail1234.ts.net:8080', '100.90.1.2:8080', 'localhost']) names.push((await post(port, c('["studyMode"]'), { Host: h })).status);
    same('the names of this computer', names, [200, 200, 200, 200, 200]);
    fs.writeFileSync(file, '{broken');
    check('a broken file is never replaced', (await post(port, c('["a"]'))).status === 500 && fs.readFileSync(file, 'utf8') === '{broken');
  } finally { srv.kill(); fs.rmSync(dir, { recursive: true, force: true }); }
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
