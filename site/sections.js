// Draws the sections of the study guide (window.GUIDE, data/guide/*.js). guide.html shows all of a role's sections,
// subject.html only the ones that belong to a subject. A section holds its markup in html. The program manager's
// sections are data (blocks), drawn here.
(function () {
  'use strict';
  var P = window.Prep;
  function block(b) {
    // tier: more, less or skip, shown as a tag after the heading.
    var h = b.h ? '<h3>' + P.esc(b.h) + (b.tier ? ' ' + P.tierTag(b.tier) : '') + '</h3>' : '';
    if (b.p != null) return h + '<p>' + P.fmt(b.p) + '</p>';
    if (b.ul) return h + '<ul>' + b.ul.map(function (x) { return '<li>' + P.fmt(x) + '</li>'; }).join('') + '</ul>';
    if (b.ol) return h + '<ol>' + b.ol.map(function (x) { return '<li>' + P.fmt(x) + '</li>'; }).join('') + '</ol>';
    if (b.table) {
      var t = b.table;
      return h + '<div class="tw"><table>' + (t.head ? '<tr>' + t.head.map(function (x) { return '<th>' + P.fmt(x) + '</th>'; }).join('') + '</tr>' : '') +
        t.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + P.fmt(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
    }
    if (b.code != null) return h + '<pre class="exhibit">' + P.esc(b.code) + '</pre>';
    if (b.flow) return h + '<ol class="flow">' + b.flow.map(function (x) { return '<li><span>' + P.fmt(x) + '</span></li>'; }).join('') + '</ol>' + (b.cap ? '<p class="flow-cap">' + P.fmt(b.cap) + '</p>' : '');
    // A tip or a trap has no heading for its tier, so the tier goes on the box, where "Only More important" reads it.
    var imp = b.tier ? ' data-imp="' + P.esc(b.tier) + '"' : '';
    if (b.trap) return '<div class="callout trap"' + imp + '><span class="label">' + P.esc(b.h || 'Common trap') + '</span><p>' + P.fmt(b.trap) + '</p></div>';
    if (b.tip) return '<div class="callout tip"' + imp + '><span class="label">' + P.esc(b.h || 'Tip') + '</span><p>' + P.fmt(b.tip) + '</p></div>';
    return '';
  }
  // Questions on a topic, counted as the quiz will show them: this role's, or every role's for another role's section.
  function nQuestions(topic, other) {
    return (window.QUESTIONS || []).filter(function (q) { return q.t === topic && (other || !P.R || P.inRole(q)); }).length;
  }
  function quizHref(topic, other) {
    return P.href('quiz.html', 'topics=' + topic + '&count=all&start=1' + (other ? '&scope=all' : ''));
  }
  function blocksBody(g, topic, other) {
    var nq = nQuestions(topic, other);
    return '<div class="card">' + (g.summary && g.summary.length ? '<div class="callout"><span class="label">In one minute</span><ul>' +
        g.summary.map(function (s) { return '<li>' + P.fmt(s) + '</li>'; }).join('') + '</ul></div>' : '') +
      (g.blocks || []).map(block).join('') + '</div>' +
      ((g.check && g.check.length) || nq ? '<div class="card recall"><h3>Check yourself</h3><p class="muted small">Answer out loud first, then open the answer.</p>' +
        (g.check || []).map(function (c) { return '<details><summary>' + P.fmt(c.q) + '</summary><p class="ans">' + P.fmt(c.a) + '</p></details>'; }).join('') +
        (nq ? '<div class="row" style="margin-top:0.9rem"><a class="btn primary" href="' + P.esc(quizHref(topic, other)) + '">Quiz me on this (' + nq + ' questions) <span class="arrow" aria-hidden="true">→</span></a></div>' : '') +
        '</div>' : '') +
      (Array.isArray(g.sources) && g.sources.length ? '<div class="card learn"><h3 class="part-title">Sources</h3><ul class="refs">' + g.sources.map(function (s) {
        return '<li><a href="' + P.esc(s.url) + '" target="_blank" rel="noopener"><span class="rt">' + P.esc(s.title) + '</span><span class="rs">' + P.esc(P.sourceLabel(s.url)) + '</span>' + (s.why ? '<span class="rw">' + P.esc(s.why) + '</span>' : '') + '</a></li>';
      }).join('') + '</ul></div>' : '');
  }
  // The text of a section, without its title. other: it belongs to another role than the current one.
  function body(g, topic, other) { return g.blocks ? blocksBody(g, topic, other) : (g.html || ''); }
  // Plain links inside another role's section open the quiz or the exercises with every role's items.
  function widenLinks(root) {
    Array.prototype.forEach.call(root.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href');
      if (!/^(quiz|scenarios)\.html/.test(h) || /[?&]scope=/.test(h)) return;
      var at = h.indexOf('#'), hash = at >= 0 ? h.slice(at) : '', base = at >= 0 ? h.slice(0, at) : h;
      a.setAttribute('href', base + (base.indexOf('?') >= 0 ? '&' : '?') + 'scope=all' + hash);
    });
  }
  // After the sections are on the page: the number of questions on each quiz button (data-qbtn), links that keep the role,
  // diagrams and videos. A part with data-other belongs to another role.
  function finish(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-qbtn]'), function (a) {
      var n = nQuestions(a.getAttribute('data-qbtn'), !!a.closest('[data-other]'));
      if (n) a.firstChild.textContent = a.firstChild.textContent.replace(/ $/, '') + ' (' + n + ' questions) ';
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-other]'), widenLinks);
    P.roleLinks(root);
    P.mount(root);
    // Hide learning cards that have no videos or reading.
    Array.prototype.forEach.call(root.querySelectorAll('.learn'), function (c) { if (!c.children.length) c.classList.add('hidden'); });
    // "Only More important" hides what carries another tag (data-imp). In a study guide section the tag is a span in the heading
    // of a topic: a card with only that topic is tagged whole, and in a card with several topics the heading and what follows it,
    // up to the next heading. A part with a tag of its own (a tip or a follow-up chain) keeps it.
    Array.prototype.forEach.call(root.querySelectorAll('h3 > .tier-less, h3 > .tier-skip'), function (t) {
      var h = t.parentNode, c = h.parentNode, imp = t.classList.contains('tier-skip') ? 'skip' : 'less';
      if (h.closest('[data-imp]')) return;
      if (c.classList.contains('card') && c.firstElementChild === h && c.querySelectorAll('h3').length === 1 && !c.querySelector('[data-imp="more"]')) { c.setAttribute('data-imp', imp); return; }
      for (var x = h; x && (x === h || !/^H[1-3]$/.test(x.tagName)); x = x.nextElementSibling) if (!x.hasAttribute('data-imp')) x.setAttribute('data-imp', imp);
    });
  }
  window.Sections = { body: body, finish: finish };
})();
