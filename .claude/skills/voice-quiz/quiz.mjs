#!/usr/bin/env node
// Voice quiz over the practice site's question bank, for the voice-quiz skill (SKILL.md next to this file).
// It picks questions the way the site does, prints one at a time without its answer, grades the letter the learner
// says, and records each answer in the site's answer log, spoken ones too, so the lists and the plans of the site update.
// Answers go to the log file named by --log or ANSWERS_FILE when one is set (and no --server or QUIZ_SERVER is), else to
// POST /api/answers of a running serve.js, else to private/answers.jsonl, which .gitignore keeps out of git.
// Node 18 or later, no packages.
//
//   node quiz.mjs find <words>                 subject, job and topic ids that match the words
//   node quiz.mjs start [choice] [options]     choose the questions and show the first one
//   node quiz.mjs answer <letters> [--sure | --unsure | --guess]   grade it and show the feedback
//   node quiz.mjs recall-missed                the free answer before the options was wrong: count it as missed
//   node quiz.mjs next                         record the last answer and show the next question
//   node quiz.mjs skip                         go on without an answer
//   node quiz.mjs status | end                 the score so far | record, then the summary and what comes back when
//   node quiz.mjs talk [choice]                spoken answers: interview guide questions with model answers
//   node quiz.mjs model                        the model answer and its key points, after the learner has spoken
//   node quiz.mjs rate got|partly|missed [--points 1,3]   how it compared, with the key points said (or none); then next
//
// Choice: --subjects dns,tls  --topics networking  --job aws-support [--round deploy]  --card <employer card id>
//         [--card-round case; or --round when there is no --job]  --ids a,b  (talk: --guide network)
//         Choices add up: --card X --job Y mixes two interviews in one quiz.
//         --missed (talk too)  --due  --new  --imp more  --count 10 (or all)  --no-exhibits
// Options: --role support  --interview 2026-12-25T14:00 (short schedule)  --server http://localhost:8080
//          --log FILE  --dry-run (record nothing)  --session FILE
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resets, counted } from '../../../tools/resets.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const SITE = path.join(ROOT, 'site');
const need = createRequire(import.meta.url);
const Learn = need(path.join(SITE, 'learn', 'review.js'));
const { clean } = need(path.join(ROOT, 'serve.js')); // checks an entry of the answer log and keeps only its known fields
const ROLES = ['support', 'pm', 'analyst', 'solutions', 'data-ai', 'dc-capacity', 'dc-tech', 'devops', 'bi-ae', 'all'];
const LETTERS = 'ABCDEFGHIJ';

// ------------------------------------------------------------------ arguments
const argv = process.argv.slice(2), cmd = argv[0] || 'help', opt = { _: [] };
for (let i = 1; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) {
    const k = a.slice(2), v = argv[i + 1];
    if (v === undefined || v.startsWith('--')) opt[k] = true; else { opt[k] = v; i++; }
  } else opt._.push(a);
}
const SESSION = opt.session || process.env.QUIZ_SESSION ||
  path.join(os.tmpdir(), 'voice-quiz', crypto.createHash('sha1').update(ROOT).digest('hex').slice(0, 10) + '.json');

function fail(msg) { console.log('ERROR: ' + msg); process.exit(1); }
function list(v) { return v && v !== true ? String(v).split(/[\s,]+/).filter(Boolean) : []; }
function many(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

// ------------------------------------------------------------------ data, loaded the way a page loads it
function loadData() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const files = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(SITE, 'data', 'files.js'), 'utf8'), files);
  const F = files.window.DATA_FILES, problems = [];
  for (const f of [].concat(F.base, F.map, F.plan || [], F.questions)) {
    try { vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f }); }
    catch (e) { problems.push(f + ': ' + e.message); }
  }
  const W = ctx.window, Q = W.QUESTIONS || [], byId = {};
  Q.forEach((q) => { byId[q.id] = q; });
  const subjects = {};
  (W.SUBJECTS || []).forEach((g) => (g.list || []).forEach((s) => { subjects[s.id] = Object.assign({ group: g.name }, s); }));
  const topics = {};
  (W.TOPIC_LIST || []).forEach((t) => { topics[t.id] = t.name; });
  return { Q, byId, subjects, topics, paths: W.PATHS || { jobs: [] }, picks: W.PICKS || {}, cards: W.CARDS || [], ctx, problems };
}
// An employer card (data/cards.js) and its text (data/card/<id>.js): its job family and the subjects it says to study,
// "study first" first, then the More important ones and the rest, in the card's order. With a round of its job family,
// only the card's subjects in that round (or the round's own, when the card names none of them).
function cardRound() {
  const r = (opt['card-round'] && opt['card-round'] !== true) ? opt['card-round'] : (!opt.job && opt.round && opt.round !== true) ? opt.round : '';
  return r ? String(r) : '';
}
function cardSubjects(D, id, round) {
  const c = D.cards.find((x) => x.id === id);
  if (!c) fail('No employer card "' + id + '". Run: find <employer>');
  try { vm.runInContext(fs.readFileSync(path.join(SITE, 'data', 'card', c.id + '.js'), 'utf8'), D.ctx); } catch (e) { /* no text: the job family alone */ }
  const text = (D.ctx.window.CARD || {})[c.id] || {}, job = D.paths.jobs.find((j) => j.id === c.job) || null;
  let ids = [].concat(text.first || []);
  (text.study || []).filter((e) => e.tier === 'more').forEach((e) => { ids = ids.concat(e.ids || []); });
  (text.study || []).filter((e) => e.tier !== 'more').forEach((e) => { ids = ids.concat(e.ids || []); });
  let roundName = '';
  if (round) {
    if (!job) fail('The card "' + id + '" has no job family, so it has no rounds.');
    const r = roundsOf(D, job).find((x) => x.id === round);
    if (!r) fail('No round "' + round + '" in ' + job.id + '. Rounds: ' + roundsOf(D, job).map((x) => x.id).join(', '));
    const inRound = (r.more || []).concat(r.less || []).map(itemId), both = ids.filter((x) => inRound.indexOf(x) >= 0);
    ids = both.length ? both : inRound;
    roundName = r.name;
  }
  if (!ids.length && job) roundsOf(D, job).forEach((r) => { ids = ids.concat((r.more || []).map(itemId)); });
  ids = ids.filter((x, i, a) => D.picks[x] && a.indexOf(x) === i);
  return { card: c, job, ids, label: c.employer + ', ' + c.title + (roundName ? ': ' + roundName : '') };
}
function subjectQuestions(D, sid) { return ((D.picks[sid] || {}).q || '').split(/\s+/).filter((id) => D.byId[id]); }
function itemId(x) { return Array.isArray(x) ? x[0] : x; }
function roundsOf(D, job) {
  return (job.rounds || []).map((r) => {
    const k = r.kind && D.paths.kinds && D.paths.kinds[r.kind];
    if (!k) return r;
    const m = Object.assign({}, k, r);
    m.more = (r.more || []).concat(k.more || []); m.less = (r.less || []).concat(k.less || []);
    m.id = r.id || r.kind; m.name = r.name || k.name;
    return m;
  });
}
function subjectOf(D, qid) {
  for (const sid of Object.keys(D.picks)) if (subjectQuestions(D, sid).indexOf(qid) >= 0) return sid;
  return null;
}
function plain(s) { return String(s == null ? '' : s).replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/<[^>]+>/g, ''); }

// ------------------------------------------------------------------ the answer log: server first, then the file
const SERVER = String((opt.server !== true && opt.server) || process.env.QUIZ_SERVER || 'http://localhost:8080').replace(/\/+$/, '');
// A log file named on purpose wins over the default server, so a test run never reaches the owner's running site.
const SERVER_SET = !!((opt.server && opt.server !== true) || process.env.QUIZ_SERVER);
// A path inside the repository relative to it, any other one in full.
function where(f) { const r = path.relative(ROOT, f); return r && !r.startsWith('..') && !path.isAbsolute(r) ? r : f; }
// Full addresses of a site page: this computer first, then this computer's Wi-Fi addresses for an iPad.
function pageLinks(server, rel) {
  const out = [server + '/site/' + rel];
  let u = null; try { u = new URL(server); } catch (e) { /* not an address */ }
  if (u && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(u.hostname)) {
    Object.values(os.networkInterfaces()).forEach((l) => (l || []).forEach((a) => {
      if ((a.family === 'IPv4' || a.family === 4) && !a.internal && !a.address.startsWith('169.254.')) out.push(u.protocol + '//' + a.address + (u.port ? ':' + u.port : '') + '/site/' + rel);
    }));
  }
  return out;
}
function printLinks(server, rel) {
  const l = pageLinks(server, rel);
  console.log('On this computer: ' + l[0]);
  l.slice(1).forEach((x) => console.log('On the iPad (same Wi-Fi, while serve.js runs): ' + x));
}
// A question's importance tag. With role all, the tag only when every role agrees (impFor), or the highest one (impBest).
function impFor(q, role) {
  const m = q.imp || {};
  if (role !== 'all') return m[role] || '';
  const v = Object.values(m).filter((x, i, a) => a.indexOf(x) === i);
  return v.length === 1 ? v[0] : '';
}
function impBest(q, role) {
  const m = q.imp || {};
  if (role !== 'all') return m[role] || '';
  const v = Object.values(m);
  return ['more', 'less', 'skip'].filter((x) => v.indexOf(x) >= 0)[0] || '';
}
function cut(t, n) { t = plain(t); if (t.length <= n) return t; const s = t.slice(0, n); return s.slice(0, Math.max(s.lastIndexOf(' '), n - 20)) + '...'; }
async function serverUp(server) {
  try {
    const r = await fetch(server + '/api/answers', { method: 'HEAD', signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch (e) { return false; }
}
function logFile(s) {
  const f = s.log || process.env.ANSWERS_FILE;
  if (f) return path.resolve(f);
  // Same rule as serve.js: write to private/ only while .gitignore keeps it out of the public repository.
  let ignored = false;
  try { ignored = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8').split(/\r?\n/).some((l) => l.trim() === 'private/'); } catch (e) { /* none */ }
  return ignored ? path.join(ROOT, 'private', 'answers.jsonl') : null;
}
async function readLog(s) {
  let text = '';
  if (s.target === 'server') {
    try { const r = await fetch(s.server + '/api/answers', { cache: 'no-store', signal: AbortSignal.timeout(5000) }); if (r.ok) text = await r.text(); } catch (e) { /* none */ }
  } else if (s.file) { try { text = fs.readFileSync(s.file, 'utf8'); } catch (e) { /* no log yet */ } }
  // A set or a plan that started again on the site: older answers don't count.
  const log = text.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
  return counted(log, await resets(s.target === 'server' ? { server: s.server } : { file: s.file }), SITE);
}
// Where the answers of a session go: sets s.server, s.dryRun, s.log, s.target ('server' or 'file') and s.file.
async function setTarget(s) {
  s.server = SERVER; s.dryRun = !!opt['dry-run']; s.log = opt.log && opt.log !== true ? String(opt.log) : '';
  s.target = !SERVER_SET && (s.log || process.env.ANSWERS_FILE) ? 'file' : (await serverUp(SERVER)) ? 'server' : 'file';
  s.file = s.target === 'file' ? logFile(s) : null;
}
function targetText(s) {
  return s.dryRun ? 'not recorded (dry run)' : s.target === 'server' ? 'sent to ' + s.server + '/api/answers' : s.file ? 'written to ' + where(s.file) : 'NOT recorded (no server, no log file)';
}
async function send(s, entry) {
  if (s.dryRun) return 'not recorded (dry run)';
  const line = clean(JSON.parse(JSON.stringify(entry))); // without the fields that are undefined
  if (!line) return 'NOT recorded: serve.js does not accept a field of this answer';
  if (s.target === 'server') {
    try {
      const r = await fetch(s.server + '/api/answers', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(line), signal: AbortSignal.timeout(5000) });
      if (r.ok) return 'recorded on the server';
      return 'NOT recorded: the server said ' + r.status + ' ' + (await r.text()).slice(0, 200) +
        (r.status === 400 ? ' It was started before serve.js was last changed: stop it and start it again.' : '');
    } catch (e) { return 'NOT recorded: the server did not answer (' + e.message + ')'; }
  }
  if (!s.file) return 'NOT recorded: no server answers and private/ is not in .gitignore';
  fs.mkdirSync(path.dirname(s.file), { recursive: true });
  fs.appendFileSync(s.file, JSON.stringify(line) + '\n');
  return 'recorded in ' + where(s.file);
}

// ------------------------------------------------------------------ session file (outside the repository)
function load() { try { return JSON.parse(fs.readFileSync(SESSION, 'utf8')); } catch (e) { return null; } }
function save(s) { fs.mkdirSync(path.dirname(SESSION), { recursive: true }); fs.writeFileSync(SESSION, JSON.stringify(s, null, 1)); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function uid() { return Date.now().toString(36) + crypto.randomBytes(6).toString('hex'); }

async function flush(s) {
  if (!s.staged) return '';
  const st = s.staged; s.staged = null;
  const how = await send(s, st.entry);
  s.results.push({ id: st.entry.id, ok: st.entry.ok, guess: !!st.entry.guess, conf: st.entry.conf || '', repeat: !!st.entry.repeat, chosen: st.entry.chosen, how });
  save(s);
  return how;
}

// ------------------------------------------------------------------ printing a question
function showQuestion(D, s) {
  const item = s.queue[s.idx];
  if (!item) { console.log('No more questions. Run: end'); return; }
  const q = D.byId[item.id];
  if (!q) { console.log('Question ' + item.id + ' is no longer in the bank. Run: skip'); return; }
  const firsts = s.queue.filter((x) => !x.repeat).length, reps = s.queue.filter((x) => x.repeat).length;
  const sub = item.subject && D.subjects[item.subject] ? D.subjects[item.subject].name : '';
  const imp = impFor(q, s.role);
  console.log((item.repeat ? 'Again, missed question ' + s.queue.slice(0, s.idx + 1).filter((x) => x.repeat).length + ' of ' + reps : 'Question ' + (s.idx + 1) + ' of ' + firsts) +
    ' [id ' + q.id + ']' + (sub ? ', subject: ' + sub : '') + ', topic: ' + (D.topics[q.t] || q.t) + (imp ? ', ' + (imp === 'more' ? 'More important' : imp === 'less' ? 'Less important' : 'Can skip') : '') + '.');
  console.log('');
  console.log('ASK FIRST, WITHOUT THE OPTIONS:');
  console.log(plain(q.q));
  if (q.x) { console.log(''); console.log('EXHIBIT (read it out, or describe it if it is long):'); console.log(plain(q.x)); }
  console.log('');
  console.log(q.a.length > 1 ? 'THEN THE OPTIONS (select all that apply: ' + q.a.length + ' answers):' : 'THEN THE OPTIONS (one answer):');
  item.order.forEach((idx, pos) => console.log(LETTERS[pos] + '. ' + plain(q.o[idx])));
  item.shownAt = Date.now();
  save(s);
}

// ------------------------------------------------------------------ choosing the questions
async function start() {
  const D = loadData();
  if (D.problems.length) console.log('Note: some data files did not load: ' + D.problems.join('; '));
  let role = opt.role && opt.role !== true ? String(opt.role) : '';
  const pool = [], seen = {}, subjectFor = {};
  // grp: which choice brought the question (the job, the card, the subjects, the topics or the ids). With more than one
  // choice, the count is shared out between them, so two interviews get a fair half each.
  let grp = 'all';
  const groupOf = {};
  function add(id, sid) { if (D.byId[id] && !seen[id]) { seen[id] = true; pool.push(id); groupOf[id] = grp; if (sid) subjectFor[id] = sid; } }
  const ids = list(opt.ids), sids = list(opt.subjects), tids = list(opt.topics);
  let label = [];
  if (opt.job) {
    const job = D.paths.jobs.find((j) => j.id === opt.job);
    if (!job) fail('No job family "' + opt.job + '". Run: find ' + opt.job);
    role = role || job.role || 'all';
    let rounds = roundsOf(D, job);
    if (opt.round) { rounds = rounds.filter((r) => r.id === opt.round); if (!rounds.length) fail('No round "' + opt.round + '" in ' + job.id + '. Rounds: ' + roundsOf(D, job).map((r) => r.id).join(', ')); }
    // More important subjects of every chosen round first, then the Less important ones.
    grp = 'job';
    rounds.forEach((r) => (r.more || []).forEach((x) => subjectQuestions(D, itemId(x)).forEach((id) => add(id, itemId(x)))));
    rounds.forEach((r) => (r.less || []).forEach((x) => subjectQuestions(D, itemId(x)).forEach((id) => add(id, itemId(x)))));
    label.push(job.name + (opt.round ? ': ' + rounds[0].name : ''));
  }
  if (opt.card && opt.card !== true) {
    const C = cardSubjects(D, String(opt.card), cardRound());
    const cardRole = (C.job && C.job.role) || 'all';
    // Two interviews of different roles in one quiz: no single role's tags fit every question.
    role = opt.role && opt.role !== true ? role : !role ? cardRole : role === cardRole ? role : 'all';
    grp = 'card';
    C.ids.forEach((sid) => subjectQuestions(D, sid).forEach((id) => add(id, sid)));
    label.push(C.label);
  }
  grp = 'subjects';
  sids.forEach((sid) => { if (!D.picks[sid]) fail('No subject "' + sid + '". Run: find ' + sid); subjectQuestions(D, sid).forEach((id) => add(id, sid)); label.push(D.subjects[sid] ? D.subjects[sid].name : sid); });
  grp = 'topics';
  if (tids.length) { D.Q.forEach((q) => { if ((q.topics || [q.t]).some((t) => tids.indexOf(t) >= 0)) add(q.id); }); label.push('topics ' + tids.join(', ')); }
  grp = 'ids';
  ids.forEach((id) => add(id));
  if (!pool.length && !ids.length && !sids.length && !tids.length && !opt.job && !opt.card) {
    D.Q.forEach((q) => { if (!role || role === 'all' || (q.roles || []).indexOf(role) >= 0) add(q.id); });
    label.push(role && role !== 'all' ? 'every question of the role ' + role : 'every question');
  }
  if (!pool.length) fail('No questions match that choice.');
  role = role || 'all';
  if (ROLES.indexOf(role) < 0) fail('Unknown role "' + role + '". Roles: ' + ROLES.join(', '));

  const s = { root: ROOT, role, label: label.join(' + '),
    interviewAt: opt.interview ? new Date(String(opt.interview)).getTime() : 0, startedAt: Date.now(), idx: 0, queue: [], results: [], staged: null };
  if (opt.interview && !s.interviewAt) fail('Cannot read the interview time "' + opt.interview + '". Write it like 2026-12-25T14:00.');
  await setTarget(s);

  // States from the shared log, with the same rules as the pages (site/learn/review.js).
  const log = await readLog(s);
  const st = Learn.states(log, { ids: D.byId, now: Date.now(), interviewAt: s.interviewAt || undefined });
  let chosen = pool.filter((id) => !(opt['no-exhibits'] && D.byId[id].x));
  // --imp more with role all keeps a question that any role tags More important.
  if (opt.imp && opt.imp !== true) chosen = chosen.filter((id) => { const m = D.byId[id].imp || {}; return role === 'all' ? Object.values(m).indexOf(String(opt.imp)) >= 0 : m[role] === String(opt.imp); });
  const L = Learn.lists(st, chosen);
  const redo = Learn.redo(st, chosen, { interviewAt: s.interviewAt || undefined });
  if (opt.missed || opt.due || opt.new) {
    const want = {};
    if (opt.missed) L.missed.forEach((id) => { want[id] = true; });
    if (opt.due) (s.interviewAt ? L.short : L.due).forEach((id) => { want[id] = true; });
    if (opt.new) L.unseen.forEach((id) => { want[id] = true; });
    chosen = redo.concat(chosen).filter((id, i, a) => want[id] && a.indexOf(id) === i);
  } else {
    // Missed and due first, then new questions (More important first), then the rest.
    const rank = (id) => { const t = impBest(D.byId[id], role); return t === 'more' ? 0 : t === 'less' ? 2 : t === 'skip' ? 3 : 1; };
    const fresh = L.unseen.slice().sort((a, b) => rank(a) - rank(b));
    const rest = L.learning.concat(L.mastered).filter((id) => redo.indexOf(id) < 0);
    chosen = redo.concat(fresh, shuffle(rest)).filter((id, i, a) => a.indexOf(id) === i && chosen.indexOf(id) >= 0);
  }
  const count = opt.count === 'all' ? chosen.length : Math.max(1, parseInt(opt.count, 10) || 10);
  // Take turns between the choices, each in its own order (missed and due first), then cut to the count.
  chosen = Learn.interleave(chosen, (id) => groupOf[id] || 'all').slice(0, count);
  if (!chosen.length) fail('Nothing to ask: ' + (opt.missed || opt.due ? 'no missed or due questions in that choice.' : 'every question was filtered out.'));
  // Mix the subjects, so that each answer starts with telling which subject it belongs to.
  chosen = Learn.interleave(chosen, (id) => subjectFor[id] || D.byId[id].t);
  s.queue = chosen.map((id) => ({ id, subject: subjectFor[id] || null, from: groupOf[id] || 'all', order: shuffle(D.byId[id].o.map((_, i) => i)), repeat: false }));
  save(s);
  const counts = { missed: 0, due: 0, unseen: 0, other: 0 };
  chosen.forEach((id) => { const x = st[id]; if (!x || !x.n) counts.unseen++; else if (x.status === 'missed') counts.missed++; else if (x.due || (x.short && x.short.due)) counts.due++; else counts.other++; });
  console.log('Quiz: ' + s.label + '. ' + many(chosen.length, 'question') + ': ' + counts.missed + ' missed before, ' + counts.due + ' due again, ' + counts.unseen + ' new' + (counts.other ? ', ' + counts.other + ' seen and right' : '') + '.');
  console.log('A miss or a guess comes back once at the end, so the quiz can run longer than ' + chosen.length + '. Run end to stop at any time.');
  console.log('Answers: ' + targetText(s) + '. Role: ' + role + (role === 'all' ? ' (name one with --role to see its tags)' : '') + '.' +
    (s.interviewAt ? ' Interview: ' + new Date(s.interviewAt).toString().slice(0, 21) + (Learn.isShortNotice(s.interviewAt) ? ' (short schedule on).' : ' (more than 48 hours away: day schedule).') : ''));
  console.log('');
  showQuestion(D, s);
}

// ------------------------------------------------------------------ grading
function parseLetters(words, n) {
  const out = [];
  String(words.join(' ')).toUpperCase().replace(/OPTION|ANSWER|AND|THE/g, ' ').split(/[\s,;/]+/).filter(Boolean).forEach((w) => {
    if (/^[A-J]$/.test(w)) out.push(LETTERS.indexOf(w));
    else if (/^[1-9]$/.test(w)) out.push(Number(w) - 1);
    else if (/^[A-J]+$/.test(w)) w.split('').forEach((c) => out.push(LETTERS.indexOf(c)));
  });
  return out.filter((p, i, a) => p >= 0 && p < n && a.indexOf(p) === i);
}
async function answer() {
  const s = load(); if (!s) fail('No quiz is running. Run: start');
  if (s.kind === 'talk') fail('This is a spoken-answer drill: run model, then rate.');
  const D = loadData(), item = s.queue[s.idx];
  if (!item) fail('No question is waiting. Run: end');
  if (item.answered) fail('This question is already answered. Run: next');
  await flush(s);
  const q = D.byId[item.id];
  const pos = parseLetters(opt._, item.order.length);
  if (!pos.length) fail('Give the letter of the answer, such as: answer B (or: answer A C for two).');
  const picked = pos.map((p) => item.order[p]);
  const right = q.a.slice().sort().join(',') === picked.slice().sort().join(',');
  const conf = opt.sure ? 'sure' : opt.unsure ? 'unsure' : opt.guess ? 'guess' : '';
  const guess = conf === 'guess';
  const secs = item.shownAt ? Math.min(1e6, Math.round((Date.now() - item.shownAt) / 100) / 10) : undefined;
  const entry = { v: 1, uid: uid(), at: new Date().toISOString(), dev: 'voicequiz', role: s.role, kind: 'quiz', id: q.id, topic: q.t,
    chosen: picked, ok: right, guess, mode: 'voice', secs, repeat: item.repeat ? true : undefined, conf: conf || undefined };
  s.staged = { idx: s.idx, entry };
  item.answered = true;
  // A miss, or a lucky guess, comes back once at the end of this quiz, like on the quiz page.
  if ((!right || guess) && !item.repeat) s.queue.push({ id: q.id, subject: item.subject, order: shuffle(item.order), repeat: true });
  save(s);
  const L = (i) => LETTERS[item.order.indexOf(i)];
  const W = q.w || [];
  const back = item.repeat ? 'It stays on your redo list.' : 'It comes back at the end.';
  console.log(right ? (guess ? 'RIGHT, but it counts as missed because it was a guess. ' + back : conf === 'sure' ? 'RIGHT, and you were sure.' : 'RIGHT.')
    : (conf === 'sure' ? 'WRONG, although you were sure. Read this one twice. ' + back : 'WRONG. ' + back));
  console.log('Answer: ' + q.a.map((i) => L(i) + '. ' + plain(q.o[i])).join(' / '));
  console.log('Why: ' + plain(q.e));
  const mine = picked.filter((i) => q.a.indexOf(i) < 0 && W[i]);
  if (mine.length) console.log(mine.map((i) => 'Why ' + L(i) + ' is wrong: ' + plain(W[i])).join(' | '));
  const missedRight = q.a.filter((i) => picked.indexOf(i) < 0);
  if (q.a.length > 1 && missedRight.length && right === false) console.log('You left out: ' + missedRight.map((i) => L(i) + '. ' + plain(q.o[i])).join(' / '));
  const others = item.order.filter((i) => q.a.indexOf(i) < 0 && picked.indexOf(i) < 0 && W[i]);
  if (others.length) console.log('The other options, only if asked: ' + others.map((i) => L(i) + ': ' + plain(W[i])).join(' | '));
  if (q.s) console.log('Source: ' + q.s);
  const firsts = s.queue.filter((x) => !x.repeat).length, reps = s.queue.filter((x) => x.repeat).length;
  console.log('Progress: ' + (item.repeat ? 'missed question ' + s.queue.slice(0, s.idx + 1).filter((x) => x.repeat).length + ' of ' + reps + ' asked again'
    : (s.idx + 1) + ' of ' + many(firsts, 'question') + (reps ? ', then ' + reps + ' missed to ask again' : '')) + '. The answer is recorded when you run next, skip or end.');
}
async function recallMissed() {
  const s = load(); if (!s || !s.staged) fail('No answer is waiting to be recorded.');
  const e = s.staged.entry;
  if (e.guess) { console.log('Already counted as missed: it was a guess, so it comes back at the end and stays on the redo list.'); return; }
  e.guess = true; e.conf = 'guess';
  const item = s.queue[s.staged.idx];
  if (e.ok && item && !item.repeat && !s.queue.slice(s.staged.idx + 1).some((x) => x.id === e.id && x.repeat)) s.queue.push({ id: e.id, subject: item.subject, order: shuffle(item.order), repeat: true });
  save(s);
  console.log('Counted as missed: the answer from memory did not hold, so it comes back at the end and stays on the redo list.');
}
async function next() {
  const s = load(); if (!s) fail('No quiz is running. Run: start');
  if (s.kind === 'talk') {
    const it = s.queue[s.idx];
    if (it && !it.rated) fail('Rate the spoken answer first: rate got, rate partly or rate missed (or skip).');
    s.idx++; save(s); console.log(''); return showTalk(s);
  }
  const item = s.queue[s.idx];
  if (item && !item.answered) fail('This question has no answer yet. Run answer with a letter, or skip.');
  const how = await flush(s);
  if (how) console.log('Last answer ' + how + '.');
  s.idx++; save(s);
  if (s.idx >= s.queue.length) { console.log('That was the last question. Run: end'); return; }
  console.log('');
  showQuestion(loadData(), s);
}
async function skip() {
  const s = load(); if (!s) fail('No quiz is running. Run: start');
  if (s.kind === 'talk') { s.idx++; save(s); console.log('Skipped.'); console.log(''); return showTalk(s); }
  const how = await flush(s);
  if (how) console.log('Last answer ' + how + '.');
  if (s.idx < s.queue.length) { s.idx++; save(s); }
  console.log('Skipped, nothing recorded for it.');
  if (s.idx < s.queue.length) { console.log(''); showQuestion(loadData(), s); } else console.log('That was the last question. Run: end');
}
function score(s) {
  const firsts = s.results.filter((r) => !r.repeat);
  return { n: firsts.length, right: firsts.filter((r) => r.ok && !r.guess).length, firsts };
}
async function status() {
  const s = load(); if (!s) { console.log('No quiz is running.'); return; }
  if (s.kind === 'talk') { const f = s.results.filter((r) => !r.again); console.log(f.length + ' spoken, ' + f.filter((r) => r.rated === 'got').length + ' fully, ' + Math.max(0, s.queue.length - s.idx) + ' still to ask.'); return; }
  const c = score(s);
  console.log('Quiz: ' + s.label + '. ' + c.n + ' answered, ' + c.right + ' right without guessing, ' + Math.max(0, s.queue.length - s.idx) + ' still to ask.' + (s.staged ? ' One answer waits to be recorded.' : ''));
  // Feedback corrects a wrong idea, but it does little where there is no idea yet (Hattie and Timperley 2007).
  if (c.n >= 6 && c.right * 2 < c.n) {
    const subs = s.queue.map((x) => x.subject).filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 3);
    console.log('Fewer than half right: offer to go through the subject first, then come back.' + (subs.length ? ' To read: ' + subs.map((x) => pageLinks(s.server || SERVER, 'learn.html?topic=' + x)[0]).join(' ') : ''));
  }
}
async function end() {
  const s = load(); if (!s) { console.log('No quiz is running.'); return; }
  if (s.kind === 'talk') return endTalk(s);
  const how = await flush(s);
  if (how) console.log('Last answer ' + how + '.');
  const D = loadData(), c = score(s);
  const missed = c.firsts.filter((r) => !r.ok || r.guess), sureWrong = c.firsts.filter((r) => !r.ok && r.conf === 'sure');
  const notSent = s.results.filter((r) => /^NOT/.test(r.how));
  console.log('Done: ' + s.label + '. ' + c.right + ' of ' + c.n + ' right without guessing.');
  if (sureWrong.length) {
    console.log('Wrong although sure (have them say the right answer back once more):');
    sureWrong.forEach((r) => {
      const q = D.byId[r.id]; if (!q) return;
      const said = (r.chosen || []).filter((i) => q.a.indexOf(i) < 0).map((i) => '"' + cut(q.o[i], 90) + '"').join(' and ');
      console.log('- ' + r.id + ': the answer is ' + q.a.map((i) => '"' + cut(q.o[i], 110) + '"').join(' and ') + (said ? ', not ' + said : '') + '.');
    });
  }
  if (missed.length) console.log('To answer again: ' + missed.map((r) => r.id).join(', '));
  // When they come back, by the same rules as the site.
  const log = await readLog(s);
  const st = Learn.states(log, { ids: D.byId, interviewAt: s.interviewAt || undefined });
  const ids = c.firsts.map((r) => r.id);
  if (s.interviewAt && Learn.isShortNotice(s.interviewAt)) {
    const times = ids.map((id) => st[id] && st[id].short).filter((x) => x && x.nextDue).map((x) => x.nextDue).sort((a, b) => a - b);
    console.log(times.length ? 'Short schedule: the first of these comes back at ' + new Date(times[0]).toTimeString().slice(0, 5) + ', the last at ' + new Date(times[times.length - 1]).toTimeString().slice(0, 5) + '. Run the quiz with --due --interview ' + new Date(s.interviewAt).toISOString().slice(0, 16) + ' then.'
      : 'Short schedule: nothing from this quiz comes back before the final review.');
  } else if (missed.length) console.log('The missed ones stay in the quick quiz "The ones I missed" (practice.html) until you answer them right in a later session.');
  if (missed.length) { console.log('To redo them on the quiz page:'); printLinks(s.server || SERVER, 'quiz.html?ids=' + missed.map((r) => r.id).join(',') + '&start=1'); }
  if (notSent.length) console.log('WARNING: ' + notSent.length + ' answers were not recorded: ' + notSent[0].how);
  fs.rmSync(SESSION, { force: true });
}

// ------------------------------------------------------------------ talk: spoken answers from the interview guides
// A topic's main question (q) with its model answer (a), then up to two of the follow-ups an interviewer asks next
// (next), the way a round goes. --with practice adds the guide's short practice questions. Each rating goes to the answer
// log under the key the site uses (site/plan.js saidKeys), so an answer rated partly or missed comes back in the review of a
// plan, and here with --missed.
function loadGuides() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const files = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(SITE, 'data', 'files.js'), 'utf8'), files);
  for (const f of files.window.DATA_FILES.interview || []) {
    try { vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f }); } catch (e) { /* a file in the middle of an edit */ }
  }
  return ctx.window.INTERVIEW || {};
}
function spoken(t) { return plain(String(t || '').replace(/\s*\[\[[^\]]*\]\]/g, '')); }
function sourcesOf(G, t) {
  const keys = [];
  String(t || '').replace(/\[\[([^\]]*)\]\]/g, (m, k) => { k.split(/\s+/).forEach((x) => { if (x && keys.indexOf(x) < 0) keys.push(x); }); return m; });
  return keys.map((k) => (G.sources || {})[k]).filter(Boolean).map((x) => x.u);
}
async function talk() {
  const D = loadData(), I = loadGuides(), want = {}, guides = list(opt.guide);
  function addTopic(g, tid) { if (I[g] && (I[g].topics || []).some((t) => t.id === tid)) want[g + '#' + tid] = true; }
  function addSubject(sid) {
    const sub = D.subjects[sid]; if (!sub) fail('No subject "' + sid + '". Run: find ' + sid);
    String(sub.read || '').concat(' ', sub.also || '').split(/\s+/).filter((r) => r.indexOf('#') > 0).forEach((r) => { const [g, tid] = r.split('#'); addTopic(g, tid); });
  }
  list(opt.subjects).forEach(addSubject);
  if (opt.card && opt.card !== true) {
    const C = cardSubjects(D, String(opt.card), cardRound());
    C.ids.forEach(addSubject);
    // A card whose subjects have no interview guide topics: the guides its job family reviews.
    if (!Object.keys(want).length && C.job) roundsOf(D, C.job).forEach((r) => (r.review || []).forEach((g) => { if (I[g]) guides.push(g); }));
  }
  if (opt.job) {
    const job = D.paths.jobs.find((j) => j.id === opt.job);
    if (!job) fail('No job family "' + opt.job + '". Run: find ' + opt.job);
    let rounds = roundsOf(D, job);
    if (opt.round) rounds = rounds.filter((r) => r.id === opt.round);
    rounds.forEach((r) => { (r.more || []).concat(r.less || []).forEach((x) => { if (D.subjects[itemId(x)]) addSubject(itemId(x)); }); (r.review || []).forEach((g) => { if (I[g]) guides.push(g); }); });
  }
  guides.forEach((g) => { if (!I[g]) fail('No interview guide "' + g + '". Guides: ' + Object.keys(I).join(', ')); (I[g].topics || []).forEach((t) => addTopic(g, t.id)); });
  if (!Object.keys(want).length) fail('No interview questions for that choice. Name a guide with --guide (' + Object.keys(I).join(', ') + ').');
  const imp = opt.imp && opt.imp !== true ? String(opt.imp) : '';
  let topics = Object.keys(want).map((k) => { const [g, tid] = k.split('#'); return { g, say: g + '#t-' + tid, t: I[g].topics.find((x) => x.id === tid) }; })
    .filter((x) => x.t && x.t.q && x.t.a && (!imp || x.t.imp === imp));
  const job = opt.job && D.paths.jobs.find((j) => j.id === opt.job);
  const s = { kind: 'talk', root: ROOT, role: opt.role && opt.role !== true ? String(opt.role) : (job && job.role) || 'all', idx: 0, queue: [], results: [], startedAt: Date.now() };
  if (ROLES.indexOf(s.role) < 0) fail('Unknown role "' + s.role + '". Roles: ' + ROLES.join(', '));
  await setTarget(s);
  // The ones rated partly or missed the last time first, then the More important ones.
  const again = {};
  Learn.saidAgain(Learn.said(await readLog(s))).forEach((k) => { again[k.replace(/:next$/, '')] = true; });
  if (opt.missed) { topics = topics.filter((x) => again[x.say]); if (!topics.length) fail('Nothing to say again: no spoken answer in that choice was rated partly or missed the last time.'); }
  const rank = (x) => (again[x.say] ? 0 : x.t.imp === 'more' ? 1 : x.t.imp === 'less' ? 2 : 3);
  topics = topics.sort((a, b) => rank(a) - rank(b));
  const count = opt.count === 'all' ? 1e9 : Math.max(1, parseInt(opt.count, 10) || 5);
  const queue = s.queue;
  // say: the key of the rating in the answer log. A practice question has none: the site does not rate those.
  topics.slice(0, count).forEach((x) => {
    queue.push({ g: x.g, id: x.t.id, kind: 'topic', say: x.say, points: x.t.points, title: x.t.title, imp: x.t.imp, q: x.t.q, a: x.t.a });
    (x.t.next || []).slice(0, 2).forEach((n, i) => queue.push({ g: x.g, id: x.t.id + ':next' + (i + 1), kind: 'follow-up', say: x.say + ':next', title: x.t.title, imp: x.t.imp, q: n.q, a: n.a }));
  });
  if (opt.with === 'practice') {
    const gs = Object.keys(want).map((k) => k.split('#')[0]).filter((g, i, a) => a.indexOf(g) === i);
    gs.forEach((g) => (I[g].practice || []).filter((p) => !imp || p.imp === imp).slice(0, count).forEach((p, i) => queue.push({ g, id: 'practice' + i, kind: 'practice', title: 'Practice, ' + (p.level || ''), imp: p.imp, q: p.q, a: p.a })));
  }
  const asked = topics.slice(0, count), back = asked.filter((x) => again[x.say]).length;
  s.label = asked.map((x) => x.t.title).slice(0, 4).join(', ') + (asked.length > 4 ? ' and more' : '');
  save(s);
  console.log('Spoken answers: ' + many(queue.length, 'question') + ' on ' + s.label + '.' + (back ? ' ' + many(back, 'topic') + ' to say again from before, first.' : ''));
  console.log('Ratings: ' + targetText(s) + '.');
  console.log('');
  showTalk(s);
}
function showTalk(s) {
  const it = s.queue[s.idx];
  if (!it) { console.log('No more questions. Run: end'); return; }
  console.log((it.kind === 'topic' ? 'Question ' : it.kind === 'follow-up' ? 'Follow-up ' : 'Practice ') + (s.idx + 1) + ' of ' + s.queue.length + ' [' + it.g + ', ' + it.title + (it.imp === 'more' ? ', More important' : '') + '].');
  console.log('ASK, AND LET THEM ANSWER OUT LOUD BEFORE ANYTHING ELSE:');
  console.log(spoken(it.q));
  it.shownAt = Date.now(); save(s);
}
function model() {
  const s = load(); if (!s || s.kind !== 'talk') fail('No spoken-answer drill is running. Run: talk');
  const it = s.queue[s.idx]; if (!it) fail('No question is waiting. Run: end');
  const I = loadGuides(), G = I[it.g] || {};
  // The key points of the site when the topic has them (their numbers go to the log), else the sentences of the answer.
  const text = spoken(it.a), own = (it.points || []).map(spoken), points = own.length ? own : text.split(/(?<=[.!?])\s+(?=[A-Z0-9"`(])/).filter((x) => x.length > 2);
  console.log('MODEL ANSWER (compare, then say what was there and what was missing):');
  console.log(text);
  if (own.length || points.length > 2) { console.log(''); console.log('KEY POINTS:'); points.slice(0, own.length || 8).forEach((p, i) => console.log((i + 1) + '. ' + p)); }
  const src = sourcesOf(G, it.a);
  if (src.length) console.log('Sources: ' + src.join(' '));
  console.log('Then run: rate got | rate partly | rate missed' + (own.length ? ', with the points they said, such as --points 1,3 (or --points none)' : ''));
}
// One rating in the answer log, the way the pages write it. The site rates the follow-ups of a topic together, so here the
// lowest rating among them counts: a later, better one is not sent.
const LOW = { got: 0, partly: 1, missed: 2 };
async function logSay(s, it, r, said) {
  if (!it.say) return '';
  if (it.kind === 'follow-up' && !it.again) {
    s.low = s.low || {};
    if (s.low[it.say] && LOW[r] <= LOW[s.low[it.say]]) return '';
    s.low[it.say] = r;
  }
  return send(s, { v: 1, uid: uid(), at: new Date().toISOString(), dev: 'voicequiz', role: s.role, kind: 'say', id: it.say, rate: r, mode: 'voice',
    repeat: it.again ? true : undefined, of: said ? it.points.length : undefined, pts: said || undefined });
}
async function rate() {
  const s = load(); if (!s || s.kind !== 'talk') fail('No spoken-answer drill is running. Run: talk');
  const it = s.queue[s.idx]; if (!it) fail('No question is waiting. Run: end');
  const r = String(opt._[0] || '').toLowerCase();
  if (['got', 'partly', 'missed'].indexOf(r) < 0) fail('Rate it: got, partly or missed.');
  if (it.rated) fail('This answer is already rated (' + it.rated + '). Run: next');
  // The key points they said, by the numbers model printed; in the log, as on the site, from 0.
  let said = null;
  if (opt.points && (it.points || []).length) {
    said = opt.points === 'none' ? [] : list(opt.points).map((x) => Number(x) - 1).filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b);
    if (said.some((x) => !Number.isInteger(x) || x < 0 || x >= it.points.length)) fail('The key points of this answer have the numbers 1 to ' + it.points.length + ' (or: --points none).');
  }
  it.rated = r;
  if (r !== 'got' && !it.again) s.queue.push(Object.assign({}, it, { again: true, rated: undefined }));
  const how = await logSay(s, it, r, said);
  s.results.push({ id: it.g + '#' + it.id, title: it.title, q: it.q, rated: r, again: !!it.again, how });
  save(s);
  console.log((r === 'got' ? 'Got it.' : it.again ? 'It stays on the list to say again.' : 'It comes back at the end, to say again.') + (how ? ' The rating is ' + how + '.' : ''));
}
function endTalk(s) {
  const firsts = s.results.filter((r) => !r.again), weak = firsts.filter((r) => r.rated !== 'got'), notSent = s.results.filter((r) => /^NOT/.test(r.how || ''));
  console.log('Done: ' + firsts.filter((r) => r.rated === 'got').length + ' of ' + firsts.length + ' said fully.');
  if (weak.length) {
    console.log('Say these again later today:');
    weak.forEach((r) => console.log('- ' + spoken(r.q) + ' (' + r.rated + '; ' + pageLinks(SERVER, 'learn.html?q=' + encodeURIComponent(r.id.split(':')[0]))[0] + ')'));
    console.log('On the iPad, use the address serve.js prints instead of localhost.');
    if (!s.dryRun && !notSent.length) console.log('They also come back in the mock interviews of a plan (plan.html), and with talk --missed.');
  }
  if (notSent.length) console.log('WARNING: ' + many(notSent.length, 'rating') + (notSent.length === 1 ? ' was' : ' were') + ' not recorded: ' + notSent[0].how);
  fs.rmSync(SESSION, { force: true });
}

// ------------------------------------------------------------------ find ids by words
function find() {
  const D = loadData(), words = opt._.join(' ').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) fail('Give some words, such as: find dns');
  const hit = (s) => words.every((w) => String(s).toLowerCase().indexOf(w) >= 0);
  const subs = Object.values(D.subjects).filter((s) => hit(s.id + ' ' + s.name)).slice(0, 15);
  console.log('Subjects (--subjects): ' + (subs.length ? subs.map((s) => s.id + ' (' + s.name + ', ' + many(subjectQuestions(D, s.id).length, 'question') + ')').join('; ') : 'none'));
  const jobs = D.paths.jobs.filter((j) => hit(j.id + ' ' + j.name + ' ' + (j.short || '') + ' ' + (j.also || []).join(' ')) || (j.match && new RegExp(j.match, 'i').test(words.join(' '))));
  console.log('Job families (--job, --round): ' + (jobs.length ? jobs.map((j) => j.id + ' (' + j.name + '; rounds: ' + roundsOf(D, j).map((r) => r.id).join(', ') + ')').join('; ') : 'none'));
  const cards = D.cards.filter((c) => hit(c.id + ' ' + c.employer + ' ' + c.title)).slice(0, 10);
  console.log('Employer cards (--card, with --round of its job family): ' + (cards.length ? cards.map((c) => c.id + ' (' + c.employer + ', ' + c.title + '; job family ' + c.job + ')').join('; ') : 'none'));
  const tops = Object.keys(D.topics).filter((t) => hit(t + ' ' + D.topics[t]));
  console.log('Topics (--topics): ' + (tops.length ? tops.map((t) => t + ' (' + D.topics[t] + ')').join('; ') : 'none'));
}

const COMMANDS = { start, answer, 'recall-missed': recallMissed, next, skip, status, end, find, talk, model, rate };
if (!COMMANDS[cmd]) {
  const head = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1);
  console.log(head.slice(0, head.findIndex((l) => !l.startsWith('//'))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
} else {
  Promise.resolve(COMMANDS[cmd]()).catch((e) => fail(e.stack || e.message));
}
