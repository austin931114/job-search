// Makes site/data/asked.js: how often each question of the site was asked in reported interviews, by job family and round.
//   node tools/build-asked.mjs ["folder with the banks"]
// Without a folder it reads research_notes/Asked questions by job. The same input gives the same file.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SITE = path.join(ROOT, 'site'), OUT = path.join(SITE, 'data', 'asked.js');
const DIR = process.argv[2] || path.join(ROOT, 'research_notes', 'Asked questions by job');

// ---------------------------------------------------------------- the site's data and its engine, without a browser
const w = { console, URLSearchParams, location: { search: '', protocol: 'file:', hash: '' }, localStorage: { getItem: () => null, setItem() {} }, document: {}, addEventListener() {} };
w.window = w; vm.createContext(w);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
run('data/files.js');
['common.js'].forEach(run);
Object.keys(w.DATA_FILES).filter((k) => ['map', 'plan', 'interview', 'guide'].includes(k)).forEach((k) => w.DATA_FILES[k].filter((f) => f !== 'data/asked.js').forEach(run));
if (fs.existsSync(path.join(SITE, 'data', 'moved.js'))) run('data/moved.js');
['map.js', 'plan.js', 'learn/review.js', 'ask.js'].forEach(run);
const Ask = w.Ask, q = {};
w.SUBJECTS.forEach((g) => g.list.forEach((s) => { const t = Ask.topic(s.id); if (t) t.core.concat(t.extra).forEach((ref) => { q[ref] = { ask: Ask.q(ref, null).ask }; }); }));
const lines = (o) => Object.keys(o).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(o[k])).join(',\n');
fs.writeFileSync(OUT, '// Written by tools/build-asked.mjs. Do not edit by hand.\nwindow.ASKED = { made: "2026-12-23", q: {\n' + lines(q) + '\n}, jobs: {} };\n');
console.log(Object.keys(q).length + ' questions, ' + Math.round(fs.statSync(OUT).size / 1024) + ' KB');
