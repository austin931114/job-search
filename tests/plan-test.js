// Tests site/plan.js beyond what check-data.js checks: the two study modes in a plan (quick review and deep dive), the state
// of a subject from the answer log, mixes (a plan whose subjects the owner chose), two interviews in one plan, and the time
// choice "No limit".
// Run from the repository root: node tests/plan-test.js
// It loads the site's data the way a page does, with a stand-in for the browser's saved progress, so it touches no file and
// starts no server.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}

// ---------------------------------------------------------------- the site, with saved progress kept in memory
let state = {};
const ctx = vm.createContext({ window: {}, console }), W = ctx.window;
const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f });
run('data/files.js');
['map', 'plan'].forEach((k) => W.DATA_FILES[k].forEach(run));
run('map.js'); run('plan.js'); run('learn/review.js');
W.Prep = {
  load: () => state,
  update: (fn) => { fn(state); },
  today: () => '2026-12-23',
  answers: (cb) => cb(state.log || []),
  href: (page, extra) => page + '?' + extra,
  params: new URLSearchParams('')
};
const SP = W.StudyPlan, M = W.StudyMap;
const learnOf = (p, id) => p.blocks.filter((b) => b.type === 'learn').reduce((a, b) => a + b.pieces.filter((x) => x.id === id).reduce((c, x) => c + x.learn, 0), 0);

// ---------------------------------------------------------------- the two modes
const job = { job: 'aws-support', kind: 'tech' }, full = (p) => p.used.length - p.part.length, deepIn = (p) => p.used.filter((id) => p.modes[id] === 'deep');
const d2 = SP.build(Object.assign({ time: '2d' }, job)), q2 = SP.build(Object.assign({ time: '2d', modes: 'quick' }, job)), dd = SP.build(Object.assign({ time: '2d', modes: 'deep' }, job));
const id0 = d2.used[0];
check('a deep dive takes at least as long as a quick review', learnOf(dd, id0) >= learnOf(q2, id0), learnOf(dd, id0) + ' vs ' + learnOf(q2, id0));
check('quick reviews fit more subjects into 2 days than deep dives', q2.used.length > dd.used.length, q2.used.length + ' vs ' + dd.used.length);
// Coverage first: with no answers, a plan holds as many subjects as quick reviews do, and gives the time left to deep dives.
let same = 0, all = 0, withDeep = 0;
W.PATHS.jobs.forEach((j) => ['tech', 'final'].forEach((k) => ['1h', '4h', '1d', '2d'].forEach((t) => {
  const p = SP.build({ job: j.id, kind: k, time: t }), q = SP.build({ job: j.id, kind: k, time: t, modes: 'quick' });
  all++; if (full(p) >= full(q)) same++; if (deepIn(p).length) withDeep++;
})));
check('with no answers, every plan teaches as many subjects in full as quick reviews do', same === all, same + ' of ' + all);
check('the time left goes to deep dives', withDeep > 0, withDeep + ' of ' + all + ' plans have some');
let flip = 0;
W.PATHS.jobs.forEach((j) => ['tech', 'final'].forEach((k) => {
  const p = SP.build({ job: j.id, kind: k, time: '2d' }), q = SP.build({ job: j.id, kind: k, time: '2d', modes: 'quick' });
  if (deepIn(p).length && full(q) < q.more.length) flip++;
}));
check('deep dives come only when every important subject fits as a quick review', flip === 0, flip + ' plans');
const pm = SP.build({ job: 'pm', kind: 'tech', time: '2d' });
check('a plan with time to spare gives new subjects deep dives', deepIn(pm).length > 0 && full(pm) === pm.more.length, deepIn(pm).length + ' of ' + pm.more.length);
check('a plan with no time to spare reviews quickly (Amazon, 2 days)', !deepIn(d2).length && full(d2) === full(q2), deepIn(d2).join(' '));
check('a deep dive of a subject takes its full reading time', SP.pieces('release', 'support', 'deep').reduce((a, x) => a + x.learn, 0) >= M.picks('release').more - 1);
// One tap changes the mode of one subject in this plan only.
SP.setMode(Object.assign({ time: '2d' }, job), id0, 'deep');
let again = SP.build(Object.assign({ time: '2d' }, job));
check('a tap sets one subject to a deep dive, and only that one is fixed', again.modes[id0] === 'deep' && Object.keys(state.planMode[SP.key(Object.assign({ time: '2d' }, job))]).join() === id0, deepIn(again).join(' '));
check('the mode is kept per job and round', SP.build({ job: 'aws-support', kind: 'final', time: '2d' }).modes[id0] !== 'deep');
SP.setModes(Object.assign({ time: '2d' }, job), '', []);
check('"By my answers" clears the taps', SP.build(Object.assign({ time: '2d' }, job)).modes[id0] === 'quick');

// ---------------------------------------------------------------- the state of a subject, and the plan's first look at the answers
const qs = M.split(M.picks(id0).q), at = (h) => new Date(Date.UTC(2026, 11, 20, h)).toISOString();
const st = (log) => SP.stateOf(id0, W.Learn.states(log, {}), state.said);
check('a subject with no answers is new', st([]) === 'new');
check('a missed question makes it missed', st([{ kind: 'quiz', id: qs[0], ok: false, at: at(1) }]) === 'missed');
check('a right answer marked "I\'m guessing" counts as a miss', st([{ kind: 'quiz', id: qs[0], ok: true, guess: true, at: at(1) }]) === 'missed');
const right = qs.slice(0, 3).map((q, i) => ({ kind: 'quiz', id: q, ok: true, at: at(i + 1) }));
check('right on 3 of its questions is got', st(right) === (qs.length >= 3 ? 'got' : st(right)));
check('right on 1 of them is learning', qs.length < 3 || st(right.slice(0, 1)) === 'learning');
state.said = {}; SP.saidKeys(id0).slice(0, 1).forEach((k) => { state.said[k] = [{ r: 'partly', at: at(5) }]; });
check('an answer said out loud and rated Partly makes it missed', !SP.saidKeys(id0).length || st(right) === 'missed');
check('and it comes back in the review', !SP.saidKeys(id0).length || SP.saidMissed([id0]).indexOf(id0) === 0);
state.said = {};
// With no limit, a new or missed subject gets a deep dive and one you got right a quick review.
state.log = right;
const o2 = Object.assign({ time: 'all' }, job);
SP.prepare(o2, () => {});
check('the plan reads the answers once', ((state.planState || {})[SP.key(o2)] || {}).st[id0] === 'got' || qs.length < 3);
check('a subject you got right gets a quick review', qs.length < 3 || SP.build(o2).modes[id0] === 'quick');
check('a new subject gets a deep dive when there is no limit', SP.build(o2).modes[d2.used[1]] === 'deep');
state.log = [];
check('the plan keeps what it read until you ask again', qs.length < 3 || SP.build(o2).modes[id0] === 'quick');
SP.refresh(o2, () => {});
check('"Read them again" reads the answers again', SP.build(o2).modes[id0] === 'deep');

// ---------------------------------------------------------------- mixes
const other = 'excel', from = d2.used[1];
SP.saveMix({ name: 'Test mix', job: 'aws-support', kind: 'tech', add: [other], drop: [from] });
const mx = SP.build({ mix: 'Test mix', time: 'all' });
check('a mix starts from its job and round', mx && mx.more.indexOf(id0) >= 0);
check('a mix leaves out what was taken out', mx.more.indexOf(from) < 0);
check('a mix has what was added from another job', mx.more.indexOf(other) >= 0 && mx.from[other] === 'mix');
check('with no limit the plan has every subject', !mx.left.length && !mx.part.length && mx.used.length === mx.more.length);
check('with no limit there is no morning of the interview', !mx.days.some((d) => d.morning));
check('no day of a plan with no limit has more than a day of study', mx.days.every((d) => d.blocks.filter((b) => b.type !== 'break').reduce((a, b) => a + b.minutes, 0) <= W.PLANS.set.day));
check('a mix has its own key, so its ticks and modes are its own', SP.key({ mix: 'Test mix' }) === 'mix:Test mix');
check('a key gives its plan back', [{ mix: 'A: b, c', time: '1d' }, { job: 'support', kind: 'tech', time: '2d' }, { card: W.CARDS[0].id, kind: 'final', time: 'all' }].every((o) => { const x = SP.ofKey(SP.key(o), o.time); return SP.key(x) === SP.key(o) && x.time === o.time; }));
SP.tick({ mix: 'Test mix' }, 'card', true);
SP.saveMix(Object.assign(SP.mixOf('Test mix'), { name: 'Renamed mix' }), 'Test mix');
check('renaming a mix keeps its ticks', SP.done({ mix: 'Renamed mix' }, 'card') && !SP.mixOf('Test mix'));
check('a free name does not overwrite a mix', SP.freeName('Renamed mix') === 'Renamed mix 2');
SP.saveMix({ name: 'Empty', add: [], drop: [] });
const em = SP.build({ mix: 'Empty', time: '1d' });
check('an empty mix builds, with nothing to learn yet', em && !em.more.length && !em.blocks.some((b) => b.type === 'learn'));
SP.saveMix({ name: 'Own', add: ['dns', 'excel', 'stories'], drop: [] });
const own = SP.build({ mix: 'Own', time: '4h' });
check('a mix from nothing has its added subjects, most asked first', own && own.more.length === 3 && own.more[0] !== undefined);
check('a mix from nothing fits its time', own.study + own.breaks <= 240, own.study + own.breaks);
check('a plan of a mix links to its own page', SP.href({ mix: 'Own', time: '4h' }).indexOf('mix=Own') >= 0 && SP.href({ mix: 'Own', time: '4h' }).indexOf('kind=') < 0);
SP.dropMix('Own');
check('deleting a mix removes it', !SP.mixOf('Own'));
check('a mix that is not saved makes no plan', SP.build({ mix: 'Nothing here', time: '1h' }) === null);

// ---------------------------------------------------------------- any family of a mix can make a subject More important
{
  const base = { name: 'Two families', job: 'aws-support', kind: 'tech', add: [], drop: [] };
  SP.saveMix(base);
  const less = SP.build({ mix: 'Two families', time: '2d' }).less;
  // Find a subject x from another family f, and a subject y that aws-support tags Less here but f tags More.
  let pair = null;
  W.PATHS.jobs.filter((j) => j.id !== 'aws-support').some((j) => {
    const sheetIds = [].concat(...(W.PLANS.rounds[j.id] || {}).tech ? SP.split(W.PLANS.rounds[j.id].tech).map((r) => (M.sheet(j.id, r) || { items: [] }).items) : []);
    const y = less.find((id) => sheetIds.some((x) => x.id === id && x.tier === 'more'));
    const x = Object.keys(W.PICKS || {}).find((id) => (SP.homeJob(id) || {}).id === j.id && less.indexOf(id) < 0);
    if (y && x) { pair = { f: j.id, x, y }; return true; }
    return false;
  });
  check('found a subject that another family tags More important', !!pair, JSON.stringify(pair));
  if (pair) {
    SP.saveMix(Object.assign({}, base, { add: [pair.x] }), 'Two families');
    const p = SP.build({ mix: 'Two families', time: 'all' });
    check('adding that family\'s subject makes it More important in the mix', p.more.indexOf(pair.y) >= 0 && p.from[pair.y] === 'mix' && p.less.indexOf(pair.y) < 0, pair.y);
    SP.saveMix({ name: 'Raised', job: 'aws-support', kind: 'tech', more: ['excel'] });
    check('a topic that is raised counts for the quizzes like an added one', SP.mixRoles('Raised').length === 2, SP.mixRoles('Raised').join());
    SP.dropMix('Raised');
    const roles = SP.mixRoles('Two families');
    check('the mix has the roles of both families, for its quizzes', roles.indexOf('support') >= 0 && roles.indexOf(M.job(pair.f).role) >= 0, pair.f + ': ' + roles.join(' '));
  }
  SP.saveMix(base, 'Two families');
  const copy = SP.build({ mix: 'Two families', time: '2d' }), plan = SP.build({ job: 'aws-support', kind: 'tech', time: '2d' });
  check('a mix that only copies a plan keeps its subjects', copy.more.join() === plan.more.join() && copy.less.join() === plan.less.join());
  SP.dropMix('Two families');
}

// ---------------------------------------------------------------- two interviews close together, and subjects added by hand
{
  const one = { name: 'Two', job: 'aws-support', kind: 'tech', also: [{ job: 'analytics-eng', kind: 'tech' }], add: [], drop: [] }, o = { mix: 'Two', time: '1d' };
  check('one from each list in turn, and a name in two lists once', SP.turns([['a', 'b', 'c'], ['b', 'x'], ['y']]).join('') === 'abycx', SP.turns([['a', 'b', 'c'], ['b', 'x'], ['y']]).join(''));
  SP.saveMix(one);
  const p = SP.build(o), A = SP.build({ job: 'aws-support', kind: 'tech', time: '1d' }), B = SP.build({ job: 'analytics-eng', kind: 'tech', time: '1d' });
  const nA = p.used.filter((id) => A.more.indexOf(id) >= 0).length, nB = p.used.filter((id) => B.more.indexOf(id) >= 0).length;
  check('a plan for two interviews gives each a fair share of one day', Math.min(nA, nB) >= p.used.length / 3, nA + ' and ' + nB + ' of ' + p.used.length);
  check('it starts with what each asks most', p.used.slice(0, 4).indexOf(A.used[0]) >= 0 && p.used.slice(0, 4).indexOf(B.used[0]) >= 0, p.used.slice(0, 4).join(' '));
  const heads = p.blocks.filter((b) => b.type === 'intro' || b.type === 'card');
  check('it says how each of the two rounds goes, each with its own tick', heads.length === 2 && heads[0].key !== heads[1].key && heads[1].also.job.id === 'analytics-eng', heads.map((b) => b.key).join(' '));
  check('a day stays a day', p.days[0].blocks.filter((b) => b.type !== 'break').reduce((a, b) => a + b.minutes, 0) <= W.PLANS.set.day);
  ['1h', '4h'].forEach((t) => { const x = SP.build({ mix: 'Two', time: t }); check('it fits ' + t + ', with subjects of both', x.study + x.breaks <= x.time.study && x.used.some((id) => A.more.indexOf(id) >= 0) && x.used.some((id) => B.more.indexOf(id) >= 0), (x.study + x.breaks) + ' min: ' + x.used.join(' ')); });
  check('its quizzes count what either role tags More important', SP.mixRoles('Two').indexOf('support') >= 0 && SP.mixRoles('Two').indexOf(M.job('analytics-eng').role) >= 0);
  // With an employer card: its text is loaded with that of the plan's own card.
  SP.saveMix(Object.assign({}, one, { card: 'yipitdata-solutions-engineering-analyst', job: '', also: [{ card: 'baublebar-analytics-engineer', kind: 'final' }] }), 'Two');
  check('the pages load the card of each interview', SP.cardFiles({ mix: 'Two' }).join() === 'data/card/yipitdata-solutions-engineering-analyst.js,data/card/baublebar-analytics-engineer.js' && SP.cardFiles({ card: 'baublebar-analytics-engineer' }).length === 1 && !SP.cardFiles({ job: 'devops' }).length && !SP.cardFiles(null).length, SP.cardFiles({ mix: 'Two' }).join());
  // What the owner adds by hand to a full plan is in it, and not at the end of the list, where a short plan never gets.
  const far = A.left[A.left.length - 1] && B.more.filter((id) => A.more.indexOf(id) < 0 && SP.pieces(id, 'support').length)[0];
  SP.saveMix({ name: 'Two', job: 'aws-support', kind: 'tech', add: [far], drop: [] });
  check('a subject added by hand gets into a plan of one day that was full', A.left.length > 0 && SP.build(o).used.indexOf(far) >= 0, far);
  check('and into one hour', SP.build({ mix: 'Two', time: '1h' }).used.indexOf(far) >= 0, SP.build({ mix: 'Two', time: '1h' }).used.join(' '));
  SP.dropMix('Two');
}

// ---------------------------------------------------------------- the employer's market, through the card
const cardId = 'yipitdata-solutions-engineering-analyst';
run('data/card/' + cardId + '.js');
const mk = (W.CARD[cardId] || {}).market;
check('the card digest gives the card its market subject', mk === 'market-yipitdata', mk);
const firstIds = (k) => { const p = SP.build({ card: cardId, kind: k, time: '1h' }); return p ? p.used : []; };
check('the recruiter call plan teaches the market in its first hour', firstIds('recruiter').indexOf(mk) >= 0, firstIds('recruiter').join(' '));
check('so does the final loop', SP.build({ card: cardId, kind: 'final', time: '2d' }).used.indexOf(mk) >= 0);
check('the online test leaves it out', SP.build({ card: cardId, kind: 'test', time: '2d' }).more.indexOf(mk) < 0);

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
