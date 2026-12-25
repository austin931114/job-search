// The plan for one interview: which job or employer card, which round, how much time is left, and what the owner changed. The sets of
// questions are made from it in ask.js. It reads data/plans.js (the kinds of round, the times left, which rounds of a job family each
// kind covers, the ranking), the study sheets (data/paths.js, through map.js), data/focus.js (specialties and tools) and, for a job you
// applied to, its employer card (data/cards.js and data/card/<id>.js).
//
// A plan has an address, plan.html?card=..&kind=..&time=.. (or ?job=.., or ?mix=<name>&time=..), and a key: 'card:<id>:<kind>',
// 'job:<id>:<kind>' or 'mix:<name>'. What is kept per plan stands under this key (PER_PLAN), not per time left.
// The interview time (state.planAt, interviewAt below) is the time left after the plan was first opened, or a time set on the plan page.
// Before it, missed questions come back on the short schedule of learn/review.js.
// A saved plan, or mix (state.mixes[name]), holds only choices, never questions: it starts from a job family's round, an employer card or
// nothing, and can add topics, drop others, and hold further interviews (also: a family or a card, and a round).
(function () {
  'use strict';
  function split(s) { return (s || '').split(/\s+/).filter(Boolean); }
  function PL() { return window.PLANS || { kinds: [], times: [], set: {}, rounds: {}, rank: {}, groupKinds: {} }; }
  function SM() { return window.StudyMap; }
  function kind(id) { return PL().kinds.filter(function (k) { return k.id === id; })[0] || null; }
  function time(id) { return PL().times.filter(function (t) { return t.id === id; })[0] || null; }
  function P() { return window.Prep; }
  function stored() { return P() && P().load ? P().load() : {}; }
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

  // ------------------------------------------------------------ the interview time, and what comes back before it
  // state.planAt[key] = { t: ms, time: '1d' }: the interview is the time left after the plan was first opened with that
  // time left. Another time left starts the clock again. A time that has passed stays (over), and the page asks for a new
  // one: it does not start again by itself, because the reader would see a wrong time. set: true marks a time the owner
  // typed, which counts for every time left. No limit has no interview time. The hour of a day that lies ahead is a guess (clock.guess).
  function timeLeft(t) { var T = time(t); return !T || T.all ? 0 : (T.study || (T.days || 1) * 24 * 60) * 60000; }
  function savedClock(o) { var a = (stored().planAt || {})[key(o)]; return a && (a.set || a.time === o.time) ? a : null; }
  function clockOf(o, now) { var a = savedClock(o); return a && a.t > (now || Date.now()) ? a : null; }
  // Whether the owner typed the time, also one that has passed.
  function typed(o) { return !!(savedClock(o) || {}).set; }
  // The interview time when it has passed, else 0.
  function over(o, now) { var a = savedClock(o); return a && a.t <= (now || Date.now()) ? a.t : 0; }
  function interviewAt(o, now) {
    var a = clockOf(o, now);
    return a && (a.set || timeLeft(o.time)) ? a.t : 0;
  }
  function startClock(o, now) {
    if (!timeLeft(o.time) || !P() || !P().update || savedClock(o)) return;
    var d = new Date((now || Date.now()) + timeLeft(o.time));
    if (time(o.time).days) d.setHours(PL().clock.guess, 0, 0, 0);
    P().update(function (s) { s.planAt = s.planAt || {}; s.planAt[key(o)] = { t: d.getTime(), time: o.time }; });
  }
  // The time left that fits so many ms before an exact time. From three days on a plan has every topic, and My plan says how many sets fit.
  function fits(ms) { var h = ms / 3600000; return h <= 2 ? '1h' : h <= 8 ? '4h' : h <= 36 ? '1d' : h <= 72 ? '2d' : 'all'; }
  // t: ms of the interview, or 0 to go back to the time left, counted from now.
  function setInterview(o, t, now) {
    P().update(function (s) { s.planAt = s.planAt || {}; if (t) s.planAt[key(o)] = { t: t, time: o.time, set: true }; else delete s.planAt[key(o)]; });
    if (!t) startClock(o, now);
  }

  // What is kept per plan (by key): ticks, the interview time, and how many questions a set has.
  var PER_PLAN = ['planDone', 'planAt', 'planMany'];
  // What is kept for the plan o is kept for the plan to as well. What that one has already stays.
  function takeAlong(o, to) {
    var a = key(o), b = key(to);
    P().update(function (s) { PER_PLAN.forEach(function (f) { if (s[f] && s[f][a] && !s[f][b]) s[f][b] = JSON.parse(JSON.stringify(s[f][a])); }); });
  }

  // ------------------------------------------------------------ mixes
  function mixes() { return stored().mixes || {}; }
  // choices(m): the choices of a plan with every field, for a saved one and for one that is not saved yet. Only choices are saved, never the
  // questions, so a plan gets new questions and corrections by itself. v: the version of this format. A plan that was saved before it had
  // one knows only the topics that the owner added and dropped.
  //   card, job, kind   the interview. also: more of them. The job of a card stands beside it: when the card is gone one day, the plan is still
  //   one for this job. spec, tools: ids in data/focus.js.
  //   post: the topics that a pasted posting named (posting.js). Its text is never saved.
  //   auto: the plan got its name by itself, so the name follows the choices (Focus.name)
  //   add, more, norm, drop   the owner's own changes (MINE): topics, or single questions, with sec: before the name of a section
  //   pin, move   the order, changed by hand (Ask.move): topics, and sets, which are known by one of their questions. pin: they come first.
  //   move: 'dns<12' brings the topic to place 12 of the order or before it, and 'dns>30' not before place 30. For a set it is the number of
  //   the set. A place holds whatever else changes in the plan, which a note such as "before TLS" would not.
  var LEVEL = { add: 'normal', more: 'more', norm: 'normal', drop: 'off' }, MINE = Object.keys(LEVEL);
  function choices(m) {
    var x = { v: 2, name: m.name || '', card: m.card || '', job: jobOf(m), kind: m.kind || '' };
    x.also = (m.also || []).map(function (a) { return a.card ? { card: a.card, job: jobOf(a), kind: a.kind } : { job: a.job, kind: a.kind }; });
    ['spec', 'tools'].forEach(function (f) { x[f] = (m[f] || []).slice(); });
    MINE.concat('post', 'pin').forEach(function (f) { x[f] = today(m[f] || []); });
    x.move = (m.move || []).map(noteOf).filter(Boolean).map(function (a) { return today([a.id])[0] + (a.before ? '<' : '>') + a.at; });
    if (m.auto) x.auto = true;
    if (m.at) x.at = m.at;
    return x;
  }
  function jobOf(a) { var c = a.card && card(a.card); return (c ? c.job : a.job) || ''; }
  // A note in move, taken apart. 'dns<12' is { id: 'dns', at: 12, before: true }. null when it is no note.
  function noteOf(y) { var a = /^([^<>]+)([<>])(\d+)$/.exec(y); return a && { id: a[1], at: +a[3], before: a[2] === '<' }; }
  // The choices m without what makes the plan another one than the standard plan of its interviews.
  function standard(m) { return choices({ name: m.name, card: m.card, job: m.job, kind: m.kind, also: m.also, auto: m.auto, at: m.at }); }
  // ------------------------------------------------------------ your own specialties
  // state.ownSpecs[id] = { name, spec, tools, add, more, norm, drop, at }: choices of a plan under a name, to use in any plan. A plan has the id
  // among its specialties, so a change to an own specialty counts in every plan that has it. It never holds another own one: when it is
  // saved, the choices of that one are written into it (whole).
  var OWN = ['spec', 'tools'].concat(MINE);
  function owns() {
    var all = stored().ownSpecs || {};
    return Object.keys(all).sort().map(function (id) { var x = choices(all[id]), y = { id: id, name: x.name, mine: true }; OWN.forEach(function (f) { y[f] = x[f]; }); return y; });
  }
  // The own ones that the choices m have.
  function owned(m) { return m.spec.some(isOwn) ? owns().filter(function (s) { return m.spec.indexOf(s.id) >= 0; }) : []; }
  function isOwn(id) { return id.indexOf('own-') === 0; }
  // saveOwn({ name, from }): the choices from under this name. An own specialty that has the name already gets them. Gives the id.
  function saveOwn(x) {
    var id = (owns().filter(function (y) { return y.name === x.name; })[0] || {}).id, m = whole(x.from), y = { v: m.v, name: x.name, at: P().today() }, n = Date.now();
    OWN.forEach(function (f) { y[f] = m[f]; });
    P().update(function (s) {
      var all = s.ownSpecs = s.ownSpecs || {};
      while (!id) if (!all['own-' + (++n).toString(36)]) id = 'own-' + n.toString(36);
      all[id] = y;
    });
    return id;
  }
  function nameOwn(id, name) { P().update(function (s) { if ((s.ownSpecs || {})[id]) s.ownSpecs[id].name = name; }); }
  // The names of the plans that have it.
  function uses(id) { var all = mixes(); return Object.keys(all).filter(function (n) { return (all[n].spec || []).indexOf(id) >= 0; }); }
  // Deleted. The plans that have it keep its choices as their own.
  function dropOwn(id) {
    var all = mixes(), l = uses(id).map(function (n) { return [n, whole(all[n], id)]; });
    P().update(function (s) { if (s.ownSpecs) delete s.ownSpecs[id]; l.forEach(function (x) { s.mixes[x[0]] = x[1]; }); });
  }
  // whole(m, id): the choices m with its own specialties written out, or only the one with this id. It is the same plan: every topic and
  // every question has the level that it had. Only the order can change a little, where a tool or a second own specialty says otherwise.
  function whole(m, id) {
    var x = choices(m), F = focus(), l = owned(x).filter(function (s) { return !id || s.id === id; }), was, other;
    function order(list) { var ids = list.map(function (y) { return y.id; }); return function (a, b) { return ids.indexOf(a) - ids.indexOf(b); }; }
    function differ() { var now = levels(x); return uniq(Object.keys(was.of).concat(Object.keys(now.of))).filter(function (y) { return levelOf(was, y, topicIn(y)) !== levelOf(now, y, topicIn(y)); }); }
    x.spec = x.spec.filter(function (y) { return id ? y !== id : !isOwn(y); });
    if (!l.length) return x;
    was = levels(choices(m));
    l.forEach(function (s) {
      x.spec = uniq(x.spec.concat(s.spec)); x.tools = uniq(x.tools.concat(s.tools));
      MINE.forEach(function (f) { x[f] = uniq(x[f].concat(s[f].filter(function (y) { return was.of[y].by.what === 'own' && was.of[y].level === LEVEL[f]; }))); });
    });
    x.spec.sort(order(F.specialties.concat(owns()))); x.tools.sort(order(F.tools));
    // These changes are the owner's own now, so they count more than the tools of the plan and the posting. What had won against them wins again.
    other = differ();
    MINE.forEach(function (f) { x[f] = x[f].filter(function (y) { return other.indexOf(y) < 0; }); });
    differ().forEach(function (y) { var v = levelOf(was, y, topicIn(y)); x[v === 'off' ? 'drop' : v === 'more' ? 'more' : 'norm'].push(y); });
    return x;
  }

  // ------------------------------------------------------------ a link to a plan
  // linkOf(m, time): the end of an address that opens the same plan on another device: the interviews, the time left and the choices of
  // topics. It has no name, and nothing of the text of a posting. In an address, add already means a second interview, so it is plus here.
  // ofLink(q): back again, { m, time }, from the parameters of an address (URLSearchParams), or null when they hold no plan. What this site
  // does not know is left out.
  var SHARED = { spec: 'spec', tools: 'tools', post: 'post', add: 'plus', more: 'more', norm: 'norm', drop: 'off', pin: 'pin', move: 'move' };
  function linkOf(m, time) {
    var q = new URLSearchParams();
    function set(k, v) { if (v) q.set(k, v); }
    m = whole(m); // another device does not know the own specialties of this one
    set('share', m.v); set('card', m.card); set('job', m.job); set('kind', m.kind); set('time', time);
    Object.keys(SHARED).forEach(function (f) { set(SHARED[f], m[f].join(' ')); });
    set('also', m.also.map(function (a) { return (a.card ? ['card', a.card, a.kind, a.job] : ['job', a.job, a.kind]).join(':'); }).join(' '));
    return q.toString();
  }
  function ofLink(q) {
    if (!q.get('share')) return null;
    function list(k) { return uniq(split(q.get(k))); }
    function known(l) { return function (id) { return l.some(function (x) { return x.id === id; }); }; }
    function interview(what, id, k) {
      var x = what === 'card' ? card(id) : what === 'job' && SM().job(id), y = {};
      y[what] = id; y.kind = kind(k) ? k : 'tech';
      return x ? y : null;
    }
    var m = interview('card', q.get('card')) || interview('job', q.get('job')) || {}, F = focus();
    m.kind = kind(q.get('kind')) ? q.get('kind') : m.card || m.job ? 'tech' : '';
    Object.keys(SHARED).forEach(function (f) { m[f] = list(SHARED[f]); });
    m.spec = m.spec.filter(known(F.specialties)); m.tools = m.tools.filter(known(F.tools));
    m.also = list('also').map(function (x) { var a = x.split(':'); return interview(a[0], a[1], a[2]) || interview('job', a[3], a[2]); }).filter(Boolean);
    m = choices(m);
    function there(id) { return !!SM().subject(topicIn(id)); }
    MINE.concat('post', 'pin').forEach(function (f) { m[f] = m[f].filter(there); });
    m.move = m.move.filter(function (y) { return there(noteOf(y).id); });
    return m.card || m.job || m.kind || m.also.length || JSON.stringify(standard(m)) !== JSON.stringify(m) ? { m: m, time: time(q.get('time')) ? q.get('time') : '1d' } : null;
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
  //   2 specialties   each one brings its topics forward. What only the others need goes to the extra sets, when both are roles in this job.
  //                   With two jobs in the plan, that is asked for each one: a topic stays when the other job asks about it and has no such choice.
  //                   A field of work, such as Healthcare, goes with every role: it only adds (field in data/focus.js).
  //                   An own specialty (owns) brings its specialties and tools, and what the owner had changed in it. These changes count more than
  //                   the tools that are not chosen, but a tool that the plan has itself counts more than they do.
  //   3 tools         the same, among the tools of one group: with AWS chosen, Azure is extra.
  //   4 the posting   what the employer card or a pasted posting names is not extra. In the order it counts double (worth in ask.js).
  //   5 the owner     pin, move: what has a place of its own is not extra. add, norm: as usual. more: forward, with all of its questions.
  //                   drop: off.
  // Nothing of this is saved. It is worked out from the choices each time, so a part that is taken away leaves nothing behind.
  function focus() { return window.FOCUS || { basics: {}, specialties: [], tools: [] }; }
  // levels(m): { of: { topic: { level, by, part } }, up: [{ by, ids }] }. of: the topics whose level a part changes: more, normal, extra or off,
  // and single questions, under the name that they have in the choices. part: its number in the order. up: what each part of the focus
  // brings, part by part. A later part may have given it another level.
  // by: { what: 'spec', 'tool', 'own', 'card' or 'me', id, name }. An entry that comes with an own specialty has the name of that one.
  var ME = { what: 'me' };
  // levelOf(L, question, topic): the level of a question. When its own level and that of its topic come from two parts, the later part
  // counts: a topic that the owner turns off is off as a whole. In one part, the word about the question itself counts.
  function levelOf(L, question, topic) {
    var a = at(L.of, question), b = at(L.of, topic), x = !a || (b && b.part > a.part) ? b : a;
    return x ? x.level : 'normal';
  }
  function at(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }
  // The topic of a name in data/focus.js: of a topic itself, or of a single question (window.PLACES in data/picks.js).
  function topicIn(id) { return !/#|^sec:/.test(id) ? id : (at(window.PLACES || {}, /#p-|^sec:/.test(id) ? id.replace(/^sec:/, '') : id.replace('#', '#t-')) || [])[1] || ''; }
  function levels(m) {
    var out = { of: {}, up: [] }, part = 0, F = focus(), basic = {}, rounds = roundsOf(m), names = named(m);
    // A technical round and a final loop ask about every topic of a focus. Another round has only its own ones: the parts of an online
    // test can follow the specialty, and a recruiter call is the same for all. A single question counts there when a report on that round names it.
    function asks(id) { return (rounds.length ? rounds : [{ job: '', kind: m.kind || 'tech' }]).some(function (r) { return split(PL().otherKinds).indexOf(r.kind) >= 0 || pool(r.job, r.kind).some(function (x) { return x.id === id; }) || reported(r, id); }); }
    function reported(r, id) {
      var by = (window.ASKED || {}).jobs || {}, ref = id.replace(/^sec:/, '');
      return /#|^sec:/.test(id) && (r.job ? [r.job] : Object.keys(by)).some(function (j) { return ((at(by, j) || {})[r.kind] || []).some(function (x) { return x[0] === ref; }); });
    }
    // wanted(ids): the topics of an entry that count in this plan. One with ? at the end is for the jobs that have it in one of their own rounds.
    function listed(id) { return rounds.some(function (r) { return PL().kinds.some(function (k) { return pool(r.job, k.id).some(function (x) { return x.id === id; }); }); }); }
    function wanted(ids) { return split(ids).filter(function (id) { return !/\?$/.test(id) || !rounds.length || listed(topicIn(id.slice(0, -1))); }).map(function (id) { return id.replace(/\?$/, ''); }).filter(asks); }
    function set(ids, level, by) { ids.forEach(function (id) { if (level !== 'extra' || !basic[id]) out.of[id] = { level: level, by: by, part: part }; }); }
    rounds.forEach(function (r) { split((F.basics[r.job] || {}).topics).forEach(function (id) { basic[id] = true; }); });
    // With two jobs or more: what each of them asks about itself.
    var asked = rounds.length < 2 ? [] : rounds.map(function (r) { var l = ranked(r.job, r.kind, r.text); return { round: r, ids: l.more.concat(l.less) }; });
    // pick(what, list, field, rival): the chosen entries of a list, by the plan or by an own specialty in it, and what the others lose, the
    // ones that were not chosen. rival(x, y, job): is x another choice than y, in this job?
    var own = owned(m);
    function has(m, field, x) { return m[field].indexOf(x.id) >= 0; }
    function pick(what, list, field, rival) {
      var mine = list.filter(function (x) { return has(m, field, x) || own.some(function (s) { return has(s, field, x); }); }), jobs = rounds.length ? rounds : [{ job: '' }];
      function by(x) { var s = has(m, field, x) ? null : own.filter(function (s) { return has(s, field, x); })[0]; return { what: what, id: (s || x).id, name: (s || x).name }; }
      // others: with the jobs of the plan in which another choice was made. stays(topic): another job asks about it, and has no such choice.
      var others = !mine.length ? [] : list.filter(function (x) { return mine.indexOf(x) < 0; }).map(function (x) {
        return { x: x, own: wanted(x.own), jobs: jobs.filter(function (r) { return mine.some(function (y) { return rival(x, y, r.job); }); }) };
      }).filter(function (o) { return o.jobs.length; });
      function stays(id) { return asked.some(function (a) { return a.ids.indexOf(topicIn(id)) >= 0 && !others.some(function (o) { return o.jobs.indexOf(a.round) >= 0 && o.own.indexOf(id) >= 0; }); }); }
      others.forEach(function (o) { set(o.own.filter(function (id) { return !stays(id); }), 'extra', by(o.x)); });
      mine.forEach(function (x) { var ids = wanted(x.up); set(ids, 'more', by(x)); out.up.push({ by: by(x), ids: ids }); });
      return mine;
    }
    function role(x, job) { return job in x.jobs && split(x.field).indexOf(job) < 0; }
    part++;
    pick('spec', F.specialties, 'spec', function (x, y, job) { return role(x, job) && role(y, job); });
    part++;
    var tools = pick('tool', F.tools, 'tools', function (x, y) { return !!x.group && x.group === y.group; });
    part++;
    own.forEach(function (s) { var by = { what: 'own', id: s.id, name: s.name }; set(s.add.concat(s.norm), 'normal', by); set(s.more, 'more', by); set(s.drop, 'off', by); });
    part++;
    if (own.length) tools.filter(function (x) { return has(m, 'tools', x); }).forEach(function (x) { set(wanted(x.up), 'more', { what: 'tool', id: x.id, name: x.name }); });
    part++;
    Object.keys(names).forEach(function (id) { if (out.of[id] && /extra|off/.test(out.of[id].level)) set([id], 'normal', { what: 'card', name: names[id] }); });
    part++;
    set(m.add.concat(m.norm), 'normal', ME); set(m.more, 'more', ME); set(m.drop, 'off', ME);
    m.pin.concat(m.move.map(function (y) { return noteOf(y).id; })).forEach(function (id) { if (m.drop.indexOf(id) < 0 && m.drop.indexOf(topicIn(id)) < 0 && /extra|off/.test(levelOf(out, id, topicIn(id)))) set([id], 'normal', ME); });
    return out;
  }
  // The interviews of a plan: [{ job, kind, card, text }]. text: what the posting of this one job names.
  function roundsOf(m) {
    return [m].concat(m.also).map(function (a) { var c = a.card ? card(a.card) : null, j = c ? c.job : a.job; return j && SM().job(j) ? { job: j, kind: kind(a.kind) ? a.kind : 'tech', card: c, text: a === m ? postingOf(m) : cardText(c && c.id) } : null; }).filter(Boolean);
  }
  // What the posting of the first interview names: the text of its employer card, or the topics of a posting that was pasted (m.post), in the
  // same form, so that both count in the same way.
  function postingOf(m) {
    var t = cardText(m.card);
    return m.post.length ? { first: t && t.first, market: t && t.market, study: ((t && t.study) || []).concat({ tier: 'more', ids: m.post }) } : t;
  }
  // The topics that the postings of a plan name: { topic: employer }, with '' as the employer of a posting that was pasted.
  function named(m) {
    var out = {}, l = roundsOf(m);
    function add(id, name) { if (!at(out, id)) out[id] = name; }
    l.forEach(function (r) { var from = r.text ? ranked(r.job, r.kind, r.text).from : {}; Object.keys(from).forEach(function (id) { if (from[id] === 'card') add(id, r.card ? r.card.employer : ''); }); });
    if (!l.length) m.post.filter(function (id) { return !m.kind || inKind('', m.kind, id); }).forEach(function (id) { add(id, ''); });
    return out;
  }
  // A free name like "ElevenLabs FDE" or "My mix 2".
  function freeName(base) { var all = mixes(), n = base, i = 2; while (all[n]) n = base + ' ' + i++; return n; }
  // renameIn(state, old, name): the saved plan old is called name from now on. Its name stands in the keys of what is kept per plan, in the
  // plans opened last, in the practices that were begun, with their addresses, and in the history.
  function renameIn(s, old, name) {
    var key = 'mix:' + old, to = 'mix:' + name, was = source({ mix: old }), now = source({ mix: name });
    function named(x) { if (x && x.mix === old) x.mix = name; }
    function href(h) { return String(h).replace(/([?&])(mix=[^&#]*)/g, function (all, sign, x) { return x === was ? sign + now : all; }); }
    PER_PLAN.forEach(function (f) { if (s[f] && s[f][key]) { s[f][to] = s[f][key]; delete s[f][key]; } });
    [s.planPick].concat(s.planRecent || []).forEach(named);
    Object.keys(s.flows || {}).forEach(function (id) {
      var f = s.flows[id];
      if (f.set) { named(f.set.o); if (f.set.plan === key) f.set.plan = to; }
      (f.steps || []).forEach(function (x) { x.href = href(x.href); });
    });
    Object.keys(s.runPlan || {}).forEach(function (r) { if (s.runPlan[r] === key) s.runPlan[r] = to; });
    if (s.home && s.home.href && href(s.home.href) !== s.home.href) { s.home.href = href(s.home.href); s.home.text = String(s.home.text).split(old).join(name); }
  }
  // Save a mix: m has its name and the fields of choices(). old: the name it had, if it is renamed.
  function saveMix(m, old) {
    P().update(function (s) {
      var all = s.mixes = s.mixes || {};
      if (old && old !== m.name) { delete all[old]; renameIn(s, old, m.name); }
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
  // The further interviews of a mix, each with its card (if it has one), its job family, its round, the text of its card, and its
  // place in m.also.
  function alsoOf(m) {
    return (m.also || []).map(function (a, i) {
      var c = a.card ? card(a.card) : null, J = SM().job(c ? c.job : a.job), K = kind(a.kind);
      return J && K ? { at: i, card: c, job: J, kind: K, text: c ? cardText(c.id) : null, key: (c ? 'card:' + c.id : 'job:' + J.id) + ':' + K.id } : null;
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

  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  // ------------------------------------------------------------ for the pages
  function source(o) { return o.mix ? 'mix=' + encodeURIComponent(o.mix) : o.card ? 'card=' + o.card : 'job=' + o.job; }
  // The part of an address that names a plan on another page.
  function ctx(o) { return '&' + source(o) + (o.mix ? '' : '&kind=' + o.kind) + '&time=' + o.time; }
  // The plan named in this page's address: card or job, kind and time, or a mix and time.
  function here() {
    var q = P().params, k = q.get('kind'), t = q.get('time'), c = q.get('card'), j = q.get('job'), x = q.get('mix');
    var o = { time: time(t) ? t : '1d' };
    if (q.get('share')) return null; // a link from another device: plan.html makes the plan first (ofLink)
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
  // The kind of plan that covers a round of a family (the first kind that lists it), for the links from a study sheet.
  function kindOf(fam, round) { return (PL().kinds.filter(function (k) { return split((PL().rounds[fam] || {})[k.id]).indexOf(round) >= 0; })[0] || kind('tech')).id; }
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
    kind: kind, time: time, card: card, cardText: cardText, cardFiles: cardFiles, jobOptions: jobOptions, sheets: sheets, ranked: ranked,
    ctx: ctx, here: here, key: key, ofKey: ofKey, done: done, tick: tick,
    kindOf: kindOf, last: last, recent: recent, remember: remember, name: name, split: split,
    clockOf: clockOf, typed: typed, over: over, fits: fits, interviewAt: interviewAt, startClock: startClock, setInterview: setInterview, takeAlong: takeAlong,
    mixes: mixes, choices: choices, noteOf: noteOf, standard: standard, linkOf: linkOf, ofLink: ofLink, owns: owns, owned: owned, saveOwn: saveOwn, nameOwn: nameOwn, dropOwn: dropOwn, uses: uses, whole: whole, roundsOf: function (m) { return roundsOf(choices(m)); }, postingOf: postingOf, levels: levels, levelOf: levelOf, named: named, MINE: MINE, mixOf: mixOf, freeName: freeName, saveMix: saveMix, dropMix: dropMix, mixRoles: mixRoles, homeJob: homeJob, alsoOf: alsoOf, turns: turns
  };
})();
