// The short plan for one interview that is 1 hour to 2 days away: timed blocks to do in order. It is made from data/plans.js
// (the kinds of round, the time model, which rounds each kind covers, the ranking), the study sheets (data/paths.js, read
// through map.js) and, for a job you applied to, its employer card (data/cards.js and data/card/<id>.js).
// prepare.html?card=..&kind=..&time=.. (or ?job=..) shows a plan, index.html picks one, subject.html and quiz.html lead back
// to it, and check-data.js builds every plan through this file too.
//
// A block is a few subjects: learn them (short answer first), take a quiz on them, then say the follow-ups out loud.
// With the same modes, the blocks are the same, in the same order, for every time left: a longer time only adds blocks at
// the end. A longer plan may give a subject a deep dive where a shorter one reviews it quickly (modeOf below), and then its
// blocks differ from that subject on. A tick is saved per job and round, not per time left, so it carries over where the
// blocks are the same:
// state.planDone['card:<id>:<kind>', 'job:<id>:<kind>' or 'mix:<name>'][<block key>] = '2026-12-23'.
// Each subject is learned in one of two modes, quick review or deep dive (modeOf below), which sets how long it takes.
// The interview time (state.planAt, interviewAt below) is the time left after the plan was first opened, or a time set on the
// plan page. Before it, missed questions come back on the short schedule of learn/review.js: inside the quiz of the next
// block (quizIds below), and in the reviews. The score of each block's quiz is kept in state.planQuiz.
// A mix (state.mixes[name]) is a plan whose subjects the owner chose: it starts from a job family's round, an employer
// card or nothing, adds subjects and groups, drops others, and keeps a name. prepare.html?mix=<name>&time=.. opens it.
// Two interviews close together: a mix can hold further interviews (also: a family or a card, and a round). Its plan takes
// turns between them and the subjects added by hand, so each gets its share of a short plan.
(function () {
  'use strict';
  function split(s) { return (s || '').split(/\s+/).filter(Boolean); }
  function PL() { return window.PLANS || { kinds: [], times: [], set: {}, rounds: {}, rank: {}, groupKinds: {} }; }
  function SM() { return window.StudyMap; }
  function kind(id) { return PL().kinds.filter(function (k) { return k.id === id; })[0] || null; }
  function time(id) { return PL().times.filter(function (t) { return t.id === id; })[0] || null; }
  function P() { return window.Prep; }
  function stored() { return P() && P().load ? P().load() : {}; }
  function allSubjects() { return [].concat.apply([], (window.SUBJECTS || []).map(function (g) { return g.list.map(function (x) { return x.id; }); })); }
  function card(id) { return (window.CARDS || []).filter(function (c) { return c.id === id; })[0] || null; }
  function cardText(id) { return (window.CARD || {})[id] || null; }
  function cardFile(id) { return card(id) ? 'data/card/' + id + '.js' : ''; }
  // The files with the card texts that a plan needs (o: { card } or { mix: name }). A page loads them before it builds the plan.
  function cardFiles(o) {
    var m = o && o.mix ? mixOf(o.mix) : null, ids = m ? [m.card].concat((m.also || []).map(function (a) { return a.card; })) : [o && o.card];
    return uniq(ids.filter(Boolean).map(cardFile).filter(Boolean));
  }
  // The jobs to choose from, as the options of a select: the employer cards, then the job families.
  function jobOptions() {
    var e = P().esc, cards = (window.CARDS || []).slice().sort(function (a, b) { return a.employer.localeCompare(b.employer) || a.title.localeCompare(b.title); });
    return '<optgroup label="Jobs you applied to">' + cards.map(function (c) { return '<option value="card:' + e(c.id) + '">' + e(c.employer + ': ' + c.title) + '</option>'; }).join('') + '</optgroup>' +
      '<optgroup label="Job families">' + [].concat.apply([], window.PATHS.groups.map(function (g) { return g.jobs; })).map(function (id) { return '<option value="job:' + e(id) + '">' + e(SM().job(id).name) + '</option>'; }).join('') + '</optgroup>';
  }

  // ------------------------------------------------------------ what a kind covers
  // The rounds of a job family that one kind covers, as study sheets.
  // The study sheets of a kind of round. A round that plans.js does not list (a new round in paths.js, or every round of a
  // new job family) counts as a technical round and as part of the final loop, unless it is listed as left out.
  function sheets(fam, k) {
    var R = PL().rounds[fam] || {}, ids = split(R[k]);
    if (split(PL().otherKinds).indexOf(k) >= 0) {
      var listed = {}, J = SM().job(fam);
      PL().kinds.concat([{ id: 'left' }]).forEach(function (x) { split(R[x.id]).forEach(function (r) { listed[r] = true; }); });
      ((J && J.rounds) || []).forEach(function (r) { if (!listed[r.id]) ids.push(r.id); });
    }
    return ids.map(function (r) { return SM().sheet(fam, r); }).filter(Boolean);
  }
  // The subjects of a kind with their tags. Round by round in turn, the first round giving two for each one of the others.
  // A family without an online test round uses the general online test subjects (anyTest).
  var POOL = {};
  function pool(fam, k) { return POOL[fam + ' ' + k] || (POOL[fam + ' ' + k] = makePool(fam, k)); }
  function makePool(fam, k) {
    var shs = sheets(fam, k), out = [], seen = {};
    if (!shs.length && k === 'test') return split(PL().anyTest).filter(function (id) { return SM().subject(id); }).map(function (id) { return { id: id, tier: 'more' }; });
    ['more', 'less'].forEach(function (t) {
      var lists = shs.map(function (sh) { return sh.items.filter(function (x) { return x.tier === t; }).map(function (x) { return x.id; }); });
      var at = lists.map(function () { return 0; }), left = true;
      while (left) {
        left = false;
        lists.forEach(function (l, n) {
          for (var j = 0; j < (n ? 1 : 2) && at[n] < l.length; j++) { var id = l[at[n]++]; if (!seen[id]) { seen[id] = true; out.push({ id: id, tier: t }); } }
          if (at[n] < l.length) left = true;
        });
      }
    });
    return out;
  }
  // Does a subject that an employer card names belong to this kind? Yes when a round of the kind lists it. A subject that
  // no round of the family lists goes by its group (groupKinds; the others go to otherKinds).
  function inKind(fam, k, id) {
    if (pool(fam, k).some(function (x) { return x.id === id; })) return true;
    var any = PL().kinds.some(function (x) { return pool(fam, x.id).some(function (y) { return y.id === id; }); });
    if (any) return false;
    var g = SM().groupOf(id);
    return split((g && PL().groupKinds[g.id]) || PL().otherKinds).indexOf(k) >= 0;
  }
  // The More important subjects of one plan, most important first, with where each came from, and the Less important ones.
  function ranked(fam, k, text) {
    var out = [], from = {}, seen = {}, p = pool(fam, k);
    function add(id, f) { if (!seen[id] && SM().subject(id)) { seen[id] = true; out.push(id); from[id] = f; } }
    function mine(id) { return inKind(fam, k, id); }
    if (text) {
      (text.first || []).filter(mine).forEach(function (id) { add(id, 'card'); });
      // The employer's market (tools/card-digest.js): what the company sells and to whom, for "why us", right after study first.
      if (text.market && mine(text.market)) add(text.market, 'card');
      (text.study || []).forEach(function (e) { if (e.tier === 'more') e.ids.filter(mine).forEach(function (id) { add(id, 'card'); }); });
    }
    split((PL().rank[fam] || {})[k] || (PL().rank._any || {})[k]).forEach(function (id) { add(id, 'rank'); });
    p.forEach(function (x) { if (x.tier === 'more') add(x.id, 'sheet'); });
    var less = p.filter(function (x) { return x.tier === 'less'; }).map(function (x) { return x.id; });
    if (text) (text.study || []).forEach(function (e) { if (e.tier === 'less') less = less.concat(e.ids.filter(mine)); });
    less = less.filter(function (id, i) { return !seen[id] && less.indexOf(id) === i && SM().subject(id); });
    return { more: out, from: from, less: less };
  }

  // ------------------------------------------------------------ the time a subject takes
  // Its More important read items (picks.plan): t3 a topic with 3 follow-ups, p2 a pattern with 2 More important questions, s a section.
  function itemsOf(id) { return split(SM().picks(id).plan).map(function (x) { return { k: x.charAt(0), n: Number(x.slice(1)) || 0 }; }); }
  function learnOf(x) { var S = PL().set; return x.k === 't' ? S.topic : x.k === 'p' ? S.pattern + x.n : S.section; }
  // In a deep dive every item takes longer, in proportion: the subject's full reading time of its More important parts
  // (picks.more) instead of the quick review's minutes, and never less than those.
  function scale(id, mode) {
    var quick = itemsOf(id).reduce(function (a, x) { return a + learnOf(x); }, 0);
    return mode === 'deep' && quick ? Math.max(1, (SM().picks(id).more || 0) / quick) : 1;
  }
  // A subject with more to learn than learnMost is split into parts of about the same size: [from, to) ranges of its items.
  function parts(id, mode) {
    var its = itemsOf(id), S = PL().set, f = scale(id, mode), total = its.reduce(function (a, x) { return a + learnOf(x) * f; }, 0), n = Math.max(1, Math.ceil(total / S.learnMost - 0.001));
    if (n === 1 || its.length < 2) return [[0, its.length]];
    var out = [], start = 0, acc = 0, goal = total / n;
    its.forEach(function (x, i) {
      acc += learnOf(x) * f;
      if (out.length < n - 1 && i + 1 < its.length && acc >= goal * (out.length + 1) - 0.001) { out.push([start, i + 1]); start = i + 1; }
    });
    out.push([start, its.length]);
    return out;
  }
  // The pieces of one subject in a plan: one for each part. say: minutes of saying out loud (follow-ups, the role's follow-up
  // chains, and a story for a subject about you).
  function pieces(id, role, mode) {
    mode = mode === 'deep' ? 'deep' : 'quick';
    var S = PL().set, its = itemsOf(id), k = SM().picks(id), nq = split(k.q).length, g = SM().groupOf(id), f = scale(id, mode);
    var story = split(PL().storyGroups).indexOf(g && g.id) >= 0, drill = ((k.drill || {})[role] || [0])[0], ps = parts(id, mode);
    return ps.map(function (r, i) {
      var mine = its.slice(r[0], r[1]), last = i === ps.length - 1;
      var follow = mine.filter(function (x) { return x.k === 't'; }).reduce(function (a, x) { return a + x.n; }, 0);
      return { id: id, mode: mode, part: i + 1, of: ps.length, from: r[0], to: r[1], items: mine.length, learn: Math.round(mine.reduce(function (a, x) { return a + learnOf(x); }, 0) * f),
        q: nq, follow: follow, drill: last ? drill : 0, story: story && last, say: follow * S.followUp + (last ? drill + (story ? S.story : 0) : 0) };
    }).filter(function (p) { return p.learn || p.q || p.say; });
  }
  function pieceKey(p) { return p.id + (p.of > 1 ? '.' + p.part : ''); }
  // A block's minutes: learn, then the quiz (one minute a question, at most quizMost), then saying out loud (at most sayMost).
  function size(list) {
    var S = PL().set, b = { type: 'learn', pieces: list };
    b.learnM = list.reduce(function (a, p) { return a + p.learn; }, 0);
    b.quizN = Math.min(S.quizMost, list.reduce(function (a, p) { return a + p.q; }, 0));
    b.sayM = Math.min(S.sayMost, Math.ceil(list.reduce(function (a, p) { return a + p.say; }, 0)));
    b.minutes = b.learnM + b.quizN * S.quiz + b.sayM;
    b.key = 'b:' + list.map(pieceKey).join('+');
    b.subjects = list.map(function (p) { return p.id; }).filter(function (id, i, a) { return a.indexOf(id) === i; });
    return b;
  }
  // A block cut to fit in room minutes: less to say, then fewer quiz questions, down to 3 of each. Learning is never cut.
  function shrink(b, room) {
    var S = PL().set, over = b.minutes - room, say = Math.min(Math.max(0, over), Math.max(0, b.sayM - 3));
    b.sayM -= say; over -= say;
    var q = Math.min(Math.max(0, Math.ceil(over / S.quiz)), Math.max(0, b.quizN - 3));
    b.quizN -= q;
    b.minutes = b.learnM + b.quizN * S.quiz + b.sayM;
    return b;
  }
  // Pieces in order, packed into blocks of at most set.block minutes. The packing never looks at the time left.
  function pack(list) {
    var out = [], cur = null;
    list.forEach(function (p) {
      if (cur) { var t = size(cur.pieces.concat(p)); if (t.minutes <= PL().set.block) { cur = t; return; } out.push(cur); }
      cur = size([p]);
    });
    if (cur) out.push(cur);
    return out;
  }

  // ------------------------------------------------------------ quick review or deep dive, for each subject of a plan
  // Coverage first. In a plan with a time limit every subject starts as a quick review, so the plan holds as many of the
  // most asked subjects as it can. Only when every important subject fits that way does the time that is left go to deep
  // dives, for the subjects that are new to you or that you missed last time, most asked first, each one only if every
  // subject still fits (build below). With no limit, every new or missed subject gets a deep dive. A subject you got right
  // is reviewed quickly. The answers are read once, when the plan is first opened (planState), so the blocks do not move
  // while you work through them. A tap on a subject sets its mode in this plan (planMode). For a tool, o.modes sets the
  // mode: 'quick', 'deep', or { id: mode }.
  // fixed(o, id): the mode set by a tap or by o.modes, else ''.
  function fixed(o, id) {
    if (o.modes) return (typeof o.modes === 'string' ? o.modes : o.modes[id]) === 'deep' ? 'deep' : 'quick';
    return ((stored().planMode || {})[key(o)] || {})[id] || '';
  }
  // Is the subject new to you or missed last time, by the answers this plan read?
  function wantsDeep(o, id) { var st = stateIn(o, id); return st === 'new' || st === 'missed'; }
  // The mode of a subject in a plan, as build() chose it.
  function modeOf(o, id) { var p = build(o); return (p && p.modes[id]) || fixed(o, id) || 'quick'; }
  function setMode(o, id, m) {
    P().update(function (s) { var a = s.planMode = s.planMode || {}, x = a[key(o)] = a[key(o)] || {}; if (m) x[id] = m; else delete x[id]; });
  }
  // All subjects of a plan in one mode, or (m empty) back to the modes from the answer log.
  function setModes(o, m, ids) {
    P().update(function (s) { var a = s.planMode = s.planMode || {}; if (!m) { delete a[key(o)]; return; } var x = a[key(o)] = a[key(o)] || {}; ids.forEach(function (id) { x[id] = m; }); });
  }
  // The keys under which the answers said out loud are kept (interview.js), for the read items of a subject: the likely question
  // of each ("network#t-dns", "sec:dns"), what they ask next ("network#t-dns:next"), and your story ("story:dns").
  function saidKeys(id) {
    var s = SM().subject(id);
    return [].concat.apply([], split(s && s.read).map(function (ref) {
      var i = ref.indexOf('#'), k = i < 0 ? 'sec:' + ref : ref.slice(i + 1).indexOf('p-') === 0 ? '' : ref.slice(0, i) + '#t-' + ref.slice(i + 1);
      return k ? [k, k + ':next'] : [];
    })).concat(s ? ['story:' + id] : []);
  }
  // The state of a subject from the answer log (learn/review.js, the rules of the Study next page) and the answers said out
  // loud: new (nothing yet), missed (a question missed last time, or an answer rated Partly or Missed last time), learning
  // (right, but on fewer than 3 of its questions), got (right on at least 3, or on all if it has fewer, and nothing missed).
  // A right answer that was a guess counts as a miss.
  function stateOf(id, st, said) {
    var L = window.Learn, qids = split(SM().picks(id).q), l = L ? L.lists(st || {}, qids) : { missed: [], learning: [], mastered: [] };
    var right = l.learning.length + l.mastered.length, rated = saidKeys(id).map(function (k) { var x = (said || {})[k]; return x && x.length ? x[x.length - 1] : null; }).filter(Boolean);
    var bad = rated.some(function (r) { return r.r !== 'got'; }), good = rated.length - rated.filter(function (r) { return r.r !== 'got'; }).length;
    if (!right && !l.missed.length && !rated.length) return 'new';
    if (l.missed.length || bad) return 'missed';
    return (qids.length ? right >= Math.min(3, qids.length) : good > 0) ? 'got' : 'learning';
  }
  // states(log): { subject id: state } for every subject that is not new.
  function states(log) {
    var s = stored(), st = window.Learn ? window.Learn.states(log, { qstats: s.qstats }) : {}, out = {}, said = saidIn(log);
    allSubjects().forEach(function (id) { var x = stateOf(id, st, said); if (x !== 'new') out[id] = x; });
    return out;
  }
  // The answers said out loud, by key (learn/review.js said): from the answer log, or without it from this browser's own.
  function saidIn(log) { return window.Learn && window.Learn.said ? window.Learn.said(log || stored().log, stored().said) : stored().said || {}; }
  var STATE = { new: 'New', missed: 'Learning', learning: 'Learning', got: 'Got it' };
  // The subjects among these with an answer said out loud that was last rated Partly or Missed: they come back in a review.
  // said: what saidIn() gives; without it, only this browser's.
  function saidMissed(ids, said) {
    said = said || saidIn();
    return ids.filter(function (id) { return saidKeys(id).some(function (k) { var l = said[k]; return l && l.length && l[l.length - 1].r !== 'got'; }); });
  }
  // prepare(o, cb, log): reads the answer log once for this plan (log, if the page has it already), then cb(). Every page of
  // a plan calls it before build().
  function prepare(o, cb, log) {
    var k = key(o);
    startClock(o);
    if ((stored().planState || {})[k] || !P() || !P().answers) { cb(); return; }
    function go(l) {
      var st = states(l);
      P().update(function (s) { s.planState = s.planState || {}; s.planState[k] = { at: Date.now(), st: st }; });
      cb();
    }
    if (log) go(log); else P().answers(go);
  }
  // ------------------------------------------------------------ the interview time, and what comes back before it
  // state.planAt[key] = { t: ms, time: '1d' }: the interview is the time left after the plan was first opened with that
  // time left. Another time left starts the clock again. A time that has passed stays (over), and the page asks for a new
  // one: it does not start again by itself, because the reader would see a wrong time. set: true marks a time the owner
  // typed, which counts for every time left. No limit has no interview time.
  function timeLeft(t) { var T = time(t); return !T || T.all ? 0 : (T.study || (T.days || 1) * 24 * 60) * 60000; }
  function savedClock(o) { var a = (stored().planAt || {})[key(o)]; return a && (a.set || a.time === o.time) ? a : null; }
  function clockOf(o, now) { var a = savedClock(o); return a && a.t > (now || Date.now()) ? a : null; }
  // The interview time when it has passed, else 0.
  function over(o, now) { var a = savedClock(o); return a && a.t <= (now || Date.now()) ? a.t : 0; }
  function interviewAt(o, now) {
    var a = clockOf(o, now);
    return a && (a.set || timeLeft(o.time)) ? a.t : 0;
  }
  function startClock(o, now) {
    if (!timeLeft(o.time) || !P() || !P().update || savedClock(o)) return;
    P().update(function (s) { s.planAt = s.planAt || {}; s.planAt[key(o)] = { t: (now || Date.now()) + timeLeft(o.time), time: o.time }; });
  }
  // t: ms of the interview, or 0 to go back to the time left, counted from now.
  function setInterview(o, t, now) {
    P().update(function (s) { s.planAt = s.planAt || {}; if (t) s.planAt[key(o)] = { t: t, time: o.time, set: true }; else delete s.planAt[key(o)]; });
    if (!t) startClock(o, now);
  }
  function qidsOf(ids) { return uniq([].concat.apply([], ids.map(function (id) { return split(SM().picks(id).q); }))); }
  // The questions that come back in block b (Learn.redo): for a learn block, from the learn blocks before it, at most 5 and at most
  // half of its quiz; for a review or a test of earlier blocks, from all of its subjects, at most 20 (10 on the morning).
  // On short notice a missed question comes back 10 minutes, 1 hour and 4 hours later, until it is right 3 times in a row.
  function backIds(o, plan, b, st, now) {
    if (!window.Learn || !b) return [];
    var learn = b.type === 'learn', max = learn ? Math.min(5, Math.floor((b.quizN || 0) / 2)) : b.type === 'morning' ? 10 : 20;
    var subs = learn ? [].concat.apply([], plan.blocks.filter(function (x) { return x.type === 'learn' && x.num < b.num; }).map(function (x) { return x.subjects; })) : b.subjects || [];
    return max ? window.Learn.redo(st, qidsOf(subs), { interviewAt: interviewAt(o, now), now: now, max: max }) : [];
  }
  // What comes back in a review: the questions (ids), how many of them were missed today and before today, how many were right
  // since and are asked once more (again), and how many questions of its subjects have an answer at all (answered).
  function back(o, plan, b, st, now) {
    var ids = backIds(o, plan, b, st, now), m = window.Learn.missedOn(st, ids, now);
    return { ids: ids, today: m.today.length, older: m.older.length, again: ids.length - m.today.length - m.older.length,
      answered: qidsOf(b.subjects || []).filter(function (q) { return st[q] && (st[q].n || st[q].old); }).length };
  }
  // The questions of the quiz of block b, n of them: the ones that come back first counted, then the block's own (map.js
  // quizIds: new ones first, the subjects in turn), all mixed together.
  function quizIds(o, plan, b, st, n, now) {
    var back = backIds(o, plan, b, st, now), have = {};
    back.forEach(function (q) { have[q] = true; });
    var rest = SM().quizIds(b.subjects, 'all', st).filter(function (q) { return !have[q]; });
    return P().shuffle(back.concat(rest.slice(0, Math.max(0, n - back.length))));
  }
  // The score of a block's quiz, or of its redo of missed questions (redo: true): state.planQuiz[key][block key].
  function saveScore(o, b, x) {
    P().update(function (s) { var all = s.planQuiz = s.planQuiz || {}, m = all[key(o)] = all[key(o)] || {}; m[b.key + (x.redo ? ':redo' : '')] = { right: x.right, lucky: x.lucky, total: x.total, at: Date.now() }; });
  }
  function score(o, b, redo) { return (((stored().planQuiz || {})[key(o)] || {})[b.key + (redo ? ':redo' : '')]) || null; }

  // Read the answers again (the button "Read them again"). log: the answer log, if the page has just read it.
  function refresh(o, cb, log) { P().update(function (s) { if (s.planState) delete s.planState[key(o)]; }); prepare(o, cb, log); }
  function stateIn(o, id) { return ((((stored().planState || {})[key(o)] || {}).st) || {})[id] || 'new'; }

  // What is kept per plan (by key): ticks, modes, the answers it read, the interview time and the block scores.
  var PER_PLAN = ['planDone', 'planMode', 'planState', 'planAt', 'planQuiz', 'planMany'];

  // ------------------------------------------------------------ mixes
  function mixes() { return stored().mixes || {}; }
  // choices(m): the choices of a plan with every field, for a saved one and for one that is not saved yet. Only choices are saved, never the
  // questions, so a plan gets new questions and corrections by itself. v: the version of this format. A plan that was saved before it had
  // one knows only the topics that the owner added and dropped.
  //   card or job, kind   the interview. also: more of them. spec, tools: ids in data/focus.js.
  //   auto: the plan got its name by itself, so the name follows the choices (Focus.name)
  //   add, more, norm, drop   the owner's own changes (MINE): topics, or single questions, with sec: before the name of a section
  var LISTS = ['also', 'spec', 'tools'], MINE = ['add', 'more', 'norm', 'drop'];
  function choices(m) {
    var x = { v: 2, name: m.name || '', card: m.card || '', job: m.job || '', kind: m.kind || '' };
    LISTS.forEach(function (f) { x[f] = (m[f] || []).slice(); });
    MINE.forEach(function (f) { x[f] = today(m[f] || []); });
    if (m.auto) x.auto = true;
    if (m.at) x.at = m.at;
    return x;
  }
  // The topics and questions of a saved plan under the names that they have now. One that was merged into another since then counts as that
  // one (data/moved.js).
  function today(ids) {
    var V = window.MOVED || {};
    function go(map, id) { for (var i = 0; map && i < 9 && Object.prototype.hasOwnProperty.call(map, id); i++) id = map[id]; return id; }
    return uniq(ids.map(function (id) {
      if (!/#|^sec:/.test(id)) return go(V.topics, id);
      id = go(V.parts, id.replace(/^sec:/, ''));
      return id.indexOf('#') < 0 ? 'sec:' + id : id;
    }));
  }
  function mixOf(name) { var m = mixes()[name]; return m ? choices(m) : null; }
  // ------------------------------------------------------------ the parts of a plan, and the level that they give each topic
  // A plan has independent parts. They count in this order, and when two of them disagree, the later one wins:
  //   1 the job       the topics of its rounds, in the order of the interview reports. Every version of the job needs its basics (basics
  //                   in data/focus.js), so no specialty and no tool makes these extra.
  //   2 specialties   each one brings its topics forward. What only the others need goes to the extra sets.
  //   3 tools         the same, among the tools of one group: with AWS chosen, Azure is extra.
  //   4 the posting   what the employer card names is not extra.
  //   5 the owner     add, norm: as usual. more: forward, with all of its questions. drop: off.
  // Nothing of this is saved. It is worked out from the choices each time, so a part that is taken away leaves nothing behind.
  function focus() { return window.FOCUS || { basics: {}, specialties: [], tools: [] }; }
  // levels(m): { of: { topic: { level, by } }, up: [{ by, ids }] }. of: the topics whose level a part changes: more, normal, extra or off, and
  // single questions, under the name that they have in the choices. up: what each part of the focus brings, part by part. A later part may have
  // given it another level.
  // by: { what: 'spec', 'tool', 'card' or 'me', name }.
  var ME = { what: 'me' }, PARTS = ['spec', 'tool', 'card', 'me'];
  // levelOf(L, question, topic): the level of a question. When its own level and that of its topic come from two parts, the later part
  // counts: a topic that the owner turns off is off as a whole. In one part, the word about the question itself counts.
  function levelOf(L, question, topic) {
    var a = at(L.of, question), b = at(L.of, topic), x = !a || (b && PARTS.indexOf(b.by.what) > PARTS.indexOf(a.by.what)) ? b : a;
    return x ? x.level : 'normal';
  }
  function at(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  function levels(m) {
    var out = { of: {}, up: [] }, F = focus(), basic = {}, rounds = roundsOf(m), names = named(m);
    // A technical round and a final loop ask about every topic of a focus. Another round has only its own ones: the parts of an online
    // test can follow the specialty, and a recruiter call is the same for all.
    function asks(id) { return (rounds.length ? rounds : [{ job: '', kind: m.kind || 'tech' }]).some(function (r) { return split(PL().otherKinds).indexOf(r.kind) >= 0 || pool(r.job, r.kind).some(function (x) { return x.id === id; }); }); }
    function set(ids, level, by) { ids.forEach(function (id) { if (level !== 'extra' || !basic[id]) out.of[id] = { level: level, by: by }; }); }
    rounds.forEach(function (r) { split((F.basics[r.job] || {}).topics).forEach(function (id) { basic[id] = true; }); });
    // pick(list, ids, rival): the chosen entries of a list, and what the ones that were not chosen lose. rival(x, y): is x another choice than y?
    function pick(what, list, ids, rival) {
      var mine = list.filter(function (x) { return ids.indexOf(x.id) >= 0; });
      function by(x) { return { what: what, id: x.id, name: x.name }; }
      list.forEach(function (x) { if (mine.indexOf(x) < 0 && mine.some(function (y) { return rival(x, y); })) set(split(x.own).filter(asks), 'extra', by(x)); });
      mine.forEach(function (x) { var ids = split(x.up).filter(asks); set(ids, 'more', by(x)); out.up.push({ by: by(x), ids: ids }); });
    }
    pick('spec', F.specialties, m.spec, function (x) { return rounds.some(function (r) { return r.job in x.jobs; }); });
    pick('tool', F.tools, m.tools, function (x, y) { return !!x.group && x.group === y.group; });
    Object.keys(names).forEach(function (id) { if (out.of[id] && out.of[id].level === 'extra') set([id], 'normal', { what: 'card', name: names[id] }); });
    set(m.add.concat(m.norm), 'normal', ME); set(m.more, 'more', ME); set(m.drop, 'off', ME);
    return out;
  }
  // The interviews of a plan: [{ job, kind, card }].
  function roundsOf(m) {
    return [m].concat(m.also).map(function (a) { var c = a.card ? card(a.card) : null, j = c ? c.job : a.job; return j && SM().job(j) ? { job: j, kind: kind(a.kind) ? a.kind : 'tech', card: c } : null; }).filter(Boolean);
  }
  // The topics that the employer cards of a plan name: { topic: employer }.
  function named(m) {
    var out = {};
    roundsOf(m).forEach(function (r) {
      var text = r.card && cardText(r.card.id), from = text ? ranked(r.job, r.kind, text).from : {};
      Object.keys(from).forEach(function (id) { if (from[id] === 'card') out[id] = out[id] || r.card.employer; });
    });
    return out;
  }
  // A free name like "ElevenLabs FDE" or "My mix 2".
  function freeName(base) { var all = mixes(), n = base, i = 2; while (all[n]) n = base + ' ' + i++; return n; }
  // Save a mix: m has its name and the fields of choices(). old: the name it had, if it is renamed.
  function saveMix(m, old) {
    P().update(function (s) {
      var all = s.mixes = s.mixes || {};
      if (old && old !== m.name) {
        delete all[old];
        PER_PLAN.forEach(function (f) { if (s[f] && s[f]['mix:' + old]) { s[f]['mix:' + m.name] = s[f]['mix:' + old]; delete s[f]['mix:' + old]; } });
        [s.planPick].concat(s.planRecent || []).forEach(function (x) { if (x && x.mix === old) x.mix = m.name; });
      }
      all[m.name] = choices(m); all[m.name].at = P().today();
    });
  }
  function dropMix(name) {
    P().update(function (s) {
      if (s.mixes) delete s.mixes[name];
      PER_PLAN.forEach(function (f) { if (s[f]) delete s[f]['mix:' + name]; });
      if (s.planPick && s.planPick.mix === name) delete s.planPick;
      if (s.planRecent) s.planRecent = s.planRecent.filter(function (x) { return x.mix !== name; });
    });
  }
  // The family whose sheets list a subject first, for a mix that started from nothing.
  var HOME = null;
  function homeJob(id) {
    if (!HOME) { HOME = {}; SM().jobs().forEach(function (j) { (j.rounds || []).forEach(function (r) { var sh = SM().sheet(j.id, r.id); (sh ? sh.items : []).forEach(function (x) { if (!HOME[x.id]) HOME[x.id] = j; }); }); }); }
    return HOME[id] || null;
  }
  // How many job families tag a subject More important on some sheet: added subjects that more families call important come first.
  var MORE = null;
  function moreCount(id) {
    if (!MORE) { MORE = {}; SM().jobs().forEach(function (j) { var seen = {}; (j.rounds || []).forEach(function (r) { var sh = SM().sheet(j.id, r.id); (sh ? sh.items : []).forEach(function (x) { if (x.tier === 'more' && !seen[x.id]) { seen[x.id] = true; MORE[x.id] = (MORE[x.id] || 0) + 1; } }); }); }); }
    return MORE[id] || 0;
  }
  // The further interviews of a mix, each with its card (if it has one), its job family, its round, the text of its card, and its
  // place in m.also.
  function alsoOf(m) {
    return (m.also || []).map(function (a, i) {
      var c = a.card ? card(a.card) : null, J = SM().job(c ? c.job : a.job), K = kind(a.kind);
      return J && K && (c || !a.card) ? { at: i, card: c, job: J, kind: K, text: c ? cardText(c.id) : null, key: (c ? 'card:' + c.id : 'job:' + J.id) + ':' + K.id } : null;
    }).filter(Boolean);
  }
  // The job families of a mix: the family of its start (a family, or a card's), those of its further interviews, then the home
  // family of each added subject.
  function mixFams(m) {
    var c = m.card ? card(m.card) : null, f0 = m.job || (c && c.job) || '', out = f0 ? [f0] : [];
    alsoOf(m).forEach(function (a) { if (out.indexOf(a.job.id) < 0) out.push(a.job.id); });
    (m.add || []).concat(m.more || []).forEach(function (id) { var j = homeJob(id); if (j && out.indexOf(j.id) < 0) out.push(j.id); });
    return out;
  }
  // The roles of those families. The quiz page counts a question as More important when any of them tags it so (Prep.setAlsoRoles).
  function mixRoles(name) {
    var m = mixOf(name), out = [];
    if (m) mixFams(m).forEach(function (f) { var J = SM().job(f); if (J && out.indexOf(J.role) < 0) out.push(J.role); });
    return out;
  }
  // Does family f tag a subject More important, on its sheets for kind k (any of its sheets when there is no kind)?
  function taggedMore(f, k, id) {
    var J = SM().job(f), items = k ? pool(f, k) : [].concat.apply([], ((J && J.rounds) || []).map(function (r) { var sh = SM().sheet(f, r.id); return sh ? sh.items : []; }));
    return items.some(function (x) { return x.id === id && x.tier === 'more'; });
  }
  // One from each list in turn. A subject that two lists name comes once, at its first turn.
  function turns(lists) {
    var at = lists.map(function () { return 0; }), seen = {}, out = [], left = true;
    while (left) {
      left = false;
      lists.forEach(function (l, n) {
        while (at[n] < l.length && seen[l[at[n]]]) at[n]++;
        if (at[n] < l.length) { left = true; seen[l[at[n]]] = true; out.push(l[at[n]++]); }
      });
    }
    return out;
  }
  // The subjects of a mix, in turn: what its start gives, what each further interview gives (all without the dropped ones), and
  // the subjects added by hand, those in the start's ranking first (in its order), then those that more families tag More
  // important, then in the order added. Without the turns, a short plan would be full before it reached what the owner added.
  // Last, the subjects the start tags Less important that another family of the mix tags More important: any family's More counts.
  function mixRanked(m, fam, k, text) {
    var base = fam && k ? ranked(fam, k, text) : { more: [], from: {}, less: [] }, drop = {}, have = {};
    (m.drop || []).forEach(function (id) { drop[id] = true; });
    var more = base.more.filter(function (id) { return !drop[id]; }), from = base.from;
    more.forEach(function (id) { have[id] = true; });
    var also = alsoOf(m).map(function (a) { return ranked(a.job.id, a.kind.id, a.text); }), lists = also.map(function (r) { return r.more.filter(function (id) { return !drop[id]; }); });
    lists.forEach(function (l) { l.forEach(function (id) { if (!have[id]) { have[id] = true; from[id] = 'mix'; } }); });
    var order = fam && k ? split((PL().rank[fam] || {})[k] || (PL().rank._any || {})[k]) : [];
    var add = (m.add || []).filter(function (id, i, a) { return !have[id] && !drop[id] && a.indexOf(id) === i && SM().subject(id); });
    add = add.map(function (id, i) { return { id: id, i: i, r: order.indexOf(id), n: moreCount(id) }; }).sort(function (a, b) {
      return ((a.r < 0) - (b.r < 0)) || (a.r - b.r) || (b.n - a.n) || (a.i - b.i);
    }).map(function (x) { from[x.id] = 'mix'; return x.id; });
    more = turns([more].concat(lists, [add]));
    var inMore = {}; more.forEach(function (id) { inMore[id] = true; });
    var others = mixFams(m).filter(function (f) { return f !== fam; });
    var up = base.less.filter(function (id) { return !drop[id] && !inMore[id] && others.some(function (f) { return taggedMore(f, k, id); }); });
    up.forEach(function (id) { from[id] = 'mix'; inMore[id] = true; });
    more = more.concat(up);
    return { more: more, from: from, less: uniq([].concat.apply(base.less, also.map(function (r) { return r.less; }))).filter(function (id) { return !inMore[id] && !drop[id]; }) };
  }

  // ------------------------------------------------------------ one plan
  // o: { card: id } or { job: family id }, with kind and time, or { mix: name } with time. The card's text
  // (data/card/<id>.js) must be loaded first. With time 'all' (no limit) the plan has every More important subject, then
  // the Less important ones, a day at a time, and no morning of the interview.
  function build(o) {
    var m = o.mix ? mixOf(o.mix) : null;
    if (o.mix && !m) return null;
    var cid = m ? m.card : o.card, c = cid ? card(cid) : null, fam = c ? c.job : m ? m.job : o.job, J = fam ? SM().job(fam) : null;
    var K = kind(m ? m.kind : o.kind) || (m ? null : kind('tech')), T = time(o.time) || time('1d');
    if (!T || (cid && !c) || (!m && (!J || !K)) || (fam && !J)) return null;
    var S = PL().set, text = c ? cardText(c.id) : null, also = m ? alsoOf(m) : [], r = m ? mixRanked(m, J && J.id, K && K.id, text) : ranked(fam, K.id, text);
    var role = J ? J.role : ((homeJob(r.more[0]) || {}).role || 'support'), list = T.all ? r.more.concat(r.less) : r.more;
    if (T.all || o.modes) { var mm = {}; list.forEach(function (id) { mm[id] = fixed(o, id) || (!o.modes && wantsDeep(o, id) ? 'deep' : 'quick'); }); return make(mm); }
    // Coverage first: quick reviews. If every important subject fits, the time left goes to deep dives, most asked first.
    // The minutes a deep dive adds are its extra learning. All the deep dives that fit the time left are tried at once; if
    // packing them into blocks and days leaves a subject out, they are tried one at a time instead, each kept only if every
    // subject still fits.
    var base = {}; list.forEach(function (id) { base[id] = fixed(o, id) || 'quick'; });
    var p0 = make(base);
    if (full(p0) < list.length) return p0;
    var slack = slackOf(p0), picks = [], acc = 0;
    list.forEach(function (id) {
      if (fixed(o, id) || !wantsDeep(o, id)) return;
      var extra = learnMin(id, role, 'deep') - learnMin(id, role, 'quick');
      if (extra > 0 && acc + extra <= slack) { picks.push(id); acc += extra; }
    });
    var withDeep = function (ids) { var mm2 = {}; Object.keys(base).forEach(function (id) { mm2[id] = base[id]; }); ids.forEach(function (id) { mm2[id] = 'deep'; }); return make(mm2); };
    if (!picks.length) return p0;
    var p1 = withDeep(picks);
    if (full(p1) === list.length) return p1;
    var kept = [], best = p0;
    picks.forEach(function (id) { var p2 = withDeep(kept.concat([id])); if (full(p2) === list.length) { kept.push(id); best = p2; } });
    return best;
    function make(modes) {
    var all = [];
    list.forEach(function (id) { all = all.concat(pieces(id, role, modes[id])); });
    var learn = pack(all), next = 0, days = [], taken = {};
    // First the card, or how the round goes; then the same for each further interview (an hour has room for one).
    var heads = text ? [{ type: 'card', key: 'card', minutes: S.card }] : J && K ? [{ type: 'intro', key: 'intro', minutes: S.intro }] : [];
    heads = heads.concat(also.map(function (a) { return { type: a.text ? 'card' : 'intro', key: a.key, minutes: a.text ? S.card : S.intro, also: a }; }));
    if (T.id === '1h') heads = heads.slice(0, 1);
    function blockFits(room) { return next < learn.length && learn[next].minutes <= room; }
    function takeBlock(list) { var b = learn[next++]; b.pieces.forEach(function (p) { taken[pieceKey(p)] = true; }); list.push(b); return b; }
    // A day of blocks: breaks between them (a long one after every third), until study minutes (breaks not counted) reach day.
    // No break comes before the first block, so the first hour is the same as in the shorter plans.
    function day(list, endKey) {
      var study = list.reduce(function (a, b) { return a + b.minutes; }, 0), n = 0, room = S.day - S.review;
      while (blockFits(room - study) || (!n && !study && next < learn.length)) {
        if (n) list.push(n % 3 === 0 ? { type: 'break', key: '', minutes: S.breakLong, long: true } : { type: 'break', key: '', minutes: S.breakShort });
        study += takeBlock(list).minutes; n++;
      }
      // Time left over and nothing more to learn: test yourself again on all of it (not on a day that has only tested so far).
      if (n && next >= learn.length && room - study >= S.second) { list.push({ type: 'break', key: '', minutes: S.breakShort }); list.push({ type: 'again', key: 'again:' + endKey, minutes: S.second }); }
      list.push({ type: 'break', key: '', minutes: S.breakShort });
      list.push({ type: 'review', key: 'review:' + endKey, minutes: S.review });
      return list;
    }
    var first = heads;
    if (T.id === '1h' || T.id === '4h') {
      // An hour has no break inside it. 4 hours have a short one between blocks.
      var list1 = first.slice(), pause = T.id === '1h' ? 0 : S.breakShort, end = T.id === '1h' ? [{ type: 'before', key: 'before', minutes: S.before }] : [{ type: 'break', key: '', minutes: S.breakShort }, { type: 'review', key: 'review:1', minutes: S.reviewShort, short: true }, { type: 'before', key: 'before', minutes: S.before }];
      var room = T.study - heads.reduce(function (a, b) { return a + b.minutes; }, 0) - end.reduce(function (a, b) { return a + b.minutes; }, 0), n = 0;
      while (blockFits(room - (n ? pause : 0))) {
        if (n && pause) { list1.push({ type: 'break', key: '', minutes: pause }); room -= pause; }
        room -= takeBlock(list1).minutes; n++;
      }
      // Time left, but not enough for the next block: the first subjects of that block that fit, as a smaller block, with a
      // shorter quiz and less to say if need be (at least 3 questions and 3 minutes).
      var gap = room - (n ? pause : 0), cut = [];
      if (n && next < learn.length && gap >= S.fill) learn[next].pieces.some(function (p) { if (shrink(size(cut.concat(p)), gap).minutes > gap) return true; cut.push(p); return false; });
      if (cut.length) {
        if (pause) list1.push({ type: 'break', key: '', minutes: pause });
        cut.forEach(function (p) { taken[pieceKey(p)] = true; });
        list1.push(shrink(size(cut), gap));
      }
      if (!n && learn.length) takeBlock(list1); // never a plan without one block, even if it runs over
      days.push({ n: 1, blocks: list1.concat(end) });
    } else {
      days.push({ n: 1, blocks: day(first, '1') });
      var dn = 1;
      while ((T.days > dn || T.all) && (dn < 2 || next < learn.length) && dn < 60) { dn++; days.push({ n: dn, blocks: day([{ type: 'second', key: dn === 2 ? 'second' : 'second:' + dn, minutes: S.second }], String(dn)) }); if (T.all && next >= learn.length) break; }
      if (!T.all) days.push({ n: 0, morning: true, blocks: [{ type: 'morning', key: 'morning', minutes: S.morning }] });
    }
    // Number the blocks, and give every review the subjects learned before it.
    var num = 0, sofar = [], dayOf = [];
    days.forEach(function (d) {
      var today = [];
      d.blocks.forEach(function (b) {
        if (b.type !== 'break') b.num = ++num;
        if (b.type === 'learn') { today = today.concat(b.subjects); sofar = sofar.concat(b.subjects); }
        if (b.type === 'review' || b.type === 'again') b.subjects = uniq(b.type === 'again' ? sofar : today);
        if (b.type === 'second') b.subjects = uniq(dayOf[d.n - 1] || []);
        if (b.type === 'morning') b.subjects = uniq(sofar);
      });
      dayOf[d.n] = today;
    });
    var used = list.filter(function (id) { return all.some(function (p) { return p.id === id && taken[pieceKey(p)]; }); });
    var part = used.filter(function (id) { return all.some(function (p) { return p.id === id && !taken[pieceKey(p)]; }); });
    var blocks = [].concat.apply([], days.map(function (d) { return d.blocks; }));
    return {
      card: c, text: text, job: J, kind: K, time: T, mix: m, also: also, role: role, days: days, blocks: blocks, from: r.from, modes: modes,
      more: r.more, used: used.filter(function (id) { return r.more.indexOf(id) >= 0; }), usedLess: used.filter(function (id) { return r.more.indexOf(id) < 0; }), part: part,
      left: r.more.filter(function (id) { return used.indexOf(id) < 0 && pieces(id, role, modes[id]).length; }),
      empty: r.more.filter(function (id) { return !pieces(id, role).length; }), less: T.all ? [] : r.less,
      study: blocks.filter(function (b) { return b.type !== 'break'; }).reduce(function (a, b) { return a + b.minutes; }, 0),
      breaks: blocks.filter(function (b) { return b.type === 'break'; }).reduce(function (a, b) { return a + b.minutes; }, 0),
      allMore: pack([].concat.apply([], r.more.map(function (id) { return pieces(id, role, modes[id]); }))).reduce(function (a, b) { return a + b.minutes; }, 0)
    };
    }
  }
  // The subjects a plan teaches in full, the minutes of learning of a subject in a mode, and the study time a plan has left:
  // in 1 or 4 hours what the hour or hours leave, in a day plan what each day leaves (a mixed quiz that only fills time counts
  // as time left).
  function full(p) { return p.used.length - p.part.length; }
  function learnMin(id, role, mode) { return pieces(id, role, mode).reduce(function (a, x) { return a + x.learn; }, 0); }
  function slackOf(p) {
    var S = PL().set;
    if (p.time.study) return p.time.study - p.study - p.breaks;
    return p.days.filter(function (d) { return !d.morning; }).reduce(function (a, d) {
      return a + Math.max(0, S.day - S.review - d.blocks.filter(function (b) { return b.type !== 'break' && b.type !== 'review' && b.type !== 'again'; }).reduce(function (x, b) { return x + b.minutes; }, 0));
    }, 0);
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  // ------------------------------------------------------------ for the pages
  function source(o) { return o.mix ? 'mix=' + encodeURIComponent(o.mix) : o.card ? 'card=' + o.card : 'job=' + o.job; }
  // The address of a plan, and the part of an address that names it on another page (b: the block).
  function href(o, hash) { return P().href('prepare.html' + (hash || ''), source(o) + (o.mix ? '' : '&kind=' + o.kind) + '&time=' + o.time, o.role); }
  function ctx(o, b) { return '&' + source(o) + (o.mix ? '' : '&kind=' + o.kind) + '&time=' + o.time + (b ? '&b=' + b : ''); }
  // The plan named in this page's address: card or job, kind and time, or a mix and time (b: the block, part: the part of a subject).
  function here() {
    var q = P().params, k = q.get('kind'), t = q.get('time'), c = q.get('card'), j = q.get('job'), x = q.get('mix');
    var o = { time: time(t) ? t : '1d', b: Number(q.get('b')) || 0, part: Number(q.get('part')) || 0 };
    if (x) {
      var m = mixOf(x);
      if (!m) return null;
      o.mix = x; o.kind = m.kind || ''; if (m.card && card(m.card)) { o.card = m.card; o.job = card(m.card).job; } else if (m.job) o.job = m.job;
      o.role = o.job && SM().job(o.job) ? SM().job(o.job).role : ((homeJob((m.add || [])[0]) || {}).role || P().role);
      return o;
    }
    if (!k || !kind(k) || (!c && !j)) return null;
    o.kind = k;
    if (c) { if (!card(c)) return null; o.card = c; o.job = card(c).job; } else { if (!SM().job(j)) return null; o.job = j; }
    o.role = (SM().job(o.job) || {}).role;
    return o;
  }
  // Does this page's address name a plan (a kind, or a mix)? The pages load data/plans.js only then.
  function inAddress() { var q = window.Prep && window.Prep.params; return !!(q && (q.get('kind') || q.get('mix'))); }
  // The kind of plan that covers a round of a family (the first kind that lists it), for the links from a study sheet.
  function kindOf(fam, round) { return (PL().kinds.filter(function (k) { return split((PL().rounds[fam] || {})[k.id]).indexOf(round) >= 0; })[0] || kind('tech')).id; }
  // The steps of block b: a piece of a subject to learn, a quiz on some subjects (n questions), or these question ids again.
  function stepHref(o, b, p, hash) { return P().href('subject.html' + (hash || ''), 'id=' + p.id + ctx(o, b.num) + (p.of > 1 ? '&part=' + p.part : ''), o.role); }
  function quizHref(o, b, ids, n) { return P().href('quiz.html', 'subjects=' + ids.join(',') + '&count=' + n + '&start=1' + ctx(o, b.num), o.role); }
  function redoHref(o, b, qids) { return P().href('quiz.html', 'ids=' + qids.join(',') + '&start=1' + ctx(o, b.num), o.role); }
  // The block with this number in a plan, and what comes after a piece of it: the next piece, or else the block's quiz.
  function block(plan, num) { return plan.blocks.filter(function (b) { return b.num === num; })[0] || null; }
  // The block and piece of a subject in a plan (after its mode changed, its block number can change too).
  function find(plan, id, part) {
    var out = null;
    plan.blocks.some(function (b) { return (b.pieces || []).some(function (p) { if (p.id === id && (p.of < 2 || p.part === (part || 1) || part > p.of)) { out = { block: b, piece: p }; return true; } return false; }); });
    return out;
  }
  function after(o, plan, num, id, part) {
    var b = block(plan, num), ps = (b && b.pieces) || [], i = -1;
    ps.forEach(function (p, n) { if (p.id === id && (p.of < 2 || p.part === (part || 1))) i = n; });
    if (i < 0) return null;
    if (i + 1 < ps.length) return { href: stepHref(o, b, ps[i + 1]), text: 'Next: ' + SM().subject(ps[i + 1].id).name, at: i + 1, of: ps.length };
    if (b.quizN) return { href: quizHref(o, b, b.subjects, b.quizN), text: 'Next: the quiz on this block', at: i + 1, of: ps.length };
    return { href: href(o, '#b-' + num), text: 'Back to my plan', at: i + 1, of: ps.length };
  }
  function key(o) { return o.mix ? 'mix:' + o.mix : (o.card ? 'card:' + o.card : 'job:' + o.job) + ':' + o.kind; }
  // And back: the plan of a key, with this time left.
  function ofKey(k, time) {
    var a = k.split(':'), o = { time: time };
    if (a[0] === 'mix') o.mix = k.slice(4); else { o[a[0]] = a[1]; o.kind = a[2]; }
    return o;
  }
  function done(o, k) { return ((stored().planDone || {})[key(o)] || {})[k] || ''; }
  function tick(o, k, on) {
    P().update(function (s) {
      var all = s.planDone = s.planDone || {}, m = all[key(o)] = all[key(o)] || {};
      if (on) m[k] = P().today(); else delete m[k];
    });
  }
  // The last plan opened: the start page offers it again.
  function last() { return stored().planPick || null; }
  function remember(o) { P().update(function (s) { s.planPick = o.mix ? { mix: o.mix, time: o.time } : { card: o.card || '', job: o.card ? '' : o.job, kind: o.kind, time: o.time }; }); }
  // The same in the shape of here(), or null when it names a card, a job or a mix that is gone.
  function recent() {
    var x = last(), o = null, k, c, m;
    if (!x) return null;
    if (x.mix) {
      m = mixOf(x.mix);
      if (!m) return null;
      o = { mix: x.mix, kind: m.kind || '', time: x.time, card: m.card && card(m.card) ? m.card : '', job: m.job || '' };
      if (o.card) o.job = card(o.card).job;
    } else {
      c = x.card && card(x.card);
      if (!kind(x.kind) || (x.card ? !c : !SM().job(x.job))) return null;
      o = { kind: x.kind, time: x.time, job: c ? c.job : x.job };
      if (c) o.card = x.card;
    }
    k = SM().job(o.job);
    o.role = k ? k.role : P().role;
    return o;
  }
  function name(o) {
    var c = o.card && card(o.card), j = SM().job(o.job), k = kind(o.kind), t = time(o.time);
    if (o.mix) return o.mix + ': ' + (t ? t.name : '');
    return (c ? c.employer + ', ' + c.title : j ? j.name : '') + ': ' + (k ? k.name.toLowerCase() : '') + ', ' + (t ? t.name : '');
  }
  window.StudyPlan = {
    kind: kind, time: time, card: card, cardText: cardText, cardFile: cardFile, cardFiles: cardFiles, jobOptions: jobOptions, sheets: sheets, pool: pool, inKind: inKind, ranked: ranked,
    itemsOf: itemsOf, parts: parts, pieces: pieces, pack: pack, build: build, href: href, ctx: ctx, here: here, inAddress: inAddress, key: key, ofKey: ofKey, done: done, tick: tick,
    kindOf: kindOf, stepHref: stepHref, quizHref: quizHref, redoHref: redoHref, block: block, find: find, after: after, last: last, recent: recent, remember: remember, name: name, split: split,
    modeOf: modeOf, setMode: setMode, setModes: setModes, prepare: prepare, refresh: refresh, stateOf: stateOf, states: states, stateIn: stateIn, STATE: STATE, saidKeys: saidKeys, saidIn: saidIn, saidMissed: saidMissed,
    clockOf: clockOf, over: over, interviewAt: interviewAt, startClock: startClock, setInterview: setInterview, backIds: backIds, back: back, quizIds: quizIds, saveScore: saveScore, score: score, PER_PLAN: PER_PLAN,
    mixes: mixes, choices: choices, roundsOf: roundsOf, levels: levels, levelOf: levelOf, named: named, MINE: MINE, mixOf: mixOf, freeName: freeName, saveMix: saveMix, dropMix: dropMix, mixFams: mixFams, mixRoles: mixRoles, homeJob: homeJob, moreCount: moreCount, alsoOf: alsoOf, turns: turns, mixRanked: mixRanked
  };
})();
