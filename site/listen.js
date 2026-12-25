// Listen mode, the script of listen.html: the device reads an interview question aloud, waits while the learner answers out loud,
// then reads the 30-second answer and the key points, and goes on to the next question by itself.
// listen.html?set=3&<plan> | ?topic=dns,tls | ?refs=<ref>,<ref> | ?again=1 (rated Not yet), with &n= any number, or all. Without any: the next set of
// the plan opened last, else the most asked questions of the job. The questions come from ask.js, the choice from pick() of
// practice.js, and Got it / Not yet are saved as on the other pages (Ask.rate).
// The voice is the device's own (speechSynthesis): nothing is sent to the internet.
// window.Listen (clean, sentences, voice) is here for tests/listen-test.js.
(function () {
  'use strict';

  // ------------------------------------------------------------ text for the ear
  // Words that a voice reads wrongly, as [pattern, what it says]. A plural s is kept: APIs.
  var SAY = [
    [/\be\.g\.,?/g, 'for example,'], [/\bi\.e\.,?/g, 'that is,'], [/\betc\./g, 'and so on.'], [/\bvs\.?(?=\s)/g, 'versus'],
    [/\bk8s\b/gi, 'kubernetes'], [/\bkubectl\b/g, 'cube control'], [/\bnginx\b/gi, 'engine x'], [/\bsudo\b/g, 'sue doo'],
    [/\bstdout\b/g, 'standard out'], [/\bstderr\b/g, 'standard error'], [/\bstdin\b/g, 'standard in'],
    [/\b[Rr]egex(es)?\b/g, function (m, s) { return 'reg ex' + (s || ''); }],
    [/\b(My|Postgre|No)SQL\b/g, function (m, a) { return (a === 'Postgre' ? 'Postgres' : a === 'My' ? 'My' : 'No') + ' sequel'; }],
    [/\bSQL\b/g, 'sequel'], [/\bJSON\b/g, 'jason'], [/\bYAML\b/g, 'yammel'], [/\bGUI\b/g, 'gooey'], [/\bIaC\b/g, 'infrastructure as code'],
    [/\b(DNS|IAM|AWS|API|URL|CLI|VPC|SSH|TLS|SSL|CDN|SDK)(s?)\b/g, function (m, w, s) { return w.split('').join(' ') + (s ? "'s" : ''); }],
    [/\bS3\b/g, 'S 3'], [/\bEC2\b/g, 'E C 2']
  ];
  var ENTITY = { lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ', amp: '&', rarr: '\u2192', larr: '\u2190', times: '×', le: '\u2264', ge: '\u2265' };
  // HTML or plain text of the site as words to say: no source marks, no tables or blocks of code, no addresses, symbols in words.
  function clean(text) {
    var t = String(text || '')
      .replace(/<(sup|table|pre|svg|figure|script|style)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/\[\[[^\]]*\]\]/g, ' ')
      .replace(/<\/(p|li|div|h\d|tr)>|<br\s*\/?>/gi, '. ')
      .replace(/<\/?[a-zA-Z][^<>]*>/g, '')
      .replace(/&(lt|gt|quot|#39|apos|nbsp|amp|rarr|larr|times|le|ge);/g, function (m, k) { return ENTITY[k]; })
      .replace(/&#?\w+;/g, ' ')
      .replace(/\b(?:https?|ftp):\/\/[^\s<>")]*[^\s<>").,;:!?]/g, 'a web address')
      .replace(/\bwww\.[^\s<>")]*[^\s<>").,;:!?]/g, 'a web address')
      .replace(/\*\*|`/g, '');
    SAY.forEach(function (x) { t = t.replace(x[0], x[1]); });
    return t
      .replace(/[\u2192\u21d2]|->|=>/g, ' to ').replace(/\u2190/g, ' from ').replace(/\u2194/g, ' and ')
      .replace(/(\d)\s*[\u2013-]\s*(?=\d+(\D|$))(?![\d]*-)/g, '$1 to ').replace(/\s*[\u2013\u2014]\s*/g, ', ')
      .replace(/\u2264|<=/g, ' at most ').replace(/\u2265|>=/g, ' at least ').replace(/!=|\u2260/g, ' is not ').replace(/==/g, ' equals ')
      .replace(/(^|\s)<(?=\s?\d)/g, '$1under ').replace(/(^|\s)>(?=\s?\d)/g, '$1over ')
      .replace(/=/g, ' equals ').replace(/&+/g, ' and ').replace(/\s\|\s|\|/g, ' pipe ').replace(/×/g, ' times ')
      .replace(/~(?=\d)/g, 'about ').replace(/\+/g, ' plus ').replace(/#(?=\d)/g, 'number ')
      // A path is said with its slashes: /var/log, ~/notes.
      .replace(/(^|[\s("'])(~?(?:\/[\w.-]*)+)/g, function (m, pre, path) { return pre + path.replace('~', 'home').replace(/\//g, ' slash '); })
      .replace(/\band\/or\b/g, 'and or')
      .replace(/\b([A-Z]{1,5}|[A-Z] [A-Z])\/(?=[A-Z])/g, '$1 ')
      .replace(/([A-Za-z]{2,})\/(?=[A-Za-z]{2,}(?![\w/.]))/g, function (m, a) { return a + ' or '; })
      .replace(/\//g, function (m, i, s) { return /\d/.test(s.charAt(i - 1)) && /\d/.test(s.charAt(i + 1)) && !/\.\d+$/.test(s.slice(0, i)) ? '/' : ' slash '; })
      .replace(/(^|\s)--(?=\w)/g, '$1dash dash ').replace(/(^|\s)-(?=[A-Za-z])/g, '$1dash ')
      .replace(/_/g, ' ')
      .replace(/[<>{}\[\]\\^*#@~•·\u2713\u2714\u2717]/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/ ([.,;:?!])(?=\s|$)/g, '$1')
      .replace(/([.?!:;,])["']?\.(?=\s|$)/g, '$1')
      .trim();
  }
  // Long texts stop in some browsers, so one sentence is said at a time, and a very long one is cut at a comma or a space.
  function sentences(text) {
    var out = [];
    String(text || '').replace(/([.?!]["')]*)\s+/g, '$1\n').split('\n').forEach(function (s) {
      var cut;
      s = s.trim();
      while (s.length > 180) {
        cut = s.lastIndexOf(', ', 180);
        if (cut < 60) cut = s.lastIndexOf(' ', 180);
        if (cut < 1) break;
        out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
      }
      if (/[A-Za-z0-9]/.test(s)) out.push(s);
    });
    return out;
  }
  // An English (United States) voice of the device itself. null: the browser chooses, by the language of the text.
  var ODD = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/;
  function voice(all) {
    function score(v) {
      if (v.localService === false || !/^en/i.test(v.lang)) return 0;
      return (/^en[-_]US/i.test(v.lang) ? 100 : 10) + (ODD.test(v.name) ? 0 : 40) + (/Samantha|Ava|Allison|Evan|Zoe/.test(v.name) ? 8 : 0) + (/Premium|Enhanced/i.test(v.name) ? 6 : 0) + (v.default ? 3 : 0);
    }
    return (all || []).reduce(function (best, v) { return score(v) > (best ? score(best) : 0) ? v : best; }, null);
  }
  window.Listen = { clean: clean, sentences: sentences, voice: voice };

  // ------------------------------------------------------------ the page
  var P = window.Prep, A = window.Ask, SP = window.StudyPlan, X = window.Practice, main = document.getElementById('main');
  if (!P || !A || !main) return;
  var esc = P.esc, q = P.params, KEY = 'listen.v1', synth = window.speechSynthesis, Utterance = window.SpeechSynthesisUtterance;
  var WAITS = [10, 20, 40], SPEEDS = [['Slow', 0.8], ['Normal', 1], ['Fast', 1.2]], AFTER = 4;
  var KIND = { sample: 'This is only a sample. Use your own words and examples.', frame: 'This is only a frame. Fill it with your own facts.' };
  function list(k) { return q.get(k) ? q.get(k).split(',').filter(Boolean) : null; }
  var x = { set: Number(q.get('set')) || 0, topics: list('topic'), refs: P.getList(q.get('list')) || list('refs'), again: q.get('again') === '1', n: P.manyRead(q.get('n')) || P.many('mock', 5) };
  var free = !x.set && !x.refs; // no set and no list of questions: the reader can choose how many
  var plan = null, opts = { wait: 20, speed: 1 }, voices = [];
  // S: { refs, i, j (step of this question), steps, left (seconds of a wait), on, rated: { ref: 'got' | 'again' } }
  var S = null, token = 0, tick = 0, guard = 0, said = null;

  try { var o0 = JSON.parse(localStorage.getItem(KEY) || '{}'); if (WAITS.indexOf(o0.wait) >= 0) opts.wait = o0.wait; if (SPEEDS.some(function (s) { return s[1] === o0.speed; })) opts.speed = o0.speed; } catch (e) { /* no storage: the usual choices */ }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(opts)); } catch (e) { /* no storage */ } }
  function findVoices() { try { voices = synth.getVoices() || []; } catch (e) { voices = []; } }

  A.ready(function () {
    P.nav('practice.html');
    if (!synth || !Utterance) { noVoice(); return; }
    findVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', findVoices); else synth.onvoiceschanged = findVoices;
    if (x.topics) x.topics = x.topics.filter(function (id) { return A.topic(id); });
    plan = x.topics || x.again ? null : x.set || x.refs ? SP.here() : X.plan();
    if (!x.set && !x.topics && !x.refs && !x.again && plan) { var p = A.plan(plan); if (p.next) x.set = p.next.set; }
    var was = X.held(), c = was && was.list ? { refs: was.list.map(function (y) { return y.ref; }), set: 0 } : X.pick(x, plan);
    if (!c || !c.refs.length) { nothing(); return; }
    A.load(c.refs, function () {
      S = { refs: c.refs, set: c.set || 0, i: 0, j: 0, on: false, rated: {}, steps: null, left: 0 };
      if (was && was.list) { S.i = was.i; was.list.forEach(function (y) { if (y.r) S.rated[y.ref] = y.r; }); }
      start();
    }, { src: false });
  }, { more: function () { return SP.cardFiles(X.plan()); } });

  function back() { return plan ? '<a class="back" href="' + esc(A.href.plan(plan)) + '">My plan</a>' : '<a class="back" href="' + esc(P.href('practice.html')) + '">Practice</a>'; }
  function mockHref() { return 'mock.html' + location.search; }
  function message(title, line, after) {
    main.innerHTML = '<div class="stepline">' + back() + '<span class="where">Listen</span></div><article class="q"><h1>' + esc(title) + '</h1><p class="hint">' + esc(line) + '</p>' + after + '</article>';
  }
  function noVoice() {
    stop();
    plan = SP.here();
    message('No voice here', 'This browser cannot read aloud.', '<a class="btn primary big" href="' + esc(mockHref()) + '">Do the mock interview</a>');
  }
  function nothing() {
    message(x.again ? 'Nothing to repeat' : 'No questions here', x.again ? 'You rated no question Not yet.' : 'Choose your interview first.',
      '<a class="btn primary big" href="' + esc(plan ? A.href.plan(plan) : P.href('index.html')) + '">' + (plan ? 'Back to my plan' : 'Choose my interview') + '</a>');
  }

  // ------------------------------------------------------------ the first screen: the voice starts only after a tap
  function choices(label, key, all) {
    return '<p class="choose">' + label + '</p><div class="pick" role="group" aria-label="' + label + '">' + all.map(function (c) {
      return '<button type="button" data-' + key + '="' + c[1] + '" aria-pressed="' + (opts[key] === c[1]) + '">' + c[0] + '</button>';
    }).join('') + '</div>';
  }
  function settings() {
    return choices('Time to answer', 'wait', WAITS.map(function (w) { return [w + ' seconds', w]; })) + choices('Speed', 'speed', SPEEDS);
  }
  function choose(b) {
    var key = b.hasAttribute('data-wait') ? 'wait' : 'speed';
    opts[key] = Number(b.getAttribute('data-' + key));
    [].forEach.call(main.querySelectorAll('[data-' + key + ']'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    keep();
  }
  // Another number: the questions are picked again. While it is typed only the number in the text changes.
  P.onMany(function (k, n, done) {
    var c;
    if (k !== 'mock' || !free || !S || !document.getElementById('start')) return;
    x.n = n; x.set = 0;
    c = X.pick(x, plan);
    if (!c || !c.refs.length) return;
    S.refs = c.refs; S.set = c.set || 0;
    document.getElementById('heard').textContent = c.refs.length + (c.refs.length === 1 ? ' question.' : ' questions.');
    document.getElementById('start').disabled = true;
    A.load(c.refs, function () { var b = document.getElementById('start'); if (b && S.refs === c.refs) b.disabled = false; }, { src: false });
  });
  function start() {
    var n = S.refs.length;
    main.innerHTML = '<div class="stepline">' + back() + '<span class="where">Listen</span></div><article class="q"><h1>Listen and answer</h1>' +
      '<p class="hint"><span id="heard">' + n + (n === 1 ? ' question.' : ' questions.') + '</span> Answer each one out loud. Keep the screen on: the sound stops when it locks.</p>' +
      (free && !S.i ? '<p class="choose">How many questions</p>' + P.manyField('mock', 5, { now: S.set ? n : x.n }) : '') + settings() + '<button type="button" class="btn primary big" id="start">' + (S.i ? 'Go on with question ' + (S.i + 1) : 'Start') + '</button></article>';
  }

  // ------------------------------------------------------------ one question
  function spoken(t) { return /[?.!"']$/.test(t) ? t : 'Tell me about this: ' + t + '.'; }
  // What happens for one question: things to say ({ say, part }) and pauses ({ wait } to answer in, { gap } before the next).
  function steps(ref, i) {
    var a = A.q(ref), out = [];
    function add(text, part) { sentences(clean(text)).forEach(function (s) { out.push({ say: s, part: part }); }); }
    out.push({ say: 'Question ' + (i + 1) + ' of ' + S.refs.length + '.', part: 'question' });
    add(spoken(a.ask), 'question');
    out.push({ wait: true });
    out.push({ say: 'Here is a good answer.', part: 'answer' });
    if (KIND[a.shortKind]) out.push({ say: KIND[a.shortKind], part: 'answer' });
    add(a.short, 'answer');
    if (a.points.length) {
      out.push({ say: 'Key points.', part: 'points' });
      a.points.forEach(function (h) { add(/[.?!:]\s*(<\/\w+>\s*)*$/.test(h) ? h : h + '.', 'points'); });
    }
    if (i < S.refs.length - 1) out.push({ gap: AFTER }); else out.push({ say: 'That was the last question.', part: 'end' });
    return out;
  }
  // The place is kept with the practice, for later and for any device.
  function place() { X.hold({ i: S.i, list: S.refs.map(function (r) { return { ref: r, r: S.rated[r] || '' }; }) }); }
  function stateOf(r) { return S.rated[r] === 'got' ? 'on' : S.rated[r] ? 'again' : ''; }
  function menu() { window.Steps.use({ at: S.i, go: go, items: S.refs.map(function (r) { return { text: esc(spoken(A.q(r).ask)), topic: A.q(r).topicName, state: stateOf(r) }; }) }); }
  function screen() {
    var ref = S.refs[S.i], a = A.q(ref);
    main.innerHTML = '<div class="stepline">' + back() + window.Steps.html('Question ' + (S.i + 1) + ' of ' + S.refs.length) + window.Steps.segs(S.refs.map(function (r, i) { return i === S.i ? 'now' : stateOf(r); })) + '</div>' +
      '<article class="q"><h1>' + esc(spoken(a.ask)) + '</h1><p class="phase" id="phase" role="status"></p><p class="count" id="count" aria-hidden="true" hidden></p><p class="say" id="say"></p>' +
      '<div class="rate"><button type="button" class="btn" data-r="again" aria-pressed="' + (S.rated[ref] === 'again') + '">Not yet</button>' +
      '<button type="button" class="btn" data-r="got" aria-pressed="' + (S.rated[ref] === 'got') + '">Got it</button></div>' +
      '<section class="set"><h2>Time and speed</h2>' + settings() + '</section></article>' +
      '<div class="dock"><button type="button" class="btn" id="again">Again</button><button type="button" class="btn primary" id="pause">Pause</button><button type="button" class="btn" id="next">' + (S.i < S.refs.length - 1 ? 'Next' : 'Finish') + '</button></div>';
    menu();
    window.scrollTo(0, 0);
  }
  function el(id) { return document.getElementById(id); }
  function show(phase, text, count) {
    if (!el('phase')) return;
    el('phase').textContent = phase;
    el('say').textContent = text || '';
    el('count').textContent = count == null ? '' : String(count);
    el('count').hidden = count == null;
  }
  var PHASE = { question: 'The question', answer: 'A good answer', points: 'Key points', end: 'Done' };

  // Stops all sound and every clock. What was being said is said again from its start when it goes on.
  function stop() {
    token++;
    clearInterval(tick); clearTimeout(guard);
    if (synth && said) { said = null; synth.cancel(); }
  }
  function run() {
    var step = S.steps[S.j], mine;
    stop(); mine = token;
    if (!step) { finished(); return; }
    function done() {
      if (mine !== token) return;
      clearTimeout(guard); said = null; S.j++; S.left = 0;
      run();
    }
    if (step.say) {
      var u = new Utterance(step.say), v = voice(voices);
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-US';
      u.rate = opts.speed;
      u.onend = done;
      u.onerror = function (e) {
        if (mine !== token) return;
        if (/^(synthesis-unavailable|synthesis-failed|voice-unavailable|language-unavailable|audio-busy|audio-hardware)$/.test((e && e.error) || '')) noVoice();
        else if (e && e.error === 'not-allowed') { pause(); show('Tap Continue to hear it', step.say); }
        else done();
      };
      show(PHASE[step.part], step.say);
      said = u; // kept, or some browsers drop it before its end is told
      synth.speak(u);
      // Some browsers never tell the end of a sentence: then it goes on after a time that is long enough for it.
      guard = setTimeout(done, 4000 + step.say.length * 130 / opts.speed);
      return;
    }
    if (!S.left) S.left = step.wait ? opts.wait : step.gap;
    var line = step.wait ? 'Your turn. Answer out loud.' : 'Got it, or not yet?';
    show(line, '', S.left);
    tick = setInterval(function () {
      if (mine !== token) return;
      S.left--;
      if (S.left > 0) show(line, '', S.left);
      else if (step.gap) { clearInterval(tick); go(S.i + 1); }
      else done();
    }, 1000);
  }
  function button() { var b = el('pause'); if (b) b.textContent = S.on ? 'Pause' : 'Continue'; }
  function pause() { if (!S || !S.on) return; S.on = false; stop(); button(); show('Paused', el('say') ? el('say').textContent : ''); }
  function resume() {
    S.on = true; button();
    if (S.j >= S.steps.length) { S.j = 0; S.left = 0; } // the last question, heard to its end: from its start
    run();
  }
  function go(i) {
    if (i >= S.refs.length) { end(); return; }
    stop();
    S.i = i; S.j = 0; S.left = 0; S.on = true; S.steps = steps(S.refs[i], i); place();
    screen(); run();
  }
  // The last question was read to its end. Its screen stays, so that it can still be rated.
  function finished() { S.on = false; button(); show('That was the last question', ''); }
  function rate(b) {
    var ref = S.refs[S.i], r = b.getAttribute('data-r');
    if (S.rated[ref] === r) return;
    S.rated[ref] = r;
    A.rate(ref, r); place();
    menu();
    [].forEach.call(main.querySelectorAll('[data-r]'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
  }
  function end() {
    stop(); S.on = false; window.Steps.use(null, S.refs.map(stateOf)); X.hold(null);
    var rated = Object.keys(S.rated), got = rated.filter(function (r) { return S.rated[r] === 'got'; }).length, s;
    if (rated.length) X.keep({ mode: 'listen', right: got, total: rated.length, topics: X.uniq(rated.map(A.topicOf)) });
    // A set whose questions were all answered and rated here counts as its mock interview.
    if (S.set && plan && !X.inSet()) {
      s = A.plan(plan).sets[S.set - 1];
      if (s && !A.plan(plan).test && s.refs.every(function (r) { return S.rated[r]; })) A.mark(plan, S.set, 'mocked');
    }
    message('Done', 'You heard ' + S.refs.length + (S.refs.length === 1 ? ' question.' : ' questions.') + (rated.length ? ' Got it: ' + got + '. Not yet: ' + (rated.length - got) + '.' : ''),
      '<p><button type="button" class="btn" id="over">Listen again</button></p>');
    main.insertAdjacentHTML('beforeend', X.flowCard(rated.length < S.refs.length) || X.nextCard(plan || X.plan()) || X.card('Next', 'More practice', '', P.href('practice.html'), 'Go to practice'));
  }

  main.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !S) return;
    if (b.hasAttribute('data-wait') || b.hasAttribute('data-speed')) choose(b);
    else if (b.hasAttribute('data-r')) rate(b);
    else if (b.id === 'start') { P.startRun(); go(S.i); }
    else if (b.id === 'over') { S.rated = {}; go(0); }
    else if (b.id === 'pause') { if (S.on) pause(); else resume(); }
    else if (b.id === 'again') go(S.i);
    else if (b.id === 'next') go(S.i + 1);
  });
  // With the screen off or another app in front, the sound stops. So does the page, to lose no question.
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); });
  window.addEventListener('pagehide', stop);
})();
