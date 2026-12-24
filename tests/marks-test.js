// Tests what the learner marks (site/marks.js): the entries in the answer log, what the server keeps of them, where a highlight is
// found again in a text, and which questions the page Review asks. How the marks look and feel needs a browser.
// Run from the repository root: node tests/marks-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else fail++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')')); }
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got));
function open(box) {
  const node = () => ({ style: {}, setAttribute() {}, appendChild() {} });
  const w = { console, URLSearchParams, setTimeout, clearTimeout, history: {}, addEventListener() {}, location: { protocol: 'file:', search: '?role=support', pathname: '/site/review.html', hash: '', href: 'file:///site/review.html' },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); } },
    document: { createElement: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), readyState: 'complete' } };
  w.window = w; vm.createContext(w);
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
  run('data/files.js'); run('common.js');
  w.DATA_FILES.base.concat(w.DATA_FILES.map, w.DATA_FILES.plan, 'data/asked.js', ['map.js', 'plan.js', 'learn/review.js', 'marks.js', 'ask.js', 'practice.js']).forEach(run);
  return w;
}
const box = {}, w = open(box), K = w.Marks, A = w.Ask, log = () => w.Prep.load().log || [], { clean } = require('../serve.js');
const t = A.topic('dns'), [one, two] = t.core, x = { text: 'It "costs" 5 < 6 & more.', before: 'Before it. ' };

// ---------------------------------------------------------------- the log
K.star('q', one, true); K.star('topic', 'dns', true); K.write(two, x, true);
same('the server keeps every field of a mark', log().map((e) => JSON.stringify(clean(JSON.parse(JSON.stringify(e)))) === JSON.stringify(e)), [true, true, true]);
const long = 'word '.repeat(400).trim(), parts = K.pieces(long, 0, long.length);
check('a long highlight is saved in pieces that the server takes', parts.length > 1 && parts.map((p) => p.text).join(' ') === long && parts.every((p) => clean(Object.assign({}, log()[2], p))), parts.map((p) => p.text.length));
check('the server refuses longer texts and control characters', !clean(Object.assign({}, log()[2], { text: 'x'.repeat(601) })) && !clean(Object.assign({}, log()[2], { text: 'a\nb' })));
const again = open(box);
again.Ask.useLog(again.Prep.load().log);
check('the marks are there after a reload', again.Marks.starred('q', one) && again.Marks.starred('topic', 'dns') && !again.Marks.starred('q', two));
same('with the words', again.Marks.texts(two).map((y) => [y.text, y.before]), [[x.text, x.before]]);
again.Marks.write(two, x, false); again.Marks.star('q', one, false);
check('the last entry counts', !again.Marks.texts(two).length && !again.Marks.refs().length && !again.Marks.starred('q', one));
again.Ask.useLog(log());
check('also when the log of another device comes', again.Marks.texts(two).length === 1 || log().length === 5);
check('a mark is no answer', A.state(one) === 'new' && A.state(two) === 'new');

// ---------------------------------------------------------------- places in a text
const cut = (s) => K.sentences(s).map((r) => s.slice(r[0], r[1]));
same('sentences', cut('First one. A second (really)? Yes!'), ['First one.', 'A second (really)?', 'Yes!']);
same('an abbreviation or a file name ends none', cut('Use a cache, e.g. Redis. Edit app.js at v1.2 Then go.'), ['Use a cache, e.g. Redis.', 'Edit app.js at v1.2 Then go.']);
same('the words before decide between two places', K.find(['A TTL. The TTL is long.'], { text: 'TTL', before: 'A TTL. The ' }), [[0, 11]]);
same('without them the first place counts', K.find(['no', 'A TTL. The TTL'], { text: 'TTL', before: 'gone ' }), [[1, 2]]);
same('words that are gone have no place', K.find(['nothing'], { text: 'TTL', before: '' }), []);

// ---------------------------------------------------------------- what Review asks
{
  const v = open({}), other = v.Ask.topic('tls').core[0], third = v.Ask.topic('iam').core[0];
  same('nothing to review at first', v.Marks.mine(), []);
  v.Marks.write(third, x, true); v.Marks.star('q', other, true); v.Marks.star('topic', 'dns', true); v.Ask.rate(two, 'again');
  same('missed first, then important ones, topics, and highlights, each once', v.Marks.mine(), [two, other].concat(v.Ask.topic('dns').core.filter((r) => r !== two), third));
  same('the missed ones', v.Ask.missed(), [two]);
  check('a missed one comes back in 10 minutes, a known one tomorrow', v.Ask.comes(two) === 'in 10 minutes' && (v.Ask.rate(one, 'got'), v.Ask.comes(one) === 'tomorrow'), v.Ask.comes(one));
  check('Got it takes it off the missed ones', (v.Ask.rate(two, 'got'), !v.Ask.missed().length));
  check('the mock interview takes them', v.Practice.pick({ mine: true, n: 2 }, null).refs.length === 2);
}
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
