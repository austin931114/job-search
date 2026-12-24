// The same plan, stories, drafts and settings on every device: window.Sync. The answers have a log of their own (record() in common.js).
// Opened through node serve.js, each page compares what this browser saved (localStorage, prepSite.v1) with what the server last had,
// sends what changed to /api/state, and takes over what other devices changed. The server keeps it in private/state.json.
//
// The state is a tree, and it goes over the wire in parts, each with its path (["beh","stories","proudest","s"]) and the time of its
// change. The later change of the same part wins, so two devices that change different parts keep both. ATOM says where a part ends: a
// plan opened last, for example, is one part, because half of one and half of another is no plan.
//
// What other devices changed is taken over while a page opens, before it draws. A page that is open already only sends: a form on it
// could hold an older text and would save it over the newer one. When there is news for it, a line offers to load the page again.
(function () {
  'use strict';
  var P = window.Prep, KEY = 'prepSync.v1', WAIT = 1500, SOON = 700;
  // Of this browser alone: the log (it has its own way to the server), what was copied from pages before 2026-12-16, and where the
  // reader was on the cheat sheet. A name with a dot is a branch of a branch.
  var SKIP = { log: 1, outbox: 1, device: 1, role: 1, migrated: 1, 'read.open': 1, 'read.at': 1, 'read.y': 1, 'read.f': 1 };
  // The depth at which a branch is one part. Without an entry the parts are the single values.
  var ATOM = { planPick: 1, planRecent: 1, home: 1, quizHistory: 1, ws: 2, said: 2, qstats: 2, mixes: 2, lists: 2, flows: 2, planAt: 2, planState: 2, planQuiz: 3, scen: 3, ownSpecs: 2 };
  // Lists that only grow: both sides are kept.
  var GROWS = { quizHistory: 1, said: 1 };

  function isTree(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  // flat(state): { path as JSON: value }.
  function flat(state) {
    var out = {};
    (function go(v, path) {
      if (isTree(v) && path.length !== ATOM[path[0]]) { Object.keys(v).forEach(function (k) { if (path.length > 1 || !SKIP[path.concat(k).join('.')]) go(v[k], path.concat(k)); }); return; }
      if (path.length && v !== undefined) out[JSON.stringify(path)] = v;
    })(state || {}, []);
    return out;
  }
  // The same value has the same text, whatever the order of its keys.
  function text(v) { return JSON.stringify(v, function (k, x) { if (!isTree(x)) return x; var o = {}; Object.keys(x).sort().forEach(function (y) { o[y] = x[y]; }); return o; }); }
  function mark(v) { var s = text(v), h = 5381, i; for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return s.length.toString(36) + '.' + h.toString(36); }
  // put(state, path, value): value undefined takes the part away, and the branches that are empty then.
  function put(state, path, value) {
    var at = state, ups = [], i, k;
    if (path.some(function (x) { return x === '__proto__' || x === 'constructor' || x === 'prototype'; })) return;
    for (i = 0; i < path.length - 1; i++) {
      if (!isTree(at[path[i]])) { if (value === undefined) return; at[path[i]] = {}; }
      ups.push(at); at = at[path[i]];
    }
    k = path[path.length - 1];
    if (value !== undefined) { at[k] = value; return; }
    delete at[k];
    for (i = ups.length - 1; i > 0 && !Object.keys(ups[i][path[i]]).length; i--) delete ups[i][path[i]];
  }
  function both(a, b) {
    var seen = {}, out = [];
    [].concat(a || [], b || []).forEach(function (x) { var t = text(x); if (!seen[t]) { seen[t] = 1; out.push(x); } });
    return out.sort(function (x, y) { var p = String(x.when || x.at || ''), q = String(y.when || y.at || ''); return p < q ? -1 : p > q ? 1 : 0; });
  }

  // ------------------------------------------------------------ what this browser knows of the server
  // id: the server's store. rev: how much of it is here. had: { path: mark } as the server has it. late: { path: ms }, changes not sent.
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* storage may be full: the next page tries again */ } }
  // note(): finds what changed since the last time, and when. In a browser that was never synced everything counts as old, so that it
  // fills the gaps of the server and never replaces something newer.
  function note(o, now) {
    var f = flat(P.load()), had = o.had = o.had || {}, late = o.late = o.late || {}, k, at = o.id ? now : 1;
    for (k in f) if (had[k] !== mark(f[k])) { if (!late[k]) late[k] = at; else if (o.seen && o.seen[k] !== mark(f[k])) late[k] = at; } else delete late[k];
    for (k in had) if (!(k in f)) late[k] = late[k] || at;
    o.seen = {}; for (k in late) o.seen[k] = k in f ? mark(f[k]) : '';
    return f;
  }

  var busy = false, again = false, news = false, timer = 0;
  // run(take, cb): sends, and with take also takes over what others changed. cb(): it is done, or there is no server.
  function run(take, cb, last) {
    if (busy) { again = true; if (cb) cb(); return; }
    busy = true;
    var began = Date.now(), o = read(), f = note(o, Date.now()), sent = {}, list = Object.keys(o.late).map(function (k) { sent[k] = k in f ? mark(f[k]) : ''; return k in f ? { p: k, at: o.late[k], v: f[k] } : { p: k, at: o.late[k] }; });
    write(o);
    if (!take && !list.length && !last) { busy = false; if (cb) cb(); return; }
    var body = JSON.stringify({ id: o.id || '', since: o.rev || 0, changes: list }), opts = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body };
    if (body.length < 50000) opts.keepalive = true; // it outlives the page
    function end() { busy = false; if (cb) cb(); if (again) { again = false; soon(); } }
    fetch('/api/state', opts).then(function (r) { return r.ok ? r.json() : null; }).then(function (x) { try { learned(x); } finally { end(); } }, end);
    // What the server answered.
    function learned(x) {
      if (!x || !x.id) return;
      // Another store than last time, such as after a new computer: everything here is offered to it once more.
      if (o.id && x.id !== o.id) { write({}); again = true; return; }
      var n = read(), state = P.load(), now = flat(state), changed = false, open = lives.length ? true : typeof take === 'function' ? take() : take;
      // What changed here while the request was on its way is noted first, so that nothing older takes its place.
      note(n, Date.now()); n.id = x.id;
      // Another page of this browser had a later answer already: only what was sent counts.
      if ((n.rev || 0) > x.rev || heard >= began) { x.changes = []; x.rev = n.rev || 0; }
      Object.keys(sent).forEach(function (k) { if ((k in now ? mark(now[k]) : '') !== sent[k]) return; delete n.late[k]; if (sent[k]) n.had[k] = sent[k]; else delete n.had[k]; });
      x.changes.forEach(function (c) {
        var path = JSON.parse(c.p), mine = c.p in now ? mark(now[c.p]) : '', has = 'v' in c, to = c.v;
        if ((has ? mark(c.v) : '') === mine) { if (has) n.had[c.p] = mine; else delete n.had[c.p]; return; }
        if (!open) { news = true; return; }
        if (n.late[c.p]) return; // changed again while the request was on its way
        if (has && GROWS[path[0]]) to = both(now[c.p], c.v);
        put(state, path, has ? to : undefined); changed = true;
        // A list that grew here differs from the server's: the next run sends it.
        if (has) n.had[c.p] = mark(c.v); else delete n.had[c.p];
        if (has && mark(to) !== mark(c.v)) again = true;
      });
      if (open || !news) n.rev = x.rev;
      if (changed) P.save(state);
      write(n);
      if (news) tell();
      if (changed) lives.forEach(function (fn) { fn(); });
    }
  }
  function soon() { clearTimeout(timer); timer = setTimeout(function () { run(false); }, SOON); }

  // ------------------------------------------------------------ news for an open page
  var bar = null;
  function tell() {
    if (bar || !document.body || !document.body.appendChild) return;
    bar = document.createElement('div'); bar.className = 'newsbar'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>There is news from your other device.</span><button type="button">Show it</button>';
    bar.lastChild.onclick = function () { location.reload(); };
    document.body.insertBefore(bar, document.body.firstChild);
  }

  // live(fn): for a page that only shows how far everything is. It takes over what other devices send, also while it is open, and fn()
  // draws it again. A page with a question asks first (tell), because the change could move what the reader is doing.
  // While another page of this browser saves, this one waits: that page sends its changes itself, and a browser can take a moment to show
  // them here, so saving now could put an older state back. heard: when another page saved last.
  var lives = [], started = false, heard = 0;
  function live(fn) {
    lives.push(fn);
    if (lives.length === 1) window.addEventListener('storage', function (e) { if (e.key === 'prepSite.v1') heard = Date.now(); });
    if (started && lives.length === 1) setInterval(function () { if (!document.hidden && Date.now() - heard > 8000) run(true); }, 5000);
  }

  // start(cb): called by Prep.ready before the page draws. Without an answer in time the page goes on, and only sends.
  function start(cb) {
    var waiting = true;
    started = true;
    function go() { if (!waiting) return; waiting = false; cb(); }
    setTimeout(go, WAIT);
    run(function () { return waiting; }, go);
    window.addEventListener('pagehide', function () { clearTimeout(timer); run(false); });
    document.addEventListener('visibilitychange', function () { clearTimeout(timer); run(lives.length > 0 && !document.hidden, null, !document.hidden); });
    window.addEventListener('online', soon);
  }
  window.Sync = { start: start, live: live, soon: soon, run: run, flat: flat, put: put, both: both, mark: mark };
})();
