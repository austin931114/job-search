// Tests what a finger does on the cheat sheet (site/read.html) in Safari's engine, at the size of a phone and of an iPad: open and close,
// the three lengths, a concept in full and Back, the tab Customize, what the page remembers, and print. Run from the repository root:
//   node tests/read-page-test.js            add a folder to save pictures there: node tests/read-page-test.js /some/folder
// It needs Playwright with WebKit, which career-ops brings along. Without them it says so and passes. Each device gets its own server on a
// free port, with an answer log in a new temporary folder, because a server hands what one device saved to every other one.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), net = require('net'), { spawn } = require('child_process');
const ROOT = path.join(__dirname, '..'), SHOTS = process.argv[2] || '';
let playwright = null;
[path.join(ROOT, 'career-ops', 'node_modules', 'playwright'), 'playwright', process.env.PLAYWRIGHT || ''].some((p) => { try { playwright = p && require(p); } catch (e) { playwright = null; } return playwright; });
if (!playwright || !fs.existsSync(playwright.webkit.executablePath())) { console.log('skipped: Playwright with WebKit is not on this computer\n\n0 passed, 0 failed'); process.exit(0); }
let pass = 0, fail = 0;
// The phone and the iPad run side by side. Their lines are printed one device after the other.
function checker(out) { return (name, ok, detail) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')')); }; }
const PLAN = 'job=aws-support&kind=tech&time=1d', OTHER = 'job=devops&kind=tech&time=1d', DEVICES = { phone: { width: 390, height: 844 }, ipad: { width: 820, height: 1180 } };
const freePort = () => new Promise((ok) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
async function serve() {
  const port = await freePort(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'read-page-test-')), base = 'http://localhost:' + port;
  const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { ANSWERS_FILE: path.join(dir, 'answers.jsonl'), STATE_FILE: '' }), stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(base + '/site/read.html'); break; } catch (e) { await new Promise((ok) => setTimeout(ok, 100)); } }
  return { base, stop() { server.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}

async function run(browser, base, name, size, check) {
  const c = await browser.newContext({ viewport: size, deviceScaleFactor: 2, hasTouch: true, isMobile: name === 'phone' }), p = await c.newPage(), errors = [];
  p.setDefaultTimeout(Number(process.env.WAIT) || 10000);
  p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const say = (s) => name + ': ' + s, shot = async (x, o) => { if (SHOTS) await p.screenshot(Object.assign({ path: path.join(SHOTS, name + '-' + x + '.png') }, o)); };
  const open = async (q, wait) => { await p.goto(base + '/site/read.html' + (q ? '?' + q : '')); await p.waitForSelector(wait || '.area'); await p.waitForTimeout(80); };
  const ids = () => p.$$eval('[data-list] .c', (l) => l.map((x) => x.id)), y = () => p.evaluate(() => Math.round(window.pageYOffset));
  const visible = (s) => p.$eval(s, (e) => !!(e.offsetWidth || e.offsetHeight)), wide = () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  await open('', '.nextup');
  check(say('without a plan, the page asks for one'), /Choose an interview/.test(await p.textContent('main')));
  await open(PLAN);
  check(say('the 15 min version comes first'), await p.getAttribute('[data-v="15"]', 'aria-pressed') === 'true');
  const short = await ids(), print = () => p.$$eval('[data-print]', (l) => l.some((e) => e.offsetHeight > 0));
  check(say('an area is closed at first, with its count'), !(await visible('#in-net')) && await p.textContent('[data-area="net"] span') === short.length + ' concepts', await p.textContent('[data-area="net"]'));
  await p.tap('[data-area="net"]');
  check(say('... and a tap opens it'), await visible('#in-net') && await p.getAttribute('[data-area="net"]', 'aria-expanded') === 'true');
  await shot('15');
  check(say('15 min can be printed'), await print());
  await p.tap('[data-area="net"]');
  check(say('a second tap closes the area'), !(await visible('#in-net')));
  await p.tap('[data-area="net"]');
  await p.tap('[data-v="60"]'); await p.waitForSelector('.k');
  check(say('60 min can be printed'), await print());
  const long = await ids();
  check(say('60 min has every concept of 15 min, and more'), short.length > 10 && short.every((x) => long.includes(x)) && long.length > short.length, short.length + ' ' + long.length);
  await shot('60');

  // A concept in full, and Back.
  await p.evaluate(() => document.getElementById('c-tcp').scrollIntoView()); await p.waitForTimeout(350);
  const before = await y();
  await p.tap('#c-tcp .cn'); await p.waitForSelector('[data-one] .txt');
  check(say('a tap on a concept shows it in full'), await p.textContent('[data-one] h1') === 'TCP Transmission Control Protocol' && !(await visible('[data-list]')) && await y() === 0 && /c=tcp/.test(p.url()));
  check(say('... with its chart, its faults and its commands'), await p.$eval('[data-one]', (e) => !!e.querySelector('.chart svg') && /How it breaks/.test(e.textContent) && /How to check it/.test(e.textContent)));
  check(say('... and nothing wider than the screen'), await wide() <= 0, await wide());
  check(say('... and no title that ends twice, as in "fail?."'), !/[?!]\.(\s|$)/.test(await p.textContent('[data-one]')), (/.{30}[?!]\.(\s|$)/.exec(await p.textContent('[data-one]')) || [''])[0]);
  await shot('tcp');
  await p.goBack(); await p.waitForTimeout(150);
  check(say('Back returns to the same place in the list'), await visible('#c-tcp') && Math.abs(await y() - before) <= 2, before + ' ' + await y());
  await p.goForward(); await p.waitForSelector('[data-one] .txt');
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... and so does the link at the top'), await visible('#c-tcp') && Math.abs(await y() - before) <= 2 && !/c=tcp/.test(p.url()), before + ' ' + await y());

  check(say('... and the name of the concept has the focus again'), await p.evaluate(() => document.activeElement.getAttribute('data-c')) === 'tcp');
  await p.tap('#c-udp .cn'); await p.waitForSelector('[data-one] .txt');
  check(say('the page is called like the concept'), /^UDP/.test(await p.title()));
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... and like itself again in the list'), await visible('[data-list]') && !/[?&]c=/.test(p.url()) && await p.title() === 'Cheat sheet', p.url());
  await p.evaluate((y) => window.scrollTo(0, y), before); await p.waitForTimeout(50);

  // What the page remembers.
  await p.waitForTimeout(350); await p.goto(base + '/site/plan.html?' + PLAN); await p.waitForTimeout(300);
  await open('', '.k'); await p.waitForTimeout(200);
  check(say('the page comes back with the same plan, length and place'), await p.getAttribute('[data-v="60"]', 'aria-pressed') === 'true' && Math.abs(await y() - before) <= 2, before + ' ' + await y());
  await open(OTHER + '&v=60', '.k'); await p.waitForTimeout(100);
  check(say('... another plan starts at its top'), await y() === 0, await y());
  await p.evaluate(() => window.scrollTo(0, 200)); await p.waitForTimeout(350); await open(PLAN + '&v=60', '.k'); await p.waitForTimeout(100);
  check(say('... and does not move the place in this one'), Math.abs(await y() - before) <= 2, before + ' ' + await y());
  await open(PLAN + '&v=60&c=dns', '[data-one] .txt');
  check(say('a concept has its own address'), /^DNS/.test(await p.textContent('[data-one] h1')));
  check(say('... and the title has the focus, for a screen reader, without a ring around it'), await p.evaluate(() => document.activeElement.tagName === 'H1' && getComputedStyle(document.activeElement).outlineStyle === 'none'));
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... with a way to the list'), await visible('#c-dns'));

  // Full: one area, and its topics as closed parts.
  await p.tap('[data-v="full"]'); await p.waitForSelector('[data-topic="tcp"]');
  check(say('in Full the topics are closed parts'), await p.$$eval('[data-topic]', (l) => l.length > 10 && l.every((b) => b.getAttribute('aria-expanded') === 'false')));
  check(say('... and there is no button to print, because a closed topic has no text yet'), !(await print()));
  await p.tap('[data-topic="tcp"]'); await p.waitForSelector('#tin-tcp .txt');
  check(say('... and one opens with its concepts, charts and commands'), await p.$$eval('#tin-tcp article', (l) => l.length > 8) && await p.$$eval('#tin-tcp .chart svg', (l) => l.length > 1));
  check(say('... and fits the screen'), await wide() <= 0, await wide());
  await p.evaluate(() => document.getElementById('t-tcp').scrollIntoView()); await p.waitForTimeout(100); await shot('full');
  await open(PLAN + '&v=full', '#tin-tcp .txt');
  check(say('... and is still open after a reload'), await visible('#tin-tcp'));

  // Customize.
  await p.tap('[data-tab="custom"]'); await p.waitForSelector('.set');
  check(say('Customize starts with the automatic sheet'), !(await visible('.reset')) && /follows your plan by itself/.test(await p.textContent('.note')));
  check(say('... with its areas closed, also when they are open on the sheet'), !(await visible('[data-on="dns"]')) && !(await print()));
  await p.tap('[data-area]'); await shot('customize');
  await p.tap('[data-on="dns"]'); await p.waitForTimeout(150);
  check(say('a topic can be turned off'), /^1 change/.test(await p.textContent('.reset')) && !(await p.isChecked('[data-on="dns"]')));
  await p.tap('.tp:has([data-on="hybrid"]) summary'); await p.selectOption('[data-pin="bgp"]', '15'); await p.waitForTimeout(150);
  const cut = await p.$$eval('select', (l) => { const c = document.createElement('canvas').getContext('2d'); return l.filter((s) => s.offsetWidth).filter((s) => { const f = getComputedStyle(s); c.font = f.fontWeight + ' ' + f.fontSize + ' ' + f.fontFamily; return c.measureText(s.selectedOptions[0].text).width > s.clientWidth - parseFloat(f.paddingLeft) - parseFloat(f.paddingRight); }).map((s) => s.selectedOptions[0].text); });
  check(say('... and every choice can be read as a whole'), !cut.length, [...new Set(cut)].join(', '));
  // The security group belongs to two topics, so it stands here twice.
  await p.tap('.tp:has([data-on="firewalls"]) summary'); await p.focus('.tp:has([data-on="firewalls"]) [data-pin="security-group"]');
  await p.selectOption('.tp:has([data-on="firewalls"]) [data-pin="security-group"]', '15'); await p.waitForTimeout(150);
  check(say('after a change the focus is where it was, also for a concept of two topics'), await p.$$eval('[data-pin="security-group"]', (l) => l.length) === 2 && await p.evaluate(() => { const e = document.activeElement, t = e.closest('.tp'); return e.getAttribute('data-pin') === 'security-group' && !!t && !!t.querySelector('[data-on="firewalls"]'); }));
  await p.selectOption('[data-part="ex"]', '15'); await p.waitForTimeout(150);
  await p.tap('[data-tab="read"]'); await p.waitForSelector('[data-v]'); await p.tap('[data-v="15"]'); await p.waitForSelector('.k');
  let now = await ids();
  const labels = () => p.$$eval('[data-list] .k', (l) => [...new Set(l.map((e) => e.textContent))].join(' '));
  check(say('... and leaves the sheet, and a concept can be made Must know'), !now.includes('c-dns') && now.includes('c-bgp'), now.join(' '));
  check(say('... and 15 min can have the examples too'), await labels() === 'What it is: Example:', await labels());
  await open(PLAN); now = await ids();
  check(say('... also after a reload'), !now.includes('c-dns') && now.includes('c-bgp') && await labels() === 'What it is: Example:');
  await open(OTHER); now = await ids();
  check(say('... but only for this plan'), !now.includes('c-bgp') && now.length > 0 && await labels() === '', now.join(' ') + ' ' + await labels());
  await open(PLAN + '&tab=custom', '.set'); await p.tap('[data-reset]'); await p.waitForTimeout(150); await p.tap('[data-tab="read"]'); await p.waitForSelector('.c');
  check(say('one button brings the automatic sheet back'), (await ids()).join() === short.join());

  // Print.
  await p.tap('[data-area="net"]'); const closed = !(await visible('#in-net')); await p.emulateMedia({ media: 'print' });
  check(say('print shows every area open, without buttons and links to questions'), closed && await visible('#in-net') && !(await visible('.pick')) && !(await visible('.pq')) && !(await print()));
  await p.emulateMedia({ media: 'screen' }); await p.tap('[data-area="net"]');
  const small = await p.$$eval('[data-list] button, [data-list] .pq', (l) => l.filter((b) => b.offsetHeight && b.offsetHeight < 44).map((b) => b.textContent + ' ' + b.offsetHeight));
  check(say('every button and every link to questions is at least 44 px high'), await visible('.pq') && !small.length, small.join(', '));
  const topic = await p.$eval('.topic', (e) => e.id.slice(2)); await p.tap('#t-' + topic + ' .pq'); await p.waitForSelector('#learn h1');
  check(say('the small link of a topic leads to its questions'), new RegExp('/learn\\.html\\?.*topic=' + topic + '(&|$)').test(p.url()), p.url());
  for (const [title, from] of [['My plan', 'plan.html?' + PLAN], ['the start page', 'index.html']]) {
    await p.goto(base + '/site/' + from); await p.waitForSelector('.nextup'); await p.tap('.nextup + .rows2 a'); await p.waitForSelector('.area');
    check(say('the row "Cheat sheet" on ' + title + ' opens the sheet of the plan'), /\/read\.html\?job=aws-support&kind=tech/.test(p.url()) && /Cloud support engineer: technical round/.test(await p.textContent('[data-head]')), p.url());
  }
  check(say('no script errors'), !errors.length, errors.slice(0, 3).join(' | '));
  await c.close();
}

(async () => {
  let browser; const lines = [];
  try {
    browser = await playwright.webkit.launch();
    await Promise.all(Object.keys(DEVICES).map(async (d, i) => {
      const out = lines[i] = [], check = checker(out), site = await serve();
      try { await run(browser, site.base, d, DEVICES[d], check); } catch (e) { check(d + ': the test ran to its end', false, String(e.message).split('\n').slice(0, 3).join(' ')); }
      site.stop();
    }));
  } catch (e) { lines.push([]); checker(lines[lines.length - 1])('the browser starts', false, String(e.message).split('\n')[0]); }
  lines.forEach((l) => l.forEach((x) => console.log(x)));
  if (browser) await browser.close();
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
