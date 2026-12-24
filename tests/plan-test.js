// Tests site/plan.js: the order of the topics of a plan, with and without an employer card, saved plans (mixes) with a second interview,
// ticks, and the address and the key of a plan. The questions that ask.js makes of it are tested in ask-test.js, focus-test.js and
// plan-page-test.js, the interview time in pages-test.js.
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
let state = {}, address = '';
const ctx = vm.createContext({ window: {}, console }), W = ctx.window;
const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f });
run('data/files.js');
['map', 'plan'].forEach((k) => W.DATA_FILES[k].forEach(run));
run('map.js'); run('plan.js');
W.Prep = {
  load: () => state,
  update: (fn) => { fn(state); },
  today: () => '2026-12-23',
  role: 'support',
  get params() { return new URLSearchParams(address); }
};
const SP = W.StudyPlan, M = W.StudyMap, KINDS = W.PLANS.kinds.map((k) => k.id), JOBS = W.PATHS.jobs.map((j) => j.id), once = (l) => new Set(l).size === l.length;

// ---------------------------------------------------------------- the order of the topics
{
  const bad = { none: [], twice: [], both: [], gone: [], rank: [] };
  JOBS.forEach((j) => KINDS.forEach((k) => {
    const p = SP.ranked(j, k), at = j + ' ' + k, rank = SP.split((W.PLANS.rank[j] || W.PLANS.rank._any || {})[k]);
    if (!p.more.length) bad.none.push(at);
    if (!once(p.more) || !once(p.less)) bad.twice.push(at);
    if (p.less.some((id) => p.more.indexOf(id) >= 0)) bad.both.push(at);
    if (p.more.concat(p.less).some((id) => !M.subject(id))) bad.gone.push(at);
    if (p.more.slice(0, rank.length).join() !== rank.join()) bad.rank.push(at);
  }));
  check('every round of every job has topics', !bad.none.length, bad.none.join(', '));
  check('no topic comes twice, and none is important and less important at once', !bad.twice.length && !bad.both.length, bad.twice.concat(bad.both).join(', '));
  check('each of them is on the site', !bad.gone.length, bad.gone.join(', '));
  check('without an employer card, the topics that interviews ask most come first', !bad.rank.length, bad.rank.slice(0, 5).join(', '));
  const noTest = JOBS.filter((j) => !SP.split(W.PLANS.rounds[j].test).length);
  check('a job without an online test gets the general test topics', noTest.length > 3 && noTest.every((j) => SP.split(W.PLANS.anyTest).every((id) => SP.ranked(j, 'test').more.indexOf(id) >= 0)), noTest.join(' '));
  check('one from each list in turn, and a name in two lists once', SP.turns([['a', 'b', 'c'], ['b', 'x'], ['y']]).join('') === 'abycx', SP.turns([['a', 'b', 'c'], ['b', 'x'], ['y']]).join(''));
  check('a round opens the kind of plan that covers it', JOBS.every((j) => KINDS.every((k) => SP.split(W.PLANS.rounds[j][k]).every((r) => SP.sheets(j, SP.kindOf(j, r)).some((s) => s.id === r || s.round === r || s.name === M.sheet(j, r).name)))));
}

// ---------------------------------------------------------------- with the card of an employer
{
  const id = 'yipitdata-solutions-engineering-analyst', c = SP.card(id);
  run('data/card/' + id + '.js');
  const text = SP.cardText(id), order = (k) => SP.ranked(c.job, k, text), tech = order('tech'), first = text.first.filter((x) => tech.from[x] === 'card');
  check('the topics of "Study first" come first, in the order of the card', first.length > 0 && tech.more.slice(0, first.length).join() === first.join(), tech.more.slice(0, 6).join(' '));
  check('the plan knows which topics the card names', tech.more.some((x) => tech.from[x] === 'rank' || tech.from[x] === 'sheet') && Object.keys(SP.named(SP.choices({ card: id, kind: 'tech' }))).every((x) => tech.from[x] === 'card'));
  check('the card digest gives the card its market topic', text.market === 'market-yipitdata', text.market);
  check('a recruiter call and a final loop ask about the market', ['recruiter', 'final'].every((k) => order(k).more.indexOf(text.market) >= 0 && order(k).more.indexOf(text.market) <= text.first.length));
  check('an online test does not', order('test').more.concat(order('test').less).indexOf(text.market) < 0);
}

// ---------------------------------------------------------------- saved plans
{
  SP.saveMix({ name: 'Test mix', job: 'aws-support', kind: 'tech', add: ['excel'], drop: ['dns'] });
  const m = SP.mixOf('Test mix'), o = { mix: 'Test mix', time: '1d' };
  check('a saved plan keeps its choices, and only these', m.job === 'aws-support' && m.add.join() === 'excel' && m.drop.join() === 'dns' && m.at === '2026-12-23' && !m.also.length, JSON.stringify(m));
  check('a key gives its plan back', [{ mix: 'A: b, c', time: '1d' }, { job: 'support', kind: 'tech', time: '2d' }, { card: W.CARDS[0].id, kind: 'final', time: 'all' }].every((x) => { const y = SP.ofKey(SP.key(x), x.time); return SP.key(y) === SP.key(x) && y.time === x.time; }));
  SP.tick(o, 'set-1', true); SP.remember(o); state.planMany = { 'mix:Test mix': 20 };
  check('a tick belongs to its own plan', SP.done(o, 'set-1') && !SP.done({ job: 'aws-support', kind: 'tech' }, 'set-1'));
  SP.saveMix(Object.assign(SP.mixOf('Test mix'), { name: 'Renamed mix' }), 'Test mix');
  check('a new name keeps the ticks, the number of questions and the place on the start page', SP.done({ mix: 'Renamed mix' }, 'set-1') && state.planMany['mix:Renamed mix'] === 20 && SP.recent().mix === 'Renamed mix' && !SP.mixOf('Test mix'));
  SP.tick({ mix: 'Renamed mix' }, 'set-1', false);
  check('a tick can be taken away', !SP.done({ mix: 'Renamed mix' }, 'set-1'));
  check('a free name does not overwrite a plan', SP.freeName('Renamed mix') === 'Renamed mix 2' && SP.freeName('New') === 'New');
  SP.dropMix('Renamed mix');
  check('a deleted plan leaves nothing behind', !SP.mixOf('Renamed mix') && !SP.last() && !state.planMany['mix:Renamed mix'] && !state.planDone['mix:Renamed mix'], JSON.stringify(state));
}

// ---------------------------------------------------------------- the roles of a plan, for its quizzes, and its cards
{
  const role = (j) => M.job(j).role, far = 'excel', home = SP.homeJob(far);
  SP.saveMix({ name: 'Two', job: 'aws-support', kind: 'tech', also: [{ job: 'analytics-eng', kind: 'tech' }] });
  check('a plan for two interviews has the roles of both', SP.mixRoles('Two').join() === [role('aws-support'), role('analytics-eng')].join(), SP.mixRoles('Two').join());
  SP.saveMix({ name: 'Two', job: 'aws-support', kind: 'tech', add: [far] });
  check('an added topic brings the role of its job', home && SP.mixRoles('Two').indexOf(home.role) >= 0, SP.mixRoles('Two').join());
  SP.saveMix({ name: 'Two', job: 'aws-support', kind: 'tech', more: [far] });
  check('and so does one that is raised', SP.mixRoles('Two').indexOf(home.role) >= 0, SP.mixRoles('Two').join());
  SP.saveMix({ name: 'Two', card: 'yipitdata-solutions-engineering-analyst', kind: 'tech', also: [{ card: 'baublebar-analytics-engineer', kind: 'final' }] });
  check('the pages load the card of each interview', SP.cardFiles({ mix: 'Two' }).join() === 'data/card/yipitdata-solutions-engineering-analyst.js,data/card/baublebar-analytics-engineer.js' && SP.cardFiles({ card: 'baublebar-analytics-engineer' }).length === 1 && !SP.cardFiles({ job: 'devops' }).length && !SP.cardFiles(null).length, SP.cardFiles({ mix: 'Two' }).join());
  check('the second interview has its employer, its job and its round', SP.alsoOf(SP.mixOf('Two')).map((a) => [a.card.id, a.job.id, a.kind.id, a.key].join()).join() === 'baublebar-analytics-engineer,' + SP.card('baublebar-analytics-engineer').job + ',final,card:baublebar-analytics-engineer:final');
}

// ---------------------------------------------------------------- the address of a plan
{
  const at = (o) => { address = '?x=1' + SP.ctx(o); return SP.here(); };
  check('an address opens the plan that it names', [{ job: 'devops', kind: 'test', time: '4h' }, { card: 'baublebar-analytics-engineer', kind: 'final', time: 'all' }, { mix: 'Two', time: '2d' }].every((o) => { const h = at(o); return SP.key(h) === SP.key(o) && h.time === o.time && h.role; }));
  check('a plan of a card or of a mix has the job of its card', at({ mix: 'Two', time: '1h' }).job === SP.card('yipitdata-solutions-engineering-analyst').job);
  check('an address with a job, a card, a round or a mix that does not exist opens none', ['job=none&kind=tech', 'card=none&kind=tech', 'job=devops&kind=none', 'mix=None', ''].every((a) => { address = '?' + a; return SP.here() === null; }));
  address = '?job=devops&kind=tech&time=soon';
  check('without a time left it takes one day', SP.here().time === '1d');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
