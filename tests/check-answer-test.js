// Tests check-answer.js, which checks one answer for serve.js: SQL on a real database, and what counts of a reading by Claude.
// Run from the repository root: node tests/check-answer-test.js
// It asks no model, starts no server and writes no file. tests/serve-test.js tests the way through the server.
'use strict';
const C = require('../check-answer.js');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));

// ---------------------------------------------------------------- SQL
if (!C.run({ exhibit: 'a: one row\nn\n1', model: 'select n from a', result: 'n\n1' }, 'select 1').ran) console.log('skipped: SQL needs Node 22.16 or later');
else {
  const tasks = C.tasks();
  // These can't run in SQLite, so the page looks for the parts of a good query instead: MERGE, PostgreSQL only, and a table that shows
  // fewer columns than the query needs.
  const CANNOT = ['ae-sql-s02', 'ae-sql-s05', 'ana-q02'], ran = tasks.map((t) => [t.id, C.run(t, t.model)]);
  same('every SQL task runs with its tables, and its good query is right (a new one that can\'t: add it to CANNOT)', ran.filter(([, r]) => r.ran === null).map(([id]) => id).sort(), CANNOT);
  same('in the right order too', ran.filter(([, r]) => r.ran && !(r.right && r.order)).map(([id, r]) => id + ' ' + JSON.stringify(r)), []);
  check('the server takes every task', tasks.length > 25 && tasks.every((t) => C.goodSql({ id: t.id, sql: t.model })), tasks.filter((t) => !C.goodSql({ id: t.id, sql: t.model })).map((t) => t.id).join());

  // One small task, and other ways to say it.
  const t = { exhibit: 'orders: one row per order\nid | city | paid | note\n1 | Oslo | 10.5 | a\n2 | Bergen | 20 | NULL\n3 | Oslo | 4 | b\n\ncodes: one row per code\ncode\ncurrent\n30', model: 'SELECT city, SUM(paid) AS paid FROM orders GROUP BY city ORDER BY city;', result: 'city | paid\nBergen | 20\nOslo | 14.5' };
  const run = (sql) => C.run(t, sql), short = (sql) => { const r = run(sql); return r.ran ? (r.right ? 'right' : 'wrong') + (r.order ? '' : ', other order') : r.ran === null ? 'not here' : (r.other ? 'other words: ' : 'refused: ') + r.error; };
  same('the tables of a task, with NULL, and a column of words that holds a number', C.tables(t.exhibit), [{ name: 'orders', cols: ['id', 'city', 'paid', 'note'], text: [false, true, false, true], rows: [[1, 'Oslo', 10.5, 'a'], [2, 'Bergen', 20, null], [3, 'Oslo', 4, 'b']] }, { name: 'codes', cols: ['code'], text: [true], rows: [['current'], ['30']] }]);
  Object.entries({
    'select o.city, total(paid) from orders o group by 1 order by 1': 'right',
    'with x as (select distinct city from orders) select (select sum(paid) from orders where city = x.city), city from x order by city': 'right', // the columns in another order
    'select city, sum(paid) from orders group by city order by city desc': 'right, other order',
    'select city, sum(paid) from orders where city <> \u2018Oslo\u2019 group by city \u2014 no Oslo': 'wrong', // as an iPad types it
    'select city, count(*) from orders group by city order by city': 'wrong',
    'select city, sum(paid), 1 from orders group by city order by city': 'wrong',
    'select city, round(sum(paid)) from orders group by city order by city': 'wrong',
    'select town from orders': 'refused: no such column: town',
    'select city form orders': 'refused: near "orders": syntax error',
    'select city, sum(paid)::int from orders group by city': 'other words: unrecognized token: ":"',
    'select date_trunc(\'month\', city) from orders': 'other words: no such function: date_trunc',
    'selct city from orders': 'refused: it starts with "selct", not with SELECT or WITH',
    '-- only a note': 'refused: there is no query in it',
    'SELECT* from orders': 'wrong',
    '/* one row per city */ select city, sum(paid) from orders group by city order by city;': 'right',
    '(select city from orders)': 'other words: it starts with "(", not with SELECT or WITH',
    'delete from orders': 'refused: it starts with "delete", not with SELECT or WITH',
    'attach \'/etc/passwd\' as x': 'refused: it starts with "attach", not with SELECT or WITH',
    'with x as (select 1) select load_extension(\'x\')': 'not here'
  }).forEach(([sql, want]) => same(sql.slice(0, 80), short(sql), want));
  same('both results as text, for the page', [run('select note, 1 from orders where id > 1').got, run('select 1').want], ['note | 1\nNULL | 1\nb | 1', 'city | paid\nBergen | 20\nOslo | 14.5']);
  same('a task whose good query gives something else than the page prints can\'t be checked here', C.run({ ...t, result: 'city | paid\nOslo | 99' }, t.model), { ran: null });
}

// ---------------------------------------------------------------- what counts of a reading
{
  const x = { points: ['one', 'two', 'three', 'four'], said: 'The code is 128 plus 9, so it\u2019s the kill signal. I check L soft first.' };
  const out = C.tidy({ points: [{ n: 1, quote: 'the code is 128 plus 9', verdict: 'said' }, { n: 2, quote: 'Docker waits ten seconds', verdict: 'said' }, { n: 4, quote: 'I check L soft', verdict: 'partly' }], wrong: [{ said: 'it\'s the kill signal', fact: 'A.' }, { said: 'never said this at all', fact: 'B.' }, { said: 'kill signal', fact: '' }], fix: 'Say more.' }, x);
  same('a point counts only with words that were said, and one that the reading left out is missing', out.points, [{ is: 'said', quote: 'the code is 128 plus 9' }, { is: 'missing', quote: '' }, { is: 'missing', quote: '' }, { is: 'partly', quote: 'I check L soft' }]);
  same('and so does a mistake', [out.wrong, out.fix], [[{ said: 'it\'s the kill signal', fact: 'A.' }], 'Say more.']);
  same('a reading without anything has nothing', C.tidy({}, x), { points: x.points.map(() => ({ is: 'missing', quote: '' })), wrong: [], fix: '' });
  const good = { ref: 'network#dns', ask: 'What is DNS?', points: ['It maps names.'], short: '', trap: '', said: 'It maps names.' };
  same('what the server takes', [good, null, { ...good, said: ' ' }, { ...good, points: [] }, { ...good, points: [1] }, { ...good, said: 'x'.repeat(8001) }, { ...good, trap: undefined }].map(C.goodSay), [true, false, false, false, false, false, false]);
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
