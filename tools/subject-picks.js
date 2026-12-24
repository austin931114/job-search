// Works out what belongs to each subject of site/data/subjects.js, and writes it to site/data/picks.js:
// the quiz questions, exercises and terms (by id), how long the reading takes, and which data files hold all of it.
// A subject page then loads only those files, and a study sheet needs no other data at all. The same file holds the title
// of every topic, pattern, case and section with the subject it belongs to, so that links and the search know where to go.
//
//   node tools/subject-picks.js          writes site/data/picks.js
//   node tools/subject-picks.js --check  only says if the file is out of date
//   node tools/subject-picks.js dns tls  prints what these subjects get
//
// Run it after a change to the questions, exercises, terms, guides or subjects. check-data.js says so when it is due.
//
// How an item finds its subject (fields of data/subjects.js):
//   q, ex, term        ids written there by hand
//   topics + find      items of these quiz topics whose text matches the pattern
//   all                every item of these quiz topics
//   rest               items of these quiz topics that no other subject took
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site'), OUT = path.join(SITE, 'data', 'picks.js');
const WORDS_A_MINUTE = 180; // technical text, read with care
const words = (s) => (typeof s === 'string' ? s.replace(/\[\[[^\]]*\]\]/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length : 0);
const split = (s) => (s || '').split(/\s+/).filter(Boolean);
const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ');
const short = (f) => f.replace(/^data\//, '').replace(/\.js$/, '');

// Every data file, run in the order of data/files.js.
//   from   question, exercise, term or section -> the file it came from
//   parts  "network#t-dns" -> the guide files that make up this topic (a later file may add to a topic of an earlier one)
//   keys   "network rfc1035" -> the file with this source
//   base   guide -> the files that set its name, labels and other plain fields
//   needs  guide file -> the earlier files of the same guide that it can't run without
function load() {
  const ctx = vm.createContext({ window: {}, console: console }), W = ctx.window, from = new Map(), parts = {}, keys = {}, base = {}, last = {}, own = {};
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f });
  const note = (o, k, f) => { const l = o[k] = o[k] || []; if (l.indexOf(f) < 0) l.push(f); };
  run('data/files.js');
  const F = W.DATA_FILES;
  Object.keys(F).forEach((k) => F[k].forEach((f) => {
    if (f === 'data/picks.js' || !fs.existsSync(path.join(SITE, f))) return;
    run(f);
    [W.QUESTIONS, W.SCEN, W.GLOSSARY, W.GUIDE].forEach((list) => (list || []).forEach((x) => { if (!from.has(x)) from.set(x, f); }));
    if (k !== 'interview') return;
    Object.keys(W.INTERVIEW).forEach((g) => {
      const G = W.INTERVIEW[g];
      const see = (key, x, o, name) => { const now = JSON.stringify(x); if (last[key] !== now) { last[key] = now; note(o, name || key, f); note(own, g, f); } };
      (G.topics || []).forEach((t) => see(g + '#t-' + t.id, t, parts));
      (G.patterns || []).forEach((p) => see(g + '#p-' + p.id, p, parts));
      (G.scenarios || []).forEach((s) => see(g + '#' + s.id, s, parts));
      Object.keys(G.sources || {}).forEach((s) => see(g + ' ' + s, G.sources[s], keys));
      ['id', 'name', 'topic', 'labels', 'answerFirst'].forEach((x) => { if (G[x] !== undefined) see(g + ' ' + x + ' field', G[x], base, g); });
    });
  }));
  return { W, from, parts, keys, base, needs: needs(own) };
}
// Some files of a guide change what an earlier file made, such as adding a deeper level to its topics, and stop with an error when
// it's missing. For each file this finds the earlier files it can't run without: take one away at a time, and see if it still runs.
function needs(own) {
  const out = {}, code = {};
  const runs = (list) => {
    const ctx = vm.createContext({ window: {} });
    try { list.forEach((f) => (code[f] = code[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'))).runInContext(ctx)); return true; } catch (e) { return false; }
  };
  Object.keys(own).forEach((g) => own[g].forEach((f, i) => {
    let set = own[g].slice(0, 1).filter((x) => x !== f);
    if (!runs(set.concat(f))) {
      set = own[g].slice(0, i);
      set.slice(1).forEach((x) => { const less = set.filter((y) => y !== x && (out[y] || []).indexOf(x) < 0); if (less.length < set.length && runs(less.concat(f))) set = less; });
    }
    out[f] = set;
  }));
  return out;
}

// The words a reader sees in a topic, a pattern or a section. Ids, tags, source keys and links are left out.
function count(x, key) {
  if (typeof x === 'string') return ['id', 'imp', 'group', 's', 'see', 'basis', 'diagram', 'url', 'tag', 'from', 'icon'].indexOf(key) >= 0 ? 0 : words(x);
  if (Array.isArray(x)) return ['terms', 'roles', 'topics', 'from', 'sources'].indexOf(key) >= 0 ? 0 : x.reduce((a, y) => a + count(y, key), 0);
  if (x && typeof x === 'object') return Object.keys(x).reduce((a, k) => a + count(x[k], k), 0);
  return 0;
}
// The same words, split by importance. In a topic, the closed part "Go deeper" is not needed for a first reading. In a pattern,
// each question has its own tag.
function weigh(f) {
  if (f.kind === 'section') return { more: count(f.x), less: 0 };
  if (f.kind === 'pattern') {
    const some = (imp) => f.x.qs.filter((q) => (q.imp === 'more') === imp).reduce((a, q) => a + count(q), 0);
    return { more: count(Object.assign({}, f.x, { qs: [] })) + some(true), less: some(false) };
  }
  const deep = count(f.x.deep || []), rest = count(f.x) - deep;
  return f.imp === 'more' ? { more: rest, less: deep } : { more: 0, less: rest + deep };
}
// The sources that a piece of a guide names: [[key]] in its texts, and s fields.
function cited(x, key, out) {
  out = out || new Set();
  if (typeof x === 'string') { if (key === 's') split(x).forEach((k) => out.add(k)); else (x.match(/\[\[[^\]]*\]\]/g) || []).forEach((m) => split(m.slice(2, -2)).forEach((k) => out.add(k))); }
  else if (x && typeof x === 'object') Object.keys(x).forEach((k) => cited(x[k], Array.isArray(x) ? key : k, out));
  return out;
}
// The words of the chains of a drill section that carry one tag: each chain is an element with data-imp="more", "less" or "skip".
function chainWords(html, imp) {
  let n = 0, m;
  const open = new RegExp('<div[^>]*data-imp="' + imp + '"[^>]*>', 'g');
  while ((m = open.exec(html))) {
    const tag = /<div\b|<\/div>/g; let depth = 1, t;
    tag.lastIndex = open.lastIndex;
    while (depth && (t = tag.exec(html))) depth += t[0] === '</div>' ? -1 : 1;
    n += words(html.slice(open.lastIndex, t ? t.index : html.length));
  }
  return n;
}
// The tag of a whole study guide section, by the page's own rule (impOf in site/sections.js): less or skip when none of its parts
// is more than that, else none. "Only More important" hides such a section, so a plan doesn't teach it either.
const sectionTag = (() => {
  const ctx = vm.createContext({ window: { Prep: {} } });
  vm.runInContext(fs.readFileSync(path.join(SITE, 'sections.js'), 'utf8'), ctx, { filename: 'sections.js' });
  return ctx.window.Sections.impOf;
})();
// What a plan teaches of a subject: its More important topics, its question patterns, and its sections without such a tag.
const taught = (f) => f.kind === 'pattern' || f.imp === 'more' || (f.kind === 'section' && !f.imp);
// One thing to read by its address in subjects.js: "guide#topic", "guide#p-pattern" or a study guide section.
// at is its place on a page: "guide#t-topic", "guide#p-pattern" or the section's id.
function find(W, ref) {
  const i = ref.indexOf('#');
  if (i < 0) { const s = W.GUIDE.filter((g) => g.id === ref)[0]; return s ? { kind: 'section', x: s, imp: sectionTag(s), at: ref } : null; }
  const g = ref.slice(0, i), G = W.INTERVIEW[g], id = ref.slice(i + 1);
  if (!G) return null;
  if (id.indexOf('p-') === 0) { const p = (G.patterns || []).filter((y) => y.id === id.slice(2))[0]; return p ? { kind: 'pattern', x: p, imp: 'more', g, at: ref } : null; }
  const t = G.topics.filter((y) => y.id === id)[0];
  return t ? { kind: 'topic', x: t, imp: t.imp, g, at: g + '#t-' + id } : null;
}
function findCase(W, ref) {
  const i = ref.indexOf('#'), g = ref.slice(0, i), s = ((W.INTERVIEW[g] || {}).scenarios || []).filter((y) => y.id === ref.slice(i + 1))[0];
  return s ? { kind: 'case', x: s, imp: s.imp, g, at: ref } : null;
}

// A subject with `all` takes every item of a quiz topic. These questions were written for a subject of their own, so the
// larger subject leaves them out, and nobody meets the same question twice in one plan.
const LEAVE_OUT = { 'rounds-solutions': /^talk-/, onboarding: /^talk-/, pipes: /^tool-/, warehouse: /^tool-/ };

function compute(data) {
  const { W, from, parts, keys, base, needs } = data, list = [].concat(...W.SUBJECTS.map((g) => g.list)), out = {};
  // The order of data/files.js: the first file of a guide creates it, so it has to run before the others.
  const place = {}; [].concat(...Object.keys(W.DATA_FILES).map((k) => W.DATA_FILES[k])).forEach((f, i) => { place[f] = i; });
  const text = {
    q: (q) => q.q + ' ' + q.a.map((i) => q.o[i]).join(' '),
    ex: (s) => s.title + ' ' + plain(s.scenario).slice(0, 500),
    term: (t) => [t.term].concat(t.match || []).join(' | ')
  };
  const topics = (x) => (x.topics && x.topics.length ? x.topics : [x.topic || x.t]).filter(Boolean), first = (x) => x.t || x.topic || topics(x)[0];
  const S = list.map((s) => {
    out[s.id] = { q: [], ex: [], term: [] };
    const o = { id: s.id, re: s.find ? new RegExp(s.find, 'i') : null };
    ['topics', 'all', 'rest', 'q', 'ex', 'term'].forEach((k) => { o[k] = split(s[k]); });
    return o;
  });
  [['q', W.QUESTIONS], ['ex', W.SCEN], ['term', W.GLOSSARY]].forEach(([kind, items]) => items.forEach((x) => {
    const ts = topics(x), tx = text[kind](x), got = new Set();
    S.forEach((s) => { if (s[kind].indexOf(x.id) >= 0 || (s.re && s.topics.some((t) => ts.indexOf(t) >= 0) && s.re.test(tx)) || s.all.indexOf(first(x)) >= 0) got.add(s.id); });
    if (!got.size) { const r = S.filter((s) => s.rest.indexOf(first(x)) >= 0)[0]; if (r) got.add(r.id); }
    S.forEach((s) => { if (s.all.some((t) => ts.indexOf(t) >= 0)) got.add(s.id); });
    S.forEach((s) => { if (got.size > 1 && LEAVE_OUT[s.id] && LEAVE_OUT[s.id].test(x.id)) got.delete(s.id); });
    got.forEach((id) => { out[id][kind].push(x.id); });
  }));
  list.forEach((s) => {
    // Reading time: the parts tagged More important, and the rest. Longer texts (deeper) count as the rest.
    // A follow-up chain drill (a section with drill: true) that has More important chains is required practice on the subject
    // pages of its own roles. drill: { role: [minutes of its More important chains, minutes of the whole sections] }.
    let more = 0, less = 0;
    const need = new Set(), guides = new Set(), drill = {};
    const use = (f) => {
      if (!f) return;
      if (f.kind === 'section') { need.add(from.get(f.x)); return; }
      guides.add(f.g); (parts[f.at] || []).forEach((p) => need.add(p));
      cited(f.x).forEach((k) => (keys[f.g + ' ' + k] || []).forEach((p) => need.add(p)));
    };
    split(s.read).forEach((r) => { const f = find(W, r); if (!f) return; const n = weigh(f); more += n.more; less += n.less; use(f); });
    split(s.deeper).forEach((r) => {
      const f = find(W, r); if (f) less += count(f.x); use(f);
      const must = f && f.kind === 'section' && f.x.drill ? chainWords(f.x.html || '', 'more') : 0;
      if (must) (f.x.roles || []).forEach((role) => { const d = drill[role] || (drill[role] = [0, 0]); d[0] += must; d[1] += count(f.x); });
    });
    split(s.cases).forEach((r) => use(findCase(W, r)));
    guides.forEach((g) => (base[g] || []).forEach((p) => need.add(p)));
    need.forEach((f) => (needs[f] || []).forEach((p) => need.add(p)));
    const o = out[s.id];
    out[s.id] = { more: Math.ceil(more / WORDS_A_MINUTE), less: Math.ceil(less / WORDS_A_MINUTE), cases: split(s.cases).length, q: o.q.join(' '), ex: o.ex.join(' '), term: o.term.join(' '), files: Array.from(need).filter(Boolean).sort((a, b) => place[a] - place[b]).map(short).join(' ') };
    // What a short plan (plan.js) teaches of the subject: its More important read items in order, as t (a topic) with the number
    // of its follow-up questions, p (a question pattern) with the number of its More important questions, or s (a section).
    // A subject with only Less important parts gets into a plan when an employer's card names it. The page then shows them all, so
    // each counts as a topic, without follow-ups (t0).
    const items = split(s.read).map((r) => find(W, r)).filter(Boolean), most = items.filter(taught);
    const plan = most.length ? most.map((f) => f.kind === 'section' ? 's' : f.kind === 'pattern' ? 'p' + f.x.qs.filter((q) => q.imp === 'more').length : 't' + (f.x.next || []).length) : items.map(() => 't0');
    if (plan.length) out[s.id].plan = plan.join(' ');
    Object.keys(drill).forEach((role) => { (out[s.id].drill = out[s.id].drill || {})[role] = drill[role].map((w) => Math.ceil(w / WORDS_A_MINUTE)); });
  });
  // Where every part of the guides is: its title, the subject that shows it, and its tag.
  const places = {}, put = (f, id) => { if (f && !places[f.at]) places[f.at] = [f.kind === 'pattern' ? f.x.name.replace(/^\d+\. /, '') : f.x.title, id, f.imp || '']; };
  list.forEach((s) => { split(s.read).forEach((r) => put(find(W, r), s.id)); split(s.cases).forEach((r) => put(findCase(W, r), s.id)); });
  list.forEach((s) => split(s.deeper).forEach((r) => put(find(W, r), s.id)));
  // Told better in another guide: no subject page shows it, so it opens in its own guide.
  Object.keys(W.INTERVIEW).forEach((g) => { const G = W.INTERVIEW[g]; (G.topics || []).forEach((t) => put(find(W, g + '#' + t.id), '')); (G.patterns || []).forEach((p) => put(find(W, g + '#p-' + p.id), '')); (G.scenarios || []).forEach((c) => put(findCase(W, g + '#' + c.id), '')); });
  const names = {}; Object.keys(W.INTERVIEW).forEach((g) => { names[g] = W.INTERVIEW[g].name; });
  return { picks: out, places, names };
}

function draw(res) {
  const lines = (o) => Object.keys(o).map((k) => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(o[k])).join(',\n');
  return '// Written by tools/subject-picks.js. Do not edit by hand: change data/subjects.js, then run node tools/subject-picks.js.\n' +
    '// PICKS, for each subject: minutes to read (more: the parts tagged More important, less: the rest), how many cases, the ids of\n' +
    '// its questions (q), exercises (ex) and terms (term), and the data files that its page loads. drill, for a role whose follow-up\n' +
    '// chains the page shows as required practice: [minutes of the More important chains, minutes of those sections in all].\n' +
    '// plan, for the short plans: the More important read items in order, t3 a topic with 3 follow-ups, p2 a question pattern with\n' +
    '// 2 More important questions, s a study guide section that is not all Less important.\n' +
    '// PLACES, for each topic, pattern, case and section: its title, the subject that shows it (empty: only its own guide), and its tag.\n' +
    '// GUIDE_NAMES: the short name of each interview guide.\n' +
    'window.PICKS = {\n' + lines(res.picks) + '\n};\nwindow.PLACES = {\n' + lines(res.places) + '\n};\nwindow.GUIDE_NAMES = ' + JSON.stringify(res.names) + ';\n';
}

module.exports = { load, compute, draw, find, findCase, cited, split, taught, OUT, SITE };

if (require.main === module) {
  const data = load(), W = data.W, res = compute(data), text = draw(res), args = process.argv.slice(2);
  if (args[0] === '--check') {
    const same = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === text;
    console.log(same ? 'site/data/picks.js is up to date.' : 'site/data/picks.js is out of date. Run: node tools/subject-picks.js');
    process.exit(same ? 0 : 1);
  } else if (args.length) {
    const by = (list) => list.reduce((a, x) => { a[x.id] = x; return a; }, {}), Q = by(W.QUESTIONS), S = by(W.SCEN), T = by(W.GLOSSARY);
    args.forEach((id) => {
      const p = res.picks[id];
      if (!p) { console.log('No subject ' + id); return; }
      console.log('\n' + id + ': ' + p.more + ' + ' + p.less + ' minutes, ' + p.cases + ' cases, files ' + p.files);
      split(p.q).forEach((x) => console.log('  question ' + x + '  ' + Q[x].q.replace(/\s+/g, ' ').slice(0, 110)));
      split(p.ex).forEach((x) => console.log('  exercise ' + x + '  ' + S[x].title));
      console.log('  terms: ' + split(p.term).map((x) => T[x].term).join(', '));
    });
  } else {
    fs.writeFileSync(OUT, text);
    console.log('Wrote site/data/picks.js: ' + Object.keys(res.picks).length + ' subjects, ' + Object.keys(res.places).length + ' places, ' + Math.round(text.length / 1024) + ' KB.');
  }
}
