// Data check for this track. Run from this folder: node check.js
// Loads every data file the way the pages do, then checks counts, ids, answers, sources, and links between files.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const files = ['q-power', 'q-cooling', 'q-capacity', 'q-procurement', 'q-supply', 'q-analysis', 'sim', 'glossary', 'behavioral', 'diagrams', 'media'];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(__dirname, 'data', f + '.js'), 'utf8'), ctx, { filename: f });
const W = ctx.window, errs = [];
const err = m => errs.push(m);
const dup = (list, label) => { const s = new Set(); list.forEach(id => { if (s.has(id)) err('duplicate ' + label + ' id ' + id); s.add(id); }); return s; };

// Quiz
const Q = W.QUESTIONS, qids = dup(Q.map(q => q.id), 'question'), byT = {};
for (const q of Q) {
  byT[q.t] = (byT[q.t] || 0) + 1;
  if (!q.q || !q.e) err(q.id + ' missing question or explanation');
  if (!Array.isArray(q.o) || q.o.length < 2) err(q.id + ' needs options');
  if (!Array.isArray(q.a) || !q.a.length || q.a.some(i => i < 0 || i >= q.o.length)) err(q.id + ' bad answer index');
  if (!Array.isArray(q.w) || q.w.length !== q.o.length) err(q.id + ' w length ' + (q.w || []).length + ' != o length ' + q.o.length);
  else q.w.forEach((w, i) => { const right = q.a.includes(i); if (right && w) err(q.id + ' correct option has a wrong-reason'); if (!right && !w) err(q.id + ' option ' + i + ' has no reason'); });
  if (!/^https:\/\//.test(q.s || '')) err(q.id + ' missing source');
}
const pos = {}; Q.forEach(q => { pos[q.a[0]] = (pos[q.a[0]] || 0) + 1; });

// Scenarios
const S = W.SIM, sids = dup(S.map(i => i.id), 'scenario'), byType = {};
for (const it of S) {
  byType[it.type] = (byType[it.type] || 0) + 1;
  if (!/^https:\/\//.test(it.src || '')) err(it.id + ' missing source');
  if (it.type === 'calc') { if (!it.parts || !it.parts.length || it.parts.some(p => typeof p.answer !== 'number')) err(it.id + ' calc parts'); if (!it.work) err(it.id + ' no worked answer'); }
  if (it.type === 'mc' && (!it.options || it.a < 0 || it.a >= it.options.length || it.options.some(o => !o.why))) err(it.id + ' mc options');
  if (it.type === 'judge' && (!it.options || it.best === it.worst || it.best >= it.options.length || it.worst >= it.options.length)) err(it.id + ' judge');
  if (it.type === 'rank' && (!it.items || it.items.length < 3)) err(it.id + ' rank items');
  if (it.type === 'write') { if (!it.model || !it.checks || !it.checks.length) err(it.id + ' write model or checks'); (it.checks || []).forEach(c => { if (c.re) try { new RegExp(c.re, 'i'); } catch (e) { err(it.id + ' bad regex ' + c.re); } }); }
}

// Terms
const G = W.GLOSSARY, gids = dup(G.map(g => g.id), 'term');
G.forEach(g => { (g.see || []).forEach(s => { if (!gids.has(s)) err('term ' + g.id + ' sees unknown ' + s); }); ['term', 'short', 'more', 'ex', 'vs', 'test'].forEach(k => { if (!g[k]) err('term ' + g.id + ' missing ' + k); }); });
const gByT = {}; G.forEach(g => { gByT[g.topic] = (gByT[g.topic] || 0) + 1; });

// Diagrams link to real questions
const D = W.DIAGRAMS.list;
Object.keys(D).forEach(k => (D[k].qs || []).forEach(id => { if (!qids.has(id)) err('diagram ' + k + ' links unknown question ' + id); }));

// Behavioral
const B = W.BEHAVIORAL;
dup(B.prompts.map(p => p.id), 'prompt'); dup(B.employers.map(e => e.id), 'employer');
B.prompts.forEach(p => { if (!B.themes[p.theme]) err('prompt ' + p.id + ' unknown theme ' + p.theme); });
B.picks.forEach((p, i) => { if (!B.themes[p.theme]) err('pick ' + i + ' unknown theme'); });
B.employers.forEach(e => { if (!/^https:\/\//.test(e.src)) err('employer ' + e.id + ' no source'); e.values.forEach(v => v.themes.forEach(t => { if (!B.themes[t]) err('employer ' + e.id + ' value theme ' + t); })); });
const covered = new Set(B.prompts.map(p => p.theme));
Object.keys(B.themes).forEach(t => { if (!covered.has(t)) err('theme ' + t + ' has no prompt'); });

// Text style: no em or en dashes, no emojis, in any file of the track
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(__dirname).filter(f => /\.(js|html|css|md)$/.test(f))) {
  const t = fs.readFileSync(f, 'utf8');
  const m = t.match(/[\u2013\u2014]|[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
  if (m) err(path.relative(__dirname, f) + ' contains ' + JSON.stringify(m[0]) + ' at index ' + m.index);
}

console.log('Quiz questions:', Q.length, JSON.stringify(byT));
console.log('Correct answer positions:', JSON.stringify(pos));
console.log('Scenarios:', S.length, JSON.stringify(byType));
console.log('Terms:', G.length, JSON.stringify(gByT));
console.log('Diagrams:', Object.keys(D).length, 'with quiz links:', Object.keys(D).filter(k => (D[k].qs || []).length).length);
console.log('Behavioral: employers', B.employers.length, 'choice items', B.picks.length, 'prompts', B.prompts.length, 'themes', Object.keys(B.themes).length);
console.log('Reading lists:', Object.keys(W.MEDIA).length, 'sections,', Object.values(W.MEDIA).reduce((n, m) => n + m.docs.length, 0), 'links');
if (errs.length) { console.log('\nPROBLEMS (' + errs.length + '):\n' + errs.join('\n')); process.exit(1); }
console.log('\nNo problems found.');
