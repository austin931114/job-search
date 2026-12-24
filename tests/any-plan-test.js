#!/usr/bin/env node
// What must hold for every plan: hundreds of plans with parts taken at random, and the line about each single choice of each job
// (site/plan.js, site/ask.js, site/focus.js). It takes some seconds, so it is not in tests/parts-test.js.
// Run from the repository root: node tests/any-plan-test.js
// It changes no file, starts no server and sends nothing.
'use strict';
const { page, tally } = require('./lib/page.js'), { check, same, end } = tally();
const W = page(), A = W.Ask, SP = W.StudyPlan;
const make = (choices, time) => A.plan({ choices, time: time || '1d' }), enough = (p) => p.sets.slice(0, p.enough).flatMap((s) => s.refs);

// ---------------------------------------------------------------- the line that says what a choice does
// It says "stays the same" only when that is so, for each specialty and each tool of every job.
{
  const F = W.Focus, bad = [], said = {}, line = (job, what, id, time) => F.line(SP.choices({ job, kind: 'tech', [what]: [id] }), time || '1d');
  W.PATHS.jobs.map((j) => j.id).forEach((job) => [['spec', W.FOCUS.specialties], ['tools', W.FOCUS.tools]].forEach(([what, list]) => list.filter((x) => job in x.jobs).forEach((x) => {
    const l = said[job + ' ' + x.id] = line(job, what, x.id), same = enough(make({ job, kind: 'tech', [what]: [x.id] })).join(' ') === enough(make({ job, kind: 'tech' })).join(' ');
    if (/stays the same/.test(l) !== same) bad.push(job + ' ' + x.id + ': ' + l);
  })));
  check('the line says that nothing changes only when nothing does (' + Object.keys(said).length + ' choices)', !bad.length && Object.keys(said).length > 400, bad.length + ' ' + bad.slice(0, 5).join(' | '));
  same('a topic that only comes earlier is named', [line('bizops', 'tools', 'excel', 'all'), line('ie', 'tools', 'sql', 'all')], ['Puts Excel earlier.', 'Puts SQL earlier.']);
  same('and a choice with single questions has its own name', [said['gtm clay'], line('gtm', 'tools', 'clay', 'all')], ['Adds 1 question on Clay.', 'Puts Clay earlier.']);
  same('when only other questions move, it says that too', said['controls p6'], 'The same questions, in a slightly different order.');
}

// ---------------------------------------------------------------- any mix of parts
// 260 plans with parts taken at random, always the same ones: jobs, cards, specialties, tools, a posting, an own specialty, a second
// interview, changed topics and questions, pins and moves, in every round and time. Each must have sets, no question twice, and no error.
// Then one part is taken away, and the plan must be as if that part had never been there.
{
  const box = {}, H = page(box), S = H.StudyPlan, B = H.Ask, F = H.FOCUS, bad = [], left = [], other = [], JOBS = H.PATHS.jobs.map((j) => j.id), TOPICS = H.SUBJECTS.flatMap((g) => g.list.map((s) => s.id));
  let seed = 20261224;
  const n = (max) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * max); }, one = (l) => l[n(l.length)], some = (l, max) => Array.from({ length: n(max + 1) }, () => one(l)).filter((x, i, a) => a.indexOf(x) === i);
  // The own specialties change topics and questions that the tools bring as well, so that the two often disagree.
  const names = [...new Set(F.tools.flatMap((x) => x.up.replace(/\?/g, '').split(' ')))], owns = (k) => S.saveOwn({ name: 'Mine ' + k, from: S.choices({ spec: some(F.specialties.map((x) => x.id), 1), tools: some(F.tools.map((x) => x.id), 2), add: some(TOPICS, 2), more: some(names, 5), norm: some(names, 5), drop: some(names, 25) }) });
  const own = Array.from({ length: 8 }, (x, k) => owns(k));
  const question = () => { const t = B.topic(one(TOPICS)), l = t.core.concat(t.extra); return l.length ? B.nameIn(one(l)) : 'dns'; };
  const PARTS = { spec: () => some(F.specialties.map((x) => x.id), 2).concat(some(own, 2)), tools: () => some(F.tools.map((x) => x.id), 4), post: () => some(TOPICS, 8), add: () => some(TOPICS, 3).concat(n(2) ? question() : []), more: () => some(TOPICS, 3).concat(n(2) ? question() : []), norm: () => some(TOPICS, 2).concat(n(2) ? question() : []), drop: () => some(TOPICS, 4).concat(n(2) ? question() : []),
    pin: () => (n(3) ? [] : [n(2) ? one(TOPICS) : question()]), move: () => (n(3) ? [] : [one(TOPICS) + one(['<', '>']) + (1 + n(90)), question() + one(['<', '>']) + (1 + n(16))]), also: () => (n(4) ? [] : [n(2) ? { job: one(JOBS), kind: one(KINDS) } : { card: one(H.CARDS).id, kind: one(KINDS) }]) };
  const KINDS = ['recruiter', 'test', 'tech', 'final'], TIMES = ['1h', '4h', '1d', '2d', 'all'], shape = (p) => JSON.stringify([p.enough, p.minutes, p.sets.map((s) => s.refs)]);
  let sets200 = 0, written = 0, equal = 0;
  for (let i = 0; i < 260; i++) {
    const what = n(10), m = what ? { kind: one(KINDS) } : {}, time = one(TIMES), use = Object.keys(PARTS).filter(() => n(3) > 0);
    if (what > 8) m.card = one(H.CARDS).id; else if (what > 1) m.job = one(JOBS);
    use.forEach((f) => { m[f] = PARTS[f](); });
    const c = S.choices(m), says = JSON.stringify(c) + ' ' + time;
    try {
      const p = B.plan({ choices: c, time }), refs = p.sets.flatMap((s) => s.refs), empty = !m.job && !m.card && !m.kind && !(c.also.length + c.spec.length + c.tools.length + c.post.length + c.add.length + c.more.length);
      sets200 += p.sets.length;
      if (!p.sets.length && !empty) bad.push('no sets: ' + says);
      if (new Set(refs).size !== refs.length) bad.push('a question twice: ' + says);
      if (refs.some((r) => !B.topicOf(r) || S.levelOf(S.levels(c), B.nameIn(r), B.topicOf(r)) === 'off')) bad.push('a question that is off: ' + says);
      if (!(p.minutes >= 0) || p.sets.some((s) => !s.title || !s.parts.length)) bad.push('a set without a title or parts: ' + says);
      // A link writes the own specialties out, because another device does not have them, and so does deleting one. The plan is the same.
      if (!empty) [S.ofLink(new URLSearchParams(S.linkOf(c, time))).m].concat(c.spec.filter((x) => own.includes(x)).map((x) => S.whole(c, x))).forEach((x, k) => {
        const q = B.plan({ choices: x, time }), L = [S.levels(c), S.levels(x)], all = [...new Set(refs.concat(q.sets.flatMap((s) => s.refs)))];
        if (all.some((r) => S.levelOf(L[0], B.nameIn(r), B.topicOf(r)) !== S.levelOf(L[1], B.nameIn(r), B.topicOf(r)))) other.push((k ? 'deleted' : 'link') + ': ' + says);
        if (!k) { written++; if (shape(q) === shape(p)) equal++; }
      });
      // The parts are taken out one by one in the saved plan, and compared with a plan that never had them.
      const f = one(use.length ? use : ['spec']), never = Object.assign({}, m); delete never[f];
      if (i % 2) { S.saveMix(Object.assign({}, c, { name: 'x' })); const x = S.mixOf('x'); x[f] = []; S.saveMix(x); if (shape(B.plan({ mix: 'x', time })) !== shape(B.plan({ choices: S.choices(never), time }))) left.push(f + ': ' + says); }
    } catch (e) { bad.push(e.message + ': ' + says); }
  }
  check('260 mixed plans have sets, no question twice, nothing that is off, and no error (' + sets200 + ' sets)', !bad.length, bad.length + ' ' + bad.slice(0, 3).join(' | '));
  check('a link opens the same plan, and deleting an own specialty leaves it as it was: every question on the same level', !other.length, other.length + ' ' + other.slice(0, 3).join(' | '));
  check('and after a link nearly always in the same sets (' + equal + ' of ' + written + ')', equal > written * 0.9);
  check('a part that is taken away leaves nothing behind', !left.length, left.length + ' ' + left.slice(0, 3).join(' | '));
}

end();
