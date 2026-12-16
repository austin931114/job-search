// Checks the practice data of every track and prints the counts.
//
//   node pm-prep/check.js                    checks every file listed in pm-prep/data/files.js
//   node pm-prep/check.js path/to/file.js    checks one data file (or several)
//
// It loads the data files the same way the pages do, then checks the shape of every item:
// ids, options, answer indexes, a reason for every wrong option, a source link, and the writing rules
// (no em dash, no en dash, no emoji). It exits with code 1 when it finds a problem. It needs no packages.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const here = __dirname;
const problems = [];
function bad(where, msg) { problems.push(where + ': ' + msg); }

function context() {
  const c = { window: {}, console: console };
  c.window.window = c.window;
  vm.createContext(c);
  return c;
}
function loadInto(c, file) {
  let src;
  try { src = fs.readFileSync(file, 'utf8'); } catch (e) { bad(file, 'cannot read file'); return; }
  try { vm.runInContext(src, c, { filename: file }); } catch (e) { bad(file, 'does not run: ' + e.message); }
  // Writing rules apply to the whole file, comments included.
  const rel = path.relative(process.cwd(), file);
  src.split('\n').forEach((line, i) => {
    if (/[–—]/.test(line)) bad(rel + ':' + (i + 1), 'em dash or en dash');
    if (/[‘’“”]/.test(line)) bad(rel + ':' + (i + 1), 'curly quote');
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(line)) bad(rel + ':' + (i + 1), 'emoji');
  });
}

const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isUrl = (v) => typeof v === 'string' && /^https:\/\/[^\s]+$/.test(v);

function checkQuestions(list, seen) {
  list.forEach((q) => {
    const w = 'question ' + (q && q.id);
    if (!q || !isStr(q.id)) return bad(w, 'no id');
    if (seen[q.id]) bad(w, 'duplicate id'); seen[q.id] = true;
    if (!isStr(q.t)) bad(w, 'no topic (t)');
    if (!isStr(q.q)) bad(w, 'no question text (q)');
    if (!Array.isArray(q.o) || q.o.length < 3 || q.o.length > 5 || !q.o.every(isStr)) return bad(w, 'needs 3 to 5 options (o)');
    if (new Set(q.o).size !== q.o.length) bad(w, 'two options are the same');
    if (!Array.isArray(q.a) || !q.a.length || !q.a.every((i) => Number.isInteger(i) && i >= 0 && i < q.o.length)) return bad(w, 'bad answer indexes (a)');
    if (!isStr(q.e)) bad(w, 'no explanation (e)');
    if (!Array.isArray(q.w) || q.w.length !== q.o.length) return bad(w, 'w must have one entry per option');
    q.o.forEach((_, i) => {
      const right = q.a.indexOf(i) >= 0;
      if (right && q.w[i] !== '') bad(w, 'w[' + i + '] must be an empty string for a right answer');
      if (!right && !isStr(q.w[i])) bad(w, 'no reason for wrong option ' + i);
    });
    if (!isUrl(q.s)) bad(w, 'no https source link (s)');
    if (q.x != null && !isStr(q.x)) bad(w, 'exhibit (x) must be text');
  });
}

function checkScenarios(list, seen) {
  const TYPES = ['judge', 'mc', 'rank', 'write'];
  list.forEach((s) => {
    const w = 'scenario ' + (s && s.id);
    if (!s || !isStr(s.id)) return bad(w, 'no id');
    if (seen[s.id]) bad(w, 'duplicate id'); seen[s.id] = true;
    if (TYPES.indexOf(s.type) < 0) return bad(w, 'type must be one of ' + TYPES.join(', '));
    if (!isStr(s.title)) bad(w, 'no title');
    if (!isStr(s.scenario)) bad(w, 'no scenario text');
    if (s.src != null && !isUrl(s.src)) bad(w, 'src must be an https link');
    const opts = (o) => Array.isArray(o) && o.length >= 3 && o.every((x) => x && isStr(x.t) && isStr(x.why));
    if (s.type === 'judge') {
      if (!opts(s.options)) return bad(w, 'needs 3 or more options with t and why');
      const ok = (i) => Number.isInteger(i) && i >= 0 && i < s.options.length;
      if (!ok(s.best) || !ok(s.worst) || s.best === s.worst) bad(w, 'bad best or worst index');
    } else if (s.type === 'mc') {
      if (!opts(s.options)) return bad(w, 'needs 3 or more options with t and why');
      if (!Number.isInteger(s.a) || s.a < 0 || s.a >= s.options.length) bad(w, 'bad answer index (a)');
    } else if (s.type === 'rank') {
      if (!Array.isArray(s.items) || s.items.length < 3 || !s.items.every((x) => x && isStr(x.t) && isStr(x.why))) bad(w, 'needs 3 or more items with t and why');
      if (!isStr(s.e)) bad(w, 'no explanation (e)');
    } else {
      if (!Array.isArray(s.checks) || s.checks.length < 3) return bad(w, 'needs 3 or more checks');
      s.checks.forEach((c, i) => {
        if (!c || !isStr(c.label)) return bad(w, 'check ' + i + ' has no label');
        if (c.len) { if (!Array.isArray(c.len) || c.len.length !== 2) bad(w, 'check ' + i + ': len must be [min, max]'); return; }
        const re = c.re || c.not;
        if (!isStr(re)) return bad(w, 'check ' + i + ' needs re, not, or len');
        try { new RegExp(re, 'i'); } catch (e) { bad(w, 'check ' + i + ': bad pattern'); }
      });
      if (!Array.isArray(s.rubric) || !s.rubric.length || !s.rubric.every(isStr)) bad(w, 'no rubric');
      if (!isStr(s.model)) bad(w, 'no model answer');
      // The model answer should pass its own checks.
      if (isStr(s.model)) {
        const n = s.model.trim().split(/\s+/).length;
        s.checks.forEach((c) => {
          const ok = c.len ? (n >= c.len[0] && n <= c.len[1]) : c.not ? !(new RegExp(c.not, 'i').test(s.model)) : new RegExp(c.re, 'i').test(s.model);
          if (!ok) bad(w, 'the model answer fails its own check: ' + c.label);
        });
      }
    }
  });
}

function checkTerms(list, seen) {
  const ids = {};
  list.forEach((g) => { if (g && g.id) ids[g.id] = true; });
  list.forEach((g) => {
    const w = 'term ' + (g && g.id);
    if (!g || !isStr(g.id)) return bad(w, 'no id');
    if (!/^[a-z0-9-]+$/.test(g.id)) bad(w, 'id must use lowercase letters, digits, and hyphens');
    if (seen[g.id]) bad(w, 'duplicate id'); seen[g.id] = true;
    ['term', 'topic', 'short', 'ex', 'test'].forEach((k) => { if (!isStr(g[k])) bad(w, 'no ' + k); });
    if (!Array.isArray(g.match) || !g.match.length || !g.match.every(isStr)) bad(w, 'no match list');
    if (g.see && !Array.isArray(g.see)) bad(w, 'see must be a list');
  });
  return ids;
}

function checkGuide(list, seen) {
  list.forEach((g) => {
    const w = 'guide section ' + (g && g.id);
    if (!g || !isStr(g.id)) return bad(w, 'no id');
    if (seen[g.id]) bad(w, 'duplicate id'); seen[g.id] = true;
    if (!isStr(g.title)) bad(w, 'no title');
    if (!Array.isArray(g.summary) || g.summary.length < 2) bad(w, 'summary needs 2 or more points');
    if (!Array.isArray(g.blocks) || g.blocks.length < 2) bad(w, 'needs 2 or more blocks');
    (g.blocks || []).forEach((b, i) => {
      const kinds = ['p', 'ul', 'ol', 'table', 'code', 'flow', 'trap', 'tip'].filter((k) => b && b[k] != null);
      if (kinds.length !== 1) bad(w, 'block ' + i + ' must have exactly one of p, ul, ol, table, code, flow, trap, tip');
      if (b && b.table && (!Array.isArray(b.table.rows) || !b.table.rows.every(Array.isArray))) bad(w, 'block ' + i + ': table needs rows');
    });
    if (!Array.isArray(g.check) || g.check.length < 2 || !g.check.every((c) => c && isStr(c.q) && isStr(c.a))) bad(w, 'needs 2 or more check questions with q and a');
    if (!Array.isArray(g.sources) || !g.sources.length || !g.sources.every((s) => s && isStr(s.title) && isUrl(s.url))) bad(w, 'needs sources with title and https url');
  });
}

function checkBehavior(win, seen) {
  const values = win.VALUES || [], stories = win.STORIES || [], pairs = win.PAIRS || [];
  const vid = {};
  values.forEach((v) => {
    const w = 'value ' + (v && v.id);
    if (!v || !isStr(v.id)) return bad(w, 'no id');
    if (vid[v.id]) bad(w, 'duplicate id'); vid[v.id] = true;
    ['employer', 'name', 'text'].forEach((k) => { if (!isStr(v[k])) bad(w, 'no ' + k); });
    if (!isUrl(v.url)) bad(w, 'no https url');
  });
  stories.forEach((s) => {
    const w = 'story prompt ' + (s && s.id);
    if (!s || !isStr(s.id)) return bad(w, 'no id');
    if (seen[s.id]) bad(w, 'duplicate id'); seen[s.id] = true;
    ['competency', 'prompt'].forEach((k) => { if (!isStr(s[k])) bad(w, 'no ' + k); });
    if (!Array.isArray(s.look) || s.look.length < 2) bad(w, 'look needs 2 or more points');
    (s.values || []).forEach((v) => { if (!vid[v]) bad(w, 'unknown value id ' + v); });
  });
  pairs.forEach((p) => {
    const w = 'pair ' + (p && p.id);
    if (!p || !isStr(p.id)) return bad(w, 'no id');
    if (seen[p.id]) bad(w, 'duplicate id'); seen[p.id] = true;
    if (!isStr(p.situation)) bad(w, 'no situation');
    if (!p.a || !p.b || !isStr(p.a.t) || !isStr(p.b.t)) return bad(w, 'needs a and b with t');
    if (!!p.a.fit === !!p.b.fit) bad(w, 'exactly one of a and b must have fit: true');
    if (!isStr(p.note)) bad(w, 'no note');
    if (p.value && !vid[p.value]) bad(w, 'unknown value id ' + p.value);
  });
}

function checkWindow(win, label) {
  const Q = win.QUESTIONS || [], S = win.SIM || [], G = win.GLOSSARY || [], D = win.GUIDE || [];
  checkQuestions(Q, {});
  checkScenarios(S, {});
  const termIds = checkTerms(G, {});
  G.forEach((g) => (g.see || []).forEach((r) => { if (!termIds[r]) bad('term ' + g.id, 'see points to a missing term: ' + r); }));
  checkGuide(D, {});
  checkBehavior(win, {});
  const byTopic = {};
  Q.forEach((q) => { byTopic[q.t] = (byTopic[q.t] || 0) + 1; });
  const byType = {};
  S.forEach((s) => { byType[s.type] = (byType[s.type] || 0) + 1; });
  const parts = [Q.length + ' questions', S.length + ' scenario items', G.length + ' terms', D.length + ' guide sections',
    (win.STORIES || []).length + ' story prompts', (win.PAIRS || []).length + ' value pairs', (win.VALUES || []).length + ' employer values'];
  console.log(label + ': ' + parts.join(', '));
  if (Q.length) console.log('  questions by topic: ' + Object.keys(byTopic).map((k) => k + ' ' + byTopic[k]).join(', '));
  if (S.length) console.log('  scenario items by type: ' + Object.keys(byType).map((k) => k + ' ' + byType[k]).join(', '));
  return { q: Q.length, s: S.length };
}

const args = process.argv.slice(2);
if (args.length) {
  const c = context();
  args.forEach((f) => loadInto(c, path.resolve(f)));
  checkWindow(c.window, args.map((f) => path.basename(f)).join(' + '));
} else {
  const m = context();
  loadInto(m, path.join(here, 'data', 'files.js'));
  const files = m.window.TRACK_FILES || [];
  if (!files.length) bad('data/files.js', 'no files listed');
  // Every data file on disk must be listed, so the pages load it.
  fs.readdirSync(path.join(here, 'data')).filter((f) => f.endsWith('.js') && f !== 'files.js').forEach((f) => {
    if (files.indexOf('data/' + f) < 0) bad('data/files.js', 'data/' + f + ' is not listed');
  });
  const c = context();
  files.forEach((f) => loadInto(c, path.join(here, f)));
  const T = c.window.TRACK;
  if (!T) bad('data/track.js', 'no window.TRACK');
  const topics = ((T || {}).topics || []).map((x) => x.id);
  (c.window.QUESTIONS || []).forEach((q) => { if (topics.indexOf(q.t) < 0) bad('question ' + q.id, 'topic not listed in track.js: ' + q.t); });
  (c.window.GUIDE || []).forEach((g) => { if (topics.indexOf(g.id) < 0 && !(T.extraGuide || []).some((x) => x.id === g.id)) bad('guide section ' + g.id, 'not listed in track.js topics or extraGuide'); });
  checkWindow(c.window, 'pm-prep');
}
if (problems.length) {
  console.log('\n' + problems.length + ' problem(s):');
  problems.slice(0, 200).forEach((p) => console.log('  ' + p));
  process.exit(1);
}
console.log('No problems found.');
