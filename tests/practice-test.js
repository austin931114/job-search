// Tests the practice pages as far as that works without a browser: practice.html, mock.html, quiz.html, scenarios.html and the script
// that they share (site/practice.js). Each page runs here with the site's own data in a small stand-in for a browser tab, which
// draws the HTML into a tree and passes on clicks. The tests start sessions from the addresses that other pages use, answer the
// questions and look at the last screen.
// Run from the repository root: node tests/practice-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const CLOCK = require('./lib/clock.js'); // it is ten in the morning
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
  get nextElementSibling() { const l = this.parentNode ? this.parentNode.children : []; return l[l.indexOf(this) + 1] || null; }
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
  replaceWith(k) { this.parentNode.insertBefore(k, this); this.remove(); }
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
  focus() { El.active = this; } blur() {} showModal() { this.open = true; } close() { this.open = false; } select() {} scrollIntoView() {}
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
const PAGES = ['practice.html', 'mock.html', 'quiz.html', 'scenarios.html', 'index.html', 'review.html', 'case.html'], HTML = {}, TAGS = {}, OWN = {};
PAGES.forEach((f) => {
  HTML[f] = read(f);
  TAGS[f] = (HTML[f].match(/<script src="[^"]+"/g) || []).map((x) => x.slice(13, -1));
  OWN[f] = new vm.Script(HTML[f].match(/<script>[\s\S]*?<\/script>/g).map((x) => x.slice(8, -9)).join('\n'), { filename: f });
});
// A promise that goes on at once, so that a test can look at the page in its next line.
class Soon {
  done(v, bad) { this.is = [v, bad]; (this.todo || []).forEach((f) => f()); return this; }
  then(yes, no) {
    const next = new Soon(), go = () => {
      const [v, bad] = this.is, f = bad ? no : yes;
      if (!f) return next.done(v, bad);
      try { const r = f(v); if (r instanceof Soon) r.then((x) => { next.done(x); }, (e) => { next.done(e, true); }); else next.done(r); } catch (e) { next.done(e, true); }
    };
    if (this.is) go(); else (this.todo = this.todo || []).push(go);
    return next;
  }
  catch(no) { return this.then(null, no); }
}
// The server of a page: it has no log and no packed files. Each answer that the page wants to have checked (POST /api/check) goes into the
// list asked, and waits there until the test gives the result: reply(true, result), or reply(false, { error }).
const server = (asked) => (url, how) => {
  const r = new Soon();
  if (url === '/api/check') asked.push(Object.assign(JSON.parse(how.body), { reply: (ok, x) => { r.done({ ok, json: () => new Soon().done(x) }); } }));
  else if (!how || how.method !== 'POST') r.done({ ok: false });
  return r;
};
// open(address, box, how): a page. box: the saved progress of the browser ({ local, session }), which outlives the page. With asked, a list,
// the page comes from a server (see above), else from a file. how: the type of the visit ('navigate', 'reload' or 'back_forward').
function open(address, box, how) {
  box = box || {}; box.local = box.local || {}; box.session = box.session || {};
  const u = new URL((box.asked ? 'http://localhost/site/' : 'file:///site/') + address), page = u.pathname.split('/').pop(), store = (b) => ({ getItem: (k) => (k in b ? b[k] : null), setItem: (k, v) => { b[k] = String(v); }, removeItem: (k) => { delete b[k]; } });
  const body = new El('body'), onDocument = {}, t = { box, went: null, address };
  body.up = onDocument;
  body.innerHTML = /<body>([\s\S]*?)<script/.exec(HTML[page])[1];
  El.active = body;
  const location = { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, origin: 'null', replace: (to) => { t.went = to; }, assign: (to) => { t.went = to; } };
  Object.defineProperty(location, 'href', { get: () => u.href, set: (to) => { t.went = to; } });
  const w = t.w = { console, Date, URLSearchParams, setTimeout: () => 0, clearTimeout() {}, setInterval: (fn) => { t.tick = fn; return 1; }, clearInterval: () => { t.tick = null; }, navigator: {}, scrollTo() {}, addEventListener() {}, confirm: () => true, alert() {},
    Event: function (type, o) { Object.assign(this, { type }, o); }, performance: { getEntriesByType: () => [{ type: how || 'navigate' }] }, localStorage: store(box.local), sessionStorage: store(box.session), history: { replaceState() {}, pushState() {} }, location,
    document: { title: '', readyState: 'complete', body, documentElement: new El('html'), createElement: (x) => new El(x), createDocumentFragment: () => new El('#all'), createTextNode: (x) => x, addEventListener: (k, fn) => { (onDocument[k] = onDocument[k] || []).push(fn); },
      head: { appendChild: (s) => { if (s.tag !== 'script') return; if (/^(gloss|search|sync)\.js$/.test(s.src)) { s.onload && s.onload(); return; } if (fs.existsSync(path.join(SITE, s.src))) { w.run(s.src); s.onload(); } else s.onerror(); } },
      getElementById: (id) => body.querySelector('#' + id), querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s), get activeElement() { return El.active; } } };
  w.window = w;
  if (box.asked) w.fetch = server(box.asked);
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
  const mine = t.all('.btn, button').filter((b) => b.classList.contains('primary')), all = t.all('a, button, input, select, textarea, summary').filter((e) => !e.hasAttribute('data-q')); // the row of numbers is one control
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
  check('first learn set 1, with the time that the plan page shows for the set', a.set === 1 && a.what === 'learn' && /^practice\.html\?set=1&go=1&job=aws-support/.test(a.href) && a.line === '5 questions, about ' + w.Prep.mins(sets[0].minutes) + '. Read the cheat sheet and the answers, then a mock interview.' && w.Prep.mins(sets[0].minutes) === '45 min', JSON.stringify(a));
  sets[0].refs.forEach((r) => Q.rate(r, 'got'));
  const b = S.next(o);
  check('then its mock interview, with the time that is left of the set', b.set === 1 && b.what === 'mock' && /^practice\.html\?set=1&go=1&/.test(b.href) && b.line === 'You learned it. Now a mock interview, about 10 min.', JSON.stringify(b));
  Q.mark(o, 1, 'mocked');
  const c = S.next(o);
  check('then set 2', c.set === 2 && c.what === 'learn', JSON.stringify(c));
  sets.forEach((s) => { s.refs.forEach((r) => Q.rate(r, 'got')); Q.mark(o, s.num, 'mocked'); });
  // What comes besides the sets: the reader says that it is done, as with "Mark as done". Gives the last step and the names of the others.
  const over = (plan) => { const l = []; let n = S.next(plan); while (n && /^(story|employer|break)$/.test(n.kind) && l.length < 20) { l.push(n.title); w.Day.mark({ o: plan }, n.id); n = S.next(plan); } return [n, l]; };
  const [d, before] = over(o);
  check('when all sets are done, first come your stories and why this job', before.some((x) => x === 'My stories') && before.some((x) => /Why this job/.test(x)), before.join());
  check('a plan that is done offers a mixed mock', d.what === 'again' && /^mock\.html\?job=aws-support.*&n=5/.test(d.href), JSON.stringify(d));
  const test = Object.assign({}, o, { kind: 'test' });
  if (Q.plan(test).test) {
    Q.plan(test).sets[0].refs.forEach((r) => Q.rate(r, 'got'));
    const e = S.next(test);
    check('for an online test: the quick quiz of the set', e.what === 'quiz' && /^practice\.html\?set=1&go=1&/.test(e.href) && e.line === 'You learned it. Now a quick quiz, about 15 min.', JSON.stringify(e));
  }
  const call = Object.assign({}, o, { kind: 'recruiter' });
  Q.plan(call).sets.filter((s) => !s.later).forEach((s) => Q.mark(call, s.num, 'mocked'));
  const [g] = over(call);
  check('after the sets that are enough: back to the plan', g.what === 'plan' && g.title === 'Your ' + Q.plan(call).enough + ' sets are done' && g.label === 'Back to my plan' && /^plan\.html\?job=aws-support&kind=recruiter/.test(g.href), JSON.stringify(g));
  same('no plan, no next step', S.next(null), null);
}

// ---------------------------------------------------------------- practice.html: what, how, how many
const type = (x, sel, v) => { const f = x.one(sel); f.value = String(v); fire('input', f); fire('change', f); };
// Where the button leads. And the same address opened as a page, with the same saved progress.
const leads = (t) => { t.went = null; t.click('#start'); return t.went; }, follow = (t) => open(leads(t), t.box);
// Only this way: it is added, then the others are taken away.
const how = (t, h) => { const on = (b) => b.getAttribute('aria-pressed') === 'true'; if (!on(t.one('[data-how="' + h + '"]'))) t.click('[data-how="' + h + '"]'); t.all('[data-how]').filter((b) => on(b) && b.getAttribute('data-how') !== h).forEach((b) => t.click(b)); };
{
  const t = look(open('practice.html?role=support'), 'practice.html', 20), pressed = () => t.all('[aria-pressed="true"]').map(text);
  same('two questions on the page, one main button', [t.all('h2').map(text), t.all('.primary').map(text)], [['What do you want to practice?', 'How, and how many? Choose one or more'], ['Start 5 questions']]);
  same('four ways, each with a line that says what it is', t.all('[data-how]').map((b) => [text(b.querySelector('b')), text(b.querySelector('small')).length > 30]), [['Read the answers', true], ['Mock interview', true], ['Quick quiz', true], ['Tasks', true]]);
  check('without a plan it starts with the whole job', /^mock\.html\?n=5&role=support/.test(leads(t)), t.went);
  t.click('[data-from="topics"]');
  check('topics have to be chosen first', t.one('#start').disabled === true || 'disabled' in t.one('#start').attrs, t.at('#there'));
  look(t, 'practice.html, the topics', 24);
  const some = t.all('#picker .hits [data-topic]').slice(0, 3).map((b) => b.getAttribute('data-topic'));
  some.forEach((id) => t.click('#picker .hits [data-topic="' + id + '"]'));
  type(t, '.picks input', 7);
  same('any number of topics, any number of questions', [new URL(leads(t), 'http://x/').searchParams.get('topic'), new URL(t.went, 'http://x/').searchParams.get('n')], [some.join(), '7']);
  check('and the mock interview has them', /of 7$/.test(follow(t).at('.where')));
  how(t, 'quiz'); type(t, '.picks input', 9);
  { const q = follow(t), ids = q.w.Practice.uniq(some.flatMap((id) => q.w.PICKS[id].q.split(' ')));
    check('the quick quiz: 9 questions of the three topics', /of 9\b/.test(q.at('#qProgress')) && new URL(t.went, 'http://x/').searchParams.get('subjects') === some.join() && ids.length > 9, t.went); }
  how(t, 'read'); type(t, '.picks input', 6);
  { const key = new URL(leads(t), 'http://x/').searchParams.get('list'), l = t.w.Prep.getList(key);
    check('reading: 6 questions of these topics', /^learn\.html\?list=/.test(t.went) && l.length === 6 && l.every((r) => some.includes(A.topicOf(r))) && new Set(l.map(A.topicOf)).size > 1, t.went); }
  how(t, 'tasks'); type(t, '.picks input', 2);
  { const c = follow(t), u = new URL(t.went, 'http://x/').searchParams;
    check('tasks: 2 of these topics, of one kind', u.get('kind') === 'fault' && u.get('topic') === some.join() && /of 2$/.test(c.at('.where')), t.went + ' ' + c.at('.where')); }
  t.click('#picker .hits [data-topic="' + some[0] + '"]');
  same('a tap takes a topic away', t.state.practice.topics, some.slice(1));
  // A whole area at once.
  t.click('[data-by]');
  check('all topics by area come in one sheet, and nothing in it opens further', t.body.querySelectorAll('dialog [data-area]').length > 5 && !t.body.querySelectorAll('dialog summary, dialog details').length);
  t.click('[data-area="net"] [data-all]');
  check('a whole area at once', t.w.SUBJECTS.find((g) => g.id === 'net').list.every((s) => t.state.practice.topics.includes(t.w.Ask.topic(s.id).id) || !t.w.Ask.topic(s.id)), t.state.practice.topics.join());
  const back = open('practice.html?role=support', t.box);
  same('the page keeps the choices for the next time', back.all('[data-from], [data-how]').filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-from') || b.getAttribute('data-how')), ['topics', 'tasks']);
  back.click('[data-from="missed"]'); how(back, 'mock');
  same('nothing missed: it says so', back.at('#there'), 'Nothing missed here. Well done.');
  // Every kind of task opens with these topics, with tasks of that kind.
  how(t, 'tasks');
  const pick = (k) => { t.click(t.all('[data-kind]').find((x) => x.getAttribute('data-kind') === k)); }, chosen = () => t.all('[data-kind]').filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.getAttribute('data-kind'));
  const kinds = t.all('[data-kind]').map((x) => x.getAttribute('data-kind')), bad = [];
  kinds.forEach((k) => { if (!chosen().includes(k)) pick(k); chosen().filter((z) => z !== k).forEach(pick); const y = follow(t); if (!/of \d+$/.test(y.at('.where') || y.at('#pos')) && !y.at('h1') && !y.at('#title')) bad.push(k + ' ' + t.went); });
  same('every kind in the list opens', [kinds.length > 1, bad], [true, []]);
}
{
  const p = open('practice.html?' + PLAN + '&role=support');
  check('with a plan it starts with the plan', /^mock\.html\?job=aws-support&/.test(leads(p)), p.went);
  how(p, 'quiz'); check('the quick quiz too', /^quiz\.html\?count=10&start=1&job=aws-support&/.test(leads(p)), p.went);
  how(p, 'read'); check('and reading', /^learn\.html\?list=\w+&job=aws-support/.test(leads(p)) && p.w.Prep.getList(new URL(p.went, 'http://x/').searchParams.get('list')).every((r) => A.list(o).some((y) => y.ref === r)), p.went);
  how(p, 'mock'); p.click('[data-from="job"]'); check('everything for the job is not only the plan', /^mock\.html\?list=/.test(leads(p)), p.went);
  const all = open('practice.html?role=all'); check('a page without a job works too', !!leads(all) && /of 5$/.test(follow(all).at('.where')), all.went);
  const e = look(open('practice.html?job=data-analyst&kind=test&time=1d&role=analyst'), 'practice.html, an online test', 20);
  same('for an online test the quick quiz is chosen first', [e.one('[data-how="quiz"]').getAttribute('aria-pressed'), e.at('#start')], ['true', 'Start 10 questions']);
  how(e, 'tasks'); check('and its tasks start with SQL', /types=sql/.test(leads(e)), e.went);
}
{
  const seven = JSON.stringify({ many: { mock: 7, quiz: 12, task: 2 } }), y = (a) => open(a, { local: { 'prepSite.v1': seven } }), at = [y('mock.html?topic=dns,tls,http&role=support').at('.where'), y('quiz.html?topics=all&start=1&role=support').at('#qProgress'), y('scenarios.html?types=sql&start=1&role=support').at('#pos')];
  check('every start keeps the number', /of 7$/.test(at[0]) && /of 12\b/.test(at[1]) && /of 2$/.test(at[2]), at.join(' | '));
}

// Several ways in one practice: each part leads to the next one.
{
  const t = open('practice.html?role=support'); t.click('[data-from="topics"]'); t.click('#picker .hits [data-topic]');
  ['read', 'quiz'].forEach((h) => t.click('[data-how="' + h + '"]')); t.click('[data-how="tasks"]'); look(t, 'practice.html, four ways', 30);
  same('four ways at once, each with its number', [t.all('.num label').map(text), t.all('.num input').length, t.at('#start')], [['Read the answers: how many', 'Mock interview: how many', 'Quick quiz: how many', 'Tasks: how many'], 4, 'Start the 4 parts']);
  type(t, '.num [data-many="read"] input', 2); type(t, '.num [data-many="mock"] input', 2); type(t, '.num [data-many="quiz"] input', 3); type(t, '.num [data-many="task"] input', 1);
  const steps = () => Object.values(t.state.flows).sort((a, b) => b.t - a.t)[0].steps, first = leads(t), l = (h) => t.w.Prep.getList(new URL(h, 'http://x/').searchParams.get('list'));
  check('it starts with reading, and the mock interview asks the same questions', /^learn\.html\?list=/.test(first) && l(steps()[1].href).join() === l(first).join() && l(first).length === 2, first);
  same('the parts in order', steps().map((s) => s.href.split('.')[0]), ['learn', 'mock', 'quiz', steps()[3].href.split('.')[0]]);
  const m = open(steps()[1].href, t.box); mock(m, 'g', 0);
  same('after the mock interview comes the quick quiz', [m.at('.nextup .eyebrow'), m.at('.nextup .primary'), m.one('.nextup .primary').getAttribute('href')], ['Next: part 3 of 4', 'Start 3 questions', steps()[2].href]);
  check('the same page outside of such a practice has no such card', open(steps()[1].href.replace(/&flow=.*/, ''), t.box).w.Practice.flowCard() === '');
  t.click('[data-how="read"]'); t.click('[data-how="quiz"]'); t.click('[data-how="mock"]'); t.click('[data-how="tasks"]');
  same('one way always stays', t.all('[data-how]').filter((b) => b.getAttribute('aria-pressed') === 'true').length, 1);
  t.click(t.all('[data-kind]').find((b) => b.getAttribute('aria-pressed') !== 'true'));
  same('two kinds of tasks are two parts', [t.at('#start'), (leads(t), steps().length)], ['Start the 2 parts', 2]);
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
// Taps the button under a question of the mock interview, 6 seconds after it came: in less than 5, nobody can have said an answer.
function answered(t) { t.w.Date = CLOCK.ahead(() => 6000); t.click('#done'); t.w.Date = Date; }
// Goes through a mock interview. how: a letter for each question, g (Got it) or a (Not yet). The last one repeats.
function mock(t, how, ticks) {
  const seenRefs = [];
  for (let i = 0; t.body.querySelector('#done') && i < 40; i++) {
    seenRefs.push(t.at('h1'));
    answered(t);
    t.all('[data-i]').slice(0, ticks).forEach((c) => t.click(c));
    t.click('[data-r="' + (how[Math.min(i, how.length - 1)] === 'g' ? 'got' : 'again') + '"]');
  }
  return seenRefs;
}
{
  const address = 'mock.html?set=1&' + PLAN + '&role=support', box = { local: {} }, t = look(open(address, box), 'mock, a question', 7), n = A.plan(o).sets[0].refs.length;
  check('one question with its number and one button', t.at('.where') === 'Question 1 of ' + n && t.all('button').filter((b) => !b.hasAttribute('data-step') && !b.hasAttribute('data-q')).map(text).join() === 'I have answered', t.at('.where'));
  check('no part of the answer before the tap', !t.body.querySelector('.answer') && !t.body.querySelector('[data-i]'));
  answered(t);
  look(t, 'mock, the answer', 24);
  check('then the points to tick, the short answer, the next question without its answer, and two buttons', t.all('[data-i]').length > 1 && t.at('.answer h2') === 'What a good answer has' && !t.all('.answer details').length && /30-second/.test(t.at('.extra h2')) && t.all('[data-show]').length <= 1 && t.all('.then p').every((p) => /asks|eyebrow/.test(p.className)) && t.all('#dock button').map(text).join() === 'Not yet,Got it');
  t.click(t.all('[data-i]')[0]); t.click('[data-r="again"]');
  same('the next question', t.at('.where'), 'Question 2 of ' + n);
  const re = open(address, box, 'reload');
  same('a reload goes on at the same question', [re.at('.where'), re.at('h1')], [t.at('.where'), t.at('h1')]);
  const asked = mock(re, 'g', 3);
  same('a question rated Not yet comes back once at the end', asked.length, n);
  look(re, 'mock, the last screen');
  same('the first rating counts', re.at('.score h1'), 'You had ' + (n - 1) + ' of ' + n);
  check('the missed one names the points to add', /Got it on the second try/.test(re.at('.over li')) && /Add next time/.test(re.at('.over li')), re.at('.over li'));
  check('its link opens the answer', /^learn\.html\?topic=/.test(re.one('.over a').href), re.one('.over a').href);
  same('a second try that went well comes back in an hour, as the schedule says', re.at('.score p'), 'This one comes back in 1 hour.');
  const two = open(address), many = open(address); mock(two, 'aaggggg', 0); mock(many, 'aaaaaaaaaaaa', 0);
  same('two that went well the second time', two.at('.score p'), 'These 2 come back in 1 hour.');
  same('all of them Not yet, twice', many.at('.score p'), 'These ' + n + ' come back in 10 minutes.');
  const mixed = open(address); mock(mixed, 'aagggga', 0);
  same('one of the two went well the second time', mixed.at('.score p'), 'These 2 come back, the first one in 10 minutes.');
  const few = open(address); mock(few, 'g', 1);
  same('Got it with 1 key point ticked comes back like a Not yet, and the last screen says so', [few.at('.score h1'), few.at('.over h2'), few.at('.over .hint')], ['You had ' + n + ' of ' + n, 'Got it, but more than half was left out', 'These ' + n + ' come back in 10 minutes.']);
  const log = re.state.log.filter((e) => e.kind === 'say');
  same('each rating is saved once, the second round as a repeat', [log.length, log.filter((e) => e.repeat).length], [n + 1, 1]);
  same('the set is marked as done', [open('practice.html?role=support', box).w.Ask.plan(o).sets[0].mocked, re.state.quizHistory.length], [true, 1]);
  const back = open(address, box, 'back_forward');
  same('on the way back the last screen is there, and nothing is saved twice', [back.at('.score h1'), back.state.log.length, back.state.quizHistory.length], [re.at('.score h1'), re.state.log.length, 1]);
  same('a new visit asks again', open(address, box, 'navigate').at('.where').slice(0, 10), 'Question 1');
}
{
  const t = open('mock.html?topic=dns&n=5&role=support'), asked = mock(t, 'g', 0);
  check('a topic, all known', asked.length > 0 && t.at('.score h1') === 'You had ' + asked.length + ' of ' + asked.length && !t.all('.again li').length && t.all('.over li').length === asked.length, t.at('.score h1'));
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
  slow.w.Date = CLOCK.ahead(() => 121000);
  check('the clock counts up', /^\d+:\d\d$/.test(slow.at('#clock')), slow.at('#clock'));
}

// ---------------------------------------------------------------- mock.html: the check of what was said (POST /api/check, check-answer.js)
const write = (t, sel, words) => { const e = t.one(sel); e.value = words; fire('input', e); return t; };
const buttons = (t) => t.all('#dock button').map((b) => text(b) + (b.classList.contains('primary') ? '!' : '')).join(); // ! is the main one
// The result of a check. is: a letter for each key point, s (said), p (partly) or m (missing).
const found = (is, wrong, fix) => ({ points: is.split('').map((c, i) => ({ is: { s: 'said', p: 'partly', m: 'missing' }[c], quote: c === 'm' ? '' : 'my words ' + (i + 1) })), wrong: wrong || [], fix: fix || '' });
{
  const file = open('mock.html?topic=dns&n=3&role=support');
  same('from a file nobody can check, so there is no box', [!!file.body.querySelector('#said'), file.at('#q .hint')], [false, 'Say your answer out loud.']);
  file.click('#done');
  same('an answer after 0 seconds is no answer: only Not yet, and the page says why', [buttons(file), file.at('#how')], ['Not yet!', 'You took 0 seconds, so this one counts as Not yet.']);
}
{
  const box = { local: {}, asked: [] }, t = look(open('mock.html?topic=dns&n=3&role=support', box), 'mock with a box', 9), wide = (n) => 's'.repeat(n);
  same('from the server the question has a box, and it is one button', [t.all('textarea').length, t.at('label.hint'), buttons(t)], [1, 'Say your answer. Tap the box, then the microphone on the keyboard, or type.', 'I have answered!']);
  write(t, '#said', '  '); same('blanks are no answer', t.at('#done'), 'I have answered');
  write(t, '#said', ' DNS turns a name into an address, <b>and</b> the TTL says how long. '); same('with words in it the button checks them', t.at('#done'), 'Check my answer');
  t.click('#done');
  const ask = box.asked[0], of = ask.points.length, q = t.w.Ask.q(ask.ref);
  check('it asks for the check of these words, with the question and its key points as plain text', box.asked.length === 1 && ask.kind === 'say' && ask.said === 'DNS turns a name into an address, <b>and</b> the TTL says how long.' && ask.ask === q.ask && t.at('h1').includes(q.ask) && of === q.points.length && of > 2 && ask.short.length > 40 && !/<\/?[a-z]+[ >]|&\w+;/.test(ask.points.concat(ask.short, ask.trap).join(' ')), JSON.stringify(ask).slice(0, 300));
  same('meanwhile the good answer is there, and no button stands out', [t.at('#how'), t.all('[data-i]').length, /30-second/.test(t.at('.extra h2')), buttons(t), t.at('.spoken')], ['Checking your answer.', of, true, 'Not yet,Got it', ask.said]);
  t.click(t.all('[data-i]')[of - 1]);
  ask.reply(true, found('sp' + 'm'.repeat(of - 2), [{ said: 'the <i>TTL</i>', fact: 'It is in seconds.' }], 'The TTL is the time in seconds that an answer is kept.'));
  look(t, 'mock, the checked answer', 26);
  same('then the points that were said are ticked, also the one that was ticked by hand', t.all('[data-i]').map((c) => c.checked), t.all('[data-i]').map((c, i) => i < 2 || i === of - 1));
  same('each with the words that show it', t.all('.quote').map(text), ['\u201cmy words 1\u201d', 'Partly. \u201cmy words 2\u201d']);
  check('what was not right, as text and not as HTML, and the sentence for the next time', /^Not right You said \u201cthe <i>TTL<\/i>\u201d\. It is in seconds\. I didn't say that$/.test(t.at('.wrong')) && t.at('.fix') === 'Say next time The TTL is the time in seconds that an answer is kept.', t.at('.wrong') + ' | ' + t.at('.fix'));
  same('something that is not right makes it Not yet', [t.at('#how'), buttons(t)], ['Not yet: you said 3 of ' + of + ' points, but one thing was not right. Tap a point to change it.', 'Not yet!,Got it']);
  t.click('[data-no]');
  same('but the keyboard can hear something else, so one tap takes it away', [t.at('#how'), buttons(t), !!t.body.querySelector('.wrong')], ['Got it: you said 3 of ' + of + ' points. Tap a point to change it.', 'Not yet,Got it!', false]);
  [0, 1].forEach((i) => t.click(t.all('[data-i]')[i]));
  same('and so does a tick', [t.at('#how'), buttons(t)], ['Not yet: you said 1 of ' + of + ' points. Tap a point to change it.', 'Not yet!,Got it']);
  [0, 1].forEach((i) => t.click(t.all('[data-i]')[i]));
  t.click('[data-r="got"]');
  const e = t.state.log[0];
  same('the log has the points, who found them, and the note', [e.kind, e.rate, e.of, e.pts, e.by, e.note], ['say', 'got', of, [0, 1, of - 1], 'check', 'The TTL is the time in seconds that an answer is kept.']);
  same('the words are kept for the history', t.state.wrote, { [e.run + ':' + e.id]: ask.said });
  // The second: nothing of it was said, one thing is wrong, and the reader has the last word.
  write(t, '#said', 'I would ask a colleague.').click('#done');
  box.asked[1].reply(true, found('m'.repeat(box.asked[1].points.length), [{ said: 'ask a colleague', fact: 'Look at the record first.' }], 'I look up the record first.'));
  check('few points and a mistake', new RegExp('^Not yet: you said 0 of \\d points, and one thing was not right\\.').test(t.at('#how')), t.at('#how'));
  t.click('[data-r="got"]');
  same('the note names the mistake too', t.state.log[1].note, 'Not right: \u201cask a colleague\u201d. Look at the record first. I look up the record first.');
  // The third: no check. The reader ticks, as before.
  write(t, '#said', 'Something else.').click('#done');
  box.asked[2].reply(false, { error: 'signin' });
  same('without a check it says why, and the reader ticks', [t.at('#how'), buttons(t), t.all('[data-i]').filter((c) => c.checked).length], ['No check this time. Claude Code on your Mac needs a new sign-in. Tick what you said.', 'Not yet,Got it!', 0]);
  t.click('[data-r="again"]');
  check('and nobody claims that a check found nothing', t.state.log[2].by === undefined && t.state.log[2].of === undefined && t.state.log[2].note === undefined, JSON.stringify(t.state.log[2]));
  // The same one again: the reader goes on before the check is ready.
  same('it comes once more, with an empty box', [t.at('.where'), t.one('#said').value], ['Once more: 1 of 1', '']);
  write(t, '#said', 'A second try.').click('#done').click('[data-r="got"]');
  box.asked[3].reply(true, found('s'));
  same('a check that comes too late changes nothing', [t.at('.score h1'), t.state.log.length, t.state.log[3].by], ['You had 2 of 3', 4, undefined]);
  look(t, 'mock with checks, the last screen');
  const over = t.all('.over').map(text);
  check('Got it with none of the points comes back like a Not yet', over.some((x) => /^Got it, but more than half was left out/.test(x) && x.includes('Say next time I look up the record first.')), over.join(' | '));
  check('and each checked answer has its sentence', over.some((x) => /^The ones you had/.test(x) && x.includes('Say next time The TTL is the time in seconds')), over.join(' | '));
  // Review, History: the words, how many points, and the sentence.
  const list = open('review.html?tab=history&role=support', { local: box.local }), s = open(list.one('#list .rows2 a').getAttribute('href'), { local: box.local }), pane = (i) => { s.click(s.all('.past [data-area]')[i]); return s.at('.pane'); };
  check('the history shows what you said, the count and the sentence', pane(0).includes('Your answer ' + ask.said + ' You said 3 of ' + of + ' key points. Next time The TTL is the time in seconds that an answer is kept. Read the answer') && !s.body.querySelector('.pane i'), pane(0));
  same('its other errors have a word of their own', ['limit', 'slow', 'none', 'busy', 'failed'].map((w) => { const b = { asked: [] }, m = open('mock.html?topic=dns&n=1&role=support', b); write(m, '#said', wide(9000)).click('#done'); b.asked[0].reply(false, { error: w }); return b.asked[0].said.length + ' ' + m.at('#how'); }),
    ['The limit of your Claude plan is reached. ', 'It took too long. ', 'Claude Code is not on the computer that runs this site. ', '', ''].map((x) => '8000 No check this time. ' + x + 'Tick what you said.'));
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
  look(t, 'a question of the quiz', 13);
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
  const says = [], notes = [], bars = [], t = open('quiz.html?subjects=dns,tls&count=10&start=1&role=support'), ids = play(t, 'w', () => { says.push(t.at('#qProgress')); notes.push(t.at('#qNote')); bars.push(t.body.querySelectorAll('#qTrack i').filter((i) => /on|again/.test(i.className)).length); });
  const times = {}, near = []; ids.forEach((id, i) => { if (id in times && i - times[id][0] < 3) near.push(id); (times[id] = times[id] || []).push(i); });
  check('a missed question comes back once, after 2 others or more', Object.keys(times).length === 10 && Object.values(times).every((x) => x.length <= 2) && !near.length, ids.length + ' ' + near.join());
  same('the counter says at the start what happens to missed ones, and then how many come back', [says[0], notes[0], says[1], notes[1]], ['Question 1 of 10', 'The ones you miss come once more.', 'Question 2 of 10', '1 missed question comes once more.']);
  check('and how many are left', says.some((x) => /^Once more, then \d+ left$/.test(x)) && /^(Once more, the last one|Question 10 of 10)$/.test(says[says.length - 1]) && says.every((x) => /^(Question \d+ of 10$|Once more)/.test(x)), says.join(' | '));
  same('the last screen shows 5 of them, and one button for all', [t.all('#rMissed li').length, t.at('#rOthersN'), (t.click('#rOthersN'), t.all('#rMissed li').length)], [5, 'Show all 10', 10]);
  check('the line shows each answered question', bars.every((x, i) => x === i), bars.join());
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
  const t = look(open('scenarios.html?role=support'), 'the start of the tasks', 20);
  same('without start=1 the start screen shows', [taskAt(t), t.at('h1')], ['start', 'Tasks']);
  same('one tap starts 5 tasks', t.all('.primary').map(text), ['Start 5 tasks']);
  check('the kinds of tasks are a list', t.all('#kinds li a').length > 6 && !t.all('main details').length && t.all('#kinds li a').every((a) => /\d+ tasks?$/.test(text(a))), t.at('#kinds'));
  t.click('.primary');
  check('and does', taskAt(t) === 'run' && /^Task 1 of 5/.test(t.at('#pos')), t.at('#pos'));
}
{
  const box = { local: {} }, two = full.w.SCEN.filter((x) => x.type === 'judge' || x.type === 'mc').slice(3, 5).map((x) => x.id).reverse(), t = open('scenarios.html?ids=' + two.join() + '&subjects=reply&start=1&role=support', box);
  look(t, 'a task', 17);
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
  again.click('[data-view="mine"]');
  again.click('#reset');
  again.click('[data-view="choose"]');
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
// ---------------------------------------------------------------- a set of a plan is practiced like everything else
{
  const box = { local: {}, session: {} }, at = PLAN + '&role=support', t = look(open('practice.html?set=1&' + at, box), 'practice.html, a set', 24), S0 = t.w.Ask.plan(o).sets[0], on = () => t.all('[data-how]').filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-how'));
  same('the set is chosen, with the mix of the plan', [t.one('[data-from="set"]').getAttribute('aria-pressed'), on(), t.at('#start')], ['true', ['sheet', 'read', 'mock'], 'Start the 3 parts']);
  check('it says that the plan mixed it', /^The plan mixed this/.test(t.at('#setName').split('. ')[1]) && !t.body.querySelector('#auto'), t.at('#setName'));
  t.click('[data-how="sheet"]'); same('the cheat sheet can be left out, and the plan still mixes the rest', [on(), t.state.practice.setSheet, t.state.practice.setOwn, !!t.one('#auto')], [['read', 'mock'], false, undefined, true]);
  t.click('[data-how="read"]'); t.click('[data-how="quiz"]'); type(t, '.num [data-many="setquiz"] input', 3);
  same('its own ways are kept, and apart from the others', [t.state.practice.setOwn, t.state.practice.hows], [['mock', 'quiz'], undefined]);
  t.click('[data-from="job"]'); t.click('[data-from="set"]'); same('... and still chosen after a look at another choice', on(), ['mock', 'quiz']);
  const go = open('practice.html?set=1&go=1&' + at, box), done = () => open('practice.html?' + at, box).w.Ask.plan(o).sets[0].done;
  check('one tap in the plan starts it with these ways', /^mock\.html\?set=1&.*flow=\w+-0/.test(go.went), go.went);
  const m = open(go.went, box); mock(m, 'g', 0);
  same('after the mock interview the set is not done yet', [done(), m.at('.nextup .eyebrow')], [false, 'Next: part 2 of 2']);
  const w = open('practice.html?' + at, box).w;
  check('the plan goes on where it was left', /^Part 2 of 2: quick quiz\. 5 of 8 answered\.$/.test(w.Practice.next(o).line) && (w.Practice.next(o).segs.match(/class="on"/g) || []).length === 5 && w.Practice.next(o).label === 'Continue', JSON.stringify(w.Practice.next(o)));
  const again = open('practice.html?set=1&go=1&' + at, box); check('and so does its button', /^quiz\.html\?.*flow=\w+-1/.test(again.went), again.went);
  const q = open(again.went, box); play(q, 'r');
  check('the last part makes the set done, and set 2 is next', done() && /^Set 1 is done\. Next in my plan$/.test(q.at('.nextup .eyebrow')) && /^practice\.html\?set=2&go=1&/.test(q.one('.nextup .primary').getAttribute('href')), q.at('.nextup'));
  check('the questions are the ones of the set', S0.refs.every((r) => w.Ask.state(r) !== 'new'));
  { const z = open('practice.html?set=2&' + at, box); check('the plan can choose again', !!z.one('#auto') && (z.click('#auto'), !z.state.practice.setOwn && !z.state.many.setquiz && z.state.practice.setSheet === undefined && z.w.Ask.plan(o).sets[0].parts.map((x) => x.how).join() === 'sheet,read,mock' && z.w.Ask.plan(o).sets[1].parts.map((x) => x.how).join() === 'read,tasks,mock'), z.at('#setName')); }
  t.click('[data-from="job"]'); same('another choice has its own ways', on(), ['mock']);
}

// ---------------------------------------------------------------- the clock decides what comes between two parts, and after a practice
// The interview is tomorrow at two. tests/next-test.js has the steps themselves.
{
  const at = PLAN + '&role=support', K = 'job:aws-support:tech', of = (h) => ({ html: h, eyebrow: text(parse(h).querySelector('.eyebrow')), title: text(parse(h).querySelector('h2')), buttons: parse(h).querySelectorAll('.nextup a, .nextup button').map(text), main: parse(h).querySelector('.primary') });
  // A browser whose reader begins at nine. set(num, min, miss): reads a set and says it. The first ones (miss) are rated Not yet.
  function morning() {
    const box = { local: {}, session: {} }, r = { box, page: (a) => open((a || 'practice.html?') + at, box) }, w = () => r.page().w;
    let hour = 9;
    r.to = (h, d) => { hour = h; CLOCK.to(h, d); };
    r.rate = (refs, min, miss) => { const x = w(); refs.forEach((ref, i) => { CLOCK.to(hour + (i + 1) * min / refs.length / 60); x.Ask.rate(ref, i < (miss || 0) ? 'again' : 'got', { secs: 60 }); }); hour += min / 60; };
    r.set = (num, min, miss) => { const refs = w().Ask.plan(o).sets[num - 1].refs; r.rate(refs, min / 2); r.rate(refs, min / 2, miss); w().Ask.mark(o, num, 'mocked'); };
    // Begins a set and reads it. Gives the card at the end of this part, and the parts.
    r.read = (num, min) => { const go = r.page('practice.html?set=' + num + '&go=1&').went, id = /flow=(\w+)-/.exec(go)[1]; r.rate(w().Ask.plan(o).sets[num - 1].refs, min); r.flow = id; r.parts = JSON.parse(box.local['prepSite.v1']).flows[id].steps.map((s) => s.name); return of(open('practice.html?' + at + '&flow=' + id + '-0', box).w.Practice.flowCard()); };
    r.over = (id) => w().Day.mark({ o }, id);
    r.to(9); w().StudyPlan.setInterview(o, CLOCK.at(14, 1)); w().Prep.update((s) => { s.practice = { setSheet: false }; });
    return r;
  }
  const a = morning(); a.set(1, 40); a.over('break'); a.over('story:1'); const c = a.read(2, 12);
  same('a set has its task between reading and saying', a.parts, ['Read the answers', c.title, 'Mock interview']);
  same('nothing waits: the set goes on', [c.eyebrow, c.buttons.length], ['Next: part 2 of 3', 1]);

  const b = morning(); b.set(1, 40, 3); b.over('break'); b.over('story:1'); b.set(2, 40, 3); b.to(13); b.over('break'); const d = b.read(3, 12);
  same('after reading, the questions that wait come first, and one tap goes on with the set', [d.eyebrow, d.title, d.buttons], ['Next in my plan', 'Repeat what you missed', ['Start', 'Later', 'Go on with part 2 of 3']]);
  check('... at its next part', new RegExp('^[^?]+\\?.*flow=' + b.flow + '-1$').test(parse(d.html).querySelectorAll('.quiet')[0].getAttribute('href')), d.html);
  check('... and the set counts as begun, not as done', !b.page().w.Ask.plan(o).sets[2].done && b.page().w.Practice.goingOn(o, b.page().w.Ask.plan(o).sets[2]).at === 1);

  const e = morning(); e.set(1, 34); const f = e.read(2, 16);
  check('a break can come between two parts: its button goes on with the set', /^Break, 10 min$/.test(f.title) && f.main.getAttribute('data-over') === 'break' && f.main.getAttribute('data-of') === K && new RegExp('flow=' + e.flow + '-1$').test(f.main.getAttribute('href')) && f.buttons.join() === 'Continue', f.html);

  const g = morning(); g.set(1, 40); g.to(22.9); const h = g.read(2, 12);
  same('at night the set waits for the morning', [h.title, h.buttons], ['Go on tomorrow at 9:00 AM', ['Go on with part 2 of 3']]);

  // ---------- a repeat is one practice
  const flows = (box) => { const l = JSON.parse(box.local['prepSite.v1']).flows; return Object.keys(l).map((id) => l[id]); };
  const r = morning(); r.set(1, 40, 3); r.over('break'); r.over('story:1'); r.set(2, 40, 2); r.to(13);
  const go = r.page('practice.html?again=1&n=5&').went, F = flows(r.box)[0];
  same('the repeat of a plan starts at once, with its questions', [/^mock\.html\?list=[^&]+&job=aws-support&kind=tech&time=1d.*flow=\w+-0$/.test(go), F.steps.map((s) => s.name + ': ' + s.line), F.name], [true, ['Mock interview: 5 questions.'], 'Repeat, Cloud support engineer, technical round']);
  const m = open(go, r.box); check('... the ones that were missed', m.at('.where') === 'Question 1 of 5'); mock(m, 'g', 0);
  const n = look(m, 'mock.html, after a repeat'), was = n.at('.nextup h2');
  same('at its end comes the next step of the plan', [n.at('.nextup .eyebrow'), was === n.w.Practice.next(o).title, was === 'Repeat what you missed'], ['Next in my plan', true, false]);
  same('with nothing to repeat it is the plan page', morning().page('practice.html?again=1&').went.split('?')[0], 'plan.html');

  // A missed task is part of it, once its time has come.
  const t = morning(); t.set(1, 40, 3); const task = [].concat(...t.page().w.Ask.plan(o).sets.map((s) => s.refs)).map(A.topicOf).map((id) => A.topic(id).cases[0]).filter(Boolean)[0];
  t.page().w.Ask.rate(task, 'again', { secs: 300 }); t.to(12);
  t.page('practice.html?again=1&n=5&'); same('a missed task comes last', flows(t.box)[0].steps.map((s) => [s.name, s.href.split('?')[0]]), [['Mock interview', 'mock.html'], ['Task', 'case.html']]);

  // Before an online test it is a quick quiz on what was learned so far.
  { const q = morning(), x = PLAN.replace('tech', 'test') + '&role=support', ot = Object.assign({}, o, { kind: 'test' }), y = open('practice.html?' + x, q.box).w; y.Ask.plan(ot).sets[0].refs.forEach((ref) => y.Ask.rate(ref, 'got')); y.Ask.mark(ot, 1, 'mocked');
    const z = open('practice.html?again=all&n=7&' + x, q.box).went, u = new URL(z, 'http://x/').searchParams; same('before an online test: a quick quiz on the topics of the sets that are done', [z.split('?')[0], u.get('count'), u.get('subjects').split(',').every((id) => y.Ask.plan(ot).sets[0].refs.map(A.topicOf).includes(id))], ['quiz.html', '7', true]); }

  // ---------- "Mark as done" and Undo, on the last screen of a practice
  const s = morning(), now = () => s.page().w.Practice.next(o); for (let i = 0; now().kind !== 'story' && i < 9; i++) if (now().kind === 'set') s.set(now().set, 40); else s.over(now().id);
  s.page().w.Prep.update((y) => { y.flows = { z1: { t: 1, done: {}, steps: [{ name: 'Mock interview', line: '1 question.', label: 'Start', href: 'mock.html?list=' + P.putList([A.plan(o).sets[0].refs[0]]) + '&' + at + '&flow=z1-0' }], of: o, name: 'Repeat' } }; });
  const v = open('mock.html?list=' + P.putList([A.plan(o).sets[0].refs[0]]) + '&' + at + '&flow=z1-0', s.box); mock(v, 'g', 0);
  same('your stories come next, with "Mark as done"', [v.at('.nextup h2'), v.all('.nextup a, .nextup button').map(text)], ['My stories', ['Open My stories', 'Mark as done']]);
  v.click('.nextup [data-over]');
  const after = v.at('.nextup h2'), toast = text(v.body).includes('My stories: done.');
  check('one tap marks them as done, and the card shows the next step', after !== 'My stories' && !!v.state.planDone[K]['day:story:1'] && toast, after + ' ' + JSON.stringify(v.state.planDone[K]));
  const undo = v.all('button').filter((x2) => text(x2) === 'Undo')[0]; if (undo) v.click(undo);
  same('... and Undo takes it back', [!!undo, v.at('.nextup h2'), !!v.state.planDone[K]['day:story:1']], [true, 'My stories', false]);
  CLOCK.to(10);
}

// ---------------------------------------------------------------- the task of a set follows the interviews for the job (tasks in data/plans.js)
{
  const W = full.w, LIST = W.PLANS.tasks, split = W.StudyMap.split, itemsOf = (role) => W.SCEN.filter((s) => s.roles.includes(role)), set = (job, kind, time) => ({ job, kind, time: time || '1d', role: W.StudyMap.job(job).role });
  const firstOf = (k) => ((/first=([^&]*)/.exec(k.href) || [])[1] || '').split(',').filter(Boolean), on = (id, topic) => split(W.StudyMap.picks(topic).ex).includes(id);
  // Every set with a part tasks: { l: its kinds, now: the one the plan opens, num }.
  const sets = (x) => A.plan(x).sets.filter((s) => s.parts.some((p) => p.how === 'tasks')).map((s) => { const l = X.setKinds(x, s.num, itemsOf(x.role), 1); return { l, now: l.find((k) => k.turn), num: s.num }; });
  const wrong = { turn: [], rest: [], ghost: [] }; let n = 0;
  W.PATHS.jobs.forEach((j) => ['test', 'tech', 'final'].forEach((kind) => sets(set(j.id, kind)).forEach((s) => {
    const at = j.id + ' ' + kind + ' set ' + s.num, turns = s.l.filter((k) => k.turn).length; n++;
    if (turns !== (s.l.length ? 1 : 0)) wrong.turn.push(at + ': ' + turns);
    if (!LIST[j.id] && s.l.length && (s.now !== s.l[Math.floor(s.num / 2) % s.l.length] || s.l.some((k) => firstOf(k).length))) wrong.rest.push(at);
    s.l.forEach((k) => firstOf(k).forEach((id) => { const t = W.SCEN.find((y) => y.id === id); if (!t || !k.id.split(',').includes(t.type) || !t.roles.includes(j.role)) wrong.ghost.push(at + ' ' + id); }));
  })));
  check('there are sets with tasks', n > 200, n); none('each opens one kind of them', wrong.turn);
  none('a job without a list: its kinds take turns', wrong.rest);
  none('the tasks that come first exist, for this job and of this kind', wrong.ghost);
  none('every kind in a list has a task for the job', [].concat(...Object.keys(LIST).map((j) => [].concat(...Object.values(LIST[j]).map(split)).filter((x) => !X.kinds(itemsOf(W.StudyMap.job(j).role), x.includes(':') ? [x.split(':')[1]] : undefined).some((k) => k.id === x.split(':')[0])).map((x) => j + ' ' + x))));
  // The first six tasks of a plan, whatever its size: each kind as often as its share, and the largest share first.
  const six = (job, kind) => sets(set(job, kind, '2d')).slice(0, 6), names = (job, kind) => six(job, kind).map((s) => (s.now ? (s.now.live ? 'aloud ' : '') + s.now.id : 'none')), puzzles = (job, kind) => six(job, kind).filter((s) => s.now && !s.now.live && ['code-puzzle', 'code-build'].some((t) => on(firstOf(s.now)[0], t))).length;
  check('software engineer: code first, then a design, and half of the tasks are code', names('swe', 'tech')[0] === 'script' && names('swe', 'tech').slice(0, 3).includes('aloud design') && names('swe', 'tech').filter((k) => k === 'script').length >= 3, names('swe', 'tech').join(', '));
  check('its online test: only puzzles and classes', puzzles('swe', 'test') === 6, names('swe', 'test').join(', '));
  check('puzzles for software and AI engineers, at most one for a data engineer, none for an analyst', puzzles('swe', 'tech') >= 3 && puzzles('ai-eng', 'tech') >= 1 && puzzles('data-eng', 'tech') <= 1 && !puzzles('data-analyst', 'tech'), ['swe', 'ai-eng', 'data-eng', 'data-analyst'].map((j) => puzzles(j, 'tech')).join(', '));
  none('SQL first for data engineers, analysts and analytics engineers, and it comes back', ['data-eng', 'data-analyst', 'analytics-eng'].filter((j) => names(j, 'tech')[0] !== 'sql' || names(j, 'tech').lastIndexOf('sql') < 3).map((j) => j + ': ' + names(j, 'tech').join(', ')));
  // Data centers, buying and programs: what each of these interviews tests (research/72, part 4.4).
  const opens = (job) => six(job, 'tech').map((s) => (s.now ? (s.now.live ? 'aloud ' : '') + s.now.id : 'none') + ' ' + ((s.now && firstOf(s.now)[0]) || '')), about = (job, topic) => six(job, 'tech').filter((s) => s.now && on(firstOf(s.now)[0], topic)).length;
  check('a buyer plays a negotiation first, and then works on a case with costs', opens('procure')[0] === 'aloud role ' && /^case dcc-k/.test(opens('procure')[1]), opens('procure').join(', '));
  check('it is the talk with a supplier', A.cases({ kind: 'role', topic: ['vendors'] }).join() === 'se#ss-31');
  check('a program manager works on a case first, with its break-even point', opens('pm')[0] === 'case pm-k01', opens('pm').join(', '));
  check('a technician gets server tasks, also in sets about other topics', about('dc-tech', 'hw') >= 3 && opens('dc-tech').some((x) => /^rank/.test(x)), opens('dc-tech').join(', '));
  check('a capacity planner works out power and space', about('dc-capacity', 'dc-power') >= 1 && about('dc-capacity', 'dc-capacity') >= 1, opens('dc-capacity').join(', '));
  // A reader who does the first task of each set gets a new one each time, as long as there is one.
  const again = [], left = (k, x, done) => itemsOf(x.role).some((y) => !done[y.id] && k.id.split(',').includes(y.type) && /subjects=([^&]*)/.exec(k.href)[1].split(',').some((t) => on(y.id, t)));
  Object.keys(LIST).forEach((job) => ['tech', 'test'].forEach((kind) => { const x = set(job, kind, '2d'), done = {}; sets(x).forEach((s) => { if (!s.now || s.now.live) return; const id = firstOf(s.now).find((y) => !done[y]); if (!id && left(s.now, x, done)) again.push(job + ' ' + kind + ' set ' + s.num); if (id) done[id] = 1; }); }));
  none('no task comes twice while there is another', again);
  // The pages: the plan starts the set, and its task part opens the first task of the address, or the first topic of a spoken one.
  const x = set('swe', 'tech'), at = 'job=swe&kind=tech&time=1d&role=data-ai', part = (num) => { const box = { local: {}, session: {} }; open('practice.html?set=' + num + '&go=1&' + at, box); return open(Object.values(JSON.parse(box.local['prepSite.v1']).flows)[0].steps.find((s) => /^(scenarios|case)\.html/.test(s.href)).href, box); };
  const typed = sets(x).find((s) => !s.now.live), said = sets(x).find((s) => s.now.live), first = W.SCEN.find((s) => s.id === firstOf(typed.now)[0]);
  check('the page opens that task', part(typed.num).body.textContent.includes(first.title), first.title);
  { const topic = decodeURIComponent(/topic=([^&]*)/.exec(said.now.href)[1]).split(',')[0], t = part(said.num), says = A.cases({ kind: said.now.id, topic: [topic] }).map((r) => text(parse(A['case'](r).title))); check('and a spoken one of the right topic', says.length > 0 && says.some((y) => t.body.textContent.includes(y)) || t.at('h1').length > 0 && A.cases({ kind: said.now.id, topic: [topic] }).some((r) => { const c = t.w.Ask['case'](r); return c && t.body.textContent.includes(text(parse(c.says || '')).slice(0, 40)); }), topic + ' | ' + t.at('h1').slice(0, 80)); }
  const many = sets(x).find((s) => s.l.length > 1), p = open('practice.html?set=' + many.num + '&' + at, { local: {}, session: {} }), chosen = () => p.all('[data-kind]').filter((b) => b.getAttribute('aria-pressed') === 'true').length;
  same('the reader can choose another kind too', [chosen(), (p.click(p.all('[data-kind]').find((b) => b.getAttribute('aria-pressed') !== 'true')), chosen())], [1, 2]);

  // The minutes. The plan chooses the task before its file is loaded, so what it counts has to fit what the page opens.
  const task = (id) => W.SCEN.find((s) => s.id === id), puzzle = (id) => !!task(id) && task(id).type === 'script' && on(id, 'code-puzzle'), counted = (s) => (s.parts.find((p2) => p2.how === 'tasks') || {}).minutes, lone = (l) => [...new Set(l)];
  // Every task that a plan opens, for a reader who does the first new one of each set: { num, id, min }. page: from the addresses of the page.
  const planned = (o2, page) => { const done = {}, items = itemsOf(o2.role); return A.plan(o2).sets.filter(counted).map((s) => { const k = page ? X.setKinds(o2, s.num, items, 1).find((y) => y.turn) : s.task, l = !k || k.live ? [] : page ? firstOf(k) : k.first(k.kind), id = l.find((y) => !done[y]) || l[0] || ''; done[id] = 1; return { num: s.num, id, min: counted(s), later: s.later }; }); };
  const off = []; let puzzled = 0;
  Object.keys(LIST).forEach((job) => ['test', 'tech'].forEach((kind) => ['1d', 'all'].forEach((time) => planned(set(job, kind, time), time === '1d').forEach((s) => { const want = puzzle(s.id) ? 25 : 12; if (want === 25) puzzled++; if (s.min !== want) off.push([job, kind, time, s.num, s.id, s.min].join(' ')); }))));
  none('a puzzle counts 25 minutes, and every other task 12', off); check('... in many sets', puzzled > 40, puzzled);
  // A job without a list: its address names no task, so the page chooses by itself.
  const titled = [], shown = (job, kind, num) => { const box = { local: {}, session: {} }, q = 'job=' + job + '&kind=' + kind + '&time=1d&role=' + W.StudyMap.job(job).role; open('practice.html?set=' + num + '&go=1&' + q, box); return open(Object.values(JSON.parse(box.local['prepSite.v1']).flows)[0].steps.find((s) => /^scenarios\.html/.test(s.href)).href, box).body.textContent; };
  W.PATHS.jobs.filter((j) => !LIST[j.id]).forEach((j) => ['test', 'tech'].forEach((kind) => A.plan(set(j.id, kind)).sets.filter((s) => !s.later && counted(s) && s.task.kind === 'script').forEach((s) => { const says = shown(j.id, kind, s.num), hit = W.SCEN.filter((y) => y.type === 'script' && says.includes(y.title))[0]; titled.push({ at: [j.id, kind, s.num].join(' '), ok: !!hit && puzzle(hit.id) === (counted(s) === 25), p: counted(s) === 25 }); })));
  check('the same for the jobs without a list', titled.filter((y) => y.p).length >= 3 && titled.some((y) => !y.p) && titled.every((y) => y.ok), titled.map((y) => y.at + ' ' + y.ok + ' ' + y.p).join(', '));
  // The puzzles: brackets for a stack, and the broken release for binary search (owner, 2026-12-24).
  const days = planned(set('swe', 'tech', '2d')).filter((s) => !s.later && puzzle(s.id)).map((s) => s.id);
  none('both are in the plans for software, AI and data engineers', ['swe', 'ai-eng', 'data-eng', 'ml-eng'].filter((job) => { const l = planned(set(job, 'tech', 'all')).map((s) => s.id); return !l.includes('sup-s12') || !l.includes('sup-s16'); }));
  check('the brackets come within 2 days for a software engineer, and no pattern comes twice there', days.includes('sup-s12') && lone([].concat(...days.map((id) => split(task(id).asks)))).length === [].concat(...days.map((id) => split(task(id).asks))).length, days.join(', '));
  // The kinds that the reader chose for sets: the plan counts what they open, and gives a new task to each set too.
  const mine = (...ks) => open('practice.html?set=2&' + at.replace('1d', '2d'), { local: { 'prepSite.v1': JSON.stringify({ v: 1, practice: { setOwn: ['read', 'tasks', 'mock'], setKinds: ks } }) }, session: {} }).w, own = mine('script'), l2 = own.Ask.plan(set('swe', 'tech', '2d')).sets.filter(counted);
  const used = {}, got = l2.map((s) => { const k = own.Practice.setKinds(set('swe', 'tech', '2d'), s.num, itemsOf('data-ai'), 1).find((y) => y.id === 'script'), id = k ? firstOf(k)[0] : '', old = used[id]; used[id] = 1; return { id, old: !!(id && old), ok: !id || counted(s) === (puzzle(id) ? 25 : 12) }; });
  check('only scripts, by choice: the right minutes, and a new one each time', got.filter((y) => puzzle(y.id)).length >= 3 && got.every((y) => y.ok && !y.old), got.map((y) => y.id + ' ' + y.ok + ' ' + y.old).join(', '));
  const two = mine('sql', 'script').Ask.plan(set('swe', 'tech', '2d')).sets.map(counted);
  check('two kinds by choice are two tasks', two.includes(24) || two.includes(37), two.join(', '));
}

// ---------------------------------------------------------------- the cheat sheet, the first part of set 1. Its page is tested in tests/sheet-part-test.js.
{
  const box = { local: {}, session: {} }, at = PLAN + '&role=support', page = (more, b) => open('practice.html?' + at + (more || ''), b || box), set = () => page().w.Ask.plan(o).sets[0], t = page('&set=1');
  const steps = () => Object.values(t.state.flows)[0].steps; t.click('#start');
  same('it opens first, in the short version', [t.went || t.w.location.href, steps().map((s) => s.name)].map(String).map((x) => /^read\.html\?.*&v=15&flow=\w+-0$/.test(x) || x), [true, 'Cheat sheet,Read the answers,Mock interview']);
  const id = Object.keys(t.state.flows)[0], part = (i) => page('&flow=' + id + '-' + i).w, f = () => page().w.Prep.load().flows[id];
  same('it has no questions, so it does not count as answered', (({ of, n, line }) => [of, n, line])(t.w.Practice.progress(f())), [10, 0, 'Part 1 of 3: cheat sheet. 0 of 10 answered.']);
  check('nothing is begun yet', page().w.Practice.next(o).label === 'Start');
  part(0).Practice.hold({ at: 'net' }); check('a later area is a place to go on from', page().w.Practice.next(o).label === 'Continue' && part(0).Practice.held().at === 'net');
  same('its button leads to the next part', part(0).Practice.ahead(), { href: steps()[1].href, label: 'Next: Read the answers' });
  const left = set().left, to = part(0).Practice.over();
  same('then the part is done, and its time is not left any more', [to, f().done, left - set().left, set().minutes, page().w.StudyPlan.done(o, 'sheet') !== ''], [steps()[1].href, { 0: true }, 15, left, true]);
  same('a new start of the set leaves it out', page('&set=1&go=1', { local: Object.assign({}, box.local), session: {} }).went, steps()[1].href);
  const w = page().w; w.Prep.update((s) => { s.flows = {}; }); check('... also when the practice is gone', /^learn\.html/.test(page('&set=1&go=1').went) && w.Practice.waysText(set(), w.Practice.waysLeft(set())) === 'read the answers, then a mock interview');
  w.Ask.reset(o, 1); same('after a reset the set begins with it again', [set().left, page('&set=1&go=1').went.split('?')[0]], [left, 'read.html']);
  const mine = page('&set=1'); mine.click('[data-how="read"]'); mine.click('[data-how="mock"]'); same('it never stays alone', mine.all('[data-how]').filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-how')), ['sheet', 'mock']);
  check('set 2 does not have it', !page('&set=2').body.querySelector('[data-how="sheet"]') && page('&set=2').w.Ask.plan(o).sets[1].sheet === undefined);
}

// ---------------------------------------------------------------- scenarios.html: SQL on a real database (POST /api/check)
{
  const start = (id, sql, reply) => { const b = { local: {}, asked: [] }, t = open('scenarios.html?role=all&start=1&ids=' + id, b); write(t, '#reply', sql).click('#submit'); const a = b.asked[0]; if (reply) a.reply(...reply); return Object.assign(t, { a }); };
  const task = full.w.SCEN.find((x) => x.type === 'sql' && x.checks[0].re), own = full.w.SCEN.find((x) => x.type === 'sql' && typeof x.checks[0] === 'string'), score = (t) => { const e = (t.state.log || []).find((x) => x.kind === 'scen'); return e && e.got + ' of ' + e.max; };
  const wait = start(task.id, 'select 1');
  same('a query goes to the server with the name of its task, and nothing else', Object.keys(wait.a).filter((k) => k !== 'reply').map((k) => k + ' ' + wait.a[k]), ['kind sql', 'id ' + task.id, 'sql select 1']);
  check('and one tap is enough', wait.one('#submit').disabled && !wait.at('#fb') && !score(wait));
  const right = look(start(task.id, 'select 1', [true, { ran: true, right: true, order: true, got: 'a\n1', want: 'a\n1' }]), 'a right query');
  check('the right rows are right, in any words', /^Right\. Your query ran on a real database and gave the right rows\./.test(right.at('#fb')) && score(right) === '1 of 1', right.at('#fb').slice(0, 100) + ' ' + score(right));
  check('another order gets a remark', /Only their order is different/.test(start(task.id, 'select 1', [true, { ran: true, right: true, order: false, got: 'a\n1', want: 'a\n1' }]).at('#fb')));
  const other = look(start(task.id, task.model, [true, { ran: true, right: false, order: true, got: 'a | b\n1 | <i>x</i>', want: 'a | b\n1 | y' }]), 'a wrong query');
  check('other rows are not, whatever the query looks like', /^Not yet\. .* Your rows a b 1 <i>x<\/i> The right rows a b 1 y /.test(other.at('#fb')) && score(other) === '0 of 1', other.at('#fb').slice(0, 160) + ' ' + score(other));
  const typo = start(task.id, 'selec 1', [true, { ran: false, error: 'near "selec": syntax error', other: false }]);
  check('a query that did not run shows the message of the database', typo.at('#fb').includes('Your query did not run: near "selec": syntax error.') && score(typo) === '0 of 1', typo.at('#fb').slice(0, 120));
  const pg = start(task.id, task.model + ' ::int', [true, { ran: false, error: 'unrecognized token: ":"', other: true }]);
  check('words of another database: the page looks for the parts, and says why', /points found/.test(pg.at('#fb')) && pg.at('#fb').includes('The database here is SQLite, and it can\'t run your query: unrecognized token: ":".'), pg.at('#fb').slice(0, 200));
  check('no database, or no server: the same without a reason', [[true, { ran: null }], [false, { error: 'failed' }]].every((r) => { const t = start(task.id, task.model, r); return /points found/.test(t.at('#fb')) && !/SQLite, and/.test(t.at('#fb')); }));
  const tick = start(own.id, own.model, [true, { ran: null }]);
  check('or you tick the points yourself', !!tick.body.querySelector('#saveR') && !score(tick), tick.at('#fb').slice(0, 100));
  check('a task that you had to tick is checked too', /^Right\./.test(start(own.id, own.model, [true, { ran: true, right: true, order: true, got: 'a\n1', want: 'a\n1' }]).at('#fb')));
  const empty = { local: {}, asked: [] }, e = open('scenarios.html?role=all&start=1&ids=' + task.id, empty); e.click('#submit');
  same('nothing written: nothing to run', [empty.asked.length, score(e)], [0, '0 of ' + task.checks.length]);
}

// ---------------------------------------------------------------- jumping between questions and parts (steps.js)
{
  const here = (t) => t.body.querySelectorAll('.track [data-q]').findIndex((b) => b.getAttribute('aria-current') === 'step'), to = (t, i) => t.click(t.body.querySelectorAll('.track [data-q]')[i]), next = (t) => to(t, here(t) + 1), back = (t) => to(t, here(t) - 1);
  // Mock interview: skip the first, answer the others, and it comes back to the first before the end.
  const m = open('mock.html?topic=dns&n=3&role=support'), q1 = m.at('h1'), got = () => { answered(m); m.click('[data-r="got"]'); };
  same('a number for each question, the first is open', [m.body.querySelectorAll('.track [data-q]').map(text), here(m)], [['1', '2', '3'], 0]);
  next(m); same('one tap goes to the next question', m.at('.where'), 'Question 2 of 3');
  got(); same('then the third, and the number says how it went', [m.at('.where'), text(m.body.querySelectorAll('.track [data-q]')[1]), m.body.querySelectorAll('.track [data-q]')[1].getAttribute('aria-label')], ['Question 3 of 3', '\u2713', 'Number 2, Got it']); got();
  same('the one that was left out comes before the results', [m.at('.where'), m.at('h1')], ['Question 1 of 3', q1]); got();
  check('and then the results', /^You had 3 of 3/.test(m.at('.score h1')) && m.state.quizHistory.length === 1, m.at('.score h1'));
  // Quick quiz.
  const q = open('quiz.html?subjects=dns&count=3&start=1&role=support'); next(q); next(q); same('the quiz too', q.at('#qProgress'), 'Question 3 of 3');
  play(q, 'r'); check('all three are asked before the results', /^3 of 3/.test(q.at('#rScore')), q.at('#rScore'));
  const u = open('quiz.html?subjects=dns&count=3&start=1&role=support'); next(u); back(u); same('and back', u.at('#qProgress'), 'Question 1 of 3');
  // A set: a part that was left out keeps the set open.
  const box = { local: {}, session: {} }, at = PLAN + '&role=support', set = () => open('practice.html?' + at, box).w.Ask.plan(o).sets[0];
  const p = open('practice.html?set=1&' + at, box); ['sheet', 'read', 'quiz'].forEach((h) => p.click('[data-how="' + h + '"]')); p.click('#start');
  const steps = Object.values(p.state.flows)[0].steps, z = open(steps[1].href, box);
  same('both parts are tabs above the numbers', [z.body.querySelectorAll('.ptabs a').map((a) => a.getAttribute('href')), z.body.querySelectorAll('.ptabs a').map((a) => a.getAttribute('aria-current') || ''), z.body.querySelectorAll('.track .segs').length], [steps.map((x) => x.href), ['', 'step'], 1]);
  const first = open(steps[1].href, box); first.click('#reveal'); first.click('.opt'); first.click('[data-conf="sure"]');
  const again = open(steps[1].href, box); check('an open quiz goes on after a visit to another part', again.body.querySelectorAll('#qTrack i').length >= 5 && !!again.body.querySelector('#qFeedback').firstChild, again.at('#qProgress'));
  again.click('#next'); play(again, 'r'); same('the last part first: the set is not done, and the first part is next', [set().done, again.at('.nextup .eyebrow')], [false, 'Next: part 1 of 2']);
  const l = open(steps[0].href, box); mock(l, 'g', 0); check('with both parts it is done', set().done && /^Set 1 is done/.test(l.at('.nextup .eyebrow')), l.at('.nextup'));
}

// ---------------------------------------------------------------- several plans and practices at the same time (going in practice.js)
{
  const box = { local: {}, session: {} }, start = (h) => { const t = open('practice.html?role=support', box); t.click('[data-from="job"]'); how(t, h); return open(leads(t), box); }, list = () => open('practice.html?role=support', box);
  check('nothing is going on at first', !list().at('#going'));
  const m = start('mock'); answered(m); m.click('[data-r="got"]'); const q1 = m.at('h1');
  start('quiz'); same('a practice without an answer is not in the list', list().body.querySelectorAll('.going li').length, 1);
  const q = start('quiz'); q.click('#reveal'); q.click('.opt'); q.click('[data-conf="sure"]'); q.click('#next');
  let l = list(), rows = l.body.querySelectorAll('.going li');
  check('both are there, the last one first, with how far they are', rows.length === 2 && /^Quick quiz ?.+ 1 of 10 answered\. Details/.test(text(rows[0])) && /^Mock interview ?.+ 1 of 5 answered\. Details/.test(text(rows[1])), rows.map(text).join(' | '));
  same('a segment for each question says how it went, and one tap goes on', [rows[1].querySelectorAll('.segs i').map((i) => i.className), rows.map((r) => text(r.querySelector('a.on')))], [['on', '', '', '', ''], ['Continue', 'Continue']]);
  box.session = {}; // another tab, or another device
  fire('click', rows[1].querySelector('.face')); const sheet = () => l.w.document.body.querySelector('.sheet'), inside = sheet().querySelector('.in');
  check('the details come in one sheet over the page, with Continue, and nothing in it opens further', !sheet().querySelectorAll('summary').length && text(sheet().querySelector('.foot')) === 'Continue Take off this list', text(sheet()));
  check('a tap says what it is about: when, the topics, each question and how it went', /Everything for .+ Started today, .*\d topics?, answered so far .+ 1 of \d.* Got it .+ Next /.test(text(inside)) && text(inside).includes(q1.replace(/^Tell me about this: /, '').slice(0, 30)) && inside.querySelectorAll('.what li').length === 5, text(inside));
  const m2 = open(rows[1].querySelector('a.on').getAttribute('href'), box); same('the mock interview goes on at the same question', [m2.at('h1'), m2.at('.where')], [q1, 'Question 2 of 5']);
  check('one part alone has no list of parts', !m2.body.querySelector('.ptabs'));
  mock(m2, 'g', 0); l = list(); same('what is finished leaves the list', l.body.querySelectorAll('.going li').length, 1);
  const offList = (t) => { fire('click', t.body.querySelector('.going .face')); fire('click', t.w.document.body.querySelector('.sheet [data-off]')); }; offList(l); l.click('.gone button'); same('a tap takes one off, with a way back', list().body.querySelectorAll('.going li').length, 1);
  offList(list()); same('and off it stays', list().body.querySelectorAll('.going li').length, 0);
  // Two plans: plan.html keeps them in planRecent.
  l.w.Prep.update((x) => { x.planPick = { job: 'aws-support', card: '', kind: 'tech', time: '1d' }; x.planRecent = [x.planPick, { job: 'data-analyst', kind: 'tech', time: '1d' }]; });
  const s = open('index.html?role=support', box); check('the start page has the other plan with its progress', /^My other plans ?Plan ?Data analyst, technical round ?0 of \d+ sets done\. Next: .+\. Details/.test(s.at('#going')), s.at('#going'));
  s.click('.going .face'); const sh = s.w.document.body.querySelector('.sheet'); check('and a tap shows its sets, with the way to it and to its Review', /\d+ questions: 0 Got it.*\d+ topics, questions you got .+ 0 of \d.*Set 1.*Next.*Open this plan Review this plan/.test(text(sh)) && /^plan\.html\?job=data-analyst/.test(sh.querySelectorAll('.foot a')[1].getAttribute('href')), text(sh));
}

// ---------------------------------------------------------------- Review shows one plan at a time
{
  const box = { local: {}, session: {} }, w = open('practice.html?role=support', box).w, Q = w.Ask, other = { job: 'data-analyst', kind: 'tech', time: '1d', role: 'analyst' };
  w.Prep.update((x) => { x.planPick = { job: 'aws-support', card: '', kind: 'tech', time: '1d' }; x.planRecent = [x.planPick, { job: 'data-analyst', kind: 'tech', time: '1d' }]; });
  const A1 = Q.within(o), B1 = Q.within(other), refs = (p) => [].concat(...Q.plan(p).sets.map((s) => s.refs)), a = refs(o).filter((r) => !B1.has(r)).slice(0, 2), b = refs(other).filter((r) => !A1.has(r)).slice(0, 3);
  a.concat(b).forEach((r) => Q.rate(r, 'again'));
  const n = (t) => t.all('#list .rows2 li').length, rev = open('review.html?tab=missed&role=support', box);
  check('it opens with the plan opened last, and says that there is more', n(rev) === 2 && /3 more outside this plan/.test(rev.at('main')), rev.at('main').slice(0, 300));
  const B2 = open('review.html?tab=missed&of=' + encodeURIComponent('job:data-analyst:tech') + '&role=support', box); same('the other plan has its own', n(B2), 3);
  check('its button asks only these', /mine=1&job=data-analyst/.test(B2.one('.nextup .btn').getAttribute('href')), B2.one('.nextup .btn').getAttribute('href'));
  const ask = open(B2.one('.nextup .btn').getAttribute('href'), box); check('and so does the mock interview', /of 3$/.test(ask.at('.where')), ask.at('.where'));
  B2.click('#all'); same('everything is one tap away', n(B2), 5);
  same('Repeat asks of one plan', [Q.missed(o).length, Q.missed(other).length, Q.missed().length], [2, 3, 5]);
}

// ---------------------------------------------------------------- the history (history.js, review.html)
{
  const box = { local: {} }, m = open('mock.html?topic=dns&n=3&role=support', box); mock(m, 'gag', 1);
  const q = open('quiz.html?subjects=dns,tls&count=4&start=1&role=support', box); play(q, 'w');
  const left = open('quiz.html?subjects=http&count=5&start=1&role=support', box); left.click('#reveal'); left.click('.opt'); left.click('[data-conf="sure"]');
  const h = open('review.html?tab=history&role=support', box), rows = h.all('#list .rows2 li').map(text);
  check('every session is there, also one that was not finished', rows.length === 3 && rows.some((r) => /^Mock interview .*DNS 2 of 3$/.test(r)) && rows.some((r) => /^Quick quiz .* of 4$/.test(r)) && rows.some((r) => /Not finished \d of 1$/.test(r)), rows.join(' | '));
  h.click('[data-kind="quiz"]'); same('one kind only', h.all('#list .rows2 li').length, 2);
  const href = h.all('#list .rows2 a').find((a) => !/Not finished/.test(text(a))).getAttribute('href'), one = look(open(href, box), 'a session of the past', 12);
  check('a session shows its questions', !one.all('.past details').length && one.all('.past .was-missed').length + one.all('.past .was-right').length === 4, text(one.main).slice(0, 200));
  const saw = one.all('.past [data-area]').map((b) => { one.click(b); return one.all('.pane h3').map(text).join() + (one.all('.pane p').every((x) => text(x)) ? '' : ' empty'); });
  check('with the answer given, the right one and the reason', saw.length === 4 && saw.every((x) => /^Your answer,Right answer,Why$/.test(x)), saw.join(' | '));
  const talk = open(h.all('#list .rows2 a').concat(open('review.html?tab=history&role=support', box).all('#list .rows2 a')).find((a) => /^Mock interview/.test(text(a))).getAttribute('href'), box);
  check('a mock interview of the past has a way to each answer', talk.all('.past [data-area]').length === 3 && talk.all('.past [data-area]').every((b) => { talk.click(b); return talk.all('.pane a').map(text).join() === 'Read the answer'; }), text(talk.main).slice(0, 200));
  one.click('[data-again="all"]'); check('and asks the same ones again', /of 4\b/.test(open(one.went, box).at('#qProgress')), one.went);
  // An interview in Claude Code (.claude/skills/mock-interview) is only in the log. It can hold a task, which a mock interview on the site can't ask.
  const live = A.cases({ topic: 'dns' })[0] || A.cases({})[0], say = (id, rate, more) => Object.assign({ kind: 'say', id, rate, at: new Date().toISOString(), uid: 'voice' + id, role: 'support', mode: 'voice', run: 'voice12345' }, more);
  const voice = { local: { 'prepSite.v1': JSON.stringify({ log: [say(A.keyOf('network#dns'), 'missed', { of: 5, pts: [1], note: 'Say <b>what</b> a resolver does.' }), say(A.keyOf('network#tls'), 'got'), { kind: 'scen', id: live, type: 'fault', got: 1, max: 1, at: new Date().toISOString(), uid: 'voicetask', role: 'support', mode: 'voice', run: 'voice12345', note: 'Ask when it started.' }] }) } };
  const all = open('review.html?tab=history&role=support', voice), last = look(open(all.one('#list .rows2 a').getAttribute('href'), voice), 'an interview in Claude Code'), areas = last.all('.past [data-area]').map((b) => { last.click(b); return last.at('.pane'); });
  check('an interview in Claude Code is in the history, as finished', /^Mock interview in Claude Code /.test(text(all.one('#list .rows2 li'))) && !/Not finished/.test(all.at('#list')) && last.at('h1') === '2 of 3', all.at('#list'));
  check('with the note for each answer', areas.length === 3 && areas[0].endsWith('Your answer You said 1 of 5 key points. Next time Say <b>what</b> a resolver does. Read the answer') && /[^.] Next time Ask when it started\. Open the task$/.test(areas[2]), areas.join(' | '));
  last.click('[data-again="all"]'); same('and its questions can be asked again', open(last.went, voice).at('.where'), 'Question 1 of 2');
  // Older sessions have no name in the log: found by their time only when the result fits.
  const old = { local: { 'prepSite.v1': JSON.stringify({ quizHistory: [{ when: '2026-03-04 10:00', mode: 'mock', right: 1, total: 2, topics: ['dns'] }, { when: '2026-03-05 10:00', mode: 'quiz', right: 7, total: 10, topics: ['dns'] }],
    log: ['got', 'missed'].map((r, i) => ({ kind: 'say', id: 'network#t-dns', rate: r, at: new Date(2026, 2, 4, 9, 50 + i).toISOString(), uid: 'aaaaaaa' + i, role: 'support' })) }) } };
  const w = open('review.html?tab=history&role=support', old).w, l = w.History2.sessions(JSON.parse(old.local['prepSite.v1']).log);
  same('old sessions stay, with their answers when these are sure', l.map((x) => [x.mode, x.right, x.total, x.items.length]), [['quiz', 7, 10, 0], ['mock', 1, 2, 2]]);
  check('without them the page says why', /Only the result of this session was saved/.test(w.History2.page(l[0])));
}


none('at most one main button on a screen', faults.primary);
none('no screen has too many links and buttons', faults.many);
none('the words are the ones of the site', faults.words);
none('every link opens a page of the new site', faults.links);

none('no broken text', faults.broken);
PAGES.forEach((f) => {
  const at = (x) => TAGS[f].indexOf(x);
  none(f + ' loads scripts that exist, in the right order', TAGS[f].filter((x) => !fs.existsSync(path.join(SITE, x))).concat(at('ask.js') > at('plan.js') && (f === 'index.html' || at('practice.js') > at('ask.js')) ? [] : ['order: ' + TAGS[f].join()]));
  check(f + ' names no old page', !/href="(guide|interview|study|paths)\.html|'(guide|interview|study|paths)\.html/.test(HTML[f]));
  if (f === 'quiz.html') check('the answer of a quiz question: 44 px of room on each link, on the button for the diagram and on a word with an explanation', /\.feedback \.learn-more a \{[^}]*min-height: 44px/.test(HTML[f]) && /\.feedback > \.linkish \{[^}]*min-height: 44px/.test(HTML[f]) && /\.q-text button\.term, \.feedback button\.term \{ padding: calc\(23px - 0\.5lh\)/.test(HTML[f]));
});

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
