// The search on every page: window.SiteSearch. nav() in common.js puts the field into the top bar and loads this file. The index,
// data/search.js, loads at the first focus. tools/build-search.js writes it, and holds the lists of short forms to extend.
//
//   SiteSearch.mount(element, options)  a large search field with the same results under it
//     kinds       the groups to search, such as ['topics'] or ['jobs']: questions, topics, jobs, words, tasks. Without it, all.
//     pick(r)     gets the choice, and nothing opens. r: { kind, id, title, line, href }, and by kind: ref, topic and also (questions),
//                 topic (topics), card or job (jobs), word (words), task (tasks)
//     inline      the results push the page down instead of covering it
//     full        the group that is shown in full, not only its first 6 results
//     shown       shown(text, found, full) is called after each change of the text
//     placeholder, label, value
//     Returns { input, set(text), clear(), focus() }.
//   SiteSearch.find(text, { kinds, max, full })  the results without a page: { text, groups: [{ kind, name, total, list }], near: [topics] }
//   SiteSearch.load(cb)  loads the index, then cb(true), or cb(false) when it did not load
(function () {
  'use strict';
  // The groups in their usual order: the key, the name on screen, one and many of them.
  var KINDS = [['questions', 'Questions', 'question', 'questions'], ['topics', 'Topics', 'topic', 'topics'], ['jobs', 'Employers and jobs', 'job', 'employers and jobs'], ['words', 'Words', 'word', 'words'], ['tasks', 'Tasks', 'task', 'tasks']];
  // The kinds of tasks, with the names of practice.html (practice.js KINDS) and case.html (Ask.KINDS).
  var TASK = { fault: 'Find the cause', role: 'Role play', design: 'Design a solution', self: 'Config files and scripts', script: 'Scripts and commands', sql: 'SQL queries', mc: 'Read and decide', debug: 'Read and decide', write: 'Emails and ticket replies', judge: 'Pick the best answer', 'case': 'Business case', calc: 'Work out the numbers', rank: 'Put the steps in order' };
  var FREQ = ['', 'Asked sometimes', 'Asked often', 'Asked very often'];
  function P() { return window.Prep; }
  function split(s) { return (s || '').split(/\s+/).filter(Boolean); }

  // ------------------------------------------------------------ words
  // Words that say nothing about the topic. They count only when a search has no other word, and in whole phrases.
  var STOP = {}, BASE = Object.create(null);
  split('a an the and or but if then than that this these those there here is are was were be been being am to of in on at by for from with without into onto as it its their his her your you they them we our us not no nor so such can cant could should would may might must will wont shall cannot do dont does doesnt did didnt done has have had which who whom whose what when where why how i im me my he she one just very also about up out off some any all each more most other only own same too yes get got between something anything everything nothing someone anyone everyone myself yourself yourselves itself themselves ourselves').forEach(function (w) { STOP[w] = true; });
  // Words of any interview question. They bring nothing by themselves, only a better place among equal results.
  var SOFT = {};
  split('interview question answer explain describe difference example handle multiple several many different big biggest good best new way thing tell give use used using make made need want know time work working job team company approach experience skill greatest important common typical familiar previous past position prepare prep preparation tip advice overview tutorial junior senior level').forEach(function (w) { SOFT[w] = SOFT[stem(w)] = true; });
  function words(text) {
    text = String(text || '').toLowerCase();
    if (/[^\x00-\x7f]/.test(text)) text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'");
    if (text.indexOf("'") >= 0) text = text.replace(/'(s|re|ve|ll|d|m)\b/g, '').replace(/'/g, '');
    return text.match(/[a-z0-9+#]+/g) || [];
  }
  // The base of a word, so that plural and singular, and "cache" and "caching", are the same.
  function stem(w) { return BASE[w] || (BASE[w] = base(w)); }
  function base(w) {
    if (w.length < 4 || /\d/.test(w) || w === 'cors' || w === 'https') return w;
    function sound(s) { return s.length > 2 && /[aeiouy]/.test(s); }
    if (/ies$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'y'; else if (/(ss|x|ch|sh|zz)es$/.test(w)) w = w.slice(0, -2); else if (/[^sui]s$/.test(w)) w = w.slice(0, -1);
    if (/ing$/.test(w) && sound(w.slice(0, -3))) w = w.slice(0, -3); else if (/[^e]ed$/.test(w) && sound(w.slice(0, -2))) w = w.slice(0, -2);
    if (w.length > 3 && /([bdfgkmnprt])\1$/.test(w)) w = w.slice(0, -1);
    if (w.length > 9 && /ment$/.test(w)) w = w.slice(0, -4); else if (w.length > 8 && /ation$/.test(w)) w = w.slice(0, -3);
    return w.length > 4 && /e$/.test(w) ? w.slice(0, -1) : w;
  }
  // The words of a text of the index. A name such as AccessDenied counts as one word, and as its parts.
  function stems(text) {
    text = String(text || '');
    if (/[a-z][A-Z]/.test(text)) text = text.replace(/[A-Za-z]+/g, function (x) { return /[a-z][A-Z]/.test(x) ? x + ' ' + x.replace(/([a-z])([A-Z])/g, '$1 $2') : x; });
    return words(text).filter(function (w) { return !STOP[w]; }).map(stem);
  }

  // ------------------------------------------------------------ the index
  // How much a word counts, by where it stands.
  var OWN = 10, ALSO = 8.5, TITLE = 8, TOPIC = 5, POINT = 3, SHORT = 2;
  var IX = null, CODES = '';
  for (var c = 33; c < 127; c++) if ('\\`$'.indexOf(String.fromCharCode(c)) < 0) CODES += String.fromCharCode(c);
  // Numbers as letters: below 63 one letter, else two.
  function pack(n) { return n < 63 ? CODES.charAt(n) : CODES.charAt(63 + Math.floor((n - 63) / 91)) + CODES.charAt((n - 63) % 91); }
  function unpack(s) {
    var out = [], i = 0, a;
    while (i < s.length) { a = CODES.indexOf(s.charAt(i++)); out.push(a < 63 ? a : 63 + (a - 63) * 91 + CODES.indexOf(s.charAt(i++))); }
    return out;
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function index() {
    if (IX && IX.from === window.SEARCH) return IX;
    var S = window.SEARCH, dict = S.dict.split('|'), docs = [], post = Object.create(null), at = {};
    function rows(s) { return s ? s.split('\n').map(function (l) { return l.split('\t'); }) : []; }
    function text(s) { return s.replace(/[\u00c0-\u058f]/g, function (x) { return dict[x.charCodeAt(0) - 192]; }); }
    function put(w, d, g) { var p = post[w] || (post[w] = { d: [], g: [] }); p.d.push(d); p.g.push(g); }
    function doc(kind, own, x) { x.kind = kind; x.own = own; x.at = docs.length; docs.push(x); add(own, OWN); return x; }
    function add(s, g, x) { var d = x ? x.at : docs.length - 1; stems(s).forEach(function (w) { put(w, d, g); }); }
    var groups = S.groups.split('\n'), refs = {}, topics = rows(S.topics).map(function (r) { return refs[r[0]] = { id: r[0], name: text(r[1]), group: groups[r[2]], typed: [], n: 0 }; });
    var files = split(S.files), jobs = {};
    // What people type (MEANT in tools/build-search.js), for topics now and for questions at the end.
    // turn: the place of the topic or question in its line, because the best one stands first.
    function typed(questions) { rows(S.meant).forEach(function (r) { split(r[1]).forEach(function (id, turn) { var x = refs[id], l = r[0].split(', '); if (!x || !x.ref === questions) return; x.typed = (x.typed || []).concat(l); x.turns = (x.turns || []).concat(l.map(function () { return Math.min(turn, 4); })); if (questions) add(l.join(' '), ALSO, x); }); }); }
    typed(false);
    // Questions first: the lists of words in S.deep count from the first one.
    rows(S.questions).forEach(function (r) { var t = topics[r[1]], n = r[2].split(','); t.n++; refs[r[0]] = doc('questions', text(r[3]), { id: r[0], ref: r[0], t: t, n: Number(n[0]) || 0, freq: Number(n[1]) || 0, also: [] }); add(t.name + ' ' + t.typed.join(' '), TOPIC); });
    // Other wordings of a question, as reports have them.
    rows(S.also).forEach(function (r) { var x = docs[r[0]]; r.slice(1).forEach(function (a) { a = text(a); x.also.push(a); add(a, ALSO, x); }); });
    [['deepTitle', TITLE], ['deepPoint', POINT], ['deepShort', SHORT]].forEach(function (l) {
      split(S[l[0]]).forEach(function (x, i, all) { if (i % 2) { var d = -1; unpack(x).forEach(function (n) { d += n + 1; put(all[i - 1], d, l[1]); }); } });
    });
    rows(S.more).forEach(function (r) { var t = topics[r[1]]; doc('questions', text(r[2]), { id: r[0] + ':' + r[1] + ':' + r[2], more: r[0], t: t, n: -1, check: text(r[3] || '') }); add(t.name + ' ' + t.typed.join(' '), TOPIC - 1); });
    topics.forEach(function (t) { t.at = docs.length; doc('topics', t.name, { id: t.id, t: t, typed: t.typed, turns: t.turns, n: t.n }); add(t.typed.join(' '), ALSO); add(t.group, TOPIC); });
    typed(true);
    rows(S.jobs).forEach(function (r) { jobs[r[0]] = r; doc('jobs', r[1], { id: r[0], job: r[0], role: r[4], also: r[2] + ', ' + r[3], line: r[3], rx: new RegExp(r[5], 'i'), n: 0 }); add(r[2] + ' ' + r[3] + ' ' + r[0], ALSO); });
    rows(S.cards).forEach(function (r) { var j = jobs[r[3]] || []; doc('jobs', r[1] + ': ' + r[2], { id: r[0], card: r[0], job: r[3], role: j[4], employer: r[1], also: r[1], line: j[1] || '', n: 0 }); add(j[1] || '', TOPIC); });
    rows(S.words).forEach(function (r) { r[1] = text(r[1]); doc('words', r[1], { id: r[0] || slug(r[1]), full: text(r[2]), t: topics[r[4]], file: files[r[5]], mean: r[6], text: text, n: 0 }); add(text(r[2]) + ' ' + r[3], ALSO); });
    rows(S.tasks).forEach(function (r) { var t = topics[r[1]]; doc('tasks', text(r[3]), { id: r[0], t: t, type: r[2], says: text(r[4] || ''), n: 0 }); if (r[4]) add(text(r[4]), TITLE); if (t) add(t.name + ' ' + t.typed.join(' '), TOPIC - 1); });
    // Words that mean the same: each way to say it finds the others. A way is a list of word stems.
    function same(l) {
      var ways = l.map(function (x) { return words(x).map(stem); });
      ways.forEach(function (w) { var k = w[0]; (at[k] = at[k] || []).push({ way: w, all: ways }); });
    }
    S.same.split('\n').forEach(function (l) { same(l.split('|')); });
    // A short form and its full name, from the list of words.
    docs.forEach(function (x) { if (x.kind === 'words' && x.full && /^[A-Z0-9][A-Za-z0-9]{1,5}$/.test(x.own)) same([x.own, x.full]); });
    var list = Object.keys(post);
    IX = { from: S, docs: docs, post: post, list: list, same: at, rounds: rows(S.rounds), n: docs.length, known: Object.create(null) };
    return IX;
  }

  // ------------------------------------------------------------ what a typed word can stand for
  // One typing mistake: a letter too many, too few, wrong, or two letters swapped. open: b may go on after a (still typing).
  function near(a, b, open) {
    var la = a.length, lb = b.length, i = 0;
    if (lb < la - 1 || (!open && lb > la + 1)) return false;
    while (i < la && i < lb && a.charCodeAt(i) === b.charCodeAt(i)) i++;
    return rest(a, i + 1, b, i + 1, open) || rest(a, i + 1, b, i, open) || rest(a, i, b, i + 1, open) || (a.charCodeAt(i) === b.charCodeAt(i + 1) && a.charCodeAt(i + 1) === b.charCodeAt(i) && rest(a, i + 2, b, i + 2, open));
  }
  // Is a from x on the same as b from y on?
  function rest(a, x, b, y, open) {
    var la = a.length, left = b.length - y - (la - x);
    if (open ? left < 0 : left !== 0) return false;
    while (x < la) if (a.charCodeAt(x++) !== b.charCodeAt(y++)) return false;
    return true;
  }
  // The words of the index for one typed word: { stem: how well it fits, 0 to 1 }. last: the word is still being typed.
  function match(w, last) {
    var I = index(), had = I.known[w + (last ? '*' : '')], s = stem(w), out = {}, any = false;
    if (had) return had;
    I.known[w + (last ? '*' : '')] = out;
    function hit(x, q) { if (!(out[x] >= q)) out[x] = q; any = true; }
    if (I.post[s]) hit(s, 1);
    var exact = any;
    if (last || !exact) I.list.forEach(function (x) { if (x !== s && x.length > w.length - 1 && (x.indexOf(w) === 0 || x.indexOf(s) === 0 && s.length > 4)) hit(x, (0.55 + 0.35 * s.length / x.length) * (exact ? 0.6 : 1)); });
    // Not in any text: one typing mistake, or a longer form of a word that is there.
    if (!exact && w.length > 4) I.list.forEach(function (x) { if (x.length > 3 && (near(s, x, false) || near(w, x, false))) hit(x, 0.75); else if (x.length > 3 && s.indexOf(x) === 0 && s.length - x.length < 4) hit(x, 0.5); });
    if (!any && w.length > 4 && last) I.list.forEach(function (x) { if (x.length > 4 && near(s, x, true)) hit(x, 0.6); });
    if (!any && w.length > 2) I.list.forEach(function (x) { if (x.indexOf(s) > 0) hit(x, 0.45); });
    return out;
  }
  function sorted(l) { return l.slice().sort().join(' '); }
  // The known phrases that start at word i of the search, with their words in any order: "join sql" is "sql join".
  function ways(st, i) {
    var I = index(), out = [];
    st.slice(i, i + 5).forEach(function (w, j, l) { if (l.indexOf(w) === j) (I.same[w] || []).forEach(function (g) { var n = g.way.length; if (n > j && n <= st.length - i && (g.key || (g.key = sorted(g.way))) === sorted(st.slice(i, i + n))) out.push(g); }); });
    return out;
  }
  // The search text as slots. Each slot is one idea, with the ways to say it: a way is a list of words that must all be there.
  function parse(text) {
    var I = index(), raw = words(text), open = /[a-z0-9+#]$/i.test(text), slots = [], i = 0, st = raw.map(stem);
    while (i < raw.length) {
      var best = null;
      ways(st, i).forEach(function (g) { if (!best || g.way.length > best.way.length) best = g; });
      // Two words that the texts write as one, such as "front end", and one that they write as two, such as "datacenter".
      var one = !best && i + 1 < raw.length && raw[i] + raw[i + 1], two = best || one ? null : parts(raw[i]);
      if (one && (one.length < 5 || STOP[one] || !I.post[stem(one)])) one = '';
      if (!best && !one && (STOP[raw[i]] || raw[i].length < 2)) { i++; continue; }
      // The last word may go on, but not the last word of a phrase that is known.
      var len = best ? best.way.length : one ? 2 : 1, said = [[]];
      for (var j = 0; j < len; j++) if (!STOP[raw[i + j]]) said[0].push(match(raw[i + j], open && i + j === raw.length - 1 && !(best && len > 1)));
      if (!said[0].length) said = [];
      if (best) ways(st, i).forEach(function (g) {
        if (g.key !== best.key) return;
        g.all.forEach(function (w) {
          var l = w.filter(function (x) { return !STOP[x]; });
          if (w !== g.way && l.length) said.push(l.map(function (x) { var o = {}; o[x] = 0.85; return o; }));
        });
      });
      if (one || two) said.push((two || [stem(one)]).map(function (x) { var o = {}; o[x] = 0.95; return o; }));
      slots.push({ ways: said, soft: len === 1 && !!SOFT[raw[i]] });
      i += len;
    }
    return slots;
  }
  // The two words of one that hardly any text holds as it is.
  function parts(w) {
    var I = index(), had = I.post[stem(w)], best = null, few = 0;
    if (w.length < 7 || (had && had.d.length > 4)) return null;
    for (var i = 3; i < w.length - 2; i++) {
      var a = w.slice(0, i), b = w.slice(i), p = I.post[stem(a)], q = I.post[stem(b)], n = p && q && !STOP[a] && !STOP[b] ? Math.min(p.d.length, q.d.length) : 0;
      if (n > few) { few = n; best = [stem(a), stem(b)]; }
    }
    return few > 4 ? best : null;
  }

  // ------------------------------------------------------------ the search
  // For each document: how well it fits. All words in its own name or question give about 1, a match in the key points 0.3.
  // cover: the part of the search that it holds anywhere, and own: in its own name or question.
  function scores(slots) {
    var I = index(), n = I.n, sum = new Float32Array(n), cover = new Float32Array(n), own = new Float32Array(n), mark = new Uint8Array(n), total = 0, seen = {}, all = slots.every(function (s) { return s.soft; });
    slots.forEach(function (s, at) {
      var best = new Float32Array(n), df = 0, d;
      s.ways.forEach(function (way, typed) {
        var low = null;
        way.forEach(function (ws) {
          var one = new Float32Array(n);
          Object.keys(ws).forEach(function (w) {
            var p = I.post[w];
            if (!typed || way.length < 2) seen[w] = true;
            // A word that also stands in the name of the topic counts a little more.
            if (p) for (var i = 0; i < p.d.length; i++) { var v = p.g[i] * ws[w], d = p.d[i], had = one[d]; one[d] = !had ? v : v > had ? v + had * 0.2 : had + v * 0.2; if (p.g[i] === OWN) mark[d] = at + 1; }
          });
          if (!low) low = one; else for (var k = 0; k < n; k++) low[k] = Math.min(low[k], one[k]);
        });
        for (var k = 0; k < n; k++) if (low && low[k] > best[k]) best[k] = low[k];
      });
      for (d = 0; d < n; d++) if (best[d]) df++;
      if (!df) return; // a word that stands nowhere says nothing
      s.weight = 0.4 + 0.6 * Math.log((n + 1) / (df + 1)) / Math.log(n + 1);
      var soft = s.soft && !all;
      if (!soft) total += s.weight;
      for (d = 0; d < n; d++) if (best[d]) { sum[d] += best[d] * s.weight * (soft ? 0.15 : 1); if (!soft) { cover[d] += s.weight; if (mark[d] === at + 1) own[d] += s.weight; } }
    });
    return { sum: sum, cover: cover, own: own, total: total || 1, seen: seen };
  }
  function norm(x) { return x.norm || (x.norm = ' ' + words(x.own).join(' ') + ' '); }
  function find(text, o) {
    o = o || {};
    var I = index(), out = { text: text, groups: [], near: [], seen: {} }, raw = words(text), max = o.max || 6;
    if (raw.join('').length < 2) return out;
    var slots = parse(text), S = scores(slots), phrase = ' ' + raw.join(' ') + ' ', turned = raw.length === 2 ? ' ' + raw[1] + ' ' + raw[0] + ' ' : phrase, by = {}, me = idea(raw), meant = {}, most = 0;
    out.seen = S.seen;
    I.docs.forEach(function (x, d) {
      if (o.kinds && o.kinds.indexOf(x.kind) < 0) return;
      if (x.typed && x.typed.length) { var m = says(x, me); if (m.is) meant[d] = m; }
      if (S.cover[d] > most) most = S.cover[d];
    });
    // No text holds most of the words: then the ones that hold the most of them.
    var least = Math.min(0.55, most / S.total * 0.85);
    // A known question of small words only, such as "tell me about yourself": nothing else that has these small words.
    var known = !me.hard && Object.keys(meant).length > 0;
    if (known) out.seen = {};
    I.docs.forEach(function (x, d) {
      if (o.kinds && o.kinds.indexOf(x.kind) < 0) return;
      var cover = S.cover[d] / S.total, f = S.sum[d] / S.total / OWN, is = meant[d] ? meant[d].is : 0, rule = !!x.rx && x.rx.test(text);
      // Nothing but small words, such as "why do you": the ones that start with them, then the ones that hold them.
      if (!slots.length) { var at = norm(x).indexOf(phrase.slice(0, -1)); cover = at < 0 ? 0 : 1; f = at ? 0.8 : 1; }
      if (rule) { f = Math.max(f, 1); cover = 1; }
      // The questions of a topic that the search means.
      if (x.ref && meant[x.t.at]) { f = Math.max(f, 0.9) + 0.4; cover = 1; }
      if (known && !is && !(x.ref && meant[x.t.at]) && norm(x).indexOf(phrase) < 0) return;
      if (is) cover = 1;
      if (!is && (!f || cover < least || cover < 0.3)) return;
      if (cover > 0.99) {
        var name = norm(x);
        // The same words next to each other, or a name with few other words, fit better.
        if (raw.length > 1 && (name.indexOf(phrase) >= 0 || name.indexOf(turned) >= 0)) f += name.indexOf(phrase) === 0 || name.indexOf(turned) === 0 ? 0.5 : 0.4;
        else if (raw.length > 1 && x.also && x.kind === 'questions' && x.also.some(function (a) { var t = ' ' + words(a).join(' ') + ' '; return t.indexOf(phrase) >= 0 || t.indexOf(turned) >= 0; })) f += 0.3;
        f += 0.3 * S.own[d] / S.total * raw.length / Math.max(raw.length, split(name).length);
      }
      if (cover > 0.99) is = Math.max(is, exact(x, raw));
      if (is) f = Math.max(f, 1) + 0.25 * is - (meant[d] ? 0.1 * meant[d].turn : 0);
      f *= cover * cover;
      (by[x.kind] = by[x.kind] || []).push({ x: x, f: f, cover: cover, is: is, rule: rule, own: S.own[d] / S.total > 0.99, named: is || S.own[d] / S.total > 0.99 });
    });
    KINDS.forEach(function (k, order) {
      var l = by[k[0]];
      if (!l) return;
      // Equal fits, to the nearest tenth, go by how often the question is asked.
      // The rule of a job for titles (match in data/paths.js) counts more than words that only look alike: "Site Engineer" is not
      // "Site Reliability Engineer".
      l.forEach(function (r) { r.level = Math.round((r.f + (r.rule ? 0.4 : 0)) * 10); });
      l.sort(function (a, b) { return b.level - a.level || (b.x.freq || 0) - (a.x.freq || 0) || b.x.n - a.x.n || b.f - a.f; });
      // Rows that look the same stand only once. For a question its words are enough, whatever the topic.
      var first = l[0], same = {}, keep = l.filter(function (r) {
        var x = r.x, look = norm(x) + (x.kind === 'questions' ? '' : x.kind === 'tasks' ? x.type + (x.t ? x.t.id : '') : x.kind === 'words' ? x.full + x.mean : x.id);
        return r.cover > first.cover - 0.15 && r.f > first.f * (first.is > 1 && k[0] === 'topics' ? 0.5 : 0.3) && !same[look] && (same[look] = true);
      });
      // The best group first: a topic, an employer or a task by its name, then topics that hold all the words in their names (at
      // most 4 of them, so that the questions stay in sight), then questions that hold the words themselves.
      var q = k[0] === 'questions', topic = k[0] === 'topics' && first.named;
      var rank = first.is > 1 && k[0] !== 'words' ? 4 : topic ? 3.5 : first.is && k[0] === 'jobs' ? 3.2 : q && first.f > 0.75 ? 3 : first.is ? 2.5 : Math.min(first.f, 1.4) * (q ? 1.5 : 1.3);
      out.groups.push({ kind: k[0], name: k[1], one: k[2], many: k[3], total: keep.length, order: order, rank: rank, cover: first.cover, list: keep.slice(0, o.full === k[0] ? 200 : topic && !o.kinds ? Math.min(max, 4) : max).map(function (r) { return result(r.x, meant[r.x.at] && !r.own ? told(r.x) : S.seen); }) });
    });
    // A question that holds all the words comes before a word of the list of words. When its answer holds them, and not the
    // question, two of them are enough, so that the word stays in sight.
    var q = out.groups.filter(function (g) { return g.kind === 'questions' && g.cover > 0.99; })[0], w = out.groups.filter(function (g) { return g.kind === 'words'; })[0];
    if (q && w && q.rank < w.rank) { q.rank = w.rank + 0.01; if (o.full !== 'questions') q.list = q.list.slice(0, 2); }
    // A group that fits much worse than the best one, and does not hold all the words, says nothing.
    var top = Math.max.apply(null, out.groups.map(function (g) { return g.rank; }));
    out.groups = out.groups.filter(function (g) { return g.rank > top * 0.25 || g.cover > 0.99; }).sort(function (a, b) { return b.rank - a.rank || a.order - b.order; });
    // Only words or tasks: their topics too, so that there is always a way to the questions.
    var has = {}, ids = [];
    out.groups.forEach(function (g) { has[g.kind] = true; g.list.forEach(function (r) { if (r.topic && ids.indexOf(r.topic) < 0) ids.push(r.topic); }); });
    if (ids.length && !has.questions && !has.topics && !o.kinds) out.groups.push({ kind: 'topics', name: KINDS[1][1], one: KINDS[1][2], many: KINDS[1][3], total: Math.min(3, ids.length), order: 1, rank: 0, cover: 0, list: I.docs.filter(function (x) { return x.kind === 'topics' && ids.slice(0, 3).indexOf(x.id) >= 0; }).map(function (x) { return result(x); }) });
    if (!out.groups.length) out.near = nearest(raw);
    return out;
  }
  // Is the search text the name of this result, in any order of its words? 2: the whole name. 1: the first words of the name of an employer or a job. 0: no.
  function exact(x, raw) {
    if (x.kind === 'questions') return 0;
    if (!x.names) x.names = [x.own].concat(x.employer ? [x.employer] : x.kind === 'jobs' ? x.also.split(', ') : x.kind === 'words' && x.full ? [x.full] : []).map(plain);
    var p = plain(raw.join(' '));
    if (x.names.indexOf(p) >= 0 || raw.join('-') === x.id || (raw.length > 1 && x.names.some(function (n) { return n.length === p.length && sorted(n.split(' ')) === sorted(p.split(' ')); }))) return 2;
    if (x.employer) return (x.names[1] + ' ').indexOf(p + ' ') === 0 ? 2 : 0;
    return x.kind === 'jobs' && x.names.some(function (n) { return raw.length > 1 ? n.indexOf(p) === 0 : (n + ' ').indexOf(p + ' ') === 0; }) ? 1 : 0;
  }
  function plain(text) { return words(text).map(stem).join(' '); }
  // The words that matter in what somebody types. Without any, such as in "why do you want to work here": the soft ones and "why".
  function idea(list) {
    var hard = list.filter(function (w) { return !STOP[w] && !SOFT[w]; }), l = hard.length ? hard : list.filter(function (w) { return SOFT[w] || /^(why|what|how|where|when|who|us)$/.test(w); }), out = {};
    l.forEach(function (w) { out[stem(w)] = true; });
    return { hard: hard.length, list: Object.keys(out).sort() };
  }
  // Is the search text something that people type for this topic or question? is: 2 the same words, 1 these words and others, 0 no.
  // turn: its place among the topics and questions for this text.
  function says(x, me) {
    var best = { is: 0, turn: 9 };
    x.ideas = x.ideas || x.typed.map(function (t) { return idea(words(t)); });
    x.ideas.forEach(function (i, n) {
      if (!i.hard !== !me.hard || !i.list.every(function (w) { return me.list.indexOf(w) >= 0; })) return;
      var is = i.list.length === me.list.length ? 2 : i.list.length > (i.hard ? 1 : 2) ? 1 : 0, turn = x.turns[n];
      if (is > best.is || (is === best.is && turn < best.turn)) best = { is: is, turn: turn };
    });
    return best;
  }
  // Nothing fits: the 3 topics whose names share the most letter triples with the text.
  function nearest(raw) {
    function triples(s) { var o = {}; s = ' ' + s + ' '; for (var i = 0; i < s.length - 2; i++) o[s.substr(i, 3)] = true; return o; }
    var a = triples(raw.join(' ')), n = Object.keys(a).length;
    return index().docs.filter(function (x) { return x.kind === 'topics'; }).map(function (x, i) {
      var b = triples(words(x.t.name + ' ' + x.t.typed.join(' ')).join(' ')), m = 0, k;
      for (k in a) if (b[k]) m++;
      return { x: x, i: i, f: m / Math.sqrt(n * (Object.keys(b).length + 20)) };
    }).sort(function (p, q) { return q.f - p.f || p.i - q.i; }).slice(0, 3).map(function (r) { return result(r.x); });
  }

  // ------------------------------------------------------------ one result
  // The words of all that people type for a question.
  function told(x) { var o = {}; stems(x.typed.join(' ')).forEach(function (w) { o[w] = true; }); return o; }
  // The other wording that holds more of the found words than the question itself, or ''.
  function wording(x, seen) {
    function holds(text) { var had = {}; return stems(text).filter(function (w) { return seen[w] && !SOFT[w] && !had[w] && (had[w] = true); }).length; }
    var most = holds(x.own), best = '';
    (x.also || []).forEach(function (a) { var n = holds(a); if (n > most) { most = n; best = a; } });
    return best;
  }
  // Two short texts as sentences.
  function join(a, b) { return !b ? a : a + (/[.?!]$/.test(a) ? ' ' : '. ') + b; }
  function result(x, seen) {
    var H = P() ? P().href : function (page, q) { return page + '?' + q; }, r = { kind: x.kind, id: x.id, title: x.own, line: '', href: '' }, t = x.t;
    if (x.kind === 'questions') {
      r.topic = t.id;
      if (x.more) {
        r.line = join(t.name, x.more === 'see' ? 'If you see this' : 'Short question'); r.more = x.more;
        r.href = H('learn.html', 'topic=' + t.id + '&more=' + x.more + '&find=' + encodeURIComponent(x.own.split(' ').slice(0, 8).join(' ')));
      } else { r.ref = x.ref; r.n = x.n; r.also = seen ? wording(x, seen) : ''; r.line = join(t.name, FREQ[x.freq]); r.href = H('learn.html', 'topic=' + t.id + '&q=' + encodeURIComponent(x.ref)); }
    } else if (x.kind === 'topics') { r.topic = x.id; r.line = t.n + (t.n === 1 ? ' question' : ' questions'); r.href = H('learn.html', 'topic=' + x.id); }
    else if (x.kind === 'jobs') { if (x.card) r.card = x.card; r.job = x.job; r.role = x.role; r.line = x.line; r.href = plan(r, ''); }
    else if (x.kind === 'words') { r.word = x.id; r.full = x.full; r.file = x.file; r.topic = t ? t.id : ''; r.topicName = t ? t.name : ''; r.line = x.text(x.mean); r.href = H('terms.html#g-' + x.id, ''); }
    else { r.task = x.id; r.topic = t ? t.id : ''; r.line = join(TASK[x.type], t ? t.name : ''); r.href = /#/.test(x.id) ? H('case.html', 'id=' + encodeURIComponent(x.id)) : H('scenarios.html', 'ids=' + x.id + '&subjects=' + r.topic + '&start=1'); }
    return r;
  }
  // The plan for an employer or a job family in one round (kind), with the time left of the last plan.
  function plan(r, kind) {
    var last = (P() ? P().load().planPick : null) || {};
    return P() ? P().href('plan.html', (r.card ? 'card=' + r.card : 'job=' + r.job) + '&kind=' + (kind || last.kind || 'tech') + '&time=' + (last.time || '1d'), r.role) : '';
  }

  // ------------------------------------------------------------ loading
  var waiting = [], state = '';
  function load(cb) {
    if (window.SEARCH) { cb(true); return; }
    waiting.push(cb);
    if (state === 'loading') return;
    state = 'loading';
    var s = document.createElement('script');
    function done(ok) { state = ''; if (!ok) s.remove(); else setTimeout(index, 0); waiting.splice(0).forEach(function (f) { f(ok && !!window.SEARCH); }); }
    s.src = 'data/search.js'; s.onload = function () { done(true); }; s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }
  // The whole text of a word, from its file in data/t. The page's own list of terms stays as it was.
  function word(r, cb) {
    function get() { return (window.GLOSSARY_ALL || []).concat(window.GLOSSARY || []).filter(function (g) { return g.id === r.word; })[0]; }
    if (get()) { cb(get()); return; }
    var had = window.GLOSSARY, s = document.createElement('script');
    s.src = 'data/t/' + r.file + '.js';
    s.onload = function () { var g = get(); window.GLOSSARY = had; cb(g); };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  // ------------------------------------------------------------ the field and its results
  var CSS =
    '.ss-out{position:absolute;z-index:40;left:0;right:0;top:calc(100% + .4rem);max-height:70vh;overflow:auto;overscroll-behavior:contain;padding:.35rem;background:var(--card);border:1px solid var(--hair-strong);border-radius:var(--radius);box-shadow:var(--shadow-lift)}' +
    '.ss-out[hidden]{display:none}header.top .ss-out{left:auto;width:min(40rem,calc(100vw - 2.5rem))}' +
    '.ss-g+.ss-g{border-top:1px solid var(--hair);margin-top:.35rem;padding-top:.35rem}.ss-h{margin:.35rem .75rem .15rem;font-size:.82rem;font-weight:600;color:var(--muted)}' +
    '.ss-r{display:block;width:100%;min-height:44px;padding:.45rem .75rem;border:0;border-radius:10px;background:none;color:var(--text);font:inherit;line-height:1.35;text-align:left;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.ss-r b{display:block;font-weight:600;overflow-wrap:anywhere}.ss-r small{display:block;color:var(--muted);font-size:.875rem}.ss-r mark{background:none;color:var(--accent)}.ss-r i{font-style:normal;font-weight:400;color:var(--muted)}' +
    '.ss-r[aria-expanded="true"] small{display:none}.ss-r.on{background:var(--accent-soft)}@media (hover:hover){.ss-r:hover{background:var(--hover)}.ss-r.on:hover{background:var(--accent-soft)}}' +
    '.ss-all{display:flex;align-items:center;color:var(--accent);font-weight:600;font-size:.9375rem}.ss-note{margin:.5rem .75rem;color:var(--muted)}' +
    '.ss-more{margin:0 .75rem .6rem;padding:.2rem 0 .2rem .85rem;border-left:3px solid var(--accent-soft);line-height:1.5}.ss-more p{margin:.35rem 0}.ss-more .pick{margin:.4rem 0 .2rem}' +
    '.ss-more .pick a{display:inline-flex;align-items:center;min-height:44px;padding:.4rem 1rem;border:1px solid var(--hair-strong);border-radius:99px;background:var(--card);color:var(--text);text-decoration:none}.ss-more .pick a.last{background:var(--accent-soft);border-color:var(--accent);color:var(--accent);font-weight:600}.ss-more a.to{display:inline-flex;align-items:center;min-height:44px;margin-right:1.25rem}' +
    'main .site-search{margin:0 0 1.25rem}main .ss-bar input.ss-in{min-height:56px;border-radius:16px;padding-left:2.9rem;box-shadow:var(--shadow)}main .ss-bar>svg{left:1rem}' +
    '.site-search.inline .ss-out{position:static;max-height:none;overflow:visible;margin-top:1rem;padding:0;background:none;border:0;box-shadow:none}.site-search.inline .ss-g{margin:0 0 1.25rem;padding:.35rem;background:var(--card);border:0;border-radius:var(--radius);box-shadow:var(--shadow)}.site-search.inline .ss-g .ss-h{margin-top:.6rem}' +
    // A phone: the search covers the screen, and the results scroll under the field.
    'html.ss-lock,html.ss-lock body{overflow:hidden}header.top.searching{-webkit-backdrop-filter:none;backdrop-filter:none;z-index:100}' +
    'header.top .site-search.full{position:fixed;z-index:100;inset:0;max-width:none;margin:0;display:flex;flex-direction:column;background:var(--bg);padding:calc(.5rem + env(safe-area-inset-top)) .75rem 0}' +
    'header.top .site-search.full .ss-open{display:none}header.top .site-search.full .ss-bar{display:flex;gap:.25rem}.site-search.full .ss-close{display:inline-flex;min-height:44px;border:0;background:none;color:var(--accent);padding:0 .5rem}' +
    'header.top .site-search.full .ss-out{position:static;flex:1 1 auto;width:auto;min-height:0;max-height:none;margin:.5rem -.75rem 0;padding:.25rem .5rem 45vh;border:0;border-radius:0;box-shadow:none;background:none}';
  function style() { if (document.getElementById('ssCss')) return; var s = document.createElement('style'); s.id = 'ssCss'; s.textContent = CSS; document.head.appendChild(s); }

  // Back from a result: the same words, the same results and the same place. What the search shows when its page is left is kept in
  // this tab, for the address of the page, and drawn again when Back or Forward opens the page.
  var KEPT = 'prep-search', before = came() ? kept() : {};
  function came() { var n = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; return !!n && n.type === 'back_forward'; }
  function kept() { try { return JSON.parse(sessionStorage.getItem(KEPT)) || {}; } catch (e) { return {}; } }
  function keep(at, x) {
    var l = kept(), keys;
    delete l[at];
    if (x) l[at] = x;
    keys = Object.keys(l);
    keys.slice(0, Math.max(0, keys.length - 20)).forEach(function (k) { delete l[k]; });
    try { sessionStorage.setItem(KEPT, JSON.stringify(l)); } catch (e) {}
  }

  var count = 0, main = null;
  // The words that were found, in color, in a text of a result.
  function marked(text, seen) {
    return String(text).split(/([A-Za-z0-9+#'\u2019]+)/).map(function (x, i) { var w = i % 2 ? words(x) : []; return w.length && !STOP[w[0]] && w.some(function (y) { return seen[stem(y)]; }) ? '<mark>' + P().esc(x) + '</mark>' : P().esc(x); }).join('');
  }
  // Makes a .site-search element work. o: the options of mount().
  function wire(root, o) {
    if (root.getAttribute('data-on')) return null;
    root.setAttribute('data-on', '1');
    style();
    var esc = P().esc, input = root.querySelector('.ss-in'), out = document.createElement('div'), id = 'ss' + (++count), found = null, at = -1, timer = 0, opener = root.querySelector('.ss-open'), closer = root.querySelector('.ss-close');
    out.className = 'ss-out'; out.id = id; out.hidden = true;
    out.setAttribute('role', 'listbox'); out.setAttribute('aria-label', 'Results');
    root.appendChild(out);
    ['role:combobox', 'aria-expanded:false', 'aria-autocomplete:list', 'aria-controls:' + id].forEach(function (x) { var p = x.split(':'); input.setAttribute(p[0], p[1]); });

    function show(on) { out.hidden = !on; input.setAttribute('aria-expanded', String(on)); if (on) fit(); }
    // The results end above the keyboard.
    function fit() {
      if (o.inline || full()) return;
      var v = window.visualViewport, h = v ? v.height + v.offsetTop : window.innerHeight;
      out.style.maxHeight = Math.max(180, Math.min(680, h - out.getBoundingClientRect().top - 12)) + 'px';
    }
    function full() { return root.classList.contains('full'); }
    function cover() { root.classList.add('full'); root.parentNode.classList.add('searching'); document.documentElement.classList.add('ss-lock'); }
    function open() { cover(); input.focus(); if (input.value) draw(); }
    function shut(back) {
      if (full()) { root.classList.remove('full'); root.parentNode.classList.remove('searching'); document.documentElement.classList.remove('ss-lock'); input.value = ''; out.innerHTML = ''; if (back) opener.focus(); }
      show(false); choose(-1);
    }
    function row(r, i) {
      var kind = r.kind === 'words' || r.kind === 'jobs' ? ' aria-expanded="false"' : '';
      return '<a class="ss-r" role="option" aria-selected="false"' + kind + ' id="' + id + '-' + i + '" data-i="' + i + '" href="' + esc(r.href) + '"><b>' + marked(r.title, found.seen) + (r.full ? ' <i>' + marked(r.full, found.seen) + '</i>' : '') + '</b>' + (r.also ? '<small>Also asked as: ' + marked(r.also, found.seen) + '</small>' : '') + (r.line ? '<small>' + esc(r.line) + '</small>' : '') + '</a>';
    }
    var list = [];
    function draw() {
      var text = input.value.trim();
      clearTimeout(timer);
      if (text.length < 2) { out.innerHTML = ''; list = []; found = null; o.full = ''; show(false); if (o.shown) o.shown(text, null, ''); return; }
      if (!window.SEARCH) {
        out.innerHTML = '<p class="ss-note" role="status">Loading.</p>'; show(true);
        load(function (ok) { if (ok) draw(); else out.innerHTML = '<p class="ss-note" role="status">The search did not load. Check the connection, then type again.</p>'; });
        return;
      }
      var h = '';
      found = find(text, { kinds: o.kinds, max: o.max, full: o.full });
      list = []; at = -1; input.removeAttribute('aria-activedescendant');
      found.groups.forEach(function (g) {
        h += '<div class="ss-g" role="group" aria-label="' + g.name + '"><p class="ss-h">' + g.name + '</p>' + g.list.map(function (r) { list.push(r); return row(r, list.length - 1); }).join('') +
          (g.total > g.list.length && !o.pick ? '<a class="ss-r ss-all" role="option" aria-selected="false" data-full="' + g.kind + '" href="' + esc(all(text, g.kind)) + '">Show all ' + g.total + ' ' + g.many + '</a>' : '') + '</div>';
      });
      if (!found.groups.length) h = '<p class="ss-note" role="status">Nothing found for "' + esc(text) + '".' + (found.near.length ? ' Try one of these topics:' : '') + '</p>' + found.near.map(function (r) { list.push(r); return row(r, list.length - 1); }).join('');
      out.innerHTML = h; out.scrollTop = 0;
      show(true);
      if (o.shown) o.shown(text, found, o.full);
    }
    function all(text, kind) { return P().href('topics.html', 'q=' + encodeURIComponent(text) + (kind === 'questions' ? '' : '&kind=' + kind)); }
    function options() { return Array.prototype.slice.call(out.querySelectorAll('.ss-r')); }
    function choose(n) {
      var l = options();
      l.forEach(function (x, i) { x.classList.toggle('on', i === n); x.setAttribute('aria-selected', String(i === n)); });
      at = n;
      if (l[n]) { if (!l[n].id) l[n].id = id + '-x' + n; input.setAttribute('aria-activedescendant', l[n].id); l[n].scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
    }
    // A word opens its meaning, and an employer its rounds, under the row.
    function unfold(a, r) {
      var had = a.nextSibling, on = !(had && had.className === 'ss-more');
      a.setAttribute('aria-expanded', String(on));
      if (!on) { had.remove(); return; }
      var box = document.createElement('div');
      box.className = 'ss-more';
      a.parentNode.insertBefore(box, a.nextSibling);
      if (r.kind === 'jobs') {
        var last = P().load().planPick || {}, same = r.card ? last.card === r.card : !last.card && last.job === r.job;
        box.innerHTML = '<p>Which round?</p><div class="pick">' + index().rounds.map(function (k) { return '<a href="' + esc(plan(r, k[0])) + '"' + (same && last.kind === k[0] ? ' class="last"' : '') + '>' + esc(k[1]) + '</a>'; }).join('') + '</div>';
        return;
      }
      word(r, function (g) {
        var F = P().fmt;
        box.innerHTML = g ? '<p>' + F(g.short) + '</p>' + (g.more ? '<p>' + F(g.more) + '</p>' : '') + (g.ex ? '<p><b>Example</b> ' + F(g.ex) + '</p>' : '') + (g.vs ? '<p><b>Not the same as</b> ' + F(g.vs) + '</p>' : '') + (r.topic ? '<a class="to" href="' + esc(P().href('learn.html', 'topic=' + r.topic)) + '">Questions: ' + esc(r.topicName) + '</a>' : '') : '<p>' + esc(r.line) + '</p>';
      });
    }
    out.addEventListener('mousedown', function (e) { if (!o.inline) e.preventDefault(); }); // the field keeps the focus
    out.addEventListener('click', function (e) {
      var a = e.target.closest('.ss-r'), r = a && list[a.getAttribute('data-i')], group = a && a.getAttribute('data-full');
      if (group && o.inline && !e.metaKey && !e.ctrlKey) { e.preventDefault(); o.full = group; draw(); return; }
      if (!r || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (o.pick) { e.preventDefault(); input.value = ''; draw(); o.pick(r); return; }
      if (r.kind === 'words' || r.kind === 'jobs') { e.preventDefault(); if (full()) input.blur(); unfold(a, r); }
    });
    out.addEventListener('touchmove', function () { if (full()) input.blur(); }, { passive: true }); // the keyboard makes room for the results
    input.addEventListener('focus', function () { load(function () {}); if (input.value.trim().length > 1) { if (found) show(true); else draw(); } });
    input.addEventListener('input', draw);
    input.addEventListener('keydown', function (e) {
      var l = options();
      if (e.isComposing) return;
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && l.length && !out.hidden) { e.preventDefault(); choose(e.key === 'ArrowDown' ? (at + 1) % l.length : at < 1 ? (at < 0 ? l.length - 1 : -1) : at - 1); } else if (e.key === 'Escape') { if (out.hidden && !input.value && !full()) input.blur(); else if (o.inline) { input.value = ''; draw(); } else shut(true); e.stopPropagation(); } else if (e.key === 'Enter') {
        if (l[at]) { e.preventDefault(); l[at].click(); } else if (o.pick && l[0]) { e.preventDefault(); l[0].click(); } else if (full() || o.inline) input.blur(); else if (input.value.trim().length > 1) location.href = all(input.value.trim(), 'questions');
      }
    });
    if (opener) opener.addEventListener('click', open);
    if (closer) closer.addEventListener('click', function () { shut(true); });
    if (!o.inline) document.addEventListener('pointerdown', function (e) { if (!out.hidden && !full() && !root.contains(e.target)) show(false); });
    root.addEventListener('focusout', function (e) { if (!o.inline && !full() && e.relatedTarget && !root.contains(e.relatedTarget)) show(false); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', function () { if (!out.hidden) fit(); });
    if (o.value) input.value = o.value;
    if (input.value || document.activeElement === input) { load(function () {}); draw(); }
    var name = o.inline ? 'page ' : 'bar ', was = !o.pick && before[name + location.href];
    delete before[name + location.href];
    if (was) {
      input.value = was.text; o.full = was.kind;
      // A phone: the search covers the page again, and the next Back closes it.
      if (was.full && opener && opener.offsetParent) { cover(); P().layer(full, function () { shut(true); }); }
      load(function () { draw(); if (o.inline) window.scrollTo(0, was.top); else out.scrollTop = was.top; });
    }
    if (!o.pick) window.addEventListener('pagehide', function () {
      if (!document.body.contains(root)) return;
      keep(name + location.href, input.value.trim().length > 1 && !out.hidden ? { text: input.value, kind: o.full || '', full: full(), top: Math.round(o.inline ? window.scrollY : out.scrollTop) } : null);
    });
    return { root: root, input: input, set: function (text) { input.value = text; draw(); }, clear: function () { input.value = ''; draw(); }, focus: function () { if (opener && opener.offsetParent) open(); else input.focus(); } };
  }
  // The field in the top bar (common.js nav()).
  var bars = null;
  function bar(header) { var root = header && header.querySelector('.site-search'), b = root && wire(root, {}); if (b) bars = b; }
  function mount(element, o) {
    o = o || {};
    var name = o.label || o.placeholder || 'Search a question, topic or employer', root = document.createElement('div');
    root.className = 'site-search' + (o.inline ? ' inline' : '');
    root.setAttribute('role', 'search');
    root.innerHTML = '<div class="ss-bar"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg>' +
      '<input type="search" class="ss-in" placeholder="' + P().esc(o.placeholder || name) + '" aria-label="' + P().esc(name) + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></div>';
    element.appendChild(root);
    var m = wire(root, o);
    if (!o.kinds && !o.pick) main = m;
    return m;
  }
  // The key / goes to the search: the large field of the page when it searches everything, else the one in the top bar.
  if (window.document && document.addEventListener) document.addEventListener('keydown', function (e) {
    var t = e.target, f = main && document.body.contains(main.root) ? main : bars;
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || !f || (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable))) return;
    e.preventDefault(); f.focus();
  });

  window.SiteSearch = { mount: mount, bar: bar, find: find, load: load, words: words, stem: stem, stems: stems, slug: slug, pack: pack, plan: plan, KINDS: KINDS };
})();
