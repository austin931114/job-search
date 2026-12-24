// Where am I, on every page that asks something: "Question 2 of 5" with the way back and forward, one segment for each question, and a
// menu of all questions, to jump to any of them. In a practice with several parts (Practice.startFlow) the line and the menu show the
// parts too, so the reader sees the whole set. Used by learn.html, mock.html, listen.js, quiz.html, case.html and scenarios.html.
//   Steps.html(where)      the control for the .stepline of a page: where is the text, such as "Question 2 of 5"
//   Steps.segs(states)     the line under it. states: '', 'on' (got it), 'again' (not yet), 'done' (no result yet), 'now'
//   Steps.use({ at, items, go, one })   after each screen. items: [{ text (HTML), state, note, had, extra, topic (its name) }], go(i) shows an item. Steps.use(null) on
//                          a screen without questions
(function () {
  'use strict';
  var P = window.Prep, opened = false, now = null, box = null, esc = P.esc;
  var NAME = { on: 'Got it', again: 'Not yet', done: 'Answered' };
  function flow() { return window.Practice.flowNow(); }
  function plural(n, one) { return n + ' ' + one + (n === 1 ? '' : 's'); }
  // had: whether it was answered in this practice, for a page whose states also come from earlier days (learn.html).
  // extra: a question that comes once more. It is in the menu, and not in the count.
  function counted(l) { return l.filter(function (x) { return !x.extra; }); }
  function answered(l) { return counted(l).filter(function (x) { return x.had === undefined ? x.state : x.had; }).length; }
  // One part alone needs no list of parts.
  function parted() { var x = flow(); return x && (x.f.steps.length > 1 || x.f.set) ? x : null; }

  function html(where) {
    return '<span class="jump"><button type="button" data-step="-1" aria-label="The one before"></button><button type="button" data-step="menu" aria-haspopup="dialog"><span class="where">' + where + '</span></button><button type="button" data-step="1" aria-label="The next one"></button></span>';
  }
  function segs(states) {
    var x = parted(), line = '<span class="segs" aria-hidden="true">' + states.map(function (s) { return '<i' + (s ? ' class="' + s + '"' : '') + '></i>'; }).join('') + '</span>';
    if (!x) return line;
    return '<span class="track" aria-hidden="true">' + x.f.steps.map(function (s, i) { return i === x.i ? line : '<b' + (window.Practice.partDone(x.f, i) ? ' class="on"' : '') + '></b>'; }).join('') + '</span>';
  }
  function use(c) {
    var x = flow(), n, p;
    now = c;
    close();
    if (!c) return;
    c.of = counted(c.items).length;
    [].forEach.call(document.querySelectorAll('[data-step="-1"], [data-step="1"]'), function (b) { var i = c.at + Number(b.getAttribute('data-step')); b.disabled = i < 0 || i >= c.items.length; });
    // How far this part is, and when it was used last, for the menu of the other parts and for the plan.
    if (!x) return;
    n = answered(c.items); p = (x.f.got || {})[x.i];
    if (!p || p[0] !== n || p[1] !== c.of || x.f.last !== x.i || !opened) P.update(function (s) { var f = s.flows && s.flows[x.id]; if (f) { (f.got = f.got || {})[x.i] = [n, c.of]; f.last = x.i; f.u = Date.now(); } });
    opened = true;
  }

  // ------------------------------------------------------------ the menu
  function parts(x) {
    return '<h3>Parts</h3><ol class="parts">' + x.f.steps.map(function (s, i) {
      var done = window.Practice.partDone(x.f, i), g = (x.f.got || {})[i], here = i === x.i;
      return '<li><a href="' + esc(s.href) + '"' + (here ? ' aria-current="step"' : '') + '><b>' + esc(s.name) + '</b><span>' + (done ? 'Done' : g && g[0] ? g[0] + ' of ' + g[1] : here ? 'Now' : esc(s.line.replace(/\.$/, ''))) + '</span></a></li>';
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
      }).join('') + '</ol>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'), i;
      if (e.target === box || (b && b.hasAttribute('data-close'))) { close(); return; }
      if (!b || !b.hasAttribute('data-jump')) return;
      i = Number(b.getAttribute('data-jump')); close();
      if (i !== now.at) now.go(i);
    });
    box.addEventListener('close', function () { close(); });
    box.showModal();
    var at = box.querySelector('[data-jump="' + now.at + '"]');
    if (at && at.scrollIntoView) at.scrollIntoView({ block: 'center' });
  }
  function close() { var b = box; box = null; if (!b) return; if (b.open) b.close(); b.remove(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-step]'), k = b && b.getAttribute('data-step'), i;
    if (!b || !now || b.disabled) return;
    if (k === 'menu') { menu(); return; }
    i = now.at + Number(k);
    if (i >= 0 && i < now.items.length) now.go(i);
  });

  // The next open item after i, or else the first open one before it, or -1. open(k): whether item k is still open.
  function nextOpen(n, i, open) {
    var k;
    for (k = i + 1; k < n; k++) if (open(k)) return k;
    for (k = 0; k < i; k++) if (open(k)) return k;
    return -1;
  }
  window.Steps = { html: html, segs: segs, use: use, nextOpen: nextOpen };
})();
