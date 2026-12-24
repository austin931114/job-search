// Tests the choices of the cheat sheet in site/data/concepts/: pointers, short lines, sources, and what a concept shows in each version. They run
// with the site's own data and a stand-in for the browser. What a plan makes of them is in tests/sheet-test.js, and what the page shows in
// tests/read-test.js. Run from the repository root:
//   node tests/concepts-test.js       or --show tcp to print a concept, or --sheet aws-support:tech for the sheet of a plan
// It touches no file, starts no server and sends nothing. What a finger does is in tests/read-page-test.js. Only --accept writes: it saves
// the first words of every sentence that the sheet points to (tests/concepts-starts.json), after you have read the changed ones. It also saves
// the words of a short line that its text does not have, and prints the new ones: compare each of these lines with node tests/concepts-test.js --show ID.
'use strict';
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + (Array.isArray(detail) ? detail.slice(0, 12).join(' | ') : detail) + ')'));
}
const { page, problems, twice, strange, RECORD: STARTS } = require('../tools/check-concepts.js');
const W = page('read.html'), C = W.Concepts;
const wants = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] || ''; };
if (wants('--show') !== null) {
  // Each line of a concept: the first version that shows it, where it stands, and its words.
  const id = wants('--show'), full = C.card(id, 'full'), first = (x) => C.VERSIONS.find((v) => C.card(id, v.id).parts.some((p) => (p.pieces || []).some((y) => y.from === x.from))).name;
  console.log(full.name + (full.full ? ' (' + full.full + ')' : '') + '\n' + full.parts.map((p) => p.name ? p.name + ':\n' + (p.pieces ? p.pieces.map((x) => '  ' + first(x).padEnd(7) + x.from.padEnd(30) + x.text) : p.list.map((x) => '  ' + x)).join('\n') : 'Texts: ' + p.list.join(' ')).join('\n'));
  process.exit(0);
}
if (wants('--sheet') !== null) {
  // The sheet of a plan, such as --sheet aws-support:tech
  const [job, kind] = (wants('--sheet') || 'aws-support:tech').split(':'), s = C.sheet({ job, kind: kind || 'tech', time: '1d' });
  s.areas.forEach((a) => { console.log(a.name); a.topics.forEach((t) => console.log('  ' + t.name + ', in ' + Math.floor(t.n) + ' reports: ' + t.concepts.map((c) => c.id + ' ' + c.from).join(', '))); });
  process.exit(0);
}
const text = (l) => l.map((x) => x.text).join(' ');
const bareText = (h) => String(h || '').replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

// ---------------------------------------------------------------- a pointer gives checked sentences, word for word
check('a pointer gives a sentence of the word list', text(C.read('tcp.vs:1')) === 'UDP has no connection and no resending.', text(C.read('tcp.vs:1')));
check('... or several', text(C.read('split-horizon-dns.vs:1-2')) === 'A cached old answer is a matter of time. Here the difference is the place.', text(C.read('split-horizon-dns.vs:1-2')));
check('... or an item of a checked text', text(C.read('network#tcpudp.points:1')) === 'TCP sets up a connection and repairs losses; UDP does neither.', text(C.read('network#tcpudp.points:1')));
check('... or one sentence of an item', text(C.read('network#tcpudp.deep:2/3')) === 'If no confirmation comes in time, the sender sends the data again.', text(C.read('network#tcpudp.deep:2/3')));
check('... or of the answer to a follow-up question, without the question', text(C.read('network#http.next:1/1')) === 'Each request stands on its own, and the server does not have to remember the one before.', text(C.read('network#http.next:1/1')));
check('... or of the note under an example', text(C.read('linux#java.ex:2')) === '`report-export` is in a loop: it used the CPU for all of its 2.44 seconds.', text(C.read('linux#java.ex:2')));
check('... and says where each sentence stands', C.read('tcp.vs:1')[0].from === 'tcp.vs:1', JSON.stringify(C.read('tcp.vs:1')));
check('a sentence is not cut inside a command', text(C.read('dns-record.ex:2')) === 'The answer `example.com. 300 IN MX 10 mail.example.com.` reads: name, TTL, class, type, value.', text(C.read('dns-record.ex:2')));
check('a sentence ends after a number, but not after the number of a step', C.sentences('It is on 443. HTTP/2 uses TCP.').length === 2 && C.sentences('**1. Ask.** Then look.').length === 2, JSON.stringify([C.sentences('It is on 443. HTTP/2 uses TCP.'), C.sentences('**1. Ask.** Then look.')]));
// A section of the study guide (data/guide/) is read by the same names. Its longer text counts on through all of its parts: deep:1, deep:2.
const guide = (id) => W.GUIDE.find((g) => g.id === id), partOf = (id, p) => guide(id).blocks.filter((b) => b.part === p);
check('... or a key point of a section of the study guide', text(C.read('gi-vo-loop.points:1')) === partOf('gi-vo-loop', 'points')[0].ul[0], text(C.read('gi-vo-loop.points:1')));
check('... or a sentence of its short text, or of a mistake', text(C.read('gi-vo-loop.short:2')).startsWith('The hard part is timing') && text(C.read('gi-vo-loop.trap:1/1')).startsWith("Wrong: 'Make the agent wait longer"), text(C.read('gi-vo-loop.trap:1/1')));
check('... or of the answer to a follow-up question, without the question', text(C.read('gi-vo-loop.next:1/1')).startsWith('A cascade when control matters'), text(C.read('gi-vo-loop.next:1/1')));
check('... or of its longer text, without the part that names employers', text(C.read('gi-vo-loop.deep:1/1')).startsWith('A **voice agent** is software') && text(C.read('gi-vo-loop.deep:3')).startsWith('**Listen.**') && !C.read('gi-vo-loop.deep').some((x) => /Forward Deployed Engineer/.test(x.text)), C.read('gi-vo-loop.deep').map((x) => x.text.slice(0, 30)).slice(0, 5));
check('... or a line of its tables', C.read('gi-vo-loop.table:1')[0].cells.join(' | ').startsWith('Speech to text | 350 ms | 500 ms'), JSON.stringify(C.read('gi-vo-loop.table:1')));
check('... or a step of a pattern', text(C.read('support#p-why.frame:1')) === 'Answer the question in your first sentence.', text(C.read('support#p-why.frame:1')));
check('... or a command of a text, with what it shows', C.read('linux#boot.cmds:2')[0].cells.join(' | ') === '`systemctl --failed` | The services that failed in this boot.', JSON.stringify(C.read('linux#boot.cmds:2')));
check('a pointer to nothing gives nothing', C.read('tcp.vs:9').length === 0 && C.read('no-such-word.short').length === 0);

// ---------------------------------------------------------------- a concept is a stack of parts, a version is a level
const D = W.CONCEPTS, LENGTHS = ['15', '60', 'full'];
const split = (s) => String(s || '').split(/\s+/).filter(Boolean), nw = (s) => (String(s).replace(/<[^>]*>/g, ' ').match(/[A-Za-z0-9À-ɏ][^\s]*/g) || []).length;
const ALL = [...new Set(Object.values(D.topics).flatMap(split))];
const partIds = (id, v) => C.card(id, v).parts.map((p) => p.id).join(' ');
const said = (id, v) => C.card(id, v).parts.flatMap((p) => p.pieces || []).map((x) => x.text);
check('the versions are 15 min, 60 min and Full, and each names what starts with it', C.VERSIONS.map((v) => v.id + ' ' + v.tag).join(', ') === '15 Must know, 60 Good to know, full Extra', JSON.stringify(C.VERSIONS));
// 15 min is for the last minutes before an interview: one short line for each concept, and nothing more.
check('15 min shows one short line for TCP, and nothing more', partIds('tcp', '15') === 'what' && said('tcp', '15').join() === D.lines.tcp && nw(D.lines.tcp || '') > 3 && nw(D.lines.tcp) <= 12, partIds('tcp', '15') + ': ' + said('tcp', '15').join(' '));
check('... which names the sentences that it is made from', C.card('tcp', '15').parts[0].pieces[0].from === 'tcp.short network#tcpudp.what:1 network#handshake.points:1', C.card('tcp', '15').parts[0].pieces[0].from);
check('... and 60 min has these sentences instead', said('tcp', '60')[0].startsWith('The transport protocol that carries most traffic') && said('tcp', '60').slice(1, 3).join(' ') === 'TCP first sets up a connection, and then makes sure that all data arrives in the right order. SYN, SYN-ACK, ACK opens every TCP connection.' && !said('tcp', '60').includes(D.lines.tcp), said('tcp', '60')[0]);
check('60 min adds how it works, an example and what it is not', partIds('tcp', '60') === 'what how ex vs', partIds('tcp', '60'));
check('... by the name of the other thing', C.card('tcp', '60').parts[3].name === 'Not the same as UDP', C.card('tcp', '60').parts[3].name);
check('Full adds the checked texts, smaller words and what to remember', partIds('dns', 'full') === 'what how ex vs note texts also', partIds('dns', 'full'));
// "Not the same as UDP" is no place for a sentence about TLS. Full puts the other sentences of that field under "Remember".
const part = (id, v, p) => (C.card(id, v).parts.find((x) => x.id === p) || { pieces: [] }).pieces.map((x) => x.from);
check('under "Not the same as UDP" stands nothing about TLS, also in Full', C.card('tcp', 'full').parts[3].name === 'Not the same as UDP' && part('tcp', 'full', 'vs').join() === 'tcp.vs:1', part('tcp', 'full', 'vs'));
check('... that sentence stands under "Remember"', part('tcp', 'full', 'note').includes('tcp.vs:2'), part('tcp', 'full', 'note'));
check('... and one that the card puts there for Full comes in Full only', part('alias-record', '60', 'vs').join() === 'alias-record.vs:1' && part('alias-record', 'full', 'vs').join() === 'alias-record.vs:1,alias-record.vs:2', part('alias-record', 'full', 'vs'));

check('a plain word starts with a capital letter on the sheet, and a command stays as it is typed', C.card('win-rate', '15').name === 'Win rate' && C.card('curl', '15').name === 'curl', C.card('win-rate', '15').name + ', ' + C.card('curl', '15').name);

// ---------------------------------------------------------------- a new length is one line
// The same site with a version of 30 min between the others: one line more in site/concepts.js, and nothing else.
const W30 = page('read.html', {}, { 'concepts.js': (s) => s.replace(/(\n *)(\{ id: '60', name: '60 min')/, "$1{ id: '30', name: '30 min', tag: 'Should know', words: 5000, tables: 0.2, more: 0.06 },$1$2") }), C30 = W30.Concepts;
const net30 = C30.sheet({ job: 'aws-support', kind: 'tech', time: '1d' }).areas.find((a) => a.id === 'net'), in30 = (v) => net30.topics.flatMap((t) => t.concepts).filter((c) => C30.shows(v, c.from)).map((c) => c.id);
const words30 = (v) => nw(bareText(W30.ReadPage.list(W30.ReadPage.context({ job: 'aws-support', kind: 'tech', time: '1d' }, W30.ReadPage.versionOf(v), {}))));
check('a version of 30 min is one line more', C30.VERSIONS.map((v) => v.id).join(' ') === '15 30 60 full' && in30('15').length < in30('30').length, C30.VERSIONS.map((v) => v.id + ':' + in30(v.id).length).join(' '));
check('... it has everything of the shorter one, and the longer one has everything of it', in30('15').every((id) => in30('30').includes(id)) && in30('30').every((id) => in30('60').includes(id)));
check('... and every version keeps its limit', C30.VERSIONS.every((v) => !v.words || words30(v.id) <= v.words), C30.VERSIONS.map((v) => v.words ? words30(v.id) + ' of ' + v.words : '').join(', '));
// The same with a version of 90 min, longer than that of 60. A concept has at least as much in it as in the shorter ones.
const W90 = page('read.html', {}, { 'concepts.js': (s) => s.replace(/(\n *)(\{ id: 'full', name: 'Full')/, "$1{ id: '90', name: '90 min', tag: 'More', words: 15000, tables: 0.145, more: 0.06 },$1$2") }), C90 = W90.Concepts, plan90 = { job: 'aws-support', kind: 'tech', time: '1d' };
const all90 = C90.sheet(plan90).areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)), parts90 = (c, v) => (C90.shows(v, c.from) ? C90.view(c, v, '', {}).parts.filter((p) => p.pieces).length : 0), less90 = all90.filter((c) => parts90(c, '15') > parts90(c, '60') || parts90(c, '60') > parts90(c, '90') || parts90(c, '90') > parts90(c, 'full'));
check('with one of 90 min too, each concept has at least as much in the longer version', C90.VERSIONS.length === 4 && !less90.length && all90.filter((c) => parts90(c, '60') === 2 && parts90(c, '90') > 2).length > 5, less90.map((c) => c.id + ' ' + ['15', '60', '90', 'full'].map((v) => parts90(c, v)).join(' ')));
const words90 = (v) => nw(bareText(W90.ReadPage.list(W90.ReadPage.context(plan90, W90.ReadPage.versionOf(v), {}))));
check('... and each version keeps its limit there', C90.VERSIONS.every((v) => !v.words || words90(v.id) <= v.words), C90.VERSIONS.map((v) => v.words ? words90(v.id) + ' of ' + v.words : '').join(', '));

// ---------------------------------------------------------------- every entry has a source that exists
const FIELD = { what: 'short', how: 'more', ex: 'ex', vs: 'vs' }, own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const whole = (id, part, q, p = q.replace(/^\+/, '')) => (/^\d/.test(p) ? id + '.' + FIELD[part] + ':' + p : /^[a-z]+(:|$)/.test(p) ? id + '.' + p : p);
// A pointer names a sentence by its number. When somebody adds a sentence in front, the same number means another one. So the first words
// of each sentence are on record. A corrected number or word further on changes nothing here.
const start4 = (x) => ((x.cells ? x.cells.join(' ') : x.text).toLowerCase().match(/[a-z0-9.]+/g) || []).slice(0, 4).join(' ');
let odd = []; const USED = {}, use = (who, p) => C.read(p).forEach((x) => { USED[x.from] = { who, now: start4(x) }; });
Object.keys(D.cards).forEach((id) => ['what', 'how', 'ex', 'vs'].forEach((k) => split(D.cards[id][k]).filter((p) => p !== '-').forEach((p) => use(id, whole(id, k, p)))));
split(D.drop).forEach((p) => use('drop', p)); C.lines().forEach((x) => x.source.forEach((p) => use(x.id, p)));
const WAS = fs.existsSync(STARTS) ? JSON.parse(fs.readFileSync(STARTS, 'utf8')) : {};
if (process.argv.includes('--accept')) {
  const now = {}; Object.keys(USED).forEach((k) => { now[k] = USED[k].now; });
  Object.keys(D.lines).forEach((id) => { const l = strange(C, id, D.lines[id]).filter((w) => !/\d/.test(w)); if (l.length) now['line ' + id] = l.join(' '); });
  Object.keys(now).filter((k) => /^line /.test(k) && WAS[k] !== now[k]).forEach((k) => console.log(k.slice(5) + ' "' + D.lines[k.slice(5)] + '": ' + now[k]));
  fs.writeFileSync(STARTS, '{\n' + Object.keys(now).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(now[k])).join(',\n') + '\n}\n');
  console.log('Saved the first words of ' + Object.keys(USED).length + ' sentences, and the words of the short lines above that their texts do not have.'); process.exit(0);
}
odd = Object.keys(USED).filter((p) => WAS[p] !== USED[p].now).map((p) => p + ' (' + USED[p].who + ') was "' + (WAS[p] || 'not there') + '", is "' + USED[p].now + '"');
check('every pointer still names the sentence that was chosen. If not: read it with --show ID, choose again, then --accept', !odd.length, odd);

// ---------------------------------------------------------------- every area: its concepts, their sources, its tables
// tools/check-concepts.js says what it looks for, and prints the same for one area: node tools/check-concepts.js linux
const AREAS = W.SUBJECTS.filter((g) => g.list.some((t) => own(D.topics, t.id))).map((g) => g.id), COUNT = { concepts: 0, rows: 0, texts: 0 };
AREAS.forEach((a) => {
  const r = problems(W, a); COUNT.concepts += r.ids.length; COUNT.rows += r.rows.length; COUNT.texts += r.texts.length;
  check('nothing is wrong in the area ' + a + ': ' + r.ids.length + ' concepts, ' + r.rows.length + ' lines in tables, ' + r.texts.length + ' texts', r.ids.length > 10 && !r.bad.length, r.bad.map(([name, l]) => name + ': ' + l.slice(0, 5).join('; ')));
});
odd = twice(W.DATA_FILES.concepts.filter((f) => /\/concepts\//.test(f)));
check('no two files have a card for the same concept, or the same topic', !odd.length, odd);
odd = fs.readdirSync(path.join(SITE, 'data', 'concepts')).filter((f) => !W.DATA_FILES.concepts.includes('data/concepts/' + f));
check('every file of data/concepts/ is loaded', !odd.length, odd);
// The tool finds a fault of each kind. Each one is put into a copy of the text of net.js in memory.
[['a pointer to nothing', "udp: { how: '1'", "udp: { how: '9'", 'a pointer names nothing'], ['a row of a table where a sentence belongs', "udp: { how: '1'", "udp: { how: 'network#numbers.table:2'", 'a pointer names nothing, or a row of a table'],
  ['a name that is a question', "name: 'Closing a connection'", "name: 'How does a connection close?'", 'a concept is called like a question'],
  ['a number that its source does not have', "'Ports 22, 53, 80, 443'", "'Ports 22, 53, 80, 444'", 'a cell written by hand has a number'], ['a concept without a source', "tcp: 'tcp udp", "tcp: 'tcp made-up udp", 'a concept is no word of the word list'],
  ['"It" without what it means', "vs: 'test:1', not: 'a subnet'", "vs: 'alias-record.vs:2', not: 'a subnet'", 'a sentence starts with "It"'], ['a text that no concept has', "texts: 'network#dhcp', ", '', 'a checked text of a topic belongs to no concept'],
  ['a short form without its long form', "short: 'ec2 s3 ssh mac-address'", "short: 's3 ssh mac-address'", 'a short form is never explained']].forEach(([what, from, to, name]) => {
  let hit = 0; const X = page('read.html', {}, { 'data/concepts/net.js': (t) => { hit = t.split(from).length - 1; return t.replace(from, to); } });
  check('the tool finds ' + what, hit === 1 && problems(X, 'net').bad.some((b) => b[0].startsWith(name)), hit !== 1 ? hit + ' places' : problems(X, 'net').bad.map((b) => b[0]));
});

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
