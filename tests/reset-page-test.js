// Tests in Safari's engine, at the size of a phone and a computer, that a set can be reset from every place that shows its progress, that Undo
// brings it back, and that a page which asks for its data twice (Prep.ready) still knows the job. Run from the repository root:
//   node tests/reset-page-test.js
// It needs Playwright with WebKit, which career-ops brings along. Without them it says so and passes. Each device gets its own server.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), net = require('net'), { spawn } = require('child_process');
const CLOCK = require('./lib/clock.js'); // it is ten in the morning
const ROOT = path.join(__dirname, '..');
let playwright = null;
[path.join(ROOT, 'career-ops', 'node_modules', 'playwright'), 'playwright', process.env.PLAYWRIGHT || ''].some((p) => { try { playwright = p && require(p); } catch (e) { playwright = null; } return playwright; });
if (!playwright || !fs.existsSync(playwright.webkit.executablePath())) { console.log('skipped: Playwright with WebKit is not on this computer\n\n0 passed, 0 failed'); process.exit(0); }
let pass = 0, fail = 0;
const PLAN = 'job=aws-support&kind=tech&time=1d&role=support';
const freePort = () => new Promise((ok) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
async function serve() {
  const port = await freePort(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reset-page-test-')), base = 'http://localhost:' + port;
  const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/site/plan.html'); break; } catch (e) { await new Promise((ok) => setTimeout(ok, 100)); } }
  return { url: base + '/site/', stop() { server.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}
async function run(browser, U, name, size, out) {
  const c = await browser.newContext({ viewport: size, hasTouch: true }), p = await c.newPage(), errors = [], BUTTON = 'dialog[open] [data-again-set]';
  const check = (t, ok, d) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + ': ' + t + (ok || d == null ? '' : ' (' + d + ')')); };
  await CLOCK.browser(c); p.setDefaultTimeout(10000);
  p.on('pageerror', (e) => { if (!/due to access control checks/.test(e.message)) errors.push(e.message); });
  // Set 1 begins with the cheat sheet: to its end, then the first question.
  const begin = async () => { await p.goto(U + 'practice.html?set=1&go=1&' + PLAN); await p.waitForSelector('[data-dock] .btn'); while (await p.$('[data-dock] [data-next]')) await p.click('[data-dock] [data-next]'); await p.click('[data-over]'); await p.click('[data-act=open]'); await p.waitForTimeout(450); /* the page ignores a second tap at the same place */ await p.click('[data-rate=got]'); await p.waitForSelector('.track .segs .on, .segs [class*=on]', { state: 'attached' }); };
  const fresh = async () => { await p.waitForSelector('[data-dock] .btn'); await p.waitForSelector('.toast.on button'); return !(await p.$$('.ptabs .ok')).length; };
  const next = async () => { await p.goto(U + 'plan.html?' + PLAN); await p.waitForSelector('.nextup .primary'); return p.textContent('.nextup .primary'); };
  try {
    await next(); check('nothing to reset at first', !(await p.$('.nextup [data-reset]')));
    await begin(); await p.click('.jump'); await p.click(BUTTON);
    check('the list of questions resets the set', await fresh());
    await p.click('.toast.on button'); await p.waitForSelector('.nextup .primary');
    check('Undo brings the progress back', /Continue/.test(await p.textContent('.nextup .primary')) && /Part 2 of 3/.test(await p.textContent('.nextup')), await p.textContent('.nextup'));
    await next(); await p.click('.nextup [data-reset="1"]'); await p.waitForSelector('.nextup [data-reset="1"]', { state: 'detached' });
    check('the card Next resets the set', /Start/.test(await p.textContent('.nextup .primary')));
    await begin(); await p.goto(U + 'practice.html?role=support'); await p.click('.going .face >> nth=0'); await p.click(BUTTON);
    check('the details on Practice reset the set', await fresh());
    // The reset left a note for the next page, so Practice asks for its data twice there.
    await p.evaluate(() => sessionStorage.setItem('resetUndo', 'null')); await p.goto(U + 'practice.html?role=support'); await p.waitForSelector('#start');
    check('a page that asks for its data twice knows the job', (await p.textContent('[data-from=job]')) === 'Everything for my job', await p.textContent('[data-from=job]'));
  } catch (e) { check('the test runs to its end', false, e.message.split('\n').slice(0, 3).join(' ') + ' ' + (e.stack.match(/reset-page-test.js:\d+/) || [''])[0]); }
  check('no page error', !errors.length, errors.join(' | ')); await c.close();
}
(async () => {
  const browser = await playwright.webkit.launch(), D = { phone: { width: 390, height: 844 }, computer: { width: 1440, height: 900 } }, outs = {};
  await Promise.all(Object.keys(D).map(async (n) => { const s = await serve(); outs[n] = []; try { await run(browser, s.url, n, D[n], outs[n]); } finally { s.stop(); } }));
  await browser.close(); Object.keys(D).forEach((n) => console.log(outs[n].join('\n')));
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
