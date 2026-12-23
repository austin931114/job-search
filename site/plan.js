// The short plan for one interview that is 1 hour to 2 days away: timed blocks to do in order. It is made from data/plans.js
// (the kinds of round, the time model, which rounds each kind covers, the ranking), the study sheets (data/paths.js, read
// through map.js) and, for a job you applied to, its employer card (data/cards.js and data/card/<id>.js).
// prepare.html?card=..&kind=..&time=.. (or ?job=..) shows a plan, index.html picks one, subject.html and quiz.html lead back
// to it, and check-data.js builds every plan through this file too.
//
// A block is a few subjects: learn them (short answer first), take a quiz on them, then say the follow-ups out loud.
// The blocks are the same, in the same order, for every time left: a longer time only adds blocks at the end, so the first
// hour is the same in all four. That is also why a tick is saved per job and round, not per time left:
// state.planDone['card:<id>:<kind>', 'job:<id>:<kind>' or 'mix:<name>'][<block key>] = '2026-12-23'.
// Each subject is learned in one of two modes, quick review or deep dive (modeOf below), which sets how long it takes.
// A mix (state.mixes[name]) is a plan whose subjects the owner chose: it starts from a job family's round, an employer
// card or nothing, adds subjects and groups, drops others, and keeps a name. prepare.html?mix=<name>&time=.. opens it.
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

  // ------------------------------------------------------------ one plan
  // o: { card: id } or { job: family id }, with kind and time. The card's text (data/card/<id>.js) must be loaded first.
  function build(o) {
    var c = o.card ? card(o.card) : null, fam = c ? c.job : o.job, J = SM().job(fam), K = kind(o.kind) || kind('tech'), T = time(o.time) || time('1d');
    if (!J || !K || !T || (o.card && !c)) return null;
    var S = PL().set, text = c ? cardText(c.id) : null, r = ranked(fam, K.id, text), all = [];
    r.more.forEach(function (id) { all = all.concat(pieces(id, J.role)); });
    var learn = pack(all), next = 0, days = [], taken = {};
    var head = text ? { type: 'card', key: 'card', minutes: S.card } : { type: 'intro', key: 'intro', minutes: S.intro };
    function blockFits(room) { return next < learn.length && learn[next].minutes <= room; }
    function takeBlock(list) { var b = learn[next++]; b.pieces.forEach(function (p) { taken[pieceKey(p)] = true; }); list.push(b); return b; }
    // A day of blocks: breaks between them (a long one after every third), until study minutes (breaks not counted) reach day.
    // No break comes before the first block, so the first hour is the same as in the shorter plans.
    function day(list, endKey) {
      var study = list.reduce(function (a, b) { return a + b.minutes; }, 0), n = 0, room = S.day - S.review;
      while (blockFits(room - study)) {
        if (n) list.push(n % 3 === 0 ? { type: 'break', key: '', minutes: S.breakLong, long: true } : { type: 'break', key: '', minutes: S.breakShort });
        study += takeBlock(list).minutes; n++;
      }
      // Time left over and nothing more to learn: test yourself again on all of it (not on a day that has only tested so far).
      if (n && next >= learn.length && room - study >= S.second) { list.push({ type: 'break', key: '', minutes: S.breakShort }); list.push({ type: 'again', key: 'again:' + endKey, minutes: S.second }); }
      list.push({ type: 'break', key: '', minutes: S.breakShort });
      list.push({ type: 'review', key: 'review:' + endKey, minutes: S.review });
      return list;
    }
    if (T.id === '1h' || T.id === '4h') {
      // An hour has no break inside it. 4 hours have a short one between blocks.
      var list = [head], pause = T.id === '1h' ? 0 : S.breakShort, end = T.id === '1h' ? [{ type: 'before', key: 'before', minutes: S.before }] : [{ type: 'break', key: '', minutes: S.breakShort }, { type: 'review', key: 'review:1', minutes: S.reviewShort, short: true }, { type: 'before', key: 'before', minutes: S.before }];
      var room = T.study - head.minutes - end.reduce(function (a, b) { return a + b.minutes; }, 0), n = 0;
      while (blockFits(room - (n ? pause : 0))) {
        if (n && pause) { list.push({ type: 'break', key: '', minutes: pause }); room -= pause; }
        room -= takeBlock(list).minutes; n++;
      }
      // Time left, but not enough for the next block: the first subjects of that block that fit, as a smaller block, with a
      // shorter quiz and less to say if need be (at least 3 questions and 3 minutes).
      var gap = room - (n ? pause : 0), cut = [];
      if (n && next < learn.length && gap >= S.fill) learn[next].pieces.some(function (p) { if (shrink(size(cut.concat(p)), gap).minutes > gap) return true; cut.push(p); return false; });
      if (cut.length) {
        if (pause) list.push({ type: 'break', key: '', minutes: pause });
        cut.forEach(function (p) { taken[pieceKey(p)] = true; });
        list.push(shrink(size(cut), gap));
      }
      if (T.id === '1h' && !n && learn.length) takeBlock(list); // never a plan without one block, even if it runs over
      days.push({ n: 1, blocks: list.concat(end) });
    } else {
      days.push({ n: 1, blocks: day([head], '1') });
      if (T.days > 1) days.push({ n: 2, blocks: day([{ type: 'second', key: 'second', minutes: S.second }], '2') });
      days.push({ n: 0, morning: true, blocks: [{ type: 'morning', key: 'morning', minutes: S.morning }] });
    }
    // Number the blocks, and give every review the subjects learned before it.
    var num = 0, sofar = [], dayOf = [];
    days.forEach(function (d) {
      var today = [];
      d.blocks.forEach(function (b) {
        if (b.type !== 'break') b.num = ++num;
        if (b.type === 'learn') { today = today.concat(b.subjects); sofar = sofar.concat(b.subjects); }
        if (b.type === 'review' || b.type === 'again') b.subjects = uniq(b.type === 'again' ? sofar : today);
        if (b.type === 'second') b.subjects = uniq(dayOf[1] || []);
        if (b.type === 'morning') b.subjects = uniq(sofar);
      });
      dayOf[d.n] = today;
    });
    var used = r.more.filter(function (id) { return all.some(function (p) { return p.id === id && taken[pieceKey(p)]; }); });
    var part = used.filter(function (id) { return all.some(function (p) { return p.id === id && !taken[pieceKey(p)]; }); });
    var blocks = [].concat.apply([], days.map(function (d) { return d.blocks; }));
    return {
      card: c, text: text, job: J, kind: K, time: T, days: days, blocks: blocks, from: r.from,
      more: r.more, used: used, part: part, left: r.more.filter(function (id) { return used.indexOf(id) < 0 && pieces(id, J.role).length; }),
      empty: r.more.filter(function (id) { return !pieces(id, J.role).length; }), less: r.less,
      study: blocks.filter(function (b) { return b.type !== 'break'; }).reduce(function (a, b) { return a + b.minutes; }, 0),
      breaks: blocks.filter(function (b) { return b.type === 'break'; }).reduce(function (a, b) { return a + b.minutes; }, 0),
      allMore: learn.reduce(function (a, b) { return a + b.minutes; }, 0)
    };
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  // ------------------------------------------------------------ for the pages
  function P() { return window.Prep; }
  function source(o) { return o.card ? 'card=' + o.card : 'job=' + o.job; }
  // The address of a plan, and the part of an address that names it on another page (b: the block).
  function href(o, hash) { return P().href('prepare.html' + (hash || ''), source(o) + '&kind=' + o.kind + '&time=' + o.time, o.role); }
  function ctx(o, b) { return '&' + source(o) + '&kind=' + o.kind + '&time=' + o.time + (b ? '&b=' + b : ''); }
  // The plan named in this page's address: card or job, kind and time (b: the block, part: the part of a subject).
  function here() {
    var q = P().params, k = q.get('kind'), t = q.get('time'), c = q.get('card'), j = q.get('job');
    if (!k || !kind(k) || (!c && !j)) return null;
    var o = { kind: k, time: time(t) ? t : '1d', b: Number(q.get('b')) || 0, part: Number(q.get('part')) || 0 };
    if (c) { if (!card(c)) return null; o.card = c; o.job = card(c).job; } else { if (!SM().job(j)) return null; o.job = j; }
    o.role = (SM().job(o.job) || {}).role;
    return o;
  }
  // The kind of plan that covers a round of a family (the first kind that lists it), for the links from a study sheet.
  function kindOf(fam, round) { return (PL().kinds.filter(function (k) { return split((PL().rounds[fam] || {})[k.id]).indexOf(round) >= 0; })[0] || kind('tech')).id; }
  // The steps of block b: a piece of a subject to learn, a quiz on some subjects (n questions), or these question ids again.
  function stepHref(o, b, p, hash) { return P().href('subject.html' + (hash || ''), 'id=' + p.id + ctx(o, b.num) + (p.of > 1 ? '&part=' + p.part : ''), o.role); }
  function quizHref(o, b, ids, n) { return P().href('quiz.html', 'subjects=' + ids.join(',') + '&count=' + n + '&start=1' + ctx(o, b.num), o.role); }
  function redoHref(o, b, qids) { return P().href('quiz.html', 'ids=' + qids.join(',') + '&start=1' + ctx(o, b.num), o.role); }
  // The block with this number in a plan, and what comes after a piece of it: the next piece, or else the block's quiz.
  function block(plan, num) { return plan.blocks.filter(function (b) { return b.num === num; })[0] || null; }
  function after(o, plan, num, id, part) {
    var b = block(plan, num), ps = (b && b.pieces) || [], i = -1;
    ps.forEach(function (p, n) { if (p.id === id && (p.of < 2 || p.part === (part || 1))) i = n; });
    if (i < 0) return null;
    if (i + 1 < ps.length) return { href: stepHref(o, b, ps[i + 1]), text: 'Next: ' + SM().subject(ps[i + 1].id).name, at: i + 1, of: ps.length };
    if (b.quizN) return { href: quizHref(o, b, b.subjects, b.quizN), text: 'Next: the quiz on this block', at: i + 1, of: ps.length };
    return { href: href(o, '#b-' + num), text: 'Back to my plan', at: i + 1, of: ps.length };
  }
  function key(o) { return (o.card ? 'card:' + o.card : 'job:' + o.job) + ':' + o.kind; }
  function done(o, k) { return ((P().load().planDone || {})[key(o)] || {})[k] || ''; }
  function tick(o, k, on) {
    P().update(function (s) {
      var all = s.planDone = s.planDone || {}, m = all[key(o)] = all[key(o)] || {};
      if (on) m[k] = P().today(); else delete m[k];
    });
  }
  // The last plan opened: the start page offers it again.
  function last() { return P().load().planPick || null; }
  function remember(o) { P().update(function (s) { s.planPick = { card: o.card || '', job: o.card ? '' : o.job, kind: o.kind, time: o.time }; }); }
  function name(o) {
    var c = o.card && card(o.card), j = SM().job(o.job), k = kind(o.kind), t = time(o.time);
    return (c ? c.employer + ', ' + c.title : j ? j.name : '') + ': ' + (k ? k.name.toLowerCase() : '') + ', ' + (t ? t.name : '');
  }
  // Quiz questions of these subjects that were last answered wrong (or with "I'm guessing"), from the answer log and the
  // older counts. cb(ids, answered): answered is how many of their questions have an answer at all.
  function missed(subjects, cb) {
    var want = {}, last = {}, st = (P().load().qstats) || {};
    subjects.forEach(function (id) { split(SM().picks(id).q).forEach(function (q) { want[q] = true; }); });
    P().answers(function (log) {
      log.forEach(function (e) { if (e.kind === 'quiz' && !e.repeat && want[e.id]) last[e.id] = e; });
      Object.keys(want).forEach(function (q) { if (!last[q] && st[q]) last[q] = { ok: st[q].last !== 0 }; });
      var ids = Object.keys(last).filter(function (q) { return !last[q].ok || last[q].guess; });
      cb(ids, Object.keys(last).length);
    });
  }

  window.StudyPlan = {
    kind: kind, time: time, card: card, cardText: cardText, cardFile: cardFile, sheets: sheets, pool: pool, inKind: inKind, ranked: ranked,
    itemsOf: itemsOf, parts: parts, pieces: pieces, pack: pack, build: build, href: href, ctx: ctx, here: here, key: key, done: done, tick: tick,
    kindOf: kindOf, stepHref: stepHref, quizHref: quizHref, redoHref: redoHref, block: block, after: after, last: last, remember: remember, name: name, missed: missed, split: split
  };
})();
