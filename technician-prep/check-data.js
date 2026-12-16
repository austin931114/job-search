// Checks the practice data: counts items and finds duplicate ids and missing fields.
// Run from the repo root or this folder:  node technician-prep/check-data.js
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, 'data');
const c = { window: {}, document: {} };
vm.createContext(c);
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), c, { filename: f });
const W = c.window, Q = W.QUESTIONS || [], S = W.SIM || [], G = W.GLOSSARY || [], B = W.BEHAVIORAL || [];
const problems = [];
function dupes(list, name) {
  const seen = {};
  list.forEach((x) => { if (seen[x.id]) problems.push(name + ': duplicate id ' + x.id); seen[x.id] = true; });
}
dupes(Q, 'question'); dupes(S, 'scenario'); dupes(G, 'term'); dupes(B, 'behavioral');
const topics = {};
Q.forEach((q) => {
  topics[q.t] = (topics[q.t] || 0) + 1;
  if (!q.q || !q.e || !q.s) problems.push(q.id + ': missing question, explanation or source');
  if (!/^https:\/\//.test(q.s || '')) problems.push(q.id + ': source is not an https link');
  if (!Array.isArray(q.o) || q.o.length < 3) problems.push(q.id + ': fewer than 3 options');
  (q.a || []).forEach((i) => { if (!(i >= 0 && i < q.o.length)) problems.push(q.id + ': answer index out of range'); });
  q.o.forEach((_, i) => { if (q.a.indexOf(i) < 0 && !(q.w && q.w[i])) problems.push(q.id + ': no reason for wrong option ' + i); });
});
const types = {};
S.forEach((s) => {
  types[s.type] = (types[s.type] || 0) + 1;
  if (s.type === 'mc' && !(s.a >= 0 && s.a < s.options.length)) problems.push(s.id + ': answer index out of range');
  if (s.type === 'judge' && (s.best === s.worst || s.best >= s.options.length || s.worst >= s.options.length)) problems.push(s.id + ': bad best or worst');
  if ((s.type === 'mc' || s.type === 'judge') && s.options.some((o) => !o.why)) problems.push(s.id + ': option without a reason');
  if (s.type === 'rank' && s.items.some((o) => !o.why)) problems.push(s.id + ': step without a reason');
  if (s.type === 'write' && (!s.model || !s.checks || !s.rubric)) problems.push(s.id + ': written item missing model, checks or rubric');
});
const gTopics = {};
let zh = 0, zhSrc = 0;
G.forEach((g) => {
  gTopics[g.topic] = (gTopics[g.topic] || 0) + 1;
  if (!g.short) problems.push(g.id + ': term without a definition');
  if (g.zh) { zh++; if (g.zhSrc) zhSrc++; }
  (g.see || []).forEach((r) => { if (!G.some((x) => x.id === r)) problems.push(g.id + ': related term ' + r + ' does not exist'); });
});
const D = (W.DIAGRAMS && W.DIAGRAMS.list) || {};
Object.keys(D).forEach((k) => (D[k].qs || []).forEach((id) => { if (!Q.some((q) => q.id === id)) problems.push('diagram ' + k + ': question ' + id + ' does not exist'); }));
console.log(Q.length + ' quiz questions: ' + Object.keys(topics).map((t) => t + ' ' + topics[t]).join(', '));
console.log(S.length + ' scenario items: ' + Object.keys(types).map((t) => t + ' ' + types[t]).join(', '));
console.log(G.length + ' term cards: ' + Object.keys(gTopics).map((t) => t + ' ' + gTopics[t]).join(', ') + '; ' + zh + ' with a Mandarin term, ' + zhSrc + ' of them with a source link');
console.log(B.length + ' behavioral prompts, ' + Object.keys(D).length + ' diagrams');
console.log(problems.length ? problems.length + ' problems:\n' + problems.join('\n') : 'No duplicate ids or missing fields.');
process.exitCode = problems.length ? 1 : 0;
