// Checks one answer of the reader, for serve.js (POST /api/check):
//   say(x)   words that were said or typed, against the key points of their question. Claude Code on this computer reads them (claude -p,
//            with the reader's own plan), so these words go to Anthropic, like everything that is typed in Claude Code. It gets no tools.
//   sql(x)   a query for a task of the site, on a real database in memory (node:sqlite) with its tables. Nothing leaves this computer.
// Every check of words is kept in private/checks.jsonl, so that a stronger model can read the same answers again:
//   node check-answer.js compare [how many] [model]
// It needs no packages. CLAUDE_BIN names another program than Claude Code, for the tests.
'use strict';
const { spawn } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm');

const MODEL = 'claude-haiku-5-5', STRONGER = 'claude-sonnet-5-6', WAIT = 45000;

// ---------------------------------------------------------------- words, by Claude
// Tested on 2026-12-24 with 22 made-up answers, typed and dictated: 96 of 99 points as marked by hand, and none that was not said.
const RULES = `You check one spoken answer of a person who practices for a job interview. You get the question, the key points of a good answer, a model answer, a common mistake, and the words that were said.
The words come from speech recognition. Read words that sound alike as the technical term that was meant ("L soft" is lsof). Never judge grammar, accent, style or length.

For each key point give one verdict:
- "said": the idea is there, in any words. The learner does not need the terms of the key point.
- "partly": the idea is started, but the part that matters is missing.
- "missing": it is not there, or the opposite was said, or only a keyword was named without saying anything about it.
"quote": the exact words from the answer that show it, copied letter for letter, at most 15 words. Empty for "missing". Never quote the key points or the model answer.
Be strict: when you are not sure that the idea was said, take the lower verdict. Do not give credit for what the learner probably knows.

"wrong": statements in the answer that are factually wrong, each with the words that were said and the correct fact in one short sentence. Empty when nothing is wrong. Something that is only missing is not wrong. A correct point that is not in the list is not wrong.
"fix": one sentence for the next time, with the most important thing that was missing or wrong. Write the sentence itself, as the learner would say it in the interview ("If that flag is false, I check whether the stop took too long."), and no advice about it ("Add that ...", "Explain ..."). Plain English, at most 25 words. For a story of the learner never invent facts: leave a gap in [brackets]. Empty when every point was said and nothing was wrong.`;
const TEXT = { type: 'string' }, shape = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
const SCHEMA = shape({
  points: { type: 'array', items: shape({ n: { type: 'integer' }, quote: TEXT, verdict: { type: 'string', enum: ['said', 'partly', 'missing'] } }) },
  wrong: { type: 'array', items: shape({ said: TEXT, fact: TEXT }) }, fix: TEXT
});
const str = (v, most) => typeof v === 'string' && v.length <= most, full = (v, most) => str(v, most) && !!v.trim();
function goodSay(x) {
  return !!x && full(x.ref, 80) && full(x.ask, 1000) && full(x.said, 8000) && str(x.short, 4000) && str(x.trap, 2000) && Array.isArray(x.points) && x.points.length > 0 && x.points.length <= 12 && x.points.every((p) => full(p, 1000));
}
function prompt(x) {
  return 'QUESTION\n' + x.ask + '\n\nKEY POINTS\n' + x.points.map((p, i) => (i + 1) + '. ' + p).join('\n') + '\n\nMODEL ANSWER\n' + x.short + '\n\nCOMMON MISTAKE\n' + (x.trap || '-') +
    '\n\nWHAT WAS SAID (' + x.said.trim().split(/\s+/).length + ' words)\n"""\n' + x.said + '\n"""';
}
function program() {
  return process.env.CLAUDE_BIN || [path.join(os.homedir(), '.local', 'bin', 'claude'), '/opt/homebrew/bin/claude', '/usr/local/bin/claude'].find((f) => fs.existsSync(f)) || 'claude';
}
// One question to Claude. It fails with an Error that says why in one word: signin, limit, slow, none (no Claude Code here) or failed.
function claude(x, model, signal) {
  return new Promise((ok, no) => {
    // An empty folder, so that no notes or settings of a project are read. Only what the program needs of the environment, so that an API
    // key which is set for something else is not used, and paid, by accident.
    const dir = path.join(os.tmpdir(), 'check-answer');
    fs.mkdirSync(dir, { recursive: true });
    const env = { HOME: os.homedir(), USER: os.userInfo().username, PATH: process.env.PATH, TMPDIR: os.tmpdir(), LANG: 'en_US.UTF-8', DISABLE_AUTOUPDATER: '1' };
    const p = spawn(program(), ['-p', '--model', model, '--effort', 'low', '--system-prompt', RULES, '--tools', '', '--strict-mcp-config', '--disable-slash-commands', '--setting-sources', '',
      '--no-session-persistence', '--output-format', 'json', '--json-schema', JSON.stringify(SCHEMA)], { cwd: dir, env, stdio: ['pipe', 'pipe', 'ignore'], signal, killSignal: 'SIGKILL' });
    const timer = setTimeout(() => { p.kill('SIGKILL'); no(new Error('slow')); }, WAIT);
    let text = '';
    p.stdout.on('data', (c) => { text += c; });
    p.on('error', (e) => { clearTimeout(timer); no(new Error(e.code === 'ENOENT' ? 'none' : 'failed')); });
    p.on('close', () => {
      clearTimeout(timer);
      let r = null;
      try { r = JSON.parse(text); } catch (e) { /* no answer */ }
      if (r && r.structured_output && !r.is_error) return ok(r.structured_output);
      const why = String((r && r.result) || text);
      no(new Error(/log ?in|oauth|authenticat|api key/i.test(why) ? 'signin' : /limit/i.test(why) ? 'limit' : 'failed'));
    });
    p.stdin.on('error', () => { /* the program ended before it read everything: close says why */ });
    p.stdin.end(prompt(x));
  });
}
// The reading is checked too: a point counts only with a quote whose words are in the answer, and so does a mistake.
const words = (t) => String(t || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").match(/[\p{L}\p{N}]+(?:'\p{L}+)?/gu) || [];
function tidy(out, x) {
  const had = new Set(words(x.said)), real = (q) => { const w = words(q); return w.length > 0 && w.filter((y) => had.has(y)).length >= w.length * 0.7; };
  return {
    points: x.points.map((_, i) => {
      const p = (out.points || []).find((y) => y.n === i + 1);
      return p && p.verdict !== 'missing' && real(p.quote) ? { is: p.verdict, quote: p.quote } : { is: 'missing', quote: '' };
    }),
    wrong: (out.wrong || []).filter((w) => real(w.said) && w.fact).slice(0, 3),
    fix: String(out.fix || '')
  };
}
// say(x, file, signal): x is { ref, ask, points: [text], short, trap, said }. Gives { points: [{ is: said, partly or missing, quote }],
// wrong: [{ said, fact }], fix }. file: where the check is kept. signal: the reader has gone on, so nobody waits any more.
async function say(x, file, signal) {
  const at = Date.now(), out = tidy(await claude(x, MODEL, signal), x);
  if (file) {
    const { ref, ask, points, short, trap, said } = x;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, JSON.stringify({ at: new Date(at).toISOString(), ms: Date.now() - at, model: MODEL, x: { ref, ask, points, short, trap, said }, out }) + '\n');
  }
  return out;
}

// ---------------------------------------------------------------- compare: a stronger model reads the same answers
const passes = (out) => out.points.filter((p) => p.is !== 'missing').length * 2 >= out.points.length && !out.wrong.length;
async function compare(file, many, model) {
  let list = [];
  try { list = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(-many); } catch (e) { /* none yet */ }
  if (!list.length) return console.log('No checks yet in ' + file + '.');
  const todo = list.slice(), lines = [];
  let points = 0, same = 0, rating = 0, read = 0;
  await Promise.all([0, 1, 2].map(async () => {
    while (todo.length) {
      const c = todo.shift();
      let other;
      try { other = tidy(await claude(c.x, model), c.x); } catch (e) { lines.push('NOT READ (' + e.message + '): ' + c.x.ask); continue; }
      read++;
      if (passes(other) === passes(c.out)) rating++; else lines.push((passes(c.out) ? 'Got it' : 'Not yet') + ', but the other model says ' + (passes(other) ? 'Got it' : 'Not yet') + ': ' + c.x.ask);
      c.out.points.forEach((p, i) => {
        points++;
        if ((p.is === 'missing') === (other.points[i].is === 'missing')) same++;
        else lines.push('  ' + p.is + ', the other model: ' + other.points[i].is + '. ' + c.x.points[i] + (p.quote || other.points[i].quote ? ' ("' + (p.quote || other.points[i].quote) + '")' : ''));
      });
    }
  }));
  console.log(read + ' answers read again by ' + model + '. The same rating: ' + rating + ' of ' + read + '. The same tick: ' + same + ' of ' + points + ' points.');
  lines.forEach((l) => console.log(l));
}

// ---------------------------------------------------------------- SQL, on a real database
// sql(x) with x { id, sql }: the task and the query. Gives { ran: true, right, order, got, want } with the rows as text ("a | b" in lines),
// order false when the rows are right and only their order is not. { ran: false, error, other } when the database refused the query, other: it
// has words of another kind of database, so it can still be right. { ran: null } when this task can't run here, such as one with MERGE. The
// query runs in a process of its own, so that an endless one can be ended.
function goodSql(x) { return !!x && full(x.sql, 8000) && typeof x.id === 'string' && /^[\w-]{1,60}$/.test(x.id); }
// The SQL tasks, from the site's own files. A request only names its task: a script from outside could open other files of this computer.
function tasks() {
  const dir = path.join(__dirname, 'site', 'data', 'scen'), w = {};
  w.window = w;
  vm.createContext(w);
  fs.readdirSync(dir).filter((f) => f.endsWith('.js')).forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), w); } catch (e) { /* a file that says nothing alone */ } });
  return (w.SCEN || []).filter((t) => t.type === 'sql');
}
function sql(x, signal) {
  return new Promise((ok) => {
    const p = spawn(process.execPath, ['--no-warnings', '--max-old-space-size=256', __filename, 'sql'], { env: {}, stdio: ['pipe', 'pipe', 'ignore'], signal, killSignal: 'SIGKILL' });
    const timer = setTimeout(() => { p.kill('SIGKILL'); ok({ ran: false, error: 'it did not end after 5 seconds' }); }, 5000);
    let text = '';
    p.stdout.on('data', (c) => { text += c; });
    p.on('error', () => { clearTimeout(timer); ok({ ran: null }); });
    p.on('close', () => { clearTimeout(timer); try { ok(JSON.parse(text)); } catch (e) { ok({ ran: null }); } });
    p.stdin.on('error', () => {});
    p.stdin.end(JSON.stringify({ id: x.id, sql: x.sql }));
  });
}
const value = (v) => { v = v.trim(); return /^\(?null\)?$/i.test(v) || v === '' ? null : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v; };
const cells = (line) => line.split('|').map((c) => c.trim());
// The tables of an exhibit: a line with the name, the columns, then the rows. A table of one column has no | at all.
function tables(text) {
  const out = [];
  text.split(/\n\s*\n/).forEach((block) => {
    const lines = block.split('\n').filter((l) => l.trim()), at = lines.findIndex((l) => l.includes('|')), one = at < 0 && lines.length > 1 && /^\w+\s*[:(]/.test(lines[0]) && /^\s*\w+\s*$/.test(lines[1]);
    const head = one ? 1 : at, name = head > 0 && /^(?:table\s+)?["`]?([a-z_]\w*)/i.exec(lines[head - 1].trim());
    if (!name) return;
    const cols = cells(lines[head]).map((c) => c.replace(/\W+/g, '_')), rows = lines.slice(head + 1).filter((l) => (one || l.includes('|')) && !/^[\s|:-]+$/.test(l)).map((l) => cells(l).map(value));
    // A column with one word in it is text, also where it holds a number: 'current', '30', '60'.
    const text = cols.map((_, i) => rows.some((x) => typeof x[i] === 'string'));
    out.push({ name: name[1], cols, text, rows: rows.map((x) => x.map((v, i) => (text[i] && typeof v === 'number' ? String(v) : v))) });
  });
  return out;
}
// run(t, said): the query said on the database of the task t. t has its tables as text (exhibit) or a script that makes them (setup), the good
// query (model) and the rows that the page prints (expect or result).
function run(t, said) {
  let DatabaseSync;
  try { ({ DatabaseSync } = require('node:sqlite')); } catch (e) { return { ran: null }; } // an older Node
  const q = (n) => '"' + n + '"';
  function rows(query) {
    const db = new DatabaseSync(':memory:');
    if (t.setup) db.exec(t.setup);
    else tables(t.exhibit || '').forEach((y) => {
      db.exec('create table ' + q(y.name) + ' (' + y.cols.map((c, i) => q(c) + (y.text[i] ? ' text' : ' numeric')).join(', ') + ')');
      const add = db.prepare('insert into ' + q(y.name) + ' values (' + y.cols.map(() => '?').join(', ') + ')');
      y.rows.forEach((r) => add.run(...y.cols.map((_, i) => (r[i] === undefined ? null : r[i]))));
    });
    const st = db.prepare(query);
    st.setReturnArrays(true); // as objects, two columns with one name would be one
    return { cols: st.columns().map((c) => c.name), rows: st.all() };
  }
  // A number is right when it is right in the decimals that the good query gives: 33.3333 for 33.3, but not 3.4 for 3.
  const alike = (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') return a === b || (typeof a === 'string' && typeof b === 'string' && a.trim().toLowerCase() === b.trim().toLowerCase());
    const d = (String(b).split('.')[1] || '').length;
    return Math.abs(a - b) <= (d ? 0.5 * Math.pow(10, -Math.min(d, 6)) + 1e-9 : 0.005);
  };
  const row = (a, b) => a.length === b.length && a.every((v, i) => alike(v, b[i]));
  const equal = (a, b) => a.length === b.length && a.every((r, i) => row(r, b[i]));
  // The same rows in any order. Columns may stand in another order too: then one order has to fit all rows.
  const loose = (a, b) => { const left = b.slice(); return a.length === b.length && a.every((r) => { const i = left.findIndex((s) => row(r, s)); if (i < 0) return false; left.splice(i, 1); return true; }); };
  const orders = (n) => (n > 6 ? [] : (function all(l) { return l.length < 2 ? [l] : [].concat(...l.map((v, i) => all(l.filter((_, j) => j !== i)).map((r) => [v].concat(r)))); })([...Array(n).keys()]));
  const print = (y) => [y.cols].concat(y.rows.slice(0, 40)).map((r) => r.map((v) => (v === null ? 'NULL' : String(v).slice(0, 60).replace(/\s*\|\s*/g, ' / '))).join(' | ')).join('\n') + (y.rows.length > 40 ? '\n(' + (y.rows.length - 40) + ' more rows)' : '');
  let want, got;
  // The task itself first: only when the good query gives the result that the page prints does this database fit the task.
  try {
    want = rows(t.model);
    const shown = (t.expect || t.result || '').split('\n').filter((l) => l.trim()).slice(1).map((l) => cells(l).map(value));
    if (!want.rows.length || !loose(want.rows, shown)) return { ran: null };
  } catch (e) { return { ran: null }; }
  // An iPad types curly quotes and long dashes. Only one query is read, so no file of this computer is in reach.
  const query = said.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '--'), bare = query.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:[^']|'')*'/g, (m) => (m[0] === "'" ? "''" : ' '));
  // A slip in the first word, such as "selct". PostgreSQL lets a query start with a bracket, SQLite does not.
  const first = (/\w+|\S/.exec(bare) || [])[0];
  if (!/^(with|select|values)$/i.test(first)) return { ran: false, error: first ? 'it starts with "' + first.slice(0, 20) + '", not with SELECT or WITH' : 'there is no query in it', other: first === '(' };
  if (/\b(attach|load_extension)\b/i.test(bare)) return { ran: null };
  // What PostgreSQL or Snowflake know and SQLite does not.
  try { got = rows(query); } catch (e) { return { ran: false, error: e.message, other: /no such function/.test(e.message) || /::|\b(interval|extract|ilike|qualify|lateral|similar\s+to|fetch\s+first|top\s+\d+|any\s*\(|(date|timestamp)\s+')/i.test(bare) }; }
  const n = want.cols.length, right = loose(got.rows, want.rows) || (got.cols.length === n && got.rows.length === want.rows.length && orders(n).some((o) => loose(got.rows.map((r) => o.map((i) => r[i])), want.rows)));
  const sorted = /\border\s+by\b[^()]*;?\s*$/i.test(t.model);
  return { ran: true, right, order: !right || !sorted || got.rows.every((r, i) => r.slice().sort().join('|') === want.rows[i].slice().sort().join('|')) || equal(got.rows, want.rows), got: print(got), want: print(want) };
}

module.exports = { say, sql, goodSay, goodSql, tidy, run, tables, tasks };
if (require.main === module) {
  const [what, many, model] = process.argv.slice(2);
  if (what === 'sql') { let t = ''; process.stdin.on('data', (c) => { t += c; }).on('end', () => { const x = JSON.parse(t), task = tasks().find((y) => y.id === x.id); process.stdout.write(JSON.stringify(task ? run(task, x.sql) : { ran: null })); }); }
  else if (what === 'compare') compare(path.join(__dirname, 'private', 'checks.jsonl'), Number(many) || 30, model || STRONGER);
  else console.log('node check-answer.js compare [how many] [model]');
}
