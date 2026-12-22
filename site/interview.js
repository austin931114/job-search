// Draws an interview guide from window.INTERVIEW[id] (data/interview/*.js).
// build(guide) returns HTML text and uses no page objects, so Node can run it too (to make a one-file copy).
// wire(root) adds the behavior: the "Only More important" filter, open and close all answers, and the
// marker for the section being read. In every text, [[key other]] names sources; they become small numbered links.
(function () {
  'use strict';
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  var LEVELS = [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
  var BASIS = { work: 'tied to your work', bridge: 'honest bridge, no direct experience', know: 'knowledge only', frame: 'a frame to fill in', points: 'the points to make' };
  // Places to look at in the AWS console, a browser or a phone. They are shown as text, not as commands.
  var PLACE = /^(EC2 console|CloudTrail|CloudWatch|Browser:|Phone:)/;
  var COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // A short command stays on one line. A long one may wrap, but only between its words.
  function code(html) {
    if (html.length <= 28) return '<code>' + html + '</code>';
    return '<code class="long">' + html.split(' ').map(function (w) { return w.length > 1 && w.length <= 34 ? '<span>' + w + '</span>' : w; }).join(' ') + '</code>';
  }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, function (m, c) { return code(c); }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function tag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }
  function command(c) { return PLACE.test(c) ? '<b>' + esc(c) + '</b>' : code(esc(c)); }
  function words(s) { return String(s).split(/\s+/).filter(Boolean).length; }
  // Speaking time at 150 words a minute, to the nearest 5 seconds.
  function seconds(s) { return Math.round(words(s) / 150 * 60 / 5) * 5; }
  // A model answer in short paragraphs of whole sentences, so that it is easy to read aloud.
  function paragraphs(a) {
    var parts = a.match(/.+?[.!?]["\])]*(?=\s+["\[A-Z`]|$)/g) || [a], out = [], cur = '';
    parts.forEach(function (p) {
      cur = (cur ? cur + ' ' : '') + p.trim();
      if (words(cur) >= 42) { out.push(cur); cur = ''; }
    });
    if (cur) { if (out.length && words(cur) < 18) out[out.length - 1] += ' ' + cur; else out.push(cur); }
    return out;
  }

  // ------------------------------------------------------------ the whole guide as HTML text
  function build(G) {
    var S = G.sources, order = [], number = {}, body = '', nav = [];

    function cite(keys) {
      var links = keys.split(/\s+/).filter(function (k) { return S[k]; }).map(function (k) {
        if (!number[k]) { order.push(k); number[k] = order.length; }
        return '<a href="' + esc(S[k].u) + '" target="_blank" rel="noopener" title="' + esc(S[k].t) + '" aria-label="Source ' + number[k] + ': ' + esc(S[k].t) + '">' + number[k] + '</a>';
      });
      return links.length ? '<sup class="cite">' + links.join(' ') + '</sup>' : '';
    }
    function txt(s) { return String(s).split(/\s*\[\[([^\]]+)\]\]/).map(function (p, i) { return i % 2 ? cite(p) : fmt(p); }).join(''); }
    function sources(s) { return s ? '<p class="srcs">Sources: ' + cite(s) + '</p>' : ''; }
    function list(items, cls) { return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' + items.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join('') + '</ul>'; }
    // A table that turns into labelled rows on a phone. Cells are HTML; imp (optional) gives each row its tag.
    function table(head, rows, imp, cls) {
      return '<div class="tw"><table class="stack' + (cls ? ' ' + cls : '') + '"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r, i) {
          return '<tr' + (imp ? ' data-imp="' + imp[i] + '"' : '') + '>' + r.map(function (c, j) { return '<td data-l="' + esc(head[j]) + '">' + c + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    // A question with its spoken answer, closed until tapped.
    function answer(x, label) {
      var a = paragraphs(x.a).map(function (p) { return '<p>' + txt(p).replace(/\[([^\[\]]+)\]/g, '<mark class="blank">[$1]</mark>') + '</p>'; }).join('');
      return '<details class="model"><summary>' + (label || (x.basis === 'points' ? 'Short answer' : 'Model answer')) + ' <span class="how">about ' + seconds(x.a) + ' seconds, ' + BASIS[x.basis] + '</span></summary>' + a +
        (x.c ? '<div class="written"><b>The commands in writing</b><ul>' + x.c.map(function (c) { return '<li>' + command(c) + '</li>'; }).join('') + '</ul></div>' : '') +
        (x.own ? '<p class="own"><b>Add your own detail:</b> ' + txt(x.own) + '</p>' : '') + sources(x.s) + '</details>';
    }
    function section(id, title, sub, html, links, short) {
      nav.push({ id: id, title: title, short: short || title, links: links || [] });
      body += '<section class="topic" id="' + id + '" data-topic="' + esc(G.topic || G.id) + '"><div class="topic-head"><span class="num">' + nav.length + '</span><div><h2>' + esc(title) + '</h2>' +
        (sub ? '<p class="sub">' + fmt(sub) + '</p>' : '') + '</div></div>' + html + '</section>';
    }
    function index(items) {
      return '<ul class="index">' + items.map(function (x) { return '<li data-imp="' + x.imp + '"><a href="#' + x.id + '"><span class="dot dot-' + x.imp + '" aria-hidden="true"></span>' + fmt(x.t) + '</a></li>'; }).join('') + '</ul>';
    }

    // 1. Quick review
    section('quick', 'Quick review', 'Read this first, and again right before the call.',
      '<div class="card"><h3>The ' + G.ideas.length + ' ideas to know</h3><ol class="ideas">' + G.ideas.map(function (x) {
        return '<li data-imp="' + x.imp + '"><div class="ih"><b>' + fmt(x.t) + '</b>' + tag(x.imp) + '</div>' + txt(x.d) + '</li>';
      }).join('') + '</ol></div>' +
      '<div class="card"><h3>The three question patterns</h3><p class="muted small">Listen for the pattern. It tells you how to start.</p>' + table(['Pattern', 'What to say first'], G.patternLines.map(function (x) { return ['<b>' + fmt(x.t) + '</b>', txt(x.d)]; })) + '</div>' +
      '<div class="card"><h3>If you see X, check Y first</h3>' + table(['If you see', 'Check first', 'With this command'], G.symptoms.map(function (x) {
        return ['<span class="see">' + fmt(x.see) + '</span> ' + tag(x.imp), txt(x.check) + cite(x.s), command(x.cmd)];
      }), G.symptoms.map(function (x) { return x.imp; }), 'symptoms') + '</div>');

    // 2. How to answer
    section('answer', 'How to answer', COUNT[G.method.steps.length] + ' steps that work for every troubleshooting question.',
      '<div class="card"><p>' + txt(G.method.intro) + '</p><ol class="plain">' + G.method.steps.map(function (x) {
        return '<li data-imp="' + x.imp + '"><div class="ih"><b>' + fmt(x.t) + '</b>' + tag(x.imp) + '</div>' + txt(x.d) + '</li>';
      }).join('') + '</ol>' + (G.method.table ? '<h3>' + fmt(G.method.table.title) + '</h3>' + table(G.method.table.head, G.method.table.rows.map(function (r) { return r.map(txt); })) : '') + '<h3>Sentences you can use</h3>' + list(G.method.phrases) + '<div class="callout tip"><span class="label">Tip</span><p>' + txt(G.method.tip) + '</p></div></div>');

    // 3. Topics
    function topic(t) {
      return '<article class="card item" id="t-' + t.id + '" data-imp="' + t.imp + '"><div class="ih"><h3>' + fmt(t.title) + '</h3>' + tag(t.imp) + '</div><p class="what">' + txt(t.what) + '</p>' +
        (t.diagram ? '<div data-diagram="' + esc(t.diagram) + '"></div>' : '') +
        (t.table ? table(t.table.head, t.table.rows.map(function (r) { return r.map(txt); })) : '') +
        (t.ex ? '<h4>' + fmt(t.ex.label) + '</h4><pre><code>' + esc(t.ex.code) + '</code></pre>' + (t.ex.note ? '<p class="small">' + txt(t.ex.note) + '</p>' : '') : '') +
        (t.breaks && t.breaks.length ? '<h4>How it breaks</h4>' + list(t.breaks) : '') +
        '<h4>How to check it</h4>' + (t.checks ? list(t.checks) : '') + (t.cmds ? '<dl class="cmds">' + t.cmds.map(function (c) { return '<div><dt>' + command(c.c) + '</dt><dd>' + txt(c.m) + '</dd></div>'; }).join('') + '</dl>' : '') +
        '<h4>Likely question</h4><p class="ask">' + fmt(t.q) + '</p>' + answer(t) + '</article>';
    }
    function inGroup(items, id) { return items.filter(function (x) { return x.group === id; }); }
    section('topics', 'Topics', 'What it is, how it breaks, how to check it, and one likely question.',
      '<div class="card index-card">' + G.topicGroups.map(function (g) {
        return '<h4>' + esc(g.title) + '</h4>' + index(inGroup(G.topics, g.id).map(function (t) { return { id: 't-' + t.id, imp: t.imp, t: t.title.split(':')[0] }; }));
      }).join('') + '</div>' + G.topicGroups.map(function (g) {
        return '<h3 class="group" id="g-' + g.id + '">' + esc(g.title) + '</h3>' + inGroup(G.topics, g.id).map(topic).join('');
      }).join(''), G.topicGroups.map(function (g) { return { id: 'g-' + g.id, t: g.title }; }));

    // 4. Commands
    section('commands', 'Commands by question', 'What you want to know, and the command that tells you.',
      G.commands.map(function (g, i) {
        return '<div class="card" id="c-' + (i + 1) + '"><h3>' + fmt(g.q) + '</h3>' + table(['Command', 'What it tells you'], g.rows.map(function (r) { return [command(r.c) + ' ' + tag(r.imp), txt(r.m)]; }), g.rows.map(function (r) { return r.imp; }), 'commands') + '</div>';
      }).join(''), G.commands.map(function (g, i) { return { id: 'c-' + (i + 1), t: g.q }; }), 'Commands');

    // 5. Patterns
    function question(q, i) {
      return '<li class="item" id="' + q.id + '" data-imp="' + q.imp + '"><div class="ih"><p class="ask"><span class="n">' + (i + 1) + '.</span> ' + fmt(q.q) + '</p>' + tag(q.imp) + '</div>' + answer(q) + '</li>';
    }
    section('patterns', 'Three question patterns', 'Most hard questions follow one of these. Learn the frame, then practice the questions.',
      G.patterns.map(function (p) {
        return '<div class="card" id="p-' + p.id + '"><h3>' + fmt(p.name) + '</h3><p class="what">' + txt(p.ask) + '</p><div class="callout"><span class="label">The frame</span><ol>' + p.frame.map(function (f) { return '<li>' + txt(f) + '</li>'; }).join('') + '</ol></div>' +
          (p.word ? '<p>' + txt(p.word) + '</p>' : '') + (p.table ? table(p.table.head, p.table.rows.map(function (r) { return r.map(txt); })) : '') +
          '<ol class="rows">' + p.qs.map(question).join('') + '</ol></div>';
      }).join(''), G.patterns.map(function (p) { return { id: 'p-' + p.id, t: p.name }; }), 'Patterns');

    // 6. Scenarios
    function scenario(s) {
      return '<li class="item" id="' + s.id + '" data-imp="' + s.imp + '"><div class="ih"><h4>' + fmt(s.title) + '</h4>' + tag(s.imp) + '</div><p class="says">"' + fmt(s.says) + '"</p>' +
        '<details class="model"><summary>Order of checks <span class="how">' + s.steps.length + ' steps</span></summary>' + (s.first ? '<p><b>Ask first:</b> ' + txt(s.first) + '</p>' : '') + '<ol class="steps">' + s.steps.map(function (x) {
          if (typeof x === 'string') return '<li>' + txt(x) + '</li>';
          return '<li><b>' + fmt(x.do) + '</b>' + (x.cmd ? '<span class="cmd">' + command(x.cmd) + '</span>' : '') + ' <span class="tells">' + txt(x.tells) + '</span></li>';
        }).join('') + '</ol><p class="fix"><b>Then:</b> ' + txt(s.fix) + '</p>' + (s.tell ? '<p><b>Tell the customer:</b> "' + txt(s.tell) + '"</p>' : '') + sources(s.s) + '</details></li>';
    }
    section('scenarios', 'Troubleshooting scenarios', G.scenarios.length + ' cases. Say your order of checks first, then open it.',
      '<div class="card index-card">' + G.scenarioGroups.map(function (g) {
        return '<h4>' + esc(g.title) + '</h4>' + index(inGroup(G.scenarios, g.id).map(function (s) { return { id: s.id, imp: s.imp, t: s.title }; }));
      }).join('') + '</div>' + G.scenarioGroups.map(function (g) {
        return '<div class="card" id="g-' + g.id + '-cases"><h3>' + esc(g.title) + '</h3><ol class="rows">' + inGroup(G.scenarios, g.id).map(scenario).join('') + '</ol></div>';
      }).join(''), G.scenarioGroups.map(function (g) { return { id: 'g-' + g.id + '-cases', t: g.title }; }), 'Scenarios');

    // 7. Leadership Principles
    var L = G.leadership;
    if (L) section('principles', 'Leadership Principles', COUNT[L.items.length] + ' that fit a support interview, with answers to make your own.',
      '<div class="card"><p>' + txt(L.intro) + '</p><div class="callout trap"><span class="label">Before the interview</span><p>' + txt(L.tip) + '</p></div></div>' + L.items.map(function (p) {
        return '<div class="card" id="lp-' + p.id + '" data-imp="' + p.imp + '"><div class="ih"><h3>' + fmt(p.name) + '</h3>' + tag(p.imp) + '</div><p class="what">' + txt(p.plain) + '</p><p class="small muted">' + txt(p.official) + '</p><ol class="rows">' + p.qs.map(question).join('') + '</ol></div>';
      }).join(''), L.items.map(function (p) { return { id: 'lp-' + p.id, t: p.name }; }), 'Principles');

    // 8 and 9. Practice questions, then their answers
    function practice(draw) {
      return LEVELS.map(function (l) {
        var items = G.practice.map(function (x, i) { return { x: x, n: i + 1 }; }).filter(function (o) { return o.x.level === l[0]; });
        return '<div class="card"><h3>' + l[1] + '</h3><ol class="rows qa">' + items.map(function (o) { return draw(o.x, o.n); }).join('') + '</ol></div>';
      }).join('');
    }
    section('practice', 'Practice questions', G.practice.length + ' questions, easy to hard. The answers are in the next section.', practice(function (x, n) {
      return '<li class="item" id="q-' + n + '" data-imp="' + x.imp + '"><div class="ih"><p class="ask"><span class="n">' + n + '.</span> ' + fmt(x.q) + '</p>' + tag(x.imp) + '</div><a class="jump" href="#a-' + n + '">Answer ' + n + '</a></li>';
    }), null, 'Practice');
    section('answers', 'Answers', 'Short answers to the ' + G.practice.length + ' practice questions.', practice(function (x, n) {
      return '<li class="item" id="a-' + n + '" data-imp="' + x.imp + '"><p class="small muted"><span class="n">' + n + '.</span> ' + fmt(x.q) + '</p><p class="ans">' + txt(x.a) + '</p><a class="jump" href="#q-' + n + '">Back to question ' + n + '</a></li>';
    }));

    // 10. Sources, by publisher, with the numbers used in the text
    var GROUPS = [
      ['AWS documentation', /^https:\/\/(docs\.)?aws\.amazon\.com\//], ['AWS Knowledge Center', /^https:\/\/repost\.aws\//], ['Linux man pages', /^https:\/\/man7\.org\//],
      ['MDN web docs', /^https:\/\/developer\.mozilla\.org\//], ['Docker documentation', /^https:\/\/(docs\.docker\.com|raw\.githubusercontent\.com\/moby)\//], ['Ubuntu documentation', /ubuntu\.com\//], ['Amazon on interviews', /^https:\/\/www\.aboutamazon\.com\//], ['Other official documentation', /./]
    ], left = order.slice();
    section('sources', 'Sources', order.length + ' official pages. Each one was opened and checked on ' + G.checked + '.',
      '<div class="card" data-nogloss>' + GROUPS.map(function (g) {
        var mine = left.filter(function (k) { return g[1].test(S[k].u); });
        left = left.filter(function (k) { return mine.indexOf(k) < 0; });
        return mine.length ? '<details class="src"><summary>' + g[0] + ' <span class="how">' + mine.length + '</span></summary><ol>' + mine.map(function (k) {
          return '<li value="' + number[k] + '"><a href="' + esc(S[k].u) + '" target="_blank" rel="noopener">' + esc(S[k].t) + '</a></li>';
        }).join('') + '</ol></details>' : '';
      }).join('') + '</div>');

    var side = nav.map(function (s, i) {
      return '<a href="#' + s.id + '" data-sec="' + s.id + '"><span class="num-dot">' + (i + 1) + '</span>' + esc(s.title) + '</a>' +
        (s.links.length ? '<div class="sub-links">' + s.links.map(function (l) { return '<a href="#' + l.id + '">' + fmt(l.t) + '</a>'; }).join('') + '</div>' : '');
    }).join('');
    var bar = nav.map(function (s, i) { return '<a href="#' + s.id + '" data-sec="' + s.id + '">' + (i + 1) + ' ' + esc(s.short) + '</a>'; }).join('');
    var intro = '<h1>' + esc(G.title) + '</h1><p class="lead">' + fmt(G.lead) + '</p><div class="callout tip"><span class="label">How to use this page</span><ul>' +
      '<li><b>Little time?</b> Read part 1. Then switch on <b>Only More important</b> and do parts 5 and 6.</li>' +
      '<li><b>Say your answer out loud</b> before you open the model answer.</li>' +
      '<li><b>Small numbers</b> are sources. Tap one to open the official page.</li>' +
      '<li><b>Tags:</b> ' + tag('more') + ' ' + tag('less') + ' ' + tag('skip') + '</li></ul></div>';
    var filter = '<button type="button" class="small" data-tool="more" aria-pressed="false">Only More important</button>';
    var tools = '<div class="iv-tools">' + filter + '<button type="button" class="small" data-tool="open" aria-pressed="false">Open all answers</button></div>';
    return { intro: intro + tools, body: body, side: tools + side, bar: '<div class="iv-links">' + bar + '</div>' + filter, used: order };
  }

  // The full layout: contents list on wide screens, a bar with the sections on an iPad or a phone.
  function layout(G) {
    var b = build(G);
    return '<nav class="iv-bar" aria-label="Sections">' + b.bar + '</nav>' +
      '<main class="wide"><div class="guide"><aside class="toc-side" aria-label="Sections">' + b.side + '</aside><div class="guide-body">' + b.intro + b.body +
      '<footer class="note">Unofficial study notes. Original practice, not an employer\'s questions. Not affiliated with any employer or vendor named here. The commands were checked against the documentation, not on a live server.</footer></div></div></main>';
  }

  // ------------------------------------------------------------ behavior
  // store (optional): { get(key), set(key, value) } remembers the filter on this device.
  function wire(root, store) {
    var secs = Array.prototype.slice.call(root.querySelectorAll('section.topic')), links = root.querySelectorAll('[data-sec]'), bar = root.querySelector('.iv-bar'), side = root.querySelector('.toc-side'), current = null, queued = false;
    function all(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
    function shown(el) { return el.getClientRects().length > 0; }
    function press(name, on, text) { all('[data-tool="' + name + '"]').forEach(function (b) { b.setAttribute('aria-pressed', on); if (text) b.textContent = text; }); }

    // Room for the sticky bars above a heading that a link jumps to.
    function room() {
      var head = document.querySelector('header.top'), h = head && getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0, bh = bar && shown(bar) ? bar.offsetHeight : 0;
      if (bar) bar.style.top = h + 'px';
      if (side) { side.style.top = (h + 12) + 'px'; side.style.maxHeight = 'calc(100vh - ' + (h + 28) + 'px)'; }
      document.documentElement.style.scrollPaddingTop = (h + bh + 14) + 'px';
      return h + bh;
    }
    // Change something above the reader without moving the text being read.
    function steady(change) {
      var line = room() + 20, items = all('.item, .card').filter(function (e) { return shown(e) && e.getBoundingClientRect().bottom > line; }), tops = items.slice(0, 40).map(function (e) { return e.getBoundingClientRect().top; });
      change();
      if (scrollY < 40) return;
      for (var i = 0; i < tops.length; i++) if (shown(items[i])) { scrollBy(0, items[i].getBoundingClientRect().top - tops[i]); return; }
    }
    function setMore(on) { root.classList.toggle('only-more', on); press('more', on); if (store) store.set('more', on); }
    function setOpen(on) { all('details.model').forEach(function (d) { d.open = on; }); press('open', on, on ? 'Close all answers' : 'Open all answers'); }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tool]');
      if (!b) return;
      var on = b.getAttribute('aria-pressed') !== 'true';
      steady(function () { if (b.getAttribute('data-tool') === 'more') setMore(on); else setOpen(on); });
      spy();
    });

    // A link to a hidden or closed item shows it first.
    function show() {
      var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!el || !root.contains(el)) return;
      if (!shown(el) && root.classList.contains('only-more')) setMore(false);
      for (var d = el.closest('details'); d; d = d.parentNode.closest('details')) d.open = true;
      room();
      el.scrollIntoView();
    }

    // Mark the section being read, and keep its chip in view in the bar.
    function spy() {
      queued = false;
      var line = room() + 40, cur = secs[0];
      secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) cur = s; });
      if (!cur || cur.id === current) return;
      current = cur.id;
      Array.prototype.forEach.call(links, function (a) {
        var here = a.getAttribute('data-sec') === current, box = a.parentNode;
        a.classList.toggle('here', here);
        if (here) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        if (here && box.classList.contains('iv-links')) box.scrollLeft = a.offsetLeft - 16;
      });
    }
    addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
    addEventListener('resize', spy);
    addEventListener('hashchange', show);
    // Printing shows every answer, then puts the page back as it was.
    var closed = [];
    addEventListener('beforeprint', function () { closed = all('details').filter(function (d) { return !d.open; }); closed.forEach(function (d) { d.open = true; }); });
    addEventListener('afterprint', function () { closed.forEach(function (d) { d.open = false; }); closed = []; });

    if (store && store.get('more')) setMore(true);
    spy();
    show();
  }

  var api = { build: build, layout: layout, wire: wire };
  if (typeof window !== 'undefined') window.InterviewGuide = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
