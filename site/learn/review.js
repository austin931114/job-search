// Review rules for the answer log, shared by the pages and by the voice quiz (.claude/skills/voice-quiz/quiz.mjs).
// A question's state comes from its recorded answers alone. Prep.answers() gives the server log of every device plus
// this browser's unsent answers, so the laptop, the iPad and the voice quiz can agree on what is missed, due or
// mastered. Nothing here touches the page, the storage or the network.
//
// Two schedules.
//   days   The rules of what comes back (README, "What comes back"): the last answer wrong, or right by a guess, is a miss;
//          mastered after right answers on 2 different days; due again 1, 3 and 7 days after the 1st, 2nd and 3rd day
//          with a right answer.
//   short  For an interview less than 48 hours away, when those waits never come due before it. A missed question
//          comes back 10 minutes after the miss, then 1 hour and 4 hours after each right answer, until it has been
//          answered right 3 times in a row. A question right the first time comes back once, 4 hours later. In the
//          last 3 hours before the interview, every question missed in those 48 hours comes back once more.
//          The end-of-session repeat of a miss counts here, because it comes some minutes later and is real recall. Got it on
//          the first reading of an answer (read: true) doesn't: nothing was said from memory yet.
// The numbers are design choices, not fitted to this learner; research/54-learning-skills-2026-12-23.md gives the
// sources. Tests with feedback beat rereading. Practise to 3 right recalls (Rawson and Dunlosky 2011). Spaced beats
// massed at every delay studied, and the best gap grows with the delay: about 20 to 40 percent of a 1-week delay
// (Cepeda and others 2008), which would be 5 to 10 hours for a test tomorrow, an extrapolation. So the steps inside a
// day are learning steps, and a review at the end of the day and on the morning of the interview is the spaced one.
//
// In a page: <script src="learn/review.js"></script>, then
//   Prep.answers(function (log) {
//     var st = Learn.states(log, { ids: byId, qstats: Prep.load().qstats, interviewAt: when });
//     var L = Learn.lists(st, ids);  // L.missed, L.due, L.unseen ...; Learn.redo(st, ids, { interviewAt: when, max: 10 })
//   });
// In Node: const Learn = require('<repo>/site/learn/review.js').
(function (root, make) {
  var api = make();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Learn = api;
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  var MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;

  var SETTINGS = {
    days: { masteryDays: 2, schedule: [1, 3, 7] },
    short: { windowHours: 48, missSteps: [10, 60, 240], target: 3, recheck: 240, finalHours: 3, lastRoundHours: 36, nightHours: 8, taskAgain: 60, stuck: 3 }
  };
  var LABELS = {
    'days.masteryDays': 'Mastered means right, and not by a guess, on this many different days',
    'days.schedule': 'Days until a question is due again, after the 1st, 2nd and 3rd day it was answered right',
    'short.windowHours': 'Hours before the interview when the short schedule takes over',
    'short.missSteps': 'Minutes until a missed question comes back, after 0, 1 and 2 right answers since the miss',
    'short.target': 'Right answers in a row that end the short schedule for a missed question',
    'short.recheck': 'Minutes until a question answered right the first time comes back once',
    'short.finalHours': 'Hours before the interview when everything missed in the window comes back once more',
    'short.lastRoundHours': 'Hours before the interview in which each question of its plan is said once more',
    'short.nightHours': 'Hours that lie at least between the last answer and this last round',
    'short.taskAgain': 'Minutes until a missed task comes back',
    'short.stuck': 'Misses in a row after which a question comes last in a repeat, so that the others get their turn'
  };

  function time(v) { return typeof v === 'number' ? v : new Date(v).getTime(); }
  function dayKey(ms) {
    var d = new Date(dayStart(ms));
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  // A study day starts at 4 in the morning, so an evening that goes past midnight is one day.
  var DAY_STARTS = 4;
  function dayStart(ms) { var d = new Date(ms); if (d.getHours() < DAY_STARTS) d.setDate(d.getDate() - 1); d.setHours(0, 0, 0, 0); return d.getTime(); }
  // A right answer marked as a guess counts as a miss.
  function isMiss(e) { return !e.ok || !!e.guess || e.conf === 'guess'; }
  // ids may be an array of ids, an object keyed by id (such as a page's byId), or left out for every id in the log.
  function toSet(ids) {
    if (!ids) return null;
    if (!Array.isArray(ids)) return ids;
    var o = {}; ids.forEach(function (id) { o[id] = true; }); return o;
  }

  // group(log, ids): quiz answers by question id, oldest first. Answers of other kinds are left out.
  function group(log, ids) {
    var known = toSet(ids), by = {};
    (log || []).forEach(function (e) {
      if (!e || e.kind !== 'quiz' || !e.id || !e.at) return;
      if (known && !known[e.id]) return;
      (by[e.id] = by[e.id] || []).push(e);
    });
    Object.keys(by).forEach(function (id) { by[id].sort(function (a, b) { return time(a.at) - time(b.at); }); });
    return by;
  }

  // shortState(es, now, interviewAt): the short schedule of one question, from all its answers (repeats included).
  function shortState(es, now, at) {
    var C = SETTINGS.short, from = at - C.windowHours * HOUR, finalFrom = at - C.finalHours * HOUR;
    var o = { active: now < at && at - now <= C.windowHours * HOUR, streak: 0, lastAt: 0, lastMissAt: 0,
      missedInWindow: false, done: false, due: false, nextDue: 0, final: false };
    es.forEach(function (e) {
      var t = time(e.at);
      o.lastAt = Math.max(o.lastAt, t);
      if (isMiss(e)) { o.streak = 0; o.lastMissAt = t; if (t >= from && t < at) o.missedInWindow = true; }
      else if (!e.read) o.streak++;
    });
    if (!es.length) return o; // unseen: new questions are a choice of their own, not a review
    var wait = 0;
    if (o.lastMissAt) {
      if (o.streak >= C.target) o.done = true;
      else wait = C.missSteps[Math.min(o.streak, C.missSteps.length - 1)] * MIN;
    } else if (o.streak >= 2) o.done = true;
    else wait = C.recheck * MIN;
    if (!o.done) { o.nextDue = o.lastAt + wait; o.due = now >= o.nextDue; }
    if (o.nextDue >= at) { o.nextDue = 0; o.due = false; } // a review after the interview helps nobody
    if (now >= finalFrom && now < at && o.missedInWindow && o.lastAt < finalFrom) { o.due = true; o.final = true; }
    if (!o.active) { o.due = false; o.final = false; }
    return o;
  }

  // state(es, opt): one question's state from its answers, oldest first. opt.now (ms), opt.interviewAt (ms or ISO).
  //   status   unseen, missed, learning or mastered (repeats inside a session do not count)
  //   due      true when the days schedule says it is time to answer it again; nextDue when it will be
  //   sureWrong  the last answer was wrong although it was marked as sure
  //   short    the short schedule, when opt.interviewAt is given
  function state(es, opt) {
    opt = opt || {};
    var now = opt.now || Date.now(), D = SETTINGS.days, days = {};
    var counted = es.filter(function (e) { return !e.repeat; });
    var st = { n: counted.length, right: 0, rightDays: 0, last: null, lastAt: 0, lastRightDay: 0,
      status: 'unseen', due: false, nextDue: 0, sureWrong: false };
    counted.forEach(function (e) {
      st.last = e; st.lastAt = time(e.at);
      if (!isMiss(e)) { st.right++; days[dayKey(time(e.at))] = true; st.lastRightDay = Math.max(st.lastRightDay, dayStart(time(e.at))); }
    });
    st.rightDays = Object.keys(days).length;
    if (counted.length) {
      var k = st.rightDays, S = D.schedule, today = dayStart(now);
      st.status = isMiss(st.last) ? 'missed' : k >= D.masteryDays ? 'mastered' : 'learning';
      if (st.status !== 'missed' && k >= 1 && k <= S.length) {
        if (today - st.lastRightDay >= S[k - 1] * DAY) st.due = true;
        else st.nextDue = st.lastRightDay + S[k - 1] * DAY + DAY_STARTS * HOUR;
      }
      st.sureWrong = !st.last.ok && st.last.conf === 'sure';
    }
    if (opt.interviewAt) {
      st.short = shortState(es, now, time(opt.interviewAt));
      if (opt.lastRound && counted.length) lastRound(st, time(opt.interviewAt), now, function () { return opt.lastRound(es[0].id); });
    }
    return st;
  }
  // The last round before an interview. The schedule of 1, 3 and 7 days doesn't know the date, so a question that was right every time
  // could have its last turn 10 days before the interview. Each question of that plan comes back once more in the last lastRoundHours,
  // and none of them gets a turn after the interview. mine(): does the question belong to that plan? It is asked last, because the
  // answer takes a plan. Only site/ask.js wants this round, for the questions to say out loud: a quiz would be full of old questions.
  function lastRound(st, at, now, mine) {
    var C = SETTINGS.short, start = at - C.lastRoundHours * HOUR, open = Math.max(start, st.lastAt + C.nightHours * HOUR), said = st.lastAt >= start;
    if (now >= at || st.due || st.status === 'missed') return; // over, or it comes back anyway
    if (said ? st.nextDue < at : open >= at || (st.nextDue && st.nextDue <= open)) return; // the schedule does that already
    if (!mine()) return;
    if (said) st.nextDue = 0;
    else if (now < open) st.nextDue = open;
    else { st.due = true; st.nextDue = 0; st.lastRound = true; }
  }

  // states(log, opt): { id: state } for every question with an answer. opt.ids limits it to known questions.
  // opt.qstats: the quiz page's older counts in this browser's storage ({ id: { n, r, last, t } }). A question with no
  // answer in the log, repeats aside, but a count there is missed or learning by its last result, never due and never
  // mastered (old: true).
  function states(log, opt) {
    opt = opt || {};
    var by = group(log, opt.ids), out = {}, known = toSet(opt.ids), qs = opt.qstats || {};
    Object.keys(by).forEach(function (id) { out[id] = state(by[id], opt); });
    Object.keys(qs).forEach(function (id) {
      var o = qs[id], had = out[id];
      if (!o || (had && had.n) || (known && !known[id])) return;
      out[id] = { n: 0, old: true, right: 0, rightDays: 0, last: null, lastAt: o.t || 0, lastRightDay: 0,
        status: o.last === 0 ? 'missed' : 'learning', due: false, nextDue: 0, sureWrong: false };
      if (had && had.short) out[id].short = had.short;
    });
    return out;
  }

  // lists(st, ids): the ids sorted into missed, learning, mastered and unseen, plus due (days schedule) and short (due in
  // the short schedule). Wrong answers given as sure come first in missed: they are the ones to read twice.
  function lists(st, ids) {
    var out = { missed: [], learning: [], mastered: [], unseen: [], due: [], short: [] };
    (ids || Object.keys(st)).forEach(function (id) {
      var s = st[id];
      if (!s || !(s.n || s.old)) { if (!(s && s.short && s.short.due)) { out.unseen.push(id); return; } }
      else out[s.status].push(id);
      if (s && s.due) out.due.push(id);
      if (s && s.short && s.short.due) out.short.push(id);
    });
    out.missed.sort(function (a, b) { return (st[b].sureWrong ? 1 : 0) - (st[a].sureWrong ? 1 : 0); });
    return out;
  }

  // redo(st, ids, opt): the next questions to answer again, most useful first. With an interview within the window
  // (opt.interviewAt), the short schedule decides; otherwise missed, then due.
  function redo(st, ids, opt) {
    opt = opt || {};
    var L = lists(st, ids), seen = {}, out = [];
    function add(list) { list.forEach(function (id) { if (!seen[id]) { seen[id] = true; out.push(id); } }); }
    if (isShortNotice(opt.interviewAt, opt.now)) {
      add(L.short.filter(function (id) { return st[id] && st[id].sureWrong; }));
      add(L.short.filter(function (id) { return st[id] && st[id].status === 'missed'; }));
      add(L.short);
      // Right twice within minutes ends the short schedule. The question still comes back on another day.
      add(L.due);
    } else { add(L.missed); add(L.due); }
    return opt.max ? out.slice(0, opt.max) : out;
  }

  // isShortNotice(interviewAt, now): true when the interview is in the future and at most SETTINGS.short.windowHours away.
  function isShortNotice(at, now) {
    if (!at) return false;
    var t = time(at), n = now || Date.now();
    return t > n && t - n <= SETTINGS.short.windowHours * HOUR;
  }

  // How sure an answer was: sure, unsure or guess. unmarked: no mark, as in answers from before the quiz asked (2026-12-23).
  function confOf(e) { return e.guess || e.conf === 'guess' ? 'guess' : e.conf === 'sure' ? 'sure' : e.conf === 'unsure' ? 'unsure' : 'unmarked'; }
  function byConf() { return { sure: { n: 0, right: 0 }, unsure: { n: 0, right: 0 }, guess: { n: 0, right: 0 }, unmarked: { n: 0, right: 0 } }; }
  // calibration(log, ids): how often answers were right by how sure the learner said they were.
  function calibration(log, ids) {
    var known = toSet(ids), c = byConf();
    (log || []).forEach(function (e) {
      if (!e || e.kind !== 'quiz' || e.repeat || (known && !known[e.id])) return;
      var k = confOf(e); c[k].n++; if (e.ok) c[k].right++;
    });
    return c;
  }

  // tally(list): the score of one quiz. list: [{ ok, guess, conf }], without the questions that came back in it.
  //   right  every right answer; lucky  the right ones that were guesses; known  right without lucky, as Study next counts
  //   sureWrong  wrong although marked as sure; by  right answers by how sure they were
  function tally(list) {
    var t = { n: 0, right: 0, lucky: 0, known: 0, sureWrong: 0, by: byConf() };
    (list || []).forEach(function (x) {
      var k = confOf(x);
      t.n++; t.by[k].n++;
      if (x.ok) { t.right++; t.by[k].right++; if (k === 'guess') t.lucky++; }
      else if (k === 'sure') t.sureWrong++;
    });
    t.known = t.right - t.lucky;
    return t;
  }

  // againAt(i, n, r): the place where a question missed at place i of a quiz of n places comes back: after 3 to 5 other
  // questions, or at the end when fewer are left. A gap makes it recall, not an echo of the answer just read. r: 0 to 1
  // instead of a random number, for the tests.
  function againAt(i, n, r) {
    var gap = 3 + Math.min(2, Math.floor((r == null ? Math.random() : r) * 3));
    return Math.min(i + 1 + gap, n);
  }

  // missedOn(st, ids, now): the missed questions of today, and the older ones, sure-wrong first in each.
  function missedOn(st, ids, now) {
    var today = dayKey(now || Date.now()), out = { today: [], older: [] };
    lists(st, ids).missed.forEach(function (id) { (st[id].lastAt && dayKey(st[id].lastAt) === today ? out.today : out.older).push(id); });
    return out;
  }

  // said(log, local): the answers said out loud, by key ("network#t-dns", "sec:dns"), oldest first: the say entries of the
  // answer log, and the ones a browser kept only in its own storage (state.said, before 2026-12-23).
  // Each: { r: 'got', 'partly' or 'missed', at, secs, of, pts, mode }. mode: 'read' was the first reading. An answer said again in the same voice quiz (repeat) is left
  // out: right after hearing the model answer, it shows little about tomorrow.
  function said(log, local) {
    var by = {};
    function add(k, x) { if (x && x.r && x.at) (by[k] = by[k] || []).push(x); }
    Object.keys(local || {}).forEach(function (k) { (local[k] || []).forEach(function (x) { add(k, x); }); });
    (log || []).forEach(function (e) { if (e && e.kind === 'say' && !e.repeat && e.id && e.rate) add(e.id, { r: e.rate, at: e.at, secs: e.secs, of: e.of, pts: e.pts, mode: e.mode }); });
    Object.keys(by).forEach(function (k) {
      by[k].sort(function (a, b) { return time(a.at) - time(b.at); });
      // One rating kept in both places is one rating.
      by[k] = by[k].filter(function (x, i, l) { return !i || x.r !== l[i - 1].r || time(x.at) - time(l[i - 1].at) > 2000; });
    });
    return by;
  }
  // The keys among these whose last rating was Partly or Missed.
  function saidAgain(by, keys) { return (keys || Object.keys(by)).filter(function (k) { var l = by[k]; return l && l.length && l[l.length - 1].r !== 'got'; }); }

  // termsAgain(log): { term id: true } for the terms marked Not sure (kind term, rate missed) and not cleared since (rate got).
  function termsAgain(log) {
    var last = {}, out = {};
    (log || []).forEach(function (e) { if (e && e.kind === 'term' && e.id && e.rate && (!last[e.id] || time(e.at) >= time(last[e.id].at))) last[e.id] = e; });
    Object.keys(last).forEach(function (id) { if (last[id].rate !== 'got') out[id] = true; });
    return out;
  }

  // interleave(items, keyOf): the same items in an order that changes key (subject, topic or job) as often as it can,
  // keeping the order inside each key. Mixed practice teaches which method fits which problem (Rohrer and Taylor 2007).
  function interleave(items, keyOf) {
    var keys = [], by = {}, out = [];
    (items || []).forEach(function (x) {
      var k = String(keyOf(x));
      if (!by[k]) { by[k] = []; keys.push(k); }
      by[k].push(x);
    });
    while (out.length < items.length) keys.forEach(function (k) { if (by[k].length) out.push(by[k].shift()); });
    return out;
  }

  return { SETTINGS: SETTINGS, LABELS: LABELS, isMiss: isMiss, group: group, state: state, states: states, lists: lists,
    redo: redo, isShortNotice: isShortNotice, calibration: calibration, tally: tally, againAt: againAt, missedOn: missedOn,
    said: said, saidAgain: saidAgain, termsAgain: termsAgain, interleave: interleave, dayKey: dayKey };
});
