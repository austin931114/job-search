// Term refreshers. A term with a dotted underline opens a short explanation: what it is, an example,
// what it is often confused with, and what to remember for the test or interview. Tap or click opens it and
// keeps it open; on a computer, resting the pointer on a term opens it too. Esc, the close button, or a tap
// outside closes it. Ported from aws-support-prep/gloss.js. The terms come from data/t/*.js: common.js sets
// window.GLOSSARY to the role's terms then related terms (these are underlined), and window.GLOSSARY_ALL to
// every term (a "Related" link may open any of them). A merged card shows its main wording only.
(function () {
  // In Node (check-data.js) there is no page: then this file only gives marks(), below.
  var PAGE = typeof window === 'object' ? window : {}, P = PAGE.Prep || null;
  var LIST = PAGE.GLOSSARY || [];
  var ALL = {};
  (PAGE.GLOSSARY_ALL || LIST).forEach(function (g) { if (!ALL[g.id]) ALL[g.id] = g; });
  function get(id) { return BY[id] || ALL[id]; }
  function inRole(g) { return !P || P.inRole(g); }
  // PATS are the spellings found in prose. CODE_PATS are the terms marked code: true, such as the commands `top`
  // and `free`, which are only terms inside code; in prose they are ordinary words. rxFor() builds the patterns.
  // CASED holds the spellings of terms marked cased: true, which match only with the capital letter as written: "Glue" the
  // AWS service, not "glue code". The other spellings also match with their first letter in the other case.
  var BY = {}, LOOK = {}, PATS = [], CODE_PATS = [], CASED = {}, RXT = {}, SHARED = null;
  // Text inside these is never marked: links and buttons cannot hold a second control, and headings stay plain.
  var SKIP = 'a,button,label,summary,h1,h2,h3,h4,script,style,textarea,select,option,svg,.term,.tier,.tag,[data-nogloss]';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function norm(s) { return s.toLowerCase().replace(/\s+/g, ' '); }

  // One pattern for every way a term is written. Longer phrases come first, so "security group" wins over "group".
  // A spelling can belong to several terms, such as "sort key" in DynamoDB and in Redshift; pick() chooses by topic.
  function add(k, id) {
    var l = LOOK[k] || (LOOK[k] = []);
    if (l.indexOf(id) < 0) l.push(id);
  }
  // The ways a card's term is written. An empty spelling would match everywhere, without end, and freeze the page, so it is
  // left out. (check-data.js reports it.) The card's own name counts too when it differs from a spelling only in capital
  // letters, a hyphen or a plural s: a card with "opentelemetry" also marks "OpenTelemetry". Any other name stays out, because
  // the author left it out on purpose: "Process" is an ordinary word, so that card marks only "hung process" and the like.
  function same(m) { return norm(String(m).replace(/-/g, ' ')).replace(/s$/, ''); }
  function spellings(g) {
    var out = (g.match && g.match.length ? g.match : [g.term]).filter(function (m) { return /\S/.test(m || ''); }), known = out.map(same);
    [g.term, g.full].forEach(function (n) { if (n && known.indexOf(same(n)) >= 0 && out.indexOf(n) < 0) out.push(n); });
    return out;
  }
  function build() {
    var have = {};
    LIST.forEach(function (g) {
      if (BY[g.id]) return;
      BY[g.id] = g;
      spellings(g).forEach(function (m) {
        var k = norm(m);
        add(k, g.id); add(k + 's', g.id); add(k + 'es', g.id);
        if (!have[k]) { have[k] = true; (g.code ? CODE_PATS : PATS).push(m); }
        if (g.cased) CASED[m] = true;
      });
    });
  }
  // The patterns for one topic hold only the spellings that stand for a term there. Otherwise a phrase that is
  // a term only in another topic, such as big data's local "exit code 137", would win the match in Linux text,
  // underline nothing, and hide the shorter term inside it ("exit code").
  // A spelling that stands for a term in every topic goes in one shared set of patterns, built once; each topic
  // adds a small set of its own local spellings. A full set for each of 58 topics ran out of memory on the all-roles guide.
  function always(m) { return LOOK[norm(m)].some(function (id) { return !BY[id].local; }); }
  function rxFor(topic) {
    var key = topic || '', r = RXT[key];
    if (r) return r;
    if (!SHARED) { var sp = PATS.filter(always); SHARED = { prose: pattern(sp), code: pattern(sp.concat(CODE_PATS.filter(always))) }; }
    var here = function (m) { return !always(m) && pick(m, key) !== null; }, p = PATS.filter(here);
    var prose = SHARED.prose.concat(pattern(p)), code = SHARED.code.concat(pattern(p.concat(CODE_PATS.filter(here))));
    return (RXT[key] = { prose: prose.length ? prose : null, code: code.length ? code : null });
  }
  // V8 runs a pattern longer than about 20,000 characters in a slow interpreter, so pattern() returns a list of
  // parts of at most MAX characters.
  var MAX = 12000;
  function pattern(pats) {
    if (!pats.length) return [];
    pats = pats.slice().sort(function (a, b) { return b.length - a.length; });
    var alts = pats.map(function (m) {
      var p = m.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&').replace(/\s+/g, '\\s+');
      // A lowercase term may start a sentence: match "security group" and "Security group". A term marked cased does not.
      var c = m.charAt(0);
      if (!CASED[m] && c.toLowerCase() !== c.toUpperCase() && m !== m.toUpperCase()) p = '[' + c.toLowerCase() + c.toUpperCase() + ']' + p.slice(1);
      return p;
    });
    var parts = [], cur = [], size = 0;
    alts.forEach(function (a) {
      if (cur.length && size + a.length > MAX) { parts.push(cur); cur = []; size = 0; }
      cur.push(a); size += a.length + 1;
    });
    parts.push(cur);
    // Whole words only: a letter, digit, underscore, or hyphen on either side means it is part of a longer word.
    return parts.map(function (p) { return new RegExp('(^|[^A-Za-z0-9_-])((?:' + p.join('|') + ')(?:e?s)?)(?![A-Za-z0-9_-])', 'g'); });
  }
  // Calls fn(m) for each match in text, as one pattern of all parts would find them: the leftmost match, then the
  // longest, then the one in the earlier part, which holds the longer spellings.
  function each(rxs, text, fn) {
    var at = 0, next = [], m;
    function find() {
      var best = null;
      for (var k = 0; k < rxs.length; k++) {
        if (!next[k] || next[k].index < at) { rxs[k].lastIndex = at; next[k] = rxs[k].exec(text) || { index: Infinity }; }
        var x = next[k];
        if (x.index !== Infinity && (!best || x.index < best.index || (x.index === best.index && x[2].length > best[2].length))) best = x;
      }
      return best;
    }
    while ((m = find())) { at = m.index + (m[0].length || 1); fn(m); }
  }
  // marks(g, text): is a spelling of this card in the text? check-data.js asks it whether a card marks its own name.
  function marks(g, text) {
    var hit = false;
    if (g.cased) spellings(g).forEach(function (m) { CASED[m] = true; });
    each(pattern(spellings(g)), text, function () { hit = true; });
    return hit;
  }
  // The letters right before and right after a word, such as a quote and a full stop. room: how long it may get together with them.
  function along(before, word, after, room) {
    var a = /\S*$/.exec(before)[0], b = /^\S*/.exec(after)[0];
    return a.length + word.length + b.length > room ? ['', ''] : [a, b];
  }
  if (typeof window !== 'object') { module.exports = { marks: marks, along: along }; return; }

  function termButton(id, text) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'term';
    b.setAttribute('data-g', id);
    b.setAttribute('aria-expanded', 'false');
    b.textContent = text;
    return b;
  }

  // The term a spelling stands for, when several cards share it: the card of the role being studied first,
  // then the card whose topics include the topic being read, then the first one written. An entry marked
  // local, such as "recall" in machine learning, stays plain outside its own topics.
  function onTopic(g, topic) { return !!topic && (g.topic === topic || (g.topics || []).indexOf(topic) >= 0); }
  function pick(w, topic) {
    var l = LOOK[norm(w)];
    if (!l) return null;
    var best = null, score = -1;
    for (var i = 0; i < l.length; i++) {
      var g = BY[l[i]], here = onTopic(g, topic);
      if (g.local && !here) continue;
      var s = (inRole(g) ? 2 : 0) + (here ? 1 : 0);
      if (s > score) { best = l[i]; score = s; }
    }
    return best;
  }

  // Wrap terms in one text node. With once set, a term already in `seen` stays plain.
  function wrap(node, seen, once, topic) {
    var r = rxFor(topic), rx = node.parentNode.closest('code') ? r.code : r.prose;
    if (!rx) return;
    var text = node.nodeValue, last = 0, frag = null;
    each(rx, text, function (m) {
      var word = m[2], start = m.index + m[1].length, id = pick(word, topic);
      if (!id || (once && seen[id])) return;
      // "UDP 500" and "1,500" are not HTTP status codes.
      if (/^\d{3}$/.test(word) && /(\d,|\b(UDP|TCP|ports?) )$/.test(text.slice(0, start))) return;
      seen[id] = true;
      frag = frag || document.createDocumentFragment();
      frag.appendChild(document.createTextNode(text.slice(last, start)));
      frag.appendChild(termButton(id, word));
      last = start + word.length;
    });
    if (frag) {
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    }
  }

  // Mark the terms inside root. Pass the returned object as opts.seen to share "already marked" across calls.
  // opts.topic (for example 'databases') decides between terms that share a spelling; by default it comes
  // from the nearest data-topic attribute.
  function topicOf(el) {
    var t = el && el.closest && el.closest('[data-topic]');
    return t ? t.getAttribute('data-topic') : '';
  }
  function mark(root, opts) {
    opts = opts || {};
    var seen = opts.seen || {};
    if (!root || !LIST.length) return seen;
    var topic = opts.topic || topicOf(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), nodes = [], n;
    while ((n = walker.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      var p = n.parentNode;
      if (p && p.closest && p.closest(SKIP)) continue;
      nodes.push(n);
    }
    nodes.forEach(function (t) { wrap(t, seen, opts.once !== false, topic); });
    return seen;
  }

  // The words in the answer to a question of ask.js. ref: the question, whose file or section names the topic. seen: as in mark.
  function words(root, ref, seen) {
    var x = String(ref || '').split('#'), s = x[1] ? (window.INTERVIEW || {})[x[0]] : (window.GUIDE || []).filter(function (g) { return g.id === x[0]; })[0];
    mark(root, { seen: seen, topic: !s ? '' : x[1] ? s.topic : (s.topics || [''])[0] });
    [].forEach.call(root.querySelectorAll('button.term'), keep);
  }
  // A word with an explanation is a button, and a line may end right before or after it. So it takes its punctuation along.
  function keep(b) {
    var x = b.nextSibling, y = b.previousSibling, more = along(y && y.nodeType === 3 ? y.nodeValue : '', b.textContent, x && x.nodeType === 3 ? x.nodeValue : '', b.closest('td') ? 12 : 30), span;
    if (!more[0] && !more[1] || b.parentNode.className === 'nowrap') return;
    span = document.createElement('span'); span.className = 'nowrap'; b.parentNode.insertBefore(span, b);
    if (more[0]) { y.nodeValue = y.nodeValue.slice(0, -more[0].length); span.appendChild(document.createTextNode(more[0])); }
    span.appendChild(b);
    if (more[1]) { x.nodeValue = x.nodeValue.slice(more[1].length); span.appendChild(document.createTextNode(more[1])); }
  }

  // The terms used in a piece of text, in order, each once. Text between backticks counts as code.
  function found(text, topic) {
    var ids = [], r = rxFor(topic);
    if (!r.code || !text) return ids;
    String(text).split('`').forEach(function (part, i) {
      var rx = i % 2 ? r.code : r.prose;
      if (!rx) return;
      each(rx, part, function (m) {
        var id = pick(m[2], topic);
        if (id && ids.indexOf(id) < 0) ids.push(id);
      });
    });
    return ids;
  }

  // A row of term buttons, for text that cannot hold buttons itself, such as quiz answers.
  function chips(ids, label) {
    var box = document.createElement('div');
    box.className = 'term-chips';
    if (!ids.length) return box;
    if (label) box.innerHTML = '<span class="label">' + esc(label) + '</span>';
    ids.forEach(function (id) {
      if (!get(id)) return;
      var b = termButton(id, get(id).term);
      b.className = 'term-chip';
      box.appendChild(b);
    });
    return box;
  }

  // ---------- the explanation ----------
  var pop = null, cur = null, tShow = 0, tHide = 0, tGone = 0;

  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.className = 'gloss-pop';
    pop.id = 'glossPop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-labelledby', 'glossPopTitle');
    pop.tabIndex = -1;
    pop.hidden = true;
    document.body.appendChild(pop);
    // show() redraws the popup, which detaches the button just tapped. stopPropagation keeps the page's own
    // click handler from reading that detached button as a tap outside, or as a new term to open.
    pop.addEventListener('click', function (e) {
      var rel = e.target.closest('[data-g]');
      if (rel) { e.preventDefault(); e.stopPropagation(); show(rel.getAttribute('data-g')); pop.focus({ preventScroll: true }); return; }
      if (e.target.closest('.gp-reveal') && cur) {
        e.stopPropagation();
        var rid = cur.id;
        delete held[rid];
        if (onReveal) onReveal(rid);
        show(rid); pop.focus({ preventScroll: true }); return;
      }
      if (e.target.closest('.gp-close')) close(true);
    });
    pop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(true); return; }
      if (e.key !== 'Tab') return;
      // Tabbing past either end returns to the term, so the page order continues from there.
      var f = pop.querySelectorAll('button, a[href]'), first = f[0], lastEl = f[f.length - 1];
      if ((e.shiftKey && (document.activeElement === first || document.activeElement === pop)) ||
          (!e.shiftKey && document.activeElement === lastEl)) { e.preventDefault(); close(true); }
    });
    pop.addEventListener('mouseenter', function () { clearTimeout(tHide); });
    pop.addEventListener('mouseleave', function () { if (cur && !cur.pinned) hideSoon(); });
    return pop;
  }

  function line(label, text, cls) {
    return text ? '<p' + (cls ? ' class="' + cls + '"' : '') + '><span class="gp-k">' + label + '</span> ' + fmt(text) + '</p>' : '';
  }
  // Brief mode, for a quiz question not yet answered: only the name and the definition. The example, the
  // look-alike and the test tip could give the answer away, so they wait until after the answer. A term the
  // question itself asks about is held back whole, since its definition is the answer (see Gloss.hold).
  // Lean, for a quick review and a mock interview: what it means, one more sentence, and the words beside it. The rest is one tap away.
  var brief = false, lean = false, newTab = false, held = {}, onReveal = null;
  function sentence(s) { return (/^.+?[.!?](?=\s+["A-Z`]|$)/.exec(s) || [s])[0]; }
  // The link to the full list keeps the role; a card from another role opens the list with that card in view.
  function allHref(g) {
    var page = 'terms.html#g-' + g.id;
    if (!P) return page;
    var extra = inRole(g) ? '' : (P.isRelated(g) ? 'scope=related' : 'scope=all');
    return P.href(page, extra);
  }
  function show(id) {
    var g = get(id);
    if (!g || !cur) return;
    cur.id = id;
    var hold = brief && held[id];
    var rel = (g.see || []).filter(function (r) { return get(r) && r !== id; });
    var all = brief ? '' : '<a class="gp-all" href="' + esc(allHref(g)) + '"' +
      (newTab ? ' target="_blank" rel="noopener">All terms (new tab)' : lean ? '>More about this word' : '>All terms') + '</a>';
    pop.innerHTML =
      '<div class="gp-head"><p class="gp-title" id="glossPopTitle"><b>' + esc(g.term) + '</b>' +
      (g.full && !hold ? '<span>' + esc(g.full) + '</span>' : '') +
      (g.zh && !hold ? '<span class="gp-zh" lang="zh-Hans">' + esc(g.zh) + (g.py ? ' <i lang="en">' + esc(g.py) + '</i>' : '') + '</span>' : '') + '</p>' +
      '<button type="button" class="gp-close" aria-label="Close">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>' +
      '<div class="gp-body">' +
      (hold ? '<p class="gp-later">The question asks about this term, so its definition would give the answer away. Try the question first.</p>' +
        '<button type="button" class="gp-reveal">Show it anyway (counts as a guess)</button>' :
      '<p class="gp-short">' + fmt(g.short) + '</p>' +
      (brief ? '<p class="gp-later">The example and the interview tip show after you answer.</p>' :
        (g.more ? '<p>' + fmt(lean ? sentence(g.more) : g.more) + '</p>' : '') +
        (lean ? '' : line('Example', g.ex) +
        line('Not the same as', g.vs) +
        line('For the interview', g.test, 'gp-test')) +
        (rel.length ? '<p class="gp-see" role="group" aria-label="Related words">' + (lean ? '' : '<span class="gp-k">Related</span> ') + rel.map(function (r) {
          return '<button type="button" class="term-chip" data-g="' + esc(r) + '">' + esc(get(r).term) + '</button>';
        }).join('') + (lean ? all : '') + '</p>' : ''))) +
      '</div>' + (lean && rel.length ? '' : all);
    place();
  }

  // Below the term when it fits, otherwise above. Phones get a sheet at the bottom of the screen instead.
  function place() {
    var a = cur && cur.anchor;
    if (!a) return;
    var sheet = window.matchMedia && matchMedia('(max-width: 37.5rem)').matches;
    pop.classList.toggle('sheet', sheet);
    if (sheet) { pop.style.left = ''; pop.style.top = ''; pop.style.transformOrigin = ''; pop.style.maxHeight = ''; return; }
    // The word itself, without the room around it for a finger.
    var b = a.getBoundingClientRect(), pad = parseFloat(getComputedStyle(a).paddingTop) || 0, r = { top: b.top + pad, bottom: b.bottom - pad, left: b.left, width: b.width };
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var head = document.querySelector('header.top'), headBottom = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    var gap = 8, edge = 12, roomBelow = vh - r.bottom - gap - edge, roomAbove = r.top - gap - edge - headBottom;
    pop.style.maxHeight = '';
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    // Below when it fits, else above when it fits, else on the roomier side, scrolling inside.
    var below = ph <= roomBelow || (ph > roomAbove && roomBelow >= roomAbove);
    var room = below ? roomBelow : roomAbove;
    if (ph > room) { pop.style.maxHeight = Math.max(160, room) + 'px'; ph = pop.offsetHeight; }
    var top = below ? r.bottom + gap : r.top - gap - ph;
    var left = Math.min(Math.max(edge, r.left + r.width / 2 - pw / 2), vw - edge - pw);
    pop.style.left = Math.round(left + window.pageXOffset) + 'px';
    pop.style.top = Math.round(top + window.pageYOffset) + 'px';
    // Grow from the term, so the explanation visibly belongs to it.
    pop.style.transformOrigin = Math.round(r.left + r.width / 2 - left) + 'px ' + (below ? '0' : '100%');
  }

  function setExpanded(el, on) { if (el && el.setAttribute) el.setAttribute('aria-expanded', on ? 'true' : 'false'); }

  // how: 'hover' previews and closes when the pointer leaves; 'tap' and 'key' keep it open.
  function open(id, anchor, how) {
    if (!get(id)) return;
    ensurePop();
    clearTimeout(tShow); clearTimeout(tHide); clearTimeout(tGone);
    if (cur && cur.anchor !== anchor) setExpanded(cur.anchor, false);
    cur = { id: id, anchor: anchor, pinned: how !== 'hover' };
    pop.hidden = false;
    show(id);
    setExpanded(anchor, true);
    requestAnimationFrame(function () { if (cur) pop.classList.add('open'); });
    if (how !== 'hover') pop.focus({ preventScroll: true });
  }
  function close(restoreFocus) {
    if (!cur) return;
    var a = cur.anchor;
    cur = null;
    clearTimeout(tShow); clearTimeout(tHide);
    setExpanded(a, false);
    pop.classList.remove('open');
    tGone = setTimeout(function () { if (!cur) pop.hidden = true; }, 120);
    if (restoreFocus && a && document.body.contains(a)) a.focus({ preventScroll: true });
  }
  function hideSoon() { clearTimeout(tHide); tHide = setTimeout(function () { if (cur && !cur.pinned) close(false); }, 250); }

  function termAt(el) { return el && el.closest ? el.closest('button[data-g]') : null; }
  function outside(el) { return cur && pop && !pop.contains(el) && !termAt(el); }

  // Tap, click, Enter or Space on a term opens it and keeps it open. The same term again closes it;
  // another term replaces it in one tap.
  document.addEventListener('click', function (e) {
    var t = termAt(e.target);
    if (t && !(pop && pop.contains(t))) {
      e.preventDefault();
      if (cur && cur.anchor === t && cur.pinned) close(e.detail === 0);
      else open(t.getAttribute('data-g'), t, e.detail === 0 ? 'key' : 'tap');
      return;
    }
    if (outside(e.target)) close(false);
  });
  // iPad Safari does not send a click for a tap on plain text, so a tap outside is caught on pointerup.
  // A finger that scrolls ends in pointercancel instead, so scrolling leaves the explanation open.
  document.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse' && outside(e.target)) close(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) close(pop.contains(document.activeElement)); });

  // A mouse or trackpad resting on a term previews it. Touch never does: on a phone or tablet a tap opens it.
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var t = termAt(e.target);
    if (!t || (pop && pop.contains(t))) return;
    if (cur && cur.anchor === t) { clearTimeout(tHide); return; }
    if (cur && cur.pinned) return;
    clearTimeout(tShow);
    tShow = setTimeout(function () { open(t.getAttribute('data-g'), t, 'hover'); }, 350);
  });
  document.addEventListener('pointerout', function (e) {
    if (e.pointerType !== 'mouse') return;
    var t = termAt(e.target);
    if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return;
    clearTimeout(tShow);
    if (cur && cur.anchor === t && !cur.pinned) hideSoon();
  });
  window.addEventListener('resize', function () { if (cur) place(); });

  build();
  // Gloss.brief(true) while a quiz question waits for its answer. Gloss.newTab(true) on pages where leaving
  // would lose work in progress, such as a running quiz.
  function setBrief(on) { brief = !!on; if (cur) show(cur.id); }
  function setNewTab(on) { newTab = !!on; }
  function setLean(on) { lean = !!on; if (cur) show(cur.id); }
  // Gloss.hold(ids, fn) while a quiz question waits: the question asks about these terms, so in brief mode they
  // show no definition until the learner asks for it, and fn(id) then records the lookup as a guess.
  function setHold(ids, fn) {
    held = {};
    (ids || []).forEach(function (i) { held[i] = true; });
    onReveal = fn || null;
    if (cur) show(cur.id);
  }
  window.Gloss = { mark: mark, words: words, found: found, chips: chips, open: open, close: close, brief: setBrief, lean: setLean, newTab: setNewTab, hold: setHold, terms: BY, list: LIST };
})();
