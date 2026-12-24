// The focus of a plan on screen: the buttons for the specialties and the tools, the line that says what they do, and the name that a plan
// with a focus gets by itself. The start page and "Edit topics" use it. What there is to choose from is in data/focus.js, and what a
// choice does to a plan is in plan.js (levels). Here are functions from data to HTML, which tests/focus-test.js runs without a browser.
// x and m are the choices of a plan (StudyPlan.choices). A button has data-focus: spec, tools or more, and data-id.
(function () {
  'use strict';
  var P = window.Prep, M = window.StudyMap, SP = window.StudyPlan, A = window.Ask, esc = P.esc;
  // TOOLS: how many tools are in sight before a tap on "More", and how many specialties in a plan without a job. SOME: how many topics the line names.
  var TOOLS = 8, SOME = 3;
  function lists() { var F = window.FOCUS || {}; return { spec: F.specialties || [], tools: F.tools || [] }; }
  // of(o): the choices of a plan: of a saved one, or of a standard plan, which has only its job and its round.
  function of(o) { return o.mix ? SP.mixOf(o.mix) : SP.choices({ card: o.card, job: o.card ? '' : o.job, kind: o.kind }); }
  function jobsOf(m) { return [m].concat(m.also || []).map(function (a) { var c = a.card && SP.card(a.card); return c ? c.job : a.job; }).filter(Boolean); }
  function has(l, id) { return (l || []).indexOf(id) >= 0; }
  // How well an entry fits: its number for the job that it fits best, or -1 when it is for other jobs. Without a job, everything fits.
  function weight(x, jobs) { return (jobs.length ? jobs : Object.keys(x.jobs)).reduce(function (n, j) { return j in x.jobs ? Math.max(n, x.jobs[j]) : n; }, -1); }
  // The entries on screen: the ones for these jobs, and those that were chosen from the search. The tools that postings ask for most
  // come first. The specialties keep the order of the data.
  function shown(m, what) {
    var jobs = jobsOf(m), l = lists()[what].filter(function (x) { return weight(x, jobs) >= 0 || has(m[what], x.id); });
    return what === 'spec' ? l : l.map(function (x, i) { return { x: x, i: i, n: weight(x, jobs) }; }).sort(function (a, b) { return b.n - a.n || a.i - b.i; }).map(function (y) { return y.x; });
  }
  function chosen(m) { return ['spec', 'tools'].map(function (w) { return shown(m, w).filter(function (x) { return has(m[w], x.id); }); }).reduce(function (a, b) { return a.concat(b); }); }
  function offers(m) { return shown(m, 'spec').length + shown(m, 'tools').length > 0; }

  function button(what, x, on) { return '<button type="button" data-focus="' + what + '" data-id="' + esc(x.id) + '" aria-pressed="' + !!on + '">' + esc(x.name) + '</button>'; }
  function row(m, what, name, l, end) {
    return l.length ? '<span class="lab" id="l-' + what + '">' + name + '</span><div class="pick" role="group" aria-labelledby="l-' + what + '">' + l.map(function (x) { return button(what, x, has(m[what], x.id)); }).join('') + (end || '') + '</div>' : '';
  }
  // The two rows of buttons. A job shows all of its specialties. all: every tool too, and a search field for those of other jobs.
  function rows(m, all) {
    function first(what, n) { return shown(m, what).filter(function (x, i) { return all || i < n || has(m[what], x.id); }); }
    var s = first('spec', jobsOf(m).length ? Infinity : TOOLS), t = first('tools', TOOLS), more = t.length + s.length < lists().tools.length + lists().spec.length;
    return row(m, 'spec', 'Specialty', s) + row(m, 'tools', 'Tools', t, all || !more ? '' : '<button type="button" data-focus="more">More</button>') +
      (all ? '<input type="search" class="field" id="focusFind" aria-label="Find a tool or a specialty" placeholder="Find a tool or a specialty" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="pick" id="focusFound" aria-live="polite"></div>' : '');
  }
  // The tools and specialties whose name has this text, also those of other jobs.
  function found(m, text) {
    var t = text.trim().toLowerCase();
    return t.length < 2 ? '' : ['tools', 'spec'].map(function (w) {
      return lists()[w].filter(function (x) { return x.name.toLowerCase().indexOf(t) >= 0; }).slice(0, 8).map(function (x) { return button(w, x, has(m[w], x.id)); }).join('');
    }).join('') || '<p class="muted">Nothing has this name.</p>';
  }
  // Chooses an entry, or takes it back. The choices keep the order of the data, so the same choices make the same plan.
  function tap(m, what, id) {
    var on = !has(m[what], id);
    m[what] = lists()[what].map(function (x) { return x.id; }).filter(function (y) { return y === id ? on : has(m[what], y); });
  }

  // ------------------------------------------------------------ what the focus does
  function some(l) { var n = l.length > SOME + 1 ? SOME : l.length, names = l.slice(0, n).map(function (t) { return t.says || A.shortName(t.id); }); return A.names(n < l.length ? names.concat(l.length - n + ' more') : names); }
  function most(l, n) { return l.map(function (t, i) { return { t: t, i: i, n: n(t) }; }).sort(function (a, b) { return b.n - a.n || a.i - b.i; }).map(function (x) { return x.t; }); }
  // One line: what the focus of the choices m changes in the sets that are enough. '' without a focus. Each choice names a topic in turn,
  // its most important one first. A choice that brings only single questions is named itself, with their number: the topics that they stand
  // in would say too much, such as Python for a question on Java. When a choice brings whole topics and single questions, a topic of the
  // single ones is named when at least two of them come in.
  function line(m, time) {
    var bare = SP.choices(m), was = {}, now, adds, more, moves, K = SP.kind(m.kind) || SP.kind('tech'), ups = SP.levels(bare).up, beside = {}, up, single;
    if (!chosen(m).length) return '';
    single = ups.filter(function (u) { return u.ids.length && !u.ids.some(A.topic); });
    up = SP.turns(ups.map(function (u) { return single.indexOf(u) >= 0 ? ['part:' + u.by.id] : u.ids.map(function (id) { if (A.topic(id)) return id; id = A.topicOf(A.moved(id.replace(/^sec:/, ''))); beside[id] = true; return id; }); }));
    bare.spec = []; bare.tools = [];
    function enough(c) { var p = A.plan({ choices: c, time: time }), l = {}; (p ? p.sets.slice(0, p.enough) : []).forEach(function (s) { s.refs.forEach(function (r) { l[r] = true; }); }); return l; }
    A.topics({ choices: bare, time: time }).forEach(function (t) { was[t.id] = t.n; });
    function before(t) { return was[t.id] || 0; }
    function place(t) { return -up.indexOf(t.id); }
    now = A.topics({ choices: m, time: time });
    if (single.length) {
      var old = enough(bare), got = enough(m);
      single = single.map(function (u) {
        var n = u.ids.map(function (id) { return A.moved(id.replace(/^sec:/, '')); }).filter(function (r) { return got[r] && !old[r]; }).length;
        return { id: 'part:' + u.by.id, n: n, says: n + (n === 1 ? ' question on ' : ' questions on ') + u.by.name };
      }).filter(function (x) { return x.n; });
    }
    now.forEach(function (t) { t.more = t.n - before(t); t.named = t.more > 0 && (t.up === 'topic' || (beside[t.id] && t.more > 1)); });
    adds = most(now.filter(function (t) { return t.named && !before(t); }).concat(single), place);
    more = most(now.filter(function (t) { return t.named && before(t); }), place);
    moves = most(now.filter(function (t) { return t.level === 'extra' && !t.up && before(t); }), before);
    return [adds.length ? 'Adds ' + some(adds) + '.' : '', more.length ? 'More on ' + some(more) + '.' : '', moves.length ? 'Moves ' + some(moves) + ' to extra.' : ''].filter(Boolean).join(' ') || 'The ' + K.name.toLowerCase() + ' stays the same with this focus.';
  }
  // The chosen specialties that few interview reports name for these jobs. One without topics of its own needs none: its topics are asked in
  // every interview for the job.
  function few(m) {
    var jobs = jobsOf(m);
    return shown(m, 'spec').filter(function (x) { return has(m.spec, x.id) && x.own && weight(x, jobs) < ((window.FOCUS || {}).FEW || 5); });
  }
  function says(m, time) {
    var l = line(m, time), f = few(m), g = chosen(m).filter(function (x) { return x.gaps; }).map(function (x) { return x.gaps; }).join(', ');
    var more = (f.length ? ' Few reports for ' + (shown(m, 'spec').filter(function (x) { return has(m.spec, x.id); }).length > 1 ? A.names(f.map(function (x) { return x.name; })) : 'this') + ', so ' + (f.length > 1 ? 'their' : 'its') + ' order is less certain.' : '') + (g ? ' Little on the site yet: ' + g + '.' : '');
    return !l ? '' : esc(l) + (more ? ' <span class="muted">' + esc(more.slice(1)) + '</span>' : '');
  }

  // ------------------------------------------------------------ the name of a plan, and the plan itself
  // "Cloud support, Deployment, AWS". The round comes last when it is not the technical one, or when there is nothing else to say.
  function name(m) {
    var c = m.card && SP.card(m.card), J = M.job(c ? c.job : m.job), K = SP.kind(m.kind), a = (m.also || [])[0], b = a && (a.card ? SP.card(a.card) : M.job(a.job)), l = chosen(m).map(function (x) { return x.name; }), n = l.length;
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
    var x = SP.choices(m), old = o.mix || '', key = SP.key(o), want;
    if (!old) x.auto = true;
    if (x.auto) { want = name(x); x.name = old === want || (old.indexOf(want + ' ') === 0 && /^\d+$/.test(old.slice(want.length + 1))) ? old : SP.freeName(want); }
    SP.saveMix(x, old);
    if (!old) P.update(function (s) { SP.PER_PLAN.forEach(function (f) { if (s[f] && s[f][key]) s[f]['mix:' + x.name] = JSON.parse(JSON.stringify(s[f][key])); }); });
    return { mix: x.name, time: o.time, role: o.role };
  }
  // A name that the owner chose stays, whatever the focus is.
  function rename(o, to) { var m = SP.mixOf(o.mix); m.name = to; m.auto = false; SP.saveMix(m, o.mix); return { mix: to, time: o.time, role: o.role }; }

  window.Focus = { of: of, offers: offers, chosen: chosen, rows: rows, found: found, tap: tap, line: line, few: few, says: says, name: name, make: make, save: save, rename: rename, some: some, jobsOf: jobsOf };
})();
