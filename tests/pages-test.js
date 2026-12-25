// Tests what the pages do, as far as that works without a browser: the scripts they share (common.js, map.js, plan.js,
// gloss.js and learn/) run here with the site's own data and a stand-in for the browser.
// Run from the repository root: node tests/pages-test.js
// It touches no file, starts no server and sends nothing: a request ends in a list that the test reads.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}

// ---------------------------------------------------------------- the stand-in for a browser
// page(address, box): the global object of a page opened at that address, with its own requests. box: the saved progress of
// the browser, for a second page in the same one; without it the page starts with none.
function page(address, box) {
  box = box || {};
  const u = new URL(address), node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {}, insertBefore() {}, removeChild() {} });
  const w = {
    console, URLSearchParams, setTimeout, clearTimeout, requests: [], answer: { ok: true, status: 200 }, navigator: {}, history: { replaceState() {} }, addEventListener() {},
    location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: address },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, createTreeWalker: () => ({ nextNode: () => null }), querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
      addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' }
  };
  // A request: kept in w.requests with what was read of its response, and answered as w.answer says (null: no network; a
  // function gets the entries and gives the answer).
  w.fetch = (url, opts) => {
    const r = { url, opts: opts || {}, body: opts && opts.body ? JSON.parse(opts.body) : null, read: false };
    w.requests.push(r);
    const a = typeof w.answer === 'function' ? w.answer(r.body) : w.answer;
    if (w.requests.length > 100) return new Promise(() => {}); // a page that asks without end gets no answer, so the test ends
    if (!a) return Promise.reject(new Error('no network'));
    return Promise.resolve({ ok: a.ok, status: a.status, text: () => { r.read = true; return Promise.resolve(a.text || ''); } });
  };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
  return w;
}
const soon = () => new Promise((r) => setTimeout(r, 5));

const W = page('http://localhost:8080/site/index.html?role=support');
W.run('data/files.js');
W.run('common.js');
Object.keys(W.DATA_FILES).forEach((k) => W.DATA_FILES[k].filter((f) => !/^data\/charts\//.test(f) || fs.existsSync(path.join(SITE, f))).forEach(W.run));
['map.js', 'plan.js', 'learn/review.js'].forEach(W.run);
const M = W.StudyMap, SP = W.StudyPlan, Learn = W.Learn;
const MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR, NOW = Date.parse('2026-12-23T15:00:00Z');
const at = (t) => new Date(t).toISOString();

(async function () {
  // ---------------------------------------------------------------- sending the answers (common.js)
  {
    const w = page('http://localhost:8080/site/quiz.html?role=support');
    w.run('common.js');
    w.answer = null; // the server is off
    w.Prep.record({ kind: 'quiz', id: 'q1', ok: true, conf: 'sure' });
    await soon();
    check('an answer waits in the browser while the server is off', w.Prep.load().outbox.length === 1 && w.Prep.load().log.length === 1);
    w.answer = { ok: true, status: 200 };
    w.Prep.record({ kind: 'say', id: 'web#t-x', rate: 'partly' });
    await soon(); await soon();
    const sent = w.requests.slice(1);
    check('it goes out with the next one', !w.Prep.load().outbox.length, JSON.stringify(w.Prep.load().outbox));
    check('a new kind of entry goes in a request of its own', sent.length === 2 && sent.every((r) => new Set(r.body.map((e) => e.kind)).size === 1), JSON.stringify(sent.map((r) => r.body.map((e) => e.kind))));
    check('a request outlives the page that sent it', sent.every((r) => r.opts.keepalive === true));
    check('its response is read to the end, so the browser does not report it as cut off', sent.every((r) => r.read));
    check('the pages only call this site', w.requests.every((r) => r.url === '/api/answers'));
    w.Prep.update((s) => { s.outbox = Array.from({ length: 150 }, (x, i) => ({ uid: 'u' + i, kind: 'quiz', id: 'a-question-with-a-long-name-' + i, note: 'x'.repeat(400) })); });
    w.requests.length = 0;
    w.Prep.record({ kind: 'quiz', id: 'q2', ok: true });
    await soon();
    check('a large batch goes without keepalive, which browsers limit to 64 KB', w.requests[0].opts.body.length > 50000 && !w.requests[0].opts.keepalive);
    w.answer = { ok: false, status: 400 };
    w.Prep.record({ kind: 'quiz', id: 'q3', ok: true });
    await soon();
    check('entries that the server refuses for good leave the queue, and stay in the browser\'s log', !w.Prep.load().outbox.length && w.Prep.load().log.some((e) => e.id === 'q3'));
    w.answer = { ok: false, status: 500 };
    w.Prep.record({ kind: 'quiz', id: 'q4', ok: true });
    await soon();
    check('after an error on the server they wait for the next try', w.Prep.load().outbox.length === 1);
    w.answer = { ok: true, status: 201 };
    w.requests.length = 0;
    w.Prep.record({ kind: 'quiz', id: 'q4b', ok: true });
    await soon();
    check('which sends them all', !w.Prep.load().outbox.length && w.requests.map((r) => r.body.map((e) => e.id).join()).join('|') === 'q4,q4b', JSON.stringify(w.requests.map((r) => r.body.map((e) => e.id))));
    // The rules of serve.js itself, and those of a serve.js started before it knew spoken answers and terms.
    const { clean } = require('../serve.js'), refused = (i, more) => ({ ok: false, status: 400, text: JSON.stringify(Object.assign({ error: 'Answer ' + i + ' has a missing or invalid field.' }, more)) });
    const got = [], waiting = (p) => (p.Prep.load().outbox || []).map((e) => e.id).join();
    const now = (list) => { const i = list.findIndex((e) => !clean(e)); if (i >= 0) return refused(i, { bad: i }); got.push(...list); return { ok: true, status: 201 }; };
    const before = (list) => { const i = list.findIndex((e) => ['say', 'term'].includes(e.kind)); return i >= 0 ? refused(i) : now(list); };
    const box = {}, old = page('http://localhost:8080/site/subject.html?role=support', box);
    old.run('common.js');
    old.answer = before;
    old.Prep.record({ kind: 'say', id: 'web#t-x', rate: 'partly' });
    await soon();
    check('a server that does not know spoken answers yet refuses one, and it waits', waiting(old) === 'web#t-x', waiting(old));
    old.Prep.record({ kind: 'quiz', id: 'q5', ok: true });
    await soon();
    check('a quiz answer still goes out behind it', got.map((e) => e.id).join() === 'q5' && waiting(old) === 'web#t-x', got.map((e) => e.id).join() + ' | ' + waiting(old));
    check('the page asks that server once for it, not with every answer', old.requests.filter((r) => r.body.some((e) => e.kind === 'say')).length === 1);
    const next = page('http://localhost:8080/site/quiz.html?role=support', box);
    next.run('common.js');
    next.answer = now; // the server was started again
    next.Prep.record({ kind: 'quiz', id: 'q6', ok: true });
    await soon(); await soon();
    check('once the server is started again, the next page sends it', got.map((e) => e.id).sort().join() === 'q5,q6,web#t-x' && !waiting(next), got.map((e) => e.id).join() + ' | ' + waiting(next));
    got.length = 0;
    next.Prep.update((s) => { s.outbox = [{ kind: 'say', id: 'bad', rate: 'great' }, { kind: 'say', id: 'good', rate: 'got' }].map((e, i) => Object.assign({ uid: 'uidofentry' + i, at: new Date().toISOString(), role: 'support' }, e)); });
    next.Prep.record({ kind: 'term', id: 'ttl', rate: 'missed' });
    await soon(); await soon(); await soon();
    check('the server names an entry that it can not take, and only that one is dropped', got.map((e) => e.id).join() === 'good,ttl' && !waiting(next), got.map((e) => e.id).join() + ' | ' + waiting(next));

    const f = page('file:///site/quiz.html');
    f.run('common.js');
    f.Prep.record({ kind: 'quiz', id: 'q1', ok: false });
    await soon();
    check('opened as a file, a page sends nothing and keeps its log', !f.requests.length && !(f.Prep.load().outbox || []).length && f.Prep.load().log.length === 1);
  }
  // The voice quiz takes the rules for a log entry from serve.js, so loading it must end by itself: a server would keep running.
  const load = spawnSync(process.execPath, ['-e', "process.stdout.write(typeof require('./serve.js').clean)"], { cwd: path.join(__dirname, '..'), timeout: 5000, encoding: 'utf8' });
  check('serve.js can be loaded for its rules without starting a server', load.status === 0 && load.stdout === 'function', load.signal || load.stderr || load.stdout);

  // ---------------------------------------------------------------- the tag of a whole section (tools/subject-picks.js)
  {
    const h = (tiers) => ({ blocks: tiers.map((t) => ({ h: 'Part', tier: t || undefined, p: 'Text' })) });
    const { find } = require('../tools/subject-picks.js'), imp = (s) => find({ GUIDE: [Object.assign({ id: 'x' }, s)] }, 'x').imp;
    check('a section with only Less important parts is Less important', imp(h(['less', 'less'])) === 'less' && imp(h(['less', 'skip'])) === 'less');
    check('one with only Can skip parts is a Can skip section', imp(h(['skip', 'skip'])) === 'skip');
    check('one More important part keeps it, and so does a part without a tag', imp(h(['less', 'more'])) === '' && imp(h(['less', ''])) === '');
    check('who asks for it is a remark and does not count', imp({ blocks: [{ part: 'who', p: 'Asked by' }, { h: 'Part', tier: 'less', p: 'Text' }] }) === 'less');
    check('a section written as HTML goes by the tags in its headings', imp({ html: '<h3>A <span class="tier tier-less">Less</span></h3><p>x</p>' }) === 'less' && imp({ html: '<h3>A <span class="tier tier-more">More</span></h3><h3>B <span class="tier tier-less">Less</span></h3>' }) === '');
    check('a section without any tag stays', imp({ html: '<h3>A</h3><p>x</p>' }) === '' && imp({ html: '<p>x</p>' }) === '');
  }

  // ---------------------------------------------------------------- a mixed quiz (map.js quizIds)
  {
    const count = (id) => M.split(M.picks(id).q).length, big = W.SUBJECTS.flatMap((g) => g.list.map((s) => s.id)).sort((a, b) => count(b) - count(a));
    const ids = [big[0], big.filter((x) => count(x) >= 3 && count(x) <= 5)[0], big[1]], own = {};
    ids.forEach((id) => M.split(M.picks(id).q).forEach((q) => { own[q] = own[q] || id; }));
    const quiz = M.quizIds(ids, 9, {}), per = ids.map((id) => quiz.filter((q) => own[q] === id).length);
    check('a mixed quiz gives each subject the same share', quiz.length === 9 && Math.max(...per) - Math.min(...per) <= 1, per.join(' '));
    check('no question comes twice', new Set(M.quizIds(ids, 'all', {})).size === M.quizIds(ids, 'all', {}).length);
    // For every job: in the quiz of one topic, a question written for another job comes after all of the reader's own.
    const late = W.ROLES.map((r) => r.id).filter((r) => {
      const w = page('file:///site/quiz.html?role=' + r), by = {};
      w.document.head.appendChild = (s) => { if (s.src) { w.run(s.src); s.onload(); } };
      ['data/files.js', 'common.js', 'map.js'].forEach(w.run);
      w.Prep.ready(() => w.QUESTIONS.forEach((q) => { by[q.id] = q; }), { need: ['map', 'questions'] });
      const topics = w.SUBJECTS.flatMap((g) => g.list.map((s) => s.id)), mixed = topics.map((t) => w.StudyMap.quizIds([t], 'all', {}).map((q) => (by[q].roles || []).includes(r))).filter((l) => l.includes(true) && l.includes(false));
      return w.Prep.role !== r || !mixed.length || mixed.some((l) => l.lastIndexOf(true) > l.indexOf(false));
    });
    check("a quiz takes the questions written for the reader's job first", !late.length, late.join(' '));
    const qs = M.split(M.picks(ids[0]).q), log = qs.slice(0, 6).map((id, i) => ({ kind: 'quiz', id, ok: i >= 3, at: at(NOW - (i + 1) * HOUR) })), st = Learn.states(log, { now: NOW });
    const order = M.quizIds([ids[0]], 'all', st), place = (q) => order.indexOf(q);
    check('new questions come first, then the missed ones, then the right ones', Math.max(...qs.slice(0, 3).map(place)) < Math.min(...qs.slice(3, 6).map(place)) && Math.min(...qs.slice(0, 3).map(place)) === qs.length - 6, qs.slice(0, 6).map(place).join(' ') + ' of ' + qs.length);
  }

  // ---------------------------------------------------------------- "Read again" (map.js readHref)
  {
    check('words are compared by their stem, without filler', M.stems('The queues are failing, and the `VisibilityTimeout` was changed').join(' ') === 'queue fail visibilitytimeout chang', M.stems('The queues are failing, and the `VisibilityTimeout` was changed').join(' '));
    const fits = M.fit(M.stems('dead letter queue redrive'), ['a queue holds messages', 'a dead letter queue keeps messages, and a redrive sends them back', 'a topic sends messages'].map(M.stems));
    check('the text with the rarest shared words fits best', M.bestOf(fits) === 1, fits.map((x) => x.toFixed(2)).join(' '));
    check('no shared word means no fit', M.bestOf(M.fit(['zebra'], [['queue'], ['topic']])) === -1);
    // Every question of the site has a way back to the text, and it opens a subject that holds the question.
    const of = {}; W.SUBJECTS.forEach((g) => g.list.forEach((s) => M.split(M.picks(s.id).q).forEach((q) => { (of[q] = of[q] || []).push(s.id); })));
    const qs = W.QUESTIONS.filter((q) => of[q.id]), bad = qs.filter((q) => { const m = /[?&]id=([^&]+)/.exec(M.readHref(q, of[q.id])); return !m || of[q.id].indexOf(m[1]) < 0; });
    check('every question of a subject has a "Read again" link to one of its subjects', qs.length > 2000 && !bad.length, bad.length + ' of ' + qs.length + ' without: ' + bad.slice(0, 5).map((q) => q.id).join(' '));
    const x = qs[0], find = new URLSearchParams(M.readHref(x, of[x.id]).split('?')[1]).get('find').split(' ');
    check('the link carries at most 24 words, those of the right answer first', find.length <= 24 && M.stems(x.o[x.a[0]]).every((w, i) => i > 8 || find.indexOf(w) >= 0), find.join(' '));
  }

  // ---------------------------------------------------------------- the interview time of a plan, and what comes back before it
  {
    const o = { job: 'aws-support', kind: 'tech', time: '1d' };
    SP.startClock(o, NOW);
    const TEN = (days) => new Date(NOW + days * DAY).setHours(10, 0, 0, 0);
    check('a plan starts its clock when it is first opened: 1 day left is 10 in the morning of the next day', SP.interviewAt(o, NOW) === TEN(1), new Date(SP.interviewAt(o, NOW)).toString());
    {
      const x = (time) => ({ job: 'devops', kind: 'test', time }), late = new Date(NOW).setHours(22, 30, 0, 0), two = x('2d'), four = x('4h');
      SP.startClock(two, late); check('... also when it is opened late in the evening, and with 2 days left', SP.interviewAt(two, late) === new Date(new Date(late).setDate(new Date(late).getDate() + 2)).setHours(10, 0, 0, 0), new Date(SP.interviewAt(two, late)).toString());
      SP.startClock(four, late); check('the time left in hours counts from the tap', SP.interviewAt(four, late) === late + 4 * HOUR);
      check('a typed time picks the time left that fits', [1, 2, 5, 20, 36, 60, 80, 400].map((h) => SP.fits(h * HOUR)).join() === '1h,1h,4h,1d,1d,2d,all,all');
      check('whether the time was typed is known, also when it has passed', !SP.typed(four) && (SP.setInterview(four, late - HOUR), SP.typed(four)));
    }
    SP.startClock(o, NOW + 5 * HOUR);
    check('opening it again does not move the interview', SP.interviewAt(o, NOW + 5 * HOUR) === TEN(1));
    check('4 hours left is another clock', SP.interviewAt(Object.assign({}, o, { time: '4h' }), NOW) === 0);
    SP.setInterview(o, NOW + 30 * HOUR);
    check('a typed time wins, for every time left', SP.interviewAt(o, NOW) === NOW + 30 * HOUR && SP.interviewAt(Object.assign({}, o, { time: '4h' }), NOW) === NOW + 30 * HOUR);
    check('no limit has no interview time of its own', SP.interviewAt({ job: 'devops', kind: 'tech', time: 'all' }, NOW) === 0);
    check('a time that has passed counts no more', SP.interviewAt(o, NOW + 31 * HOUR) === 0);
    // It used to start again by itself, so a day after the interview the plan said "in about 24 hours".
    SP.startClock(o, NOW + 31 * HOUR);
    check('and it does not start again by itself', SP.interviewAt(o, NOW + 31 * HOUR) === 0 && SP.over(o, NOW + 31 * HOUR) === NOW + 30 * HOUR && SP.over(o, NOW) === 0);
    {
      const x = { job: 'fde', kind: 'tech', time: '4h' }, y = Object.assign({}, x, { time: '1h' });
      SP.startClock(x, NOW); SP.startClock(x, NOW + 5 * HOUR);
      check('the same for the time left that was picked', SP.over(x, NOW + 5 * HOUR) === NOW + 4 * HOUR && SP.interviewAt(x, NOW + 5 * HOUR) === 0);
      SP.startClock(y, NOW + 5 * HOUR);
      check('another time left starts a new clock', SP.interviewAt(y, NOW + 5 * HOUR) === NOW + 6 * HOUR && SP.over(y, NOW + 5 * HOUR) === 0);
      SP.setInterview(x, 0, NOW + 9 * HOUR);
      check('and so does the same time left, when the reader picks it again', SP.interviewAt(x, NOW + 9 * HOUR) === NOW + 13 * HOUR);
      check('no limit is never over', SP.over({ job: 'fde', kind: 'tech', time: 'all' }, NOW + 99 * HOUR) === 0);
    }
  }

  // ---------------------------------------------------------------- the words that open a term (gloss.js)
  {
    const g = page('http://localhost:8080/site/subject.html');
    g.GLOSSARY = [{ id: 'empty', term: 'Empty', short: 'x', match: [''] }, { id: 'queue', term: 'Queue', short: 'x', match: ['queue', ' '] }];
    vm.runInContext(fs.readFileSync(path.join(SITE, 'gloss.js'), 'utf8'), g, { filename: 'gloss.js', timeout: 5000 });
    let ids = null;
    try { ids = vm.runInContext('Gloss.found("A queue holds messages.", "")', g, { timeout: 2000 }); } catch (e) { /* an endless loop ends here */ }
    check('a term with an empty spelling does not freeze the page', !!ids && ids.join() === 'queue', ids && ids.join());
    const { marks } = require('../site/gloss.js'), card = (term, match, more) => Object.assign({ term, match }, more);
    check('a card marks its own name when only capitals, a hyphen or a plural s differ', marks(card('OpenTelemetry', ['opentelemetry', 'otel']), 'We use OpenTelemetry.') && marks(card('On call', ['on-call']), 'I was on call.') && marks(card('Published port', ['published ports']), 'a published port'));
    check('an ordinary word that the card left out stays plain', !marks(card('Process', ['hung process']), 'The process is slow.') && marks(card('Process', ['hung process']), 'A hung process.'));
    check('a cased card keeps its capital letter', marks(card('Glue', ['Glue'], { cased: true }), 'AWS Glue') && !marks(card('Glue', ['Glue'], { cased: true }), 'some glue code'));
  }

  // ---------------------------------------------------------------- the look of all pages (ui.css, and the bar at the top in common.js)
  {
    const css = (f) => fs.readFileSync(path.join(SITE, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), all = css('style.css'), ui = css('ui.css');
    const rule = (text, sel) => (text.split(sel + '{')[1] || text.split(sel + ' {')[1] || '').split('}')[0];
    // A bar that stays in view while the page moves under it: one solid color, in light and in dark mode.
    const solid = (r) => { const name = (/background:\s*var\((--[\w-]+)\)/.exec(r) || [])[1], values = all.match(new RegExp(name + ':[^;]+', 'g')) || [];
      return values.length === 2 && values.every((v) => /#[0-9a-f]{6}$/.test(v)) && !/backdrop-filter:(?!none)/.test(r.replace(/:\s+/g, ':')); };
    check('no text shows through the bar at the bottom, in light and in dark mode', solid(rule(ui, '\n.dock')), rule(ui, '\n.dock'));
    check('nor through the bar at the top', solid(rule(fs.readFileSync(path.join(SITE, 'common.js'), 'utf8').replace(/' \+\s*'/g, ''), "'header.top")));
    // Closed parts and rows get their look from ui.css alone. A copy in a page beats its other rules, such as the space after the picture.
    const styles = (f) => ((/<style>([\s\S]*?)<\/style>/.exec(fs.readFileSync(path.join(SITE, f), 'utf8')) || [])[1] || '').replace(/\/\*[\s\S]*?\*\//g, '');
    const copies = ['learn.html', 'terms.html', 'topics.html'].map((f) => [f, (styles(f).match(/^[^{}]*\{[^}]*\}/gm) || []).filter((r) => /^(#\w+ )?(details\.fold( > summary)?|\.rows2 (li|\.tick|\.ok|\.ny|\.act)|\.answer \.kind) \{/.test(r.trim()))]).filter((x) => x[1].length);
    check('the questions, the topics and the words have no copy of the rules for closed parts, rows and samples', !copies.length, JSON.stringify(copies));
    const fold = rule(ui, '\ndetails.fold > summary');
    check('and these set the margin, the padding and the indent of a closed part themselves', /margin:\s*0;/.test(fold) && /padding:\s*[\d.]+rem 0;/.test(fold) && /text-indent:\s*0;/.test(fold) && /\.answer \.kind \{/.test(ui) && /\.rows2 \.again \.tick \{/.test(ui), fold);
    check('the panel of an answer keeps its distance from the text above it, and stands beside it on a computer', /\n\.extra \{ margin-top: 1\.5rem; \}/.test(ui) && /\.answer:has\(> \.extra\)[^{]*\{ display: grid;/.test(ui));
  }

  // ---------------------------------------------------------------- loading: many files in one answer (common.js fetchFiles)
  {
    const names = [1, 2, 3, 4, 5, 6, 7].map((n) => 'data/t' + n + '.js'), text = (n) => 'window.ran = (window.ran || []).concat(' + n + ');' + (n === 3 ? ' throw new Error("a fault");' : '');
    const load = async (answer) => {
      const w = page('http://localhost/site/quiz.html'), alone = []; let calls = 0;
      w.document.head.appendChild = (s) => { if (s.src) { alone.push(s.src); w.ran = (w.ran || []).concat(s.src); s.onload(); } else if (/sourceURL/.test(s.textContent)) { try { vm.runInContext(s.textContent, w); } catch (e) { /* the browser reports it and goes on */ } } };
      w.run('common.js'); w.answer = answer; w.Prep.fetchFiles(names, () => { calls++; }); await soon();
      const asked = w.requests.length; w.Prep.fetchFiles(names, () => { calls++; }); await soon();
      return { ran: (w.ran || []).join(), alone: alone.join(), calls, asked, later: w.requests.length - asked, url: w.requests[0].url };
    };
    const all = { ok: true, status: 200, text: JSON.stringify(Object.fromEntries(names.map((f, i) => [f, text(i + 1)]).reverse())) }, r = await load(all);
    check('many files come in one request and run in the order of the list, a faulty one too', r.ran === '1,2,3,4,5,6,7' && !r.alone && r.asked === 1 && r.url === 'files?f=' + names.join(','), JSON.stringify(r));
    check('no file runs twice', r.calls === 2 && r.later === 0, JSON.stringify(r));
    const part = await load({ ok: true, status: 200, text: JSON.stringify({ 'data/t1.js': text(1) }) });
    check('a file that the answer lacks loads alone', part.alone === names.slice(1).join() && part.calls === 2, JSON.stringify(part));
    const olds = await Promise.all([{ ok: false, status: 404 }, { ok: true, status: 200, text: '<html>' }, null].map(load));
    check('with another server or no network, every file loads alone', olds.every((o) => o.alone === names.join() && o.calls === 2), JSON.stringify(olds));
  }

  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
