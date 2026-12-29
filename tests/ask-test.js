// Tests the question engine (site/ask.js) with the site's own data and a stand-in for the browser, as in pages-test.js: every
// question and task has its parts, every interview gives a plan, ratings and ticks are kept, and only the needed files load.
// Run from the repository root: node tests/ask-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + String(detail).slice(0, 700) + ')'));
}
const some = (list) => list.length + ': ' + list.slice(0, 8).join(', ');

// ---------------------------------------------------------------- the stand-in for a browser
// page(search, box): the global object of a page. box: the saved progress of the browser. A script that the page adds to its
// head is run from the site folder, and its name is kept in w.ran. notes: how often the page said that a file is missing. made: the text of files that are not there, or null for one that is
// missing.
const SCRIPTS = {}, script = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
function page(search, box, made) {
  box = box || {}; made = made || {};
  const node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {}, insertBefore() {}, removeChild() {} });
  const head = node(), w = {
    console, URLSearchParams, setTimeout, clearTimeout, ran: [], notes: 0, navigator: {}, history: { replaceState() {} }, addEventListener() {},
    location: { protocol: 'file:', search: search || '', pathname: '/site/learn.html', hash: '', href: 'file:///site/learn.html' + (search || '') },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: (q) => (q === 'main' ? Object.assign(node(), { insertBefore() { w.notes++; } }) : null), querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head, body: node(), documentElement: node(), title: '', readyState: 'complete' }
  };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => (made[f] ? new vm.Script(made[f], { filename: f }) : script(f)).runInContext(w);
  const there = (f) => (f in made ? made[f] !== null : fs.existsSync(path.join(SITE, f)));
  head.appendChild = (s) => { if (!s || !s.src) return; if (!there(s.src)) { if (s.onerror) s.onerror(); return; } w.ran.push(s.src); w.run(s.src); if (s.onload) s.onload(); };
  return w;
}
const HEAD = ['data/files.js', 'common.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js'].concat(fs.existsSync(path.join(SITE, 'old-links.js')) ? ['old-links.js'] : []);
// A page as the reader opens it: the scripts of its head, and what Ask.ready loads.
function open(search, box, made) { const w = page(search, box, made); HEAD.forEach(w.run); let on = false; w.Ask.ready(() => { on = true; }); w.on = on; return w; }
// A page with all data.
function full(search, box) {
  const w = page(search, box);
  HEAD.forEach(w.run); Object.keys(w.DATA_FILES).forEach((k) => w.DATA_FILES[k].filter((f) => !/^data\/charts\//.test(f) || fs.existsSync(path.join(SITE, f))).forEach(w.run));
  if (fs.existsSync(path.join(SITE, 'data/charts/index.js'))) { w.run('data/charts/index.js'); new Set(Object.values(w.CHART_FILES)).forEach(w.run); }
  w.GLOSSARY_ALL = w.GLOSSARY; ['sections.js', 'interview.js'].forEach(w.run);
  return w;
}

// ---------------------------------------------------------------- is a piece of HTML whole?
const VOID = /^(br|hr|img|input|wbr|source|col|meta|link|path|rect|line|circle|polyline|polygon|ellipse|use)$/i;
function broken(html) {
  const open = [], re = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let m;
  if (typeof html !== 'string') return 'no text';
  while ((m = re.exec(html))) {
    if (m[1]) { const last = open.pop(); if (last !== m[2]) return 'closes ' + m[2] + ' after ' + last; } else if (!VOID.test(m[2]) && !/\/$/.test(m[3])) open.push(m[2]);
  }
  if (open.length) return 'leaves ' + open.join() + ' open';
  return /undefined<|>undefined|\[object |\[\[[a-z][\w-]*( [\w-]+)*\]\]/.test(html) ? 'has a gap in its text' : '';
}
// The technical sets of a final loop keep the order of the technical round: what it begins with (first in data/plans.js), and what only a
// posting names (named), stands there early too.
const opens = (job) => [W.PLANS.first, W.PLANS.named].map((t) => ((t[job] || {}).tech || '')).join(' ').split(' ').filter(Boolean).map(A.moved);
const words = (html) => String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

const W = full('?role=support'), A = W.Ask, SP = W.StudyPlan;
const topics = [].concat(...W.SUBJECTS.map((g) => g.list.map((s) => s.id))).filter((id) => W.Ask.topic(id).id === id);
const named = [].concat(...W.SUBJECTS.map((g) => [].concat(...g.list.map((s) => ((s.read || '') + ' ' + (s.deeper || '')).split(/\s+/).filter(Boolean)))));
const refs = [...new Set(named.map(A.moved))], jobs = W.StudyMap.jobs().map((j) => j.id), KINDS = ['recruiter', 'test', 'tech', 'final'], TIMES = ['1h', '4h', '1d', '2d', 'all'];

// ---------------------------------------------------------------- every question
{
  const bad = { ask: [], short: [], points: [], topic: [], html: [], old: [], long: [], freq: [] }, kinds = { frame: 0, sample: 0, answer: 0 };
  refs.forEach((ref) => {
    const q = A.q(ref, null);
    if (!q || !q.topic || !q.topicName || !A.topic(q.topic)) { bad.topic.push(ref); return; }
    if (!q.ask || q.ask.length < 12 || /\[\[|`|\*\*|</.test(q.ask) || /^(Follow-up chain|\d+ (cases|practice))/.test(q.ask)) bad.ask.push(ref + ' "' + q.ask + '"');
    if (words(q.short) < 5) bad.short.push(ref);
    kinds[q.shortKind]++;
    if (words(q.short) > 110) bad.long.push(ref + ' ' + words(q.short));
    if (q.points.length < 3 || q.points.length > 5) bad.points.push(ref + ' ' + q.points.length);
    if (!q.freqText || q.freq > 0 !== q.n > 0) bad.freq.push(ref);
    [q.short, q.deep, q.media, q.sources].concat(q.points, q.trap, ...q.next.map((x) => [x.q, x.a])).forEach((h) => {
      const b = broken(h);
      if (b) bad.html.push(ref + ' ' + b);
      if (/class="tier|data-timer|data-imp=|data-r="|data-qbtn|\b(More|Less) important\b|\bCan skip\b/.test(h)) bad.old.push(ref);
    });
  });
  check('every question of the ' + topics.length + ' topics has a topic', refs.length > 900 && !bad.topic.length, some(bad.topic));
  check('every question is asked in words', !bad.ask.length, some(bad.ask));
  check('every question has a short answer', !bad.short.length, some(bad.short));
  const kind = (ref) => (A.q(ref, null) || {}).shortKind;
  check('short answers: ' + kinds.frame + ' with blanks to fill in, ' + kinds.sample + ' samples, ' + kinds.answer + ' to say as they are', kinds.frame + kinds.sample + kinds.answer === refs.length && kinds.frame > 40 && kinds.sample > 100 && kinds.answer > 500, JSON.stringify(kinds));
  check('hire#intro has blanks, also without a mark in the data', ['hire#intro', 'dcc-interview', 'dct-hire', 'it-hire', 'support#p-why'].every((r) => kind(r) === 'frame'), ['hire#intro', 'dcc-interview', 'dct-hire', 'it-hire', 'support#p-why'].map((r) => r + ' ' + kind(r)).join());
  check('se#demo is a sample, linux#boot and network#dns are answers', kind('se#demo') === 'sample' && kind('linux#boot') === 'answer' && kind('network#dns') === 'answer' && kind('dai-py') === 'answer');
  check('no short answer is longer than a minute', !bad.long.length, some(bad.long));
  check('every question has 3 to 5 key points', !bad.points.length, some(bad.points));
  check('every question says how often it was asked', !bad.freq.length, some(bad.freq));
  { const x = full('?role=support'), o = { job: 'aws-support', kind: 'tech', time: '1d', role: 'support' }, r = x.Ask.q('network#dns', o).freq; check('... also when nothing asked for the plan before', r > 0 && r === (x.Ask.plan(o), x.Ask.q('network#dns', o).freq), r); }
  check('the HTML of every answer is whole', !bad.html.length, some(bad.html));
  check('no answer shows the tags, timers and buttons of the old pages', !bad.old.length, some([...new Set(bad.old)]));
  // A pattern may have a short answer of its own (short in data/interview/). It goes before the first sentences of its first question.
  const part = W.INTERVIEW.support.patterns.filter((p) => p.id === 'plain')[0], had = part.short, before = A.q('support#p-plain', null);
  part.short = 'I explain it with a **picture** of [an everyday thing] first.'; const with30 = A.q('support#p-plain', null), text = with30.short, sort = with30.shortKind;
  part.short = undefined; const without = A.q('support#p-plain', null).short; part.short = had;
  check('the short answer that a pattern has itself is the one shown', /^I explain it with a <\w+>picture<\/\w+> of \[an everyday thing\] first\.$/.test(text) && sort === 'frame' && words(without) > 5 && without !== text && with30.deep === before.deep, text + ' | ' + sort + ' | ' + without.slice(0, 80));
  check('a ref that does not exist gives nothing', A.q('network#nothing') === null && A.q('nothing') === null && A.topicOf('nothing') === '' && A.topic('nothing') === null);
}

// ---------------------------------------------------------------- topics and tasks
{
  const seen = {}, twice = [], bad = [];
  topics.forEach((id) => { const t = A.topic(id); if (!t.name || !t.core.length) bad.push(id); t.core.concat(t.extra).forEach((r) => { if (seen[r]) twice.push(r); seen[r] = id; }); });
  check('every topic has questions, and every question has one topic', !bad.length && !twice.length && Object.keys(seen).length === refs.length, some(bad.concat(twice)));
  const tasks = [].concat(...topics.map((id) => A.topic(id).cases)), wrong = [];
  tasks.forEach((r) => {
    const c = A.case(r);
    if (!c || !c.loaded || !c.title || !c.says || !c.steps.length || !c.fix || !c.kindName || A.topicOf(r) !== c.topic || !A.KINDS[c.kind]) { wrong.push(r); return; }
    [c.title, c.says, c.first, c.example, c.fix, c.tell, c.sources].concat(...c.steps.map((s) => [s.do, s.cmd, s.code, s.tells])).forEach((h) => { const b = broken(h); if (b) wrong.push(r + ' ' + b); });
  });
  check('every task has its parts, in whole HTML', tasks.length > 300 && new Set(tasks).size === tasks.length && !wrong.length, some(wrong));
  check('a question is no task, and a task is no question', A.case(refs[0]) === null && A.q(tasks[0]) === null);
  const kinds = Object.keys(A.KINDS), sum = kinds.reduce((n, k) => n + A.cases({ kind: k }).length, 0);
  check('the kinds of tasks together hold every task', sum === tasks.length && A.cases({ kind: 'role', n: 5 }).length === 5, sum);
  // The title of the steps: what to check, or something else where the steps are no checks.
  const by = {}, STEPS = { fault: ['Order of checks', 'Work through it', 'The answer', 'How to do it'], role: ['What to do, in order'], write: ['How to do it'], design: ['A model walk-through'] };
  tasks.forEach((r) => { const c = A.case(r); (by[c.stepsName] = by[c.stepsName] || []).push(r); });
  const odd = tasks.filter((r) => STEPS[A.case(r).kind].indexOf(A.case(r).stepsName) < 0), has = (name, list) => list.every((r) => (by[name] || []).indexOf(r) >= 0);
  check('the title of the steps fits the task', !odd.length && has('The answer', ['web#r04', 'web#b07', 'devops#rv-docker']) && has('How to do it', ['devops#wr-k8s', 'db#s-build']) && has('What to do, in order', ['support#s-live-role', 'se#ss-1']) && has('Order of checks', ['network#nsc-17', 'support#s-role']), some(odd) + ' ' + JSON.stringify(Object.keys(by).map((k) => k + ' ' + by[k].length)));
}

// ---------------------------------------------------------------- the short items of a topic
{
  const G = W.INTERVIEW, itemsOf = (g) => [].concat(...[g.practice, g.symptoms, g.ideas].concat((g.commands || []).map((c) => c.rows), (g.drill || []).map((c) => c.rows)).filter(Boolean));
  const items = [].concat(...Object.keys(G).map((g) => itemsOf(G[g]).map((x) => [g, x])));
  const at = (x) => [...new Set([].concat(x.at || []).join(' ').split(/\s+/).filter(Boolean).map((id) => (A.topic(id) || {}).id))];
  const want = items.filter(([, x]) => x.at && !x.same).reduce((n, [, x]) => n + at(x).length, 0), html = [];
  const got = topics.reduce((n, id) => { const m = A.more(id); ['short', 'see', 'cmds', 'say', 'ideas'].forEach((k) => m[k].forEach((x) => { n++; Object.keys(x).forEach((f) => { if (f !== 'text' && f !== 'imp' && broken(x[f])) html.push(id + ' ' + k + ' ' + x.text); }); })); return n; }, 0);
  check('each of the ' + items.length + ' short items with a topic is shown there (' + want + ')', got === want && !html.length, got + ' of ' + want + ', ' + some(html));
  const lost = items.filter(([, x]) => x.at && at(x).indexOf(undefined) >= 0).map(([g, x]) => g + ' ' + (x.q || x.see || x.c || x.t));
  check('no short item names a topic that does not exist', !lost.length, some(lost));
  // Two items with a topic, whatever the data has now.
  const p = G.network.practice[0], i = G.network.ideas[0], old = [p.at, p.same, i.at, i.same], n = [A.more('dns').short.length, A.more('dns').ideas.length];
  p.at = undefined; i.at = undefined; const base = [A.more('dns').short.length, A.more('dns').ideas.length];
  p.at = 'dns'; delete p.same; i.at = 'dns'; i.same = 'network#dns';
  check('an item with same is not shown, one with at is', A.more('dns').short.length === base[0] + 1 && A.more('dns').ideas.length === base[1]);
  [p.at, p.same, i.at, i.same] = old;
  // The files that Ask.loadMore names hold every item of the topic: by the list in asked.js for all topics, and on a page for some.
  const one = page(''), seen = new Set(), short = [], more = W.ASKED.more;
  ['data/files.js', 'common.js'].forEach(one.run);
  if (more) W.DATA_FILES.interview.forEach((f) => {
    one.run(f);
    Object.values(one.INTERVIEW || {}).forEach((g) => itemsOf(g).forEach((x) => { if (seen.has(x)) return; seen.add(x); if (x.at && !x.same) at(x).forEach((id) => { if (id && (more[id] || '').split(' ').indexOf(f.slice('data/interview/'.length, -3)) < 0) short.push(id + ' ' + f); }); }));
  });
  const missing = topics.filter((id, i) => { if (i % 20) return false; const m = A.more(id), n = m.short.length + m.see.length + m.cmds.length + m.say.length + m.ideas.length; if (!n) return false; const w = open(''); let k = 0; w.Ask.loadMore(id, () => { const x = w.Ask.more(id); k = x.short.length + x.see.length + x.cmds.length + x.say.length + x.ideas.length; }); return k !== n; }).concat([...new Set(short)]);
  check('Ask.loadMore loads all short items of a topic', !missing.length, some(missing) + '. Run node tools/build-asked.mjs');
}

// ---------------------------------------------------------------- how to answer
{
  const areas = Object.keys(W.INTERVIEW), first = {}, bad = [], plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  const OLD = /\b(guides?|(study |interview )?sections?|subjects?|lessons?|scenarios?|exercises?|study sheets?|this site|this page|simulation \d|fast round|the drill|More important|Can skip)\b|\[\^|\[\[|\]\]|[\u2013\u2014]/i;
  topics.forEach((id) => { const h = A.how(id); if (h && !first[h.about]) first[h.about] = id; });
  Object.keys(first).forEach((about) => {
    const h = A.how(first[about]), g = areas.filter((k) => W.INTERVIEW[k].name === about)[0], m = W.INTERVIEW[g].method, text = plain(h.html), old = OLD.exec(text);
    if (h.title !== 'How to answer' || !h.loaded || !h.intro || !h.tip || h.steps.length !== m.steps.length || h.steps.length < 5 || !h.steps.every((x) => x.t && x.d) || h.phrases.length !== m.phrases.length || h.phrases.length < 5 || !h.phrases.every(Boolean)) bad.push(about + ' is not whole');
    if (old) bad.push(about + ' says ' + old[0]);
    if (broken(h.html) || !/^<p>.+<\/p><ol>.+<\/ol><h3>Say it like this<\/h3><ul>.+<\/ul><p><b>Tip:<\/b> .+<\/p>(<h3>.+<\/h3>.+)?$/.test(h.html)) bad.push(about + ' has another order');
    if (!!h.table !== !!m.table || (h.table && (h.table.rows.length !== m.table.rows.length || h.table.rows.some((r) => r.length !== h.table.head.length || r.some((x) => !x))))) bad.push(about + ' has gaps in its table');
    // At most three sentences point to an old page, and nothing else is lost.
    const had = [m.intro, m.tip].concat(m.phrases, ...m.steps.map((x) => [x.t, x.d])).join(' ').replace(/\s*\[\[[^\]]*\]\]/g, '').split(/\s+/).length, has = plain([h.intro, h.tip].concat(h.phrases, ...h.steps.map((x) => [x.t, x.d])).join(' ')).trim().split(' ').length + (/The counts above/.test(m.tip) ? words(h.table.note) : 0);
    if (had - has > 14) bad.push(about + ' has lost ' + (had - has) + ' words');
  });
  check('each of the ' + areas.length + ' areas says how to answer, in the words of this site', areas.length === Object.keys(first).length && !bad.length, Object.keys(first).length + ': ' + some(bad));
  check('a question has the text of its topic, and a topic without an area has none', A.how('network#dns').html === A.how('dns').html && A.how('dns').about === 'Networking' && A.how('support#p-why').html === A.how('why').html && A.how('why').about === A.how('recruiter').about && A.how('dc-power') === null);
  const slow = [];
  Object.keys(first).forEach((about) => {
    const w = open(''), id = first[about], h = w.Ask.how(id), n = w.ran.length;
    let then = null; w.Ask.loadMore(id, () => { then = w.Ask.how(id); });
    if (!h || h.loaded || h.html || !then || then.html !== A.how(id).html || (w.Ask.more(id).how || {}).html !== then.html || w.ran.slice(n).filter((f) => /interview\//.test(f)).length > 12) slow.push(about);
  });
  check('a page knows of it before its text is there, and Ask.loadMore loads it', !slow.length, some(slow));
}

// ---------------------------------------------------------------- the plan of every interview
{
  const bad = [], cut = {};
  let plans = 0;
  jobs.forEach((job) => KINDS.forEach((kind) => TIMES.forEach((time) => {
    const o = { job, kind, time }, p = A.plan(o), id = [job, kind, time].join(' '), all = p && [].concat(...p.sets.map((s) => s.refs));
    plans++;
    if (!p || !p.sets.length) { bad.push(id + ' is empty'); return; }
    if (new Set(all.concat(p.left)).size !== all.length + p.left.length) bad.push(id + ' has a question twice');
    if (time === '2d' && new Set(all.map((r) => (W.ASKED.q[r] || {}).ask || r)).size !== all.length) bad.push(id + ' asks the same words twice');
    if (p.sets.some((s, i) => !s.refs.length || s.refs.length > 5 || s.num !== i + 1 || !s.title)) bad.push(id + ' has a wrong set');
    if (p.count !== all.length || p.minutes !== p.sets.slice(0, p.enough).reduce((n, s) => n + s.minutes, 0)) bad.push(id + ' does not add up');
    // What the time left has room for: all the work, without what else it needs (day in data/plans.js). A set takes its minutes and those of
    // its repeats. The last one counts when half of it fits, and one always does.
    const D = W.PLANS.day[kind][time], room = D && D.work - D.stories - D.employer - D.ask - D.check, short = W.PLANS.day[kind][D ? time : '2d'].check >= A.minutes('sheet', 1), cost = (s) => s.minutes - (s.sheet ? A.minutes('sheet', 1) : 0) + s.refs.length * D.again, used = D && p.sets.slice(0, p.enough).reduce((n, s) => n + cost(s), 0);
    if (D && p.enough > 1 && used - cost(p.sets[p.enough - 1]) / 2 > room) bad.push(id + ' takes ' + used + ' of ' + room + ' minutes');
    if (D && p.sets[p.enough] && p.enough < A.list(o).need && used + cost(p.sets[p.enough]) / 2 <= room) bad.push(id + ' has room for one more set');
    // The mix. A recruiter call and a final loop: read, then say. A test has a quiz in every set. In a technical round a set has a quiz or a
    // task and never both, the first set has neither, and there is less quiz than tasks (owner, 2026-12-24). The task stands between reading and
    // saying, so that the answers are not said right after they were read. A set that is mostly about the reader has no quiz.
    const ways = p.sets.map((s) => s.parts.map((x) => x.how).filter((x) => x !== 'sheet').join()), time2 = (h) => p.sets.slice(0, p.enough).reduce((a, s) => a + s.parts.filter((x) => x.how === h).reduce((b, x) => b + x.minutes, 0), 0);
    if (p.sets.some((s) => s.minutes !== s.parts.reduce((a, x) => a + x.minutes, 0) || !(kind === 'test' ? /^(sheet,)?read,quiz/ : /^(sheet,)?read,(tasks,)?mock/).test(s.parts.map((x) => x.how).join()))) bad.push(id + ' has a set without reading or with a wrong time');
    // Set 1 begins with the cheat sheet when the time left has its minutes free (owner, 2026-12-24). They come on top of the sets that fit.
    if (p.sets.some((s, i) => (s.parts[0].how === 'sheet') !== (!i && short))) bad.push(id + (short ? ' does not begin with the cheat sheet' : ' has no time for the cheat sheet'));
    if (kind === 'test' ? ways.some((x) => /mock/.test(x)) : ways.some((x) => !/mock/.test(x))) bad.push(id + ' has a wrong mock interview');
    if (/recruiter|final/.test(kind) && ways.some((x) => x !== 'read,mock')) bad.push(id + ' has a quiz or a task');
    if (kind === 'test' && ways.some((x) => !/quiz/.test(x))) bad.push(id + ' has a set without a quiz');
    if (kind === 'tech' && (ways.some((x) => /quiz/.test(x) && /tasks/.test(x)) || ways[0] !== 'read,mock' || time2('quiz') > time2('tasks'))) bad.push(id + ' has more quiz than tasks: ' + time2('quiz') + ' and ' + time2('tasks') + ', ' + ways.join(' '));
    if (kind === 'tech' && p.sets.some((s, i) => /quiz/.test(ways[i]) && s.refs.filter((r) => W.PLANS.storyGroups.split(' ').includes((W.StudyMap.groupOf(A.topicOf(r)) || {}).id)).length * 2 > s.refs.length)) bad.push(id + ' has a quiz in a set about the reader');
    if (!room && p.left.length) bad.push(id + ' leaves questions out');
    if (room && p.left.length && p.sets.length < p.enough * 1.5) bad.push(id + ' has only ' + p.sets.length + ' sets with the extra ones');
    if (!p.next || p.next.set !== 1 || p.next.what !== 'learn') bad.push(id + ' does not start with set 1');
    // The sets of a short plan are the first sets of a longer one.
    const k = job + ' ' + kind, s = p.sets.map((x) => x.refs.join());
    if (cut[k] && cut[k].some((x, i) => s[i] !== x)) bad.push(id + ' cuts other sets than a shorter plan');
    cut[k] = s;
    // The questions of other rounds come last. later marks the sets that are extra, after the ones that are enough.
    const l = A.list(o);
    if (l.some((x, i) => i && l[i - 1].later && !x.later)) bad.push(id + ' is not in order');
    if (!(p.enough >= 1 && p.enough <= p.sets.length) || p.sets.some((s) => s.later !== (s.num > p.enough)) || p.roundDone) bad.push(id + ' has a wrong flag');
  })));
  check('each of the ' + plans + ' plans has sets of at most 5, no question twice, and a time that adds up', !bad.length, some(bad));
  const deep = A.plan({ job: 'aws-support', kind: 'tech', time: '1d', depth: 'deep' }), quick = A.plan({ job: 'aws-support', kind: 'tech', time: '1d' });
  check('a deep dive takes twice as long to read, so fewer fit', deep.sets[0].minutes === 60 && deep.count < quick.count && deep.sets[0].refs.join() === quick.sets[0].refs.join());
  check('a plan that names nothing is no plan', A.plan({}) === null && A.plan(null) === null && A.plan({ mix: 'none', time: '1d' }) === null && A.plan({ job: 'none', kind: 'tech', time: '1d' }) === null);
}

// ---------------------------------------------------------------- the order of a plan, its sets, their titles, and how many are enough
{
  const order = [], late = [], five = [], far = [], twice = [], title = [], enough = [], short = [], many = {}, of = (job, kind) => ((W.ASKED.of || {})[job] || {})[kind] || 0;
  const area = (r) => (W.StudyMap.groupOf(A.topicOf(r)) || {}).id, about = (r) => /^(talk|hire)$/.test(area(r));
  jobs.forEach((job) => KINDS.forEach((kind) => {
    const o = { job, kind, time: 'all' }, id = job + ' ' + kind, p = A.plan(o), l = A.list(o), place = {}, n = {};
    l.forEach((x, i) => { place[x.ref] = i; });
    ((W.ASKED.jobs[job] || {})[kind] || []).forEach((x) => { const r = A.moved(x[0]); n[r] = (n[r] || 0) + x[1]; });
    // The technical sets of a final loop have the order of the technical round, and the others their own (tests/final-test.js). What a round
    // begins with (first in data/plans.js) stands in front whatever its number, and what only a posting names (named) has places of its own:
    // never in the first five, and never later than two for each set from set 2 on, not counting the technical sets.
    const named = ((W.PLANS.named[job] || {})[kind] || '').split(' ').filter(Boolean).map(A.moved), begins = ((W.PLANS.first[job] || {})[kind] || '').split(' ').concat(named).map(A.moved);
    named.forEach((r, i) => { if (!(place[r] - l.slice(0, place[r]).filter((x) => x.tech).length <= 5 * (2 + Math.floor(i / 2)) + 4)) late.push(id + ' ' + r); });
    [[l.filter((x) => !x.tech && !begins.includes(x.ref)), kind, l], [l.filter((x) => x.tech), 'tech', A.list({ job, kind: 'tech' })]].forEach(([l, kind, whole]) => {
      const n = {}, total = {}, first = {}, all = {};
      ((W.ASKED.jobs[job] || {})[kind] || []).forEach((x) => { const r = A.moved(x[0]); n[r] = (n[r] || 0) + x[1]; all[r] = (all[r] || 0) + x[1] + (x[2] || 0) / 50; });
      whole.forEach((x) => { const t = A.topicOf(x.ref); total[t] = (total[t] || 0) + (all[x.ref] || 0); });
      l.forEach((x, i) => {
        const t = A.topicOf(x.ref), before = first[t];
        // In a topic: most reported first. Between topics: a question never waits for a topic that has fewer reports in all
        // its questions. 50 reports on other rounds count as one. The technical sets of a final loop are cut already, and there a question
        // may come one set earlier when it is worth nearly as much (near in ask.js).
        if (before && (all[x.ref] || 0) > (all[before] || 0) && n[x.ref] > 1 && !(x.tech && opens(job).includes(before))) order.push(id + ' ' + before + ' before ' + x.ref);
        if (!before && !about(x.ref) && n[x.ref]) l.slice(0, i).forEach((y, k) => { if (!about(y.ref) && total[A.topicOf(y.ref)] * (x.tech && i - k <= 5 ? 1.25 : 1) < n[x.ref]) order.push(id + ' ' + y.ref + ' before ' + x.ref); });
        first[t] = x.ref;
      });
    });
    const asked = new Set();
    p.sets.forEach((s, i) => {
      const c = {}, says = ' ' + s.title.toLowerCase().replace(/,/g, '') + ' ', w = s.title.split(' ').length;
      s.refs.forEach((r) => { const t = A.topicOf(r); c[t] = (c[t] || 0) + 1; if (Math.abs(i - Math.floor(place[r] / 5)) > 3) far.push(id + ' ' + r); });
      // In the first 6 sets, the other questions of a topic wait when there is something else to ask: a question of the list that is in no
      // set yet, at most one set away, and of a topic that has room in this set.
      const most = (t) => (/^(stories|lp)$/.test(t) ? 3 : 2);
      s.refs.forEach((r) => { asked.add(r); });
      if (i < 6 && kind !== 'test' && Object.keys(c).some((t) => c[t] > most(t)) && l.slice(0, (i + 2) * 5).some((x) => !asked.has(x.ref) && (c[A.topicOf(x.ref)] || 0) < most(A.topicOf(x.ref)))) five.push(id + ' set ' + s.num);
      if (w < 2 || w > 6 || !/^([A-Z]|dbt\b)/.test(s.title) || /[\u2013\u2014+]/.test(s.title)) title.push(id + ' ' + s.num + ' ' + s.title);
      if (s.refs.filter((r) => says.includes(' ' + A.shortName(A.topicOf(r)).toLowerCase() + ' ') || says.includes(' ' + A.areaName(area(r)).toLowerCase() + ' ')).length * 2 <= s.refs.length) title.push(id + ' ' + s.num + ' names something else: ' + s.title);
      many[s.title] = (many[s.title] || 0) + 1;
    });
    // Enough: as many sets as the time left has room for. With 50 reports on a round to go by, never more than those that hold a question
    // of such a report. An online test has too few reports, or reports on the test itself.
    ['1h', '4h', '1d', '2d', 'all'].forEach((time) => {
      const q = A.plan({ job, kind, time }), rest = [].concat(...q.sets.slice(q.enough).map((s) => s.refs)), most = { '1h': 1, '4h': 4, '1d': 6, '2d': 9 }[time];
      if (time !== 'all' && (q.enough > most || (kind === 'tech' && q.enough < most - 2 && q.enough < l.need))) enough.push(id + ' ' + time + ' ' + q.enough + ' of ' + q.sets.length);
      if (kind !== 'test' && of(job, kind) >= 50 && (time === 'all' ? rest : [].concat(...q.sets.slice(l.need).map((s) => s.refs))).some((r) => n[r])) enough.push(id + ' ' + time + ' leaves out ' + rest.filter((r) => n[r])[0]);
      if (time === '1h' && (q.enough !== 1 || q.sets.length !== 2)) short.push(id);
    });
  }));
  check('the most reported questions come first: in a topic, and between topics', !order.length, some(order));
  check('the duties that a posting names stand where data/plans.js puts them', !late.length, some(late));
  {
    // The jobs of an employer, for the job field of the start page.
    const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), JSON.stringify(got));
    const by = W.ASKED.by, first = (t) => (A.employer(t)[0] || {}).job, wrong = Object.keys(by).filter((n) => !/[A-Za-z]/.test(n) || !A.employer(n).some((x) => x.name === n) || Object.keys(by[n]).some((j) => !W.PATHS.jobs.some((y) => y.id === j) || !(by[n][j] > 0)));
    same('Amazon, by its first letters, by its name and by more than that: the job with most reports first', [first('ama'), first('amazon'), first('Amazon Web Services'), A.employer('amazon').length], ['aws-support', 'aws-support', 'aws-support', 4]);
    same('the name of an employer with a job title finds this job', [first('amazon data engineer'), first('capital one analyst'), first('google product')], ['data-eng', 'data-analyst', 'support']);
    same('... with its words next to each other, before a title that only has them somewhere', [first('amazon chief engineer'), first('amazon data center technician'), first('amazon critical facilities')], ['dc-ops', 'dc-tech', 'dc-ops']);
    same('two letters only as a whole name, a word of a job title never as the start of a name, and nothing for other words', [A.employer('am'), first('ey'), A.employer('support'), A.employer('data'), A.employer('qwxzy'), A.employer('')], [[], 'ai-eng', [], [], [], []]);
    check('every employer has a name, and jobs that exist', Object.keys(by).length > 200 && !wrong.length, some(wrong));
  }
  check('one topic does not fill a set: at most 2 of its questions, or 3 stories', !five.length, some(five));
  check('no question moves more than 3 sets from its place in the list', !far.length, some(far));
  check('a title has 2 to 6 words, and names what most questions of its set are about', !title.length, some(title));
  check('titles tell sets apart: ' + Object.keys(many).length + ' different ones', Object.keys(many).length > 1500);
  check('a plan says how many of its sets are enough', !enough.length, some(enough));
  check('a plan of 1 hour is one set, and one more for a reader who knows it', !short.length, some(short));
  const day = A.plan({ job: 'aws-support', kind: 'tech', time: '1d' }), two = A.plan({ job: 'aws-support', kind: 'tech', time: '2d' });
  check('1 day: 5 sets in 3 hours, 2 days: 8 sets in 5 hours. The rest of the time is for repeats, stories, the employer and breaks', day.minutes === 197 && day.enough === 5 && two.minutes === 313 && two.enough === 8, [day.minutes, day.enough, two.minutes, two.enough].join());
  // Every minute of the site comes from here. An answer about yourself takes longer.
  const me = refs.filter(about)[0], mins = [A.minutes('read', 5), A.minutes('read', 5, 'deep'), A.minutes('say', 5), A.minutes('quiz', 5), A.minutes('task', 1), A.minutes('say', [me])].join();
  check('minutes for five questions: read, a deep dive, say, quiz. Then one task, and one answer about yourself', mins === '17.5,35,10,7.5,12,2.8', mins);
  // Which hash map puzzle, which class to build, a stack puzzle, and something that no list knows.
  const long = ['sef-s01', 'sef-s06', 'sup-s12', 'gone'].map((id) => A.minutes('task', [id])).concat(A.minutes('task', ['sef-s01', 'sef-s06'])).join();
  check('a puzzle takes longer than another task (owner, 2026-12-24)', long === '25,12,25,12,37', long);
  // The first set of a technical round, for a person with one day: the question that the most reports name is in it, and it has 3 topics or more.
  const start = ['aws-support', 'ai-eng', 'swe', 'support', 'data-analyst', 'data-eng', 'solutions', 'devops'].filter((job) => {
    const s = A.plan({ job, kind: 'tech', time: '1d' }).sets[0].refs, rows = W.ASKED.jobs[job].tech.filter((x) => !about(x[0])).sort((a, b) => b[1] - a[1]);
    return s.indexOf(A.moved(rows[0][0])) < 0 || new Set(s.map(A.topicOf)).size < 3;
  });
  check('a technical round starts with what is asked most, from 3 topics or more', !start.length, start.join());
}

// ---------------------------------------------------------------- employer cards and mixes
{
  const ids = (W.CARDS || []).map((c) => c.id), bad = [];
  let more = 0;
  ids.filter((x, i) => i % Math.ceil(ids.length / 6) === 0).forEach((id) => {
    const w = open('?card=' + id + '&kind=tech&time=1d'), p = w.Ask.plan(w.StudyPlan.here());
    if (!w.on || !p || !p.sets.length || p.o.card !== id || p.sets.some((s) => s.refs.length > 5)) { bad.push(id); return; }
    // The questions of its topics stand earlier than in the plan of the job without the card.
    const from = w.StudyPlan.ranked(p.o.job, 'tech', w.StudyPlan.cardText(id)).from, at = (x) => { const l = w.Ask.list(x).filter((y) => !y.later).slice(0, 60), mine = l.filter((y) => from[w.Ask.topicOf(y.ref)] === 'card'); return mine.length; };
    const with1 = at(p.o), without = at({ job: p.o.job, kind: 'tech' }), named = Object.keys(from).some((t) => from[t] === 'card');
    if (named && with1 < without) bad.push(id + ' ' + with1 + ' of 60, without the card ' + without);
    if (named && with1 > without) more++;
  });
  check('the plan for an employer card has more questions on its topics', ids.length > 50 && !bad.length && more > 2, more + '; ' + some(bad));
  const box = {}, w = open('?mix=both&time=2d', box);
  w.Prep.update((s) => { s.mixes = { both: { job: 'support', kind: 'tech', also: [], add: ['excel', 'sql'], drop: ['dns'] } }; });
  const p = w.Ask.plan({ mix: 'both', time: '2d' }), all = [].concat(...p.sets.map((s) => s.refs)), early = all.slice(0, 60).map(w.Ask.topicOf);
  check('a mix takes in the topics added by hand and leaves out the dropped ones', early.indexOf('excel') >= 0 && early.indexOf('sql') >= 0 && all.map(w.Ask.topicOf).indexOf('dns') < 0 && new Set(all).size === all.length, early.join());
  w.Prep.update((s) => { s.mixes.both.drop = []; });
  w.Prep.update((s) => { s.mixes.two = { job: 'aws-support', kind: 'recruiter', also: [{ job: 'support', kind: 'final' }], add: [], drop: [] }; });
  const two = w.Ask.list({ mix: 'two' }), ends = two.map((x) => !!x.later), sum = w.Ask.plan({ mix: 'two', time: 'all' });
  check('two interviews take turns, and the questions of other rounds come after both', ends.indexOf(true) > 20 && ends.lastIndexOf(false) < ends.indexOf(true) && sum.sets[0].later === false && sum.sets[sum.sets.length - 1].later === true, ends.indexOf(true) + ' of ' + ends.length);
  check('a changed mix gives a changed plan', w.Ask.list({ mix: 'both', time: '2d' }).some((x) => w.Ask.topicOf(x.ref) === 'dns'));
}

// ---------------------------------------------------------------- ratings, ticks and the next step
{
  const box = {}, o = { job: 'aws-support', kind: 'tech', time: '1d' }, w = open('?job=aws-support&kind=tech&time=1d', box), a = w.Ask, sets = (p) => JSON.stringify(p.sets.map((s) => s.refs)), first = a.plan(o), five = first.sets[0].refs;
  check('a new question is new', w.on && five.every((r) => a.state(r) === 'new') && first.doneCount === 0 && !first.sets[0].learned);
  const guide = refs.filter((r) => /#/.test(r) && !/#p-/.test(r))[0], part = refs.filter((r) => !/#/.test(r))[0];
  a.rate(guide, 'got', { secs: 31 }); a.rate(part, 'again');
  const log = w.Prep.load().log;
  check('ratings are saved as spoken answers, with the keys of before', log.length === 2 && log.every((e) => e.kind === 'say') && log[0].id === guide.replace('#', '#t-') && log[0].rate === 'got' && log[0].secs === 31 && log[1].id === 'sec:' + part && log[1].rate === 'missed', JSON.stringify(log));
  check('the voice quiz and the old plan read them', w.Learn.said(log, null)['sec:' + part].length === 1);
  const now = Date.now(), MIN = 60000;
  check('Not yet comes back after 10 minutes', a.state(part) === 'again' && !a.due(now + 5 * MIN).length && a.due(now + 11 * MIN).join() === part);
  a.rate(part, 'got');
  check('until it is rated Got it', a.state(part) === 'got' && !a.due(now + 50 * MIN).length);
  five.forEach((r) => a.rate(r, 'got'));
  let p = a.plan(o);
  check('five questions rated Got it are learned', p.sets[0].learned && !p.sets[0].mocked && !p.sets[0].done && p.doneCount >= 5 && p.next.set === 1 && p.next.what === 'mock', JSON.stringify(p.next));
  a.mark(o, 1, 'mocked'); a.mark(o, 2, 'learned');
  p = a.plan(o);
  check('ticks move the plan to the next step', p.sets[0].done && a.setDone(o, 1) && !a.setDone(o, 2) && p.setsDone === 1 && p.next.set === 2 && p.next.what === 'mock');
  check('the sets stay the same after ratings and ticks', sets(p) === sets(first));
  const w2 = open('?job=aws-support&kind=tech&time=1d', box), p2 = w2.Ask.plan(w2.StudyPlan.here());
  check('and on the next visit', sets(p2) === sets(first) && p2.setsDone === 1 && p2.doneCount === p.doneCount && w2.Ask.state(part) === 'got');
  check('the other times left keep the ticks', w2.Ask.plan({ job: 'aws-support', kind: 'tech', time: '1h' }).sets[0].done);
  check('Ask.ready starts the clock of the plan', p2.at > Date.now() + 10 * 60 * MIN && new Date(p2.at).getHours() === 10);
  const task = w2.Ask.cases({ kind: 'fault' })[0];
  w2.Ask.rate(task, 'got', { secs: 60 });
  const e = w2.Prep.load().log.slice(-1)[0], w3 = open('', box);
  check('a finished task is saved as the exercises are', e.kind === 'scen' && e.id === task && e.got === 1 && e.max === 1 && w3.Ask.state(task) === 'got' && w3.Ask.cases({ kind: 'fault' }).indexOf(task) === w3.Ask.cases({ kind: 'fault' }).length - 1);
  w3.Ask.rate(task, 'again');
  check('a task to repeat is not among the questions to repeat', w3.Ask.state(task) === 'again' && w3.Ask.due(Date.now() + 60 * MIN).indexOf(task) < 0);
}

// ---------------------------------------------------------------- the end of a round, and ticks that are taken away
{
  const o = { job: 'aws-support', kind: 'recruiter', time: '1d' }, w = open('?job=aws-support&kind=recruiter&time=1d'), a = w.Ask, p = () => a.plan(o), all = p().sets, own = all.filter((s) => !s.later), more = all.filter((s) => s.later);
  check('a round with few questions ends before a long plan does', own.length > 1 && more.length > 1 && !p().roundDone, own.length + ' and ' + more.length);
  own.forEach((s) => a.mark(o, s.num, 'mocked'));
  check('with its last set, the round is done', p().roundDone && p().next.set === more[0].num && p().next.what === 'learn');
  a.mark(o, more[0].num, 'learned');
  const begun = !p().roundDone && p().next.set === more[0].num && p().next.what === 'mock';
  a.mark(o, more[0].num, 'mocked');
  check('until one of the later sets is begun', begun && !p().roundDone && p().next.set === more[1].num);
  all.forEach((s) => a.mark(o, s.num, 'mocked'));
  check('with every set done, there is no next step', p().roundDone && p().next === null);
  a.unmark(o, 2, 'mocked'); a.unmark(o, 1); a.unmark(o, 99);
  const [one, two, three] = p().sets;
  check('ticks can be taken away: for the mock interview, or for both steps', !one.learned && !one.mocked && two.learned && !two.mocked && three.done && p().next.set === 1 && !p().roundDone);
}

// ---------------------------------------------------------------- when a missed task comes back
{
  const MIN = 60000, now = Date.now(), o = { job: 'aws-support', kind: 'tech', time: '1d' }, a = refs.length && W.Ask.cases({ topic: 'dns' })[0], b = W.Ask.cases({ topic: 'excel' })[0] || W.Ask.cases({}).filter((r) => !W.Ask.within(o).has(r))[0];
  // hours: until the interview, 0 without one. tries: [task, rate, minutes ago].
  const at = (hours, tries) => open('', { 'prepSite.v1': JSON.stringify({ v: 1, planAt: hours ? { 'job:aws-support:tech': { t: now + hours * 60 * MIN, time: '1d' } } : {}, log: tries.map(([id, rate, ago], i) => ({ v: 1, uid: 't' + i, kind: 'scen', id, topic: W.Ask.topicOf(id), got: rate === 'got' ? 1 : 0, max: 1, rate, at: new Date(now - ago * MIN).toISOString() })) }) }).Ask;
  const due = (hours, tries, plan) => at(hours, tries).dueTasks(now, plan).join(), says = (hours, tries) => at(hours, tries).comes(a, now);
  check('an hour later when the interview is near, not before', due(20, [[a, 'missed', 59]]) === '' && due(20, [[a, 'missed', 61]]) === a);
  check('without an interview on the next day', due(0, [[a, 'missed', 23 * 60]]) === '' && due(0, [[a, 'missed', 25 * 60]]) === a);
  check('not after Got it, and not when there is no time left for it', due(20, [[a, 'missed', 300], [a, 'got', 200]]) === '' && due(0.5, [[a, 'missed', 5]]) === '');
  check('a plan has only its own, the one that waits longest first', !!b && due(20, [[a, 'missed', 100], [b, 'missed', 200]]) === b + ',' + a && due(20, [[a, 'missed', 100], [b, 'missed', 200]], o) === a, b);
  check('in words: in 1 hour, tomorrow, or nothing', says(20, [[a, 'missed', 0]]) === 'in 1 hour' && says(0, [[a, 'missed', 0]]) === 'tomorrow' && says(0.5, [[a, 'missed', 0]]) === '' && says(20, [[a, 'got', 0]]) === '', [says(20, [[a, 'missed', 0]]), says(0, [[a, 'missed', 0]]), says(0.5, [[a, 'missed', 0]])].join());
}

// ---------------------------------------------------------------- when a question comes back
{
  const MIN = 60000, HOUR = 60, DAY = 24 * HOUR, T0 = new Date(2026, 11, 20, 9, 0).getTime(), ref = refs.filter((r) => /^network#(?!p-)/.test(r))[0];
  // list: the ratings [rate, minutes after T0, repeat]. hours: from T0 to the interview, 0 without one. Gives the first of these minutes
  // at which the question is due, or -1.
  // The rating can have a fourth part: the key points that were ticked, of 5, and a fifth: who found them. id: another question than ref.
  const box = (list, hours, id) => ({ 'prepSite.v1': JSON.stringify({ v: 1, planAt: hours ? { 'job:support:tech': { t: T0 + hours * HOUR * MIN, time: '2d' }, 'job:devops:tech': { t: T0 + 40 * DAY * MIN, set: true } } : {},
    log: list.map((x, i) => ({ v: 1, uid: 'u' + i, kind: 'say', id: A.keyOf(id || ref), rate: x[0], at: new Date(T0 + x[1] * MIN).toISOString(), repeat: x[2], pts: x[3], of: x[3] && 5 })) }) });
  const back = (list, hours, minutes, id) => { const a = open('', box(list, hours, id)).Ask, on = minutes.filter((m) => a.due(T0 + m * MIN).indexOf(id || ref) >= 0); return on.length ? on[0] : -1; };
  const all = [5, 9, 10, 11, 20, 60, 69, 70, 71, 120, 239, 240, 250, 309, 310, 311, 400, 600];
  check('before an interview: 10 minutes after Not yet', back([['missed', 0]], 30, all) === 10);
  check('then 1 hour after a Got it', back([['missed', 0], ['got', 10]], 30, all) === 70);
  check('then 4 hours after the next one', back([['missed', 0], ['got', 10], ['got', 70]], 30, all) === 310);
  check('until it went well 3 times in a row', back([['missed', 0], ['got', 10], ['got', 70], ['got', 310]], 30, all.filter((m) => m > 310)) === -1);
  check('and again the next day', back([['missed', 0], ['got', 10], ['got', 70], ['got', 310]], 30, [14 * HOUR, 20 * HOUR, 27 * HOUR]) === 20 * HOUR);
  check('Got it twice within minutes is not the end: it comes back the next day', back([['got', 0], ['got', 6]], 30, [250, 600, 20 * HOUR]) === 20 * HOUR);
  check('the last Got it of the day before is enough for the last 3 hours', back([['missed', 0], ['got', 20 * HOUR]], 30, [27 * HOUR]) === 27 * HOUR);
  check('Got it at the first try comes back once, after 4 hours', back([['got', 0]], 30, all) === 240 && back([['got', 0], ['got', 240]], 30, [250, 480, 490, 1000]) === -1);
  const days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((d) => d * DAY);
  check('without an interview: 1, 3 and 7 days after Got it', back([['got', 0]], 0, all.concat(days)) === DAY && back([['got', 0], ['got', DAY]], 0, days.slice(1)) === 4 * DAY && back([['got', 0], ['got', DAY], ['got', 4 * DAY]], 0, days.slice(4)) === 11 * DAY);
  check('and 10 minutes after Not yet', back([['missed', 0]], 0, all) === 10);
  check('an interview in 40 days changes nothing', back([['got', 0]], 100, all.concat(days)) === DAY);
  // The last round: 3 weeks before the interview, a question that went well on days 0, 1, 4 and 11 has no turn left by the day schedule.
  const at = (l) => l.map((d) => d * DAY), well = [0, 1, 4, 11].map((d) => ['got', d * DAY]), late = at([12, 14, 16, 18, 19, 19.4, 19.6, 20, 20.9]), far = refs.filter((r) => !/#p-/.test(r) && !A.within({ job: 'support', kind: 'tech', time: '2d' }).has(r))[0];
  check('a question that went well each time comes once more in the last 36 hours', back(well, 21 * 24, late) === 19.6 * DAY && back(well, 0, late) === -1);
  check('and then no more', back(well.concat([['got', 20 * DAY]]), 21 * 24, at([20.1, 20.5, 20.9, 20.99])) === -1);
  check('not in the night after an answer', back([['got', 0], ['got', DAY], ['got', 5.4 * DAY]], 7 * 24, at([5.45, 5.6, 5.7, 5.8])) === 5.8 * DAY);
  check('a question of another plan keeps its days', !!far && back(well, 21 * 24, late, far) === -1 && back(well.slice(0, 3), 11.5 * 24, at([10.1, 10.6, 10.9, 11.1]), far) === 10.9 * DAY && back(well.slice(0, 3), 11.5 * 24, at([10.1, 10.6, 10.9, 11.1])) === 10.1 * DAY, far);
  const say = (list, hours, d) => { const a = open('', box(list, hours)).Ask; return a.comes(ref, T0 + d * DAY * MIN); };
  check('the page names the day, and no turn after the interview', say(well, 21 * 24, 11.1) === 'in 9 days' && say(well.concat([['got', 20 * DAY]]), 21 * 24, 20.1) === '' && say([['got', 0]], 0, 0.1) === 'tomorrow', [say(well, 21 * 24, 11.1), say(well.concat([['got', 20 * DAY]]), 21 * 24, 20.1), say([['got', 0]], 0, 0.1)].join());
  {
    // The link of the start page and of My plan. Its time is the time of the page, so the answers are some days old.
    const D = 86400000, now = Date.now(), o = { job: 'support', kind: 'tech', time: '2d' }, twelve = A.plan(o).sets.slice(0, 3).reduce((l, s) => l.concat(s.refs), []).slice(0, 12);
    const link = (hours, rate) => { const b = { 'prepSite.v1': JSON.stringify({ v: 1, planAt: { 'job:support:tech': { t: now + hours * 3600000, time: '2d' } }, log: twelve.map((r, i) => [13, 12, 9, 2].map((d) => ({ v: 1, uid: 'u' + i + '-' + d, kind: 'say', id: A.keyOf(r), rate, at: new Date(now - d * D).toISOString() }))).flat() }) }, a = open('', b).Ask; return a.repeat(a.due(0, o).length, o).replace(/<[^>]+>/g, ''); };
    check('the link says what the last round is, and what is open', link(20, 'got') === 'Once more before the interview: 5 of 12 questions' && link(200, 'got') === '' && link(20, 'missed') === 'Repeat 5 of your 12 open questions', [link(20, 'got'), link(200, 'got'), link(20, 'missed')].join(' | '));
  }
  // Got it, but few of the key points were ticked.
  check('Got it with 1 of 5 key points comes back like a Not yet, and stays Got it', back([['got', 0, undefined, [2]]], 0, all) === 10 && open('', box([['got', 0, undefined, [2]]], 0)).Ask.state(ref) === 'got');
  check('with 3 of 5 it does not, and not with nothing ticked', [[0, 1, 3], [], undefined].every((l) => back([['got', 0, undefined, l]], 0, all.concat(days)) === DAY));
  // The same sitting: 4 questions later the missed one comes back and goes well.
  const w = open('', box([['missed', 0]], 0)), a = w.Ask, b2 = box([['missed', 0]], 0);
  a.rate(ref, 'got', { repeat: true });
  const e = w.Prep.load().log.slice(-1)[0], w2 = open('', b2);
  w2.Ask.rate(ref, 'got', { repeat: true });
  check('a repeat in the same sitting is saved, and the question stays Not yet', e.kind === 'say' && e.rate === 'got' && e.repeat === true && a.state(ref) === 'again' && a.last(ref).at === T0);
  check('also after a reload', open('', b2).Ask.state(ref) === 'again' && open('', b2).Ask.due(Date.now() + 11 * MIN).indexOf(ref) >= 0);
  check('the short schedule counts it: the question is back in 1 hour, not in 10 minutes', back([['missed', 0], ['got', 5, true]], 30, [15, 64, 65, 66]) === 65);
  const task = A.cases({ kind: 'fault' })[0];
  a.rate(task, 'again'); a.rate(task, 'got', { repeat: true });
  check('the same for a task', a.state(task) === 'again' && w.Prep.load().scen.items[task].got === 0);
}

// ---------------------------------------------------------------- progress saved by the old pages
{
  const at = '2026-12-23T12:00:00.000Z', g = refs.filter((r) => /^network#(?!p-)/.test(r)), s = refs.filter((r) => !/#/.test(r));
  const state = { v: 1, studyMode: 'deep', planPick: { job: 'support', kind: 'tech', time: '2d' }, planDone: { 'job:support:tech': { 't1:dns': '2026-12-22', 'b3': true } }, planState: { 'job:support:tech': { at: 1, st: {} } }, qstats: { 'net-01': { right: 2 } },
    said: { [g[0].replace('#', '#t-')]: [{ r: 'got', at }], 'old#t-gone': [{ r: 'got', at }] }, scen: { items: { 'sup-j01': { got: 1, max: 2, at: '2026-12-22 10:00' } } },
    log: [{ kind: 'say', id: g[1].replace('#', '#t-'), rate: 'partly', at }, { kind: 'say', id: 'sec:' + s[0], rate: 'got', at }, { kind: 'say', id: 'sec:gone', rate: 'missed', at }, { kind: 'quiz', id: 'net-01', ok: true, at }, null, { kind: 'term', id: 'dns', rate: 'got', at }] };
  state.log.forEach((e, i) => { if (e) e.uid = 'abcdef' + i; });
  const w = open('?job=support&kind=tech&time=2d', { 'prepSite.v1': JSON.stringify(state) }), a = w.Ask, p = a.plan(w.StudyPlan.here());
  check('progress of the old pages does not break the plan', w.on && p.enough > 3 && p.sets.length > p.enough && p.depth === 'deep');
  check('answers said on the old pages count', a.state(g[1]) === 'again' && a.state(s[0]) === 'got', a.state(g[1]) + ' ' + a.state(s[0]));
  check('an answer to a question that is gone does not come back', a.due(Date.now()).every((r) => refs.indexOf(r) >= 0));
  check('no saved progress works too', (function () { const x = open('?job=support&kind=tech&time=2d'); return x.on && x.Ask.plan(x.StudyPlan.here()).setsDone === 0; })());
}

// ---------------------------------------------------------------- loading
{
  const bad = [], known = new Set(['sections.js', 'interview.js'].concat(...Object.keys(W.DATA_FILES).map((k) => W.DATA_FILES[k]), Object.values(W.CHART_FILES || {})));
  topics.forEach((id) => { const t = A.topic(id); A.files(t.core.concat(t.extra, t.cases)).forEach((f) => { if (!known.has(f) || !fs.existsSync(path.join(SITE, f))) bad.push(id + ' ' + f); }); });
  check('Ask.load asks only for files that exist', !bad.length, some(bad));
  const w = open(''), before = w.ran.length, wrong = [], order = topics.filter((id, i) => i % 5 === 0).reverse();
  let calls = 0;
  order.forEach((id) => {
    const t = w.Ask.topic(id), all = t.core.concat(t.extra);
    w.Ask.load(all.concat(t.cases), () => {
      calls++;
      all.forEach((r) => { const x = w.Ask.q(r, null), y = A.q(r, null); if (!x.loaded || ['ask', 'short', 'deep', 'sources'].some((k) => x[k] !== y[k]) || x.points.join() !== y.points.join() || x.next.length !== y.next.length) wrong.push(r); });
      t.cases.forEach((r) => { if (JSON.stringify(w.Ask.case(r)) !== JSON.stringify(A.case(r))) wrong.push(r); });
    });
  });
  check('a page that loads its files one topic after the other shows the same answers', calls === order.length && !wrong.length, some(wrong));
  check('no file runs twice', new Set(w.ran).size === w.ran.length, w.ran.filter((f, i) => w.ran.indexOf(f) !== i).join());
  // Where a question was asked (data/asked-src.js) comes with the answers, and only then.
  const src = 'data/asked-src.js', s1 = open(''), ref = Object.keys(W.ASKED_SRC.q).filter((r) => A.moved(r) === r && W.ASKED_SRC.q[r].length === 3)[0], q1 = s1.Ask.q(ref, null), none = q1.src.length;
  s1.Ask.load([].concat(...topics.map((id) => A.topic(id).cases)).slice(0, 3), () => {}); s1.Ask.load([ref], () => {}, { src: false });
  const off = s1.ran.indexOf(src);
  s1.Ask.load([ref], () => {});
  check('where a question was asked is loaded with its answer, not before, not for tasks, and not when the page does not show it', none === 0 && off < 0 && s1.ran.indexOf(src) > 0 && q1.src.length === 3 && q1.src.every((x) => x.length === 2 && x[0] && /^https?:/.test(x[1])) && JSON.stringify(q1.src) === JSON.stringify(A.q(ref, null).src), none + ' ' + off + ' ' + JSON.stringify(q1.src));
  const one = open(''), t = one.Ask.topic('dns'), n = one.ran.length;
  one.Ask.load(t.core, () => {});
  const text = one.ran.slice(n).filter((f) => /data\/(interview|guide)/.test(f)), size = text.reduce((s, f) => s + fs.statSync(path.join(SITE, f)).size, 0);
  check('one topic loads only a part of the texts', text.length < 20 && size < 1500 * 1024, text.length + ' files, ' + Math.round(size / 1024) + ' KB');
}

// ---------------------------------------------------------------- addresses
{
  const o = { job: 'support', kind: 'tech', time: '1d' }, q = (h) => new URLSearchParams(h.split('?')[1]);
  const learn = q(A.href.learn({ set: 3, plan: o, q: 'network#dns' })), mock = q(A.href.mock({ topic: ['dns', 'tls'], n: 10 }));
  check('addresses name what they open', learn.get('set') === '3' && learn.get('job') === 'support' && learn.get('time') === '1d' && learn.get('q') === A.moved('network#dns') && learn.get('role') === 'support' && mock.get('topic').split(',').length === 2 && mock.get('n') === '10' &&
    q(A.href.mock({ refs: ['network#dns', 'dai-sql'] })).get('refs') === ['network#dns', 'dai-sql'].join(',') && /^mock\.html\?again=1/.test(A.href.mock({ again: true })) && /^plan\.html\?/.test(A.href.plan(o)) && q(A.href.topic('dns')).get('topic') === A.topic('dns').id);
  check('and how to answer', /^learn\.html\?/.test(A.href.how('dns')) && q(A.href.how('dns')).get('topic') === 'dns' && q(A.href.how('dns')).get('more') === 'how', A.href.how('dns'));
  const c = A.topic('dns').cases[0];
  check('and tasks', q(A.href.case({ id: c })).get('id') === c && q(A.href.case({ set: 2, plan: o })).get('kind') === 'tech' && q(A.href.case({ kind: 'fault', n: 5 })).get('n') === '5');
  const once = (h, k) => h.split(k + '=').length === 2, keeps = (h, job) => q(h).get('job') === job && q(h).get('time') === '1d' && once(h, 'job') && once(h, 'kind');
  check('a mock interview keeps its plan in the address, once', [A.href.mock({ refs: ['network#dns', 'dai-sql'], plan: o }), A.href.mock({ plan: o, n: 10 }), A.href.mock({ set: 2, plan: o })].every((h) => keeps(h, 'support')) && keeps(open('?job=aws-support&kind=tech&time=1d').Ask.href.mock({ refs: ['network#dns'] }), 'aws-support') && q(A.href.mock({ refs: ['network#dns', 'dai-sql'], plan: o })).get('refs') === 'network#dns,dai-sql' && q(A.href.mock({ plan: o, n: 10 })).get('n') === '10' && !q(A.href.mock({ topic: 'dns' })).get('job'), A.href.mock({ refs: ['network#dns'], plan: o }));
  check('an address of the new pages stays as it is', A.old('learn.html?topic=dns') === 'learn.html?topic=dns' && A.old('https://example.com/a') === 'https://example.com/a');
}

// ---------------------------------------------------------------- charts, with made-up ones
{
  const svg = '<svg id="c1" role="graphics-document document" viewBox="0 0 10 10"><text>A</text></svg>', INDEX = 'data/charts/index.js', FILE = 'data/charts/made.js';
  const made = { [INDEX]: 'window.CHART_FILES = { "network#dns": "' + FILE + '", "network#an-old-one": "' + FILE + '" };', [FILE]: 'window.CHARTS = ' + JSON.stringify({ 'network#dns': { title: 'Names & addresses', alt: 'A name becomes an "address"', svg }, 'network#an-old-one': { title: 'Old', alt: '', svg } }) + ';' };
  const w = open('', {}, made), a = w.Ask, note = () => w.ran.filter((f) => /charts/.test(f)).join();
  check('a page loads the index of the charts, and no chart', w.on && note() === INDEX && a.q('network#dns', null).chart === '', note());
  a.load(['network#ip'], () => {});
  check('Ask.load leaves out the charts of other questions', note() === INDEX, note());
  let shown = ''; a.load(['network#dns', 'network#ip'], () => { shown = a.q('network#dns', null).chart; });
  check('and loads the file of a question that has one', note() === INDEX + ',' + FILE, note());
  check('the chart is a figure with its title and its words', shown === '<figure class="chart"><figcaption>Names &amp; addresses</figcaption><svg role="img" aria-label="A name becomes an &quot;address&quot;" id="c1" viewBox="0 0 10 10"><text>A</text></svg></figure>' && !broken(shown), shown);
  check('a question without a chart has none, and the answer stays as it was', a.q('network#ip', null).chart === '' && a.q('network#dns', null).deep === A.q('network#dns', null).deep);
  w.MOVED = { parts: Object.assign({}, (w.MOVED || {}).parts, { 'network#was-dns': 'network#dns', 'network#an-old-one': 'network#ip' }), topics: (w.MOVED || {}).topics || {} };
  check('a merged question leads to the chart of the one that is left', a.q('network#was-dns', null).chart === shown && a.q('network#ip', null).chart === '<figure class="chart"><figcaption>Old</figcaption>' + svg + '</figure>', a.q('network#ip', null).chart);
  const none = open('', {}, { [INDEX]: null });
  check('without the index a page works as before', none.on && !none.CHART_FILES && none.Ask.q('network#dns', null).chart === '');
  // A chart file that is named, but missing: no note on the page, and the answer is there.
  const gone = open('', {}, { [INDEX]: 'window.CHART_FILES = { "network#dns": "' + FILE + '" };', [FILE]: null });
  let on = false; gone.Ask.load(['network#dns'], () => { on = gone.Ask.q('network#dns', null).loaded && gone.Ask.q('network#dns', null).chart === ''; });
  check('and without a file that the index names', on && !gone.notes);
  // The real charts, when they are there.
  if (fs.existsSync(path.join(SITE, INDEX))) {
    const bad = [], C = W.CHART_FILES || {};
    Object.keys(C).forEach((k) => { if (!A.topicOf(k) || A.case(k)) bad.push(k + ' is no question'); else if (!fs.existsSync(path.join(SITE, C[k]))) bad.push(C[k] + ' is missing'); else { const h = A.q(k, null).chart; if (!/^<figure class="chart"><figcaption>[^<]+<\/figcaption><svg\b[\s\S]*<\/svg><\/figure>$/.test(h) || broken(h)) bad.push(k); } });
    check('every chart belongs to a question, and is whole', Object.keys(C).length > 0 && !bad.length, some(bad));
  }
}

// ---------------------------------------------------------------- names from an address that nobody knows
{
  const bad = [], w = full(''), a = w.Ask, tryIt = (what, f, ok) => { let r; try { r = f(); } catch (e) { bad.push(what + ' throws ' + e.message); return; } if (!ok(r)) bad.push(what + ' gives ' + (JSON.stringify(r) || String(r)).slice(0, 80)); };
  const none = (r) => r === null, empty = (r) => r.length === 0, text = (r) => typeof r === 'string', any = () => true;
  ['constructor', 'toString', '__proto__', 'hasOwnProperty', 'nothing', '', 'constructor#name', 'network#constructor', 'network#p-constructor'].forEach((x) => {
    tryIt('topic ' + x, () => a.topic(x), none); tryIt('q ' + x, () => a.q(x), none); tryIt('case ' + x, () => a.case(x), none); tryIt('last ' + x, () => a.last(x), none);
    tryIt('topicOf ' + x, () => a.topicOf(x), empty); tryIt('state ' + x, () => a.state(x), (r) => r === 'new'); tryIt('moved ' + x, () => a.moved(x), (r) => r === x);
    tryIt('cases of the topic ' + x, () => a.cases({ topic: x || 'nothing' }), empty); tryIt('case with the id ' + x, () => a.cases({ id: x || 'nothing' }), empty); tryIt('cases of the kind ' + x, () => a.cases({ kind: x || 'nothing', n: 5 }), empty);
    tryIt('more ' + x, () => a.more(x), (r) => !r.short.length && !r.cmds.length); tryIt('load ' + x, () => a.load([x], () => {}), any); tryIt('how ' + x, () => a.how(x), (r) => r === null); tryIt('loadMore ' + x, () => a.loadMore(x, () => {}), any);
    tryIt('list of the job ' + x, () => a.list({ job: x, kind: 'tech' }), empty); tryIt('plan of the job ' + x, () => a.plan({ job: x, kind: 'tech', time: '1d' }), none);
    tryIt('plan of the card ' + x, () => a.plan({ card: x, kind: 'tech', time: '1d' }), none); tryIt('plan of the mix ' + x, () => a.plan({ mix: x, time: '1d' }), none);
    tryIt('round and time ' + x, () => a.plan({ job: 'support', kind: x, time: x, depth: x }), (p) => p.sets.length > 5 && p.kind === 'tech' && p.minutes > 60 && p.minutes <= 360);
    tryIt('set ' + x, () => a.setDone({ job: 'support', kind: 'tech', time: '1d' }, x), (r) => r === false); tryIt('tick of set ' + x, () => a.mark({ job: 'support', kind: 'tech', time: '1d' }, x, 'learned'), any);
    tryIt('address ' + x, () => a.href.learn({ topic: x, q: x }) + a.href.mock({ topic: x }) + a.href.case({ id: x }) + a.href.plan({ job: x, kind: x, time: x }), text);
  });
  check('a name that nobody knows gives nothing, and no error', !bad.length, some(bad));
}

// ---------------------------------------------------------------- questions that were merged
{
  const w = full(''), a = w.Ask, from = 'network#dns', to = refs.filter((r) => a.topicOf(r) === 'tls')[0];
  const t = a.topicOf(to), key = a.keyOf(from);
  w.MOVED = { parts: Object.assign({}, (w.MOVED || {}).parts, { [from]: to }), topics: Object.assign({}, (w.MOVED || {}).topics, { ip: 'tcp' }) };
  w.Prep.record({ kind: 'say', id: key, rate: 'got' }); a.useLog();
  check('a merged question leads to the one that is left, with its rating', a.moved(from) === to && a.q(from).ref === to && a.topicOf(from) === t && a.state(to) === 'got' && a.state(from) === 'got');
  check('a merged topic leads to the other one', a.topic('ip').id === a.topic('tcp').id && a.topic('ip').core.length + a.topic('ip').extra.length > 0);
  const p = a.plan({ job: 'aws-support', kind: 'tech', time: 'all' }), all = [].concat(...p.sets.map((s) => s.refs));
  check('and the plan has it once', all.indexOf(from) < 0 && all.filter((r) => r === to).length <= 1);
  const s = p.sets.filter((x) => x.refs.indexOf(to) >= 0)[0], m = {};
  s.refs.forEach((r) => { const x = r === to ? from : r; m['l:' + x] = m['m:' + x] = '2026-12-22'; });
  w.Prep.update((st) => { st.planDone = { 'job:aws-support:tech': m }; });
  check('and its ticks stay', a.setDone({ job: 'aws-support', kind: 'tech', time: 'all' }, s.num));
  w.Prep.update((st) => { st.planDone['job:aws-support:tech'].b3 = true; });
  a.unmark({ job: 'aws-support', kind: 'tech' }, s.num);
  check('until they are taken away, also under the old name', Object.keys(w.Prep.load().planDone['job:aws-support:tech']).join() === 'b3', Object.keys(w.Prep.load().planDone['job:aws-support:tech']).join());
}

// ---------------------------------------------------------------- a set or a plan that starts again (owner, 2026-12-24)
{
  const w = full(''), a = w.Ask, o = { job: 'aws-support', kind: 'tech', time: 'all' }, k = 'job:aws-support:tech', ago = new Date(Date.now() - 86400000).toISOString();
  const [one, two] = a.plan(o).sets, near = w.PICKS[a.topicOf(one.refs[0])], quiz = w.StudyMap.split(near.q)[0], far = refs.filter((r) => !a.plan(o).sets.some((s) => s.refs.some((x) => a.topicOf(x) === a.topicOf(r))))[0];
  const log = one.refs.concat(two.refs, far).map((r, i) => ({ v: 1, uid: 'u' + i, kind: 'say', id: a.keyOf(r), rate: 'got', at: ago })).concat({ v: 1, uid: 'q', kind: 'quiz', id: quiz, ok: false, at: ago });
  w.Prep.update((st) => { st.planDone = {}; st.flows = { f1: { t: 1, steps: [], set: { plan: k, key: one.key, num: 1 } }, f2: { t: 1, steps: [], set: { plan: k, key: two.key, num: 2 } }, f3: { t: 1, steps: [] } }; st.qstats = { [quiz]: { n: 1, r: 0, last: 0, t: Date.now() - 86400000 } }; });
  a.useLog(log); a.mark(o, 1, 'mocked'); a.mark(o, 2, 'mocked');
  const states = (s) => [...new Set(s.refs.map(a.state))].join(), sorted = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().map((x) => [x, sorted(v[x])]) : v), kept = () => JSON.stringify([w.Prep.load().planDone, w.Prep.load().flows].map(sorted)), before = kept(), missed = () => w.Learn.lists(w.Learn.states(a.counted(log), { qstats: a.statsNow() })).missed.length;
  check('both sets are done before', a.setDone(o, 1) && a.setDone(o, 2) && a.started(o, 1) && missed() === 1);
  let back = a.reset(o, 1);
  check('a set starts again: its questions are new, it is not done, and its practice is gone', states(one) === 'new' && !a.setDone(o, 1) && !w.Prep.load().flows.f1 && !a.started(o, 1));
  check('the other set keeps its progress', states(two) === 'got' && a.setDone(o, 2) && !!w.Prep.load().flows.f2 && missed() === 1);
  check('nothing to start again gives nothing', a.reset(o, 1) === null);
  back();
  check('Undo puts everything back', states(one) === 'got' && kept() === before && !Object.keys(w.Prep.load().resetAt).length);
  back = a.reset(o);
  check('a plan starts again: all its sets, and the quiz questions on its topics', states(one) === 'new' && states(two) === 'new' && missed() === 0 && !a.started(o) && !w.Prep.load().flows.f2);
  check('other practices and other topics stay, and so does the log', !!w.Prep.load().flows.f3 && a.state(far) === 'got' && log.length === one.refs.length + two.refs.length + 2);
  w.Prep.load(); a.rate(one.refs[0], 'got');
  check('an answer after it counts', a.state(one.refs[0]) === 'got' && a.started(o, 1));
  a.useLog(log.concat(w.Prep.load().log));
  check('also when the whole log is read again', a.state(one.refs[0]) === 'got' && a.state(one.refs[1]) === 'new');
}

// ---------------------------------------------------------------- the reports (data/asked.js and data/asked-src.js)
{
  const X = W.ASKED, Y = W.ASKED_SRC, bad = [];
  Object.keys(X.q).forEach((r) => { if (!A.topicOf(r) || A.case(r)) bad.push(r); });
  Object.keys(Y.q).forEach((r) => { if (!X.q[r] || !X.q[r].n) bad.push(r + ' has a source and no report'); Y.q[r].forEach((i) => { const s = Y.src[i]; if (!s || !s[0] || !/^https?:\/\//.test(s[1])) bad.push(r + ' source'); }); if (Y.q[r].length > 3) bad.push(r + ' has too many sources'); });
  Object.keys(X.jobs).forEach((f) => { if (jobs.indexOf(f) < 0) bad.push(f); KINDS.forEach((k) => (X.jobs[f][k] || []).forEach((x) => { if (!A.topicOf(x[0])) bad.push(f + ' ' + x[0]); })); });
  check('the reports name questions that exist', !bad.length, some(bad));
  const file = (f) => fs.readFileSync(path.join(SITE, 'data', f), 'utf8');
  check('asked.js stays small, because every page loads it', file('asked.js').length < 500 * 1024 && !X.src && !Object.keys(X.q).some((r) => X.q[r].src), Math.round(file('asked.js').length / 1024) + ' KB');
  // The builder has a stand-in for the browser too, and nobody runs it for days. So it runs here, into a folder of its own.
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'asked-')), out = require('child_process').spawnSync(process.execPath, [path.join(__dirname, '..', 'tools', 'build-asked.mjs'), '', path.join(dir, 'asked.js')], { encoding: 'utf8' });
  const old = ['asked.js', 'asked-src.js'].filter((f) => !fs.existsSync(path.join(dir, f)) || fs.readFileSync(path.join(dir, f), 'utf8') !== file(f));
  fs.rmSync(dir, { recursive: true });
  check('asked.js and asked-src.js are what tools/build-asked.mjs makes of the reports today. If not, run it', out.status === 0 && !old.length, old.join(' and ') + ' ' + out.stderr.split('\n').filter((l) => /Error/.test(l)).join());
}

// ---------------------------------------------------------------- the saved state
{
  // Each read of the saved state parses all of it, and it holds every answer. A plan that read it for each question took a second per page after some weeks.
  const w = full('?job=aws-support&kind=tech&time=1d', {}), get = w.localStorage.getItem; let n = 0;
  w.localStorage.getItem = (k) => { n++; return get(k); };
  const p = w.Ask.plan({ job: 'aws-support', kind: 'tech', time: 'all' });
  check('a plan reads the saved state at most 40 times, however many questions it has', p.count > 300 && n <= 40, n + ' times for ' + p.count);
}
{
  // The storage of the browser is full or blocked: the page goes on with what it could not store, and says so once.
  const box = {}, w = full('', box), P = w.Prep, set = w.localStorage.setItem, body = []; let room = 0;
  w.document.body = { appendChild() {}, firstChild: null, insertBefore(x) { body.push(x.textContent || x.innerHTML); } };
  w.localStorage.setItem = (k, v) => { if (String(v).length > room) throw new Error('QuotaExceededError'); set(k, v); };
  P.update((s) => { s.test = 1; }); P.update((s) => { s.test++; });
  check('storage full: the page keeps the change, and the next one adds to it', P.load().test === 2 && !box['prepSite.v1'], JSON.stringify(P.load()).slice(0, 80));
  check('and it tells the reader once', body.length === 1 && /can't save/.test(body[0]), body.length + ' ' + body[0]);
  room = 1e6; P.update((s) => { s.test++; });
  check('with room again, everything is stored', JSON.parse(box['prepSite.v1']).test === 3 && P.load().test === 3);
}
{
  // The server has every answer that was sent, so the older half of the log makes room. An answer that waits to be sent stays.
  const old = Array.from({ length: 1000 }, (x, i) => ({ uid: 'u' + i, kind: 'say', id: 'network#t-dns', rate: 'got', at: '2026-12-01T10:00:00Z' })), box = { 'prepSite.v1': JSON.stringify({ log: old, outbox: [old[3]] }) };
  const w = full('', box), P = w.Prep, set = w.localStorage.setItem; let told = 0;
  w.location.protocol = 'http:'; w.fetch = () => new Promise(() => {}); w.document.body = { appendChild() {}, firstChild: null, insertBefore() { told++; } };
  w.localStorage.setItem = (k, v) => { if (String(v).length > 80000) throw new Error('QuotaExceededError'); set(k, v); };
  P.update((s) => { s.test = 1; });
  const s = JSON.parse(box['prepSite.v1']);
  check('storage full with a long history: the older half that the server has makes room', s.test === 1 && s.log.length === 501 && s.log[0].uid === 'u3' && s.log[500].uid === 'u999' && told === 0, s.log.length + ' ' + (s.log[0] || {}).uid + ' told ' + told);
}
{
  // "No job yet" says: the questions that all jobs ask most. A puzzle that a few jobs ask very often doesn't belong in its first set.
  const w = full('', {}), A = w.Ask, jobs = Object.keys(w.ASKED.jobs), few = [];
  w.StudyPlan.saveMix({ name: 'No job', kind: 'tech' });
  A.plan({ mix: 'No job', time: '1d', role: 'support' }).sets.slice(0, 2).forEach((s) => s.refs.forEach((ref) => { const n = jobs.filter((job) => A.list({ job, kind: 'tech' }).some((x) => x.ref === ref && x.hit)).length; if (n < jobs.length / 2) few.push(ref + ' ' + n); }));
  check('without a job, the first two sets of a technical round are questions that at least half of the jobs report', !few.length, few.join(', '));
}

console.log('\n' + pass + ' passed' + (fail ? ', ' + fail + ' FAILED' : ''));
process.exit(fail ? 1 : 0);
