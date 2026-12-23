// Tests site/learn/review.js, the review rules that the pages and the voice quiz share: missed, due and mastered from
// the answer log, the short schedule before an interview, and the order of what to answer again.
// Run from the repository root: node tests/learn-test.js
// It runs study.html's own rules on 4,000 made-up answers and checks that review.js gives the same result, so the two
// cannot drift apart unnoticed. It touches no file and starts no server.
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

// A piece of study.html's script, from its first line to the brace that closes it.
function block(src, start) {
  const i = src.indexOf(start); if (i < 0) return null;
  let depth = 0;
  for (let k = src.indexOf('{', i); k >= 0 && k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}' && --depth === 0) return src.slice(i, k + 1);
  }
  return null;
}
const page = fs.readFileSync(path.join(ROOT, 'site', 'study.html'), 'utf8');
const pageUsesLearn = page.indexOf('learn/review.js') >= 0;

attempt('it loads in a page as window.Learn, with the functions the pages call', () => {
  const win = {};
  vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), { window: win });
  const need = ['states', 'lists', 'redo', 'state', 'calibration', 'interleave', 'isShortNotice'];
  const missing = need.filter((f) => !win.Learn || typeof win.Learn[f] !== 'function');
  check('it loads in a page as window.Learn, with the functions the pages call', !missing.length, 'missing: ' + missing.join(', '));
});

attempt('the days schedule has the numbers of study.html', () => {
  const code = block(page, 'var SETTINGS = {');
  if (!code) return check('the days schedule has the numbers of study.html', pageUsesLearn, 'no SETTINGS in study.html');
  const S = vm.runInNewContext(code + '; SETTINGS');
  check('the days schedule has the numbers of study.html',
    S.masteryDays === Learn.SETTINGS.days.masteryDays && same(S.schedule, Learn.SETTINGS.days.schedule),
    'study.html ' + S.masteryDays + ' ' + JSON.stringify(S.schedule) + ', review.js ' + JSON.stringify(Learn.SETTINGS.days));
});

attempt('study.html and review.js agree on 4,000 made-up answers', () => {
  const name = 'study.html and review.js agree on 4,000 made-up answers';
  const parts = ['var SETTINGS = {', 'function day(iso)', 'function dayStart(iso)', 'function stateIn(q, answers)'].map((s) => block(page, s));
  if (parts.some((p) => !p)) return check(name + (pageUsesLearn ? ': study.html uses review.js itself' : ''), pageUsesLearn, 'study.html no longer has its own rules (stateIn)');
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
  const ctx = vm.createContext({ DAY: D, qstats, today: (() => { const d = new Date(NOW); d.setHours(0, 0, 0, 0); return d.getTime(); })() });
  vm.runInContext(parts.join('\n'), ctx);
  const quizLog = log.filter((x) => x.kind === 'quiz' && !x.repeat && known[x.id]); // as study.html filters it
  const L = Learn.states(log, { ids, qstats, now: NOW });
  const diff = [], count = {};
  ids.forEach((id) => {
    const a = ctx.stateIn({ id }, quizLog), b = L[id] || { status: 'unseen', due: false, nextDue: 0 };
    count[a.status] = (count[a.status] || 0) + 1; if (a.due) count.due = (count.due || 0) + 1;
    const pair = { status: [a.status, b.status], due: [!!a.due, !!b.due], nextDue: [a.nextDue || 0, b.nextDue || 0], old: [!!a.old, !!b.old] };
    const off = Object.keys(pair).filter((f) => pair[f][0] !== pair[f][1]);
    if (off.length) diff.push(id + ' ' + off.map((f) => f + ' ' + pair[f][0] + ' in study.html, ' + pair[f][1] + ' in review.js').join(', '));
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

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
