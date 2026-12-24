// Tests the practice pages as far as that works without a browser: practice.html, mock.html, quiz.html, scenarios.html and the script
// that they share (site/practice.js). Each page runs here with the site's own data in a small stand-in for a browser tab, which
// draws the HTML into a tree and passes on clicks. The tests start sessions from the addresses that other pages use, answer the
// questions and look at the last screen.
// Run from the repository root: node tests/practice-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site'), read = (f) => fs.readFileSync(path.join(SITE, f), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 5).join('; '));

// ---------------------------------------------------------------- the tree of a page
const VOID = /^(br|hr|img|input|wbr|meta|link|path|circle|rect|line)$/;
const letters = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
class El {
  constructor(tag, attrs) {
    this.tagName = tag.toUpperCase(); this.tag = tag; this.attrs = attrs || {}; this.kids = []; this.parentNode = null; this.on = {}; this.style = {}; this.nodeType = 1;
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'option') { this.value = this.attrs.value || (this.attrs.type === 'checkbox' ? 'on' : ''); this.checked = 'checked' in this.attrs; }
  }
  has(k, on) { if (on === undefined) return k in this.attrs; if (on) this.attrs[k] = ''; else delete this.attrs[k]; return on; }
  get id() { return this.attrs.id || ''; } set id(v) { this.attrs.id = v; }
  get className() { return this.attrs['class'] || ''; } set className(v) { this.attrs['class'] = v; }
  get type() { return this.attrs.type || ''; } set type(v) { this.attrs.type = v; }
  get href() { return this.attrs.href || ''; } set href(v) { this.attrs.href = v; }
  get hidden() { return this.has('hidden'); } set hidden(v) { this.has('hidden', !!v); }
  get disabled() { return this.has('disabled'); } set disabled(v) { this.has('disabled', !!v); }
  get open() { return this.has('open'); } set open(v) { this.has('open', !!v); }
  get classList() {
    const e = this, all = () => e.className.split(' ').filter(Boolean), set = (l) => { e.className = l.join(' '); };
    return { contains: (c) => all().includes(c), add: (...c) => set([...new Set(all().concat(c))]), remove: (...c) => set(all().filter((x) => !c.includes(x))),
      toggle: (c, on) => { const now = on === undefined ? !all().includes(c) : !!on; set(all().filter((x) => x !== c).concat(now ? c : [])); return now; } };
  }
  get childNodes() { return this.kids; }
  get children() { return this.kids.filter((k) => k instanceof El); }
  get options() { return this.querySelectorAll('option'); }
  get firstChild() { return this.kids[0] || null; }
  get lastElementChild() { return this.children[this.children.length - 1] || null; }
  get textContent() { return this.kids.map((k) => (k instanceof El ? k.textContent : k)).join(''); }
  set textContent(v) { this.kids = v === '' ? [] : [String(v)]; }
  get innerHTML() { return this.html || ''; }
  set innerHTML(h) { this.html = h; this.kids = []; parse(h).kids.forEach((k) => this.appendChild(k)); if (this.tag === 'select') this.value = pickOf(this); }
  insertAdjacentHTML(at, h) { const up = this.parentNode, next = up && up.kids[up.kids.indexOf(this) + 1]; parse(h).kids.forEach((k) => (at === 'afterbegin' ? this.insertBefore(k, this.kids[0]) : at === 'beforebegin' ? up.insertBefore(k, this) : at === 'afterend' ? up.insertBefore(k, next) : this.appendChild(k))); }
  appendChild(k) { return this.insertBefore(k, null); }
  insertBefore(k, b) {
    if (k.tag === '#all') { k.kids.slice().forEach((x) => this.insertBefore(x, b)); return k; }
    if (k instanceof El) { k.remove(); k.parentNode = this; }
    const i = b ? this.kids.indexOf(b) : -1;
    if (i < 0) this.kids.push(k); else this.kids.splice(i, 0, k);
    return k;
  }
  removeChild(k) { this.kids = this.kids.filter((x) => x !== k); k.parentNode = null; return k; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  removeAttribute(k) { delete this.attrs[k]; }
  hasAttribute(k) { return k in this.attrs; }
  // One step of a selector: tag, #id, .class, [name], [name="value"], :checked, joined in any way.
  fits(s) {
    return s.match(/[#.:]?[\w-]+|\[[^\]]+\]/g).every((p) => {
      const [k, v] = p.replace(/[[\]"]/g, '').split('=');
      return p[0] === '#' ? this.id === p.slice(1) : p[0] === '.' ? this.classList.contains(p.slice(1)) : p === ':checked' ? this.checked : p[0] === '[' ? k in this.attrs && (v === undefined || this.attrs[k] === v) : this.tag === p;
    });
  }
  matches(sel) {
    return sel.split(',').some((s) => {
      const steps = s.trim().split(/\s+/);
      if (!this.fits(steps.pop())) return false;
      for (let x = this.parentNode; steps.length && x; x = x.parentNode) if (x.fits(steps[steps.length - 1])) steps.pop();
      return !steps.length;
    });
  }
  querySelectorAll(sel) { return this.children.reduce((all, k) => all.concat(k.matches(sel) ? [k] : [], k.querySelectorAll(sel)), []); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { return this.matches(sel) ? this : this.parentNode && this.parentNode.closest(sel); }
  contains(x) { for (; x; x = x.parentNode) if (x === this) return true; return false; }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  dispatchEvent(e) { fire(e.type, this, e); }
  getBoundingClientRect() { return { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 }; }
  focus() { El.active = this; } blur() {} select() {} scrollIntoView() {}
}
const pickOf = (s) => { const all = s.querySelectorAll('option'), o = all.find((x) => 'selected' in x.attrs) || all[0]; return o ? o.attrs.value || o.textContent : ''; };
function parse(html) {
  const top = new El('#all');
  let at = top;
  String(html).replace(/<!--[\s\S]*?-->/g, '').split(/(<\/?[a-zA-Z][^<>]*>)/).forEach((x, i) => {
    if (i % 2 === 0) { if (x) at.kids.push(letters(x)); return; }
    const m = /^<(\/?)([\w-]+)([\s\S]*)>$/.exec(x), tag = m[2].toLowerCase(), attrs = {};
    if (m[1]) { for (let e = at; e; e = e.parentNode) if (e.tag === tag) { at = e.parentNode; break; } return; }
    m[3].replace(/([\w:-]+)(?:="([^"]*)")?/g, (all, k, v) => { attrs[k] = letters(v || ''); });
    const e = new El(tag, attrs);
    e.parentNode = at; at.kids.push(e);
    if (!VOID.test(tag) && !/\/\s*$/.test(m[3])) at = e;
  });
  top.querySelectorAll('select').forEach((s) => { s.value = pickOf(s); });
  top.kids.forEach((k) => { if (k instanceof El) k.parentNode = null; });
  return top;
}
// An event goes up from its target to the document. A click on a label's box or on a choice changes it first, as in a browser.
function fire(type, target, more) {
  const e = Object.assign({ type, target, defaultPrevented: false, stopPropagation() {}, preventDefault() { this.defaultPrevented = true; } }, more, { target });
  for (let x = target; x; x = x.parentNode) { if (x['on' + type]) x['on' + type](e); (x.on[type] || []).slice().forEach((fn) => fn.call(x, e)); if (!x.parentNode && x.up) (x.up[type] || []).slice().forEach((fn) => fn(e)); }
  return e;
}
// What a reader sees: nothing that is hidden, and of a closed <details> only its summary.
const shut = (e) => e.hidden || e.classList.contains('hidden') || /^(script|style)$/.test(e.tag);
const seen = (e) => (!(e instanceof El) ? e : shut(e) ? '' : (e.tag === 'details' && !e.open ? e.kids.filter((k) => k.tag === 'summary') : e.kids).map(seen).join(e.tag === 'code' || e.tag === 'pre' ? '' : ' '));
const text = (e) => (e ? seen(e).replace(/\s+/g, ' ').trim() : '');
const visible = (e) => { for (let x = e, from = null; x; from = x, x = x.parentNode) if (shut(x) || (x.tag === 'details' && !x.open && from && from.tag !== 'summary')) return false; return true; };

// ---------------------------------------------------------------- a page in a tab
const CODE = {}, script = (f) => (CODE[f] = CODE[f] || new vm.Script(read(f), { filename: f }));
const PAGES = ['practice.html', 'mock.html', 'quiz.html', 'scenarios.html', 'index.html'], HTML = {}, TAGS = {}, OWN = {};
PAGES.forEach((f) => {
  HTML[f] = read(f);
  TAGS[f] = (HTML[f].match(/<script src="[^"]+"/g) || []).map((x) => x.slice(13, -1));
  OWN[f] = new vm.Script(HTML[f].match(/<script>[\s\S]*?<\/script>/g).map((x) => x.slice(8, -9)).join('\n'), { filename: f });
});
// open(address, box, how): a page. box: the saved progress of the browser ({ local, session }), which outlives the page. how: the
// type of the visit ('navigate', 'reload' or 'back_forward').
function open(address, box, how) {
  box = box || {}; box.local = box.local || {}; box.session = box.session || {};
  const u = new URL('file:///site/' + address), page = u.pathname.split('/').pop(), store = (b) => ({ getItem: (k) => (k in b ? b[k] : null), setItem: (k, v) => { b[k] = String(v); }, removeItem: (k) => { delete b[k]; } });
  const body = new El('body'), onDocument = {}, t = { box, went: null, address };
  body.up = onDocument;
  body.innerHTML = /<body>([\s\S]*?)<script/.exec(HTML[page])[1];
  El.active = body;
  const location = { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, origin: 'null', replace: (to) => { t.went = to; }, assign: (to) => { t.went = to; } };
  Object.defineProperty(location, 'href', { get: () => u.href, set: (to) => { t.went = to; } });
  const w = t.w = { console, URLSearchParams, setTimeout: () => 0, clearTimeout() {}, setInterval: (fn) => { t.tick = fn; return 1; }, clearInterval: () => { t.tick = null; }, navigator: {}, scrollTo() {}, addEventListener() {}, confirm: () => true, alert() {},
    Event: function (type, o) { Object.assign(this, { type }, o); }, performance: { getEntriesByType: () => [{ type: how || 'navigate' }] }, localStorage: store(box.local), sessionStorage: store(box.session), history: { replaceState() {}, pushState() {} }, location,
    document: { title: '', readyState: 'complete', body, documentElement: new El('html'), createElement: (x) => new El(x), createDocumentFragment: () => new El('#all'), createTextNode: (x) => x, addEventListener: (k, fn) => { (onDocument[k] = onDocument[k] || []).push(fn); },
      head: { appendChild: (s) => { if (s.tag !== 'script') return; if (s.src === 'gloss.js' || s.src === 'search.js') { s.onload && s.onload(); return; } if (fs.existsSync(path.join(SITE, s.src))) { w.run(s.src); s.onload(); } else s.onerror(); } },
      getElementById: (id) => body.querySelector('#' + id), querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s), get activeElement() { return El.active; } } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => script(f).runInContext(w);
  // The search and the word marks draw into the page from outside: their own tests look at them. Only the start page needs the search.
  TAGS[page].filter((f) => f !== 'search.js' || page === 'index.html').forEach(w.run);
  w.Prep.nav = (x) => { t.menu = x; };
  OWN[page].runInContext(w);
  t.body = body; t.main = body.querySelector('main');
  t.one = (sel) => { const e = typeof sel === 'string' ? body.querySelectorAll(sel).filter(visible)[0] : sel; if (!e) throw new Error('no ' + sel + ' on ' + address + ': ' + text(t.main).slice(0, 120)); return e; };
  t.click = (sel) => { const e = t.one(sel); if (e.type === 'checkbox') e.checked = !e.checked; fire('click', e); if (e.type === 'checkbox') fire('change', e); return t; };
  t.at = (sel) => { const e = body.querySelector(sel); return e && visible(e) ? text(e) : ''; };
  t.all = (sel) => body.querySelectorAll(sel).filter(visible);
  Object.defineProperty(t, 'state', { get: () => JSON.parse(box.local['prepSite.v1'] || '{}') });
  return t;
}

// ---------------------------------------------------------------- what every screen must keep to
const WORDS = /\b(subjects?|guides?|sheets?|sections?|lessons?|exercises?|scenarios?|blocks?|pieces?|patterns?|items?)\b|more important|less important|can skip|[\u2013\u2014]/i, faults = { primary: [], words: [], links: [], many: [], broken: [] };
const OLD = /^(\.\.\/|[^?#]*\/)?(guide|interview|study|paths|roles|index|start)\.html/;
function look(t, name, most) {
  const mine = t.all('.btn, button').filter((b) => b.classList.contains('primary')), all = t.all('a, button, input, select, textarea, summary');
  if (mine.length > 1) faults.primary.push(name + ': ' + mine.map(text).join(' | '));
  if (most && all.length > most) faults.many.push(name + ': ' + all.length);
  t.all('h1, h2, a, button, summary, label, .eyebrow, .stepline, .lead, .hint, .m').forEach((e) => {
    const x = text(e);
    if (!e.closest('[data-from-data]') && x.length < 90 && WORDS.test(x)) faults.words.push(name + ': ' + x.slice(0, 60));
  });
  t.all('a').forEach((a) => {
    const h = a.getAttribute('href') || '';
    if (/^(https?:|#)/.test(h)) return;
    if (!h || !fs.existsSync(path.join(SITE, h.split(/[?#]/)[0]))) faults.links.push(name + ': ' + (h || 'no address: ' + text(a)));
    else if (OLD.test(h)) faults.links.push(name + ': old page ' + h);
  });
  const said = text(t.main);
  if (/undefined|NaN|\[object|\*\*|\[\[/.test(said)) faults.broken.push(name + ': ' + /.{0,30}(undefined|NaN|\[object|\*\*|\[\[).{0,20}/.exec(said)[0]);
  return t;
}

// ---------------------------------------------------------------- practice.js
const HOUR = 3600000, DAY = 24 * HOUR, NOW = Date.now(), PLAN = 'job=aws-support&kind=tech&time=1d', o = { job: 'aws-support', kind: 'tech', time: '1d', role: 'support' };
const full = open('scenarios.html?role=support'), X = full.w.Practice, A = full.w.Ask, P = full.w.Prep, SP = full.w.StudyPlan;
// A browser whose log has these ratings: { ref: 'got' or 'again' }, made ago (ms), and the marks of a plan.
function rated(list, ago, change) {
  const log = Object.keys(list).map((ref, i) => ({ v: 1, uid: 'u' + i + ref, at: new Date(NOW - (ago || HOUR)).toISOString(), kind: 'say', id: A.keyOf(ref), rate: list[ref], role: 'support' })), s = { log };
  if (change) change(s);
  return { local: { 'prepSite.v1': JSON.stringify(s) }, session: {} };
}
same('one of many', [X.many(1, 'task'), X.many(3, 'task'), X.many(2, 'reply', 'replies')], ['1 task', '3 tasks', '2 replies']);
{
  const ids = A.plan(o).sets[0].refs.map(A.topicOf).concat(A.plan(o).sets.map((s) => A.topicOf(s.refs[0])));
  check('topics in a few words', X.names(['dns'], 2) === 'DNS' && / and \d+ more$/.test(X.names(ids, 1)) && !/:/.test(X.names(ids, 9)), X.names(ids, 1));
  same('the same words as in the titles of the sets, so no name holds a comma', [X.names(['agents', 'rag', 'ml']), X.names(['ps-project', 'agents']), X.short('agents'), X.short('dbt'), X.names(['no-topic']), X.short('no-topic')], ['Agents, RAG, language models', 'Agents', 'Agents', 'dbt', '', '']);
}
same('the first sentence of a reason', X.sentence('Private DNS changes what a name means inside this VPC. The rest is long.'), 'Private DNS changes what a name means inside this VPC.');
same('a very short one gets the next one too', X.sentence('Correct. A lease has an end date. More text here.'), 'Correct. A lease has an end date.');
same('a cut closes its mark', (X.sentence('`' + 'word '.repeat(60) + '`.').split('`').length - 1) % 2, 0);
same('a key point as a reminder: its bold name', X.brief('<b>The number:</b> say how many users.'), 'The number');
same('or its first sentence, as safe HTML', X.brief('Say &lt;24 hours&gt; first. Then the rest.'), 'Say &lt;24 hours&gt; first');
check('a long one is cut at 14 words', X.brief('one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen').split(' ').length <= 14);
same('a day', [X.day(P.today()), X.day('2026-03-04 10:00')], ['Today', 'Mar 4']);

// The kinds of tasks: each task of the data belongs to one, with a name of its own.
{
  const types = [].concat(...X.TYPES.map((k) => k.id.split(','))), all = full.w.SCEN, kinds = X.kinds(all);
  none('each type of task has one kind', all.map((x) => x.type).filter((t) => types.filter((y) => y === t).length !== 1));
  same('the kinds hold every task once', kinds.filter((k) => !k.live).reduce((n, k) => n + k.n, 0), all.length);
  check('the live ones come first', kinds.slice(0, 4).every((k) => k.live && A.KINDS[k.id] === k.name && /^case\.html\?/.test(k.href)), kinds.slice(0, 4).map((k) => k.name).join());
  same('no two kinds have the same name', new Set(kinds.map((k) => k.name)).size, kinds.length);
}

// What a mock interview asks.
{
  const p = A.plan(o), set2 = p.sets[1].refs, first = p.sets[0].refs, other = A.topic('terraform').core[0];
  same('a set asks its own questions', X.pick({ set: 2, n: 5 }, o).refs, set2);
  const wrong = {}; first.forEach((r) => { wrong[r] = 'again'; }); wrong[other] = 'again';
  const w = open('mock.html?set=2&' + PLAN + '&role=support', rated(wrong)).w, got = w.Practice.pick({ set: 2, n: 5 }, o);
  check('and up to 3 older ones of the same plan that were rated Not yet', got.older === Math.min(3, first.length) && got.refs.slice(set2.length).every((r) => first.includes(r)), JSON.stringify(got));
  const now = open('mock.html?set=2&' + PLAN + '&role=support', rated(wrong, 60000)).w.Practice;
  same('but not the ones of the last 10 minutes', now.pick({ set: 2, n: 5 }, o).older, 0);
  same('"the ones I rated Not yet" has them all', now.pick({ again: true, n: 10 }).refs.slice().sort(), Object.keys(wrong).sort());
  same('a set that does not exist asks nothing', X.pick({ set: 99, n: 5 }, o), null);
  const topic = X.pick({ topics: ['dns'], n: 5 });
  check('a topic asks its own questions', topic.refs.length > 0 && topic.refs.every((r) => A.topicOf(r) === 'dns'), JSON.stringify(topic));
  const ten = X.pick({ n: 10 }, o).refs;
  check('10 questions of the plan', ten.length === 10 && new Set(ten).size === 10 && ten.every((r) => A.list(o).some((y) => y.ref === r)), ten.length);
  const known = {}; known[set2[0]] = 'got'; known[set2[1]] = 'again';
  same('the ones rated Not yet come first, then new ones, then known ones', open('practice.html?role=support', rated(known)).w.Practice.best(set2.slice(0, 3), 3), [set2[1], set2[2], set2[0]]);
}

// The one thing to do next in a plan: learn a set, say it, then the next set. For an online test, a quick quiz takes the place of the mock.
{
  const box = { local: {}, session: {} }, w = open('practice.html?' + PLAN + '&role=support', box).w, S = w.Practice, Q = w.Ask, sets = Q.plan(o).sets;
  const a = S.next(o);
  check('first learn set 1, with the time that the plan page shows for the set', a.set === 1 && a.what === 'learn' && /^learn\.html\?set=1&job=aws-support/.test(a.href) && a.line === '5 questions, about 15 min' && sets[0].minutes === 15, JSON.stringify(a));
  sets[0].refs.forEach((r) => Q.rate(r, 'got'));
  const b = S.next(o);
  check('then its mock interview, with the time that is left of the set', b.set === 1 && b.what === 'mock' && /^mock\.html\?set=1&/.test(b.href) && b.line === 'Mock interview, 5 questions, about 5 min', JSON.stringify(b));
  Q.mark(o, 1, 'mocked');
  const c = S.next(o);
  check('then set 2', c.set === 2 && c.what === 'learn', JSON.stringify(c));
  sets.forEach((s) => { s.refs.forEach((r) => Q.rate(r, 'got')); Q.mark(o, s.num, 'mocked'); });
  const d = S.next(o);
  check('a plan that is done offers a mixed mock', d.what === 'again' && /^mock\.html\?job=aws-support.*&n=5/.test(d.href), JSON.stringify(d));
  const test = Object.assign({}, o, { kind: 'test' });
  if (Q.plan(test).test) {
    Q.plan(test).sets[0].refs.forEach((r) => Q.rate(r, 'got'));
    const e = S.next(test);
    check('for an online test: the quick quiz of the set', e.what === 'quiz' && /^quiz\.html\?set=1&count=10&start=1&/.test(e.href), JSON.stringify(e));
  }
  const call = Object.assign({}, o, { kind: 'recruiter' });
  Q.plan(call).sets.filter((s) => !s.later).forEach((s) => Q.mark(call, s.num, 'mocked'));
  const g = S.next(call);
  check('after the sets that are enough: back to the plan', g.what === 'plan' && g.title === 'Your ' + Q.plan(call).enough + ' sets are done' && g.label === 'Back to my plan' && /^plan\.html\?job=aws-support&kind=recruiter/.test(g.href), JSON.stringify(g));
  same('no plan, no next step', S.next(null), null);
}

// ---------------------------------------------------------------- practice.html
{
  const t = look(open('practice.html?role=support', rated({}, 0, (s) => { s.quizHistory = [{ when: '2026-03-04 10:00', mode: 'quiz', right: 7, total: 10, topics: ['dns'] }, { when: '2026-03-04 10:01', mode: 'retry', right: 1, total: 3, topics: ['dns'] }, { when: '2026-03-05 10:00', mode: 'mock', right: 4, total: 6, topics: ['dns'] }]; })), 'practice.html', 20);
  same('no choice that holds nothing: no question is rated Not yet, and no quiz question was missed', t.all('[data-from]').map(text), ['Most asked for my job', 'A topic', 'Everything for my job', 'A topic']);
  same('three choices, and the mock interview is the main one', [t.all('h2').map(text).filter((h) => /Mock interview|Quick quiz|Tasks/.test(h)).length, t.all('.primary').map(text)], [3, ['Start']]);
  same('my results stay closed until they are opened', t.all('.results li').length, 0);
  t.body.querySelectorAll('details').forEach((d) => { d.open = true; });
  const start = (x) => x.all('.go').map((a) => a.getAttribute('href'));
  check('without a plan both buttons start with the whole job', /^mock\.html\?n=5&role=support/.test(start(t)[0]) && /^quiz\.html\?count=10&start=1&role=support/.test(start(t)[1]), start(t).join());
  t.click('#mock [data-from="topic"]');
  check('a topic has to be chosen first', t.one('#mock .go').getAttribute('aria-disabled') === 'true' && start(t)[0] === null);
  t.click('#mock [data-topic]');
  check('then Start opens it', /^mock\.html\?topic=[\w-]+&n=5/.test(start(t)[0]), start(t)[0]);
  t.click('#mock [data-m="10"]');
  check('10 questions', /[?&]n=10&/.test(start(t)[0]), start(t)[0]);
  const type = (x, sel, v) => { const f = x.one(sel); f.value = String(v); fire('input', f); fire('change', f); };
  type(t, '#mock .many input', 7);
  check('any other number: 7', /[?&]n=7&/.test(start(t)[0]) && t.state.many.mock === 7 && !t.all('#mock [data-m]').some((b) => b.getAttribute('aria-pressed') === 'true'), start(t)[0]);
  type(t, '#quiz .many input', 33); type(t, '#tasks .many input', 4);
  check('the quick quiz and the tasks too', /[?&]count=33&/.test(start(t)[1]) && t.at('#quiz .go') === 'Start 33 questions' && t.all('#kinds a').every((a) => /[?&](n|count)=4(&|$)/.test(a.getAttribute('href'))), [start(t)[1], t.at('#quiz .go')].concat(t.all('#kinds a').map((a) => a.getAttribute('href'))).join());
  type(t, '#quiz .many input', 0); type(t, '#quiz .many input', '');
  check('no number changes nothing', t.state.many.quiz === 33);
  t.w.Prep.setMany('mock', t.w.Prep.ALL, true);
  check('all of them', /[?&]n=all&/.test(start(t)[0]), start(t)[0]);
  {
    const seven = { local: { 'prepSite.v1': JSON.stringify({ many: { mock: 7, quiz: 12, task: 2 } }) } }, y = (a) => open(a, { local: Object.assign({}, seven.local) });
    check('every start keeps the number: a mock interview, a quick quiz and tasks', /of 7$/.test(y('mock.html?topic=dns,tls,http&role=support').at('.where')) && /of 12\b/.test(y('quiz.html?topics=all&start=1&role=support').at('#qProgress')) && /of 2$/.test(y('scenarios.html?types=sql&start=1&role=support').at('#pos')),
      [y('mock.html?topic=dns,tls,http&role=support').at('.where'), y('quiz.html?topics=all&start=1&role=support').at('#qProgress'), y('scenarios.html?types=sql&start=1&role=support').at('#pos')].join(' | '));
  }
  const p = open('practice.html?' + PLAN + '&role=support');
  check('with a plan both start with the plan', /^mock\.html\?job=aws-support&/.test(start(p)[0]) && /^quiz\.html\?count=10&start=1&job=aws-support&/.test(start(p)[1]), start(p).join());
  check('a page without a job works too', open('practice.html?role=all').all('.go').length === 2);
  same('and one choice alone is not shown', open('practice.html?role=all').all('#mock [data-from]').length, 0);
  {
    // Set 1 is learned, and a question of set 2 is rated Not yet.
    const sets = A.plan(o).sets, half = open('practice.html?' + PLAN + '&role=support', rated(Object.assign({ [sets[1].refs[0]]: 'again' }, ...sets[0].refs.map((r) => ({ [r]: 'got' })))));
    same('a set has the title of the plan page', half.at('#mock .what'), 'Set 1: ' + sets[0].title);
    same('the questions rated Not yet are a choice, with their number', half.all('#mock [data-from]').map(text), ['From my plan', 'A topic', 'Rated Not yet (1)']);
  }
  // A plan for an online test: the quick quiz is the main card, and the tasks of such tests come first.
  const e = look(open('practice.html?job=data-analyst&kind=test&time=1d&role=analyst'), 'practice.html, an online test', 20), shown = e.all('#kinds b').map(text), live = Object.values(A.KINDS);
  same('for an online test the quick quiz comes first, and it has the main button', [e.all('h2').map(text).slice(0, 3), e.all('.primary').map(text), e.one('#quiz').className], [['Quick quiz', 'Tasks', 'Mock interview'], ['Start 10 questions'], 'nextup']);
  e.body.querySelector('#kinds details').open = true;
  const rows = e.all('#kinds b').map(text);
  check('its tasks start with SQL and numbers, and the talks of a live round are last', shown.length === 6 && shown[0] === 'Write SQL' && shown[1] === 'Work out the numbers' && live.every((x) => rows.slice(-live.length).includes(x)), rows.join(', '));
  same('in another plan the tasks keep their order', p.all('#kinds b').map(text)[0], A.KINDS.fault);
  check('its buttons keep the plan too', start(e).length === 2 && start(e).every((h) => /[?&]job=data-analyst&kind=test&/.test(h)), start(e).join());
  same('and have one line for each session, without the retries, the newest first', t.all('.results li').map(text), ['Mock interview Mar 5: DNS 4 of 6', 'Quick quiz Mar 4: DNS 7 of 10']);
}

// ---------------------------------------------------------------- the job field of the start page (index.html, with the results of search.js)
{
  const t = open('index.html?role=all'), rows = () => t.all('#jobFind .ss-r').map(text), type = (x) => { const f = t.one('#jobFind input'); f.value = x; fire('input', f); return rows(); };
  const a = type('amazon'), at = t.w.CARDS.filter((c) => /^Amazon/.test(c.employer)).length;
  check('an employer finds the jobs that are reported there, most reports first, and its openings after them', /^Cloud support engineer Amazon, \d+ reports$/.test(a[0]) && a.slice(0, 4).every((x) => /Amazon, \d+ reports?$/.test(x)) && a.length === 4 + at && a.slice(4).every((x) => /^Amazon Web Services: /.test(x)), a.join(' | '));
  check('an employer without an opening finds its jobs too', /^Software engineer Stripe, \d+ reports$/.test(type('stripe')[0]), rows().join(' | '));
  check('a job title stays the first result', /^Data analyst /.test(type('data analyst')[0]) && /^Support engineer /.test(type('support')[0]) && !rows().some((x) => /reports?$/.test(x)), rows().join(' | '));
  same('without a result there is a hint, and nothing to tap that is no job', [type('qwxzy'), t.at('#jobFind .ss-note')], [[], 'Nothing found for "qwxzy". Try a job title, such as data analyst.']);
  fire('keydown', t.one('#jobFind input'), { key: 'Enter' });
  same('and Return stays on the page', t.went, null);
  type('amazon'); t.click(t.all('#jobFind .ss-r')[0]);
  same('a tap picks the job', t.at('.chosen b'), 'Cloud support engineer');
  t.click('#make');
  check('and its plan opens', /^plan\.html\?job=aws-support&kind=tech&time=1d/.test(t.went), t.went);
}

// ---------------------------------------------------------------- mock.html
// Goes through a mock interview. how: a letter for each question, g (Got it) or a (Not yet). The last one repeats.
function mock(t, how, ticks) {
  const seenRefs = [];
  for (let i = 0; t.body.querySelector('#done') && i < 40; i++) {
    seenRefs.push(t.at('h1'));
    t.click('#done');
    t.all('[data-i]').slice(0, ticks).forEach((c) => t.click(c));
    t.click('[data-r="' + (how[Math.min(i, how.length - 1)] === 'g' ? 'got' : 'again') + '"]');
  }
  return seenRefs;
}
{
  const address = 'mock.html?set=1&' + PLAN + '&role=support', box = { local: {} }, t = look(open(address, box), 'mock, a question', 4), n = A.plan(o).sets[0].refs.length;
  check('one question with its number and one button', t.at('.where') === 'Question 1 of ' + n && t.all('button').map(text).join() === 'I have answered', t.at('.where'));
  check('no part of the answer before the tap', !t.body.querySelector('.answer') && !t.body.querySelector('[data-i]'));
  t.click('#done');
  look(t, 'mock, the answer', 24);
  check('then the points to tick, the short answer closed, and two buttons', t.all('[data-i]').length > 1 && t.at('.answer h2') === 'What a good answer has' && !t.one('.answer details').open && t.all('#dock button').map(text).join() === 'Not yet,Got it');
  t.click(t.all('[data-i]')[0]); t.click('[data-r="again"]');
  same('the next question', t.at('.where'), 'Question 2 of ' + n);
  const re = open(address, box, 'reload');
  same('a reload goes on at the same question', [re.at('.where'), re.at('h1')], [t.at('.where'), t.at('h1')]);
  const asked = mock(re, 'g', 2);
  same('a question rated Not yet comes back once at the end', asked.length, n);
  look(re, 'mock, the last screen');
  same('the first rating counts', re.at('.score h1'), 'You had ' + (n - 1) + ' of ' + n);
  check('the missed one names the points to add', /Got it on the second try/.test(re.at('.over li')) && /Add next time/.test(re.at('.over li')), re.at('.over li'));
  check('its link opens the answer', /^learn\.html\?topic=/.test(re.one('.over a').href), re.one('.over a').href);
  const log = re.state.log.filter((e) => e.kind === 'say');
  same('each rating is saved once, the second round as a repeat', [log.length, log.filter((e) => e.repeat).length], [n + 1, 1]);
  same('the set is marked as done', [open('practice.html?role=support', box).w.Ask.plan(o).sets[0].mocked, re.state.quizHistory.length], [true, 1]);
  const back = open(address, box, 'back_forward');
  same('on the way back the last screen is there, and nothing is saved twice', [back.at('.score h1'), back.state.log.length, back.state.quizHistory.length], [re.at('.score h1'), re.state.log.length, 1]);
  same('a new visit asks again', open(address, box, 'navigate').at('.where').slice(0, 10), 'Question 1');
}
{
  const t = open('mock.html?topic=dns&n=5&role=support'), asked = mock(t, 'g', 0);
  check('a topic, all known', asked.length > 0 && t.at('.score h1') === 'You had ' + asked.length + ' of ' + asked.length && !t.all('.over li').length, t.at('.score h1'));
  look(t, 'mock of a topic, the last screen');
  same('without a tick no point is called missing', t.state.log.filter((e) => e.pts).length, 0);
  const no = look(open('mock.html?again=1&role=support'), 'mock, nothing to repeat');
  same('nothing rated Not yet', no.at('h1'), 'Nothing to repeat');
  const job = open('mock.html?n=5&role=support'), top = A.list({ job: 'aws-support', kind: 'tech' }).slice(0, 5).map((y) => A.q(y.ref).ask);
  check('without a plan: the most asked questions of the job', job.at('.where') === 'Question 1 of 5' && mock(job, 'g', 0).every((h) => top.some((ask) => h.includes(ask))), job.at('.where'));
  check('then 5 new ones of these', /^Next Most asked for my job How many Again with 5 new questions$/.test(job.at('.nextup')), job.at('.nextup'));
  check('without a job it goes to Practice', /^practice\.html/.test(open('mock.html?role=all').went || ''));
  check('the set of an online test is a quick quiz', /^quiz\.html\?set=1&/.test(open('mock.html?set=1&job=aws-support&kind=test&time=1d&role=support').went || ''));
  const slow = open('mock.html?topic=dns&n=5&role=support');
  slow.w.Date = class extends Date { static now() { return NOW + 121000 + (Date.now() - NOW); } };
  check('the clock counts up', /^\d+:\d\d$/.test(slow.at('#clock')), slow.at('#clock'));
}

// ---------------------------------------------------------------- quiz.html
const screen = (t, ids) => ids.filter((id) => visible(t.body.querySelector('#' + id))).join();
const quizAt = (t) => screen(t, ['wait', 'setup', 'quiz', 'results']);
// Answers the questions on the screen: r right, w wrong. Returns their ids. see: called on each question.
function play(t, how, see) {
  const ids = [], F = t.w.Prep.fmt, plain = (h) => parse(h).textContent;
  for (let i = 0; quizAt(t) === 'quiz' && i < 60; i++) {
    if (see) see();
    if (visible(t.body.querySelector('#reveal'))) t.click('#reveal');
    const opts = t.all('#qOpts .opt'), of = (b) => b.lastElementChild.textContent, q = t.w.QUESTIONS.find((x) => x.o.length === opts.length && x.o.every((y) => opts.some((b) => of(b) === plain(F(y)))));
    const good = q.a.map((k) => plain(F(q.o[k]))), right = how[Math.min(i, how.length - 1)] === 'r';
    (right ? opts.filter((b) => good.includes(of(b))) : [opts.find((b) => !good.includes(of(b)))]).forEach((b) => t.click(b));
    ids.push(q.id);
    t.click('[data-conf="sure"]');
    if (quizAt(t) === 'quiz' && t.body.querySelector('#qFeedback').firstChild && visible(t.body.querySelector('#next'))) t.click('#next');
  }
  return ids;
}
{
  const t = look(open('quiz.html?role=support'), 'the start of a quiz', 14);
  same('without start=1 the start screen shows', [quizAt(t), t.at('h1')], ['setup', 'Quick quiz']);
  check('one tap starts 10 questions', /^Start 10 questions$/.test(text(t.all('.primary')[0])), t.all('.primary').map(text).join());
  t.click('.primary');
  check('and does', quizAt(t) === 'quiz' && /of 10\b/.test(t.at('#qProgress')), t.at('#qProgress'));
  look(t, 'a question of the quiz', 10);
}
{
  const box = { local: {} }, t = open('quiz.html?subjects=dns,tls&count=5&start=1&role=support', box), topics = full.w.PICKS, mine = (topics.dns.q + ' ' + topics.tls.q).split(/\s+/);
  same('the old address with topics starts at once', quizAt(t), 'quiz');
  const ids = play(t, 'rwrrr');
  // The wrong one comes back at the end of the session, so its id is there twice.
  check('with questions of these topics', new Set(ids).size === 5 && ids.length === 6 && ids.every((id) => mine.includes(id)), ids.join());
  look(t, 'the last screen of the quiz');
  same('how many were right', [quizAt(t), t.at('.score h1')], ['results', '4 of 5 right']);
  const row = t.all('#results .rows2 a')[0];
  check('the missed one, its reason and a link to the question', row && /^learn\.html\?/.test(row.href) && text(row).length > 40, row && row.href);
  same('one thing to do next', t.all('#results .primary').length, 1);
  same('the session is in my results', t.state.quizHistory.map((x) => [x.right, x.total]), [[4, 5]]);
  t.click('#retryMissed'); play(t, 'r');
  same('asking the missed one again is no new result', open('practice.html?role=support', box).w.Practice.sessions().length, 1);
}
// How long a quiz gets when everything is missed: each question comes once more at most, never with its answer still on the mind, and the
// page says so before it happens.
{
  const says = [], notes = [], bars = [], t = open('quiz.html?subjects=dns,tls&count=10&start=1&role=support'), ids = play(t, 'w', () => { says.push(t.at('#qProgress')); notes.push(t.at('#qNote')); bars.push(parseInt(t.body.querySelector('#qBar').style.width, 10)); });
  const times = {}, near = []; ids.forEach((id, i) => { if (id in times && i - times[id][0] < 3) near.push(id); (times[id] = times[id] || []).push(i); });
  check('a missed question comes back once, after 2 others or more', Object.keys(times).length === 10 && Object.values(times).every((x) => x.length <= 2) && !near.length, ids.length + ' ' + near.join());
  same('the counter says at the start what happens to missed ones, and then how many come back', [says[0], notes[0], says[1], notes[1]], ['Question 1 of 10', 'The ones you miss come once more.', 'Question 2 of 10', '1 missed question comes once more.']);
  check('and how many are left', says.some((x) => /^Once more, then \d+ left$/.test(x)) && /^(Once more, the last one|Question 10 of 10)$/.test(says[says.length - 1]) && says.every((x) => /^(Question \d+ of 10$|Once more)/.test(x)), says.join(' | '));
  same('the last screen shows 5 of them, and the others closed', [t.all('#rMissed li').length, t.at('#rOthersN'), t.body.querySelector('#rOthersL').querySelectorAll('li').length], [5, '5 more', 5]);
  check('the bar never goes back', bars.every((x, i) => !i || x >= bars[i - 1]) && bars[bars.length - 1] > 80, bars.join());
  t.click('#retryMissed'); const again = play(t, 'w');
  same('a round with the missed ones asks each of them once', [again.length, new Set(again).size], [10, 10]);
  check('the start screen says it too', /come once more/.test(open('quiz.html?role=support').at('#setup .lead')));
}
{
  const ids = full.w.PICKS.dns.q.split(/\s+/).slice(0, 3), t = open('quiz.html?ids=' + ids.join() + '&start=1&role=support');
  same('ids= asks exactly these', play(t, 'r').slice().sort(), ids.slice().sort());
  const c = open('quiz.html?subjects=dns&count=10&start=1&check=1&role=support');
  check('the check of a topic starts at once', quizAt(c) === 'quiz', quizAt(c));
  const box = { local: {} }, p = open('quiz.html?set=1&job=aws-support&kind=test&time=1d&count=10&start=1&role=support', box), test = { job: 'aws-support', kind: 'test', time: '1d', role: 'support' };
  check('the quiz of a set starts at once', quizAt(p) === 'quiz');
  play(p, 'r');
  look(p, 'the last screen of the quiz of a set');
  same('and marks the set as done', open('practice.html?role=support', box).w.Ask.plan(test).sets[0].mocked, true);
  const gone = look(open('quiz.html?subjects=nothing-here&count=10&start=1&role=support'), 'a quiz of a topic that is gone');
  check('a topic that is gone gives a message, not other questions', quizAt(gone) === 'setup' && gone.at('#msg').length > 10, gone.at('#msg'));
}

// ---------------------------------------------------------------- scenarios.html
const taskAt = (t) => screen(t, ['wait', 'start', 'run', 'done']);
const taskOn = (t) => t.w.SCEN.find((x) => x.title === t.body.querySelector('#title').firstChild);
// Does the tasks on the screen with choices: r right, w wrong. Returns their ids.
function work(t, how) {
  const ids = [], F = t.w.Prep.fmt, plain = (h) => parse(h).textContent;
  for (let i = 0; taskAt(t) === 'run' && i < 40; i++) {
    const x = taskOn(t), good = how[Math.min(i, how.length - 1)] === 'r', by = (o1) => t.all('#body .opt, #body .jopt').find((b) => b.textContent.includes(plain(F(o1.t))));
    ids.push(x.id);
    if (x.type === 'judge') { t.click(by(x.options[good ? x.best : x.worst]).querySelector('[data-k="most"]')); t.click(by(x.options[good ? x.worst : x.best]).querySelector('[data-k="least"]')); }
    else if (x.options) t.click(by(x.options[good ? x.a : x.a ? 0 : 1]));
    else if (x.type !== 'rank') { const f = t.one('#reply'); f.value = good ? x.model : 'too short to be right, but long enough to be an answer that the page checks for its points and its length'; fire('input', f); }
    t.click('#submit');
    if (t.body.querySelector('#saveR')) { if (good) t.all('#rub input').forEach((c) => { c.checked = true; }); t.click('#saveR'); }
    t.click('#next');
  }
  return ids;
}
{
  const t = look(open('scenarios.html?role=support'), 'the start of the tasks', 16);
  same('without start=1 the start screen shows', [taskAt(t), t.at('h1')], ['start', 'Tasks']);
  same('one tap starts 5 tasks', t.all('.primary').map(text), ['Start 5 tasks']);
  check('the kinds of tasks are a list', t.all('#kinds li a').length === 6 && t.all('#kinds li a').every((a) => /\d+ tasks?$/.test(text(a))), t.at('#kinds'));
  t.click('.primary');
  check('and does', taskAt(t) === 'run' && /^Task 1 of 5/.test(t.at('#pos')), t.at('#pos'));
}
{
  const box = { local: {} }, two = full.w.SCEN.filter((x) => x.type === 'judge' || x.type === 'mc').slice(3, 5).map((x) => x.id).reverse(), t = open('scenarios.html?ids=' + two.join() + '&subjects=reply&start=1&role=support', box);
  look(t, 'a task', 14);
  same('ids= opens exactly these tasks, in this order', work(t, 'wr'), two);
  look(t, 'the last screen of the tasks');
  same('how many were right', [taskAt(t), t.at('.score h1')], ['done', '1 of 2 right']);
  const row = t.all('#missed a')[0];
  check('the missed one, its reason and a link to the question', row && /^learn\.html\?/.test(row.href) && text(row).length > 40, row && row.href);
  same('one thing to do next', t.all('#done .primary').length, 1);
  same('the session is in my results', t.state.quizHistory.map((x) => [x.mode, x.right, x.total]), [['tasks', 1, 2]]);
  same('each result is saved', [Object.keys(t.state.scen.items).sort(), t.state.log.filter((e) => e.kind === 'scen').length], [two.slice().sort(), 2]);
  t.click('#retry');
  same('the missed one again', work(t, 'r'), [two[0]]);
  same('all right', t.at('.score h1'), '1 of 1 right');
  check('a task that is done well is not among the missed ones', /None$/.test(text(open('scenarios.html?role=support', box).one('[data-go="missed"]'))));
}
{
  // Clearing the results: they stay away after a reload, and a task of case.html keeps its own.
  const id = full.w.SCEN.filter((x) => x.type === 'judge')[0].id, live = A.cases({ kind: 'design' })[0], box = { local: {} }, t = open('scenarios.html?ids=' + id + '&start=1&role=support', box);
  work(t, 'w'); t.w.Ask.rate(live, 'got');
  const again = open('scenarios.html?role=support', box), missed = () => text(again.one('[data-go="missed"]'));
  const kind = (x) => x.w.Practice.kindList(x.w.SCEN, x.w.Practice.taskResults()), done = (h, name) => new RegExp('<b>' + name + '</b></span><span class="m">1 of').test(h);
  check('a missed task and a task of case.html count for their own kinds', /1 task$/.test(missed()) && done(kind(again), 'Pick the best answer') && done(kind(again), A.KINDS.design) && !done(kind(again), 'Write a design'), missed());
  again.body.querySelector('#mine').open = true;
  again.click('#reset');
  const after = open('scenarios.html?role=support', box);
  check('cleared results stay away after a reload', /None$/.test(missed()) && /None$/.test(text(after.one('[data-go="missed"]'))) && /No results yet/.test(after.body.querySelector('#history').textContent) && !done(kind(after), 'Pick the best answer'));
  check('and the results of case.html stay', done(kind(after), A.KINDS.design));
}
{
  const of = (id) => full.w.PICKS[id].ex.split(/\s+/), dns = open('scenarios.html?subjects=dns&start=1&role=support');
  check('the old address with a topic starts its tasks', taskAt(dns) === 'run' && of('dns').includes(taskOn(dns).id), taskAt(dns));
  const kind = open('scenarios.html?types=judge&count=5&start=1&role=support');
  check('a kind starts 5 of it', /^Task 1 of 5/.test(kind.at('#pos')) && taskOn(kind).type === 'judge', kind.at('#pos'));
  const named = look(open('scenarios.html?types=script&role=support'), 'the tasks of a kind, no start');
  check('without start=1 the first card has the kind of the address', taskAt(named) === 'start' && /Write a script or a command/.test(named.at('.nextup')), named.at('.nextup'));
  const gone = look(open('scenarios.html?ids=nothing-here&start=1&role=support'), 'a task that is gone');
  check('a task that is gone gives a message', taskAt(gone) === 'start' && gone.at('#msg').length > 10, gone.at('#msg'));
  const plan = open('scenarios.html?' + PLAN + '&role=support');
  check('with a plan, the tasks of its topics', /My plan/i.test(plan.at('.nextup')), plan.at('.nextup'));
}

// ---------------------------------------------------------------- every screen seen above, and the pages as they are written
none('at most one main button on a screen', faults.primary);
none('no screen has too many links and buttons', faults.many);
none('the words are the ones of the site', faults.words);
none('every link opens a page of the new site', faults.links);
none('no broken text', faults.broken);
PAGES.forEach((f) => {
  const at = (x) => TAGS[f].indexOf(x);
  none(f + ' loads scripts that exist, in the right order', TAGS[f].filter((x) => !fs.existsSync(path.join(SITE, x))).concat(at('ask.js') > at('plan.js') && (f === 'index.html' || at('practice.js') > at('ask.js')) ? [] : ['order: ' + TAGS[f].join()]));
  check(f + ' names no old page', !/href="(guide|interview|study|paths)\.html|'(guide|interview|study|paths)\.html/.test(HTML[f]));
  if (f === 'quiz.html') check('the answer of a quiz question: 44 px of room on each link, on the closed part and on a word with an explanation', /\.feedback \.learn-more a \{[^}]*min-height: 44px/.test(HTML[f]) && /\.feedback details > summary \{[^}]*min-height: 44px/.test(HTML[f]) && /\.q-text button\.term, \.feedback button\.term \{ padding: calc\(23px - 0\.6em\)/.test(HTML[f]));
});

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
