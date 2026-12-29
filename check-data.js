// Checks the shared practice data in site/. Run from the repository root: node check-data.js
// It loads every file listed in site/data/files.js the way a page does, then checks:
// duplicate ids, missing fields, answer keys, a reason for every wrong option, a source on every item
// (or basis 'original' on a scenario written without one), links between items (term see lists, guide links,
// diagrams, media), role tags that point to no profile, importance tags (imp), topics that do not exist, the
// interview guides (tags, sources, answer length, table width, how many items), the subject map and the study sheets
// (every item has a subject, picks.js is up to date, a subject page gets every file it needs), the plan rules and the employer
// cards behind them, data files on disk that no list names, and the writing rules (no em dash, no en dash, no emoji) in every
// site file. Exits 1 on any problem. Notes at the end name what is worth a look but breaks nothing, such as questions whose right
// option stands out by its length. The tests in tests/ check what the pages make of the data.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = __dirname, SITE = path.join(ROOT, 'site');
const problems = [], notes = [];
const bad = (where, msg) => problems.push(where + ': ' + msg);
const isStr = (s) => typeof s === 'string' && s.trim().length > 0;
const isUrl = (s) => typeof s === 'string' && /^https:\/\/\S+$/.test(s);

// ---------------------------------------------------------------- load
const ctx = { window: {}, console: console };
vm.createContext(ctx);
function run(rel) {
  const p = path.join(SITE, rel);
  // A page works without the charts, and data/charts/index.js names the other files of that folder.
  if (!fs.existsSync(p)) return /^data\/charts\//.test(rel) ? undefined : bad(rel, 'listed in data/files.js but missing');
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p }); } catch (e) { bad(rel, 'does not run: ' + e.message); }
}
run('data/files.js');
const F = ctx.window.DATA_FILES || {};
const listed = new Set(['data/files.js']);
Object.keys(F).forEach((k) => (F[k] || []).forEach((f) => { listed.add(f); run(f); }));
function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)])); }
// The text of each employer card (data/card/<id>.js) is not listed: a plan page loads the one it needs, by the card's id in
// data/cards.js. The part on plans below checks those files.
['data', 'roles'].forEach((d) => walk(path.join(SITE, d)).filter((f) => f.endsWith('.js')).forEach((f) => {
  const rel = path.relative(SITE, f).split(path.sep).join('/');
  if (!listed.has(rel) && !/^data\/(card|charts)\/[^/]+\.js$/.test(rel)) bad(rel, 'not listed in data/files.js, so no page loads it');
}));
const W = ctx.window;
const Q = W.QUESTIONS || [], S = W.SCEN || [], G = W.GLOSSARY || [], GD = W.GUIDE || [], ROLES = W.ROLES || [];
const MEDIA = W.MEDIA || {}, DIAG = (W.DIAGRAMS && W.DIAGRAMS.list) || {}, TOPICS = W.TOPIC_LIST || [];
const B = W.BEHAVIORAL || {};
const roleIds = new Set(ROLES.map((r) => r.id)), topicIds = new Set(TOPICS.map((t) => t.id));
const qIds = new Set(Q.map((q) => q.id)), gIds = new Set(G.map((g) => g.id)), gdIds = new Set(GD.map((g) => g.id)), sIds = new Set(S.map((s) => s.id));

const SUBJECTS = [].concat(...(W.SUBJECTS || []).map((g) => g.list)), subjectIds = new Set(SUBJECTS.map((s) => s.id));
const PAGES = new Set(fs.readdirSync(SITE).filter((f) => f.endsWith('.html')));
function uniqueIds(list, kind) {
  const seen = {};
  list.forEach((x, i) => { const id = x && x.id; if (!isStr(id)) bad(kind + ' #' + i, 'no id'); else if (seen[id]) bad(kind + ' ' + id, 'duplicate id'); else seen[id] = true; });
}
function tags(x, where) {
  if (!Array.isArray(x.roles) || !x.roles.length) bad(where, 'no roles');
  else x.roles.forEach((r) => { if (!roleIds.has(r)) bad(where, 'role ' + r + ' has no profile in site/roles'); });
  if (x.topics) x.topics.forEach((t) => { if (!topicIds.has(t)) bad(where, 'topic ' + t + ' is not in data/topics.js'); });
  // imp: how important the item is, per role, such as { support: 'more' }.
  if (x.imp != null) Object.keys(x.imp).forEach((r) => {
    if ((x.roles || []).indexOf(r) < 0) bad(where, 'imp names role ' + r + ', which is not in roles');
    if (['more', 'less', 'skip'].indexOf(x.imp[r]) < 0) bad(where, 'imp for ' + r + ' must be more, less or skip');
  });
}

// ---------------------------------------------------------------- roles and topics
uniqueIds(TOPICS, 'topic'); uniqueIds(ROLES, 'role');
ROLES.forEach((r) => {
  const w = 'role ' + r.id;
  ['name', 'short', 'title'].forEach((k) => { if (!isStr(r[k])) bad(w, 'no ' + k); });
  (r.topics || []).forEach((t) => {
    if (!topicIds.has(t.id)) bad(w, 'topic ' + t.id + ' is not in data/topics.js');
    if (['more', 'less', 'skip'].indexOf(t.tier) < 0) bad(w, 'topic ' + t.id + ' has no tier');
    if (!Q.some((q) => q.roles.indexOf(r.id) >= 0 && q.topics.indexOf(t.id) >= 0)) bad(w, 'topic ' + t.id + ' has no question for this role');
  });
  (r.related || []).forEach((t) => { if (!topicIds.has(t)) bad(w, 'related topic ' + t + ' is not in data/topics.js'); });
});

// A link between the site's own pages: the page must exist and its anchor or filter must point to something. tests/links-test.js
// follows each link to its question, also the links in the notes and those that the scripts make.
function checkLink(href, where) {
  if (!href || /^(https?:|mailto:)/.test(href)) return;
  if (href[0] === '#') return;
  const m = /^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(href.replace(/&amp;/g, '&'));
  const page = m[1], q = new URLSearchParams((m[2] || '').slice(1)), hash = (m[3] || '').slice(1);
  if (!PAGES.has(page)) return bad(where, 'link to missing page ' + href);
  if (page === 'guide.html' && hash && !gdIds.has(hash)) bad(where, 'link to missing guide section ' + href);
  if (q.get('guide') && !(W.INTERVIEW || {})[q.get('guide')]) bad(where, 'link to missing interview guide ' + href);
  if (page === 'terms.html' && hash.indexOf('g-') === 0 && !gIds.has(hash.slice(2))) bad(where, 'link to missing term ' + href);
  // On the pages with interview questions, topic= is an entry of the subject map. On the others it is a quiz topic.
  const asks = /^(learn|mock|case)\.html$/.test(page);
  ['topics', 'topic'].forEach((k) => (q.get(k) || '').split(',').filter((t) => t && t !== 'all').forEach((t) => { if (!(asks ? subjectIds : topicIds).has(t)) bad(where, 'link to missing topic ' + t); }));
  (q.get('types') || '').split(',').filter(Boolean).forEach((t) => { if (!S.some((s) => s.type === t)) bad(where, 'link to missing scenario type ' + t); });
  if (page === 'quiz.html') (q.get('ids') || '').split(',').filter(Boolean).forEach((id) => { if (!Q.some((x) => x.id === id)) bad(where, 'link to missing question ' + id); });
  if (q.get('imp') && q.get('imp') !== 'more') bad(where, 'imp in a link can only be more: ' + href);
  if (page === 'subject.html' && !subjectIds.has(q.get('id'))) bad(where, 'link to missing subject ' + href);
  (q.get('subjects') || '').split(',').filter(Boolean).forEach((s) => { if (!subjectIds.has(s)) bad(where, 'link to missing subject ' + s); });
  if (q.get('job')) {
    const j = ((W.PATHS || {}).jobs || []).filter((x) => x.id === q.get('job'))[0];
    if (!j || (q.get('round') && !j.rounds.some((x) => x.id === q.get('round')))) bad(where, 'link to missing study sheet ' + href);
  }
  if (q.get('role') && q.get('role') !== 'all' && !roleIds.has(q.get('role'))) bad(where, 'link to missing role ' + q.get('role'));
}

// ---------------------------------------------------------------- questions
uniqueIds(Q, 'question');
Q.forEach((q) => {
  const w = 'question ' + q.id;
  tags(q, w);
  if (!isStr(q.t) || !Array.isArray(q.topics) || q.topics[0] !== q.t) bad(w, 't must be the first of topics');
  if (!isStr(q.q)) bad(w, 'no question text (q)');
  if (!Array.isArray(q.o) || q.o.length < 2 || !q.o.every(isStr)) return bad(w, 'needs 2 or more options (o)');
  if (new Set(q.o).size !== q.o.length) bad(w, 'two options are the same');
  if (!Array.isArray(q.a) || !q.a.length || !q.a.every((i) => Number.isInteger(i) && i >= 0 && i < q.o.length)) return bad(w, 'bad answer indexes (a)');
  if (!isStr(q.e)) bad(w, 'no explanation (e)');
  if (!Array.isArray(q.w) || q.w.length !== q.o.length) return bad(w, 'w must have one entry per option');
  q.w.forEach((r, i) => {
    const right = q.a.indexOf(i) >= 0;
    if (right && r !== '') bad(w, 'right option ' + i + ' has a wrong-answer reason');
    if (!right && !isStr(r)) bad(w, 'wrong option ' + i + ' has no reason');
  });
  if (!isUrl(q.s)) bad(w, 'no https source (s)');
  if (q.x != null && !isStr(q.x)) bad(w, 'exhibit (x) must be text');
  if (!Array.isArray(q.from) || !q.from.length) bad(w, 'no from');
});
// Fair options (Haladyna and others 2002; research note 54, 5.3): a right option much longer than every other one gives itself
// away. A note, not a problem: a rewrite needs somebody who knows the subject. LONGER: how much longer counts.
const LONGER = 1.3, seenLen = (t) => String(t).replace(/[`*]/g, '').length;
const single = Q.filter((q) => Array.isArray(q.a) && q.a.length === 1 && Array.isArray(q.o) && q.o.every(isStr));
const cue = single.map((q) => { const r = seenLen(q.o[q.a[0]]), other = Math.max(...q.o.map((o, i) => (i === q.a[0] ? 0 : seenLen(o)))); return { id: q.id, x: r / other, by: r - other }; }).filter((c) => c.x >= LONGER);
if (cue.length) {
  const worst = cue.filter((c) => c.by >= 20).sort((a, b) => b.x - a.x).slice(0, 10);
  notes.push(cue.length + ' of ' + single.length + ' questions with one right option can be guessed by its length: it is at least ' + Math.round((LONGER - 1) * 100) + ' percent longer than every other option' +
    (worst.length ? '. The worst ' + worst.length + ': ' + worst.map((c) => c.id + ' (' + c.x.toFixed(1) + ' times)').join(', ') : ''));
}

// ---------------------------------------------------------------- scenarios
uniqueIds(S, 'scenario');
const TYPES = ['judge', 'mc', 'rank', 'write', 'sql', 'script', 'calc', 'debug', 'design', 'case'];
const opts = (o) => Array.isArray(o) && o.length >= 2 && o.every((x) => x && isStr(x.t) && isStr(x.why));
S.forEach((s) => {
  const w = 'scenario ' + s.id;
  tags(s, w);
  if (TYPES.indexOf(s.type) < 0) return bad(w, 'unknown type ' + s.type);
  if (!isStr(s.title)) bad(w, 'no title');
  if (!isStr(s.scenario)) bad(w, 'no scenario text');
  if (s.src != null ? !isUrl(s.src) : s.basis !== 'original') bad(w, 'needs an https src, or basis original when written without a source');
  if (s.type === 'judge') { if (!opts(s.options)) bad(w, 'options need t and why'); else if (!(s.best >= 0 && s.worst >= 0 && s.best < s.options.length && s.worst < s.options.length && s.best !== s.worst)) bad(w, 'bad best or worst'); }
  if (s.type === 'mc' || s.type === 'debug') { if (!opts(s.options)) bad(w, 'options need t and why'); else if (!(Number.isInteger(s.a) && s.a >= 0 && s.a < s.options.length)) bad(w, 'bad answer index (a)'); }
  if (s.type === 'rank' && !(Array.isArray(s.items) && s.items.length >= 3 && s.items.every((x) => isStr(x.t) && isStr(x.why)))) bad(w, 'needs 3 or more items with t and why');
  if (s.type === 'write') {
    if (!Array.isArray(s.checks) || !s.checks.length) bad(w, 'no checks');
    (s.checks || []).forEach((c, i) => {
      if (!c || !isStr(c.label)) return bad(w, 'check ' + i + ' has no label');
      if (c.len) return;
      try { new RegExp(c.re || c.not, 'i'); } catch (e) { bad(w, 'check ' + i + ' has a bad pattern'); }
    });
    if (!isStr(s.model)) bad(w, 'no model answer');
  }
  if (s.type === 'script') {
    if (!isStr(s.model) || !isStr(s.result)) bad(w, 'needs a model answer and what it prints (result)');
    if (!Array.isArray(s.checks) || !s.checks.length) bad(w, 'no checks');
    // The page leaves out lines that are only a comment. The model answer has to pass its own checks.
    const code = String(s.model).replace(/^[ \t]*#[^\n]*/gm, ' ');
    (s.checks || []).forEach((c, i) => {
      if (!c || !isStr(c.label)) return bad(w, 'check ' + i + ' has no label');
      const fl = c.cs ? '' : 'i';
      try { if (c.not ? new RegExp(c.not, fl).test(code) : !new RegExp(c.re, fl).test(code)) bad(w, 'the model answer fails its own check: ' + c.label); } catch (e) { bad(w, 'check ' + i + ' has a bad pattern'); }
    });
  }
  if (s.type === 'calc' && !(Array.isArray(s.parts) && s.parts.length && s.parts.every((p) => isStr(p.label) && typeof p.answer === 'number'))) bad(w, 'parts need a label and a numeric answer');
  if (s.type === 'case' && !(Array.isArray(s.steps) && s.steps.every((st) => st.a != null && isStr(st.how)))) bad(w, 'every step needs an answer and its working');
  if (s.type === 'sql' && !(isStr(s.model) && (isStr(s.result) || isStr(s.expect)))) bad(w, 'needs a model query and its result');
  if (s.type === 'design' && !(isStr(s.model) && Array.isArray(s.checks) && s.checks.length)) bad(w, 'needs a model answer and a rubric');
  if (!Array.isArray(s.from) || !s.from.length) bad(w, 'no from');
});

// ---------------------------------------------------------------- terms
uniqueIds(G, 'term');
let termNoGuide = 0;
G.forEach((g) => {
  const w = 'term ' + g.id;
  tags(g, w);
  if (!/^[a-z0-9-]+$/.test(g.id)) bad(w, 'id must use lowercase letters, digits and hyphens');
  ['term', 'topic', 'short'].forEach((k) => { if (!isStr(g[k])) bad(w, 'no ' + k); });
  if (!Array.isArray(g.match) || !g.match.every(isStr)) bad(w, 'match must be a list of text');
  // cased: true keeps the capital letter of the spellings as written (gloss.js): "Glue" does not match "glue code".
  if (g.cased != null && g.cased !== true) bad(w, 'cased must be true or left out');
  (g.see || []).forEach((r) => { if (!gIds.has(r)) bad(w, 'see links to missing term ' + r); });
  (g.also || []).forEach((a) => { if (!isStr(a.from)) bad(w, 'other wording without its source track'); });
  // Terms carry no source link of their own; their source is the guide section of their topic.
  if (!GD.some((s) => s.topics.indexOf(g.topic) >= 0)) termNoGuide++;
});
if (termNoGuide) notes.push(termNoGuide + ' terms have a topic with no guide section');
// A card that never marks its own name (gloss.js marks): right for an ordinary word such as Process or a name with a remark, such
// as Target (systemd). Worth a look when the name has two words or more, the texts use it, and no other card marks it.
{
  const { marks } = require(path.join(SITE, 'gloss.js')), texts = [];
  const read = (x) => { if (typeof x === 'string') texts.push(x); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => read(x[k])); };
  read(W.INTERVIEW); read(GD); read(Q);
  const all = texts.join('\n').toLowerCase();
  const look = G.filter((g) => isStr(g.term) && Array.isArray(g.match) && /\s/.test(g.term) && !/[()]/.test(g.term) && !marks(g, g.term) && !(g.full && marks(g, g.full)) && all.indexOf(g.term.toLowerCase()) >= 0 &&
    !G.some((h) => h !== g && Array.isArray(h.match) && marks(h, g.term)));
  if (look.length) notes.push(look.length + ' term cards never open from their own name, although the texts use it. Add the name to match, or leave it when it means something else there: ' + look.map((g) => g.id + ' (' + g.term + ')').join(', '));
}

// ---------------------------------------------------------------- guide, media, diagrams
uniqueIds(GD, 'guide section');
GD.forEach((s) => {
  const w = 'guide ' + s.id;
  tags(s, w);
  if (!isStr(s.title)) bad(w, 'no title');
  if (!isStr(s.html) && !Array.isArray(s.blocks)) bad(w, 'no html and no blocks');
  const body = (s.html || '') + JSON.stringify(s.blocks || []);
  // A section in html may have parts too, for its short answer; its html is then the rest of the answer.
  if (s.html && s.blocks) {
    if (!s.blocks.some((b) => b.part === 'short')) bad(w, 'has html and blocks, but no block with part short');
    if (s.blocks.some((b) => b.part === 'deep')) bad(w, 'has html, which is the long part of its answer, and a block with part deep as well');
  }
  (s.blocks || []).forEach((b, i) => { if (b.tier != null && ['more', 'less', 'skip'].indexOf(b.tier) < 0) bad(w, 'block ' + i + ' tier must be more, less or skip'); });
  // part: which part of the answer a block is (byPart in sections.js).
  (s.blocks || []).forEach((b, i) => { if (b.part != null && ['short', 'points', 'who', 'followups', 'trap', 'deep'].indexOf(b.part) < 0) bad(w, 'block ' + i + ' part must be short, points, who, followups, trap or deep'); });
  const parted = (s.blocks || []).filter((b) => b.part);
  if (parted.length) {
    const nShort = parted.filter((b) => b.part === 'short').length;
    if (nShort > 1) bad(w, 'more than one block with part short');
    if (!nShort) bad(w, 'blocks in parts need one block with part short');
    parted.filter((b) => b.part === 'points' || b.part === 'followups').forEach((b) => { if (!(b.ul || b.ol || []).length) bad(w, 'a block with part ' + b.part + ' needs a list (ul)'); });
    parted.filter((b) => b.part === 'followups').forEach((b) => (b.ul || b.ol || []).forEach((x) => { if (!/^\*\*.+?\*\*/.test(x)) bad(w, 'a follow-up must start with its question in bold: ' + String(x).slice(0, 50)); }));
  }
  if (s.check != null && (!Array.isArray(s.check) || !s.check.every((c) => isStr(c.q) && isStr(c.a)))) bad(w, 'check needs q and a in every row');
  (body.match(/href=\\?"([^"\\]*)/g) || []).forEach((m) => checkLink(m.replace(/^href=\\?"/, ''), w));
  (body.match(/data-diagram=\\?"([^"\\]*)/g) || []).forEach((m) => { const k = m.replace(/^data-diagram=\\?"/, ''); if (!DIAG[k]) bad(w, 'missing diagram ' + k); });
  (body.match(/data-media=\\?"([^"\\]*)/g) || []).forEach((m) => { const k = m.replace(/^data-media=\\?"/, ''); if (!MEDIA[k]) bad(w, 'missing media list ' + k); });
  const nSrc = Array.isArray(s.sources) ? s.sources.length : s.sources;
  if (!nSrc && !/href=\\?"https:/.test(body) && !MEDIA[s.id]) bad(w, 'no source link');
});
Object.keys(MEDIA).forEach((k) => {
  // A question of an interview guide may have a list too, for the videos that the quiz shows (guide#id).
  if (!gdIds.has(k) && !((W.INTERVIEW[k.split('#')[0]] || {}).topics || []).some((t) => t.id === k.split('#')[1])) bad('media ' + k, 'no guide section and no question with this id');
  (MEDIA[k].videos || []).forEach((v) => (v.qs || []).forEach((id) => { if (!qIds.has(id)) bad('media ' + k, 'video ' + v.id + ' lists missing question ' + id); }));
  (MEDIA[k].docs || []).forEach((d) => { if (!isUrl(d.url)) bad('media ' + k, 'reading without an https link'); });
});
Object.keys(DIAG).forEach((k) => (DIAG[k].qs || []).forEach((id) => { if (!qIds.has(id)) bad('diagram ' + k, 'lists missing question ' + id); }));

// ---------------------------------------------------------------- interview guides (data/interview/)
// tests/ask-test.js draws every question and task of the guides, and checks that nothing is missing in them.
// Every item has a tag, every source is an https page that the guide uses, every [[key]] names a source, a spoken
// answer takes 30 to 90 seconds (75 to 225 words; an answer marked points may be shorter), and no table has more than 4 columns.
// LEAST is the least number of items in each part. A guide may leave out the parts in OPTIONAL. A guide whose cases are
// longer than troubleshooting cases may say how many it needs in min, such as { scenarios: 12 }.
const LEAST = { ideas: 15, symptoms: 15, topics: 20, patterns: 3, scenarios: 25, practice: 40 }, OPTIONAL = ['symptoms', 'patterns', 'scenarios'];
const IV = W.INTERVIEW || {};
Object.keys(IV).forEach((k) => {
  const g = IV[k], w = 'interview ' + k, src = g.sources || {}, used = new Set();
  tags({ roles: g.roles, topics: g.topic ? [g.topic] : [] }, w);
  ['name', 'title', 'checked'].forEach((f) => { if (!isStr(g[f])) bad(w, 'no ' + f); });
  Object.keys(src).forEach((s) => { if (!src[s] || !isStr(src[s].t) || !isUrl(src[s].u)) bad(w, 'source ' + s + ' needs a title and an https link'); });
  const cite = (keys, at) => keys.split(/\s+/).filter(Boolean).forEach((s) => { used.add(s); if (!src[s]) bad(at, 'unknown source ' + s); });
  (function look(x, at, key) {
    if (typeof x === 'string') {
      if (key === 'code') return; // shown as it is, not read as markup
      if (key === 's') return cite(x, at);
      (x.match(/\[\[[^\]]*\]\]/g) || []).forEach((m) => cite(m.slice(2, -2), at));
      const plain = x.replace(/\[\[[^\]]*\]\]/g, '');
      if ((plain.match(/`/g) || []).length % 2 || (plain.replace(/`[^`]*`/g, '').match(/\*\*/g) || []).length % 2) bad(at, 'unclosed ` or **: ' + x.slice(0, 60));
    } else if (x && typeof x === 'object') {
      const here = !Array.isArray(x) && isStr(x.id) ? w + ' ' + x.id : at;
      if (Array.isArray(x.head) && (x.head.length > 4 || !(x.rows || []).every((r) => r.length === x.head.length))) bad(here, 'a table needs 4 columns or fewer, and every row the same number');
      Object.keys(x).forEach((f) => { if (f !== 'sources') look(x[f], here, f); });
    }
  })(g, w, '');
  const asked = (g.topics || []).concat((g.patterns || []).flatMap((p) => p.qs));
  const drill = (g.drill || []).flatMap((c) => c.rows);
  drill.forEach((x) => { if (!isStr(x.q) || !(x.c || isStr(x.m)) || ![].concat(x.c || []).every(isStr)) bad(w + ' drill ' + x.q, 'needs q (the task), and c (a command, or a list of them) or m (the answer in words)'); });
  if (drill.length && !(g.commands || []).length) bad(w, 'a drill is drawn in the commands part, which this guide leaves out');
  const tagged = asked.concat(g.ideas || [], g.symptoms || [], (g.method || {}).steps || [], (g.commands || []).flatMap((c) => c.rows), drill, g.scenarios || [], g.practice || []);
  tagged.forEach((x, i) => { if (['more', 'less', 'skip'].indexOf(x.imp) < 0) bad(w + ' ' + (x.id || x.t || x.see || x.c || x.q || i), 'imp must be more, less or skip'); });
  asked.forEach((x) => {
    const len = String(x.a || '').split(/\s+/).filter(Boolean).length;
    if (!isStr(x.q)) bad(w + ' ' + x.id, 'no question');
    if ((len < 75 && x.basis !== 'points') || len > 225) bad(w + ' ' + x.id, 'the model answer has ' + len + ' words, it needs 75 to 225');
    if (['work', 'bridge', 'know', 'frame', 'points', 'sample'].indexOf(x.basis) < 0) bad(w + ' ' + x.id, 'basis must be work, bridge, know, frame, points or sample');
  });
  (g.symptoms || []).forEach((x) => { if (!isStr(x.see) || !isStr(x.check) || !(isStr(x.cmd) || isStr(x.do))) bad(w + ' ' + x.see, 'needs see, check, and cmd (a command) or do (plain words)'); });
  Object.keys(src).forEach((s) => { if (src[s].g && (g.sourceGroups || []).indexOf(src[s].g) < 0) bad(w, 'source ' + s + ' is in group ' + src[s].g + ', which is not in sourceGroups'); });
  (g.topics || []).forEach((t) => {
    if (!isStr(t.what) || !((t.breaks || []).length || (t.checks && t.table)) || !(t.cmds || t.checks || []).length) bad(w + ' ' + t.id, 'needs what, breaks (or a table, with checks), and cmds or checks');
    if (!(g.topicGroups || []).some((x) => x.id === t.group)) bad(w + ' ' + t.id, 'unknown group ' + t.group);
    if (t.diagram && !DIAG[t.diagram]) bad(w + ' ' + t.id, 'missing diagram ' + t.diagram);
    (t.terms || []).forEach((id) => { if (!gIds.has(id)) bad(w + ' ' + t.id, 'missing term card ' + id); });
    (t.see || '').split(/\s+/).filter(Boolean).forEach((x) => {
      const [k2, at] = x.split('#'), o = IV[k2] || {};
      if (!(o.topics || []).some((y) => 't-' + y.id === at) && !(o.patterns || []).some((y) => 'p-' + y.id === at)) bad(w + ' ' + t.id, 'see points to a missing topic: ' + x);
    });
    if (!(t.next || []).every((x) => isStr(x.q) && isStr(x.a)) || !(t.deep || []).every(isStr)) bad(w + ' ' + t.id, 'next needs q and a in every row, and deep needs text');
    // A short answer to say in 30 seconds, and its key points.
    if (t.short != null && !isStr(t.short)) bad(w + ' ' + t.id, 'short must be text');
    if (t.points != null && (!Array.isArray(t.points) || t.points.length < 2 || t.points.length > 6 || !t.points.every(isStr))) bad(w + ' ' + t.id, 'points must be a list of 2 to 6 texts');
  });
  (g.scenarios || []).forEach((s) => {
    if (!isStr(s.says) || !isStr(s.fix) || (s.steps || []).length < 3 || !s.steps.every((x) => isStr(x) || (isStr(x.do) && isStr(x.tells)))) bad(w + ' ' + s.id, 'needs says, 3 or more steps (a sentence, or do and tells), and a fix');
    if (!(g.scenarioGroups || []).some((x) => x.id === s.group)) bad(w + ' ' + s.id, 'unknown group ' + s.group);
  });
  (g.practice || []).forEach((p, i) => { if (!isStr(p.q) || !isStr(p.a) || ['easy', 'medium', 'hard'].indexOf(p.level) < 0) bad(w + ' practice ' + (i + 1), 'needs q, a and a level'); });
  Object.keys(LEAST).forEach((f) => {
    const have = (g[f] || []).length, least = (g.min || {})[f] || LEAST[f];
    if (have < least && !(have === 0 && OPTIONAL.indexOf(f) >= 0)) bad(w, 'has ' + have + ' ' + f + ', it needs ' + least);
  });
  (g.patterns || []).forEach((p) => { if (p.qs.length < 8) bad(w + ' ' + p.id, 'a pattern needs 8 questions or more'); });
  Object.keys(src).forEach((s) => { if (!used.has(s)) bad(w, 'source ' + s + ' is not used'); });
  notes.push('interview guide ' + k + ': ' + (g.topics || []).length + ' topics, ' + asked.length + ' model answers, ' + (g.scenarios || []).length + ' scenarios, ' + (g.practice || []).length + ' practice questions, ' + used.size + ' sources');
});

// In a task for a technician, the right option is not the longest by far: else a reader can score without knowing the subject
// (research/92-question-format-and-cues-2026-12-29.md). Counted in words; the others need at least two thirds of its length on average.
[].concat(...Object.values(W.SCEN || {})).filter((x) => x && /^dct-m/.test(x.id) && Array.isArray(x.options)).forEach((x) => {
  const len = x.options.map((o) => String(o.t).split(/\s+/).length), rest = len.filter((n, i) => i !== x.a), mean = rest.reduce((a, b) => a + b, 0) / rest.length;
  if (len[x.a] * 2 > mean * 3) bad('scen ' + x.id, 'the right option has ' + len[x.a] + ' words, the others about ' + Math.round(mean));
});
// data/cues.js: one short cue for each key point of a question that exists.
Object.keys(W.CUES || {}).forEach((ref) => {
  const c = W.CUES[ref].split('|');
  if (!(W.ASKED.q || {})[ref] && !/^\w[\w-]*(#[\w-]+)?$/.test(ref)) bad('cues ' + ref, 'is no question');
  c.forEach((t) => { if (!t.trim() || t.trim() !== t || t.split(' ').length > 6 || /\.$/.test(t)) bad('cues ' + ref, 'a cue has 1 to 6 words and no full stop: ' + t); });
});

// ---------------------------------------------------------------- the subject map (data/subjects.js, data/picks.js)
// Every topic, pattern, case and section is on a subject page or linked from one, and no text is on two pages. Every question,
// exercise and term has a subject.
const picker = require(path.join(ROOT, 'tools', 'subject-picks.js')), split = picker.split;
uniqueIds(SUBJECTS, 'subject'); uniqueIds(W.SUBJECTS || [], 'subject group');
const shown = {}, linked = {}, owner = {};
SUBJECTS.forEach((s) => {
  const w = 'subject ' + s.id;
  Object.keys(s).forEach((k) => { if (['id', 'name', 'can', 'read', 'deeper', 'also', 'cases', 'links', 'q', 'ex', 'term', 'topics', 'find', 'all', 'rest'].indexOf(k) < 0) bad(w, 'unknown field ' + k); });
  ['name', 'can', 'read'].forEach((k) => { if (!isStr(s[k])) bad(w, 'no ' + k); });
  ['read', 'deeper', 'also'].forEach((k) => split(s[k]).forEach((r) => {
    if (!picker.find(W, r)) return bad(w, k + ' names a missing topic, pattern or section: ' + r);
    if (k === 'also') linked[r] = true; else (shown[r] = shown[r] || []).push(s.id);
  }));
  split(s.cases).forEach((r) => { if (!picker.findCase(W, r)) bad(w, 'missing case ' + r); linked[r] = true; });
  split(s.q).forEach((x) => { if (!qIds.has(x)) bad(w, 'missing question ' + x); });
  split(s.ex).forEach((x) => { if (!sIds.has(x)) bad(w, 'missing exercise ' + x); });
  split(s.term).forEach((x) => { if (!gIds.has(x)) bad(w, 'missing term ' + x); });
  split([s.topics, s.all, s.rest].join(' ')).forEach((t) => { if (!topicIds.has(t)) bad(w, 'missing topic ' + t); });
  split([s.all, s.rest].join(' ')).forEach((t) => { (owner[t] = owner[t] || []).push(s.id); });
  if (s.find) try { new RegExp(s.find, 'i'); } catch (e) { bad(w, 'find is a bad pattern: ' + e.message); }
  (s.links || []).forEach((l) => checkLink(l[1], w));
});
Object.keys(shown).forEach((r) => { if (shown[r].length > 1) bad('subjects', r + ' is shown by ' + shown[r].join(' and ')); });
const inMap = (r) => { if (!shown[r] && !linked[r]) bad('subjects', r + ' belongs to no subject'); };
GD.forEach((s) => inMap(s.id));
Object.keys(IV).forEach((g) => { (IV[g].topics || []).forEach((t) => inMap(g + '#' + t.id)); (IV[g].patterns || []).forEach((p) => inMap(g + '#p-' + p.id)); (IV[g].scenarios || []).forEach((c) => inMap(g + '#' + c.id)); });
TOPICS.forEach((t) => { const n = (owner[t.id] || []).length; if (n > 1 || (!n && Q.some((q) => q.t === t.id))) bad('subjects', 'quiz topic ' + t.id + ' needs exactly one subject with it in all or rest, it has ' + n); });
if (SUBJECTS.length && !problems.length) {
  const data = picker.load(), res = picker.compute(data), have = {};
  if (picker.draw(res) !== fs.readFileSync(picker.OUT, 'utf8')) bad('data/picks.js', 'out of date, run: node tools/subject-picks.js');
  ['q', 'ex', 'term'].forEach((k) => { have[k] = new Set([].concat(...Object.keys(res.picks).map((id) => split(res.picks[id][k])))); });
  Q.forEach((x) => { if (!have.q.has(x.id)) bad('subjects', 'question ' + x.id + ' belongs to no subject'); });
  S.forEach((x) => { if (!have.ex.has(x.id)) bad('subjects', 'exercise ' + x.id + ' belongs to no subject'); });
  G.forEach((x) => { if (!have.term.has(x.id)) bad('subjects', 'term ' + x.id + ' belongs to no subject'); });
  // A subject page loads only the files that picks.js names for it. With only these files, each of its parts must be the same as
  // with all of them, and so must the sources that it cites.
  const code = {}, json = JSON.stringify;
  SUBJECTS.forEach((s) => {
    const w = 'subject ' + s.id, c = vm.createContext({ window: {} });
    try { split(res.picks[s.id].files).forEach((f) => { code[f] = code[f] || new vm.Script(fs.readFileSync(path.join(SITE, 'data', f + '.js'), 'utf8')); code[f].runInContext(c); }); } catch (e) { return bad(w, 'its files do not run without the others: ' + e.message); }
    c.window.GUIDE = c.window.GUIDE || []; c.window.INTERVIEW = c.window.INTERVIEW || {};
    const pairs = split(s.read + ' ' + (s.deeper || '')).map((r) => [r, picker.find(W, r), picker.find(c.window, r)]).concat(split(s.cases).map((r) => [r, picker.findCase(W, r), picker.findCase(c.window, r)]));
    pairs.forEach(([r, all, few]) => {
      if (!all) return;
      if (!few || json(few.x) !== json(all.x)) return bad(w, r + ' is not complete with the files of this subject');
      if (!all.g) return;
      const A = W.INTERVIEW[all.g], F2 = c.window.INTERVIEW[all.g];
      picker.cited(all.x).forEach((k) => { if (json((F2.sources || {})[k]) !== json(A.sources[k])) bad(w, 'source ' + k + ' of ' + r + ' is not in the files of this subject'); });
      ['name', 'topic', 'labels', 'answerFirst'].forEach((k) => { if (json(F2[k]) !== json(A[k])) bad(w, all.g + ' has no ' + k + ' in the files of this subject'); });
    });
  });
}

// ---------------------------------------------------------------- the study sheets (data/paths.js), read through map.js as the pages do
const PT = W.PATHS || { kinds: {}, groups: [], jobs: [] };
run('map.js');
const SM = W.StudyMap, onSheet = new Set();
uniqueIds(PT.jobs, 'job');
PT.jobs.forEach((j) => {
  const w = 'job ' + j.id;
  ['name', 'short', 'match', 'about', 'sure'].forEach((k) => { if (!isStr(j[k])) bad(w, 'no ' + k); });
  if (!roleIds.has(j.role)) bad(w, 'no role ' + j.role);
  if (PT.groups.filter((g) => g.jobs.indexOf(j.id) >= 0).length !== 1) bad(w, 'must be in exactly one group');
  (j.near || '').split(' ').filter(Boolean).forEach((id) => { if (id === j.id || !PT.jobs.some((x) => x.id === id)) bad(w, 'near names ' + id + ', which is no other job'); });
  uniqueIds(j.rounds, w + ' round');
  try { new RegExp(j.match, 'i'); } catch (e) { return bad(w, 'match is a bad pattern: ' + e.message); }
  j.rounds.forEach((r) => {
    const at = w + ' round ' + r.id;
    if (r.kind && !PT.kinds[r.kind]) return bad(at, 'no kind ' + r.kind);
    const sh = SM.sheet(j.id, r.id);
    ['name', 'short', 'what'].forEach((k) => { if (!isStr(sh[k])) bad(at, 'no ' + k); });
    if (!sh.items.some((x) => x.tier === 'more')) bad(at, 'nothing is tagged more');
    sh.items.forEach((x) => { onSheet.add(x.id); if (!subjectIds.has(x.id)) bad(at, 'no subject ' + x.id); });
    sh.review.forEach((g) => { if (!IV[g]) bad(at, 'review names a missing interview guide ' + g); });
    sh.also.forEach((x) => { if (!j.rounds.some((y) => y.id === x)) bad(at, 'also names a missing round ' + x); });
    sh.links.forEach((l) => checkLink(l[1], at));
  });
});
PT.groups.forEach((g) => g.jobs.forEach((id) => { if (!PT.jobs.some((j) => j.id === id)) bad('job group ' + g.name, 'missing job ' + id); }));
notes.push('study map: ' + SUBJECTS.length + ' subjects, ' + PT.jobs.length + ' job families, ' + PT.jobs.reduce((a, j) => a + j.rounds.length, 0) + ' study sheets. On no sheet (an employer market subject, reached through its card, is left out): ' + (SUBJECTS.filter((s) => !onSheet.has(s.id) && !/^market-/.test(s.id)).map((s) => s.id).join(', ') || 'none'));

// ---------------------------------------------------------------- plans (data/plans.js, data/cards.js, data/card/, plan.js)
// The kinds of round name rounds the family has, the rankings name subjects, and every employer card has its file and a job family.
// tests/ask-test.js and tests/plan-page-test.js make every plan.
const PL = W.PLANS || {}, CARDS = W.CARDS || [];
run('plan.js');
const SP = W.StudyPlan, kindIds = (PL.kinds || []).map((k) => k.id), groupIds = new Set((W.SUBJECTS || []).map((g) => g.id));
if (kindIds.join(' ') !== 'recruiter test tech final') bad('data/plans.js', 'kinds must be recruiter, test, tech and final, in that order');
if ((PL.times || []).map((t) => t.id).join(' ') !== '1h 4h 1d 2d all') bad('data/plans.js', 'times must be 1h, 4h, 1d, 2d and all, in that order');
// The numbers for the times of a plan (clock, read by day.js).
const CL = PL.clock || {}, over0 = (x) => typeof x === 'number' && x > 0;
'from to evening late short block rest pause meal mealAfter miss due again fresh story tell'.split(' ').forEach((k) => { if (!over0(CL[k])) bad('data/plans.js clock', k + ' must be a number above 0'); });
if (!(CL.from < CL.evening && CL.evening < CL.to && CL.to <= CL.late && CL.late < 24)) bad('data/plans.js clock', 'from, evening, to and late must follow each other');
['1h', '4h', '1d', '2d'].forEach((id) => {
  if (!over0((CL.keep || {})[id]) || !over0((CL.quiet || {})[id]) || !((CL.old || {})[id] >= 0)) bad('data/plans.js clock ' + id, 'keep, quiet and old each need a number');
  Object.keys((CL.close || {})[id] || {}).forEach((k) => { if (!/^(repeat|story|sheet|ready|last)$/.test(k) || !over0(CL.close[id][k])) bad('data/plans.js clock close ' + id, 'no part ' + k + ' with minutes'); });
  if (!((CL.close || {})[id] || {}).last) bad('data/plans.js clock close ' + id, 'last is missing: the last page always comes');
});
if (!over0((CL.keep || {}).all)) bad('data/plans.js clock', 'keep.all must be a number above 0');
const subj = (ids, where) => SP.split(ids).forEach((id) => { if (!subjectIds.has(id)) bad(where, 'no subject ' + id); });
PT.jobs.forEach((j) => {
  const r = (PL.rounds || {})[j.id], w = 'data/plans.js rounds ' + j.id;
  if (!r) return bad(w, 'missing: every job family needs its rounds sorted into the kinds');
  Object.keys(r).forEach((k) => {
    if (k !== 'left' && kindIds.indexOf(k) < 0) bad(w, 'no kind ' + k);
    SP.split(r[k]).forEach((id) => { if (!j.rounds.some((x) => x.id === id)) bad(w + ' ' + k, 'no round ' + id); });
  });
  const named = new Set([].concat(...Object.keys(r).map((k) => SP.split(r[k]))));
  j.rounds.forEach((x) => { if (!named.has(x.id)) notes.push('plans: round ' + j.id + ' ' + x.id + ' is in no kind of plan'); });
});
Object.keys(PL.rounds || {}).forEach((f) => { if (!PT.jobs.some((j) => j.id === f)) bad('data/plans.js rounds', 'no job family ' + f); });
Object.keys(PL.rank || {}).forEach((f) => {
  if (f !== '_any' && !PT.jobs.some((j) => j.id === f)) bad('data/plans.js rank', 'no job family ' + f);
  Object.keys(PL.rank[f]).forEach((k) => { if (kindIds.indexOf(k) < 0) bad('data/plans.js rank ' + f, 'no kind ' + k); subj(PL.rank[f][k], 'data/plans.js rank ' + f + ' ' + k); });
});
Object.keys(PL.groupKinds || {}).forEach((g) => {
  if (!groupIds.has(g)) bad('data/plans.js groupKinds', 'no subject group ' + g);
  SP.split(PL.groupKinds[g]).forEach((k) => { if (kindIds.indexOf(k) < 0) bad('data/plans.js groupKinds ' + g, 'no kind ' + k); });
});
// The kinds of tasks that the interviews for a job test (tasks), some with a topic (script:code-puzzle). tests/practice-test.js looks
// whether each has a task for the job. asks: a task names the questions that it practices.
const taskKinds = TYPES.concat('fault', 'role', 'mc,debug');
Object.keys(PL.tasks || {}).forEach((f) => {
  const w = 'data/plans.js tasks ' + f;
  if (!PT.jobs.some((j) => j.id === f)) bad(w, 'no job family ' + f);
  Object.keys(PL.tasks[f]).forEach((k) => {
    if (k !== 'test' && k !== 'other') bad(w, 'no part ' + k + ': test is the online test, other all other rounds');
    if (!SP.split(PL.tasks[f][k]).length) bad(w + ' ' + k, 'empty');
    SP.split(PL.tasks[f][k]).forEach((x) => {
      const [kind, topic] = x.split(':');
      if (taskKinds.indexOf(kind) < 0) bad(w + ' ' + k, 'no kind of task ' + kind);
      if (topic && !subjectIds.has(topic)) bad(w + ' ' + k, 'no topic ' + topic);
    });
  });
});
// The jobs whose final loop has technical sets (techSets), and the questions that a round of a job begins with (first). A question that no
// report on this round names would stay where it is, so a line for it says nothing.
Object.keys(PL.byTopic || {}).forEach((f) => SP.split(PL.byTopic[f]).forEach((k) => {
  const w = 'data/plans.js byTopic ' + f;
  if (!((PL.rounds || {})[f] || {})[k]) bad(w, 'the job has no round for ' + k);
  if ((((W.ASKED || {}).jobs || {})[f] || {})[k] && W.ASKED.jobs[f][k].some((x) => x[1])) bad(w, k + ' has reports now: take it out, so that they give the order');
}));
Object.keys(PL.techSets || {}).forEach((f) => {
  const w = 'data/plans.js techSets ' + f, n = PL.techSets[f];
  if (!PT.jobs.some((j) => j.id === f)) bad(w, 'no job family ' + f);
  if (Math.floor(n) !== n || n < 2) bad(w, 'must be a whole number from 2 on: every how many sets');
  if (!((PL.first || {})[f] || {}).final) bad(w, 'needs a line under first with final: a plan with fewer sets about you would lose its first questions');
});
run('data/asked.js');
Object.keys(PL.first || {}).forEach((f) => {
  const w = 'data/plans.js first ' + f;
  if (!PT.jobs.some((j) => j.id === f)) bad(w, 'no job family ' + f);
  Object.keys(PL.first[f]).forEach((k) => {
    if (kindIds.indexOf(k) < 0) bad(w, 'no kind ' + k);
    if (!SP.split(PL.first[f][k]).length) bad(w + ' ' + k, 'empty');
    SP.split(PL.first[f][k]).forEach((r) => {
      if (!picker.find(W, r)) bad(w + ' ' + k, 'no question ' + r);
      else if (!(((W.ASKED || {}).jobs || {})[f] || {})[k] || !W.ASKED.jobs[f][k].some((x) => x[0] === r && x[1])) bad(w + ' ' + k, 'no report on this round names ' + r);
    });
  });
});
S.forEach((s) => { if (s.asks != null) { if (!split(s.asks).length) bad('scenario ' + s.id, 'asks is empty'); split(s.asks).forEach((r) => { if (!picker.find(W, r)) bad('scenario ' + s.id, 'asks names no question ' + r); }); } });
SP.split(PL.otherKinds).forEach((k) => { if (kindIds.indexOf(k) < 0) bad('data/plans.js otherKinds', 'no kind ' + k); });
SP.split(PL.storyGroups).forEach((g) => { if (!groupIds.has(g)) bad('data/plans.js storyGroups', 'no subject group ' + g); });
subj(PL.anyTest, 'data/plans.js anyTest');
// The focus of a plan (data/focus.js): every specialty and tool fits jobs that exist, names topics or questions that exist, can be found in
// a posting, and says where its topics come from.
const FO = W.FOCUS || { basics: {}, specialties: [], tools: [] };
// A ? at the end means: only for a job that has the topic in one of its own rounds (levels in site/plan.js).
const topicOrQuestion = (ids, where) => SP.split(ids).map((id) => id.replace(/\?$/, '')).forEach((id) => { if (/#|^sec:/.test(id) ? !picker.find(W, id.replace(/^sec:/, '')) : !subjectIds.has(id)) bad(where, 'no topic or question ' + id); });
// The research notes that a source names, such as "research/23, 30", are there.
const NOTES = new Set(fs.readdirSync(path.join(__dirname, 'research')).map((f) => (/^\d+/.exec(f) || [''])[0]));
const sourceNotes = (text, where) => (String(text || '').match(/research\/\d+(?:(?:, | and )\d+)*/g) || []).forEach((m) => m.slice(9).split(/, | and /).forEach((n) => { if (!NOTES.has(n)) bad(where, 'no research note ' + n + ', which source names'); }));
if (!(FO.FEW > 0)) bad('data/focus.js', 'FEW must be a number above 0');
Object.keys(FO.basics).forEach((f) => {
  const w = 'data/focus.js basics ' + f;
  if (!PT.jobs.some((j) => j.id === f)) bad(w, 'no job family ' + f);
  if (!isStr(FO.basics[f].source)) bad(w, 'no source');
  sourceNotes(FO.basics[f].source, w);
  if (!SP.split(FO.basics[f].topics).length) bad(w, 'no topics');
  topicOrQuestion(FO.basics[f].topics, w);
  // A basic never goes to the extra sets. So it can't be what is only for one of several tools, or the plan would keep it with another tool.
  SP.split(FO.basics[f].topics).forEach((id) => FO.tools.filter((t) => t.group && SP.split(t.own).indexOf(id) >= 0).forEach((t) => bad(w, 'the topic ' + id + ' is only for the tool ' + t.id + ', and other tools can stand in for it')));
});
[['specialty', FO.specialties], ['tool', FO.tools]].forEach(([kind, list]) => {
  uniqueIds(list, 'data/focus.js ' + kind);
  list.forEach((x) => {
    const w = 'data/focus.js ' + kind + ' ' + x.id, jobs = Object.keys(x.jobs || {});
    ['name', 'source', 'find'].forEach((k) => { if (!isStr(x[k])) bad(w, 'no ' + k); });
    sourceNotes(x.source, w);
    if (x.gaps != null && !isStr(x.gaps)) bad(w, 'gaps must be a text');
    if (!jobs.length) bad(w, 'jobs names no job family');
    jobs.forEach((f) => { if (!PT.jobs.some((j) => j.id === f)) bad(w, 'no job family ' + f); if (!(x.jobs[f] >= 0)) bad(w, 'jobs.' + f + ' must be a number'); });
    SP.split(x.field).forEach((f) => { if (jobs.indexOf(f) < 0) bad(w, 'field names ' + f + ', which is not one of its jobs'); });
    if (!SP.split(x.up).length) bad(w, 'up names no topic, so the choice does nothing');
    topicOrQuestion(x.up, w + ' up'); topicOrQuestion(x.own, w + ' own');
    try { new RegExp(x.find, 'i'); } catch (e) { bad(w, 'find is a bad pattern: ' + e.message); }
    if (/\(\?<[=!]/.test(x.find)) bad(w, 'find looks behind a word, which an older Safari cannot do');
  });
});
notes.push('focus: ' + FO.specialties.length + ' specialties and ' + FO.tools.length + ' tools');
// What else a posting can ask for (data/skills.js, for site/posting.js): skills with topics of the site, and products without.
const SK = W.SKILLS || { topics: [], none: '', noneBy: [] }, products = SK.none.split(', ').filter(Boolean);
SK.topics.concat(SK.noneBy).forEach((x) => {
  const w = 'data/skills.js ' + x[0];
  if (!(x[1] && isStr(x[1].source))) return bad(w, 'no pattern');
  if (/\(\?<[=!]/.test(x[1].source)) bad(w, 'the pattern looks behind a word, which an older Safari cannot do');
});
SK.topics.forEach((x) => { if (!SP.split(x[2]).length) bad('data/skills.js ' + x[0], 'names no topic, so it belongs to none or noneBy'); subj(x[2], 'data/skills.js ' + x[0]); });
if (SK.skip && /\(\?<[=!]/.test(SK.skip.source)) bad('data/skills.js skip', 'the pattern looks behind a word, which an older Safari cannot do');
const isTool = (n) => FO.tools.some((t) => { try { return new RegExp('^(?:' + t.find + ')$', 'i').test(n); } catch (e) { return false; } }); // a bad find is reported above
products.concat(SK.noneBy.map((x) => x[0])).forEach((n, i, l) => {
  if (l.indexOf(n) < i) bad('data/skills.js ' + n, 'is there twice');
  if (isTool(n)) bad('data/skills.js ' + n, 'is a product without questions here, but a tool in data/focus.js');
});
PT.jobs.forEach((j) => { if (j.needs != null) { try { new RegExp(j.needs, 'i'); } catch (e) { bad('data/paths.js ' + j.id, 'needs is a bad pattern: ' + e.message); } } });
// The employer cards: the list on the start page, and the text of each that a plan page loads.
uniqueIds(CARDS, 'card');
const cardDir = path.join(SITE, 'data', 'card'), cardFiles = fs.existsSync(cardDir) ? fs.readdirSync(cardDir).filter((f) => f.endsWith('.js')) : [];
cardFiles.forEach((f) => { if (!CARDS.some((c) => c.id + '.js' === f)) bad('data/card/' + f, 'no card in data/cards.js names it: run node tools/card-digest.js'); });
CARDS.forEach((c) => {
  const w = 'card ' + c.id;
  ['employer', 'title'].forEach((k) => { if (!isStr(c[k])) bad(w, 'no ' + k); });
  if (!PT.jobs.some((j) => j.id === c.job)) return bad(w, 'no job family ' + c.job);
  if (cardFiles.indexOf(c.id + '.js') < 0) return bad(w, 'no file data/card/' + c.id + '.js: run node tools/card-digest.js');
  run('data/card/' + c.id + '.js');
  const t = (W.CARD || {})[c.id];
  if (!t) return bad(w, 'data/card/' + c.id + '.js does not set window.CARD["' + c.id + '"]');
  if (!(t.short || []).length) bad(w, 'no 15-minute version');
  if (!((t.steps || {}).rows || []).length) bad(w, 'no interview steps');
  (t.first || []).forEach((id) => { if (!subjectIds.has(id)) bad(w, 'first names no subject ' + id); });
  if (t.market && !subjectIds.has(t.market)) bad(w, 'market names no subject ' + t.market);
  (t.study || []).forEach((e) => (e.ids || []).forEach((id) => { if (!subjectIds.has(id)) bad(w, 'study list names no subject ' + id); }));
});
// A study guide section for one employer names its card files (cards: the ids of data/cards.js plus .md), and one subject
// reads it: card-digest.js gives that subject to the card's plans as the employer's market.
GD.filter((sec) => sec.cards).forEach((sec) => {
  const w = 'study guide section ' + sec.id;
  if (!Array.isArray(sec.cards) || !sec.cards.length) return bad(w, 'cards must be a list of card files');
  sec.cards.forEach((f) => { if (!CARDS.some((c) => c.id + '.md' === f)) bad(w, 'cards names no card ' + f + ' (a card id from data/cards.js plus .md)'); });
  const readers = SUBJECTS.filter((x) => SP.split(x.read).indexOf(sec.id) >= 0);
  if (readers.length !== 1) bad(w, 'a section with cards must be read by exactly one subject, not ' + readers.length);
});
// While the cards are still being reviewed this is a note. The site keeps working with older card files.
try {
  const digest = require(path.join(ROOT, 'tools', 'card-digest.js')), old = digest.outOfDate(digest.files(digest.all()));
  if (old.length) notes.push('plans: ' + old.length + ' card files are older than their cards (such as ' + old[0] + '): run node tools/card-digest.js');
} catch (e) { notes.push('plans: the cards in career-data/interview-prep could not be read (' + e.message + ')'); }
// A page loads the files of a guide in any order. A file that sets the list of answers anew would drop those of the files before it.
fs.readdirSync(path.join(SITE, 'data', 'interview')).filter((f) => /^\s*G\.topics = \[/m.test(fs.readFileSync(path.join(SITE, 'data', 'interview', f), 'utf8')))
  .forEach((f) => bad('data/interview/' + f, '"G.topics = [" would drop the answers that another file has added. Write G.topics = (G.topics || []).concat([ ... ]).'));

// serve.js keeps an answer log for each role, so it has to know them all.
const served = (/const ROLES = \[([^\]]*)\]/.exec(fs.readFileSync(path.join(ROOT, 'serve.js'), 'utf8')) || ['', ''])[1];
ROLES.forEach((r) => { if (served.indexOf("'" + r.id + "'") < 0) bad('serve.js', 'ROLES lacks ' + r.id + ', so the answers of this role are not saved'); });

// ---------------------------------------------------------------- behavioral
const prompts = B.prompts || [];
uniqueIds(prompts, 'behavioral prompt');
prompts.forEach((p) => tags(p, 'behavioral prompt ' + p.id));
// behavioral.html reads these on every prompt, so one prompt without them stops the page for its role.
prompts.forEach((p) => {
  const w = 'behavioral prompt ' + p.id;
  ['emp', 'values', 'look', 'avoid'].forEach((k) => { if (!Array.isArray(p[k])) bad(w, k + ' must be a list (it may be empty)'); });
  ['q', 'theme', 'cluster'].forEach((k) => { if (!isStr(p[k])) bad(w, 'no ' + k); });
});
(B.employers || []).forEach((e, i) => { if (e.roles) tags({ roles: e.roles }, 'employer ' + (e.id || i)); });
(B.choices || []).forEach((c, i) => { if (c.roles) tags({ roles: c.roles }, 'behavioral choice ' + (c.id || i)); });
if (!prompts.length) bad('data/behavioral.js', 'no prompts');

// ---------------------------------------------------------------- writing rules in every site file
walk(SITE).concat([path.join(ROOT, 'index.html'), path.join(ROOT, 'README.md')]).filter((f) => /\.(js|html|css|md)$/.test(f)).forEach((f) => {
  const rel = path.relative(ROOT, f);
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/[\u2013\u2014]/.test(line)) bad(rel + ':' + (i + 1), 'em dash or en dash');
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u.test(line)) bad(rel + ':' + (i + 1), 'emoji');
  });
});

// ---------------------------------------------------------------- report
const n = (x) => x.length;
console.log('Roles: ' + ROLES.map((r) => r.id).join(', '));
console.log('Shared base: ' + n(Q) + ' questions, ' + n(S) + ' scenarios, ' + n(G) + ' terms, ' + n(GD) + ' guide sections, ' +
  Object.keys(DIAG).length + ' diagrams, ' + Object.keys(MEDIA).length + ' media lists, ' + n(prompts) + ' behavioral prompts, ' + n(TOPICS) + ' topics');
ROLES.forEach((r) => {
  const c = (list) => list.filter((x) => (x.roles || []).indexOf(r.id) >= 0).length;
  console.log('  ' + r.id + ': ' + c(Q) + ' questions, ' + c(S) + ' scenarios, ' + c(G) + ' terms, ' + c(GD) + ' guide sections, ' + c(prompts) + ' prompts');
});
console.log('Shared by 2 or more roles: ' + Q.filter((q) => q.roles.length > 1).length + ' questions, ' + G.filter((g) => g.roles.length > 1).length + ' terms');
notes.forEach((x) => console.log('Note: ' + x));
if (problems.length) {
  console.log('\n' + problems.length + ' problems:');
  problems.slice(0, 200).forEach((p) => console.log('  ' + p));
  if (problems.length > 200) console.log('  ... and ' + (problems.length - 200) + ' more');
  process.exit(1);
}
console.log('No problems found.');
