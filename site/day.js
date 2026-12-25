// The day of a plan: the steps that are left, from now on, with times for breaks, repeats and your own stories between the sets. window.Day.
// It holds no page code, and it saves no list. The list is worked out each time from the plan (Ask.plan), the clock and what was done, so
// who starts late, or stops for an hour, sees what still fits. The numbers are settings in data/plans.js: clock, and day for each round. It
// needs plan.js, learn/review.js, ask.js and practice.js.
//
// One rule says which step comes now, and the list is this rule again and again, with the clock moved forward. So the first step of the
// list is the one that a button "Next" offers, and the two can never disagree:
//   a break       where the work since the last one is closest to clock.block minutes, and a long one after some blocks
//   a repeat      first thing after a night, when enough missed questions wait, before a long break, and in the evening
//   your stories  in turn with the sets, spread over the whole plan. Who has not written them yet does that first, after the first set
//   a set         when it fits before the evening and before the interview, and leaves the time for your stories
//   why this job  when no set is left to come. In a last evening earlier, when no set asks for it (missing)
//   the end       right before the interview: the questions once more, your stories, the cheat sheet, a break, and the page "Last 10 minutes"
//
//   Day.list(p, now)  [{ id, kind, min, at, day, name, line, href, label, set, n }], p from Ask.plan(o). at: when it begins, in ms. day: 0 for
//                     today, 1 for tomorrow. kind: set, break, repeat, story, employer, sheet or last. set: the number of the set. n: how
//                     many questions a repeat has. late: the numbers of the sets that don't fit before the interview any more. work: its
//                     minutes without the breaks.
//   Day.next(p, now)  its first step, or null.
//   Day.mark(p, id)   a step that no answer shows (a break, why this job, the cheat sheet) is over, or was skipped. It is a tick of the plan
//                     (StudyPlan.tick), so it reaches every device, and "Reset this plan" takes it away. Day.unmark(p, id): undo.
(function () {
  'use strict';
  var MIN = 60000, HOUR = 60 * MIN, FIVE = 5 * MIN, TIMES = ['1h', '4h', '1d', '2d'];
  // The names of a repeat. An online test has a quick quiz in its place.
  var REPEAT = { missed: 'Repeat what you missed', yesterday: 'Repeat yesterday\'s questions', today: 'Repeat today\'s questions', earlier: 'Repeat earlier questions', all: 'Repeat the questions' };
  var QUIZ = { yesterday: 'Quick quiz on yesterday\'s topics', today: 'Quick quiz on today\'s topics', earlier: 'Quick quiz on earlier topics', all: 'Quick quiz on all topics so far' };
  function P() { return window.Prep; }
  function A() { return window.Ask; }
  function SP() { return window.StudyPlan; }
  function sum(l, f) { return l.reduce(function (a, x, i) { return a + f(x, i); }, 0); }
  function total(l) { return sum(Object.keys(l), function (k) { return l[k]; }); }
  function five(m) { return Math.max(5, Math.round(m / 5) * 5); }
  function down(m) { return Math.max(0, Math.floor(m / 5) * 5); }
  // A study day starts at 4 in the morning, as in learn/review.js, so an evening that goes past midnight is one day.
  function dayOf(t) { var d = new Date(t); if (d.getHours() < 4) d.setDate(d.getDate() - 1); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function hour(day, k, h) { var d = new Date(day); d.setDate(d.getDate() + k); d.setHours(h, 0, 0, 0); return d.getTime(); }
  function ms(at) { return typeof at === 'number' ? at : at ? new Date(String(at).replace(' ', 'T')).getTime() : 0; }

  // ------------------------------------------------------------ what a plan gives to the parts that are no set
  // The interview time has passed, and nobody typed the next one: the list goes on as in a plan without a limit.
  function past(p) { return !p.at && SP().over(p.o) > 0; }
  function timeOf(p) { return past(p) || TIMES.indexOf(p.o.time) < 0 ? '2d' : p.o.time; }
  // The minutes for something in a plan of this time (day in data/plans.js): of two rounds, the larger number.
  function share(p, time, what) {
    var m = p.o.mix ? SP().mixOf(p.o.mix) : null;
    return Math.max.apply(null, (m ? SP().roundsOf(m).map(function (r) { return r.kind; }) : []).concat(p.kind).map(function (k) { return ((window.PLANS.day[k] || window.PLANS.day.tech)[time] || {})[what] || 0; }));
  }
  // Why this job, and the questions to ask them: one step, or two when they are long. refs: the questions that practice it. A plan with an
  // employer card, and the call of a recruiter, have the reason or the questions on My plan, under About this round.
  function talksOf(p, time) {
    var why = share(p, time, 'employer'), ask = share(p, time, 'ask'), own = !p.o.card && !p.o.mix, reason = own ? ['hire#manager'] : [], back = own && p.o.kind !== 'recruiter' ? ['hire#ask'] : [];
    return (p.test ? [{ id: 'employer', min: why, name: 'The rules of the test', line: 'How long it takes, and which tools are allowed.' }]
      : why + ask <= 30 ? [{ id: 'employer', min: why + ask, refs: reason.concat(back), name: 'Why this job, and your questions', line: 'Say why you want this job, and pick two questions to ask them.' }]
      : [{ id: 'employer', min: why, refs: reason, name: 'Why this job', line: 'Say out loud why you want this job, with a fact about the employer.' }, { id: 'ask', min: ask, refs: back, name: 'Your questions to them', line: 'Pick two, and say them out loud.' }])
      .filter(function (y) { return y.min; });
  }

  // Whether the answers of this set were just read, and nothing of its next part is answered yet.
  function justRead(p, s) {
    var g = window.Practice.goingOn(p.o, s), y = g ? window.Practice.progress(g.f).parts : [], i = y.map(function (z) { return z.done; }).lastIndexOf(true);
    return i >= 0 && /^learn/.test(g.f.steps[i].href) && !!y[i + 1] && !y[i + 1].n;
  }
  // The minutes that a set still takes. One that was begun has fewer: Practice.progress says how far its parts are.
  function leftOf(p, s) {
    var g = window.Practice.goingOn(p.o, s), y = g && window.Practice.progress(g.f), same = y && y.parts.length === s.parts.length;
    return !y ? s.left || s.minutes : same ? sum(y.parts, function (z, i) { return z.done || z.skipped || s.parts[i].done ? 0 : s.parts[i].minutes * (1 - z.n / Math.max(1, z.states.length)); }) : s.minutes * (1 - y.n / Math.max(1, y.of));
  }

  // ------------------------------------------------------------ what was done, from the answers and the ticks
  // here(p, now): { run, work, first, known, today, ends, fresh, left, last, before, back, eve, again, told, write, due(t), mark(id) }
  //   run     when the work since the last break began, in ms, or 0. A break: clock.pause minutes without an answer, or one that was ticked
  //   work    the same since the last long break. first: when the work on this plan began today
  //   known   how many questions of the sets were answered so far, and today: the ones that were new today. ends: [the last answer, 1] for
  //           each of these. fresh: how many questions the sets have that were finished today. left: { number of an open set: the minutes that
  //           it still takes }
  //   last    { question: its last answer }. before: { question: its last answer before today }. back: how many of these came again today
  //   eve     how many questions came again this evening, and again: { n, at } in the last hour, with the last time. An answer is a repeat
  //           when it comes after the set was done, or an hour after the first one. For an online test these are the answers of quick quizzes
  //   told    { min, at }: the minutes of your stories in the time that this plan takes, and when the last one was told
  //   write   what to write first (Stories.missing), or nothing once the step for it is over
  //   due     the questions that wait for a repeat at that time. mark: when a step was ticked, or 0. An old tick was for an old interview
  function here(p, now) {
    var c = window.PLANS.clock, from = dayOf(now), eve = hour(from, 0, c.evening - 1), start = now - ((!past(p) && c.keep[p.o.time]) || c.keep.all) * HOUR, mine = A().answers(p.o), x = { run: 0, work: 0, first: 0, known: 0, today: 0, fresh: 0, left: {}, last: {}, before: {}, back: 0, eve: 0, again: { n: 0, at: 0 }, told: { min: 0, at: 0 }, ends: [], write: p.test ? [] : window.Stories.missing(p.kind, p.o.role || P().role) };
    var by = {}, inSet = {}, done = 0, asked = {}, log, t = now, on = true, off = false, i;
    // Two steps of the last morning can also be ticked on the tab Interview of My plan.
    x.mark = function (id) { var also = { sheet: 'am:sheet', 'story:last': 'am:stories' }[id], at = Math.max(ms(SP().done(p.o, 'day:' + id)), also ? ms(SP().done(p.o, also)) : 0); return at > start ? at : 0; };
    x.due = function (at) { return (asked[at] = asked[at] || mine.due(at)); };
    function came(at) {
      if (at >= eve) x.eve++;
      if (at >= now - HOUR) { x.again.n++; x.again.at = Math.max(x.again.at, at); }
    }
    p.sets.forEach(function (s) {
      s.refs.forEach(function (r) { inSet[r] = ms(SP().done(p.o, 'm:' + r)) || 1; done = Math.max(done, inSet[r]); });
      if (!s.done) x.left[s.num] = leftOf(p, s);
      else if (s.refs.every(function (r) { return inSet[r] >= from; })) x.fresh += s.refs.length;
    });
    mine.list.forEach(function (e) {
      (by[e.id] = by[e.id] || []).push(e.at);
      if (e.at >= from && (!x.first || e.at < x.first)) x.first = e.at;
    });
    Object.keys(by).forEach(function (r) {
      var l = by[r].sort(function (a, b) { return a - b; }), last = x.last[r] = l[l.length - 1], old = l.filter(function (at) { return at < from; });
      if (old.length) x.before[r] = old[old.length - 1];
      if (old.length && last >= from && !p.test) x.back++;
      if (inSet[r]) { x.known++; if (!old.length) { x.today++; x.ends.push([last, 1]); } }
      if (!p.test && last > (inSet[r] > 1 ? inSet[r] + MIN : l[0] + HOUR)) came(last);
    });
    // An answer that was read has no seconds: it took the minutes that the plan counts for it.
    log = A().since(Math.min(from, start)).map(function (e) { var at = ms(e.at); return { kind: e.kind, at: at, from: at - (e.secs * 1000 || (e.kind === 'say' ? A().minutes('read', 1) * MIN : 0)) }; });
    log.forEach(function (e) {
      if (e.kind === 'beh-story' && e.at > start) { x.told.min += c.tell; x.told.at = Math.max(x.told.at, e.at); }
      if (e.kind === 'quiz' && p.test && e.at > done + MIN) { came(e.at); if (e.at >= from) x.back++; }
    });
    // Steps that were ticked. Stories that were told before the tick are in the log already.
    for (i = 1; i < 10; i++) tick('story:' + i, c.story);
    for (i = 1; i < 4; i++) { tick('write:' + i, i * c.write); if (x.mark('write:' + i)) x.write = []; }
    talksOf(p, timeOf(p)).concat({ id: 'sheet', min: A().minutes('sheet', 1) }).forEach(function (y) { tick(y.id, y.min); });
    // The cheat sheet at the start of set 1 has no answers either. Practice ticks it.
    worked(ms(SP().done(p.o, 'sheet')), A().minutes('sheet', 1));
    function tick(id, min) {
      var at = x.mark(id);
      if (at && /^(story|write)/.test(id) && !log.some(function (e) { return e.kind === 'beh-story' && e.at <= at && e.at > at - HOUR; })) { x.told.min += min; x.told.at = Math.max(x.told.at, at); }
      worked(at, min);
    }
    function worked(at, min) { if (at) log.push({ kind: 'tick', at: at, from: at - min * MIN }); }
    log.sort(function (a, b) { return b.at - a.at; }).forEach(function (e) {
      var gap = (t - e.at) / MIN;
      if (off || e.at < from) return;
      if (gap >= c.meal * 0.7) { off = true; return; }
      if (gap >= c.pause) on = false;
      t = Math.min(t, e.from);
      x.work = t;
      if (on) x.run = t;
    });
    // After a break that was ticked, the work began at the tick, and not with the first answer.
    if (x.mark('break') > (x.run || now) - c.pause * MIN) x.run = x.mark('break');
    return x;
  }

  // ------------------------------------------------------------ how much time there is
  // The day of study number i, as { from, to, last }: from clock.from to clock.to, today from now on. The last one ends with the closing
  // minutes before the interview (end, 0 when it has no time).
  function dayAt(now, i, end, closing) {
    var c = window.PLANS.clock, day = dayOf(now), last = !!end && dayOf(end) <= hour(day, i, 0), to = hour(day, i, c.to);
    return { from: i ? hour(day, i, c.from) : now, to: last ? Math.min(to, end - closing * MIN) : to, last: last };
  }
  function daysOf(now, end, closing) {
    var c = window.PLANS.clock, out = [], i, d;
    // Some hours before an interview there is no night.
    if (end - now <= c.short * HOUR) return [{ from: now, to: end - closing * MIN, last: true }];
    for (i = 0; !d || !d.last; i++) out.push(d = dayAt(now, i, end, closing));
    // An evening before an early interview is longer, when it is the only time that is left.
    if (out.length > 1 && !out.slice(1).some(function (y) { return minutes(y) >= 60; })) out[0].to = Math.max(out[0].to, hour(dayOf(now), 0, c.late));
    return out;
  }
  function minutes(d) { return Math.max(0, d.to - d.from) / MIN; }

  // ------------------------------------------------------------ the list
  // A day of new questions has a limit (clock.fresh), so that they come back the day after. When sets are left over, it has none, except in a
  // plan without a limit, where some always are. When some are left over still, your stories and the employer get a part of their minutes. When
  // not even one set fits, and none is done, the first one comes alone, before the last page.
  function list(p, now) {
    var best = [], x;
    now = now || Date.now(); best.late = []; best.work = 0;
    if (!p || !p.sets.length) return best;
    x = here(p, now); best = null;
    [1, 1, 0.7, 0.4, 0].some(function (part, i) {
      var l = part || !p.sets.concat(best).some(function (s) { return s.done || s.kind === 'set'; }) ? make(p, now, x, i && p.o.time !== 'all' ? Infinity : window.PLANS.clock.fresh, part) : best;
      if (!best || l.late.length < best.late.length) best = l;
      return !best.late.length;
    });
    return best;
  }
  function make(p, now, x, fresh, part) {
    var c = window.PLANS.clock, end = p.at > now ? Math.floor(p.at / FIVE) * FIVE : 0, t = Math.ceil(now / FIVE) * FIVE, day0 = dayOf(now), out = [], k = 0, w = null;
    if (end && t >= end) t = end - FIVE;
    // The sets that are enough for the time left, and an extra one that was begun.
    var extra = p.next && !p.roundDone && p.next.set > p.enough ? p.next.set : 0, all = p.sets.filter(function (s) { return s.num <= p.enough || s.num === extra; });
    var sets = all.filter(function (s) { return !s.done; }), gone = all.length - sets.length;
    // Who begins a plan of 1 day on the day of the interview, three hours before it, has a plan of 4 hours: its stories, its end, and
    // its last moment for a new set. began: when the work on this plan begins, or began today.
    var time = timeOf(p), fin = c.close[time], days = end ? daysOf(t, end, total(fin)) : [], began = x.first || (days.filter(function (d) { return minutes(d) >= 30; })[0] || { from: t }).from, hours = (end - began) / HOUR;
    if (end && x.known === x.today && dayOf(began) === dayOf(end) && hours <= c.short) {
      time = TIMES[Math.min(TIMES.indexOf(time), hours > 1.5 ? 1 : 0)];
      fin = part ? c.close[time] : { last: c.close[time].last }; days = daysOf(t, end, total(fin));
    }
    // Your stories come in parts of about clock.story minutes. parts: the minutes of each one that is left. The first part is for what is not
    // written yet (write: how many), with clock.write minutes for each one, as far as the minutes go.
    var tales = share(p, time, 'stories'), closing = Math.min(fin.story || 0, tales), rest1 = (tales - closing) * part - x.told.min, told = x.told.min, nr = Math.round(told / c.story) + 1, parts = shares(rest1, rest1 >= 8 && !told), write = parts.length ? x.write.length : 0;
    if (write) { parts = [five(Math.min(write * c.write, rest1))]; parts = parts.concat(shares(rest1 - parts[0])); }
    function shares(min, one) { var n = Math.max(0, Math.round(min / c.story)) || (one ? 1 : 0), l = []; while (l.length < n) l.push(five(min / n)); return l; }
    var talks = part ? talksOf(p, time).filter(function (y) { return !x.mark(y.id); }).map(function (y) { y.min = five(y.min * part); return y; }) : [];
    // The most older questions that come again on one day, and what they are called.
    var most = c.old[timeOf(p)], older = Object.keys(x.before), yesterday = older.filter(function (r) { return x.before[r] >= hour(day0, -1, 4); }).length * 2 >= older.length ? 'yesterday' : 'earlier';
    // When a missed question comes back (learn/review.js), and the place of each set in the plan.
    var L = window.Learn.SETTINGS.short, wait = L.missSteps[end && end - now <= L.windowHours * HOUR ? 1 : 0], place = {}, count = 0;
    p.sets.forEach(function (s) { place[s.num] = count; count += s.refs.length; });
    // What the rule looks at: the minutes since the last break (run), when the work since the last long one began (work), the questions that
    // are new today (fresh), those that are learned in this list today (sim) and the day before (prev), and when the missed ones come back
    // (miss). over: the questions of the log that came again in this list. said: when the last repeat ended, and told: your last story.
    var S = { run: x.run ? Math.ceil((t - x.run) / FIVE) * 5 : 0, work: x.work ? Math.floor(x.work / FIVE) * FIVE : t, fresh: x.fresh, sim: 0, prev: 0, miss: [], over: {}, said: x.again.n >= Math.min(5, Math.floor((fin.repeat || 0) / 2)) ? x.again.at : 0, told: x.told.at, ends: x.ends.slice() };

    function put(s) { s.at = t; s.day = k; t += s.min * MIN; out.push(s); if (s.kind !== 'break') S.run += s.min; }
    function rest(id, name, min, line) { put({ id: id, kind: 'break', min: min, name: name, line: line }); S.run = 0; if (min >= c.meal * 0.7) S.work = t; }
    // No new set comes this close to the interview, once half of the sets are done.
    function calm() { return gone * 2 >= all.length ? c.quiet[time] : 0; }

    // A repeat of so many questions, as one practice (practice.html?again): the ones that wait come first there. waits: only these. Before an online
    // test it is a quick quiz on the topics that were learned so far.
    function again(n) { return five(A().minutes(p.test ? 'quiz' : 'say', n)); }
    function repeat(what, n, waits) {
      n = Math.max(1, Math.round(n));
      // It has the name of the missed ones only when at least half of it was missed.
      if (what === 'missed' && 2 * (x.due(t).filter(function (r) { return A().state(r) === 'again'; }).length + S.miss.filter(function (y) { return y <= t; }).length) < n) what = 'earlier';
      x.due(t).forEach(function (r) { S.over[r] = true; });
      S.miss = S.miss.filter(function (y) { return y > t; });
      put({ id: 'repeat', kind: 'repeat', min: again(n), name: (p.test ? QUIZ : REPEAT)[what], n: n, line: p.test ? 'New questions first, then the ones you missed.' : 'Out loud, the missed ones first.', label: 'Start', href: A().href.repeat(p.o, n, !waits) });
      S.said = t;
    }
    // The questions that wait for a repeat at that time: those of today that were missed, and of the older ones as many as one day takes. So a
    // reader with many old answers still gets to the new sets. In an online test the quiz of each set brings the missed ones back.
    function waiting(at) {
      if (p.test) return 0;
      var l = x.due(at).filter(function (r) { return !S.over[r]; }), old = l.filter(function (r) { return x.last[r] < day0; }).length;
      return S.miss.filter(function (y) { return y <= at; }).length + l.filter(function (r) { return x.last[r] >= day0 && A().state(r) === 'again'; }).length + Math.min(old, Math.max(0, most - x.back));
    }

    // A step of work, with a break before it when it is time for one: where the work since the last break is closest to clock.block minutes.
    // on: it goes on without a break up to so many times clock.block: 1.5 for a step to say out loud, 2 for a set that was begun. cost: the
    // minutes of the step with its break. The last resort has no break.
    function tired(min, on) { return part && S.run > 0 && 2 * S.run + min > 2 * c.block && S.run + min > c.block * (on || 0); }
    function long() { return t - S.work >= c.mealAfter * MIN && (w.to - t) / MIN >= 2 * c.meal; }
    function cost(min, on) { return min + (!tired(min, on) ? 0 : long() ? c.meal + 10 : c.rest); }
    function pause() { rest('break', 'Break', c.rest, 'Stand up, and leave the screen.'); }
    function step(s, on) {
      if (tired(s.min, on) && long()) {
        if (waiting(t) >= 3) repeat('missed', Math.min(7, waiting(t)));
        rest('break', 'Long break', c.meal, 'Eat something, and leave the screen.');
      } else if (tired(s.min, on)) pause();
      put(s);
    }
    // Once its answers were read, a break or what waits comes first, so that they are said after something else.
    function begun(s) { return x.left[s.num] < s.minutes && !justRead(p, s) ? 2 : 0; }
    function set() {
      var s = sets.shift();
      step({ id: 'set:' + s.num, kind: 'set', min: five(x.left[s.num]), name: s.title, set: s.num }, begun(s));
      gone++; S.fresh += s.refs.length; S.sim += s.refs.length; S.ends.push([t, s.refs.length]);
      // Nobody knows yet which answers will be missed: here one in clock.miss, by their place in the plan. They come once more at the end of the
      // set, and then after the time that learn/review.js gives.
      s.refs.forEach(function (r, i) { if ((place[s.num] + i) % c.miss === c.miss - 1) S.miss.push(t + wait * MIN - FIVE); });
    }
    function tale(id, min, line) { return { id: id, kind: 'story', min: min, name: 'My stories', line: line, href: P().href('behavioral.html', '', p.o.role), label: 'Open My stories' }; }
    // A few words for each part are enough to tell a story. n: how many fit into these minutes. A recruiter call asks for short answers first. The
    // button opens the first one that is missing.
    function writing(min) {
      var n = Math.max(1, Math.min(write, Math.round(min / c.write))), short = p.kind === 'recruiter', what = (n > 1 ? ['two', 'three'][n - 2] : 'one') + (short ? ' short answer' : ' true ' + (n > 1 ? 'stories' : 'story')) + (short && n > 1 ? 's' : '');
      var s = tale('write:' + n, min, 'Write ' + what + ', a few words for each part, here or on paper. Then say ' + (n > 1 ? 'them' : 'it') + ' out loud.');
      s.name = short ? 'Write my short answers' : 'Write my stories'; s.href = P().href('behavioral.html', 'q=' + x.write[0].ids[0], p.o.role); write = 0;
      return s;
    }
    function stories(min) { parts.shift(); told += min; step(write ? writing(min) : tale('story:' + nr++, min, 'Tell your stories out loud, about 2 minutes each.')); S.told = t; }
    function talk(min) {
      var y = talks.shift(), said = (y.refs || []).length;
      step({ id: y.id, kind: 'employer', min: min, name: y.name, line: y.line, href: said ? A().href.mock({ refs: y.refs, plan: p.o }) + '&step=' + y.id : A().href.plan(p.o) + '#about', label: said ? 'Start' : 'Open' }, 1.5);
    }

    // Whoever can study only in the evening stops before the sets are done, and never gets to why this job. So in the last of several evenings
    // it comes after a set, in 10 minutes. But not when a set asks for the reason, as in most plans, and not in the only evening there is: then
    // the sets are worth more.
    function missing() {
      var why = talks[0].id === 'employer' && (talks[0].refs || [])[0];
      return why && gone > 0 && (k || older.length > 0) && !all.some(function (s) { return s.refs.indexOf(why) >= 0; });
    }

    // So many minutes of a step, when it and what comes with it (all) have only this room left: at least the least, or 0.
    function short(min, room, all, least) { return min <= room && all <= room ? min : room < least ? 0 : Math.min(min, down(room), Math.max(least, five(min * room / all))); }

    // "Later" on a repeat puts it off for an hour.
    function later() { return !k && !out.length && now - x.mark('repeat') < HOUR; }
    // One day of study: sets and stories in turn, until nothing fits any more.
    function study() {
      var first = true, guard = 0;
      // The last resort: one set alone, tonight or on the day of the interview, whatever else has to go.
      if (!part) {
        if (sets.length && !out.some(function (s) { return s.kind === 'set'; }) && (w.last ? t + five(x.left[sets[0].num]) * MIN <= end - fin.last * MIN : t < hour(day0, k, c.late))) set();
        return;
      }
      while (guard++ < 500) {
        // more: another day of study follows, with time for a set.
        var more = !end || days.slice(k + 1).some(function (d) { return minutes(d) - (d.last ? Math.max(0, calm() - total(fin)) : 0) >= 90; });
        var s = sets[0], on = s ? begun(s) : 0, min = s ? five(x.left[s.num]) : 0;
        // In the evening the questions of the day come once more. Their time is kept free. A set that was begun goes on, until clock.late.
        var go = s && !k && !w.last && x.left[s.num] < s.minutes, late = w.last || go ? 0 : again(Math.min(c.again, (k ? 0 : x.today) + S.sim + (s ? s.refs.length : 0))), left = ((go ? hour(day0, 0, c.late) : w.to) - t) / MIN - late, open = w.last ? (end - t) / MIN - calm() : left;
        // What waits comes first: after a night the questions of the day before, and later what was missed. A set that was begun goes on. In the
        // last hour before a larger repeat (in the evening, or right before the interview) there is no small one.
        var dawn = first && (k ? S.prev > 0 : x.known > 0 && !x.today && !x.back), due = !dawn || (!k && !p.test) ? waiting(t) : Math.min(most, k ? S.prev : x.known), soon = !dawn && (w.last ? w.to : hour(day0, k, c.evening)) - t < HOUR;
        first = false;
        if (due >= c.due && !soon && !(on && !k) && cost(again(due)) <= left && !later()) {
          if (tired(again(due))) pause();
          repeat(!dawn ? 'missed' : k ? 'yesterday' : yesterday, due, !out.length);
          continue;
        }
        // Your stories go as far as the sets: as large a share of them is told. But a set that was begun comes first. Writing comes after the first
        // set, so that every later mock interview has a story to tell.
        var each = parts[0] || 0, untold = total(parts), behind = each > 0 && !on && (write ? gone > 0 : told + each * 0.45 <= (told + untold) * gone / Math.max(1, Math.min(all.length, c.tales)));
        // What the last day of study keeps free behind a new set.
        var talking = sum(talks, function (y) { return y.min; }), keep = more ? 0 : untold + talking;
        var fits = s && cost(min, on) <= Math.min(left, open) && cost(min, on) + keep <= left && !((more || p.o.time === 'all') && S.fresh > 0 && S.fresh + s.refs.length > fresh);
        // The minutes for a part of the stories (a) and for the employer (b). When the time gets short, both get shorter by the same share.
        var a = short(each, left - cost(each) + each, untold + talking, 10), y = talks.length ? talks[0].min : 0, b = short(y, left - cost(y, 1.5) + y, talking, 5);
        if (behind && (more ? cost(each) <= left : a)) stories(more ? each : a);
        else if (!more && !w.last && !on && b && fits && left < 240 && missing()) talk(Math.min(b, 10));
        else if (fits) set();
        else if (s && more) break;
        else if (each && a) stories(a);
        else if (b) talk(b);
        else break;
      }
    }
    // The questions of the day once more, some hours later when there is time. Only those that had an hour of rest: a question that comes again
    // at once teaches nothing more.
    function evening() {
      var at = Math.max(t, hour(day0, k, c.evening), later() ? Math.ceil((x.mark('repeat') + HOUR) / FIVE) * FIVE : 0), had = k ? 0 : x.eve;
      var n = Math.min(c.again, S.ends.length ? sum(S.ends, function (y) { return y[0] <= at - HOUR ? y[1] : 0; }) : waiting(at)) - had;
      if (n < (had ? 5 : 1) || at >= hour(day0, k, c.late)) return;
      if (at - t >= (later() ? 1 : 30) * MIN) rest('free', 'Free', (at - t) / MIN, later() ? '' : 'Nothing more until the evening.');
      else if (tired(again(n))) pause();
      repeat(S.sim || (!k && x.today) ? 'today' : 'earlier', n);
    }
    // Right before the interview. When it is close, its parts go in this order: the break, the cheat sheet, your stories, the repeat. What was
    // done less than an hour before comes no second time.
    function finish() {
      var room = (end - t) / MIN, begin = Math.max(t, end - total(fin) * MIN), know = x.known + S.sim + S.prev, gap, plus;
      var l = { repeat: know && !later() && begin - S.said >= HOUR ? Math.min(fin.repeat || 0, again(know)) : 0, story: x.mark('story:last') || begin - S.told < HOUR ? 0 : closing, sheet: x.mark('sheet') ? 0 : fin.sheet || 0, ready: fin.ready || 0, last: Math.min(room, fin.last) };
      ['ready', 'sheet', 'story', 'repeat'].forEach(function (f) { var over = total(l) - room; if (over > 0) l[f] = f === 'ready' ? down(l[f] - over) : 0; });
      gap = room - total(l);
      // Some time that is left over goes to the questions, and then to the cheat sheet.
      if (gap < HOUR / MIN && l.repeat) { plus = Math.max(0, Math.min(gap, again(Math.min(know, c.again)) - l.repeat)); l.repeat += plus; gap -= plus; }
      if (!l.sheet && !x.mark('sheet') && gap >= 15) { l.sheet = 15; gap -= 15; }
      // A later day without anything else begins with this part.
      if (k && !(out.length && out[out.length - 1].day === k)) t += gap * MIN;
      else if (gap >= 30) rest('free', 'Free', gap, 'Nothing more until the interview comes close.');
      else l.ready += gap;
      if (l.repeat) repeat('all', Math.floor(l.repeat / A().minutes(p.test ? 'quiz' : 'say', 1)));
      if (l.story) put(tale('story:last', l.story, 'Say your stories once more, out loud.'));
      if (l.sheet) put({ id: 'sheet', kind: 'sheet', min: l.sheet, name: 'Cheat sheet', line: 'The short one, once.', href: window.Practice.sheetHref(p.o), label: 'Read' });
      if (l.ready) rest('ready', 'Break', l.ready, 'Check the link, the camera and the sound, or the way there.');
      put({ id: 'last', kind: 'last', min: l.last, name: 'Last 10 minutes', line: 'One page with the likely questions and a checklist.', href: A().href.brief(p.o), label: 'Open' });
    }

    for (; end ? k < days.length : k < 400 && (k === 0 || sets.length); k++) {
      w = end ? days[k] : dayAt(k ? now : t, k, 0, 0);
      if (k) {
        t = Math.max(t, Math.min(w.from, w.to));
        S = { run: 0, work: t, fresh: 0, sim: 0, prev: S.sim + (k === 1 ? x.today : 0), miss: [], over: S.over, said: S.said, told: S.told, ends: [] };
      }
      if (!k || w.to > t || !part) study();
      if (!w.last) evening();
    }
    k = Math.max(0, k - 1);
    if (end) finish();
    out.late = end ? sets.map(function (s) { return s.num; }) : [];
    out.work = sum(out, function (s) { return s.kind === 'break' ? 0 : s.min; });
    return out;
  }
  function next(p, now) { return list(p, now)[0] || null; }
  function mark(p, id) { SP().tick(p.o, 'day:' + id, true); }
  function unmark(p, id) { SP().tick(p.o, 'day:' + id, false); }

  window.Day = { list: list, next: next, mark: mark, unmark: unmark, here: here, dayOf: dayOf };
})();
