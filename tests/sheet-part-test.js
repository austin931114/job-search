// Tests the cheat sheet as the first part of set 1 (flow= in site/read.js) in Safari's engine, at the size of a phone, an iPad and a computer:
// the way from My plan through its areas to the answers, what is left out there, a concept in full and Back, the place that is kept, and that the
// sheet alone stays as it was. Run from the repository root:
//   node tests/sheet-part-test.js            add a folder to save pictures there: node tests/sheet-part-test.js /some/folder
// It needs Playwright with WebKit, which career-ops brings along. Without them it says so and passes. Each device gets its own server on a
// free port, with an answer log in a new temporary folder. The rules without a page (which plans, minutes, ticks) are in tests/ask-test.js and
// tests/practice-test.js.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), net = require('net'), { spawn } = require('child_process');
const CLOCK = require('./lib/clock.js'); // it is ten in the morning
const ROOT = path.join(__dirname, '..'), SHOTS = process.argv[2] || '';
let playwright = null;
[path.join(ROOT, 'career-ops', 'node_modules', 'playwright'), 'playwright', process.env.PLAYWRIGHT || ''].some((p) => { try { playwright = p && require(p); } catch (e) { playwright = null; } return playwright; });
if (!playwright || !fs.existsSync(playwright.webkit.executablePath())) { console.log('skipped: Playwright with WebKit is not on this computer\n\n0 passed, 0 failed'); process.exit(0); }
let pass = 0, fail = 0;
const PLAN = 'job=dc-tech&kind=tech&time=1d&role=dc-tech', DEVICES = { phone: { width: 390, height: 844 }, ipad: { width: 820, height: 1180 }, computer: { width: 1440, height: 900 } };
const freePort = () => new Promise((ok) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
async function serve() {
  const port = await freePort(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-part-test-')), base = 'http://localhost:' + port;
  const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/site/plan.html'); break; } catch (e) { await new Promise((ok) => setTimeout(ok, 100)); } }
  return { url: base + '/site/', stop() { server.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}
async function run(browser, U, name, size, out) {
  const c = await browser.newContext({ viewport: size, deviceScaleFactor: 2, hasTouch: true, isMobile: name === 'phone' }), p = await c.newPage(), errors = [];
  const check = (t, ok, d) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + ': ' + t + (ok || d == null ? '' : ' (' + (typeof d === 'string' ? d : JSON.stringify(d)) + ')')); };
  await CLOCK.browser(c); p.setDefaultTimeout(Number(process.env.WAIT) || 10000);
  const wrong = (s) => { if (!/due to access control checks/.test(s)) errors.push(s); };
  p.on('pageerror', (e) => wrong(e.message)); p.on('console', (m) => { if (m.type() === 'error') wrong(m.text()); });
  const text = (s) => p.$eval(s, (e) => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => ''), all = (s) => p.$$eval(s, (l) => l.filter((e) => e.offsetWidth || e.offsetHeight).map((e) => e.innerText.replace(/\s+/g, ' ').trim()));
  const shot = async (x) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, name + '-' + x + '.png') }); }, wide = () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), y = () => p.evaluate(() => Math.round(window.pageYOffset));
  const button = '[data-dock] .btn', drawn = async () => { await p.waitForSelector(button); await p.waitForFunction(() => document.querySelector('.area.on .c')); await p.waitForTimeout(100); };
  const card = async () => { await p.goto(U + 'plan.html?' + PLAN); await p.waitForSelector('.nextup .primary'); return text('.nextup'); }, go = async () => { await p.tap('.nextup .primary'); await drawn(); };
  const area = () => p.$eval('.area.on', (e) => e.getAttribute('data-of')), top = (s) => p.$eval(s, (e) => Math.round(e.getBoundingClientRect().top)), bar = () => p.$eval('[data-dock]', (e) => Math.round(e.getBoundingClientRect().top));
  try {
    // The sheet alone, as it was, with an area and a word that were chosen there.
    await p.goto(U + 'read.html?' + PLAN + '&v=15'); await p.waitForFunction(() => document.querySelector('.area.on .c')); await p.waitForTimeout(200);
    const alone = { sum: await text('[data-sum]'), first: await area() };
    check('the sheet alone has its lengths, Print and Customize, and no bar', (await all('[data-v], [data-print], [data-tab="custom"]')).length === 5 && !(await p.$('.dock, .ptabs')), await all('[data-v], [data-print], [data-tab]'));
    if (name === 'phone') await p.selectOption('[data-at]', 'net'); else await p.tap('[data-area="net"]');
    if (!(await all('[data-q]')).length) await p.tap('[data-filters]');
    await p.fill('[data-q]', 'fiber'); await p.waitForTimeout(350);

    // From My plan.
    check('My plan says what set 1 begins with', /about 45 min\. Read the cheat sheet and the answers, then a mock interview\. You can stop after any question\. Start/.test(await card()), await text('.nextup'));
    await go(); await shot('open');
    check('one tap opens the sheet as the first part, whatever was chosen on the sheet alone', (await all('.ptabs a')).join() === 'Cheat sheet,Read the answers,Mock interview' && await p.getAttribute('.ptabs [aria-current]', 'href') !== null && await area() === alone.first && await text('[data-sum]') === alone.sum, [await all('.ptabs a'), await area(), await text('[data-sum]'), alone]);
    check('it has one heading, one main button, and nothing to set', (await all('h1')).join() === 'Cheat sheet' && (await all('.btn.primary')).length === 1 && !(await all('[data-f], [data-v], [data-print], [data-tab], [data-filters], .after button')).length, await all('.btn, select'));
    check('the first concept stands high on the screen, and nothing is wider than it', await top('.area.on .c') < size.height * 0.55 && await wide() <= 0, [await top('.area.on .c'), await wide()]);
    check('the button is large enough for a finger', await p.$eval(button, (e) => e.offsetHeight) >= 44 && await bar() < size.height);
    // A concept in full has its own button, and Back leads to the same place.
    await p.evaluate(() => window.scrollTo(0, 400)); await p.waitForTimeout(350);
    const at = await y(), one = await p.$$eval('.area.on .cn', (l) => { const e = l.find((x) => { const r = x.getBoundingClientRect(); return r.top > 160 && r.bottom < window.innerHeight - 120; }); e.setAttribute('data-here', ''); return e.innerText.trim(); });
    await p.tap('[data-here]'); await p.waitForSelector('[data-one] h1'); await p.waitForTimeout(150);
    check('a concept in full stands alone', (await text('[data-one] h1')).startsWith(one) && !(await all('.dock')).length, [one, await text('[data-one] h1')]);
    await p.tap('[data-back]'); await p.waitForTimeout(300);
    check('and Back leads to the same place', Math.abs(await y() - at) <= 2 && (await all(button)).length === 1, [at, await y()]);
    // The end of an area stays above the bar.
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(100);
    check('the bar covers nothing at the end', await p.$$eval('.area.on .c', (l) => Math.max(...l.map((e) => Math.round(e.getBoundingClientRect().bottom)))) <= await bar());
    // From area to area.
    const word = await text(button); await p.tap(button); await p.waitForTimeout(150); const second = await area();
    check('the button leads to the next area, from its top', second !== alone.first && word.startsWith('Next: ') && (await all('.area')).length === 1 && await top('.area.on') >= 0 && await top('.area.on') < size.height / 2, [word, second, await top('.area.on')]); await shot('area');
    check('My plan goes on with it', /Part 1 of 3: cheat sheet, about 1\d min left\. 0 of 10 answered\. Continue/.test(await card()), await text('.nextup'));
    await go(); check('... at the same area', await area() === second, await area());
    let n = 0; while (await p.$('[data-dock] [data-next]') && n++ < 40) { await p.tap(button); await p.waitForTimeout(60); }
    check('after the last area comes the next part', await text(button) === 'Next: Read the answers', await text(button)); await shot('last');
    if (name !== 'phone') { await p.tap('[data-area="*"]'); await p.waitForTimeout(150); check('"All at once" leads there too', (await all('.area')).length > 3 && await text(button) === 'Next: Read the answers'); }
    await p.tap(button); await p.waitForSelector('[data-act=open]');
    check('it opens, and the sheet is done', /learn\.html\?set=1&/.test(p.url()) && (await all('.ptabs a')).join() === 'Cheat sheet Done,Read the answers,Mock interview', await all('.ptabs a')); await shot('answers');
    check('the plan is at part 2, and the time of the sheet is not left any more', /Part 2 of 3: read the answers, about 20 min left\. 0 of 10 answered\./.test(await card()) && await p.evaluate(() => { const o = window.StudyPlan.last ? window.StudyPlan.last() : null, s = window.Ask.plan(o || { job: 'dc-tech', kind: 'tech', time: '1d' }).sets[0]; return s.minutes - s.left; }) === 15, await text('.nextup'));
    // Back at the sheet, which is done: its button leads to the part that is open.
    await p.goto(U + 'practice.html?set=1&go=1&' + PLAN); await p.waitForSelector('.ptabs'); await p.tap('.ptabs a >> nth=0'); await drawn();
    while (await p.$('[data-dock] [data-next]') && n++ < 80) { await p.tap(button); await p.waitForTimeout(60); }
    check('the sheet can be read again, and leads to the open part', await text(button) === 'Next: Read the answers' && (await all('.ptabs .ok')).length === 1, await text(button));
    // The sheet alone is as the reader left it.
    await p.goto(U + 'read.html?' + PLAN + '&v=15'); await p.waitForFunction(() => document.querySelector('.area.on .c')); await p.waitForTimeout(200);
    const kept = [await p.inputValue('[data-q]'), await text('[data-sum]') !== alone.sum, !!(await p.$('.dock'))]; await p.fill('[data-q]', ''); await p.waitForTimeout(350);
    check('the sheet alone still has its own word and area', kept.join() === 'fiber,true,false' && await area() === 'net', kept.concat(await area()));
  } catch (e) { check('the test runs to its end', false, e.message.split('\n').slice(0, 3).join(' ') + ' ' + (e.stack.match(/sheet-part-test.js:\d+/) || [''])[0]); await shot('stopped'); }
  check('no page error', !errors.length, errors.join(' | ')); await c.close();
}
(async () => {
  const browser = await playwright.webkit.launch(), outs = {};
  await Promise.all(Object.keys(DEVICES).map(async (n) => { const s = await serve(); outs[n] = []; try { await run(browser, s.url, n, DEVICES[n], outs[n]); } finally { s.stop(); } }));
  await browser.close(); Object.keys(DEVICES).forEach((n) => console.log(outs[n].join('\n')));
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
