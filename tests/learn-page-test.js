// Tests the page that goes through the questions one at a time (site/learn.html), as far as that works without a browser. Its
// scripts run here with the site's own data in a small stand-in for a browser tab: a tree of elements, clicks, keys and the
// history of the tab. Every question of the data is drawn in both modes, every topic has its first and its last screen drawn, and
// the ways through the page are gone through once.
// Run from the repository root: node tests/learn-page-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const CLOCK = require('./lib/clock.js'); // it is ten in the morning
const { into, WRITTEN } = require('./lib/written.js');
const { along } = require('../site/gloss.js');
const SITE = path.join(__dirname, '..', 'site'), PAGE = fs.readFileSync(path.join(SITE, 'learn.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + String(detail).slice(0, 900) + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 6).join('; '));
const flat = (a) => [].concat(...a), uniq = (a) => [...new Set(a)];

// ---------------------------------------------------------------- the tree of a page
// Strict: a tag that stays open or closes in the wrong place is an error.
const VOID = /^(br|hr|img|input|wbr|source|col)$/;
const letters = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const coded = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const READ = {};
function readPart(sel) {
  const tests = (sel.match(/^[\w-]+|#[\w-]+|\.[\w-]+|\[[^\]]+\]/g) || []).map((p) => {
    const [k, v] = p.replace(/[[\]"]/g, '').split('='), name = p.slice(1);
    return p[0] === '#' ? (e) => e.attrs.id === name : p[0] === '.' ? (e) => (' ' + e.className + ' ').indexOf(' ' + name + ' ') >= 0 : p[0] === '[' ? (e) => k in e.attrs && (v == null || e.attrs[k] === v) : (e) => e.tag === p;
  });
  return tests.length === 1 ? tests[0] : (e) => tests.every((t) => t(e));
}
class El {
  constructor(tag, attrs, up) { this.tag = tag; this.attrs = attrs || {}; this.parentNode = up || null; this.kids = []; this.on = {}; this.style = {}; }
  get className() { return this.attrs['class'] || ''; }
  set className(v) { this.attrs['class'] = v; }
  get classList() { const e = this, all = () => e.className.split(/\s+/).filter(Boolean); return { add: (c) => { if (!all().includes(c)) e.className = all().concat(c).join(' '); }, remove: (c) => { e.className = all().filter((x) => x !== c).join(' '); }, toggle(c, on) { if (on) this.add(c); else this.remove(c); }, contains: (c) => all().includes(c) }; }
  get textContent() { return this.kids.map((k) => (typeof k === 'string' ? k : k.textContent)).join(''); }
  set textContent(v) { this.kids = [String(v)]; }
  get firstChild() { return this.kids[0] || null; }
  get innerHTML() { return this.kids.map((k) => (typeof k === 'string' ? coded(k) : '<' + k.tag + Object.keys(k.attrs).map((a) => ' ' + a + '="' + coded(k.attrs[a]) + '"').join('') + '>' + (VOID.test(k.tag) ? '' : k.innerHTML + '</' + k.tag + '>'))).join(''); }
  set innerHTML(html) { this.kids = parse(html).kids; this.kids.forEach((k) => { if (typeof k !== 'string') k.parentNode = this; }); }
  get open() { return 'open' in this.attrs; }
  set open(v) { if (v === this.open) return; if (v) this.attrs.open = ''; else delete this.attrs.open; this.fire('toggle'); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  hasAttribute(k) { return k in this.attrs; }
  removeAttribute(k) { delete this.attrs[k]; }
  get outerHTML() { const e = new El(''); e.kids = [this]; return e.innerHTML; }
  remove() { this.parentNode.kids = this.parentNode.kids.filter((k) => k !== this); this.parentNode = null; }
  showModal() { this.attrs.open = ''; }
  close() { delete this.attrs.open; this.fire('close'); }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  // A list of selectors, each one of parts with spaces between them. Each selector is read once.
  is(sel) {
    return (READ[sel] = READ[sel] || sel.split(',').map((s) => s.trim().split(/\s+/).map(readPart))).some((parts) => {
      let i = parts.length - 1;
      if (!parts[i--](this)) return false;
      for (let up = this.parentNode; up && i >= 0; up = up.parentNode) if (parts[i](up)) i--;
      return i < 0;
    });
  }
  querySelectorAll(sel) { const out = []; (function go(e) { e.kids.forEach((k) => { if (typeof k === 'string') return; if (k.is(sel)) out.push(k); go(k); }); })(this); return out; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { return this.is(sel) ? this : this.parentNode && this.parentNode.closest(sel); }
  contains(e) { for (; e; e = e.parentNode) if (e === this) return true; return false; }
  appendChild(k) { this.insertBefore(k, null); }
  insertBefore(k, at) { if (k.parentNode) k.remove(); k.parentNode = this; this.kids.splice(at ? this.kids.indexOf(at) : this.kids.length, 0, k); }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  focus() { El.active = this; }
  scrollIntoView() { El.scrolled = this; }
  getBoundingClientRect() { return { width: 306 }; }
  fire(type, more) {
    const e = Object.assign({ type, target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }, more);
    for (let x = this; x; x = x.parentNode) (x.on[type] || []).forEach((fn) => fn(e));
    return e;
  }
}
function parse(html) {
  const top = new El(''), re = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let at = top, from = 0, m;
  const text = (s) => { if (s) at.kids.push(letters(s)); };
  while ((m = re.exec(html))) {
    text(html.slice(from, m.index)); from = re.lastIndex;
    const tag = m[2].toLowerCase(), attrs = {};
    if (m[1]) { if (at.tag !== tag) throw new Error('</' + tag + '> closes <' + at.tag + '>'); at = at.parentNode; continue; }
    m[3].replace(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'))?/g, (all, k, v, w) => { attrs[k] = letters(v || w || ''); });
    const e = new El(tag, attrs, at);
    at.kids.push(e);
    if (!VOID.test(tag) && !/\/$/.test(m[3])) at = e;
  }
  text(html.slice(from));
  if (at !== top) throw new Error('<' + at.tag + '> stays open');
  return top;
}
// What a reader sees: without the inside of a closed <details>, whose summary stays, and without a tab that is not chosen.
function seen(e) { return typeof e === 'string' ? e : e.hasAttribute('hidden') && e.hasAttribute('data-of') ? '' : (e.tag === 'details' && !e.open ? e.kids.filter((k) => k.tag === 'summary') : e.kids).map(seen).join(' '); }
const text = (e) => (e ? seen(e).replace(/\s+/g, ' ').trim() : '');
// The links and buttons that a reader sees, without the words that have an explanation.
// The row of numbers counts as one control: it is the same on every page. What stands in a tab of the last screen counts as one too.
const controls = (e) => e.querySelectorAll('a, button, summary').filter((x) => { if (x.hasAttribute('data-q') || x.closest('.rest [data-of]')) return false; for (let d = x.parentNode; d; d = d.parentNode) if (d.tag === 'details' && !d.open && x.parentNode !== d) return false; return !x.is('button.term'); });
// A tab of the last screen, or the text of the panel when it has only one.
const tab = (e, k) => e.querySelector('.rest [data-of="' + k + '"], .extra [data-of="' + k + '"]') || (e.querySelectorAll('.rest [data-pane]').length ? null : e.querySelector('.rest .extra'));
const primary = (e) => e.querySelectorAll('.primary').map(text);

// ---------------------------------------------------------------- a tab of a browser
const SCRIPTS = {}, code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
const TAGS = (PAGE.match(/<script src="[^"]+"/g) || []).map((x) => x.slice(13, -1));
const [PARTS, OWN] = [/<script id="parts">([\s\S]*?)<\/script>/, /<script>([\s\S]*?)<\/script>/].map((re) => new vm.Script(re.exec(PAGE)[1], { filename: 'learn.html' }));
// The history: each step has its address and its state. local outlives a page, as in a browser. late: ms that have passed.
// A <div> that a script makes has no querySelector: so the engine leaves a drawing as a placeholder (drawn in ask.js).
class Tab {
  constructor(local) { this.local = into(local || {}); this.session = {}; this.steps = []; this.now = -1; this.late = 0; }
  open(address) { this.steps = this.steps.slice(0, this.now + 1).concat({ address, state: null }); this.now++; return this.load(); }
  load() {
    const tab = this, copy = (s) => JSON.parse(JSON.stringify(s)), listen = (on) => (t, fn) => { (on[t] = on[t] || []).push(fn); }, body = new El('body'), box = new El('main', { id: 'learn' }, body);
    const at = (k) => new URL('file:///site/' + tab.steps[tab.now].address)[k], put = (s, address) => ({ address: address || tab.steps[tab.now].address, state: copy(s) });
    this.box = box; this.left = null; this.menu = null; this.files = []; this.onWindow = {}; this.onDocument = {}; El.active = body; El.scrolled = null; body.kids = [box];
    const w = this.w = { console, URLSearchParams, setTimeout: () => 0, clearTimeout() {}, navigator: {}, innerWidth: 375, innerHeight: 812, pageYOffset: 0, scrollTo(x, y) { w.pageYOffset = y; }, addEventListener: listen(this.onWindow),
      location: { get protocol() { return at('protocol'); }, get search() { return at('search'); }, get pathname() { return at('pathname'); }, get hash() { return at('hash'); }, get href() { return at('href'); }, replace(h) { tab.left = h; } },
      localStorage: { getItem: (k) => (k in tab.local ? tab.local[k] : null), setItem: (k, v) => { tab.local[k] = String(v); }, removeItem: (k) => { delete tab.local[k]; } },
      sessionStorage: { getItem: (k) => (k in tab.session ? tab.session[k] : null), setItem: (k, v) => { tab.session[k] = String(v); } },
      history: { get state() { return tab.steps[tab.now].state; }, replaceState(s, t, a) { tab.steps[tab.now] = put(s, a); }, pushState(s, t, a) { tab.steps = tab.steps.slice(0, tab.now + 1).concat(put(s, a)); tab.now++; }, back() { if (tab.now) tab.go(-1); } },
      document: { title: '', readyState: 'complete', body, documentElement: new El('html'), createElement: (t) => (t === 'div' ? Object.assign(new El(t), { querySelector: null }) : new El(t)), createDocumentFragment: () => new El(''), addEventListener: listen(this.onDocument), querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s), getElementById: (id) => body.querySelector('#' + id),
        head: { appendChild: (s) => { if (!s.src) return; tab.files.push(s.src); if (!fs.existsSync(path.join(SITE, s.src))) { if (s.onerror) s.onerror(); return; } if (s.src !== 'gloss.js') w.run(s.src); if (s.onload) s.onload(); } } } };
    w.window = w;
    vm.createContext(w);
    w.Date = CLOCK.ahead(() => tab.late);
    w.run = (f) => code(f).runInContext(w);
    TAGS.forEach(w.run);
    w.Prep.nav = (page) => { this.menu = page; };
    PARTS.runInContext(w); OWN.runInContext(w);
    return this;
  }
  // To another page and back. The browser loads the page again, or it has kept it (kept).
  away(kept) { const page = this.onWindow; page.pagehide.forEach((fn) => fn({})); if (!kept) return this.load().wait(400); page.pageshow.forEach((fn) => fn({ persisted: true })); return this; }
  go(n) { this.now += n; const e = { state: this.steps[this.now].state, stopImmediatePropagation() { this.over = true; } }; (this.onWindow.popstate || []).forEach((fn) => { if (!e.over) fn(e); }); return this.wait(400); }
  // After a tap or a key the listeners of the window have their turn.
  after(type) { (this.onWindow[type] || []).forEach((fn) => fn({ type })); return this.wait(400); }
  wait(ms) { this.late += ms; return this; }
  click(sel) { const b = typeof sel === 'string' ? this.box.querySelector(sel) : sel; if (!b) throw new Error('no ' + sel + ' on the screen: ' + text(this.box).slice(0, 120)); b.fire('click', { detail: 1 }); return this.after('click'); }
  key(k) { const e = Object.assign({ type: 'keydown', key: k, target: El.active, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }); this.onDocument.keydown.forEach((fn) => fn(e)); return this.after('keyup'); }
  at(sel) { return text(this.box.querySelector(sel)); }
  has(sel) { return !!this.box.querySelector(sel); }
  rate(r) { return this.click('[data-act]').click('[data-rate="' + r + '"]'); }
  get address() { return this.steps[this.now].address; }
  get q() { return new URL('file:///' + this.address).searchParams.get('q'); }
  get segs() { return this.box.querySelectorAll('.segs i').map((i) => i.className || '-').join(' '); }
  get log() { return (JSON.parse(this.local['prepSite.v1'] || '{}').log || []).map((e) => e.id + ' ' + e.rate + (e.repeat ? ' repeat' : '')); }
}
const goto = (address, local) => new Tab(local).open(address);

// ---------------------------------------------------------------- the words and links that a screen may have
// The names of the old site. They may stand in a question or in a text, but not on a button, a link or a closed part of this page.
const OLD = /\b(subjects?|(study |interview )?guides?|study sheets?|lessons?|exercises?|scenarios?)\b|more important|less important|can skip/i;
const HERE = ['learn.html', 'mock.html', 'case.html', 'plan.html', 'home.html', 'topics.html', 'practice.html', 'quiz.html', 'scenarios.html', 'behavioral.html', 'workstyles.html', 'terms.html'];
const KNOWN = {};
function wrong(tree, W) {
  W.OldLinks.fix(tree);
  return uniq(tree.querySelectorAll('a[href]').map((a) => a.getAttribute('href'))).filter((h) => {
    if (/^https?:\/\/[^/]+/.test(h)) return false;
    if (!(h in KNOWN)) KNOWN[h] = dead(h, W);
    return KNOWN[h];
  });
}
function dead(h, W) {
  const u = /^([\w-]+\.html)(\?[^#]*)?(#.*)?$/.exec(h);
  return !u || HERE.indexOf(u[1]) < 0 || !/[?&]role=/.test(u[2] || '') || (u[1] === 'learn.html' && W.LearnPage.run(W.LearnPage.read(u[2])).kind === 'lost');
}
const gap = (html) => /undefined<|>undefined|\[object |\[\[[a-z][\w-]*( [\w-]+)*\]\]/.test(html);

// ---------------------------------------------------------------- every question of the data
const start = goto('learn.html?topic=dns&role=support'), W = start.w, A = W.Ask, L = W.LearnPage;
const topics = flat(W.SUBJECTS.map((g) => g.list.map((s) => s.id))).filter((id) => A.topic(id).id === id), refs = uniq(flat(topics.map((id) => A.topic(id).core.concat(A.topic(id).extra))));
A.load(refs);
const plain = (h) => letters(String(h).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
{
  const bad = { draw: [], alone: [], few: [], one: [], lead: [], kind: [], points: [], tail: [], links: [], words: [], gap: [], lost: [], cut: [], deep: [], twice: [], code: [], tags: [], asked: [], nested: [] };
  const titles = new Set(topics.map((id) => A.topic(id).name).concat(refs.map((ref) => A.q(ref).title)));
  refs.forEach((ref) => {
    const q = A.q(ref), d = L.deepParts(q), heads = d.parts.map((p) => plain(p.name)), alone = {}, fill = {}, size = (h) => plain(h).replace(/\s/g, '').length, whole = d.parts.reduce((n, p) => n + size(p.html) + size(p.name), 0);
    ['quick', 'deep'].forEach((depth) => {
      const r = L.run(L.read('?q=' + encodeURIComponent(ref) + '&depth=' + depth)), say = (k, x) => { if (bad[k].length < 40) bad[k].push(ref + ' ' + depth + (x ? ': ' + x : '')); };
      if (r.kind !== 'topic' || r.refs[r.at] !== ref) { say('draw', 'opens ' + r.kind + ' ' + r.refs[r.at]); return; }
      const quick = depth === 'quick', first = L.question(r, q, false);
      alone[depth] = first.replace(/ aria-pressed="\w+"|&amp;depth=\w+/g, '');
      let ask, a, x;
      try { ask = quick ? parse(first) : null; x = L.answer(q, depth); a = parse(x.html); Object.keys(x.fill).forEach((k) => { if (depth === 'quick' || k === 'detail') fill[k] = parse(x.fill[k]); }); } catch (e) { say('draw', e.message); return; }
      // The question stands alone: no answer, no rating, one large button. In a deep dive too: below, both are compared.
      if (quick) {
        const open = parse(L.question(r, q, true)), tools = controls(open).length + controls(a).length;
        if (ask.querySelector('.answer, [data-rate]') || text(ask).indexOf(plain(q.short).slice(0, 60)) >= 0) say('alone');
        if (primary(ask).join() !== 'Show the answer' || primary(open).join() !== 'Got it') say('one', primary(ask).concat(primary(open)).join());
        if (controls(ask).length > 9 || tools > 15) say('few', controls(ask).length + ' and ' + tools);
      }
      if (primary(a).length) say('one', primary(a).join());
      if (text(a.querySelector('.lead')).length < 30) say('lead');
      if ((text(a.querySelector('.kind')) || 'answer') !== (L.KIND[q.shortKind] || 'answer')) say('kind');
      // The key points: at most 5, and one or two more in a deep dive from the summary of the text, at least 2 when there are so
      // many. The others are under More detail.
      const pts = a.querySelectorAll('.pts li').length, more = fill.detail.querySelectorAll('.pts li').length;
      if (pts > (quick ? 5 : 7) || pts < Math.min(2, q.points.length) || pts + more !== q.points.length + d.points.length) say('points', pts + ' and ' + more + ' of ' + q.points.length);
      // The closed parts have what their names say, and every one of them opens to something.
      const shut = a.querySelectorAll('[data-fill]').map((d) => d.getAttribute('data-fill'));
      if (shut.indexOf('next') >= 0 !== q.next.length > 0 || shut.some((k) => !text(fill[k]) && !fill[k].querySelector('[data-media], svg')) || (text(fill.detail) && shut.indexOf('detail') < 0)) say('tail', shut.join());
      if (/<details|<summary/.test(x.html + Object.keys(x.fill).map((k) => x.fill[k]).join(''))) say('nested');
      // The deep text is cut into parts, and none of them gets lost.
      const room = quick ? 24 : 57, l = L.layout(d.parts, room);
      if (size(l.open) + l.rest.reduce((n, p) => n + size(p.html) + (p.name === 'Read on' ? 0 : size(p.name)), 0) !== whole) say('cut');
      if (!quick && L.lines(l.open) > room + 12) say('deep', L.lines(l.open) + ' lines');
      // Links and words: both modes have the same texts, so once is enough.
      if (!quick) return;
      const trees = [ask, a].concat(Object.keys(fill).map((k) => fill[k])), links = flat(trees.map((t) => wrong(t, W)));
      if (links.length) say('links', links[0]);
      // A closed part of a text has the text's own title, and a link may have the title of a question. All other names are the page's.
      const names = flat(trees.map((t) => t.querySelectorAll('a, button, summary').filter((c) => !c.is('.jumps button, .on button, button.term') && !/^http/.test(c.getAttribute('href') || '')).map((c) => c.textContent)));
      names.filter((n) => heads.indexOf(n.trim()) < 0 && !titles.has(n.trim())).forEach((n) => { if (OLD.test(n) || /[\u2013\u2014]/.test(n)) say('words', n.slice(0, 60)); });
      if (gap(x.html + x.fill.detail + x.fill.next)) say('gap');
    });
    if (alone.quick !== alone.deep) bad.alone.push(ref + ' differs');
    // What a text says is on the page, but for buttons, the tags of the old pages, the question over a spoken answer, and a line
    // of a summary, a mistake or a second answer to one question that says the same as the text above it, with most of its words.
    const above = [q.short].concat(q.points, q.trap), next = d.next.map((y) => y.q + ' ' + y.a), there = plain(above.concat(d.traps, d.points, next, d.parts.map((p) => p.name + ' ' + p.html)).join(' ')).replace(/\W+/g, ' ').toLowerCase();
    const stems = (h) => uniq((plain(h).toLowerCase().match(/[a-z0-9]{4,}/g) || []).map((w) => w.slice(0, 5))), again = above.concat(next, flat(d.parts.filter((p) => p.name === 'More questions and answers').map((p) => p.html.split('<section class="qa">')))).map(stems), twice = (h) => { const ws = stems(h); return again.some((l) => ws.filter((w) => l.indexOf(w) >= 0).length >= 0.5 * ws.length); };
    const said = (q.deep.replace(/<sup class="cite">[\s\S]*?<\/sup>|<span class="tier[^>]*>[^<]*<\/span>/g, '').match(/<(p|li|td)\b[^>]*>[\s\S]*?<\/\1>/g) || []).filter((h) => !/<a\b|<button|<(p|li|ul|ol|div)\b[\s\S]*<(p|li|ul|ol|div)\b/.test(h));
    const missing = said.filter((h) => !/Answer out loud first, then open|^<p\b[^>]*>\s*<b>[^<]*<\/b>\s*<\/p>$/.test(h) && !twice(h)).map((h) => h.replace(/ Tags weigh how many [^.]*\./, '').replace(/>(<b>)?Evidence:/, '>').replace(/\s*\(less important\)/g, '')).map((h) => plain(h).replace(/\W+/g, ' ').toLowerCase().trim().split(' ').slice(-8).join(' ')).filter((s) => s.split(' ').length > 5 && there.indexOf(s) < 0);
    // Each question once, with its answer: those they may ask next, those to check yourself, and the parts.
    const asked = [].concat(d.next.map((y) => y.q), flat(d.parts.map((p) => [p.name].concat(p.name === 'More questions and answers' ? parse(p.html).querySelectorAll('.qa h3').map(text) : [])))).map((x) => plain(x).toLowerCase()).filter((x) => /\?/.test(x)), again2 = asked.filter((x, i) => asked.indexOf(x) !== i);
    d.parts.forEach((p) => [p.name].concat((p.html.match(/<(summary|h[2-5])\b[^>]*>[\s\S]*?<\/\1>/g) || []).map(plain)).forEach((h) => { if (/\([^()]*\b(tested|not run|run in|results from)\b[^()]*\)$|^the code, tested$/i.test(h.trim())) bad.code.push(ref + ': ' + h); }));
    const same2 = d.parts.filter((p) => plain(p.html).indexOf(plain(q.short)) === 0 || (p.html.match(/<div class="callout[^"]*">\s*<span class="label">Say it in[\s\S]*?<\/b>/g) || []).some((b) => plain(b).replace(/^Say it in[^A-Z"]*/, '') === q.ask));
    if (again2.length || same2.length) bad.twice.push(ref + ': ' + (again2[0] || same2[0].name + ' has the question and its answer again'));
    const tag = /\((more|less) important\)|(<p\b[^>]*>|<summary>)\s*(<b>)?(Matters (more|less|most)\.|Evidence:|Why this is here:|Level \d+: )|<span class="label">(In one minute|(Common )?Trap)<|Tags weigh|has three levels|Everything on this topic:/.exec(d.parts.map((p) => p.name + p.html).join('<hr>'));
    if (tag) bad.tags.push(ref + ': ' + tag[0]);
    if (d.parts.some((p) => !p.shut && /^Who gets these questions|Where this is reported\./.test(plain(p.name + ' ' + p.html)))) bad.asked.push(ref);
    if (missing.length) bad.lost.push(ref + ': ' + missing.length + ' of ' + said.length + ', such as "' + missing[0] + '"');
  });
  check('there are more than 1,000 questions in more than 150 topics', refs.length > 1000 && topics.length > 150, refs.length + ' in ' + topics.length);
  none('each question opens in its topic, and its HTML is whole', bad.draw);
  none('the question stands alone at first, in both modes: no answer and no rating', bad.alone);
  none('each screen has one large button', bad.one);
  none('few links and buttons: at most 9 before the answer and 15 in a quick review', bad.few);
  none('each answer starts with a short answer', bad.lead);
  none('a line above it says when it is only a sample or a frame, and only then', bad.kind);
  none('at most 5 key points, and the others are under More detail', bad.points);
  none('each tab has something in it', bad.tail);
  none('and nothing in an answer opens inside something else (owner, 2026-12-24)', bad.nested);
  none('no link leads to an old page or nowhere, and each one keeps the role', bad.links);
  none('no button, link or closed part has a name of the old site or a long dash', bad.words);
  none('no gap in a text', bad.gap);
  none('the parts of a deep text are all there', bad.cut);
  none('nothing of a deep text gets lost', bad.lost);
  none('but no question stands there twice, and no text begins with the answer above it', bad.twice);
  none('and none has a tag, a level or a box name of the old pages', bad.tags);
  none('who asked it, and where, waits in a closed part', bad.asked);
  const code = 'class Bike(Courier):   # a kind of courier\n    def minutes(self):\n\n        return 3\nseat          id, status', drawn = L.hang(code);
  same('a line of code that is too long goes on under its beginning, or under its second column', [parse(drawn).querySelectorAll('.ln').map((e) => e.textContent.trim() ? e.textContent : '').join('\n'), (drawn.match(/--n:\d+ch/g) || []).join(' ')], [code, '--n:2ch --n:6ch --n:2ch --n:10ch --n:14ch']);
  const kinds = (code) => parse(L.hang(code)).querySelectorAll('.ln').map((e) => (e.is('.row') ? 'whole' : 'wraps') + (e.querySelector('.rem') ? ', ' + e.querySelector('.rem').textContent : '')).join(' | ');
  same('a drawing and the columns of an output stay whole, commands and texts do not', [kinds('Shop ----(orders)----+\nBank --(file, 3 a.m.)--+--> Stock\n                             as it came'), kinds('$ lsblk -f\nNAME      FSTYPE  MOUNTPOINT\nnvme0n1   xfs     /'), kinds('SAY   Who uses it today?   How many are they?\nASK   What is slow today?   Since when is it slow?'), kinds('a = 1        # the first one\nb = 2')], ['whole | whole | whole', 'wraps | whole | whole', 'wraps | wraps', 'wraps, # the first one | wraps']);
  // A question about "this code" shows it, without the remarks that give the answer away. A question that wants new code shows none.
  const about = refs.filter((ref) => L.look(A.q(ref)));
  same('a question about a piece of code, a query plan or an error shows it', ['coding#review', 'coding#slowcode', 'coding#debug', 'coding#debugrepo', 'db#plans', 'db#iostat', 'web#code-read', 'analytics#st-regression'].filter((ref) => about.indexOf(ref) < 0), []);
  same('open under the question, and on a tab of the answer', ['coding#review', 'db#plans', 'db#iostat', 'web#code-read'].map((ref) => [false, true].map((shown) => { if (!shown) return parse(L.exhibit(A.q(ref))).querySelector('pre') ? 'open' : 'nothing'; const x = L.answer(A.q(ref), 'quick'); return /<pre/.test(x.fill.look) && text(parse(x.html).querySelector('[data-tab="look"]')); }).join(', ')), ['open, The code', 'open, The query plan', 'open, The output', 'open, The error']);
  none('without a hint, and without a solution', about.filter((ref) => /\b(bug|broken|fixed|leak(s|ed)?|repair|cProfile)\b/i.test(L.look(A.q(ref))) || /\b(write|build|design|implement)\b/i.test(A.q(ref).ask)));
  same('a line does not end inside a short part of a command', L.whole('strace -f -p PID < in.txt', 26), 'strace <span class="nowrap">-f</span> <span class="nowrap">-p</span> PID &lt; <span class="nowrap">in.txt</span>');
  same('and not between a word that opens and its quote, bracket or full stop', [along('You see (', 'NXDOMAIN', '), which', 30), along('The ', 'load balancer', ' passes', 30), along('in the /', 'x'.repeat(28), '/PID', 30)], [['(', '),'], ['', ''], ['', '']]);
  same('the note on how code was checked stands under the heading', [L.noted('The ring (tested with python3 -I)'), L.noted('The code, tested'), L.noted('What the size (n) means')], [{ name: 'The ring', html: '<p class="small muted ran">Tested with Python 3.</p>' }, { name: 'The code', html: '' }, { name: 'What the size (n) means', html: '' }]);
  none('no heading over code promises that it was tested: a small line under it says how it was checked', bad.code);
  none('a deep dive opens only about 60 lines of it', bad.deep);
  // The later one of two functions with one name silently takes the place of the other.
  const names = (PAGE.match(/<script(?: id="parts")?>[\s\S]*?<\/script>/g) || []).map((x) => (x.match(/^  function \w+\(/gm) || []).map((f) => f.slice(11, -1)));
  same('no function of the page has the name of another one', [names.length, names.every((l) => l.length > 30), flat(names.map((l) => l.filter((f, i) => l.indexOf(f) !== i)))], [2, true, []]);
}

// ---------------------------------------------------------------- the first and the last screen of every topic
{
  const bad = { first: [], last: [], few: [], parts: [], find: [], how: [], links: [], words: [], gap: [] }, areas = {}, KINDS = ['short', 'see', 'cmds', 'say', 'ideas'], state = A.state, how = A.how, ways = {};
  // For speed: each text is drawn once, and the cards of the words, which the short items do not use, are away for a while.
  const cards = W.GLOSSARY_ALL;
  W.GLOSSARY_ALL = [];
  A.how = (id) => (id in ways ? ways[id] : (ways[id] = how(id)));
  let items = 0;
  topics.forEach((id) => {
    A.loadMore(id);
    const t = A.topic(id), m = A.more(id), r = L.run(L.read('?topic=' + id)), last = L.run(L.read('?topic=' + id + '&end=1')), n = t.core.length, html = [L.first(r), L.last(last, null, m)], one = parse(html[0]), end = parse(html[1]), body = text(one);
    if (r.at !== -1 || primary(one).join() !== 'Start' || one.querySelectorAll('.rows2 li').length !== n || body.indexOf(n === 1 ? 'This is the question that interviews ask' : 'These ' + n + ' questions are what interviews ask') < 0) bad.first.push(id);
    // Nothing is answered yet, so the last screen leads back to the start. The questions asked less often stand only here.
    const more = t.extra.length ? tab(end, 'refs') : null;
    if (primary(end).join() !== 'Start' || (more ? more.querySelectorAll('li').length : 0) !== t.extra.length || body.indexOf('More questions') >= 0) bad.last.push(id + ' ' + primary(end).join());
    // Its tabs: one for each kind that the topic has, none of them empty, the first one chosen, and the number is that of the items.
    const want = KINDS.filter((k) => m[k].length).concat(t.extra.length ? 'refs' : [], t.cases.length + t.tasks ? 'cases' : []), parts = end.querySelectorAll('.rest [data-pane]'), key = (d) => d.getAttribute('data-pane');
    // One kind alone has its heading instead of a tab.
    if ((want.length > 1 ? parts.map(key).sort().join() !== want.sort().join() : parts.length || end.querySelectorAll('.rest .extra').length !== want.length) || end.querySelectorAll('details').length || parts.some((d, i) => !tab(end, key(d)).kids.length || tab(end, key(d)).hasAttribute('hidden') !== !!i || (m[key(d)] && Number(/\((\d+)\)$/.exec(text(d))[1]) !== tab(end, key(d)).querySelectorAll('[data-i]').length))) bad.parts.push(id + ' ' + parts.length + ' of ' + want.length);
    // At most 10 links and buttons, also with 3 questions rated Not yet.
    A.state = (ref) => (t.core.indexOf(ref) >= 0 && t.core.indexOf(ref) < 3 ? 'again' : 'got');
    const missed = parse(L.last(last, null, m));
    A.state = state;
    // One main button on both, and no address twice.
    [end, missed].forEach((x) => { const l = x.querySelectorAll('.nextup a, .rest .line').map((e) => e.getAttribute('href')); if (primary(x).length !== 1 || uniq(l).length !== l.length) bad.last.push(id + ' ' + primary(x).join(', ') + ' ' + l.join(' ')); });
    if (controls(end).length > 13 || controls(missed).length > 13 || missed.querySelectorAll('[data-back]').length !== Math.min(n, 3)) bad.few.push(id + ' ' + controls(end).length + ' and ' + controls(missed).length);
    // How to answer: a link on both screens, and a screen of its own, the same for all topics of an area.
    const h = A.how(id), links = [one, end].map((x) => x.querySelectorAll('[data-go="how"]').length);
    if (links.join() !== (h ? '1,1' : '0,0') || (h && text(end.querySelector('.rest a, .rest .line')) !== 'How to answer questions like these')) bad.how.push(id + ' has ' + links.join(' and ') + ' links');
    if (h && !areas[h.about]) {
      const src = L.how(L.run(L.read('?more=how&topic=' + id)), h), x = parse(src);
      areas[h.about] = true;
      if (primary(x).join() !== 'Start the questions' || ['ol', 'ul'].some((k) => x.querySelector('.method').kids.find((e) => e.tag === k).kids.length < 4) || !text(x.querySelector('.tip')) || x.querySelectorAll('details').some((d) => d.open) || gap(src) || wrong(x, W).length || OLD.test(text(x).split(' Sources ')[0]) || /[\u2013\u2014]/.test(text(x))) bad.how.push(h.about + ': ' + (wrong(x, W)[0] || (OLD.exec(text(x).split(' Sources ')[0]) || [primary(x).join()])[0]));
    }
    // The search opens an item by its first words.
    KINDS.forEach((k) => m[k].forEach((x, i) => { items++; const at = L.item(m, k, plain(x.text).split(' ').slice(0, 8).join(' ')); if (at !== i) bad.find.push(id + ' ' + k + ' ' + i + ' opens ' + at); }));
    [one, end].forEach((tree) => {
      wrong(tree, W).forEach((h) => bad.links.push(id + ' ' + h));
      controls(tree).filter((c) => !c.is('.rows2 a')).map(text).concat(tree.querySelectorAll('.lead, .all').map(text)).forEach((s) => { if (OLD.test(s.replace(t.name, '')) || /[\u2013\u2014]/.test(s)) bad.words.push(id + ' ' + s); });
    });
    if (gap(html.join(''))) bad.gap.push(id);
  });
  A.how = how; W.GLOSSARY_ALL = cards;
  none('the first screen of a topic names it, says that its list is everything, and has one button', bad.first);
  none('the questions that are asked less often are on the last screen, and on no other', bad.last);
  none('its tabs: one for each kind that a topic has, none of them empty, and the first one chosen', bad.parts);
  none('it has at most 13 links and buttons, also with 3 questions rated Not yet', bad.few);
  none('an address with the first words of a short item finds it', bad.find);
  check('the short items are in the data', items > 500, items);
  none('how to answer: a link on both screens of a topic, and steps, sentences and a tip for each area', bad.how);
  check('all areas have it', Object.keys(areas).length > 14, Object.keys(areas).length);
  none('the links of these screens work', bad.links);
  none('and they use the words of the new site', bad.words);
  none('without a gap in the text', bad.gap);
  check('a topic with a short name is called by it', /These \d+ questions are what interviews ask about DNS\./.test(start.at('.all')), start.at('.all'));
}

// ---------------------------------------------------------------- once through a topic
const four = topics.filter((id) => A.topic(id).core.length === 5 && A.topic(id).extra.length)[0], F = A.topic(four);
{
  const t = goto('learn.html?topic=' + four + '&role=support'), key = (i) => A.keyOf(F.core[i]);
  same('the page starts on the first screen, with the menu on Questions', [t.at('h1'), t.menu, t.has('.dock')], [F.name, 'learn.html', false]);
  check('it says how many questions there are, and how long they take', /^5 questions, about 20 min$/.test(t.at('.lead')), t.at('.lead'));
  t.click('.btn.primary');
  same('Start opens the first question, alone', [t.q, t.at('.where'), t.segs, t.has('.answer'), t.box.querySelectorAll('.dock button').map(text), t.at('.hint')], [F.core[0], 'Question 1 of 5', 'now - - - -', false, ['Show the answer'], 'Say your answer out loud first.']);
  check('the focus is on the question', El.active.tag === 'h1', El.active.tag);
  t.key('1');
  same('a rating before the answer does nothing', [t.q, t.log], [F.core[0], []]);
  t.click('[data-act]');
  same('a tap opens the answer and the two buttons', [t.has('.answer .lead'), t.box.querySelectorAll('.dock button').map(text), t.has('[data-act]')], [true, ['Not yet', 'Got it'], false]);
  t.click('[data-rate="again"]');
  same('Not yet is saved, and the next question comes', [t.log, t.q, t.segs, t.has('.answer')], [[key(0) + ' missed'], F.core[1], 'again now - - -', false]);
  t.click('[data-act]'); t.late -= 400; t.click('[data-rate="got"]');
  same('a second tap on the same spot does not rate the answer that just opened', [t.q, t.log.length], [F.core[1], 1]);
  t.go(-1);
  same('the way back shows the question before, with its answer still open', [t.q, t.has('.answer .lead'), t.has('.dock')], [F.core[0], true, true]);
  t.go(1).load(); t.wait(400);
  same('a reload keeps the place and the open answer', [t.q, t.has('.answer .lead')], [F.core[1], true]);
  // The tab "More detail" is open.
  const back = (kept) => {
    const x = goto('learn.html?q=sup-dep-basics&role=support').click('[data-act]'), open = () => x.box.querySelectorAll('.extra [data-tab]').filter((d) => d.getAttribute('aria-pressed') === 'true').map(text).join(' > ');
    x.click('[data-tab="detail"]');
    const was = open(); x.w.pageYOffset = 640; x.away(kept);
    return [was, open() === was, x.w.pageYOffset, x.click('[data-rate="got"]').w.pageYOffset, open()];
  };
  same('back from another page the same tab is open, at the same place, and the next question starts at the top', [back(false), back(true)], [['More detail', true, 640, 0, ''], ['More detail', true, 640, 0, '']]);
  t.click('[data-rate="got"]');
  for (let i = 2; i < 5 && t.at('.where') === 'Question ' + (i + 1) + ' of 5'; i++) t.rate('got');
  if (t.q !== F.core[0]) t.rate('got');
  same('a question rated Not yet comes back after 3 to 5 others', [t.q, t.at('.where'), t.at('.hint'), t.has('.answer')], [F.core[0], 'Question 1 again', 'You said Not yet. Try it once more, from memory.', false]);
  t.rate('got');
  while (!t.has('.last')) t.rate('got');
  same('that second try is saved as practice', t.log.filter((x) => x.indexOf(key(0)) === 0), [key(0) + ' missed', key(0) + ' got repeat']);
  same('the last screen says what is done, and how it went', [t.at('h1'), t.at('.last .lead'), t.at('.last h2.not'), t.box.querySelectorAll('[data-back]').length, t.at('.last .rows2 .ok'), t.segs], ['5 questions done', F.name + '. Got it: 4 of 5.', 'Not yet on the first try', 1, 'Got it on the second try', 'again on on on on']);
  same('and leads to a mock interview on this topic', [t.at('.nextup h2'), primary(t.box), /^mock\.html\?topic=/.test(t.box.querySelector('.nextup a').getAttribute('href'))], ['Mock interview on this topic', ['Start the mock interview'], true]);
  t.click(tab(t.box, 'refs').querySelector('a'));
  same('an extra question is a run of its own', [t.q, t.at('.where')], [F.extra[0], 'More questions: 1 of ' + F.extra.length]);
  t.go(-1);
  t.click('[data-back]').rate('got');
  same('Again leads back to the last screen', [t.has('.last'), t.log.slice(-1)], [true, [key(0) + ' got repeat']]);
  t.click('[data-back]').wait(2 * 3600000).rate('got');
  same('after more than an hour it counts', [t.log.slice(-1), t.at('.last .lead')], [[key(0) + ' got'], F.name + '. Got it: 5 of 5.']);
  t.click('.stepline .back');
  check('the way back is a link to the topics', /^topics\.html\?role=support#/.test(t.box.querySelector('.stepline .back').getAttribute('href')), t.box.querySelector('.stepline .back').getAttribute('href'));
}

// ---------------------------------------------------------------- the order of one sitting
{
  const run = (n, missed, random) => { let o = { seq: [...Array(n).keys()], pos: 0 }, out = []; while (o.pos < o.seq.length && out.length < 50) { const i = o.seq[o.pos], again = L.came(o); out.push(again ? '(' + i + ')' : i); o = L.after(o, !again && missed.indexOf(i) >= 0, random); } return out.join(' '); };
  same('a missed question comes back once, after 3 to 5 others', [run(9, [1], 0), run(9, [1], 0.5), run(9, [1], 0.99)], ['0 1 2 3 4 (1) 5 6 7 8', '0 1 2 3 4 5 (1) 6 7 8', '0 1 2 3 4 5 6 (1) 7 8']);
  same('or at the end, when fewer are left', [run(5, [2, 3], 0), run(2, [0], 0)], ['0 1 2 3 4 (2) (3)', '0 1 (0)']);
  same('but never right after itself', [run(5, [4], 0), run(1, [0], 0)], ['0 1 2 3 4', '0']);
  same('a rating that is corrected to Got it takes the second try away', L.after({ seq: [0, 1, 2, 3, 0, 4], pos: 0 }, false, 0), { seq: [0, 1, 2, 3, 4], pos: 1 });
}

// ---------------------------------------------------------------- keys, and the two modes
{
  const t = goto('learn.html?topic=' + four + '&role=support');
  t.key('ArrowRight').key('ArrowRight').key('ArrowLeft');
  same('the arrow keys go forward and back', t.q, F.core[0]);
  t.key(' ');
  same('the space bar opens the answer', [t.has('.answer .lead'), t.q], [true, F.core[0]]);
  t.key('2').key('Enter').key('1');
  same('2 is Got it, Enter opens the answer, 1 is Not yet', [t.q, t.log], [F.core[2], [A.keyOf(F.core[0]) + ' got', A.keyOf(F.core[1]) + ' missed']]);
  t.click('[data-depth="deep"]');
  same('the deep dive also starts with the question alone, and changes no setting', [t.has('.answer'), t.at('[data-depth][aria-pressed="true"]'), JSON.parse(t.local['prepSite.v1']).studyMode || ''], [false, 'Deep dive', '']);
  t.click('[data-act]');
  same('then it teaches, and asks to say the answer', [t.has('.answer .deep'), t.at('.again-say h2'), t.box.querySelectorAll('.dock button').length], [true, 'Now say it', 2]);
  t.click('[data-depth="quick"]');
  same('back in the quick review the answer stays open', [t.has('.answer .lead'), t.has('.answer .deep')], [true, false]);
  t.click('[data-depth="deep"]');
  const one = goto('learn.html?topic=dns&role=support', t.local).key('ArrowRight').click('[data-depth="deep"]');
  same('the deep dive is for one question: the next one opens as a quick review', [one.at('[data-depth][aria-pressed="true"]'), one.key('ArrowRight').at('[data-depth][aria-pressed="true"]')], ['Deep dive', 'Quick review']);
  const deepPlan = Object.assign({}, t.local, { 'prepSite.v1': JSON.stringify(Object.assign(JSON.parse(t.local['prepSite.v1']), { studyMode: 'deep' })) });
  same('the choice on My plan counts for every question, and an address can ask for another mode', [goto('learn.html?topic=dns&role=support', deepPlan).key('ArrowRight').key('ArrowRight').at('[data-depth][aria-pressed="true"]'), goto('learn.html?topic=dns&depth=quick&role=support', deepPlan).key('ArrowRight').at('[data-depth][aria-pressed="true"]')], ['Deep dive', 'Quick review']);
  const spring = goto('learn.html?q=' + encodeURIComponent('coding#spring') + '&role=support').click('[data-depth="deep"]').click('[data-act]').box;
  spring.querySelectorAll('[data-tab]').forEach((e) => { e.fire('click'); });
  const code = spring.querySelector('pre');
  same('code is drawn line by line, and no word in it gets an explanation', [code && code.getAttribute('data-nogloss'), code && code.querySelectorAll('.ln').length > 5], ['', true]);
  const more = goto('learn.html?q=sup-dep-basics&role=support').click('[data-depth="deep"]').click('[data-act]');
  more.box.querySelectorAll('[data-tab]').forEach((e) => { e.fire('click'); });
  const table = more.box.querySelector('table'), cell = table.querySelectorAll('td')[1];
  same('on a phone each row of a table with 3 columns stands as a text with the names of its columns', [table.className, table.querySelectorAll('thead tr').length, table.querySelectorAll('tbody th, thead td').length, cell.getAttribute('data-l')], ['stack', 1, 0, table.querySelectorAll('th')[1].textContent + ':']);
  const tabs = t.box.querySelectorAll('[data-tab]'), fills = () => t.box.querySelectorAll('[data-fill]').map((d) => (d.kids.length ? 'drawn' : 'empty') + (d.hidden ? '' : ', shown'));
  same('the first tab is shown, and another one is drawn when it is chosen', [fills()[0], fills()[1], (tabs[1].fire('click'), fills()[0]), fills()[1]], ['drawn, shown', 'empty', 'drawn', 'drawn, shown']);
}

// ---------------------------------------------------------------- a set of a plan
{
  const plan = 'job=aws-support&kind=tech&time=1d', t = goto('learn.html?set=1&' + plan + '&role=support'), P = t.w.Ask.plan({ job: 'aws-support', kind: 'tech', time: '1d' }), s = P.sets[0], n = s.refs.length;
  same('a set starts like a topic', [t.at('h1'), t.box.querySelectorAll('.rows2 li').length, primary(t.box), t.at('.stepline .back')], ['Set 1: ' + s.title, n, ['Start'], 'My plan']);
  check('and says that it is the whole set, and what comes then', t.at('.all').indexOf('These ' + n + ' questions are the whole set.') === 0 && /mock interview/.test(t.at('.all')), t.at('.all'));
  t.click('.btn.primary');
  s.refs.forEach(() => t.rate('got'));
  const card = (x) => [x.at('.nextup h2'), x.at('.nextup h2 + p') || text(x.box.querySelector('.nextup').kids[2]), primary(x.box), x.box.querySelector('.nextup a').getAttribute('href')];
  same('at its end the mock interview with the same questions is next', [t.at('h1'), t.at('.last .lead')].concat(card(t)), ['You read set 1', s.title + '. Got it: ' + n + ' of ' + n + '.', 'Mock interview', 'The same ' + n + ' questions, out loud, about 10 min', ['Start the mock interview'], 'mock.html?set=1&' + plan + '&role=support']);
  // One next step for a set that is learned: on its first screen, on its last one, and on the plan page (what: 'mock').
  const again = () => goto('learn.html?set=1&' + plan + '&role=support', t.local);
  same('its first screen has the same next step now, and a way to read it again', [card(again()), again().at('.howto'), again().w.Ask.plan({ job: 'aws-support', kind: 'tech', time: '1d' }).next], [card(t), 'Read the ' + n + ' answers again', { set: 1, what: 'mock' }]);
  check('the set is ticked as learned', t.w.Ask.plan({ job: 'aws-support', kind: 'tech', time: '1d' }).sets[0].learned);
  {
    // Reading an answer is not saying it from memory. So the first right answer of the mock interview brings a question back after 4 hours.
    const x = goto('learn.html?set=1&' + plan + '&role=support'), A = x.w.Ask, o = { job: 'aws-support', kind: 'tech', time: '1d' }, ref = s.refs[0], modes = () => x.w.Prep.load().log.filter((e) => A.refOf(e.id) === ref).map((e) => e.mode || '');
    x.w.StudyPlan.setInterview(o, x.w.Date.now() + 24 * 3600000);
    x.click('.btn.primary').rate('got');
    const read = A.comes(ref); x.wait(15 * 60000); A.rate(ref, 'got', { secs: 60 });
    same('Got it on the first reading is marked, and one right answer later the question still comes back today', [modes(), read, A.comes(ref)], [['read', ''], 'in 4 hours', 'in 4 hours']);
    const y = goto('learn.html?set=1&' + plan + '&role=support&q=' + encodeURIComponent(ref) + '&go=1', x.local).wait(5 * 3600000); if (y.has('[data-act]') || y.has('.btn.primary')) { if (!y.has('[data-act]')) y.click('.btn.primary'); y.rate('got'); }
    same('... and Got it on a later reading counts as said', y.w.Prep.load().log.filter((e) => A.refOf(e.id) === ref).map((e) => e.mode || ''), ['read', '', '']);
  }
  t.w.Ask.mark({ job: 'aws-support', kind: 'tech', time: '1d' }, 1, 'mocked'); t.load();
  same('after the mock interview the next set is next', [t.at('h1'), (/\d+ of \d+ sets done\.$/.exec(t.at('.last .lead')) || [''])[0]].concat(card(t)), ['Set 1 is done', '1 of ' + P.enough + ' sets done.', 'Set 2: ' + P.sets[1].title, P.sets[1].refs.length + ' questions, about ' + W.Prep.mins(P.sets[1].minutes) + '. Read the answers, then a task and a mock interview.', ['Start'], 'practice.html?set=2&go=1&' + plan + '&role=support']);
  // A reader who did set 2 first: set 1 is next. It begins with the cheat sheet, so its card starts the whole set (practice.js).
  { const x = goto('learn.html?set=2&' + plan + '&role=support').click('.btn.primary'); P.sets[1].refs.forEach(() => x.rate('got')); x.w.Ask.mark({ job: 'aws-support', kind: 'tech', time: '1d' }, 2, 'mocked'); x.load();
    same('a set that begins with the cheat sheet is offered with all its parts', card(x), ['Set 1: ' + s.title, n + ' questions, about ' + W.Prep.mins(s.minutes) + '. Read the cheat sheet and the answers, then a mock interview. You can stop after any question.', ['Start'], 'practice.html?set=1&go=1&' + plan + '&role=support']); }
  // Older questions of the plan that were rated Not yet come into the mock interview too: the number is that of practice.js.
  const late = goto('learn.html?set=2&' + plan + '&role=support').click('.btn.primary');
  late.rate('again'); late.rate('again').wait(3 * 86400000);
  const two = goto('learn.html?set=1&' + plan + '&role=support', late.local); two.late = late.late; two.click('.btn.primary');
  s.refs.forEach(() => two.rate('got'));
  two.w.run('practice.js');
  const o1 = { job: 'aws-support', kind: 'tech', time: '1d' }, picked = Object.keys(two.w).map((k) => two.w[k]).filter((x) => x && typeof x.pick === 'function' && typeof x.offers === 'function')[0].pick({ set: 1 }, o1);
  same('the last screen says how many older questions the mock interview has', [picked.older, two.at('.nextup').indexOf('The same ' + n + ' questions and 2 older ones, out loud, about 15 min') > 0], [2, true]);
  // Some are answered, one of them by its address: the others are next.
  const some = goto('learn.html?set=1&' + plan + '&q=' + encodeURIComponent(s.refs[n - 2]) + '&role=support'); some.rate('got'); some.rate('got');
  same('with open questions the last screen says how many are done, and the others are next', [some.at('h1')].concat(card(some).slice(0, 3)), ['2 of ' + n + ' questions done', 'The other ' + (n - 2) + ' questions', 'About 10 min', ['Continue with question 1']]);
  same('and the button leads there', some.click('.nextup a').q, s.refs[0]);
  const test = goto('learn.html?set=1&job=' + W.StudyMap.jobs()[0].id + '&kind=test&time=1d&role=support');
  check('a set for an online test ends with a quick quiz', /Then comes a quick quiz\./.test(test.at('.all')), test.at('h1') + ' ' + test.at('.all'));
  // A written test: nobody is asked to say something. last: the plan opened last, as plan.html saves it.
  const said = (x) => /\bout loud\b|\bsay (it|your)\b/i.test(x), pick = (job, kind) => ({ 'prepSite.v1': JSON.stringify({ planPick: { card: '', job, kind, time: '1d' } }) }), before = test.click('.btn.primary').at('.q');
  test.click('[data-depth="deep"]').click('[data-act]');
  same('in its questions it says think, not say', [/Think of your answer first\./.test(before), said(before), test.at('.again-say h2')], [true, false, 'Now answer it from memory']);
  const alone = goto('learn.html?topic=' + four + '&role=support', pick('data-analyst', 'test')).click('.btn.primary');
  same('so does a topic, when the plan opened last is for an online test', alone.at('.hint'), 'Think of your answer first.');
  for (let i = 0; i < 9 && !alone.has('.last'); i++) alone.rate('got');
  same('and after it comes a quick quiz, not a mock interview, and only once', [alone.at('.nextup h2'), said(alone.at('.nextup')), alone.box.querySelectorAll('a').filter((e) => /^quiz\.html/.test(e.getAttribute('href'))).length], ['Quick quiz on this topic', false, 1]);
  const quizzed = goto('learn.html?set=1&job=data-analyst&kind=test&time=1d&role=analyst'); quizzed.click('.btn.primary'); for (let i = 0; i < 9 && !quizzed.has('.last'); i++) quizzed.rate('got');
  same('after a set for an online test comes the quick quiz of the plan page', [quizzed.at('.nextup h2'), primary(quizzed.box), /^quiz\.html\?subjects=[\w,-]+&count=10&start=1&set=1&job=data-analyst&kind=test&time=1d/.test(card(quizzed)[3])], ['Quick quiz', ['Start the quick quiz'], true]);
  // How often a question is asked, for some plans: the list of the set, the question in it, the list of its topic, and the question there.
  const labels = [], differ = [];
  [['data-analyst', 'test'], ['data-analyst', 'tech'], ['aws-support', 'tech'], ['data-ai', 'final']].filter((x) => W.StudyMap.job(x[0])).forEach(([job, kind]) => {
    const own = pick(job, kind), set = goto('learn.html?set=1&job=' + job + '&kind=' + kind + '&time=1d&role=support', own), L1 = set.w.LearnPage.run(set.w.LearnPage.read('?set=1&job=' + job + '&kind=' + kind + '&time=1d')).refs, list = set.box.querySelectorAll('.rows2 small').map((e) => /Asked[\w ]+/.exec(text(e)));
    L1.forEach((ref, i) => {
      const id = A.topicOf(ref), at = (x) => goto(x + '&role=support', own), row = at('learn.html?topic=' + id).box.querySelectorAll('.rows2 a').filter((e) => e.getAttribute('href').indexOf('q=' + encodeURIComponent(ref) + '&') > 0)[0];
      // A question that no report names has no tag.
      const four_ = [list[i] ? list[i][0].trim() : 'none', at('learn.html?set=1&job=' + job + '&kind=' + kind + '&time=1d&q=' + encodeURIComponent(ref)).at('.freq') || 'none', row ? (/Asked[\w ]+/.exec(text(row.querySelector('small'))) || ['none'])[0].trim() : '', at('learn.html?topic=' + id + '&q=' + encodeURIComponent(ref)).at('.freq') || 'none'].filter(Boolean);
      labels.push(four_[0]);
      if (uniq(four_).length > 1) differ.push(job + ' ' + kind + ' ' + ref + ': ' + four_.join(', '));
    });
  });
  none('a question says the same on every screen: how often it is asked for this job and round', differ);
  const both = goto('learn.html?topic=dns&' + plan + '&role=support');
  same('a topic can have a plan in its address: then the way back is the plan', [both.at('h1'), both.at('.stepline .back'), both.click('.btn.primary').at('.stepline .back')], ['DNS', 'My plan', 'My plan']);
  check('with more than one label among them', uniq(labels).length > 1 && labels.length > 9, labels.join());
  same('a set keeps the question of its address', [goto('learn.html?set=1&' + plan + '&q=' + encodeURIComponent(s.refs[2]) + '&role=support').at('.where')], ['Question 3 of ' + n]);
  same('a question that has moved to another set opens there', goto('learn.html?set=1&' + plan + '&q=' + encodeURIComponent(P.sets[1].refs[0]) + '&role=support').q, P.sets[1].refs[0]);
  // After the last set of the round itself comes what the plan shows (Practice.next), and not a set with questions of other rounds.
  {
    const x = goto('learn.html?set=1&' + plan + '&role=support', JSON.parse(JSON.stringify(t.local))), o = { job: 'aws-support', kind: 'tech', time: '1d', role: 'support' }, B = x.w.Ask;
    B.plan(o).sets.forEach((y) => { if (y.num <= P.enough) B.mark(o, y.num, 'mocked'); });
    const all = []; let step;
    do { step = x.w.Practice.next(o); x.load(); all.push(x.at('.nextup h2') === step.title && primary(x.box).join() === (step.label || '')); if (step.id) x.w.Day.mark({ o }, step.id); } while (step.id && all.length < 20);
    check('after the last set of a round come the steps of the plan', all.length > 2 && all.every(Boolean), all.join());
    same('and then the plan itself, with the full mock interview', [x.at('.nextup h2'), primary(x.box)], [P.doneName, ['Back to my plan']]);
  }
  // Every set of some other plans.
  const bad = [];
  W.StudyMap.jobs().slice(0, 40).forEach((j) => ['recruiter', 'test', 'tech', 'final'].forEach((kind) => {
    const c = '&job=' + j.id + '&kind=' + kind + '&time=4h';
    t.steps[t.now] = { address: 'learn.html?set=1' + c + '&role=support', state: null };
    [t.w.LearnPage.run(t.w.LearnPage.read('?set=1' + c)), t.w.LearnPage.run(t.w.LearnPage.read('?set=1&end=1' + c))].forEach((r, i) => {
      if (r.kind !== 'set') { bad.push(j.id + ' ' + kind + ' ' + r.kind); return; }
      const html = i ? t.w.LearnPage.last(r, null) : t.w.LearnPage.first(r), tree = parse(html);
      if (primary(tree).length !== 1 || gap(html) || wrong(tree, t.w).length) bad.push(j.id + ' ' + kind + ' ' + primary(tree).join() + ' ' + wrong(tree, t.w)[0]);
    });
  }));
  none('the first set of every plan has a first and a last screen', bad);
}

// ---------------------------------------------------------------- addresses: old, short, wrong, and Read again
{
  const task = topics.map((id) => A.topic(id).cases[0]).filter(Boolean)[0], open = (a) => goto('learn.html?' + a + '&role=support');
  same('a question alone opens in its topic', [open('q=network%23dns').at('.stepline .back'), open('q=network%23dns').q], [A.topic(A.topicOf('network#dns')).name, 'network#dns']);
  const extra = open('q=' + encodeURIComponent(F.extra[0]));
  same('also one that is asked less often', [extra.q, extra.at('.where')], [F.extra[0], 'More questions: 1 of ' + F.extra.length]);
  check('a task goes to its own page', /^case\.html\?id=/.test(open('q=' + encodeURIComponent(task)).left || ''), task);
  [['topic=nothing', 'topic'], ['q=network%23nothing', 'question'], ['set=3', 'set']].forEach((x) => {
    const t = open(x[0]);
    check('an unknown ' + x[1] + ' gives a friendly line and a way on, not an empty page', t.at('h1') === 'This ' + x[1] + ' is not here' && (x[1] === 'set' ? primary(t.box).join() === 'My plan' : t.has('#search') && t.at('a') === 'All topics'), text(t.box));
  });
  const gone = open('topic=dns&q=network%23nothing');
  check('a question that is gone opens its topic, and the page says so', gone.at('h1') === 'DNS' && /not here any more/.test(text(gone.box)), text(gone.box).slice(0, 120));
  const moved = Object.keys((W.MOVED || {}).parts || {}).filter((r) => A.topicOf(r) && !A['case'](A.moved(r)))[0];
  if (moved) same('a question that was merged opens the one that took its place', open('q=' + encodeURIComponent(moved)).q, A.moved(moved));
  const words = 'ttl lower record change old server keep', t = open('topic=dns&find=' + words.replace(/ /g, '+') + '&t=dns');
  same('Read again opens the question that fits best, with its answer', [t.q, t.has('.answer .lead'), t.box.querySelectorAll('.fits').length], ['network#ttl', true, 1]);
  same('the line that tells it is marked, and says so', [t.at('.fits .from'), El.scrolled === t.box.querySelector('.fits')], ['Read this again', true]);
  same('nobody rates it: its one button leads back to the quiz', [t.at('.where'), t.has('.segs'), t.has('.again-say'), t.box.querySelectorAll('.dock button').map(text), t.key('2').log, t.q], ['Read again', false, false, ['Back to my quiz'], [], 'network#ttl']);
  let shut = 0;
  t.w.close = () => { shut++; }; t.w.setTimeout = (fn) => fn();
  t.click('.dock button');
  same('it closes the tab, and says how when the browser does not', [shut, t.at('.dock')], [1, 'Close this tab to go back.']);
  same('from a task it leads back to the tasks', (() => { const x = open('topic=dns&find=' + words.replace(/ /g, '+')); x.w.document.referrer = 'http://localhost/site/scenarios.html?types=calc'; return x.go(0).at('.dock'); })(), 'Back to my tasks');
  const far = open('topic=dns&find=zebra+marmalade+record+violin+teapot+harbour+velvet&src=https%3A%2F%2Fexample.com%2F');
  same('when no question tells it, the topic opens with its list, and no other question', [far.at('h1'), far.q, far.has('.rows2'), far.has('.answer')], ['DNS', null, true, false]);
  same('on a question the way back is its topic', [t.go(0).click('.stepline .back').at('h1'), t.q, t.has('.rows2')], ['DNS', null, true]);
  const more = open('topic=' + four + '&more=refs');
  same('an address can choose a tab of the last screen', [more.has('.last'), !!tab(more.box, 'refs') && !tab(more.box, 'refs').hasAttribute('hidden')], [true, true]);
  const id = topics.find((x) => A.topic(x).cases.length && A.more(x).short.length > 2), end = open('topic=' + id + '&end=1');
  const now = (b) => b.querySelectorAll('.rest [data-pane]').filter((d) => d.getAttribute('aria-pressed') === 'true').map((d) => d.getAttribute('data-pane'));
  same('nothing on the last screen opens and closes', end.box.querySelectorAll('.rest details').length, 0);
  end.click('.rest [data-pane="cases"]');
  same('a tab that was chosen is there again on the way back from a task', now(end.load().box), ['cases']);
  const x = A.more(id).short[2], found = open('topic=' + id + '&more=short&find=' + encodeURIComponent(plain(x.text).split(' ').slice(0, 8).join(' ')));
  same('an address opens one short item, and marks it', [text(found.box.querySelector('.rest .fits h3')), found.box.querySelectorAll('.rest .fits').length, !tab(found.box, 'short').hasAttribute('hidden'), El.scrolled === found.box.querySelector('.rest .fits')], [plain(x.q), 1, true, true]);
}

// ---------------------------------------------------------------- Read again, for questions of the quick quiz
{
  // The truth: the source of the quiz question is named by one question of its topic. Every 12th quiz question, so that it takes a second.
  W.DATA_FILES.questions.forEach(W.run);
  const M = W.StudyMap, by = {}, source = (ref) => { const q = A.q(ref); return [q.short, q.points.join(''), q.trap.join(''), q.next.map((x) => x.q + x.a).join(''), q.deep, q.sources].join(''); };
  Object.keys(W.PICKS).forEach((id) => M.split(W.PICKS[id].q).forEach((q) => { (by[q] = by[q] || []).push(id); }));
  let one = 0, right = 0, none_ = 0, n = 0;
  W.QUESTIONS.filter((q, i) => i % 12 === 0 && by[q.id]).forEach((q) => {
    const x = L.read(A.old(M.readHref(q, by[q.id])).replace(/^[^?]*/, '')), t = A.topic(x.topic), all = t.core.concat(t.extra), names = x.src ? all.filter((ref) => source(ref).indexOf(W.Prep.esc(x.src)) >= 0) : [], ref = L.best(t, x);
    n++; if (!ref) none_++;
    if (names.length === 1 && all.length > 1) { one++; if (names[0] === ref) right++; }
  });
  check('Read again finds the question that names the source of a quiz question, 9 times of 10', one > 50 && right / one > 0.9, right + ' of ' + one);
  check('and for most quiz questions there is one that tells them', none_ < 0.2 * n, none_ + ' of ' + n + ' without one');
}

// ---------------------------------------------------------------- the tabs of the last screen
{
  const row = (k) => ({ short: { q: 'Q', a: 'A' }, see: { see: 'S', check: 'C', do: '' }, cmds: { c: 'ls', m: 'M', q: '' }, say: { q: 'Q', c: 'ls', m: 'M' }, ideas: { t: 'T', d: 'D' } })[k], m = { sayName: 'Say the command', sources: '' };
  ['short', 'see', 'cmds', 'say', 'ideas'].forEach((k) => { m[k] = ['one', 'two port 53', 'three'].map((x) => Object.assign({ text: x }, row(k))); });
  const id = topics.filter((x) => A.topic(x).extra.length && A.topic(x).cases.length && A.topic(x).quiz && A.topic(x).core.length > 1)[0], r = L.run(L.read('?topic=' + id + '&end=1')), state = A.state;
  const none_ = Object.assign({}, m, { short: [], see: [], cmds: [], say: [], ideas: [] }), names = (x) => flat(x.kids.map((k) => (k.is('.extra') ? k.querySelectorAll('[data-pane]').map((b) => b.getAttribute('data-pane')) : [k.tag]))), all = ['refs', 'short', 'cases', 'see', 'cmds', 'say', 'ideas'], way = A.how;
  A.how = () => null;
  const tree = parse(L.rest(r, null, m));
  same('they come in a fixed order, and the quick quiz is one line at the end', names(tree), ['h2'].concat(all, 'a'));
  same('each only when it has something', names(parse(L.rest(r, null, none_))), ['h2', 'refs', 'cases', 'a']);
  A.state = (ref) => (ref === r.refs[0] ? 'again' : 'got');
  const many = parse(L.rest(r, null, m));
  A.state = state; A.how = way;
  same('they are the same with questions rated Not yet, and none is inside another (owner, 2026-12-24)', [names(many), many.querySelectorAll('details').length], [['h2'].concat(all, 'a'), 0]);
  const cited = parse(L.rest(r, null, Object.assign({}, m, { ideas: [], sources: '<ol><li>S</li></ol>' })));
  same('the sources of the short items stand at the end of the last ones', [cited.querySelectorAll('h3').filter((s) => text(s) === 'Sources').length, cited.querySelectorAll('[data-of="say"] h3').slice(-1).map(text)], [1, ['Sources']]);
  check('each task says what kind it is', tree.querySelectorAll('[data-of="cases"] small').every((s) => Object.keys(A.KINDS).map((k) => A.KINDS[k]).concat('Choose, calculate or think it through').indexOf(text(s)) >= 0));
  // What the rows to say ask for, in the real topics: a command, a query, a sentence, or two of them.
  const titles = {}, false_ = [];
  topics.forEach((x) => A.loadMore(x));
  topics.map((x) => [x, A.more(x)]).filter((x) => x[1].say.length).forEach(([x, more]) => {
    const d = parse(L.rest(L.run(L.read('?topic=' + x + '&end=1')), null, more)), name = text(d.querySelector('[data-pane="say"]') || d.querySelector('.extra h2')).replace(/ \(\d+\)$/, ''), c = more.say.map((y) => plain(y.c || '')).filter(Boolean);
    titles[name] = (titles[name] || 0) + 1;
    if (/sentence/.test(name) !== c.length < more.say.length || /command|query/.test(name) !== c.length > 0 || (/query/.test(name) && !/select/i.test(c[0]))) false_.push(x + ': ' + name);
  });
  none('the title of the rows to say fits what they hold', false_);
  check('and there is more than one title', Object.keys(titles).length > 3, JSON.stringify(titles));
  same('the title for queries with a definition among them', L.sayTitle([{ q: 'Q', c: '<code>select 1</code>' }, { q: 'Q', c: '' }]), 'Say the query, or answer in one sentence');
  same('an address finds an item by its first words, or by nearly all of its words', [L.item(m, 'short', 'two port'), L.item(m, 'see', 'three'), L.item(m, 'short', 'port 53')], [1, 2, 1]);
  same('and none when the words or a number do not fit, or the part is empty', [L.item(m, 'short', ''), L.item(m, 'short', 'port 54'), L.item(m, 'short', 'quite another text'), L.item({ short: [] }, 'short', 'two')], [-1, -1, -1, -1]);
}

// ---------------------------------------------------------------- the picture of a question, with a made-up one
{
  // The drawing has the form of tools/build-charts.mjs. The file of the made-up one is any file that is there.
  const ref = refs.find((x) => A.q(x).trap.length && A.q(x).points.length > 2 && A.q(x).next.length), files = { [ref]: 'data/files.js' };
  const charts = { [ref]: { title: 'DNS', alt: 'A name becomes an address.', svg: '<svg xmlns="http://www.w3.org/2000/svg" class="cchart" role="img" aria-labelledby="c1-t c1-d" width="368" height="230" viewBox="0 0 320 200"><title id="c1-t">DNS</title><desc id="c1-d">A name becomes an address.</desc><rect class="k" x="0" y="0" width="10" height="10"/><text class="n" x="1" y="2">resolver</text></svg>' } };
  const order = (depth) => { const x = parse(L.answer(A.q(ref), depth).html); return x.querySelector('.main').kids.filter((k) => k.tag).map((k) => k.className.split(' ')[0] || k.tag).concat(x.querySelectorAll('[data-tab]').map((k) => k.getAttribute('data-tab'))); }, before = order('quick').concat(order('deep')), had = [W.CHART_FILES, W.CHARTS];
  W.CHART_FILES = files; W.CHARTS = charts;
  const quick = order('quick'), deep = order('deep'), html = L.answer(A.q(ref), 'quick').html;
  [W.CHART_FILES, W.CHARTS] = had;
  same('in a quick review it is the first tab, after the answer, the key points and the common mistake', [quick.filter((k) => k !== 'links').slice(quick.indexOf('pts'), quick.indexOf('pts') + 3), text(parse(html).querySelector('[data-tab]')), html.indexOf('<svg')], [['pts', 'trap', 'chart'], 'Picture', -1]);
  same('in a deep dive it is open, right after the short answer', deep.slice(deep.indexOf('lead'), deep.indexOf('lead') + 2), ['lead', 'chart']);
  if (!(had[0] || {})[ref]) check('without a picture there is no part for it', before.indexOf('chart') < 0, before.join());
  const t = goto('learn.html?q=' + encodeURIComponent(ref) + '&role=support');
  t.click('[data-act]');
  t.w.CHART_FILES = files; t.w.CHARTS = charts;
  t.key('ArrowLeft').go(-1);
  const part = t.box.querySelector('[data-fill="chart"]');
  const svg = part.querySelector('svg');
  same('it opens with a tap, and its name says that it gets larger', svg && [svg.getAttribute('aria-label'), svg.hasAttribute('aria-labelledby')], ['A name becomes an address. Show the picture larger', false]);
  t.click(svg);
  same('a tap on it shows it on the whole screen, half as large again on a phone, and no id is there twice', t.box.querySelectorAll('dialog[open] svg').map((x) => [x.getAttribute('aria-label'), x.style.width, x.querySelectorAll('[id]').length]), [['A name becomes an address.', '459px', 0]]);
  t.box.querySelector('dialog .btn').fire('click');
  same('and Close leads back to the answer', [t.has('dialog'), t.has('.answer .lead'), El.active === svg], [false, true, true]);
}

// ---------------------------------------------------------------- the card of a word (gloss.js)
{
  const t = goto('learn.html?topic=' + four + '&role=support').click('.btn.primary').click('[data-act]'), w = t.w, word = new El('button', { 'data-g': 'queue' });
  w.GLOSSARY = into([{ id: 'queue', term: 'Queue', match: ['queue'], short: 'A line of waiting work.', more: 'It holds e.g. orders. "First in, first out" is the rule.', ex: 'An order waits.', vs: 'A stack.', test: 'Say why.', see: ['stack'] }, { id: 'stack', term: 'Stack', match: ['stack'], short: 'A pile.' }]);
  Object.assign(w, { matchMedia: () => ({ matches: true }), requestAnimationFrame: (fn) => fn() }); w.document.body.appendChild(word); w.run('gloss.js');
  const card = (lean) => { w.Gloss.lean(lean); w.Gloss.open('queue', word, 'tap'); return text(w.document.body.kids.filter((k) => k.attrs && k.id === 'glossPop')[0]); };
  same('in a quick review the card of a word is short, and the rest is one tap away', card(true), 'Queue A line of waiting work. It holds e.g. orders. Stack More about this word');
  same('in a deep dive it has everything', card(false), 'Queue A line of waiting work. It holds e.g. orders. "First in, first out" is the rule. Example An order waits. Not the same as A stack. For the interview Say why. Related Stack All terms');
}

// ---------------------------------------------------------------- Back, with something open over the question
{
  // word: a word that gloss.js has marked, and its explanation, as gloss.js leaves them in the page. bar: the search of a phone.
  const open = () => {
    const t = goto('learn.html?topic=' + four + '&role=support').click('.btn.primary').click('[data-act]'), word = new El('button', { 'data-g': 'cpu', 'aria-expanded': 'false' }), pop = new El('div', { id: 'glossPop', class: 'gloss-pop' });
    t.w.document.body.appendChild(pop); t.box.querySelector('.answer').appendChild(word); pop.hidden = true;
    t.w.Gloss = { close() { pop.classList.remove('open'); pop.hidden = true; word.setAttribute('aria-expanded', 'false'); }, mark() {}, words() {}, lean() {} };
    word.addEventListener('click', () => { word.setAttribute('aria-expanded', 'true'); pop.hidden = false; });
    const chart = new El('div', { class: 'chart' }); chart.innerHTML = '<svg viewBox="0 0 10 10"></svg>'; t.box.querySelector('.answer').appendChild(chart);
    const bar = new El('div', { class: 'site-search' }), shut = new El('button', { class: 'ss-close' }); bar.appendChild(shut); t.w.document.body.appendChild(bar);
    shut.addEventListener('click', () => bar.classList.remove('full')); shut.click = () => shut.fire('click');
    return { t, word, bar, over: () => [!pop.hidden, t.has('dialog[open]'), bar.classList.contains('full')].filter(Boolean).length, at: () => [t.q, t.has('.answer .lead'), t.has('.rows2')] };
  };
  const question = [F.core[0], true, false], list = [null, false, true];
  [['the explanation of a word', (x) => x.t.click(x.word), (x) => x.t.w.Gloss.close()],
    ['the large picture', (x) => x.t.click('.answer .chart svg'), (x) => x.t.box.querySelector('dialog .btn').fire('click')],
    ['the search of a phone', (x) => { x.bar.classList.add('full'); x.t.after('click'); }, (x) => x.bar.querySelector('.ss-close').click()]].forEach(([name, show, shut]) => {
    let x = open(), was = x.over();
    show(x); was = [was, x.over()]; x.t.go(-1);
    same('Back closes ' + name + ' and keeps the question with its answer', [was, x.over(), x.at()], [[0, 1], 0, question]);
    x.t.go(-1);
    same('and the next Back leaves the question', x.at(), list);
    x = open(); show(x); shut(x); x.t.after('click');
    same('when it was closed with its own button, one Back leaves the question', [x.over(), x.at(), x.t.go(-1) && x.at()], [0, question, list]);
    x = open(); show(x); shut(x); x.t.after('click'); show(x); shut(x); x.t.click('[data-rate="got"]').go(-1);
    same('it leaves no empty step behind, also after the next question', [x.at(), x.t.go(-1) && x.at()], [question, list]);
    x = open(); show(x); x.t.load();
    same('and a reload keeps the question', [x.t.q, x.t.has('.answer .lead'), x.t.go(-1).has('.rows2')], [F.core[0], true, true]);
  });
}

// ---------------------------------------------------------------- a question about the reader: their own story
// Every story here is made up (tests/lib/written.js).
{
  const at = (ref, beh) => goto('learn.html?q=' + encodeURIComponent(ref) + '&role=support', beh && { 'prepSite.v1': JSON.stringify({ beh }) }).click('[data-act]'), all = WRITTEN.stories, main = (x) => x.at('.answer .main'), link = (x, name) => (x.box.querySelectorAll('.answer .links a').filter((a) => text(a) === name)[0] || { getAttribute: () => '' }).getAttribute('href');
  let t = at('hire#conflict');
  same('the answer begins with it: its name, its four parts and a link to it', [main(t).startsWith('My story: Friday or Monday'), t.box.querySelectorAll('.mystory dt').map(text), /^behavioral\.html\?q=all-b07&/.test(link(t, 'Open my story'))], [true, ['Situation', 'My task', 'What I did', 'Result'], true]);
  check('... and the frame of the site comes after it', main(t).indexOf('Only a frame') > main(t).indexOf('Open my story'), main(t).slice(0, 400));
  const long = { 'all-b07': Object.assign({}, all['all-b07'], { a: 'First I asked their lead for ten quiet minutes, with nobody else in the room.\n\nThen I showed the test.' }) };
  t = at('hire#conflict', { stories: long }); const quick = t.at('.mystory'); t.click('[data-depth="deep"]');
  same('a quick review has the first words of each part, and a deep dive all of them', [/for ten quiet \.\.\./.test(quick), /nobody else/.test(quick), /with nobody else in the room\. Then I showed the test\./.test(t.at('.mystory'))], [true, false, true]);
  t = at('hire#intro');
  same('a short answer about the reader has the names of its own parts', [t.at('.mystory h2'), t.box.querySelectorAll('.mystory dt').map(text)], ['My answer', ['What I do now']]);
  t = at('hire#conflict', { stories: {} });
  same('without a story there is a link to write it, in the same question of My stories', [t.has('.mystory'), /^behavioral\.html\?q=all-b07&edit=1&/.test(link(t, 'Write my story for this question'))], [false, true]);
  t = at('hire#disagree', { stories: { 'all-b07': all['all-b07'] } });
  check('... or the story that can answer this too', !t.has('.mystory') && /Your story "Friday or Monday" can answer this too\./.test(main(t)) && /q=pm-s04&(?!edit)/.test(link(t, 'Use it here, or write another one')), main(t).slice(-300));
  t = at('hire#conflict', { stories: { 'all-b07': { title: '<img src=x>', s: '<b>bold</b>' } } });
  check('its text is never read as HTML', !t.has('.mystory img') && !t.has('.mystory b') && /<b>bold<\/b>/.test(t.at('.mystory')), t.at('.mystory'));
  t = at(F.core[0]);
  check('a question that no story answers has none of it', !t.has('.mystory') && !/my story|my stories/i.test(main(t)));
}

// ---------------------------------------------------------------- how to answer
{
  const t = goto('learn.html?topic=' + four + '&role=support'), made = { title: 'How to answer', about: 'A', loaded: true, intro: 'Say your steps.', steps: [{ t: 'Scope it', d: 'Who has it?' }, { t: 'Prove it', d: 'Name the test.' }], phrases: ['"First I would check X."'], tip: 'Then stop.', table: { title: 'A good update', head: ['Part', 'Example'], rows: [['What you see', 'A 504']], note: '' }, sources: '<ol><li>S</li></ol>' }, way = t.w.Ask.how;
  t.w.Ask.how = () => made; t.go(0);
  same('the first screen has a plain link to it, and still one large button', [t.at('.howto a'), primary(t.box)], ['How to answer questions like these', ['Start']]);
  t.click('.howto a');
  same('it has the steps, sentences to say and a tip, and then the table and the sources', [t.at('h1'), t.box.querySelectorAll('.method ol li').map(text).slice(0, 2), t.at('.method ul'), t.at('.method .tip p'), t.box.querySelectorAll('.method h2').map(text).slice(-2)], ['How to answer', ['Scope it Who has it?', 'Prove it Name the test.'], '"First I would check X."', 'Then stop.', ['A good update', 'Sources']]);
  same('its one large button starts the questions, and the way back is the topic', [primary(t.box), t.at('.stepline .back'), /more=how/.test(t.address)], [['Start the questions'], F.name, true]);
  t.click('.dock .primary');
  same('it opens the first question', [t.q, t.has('.answer')], [F.core[0], false]);
  t.rate('got'); t.go(-2);
  same('when some are answered it goes on with the next one', primary(t.box), ['Continue with question 2']);
  t.click('.stepline .back');
  same('the way back leads to the first screen', [t.at('h1'), primary(t.box)], [F.name, ['Continue with question 2']]);
  t.w.Ask.how = () => null; t.go(-1);
  same('without a text its address opens the first screen of the topic, and no link to it', [t.at('h1'), /more=/.test(t.address), t.has('[data-go="how"]')], [F.name, false, false]);
  t.w.Ask.how = way;
}

console.log('\n' + pass + ' passed' + (fail ? ', ' + fail + ' FAILED' : ''));
process.exit(fail ? 1 : 0);
