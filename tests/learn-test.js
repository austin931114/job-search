// Tests site/learn/review.js, the review rules that the pages and the voice quiz share: missed, due and mastered from
// the answer log, the short schedule before an interview, the order of what to answer again, how sure the answers were,
// where a miss comes back in a quiz, the answers said out loud and the terms marked Not sure.
// Run from the repository root: node tests/learn-test.js
// The rules for missed, due and mastered are written down here a second time, in other code, and both get the same 4,000
// made-up answers. It touches no file and starts no server.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'site', 'learn', 'review.js');
const Learn = require(FILE);
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function attempt(name, fn) { try { fn(); } catch (e) { check(name, false, e.message); } }

const MIN = 60e3, H = 60 * MIN, D = 24 * H, NOW = new Date('2026-12-23T15:00:00').getTime();
let n = 0;
const e = (id, at, ok, extra) => Object.assign({ kind: 'quiz', id, at: new Date(at).toISOString(), ok, uid: 'u' + n++ }, extra || {});

// The rules a second time: Study next had them in its own script until 2026-12-23. q: { id }, answers: oldest first, without
// the repeats inside a quiz.
const RULES = { masteryDays: 2, schedule: [1, 3, 7] };
function reference(q, answers, qstats, today) {
  const start = (iso) => { const d = new Date(new Date(iso).getTime() - 4 * H); d.setHours(0, 0, 0, 0); return d.getTime(); }; // a study day starts at 4 AM
  const es = answers.filter((x) => x.id === q.id), days = {};
  let last = null, lastRightDay = 0;
  es.forEach((x) => { last = x; if (x.ok && !x.guess) { days[start(x.at)] = true; lastRightDay = Math.max(lastRightDay, start(x.at)); } });
  if (!es.length) { const o = qstats[q.id]; return { status: !o ? 'unseen' : o.last === 0 ? 'missed' : 'learning', old: !!o, due: false }; }
  const k = Object.keys(days).length, st = { old: false };
  st.status = !last.ok || last.guess ? 'missed' : k >= RULES.masteryDays ? 'mastered' : 'learning';
  const counts = st.status !== 'missed' && k >= 1 && k <= RULES.schedule.length, wait = counts ? RULES.schedule[k - 1] * D : 0;
  st.due = counts && today - lastRightDay >= wait;
  if (counts && !st.due) st.nextDue = lastRightDay + wait + 4 * H;
  return st;
}

attempt('it loads in a page as window.Learn, with the functions the pages call', () => {
  const win = {};
  vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), { window: win });
  const need = ['states', 'lists', 'redo', 'state', 'calibration', 'interleave', 'isShortNotice', 'tally', 'againAt', 'missedOn', 'said', 'saidAgain', 'termsAgain'];
  const missing = need.filter((f) => !win.Learn || typeof win.Learn[f] !== 'function');
  check('it loads in a page as window.Learn, with the functions the pages call', !missing.length, 'missing: ' + missing.join(', '));
});

attempt('the days schedule: mastered after 2 days, due after 1, 3 and 7 days', () => {
  check('the days schedule: mastered after 2 days, due after 1, 3 and 7 days', same(Learn.SETTINGS.days, RULES), JSON.stringify(Learn.SETTINGS.days));
});
attempt('every setting has a label for Study next', () => {
  const none = [].concat(...Object.keys(Learn.SETTINGS).map((g) => Object.keys(Learn.SETTINGS[g]).map((k) => g + '.' + k))).filter((k) => !Learn.LABELS[k]);
  check('every setting has a label for Study next', !none.length, none.join(', '));
});
attempt('no page has review rules of its own', () => {
  const site = path.join(ROOT, 'site'), own = fs.readdirSync(site).filter((f) => /\.(html|js)$/.test(f) && /masteryDays\s*:|schedule\s*:\s*\[/.test(fs.readFileSync(path.join(site, f), 'utf8')));
  check('no page has review rules of its own', !own.length, own.join(', '));
});

attempt('review.js and the rules above agree on 4,000 made-up answers', () => {
  const name = 'review.js and the rules above agree on 4,000 made-up answers';
  let seed = 54;
  const r = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ids = []; for (let i = 0; i < 300; i++) ids.push('q' + i);
  // Some questions are answered often over 3 weeks, others once or twice in the last day or two, so that every status
  // and the due dates come up. q280 to q299 get no answers, and q260 to q264 get repeats only.
  const span = ids.map(() => (0.05 + Math.pow(r(), 2) * 20) * D), log = [];
  for (let i = 0; i < 4000; i++) {
    const k = Math.floor(Math.pow(r(), 3) * 280), at = NOW - r() * span[k];
    log.push(e(ids[k], at, r() < 0.65, { guess: r() < 0.1, repeat: k >= 260 && k < 265 ? true : r() < 0.12 }));
    if (r() < 0.03) log.push(Object.assign(e(ids[k], at, true), { kind: 'scen' })); // other kinds are left out
  }
  log.sort((a, b) => new Date(a.at) - new Date(b.at)); // the order serve.js keeps them in
  const qstats = {}; for (let i = 270; i < 300; i++) qstats[ids[i]] = { n: 2, r: 1, last: r() < 0.5 ? 0 : 1, t: NOW - 30 * D };
  const known = {}; ids.forEach((id) => { known[id] = true; });
  const today = (() => { const d = new Date(NOW); d.setHours(0, 0, 0, 0); return d.getTime(); })();
  const quizLog = log.filter((x) => x.kind === 'quiz' && !x.repeat && known[x.id]);
  const L = Learn.states(log, { ids, qstats, now: NOW });
  const diff = [], count = {};
  ids.forEach((id) => {
    const a = reference({ id }, quizLog, qstats, today), b = L[id] || { status: 'unseen', due: false, nextDue: 0 };
    count[a.status] = (count[a.status] || 0) + 1; if (a.due) count.due = (count.due || 0) + 1;
    const pair = { status: [a.status, b.status], due: [!!a.due, !!b.due], nextDue: [a.nextDue || 0, b.nextDue || 0], old: [!!a.old, !!b.old] };
    const off = Object.keys(pair).filter((f) => pair[f][0] !== pair[f][1]);
    if (off.length) diff.push(id + ' ' + off.map((f) => f + ' ' + pair[f][0] + ' by the rules, ' + pair[f][1] + ' in review.js').join(', '));
  });
  const spread = ['missed', 'learning', 'mastered', 'unseen', 'due'].every((k) => count[k] > 0);
  check(name + ' (' + Object.keys(count).map((k) => k + ' ' + count[k]).join(', ') + ')', !diff.length && spread,
    diff.length ? diff.length + ' differ, such as ' + diff.slice(0, 3).join('; ') : 'not every status came up');
});

attempt('a repeat does not count, and a right guess is a miss', () => {
  const st = (es) => Learn.state(es, { now: NOW });
  check('a repeat does not count, and a right guess is a miss',
    st([e('a', NOW - H, false), e('a', NOW - H + MIN, true, { repeat: true })]).status === 'missed' &&
    st([e('a', NOW - H, true, { guess: true })]).status === 'missed' &&
    st([e('a', NOW - 3 * D, true), e('a', NOW - D, true)]).status === 'mastered');
});

attempt('short schedule: 10 minutes, 1 hour, 4 hours, done after 3 right, a last look, nothing after the interview', () => {
  const at = NOW + 20 * H, t0 = NOW - 30 * MIN, sh = (es, t) => Learn.state(es, { now: t, interviewAt: at }).short;
  const three = (id) => [e(id, t0, false), e(id, t0 + 8 * MIN, true), e(id, t0 + 70 * MIN, true), e(id, t0 + 6 * H, true)];
  const fin = sh(three('c'), at - 2 * H);
  const got = [
    sh([e('a', t0, false)], t0 + 5 * MIN).due === false,
    sh([e('a', t0, false)], t0 + 11 * MIN).due === true,
    sh([e('a', t0, false), e('a', t0 + 8 * MIN, true, { repeat: true })], t0 + 70 * MIN).due === true,
    sh(three('a'), t0 + 7 * H).done === true,
    sh([e('b', t0, true)], t0 + 3 * H).nextDue === t0 + 4 * H,
    fin.due === true && fin.final === true,
    sh([e('c', t0, false)], at + H).due === false
  ];
  check('short schedule: 10 minutes, 1 hour, 4 hours, done after 3 right, a last look, nothing after the interview',
    got.every(Boolean), 'failed steps: ' + got.map((g, i) => g ? null : i + 1).filter(Boolean).join(', '));
});

attempt('Got it on the first reading of an answer is not yet said from memory', () => {
  const at = NOW + 20 * H, t0 = NOW - 30 * MIN, sh = (es, t) => Learn.state(es, { now: t, interviewAt: at }).short, read = e('r', t0, true, { read: true }), said = (min) => e('r', t0 + min * MIN, true);
  const one = sh([read], t0 + H), two = sh([read, said(15)], t0 + H), three = sh([read, said(15), said(300)], t0 + 6 * H);
  check('Got it on the first reading of an answer is not yet said from memory',
    one.nextDue === t0 + 4 * H && !two.done && two.nextDue === t0 + 15 * MIN + 4 * H && three.done === true && Learn.state([read], { now: NOW }).status === 'learning',
    JSON.stringify([one, two, three]));
});

attempt('the last round: only for who asks for it, only for the questions of the plan, and once', () => {
  const at = NOW + 20 * H, old = ['a', 'b'].map((id) => [9, 8, 5, 2].map((d) => e(id, NOW - d * D, true))).flat(), opt = { now: NOW, interviewAt: at };
  const mine = (log) => Learn.states(log, Object.assign({ lastRound: (id) => id === 'a' }, opt)), st = mine(old), redo = (s) => Learn.redo(s, ['a', 'b'], opt);
  check('the last round: only for who asks for it, only for the questions of the plan, and once',
    same(redo(st), ['a']) && st.a.lastRound === true && !st.b.lastRound && same(redo(Learn.states(old, opt)), []) && same(redo(mine(old.concat([e('a', NOW - H, true)]))), []),
    JSON.stringify([redo(st), redo(Learn.states(old, opt)), redo(mine(old.concat([e('a', NOW - H, true)])))]));
});

attempt('lists and redo: sure-wrong first, then other misses, then what is due', () => {
  const at = NOW + 20 * H, log = [e('m1', NOW - H, false, { conf: 'sure' }), e('m2', NOW - H, false), e('k', NOW - 2 * D, true)];
  const st = Learn.states(log, { now: NOW, interviewAt: at }), ids = ['m2', 'm1', 'k', 'new'];
  const L = Learn.lists(st, ids);
  check('lists and redo: sure-wrong first, then other misses, then what is due',
    same(Object.keys(L), ['missed', 'learning', 'mastered', 'unseen', 'due', 'short']) && same(L.missed, ['m1', 'm2']) &&
    same(L.unseen, ['new']) && same(Learn.redo(st, ids, { now: NOW, interviewAt: at }), ['m1', 'm2', 'k']) &&
    same(Learn.redo(Learn.states(log, { now: NOW }), ids, { now: NOW }), ['m1', 'm2', 'k']),
    JSON.stringify(L));
});

attempt('calibration, the 48-hour window and interleaving', () => {
  const c = Learn.calibration([e('a', NOW, true, { conf: 'sure' }), e('b', NOW, false, { conf: 'sure' }), e('c', NOW, true, { guess: true }),
    e('d', NOW, true), e('d', NOW, true, { repeat: true })]);
  check('calibration, the 48-hour window and interleaving',
    c.sure.n === 2 && c.sure.right === 1 && c.guess.n === 1 && c.unmarked.n === 1 &&
    Learn.isShortNotice(NOW + 20 * H, NOW) && !Learn.isShortNotice(NOW + 50 * H, NOW) && !Learn.isShortNotice(NOW - H, NOW) &&
    same(Learn.interleave(['a1', 'a2', 'a3', 'b1', 'b2', 'c1'], (x) => x[0]), ['a1', 'b1', 'c1', 'a2', 'b2', 'a3']),
    JSON.stringify(c));
});

attempt('the score of a quiz keeps lucky guesses and sure misses apart', () => {
  const t = Learn.tally([{ ok: true, conf: 'sure' }, { ok: true, conf: 'guess', guess: true }, { ok: false, conf: 'sure' }, { ok: false, conf: 'unsure' }, { ok: true }]);
  check('the score of a quiz keeps lucky guesses and sure misses apart',
    t.n === 5 && t.right === 3 && t.lucky === 1 && t.known === 2 && t.sureWrong === 1 && same(t.by.sure, { n: 2, right: 1 }) && same(t.by.unmarked, { n: 1, right: 1 }), JSON.stringify(t));
});

attempt('a miss comes back after 3 to 5 other questions, or at the end', () => {
  const at = [0, 0.4, 0.99].map((r) => Learn.againAt(2, 20, r));
  check('a miss comes back after 3 to 5 other questions, or at the end', same(at, [6, 7, 8]) && Learn.againAt(18, 20, 0) === 20, JSON.stringify(at));
});

attempt('misses of today and older ones', () => {
  const st = Learn.states([e('t1', NOW - H, false), e('t2', NOW - H, false, { conf: 'sure' }), e('o', NOW - 3 * D, false), e('r', NOW - H, true)], { now: NOW });
  const m = Learn.missedOn(st, ['t1', 't2', 'o', 'r', 'new'], NOW);
  check('misses of today and older ones', same(m, { today: ['t2', 't1'], older: ['o'] }), JSON.stringify(m));
});

attempt('answers said out loud: the last rating counts, a repeat in the same voice quiz does not, one rating in two places is one', () => {
  const say = (id, at, rate, extra) => Object.assign({ kind: 'say', id, at: new Date(at).toISOString(), rate, uid: 's' + n++ }, extra || {});
  const log = [say('g#t-a', NOW - 2 * H, 'partly', { of: 3, pts: [1] }), say('g#t-a', NOW - 2 * H + 10 * MIN, 'got', { repeat: true }), say('g#t-b', NOW - 3 * H, 'missed'), say('g#t-b', NOW - H, 'got'), e('q', NOW, false)];
  const by = Learn.said(log, { 'g#t-b': [{ r: 'missed', at: new Date(NOW - 3 * H + 500).toISOString() }], 'sec:old': [{ r: 'missed', at: new Date(NOW - 9 * D).toISOString() }] });
  check('answers said out loud: the last rating counts, a repeat in the same voice quiz does not, one rating in two places is one',
    same(by['g#t-a'].map((x) => x.r), ['partly']) && same(by['g#t-a'][0].pts, [1]) && same(by['g#t-b'].map((x) => x.r), ['missed', 'got']) && same(Learn.saidAgain(by).sort(), ['g#t-a', 'sec:old']) &&
    same(Learn.saidAgain(by, ['g#t-b', 'none']), []), JSON.stringify(by));
});

attempt('terms marked Not sure, until they are cleared', () => {
  const term = (id, at, rate) => ({ kind: 'term', id, at: new Date(at).toISOString(), rate, uid: 't' + n++ });
  const got = Learn.termsAgain([term('ttl', NOW - H, 'missed'), term('dns', NOW - H, 'missed'), term('dns', NOW, 'got'), term('mx', NOW, 'missed'), term('mx', NOW - D, 'got')]);
  check('terms marked Not sure, until they are cleared', same(got, { ttl: true, mx: true }), JSON.stringify(got));
});

attempt('an evening that goes past midnight is one study day', () => {
  const late = new Date(2026, 11, 23, 23, 30).getTime(), log = [e('a', late, true)], due = (d, h) => !!Learn.states(log, { now: new Date(2026, 11, d, h, 15).getTime() }).a.due;
  check('an evening that goes past midnight is one study day', same([due(24, 0), due(24, 3), due(24, 4), due(24, 9)], [false, false, true, true]), JSON.stringify([due(24, 0), due(24, 3), due(24, 4), due(24, 9)]));
});

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
