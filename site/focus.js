// The focus of a plan on screen: the buttons for the specialties and the tools, the line that says what they do, and the name that a plan
// with a focus gets by itself. The start page and "Edit topics" use it. What there is to choose from is in data/focus.js, and what a
// choice does to a plan is in plan.js (levels). Here are functions from data to HTML, which tests/focus-test.js runs without a browser.
// x and m are the choices of a plan (StudyPlan.choices). A button has data-focus: spec, tools, post (a topic of a posting) or more, and data-id.
(function () {
  'use strict';
  var P = window.Prep, M = window.StudyMap, SP = window.StudyPlan, A = window.Ask, esc = P.esc;
  // TOOLS: how many tools are in sight before a tap on "More", and how many specialties in a plan without a job. SOME: how many topics the line names.
  var TOOLS = 8, SOME = 3;
  // The specialties are the built-in ones, and then your own (StudyPlan.owns), which fit every job.
  function lists() { var F = window.FOCUS || {}; return { spec: (F.specialties || []).concat(SP.owns()), tools: F.tools || [] }; }
  // of(o): the choices of a plan: of a saved one, or of a standard plan, which has only its job and its round.
  function of(o) { return o.mix ? SP.mixOf(o.mix) : SP.choices({ card: o.card, job: o.card ? '' : o.job, kind: o.kind }); }
  function jobsOf(m) { return [m].concat(m.also || []).map(function (a) { var c = a.card && SP.card(a.card); return c ? c.job : a.job; }).filter(Boolean); }
  function has(l, id) { return (l || []).indexOf(id) >= 0; }
  // How well an entry fits: its number for the job that it fits best, or -1 when it is for other jobs. Without a job, everything fits.
  function weight(x, jobs) { return x.mine ? 0 : (jobs.length ? jobs : Object.keys(x.jobs)).reduce(function (n, j) { return j in x.jobs ? Math.max(n, x.jobs[j]) : n; }, -1); }
  // The entries on screen: the ones for these jobs, those that were chosen from the search, and those that a posting names. The tools that
  // postings ask for most come first. The specialties keep the order of the data. Without a job, those that most jobs have come first.
  function shown(m, what, h) {
    var jobs = jobsOf(m), l = lists()[what].filter(function (x) { return weight(x, jobs) >= 0 || has(m[what], x.id) || said(h, what, x.id); });
    return what === 'spec' && jobs.length ? l : l.map(function (x, i) { return { x: x, i: i, n: what === 'tools' ? weight(x, jobs) : Object.keys(x.jobs || {}).length }; }).sort(function (a, b) { return b.n - a.n || a.i - b.i; }).map(function (y) { return y.x; });
  }
  function chosen(m) { return ['spec', 'tools'].map(function (w) { return shown(m, w).filter(function (x) { return has(m[w], x.id); }); }).reduce(function (a, b) { return a.concat(b); }); }
  function offers(m) { return shown(m, 'spec').length + shown(m, 'tools').length + m.post.length > 0; }
  // Do the choices hold more than a job and a round? Then they make a plan of your own.
  function any(m) { return chosen(m).length + m.post.length > 0; }

  // ofPosting(r): what a posting names (r: Posting.read), for the buttons: { spec, tools, post: ids, words: { 'spec <id>': [...] }, missing: [names] }.
  // The card of an employer has its topics already, so there are none here.
  function ofPosting(r) {
    var h = { spec: [], tools: [], post: [], words: {}, missing: r.missing };
    ['spec', 'tools'].forEach(function (w) { r[w].forEach(function (x) { h[w].push(x.id); h.words[w + ' ' + x.id] = x.words; }); });
    (/^card:/.test(r.job) ? [] : r.topics).forEach(function (x) {
      x.ids.forEach(function (id) {
        var k = 'post ' + id, old = h.words[k] || [];
        if (!has(h.post, id)) h.post.push(id);
        h.words[k] = old.concat(x.words.filter(function (w) { return !has(old, w); })).slice(0, 3);
      });
    });
    return h;
  }
  // The same for the posting of a plan that is there already, of which only the topics are left. null without one.
  function ofPlan(m) { return m.post.length ? { spec: [], tools: [], post: m.post, words: {}, missing: [] } : null; }
  function said(h, what, id) { return (h && h.words[what + ' ' + id]) || null; }
  // words: those of the posting that led to it. The name itself is not said twice.
  function button(what, x, on, words) {
    var l = (words || []).filter(function (w) { return w.toLowerCase() !== x.name.toLowerCase(); });
    return '<button type="button" data-focus="' + what + '" data-id="' + esc(x.id) + '" aria-pressed="' + !!on + '">' + esc(x.name) + (l.length ? '<small>' + esc(l.join(', ')) + '</small>' : '') + '</button>';
  }
  function row(m, what, name, l, h, end) {
    return l.length ? '<span class="lab" id="l-' + what + '">' + name + '</span><div class="pick' + (h ? ' said' : '') + '" role="group" aria-labelledby="l-' + what + '">' + l.map(function (x) { return button(what, x, has(m[what], x.id), said(h, what, x.id)); }).join('') + (end || '') + '</div>' : '';
  }
  // The rows of buttons. A job shows all of its specialties. all: every tool too, and a search field for those of other jobs. h: what a posting
  // names (ofPosting), with the words that led to each choice. Without h, the topics of the posting are those that the plan has.
  function rows(m, all, h) {
    function first(what, n) { return shown(m, what, h).filter(function (x, i) { return all || i < n || has(m[what], x.id) || said(h, what, x.id); }); }
    var s = first('spec', jobsOf(m).length ? Infinity : TOOLS), t = first('tools', TOOLS), more = !all && t.length + s.length < lists().tools.length + lists().spec.length ? '<button type="button" data-focus="more">More</button>' : '';
    return row(m, 'spec', 'Specialty', s, h, t.length ? '' : more) + row(m, 'tools', 'Tools', t, h, more) +
      row(m, 'post', 'Topics from the posting', (h || m).post.filter(A.topic).map(function (id) { return { id: id, name: A.capital(A.shortName(id)) }; }), h) +
      (h && h.missing.length ? '<p class="hint">Not on this site yet: ' + esc(h.missing.join(', ')) + '.</p>' : '') +
      (all ? '<label class="lab" for="focusFind">Find a tool or a specialty</label><input type="search" class="field" id="focusFind" placeholder="Such as Terraform" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="pick" id="focusFound" aria-live="polite"></div>' : '');
  }
  // The three buttons that move a topic or a set in the plan (Ask.move). pinned: it stays first. off: the ways that it cannot go, such as
  // ['later']. more: attributes for each button.
  function place(pinned, off, more) {
    function b(how, name, x) { return '<button type="button" data-move="' + how + '"' + (more || '') + (x || '') + '>' + name + '</button>'; }
    function way(how, name) { return b(how, name, has(off, how) ? ' disabled' : ''); }
    return '<span class="pick place" role="group" aria-label="Place in the plan">' + way('earlier', 'Earlier') + way('later', 'Later') + b(pinned ? 'unpin' : 'pin', 'Pin first', ' aria-pressed="' + pinned + '"') + '</span>';
  }
  // The tools and specialties whose name has this text, also those of other jobs.
  function found(m, text) {
    var t = text.trim().toLowerCase();
    return t.length < 2 ? '' : ['tools', 'spec'].map(function (w) {
      return lists()[w].filter(function (x) { return x.name.toLowerCase().indexOf(t) >= 0; }).slice(0, 8).map(function (x) { return button(w, x, has(m[w], x.id)); }).join('');
    }).join('') || '<p class="muted">Nothing has this name.</p>';
  }
  // The choices keep the order of the data, and topics the one of the posting (h), so the same choices make the same plan.
  function sorted(what, ids) { return what === 'post' ? ids : lists()[what].map(function (x) { return x.id; }).filter(function (y) { return has(ids, y); }); }
  // Chooses an entry, or takes it back.
  function tap(m, what, id, h) {
    var on = !has(m[what], id);
    m[what] = sorted(what, (what === 'post' ? (h || m).post : m[what].concat(id)).filter(function (y) { return y === id ? on : has(m[what], y); }));
  }

  // ------------------------------------------------------------ what the focus does
  function some(l) { var n = l.length > SOME + 1 ? SOME : l.length, names = l.slice(0, n).map(function (t) { return t.says || A.shortName(t.id); }); return A.names(n < l.length ? names.concat(l.length - n + ' more') : names); }
  function most(l, n) { return l.map(function (t, i) { return { t: t, i: i, n: n(t) }; }).sort(function (a, b) { return b.n - a.n || a.i - b.i; }).map(function (x) { return x.t; }); }
  // One line: what the focus of the choices m, and a posting, change in the sets that are enough. '' without both. Each choice names a topic in turn,
  // its most important one first. A choice that brings only single questions is named itself, with their number: the topics that they stand
  // in would say too much, such as Python for a question on Java. When a choice brings whole topics and single questions, a topic of the
  // single ones is named when at least two of them come in. When all that a choice does is to move its questions forward, the line says that.
  function line(m, time) {
    var bare = SP.choices(m), was = {}, now, adds, more, moves, less, all, own = {}, K = SP.kind(m.kind) || SP.kind('tech'), ups = SP.levels(bare).up, beside = {}, up, single;
    if (!any(m)) return '';
    single = ups.filter(function (u) { return u.ids.length && !u.ids.some(A.topic); });
    all = single;
    up = SP.turns(ups.map(function (u) { return single.indexOf(u) >= 0 ? ['part:' + u.by.id] : u.ids.map(function (id) { if (A.topic(id)) return id; id = A.topicOf(A.refOf(id)); beside[id] = true; return id; }); }).concat([m.post, SP.owned(m).reduce(function (l, s) { return l.concat(s.more, s.add); }, [])]));
    bare.spec = []; bare.tools = []; bare.post = [];
    // The questions in the sets that are enough, each with its place.
    function enough(c) { var p = A.plan({ choices: c, time: time }), l = {}, n = 0; (p ? p.sets.slice(0, p.enough) : []).forEach(function (s) { s.refs.forEach(function (r) { l[r] = ++n; }); }); return l; }
    // When nothing is new. First what comes earlier: the topics, and the choices with single questions, whose questions have lower places.
    function sooner() {
      var a = enough(bare), b = enough(m), x, l;
      function gains(mine) { var n = 0; Object.keys(b).forEach(function (r) { if (a[r] && mine(r)) n += a[r] - b[r]; }); return n > 0; }
      l = up.map(function (id) {
        var u = all.filter(function (x) { return id === 'part:' + x.by.id; })[0], refs = u && u.ids.map(A.refOf);
        return gains(function (r) { return refs ? refs.indexOf(r) >= 0 : A.topicOf(r) === id; }) ? { id: id, says: u && u.by.name } : null;
      }).filter(Boolean);
      if (l.length) return 'Puts ' + some(l) + ' earlier.';
      x = Object.keys(b);
      return x.join() === Object.keys(a).join() ? 'The ' + K.name.toLowerCase() + ' stays the same with this focus.'
        : x.length === Object.keys(a).length && x.every(function (r) { return a[r]; }) ? 'The same questions, in a slightly different order.' : 'Changes a few questions.';
    }
    A.topics({ choices: bare, time: time }).forEach(function (t) { was[t.id] = t.n; });
    function before(t) { return was[t.id] || 0; }
    function place(t) { return -up.indexOf(t.id); }
    now = A.topics({ choices: m, time: time });
    if (single.length) {
      var old = enough(bare), got = enough(m);
      single = single.map(function (u) {
        var n = u.ids.map(A.refOf).filter(function (r) { return got[r] && !old[r]; }).length;
        return { id: 'part:' + u.by.id, n: n, says: n + (n === 1 ? ' question on ' : ' questions on ') + u.by.name };
      }).filter(function (x) { return x.n; });
    }
    // What an own specialty raises, adds or turns off itself.
    if (SP.owned(m).length) { more = SP.levels(m).of; Object.keys(more).forEach(function (id) { if (more[id].by.what === 'own') own[id] = more[id].level; }); }
    now.forEach(function (t) { t.more = t.n - before(t); t.named = t.more > 0 && (t.up === 'topic' || has(m.post, t.id) || own[t.id] || (beside[t.id] && t.more > 1)); });
    adds = most(now.filter(function (t) { return t.named && !before(t); }).concat(single), place);
    more = most(now.filter(function (t) { return t.named && before(t); }), place);
    moves = most(now.filter(function (t) { return t.level === 'extra' && !t.up && before(t); }), before);
    less = most(now.filter(function (t) { return own[t.id] === 'off' && before(t); }), before);
    return [adds.length ? 'Adds ' + some(adds) + '.' : '', more.length ? 'More on ' + some(more) + '.' : '', moves.length ? 'Moves ' + some(moves) + ' to extra.' : '', less.length ? 'Leaves out ' + some(less) + '.' : ''].filter(Boolean).join(' ') || sooner();
  }
  // The chosen specialties that few interview reports name for these jobs. One needs none when every topic that it brings is a basic of the
  // job: the reports on the job give their order.
  function few(m) {
    var jobs = jobsOf(m), F = window.FOCUS || {}, basic = jobs.map(function (j) { return ' ' + (((F.basics || {})[j] || {}).topics || '') + ' '; }).join(''), ups = SP.levels(m).up;
    function sure(x) {
      var ids = ((ups.filter(function (u) { return u.by.what === 'spec' && u.by.id === x.id; })[0] || {}).ids || []).filter(A.topic);
      return ids.length && ids.every(function (id) { return basic.indexOf(' ' + id + ' ') >= 0; });
    }
    return shown(m, 'spec').filter(function (x) { return !x.mine && has(m.spec, x.id) && weight(x, jobs) < (F.FEW || 5) && !sure(x); });
  }
  function says(m, time) {
    var l = line(m, time), f = few(m), g = chosen(m).filter(function (x) { return x.gaps; }).map(function (x) { return x.gaps; }).join(', ');
    var more = (f.length ? ' Few reports for ' + (shown(m, 'spec').filter(function (x) { return has(m.spec, x.id); }).length > 1 ? A.names(f.map(function (x) { return x.name; })) : 'this') + ', so ' + (f.length > 1 ? 'their' : 'its') + ' order is less certain.' : '') + (g ? ' Little on the site yet: ' + g + '.' : '');
    return !l ? '' : esc(l) + (more ? ' <span class="muted">' + esc(more.slice(1)) + '</span>' : '');
  }

  // ------------------------------------------------------------ the name of a plan, and the plan itself
  // "Cloud support, Deployment, AWS". The round comes last when it is not the technical one, or when there is nothing else to say.
  function name(m) {
    var c = m.card && SP.card(m.card), J = M.job(c ? c.job : m.job), K = SP.kind(m.kind), a = (m.also || [])[0], b = a && (SP.card(a.card) || M.job(a.job)), l = chosen(m).map(function (x) { return x.name; }).concat(!chosen(m).length && m.post.length ? 'from a posting' : []), n = l.length;
    var first = (c ? c.employer : J ? J.short : '') + (b ? ' and ' + (b.employer || b.short) : ''), last = K && (K.id !== 'tech' || (!l.length && !b)) ? K.name.toLowerCase() : '';
    function text() { return [first].concat(n < l.length ? l.slice(0, n).concat(l.length - n + ' more') : l, last).filter(Boolean).join(', '); }
    while (n > 1 && text().length > 60) n--;
    return A.capital(text()) || 'My plan';
  }
  // What two plans have in common when they are the same plan with two names.
  function print(m) { var x = SP.choices(m); delete x.name; delete x.at; delete x.auto; return JSON.stringify(x); }
  // The name of the saved plan with these choices. A new one gets its name by itself, and keeps it up to date (auto) until the owner renames it.
  function make(m) {
    var all = SP.mixes(), same = Object.keys(all).filter(function (n) { return print(all[n]) === print(m); })[0], x = SP.choices(m);
    if (same) return same;
    x.name = SP.freeName(name(x)); x.auto = true; SP.saveMix(x);
    return x.name;
  }
  // save(o, m): the plan o gets the choices m. A standard plan becomes a plan of your own with them, and takes along what is kept for it: the
  // ticks, the time of the interview, the number of questions. Gives the plan to go on with, in the shape of StudyPlan.here().
  function save(o, m) {
    var x = SP.choices(m), old = o.mix || '', to, want;
    if (!old) x.auto = true;
    if (x.auto) { want = name(x); x.name = old === want || (old.indexOf(want + ' ') === 0 && /^\d+$/.test(old.slice(want.length + 1))) ? old : SP.freeName(want); }
    SP.saveMix(x, old);
    to = { mix: x.name, time: o.time, role: o.role };
    if (!old) SP.takeAlong(o, to);
    return to;
  }
  // A copy of the plan o, to change for another interview. What is kept for the plan, such as its ticks, stays with the first one.
  function copy(o) {
    var x = SP.choices(of(o));
    if (!o.mix) x.auto = true;
    x.name = SP.freeName(o.mix || name(x)); SP.saveMix(x);
    return { mix: x.name, time: o.time, role: o.role };
  }
  // A name that the owner chose stays, whatever the focus is.
  function rename(o, to) { var m = SP.mixOf(o.mix); m.name = to; m.auto = false; SP.saveMix(m, o.mix); return { mix: to, time: o.time, role: o.role }; }

  window.Focus = { of: of, offers: offers, chosen: chosen, any: any, ofPosting: ofPosting, ofPlan: ofPlan, place: place, rows: rows, found: found, sorted: sorted, tap: tap, line: line, few: few, says: says, name: name, make: make, save: save, copy: copy, rename: rename, some: some, jobsOf: jobsOf };
})();
