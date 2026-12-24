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

  // What is kept per plan (by key): ticks, the interview time, and how many questions a set has.
  var PER_PLAN = ['planDone', 'planAt', 'planMany'];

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
    clockOf: clockOf, over: over, interviewAt: interviewAt, startClock: startClock, setInterview: setInterview, PER_PLAN: PER_PLAN,
    mixes: mixes, choices: choices, roundsOf: roundsOf, levels: levels, levelOf: levelOf, named: named, MINE: MINE, mixOf: mixOf, freeName: freeName, saveMix: saveMix, dropMix: dropMix, mixRoles: mixRoles, homeJob: homeJob, alsoOf: alsoOf, turns: turns
  };
})();
