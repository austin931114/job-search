// Tests the technical sets of a final loop, and the questions that a round begins with (techSets and first in site/data/plans.js, woven in
// site/ask.js). It runs the site's own scripts and data with a stand-in for the browser, as in ask-test.js.
// Run from the repository root: node tests/final-test.js
// It changes no file of the repository, starts no server and sends nothing.
'use strict';
const { page, tally } = require('./lib/page.js'), { check, same, end } = tally();
const some = (l) => l.length + ': ' + l.slice(0, 6).join(' | ');
const W = page(), A = W.Ask, SP = W.StudyPlan, EVERY = W.PLANS.techSets, JOBS = W.PATHS.jobs.map((j) => j.id), WITH = JOBS.filter((j) => EVERY[j]), TIMES = ['1h', '4h', '1d', '2d', 'all'];
const FIRST = ['hire#intro', 'hire#manager'], you = (r) => /^(talk|hire)$/.test((W.StudyMap.groupOf(A.topicOf(r)) || {}).id);
// The sets of a plan that are enough: [{ refs, tech }]. tech: how many of its questions are marked as those of a technical set.
const sets = (o, w) => { const X = (w || W).Ask, p = X.plan(o), t = {}; X.list(o).forEach((x) => { t[x.ref] = !!x.tech; }); return p.sets.slice(0, p.enough).map((s) => ({ refs: s.refs, tech: s.refs.filter((r) => t[r]).length })); };
const refs = (l) => [].concat(...l.map((s) => s.refs)), mine = (l) => l.filter((s) => !s.tech), tech = (l) => l.filter((s) => s.tech), of = (l) => l.map((s) => s.refs.join(' ')).join(' | ');
// What reports on the technical round of a job name, without the questions about you: { question: true }.
const pool = (job, w) => { const o = {}; (w || W).Ask.list({ job, kind: 'tech' }).forEach((x) => { if (x.hit && !x.later && !you(x.ref)) o[x.ref] = true; }); return o; };
// What is wrong with the sets of a final loop, in words. size: the questions of a set.
function faults(l, job, size, from) {
  const out = [], had = {}, left = () => Object.keys(from).filter((r) => !had[r]).length;
  l.forEach((s, i) => {
    const due = !((i + 1) % EVERY[job]) && left() >= size;
    if (s.tech && s.tech !== s.refs.length) out.push('set ' + (i + 1) + ' is mixed');
    if (!!s.tech !== due) out.push('set ' + (i + 1) + (due ? ' is not technical' : ' is technical'));
    if (s.tech) s.refs.forEach((r) => { if (!from[r]) out.push(r + ' is not from the technical round'); });
    if (s.refs.length !== size) out.push('set ' + (i + 1) + ' has ' + s.refs.length);
    s.refs.forEach((r) => { if (had[r]) out.push(r + ' twice'); had[r] = true; });
  });
  return out;
}

// ---------------------------------------------------------------- the standard plans
{
  const bad = [], start = [], share = [], none = [];
  WITH.forEach((job) => {
    const from = pool(job);
    TIMES.forEach((time) => {
      const o = { job, kind: 'final', time }, l = sets(o), id = job + ' ' + time;
      faults(l, job, 5, from).forEach((x) => bad.push(id + ' ' + x));
      if (!FIRST.every((r) => l[0].refs.includes(r)) || !l[0].refs.every(you)) start.push(id + ' ' + l[0].refs.join(' '));
      if (time === '1h' ? l.length !== 1 || tech(l).length : !tech(l).length || tech(l).length >= mine(l).length + (l.length % 2 ? 0 : 1)) share.push(id + ' ' + tech(l).length + ' of ' + l.length);
    });
  });
  check(WITH.length + ' jobs have technical sets in a final loop: every second or third set, never mixed, with questions from the technical round only', WITH.length > 9 && !bad.length, some(bad));
  check('set 1 is about you. It has "Tell me about yourself" and "Why do you want to work on this team?"', !start.length, some(start));
  check('one hour has no technical set, and every longer plan has one. There are never more of them than of the others', !share.length, some(share));
  JOBS.filter((j) => !EVERY[j]).forEach((job) => { if (A.list({ job, kind: 'final' }).some((x) => x.tech)) none.push(job); });
  JOBS.forEach((job) => ['recruiter', 'test', 'tech'].forEach((kind) => { if (A.list({ job, kind }).some((x) => x.tech)) none.push(job + ' ' + kind); }));
  check('a job without a line in techSets has none, and neither has another round', JOBS.length > WITH.length && !none.length, some(none));
}
// The questions about you are those of the plan without technical sets: the same ones in nearly the same order, only fewer in a short plan.
{
  const X = page(), far = [];
  X.PLANS.techSets = {};
  WITH.forEach((job) => {
    const o = { job, kind: 'final', time: 'all' }, now = refs(mine(sets(o))), was = X.Ask.list(o).filter((x) => !x.later).map((x) => x.ref), other = refs(tech(sets(o))), left = was.filter((r) => !other.includes(r));
    now.forEach((r, i) => { if (Math.abs(left.indexOf(r) - i) > 12 || left.indexOf(r) < 0) far.push(job + ' ' + r + ' ' + i + ' ' + left.indexOf(r)); });
  });
  check('the other sets keep the questions and the order of the last round', !far.length, some(far));
}
// Another number of questions in a set.
{
  const bad = [];
  [2, 3, 4, 8, 10].forEach((n) => {
    const X = page();
    X.Prep.update((s) => { s.many = { set: n }; });
    ['aws-support', 'swe', 'dc-ops'].forEach((job) => faults(sets({ job, kind: 'final', time: '2d' }, X), job, n, pool(job, X)).forEach((x) => bad.push(n + ' ' + job + ' ' + x)));
  });
  check('sets of 2, 3, 4, 8 or 10 questions take turns in the same way', !bad.length, some(bad));
}

// ---------------------------------------------------------------- plans that the reader changed
{
  const plan = (m, time) => sets({ choices: SP.choices(Object.assign({ job: 'aws-support', kind: 'final' }, m)), time: time || '2d' }), topics = (l) => new Set(refs(l).map(A.topicOf)), bare = plan({});
  same('without a change it is the standard plan', of(bare), of(sets({ job: 'aws-support', kind: 'final', time: '2d' })));
  let l = plan({ drop: ['dns', 'boot'] });
  check('a technical topic that is off is in no set, and the turns stay', topics(bare).has('dns') && !topics(l).has('dns') && !topics(l).has('boot') && !faults(l, 'aws-support', 5, pool('aws-support')).length, of(l));
  same('... and the sets about you are the same', of(mine(l)), of(mine(bare)));
  l = plan({ more: ['terraform'] });
  check('a technical topic on More comes in the first technical set', !topics(bare.slice(0, 2)).has('terraform') && l[1].refs.some((r) => A.topicOf(r) === 'terraform'), of(l));
  same('... and takes nothing from the sets about you', of(mine(l)), of(mine(bare)));
  const spec = W.FOCUS.specialties.filter((x) => 'aws-support' in x.jobs)[0], up = SP.levels(SP.choices({ job: 'aws-support', kind: 'final', spec: [spec.id] })).up[0].ids;
  l = plan({ spec: [spec.id] });
  check('a specialty (' + spec.name + ') joins the technical sets, next to what this job is asked anyway', tech(l).length === tech(bare).length && refs(tech(l)).some((r) => up.includes(A.topicOf(r))) && refs(tech(l)).some((r) => !up.includes(A.topicOf(r))), of(l));
  check('... and at least half of the plan stays about the last round', mine(l).length * 2 >= l.length && FIRST.every((r) => l[0].refs.includes(r)), of(l));
  l = plan({ more: ['lp'] });
  check('a topic about you goes into the sets about you', refs(mine(l)).some((r) => A.topicOf(r) === 'lp') && !refs(tech(l)).some((r) => A.topicOf(r) === 'lp') && tech(l).length === tech(bare).length, of(l));
  l = plan({ pin: ['dns'] });
  check('a pinned topic comes first, also a technical one, and no question comes twice', A.topicOf(l[0].refs[0]) === 'dns' && new Set(refs(l)).size === refs(l).length, of(l));
  // Two interviews.
  l = A.list({ choices: SP.choices({ job: 'aws-support', kind: 'final', also: [{ job: 'aws-support', kind: 'tech' }] }) });
  check('a plan that has the technical round of the same job too needs no technical sets', l.length > 100 && !l.some((x) => x.tech));
  l = A.list({ choices: SP.choices({ job: 'aws-support', kind: 'final', also: [{ job: 'data-eng', kind: 'tech' }] }) });
  check('... but the technical round of another job is not this one', l.some((x) => x.tech));
  // Earlier and Later on the page of the topics.
  const bad = [], first = (m, id) => A.plan({ choices: m, time: 'all' }).sets.map((s) => s.refs.some((r) => A.topicOf(r) === id)).indexOf(true) + 1;
  ['aws-support', 'data-eng'].forEach((job) => {
    const m = SP.choices({ job, kind: 'final' });
    [...new Set(A.plan({ choices: m, time: '1d' }).sets.slice(0, 5).flatMap((s) => s.refs.map(A.topicOf)))].forEach((id) => {
      const at = first(m, id), up = first(A.move(m, id, 'earlier'), id), down = first(A.move(m, id, 'later'), id);
      if (at > 1 ? up >= at : up !== at) bad.push(job + ' ' + id + ' earlier: ' + at + ' to ' + up);
      if (down <= at) bad.push(job + ' ' + id + ' later: ' + at + ' to ' + down);
    });
  });
  check('Earlier and Later move a topic of either kind', !bad.length, some(bad));
}
// A plan for an employer's posting.
{
  const c = W.CARDS.filter((x) => EVERY[x.job])[0], X = page({}, [c.id]), l = sets({ card: c.id, job: c.job, kind: 'final', time: '1d' }, X);
  check('the plan for a posting has technical sets too', c && tech(l).length > 0 && FIRST.every((r) => l[0].refs.includes(r)), c.id + ' ' + of(l));
}

// ---------------------------------------------------------------- what a round begins with
{
  const X = page(), o = { job: 'dc-tech', kind: 'recruiter', time: '1d' }, was = X.Ask.list(o), late = was.filter((x) => x.hit && !x.later).slice(-1)[0].ref, none = was.filter((x) => !x.hit && !x.later)[0].ref;
  X.PLANS.first['dc-tech'] = { recruiter: late + ' ' + none };
  const Y = page(); Y.PLANS.first['dc-tech'] = { recruiter: late + ' ' + none };
  const l = Y.Ask.list(o), p = Y.Ask.plan(o);
  check('first works for any job and round: its question comes from the end of the reported ones to the start', was[0].ref !== late && l[0].ref === late && p.sets[0].refs[0] === late, l.slice(0, 3).map((x) => x.ref).join());
  check('... but not when no report on this round names it', l.findIndex((x) => x.ref === none) > 5, l.findIndex((x) => x.ref === none));
}
end();
