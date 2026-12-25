// Tests the start page (Prep.START in common.js) and the plan page (site/plan.html), as far as that works without a browser: the first
// inline script of each page draws HTML from data, and runs here with the site's own data and a stand-in for the browser.
// Run from the repository root: node tests/plan-page-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
require('./lib/clock.js').on(2026, 12, 24, 10); // it is ten in the morning, on the day that the dates below belong to
const { into } = require('./lib/written.js');
const SITE = path.join(__dirname, '..', 'site');
const same2 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));

// ---------------------------------------------------------------- the stand-in for a browser
const SCRIPTS = {};
const code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
const inline = (f) => (SCRIPTS['inline ' + f] = SCRIPTS['inline ' + f] || new vm.Script(/<script>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(SITE, f), 'utf8'))[1], { filename: f }));
// page(address, box, cards): the global object of a page opened at that address. box: the saved progress of the browser. cards:
// which employer cards are loaded, as Ask.ready does for the plan in the address.
function page(address, box, cards) {
  box = into(box || {});
  const u = new URL('http://localhost:8080/site/' + address), node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  const w = { console, Date, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {}, fetch: () => new Promise(() => {}),
    location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href, origin: u.origin },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => code(f).runInContext(w);
  ['data/files.js', 'common.js'].forEach(w.run);
  ['base', 'map', 'plan'].forEach((k) => w.DATA_FILES[k].forEach(w.run));
  (cards === 'all' ? w.CARDS.map((c) => c.id) : cards || []).forEach((id) => w.run('data/card/' + id + '.js'));
  ['data/asked.js', 'old-links.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js', 'focus.js', 'practice.js', 'stories.js', 'day.js'].forEach(w.run);
  [w.Prep.START, 'plan.html'].forEach((f) => inline(f).runInContext(w));
  return w;
}
// The visible part of a piece of HTML: without what a closed <details> holds (its summary stays).
function visible(html) {
  html = html.replace(/<li [^>]* hidden>[\s\S]*?<\/li>/g, '').replace(/<li class="hd" hidden>[\s\S]*?<\/li>/g, '').split(/(?=<div class="tab"|<div id="plans")/).filter((x) => !/^<div class="tab"[^>]* hidden>/.test(x)).join('');
  let out = '', hidden = 0;
  const open = [];
  html.split(/(<details[^>]*>|<\/details>|<summary[^>]*>|<\/summary>)/).forEach((x) => {
    if (/^<details/.test(x)) { open.push(/ open/.test(x)); if (!/ open/.test(x)) hidden++; return; }
    if (/^<\/details/.test(x)) { if (!open.pop()) hidden--; return; }
    if (/^<summary/.test(x)) { if (!open[open.length - 1]) hidden--; if (!hidden) out += x; return; }
    if (/^<\/summary/.test(x)) { if (!hidden) out += x; if (!open[open.length - 1]) hidden++; return; }
    if (!hidden) out += x;
  });
  return out;
}
const plain = (h) => h.replace(/<small>|<\/(li|p|h\d|summary|ul|ol|div|section|button|a|b|small|span)>/g, '$& ').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const count = (h, re) => (h.match(re) || []).length;
const controls = (h) => count(visible(h), /<(a|button|input|select|summary)\b/g);
const hrefs = (h) => (h.match(/href="[^"]*"/g) || []).map((x) => x.slice(6, -1).replace(/&amp;/g, '&'));
const part = (h, re) => (re.exec(h) || ['', ''])[1];

const W = page('plan.html', {}, 'all'), A = W.Ask, SP = W.StudyPlan, M = W.StudyMap, P = W.Prep, X = W.PlanPage, H = W.HomePage;
const NOW = new Date(2026, 11, 23, 15, 0).getTime(), HOUR = 3600000, KINDS = ['recruiter', 'test', 'tech', 'final'], TIMES = ['1h', '4h', '1d', '2d', 'all'];
const PAGES = ['practice.html', 'learn.html', 'mock.html', 'quiz.html', 'case.html', 'plan.html', 'edit.html', 'behavioral.html', 'brief.html', 'read.html', P.START];
const OLD = /\b(subject|guide|study guide|interview guide|study sheet|section|lesson|exercise|scenario|block|piece|pattern)s?\b|more important|less important|can skip|\bmix\b|[\u2013\u2014]/i;
const plan = (o) => A.plan(o);
const job = (id, kind, time) => ({ job: id, kind, time, role: M.job(id).role });
// The list of a plan at NOW, and the same without the rows between the sets: the breaks, the repeats, your stories.
const list = (p, st) => X.list(p, st, NOW), sets = (h) => h.replace(/<li class="gap[^>]*>[\s\S]*?<\/li>/g, '');
const cardPlan = (id, kind, time) => ({ card: id, job: SP.card(id).job, kind, time, role: M.job(SP.card(id).job).role });

// ---------------------------------------------------------------- every plan: short, one main button, every set once, good links
const bad = { controls: [], primary: [], sets: [], links: [], words: [], open: [], role: [], cut: [] };
// What a tap opens: old-links.js rewrites every link of a page when it is tapped. gone(h, role): the links that lose a part of their address.
const gone = (h, role) => hrefs(h).filter((x) => x.charAt(0) !== '#' && W.OldLinks.fixed(x, role) !== x).map((x) => x + ' opens ' + W.OldLinks.fixed(x, role));
const goes = (h) => (h.match(/data-go="[^"]*"/g) || []).map((x) => x.slice(9, -1).replace(/&amp;/g, '&'));
let most = 0, plans = 0, slow = 0;
function look(o, name) {
  const p = plan(o), t = Date.now(), h = X.body(p, NOW), n = controls(h.replace(/<ol class="rows2 sets">[\s\S]*?<\/ol>/, '<a>')); // the list of sets is one control, like a row of numbers
  slow = Math.max(slow, Date.now() - t); plans++; most = Math.max(most, n);
  if (n > 20) bad.controls.push(name + ' ' + n);
  if (count(visible(h), /class="btn primary/g) !== 1) bad.primary.push(name);
  const nums = (h.match(/<li id="set-\d+"/g) || []).map((x) => Number(/\d+/.exec(x)[0]));
  if (nums.join() !== p.sets.map((s) => s.num).join()) bad.sets.push(name + ' ' + nums.length + ' of ' + p.sets.length);
  if (/<details|<summary/.test(h)) bad.open.push(name);
  hrefs(h).forEach((x) => {
    if (x.charAt(0) === '#') { if (!(x === '#at' || h.includes('id="' + x.slice(1) + '"'))) bad.links.push(name + ' ' + x); return; }
    if (PAGES.indexOf(x.split('?')[0]) < 0) bad.links.push(name + ' ' + x);
    if (!/[?&]role=/.test(x)) bad.role.push(name + ' ' + x);
  });
  gone(h, o.role).forEach((x) => bad.cut.push(name + ' ' + x));
  goes(h).forEach((x) => { if (PAGES.indexOf(x.split(/[?#]/)[0]) < 0 || !/[?&]role=/.test(x)) bad.links.push(name + ' ' + x); });
  // The words that the page itself writes: headings of the closed parts, buttons, labels. Names of topics are not among them.
  const own = [part(h, /<p class="when">([\s\S]*?)<\/p>/), part(h, /<p class="eyebrow">([\s\S]*?)<\/p>/)].concat(h.match(/<h[23][^>]*>[^<]*/g), h.match(/<button[^>]*>[^<]*/g), h.match(/<a class="btn[^>]*>[^<]*/g), h.match(/class="linkish"[^>]*>[^<]*/g) || [], h.match(/class="lab"[^>]*>[^<]*/g));
  own.map(plain).forEach((x) => { if (OLD.test(x.replace(/^.*>/, ''))) bad.words.push(name + ': ' + x); });
}
M.jobs().forEach((j) => KINDS.forEach((k) => ['1h', '1d', 'all'].forEach((t) => look(job(j.id, k, t), j.id + ' ' + k + ' ' + t))));
W.CARDS.forEach((c, i) => look(cardPlan(c.id, KINDS[i % 4], TIMES[i % 5]), c.id + ' ' + KINDS[i % 4]));
const none = (name, l) => check(name, !l.length, l.length + ', such as ' + l.slice(0, 3).join(' | '));
check('a plan page was drawn for every job family and round, and for every employer card', plans === M.jobs().length * 12 + W.CARDS.length, plans);
none('at most 20 links and buttons besides the list of sets (most: ' + most + ')', bad.controls);
none('one main button, not more', bad.primary);
none('every set is in the list once, in order', bad.sets);
none('nothing on the page opens inside something else (owner, 2026-12-24)', bad.open);
none('links lead to the new pages only, and to parts that are there', bad.links);
none('every address has a role', bad.role);
none('a tap opens the whole address of a link', bad.cut);
{
  const g = goes(X.change(plan(job('ai-eng', 'tech', '1d')), NOW)).filter((x) => x.indexOf(P.START) === 0);
  same('another job, a second interview and another interview open the start page with their choices', g, ['?change=1&job=ai-eng&kind=tech&time=1d&role=data-ai', '?also=1&job=ai-eng&kind=tech&time=1d&role=data-ai', '?role=data-ai#other'].map((x) => P.START + x));
}
none('no old words and no long dashes in the headings and buttons', bad.words);
check('a plan page is drawn fast', slow < 400, slow + ' ms');

// ---------------------------------------------------------------- the top and the next step
const tech = job('aws-support', 'tech', '1d'), call = job('aws-support', 'recruiter', '1d'), test = job('aws-support', 'test', '1d'), hour = cardPlan(W.CARDS[0].id, 'tech', '1h');
let p = plan(tech), h = X.top(p, NOW);
check('the title is the job and the round', plain(h).indexOf('Cloud support engineer: technical round') === 0, plain(h));
check('the line says how many questions, sets and hours, that these are enough, and that the rest is extra', plain(h).includes('25 questions in 5 sets, the most asked first. About 3 h 15 min. That\'s enough. The other 4 sets are extra.') && p.sets.length === 9, plain(h));
{
  const l = list(p), two = plan(job('aws-support', 'tech', '2d')), one = plan(job('aws-support', 'tech', '1h'));
  check('the extra sets come after a tap on "Show all", with their number and hours', / Show all 9 sets, also the extra ones Not in this plan \d+ questions$/.test(plain(visible(l))) && /Extra: 4 sets, 2 h( \d+ min)? /.test(plain(visible(list(p, { all: true })))) && !visible(l).includes('id="set-6"') && l.includes('id="set-9"'), plain(visible(l)) + ' ' + plain(visible(list(p, { all: true }))));
  check('2 days: the line has the hours for both, and the extra ones have theirs', /in 8 sets, the most asked first\. About 5 h 15 min\. That's enough\. The other 6 sets are extra\./.test(plain(X.top(two, NOW))) && /Extra: 6 sets, 3 h( \d+ min)? /.test(plain(list(two))), plain(X.top(two, NOW)) + ' ' + plain(list(two)).slice(-160));
  check('1 hour: one set, and one more for a reader who knows it', plain(X.top(one, NOW)).includes('5 questions in 1 set. About 30 min. That\'s enough. One more set is extra.'), plain(X.top(one, NOW)));
}
{
  // The reader chooses how many questions the plan and a set have.
  const S = W.Prep.setMany, key = 'plan:' + SP.key(tech), all = (q) => q.sets.reduce((l, s) => l.concat(s.refs), []), first = all(p), sizes = (q) => q.sets.map((s) => s.refs.length);
  S(key, 13, true); const some = plan(tech);
  check('a plan of 13 questions has 13, and none is extra', same2(sizes(some), [5, 5, 3]) && some.enough === 3 && some.of > 13 && all(some).concat(some.left).length === some.of, sizes(some));
  check('they are the most asked ones', all(some).every((r) => first.slice(0, 15).includes(r)));
  S(key, 1, true); check('one question is a plan too', same2(sizes(plan(tech)), [1]));
  S(key, 0, true); check('back to what fits the time', same2(sizes(plan(tech)), sizes(p)));
  S('set', 8, true); const eight = plan(tech);
  check('sets of 8', eight.sets.slice(0, -1).every((s) => s.refs.length === 8) && new Set(all(eight)).size === all(eight).length && plain(X.next(eight)).includes('8 questions, about'), sizes(eight));
  S('set', 1, true); check('sets of 1', plan(tech).sets.every((s) => s.refs.length === 1));
  S('set', 0, true); check('and of 5 again', same2(all(plan(tech)), first));
}
// One number for the time of a set, on every page that shows it. learn.html and practice.js take it from the same place (s.minutes, s.left).
check('a set has one time on the plan page and on the start page, and no other number stands next to it', plain(X.next(p)).includes('5 questions, about 45 min. Read the cheat sheet and the answers, then a mock interview.') && plain(H.next(p, 0)).includes('5 questions, about 45 min. Read the cheat sheet and the answers, then a mock interview.') && W.Prep.mins(p.sets[0].minutes) === '45 min' && p.sets[0].left === p.sets[0].minutes && !/\b(?!45 )\d+ min/.test(plain(X.inside(p, p.sets[0]) + sets(visible(list(p))))), plain(X.next(p)));
check('an employer card names the employer and the job title', plain(X.top(plan(hour), NOW)).indexOf(W.CARDS[0].employer + ': technical round ' + W.CARDS[0].title + '.') === 0, plain(X.top(plan(hour), NOW)));
check('without a time, the page offers to add one', /No interview time yet\. Add it/.test(plain(h)));
check('first comes "learn"', p.next.what === 'learn' && /^practice\.html\?set=1&go=1&job=aws-support&kind=tech&time=1d/.test(hrefs(X.next(p))[0]) && /Read the cheat sheet and the answers, then a mock interview\./.test(X.next(p)) && /This plan has the cheat sheet, 25 questions to read, 25 to say out loud, 10 quiz questions and 2 tasks\./.test(plain(X.body(p, NOW))) && /^practice\.html\?set=1&job/.test(hrefs(X.next(p))[1]), X.next(p));
check('"Practice this set" starts it at once', /^practice\.html\?set=2&go=1&/.test(hrefs(X.foot(p, p.sets[1])).filter((x) => /^practice/.test(x)).join()), hrefs(X.inside(p, p.sets[1])).join(' '));
A.mark(tech, 1, 'learned'); p = plan(tech);
check('then the mock interview of the same set', /^practice\.html\?set=1&go=1&job=aws-support&kind=tech&time=1d/.test(hrefs(X.next(p))[0]) && /You read the answers\. Now a mock interview/.test(X.next(p)), hrefs(X.next(p))[0]);
check('a set that was read says so in the list, and has 10 minutes left on both pages', /^(Today )?1 Set 1: [^:]* Answers read Now 2 Set 2:/.test(plain(sets(list(p)))) && p.sets[0].left === 10 && /Now a mock interview, about 10 min\./.test(plain(X.next(p))) && /Now a mock interview, about 10 min\./.test(plain(H.next(p, 0))), plain(sets(list(p))).slice(0, 200) + ' ' + p.sets[0].left);
A.mark(tech, 1, 'mocked'); p = plan(tech);
check('then the next set', p.next.set === 2 && /^practice\.html\?set=2&go=1&/.test(hrefs(X.next(p))[0]) && /1 of 5 sets done\. About 2 h 35 min left\./.test(plain(X.top(p, NOW))), plain(X.top(p, NOW)));
{
  // A set that was gone through, with answers rated Not yet, says so. The green tick comes when they are all Got it.
  const r = p.sets[0].refs, line = () => part(list(plan(tech)), /(<li id="set-1"[\s\S]*?<\/a>)/), seg = () => part(X.top(plan(tech), NOW), /class="segs"[^>]*>(<i[^>]*>)/);
  // Whoever knows a new set already can take only its mock interview (My plan, a tap on the set). A set that is done has no such link.
  same('the panel of each new set offers only its mock interview', plan(tech).sets.map((s) => hrefs(X.inside(plan(tech), s)).filter((x) => /&how=mock$/.test(x)).map((x) => x.replace(/&job.*&how/, '&how')).join()), plan(tech).sets.map((s, k) => (k ? 'practice.html?set=' + s.num + '&go=1&how=mock' : '')));
  r.forEach((x) => A.rate(x, 'got')); check('a set with all answers Got it has the green tick', /class="done"/.test(line()) && !/Not yet/.test(line()) && /class="on"/.test(seg()), line());
  r.slice(0, 2).forEach((x) => A.rate(x, 'again'));
  check('a done set with 2 answers rated Not yet says so, and has no green tick', /class="again"/.test(line()) && /, done, *2 Not yet/.test(plain(line())) && /class="again"/.test(seg()), line());
  check('it still counts as done', /1 of 5 sets done/.test(plain(X.top(plan(tech), NOW))) && plan(tech).next.set === 2);
  const later = Date.now() + 11 * 60000, link = part(X.next(plan(tech), later), /(<a class="quiet" href="[^"]*">Repeat 2 questions<\/a>)/);
  check('10 minutes later the plan offers to repeat them, with the same link as the start page', /^<a class="quiet" href="mock\.html\?again=1/.test(link) && H.next(plan(tech), 2).includes(link) && !/Repeat/.test(X.next(plan(tech), Date.now())), plain(X.next(plan(tech), later)));
  r.forEach((x) => A.rate(x, 'got'));
}
{
  // The interview time has passed: the page says so and asks for a new one. A time that was only guessed is a question.
  const o = job('fde', 'tech', '1d'); P.update((s) => { s.planAt = s.planAt || {}; s.planAt[SP.key(o)] = { t: NOW - 3 * HOUR, time: '1d' }; });
  check('after a time that was guessed, the page asks for the right one', /Is your interview still to come\? Add the new time/.test(plain(X.top(plan(o), NOW))) && /Is your interview still to come\? Add the new time/.test(plain(H.next(plan(o), 0))), plain(X.top(plan(o), NOW)));
  P.update((s) => { s.planAt[SP.key(o)].set = true; });
  check('after a time that was typed, both pages say that it has passed', /Your interview time has passed\. Add the new time/.test(plain(X.top(plan(o), NOW))) && /Your interview time has passed\. Add the new time/.test(plain(H.next(plan(o), 0))), plain(H.next(plan(o), 0)));
  P.update((s) => { delete s.planAt[SP.key(o)].set; });
  check('a tap on the time left starts a new clock', /data-clock="1d"/.test(X.change(plan(o), NOW)) && /data-clock="4h"/.test(X.change(plan(o), NOW)));
}
A.mark(test, 1, 'learned'); p = plan(test);
check('an online test has a quick quiz', /^practice\.html\?set=1&go=1&job=aws-support&kind=test/.test(hrefs(X.next(p))[0]) && /Now a quick quiz, about 15 min/.test(plain(X.next(p))) && !/[Mm]ock interview/.test(X.next(p) + X.inside(p, p.sets[0])), hrefs(X.next(p))[0]);

// ---------------------------------------------------------------- a round with fewer questions than the time allows
p = plan(call);
let y = X.own(p);
check('the sets of a first call are the ones with its reported questions, and the rest is extra', y.sets.length > 2 && y.sets.length < 12 && y.sets.length + y.more.length === p.sets.length && y.n === y.sets.length * 5, y.sets.length + ' and ' + y.more.length);
check('the title counts only the questions of these sets', new RegExp('^' + y.n + ' questions in ' + y.sets.length + ' sets').test(plain(part(X.top(p, NOW), /<p class="lead">([\s\S]*?)<\/p>/))), plain(X.top(p, NOW)));
check('the others come under "Extra" after "Show all"', !visible(list(p)).includes('id="set-' + y.more[0].num + '"') && /also the extra ones/.test(visible(list(p))) && />Extra: /.test(visible(list(p, { all: true }))), plain(visible(list(p))).slice(-80));
// The steps besides the sets, such as your stories and why this job: the reader says that each is done. Gives their names. tests/next-test.js tests them.
const rest = (o) => { const l = []; for (let n = W.Practice.next(o); n.id && l.length < 20; n = W.Practice.next(o)) { l.push(n.title); W.Day.mark({ o }, n.id); } return l.join(); };
y.sets.forEach((s) => A.mark(call, s.num, 'mocked')); h = rest(call);
check('when these sets are done, your stories and why this job come first', /My stories/.test(h) && /Why this job/.test(h), h);
p = plan(call); h = X.next(p);
const over = 'Your ' + y.sets.length + ' sets are done';
check('... and then a full mock interview', h.includes(over) && /mock\.html\?job=aws-support&kind=recruiter&time=1d&n=10/.test(hrefs(h)[0]), hrefs(h)[0]);
check('the technical round is one tap away, and the next extra set stands in the list', hrefs(h).some((x) => /^practice\.html\?set=\d+&go=1&job=aws-support&kind=tech&time=all&/.test(x)) && visible(list(p)).includes('id="set-' + y.more[0].num + '"'), hrefs(h).join(' '));
check('the start page says the same', H.next(p, 0).includes(over) && /^plan\.html\?/.test(H.step(p)), H.step(p));
A.mark(call, y.more[0].num, 'learned'); p = plan(call);
check('once such a set is begun, it is the next step', p.next.set === y.more[0].num && !(X.next(p) + H.next(p, 0)).includes(over) && X.top(p, NOW).includes(over + '.'));
h = plain(sets(visible(list(p))));
check('it is the next one in the list, and the other extra sets stand below it, without the ones that are done', new RegExp('^(Today )?' + y.more[0].num + ' Set ' + y.more[0].num + ': [^:]* Answers read .*Extra: \\d+ sets?, [^S]*Set ').test(h) && y.sets.every((s) => !h.includes('Set ' + s.num + ':')), h.slice(0, 300));
p = plan(hour); p.sets.forEach((s) => A.mark(hour, s.num, 'mocked')); rest(hour); p = plan(hour);
p.sets[0].refs.slice(0, 2).forEach((r) => A.rate(r, 'again')); h = X.next(plan(hour));
check('when every set is done: a full mock interview, and the questions rated Not yet', /Your set is done/.test(h) && /2 questions rated Not yet/.test(h) && hrefs(h).some((x) => /mock\.html\?refs=[^&]+,[^&]+&/.test(x)), plain(h));
check('the start page then leads to the plan', /^plan\.html\?/.test(H.step(plan(hour))));
check('the last morning repeats the questions rated Not yet', /2 questions/.test(X.morning(plan(hour))) && /Right before the interview/.test(X.morning(plan(hour))), plain(X.morning(plan(hour))));

// ---------------------------------------------------------------- days, and what comes between the sets (tests/day-test.js tests the times)
{
  const long = plan(job('devops', 'tech', 'all')), days = X.steps(long, NOW).reduce((a, s) => Math.max(a, s.day + 1), 0), all = visible(list(long, { all: true }));
  check('without an interview time, the sets stand under Today, Tomorrow and the number of their day', days > 2 && /^Today /.test(plain(list(long))) && />Tomorrow</.test(list(long)) && /Day 3/.test(all) && all.includes('Day ' + days), days);
  const later = all.split('Day 2</h3>')[1];
  check('only today has times and breaks then', /class="gap"/.test(all.split('Day 2</h3>')[0]) && !/class="gap/.test(later) && !/class="m at/.test(later));
  check('a long list shows 10 sets, and all of them after a tap', count(visible(list(long)), /<li id="set-/g) === 10 && count(all, /<li id="set-/g) === long.sets.length);
}

// ---------------------------------------------------------------- changing a plan keeps what was saved
P.update((s) => { s.keep = { me: 1 }; s.planAt = s.planAt || {}; s.planAt['job:aws-support:tech'] = { t: NOW + 30 * HOUR, time: '1d', set: true }; });
const had = JSON.stringify(P.load().planDone['job:aws-support:tech']), topic = M.subjects ? M.subjects()[0].id : 'dns';
// put: one change in "Edit topics" (edit.html): a topic to more, normal or off. have: is the topic in the plan?
const put = (w, x, id, level) => w.Focus.save(x, w.Ask.change(x.mix ? w.StudyPlan.mixOf(x.mix) : w.StudyPlan.choices(x), id, level)), have = (w, x, id) => w.Ask.plan(x).sets.some((s) => s.refs.some((r) => w.Ask.topicOf(r) === id));
let o = put(W, tech, 'excel', 'normal');
check('the first added topic makes a plan of its own, with the ticks and the interview time', !!o.mix && JSON.stringify(P.load().planDone['mix:' + o.mix]) === had && P.load().planAt['mix:' + o.mix].t === NOW + 30 * HOUR, JSON.stringify(o));
check('the first plan stays as it was', JSON.stringify(P.load().planDone['job:aws-support:tech']) === had && !!P.load().planAt['job:aws-support:tech']);
check('the topic is in the plan', have(W, o, 'excel') && !have(W, tech, 'excel'), topic);
same('a second change stays in the same plan', put(W, o, 'dbt', 'normal').mix, o.mix);
put(W, o, 'dns', 'off');
check('a dropped topic leaves the plan and can be put back', !have(W, o, 'dns') && SP.mixOf(o.mix).add.join() === 'excel,dbt');
put(W, o, 'dns', 'normal');
check('put back, it is there again', have(W, o, 'dns') && !SP.mixOf(o.mix).drop.length);
// "Edit topics" is the one place for topics. My plan leads there.
h = X.top(plan(o), NOW);
check('My plan has a button "Edit topics" near the top', /<a class="btn" href="edit\.html\?mix=[^"]*&amp;time=1d[^"]*">Edit topics<\/a>/.test(h) && /<a class="btn" href="edit\.html\?job=aws-support&amp;kind=tech&amp;time=1d/.test(X.top(plan(tech), NOW)), h);
{
  const mine = X.change(plan(o), NOW), standard = X.change(plan(job('support', 'tech', '1d')), NOW), url = X.address(plan(o)), back = SP.ofLink(new URLSearchParams(url.split('?')[1]));
  check('a plan can be copied, and so can its link', [mine, standard].every((h) => />For another device<\/button>/.test(h) && />For a similar job<\/button>/.test(h)));
  check('only a plan of your own can be deleted', /data-delete/.test(mine) && !/data-delete/.test(standard));
  same('the link opens the same choices', [url.split('?')[0], back.time, Object.assign({}, back.m, { name: '', at: '' })], ['plan.html', o.time, Object.assign({}, SP.mixOf(o.mix), { name: '', at: '', auto: undefined })]);
  same('the link of a standard plan is its address', X.address(plan(job('support', 'tech', '1d'))), A.href.plan(job('support', 'tech', '1d')));
  check('the page shows the link, for a browser that does not copy', /<input[^>]*readonly[^>]*value="http:\/\/a\.b\/plan\.html\?x=1&amp;y=2"/.test(X.linked('http://a.b/plan.html?x=1&y=2', false)) && /Copied/.test(X.linked('http://a.b/', true)) && !/Copied/.test(X.linked('http://a.b/', false)));
}
{
  // A set can go one place earlier or later, or stand first. What a tap on the set shows has one button for it, and the choices take its place.
  const w = page('plan.html', {}), PX = w.PlanPage, std = job('support', 'tech', '1d'), sets = (x) => w.Ask.plan(x).sets.map((s) => s.refs.join(' ')), was = sets(std), line = (x, n) => part(PX.detail(w.Ask.plan(x), n, 0, n).foot, /(<span class="pick place"[\s\S]*?<\/span>)/);
  check('a set has one button to move it', /data-place="3">Move</.test(PX.detail(w.Ask.plan(std), 3).foot) && !/data-move/.test(PX.detail(w.Ask.plan(std), 3).foot));
  check('a tap on it gives three choices', plain(line(std, 3)) === 'Earlier Later Pin first' && !/disabled|aria-pressed="true"/.test(line(std, 3)), line(std, 3));
  check('the first set cannot go earlier, nor the last one later', /data-move="earlier"[^>]* disabled/.test(line(std, 1)) && !/data-move="later"[^>]* disabled/.test(line(std, 1)) && /data-move="later"[^>]* disabled/.test(line(std, was.length)));
  let x = PX.moved(std, 3, 'earlier');
  same('one tap: the set changes places with the one before, in a plan of your own', [x.num, !!x.o.mix, sets(x.o).slice(0, 4)], [2, true, [was[0], was[2], was[1], was[3]]]);
  x = PX.moved(x.o, x.num, 'pin');
  same('pinned, it is the first set', [x.num, sets(x.o).slice(0, 3)], [1, [was[2], was[0], was[1]]]);
  check('the line says so, and one more tap takes the pin away', /data-move="unpin"[^>]* aria-pressed="true"/.test(line(x.o, 1)));
  same('nothing goes before a pinned set', PX.moved(x.o, 2, 'earlier'), null);
  x = PX.moved(x.o, 1, 'unpin');
  same('without the pin, the sets are in the first order again', sets(x.o), was);
  const small = w.SUBJECTS.flatMap((g) => g.list).find((s) => w.Ask.topic(s.id).core.length === 1).id, alone = { mix: w.Focus.make(w.StudyPlan.choices({ add: [small] })), time: '1d' };
  check('a plan with one set has no such button', w.Ask.plan(alone).sets.length === 1 && !/data-place/.test(PX.detail(w.Ask.plan(alone), 1).foot), small);

  // How many sets a plan has: the same choice as the number of questions, counted in sets.
  const key = (y) => 'plan:' + w.StudyPlan.key(y), box = (y) => part(PX.change(w.Ask.plan(y), NOW), /(<p class="many"[^>]*data-per="\d+"[\s\S]*?<\/p>)/), value = (y) => part(box(y), / value="(\d*)"/);
  same('the tab Change says how many sets the plan has', [plain(box(std)), Number(value(std))], ['Sets in this plan', w.Ask.plan(std).enough]);
  w.Prep.setMany(key(std), 20);
  same('20 questions are 4 sets of 5', [value(std), w.Ask.plan(std).sets.length], ['4', 4]);
  w.Prep.setMany('set', 10);
  same('and 2 sets of 10', [value(std), w.Ask.plan(std).sets.length], ['2', 2]);
}
check('and no second place to add or drop a topic', !/data-(add|drop|add-group)=|topicFind|Add or drop/.test(X.change(plan(o), NOW)), X.change(plan(o), NOW).slice(0, 200));
check('a plan of your own says its job and round too', plain(h).indexOf(o.mix + ' ') === 0 && (o = W.Focus.rename(o, 'Monday'), plain(X.top(plan(o), NOW)).indexOf('Monday Cloud support engineer: technical round. ') === 0), plain(X.top(plan(o), NOW)));
check('its round can be changed, as in every plan', /data-round="final"/.test(X.change(plan(o), NOW)) && (o = X.withRound(o, 'final'), plan(o).kind === 'final' && o.mix === 'Monday' && SP.mixOf('Monday').add.join() === 'excel,dbt') && (o = X.withRound(o, 'tech'), plan(o).kind === 'tech'));
{
  // A focus moves topics to the extra sets. Those that no set holds are named under "Not in this plan", with the others.
  const y = { mix: 'Ship', time: '4h', role: 'support' };
  SP.saveMix({ name: 'Ship', job: 'aws-support', kind: 'tech', spec: [W.FOCUS.specialties.filter((s) => s.own && 'aws-support' in s.jobs)[0].id] });
  const p4 = plan(y), gone4 = p4.left.map(A.topicOf), extra = Object.entries(SP.levels(SP.mixOf('Ship')).of).filter(([, v]) => v.level === 'extra').map(([id]) => id);
  check('what the focus moved to extra is not lost', extra.length > 2 && X.own(p4).left.some((r) => extra.includes(A.topicOf(r))), extra.join() + ' / ' + gone4.slice(0, 5));
  SP.dropMix('Ship');
}
same('an interview that does not exist is not added', [X.withInterview(tech, 'card:nobody:tech'), X.withInterview(tech, 'job:aws-support:lunch'), X.withInterview(tech, ''), X.withInterview(tech, null)], [null, null, null, null]);
const both = X.withInterview(tech, 'card:' + W.CARDS[1].id + ':recruiter');
p = plan(both);
check('a second interview joins the plan, with both names', X.interviews(p).length === 2 && plain(X.top(p, NOW)).indexOf('Cloud support engineer: technical round. ' + W.CARDS[1].employer + ': recruiter call.') > 0, plain(X.top(p, NOW)));
check('both rounds are explained', count(X.about(p), /<h3 class="one"/g) === 2 && /About these rounds/.test(X.about(p)));
check('other saved things stay', JSON.stringify(P.load().keep) === '{"me":1}');
X.mark(plan(tech), 3, true); check('a set can be ticked by hand', plan(tech).sets[2].done);
X.mark(plan(tech), 3, false); check('and the tick can be taken away', !plan(tech).sets[2].done && plan(tech).sets[0].done);

// The ticks of the old plan, which had blocks of topics.
const old = job('devops', 'tech', '1d');
P.update((s) => { s.planDone['job:devops:tech'] = { 'b:dns+tls.2': '2026-12-20 10:00', before: '2026-12-20 09:00' }; });
X.carry(old);
let ticks = P.load().planDone['job:devops:tech'];
check('an old tick of a block counts as learned for the questions of its topics', A.topic('dns').core.concat(A.topic('tls').core).every((r) => ticks['l:' + r]) && ticks['b:dns+tls.2'] && ticks.before === '2026-12-20 09:00', Object.keys(ticks).length);
P.update((s) => { delete s.planDone['job:devops:tech']['l:' + A.topic('dns').core[0]]; });
X.carry(old);
check('this happens once, so a tick that was taken away stays away', !P.load().planDone['job:devops:tech']['l:' + A.topic('dns').core[0]]);

// What was saved under the name that a question or a topic had before it was merged into another one (data/moved.js).
const G = page('plan.html', {}), GX = G.PlanPage, key = 'job:aws-support:tech', refs = G.Ask.plan(tech).sets[0].refs, last = refs[refs.length - 1];
G.MOVED = { parts: { 'network#an-old-one': last }, topics: { 'an-old-topic': 'dns' } };
G.Prep.update((s) => { s.planDone = { [key]: { before: '2026-12-20 09:00' } }; refs.slice(0, -1).concat('network#an-old-one').forEach((r) => { s.planDone[key]['l:' + r] = s.planDone[key]['m:' + r] = '2026-12-20 10:00'; }); });
check('a tick under an old name counts, and can be taken away', G.Ask.plan(tech).sets[0].done && (GX.mark(G.Ask.plan(tech), 1, false), !G.Ask.plan(tech).sets[0].learned && !G.Ask.plan(tech).sets[0].mocked));
same('nothing else is taken away', G.Prep.load().planDone[key], { before: '2026-12-20 09:00' });
G.Prep.update((s) => { s.mixes = { Old: { name: 'Old', card: '', job: 'data', kind: 'tech', also: [], add: ['an-old-topic'], drop: [] } }; });
const mixed = { mix: 'Old', time: '1d' }, dns = G.Ask.topic('dns').name;
check('an added topic has the name it has now', G.StudyPlan.mixOf('Old').add.join() === 'dns' && have(G, mixed, 'dns'), dns);
put(G, mixed, 'dns', 'off');
check('and can be dropped', !have(G, mixed, 'dns') && !G.StudyPlan.mixOf('Old').add.length);
G.Prep.update((s) => { s.mixes.Old.drop = ['an-old-topic']; });
put(G, mixed, 'dns', 'normal');
check('a dropped one can be added again', have(G, mixed, 'dns') && !G.StudyPlan.mixOf('Old').drop.length);

// ---------------------------------------------------------------- the start page
const E = page(P.START, {}), HE = E.HomePage;
h = HE.body(null, 0, HE.first(), null);
check('without a plan: the three choices and one main button', /Which interview is coming up\?/.test(h) && count(h, /class="btn[^"]* primary/g) === 1 && count(h, /data-field="kind"/g) === 1 && count(h, /data-field="time"/g) === 1 && controls(h) <= 13, controls(h));
same('nothing is chosen for the job', (({ job, kind, time, spec, tools, post }) => [job, kind, time, spec, tools, post])(HE.first()), ['', 'tech', '1d', [], [], []]);
check('each round says what happens in it', KINDS.every((k) => new RegExp('data-v="' + k + '"[^>]*>[^<]+<small>[^<]{15,}').test(h)));
check('no plan was opened before', HE.lastPlan() === null);
check('the words of the page are the new ones', !OLD.test(plain(h)), plain(h));
SP.remember(tech); P.update((s) => { s.planRecent = [{ job: 'aws-support', kind: 'tech', time: '1d' }, { card: W.CARDS[2].id, job: W.CARDS[2].job, kind: 'final', time: '2d' }]; });
same('the last plan comes back', H.lastPlan(), { time: '1d', job: 'aws-support', kind: 'tech', role: M.job('aws-support').role });
p = plan(H.lastPlan()); h = H.body(p, 4, { job: '', kind: 'tech', time: '1d' }, null);
check('with a plan: the next step, and the choices are closed', /Next: Cloud support engineer, technical round/.test(h) && /Prepare for another interview/.test(visible(h)) && !/data-field/.test(visible(h)) && count(visible(h), / primary/g) === 1 && controls(h) === 5, controls(h));
// The cheat sheet of the plan is one tap away, on both pages in the same place: below the card with the main button.
{
  const row = (x) => part(visible(x), /<section class="nextup">[\s\S]*?<\/section>(<ul class="rows2">[\s\S]*?<\/ul>)/), sheets = (x) => hrefs(x).filter((y) => /^read\.html(?!.*&v=15)/.test(y)), last = (o) => part(X.body(plan(o), NOW), /<ul class="morning">([\s\S]*?)<\/ul>/);
  const both = (o) => [H.body(plan(o), 0, H.first(), null), X.body(plan(o), NOW)], aws = both(H.lastPlan());
  check('the start page and My plan have a row for the cheat sheet, right below the card', aws.every((x) => sheets(x).length === 1 && sheets(row(x)).length === 1), aws.map((x) => sheets(x).join() + ' / ' + row(x).slice(0, 80)).join(' | '));
  check('... it opens the sheet of this plan', aws.every((x) => /^read\.html\?job=aws-support&kind=tech&time=1d/.test(sheets(x)[0])), aws.map((x) => sheets(x)[0]).join(' '));
  check('... and says what is on it', aws.every((x) => plain(row(x)) === 'Cheat sheet What you need to know: 15 min, 60 min or Full. Read'), plain(row(aws[0])));
  const sheet = (o) => (/Read the cheat sheet( once more)? ?15 min/.exec(plain(last(o))) || [])[0];
  check('its short version is on the list for the last morning too', [tech, hour].every((o) => sheet(o) === 'Read the cheat sheet15 min' && hrefs(last(o)).filter((x) => /^read\.html\?.*&v=15$/.test(x)).length === 1), plain(last(hour)));
  W.StudyPlan.tick(tech, 'sheet', true); check('... as a repeat when set 1 began with it', sheet(tech) === 'Read the cheat sheet once more15 min', sheet(tech)); W.StudyPlan.tick(tech, 'sheet', false);
  check('every plan has it', [job('aws-support', 'recruiter', '1d'), job('procure', 'tech', '1d'), test].every((o) => both(o).every((x) => sheets(x).length === 1)));
}
check('it offers the questions to repeat', /Repeat 4 questions/.test(h) && hrefs(h).some((x) => /mock\.html\?again=1/.test(x)));
check('"Continue" is the next step of the plan', H.step(p) === hrefs(X.next(p))[0].replace(/&amp;/g, '&'), H.step(p));
check('an online test goes on with its quiz', /^practice\.html\?set=1&go=1&.*kind=test/.test(H.step(plan(test))), H.step(plan(test)));
check('the jobs of the last plans are one tap away, then "No job yet" and an empty plan', H.offers().slice(0, 2).join() === 'job:aws-support,card:' + W.CARDS[2].id && H.offers().slice(-2).join() === 'new:,none:', H.offers().join());
check('a second interview is a job, not a plan of your own', H.offers('also').every((v) => /^(job|card):/.test(v)));
// A round without a job: the questions that all jobs ask most in it.
{
  const N = page(P.START, {}), HN = N.HomePage, got = {};
  check('"No job yet" keeps the choice of the round', HN.hasRound('new:') && HN.hasRound('job:swe') && !HN.hasRound('mix:x') && !/ hidden/.test(part(HN.picker({ job: 'new:', kind: 'tech', time: '1d' }), /(<div id="round"[^>]*>)/)));
  KINDS.forEach((k) => { const x = HN.planOf({ job: 'new:', kind: k, time: '1d' }), q = N.Ask.plan(x); got[k] = { q, x, title: plain(N.PlanPage.top(q, NOW)) }; });
  check('it makes a plan with the name of the round', /^Technical round \d+ questions in [45] sets/.test(got.tech.title) && KINDS.every((k) => got[k].q.kind === k && got[k].q.test === (k === 'test') && got[k].q.sets.length > 4), got.tech.title);
  check('each round has its own questions, and all of them are reported for it', new Set(KINDS.map((k) => got[k].q.sets[0].refs.join())).size === 4 && KINDS.every((k) => N.Ask.list(got[k].x).every((r) => r.n > 0 && Object.keys(N.ASKED.jobs).some((f) => ((N.ASKED.jobs[f] || {})[k] || []).some((y) => y[1] && N.Ask.moved(y[0]) === r.ref)))));
  check('its first set has 3 topics or more, and the start page goes on with it', KINDS.every((k) => new Set(got[k].q.sets[0].refs.map(N.Ask.topicOf)).size >= 3) && (N.StudyPlan.remember(got.final.x), HN.lastPlan().kind === 'final') && /^practice\.html\?set=1&go=1&mix=/.test(HN.step(N.Ask.plan(HN.lastPlan()))), HN.step(N.Ask.plan(HN.lastPlan())));
}
same('the choices make the plan', H.planOf({ job: 'card:' + W.CARDS[2].id, kind: 'final', time: '4h' }), { kind: 'final', time: '4h', card: W.CARDS[2].id, job: W.CARDS[2].job, role: M.job(W.CARDS[2].job).role });
h = H.body(null, 0, { job: '', kind: 'tech', time: '1d' }, tech);
none('a tap on the start page opens the whole address too', gone(h, P.role).concat(gone(H.body(plan(H.lastPlan() || tech), 4, H.first(), null), P.role)));
check('the choices for a second interview have no time and a way back', /Add a second interview/.test(h) && !/data-field="time"/.test(h) && hrefs(h).some((x) => /^plan\.html\?job=aws-support/.test(x)));
SP.saveMix({ name: '<img src=x onerror=alert(1)>', card: '', job: 'aws-support', kind: 'tech', also: [], add: [], drop: [] });
o = { mix: '<img src=x onerror=alert(1)>', time: '1d', role: 'support' }; SP.remember(o);
check('a name typed by hand stays text', !/<img/.test(X.body(plan(o), NOW) + H.body(plan(H.lastPlan()), 1, H.first(), null)));
SP.dropMix(o.mix);
check('a deleted plan does not come back', H.lastPlan() === null);

// ---------------------------------------------------------------- the time of the interview in words
const say = (hours, exact) => W.Practice.whenText(NOW + hours * HOUR, exact, NOW);
same('about when: the time left, and from the next day on the day with the hour that was guessed', [say(0.5), say(1), say(4), say(19), say(43)], ['in about 30 minutes', 'in about 1 hour', 'in about 4 hours', 'tomorrow, about 10:00 AM', 'Friday, December 25, about 10:00 AM']);
same('the exact time', [say(3, true), say(19, true), say(96, true)], ['today, 6:00 PM', 'tomorrow, 10:00 AM', 'Sunday, December 27, 3:00 PM']);

// ---------------------------------------------------------------- about this round
same('a long line ends at a sentence, else at a comma, else with three dots', [X.clip('They ask four things. Then you write a query in a shared editor.', 50), X.clip('You read a log of one hour, and then you explain it to the team', 40), X.clip('Several short questions about networks and Linux', 30)],
  ['They ask four things.', 'You read a log of one hour.', 'Several short questions about ...']);
same('remarks for the writer are left out', X.tidy('One hour (as of 2026-12) [inferred]; C# and .NET **count** (inferred)'), 'One hour (likely); C# and .NET count (likely)');
same('a fact stops where it is about the reader', X.fact({ short: ['What decides it: They score how you explain. Your last project fits here.'] }, 'decides', 200), 'They score how you explain.');
const NOTE = /\bcv\b|private\/|\breport \d|\bas of\b|\binferred\b|[[\]]|\*\*|\bundefined\b|\bNaN\b|\byour gaps?\b|\bgap:|[\u2013\u2014]/i, notes = [], long1 = [], empty = [];
W.CARDS.forEach((c) => KINDS.forEach((k) => {
  const t = plain(X.about(plan(cardPlan(c.id, k, '1h'))).split('<h3>Every step at')[0]);
  if (NOTE.test(t.replace(/\b(the|your) CV\b/g, ''))) notes.push(c.id + ' ' + k + ': ' + NOTE.exec(t.replace(/\b(the|your) CV\b/g, ''))[0]);
  if (t.length > 1900) long1.push(c.id + ' ' + k + ' ' + t.length);
  if (t.length < 60) empty.push(c.id + ' ' + k);
}));
none('no card shows a note for its writer', notes);
none('at most one screen of text for a round', long1);
none('every round says something', empty);

// A step that no source names says so, in both lists, and no other step does. The words come from the Evidence column of the card.
const unreported = require('../tools/card-digest.js').unreported, wrong = [];
same('the evidence decides if a step is marked, and the card says for which job', [['Not reported', 'none found'], ['not reported', ''], ['Possible', '[inferred from JD]'], ['Not reported for this role; engineers have one', 'none; [1]'], ['A call', 'not reported for this title'],
  ['Not reported', 'No source for support; [11] candidate report'], ['Not reported', '[1] employer page'], ['Not reported', '[4]; [inferred from JD]'], ['Video', 'November 2024 [19]']].map((x) => unreported(x[0], x[1])),
  ['Not reported', 'Not reported', 'Not reported', 'Not reported for this role', 'Not reported for this title', 'Not reported', '', '', '']);
W.CARDS.forEach((c) => {
  const t = W.CARD[c.id], rows = t.steps.rows, name = (r) => '<b>' + P.esc(X.tidy(r[0])), marked = (li) => /<\/b>(\. |<span>)Not reported/.test(li);
  KINDS.forEach((k) => {
    const h = X.about(plan(cardPlan(c.id, k, '1h'))).split('<h3>Every step at'), every = h[1].match(/<li>.*?<\/li>/g) || [];
    rows.forEach((r, i) => { if (marked(every[i]) !== !!r[4]) wrong.push(c.id + ' ' + k + ', every step: ' + r[0]); });
    if (/may not exist/.test(h[1]) !== rows.some((r) => r[4])) wrong.push(c.id + ' ' + k + ', the line below the steps');
    X.stepsOf(t, k).slice(0, 3).forEach((r) => { (h[0].match(/<li>.*?<\/li>/g) || []).filter((li) => li.indexOf(name(r).slice(0, 60)) > 0).forEach((li) => { if (marked(li) !== !!r[4]) wrong.push(c.id + ' ' + k + ', this round: ' + r[0]); }); });
  });
});
none('a step that no source names says "Not reported", and no other step does', wrong);

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
