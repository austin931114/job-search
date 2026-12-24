// The cheat sheet (read.html): what a plan needs to know, as concepts to read. No questions and no ratings.
//
// A sheet is put together from small pieces, and no text is written for one length only:
//   a pointer  names checked sentences of a word (data/t/) or of a text (data/interview/), such as "tcp.more:1-2". The sheet holds no
//              copy of them, so a correction there shows up here.
//   a part     is one kind of thing to know: what it is, how it works, an example. PARTS lists them, each with the version it starts in.
//   a concept  is a stack of parts (data/concepts.js: cards). What a card does not say comes from the fields of its word.
//   a version  is a length. It has all of the shorter one, plus the parts and the concepts that start with it (VERSIONS).
//   a sheet    is what a plan makes of all that: its topics, their order, and which concepts are Must know. The changes that the
//              reader makes on the tab Customize (mine) are laid over it.
// A new topic or concept is a line in data/concepts.js. A new part or a new length is a line in PARTS or VERSIONS: nothing else counts on
// three versions, and tests/concepts-test.js tries it with a fourth. Everywhere, a version is named by its id: "15", "60", "full".
// Nothing here draws or touches the page: read.js does that.
(function () {
  'use strict';
  function A() { return window.Ask; }
  function D() { return window.CONCEPTS || { topics: {}, cards: {}, rows: {} }; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function split(s) { return String(s || '').split(/\s+/).filter(Boolean); }

  // ------------------------------------------------------------ pointers
  // The sentences of a text, without its source marks. Nothing is cut inside `code`, after the number of a step ("1.") or after "e.g."
  function sentences(s) {
    var code = [], out = [], from = 0, m, re = /[.!?]["”)*]*\s+(?=["“(*]*[A-Z0-9`])/g;
    s = String(s || '').replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/`[^`]*`/g, function (c) { return '`' + (code.push(c) - 1) + '`'; });
    while ((m = re.exec(s))) {
      if (/^[*(]*\d+$|(^|[\s*(])(e\.g|i\.e|vs|no)$/i.test(s.slice(from, m.index))) continue;
      out.push(s.slice(from, m.index + m[0].length)); from = m.index + m[0].length;
    }
    return out.concat(s.slice(from)).map(function (x) { return x.trim().replace(/`(\d+)`/g, function (all, i) { return code[i]; }); }).filter(Boolean);
  }
  // The word or the checked text of an id: "tcp" or "network#tcpudp".
  var WORDS = null;
  function word(id) {
    var l = window.GLOSSARY_ALL || window.GLOSSARY || [];
    if (!WORDS || WORDS.of !== l) { WORDS = { of: l, by: {} }; l.forEach(function (g) { if (!own(WORDS.by, g.id)) WORDS.by[g.id] = g; }); }
    return own(WORDS.by, id) ? WORDS.by[id] : null;
  }
  function source(id) {
    var at = id.indexOf('#'), G;
    if (at < 0) return word(id);
    G = (window.INTERVIEW || {})[id.slice(0, at)];
    return (G && (G.topics || []).filter(function (t) { return t.id === id.slice(at + 1); })[0]) || null;
  }
  // read(p): the pieces that a pointer names, as [{ from, text }], or for a row of a table { from, cells }.
  //   id.field        all of a field: the sentences of a text, or the items of a list
  //   id.field:2-3    the sentences 2 and 3, or the items 2 and 3 of a list or a table
  //   id.field:2/1-2  the sentences 1 and 2 of item 2; in a table, of its second cell
  // The items of the field "next" are follow-up questions with an answer. A pointer gives the answer.
  function read(p) {
    var m = /^([^\s.]+)\.(\w+)(?::(\d+)(?:-(\d+))?(?:\/(\d+)(?:-(\d+))?)?)?$/.exec(p), x = m && source(m[1]), f = x && x[m[2]], out = [], list, a, b;
    if (!f) return out;
    function cut(l, a, b) { return a ? l.slice(a - 1, b || a) : l; }
    list = f.rows || (Array.isArray(f) ? f : null);
    a = Number(m[3]) || 1; b = Number(m[4] || m[3]) || (list || sentences(f)).length;
    (list || sentences(f)).slice(a - 1, b).forEach(function (y, i) {
      var from = m[1] + '.' + m[2] + ':' + (a + i), part = m[5] ? '/' + m[5] + (m[6] ? '-' + m[6] : '') : '';
      y = y && y.a || y;
      if (f.rows) out.push({ from: from + part, cells: y.map(function (c, j) { return (j === 1 ? cut(sentences(c), Number(m[5]), Number(m[6])) : sentences(c)).join(' '); }) });
      else if (typeof y === 'string') out.push({ from: from + part, text: list ? cut(sentences(y), Number(m[5]), Number(m[6])).join(' ') : y });
    });
    return out.filter(function (y) { return y.cells || y.text; });
  }

  // ------------------------------------------------------------ parts and versions
  // from: the first version that shows the part. field: where the part stands in a word. max: about how many words of it a shorter version
  // shows, in whole sentences. Full shows all of the field.
  var PARTS = [
    { id: 'what', from: '15', name: 'What it is', field: 'short', max: 34 },
    { id: 'how', from: '60', name: 'How it works', field: 'more', max: 30 },
    { id: 'ex', from: '60', name: 'Example', field: 'ex', max: 30 },
    { id: 'vs', from: '60', name: 'Not the same as', field: 'vs', max: 24 },
    { id: 'note', from: 'full', name: 'Remember', field: 'test' },
    { id: 'texts', from: 'full', list: 'texts' },
    { id: 'also', from: 'full', name: 'Smaller words', list: 'also' }
  ];
  // The versions, the shortest first. tag: what a concept is called that starts there. words: the most that a whole plan may have.
  // tables: the part of an area's words that its tables may take, each table about as many. The last version has no limit.
  var VERSIONS = [
    { id: '15', name: '15 min', tag: 'Must know', words: 2500, tables: 0.25 },
    { id: '60', name: '60 min', tag: 'Good to know', words: 10000, tables: 0.145 },
    { id: 'full', name: 'Full', tag: 'Extra' }
  ];
  var LAST = VERSIONS[VERSIONS.length - 1].id, RANK = {};
  VERSIONS.forEach(function (v, i) { RANK[v.id] = i; });
  // shows(v, from): true when the version v has what starts with the version from.
  function shows(v, from) { return RANK[from] <= RANK[v]; }
  function count(s) { return (String(s).match(/[A-Za-z0-9\u00c0-\u024f][^\s]*/g) || []).length; }
  function flat(l) { return Array.prototype.concat.apply([], l); }
  function has(l, x) { return l.indexOf(x) >= 0; }

  // The pointers of a part, each with its word or text in front. In a card, "1-2" is short for the part's own field of the word, and "+"
  // in front means that this sentence comes one version later than the part.
  // room: how many versions later than the part the reader is. Without it, all pointers.
  function points(id, part, says, room) {
    return split(says).filter(function (p) { return p.charAt(0) !== '+' || room == null || room > 0; }).map(function (p) {
      p = p.replace(/^\+/, '');
      return /^\d/.test(p) ? id + '.' + part.field + ':' + p : /^[a-z]+(:|$)/.test(p) ? id + '.' + p : p;
    });
  }
  var DROP = null;
  function dropped(from) {
    if (!DROP || DROP.of !== D()) { DROP = { of: D(), at: {} }; split(D().drop).forEach(function (p) { read(p).forEach(function (x) { DROP.at[x.from] = true; }); }); }
    return own(DROP.at, from);
  }
  function kept(l) { return l.filter(function (x) { return !dropped(x.from); }); }
  // The first whole sentences of a field, up to about max words, and at least one.
  function first(l, max) {
    var n = 0;
    return l.filter(function (x, i) { n += count(x.text); return i === 0 || n <= max; });
  }
  // The sentences of one part: the card's choice, or the first sentences of the word's own field.
  function short(id, part, says, room) { return says === '-' ? [] : says ? flat(points(id, part, says, room).map(read)) : first(kept(read(id + '.' + part.field)), part.max || Infinity); }
  // The version that a part starts in. parts: the reader's own choice, such as { ex: '15' } for an example in every version.
  function starts(part, parts) { return (parts && parts[part.id]) || part.from; }
  function cardOf(id) { return at(D().cards, id) || {}; }
  // card(id, v, parts): a concept as the version v shows it: { id, name, full, parts: [{ id, name, pieces or list }] }.
  function card(id, v, parts) {
    var c = cardOf(id), g = word(id) || {}, said = {}, later = [];
    // Full adds the rest of the word's own field, in the order of the word, because "it" in a sentence means what the one before it names. No
    // sentence comes twice. When a part names one other thing ("Not the same as UDP"), only what the card chose stands there. The rest of the
    // field is about something else and goes to the next part.
    function chosen(p) { return !p.list && p.from !== LAST; }
    PARTS.filter(chosen).forEach(function (p) { short(id, p, c[p.id]).forEach(function (x) { said[x.text] = true; }); });
    function pieces(p) {
      var l = chosen(p) ? short(id, p, c[p.id], v === LAST ? null : RANK[v] - RANK[starts(p, parts)]) : [], froms = l.map(function (x) { return x.from; }), field, at;
      if (v !== LAST && chosen(p)) return l;
      field = read(id + '.' + p.field).filter(function (x) { if (has(froms, x.from)) return true; if (dropped(x.from) || own(said, x.text)) return false; said[x.text] = true; return true; });
      if (p.id === 'vs' && c.not) { later = field.filter(function (x) { return !has(froms, x.from); }); return l; }
      at = l.findIndex(function (x) { return field.some(function (y) { return y.from === x.from; }); });
      l = l.filter(function (x) { return !field.some(function (y) { return y.from === x.from; }); });
      l.splice.apply(l, [at < 0 ? l.length : at, 0].concat(field));
      l = l.concat(later); later = [];
      return l;
    }
    return { id: id, name: c.name || g.term || id, full: c.full || (c.name ? '' : g.full) || '', parts: PARTS.map(function (p) {
      var x = { id: p.id, name: p.name };
      if (!shows(v, starts(p, parts))) return null;
      if (p.list) x.list = split(c[p.list]);
      else x.pieces = pieces(p);
      if (p.id === 'vs') x.name = c.not ? p.name + ' ' + c.not : 'Don\'t confuse';
      return (x.list || x.pieces).length ? x : null;
    }).filter(Boolean) };
  }

  // ------------------------------------------------------------ short forms
  // pair('Network ACL', 'Network access control list') is ['ACL', 'access control list']: the short form and its long form, without the words
  // that both names have. null when the second name is no long form of the first: its letters must stand there in the same order.
  function pair(name, full) {
    var a = split(name), b = split(full), i = 0, letters;
    function same(x, y) { return String(x).toLowerCase() === String(y).toLowerCase(); }
    while (a.length > 1 && same(a[0], b[0])) { a.shift(); b.shift(); }
    while (a.length > 1 && same(a[a.length - 1], b[b.length - 1])) { a.pop(); b.pop(); }
    if (a.length !== 1 || !/^[A-Z][A-Za-z]*[A-Z0-9][A-Za-z0-9]*$/.test(a[0]) || b.some(function (x) { return same(x, a[0]); })) return null;
    letters = a[0].toLowerCase().replace(/\d/g, '');
    b.join(' ').toLowerCase().split('').forEach(function (c) { if (c === letters.charAt(i)) i++; });
    return i === letters.length ? [a[0], b.join(' ')] : null;
  }
  // The area of a concept: that of the first topic that has it.
  function areaOf(id) { return areaOfTopic(Object.keys(D().topics).filter(function (t) { return has(split(D().topics[t]), id); })[0]); }
  // The long forms that hold in an area: those of its concepts, of their smaller words, and of the words that data/concepts.js names for it
  // (short). No others, because the same letters mean something else in another field: POST is an HTTP method and a self-test.
  function longs(area) {
    var by = {}, ids = [];
    (window.SUBJECTS || []).forEach(function (g) { if (g.id === area) g.list.forEach(function (t) { ids = ids.concat(split(at(D().topics, t.id))); }); });
    ids.forEach(function (id) { ids = ids.concat(split(cardOf(id).also)); });
    ids.concat(split(at(D().short, area))).forEach(function (id) { var x = card(id, VERSIONS[0].id), p = pair(x.name, x.full); if (p && !own(by, p[0])) by[p[0]] = p[1]; });
    return by;
  }
  // speller(area, ids): a function for one page or one area of it. It gives a text back with the long form behind each short form that the
  // page shows for the first time: "an ALB (Application Load Balancer)". ids: concepts that stand there and explain theirs beside the name.
  function speller(area, ids) {
    var by = longs(area), told = {};
    ids.forEach(function (id) { var x = card(id, VERSIONS[0].id), p = pair(x.name, x.full); if (p) told[p[0]] = true; });
    return function (s) {
      return String(s).split(/(`[^`]*`)/).map(function (x, i) {
        return i % 2 ? x : x.replace(/[A-Za-z0-9]+/g, function (w, at) {
          var before = x.charAt(at - 1), after = x.slice(at + w.length);
          // Not in "TCP/IP" or "SYN-ACK", and not in front of a bracket with a number, as in "HTTPS (443)".
          if (!own(by, w) || own(told, w) || /[\/-]/.test(before) || /^[\/-]\w|^ \([^A-Za-z]/.test(after)) return w;
          told[w] = true;
          return /^ \(/.test(after) || (before === '(' && after.charAt(0) === ')') ? w : w + ' (' + by[w] + ')';
        });
      }).join('');
    };
  }

  // ------------------------------------------------------------ the tables
  // lines(): every line of the tables, in the order of data/concepts.js: { table, group, from, id, left, right, source }. id is its concept,
  // source its pointers. A cell that is not written there comes from the source.
  function lines() {
    var out = [];
    function add(table, group, l) { l.forEach(function (r) { var n = r.length; out.push({ table: table, group: group, from: r[0], id: r[1], left: n > 3 ? r[2] : '', right: n > 4 ? r[3] : '', source: split(r[n - 1]) }); }); }
    Object.keys(D().rows).forEach(function (t) { var x = D().rows[t]; if (Array.isArray(x)) add(t, t, x); else Object.keys(x).forEach(function (g) { add(t, g, x[g]); }); });
    return out;
  }
  // The two cells of a line.
  function cells(x) {
    var l = x.right ? [] : flat(x.source.map(read));
    return x.right ? [x.left, x.right] : x.left ? [x.left, l.map(function (y) { return y.text; }).join(' ')] : l.length ? l[0].cells.slice(0, 2) : ['', ''];
  }

  // ------------------------------------------------------------ how many words something takes
  // A word is counted. A text may not be loaded yet, and the sheet must not change when it arrives. So each of its pieces counts as many words
  // as such pieces have on average: PIECE, by field, and OTHER for the rest. HEADS: the words in the headings of an area and its tables.
  var PIECE = { points: 10, next: 40 }, OTHER = 16, HEADS = 12;
  function size(p) {
    var m;
    if (p.indexOf('#') < 0) return read(p).reduce(function (n, x) { return n + count(x.text || ''); }, 0);
    m = /\.(\w+)(?::(\d+)(?:-(\d+))?(?:\/(\d+)(?:-(\d+))?)?)?$/.exec(p);
    return (at(PIECE, m[1]) || OTHER) * (m[2] ? (Number(m[3] || m[2]) - Number(m[2]) + 1) * (m[4] ? Number(m[5] || m[4]) - Number(m[4]) + 1 : 1) : 3);
  }
  function sizes(l) { return l.reduce(function (n, p) { return n + size(p); }, 0); }
  function words(id, v) {
    var c = cardOf(id), g = word(id) || {}, later = RANK[v] > 0, n = count(c.name || g.term || id) + count(c.full || (c.name ? '' : g.full) || '') + (later ? 3 : 0);
    PARTS.forEach(function (p) {
      if (p.list || !shows(v, p.from)) return;
      var says = c[p.id], w = says === '-' ? 0 : says ? sizes(points(id, p, says, RANK[v] - RANK[p.from])) : short(id, p).reduce(function (n, x) { return n + count(x.text); }, 0);
      if (w) n += w + (later ? count(p.name) + (p.id === 'vs' ? count(c.not || '') : 0) : 0);
    });
    return n;
  }
  function lineWords(x) { return x.right ? count(x.left + ' ' + x.right) : count(x.left) + sizes(x.source); }

  // ------------------------------------------------------------ the sheet of a plan
  // reports(o): how often the reports on this job and round name each topic of the plan: { id: number }. Only the areas that this round is
  // about count (data/concepts.js: areas). A topic that the plan has and no report names still counts a little: UNNAMED.
  var UNNAMED = 0.25;
  function reports(o) {
    var by = {}, areas = split((D().areas || {})[o.kind || 'tech']);
    A().list(o).forEach(function (x) { var t = A().topicOf(x.ref); if (t && !x.later && has(areas, areaOfTopic(t))) by[t] = (at(by, t) || UNNAMED) + (x.hit && !x.all ? x.n : 0); });
    return by;
  }
  // weights(o): the same, but a topic that the plan brings forward (a specialty, a tool, or More in "Edit topics") counts as much as the most
  // reported topic of its area on top of its own reports. So it comes before the others there, in the order of the reports. Topics that are
  // off or extra in the plan are not in it: see list and topics in ask.js.
  function weights(o) {
    var by = reports(o), most = {};
    Object.keys(by).forEach(function (t) { var a = areaOfTopic(t); most[a] = Math.max(most[a] || 0, by[t]); });
    A().topics(o).forEach(function (t) { if (t.level === 'more' && own(by, t.id)) by[t.id] += most[areaOfTopic(t.id)]; });
    return by;
  }
  // The areas and topics of these weights, the most reported first, with each concept once: in the topic that names it earliest.
  // score: a concept counts more when reports name its topics more often, and when it stands earlier in them. The first concept of a topic
  // counts in full, the second SECOND of that, and each one after it NEXT of the one before.
  var SECOND = 0.6, NEXT = 0.85;
  function layout(by) {
    var areas = [], home = {}, score = {};
    function most(x, y) { return y.n - x.n; }
    function each(fn) { areas.forEach(function (a) { a.topics.forEach(function (t) { fn(t, split(D().topics[t.id])); }); }); }
    (window.SUBJECTS || []).forEach(function (g) {
      var a = { id: g.id, name: g.name, n: 0, topics: [] };
      g.list.forEach(function (t) {
        if (!own(by, t.id)) return;
        a.n += by[t.id];
        if (own(D().topics, t.id)) a.topics.push({ id: t.id, name: A().capital(A().shortName(t.id)), n: by[t.id], concepts: [] });
      });
      if (a.topics.length) { a.topics = sorted(a.topics, most); areas.push(a); }
    });
    areas = sorted(areas, most);
    each(function (t, ids) {
      ids.forEach(function (id, i) {
        score[id] = (at(score, id) || 0) + Math.sqrt(t.n) * (i ? SECOND * Math.pow(NEXT, i - 1) : 1);
        if (!own(home, id) || i < home[id].i) home[id] = { t: t, i: i };
      });
    });
    each(function (t, ids) { t.concepts = ids.filter(function (id) { return home[id].t === t; }); });
    return { areas: areas, score: score };
  }
  // The lines that fit into so many words, in their order. Those that a shorter version may show go first. The next one always comes from the
  // table that has the fewest words so far, and there from the group with the fewest: so the facts have ports, status codes and limits.
  function fitting(l, room) {
    var took = {}, left = l.slice(), out = [], best, w;
    function words(k) { return took[k] || 0; }
    function less(x, y) { return (RANK[x.from] - RANK[y.from] || words(x.table) - words(y.table) || words(x.table + '.' + x.group) - words(y.table + '.' + y.group)) < 0; }
    while (left.length) {
      best = left[0]; left.forEach(function (x) { if (less(x, best)) best = x; });
      left.splice(left.indexOf(best), 1); w = lineWords(best);
      // A line that is too long for the room that is left makes way for a shorter one.
      if (w > room) continue;
      out.push(best); room -= w; took[best.table] = words(best.table) + w; took[best.table + '.' + best.group] = words(best.table + '.' + best.group) + w;
    }
    return l.filter(function (x) { return has(out, x); });
  }
  // automatic(by): what the plan alone gives: { from: { concept: version }, lines: lines() with start, the version that shows them first }.
  // Each area gets the part of a version's words that its topics have of the plan's reports. Its lines and its best concepts fill that part.
  // The longest version comes first, and a shorter one takes the best of it. So a longer version always has everything of the shorter one.
  function automatic(by) {
    var plan = layout(by), all = 0, out = { from: {}, lines: lines() };
    Object.keys(by).forEach(function (t) { all += by[t]; });
    plan.areas.forEach(function (a) {
      var home = {}, ids, rows;
      a.topics.forEach(function (t) { t.concepts.forEach(function (id) { home[id] = t; out.from[id] = LAST; }); });
      ids = sorted(Object.keys(home), function (x, y) { return plan.score[y] - plan.score[x]; });
      rows = out.lines.filter(function (x) { return own(home, x.id); });
      rows.forEach(function (x) { x.start = LAST; });
      VERSIONS.slice().reverse().forEach(function (v) {
        if (!v.words) return;
        var left = v.words * a.n / all - HEADS, heads = {}, full = false;
        rows = fitting(rows.filter(function (x) { return shows(v.id, x.from); }), left * v.tables);
        rows.forEach(function (x) { x.start = v.id; left -= lineWords(x); });
        // The first concept of a topic takes words for the topic's name and its link too.
        ids = ids.filter(function (id) {
          var t = home[id];
          if (!full) left -= words(id, v.id) + (own(heads, t.id) ? 0 : count(t.name) + 2);
          heads[t.id] = true; full = full || left < 0;
          return !full;
        });
        ids.forEach(function (id) { out.from[id] = v.id; });
      });
    });
    return out;
  }
  // sheet(o, mine): the cheat sheet of a plan, for all versions at once:
  //   { areas: [{ id, name, share, topics: [{ id, name, n, concepts: [{ id, from }] }], rows: [a line of a table] }] }
  // from: the first version that shows it. o: a plan, as in ask.js. share: the part of the plan's reports that names this area.
  // mine: the reader's changes, only what differs: { topics: { id: on }, concepts: { id: version or 'hide' }, parts: { id: version } }.
  // They lie on top: what the reader did not touch stays where the plan put it. An added topic shows its first concept from the shortest
  // version on, the next two from the second one on, and the others in Full. parts change what a card shows, not which concepts there are.
  function sheet(o, mine) {
    var by = weights(o), all = 0, auto = automatic(by), from = auto.from, topics = at(mine, 'topics') || {}, pins = at(mine, 'concepts') || {};
    Object.keys(by).forEach(function (t) { all += by[t]; });
    Object.keys(topics).forEach(function (t) {
      if (!topics[t]) delete by[t];
      else if (!own(by, t)) {
        by[t] = 0;
        split(at(D().topics, t)).forEach(function (id, i) { var v = i > 2 ? LAST : VERSIONS[i ? 1 : 0].id; if (!own(from, id) || shows(from[id], v)) from[id] = v; });
      }
    });
    return { areas: layout(by).areas.map(function (a) {
      var here = {};
      a.topics.forEach(function (t) { t.concepts = t.concepts.filter(function (id) { return pins[id] !== 'hide'; }).map(function (id) { here[id] = true; return { id: id, from: pins[id] || from[id] }; }); });
      return { id: a.id, name: a.name, share: all ? a.n / all : 0, topics: a.topics, rows: auto.lines.filter(function (x) { return own(here, x.id); }).map(function (x) { return { table: x.table, from: x.start || x.from, id: x.id, left: x.left, right: x.right, source: x.source }; }) };
    }) };
  }
  function at(o, k) { return o && own(o, k) ? o[k] : null; }
  function areaOfTopic(t) { return (window.StudyMap.groupOf(t) || {}).id || ''; }
  // Keeps the order of equals, also in older browsers.
  function sorted(l, f) { return l.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return f(a[0], b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }); }

  // choices(o, mine): every topic that has concepts, for the tab Customize: [{ id, name, topics: [{ id, name, on, auto, n, concepts:
  // [{ id, name, from, pin }] }] }]. auto: the plan has the topic. n: how often reports name it. from: where the concept starts when the
  // reader chooses nothing for it. pin: what the reader chose, or ''.
  function choices(o, mine) {
    var plan = reports(o), topics = at(mine, 'topics') || {}, pins = at(mine, 'concepts') || {}, from = {};
    sheet(o, { topics: topics }).areas.forEach(function (a) { a.topics.forEach(function (t) { t.concepts.forEach(function (c) { from[c.id] = c.from; }); }); });
    return (window.SUBJECTS || []).map(function (g) {
      return { id: g.id, name: g.name, topics: sorted(g.list.filter(function (t) { return own(D().topics, t.id); }).map(function (t) {
        var auto = own(plan, t.id);
        return { id: t.id, name: A().capital(A().shortName(t.id)), n: Math.floor(plan[t.id] || 0), auto: auto, on: own(topics, t.id) ? topics[t.id] : auto, concepts: split(D().topics[t.id]).map(function (id) { return { id: id, name: card(id, LAST).name, from: from[id] || LAST, pin: pins[id] || '' }; }) };
      }), function (x, y) { return y.n - x.n || (y.auto ? 1 : 0) - (x.auto ? 1 : 0); }) };
    }).filter(function (g) { return g.topics.length; });
  }
  // covers(o): what the sheet of a plan has so far: { areas: their names, the most reported first, all: every topic of the plan has concepts }.
  function covers(o) {
    var by = weights(o);
    return { areas: layout(by).areas.map(function (a) { return a.name; }), all: Object.keys(by).every(function (t) { return own(D().topics, t); }) };
  }
  // The texts of data/interview/ that these concepts and rows need in a version, to load before they are drawn.
  function needs(ids, rows, v, parts) {
    var out = {};
    function add(p) { var i = p.indexOf('.'); if (p.indexOf('#') > 0) out[i > 0 && i > p.indexOf('#') ? p.slice(0, i) : p] = true; }
    ids.forEach(function (id) {
      var c = cardOf(id);
      PARTS.forEach(function (p) { if (!shows(v, starts(p, parts))) return; if (p.id === 'texts') split(c.texts).forEach(function (r) { out[r] = true; }); else if (!p.list && c[p.id] !== '-') points(id, p, c[p.id]).forEach(add); });
    });
    rows.forEach(function (x) { x.source.forEach(add); });
    return Object.keys(out);
  }

  // ------------------------------------------------------------ the checked texts, for Full
  // rest(ref, shown): a text of data/interview/ without the sentences that stand on the page already (shown: { pointer: true }) and without
  // those that never show here (drop). null for a text of another kind.
  function rest(ref, shown) {
    var t = ref.indexOf('#') > 0 ? source(ref) : null, gone = {}, out = {}, k;
    if (!t) return null;
    Object.keys(shown || {}).concat(split(D().drop)).forEach(function (p) {
      var m = /^(.*):(\d+)\/(\d+)(?:-(\d+))?$/.exec(p), i;
      if (p.indexOf(ref + '.')) return;
      if (!m) read(p).forEach(function (x) { gone[x.from] = true; });
      else for (i = Number(m[3]); i <= Number(m[4] || m[3]); i++) gone[m[1] + ':' + m[2] + '/' + i] = true;
    });
    // One sentence of an item goes only when it is dropped, or when the whole item stands on the page: half an item reads badly.
    function item(f, y, i) {
      var id = ref + '.' + f + ':' + (i + 1), l = typeof y === 'string' ? sentences(y) : [], left = l.filter(function (x, j) { return !own(gone, id + '/' + (j + 1)); });
      if (own(gone, id) || (l.length && !left.length)) return null;
      return l.length && l.some(function (x, j) { return dropped(id + '/' + (j + 1)); }) ? left.join(' ') : y;
    }
    for (k in t) if (own(t, k)) out[k] = t[k];
    out.what = sentences(t.what).filter(function (x, i) { return !own(gone, ref + '.what:' + (i + 1)); }).join(' ');
    ['deep', 'breaks', 'checks'].forEach(function (f) { if (Array.isArray(t[f])) out[f] = t[f].map(function (y, i) { return item(f, y, i); }).filter(Boolean); });
    return out;
  }
  function title(ref) { var t = source(ref); return at(D().titles, ref) || (t && t.title) || ((ref.indexOf('#') < 0 && A().q(ref, null)) || {}).title || ''; }

  window.Concepts = { lines: lines, cells: cells, choices: choices, needs: needs, count: count, rest: rest, title: title, sheet: sheet, covers: covers, PARTS: PARTS, VERSIONS: VERSIONS, shows: shows, read: read, sentences: sentences, word: word, card: card, speller: speller, areaOf: areaOf };
})();
