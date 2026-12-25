// Tests the two pages with the tasks (site/case.html and site/scenarios.html) as far as that works without a browser. Their
// scripts run here with the site's own data, in a small stand-in for a browser tab: it draws the HTML into a tree, passes on
// clicks and keys, and keeps the history of the tab. Every task of the data is drawn, and the ways through the pages are gone
// through once.
// Run from the repository root: node tests/case-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
require('./lib/clock.js'); // it is ten in the morning
const { clean } = require('../serve.js');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 6).join('; '));

// ---------------------------------------------------------------- the tree of a page
// Strict: a tag that stays open or closes in the wrong place, a block inside a <p> and a "<" that is not escaped are errors.
const VOID = /^(br|hr|img|input|wbr)$/, BLOCK = /^(p|div|pre|ul|ol|table|h\d|details|section|article)$/;
const letters = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
class El {
  constructor(tag, attrs, up) { this.tag = tag; this.attrs = attrs || {}; this.parentNode = up || null; this.kids = []; this.on = {}; this.style = {}; this.value = ''; }
  get id() { return this.attrs.id || ''; }
  set id(v) { this.attrs.id = v; }
  get className() { return this.attrs['class'] || ''; }
  set className(v) { this.attrs['class'] = v; }
  get textContent() { return this.kids.map((k) => (typeof k === 'string' ? k : k.textContent)).join(''); }
  set textContent(v) { this.kids = [String(v)]; }
  set innerHTML(html) { this.kids = parse(html).kids; this.kids.forEach((k) => { if (typeof k !== 'string') k.parentNode = this; }); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  get name() { return this.attrs.name || ''; }
  get classList() {
    const e = this, all = () => e.className.split(' ').filter(Boolean), put = (c, on) => { e.className = all().filter((x) => x !== c).concat(on ? c : []).join(' '); return on; };
    return { contains: (c) => all().includes(c), add: (c) => put(c, true), remove: (c) => put(c, false), toggle: (c, on) => put(c, on === undefined ? !all().includes(c) : !!on) };
  }
  // One tag, id, class or attribute, or several of them joined, without spaces.
  fits(s) {
    return /^[\w.#[\]="-]+$/.test(s) && s.match(/[#.]?[\w-]+|\[[^\]]+\]/g).every((p) => {
      const [k, v] = p.replace(/[[\]"]/g, '').split('=');
      return p[0] === '#' ? this.id === p.slice(1) : p[0] === '.' ? this.className.split(' ').includes(p.slice(1)) : p[0] === '[' ? k in this.attrs && (v == null || this.attrs[k] === v) : this.tag === p;
    });
  }
  // The same, or one inside another one, with a space between them.
  is(sel) {
    return sel.split(',').some((s) => {
      const steps = s.trim().split(/\s+/);
      if (!this.fits(steps.pop())) return false;
      for (let x = this.parentNode; steps.length && x; x = x.parentNode) if (x.fits(steps[steps.length - 1])) steps.pop();
      return !steps.length;
    });
  }
  querySelectorAll(sel) { return this.kids.reduce((all, k) => (typeof k === 'string' ? all : all.concat(k.is(sel) ? [k] : [], k.querySelectorAll(sel))), []); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { return this.is(sel) ? this : this.parentNode && this.parentNode.closest(sel); }
  removeChild(k) { this.kids = this.kids.filter((x) => x !== k); }
  remove() { this.parentNode.removeChild(this); }
  appendChild(k) { k.parentNode = this; this.kids.push(k); return k; }
  insertAdjacentHTML(at, html) { const l = parse(html).kids; l.forEach((k) => { k.parentNode = this; }); this.kids = at === 'afterbegin' ? l.concat(this.kids) : this.kids.concat(l); }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  getBoundingClientRect() { return { top: 0, bottom: 0 }; }
  scrollIntoView() { El.shown = this; }
  focus() { El.active = this; }
}
function parse(html) {
  const top = new El('');
  let at = top;
  String(html).split(/(<\/?[a-zA-Z][^<>]*>)/).forEach((x, i) => {
    if (i % 2 === 0) { if (x.includes('<')) throw new Error('not escaped: ' + x.slice(0, 50)); if (x) at.kids.push(letters(x)); return; }
    const m = /^<(\/?)([\w-]+)([^>]*)>$/.exec(x), tag = m[2].toLowerCase(), attrs = {};
    if (m[1]) { if (at.tag !== tag) throw new Error('</' + tag + '> closes <' + at.tag + '>'); at = at.parentNode; return; }
    m[3].replace(/([\w-]+)(?:="([^"]*)")?/g, (all, k, v) => { attrs[k] = letters(v || ''); });
    if (BLOCK.test(tag) && at.closest('p')) throw new Error('<' + tag + '> inside a <p>');
    const e = new El(tag, attrs, at);
    at.kids.push(e);
    if (!VOID.test(tag) && !/\/\s*$/.test(m[3])) at = e;
  });
  if (at !== top) throw new Error('<' + at.tag + '> stays open');
  return top;
}
// What a reader sees: without what is hidden, and without the inside of a closed <details>, whose summary stays.
function seen(e) {
  if (typeof e === 'string') return e;
  if (e.classList.contains('hidden')) return '';
  const kids = e.tag === 'details' && !('open' in e.attrs) ? e.kids.filter((k) => k.tag === 'summary') : e.kids;
  return kids.map(seen).join(e.tag === 'pre' || e.tag === 'code' ? '' : ' ');
}
const text = (e) => (e ? seen(e).replace(/\s+/g, ' ').trim() : '');
// All letters of a piece of HTML without the spaces, to look for one text in another.
const bare = (html) => (html instanceof El ? html : parse(html)).textContent.replace(/\s+/g, '');
// The row of numbers counts as one control: it is the same on every page.
const controls = (e) => e.querySelectorAll('a, button, input, textarea, summary').filter((x) => { if (x.is('[data-q]')) return false; const d = x.parentNode.closest('details'); return !d || (x.tag === 'summary' && x.parentNode === d); });
const primary = (e) => e.querySelectorAll('.primary');

// ---------------------------------------------------------------- a tab of a browser
const SCRIPTS = {};
const code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
// A page: the scripts that it names, its own script, and what stands in its <main> before that runs.
const PAGES = {}, pageOf = (f) => {
  if (!PAGES[f]) {
    const html = fs.readFileSync(path.join(SITE, f), 'utf8');
    PAGES[f] = { tags: (html.match(/<script src="[^"]+"/g) || []).map((x) => x.slice(13, -1)), own: new vm.Script(/<script>([\s\S]*?)<\/script>/.exec(html)[1], { filename: f }), main: /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)[1] };
  }
  return PAGES[f];
};
// The history: each step has its address, its state and the document that it belongs to. Two steps of the same document change
// with a popstate event, all others load the page again. local and session outlive a page, as in a browser.
class Tab {
  constructor(local) { this.local = local || {}; this.session = {}; this.steps = []; this.now = -1; }
  open(address) { this.steps = this.steps.slice(0, this.now + 1).concat({ address, state: null, doc: {} }); this.now++; return this.load('navigate'); }
  reload() { return this.load('reload'); }
  go(n) {
    const from = this.steps[this.now], to = this.steps[this.now += n];
    if (to.doc !== from.doc) return this.load('back_forward');
    this.fire(this.onWindow, { type: 'popstate', state: to.state });
    return this;
  }
  load(type) {
    const tab = this, step = () => this.steps[this.now], u = new URL('file:///site/' + step().address), store = (box) => ({ getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } });
    const main = this.main = new El('main', { id: 'main' }), body = new El('body'), header = new El('header'), page = pageOf(u.pathname.split('/').pop());
    this.onWindow = {}; this.onDocument = {}; this.files = []; El.active = body; main.parentNode = body; main.innerHTML = page.main;
    const listen = (on) => (t, fn) => { (on[t] = on[t] || []).push(fn); };
    const w = this.w = { console, URLSearchParams, MutationObserver: function () { this.observe = this.takeRecords = () => {}; }, setTimeout, clearTimeout, setInterval: (fn) => { tab.tick = fn; return 1; }, clearInterval: () => { tab.tick = null; }, navigator: { clipboard: { writeText: (x) => { tab.copied = x; return Promise.resolve(); } } }, scrollTo() {}, scrollBy() {}, alert: (x) => { tab.said = x; }, confirm: (x) => { tab.said = x; return true; }, addEventListener: listen(this.onWindow),
      location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href, origin: 'null' },
      performance: { getEntriesByType: () => [{ type }] }, localStorage: store(this.local), sessionStorage: store(this.session),
      history: { get state() { return step().state; }, replaceState(s) { step().state = JSON.parse(JSON.stringify(s)); }, pushState(s) { tab.steps = tab.steps.slice(0, tab.now + 1).concat({ address: step().address, state: JSON.parse(JSON.stringify(s)), doc: step().doc }); tab.now++; } },
      document: { title: '', readyState: 'complete', body, documentElement: new El('html'), createElement: (t) => new El(t), addEventListener: listen(this.onDocument),
        head: { appendChild: (s) => { if (s.tag !== 'script') return; this.files.push(s.src); if (fs.existsSync(path.join(SITE, s.src))) { w.run(s.src); s.onload(); } else s.onerror(); } },
        getElementById: (id) => (id === 'main' ? main : main.querySelector('#' + id)), querySelector: (s) => ({ main, 'body > header': header }[s] || main.querySelector(s)), querySelectorAll: (s) => main.querySelectorAll(s) } };
    w.window = w; w.Date = Date;
    vm.createContext(w);
    w.run = (f) => code(f).runInContext(w);
    page.tags.forEach(w.run);
    w.Prep.nav = (x) => { this.menu = x; };
    page.own.runInContext(w);
    return this;
  }
  fire(on, e) { (on[e.type] || []).forEach((fn) => fn(e)); }
  // An event goes up from its target to main, then to the document.
  event(type, target, more) {
    const e = Object.assign({ type, target, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }, more);
    for (let x = target; x; x = x.parentNode) { this.fire(Object.fromEntries(Object.entries(x.on).map(([k, l]) => [k, l.map((fn) => (y) => fn.call(x, y))])), e); if (x['on' + type]) x['on' + type](e); }
    this.fire(this.onDocument, e);
    return e;
  }
  click(sel) { const b = this.main.querySelector(sel); if (!b) throw new Error('no ' + sel + ' on the screen: ' + text(this.main).slice(0, 80)); this.event('click', b); return this; }
  // A link of the page: goes to its address, which is checked to be one of this page or of another one of the site.
  follow(sel) { const a = this.main.querySelector(sel); return this.open(a.getAttribute('href')); }
  key(k, target) { this.event('keydown', target || El.active, { key: k }); return this; }
  type(sel, value) { const f = this.main.querySelector(sel); f.value = value; this.event('input', f); return this; }
  at(sel) { return text(this.main.querySelector(sel)); }
  get dock() { return this.main.querySelectorAll('#dock').reduce((l, d) => l.concat(d.querySelectorAll('button').map(text)), []).join('|'); }
  get shown() { return this.main.querySelectorAll('.steps').reduce((n, l) => n + l.querySelectorAll('li').length, 0); }
  get log() { return this.w.Prep.load().log || []; }
  get segs() { return this.main.querySelectorAll('.segs i').map((i) => i.className || '-').join(' '); }
}
const goto = (address, local) => new Tab(local).open(address);

// ---------------------------------------------------------------- every task of the data
const home = goto('case.html?role=all'), W = home.w, A = W.Ask, C = W.CasePage, all = A.cases({});
A.load(all);
const G = W.INTERVIEW, KINDS = Object.keys(A.KINDS);
const stated = [].concat(...Object.keys(G).map((g) => (G[g].scenarios || []).map((s) => g + '#' + s.id)));
none('each task of the data belongs to a topic', stated.filter((r) => all.indexOf(r) < 0));
check('and the page knows no other ones', all.length === stated.length && new Set(all).size === all.length, all.length + ' of ' + stated.length);
{
  const bad = { draw: [], problem: [], steps: [], topic: [], early: [], whole: [], one: [], heads: [], cut: [], parts: [] };
  all.forEach((ref) => {
    const t = A['case'](ref), n = t.steps.length, words = (h) => text(parse(h)), parts = [t.first, t.fix, t.tell, t.example, t.sources].concat(...t.steps.map((s) => [s['do'], s.cmd, s.code, s.tells])).filter(Boolean).map(bare);
    if (!A.topic(t.topic) || !KINDS.includes(t.kind) || !t.loaded) bad.topic.push(ref);
    if (words(t.says).length < 10) bad.problem.push(ref);
    if (!n || t.steps.some((s) => !words(s['do']))) bad.steps.push(ref);
    // The states of a task: its problem, the first step (when it opens step by step) and the whole answer.
    [0, 1, n].forEach((open) => {
      if (open === 1 && !t.sim) return;
      const y = { ref, open, from: open === 1 ? 0 : Math.max(0, open - 1) };
      let e;
      try { e = parse(C.problem(t, y) + C.answer(t, y) + C.dock(t, y)); } catch (err) { bad.draw.push(ref + ' ' + err.message); return; }
      const said = e.textContent, inside = bare(e);
      if (/undefined|NaN|\[object|\[\[|\*\*|&(amp|lt|gt|quot|#39);/.test(said)) bad.draw.push(ref + ' ' + /.{0,20}(undefined|NaN|\[object|\[\[|\*\*|&\w+;)/.exec(said)[0]);
      if (primary(e).length !== 1) bad.one.push(ref + ' ' + open);
      if (!open && controls(e).length > 9) bad.one.push(ref + ' ' + controls(e).length + ' links and buttons');
      if (!open && (e.querySelector('.steps') || t.steps.some((s) => s.tells && inside.includes(bare(s.tells))) || (t.fix && inside.includes(bare(t.fix))))) bad.early.push(ref);
      // The drawing of a design and the output that a Linux command showed are parts of the answer. All others are the problem.
      if (!open && t.example && inside.includes(bare(t.example)) === (!t.sim && /^(design|linux)#/.test(ref))) bad.early.push(ref + ' example');
      if (open && e.querySelectorAll('h2').some((h) => !text(h))) bad.heads.push(ref);
      if (open === n && parts.some((x) => !inside.includes(x))) bad.whole.push(ref);
      if (e.querySelectorAll('pre').some((p) => p.querySelectorAll('.ln').length !== (t.kind === 'design' ? 0 : p.textContent.split('\n').length))) bad.cut.push(ref);
      // Nothing in an answer is closed (owner, 2026-12-24). The parts of a design have their name over their text.
      const rows = e.querySelectorAll('.steps li');
      if (open === n && t.kind === 'design' && (rows.length !== n || rows.some((d, i) => text(d.querySelector('b')) !== words(t.steps[i]['do']) || !bare(d).includes(bare(t.steps[i].tells))))) bad.parts.push(ref);
    });
  });
  none('each one has a problem', bad.problem);
  none('each one has a check or a step of a good answer', bad.steps);
  none('each one has a topic and a kind, and its texts load', bad.topic);
  none('each one draws, closed, with one step and with all, with every tag closed', bad.draw);
  none('the first screen shows no part of the answer', bad.early);
  none('the open answer holds every text of the task', bad.whole);
  none('one main button at a time, and few others before the answer', bad.one);
  none('each part of an answer has its title', bad.heads);
  none('each line of an output can wrap, and a drawing keeps its shape', bad.cut);
  none('the answer of a design is one look: the names of its parts, and each text opens', bad.parts);
  check('and the look of the page lets it wrap', /\.ln \{[^}]*white-space: pre-wrap;/.test(fs.readFileSync(path.join(SITE, 'case.html'), 'utf8')));
}
KINDS.forEach((k) => {
  const t = Object.assign({}, A['case'](A.cases({ kind: k, n: 1 })[0]), { example: '', stepsName: 'Order of checks', title: 'Title' });
  const w = [false, true].map((sim) => C.words(Object.assign({}, t, { sim })));
  check('"' + A.KINDS[k] + '" asks something that fits it', w.every((x) => x.ask && x.show && x.more && x.head) && (k === 'fault') === /check first/.test(w[0].ask), JSON.stringify(w[0]));
});
['case.html', 'scenarios.html'].forEach((f) => {
  const page = fs.readFileSync(path.join(SITE, f), 'utf8'), own = (page.match(/'[^'\n]*'/g) || []).filter((x) => /[A-Z][a-z]+ [a-z]/.test(x)).concat(text(parse(pageOf(f).main))).map((x) => x.replace(/<[^>]*>/g, ' '));
  const OLD = /\b(subject|guide|study sheet|section|lesson|exercise|scenario|block|piece|pattern|case)s?\b|more important|less important|can skip/i;
  check(f + ': its own words are the ones of the design', own.length > 25 && !own.some((x) => OLD.test(x)), own.length + ' texts, ' + own.filter((x) => OLD.test(x)).join('; '));
  check(f + ' has no long dashes', !/[\u2013\u2014]/.test(page));
  none(f + ': its scripts are there', pageOf(f).tags.filter((x) => !fs.existsSync(path.join(SITE, x))));
});

// ---------------------------------------------------------------- the addresses
{
  const q = (address) => C.read(new URL(address, 'http://x/').searchParams), ask = (x) => C.pick(q(A.href['case'](x)), x.plan || null), topics = [...new Set(all.map(A.topicOf))];
  none('an address with one task opens that task', all.filter((r) => ask({ id: r }).join() !== r));
  none('an address with a topic opens all its tasks', topics.filter((id) => ask({ topic: id }).slice().sort().join() !== A.topic(id).cases.slice().sort().join()));
  const three = ask({ topic: topics.slice(0, 3) });
  same('one with three topics opens a task of each', three.map(A.topicOf), topics.slice(0, 3));
  KINDS.forEach((k) => {
    const l = ask({ kind: k, n: 5 });
    check('kind=' + k + ' opens 5 different tasks of that kind', l.length === 5 && new Set(l).size === 5 && l.every((r) => A['case'](r).kind === k), l.join());
  });
  check('a mix takes one topic after the other', new Set(ask({ kind: 'fault', n: 10 }).map(A.topicOf)).size === 10);
  const bad = [];
  let sets = 0, full = 0;
  W.PATHS.jobs.forEach((j) => ['recruiter', 'test', 'tech', 'final'].forEach((kind) => {
    const plan = { job: j.id, kind, time: '1d', role: j.role }, p = A.plan(plan);
    (p ? p.sets : []).forEach((s) => {
      const l = ask({ set: s.num, plan }), of = s.refs.map(A.topicOf);
      sets++; if (l.length) full++;
      if (l.length > 3 || l.some((r) => of.indexOf(A.topicOf(r)) < 0)) bad.push(j.id + ' ' + kind + ' ' + s.num);
    });
  }));
  none('a set of a plan opens at most 3 tasks, all on its topics', bad);
  check('at least 4 in 10 sets have tasks', full >= sets * 0.4, full + ' of ' + sets);
  const w = goto('case.html').w, list = () => w.CasePage.pick(w.CasePage.read(new URL('http://x/?kind=write&n=10').searchParams), null), [a, b] = list();
  w.Ask.rate(a, 'got'); w.Ask.rate(b, 'again');
  same('new tasks come first, then the ones rated Not yet, then Got it', list().slice(-2), [b, a]);
  same('odd numbers are put right', [q('?kind=fault&n=0').n, q('?kind=fault&n=999').n, q('?kind=fault&n=all').n > 999, q('?kind=fault&n=x').n, q('?set=-2').set, q('?set=x').set], [5, 999, true, 5, 0, 0]);
}

// ---------------------------------------------------------------- a topic from the first task to the last screen
{
  const t = goto('case.html?topic=dns'), n = t.w.Ask.topic('dns').cases.length;
  same('it starts with the first task', [t.at('.where'), t.dock, t.shown, t.menu], ['Task 1 of ' + n, 'Show the checks', 0, 'case.html']);
  check('the way back is the topic', /^learn\.html\?topic=dns/.test(t.main.querySelector('.back').getAttribute('href')));
  const ref = t.w.Ask.topic('dns').cases[0], steps = t.w.Ask['case'](ref).steps.length;
  t.key(' ');
  same('Space opens the answer', [t.dock, t.shown], ['Not yet|Got it', steps]);
  t.key('2');
  const e = t.log[0];
  same('2 is Got it: saved as the old pages do, then the next task', [e.kind, e.id, e.type, e.topic, e.got, e.max, e.rate, t.at('.where')], ['scen', ref, 'fault', 'dns', 1, 1, 'got', 'Task 2 of ' + n]);
  check('the server takes this answer', !!clean(e), JSON.stringify(e));
  same('the next task is closed again', [t.shown, t.segs.slice(0, 6)], [0, 'on now']);
  t.key('Enter').key('1');
  same('1 is Not yet', [t.log.length, t.log[1].rate, t.segs.slice(0, 12)], [2, 'missed', 'on again now']);
  t.go(-1);
  same('back shows the task before, with its answer', [t.at('.where'), t.dock], ['Task 2 of ' + n, 'Not yet|Got it']);
  t.click('[data-do=again]');
  same('the same rating again is not saved twice', [t.log.length, t.at('.where')], [2, 'Task 3 of ' + n]);
  t.go(-1); t.click('[data-do=got]');
  same('another one is', [t.log.length, t.w.Ask.state(t.w.Ask.topic('dns').cases[1])], [3, 'got']);
  t.go(-2); t.go(1); t.go(1);
  same('forward goes on', t.at('.where'), 'Task 3 of ' + n);
  t.click('[data-do=open]').reload();
  same('a reload keeps the task and its open answer', [t.at('.where'), t.dock], ['Task 3 of ' + n, 'Not yet|Got it']);
  t.click('[data-do=again]');
  while (t.dock) t.click('[data-do=open]').click('[data-do=got]');
  same('the last screen counts', [t.at('h1'), t.main.querySelectorAll('.t').length, primary(t.main).map(text)], ['You had ' + (n - 1) + ' of ' + n, 1, ['Open the questions']]);
  check('its button opens the questions of the topic', /^learn\.html\?topic=dns/.test(primary(t.main)[0].getAttribute('href')));
  const saved = () => [t.log.length, (t.w.Prep.load().quizHistory || []).length];
  same('the session is in the results once', saved(), [n + 1, 1]);
  t.reload();
  same('a reload shows the last screen again and saves nothing', [t.at('h1')].concat(saved()), ['You had ' + (n - 1) + ' of ' + n, n + 1, 1]);
  t.go(-1);
  same('back from there is the last task', t.at('.where'), 'Task ' + n + ' of ' + n);
  const later = goto('case.html?again=1', t.local);
  same('again=1 opens the ones rated Not yet', [later.at('.where'), later.at('.q h1')], ['Find the cause', text(parse(t.w.Ask['case'](t.w.Ask.topic('dns').cases[2]).says))]);
  check('the first screen of the page has them too', /Rated Not yet/.test(text(goto('case.html', t.local).main)));
  const words = () => text(t.main.querySelector('.score p')), near = t.local['prepSite.v1'], soon = (hours) => { const s = JSON.parse(near); s.planAt = { 'job:aws-support:tech': { t: Date.now() + hours * 3600000, time: '1d' } }; t.local['prepSite.v1'] = JSON.stringify(s); t.reload(); return words(); };
  t.go(1);
  same('it says when to try the missed one again: tomorrow, or in an hour when the interview is near', [soon(400), soon(20), soon(0.5)], ['Try this one again tomorrow.', 'Try this one again in 1 hour.', 'Read the answer once more. There is no time for another try.']);
  t.local['prepSite.v1'] = near;
  same('a new visit starts with the ones not done well, and each of them says its kind, but not the name that gives the cause away', goto('case.html?topic=dns', t.local).at('.name'), 'Find the cause');
}

// ---------------------------------------------------------------- the end of a fault: its cause, what showed it, the fix, the words
// The data has the cause (cause) and what showed it (proof) as plain sentences. Two tasks get them here, one of them a live round.
['linux#sim-502', 'support#s-522'].forEach((ref) => {
  const t = goto('case.html?id=' + encodeURIComponent(ref)), [g, id] = ref.split('#'), x = t.w.INTERVIEW[g].scenarios.find((s) => s.id === id);
  Object.assign(x, { cause: 'The rule names `an old address`.', proof: 'The list shows it.' });
  const before = t.at('main');
  while (/Show/.test(t.dock)) t.click('[data-do=open]');
  const own = t.w.Ask['case'](ref), said = t.at('.answer'), at = ['The cause The rule names an old address .', (own.sim ? 'What showed it' : 'What shows it') + ': The list shows it.', 'The fix: ' + text(parse(own.fix)).slice(0, 20), own.tellName].map((s) => said.indexOf(s));
  check(ref + ' ends with the cause, what showed it, the fix and the words', at.every((n, i) => n > (i ? at[i - 1] : 0)), at.join() + ' in ' + said.slice(-400));
  check('and says nothing of it before', !/The rule names|The list shows/.test(before));
  check('the cause is one line of its own', t.main.querySelectorAll('.cause').length === 1 && t.at('.cause') === 'The rule names an old address .', t.at('.cause'));
});
// A judgment, a build and a task that reads a picture have no hidden cause. All others need one as soon as their list has one.
{
  const JUDGE = ['devops#cs-two', 'bi#s-copies', 'bi#s-inuse', 'bi#s-tile', 'bi#s-best', 'bi#s-3pct', 'bi#s-assistant'], has = {}, bad = [], data = (r) => G[r.split('#')[0]].scenarios.find((s) => s.id === r.split('#')[1]);
  const faults = A.cases({ kind: 'fault' }).filter((r) => A['case'](r).stepsName === 'Order of checks' && !JUDGE.includes(r));
  faults.forEach((r) => { if (data(r).cause) has[r.split('#')[0]] = true; });
  faults.filter((r) => has[r.split('#')[0]]).forEach((r) => { const x = data(r); ['cause', 'proof', 'fix', 'tell'].forEach((k) => { if (!String(x[k] || '').trim()) bad.push(r + ' has no ' + k); }); if (String(x.cause).split(/\s+/).length > 40) bad.push(r + ' has a long cause'); });
  none('a fault names its cause, what shows it, the fix and the words', bad);
}

// ---------------------------------------------------------------- a live round, step by step
{
  const t = goto('case.html?id=devops%23round-1'), n = t.w.Ask['case']('devops#round-1').steps.length, old = () => t.main.querySelectorAll('.old').filter((e) => e.tag === 'li').length;
  same('one task has no count', [t.at('.where'), t.segs, t.dock, t.at('.prompt')], ['Find the cause', '', 'Show the first check', 'What do you check first? Say it out loud.']);
  t.key('Enter');
  same('each tap shows one check', [t.shown, old(), t.dock, t.at('.prompt')], [1, 0, 'Show the next check', 'What does that tell you, and what is next?']);
  check('and the new check has the focus', El.active.tag === 'li');
  t.key('Enter').key('2');
  same('the ones before it get quiet, and no rating before the end', [t.shown, old(), t.log.length], [2, 1, 0]);
  t.click('[data-do=all]');
  same('Show everything opens the rest', [t.shown, t.dock, !!t.main.querySelector('.words')], [n, 'Not yet|Got it', !!t.w.Ask['case']('devops#round-1').tell]);
  same('and at the end no step is grey', old(), 0);
  t.click('[data-do=again]');
  same('the last screen of one task', [t.at('h1'), primary(t.main).length], ['Not yet', 1]);
}
{
  const t = goto('case.html?id=devops%23round-1');
  let taps = 0;
  while (/Show/.test(t.dock)) { t.click('[data-do=open]'); taps++; }
  same('without it, one tap for each check', taps, t.w.Ask['case']('devops#round-1').steps.length);
}

// ---------------------------------------------------------------- a customer, with the clock, and a second round
{
  const t = goto('case.html?kind=role&n=3'), first = t.at('.name');
  same('three customers', [t.at('.where'), t.at('.back'), t.at('#clock')], ['Task 1 of 3', 'Practice', 'Start the clock']);
  t.click('#clock');
  check('the clock runs', /^0:0\d Stop$/.test(t.at('#clock')) && !!t.tick, t.at('#clock'));
  const b = t.main.querySelector('#clock');
  t.key(' ', b);
  same('Space on a button belongs to the button', t.shown, 0);
  t.click(t.main.querySelector('[data-do=all]') ? '[data-do=all]' : '[data-do=open]');
  check('it stops with the answer', /^You took 0:0\d\.$/.test(t.at('.answer .old') || text(t.main.querySelectorAll('.old')[0])) && !t.tick);
  t.click('[data-do=got]');
  check('its time is saved', t.log[0].secs >= 1 && !!clean(t.log[0]), JSON.stringify(t.log[0]));
  while (t.dock) { t.click(t.main.querySelector('[data-do=all]') ? '[data-do=all]' : '[data-do=open]').click('[data-do=got]'); }
  same('then three new ones', [t.at('h1'), primary(t.main).map(text)], ['You had 3 of 3', ['3 new tasks']]);
  t.follow('.primary');
  const second = t.at('.name');
  same('at the same address, but other tasks', [t.at('.where'), second !== first, t.log.length], ['Task 1 of 3', true, 3]);
  t.go(-1);
  same('back shows the end of the first round, not the second one', [t.at('h1'), t.log.length], ['You had 3 of 3', 3]);
  t.go(-1);
  same('and before that its last task', [t.at('.where'), t.segs], ['Task 3 of 3', 'on on now']);
}

// ---------------------------------------------------------------- a set of a plan, a task to write, links that lead nowhere
{
  const plan = 'job=aws-support&kind=tech&time=1d', t = goto('case.html?set=1&' + plan);
  check('a set opens its tasks', /^Task 1 of [23]$|^[A-Z]/.test(t.at('.where')) && !!t.dock, t.at('main'));
  check('the way back is the plan', t.at('.back') === 'My plan' && t.main.querySelector('.back').getAttribute('href').includes(plan));
  while (t.dock) { t.click(t.main.querySelector('[data-do=all]') ? '[data-do=all]' : '[data-do=open]').click('[data-do=got]'); }
  check('the plan goes on from the last screen', primary(t.main).length === 1 && primary(t.main)[0].getAttribute('href').includes(plan), text(t.main));
}
{
  const t = goto('case.html?id=devops%23wr-docker');
  t.type('#draft', 'FROM python');
  const field = t.main.querySelector('#draft');
  t.key('1', field).key(' ', field);
  same('keys in the field are text', [t.log.length, t.shown], [0, 0]);
  t.click('[data-do=open]').reload();
  same('what you wrote stays next to the answer', [t.at('#draft'), t.dock], ['FROM python', 'Not yet|Got it']);
}
[['id=x%23y', 'This task is not here'], ['id=network', 'This task is not here'], ['id=%23', 'This task is not here'], ['id=__proto__%23constructor', 'This task is not here'], ['topic=nope', 'No tasks here'], ['topic=constructor', 'No tasks here'], ['set=1', 'No tasks here'], ['set=99&job=aws-support&kind=tech&time=1d', 'No tasks here'],
  ['again=1', 'Nothing to repeat'], ['kind=nope', 'Tasks'], ['', 'Tasks']].forEach(([q, h1]) => {
  let t = null, why = '';
  try { t = goto('case.html?' + q); } catch (e) { why = e.message; }
  const a = t && primary(t.main)[0];
  check('?' + q + ': ' + h1, !!t && t.at('h1') === h1 && (h1 === 'Tasks' || (primary(t.main).length === 1 && /^(practice|plan|learn|mock)\.html/.test(a.getAttribute('href')))), why || (t && text(t.main).slice(0, 120)));
});

// ---------------------------------------------------------------- no task named: the kinds and the topics
{
  const m = home.main, lines = m.querySelectorAll('.rows2')[0].querySelectorAll('a'), num = (e) => Number((/(\d+) tasks?$/.exec(text(e)) || [])[1]), list = () => home.main.querySelector('#topics');
  same('the four kinds, with their numbers', lines.map((a) => [text(a.querySelector('b')), num(a)]), KINDS.map((k) => [A.KINDS[k], A.cases({ kind: k }).length]));
  same('which add up to all tasks', lines.reduce((n, a) => n + num(a), 0), all.length);
  const areas = () => list().querySelectorAll('[data-area]');
  check('the areas are one list with nothing that opens inside it, and one of them is chosen', areas().length > 5 && !list().querySelector('details') && areas().filter((b) => b.getAttribute('aria-pressed') === 'true').length === 1);
  const first = controls(m).length, ids = [].concat(...areas().map((b) => b.getAttribute('data-area')).map((id) => { home.event('click', areas().find((b) => b.getAttribute('data-area') === id)); return list().querySelector('.pane').querySelectorAll('a'); })).map((a) => new URL(a.getAttribute('href'), 'http://x/').searchParams.get('topic'));
  same('each topic with tasks is there once', ids.slice().sort(), [...new Set(all.map(A.topicOf))].sort());
  check('at most 35 links and buttons on the first screen', first <= 35, first);
  home.type('#find', 'dns');
  check('the field finds a topic', !areas().length && /^DNS/.test(text(list())), text(list()).slice(0, 80));
  home.type('#find', 'zzqq');
  same('or says that nothing fits', text(list()), 'No topic with tasks fits. Try a shorter word.');
  home.type('#find', '');
  check('empty again, it shows the areas', areas().length > 5);
}

// ---------------------------------------------------------------- the tasks with choices, numbers and writing: scenarios.html
{
  const start = goto('scenarios.html?role=all'), SCEN = start.w.SCEN, X = start.w.Practice, TEXT = /^(write|sql|script|design)$/;
  const shows = (t) => ['wait', 'start', 'run', 'done'].filter((id) => !t.main.querySelector('#' + id).classList.contains('hidden')).join();
  const onScreen = (t) => t.main.querySelector('#run'), buttons = (t) => controls(onScreen(t)).filter((b) => { for (let x = b; x; x = x.parentNode) if (x.classList.contains('hidden')) return false; return true; }), main = (t) => buttons(t).filter((b) => b.is('.primary')).map(text);
  const links = start.main.querySelector('#kinds').querySelectorAll('a').map((a) => a.getAttribute('href')), kinds = links.filter((h) => /^scenarios\.html/.test(h));
  same('the first screen has every kind of task', kinds.map((h) => new URL(h, 'http://x/').searchParams.get('types')), X.TYPES.map((k) => k.id));
  none('and each of them opens', kinds.filter((h) => { const t = goto(h), of = new URL(h, 'http://x/').searchParams.get('types').split(','), title = t.at('#title'); return shows(t) !== 'run' || !of.includes((SCEN.find((x) => x.title.replace(/\s+/g, ' ').trim() === title) || {}).type); }));
  const now = controls(start.main.querySelector('#start')).filter((b) => { for (let x = b; x; x = x.parentNode) if (x.classList.contains('hidden')) return false; return true; }).length;
  check('at most 22 links and buttons on it', now <= 22, now);
  start.event('click', start.main.querySelector('[data-view=options]'));
  same('its options are a tab, not a part that opens', [start.main.querySelector('#choose').classList.contains('hidden'), start.main.querySelector('#options').classList.contains('hidden'), start.main.querySelectorAll('details').length], [true, false, 0]);

  // All tasks in one go, twice: with an answer that is wrong or half right, and with nothing written.
  const bad = { main: [], button: [], many: [], unit: [], after: [], order: [], copy: [], none: [], why: [], cut: [], table: [] }, last = {};
  [true, false].forEach((own) => {
    const t = goto('scenarios.html?role=all&start=1&ids=' + SCEN.map((x) => x.id).join(',')), $ = (id) => t.main.querySelector('#' + id), all = (sel) => t.main.querySelectorAll(sel);
    SCEN.forEach((x) => {
      const b = buttons(t), typed = TEXT.test(x.type) || x.type === 'calc' || x.type === 'case';
      if (main(t).length !== 1) bad.main.push(x.id + ' ' + main(t).join('|'));
      const shown = $('exhibit').textContent, rows = String(x.exhibit || '').split('\n').map((l) => l.trim().split(/ {2,}/).length);
      if (String(x.exhibit || '').split(/[\s|]+/).some((k) => /\w/.test(k) && !shown.includes(k)) || all('#exhibit pre').some((p) => p.is('.exhibit') && p.querySelectorAll('.ln').length !== p.textContent.split('\n').length)) bad.cut.push(x.id);
      if (rows.length > 2 && rows[0] > 2 && rows.every((k) => k === rows[0]) && !$('exhibit').querySelector('table') === (x.type !== 'script')) bad.table.push(x.id);
      if (b.length > (x.type === 'rank' ? 5 + 2 * x.items.length : x.type === 'judge' ? 5 + 2 * x.options.length : 15)) bad.many.push(x.id + ' ' + b.length);
      if (typed && t.at('#submit') !== 'Show the answer') bad.button.push(x.id + ' ' + t.at('#submit'));
      if (x.type === 'judge') { t.event('click', all('.jopt')[0].querySelector('[data-k=most]')); t.event('click', all('.jopt')[1].querySelector('[data-k=least]')); }
      else if (/^(mc|debug)$/.test(x.type)) t.event('click', all('button.opt')[0]);
      else if (typed && own) {
        if (TEXT.test(x.type)) t.type('#reply', 'Thanks for your message. I will check the log now, and I write to you again before noon.');
        else all('#body input').filter((i) => i.attrs.type === 'text').slice(0, 1).forEach((i) => { i.value = '0.0071'; t.event('input', i); });
        if (!/^Check my \w+$/.test(t.at('#submit'))) bad.button.push(x.id + ' ' + t.at('#submit'));
      }
      t.click('#submit');
      if (t.main.querySelector('#saveR')) { if (main(t).join() !== 'Save my score') bad.main.push(x.id + ' ' + main(t).join('|')); all('#rub input')[0].checked = own; t.click('#saveR'); }
      if (!/^(Next|See results)$/.test(main(t).join())) bad.after.push(x.id + ' ' + main(t).join('|'));
      const says = bare(onScreen(t)), num = text($('body'));
      if (/\d ?% ?(percent|%)|\$ ?\$|\d \$|\d %|\d (week|month)\b/.test(num.replace(/<[^>]*>/g, '')) && /^(calc|case)$/.test(x.type) && /The answer is [^.]*(% ?(percent|%)|\d \$|\d %|\d (week|month)\b)/.test(num)) bad.unit.push(x.id + ' ' + /The answer is [^.]*/.exec(num)[0]);
      if (x.type === 'rank' && all('#body .rank-item').map((r) => bare(r.querySelector('.body'))).some((r, i) => !r.startsWith(bare(t.w.Prep.fmt(x.items[i].t))))) bad.order.push(x.id);
      if (TEXT.test(x.type)) {
        const copy = t.main.querySelector('#copyW');
        if (own) { t.copied = ''; if (copy) t.event('click', copy); if (!copy || !/^Copy my (answer|query|reply|note|message)$/.test(text(copy)) || !/and paste it into a chat with Claude/.test($('more').textContent) || !['TASK', 'Thanks for your message', 'WHAT A GOOD ONE HAS'].every((s) => t.copied.includes(s))) bad.copy.push(x.id); }
        else if (copy) bad.copy.push(x.id + ' without an answer');
        if (!says.includes(bare(t.w.Prep.esc(x.model)))) bad.none.push(x.id);
      }
      const r = JSON.parse(t.local['prepSite.v1']).scen.items[x.id];
      if (!own && typed && r.got !== 0) bad.none.push(x.id + ' ' + r.got);
      t.click('#next');
    });
    last[own] = t;
  });
  none('every task has one main button, before and after the answer', bad.main.concat(bad.after));
  none('and few others', bad.many);
  none('each output is complete, and each of its lines can wrap', bad.cut);
  check('the look of the page lets it wrap', /#run pre \{ white-space: pre-wrap;/.test(fs.readFileSync(path.join(SITE, 'scenarios.html'), 'utf8')));
  none('aligned columns are a table, but the file for a script stays a file', bad.table);
  none('with nothing written the button shows the answer, then it checks yours', bad.button);
  none('no amount has its unit twice, and none reads like 16 % or 56 week', bad.unit);
  none('the steps come once, in the right order', bad.order);
  none('the copy button says what it is for, and copies the task and your answer', bad.copy);
  none('you see a good answer, and one that you only looked at has no points', bad.none);
  same('then the last screen', [shows(last[true]), shows(last[false])], ['done', 'done']);
  none('each missed task there says why', last[true].main.querySelectorAll('#missed small').filter((s) => text(s).replace(/^[\d, ]+of [\d, ]+points\. /, '').length < 12).map((s) => text(s.parentNode)));
  check('no page of tasks has a button that nobody understands', !['scenarios.html', 'workstyles.html', 'case.html'].some((f) => /for Claude|for feedback|criteria\./i.test(fs.readFileSync(path.join(SITE, f), 'utf8'))));
}
{
  // Right answers: a choice, an order and a query. And the words of a job that isn't yours.
  const t = goto('scenarios.html?role=support&start=1&count=5&types=rank'), up = () => t.main.querySelectorAll('#body .rank-item').map((r) => bare(r.querySelector('.body')));
  same('five steps on the line', t.segs, 'now - - - -');
  const x = t.w.SCEN.find((s) => s.type === 'rank' && s.title === t.at('#title')), want = x.items.map((i) => bare(t.w.Prep.fmt(i.t)));
  for (let i = 0; i < want.length; i++) for (let at = up().indexOf(want[i]); at > i; at--) t.event('click', t.main.querySelectorAll('#body .rank-item')[at].querySelectorAll('button')[0]);
  t.click('#submit');
  check('the right order is right', /^All \d+ in the right place\.$/.test(t.at('#verdict')), t.at('#verdict'));
  t.click('#next');
  same('and green on the line', t.segs, 'on now - - -');
  const sql = t.w.SCEN.find((s) => s.type === 'sql' && s.rubric), q = goto('scenarios.html?role=all&start=1&ids=' + sql.id);
  same('one task alone has no count', [q.at('#pos'), q.segs], ['', '']);
  q.type('#reply', sql.model).click('#submit');
  check('a good query has all points', new RegExp('^(\\d+) of \\1 points found').test(q.at('#fb')), q.at('#fb').slice(0, 60));
  q.click('#redo');
  same('it can be changed, and is still there', [q.main.querySelector('#reply').value === sql.model, q.at('#submit')], [true, 'Check my query']);
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
