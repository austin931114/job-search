// Tests listen mode (site/listen.html, site/listen.js). The page runs with the site's own data in a small stand-in for a browser tab
// (the one of tests/practice-test.js; jsdom is not installed here), with a made-up speechSynthesis and made-up clocks.
// Run from the repository root: node tests/listen-test.js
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
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 6).join('; '));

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
  insertAdjacentHTML(at, h) { parse(h).kids.forEach((k) => (at === 'afterbegin' ? this.insertBefore(k, this.kids[0]) : this.appendChild(k))); }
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
  focus() { El.active = this; } select() {} scrollIntoView() {}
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
  for (let x = target; x; x = x.parentNode) { if (x['on' + type]) x['on' + type](e); (x.on[type] || []).slice().forEach((fn) => fn.call(x, e)); }
  return e;
}
// What a reader sees: nothing that is hidden, and of a closed <details> only its summary.
const shut = (e) => e.hidden || e.classList.contains('hidden') || /^(script|style)$/.test(e.tag);
const seen = (e) => (!(e instanceof El) ? e : shut(e) ? '' : (e.tag === 'details' && !e.open ? e.kids.filter((k) => k.tag === 'summary') : e.kids).map(seen).join(e.tag === 'code' || e.tag === 'pre' ? '' : ' '));
const text = (e) => (e ? seen(e).replace(/\s+/g, ' ').trim() : '');
const visible = (e) => { for (let x = e, from = null; x; from = x, x = x.parentNode) if (shut(x) || (x.tag === 'details' && !x.open && from && from.tag !== 'summary')) return false; return true; };

// ---------------------------------------------------------------- a page in a tab
// ---------------------------------------------------------------- the page in a tab, with a voice and clocks by hand
const CODE = {}, script = (f) => (CODE[f] = CODE[f] || new vm.Script(read(f), { filename: f }));
const HTML = read('listen.html'), TAGS = (HTML.match(/<script src="[^"]+"/g) || []).map((x) => x.slice(13, -1));
const VOICES = [{ name: 'Google US English', lang: 'en-US', localService: false }, { name: 'Zarvox', lang: 'en-US', localService: true },
  { name: 'Daniel', lang: 'en-GB', localService: true }, { name: 'Samantha', lang: 'en-US', localService: true }, { name: 'Amelie', lang: 'fr-CA', localService: true }];
// how: { voice: false } for a browser that cannot speak.
function open(address, box, how) {
  how = how || {}; box = box || {}; box.local = box.local || {}; box.session = box.session || {};
  const u = new URL('file:///site/' + address), store = (b) => ({ getItem: (k) => (k in b ? b[k] : null), setItem: (k, v) => { b[k] = String(v); }, removeItem: (k) => { delete b[k]; } });
  const body = new El('body'), onDocument = {}, t = { box, went: null, spoken: [], now: null, cancels: 0 }, clocks = new Map();
  let ids = 0;
  body.innerHTML = /<body>([\s\S]*?)<script/.exec(HTML)[1];
  El.active = body;
  const location = { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, origin: 'null', replace: (to) => { t.went = to; }, assign: (to) => { t.went = to; } };
  Object.defineProperty(location, 'href', { get: () => u.href, set: (to) => { t.went = to; } });
  const add = (fn, ms, every) => { clocks.set(++ids, { fn, ms, every, left: ms }); return ids; };
  const w = t.w = { console, URLSearchParams, setTimeout: (fn, ms) => add(fn, ms, false), clearTimeout: (i) => { clocks.delete(i); }, setInterval: (fn, ms) => add(fn, ms, true), clearInterval: (i) => { clocks.delete(i); },
    navigator: {}, scrollTo() {}, addEventListener() {}, confirm: () => true, alert() {}, performance: { getEntriesByType: () => [{ type: 'navigate' }] },
    Event: function (type, o) { Object.assign(this, { type }, o); }, localStorage: store(box.local), sessionStorage: store(box.session), history: { replaceState() {}, pushState() {} }, location,
    document: { title: '', readyState: 'complete', hidden: false, body, documentElement: new El('html'), createElement: (x) => new El(x), createDocumentFragment: () => new El('#all'), createTextNode: (x) => x, addEventListener: (k, fn) => { (onDocument[k] = onDocument[k] || []).push(fn); },
      head: { appendChild: (s) => { if (s.tag !== 'script') return; if (s.src === 'gloss.js' || s.src === 'search.js') { s.onload && s.onload(); return; } if (fs.existsSync(path.join(SITE, s.src))) { w.run(s.src); s.onload(); } else s.onerror(); } },
      getElementById: (id) => body.querySelector('#' + id), querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s), get activeElement() { return El.active; } } };
  if (how.voice !== false) {
    w.SpeechSynthesisUtterance = function (text) { this.text = text; };
    w.speechSynthesis = { getVoices: () => VOICES, addEventListener() {}, speak: (x) => { t.now = x; t.spoken.push(x); }, cancel: () => { t.cancels++; t.now = null; } };
  }
  w.window = w;
  vm.createContext(w);
  w.run = (f) => script(f).runInContext(w);
  TAGS.filter((f) => f !== 'search.js' && f !== 'listen.js').forEach(w.run);
  w.Prep.nav = () => {};
  w.run('listen.js');
  t.main = body.querySelector('main');
  t.click = (sel) => { const e = body.querySelectorAll(sel).filter(visible)[0]; if (!e) throw new Error('no ' + sel + ': ' + text(t.main).slice(0, 160)); fire('click', e); return t; };
  t.at = (sel) => { const e = body.querySelector(sel); return e && visible(e) ? text(e) : ''; };
  t.all = (sel) => body.querySelectorAll(sel).filter(visible);
  // The voice finishes the sentence that it is saying.
  t.said = () => { const x = t.now; if (!x) throw new Error('nothing is being said'); t.now = null; x.onend(); return t; };
  // Let it say everything up to the next pause.
  t.talk = () => { for (let i = 0; t.now && i < 200; i++) t.said(); return t; };
  // Seconds go by: the clocks that repeat tick once a second.
  t.wait = (s) => { for (let i = 0; i < s; i++) [...clocks].forEach(([id, c]) => { if (!clocks.has(id)) return; if (c.every) c.fn(); else if ((c.left -= 1000) <= 0) { clocks.delete(id); c.fn(); } }); return t; };
  t.hide = () => { w.document.hidden = true; (onDocument.visibilitychange || []).forEach((fn) => fn()); return t; };
  t.texts = () => t.spoken.map((x) => x.text);
  Object.defineProperty(t, 'state', { get: () => JSON.parse(box.local['prepSite.v1'] || '{}') });
  return t;
}
const where = (t) => t.at('.where');
const log = (t) => (t.state.log || []).map((e) => [e.kind, e.id, e.rate]);

// ---------------------------------------------------------------- one topic, from the first tap to the end
{
  const t = open('listen.html?topic=dns,tls&role=support'), A = t.w.Ask;
  same('nothing is said before a tap', t.texts().length, 0);
  check('the first screen has one primary button and says to keep the screen on', t.all('.primary').length === 1 && /Keep the screen on/.test(text(t.main)), text(t.main));
  same('the usual choices are 20 seconds and normal speed', t.all('[aria-pressed="true"]').map(text).slice(-2), ['20 seconds', 'Normal']);
  t.click('#start');
  same('the tap itself starts the speech', t.texts(), ['Question 1 of 5.']);
  same('an English (United States) voice of the device', [t.now.voice.name, t.now.lang, t.now.rate], ['Samantha', 'en-US', 1]);
  t.talk();
  const asked = t.texts().slice(1).join(' ');
  check('then the question, sentence by sentence', asked.length > 10 && !/good answer/.test(asked), asked);
  same('then it waits, with a countdown', [t.at('#phase'), t.at('#count')], ['Your turn. Answer out loud.', '20']);
  t.wait(5);
  same('the countdown goes down', t.at('#count'), '15');
  t.click('#pause');
  t.wait(30);
  same('paused: the clock stands and nothing is said', [t.at('#pause'), t.at('#count'), t.now], ['Continue', '', null]);
  t.click('#pause');
  same('go on: the same seconds are left', [t.at('#pause'), t.at('#count')], ['Pause', '15']);
  t.wait(15);
  same('after the wait comes the answer', t.now.text, 'Here is a good answer.');
  t.said(); const first = t.now.text;
  t.click('#pause'); t.click('#pause');
  same('paused in the middle of a sentence: that sentence is said again', t.now.text, first);
  t.click('[data-r="got"]');
  same('Got it is saved as a spoken answer, as on the other pages', log(t), [['say', A.keyOf(A.topic('dns').core[0]), 'got']]);
  t.click('[data-r="got"]');
  same('a second tap on the same one saves nothing', log(t).length, 1);
  t.talk();
  check('the key points follow the 30-second answer', t.texts().indexOf('Key points.') > t.texts().indexOf('Here is a good answer.'));
  same('a short pause to rate, then the next question by itself', [t.at('#phase'), t.at('#count')], ['Got it, or not yet?', '4']);
  t.wait(4);
  same('question 2 starts', [where(t), t.now.text], ['Question 2 of 5', 'Question 2 of 5.']);
  t.talk(); t.wait(3); t.click('#again');
  same('Again: the same question from its start', [where(t), t.now.text], ['Question 2 of 5', 'Question 2 of 5.']);
  t.click('[data-r="again"]');
  t.click('#next');
  same('Next: the next question', [where(t), t.now.text], ['Question 3 of 5', 'Question 3 of 5.']);
  t.click('#pause'); t.click('#next');
  same('Next while paused goes on by itself', [where(t), t.at('#pause')], ['Question 4 of 5', 'Pause']);
  t.click('[data-wait="40"]'); t.click('[data-speed="1.2"]');
  t.click('#next'); t.talk();
  same('40 seconds and fast speed', [t.at('#count'), t.spoken[t.spoken.length - 1].rate, JSON.parse(t.box.local['listen.v1'])], ['40', 1.2, { wait: 40, speed: 1.2 }]);
  t.wait(40); t.talk();
  same('the last one ends by saying so, and waits to be rated', [t.texts().slice(-1)[0], t.at('#phase'), where(t)], ['That was the last question.', 'That was the last question', 'Question 5 of 5']);
  t.click('[data-r="got"]'); t.click('#next');
  check('Finish: the last screen counts the ratings', /You heard 5 questions\. Got it: 2\. Not yet: 1\./.test(text(t.main)), text(t.main));
  check('with one primary button', t.all('.primary').length === 1, t.all('.primary').map(text).join(' | '));
}
{
  const t = open('listen.html?topic=dns&role=support').click('#start');
  t.hide();
  same('the screen locks: it pauses, so no question is lost', [t.at('#pause'), t.now], ['Continue', null]);
  t.wait(60);
  same('and stays paused', where(t), 'Question 1 of 3');
  const u = open('listen.html?topic=dns&role=support').click('#start');
  u.wait(20);
  check('a browser that never tells the end of a sentence still goes on', u.spoken.length > 1, u.texts().join(' | '));
  const v = open('listen.html?topic=dns&role=support').click('#start');
  v.now.onerror({ error: 'synthesis-failed' });
  check('a voice that fails: one sentence and the mock interview', /cannot read aloud/.test(text(v.main)) && v.all('a.primary')[0].href === 'mock.html?topic=dns&role=support', text(v.main));
}
{
  const t = open('listen.html?topic=dns&role=support', {}, { voice: false });
  check('no voice in the browser: one plain sentence', /This browser cannot read aloud\./.test(text(t.main)) && !t.all('#start').length, text(t.main));
  same('and a link to the mock interview', t.all('a.primary').map((a) => a.href), ['mock.html?topic=dns&role=support']);
}

{
  // Listen is a practice of its own: closed after two questions, it goes on with the third one, and what was rated stays.
  const box = {}, w = open('listen.html?topic=dns,tls&role=support', box).w, href = w.Practice.startFlow([{ name: 'Listen', line: '5 questions.', label: 'Start', href: 'listen.html?topic=dns,tls&role=support' }], null, 'DNS and TLS');
  const t = open(href, box).click('#start'); t.talk(); t.click('[data-r="got"]'); t.click('#next'); t.click('[data-r="again"]'); t.click('#next');
  const asked = t.at('h1'), u = open(href, box), row = w.Practice.progress(u.state.flows[/flow=(\w+)/.exec(href)[1]]);
  same('closed and opened again: it goes on at the same question', [u.at('#start'), u.click('#start').at('h1'), where(u)], ['Go on with question 3', asked, 'Question 3 of 5']);
  check('... and the list of open practices says how far it is', /^2 of 5 answered/.test(row.line) && u.state.flows[/flow=(\w+)/.exec(href)[1]].steps[0].href.startsWith('listen.html'), row.line);
}

// ---------------------------------------------------------------- addresses
{
  const PLAN = 'job=aws-support&kind=tech&time=1d', o = { job: 'aws-support', kind: 'tech', time: '1d', role: 'support' };
  const count = (t) => Number((/(\d+) questions?\./.exec(text(t.main)) || [])[1] || 0);
  const t = open('listen.html?set=3&' + PLAN + '&role=support'), A = t.w.Ask, set3 = A.plan(o).sets[2].refs;
  same('a set of a plan', count(t), set3.length);
  t.click('#start').said(); 
  check('its first question first', t.now.text.length > 0 && A.q(set3[0]).ask.length > 0);
  set3.forEach((r, i) => { t.click('[data-r="got"]'); t.click('#next'); });
  check('all of a set heard and rated: its mock interview is done', t.w.Ask.plan(o).sets[2].mocked === true);
  const n = open('listen.html?' + PLAN + '&role=support');
  same('no set in the address: the next set of the open plan', count(n), A.plan(o).sets[A.plan(o).next.set - 1].refs.length);
  same('two named questions', count(open('listen.html?refs=network%23dns,network%23tls&role=support')), 2);
  same('two topics: five questions, or all of them with n=10', [count(open('listen.html?topic=dns,lb&role=support')), count(open('listen.html?topic=dns,lb&n=10&role=support'))], [5, 6]);
  const again = open('listen.html?again=1&role=support', { local: { 'prepSite.v1': JSON.stringify({ log: [{ v: 1, uid: 'a', at: new Date(Date.now() - 3600000).toISOString(), kind: 'say', id: A.keyOf('network#dns'), rate: 'missed', role: 'support' }] }) }, session: {} });
  same('the ones rated Not yet', count(again), 1);
  check('nothing rated Not yet', /Nothing to repeat/.test(text(open('listen.html?again=1&role=support').main)));
  check('a topic that does not exist', /No questions here/.test(text(open('listen.html?topic=nothing&role=support').main)));
}

// ---------------------------------------------------------------- the text for the ear
{
  const t = open('listen.html?topic=dns&role=support'), { clean, sentences, voice } = t.w.Listen;
  const reads = [
    ['SQL and DNS', 'sequel and D N S'], ['MySQL, PostgreSQL and NoSQL', 'My sequel, Postgres sequel and No sequel'], ['S3 and EC2 with IAM', 'S 3 and E C 2 with I A M'],
    ['two APIs', "two A P I's"], ['k8s and a regex', 'kubernetes and a reg ex'], ['a /24 on port 443', 'a slash 24 on port 443'],
    ['TCP/IP and CI/CD', 'TCP IP and CI CD'], ['read/write and/or delete', 'read or write and or delete'], ['look in /var/log', 'look in slash var slash log'],
    ['DNS -> IP', 'D N S to IP'], ['1–3 minutes', '1 to 3 minutes'], ['client — server', 'client, server'],
    ['Run `ls -la`.<sup class="cite">[1]</sup> [[S3]]', 'Run ls dash la.'], ['See https://example.com/a?b=1. Then stop.', 'See a web address. Then stop.'],
    ['<p>One</p><table><tr><td>no</td></tr></table><p>Two, e.g. this &amp; that</p>', 'One. Two, for example, this and that.'], ['TTL < 60 and load >= 5', 'TTL under 60 and load at least 5']
  ];
  reads.forEach(([from, to]) => same('for the ear: ' + from.slice(0, 40), clean(from), to));
  same('one sentence at a time', sentences('One. Two? Version 1.2 is out. "Yes."'), ['One.', 'Two?', 'Version 1.2 is out.', '"Yes."']);
  check('a long sentence is cut', sentences('word, '.repeat(90)).every((s) => s.length <= 181));
  same('the device voice of the United States', voice(VOICES).name, 'Samantha');
  same('no voice of the device in English: the browser chooses', voice([{ name: 'X', lang: 'fr-FR', localService: true }]), null);
}
// The 100 most asked questions, as they are said.
{
  const t = open('listen.html?topic=dns'), A = t.w.Ask, L = t.w.Listen, all = {};
  Object.keys(t.w.ASKED.jobs).forEach((f) => Object.keys(t.w.ASKED.jobs[f]).forEach((k) => t.w.ASKED.jobs[f][k].forEach((x) => { all[A.moved(x[0])] = (all[A.moved(x[0])] || 0) + x[1]; })));
  const top = Object.keys(all).filter((r) => A.topicOf(r)).sort((a, b) => all[b] - all[a]).slice(0, 100);
  A.load(top, () => {});
  const bad = [], empty = [], long = [];
  top.forEach((ref) => {
    const q = A.q(ref), parts = [q.ask, q.short].concat(q.points);
    if (!q.loaded || !L.clean(q.short)) empty.push(ref);
    parts.forEach((p) => L.sentences(L.clean(p)).forEach((s) => {
      const m = /<\/?[a-z]|&[#\w]+;|\[|\]|\*\*|`|https?:|www\.|[=|_{}<>→^\\~#*]|undefined|\bNaN\b|[–—]/i.exec(s);
      if (m) bad.push(ref + ' "' + s.slice(Math.max(0, m.index - 30), m.index + 30) + '"');
      if (s.length > 181) long.push(ref);
    }));
  });
  same('100 questions looked at', top.length, 100);
  none('each has an answer to read', empty);
  none('no marks, no HTML, no address, no symbols', bad);
  none('no sentence is too long', long);
  if (process.argv.includes('--print')) top.slice(0, 12).forEach((r) => { const q = A.q(r); console.log('\n' + r + ': ' + L.clean(q.ask) + '\n  ' + L.clean(q.short) + '\n  ' + q.points.map(L.clean).join(' / ')); });
}
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
