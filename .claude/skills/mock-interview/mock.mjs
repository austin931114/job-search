#!/usr/bin/env node
// Mock interview by voice, for the mock-interview skill (SKILL.md next to this file).
// It loads the site's own scripts, so a round has the questions of the site's plan in the same order (Ask.plan in site/ask.js),
// and each rating goes to the site's answer log in the site's own form. The answer stays closed until the learner has answered.
// Answers go to the log file named by --log or ANSWERS_FILE when one is set (and no --server or MOCK_SERVER is), else to
// POST /api/answers of a running serve.js, else to private/answers.jsonl, which .gitignore keeps out of git.
// The note of a rating goes along, and each interview has a name (run), so the site shows it with its notes under Review, History.
// Node 18 or later, no packages.
//
//   node mock.mjs find <words>             ids of job families, employer cards and topics that match the words
//   node mock.mjs start [choice] [options] choose the questions, say where the ratings go, and show the first question
//   node mock.mjs next                     show the next question
//   node mock.mjs facts                    a task only: the facts for Claude, who plays the customer
//   node mock.mjs followup [--empty]       after the answer: the key points and what an interviewer asks next.
//                                          --empty: there was no answer, so the 30-second answer comes too
//   node mock.mjs rate <ref> got|again [--points 1,3 or none] [--note "..."]   save the rating
//   node mock.mjs status | end             where the interview is | the summary, and what to repeat
//
// Choice: --job aws-support --round recruiter|tech|final   --card <employer card id> --round tech   --topic dns,tls
//         --again (the questions rated Not yet; with --job or --card only those of that round)
// Options: --minutes 20   --set 2 (begin at that set of the plan)   --no-task   --server http://localhost:8080   --log FILE
//          --dry-run (save nothing)   --session FILE
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resets } from '../../../tools/resets.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..', '..', '..'), SITE = path.join(ROOT, 'site');
const { clean } = createRequire(import.meta.url)(path.join(ROOT, 'serve.js')); // checks an entry of the answer log
const say = (...x) => console.log(...x);
function fail(msg) { say('ERROR: ' + msg); process.exit(1); }

// ------------------------------------------------------------------ arguments
const FLAGS = ['again', 'empty', 'dry-run', 'no-task'], KNOWN = FLAGS.concat('job', 'round', 'card', 'topic', 'minutes', 'set', 'server', 'log', 'session', 'points', 'note');
const argv = process.argv.slice(2), cmd = argv[0] || 'help', opt = { _: [] };
for (let i = 1; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith('--')) { opt._.push(a); continue; }
  const k = a.slice(2);
  if (!KNOWN.includes(k)) fail('No option ' + a + '. The options stand at the top of mock.mjs.');
  if (FLAGS.includes(k)) { opt[k] = true; continue; }
  if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) fail(a + ' needs a value.');
  opt[k] = argv[++i];
}
const SESSION = opt.session || process.env.MOCK_SESSION || path.join(os.tmpdir(), 'mock-interview', crypto.createHash('sha1').update(ROOT).digest('hex').slice(0, 10) + '.json');

// ------------------------------------------------------------------ the site's scripts, with a stand-in for the browser (as in tests/ask-test.js)
function site() {
  const box = {};
  const node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {}, insertBefore() {}, removeChild() {} });
  const head = node(), w = {
    console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {},
    location: { protocol: 'file:', search: '', pathname: '/site/mock.html', hash: '', href: 'file:///site/mock.html' },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head, body: node(), documentElement: node(), title: '', readyState: 'complete' }
  };
  w.window = w;
  vm.createContext(w);
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
  head.appendChild = (s) => { if (!s || !s.src) return; if (!fs.existsSync(path.join(SITE, s.src))) { if (s.onerror) s.onerror(); return; } run(s.src); if (s.onload) s.onload(); };
  ['data/files.js', 'common.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js'].forEach(run);
  let on = false;
  w.Ask.ready(() => { on = true; });
  if (!on || !w.Ask) fail('The scripts of the site did not start. Run: node tests/ask-test.js');
  if (opt.card) { const f = path.join('data', 'card', path.basename(opt.card) + '.js'); if (fs.existsSync(path.join(SITE, f))) run(f); }
  return w;
}
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };
function plain(h) {
  return String(h || '').replace(/<sup class="cite">[\s\S]*?<\/sup>/g, '').replace(/<\/(p|li|h\d|pre|tr|div)>|<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
    .replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (a, k) => ENT[k]).replace(/[ \t]+/g, ' ').replace(/ *\n\s*/g, '\n').trim();
}
const many = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

// ------------------------------------------------------------------ the answer log
function where(f) { const r = path.relative(ROOT, f); return r && !r.startsWith('..') && !path.isAbsolute(r) ? r : f; }
function writable(f) {
  try {
    if (fs.existsSync(f)) { fs.accessSync(f, fs.constants.W_OK); return fs.statSync(f).isFile(); }
    let d = path.dirname(f); while (!fs.existsSync(d) && d !== path.dirname(d)) d = path.dirname(d);
    fs.accessSync(d, fs.constants.W_OK); return fs.statSync(d).isDirectory();
  } catch (e) { return false; }
}
async function target() {
  const named = opt.log || process.env.ANSWERS_FILE, asked = opt.server || process.env.MOCK_SERVER, server = String(asked || 'http://localhost:8080').replace(/\/+$/, '');
  const t = { server, kind: 'none', file: '', why: '' };
  if (opt['dry-run']) { t.why = 'this is a dry run'; return t; }
  if (asked || !named) {
    try { if ((await fetch(server + '/api/answers', { method: 'HEAD', signal: AbortSignal.timeout(1500) })).ok) { t.kind = 'server'; return t; } } catch (e) { /* no server */ }
    if (asked) { t.why = 'no server answers on ' + server; return t; }
  }
  let ignored = false;
  try { ignored = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8').split(/\r?\n/).some((l) => l.trim() === 'private/'); } catch (e) { /* none */ }
  if (!named && !ignored) { t.why = 'no server answers and private/ is not in .gitignore'; return t; }
  const f = named ? path.resolve(named) : path.join(ROOT, 'private', 'answers.jsonl');
  if (!writable(f)) { t.why = where(f) + ' cannot be written'; return t; }
  t.kind = 'file'; t.file = f;
  return t;
}
async function readLog(t) {
  let text = '';
  try { text = t.kind === 'server' ? await (await fetch(t.server + '/api/answers', { cache: 'no-store', signal: AbortSignal.timeout(5000) })).text() : t.file ? fs.readFileSync(t.file, 'utf8') : ''; } catch (e) { /* no log yet */ }
  return text.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
}
// Gives '' when the entry is saved, else the reason why not.
async function send(t, entry) {
  if (t.kind === 'none') return t.why;
  const line = clean(JSON.parse(JSON.stringify(entry)));
  if (!line) return 'serve.js does not accept a field of this rating';
  try {
    if (t.kind === 'file') { fs.mkdirSync(path.dirname(t.file), { recursive: true }); fs.appendFileSync(t.file, JSON.stringify(line) + '\n'); return ''; }
    const r = await fetch(t.server + '/api/answers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(line), signal: AbortSignal.timeout(5000) });
    return r.ok ? '' : 'the server said ' + r.status + ' ' + (await r.text()).slice(0, 200);
  } catch (e) { return e.message; }
}

// ------------------------------------------------------------------ the session file
function load() { let s = null; try { s = JSON.parse(fs.readFileSync(SESSION, 'utf8')); } catch (e) { /* none */ } if (!s) fail('No mock interview is running. Run: start'); return s; }
function save(s) { fs.mkdirSync(path.dirname(SESSION), { recursive: true }); fs.writeFileSync(SESSION, JSON.stringify(s, null, 1)); }

// ------------------------------------------------------------------ choosing the questions
const ROUNDS = { recruiter: 'recruiter', screen: 'recruiter', call: 'recruiter', test: 'test', tech: 'tech', technical: 'tech', final: 'final', loop: 'final', manager: 'final' };
// Topics where the answer is a story of the learner's own work, and topics where it is a talk through a case.
const OWN = ['project', 'stories', 'lp', 'leader', 'limit', 'model-worked'], TALK = ['bizcase', 'sc-case', 'ops-case'];
const TASK_MIN = 6, EACH = 3; // minutes, with the follow-up and the feedback
function kindOf(W, ref) {
  const id = W.Ask.topicOf(ref), t = W.Ask.topic(id);
  if (W.Ask.case(ref)) return 'find the cause';
  return OWN.includes(id) ? 'own story' : TALK.includes(id) || /^(System and solution design|Working with customers)$/.test(t ? t.group : '') ? 'case' : 'technical';
}
function closest(all, word) {
  const w = String(word).toLowerCase().split(/[\s-]+/).filter((x) => x.length > 1);
  return all.map((x) => [x, w.filter((y) => (x[0] + ' ' + x[1]).toLowerCase().includes(y)).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 8).map((x) => x[0][0] + ' (' + x[0][1] + ')');
}
const jobsOf = (W) => W.StudyMap.jobs().map((j) => [j.id, j.name]);
const cardsOf = (W) => (W.CARDS || []).map((c) => [c.id, c.employer + ', ' + c.title]);
const topicsOf = (W) => [].concat(...W.SUBJECTS.map((g) => g.list.map((s) => [s.id, s.name])));
const hint = (l, all) => (l.length ? ' Closest: ' + l.join('; ') : all || '');

function choose(W) {
  const A = W.Ask, minutes = Number(opt.minutes || 20), out = { minutes, note: [] };
  if (!(minutes >= 5 && minutes <= 120)) fail('--minutes takes a number from 5 to 120.');
  if (opt.card && opt.job) fail('Give --job or --card, not both.');
  if (opt.topic && (opt.card || opt.job || opt.again)) fail('--topic stands alone, without --job, --card or --again.');
  let o = null, refs = [], tasks = [], P = null;
  if (opt.job || opt.card) {
    if (opt.job && !jobsOf(W).some((x) => x[0] === opt.job)) fail('No job family "' + opt.job + '".' + hint(closest(jobsOf(W), opt.job), ' Job families: ' + jobsOf(W).map((x) => x[0]).join(', ')));
    if (opt.card && !cardsOf(W).some((x) => x[0] === opt.card)) fail('No employer card "' + opt.card + '".' + hint(closest(cardsOf(W), opt.card)));
    const kind = ROUNDS[String(opt.round || 'tech').toLowerCase()];
    if (!kind) fail('No round "' + opt.round + '". Rounds: recruiter, tech, final.');
    if (kind === 'test') fail('An online test is not spoken. Use the voice-quiz skill for it.');
    o = Object.assign({ kind, time: 'all' }, opt.card ? { card: opt.card } : { job: opt.job });
    P = A.plan(o);
    if (!P || !P.sets.length) fail('This round has no questions yet.');
    out.label = P.name + ', ' + P.kindName;
    out.round = kind;
  }
  const mine = P ? [].concat(...P.sets.map((s) => s.refs)) : [];
  if (opt.again) {
    const every = P ? mine : [].concat(...topicsOf(W).map((x) => { const t = A.topic(x[0]); return t ? t.core.concat(t.extra, t.cases.filter((r) => A.case(r).kind === 'fault')) : []; }));
    refs = every.filter((r, i) => every.indexOf(r) === i && A.state(r) === 'again');
    const n = (r) => (A.q(r, null) || { n: 0 }).n;
    if (!P) refs.sort((a, b) => n(b) - n(a));
    if (!refs.length) fail('No question is rated Not yet' + (P ? ' in this round' : '') + '. Start a round with --job, --card or --topic.');
    out.label = 'Questions rated Not yet' + (P ? ', ' + out.label : '');
    refs = refs.slice(0, Math.max(1, Math.floor(minutes / EACH)));
  } else {
    let room = minutes;
    if (opt.topic) {
      const ids = String(opt.topic).split(',').filter(Boolean), ts = ids.map((id) => A.topic(id) || fail('No topic "' + id + '".' + hint(closest(topicsOf(W), id))));
      out.label = ts.map((t) => t.name).join(' and ');
      refs = [].concat(...ts.map((t) => t.core), ...ts.map((t) => t.extra));
      tasks = [].concat(...ts.map((t) => t.cases));
    } else {
      // The plan of the site goes on at the first set that is not finished: here that is the first one with a question not rated Got it.
      const from = opt.set ? Number(opt.set) : ((P.sets.find((s) => s.refs.some((r) => A.state(r) !== 'got')) || P.sets[0]).num);
      if (!P.sets[from - 1]) fail('This plan has sets 1 to ' + P.sets.length + '.');
      out.set = from;
      refs = [].concat(...P.sets.slice(from - 1).map((s) => s.refs));
      const near = refs.slice(0, 15).map(A.topicOf), all = mine.map(A.topicOf);
      tasks = [].concat(...near.concat(all).filter((x, i, a) => a.indexOf(x) === i).map((id) => A.topic(id).cases));
    }
    // One "find the cause" task in a technical round and in a topic that has one: first the ones not rated Got it, then those
    // whose steps hold facts to give.
    if (!opt['no-task'] && minutes >= 15 && (opt.topic || out.round === 'tech')) {
      A.load(tasks.slice(0, 60), () => {});
      const f = tasks.filter((r) => { const c = A.case(r); return c && c.kind === 'fault' && c.loaded; }), facts = (r) => A.case(r).steps.some((x) => x.tells), done = (r) => A.state(r) === 'got';
      out.task = f.find((r) => !done(r) && facts(r)) || f.find((r) => !done(r)) || f[0] || '';
      if (out.task) room -= TASK_MIN; else if (out.round === 'tech') out.note.push('No "find the cause" task fits this round.');
    }
    refs = refs.slice(0, Math.max(opt.topic ? 1 : 2, Math.floor(room / EACH)));
    // Every round has one question about the learner's own work: the first one of the plan, in place of the last question.
    if (P && !refs.some((r) => kindOf(W, r) === 'own story')) {
      const own = mine.filter((r) => kindOf(W, r) === 'own story'), any = ['project', 'stories'].map(A.topic).filter(Boolean).map((t) => t.core[0]);
      const r = own.find((x) => A.state(x) !== 'got') || own[0] || any[0];
      if (r) refs[refs.length - 1] = r;
    }
  }
  out.o = o;
  out.queue = refs.map((ref) => ({ ref, kind: kindOf(W, ref) }));
  // The task comes in the middle, as in a real round.
  if (out.task) out.queue.splice(Math.ceil(out.queue.length / 2), 0, { ref: out.task, kind: 'find the cause' });
  return out;
}

// ------------------------------------------------------------------ showing a question
function show(W, s) {
  const it = s.queue[s.idx], A = W.Ask;
  if (!it) { say('That was the last question. Run: end'); return; }
  const left = s.minutes - (Date.now() - s.startedAt) / 60000;
  A.load([it.ref], () => {});
  say('Question ' + (s.idx + 1) + ' of ' + s.queue.length + ', ' + it.kind + ', ref ' + it.ref + (left > 0 ? ', ' + Math.round(left) + ' minutes left' : ', the time is over'));
  if (it.kind === 'find the cause') {
    const c = A.case(it.ref);
    say('YOU ARE THE CUSTOMER. SAY ONLY THIS:\n' + plain(c.says || c.title));
    if (c.example) say('ON THE SCREEN (say what it shows, only when asked):\n' + plain(c.example));
    say('Then run: facts');
  } else say('ASK, THEN WAIT FOR THE ANSWER:\n' + A.q(it.ref, s.o || null).ask);
  if (!s.shownAt) s.shownAt = Date.now();
  save(s);
}
function now(s) { const it = s.queue[s.idx]; if (!it) fail('No question is waiting. Run: end'); return it; }

// ------------------------------------------------------------------ the commands
async function start() {
  const W = site();
  if (!opt.job && !opt.card && !opt.topic && !opt.again) fail('Choose --job, --card, --topic or --again. To look for an id, run: find <words>');
  const t = await target();
  const log = await readLog(t), at = await resets(t.kind === 'server' ? { server: t.server } : { file: t.file });
  // A set or a plan that started again on the site: older answers don't count.
  W.Prep.update((x) => { x.resetAt = at; });
  W.Ask.useLog(log);
  const c = choose(W), s = { v: 1, target: t, run: Date.now().toString(36) + crypto.randomBytes(3).toString('hex'), startedAt: Date.now(), idx: 0, results: [], role: (c.o && (W.StudyMap.job((c.o.card ? W.StudyPlan.card(c.o.card) : c.o).job || '') || {}).role) || 'all', ...c };
  if (t.kind === 'none') say('RATINGS ARE NOT SAVED: ' + t.why + '. TELL THE OWNER THIS BEFORE THE FIRST QUESTION.');
  say('Mock interview: ' + s.label + (s.set ? ', from set ' + s.set : '') + '. ' + many(s.queue.length, 'question') + ', about ' + s.minutes + ' minutes.');
  if (t.kind !== 'none') say('Ratings go to ' + (t.kind === 'server' ? t.server : where(t.file)) + '.');
  s.note.forEach((n) => say(n));
  say('');
  show(W, s);
}
function next() {
  const s = load(), it = s.queue[s.idx];
  if (it && s.opened) fail('Question ' + it.ref + ' has no rating yet. Run: rate ' + it.ref + ' got, or again');
  show(site(), s);
}
function facts() {
  const s = load(), it = now(s), W = site();
  if (it.kind !== 'find the cause') fail('This is a question, not a task. After the answer, run: followup');
  W.Ask.load([it.ref], () => {});
  const c = W.Ask.case(it.ref);
  say('FOR YOU ONLY. Give a fact when it is asked for, one at a time. Never say the cause.');
  c.steps.forEach((x, i) => say((i + 1) + '. Check: ' + [x.do, x.cmd, x.code].map(plain).filter(Boolean).join(' ') + (x.tells ? '\n   What it tells: ' + plain(x.tells) : '')));
  say('Cause and fix: ' + plain(c.fix));
  say('Pick the one result of each check that fits this cause, and keep to it. When they name a cause, or give up, run: followup');
}
function followup() {
  const s = load(), it = now(s), W = site(), A = W.Ask;
  A.load([it.ref], () => {});
  s.opened = true; if (opt.empty) s.empty = true;
  save(s);
  say('FOR YOU ONLY. Do not read it out.');
  if (it.kind === 'find the cause') {
    const c = A.case(it.ref);
    say('KEY POINTS (the checks, in a good order):');
    c.steps.forEach((x, i) => say((i + 1) + '. ' + plain(x.do)));
    say('CAUSE AND FIX: ' + plain(c.fix));
    if (c.tell) say('WHAT TO TELL THE CUSTOMER: ' + plain(c.tell));
  } else {
    const q = A.q(it.ref, s.o || null);
    say('KEY POINTS:');
    q.points.forEach((p, i) => say((i + 1) + '. ' + plain(p)));
    if (q.trap.length) say(q.trapName.toUpperCase() + ': ' + q.trap.map(plain).join(' '));
    say('30-SECOND ANSWER' + (s.empty ? ' (say it in your own words, then have them say it back)' : ' (for your better sentence)') + ': ' + plain(q.short));
    if (!s.empty && q.next.length) { say('INTERVIEWERS ASK NEXT (take one only when it hits the weakest point):'); q.next.slice(0, 4).forEach((x) => say('- ' + plain(x.q) + ' ... ' + plain(x.a))); }
  }
  if (s.empty) say('There was no answer, so ask no follow-up. Then run: rate ' + it.ref + ' again');
  else say('Ask ONE follow-up on the weakest point. After the feedback, run: rate ' + it.ref + ' got or again, with --points');
}
async function rate() {
  const s = load(), it = now(s), ref = opt._[0], r = String(opt._[1] || '').toLowerCase();
  if (ref !== it.ref) fail('The question now is ' + it.ref + (ref ? ', not ' + ref : '') + '.');
  if (r !== 'got' && r !== 'again') fail('Rate it got or again.');
  if (!s.opened) fail('The answer was not checked yet. Run: followup, or followup --empty when there was no answer.');
  if (r === 'got' && s.empty) fail('There was no answer, so it cannot be got. Run: rate ' + ref + ' again');
  const W = site(), A = W.Ask;
  A.load([ref], () => {});
  const task = it.kind === 'find the cause', pts = task ? A.case(ref).steps.map((x) => plain(x.do)) : A.q(ref, null).points.map(plain);
  let said = s.empty ? [] : null;
  if (opt.points && !s.empty) {
    said = opt.points === 'none' ? [] : opt.points.split(',').map((x) => Number(x) - 1).filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b);
    if (said.some((x) => !Number.isInteger(x) || !pts[x])) fail('--points takes numbers from 1 to ' + pts.length + ', or none.');
  }
  if (r === 'got' && said && said.length * 2 < pts.length && !task) fail('Got it needs at least half of the ' + pts.length + ' key points. Rate it again, or correct --points.');
  const secs = Math.min(3600, Math.round((Date.now() - s.shownAt) / 1000)), good = r === 'got' ? 1 : 0;
  const base = { v: 1, uid: Date.now().toString(36) + crypto.randomBytes(6).toString('hex'), at: new Date().toISOString(), dev: 'mockinterview', role: s.role, mode: 'voice', run: s.run, secs };
  // One line of at most 600 characters, as serve.js takes it. An empty one is left out.
  if (opt.note) base.note = opt.note.replace(/[\u0000-\u001f\u007f]+/g, ' ').slice(0, 600);
  // The same two forms that Ask.rate saves.
  const why = await send(s.target, Object.assign(base, task ? { kind: 'scen', id: ref, type: 'fault', topic: A.topicOf(ref), got: good, max: 1, rate: good ? 'got' : 'missed' }
    : { kind: 'say', id: A.keyOf(ref), rate: good ? 'got' : 'missed', of: said ? pts.length : undefined, pts: said || undefined }));
  s.results.push({ ref, kind: it.kind, r, title: plain(task ? A.case(ref).title : A.q(ref, s.o || null).ask), note: opt.note || '', missed: said ? pts.filter((p, i) => !said.includes(i)) : [], saved: !why });
  s.idx++; delete s.opened; delete s.empty; delete s.shownAt;
  save(s);
  say(why ? 'NOT SAVED: ' + why + '. Tell the owner.' : 'Saved: ' + (good ? 'Got it.' : 'Not yet. It comes back on the site.'));
  say(s.idx < s.queue.length ? 'Run: next' : 'That was the last question. Run: end');
}
function status() {
  const s = load();
  say(s.label + '. ' + s.results.length + ' of ' + s.queue.length + ' done, ' + s.results.filter((x) => x.r === 'got').length + ' Got it.' + (s.opened ? ' The question now waits for a rating.' : ''));
}
function end() {
  const s = load(), got = s.results.filter((x) => x.r === 'got'), again = s.results.filter((x) => x.r === 'again'), W = site(), A = W.Ask, page = s.target.server + '/site/';
  say('Done: ' + s.label + '. ' + got.length + ' of ' + s.results.length + ' Got it, ' + many(s.queue.length - s.results.length, 'question') + ' not asked.');
  if (got.length) { say('WENT WELL:'); got.forEach((x) => say('- ' + x.title + (x.note ? ' Note: ' + x.note : ''))); }
  if (again.length) {
    say('TO REPEAT (name at most three, the first ones):');
    again.slice(0, 3).forEach((x) => say('- ' + x.title + (x.note ? ' Note: ' + x.note : '') + (x.missed.length ? ' Missing: ' + x.missed.slice(0, 2).join(' / ') : '')));
    if (again.length > 3) say('Also rated Not yet: ' + again.slice(3).map((x) => x.title).join(' '));
    say('NEXT STEP: say these again in a mock interview with --again, or on the site: ' + page + A.href.mock({ again: true }));
  } else if (s.results.length) say('NEXT STEP: ' + (s.o ? 'the next questions of the plan: ' + page + A.href.plan(s.o) : 'another topic, or a full round.'));
  const lost = s.results.filter((x) => !x.saved).length;
  if (lost) say('WARNING: ' + many(lost, 'rating') + ' NOT saved, so the site does not know ' + (lost === 1 ? 'it' : 'them') + '. Tell the owner.');
  fs.rmSync(SESSION, { force: true });
}
function find() {
  const W = site(), w = opt._.join(' ');
  [['Job families', jobsOf], ['Employer cards', cardsOf], ['Topics', topicsOf]].forEach(([n, f]) => { const l = closest(f(W), w); if (l.length) say(n + ': ' + l.join('; ')); });
}
const run = { start, next, facts, followup, rate, status, end, find }[cmd];
if (!run) { say(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n')); process.exit(cmd === 'help' ? 0 : 1); }
await run();
