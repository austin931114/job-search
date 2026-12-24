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
  // The questions to answer out loud after a section (check), and its quiz.
  function checkCard(g, topic, other) {
    var nq = nQuestions(topic, other);
    return (g.check && g.check.length) || nq ? '<div class="card recall"><h3>Check yourself</h3><p class="muted small">Answer out loud first, then open the answer.</p>' +
      (g.check || []).map(function (c) { return '<details><summary>' + P.fmt(c.q) + '</summary><p class="ans">' + P.fmt(c.a) + '</p></details>'; }).join('') +
      (nq ? '<div class="row" style="margin-top:0.9rem"><a class="btn primary" href="' + P.esc(quizHref(topic, other)) + '">Quiz me on this (' + nq + ' questions) <span class="arrow" aria-hidden="true">→</span></a></div>' : '') +
      '</div>' : '';
  }
  function sourcesCard(g) {
    return Array.isArray(g.sources) && g.sources.length ? '<div class="card learn"><h3 class="part-title">Sources</h3><ul class="refs">' + g.sources.map(function (s) {
      return '<li><a href="' + P.esc(s.url) + '" target="_blank" rel="noopener"><span class="rt">' + P.esc(s.title) + '</span><span class="rs">' + P.esc(P.sourceLabel(s.url)) + '</span>' + (s.why ? '<span class="rw">' + P.esc(s.why) + '</span>' : '') + '</a></li>';
    }).join('') + '</ul></div>' : '';
  }
  function summaryBox(g) {
    return g.summary && g.summary.length ? '<div class="callout"><span class="label">In one minute</span><ul>' + g.summary.map(function (s) { return '<li>' + P.fmt(s) + '</li>'; }).join('') + '</ul></div>' : '';
  }
  function blocksBody(g, topic, other) {
    return '<div class="card">' + summaryBox(g) + (g.blocks || []).map(block).join('') + '</div>' + checkCard(g, topic, other) + sourcesCard(g);
  }

  // ---------------- the two study modes (subject.html passes mode 'quick' or 'deep')
  // A section in parts (blocks with part: short, points, who, followups, trap and deep; the fields are in the study modes
  // format note) is drawn by part. Quick review: the short answer as a question to say first, the key points to tick after
  // it, who asks, the follow-ups closed, the traps, the deep dive closed, then the checks. Deep dive teaches first (the deep
  // blocks, the short answer, the key points, the traps), then tests: the same question out loud, then the follow-ups.
  // A section without parts keeps its text: quick review asks for its one-minute version first and closes the rest under
  // Deep dive; deep dive is the whole section. A section in html is folded the same way by subject.html.
  // A section in html that also has parts (short, points, who, followups, trap) shows them as its quick review. Its html is the
  // deep dive, so it has no part deep.
  function byPart(g) {
    var o = { short: [], points: [], who: [], followups: [], trap: [], deep: [], other: [] };
    (g.blocks || []).forEach(function (b) { (o[b.part] || o.other).push(b); });
    return o;
  }
  // "**Question?** answer" items: the question first, the answer on a tap.
  // plan: a step of a plan, where the follow-ups are said in the block's last step, after its quiz, so they stay closed here.
  function followList(bs, plan) {
    var items = [].concat.apply([], bs.map(function (b) { return b.ul || b.ol || []; }));
    var ol = '<ol class="rows follow">' + items.map(function (x) {
      var m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(x);
      return '<li class="item"><details class="model"><summary>' + P.fmt(m ? m[1] : x) + '</summary>' + (m && m[2] ? '<p>' + P.fmt(m[2]) + '</p>' : '') + '</details></li>';
    }).join('') + '</ol>';
    if (!items.length) return '';
    return plan ? '<details class="model more"><summary>Then they ask <span class="how">' + items.length + (items.length === 1 ? ' follow-up' : ' follow-ups') + ', said after the quiz</span></summary>' + ol + '</details>' : '<h3>Then they ask</h3>' + ol;
  }
  function say(g, askHtml, inside, points) {
    var IG = window.InterviewGuide;
    return IG && IG.recallHtml ? IG.recallHtml('sec:' + g.id, askHtml, inside, points || []) : inside;
  }
  function modeBody(g, topic, other, mode, plan) {
    var deep = mode === 'deep';
    if (!g.blocks) return g.html || '';
    var o = byPart(g), sh = o.short[0];
    if (!sh && !o.points.length) {
      if (deep) return blocksBody(g, topic, other);
      var traps = g.blocks.filter(function (b) { return b.trap; }), rest = g.blocks.filter(function (b) { return !b.trap; });
      return '<div class="card">' + (g.summary && g.summary.length ? say(g, 'Say the main points of <b>' + P.esc(g.title) + '</b>', summaryBox(g)) : '<p class="small muted">This section has no one-minute version yet. Open the deep dive.</p>') +
        traps.map(block).join('') + (rest.length ? '<details class="model more"><summary>Deep dive <span class="how">the whole section</span></summary>' + rest.map(block).join('') + '</details>' : '') + '</div>' +
        checkCard(g, topic, other) + sourcesCard(g);
    }
    var ask = P.fmt(sh && sh.ask ? sh.ask : 'Say it in 30 seconds: ' + g.title), short = sh ? '<div class="callout"><span class="label">In 30 seconds</span><p>' + P.fmt(sh.p || '') + '</p></div>' : '';
    var points = [].concat.apply([], o.points.map(function (b) { return b.ul || b.ol || []; })).map(P.fmt);
    if (g.html) {
      var who = o.who.map(block).join(''), test = say(g, ask, short, points), follow = followList(o.followups, plan), boxes = o.trap.map(block).join('') + o.other.map(block).join('');
      // Its text often ends with questions of its own to answer out loud: then a deep dive leaves out the ones in check.
      var own = /class="[^"]*\brecall\b/.test(g.html);
      if (deep) return g.html + '<div class="card">' + who + boxes + '<div class="test-after"><h3>Now test yourself</h3>' + test + follow + '</div></div>' + (own ? '' : checkCard(g, topic, other)) + sourcesCard(g);
      return '<div class="card">' + test + who + follow + boxes + '</div><details class="model more"><summary>Deep dive <span class="how">the whole section</span></summary>' + g.html + '</details>' + checkCard(g, topic, other) + sourcesCard(g);
    }
    if (deep) {
      return '<div class="card">' + o.deep.map(block).join('') + o.other.map(block).join('') + short + o.points.map(block).join('') + o.who.map(block).join('') + o.trap.map(block).join('') +
        '<div class="test-after"><h3>Now test yourself</h3>' + (sh ? say(g, ask, short, points) : '') + followList(o.followups, plan) + '</div></div>' + checkCard(g, topic, other) + sourcesCard(g);
    }
    return '<div class="card">' + (sh ? say(g, ask, short, points) : o.points.map(block).join('')) + o.who.map(block).join('') + followList(o.followups, plan) + o.trap.map(block).join('') + o.other.map(block).join('') +
      (o.deep.length ? '<details class="model more"><summary>Deep dive <span class="how">' + o.deep.length + (o.deep.length === 1 ? ' part' : ' parts') + '</span></summary>' + o.deep.map(block).join('') + '</details>' : '') + '</div>' +
      checkCard(g, topic, other) + sourcesCard(g);
  }
  // The tag of a whole section: less when each of its parts is Less important or Can skip (skip when each one is Can skip),
  // else none. "Only More important" then hides all of it, its title and its questions too. Who asks for it (part: who) is a
  // remark and does not count. A section in html has its tags in its headings, also when it has parts for a quick review.
  function impOf(g) {
    var t = g.blocks && !g.html ? g.blocks.filter(function (b) { return b.part !== 'who'; }).map(function (b) { return b.tier || ''; })
      : (String(g.html || '').match(/<h3[^>]*>[\s\S]*?<\/h3>/g) || []).map(function (h) { var m = /tier-(more|less|skip)/.exec(h); return m ? m[1] : ''; });
    if (!t.length || t.some(function (x) { return x !== 'less' && x !== 'skip'; })) return '';
    return t.indexOf('less') >= 0 ? 'less' : 'skip';
  }
  // The text of a section, without its title. other: it belongs to another role than the current one. mode: 'quick' or
  // 'deep' for the study modes; without it the section is drawn whole, as on the study guide page. plan: a step of a plan.
  function body(g, topic, other, mode, plan) { return mode ? modeBody(g, topic, other, mode, plan) : g.blocks && !g.html ? blocksBody(g, topic, other) : (g.html || ''); }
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
  window.Sections = { body: body, finish: finish, byPart: byPart, impOf: impOf };
})();
