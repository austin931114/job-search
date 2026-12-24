// Draws the sections of the study guide (window.GUIDE, data/guide/*.js) for ask.js, which makes one question from each.
//   byPart(section)  its blocks by the part of the answer that they give: short, points, who, followups, trap, deep, and other
//   body(section)    its summary, its blocks and its questions to answer out loud (check) as HTML
(function () {
  'use strict';
  var P = window.Prep;
  function block(b) {
    var h = b.h ? '<h3>' + P.esc(b.h) + '</h3>' : '';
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
    if (b.trap) return '<div class="callout trap"><span class="label">' + P.esc(b.h || 'Common trap') + '</span><p>' + P.fmt(b.trap) + '</p></div>';
    if (b.tip) return '<div class="callout tip"><span class="label">' + P.esc(b.h || 'Tip') + '</span><p>' + P.fmt(b.tip) + '</p></div>';
    return '';
  }
  function byPart(g) {
    var o = { short: [], points: [], who: [], followups: [], trap: [], deep: [], other: [] };
    (g.blocks || []).forEach(function (b) { (o[b.part] || o.other).push(b); });
    return o;
  }
  function body(g) {
    return '<div class="card">' + (g.summary && g.summary.length ? '<div class="callout"><span class="label">In one minute</span><ul>' + g.summary.map(function (s) { return '<li>' + P.fmt(s) + '</li>'; }).join('') + '</ul></div>' : '') +
      (g.blocks || []).map(block).join('') + '</div>' + (g.check && g.check.length ? '<div class="card recall"><h3>Check yourself</h3><p class="muted small">Answer out loud first, then open the answer.</p>' +
        g.check.map(function (c) { return '<details><summary>' + P.fmt(c.q) + '</summary><p class="ans">' + P.fmt(c.a) + '</p></details>'; }).join('') + '</div>' : '');
  }
  window.Sections = { block: block, byPart: byPart, body: body };
})();
