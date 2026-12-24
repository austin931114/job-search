// Makes site/data/asked.js: how often each question of the site was asked in reported interviews, by job family and round. And next to
// it asked-src.js: where it was asked. Every page loads the first one, and the second one comes with the answers that show it.
//   node tools/build-asked.mjs ["folder with the question banks"] ["file to write", for a trial]
// Without a folder it reads research_notes/Asked questions by job. The same input gives the same file. Run it again after a
// change to the banks, to data/subjects.js or data/moved.js, or to the fields "at" and "same" of the short items in data/interview/.
// A bank is one JSON file: rows [{ id, ref, jobs, kind, words, src: [label, url], year }], one row for each time a report names a
// question, and refs { ref: { ask, also } } with its wording. jobs: job families, or ["*"] for every family. Every .json file of the
// folder that has rows is read, so a new bank needs no change here. A report is a page and its year: a question that one report names
// twice, or that two banks took from the same report, counts once.
// What it writes to asked.js:
//   q      every question: ask (the question as an interviewer says it), also (other wordings) and n (reports)
//   jobs   by family and round, most asked first: [ref, reports for this round], then [ref, 0, reports for the family's other
//          rounds] when the study sheets of this round cover its topic, then for a first call [ref, 0, 0], what recruiters ask in
//          other families. ask.js puts what no report names behind them
//   of     by family and round, the number of interviews reported, so that ask.js can say how often a question comes
//   more   by topic, the files of data/interview/ with its short items (Ask.loadMore)
// And to asked-src.js:
//   src    the pages that questions were reported on: [label, url]
//   q      by question, at most 3 of these pages, by their place in the list src
// It also keeps both files in the list of site/data/files.js.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SITE = path.join(ROOT, 'site'), OUT = process.argv[3] || path.join(SITE, 'data', 'asked.js'), OUT2 = OUT.replace(/\.js$/, '') + '-src.js';
const DIR = process.argv[2] || path.join(ROOT, 'research_notes', 'Asked questions by job'), KINDS = ['recruiter', 'test', 'tech', 'final'];

// Questions for the texts that have none of their own.
const OWN = {
  'sol-api': 'One API call returns 401, another one 403. What does each code tell you?',
  'sol-design': 'Design a small solution for this customer. How do you start?',
  'sol-values': 'Which of our values fits you best? Give me an example.',
  'sol-sql': 'This query gives a total that is too high. What went wrong?',
  'sol-obs': 'How do logs get from a customer\'s servers into Sumo Logic?',
  'sol-devsecops': 'What is GitLab, and what does it do for a team?',
  'sol-dsml': 'How does a project in Dataiku work?',
  'sol-decomp': 'A customer gives you one vague sentence. What do you do with it?',
  'sol-code': 'Read all the pages of this API, and write the code while I watch.',
  'sol-evals': 'How do you show a customer that an AI assistant works?',
  'sup-dep-map': 'Which topics come up in a support interview?',
  'sup-dep-patterns': 'An update failed halfway. What state is the system in now?',
  'sup-dep-practice': 'How do you answer a short question about a deployment?',
  'sup-web-cases': 'It works in one place and fails in another. Where do you look first?',
  'ae-how': 'How do people prepare for a data interview?',
  'ae-rec': 'Two reports show different numbers. How do you find out why?',
  'ae-met': 'How do you define a metric so that everybody uses the same number?',
  'ae-saas': 'What is recurring revenue, and how do you count a yearly plan?',
  'ae-look': 'What are a view and an Explore in Looker?',
  'ae-aid': 'How do you prepare data so that an AI tool gives the right answer?',
  'industry#fin-pay': 'What do you know about the payments and card industry?',
  'industry#fin-lend': 'What do you know about lending and insurance?',
  'industry#gov-money': 'What do you know about how the public sector gets and spends its money?',
  'industry#gov-new': 'What changed in the public sector this year?'
};
// "What do you know about our industry?" and "What changed this year?" exist for each industry, so they name it.
const INDUSTRY = { ad: 'advertising technology', con: 'construction', dc: 'data center', fin: 'financial technology', hc: 'healthcare', saas: 'software', sec: 'security' };
// The wording that goes before every other one, and the one for the texts on an employer's market.
function ownAsk(ref) {
  const m = /^industry#(\w+)-(money|new)$/.exec(ref);
  return OWN[ref] || (m && INDUSTRY[m[1]] ? (m[2] === 'new' ? 'What changed in the ' + INDUSTRY[m[1]] + ' industry this year?' : 'What do you know about the ' + INDUSTRY[m[1]] + ' industry?') : '');
}
const marketAsk = (ref, title) => ref.indexOf('mkt-') === 0 ? 'What do you know about ' + title.split(':')[0] + ', and how does it make money?' : '';
// A question that stands in quotes as a whole, also with a note behind it.
const bare = (s) => String(s || '').trim().replace(/^"([^"]+)"(\s*\([^)]*\))?$/, '$1').replace(/^"([^"]+)" A frame that fits any employer\.$/, '$1');
// An invitation to a test is a report, but no other wording of a question.
const INVITE = /^(please )?take (this|a|an)\b.*\b(test|assessment)\b/i;
// Sites that show a report only after a login.
const LOGIN = /(^|\.)(glassdoor|linkedin|teamblind|1point3acres)\./;

// ---------------------------------------------------------------- the site's data and its engine, without a browser
const w = { console, URLSearchParams, location: { search: '', protocol: 'file:', hash: '' }, localStorage: { getItem: () => null, setItem() {} }, history: { state: null, replaceState() {}, pushState() {} }, document: {}, addEventListener() {} };
w.window = w; vm.createContext(w);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
run('data/files.js'); run('common.js');
['map', 'plan', 'guide'].forEach((k) => w.DATA_FILES[k].forEach(run));
if (!w.MOVED && fs.existsSync(path.join(SITE, 'data', 'moved.js'))) run('data/moved.js');
// The short items of the guides, and the file that each comes from.
const itemsOf = (G) => [G.practice, G.symptoms, G.ideas].concat((G.commands || []).map((c) => c.rows), (G.drill || []).map((c) => c.rows)).flatMap((l) => l || []);
const from = new Map();
w.DATA_FILES.interview.forEach((f) => { run(f); Object.values(w.INTERVIEW || {}).forEach((G) => itemsOf(G).forEach((x) => { if (!from.has(x)) from.set(x, f); })); });
['map.js', 'plan.js', 'learn/review.js', 'ask.js'].forEach(run);
const Ask = w.Ask, SP = w.StudyPlan, families = w.StudyMap.jobs().map((j) => j.id), problems = [];
const topics = [...new Set(w.SUBJECTS.flatMap((g) => g.list.map((s) => Ask.topic(s.id).id)))];
const refs = topics.flatMap((id) => { const t = Ask.topic(id); return t.core.concat(t.extra); });

// ---------------------------------------------------------------- the question banks
const banks = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort().map((f) => Object.assign({ name: f.slice(0, -5) }, JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))).filter((b) => (b.rows || []).length) : [];
if (!banks.length) { console.error('No question bank with rows in ' + DIR + '. Nothing was written.'); process.exit(1); }
const before = fs.existsSync(OUT) ? Number((/ in (\d+) question banks/.exec(fs.readFileSync(OUT, 'utf8').slice(0, 200)) || [])[1]) || 0 : 0;
const rows = [], every = [], said = {}, same = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// The report behind a row: its page without the parts of the address that vary, or its label when it has no address.
const pageOf = (r) => { const s = r.src || []; return (/^https?:/.test(s[1] || '') ? s[1].replace(/^https?:\/\/(www\.)?/, '').replace(/#.*$|[?&]utm_[^&]*/g, '').replace(/^(leetcode\.com\/discuss\/post\/\d+).*/, '$1').replace(/\/$/, '') : s[0] || '') + ' ' + (r.year || ''); };
const distinct = (list) => new Set(list.map((r) => r.page)).size;
// The employer that an address names, or the page itself.
const MAKER = [/glassdoor\.[a-z.]+\/.*?\bE(?:I_IE)?(\d+)/i, /ambitionbox\.com\/interviews\/([a-z0-9-]+?)-interview/, /(?:prachub\.com|aced\.io)\/(?:interview-)?experiences\/([a-z0-9]+)/, /(?:datadriven\.io|jointaro\.com\/interviews)\/companies\/([a-z0-9-]+)/,
  /prepfully\.com\/interview-(?:questions|guides)\/((?!r\/)[a-z0-9]+)/, /interview-experiences\/([a-z0-9-]+)\//];
const maker = (r) => MAKER.map((e) => (e.exec(r.url) || [])[1]).filter(Boolean)[0] || r.page;
banks.forEach((b) => {
  const mine = {};
  b.rows.forEach((r) => {
    const ref = r.ref ? Ask.moved(r.ref) : '', id = b.name + ' ' + r.id;
    if (KINDS.indexOf(r.kind) < 0) { problems.push(id + ': no round ' + r.kind); return; }
    const jobs = [].concat(r.jobs || []), fams = jobs.indexOf('*') >= 0 ? families : [...new Set(jobs)].filter((j) => families.indexOf(j) >= 0);
    jobs.filter((j) => j !== '*' && families.indexOf(j) < 0).forEach((j) => problems.push(id + ': no job family ' + j));
    const x = { ref, fams, kind: r.kind, year: Number(r.year) || 0, label: String((r.src || [])[0] || ''), url: String((r.src || [])[1] || ''), page: pageOf(r) };
    every.push(x);
    if (!ref) return; // the site has no answer to it yet
    if (!Ask.topicOf(ref) || Ask.case(ref)) { problems.push(id + ': no question ' + r.ref); return; }
    mine[ref] = (mine[ref] || 0) + 1; rows.push(x);
  });
  Object.keys(b.refs || {}).forEach((r) => { const ref = Ask.moved(r), x = b.refs[r] || {}; if (Ask.topicOf(ref)) (said[ref] = said[ref] || []).push({ ask: x.ask || '', also: x.also || [], n: mine[ref] || 0 }); });
});

// ---------------------------------------------------------------- every question: its wording, its reports and their sources
const byRef = {}; rows.forEach((r) => { (byRef[r.ref] = byRef[r.ref] || []).push(r); });
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
function sources(list) {
  const out = [], good = list.filter((r) => r.label && /^https?:\/\//.test(r.url)).sort((a, b) => LOGIN.test(host(a.url)) - LOGIN.test(host(b.url)) || b.year - a.year || (a.url < b.url ? -1 : a.url > b.url ? 1 : 0));
  [true, false].forEach((other) => good.forEach((r) => { if (out.length < 3 && !out.some((x) => x.url === r.url || (other && host(x.url) === host(r.url)))) out.push(r); }));
  return out.map((r) => [r.label, r.url]);
}
const q = {}, q2 = {}, all = {};
refs.forEach((ref) => {
  const words = (said[ref] || []).slice().sort((a, b) => b.n - a.n), best = words.find((x) => x.ask), mine = byRef[ref] || [];
  const title = ((w.PLACES || {})[ref] || [''])[0], o = { ask: bare(ownAsk(ref) || (best && best.ask) || marketAsk(ref, title) || Ask.q(ref, null).ask) };
  const also = [...new Map(words.flatMap((x) => (x === best ? [] : [x.ask]).concat(x.also)).filter((x) => x && !INVITE.test(x) && same(x) !== same(o.ask)).map((x) => [same(x), x])).values()].slice(0, 3);
  all[ref] = distinct(mine);
  if (also.length) o.also = also;
  if (mine.length) { o.n = all[ref]; const src = sources(mine); if (src.length) q2[ref] = src; }
  q[ref] = o;
});

// ---------------------------------------------------------------- the lists of each job family and round
const jobs = {}, of = {};
// { ref: number of reports } of some rows.
function count(list) { const by = {}, n = {}; list.forEach((r) => { (by[r.ref] = by[r.ref] || []).push(r); }); Object.keys(by).forEach((r) => { n[r] = distinct(by[r]); }); return n; }
// What recruiters ask: by question, the reports, and the job families that they come from.
const inCalls = rows.filter((r) => r.kind === 'recruiter'), calls = count(inCalls), wide = {};
inCalls.forEach((r) => { (wide[r.ref] = wide[r.ref] || new Set()); r.fams.forEach((j) => wide[r.ref].add(j)); });
families.forEach((fam) => {
  const mine = rows.filter((r) => r.fams.indexOf(fam) >= 0), total = count(mine);
  jobs[fam] = {}; of[fam] = {};
  KINDS.forEach((kind) => {
    const here = mine.filter((r) => r.kind === kind), n = count(here), R = SP.ranked(fam, kind, null), more = R.more.map((id) => Ask.topic(id).id), sheet = more.concat(R.less.map((id) => Ask.topic(id).id)), order = {};
    sheet.flatMap((id) => { const t = Ask.topic(id); return t.core.concat(t.extra); }).forEach((r, i) => { if (!(r in order)) order[r] = i; });
    // Asked as often: first the topics that matter most for this round on the study sheets, then the other topics on them, then the rest.
    const near = (r) => { const t = Ask.topicOf(r); return more.indexOf(t) >= 0 ? 0 : sheet.indexOf(t) >= 0 ? 1 : 2; }, rank = (r) => (r in order ? order[r] : 1e6);
    const tie = (a, b) => near(a) - near(b) || (total[b] || 0) - (total[a] || 0) || all[b] - all[a] || rank(a) - rank(b) || (a < b ? -1 : 1);
    // Several reports of one employer on a topic that matters less for this round, such as its own product, count once.
    Object.keys(n).forEach((r) => { if (n[r] > 1 && near(r) && new Set(here.filter((x) => x.ref === r).map(maker)).size === 1) n[r] = 1; });
    const list = Object.keys(n).sort((a, b) => n[b] - n[a] || tie(a, b)).map((r) => [r, n[r]]);
    const other = Object.keys(total).filter((r) => !n[r] && sheet.indexOf(Ask.topicOf(r)) >= 0).sort((a, b) => total[b] - total[a] || tie(a, b)).map((r) => [r, 0, total[r]]);
    // First calls are alike for all jobs: what most families are asked comes first.
    const first = kind === 'recruiter' ? Object.keys(calls).filter((r) => !total[r] && sheet.indexOf(Ask.topicOf(r)) >= 0).sort((a, b) => wide[b].size - wide[a].size || calls[b] - calls[a] || tie(a, b)).map((r) => [r, 0, 0]) : [];
    if (list.length || other.length || first.length) jobs[fam][kind] = list.concat(other, first);
    of[fam][kind] = distinct(every.filter((r) => r.kind === kind && r.fams.indexOf(fam) >= 0));
  });
});

// ---------------------------------------------------------------- the files with the short items of each topic
const more = {};
from.forEach((f, x) => {
  if (x.same) return;
  [].concat(x.at || []).join(' ').split(/\s+/).filter(Boolean).forEach((id) => { const t = Ask.topic(id); if (t) (more[t.id] = more[t.id] || new Set()).add(f); else problems.push(f + ': no topic ' + id); });
});
Object.keys(more).forEach((id) => {
  const guides = [...more[id]].map((f) => /interview\/([a-z]+)-/.exec(f)[1]);
  more[id] = w.DATA_FILES.interview.filter((f) => more[id].has(f) || guides.some((g) => f === 'data/interview/' + g + '-sources.js')).map((f) => f.slice('data/interview/'.length, -3)).join(' ');
});

// ---------------------------------------------------------------- the files
// Many questions name the same page: each page is written once.
const src = [], placed = {};
Object.keys(q2).sort().forEach((r) => { q2[r] = q2[r].map((x) => { const k = x.join(' '); if (!(k in placed)) { placed[k] = src.length; src.push(x); } return placed[k]; }); });
const lines = (o) => Object.keys(o).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(o[k])).join(',\n');
const made = banks.map((b) => b.made || b.date || '').concat('2026-12-23').sort().pop();
const top = '// Written by tools/build-asked.mjs from ' + distinct(every) + ' reports in ' + banks.length + ' question banks. Do not edit it by hand.\n', size = (f) => Math.round(fs.statSync(f).size / 1024) + ' KB';
// In one step each, because a page may read them at any time.
const write = (f, text) => { fs.writeFileSync(f + '.new', text); fs.renameSync(f + '.new', f); };
write(OUT2, top + 'window.ASKED_SRC = { src: [\n' + src.map((x) => JSON.stringify(x)).join(',\n') + '\n], q: {\n' + lines(q2) + '\n} };\n');
write(OUT, top +
  'window.ASKED = { made: ' + JSON.stringify(made) + ', q: {\n' + lines(q) + '\n}, jobs: {\n' + lines(jobs) + '\n}, of: {\n' + lines(of) + '\n}' + (Object.keys(more).length ? ', more: {\n' + lines(more) + '\n}' : '') + ' };\n');
console.log(refs.length + ' questions, ' + Object.keys(byRef).length + ' of them reported, ' + distinct(every) + ' reports with ' + every.length + ' rows in ' + banks.length + ' banks, ' + size(OUT) + ' and ' + size(OUT2) + ' for the sources');
if (!process.argv[3]) {
  const F = path.join(SITE, 'data', 'files.js'), old = fs.readFileSync(F, 'utf8'), now = old.replace(/"asked": \[[^\]]*\]/, '"asked": [\n    "data/asked.js",\n    "data/asked-src.js"\n  ]');
  if (now !== old) write(F, now);
}
if (banks.length < before) console.log('Look out: the file before this run came from ' + before + ' banks. Is a bank missing in ' + DIR + '?');
if (problems.length) console.log(problems.length + ' problems:\n' + problems.slice(0, 40).join('\n'));
