// The site without a browser, for the tests: page() runs its scripts and data with a stand-in for the browser, and tally() counts the
// checks. It changes no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', '..', 'site');
const SCRIPTS = {}, script = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
const CLOCK = new vm.Script('Date = (function (Real) { function D() { var a = [].slice.call(arguments); return a.length ? new (Function.prototype.bind.apply(Real, [null].concat(a)))() : new Real(window.CLOCK); } D.prototype = Real.prototype; D.UTC = Real.UTC; D.parse = Real.parse; D.now = function () { return window.CLOCK; }; return D; })(Date)');
// page(box, cards, own): the global object of a page. box: the saved progress of the browser. cards: the employer cards that are loaded.
// own: the text of scripts to take instead of the ones of the site.
function page(box, cards, own) {
  box = box || {};
  const node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {},
    location: { protocol: 'file:', search: '', pathname: '/site/plan.html', hash: '', href: 'file:///site/plan.html' },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  const run = (f) => (own && own[f] ? new vm.Script(own[f], { filename: 'before/' + f }) : script(f)).runInContext(w);
  ['data/files.js', 'common.js'].forEach(run);
  ['base', 'map', 'plan'].forEach((k) => w.DATA_FILES[k].forEach(run));
  (cards || []).forEach((id) => run('data/card/' + id + '.js'));
  ['data/asked.js', 'old-links.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js'].concat(own ? [] : ['focus.js', 'practice.js', 'stories.js', 'day.js']).forEach(run);
  if (!own) w.DATA_FILES.posting.concat('posting.js').forEach(run);
  // sheet(): the cheat sheet (concepts.js) with the words that it counts.
  w.sheet = () => { ['terms', 'concepts'].forEach((k) => w.DATA_FILES[k].forEach(run)); w.GLOSSARY_ALL = w.GLOSSARY; run('concepts.js'); return w.Concepts; };
  // clock(t): from now on it is t (ms) on this page, until the next call.
  w.clock = (t) => { const first = w.CLOCK == null; w.CLOCK = t; if (first) CLOCK.runInContext(w); };
  // draws(page): the functions of a page that make HTML from data, in the first script inside it.
  w.draws = (f) => new vm.Script(/<script>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(SITE, f), 'utf8'))[1], { filename: f }).runInContext(w);
  return w;
}
// tally(): check(name, ok, detail) and same(name, got, want) print one line each, and end() the numbers.
function tally() {
  let pass = 0, fail = 0;
  function check(name, ok, detail) {
    if (ok) pass++; else fail++;
    console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + String(detail).slice(0, 700) + ')'));
  }
  const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
  function end() { console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0); }
  return { check, same, end };
}
module.exports = { SITE, page, tally };
