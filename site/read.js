// The cheat sheet (read.html): what a plan needs to know, to read. It has no questions and no ratings.
//   read.html?card=<id> or job=<family>, with kind= and time=, or mix=<name>. Without a plan in the address: the plan opened last.
//   v=15, 60 or full: the length. c=<concept>: that concept in full, over the list. tab=custom: the tab Customize.
// concepts.js decides what stands on a sheet. This file draws it, with functions from data to HTML (window.ReadPage) that
// tests/concepts-test.js runs without a browser, and handles the taps. It saves under state.read:
//   v      the length
//   mine   the reader's changes, for each plan (as in Concepts.sheet)
//   open   the parts that are open: "net", an area, "full-tcp", a topic in Full, and "my-net" and "my-topic-tcp" in the tab Customize
//   y      how far down the reader was, for each plan and length
// The last two stay on this device (SKIP in sync.js).
(function () {
  'use strict';
  var TABLES = [['facts', 'Facts to remember'], ['commands', 'Commands'], ['pairs', 'Don\'t confuse']];
  // How fast the sheet is read: 2,500 words in 15 minutes.
  var PACE = 2500 / 15;
  function P() { return window.Prep; }
  function SP() { return window.StudyPlan; }
  function A() { return window.Ask; }
  function C() { return window.Concepts; }
  function esc(s) { return P().esc(s); }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  // The name of a concept is the only bold text of an entry.
  function text(s) { return P().fmt(String(s).replace(/\*\*/g, '')); }
  function plain(html) { return String(html).replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&\w+;|&#\d+;/g, ' '); }
  function many(n, one) { return n + ' ' + one + (n === 1 ? '' : 's'); }

  // What the functions below need: the plan o, the length v, the reader's changes and the sheet that they give.
  function context(o, v, mine) { return { o: o, v: v, mine: mine || {}, parts: (mine || {}).parts, sheet: C().sheet(o, mine) }; }
  function address(ctx, extra) {
    var q = SP().ctx(ctx.o).slice(1) + '&v=' + ctx.v.id;
    Object.keys(extra || {}).forEach(function (k) { q += '&' + k + '=' + encodeURIComponent(extra[k]); });
    return P().href('read.html', q);
  }
  function versionOf(id) { return C().VERSIONS.filter(function (v) { return v.id === id; })[0] || null; }
  function last() { return C().VERSIONS[C().VERSIONS.length - 1]; }
  function shown(t, v) { return t.concepts.filter(function (c) { return C().shows(v.id, c.from); }); }
  function idsOf(a, v) { return Array.prototype.concat.apply([], a.topics.map(function (t) { return shown(t, v).map(function (c) { return c.id; }); })); }
  function rowsOf(a, v) { return a.rows.filter(function (x) { return C().shows(v.id, x.from); }); }

  // The button of a closed part: its name, and how much is in it. attr says what it is ("data-area"), id which one, and inner is the id of the
  // element that it opens.
  function fold(attr, id, name, amount, open, inner) {
    return '<button type="button" ' + attr + '="' + esc(id) + '" aria-expanded="' + !!open + '" aria-controls="' + esc(inner) + '">' + esc(name) + '<span>' + amount + '</span></button>';
  }
  function closable(key, id, name, amount, open, html) {
    return '<section class="area' + (open ? ' open' : '') + '"><h2>' + fold('data-area', key, name, amount, open, id) + '</h2><div class="in" id="' + esc(id) + '">' + html + '</div></section>';
  }

  // ------------------------------------------------------------ one concept
  // say: explains each short form once, for all that is drawn with it (C().speller).
  function pieces(p, say) { return p.pieces.map(function (x) { return '<span data-from="' + esc(x.from) + '">' + text(say(x.text)) + '</span>'; }).join(' '); }
  function lines(x, labels, say) {
    return x.parts.filter(function (p) { return p.pieces; }).map(function (p) { return '<p class="pt">' + (labels ? '<span class="k">' + text(p.name) + ':</span> ' : '') + pieces(p, say) + '</p>'; }).join('');
  }
  // "Must know": the tag of the version that a concept starts in.
  function tag(from) { return ' <span class="lv' + (from === C().VERSIONS[0].id ? ' top' : '') + '">' + versionOf(from).tag + '</span>'; }
  // The long form of a name, unless the text starts with it: "TTL. Time to live: a limit attached to data".
  function named(x, link) {
    var p = (x.parts || []).filter(function (y) { return y.pieces; })[0], twice = p && x.full && p.pieces[0].text.replace(/\*/g, '').toLowerCase().indexOf(x.full.toLowerCase()) === 0;
    return link + (x.full && !twice ? ' <span class="fn">' + text(x.full) + '</span>' : '');
  }
  // In 15 and 60 min: the name, which opens the concept in full, and short lines.
  function entry(c, ctx, say) {
    var x = C().card(c.id, ctx.v.id, ctx.parts), labels = x.parts.length > 1;
    return '<li class="c" id="c-' + esc(c.id) + '"><p class="ch"><span>' + named(x, '<a class="cn" href="' + esc(address(ctx, { c: c.id })) + '" data-c="' + esc(c.id) + '">' + text(x.name) + '</a>') + '</span>' + (ctx.v !== C().VERSIONS[0] ? tag(c.from) : '') + '</p>' + lines(x, labels, say) + '</li>';
  }
  // In full: the same lines, then the checked texts with their charts, tables, faults and commands, the smaller words and the sources.
  // seen: the texts that stand on the page already, each with the concept that shows it.
  function whole(id, ctx, seen, say) {
    var x = C().card(id, last().id, ctx.parts), done = {}, sources = [], html = lines(x, true, say = say || C().speller(C().areaOf(id), [id]));
    x.parts.forEach(function (p) { (p.pieces || []).forEach(function (y) { done[y.from] = true; }); });
    x.parts.forEach(function (p) {
      if (p.id === 'texts') p.list.forEach(function (ref) {
        var t, name = text(C().title(ref));
        if (own(seen, ref) && seen[ref] !== id) { html += '<p class="see">See also: <a href="' + esc(address(ctx, { c: seen[ref] })) + '" data-c="' + esc(seen[ref]) + '">' + name + '</a></p>'; return; }
        seen[ref] = id;
        t = A().read(ref, C().rest(ref, done));
        if (!t) return;
        html += '<div class="txt" data-from="' + esc(ref) + '"><h5>' + name + '</h5>' + A().q(ref, null).chart + t.html.replace(/<(\/?)h[34]\b/g, '<$1h6') + '</div>';
        t.sources.forEach(function (s) { if (!sources.some(function (y) { return y.u === s.u; })) sources.push(s); });
      });
      if (p.id === 'also') html += '<div class="also"><h5>' + p.name + '</h5><dl>' + p.list.map(function (w) {
        var g = C().word(w), s = C().card(w, C().VERSIONS[0].id);
        return g ? '<div data-from="' + esc(w) + '.short"><dt>' + named(s, text(s.name)) + '</dt><dd>' + pieces(s.parts[0], say) + '</dd></div>' : '';
      }).join('') + '</dl></div>';
    });
    return html + (sources.length ? '<details class="fold src"><summary>Sources</summary>' + A().sourceList(sources) + '</details>' : '');
  }

  // ------------------------------------------------------------ the list
  function questions(t) { return '<a class="pq" href="' + esc(A().href.learn({ topic: t.id })) + '">Practice questions</a>'; }
  function tables(a, ctx, say) {
    return TABLES.map(function (T) {
      var l = rowsOf(a, ctx.v).filter(function (x) { return x.table === T[0]; });
      return l.length ? '<div class="tb ' + T[0] + '"><h3>' + esc(T[1]) + '</h3><table><tbody>' + l.map(function (x) {
        var y = C().cells(x);
        return '<tr data-from="' + esc(x.source.join(' ')) + '"><th scope="row">' + text(y[0]) + '</th><td>' + text(say(y[1])) + '</td></tr>';
      }).join('') + '</tbody></table></div>' : '';
    }).join('');
  }
  function inside(a, ctx) {
    var say = C().speller(a.id, idsOf(a, ctx.v));
    return a.topics.map(function (t) {
      var l = shown(t, ctx.v);
      return l.length ? '<div class="topic" id="t-' + esc(t.id) + '"><h3>' + esc(t.name) + ' ' + questions(t) + '</h3><ul class="cs">' + l.map(function (c) { return entry(c, ctx, say); }).join('') + '</ul></div>' : '';
    }).join('') + tables(a, ctx, say);
  }
  // In Full, a topic is a closed part too. Its concepts are drawn when it opens (topic()).
  function closed(a, ctx) {
    return a.topics.map(function (t) {
      return '<div class="topic" id="t-' + esc(t.id) + '"><h3>' + fold('data-topic', t.id, t.name, many(t.concepts.length, 'concept'), false, 'tin-' + t.id) + '</h3><div class="tin" id="tin-' + esc(t.id) + '"></div></div>';
    }).join('') + tables(a, ctx, C().speller(a.id, idsOf(a, ctx.v)));
  }
  // The concepts of one topic in full. seen as in whole().
  function topic(t, ctx, seen) {
    var ids = t.concepts.map(function (c) { return c.id; }), say = C().speller(C().areaOf(ids[0]), ids);
    return t.concepts.map(function (c) { var x = C().card(c.id, last().id); return '<article class="full" id="c-' + esc(c.id) + '"><h4>' + named(x, text(x.name)) + tag(c.from) + '</h4>' + whole(c.id, ctx, seen, say) + '</article>'; }).join('') + '<p>' + questions(t) + '</p>';
  }
  // open: { key: true } for the parts that are open.
  function list(ctx, open) {
    return ctx.sheet.areas.filter(function (a) { return idsOf(a, ctx.v).length; }).map(function (a) {
      return closable(a.id, 'in-' + a.id, a.name, many(idsOf(a, ctx.v).length, 'concept'), open && open[a.id], ctx.v.words ? inside(a, ctx) : closed(a, ctx));
    }).join('');
  }
  // "Must know only: 21 concepts, about 5 minutes."
  function sum(ctx, html) {
    var n = ctx.sheet.areas.reduce(function (n, a) { return n + idsOf(a, ctx.v).length; }, 0), tags = C().VERSIONS.filter(function (v) { return C().shows(ctx.v.id, v.id); }).map(function (v) { return v.tag; }), end = tags.pop();
    return (!ctx.v.words ? 'Everything' : tags.length ? tags.join(', ') + ' and ' + end : end + ' only') + ': ' + many(n, 'concept') + (ctx.v.words ? ', about ' + many(Math.max(1, Math.round(C().count(plain(html)) / PACE)), 'minute') : ', one area at a time') + '.';
  }
  function planName(o) { return o.mix || SP().name(o).replace(/,[^,]*$/, ''); }
  function group(name, items, now, key) {
    return '<div class="pick" role="group" aria-label="' + name + '">' + items.map(function (x) { return '<button type="button" data-' + key + '="' + x[0] + '" aria-pressed="' + (x[0] === now) + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  // Print is for a sheet with a word limit. In Full, a topic has no text before it opens, and all of them would be a book.
  function head(ctx, tab) {
    return '<div class="head"><h1>Cheat sheet</h1>' + (tab === 'read' && ctx.v.words ? '<button type="button" class="btn ghost" data-print>Print</button>' : '') + '</div><p class="one-line">' + esc(planName(ctx.o)) + '</p>' +
      group('View', [['read', 'Read'], ['custom', 'Customize']], tab, 'tab').replace('class="pick"', 'class="pick tabs"');
  }

  // ------------------------------------------------------------ the tab Customize
  function changes(mine) { return Object.keys(mine).reduce(function (n, k) { return n + Object.keys(mine[k]).length; }, 0); }
  function select(attr, id, name, items, now) {
    return '<select ' + attr + '="' + esc(id) + '" aria-label="' + esc(name.replace(/`/g, '')) + '">' + items.map(function (x) { return '<option value="' + x[0] + '"' + (String(x[0]) === String(now) ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>';
  }
  function custom(ctx, open) {
    var n = changes(ctx.mine), parts = ctx.parts || {}, all = C().VERSIONS;
    return '<p class="note">The sheet follows your plan by itself (Auto). Change only what you want to change.</p>' +
      '<p class="reset"' + (n ? '' : ' hidden') + '>' + many(n, 'change') + '. <button type="button" class="btn ghost" data-reset>Back to automatic</button></p>' +
      '<h2 class="ct">What each length shows</h2><ul class="set">' + C().PARTS.filter(function (p) { return !p.list && p.id !== 'what'; }).map(function (p) {
        return '<li><span>' + p.name + '</span>' + select('data-part', p.id, p.name, all.map(function (v) { return [v.id, v.words ? 'From ' + v.name : v.name + ' only']; }), parts[p.id] || p.from) + '</li>';
      }).join('') + '</ul><h2 class="ct">Topics and concepts</h2><p class="note">Asked: how often interview reports for this job and round name a topic.</p>' + C().choices(ctx.o, ctx.mine).map(function (g) {
        var key = 'my-' + g.id, on = g.topics.filter(function (t) { return t.on; }).length;
        return closable(key, key, g.name, on + ' of ' + many(g.topics.length, 'topic'), open[key], g.topics.map(function (t) {
          var keep = 'my-topic-' + t.id;
          return '<div class="tp"><label><input type="checkbox" data-on="' + esc(t.id) + '"' + (t.on ? ' checked' : '') + '><b>' + esc(t.name) + '</b> <small>' + (t.auto ? (t.n ? 'asked ' + many(t.n, 'time') : 'in your plan') : 'not in your plan') + '</small></label>' +
            (t.on ? '<details class="fold" data-keep="' + esc(keep) + '"' + (open[keep] ? ' open' : '') + '><summary>' + many(t.concepts.length, 'concept') + '</summary><ul class="set">' + t.concepts.map(function (c) {
              return '<li><span>' + text(c.name) + '</span>' + select('data-pin', c.id, c.name, [['', 'Auto: ' + versionOf(c.from).tag]].concat(all.map(function (v) { return [v.id, v.tag]; }), [['hide', 'Hide']]), c.pin) + '</li>';
            }).join('') + '</ul></details>' : '') + '</div>';
        }).join(''));
      }).join('');
  }

  // ------------------------------------------------------------ the page
  // listY and tapped: how far down the list was, and which concept was tapped in it.
  var box, ctx, seen = {}, tab = 'read', listY = 0, tapped = '';
  function saved() { var r = P().load().read; return r && typeof r === 'object' ? r : {}; }
  function keep(fn) { P().update(function (s) { s.read = s.read && typeof s.read === 'object' ? s.read : {}; fn(s.read); }); }
  function mineOf(o) { var m = (saved().mine || {})[SP().key(o)] || {}; return { topics: m.topics || {}, concepts: m.concepts || {}, parts: m.parts || {} }; }
  function opened() { return saved().open || {}; }
  function each(l, fn) { Array.prototype.forEach.call(l, fn); }
  function at() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  // How far down the reader was the last time, with this plan and this length or tab.
  function place() { return tab === 'custom' ? 'custom' : ctx.v.id; }
  function depth() { return ((saved().y || {})[SP().key(ctx.o)] || {})[place()] || 0; }
  function param(k) { return new URLSearchParams(window.location.search).get(k); }
  // Loads the texts that these concepts and rows show, then goes on.
  function load(ids, rows, v, then) { A().load(C().needs(ids, rows, v, ctx.parts), then, { src: false }); }
  // The page itself never moves the reader: it goes back to where it was.
  function goTo(y) { window.scrollTo(0, y || 0); }
  function put(el, html) { el.innerHTML = html; A().fix(el); P().mount(el); }

  // The list, or the tab Customize. then: what to do once it stands.
  function draw(then) {
    var body = box.querySelector('[data-body]');
    box.querySelector('[data-head]').innerHTML = head(ctx, tab);
    if (tab === 'custom') { body.innerHTML = custom(ctx, opened()); if (then) then(); return; }
    var ids = [], rows = [];
    ctx.sheet.areas.forEach(function (a) { if (ctx.v.words) ids = ids.concat(idsOf(a, ctx.v)); rows = rows.concat(rowsOf(a, ctx.v)); });
    load(ids, rows, ctx.v.id, function () {
      var open = opened(), html = list(ctx, open);
      seen = {};
      body.innerHTML = group('Length', C().VERSIONS.map(function (v) { return [v.id, v.name]; }), ctx.v.id, 'v') + (html ? '<p class="one-line sum">' + sum(ctx, html) + (ctx.sheet.areas.length > 1 && ctx.v.words ? ' <button type="button" class="linkish" data-all>Open all</button>' : '') + '</p>' + html
        : '<div class="nextup"><h2>No cheat sheet for this round yet</h2><p>You can add topics by hand under Customize.</p></div>');
      A().fix(body);
      box.classList.toggle('long', !ctx.v.words); box.setAttribute('data-len', ctx.v.id);
      if (ctx.v.words) { if (then) then(); return; }
      // Full: the topics that were open, one after the other.
      var l = [];
      each(body.querySelectorAll('[data-topic]'), function (b) { if (open['full-' + b.getAttribute('data-topic')]) l.push(b); });
      (function next() { var b = l.shift(); if (b) show(b, true, next); else if (then) then(); })();
    });
  }
  function topicOf(id) { var t = null; ctx.sheet.areas.forEach(function (a) { a.topics.forEach(function (x) { if (x.id === id) t = x; }); }); return t; }
  // Opens or closes a topic in Full.
  function show(b, on, then) {
    var id = b.getAttribute('data-topic'), el = document.getElementById('tin-' + id), t = topicOf(id);
    b.setAttribute('aria-expanded', String(on));
    b.closest('.topic').classList.toggle('open', on);
    if (!on || el.firstChild) { if (then) then(); return; }
    el.innerHTML = '<p class="muted">Loading.</p>';
    load(t.concepts.map(function (c) { return c.id; }), [], last().id, function () { put(el, topic(t, ctx, seen)); if (then) then(); });
  }
  // One concept in full, over the list. The list stays in the page, so that Back finds it as it was.
  function concept(id) {
    var el = box.querySelector('[data-one]'), x = C().card(id, last().id), t = null, a = null, from = last().id;
    ctx.sheet.areas.forEach(function (g) { g.topics.forEach(function (y) { y.concepts.forEach(function (c) { if (c.id === id) { a = g; t = y; from = c.from; } }); }); });
    box.classList.toggle('single', true);
    el.innerHTML = '<p class="stepline"><a class="back" href="' + esc(address(ctx)) + '" data-back>Cheat sheet</a></p><p class="muted">Loading.</p>';
    goTo(0);
    load([id], [], last().id, function () {
      if (param('c') !== id) return;
      document.title = plain(text(x.name)).trim() + ', Cheat sheet';
      put(el, '<p class="stepline"><a class="back" href="' + esc(address(ctx)) + '" data-back>Cheat sheet</a></p><article class="full"><h1 tabindex="-1">' + named(x, text(x.name)) + '</h1><p class="one-line">' + (t ? esc(a.name + ', ' + t.name) + tag(from) : '') + '</p>' + whole(id, ctx, {}) + (t ? '<p>' + questions(t) + '</p>' : '') + '</article>');
      el.querySelector('h1').focus({ preventScroll: true });
    });
  }
  // The page that the address names. The search and the pop-ups of the site use the history too, so this may find the page as it should be.
  function route() {
    var id = param('c'), el = box.querySelector('[data-one]');
    if (id && (C().word(id) || own(window.CONCEPTS.cards, id))) { if (box.getAttribute('data-c') !== id) { box.setAttribute('data-c', id); concept(id); } return; }
    if (!box.hasAttribute('data-c')) return;
    box.removeAttribute('data-c');
    box.classList.remove('single'); el.innerHTML = ''; document.title = 'Cheat sheet';
    goTo(listY);
    // The focus goes back to the name that was tapped.
    el = tapped && box.querySelector('[data-list] a[data-c="' + tapped + '"]');
    if (el) el.focus({ preventScroll: true });
  }
  function renew() { ctx = context(ctx.o, ctx.v, mineOf(ctx.o)); }
  // After a change in the tab Customize: the same place, with the new state, and the focus where it was. A concept of two topics stands there
  // twice, so its number among those of the same name counts too.
  function again(t) {
    var y = at(), key = ['data-on', 'data-pin', 'data-part'].filter(function (k) { return t.hasAttribute(k); })[0], same = key && '[' + key + '="' + t.getAttribute(key) + '"]', i = key ? Array.prototype.indexOf.call(box.querySelectorAll(same), t) : 0;
    renew(); draw(function () { var el = key && box.querySelectorAll(same)[i]; goTo(y); if (el) el.focus({ preventScroll: true }); });
  }
  function setMine(kind, id, value, auto) {
    keep(function (r) {
      var k = SP().key(ctx.o), m;
      r.mine = r.mine || {}; r.mine[k] = r.mine[k] || {}; m = r.mine[k][kind] = r.mine[k][kind] || {};
      if (auto) delete m[id]; else m[id] = value;
    });
  }
  function stay() { if (!box.hasAttribute('data-c')) keep(function (r) { var k = SP().key(ctx.o); r.y = r.y || {}; r.y[k] = r.y[k] || {}; r.y[k][place()] = Math.round(at()); }); }
  function openAt(id, on) { keep(function (r) { r.open = r.open || {}; r.open[id] = on; }); }

  function click(e) {
    var t = e.target.closest ? e.target.closest('a[data-c], a[data-back], button') : null, id, on, y;
    if (!t || (t.tagName === 'A' && (e.metaKey || e.ctrlKey || e.shiftKey || e.button))) return;
    if (t.hasAttribute('data-c')) {
      e.preventDefault(); id = t.getAttribute('data-c');
      if (!box.hasAttribute('data-c')) { stay(); listY = at(); tapped = id; }
      window.history.pushState({ read: true }, '', address(ctx, { c: id })); route();
    } else if (t.hasAttribute('data-back')) {
      e.preventDefault();
      // A concept that was opened by its own address has no list behind it.
      if ((window.history.state || {}).read) window.history.back();
      else { window.history.replaceState(null, '', address(ctx)); route(); }
    } else if (t.hasAttribute('data-print')) window.print();
    else if (t.hasAttribute('data-v')) {
      stay(); id = t.getAttribute('data-v'); keep(function (r) { r.v = id; });
      ctx.v = versionOf(id); window.history.replaceState(null, '', address(ctx));
      draw(function () { var b = box.querySelector('[data-v="' + id + '"]'); if (b) b.focus({ preventScroll: true }); });
    } else if (t.hasAttribute('data-tab')) {
      stay(); tab = t.getAttribute('data-tab'); renew();
      window.history.replaceState(null, '', address(ctx, tab === 'custom' ? { tab: tab } : {}));
      draw(function () { var b = box.querySelector('[data-tab="' + tab + '"]'); goTo(depth()); if (b) b.focus({ preventScroll: true }); });
    } else if (t.hasAttribute('data-area')) {
      on = t.getAttribute('aria-expanded') !== 'true'; y = t.getBoundingClientRect().top;
      // Full shows one area at a time.
      if (on && tab === 'read' && !ctx.v.words) each(box.querySelectorAll('.area.open [data-area]'), function (b) { toggle(b, false); });
      toggle(t, on);
      window.scrollBy(0, t.getBoundingClientRect().top - y);
    } else if (t.hasAttribute('data-topic')) {
      on = t.getAttribute('aria-expanded') !== 'true';
      openAt('full-' + t.getAttribute('data-topic'), on); show(t, on);
    } else if (t.hasAttribute('data-all')) each(box.querySelectorAll('.area:not(.open) [data-area]'), function (b) { toggle(b, true); });
    else if (t.hasAttribute('data-reset')) { keep(function (r) { if (r.mine) delete r.mine[SP().key(ctx.o)]; }); again(t); }
  }
  function toggle(b, on) { b.setAttribute('aria-expanded', String(on)); b.closest('.area').classList.toggle('open', on); openAt(b.getAttribute('data-area'), on); }
  function change(e) {
    var t = e.target, id, x;
    if (t.hasAttribute('data-on')) {
      id = t.getAttribute('data-on'); x = null;
      C().choices(ctx.o, null).forEach(function (g) { g.topics.forEach(function (y) { if (y.id === id) x = y; }); });
      setMine('topics', id, t.checked, x && x.auto === t.checked);
    } else if (t.hasAttribute('data-pin')) setMine('concepts', t.getAttribute('data-pin'), t.value, t.value === '');
    else if (t.hasAttribute('data-part')) { id = t.getAttribute('data-part'); setMine('parts', id, t.value, C().PARTS.some(function (p) { return p.id === id && p.from === t.value; })); }
    else return;
    again(t);
  }
  function none() { return '<h1>Cheat sheet</h1><div class="nextup"><h2>Which interview is it?</h2><p>Choose the job and the round first. Then this page shows what you need to know for it.</p><a class="btn big" href="' + esc(P().href('index.html')) + '">Choose an interview</a></div>'; }
  function start() {
    A().ready(function () {
      var o = SP().here() || SP().recent();
      box = document.getElementById('main');
      P().nav('read.html');
      if (!o) { box.innerHTML = none(); return; }
      P().fetchFiles(SP().cardFiles(o), function () {
        var r = saved(), wait = 0;
        tab = param('tab') === 'custom' ? 'custom' : 'read';
        ctx = context(o, versionOf(param('v')) || versionOf(r.v) || C().VERSIONS[0], mineOf(o));
        if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
        box.innerHTML = '<div data-list><div data-head></div><div data-body><p class="muted">Loading.</p></div></div><div data-one></div>';
        box.addEventListener('click', click); box.addEventListener('change', change);
        box.addEventListener('toggle', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-keep'); if (k) openAt(k, e.target.open); }, true);
        window.addEventListener('popstate', route);
        window.addEventListener('pagehide', stay);
        window.addEventListener('scroll', function () { clearTimeout(wait); wait = setTimeout(stay, 250); }, { passive: true });
        draw(function () { listY = depth(); goTo(listY); route(); });
      });
    }, { need: ['terms', 'concepts'], more: function () { return ['concepts.js']; } });
  }

  window.ReadPage = { start: start, context: context, list: list, whole: whole, versionOf: versionOf };
})();
