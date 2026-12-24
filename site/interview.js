// Draws an interview guide from window.INTERVIEW[id] (data/interview/*.js).
// build(guide) returns HTML text and uses no page objects, so Node can run it too (to make a one-file copy).
// pen(guide, page) draws single topics, patterns and cases, so that subject.html can put pieces of several guides on one page.
// wire(root) adds the behavior: the "Only More important" filter, open and close all answers, the ratings of answers said out
// loud, and the marker for the section being read. In every text, [[key other]] names sources; they become small numbered links.
// A guide may leave out symptoms, commands, patterns, scenarios and leadership: the part is not drawn. It may also put
// its own words in G.labels (the keys are in say() calls below; {n} becomes the number of items) and group its sources
// with G.sourceGroups (names in order) and g on a source.
// A topic may name the term cards to know (terms: card ids) and matching topics in other guides (see: "web#t-sqs db#t-pool").
// A topic may hold lists, tables and code in more, and why it has its tag (why). A question may hold a longer part after its
// short answer (detail) and its own why. With G.answerFirst, a topic starts with its spoken answer.
(function () {
  'use strict';
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  var LEVELS = [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
  var BASIS = { work: 'tied to your work', bridge: 'honest bridge, no direct experience', know: 'knowledge only', frame: 'a frame to fill in', points: 'the points to make', sample: 'a sample answer' };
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

  // A question to answer out loud first (askHtml), with a timer, the answer on a tap (inside), the points to tick (HTML
  // strings, may be empty) and a rating. wire() runs it. sections.js draws the same box for a study guide section.
  function recallHtml(key, askHtml, inside, points) {
    return '<div class="recall" data-say="' + esc(key) + '"><p class="ask"><span class="lbl">They ask</span> ' + askHtml + '</p>' +
      '<div class="say-row"><button type="button" class="btn small" data-timer>Start the timer</button><span class="small muted">Say your answer out loud, then open it.</span></div>' +
      '<details class="model reveal"><summary>Show the answer</summary>' + inside +
      (points && points.length ? '<p class="small"><b>Tick what you said:</b></p><ul class="points">' + points.map(function (p, i) {
        return '<li><label class="check"><input type="checkbox" data-pt="' + i + '"><span>' + p + '</span></label></li>';
      }).join('') + '</ul>' : '') +
      rateHtml('How did you do?') + '</details></div>';
  }
  // The rating of what was just said, inside an element with data-say (its key in the answer log).
  function rateHtml(ask) {
    return '<div class="rate" role="group" aria-label="' + esc(ask) + '"><span class="small">' + esc(ask) + '</span>' + [['got', 'Got it'], ['partly', 'Partly'], ['missed', 'Missed']].map(function (r) {
      return '<button type="button" class="btn small" data-r="' + r[0] + '" aria-pressed="false">' + r[1] + '</button>';
    }).join('') + '<span class="small muted" data-rated></span></div>';
  }

  // ------------------------------------------------------------ the pieces of a guide
  // pen(G, page) returns the functions that draw one topic, pattern or case of the guide G. page collects the sources:
  // order (the sources in the order of their first use) and number (the number of each one). A page with pieces of several
  // guides shares one page object with mixed: true. Then a source counts by its address, ids start with the guide's id, and
  // place(key) says what another topic or pattern is called and where it is, such as place('web#t-sqs').
  function pen(G, page) {
    var S = G.sources, order = page.order, number = page.number, pre = page.mixed ? G.id + '-' : '', own = G.labels || {}, cards = {};
    ((typeof window !== 'undefined' && window.GLOSSARY_ALL) || []).forEach(function (c) { cards[c.id] = cards[c.id] || c; });
    function has(list) { return !!(list && list.length); }
    // The guide's own words for this place, or the usual ones. {n} is the number of items there.
    function say(key, usual, n) { return own[key] == null ? usual : typeof own[key] === 'string' ? own[key].replace('{n}', n) : own[key]; }

    function cite(keys) {
      var links = keys.split(/\s+/).filter(function (k) { return S[k]; }).map(function (k) {
        var id = page.mixed ? S[k].u : k;
        if (!number[id]) { order.push(page.mixed ? S[k] : k); number[id] = order.length; }
        return '<a href="' + esc(S[k].u) + '" target="_blank" rel="noopener" title="' + esc(S[k].t) + '" aria-label="Source ' + number[id] + ': ' + esc(S[k].t) + '">' + number[id] + '</a>';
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
    // One piece of a topic or of a longer answer: a text, a list, or an object with an optional title and a list (items),
    // a table (head and rows) or an example (code, with an optional note).
    function block(x) {
      if (typeof x === 'string') return '<p>' + txt(x) + '</p>';
      if (Array.isArray(x)) return list(x);
      return (x.title ? '<h4>' + txt(x.title) + '</h4>' : '') + (x.items ? list(x.items) : x.head ? table(x.head, x.rows.map(function (r) { return r.map(txt); })) :
        '<pre><code>' + esc(x.code) + '</code></pre>' + (x.note ? '<p class="small">' + txt(x.note) + '</p>' : ''));
    }
    // A question with its spoken answer, closed until tapped.
    function answer(x, label, why) {
      var a = paragraphs(x.a).map(function (p) { return '<p>' + txt(p).replace(/\[([^\[\]]+)\]/g, '<mark class="blank">[$1]</mark>') + '</p>'; }).join('');
      return '<details class="model"><summary>' + (label || (x.basis === 'points' ? 'Short answer' : 'Model answer')) + ' <span class="how">about ' + seconds(x.a) + ' seconds, ' + BASIS[x.basis] + '</span></summary>' + a + (x.detail || []).map(block).join('') +
        (x.c ? '<div class="written"><b>The commands in writing</b><ul>' + x.c.map(function (c) { return '<li>' + command(c) + '</li>'; }).join('') + '</ul></div>' : '') +
        (x.own ? '<p class="own"><b>Add your own detail:</b> ' + txt(x.own) + '</p>' : '') + sources(x.s) + (why ? '<p class="srcs"><b>Why this tag:</b> ' + txt(why) + '</p>' : '') + '</details>';
    }
    // The key terms of a topic with their one-line meaning from the term cards, closed until tapped. Without the cards (in Node) it is not drawn.
    function keyTerms(ids) {
      var mine = (ids || []).map(function (id) { return cards[id]; }).filter(Boolean);
      return mine.length ? '<details class="model terms"><summary>' + fmt(say('terms', 'Key terms')) + ' <span class="how">' + mine.map(function (c) { return esc(c.term); }).join(', ') + '</span></summary>' +
        table(['Term', 'In one line'], mine.map(function (c) { return ['<b>' + fmt(c.term) + '</b>', fmt(c.short)]; }), null, 'next') + '</details>' : '';
    }
    // Where other guides on this site go deeper: "guide#t-topic" or "guide#p-pattern". Without the other guides (in Node) it is not drawn.
    function place(k) {
      var all = (typeof window !== 'undefined' && window.INTERVIEW) || {}, at = k.split('#'), g = all[at[0]];
      var t = g && (g.topics || []).filter(function (x) { return 't-' + x.id === at[1]; })[0], p = g && (g.patterns || []).filter(function (x) { return 'p-' + x.id === at[1]; })[0];
      return t || p ? { title: t ? t.title : p.name.replace(/^\d+\. /, ''), guide: g.name, href: 'interview.html?guide=' + at[0] + '#' + at[1] } : null;
    }
    function alsoSee(keys) {
      var links = (keys || '').split(/\s+/).filter(Boolean).map(page.place || place).filter(Boolean).map(function (x) { return '<a href="' + esc(x.href) + '">' + fmt(x.title) + '</a> (' + esc(x.guide) + ')'; });
      return links.length ? '<p class="srcs also"><b>More on this site:</b> ' + links.join(', ') + '</p>' : '';
    }
    // ---------------- the two study modes (page.mode, set by subject.html): quick review and deep dive
    // A question to answer out loud first: a timer, then the answer on a tap, then the points to tick (when there are any)
    // and a rating. wire() runs the timer and records the rating in the answer log (kind say, id: key).
    function recall(key, q, inside, points) { return recallHtml(key, fmt(q), inside, (points || []).map(txt)); }
    // The first sentence of an answer, the one line to say; the rest stays closed.
    function oneLine(a) {
      var m = String(a).match(/^.+?[.!?]["\])]*(?=\s+["\[A-Z`]|$)/);
      var first = m ? m[0] : String(a), rest = String(a).slice(first.length).replace(/^\s*(\[\[[^\]]+\]\]\s*)+/, function (x) { first += x; return ''; }).trim();
      return '<p>' + txt(first) + '</p>' + (rest ? '<details class="model more"><summary>More</summary><p>' + txt(rest) + '</p></details>' : '');
    }
    // Follow-up questions, each closed until tapped.
    function follows(next, head) {
      return has(next) ? '<h4>' + fmt(head || say('next', 'Then they ask')) + '</h4><ol class="rows follow">' + next.map(function (x) {
        return '<li class="item"><details class="model"><summary>' + fmt(x.q) + '</summary>' + oneLine(x.a) + '</details></li>';
      }).join('') + '</ol>' : '';
    }
    // In a step of a plan the follow-ups are said in the block's last step, after its quiz, so the quick review keeps them closed.
    function followsIn(next) {
      if (!has(next) || !page.plan) return follows(next);
      return '<details class="model more"><summary>' + fmt(say('next', 'Then they ask')) + ' <span class="how">' + next.length + (next.length === 1 ? ' follow-up' : ' follow-ups') + ', said after the quiz</span></summary>' + follows(next) + '</details>';
    }
    // Traps: the first three, the rest closed.
    function traps(items, head) {
      if (!has(items)) return '';
      return '<h4>' + fmt(head || 'Traps') + '</h4>' + list(items.slice(0, 3)) + (items.length > 3 ? '<details class="model more"><summary>' + (items.length - 3) + ' more</summary>' + list(items.slice(3)) + '</details>' : '');
    }
    function stateChip() { return '<span class="state" data-state></span>'; }
    function topic(t) {
      // The likely question with its answer. It comes last, or right after the first line in a guide with levels (G.answerFirst).
      var qa = '<h4>' + fmt(say('ask', 'Likely question')) + '</h4><p class="ask">' + fmt(t.q) + '</p>' + answer(t);
      var head = '<article class="card item' + (page.mode ? ' mode-' + page.mode : '') + '" id="' + pre + 't-' + t.id + '" data-imp="' + t.imp + '"><div class="ih"><h3>' + fmt(t.title) + '</h3>' + (page.mode ? stateChip() : '') + tag(t.imp) + '</div>';
      // Sources are numbered in the order their texts are drawn, so the parts are drawn in the order they appear.
      function why() { return t.why ? '<details class="why"><summary>Why this tag</summary><p>' + txt(t.why) + '</p></details>' : ''; }
      var key = G.id + '#t-' + t.id, short = t.short ? '<div class="callout"><span class="label">In 30 seconds</span><p>' + txt(t.short) + '</p></div>' : '';
      // Quick review: the question first; the 30-second answer and the full one on a tap; what they ask next, each closed;
      // the traps; and the deep dive of this topic closed at the end, one tap away.
      if (page.mode === 'quick') {
        var deep = '<p class="what">' + txt(t.what) + '</p>' + why() + keyTerms(t.terms) + parts(t, true) + (has(t.deep) ? '<h4>' + fmt(say('deep', 'Go deeper')) + '</h4>' + list(t.deep) : '') + alsoSee(t.see);
        return head + recall(key, t.q, (short || '<p class="what">' + txt(t.what) + '</p>') + answer(t, 'The full answer'), t.points) + followsIn(t.next) + traps(t.breaks) +
          '<details class="model more"><summary>Deep dive <span class="how">what it is, how it works, examples</span></summary>' + deep + '</details></article>';
      }
      // Deep dive: teach first (what it is, why it is asked, the terms, how it works, examples, what breaks, deeper points),
      // then test: the question out loud with its answer on a tap, then what they ask next, each closed.
      if (page.mode === 'deep') {
        return head + '<p class="what">' + txt(t.what) + '</p>' + (t.why ? '<p class="whyjob"><b>Why it is asked:</b> ' + txt(t.why) + '</p>' : '') + keyTerms(t.terms) + parts(t) +
          (has(t.deep) ? '<h4>' + fmt(say('deep', 'Go deeper')) + '</h4>' + list(t.deep) : '') + alsoSee(t.see) +
          '<div class="test-after"><h4>Now test yourself</h4>' + recall(key, t.q, short ? short + answer(t, 'The full answer') : answer(t, 'The answer').replace('<details class="model">', '<details class="model" open>'), t.points) + followsIn(t.next) + '</div></article>';
      }
      return head + '<p class="what">' + txt(t.what) + '</p>' + why() + keyTerms(t.terms) + (G.answerFirst ? qa : '') + parts(t) +
        // Two more parts a topic may have: what they ask next, with short answers, and a deeper level that stays closed until tapped.
        (has(t.next) ? '<h4>' + fmt(say('next', 'What they ask next')) + '</h4>' + table(say('nextHead', ['If they ask', 'Say']), t.next.map(function (x) { return ['<span class="see">' + fmt(x.q) + '</span>', txt(x.a)]; }), null, 'next') : '') +
        (G.answerFirst ? '' : qa) +
        (has(t.deep) ? '<details class="model deep"><summary>' + fmt(say('deep', 'Go deeper')) + ' <span class="how">' + t.deep.length + (t.deep.length === 1 ? ' point' : ' points') + '</span></summary>' + list(t.deep) + '</details>' : '') + alsoSee(t.see) + '</article>';
    }
    // The body of a topic between its first lines and what they ask next: lists, tables, code, how it breaks and how to check it.
    // noBreaks leaves out how it breaks, for a quick review that shows the traps already.
    function parts(t, noBreaks) {
      return (own.more ? '<h4>' + fmt(own.more) + '</h4>' : '') +
        (t.diagram ? '<div data-diagram="' + esc(t.diagram) + '"></div>' : '') +
        (t.table ? table(t.table.head, t.table.rows.map(function (r) { return r.map(txt); })) : '') +
        (t.more || []).map(block).join('') +
        (t.ex ? '<h4>' + fmt(t.ex.label) + '</h4><pre><code>' + esc(t.ex.code) + '</code></pre>' + (t.ex.note ? '<p class="small">' + txt(t.ex.note) + '</p>' : '') : '') +
        (t.breaks && t.breaks.length && !noBreaks ? '<h4>' + fmt(say('breaks', 'How it breaks')) + '</h4>' + list(t.breaks) : '') +
        (t.checks || t.cmds ? '<h4>' + fmt(say('checks', 'How to check it')) + '</h4>' + (t.checks ? list(t.checks) : '') + (t.cmds ? '<dl class="cmds">' + t.cmds.map(function (c) { return '<div><dt>' + command(c.c) + '</dt><dd>' + txt(c.m) + '</dd></div>'; }).join('') + '</dl>' : '') : '');
    }
    function question(q, i) {
      return '<li class="item" id="' + pre + q.id + '" data-imp="' + q.imp + '"><div class="ih"><p class="ask"><span class="n">' + (i + 1) + '.</span> ' + fmt(q.q) + '</p>' + tag(q.imp) + '</div>' + answer(q, null, q.why) + '</li>';
    }
    // A question pattern: how it sounds, the frame to answer with, and its questions.
    function pattern(p) {
      return '<div class="card" id="' + pre + 'p-' + p.id + '"><h3>' + fmt(p.name) + '</h3><p class="what">' + txt(p.ask) + '</p><div class="callout"><span class="label">The frame</span><ol>' + p.frame.map(function (f) { return '<li>' + txt(f) + '</li>'; }).join('') + '</ol></div>' +
        (p.word ? '<p>' + txt(p.word) + '</p>' : '') + (p.table ? table(p.table.head, p.table.rows.map(function (r) { return r.map(txt); })) : '') +
        '<ol class="rows">' + p.qs.map(question).join('') + '</ol></div>';
    }
    // A case. A step may show an example output (code). In a simulation (sim: true) every step stays closed, so the
    // reader says the next check first and then gets the output, as in an interview.
    function scenario(s) {
      return '<li class="item" id="' + pre + s.id + '" data-imp="' + s.imp + '"><div class="ih"><h4>' + fmt(s.title) + '</h4>' + tag(s.imp) + '</div><p class="says">"' + fmt(s.says) + '"</p>' +
        '<details class="model"><summary>' + fmt(s.sim ? say('sim', 'Start the case') : say('steps', 'Order of checks')) + ' <span class="how">' + s.steps.length + ' steps</span></summary>' + (s.first ? '<p><b>Ask first:</b> ' + txt(s.first) + '</p>' : '') +
        (s.ex ? '<h4>' + fmt(s.ex.label) + '</h4><pre><code>' + esc(s.ex.code) + '</code></pre>' : '') + '<ol class="steps">' + s.steps.map(function (x) {
          if (typeof x === 'string') return '<li>' + txt(x) + '</li>';
          var step = '<b>' + fmt(x.do) + '</b>' + (x.cmd ? '<span class="cmd">' + command(x.cmd) + '</span>' : '') + (x.code ? '<pre><code>' + esc(x.code) + '</code></pre>' : '') + ' <span class="tells">' + txt(x.tells) + '</span>';
          return '<li>' + (s.sim ? '<details class="model"><summary>' + fmt(say('simStep', 'Say your next check, then open')) + '</summary>' + step + '</details>' : step) + '</li>';
        }).join('') + '</ol><p class="fix"><b>' + fmt(say('fix', 'Then:')) + '</b> ' + txt(s.fix) + '</p>' + (s.tell ? '<p><b>' + fmt(say('tell', 'Tell the customer:')) + '</b> "' + txt(s.tell) + '"</p>' : '') + sources(s.s) + '</details></li>';
    }
    return { has: has, say: say, cite: cite, txt: txt, list: list, table: table, topic: topic, question: question, pattern: pattern, scenario: scenario,
      recall: recall, follows: follows, traps: traps };
  }

  // ------------------------------------------------------------ the whole guide as HTML text
  // opts.mode, 'quick' or 'deep', draws every topic in that study mode, with a switch between the two; without it, the full
  // layout of before.
  function build(G, opts) {
    var S = G.sources, order = [], number = {}, body = '', nav = [], mode = opts && opts.mode;
    var pn = pen(G, { order: order, number: number, mode: mode }), has = pn.has, say = pn.say, cite = pn.cite, txt = pn.txt, list = pn.list, table = pn.table, topic = pn.topic, question = pn.question, pattern = pn.pattern, scenario = pn.scenario;
    function section(id, title, sub, html, links, short) {
      nav.push({ id: id, title: title, short: short || title, links: links || [] });
      body += '<section class="topic" id="' + id + '" data-topic="' + esc(G.topic || G.id) + '"><div class="topic-head"><span class="num">' + nav.length + '</span><div><h2>' + esc(title) + '</h2>' +
        (sub ? '<p class="sub">' + fmt(sub) + '</p>' : '') + '</div></div>' + html + '</section>';
    }
    function index(items) {
      return '<ul class="index">' + items.map(function (x) { return '<li data-imp="' + x.imp + '"><a href="#' + x.id + '"><span class="dot dot-' + x.imp + '" aria-hidden="true"></span>' + fmt(x.t) + '</a></li>'; }).join('') + '</ul>';
    }

    // 1. Quick review
    section('quick', 'Quick review', say('quickSub', 'Read this first, and again right before the call.'),
      '<div class="card"><h3>The ' + G.ideas.length + ' ideas to know</h3><ol class="ideas">' + G.ideas.map(function (x) {
        return '<li data-imp="' + x.imp + '"><div class="ih"><b>' + fmt(x.t) + '</b>' + tag(x.imp) + '</div>' + txt(x.d) + '</li>';
      }).join('') + '</ol></div>' +
      (has(G.patternLines) ? '<div class="card"><h3>' + fmt(say('patternLines', 'The three question patterns')) + '</h3><p class="muted small">' + fmt(say('patternLinesSub', 'Listen for the pattern. It tells you how to start.')) + '</p>' + table(say('patternLinesHead', ['Pattern', 'What to say first']), G.patternLines.map(function (x) { return ['<b>' + fmt(x.t) + '</b>', txt(x.d)]; })) + '</div>' : '') +
      // The third column is a command (cmd), or plain words (do).
      (has(G.symptoms) ? '<div class="card"><h3>' + fmt(say('symptoms', 'If you see X, check Y first')) + '</h3>' + table(say('symptomsHead', ['If you see', 'Check first', 'With this command']), G.symptoms.map(function (x) {
        return ['<span class="see">' + fmt(x.see) + '</span> ' + tag(x.imp), txt(x.check) + (x.s ? cite(x.s) : ''), x.do ? txt(x.do) : command(x.cmd)];
      }), G.symptoms.map(function (x) { return x.imp; }), 'symptoms') + '</div>' : ''));

    // 2. How to answer
    section('answer', 'How to answer', say('answerSub', COUNT[G.method.steps.length] + ' steps that work for every troubleshooting question.'),
      '<div class="card"><p>' + txt(G.method.intro) + '</p><ol class="plain">' + G.method.steps.map(function (x) {
        return '<li data-imp="' + x.imp + '"><div class="ih"><b>' + fmt(x.t) + '</b>' + tag(x.imp) + '</div>' + txt(x.d) + '</li>';
      }).join('') + '</ol>' + (G.method.table ? '<h3>' + fmt(G.method.table.title) + '</h3>' + table(G.method.table.head, G.method.table.rows.map(function (r) { return r.map(txt); })) + (G.method.table.note ? '<p class="muted small">' + txt(G.method.table.note) + '</p>' : '') : '') + '<h3>Sentences you can use</h3>' + list(G.method.phrases) + '<div class="callout tip"><span class="label">Tip</span><p>' + txt(G.method.tip) + '</p></div></div>');

    // 3. Topics
    function inGroup(items, id) { return items.filter(function (x) { return x.group === id; }); }
    section('topics', 'Topics', say('topicsSub', 'What it is, how it breaks, how to check it, and one likely question.'),
      '<div class="card index-card">' + G.topicGroups.map(function (g) {
        return '<h4>' + esc(g.title) + '</h4>' + index(inGroup(G.topics, g.id).map(function (t) { return { id: 't-' + t.id, imp: t.imp, t: t.title.split(':')[0] }; }));
      }).join('') + '</div>' + G.topicGroups.map(function (g) {
        return '<h3 class="group" id="g-' + g.id + '">' + esc(g.title) + '</h3>' + inGroup(G.topics, g.id).map(topic).join('');
      }).join(''), G.topicGroups.map(function (g) { return { id: 'g-' + g.id, t: g.title }; }));

    // 4. Commands. A guide may add a drill: groups { title, rows: [{ q: the task or question,
    // c: one command or a list, m: a note, or the whole answer if there is no command }] }.
    // The question stands open and the answer stays closed, so the reader says it first.
    function drill(groups) {
      return '<div class="card" id="drill"><h3>' + fmt(say('drill', 'Say the command')) + '</h3><p class="what">' + txt(say('drillSub', 'Read the task, say the command, then open it.')) + '</p>' + groups.map(function (g) {
        return '<h4>' + esc(g.title) + '</h4><ul class="rows say">' + g.rows.map(function (r) {
          return '<li class="item" data-imp="' + r.imp + '"><details class="model"><summary>' + fmt(r.q) + ' ' + tag(r.imp) + '</summary><p>' + [].concat(r.c || []).map(function (c) { return '<span class="cmd">' + command(c) + '</span>'; }).join('') + (r.m ? txt(r.m) : '') + (r.s ? ' ' + cite(r.s) : '') + '</p></details></li>';
        }).join('') + '</ul>';
      }).join('') + '</div>';
    }
    if (has(G.commands)) section('commands', 'Commands by question', 'What you want to know, and the command that tells you.',
      G.commands.map(function (g, i) {
        return '<div class="card" id="c-' + (i + 1) + '"><h3>' + fmt(g.q) + '</h3>' + table(['Command', 'What it tells you'], g.rows.map(function (r) { return [command(r.c) + ' ' + tag(r.imp), txt(r.m)]; }), g.rows.map(function (r) { return r.imp; }), 'commands') + '</div>';
      }).join('') + (has(G.drill) ? drill(G.drill) : ''), G.commands.map(function (g, i) { return { id: 'c-' + (i + 1), t: g.q }; }).concat(has(G.drill) ? { id: 'drill', t: say('drill', 'Say the command') } : []), 'Commands');

    // 5. Patterns
    if (has(G.patterns)) section('patterns', say('patterns', 'Three question patterns'), say('patternsSub', 'Most hard questions follow one of these. Learn the frame, then practice the questions.'),
      G.patterns.map(pattern).join(''), G.patterns.map(function (p) { return { id: 'p-' + p.id, t: p.name }; }), 'Patterns');

    // 6. Scenarios
    if (has(G.scenarios)) section('scenarios', say('scenarios', 'Troubleshooting scenarios'), say('scenariosSub', G.scenarios.length + ' cases. Say your order of checks first, then open it.', G.scenarios.length),
      '<div class="card index-card">' + G.scenarioGroups.map(function (g) {
        return '<h4>' + esc(g.title) + '</h4>' + index(inGroup(G.scenarios, g.id).map(function (s) { return { id: s.id, imp: s.imp, t: s.title }; }));
      }).join('') + '</div>' + G.scenarioGroups.map(function (g) {
        return '<div class="card" id="g-' + g.id + '-cases"><h3>' + esc(g.title) + '</h3><ol class="rows">' + inGroup(G.scenarios, g.id).map(scenario).join('') + '</ol></div>';
      }).join(''), G.scenarioGroups.map(function (g) { return { id: 'g-' + g.id + '-cases', t: g.title }; }), say('scenariosShort', say('scenarios', 'Scenarios')));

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
    section('practice', 'Practice questions', say('practiceSub', G.practice.length + ' questions, easy to hard. The answers are in the next section.', G.practice.length), practice(function (x, n) {
      return '<li class="item" id="q-' + n + '" data-imp="' + x.imp + '"><div class="ih"><p class="ask"><span class="n">' + n + '.</span> ' + fmt(x.q) + '</p>' + tag(x.imp) + '</div><a class="jump" href="#a-' + n + '">Answer ' + n + '</a></li>';
    }), null, 'Practice');
    section('answers', 'Answers', 'Short answers to the ' + G.practice.length + ' practice questions.', practice(function (x, n) {
      return '<li class="item" id="a-' + n + '" data-imp="' + x.imp + '"><p class="small muted"><span class="n">' + n + '.</span> ' + fmt(x.q) + '</p><p class="ans">' + txt(x.a) + '</p><a class="jump" href="#q-' + n + '">Back to question ' + n + '</a></li>';
    }));

    // 10. Sources, in the guide's own groups first, then by publisher, with the numbers used in the text
    var GROUPS = (G.sourceGroups || []).map(function (name) { return [name, { test: function (u, k) { return S[k].g === name; } }]; }).concat([
      ['AWS documentation', /^https:\/\/(docs\.)?aws\.amazon\.com\//], ['AWS Knowledge Center', /^https:\/\/repost\.aws\//], ['Linux man pages', /^https:\/\/man7\.org\//],
      ['MDN web docs', /^https:\/\/developer\.mozilla\.org\//], ['Docker documentation', /^https:\/\/(docs\.docker\.com|raw\.githubusercontent\.com\/moby)\//], ['Ubuntu documentation', /ubuntu\.com\//], ['Amazon on interviews', /^https:\/\/www\.aboutamazon\.com\//], ['Other official documentation', /./]
    ]), left = order.slice();
    section('sources', 'Sources', say('sourcesSub', order.length + ' official pages. Each one was opened and checked on ' + G.checked + '.', order.length),
      '<div class="card" data-nogloss>' + GROUPS.map(function (g) {
        var mine = left.filter(function (k) { return g[1].test(S[k].u, k); });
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
    // The parts to do when there is little time, by their number on this page: the patterns and the scenarios, or else the topics.
    var parts = nav.map(function (s, i) { return s.id === 'patterns' || s.id === 'scenarios' ? i + 1 : 0; }).filter(Boolean);
    var intro = '<h1>' + esc(G.title) + '</h1><p class="lead">' + fmt(G.lead) + '</p><div class="callout tip"><span class="label">How to use this page</span><ul>' +
      '<li><b>Little time?</b> Read part 1. Then switch on <b>Only More important</b> and do part' + (parts.length > 1 ? 's ' + parts.join(' and ') : ' ' + (parts[0] || 3)) + '.</li>' +
      '<li><b>Say your answer out loud</b> before you open the model answer.</li>' +
      '<li><b>Small numbers</b> are sources. ' + fmt(say('sourcesTip', 'Tap one to open the official page.')) + '</li>' +
      '<li><b>Tags:</b> ' + tag('more') + ' ' + tag('less') + ' ' + tag('skip') + '</li></ul></div>';
    var filter = '<button type="button" class="small" data-tool="more" aria-pressed="false">Only More important</button>';
    var modes = mode ? '<div class="mode-switch" role="group" aria-label="How to study it"><button type="button" data-mode="quick" aria-pressed="' + (mode === 'quick') + '">Quick review</button><button type="button" data-mode="deep" aria-pressed="' + (mode === 'deep') + '">Deep dive</button></div>' : '';
    var tools = modes + '<div class="iv-tools">' + filter + '<button type="button" class="small" data-tool="open" aria-pressed="false">Open all answers</button></div>';
    return { intro: intro + tools, body: body, side: tools + side, bar: '<div class="iv-links">' + bar + '</div>' + filter, used: order };
  }

  // The full layout: contents list on wide screens, a bar with the sections on an iPad or a phone.
  function layout(G, opts) {
    var b = build(G, opts);
    return '<nav class="iv-bar" aria-label="Sections">' + b.bar + '</nav>' +
      '<main class="wide"><div class="guide"><aside class="toc-side" aria-label="Sections">' + b.side + '</aside><div class="guide-body">' + b.intro + b.body +
      '<footer class="note">' + fmt((G.labels || {}).footer || 'Unofficial study notes. Original practice, not an employer\'s questions. Not affiliated with any employer or vendor named here. The commands were checked against the documentation, not on a live server.') + '</footer></div></div></main>';
  }

  // ------------------------------------------------------------ behavior
  // store (optional): { get(key), set(key, value) } remembers the filter on this device. store.log: the answer log, if the page
  // has read it already. Returns { reveal(el) }: shows a part that is closed or hidden by the filter, and goes to it.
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
    // keep: false leaves the setting on this device as it is, for a link that has to show a hidden part.
    function setMore(on, keep) { root.classList.toggle('only-more', on); press('more', on); if (store && keep !== false) store.set('more', on); }
    // The tags (data-imp) are on the items. A list, a table or a card whose items are all Less important or Can skip gets the tag
    // too, with its heading, so the filter leaves no heading without a text. When nothing of a numbered part is left, it says so.
    (function lift() {
      function list(x) { return Array.prototype.slice.call(x); }
      function low(e) { var i = e.getAttribute('data-imp'); return i === 'less' || i === 'skip'; }
      function allLow(els) { return els.length > 0 && els.every(low); }
      function tag(e) { if (!e.hasAttribute('data-imp')) e.setAttribute('data-imp', 'less'); }
      function withHead(e) { tag(e); var h = e.previousElementSibling; if (h && /^H[2-5]$/.test(h.tagName)) tag(h); }
      all('ul.index, .rows').forEach(function (l) { if (allLow(list(l.children))) withHead(l); });
      all('.tw').forEach(function (w) { if (allLow(list(w.querySelectorAll('tbody > tr')))) withHead(w); });
      // What introduces a card (its heading and the line under it) goes when the rest goes.
      all('.card').forEach(function (c) { if (allLow(list(c.children).filter(function (e) { return !/^H[2-5]$/.test(e.tagName) && !e.matches('.ih, p.what, p.muted, p.small'); }))) tag(c); });
      all('h3.group').forEach(function (h) {
        for (var mine = [], e = h.nextElementSibling; e && !e.matches('h3.group'); e = e.nextElementSibling) mine.push(e);
        if (allLow(mine)) tag(h);
      });
      secs.forEach(function (x) {
        if (!allLow(list(x.children).filter(function (e) { return !e.classList.contains('topic-head'); }))) return;
        x.querySelector('.topic-head').insertAdjacentHTML('afterend', '<p class="only-note muted">Everything in this part is Less important, so the filter hides it. <button type="button" class="linkish" data-show-all>Show it</button></p>');
      });
    })();
    function setOpen(on) { all('details.model').forEach(function (d) { d.open = on; }); press('open', on, on ? 'Close all answers' : 'Open all answers'); }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tool]');
      if (e.target.closest('[data-show-all]')) { setMore(false); spy(); return; }
      if (!b) return;
      var on = b.getAttribute('aria-pressed') !== 'true';
      steady(function () { if (b.getAttribute('data-tool') === 'more') setMore(on); else setOpen(on); });
      spy();
    });

    // Saying an answer out loud (recall() above): a timer, the answer on a tap, then a rating. Each rating goes to the answer
    // log ({ kind: 'say', id: key, rate, secs, of, pts }), like a quiz answer, so the laptop, the iPad and the voice quiz agree
    // on what to say again. learn/review.js said() reads them back, with the older ones that only this browser has (state.said).
    var Prep = typeof window !== 'undefined' && window.Prep, SAID = {};
    function readSaid(log) { var L = window.Learn, s = Prep.load(); SAID = L && L.said ? L.said(log || s.log, s.said) : s.said || {}; }
    if (Prep) readSaid(store && store.log);
    function lastSaid(key) { var l = SAID[key]; return l && l.length ? l[l.length - 1] : null; }
    function clock(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function paintSaid(box) {
      var last = lastSaid(box.getAttribute('data-say')), art = box.closest('.item'), chip = art && art.querySelector('.ih [data-state]');
      all('[data-say="' + box.getAttribute('data-say') + '"] [data-r]').forEach(function (b) { b.setAttribute('aria-pressed', last && last.r === b.getAttribute('data-r') ? 'true' : 'false'); });
      if (chip) { var st = !last ? 'new' : last.r === 'got' ? 'got' : 'learning'; chip.textContent = { new: 'New', got: 'Got it', learning: 'Learning' }[st]; chip.className = 'state state-' + st; }
      // The points left out last time are marked, so they get the attention this time.
      Array.prototype.forEach.call(box.querySelectorAll('[data-pt]'), function (c) { c.closest('li').classList.toggle('missed-last', !!(last && last.pts && last.pts.indexOf(+c.getAttribute('data-pt')) < 0)); });
    }
    function stopTimer(box) {
      var b = box.querySelector('[data-timer]');
      if (!b || !b.running) return;
      clearInterval(b.running); b.running = 0;
      var secs = Math.round((Date.now() - b.started) / 1000);
      box.setAttribute('data-secs', secs); b.textContent = 'You took ' + clock(secs) + '. Again';
    }
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-timer]'), r = e.target.closest('[data-r]'), box;
      if (t) {
        box = t.closest('[data-say]');
        if (t.running) { stopTimer(box); return; }
        t.started = Date.now(); box.removeAttribute('data-secs'); t.textContent = '0:00 Stop';
        t.running = setInterval(function () { t.textContent = clock(Math.round((Date.now() - t.started) / 1000)) + ' Stop'; }, 1000);
        return;
      }
      if (!r || !Prep) return;
      box = r.closest('[data-say]'); stopTimer(box);
      var key = box.getAttribute('data-say'), boxes = box.querySelectorAll('[data-pt]'), rec = { r: r.getAttribute('data-r'), at: new Date().toISOString() };
      if (box.getAttribute('data-secs')) rec.secs = +box.getAttribute('data-secs');
      if (boxes.length) { rec.of = boxes.length; rec.pts = Array.prototype.filter.call(boxes, function (c) { return c.checked; }).map(function (c) { return +c.getAttribute('data-pt'); }); }
      Prep.record({ kind: 'say', id: key, rate: rec.r, secs: rec.secs, of: rec.of, pts: rec.pts });
      (SAID[key] = SAID[key] || []).push(rec);
      paintSaid(box);
      var note = box.querySelector('[data-rated]');
      if (note) note.textContent = rec.r === 'got' ? ' Saved.' : ' Saved. It comes back in your review.';
      root.dispatchEvent(new CustomEvent('said', { detail: { key: key, r: rec.r } }));
    });
    // Opening the answer stops the timer.
    root.addEventListener('toggle', function (e) {
      var d = e.target, box = d.classList && d.classList.contains('reveal') && d.open && d.closest('[data-say]');
      if (box) stopTimer(box);
    }, true);
    function paintAllSaid() { all('[data-say]').forEach(paintSaid); }
    paintAllSaid();
    // The answers of the other devices, when the page has not read the log.
    if (Prep && Prep.answers && !(store && store.log) && all('[data-say]').length) Prep.answers(function (log) { readSaid(log); paintAllSaid(); });

    // A link to a hidden or closed item shows it first.
    function reveal(el, where) {
      for (var d = el.closest('details'); d; d = d.parentNode.closest('details')) d.open = true;
      if (!shown(el) && root.classList.contains('only-more')) setMore(false, false);
      room();
      el.scrollIntoView(where || true);
    }
    function show() {
      var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el && root.contains(el)) reveal(el);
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

    if (store && store.get('more')) setMore(true, false);
    spy();
    show();
    return { reveal: reveal };
  }

  var api = { build: build, layout: layout, wire: wire, pen: pen, recallHtml: recallHtml, rateHtml: rateHtml };
  if (typeof window !== 'undefined') window.InterviewGuide = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
