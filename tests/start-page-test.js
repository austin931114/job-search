// Tests in a real browser the layout of the two pages where a practice begins, My plan and Practice, at the size of a phone, an iPad and a
// computer: nothing is wider than the screen, the main button is in reach, a number stands beside its way, and no field hides behind the bar
// at the bottom. Run from the repository root:
//   node tests/start-page-test.js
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
  const port = await freePort(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'start-page-test-')), base = 'http://localhost:' + port;
  const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { CLAUDE_BIN: '/usr/bin/false', ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/site/plan.html'); break; } catch (e) { await new Promise((ok) => setTimeout(ok, 100)); } }
  return { url: base + '/site/', stop() { server.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}
async function run(browser, U, name, size, out) {
  const phone = size.width < 736, computer = size.width >= 1056, c = await browser.newContext({ viewport: size, hasTouch: size.width < 1200, isMobile: size.width < 1200 }), p = await c.newPage(), errors = [];
  const check = (t, ok, d) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + ': ' + t + (ok || d == null ? '' : ' (' + JSON.stringify(d) + ')')); };
  await CLOCK.browser(c); p.setDefaultTimeout(10000);
  p.on('pageerror', (e) => { if (!/due to access control checks/.test(e.message)) errors.push(e.message); });
  const box = (s) => p.$eval(s, (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, r: r.right, b: r.bottom }; });
  // What runs out of the screen, or over its neighbor in a row of Practice.
  const wide = () => p.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility() && r.width > 1 && !e.closest('.end, .sr-only, svg') && (r.right > innerWidth + 1 || r.left < -1); }).map((e) => e.tagName + '.' + e.className).slice(0, 3).concat(document.documentElement.scrollWidth > innerWidth ? ['the page'] : []));
  const top = () => p.evaluate(() => window.scrollTo(0, 0));
  try {
    // ---------------------------------------------------------------- Practice, before anything is open
    await p.goto(U + 'practice.html?role=support'); await p.waitForSelector('#start');
    if (computer) check('with nothing open, how stands beside what', (await box('#how')).x > (await box('#what')).x + 200 && Math.abs((await box('#how')).y - (await box('#what')).y) < 8, [await box('#how'), await box('#what')]);
    // ---------------------------------------------------------------- My plan, with one set begun
    await p.goto(U + 'plan.html?' + PLAN); await p.waitForSelector('.nextup .primary');
    await p.goto(U + 'practice.html?set=2&go=1&' + PLAN); await p.click('[data-act=open]'); await p.waitForTimeout(450); await p.click('[data-rate=got]'); await p.waitForTimeout(300);
    await p.goto(U + 'plan.html?' + PLAN); await p.waitForSelector('.nextup .primary');
    check('the main button of My plan is on the first screen', (await box('.nextup .primary')).b < size.height, await box('.nextup .primary'));
    if (size.width > 320) check('and so are the three tabs', (await box('[data-view]')).b < size.height, await box('[data-view]'));
    const next = await box('.nextup'), when = await box('.when');
    if (phone) check('on a phone what to do now stands above the time and the topics', next.b < when.y, [next, when]);
    else check('the time and the topics take no row of their own', computer ? when.b < next.y && when.y < (await box('.lead')).b : when.x > next.r && when.b <= next.b + 24, [next, when]);
    for (const v of ['sets', 'day', 'change']) { await p.click('[data-view=' + v + ']'); const w = await wide(); check('nothing is wider than the screen: ' + v, !w.length, w); }
    if (!phone) { const l = await p.$$eval('.settings > .part', (a) => a.map((e) => Math.round(e.getBoundingClientRect().left))); check('what can be changed stands in two columns', l.length === 3 && l[0] < l[1] && l[2] === l[0], l); }
    if (phone) {
      await p.evaluate(() => window.scrollTo(0, 1600)); await p.waitForTimeout(100);
      const t = await box('[data-view=sets]'), h = await box('header');
      check('the tabs stay while the page scrolls, and the menu of the site does not', t.y >= 0 && t.y < 12 && h.b < 0, [t, h]);
      await p.click('[data-view=day]'); await p.waitForTimeout(100);
      check('another tab begins at its top', (await box('#v-day')).y > 40 && (await box('#v-day')).y < 90, await box('#v-day'));
    }
    // ---------------------------------------------------------------- Practice, with four ways
    await p.goto(U + 'practice.html?role=support'); await p.waitForSelector('#going .face');
    for (const h of ['read', 'mock', 'quiz', 'tasks']) if (await p.getAttribute('[data-how=' + h + ']', 'aria-pressed') !== 'true') await p.click('[data-how=' + h + ']');
    await p.waitForSelector('#kind [data-kind]'); await top(); await p.waitForTimeout(100);
    { const w = await wide(); check('nothing is wider than the screen: Practice', !w.length, w); }
    const rows = await p.$$eval('.ways4 li:not([hidden])', (a) => a.map((li) => { const b = li.querySelector('b').getBoundingClientRect(), n = li.querySelector('.num input').getBoundingClientRect(), t = li.querySelector('[data-how]').getBoundingClientRect(); return n.left >= t.right - 1 && n.top < b.bottom && n.bottom > b.top && n.height >= 43.5 && t.height >= 43.5; }));
    check('each way has its number beside its name', rows.length === 4 && rows.every(Boolean), rows);
    if (size.width < 1200) check('Start is on the screen at once', (await box('#start')).b <= size.height, await box('#start'));
    else check('Start is less than a screen away', (await box('#start')).b < size.height + 100, await box('#start'));
    { const a = await box('h1'), b = await box('#what'), d = await box('#how'), e = await p.$eval('.end', (x) => { window.scrollTo(0, 99999); const y = x.getBoundingClientRect(), z = document.querySelector('.ways4').getBoundingClientRect(); window.scrollTo(0, 0); return y.top - z.bottom; }); check('from top to bottom: the title, what, how, and Start under them', a.b <= b.y && b.b <= d.y + 1 && e >= 0, [a, b, d, e]); }
    // Every button and field can be seen when it is reached with the keyboard.
    const hidden = await p.evaluate(() => { const out = [], end = document.querySelector('.end'); document.querySelectorAll('#what button, #how button, #how input').forEach((e) => { if (!e.checkVisibility()) return; e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), q = end.getBoundingClientRect(); if (getComputedStyle(end).position === 'sticky' && r.bottom > q.top + 1 && r.top < q.bottom) out.push(e.textContent || e.type); }); return out; });
    check('the bar at the bottom hides nothing that is reached with the keyboard', !hidden.length, hidden);
    await p.fill('.num [data-many=mock] input', '7'); await p.dispatchEvent('.num [data-many=mock] input', 'change');
    await p.click('[data-how=read]'); await p.click('[data-how=quiz]'); await p.click('[data-how=tasks]');
    check('the number that was typed counts, and one way alone has the numbers to tap', /^Start 7 questions$/.test((await p.textContent('#start')).trim()) && await p.isVisible('.picks [data-m]'), await p.textContent('#start'));
    await p.click('.picks [data-m="10"]'); await p.click('#start'); await p.waitForSelector('#done');
    check('and the practice has as many', /of 10/.test(await p.textContent('main')), (await p.textContent('main')).slice(0, 200));
  } catch (e) { check('the test runs to its end', false, e.message.split('\n')[0]); }
  check('no errors in the page', !errors.length, errors);
  await c.close();
}
(async () => {
  const browser = await playwright.webkit.launch(), l = [];
  await Promise.all([['small phone', { width: 320, height: 640 }], ['phone', { width: 390, height: 844 }], ['iPad', { width: 820, height: 1180 }], ['iPad on its side', { width: 1180, height: 820 }], ['computer', { width: 1440, height: 900 }]].map(async ([name, size], i) => { const s = await serve(); l[i] = []; try { await run(browser, s.url, name, size, l[i]); } finally { s.stop(); } }));
  await browser.close();
  console.log([].concat(...l).join('\n') + '\n\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
