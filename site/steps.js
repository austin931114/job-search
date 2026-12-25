// Where am I, on every page that asks something: "Question 2 of 5", which opens a list of all questions, and a row of numbers, to jump to
// any of them. In a practice with several parts (Practice.startFlow) the parts are tabs above the
// numbers, so the reader sees the whole set. Used by learn.html, mock.html, listen.js, quiz.html, case.html and scenarios.html. The cheat
// sheet of a set (read.js) has the parts too, and no questions.
//   Steps.html(where)      the control for the .stepline of a page: where is the text, such as "Question 2 of 5"
//   Steps.segs(states)     the line under it. states: '', 'on' (got it), 'again' (not yet), 'done' (no result yet), 'now'
//   Steps.use({ at, items, go, one })   after each screen. items: [{ text (HTML), state, note, had, extra, topic (its name) }], go(i) shows an item. Steps.use(null) on
//                          a screen without questions
//   Steps.open(el)         after a tap on "Show the answer": el, the answer, gets the screen, and the question stays above it
(function () {
  'use strict';
  var P = window.Prep, opened = false, now = null, box = null, esc = P.esc;
  var NAME = { on: 'Got it', again: 'Not yet', done: 'Answered' };
  function flow() { return window.Practice.flowNow(); }
  function plural(n, one) { return n + ' ' + one + (n === 1 ? '' : 's'); }
  // had: whether it was answered in this practice, for a page whose states also come from earlier days (learn.html).
  // extra: a question that comes once more. It is in the menu, and not in the count.
  function counted(l) { return l.filter(function (x) { return !x.extra; }); }
  function answered(l) { return counted(l).filter(function (x) { return x.state; }).length; }
  function given(l) { return counted(l).filter(function (x) { return x.had === undefined ? x.state : x.had; }).length; }
  // One part alone needs no list of parts.
  function parted() { var x = flow(); return x && (x.f.steps.length > 1 || x.f.set) ? x : null; }

  function html(where) {
    return '<button type="button" class="jump" data-step="menu" aria-haspopup="dialog"><span class="where">' + where + '</span></button>';
  }
  // The number of a question: a tap opens it. A green tick is Got it, orange is Not yet.
  function dot(s, i) { return '<button type="button" data-q="' + i + '"' + (s === 'now' ? ' aria-current="step"' : '') + ' aria-label="Number ' + (i + 1) + (NAME[s] ? ', ' + NAME[s] : '') + '"><i' + (s ? ' class="' + s + '"' : '') + '>' + (s === 'on' ? '\u2713' : i + 1) + '</i></button>'; }
  function segs(states) {
    var far, x = parted(), line = states.length < 2 ? '' : '<span class="segs" role="group" aria-label="All questions">' + states.map(dot).join('') + '</span>';
    return '<div class="track">' + (x && x.f.steps.length > 1 && (far = window.Practice.progress(x.f).parts) ? '<nav class="ptabs" aria-label="Parts">' + x.f.steps.map(function (s, i) {
      var g = far[i], done = g.done;
      return '<a href="' + esc(s.href) + '"' + (i === x.i ? ' aria-current="step"' : '') + '>' + esc(s.name) + (done ? ' <small class="ok">Done</small>' : g.n && i !== x.i ? ' <small>' + g.n + ' of ' + g.states.length + '</small>' : '') + '</a>';
    }).join('') + '</nav>' : '') + line + '</div>';
  }
  // The number and the part that are open are always in sight, also in a long row.
  function sight(sel) { var b = document.querySelector(sel), r = b && b.parentNode; if (r && r.scrollWidth > r.clientWidth) r.scrollLeft = b.offsetLeft - r.offsetLeft - (r.clientWidth - b.offsetWidth) / 2; }
  // Each question as one letter: g Got it, a Not yet, d answered, - open. Practice.progress draws it wherever this practice is shown.
  function letters(states) { return states.map(function (s) { return !s || s === 'now' ? '-' : { on: 'g', again: 'a' }[s] || 'd'; }).join(''); }
  // states: with use(null), how each question of the part went, so that the last answer counts too.
  function use(c, states) {
    var x = flow(), n, p, how;
    now = c;
    close();
    if (!c && x && states && states.length) {
      how = letters(states); p = (x.f.got || {})[x.i]; n = how.replace(/-/g, '').length;
      if (p && p[2] !== how) P.update(function (s) { var f = s.flows && s.flows[x.id]; if (f) f.got[x.i] = [n, states.length, how]; });
    }
    if (!c) return;
    c.of = counted(c.items).length;
    c.items.forEach(function (y, i) { var b = y.extra && !y.state && document.querySelector('.track [data-q="' + i + '"] i'); if (b) b.textContent = '\u21ba'; }); // it comes once more
    sight('.track [data-q="' + c.at + '"]'); sight('.ptabs [aria-current]');
    // How far this part is, and when it was used last, for the menu of the other parts and for the plan.
    if (!x) return;
    // n counts what was answered in this practice: with it, the practice is begun.
    n = given(c.items); p = (x.f.got || {})[x.i];
    how = letters(counted(c.items).map(function (y) { return y.state; }));
    if (!p || p[0] !== n || p[1] !== c.of || p[2] !== how || x.f.last !== x.i || !opened) P.update(function (s) { var f = s.flows && s.flows[x.id]; if (f) { (f.got = f.got || {})[x.i] = [n, c.of, how]; f.last = x.i; f.u = Date.now(); } });
    opened = true;
  }

  // ------------------------------------------------------------ the menu
  function parts(x) {
    var far = window.Practice.progress(x.f).parts;
    return '<h3>Parts</h3><ol class="parts">' + x.f.steps.map(function (s, i) {
      var g = far[i], done = g.done, here = i === x.i;
      return '<li><a href="' + esc(s.href) + '"' + (here ? ' aria-current="step"' : '') + '><b>' + esc(s.name) + '</b><span>' + (done ? 'Done' : g.n ? g.n + ' of ' + g.states.length : here ? 'Now' : esc(s.line.replace(/\.$/, ''))) + '</span></a></li>';
    }).join('') + '</ol>';
  }
  function menu() {
    if (!now) return;
    var x = parted(), one = now.one || 'question', n = answered(now.items), set = x && x.f.set, all = x && x.f.steps.length;
    close();
    box = document.createElement('dialog');
    box.className = 'steps';
    box.setAttribute('aria-label', 'All ' + one + 's');
    box.innerHTML = '<div class="head"><div><h2>' + (set ? 'Set ' + set.num : x ? 'This practice' : 'All ' + one + 's') + '</h2><p>' + (x ? x.f.steps.filter(function (s, i) { return window.Practice.partDone(x.f, i); }).length + ' of ' + plural(all, 'part') + ' done' : n + ' of ' + now.of + ' done') + '</p></div><button type="button" class="btn" data-close>Close</button></div>' +
      (x ? parts(x) + '<h3>' + esc(x.f.steps[x.i].name) + ': ' + n + ' of ' + now.of + ' done</h3>' : '') +
      '<ol class="all">' + now.items.map(function (y, i) {
        return '<li><button type="button" data-jump="' + i + '"' + (i === now.at ? ' aria-current="true"' : '') + '><i class="' + (y.state || '') + '">' + (i + 1) + '</i><span class="t"><span>' + y.text + '</span>' + (y.topic ? '<small>' + esc(y.topic) + '</small>' : '') + '</span><span class="m">' + (y.note || (y.state ? NAME[y.state] : i === now.at ? 'Now' : '')) + '</span></button></li>';
      }).join('') + '</ol>' + (set ? '<div class="foot">' + window.Practice.resetButton(x.f, x.id) + '</div>' : '');
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'), i;
      if (e.target === box || (b && b.hasAttribute('data-close'))) { if (window.Prep.leave) window.Prep.leave(box, close); else close(); return; }
      if (!b || !b.hasAttribute('data-jump')) return;
      i = Number(b.getAttribute('data-jump')); close();
      if (i !== now.at) now.go(i);
    });
    box.addEventListener('close', function () { close(); });
    if (window.Prep.grab) window.Prep.grab(box, close);
    box.showModal();
    var at = box.querySelector('[data-jump="' + now.at + '"]');
    if (at && at.scrollIntoView) at.scrollIntoView({ block: 'center' });
  }
  function close() { var b = box; box = null; if (!b) return; if (b.open) b.close(); b.remove(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-step], .track [data-q]'), i;
    if (!b || !now) return;
    if (b.hasAttribute('data-step')) { menu(); return; }
    i = Number(b.getAttribute('data-q'));
    if (i !== now.at && i < now.items.length) now.go(i);
  });

  // What a tap has opened gets the room: when it would begin near the middle of the screen or lower, its question goes to the top.
  function open(el) {
    var ask = document.querySelector('main h1'), bar = document.querySelector('.dock');
    if (ask && bar && el.getBoundingClientRect().top > bar.getBoundingClientRect().top * 0.45) ask.scrollIntoView({ block: 'start' });
  }

  // The next open item after i, or else the first open one before it, or -1. open(k): whether item k is still open.
  function nextOpen(n, i, open) {
    var k;
    for (k = i + 1; k < n; k++) if (open(k)) return k;
    for (k = 0; k < i; k++) if (open(k)) return k;
    return -1;
  }
  window.Steps = { html: html, segs: segs, use: use, open: open, nextOpen: nextOpen };
})();
