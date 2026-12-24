// The page for the last 10 minutes before an interview (brief.html): one screen, or one printed page.
//   brief.html?card=<id> or job=<family>, with kind= and time=, or mix=<name>. An address without a plan shows the plan opened last.
// The parts are drawn by functions from data to HTML (window.BriefPage), which tests/brief-test.js runs without a browser.
// The stories are read from this device's storage and are only shown: this page sends nothing of them.
(function () {
  'use strict';
  var TOP = 6, AGAIN = 5, STORIES = 5, WORDS = 12;
  function P() { return window.Prep; }
  function SP() { return window.StudyPlan; }
  function A() { return window.Ask; }
  function esc(s) { return P().esc(s); }

  // ------------------------------------------------------------ cues
  function plain(html) {
    return String(html || '').replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<\/(p|li|h\d|div)>/g, '. ').replace(/<[^>]+>/g, '')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  }
  function words(s) { return s.split(/\s+/).filter(Boolean).length; }
  function sentences(s) { return s.replace(/([.!?]["”)]?)\s+(?=["“(]?[A-Z0-9])/g, '$1\n').split('\n'); }
  // A text that points back to something, or breaks off, does not make sense alone.
  var BACK = /^(this|that|these|those|it|its|it's|they|their|them|he|she|then|so|and|but|or|nor|also|too|because|which|such|here|second|third|fourth|finally|next|otherwise|instead|same|both|each one|either|neither|the (first|second|third|other|others|rest|last|same|latter|former)|one more|another|yes|no|(for|in|with|on|at|of|to) (each|both|these|those|this|that|them|it))\b/i;
  var CUT = /\b(a|an|the|of|to|and|or|but|with|for|in|on|at|by|from|as|that|which|is|are|be|than|then|its|their|your|not|if|when|so)$/i;
  function whole(s) {
    var n = words(s);
    if (n < 3 || n > WORDS || BACK.test(s) || CUT.test(s) || /[:;,(\[\-]$/.test(s) || /\b(above|below)\b|\[|\]|\.\.\./i.test(s)) return false;
    if ((s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length) return false;
    return (s.match(/"/g) || []).length % 2 === 0 && (s.match(/“/g) || []).length === (s.match(/”/g) || []).length;
  }
  function trim(s) { return s.trim().replace(/[.;:,]+$/, '').replace(/[.]+(["”])$/, '$1'); }
  // The main clause of a longer sentence, where the rest can go without loss of sense.
  function clause(s) {
    var out = [], m, re = /; |: |, (?=so |because |and then |but |which |then )| because | so that /g;
    var subordinate = /^(if|when|for|after|before|in|on|once|with|while|as|since|until|unless|although|though|to|by|from|at|during|without|where|whether)\b/i;
    while ((m = re.exec(s))) {
      var head = trim(s.slice(0, m.index));
      // A head that announces a list ("Check three things") says nothing without it.
      if (subordinate.test(head) || words(head) < 4 || (m[0] === ': ' && /\b(two|three|four|five|six|these|this|following|things|questions|parts|steps|ways|is|are)\b/i.test(head))) continue;
      out.push(head);
    }
    return out.reverse().filter(whole)[0] || '';
  }
  // Many key points start with a name in bold ("Key unique first."). The names of the first points, side by side, are the plan of
  // the answer: "Now · One project · Why this job".
  function names(points) {
    var out = [], n = 0;
    (points || []).slice(0, 4).some(function (p) {
      var m = /^\s*(?:<p>)?<(b|strong)>([\s\S]*?)<\/\1>/.exec(p), x = m ? trim(plain(m[2])) : '';
      if (!x || words(x) > 6 || n + words(x) > WORDS) return true;
      n += words(x); out.push(x);
      return false;
    });
    return out.length > 1 && !BACK.test(out[0]) ? out.join(' · ') : '';
  }
  // cue(q): at most 12 words, from the first key points; then from the short answer; then the name of the question.
  function cue(q) {
    var from = (q.points || []).slice(0, 4).concat([q.short]), i, j, l, s, c = names(q.points);
    if (c) return c;
    // A very short sentence says little, so the first pass wants 5 words.
    for (var min = 5; min >= 3; min -= 2) for (i = 0; i < from.length; i++) {
      l = sentences(plain(from[i]));
      for (j = 0; j < (i < from.length - 1 ? 1 : 3) && j < l.length; j++) {
        s = trim(l[j].replace(/\s*\([^()]*\)/g, ''));
        if (whole(s) && words(s) >= min) return s;
        c = clause(s);
        if (c) return c;
      }
    }
    return plain(q.title).split(/\s+/).slice(0, WORDS).join(' ');
  }

  // ------------------------------------------------------------ the interview in one line
  var ABOUT = {
    recruiter: { long: '15 to 30 minutes', who: 'a recruiter' },
    test: { long: '30 to 90 minutes', who: 'no one, you are on your own' },
    tech: { long: '45 to 60 minutes', who: 'an engineer or a senior person in this work' },
    final: { long: '3 to 5 hours, in several talks', who: 'the hiring manager and the team' }
  };
  function head(o) {
    var c = o.card && SP().card(o.card), m = o.mix && SP().mixOf(o.mix), J = window.StudyMap.job(c ? c.job : o.job), K = SP().kind(m ? m.kind : o.kind) || SP().kind('tech'), a = ABOUT[K.id];
    var line = [c ? c.title : J ? J.name : o.mix || '', c ? c.employer : '', K.name].filter(Boolean).map(esc).join(' · ');
    return '<div class="head"><h1>Last 10 minutes</h1><button class="btn noprint" type="button" data-print>Print</button></div>' +
      '<p class="one-line"><b>' + line + '</b><br>Takes about ' + a.long + '. Usually with ' + a.who + '.</p>';
  }

  // ------------------------------------------------------------ questions
  // top: the most asked questions of this round. again: those rated Not yet that are not in top.
  function picks(o) {
    var l = A().list(o), now = l.filter(function (x) { return !x.later; }), top = now.concat(l.filter(function (x) { return x.later; })).slice(0, TOP).map(function (x) { return x.ref; });
    var again = l.map(function (x) { return x.ref; }).filter(function (r) { return top.indexOf(r) < 0 && A().state(r) === 'again'; }).slice(0, AGAIN);
    return { top: top, again: again };
  }
  function item(ref, o) {
    var q = A().q(ref, o);
    if (!q) return '';
    return '<li><details><summary><b>' + esc(q.ask) + '</b><span class="cue">' + esc(cue(q)) + (A().state(ref) === 'again' ? '<span class="flag">Not yet</span>' : '') + '</span></summary>' +
      '<div class="short">' + q.short + '</div></details></li>';
  }
  function section(title, inside) { return '<section><h2>' + title + '</h2>' + inside + '</section>'; }
  function cards(items) { return '<ul class="card2">' + items.join('') + '</ul>'; }

  // ------------------------------------------------------------ stories
  // The prompts of behavioral.html about the person (intro, why, leaving, strengths, weakness): answers, but not stories.
  var YOU = { intro: ['all-b02'], why: ['all-b04', 'dct-b11', 'all-b05', 'p12', 'cb-09', 'nf-04', 'dcc-b25'], leaving: ['all-b01'], strengths: ['all-b11', 'pm-s18', 'pm-s19'], weakness: ['all-b03', 'sef-p13'] };
  // Stories asked about most: the complex project, a conflict, a mistake, a hard problem, something made simpler.
  var WORK = ['all-b06', 'pm-s01', 'ae-p01', 'sef-p06', 'ana-b12', 'all-b07', 'sup-b19', 'ana-b13', 'pm-s13', 'pm-s09', 'dcc-b04', 'cc-02', 'p03', 'dct-b02', 'sup-b18', 'sef-p05', 'ana-b02',
    'sup-b02', 'dcc-b16', 'ae-p05', 'sup-b22', 'pm-s08', 'p10', 'cb-06', 'dcc-b21', 'dcc-b26', 'sup-b14', 'ana-b06'];
  var ORDER = { recruiter: YOU.intro.concat(YOU.why, YOU.leaving, YOU.strengths, WORK), tech: WORK, final: WORK.concat(YOU.why, YOU.strengths, YOU.weakness) };
  function text(v) { return typeof v === 'string' ? v.trim() : ''; }
  function short(t) {
    var x = text(t).replace(/^S(ituation)?:\s*/i, '').split(/(?:[.!?](?=\s|$)|\n)/)[0].replace(/\s+/g, ' ');
    x = x.charAt(0).toUpperCase() + x.slice(1);
    return x.length > 64 ? x.slice(0, 60).replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '...' : x;
  }
  // The saved stories that fit the round, the best ones first: [{ id, name }].
  function stories(beh, kind) {
    beh = beh || {};
    var out = [], order = ORDER[kind] || WORK;
    function add(id, pid, x) {
      if (!x || !['s', 't', 'a', 'r', 'text', 'st'].some(function (k) { return text(x[k]); })) return;
      var at = order.indexOf(pid);
      out.push({ id: id, name: text(x.title) || short(x.s || x.st || x.text || x.a || x.t || x.r), at: at < 0 ? order.length : at, n: out.length });
    }
    Object.keys(beh.stories || {}).forEach(function (k) { add('s:' + k, k.replace(/\.\d+$/, ''), beh.stories[k]); });
    (beh.bank || []).forEach(function (x) { if (x) add('b:' + x.id, '', x); });
    return out.sort(function (a, b) { return a.at - b.at || a.n - b.n; }).slice(0, STORIES).map(function (x) { return { id: x.id, name: x.name }; });
  }
  var PERSON = {
    recruiter: [['all-b02', 'Tell me about yourself.'], ['all-b04', 'Why do you want to work here, in this job?'], ['all-b01', 'Why did you leave your last job?']],
    other: [['all-b04', 'Why do you want to work here, in this job?'], ['all-b06', 'Walk me through the most complex project you led.'], ['all-b07', 'Tell me about a conflict with a coworker or another team.']]
  };
  function storyPart(beh, kind, role) {
    var l = stories(beh, kind), link = function (q, name) { return '<li><a href="' + esc(P().href('behavioral.html', q, role)) + '">' + esc(name) + '</a></li>'; };
    if (l.length) return section('Your stories', cards(l.map(function (x) { return link('story=' + encodeURIComponent(x.id), x.name || 'A story'); })));
    return section('Have an answer ready', cards((PERSON[kind] || PERSON.other).map(function (x) { return link('q=' + x[0], x[1]); })) +
      '<a class="more-link" href="' + esc(P().href('behavioral.html', '', role)) + '">My stories</a>');
  }

  // ------------------------------------------------------------ questions to ask them
  var WORKS = {
    'aws-support': 'the support cases', 'it-gov': 'the tickets', support: 'the customer problems', devops: 'the incidents and pipeline problems', 'dc-tech': 'the hardware and network faults', solutions: 'the customer problems',
    fde: 'the customer deployments', implementation: 'the customer accounts', gtm: 'the workflows to build', 'analytics-eng': 'the data models and reports', 'data-analyst': 'the questions you get from the business', 'data-eng': 'the data pipelines',
    'data-sci': 'the problems to model', 'ai-eng': 'the AI features in progress', swe: 'the projects in progress', bizops: 'the reports and process problems', controls: 'the schedule and cost problems', pm: 'the projects',
    procure: 'the purchases and suppliers', logistics: 'the supply and shipping problems', ie: 'the process problems', 'dc-capacity': 'the capacity questions', calls: 'the tasks'
  };
  function ask(o, kind, job) {
    var t = o.card && SP().cardText(o.card), m = o.mix && SP().mixOf(o.mix), work = WORKS[job] || 'the tasks';
    if (!t && m && m.card) t = SP().cardText(m.card);
    var given = kind !== 'test' && t && (t.ask || []).map(function (x) { return plain(x).replace(/\s*\[[^\]]*\]/g, '').replace(/^["“]|["”]$/g, '').trim(); }).filter(Boolean).slice(0, 3);
    if (given && given.length === 3) return given;
    return {
      recruiter: ['What are the next steps, and when will I hear back?', 'What will the next round test, and who will I meet?', 'What matters most in the person you hire?'],
      test: ['What comes after the test, and when will I hear back?', 'Who reads the result, and what do they look for?', 'What should I prepare for the next round?'],
      tech: ['What does a normal week look like in this job?', 'How does a new person learn your systems in the first months?', 'What is the hardest part of this job right now?'],
      final: ['What would make you say after 90 days that this hire went well?', 'Which of ' + work + ' would I take on first?', 'What are the next steps, and when will I hear back?']
    }[kind];
  }

  // ------------------------------------------------------------ the checklist
  var CHECKS = {
    video: ['Video call', ['Camera, microphone and the meeting link work.', 'The phone is silent and other apps are closed.', 'Light in front of you, and your eyes on the camera.', 'Water, paper and a pen are next to you.']],
    phone: ['Phone call', ['Phone charged, and the signal is good.', 'A quiet room, with the door closed.', 'The job posting and your notes are open.', 'You know your pay range and when you can start.']],
    test: ['Online test', ['Laptop on power, and a steady network.', 'You read the rules on tools and time.', 'Other apps and notifications are closed.', 'Paper and a pen, and nobody will interrupt.']],
    site: ['On site', ['You know the address, the door and whom to ask for.', 'You arrive 10 minutes early.', 'A photo ID, paper and a pen.', 'The phone is silent, and you have water.']]
  };
  var MODE = { recruiter: 'phone', test: 'test', tech: 'video', final: 'video' };
  function checklist(mode) { return '<ul class="card2 checks">' + CHECKS[mode][1].map(function (x) { return '<li><label><input type="checkbox"><span>' + x + '</span></label></li>'; }).join('') + '</ul>'; }
  function checkPart(kind) {
    var mode = MODE[kind];
    return section('<span data-mode-name>' + CHECKS[mode][0] + '</span>: check now', (kind === 'test' ? '' : '<div class="pick" role="group" aria-label="How you meet">' +
      ['video', 'phone', 'site'].map(function (m) { return '<button type="button" data-mode="' + m + '" aria-pressed="' + (m === mode) + '">' + CHECKS[m][0] + '</button>'; }).join('') + '</div>') + '<div data-checks>' + checklist(mode) + '</div>');
  }

  // ------------------------------------------------------------ the page
  // body(o, beh): the page for one plan. The answers of picks(o) must be loaded.
  function body(o, beh) {
    var c = o.card && SP().card(o.card), m = o.mix && SP().mixOf(o.mix), K = (SP().kind(m ? m.kind : o.kind) || SP().kind('tech')).id, job = c ? c.job : o.job || (m && m.job), p = picks(o);
    var left = section('They will probably ask', cards(p.top.map(function (r) { return item(r, o); }))) +
      (p.again.length ? section('Rated Not yet', cards(p.again.map(function (r) { return item(r, o); }))) : '');
    var right = (K === 'test' ? '' : storyPart(beh, K, o.role)) +
      section(K === 'test' ? 'Ask the recruiter' : 'Ask them', cards(ask(o, K, job).map(function (x) { return '<li><span class="text">' + esc(x) + '</span></li>'; }))) + checkPart(K);
    return head(o) + '<div class="cols"><div>' + left + '</div><div>' + right + '</div></div>';
  }
  function none() {
    return '<h1>Last 10 minutes</h1><p>Make a plan first. Then this page knows your interview.</p><a class="btn primary big" href="' + esc(P().href('index.html', '')) + '">Pick your interview</a>';
  }
  // The plan opened last, in the shape of StudyPlan.here(), or null.
  function lastPlan() {
    var x = SP().last(), o = null, k, c, m;
    if (!x) return null;
    if (x.mix) {
      m = SP().mixOf(x.mix);
      if (!m) return null;
      o = { mix: x.mix, kind: m.kind || '', time: x.time, card: m.card && SP().card(m.card) ? m.card : '', job: m.job || '' };
      if (o.card) o.job = SP().card(o.card).job;
    } else {
      c = x.card && SP().card(x.card);
      if (!SP().kind(x.kind) || (x.card ? !c : !window.StudyMap.job(x.job))) return null;
      o = { kind: x.kind, time: x.time, job: c ? c.job : x.job };
      if (c) o.card = x.card;
    }
    k = window.StudyMap.job(o.job);
    o.role = k ? k.role : P().role;
    return o;
  }
  function wire(box) {
    box.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button') : null, m;
      if (!t) return;
      if (t.hasAttribute('data-print')) { window.print(); return; }
      m = t.getAttribute('data-mode');
      if (!m) return;
      Array.prototype.forEach.call(box.querySelectorAll('[data-mode]'), function (b) { b.setAttribute('aria-pressed', String(b === t)); });
      box.querySelector('[data-mode-name]').textContent = CHECKS[m][0];
      box.querySelector('[data-checks]').innerHTML = checklist(m);
    });
  }
  function start() {
    A().ready(function () {
      var box = document.getElementById('main'), o = SP().here() || lastPlan();
      P().nav('plan.html');
      if (!o) { box.innerHTML = none(); return; }
      // Ask.ready loads the card of the plan in the address only. The last plan may need its card too.
      P().fetchFiles(SP().cardFiles(o), function () {
        var p = picks(o);
        A().load(p.top.concat(p.again), function () {
          box.innerHTML = body(o, P().load().beh);
          A().fix(box);
          wire(box);
        }, { src: false });
      });
    }, { need: ['terms'] });
  }

  window.BriefPage = { start: start, body: body, picks: picks, cue: cue, stories: stories, ask: ask, lastPlan: lastPlan };
})();
