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
  // The addresses that ask.js does not make. x: { set, plan }, { topics: [ids] }, { mode: 'missed' }.
  function quizHref(x) {
    var q = [x.set ? 'set=' + x.set : '', x.topics ? 'subjects=' + x.topics.join(',') : '', x.mode ? 'mode=' + x.mode : '', 'count=' + (x.n || 10), 'start=1'].filter(Boolean).join('&') + (x.plan ? SP.ctx(x.plan) : '');
    return P.href('quiz.html', q, roleOf(x.plan));
  }
  function causeHref(x) {
    return P.href('case.html', x.set ? 'set=' + x.set + SP.ctx(x.plan) : x.topics ? 'topic=' + x.topics.join(',') : 'kind=' + x.kind + '&n=' + (x.n || 5), roleOf(x.plan));
  }
  // The next step of a plan: { set, what, title, line, href, label }. null: there is no plan. A plan that is done offers its
  // questions once more, mixed.
  function next(o) {
    var p = o && A().plan(o), s, n;
    if (!p || !p.sets.length) return null;
    if (!p.next) return { set: 0, what: 'again', title: 'You finished your plan', line: 'Say 5 of its questions once more, mixed.', href: A().href.mock({ plan: o, n: 5 }) + (/[?&]time=/.test(A().href.mock({ plan: o, n: 5 })) ? '' : SP.ctx(o)), label: 'Mock interview' };
    s = p.sets[p.next.set - 1]; n = s.refs.length;
    if (p.next.what === 'learn') return { set: s.num, what: 'learn', title: 'Set ' + s.num + ': ' + s.title, line: 'Learn ' + many(n, 'question') + ', about ' + many(Math.max(1, s.minutes - n), 'minute') + '.', href: A().href.learn({ set: s.num, plan: o }), label: 'Start' };
    if (p.test) return { set: s.num, what: 'quiz', title: 'Set ' + s.num + ': ' + s.title, line: 'Quick quiz, 10 questions.', href: quizHref({ set: s.num, plan: o }), label: 'Start the quick quiz' };
    return { set: s.num, what: 'mock', title: 'Set ' + s.num + ': ' + s.title, line: 'Mock interview, ' + many(n, 'question') + '.', href: A().href.mock({ set: s.num, plan: o }), label: 'Start the mock interview' };
  }
  function card(eyebrow, title, line, href, label) {
    return '<section class="nextup"><p class="eyebrow">' + P.esc(eyebrow) + '</p><h2>' + P.esc(title) + '</h2>' + (line ? '<p>' + P.esc(line) + '</p>' : '') +
      '<a class="btn primary big" href="' + P.esc(href) + '">' + P.esc(label) + '</a></section>';
  }
  function nextCard(o) { var n = next(o); return n ? card('Next in my plan', n.title, n.line, n.href, n.label) : ''; }

  // ------------------------------------------------------------ what a mock interview asks
  var MINUTE = 60000, OLDER = 3;
  // All questions rated Not yet, also those of the last 10 minutes: Ask.due leaves these out.
  function notYet(now) { return A().due((now || Date.now()) + 11 * MINUTE); }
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
  // pick(x, o, now) -> { refs, set, older } or null. x: { set, topics, refs, again, n } from the address, o: the plan.
  //   a set    its questions, and up to 3 older ones of the same plan that are rated Not yet and due
  //   a plan   the set that waits for its mock interview, else the best of the sets learned so far, then of the ones after them
  function pick(x, o, now) {
    var n = x.n || 5, p, s, older, all, known;
    if (x.refs) return { refs: uniq(x.refs.map(A().moved)).filter(A().topicOf) };
    if (x.again) return { refs: uniq(A().due(now).concat(notYet(now))).slice(0, n) };
    if (x.topics) return { refs: best(SP.turns(x.topics.map(A().topic).filter(Boolean).map(function (t) { return t.core.concat(t.extra); })), n, now) };
    p = o && A().plan(o);
    if (!p) return null;
    if (x.set) s = A().plan(copy(o, { time: 'all' })).sets[x.set - 1];
    else if (n === 5 && p.next && p.next.what === 'mock') s = p.sets[p.next.set - 1];
    if (s) {
      all = {}; A().list(o).forEach(function (y) { all[y.ref] = true; });
      older = A().due(now).filter(function (r) { return all[r] && s.refs.indexOf(r) < 0; }).slice(0, OLDER);
      return { refs: s.refs.concat(older), set: s.num, older: older.length };
    }
    if (x.set) return null;
    all = flat(p.sets.map(function (y) { return y.refs; }));
    known = flat(p.sets.filter(function (y) { return y.learned; }).map(function (y) { return y.refs; })).concat(all.filter(function (r) { return A().state(r) !== 'new'; }));
    return { refs: best(known, n, now).concat(all.filter(function (r) { return known.indexOf(r) < 0; })).slice(0, n) };
  }
  function copy(o, more) { var x = {}, k; for (k in o) x[k] = o[k]; for (k in more) x[k] = more[k]; return x; }
  // How many questions the same choice still has that were not in this session.
  function rest(x, o, used) {
    var all = x.topics ? flat(x.topics.map(A().topic).filter(Boolean).map(function (t) { return t.core.concat(t.extra); })) : x.again ? notYet() : o ? flat(A().plan(o).sets.map(function (s) { return s.refs; })) : [];
    return uniq(all).filter(function (r) { return used.indexOf(r) < 0; }).length;
  }

  // ------------------------------------------------------------ feedback in a few words
  function bare(html) { return String(html || '').replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim(); }
  // A key point (HTML) as a reminder: its bold start, else its first sentence, at most 14 words. The result is safe HTML.
  function brief(html) {
    var b = /^\s*<(b|strong)>([\s\S]*?)<\/\1>/.exec(html || ''), t = bare(b ? b[2] : html).split(/[.;:?!](?=\s|$)/)[0].replace(/[\s,.:;]+$/, ''), w = t.split(' ');
    return w.length > 14 ? w.slice(0, 12).join(' ').replace(/[,;:]$/, '') + ' ...' : t;
  }
  // The first sentence of an explanation (text with the marks of Prep.fmt), at most about 30 words.
  function sentence(text) {
    var t = String(text || '').replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/\s+/g, ' ').trim(), m = /^.*?[.!?]["')\]]*(?=\s+["'(`*]*[A-Z0-9]|$)/.exec(t), s = m ? m[0] : t, w = s.split(' ');
    if (w.length <= 32) return s;
    s = w.slice(0, 28).join(' ').replace(/[,;:]$/, '');
    // A cut inside code or bold text would leave its mark open.
    ['`', '**'].forEach(function (k) { if ((s.split(k).length - 1) % 2) s += k; });
    return s + ' ...';
  }
  // The points that were left out most often, of answers given before (lists of Learn.said) and now: [{ ref, i, n }].
  function leftOut(refs, now) {
    var by = window.Learn.said(P.load().log || [], P.load().said), n = {}, out = [];
    function add(ref, x) { if (x && x.pts && x.of) for (var i = 0; i < x.of; i++) if (x.pts.indexOf(i) < 0) n[ref + ' ' + i] = (n[ref + ' ' + i] || 0) + 1; }
    refs.forEach(function (r) { (by[A().keyOf(r)] || []).forEach(function (x) { add(r, x); }); });
    (now || []).forEach(function (x) { add(x.ref, x); });
    Object.keys(n).forEach(function (k) { if (n[k] > 1) out.push({ ref: k.split(' ')[0], i: Number(k.split(' ')[1]), n: n[k] }); });
    return out.sort(function (a, b) { return b.n - a.n; });
  }

  // ------------------------------------------------------------ my results
  // One line for each session, in the history that quiz.html keeps (state.quizHistory). topics: ids of data/subjects.js.
  function keep(x) {
    P.update(function (s) { (s.quizHistory = s.quizHistory || []).push({ when: P.today(), mode: x.mode, right: x.right, total: x.total, topics: x.topics, role: P.role }); });
  }
  var MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  function day(when) { var d = String(when || '').split('-'); return when === P.today() ? 'Today' : d.length === 3 ? MONTHS[Number(d[1]) - 1] + ' ' + Number(d[2]) : String(when || ''); }
  function sessionName(x) { return x.mode === 'mock' ? 'Mock interview' : x.mode === 'tasks' ? 'Tasks' : 'Quick quiz'; }
  function sessionTopics(x) {
    var names = x.topics ? x.topics.map(function (id) { return (M.subject(id) || {}).name; }) : Object.keys(x.byTopic || {}).map(function (t) { return P.topicInfo(t).name; });
    names = uniq(names.filter(Boolean));
    return names.slice(0, 3).join(', ') + (names.length > 3 ? ' and ' + (names.length - 3) + ' more' : '');
  }
  function sessions() { return (P.load().quizHistory || []).filter(function (x) { return x && x.total; }).slice().reverse(); }
  function results(max) {
    var all = sessions();
    if (!all.length) return '<p class="muted">No results yet.</p>';
    return '<ul class="results">' + all.slice(0, max || 10).map(function (x) {
      return '<li><span class="t"><b>' + P.esc(sessionName(x)) + '</b><small>' + P.esc([day(x.when), sessionTopics(x)].filter(Boolean).join(': ')) + '</small></span><span class="m">' + x.right + ' of ' + x.total + '</span></li>';
    }).join('') + '</ul>';
  }

  // ------------------------------------------------------------ the kinds of tasks
  // id: the types of data/scen/ that it holds, or a kind of case.html. The ones of a live round come first.
  var KINDS = [
    { id: 'fault', name: 'Find the cause', line: 'Something is broken. What do you check first?', cause: 5 },
    { id: 'role', name: 'Answer the customer', line: 'Say it out loud', cause: 3 },
    { id: 'script', name: 'Write a script or a command', line: 'You see a tested answer after yours' },
    { id: 'sql', name: 'Write SQL', line: 'Small tables and one question' },
    { id: 'design', name: 'Design a solution', line: 'Talk or write, then compare' },
    { id: 'mc,debug', name: 'Read and decide', line: 'A log, a table or a chart, and one best answer' },
    { id: 'write', name: 'Write a reply', line: 'An e-mail or a status report' },
    { id: 'judge', name: 'Pick the best answer', line: 'And the worst one, for a situation at work' },
    { id: 'case', name: 'Business case', line: 'Step by step to a number' },
    { id: 'calc', name: 'Work out the numbers', line: 'Capacity, cost and time' },
    { id: 'rank', name: 'Put the steps in order', line: 'What comes first, and what can wait' }
  ];
  function kindOf(type) { return KINDS.filter(function (k) { return k.id.split(',').indexOf(type) >= 0; })[0] || null; }
  function kindName(type) { return (kindOf(type) || {}).name || type; }
  // The tasks of case.html, by kind. The refs are in cases of data/subjects.js; ask.js knows which of them are role plays.
  function causes(kind) {
    var all = uniq(flat(flat((window.SUBJECTS || []).map(function (g) { return g.list; })).map(function (s) { return M.split(s.cases); }))), f = A().cases;
    if (f) return (f(kind) || []).length;
    return kind === 'fault' ? all.length : 0;
  }
  function kindHref(k, n) { return k.cause ? causeHref({ kind: k.id, n: k.cause }) : P.href('scenarios.html', 'types=' + k.id + '&count=' + (n || 5) + '&start=1'); }

  // ------------------------------------------------------------ the search for a topic
  // The topics to offer before anything is typed: those of the plan from its next set on, else the most asked ones of the job.
  function offers(o, n) {
    var p = o && A().plan(o), refs, job;
    if (p) refs = flat(p.sets.slice(p.next ? p.next.set - 1 : 0).map(function (s) { return s.refs; }));
    else { job = M.jobs().filter(function (j) { return j.role === P.role; })[0]; refs = job ? A().list({ job: job.id, kind: 'tech' }).map(function (x) { return x.ref; }) : []; }
    return uniq(refs.map(A().topicOf)).filter(Boolean).slice(0, n || 4);
  }
  // topicField(box, { offer: [ids], on: function (id), id: 'the id of the field', label }): a field, and up to 6 topics as buttons.
  function topicField(box, opts) {
    box.innerHTML = '<label class="lab" for="' + opts.id + '">' + P.esc(opts.label || 'Which topic?') + '</label><input class="find" type="search" id="' + opts.id + '" placeholder="DNS, SQL, Docker ..." autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
      '<div class="pick hits" role="group" aria-label="Topics"></div><p class="hint none" role="status"></p>';
    var input = box.querySelector('input'), hits = box.querySelector('.hits'), none = box.querySelector('.none');
    function draw() {
      var t = input.value.trim(), ids = t ? uniq(M.findSubjects(t).map(function (x) { return x.s.id; })).slice(0, 6) : opts.offer || [];
      hits.innerHTML = ids.map(function (id) { return '<button type="button" data-topic="' + P.esc(id) + '">' + P.esc(M.subject(id).name) + '</button>'; }).join('');
      none.textContent = t.length > 1 && !ids.length ? 'No topic has this name. Try a shorter word.' : '';
    }
    input.addEventListener('input', draw);
    input.addEventListener('keydown', function (e) { var b = e.key === 'Enter' && hits.querySelector('button'); if (b) { e.preventDefault(); b.click(); } });
    hits.addEventListener('click', function (e) { var b = e.target.closest('[data-topic]'); if (b) opts.on(b.getAttribute('data-topic')); });
    draw();
    return input;
  }

  window.Practice = {
    plan: plan, next: next, card: card, nextCard: nextCard, quizHref: quizHref, causeHref: causeHref, pick: pick, best: best, rest: rest, notYet: notYet,
    brief: brief, sentence: sentence, leftOut: leftOut, keep: keep, sessions: sessions, results: results, many: many, uniq: uniq,
    KINDS: KINDS, kindOf: kindOf, kindName: kindName, kindHref: kindHref, causes: causes, offers: offers, topicField: topicField
  };
})();
