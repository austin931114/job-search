// The history of all sessions: mock interviews, quick quizzes and tasks, also the ones that were not finished. review.html shows it.
// A session is one line of state.quizHistory. Its answers are in the answer log, where each one has the id of its session (run, since
// 2026-12-24). An older session has no id: its answers are found by the time and the number of them, and only when the result fits.
// An interview in Claude Code (.claude/skills/mock-interview, mode: 'voice') is only in the log, with a note for each answer.
// window.History2 is the name, because window.History belongs to the browser.
(function () {
  'use strict';
  var KIND = { quiz: 'quiz', say: 'mock', scen: 'tasks' }, NAMES = { mock: 'Mock interview', tasks: 'Tasks', listen: 'Listen and answer', quiz: 'Quick quiz' };
  function P() { return window.Prep; }
  function A() { return window.Ask; }
  function modeOf(x) { return x === 'mock' || x === 'tasks' || x === 'listen' ? x : 'quiz'; }
  function right(e) { return e.kind === 'quiz' ? !!e.ok : e.kind === 'say' ? e.rate === 'got' : e.got >= e.max; }
  function ms(t) { var x = new Date(String(t || '').replace(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d)$/, '$1T$2:00')).getTime(); return isNaN(x) ? 0 : x; }

  // sessions(log): the newest first. { id, mode, name, at, right, total, topics, done, items: the answers in their order }.
  function sessions(log) {
    var s = P().load(), runs = {}, order = [], free = { quiz: [], say: [], scen: [] }, since = s.historySince || '', out, had = {};
    (log || s.log || []).forEach(function (e) {
      if (!e || !KIND[e.kind] || e.repeat && !e.run) return;
      if (e.run) { if (!runs[e.run]) { runs[e.run] = []; order.push(e.run); } runs[e.run].push(e); } else free[e.kind].push(e);
    });
    out = (s.quizHistory || []).filter(function (x) { return x && x.total; }).map(function (x) {
      var m = modeOf(x.mode), items = x.id ? runs[x.id] || [] : older(x, m, free);
      if (x.id) had[x.id] = true;
      return { id: x.id || 'at-' + String(x.when).replace(/\D/g, '') + '-' + m, mode: m, name: NAMES[m] + (x.mode === 'retry' ? ', the missed ones again' : ''), at: (items.length && ms(items[0].at)) || ms(x.when), right: x.right, total: x.total, topics: x.topics || [], byTopic: x.byTopic, done: true, items: items };
    });
    // A session that was left before its end, or an interview in Claude Code.
    order.forEach(function (id) {
      var l = runs[id].filter(function (e) { return !e.repeat; }), m, voice;
      if (had[id] || !l.length || (since && l[0].at < since)) return;
      voice = l[0].mode === 'voice'; m = voice ? 'mock' : KIND[l[0].kind];
      out.push({ id: id, mode: m, name: voice ? 'Mock interview in Claude Code' : NAMES[m], at: ms(l[0].at), right: l.filter(right).length, total: l.length, topics: topicsOf(l), done: voice, items: runs[id] });
    });
    return out.sort(function (a, b) { return b.at - a.at; });
  }
  function older(x, m, free) {
    var end = ms(x.when) + 61000, l = free[m === 'quiz' ? 'quiz' : m === 'tasks' ? 'scen' : 'say'].filter(function (e) { var t = ms(e.at); return t <= end && t > end - 3 * 3600000; }).slice(-x.total);
    return l.length === x.total && l.filter(right).length === x.right ? l : [];
  }
  // Whether a session belongs to a plan: it was started from it, or most of its topics are in it. w: Ask.within(o).
  function inPlan(x, o, w) {
    var k = (P().load().runPlan || {})[x.id], t = x.topics || [];
    return k ? k === window.StudyPlan.key(o) : t.length > 0 && t.filter(w.topic).length * 2 >= t.length;
  }
  function refOf(e) { return e.kind === 'say' ? A().refOf(e.id) : e.id; }
  function topicsOf(l) {
    var out = [];
    l.forEach(function (e) { var t = A().topicOf(refOf(e)) || (e.topic && A().topic(e.topic) || {}).id; if (t && out.indexOf(t) < 0) out.push(t); });
    return out;
  }
  function when(at) {
    var d = new Date(at), day = window.Practice.day(new Date(at).toISOString());
    return at ? day + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '';
  }
  function topicText(x) {
    if (x.topics.length) return window.Practice.names(x.topics, 3);
    return Object.keys(x.byTopic || {}).slice(0, 3).map(function (t) { return P().topicInfo(t).name; }).join(', ');
  }
  function href(x) { return P().href('review.html', 'run=' + encodeURIComponent(x.id)); }
  function rows(l) {
    return '<ul class="rows2 long">' + l.map(function (x) {
      return '<li><a href="' + P().esc(href(x)) + '"><span class="t"><b>' + P().esc(x.name) + '</b><small>' + P().esc([when(x.at), topicText(x)].filter(Boolean).join(' · ') + (x.done ? '' : ' · Not finished')) + '</small></span><span class="m">' + x.right + ' of ' + x.total + '</span></a></li>';
    }).join('') + '</ul>';
  }

  // ------------------------------------------------------------ one session
  // What a question of the session says: { ask, yours, note, good, why, href }, note: what to change next time. The files of the questions
  // and the tasks have to be there.
  function read(e, x) {
    var ref = refOf(e), q, o = { ask: '', yours: '', note: P().esc(e.note || ''), good: '', why: '', href: '' }, F = P().fmt, text = (P().load().wrote || {})[x.id + ':' + e.id];
    if (e.kind === 'quiz') {
      q = (window.QUESTIONS || []).filter(function (y) { return y.id === e.id; })[0];
      if (!q) return null;
      o.ask = F(q.q); o.good = q.a.map(function (i) { return F(q.o[i]); }).join('<br>'); o.why = F(q.e || '');
      o.yours = [].concat(e.chosen == null ? [] : e.chosen).map(function (i) { return F(q.o[i] || ''); }).join('<br>') + (e.guess || e.conf === 'guess' ? ' (a guess)' : '');
      return o;
    }
    if (e.kind === 'say') { q = A().q(ref); if (!q) return null; o.ask = P().esc(q.ask); o.yours = [text && P().esc(text).replace(/\n/g, '<br>'), e.of && 'You said ' + (e.pts || []).length + ' of ' + e.of + ' key points.'].filter(Boolean).join('</p><p>'); o.href = A().href.topic(q.topic, q.ref); return o; }
    q = A()['case'] && A().cases({ id: ref }).length ? A()['case'](ref) : null;
    if (q) { o.ask = q.title; o.href = A().href['case']({ id: ref }); } else {
      q = (window.SCEN || []).filter(function (y) { return y.id === e.id; })[0];
      if (!q) return null;
      o.ask = P().esc(q.title); o.href = P().href('scenarios.html', 'ids=' + e.id + '&start=1');
    }
    o.yours = (text ? P().esc(text).replace(/\n/g, '<br>') : '') + (e.max > 1 ? (text ? '<br>' : '') + e.got + ' of ' + e.max + ' points' : '');
    return o;
  }
  // What "Again" can ask: a mock interview on the site has questions only, but one in Claude Code can hold a task too.
  function askable(x) { return firsts(x).filter(function (e) { return x.mode !== 'mock' || e.kind === 'say'; }); }
  // The address that asks these again.
  function again(x, l) {
    var key = P().putList(l.map(refOf)), live = x.mode === 'tasks' && l.every(function (e) { return A().cases({ id: refOf(e) }).length; });
    return x.mode === 'quiz' ? P().href('quiz.html', 'list=' + key + '&start=1') : x.mode !== 'tasks' ? P().href('mock.html', 'list=' + key) : P().href(live ? 'case.html' : 'scenarios.html', 'list=' + key + '&start=1');
  }
  function firsts(x) { var had = {}; return x.items.filter(function (e) { if (had[e.id] || (e.repeat && x.name.indexOf(',') < 0)) return false; had[e.id] = true; return true; }); }
  function page(x) {
    var esc = P().esc, l = askable(x), not = l.filter(function (e) { return !right(e) || e.guess; }), what = x.mode === 'tasks' ? 'task' : 'question', many = window.Practice.many;
    return '<div class="stepline"><a class="back" href="' + esc(P().href('review.html', 'tab=history')) + '">History</a></div><div class="result"><div><h1 tabindex="-1">' + x.right + ' of ' + x.total + '</h1><p class="lead">' + esc([x.name, when(x.at), topicText(x)].filter(Boolean).join(' · ') + (x.done ? '' : ' · Not finished')) + '</p></div>' +
      (!x.items.length ? '</div><p class="none">Only the result of this session was saved. Newer sessions keep every answer.</p>' :
        (!l.length ? '' : '<p class="tools">' + (not.length ? '<button type="button" class="btn primary" data-again="not">Again: the ' + (not.length === 1 ? 'one' : not.length) + ' I missed</button>' : '') + '<button type="button" class="btn' + (not.length ? '' : ' primary') + '" data-again="all">Again: ' + (l.length === 1 ? 'the same ' + what : 'all ' + many(l.length, what)) + '</button></p>') +
        '</div><div class="past"></div>');
  }
  // The questions of a session as one list. The answer of the chosen one stands beside it, or comes in a sheet on a phone.
  function list(box, x) {
    var esc = P().esc, l = firsts(x);
    if (!box || !l.length) return;
    var bad = l.map(function (e) { return !right(e) || !!e.guess; }).indexOf(true);
    P().areas(box, { one: true, first: String(Math.max(0, bad)), ready: function (el) { A().fix(el); }, list: l.map(function (e, i) {
      var o = read(e, x), ok = right(e), what = e.kind === 'scen' ? 'task' : 'question';
      return { id: String(i), label: o ? o.ask : 'This ' + what + ' is not on the site any more', name: o ? o.ask.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&') : 'Not on the site any more',
        side: !ok ? 'Missed' : e.guess ? 'A guess' : x.mode === 'quiz' ? 'Right' : 'Got it', cls: ok ? 'was-right' : 'was-missed', html: function () {
          return !o ? '' : (o.yours ? '<h3>Your answer</h3><p>' + o.yours + '</p>' : '') + (o.note ? '<h3>Next time</h3><p>' + o.note + '</p>' : '') + (o.good ? '<h3>Right answer</h3><p>' + o.good + '</p>' : '') + (o.why ? '<h3>Why</h3><p>' + o.why + '</p>' : '') +
            (o.href ? '<p><a class="quiet" href="' + esc(o.href) + '">' + (what === 'task' ? 'Open the task' : 'Read the answer') + '</a></p>' : '');
        } };
    }) });
  }
  function againHref(x, which) { var l = askable(x); return again(x, which === 'not' ? l.filter(function (e) { return !right(e) || e.guess; }) : l); }
  function refs(x) { return firsts(x).filter(function (e) { return e.kind !== 'quiz'; }).map(refOf); }

  window.History2 = { sessions: sessions, inPlan: inPlan, rows: rows, page: page, list: list, againHref: againHref, refs: refs, firsts: firsts, right: right };
})();
