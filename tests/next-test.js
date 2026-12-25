// Tests what comes next in a plan (Practice.next in site/practice.js): the one step on the main button of My plan, of the start page and of the
// last screen of every practice. The clock decides it: the times are in site/day.js, and tests/day-test.js tests them. Here every step has
// its words, its button and an address that exists, at any time of the day, and the pages never disagree.
// Run from the repository root: node tests/next-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path');
const { SITE, page, tally } = require('./lib/page.js'), { check, same, end } = tally(), { into } = require('./lib/written.js');
const MIN = 60000, HOUR = 60 * MIN, KINDS = ['recruiter', 'test', 'tech', 'final'], TIMES = ['1h', '4h', '1d', '2d', 'all'], LEFT = { '1h': 1, '4h': 4, '1d': 29, '2d': 53, all: 0 };
const at = (d, h) => new Date(2027, 0, 10 + d, Math.floor(h), Math.round((h % 1) * 60)).getTime();
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const hrefs = (h) => (h.match(/href="[^"]*"/g) || []).map((x) => x.slice(6, -1).replace(/&amp;/g, '&')), flat = (l) => [].concat(...l);

// reader(o, left, t): someone who has this plan at the time t, with the interview so many hours later (0: no time is known).
// mix: the choices of a plan of your own, such as one with two interviews.
function reader(o, left, t, mix) {
  const w = page(into({})); ['plan.html', 'index.html'].forEach(w.draws);
  if (mix) w.StudyPlan.saveMix(Object.assign({ name: o.mix }, mix));
  const A = w.Ask, r = { w, o: Object.assign({ role: w.StudyMap.job((mix || o).job).role }, o), now: t };
  r.to = (x) => { r.now = x; w.clock(x); }; r.to(t);
  w.StudyPlan.setInterview(r.o, left ? t + left * HOUR : 0);
  r.plan = () => { A.useLog(); return A.plan(r.o); };
  r.next = () => w.Practice.next(r.o, r.now, r.plan());
  // Reads the answers of a set and says them, in so many minutes. The first ones (miss) are rated Not yet when they are said.
  r.read = (num, min) => { const l = r.plan().sets[num - 1].refs, t0 = r.now; l.forEach((ref, i) => { w.clock(t0 + (i + 1) * min * MIN / l.length); A.rate(ref, 'got', { secs: 30 }); }); r.to(t0 + min * MIN); };
  r.say = (num, min, miss) => { const l = r.plan().sets[num - 1].refs, t0 = r.now; l.forEach((ref, i) => { w.clock(t0 + (i + 1) * min * MIN / l.length); A.rate(ref, i < (miss || 0) ? 'again' : 'got', { secs: 60 }); }); r.to(t0 + min * MIN); A.mark(r.o, num, 'mocked'); };
  r.set = (num, min, miss) => { r.read(num, min / 2); r.say(num, min / 2, miss); };
  r.over = (id) => { id = id || r.next().id; if (!id) throw new Error('nothing to mark as done: ' + r.next().title); w.Day.mark({ o: r.o }, id); };
  // The two cards: My plan and the start page.
  r.cards = () => [w.PlanPage.next(r.plan(), r.now), w.HomePage.next(r.plan(), A.due(r.now, r.o).length)];
  return r;
}

// ---------------------------------------------------------------- every seventh plan, at some hours of its day
{
  const jobs = page().StudyMap.jobs(), bad = {}, seen = {}, files = {}, there = (f) => (f in files ? files[f] : (files[f] = fs.existsSync(path.join(SITE, f)))), FORBID = /undefined|NaN|\[object|[\u2013\u2014\u2190-\u21ff\u2705]/, KIND = ['set', 'repeat', 'story', 'employer', 'sheet', 'last', 'break', 'free', 'night', 'done', 'more'];
  const no = (rule, r, x) => { (bad[rule] = bad[rule] || []).push([r.o.job, r.o.kind, r.o.time, new Date(r.now).toTimeString().slice(0, 5), x].join(' ')); };
  let n = 0, all = 0;
  jobs.forEach((j) => KINDS.forEach((kind) => TIMES.forEach((time) => {
    if (all++ % 7) return;
    const hours = LEFT[time] > 24 ? [9, 9.55, 13, 20.5, 23, 24.5, 33, 24 + 13.8] : LEFT[time] ? [9, 9.55, 9 + LEFT[time] * 0.8, 9 + LEFT[time] - 0.15] : [9, 9.55, 15, 23], r = reader({ job: j.id, kind, time }, LEFT[time], at(0, 9)), w = r.w, first = r.plan();
    hours.forEach((h, i) => {
      // One set more is done each time, with two answers that were missed.
      if (i && first.sets[i - 1]) first.sets[i - 1].refs.forEach((ref, k) => { w.clock(at(0, hours[i - 1]) + (k + 1) * 6 * MIN); w.Ask.rate(ref, k < 2 ? 'again' : 'got', { secs: 60 }); });
      if (i && first.sets[i - 1]) w.Ask.mark(r.o, i, 'mocked');
      r.to(at(0, h));
      const p = r.plan(), x = w.Practice.next(r.o, r.now, p), d = w.Day.list(p, r.now)[0], c = r.cards(), words = [x.title, x.line, x.label || ''].join(' '), later = !!d && d.day > 0;
      n++; seen[x.kind] = (seen[x.kind] || 0) + 1;
      if (KIND.indexOf(x.kind) < 0 || !x.title || !x.line) no('a step has a kind, a title and a line', r, JSON.stringify(x));
      if (!!x.href !== !!x.label || (!x.href !== /^(night|free)$/.test(x.kind))) no('a button has a text and an address, and only at night and in free time there is none', r, JSON.stringify(x));
      if (FORBID.test(words)) no('no broken words', r, words);
      if (x.line.length > 170) no('a line is short', r, x.line);
      if (w.StudyPlan.over(r.o, r.now) ? !/set|done/.test(x.kind) : later ? !/night|done/.test(x.kind) : d && x.kind !== d.kind && !(d.kind === 'break' && /free|done/.test(x.kind))) no('it is the first step of the day', r, x.kind + ' and not ' + (d && d.kind));
      c.forEach((h2) => {
        const main = (h2.match(/class="btn primary/g) || []).length, k = plain(h2);
        if (main !== (x.href ? 1 : 0) && x.kind !== 'done') no('one main button', r, k);
        if (x.kind !== 'done' && !k.includes(x.title)) no('My plan and the start page have the same step', r, k + ' | ' + x.title);
        if (FORBID.test(k)) no('no broken words on a card', r, k);
        hrefs(h2).forEach((y) => { if (y.charAt(0) !== '#' && !there(y.split(/[?#]/)[0])) no('every address exists', r, y); });
      });
    });
  })));
  ['a step has a kind, a title and a line', 'a button has a text and an address, and only at night and in free time there is none', 'no broken words', 'a line is short', 'it is the first step of the day', 'one main button', 'My plan and the start page have the same step', 'no broken words on a card', 'every address exists'].forEach((rule) => { check(rule + ' (' + n + ' moments)', !bad[rule], bad[rule] && bad[rule].length + ': ' + bad[rule].slice(0, 3).join(' || ')); });
  check('these moments had every kind of step', ['set', 'repeat', 'story', 'last', 'break', 'night'].every((k) => seen[k]), JSON.stringify(seen));
}

// ---------------------------------------------------------------- one day
{
  // Nine in the morning, the interview is tomorrow at two.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 29, at(0, 9)), P = r.w.Practice, one = r.plan().sets;
  let n = r.next();
  same('the day begins with set 1', [n.kind, n.set, n.label], ['set', 1, 'Start']);
  r.set(1, 45, 0); n = r.next();
  same('after 45 minutes of work it is time for a break', [n.kind, n.title, n.label, n.over, n.id], ['break', 'Break, 10 min', 'Continue', true, 'break']);
  check('... which says when it goes on, and with what', /At 9:55 AM: (set 2, |my stories)/.test(n.line), n.line);
  const [plan] = r.cards();
  check('... and its button opens the next step and ends the break', new RegExp('data-over="break" data-of="job:aws-support:tech"').test(plan) && hrefs(plan)[0] === n.href && !/Mark as done/.test(plain(plan)), plain(plan) + ' ' + hrefs(plan)[0]);
  r.over(); n = r.next(); check('a break that is over does not come again', n.kind !== 'break', n.title);
  r.w.Day.unmark({ o: r.o }, 'break'); same('Undo brings it back', r.next().kind, 'break'); r.over('break');
  if (r.next().kind === 'story') {
    n = r.next();
    check('your stories have an end that no answer shows: "Mark as done"', /^behavioral\.html/.test(n.href) && /About \d+ min\.$/.test(n.line) && /Mark as done/.test(plain(r.cards()[0])) && /Mark as done/.test(plain(r.cards()[1])), n.line + ' ' + plain(r.cards()[1]));
    r.to(r.now + 25 * MIN); r.over(); check('... and then the next step', r.next().id !== n.id, r.next().title);
  }
  r.over('break'); r.set(2, 40, 3); r.over('break'); r.set(3, 35, 3);
  r.to(at(0, 13)); n = r.next();
  same('when enough missed questions wait, they come first', [n.kind, n.id, n.count.kind, n.label], ['repeat', 'repeat', 'repeat', 'Start']);
  check('... as one practice, only with the ones that wait', /^practice\.html\?again=1&job=aws-support&kind=tech&time=1d.*&n=6/.test(n.href) && /^6 questions, about 10 min\. /.test(n.line) && n.count.max === 6, n.href + ' ' + n.line);
  check('... "Later" puts it off, for an hour', /Later/.test(plain(r.cards()[0])) && (r.over(), r.next().kind !== 'repeat') && (r.to(r.now + 61 * MIN), r.next().kind === 'repeat'), plain(r.cards()[0]));
  // The same practice, begun: two of six are answered.
  r.w.Prep.update((s) => { s.flows = { f1: { t: r.now, u: r.now, done: {}, steps: [{ name: 'Mock interview', line: '6 questions.', label: 'Start', href: 'mock.html?list=x&flow=f1-0' }], got: { 0: [2, 6] }, of: r.o, name: 'Repeat' } }; });
  n = r.next(); same('a repeat that was begun goes on', [n.kind, n.label, n.href, /^2 of 6 answered/.test(n.line), !!n.count], ['repeat', 'Continue', 'mock.html?list=x&flow=f1-0', true, false]);
  r.w.Prep.update((s) => { delete s.flows; });
  r.to(at(0, 20.1)); while (/story|break/.test(r.next().kind)) r.over(); n = r.next();
  check('in the evening the questions of the day come once more, any of them', n.kind === 'repeat' && n.title === 'Repeat today\'s questions' && /^practice\.html\?again=all&/.test(n.href) && n.count.max === 15, n.title + ' ' + n.href + ' ' + JSON.stringify(n.count));
  r.to(at(0, 23.2)); n = r.next();
  same('at night nothing more, and no button', [n.kind, n.title, n.href, n.other.map((x) => x[0])], ['night', 'Go on tomorrow at 9:00 AM', undefined, ['Start set 4 now']]);
  check('... it says why, and what comes first', /^That's enough for today, and sleep helps you keep what you learned\. First: a repeat of today's questions\.$/.test(n.line), n.line);
  r.to(at(1, 0.5)); n = r.next();
  same('after midnight it is the same night', [n.kind, n.title, /yesterday's questions/.test(n.line)], ['night', 'Go on at 9:00 AM', true]);
  r.to(at(1, 9)); n = r.next();
  same('the morning begins with the questions of the day before', [n.kind, n.title], ['repeat', 'Repeat yesterday\'s questions']);
  r.to(at(1, 13.85)); n = r.next();
  same('ten minutes before the interview', [n.kind, n.title, /^brief\.html/.test(n.href), n.id], ['last', 'Last 10 minutes', true, '']);
  check('... with nothing to tick', !/Mark as done|Later/.test(plain(r.cards().join(' '))), plain(r.cards()[0]));
  r.to(at(1, 16)); n = r.next();
  same('after the interview it goes on as without a limit: first what waits', [n.kind, n.label], ['repeat', 'Start']);
  r.over(); while (/story|break|employer/.test(r.next().kind)) r.over(); n = r.next(); same('... and then your stories and the next set', [n.kind, n.set], ['set', 4]);
  check('a set that is done stays done', one.length > 4 && P.next(null) === null);
}
{
  // The interview time has passed, and the reader goes on: the extra sets come by themselves, and then there are more questions.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 20, at(0, 14)), p = r.plan(), go = () => { while (/repeat|story|break|employer|free/.test(r.next().kind) && r.next().id) r.over(); return r.next(); };
  for (let i = 1; i <= p.enough; i++) r.set(i, 10);
  r.to(at(2, 11)); let n = go(); same('after the interview the extra sets go on by themselves', [n.kind, n.set], ['set', p.enough + 1]);
  check('... on both cards', r.cards().every((c) => plain(c).includes('Set ' + (p.enough + 1) + ':')), plain(r.cards()[1]));
  for (let i = p.enough + 1; i <= p.sets.length; i++) r.set(i, 5);
  r.to(at(3, 11)); n = go();
  same('... and with all sets done it offers more questions, not the same ones again', [n.kind, n.label, /^\d+ more questions for this job, the most asked first\.$/.test(n.line), /[?&]time=all/.test(n.href)], ['more', 'Add more sets', true, true]);
  check('... on both cards too', r.cards().every((c) => /All sets of this plan are done \d+ more questions .* Add more sets/.test(plain(c))), plain(r.cards()[0]));
}
{
  // Eleven at night, and nothing was done yet.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 15, at(0, 23.1)), n = r.next();
  check('who opens the plan at night goes to bed first, and can begin anyway', n.kind === 'night' && /^It's late, and you learn more after a night of sleep\. First: set 1, /.test(n.line) && n.other[0][0] === 'Start set 1 now', n.kind + ' ' + n.line);
}
{
  // The evening: "Later" works there too, a question that was answered a moment ago does not come again, and a set that was begun goes on.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 24, at(0, 14)), into20 = (x) => { while (/story|break|employer/.test(r.next().kind)) r.over(); };
  r.set(1, 45, 2); r.to(at(0, 20.25)); into20(); let n = r.next();
  check('in the evening the set of the afternoon comes once more', n.kind === 'repeat' && n.count.max === 5, n.kind + ' ' + n.title);
  r.over(); n = r.next();
  same('... "Later" puts it off there too, and the next set is one tap away', [n.kind, n.title, n.other.map((x) => x[0])], ['free', 'Free until 9:15 PM', ['Start set 2 now']]);
  check('... and says what comes then', n.line === 'Then: a repeat of today\'s questions.', n.line);
  r.to(at(0, 21.1)); same('... it stays away for the whole hour', r.next().kind, 'free');
  r.to(at(0, 21.3)); same('... and comes back after it', r.next().kind, 'repeat');
  const s2 = r.plan().sets[1];
  r.w.Prep.update((s) => { s.flows = { f2: { t: r.now, u: r.now, done: {}, steps: [{ name: 'Read the answers', line: '5 questions.', label: 'Start', href: 'learn.html?set=2&flow=f2-0' }, { name: 'Mock interview', line: '5 questions.', label: 'Start', href: 'mock.html?set=2&flow=f2-1' }], got: {}, set: { o: r.o, plan: r.w.StudyPlan.key(r.o), num: 2, key: s2.key }, name: 'Set 2' } }; });
  r.w.Day.mark({ o: r.o }, 'repeat'); r.read(2, 25); r.w.Prep.update((s) => { s.flows.f2.done = { 0: true }; s.flows.f2.u = r.now; });
  into20(); n = r.next();
  same('a set that was begun in the evening goes on, and its answers do not come again at once', [n.kind, n.set, n.label], ['set', 2, 'Continue']);
  r.say(2, 15, 1); r.w.Prep.update((s) => { delete s.flows; }); into20(); n = r.next();
  check('... also not right after it', n.kind === 'free' || n.kind === 'night', n.kind + ' ' + n.title);
}
{
  // The last hour before the interview.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 24, at(0, 14));
  r.set(1, 45, 2); r.to(at(1, 12.9)); let n = r.next();
  check('in the last hour the questions come once more', n.kind === 'repeat', n.kind + ' ' + n.title);
  r.over(); n = r.next(); check('... and "Later" leads to the next step', n.kind !== 'repeat' && !!n.label, n.kind + ' ' + n.title);
}
{
  // An hour of work on something else, and then a call in one hour: its first set comes all the same, without a break before it.
  const bad = [];
  ['aws-support', 'data-analyst', 'dc-tech', 'pm', 'swe'].forEach((job) => KINDS.forEach((kind) => [20, 30, 45, 60, 90].forEach((min) => {
    const w = page(into({})), role = w.StudyMap.job(job).role, o = { job, kind, time: '1h', role }, t = at(0, 11);
    for (let m = min; m > 0; m -= 3) { w.clock(t - m * MIN); w.Prep.record({ kind: 'quiz', id: 'q' + m, topic: 'dns', ok: true, secs: 60 }); }
    w.clock(t); w.StudyPlan.setInterview(o, t + HOUR); w.Ask.useLog();
    const l = w.Day.list(w.Ask.plan(o), t);
    if (!l.some((y) => y.kind === 'set') || l[l.length - 1].kind !== 'last') bad.push([job, kind, min, l.map((s) => s.id).join('+')].join(' '));
  })));
  check('a plan of one hour has its set, also right after other work', !bad.length, bad.length + ': ' + bad.slice(0, 4).join(', '));
}
{
  // A task that went wrong comes back with the questions.
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 29, at(0, 9)), A = r.w.Ask;
  r.set(1, 45, 3); r.over('break'); r.set(2, 40, 3); r.over('break'); r.to(at(0, 11));
  const task = A.taskPick ? null : flat(r.plan().sets.map((s) => s.refs)).map(A.topicOf).map((t) => A.topic(t).cases[0]).filter(Boolean)[0];
  if (task) A.rate(task, 'again', { secs: 300 });
  r.to(at(0, 12.2)); ['story:1', 'story:2'].forEach((id) => r.over(id));
  const n = r.next();
  check('a missed task comes with the repeat, with its minutes', !!task && n.kind === 'repeat' && /^\d+ questions and a task that you missed, about \d+ min\. /.test(n.line), task + ' ' + n.kind + ' ' + n.line);
}
{
  // An online test: a quick quiz takes the place of the repeat.
  const r = reader({ job: 'aws-support', kind: 'test', time: '1d' }, 29, at(0, 9));
  r.set(1, 40, 0); r.set(2, 40, 0); r.to(at(0, 20.2));
  const n = r.next();
  check('before an online test the repeat is a quick quiz', n.kind === 'repeat' && /^Quick quiz on /.test(n.title) && /^practice\.html\?again=/.test(n.href) && n.count.max == null, n.kind + ' ' + n.title + ' ' + n.href);
}
{
  // One plan for two interviews. Every step keeps its address, and the ticks stand with it.
  const r = reader({ mix: 'Both', time: '1d' }, 29, at(0, 9), { job: 'aws-support', kind: 'recruiter', also: [{ job: 'devops', kind: 'tech' }] }), l = [];
  for (let i = 0; i < 14; i++) {
    const n = r.next(), c = r.cards(); l.push(n);
    if (!c.every((h) => plain(h).includes(n.title))) l.push({ kind: 'other card', href: 'x' });
    if (n.kind === 'set') r.set(n.set, 40, 3); else if (n.id) { r.to(r.now + 10 * MIN); r.over(n.id); } else break;
  }
  check('a plan with two interviews has the same steps, with its own address', ['set', 'break', 'story', 'repeat'].every((k) => l.some((n) => n.kind === k)) && l.every((n) => !n.href || /[?&]mix=Both&/.test(n.href) || /^behavioral\.html/.test(n.href)), l.map((n) => n.kind + ' ' + n.href).join(' | '));
  check('... and its own ticks', Object.keys(r.w.Prep.load().planDone['mix:Both']).some((k) => /^day:break/.test(k)) && Object.keys(r.w.Prep.load().planDone).join() === 'mix:Both', JSON.stringify(Object.keys(r.w.Prep.load().planDone['mix:Both']).filter((k) => /^day/.test(k))));
}
{
  // Everything is done.
  const r = reader({ job: 'aws-support', kind: 'recruiter', time: '1d' }, 29, at(0, 9)), p = r.plan();
  const rest = () => { for (let i = 0; i < 12 && r.next().id; i++) r.over(); };
  p.sets.forEach((s) => { if (s.num <= p.enough) { rest(); r.set(s.num, 40, 0); } });
  rest();
  const n = r.next(), [plan, start] = r.cards();
  check('when all is done, there is free time and the full mock interview', n.kind === 'done' && /^Free until \d+:\d\d [AP]M\. You can also do a full mock interview\.$/.test(n.line) && /Start the mock interview/.test(plain(plan)) && plain(start).includes(p.enough + ' sets are done'), JSON.stringify(n) + ' ' + plain(plan));
}
{
  // What can follow the sets that are enough: an extra set, or the other round of the same job.
  const done = (o, hours, all, mix) => {
    const r = reader(o, hours, at(0, 9), mix), p = r.plan(), rest = () => { for (let i = 0; i < 12 && r.next().id; i++) r.over(); };
    p.sets.forEach((s) => { if (all || s.num <= p.enough) { rest(); r.set(s.num, 20, 0); } });
    rest();
    return r;
  }, extra = (r) => (r.next().extra || []).join(' '), tech = { job: 'dc-tech', kind: 'tech', time: 'all', role: 'dc-tech' };
  const call = done({ job: 'dc-tech', kind: 'recruiter', time: '1d' }, 29);
  same('after a recruiter plan the technical round comes before its rare questions', extra(call), 'Extra: the technical round practice.html?set=1&go=1&job=dc-tech&kind=tech&time=all&role=dc-tech');
  check('... as a quiet link on My plan, beside the full mock interview', hrefs(call.cards()[0]).includes(call.next().extra[1]) && /Start the mock interview .*Extra: the technical round$/.test(plain(call.cards()[0])), plain(call.cards()[0]));
  call.w.Ask.mark(tech, 1, 'mocked');
  check('... and later it goes on with the next set there', /^Extra: the technical round, set 2 practice\.html\?set=2&/.test(extra(call)), extra(call));
  check('that round has no interview time yet, so its days are not counted', !call.w.StudyPlan.interviewAt(tech) && call.w.StudyPlan.interviewAt(call.o) > call.now);
  const round = done({ job: 'procure', kind: 'tech', time: '1d' }, 29), left = round.plan();
  same('in a technical plan the extra sets come first', extra(round).split(' practice')[0], 'Extra: set ' + (left.enough + 1));
  same('... and the final loop when none is left', extra(done({ job: 'procure', kind: 'tech', time: '1d' }, 29, true)).split('&role')[0], 'Extra: the final loop practice.html?set=1&go=1&job=procure&kind=final&time=all');
  // Less than an hour free: no time for another round.
  const near = done({ job: 'dc-tech', kind: 'recruiter', time: '4h' }, 4), seen = [];
  for (let h = 10; h < 13; h += 1 / 12) { near.to(at(0, h)); const n = near.next(), m = /^Free until (\d+):(\d\d)/.exec(n.line); if (n.kind === 'done' && m) seen.push([(Number(m[1]) + Number(m[2]) / 60 - h) * 60 > 59, / the technical round/.test((n.extra || [''])[0])]); }
  check('with less than an hour free it is the extra set', seen.some((x) => x[0]) && seen.some((x) => !x[0]) && seen.every((x) => x[0] === x[1]), JSON.stringify(seen));
  const both = done({ mix: 'Both', time: '1d' }, 29, true, { job: 'dc-tech', kind: 'recruiter', also: [{ job: 'dc-tech', kind: 'tech' }] });
  check('a plan that has both rounds offers neither again', both.next().kind === 'done' && !/ round| loop/.test(extra(both)), extra(both));
}
{
  // The sets were done on the day before, and nothing waits. In the daytime there is always something to do.
  const r = reader({ job: 'aws-support', kind: 'recruiter', time: '1d' }, 29, at(0, 9)), p = r.plan();
  p.sets.forEach((s) => { if (s.num <= p.enough) r.w.Ask.mark(r.o, s.num, 'mocked'); });
  for (let i = 0; i < 12 && r.next().id; i++) r.over();
  same('a day with nothing left has the full mock interview', [r.next().kind, r.next().line], ['done', 'Now a full mock interview.']);
  r.to(at(0, 22)); same('... but not at night', r.next().kind, 'night');
}
{
  const r = reader({ job: 'aws-support', kind: 'tech', time: '1d' }, 0, at(0, 9));
  same('a plan without an interview time has a day too', [r.next().kind, r.next().set], ['set', 1]);
  r.w.Day = null; r.w.window.Day = undefined;
  same('a page without the timetable still has the next set', [r.next().kind, r.next().set], ['set', 1]);
}
end();
