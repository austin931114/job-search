// The layout of a card is in tools/card-template.md.
// Turns the employer interview cards (career-data/interview-prep/*.md, one per applied job) into site/data/cards.js, so that
// the study site can show them on an iPad: serve.js serves only site/, and the cards live outside it.
//
//   node tools/card-digest.js          writes site/data/cards.js
//   node tools/card-digest.js --check  only says whether the file is out of date (exit 1 if it is)
//   node tools/card-digest.js elevenlabs-forward-deployed-engineer   prints what one card gives
//
// Run it after any change to a card. check-data.js says so when it is due.
//
// What it takes from each card, and nothing else:
//   the header       Tracker (number, score, status) and Study first
//   the 15-minute version, the table of the interview steps without its # and Evidence columns (a step that no source names
//   gets the words "Not reported" as a fifth value), the five questions to ask,
//   and the study list (tier and subject ids) with its job family.
// From the site itself: the employer's market subject (market), when a study guide section names the card's file in its
// cards field and one subject reads that section (site/data/guide/gaps-markets.js and the group market of subjects.js).
// Everything else stays on the card: no page shows it. Links to pages outside the site (reports, sources) keep
// only their text, and citation numbers such as [3] are dropped, because the site has no source list for them. Tags such
// as [candidate reports only] and [inferred from JD] stay: they say how far to trust a line.
//
// The repository is public, and so is every card, but the site must not show some things even so: recruiter names,
// staff below the founders, the owner's form answers. The cards' own rules keep these out. This script also prints
// every line that has a word from this computer's own list, if it has one, so that a person can read it.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const CARDS = path.join(ROOT, 'career-data', 'interview-prep');
const OUT = path.join(ROOT, 'site', 'data', 'cards.js');
const WATCH = (() => {
  try { return new RegExp(JSON.parse(fs.readFileSync(path.join(ROOT, 'private', 'career-profile', 'posting-filter.json'), 'utf8')).card_words || '(?!)', 'i'); } catch (e) { return /(?!)/; }
})();

// ------------------------------------------------------------ text
// Links keep their text. Citation numbers go: "(as of 2026-11; [3] [4])" becomes "(as of 2026-11)".
function clean(s) {
  return String(s || '')
    .replace(/\[([^\]]*)\]\(([^)\s]*)\)/g, '$1')
    .replace(/\s*\[\d+\](?:\s*[;,]?\s*\[\d+\])*/g, '')
    .replace(/\(\s*;\s*/g, '(').replace(/;\s*\)/g, ')').replace(/\(\s*\)/g, '').replace(/\(\s*([;,]\s*)+/g, '(')
    .replace(/\s+([,;.)])/g, '$1').replace(/\u2014/g, ', ').replace(/\u2013/g, ' to ')
    .replace(/[ \t]+/g, ' ').trim();
}
// The subjects a line names, in order: by a link to its page, or by its id in backticks when that is a subject's id.
let KNOWN = null;
function known() {
  if (KNOWN) return KNOWN;
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'data', 'subjects.js'), 'utf8'), ctx);
  KNOWN = new Set([].concat(...(ctx.window.SUBJECTS || []).map((g) => g.list.map((x) => x.id))));
  return KNOWN;
}
function subjectIds(s) {
  const out = [];
  String(s).replace(/(?:subject\.html\?id|learn\.html\?topic)=([a-z0-9-]+)|`([a-z0-9-]+)`/g, (m, a, b) => { const id = a || b; if ((a || known().has(id)) && out.indexOf(id) < 0) out.push(id); return m; });
  return out;
}
// The lines of one "## Heading (tag)" section, up to the next "## ".
function section(lines, start) {
  const i = lines.findIndex((l) => l.indexOf('## ' + start) === 0);
  if (i < 0) return [];
  const out = [];
  for (let k = i + 1; k < lines.length && lines[k].indexOf('## ') !== 0; k++) out.push(lines[k]);
  return out;
}
// Bullets, with their wrapped or indented lines joined to them.
function bullets(lines) {
  const out = [];
  lines.forEach((l) => {
    if (/^\s*[-*] /.test(l) || /^\s*\d+\. /.test(l)) out.push(l.replace(/^\s*([-*]|\d+\.) /, ''));
    else if (l.trim() && out.length && !/^\s*\|/.test(l) && !/^#/.test(l)) out[out.length - 1] += ' ' + l.trim();
  });
  return out.map(clean).filter(Boolean);
}
function field(lines, name) {
  const l = lines.filter((x) => x.indexOf('**' + name + ':**') === 0)[0];
  return l ? l.slice(name.length + 5).trim() : '';
}

// A step that no source names: its Evidence cell is empty, begins with "none", "no" or "not reported", or only says that the step
// is inferred. The page has to say so, or the reader prepares for a round that may not exist. What it gives is the text for the
// page, with the card's own words on which job is meant ("Not reported for this role"), or '' for a step that has a source.
function unreported(format, evidence) {
  if (!/^(?:|(?:none|no|not reported)\b.*|\[inferred[^\]]*\])$/i.test(String(evidence || '').trim())) return '';
  const m = /\bnot reported ((?:for|at) [^;.:,|]+)/i.exec(format + '; ' + evidence);
  return 'Not reported' + (m ? ' ' + m[1].trim() : '');
}

// ------------------------------------------------------------ one card
function read(file) {
  const text = fs.readFileSync(path.join(CARDS, file), 'utf8'), lines = text.split(/\r?\n/);
  if (!/^# Interview Intel: /.test(lines[0])) return null;
  const head = lines[0].replace(/^# Interview Intel: /, ''), comma = head.indexOf(', ');
  const t = /#(\d+), score ([\d.]+)\/5, status (\w+)/.exec(field(lines, 'Tracker')) || [];
  // The interview steps: the rows of the table.
  const st = section(lines, 'Interview steps'), rows = st.filter((l) => /^\s*\|/.test(l)).map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  const table = rows.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c) || c === ''));
  const cols = table.length ? table[0].map((h, i) => (/^#$|^evidence$/i.test(h) ? -1 : i)).filter((i) => i >= 0) : [];
  const at = (re) => (table[0] || []).findIndex((h) => re.test(h)), format = at(/^format/i), evidence = at(/^evidence$/i);
  // The study list: "- More important: [name](../../site/subject.html?id=x) `x`: why" (one line may name two subjects).
  const topics = section(lines, 'Site topics to study'), study = [];
  let job = '';
  topics.forEach((l) => {
    const j = /(?:prepare|plan)\.html\?job=([a-z0-9-]+)/.exec(l); if (j && !job) job = j[1];
    const m = /^\s*-\s*(More important|Less important|Can skip):\s*(.*)$/.exec(l);
    if (m) {
      const ids = subjectIds(m[2]);
      if (ids.length) study.push({ tier: { 'More important': 'more', 'Less important': 'less', 'Can skip': 'skip' }[m[1]], ids });
    }
  });
  return {
    id: file.replace(/\.md$/, ''), employer: comma > 0 ? head.slice(0, comma) : head, title: comma > 0 ? head.slice(comma + 2) : '',
    tracker: Number(t[1]) || 0, score: t[2] || '', status: t[3] || '', job,
    first: subjectIds(field(lines, 'Study first')),
    short: bullets(section(lines, 'The 15-minute version')),
    steps: { rows: table.slice(1).map((r) => cols.map((i) => clean(r[i] || '')).concat(evidence < 0 ? [] : unreported(r[format] || '', r[evidence]) || [])) },
    ask: bullets(section(lines, 'Five questions to ask')).map((q) => q.replace(/\s*\[[^\]]*\]\s*$/, '')),
    study
  };
}

// The market subject of each card file: the subject that reads the study guide section whose cards field names the file.
function markets() {
  const ctx = { window: {} }, out = {}, dir = path.join(ROOT, 'site', 'data', 'guide');
  vm.createContext(ctx);
  fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().forEach((f) => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f }));
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'data', 'subjects.js'), 'utf8'), ctx, { filename: 'subjects.js' });
  const subjects = [].concat(...(ctx.window.SUBJECTS || []).map((g) => g.list));
  (ctx.window.GUIDE || []).forEach((sec) => (sec.cards || []).forEach((file) => {
    const readers = subjects.filter((x) => String(x.read || '').split(/\s+/).indexOf(sec.id) >= 0);
    if (readers.length === 1) out[file.replace(/\.md$/, '')] = readers[0].id;
  }));
  return out;
}
function all() {
  const mk = markets();
  return fs.readdirSync(CARDS).filter((f) => f.endsWith('.md')).sort().map(read).filter(Boolean).map((c) => { if (mk[c.id]) c.market = mk[c.id]; return c; });
}
// Two kinds of file, so that the start page stays small: data/cards.js lists every card in a few words (the start page
// loads it), and data/card/<id>.js holds one card's text (the plan page loads only the card it shows).
const INDEX = ['id', 'employer', 'title', 'job', 'tracker', 'score', 'status'];
const TEXT = ['first', 'market', 'short', 'steps', 'ask', 'study'];
const DIR = path.join(ROOT, 'site', 'data', 'card');
function draw(cards) {
  return '// Written by tools/card-digest.js from the employer cards in career-data/interview-prep/. Do not edit by hand: change the card,\n' +
    '// then run node tools/card-digest.js. One line per card: id (the card\'s file name), employer, title, job family (job, an id in\n' +
    '// data/paths.js), tracker number, score and status. The text of each card is in data/card/<id>.js.\n' +
    'window.CARDS = [\n' + cards.map((c) => '  ' + JSON.stringify(INDEX.reduce((o, k) => { o[k] = c[k]; return o; }, {}))).join(',\n') + '\n];\n';
}
function drawOne(c) {
  return '// Written by tools/card-digest.js from career-data/interview-prep/' + c.id + '.md. Do not edit by hand: change the card, then\n' +
    '// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer\'s market subject when\n' +
    '// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study\n' +
    '// list (study: tier and subject ids, in the card\'s order). Citation numbers are left out; the card has the sources.\n' +
    'window.CARD = window.CARD || {};\nwindow.CARD[' + JSON.stringify(c.id) + '] = ' + JSON.stringify(TEXT.reduce((o, k) => { if (c[k] !== undefined) o[k] = c[k]; return o; }, {}), null, 1) + ';\n';
}
// Every file the cards give, by path from the repository root.
function files(cards) {
  const out = {};
  out[path.relative(ROOT, OUT)] = draw(cards);
  cards.forEach((c) => { out[path.relative(ROOT, path.join(DIR, c.id + '.js'))] = drawOne(c); });
  return out;
}
// The card files on disk that no card gives any more.
function stale(want) { return fs.existsSync(DIR) ? fs.readdirSync(DIR).map((f) => path.relative(ROOT, path.join(DIR, f))).filter((f) => !(f in want)) : []; }
function outOfDate(want) {
  return Object.keys(want).filter((f) => !fs.existsSync(path.join(ROOT, f)) || fs.readFileSync(path.join(ROOT, f), 'utf8') !== want[f]).concat(stale(want));
}

module.exports = { read, all, draw, drawOne, files, outOfDate, clean, unreported, OUT, DIR };

if (require.main === module) {
  const args = process.argv.slice(2), cards = all(), want = files(cards);
  if (args[0] === '--check') {
    const old = outOfDate(want);
    console.log(old.length ? 'The card files are out of date (' + old.length + ', such as ' + old[0] + '): run node tools/card-digest.js' : 'The card files are up to date.');
    process.exit(old.length ? 1 : 0);
  }
  if (args.length) { args.forEach((id) => console.log(JSON.stringify(cards.filter((c) => c.id === id)[0] || 'no card ' + id, null, 2))); process.exit(0); }
  if (!fs.existsSync(DIR)) fs.mkdirSync(DIR);
  let changed = 0;
  Object.keys(want).forEach((f) => { const p = path.join(ROOT, f); if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== want[f]) { fs.writeFileSync(p, want[f]); changed++; } });
  stale(want).forEach((f) => { fs.unlinkSync(path.join(ROOT, f)); changed++; });
  const watch = [];
  cards.forEach((c) => c.short.concat(c.ask, c.steps.rows.map((r) => r.join(' | '))).forEach((x) => { if (WATCH.test(x)) watch.push(c.id + ': ' + x.slice(0, 160)); }));
  console.log(cards.length + ' cards (' + changed + ' files written or removed): ' + cards.filter((c) => !c.job).length + ' without a job family, ' + cards.filter((c) => !c.short.length).length + ' without a 15-minute version, ' + cards.filter((c) => !c.steps.rows.length).length + ' without interview steps.');
  if (watch.length) { console.log('\nLines with a word from the local list. Read each one:'); watch.forEach((w) => console.log('  ' + w)); }
}
