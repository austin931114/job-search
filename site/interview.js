// Draws the texts of the interview guides (window.INTERVIEW, data/interview/*.js) as HTML. ask.js makes the questions from the pieces.
// pen(G, page) returns the functions for one guide G:
//   txt(text)      a text with its marks (`code`, **bold**) and its sources: [[key other]] names sources, which become small numbered links
//   cite(keys)     only the numbered links. list(items) and table(head, rows)
//   answer(x)      a spoken answer (a) in short paragraphs, with its longer parts (detail), its commands (c) and its own detail (own)
//   deep(topic)    the text of a topic without its question: what it is, its terms, tables and examples, how it breaks, how to check it
// page collects the sources: order (in the order of their first use) and number (the number of each one, by its address), so pieces of
// several guides can share one page. page.place(key) says what another topic or pattern is called and where it is, such as 'web#t-sqs'.
// A guide may put its own words in G.labels (the keys are in say() below). The texts use no page objects, so Node can draw them too.
(function () {
  'use strict';
  // Places to look at in the AWS console, a browser or a phone. They are shown as text, not as commands.
  var PLACE = /^(EC2 console|CloudTrail|CloudWatch|Browser:|Phone:)/;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // A short command stays on one line. A long one may wrap, but only between its words.
  function code(html) {
    if (html.length <= 28) return '<code>' + html + '</code>';
    return '<code class="long">' + html.split(' ').map(function (w) { return w.length > 1 && w.length <= 34 ? '<span>' + w + '</span>' : w; }).join(' ') + '</code>';
  }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, function (m, c) { return code(c); }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function command(c) { return PLACE.test(c) ? '<b>' + esc(c) + '</b>' : code(esc(c)); }
  function words(s) { return String(s).split(/\s+/).filter(Boolean).length; }
  function has(list) { return !!(list && list.length); }
  // A spoken answer in short paragraphs of whole sentences, so that it is easy to read aloud.
  function paragraphs(a) {
    var parts = a.match(/.+?[.!?]["\])]*(?=\s+["\[A-Z`]|$)/g) || [a], out = [], cur = '';
    parts.forEach(function (p) {
      cur = (cur ? cur + ' ' : '') + p.trim();
      if (words(cur) >= 42) { out.push(cur); cur = ''; }
    });
    if (cur) { if (out.length && words(cur) < 18) out[out.length - 1] += ' ' + cur; else out.push(cur); }
    return out;
  }

  function pen(G, page) {
    var S = G.sources, own = G.labels || {}, cards = {};
    ((typeof window !== 'undefined' && window.GLOSSARY_ALL) || []).forEach(function (c) { cards[c.id] = cards[c.id] || c; });
    // The guide's own words for this place, or the usual ones.
    function say(key, usual) { return own[key] == null ? usual : own[key]; }
    function cite(keys) {
      var links = keys.split(/\s+/).filter(function (k) { return S[k]; }).map(function (k) {
        var id = S[k].u;
        if (!page.number[id]) { page.order.push(S[k]); page.number[id] = page.order.length; }
        return '<a href="' + esc(id) + '" target="_blank" rel="noopener" title="' + esc(S[k].t) + '" aria-label="Source ' + page.number[id] + ': ' + esc(S[k].t) + '">' + page.number[id] + '</a>';
      });
      return links.length ? '<sup class="cite">' + links.join(' ') + '</sup>' : '';
    }
    function txt(s) { return String(s).split(/\s*\[\[([^\]]+)\]\]/).map(function (p, i) { return i % 2 ? cite(p) : fmt(p); }).join(''); }
    function list(items) { return '<ul>' + items.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join('') + '</ul>'; }
    // A table that turns into labelled rows on a phone. Cells are HTML.
    function table(head, rows, cls) {
      return '<div class="tw"><table class="stack' + (cls ? ' ' + cls : '') + '"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r) { return '<tr>' + r.map(function (c, j) { return '<td data-l="' + esc(head[j]) + '">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    // One piece of a topic or of a longer answer: a text, a list, or an object with an optional title and a list (items),
    // a table (head and rows) or an example (code, with an optional note).
    function block(x) {
      if (typeof x === 'string') return '<p>' + txt(x) + '</p>';
      if (Array.isArray(x)) return list(x);
      return (x.title ? '<h4>' + txt(x.title) + '</h4>' : '') + (x.items ? list(x.items) : x.head ? table(x.head, x.rows.map(function (r) { return r.map(txt); })) :
        '<pre><code>' + esc(x.code) + '</code></pre>' + (x.note ? '<p class="small">' + txt(x.note) + '</p>' : ''));
    }
    function answer(x) {
      return paragraphs(x.a || '').map(function (p) { return '<p>' + txt(p).replace(/\[([^\[\]]+)\]/g, '<mark class="blank">[$1]</mark>') + '</p>'; }).join('') + (x.detail || []).map(block).join('') +
        (x.c ? '<div class="written"><b>The commands in writing</b><ul>' + x.c.map(function (c) { return '<li>' + command(c) + '</li>'; }).join('') + '</ul></div>' : '') +
        (x.own ? '<p class="own"><b>Add your own detail:</b> ' + txt(x.own) + '</p>' : '');
    }
    // The key terms of a topic with their one-line meaning from the term cards, closed until tapped. Without the cards they are not drawn.
    function keyTerms(ids) {
      var mine = (ids || []).map(function (id) { return cards[id]; }).filter(Boolean);
      return mine.length ? '<details class="model terms"><summary>' + fmt(say('terms', 'Key terms')) + ' <span class="how">' + mine.map(function (c) { return esc(c.term); }).join(', ') + '</span></summary>' +
        table(['Term', 'In one line'], mine.map(function (c) { return ['<b>' + fmt(c.term) + '</b>', fmt(c.short)]; }), 'next') + '</details>' : '';
    }
    // Where other guides go deeper: "guide#t-topic" or "guide#p-pattern".
    function alsoSee(keys) {
      var links = (keys || '').split(/\s+/).filter(Boolean).map(function (k) { return page.place(k); }).filter(Boolean).map(function (x) { return '<a href="' + esc(x.href) + '">' + fmt(x.title) + '</a> (' + esc(x.guide) + ')'; });
      return links.length ? '<p class="srcs also"><b>More on this site:</b> ' + links.join(', ') + '</p>' : '';
    }
    // Sources are numbered in the order their texts are drawn, so the parts are drawn in the order they appear.
    function deep(t) {
      return '<p class="what">' + txt(t.what) + '</p>' + keyTerms(t.terms) + (own.more ? '<h4>' + fmt(own.more) + '</h4>' : '') +
        (t.diagram ? '<div data-diagram="' + esc(t.diagram) + '"></div>' : '') +
        (t.table ? table(t.table.head, t.table.rows.map(function (r) { return r.map(txt); })) : '') +
        (t.more || []).map(block).join('') +
        (t.ex ? '<h4>' + fmt(t.ex.label) + '</h4><pre><code>' + esc(t.ex.code) + '</code></pre>' + (t.ex.note ? '<p class="small">' + txt(t.ex.note) + '</p>' : '') : '') +
        (has(t.breaks) ? '<h4>' + fmt(say('breaks', 'How it breaks')) + '</h4>' + list(t.breaks) : '') +
        (t.checks || t.cmds ? '<h4>' + fmt(say('checks', 'How to check it')) + '</h4>' + (t.checks ? list(t.checks) : '') + (t.cmds ? '<dl class="cmds">' + t.cmds.map(function (c) { return '<div><dt>' + command(c.c) + '</dt><dd>' + txt(c.m) + '</dd></div>'; }).join('') + '</dl>' : '') : '') +
        (has(t.deep) ? '<h4>' + fmt(say('deep', 'Go deeper')) + '</h4>' + list(t.deep) : '') + alsoSee(t.see);
    }
    return { txt: txt, cite: cite, list: list, table: table, answer: answer, deep: deep };
  }

  var api = { pen: pen };
  if (typeof window !== 'undefined') window.InterviewGuide = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
