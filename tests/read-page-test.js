// Tests what a finger does on the cheat sheet (site/read.html) in Safari's engine, at the size of a phone, an iPad and a computer: open and
// close, the three lengths, the filters, a concept and a topic in full and Back, the tab Customize, what the page remembers, and print. Run
// from the repository root:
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
// The devices run side by side. Their lines are printed one device after the other.
function checker(out) { return (name, ok, detail) => { if (ok) pass++; else fail++; out.push((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')')); }; }
const PLAN = 'job=aws-support&kind=tech&time=1d', OTHER = 'job=devops&kind=tech&time=1d', DEVICES = { phone: { width: 390, height: 844 }, ipad: { width: 820, height: 1180 }, computer: { width: 1440, height: 900 } };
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
  // WebKit reports the texts that were still on their way when the test left a page. That is no fault of the page.
  const wrong = (s) => { if (!/\/site\/files\?.*due to access control checks/s.test(s)) errors.push(s); };
  p.on('pageerror', (e) => wrong(e.message)); p.on('console', (m) => { if (m.type() === 'error') wrong(m.text()); });
  const say = (s) => name + ': ' + s, shot = async (x, o) => { if (SHOTS) await p.screenshot(Object.assign({ path: path.join(SHOTS, name + '-' + x + '.png') }, o)); };
  const open = async (q, wait) => { await p.goto(base + '/site/read.html' + (q ? '?' + q : '')); await p.waitForSelector(wait || '.area.on'); await p.waitForTimeout(80); };
  const ids = () => p.$$eval('[data-list] .c', (l) => l.map((x) => x.id.slice(2))), y = () => p.evaluate(() => Math.round(window.pageYOffset)), sum = () => p.textContent('[data-sum]');
  const visible = (s) => p.$$eval(s, (l) => l.some((e) => !!(e.offsetWidth || e.offsetHeight))), wide = () => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  // The areas that are not shown get their text a little later. This waits for all of them.
  const filled = () => p.waitForFunction(() => { const l = Array.from(document.querySelectorAll('.area .in')); return l.length && l.every((e) => e.querySelector('.c, tr, .tl, .fig')); });
  // Shows an area: in the field on a phone, in the list on a larger screen. '*' is the whole sheet.
  const area = async (id) => { if (await visible('[data-at]')) await p.selectOption('[data-at]', id); else await p.tap('[data-area="' + id + '"]'); await p.waitForTimeout(50); await settled(); };
  const near = async (before) => Math.abs(await y() - before) <= 2, pick = async (sel, v) => { await p.selectOption(sel, v); await p.waitForTimeout(150); };
  // What the page draws after a change of the filters: wait until no area says "Loading".
  const settled = () => p.waitForFunction(() => { const s = document.querySelector('[data-sum]'); return s && s.textContent && !/Loading/.test(document.querySelector('[data-list]').textContent); });
  const filter = async (k, v) => { if (!(await visible('[data-f="' + k + '"]'))) await p.tap('[data-filters]'); await p.selectOption('[data-f="' + k + '"]', v); await p.waitForTimeout(50); await settled(); };
  const type = async (s) => { if (!(await visible('[data-q]'))) await p.tap('[data-filters]'); await p.fill('[data-q]', s); await p.waitForTimeout(260); await settled(); };
  // The choices that are too long for their list, also those that are not chosen now.
  const cut = () => p.$$eval('select', (l) => { const c = document.createElement('canvas').getContext('2d'); return [...new Set(l.filter((s) => s.offsetWidth).flatMap((s) => { const f = getComputedStyle(s); c.font = f.fontWeight + ' ' + f.fontSize + ' ' + f.fontFamily; return Array.from(s.options).map((o) => o.text).filter((x) => c.measureText(x).width > s.clientWidth - parseFloat(f.paddingLeft) - parseFloat(f.paddingRight) + 1); }))]; });
  const low = () => p.$$eval('main button, main select, main input:not([type="checkbox"]), main .pq, main [data-t]', (l) => l.filter((b) => b.offsetHeight && b.offsetHeight < 44).map((b) => (b.textContent || b.type).slice(0, 30) + ' ' + b.offsetHeight));

  await open('', '.nextup');
  check(say('without a plan, the page asks for one'), /Choose an interview/.test(await p.textContent('main')));

  // 15 min: one line for each concept.
  await open(PLAN);
  check(say('the 15 min version comes first'), await p.getAttribute('[data-v="15"]', 'aria-pressed') === 'true');
  const print = () => visible('[data-print]');
  const onNow = () => p.$$eval('.area', (l) => l.filter((e) => e.offsetHeight).map((e) => e.getAttribute('data-of'))), atTop = () => p.$eval('[data-areas]', (e) => Math.round(e.getBoundingClientRect().top));
  await settled();
  check(say('the first area stands there at once, and only that one'), (await onNow()).length === 1 && await p.$eval('.area', (e) => !!e.offsetHeight && !!e.querySelector('.c')), await onNow());
  check(say('nothing on the page opens and closes with an arrow'), !(await p.$('main details, .area [aria-expanded], [data-choose] [aria-expanded]')));
  check(say(name === 'phone' ? 'the areas are in one field' : 'the areas are in a list beside the text'), await visible('[data-at]') === (name === 'phone') && await visible('[data-area]') === (name !== 'phone'));
  const second = await p.textContent('[data-next]'); await p.$eval('[data-next]', (e) => e.scrollIntoView()); await p.tap('[data-next]'); await settled(); await p.waitForTimeout(100);
  check(say('"Next" at the end says which area of how many, and shows it from its top'), second.replace(/ \(2 of \d+\)$/, '') === 'Next: ' + await p.$eval('.area.on h2', (e) => e.firstChild.textContent) && / \(2 of \d+\)$/.test(second) && (await onNow()).length === 1 && await atTop() >= 0 && await atTop() < size.height / 2, second + ' ' + await atTop());
  await area('net');
  check(say('a tap shows another area, with its count'), (await onNow()).join() === 'net' && await p.$eval('[data-area="net"]', (e) => e.getAttribute('aria-pressed')) === 'true' && await p.inputValue('[data-at]') === 'net' && await p.$$eval('#in-net .c', (l) => l.length) === parseInt(await p.textContent('[data-of="net"] h2 span'), 10));
  check(say('... each concept is a name and one short line, without a tag and without a link to questions'), await p.$$eval('#in-net .c', (l) => l.every((e) => e.querySelectorAll('.pt').length === 1 && !e.querySelector('.lv, .k'))) && !(await visible('.pq')) && !(await visible('.topic')));
  if (name === 'computer') check(say('... in columns, because there is room'), await p.$$eval('#in-net .c', (l) => new Set(l.map((e) => Math.round(e.getBoundingClientRect().left))).size) >= 2);
  await shot('15');
  check(say('15 min can be printed'), await print());
  await area('*'); await p.waitForFunction(() => Array.from(document.querySelectorAll('.area .in')).every((e) => e.querySelector('.c, tr')));
  check(say('"All at once" shows every area'), (await onNow()).length > 5 && !(await visible('[data-next]')));
  check(say('... and nothing is wider than the screen'), await wide() <= 0, await wide());
  await p.waitForTimeout(400); const short = await ids();

  await area('net');

  // 60 min: topics with their concepts, in four parts.
  await p.tap('[data-v="60"]'); await p.waitForSelector('#in-net .k'); await filled();
  const long = await ids();
  check(say('60 min has every concept of 15 min, and more'), short.length > 50 && short.every((x) => long.includes(x)) && long.length > short.length, short.length + ' ' + long.length + ' ' + short.filter((x) => !long.includes(x)).join(' '));
  check(say('... under its topics, each with one link to its questions'), await p.$$eval('#in-net .topic', (l) => l.length > 5 && l.every((e) => e.querySelectorAll('.pq').length === 1)));
  check(say('... with tags and tables, and it can be printed'), await visible('#in-net .lv') && await visible('#in-net .facts') && await visible('#in-net .pairs') && await print());
  check(say('... and nothing is wider than the screen'), await wide() <= 0, await wide());
  await shot('60');

  // The layout: the first concept stands high on the screen, and the rows are read from left to right.
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(50);
  const first = await p.$eval('#in-net .c', (e) => Math.round(e.getBoundingClientRect().top)), limit = name === 'phone' ? 390 : 345;
  check(say('the first concept is high on the screen'), first > 0 && first <= limit, first + ' of ' + limit);
  if (name === 'computer') check(say('60 min reads row by row: the second topic stands beside the first'), await p.$$eval('#in-net .topic', (l) => { const a = l[0].getBoundingClientRect(), b = l[1].getBoundingClientRect(); return a.top === b.top && b.left > a.right; }));
  if (name === 'phone') {
    await p.evaluate(() => window.scrollTo(0, 1500)); await p.waitForTimeout(80);
    check(say('while reading, only the field with the area stays, at the top'), await p.evaluate(() => { const r = document.querySelector('[data-at]').getBoundingClientRect(); return r.top >= 0 && r.top < 12 && document.querySelector('header.top').getBoundingClientRect().bottom <= 0; }));
  }

  // A concept in full, and Back.
  await p.evaluate(() => document.getElementById('c-tcp').scrollIntoView()); await p.waitForTimeout(350);
  const before = await y();
  await p.tap('#c-tcp .cn'); await p.waitForSelector('[data-one] .txt');
  check(say('a tap on a concept shows it in full'), await p.textContent('[data-one] h1') === 'TCP Transmission Control Protocol' && !(await visible('[data-list]')) && await y() === 0 && /c=tcp/.test(p.url()));
  check(say('... with its chart, its faults, its commands and its sources, and nothing to open'), await p.$eval('[data-one]', (e) => !!e.querySelector('.chart svg') && /How it breaks/.test(e.textContent) && /How to check it/.test(e.textContent) && !!e.querySelector('.srclist') && !e.querySelector('details, [aria-expanded]')));
  check(say('... and nothing wider than the screen'), await wide() <= 0, await wide());
  check(say('... and no title that ends twice, as in "fail?."'), !/[?!]\.(\s|$)/.test(await p.textContent('[data-one]')), (/.{30}[?!]\.(\s|$)/.exec(await p.textContent('[data-one]')) || [''])[0]);
  await shot('tcp');
  await p.goBack(); await p.waitForTimeout(150);
  check(say('Back returns to the same place in the list'), await visible('#c-tcp') && await near(before), before + ' ' + await y());
  await p.goForward(); await p.waitForSelector('[data-one] .txt');
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... and so does the link at the top'), await visible('#c-tcp') && await near(before) && !/c=tcp/.test(p.url()), before + ' ' + await y());
  check(say('... and the name of the concept has the focus again'), await p.evaluate(() => document.activeElement.getAttribute('data-c')) === 'tcp');
  await p.tap('#c-udp .cn'); await p.waitForSelector('[data-one] .txt');
  check(say('the page is called like the concept'), /^UDP/.test(await p.title()));
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... and like itself again in the list'), await visible('[data-list]') && !/[?&]c=/.test(p.url()) && await p.title() === 'Cheat sheet', p.url());
  await p.evaluate((y) => window.scrollTo(0, y), before); await p.waitForTimeout(50);

  // What the page remembers.
  await p.waitForTimeout(350); await p.goto(base + '/site/plan.html?' + PLAN); await p.waitForTimeout(300);
  await open('', '#in-net .k'); await settled(); await p.waitForTimeout(200);
  check(say('the page comes back with the same plan, length and place'), await p.getAttribute('[data-v="60"]', 'aria-pressed') === 'true' && await near(before), before + ' ' + await y());
  check(say('... and the same area'), (await onNow()).join() === 'net', await onNow());
  await open(OTHER + '&v=60', '.k'); await settled(); await p.waitForTimeout(100);
  check(say('... another plan starts at its top'), await y() === 0, await y());
  await p.evaluate(() => window.scrollTo(0, 200)); await p.waitForTimeout(350); await open(PLAN + '&v=60', '#in-net .k'); await settled(); await p.waitForTimeout(150);
  check(say('... and does not move the place in this one'), await near(before), before + ' ' + await y());
  await open(PLAN + '&v=60&c=dns', '[data-one] .txt');
  check(say('a concept has its own address'), /^DNS/.test(await p.textContent('[data-one] h1')));
  check(say('... and the title has the focus, for a screen reader, without a ring around it'), await p.evaluate(() => document.activeElement.tagName === 'H1' && getComputedStyle(document.activeElement).outlineStyle === 'none'));
  await p.tap('[data-back]'); await p.waitForTimeout(150);
  check(say('... with a way to the list'), await visible('#c-dns'));

  // Full: a list of topics. Each one is a page of its own.
  await p.tap('[data-v="full"]'); await p.waitForSelector('#in-net [data-t="dns"]'); await settled();
  check(say('Full is a list of topics with the names of their concepts'), await p.$$eval('#in-net [data-t]', (l) => l.length > 10 && l.every((e) => e.querySelector('small').textContent.split(', ').length >= 3)) && !(await ids()).length);
  check(say('... and there is no button to print: that would be a book'), !(await print()));
  await p.evaluate(() => document.querySelector('[data-t="dns"]').scrollIntoView()); await p.waitForTimeout(350); await shot('full');
  const list = await y();
  await p.tap('[data-t="dns"]'); await p.waitForSelector('[data-one] article .txt');
  check(say('a topic opens as a page, with its concepts, charts and commands'), await p.textContent('[data-one] h1') === 'DNS' && await p.$$eval('[data-one] article', (l) => l.length > 5) && !!(await p.$('[data-one] .chart svg')) && /How to check it/.test(await p.textContent('[data-one]')) && /t=dns/.test(p.url()) && /^DNS, /.test(await p.title()));
  if (name === 'computer') {
    check(say('... with each chart beside its text'), await p.$$eval('[data-one] .pic', (l) => l.length > 0 && l.every((e) => e.children[0].getBoundingClientRect().left >= e.children[1].getBoundingClientRect().right)));
    await p.tap('.toc li:nth-child(3) button'); await p.waitForTimeout(100);
    check(say('... and a list of its concepts that leads to them and marks the one that is read'), await p.evaluate(() => { const b = document.querySelector('.toc [aria-current]'), el = document.getElementById('c-' + b.getAttribute('data-jump')) && document.querySelector('.body #c-' + b.getAttribute('data-jump')), t = el.getBoundingClientRect().top; return b === document.querySelectorAll('.toc button')[2] && t > 50 && t < 160 && document.querySelectorAll('.toc [aria-current]').length === 1; }));
  }
  check(say('... and no line of text is too long to read'), await p.$$eval('[data-one] .full p, [data-one] .full li', (l) => l.every((e) => e.offsetWidth <= 46 * 16)));
  check(say('... with one link to its questions and one list of sources, and nothing to open'), await p.$$eval('[data-one] .pq', (l) => l.length) === 1 && await p.$$eval('[data-one] .srclist', (l) => l.length) === 1 && !(await p.$('[data-one] details, [data-one] [aria-expanded]')));
  check(say('... and nothing wider than the screen'), await wide() <= 0, await wide());
  await shot('topic');
  const next = await p.textContent('.after a'); await p.evaluate(() => document.querySelector('.after a').scrollIntoView()); await p.waitForTimeout(50); const end = await y();
  await p.tap('.after a'); await p.waitForFunction(() => document.querySelector('[data-one] h1') && document.querySelector('[data-one] h1').textContent !== 'DNS' && document.querySelector('[data-one] article .txt'));
  check(say('"Next" at the end leads to the next topic'), next.replace(/ \(.*/, '') === 'Next: ' + await p.textContent('[data-one] h1') && await y() === 0, next + ', ' + await p.textContent('[data-one] h1'));
  await p.goBack(); await p.waitForFunction(() => document.querySelector('[data-one] h1') && document.querySelector('[data-one] h1').textContent === 'DNS'); await p.waitForTimeout(100);
  check(say('... Back leads to the end of the one before'), await near(end), end + ' ' + await y());
  await p.goForward(); await p.waitForFunction(() => document.querySelector('[data-one] h1') && document.querySelector('[data-one] h1').textContent !== 'DNS'); await p.tap('[data-back]'); await p.waitForTimeout(200);
  check(say('... and the link at the top to the list, at the same place'), await visible('[data-list]') && await near(list) && !/[?&]t=/.test(p.url()), list + ' ' + await y() + ' ' + p.url());

  // The filters.
  await p.tap('[data-v="60"]'); await settled(); await p.evaluate(() => window.scrollTo(0, 0));
  check(say(name === 'computer' ? 'the filters are in view' : 'the filters wait behind a button'), await visible('[data-f="kind"]') === (name === 'computer') && await visible('[data-filters]') === (name !== 'computer') && await visible('[data-q]') === (name !== 'phone'));
  await filter('kind', 'commands');
  check(say('only the commands: the tables of commands and nothing else, with a count'), !(await ids()).length && await visible('.commands') && !(await visible('.facts')) && !(await visible('.pairs')) && /^\d+ commands in \d+ areas\./.test(await sum()), await sum());
  if (name === 'phone') check(say('... and the button says how many filters are on'), await p.textContent('[data-filters]') === 'Filters (1)', await p.textContent('[data-filters]'));
  await shot('commands');
  await filter('kind', 'charts'); await p.waitForSelector('.fig svg');
  check(say('only the charts'), !(await ids()).length && !(await visible('.tb')) && /^\d+ charts? in/.test(await sum()), await sum());
  await filter('kind', ''); await area('net');
  await filter('sort', 'az');
  const names = await p.$$eval('#in-net .cn', (l) => l.map((e) => e.textContent.toLowerCase()));
  check(say('A to Z'), names.length > 10 && names.join() === names.slice().sort((a, b) => a.localeCompare(b)).join(), names.slice(0, 8).join(', '));
  check(say('every choice can be read as a whole'), !(await cut()).length, (await cut()).join(', '));
  await open(PLAN + '&v=60', '#in-net .c'); await settled();
  check(say('the filters are still there after a reload'), (await onNow()).join() === 'net' && await p.inputValue('[data-f="sort"]') === 'az');
  // Filters belong to one plan: the area Networking and A to Z are of no use in a recruiter call.
  await open('job=aws-support&kind=recruiter&time=1d&v=60'); await settled();
  check(say('another plan has its own filters'), await p.$$eval('.area', (l) => l.length) > 1 && (await onNow()).join() !== 'net' && await p.inputValue('[data-f="sort"]') === '' && await p.textContent('[data-filters]') === 'Filters', await p.textContent('[data-filters]'));
  await open(PLAN + '&v=60', '#in-net .c'); await settled();
  check(say('... and the first one still has those of before'), (await onNow()).join() === 'net' && await p.inputValue('[data-f="sort"]') === 'az');
  await p.tap('[data-clear]'); await settled();
  check(say('one tap clears them, and the area stays'), (await onNow()).join() === 'net' && await p.inputValue('[data-f="sort"]') === '' && !(await visible('[data-clear]')));
  await type('certificate');
  const found = await p.$$eval('[data-list] .c, [data-list] tr', (l) => l.map((e) => e.textContent));
  check(say('typed words leave only what has them, open and with a count'), found.length > 2 && found.every((s) => /certificate/i.test(s)) && (await sum()).startsWith(found.length + ' matches in '), await sum() + ' ' + found.length + ' ' + (found.find((s) => !/certificate/i.test(s)) || '').slice(0, 60));
  check(say('... and the cursor stays in the box'), await p.evaluate(() => document.activeElement.hasAttribute('data-q')));
  await shot('words');
  await p.tap('[data-v="full"]'); await settled(); await p.waitForSelector('.c');
  check(say('... also in Full, where each match is one line'), await p.$$eval('.c', (l) => l.length > 3 && l.every((e) => e.querySelectorAll('.pt').length === 1)) && /^\d+ matches in/.test(await sum()), await sum());
  // What a filter counts or sorts can stand in a text that is loaded later. The page waits for it.
  await type(''); await filter('kind', 'pairs'); const pairs = await sum(); await p.waitForTimeout(500); await p.tap('[data-v="60"]'); await settled(); await p.tap('[data-v="full"]'); await settled();
  check(say('the count of the comparisons is right from the start'), await sum() === pairs && /^\d+ comparisons in/.test(pairs), pairs + ' ' + await sum());
  await filter('kind', ''); await p.tap('[data-v="60"]'); await settled(); await filter('sort', 'az'); await open(PLAN + '&v=60'); await settled(); await area('*'); await filled();
  const mixed = await p.$$eval('.tb', (l) => l.map((t) => Array.from(t.querySelectorAll('th')).map((e) => e.textContent.toLowerCase())).filter((x) => x.some((y, i) => i && x[i - 1].localeCompare(y, 'en', { numeric: true }) > 0)).map((x) => x.slice(0, 3).join(', ')));
  check(say('... and every table is from A to Z, also after a reload'), !mixed.length, mixed.slice(0, 3).join(' | '));
  await p.tap('[data-clear]'); await settled(); await area('net');
  // Typing, and then a tap before the page has looked for the words.
  if (!(await visible('[data-q]'))) await p.tap('[data-filters]');
  await p.fill('[data-q]', 'certificate'); await p.tap('[data-tab="custom"]'); await p.waitForTimeout(400);
  check(say('a tap right after typing does not get in the way'), await visible('.set') && !errors.length, errors.join(' | '));
  await p.tap('[data-tab="read"]'); await settled(); await type('');
  await p.tap('[data-v="60"]'); await settled(); await type('order book');
  check(say('words that this plan does not have: the page says so and offers all areas'), /Nothing found/.test(await sum()) && await visible('[data-wide]'), await sum());
  await p.tap('[data-wide]'); await settled(); await p.waitForSelector('.c, tr');
  check(say('... which have them'), /^\d+ match(es)? in/.test(await sum()) && await p.inputValue('[data-f="all"]') === '1', await sum());
  await type(''); const all = await p.$$eval('.area', (l) => l.length);
  check(say('"All areas" shows all 21 areas'), all === 21, all);
  await p.tap('[data-clear]'); await settled();
  check(say('... and "Clear filters" leads back to the plan'), await p.$$eval('.area', (l) => l.length) < 21 && await p.inputValue('[data-f="all"]') === '');

  // Customize.
  await p.tap('[data-tab="custom"]'); await p.waitForSelector('.set');
  check(say('Customize starts with the automatic sheet'), !(await visible('.reset')) && /follows your plan by itself/.test(await p.textContent('.note')) && !(await print()));
  await pick('[data-my]', 'net'); await shot('customize');
  await p.tap('[data-on="dns"]'); await p.waitForTimeout(150);
  check(say('a topic can be turned off'), /^1 change/.test(await p.textContent('.reset')) && !(await p.isChecked('[data-on="dns"]')));
  check(say('... and its box has the focus after that'), await p.evaluate(() => document.activeElement.getAttribute('data-on')) === 'dns');
  check(say('nothing opens and closes in the list'), !(await p.$('[data-body] details, [data-body] [aria-expanded]')));
  await p.tap('[data-mine="hybrid"]'); await p.waitForSelector('dialog[open] [data-pin="bgp"]');
  check(say('the concepts of a topic open in one sheet over the page'), await p.$$eval('dialog[open]', (l) => l.length) === 1 && await p.textContent('dialog h2') === 'VPNs and peering' && await p.$$eval('dialog [data-pin]', (l) => l.length > 5));
  if (SHOTS) await p.waitForTimeout(300);
  await shot('concepts'); await p.focus('dialog [data-pin="bgp"]'); await pick('dialog [data-pin="bgp"]', '15');
  check(say('... where every choice can be read as a whole'), !(await cut()).length, (await cut()).join(', '));
  check(say('... and which stays open after a change, with the focus where it was'), await visible('dialog[open]') && await p.evaluate(() => document.activeElement.getAttribute('data-pin')) === 'bgp' && /^2 changes/.test(await p.textContent('.reset')));
  await p.tap('dialog [data-close]'); await p.waitForTimeout(100);
  check(say('... and closes back to its topic'), !(await p.$('dialog[open]')) && await p.evaluate(() => document.activeElement.getAttribute('data-mine')) === 'hybrid');
  check(say('... and nothing is wider than the screen'), await wide() <= 0, await wide());
  await pick('[data-part="ex"]', '15');
  await p.tap('[data-tab="read"]'); await p.waitForSelector('[data-v]'); await p.tap('[data-v="15"]'); await p.waitForSelector('.k'); await settled();
  let now = await ids();
  const labels = () => p.$$eval('[data-list] .k', (l) => [...new Set(l.map((e) => e.textContent))].join(' '));
  check(say('... and leaves the sheet, and a concept can be made Must know'), !now.includes('dns') && now.includes('bgp'), now.join(' '));
  check(say('... and 15 min can have the examples too'), await labels() === 'Example:', await labels());
  await open(PLAN, '.k'); await settled(); now = await ids();
  check(say('... also after a reload'), !now.includes('dns') && now.includes('bgp') && await labels() === 'Example:');
  await open(OTHER, '.c'); await settled(); now = await ids();
  check(say('... but only for this plan'), !now.includes('bgp') && now.length > 0 && await labels() === '', now.join(' ') + ' ' + await labels());
  await open(PLAN + '&tab=custom', '.set');
  check(say('the tab shows the same area again'), await p.inputValue('[data-my]') === 'net');
  await p.tap('[data-reset]'); await p.waitForTimeout(150); await p.tap('[data-tab="read"]'); await p.waitForSelector('.c'); await filled();
  check(say('one button brings the automatic sheet back'), (await ids()).join() === short.join());

  // Print.
  await area('net'); await filled(); const closed = (await onNow()).length === 1; await p.emulateMedia({ media: 'print' });
  check(say('print shows every area open, without buttons, filters and tabs'), closed && !(await visible('[data-choose]')) && await p.$$eval('.area .in', (l) => l.every((e) => e.offsetHeight > 0 && e.querySelector('.c, tr'))) && !(await visible('.pick')) && !(await visible('.switch')) && !(await visible('.filters')) && !(await visible('[data-next]')) && !(await visible('.head button')) && !(await print()));
  await p.emulateMedia({ media: 'screen' }); await area('net'); await p.tap('[data-v="60"]'); await p.waitForSelector('#in-net .k'); await settled();
  await p.emulateMedia({ media: 'print' });
  check(say('... also 60 min, without the links to questions'), await visible('#in-net .c') && !(await visible('.pq')));
  await p.emulateMedia({ media: 'screen' });
  if (await visible('[data-filters]') && !(await visible('[data-f="sort"]'))) await p.tap('[data-filters]');
  const small = await low();
  check(say('every button, field and link to questions is at least 44 px high'), await visible('.pq') && await visible('[data-f="sort"]') && !small.length, small.slice(0, 6).join(', '));
  const topic = await p.$eval('.topic', (e) => e.id.slice(2)); await p.tap('#t-' + topic + ' .pq'); await p.waitForSelector('#learn h1');
  check(say('the small link of a topic leads to its questions'), new RegExp('/learn\\.html\\?.*topic=' + topic + '(&|$)').test(p.url()), p.url());
  for (const [title, from] of [['My plan', 'plan.html?' + PLAN], ['the start page', 'index.html']]) {
    await p.goto(base + '/site/' + from); await p.waitForSelector('a[href*="read.html"]'); await p.tap('a[href*="read.html"]'); await p.waitForSelector('.area');
    check(say('the row "Cheat sheet" on ' + title + ' opens the sheet of the plan'), /\/read\.html\?job=aws-support&kind=tech/.test(p.url()) && /Cloud support engineer: technical round/.test(await p.textContent('[data-head]')), p.url());
  }
  // A recruiter call: about the interview, pay and the market, not about commands.
  await open('job=support&kind=recruiter&time=1d&v=15', '.area'); await settled();
  check(say('the sheet for a recruiter call has no technical area'), await p.$$eval('[data-area]', (l) => l.map((b) => b.getAttribute('data-area'))).then((l) => l.includes('talk') && l.includes('hire') && !l.some((a) => /^(net|linux|web|aws|db|code)$/.test(a))));
  await shot('recruiter');
  // The Leadership Principles stand in a file of their own, data/workstyles.js. Without it these lines would be empty.
  await open('job=aws-support&kind=final&time=1d&v=60'); if (await p.$('[data-all]')) await p.tap('[data-all]'); await settled();
  check(say('the final round of an Amazon job shows each Leadership Principle with its line'), await p.$$eval('tr', (l) => l.map((r) => r.innerText.replace(/\s+/g, ' ')).filter((t) => /^(Frugality Accomplish more with less|Earn Trust Listen, speak candidly|Dive Deep Stay close to the details)/.test(t.trim())).length) === 3);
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
