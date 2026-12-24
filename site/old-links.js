// Where the addresses of the old pages lead now: window.OldLinks. Bookmarks, saved addresses and links in the texts still name
// subject.html, guide.html, interview.html, prepare.html, subjects.html and study.html.
//   to(href)     the new address of such a link. Every other link comes back as it is.
//   fix(root)    rewrites these links inside an element, and gives each link between the site's own pages the reader's role.
//                fixed(href, role) does the same for one address.
//   read(href)   what to() found: { href, page, old, topic, q, task, lost }. lost names each part of the address that leads
//                nowhere, such as "#t-dsn". tests/links-test.js reads it.
//   place(key)   where a text is now: { topic, q, task }. key: "network#dns", "network#t-dns", "network#p-partial", a section
//                ("sup-net") or a case ("network#nsc-17"). q is the question, task the case, and both are empty for a text
//                that is told better in another place.
// It needs data/subjects.js. When they are loaded, it also reads data/moved.js (questions that were merged), data/plans.js (the
// kind of plan for a round), data/interview/ (the short questions and commands of a guide) and data/picks.js.
// It uses no page object before fix(), so node runs it too.
(function () {
  'use strict';
  // The guide sections of the seven sites before 2026-12-16 got a prefix by role: #sql became #ana-sql.
  var PREFIX = { support: 'sup', pm: 'pm', analyst: 'ana', solutions: 'sol', 'data-ai': 'dai', 'dc-capacity': 'dcc', 'dc-tech': 'dct' };
  // Places on the old pages that hold no text of their own. A link to one opens the page that has it now.
  var SPOTS = { 'subject.html': /^(read|drill|say|test|cases|deeper|terms|sources)$/, 'interview.html': /^(quick|answer|topics|commands|drill|patterns|scenarios|practice|answers|sources)$/,
    'prepare.html': /^(b-\d+|mix|ask|left|plan|when|sheet)$/, 'index.html': /^(priority|stages|checklist|background)$/ };

  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function split(s) { return String(s || '').split(/\s+/).filter(Boolean); }
  function first(list, test) { return (list || []).filter(test)[0] || null; }

  // ------------------------------------------------------------ texts and topics
  // data/moved.js: { parts: { old ref: new ref }, topics: { old id: new id } }, or one list for both.
  function moved(kind, x) {
    var M = window.MOVED || {}, map = M.parts || M.topics ? M[kind] : M;
    for (var i = 0; i < 10 && own(map, x) && map[x] !== x; i++) x = map[x];
    return x;
  }
  // has: the topic that tells a text (read before deeper, as in ask.js). tasks: the topic of a case. near: the topic that tells
  // the same thing in other words (also). groups: the group of a topic. guides: how many texts of a guide each group tells.
  // done: the topics that have cases.
  var IX = null;
  function index() {
    if (IX && IX.s === window.SUBJECTS && IX.m === window.MOVED) return IX;
    IX = { s: window.SUBJECTS, m: window.MOVED, has: {}, tasks: {}, near: {}, groups: {}, guides: {}, done: {} };
    var all = [];
    (window.SUBJECTS || []).forEach(function (g) { g.list.forEach(function (s) { IX.groups[s.id] = g.id; all.push(s); }); });
    function each(field, fn) { all.forEach(function (s) { split(s[field]).forEach(function (r) { fn(r, moved('topics', s.id)); }); }); }
    ['read', 'deeper'].forEach(function (f) {
      each(f, function (r, id) {
        var to = moved('parts', r), i = r.indexOf('#'), n;
        if (!own(IX.has, to)) IX.has[to] = id;
        if (i > 0) { n = IX.guides[r.slice(0, i)] = IX.guides[r.slice(0, i)] || {}; n[IX.groups[id]] = (n[IX.groups[id]] || 0) + 1; }
      });
    });
    each('cases', function (r, id) { if (!own(IX.tasks, r)) IX.tasks[r] = id; IX.done[id] = true; });
    each('also', function (r, id) { if (!own(IX.near, r)) IX.near[r] = id; });
    return IX;
  }
  function topic(id) { id = moved('topics', id || ''); return own(index().groups, id) ? id : ''; }
  function place(key) {
    var x = index(), p = null;
    // The id as it is written comes first: two topics of the support guide have an id that starts with "t-".
    [key, key.replace('#t-', '#')].forEach(function (k) {
      var ref = moved('parts', k);
      p = p || (own(x.tasks, ref) ? { topic: x.tasks[ref], q: '', task: ref } : own(x.has, ref) ? { topic: x.has[ref], q: ref, task: '' } : own(x.near, ref) ? { topic: x.near[ref], q: '', task: '' } : null);
    });
    if (p) return p;
    p = (window.PLACES || {})[key];
    return p && topic(p[1]) ? { topic: topic(p[1]), q: '', task: '' } : null;
  }
  // An anchor of a subject page: "network-t-dns", "network-p-partial", "network-nsc-17", "sup-net", "in-sup-net".
  function onTopicPage(h) {
    h = h.replace(/^in-/, '');
    var m = /^([a-z]+)-(.+)$/.exec(h);
    return !place(h) && m && own(index().guides, m[1]) ? m[1] + '#' + m[2] : h;
  }
  // A section of the study guide by its anchor, or by the shorter one it had before.
  function section(h, role) {
    if (place(h)) return h;
    return Object.keys(PREFIX).sort(function (a, b) { return (b === role) - (a === role); }).map(function (r) { return PREFIX[r] + '-' + h; }).filter(place)[0] || '';
  }
  // How many short questions and groups of commands each guide had on its old page. An anchor such as #q-12 is a place in that
  // list. When the list has another length now, nobody can say which question it was, and the link opens the guide's topics.
  var LONG = { linux: [60, 8], network: [84, 7], devops: [52, 8], web: [68, 7], incident: [21], support: [57], se: [47], db: [51, 9], bi: [49], design: [55], revops: [49],
    hire: [46], oa: [42], analytics: [64], aieng: [52], coding: [88], dataeng: [56], industry: [68] };
  // The other anchors of a guide page. They need the texts of the guide (data/interview/): a short question (q-12, a-12), a group
  // of commands (c-3), a question of a pattern (nq-p1), and a heading over topics (g-lb) or cases (g-lb-cases), which opens the
  // first one under it. {}: the text exists, but no topic has it yet.
  function inGuide(guide, h) {
    var G = (window.INTERVIEW || {})[guide], m = /^([a-z])-(.+?)(-cases)?$/.exec(h), n = m && Number(m[2]), x;
    if (/^(principles$|n?lp-)/.test(h) || (G && G.leadership && first(G.leadership.items, function (p) { return first(p.qs, function (q) { return q.id === h; }); }))) return { stories: true };
    if (!G) return null;
    if (m && n && /^[qac]$/.test(m[1])) {
      var cmd = m[1] === 'c', list = cmd ? G.commands : G.practice;
      if (list && own(LONG, guide) && list.length !== LONG[guide][cmd ? 1 : 0]) return {};
      x = list && list[n - 1];
      return x ? (cmd ? item('cmds', x.rows[0], 'c') : item('short', x, 'q')) : null;
    }
    if (m && m[1] === 'g') {
      x = first(m[3] ? G.scenarios : G.topics, function (t) { return t.group === m[2]; });
      if (x) return place(guide + '#' + x.id);
    }
    x = first(G.patterns, function (p) { return first(p.qs, function (q) { return q.id === h; }); });
    return x ? place(guide + '#p-' + x.id) : null;
  }
  // One short text of a guide: at names its topic, same a question that says it already. The new page finds it by its first words.
  function item(more, x, name) {
    if (!x) return null;
    var p = x.same ? place(x.same) : null, t = split([].concat(x.at || []).join(' ')).map(topic).filter(Boolean)[0];
    var text = String([].concat(x[name])[0]).replace(/<[^>]+>|\[\[[^\]]*\]\]|\*\*|`/g, '');
    return p || (t ? { topic: t, q: '', task: '', more: more, find: split(text).slice(0, 8).join(' ') } : {});
  }
  // The group of topics that tells most of a guide.
  function groupOf(guide) {
    var n = index().guides[guide] || {};
    return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; })[0] || '';
  }
  // A round of a job family is part of one of the four kinds of plan (kindOf in plan.js).
  function kindOf(job, round) {
    var L = window.PLANS || {}, r = (L.rounds || {})[job] || {}, k = first(L.kinds, function (x) { return split(r[x.id]).indexOf(round) >= 0; });
    return k ? k.id : { recruiter: 'recruiter', apply: 'recruiter', test: 'test', final: 'final', manager: 'final', values: 'final' }[round] || 'tech';
  }

  // ------------------------------------------------------------ addresses
  function dec(s) { try { return decodeURIComponent(s.replace(/\+/g, ' ')); } catch (e) { return s; } }
  function enc(s) { return encodeURIComponent(s).replace(/%20/g, '+').replace(/%2C/g, ','); }
  function start() { return (window.Prep && window.Prep.START) || 'index.html'; }
  // An address in its parts, or null when it is not one of this site's own pages: "guide.html#sup-net", "../../site/guide.html",
  // "http://192.168.1.5:8080/site/guide.html".
  function parse(href) {
    var m = /^([^?#]*\/)?([a-z-]+\.html)(?:\?([^#]*))?(?:#(.*))?$/.exec(String(href == null ? '' : href).trim()), at = m && (m[1] || '');
    if (!m) return null;
    if (/^([a-z]+:)?\/\//i.test(at) || at.charAt(0) === '/') {
      if (!/\/site\/$/.test(at) || !/^(file:|\/[^\/]|(https?:)?\/\/(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[|[a-z0-9-]+\.local[:\/]))/i.test(at)) return null;
    } else if (at && !/^(\.{1,2}\/)*(site\/)?$/.test(at)) return null;
    var q = {}, keys = [];
    (m[3] || '').replace(/&amp;/g, '&').split('&').forEach(function (x) {
      var i = x.indexOf('='), k = dec(i < 0 ? x : x.slice(0, i));
      if (k && !own(q, k)) { q[k] = i < 0 ? '' : dec(x.slice(i + 1)); keys.push(k); }
    });
    return { at: at, page: m[2], q: q, keys: keys, hash: dec(m[4] || '') };
  }
  function write(at, page, pairs, hash) {
    var s = pairs.filter(function (p) { return p[1]; }).map(function (p) { return p[0] + '=' + enc(p[1]); }).join('&');
    return at + page + (s ? '?' + s : '') + (hash ? '#' + hash : '');
  }
  // The plan in an address: a card or a job family with its kind and time, or a mix. A study sheet (job and round) becomes the
  // plan for that round. whole: the link is about the plan itself, so it needs a kind.
  function plan(q, whole) {
    if (q.mix) return [['mix', q.mix], ['time', q.time]];
    if (!q.card && !q.job) return [];
    return [q.card ? ['card', q.card] : ['job', q.job], ['kind', q.kind || (q.round || whole ? kindOf(q.job, q.round) : '')], ['time', q.time]];
  }

  function read(href) {
    var a = parse(href), out = { href: href, page: '', old: false, topic: '', q: '', task: '', lost: [] }, q, h, p, t, spot;
    if (!a) return out;
    out.page = a.page; q = a.q; h = a.hash;
    // Without the list of topics nobody can say where a text is. The address stays, and its page, which has the list, finds it.
    if (!window.SUBJECTS && /^(subject|guide|interview)\.html$/.test(a.page)) return out;
    spot = !h || !!(SPOTS[a.page] && SPOTS[a.page].test(h));
    function lost(what) { out.lost.push(what); }
    function done(page, pairs, hash) { out.page = page; out.old = true; out.href = write(a.at, page, pairs.concat([['role', q.role]]), hash); return out; }
    // Opens a text: its question, its task, or the closed part of its topic that has it.
    function open(x) {
      out.topic = x.topic; out.q = x.q || ''; out.task = x.task || '';
      if (x.task) return done('case.html', [['id', x.task]].concat(plan(q)));
      return done('learn.html', [['topic', x.topic], ['q', x.q], ['more', x.more]].concat(plan(q), [['find', x.find || q.find], ['src', q.src], ['t', q.t], ['depth', q.depth]]));
    }

    if (a.page === 'subject.html') {
      t = topic(q.id); p = spot ? null : place(onTopicPage(h));
      if (!t) lost('id=' + (q.id || ''));
      if (!spot && !p) lost('#' + h);
      if (p) return open(p);
      if (!t) return done('topics.html', []);
      if (h === 'cases' && own(index().done, t)) { out.topic = t; return done('case.html', [['topic', t]].concat(plan(q))); }
      return open({ topic: t, more: h === 'deeper' || h === 'drill' ? 'refs' : '' });
    }
    if (a.page === 'guide.html') {
      t = h && section(h, q.role || (window.Prep && window.Prep.role)); p = t ? place(t) : null;
      if (h && !p) lost('#' + h);
      return p ? open(p) : done('topics.html', []);
    }
    if (a.page === 'interview.html') {
      if (q.guide && !own(index().guides, q.guide)) lost('guide=' + q.guide);
      // Without a guide in its address, the page showed the first one of the role.
      p = spot ? null : (q.guide ? [q.guide] : Object.keys(index().guides)).reduce(function (x, g) { return x || place(g + '#' + h) || inGuide(g, h); }, null);
      if (!spot && !p) lost('#' + h);
      if (p && p.stories || h === 'principles') return done('behavioral.html', [['employer', 'amazon']]);
      return p && p.topic ? open(p) : done('topics.html', [], groupOf(q.guide));
    }
    if (a.page === 'prepare.html') {
      if (!spot) lost('#' + h);
      p = plan(q, true);
      return p.length ? done('plan.html', p) : done(start(), []);
    }
    if (a.page === 'subjects.html') {
      if (h && !first(window.SUBJECTS, function (g) { return g.id === h; })) { lost('#' + h); h = ''; }
      return done('topics.html', [['q', q.find]], h);
    }
    if (a.page === 'study.html') return done('practice.html', []);
    if (a.page === 'index.html') {
      if (!spot) lost('#' + h);
      return done(start(), []);
    }
    // The name of the start page before it became index.html.
    if (a.page === 'home.html' && start() !== a.page) return done(start(), a.keys.filter(function (k) { return k !== 'role'; }).map(function (k) { return [k, q[k]]; }));
    // The pages that stay: a topic that was merged gets its new id.
    t = q.subjects ? 'subjects' : /^(learn|mock|case)\.html$/.test(a.page) && q.topic ? 'topic' : '';
    if (t) {
      p = q[t].split(',').map(function (x) { return moved('topics', x); }).filter(function (x, i, l) { return l.indexOf(x) === i; }).join(',');
      if (p !== q[t]) out.href = write(a.at, a.page, a.keys.map(function (k) { return [k, k === t ? p : q[k]]; }), h);
    }
    return out;
  }
  function to(href) { return read(href).href; }

  // ------------------------------------------------------------ in a page
  // A rewritten link takes the reader's role: a topic is the same for every role, and another role in its address would change
  // what the quiz shows from then on. A link that is part of a plan, or to a page that stays, keeps the role that it names.
  // The lists of words and tasks show one role, and are empty for a role without such items, so a link from a text asks for
  // all roles (the reader's come first).
  function fixed(h, role) {
    var r = read(h), a = r.page && role ? parse(r.href) : null, pairs;
    if (!a || (own(a.q, 'role') && (!r.old || a.q.job || a.q.card || a.q.mix))) return r.href;
    pairs = a.keys.filter(function (k) { return k !== 'role'; }).map(function (k) { return [k, a.q[k]]; });
    if (/^(terms|scenarios)\.html$/.test(a.page) && (a.q.topic || a.q.types) && !a.q.scope && role !== 'all') pairs.push(['scope', 'all']);
    return write(a.at, a.page, pairs.concat([['role', role]]), a.hash);
  }
  function mend(el) {
    var h = el.getAttribute('href'), n = fixed(h, window.Prep && window.Prep.role);
    if (n !== h) el.setAttribute('href', n);
  }
  function fix(root) { Array.prototype.forEach.call((root || document).querySelectorAll('a[href]'), mend); }
  // A link that a page draws later, such as "Read again" in the quiz, is corrected when it is tapped.
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('a[href]');
    if (el) mend(el);
  }, true);

  window.OldLinks = { to: to, fix: fix, fixed: fixed, read: read, place: place, parse: parse };
})();
