// What the learner marks: window.Marks. Sentences that they highlight in an answer, and questions and topics that they call important.
// learn.html and mock.html show the marks in the answer, review.html lists them together with the missed questions.
// Each mark is one entry of the answer log (Prep.record, kind "mark"), so a mark made on the iPad is there on the laptop too:
//   { kind: 'mark', mode: 'text', id: 'network#t-dns', text: 'the words', before: 'the words before', on: true or false }
//   { kind: 'mark', mode: 'q' or 'topic', id, on }
// The last entry for the same thing counts. A highlight is found again by its words, so it survives a change of the page around it. When
// the words themselves were changed later, it is only in the list of review.html.
// Loaded after common.js and before ask.js, whose useLog() hands over the log.
(function () {
  'use strict';
  var P = window.Prep, MAX = 600, AHEAD = 30;
  var STAR = {}, TEXT = {}, ready = false; // STAR: "q:<ref>" -> time. TEXT: ref -> [{ text, before, at }], the oldest first
  function A() { return window.Ask; }
  function each(l, fn) { Array.prototype.forEach.call(l, fn); }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function squeeze(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  // ------------------------------------------------------------ the store
  function put(e) {
    var at = new Date(e.at).getTime(), ref, l;
    if (e.mode === 'topic') ref = e.id; else ref = A().refOf(e.id);
    if (e.mode !== 'text') { if (e.on) STAR[e.mode + ':' + ref] = at; else delete STAR[e.mode + ':' + ref]; return; }
    if (!e.text) return;
    l = (own(TEXT, ref) ? TEXT[ref] : []).filter(function (x) { return x.text !== e.text || x.before !== (e.before || ''); });
    if (e.on) l.push({ text: e.text, before: e.before || '', at: at });
    if (l.length) TEXT[ref] = l; else delete TEXT[ref];
  }
  function use(log) { STAR = {}; TEXT = {}; ready = true; (log || []).forEach(function (e) { if (e && e.kind === 'mark' && e.id) put(e); }); }
  function need() { if (!ready) use(P.load().log); }
  function save(e) { need(); e.kind = 'mark'; put(P.record(e)); }

  function starred(kind, ref) { need(); return own(STAR, kind + ':' + (kind === 'q' ? A().moved(ref) : ref)); }
  function star(kind, ref, on) { save({ mode: kind, id: kind === 'q' ? A().keyOf(A().moved(ref)) : ref, on: on }); }
  // The ones marked last come first.
  function stars(kind) {
    need();
    return Object.keys(STAR).filter(function (k) { return k.indexOf(kind + ':') === 0; }).sort(function (a, b) { return STAR[b] - STAR[a]; }).map(function (k) { return k.slice(kind.length + 1); });
  }
  function texts(ref) { need(); ref = A().moved(ref); return own(TEXT, ref) ? TEXT[ref].slice() : []; }
  // The questions that have a highlight, the one highlighted last first.
  function refs() { need(); function t(r) { return TEXT[r][TEXT[r].length - 1].at; } return Object.keys(TEXT).sort(function (a, b) { return t(b) - t(a); }); }
  function write(ref, x, on) { save({ mode: 'text', id: A().keyOf(A().moved(ref)), text: x.text, before: x.before, on: on }); }

  // ------------------------------------------------------------ places in a text
  // pieces(t, s, e): what is saved for the letters s to e of a text: at most MAX letters each, with the words before.
  function pieces(t, s, e) {
    var out = [], to;
    while (s < e) {
      while (t.charAt(s) === ' ') s++;
      to = Math.min(e, s + MAX);
      if (to < e && t.lastIndexOf(' ', to) > s) to = t.lastIndexOf(' ', to);
      if (t.slice(s, to).trim()) out.push({ text: t.slice(s, to).trim(), before: t.slice(Math.max(0, s - AHEAD), s) });
      s = to;
    }
    return out;
  }
  // find(list, x): where a highlight stands in these texts: [[text, start]]. With the same words before it when there is such a place,
  // else the first place that has the words.
  function find(list, x) {
    var hits = [], same;
    list.forEach(function (t, k) { for (var i = t.indexOf(x.text); i >= 0; i = t.indexOf(x.text, i + x.text.length)) hits.push([k, i]); });
    same = hits.filter(function (h) { return list[h[0]].slice(Math.max(0, h[1] - AHEAD), h[1]) === x.before; });
    return same.length ? same : hits.slice(0, 1);
  }
  // sentences(t): [[start, end]] of each sentence. "e.g. This" and "vs. That" are no end.
  function sentences(t) {
    var out = [], re = /[.!?]["')\]]*\s+(?=["'(\[]*[A-Z0-9])/g, from = 0, m;
    while ((m = re.exec(t))) {
      if (/(^|[\s(])(e\.g|i\.e|vs|etc|approx|no|Dr|Mr|Ms|St|[A-Z])$/.test(t.slice(from, m.index))) continue;
      out.push([from, m.index + m[0].replace(/\s+$/, '').length]); from = re.lastIndex;
    }
    if (from < t.length) out.push([from, t.length]);
    return out;
  }

  // ------------------------------------------------------------ the highlights in the page
  var BLOCK = 'p, li, td, th, dd, dt, figcaption, .ln, .a, .trap', OUT = 'summary, .from, .kind, .hint, .links, .again-say, .then .eyebrow, .trap > b, .name, .rows2, svg, button:not(.term)';
  function able() { return !!(document.createTreeWalker && window.getSelection && window.Range); }
  // The letters of a block, with one blank for each gap, and where each letter stands: { t, at: [[node, offset]] }.
  function letters(block) {
    var w = document.createTreeWalker(block, 4, null, false), t = '', at = [], n, i, c;
    while ((n = w.nextNode())) {
      if (n.parentNode.closest(BLOCK) !== block || n.parentNode.closest(OUT)) continue;
      for (i = 0; i < n.nodeValue.length; i++) {
        c = /\s/.test(n.nodeValue.charAt(i)) ? ' ' : n.nodeValue.charAt(i);
        if (c === ' ' && (!t || t.charAt(t.length - 1) === ' ')) continue;
        t += c; at.push([n, i]);
      }
    }
    if (t.charAt(t.length - 1) === ' ') { t = t.slice(0, -1); at.pop(); }
    return { t: t, at: at };
  }
  function blocks(root) { return Array.prototype.filter.call(root.querySelectorAll(BLOCK), function (b) { return !b.closest(OUT); }); }
  function wrap(L, s, e, tag, cls) {
    var runs = [], i, r, a;
    for (i = s; i < e; i++) { a = L.at[i]; r = runs[runs.length - 1]; if (r && r[0] === a[0]) r[2] = a[1] + 1; else runs.push([a[0], a[1], a[1] + 1]); }
    runs.forEach(function (x) {
      var n = x[0], m = document.createElement(tag);
      if (x[2] < n.nodeValue.length) n.splitText(x[2]);
      if (x[1]) n = n.splitText(x[1]);
      m.className = cls; n.parentNode.insertBefore(m, n); m.appendChild(n);
    });
  }
  // paint(root, ref): draws the highlights of a question into its answer. It can run again at any time.
  function paint(root, ref) {
    if (!root || !able()) return;
    each(root.querySelectorAll('mark.hl'), function (m) { var up = m.parentNode; while (m.firstChild) up.insertBefore(m.firstChild, m); up.removeChild(m); up.normalize(); });
    var l = texts(ref), bs, ts;
    if (!l.length) return;
    bs = blocks(root); ts = bs.map(function (b) { return letters(b).t; });
    l.forEach(function (x) { find(ts, x).forEach(function (h) { wrap(letters(bs[h[0]]), h[1], h[1] + x.text.length, 'mark', 'hl'); }); });
  }
  // lead(root): the first sentence of a long answer stands out, so that the answer itself comes first.
  function lead(root) {
    var p = able() && root.querySelector('.lead'), L = p && !root.querySelector('.kind') && letters(p), s = L ? sentences(L.t) : [];
    if (s.length > 2 && s[0][1] < 170) wrap(L, 0, s[0][1], 'span', 'first');
  }
  // The highlights of a question in one block: [{ x, s, e }].
  function inBlock(root, block, ref) {
    var bs = blocks(root), k = bs.indexOf(block), ts = bs.map(function (b) { return letters(b).t; }), out = [];
    texts(ref).forEach(function (x) { find(ts, x).forEach(function (h) { if (h[0] === k) out.push({ x: x, s: h[1], e: h[1] + x.text.length }); }); });
    return out;
  }
  function clear(ref, l) { l.forEach(function (y) { write(ref, y.x, false); }); }
  // Highlights the letters s to e of a block, together with the highlights that they touch.
  function add(root, block, ref, s, e) {
    var t = letters(block).t, old = inBlock(root, block, ref).filter(function (y) { return y.s < e && y.e > s; });
    if (old.some(function (y) { return y.s <= s && y.e >= e; })) return;
    old.forEach(function (y) { s = Math.min(s, y.s); e = Math.max(e, y.e); });
    clear(ref, old);
    pieces(t, s, e).forEach(function (x) { write(ref, x, true); });
  }
  // The selected words, as whole words, in each block: [{ b, s, e }].
  function selected(root, range) {
    var out = [];
    blocks(root).forEach(function (b) {
      if (!range.intersectsNode(b)) return;
      var L = letters(b), s = -1, e = -1;
      L.at.forEach(function (a, i) { if (range.comparePoint(a[0], a[1]) === 0 && range.comparePoint(a[0], a[1] + 1) === 0) { if (s < 0) s = i; e = i + 1; } });
      if (s < 0) return;
      while (L.t.charAt(s) === ' ' && s < e) s++;
      while (L.t.charAt(e - 1) === ' ' && e > s) e--;
      if (s >= e) return;
      while (s > 0 && /\w/.test(L.t.charAt(s)) && /\w/.test(L.t.charAt(s - 1))) s--;
      while (e < L.t.length && /\w/.test(L.t.charAt(e - 1)) && /\w/.test(L.t.charAt(e))) e++;
      out.push({ b: b, s: s, e: e });
    });
    return out;
  }
  // The sentence of a block at a point of the screen, or null.
  function sentenceAt(block, x, y) {
    var L = letters(block), all = sentences(L.t);
    if (block.classList.contains('ln')) all = [[0, L.t.length]];
    return all.filter(function (s) {
      if (!L.at[s[0]] || !L.at[s[1] - 1]) return false;
      var r = document.createRange(), a = L.at[s[0]], z = L.at[s[1] - 1];
      r.setStart(a[0], a[1]); r.setEnd(z[0], z[1] + 1);
      // The lines of a text have room between them. A tap there counts for the line next to it.
      return Array.prototype.some.call(r.getClientRects(), function (c) { return x >= c.left - 4 && x <= c.right + 4 && y >= c.top - 7 && y <= c.bottom + 7; });
    })[0] || null;
  }

  // ------------------------------------------------------------ the buttons
  var ICON = {
    star: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 2.6l2.3 4.7 5.2.8-3.8 3.6.9 5.2L10 14.4l-4.6 2.5.9-5.2L2.5 8.1l5.2-.8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    pen: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12.5 3.5l4 4-7.5 7.5H5v-4z"/><path d="M3.5 18h13"/></svg>'
  };
  var pen = false;
  function starButton(kind, ref, bare) {
    var on = starred(kind, ref);
    return '<button type="button" class="tool imp-on" data-star="' + kind + ':' + P.esc(ref) + '" aria-pressed="' + on + '"' + (bare ? ' aria-label="Important"' : '') + '>' + ICON.star + (bare ? '' : 'Important') + '</button>';
  }
  // The two buttons above an answer.
  function tools(ref) {
    return '<div class="tools" role="group" aria-label="My marks">' + starButton('q', ref) + '<button type="button" class="tool pen" data-pen aria-pressed="' + pen + '">' + ICON.pen + 'Highlight</button></div>' +
      '<p class="penhint"' + (pen ? '' : ' hidden') + '>Tap a sentence to highlight it. Tap it again to undo.</p>';
  }

  // ------------------------------------------------------------ a short message at the bottom
  var note = null, gone = 0;
  // toast(text, undo): undo, when given, is what its button does.
  function toast(text, undo) {
    if (!document.body || !document.body.appendChild) return;
    if (!note) { note = document.createElement('div'); note.className = 'toast'; note.setAttribute('role', 'status'); document.body.appendChild(note); }
    clearTimeout(gone);
    note.textContent = '';
    var s = document.createElement('span'), b;
    s.textContent = text; note.appendChild(s);
    if (undo) { b = document.createElement('button'); b.type = 'button'; b.textContent = 'Undo'; b.onclick = function () { hide(); undo(); }; note.appendChild(b); }
    void note.offsetWidth;
    note.classList.add('on');
    gone = setTimeout(hide, undo ? 5000 : 2400);
  }
  function hide() { clearTimeout(gone); if (note) note.classList.remove('on'); }

  // ------------------------------------------------------------ taps, keys and selected words
  // wire(box, ref): box is the page. ref() gives the question whose answer is open, or ''.
  function wire(box, ref) {
    var pop = null, act = null, timer = 0;
    function root() { return box.querySelector('.answer'); }
    function again() { paint(root(), ref()); }
    function close() { act = null; if (pop) pop.classList.remove('on'); }
    // The small button next to the words. Its press must not take the selection away before it is used.
    function offer(rect, word, fn) {
      if (!pop) {
        pop = document.createElement('button'); pop.type = 'button'; pop.className = 'hlpop'; document.body.appendChild(pop);
        pop.addEventListener('pointerdown', function (e) { e.preventDefault(); });
        pop.addEventListener('click', function (e) { var f = act; e.stopPropagation(); close(); if (f) f(); });
      }
      pop.textContent = word; act = fn;
      var w = pop.offsetWidth, h = pop.offsetHeight, room = document.querySelector('.dock') ? 84 : 8, y = rect.bottom + 14;
      // Under the words: the browser's own menu stands above them.
      if (y + h > window.innerHeight - room) y = Math.max(60, Math.min(rect.top - h - 14, window.innerHeight - room - h));
      pop.style.left = Math.max(8, Math.min(rect.left + rect.width / 2 - w / 2, window.innerWidth - w - 8)) + 'px';
      pop.style.top = y + 'px';
      pop.classList.add('on');
    }
    function choice() {
      var s = window.getSelection(), r = s && s.rangeCount && !s.isCollapsed ? s.getRangeAt(0) : null, a = root(), l;
      if (!r || !a || !ref() || !r.intersectsNode(a)) return null;
      l = selected(a, r);
      return l.length ? { l: l, rect: r.getBoundingClientRect() } : null;
    }
    function keep(c) {
      c.l.forEach(function (x) { add(root(), x.b, ref(), x.s, x.e); });
      window.getSelection().removeAllRanges();
      again();
    }
    function setPen(on) {
      pen = on; close();
      box.classList.toggle('penned', on);
      each(box.querySelectorAll('[data-pen]'), function (b) { b.setAttribute('aria-pressed', String(on)); });
      each(box.querySelectorAll('.penhint'), function (p) { p.hidden = !on; });
    }
    function flip(b) {
      var x = b.getAttribute('data-star'), i = x.indexOf(':'), on = !starred(x.slice(0, i), x.slice(i + 1));
      star(x.slice(0, i), x.slice(i + 1), on);
      b.setAttribute('aria-pressed', String(on));
      toast(on ? 'Important. It is in Review now.' : 'Not marked as important any more.');
    }
    function removeAt(m) {
      var b = m.closest(BLOCK), a = root(), c = m.getBoundingClientRect(), l, was;
      l = inBlock(a, b, ref()).filter(function (y) {
        var L = letters(b), i; for (i = y.s; i < y.e; i++) if (m.contains(L.at[i][0])) return true; return false;
      });
      if (l.length) offer(c, 'Remove highlight', function () {
        was = ref(); clear(was, l); again();
        toast('Highlight removed.', function () { l.forEach(function (y) { write(was, y.x, true); }); again(); });
      });
    }
    box.addEventListener('click', function (e) {
      var s = e.target.closest('[data-star]'), p = e.target.closest('[data-pen]');
      if (s) { flip(s); return; }
      if (p) { setPen(!pen); }
    });
    if (!able()) return;
    // With the pen a tap on a sentence is a highlight, also on a word that has an explanation or a point to tick.
    box.addEventListener('click', function (e) {
      var a = root(), b, s, had, m;
      if (!a || !a.contains(e.target) || !ref() || e.target.closest(OUT)) return;
      if (!pen) { m = e.target.closest('mark.hl'); if (m && !e.target.closest('button, a, label') && window.getSelection().isCollapsed) removeAt(m); return; }
      b = e.target.closest(BLOCK);
      if (!b || !a.contains(b)) return;
      e.preventDefault(); e.stopPropagation();
      var c = choice();
      if (c) { keep(c); return; }
      s = sentenceAt(b, e.clientX, e.clientY);
      if (!s) return;
      had = inBlock(a, b, ref()).filter(function (y) { return y.s < s[1] && y.e > s[0]; });
      if (had.length) clear(ref(), had); else add(a, b, ref(), s[0], s[1]);
      again();
    }, true);
    document.addEventListener('selectionchange', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var c = choice();
        if (c) offer(c.rect, 'Highlight', function () { keep(c); }); else if (pop && pop.textContent === 'Highlight') close();
      }, 200);
    });
    document.addEventListener('pointerdown', function (e) { if (pop && e.target !== pop && pop.textContent !== 'Highlight') close(); });
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('popstate', close);
    document.addEventListener('keydown', function (e) {
      var t = e.target.closest ? e.target : document.body, b;
      if (e.key === 'Escape') { close(); if (pen) setPen(false); return; }
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !root() || t.closest('input:not([type=checkbox]), select, textarea, dialog, .gloss-pop, .site-search')) return;
      if (e.key === 'h') { var c = choice(); close(); if (c) keep(c); else setPen(!pen); }
      if (e.key === 'i') { b = box.querySelector('[data-star]'); if (b) flip(b); }
    });
    setPen(false);
  }

  // Every question to review: missed or due, then important ones and those of important topics, then the ones with a highlight.
  // o: only what belongs to this plan.
  function mine(o) {
    var seen = {}, out = [], Q = A();
    function take(l) { l.forEach(function (r) { r = Q.moved(r); if (!own(seen, r) && Q.topicOf(r) && !Q['case'](r)) { seen[r] = true; out.push(r); } }); }
    take(Q.missed()); take(Q.due()); take(stars('q'));
    stars('topic').forEach(function (id) { var t = Q.topic(id); if (t) take(t.core); });
    take(refs());
    return o ? out.filter(Q.within(o).has) : out;
  }

  window.Marks = { use: use, starred: starred, star: star, stars: stars, texts: texts, refs: refs, write: write, pieces: pieces, find: find, sentences: sentences,
    paint: paint, lead: lead, starButton: starButton, tools: tools, toast: toast, hush: hide, wire: wire, mine: mine };
})();
