// Tests the day of a plan (site/day.js): the times of its sets, and of the breaks, the repeats and your stories between them. Readers with a
// clock of their own follow the list, start late, stop in between or have many old answers.
// Run from the repository root: node tests/day-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path');
const { SITE, page, tally } = require('./lib/page.js'), { check, same, end } = tally(), W = page(), CLOCK = W.PLANS.clock, { WRITTEN } = require('./lib/written.js');
const MIN = 60000, HOUR = 60 * MIN, KINDS = ['recruiter', 'test', 'tech', 'final'], HOURS = { '1h': 1, '4h': 4, '1d': 24, '2d': 48, all: 0 };
const day = (d, time) => new Date('2027-01-' + (10 + d) + 'T' + time).getTime(), MORNING = day(1, '09:00');
const clock = (t) => new Date(t).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' }), say = (s) => clock(s.at) + ' ' + s.min + ' min ' + s.id + (s.n ? ' (' + s.n + ')' : ''), ids = (l) => l.map((s) => s.id).join(' ');
const sum = (l, f) => l.reduce((a, x) => a + f(x), 0), only = (l, kind) => l.filter((s) => s.kind === kind), hourOf = (t) => new Date(t).getHours() + new Date(t).getMinutes() / 60;

// ---------------------------------------------------------------- readers
// reader({ job, kind, time, start, hours, blank }): someone who opens a plan at this moment, with the interview so many hours later (0: no time is
// known). blank: they have not written their stories yet.
function reader(x) {
  const w = x.w || page(), o = { job: x.job || 'aws-support', kind: x.kind || 'tech', time: x.time || '1d' }, A = w.Ask, r = { w, o, start: x.start || MORNING }, hours = x.hours == null ? HOURS[o.time] : x.hours;
  o.role = w.StudyMap.job(o.job).role;
  r.name = [o.job, o.kind, o.time, clock(r.start), hours + ' h'].join(' ');
  r.wait = (t) => { r.now = t; w.clock(t); };
  r.wait(r.start); r.end = hours ? r.start + hours * HOUR : 0;
  w.StudyPlan.setInterview(o, r.end);
  if (!x.blank) w.Prep.update((s) => { s.beh = WRITTEN; });
  // The plan and its list, as a page sees them that was just opened.
  r.plan = () => { A.useLog(); return (r.p = A.plan(o)); };
  r.list = () => w.Day.list(r.plan(), r.now);
  r.rate = (ref, good, t, more) => { w.clock(t); A.rate(ref, good ? 'got' : 'again', Object.assign({ secs: 60 }, more)); };
  // A set: the cheat sheet when it has one, then read the answers, and then say them. One in three is missed the first time, and comes once
  // more at the end.
  r.set = (num, min) => {
    const s = r.p.sets[num - 1], n = s.refs.length, first = sum(r.p.sets.slice(0, num - 1), (y) => y.refs.length), sheet = s.sheet && !s.parts[0].done ? 15 : 0, t = r.now + sheet * MIN, half = (min - sheet) * MIN / 2, missed = (i) => (first + i) % 3 === 2;
    if (sheet) { w.clock(t); w.StudyPlan.tick(o, 'sheet', true); }
    s.refs.forEach((ref, i) => r.rate(ref, true, t + (i + 1) * half / n, { secs: 0 }));
    s.refs.forEach((ref, i) => r.rate(ref, !missed(i), t + half + (i + 1) * half / (n + 2)));
    s.refs.forEach((ref, i) => { if (missed(i)) r.rate(ref, true, t + 2 * half - MIN, { repeat: true }); });
    r.wait(t + 2 * half); A.mark(o, num, 'mocked');
  };
  r.tell = (n, min) => { const t = r.now; for (let i = 0; i < n; i++) { w.clock(t + (i + 1) * min * MIN / n - 1000); w.Prep.record({ kind: 'beh-story', id: 'conflict', type: 'tell', rate: 'got', secs: 100 }); } r.wait(t + min * MIN); };
  // Does what a step says, in exactly its minutes.
  r.does = (s) => {
    const t = s.at, step = s.min * MIN;
    r.wait(t);
    if (s.kind === 'set') r.set(s.set, s.min);
    else if (s.kind === 'story') r.tell(Math.floor(s.min / 4), s.min);
    else if (s.kind === 'repeat' && r.p.test) for (let i = 0; i < s.n; i++) { w.clock(t + (i + 1) * step / s.n - 1000); w.Prep.record({ kind: 'quiz', id: 'q' + i, topic: 'dns', ok: true, secs: 30 }); }
    else if (s.kind === 'repeat') {
      const known = r.p.sets.flatMap((y) => y.refs).filter((ref) => A.last(ref)).sort((a, b) => A.last(a).at - A.last(b).at);
      [...new Set(A.due(t, o).concat(/again=1/.test(s.href) ? [] : known))].slice(0, s.n).forEach((ref, i) => r.rate(ref, true, t + (i + 1) * step / s.n - 1000));
    } else if (s.kind !== 'break') { w.clock(t + step); w.Day.mark(r.p, s.id); }
    r.wait(t + step);
  };
  // Follows the list until a step of this kind comes, and gives the list then.
  r.until = (kind) => { let l = r.list(); while (l[0].kind !== kind) { r.does(l[0]); l = r.list(); } return l; };
  r.open = () => r.p.sets.filter((s) => !s.done && s.num <= r.p.enough).length;
  return r;
}

// ---------------------------------------------------------------- what is true for every list
const broken = {};
function rules(l, r) {
  const bad = (rule, s) => { (broken[rule] = broken[rule] || []).push(r.name + ' at ' + clock(r.now) + (s ? ': ' + say(s) : '')); }, open = (y) => y.filter((s) => !s.done && s.num <= r.p.enough).map((s) => s.num).join();
  let work = 0, gone = r.p.sets.filter((s) => s.done && s.num <= r.p.enough).length;
  r.first = r.first || (l[0] || {}).at;
  l.forEach((s, i) => {
    const b = l[i - 1], today = b && b.day === s.day, over = s.at + s.min * MIN, first = l.find((y) => y.day === s.day), late = r.end && r.end - over < 15 * HOUR;
    if (s.min < 5 || s.min % 5) bad('minutes', s);
    if (b && (s.at < b.at + b.min * MIN || (today && s.at !== b.at + b.min * MIN))) bad('order', s);
    if (s.kind === 'break' && (!i || today ? b && b.kind === 'break' : true)) bad('breaks', s);
    if (s.kind === 'repeat' && today && b.kind === 'repeat') bad('repeats', s);
    work = s.kind === 'break' ? 0 : (today ? work : 0) + s.min;
    if (work > 85 && !(r.end && r.end - over < 75 * MIN)) bad('pause', s);
    if (r.end && over > r.end) bad('end', s);
    if ((hourOf(s.at) < 9 || hourOf(s.at) >= 23) && !(r.end && r.end - s.at < 3 * HOUR) && s.at - r.now > 6 * HOUR) bad('night', s);
    if (hourOf(first.at) < 20 && hourOf(over - 11 * MIN) >= (late ? 23 : 21)) bad('evening', s);
    if (s.kind === 'set' && r.end && r.end - over < (r.end - r.now < 90 * MIN ? 10 : gone * 2 >= r.p.enough && r.end - r.first > 6 * HOUR ? CLOCK.quiet['1d'] : 40) * MIN) bad('calm', s);
    if (s.kind === 'set') gone++;
  });
  const nums = only(l, 'set').map((s) => s.set), all = nums.concat(l.late).filter((n) => n <= r.p.enough);
  if (all.sort((a, b) => a - b).join() !== open(r.p.sets) || nums.join() !== nums.slice().sort((a, b) => a - b).join()) bad('sets');
  if (r.end && l.length && (l[l.length - 1].kind !== 'last' || l[l.length - 1].at + l[l.length - 1].min * MIN !== Math.floor(r.end / (5 * MIN)) * 5 * MIN)) bad('last');
  if (JSON.stringify(r.w.Day.next(r.p, r.now)) !== JSON.stringify(l[0] || null)) bad('next');
}
const RULES = { minutes: 'every step has 5 minutes or more, in steps of 5', order: 'one step begins where the one before ends, and no two at the same time', breaks: 'no two breaks in a row, and no later day begins with one', repeats: 'no two repeats in a row', pause: 'no more than 85 minutes of work without a break, except right before the interview',
  end: 'nothing goes on after the interview has begun', night: 'nobody studies at night, except right before an early interview', evening: 'a day ends at 9 in the evening, or at most 10 minutes later, and at 11 when the interview is the next morning',
  calm: 'no new set right before the interview, and in the last three hours none once half of them are done', sets: 'every open set has its time once and in order, or is named as too late', last: 'the page "Last 10 minutes" comes last and ends with the interview', next: 'Day.next is the first step of the list' };

// ---------------------------------------------------------------- every job, round and time, begun at four times of the day
let lists = 0, slow = 0;
const links = new Set();
W.StudyMap.jobs().forEach((j, i) => KINDS.forEach((kind) => Object.keys(HOURS).forEach((time) => ['09:00', '13:10', '18:20', '22:10'].forEach((at, k) => {
  // A third of them have less time than the plan says.
  const r = reader({ w: W, job: j.id, kind, time, start: day(1, at), hours: HOURS[time] * ((i + k) % 3 ? 1 : 0.7) }), p = r.plan(), t = process.hrtime.bigint(), l = W.Day.list(p, r.now);
  slow += Number(process.hrtime.bigint() - t) / 1e6; lists++;
  rules(l, r);
  l.forEach((s) => { if (s.href) links.add(s.href + ' ' + r.o.role); });
}))));
check('a list was made for every job, round and time', lists === W.StudyMap.jobs().length * 80, lists);
check('a list is made fast', slow / lists < 40, (slow / lists).toFixed(1) + ' ms on average');
{
  const lost = [...links].filter((x) => { const [href, role] = x.split(' '); return !fs.existsSync(path.join(SITE, href.split(/[?#]/)[0])) || !/[?&]role=/.test(href) || W.OldLinks.fixed(href, role) !== href; });
  check('every step leads to a page that is there, with its role', links.size > 500 && !lost.length, links.size + ', ' + lost.slice(0, 3).join(' | '));
}

// ---------------------------------------------------------------- readers who follow the list see it come true
{
  let steps = 0, moved = 0;
  const much = [];
  ['aws-support', 'ai-eng'].forEach((job) => KINDS.forEach((kind) => ['1h', '4h', '1d', '2d'].forEach((time) => {
    const r = reader({ job, kind, time });
    let was = null, mine = 0, l;
    for (let i = 0; i < 60; i++) {
      l = r.list(); rules(l, r);
      const days = l.map((s) => s.id.replace(/^story:\d+$/, 'story') + '@' + r.w.Day.dayOf(s.at)).join();
      if (was != null && was !== days) mine++;
      if (!l.length || l[0].kind === 'last') break;
      was = days.split(',').slice(1).join(); steps++;
      r.does(l[0]);
    }
    moved += mine;
    if (mine > 2 || l.length !== 1 || r.plan().setsDone < r.p.enough) much.push(r.name + ': ' + mine + ' changes, ' + r.p.setsDone + ' of ' + r.p.enough + ' sets, then ' + ids(l));
  })));
  check('all sets are done at the interview, and only the last page is left', !much.length, much.slice(0, 3).join(' | '));
  check('the rest of the list stays as it was after 19 of 20 steps', moved <= steps / 20, moved + ' changes in ' + steps + ' steps');
}

// ---------------------------------------------------------------- the order of a repeat
{
  const r = reader({ time: '2d' }), A = r.w.Ask, q = r.plan().sets[0].refs, T = r.now;
  const order = (hours) => { r.wait(T + hours * HOUR); return A.due(r.now, r.o).map((x) => q.indexOf(x)).filter((i) => i >= 0).join(''); };
  q.forEach((ref, i) => r.rate(ref, i !== 1 && i !== 3, T + (i + 1) * MIN));
  same('a repeat takes the missed ones first, then the rest, both in the order of the plan', order(5), '13024');
  [5.1, 5.5].forEach((h) => r.rate(q[1], false, T + h * HOUR));
  same('... and one that was missed three times in a row comes last', order(6), '30241');
  r.rate(q[1], false, T + 6.1 * HOUR, { repeat: true }); r.rate(q[1], true, T + 6.2 * HOUR);
  same('... until it was right once', order(8), '30124');
}

// ---------------------------------------------------------------- a day of a technical round
{
  const r = reader({}), l = r.list(), D = W.PLANS.day.tech['1d'], today = l.filter((s) => !s.day), last = l.filter((s) => s.day);
  check('the plan begins with its first set, now', l[0].id === 'set:1' && l[0].at === MORNING, say(l[0]));
  check('all its sets are today, and there is a break of an hour around noon', only(today, 'set').length === r.p.enough && today.some((s) => s.kind === 'break' && s.min === 60 && hourOf(s.at) > 11 && hourOf(s.at) < 14), ids(today));
  check('the stories have the minutes that the plan gives them, in parts between the sets', Math.abs(sum(only(l, 'story'), (s) => s.min) - D.stories) <= 10 && only(today, 'story').length === 2 && today.findIndex((s) => s.kind === 'story') < today.findIndex((s) => s.id === 'set:' + r.p.enough), only(l, 'story').map(say).join(' | '));
  {
    // Its button leads to the questions that practice it, also when the plan has no text about the employer. A card has its own text on My plan.
    const hrefs = (o) => reader(o).list().filter((x) => x.kind === 'employer').map((x) => x.href.replace(/&.*(&step=\w+).*/, '$1')), jobs = W.StudyMap.jobs().map((j) => j.id), odd = [];
    jobs.forEach((job) => { ['tech', 'final', 'recruiter'].forEach((kind) => { const h = hrefs({ job, kind }), want = kind === 'tech' ? /^mock\.html\?refs=hire%23manager,hire%23ask&step=employer$/ : kind === 'final' ? /^mock\.html\?refs=hire%23manager&step=employer mock\.html\?refs=hire%23ask&step=ask$/ : /^mock\.html\?refs=hire%23manager&step=employer plan\.html\S+#about$/; if (!want.test(h.join(' '))) odd.push(job + ' ' + kind + ' ' + h.join(' ')); }); });
    check('"Why this job" and "Your questions" open their questions, for every job and round', !odd.length, odd.slice(0, 2).join(' | '));
  }
  // Two evenings, and the interview the next morning: whoever stops at nine has practiced it too. The first evening has only sets and stories.
  {
    const eve = reader({ time: '2d', start: day(1, '19:00'), hours: 39 }), kinds = () => eve.list().filter((s) => s.day === 0).map((s) => s.kind), first = kinds(); eve.set(1, 45); eve.wait(day(2, '19:00')); const last = kinds();
    check('in a last evening why this job comes between the sets', !first.includes('employer') && last.indexOf('employer') > 0 && last.indexOf('employer') < last.lastIndexOf('set'), first.join(' ') + ' | ' + last.join(' '));
    // Not when a set asks for the reason, and not in the only evening there is: then it takes time from the sets, and brings nothing new.
    const other = reader({ job: 'devops', time: '2d', start: day(1, '19:00'), hours: 39 }), asked = other.plan().sets.slice(0, other.plan().enough).some((s) => s.refs.includes('hire#manager'));
    other.set(1, 45); other.wait(day(2, '19:00')); const late = other.list().filter((s) => s.day === 0).map((s) => s.kind);
    check('... but not when a set asks for the reason', asked && late.includes('set') && !(late.indexOf('employer') >= 0 && late.indexOf('employer') < late.lastIndexOf('set')), asked + ' ' + late.join(' '));
    const one = reader({ time: '1d', start: day(1, '18:00'), hours: 16 }); one.plan(); one.set(1, 45); const only1 = one.list().filter((s) => s.day === 0).map((s) => s.kind);
    check('... and not in the only evening', only1.includes('set') && !(only1.indexOf('employer') >= 0 && only1.indexOf('employer') < only1.lastIndexOf('set')), only1.join(' '));
  }
  check('why this job comes after the last set', today.findIndex((s) => s.kind === 'employer') > today.findIndex((s) => s.id === 'set:' + r.p.enough), ids(today));
  check('in the evening the questions of the day come once more, the last step of the day', today[today.length - 1].kind === 'repeat' && today[today.length - 1].name === 'Repeat today\'s questions' && hourOf(today[today.length - 1].at) === 20 && today[today.length - 1].n === CLOCK.again, say(today[today.length - 1]));
  same('the last morning', [last[0].name, ids(last)], ['Repeat the questions', 'repeat story:last sheet ready last']);
  check('all of it is about as much work as the plan counts', Math.abs(l.work - D.work) <= 45, l.work + ' and ' + D.work + ' min');
  // Two days: first thing on the second day the questions of the first one.
  const l2 = reader({ time: '2d' }).list(), second = l2.filter((s) => s.day === 1);
  check('the second day begins with the questions of the first one', second[0].name === 'Repeat yesterday\'s questions' && second[0].n === CLOCK.old['2d'] && hourOf(second[0].at) === 9, say(second[0]));
  check('... and new sets go on after it', only(second, 'set').length > 0 && only(l2.filter((s) => !s.day), 'set').length > 0);
}
{
  const r = reader({ kind: 'test' }), test = r.list(), call = reader({ kind: 'recruiter' }).list();
  check('an online test has no stories, and a quick quiz in place of each repeat', !only(test, 'story').length && only(test, 'repeat').length > 1 && only(test, 'repeat').every((s) => /^practice\.html\?again=/.test(s.href) && /^Quick quiz/.test(s.name)), only(test, 'repeat').map((s) => s.name).join(' | '));
  check('a recruiter call has why this job and your questions as two steps', /employer .*ask/.test(ids(call)), ids(call));
}

// ---------------------------------------------------------------- your stories, before they are written
{
  // Who has no stories yet writes three of them right after the first set, so that every later mock interview has one to tell.
  const r = reader({ blank: true }), l = r.until('story'), s = l[0], D = W.PLANS.day.tech['1d'];
  same('without stories the first set is followed by writing three of them', [r.p.sets.filter((y) => y.done).length, s.id, s.name, s.min], [1, 'write:3', 'Write my stories', 3 * CLOCK.write]);
  // In support, people were asked about an upset customer (p05) more than about anything else.
  check('... and the button opens the first one that is missing', /^behavioral\.html\?q=p05\b/.test(s.href) && /^Write three true stories/.test(s.line), s.href + ' ' + s.line);
  check('... in the minutes that the plan has for stories', sum(only(l, 'story'), (y) => y.min) <= D.stories, only(l, 'story').map(say).join(' | '));
  rules(l, r);
  // It ends when they are written, or with "Mark as done".
  const mark = (y, id) => { y.wait(y.now + 45 * MIN); y.w.Day.mark(y.p, id); return ids(y.list()); };
  check('"Mark as done" ends it, also when nothing was written', !/write/.test(mark(r, s.id)) && !/story:\d/.test(ids(r.list())), ids(r.list()));
  const two = reader({ blank: true }); two.until('story'); two.w.Prep.update((y) => { y.beh = { stories: { 'pm-s09': WRITTEN.stories['pm-s09'], 'sup-b02': WRITTEN.stories['all-b06'] } }; });
  same('with two stories it is one more, the most asked that is missing', [two.list()[0].id, two.list()[0].min, /q=p05\b/.test(two.list()[0].href)], ['write:1', CLOCK.write, true]);
  two.w.Prep.update((y) => { y.beh = WRITTEN; });
  check('with three it is time to tell them', !/write/.test(ids(two.list())) && /story:1/.test(ids(two.list())), ids(two.list()));
  // A recruiter call asks for two short answers first, and an online test for none.
  const call = reader({ blank: true, kind: 'recruiter' }).list().find((y) => y.kind === 'story');
  same('before a recruiter call the two short answers come first', [call.id, call.name, /^Write two short answers/.test(call.line), /q=all-b02\b/.test(call.href)], ['write:2', 'Write my short answers', true, true]);
  check('an online test has nothing to write', !/write|story/.test(ids(reader({ blank: true, kind: 'test' }).list())));
}

// ---------------------------------------------------------------- short of time
{
  const r = reader({ hours: 3 }), l = r.list(), full = reader({ time: '4h' }).list();
  check('who opens a plan of 1 day three hours before the interview does the first sets, and sees which ones are too late', only(l, 'set').length >= 2 && l.late.length === r.p.enough - only(l, 'set').length && l.late[0] === only(l, 'set').length + 1, ids(l) + ', late ' + l.late);
  check('... still tells stories and says why this job, in less time', only(l, 'story').length && sum(only(l, 'story'), (s) => s.min) < sum(only(full, 'story'), (s) => s.min) && only(l, 'employer').length === 1, ids(l));
  check('... and ends as a plan of 4 hours does', /repeat .*last$/.test(ids(l)), ids(l));
  same('40 minutes before the interview there is one set and the last page', ids(reader({ time: '1h', hours: 0.67 }).list()), 'set:1 last');
  same('10 minutes before it only the last page', ids(reader({ time: '1h', hours: 1 / 6 }).list()), 'last');
  // Late in the evening, with the interview the next day at noon.
  const late = reader({ start: day(1, '22:10'), hours: 14 }).list();
  check('who starts at 10 in the evening goes to bed and starts in the morning', late[0].day === 1 && hourOf(late[0].at) === 9 && late[0].id === 'set:1', say(late[0]));
  const early = reader({ start: day(1, '19:00'), hours: 13 }).list();
  check('before an interview at 8 in the morning the evening is longer', early.some((s) => s.kind === 'set' && !s.day && hourOf(s.at) >= 20) && early.filter((s) => s.day).every((s) => s.kind !== 'set'), early.map(say).join(' | '));
}

// ---------------------------------------------------------------- breaks
{
  const r = reader({});
  let l = r.until('break');
  check('after one or two sets comes a break', l[0].id === 'break' && l[0].at === r.now && r.now - MORNING >= 40 * MIN && r.now - MORNING <= 80 * MIN, say(l[0]));
  r.wait(r.now + 5 * MIN); r.w.Day.mark(r.p, 'break'); l = r.list();
  check('a break that was ticked is over', l[0].kind !== 'break', say(l[0]));
  r.w.Day.unmark(r.p, 'break');
  check('... and comes back when the tick is taken away', r.list()[0].id === 'break');
  r.wait(r.now + 6 * MIN); l = r.list();
  check('10 minutes without an answer were a break too', l[0].kind !== 'break', say(l[0]));
  check('... and nothing else is lost', !l.late.length && only(l, 'set').length === r.open(), ids(l));
  r.wait(r.now + 3 * HOUR); l = r.list();
  check('after three hours away the same sets have new times', l[0].at >= r.now && only(l, 'set').length === r.open() && !l.late.length, ids(l));
}
{
  // Someone who begins the next set without the break is not stopped in the middle of it.
  const r = reader({}), w = r.w, P = w.Prep;
  r.does(r.list()[0]);
  const s = r.plan().sets[1], before = only(r.list(), 'set')[0], link = (n) => P.href('learn.html', 'set=2' + w.StudyPlan.ctx(r.o), r.o.role) + '&n=' + n;
  w.Practice.startFlow(s.parts.map((y, i) => ({ name: y.how, line: y.n + ' questions', label: 'Start', href: i ? 'mock.html?set=2' + w.StudyPlan.ctx(r.o) : link(y.n) })), { plan: w.StudyPlan.key(r.o), key: s.key });
  s.refs.slice(0, 3).forEach((ref, i) => r.rate(ref, true, r.now + (i + 1) * 3 * MIN, { secs: 0 })); r.wait(r.now + 9 * MIN);
  P.update((st) => { const f = Object.values(st.flows)[0]; f.got = { 0: [3, s.refs.length] }; });
  const l = r.list();
  check('a set that was begun goes on, with fewer minutes', before.id === 'set:2' && l[0].id === 'set:2' && l[0].min < before.min, say(before) + ' | ' + say(l[0]));
}

// ---------------------------------------------------------------- what waits from the days before
{
  // A reader with many old answers: 200 questions are due.
  const r = reader({ time: '2d' }), all = r.w.Ask.plan(Object.assign({}, r.o, { time: 'all' })).sets.slice(8).flatMap((s) => s.refs).slice(0, 200);
  all.forEach((ref, i) => r.rate(ref, i % 2, MORNING - 9 * 24 * HOUR + i * MIN)); r.wait(MORNING);
  const l = r.list(), today = l.filter((s) => !s.day);
  rules(l, r);
  check('many old answers: at most 25 of them come first', l[0].kind === 'repeat' && l[0].n === CLOCK.old['2d'] && l[0].name === 'Repeat earlier questions' && r.w.Ask.due(r.now, r.o).length > 100, say(l[0]) + ', due ' + r.w.Ask.due(r.now, r.o).length);
  check('... and all the new sets still have their time', !l.late.length && only(today, 'set').length >= 3, ids(today));
  r.does(l[0]);
  check('... once a day', !/^repeat$/.test(r.list()[0].id), ids(r.list()));
}
{
  // Stories that were told count, wherever that was.
  const r = reader({}), had = sum(only(r.list(), 'story'), (s) => s.min);
  r.tell(6, 25); r.wait(r.now + 15 * MIN);
  check('six stories told are one part less', sum(only(r.list(), 'story'), (s) => s.min) === had - 25, had + ' and ' + sum(only(r.list(), 'story'), (s) => s.min));
}

{
  // What was done for an interview of last week does not count for this one.
  const r = reader({}), plain = ids(r.list());
  r.wait(MORNING - 6 * 24 * HOUR); r.tell(8, 40); ['employer', 'story:1', 'sheet', 'break'].forEach((id) => r.w.Day.mark(r.p, id));
  r.wait(MORNING);
  same('stories and ticks of an older interview do not count', ids(r.list()), plain);
}
{
  // On the last morning, two steps can also be ticked on the tab Interview of My plan.
  const r = reader({}), tick = (k) => { r.w.StudyPlan.tick(r.o, k, true); return ids(r.list()).replace(/^free /, ''); };
  for (let l = r.list(); !l[0].day; l = r.list()) r.does(l[0]);
  r.wait(r.end - 100 * MIN);
  same('the last morning after a day by the list', ids(r.list()), 'repeat story:last sheet ready last');
  same('... without the cheat sheet once it was read', tick('am:sheet'), 'repeat story:last ready last');
  same('... and without the stories once they were read', tick('am:stories'), 'repeat ready last');
}
{
  // Someone who goes on after the sets that are enough: the extra set that is next has its time, and no other.
  const r = reader({ time: '2d' }), p = r.plan(), extra = p.enough + 1;
  p.sets.slice(0, p.enough).forEach((s) => { s.refs.forEach((ref) => r.rate(ref, true, r.now)); r.w.Ask.mark(r.o, s.num, 'mocked'); });
  check('when the sets that are enough are done, no other set is in the list', !only(r.list(), 'set').length && r.p.roundDone, ids(r.list()));
  p.sets[extra - 1].refs.forEach((ref) => r.rate(ref, true, r.now)); r.w.Ask.mark(r.o, extra, 'mocked');
  same('... after an extra one, the next extra one is', only(r.list(), 'set').map((s) => s.set), [extra + 1]);
}

// ---------------------------------------------------------------- without an interview time, and with two interviews
{
  const r = reader({ time: 'all' }), l = r.list(), nums = only(l, 'set').map((s) => s.set);
  check('without an interview time every set has its day, and there is no end', nums.length === r.p.enough && !l.late.length && !l.some((s) => /^(last|ready|sheet)$/.test(s.id)) && l[l.length - 1].day > 3, nums.length + ' of ' + r.p.enough + ', ' + (l[l.length - 1].day + 1) + ' days');
  const most = (l1, p) => Math.max(...[...new Set(l1.map((s) => s.day))].map((d) => sum(l1.filter((s) => s.day === d && s.kind === 'set'), (s) => p.sets[s.set - 1].refs.length)));
  check('... with at most 25 new questions in a day', most(l, r.p) <= CLOCK.fresh, most(l, r.p));
  const week = reader({ time: 'all', hours: 7 * 24 }), wl = week.list(), tales = only(wl, 'story'), tenth = wl.filter((s) => s.kind === 'set')[9];
  check('also with an interview in a week, when not every set fits', wl.late.length > 0 && most(wl, week.p) <= CLOCK.fresh && wl[wl.length - 1].id === 'last', most(wl, week.p) + ' ' + wl.late.length);
  check('... and your stories are told within the first 10 sets, not in the last days', tales.filter((s) => s.id !== 'story:last').every((s) => s.at < tenth.at + 2 * HOUR) && tales.length > 2, tales.map(say).join(' | '));
  const X = page(), o = { job: 'aws-support', kind: 'recruiter', time: '1d', role: 'support' };
  X.clock(MORNING); X.StudyPlan.saveMix({ name: 'Two', job: 'aws-support', kind: 'recruiter', also: [{ job: 'support', kind: 'final' }], add: [], drop: [] });
  const both = { mix: 'Two', time: '1d', role: 'support' };
  X.StudyPlan.setInterview(both, MORNING + 24 * HOUR); X.StudyPlan.setInterview(o, MORNING + 24 * HOUR);
  const two = X.Day.list(X.Ask.plan(both), MORNING), one = X.Day.list(X.Ask.plan(o), MORNING), min = (y, kind) => sum(only(y, kind), (s) => s.min);
  check('two interviews: the longer time of the two for your stories', min(two, 'story') >= min(one, 'story') && min(two, 'story') >= 40, min(two, 'story') + ' and ' + min(one, 'story'));
  same('a plan without questions has no list', [...X.Day.list({ o, sets: [] }, MORNING)], []);
}

// ---------------------------------------------------------------- a long answer log
{
  const r = reader({ time: '2d' }), refs = r.w.Ask.plan(Object.assign({}, r.o, { time: 'all' })).sets.flatMap((s) => s.refs), log = [];
  for (let i = 0; i < 5000; i++) log.push({ kind: 'say', id: r.w.Ask.keyOf(refs[i % refs.length]), rate: i % 4 ? 'got' : 'missed', at: new Date(MORNING - (5000 - i) * 8 * MIN).toISOString(), secs: 40 });
  r.w.Ask.useLog(log);
  const p = r.w.Ask.plan(r.o), took = Math.min(...[1, 2, 3].map(() => { const t = process.hrtime.bigint(); r.w.Day.list(p, r.now); return Number(process.hrtime.bigint() - t) / 1e6; }));
  check('5,000 answers do not slow it down', took < 400 && r.w.Day.list(p, r.now).length > 10, took.toFixed(0) + ' ms');
}

// ---------------------------------------------------------------- what My plan shows of it
{
  const plain = (h) => h.replace(/<li [^>]* hidden>[\s\S]*?<\/li>/g, '').replace(/<small>|<\/(li|h3|span|small|i|a|p)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;/g, '\'').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
  const draw = (r, st) => { const X = r.w.PlanPage || (r.w.draws('plan.html'), r.w.PlanPage); return { list: X.list(r.plan(), st || {}, r.now), top: X.top(r.plan(), r.now) }; };
  const r = reader({}), l = r.list(), h = draw(r), text = plain(h.list), time = (s) => new Date(s.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  check('each step has its time in the list, and the first one says Now', /^Today 1 Set 1: [^:]* Now /.test(text) && l.slice(1).every((s) => text.includes(time(s))), text.slice(0, 200));
  check('breaks, repeats and stories say how long they take', /Break, 10 min 1\d:\d\d AM/.test(text) && /My stories, 25 min 1\d:\d\d AM/.test(text) && /Long break, 1 h 1\d:\d\d PM/.test(text) && /Repeat today's questions, 50 min 8:00 PM/.test(text) && /Free until 8:00 PM/.test(text), text);
  check('the next day has its name, and the interview ends the list', /Tomorrow Repeat the questions, 40 min 7:35 AM .* Last 10 minutes 8:50 AM Interview 9:00 AM/.test(text), text.slice(-300));
  check('the line at the top counts all of it, without the breaks', plain(h.top).includes('About ' + r.w.Prep.mins(l.work) + ' with repeats and your stories.'), plain(h.top));
  check('a repeat is a link when it is its turn, and not before', !/again=/.test(h.list));
  const guess = reader({}); guess.w.StudyPlan.setInterview(guess.o, 0); guess.w.StudyPlan.startClock(guess.o, MORNING);
  check('a time that is only a guess can be set, and the list says that it is one', /Interview: tomorrow, about 10:00 AM\. Add the exact time/.test(plain(draw(guess).top)) && !/exact/.test(plain(h.top)) && /Interview about 10:00 AM/.test(plain(draw(guess).list)) && !/about/.test(text), plain(draw(guess).top));
  const some2 = reader({}), third = some2.plan().sets[2];
  third.refs.forEach((ref) => some2.rate(ref, true, MORNING)); some2.wait(MORNING);
  check('a set that was read before its turn has its time, and says so', new RegExp('3 Set 3: ' + third.title + ' Answers read 1?\\d:\\d\\d [AP]M').test(plain(draw(some2).list)), plain(draw(some2).list).slice(0, 400));
  const some = reader({ hours: 3 }), late = draw(some), lead = (x) => plain(/<p class="lead">([\s\S]*?)<\/p>/.exec(draw(x).top)[1]);
  check('sets without time have their own heading', /No time left for these \d Set \d: /.test(plain(late.list)), plain(late.list));
  check('... and the line at the top says how many still have time', /^25 questions in 5 sets, the most asked first\. You have time for the first 2, about 2 h \d+ min with repeats and your stories\.$/.test(lead(some)), lead(some));
  some.does(some.list()[0]);
  check('... after a set too', /^1 of 5 sets done\. You have time for 1 more, about /.test(lead(some)), lead(some));
  some.wait(some.end - 12 * MIN);
  same('... and when none has', lead(some), '1 of 5 sets done. There is no time left for another one.');
  const quick = reader({ kind: 'recruiter', time: '1h' });
  check('it names only what the list has', !/stories/.test(ids(quick.list())) && !/your stories/.test(lead(quick)), ids(quick.list()) + ': ' + lead(quick));
  const night = reader({ start: day(1, '01:10'), hours: 12 }), dark = draw(night);
  check('after midnight, the morning that comes is today, at the top and in the list', /Interview: today, 1:10 PM/.test(plain(dark.top)) && /^Today 1 Set 1: [^:]* 9:00 AM /.test(plain(dark.list)), plain(dark.top).slice(-60) + ' / ' + plain(dark.list).slice(0, 80));
  const open = plain(draw(reader({ time: 'all', start: day(1, '22:10') })).list);
  check('a plan without an interview time, begun late in the evening, starts tomorrow', /^Tomorrow 1 Set 1: /.test(open) && / Day 3 /.test(open), open.slice(0, 200));
  const long = reader({ time: '2d', start: day(1, '18:40'), hours: 45 }), few = draw(long).list, many = draw(long, { all: true }).list, rows = (x) => x.replace(/<li [^>]* hidden>[\s\S]*?<\/li>/g, '').split('<li ').length - 1;
  check('a list of two days shows all times of today and tomorrow, and those of the last morning after a tap', /Show all 1\d sets and all times/.test(few) && /Tomorrow Repeat yesterday's questions/.test(plain(few)) && !/Last 10 minutes/.test(plain(few)) && /Last 10 minutes/.test(plain(many)) && rows(few) <= 29 && rows(many) > rows(few) + 8, rows(few) + ' and ' + rows(many));
  const both = plain(draw(reader({ time: '2d' })).list);
  check('... and when tomorrow is too long as well, only the times of its sets', / 8:00 PM Tomorrow \d Set \d: /.test(both) && rows(draw(reader({ time: '2d' })).list) <= 29 && rows(h.list) <= 29 && /Last 10 minutes/.test(text), both);
  r.wait(r.end + HOUR);
  check('after the interview the list goes on as without a limit: times for today, and no interview at its end', / Now .* [AP]M /.test(plain(draw(r).list)) && !/Interview|Last 10 minutes|No time left/.test(plain(draw(r).list)) && /has passed/.test(plain(draw(r).top)), plain(draw(r).list).slice(0, 300));
}

Object.keys(RULES).forEach((k) => check(RULES[k], !(broken[k] || []).length, (broken[k] || []).length + ', such as ' + (broken[k] || []).slice(0, 3).join(' | ')));
end();
