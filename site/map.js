// The study map for the pages: subjects (data/subjects.js), study sheets (data/paths.js), and what belongs to each subject
// (data/picks.js). Used by index.html, prepare.html, subjects.html, subject.html, quiz.html and scenarios.html. check-data.js
// reads the study sheets through this file too, so it checks what the pages show.
//
// A tick on a subject is saved for the subject and not for one sheet (state.subjects[id] = { done: '2026-12-22' }).
// So what you learned for one interview is still ticked when the next one comes up.
(function () {
  'use strict';
  var BY = null, GROUP = {};
  function split(s) { return (s || '').split(/\s+/).filter(Boolean); }
  function index() {
    if (!BY) { BY = {}; (window.SUBJECTS || []).forEach(function (g) { g.list.forEach(function (s) { BY[s.id] = s; GROUP[s.id] = g; }); }); }
    return BY;
  }
  function subject(id) { return index()[id] || null; }
  function groupOf(id) { index(); return GROUP[id] || null; }
  function picks(id) { return (window.PICKS || {})[id] || { more: 0, less: 0, cases: 0, q: '', ex: '', term: '', files: '' }; }

  // ------------------------------------------------------------ jobs and study sheets
  function jobs() { return (window.PATHS || {}).jobs || []; }
  function job(id) { return jobs().filter(function (j) { return j.id === id; })[0] || null; }
  // One study sheet, ready to draw. A round of a shared kind (recruiter, manager, takehome, final) takes that kind's text and
  // subjects. Its own subjects come first, and its own lists win: a round can give a shared subject another tag.
  function sheet(jobId, roundId) {
    var j = job(jobId), r = j && j.rounds.filter(function (x) { return x.id === roundId; })[0];
    if (!r) return null;
    var k = (r.kind && window.PATHS.kinds[r.kind]) || {}, own = {}, seen = {};
    var out = { job: j, id: r.id, name: r.name || k.name, short: r.short || (r.name ? r.name : k.short || k.name), time: r.time || k.time || '', what: r.what || k.what || '',
      ask: r.ask || k.ask || [], links: r.links || k.links || [], review: r.review || [], also: r.also || [], items: [] };
    function idOf(x) { return Array.isArray(x) ? x[0] : x; }
    ['more', 'less', 'skip'].forEach(function (t) { (r[t] || []).forEach(function (x) { own[idOf(x)] = true; }); });
    ['more', 'less', 'skip'].forEach(function (t) {
      (r[t] || []).concat((k[t] || []).filter(function (x) { return !own[idOf(x)]; })).forEach(function (x) {
        var id = idOf(x);
        if (seen[id]) return;
        seen[id] = true;
        out.items.push({ id: id, tier: t, why: Array.isArray(x) ? x[1] : '' });
      });
    });
    return out;
  }
  // The sheet named in the address (&job=..&round=..), if there is one.
  function here() {
    var P = window.Prep, j = P.params.get('job'), r = P.params.get('round');
    return j && r && sheet(j, r) ? { job: j, round: r } : null;
  }

  // ------------------------------------------------------------ progress
  function done(id) { var s = window.Prep.load().subjects || {}; return (s[id] && s[id].done) || ''; }
  function tick(id, on) {
    window.Prep.update(function (s) {
      s.subjects = s.subjects || {};
      if (on) s.subjects[id] = { done: window.Prep.today().slice(0, 10) }; else delete s.subjects[id];
    });
  }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dayName(iso) {
    var d = iso.split('-'), now = window.Prep.today().slice(0, 10);
    return iso === now ? 'today' : 'on ' + MONTHS[d[1] - 1] + ' ' + Number(d[2]) + (d[0] === now.slice(0, 4) ? '' : ', ' + d[0]);
  }
  // The state of every question (learn/review.js): from the answer log that a page gives to useLog(), which holds every
  // device's answers when the site is served; until then, from this browser's own answers and its older counts.
  var ST = null;
  // interviewAt (ms, plan.js interviewAt): with it, each state also has the short schedule of the days before an interview.
  function useLog(log, interviewAt) { ST = window.Learn ? window.Learn.states(log, { qstats: window.Prep.load().qstats, interviewAt: interviewAt || 0 }) : null; return ST || {}; }
  function states() { return ST || useLog(window.Prep.load().log || []); }
  function answered(x) { return !!x && !!(x.n || x.old); }
  // The questions of a subject: how many, how many were answered, and how many of these were right the last time (a guess
  // counts as wrong).
  function stat(id) {
    var st = states(), ids = split(picks(id).q), o = { n: ids.length, seen: 0, right: 0 };
    ids.forEach(function (q) { if (answered(st[q])) { o.seen++; if (st[q].status !== 'missed') o.right++; } });
    return o;
  }
  function statText(id) {
    var o = stat(id), d = done(id);
    return [o.seen ? o.seen + ' of ' + o.n + ' questions answered, ' + o.right + ' right the last time' : '', d ? 'Done ' + dayName(d) : ''].filter(Boolean).join('. ');
  }
  // Minutes to read: the parts tagged More important, or all of it when no part has that tag. For a role that has required
  // follow-up chains on this subject (drill in picks.js), their More important chains count too, and the whole chains leave the rest.
  function minutes(id) {
    var p = picks(id), d = (p.drill || {})[window.Prep && window.Prep.role];
    return d ? (p.more || p.less - d[1]) + d[0] : p.more || p.less;
  }
  // The questions of some subjects for one quiz. The subjects take turns, one question each, so a subject with many questions
  // does not fill the quiz and neighbours come from different subjects (mixed practice, research/54). In each subject: new
  // ones first, then the ones missed last time, then the ones answered longest ago, and in each of the first two the ones
  // that the current role (or the subject's own role) tags Can skip last. st: the states to go by; without it, states().
  function quizIds(ids, count, st) {
    var P = window.Prep, seen = {}, by = {}, want = count === 'all' ? Infinity : Number(count) || 10, out = [];
    st = st || states();
    (window.QUESTIONS || []).forEach(function (q) { by[q.id] = q; });
    function tagRank(q) { var m = by[q].imp || {}, r = P.impOf(by[q]) || m[Object.keys(m)[0]] || ''; return ['more', '', 'less', 'skip'].indexOf(r); }
    function other(q) { return P.mine(by[q]) ? 0 : 1; }
    function rank(q) { return !answered(st[q]) ? 0 : st[q].status === 'missed' ? 1 : 2; }
    function when(q) { return (st[q] && st[q].lastAt) || 0; }
    var lists = ids.map(function (id) {
      var mine = split(picks(id).q).filter(function (q) { if (seen[q] || !by[q]) return false; seen[q] = true; return true; });
      return P.shuffle(mine).sort(function (a, b) { return rank(a) - rank(b) || (rank(a) === 2 ? when(a) - when(b) : other(a) - other(b) || tagRank(a) - tagRank(b)); });
    });
    function left() { return lists.filter(function (l) { return l.length; }); }
    while (out.length < want && left().length) P.shuffle(left()).forEach(function (l) { if (out.length < want) out.push(l.shift()); });
    return out;
  }

  // ------------------------------------------------------------ addresses
  function q(at) { return at && at.job ? '&job=' + at.job + (at.round ? '&round=' + at.round : '') : ''; }
  function subjectHref(id, at, hash) { return window.Prep.href('subject.html' + (hash || ''), 'id=' + id + q(at)); }
  function quizHref(ids, count, at) { return window.Prep.href('quiz.html', 'subjects=' + [].concat(ids).join(',') + '&count=' + (count || window.Prep.many('quiz', 10)) + '&start=1' + q(at)); }
  function exHref(ids, at) { return window.Prep.href('scenarios.html', 'subjects=' + [].concat(ids).join(',') + '&start=1' + q(at)); }
  function sheetHref(jobId, roundId, hash) {
    var j = job(jobId);
    return window.Prep.href('prepare.html' + (hash || ''), 'job=' + jobId + (roundId ? '&round=' + roundId : ''), j ? j.role : undefined);
  }
  // Where a part of a guide is: on its subject page, or in its own guide when no subject page shows it.
  // key: "network#t-dns", "network#p-partial", "network#nsc-17" or the id of a study guide section.
  function placeHref(key, at) {
    var p = (window.PLACES || {})[key], i = key.indexOf('#');
    if (p && p[1]) return subjectHref(p[1], at, '#' + key.replace('#', '-'));
    return i < 0 ? window.Prep.href('guide.html#' + key) : window.Prep.href('interview.html#' + key.slice(i + 1), 'guide=' + key.slice(0, i));
  }

  // ------------------------------------------------------------ from a question back to the text that explains it
  // A question does not name the part of a guide that explains it. "Read again" finds it by words: the quiz puts the words of
  // the question into the link (findWords), and the subject page goes to the part that fits them best (fit). On the 724
  // questions whose own source is cited in exactly one part of their subject, this picks that part for 84 of 100; the first
  // part of the subject would be right for 30 of 100 (measured 2026-12-23).
  var COMMON = {};
  ('a an the and or but if then than that this these those there here is are was were be been being to of in on at by for from with without into onto ' +
    'over under up down out off as it its their his her your you they them we our not no nor so such can could should would may might must will do does did done ' +
    'has have had having which who whom whose what when where why how all any each every both few more most other some only own same too very just also about ' +
    'after again before between during through while because until against once one two three first last next new use used uses using user get gets got make makes ' +
    'made need needs run runs work works does right wrong answer option correct best team company customer data still whether nothing anything something yet now ' +
    'show shows mean means instead never always many much another within says said say ask asks asked tell tells give gives come comes back go goes take takes').split(' ').forEach(function (w) { COMMON[w] = true; });
  // The words of a text that say what it is about, as word stems, repeats included.
  function stems(text) {
    return String(text || '').replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[`*"'\u2019()]/g, ' ').split(/[^a-z0-9.+#\/_-]+/).map(function (w) { return w.replace(/^[.\/_-]+|[.\/_-]+$/g, ''); })
      .filter(function (w) { return w && (w.length > 2 || /\d/.test(w) || /^(ip|os|vm|ai|db)$/.test(w)) && !COMMON[w]; })
      .map(function (w) { return w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^s])s$/, '$1').replace(/(ing|ed)$/, ''); }).filter(function (w) { return w.length > 1; });
  }
  // The words of a question for the link: its right options first, then the question, then the explanation.
  function findWords(x, max) {
    var out = [], seen = {};
    x.a.map(function (i) { return x.o[i]; }).concat(x.q, x.e).forEach(function (t) { stems(t).forEach(function (w) { if (!seen[w]) { seen[w] = true; out.push(w); } }); });
    return out.slice(0, max || 24);
  }
  // fit(words, texts): how well each text fits the words, a number for each (the usual search formula, BM25). A word counts
  // more when few of the texts have it, and a long text needs more hits. texts: arrays of stems().
  function fit(ws, texts) {
    var n = texts.length, mean = texts.reduce(function (a, t) { return a + t.length; }, 0) / (n || 1) || 1;
    var has = texts.map(function (t) { var m = {}; t.forEach(function (w) { m[w] = (m[w] || 0) + 1; }); return m; });
    return texts.map(function (t, i) {
      return ws.reduce(function (a, w) {
        var f = has[i][w] || 0, d = f ? has.filter(function (m) { return m[w]; }).length : 0;
        return f ? a + Math.log(1 + (n - d + 0.5) / (d + 0.5)) * f * 2.4 / (f + 1.4 * (0.4 + 0.6 * t.length / mean)) : a;
      }, 0);
    });
  }
  function bestOf(scores) { var at = -1; scores.forEach(function (x, i) { if (x > 0 && (at < 0 || x > scores[at])) at = i; }); return at; }
  // Of several subjects that hold a question: one that names it by hand (q in subjects.js), then the one whose name and titles
  // fit it best. This picks the subject that cites the question's source for 77 of 100 of them; the first one would for 21.
  function teacherOf(x, ids) {
    if (ids.length < 2) return ids[0] || '';
    var titles = {}, PL = window.PLACES || {};
    Object.keys(PL).forEach(function (k) { (titles[PL[k][1]] = titles[PL[k][1]] || []).push(PL[k][0]); });
    var at = bestOf(fit(findWords(x, 30), ids.map(function (id) { var s = subject(id); return stems([s.name, s.name, s.can].concat(titles[id] || []).join(' ')); })).map(function (n, i) {
      return n + (split(subject(ids[i]).q).indexOf(x.id) >= 0 ? 8 : 0);
    }));
    return ids[at < 0 ? 0 : at];
  }
  // The address that opens the text about a question. x: the question; ids: the subjects that may explain it. &t= is its quiz
  // topic, for when no part fits the words, and &src= its source page, because a part that cites it is the likeliest one.
  function readHref(x, ids) {
    var id = teacherOf(x, ids);
    return id ? window.Prep.href('subject.html', 'id=' + id + '&t=' + encodeURIComponent(x.t) + '&find=' + encodeURIComponent(findWords(x).join(' ')) + (x.s ? '&src=' + encodeURIComponent(x.s.replace(/#.*$/, '')) : '')) : '';
  }

  // ------------------------------------------------------------ search
  function words(text) { return text.toLowerCase().split(/[^a-z0-9.+#]+/).filter(Boolean); }
  function hasAll(hay, ws) { hay = hay.toLowerCase(); return ws.every(function (w) { return hay.indexOf(w) >= 0; }); }
  // The job families for a typed title, such as "Sales Engineer II": first by the pattern in data/paths.js, then by the words.
  function findJobs(text) {
    var ws = words(text);
    if (text.trim().length < 2 || !ws.length) return [];
    var a = jobs().filter(function (j) { return new RegExp(j.match, 'i').test(text); });
    return a.concat(jobs().filter(function (j) { return a.indexOf(j) < 0 && hasAll([j.name, j.short, j.also.join(' ')].join(' '), ws); }));
  }
  // Subjects by their name and by the titles of what they hold: [{ s: subject, at: the title that matched, key: its place }].
  function findSubjects(text) {
    var ws = words(text), out = [], got = {};
    if (text.trim().length < 2 || !ws.length) return [];
    function add(id, at, key) { if (!got[id]) { got[id] = true; out.push({ s: subject(id), at: at || '', key: key || '' }); } }
    index();
    Object.keys(BY).forEach(function (id) { if (hasAll(BY[id].name, ws)) add(id); });
    var PL = window.PLACES || {};
    Object.keys(PL).forEach(function (k) { if (PL[k][1] && hasAll(PL[k][0], ws)) add(PL[k][1], PL[k][0], k); });
    Object.keys(BY).forEach(function (id) { if (hasAll(BY[id].can + ' ' + GROUP[id].name, ws)) add(id); });
    return out;
  }

  // ------------------------------------------------------------ pieces of a page
  function box(id, cls) {
    var s = subject(id);
    return '<input type="checkbox"' + (cls ? ' class="' + cls + '"' : '') + ' data-done="' + id + '"' + (done(id) ? ' checked' : '') + ' aria-label="I can do this: ' + window.Prep.esc(s.name) + '">';
  }
  // The same box in a list, inside a label as big as a finger.
  function tickbox(id) { return '<label class="tickbox">' + box(id) + '</label>'; }
  // Every box with data-done saves its tick. Boxes of the same subject follow, and then after(id, on) runs.
  function wire(root, after) {
    root.addEventListener('change', function (e) {
      var id = e.target.getAttribute && e.target.getAttribute('data-done');
      if (!id) return;
      tick(id, e.target.checked);
      Array.prototype.forEach.call(root.querySelectorAll('[data-done="' + id + '"]'), function (b) { b.checked = e.target.checked; });
      if (after) after(id, e.target.checked);
    });
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many || one + 's'); }

  window.StudyMap = {
    split: split, subject: subject, groupOf: groupOf, picks: picks, jobs: jobs, job: job, sheet: sheet, here: here,
    done: done, tick: tick, dayName: dayName, useLog: useLog, states: states, stat: stat, statText: statText, minutes: minutes, quizIds: quizIds,
    subjectHref: subjectHref, quizHref: quizHref, exHref: exHref, sheetHref: sheetHref, placeHref: placeHref,
    stems: stems, findWords: findWords, fit: fit, bestOf: bestOf, teacherOf: teacherOf, readHref: readHref,
    words: words, hasAll: hasAll, findJobs: findJobs, findSubjects: findSubjects, box: box, tickbox: tickbox, wire: wire, plural: plural
  };
})();
