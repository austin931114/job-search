// Tests the pictures of concepts in site/data/charts/, which tools/build-charts.mjs draws from research_notes/Concept charts.
// Run from the repository root: node tests/charts-test.js
// It needs no browser, touches no file and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SITE = path.join(ROOT, 'site'), DIR = path.join(SITE, 'data', 'charts'), SRC = path.join(ROOT, 'research_notes', 'Concept charts');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 6).join('; '));

const W = {}; W.window = W; vm.createContext(W);
const run = (rel) => { const p = path.join(SITE, rel); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), W, { filename: rel }); };
['data/files.js', 'data/subjects.js', 'data/moved.js', 'data/charts/index.js'].forEach(run);
const FILES = W.CHART_FILES || {}, refs = Object.keys(FILES), listed = W.DATA_FILES.charts || [];
[...new Set(Object.values(FILES))].forEach(run);
const C = W.CHARTS || {}, parts = (W.MOVED || {}).parts || {};
const moved = (r) => { for (let i = 0; i < 10 && Object.prototype.hasOwnProperty.call(parts, r) && parts[r] !== r; i++) r = parts[r]; return r; };
const known = new Set([].concat(...W.SUBJECTS.map((g) => g.list)).flatMap((s) => (String(s.read || '') + ' ' + String(s.deeper || '')).split(/\s+/).filter(Boolean)).map(moved));

// ---------------------------------------------------------------- the files
check('there are charts', refs.length >= 10, refs.length);
none('every chart belongs to a question of the site', refs.filter((r) => !known.has(r)));
none('no chart stands under the address of a merged question', refs.filter((r) => moved(r) !== r));
none('the index and the chart files name the same questions', refs.filter((r) => !C[r]).concat(Object.keys(C).filter((r) => !FILES[r])));
const disk = fs.readdirSync(DIR).filter((f) => f.endsWith('.js')).map((f) => 'data/charts/' + f);
none('data/files.js lists exactly the files that are there', disk.filter((f) => !listed.includes(f)).concat(listed.filter((f) => !disk.includes(f))));
none('the index names no other files', Object.values(FILES).filter((f) => !disk.includes(f)));

// ---------------------------------------------------------------- the sources
const source = {}, double = [];
fs.readdirSync(SRC).filter((f) => f.endsWith('.mmd')).forEach((f) => {
  const name = f.slice(0, -4), old = [...new Set([...known, ...Object.keys(parts)])].filter((r) => r.replace('#', '-') === name), ref = old.length ? moved(old[0]) : '';
  if (!ref) return double.push(name + ' is no question');
  if (!source[ref] || ref.replace('#', '-') === name) source[ref] = fs.readFileSync(path.join(SRC, f), 'utf8');
});
none('every source is named after a question', double);
none('every chart has its source, and every source its chart', refs.filter((r) => !source[r]).concat(Object.keys(source).filter((r) => !FILES[r])));

// ---------------------------------------------------------------- the pictures
const TAGS = { svg: 'xmlns class role aria-labelledby width height viewBox', title: 'id', desc: 'id', rect: 'class x y width height rx', path: 'class d', circle: 'class cx cy r', text: 'class x y' };
const CSS = fs.readFileSync(path.join(SITE, 'ui.css'), 'utf8'), letters = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const bad = { form: [], tags: [], big: [], wide: [], words: [], key: [], outside: [], look: [], old: [], dash: [] }, ids = {}, twice = [];
refs.forEach((r) => {
  const c = C[r] || {}, svg = String(c.svg || ''), open = [], say = (k, d) => bad[k].push(r + (d ? ' ' + d : ''));
  // Strict: every tag is closed, in the right order, and no "<" or "&" stands alone.
  let rest = svg, m, shape = /^<svg [\s\S]*<\/svg>$/.test(svg);
  while (rest && (m = /^(?:<(\/?)([a-z]+)((?: [a-zA-Z-]+="[^"<]*")*)(\/?)>|([^<]+))/.exec(rest))) {
    rest = rest.slice(m[0].length);
    if (m[5]) { if (/&(?!(amp|lt|gt|quot);)/.test(m[5]) || !open.length) shape = false; continue; }
    if (m[1]) { if (open.pop() !== m[2]) shape = false; continue; }
    if (!TAGS[m[2]]) say('tags', '<' + m[2] + '>');
    (m[3].match(/ ([a-zA-Z-]+)="([^"]*)"/g) || []).forEach((a) => {
      const k = a.slice(1, a.indexOf('=')), v = a.slice(a.indexOf('"') + 1, -1);
      if (TAGS[m[2]] && !TAGS[m[2]].split(' ').includes(k)) say('tags', m[2] + ' ' + k);
      if (k === 'id') { if (ids[v]) twice.push(v); ids[v] = true; }
      if (k === 'class') v.split(' ').forEach((x) => { if (!CSS.includes(x === 'cchart' ? '.cchart {' : '.cchart .' + x)) say('look', '.' + x); });
    });
    if (!m[4]) open.push(m[2]);
  }
  if (!shape || rest || open.length) say('form');
  const box = /viewBox="0 0 (\d+) (\d+)"/.exec(svg) || [0, 0, 0], title = letters((/<title id="[^"]+">([^<]*)<\/title>/.exec(svg) || [])[1] || ''), desc = letters((/<desc id="[^"]+">([^<]*)<\/desc>/.exec(svg) || [])[1] || '');
  if (Buffer.byteLength(svg) > 8192) say('big', Buffer.byteLength(svg));
  if (!(box[1] > 60 && box[1] <= 322 && box[2] > 60 && box[2] <= 520)) say('wide', box[1] + ' x ' + box[2]);
  if (!title || title !== c.title || !desc || desc !== c.alt || !/ role="img" aria-labelledby="(\S+) (\S+)"/.test(svg) || !(RegExp.$1 in ids) || !(RegExp.$2 in ids)) say('words');
  if ((svg.match(/<(rect|path) class="k"/g) || []).length !== 1) say('key');
  if (/<script|<style|<foreignObject|<image|<use|\son\w+=|href|url\(|javascript:|@import/i.test(svg) || /https?:/.test(svg.replace('xmlns="http://www.w3.org/2000/svg"', '').replace(/>[^<]*</g, '><'))) say('outside');
  if (/[\u2013\u2014]/.test(svg + c.title + c.alt)) say('dash');
  // The picture shows what the source says today: its title, its sentence and every printed line.
  const src = (source[r] || '').replace(/<br\s*\/?>/g, ' ').replace(/\s+/g, ' '), lines = (svg.match(/<text[^>]*>[^<]*/g) || []).map((t) => letters(t.replace(/^<[^>]*>/, '')));
  if (!src.includes('accTitle: ' + c.title + ' ') || !src.includes('accDescr: ' + c.alt)) say('old', 'title or sentence');
  else { const lost = lines.filter((l) => !src.includes(l)); if (lost.length) say('old', '"' + lost[0] + '"'); }
});
none('every picture is a whole and valid SVG', bad.form);
none('it uses only shapes and texts', bad.tags);
none('it has no script, no style and no address outside the site', bad.outside);
none('every class has its look in ui.css', bad.look);
none('it is at most 8 KB', bad.big);
none('it fits a phone', bad.wide);
none('it has a title and a description, for the eye and for a screen reader', bad.words);
none('exactly one point is marked as the one that matters most', bad.key);
none('it has no em dash and no en dash', bad.dash);
none('it is up to date with its source', bad.old);
none('no id comes twice', twice);

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
