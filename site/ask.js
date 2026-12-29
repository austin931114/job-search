// The question engine: window.Ask. The unit is one interview question with its answer. learn.html, mock.html, plan.html,
// practice.html and topics.html draw their pages from it. It holds no texts of its own, only short names for the titles of sets:
//   the answers    the topics and patterns of data/interview/ and the sections of data/guide/, found through data/subjects.js
//   how often      data/asked.js, and where in data/asked-src.js (tools/build-asked.mjs makes both from the reports in
//                  research_notes/Asked questions by job)
//   the plan       plan.js: job families, rounds, employer cards, mixes, the clock and the ticks
//   the ratings    the answer log of common.js, with the kind and the keys of interview.js ("say", "network#t-dns", "sec:dai-sql")
// A ref names one question, as in read and deeper of data/subjects.js: "network#dns", "network#p-partial" or "dai-sql".
// A task (a fault to find, a talk with a customer) has a ref too, as in cases of data/subjects.js: "network#nsc-17".
// data/moved.js, when it is there, says where a merged question or topic went (window.MOVED). Every function follows it.
// data/charts/, when it is there, has charts for questions: index.js names the file of each one (window.CHART_FILES).
//
// In a page, after common.js, map.js, plan.js and learn/review.js:
//   Ask.ready(function (R) { Ask.load(refs, function () { box.innerHTML = Ask.q(refs[0]).short; Ask.fix(box); }); });
// title, ask, also, topicName, freqText and trapName are plain text: escape them. short, points, trap, next, chart, deep, media
// and sources are HTML.
(function () {
  'use strict';
  function P() { return window.Prep; }
  function M() { return window.StudyMap; }
  function SP() { return window.StudyPlan; }
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  // Names come from addresses too, and "constructor" is a name that every plain object has. So: look up only what an object owns,
  // and keep the engine's own tables without a prototype.
  function at(o, k) { return own(o, k) ? o[k] : undefined; }
  function table() { return Object.create(null); }
  function subject(id) { var s = M().subject(id); return s && s.id === id ? s : null; }
  function mixOf(name) { return own(SP().mixes(), name) ? SP().mixOf(name) : null; }
  // What the owner chose for a plan: saved under a name (o.mix), or not saved yet (o.choices). null for the standard plan of a job.
  function choicesOf(o) { return o.choices ? SP().choices(o.choices) : o.mix ? mixOf(o.mix) : null; }
  function split(s) { return (s || '').split(/\s+/).filter(Boolean); }
  function uniq(a) { var seen = {}; return a.filter(function (x) { if (own(seen, x)) return false; seen[x] = true; return true; }); }
  function flat(a) { return [].concat.apply([], a); }
  // A stable order: by(a, b), then the place in the list.
  function sorted(list, by) { return list.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return by(a[0], b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }); }

  // ------------------------------------------------------------ refs, keys and topics
  function follow(map, x) { for (var i = 0; i < 10 && own(map, x) && map[x] !== x; i++) x = map[x]; return x; }
  function moved(ref) { return follow((window.MOVED || {}).parts, ref); }
  function movedTopic(id) { return follow((window.MOVED || {}).topics, id); }
  // The key of a question in the answer log (saidKeys in plan.js). A pattern had none before: its key is its ref.
  function keyOf(ref) { var i = ref.indexOf('#'); return i < 0 ? 'sec:' + ref : ref.slice(i + 1).indexOf('p-') === 0 ? ref : ref.slice(0, i) + '#t-' + ref.slice(i + 1); }
  function refOf(key) { return moved(key.indexOf('sec:') === 0 ? key.slice(4) : key.replace('#t-', '#')); }
  function place(ref) { return at(window.PLACES, ref.indexOf('#') < 0 ? ref : keyOf(ref)) || null; }

  // Everything that depends only on the data files: the topic of each ref, and the reports of each ref.
  var IX = null;
  function index() {
    if (IX && IX.s === window.SUBJECTS && IX.m === window.MOVED && IX.a === window.ASKED) return IX;
    IX = { s: window.SUBJECTS, m: window.MOVED, a: window.ASKED, topicOf: table(), read: table(), deeper: table(), cases: table(), caseOf: table(), asked: table(), lists: table() };
    var all = flat((window.SUBJECTS || []).map(function (g) { return g.list; }));
    // First the refs that are still in use, then the merged ones, so that a question stays in its own topic.
    [false, true].forEach(function (merged) {
      ['read', 'deeper', 'cases'].forEach(function (f) {
        var of = f === 'cases' ? IX.caseOf : IX.topicOf;
        all.forEach(function (s) {
          var id = movedTopic(s.id), l = IX[f][id] = IX[f][id] || [];
          split(s[f]).forEach(function (x) { var r = moved(x); if ((r !== x) === merged && !own(of, r)) { of[r] = id; l.push(r); } });
        });
      });
    });
    var q = (window.ASKED || {}).q || {};
    Object.keys(q).forEach(function (r) {
      var to = moved(r), x = q[r], o = IX.asked[to];
      IX.asked[to] = !o ? { ask: x.ask || '', also: x.also || [], n: x.n || 0 }
        : { ask: (o.n >= (x.n || 0) ? o.ask : x.ask) || o.ask || x.ask || '', also: uniq(o.also.concat(x.also || [])), n: o.n + (x.n || 0) };
    });
    return IX;
  }
  function asked(ref) { return index().asked[ref] || { ask: '', also: [], n: 0 }; }
  // Where a question was asked: at most 3 pages, as [label, address]. None before load() has brought data/asked-src.js.
  function askedAt(ref) {
    var I = index(), S = window.ASKED_SRC;
    if (!S) return [];
    if (I.from !== S) { I.from = S; I.at = table(); Object.keys(S.q).forEach(function (r) { var to = moved(r); I.at[to] = (I.at[to] || []).concat(S.q[r].map(function (i) { return S.src[i]; })).slice(0, 3); }); }
    return I.at[ref] || [];
  }
  // The topic of a question or of a task.
  function topicOf(ref) { ref = moved(ref); return index().topicOf[ref] || index().caseOf[ref] || ''; }
  function isTask(ref) { return own(index().caseOf, ref); }
  // How important the site calls a part: a topic has a tag, a pattern counts as More important, and so does a section to read.
  function impOf(ref) {
    var p = place(ref), t = p && p[2];
    return t || ((index().read[topicOf(ref)] || []).indexOf(ref) >= 0 ? 'more' : 'less');
  }

  // ------------------------------------------------------------ how often
  // n: the reports that name a question, of: all reports on that job family and round. Very often: 1 in 10 of them, and at least 4.
  // Often: 1 in 20, and at least 2. Sometimes: any report. Likely: no report, but postings or the study sheets name its topic.
  var FREQ = ['Likely', 'Asked sometimes', 'Asked often', 'Asked very often'];
  function freqOf(n, of) { return n >= 4 && n * 10 >= of ? 3 : n >= 2 && n * 20 >= of ? 2 : n ? 1 : 0; }
  // The rows of a job family and round in asked.js, as [ref, reports for this round, freq, reports for its other rounds].
  function reported(fam, kind) {
    var A = window.ASKED || {}, of = at(at(A.of, fam), kind) || 0;
    return (at(at(A.jobs, fam), kind) || []).map(function (x) { return [x[0], x[1], x[1] ? freqOf(x[1], of) : x[2] ? 1 : 0, x[2] || 0]; });
  }
  // Without a plan, a question is asked as often as in the job family and round where it comes most.
  function best(ref) {
    var I = index();
    if (!I.best) { I.best = table(); Object.keys((window.ASKED || {}).jobs || {}).forEach(function (f) { Object.keys(window.ASKED.jobs[f]).forEach(function (k) { reported(f, k).forEach(function (x) { var r = moved(x[0]); I.best[r] = Math.max(I.best[r] || 0, x[2]); }); }); }); }
    return I.best[ref] || (asked(ref).n ? 1 : 0);
  }

  // ------------------------------------------------------------ loading
  // The files that these questions need: those of their topics (data/picks.js), in the order of data/files.js, then the terms,
  // the diagrams and the videos, the charts of these questions, and the scripts that draw the answers.
  function files(refs) {
    var F = window.DATA_FILES || {}, nr = {}, n = 0, want = {};
    Object.keys(F).forEach(function (k) { F[k].forEach(function (f) { nr[f] = n++; }); });
    uniq([].concat(refs || []).map(topicOf)).filter(Boolean).forEach(function (id) { split(M().picks(id).files).forEach(function (f) { want['data/' + f + '.js'] = true; }); });
    var texts = Object.keys(want).sort(function (a, b) { return nr[a] - nr[b]; });
    return texts.concat(P().kinds(['terms', 'diagrams', 'media']), uniq([].concat(refs || []).map(function (r) { return at(window.CHART_FILES, chartKey(r)); }).filter(Boolean)), window.Sections ? [] : ['sections.js'], window.InterviewGuide ? [] : ['interview.js']);
  }
  // load(refs, cb, opts), for questions and tasks: one load at a time, so that no file runs twice. fetchFiles skips the files that
  // are there already. opts.src false: the page does not say where a question was asked, so that file stays away. Tasks have none.
  var waiting = [], busy = false;
  // The words are the same for every set, so they come as a pack of their own, and the browser has it from the first time on.
  function load(refs, cb, opts) {
    var same = P().kinds(['terms', 'diagrams', 'media']), l = files(refs).concat((opts && opts.src === false) || ![].concat(refs || []).some(isQuestion) ? [] : ['data/asked-src.js']);
    queue(same); queue(l.filter(function (f) { return same.indexOf(f) < 0; }), cb);
  }
  function isQuestion(ref) { return topicOf(ref) && !isTask(ref); }
  function queue(list, cb) { waiting.push([list, cb]); if (!busy) nextLoad(); }
  function nextLoad() {
    var x = waiting.shift();
    if (!x) return;
    busy = true;
    P().fetchFiles(x[0], function () { window.GLOSSARY_ALL = window.GLOSSARY || []; busy = false; if (x[1]) x[1](); if (!busy) nextLoad(); });
  }
  // ready(fn, opts): Prep.ready with what every page of the engine needs: the map, the plan, asked.js, the employer card of the
  // plan in the address, the index of the charts (it may be missing), and the answer log of all devices. It starts the clock of that
  // plan. opts: need, more and gloss as in Prep.ready.
  function ready(fn, opts) {
    opts = opts || {};
    P().ready(function (R) { P().answers(function (log) { var o = SP().here(); if (o) SP().startClock(o); useLog(log); fn(R); }); }, {
      need: uniq(['map', 'plan'].concat(opts.need || [])), gloss: opts.gloss,
      more: function (R) { return uniq(['data/asked.js', 'data/charts/index.js'].concat(SP().cardFiles(SP().here()), opts.more ? opts.more(R) || [] : [])); }
    });
  }

  // ------------------------------------------------------------ the answer to one question
  // The part itself, or null while its file is not loaded.
  function part(ref) {
    var i = ref.indexOf('#'), G, x;
    if (i < 0) return (window.GUIDE || []).filter(function (s) { return s.id === ref; })[0] || null;
    G = at(window.INTERVIEW, ref.slice(0, i)); x = ref.slice(i + 1);
    if (!G) return null;
    return x.indexOf('p-') === 0 ? (G.patterns || []).filter(function (p) { return 'p-' + p.id === x; })[0] || null : (G.topics || []).filter(function (t) { return t.id === x; })[0] || null;
  }
  function plain(s) { return String(s || '').replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/<[^>]+>/g, ' ').replace(/[`]|\*\*/g, '').replace(/\s+/g, ' ').trim(); }
  function noCites(html) { return html.replace(/\s*<sup class="cite">[\s\S]*?<\/sup>/g, ''); }
  // The first sentences of a text, up to about max words.
  function first(text, max) {
    var out = '', n = 0;
    (String(text || '').match(/.+?[.!?]["\])]*(?=\s+["\[A-Z`*]|$)/g) || [String(text || '')]).some(function (s) { var w = split(s).length; if (n && n + w > max) return true; out += (out ? ' ' : '') + s.trim(); n += w; return false; });
    return (out.match(/<[a-z]/g) || []).length === (out.match(/<\//g) || []).length ? out : text;
  }
  // The texts still say the tags of the old pages and the names of their parts. The same in the words of this site.
  var WORDS = [[/\b(is|are|it's|also|as|be|was|look|looks|stay|stays|becomes|(?:makes?|made) (?:this|it|them))((?:\s|<[^>]+>)+)(More|Less) important\b/g, function (all, a, b, x) { return a + b + (x === 'More' ? 'important' : 'less important'); }],
    [/(^|>)(\s*)(?:More important|Less important|Can skip): (\w)/g, function (all, a, b, c) { return a + b + c.toUpperCase(); }], [/\b(More|Less) important for\b/g, function (all, x) { return 'Matters ' + (x === 'More' ? 'most' : 'less') + ' for'; }],
    [/\bnot Can skip\b/g, 'but not useless'], [/\bCan skip for\b/g, 'Not needed for'], [/(^|>\s*|[.:] )Can skip\b/g, '$1Not needed'], [/(^|>|[.:] )(More|Less) important\b/g, function (all, a, x) { return a + 'Matters ' + x.toLowerCase(); }], [/\bMore important\b/g, 'important'], [/\bLess important\b/g, 'less important'], [/\bCan skip\b/g, 'not needed'],
    [/\bWorked scenario\b/g, 'Worked example'], [/\b(this|This) (?:interview |study )?guide\b/g, '$1 site'], [/\b(this|This) section\b/g, '$1 text'], [/\bthe subject (?=<a |&quot;)/g, 'the topic '], [/\b(this|This) subject\b/g, '$1 topic']];
  // No tags, no timers, no quiz buttons, and headings that fit under "More detail".
  function clean(html) {
    html = WORDS.reduce(function (h, w) { return h.replace(w[0], w[1]); }, html.replace(/\s*<span class="tier[^>]*>[^<]*<\/span>/g, ''));
    return html.replace(/ data-imp="[^"]*"/g, '').replace(/<a [^>]*data-qbtn=[\s\S]*?<\/a>/g, '')
      .replace(/<div class="row"[^>]*>\s*<\/div>/g, '').replace(/<(\/?)h4\b/g, '<$1h3');
  }
  // Is there a page to draw on? Without one (in the tests), a diagram or a video stays a placeholder that Prep.mount fills.
  function drawn() { return !!document.createElement('div').querySelector; }
  function figures(html) {
    return html.replace(/<div data-diagram="([^"]*)"><\/div>/g, function (all, id) {
      var D = window.DIAGRAMS, f = drawn() && D && D.list && D.list[id] ? D.figure(id) : null;
      return f ? f.outerHTML : all;
    });
  }
  function links(html) { return html.replace(/(<a\b[^>]*\shref=")([^"]*)(")/g, function (all, a, h, b) { return a + P().esc(old(h.replace(/&amp;/g, '&'))) + b; }); }
  // The videos and the reading that a section names, taken out of its text.
  function mediaOf(html, out) {
    return html.replace(/<div class="card learn" data-media="([^"]*)">\s*<\/div>/g, function (all, key) {
      var X = (window.MEDIA || {})[key], box;
      if (!X || !((X.videos || []).length || (X.docs || []).length)) return '';
      if (!drawn()) { out.push('<div data-media="' + key + '"></div>'); return ''; }
      box = document.createElement('div');
      box.appendChild(P().media(key));
      out.push(box.innerHTML.replace(/<p class="learn-note">[\s\S]*?<\/p>/, ''));
      return '';
    });
  }
  function sourceList(list) {
    return list.length ? '<ol class="srclist">' + list.map(function (s) { return '<li><a href="' + P().esc(s.u) + '" target="_blank" rel="noopener">' + P().esc(s.t) + '</a></li>'; }).join('') + '</ol>' : '';
  }
  // Where another part is, for the links under "More on this site".
  function spot(key) {
    var ref = refOf(key), id = topicOf(ref), p = place(ref);
    return p && id ? { title: p[0], guide: M().subject(id).name, href: href.learn({ topic: id, q: ref }) } : null;
  }
  // The text of a topic without its question and its spoken answer. other: fields to change first. The sources of the spoken answer come first in
  // the list of sources.
  function deepOf(pen, t, other) {
    var rest = {}, k; for (k in t) if (own(t, k)) rest[k] = t[k];
    for (k in other) if (own(other, k)) rest[k] = other[k];
    pen.answer(t); if (t.s) pen.cite(t.s);
    return pen.deep(rest);
  }
  // read(ref, t): a checked text to read, for the cheat sheet (read.js): { title, html, sources }. Its question, its spoken answers, its
  // key points for an answer, its follow-up questions and its key terms stay out. t: the text itself, when a part of it stands elsewhere on the page
  // already (Concepts.rest). A section of the study guide has key points, a longer text and mistakes, and a pattern has steps. sources: a list
  // of { u, t }.
  function read(ref, t) {
    var x, G, page = { order: [], number: {}, place: spot }, pen, h;
    ref = moved(ref); x = t || window.Concepts.rest(ref, {});
    if (!x) return null;
    if (ref.indexOf('#') < 0) return readSection(q(ref).title, x);
    if (ref.indexOf('#p-') > 0) return { title: q(ref).title, html: '<ul>' + x.frame.map(function (y) { return '<li>' + noCites(P().fmt(y)) + '</li>'; }).join('') + '</ul>', sources: (Array.isArray(x.sources) ? x.sources : []).map(function (s) { return { u: s.url, t: s.title }; }) };
    G = Object.create(window.INTERVIEW[ref.slice(0, ref.indexOf('#'))]); G.labels = x.labels;
    pen = window.InterviewGuide.pen(G, page);
    h = deepOf(pen, x, { terms: null }).replace(/<p class="what">\s*<\/p>/, '');
    if (x.s) pen.cite(x.s);
    return { title: P().fmt(x.title), html: figures(links(clean(noCites(h)))), sources: page.order };
  }
  function readSection(title, t) {
    var F = P().fmt, sources = (Array.isArray(t.sources) ? t.sources : []).map(function (s) { return { u: s.url, t: s.title }; });
    function list(l) { return l.length ? '<ul>' + l.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul>' : ''; }
    return { title: title, html: figures(links(clean(noCites(list(t.points) + t.parts.map(window.Sections.block).join('') + (t.trap.length ? '<h3>Wrong and right</h3>' + list(t.trap) : '') + reading(t.html, sources))))), sources: sources };
  }
  // Takes out each div that starts with this tag, with everything in it.
  function withoutDivs(html, tag) {
    var m, n, x, re = /<(\/?)div\b[^>]*>/g;
    while ((m = tag.exec(html))) {
      re.lastIndex = m.index; n = 0;
      do { x = re.exec(html); n += x ? (x[1] ? -1 : 1) : 0; } while (x && n);
      html = html.slice(0, m.index) + (x ? html.slice(re.lastIndex) : '');
    }
    return html;
  }
  // The longer text of an older section, to read: without the parts to say out loud, the follow-up questions, the test at the end, the terms, the
  // videos and the buttons. Its lines of sources go to the list. A heading with nothing under it goes too.
  function reading(html, sources) {
    [/<div class="card recall"/, /<div class="card learn"/, /<div class="row"/, /<div class="callout">\s*<span class="label">Say it in/].forEach(function (tag) { html = withoutDivs(html, tag); });
    html = html.replace(/<details\b[\s\S]*?<\/details>/g, '').replace(/<p class="small"><b>Key terms:<\/b>[\s\S]*?<\/p>/g, '').replace(/<a class="btn[\s\S]*?<\/a>/g, '').replace(/<p class="[^"]*muted[^"]*">\s*(?:<b>)?Sources?:[\s\S]*?<\/p>/g, function (x) {
      (x.match(/<a [^>]*href="[^"]+"[^>]*>[\s\S]*?<\/a>/g) || []).forEach(function (a) { var u = /href="([^"]+)"/.exec(a)[1].replace(/&amp;/g, '&'); if (!sources.some(function (s) { return s.u === u; })) sources.push({ u: u, t: plain(a) }); });
      return '';
    }).replace(/class="card"/g, '').replace(/<(ul|ol)\b[^>]*>\s*<\/\1>/g, '');
    for (var was = ''; was !== html;) { was = html; html = html.replace(/<h([34])\b[^>]*>(?:(?!<\/h\1>)[\s\S])*<\/h\1>\s*(?=<h3|<\/div>|$)/g, ''); }
    return html;
  }
  function drawTopic(ref, t) {
    var G = window.INTERVIEW[ref.slice(0, ref.indexOf('#'))], page = { order: [], number: {}, place: spot }, pen = window.InterviewGuide.pen(G, page);
    function txt(s) { return noCites(pen.txt(s)); }
    var o = { basis: t.basis, short: txt(t.short || first(t.a || t.what, 75)), points: (t.points || []).map(txt), trap: (t.breaks || []).slice(0, 2).map(txt), trapName: /wrong|mistake|trap/i.test((G.labels || {}).breaks || '') ? MISTAKE : 'What goes wrong', next: (t.next || []).map(function (x) { return { q: P().fmt(x.q), a: txt(x.a) }; }) };
    // The pen's deep dive, from the first line to its test, with the mistakes that are not shown above.
    var h = deepOf(pen, t, { breaks: (t.breaks || []).slice(2) });
    if (o.points.length < 3) o.points = o.points.concat((t.breaks || []).concat(t.checks || [], t.deep || []).map(txt)).slice(0, 5);
    o.deep = (t.short ? '<h3>The full answer</h3>' + pen.answer(t) : '') + h + (t.why ? '<p class="small muted">' + pen.txt(t.why) + '</p>' : '');
    if (t.s) pen.cite(t.s);
    o.sources = sourceList(page.order);
    return o;
  }
  function drawPattern(ref, p) {
    var G = window.INTERVIEW[ref.slice(0, ref.indexOf('#'))], page = { order: [], number: {}, place: spot }, pen = window.InterviewGuide.pen(G, page);
    function txt(s) { return noCites(pen.txt(s)); }
    var qs = p.qs || [], lead = qs.filter(function (q) { return q.imp === 'more'; })[0] || qs[0] || {}, others = qs.filter(function (q) { return q !== lead; });
    // short: a 30-second answer of its own. Without one, the first sentences of its first question.
    return { basis: lead.basis, short: txt(p.short || first(lead.a, 75)), points: (p.frame || []).slice(0, 5).map(txt), trap: [], next: others.map(function (q) { return { q: P().fmt(q.q), a: txt(first(q.a, 60)) }; }),
      deep: '<p class="what">' + pen.txt(p.ask) + '</p>' + ((p.frame || []).length > 5 ? pen.list(p.frame.slice(5)) : '') + (p.word ? '<p>' + pen.txt(p.word) + '</p>' : '') + (p.table ? pen.table(p.table.head, p.table.rows.map(function (r) { return r.map(pen.txt); })) : '') +
        [lead].concat(others).filter(function (q) { return q.a; }).map(function (q) { return '<h3>' + P().fmt(q.q) + '</h3>' + pen.answer(q); }).join(''), sources: sourceList(page.order) };
  }
  // The older sections have no short answer. They hold questions with a spoken answer ("Say it in 60 seconds") and with
  // follow-ups. The first of them is the question of the section: { box, ask, a, next: [{ box, q, a }] }.
  function bare(x) { x = x.trim(); var n = x.split('"').length - 1; return /^".*"$/.test(x) ? x.slice(1, -1).trim() : n % 2 && x.charAt(0) === '"' ? x.slice(1) : x; }
  function spoken(html) {
    var re = /<div class="callout">\s*<span class="label">Say it in[^<]*<\/span>([\s\S]*?)<\/div>/g, m, b, rest;
    while ((m = re.exec(html || ''))) {
      b = /<b>([\s\S]*?)<\/b>([\s\S]*)$/.exec(m[1]);
      if (!b || /:$/.test(plain(b[1]))) continue;
      rest = html.slice(m.index + m[0].length).split('Say it in')[0];
      return { box: m[0], ask: bare(plain(b[1])), a: bare(b[2].replace(/<\/?p[^>]*>/g, ' ').replace(/\s+/g, ' ')), next: (rest.match(/<details class="model">\s*<summary>Follow-up[\s\S]*?<\/details>/g) || []).slice(0, 5).map(function (d) {
        var x = /<summary>(?:Follow-up \d+: )?([\s\S]*?)<\/summary>([\s\S]*)<\/details>$/.exec(d); return { box: d, q: bare(clean(x[1])), a: x[2].trim() };
      }) };
    }
    m = /<strong>They ask:<\/strong>([\s\S]*?)<strong>You say:<\/strong>([\s\S]*?)<\/li>/.exec(html || '');
    return m ? { box: '', ask: plain(m[1]), a: bare(m[2]), next: [] } : null;
  }
  // The answers that a text gives as "Say:" or "You say:", and those to follow-ups, one or two sentences each.
  function lines(html, sp) {
    return (html.match(/<(b|strong)>(?:You say|Say):<\/\1>[\s\S]*?<\/li>/g) || []).map(function (x) { return x.replace(/^[\s\S]*?:<\/\w+>|<\/li>$/g, ''); }).concat(((sp && sp.next) || []).map(function (x) { return x.a.replace(/<pre[\s\S]*?<\/pre>|<\/?(p|ul|ol|li)\b[^>]*>/g, ' '); })).map(function (x) { return bare(first(x.replace(/\s+/g, ' ').trim(), 25)); });
  }
  function drawSection(ref, g) {
    var F = P().fmt, b = window.Sections.byPart(g), sh = b.short[0], out = [], html = g.html || '', sp = sh ? null : spoken(html);
    function items(l) { return flat(l.map(function (x) { return x.ul || x.ol || []; })); }
    function untagged(x) { var y = {}, k; for (k in x) if (own(x, k) && k !== 'tier') y[k] = x[k]; return y; }
    var one = /<span class="label">In one minute<\/span>([\s\S]*?)<\/div>/i.exec(html), told = one ? (one[1].match(/<(li|p)\b[^>]*>[\s\S]*?<\/\1>/g) || []).map(function (x) { return x.replace(/^<[^>]+>|<\/(li|p)>$/g, '').trim(); }) : [];
    var sum = (g.summary || []).map(F).concat(told), pts = items(b.points).map(F);
    var o = { short: sh ? F(sh.p || '') : sp ? first(sp.a, 75) : sum[0] || F(g.sub || ''), points: (pts.length ? pts : !sp && sum.length > 3 ? sum.slice(1, 6) : sum).slice(0, 5), next: items(b.followups).map(function (x) {
      var m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(x); return { q: F(m ? m[1] : x), a: m ? F(m[2]) : '' };
    }) };
    if (o.points.length < 3) o.points = o.points.concat(lines(html, sp)).slice(0, 5);
    // What is shown above leaves the rest of the text.
    if (sp) {
      if (!o.next.length) { o.next = sp.next; sp.next.forEach(function (x) { html = html.replace(x.box, ''); }); }
      if (o.short === sp.a) html = html.replace(sp.box, '');
    }
    if (one && !pts.length && sum.length <= 5) html = html.replace(/<div class="callout">\s*<span class="label">In one minute<\/span>[\s\S]*?<\/div>/, '');
    var traps = b.trap.filter(function (x) { return x.trap; });
    o.trap = traps.slice(0, 2).map(function (x) { return F(x.trap); });
    var rest = { id: g.id, title: g.title, summary: sh || pts.length ? g.summary : null, blocks: b.deep.concat(b.other, b.short.slice(1), traps.slice(2), b.trap.filter(function (x) { return !x.trap; })).map(untagged), check: g.check };
    // A list of videos belongs to the section with its id, also when the text has no place for it.
    if ((window.MEDIA || {})[g.id] && html.indexOf('data-media="' + g.id + '"') < 0) html += '<div class="card learn" data-media="' + g.id + '"></div>';
    o.deep = mediaOf(html, out) + window.Sections.body(rest).replace(/<div class="card"><\/div>/, '') + b.who.map(function (x) { return '<p class="small muted">' + F(x.p || '') + '</p>'; }).join('');
    o.media = out.join('');
    o.sources = sourceList((Array.isArray(g.sources) ? g.sources : []).map(function (s) { return { u: s.url, t: s.title }; }));
    return o;
  }
  function draw(ref) {
    var x = part(ref), o;
    if (!x || !window.InterviewGuide || !window.Sections) return null;
    o = ref.indexOf('#') < 0 ? drawSection(ref, x) : ref.indexOf('#p-') > 0 ? drawPattern(ref, x) : drawTopic(ref, x);
    ['short', 'deep'].forEach(function (k) { o[k] = links(clean(o[k] || '')); });
    o.deep = figures(o.deep);
    ['points', 'trap'].forEach(function (k) { o[k] = o[k].map(clean); });
    // data/cues.js: the few words that bring a key point back. cues: those of all points, or [] when a point has none.
    var c = at(window.CUES, moved(ref)), m;
    if (c && c.split('|').length === o.points.length) o.points = o.points.map(function (h, i) { return '<b>' + P().esc(c.split('|')[i]) + (/\?$/.test(c.split('|')[i]) ? '' : '.') + '</b> ' + h; });
    o.cues = o.points.map(function (h) { m = /^\s*<(b|strong)>([\s\S]*?)<\/\1>/.exec(h); m = m ? m[2].replace(/<[^>]+>/g, '').replace(/[.:]\s*$/, '') : ''; return m.split(' ').length <= 6 ? m : ''; });
    if (!o.cues.every(Boolean)) o.cues = [];
    // frame: a text with [blanks] to fill in. sample: an example, to be told with an own story. answer: say it as it is.
    o.shortKind = o.basis === 'frame' || /\[[^\]]{2,}\]/.test(o.short.replace(/<code\b[\s\S]*?<\/code>/g, '')) ? 'frame' : o.basis === 'sample' || o.basis === 'bridge' ? 'sample' : 'answer';
    o.next = o.next.map(function (x) { return { q: x.q, a: links(clean(x.a)) }; });
    return o;
  }
  // The key of a question's chart. A chart that was made for a merged question belongs to the one that is left, unless that one has its own.
  var KEYS = { f: null, m: null, of: null };
  function chartKey(ref) {
    var F = window.CHART_FILES, mv = window.MOVED;
    if (KEYS.f !== F || KEYS.m !== mv || !KEYS.of) { KEYS = { f: F, m: mv, of: table() }; Object.keys(F || {}).forEach(function (k) { var to = moved(k); if (to === k || !KEYS.of[to]) KEYS.of[to] = k; }); }
    return KEYS.of[moved(ref)] || '';
  }
  // The chart as HTML, or ''. alt becomes the name of the drawing for a screen reader, when the drawing has none.
  function chartOf(ref) {
    var c = at(window.CHARTS, chartKey(ref));
    if (!c || !c.svg) return '';
    return '<figure class="chart">' + (c.title ? '<figcaption>' + P().esc(c.title) + '</figcaption>' : '') + c.svg.replace(/<svg\b([^>]*)>/, function (all, a) {
      return !c.alt || /\saria-label(ledby)?=/.test(a) ? all : '<svg role="img" aria-label="' + P().esc(c.alt) + '"' + a.replace(/\s(role|aria-roledescription)=("[^"]*"|'[^']*')/g, '') + '>';
    }) + '</figure>';
  }
  // q(ref, o): one question. o: the plan to count in ({ job, card or mix, kind }); without it, the plan in the address, or all
  // reports. The answer (short to sources) is drawn when it is first read, so a list of questions costs nothing. loaded says
  // whether its files are there.
  var MISTAKE = 'Common mistake', EMPTY = { short: '', shortKind: 'answer', points: [], cues: [], trap: [], trapName: MISTAKE, next: [], deep: '', media: '', sources: '' };
  function q(ref, o) {
    ref = moved(ref);
    var id = isTask(ref) ? '' : topicOf(ref), s = id && subject(id), p = place(ref), a = asked(ref), x = null, c = null;
    if (!s) return null;
    var out = { ref: ref, topic: id, topicName: s.name, title: plain(p ? p[0] : ref).replace(/^Follow-up chains?: /, '').split(': ')[0], also: a.also, imp: impOf(ref) };
    function get(k, f) { Object.defineProperty(out, k, { enumerable: true, get: f }); }
    ['n', 'freq'].forEach(function (k) { get(k, function () { c = c || count(ref, o); return c[k]; }); });
    get('freqText', function () { return FREQ[out.freq]; });
    get('loaded', function () { return !!part(ref); });
    get('src', function () { return askedAt(ref); });
    get('ask', function () { return a.ask || ownAsk(ref) || out.title; });
    get('chart', function () { return chartOf(ref); });
    Object.keys(EMPTY).forEach(function (k) { get(k, function () { x = x || draw(ref); return (x && x[k]) || EMPTY[k]; }); });
    return out;
  }
  // The question that the part itself asks.
  function ownAsk(ref) {
    var x = part(ref), b;
    if (!x) return '';
    if (ref.indexOf('#p-') > 0) return plain(((x.qs || []).filter(function (y) { return y.imp === 'more'; })[0] || (x.qs || [])[0] || {}).q || x.name);
    if (ref.indexOf('#') > 0) return plain(x.q || x.title);
    b = (x.blocks || []).filter(function (y) { return y.part === 'short'; })[0];
    return b && b.ask ? plain(b.ask) : (spoken(x.html) || {}).ask || plain(x.title);
  }

  // ------------------------------------------------------------ topics
  // core: the questions that were reported or that the site calls More important, most asked first. extra: the rest.
  function topic(id) {
    id = movedTopic(id);
    var s = subject(id), g = s && M().groupOf(id), k, read, all, most;
    if (!s) return null;
    k = M().picks(id); read = index().read[id] || []; all = read.concat(index().deeper[id] || []);
    most = all.filter(function (r) { return asked(r).n || (read.indexOf(r) >= 0 && impOf(r) === 'more'); });
    if (!most.length) most = read.length ? read : all;
    function byN(l) { return sorted(l, function (a, b) { return asked(b).n - asked(a).n; }); }
    return { id: id, name: s.name, can: s.can || '', group: (g && g.name) || '', core: byN(most), extra: byN(all.filter(function (r) { return most.indexOf(r) < 0; })), cases: index().cases[id] || [], tasks: split(k.ex).length, quiz: split(k.q).length, words: split(k.term).length };
  }

  // ------------------------------------------------------------ employers
  // employer(text): the jobs whose interviews at an employer are reported, as [{ name, job, n }], at most 4, most reports first. text: the
  // first letters of its name (3 or more, and no word of a job title, such as data), the whole name, or its name and more, such as
  // "amazon data engineer". Then the jobs that the other words fit come alone: first a job with these words next to each other in one of its
  // titles, because a chief engineer of a data center is no data engineer. [] when no report names such an employer.
  function employer(text) {
    function low(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim(); }
    function glued(s) { return s.replace(/ /g, ''); }
    function title(j) { return low([j.name].concat(j.also || []).join(' ')); }
    function fits(j, words) {
      var near = ' ' + words.join(' ');
      return [j.name].concat(j.also || []).some(function (s) { return (' ' + low(s)).indexOf(near) >= 0; }) ? 2 : words.every(function (w) { return (' ' + title(j)).indexOf(' ' + w) >= 0; }) ? 1 : 0;
    }
    var t = low(text), by = (window.ASKED || {}).by || {}, out = [], start = glued(t).length > 2 && !M().jobs().some(function (j) { return split(title(j)).indexOf(t) >= 0; });
    Object.keys(by).forEach(function (name) {
      var n = low(name), more = t.indexOf(n + ' ') === 0 ? split(t.slice(n.length)) : [], l, best;
      if (!t || !(glued(n) === glued(t) || (start && glued(n).indexOf(glued(t)) === 0) || more.length)) return;
      l = Object.keys(by[name]).filter(function (j) { return M().job(j); }).map(function (j) { return { name: name, job: j, n: by[name][j] }; });
      best = Math.max.apply(null, l.map(function (x) { return fits(M().job(x.job), more); }));
      out = out.concat(l.filter(function (x) { return fits(M().job(x.job), more) === best; }));
    });
    return sorted(out, function (a, b) { return b.n - a.n; }).slice(0, 4);
  }

  // ------------------------------------------------------------ tasks: the cases of the guides, by their ref ("network#nsc-17")
  var KINDS = { fault: 'Find the cause', role: 'Role play', design: 'Design a solution', write: 'Config files and scripts' };
  // The kinds of the tasks of data/scen/, those of a live round first. id: the type or types that it holds. An id can be in KINDS too, such
  // as design: those are said aloud.
  var TYPES = [
    { id: 'sql', name: 'SQL queries' },
    { id: 'script', name: 'Scripts and commands' },
    { id: 'design', name: 'Plans and designs' },
    { id: 'write', name: 'Emails and ticket replies' },
    { id: 'mc,debug', name: 'Read and decide' },
    { id: 'judge', name: 'Pick the best answer' },
    { id: 'case', name: 'Business case' },
    { id: 'calc', name: 'Work out the numbers' },
    { id: 'rank', name: 'Put the steps in order' }
  ];
  function kindOf(ref) { var g = ref.split('#'); return g[0] === 'incident' || g[0] === 'se' || g[1] === 's-live-role' ? 'role' : g[0] === 'design' ? 'design' : g[0] === 'devops' && /^(wr|sc)-/.test(g[1]) ? 'write' : 'fault'; }
  function command(c) {
    c = String(c);
    if (/^(EC2 console|CloudTrail|CloudWatch|Browser:|Phone:)/.test(c)) return '<b>' + P().esc(c) + '</b>';
    return c.length <= 28 ? '<code>' + P().esc(c) + '</code>' : '<code class="long">' + c.split(' ').map(function (w) { return w.length > 1 && w.length <= 34 ? '<span>' + P().esc(w) + '</span>' : P().esc(w); }).join(' ') + '</code>';
  }
  // A guide has one title for the steps of all its tasks. Four kinds of tasks need another one: a talk with a customer, something to
  // write, something to build, and an output or a file to read (x.ex), where the steps are the answer.
  function stepsName(x, g, k, name) {
    if (name !== 'Order of checks') return name;
    return k === 'role' ? 'What to do, in order' : k === 'write' || /^Hands-on/.test(x.title) ? 'How to do it' : x.ex && (x.sim || g !== 'linux') ? 'The answer' : name;
  }
  // task(ref): title, says, first (what to ask first), example, steps, fix and tell are HTML. sim: open the steps one by one.
  // stepsName, fixName and tellName are the titles for these parts. loaded says whether the texts are there.
  function task(ref) {
    ref = moved(ref);
    var id = index().caseOf[ref], g = ref.split('#'), G = at(window.INTERVIEW, g[0]), p = at(window.PLACES, ref), k = kindOf(ref);
    if (!id) return null;
    var x = window.InterviewGuide && G && (G.scenarios || []).filter(function (s) { return s.id === g[1]; })[0];
    var o = { ref: ref, topic: id, topicName: M().subject(id).name, kind: k, kindName: KINDS[k], title: P().fmt(x ? x.title : p ? p[0] : ref), loaded: !!x, sim: !!(x && x.sim), says: '', first: '', example: '', steps: [], fix: '', tell: '', sources: '' };
    if (!x) return o;
    var page = { order: [], number: {}, place: spot }, pen = window.InterviewGuide.pen(G, page), L = G.labels || {};
    function txt(s) { return s ? links(noCites(pen.txt(s))) : ''; }
    function pre(s) { return s ? '<pre><code>' + P().esc(s) + '</code></pre>' : ''; }
    o.says = P().fmt(x.says); o.first = txt(x.first); o.fix = txt(x.fix); o.tell = txt(x.tell);
    o.example = x.ex ? '<h3>' + P().fmt(x.ex.label) + '</h3>' + pre(x.ex.code) : '';
    o.steps = x.steps.map(function (s) { return typeof s === 'string' ? { 'do': txt(s), cmd: '', code: '', tells: '' } : { 'do': txt(s['do']), cmd: s.cmd ? command(s.cmd) : '', code: pre(s.code), tells: txt(s.tells) }; });
    o.stepsName = stepsName(x, g[0], k, L.steps || 'Order of checks'); o.fixName = (L.fix || 'Then').replace(/:$/, ''); o.tellName = (L.tell || 'Tell the customer').replace(/:$/, '');
    if (x.s) pen.cite(x.s);
    o.sources = sourceList(page.order);
    return o;
  }
  // tasks(x): the refs of a page of tasks, for the same x as href['case']. A set of a plan gives 3 or what the reader chose, the topics in turn.
  // A kind gives n (or all), the ones not done yet first, the topics in turn.
  function tasks(x) {
    var ids = x.topic ? [].concat(x.topic) : x.set ? uniq(((setOf(x.plan.o || x.plan, x.set) || {}).refs || []).map(topicOf)) : flat((window.SUBJECTS || []).map(function (g) { return g.list.map(function (s) { return s.id; }); }));
    if (x.id) return isTask(moved(x.id)) ? [moved(x.id)] : [];
    var by = uniq(ids.map(movedTopic)).map(function (id) { return (index().cases[id] || []).filter(function (r) { return !x.kind || kindOf(r) === x.kind; }); });
    if (x.topic) return uniq(flat(by));
    by = SP().turns(by.filter(function (l) { return l.length; }));
    if (!x.set) by = sorted(by, function (a, b) { return (state(a) === 'got') - (state(b) === 'got'); });
    return x.set ? by.slice(0, P().many('task', 3)) : x.n ? by.slice(0, x.n) : by;
  }

  // ------------------------------------------------------------ the short items of a topic
  // They stand in the lists practice, symptoms, commands, drill and ideas of the guides. Each has at: the id of its topic, or
  // same: the ref of a question that says the same already. Items without at, or with same, are left out.
  // more(id): short [{ q, a }], see [{ see, check, do }], cmds [{ c, m, q }], say [{ q, c, m }] and ideas [{ t, d }], all HTML, the
  // important ones first. text is the plain text of an item's first field. sayName is the title for say. how: see how() below.
  function more(id) {
    id = movedTopic(id);
    var out = { short: [], see: [], cmds: [], say: [], ideas: [], sayName: 'Say the command', how: how(id), sources: '' }, page = { order: [], number: {}, place: spot }, all = window.INTERVIEW || {}, sql = 0, bare = 0;
    if (!window.InterviewGuide) return out;
    Object.keys(all).forEach(function (g) {
      var G = all[g], pen = window.InterviewGuide.pen(G, page);
      function txt(s) { return s ? links(noCites(pen.txt(s))) : ''; }
      function each(list, to, f) {
        (list || []).forEach(function (x) {
          if (x.same || !split([].concat(x.at || []).join(' ')).some(function (t) { return movedTopic(t) === id; })) return;
          var o = f(x); o.imp = x.imp; o.text = plain(x.q || x.see || x.c || x.t);
          if (x.s) pen.cite(x.s);
          out[to].push(o);
        });
      }
      each(G.practice, 'short', function (x) { return { q: P().fmt(x.q), a: txt(x.a) }; });
      each(G.symptoms, 'see', function (x) { return { see: P().fmt(x.see), check: txt(x.check), 'do': x['do'] ? txt(x['do']) : x.cmd ? command(x.cmd) : '' }; });
      (G.commands || []).forEach(function (c) { each(c.rows, 'cmds', function (x) { return { c: command(x.c), m: txt(x.m), q: P().fmt(c.q) }; }); });
      (G.drill || []).forEach(function (d) { each(d.rows, 'say', function (x) { if (!x.c) bare++; if (/query/i.test(d.title)) sql++; return { q: P().fmt(x.q), c: [].concat(x.c || []).map(command).join('<br>'), m: txt(x.m) }; }); });
      each(G.ideas, 'ideas', function (x) { return { t: P().fmt(x.t), d: txt(x.d) }; });
    });
    ['short', 'see', 'cmds', 'say', 'ideas'].forEach(function (k) { out[k] = sorted(out[k], function (a, b) { return (b.imp === 'more') - (a.imp === 'more'); }); });
    if (bare) out.sayName = 'Say it in one sentence'; else if (sql && sql === out.say.length) out.sayName = 'Say the query';
    out.sources = sourceList(page.order);
    return out;
  }
  // The files that hold the short items of a topic: from asked.js (more), or else the review and practice files of its guides.
  function moreFiles(id) {
    id = movedTopic(id);
    var known = (window.ASKED || {}).more, t = topic(id), guides = {};
    if (known) return split(at(known, id)).map(function (f) { return 'data/interview/' + f + '.js'; });
    if (t) t.core.concat(t.extra, t.cases).forEach(function (r) { if (r.indexOf('#') > 0) guides[r.split('#')[0]] = true; });
    return P().kinds(['interview']).filter(function (f) { var m = /interview\/([a-z]+)-(\w+)/.exec(f); return guides[m[1]] && (m[1] === 'industry' || /sources|review|practice|cases/.test(m[2])); });
  }
  // Loads what more(id) and how(id) show.
  function loadMore(id, cb) {
    var want = moreFiles(id).concat(howFiles(areaOf(id)));
    queue(files([]).concat(P().kinds(['interview']).filter(function (f) { return want.indexOf(f) >= 0; })), cb);
  }

  // ------------------------------------------------------------ how to answer the questions of an area
  // Each area (a guide of data/interview/) has a method: the steps of a good answer, sentences to use, a tip, and mostly a table. A topic
  // has the area of most of its questions. HOW: the topics that the method of another area fits better.
  var HOW = { why: 'hire', limit: 'se', 'ai-tools': 'se', os: 'linux', 'ml-basics': 'aieng' };
  function areaOf(x) {
    var t = topic(x) || topic(topicOf(x)), n = table(), most = '';
    if (!t) return '';
    if (own(HOW, t.id)) return HOW[t.id];
    t.core.concat(t.extra).forEach(function (r) { var g = r.indexOf('#') > 0 && r.split('#')[0]; if (!g) return; n[g] = (n[g] || 0) + 1; if (!most || n[g] > n[most]) most = g; });
    return most;
  }
  function howFiles(g) { return P().kinds(['interview']).filter(function (f) { return g && (f === 'data/interview/' + g + '-sources.js' || f === 'data/interview/' + g + '-review.js'); }); }
  // The methods were written for the old pages. today(s) puts them in the words of this site, and leaves out a sentence that points to
  // a part of an old page.
  var GONE = /\b(guides?|sections?|scenarios?|this site|the drill|fast round|Behavioral page)\b/i;
  function today(s) {
    s = String(s || '').replace(/\s*\[\^\w+\]/g, '').replace(/\bevery (prompt|scenario) in this guide\b/, 'every question of this kind').replace(/\b(every test|everything else) here\b/, '$1')
      .replace('reading of the bank', 'reading of the reports').replace('Use the Linux guide on this site', 'Learn the Linux questions too').replace('Do the scenarios below', 'Do the tasks')
      .replace('Take the quiz on this site with the clock running, More important first', 'Take the quick quiz with the clock running');
    return GONE.test(s) ? s.match(/[\s\S]+?(?:[.!?]["”)]*(?:\s*\[\[[^\]]*\]\])*(?=\s|$)|$)/g).filter(function (x) { return !GONE.test(x); }).join('').trim() : s;
  }
  // how(x), for a topic or a question: { title, about, html, loaded }, or null when the topic belongs to no area. The parts of html are there
  // too: intro, steps [{ t, d }], phrases, tip, table { title, head, rows, note } and sources, all HTML. Before loadMore(topic) has
  // loaded the text, loaded is false and html is ''.
  function how(x) {
    var g = areaOf(x), G = at(window.INTERVIEW, g), m = G && G.method, o = { title: 'How to answer', about: (G && G.name) || '', loaded: !!(m && window.InterviewGuide), html: '', intro: '', steps: [], phrases: [], tip: '', table: null, sources: '' };
    if (!howFiles(g).length) return null;
    if (!o.loaded) return o;
    var page = { order: [], number: {}, place: spot }, pen = window.InterviewGuide.pen(G, page), T = m.table, tip = m.tip || '', note = (T && T.note) || '', i = tip.indexOf('The counts above come'), cols;
    function txt(s) { s = today(s); return s ? links(noCites(pen.txt(s))) : ''; }
    function li(s) { return '<li>' + s + '</li>'; }
    // One tip explains the numbers of the table: this part goes to the table.
    if (T && i >= 0) { note += tip.slice(i).replace(' above', ''); tip = tip.slice(0, i).trim(); }
    o.intro = txt(m.intro); o.tip = txt(tip);
    o.steps = m.steps.map(function (s) { return { t: txt(s.t).replace(/\.$/, ''), d: txt(s.d) }; });
    o.phrases = m.phrases.map(function (s) { return txt(/^["“]/.test(s) ? s : '"' + s + '"'); });
    if (T) {
      // Without the column that names parts of the old page ("Practice it here").
      cols = T.head.map(function (h, j) { return j; }).filter(function (j) { return !/\bhere$/.test(T.head[j]); });
      o.table = { title: P().fmt(T.title), head: cols.map(function (j) { return P().fmt(T.head[j]); }), rows: T.rows.map(function (r) { return cols.map(function (j) { return txt(r[j]); }); }), note: txt(note) };
    }
    o.html = '<p>' + o.intro + '</p><ol>' + o.steps.map(function (s) { return li('<b>' + s.t + (/[.!?:]["”)]*$/.test(s.t) ? '' : '.') + '</b> ' + s.d); }).join('') + '</ol><h3>Say it like this</h3><ul>' + o.phrases.map(li).join('') + '</ul>' + (o.tip ? '<p><b>Tip:</b> ' + o.tip + '</p>' : '') +
      (T ? '<h3>' + o.table.title + '</h3>' + pen.table(cols.map(function (j) { return T.head[j]; }), o.table.rows) + (o.table.note ? '<p class="small muted">' + o.table.note + '</p>' : '') : '');
    o.sources = sourceList(page.order);
    return o;
  }

  // ------------------------------------------------------------ the questions of one interview
  function key(o) { return SP().key(o); }
  // A list needs 220 questions for a full plan of 2 days. When the round has fewer, the questions of the family's other rounds
  // follow, then the rest of its topics, then the questions of the jobs next to it (near in data/paths.js). They have later: true.
  var FULL = 220, LATER = { recruiter: ['final', 'tech', 'test'], test: ['tech', 'final', 'recruiter'], tech: ['final', 'test', 'recruiter'], final: ['tech', 'recruiter', 'test'] };
  // The order. A question is worth its reports for the round. 50 reports on the job's other rounds count as one (OTHER).
  // The most reported questions alone are a bad start, because five of them can be puzzles. So:
  //   HELP    One answer helps with the next one of its topic. A question is worth a part of the reports on the rest of its topic too,
  //           and takes as much from the next one. SQL then comes early when many reports name it, each with another query.
  //   ABOUT   Every job has reports on questions about you. In a test or a technical round they count half, unless a study sheet of the
  //           round names their topic.
  // The topics that an employer card or a pasted posting names count double.
  var HELP = 0.4, OTHER = 0.02, ABOUT = /^(talk|hire)$/, STORIES = /^(stories|lp)$/;
  function areaIn(id) { return (M().groupOf(id) || {}).id || ''; }
  function worth(rows, r, kind) {
    var by = table(), sheet = table(), skill = kind === 'tech' || kind === 'test';
    r.more.concat(r.less).forEach(function (id) { sheet[id] = true; });
    rows.forEach(function (x) {
      var t = topicOf(x[0]);
      x.w = (x[1] * (skill && !sheet[t] && ABOUT.test(areaIn(t)) ? 0.5 : 1) + x[3] * OTHER) * (r.from[t] === 'card' ? 2 : 1);
      (by[t] = by[t] || []).push(x);
    });
    Object.keys(by).forEach(function (t) {
      // A story doesn't help with another story: each needs its own.
      var help = STORIES.test(t) ? 0 : HELP, l = sorted(by[t], function (a, b) { return b.w - a.w; }), rest = 0, i;
      for (i = l.length - 1; i >= 0; i--) { l[i].v = Math.pow(1 - help, i) * (l[i].w + help * rest); rest += l[i].w; }
    });
    return sorted(rows, function (a, b) { return b.v - a.v; });
  }
  // Two from each list in turn, until all of them are empty.
  function twos(lists) {
    var out = [];
    while (lists.some(function (l) { return l.length; })) lists = lists.map(function (l) { out = out.concat(l.slice(0, 2)); return l.slice(2); });
    return out;
  }
  // The part of a list that a job family and a kind of round give. text: the employer card's text, when there is one. What the round begins
  // with (first in data/plans.js) stands in front, when a report on this round names it. fix keeps it in set 1.
  function byTopic(fam, kind) { return split(at(window.PLANS.byTopic, fam)).indexOf(kind) >= 0; }
  function famList(fam, kind, text) {
    var seen = {}, out = [], r = SP().ranked(fam, kind, text), ids = r.more.concat(r.less), later = false, skip = table();
    split(at(window.PLANS.skip, fam)).forEach(function (ref) { skip[moved(ref)] = true; });
    // A list has each question once, also when two answers go with the same words, such as "Tell me about yourself."
    function add(ref, n, freq, v, hit) {
      ref = moved(ref);
      var x = { ref: ref, n: n, freq: freq, v: v || 0, hit: !!hit }, says = 'says ' + (asked(ref).ask || ref);
      if (own(seen, ref) || own(seen, says) || skip[ref] || !topicOf(ref)) return;
      if (later) x.later = true;
      seen[ref] = seen[says] = true; out.push(x);
    }
    // What no report names yet: two questions of each topic in turn, in the order of the study sheets, so that a short plan has more topics.
    function core(ids) { twos(ids.map(function (id) { return topic(id).core.filter(function (ref) { return !own(seen, ref); }); })).forEach(function (ref) { add(ref, 0, 0); }); }
    // No report covers this round, so its own topics decide, and not the reports on other rounds (byTopic in data/plans.js).
    if (byTopic(fam, kind)) core(r.more);
    worth(reported(fam, kind), r, kind).forEach(function (x) { add(x[0], x[1] || x[3], x[2], x.v, x[1]); });
    core(r.more); core(r.less);
    split(at(at(window.PLANS.first, fam), kind)).reverse().forEach(function (ref) {
      var x = out.filter(function (y) { return y.hit && y.ref === moved(ref); })[0];
      if (x) { x.fix = true; out.splice(out.indexOf(x), 1); out.unshift(x); }
    });
    split(at(at(window.PLANS.named, fam), kind)).forEach(function (ref, i) {
      add(ref, 0, 0);
      var x = out.filter(function (y) { return y.ref === moved(ref); })[0], to = 8 + i + 3 * Math.floor(i / 2), from = out.indexOf(x);
      if (x && !x.fix && from > to) { out.splice(from, 1); out.splice(to, 0, x); }
    });
    if (out.length >= FULL) return out;
    later = true;
    function round(f, k) {
      reported(f, k).forEach(function (x) { if (x[1]) add(x[0], x[1], 1); });
      var t = SP().ranked(f, k, f === fam ? text : null); core(t.more); core(t.less); return t.more.concat(t.less);
    }
    LATER[kind].forEach(function (k) { ids = ids.concat(round(fam, k)); });
    uniq(ids).forEach(function (id) { topic(id).extra.forEach(function (ref) { add(ref, 0, 0); }); });
    split((M().job(fam) || {}).near).forEach(function (f) { if (out.length < FULL) [kind, 'tech'].forEach(function (k) { round(f, k); }); });
    return out.slice(0, FULL);
  }
  function aboutYou(ref) { return ABOUT.test(areaIn(topicOf(ref))); }
  // once(l): the list without what stands in it before, also when two answers go with the same words.
  function once(l) {
    var seen = table();
    return l.filter(function (x) { var says = 'says ' + (asked(x.ref).ask || x.ref); return own(seen, x.ref) || own(seen, says) ? false : (seen[x.ref] = seen[says] = true); });
  }
  // The last day of a technical job has technical interviews too, but the question banks file such a question under the technical round. So
  // some sets of its final loop come from that round (owner, 2026-12-24). techSets in data/plans.js says how often.
  //   techTurn(r, rounds)       every how many sets in the interview r = { job, kind, text }, or 0: never. rounds: all interviews of the plan.
  //                             When it has the technical round of the same job too, these questions are there already.
  //   techOf(r, rounds)         the questions for these sets: what reports on the technical round name, without the ones about you.
  //   woven(mine, tech, every)  the sets of both lists in turns, as one list. Set 1 is about you. It goes on until mine has no question left
  //                             that a report names, so there are never more technical sets than others. fix keeps the sets as they are.
  //   withTech(l, tech, every)  the whole list l of a final loop with these sets.
  function techTurn(r, rounds) {
    return r.kind !== 'final' || rounds.some(function (x) { return x.job === r.job && x.kind === 'tech'; }) ? 0 : at(window.PLANS.techSets, r.job) || 0;
  }
  function techOf(r, rounds) {
    return !techTurn(r, rounds) ? [] : famList(r.job, 'tech', r.text).filter(function (x) { x.all = true; return x.hit && !x.later && !aboutYou(x.ref); });
  }
  function copy(x) { var y = {}, k; for (k in x) y[k] = x[k]; return y; }
  function woven(mine, tech, every) {
    var n = size(), out = [], num = 0, from;
    function rest(l) { return once(out.concat(l)).slice(out.length); }
    function find(l, ref) { return l.filter(function (x) { return x.ref === ref; })[0]; }
    // A copy, because a question can stand in both lists. When reports on the last round name it, n counts those.
    function take(ref) {
      var y = copy(find(from, ref)), last = find(mine, ref);
      if (last && last.hit) { y.n = last.n; y.all = last.all; }
      if (from === tech) y.tech = true;
      y.fix = true;
      return y;
    }
    for (;;) {
      mine = rest(mine); tech = rest(tech);
      if (!mine.some(function (x) { return x.hit; })) return out;
      from = ++num % every || tech.length < n ? mine : tech;
      out = out.concat(cut(from.slice(0, 2 * n))[0].map(take));
    }
  }
  function withTech(l, tech, every) { return tech.length ? once(woven(l.filter(function (x) { return !x.later; }), tech, every).concat(l)) : l; }
  // No job yet: what is asked in this round in all jobs, each job with about the same weight, and less when it has few reports. In a
  // technical round the questions that at least half of the jobs report come first: a puzzle that a few jobs ask very often is not for all.
  // from: the topics that a pasted posting names, as in ranked.
  function anyJob(kind, from) {
    var n = table(), part = table(), jobs = table(), A = window.ASKED || {}, half = Object.keys(A.jobs || {}).length / 2, l;
    Object.keys(A.jobs || {}).forEach(function (f) { reported(f, kind).forEach(function (x) { var r = moved(x[0]); if (x[1] && topicOf(r)) { n[r] = (n[r] || 0) + x[1]; jobs[r] = (jobs[r] || 0) + 1; part[r] = (part[r] || 0) + x[1] / (A.of[f][kind] + 20); } }); });
    l = worth(Object.keys(n).map(function (r) { return [r, part[r], best(r), 0]; }), { more: [], less: [], from: from }, kind);
    if (kind === 'tech') l = sorted(l, function (a, b) { return (jobs[b[0]] >= half) - (jobs[a[0]] >= half); });
    return l.slice(0, FULL).map(function (x) { return { ref: x[0], n: n[x[0]], freq: x[2], v: x.v, hit: true }; });
  }
  function textOf(id) { return id ? SP().cardText(id) : null; }
  // list(o): [{ ref, n, freq, later, v, hit }], the ones worth most first. v: what it is worth in the order, 0 in a mix. hit: a report on
  // this round names it, or the focus or the owner brings it. tech: it is in a technical set of a final loop, and has hit too. all: n counts
  // other reports, because none on this round names it: those on every job, or for a technical set those on the technical round.
  // o: { job, card or mix, kind }.
  function list(o) {
    var m = choicesOf(o), id = (m ? 'mix:' + JSON.stringify([m, SP().owned(m)]) : key(o)) + ' ' + Object.keys(window.CARD || {}).length + ' ' + size(), L = index().lists;
    if (!L[id]) {
      L[id] = m ? ordered(makeList(o), m) : makeList(o); LAST = { o: null, by: null };
      if (m) Object.defineProperty(L[id], 'm', { value: m }); // for the order of the sets (setsOf)
    }
    return L[id];
  }
  function makeList(o) {
    var m = choicesOf(o), c, fam, r, rounds, asks, techs, rows, spec, focus, fronts, joint, L, lists, by = table(), low = [], names, from = table(), post, lone;
    if (!m && !o.mix) {
      c = o.card && SP().card(o.card); r = { job: c ? c.job : o.job, kind: (SP().kind(o.kind) || SP().kind('tech')).id, text: textOf(c && c.id) };
      return M().job(r.job) ? withTech(famList(r.job, r.kind, r.text), techOf(r, [r]), techTurn(r, [r])) : [];
    }
    if (!m) return [];
    c = m.card && SP().card(m.card); fam = c ? c.job : m.job;
    // What each interview asks, without the topics and questions that are off. The ones of an extra topic wait in low.
    L = SP().levels(m); names = SP().named(m);
    function level(ref) { return SP().levelOf(L, nameIn(ref), topicOf(ref)); }
    m.post.forEach(function (id) { if (own(names, id)) from[id] = 'card'; });
    rounds = [{ job: fam, kind: m.kind || 'tech', text: SP().postingOf(m) }].concat(SP().alsoOf(m).map(function (a) { return { job: a.job.id, kind: a.kind.id, text: a.text }; }));
    asks = rounds.map(function (r) { return r.job ? famList(r.job, r.kind, r.text) : m.kind ? anyJob(m.kind, from) : []; });
    techs = rounds.map(function (r) { return techOf(r, rounds); });
    rows = flat(asks.concat(techs));
    function open(l) {
      return l.filter(function (x) {
        var y = by[x.ref], v = level(x.ref);
        if (v === 'off') return false;
        if (!y || (!x.all && ((y.later && !x.later) || (!y.later === !x.later && (y.freq < x.freq || (y.freq === x.freq && y.n < x.n)))))) by[x.ref] = x;
        if (v !== 'extra' || x.later) return true;
        low.push(x.ref);
        return false;
      });
    }
    lists = asks.map(function (l) { return open(l).map(function (x) { return x.ref; }); }); techs = techs.map(open);
    // What the other parts bring: the focus, and then the owner's own topics. In the focus, the specialties have two turns for each turn of
    // the tools, so a specialty stays the main thing when several tools are chosen. Each question goes where its level says: forward, to the
    // extra ones, or nowhere when it is off. Normal: to its place among those of the job, or after the owner's own when the job has it not.
    // post: a topic of the pasted posting with few reports would come too late for a short plan, so two questions of each take turns here.
    function front(what) { return SP().turns(L.up.filter(function (u) { return u.by.what === what; }).map(function (u) { return raised(u.ids, [], rows); })); }
    function has(want) { return function (r) { return level(r) === want; }; }
    spec = front('spec');
    post = raised(Object.keys(from), [], rows, 2).filter(has('normal'));
    focus = SP().turns([spec, spec, front('tool'), post]);
    low = uniq(low.concat(focus.filter(has('extra'))));
    // What the owner raised or added, in this plan or in an own specialty, as long as no later part says something else about it.
    function mine(f) { return m[f].concat(flat(SP().owned(m).map(function (s) { return s[f]; })).filter(function (id) { return own(L.of, id) && L.of[id].by.what === 'own'; })); }
    // What is pinned stays, also when the part that brought it is gone.
    lone = m.pin.filter(function (id) { return !flat(asks).some(function (x) { return !x.later && here(x.ref, id); }) && !focus.some(function (r) { return here(r, id); }); });
    function here(ref, id) { return topicOf(ref) === id || nameIn(ref) === id; }
    // A question that stays normal in a topic on More is not in front.
    function calm(r) { var x = own(L.of, nameIn(r)) && L.of[nameIn(r)]; return !!x && x.level === 'normal' && level(r) === 'normal' && mine('add').indexOf(nameIn(r)) < 0; }
    fronts = [focus.filter(function (r) { return level(r) === 'more' || post.indexOf(r) >= 0; }), raised(mine('more').concat(mine('add'), lone), mine('more'), rows).filter(function (r) { return level(r) !== 'off' && !calm(r); }).concat(focus.filter(has('normal')).filter(function (r) { return !by[r] || by[r].later; }))];
    flat(fronts).concat(low).forEach(function (r) { if (!by[r] || (by[r].later && low.indexOf(r) < 0)) by[r] = { ref: r, n: asked(r).n, freq: best(r), all: true }; if (low.indexOf(r) < 0) by[r].hit = true; });
    L.up.forEach(function (u) { u.ids.filter(isOne).map(refOf).forEach(function (r) { if (by[r] && aboutYou(r)) by[r].one = true; }); });
    // The technical sets of a final loop. In a plan for one interview, the focus and the topics added by hand belong to these sets, except for
    // what is about you, so that the questions about you keep their own sets. With two interviews, each list has its sets.
    fronts = fronts.filter(function (l) { return l.length; });
    joint = rounds.length < 2 && techs[0].length && fronts.length;
    function rowsOf(l) { return l.map(function (r) { return by[r]; }); }
    function refsOf(l) { return l.map(function (x) { by[x.ref] = x; return x.ref; }); }
    // side(l, you): the list l in turns with what the focus and the owner bring about you, or about the work. Without any of it, l stays as it is.
    function side(l, you) {
      var more = fronts.map(function (f) { return f.filter(function (r) { return aboutYou(r) === you; }); }).filter(function (f) { return f.length; }), row = table();
      if (!more.length) return l;
      l.concat(rowsOf(flat(more))).forEach(function (x) { if (!row[x.ref]) { row[x.ref] = copy(x); row[x.ref].v = 0; } });
      return SP().turns([l.map(function (x) { return x.ref; })].concat(more)).map(function (r) { return row[r]; });
    }
    lists = joint ? [refsOf(woven(side(rowsOf(lists[0]).filter(function (x) { return !x.later; }), true), side(techs[0], false), techTurn(rounds[0], rounds)))].concat(lists)
      : lists.map(function (l, i) { return refsOf(withTech(rowsOf(l), techs[i], techTurn(rounds[i], rounds))); });
    lists = lists.concat(fronts).filter(function (l) { return l.length; });
    // One list alone has no turns to take: it keeps its order and what each question is worth.
    if (lists.length < 2 && !low.length) return flat(lists).map(function (r) { return by[r]; });
    // The lists take turns, so that each interview, the focus and the topics added by hand get their share of a short plan. After them
    // come the extra topics, and then the questions of other rounds.
    function part(later) { return SP().turns(lists.slice(joint ? 1 : 0).map(function (l) { return l.filter(function (r) { return !by[r].later === !later; }); })); }
    low.forEach(function (r) { by[r].later = by[r].low = true; });
    return once(uniq((joint ? lists[0] : []).concat(part(false), low, part(true))).map(function (r) { by[r].v = 0; return by[r]; }));
  }
  // The name of a single question among the choices of a plan. A question without # has sec: in front, because a topic can have the same id.
  function nameIn(ref) { return ref.indexOf('#') < 0 ? 'sec:' + ref : ref; }
  function isOne(id) { return /#|^sec:/.test(id); }
  // raised(ids, whole, rows, most): the questions of these topics, or single questions. First the ones that a report on the round names, in the
  // order of the interviews (rows), then two of each topic in turn, and at the end the less important ones of the topics in whole. most: no
  // more than this many of each topic.
  function raised(ids, whole, rows, most) {
    var n = table(), out = uniq(rows.filter(function (x) { return x.hit && (ids.indexOf(topicOf(x.ref)) >= 0 || ids.indexOf(nameIn(x.ref)) >= 0); }).map(function (x) { return x.ref; }));
    function inTurn(lists) { out = out.concat(twos(lists.map(function (l) { return l.filter(function (r) { return out.indexOf(r) < 0; }); }))); }
    inTurn(ids.map(function (id) { var t = topic(id); return t ? t.core : isOne(id) && topicOf(refOf(id)) ? [refOf(id)] : []; }));
    inTurn(whole.map(function (id) { return (topic(id) || { extra: [] }).extra; }));
    return uniq(out).filter(function (r) { var t = topicOf(r); n[t] = (n[t] || 0) + 1; return !most || n[t] <= most; });
  }
  // ------------------------------------------------------------ the order, changed by hand (pin and move in StudyPlan.choices)
  // ordered(l, m): the list l with the topics that the owner pinned or moved. Pinned topics come first and take turns, two questions each. A
  // topic that was moved earlier takes its first two questions to its place, and one that was moved later all that came before it. fix tells
  // cut to keep them there.
  function ordered(l, m) {
    var head = l.filter(function (x) { return !x.later; }), rest = l.filter(function (x) { return x.later; });
    function of(id) { return head.filter(function (x) { return topicOf(x.ref) === id; }); }
    function put(xs, i) { head = head.filter(function (x) { return xs.indexOf(x) < 0; }); head.splice.apply(head, [i, 0].concat(xs)); xs.forEach(function (x) { x.fix = true; }); }
    var n = size(), first = twos(m.pin.filter(function (id) { return !isOne(id); }).map(of));
    put(first, 0);
    m.move.map(SP().noteOf).forEach(function (a) {
      var i = Math.max(a.at - 1, first.length), xs = isOne(a.id) || m.pin.indexOf(a.id) >= 0 ? [] : of(a.id);
      if (!xs.length) return;
      if (a.before) { if (head.indexOf(xs[0]) < i) xs[0].fix = true; else put(xs.slice(0, 2), i); return; }
      // Later: with its questions taken out, the others move up, so the ones of other topics count here. None of its own comes a set earlier.
      put(xs.filter(function (x) { return head.slice(0, head.indexOf(x)).filter(function (y) { return xs.indexOf(y) < 0; }).length < i; }), i);
      xs.forEach(function (x) { if (head.indexOf(x) < i + n) x.fix = true; });
    });
    return head.concat(rest);
  }
  // placed(sets, m): the same for whole sets.
  function placed(sets, m) {
    function find(name) { return sets.map(function (refs) { return refs.map(nameIn).indexOf(name) >= 0; }).indexOf(true); }
    function put(i, to) { sets.splice(to, 0, sets.splice(i, 1)[0]); }
    var first = uniq(m.pin.filter(isOne).map(find)).filter(function (i) { return i >= 0; }).map(function (i) { return sets[i]; });
    sets = first.concat(sets.filter(function (refs) { return first.indexOf(refs) < 0; }));
    m.move.map(SP().noteOf).forEach(function (a) {
      var i = isOne(a.id) ? find(a.id) : -1, to = Math.max(a.at - 1, first.length);
      if (i >= first.length && (a.before ? i > to : i < to)) put(i, to);
    });
    return sets;
  }
  // move(m, id, how): the choices m after one tap. id: a topic, or the name of a question for the set that it is in. how: earlier, later (one
  // set), pin or unpin. The choices stay as they are when it cannot go there. Back at its own place, there is no note any more.
  function move(m, id, how) {
    var one = isOne(id), later = how === 'later', step = later ? size() : -size(), x = SP().choices(m), old = all(x), names, i, j, now, home, out;
    function all(c) { return plan({ choices: c, time: 'all' }).sets.map(function (s) { return s.refs; }); }
    function is(y) { return names.indexOf(y) >= 0; }
    function has(r) { return is(one ? nameIn(r) : topicOf(r)); }
    function first(sets) { return sets.map(function (refs) { return refs.some(has); }).indexOf(true) + 1; }
    // Its place: the number of the set, or of the first question of the topic in the list.
    function place(c) { return one ? first(all(c)) : list({ choices: c }).map(function (y) { return has(y.ref); }).indexOf(true) + 1; }
    function upTo(n) { return flat(old.slice(0, n)).length; }
    function free(c) { c = SP().choices(c); c.move = c.move.filter(function (y) { return !is(SP().noteOf(y).id); }); return c; }
    function put(to) { var c = free(x); c.move.push(names[0] + (to < home || (to === home && !later) ? '<' : '>') + to); return c; }
    names = one ? (old.filter(function (refs) { return refs.map(nameIn).indexOf(id) >= 0; })[0] || []).map(nameIn) : [id];
    if (how === 'unpin') { x.pin = x.pin.filter(function (y) { return !is(y); }); return x; }
    i = x.pin.map(is).indexOf(true);
    if (!names.length || (how === 'pin' && i >= 0)) return m;
    if (how === 'pin') { x = free(x); x.pin.push(names[0]); return x; }
    if (i >= 0) { j = i + (later ? 1 : -1); if (j < 0 || j >= x.pin.length || isOne(x.pin[j]) !== one) return m; x.pin.splice(j, 0, x.pin.splice(i, 1)[0]); return x; }
    // Only a topic that the plan has can have a place in it.
    if (!one && !own(brings(x), id)) { x = change(x, id, 'normal'); old = all(x); }
    now = first(old); home = place(free(x));
    if (one) {
      j = now + (later ? 1 : -1);
      if (j < 1 || j > old.length || old[j - 1].map(nameIn).some(function (y) { return x.pin.indexOf(y) >= 0; })) return m;
      out = put(j);
    } else {
      // The last place of the set before it, or the first one of the set after it. When it does not get there, one more set. A set can have
      // fewer questions than the others, such as the one before the extra topics, so the places are counted.
      for (i = later ? upTo(now) + 1 : upTo(now - 1); i > 0 && i <= flat(old).length && !out; i += step) {
        j = first(all(put(i)));
        if (later ? j > now : j < now) out = put(i);
      }
      if (!out) return m;
    }
    i = first(all(free(x)));
    return (later ? i > now && i <= j : i < now && i >= j) ? free(x) : out;
  }

  // ------------------------------------------------------------ the topics of a plan, for the page that changes them
  // without(m, ids): the choices m without the levels that the owner gave these, or without any change of the owner.
  function without(m, ids) { var x = SP().choices(m); SP().MINE.concat(ids ? [] : ['pin', 'move']).forEach(function (f) { x[f] = ids ? x[f].filter(function (id) { return ids.indexOf(id) < 0; }) : []; }); return x; }
  // The topics that the choices m bring, and their single questions by name.
  function brings(m) { var t = table(); list({ choices: m }).forEach(function (x) { if (!x.later || x.low) t[topicOf(x.ref)] = t[nameIn(x.ref)] = true; }); return t; }
  // topics(o): [{ id, level, why, mine, up, n, of, set }], in the order in which they come up. level: more, normal, extra or off. why: the part
  // that brings the topic, { what: 'job', 'spec', 'tool', 'own', 'card' or 'me', name }. An own specialty is 'own', and a pasted posting is a
  // 'card' without a name. mine: the owner changed its level. up: what the focus
  // brings of it, 'topic' for the whole topic, 'question' for single questions, or ''. n: how many of its questions are in the sets that
  // are enough, of: how many the plan has in all. set: the number of the first set with one of them.
  function topics(o) {
    var m = choicesOf(o) || SP().choices(o), bare = without(m), job = SP().choices(bare), L = SP().levels(m), L0 = SP().levels(bare), had = brings(bare), card = SP().named(m), row = table(), out = [], p = plan(o), has;
    job.spec = []; job.tools = []; job.post = []; has = brings(job);
    // The parts of the focus that bring one of these forward: the topic itself, or only some of its questions.
    function by(match) { return L0.up.filter(function (u) { return u.ids.some(match); }).map(function (u) { return u.by; }); }
    function some(l) { return { what: l[0].what, name: names(l.map(function (b) { return b.name; })) }; }
    function add(id) {
      if (own(row, id) || !topic(id)) return row[id];
      var x = at(L.of, id), was = at(L0.of, id), all = by(function (y) { return y === id; }), part = by(function (y) { return isOne(y) && topicOf(refOf(y)) === id; });
      row[id] = { id: id, level: x ? x.level : 'normal', why: was && was.level !== 'more' ? was.by : all.length ? some(all) : was ? was.by : own(card, id) ? { what: 'card', name: card[id] } : has[id] ? { what: 'job' } : part.length ? some(part) : had[id] ? { what: 'job' } : { what: 'me' }, mine: !!x && x.by.what === 'me', up: all.length ? 'topic' : part.length ? 'question' : '', n: 0, of: 0, set: 0 };
      out.push(row[id]);
      return row[id];
    }
    list(o).forEach(function (x) { if (!x.later || x.low) add(topicOf(x.ref)).of++; });
    m.drop.forEach(function (id) { if (had[id]) add(id); });
    SP().owned(m).forEach(function (s) { s.drop.forEach(function (id) { if (has[id]) add(id); }); });
    p.sets.forEach(function (s) { s.refs.forEach(function (r) { var t = own(row, topicOf(r)) && row[topicOf(r)]; if (!t) return; if (!s.later) t.n++; t.set = t.set || s.num; }); });
    return out;
  }
  // questions(o, id): the questions of one topic in the plan o: [{ ref, name, level, set }]. name: as in nameIn. level: as in topics, or ''
  // when the plan does not have the question. set: the number of its set, or 0.
  function questions(o, id) {
    var m = choicesOf(o) || SP().choices(o), L = SP().levels(m), had = brings(m), at = table(), t = topic(id);
    plan(o).sets.forEach(function (s) { s.refs.forEach(function (r) { at[r] = s.num; }); });
    return t.core.concat(t.extra).map(function (r) { var l = SP().levelOf(L, nameIn(r), id); return { ref: r, name: nameIn(r), level: l === 'off' || had[nameIn(r)] ? l : '', set: at[r] || 0 }; });
  }
  // names(['a', 'b', 'c']): "a, b, and c"
  function names(l) { return l.length < 3 ? l.join(/ and /.test(l.join()) ? ', and ' : ' and ') : l.slice(0, -1).join(', ') + ', and ' + l[l.length - 1]; }
  // change(m, ids, level): the choices m after one change by hand, to a topic, a single question (its name in nameIn) or a list of them.
  // level: 'more', 'normal' or 'off', or 'on' for what the other parts of the plan say. Only what differs from these is kept, so a change
  // that is taken back leaves nothing behind.
  function change(m, ids, level) {
    ids = [].concat(ids);
    var x = without(m, ids), L, had;
    // Off for a topic is off for all of it, so what the owner had raised or added in it goes too.
    if (level === 'off') ['more', 'add', 'norm'].forEach(function (f) { x[f] = x[f].filter(function (y) { return !isOne(y) || ids.indexOf(topicOf(refOf(y))) < 0; }); });
    L = SP().levels(x); had = brings(x);
    ids.forEach(function (id) {
      // What the other parts say. A question that they don't speak of goes with its topic. Extra means nothing when the plan does not have it.
      var one = isOne(id) && topicOf(refOf(id)), said = own(L.of, id) ? L.of[id].level : one ? SP().levelOf(L, id, one) : '', was = own(had, id) ? said || 'normal' : said === 'extra' || (one && said !== 'off') ? '' : said;
      if (level === 'on' ? !was : level !== was && (was || level !== 'off')) x[level === 'off' ? 'drop' : level === 'more' ? 'more' : was ? 'norm' : 'add'].push(id);
    });
    // A set with a place of its own is known by one of its questions. When that one is off now, the next question of the set takes over.
    if (level === 'off') handOver(x, m);
    return x;
  }
  function handOver(x, m) {
    var L = SP().levels(x), names = x.pin.concat(x.move.map(function (y) { return SP().noteOf(y).id; })).filter(function (y) { return isOne(y) && off(y); });
    function off(name) { return SP().levelOf(L, name, topicOf(refOf(name))) === 'off'; }
    if (names.length) plan({ choices: m, time: 'all' }).sets.forEach(function (s) {
      var l = s.refs.map(nameIn), was = l.filter(function (y) { return names.indexOf(y) >= 0; })[0], next = l.filter(function (y) { return !off(y); })[0];
      if (!was || !next) return;
      x.pin = x.pin.map(function (y) { return y === was ? next : y; });
      x.move = x.move.map(function (y) { return SP().noteOf(y).id === was ? next + y.slice(was.length) : y; });
    });
  }
  // often(o, id): { n, of } when interviews for the plan o ask about this topic often (freqOf), or this single question: a question of it is in
  // n of the of reports on its round. null when they don't.
  function often(o, id) {
    var out = null;
    SP().roundsOf(choicesOf(o) || SP().choices(o)).forEach(function (r) {
      reported(r.job, r.kind).forEach(function (x) { if (x[1] && x[2] > 1 && (topicOf(x[0]) === id || nameIn(moved(x[0])) === id) && (!out || x[1] > out.n)) out = { n: x[1], of: window.ASKED.of[r.job][r.kind] }; });
    });
    return out;
  }
  // How often a question was reported: for the plan o, or for the one in the address, or in all reports.
  // The last plan is kept by ref (LAST), and so is the one in the address (HERE), because a page asks for many questions in a row.
  var LAST = { o: null, by: null }, HERE = null;
  function count(ref, o) {
    var l;
    if (o === undefined && window.PLANS) o = HERE = HERE || SP().here();
    // The list first: when it is made new, it clears LAST.
    if (o && (LAST.o !== o || !LAST.by)) { l = list(o); LAST = { o: o, by: table() }; l.forEach(function (x) { LAST.by[x.ref] = x; }); }
    return (o && LAST.by[ref]) || { ref: ref, n: asked(ref).n, freq: best(ref) };
  }

  // ------------------------------------------------------------ the plan
  // size: the questions of a set, 5 until the reader chooses another number on the page of a plan.
  function size() { return P().many('set', 5); }
  // How many minutes things take for a person who finds most of them new (measured and compared in research/70 to 73). read: say it, look, say
  // it again. A deep dive (deep) has the whole text. say: a question of a mock interview, with a look at its key points. quiz: one question.
  // task: one task. puzzle: a task that is an algorithm puzzle (owner, 2026-12-24, from research/71). sheet: the 15 min version of the cheat
  // sheet, once. OWN: an answer about yourself takes longer, because you have to find your example first. These are the only minutes of the
  // site: every page asks minutes(what, refs or a number, depth). For tasks the refs are their ids.
  var MIN = { read: 3.5, deep: 7, say: 2, quiz: 1.5, task: 12, short: 4, puzzle: 25, sheet: 15 }, OWN = 1.4;
  function minutes(what, refs, depth) {
    var each = MIN[what === 'read' && depth === 'deep' ? 'deep' : what];
    if (typeof refs === 'number' || what === 'quiz') return each * (refs.length || refs);
    return refs.reduce(function (a, r) { return a + (what === 'task' ? (isPuzzle(r) ? MIN.puzzle : each) : each * (ABOUT.test(areaIn(topicOf(r))) ? OWN : 1)); }, 0);
  }
  // about(id): what data/picks.js knows of a task of data/scen/ before its file is loaded: { type, level, imp, asks }.
  function about(id) { return at(window.EX_ABOUT, id) || {}; }
  function isPuzzle(id) { return about(id).type === 'script' && split(M().picks('code-puzzle').ex).indexOf(id) >= 0; }
  // The list in sets, in order. A set of 5 has at most 2 questions of one topic, but one of a topic about you, and 3 stories. A single question
  // about you that the focus brings (one), such as "Why the change?", takes no place away from another one of its topic. A question
  // comes one set earlier when it is worth nearly as much as the next one and its area is in the set already, but the next one does not
  // wait when it has more reports than every question of the set. The sets depend on nothing
  // else, so they are the same for every time left, on every day, and after every rating.
  // most: how many questions of one topic a set of this size takes. The size comes from cut, because size() reads the whole saved state.
  function most(x, size) { return Math.ceil((STORIES.test(x.topic) ? 3 : ABOUT.test(x.area) ? 1 : 2) * size / 5); }
  function cut(l) {
    var SIZE = size(), left = l.map(function (x, i) { var t = topicOf(x.ref); return { ref: x.ref, v: x.v, n: x.n, later: x.later, topic: t, area: areaIn(t), home: Math.floor(i / SIZE), fix: x.fix, one: x.one }; }), out = [], set, free, x;
    // fix: a question that was moved here comes now, and not a set earlier.
    function few(y) { return y.home <= out.length + (y.fix ? 0 : 1) && (y.one || set.filter(function (z) { return z.topic === y.topic && !z.one; }).length < most(y, SIZE)); }
    function fits(y) { return y.v * 2 >= left[0].v && few(y); }
    function top(z) { return z.n < x.n; }
    function near(y) { return y.later === x.later && y.v * 1.25 >= x.v && set.some(function (z) { return z.area === y.area; }); }
    while (left.length) {
      set = [];
      while (set.length < SIZE && left.length) {
        free = left.filter(fits); x = left.filter(function (y) { return y.fix && y.home <= out.length && few(y); })[0] || free[0] || left.filter(few)[0] || left[0];
        if (!x.fix && x.home >= out.length && !set.every(top)) x = free.filter(near)[0] || x;
        set.push(x); left.splice(left.indexOf(x), 1);
      }
      out.push(grouped(set.map(function (y) { return y.ref; })));
    }
    return out;
  }
  // The sets of a list, cut once. l.own: how many of them hold a question of the round itself. l.need: how many are enough when there is
  // time for all. With reports enough to go by, the sets after the last reported question are extra. An online test and a mix need their
  // own sets.
  var PROOF = 50;
  function setsOf(l, of) {
    if (l.sets) return l.sets;
    // The topics that a part of the plan made extra (low) begin with a set of their own.
    var row = table(), own = 0, need = 0, low = l.map(function (x) { return !!x.low; }).indexOf(true), sets = low < 0 ? cut(l) : cut(l.slice(0, low)).concat(cut(l.slice(low)));
    l.forEach(function (x) { row[x.ref] = x; });
    if (l.m) sets = placed(sets, l.m);
    sets.forEach(function (refs, i) { if (refs.some(function (r) { return !row[r].later; })) own = i + 1; if (refs.some(function (r) { return row[r].hit && !row[r].later; })) need = i + 1; });
    Object.defineProperty(l, 'own', { value: own });
    Object.defineProperty(l, 'need', { value: of >= PROOF && need ? need : own });
    Object.defineProperty(l, 'sets', { value: sets });
    return sets;
  }
  function grouped(set) { var ids = uniq(set.map(topicOf)); return sorted(set, function (a, b) { return ids.indexOf(topicOf(a)) - ids.indexOf(topicOf(b)); }); }
  // Short names of the topics and of the areas, for the titles of sets. A topic that is not here has its name up to the first comma.
  var NAMES = {
    recruiter: 'your background', why: 'why this job', project: 'your project', stories: 'stories', lp: 'leadership principles', leader: 'senior leaders', limit: 'deep questions', 'ai-tools': 'AI tools', 'code-ai': 'AI coding', worktools: 'new tools', takehome: 'take-home work', 'takehome-data': 'data take-home', tests: 'online tests', questions: 'your questions', practice: 'weaknesses', 'rounds-support': 'support interviews', 'rounds-devops': 'DevOps interviews', 'rounds-solutions': 'solutions interviews', 'rounds-fde': 'forward deployed interviews', 'rounds-similar': 'related jobs', 'rounds-data': 'analytics interviews', 'rounds-pm': 'program manager interviews', 'rounds-analyst': 'analyst interviews', 'rounds-ai': 'AI engineer interviews', 'rounds-revops': 'sales interviews', 'rounds-dc': 'data center interviews',
    'hire-leaving': 'why you left', 'hire-auth': 'work authorization', 'hire-agency': 'staffing agencies', 'hire-rtr': 'agency submissions', 'hire-pay': 'pay', 'hire-offer': 'comparing offers', 'hire-checks': 'after the offer', 'hire-mandarin': 'Mandarin',
    'oa-start': 'test setup', 'oa-code': 'HackerRank', 'oa-code-other': 'other code tests', 'oa-speed': 'speed tests', 'oa-self': 'work style tests', 'oa-video': 'recorded video', 'oa-ai': 'AI rules', 'oa-gov': 'county jobs',
    roleplay: 'role play', reply: 'customer updates', angry: 'angry customers', explain: 'simple explanations', discovery: 'customer needs', objections: 'objections', pilot: 'customer trials', 'tam-account': 'keeping customers', vague: 'vague problems', products: 'employer products',
    patterns: 'tricky faults', method: 'troubleshooting', incident: 'incidents', postmortem: 'incident reviews', risk: 'hard decisions', ready: 'risk checks', survive: 'disaster recovery',
    open: 'opening websites', ip: 'IP addresses', tcp: 'TCP', dns: 'DNS', 'dns-aws': 'Route 53', tls: 'TLS', http: 'HTTP', lb: 'load balancers', vpc: 'VPC', firewalls: 'security groups', endpoints: 'VPC endpoints', hybrid: 'VPNs and peering', cdn: 'CloudFront', 'net-tools': 'network commands',
    boot: 'Linux boot', process: 'processes', disk: 'full disks', load: 'memory', 'linux-inside': 'inside Linux', 'linux-net': 'Linux networking', 'linux-logs': 'logs', 'linux-in': 'instance access', os: 'slow servers', windows: 'Windows servers', patch: 'patches', 'it-desk': 'PC problems', 'it-analyst': 'county applications',
    browser: 'browsers', frontend: 'frontend', api: 'APIs', django: 'Django', 'api-fault': 'API faults', apigw: 'API Gateway', signin: 'sign-in', cognito: 'Cognito', 'access-life': 'user access', websec: 'web security', vuln: 'vulnerabilities', mobile: 'mobile apps', 'proxy-debug': 'proxy debugging', hosting: 'web hosting',
    'aws-core': 'AWS services', lambda: 'Lambda', 'lambda-ship': 'Lambda releases', messages: 'queues', dynamo: 'DynamoDB', iam: 'IAM', watch: 'CloudWatch', compute: 'Auto Scaling', 'cloud-cost': 'cloud cost', azure: 'Azure', gcp: 'Google Cloud', objstore: 'object storage',
    release: 'releases', docker: 'Docker', k8s: 'Kubernetes', 'k8s-bad': 'failing Pods', 'k8s-self': 'running Kubernetes', 'ecs-eks': 'ECS', pipeline: 'build pipelines', ci: 'build machines', git: 'Git', terraform: 'Terraform', cfn: 'CloudFormation', monitoring: 'monitoring', otel: 'OpenTelemetry', 'why-that': 'your choices',
    sql: 'SQL', 'sql-more': 'harder SQL', 'db-slow': 'slow queries', 'db-locks': 'database locks', 'db-connect': 'database connections', 'db-copies': 'database copies', 'db-change': 'table changes', 'db-choose': 'database types', 'db-server': 'database servers', 'db-products': 'NoSQL',
    reconcile: 'wrong numbers', model: 'data models', 'model-worked': 'data model cases', metrics: 'metrics', dbt: 'dbt', quality: 'data quality', pipes: 'data pipelines', 'legacy-move': 'old systems', stream: 'Spark', hadoop: 'Hadoop', warehouse: 'data warehouses', powerbi: 'Power BI', looker: 'Tableau', dash: 'dashboards', excel: 'Excel', stats: 'A/B tests', 'stats-basics': 'statistics', bizcase: 'business cases',
    rag: 'RAG', agents: 'agents', 'mcp-build': 'MCP servers', aieval: 'testing AI', 'ai-live': 'live AI', aicost: 'AI cost', ml: 'language models', 'ml-basics': 'machine learning', 'ml-train': 'training a network', 'ml-rank': 'recommendations', 'ml-live': 'live models', 'ai-biz': 'AI use cases',
    'code-data': 'messy data', 'code-build': 'small programs', 'code-puzzle': 'code puzzles', 'python-deep': 'Python', 'code-read': 'reading code', langs: 'programming languages', scripts: 'scripts',
    'design-how': 'design questions', 'design-defend': 'design changes', 'design-connect': 'connecting systems', ipaas: 'integration platforms', 'design-blocks': 'rate limits', 'design-backend': 'backend design', 'design-access': 'customer access', 'design-cloud': 'app uptime', 'design-live': 'going live', 'design-infra': 'infrastructure design',
    plan: 'project schedules', 'pm-risk': 'project risk', 'pm-people': 'stakeholders', 'pm-budget': 'project budgets', 'pm-agile': 'Agile', vendors: 'vendors', spend: 'costs and savings', p6: 'Primavera P6', 'pm-tools': 'tracking tools', changes: 'change orders', procore: 'Procore', 'pm-sysdesign': 'system design', 'pm-techbasics': 'technical basics', 'program-sense': 'program plans', 'pm-implement': 'go-live', 'pm-capital': 'capital projects',
    'dc-build': 'data center construction', 'dc-power': 'power and cooling', 'dc-plant': 'generators and chillers', 'dc-capacity': 'capacity planning', 'dc-data': 'facility data', 'dc-supply': 'lead times', hw: 'server hardware', gpu: 'GPU clusters', 'hw-safety': 'safety and cables', 'dc-net': 'switches', 'dc-work': 'daily work',
    ie: 'industrial engineering', 'sc-case': 'supply chain cases', demand: 'demand forecasts', 'ship-data': 'shipment data', 'last-mile': 'last-mile delivery', 'trade-risk': 'supplier risk',
    salesops: 'sales forecasts', 'crm-data': 'CRM data', 'crm-admin': 'CRM setup', routing: 'lead routing', 'ops-case': 'sales operations', 'gtm-build': 'lead tools', attribution: 'attribution', 'growth-ops': 'contract awards', payments: 'payment networks', credit: 'credit risk', 'id-fraud': 'identity fraud', 'fraud-score': 'fraud scores', health: 'healthcare data', 'hc-exchange': 'health records', 'hc-payment': 'Medicare claims', 'hc-plans': 'health plans', 'hr-data': 'HR data', gov: 'public sector data', 'audit-controls': 'audits', 'fin-records': 'message records', 'sec-frameworks': 'security frameworks', 'privacy-laws': 'privacy laws',
    'ind-how': 'the industry', 'ind-fin': 'fintech', 'ind-dc': 'cloud and chips', 'ind-health': 'healthcare', 'ind-saas': 'B2B SaaS', 'ind-gov': 'public sector', 'ind-sec': 'security', 'ind-ad': 'ad fees', 'ind-build': 'construction', 'ind-voice': 'voice agents', 'ind-human': 'human services', 'ind-grants': 'grants', 'ind-fedbuy': 'federal buying', 'ind-crypto': 'crypto', 'ind-market': 'order books', 'ind-tax': 'sales tax', 'ind-retail': 'retail data', 'ind-commerce': 'ecommerce', 'ind-xslt': 'XSLT', 'ind-ctv': 'connected TV'
  }, AREAS = { talk: 'interview', hire: 'first call', screens: 'online test', customer: 'customer', trouble: 'troubleshooting', net: 'networking', linux: 'Linux', web: 'web', aws: 'AWS', ship: 'deployment', db: 'database', data: 'data', ai: 'AI', code: 'coding', design: 'system design', pm: 'project', dc: 'data center', buying: 'buying', biz: 'business', industry: 'industry', market: 'market' };
  function shortName(id) { var t = M().subject(movedTopic(id)), x = t ? t.name.split(': ') : ['']; return (t && at(NAMES, t.id)) || (x[0] === 'Employer market' ? x[1] + ' market' : x[0].split(/, | \(/)[0]); }
  function areaName(area) { return at(AREAS, area) || 'other'; }
  // The product dbt is written with a small letter, also at the start.
  function capital(s) { return /^dbt\b/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1); }
  function joined(l) { return capital(l.join(l.length === 2 && !/ and /.test(l.join()) ? ' and ' : ', ')); }
  // The title of a set names more than half of its questions, in 2 to 6 words: up to 3 of its topics, the ones with most questions first,
  // or else its areas.
  function setTitle(refs) {
    function title(of, name, end) {
      var n = table(), says = refs.map(function (r) { return name(of(r)); }), all;
      says.forEach(function (x) { n[x] = (n[x] || 0) + 1; });
      all = sorted(uniq(says), function (a, b) { return n[b] - n[a]; });
      function find(from, names, had) {
        var one = names.length === 1 && names[0].indexOf(' ') < 0, text = joined(names) + (end || one ? ' questions' : ''), i, found = '';
        if (had * 2 > refs.length && split(text).length <= 6 && (end || !one || all.length === 1)) return text;
        for (i = from; names.length < 3 && i < all.length && !found; i++) found = find(i + 1, names.concat(all[i]), had + n[all[i]]);
        return found;
      }
      return find(0, [], 0);
    }
    return title(topicOf, shortName) || title(function (r) { return areaIn(topicOf(r)); }, areaName, true) || 'Mixed questions';
  }
  function depth() { return P().load().studyMode === 'deep' ? 'deep' : 'quick'; }
  // How many reports the order of a plan can go by: those of its interview with the fewest. None for an online test, or without a job.
  function reportsOn(m) {
    var c = m.card && SP().card(m.card), l = [[c ? c.job : m.job, m.kind || 'tech']].concat((m.also || []).map(function (a) { var y = a.card && SP().card(a.card); return [y ? y.job : a.job, a.kind]; }));
    return Math.min.apply(null, l.map(function (x) { return x[1] === 'test' ? 0 : at(at((window.ASKED || {}).of, x[0]), x[1]) || 0; }));
  }
  // plan(o): o is what StudyPlan.here() gives, or the same made by hand: { job, card or mix, kind, time }.
  // enough: how many of the sets are enough for the time left. The others are extra: later is true on these. roundDone: the sets that are
  // enough are done and none of the extra ones is begun, or every set is done. Once the interview time has passed, the extra ones just go on.
  // doneName: what a screen says then.
  // The time left gives the minutes for the sets: all the work, less what else it needs (day in data/plans.js). A set takes its own minutes
  // and later those of its repeats, and as many sets as fit are enough. The extra ones are for a reader who knows a part already: MORE times
  // as many questions fit then.
  // The reader can choose how many questions the plan has (state.planMany). Then the time left does not count, and nothing is extra.
  // of: how many there are. minutes of a set: all its parts. left: what of it is still to do.
  // mixer(kind, role, depth, typed, choose) gives the function that says what a set is made of. Called with the sets in order, it sets
  // s.parts = [{ how, n, minutes }], s.minutes and s.left, and choose (made by chooser) sets s.task. The questions come first: read them,
  // say them. A task stands between the two, because an answer that is said right after it was read is soon forgotten. An online test has
  // no mock interview, but a quick quiz with two questions for each one of the set. In a technical round and in a test, a task comes with
  // every second set, from the second one on. In a technical round the sets between them have a quick quiz. It is shorter, so there is less
  // quiz than tasks (owner, 2026-12-24). A round where people write code or SQL (typed) has a task there too, and no quiz. A recruiter call
  // and a final loop have neither. When this role has no task on the topics of a set, the next set gets it. A set that is mostly about the
  // reader (storyGroups in data/plans.js) has no quiz either: to pick the right sentence doesn't train to tell a story (owner, 2026-12-24,
  // research/72-plan-review-datacenter-program.md, change 3).
  // The ways that the reader chose for sets (state.practice.setOwn) take the place of this mix. setquiz, settask: their numbers.
  var MORE = 1.8, TYPED = 0.1;
  // work: a round that is mostly tasks (byTopic in data/plans.js). Every set has some, also the first, and a shorter quiz.
  // They are short: a situation to read, and one choice (MIN.short).
  function mixer(kind, role, depth, typed, choose, work) {
    var own = ((P().load().practice || {}).setOwn || []).filter(Boolean), auto = !own.length, test = kind === 'test', quizzes = P().many('setquiz', 0), most = P().many('settask', work ? 3 : 1), first = true, turn = true;
    return function (s) {
      var n = s.refs.length, ids = uniq(s.refs.map(topicOf)).filter(Boolean), l = [], quiz, task, opens;
      function there(of) { return uniq(flat(ids.map(of))).length; }
      function add(how, k, min) { if (k) l.push({ how: how, n: k, minutes: Math.round(min) }); }
      quiz = Math.min(there(function (id) { return M().split(M().picks(id).q); }), quizzes || (test && !work ? 2 * n : n));
      task = Math.min(there(function (id) { return M().tasksFor(id, role).concat(topic(id).cases); }), most);
      if (auto) {
        if (!test && (kind !== 'tech' || turn || s.refs.filter(aboutYou).length * 2 > n)) quiz = 0;
        if (!work && (first || !turn || (kind !== 'tech' && !test))) task = 0;
        // turn: whose turn the next set is, a task's or not. A task that found no set yet keeps it.
        turn = typed || !turn || !task; first = false;
      }
      function on(how) { return auto || own.indexOf(how) >= 0; }
      opens = choose(s, on('tasks') ? task : 0);
      if (on('read')) add('read', n, minutes('read', s.refs, depth));
      if (on('tasks') && !test) add('tasks', task, minutes('task', opens));
      if (auto ? !test : on('mock')) add('mock', n, minutes('say', s.refs));
      if (on('quiz')) add('quiz', quiz, minutes('quiz', quiz));
      if (on('tasks') && test) add('tasks', task, work ? opens.reduce(function (a, id) { return a + (/^(judge|rank|mc)$/.test(about(id).type) ? MIN.short : minutes('task', [id])); }, 0) : minutes('task', opens));
      if (!l.length) add('read', n, minutes('read', s.refs, depth));
      s.parts = l;
      s.minutes = l.reduce(function (a, x) { return a + x.minutes; }, 0);
      s.left = s.done ? 0 : l.reduce(function (a, x) { return a + (s.learned && x.how === 'read' ? 0 : x.minutes); }, 0) || s.minutes;
    };
  }
  // The plan chooses the task of each set, so that it counts the right minutes for it. data/plans.js says what the interviews for a job test
  // (tasks), each kind as often as its share, and the sets share them out: each set takes the kind that is furthest behind its share and has
  // a task on the topics of the set that no set before it opened. A task on a question of the set (asks) is half a task ahead of the others,
  // unless a task before it practiced the same question. A hard one waits until no other kind has an easier one. A kind with a topic
  // (script:code-puzzle) also comes in a set about other things, once the plan has asked about that topic, and the same kind without a topic
  // stands for its other tasks. A job without such a list goes through all kinds in turn, set by set. The kinds that the reader chose for
  // sets (state.practice.setKinds) take their place.
  // chooser(job, round, role) gives a function f(s, n) that is called with the sets in order. n: how many tasks of a kind the set opens, 0
  // for a set without this part. It returns their ids, and sets s.task = { kind, live, topics, first }, or null when there is none: the kind
  // that the plan opens, whether it is said aloud, the topics whose tasks the set has, and first(kind), the ids of data/scen/ that come first.
  function chooser(job, round, role) {
    var says = split((at(window.PLANS.tasks, job) || {})[round === 'test' ? 'test' : 'other']), mine = (P().load().practice || {}).setKinds || [];
    // The number of the first set that opened a task, had a topic, asked a question, and practiced a question with a task.
    var opened = table(), had = table(), asked = table(), trained = table();
    var list = uniq(says).map(function (y) { var x = y.split(':'); return { kind: x[0], topic: x[1] || '', share: says.filter(function (z) { return z === y; }).length, n: 0 }; });
    // When the plan asks what a task practices: 0 in this set, 1 before it, 2 never or later, or a task before this set practiced it.
    function near(x, num) { return x.asks.reduce(function (best, r) { return Math.min(best, trained[r] < num ? 2 : asked[r] === num ? 0 : asked[r] < num ? 1 : 2); }, 2); }
    // The tasks of a kind on these topics, in the order in which a set opens them: those that practice a question of the set, then a question
    // that the plan asked before, then the others. Easier ones come first, and hard ones last. Without a list they have the order of
    // scenarios.html: the tags, then the files. live: the ones that are said aloud.
    function on(kind, live, ts, num) {
      var types = kind.split(','), l = [], seen = table();
      ts.forEach(function (t, i) {
        (live ? aloud(kind, t) : written(t, role)).forEach(function (x) {
          if (seen[x.id] || (!live && types.indexOf(x.type) < 0)) return;
          seen[x.id] = true;
          l.push({ x: x, by: live ? [] : says.length ? [x.hard > 1 ? 3 : near(x, num), x.hard, i, x.rank] : [x.rank, x.place] });
        });
      });
      return (live ? l : sorted(l, function (a, b) { for (var i = 0; i < a.by.length; i++) if (a.by[i] !== b.by[i]) return a.by[i] - b.by[i]; return 0; })).map(function (y) { return y.x; });
    }
    function news(l, num) { return l.filter(function (x) { return !(opened[x.id] < num); }); }
    // An entry without a topic stands for the other tasks of its kind.
    function free(e, live, ts, num) {
      return news(on(e.kind, live, e.topic ? [e.topic] : ts, num), num).filter(function (x) { return e.topic || !list.some(function (y) { return y.topic && y.kind === e.kind && x.topics.indexOf(y.topic) >= 0; }); });
    }
    // The kinds that have tasks on these topics, in the order of the page.
    function kindsOn(ts) {
      var types = table();
      ts.forEach(function (t) { written(t, role).forEach(function (x) { types[x.type] = true; }); });
      return Object.keys(KINDS).filter(function (k) { return ts.some(function (t) { return aloud(k, t).length; }); }).map(function (k) { return { kind: k, live: true }; })
        .concat(TYPES.filter(function (k) { return k.id.split(',').some(function (t) { return types[t]; }); }).map(function (k) { return { kind: k.id, live: false }; }));
    }
    return function (s, n) {
      var num = s.num, topics = uniq(s.refs.map(topicOf)).filter(Boolean), all = topics, now = null, here = [], l, opens;
      function first(kind) { var l = (now.live || kind !== now.kind ? [] : now.l).concat(on(kind, false, topics, num)); return uniq(news(l, num).concat(l).map(function (x) { return x.id; })); }
      s.refs.forEach(function (r) { asked[r] = asked[r] || num; });
      topics.forEach(function (t) { had[t] = had[t] || num; });
      list.forEach(function (e) {
        if (e.topic && !had[e.topic]) return;
        var live = own(KINDS, e.kind), l = live ? free(e, true, topics, num) : [], behind;
        if (!l.length) { live = false; l = free(e, false, topics, num); }
        if (!l.length) return;
        behind = (e.n + (near(l[0], num) ? 0.5 : 0)) / e.share + (l[0].hard > 1 ? 1000 : 0);
        if (!now || behind < now.behind) now = { e: e, kind: e.kind, live: live, l: l, behind: behind };
      });
      if (now && now.e.topic) all = uniq([now.e.topic].concat(topics));
      if (!now || mine.length) here = kindsOn(all);
      // None of the list fits: all kinds take turns, but with a list only those with a new task.
      if (!now && here.length) {
        l = here.filter(function (k) { return says.length && free({ kind: k.kind }, k.live, topics, num).length; });
        if (!l.length) l = here;
        now = l[Math.floor(num / 2) % l.length];
        l = on(now.kind, now.live, topics, num); now.l = news(l, num).concat(l);
      }
      s.task = now && { kind: now.kind, live: now.live, topics: all, first: says.length ? first : function () { return []; } };
      l = here.filter(function (k) { return mine.indexOf(k.kind + (k.live ? '!' : '')) >= 0; });
      function ids(l) { return uniq(l.map(function (x) { return x.id; })).slice(0, n); }
      opens = !n ? [] : flat(l.length ? l.map(function (k) { return k.live ? ids(on(k.kind, true, all, num)) : first(k.kind).slice(0, n); }) : now ? [ids(now.l)] : []);
      opens.forEach(function (id) { opened[id] = opened[id] || num; split(about(id).asks).forEach(function (r) { trained[r] = trained[r] || num; }); });
      if (n && now && now.e) now.e.n++;
      // The number that the reader chose counts, also when the set has fewer tasks of the kind.
      while (opens.length < n) opens.push('');
      return opens;
    };
  }
  // written(topic, role): the tasks of data/scen/ on a topic, with what data/picks.js knows of them. aloud(kind, topic): the same for those
  // that are said aloud. hard: 0 easy, 1 medium or not said, 2 hard. rank: its tag for the role. place: where it stands in the files.
  // topics: all of its topics. They never change, and every plan asks for them, so they are kept.
  var KEPT = table(), PLACE = null, OF = null;
  function written(topic, role) {
    var k = role + ' ' + topic;
    if (!window.EX_ABOUT || !window.PICKS) return [];
    if (!PLACE) {
      PLACE = table(); OF = table();
      Object.keys(window.EX_ABOUT).forEach(function (id, i) { PLACE[id] = i; });
      Object.keys(window.PICKS).forEach(function (t) { split(M().picks(t).ex).forEach(function (id) { (OF[id] = OF[id] || []).push(t); }); });
    }
    return KEPT[k] || (KEPT[k] = M().tasksFor(topic, role).map(function (id) {
      var x = about(id);
      return { id: id, type: x.type, hard: x.level === 'Easy' ? 0 : /^Hard/.test(x.level) ? 2 : 1, rank: ['more', '', 'less', 'skip'].indexOf(at(x.imp, role) || ''), place: PLACE[id], asks: split(x.asks), topics: OF[id] || [] };
    }));
  }
  function aloud(kind, topic) {
    var k = kind + '! ' + topic;
    return KEPT[k] || (KEPT[k] = tasks({ kind: kind, topic: topic }).map(function (r) { return { id: r, hard: 1, asks: [], topics: [topic] }; }));
  }
  // Set 1 begins with the 15 min version of the cheat sheet (owner, 2026-12-24): a line for each topic of the plan, so that the reader has met
  // its words before the first question. It has the time that day keeps free for it (check, in data/plans.js), so no set falls out for it: a
  // recruiter call and the last hour have no such time. s.sheet: whether the set has it, or undefined for a set that never has it. The reader
  // can leave it out (state.practice.setSheet). Its tick stands with those of the plan ('sheet'). It has no time left when it was read, or when
  // the set is learned: then its words are known.
  function sheetFirst(s, kind, time, read) {
    var all = at(window.PLANS.day, kind) || {}, day = all[time] || all['2d'], m = minutes('sheet', 1);
    if (!s || !day || day.check < m) return;
    s.sheet = (P().load().practice || {}).setSheet !== false;
    if (!s.sheet) return;
    s.parts = [{ how: 'sheet', n: 1, minutes: m, done: read }].concat(s.parts);
    s.minutes += m;
    if (!s.learned && !read) s.left += m;
  }
  // Whether the reports on this round are about writing code or SQL, at least one question in ten. l: the list of the plan.
  function isTyped(l) {
    var all = 0, code = 0;
    l.forEach(function (x) { if (x.later) return; all += x.n; if (/^sql/.test(topicOf(x.ref)) || areaIn(topicOf(x.ref)) === 'code') code += x.n; });
    return code > 0 && code >= all * TYPED;
  }
  function plan(o) {
    if (!o || (o.mix && !mixOf(o.mix)) || (!o.mix && !o.choices && !o.card && !o.job)) return null;
    var T = SP().time(o.time) || SP().time('1d'), mix = choicesOf(o), deep = o.depth === 'deep' || o.depth === 'quick' ? o.depth : depth(), K = SP().kind(mix ? mix.kind : o.kind) || SP().kind('tech'), c = !mix && o.card && SP().card(o.card), J = M().job(c ? c.job : o.job);
    if (!mix && !J) return null;
    var total = P().many('plan:' + key(o), 0), count = 0, D = total ? null : (at(window.PLANS.day, K.id) || {})[T.id], room = D ? D.work - D.stories - D.employer - D.ask - D.check : 0, l = list(o), all = setsOf(l, reportsOn(mix || { job: J.id, kind: K.id })), done = ticks(o), sets = [], used = 0, fit = 0, full = false, enough;
    // The role whose tasks count: that of the page, or of the job when only the choices of a plan are given.
    var main = mix && !J ? M().job((SP().card(mix.card) || mix).job) : J, role = o.role || (main || {}).role || P().role;
    var parts = mixer(K.id, role, deep, K.id === 'tech' && isTyped(l), chooser((main || {}).id, K.id, role), byTopic((main || {}).id, K.id));
    all.some(function (refs) {
      if (total ? count >= total : full && sets.length >= Math.round(fit * MORE)) return true;
      if (total) refs = refs.slice(0, total - count);
      var learned = refs.every(function (r) { return done['l:' + r] || state(r) === 'got'; }), mocked = refs.every(function (r) { return done['m:' + r]; }), s, cost;
      s = { num: sets.length + 1, key: 'set:' + refs.join('+'), title: setTitle(refs), refs: refs, learned: learned, mocked: mocked, done: learned && mocked };
      parts(s);
      sets.push(s); count += refs.length;
      // The last set counts when at least half of it fits. One set always does.
      cost = s.minutes + refs.length * (D ? D.again : 0);
      if (room && fit && used + cost / 2 > room) full = true;
      if (!full) { used += cost; fit++; }
      return false;
    });
    enough = total ? sets.length : Math.min(fit, l.need || fit);
    sets.forEach(function (s) { s.later = s.num > enough; });
    sheetFirst(sets[0], K.id, T.id, !!done.sheet);
    used = sets.slice(0, enough).reduce(function (a, s) { return a + s.minutes; }, 0); // minutes: the sets that are enough
    var refs = flat(sets.map(function (s) { return s.refs; })), now = sets.filter(function (s) { return !s.done; })[0];
    return { o: o, name: mix ? mix.name : c ? c.employer + ': ' + c.title : J.name, kind: K.id, kindName: K.name, when: T.name, at: SP().interviewAt(o), depth: deep, test: K.id === 'test', byTopic: byTopic((main || {}).id, K.id),
      count: refs.length, enough: enough, doneName: 'Your ' + (enough > 1 ? enough + ' sets are' : 'set is') + ' done', doneCount: refs.filter(function (r) { return state(r) === 'got'; }).length, minutes: used, sets: sets, setsDone: sets.filter(function (s) { return s.done; }).length,
      next: now ? { set: now.num, what: now.learned ? 'mock' : 'learn' } : null, roundDone: !!sets.length && (!now || (!SP().over(o) && now.later && !now.learned && !sets[now.num - 2].later)), of: l.length, left: flat(all).filter(function (r) { return refs.indexOf(r) < 0; }) };
  }
  // The two steps of a set are ticked question by question, in the storage of plan.js (state.planDone), so a tick stays with its
  // question when a later version of the data cuts the sets in another way. l: learned, m: said in a mock interview.
  function ticks(o) {
    var t = (P().load().planDone || {})[key(o)] || {}, m = {};
    Object.keys(t).forEach(function (k) { m[/^[lm]:/.test(k) ? k.slice(0, 2) + moved(k.slice(2)) : k] = t[k]; });
    return m;
  }
  function setOf(o, num) { var x = {}, k, p; for (k in o) if (own(o, k)) x[k] = o[k]; x.time = 'all'; p = plan(x); return (p && p.sets[num - 1]) || null; }
  function mark(o, num, what) {
    var s = setOf(o, num);
    if (!s) return;
    P().update(function (st) {
      var all = st.planDone = st.planDone || {}, m = all[key(o)] = all[key(o)] || {};
      s.refs.forEach(function (r) { m['l:' + r] = m['l:' + r] || P().today(); if (what === 'mocked') m['m:' + r] = P().today(); });
    });
  }
  // Takes the ticks of a set away: what is 'mocked' for the mock interview only, else both steps. Also the ticks that a question got
  // under the name it had before a merge.
  function unmark(o, num, what) {
    var s = setOf(o, num);
    if (!s) return;
    P().update(function (st) {
      var m = (st.planDone || {})[key(o)] || {};
      Object.keys(m).forEach(function (k) { if ((what === 'mocked' ? /^m:/ : /^[lm]:/).test(k) && s.refs.indexOf(moved(k.slice(2))) >= 0) delete m[k]; });
    });
  }
  function setDone(o, num) { var s = setOf(o, num); return !!s && s.done; }

  // ------------------------------------------------------------ ratings
  // state, rate and last work for questions and for tasks. due gives questions only.
  // SAID: the last rating of each one. HEARD: every rating of a question, as learn/review.js reads answers. A question that came back in
  // the same sitting (repeat: true) was practice, not proof: its rating is saved, but the state stays as it was, as in Learn.said.
  var SAID = null, HEARD = [];
  function ms(at) { return typeof at === 'number' ? at : new Date(String(at).replace(' ', 'T')).getTime(); }
  function note(ref, r, at) { if (at && (!SAID[ref] || at >= SAID[ref].at)) SAID[ref] = { r: r, at: at }; }
  // Got it, but with less than half of the key points ticked. The rating stays, and the schedule counts it as Not yet: people pass too
  // many of their own weak answers, and the ticks say more than the button. Nothing ticked says nothing (the old pages saved that too).
  function thin(x) { return !!(x && x.of && x.pts && x.pts.length && x.pts.length * 2 < x.of); }
  function heard(ref, r, at, repeat, x) {
    if (at) HEARD.push({ kind: 'quiz', id: ref, ok: r === 'got' && !thin(x), at: at, repeat: !!repeat, read: !!x && x.mode === 'read' });
    if (!repeat) note(ref, r, at);
  }
  // Starting again (owner, 2026-12-24): state.resetAt = { key: when }. An answer given before that moment stays in the log and in Review,
  // History, but it doesn't count any more. Every page that says how far the reader is asks counted, saidNow or statsNow, never the log.
  // The key of a question or a spoken task is its ref. A quiz question is "quiz:<id>", another task "scen:<id>".
  function entryKey(kind, id) { return kind === 'say' ? refOf(id) : kind === 'quiz' ? 'quiz:' + id : isTask(moved(id)) ? moved(id) : 'scen:' + id; }
  function resets() {
    var was = P().load().resetAt || {}, out = table();
    Object.keys(was).forEach(function (k) { var x = /^(quiz|scen):/.test(k) ? k : moved(k); out[x] = Math.max(out[x] || 0, was[k]); });
    return out;
  }
  function counted(log) {
    var R = resets();
    return !Object.keys(R).length ? log : log.filter(function (e) { var t = e && e.id && /^(say|quiz|scen)$/.test(e.kind) && R[entryKey(e.kind, String(e.id))]; return !t || ms(e.at) > t; });
  }
  // The ratings of the questions, as Learn.said gives them, and the older counts of quiz questions and results of tasks.
  function saidNow(log) {
    var by = window.Learn.said(counted(log), P().load().said), R = resets();
    Object.keys(by).forEach(function (k) { var t = R[refOf(k)]; if (t) by[k] = by[k].filter(function (x) { return ms(x.at) > t; }); if (!by[k].length) delete by[k]; });
    return by;
  }
  function after(all, kind, when) {
    var R = resets(), out = {};
    Object.keys(all || {}).forEach(function (id) { var t = R[entryKey(kind, id)]; if (!t || when(all[id]) > t) out[id] = all[id]; });
    return out;
  }
  function statsNow() { return after(P().load().qstats, 'quiz', function (x) { return (x && x.t) || 0; }); }
  function itemsNow() { return after((P().load().scen || {}).items, 'scen', function (x) { return (x && ms(x.at)) || 0; }); }
  // What a set (num) or a whole plan has that can start again: { keys, ticks, flows }. A set has its questions. A plan has everything on
  // its topics: its questions, and the quiz questions and tasks that were answered.
  function progressOf(o, num) {
    var p = plan(o), s = num && p ? p.sets[num - 1] : null, k = key(o), st = P().load(), on = table(), keys = table(), mine = (st.planDone || {})[k] || {};
    if (!p || (num && !s)) return null;
    if (!SAID) useLog();
    if (s) s.refs.forEach(function (r) { if (last(r)) keys[moved(r)] = 1; });
    else {
      p.sets.forEach(function (x) { x.refs.forEach(function (r) { on[topicOf(r)] = 1; }); });
      Object.keys(SAID).forEach(function (r) { if (on[topicOf(r)]) keys[r] = 1; });
      var pick = table();
      Object.keys(window.PICKS || {}).filter(function (t) { return on[t]; }).forEach(function (t) { M().split(window.PICKS[t].q).forEach(function (id) { pick['quiz:' + id] = 1; }); M().split(window.PICKS[t].ex).forEach(function (id) { pick['scen:' + id] = 1; }); });
      counted(RAW).forEach(function (e) { var x = e && e.id && /^(quiz|scen)$/.test(e.kind) && entryKey(e.kind, String(e.id)); if (x && pick[x]) keys[x] = 1; });
      Object.keys(statsNow()).forEach(function (id) { if (pick['quiz:' + id]) keys['quiz:' + id] = 1; });
      Object.keys(itemsNow()).forEach(function (id) { if (pick['scen:' + id]) keys['scen:' + id] = 1; });
    }
    return { keys: Object.keys(keys), ticks: Object.keys(mine).filter(function (x) { return !s || (s.sheet && x === 'sheet') || (/^[lm]:/.test(x) && s.refs.indexOf(moved(x.slice(2))) >= 0); }),
      flows: Object.keys(st.flows || {}).filter(function (id) { var f = st.flows[id].set; return f && f.plan === k && (!s || f.key === s.key); }) };
  }
  function started(o, num) { var x = progressOf(o, num); return !!x && !!(x.keys.length || x.ticks.length || x.flows.length); }
  // Starts a set or a plan again. Gives a function that puts everything back, or null when there is nothing to start again.
  // Its back is the same as data, so that the next page can offer Undo too (unreset).
  function reset(o, num) {
    var x = progressOf(o, num), k = key(o), now = Date.now(), was = { at: {}, ticks: {}, flows: {} }, undo;
    if (!x || !(x.keys.length || x.ticks.length || x.flows.length)) return null;
    P().update(function (st) {
      var R = st.resetAt = st.resetAt || {}, m = (st.planDone || {})[k] || {};
      x.keys.forEach(function (r) { was.at[r] = R[r]; R[r] = now; });
      x.ticks.forEach(function (t) { was.ticks[t] = m[t]; delete m[t]; });
      x.flows.forEach(function (id) { was.flows[id] = st.flows[id]; delete st.flows[id]; });
    });
    useLog(RAW);
    undo = function () { unreset(undo.back); };
    undo.back = { x: x, k: k, set: num ? plan(o).sets[num - 1].key : '', was: was };
    return undo;
  }
  function unreset(b) {
    P().update(function (st) {
      var R = st.resetAt = st.resetAt || {}, all = st.planDone = st.planDone || {}, m = all[b.k] = all[b.k] || {}, f = st.flows = st.flows || {};
      b.x.keys.forEach(function (r) { if (b.was.at[r]) R[r] = b.was.at[r]; else delete R[r]; });
      b.x.ticks.forEach(function (t) { m[t] = b.was.ticks[t]; });
      // The page that offers Undo has begun the set again: that new, empty session goes.
      Object.keys(f).forEach(function (id) { var s = f[id].set; if (s && s.plan === b.k && (!b.set || s.key === b.set)) delete f[id]; });
      b.x.flows.forEach(function (id) { f[id] = b.was.flows[id]; });
    });
    useLog(RAW);
  }
  // RAW: the whole log as it was given last, with what was answered since.
  var RAW = [];
  function useLog(log) {
    RAW = log = log || P().load().log || [];
    var by = saidNow(log), done = itemsNow();
    SAID = table(); HEARD = [];
    if (window.Marks) window.Marks.use(log);
    Object.keys(by).forEach(function (k) { by[k].forEach(function (x) { heard(refOf(k), x.r, ms(x.at), false, x); }); });
    function result(id, x) { if (id && id.indexOf('#') > 0 && isTask(moved(id))) note(moved(id), x.got >= x.max ? 'got' : 'missed', ms(x.at)); }
    Object.keys(done).forEach(function (id) { result(id, done[id]); });
    counted(log).forEach(function (e) {
      if (e && e.kind === 'say' && e.repeat && e.id && e.rate) heard(refOf(e.id), e.rate, ms(e.at), true, e);
      if (e && e.kind === 'scen' && !e.repeat) result(e.id, e);
    });
    return SAID;
  }
  function last(ref) { return (SAID || useLog())[moved(ref)] || null; }
  function state(ref) { var x = last(ref); return !x ? 'new' : x.r === 'got' ? 'got' : 'again'; }
  // more: { secs, of, pts, repeat }.
  function rate(ref, r, more) {
    ref = moved(ref);
    var good = r === 'got' ? 1 : 0, e = isTask(ref) ? { kind: 'scen', id: ref, type: kindOf(ref), topic: topicOf(ref), got: good, max: 1, rate: good ? 'got' : 'missed' } : { kind: 'say', id: keyOf(ref), rate: good ? 'got' : 'missed' }, k, at;
    for (k in more || {}) if (own(more, k) && !own(e, k)) e[k] = more[k];
    if (!SAID) useLog();
    e = P().record(e); at = ms(e.at);
    if (RAW.indexOf(e) < 0) RAW.push(e);
    if (e.kind === 'say') { heard(ref, e.rate, at, e.repeat, e); return; }
    if (e.repeat) return;
    note(ref, e.rate, at);
    P().update(function (s) { s.scen = s.scen || {}; (s.scen.items = s.scen.items || {})[ref] = { got: good, max: 1, at: P().today() }; });
  }
  // What the schedules of learn/review.js need to know: the next interview, from the clocks of all plans (state.planAt of plan.js, 0 when
  // none is known), and for the last round before it, which questions its sets are about. was: what the calls before this one found, for many
  // calls in a row.
  function clocks(now, was) {
    var at = P().load().planAt || {}, key = '', t = 0, w = was || {};
    Object.keys(at).forEach(function (k) { var x = (at[k] || {}).t || 0; if (x > now && (!t || x < t)) { t = x; key = k; } });
    return { now: now, interviewAt: t, lastRound: function (ref) { w[key] = w[key] || within(SP().ofKey(key, at[key].time), true); return w[key].has(ref); } };
  }
  // The questions to say again now, by the two schedules of learn/review.js: the ones rated Not yet first, then the longest wait first.
  // With an interview in the next 48 hours: 10 minutes after Not yet, then 1 hour and 4 hours after each Got it, until it went well 3
  // times in a row, and once 4 hours after a first Got it. Else 10 minutes after Not yet, and 1, 3 and 7 days after Got it. In the last
  // 36 hours before the interview, each question of its plan comes once more (last: how many of the list are here for that).
  // o: only what belongs to this plan (within), and in the order of the plan, the most asked first: a repeat takes only some of them, and on
  // the last day more wait than there is time for. A question that went wrong short.stuck times in a row comes after all others, so that it
  // doesn't take the time of those that are nearly known. Without o, all questions.
  function due(now, o) {
    if (!SAID) useLog();
    var l = dueOf(HEARD, clocks(now || Date.now()), o ? within(o).has : Boolean), last = l.last, place = table();
    if (!o) return l;
    var bad = table(), stuck = window.Learn.SETTINGS.short.stuck;
    HEARD.forEach(function (e) { if (!e.repeat) bad[e.id] = e.ok ? 0 : (bad[e.id] || 0) + 1; });
    list(o).forEach(function (x, i) { place[x.ref] = i; });
    l = l.map(function (r, i) { return [bad[r] >= stuck ? 2 : state(r) === 'again' ? 0 : 1, r in place ? place[r] : 1e4 + i, r]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
    l.last = last;
    return l;
  }
  function dueOf(log, c, has) {
    var L = window.Learn, st = L.states(log, c), when = table(), wait = L.SETTINGS.short.missSteps[0] * 60000, out;
    log.forEach(function (e) { when[e.id] = Math.max(when[e.id] || 0, e.at); });
    out = L.redo(st, Object.keys(when).filter(function (r) { return topicOf(r) && !isTask(r) && (st[r].status !== 'missed' || c.now - when[r] >= wait); })
      .sort(function (a, b) { return when[a] - when[b]; }), c).filter(has);
    out.last = out.filter(function (r) { return st[r].lastRound; }).length;
    return out;
  }
  // The answers to the questions of a plan so far, for the script that looks at a whole day (day.js): { list: [{ id, ok, at, repeat }], due(at) }.
  // due(at): the questions that are due at a time from now on, as due() says it then. since(t): everything that was answered since t (ms), the
  // oldest first.
  function answers(o) {
    if (!SAID) useLog();
    var has = within(o).has, was = {}, l = HEARD.filter(function (e) { return has(e.id); });
    return { list: l, due: function (at) { return dueOf(l, clocks(at, was), Boolean); } };
  }
  function since(t) { if (!SAID) useLog(); var i = RAW.length; while (i > 0 && ms(RAW[i - 1].at) >= t) i--; return RAW.slice(i); }

  // The link that repeats the n questions that are due, for the card "Next" of the start page and of a plan. '' when there are none.
  // In the last round before an interview most of them went well before, so they are not called open.
  function repeat(n, o) {
    var most = P().many('mock', 5), last = n && due(0, o).last * 2 > n;
    return !n ? '' : '<a class="quiet" href="' + P().esc(window.Ask.href.mock({ again: true, plan: o })) + '">' + (last ? 'Once more before the interview: ' + (n > most ? most + ' of ' : '') + M().plural(n, 'question') : n > most ? 'Repeat ' + most + ' of your ' + n + ' open questions' : 'Repeat ' + M().plural(n, 'question')) + '</a>';
  }
  // The row that opens the cheat sheet of a plan, for the start page and My plan. The lengths are those of VERSIONS in concepts.js, which these
  // pages don't load.
  function sheetRow(o) {
    return '<ul class="rows2"><li><a href="' + P().esc(href.sheet(o)) + '"><span class="t"><b>Cheat sheet</b><small>What you need to know: 15 min, 60 min or Full.</small></span><span class="m act">Read</span></a></li></ul>';
  }
  // What belongs to a plan: the topics of its job, focus and posting, also those that have no room in the time left, and the topics of its
  // sets, without the questions that the owner turned off. So nothing that was missed gets lost when the interview comes closer. The same
  // question can belong to two plans. within(o, sets): { has(ref), topic(id) }. sets: only the topics of the sets.
  function within(o, sets) {
    var on = table(), p = plan(o), m = choicesOf(o), L = m && SP().levels(m);
    (p ? p.sets : []).forEach(function (s) { s.refs.forEach(function (r) { on[topicOf(r)] = true; }); });
    if (p && !sets) list(o).forEach(function (x) { if (!x.later || x.low) on[topicOf(x.ref)] = true; });
    return { topic: function (id) { return !!on[id]; }, has: function (ref) { var t = topicOf(ref); return !!on[t] && !(L && SP().levelOf(L, nameIn(moved(ref)), t) === 'off'); } };
  }
  // When a missed task is worth another try: an hour later when the interview is near, else the next day. 0: only after the interview.
  function taskAgain(ref, c) {
    var L = window.Learn, near = L.isShortNotice(c.interviewAt, c.now), t = SAID[ref].at + (near ? L.SETTINGS.short.taskAgain * 60000 : 86400000);
    return near && t >= c.interviewAt ? 0 : t;
  }
  // The tasks to try again now: rated Not yet, the one that waits longest first. o: as in due.
  function dueTasks(now, o) {
    now = now || Date.now();
    if (!SAID) useLog();
    var c = clocks(now);
    return Object.keys(SAID).filter(function (r) { var t = isTask(r) && SAID[r].r !== 'got' && taskAgain(r, c); return t && t <= now; }).filter(o ? within(o).has : Boolean).sort(function (a, b) { return SAID[a].at - SAID[b].at; });
  }
  // The questions whose last rating was Not yet, the latest first.
  function missed(o) {
    if (!SAID) useLog();
    return Object.keys(SAID).filter(function (r) { return SAID[r].r !== 'got' && topicOf(r) && !isTask(r); }).filter(o ? within(o).has : Boolean).sort(function (a, b) { return SAID[b].at - SAID[a].at; });
  }
  // When a question or a task comes back, in words: "tomorrow", "in 4 hours". '' when it does not. Of a list: when the first one does.
  function comes(refs, now) {
    now = now || Date.now(); refs = [].concat(refs).map(moved);
    if (!SAID) useLog();
    var c = clocks(now), st = window.Learn.states(HEARD.filter(function (e) { return refs.indexOf(e.id) >= 0; }), c);
    function wait(t) { var h = Math.round((t - now) / 3600000); return [t, h < 1 ? 'in ' + Math.max(1, Math.round((t - now) / 60000)) + ' minutes' : h === 1 ? 'in 1 hour' : h > 23 ? 'tomorrow' : 'in ' + h + ' hours']; }
    function one(ref) {
      var s = st[ref] || {}, short = s.short || {}, d;
      if (isTask(ref)) { d = SAID[ref] && SAID[ref].r !== 'got' && taskAgain(ref, c); return d ? wait(Math.max(d, now + 60000)) : null; }
      if (short.active && short.nextDue > now) return wait(short.nextDue);
      if (s.status === 'missed') return [now + 600000, 'in 10 minutes'];
      d = s.nextDue > now ? Math.ceil((s.nextDue - now) / 86400000) : 0;
      return d ? [s.nextDue, d === 1 ? 'tomorrow' : 'in ' + d + ' days'] : null;
    }
    return (refs.map(one).filter(Boolean).sort(function (a, b) { return a[0] - b[0]; })[0] || ['', ''])[1];
  }

  // ------------------------------------------------------------ addresses
  function planPart(x) { var o = x.plan && (x.plan.o || x.plan); return o ? SP().ctx(o).slice(1) : ''; }
  function roleIn(x) { var o = x.plan && (x.plan.o || x.plan); return o ? o.role || (o.job && (M().job(o.job) || {}).role) : undefined; }
  function address(page, list, x) { return P().href(page, list.filter(Boolean).join('&'), roleIn(x)); }
  function refList(x) { return [].concat(x || []).map(encodeURIComponent).join(','); }
  var href = {
    // x: { topic }, { set, plan } or { q }, with q to open one question and depth ('quick' or 'deep') for this visit
    learn: function (x) { return address('learn.html', [x.set ? 'set=' + x.set : x.list ? 'list=' + x.list : x.topic ? 'topic=' + movedTopic(x.topic) : '', x.set ? planPart(x) : '', x.q ? 'q=' + encodeURIComponent(moved(x.q)) : '', x.depth ? 'depth=' + x.depth : ''], x); },
    // x: { set, plan }, { plan }, { topic: id or [ids] }, { refs: [refs] }, { again: true } or { mine: true } (all of review.html), with n, any number or 'all'. The address keeps the
    // plan, for the way back. Without one, { refs } takes the plan of the page that it is made on.
    mock: function (x) {
      var y = { plan: x.plan || (x.refs && SP().here()) };
      return address('mock.html', [x.set ? 'set=' + x.set : x.topic ? 'topic=' + refList(x.topic) : x.refs ? 'refs=' + refList(x.refs) : x.again ? 'again=1' : x.mine ? 'mine=1' : '', planPart(y), x.n ? 'n=' + (x.n >= P().ALL ? 'all' : x.n) : ''], y);
    },
    // The repeat of a plan, as one practice: n of the questions that wait, or of all that were answered so far.
    repeat: function (o, n, all) { return address('practice.html', ['again=' + (all ? 'all' : 1), planPart({ plan: o }), 'n=' + (n >= P().ALL ? 'all' : n)], { plan: o }); },
    // The same questions as a mock interview, read aloud, for practice without hands.
    listen: function (x) { return href.mock(x).replace('mock.html', 'listen.html'); },
    // One page for the last 10 minutes before the interview of a plan.
    brief: function (o) { return address('brief.html', [planPart({ plan: o })], { plan: o }); },
    // What the plan needs to know, to read.
    sheet: function (o) { return address('read.html', [planPart({ plan: o })], { plan: o }); },
    // x: { id: ref }, { topic: id or [ids] }, { set, plan }, { again: true, plan } or { kind: 'fault', 'role', 'design' or 'write' }, with n
    'case': function (x) { return address('case.html', [x.id ? 'id=' + encodeURIComponent(moved(x.id)) : x.again ? 'again=1' : x.set ? 'set=' + x.set : x.topic ? 'topic=' + refList([].concat(x.topic).map(movedTopic)) : x.kind ? 'kind=' + x.kind : '', x.topic && x.kind ? 'kind=' + x.kind : '', x.set || x.again ? planPart(x) : '', x.n ? 'n=' + (x.n >= P().ALL ? 'all' : x.n) : ''], x); },
    plan: function (o) { return address('plan.html', [planPart({ plan: o })], { plan: o }); },
    // Edit topics: the topics of a plan, with More, Normal and Off.
    edit: function (o) { return address('edit.html', [planPart({ plan: o })], { plan: o }); },
    topic: function (id, ref) { return href.learn({ topic: id, q: ref }); },
    how: function (id) { return address('learn.html', ['topic=' + movedTopic(id), 'more=how'], {}); }
  };
  // Links of the old pages: old-links.js knows where they lead now.
  function old(h) { var O = window.OldLinks, f = O && (O.old || O.to || O.href); return f ? f(h) || h : h; }
  function fix(root) { var O = window.OldLinks; if (O && O.fix) O.fix(root); }

  window.Ask = {
    q: q, load: load, files: files, ready: ready, minutes: minutes, topic: topic, topicOf: topicOf, list: list, plan: plan, topics: topics, questions: questions, change: change, move: move, often: often, names: names, nameIn: nameIn, state: state, rate: rate, due: due, dueTasks: dueTasks, answers: answers, since: since, thin: thin, missed: missed, within: within, comes: comes, last: last, useLog: useLog,
    mark: mark, unmark: unmark, reset: reset, unreset: unreset, started: started, counted: counted, saidNow: saidNow, statsNow: statsNow, itemsNow: itemsNow, setDone: setDone, href: href, fix: fix, old: old, moved: moved, shortName: shortName, areaName: areaName, capital: capital, employer: employer, keyOf: keyOf, refOf: refOf, FREQ: FREQ, repeat: repeat,
    hasChart: function (ref) { return !!chartKey(ref); }, 'case': task, cases: tasks, KINDS: KINDS, TYPES: TYPES, more: more, loadMore: loadMore, how: how, read: read, sourceList: sourceList, sheetRow: sheetRow
  };
})();
