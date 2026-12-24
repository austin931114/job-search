// Reads the text of a job posting and finds the job, the specialties, the tools and the topics in it, by its words. Nothing leaves the
// browser, no AI service takes part, and the text is not kept: a plan saves only what the reader of the page chose from the result.
// read(text, chosen): { job, title, words, others, spec, tools, topics, missing }.
//   job     'job:<id>', 'card:<id>' when the site has a card of the employer for this job, or '' when the text names none. chosen: the job
//           that somebody picked by hand, in the same form. It is taken as it is.
//   title   the line that says so, '' when only the sentences do. words: what led to the job, as the posting writes it: the name of the
//           employer when it has a card, and the title, or up to three names for the job in the sentences. others: up to two more jobs that fit
//   spec, tools   what the text names of data/focus.js: [{ id, name, words }]. words: up to three that led to it, as the posting writes them.
//   topics  other skills with topics of the site: [{ name, ids, words }]. missing: the names of products that the site has nothing on.
// The words come from the data: the titles of each job in data/paths.js, the employers in data/cards.js, find in data/focus.js, and
// data/skills.js. No page code is in here, so tests/posting-test.js runs it without a browser.
(function () {
  'use strict';
  function M() { return window.StudyMap; }

  // ------------------------------------------------------------ the text in lines
  // lines(text): the lines without the marks of a list, a heading or bold print, and without empty ones. HIDDEN: characters that nobody sees,
  // which web pages put into words. LONG: no word, but a picture or an address that was copied as text.
  var HIDDEN = /[\u00ad\u200b-\u200f\u2060\ufeff]/g, LONG = /\S{200,}/g;
  function lines(text) {
    return String(text || '').replace(HIDDEN, '').replace(LONG, ' ').split(/[\r\n]+/).map(function (l) { return l.replace(/\*\*|__/g, '').replace(/^[\s#>*\u2022\u00b7\u25aa\u25e6\u2013\u2014-]+/, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  }

  // ------------------------------------------------------------ the job
  // ROLE: the word for a role that most titles have. TOP: the title is one of the first lines, and one without such a word is even nearer.
  // SHORT: a longer line is a sentence.
  var ROLE = /\b(?:engineer|developer|programmer|analyst|administrator|admin|manager|specialist|technician|consultant|architect|scientist|coordinator|planner|scheduler|estimator|buyer|agent|strategist|representative|associate|lead|director|assistant|advisor|expert|intern|sre|fde|sdet)\b/i;
  var TOP = [40, 8], SHORT = [110, 60];
  // LABEL: what stands in front of a title. OTHER: a line about somebody else, or a link to other jobs. SMALL: words that a sentence and a
  // point of a list have, but not a title.
  var LABEL = /^(?:(?:job|position|role|posting) ?(?:title|name)?|title) ?[:|] ?/i, OTHER = /^(?:reports?|reporting) to\b|^(?:hiring manager|recruiter|posted by|supervisor|manager|department|team|category|location)\b.{0,3}:|\bjobs\b/i;
  var SMALL = /[.!?:]$|^(?:About|Experience|Why)\b|\b(?:to|our|your|their|with|that|who|which|we|you|is|are|be|will|across)\b/;
  var LEVEL = /\b(?:senior|sr|staff|principal|junior|jr|lead|associate|entry[- ]level|mid[- ]level|[ivx]{1,3}|l?\d)\b\.?/gi;
  function plain(title) { return title.replace(LEVEL, ' ').replace(/[^a-z0-9+#]+/gi, ' ').trim().toLowerCase(); }
  // The main part of a title: the first one that names a role, up to a comma, a dash or a bracket. The rest is the team, the place, the product
  // or the employer.
  function head(title) { var l = title.split(/,|\s[-\u2013\u2014|\/@]\s|\s?\(| at (?=[A-Z])/); return l.filter(function (x) { return ROLE.test(x); })[0] || l[0]; }
  function capitals(l) { var w = l.match(/\b[A-Za-z][a-z]{3,}/g) || []; return w.length < 6 || w.filter(function (x) { return /^[A-Z]/.test(x); }).length * 2 >= w.length; }
  // fits(title): the jobs that a title fits, best first, in three groups: those with this very name (the whole title or its main part), those
  // that fit its main part, and those that fit it as a whole. In a group they keep the order of data/paths.js, where each job is tried from the
  // top down.
  function fits(title) {
    var seen = {}, main = head(title), names = [plain(main), plain(title)];
    function group(is) { return M().jobs().filter(function (j) { return !seen[j.id] && is(j) && (seen[j.id] = true); }).map(function (j) { return j.id; }); }
    function like(text) { return function (j) { return new RegExp(j.match, 'i').test(text); }; }
    return [group(function (j) { return [j.name].concat(j.also).map(plain).some(function (x) { return names.indexOf(x) >= 0; }); }), group(like(main)), group(like(title))];
  }
  function jobsOf(title) { return [].concat.apply([], fits(title)); }
  function titleOf(rows) {
    function find(i) { return rows.slice(0, TOP[i]).map(function (l) { return l.replace(LABEL, ''); }).filter(function (l) { return l.length <= SHORT[i] && !SMALL.test(l) && !OTHER.test(l) && capitals(l) && (i || ROLE.test(l)) && jobsOf(l).length; })[0] || ''; }
    return find(0) || find(1);
  }
  // A title such as Support Engineer II fits two jobs. A job that has needs in data/paths.js then comes first only when the text names one of
  // these words at least twice.
  function sorted(title, text) {
    return [].concat.apply([], fits(title).map(function (ids) {
      function lacks(id) { var n = M().job(id).needs; return !!n && (text.match(new RegExp(n, 'gi')) || []).length < 2; }
      return ids.filter(function (id) { return !lacks(id); }).concat(ids.filter(lacks));
    }));
  }
  // Without a title: the name of a job in the sentences counts, five times when the sentence says that they look for one. A name in the plural,
  // or after "with", is somebody the person works with. jobsIn(rows): { ids, words }, the jobs, best first, and what the text calls each one.
  var SEEK = /\b(?:looking for|seek(?:s|ing)?|hiring|need(?:s|ing)?|join (?:us|our team|the team) as|role of|position of|as|is|for) (?:an?|our|the)(?: [\w+#\/,&-]+){0,5}? ?$/i, WITH = /\b(?:with|to|by|from|alongside|between) (?:an?|our|the|your)?(?: [\w-]+)? ?$/i;
  var NAMED = new RegExp('((?:[A-Za-z+#/&-]+ ){1,3})(' + ROLE.source.slice(5, -3) + ')\\b', 'gi');
  function jobsIn(rows) {
    var n = {}, words = {}, text = rows.join('\n'), x, ids, before;
    NAMED.lastIndex = 0;
    while ((x = NAMED.exec(text))) {
      ids = jobsOf(x[1] + x[2]); before = text.slice(Math.max(0, x.index - 90), x.index).split('\n').pop() + x[1].replace(/(?:[\w+#\/&-]+ )$/, '');
      if (!ids.length || WITH.test(before)) continue;
      n[ids[0]] = (n[ids[0]] || 0) + (SEEK.test(before) ? 5 : 1);
      (words[ids[0]] = words[ids[0]] || []).push(short(x[1].trim().split(' '), x[2], ids[0]));
    }
    return { ids: Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }), words: words };
  }
  // The name without the words in front of it that it does not need: Data Engineer, of "a Senior Data Engineer".
  function short(front, role, id) { while (front.length && jobsOf(front.slice(1).concat(role).join(' '))[0] === id) front.shift(); return front.concat(role).join(' '); }

  // ------------------------------------------------------------ the employer
  // How a posting can write the name of an employer: as it is, the name in brackets, and the first two words of a long name.
  function names(employer) {
    var l = employer.replace(/\)/g, '').split(/ ?\(/);
    return l.concat(l.map(function (n) { return n.split(' '); }).filter(function (w) { return w.length > 2; }).map(function (w) { return w.slice(0, 2).join(' '); }));
  }
  // The cards (data/cards.js) of the employer that posts the job. Its name counts where a posting says who it is: alone in one of the first
  // lines or beside the title, after a word such as About, and before "is a". Elsewhere it can be a common word, or a tool.
  function cardsOf(rows) {
    var top = rows.slice(0, 15).filter(function (l) { return l.length <= SHORT[0]; }).join('\n'), text = rows.join('\n');
    return (window.CARDS || []).filter(function (c) {
      return names(c.employer).some(function (n) {
        if (text.indexOf(n) < 0) return false;
        n = escaped(n);
        return new RegExp('(?:^|[|@,\\u00b7\\u2013\\u2014-] ?|\\bat )' + n + '(?=$| ?[|,(\\u00b7\\u2013\\u2014-])', 'm').test(top) ||
          new RegExp('(?:^|[.!?] )(?:(?:About|At|Join|Why|Meet|Welcome to|Life at|Working at) ' + n + '\\b|' + n + '(?: \\([^)]{1,20}\\))? (?:is|was|helps|builds|makes|provides) (?!(?:an? )?(?:plus|must|bonus|advantage|required|preferred|nice)))', 'm').test(text);
      });
    });
  }
  // The card for this very job: of the same kind, or with the same title. Of several, the one that has most words of the title. job: the first
  // job that the title fits, or ''.
  function cardOf(rows, title, job) {
    var l = cardsOf(rows), w = plain(title).split(' ');
    function same(c) { return plain(c.title).split(' ').filter(function (x) { return w.indexOf(x) >= 0; }).length; }
    if (title || job) l = l.filter(function (c) { return c.job === job || (title && plain(head(c.title)) === plain(head(title))); }); else if (l.length > 1) l = [];
    return l.reduce(function (a, c) { return a && same(a) >= same(c) ? a : c; }, null);
  }

  // ------------------------------------------------------------ the specialties and the tools
  // all(pattern, text): what the pattern finds in the text, as it stands there, each to the end of its word.
  function all(pattern, text, flags) { return text.match(new RegExp('(?:' + pattern + ')\\w*', flags || 'gi')) || []; }
  // found(pattern, text): the different words among them. The same word in other letters, and a part of another one, such as AI agent beside AI
  // agents, is not a second word.
  function found(pattern, text) { return apart(all(pattern, text)); }
  function apart(l) {
    l = l.map(function (x) { return x.trim(); });
    return l.filter(function (x, i) { x = low(x); return !l.some(function (y, k) { y = low(y); return y === x ? k < i : y.indexOf(x) >= 0; }); });
  }
  function low(s) { return s.toLowerCase(); }
  function entry(x, words) { return { id: x.id, name: x.name, words: words.slice(0, 3) }; }
  // The specialties of the job. In the title, the name of one or one of its words is enough. In the text it takes two different words. A posting
  // names much of what the other roles of the job do, so of the roles in the text only the ones with the most words count (main), and none when
  // the title names a role. A sentence with three roles is a list of what they look for, so it says nothing about the role. A field of work
  // (field in data/focus.js) always counts.
  function specs(job, title, text) {
    var l = window.FOCUS.specialties.filter(function (x) { return job in x.jobs; }).map(function (x) { return { x: x, role: M().split(x.field).indexOf(job) < 0 }; }), roles = l.filter(function (y) { return y.role; });
    var clear = text.split('\n').filter(function (s) { return roles.filter(function (y) { return all(y.x.find, s).length; }).length < 3; }).join('\n');
    l.forEach(function (y) {
      var said = found('\\b' + y.x.name.replace(/s$/, 's?') + '\\b|' + y.x.find, title);
      y.title = said.length > 0;
      y.words = apart(said.concat(found(y.x.find, y.role ? clear : text)));
    });
    roles = main(roles);
    return l.filter(function (y) { return y.title || (y.role ? roles.indexOf(y) >= 0 : y.words.length > 1); }).map(function (y) { return entry(y.x, y.words); });
  }
  // The roles that a text is about: the one with the most words, and a second one with at least half as many. With three such, the first one when
  // it stands out.
  function main(roles) {
    var most = Math.max.apply(null, [0].concat(roles.map(function (y) { return y.words.length; }))), l = roles.filter(function (y) { return y.words.length > 1 && y.words.length * 2 >= most; });
    if (roles.some(function (y) { return y.title; })) return [];
    if (l.length > 2) l = l.filter(function (y) { return y.words.length === most; });
    return l.length > 2 ? [] : l;
  }
  // The tools: one word is enough, and a tool that is asked for in other jobs counts as well.
  function tools(text) { return window.FOCUS.tools.map(function (x) { return entry(x, found(x.find, text)); }).filter(function (x) { return x.words.length; }); }

  // ------------------------------------------------------------ the topics, and what the site does not have (data/skills.js)
  // MOST: how many skills a posting brings to a plan at most, the ones that it names most often.
  var MOST = 12;
  // topics(text, chosen): the skills whose topics the chosen entries of data/focus.js do not all bring already.
  function topics(text, chosen) {
    var up = {};
    chosen.forEach(function (x) { M().split(x.up).forEach(function (id) { up[id.replace(/\?$/, '')] = true; }); });
    return window.SKILLS.topics.map(function (x, i) {
      var l = all(x[1].source, text, x[1].flags + 'g');
      return { name: x[0], ids: M().split(x[2]), words: apart(l).slice(0, 3), n: l.length, i: i };
    }).filter(function (x) { return x.n && x.ids.some(function (id) { return !up[id]; }); }).sort(function (a, b) { return b.n - a.n || a.i - b.i; }).slice(0, MOST).map(function (x) { return { name: x.name, ids: x.ids, words: x.words }; });
  }
  function escaped(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function missing(text) {
    return window.SKILLS.none.split(', ').filter(function (n) { return new RegExp('(?:^|\\W)' + escaped(n) + '(?!\\w)').test(text); }).concat(window.SKILLS.noneBy.filter(function (x) { return x[1].test(text); }).map(function (x) { return x[0]; }));
  }

  // ------------------------------------------------------------ the whole posting
  // What comes after this line is about other jobs, unless it is one of the links at the top of a page.
  var END = /^(?:similar|related|more|other|recommended) (?:jobs|roles|positions|openings)|^(?:people also viewed|you (?:may|might) also like|jobs you (?:may|might))/i;
  // about(rows): the sentences on the job itself, without those on pay, benefits, equal treatment and hiring (skip in data/skills.js).
  function about(rows) { return rows.join('\n').replace(/([.!?;])\s+/g, '$1\n').split('\n').filter(function (s) { return !window.SKILLS.skip.test(s); }).join('\n'); }
  function read(text, chosen) {
    var rows = lines(text), end = rows.map(function (l, i) { return i > TOP[1] && l.length < SHORT[1] && END.test(l); }).indexOf(true);
    if (end > 0) rows = rows.slice(0, end);
    var title = titleOf(rows), named = title ? null : jobsIn(rows), ids = title ? sorted(title, rows.join('\n')) : named.ids, card = cardOf(rows, title, ids[0] || ''), job = about(rows), at = chosen || (card ? 'card:' + card.id : ids.length ? 'job:' + ids[0] : ''), spec, tool, words;
    function jobAt(v) { var c = window.CARDS.filter(function (y) { return 'card:' + y.id === v; })[0]; return c ? c.job : v.slice(4); }
    spec = specs(jobAt(at), title, job); tool = tools(job);
    words = chosen ? [] : (card ? names(card.employer).filter(function (n) { return rows.join('\n').indexOf(n) >= 0; }).slice(0, 1) : []).concat(title || apart((named.words[ids[0]] || [])).slice(0, 3));
    function has(l) { return function (x) { return l.some(function (y) { return y.id === x.id; }); }; }
    return { job: at, title: title, words: words, others: ids.filter(function (id) { return id !== jobAt(at); }).slice(0, 2).map(function (id) { return 'job:' + id; }),
      spec: spec, tools: tool, topics: topics(job, window.FOCUS.specialties.filter(has(spec)).concat(window.FOCUS.tools.filter(has(tool)))), missing: missing(job) };
  }

  window.Posting = { read: read };
})();
