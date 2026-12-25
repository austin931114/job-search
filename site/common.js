// Shared helpers for every page of the practice site. One site, one shared knowledge base, filtered by role.
//
// The role comes from the address (?role=support) or, when the address has none, from the last role picked.
// role=all shows every role's items. Each page asks ready() for the kinds of data it needs; data/files.js
// lists the files of each kind. Progress is saved in this browser (localStorage, key prepSite.v1), and through
// node serve.js on every device (sync.js).
// Opened through node serve.js, the pages send each answer to that server's /api/answers (see record()); nothing goes
// anywhere else. Video thumbnails load from YouTube's image server when shown.
(function () {
  'use strict';
  var KEY = 'prepSite.v1';
  var params = new URLSearchParams(location.search);

  // ------------------------------------------------------------ storage
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  // kept: the state that this browser could not store, because its storage is full or blocked. The page goes on with it, so nothing is
  // lost while it is open: answers and changes still go to the server. null as long as saving works.
  var kept = null, told = false;
  function load() { return kept || read(KEY) || {}; }
  function store(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; } }
  function save(state) {
    var log = state.log || [], wait = {};
    if (store(state)) { kept = null; return; }
    // The server has every answer that was sent, so the older half of the log makes room.
    if (served() && log.length > 200) {
      (state.outbox || []).forEach(function (e) { wait[e.uid] = true; });
      state.log = log.filter(function (e, i) { return i >= log.length / 2 || wait[e.uid]; });
      if (store(state)) { kept = null; return; }
    }
    kept = state;
    if (told || !document.body) return;
    told = true;
    document.body.insertBefore(el('div', { 'class': 'newsbar', role: 'status' }, 'This browser can\'t save your progress: its storage is full or blocked. ' +
      (served() ? 'New answers still go to the computer that runs this site.' : 'What you do now is lost when you close the page.')), document.body.firstChild);
  }
  // A change goes to the other devices a moment later (sync.js).
  function update(fn) { var s = load(); fn(s); save(s); if (window.Sync) window.Sync.soon(); return s; }

  // ------------------------------------------------------------ how many questions
  // One choice for the whole site, on every device: state.many = { quiz, mock, task, drill, set }, and state.planMany for the number of
  // questions of one plan (kind 'plan:' and the key of the plan). d: the number of a place until the reader chooses one. ALL: all.
  //   manyField   a few numbers to tap and a box for any other. o: { max, picks, auto: name of the button for 0, noAll, now, small, per }
  //               per, with small: the box counts in parts of so many questions, such as the sets of a plan
  //   manyWords   "10 questions". manyMark puts them into a text so that they follow the choice. o: { max, one: 'task', now }
  //   manyLink    the attribute of a link whose n= or count= follows the choice
  // Nothing is drawn again while a number is typed. onMany(fn) calls fn(kind, n, done), done: a button, or the end of typing.
  var ALL = 9999, manyFns = [], manyWired = false;
  function manyRead(v) { v = v === 'all' ? ALL : /^\d+$/.test(v == null ? '' : v) ? Number(v) : 0; return Math.min(v, ALL); }
  function manyIn(s, kind) { return kind.indexOf('plan:') === 0 ? [s.planMany = s.planMany || {}, kind.slice(5)] : [s.many = s.many || {}, kind]; }
  function many(kind, d) { var at = manyIn(load(), kind); return manyRead(at[0][at[1]]) || d; }
  function words(n, max, one) { var k = max ? Math.min(n, max) : n; return k >= ALL ? 'all ' + one + 's' : k + ' ' + one + (k === 1 ? '' : 's'); }
  function manyWords(kind, d, o) { o = o || {}; return words(o.now || many(kind, d), o.max, o.one || 'question'); }
  function manyMark(html, kind, d, o) {
    var w = manyWords(kind, d, o);
    // One element around all of it: a button puts a gap between its parts.
    return '<span>' + html.replace(w, function () { return '<span data-mw="' + esc(kind) + '" data-one="' + ((o || {}).one || 'question') + '" data-max="' + ((o || {}).max || 0) + '">' + w + '</span>'; }) + '</span>';
  }
  function manyLink(kind) { return ' data-ml="' + esc(kind) + '"'; }
  function manyHref(href, n) {
    var k = /^(quiz|scenarios)\.html/.test(href) ? 'count' : 'n', v = k + '=' + (n >= ALL ? 'all' : n), at = new RegExp('([?&])' + k + '=\\w*');
    return at.test(href) ? href.replace(at, '$1' + v) : href + (href.indexOf('?') < 0 ? '?' : '&') + v;
  }
  function manyField(kind, d, o) {
    o = o || {};
    var n = o.now || many(kind, d), max = o.max || ALL, picks = (o.picks || [5, 10, 20]).filter(function (x) { return x < max; }), what = o.label || 'How many';
    wireMany();
    if (n > max) n = max;
    // small: only the box, for a card or a last screen, which have few buttons.
    if (o.small) return '<p class="many" data-many="' + esc(kind) + '" data-max="' + max + '"' + (o.per ? ' data-per="' + o.per + '"' : '') + '><label>' + esc(what) + ' <input type="number" inputmode="numeric" min="1" max="' + Math.min(Math.ceil(max / (o.per || 1)), 999) + '" step="1" placeholder="All" value="' + (n < ALL ? Math.ceil(n / (o.per || 1)) : '') + '"></label></p>';
    if (!o.noAll) picks.push(max);
    if (o.auto) picks.unshift(0);
    return '<div class="pick many" role="group" aria-label="' + esc(what) + '" data-many="' + esc(kind) + '" data-max="' + max + '">' + picks.map(function (x) {
      return '<button type="button" data-m="' + x + '" aria-pressed="' + (x === n) + '">' + (!x ? esc(o.auto) : x === max && !o.noAll ? 'All' + (max < ALL ? ' (' + max + ')' : '') : x) + '</button>';
    }).join('') + '<input type="number" inputmode="numeric" min="1" max="' + Math.min(max, 999) + '" step="1" placeholder="Other" aria-label="' + esc(what) + ': another number" value="' + (picks.indexOf(n) < 0 ? n : '') + '"></div>';
  }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function perOf(box) { return Number(box.getAttribute('data-per')) || 1; }
  function setMany(kind, n, done) {
    update(function (s) { var at = manyIn(s, kind); if (n) at[0][at[1]] = n; else delete at[0][at[1]]; });
    each('[data-many]', function (box) {
      if (box.getAttribute('data-many') !== kind) return;
      var k = Math.min(n, Number(box.getAttribute('data-max'))), field = box.querySelector('input'), hit = false;
      Array.prototype.forEach.call(box.querySelectorAll('[data-m]'), function (b) { var on = Number(b.getAttribute('data-m')) === k; hit = hit || on; b.setAttribute('aria-pressed', String(on)); });
      if (field !== document.activeElement || done) field.value = hit || !k || k >= ALL ? '' : Math.ceil(k / perOf(box));
    });
    // Only what changes: Safari drops a tap when the text under the finger is replaced, and a tap on Start also ends the typing.
    each('[data-mw]', function (x) { var t = words(n, Number(x.getAttribute('data-max')), x.getAttribute('data-one')); if (x.getAttribute('data-mw') === kind && x.textContent !== t) x.textContent = t; });
    each('a[data-ml]', function (x) { if (x.getAttribute('data-ml') === kind) x.setAttribute('href', manyHref(x.getAttribute('href'), n)); });
    manyFns.forEach(function (fn) { fn(kind, n, !!done); });
  }
  function onMany(fn) { manyFns.push(fn); }
  function wireMany() {
    if (manyWired) return;
    manyWired = true;
    function typed(e, done) {
      var box = e.target.closest && e.target.closest('[data-many]'), n = box && manyRead(e.target.value);
      if (n) setMany(box.getAttribute('data-many'), Math.min(n * perOf(box), 999), done);
    }
    document.addEventListener('input', function (e) { typed(e, false); });
    document.addEventListener('change', function (e) { typed(e, true); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest && e.target.closest('[data-many] input')) { e.preventDefault(); e.target.blur(); } });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-m]');
      if (b) setMany(b.parentNode.getAttribute('data-many'), Number(b.getAttribute('data-m')) === Number(b.parentNode.getAttribute('data-max')) ? ALL : Number(b.getAttribute('data-m')), true);
    });
  }

  // ------------------------------------------------------------ lists and sessions
  // A list of questions under a short name, for an address that would be too long: quiz.html?list=<name>. The last 40 are kept.
  function putList(ids) {
    var t = ids.join(' '), h = 5381, i, key;
    for (i = 0; i < t.length; i++) h = (h * 33 + t.charCodeAt(i)) % 4294967291;
    key = h.toString(36) + ids.length.toString(36);
    update(function (s) {
      var l = s.lists = s.lists || {};
      l[key] = { ids: ids, t: Date.now() };
      Object.keys(l).sort(function (a, b) { return l[b].t - l[a].t; }).slice(40).forEach(function (k) { delete l[k]; });
    });
    return key;
  }
  function getList(key) { var l = load().lists || {}; return key && Object.prototype.hasOwnProperty.call(l, key) ? l[key].ids : null; }
  // Each answer of a session gets the name of the session (run), so that history.js can show it again.
  var run = '';
  // of: the plan it belongs to (o of plan.js), else the one in the address. Review shows the sessions of one plan (state.runPlan).
  function startRun(id, of) {
    var S = window.StudyPlan, o = of || (S && S.here && S.here());
    run = id || uid();
    if (o && !id) update(function (s) {
      var l = s.runPlan = s.runPlan || {};
      l[run] = S.key(o);
      Object.keys(l).slice(0, -400).forEach(function (k) { delete l[k]; });
    });
    return run;
  }
  // What was written in a task, under its session: the answer log has no texts.
  function wrote(id, text) { if (run && text && text.trim()) update(function (s) { (s.wrote = s.wrote || {})[run + ':' + id] = text.trim().slice(0, 6000); }); }

  // ------------------------------------------------------------ text helpers
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Escape, then turn `code` into <code> and **bold** into <b>.
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1500);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { alert('Copy failed. Select the text and copy it by hand.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  // Minutes in words. All of them are estimates, so more than 10 come in steps of 5.
  function mins(m) {
    if (typeof m !== 'number') return String(m || '');
    m = m > 10 ? Math.round(m / 5) * 5 : Math.round(m);
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60), r = m % 60;
    return h + ' h' + (r ? ' ' + r + ' min' : '');
  }
  function fmtDur(sec) {
    if (!sec) return '';
    sec = Math.round(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  // An exhibit. Text whose lines hold " | " becomes a table (the first line is the header, and a line of
  // dashes is skipped). Several tables are separated by a blank line, and a line with no bar is a caption.
  // Anything else is shown as preformatted text.
  function table(text) {
    var blocks = String(text).split(/\n\s*\n/), html = '';
    blocks.forEach(function (b) {
      var lines = b.split('\n').filter(function (l) { return l.trim(); });
      var rows = lines.filter(function (l) { return l.indexOf('|') >= 0; });
      if (rows.length < 2) { html += '<pre>' + esc(b) + '</pre>'; return; }
      var cap = lines.filter(function (l) { return l.indexOf('|') < 0; });
      var head = true, t = '';
      rows.forEach(function (l) {
        var cells = l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); });
        if (cells.every(function (c) { return /^:?-{2,}:?$/.test(c) || c === ''; })) return;
        t += '<tr>' + cells.map(function (c) { return head ? '<th>' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        head = false;
      });
      html += '<div class="tw exhibit">' + (cap.length ? '<p class="ex-cap">' + cap.map(fmt).join(' ') + '</p>' : '') + '<table>' + t + '</table></div>';
    });
    return html;
  }
  // An exhibit as the old tracks showed it: a table when the text is bar-separated, else fixed-width text.
  function exhibit(text) {
    if (!text) return '';
    return /\|/.test(text) && !/^\s*(SELECT|WITH|CREATE|INSERT)\b/im.test(text) ? table(text) : '<pre class="exhibit">' + esc(text) + '</pre>';
  }

  // ------------------------------------------------------------ roles and topics
  var ROLES = [], ROLE_BY = {}, TOPICS = {};
  var role = 'all', R = null;
  function indexRoles() {
    ROLES = (window.ROLES || []).slice().sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    ROLES.forEach(function (r) { ROLE_BY[r.id] = r; });
    (window.TOPIC_LIST || []).forEach(function (t, i) { TOPICS[t.id] = { id: t.id, name: t.name, color: t.color || ((i % 9) + 1), n: i }; });
    var asked = params.get('role'), job = params.get('job');
    if (job && !asked) ((window.PATHS || {}).jobs || []).forEach(function (j) { if (j.id === job) asked = j.role; });
    var last = (load().role || '');
    role = asked && (asked === 'all' || ROLE_BY[asked]) ? asked : (ROLE_BY[last] || last === 'all' ? last : 'all');
    R = ROLE_BY[role] || null;
    if (asked && asked !== last && (asked === 'all' || ROLE_BY[asked])) update(function (s) { s.role = asked; });
    // Topic colors: one of 9 palette slots per topic.
    var css = Object.keys(TOPICS).map(function (k) { return '[data-topic="' + k + '"]{--topic:var(--tc' + TOPICS[k].color + ')}'; }).join('');
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  }
  function roleTopics(r) {
    r = r === undefined ? R : r;
    return r ? (r.topics || []).map(function (t) { return t.id; }) : Object.keys(TOPICS);
  }
  function topicInfo(id, r) {
    r = r === undefined ? R : r;
    var base = TOPICS[id] || { id: id, name: id, color: 1 };
    var t = r && (r.topics || []).filter(function (x) { return x.id === id; })[0];
    return { id: id, name: (t && t.name) || base.name, tier: t ? (t.tier || 'less') : 'skip' };
  }
  // Priority of a topic for the current role: its place in the profile, or after all of them.
  function topicRank(id) {
    var ids = roleTopics();
    var i = ids.indexOf(id);
    if (i >= 0) return i;
    var rel = R && R.related ? R.related.indexOf(id) : -1;
    return rel >= 0 ? 100 + rel : 1000 + (TOPICS[id] ? TOPICS[id].n : 0);
  }
  function itemRank(it) {
    var ts = it.topics || (it.topic ? [it.topic] : it.t ? [it.t] : []);
    return ts.length ? Math.min.apply(null, ts.map(topicRank)) : 999;
  }
  function inRole(it, r) {
    r = r === undefined ? role : r;
    return r === 'all' || (it.roles || []).indexOf(r) >= 0;
  }
  // Written for the reader's job, or for another job of a mixed plan.
  function mine(it) { return inRole(it) || also.some(function (r) { return inRole(it, r); }); }
  // Related: an item of another role on a topic this role studies, or on a topic the profile lists as related.
  function isRelated(it) {
    if (!R || inRole(it)) return false;
    var mine = roleTopics().concat(R.related || []);
    return (it.topics || [it.topic || it.t]).some(function (t) { return mine.indexOf(t) >= 0; });
  }
  // scope: 'role' (default), 'related' (role plus related items), or 'all'.
  function scope() {
    var s = params.get('scope');
    return role === 'all' ? 'all' : (s === 'related' || s === 'all' ? s : 'role');
  }
  function forRole(items, sc) {
    sc = sc || scope();
    var out = items.filter(function (it) { return sc === 'all' || inRole(it) || (sc === 'related' && isRelated(it)); });
    return out.map(function (it, i) { return [it, i]; }).sort(function (a, b) {
      var ra = inRole(a[0]) ? 0 : 1, rb = inRole(b[0]) ? 0 : 1;
      return ra - rb || itemRank(a[0]) - itemRank(b[0]) || a[1] - b[1];
    }).map(function (p) { return p[0]; });
  }
  function roleName(id) { return id === 'all' ? 'All roles' : (ROLE_BY[id] ? ROLE_BY[id].name : id); }
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  function tierTag(t) { var T = TIERS; return T[t] ? '<span class="tier tier-' + t + '">' + T[t] + '</span>' : ''; }
  // How important one item is for the current role (its imp field): 'more', 'less', 'skip', or '' when untagged. A mix of
  // subjects from several job families (plan.js mixRoles) adds their roles with setAlsoRoles: then the highest tag of any of
  // them counts, so an item is More important when any role of the mix tags it so.
  var also = [], RANK = ['more', '', 'less', 'skip'];
  function setAlsoRoles(list) { also = (list || []).filter(function (r) { return r && r !== role; }); }
  function impOf(it) {
    var m = it && it.imp, best = (m && m[role]) || '';
    if (m) also.forEach(function (r) { if (m[r] && RANK.indexOf(m[r]) < RANK.indexOf(best)) best = m[r]; });
    return best;
  }
  function impRank(it) { return ['more', '', 'less', 'skip'].indexOf(impOf(it)); }
  // "test" for an online assessment, "interview" otherwise.

  // ------------------------------------------------------------ links
  // The start page. When it takes the name index.html, change this one word.
  var START = 'index.html';
  // The menu: the address, the name, and the pages that belong to it. "plan" is the last plan, or the start page without one.
  var MENU = [
    ['plan', 'My plan', 'plan.html edit.html prepare.html study.html brief.html read.html'],
    ['practice.html', 'Practice', 'practice.html topics.html learn.html terms.html subjects.html subject.html guide.html interview.html mock.html case.html quiz.html scenarios.html listen.html'],
    ['review.html', 'Review', 'review.html'],
    ['behavioral.html', 'My stories', 'behavioral.html workstyles.html']
  ];
  var PAGES = MENU.reduce(function (a, m) { return a.concat(m[2].split(' ')); }, ['index.html']);
  // href('quiz.html', 'topics=sql&start=1') or href('guide.html#ana-sql'): the link keeps the current role.
  function href(page, extra, r) {
    r = r || role;
    var hash = '', at = page.indexOf('#');
    if (at >= 0) { hash = page.slice(at); page = page.slice(0, at); }
    var q = new URLSearchParams(extra || ''), qa = page.indexOf('?');
    // A query written in page, such as 'interview.html?guide=devops', joins the query, or the link gets two '?'.
    if (qa >= 0) { new URLSearchParams(page.slice(qa + 1)).forEach(function (v, k) { if (!q.has(k)) q.set(k, v); }); page = page.slice(0, qa); }
    if (!q.has('role')) q.set('role', r);
    var qs = q.toString().replace(/%2C/g, ',');
    return page + (qs ? '?' + qs : '') + hash;
  }
  // Add the current role to plain links between the site's own pages, such as those inside guide sections.
  function roleLinks(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href');
      if (!h || /^([a-z]+:|\/\/|#)/i.test(h) || /[?&]role=/.test(h)) return;
      var page = h.split(/[?#]/)[0];
      if (PAGES.indexOf(page) < 0) return;
      var q = h.indexOf('?') >= 0 ? h.slice(h.indexOf('?') + 1).split('#')[0] : '';
      var hash = h.indexOf('#') >= 0 ? h.slice(h.indexOf('#')) : '';
      a.setAttribute('href', href(page + hash, q));
    });
  }

  // home: the study sheet or role plan opened last. prepare.html and a role's start page set it with setHome().
  function setHome(href, text, at) { update(function (s) { s.home = { href: href, text: text, role: role, job: (at && at.job) || '', round: (at && at.round) || '' }; }); }

  // The part of an address that names a plan (ctx in plan.js), or '' when get finds none. get(key): a value of this page's
  // address, or of the last plan opened (state.planPick).
  function planIn(get) {
    var mix = get('mix'), by = get('card') ? 'card' : 'job', time = '&time=' + (get('time') || '1d');
    if (mix) return (load().mixes || {})[mix] ? 'mix=' + encodeURIComponent(mix) + time : '';
    return get('kind') && get(by) ? by + '=' + encodeURIComponent(get(by)) + '&kind=' + get('kind') + time : '';
  }
  // The top bar of every page: the start page, the menu, and the search (search.js, which it loads).
  function nav(here) {
    var last = load().planPick || {}, mine = planIn(function (k) { return params.get(k); }), plan = mine || planIn(function (k) { return last[k]; });
    var h = '<a class="brand" href="' + START + '"' + (here === START ? ' aria-current="page"' : '') + '>Interview practice</a><nav aria-label="Menu">';
    MENU.forEach(function (m) {
      var pages = m[2].split(' '), on = here === 'learn.html' && mine ? m[0] === 'plan' : pages.indexOf(here) >= 0;
      var to = m[0] !== 'plan' ? href(m[0]) : plan ? href('plan.html', plan) : href(START);
      h += '<a href="' + esc(to) + '"' + (on ? ' class="here" aria-current="' + (here === pages[0] ? 'page' : 'true') + '"' : '') + '>' + m[1] + '</a>';
    });
    var header = document.createElement('header'), old = document.querySelector('body > header.top');
    header.className = 'top';
    header.innerHTML = h + '</nav>' + FIELD;
    if (!document.getElementById('navCss')) { var st = document.createElement('style'); st.id = 'navCss'; st.textContent = NAV_CSS; document.head.appendChild(st); }
    // A page that draws itself again calls nav again: the bar is replaced, not added.
    if (old) old.parentNode.replaceChild(header, old); else document.body.insertBefore(header, document.body.firstChild);
    if (window.SiteSearch) window.SiteSearch.bar(header);
    else fetchFiles(['search.js'], function () { if (window.SiteSearch) window.SiteSearch.bar(document.querySelector('body > header.top')); });
  }
  var LENS = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg>';
  var FIELD = '<div class="site-search" role="search"><button type="button" class="ss-open">' + LENS + 'Search</button><div class="ss-bar">' + LENS +
    '<input type="search" class="ss-in" placeholder="Search a question, topic or employer" aria-label="Search a question, topic or employer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search">' +
    '<button type="button" class="ss-close">Close</button></div></div>';
  // One row on an iPad. Below 48rem: the name and the search in the first row, the four links in the second, which stays when
  // the page scrolls. Everything that can be tapped is at least 44 px high.
  var NAV_CSS =
    'header.top{flex-wrap:nowrap;gap:0 .75rem;background:var(--raised);-webkit-backdrop-filter:none;backdrop-filter:none;padding:.3rem max(1.25rem,env(safe-area-inset-right)) .3rem max(1.25rem,env(safe-area-inset-left))}' +
    'header.top .brand{display:inline-flex;align-items:center;min-height:44px;font-size:1rem;line-height:1.2}' +
    'header.top nav{flex:none;gap:.1rem;overflow:visible}' +
    'header.top nav a,header.top nav a.here{display:inline-flex;align-items:center;min-height:44px;padding:0 .8rem;border:0;border-radius:12px;font-size:.9375rem}' +
    '.site-search{position:relative;min-width:0}header.top .site-search{flex:1 1 auto;max-width:25rem;margin-left:auto}' +
    '.ss-bar{display:flex;align-items:center;position:relative}.ss-bar>svg{position:absolute;left:.8rem;color:var(--muted);pointer-events:none}' +
    '.ss-bar input.ss-in{flex:1 1 auto;width:100%;min-width:0;min-height:44px;margin:0;padding:.4rem .8rem .4rem 2.6rem;font:inherit;font-size:1rem;line-height:1.3;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:12px;text-overflow:ellipsis;-webkit-appearance:none;appearance:none}' +
    '.ss-bar input.ss-in::placeholder{color:var(--muted);opacity:1}.ss-open,.ss-close{display:none}' +
    '@media (max-width:47.99rem){header.top{flex-wrap:wrap;gap:0;top:-3.05rem;padding:.15rem max(.75rem,env(safe-area-inset-right)) .15rem max(.75rem,env(safe-area-inset-left))}' +
    'header.top .brand{padding-left:.3rem}header.top nav{order:3;flex:1 0 100%;justify-content:space-between;gap:0}header.top nav a,header.top nav a.here{padding:0 .4rem;font-size:.875rem}' +
    'header.top .site-search{flex:none}header.top .ss-open{display:inline-flex;min-height:44px;gap:.4rem;padding:0 .55rem;border:0;background:none;color:var(--accent);font-size:.9375rem}header.top .ss-bar{display:none}}';

  // ------------------------------------------------------------ Back closes what lies over the page
  // The explanation of a word, the search on the whole screen of a phone and a large picture lie over the page. Each of them is a
  // step of its own in the history of the browser, so Back closes it and the page stays as it is. The step keeps the address of
  // the page under it (over). When a layer was closed with its own button its step is empty, and Back skips it.
  // layer(on, off): called when something has opened over the page. on() tells whether it is still open, off() closes it.
  var above = null, over = step();
  function step() { return (history.state || {}).over || ''; }
  function layer(on, off) {
    above = { on: on, off: off };
    if (over) return;
    over = location.href;
    history.pushState(Object.assign({}, history.state, { over: over }), '');
  }
  // After a tap or a key: the step that the page is on now, and whether a word (gloss.js) or the search (search.js) has opened.
  function look() {
    var pop = document.getElementById('glossPop'), full = document.querySelector('.site-search.full');
    function word() { return !pop.hidden && (pop.classList.contains('open') || !!document.querySelector('button[data-g][aria-expanded="true"]')); }
    over = step();
    if (full) layer(function () { return full.classList.contains('full'); }, function () { full.querySelector('.ss-close').click(); });
    else if (pop && word()) layer(word, function () { window.Gloss.close(true); });
  }
  window.addEventListener('click', look);
  window.addEventListener('keyup', look);
  // Before the listener of the page itself, which draws the page of the new address.
  window.addEventListener('popstate', function (e) {
    var from = over, open = above && above.on();
    over = step();
    if (open) above.off();
    above = null;
    if (!from || over || from !== location.href) return;
    e.stopImmediatePropagation();
    if (!open) history.back();
  });

  // A row of buttons that switch between this role only, this role plus related items, and all roles.
  // onChange(scope) is called after the address is updated; pages re-render from Prep.scope().
  function scopeBar(box, onChange, counts) {
    if (!box) return;
    if (role === 'all') { box.innerHTML = '<p class="small muted">Showing every role.</p>'; return; }
    var cur = scope();
    var opts = [['role', 'This role'], ['related', 'Plus related from other roles'], ['all', 'All roles']];
    box.innerHTML = '<div class="scope" role="group" aria-label="Which items to show">' + opts.map(function (o) {
      return '<button type="button" data-scope="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '"' + (o[0] === cur ? ' class="on"' : '') + '>' +
        o[1] + (counts && counts[o[0]] != null ? ' <span class="muted">' + counts[o[0]] + '</span>' : '') + '</button>';
    }).join('') + '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-scope]'); if (!b) return;
      var s = b.getAttribute('data-scope');
      if (s === 'role') params.delete('scope'); else params.set('scope', s);
      history.replaceState(null, '', location.pathname + '?' + params.toString() + location.hash);
      Array.prototype.forEach.call(box.querySelectorAll('[data-scope]'), function (x) {
        var on = x.getAttribute('data-scope') === s; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
      });
      if (onChange) onChange(s);
    });
  }

  // ------------------------------------------------------------ sources and media
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    var S = window.SITES || {}, host = m[1], site = S[host] || host.replace(/^www\./, '');
    var SV = window.AWS_SERVICES || {};
    if (host === 'docs.aws.amazon.com') {
      var seg = ((m[2] || '').split('/')[1] || '').toLowerCase();
      if (SV[seg]) return site + ' · ' + SV[seg];
    }
    if (host === 'www.sumologic.com' && /^\/help\//.test(m[2] || '')) return 'Sumo Logic documentation';
    return site;
  }
  // A video card. The thumbnail is the only thing loaded from outside, and only when it scrolls into view.
  function videoCard(v) {
    var url = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + (v.start ? '&t=' + v.start + 's' : '');
    var year = v.published ? v.published.slice(0, 4) : '';
    var a = el('a', { 'class': 'vcard', href: url, target: '_blank', rel: 'noopener' });
    a.innerHTML =
      '<div class="thumb"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg">' +
      '<span class="play" aria-hidden="true"></span>' + (v.seconds ? '<span class="dur">' + fmtDur(v.seconds) + '</span>' : '') + '</div>' +
      '<div class="meta"><span class="vt">' + esc(v.title) + '</span>' +
      '<span class="vc">' + esc(v.channel) + (year ? ' · ' + year : '') + (v.start ? ' · starts at ' + fmtDur(v.start) : '') + '</span>' +
      (v.why ? '<span class="vw">' + esc(v.why) + '</span>' : '') + '</div>';
    var img = a.querySelector('img');
    img.addEventListener('error', function () { img.remove(); });
    return a;
  }
  function docItem(d) {
    var li = el('li');
    li.innerHTML = '<a href="' + esc(d.url) + '" target="_blank" rel="noopener"><span class="rt">' + esc(d.title) + '</span>' +
      '<span class="rs">' + esc(d.site || sourceLabel(d.url)) + '</span>' + (d.why ? '<span class="rw">' + esc(d.why) + '</span>' : '') + '</a>';
    return li;
  }
  // Videos and reading for one study guide section, from data/media.js.
  function media(key) {
    var M = (window.MEDIA || {})[key];
    var box = document.createDocumentFragment();
    if (!M) return box;
    box.appendChild(el('p', { 'class': 'learn-note' }, tierTag('skip') + ' <span>Open a video or a page only when a quiz answer surprises you.</span>'));
    if (M.videos && M.videos.length) {
      box.appendChild(el('h3', { 'class': 'part-title' }, 'Watch'));
      var g = el('div', { 'class': 'media-grid' });
      M.videos.forEach(function (v) { g.appendChild(videoCard(v)); });
      box.appendChild(g);
    }
    if (M.docs && M.docs.length) {
      box.appendChild(el('h3', { 'class': 'part-title' }, 'Read more'));
      var ul = el('ul', { 'class': 'refs' });
      M.docs.forEach(function (d) { ul.appendChild(docItem(d)); });
      box.appendChild(ul);
    }
    return box;
  }
  // The video that explains a quiz question, if any: { v, key }.
  function videoFor(qid) {
    var M = window.MEDIA || {};
    for (var k in M) {
      var vs = M[k].videos || [];
      for (var i = 0; i < vs.length; i++) if ((vs[i].qs || []).indexOf(qid) >= 0) return { v: vs[i], key: k };
    }
    return null;
  }
  // Fill every [data-diagram] and [data-media] placeholder.
  function mount(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-diagram]'), function (n) {
      var f = window.DIAGRAMS && window.DIAGRAMS.figure(n.getAttribute('data-diagram'));
      if (f) n.parentNode.replaceChild(f, n);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-media]'), function (n) {
      n.appendChild(media(n.getAttribute('data-media')));
    });
  }

  // ------------------------------------------------------------ answer log
  // Each answer is kept in this browser (state.log, at most LOG_MAX entries) and, when the page is opened through
  // node serve.js, sent to /api/answers, which appends it to private/answers.jsonl on that computer (git-ignored).
  // Answers not sent yet wait in state.outbox and go out with the next answer or page load, so the log also works
  // with the server off. Opened as a file, the pages keep the local log only. Nothing goes to any other address.
  var LOG_MAX = 20000;
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function served() { return /^https?:$/.test(location.protocol) && !!window.fetch; }
  // record({ kind: 'quiz', id, topic, chosen, ok, guess, mode, secs }) or { kind: 'scen', id, type, topic, got, max, secs } and so on.
  function record(e) {
    var x = {}, k;
    for (k in e) if (Object.prototype.hasOwnProperty.call(e, k) && e[k] !== undefined && e[k] !== null && e[k] !== '') x[k] = e[k];
    if (typeof x.secs === 'number') x.secs = Math.max(0, Math.round(x.secs * 10) / 10);
    if (run && /^(quiz|say|scen)$/.test(x.kind) && !x.run) x.run = run;
    x.v = 1; x.uid = uid(); x.at = new Date().toISOString(); x.role = role;
    update(function (s) {
      s.device = s.device || uid();
      x.dev = s.device;
      (s.log = s.log || []).push(x);
      if (s.log.length > LOG_MAX) s.log.splice(0, s.log.length - LOG_MAX);
      // Opened as a file the page cannot reach a server, so only a served page queues answers to send.
      if (served()) { (s.outbox = s.outbox || []).push(x); if (s.outbox.length > LOG_MAX) s.outbox.splice(0, s.outbox.length - LOG_MAX); }
    });
    flush();
    return x;
  }
  // Kinds that an older serve.js does not know: 1 since 2026-12-23, 2 since 2026-12-24. It refuses a whole batch with one of them,
  // so each group goes out in batches of its own and never takes other answers down with it. waits: this page met such a server,
  // so that group stays in the outbox and the next page tries again. It arrives once that server has been started again.
  var NEWER = { say: 1, term: 1, mark: 2 }, waits = {};
  var flushing = false;
  function flush() {
    if (!served() || flushing) return;
    var box = (load().outbox || []).filter(function (p) { return !waits[NEWER[p.kind]]; });
    if (!box.length) return;
    var newer = NEWER[box[0].kind], part = box.filter(function (p) { return NEWER[p.kind] === newer; }).slice(0, 200), body = JSON.stringify(part);
    flushing = true;
    // keepalive: the request outlives the page, so an answer sent just before a tap on Next page still arrives. Browsers
    // allow it for up to 64 KB of requests under way.
    var opts = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body };
    if (body.length < 50000) opts.keepalive = true;
    // These entries leave the outbox, and the rest goes out. The local log keeps them all.
    function done(list) {
      var gone = {};
      list.forEach(function (p) { gone[p.uid] = true; });
      update(function (s) { s.outbox = (s.outbox || []).filter(function (p) { return !gone[p.uid]; }); });
      flushing = false;
      flush();
    }
    fetch('/api/answers', opts).then(function (r) {
      var text = r.text().catch(function () { return ''; }); // read to the end, so the request is not cut off
      if (r.ok) return done(part);
      if (r.status !== 400) { flushing = false; return; }
      // Refused for good. The server names the entry that it can't take (bad), and only that one is dropped. An older
      // server names none: it drops quiz answers as a whole, and the newer kinds wait.
      return text.then(function (t) {
        var bad = -1;
        try { bad = JSON.parse(t).bad; } catch (e) { /* no JSON: no name */ }
        // A server of yesterday names the first mark, because it doesn't know marks at all: they wait.
        if (part[bad] && newer !== 2) return done([part[bad]]);
        if (newer) { waits[newer] = true; return done([]); }
        done(part);
      });
    }, function () { flushing = false; });
  }
  // answers(cb): every recorded answer, oldest first, no duplicates. Served by serve.js, that is the server log of
  // every device plus this browser's unsent ones; otherwise this browser's log. cb(list, 'server' | 'local').
  function answers(cb) {
    var local = load().log || [];
    function merge(lines) {
      var seen = {}, all = [];
      lines.concat(local).forEach(function (e) { if (e && e.uid && !seen[e.uid]) { seen[e.uid] = true; all.push(e); } });
      all.sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : 0; });
      return all;
    }
    if (!served()) { cb(merge([]), 'local'); return; }
    fetch('/api/answers', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
      if (t == null) { cb(merge([]), 'local'); return; }
      var lines = [];
      t.split('\n').forEach(function (l) { if (l) { try { lines.push(JSON.parse(l)); } catch (e) { /* skip a bad line */ } } });
      cb(merge(lines), 'server');
    }, function () { cb(merge([]), 'local'); });
  }

  // ------------------------------------------------------------ loading
  // ready(fn, { need: ['questions', 'terms'], gloss: true }) loads the base files, then the kinds asked for,
  // then gloss.js when asked, and calls fn() once everything ran. A file that fails is named on the page.
  // more: a function that returns single files to load after that, such as those of one subject. A page that uses it
  // also picks its own term files; otherwise gloss loads all terms.
  var got = {};
  // Our own server sends many files in one answer (serve.js, GET /site/files), and each one runs here as a script of its own, in the
  // order of the list. Away from home that is seconds faster than 200 requests. What the answer lacks, and everything on another
  // server or from a folder, loads one by one.
  var packed = true;
  function fetchFiles(files, done) {
    files = files.filter(function (f, i) { return !got[f] && files.indexOf(f) === i; });
    if (!packed || files.length < 6 || !served()) { single(files, done); return; }
    fetch('files?f=' + files.join(',')).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { return JSON.parse(t); }).catch(function () { return null; }).then(function (texts) {
      if (!texts) packed = false;
      files.forEach(function (f) {
        if (got[f] || !texts || typeof texts[f] !== 'string') return;
        var s = document.createElement('script');
        s.textContent = texts[f] + '\n//# sourceURL=' + f;
        document.head.appendChild(s); got[f] = true;
      });
      single(files, done);
    });
  }
  // The time for the clock of an answer. It stands still while the page is hidden: a phone that locks, or another app in front, is no part of it.
  var slept = 0, hid = 0;
  if (document.addEventListener) document.addEventListener('visibilitychange', function () { if (document.hidden) hid = Date.now(); else if (hid) { slept += Date.now() - hid; hid = 0; } });
  function awake() { return (hid || Date.now()) - slept; }
  // Files load 6 at a time; within a batch, async = false keeps the list order, and batches run in turn.
  function single(files, done) {
    files = files.filter(function (f) { return !got[f]; });
    var failed = [];
    (function batch(i) {
      if (i >= files.length) { report(failed); done(); return; }
      var part = files.slice(i, i + 6), left = part.length;
      part.forEach(function (f) {
        var s = document.createElement('script');
        s.src = f; s.async = false;
        s.onload = function () { got[f] = true; if (--left === 0) batch(i + 6); };
        // A page works without a chart (data/charts/).
        s.onerror = function () { if (f.indexOf('data/charts/')) failed.push(f); if (--left === 0) batch(i + 6); };
        document.head.appendChild(s);
      });
    })(0);
  }
  var broken = false; // a data file did not arrive, such as when the reader leaves the page while it loads
  function report(failed) {
    if (!failed.length) return;
    broken = true;
    var note = el('div', { 'class': 'feedback bad' }, 'These data files did not load: ' + failed.map(function (f) { return '<code>' + esc(f) + '</code>'; }).join(', ') + '. Keep the whole <code>site</code> folder together.');
    var m = document.querySelector('main'); if (m) m.insertBefore(note, m.firstChild);
  }
  function kinds(list) { var F = window.DATA_FILES || {}; return list.reduce(function (a, k) { return a.concat(F[k] || []); }, []); }
  function ready(fn, opts) {
    opts = opts || {};
    function go() {
      if (!window.DATA_FILES) { report(['data/files.js']); indexRoles(); fn(R); return; }
      var need = opts.need || [];
      fetchFiles(kinds(['base'].concat(need, opts.gloss && !opts.more && need.indexOf('terms') < 0 ? ['terms'] : [])), function () {
        // A page can ask twice. The second one waits too, until the role and what other devices changed are known.
        if (indexed === true) { more(); return; }
        if (indexed) { indexed.push(more); return; }
        indexed = [more];
        function on() { var w = indexed; indexed = true; indexRoles(); flush(); w.forEach(function (f) { f(); }); }
        // What other devices changed is here before the page draws.
        if (served()) fetchFiles(['sync.js'], function () { if (window.Sync) window.Sync.start(on); else on(); }); else on();
      });
      function more() { fetchFiles(opts.more ? opts.more(R) || [] : [], finish); }
      function finish() {
        if (opts.gloss) {
          // Term cards for this role first, then terms of other roles on this role's topics.
          var all = window.GLOSSARY || [];
          window.GLOSSARY_ALL = all;
          window.GLOSSARY = role === 'all' || opts.more ? all : all.filter(function (g) { return inRole(g); }).concat(all.filter(function (g) { return isRelated(g); }));
          var g = document.createElement('script');
          g.src = 'gloss.js';
          g.onload = function () { fn(R); };
          g.onerror = function () { fn(R); };
          document.head.appendChild(g);
        } else fn(R);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
  var indexed = false;

  // ------------------------------------------------------------ the sheet: details over the page, one at a time
  // sheet({ title, sub, html, foot, inside }): inside is the element whose clicks count for it too. Close, Escape or a tap beside it closes it. It returns the dialog. fill(html, foot) puts other
  // content in place while it is open.
  var open = null;
  function closeSheet() { var d = open; open = null; if (d) { if (d.open) d.close(); d.remove(); } }
  function sheet(x) {
    var d = document.createElement('dialog');
    closeSheet(); open = d;
    d.className = 'steps sheet'; d.setAttribute('aria-label', x.title);
    d.innerHTML = '<div class="head"><div><h2>' + esc(x.title) + '</h2>' + (x.sub ? '<p>' + esc(x.sub) + '</p>' : '') + '</div><button type="button" class="btn" data-close>Close</button></div><div class="in"></div><div class="foot"></div>';
    d.fill = function (html, foot) { d.querySelector('.in').innerHTML = html; d.querySelector('.foot').innerHTML = foot || ''; };
    d.fill(x.html || '<p class="muted">Loading.</p>', x.foot);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) leave(d, function () { if (open === d) closeSheet(); }); });
    d.addEventListener('close', function () { if (open === d) closeSheet(); });
    (x.inside || document.body).appendChild(d);
    grab(d, closeSheet);
    d.showModal();
    return d;
  }
  // On a phone a sheet comes from the bottom edge, and goes back there. calm: the reader asked for less motion, or the browser can't.
  function calm(d) { return !d.animate || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function low() { return !!window.matchMedia && window.matchMedia('(max-width: 34rem)').matches; }
  // leave(d, done): the way out of a sheet after a tap, the way it came. The page behind it can be used at once: what moves away is a
  // picture of the sheet. Escape and a tap on something inside are without it.
  function leave(d, done) {
    var r, g, at;
    if (calm(d) || !d.open) { done(); return; }
    r = d.getBoundingClientRect(); at = d.scrollTop; g = d.cloneNode(true);
    done();
    g.removeAttribute('open'); g.removeAttribute('aria-label'); g.inert = true; g.setAttribute('aria-hidden', 'true');
    [].forEach.call(g.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); });
    g.style.cssText = 'display:block;position:fixed;z-index:60;margin:0;pointer-events:none;transition:none;max-height:none;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    document.body.appendChild(g); g.scrollTop = at;
    g.animate(low() ? [{ transform: 'none' }, { transform: 'translateY(100%)' }] : [{ opacity: 1 }, { opacity: 0, transform: 'translateY(8px)' }], { duration: low() ? 200 : 120, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'forwards' }).onfinish = function () { g.remove(); };
  }
  // grab(d, done): a sheet on a phone follows the finger that pulls its head. Let go: it closes when the pull goes that way, or springs
  // back, with the speed of the finger, and can be caught again on its way.
  function grab(d, done) {
    var head = d.querySelector('.head'), y = 0, hold = null, frame = 0;
    if (!head || !window.PointerEvent || !window.requestAnimationFrame) return;
    function put(v) { y = Math.max(0, v); d.style.transform = y ? 'translateY(' + y + 'px)' : ''; }
    function spring(to, speed, end) {
      var from = y - to, w = 2 * Math.PI / 0.3, k = speed + w * from, t0 = 0;
      function step(t) {
        t0 = t0 || t; t = (t - t0) / 1000;
        var left = (from + k * t) * Math.exp(-w * t);
        if (Math.abs(left) < 0.5 && t > 0.05) { put(to); if (end) end(); return; }
        put(to + left); frame = window.requestAnimationFrame(step);
      }
      frame = window.requestAnimationFrame(step);
    }
    head.addEventListener('pointerdown', function (e) {
      if (!low() || !e.isPrimary || e.target.closest('button, a, input, select')) return;
      window.cancelAnimationFrame(frame); d.style.transition = 'none';
      hold = { at: e.clientY - y, was: [[e.timeStamp, e.clientY]] };
      head.setPointerCapture(e.pointerId);
    });
    head.addEventListener('pointermove', function (e) {
      if (!hold) return;
      put(e.clientY - hold.at);
      hold.was = hold.was.filter(function (p) { return e.timeStamp - p[0] < 100; }).concat([[e.timeStamp, e.clientY]]);
    });
    function drop(e) {
      if (!hold) return;
      var p = hold.was[0], ms = e.timeStamp - p[0], speed = ms > 0 && e.type === 'pointerup' ? (e.clientY - p[1]) / ms * 1000 : 0, h = d.offsetHeight, away = speed >= 0 && y + speed * 0.499 > h / 2;
      hold = null;
      if (calm(d)) { if (away) done(); else put(0); return; }
      spring(away ? h : 0, speed, away ? done : null);
    }
    head.addEventListener('pointerup', drop); head.addEventListener('pointercancel', drop);
  }
  // panel(tabs, label): what stands beside or under an answer, as tabs [key, name, html, number]. One tab alone is a heading with
  // its text. Nothing in it opens further. learn.html fills its panel itself, when a tab is chosen.
  function panel(tabs, label) {
    tabs = tabs.filter(function (t) { return t && t[2]; });
    return !tabs.length ? '' : '<aside class="extra" aria-label="' + esc(label) + '">' + (tabs.length === 1 ? '<h2>' + esc(tabs[0][1]) + '</h2><div>' + tabs[0][2] + '</div>'
      : '<div class="pick ' + (tabs.length > 4 ? 'more' : 'four') + '" role="group" aria-label="What to show">' + tabs.map(function (t, i) { return '<button type="button" data-pane="' + t[0] + '" aria-pressed="' + !i + '">' + esc(t[1]) + (t[3] ? ' <small>(' + t[3] + ')</small>' : '') + '</button>'; }).join('') + '</div>' +
        tabs.map(function (t, i) { return '<div data-of="' + t[0] + '"' + (i ? ' hidden' : '') + '>' + t[2] + '</div>'; }).join('')) + '</aside>';
  }
  // pane(box, key): shows one tab of a panel. false: the panel has no such tab.
  function pane(box, key) {
    var l = [].slice.call(box.querySelectorAll('[data-pane]'));
    if (!l.some(function (x) { return x.getAttribute('data-pane') === key; })) return false;
    l.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-pane') === key)); });
    [].forEach.call(box.querySelectorAll('[data-of]'), function (x) { x.hidden = x.getAttribute('data-of') !== key; });
    return true;
  }
  if (document.addEventListener) document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-pane]'), box = b && b.closest('.extra');
    if (box) pane(box, b.getAttribute('data-pane'));
  });
  // areas(box, { list: [{ id, name, side, html: function () }], at: id, first: id, on: function (id), ready: function (el) }): all areas as one
  // list. The topics of the chosen one stand beside it, or come in a sheet where there is no room (a phone).
  // one: the list has one column. label: the name as HTML. cls: a class for the row. at: chosen in the address. first: shown at the start, when the address has none.
  // A list that changes while it is open (edit.html) has more. head: a heading above the row. end: html beside its button, such as a switch.
  // foot(): the bar of the sheet. box.drawAreas(list, id) draws the rows and the chosen area again, in their place. id: another one to choose.
  function areas(box, c) {
    var now = '', d = null, side;
    function title(g) { return g.label || esc(g.name); }
    function rows() { return c.list.map(function (g) { return (g.head ? '<li class="hd"><h3>' + esc(g.head) + '</h3></li>' : '') + '<li' + (g.cls ? ' class="' + g.cls + '"' : '') + '><button type="button" data-area="' + esc(g.id) + '" aria-pressed="' + (g.id === now) + '"><span class="t"><b>' + title(g) + '</b></span><span class="m">' + esc(g.side) + '</span></button>' + (g.end || '') + '</li>'; }).join(''); }
    box.innerHTML = '<div class="areas2' + (c.one ? ' one' : '') + '"><ul class="rows2">' + rows() + '</ul><section class="pane" aria-live="polite"></section></div>';
    side = box.querySelector('.pane');
    function put(g) {
      var html = g.html();
      side.innerHTML = '<h2>' + title(g) + '</h2>' + html;
      if (c.ready) c.ready(side);
      return html;
    }
    function show(id, over) {
      var g = c.list.filter(function (x) { return x.id === id; })[0], html, mine;
      if (!g) return;
      now = id; html = put(g);
      [].forEach.call(box.querySelectorAll('[data-area]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-area') === id)); });
      if (!over || !window.getComputedStyle || window.getComputedStyle(side).display !== 'none') return;
      d = mine = sheet({ title: g.name, sub: g.side, html: html, foot: g.foot && g.foot() });
      if (c.ready) c.ready(d);
      d.addEventListener('close', function () { if (d === mine) d = null; if (c.on) c.on(''); });
    }
    box.drawAreas = function (list, id) {
      var g, y = id && id !== now ? 0 : side.scrollTop, sub;
      c.list = list; now = id || now;
      box.querySelector('.rows2').innerHTML = rows();
      g = c.list.filter(function (x) { return x.id === now; })[0];
      if (!g) return;
      put(g); side.scrollTop = y;
      if (!d) return;
      y = d.scrollTop; d.fill(g.html(), g.foot && g.foot()); d.scrollTop = y;
      sub = d.querySelector('.head p'); if (sub) sub.textContent = g.side;
      if (c.ready) c.ready(d);
    };
    // The same box can be filled again: it listens once, and shows what it has now.
    if (!box.showArea) box.addEventListener('click', function (e) { var b = e.target.closest('[data-area]'); if (b) box.showArea(b.getAttribute('data-area')); });
    box.showArea = function (id) { if (c.on) c.on(id); show(id, true); };
    var known = c.list.some(function (g) { return g.id === c.at; });
    show(known ? c.at : c.list.some(function (g) { return g.id === c.first; }) ? c.first : (c.list[0] || {}).id, known);
  }

  window.Prep = {
    sheet: sheet, closeSheet: closeSheet, grab: grab, leave: leave, get sheetNow() { return open; }, panel: panel, pane: pane, areas: areas,
    putList: putList, getList: getList, startRun: startRun, wrote: wrote, get run() { return run; }, get broken() { return broken; },
    awake: awake, ALL: ALL, many: many, setMany: setMany, onMany: onMany, manyRead: manyRead, manyField: manyField, manyWords: manyWords, manyMark: manyMark, manyLink: manyLink,
    load: load, save: save, update: update, esc: esc, fmt: fmt, shuffle: shuffle, el: el, copyText: copyText,
    today: today, mins: mins, fmtDur: fmtDur, table: table, exhibit: exhibit, params: params,
    get role() { return role; }, roleById: function (id) { return ROLE_BY[id] || null; },
    roleTopics: roleTopics, topicInfo: topicInfo, topicRank: topicRank,
    inRole: inRole, mine: mine, isRelated: isRelated, scope: scope, forRole: forRole, roleName: roleName, impOf: impOf, impRank: impRank, setAlsoRoles: setAlsoRoles,
    href: href, roleLinks: roleLinks, nav: nav, layer: layer, START: START, setHome: setHome, scopeBar: scopeBar,
    sourceLabel: sourceLabel, media: media, videoFor: videoFor, mount: mount,
    ready: ready, fetchFiles: fetchFiles, kinds: kinds, record: record, answers: answers
  };
})();
