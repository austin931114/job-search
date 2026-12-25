// What the practice pages share: practice.html, mock.html, and the first and the last screen of quiz.html and scenarios.html.
// The questions come from ask.js, the plan from plan.js, the tasks from data/scen/ and case.html. window.Practice draws small
// parts of a page (the card with the next step, the search for a topic, "My results") and decides what a mock interview asks.
// Loaded after common.js, map.js, plan.js, learn/review.js and ask.js. All HTML that it returns is escaped.
(function () {
  'use strict';
  var P = window.Prep, M = window.StudyMap, SP = window.StudyPlan;
  function A() { return window.Ask; }
  function uniq(a) { var seen = {}; return a.filter(function (x) { if (Object.prototype.hasOwnProperty.call(seen, x)) return false; seen[x] = true; return true; }); }
  function flat(a) { return [].concat.apply([], a); }
  function many(n, one, more) { return n + ' ' + (n === 1 ? one : more || one + 's'); }
  // A topic in a few words, the same as in the titles of the sets: "Pipelines: build, test, release" is Build pipelines.
  // names(ids, 2): "DNS, Linux and 3 more".
  function short(id) { return A().capital(A().shortName(id)); }
  function names(ids, max) {
    var all = uniq(ids.map(function (id) { return A().shortName(id); }).filter(Boolean)), n = max || 2;
    return A().capital(all.length === n + 1 ? all.join(', ') : all.slice(0, n).join(', ') + (all.length > n ? ' and ' + (all.length - n) + ' more' : ''));
  }

  // ------------------------------------------------------------ the plan
  // The plan in the address, else the one that was opened last: { job, card or mix, kind, time, role }. null: no plan yet.
  function plan() {
    var o = SP.here(), l = SP.last(), m, j;
    if (o || !l) return o;
    m = l.mix && SP.mixOf(l.mix);
    if (l.mix && !m) return null;
    j = m ? (m.card && SP.card(m.card) ? SP.card(m.card).job : m.job) : l.card ? (SP.card(l.card) || {}).job : l.job;
    if (m) return { mix: l.mix, job: j, card: m.card || undefined, kind: m.kind || '', time: l.time || '1d', role: (M.job(j) || {}).role || P.role };
    return M.job(j) && SP.kind(l.kind) ? { card: l.card || undefined, job: j, kind: l.kind, time: l.time || '1d', role: M.job(j).role } : null;
  }
  function roleOf(o) { return (o && o.role) || (o && o.job && (M.job(o.job) || {}).role) || undefined; }
  function arg(n) { return n >= P.ALL ? 'all' : n; }
  // The addresses that ask.js does not make. x: { set, plan }, { plan }, { topics: [ids] } or { mode: 'missed' }.
  function quizHref(x) {
    var q = [x.set ? 'set=' + x.set : '', x.topics ? 'subjects=' + x.topics.join(',') : '', x.mode ? 'mode=' + x.mode : '', x.of ? 'of=' + x.of : '', 'count=' + arg(x.n || P.many('quiz', 10)), 'start=1'].filter(Boolean).join('&') + (x.plan ? SP.ctx(x.plan) : '');
    return P.href('quiz.html', q, roleOf(x.plan));
  }
  // Without a plan: the most asked questions of this job.
  function mockHref(o, n) { return P.href('mock.html', (o ? SP.ctx(o).slice(1) + '&' : '') + 'n=' + arg(n || P.many('mock', 5)), roleOf(o)); }
  // ------------------------------------------------------------ what comes next in a plan
  // next(o): the one thing to do now, or null without a plan. The clock decides (day.js; owner, 2026-12-24): a set, a repeat, your stories, why
  // this job, the cheat sheet, a break, or nothing more today. The card "Next" of My plan and of the start page and the last screen of
  // every practice show this step, so they never disagree. now, p: the time and Ask.plan(o), when the page has them. It has
  //   kind, title, line   set, repeat, story, employer, sheet, last, break, free, night, or done: the sets that are enough are done
  //   href, label         the main button. Free time and a night have none
  //   set, what           the number of the set, and the first way that is open. segs: how far it is. count: the reader can choose how many
  //   id                  a step that no answer shows: "Mark as done" ticks it (Day.mark). over: the main button does, on its way
  //   other               [[text, href]], what can be done instead
  //   extra               [text, href] when the sets that are enough are done: an extra set, or the other round of the same job
  function next(o, now, p) {
    p = p || (o && A().plan(o)); now = now || Date.now();
    if (!p || !p.sets.length) return null;
    var l = window.Day ? window.Day.list(p, now) : [], d = l[0], s = setNow(p);
    drawn[SP.key(o)] = o;
    if (!d) return s ? setStep(o, s) : doneStep(o, p);
    if (d.day) return s || !daytime(now) ? nightStep(o, p, d, s, now) : doneStep(o, p);
    if (d.kind === 'set') return setStep(o, p.sets[d.set - 1]);
    if (d.kind === 'repeat') return repeatStep(o, p, d, now);
    if (d.kind !== 'break') return { kind: d.kind, id: d.kind === 'last' ? '' : d.id, title: d.name, line: d.line + (d.kind === 'last' ? '' : ' About ' + P.mins(d.min) + '.'), href: d.href, label: d.label };
    return d.id !== 'free' ? breakStep(o, p, d, l[1], now) : s ? freeStep(o, d, l[1], s) : doneStep(o, p, d);
  }
  var drawn = {}; // the plans whose step was shown on this page, by their keys: for "Mark as done"
  // The set that comes next. null: those that are enough are done, and no extra one is begun.
  function setNow(p) { return p.next && !p.roundDone ? p.sets[p.next.set - 1] : null; }
  function setStep(o, s) {
    var n = goingOn(o, s), ways = waysLeft(s), first = ways.filter(function (h) { return h !== 'sheet'; })[0], head = { kind: 'set', set: s.num, what: first === 'read' ? 'learn' : first || 'sheet', title: 'Set ' + s.num + ': ' + s.title };
    // What was begun goes on at its open part, without the page in between.
    head.href = n ? n.step.href : setHref(o, s.num, true); head.label = n ? 'Continue' : 'Start';
    if (n) head.segs = progress(n.f).segs;
    head.line = n ? progress(n.f).line
      : s.learned && first !== 'read' ? 'You read the answers. Now ' + waysText(s, ways) + ', about ' + P.mins(s.left) + '.'
      : many(s.refs.length, 'question') + ', about ' + P.mins(s.left || s.minutes) + '. ' + A().capital(waysText(s, ways)) + '.' + (s.num === 1 ? ' You can stop after any question.' : '');
    return head;
  }
  // The plan page has the full mock interview and the extra sets. d: the free time of the day, when there is one. lead: how the line begins, for the
  // pages that say more than this one.
  function doneStep(o, p, d) {
    // The interview time has passed, and every set is done: more questions, and not the same ones again.
    if (!p.next && p.left.length && SP.over(o)) return { kind: 'more', set: 0, what: 'more', title: 'All sets of this plan are done', line: many(p.left.length, 'more question') + ' for this job, the most asked first.', href: A().href.plan(copy(o, { time: 'all' })), label: 'Add more sets' };
    var free = d ? 'Free until ' + clock(d.at + d.min * 60000) + '. You can also ' : '', lead = d ? free + 'do ' : 'Now ';
    if (!p.next) return { kind: 'done', set: 0, what: 'again', title: 'You finished your plan', lead: lead, line: (d ? free + 'say ' : 'Say ') + P.manyWords('mock', 5, { max: p.count }) + ' of it once more, mixed.', href: mockHref(o), label: 'Start the mock interview', count: { kind: 'mock', d: 5, max: p.count }, extra: extraOf(o, p, d) };
    return { kind: 'done', set: 0, what: 'plan', title: p.doneName, lead: lead, line: lead + (p.test ? 'one quick quiz on all of it' : 'a full mock interview') + '.', href: A().href.plan(o), label: 'Back to my plan', extra: extraOf(o, p, d) };
  }
  // The other round of the same job needs an hour of free time, or a plan without an interview time. It comes when no extra set is left. After a
  // recruiter plan it comes before the extra sets: few reports on a recruiter call name their questions, and the technical round is what comes
  // next (owner, 2026-12-24, research/72-plan-review-datacenter-program.md, change 5).
  function extraOf(o, p, d) {
    var s = p.next && p.sets[p.next.set - 1], set = s ? ['Extra: set ' + s.num, setHref(o, s.num, true)] : null, round = !p.at || (d && d.min >= 60) ? otherRound(o, p.kind) : null;
    return p.kind === 'recruiter' ? round || set : set || round;
  }
  // Its first open set, without a time limit: nobody knows yet when that interview is. So My plan stays the plan of this interview. null: this
  // plan has that round already, or all of its sets are done.
  var ROUND = { recruiter: 'tech', test: 'tech', tech: 'final', final: 'tech' };
  function otherRound(o, kind) {
    var m = o.mix ? SP.mixOf(o.mix) : null, x = m || o, job = x.card && SP.card(x.card) ? SP.card(x.card).job : x.job, y = { card: x.card || undefined, job: job, kind: ROUND[kind], time: 'all', role: roleOf(o) }, p;
    if (!job || (m && SP.alsoOf(m).some(function (a) { return a.job.id === job && a.kind.id === y.kind; }))) return null;
    p = A().plan(y);
    return p && p.next ? ['Extra: the ' + p.kindName.toLowerCase() + (p.next.set > 1 ? ', set ' + p.next.set : ''), setHref(y, p.next.set, true)] : null;
  }
  function daytime(t) { var h = new Date(t).getHours(); return h >= 4 && h < window.PLANS.clock.evening; }
  function clock(t) { return new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  // How many nights lie between now and that time: 0 is today, 1 tomorrow.
  function nights(t, now) { return Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86400000); }
  // When the interview is, in words. exact: the owner typed the time. Else only the day is known, and the hour is a guess (startClock in plan.js).
  function whenText(t, exact, now) {
    var h = (t - now) / 3600000, d = nights(t, now);
    if (!exact && h < 6) return 'in about ' + (h < 0.9 ? Math.max(5, Math.round(h * 12) * 5) + ' minutes' : many(Math.round(h), 'hour'));
    return (d === 0 ? 'today' : d === 1 ? 'tomorrow' : new Date(t).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })) + (exact ? ', ' : ', about ') + clock(t);
  }
  // When the next repeat of a plan comes, as My plan shows it: "at about 2:05 PM". '' when none comes before the interview.
  function repeatAt(o) {
    var now = Date.now(), p = A().plan(o), d = p && window.Day.list(p, now).filter(function (s) { return s.kind === 'repeat'; })[0], k = d ? nights(d.at, now) : 0;
    return !d ? '' : (k === 1 ? 'tomorrow ' : k ? 'on ' + new Date(d.at).toLocaleDateString('en-US', { weekday: 'long' }) + ' ' : '') + 'at about ' + clock(d.at);
  }
  // A name inside a sentence. SQL keeps its capitals.
  function low(s) { return /^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  // The name of a step inside a sentence: "set 4, Linux and logs", "a repeat of today's questions", "my stories".
  function called(d) { return d.kind === 'set' ? 'set ' + d.set + ', ' + d.name : low(d.name).replace(/^repeat /, 'a repeat of ').replace(/^quick quiz/, 'a quick quiz'); }
  function anyway(o, s) { return s ? [[(goingOn(o, s) ? 'Go on with set ' : 'Start set ') + s.num + ' now', setHref(o, s.num, true)]] : []; }
  // Nothing more today. k: how many days later it goes on. What is a repeat of yesterday's questions tomorrow has today's questions.
  function nightStep(o, p, d, s, now) {
    var k = Math.round((new Date(d.at).setHours(12, 0, 0, 0) - new Date(now).setHours(12, 0, 0, 0)) / 86400000), worked = window.Day.here(p, now).first;
    return { kind: 'night', title: 'Go on ' + (k === 1 ? 'tomorrow ' : k > 1 ? new Date(d.at).toLocaleDateString('en-US', { weekday: 'long' }) + ' ' : '') + 'at ' + clock(d.at),
      line: (worked ? 'That\'s enough for today, and sleep helps you keep what you learned.' : 'It\'s late, and you learn more after a night of sleep.') + ' First: ' + (k === 1 ? called(d).replace('yesterday\'s', 'today\'s') : called(d)) + '.', other: anyway(o, s) };
  }
  function freeStep(o, d, after, s) { return { kind: 'free', title: 'Free until ' + clock(d.at + d.min * 60000), line: (d.line + (after ? ' Then: ' + called(after) + '.' : '')).trim(), other: anyway(o, s) }; }
  // The main button of a break opens what comes after it, and ends the break.
  function breakStep(o, p, d, after, now) {
    var n = !after ? { href: A().href.plan(o) } : after.kind === 'set' ? setStep(o, p.sets[after.set - 1]) : after.kind === 'repeat' ? repeatStep(o, p, after, now) : after;
    return { kind: 'break', id: d.id, over: true, title: d.name + ', ' + P.mins(d.min), line: d.line + (after ? ' At ' + clock(d.at + d.min * 60000) + ': ' + called(after) + '.' : ''), href: n.href, label: 'Continue' };
  }
  // A repeat is one practice, like a set (practice.html?again=1). all: the questions that were answered so far, and not only those that wait. A
  // task that went wrong comes with it, once its time has come. Before an online test it is a quick quiz.
  function repeatStep(o, p, d, now) {
    var f = repeating(o), all = /[?&]again=all/.test(d.href), task = A().dueTasks(now, o).length > 0, waits = all || p.test ? 0 : A().due(now, o).length, c = { kind: 'repeat', d: d.n }, n;
    if (f) return { kind: 'repeat', id: 'repeat', title: d.name, line: progress(f.f).line, segs: progress(f.f).segs, href: f.step.href, label: 'Continue' };
    if (!p.test) c.max = Math.max(d.n, all ? flat(p.sets.map(function (s) { return s.refs; })).filter(function (r) { return A().state(r) !== 'new'; }).length : uniq(A().due(now, o).concat(notYet(now, o))).length);
    n = Math.min(P.many('repeat', d.n), c.max || P.ALL);
    return { kind: 'repeat', id: 'repeat', title: d.name, line: P.manyWords('repeat', d.n, c) + (waits > n ? ' of the ' + waits + ' that wait' : '') + (task ? ' and a task that you missed' : '') + ', about ' + P.mins(A().minutes(p.test ? 'quiz' : 'say', n) + (task ? A().minutes('task', 1) : 0)) + '. ' + d.line, href: A().href.repeat(o, n, all), label: 'Start', count: c };
  }
  // The repeat of this plan that was begun and not finished, in the last 12 hours (AGAIN).
  var AGAIN = 12 * 3600000;
  function repeating(o) {
    var l = P.load().flows || {}, k = SP.key(o), id = Object.keys(l).filter(function (x) { return l[x].of && SP.key(l[x].of) === k && live(l[x]) && Date.now() - used(l[x]) < AGAIN; }).sort(function (a, b) { return used(l[b]) - used(l[a]); })[0];
    return id ? { f: l[id], id: id, step: l[id].steps[partNow(l[id])] } : null;
  }
  // The quiet buttons of a step, for every card that shows one.
  function extras(o, n) {
    return (n.id && !n.over ? '<button type="button" class="linkish" data-over="' + P.esc(n.id) + '" data-of="' + P.esc(SP.key(o)) + '">' + (n.kind === 'repeat' ? 'Later' : 'Mark as done') + '</button>' : '') +
      (n.other || []).map(function (x) { return '<a class="quiet" href="' + P.esc(x[1]) + '">' + P.esc(x[0]) + '</a>'; }).join('');
  }
  function overLink(o, n) { return n.over ? ' data-over="' + P.esc(n.id) + '" data-of="' + P.esc(SP.key(o)) + '"' : ''; }

  // ------------------------------------------------------------ a set of a plan
  // A plan says which questions come next and what is done. A set is practiced on practice.html like everything else:
  // practice.html?set=3&<plan> shows its choices, and &go=1 starts it at once, or goes on where it was left. The plan mixes the ways
  // by itself (s.parts, from mixer in ask.js), until the reader chooses others. The set is done when all its parts are done (flowCard).
  function setHref(o, num, go) { return P.href('practice.html', 'set=' + num + (go ? '&go=1' : '') + SP.ctx(o), roleOf(o)); }
  function setWays(s) { return s.parts.map(function (x) { return x.how; }); }
  function partOf(s, how) { return s.parts.filter(function (x) { return x.how === how; })[0] || null; }
  // Without the cheat sheet when it was read, and without any reading when the set is learned and there is another way.
  function waysLeft(s) {
    var l = setWays(s).filter(function (h) { return h !== 'sheet' || !(s.learned || partOf(s, h).done); });
    return s.learned && l.length > 1 ? l.filter(function (h) { return h !== 'read'; }) : l;
  }
  // "read the cheat sheet and the answers, then a mock interview, a quick quiz and a task"
  function waysText(s, l) {
    var READ = { sheet: 'the cheat sheet', read: 'the answers' }, first = l.filter(function (h) { return READ[h]; }).map(function (h) { return READ[h]; }).join(' and ');
    var w = l.filter(function (h) { return !READ[h]; }).map(function (h) { var n = (partOf(s, h) || {}).n; return { mock: 'a mock interview', quiz: 'a quick quiz', tasks: n === 1 ? 'a task' : n + ' tasks' }[h]; });
    return (first ? 'read ' + first + (w.length ? ', then ' : '') : '') + (w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' : '') + (w.length ? w[w.length - 1] : '');
  }
  // The version of the cheat sheet that a plan begins with, and that is made for the last minutes before the interview.
  function sheetHref(o) { return A().href.sheet(o) + '&v=15'; }
  function isSheet(step) { return /^read\.html/.test(step.href); }
  // The practice of this set that was begun and not finished: { step, at, of }.
  function goingOn(o, s) {
    var l = P.load().flows || {}, k = SP.key(o), id = Object.keys(l).filter(function (x) { return l[x].set && l[x].set.plan === k && l[x].set.key === s.key; }).sort(function (a, b) { return used(l[b]) - used(l[a]); })[0], f = id && l[id];
    var i = f ? partNow(f) : -1;
    return i >= 0 && begun(f) ? { step: f.steps[i], at: i, of: f.steps.length, id: id, f: f } : null;
  }
  function small(c) { return { max: c.max, small: true }; }
  // count: { kind, d, max, one } when the reader can choose how many. The number in the line and on the button then follows the choice.
  // x: { segs, attr, more }: how far it is, more for the main button, and the quiet buttons beside it. No href: no main button.
  function card(eyebrow, title, line, href, label, count, x) {
    function text(t) { return count ? P.manyMark(P.esc(t), count.kind, count.d, count) : P.esc(t); }
    x = x || {};
    var main = href ? '<a class="btn primary big" href="' + P.esc(href) + '"' + (count ? P.manyLink(count.kind) : '') + (x.attr || '') + '>' + text(label) + '</a>' : '';
    return '<section class="nextup"><p class="eyebrow">' + P.esc(eyebrow) + '</p><h2>' + P.esc(title) + '</h2>' + (line ? '<p>' + text(line) + '</p>' : '') + (x.segs || '') + (count ? P.manyField(count.kind, count.d, small(count)) : '') +
      (x.more ? '<div class="go">' + main + x.more + '</div>' : main) + '</section>';
  }
  // The card of a step (next).
  function stepCard(eyebrow, o, n) { return card(eyebrow, n.title, n.line, n.href, n.label, n.count, { segs: n.segs, attr: overLink(o, n), more: extras(o, n) }); }
  // Several ways in one practice, one after another: state.flows[id] = { t, steps: [{ name, line, label, href }] },
  // the last 20 of them, because two devices can be in different ones. Each address says which
  // part it is (flow=<id>-<number>), and the last screen of a part leads to the next one. startFlow(steps) returns the first address. set: { o, plan, num, key } when it is a set of a plan.
  // What was begun: a part is done, a question is answered, or the cheat sheet is open at a later area.
  function begun(f) { return f.steps.some(function (x, k) { return partDone(f, k) || ((f.got || {})[k] || [0])[0] > 0 || (isSheet(x) && !!(f.keep || {})[k]); }); }
  // The part to go on with: the one that was open last, or else the first that is not done. -1: all are done.
  function partNow(f) { return f.steps[f.last] && !partDone(f, f.last) ? f.last : openPart(f, -1); }
  // name: what it is about, for the list of what is going on. of: the plan that a practice without a set belongs to, for the way on.
  function startFlow(steps, set, name, of) {
    var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    steps = steps.map(function (s, i) { return { name: s.name, line: s.line, label: s.label, href: s.href + (s.href.indexOf('?') < 0 ? '?' : '&') + 'flow=' + id + '-' + i }; });
    P.update(function (s) {
      var l = s.flows = s.flows || {};
      l[id] = { t: Date.now(), done: {}, steps: steps, name: name || '' };
      if (set) l[id].set = set;
      if (of) l[id].of = plainOf(of);
      // Any number can be open at the same time. The oldest go first: never begun, or done.
      Object.keys(l).sort(function (a, b) { return live(l[b]) - live(l[a]) || used(l[b]) - used(l[a]); }).slice(60).forEach(function (k) { if (k !== id) delete l[k]; });
    });
    return steps[0].href;
  }
  // The address of this page, without the practice that it is a part of: to start the same choice once more.
  function here() { return (location.pathname.split('/').pop() + location.search).replace(/[?&]flow=[^&]*$/, ''); }
  // A practice that a link started (the end of a topic, Review, History, My plan) is kept like every other one: after a reload, in another tab
  // and on another device it goes on where it was left. The same link goes on with it too, for an hour. A page calls it before it reads its place.
  function alone(name) {
    if (P.params.get('flow')) return;
    var at = here(), l = P.load().flows || {}, to;
    Object.keys(l).forEach(function (id) {
      var h = l[id].steps[0].href;
      if (l[id].steps.length === 1 && h.replace(/[?&]flow=[^&]*$/, '') === at && live(l[id]) && Date.now() - used(l[id]) < 3600000) to = h;
    });
    to = to || startFlow([{ name: name, line: '', label: 'Continue', href: at }], null, name);
    P.params.set('flow', /[?&]flow=([^&]+)/.exec(to)[1]);
    history.replaceState(history.state, '', to + location.hash);
  }
  function plainOf(o) { return { mix: o.mix, card: o.card, job: o.job, kind: o.kind, time: o.time, role: o.role }; }
  // done: { 0: true }, the parts that are done, in any order: the reader can jump between them (steps.js). at: the same in older ones.
  // got: { 0: [2, 5] }, how many questions of a part are answered.
  function partDone(f, i) { return f.done ? !!f.done[i] : i < (f.at || 0); }
  // A cheat sheet that the reader went past: another part is done already. It keeps no set open, and takes no time any more.
  function skipped(f, i) { return isSheet(f.steps[i]) && !partDone(f, i) && f.steps.some(function (s, k) { return partDone(f, k); }); }
  // The next part that is not done after i, or else the first one before it, or -1.
  function openPart(f, i) {
    var l = f.steps.map(function (s, k) { return k; }).filter(function (k) { return !partDone(f, k) && !skipped(f, k); });
    return l.length ? l.filter(function (k) { return k > i; }).concat(l)[0] : -1;
  }
  function flowNow() {
    var at = String(P.params.get('flow') || '').split('-'), f = (P.load().flows || {})[at[0]], i = Number(at[1]);
    return at[1] && f && f.steps[i] ? { id: at[0], f: f, i: i } : null;
  }
  // Whether this page is a part of the practice of a set. Then the last part makes the set done, not each page by itself.
  function live(f) { return begun(f) && openPart(f, -1) >= 0 ? 1 : 0; }
  function used(f) { return f.u || f.t; }
  // Where the reader is in a part (its questions, what is answered), so that it goes on there later, on any device. Only for a page
  // that is part of a practice. hold(null): nothing is kept any more.
  function hold(data) {
    var x = flowNow(), had = x && (x.f.keep || {})[x.i];
    if (!x || (data ? JSON.stringify(data) === JSON.stringify(had) : !had)) return;
    P.update(function (s) { var f = s.flows[x.id], k = f.keep = f.keep || {}; f.u = Date.now(); if (data) k[x.i] = data; else delete k[x.i]; });
  }
  function held() { var x = flowNow(), d = x && (x.f.keep || {})[x.i]; return d ? JSON.parse(JSON.stringify(d)) : null; }
  // ------------------------------------------------------------ everything that is going on
  // Any number of plans and practices can be open at the same time. A plan keeps its own sets, and a practice its own place.
  function planName(o) {
    var c = !o.mix && o.card && SP.card(o.card), j = !o.mix && window.StudyMap.job(c ? c.job : o.job);
    return o.mix || (c ? c.employer : j.name) + ', ' + SP.kind(o.kind).name.toLowerCase();
  }
  // The plans opened before (state.planRecent), without the one with the key skip.
  function plans(skip) {
    return (P.load().planRecent || []).map(function (r) {
      var m = r.mix && SP.mixOf(r.mix), c = (m || r).card && SP.card((m || r).card), j = window.StudyMap.job(c ? c.job : (m || r).job);
      if (r.mix ? !m : !j || !SP.kind(r.kind) || (r.card && !c)) return null;
      return { mix: r.mix, card: r.mix ? '' : r.card, job: r.mix ? '' : j.id, kind: r.mix ? m.kind || '' : r.kind, time: r.time, role: (j || { role: P.role }).role };
    }).filter(function (o) { return o && SP.key(o) !== skip; });
  }
  // The practices that were begun and are not done, the one used last first. Of a set, and of the repeats of a plan, only the last one counts. An
  // older repeat is not here: its questions wait in the next one.
  function goingOnNow() {
    var l = P.load().flows || {}, seen = {};
    return Object.keys(l).filter(function (id) { return live(l[id]); }).sort(function (a, b) { return used(l[b]) - used(l[a]); }).filter(function (id) {
      var t = l[id].set, k = t ? t.plan + ' ' + t.key : l[id].of && 'again ' + SP.key(l[id].of), p, s;
      if (!k) return true;
      if (seen[k]) return false;
      seen[k] = true;
      if (!t) return Date.now() - used(l[id]) < AGAIN;
      if ((t.o.mix && !SP.mixOf(t.o.mix)) || (t.o.card && !SP.card(t.o.card))) return false;
      p = A().plan(t.o); s = p && p.sets.filter(function (y) { return y.key === t.key; })[0];
      return !!s && !s.done;
    }).map(function (id) { return { id: id, f: l[id] }; });
  }
  // One card: what it is (kind, title), how far it is (segs, line), and a button that goes on at once. A tap on the card opens a sheet
  // with everything about it (openSheet). Nothing opens inside the card.
  function rowOf(what, id, x) {
    return '<li><button type="button" class="face" data-inside="' + what + '" data-id="' + P.esc(id) + '" aria-haspopup="dialog"><span class="kind">' + P.esc(x.kind) + '</span><b>' + P.esc(x.title) + '</b>' + x.segs + '<small><span class="far">' + P.esc(x.line) + '</span> <span class="det">Details</span></small></button>' +
      '<a class="btn on" href="' + P.esc(x.href) + '" aria-label="' + P.esc(x.label + ': ' + x.title) + '">' + x.label + '</a></li>';
  }
  // One segment for each question (or set), green Got it, orange Not yet. More than 60 are one bar.
  function lineOf(states) {
    var n = states.filter(Boolean).length;
    return states.length > 60 ? '<span class="howfar" aria-hidden="true"><i style="width:' + Math.round(100 * n / states.length) + '%"></i></span>' : '<span class="segs" aria-hidden="true">' + states.map(function (s) { return '<i' + (s ? ' class="' + s + '"' : '') + '></i>'; }).join('') + '</span>';
  }
  function planRow(o) {
    var p = A().plan(o), l = p ? p.sets.slice(0, p.enough) : [], n = l.filter(function (s) { return s.done; }).length, s = p && setNow(p), go = s && goingOn(o, s), begun = n || go, x = s && next(o, 0, p), at = x && (x.kind === 'set' || x.kind === 'repeat');
    return p ? rowOf('plan', SP.key(o), { kind: 'Plan', title: planName(o), segs: l.length ? lineOf(l.map(function (y) { return y.done ? 'on' : y === s && go ? 'now' : ''; })) : '', label: s && begun ? 'Continue' : at ? 'Start' : 'Open', href: at ? x.href : A().href.plan(o),
      line: !l.length ? 'Empty' : (n === l.length ? p.doneName : n + ' of ' + many(l.length, 'set') + ' done') + (x && x.kind === 'repeat' ? '. Next: ' + low(x.title) : go ? '. Set ' + s.num + ': ' + progress(go.f).count : s ? '. Next: ' + s.title : '') + '.' + (p.at ? ' Interview: ' + whenText(p.at, SP.typed(o), Date.now()) + '.' : '') }) : '';
  }
  var LETTER = { g: 'on', a: 'again', d: 'done', '-': '' };
  // How far a practice is, for every place that shows it: the cards, the card "Next", the list of sets, and the tabs and the menu inside
  // (steps.js). parts: [{ done, states }], one state for each question as the numbers inside show it, n of them answered, of all.
  // A part to read has the state of its questions now, wherever they were answered. The others are as their page left them (f.got). The cheat
  // sheet has no questions, so it has no state.
  // The minutes that the open part still takes, for a reader who has only a few of them. The cheat sheet has no questions: its areas count.
  function minutesLeft(f, i, p) {
    var h = f.steps[i].href, w = /^learn/.test(h) ? 'read' : /^(mock|listen)/.test(h) ? 'say' : /^quiz/.test(h) ? 'quiz' : /^case/.test(h) ? 'task' : '', n = p.states.length - p.n, y = (f.keep || {})[i];
    return isSheet(f.steps[i]) ? A().minutes('sheet', y && y.n ? 1 - Math.max(0, y.i) / y.n : 1) : w && n > 0 ? A().minutes(w, n) : 0;
  }
  function progress(f) {
    var all = [], parts = f.steps.map(function (s, k) {
      var done = partDone(f, k), g = (f.got || {})[k], l = /^learn/.test(s.href) ? itemsOf(f, k).filter(function (y) { return y.ref; }) : [], m, states;
      if (isSheet(s)) states = [];
      else if (l.length) states = l.map(function (y) { return { got: 'on', again: 'again' }[A().state(y.ref)] || ''; });
      else if (g) states = g[2] ? g[2].split('').map(function (c) { return LETTER[c]; }) : Array.apply(null, Array(g[1])).map(function (y, q) { return q < g[0] ? 'done' : ''; });
      else { m = /(\d+) [a-z ]*(?:question|task)/i.exec(s.line || ''); states = Array.apply(null, Array(m ? Number(m[1]) : 1)).map(function () { return done ? 'done' : ''; }); }
      all = all.concat(states);
      return { done: done, skipped: skipped(f, k), states: states, n: states.filter(Boolean).length };
    }), i = partNow(f), step = f.steps[i], n = all.filter(Boolean).length, min = step ? minutesLeft(f, i, parts[i]) : 0, left = min ? ', about ' + P.mins(min) + ' left' : '', several = parts.length > 1 && step;
    return { parts: parts, n: n, of: all.length, count: n + ' of ' + all.length + ' answered',
      line: (several ? 'Part ' + (i + 1) + ' of ' + parts.length + ': ' + low(step.name) + left + '. ' : '') + n + ' of ' + all.length + ' answered' + (several ? '' : left) + '.',
      segs: parts.length < 2 || all.length > 40 ? lineOf(all) : '<span class="bars" aria-hidden="true">' + parts.filter(function (p) { return p.states.length; }).map(function (p) { return lineOf(p.states).replace('class="segs"', 'class="segs" style="flex-grow:' + p.states.length + '"'); }).join('') + '</span>' };
  }
  function flowRow(x) {
    var f = x.f, step = f.steps[partNow(f)], several = f.steps.length > 1, t = f.set ? [] : topicsIn(f), y = progress(f);
    return rowOf('flow', x.id, { kind: f.set ? 'Set ' + f.set.num + ' of ' + planName(f.set.o) : several ? 'Practice with ' + f.steps.length + ' parts' : step.name, title: f.set ? f.name.replace(/^Set \d+: /, '') || 'Set ' + f.set.num : t.length ? names(t, 2) : f.name || 'Practice', label: 'Continue', href: step.href, segs: y.segs, line: y.line });
  }
  function ago(t) { var d = new Date(t); return day(d.toISOString()) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  var STATE = { got: ['ok', 'Got it'], again: ['ny', 'Not yet'], next: ['act', 'Next'], '': ['', ''] };
  function off(what, id) { return '<button type="button" class="linkish" data-off="' + what + '" data-id="' + P.esc(id) + '">Take off this list</button>'; }
  function line(text, state) { var s = STATE[state] || ['', state]; return '<li><span class="t">' + text + '</span><span class="m ' + s[0] + '">' + P.esc(s[1]) + '</span></li>'; }
  function lines(l) { return '<ol class="what">' + l.join('') + '</ol>'; }
  // The inside of a plan: how its questions went, its sets, and the way to it.
  function planInside(o, cb) {
    var p = A().plan(o), sets = p ? p.sets.slice(0, p.enough) : [], refs = flat(sets.map(function (s) { return s.refs; })), now = p && p.next ? p.next.set : 0, n = { got: 0, again: 0, 'new': 0 }, left = sets.reduce(function (a, s) { return a + s.left; }, 0);
    refs.forEach(function (r) { n[A().state(r)]++; });
    var l = sets.map(function (s) {
      var go = !s.done && goingOn(o, s);
      var k = s.refs.filter(function (r) { return A().state(r) !== 'new'; }).length;
      return line('<b>Set ' + s.num + '</b> ' + P.esc(s.title), s.done ? 'Done' : go ? progress(go.f).count : k ? k + ' of ' + s.refs.length + ' answered' : s.num === now ? 'next' : '');
    });
    cb('<p>' + many(refs.length, 'question') + ': ' + n.got + ' Got it, ' + n.again + ' Not yet, ' + n['new'] + ' new.' + (left ? ' About ' + P.mins(left) + ' left.' : '') + '</p>' + topicList(refs.map(function (r) { return { t: A().topicOf(r), on: A().state(r) === 'got' }; }), 'questions you got') + '<h3>Sets</h3>' + lines(l),
      '<a class="btn" href="' + P.esc(A().href.plan(o)) + '">Open this plan</a><a class="quiet" href="' + P.esc(P.href('review.html', 'of=' + encodeURIComponent(SP.key(o)))) + '">Review this plan</a>' + off('plan', SP.key(o)));
  }
  // The topic that a quiz question belongs to (PICKS, from data/subject-picks.js).
  // k: 'q' for a quiz question, 'ex' for a task of data/scen/.
  function pickTopic(k, id) { var M = window.StudyMap; return Object.keys(window.PICKS || {}).filter(function (t) { return M.split(window.PICKS[t][k]).indexOf(id) >= 0; })[0] || ''; }
  // The questions or tasks of a part, with how each one went: [{ ref | task | quiz, r }].
  function itemsOf(f, i) {
    var step = f.steps[i], k = (f.keep || {})[i], u = new URLSearchParams(step.href.split('?')[1] || '');
    if (/^learn/.test(step.href)) return (P.getList(u.get('list')) || (f.set && (setOf(f.set.o, f.set.num) || {}).refs) || []).map(function (r) { var y = A().last(r); return { ref: r, r: y ? (y.r === 'got' ? 'got' : 'again') : '' }; });
    if (k && k.list) return k.list.filter(function (y) { return !y.again; }).map(function (y) { return { ref: y.ref, r: y.r ? (y.r === 'got' ? 'got' : 'again') : '' }; });
    if (k && k.ids) return k.ids.map(function (id, j) { var y = k.session[j]; return { task: id, r: y ? (y.got >= y.max ? 'got' : 'again') : '' }; });
    if (k && k.items) return k.items.filter(function (y) { return !y.repeat; }).map(function (y) { return { quiz: y.q, y: y }; });
    return [];
  }
  function topicFor(y) { return y.quiz ? pickTopic('q', y.quiz) : y.task ? pickTopic('ex', y.task) : A().topicOf(y.ref) || ''; }
  // What a practice is about: the topics of all its parts. A part that was not opened yet names them in its address, or in its set.
  function topicsIn(f) {
    var l = [];
    f.steps.forEach(function (s, i) {
      var u = new URLSearchParams(s.href.split('?')[1] || '');
      l = l.concat(itemsOf(f, i).map(topicFor), String(u.get('subjects') || u.get('topic') || '').split(',').filter(A().topic), (P.getList(u.get('list')) || []).map(function (r) { return A().topicOf(r) || ''; }));
    });
    if (f.set) l = ((setOf(f.set.o, f.set.num) || {}).refs || []).map(A().topicOf).concat(l);
    return uniq(l.filter(Boolean));
  }
  // Every topic with how far it is: l is [{ t (topic), on (counts as done) }], word: what was counted.
  function topicList(l, word) {
    var by = {}, ids = [];
    l.forEach(function (x) { if (!x.t) return; if (!by[x.t]) { by[x.t] = [0, 0]; ids.push(x.t); } if (x.n !== 0) by[x.t][1]++; if (x.on) by[x.t][0]++; });
    function chips(a) { return '<ul class="tps">' + a.map(function (t) { var n = by[t]; return '<li' + (n[1] && n[0] === n[1] ? ' class="all"' : '') + '>' + P.esc(short(t)) + (n[1] ? ' <b>' + n[0] + ' of ' + n[1] + '</b>' : '') + '</li>'; }).join('') + '</ul>'; }
    return !ids.length ? '' : '<h3>' + many(ids.length, 'topic') + (word ? ', ' + word : '') + '</h3>' + chips(ids);
  }
  // The inside of a practice: when it began, its parts, and the questions of the part that is open, with how each one went.
  function flowInside(x, cb) {
    var f = x.f, i = partNow(f), step = f.steps[i], far = progress(f).parts, l = itemsOf(f, i), need = [];
    if (l.some(function (y) { return y.task; })) need.push('scenarios');
    if (l.some(function (y) { return y.quiz; })) need.push('questions');
    P.fetchFiles(P.kinds(need), function () {
      A().load(l.map(function (y) { return y.ref; }).filter(Boolean), function () {
        function by(list, id) { return (list || []).filter(function (y) { return y.id === id; })[0]; }
        var next = false, rows = l.map(function (y) {
          var q, text, s = y.r, right;
          if (y.quiz) {
            q = by(window.QUESTIONS, y.quiz); if (!q) return ''; text = P.fmt(q.q);
            right = q.a.length === y.y.picked.length && q.a.every(function (z) { return y.y.picked.indexOf(z) >= 0; });
            s = !y.y.checked ? '' : right && !y.y.guess ? 'got' : 'again';
          } else if (y.task) { q = by(window.SCEN, y.task); if (!q) return ''; text = P.esc(q.title); }
          else { q = A()['case'](y.ref); if (q) text = q.title; else { q = A().q(y.ref); if (!q) return ''; text = P.esc(q.ask); } }
          if (!s && !next) { next = true; s = 'next'; }
          var t = topicFor(y);
          return line(text + (t ? '<small>' + P.esc(short(t)) + '</small>' : ''), s);
        }).filter(Boolean);
        var about = l.map(function (y) { return { t: topicFor(y), on: y.quiz ? y.y.checked || (y.y.picked || []).length : y.r }; }).concat(topicsIn(f).map(function (t) { return { t: t, n: 0 }; }));
        cb('<p>' + (f.name && !f.set ? P.esc(f.name) + '. ' : '') + 'Started ' + ago(f.t).replace(/^T/, 't').replace(/^Y/, 'y') + '.</p>' + topicList(about, l.length ? 'answered so far' : '') +
          (f.steps.length > 1 ? '<h3>Parts</h3><ol class="what">' + f.steps.map(function (s, j) { return line('<b>' + P.esc(s.name) + '</b>', far[j].done ? 'Done' : far[j].n ? far[j].n + ' of ' + far[j].states.length + ' answered' : j === i ? 'next' : s.line.replace(/\.$/, '')); }).join('') + '</ol>' : '') +
          (rows.length ? '<h3>' + P.esc(step.name) + '</h3>' + lines(rows) : ''), resetButton(f, x.id) + off('flow', x.id));
      }, { src: false });
    });
  }
  // The sheet, the tabs and the list of areas are in common.js, for the pages without this script too.
  var sheet = P.sheet, closeSheet = P.closeSheet, panel = P.panel, areas = P.areas;
  // The details of a card.
  function details(what, id, d) {
    var f, o, face = document.querySelector('.going [data-id="' + id + '"]'), go = face && face.parentNode.querySelector('a.on');
    function put(html, foot) { if (P.sheetNow === d) d.fill(html, (go ? '<a class="btn primary" href="' + P.esc(go.getAttribute('href')) + '">' + go.textContent + '</a>' : '') + foot); }
    if (what === 'plan') { o = plans('').filter(function (y) { return SP.key(y) === id; })[0]; if (o) planInside(o, put); }
    else { f = (P.load().flows || {})[id]; if (f) flowInside({ id: id, f: f }, put); }
  }
  function going(box, c) {
    var l = c.plans ? plans(c.skip) : [], files = {};
    if (!box) return;
    l.concat(c.flows ? Object.keys(P.load().flows || {}).map(function (id) { return (P.load().flows[id].set || {}).o; }).filter(Boolean) : []).forEach(function (o) { SP.cardFiles(o).forEach(function (f) { files[f] = true; }); });
    P.fetchFiles(Object.keys(files), function () {
      // Where the plans are shown too, the card of a plan goes on with its set or its repeat, so that is not here a second time.
      var known = {}, max = c.max || 3;
      (c.plans ? plans('').concat(c.o || []) : []).forEach(function (o) { known[SP.key(o)] = true; });
      function ol(r) { return '<ol class="rows2 going">' + r.join('') + '</ol>'; }
      function part(title, rows) {
        var few = rows.length > max + 1 ? rows.slice(0, max) : rows, rest = rows.slice(few.length);
        return !rows.length ? '' : '<section><h2>' + P.esc(title) + '</h2>' + ol(few) + (rest.length ? '<details class="rest"><summary>Show ' + rest.length + ' more</summary>' + ol(rest) + '</details>' : '') + '</section>';
      }
      var html = (c.flows ? part(c.title, goingOnNow().filter(function (x) { return !known[x.f.set ? x.f.set.plan : x.f.of ? SP.key(x.f.of) : '']; }).map(flowRow)) : '') + part(c.flows ? 'My other plans' : c.title, l.map(planRow).filter(Boolean));
      if (html && c.after) html += c.after;
      // Drawn again while the page is open (fresh): what is open stays open, and a line with Undo stays.
      if (html === box.html || box.querySelector('.gone')) return;
      var more = !!box.querySelector('details.rest[open]'), rest;
      box.html = html; box.innerHTML = html; rest = box.querySelector('details.rest');
      if (more && rest) rest.open = true;
      var now = P.sheetNow; if (now && now.about && box.querySelector('[data-id="' + now.about[1] + '"]')) details(now.about[0], now.about[1], now);
    });
    if (box.wired) return;
    box.wired = true;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-inside]'), li = b && b.parentNode, what, id, d;
      if (!b) return;
      what = b.getAttribute('data-inside'); id = b.getAttribute('data-id');
      d = sheet({ title: b.querySelector('b').textContent, sub: b.querySelector('.kind').textContent + '. ' + b.querySelector('.far').textContent });
      d.about = [what, id];
      details(what, id, d);
      d.addEventListener('click', function (y) { if (y.target.closest('[data-off]')) { closeSheet(); off1(what === 'flow', id, li); } });
    });
  }
  // Off the list: the answers and the sets that are done stay. The line stays until the page is left, with a way to undo it.
  function off1(flow, id, li) {
    var was, old = li.innerHTML;
    P.update(function (s) {
      if (flow) { was = (s.flows || {})[id]; if (s.flows) delete s.flows[id]; }
      else { was = s.planRecent; s.planRecent = (s.planRecent || []).filter(function (r) { return SP.key(r) !== id; }); }
    });
    li.innerHTML = '<p class="gone" role="status">Off the list. Your answers stay in Review. <button type="button" class="linkish">Undo</button></p>';
    li.querySelector('button').onclick = function () {
      P.update(function (s) { if (flow) { s.flows = s.flows || {}; s.flows[id] = was; } else s.planRecent = was; });
      li.innerHTML = old;
    };
    li.querySelector('button').focus({ preventScroll: true });
  }
  // fresh(draw): calls draw() when something changed in another tab or on another device while this page is open, with the new answers.
  function fresh(draw) {
    var timer = 0;
    function go() { clearTimeout(timer); timer = setTimeout(function () { P.answers(function (log) { A().useLog(log); draw(); }); }, 150); }
    window.addEventListener('storage', function (e) { if (e.key === 'prepSite.v1') go(); });
    if (window.Sync) window.Sync.live(go);
  }
  // Puts the parts of the page that changed (sels) in place, from the HTML of the whole page. A part that is in use stays.
  function swap(main, html, sels) {
    var x = document.createElement('div');
    x.innerHTML = html;
    sels.forEach(function (sel) {
      var a = main.querySelector(sel), b = x.querySelector(sel);
      if (a && b && a.outerHTML !== b.outerHTML && !a.contains(document.activeElement) && !a.querySelector('details[open]')) a.replaceWith(b);
    });
  }
  // Starting a set again, from inside it (owner, 2026-12-24: the button on the plan alone was hard to find): in the list of its questions
  // (steps.js), on its last screen and in the details of its card. It is done at once, the set opens at its first part, and that page offers Undo (offerUndo).
  function resetButton(f, id) { return f && f.set ? '<button type="button" class="btn" data-again-set="' + P.esc(id) + '">Reset this set</button>' : ''; }
  function resetSet(o, num) {
    var undo = A().reset(o, num);
    if (undo) try { sessionStorage.setItem('resetUndo', JSON.stringify({ o: o, num: num, back: undo.back })); } catch (e) { /* no storage: without Undo */ }
    location.href = setHref(o, num, true);
  }
  // On the first page of a set that was just reset.
  function offerUndo() {
    var b = null;
    if (!flowNow()) return;
    try { b = JSON.parse(sessionStorage.getItem('resetUndo')); sessionStorage.removeItem('resetUndo'); } catch (e) { return; }
    function say() { if (window.Marks) window.Marks.toast('Set ' + b.num + ' starts again.', function () { A().unreset(b.back); location.href = A().href.plan(b.o); }); }
    if (b) { if (window.Marks) say(); else P.fetchFiles(['marks.js'], say); }
  }
  (function () {
    var b = null; try { b = sessionStorage.getItem('resetUndo'); } catch (e) { /* no storage */ }
    if (b && window.Ask && window.Ask.ready) window.Ask.ready(function () { setTimeout(offerUndo, 0); });
  })();
  if (document.addEventListener) document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-again-set]'), f = b && (P.load().flows || {})[b.getAttribute('data-again-set')];
    if (f && f.set) resetSet(f.set.o, f.set.num);
  });
  function inSet() { var x = flowNow(); return !!x && !!x.f.set; }
  // The card at the end of a part, or '' when this page is not part of such a practice. It also notes that the part is done.
  // early: the part was ended before its last question, so it does not count.
  function flowCard(early) {
    var h = flowNext(early), x = flowNow();
    return h && x && x.f.set ? h + '<p class="startover">' + resetButton(x.f, x.id) + '</p>' : h;
  }
  function flowNext(early) {
    var x = flowNow(), f, i = x && x.i, k, n, o, d;
    if (!x) return '';
    if (!early) partOver(x);
    f = flowNow().f; o = f.set ? f.set.o : f.of; // the plan that it belongs to
    if (f.steps.length === 1 && !o) return ''; // one part alone: the page has its own card
    k = openPart(f, i); if (k === i) k = -1;
    n = f.steps[k];
    d = n && f.set && instead(o, f.set.num);
    if (d) {
      if (d.over) d.href = n.href; else d.other = [['Go on with part ' + (k + 1) + ' of ' + f.steps.length, n.href]];
      return stepCard('Next in my plan', o, d);
    }
    if (n) return card('Next: part ' + (k + 1) + ' of ' + f.steps.length, n.name, n.line, n.href, n.label);
    if (o && (early || openPart(f, i) < 0)) { n = next(o); if (n) return stepCard((early || !f.set ? '' : 'Set ' + f.set.num + ' is done. ') + 'Next in my plan', o, n); }
    return card('All ' + f.steps.length + ' parts are done', 'See how it went', 'Each part is in your history, with your answers.', P.href('review.html', 'tab=history'), 'Open my history');
  }
  // Notes that this part is done, and with the last one the set.
  function partOver(x) {
    var f = x.f, i = x.i, set = f.set, s;
    if (partDone(f, i)) return;
    P.update(function (st) {
      var y = st.flows[x.id], d = {};
      y.steps.forEach(function (z, j) { if (partDone(y, j)) d[j] = true; });
      d[i] = true; y.done = d;
    });
    if (set && isSheet(f.steps[i])) SP.tick(set.o, 'sheet', true);
    f = flowNow().f; s = set && openPart(f, i) < 0 && A().plan(set.o); s = s && s.sets[set.num - 1];
    if (s && s.key === set.key) A().mark(set.o, set.num, 'mocked');
  }
  // The cheat sheet has no last screen, so its button leads on: { href, label } of the next open part, or of the plan when there is none.
  // over() notes the part as done and gives the address.
  function ahead() {
    var x = flowNow(), k = openPart(x.f, x.i), s = k === x.i ? null : x.f.steps[k];
    return s ? { href: s.href, label: 'Next: ' + s.name } : { href: x.f.set ? A().href.plan(x.f.set.o) : P.href('practice.html'), label: x.f.set ? 'Back to my plan' : 'Back to Practice' };
  }
  function over() { var to = ahead().href; partOver(flowNow()); return to; }
  // Between two parts of a set the clock can say something else than to go on: a break, or the last hours before the interview. After the
  // answers were read, what waits comes first, such as a repeat (justRead in day.js, so that My plan says the same). null: the set goes on.
  function instead(o, num) {
    var p = A().plan(o), s = p && p.sets[num - 1], d;
    if (!s || !window.Day) return null;
    d = next(o, 0, p);
    return d && ['set', 'done', 'free'].indexOf(d.kind) < 0 ? d : null;
  }
  function nextCard(o) { var n = next(o); return n ? stepCard('Next in my plan', o, n) : ''; }
  // "Mark as done" ends a step that no answer shows, and the card shows the next one at once. "Continue" ends a break on its way.
  // onOver(fn): how a page with a card of its own draws it again.
  var redraw = null;
  function onOver(fn) { redraw = fn; }
  function say(text, undo) { function go() { window.Marks.toast(text, undo); } if (window.Marks) go(); else P.fetchFiles(['marks.js'], go); }
  if (document.addEventListener) document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-over]'), o = b && drawn[b.getAttribute('data-of')], id = o && b.getAttribute('data-over'), box = o && b.closest('.nextup'), name;
    // The button goes away with the old card, so the keyboard goes on with the main button of the new one.
    function again() {
      var x;
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (redraw) redraw();
      else { x = document.createElement('div'); x.innerHTML = nextCard(o); if (box && x.firstChild) box.replaceWith(x.firstChild); }
      box = document.querySelector('.nextup'); x = box && box.querySelector('a, button');
      if (x) x.focus({ preventScroll: true });
    }
    if (!o) return;
    window.Day.mark({ o: o }, id);
    if (b.tagName === 'A') return;
    name = box && box.querySelector('h2').textContent;
    again();
    say(id === 'repeat' ? 'Put off for an hour.' : (name || 'It') + ': done.', function () { window.Day.unmark({ o: o }, id); again(); });
  });

  // ------------------------------------------------------------ what a mock interview asks
  var MINUTE = 60000, OLDER = 3;
  // All questions rated Not yet, also those of the last 10 minutes: Ask.due leaves these out.
  function notYet(now, o) { return A().due((now || Date.now()) + 11 * MINUTE, o); }
  // The best n of a list: first the ones rated Not yet that are due, then new ones in the order of the list, then the ones rated
  // Got it, the oldest first, and last the ones rated Not yet a moment ago.
  function best(refs, n, now) {
    var due = A().due(now), late = {}, rank = {};
    due.forEach(function (r, i) { late[r] = i; });
    refs = uniq(refs);
    refs.forEach(function (r, i) {
      var st = A().state(r), last = A().last(r);
      rank[r] = r in late ? [0, late[r]] : st === 'new' ? [1, i] : st === 'got' ? [2, (last && last.at) || 0] : [3, i];
    });
    return refs.slice().sort(function (a, b) { return rank[a][0] - rank[b][0] || rank[a][1] - rank[b][1]; }).slice(0, n);
  }
  // The most asked questions of this job, for a person without a plan: [refs]. None when no job is chosen.
  function asked() {
    var job = M.jobs().filter(function (j) { return j.role === P.role; })[0];
    return job ? A().list({ job: job.id, kind: 'tech' }).map(function (x) { return x.ref; }) : [];
  }
  // pick(x, o, now) -> { refs, set, older } or null. x: { set, topics, refs, again, n } from the address, o: the plan.
  //   a set    its questions, and up to 3 older ones of the same plan that are rated Not yet and due
  //   a plan   the set that waits for its mock interview, else the best of the sets learned so far, then of the ones after them
  //   nothing  the most asked questions of the job
  function pick(x, o, now) {
    var n = x.n || 5, p, s, older, all, known;
    if (x.refs) return { refs: uniq(x.refs.map(A().moved)).filter(A().topicOf) };
    if (x.again) return { refs: uniq(A().due(now, x.of).concat(notYet(now, x.of))).slice(0, n) };
    if (x.mine) return { refs: best(window.Marks.mine(x.of), n, now) };
    if (x.topics) return { refs: best(SP.turns(x.topics.map(A().topic).filter(Boolean).map(function (t) { return t.core.concat(t.extra); })), n, now) };
    p = o && A().plan(o);
    if (!p) { all = x.set ? [] : asked(); return all.length ? { refs: best(all, n, now) } : null; }
    if (x.set) s = setOf(o, x.set);
    else if (n === P.many('set', 5) && p.next && p.next.what === 'mock') s = p.sets[p.next.set - 1];
    if (s) {
      all = {}; A().list(o).forEach(function (y) { all[y.ref] = true; });
      older = !x.set ? [] : A().due(now).filter(function (r) { return all[r] && s.refs.indexOf(r) < 0; }).slice(0, OLDER);
      return { refs: s.refs.concat(older), set: s.num, older: older.length };
    }
    if (x.set) return null;
    all = flat(p.sets.map(function (y) { return y.refs; }));
    known = flat(p.sets.filter(function (y) { return y.learned; }).map(function (y) { return y.refs; })).concat(all.filter(function (r) { return A().state(r) !== 'new'; }));
    return { refs: best(known, n, now).concat(all.filter(function (r) { return known.indexOf(r) < 0; })).slice(0, n) };
  }
  // One set of a plan by its number, also when the time left is too short for it.
  function setOf(o, num) { return ((A().plan(copy(o, { time: 'all' })) || {}).sets || [])[num - 1] || null; }
  function copy(o, more) { var x = {}, k; for (k in o) x[k] = o[k]; for (k in more) x[k] = more[k]; return x; }
  // How many questions the same choice still has that were not in this session.
  function rest(x, o, used) {
    var all = x.topics ? flat(x.topics.map(A().topic).filter(Boolean).map(function (t) { return t.core.concat(t.extra); })) : x.again ? notYet(0, x.of) : x.mine ? window.Marks.mine(x.of) : o ? flat(A().plan(o).sets.map(function (s) { return s.refs; })) : asked();
    return uniq(all).filter(function (r) { return used.indexOf(r) < 0; }).length;
  }

  // ------------------------------------------------------------ feedback in a few words
  // The words of a piece of HTML, as plain text.
  function bare(html) {
    var t = String(html || '').replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ');
    [['&lt;', '<'], ['&gt;', '>'], ['&quot;', '"'], ['&#39;', "'"], ['&nbsp;', ' '], ['&amp;', '&']].forEach(function (x) { t = t.split(x[0]).join(x[1]); });
    return t.replace(/\s+/g, ' ').replace(/ ([.,;:?!])(?=\s|$)/g, '$1').trim();
  }
  // A key point (HTML) as a reminder of at most 14 words: its bold name ("The number:"), else its first sentence, cut at a comma.
  // The result is safe HTML.
  function brief(html) {
    var b = /^\s*<(b|strong)>([\s\S]*?)<\/\1>\s*([.:;]?)/.exec(html || ''), t = bare(b && (b[3] || /[.:;]\s*$/.test(b[2])) ? b[2] : html).split(/[.;:?!]["']?(?=\s|$)/)[0].replace(/[\s,.:;]+$/, ''), w = t.split(' '), i;
    if (w.length > 14) {
      for (i = 13; i > 2 && !/,$/.test(w[i]); i--);
      t = i > 2 ? w.slice(0, i + 1).join(' ').replace(/,$/, '') : w.slice(0, 12).join(' ') + ' ...';
    }
    return P.esc(t);
  }
  // The first sentence of a text (with the marks of Prep.fmt), at most about 30 words. A very short one gets the next one too.
  function sentence(text) {
    var t = String(text || '').replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/\s+/g, ' ').trim(), all = t.match(/.+?[.!?]["')\]]*(?=\s+["'(`*]*[A-Z0-9]|$)/g) || [t], s = all[0].trim(), w;
    if (all[1] && s.split(' ').length < 8 && (s + all[1]).split(' ').length <= 32) s += ' ' + all[1].trim();
    w = s.split(' ');
    if (w.length <= 32) return s;
    s = w.slice(0, 28).join(' ').replace(/[,;:]$/, '');
    // A cut inside code or bold text would leave its mark open.
    ['`', '**'].forEach(function (k) { if ((s.split(k).length - 1) % 2) s += k; });
    return s + ' ...';
  }
  // How often each point of a question was left out, in all its answers so far: { the place of the point: times }.
  function leftOut(ref) {
    var n = {};
    (A().saidNow(P.load().log || [])[A().keyOf(ref)] || []).forEach(function (x) {
      for (var i = 0; x.pts && i < (x.of || 0); i++) if (x.pts.indexOf(i) < 0) n[i] = (n[i] || 0) + 1;
    });
    return n;
  }

  // ------------------------------------------------------------ my results
  // One line for each session, in the history that quiz.html keeps (state.quizHistory). topics: ids of data/subjects.js.
  function keep(x) {
    P.update(function (s) { (s.quizHistory = s.quizHistory || []).push({ id: P.run || undefined, when: P.today(), mode: x.mode, right: x.right, total: x.total, topics: x.topics, role: P.role }); });
  }
  var MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  // when: "2026-12-23 22:29" of this browser, or a time of the answer log, which is in UTC.
  function day(when) {
    var t = String(when || ''), x = /T/.test(t) ? new Date(t) : null, d;
    t = x && !isNaN(x) ? [x.getFullYear(), ('0' + (x.getMonth() + 1)).slice(-2), ('0' + x.getDate()).slice(-2)].join('-') : t.slice(0, 10);
    d = t.split('-');
    return t === P.today().slice(0, 10) ? 'Today' : d.length === 3 ? MONTHS[Number(d[1]) - 1] + ' ' + Number(d[2]) : t;
  }
  function sessionName(x) { return x.mode === 'mock' ? 'Mock interview' : x.mode === 'tasks' ? 'Tasks' : 'Quick quiz'; }
  function sessionTopics(x) {
    if (x.topics) return names(x.topics, 3);
    var all = Object.keys(x.byTopic || {}).map(function (t) { return P.topicInfo(t).name; });
    return all.slice(0, 3).join(', ') + (all.length > 3 ? ' and ' + (all.length - 3) + ' more' : '');
  }
  // Asking the missed ones again right away is not a result of its own.
  function sessions() { return (P.load().quizHistory || []).filter(function (x) { return x && x.total && x.mode !== 'retry'; }).reverse(); }
  function results(max) {
    var all = sessions();
    if (!all.length) return '<p class="muted">No results yet.</p>';
    return '<ul class="results">' + all.slice(0, max || 10).map(function (x) {
      return '<li><span class="t"><b>' + P.esc(sessionName(x)) + '</b><small>' + P.esc([day(x.when), sessionTopics(x)].filter(Boolean).join(': ')) + '</small></span><span class="m">' + x.right + ' of ' + x.total + '</span></li>';
    }).join('') + '</ul>';
  }

  // ------------------------------------------------------------ the kinds of tasks
  // First the kinds of case.html (you say these out loud), then those of data/scen/. ask.js names both, because the plan chooses among them.
  var TYPES = A().TYPES;
  function typesOf(k) { return k.id.split(','); }
  function typeName(type) { return (TYPES.filter(function (k) { return typesOf(k).indexOf(type) >= 0; })[0] || {}).name || type; }
  function typeHref(k, n) { return P.href('scenarios.html', 'types=' + k.id + '&count=' + arg(n || P.many('task', 5)) + '&start=1'); }
  // topics: only the tasks of these topics. missed: only the ones that went wrong the last time.
  // n: how many tasks the address asks for.
  // kinds(items): [{ id, name, n, href, live }], each kind that has tasks. items: the tasks of data/scen/ to count, none before they
  // are there. live: a kind of case.html. An id can be in both, such as design.
  function kinds(items, topics, missed, n) {
    var K = A().KINDS || {}, ex = {}, done = missed ? taskResults() : {}, out;
    (topics || []).forEach(function (t) { M.split(M.picks(t).ex).forEach(function (id) { ex[id] = true; }); });
    items = (items || []).filter(function (x) { var r = done[x.id]; return (!topics || ex[x.id]) && (!missed || (r && r.got < r.max)); });
    out = Object.keys(K).map(function (k) {
      return { id: k, live: true, name: K[k], n: A().cases({ kind: k, topic: topics || undefined }).filter(function (r) { return !missed || A().state(r) === 'again'; }).length, href: A().href['case']({ kind: k, topic: topics || undefined, n: arg(n || P.many('task', 5)) }) + (missed ? '&again=1' : '') };
    });
    TYPES.forEach(function (k) { out.push({ id: k.id, name: k.name, n: items.filter(function (x) { return typesOf(k).indexOf(x.type) >= 0; }).length, href: typeHref(k, n) + (topics ? '&subjects=' + topics.join(',') : '') + (missed ? '&missed=1' : '') }); });
    return out.filter(function (k) { return k.n; });
  }

  // ------------------------------------------------------------ the task of a set
  // setKinds(o, num, items, n): the kinds of tasks for set num of the plan o, as kinds() gives them. turn: true on the one that the plan opens.
  // The plan chose it, and counted its minutes (chooser in ask.js). When data/plans.js says what the interviews for the job test, the address
  // of a kind names the tasks that come first, so that the page opens the ones that the plan counted.
  function setKinds(o, num, items, n) {
    var s = ((A().plan(o) || {}).sets || [])[num - 1], t = s && s.task, l = kinds(items, t ? t.topics : s ? uniq(s.refs.map(A().topicOf)) : [], false, n), now;
    if (t) l.forEach(function (k) { var ids = k.live ? [] : t.first(k.id); if (ids.length) k.href += '&first=' + ids.slice(0, 8).join(','); });
    now = l.filter(function (k) { return t && k.id === t.kind && !!k.live === t.live; })[0] || l[0];
    if (now) now.turn = true;
    return l;
  }

  // The last result of each task of data/scen/ on every device: { id: { got, max, at } }. log: the answers that Prep.answers gives.
  // state.scen.since: when the results were cleared on scenarios.html. Older answers stay in the log and do not count.
  function taskResults(log) {
    var s = P.load(), v = s.scen || {}, items = A().itemsNow(), out = {}, k;
    for (k in items) out[k] = items[k];
    A().counted(log || s.log || []).forEach(function (e) { if (e && e.kind === 'scen' && e.id && e.max && !(v.since && String(e.at) <= v.since)) out[e.id] = { got: e.got, max: e.max, at: e.at }; });
    return out;
  }
  // The tasks of online tests, the most common ones first.
  var TEST = ['sql', 'calc', 'script', 'judge', 'mc,debug', 'write'];
  // The list of the kinds, for scenarios.html. done: what taskResults gives.
  // ask.js knows it for the kinds of case.html. test: for an online test, whose tasks come first and the talks of a live round last.
  function kindList(items, done, test) {
    var all = kinds(items);
    function place(k) { var i = TEST.indexOf(k.id); return k.live ? TEST.length + 1 : i < 0 ? TEST.length : i; }
    if (test) all = all.map(function (k, i) { return [k, i]; }).sort(function (a, b) { return place(a[0]) - place(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    function side(k) {
      var n = k.live ? A().cases({ kind: k.id }).filter(function (r) { return A().state(r) !== 'new'; }).length : items.filter(function (x) { return typesOf(k).indexOf(x.type) >= 0 && (done || {})[x.id]; }).length;
      return n ? n + ' of ' + k.n + ' done' : many(k.n, 'task');
    }
    function rows(l) { return '<ol class="rows2 two">' + l.map(function (k) { return '<li><a href="' + P.esc(k.href) + '"' + P.manyLink('task') + '><span class="t"><b>' + P.esc(k.name) + '</b></span><span class="m">' + side(k) + '</span></a></li>'; }).join('') + '</ol>'; }
    return rows(all);
  }

  // ------------------------------------------------------------ the search for a topic
  // The topics to offer before anything is typed: those of the plan from its next set on, else the most asked ones of the job.
  function offers(o, n) {
    var p = o && A().plan(o), refs = p ? flat(p.sets.slice(p.next ? p.next.set - 1 : 0).map(function (s) { return s.refs; })) : asked();
    return uniq(refs.map(A().topicOf)).filter(Boolean).slice(0, n || 4);
  }
  // topicPicker(box, { chosen: [ids], offer: [ids], only: function (id), none: text, on: function (ids), go: label, start: function (ids) }):
  // any number of topics. The chosen ones come first, then a few to tap, the search of search.js, and all topics by area in a sheet, where a
  // whole area can be taken at once. only: which topics count. on: after each change. go and start: a button of its own.
  function topicPicker(box, opts) {
    var chosen = uniq((opts.chosen || []).map(function (id) { return (A().topic(id) || {}).id; }).filter(ok)), m = null;
    function ok(id) { return !!id && !!A().topic(id) && (!opts.only || opts.only(id)); }
    function chip(id) { var on = chosen.indexOf(id) >= 0; return '<button type="button" data-topic="' + P.esc(id) + '" aria-pressed="' + on + '">' + P.esc(short(id)) + (on ? ' <span aria-hidden="true">&times;</span>' : '') + '</button>'; }
    function areaIds(g) { return uniq(g.list.map(function (s) { return (A().topic(s.id) || {}).id; })).filter(ok); }
    function note(g) { var ids = areaIds(g), n = ids.filter(function (id) { return chosen.indexOf(id) >= 0; }).length; return n ? n + ' of ' + ids.length : String(ids.length); }
    var groups = (window.SUBJECTS || []).filter(function (g) { return areaIds(g).length; });
    box.innerHTML = '<div class="pick hits" role="group" aria-label="Topics"></div><div class="find"></div><p class="hint none" role="status"></p>' +
      '<p class="by"><button type="button" class="btn" data-by>All topics by area</button></p>' +
      (opts.go ? '<button type="button" class="btn go" data-start>' + P.esc(opts.go) + '</button>' : '');
    var hits = box.querySelector('.hits'), none = box.querySelector('.none');
    // All topics by area: one sheet, with every area open.
    function byArea() {
      return groups.map(function (g) {
        var ids = areaIds(g), all = ids.every(function (id) { return chosen.indexOf(id) >= 0; });
        return '<section data-area="' + P.esc(g.id) + '"><h3>' + P.esc(g.name) + ' <small>' + note(g) + '</small></h3><div class="pick">' + (ids.length > 1 ? '<button type="button" data-all="' + P.esc(g.id) + '" aria-pressed="' + all + '">' + (all ? 'Drop all' : 'All ' + ids.length) + '</button>' : '') + ids.map(chip).join('') + '</div></section>';
      }).join('');
    }
    function inSheet() { return P.sheetNow && P.sheetNow.picker === box ? P.sheetNow : null; }
    function draw() {
      hits.innerHTML = chosen.map(chip).join('') + (opts.offer || []).filter(function (id) { return ok(id) && chosen.indexOf(id) < 0; }).map(chip).join('') + (chosen.length > 1 ? '<button type="button" class="linkish" data-none>Clear</button>' : '');
      if (inSheet()) inSheet().querySelector('.in').innerHTML = byArea();
      if (opts.go) box.querySelector('[data-start]').disabled = !chosen.length;
    }
    function change(ids, focus) {
      chosen = ids; none.textContent = ''; draw();
      P.update(function (s) { s.lastTopics = chosen; });
      if (opts.on) opts.on(chosen.slice());
      if (focus && focus()) focus().focus({ preventScroll: true });
    }
    function toggle(id, focus) { change(chosen.indexOf(id) >= 0 ? chosen.filter(function (x) { return x !== id; }) : chosen.concat(id), focus); }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'), k, d, g, ids;
      if (!b) return;
      if (b.hasAttribute('data-topic')) { k = b.getAttribute('data-topic'); d = inSheet() || hits; toggle(k, function () { return d.querySelector('[data-topic="' + k + '"]'); }); }
      else if (b.hasAttribute('data-by')) { d = sheet({ title: 'All topics by area', sub: 'Tap as many as you want.', html: byArea(), foot: '<button type="button" class="btn primary" data-close>Done</button>', inside: box }); d.picker = box; }
      else if (b.hasAttribute('data-none')) change([], function () { return hits.querySelector('button'); });
      else if (b.hasAttribute('data-all')) {
        d = inSheet(); k = b.getAttribute('data-all'); g = groups.filter(function (x) { return x.id === b.getAttribute('data-all'); })[0]; ids = areaIds(g);
        change(b.getAttribute('aria-pressed') === 'true' ? chosen.filter(function (x) { return ids.indexOf(x) < 0; }) : uniq(chosen.concat(ids)), function () { return d.querySelector('[data-all="' + k + '"]'); });
      } else if (b.hasAttribute('data-start')) opts.start(chosen.slice());
    });
    draw();
    m = window.SiteSearch ? window.SiteSearch.mount(box.querySelector('.find'), { kinds: ['topics'], inline: true, label: 'Add a topic', placeholder: 'Add a topic, such as DNS',
      pick: function (r) {
        var id = (A().topic(r.topic || r.id) || {}).id, field = box.querySelector('.ss-in');
        if (!ok(id)) { none.textContent = opts.none || 'This topic has none of these yet. Choose another one.'; return; }
        if (chosen.indexOf(id) < 0) toggle(id);
        if (field) { field.value = ''; field.dispatchEvent(new Event('input', { bubbles: true })); field.focus(); }
      } }) : null;
    return { focus: function () { if (m && m.focus) m.focus(); }, chosen: function () { return chosen.slice(); } };
  }
  function lastTopics() { return P.load().lastTopics || []; }

  // The styles of these parts, on every page that uses them. Colors and .pick, .rows2 and .fold are those of ui.css.
  var CSS = '.lab{display:block;margin:0 0 .45rem;font-weight:600}' +
    '.pick.hits{margin:0 0 .7rem}.pick.hits:empty,.none:empty{display:none}p.by{margin:0 0 .7rem}.sheet [data-area]+[data-area]{margin-top:1.1rem}.sheet [data-area] h3 small{font-weight:400;color:var(--muted)}.pick .linkish{border:0;background:none;color:var(--link,var(--accent));padding:.5rem .4rem}' +
    '.pick button:disabled{opacity:.5}.pick button[hidden]{display:none}.nextup h2+.btn{margin-top:.6rem}.rows2 .m.read{color:var(--link,var(--accent));font-weight:600}' +
    '.rows2.two{display:grid;grid-template-columns:1fr 1fr;margin-bottom:0}.rows2.two li{margin:0;max-width:none}.rows2.two li+li{border-top:0}.rows2.two li:nth-child(n+3){border-top:1px solid var(--hair)}.rows2.two li:nth-child(odd){border-right:1px solid var(--hair)}.rows2.two li>a{min-height:54px}' +
    '@media(max-width:40rem){.rows2.two{grid-template-columns:1fr}.rows2.two li+li{border-top:1px solid var(--hair)}.rows2.two li:nth-child(odd){border-right:0}}' +
    '.results{list-style:none;margin:0;padding:0}.results li{display:flex;align-items:center;gap:1rem;max-width:none;margin:0;padding:.55rem 0}.results li+li{border-top:1px solid var(--hair)}' +
    '.results .t{flex:1;min-width:0;line-height:1.35}.results b{display:block;font-weight:600}.results small{color:var(--muted);font-size:.88rem}.results .m{white-space:nowrap;font-weight:600}';
  if (!document.getElementById('practiceCss')) { var st = document.createElement('style'); st.id = 'practiceCss'; st.textContent = CSS; document.head.appendChild(st); }

  function inParts() { var x = flowNow(); return !!x && (x.f.steps.length > 1 || !!x.f.set); }
  window.Practice = {
    plan: plan, setOf: setOf, resetButton: resetButton, next: next, nights: nights, whenText: whenText, repeatAt: repeatAt, stepCard: stepCard, extras: extras, overLink: overLink, onOver: onOver, startFlow: startFlow, alone: alone, here: here, flowCard: flowCard, inSet: inSet, inParts: inParts, plans: plans, flowNow: flowNow, partDone: partDone, setHref: setHref, hold: hold, held: held, going: going, sheet: sheet, closeSheet: closeSheet, panel: panel, areas: areas, progress: progress, fresh: fresh, swap: swap, goingOnNow: goingOnNow, planName: planName, setWays: setWays, sheetHref: sheetHref, ahead: ahead, over: over, waysLeft: waysLeft, waysText: waysText, partOf: partOf, goingOn: goingOn, card: card, nextCard: nextCard, quizHref: quizHref, mockHref: mockHref, pick: pick, best: best, rest: rest, notYet: notYet,
    brief: brief, sentence: sentence, leftOut: leftOut, keep: keep, day: day, sessions: sessions, results: results, many: many, uniq: uniq, short: short, names: names,
    TYPES: TYPES, typeName: typeName, typeHref: typeHref, kinds: kinds, setKinds: setKinds, taskResults: taskResults, kindList: kindList, offers: offers, topicPicker: topicPicker, lastTopics: lastTopics, asked: asked
  };
})();
