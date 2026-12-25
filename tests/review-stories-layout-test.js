// Tests in a real browser the layout of Review and My stories, at the size of a phone, an iPad and a computer: nothing is wider than the
// screen, the main button is on the first screen, tabs stay in reach, and a wide screen is used. The stories are made up. Run from the
// repository root:
//   node tests/review-stories-layout-test.js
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
  const port = await freePort(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-stories-test-')), base = 'http://localhost:' + port;
  const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { CLAUDE_BIN: '/usr/bin/false', ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/site/plan.html'); break; } catch (e) { await new Promise((ok) => setTimeout(ok, 100)); } }
  return { url: base + '/site/', stop() { server.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}
async function run(browser, U, name, size, out) {
  const phone = size.width < 640, computer = size.width >= 1056, c = await browser.newContext({ viewport: size, hasTouch: size.width < 1200, isMobile: size.width < 1200 }), p = await c.newPage(), errors = [];
  const check = (t, ok, d) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + ': ' + t + (ok || d == null ? '' : ' (' + JSON.stringify(d) + ')')); };
  await CLOCK.browser(c); p.setDefaultTimeout(10000);
  p.on('pageerror', (e) => { if (!/due to access control checks/.test(e.message)) errors.push(e.message); });
  const box = (s) => p.$eval(s, (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, r: r.right, b: r.bottom }; });
  const wide = async (t) => { const w = await p.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility() && r.width > 1 && !e.closest('.sr, .sr-only, svg') && (r.right > innerWidth + 1 || r.left < -1); }).slice(0, 3).map((e) => e.tagName + '.' + e.className)); check('nothing is wider than the screen: ' + t, !w.length, w); };
  const go = async (u, s) => { await p.goto(U + u); await p.waitForSelector(s); };
  try {
    // ---------------------------------------------------------------- a mock interview, a highlight, and stories for the first questions
    await go('plan.html?' + PLAN, '.nextup .primary');
    await go('mock.html?topic=dns&n=3&start=1&' + PLAN, '#done');
    for (let i = 0; i < 3; i++) { await p.waitForSelector('#done, .last', { state: 'visible' }); if (!await p.isVisible('#done')) break; await p.click('#done'); await p.waitForSelector('[data-r]'); await p.waitForTimeout(80); await p.click(i === 0 && await p.$('[data-r=got]') ? '[data-r=got]' : '[data-r=again]'); await p.waitForTimeout(200); }
    await go('behavioral.html?role=support', '.hub');
    await p.evaluate(() => { const S = window.Stories.make(window.BEHAVIORAL); window.Prep.update((s) => { const b = s.beh = s.beh || {}; S.first('support').concat(S.talks).forEach((k, i) => { const q = S.lead(k.id, 'support'), x = { title: 'The parcel sorter ' + i, s: 'A parcel shop sorted 300 parcels a day by hand.', t: 'I had to find a faster way.', a: 'I grouped the shelves by street.', r: 'Wrong shelves fell from 1 in 20 to 1 in 200.', text: 'I run a parcel shop, and I like it when things arrive.' }; S.change(b, 'support', () => S.write(b, 's:' + q, x, '2026-12-24')); }); }); });
    // ---------------------------------------------------------------- Review
    await go('review.html?tab=missed&role=support', '#list .rows2 li'); await p.waitForTimeout(300);
    for (const t of ['missed', 'important', 'highlights', 'history']) { await p.click('[data-tab=' + t + ']'); await wide('Review, ' + t); }
    await p.click('[data-tab=missed]');
    const n = await p.$eval('[data-tab=missed] small', (e) => Number(e.textContent.replace(/\D/g, ''))), rows = (await p.$$('#list .rows2 li')).length;
    check('the list of missed questions is as long as its tab says', n > 0 && rows === n, [n, rows]);
    check('the main button of Review and the four lists are on the first screen', (await box('.nextup .primary')).b < size.height && (await box('.pick.four')).b < size.height, [await box('.nextup .primary'), await box('.pick.four')]);
    check('there is one main button', (await p.$$('main .btn.primary')).length === 1);
    if (computer) check('the list stands beside the card, right under its tabs', (await box('#list')).x > (await box('.nextup')).r && (await box('#list')).y - (await box('.pick.four')).b < 30 && Math.abs((await box('.pick.four')).y - (await box('.nextup')).y) < 12, [await box('#list'), await box('.nextup'), await box('.pick.four')]);
    else check('the number and Start are close to the list', (await box('#list')).y < size.height * (size.height < 700 ? 1 : 0.75), await box('#list'));
    if (!phone) check('the plan stands beside the title', (await box('#of')).x > (await box('h1')).r && (await box('#of')).y < (await box('h1')).b, [await box('#of'), await box('h1')]);
    await p.addStyleTag({ content: '#list { min-height: 250vh; }' }); await p.evaluate(() => window.scrollTo(0, 1200)); await p.waitForTimeout(100);
    const t = await box('.pick.four'); check('the four lists stay in reach while a long one scrolls', t.y >= 0 && t.y < 90, t);
    if (phone) check('and the menu of the site makes room', (await box('header')).b < 0);
    await p.click('[data-tab=history]'); await p.waitForTimeout(100);
    { const l = await box('#list'), k = await box('.pick.four'); check('another list begins at its top', l.y >= k.b - 1 && l.y < k.b + 40, [l, k]); }
    // ---------------------------------------------------------------- one session
    await p.click('#list .rows2 a'); await p.waitForSelector('.past [data-area]'); await wide('one session');
    if (!phone) {
      check('a session opens with the first question that was missed', /was-missed/.test(await p.$eval('.past [aria-pressed=true]', (e) => e.closest('li').className)));
      check('Again stands beside the result', (await box('.result .tools')).x > (await box('h1')).r && (await box('.result .tools')).y < (await box('.result .lead')).b);
    }
    // ---------------------------------------------------------------- My stories
    await go('behavioral.html?role=support', '.nextup .primary'); await wide('My stories');
    check('the story to tell next is on the first screen', (await box('.nextup .primary')).b < size.height, await box('.nextup .primary'));
    for (const v of ['all', 'pick']) { await go('behavioral.html?role=support&view=' + v, 'h1'); await wide('My stories, ' + v); }
    await go('behavioral.html?role=support&view=bank', '.shelves'); await wide('the story bank');
    const col = await p.$$eval('.shelves > div', (a) => a.map((e) => Math.round(e.getBoundingClientRect().left)));
    check('the story bank has ' + (phone ? 'one column' : 'two columns'), col.length === 2 && (phone ? col[0] === col[1] : col[0] < col[1]), col);
    await go('behavioral.html?role=support&employer=amazon', '.emp .extra'); await wide('one employer');
    const seen = () => p.$$eval('.emp [data-of]', (a) => a.filter((e) => e.checkVisibility()).map((e) => e.getAttribute('data-of')));
    if (computer) {
      check('the values of an employer stay open beside the answers', (await seen()).join() === 'vals,would' && !(await p.isVisible('[data-pane=vals]')) && (await box('[data-of=would]')).x > (await box('[data-of=vals]')).r - 1, await seen());
      await p.click('[data-pane=more]'); check('also with another tab', (await seen()).join() === 'vals,more', await seen());
    } else {
      check('the values of an employer come first, and the rest is a tab', (await seen()).join() === 'vals', await seen());
      await p.evaluate(() => window.scrollTo(0, 900)); await p.waitForTimeout(100); await p.click('[data-pane=would]'); await p.waitForTimeout(100);
      check('another tab begins at its top', (await seen()).join() === 'would' && (await box('[data-of=would]')).y > 40 && (await box('[data-of=would]')).y < 260, await box('[data-of=would]'));
    }
    await p.selectOption('#emp', ''); await p.waitForSelector('.empty'); check('with no employer chosen, the page says what to do', /Choose an employer/.test(await p.textContent('.empty')));
    await p.selectOption('#emp', 'microsoft'); await p.waitForFunction(() => /microsoft/.test(location.search)); await wide('another employer');
    // ---------------------------------------------------------------- one story
    const ask = await p.evaluate(() => { const S = window.Stories.make(window.BEHAVIORAL); return S.lead(S.first('support')[0].id, 'support'); });
    await go('behavioral.html?role=support&q=' + ask, '.mine .tale'); await wide('one story');
    check('the text of a story is not bold', Number(await p.$eval('.tale dd', (e) => getComputedStyle(e).fontWeight)) < 500, await p.$eval('.tale dd', (e) => getComputedStyle(e).fontWeight));
    if (size.height > 700) check('the text of the story begins in the upper half', (await box('.tale')).y < size.height * 0.56, await box('.tale'));
    await p.click('#edit'); await p.waitForSelector('#story textarea'); await wide('the form of a story');
    check('no script error', !errors.length, errors);
  } catch (e) { check('the test ran to its end', false, e.message.split('\n')[0]); }
  await c.close();
}
(async () => {
  const browser = await playwright.webkit.launch(), SIZES = [['phone', { width: 390, height: 844 }], ['small phone', { width: 320, height: 568 }], ['iPad', { width: 820, height: 1180 }], ['iPad sideways', { width: 1180, height: 820 }], ['computer', { width: 1440, height: 900 }]];
  await Promise.all(SIZES.map(async ([name, size]) => { const out = [], s = await serve(); try { await run(browser, s.url, name, size, out); } finally { s.stop(); } console.log(out.join('\n')); }));
  await browser.close();
  console.log('\n' + pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
