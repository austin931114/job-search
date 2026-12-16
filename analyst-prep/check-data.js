// Data check for the analyst track. Run from the analyst-prep folder: node check-data.js
// It loads every data file, counts the items, and reports duplicate ids and missing fields.
const fs = require('fs'), vm = require('vm');
const c = { window: {} };
vm.createContext(c);
for (const f of fs.readdirSync('data').filter(f => f.endsWith('.js'))) vm.runInContext(fs.readFileSync('data/' + f, 'utf8'), c);
const W = c.window, Q = W.QUESTIONS || [], S = W.SCEN || [], G = W.GLOSSARY || [], B = W.BEHAVIORAL || {};
let problems = 0;
function bad(msg) { problems++; console.log('PROBLEM: ' + msg); }
function dupes(list, name) {
  const seen = {};
  list.forEach(x => { if (seen[x.id]) bad('duplicate ' + name + ' id ' + x.id); seen[x.id] = true; });
}
dupes(Q, 'question'); dupes(S, 'scenario'); dupes(G, 'term');
const byTopic = {}, pos = [0, 0, 0, 0];
Q.forEach(q => {
  byTopic[q.t] = (byTopic[q.t] || 0) + 1;
  ['id', 't', 'q', 'o', 'a', 'e', 'w', 's'].forEach(k => { if (q[k] == null) bad(q.id + ' has no ' + k); });
  if (q.w.length !== q.o.length) bad(q.id + ' has ' + q.o.length + ' options and ' + q.w.length + ' reasons');
  q.o.forEach((o, i) => {
    const right = q.a.indexOf(i) >= 0;
    if (right && q.w[i] !== '') bad(q.id + ' right option ' + i + ' has a wrong-answer reason');
    if (!right && !q.w[i]) bad(q.id + ' wrong option ' + i + ' has no reason');
  });
  q.a.forEach(a => { pos[a]++; if (a >= q.o.length) bad(q.id + ' answer index out of range'); });
  if (!/^https:\/\//.test(q.s)) bad(q.id + ' source is not an https link');
});
const byType = {};
S.forEach(s => {
  byType[s.type] = (byType[s.type] || 0) + 1;
  if (!s.src) bad(s.id + ' has no source');
  if (s.type === 'mc' && !(s.a >= 0 && s.a < s.options.length)) bad(s.id + ' answer out of range');
  if (s.type === 'judge' && (s.best === s.worst)) bad(s.id + ' best equals worst');
  if (s.type === 'case') s.steps.forEach((st, i) => { if (st.a == null || !st.how) bad(s.id + ' step ' + (i + 1) + ' lacks an answer or working'); });
  if (s.type === 'sql' && (!s.model || !s.result)) bad(s.id + ' lacks a model query or result');
});
const topicsG = {};
G.forEach(g => {
  topicsG[g.topic] = (topicsG[g.topic] || 0) + 1;
  ['term', 'short', 'ex', 'test'].forEach(k => { if (!g[k]) bad('term ' + g.id + ' has no ' + k); });
  (g.see || []).forEach(r => { if (!G.some(x => x.id === r)) bad('term ' + g.id + ' links to missing term ' + r); });
});
const prompts = (B.prompts || []), emps = Object.keys(B.employers || {});
dupes(prompts, 'behavioral prompt');
console.log(Q.length + ' quiz questions', JSON.stringify(byTopic));
console.log('right-answer positions in the raw data (A, B, C, D): ' + pos.join(', '));
console.log(S.length + ' scenario items', JSON.stringify(byType));
console.log(G.length + ' term cards', JSON.stringify(topicsG));
console.log(prompts.length + ' behavioral prompts for ' + emps.length + ' employers');
console.log(problems ? problems + ' problems' : 'No duplicate ids and no missing fields');
process.exitCode = problems ? 1 : 0;
