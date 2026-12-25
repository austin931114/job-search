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
  function split(s) { return s ? String(s).split(/\s+/).filter(Boolean) : []; }
  // once(what, make): what make() gives, remembered as long as the choices are the same. Only for what does not depend on a text that may be
  // loaded later.
  var KEPT = null;
  function once(what, make) {
    if (!KEPT || KEPT.of !== D()) KEPT = { of: D(), by: {} };
    return own(KEPT.by, what) ? KEPT.by[what] : (KEPT.by[what] = make());
  }

  // ------------------------------------------------------------ pointers
  // The sentences of a text, without its source marks. Nothing is cut inside `code`, after the number of a step ("1.") or after "e.g.", "Rev. 2",
  // "H.R. 1520" and their like.
  function sentences(s) {
    var code = [], out = [], from = 0, m, re = /[.!?]["”)*]*\s+(?=["“(*]*[A-Z0-9`])/g;
    s = String(s || '').replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/`[^`]*`/g, function (c) { return '`' + (code.push(c) - 1) + '`'; });
    while ((m = re.exec(s))) {
      if (/^[*(]*\d+$|(^|[\s*(])(e\.g|i\.e|vs|no|rev|proc|h\.r|p\.l|u\.s\.c)$/i.test(s.slice(from, m.index))) continue;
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
  // section(id): a section of the study guide (data/guide/) in the fields of a text: short, points, trap (the mistakes), next (the answers to
  // follow-up questions), deep (its longer text: each paragraph and each item of a list, counted through all of its parts) and table (the rows
  // of all its tables). parts: the longer text again, as it is drawn, each with at, the number of its first item or row. What is about one job
  // or about the interview stays out.
  var SECTIONS = null, LEAVE = /^(why the job needs it|what other topics add|say it in|who gets these questions)/i;
  function answer(x) { var m = /^\*\*.+?\*\*\s+([\s\S]+)$/.exec(x); return m ? m[1] : x; }
  function section(id) {
    var l = window.GUIDE || [], g, o, leave = '';
    if (!SECTIONS || SECTIONS.of !== l) { SECTIONS = { of: l, by: {}, made: {} }; l.forEach(function (x) { SECTIONS.by[x.id] = x; }); }
    if (own(SECTIONS.made, id)) return SECTIONS.made[id];
    g = at(SECTIONS.by, id);
    if (!g) return null;
    o = SECTIONS.made[id] = { title: g.title, short: '', points: [], trap: [], next: [], deep: [], table: { head: [], rows: [] }, parts: [], html: g.html || '', sources: g.sources };
    (g.blocks || []).forEach(function (b) {
      var items = b.ul || b.ol || [], h = String(b.h || '').replace(/^deep dive: /i, '').replace(/^most likely to come up$/i, 'Most important').replace(/^./, function (c) { return c.toUpperCase(); }), p = { h: h, at: o.deep.length + 1 };
      if (b.part === 'short') o.short = b.p || '';
      else if (b.part === 'points') o.points = o.points.concat(items);
      else if (b.part === 'followups') o.next = o.next.concat(items.map(answer));
      else if (b.part === 'who' || b.tip) return;
      else {
        // A part without a heading belongs to the one before it.
        if (h && b.part !== 'trap') leave = LEAVE.test(h) ? 'out' : /^more follow-up/i.test(h) ? 'next' : '';
        if (b.trap) { if (!leave || b.part === 'trap') o.trap.push(b.trap); return; }
        if (leave === 'next') o.next = o.next.concat(items.map(answer));
        if (leave) return;
        if (b.table) { p.at = o.table.rows.length + 1; p.table = b.table; o.table = { head: o.table.head.concat(b.table.head || []), rows: o.table.rows.concat(b.table.rows) }; }
        else if (b.p || items.length) { ['p', 'ul', 'ol'].forEach(function (k) { if (b[k]) p[k] = b[k]; }); o.deep = o.deep.concat(b.p || items); }
        else ['code', 'flow', 'cap'].forEach(function (k) { if (b[k]) p[k] = b[k]; });
        o.parts.push(p);
      }
    });
    if (!o.points.length) o.points = g.summary || [];
    return o;
  }
  function source(id) {
    var i = id.indexOf('#'), G, x = id.slice(i + 1);
    // The 16 principles of Amazon, each with its name and one line: "principles.list:3".
    if (id === 'principles') return { list: ((window.WORKSTYLES || {}).lp || []).map(function (y) { return [y.name, y.text]; }) };
    if (i < 0) return word(id) || section(id);
    G = (window.INTERVIEW || {})[id.slice(0, i)] || {};
    return (x.indexOf('p-') === 0 ? (G.patterns || []).filter(function (p) { return 'p-' + p.id === x; }) : (G.topics || []).filter(function (t) { return t.id === x; }))[0] || null;
  }
  // The paragraphs, list items and rows of a table of an older section, whose longer text is HTML. A pointer names them by their number: "sup-scripts.html:3".
  var PARA = /<(li|p|tr)\b[^>]*>(?:(?!<\/?(?:li|p|tr)\b)[\s\S])*<\/\1>/g;
  // read(p): the pieces that a pointer names, as [{ from, text }], or for a row of a table { from, cells }.
  //   id.field        all of a field: the sentences of a text, or the items of a list
  //   id.field:2-3    the sentences 2 and 3, or the items 2 and 3 of a list or a table
  //   id.field:2/1-2  the sentences 1 and 2 of item 2; in a table, of its second cell
  // id is a word (tcp), a text (network#dns), a pattern (support#p-why) or a section of the study guide (gi-vo-loop). A command of a text (cmds)
  // is a row of a table: the command, and what it shows.
  // The items of the field "next" are follow-up questions with an answer. A pointer gives the answer. Of an example in a box (ex) it gives the note.
  function read(p) {
    var m = /^([^\s.]+)\.(\w+)(?::(\d+)(?:-(\d+))?(?:\/(\d+)(?:-(\d+))?)?)?$/.exec(p), x = m && source(m[1]), f = x && x[m[2]], out = [], list, a, b;
    if (f && f.note && !f.rows) f = f.note;
    if (f && m[2] === 'html') f = (f.match(PARA) || []).map(function (y) { return plain(y).replace(/\s+/g, ' ').trim(); });
    if (!f) return out;
    function cut(l, a, b) { return a ? l.slice(a - 1, b || a) : l; }
    list = f.rows || (Array.isArray(f) ? f : null);
    a = Number(m[3]) || 1; b = Number(m[4] || m[3]) || (list || sentences(f)).length;
    (list || sentences(f)).slice(a - 1, b).forEach(function (y, i) {
      var from = m[1] + '.' + m[2] + ':' + (a + i), part = m[5] ? '/' + m[5] + (m[6] ? '-' + m[6] : '') : '';
      y = y && y.c ? ['`' + y.c + '`', y.m] : y && y.a || y;
      if (Array.isArray(y)) out.push({ from: from + part, cells: y.map(function (c, j) { return (j === 1 ? cut(sentences(c), Number(m[5]), Number(m[6])) : sentences(c)).join(' '); }) });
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
  // The versions, the shortest first. tag: what a concept is called that starts there, see sheet(). words: the most that a whole plan may have. line: it is for
  // the last minutes before an interview, so a concept is one short line there (lines in data/concepts.js) in place of the sentences of "What
  // it is". tables: the part of the words that the tables get, or more when the concepts leave more. more: the part of the words for more
  // concepts, with one line each. The last version has no limit.
  var VERSIONS = [
    { id: '15', name: '15 min', minutes: 15, tag: 'Must know', words: 1500, tables: 0.1, line: true },
    { id: '60', name: '60 min', minutes: 60, tag: 'Good to know', words: 10000, tables: 0.145, more: 0.06 },
    { id: 'full', name: 'Full', tag: 'Extra' }
  ];
  var LAST = VERSIONS[VERSIONS.length - 1].id, RANK = {};
  // late: for a concept that has what it is and how it works in a shorter version, and its other parts from this one on.
  VERSIONS.forEach(function (v, i) { RANK[v.id] = i; v.late = { ex: v.id, vs: v.id }; });
  // The first version with more than lines.
  var PARTED = VERSIONS.filter(function (v) { return !v.line; })[0].id;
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
  // dropped(from): the sentences that never show (drop in data/concepts.js), by the numbers in the pointers, because their text may not be loaded yet.
  function dropped(from) {
    var out = once('drop', function () {
      var by = {};
      split(D().drop).forEach(function (p) {
        var m = /^(.*?)(?::(\d+)(?:-(\d+))?)?(?:\/(\d+)(?:-(\d+))?)?$/.exec(p), i, j;
        if (!m[2]) by[m[1]] = true;
        else for (i = Number(m[2]); i <= Number(m[3] || m[2]); i++) {
          if (!m[4]) by[m[1] + ':' + i] = true;
          else for (j = Number(m[4]); j <= Number(m[5] || m[4]); j++) by[m[1] + ':' + i + '/' + j] = true;
        }
      });
      return by;
    });
    return own(out, from) || own(out, from.replace(/\/.*$/, '')) || own(out, from.replace(/:.*$/, ''));
  }
  // A sentence with advice for an interview is not knowledge, so it stays out by itself, also in the checked texts. The same goes for what a job
  // posting asks for, and for where a text has its evidence. But some areas, topics and texts are about the interview: there the way to answer is
  // what there is to know (own in data/concepts.js).
  var ADVICE = new RegExp(['\\binterview', 'out loud', '\\b(say|think|answer|practice)\\b.{0,12} aloud\\b', '\\b(a|an|the) exam\\b', 'test questions (use|ask)', 'worth saying', 'in a live task', '\\byour answer\\b',
    '\\b(you|I) (will|may|might) (hardly )?be asked', '\\b(if|when|before|unless|as soon as) they ask\\b', '\\bthey (often )?ask( (how|why|whether|what|who|which|you|about|next|for this)\\b|:? ?["\u201c]|[:.]?$)',
    '(^|[^a-z] ?)say it (in (60 seconds|one line|one sentence|words)|openly|plainly in|like this|as you go|with its cost|back)', '\\ba good answer (names|starts|holds|takes|gives)', 'heart of a good answer', '["\u201d] is a good answer',
    '\\bcandidates?\\b', '\\bhiring manager', '\\brecruiter\\b', '\\bpostings?\\b', '\\bthe card (expects|says|names|lists)\\b', '\\bapplied (by )?20\\d\\d', '^\\s*evidence:', '\\blists? this (question|as a)\\b', '\\bthis was asked\\b', '\\bif asked\\b', '\\bsay honestly\\b',
    '\\btrap question', '^\\s*expect(:| questions\\b| a small network\\b| to (design|solve|tag)\\b)'].join('|'), 'i');
  // How a text was made, and where on this site something else stands: that is nothing to know on any topic.
  var NOTE = /\bsaved postings?\b|\b(run|collected|checked) for this (site|section|guide)\b|\b(material|guide \w+) on this site\b|^\s*(evidence|why this is here):|^\s*tags weigh\b/i;
  // These say something else: a candidate key, and a posting that only names the source of a fact.
  var FINE = /\b(release )?candidate (keys?|pairs?|models?|lists?)\b|\brelease candidate\b|\bper (its|the) posting\b|\([^()]*\bposting\b[^()]*\)|\bposting (a|penalty)\b|\bby posting\b|\bor a job posting\b|\bposting (the )?goods\b|\bgoods issue posting\b|\bSAP posting\b/gi;
  // talks(t): true for a topic that is about the interview itself.
  function talks(t) { return has(split(D().own), t) || has(split(D().own), areaOfTopic(t)); }
  function free(id) {
    var d = D();
    return own(once('own', function () {
      var by = {};
      split(d.own).forEach(function (x) { by[x] = true; });
      (window.SUBJECTS || []).forEach(function (g) { g.list.forEach(function (t) {
        if (talks(t.id)) [at(d.topics, t.id), (at(window.PICKS, t.id) || {}).term, t.read, t.deeper].forEach(function (l) { split(l).forEach(function (x) { by[x] = true; }); });
      }); });
      return by;
    }), id);
  }
  // "tcp.vs:1" stands in "tcp".
  function idOf(p) { return p.replace(/\..*$/, ''); }
  // candidates in data/concepts.js: the words and texts in which a candidate is no person, such as a passage that a search finds.
  // strict: also when the word or the text is about the interview.
  function advises(id, text, strict) {
    var s = String(text || '').replace(FINE, ' ');
    return NOTE.test(s) || (ADVICE.test(has(split(D().candidates), id) ? s.replace(/\bcandidate/gi, ' ') : s) && (strict || !free(id)));
  }
  function kept(l) { return l.filter(function (x) { return !dropped(x.from) && !advises(idOf(x.from), x.text || ''); }); }
  // The last field of a word (test) says what to know, for the word page and the quiz. Two kinds of it are nothing to read: a question with its answer
  // in brackets, and a task that names no fact ("Explain why that comparison is meaningless"). A task with a colon or a bracket has its facts there:
  // "Know the split: AWS handles hardware". And "Know that partition count caps a group's parallelism" is a fact behind "that", so only this is shown.
  // Where the home of the concept is a topic about the interview itself, a task is what there is to know.
  var QUIZ = /^\s*Q:|\?["\u201d]?\s*\([^]*\)\s*$/, THAT = /^(?:Know|Say|Explain) (?:that|[^:(]*,? and that) (.+)$/;
  var TASK = /^(?:(?:Explain|Describe|Practice|Know)\s|Name (?:an?|one|two|three|four|six|both|it|the|your|which)\b|Say (?:why|how|which|what|when|who|where|whether|if|the|your)\b|Be (?:able|ready) to\b)/;
  function taught(id) {
    if (QUIZ.test((word(id) || {}).test)) return [];
    return talks(home(id)) ? read(id + '.test') : read(id + '.test').map(function (x) {
      var m = THAT.exec(x.text);
      if (m) return { from: x.from, was: x.text, text: m[1].charAt(0).toUpperCase() + m[1].slice(1) };
      return TASK.test(x.text) && !/[:(]|\bbecause\b|\bsuch as\b/.test(x.text) ? null : x;
    }).filter(Boolean);
  }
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
  // The short line of a concept, in a version that shows lines.
  function lineOf(id, v) { return VERSIONS[RANK[v]].line ? at(D().lines, id) || '' : ''; }
  // The second name of a concept. A name that was chosen here has the one of the word only when it is its long form. Where a concept has only one line, it is there only when the name is a short form: "TCP, Transmission Control
  // Protocol", and not "CloudWatch, Amazon CloudWatch".
  function fullOf(id, v) {
    var c = cardOf(id), g = word(id) || {}, full = c.full || (!c.name || c.name === g.term || pair(c.name, g.full) ? g.full : '') || '';
    return VERSIONS[RANK[v]].line && !pair(nameOf(id), full) ? '' : full;
  }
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
      // The line has the sentences of the part as its source.
      if (p.id === 'what' && lineOf(id, v)) return [{ from: c.what ? points(id, p, c.what).join(' ') : id + '.' + p.field, text: lineOf(id, v) }];
      if (v !== LAST && chosen(p)) return l;
      field = (p.field === 'test' ? taught(id) : read(id + '.' + p.field)).filter(function (x) { if (has(froms, x.from)) return true; if (!kept([x]).length || own(said, x.text) || own(said, x.was)) return false; said[x.text] = true; return true; });
      if (p.id === 'vs' && c.not) { later = field.filter(function (x) { return !has(froms, x.from); }); return l; }
      at = l.findIndex(function (x) { return field.some(function (y) { return y.from === x.from; }); });
      l = l.filter(function (x) { return !field.some(function (y) { return y.from === x.from; }); });
      l.splice.apply(l, [at < 0 ? l.length : at, 0].concat(field));
      l = l.concat(later); later = [];
      return l;
    }
    return { id: id, name: nameOf(id), full: fullOf(id, v), parts: PARTS.map(function (p) {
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
  // that both names have. null when the second name is no long form of the first: its letters must stand there in the same order. With other
  // words beside the short form ("RICE score") each letter has to start a word of the long one ("reach, impact, confidence, effort").
  function pair(name, full) {
    var a = split(name), b = split(full), i = 0, letters, short;
    function same(x, y) { return String(x).toLowerCase() === String(y).toLowerCase(); }
    while (a.length > 1 && same(a[0], b[0])) { a.shift(); b.shift(); }
    while (a.length > 1 && same(a[a.length - 1], b[b.length - 1])) { a.pop(); b.pop(); }
    short = a.filter(function (x) { return /^[A-Z][A-Za-z&]*[A-Z0-9][A-Za-z0-9]*$/.test(x); });
    if (short.length !== 1 || b.some(function (x) { return same(x, short[0]); })) return null;
    if (a.length > 1) return b.join('-').split('-').map(function (x) { return x.charAt(0); }).join('').toUpperCase() === short[0] ? [short[0], b.join(' ')] : null;
    letters = a[0].toLowerCase().replace(/[\d&]/g, '');
    b.join(' ').toLowerCase().split('').forEach(function (c) { if (c === letters.charAt(i)) i++; });
    return i === letters.length ? [a[0], b.join(' ')] : null;
  }
  // The name of a concept, as the sheet shows it.
  function nameOf(id) {
    var n = cardOf(id).name || (word(id) || {}).term || id;
    return has(once('capital', function () { return split(D().capital); }), id) ? n.charAt(0).toUpperCase() + n.slice(1) : n;
  }
  // The home of a concept is the first topic that has it, and that gives its area.
  function home(id) { return Object.keys(D().topics).filter(function (t) { return has(split(D().topics[t]), id); })[0]; }
  function areaOf(id) { return areaOfTopic(home(id)); }
  // The long forms that hold in an area: those of its concepts, of their smaller words, and of the words that data/concepts.js names for it
  // (short, forms), and last those that are the same everywhere (forms.all). No others, because the same letters mean something else in
  // another field: POST is an HTTP method and a self-test.
  function longs(area) { return once('longs ' + area, function () { return longsOf(area); }); }
  function longsOf(area) {
    var by = {}, ids = [];
    (window.SUBJECTS || []).forEach(function (g) { if (g.id === area) g.list.forEach(function (t) { ids = ids.concat(split(at(D().topics, t.id))); }); });
    ids.forEach(function (id) { ids = ids.concat(split(cardOf(id).also)); });
    ids.concat(split(at(D().short, area))).forEach(function (id) { var x = card(id, VERSIONS[0].id), p = pair(x.name, x.full); if (p && !own(by, p[0])) by[p[0]] = p[1]; });
    ids = at(D().forms, area) || {};
    Object.keys(ids).forEach(function (k) { by[k] = ids[k][0]; });
    ids = at(D().forms, 'all') || {};
    Object.keys(ids).forEach(function (k) { if (!own(by, k)) by[k] = ids[k][0]; });
    return by;
  }
  // "SLAs" is several of "SLA": service level agreements. "RFPs" are requests for proposal, "TTLs" times to live.
  function several(long) {
    var m = /^(.+?)( (?:for|of|to|in) .+)$/.exec(long) || [long, long, ''];
    return (/s$/.test(m[1]) ? m[1] : /[^aeiou]y$/.test(m[1]) ? m[1].slice(0, -1) + 'ies' : m[1] + 's') + m[2];
  }
  // Does one sentence have both, the short form and its long form? "CMS, the federal Medicare and Medicaid agency, pays ..." needs no second one.
  function explains(s, short, long) {
    var r = new RegExp('\\b' + long.replace(/[^A-Za-z0-9 ]/g, '\\$&') + '\\b', 'i');
    return s.split(/[.?!] /).some(function (x) { return x.indexOf(short) >= 0 && r.test(x); });
  }
  // speller(area, ids): a function for one page or one area of it. It gives a text back with the long form behind each short form that the
  // page shows for the first time: "an ALB (Application Load Balancer)". ids: concepts that stand there and explain theirs beside the name.
  // Its beside(name) gives only the long forms, for a name or the first cell of a line: "slowly changing dimension" for "SCD type 2".
  function speller(area, ids) {
    var by = longs(area), told = {};
    ids.forEach(function (id) { var x = card(id, VERSIONS[0].id), p = pair(x.name, x.full); if (p) told[p[0]] = true; });
    // each(s, f, isName): s with f(short, long) in the place of each short form that is new. isName: s is a name, and its words stay as they are.
    function each(s, f, isName) {
      return String(s).split(/(`[^`]*`)/).map(function (x, i) {
        return i % 2 ? x : x.replace(/[A-Za-z0-9]+(?:&[A-Za-z0-9]+)?(?:-[a-z]+)?(?:['’]s\b)?/g, function (w, at) {
          var before = x.charAt(at - 1), after = x.slice(at + w.length), name = w.replace(/['’]s$|-[a-z]+$/, ''), one = !own(by, name) && /^[A-Z0-9]{2,}s$/.test(name) ? name.slice(0, -1) : name;
          // Not in the name Power BI. In a sentence also not in "TCP/IP" or "SYN-ACK", and not in front of a bracket with a number: "HTTPS (443)".
          if (!own(by, one) || own(told, one) || (one === 'BI' && /Power $/.test(x.slice(0, at))) || (!isName && (/[\/-]/.test(before) || /^[\/-]\w|^ \([^A-Za-z]/.test(after)))) return w;
          told[one] = true;
          return /^ \(/.test(after) || (before === '(' && after.charAt(0) === ')') || explains(s, one, by[one]) ? w : f(w, one === name ? by[one] : several(by[one]));
        });
      }).join('');
    }
    function say(s) { return each(s, function (w, long) { return w + ' (' + long + ')'; }); }
    say.beside = function (s) { var l = []; each(s, function (w, long) { l.push(long); return w; }, true); return l.join(', '); };
    return say;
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
  // The two cells of a line. A row of a table that has a name of its own here keeps its second cell.
  function cells(x) {
    var l = x.right ? [] : flat(x.source.map(read));
    return x.right ? [x.left, x.right] : x.left ? [x.left, l.map(function (y) { return y.cells ? y.cells[1] : y.text; }).join(' ')] : l.length ? l[0].cells.slice(0, 2) : ['', ''];
  }

  // ------------------------------------------------------------ how many words something takes
  // A word is counted. A text may not be loaded yet, and the sheet must not change when it arrives. So each of its pieces counts as many words
  // as such pieces have on average: PIECE, by field, and OTHER for the rest and for a single sentence. In a section of the study guide they are
  // longer: LONGER. HEADS: the words in the heading of an area, and in the one of a table. SPELT: the part of the limit that is given out. The rest
  // is for the long forms that speller puts behind short forms.
  var PIECE = { points: 15, breaks: 20, deep: 22, next: 28, more: 40 }, OTHER = 16, LONGER = { points: 25, next: 28, trap: 26 }, HEADS = 4, SPELT = 0.97;
  function size(p) {
    var m;
    if (word(idOf(p))) return read(p).reduce(function (n, x) { return n + count(x.text || ''); }, 0);
    m = /\.(\w+)(?::(\d+)(?:-(\d+))?(?:\/(\d+)(?:-(\d+))?)?)?$/.exec(p);
    return ((!m[4] && at(p.indexOf('#') > 0 ? PIECE : LONGER, m[1])) || OTHER) * (m[2] ? (Number(m[3] || m[2]) - Number(m[2]) + 1) * (m[4] ? Number(m[5] || m[4]) - Number(m[4]) + 1 : 1) : 3);
  }
  function sizes(l) { return l.reduce(function (n, p) { return n + size(p); }, 0); }
  // The words of a concept in a version. Without the reader's own parts they are always the same, and a sheet asks for them many times.
  function words(id, v, parts) {
    var late = VERSIONS.filter(function (x) { return x.late === parts; })[0];
    return parts && !late && Object.keys(parts).length ? weigh(id, v, parts) : once('words ' + id + ' ' + v + ' ' + (late ? late.id : ''), function () { return weigh(id, v, parts); });
  }
  function weigh(id, v, parts) {
    var c = cardOf(id), g = word(id) || {}, later = !VERSIONS[RANK[v]].line, n = count(nameOf(id)) + count(fullOf(id, v) || beside(id, nameOf(id))) + (later ? 3 : 0);
    PARTS.forEach(function (p) {
      if (p.list || !shows(v, starts(p, parts))) return;
      var says = c[p.id], w = p.id === 'what' && lineOf(id, v) ? count(lineOf(id, v)) : says === '-' ? 0 : says ? sizes(points(id, p, says, RANK[v] - RANK[p.from])) : short(id, p).reduce(function (n, x) { return n + count(x.text); }, 0);
      if (w) n += w + (later ? count(p.name) + (p.id === 'vs' ? count(c.not || '') : 0) : 0);
    });
    return n;
  }
  function lineWords(x) { return (x.right ? count(x.left + ' ' + x.right) : count(x.left) + sizes(x.source)) + count(beside(x.id, x.left)); }
  // The long forms that may stand beside a name. They count, although the sheet leaves them out when it has explained them before.
  function beside(id, name) { return name ? once('beside ' + id + ' ' + name, function () { return speller(at(D().home, id) || areaOf(id), []).beside(name); }) : ''; }

  // ------------------------------------------------------------ the sheet of a plan
  // mixOf(o): what the reader chose for a saved plan. null for the standard plan of a job, which has its round in o.
  function mixOf(o) { var SP = window.StudyPlan; return o.choices ? SP.choices(o.choices) : o.mix ? SP.mixOf(o.mix) : null; }
  // The topics that the reader put into the plan by hand, and those that the reader took out.
  function byHand(o) { var m = mixOf(o); return m ? m.add.concat(m.norm, m.more) : []; }
  function taken(o) { var m = mixOf(o); return m ? m.drop : []; }
  // The interviews of a plan: [{ job, kind }]. A plan that has only topics has none.
  function roundsOf(o) { return window.StudyPlan.roundsOf(mixOf(o) || { job: o.job, card: o.card, kind: o.kind, also: [] }); }
  // about(o): is this topic one that the plan is about? The areas of its round decide (data/concepts.js: areas), and those of both when the plan
  // has two interviews. A topic that the reader added by hand always counts, and in a plan without a job there are no others.
  function about(o) {
    var rounds = roundsOf(o), mine = byHand(o), areas = rounds.reduce(function (l, r) { return l.concat(split((D().areas || {})[r.kind])); }, []);
    return function (t) { return !rounds.length || has(areas, areaOfTopic(t)) || has(mine, t); };
  }
  // reports(o): how often the reports on this job and round name each topic that the plan is about: { id: number }. One that no report names
  // still counts a little: UNNAMED.
  var UNNAMED = 0.25;
  function reports(o) {
    var by = {}, isAbout = about(o);
    A().list(o).forEach(function (x) { var t = A().topicOf(x.ref); if (t && !x.later && isAbout(t)) by[t] = (at(by, t) || UNNAMED) + (x.hit && !x.all ? x.n : 0); });
    business(o, by);
    return by;
  }
  // business(o, by): a recruiter call and a final round are also about the employer. So they have how to find out what its business is, and the
  // market of the job, unless the plan has a topic about an industry or an employer by itself (business in data/concepts.js).
  function business(o, by) {
    var b = D().business, rounds = roundsOf(o).filter(function (r) { return has(split(b.rounds), r.kind); }), off = taken(o);
    function add(t) { if (!own(by, t) && !has(off, t)) by[t] = UNNAMED; }
    if (!rounds.length) return;
    if (!Object.keys(by).some(function (t) { return t !== b.all && has(split(b.areas), areaOfTopic(t)); })) rounds.forEach(function (r) { split(at(b.jobs, r.job)).forEach(add); });
    add(b.all);
  }
  // fits(o): is this concept one for the plan? Some are about one job or one kind of round (only in the card).
  function fits(o) {
    var rounds = roundsOf(o);
    return function (id) { var l = split(cardOf(id).only); return !l.length || !rounds.length || rounds.some(function (r) { return has(l, r.job) || has(l, r.kind); }); };
  }
  // basics(o, by, off): the basic concepts that the plan needs, { id: true } (basic in data/concepts.js). A topic that has one of them and is not in
  // the plan is added to by, with no weight, so it stands after the others. Topics that were added by hand bring no basics into their area, and
  // one that the plan leaves out (off) stays out.
  function basics(o, by, off) {
    var mine = byHand(o), out = {};
    (D().basic || []).forEach(function (b) {
      var l = topicsOf(b.area);
      if (!l.some(function (t) { return own(by, t) && !has(mine, t) && (!b.asked || by[t] > UNNAMED); })) return;
      split(b.ids).forEach(function (id) {
        var there = l.filter(function (t) { return !has(off, t) && has(split(at(D().topics, t)), id); });
        out[id] = true;
        if (there.length && !there.some(function (t) { return own(by, t); })) by[there[0]] = 0;
      });
    });
    return out;
  }
  function topicsOf(area) { return ((window.SUBJECTS || []).filter(function (g) { return g.id === area; })[0] || { list: [] }).list.map(function (t) { return t.id; }); }
  // wanted(o): what a plan wants of its sheet: { by, front, basic, ok }.
  //   by      how much each topic counts: what reports() says. But a topic that the plan brings forward (a specialty, a tool, or More in "Edit
  //           topics") counts as much as the most reported topic of its area on top of its own reports. So it comes before the others there,
  //           in the order of the reports. Topics that are off or extra in the plan are not in it: see list and topics in ask.js.
  //   front   the topics that the plan brings forward: { id: true }
  //   basic   its basic concepts: { id: true }
  //   ok      ok(id): is this concept one for the plan?
  function wanted(o) {
    var by = reports(o), most = {}, front = {}, off = taken(o).slice();
    Object.keys(by).forEach(function (t) { var a = areaOfTopic(t); most[a] = Math.max(most[a] || 0, by[t]); });
    A().topics(o).forEach(function (t) {
      if (t.level === 'extra') off.push(t.id);
      if (t.level === 'more' && own(by, t.id)) { by[t.id] += most[areaOfTopic(t.id)]; front[t.id] = true; }
    });
    return { by: by, front: front, basic: basics(o, by, off), ok: fits(o) };
  }
  // The areas and topics of these weights, the most reported first, with each concept once. It stands in a topic of its own area (home in
  // data/concepts.js) when the sheet has one, and there in the one that names it earliest.
  // score: a concept counts more when reports name its topics more often, and when it stands earlier in them. The first concept of a topic
  // counts in full, the second SECOND of that, and each one after it NEXT of the one before. A topic with no weight was added by hand or by "All
  // areas": it takes no concept away from a topic of the plan.
  // basic: the basic concepts of the plan. Each stands in its own area, also in a topic that is there only for it.
  var SECOND = 0.6, NEXT = 0.85;
  function layout(by, basic) {
    var areas = [], home = {}, score = {};
    function most(x, y) { return y.n - x.n; }
    function each(fn) { areas.forEach(function (a) { a.topics.forEach(function (t) { fn(t, split(D().topics[t.id]), a.id); }); }); }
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
    each(function (t, ids, area) {
      ids.forEach(function (id, i) {
        score[id] = (at(score, id) || 0) + Math.sqrt(t.n) * (i ? SECOND * Math.pow(NEXT, i - 1) : 1);
        var place = (t.n ? 0 : own(basic, id) ? 50 : 200) + (at(D().home, id) === area ? 0 : 100) + i;
        if (!own(home, id) || place < home[id].place) home[id] = { t: t, place: place };
      });
    });
    each(function (t, ids) { t.concepts = ids.filter(function (id) { return home[id].t === t; }); });
    return { areas: areas, score: score };
  }
  // The lines that fit into so many words, in their order. Those that a shorter version may show go first. The next one always comes from the
  // table that has the fewest words so far, and there from the group with the fewest: so the facts have ports, status codes and limits. The first
  // line is a comparison, because two things that look alike are what goes wrong most easily, and a command is often a concept of its own.
  // sure: lines that are there in any case. brief: for the last minutes before an interview, so commands come after everything else.
  function fitting(l, room, sure, brief) {
    var took = {}, left = ['pairs', 'facts', 'commands'].reduce(function (n, t) { return n.concat(l.filter(function (x) { return x.table === t; })); }, []), out = [], best, w;
    function words(k) { return took[k] || 0; }
    function late(x) { return brief && x.table === 'commands' ? 1 : 0; }
    function take(x) { var w = lineWords(x) + (words(x.table) ? 0 : HEADS); out.push(x); took[x.table] = words(x.table) + w; took[x.table + '.' + x.group] = words(x.table + '.' + x.group) + w; return w; }
    function less(x, y) { return (late(x) - late(y) || RANK[x.from] - RANK[y.from] || words(x.table) - words(y.table) || words(x.table + '.' + x.group) - words(y.table + '.' + y.group)) < 0; }
    sure.forEach(function (x) { left.splice(left.indexOf(x), 1); take(x); });
    while (left.length) {
      best = left[0]; left.forEach(function (x) { if (less(x, best)) best = x; });
      left.splice(left.indexOf(best), 1); w = lineWords(best) + (words(best.table) ? 0 : HEADS);
      // A line that is too long for the room that is left makes way for a shorter one.
      if (w <= room) room -= take(best);
    }
    return l.filter(function (x) { return has(out, x); });
  }
  // allot(areas, room, least): gives each area its part of the words (area.room), by the reports on its topics (n). What an area cannot use (need),
  // the others get. least: fewer words than that are no use to an area. Then the areas that reports name least get none, and the others more.
  function allot(areas, room, least) {
    var open = sorted(areas, function (x, y) { return y.n - x.n; }), all, done, last;
    function sum() { all = open.reduce(function (n, x) { return n + x.n; }, 0); }
    areas.forEach(function (x) { x.room = 0; });
    for (sum(); least && open.length > 1; sum()) {
      last = open[open.length - 1];
      if (room * last.n / all >= Math.min(least, last.need)) break;
      open.pop();
    }
    do {
      sum();
      done = open.filter(function (x) { return x.need <= room * x.n / all; });
      done.forEach(function (x) { x.room = x.need; });
      room -= done.reduce(function (n, x) { return n + x.need; }, 0);
      open = open.filter(function (x) { return !has(done, x); });
    } while (done.length && open.length);
    open.forEach(function (x) { x.room = room * x.n / all; });
  }
  // TAG: the words of the tag of a concept. TABLE: fewer words than that are no table for the last minutes. FRONT: so many concepts of a topic that
  // the plan brings forward come before the tables there.
  var TAG = 3, TABLE = 40, FRONT = 3;
  // automatic(w): what the plan alone gives, for what wanted() says: { from: { concept: version }, more: { concept: version }, all: { concept: version }, lines:
  // lines() with start }. from: the first version that shows the concept. more: the first one that shows how it works, and not only its line. all:
  // the first one with all its parts. start: the first version that shows a line of a table.
  // Every version has every topic of the plan, so that the reader can go over all of them also in 15 minutes. So it spends its words in this order:
  // 1. The best concept of each topic, and each basic concept, with one line. In a version with parts also how it works, if a report names the topic.
  //    For the last minutes also the next ones of a topic that the plan brings forward.
  // 2. The tables, for their part of the words.
  // 3. All parts of the best concepts.
  // 4. More concepts, with one line each. In a version with parts they have their own part of the words.
  // 2 to 4 go to the areas by the reports. The longest version comes first, and a shorter one takes the best of it. So a longer version always has
  // everything of the shorter one.
  function automatic(w) {
    var plan = layout(w.by, w.basic), basic = w.basic, out = { from: {}, more: {}, all: {}, lines: lines() }, asked = {}, longer = '', areas;
    function best(l) { return sorted(l, function (p, q) { return plan.score[q] - plan.score[p]; }); }
    function sum(l, fn) { return l.reduce(function (n, x) { return n + fn(x); }, 0); }
    // A basic concept counts at least as much as the first one of a topic that one report names.
    Object.keys(basic).forEach(function (id) { asked[id] = true; plan.score[id] = Math.max(at(plan.score, id) || 0, 1); });
    areas = plan.areas.map(function (a) {
      var x = { n: a.n, ids: [], sure: [], front: [], heads: 0 };
      a.topics.forEach(function (t) {
        var l = best(t.concepts.filter(w.ok));
        l.forEach(function (id, i) { out.from[id] = out.more[id] = out.all[id] = LAST; x.ids.push(id); if ((t.n && !i) || own(basic, id)) x.sure.push(id); });
        if (l.length && t.n >= 1) asked[l[0]] = true;
        if (own(w.front, t.id)) x.front.push(l);
        // The name of a topic and its link.
        if (l.length) x.heads += count(t.name) + 2;
      });
      x.ids = best(x.ids);
      x.rows = out.lines.filter(function (r) { return has(x.ids, r.id); });
      x.rows.forEach(function (r) { r.start = LAST; });
      return x;
    }).filter(function (x) { return x.ids.length; });
    VERSIONS.slice().reverse().forEach(function (v) {
      // given: the words that each concept has so far. room: the words that are left.
      var given = {}, room = v.words * SPELT, i;
      if (!v.words) return;
      // How much of a concept shows: 0 its line, 1 also how it works, 2 all the parts of this version. Never more than in the next longer version.
      function cap(id, level) { return v.line ? 0 : Math.min(level, !longer || out.all[id] === longer ? 2 : out.more[id] === longer ? 1 : 0); }
      function size(id, level) { level = cap(id, level); return level ? words(id, v.id, level === 1 ? VERSIONS[RANK[LAST]].late : null) : words(id, VERSIONS[0].id) + (v.line ? 0 : TAG); }
      function give(id, level) {
        room -= size(id, level) - (given[id] || 0); given[id] = size(id, level); out.from[id] = v.id;
        if (cap(id, level)) out.more[id] = v.id;
        if (cap(id, level) && cap(id, 2) === 2 && given[id] >= size(id, 2)) out.all[id] = v.id;
      }
      // Gives the areas so many words, and in each of them the best concepts the next level. What an area has over goes to the next one.
      function spend(words, level) {
        var over = 0;
        function more(id) { return Math.max(0, size(id, level) - (given[id] || 0)); }
        areas.forEach(function (x) { x.need = sum(x.ids, more); });
        allot(areas, Math.max(0, words));
        areas.forEach(function (x) {
          over += x.room;
          x.ids.every(function (id) { var w = more(id); if (w > over) return false; over -= w; if (w) give(id, level); return true; });
        });
      }
      areas.forEach(function (x) {
        x.sure.forEach(function (id) { give(id, own(asked, id) ? 1 : 0); });
        // From the first version with more than lines on, every area has a comparison and a fact, also when its topics have only one for Full.
        x.must = v.line ? [] : ['pairs', 'facts'].map(function (t) { return sorted(x.rows.filter(function (r) { return r.table === t; }), function (p, q) { return RANK[p.from] - RANK[q.from]; })[0]; }).filter(Boolean);
        x.rows = x.rows.filter(function (r) { return shows(v.id, r.from) || has(x.must, r); });
        x.need = sum(x.rows, lineWords) - sum(x.must, lineWords) + 3 * HEADS;
        room -= HEADS + (v.line ? 0 : x.heads) + sum(x.must, lineWords) + x.must.length * HEADS;
      });
      if (v.line) for (i = 1; i < FRONT; i++) areas.forEach(function (x) { x.front.forEach(function (l) { if (l[i] && has(x.ids, l[i]) && !own(given, l[i]) && size(l[i], 0) <= room) give(l[i], 0); }); });
      allot(areas, Math.max(0, Math.min(room, Math.max(v.words * v.tables - sum(areas, function (x) { return sum(x.must, lineWords); }), room - sum(areas, function (x) { return sum(x.ids, function (id) { return size(id, 2) - (given[id] || 0); }); })))), v.line ? TABLE : 0);
      areas.forEach(function (x) {
        x.rows = fitting(x.rows, x.room, x.must, v.line);
        x.rows.forEach(function (r) { r.start = v.id; if (!has(x.must, r)) room -= lineWords(r); });
        room -= HEADS * (['pairs', 'facts', 'commands'].filter(function (t) { return x.rows.some(function (r) { return r.table === t; }); }).length - x.must.length);
      });
      if (!v.line) spend(room - v.words * (v.more || 0), 2);
      spend(room, 0);
      areas.forEach(function (x) { x.ids = x.ids.filter(function (id) { return own(given, id); }); });
      longer = v.id;
    });
    return out;
  }
  // sheet(o, mine, all): the cheat sheet of a plan, for all versions at once:
  //   { areas: [{ id, name, share, topics: [{ id, name, n, concepts: [{ id, from, more, parts, tag }] }], rows: [a line of a table] }] }
  // from: the first version that shows it. more: the first one that shows its parts and not only its line. parts: which of them come later than in
  // PARTS, if any. tag: the version whose tag it has. That is from, but 15 min has every topic, and only what the reports name, what is basic and
  // what the reader chose is Must know. A topic that the plan does not have is Extra. o: a plan, as in ask.js. share: the part of the plan's reports that names this area.
  // mine: the reader's changes, only what differs: { topics: { id: on }, concepts: { id: version or 'hide' }, parts: { id: version } }.
  // They lie on top: what the reader did not touch stays where the plan put it. An added topic shows its first concept from the shortest
  // version on, the next two from the second one on, and the others in Full. parts change what a card shows, not which concepts there are.
  // all: every topic that has concepts, those of the plan first and as they are there. Concepts for other jobs are in Full then.
  function sheet(o, mine, all) {
    var w = wanted(o), by = w.by, basic = w.basic, ok = w.ok, sum = 0, auto = automatic(w), from = auto.from, more = auto.more, added = at(mine, 'topics') || {}, topics = added, pins = at(mine, 'concepts') || {}, fixed = {}, hand = byHand(o), plan = Object.keys(by);
    // A concept that the reader puts into a version has all its parts from there on.
    function parted(v) { return shows(v, PARTED) ? v : PARTED; }
    function tagOf(t, id) {
      if (own(pins, id)) return pins[id];
      if (!has(plan, t.id) || !ok(id)) return at(added, t.id) && ok(id) ? from[id] : LAST;
      return from[id] === VERSIONS[0].id && t.n < 1 && !own(basic, id) && !has(hand, t.id) ? VERSIONS[1].id : from[id];
    }
    Object.keys(by).forEach(function (t) { sum += by[t]; });
    if (all) { topics = {}; Object.keys(D().topics).forEach(function (t) { topics[t] = true; }); Object.keys(from).forEach(function (id) { fixed[id] = true; }); }
    Object.keys(topics).forEach(function (t) {
      if (!topics[t]) delete by[t];
      else if (!own(by, t)) {
        by[t] = 0;
        split(at(D().topics, t)).forEach(function (id, i) { var v = i > 2 ? LAST : VERSIONS[i ? 1 : 0].id; if (!own(fixed, id) && (!own(from, id) || shows(from[id], v))) { from[id] = v; more[id] = parted(v); } });
      }
    });
    return { areas: layout(by, basic).areas.map(function (a) {
      var here = {};
      a.topics.forEach(function (t) { t.concepts = t.concepts.filter(function (id) { return pins[id] ? pins[id] !== 'hide' : all || ok(id); }).map(function (id) { here[id] = true; return { id: id, from: pins[id] || from[id] || LAST, more: pins[id] ? parted(pins[id]) : more[id] || LAST, parts: !pins[id] && auto.all[id] !== more[id] && own(auto.all, id) ? VERSIONS[RANK[auto.all[id]]].late : undefined, tag: tagOf(t, id) }; }); });
      return { id: a.id, name: a.name, share: sum ? a.n / sum : 0, topics: a.topics, rows: auto.lines.filter(function (x) { return own(here, x.id); }).map(function (x) { return { table: x.table, from: x.start || x.from, id: x.id, left: x.left, right: x.right, source: x.source }; }) };
    }) };
  }
  // ------------------------------------------------------------ the filters of the page
  // KINDS: what a sheet can be cut down to. one: the name of one piece, for the counts. cards: whole concepts. part: only this part of them.
  // tables: true for all tables, or the id of one. charts: the charts of the texts of the concepts.
  var KINDS = [
    { id: '', name: 'Everything', one: 'concept', cards: true, tables: true },
    { id: 'concepts', name: 'Concepts', one: 'concept', cards: true },
    { id: 'commands', name: 'Commands', one: 'command', tables: 'commands' },
    { id: 'facts', name: 'Facts', one: 'fact', tables: 'facts' },
    { id: 'pairs', name: 'Comparisons', one: 'comparison', part: 'vs', tables: 'pairs' },
    { id: 'charts', name: 'Charts', one: 'chart', charts: true }
  ];
  function kindOf(id) { return KINDS.filter(function (k) { return k.id === (id || ''); })[0] || KINDS[0]; }
  // The reader's parts, and the part that a kind shows alone: that one shows in every version.
  function partsFor(kind, parts) {
    var one = kindOf(kind).part, out = {};
    Object.keys(parts || {}).forEach(function (p) { out[p] = parts[p]; });
    if (one) out[one] = VERSIONS[0].id;
    return out;
  }
  // level(c, v): the version whose card the version v shows of a concept c of a sheet: v itself, or the shortest one, with only the line.
  function level(c, v) { return shows(v, c.more) ? v : VERSIONS[0].id; }
  // partsOf(c, parts): where the parts of a concept c of a sheet start: what the reader chose comes before what the sheet says.
  function partsOf(c, parts) {
    var out = {};
    [c.parts, parts].forEach(function (l) { Object.keys(l || {}).forEach(function (p) { out[p] = l[p]; }); });
    return c.parts && (!parts || !Object.keys(parts).length) ? c.parts : out;
  }
  // view(c, v, kind, parts): the card of a concept c of a sheet, with only what the kind shows of it.
  function view(c, v, kind, parts) {
    var one = kindOf(kind).part, x = card(c.id, level(c, v), partsFor(kind, partsOf(c, parts)));
    if (one) x.parts = x.parts.filter(function (p) { return p.id === one; });
    return x;
  }
  // finder(q): a function that says if a text has every typed word, each at the start of a word. Without typed words, every text passes.
  function finder(q) {
    var l = split(String(q || '').toLowerCase()).map(function (w) { return new RegExp((/^[a-z0-9]/.test(w) ? '(^|[^a-z0-9])' : '') + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); });
    return function (s) { s = String(s).replace(/\*\*|`/g, '').toLowerCase(); return l.every(function (re) { return re.test(s); }); };
  }
  // What a card shows, to look for words in it: also the smaller words, and in Full the checked texts.
  function textOf(x) {
    return [x.name, x.full].concat(flat(x.parts.map(function (p) { return (p.pieces || p.list).map(function (y) { return y.text || (word(y) ? nameOf(y) + ' ' + (word(y).full || '') : wordsOf(y)); }); }))).join(' ');
  }
  function wordsOf(ref) { return source(ref) ? once('text ' + ref, function () { var t = A().read(ref, rest(ref, {})); return title(ref) + ' ' + plain(t ? t.html : ''); }) : title(ref); }
  function byName(l, name) { function key(x) { return String(name(x)).replace(/`/g, '').toLowerCase(); } return sorted(l, function (x, y) { return key(x).localeCompare(key(y), 'en', { numeric: true }); }); }
  // pick(s, v, f, parts): what the version v shows of the sheet s with the filters f, area by area:
  //   [{ id, name, n, words, topics: [{ id, name, concepts: [{ id, from }] }], rows, charts: [{ ref, id }] }]
  // f: { area: its id, kind: an id of KINDS, sort: 'az' for A to Z, q: typed words }, each of them only if the reader chose something. n: how many
  // pieces are left. An area with none is not in the list. A to Z puts the concepts of an area into one list, but Full keeps its topics, unless
  // words are typed.
  // Typed words are looked for in what the page shows, so the texts have to be loaded before (needs).
  function pick(s, v, f, parts) {
    var k = kindOf(f.kind), find = finder(f.q), az = f.sort === 'az', seen = {}, only = s.areas.some(function (a) { return a.id === f.area; }) ? f.area : '', out;
    function name(c) { return nameOf(c.id); }
    out = s.areas.filter(function (a) { return !only || a.id === only; }).map(function (a) {
      var x = { id: a.id, name: a.name, topics: [], rows: [], charts: [], words: 0 }, n = 0;
      a.topics.forEach(function (t) {
        var l = t.concepts.filter(function (c) { return shows(v, c.from); });
        if (k.charts) l.forEach(function (c) { split(cardOf(c.id).texts).forEach(function (r) { if (own(seen, r) || !A().hasChart(r) || !find(f.q ? name(c) + ' ' + title(r) : '')) return; seen[r] = true; x.charts.push({ ref: r, id: c.id }); }); });
        if (!k.cards && !k.part) return;
        l = l.filter(function (c) { var y; if (k.cards && !f.q) return true; y = view(c, v, k.id, parts); return (k.cards || y.parts.length) && find(f.q ? textOf(y) : ''); });
        l.forEach(function (c) { x.words += words(c.id, level(c, v), partsOf(c, parts)); });
        if (l.length) x.topics.push({ id: t.id, name: t.name, concepts: az ? byName(l, name) : l });
        n += l.length;
      });
      if (az) x.topics = v === LAST && k.cards && !f.q ? byName(x.topics, function (t) { return t.name; }) : x.topics.length ? [{ id: '', name: '', concepts: byName(flat(x.topics.map(function (t) { return t.concepts; })), name) }] : [];
      if (k.tables) x.rows = a.rows.filter(function (r) { return shows(v, r.from) && (k.tables === true || r.table === k.tables) && find(f.q ? cells(r).join(' ') : ''); });
      if (az) x.rows = byName(x.rows, function (r) { return cells(r)[0]; });
      x.rows.forEach(function (r) { x.words += lineWords(r); });
      // Whole concepts are what an area counts. Its tables count when the reader looks for a word or for them.
      x.n = n + x.charts.length + (k.cards && !f.q ? 0 : x.rows.length);
      return x;
    }).filter(function (x) { return x.n; });
    return az ? byName(out, function (a) { return a.name; }) : out;
  }
  function at(o, k) { return o && own(o, k) ? o[k] : null; }
  function areaOfTopic(t) { return (window.StudyMap.groupOf(t) || {}).id || ''; }
  // Keeps the order of equals, also in older browsers.
  function sorted(l, f) { return l.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return f(a[0], b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }); }

  // choices(o, mine): every topic that has concepts, for the tab Customize: [{ id, name, topics: [{ id, name, on, auto, n, concepts:
  // [{ id, name, from, pin }] }] }]. auto: the plan has the topic. n: how often reports name it. from: where the concept starts when the
  // reader chooses nothing for it, or 'hide' for one about another job. pin: what the reader chose, or ''.
  function choices(o, mine) {
    var says = reports(o), w = wanted(o), plan = w.by, topics = at(mine, 'topics') || {}, pins = at(mine, 'concepts') || {}, from = {};
    sheet(o, { topics: topics }).areas.forEach(function (a) { a.topics.forEach(function (t) { t.concepts.forEach(function (c) { from[c.id] = c.from; }); }); });
    return (window.SUBJECTS || []).map(function (g) {
      return { id: g.id, name: g.name, topics: sorted(g.list.filter(function (t) { return own(D().topics, t.id); }).map(function (t) {
        var auto = own(plan, t.id);
        return { id: t.id, name: A().capital(A().shortName(t.id)), n: Math.floor(at(says, t.id) || 0), auto: auto, on: own(topics, t.id) ? topics[t.id] : auto, concepts: split(D().topics[t.id]).map(function (id) { return { id: id, name: nameOf(id), from: from[id] || (w.ok(id) ? LAST : 'hide'), pin: pins[id] || '' }; }) };
      }), function (x, y) { return y.n - x.n || (y.auto ? 1 : 0) - (x.auto ? 1 : 0); }) };
    }).filter(function (g) { return g.topics.length; });
  }
  // The texts and sections that these concepts of a sheet (or ids) and rows need in a version, to load before they are drawn. A line needs none.
  function needs(l, rows, v, parts) {
    var out = {};
    function add(p) { if (!word(idOf(p))) out[idOf(p)] = true; }
    l.forEach(function (x) {
      var id = x.id || x, c = cardOf(id), u = x.id ? level(x, v) : v;
      PARTS.forEach(function (p) { if (!shows(u, starts(p, partsOf(x, parts))) || (p.id === 'what' && lineOf(id, u))) return; if (p.id === 'texts') split(c.texts).forEach(function (r) { out[r] = true; }); else if (!p.list && c[p.id] !== '-') points(id, p, c[p.id]).forEach(add); });
    });
    rows.forEach(function (x) { x.source.forEach(add); });
    return Object.keys(out);
  }

  // ------------------------------------------------------------ the checked texts, for Full
  // The question pages call the parts of a text "How people fail it" or "Level 2: the code, tested". Here each has one plain name (NAMES). A part
  // that prepares for the interview, or that lists weak answers, stays out (PREPARE).
  var NAMES = { more: 'How it works', breaks: 'What goes wrong', deep: 'More detail' }, PREPARE = /prepare|before the interview|answers to avoid/i;
  // The heading of a column that holds what to answer, or of a first column with questions. An example can be a talk between two people (TALK).
  var SAYS = /^(what )?(to |you )?(ask or )?say( this| in an answer| it like this| these .*)?$|your answer|^(what )?they (often )?ask$|that follows$|^the follow-up$/i, TALK = /\b(YOU|THEY) (ASK|SAY)\b|^PROMPT\b/m;
  // The texts were written for the question pages, where the reader answers. Here nothing asks: a talk with an interviewer ("They ask: ... You say:
  // ...") stays out, a likely question with its answer, and in a section each key point in the words of the person who answers (spoken).
  var ASKED = /^(follow-up chain|likely question)/i, ANSWERED = /\byou say\b[^.?!:]{0,30}:/i;
  // spoken(text): true when somebody speaks there as "I" or "we". What stands in quotes or in `code` is not meant, and no numeral, as in "Type I".
  function spoken(text) {
    return /(^|[^\w'\u2019])(I|I['\u2019](d|ll|m|ve)|[Mm]y|[Mm]yself|[Ww]e|[Oo]ur)(?![\w'\u2019\/])/.test(plain(text).replace(/`[^`]*`|["\u201c][^"\u201d]*["\u201d]|'[^']*'(?!\w)|\b(tier|type|phase|part|class|level|title|stage|division|category|annex) I\b/gi, ' '));
  }
  // lead(x): { name, rest } of a paragraph that starts with a question in bold or in quotes, and has a plain name in data/concepts.js (heads).
  // rest: what follows the question. "No." and "Yes." answer it, so they go with it.
  var LEAD = /^\s*(?:\*\*([^*]*\?["\u201d]?)\*\*|<(b|strong)>([\s\S]*?\?["\u201d]?)<\/\2>|(["\u201c][^"\u201d]*\?["\u201d]))\s*/;
  function lead(x) {
    var m = LEAD.exec(x), name = m && at(D().heads, plain(m[1] || m[3] || m[4]).replace(/^["\u201c]|["\u201d]$/g, '').trim());
    return name ? { name: name, rest: x.slice(m[0].length).replace(/^(no|yes|often yes|often not|hardly|not yet)[.,:]\s+(?!and\b|but\b)(\S)/i, function (all, a, b) { return b.toUpperCase(); }) } : null;
  }
  // The sentences of a piece of HTML. A tag that is open at the end of a sentence takes the next one along.
  function pieces(html) {
    var out = [], open = '';
    html.replace(/([.!?]["\u201d)]*)\s+(?=(?:<[a-z][^>]*>)*["\u201c(]*[A-Z0-9])/g, '$1\n').split('\n').forEach(function (x) {
      open += (open ? ' ' : '') + x;
      if ((open.match(/<[a-z]/g) || []).length === (open.match(/<\//g) || []).length) { out.push(open); open = ''; }
    });
    return open ? out.concat(open) : out;
  }
  function plain(h) { return String(h || '').replace(/<code>([\s\S]*?)<\/code>/g, '`$1`').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
  // rest(ref, shown): a text or a section without the sentences that stand on the page already (shown: { pointer: true }) and without those that
  // never show here (drop, and advice for an interview). A list, a table or an example that has nothing left goes too.
  function rest(ref, shown) {
    var t = source(ref), G = (window.INTERVIEW || {})[ref.slice(0, ref.indexOf('#'))] || {}, gone = {}, out = {}, head = '', chain = false, k;
    if (!t) return null;
    Object.keys(shown || {}).concat(split(D().drop)).forEach(function (p) {
      var m = /^(.*):(\d+)\/(\d+)(?:-(\d+))?$/.exec(p), i;
      if (p.indexOf(ref + '.')) return;
      if (!m) { gone[p] = true; read(p).forEach(function (x) { gone[x.from] = true; }); }
      else for (i = Number(m[3]); i <= Number(m[4] || m[3]); i++) gone[m[1] + ':' + m[2] + '/' + i] = true;
    });
    function says(x) { return !advises(ref, x) && (free(ref) || !ASKED.test(x)); }
    // A question and its spoken answer go together.
    function talk(x) { return !free(ref) && ANSWERED.test(plain(x)); }
    // A text without its sentences of advice. Without its first sentence, the others say nothing, so advice there takes all of it along.
    function calm(x) {
      var q = !free(ref) && lead(x), l = q ? sentences(q.rest) : sentences(x);
      if (talk(x)) return '';
      if (q) return named(q, l, '**');
      return !l.length || l.every(says) ? x : says(l[0]) ? l.filter(says).join(' ') : '';
    }
    // A paragraph with its plain name in place of the question, and l, the sentences behind it. The name says what they are about, so also
    // without its first sentence the rest is worth reading.
    function named(q, l, mark) {
      var ok = l.filter(function (x) { return says(plain(x)); }), rest = ok.length === l.length ? q.rest : ok.join(' ');
      return q.name === '-' || !rest ? '' : mark + q.name + '.' + mark.replace('<', '</') + ' ' + rest;
    }
    // One sentence of an item goes only when it never shows, or when the whole item stands on the page: half an item reads badly.
    function item(f, y, i) {
      var id = ref + '.' + f + ':' + (i + 1), l, never;
      if (own(gone, id)) return null;
      if (typeof y !== 'string') return block(y);
      l = sentences(y).map(function (x, j) { return { text: x, at: id + '/' + (j + 1) }; });
      never = l.filter(function (x) { return dropped(x.at); });
      if (l.every(function (x) { return own(gone, x.at); })) return null;
      return calm(never.length ? l.filter(function (x) { return !has(never, x); }).map(function (x) { return x.text; }).join(' ') : y);
    }
    // A heading of a column that speaks to a candidate ("My choice") has its plain name in heads too.
    function column(h) { return !free(ref) && own(D().heads, h) ? D().heads[h] : says(h) ? h : ''; }
    // from: the number of the first row, for a table that pointers name.
    function table(x, from) {
      var rows = x.rows.filter(function (r, i) { return !from || !own(gone, ref + '.table:' + (from + i)); }), heads = x.head || [], keep = heads.map(function (h) { return free(ref) || !SAYS.test(h); });
      function cut(l) { return l.filter(function (c, i) { return keep[i] !== false; }); }
      if (keep[0] === false) return null;
      rows = rows.filter(function (r) { return says(r[0]); }).map(function (r) { return cut(r).map(calm); }).filter(function (r) { return r.slice(1).some(Boolean); });
      return rows.length ? { head: cut(heads).map(column), rows: rows } : null;
    }
    // A list, a table or an example inside a text. A heading that is about the interview goes, and what stands under it stays.
    function block(y) {
      var x = {}, k;
      if (Array.isArray(y)) { x = y.map(calm).filter(Boolean); return x.length ? x : null; }
      for (k in y) if (own(y, k)) x[k] = y[k];
      ['title', 'label'].forEach(function (k) { if (x[k]) x[k] = says(x[k]) ? x[k].replace(/^worked scenario/i, 'Worked example') : k === 'label' ? 'Example' : ''; });
      if (x.items) return (x.items = x.items.map(calm).filter(Boolean)).length ? x : null;
      if (x.head) { y = table(x); if (!y) return null; x.head = y.head; x.rows = y.rows; return x; }
      if (x.code && !free(ref) && (!says(x.code) || TALK.test(x.code))) return null;
      if (x.note) x.note = calm(x.note);
      return x;
    }
    function items(f, l, from) { return l.map(function (y, i) { return item(f, y, from - 1 + i); }).filter(Boolean); }
    for (k in t) if (own(t, k)) out[k] = t[k];
    ['points', 'trap', 'deep', 'breaks', 'checks', 'more', 'frame'].forEach(function (f) { if (Array.isArray(t[f])) out[f] = items(f, t[f], 1); });
    if (t.parts && !free(ref)) out.points = out.points.filter(function (x) { return !spoken(x); });
    if (!t.parts) {
      out.what = sentences(t.what).filter(function (x, i) { return !own(gone, ref + '.what:' + (i + 1)) && says(x); }).join(' ');
      if (t.table) out.table = table(t.table, 1);
      if (t.ex) out.ex = own(gone, ref + '.ex') ? null : block(t.ex);
      out.see = '';
      out.labels = {};
      for (k in G.labels) if (own(G.labels, k)) out.labels[k] = G.labels[k];
      if (!free(ref)) {
        Object.keys(NAMES).forEach(function (f) { if (out.labels[f]) out.labels[f] = NAMES[f]; });
        if (PREPARE.test(out.labels.checks)) out.checks = null;
      }
      if (out.checks && !out.checks.length) out.checks = null;
      return out;
    }
    // A part that stands above already goes, and its heading goes on to the next part that has none.
    out.parts = [];
    t.parts.forEach(function (p) {
      var q = {}, k;
      // What stands under a follow-up chain goes with it, up to the next heading.
      if (p.h) chain = !free(ref) && ASKED.test(p.h);
      if (chain) return;
      for (k in p) if (own(p, k)) q[k] = p[k];
      if (p.p) q.p = item('deep', p.p, p.at - 1);
      ['ul', 'ol'].forEach(function (k) { if (p[k]) q[k] = items('deep', p[k], p.at); });
      if (p.table) q.table = table(p.table, p.at);
      head = p.h && says(p.h) ? p.h : p.h ? '' : head;
      if ((p.p && !q.p) || (p.ul && !q.ul.length) || (p.ol && !q.ol.length) || (p.table && !q.table) || (p.code && !says(p.code))) return;
      q.h = head; head = '';
      out.parts.push(q);
    });
    // An older section has its longer text as HTML: a box, a heading, the smallest list item or paragraph, or a line of a table with advice goes.
    function tagged(re, x) {
      return x.replace(re, function (y) {
        var m = /^(<[^>]+>)([\s\S]*)(<\/\w+>)$/.exec(y), l = pieces(m[2]), made = l.filter(function (s) { return !NOTE.test(plain(s)); }), z, q;
        if (made.length < l.length) { m[2] = made.join(' '); y = m[1] + m[2] + m[3]; }
        if (!m[2]) return '';
        z = y.replace(/<[^>]+>/g, ' ').trim(); q = !free(ref) && lead(m[2]);
        if (q && !talk(z)) { z = named(q, pieces(q.rest), '<b>'); return z && m[1] + z + m[3]; }
        return says(z) && !talk(z) ? y : '';
      });
    }
    k = 0;
    out.html = t.html.replace(PARA, function (y) { return own(gone, ref + '.html:' + (++k)) ? '' : y; });
    if (t.trap.length) out.html = out.html.replace(/<div class="callout[^"]*">\s*<span class="label">Common trap<\/span>(?:(?!<div\b)[\s\S])*?<\/div>/g, '');
    out.html = tagged(/<(h[34])\b[^>]*>(?:(?!<\/\1>)[\s\S])*<\/\1>/g, out.html.replace(/<div class="callout[^"]*">\s*<span class="label">([^<]*)<\/span>(?:(?!<div\b)[\s\S])*?<\/div>/g, function (x, label) { return says(label) ? x : ''; }));
    out.html = tagged(/<(tr)\b[^>]*>(?:(?!<\/tr>)[\s\S])*<\/tr>/g, tagged(/<(li|p)\b[^>]*>(?:(?!<\/?(?:li|p)\b)[\s\S])*<\/\1>/g, out.html)).replace(/(<th\b[^>]*>)([^<]*)(?=<\/th>)/g, function (x, open, h) { return open + column(h); }).replace(/<table\b[^>]*>(?:(?!<td\b|<\/table>)[\s\S])*<\/table>/g, '');
    return out;
  }
  function title(ref) { var t = source(ref); return at(D().titles, ref) || (t && t.title) || ((ref.indexOf('#') < 0 && A().q(ref, null)) || {}).title || ''; }

  // there(p): true when a pointer names something that can be left out: a sentence, a row, or a whole list, table or example (se#rfp.ex).
  function there(p) { var m = /^([^\s.]+)\.(\w+)(?::(\d+))?$/.exec(p), x = m && source(m[1]), f = x && x[m[2]]; return !!(read(p).length || (f && (!m[3] || f[m[3] - 1]))); }

  window.Concepts = { advises: advises, spoken: spoken, talks: talks, there: there, KINDS: KINDS, kindOf: kindOf, partsFor: partsFor, view: view, pick: pick, lines: lines, cells: cells, choices: choices, needs: needs, nameOf: nameOf, rest: rest, title: title, sheet: sheet, PARTS: PARTS, VERSIONS: VERSIONS, shows: shows, read: read, sentences: sentences, word: word, card: card, longs: longs, speller: speller, areaOf: areaOf };
})();
