// Tests the cheat sheet: the choices in site/data/concepts.js, the engine site/concepts.js and what site/read.js draws from them. They
// run here with the site's own data and a stand-in for the browser, as in tests/brief-test.js. Run from the repository root:
//   node tests/concepts-test.js       or --show tcp to print a concept, or --sheet aws-support:tech for the sheet of a plan
// It touches no file, starts no server and sends nothing. What a finger does is in tests/read-page-test.js. Only --accept writes: it saves
// the first words of every sentence that the sheet points to (tests/concepts-starts.json), after you have read the changed ones.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + (Array.isArray(detail) ? detail.slice(0, 12).join(' | ') : detail) + ')'));
}
const SCRIPTS = {};
const code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
// page(address, box, edit): the global object of a page opened at that address, with every data file loaded. edit: { file: function (text) }
// changes a script first, to try what would happen if somebody changed that file.
function page(address, box, edit) {
  const u = new URL('http://localhost:8080/site/' + address), node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  box = box || {};
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {}, fetch: () => new Promise(() => {}),
    location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href, origin: u.origin },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => (edit && edit[f] ? new vm.Script(edit[f](fs.readFileSync(path.join(SITE, f), 'utf8')), { filename: f }) : code(f)).runInContext(w);
  ['data/files.js', 'common.js'].forEach(w.run);
  const done = new Set();
  Object.keys(w.DATA_FILES).forEach((k) => w.DATA_FILES[k].forEach((f) => { if (!done.has(f) && !/card\//.test(f)) { done.add(f); w.run(f); } }));
  ['data/asked.js', 'data/charts/index.js', 'map.js', 'plan.js', 'learn/review.js', 'sections.js', 'interview.js', 'ask.js', 'concepts.js', 'read.js'].forEach(w.run);
  new Set(Object.values(w.CHART_FILES)).forEach(w.run);
  w.GLOSSARY_ALL = w.GLOSSARY;
  return w;
}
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
check('... and says where each sentence stands', C.read('tcp.vs:1')[0].from === 'tcp.vs:1', JSON.stringify(C.read('tcp.vs:1')));
check('a sentence is not cut inside a command', text(C.read('dns-record.ex:2')) === 'The answer `example.com. 300 IN MX 10 mail.example.com.` reads: name, TTL, class, type, value.', text(C.read('dns-record.ex:2')));
check('a sentence ends after a number, but not after the number of a step', C.sentences('It is on 443. HTTP/2 uses TCP.').length === 2 && C.sentences('**1. Ask.** Then look.').length === 2, JSON.stringify([C.sentences('It is on 443. HTTP/2 uses TCP.'), C.sentences('**1. Ask.** Then look.')]));
check('a pointer to nothing gives nothing', C.read('tcp.vs:9').length === 0 && C.read('no-such-word.short').length === 0);

// ---------------------------------------------------------------- a concept is a stack of parts, a version is a level
const D = W.CONCEPTS, LENGTHS = ['15', '60', 'full'];
const split = (s) => String(s || '').split(/\s+/).filter(Boolean), nw = (s) => (String(s).replace(/<[^>]*>/g, ' ').match(/[A-Za-z0-9À-ɏ][^\s]*/g) || []).length;
const ALL = [...new Set(Object.values(D.topics).flatMap(split))];
const partIds = (id, v) => C.card(id, v).parts.map((p) => p.id).join(' ');
const said = (id, v) => C.card(id, v).parts.flatMap((p) => p.pieces || []).map((x) => x.text);
check('the versions are 15 min, 60 min and Full, and each names what starts with it', C.VERSIONS.map((v) => v.id + ' ' + v.tag).join(', ') === '15 Must know, 60 Good to know, full Extra', JSON.stringify(C.VERSIONS));
check('15 min shows what TCP is, and nothing more', partIds('tcp', '15') === 'what' && said('tcp', '15').join(' ') === 'TCP first sets up a connection, and then makes sure that all data arrives in the right order. SYN, SYN-ACK, ACK opens every TCP connection.', partIds('tcp', '15') + ': ' + said('tcp', '15').join(' '));
check('... and 60 min starts with a sentence that is too much for 15 min', said('tcp', '60')[0].startsWith('The transport protocol that carries most traffic') && said('tcp', '60').slice(1, 3).join() === said('tcp', '15').join(), said('tcp', '60')[0]);
check('60 min adds how it works, an example and what it is not', partIds('tcp', '60') === 'what how ex vs', partIds('tcp', '60'));
let odd = ALL.flatMap((id) => C.card(id, 'full').parts.filter((p) => p.id === 'ex').flatMap((p) => p.pieces).filter((x) => /^(for (example|instance)|examples?)\b/i.test(x.text)).map((x) => x.from));
check('an example does not say "Example" again', !odd.length, odd);
check('... by the name of the other thing', C.card('tcp', '60').parts[3].name === 'Not the same as UDP', C.card('tcp', '60').parts[3].name);
check('Full adds the checked texts, smaller words and what to remember', partIds('dns', 'full') === 'what how ex vs note texts also', partIds('dns', 'full'));
odd = ALL.filter((id) => ['15', '60'].some((v, i) => { const a = said(id, v), b = said(id, LENGTHS[i + 1]); return a.some((x) => !b.includes(x)); }));
check('a longer version has every line of the shorter one', !odd.length, odd);
odd = ALL.filter((id) => { const l = said(id, 'full'); return new Set(l).size !== l.length; });
check('Full says no sentence twice in one concept', !odd.length, odd);
// "Not the same as UDP" is no place for a sentence about TLS. Full puts the other sentences of that field under "Remember".
const part = (id, v, p) => (C.card(id, v).parts.find((x) => x.id === p) || { pieces: [] }).pieces.map((x) => x.from);
check('under "Not the same as UDP" stands nothing about TLS, also in Full', C.card('tcp', 'full').parts[3].name === 'Not the same as UDP' && part('tcp', 'full', 'vs').join() === 'tcp.vs:1', part('tcp', 'full', 'vs'));
check('... that sentence stands under "Remember"', part('tcp', 'full', 'note').includes('tcp.vs:2'), part('tcp', 'full', 'note'));
check('... and one that the card puts there for Full comes in Full only', part('alias-record', '60', 'vs').join() === 'alias-record.vs:1' && part('alias-record', 'full', 'vs').join() === 'alias-record.vs:1,alias-record.vs:2', part('alias-record', 'full', 'vs'));
// "It is not allowed at the apex" says something false when it does not stand behind the sentence that "it" refers to. First in a part, "it"
// is the concept itself, but not in a sentence of the field vs, which speaks of the other thing.
const prior = (f) => { const m = /^(.*:)(\d+)(?:\/(\d+))?/.exec(f); return m && (m[3] > 1 ? m[1] + m[2] + '/' + (m[3] - 1) : m[2] > 1 && !(m[3] > 1) ? m[1] + (m[2] - 1) : ''); };
odd = ALL.flatMap((id) => LENGTHS.flatMap((v) => C.card(id, v).parts.flatMap((p) => (p.pieces || []).filter((x, i) => /^(it|its|they|their|this|that|these|those|both)\b/i.test(x.text) && (i ? p.pieces[i - 1].from !== prior(x.from) : /\.vs:[2-9]/.test(x.from))).map((x) => v + ' ' + id + ': ' + x.from + ' ' + x.text.slice(0, 40)))));
check('a sentence that starts with "It" stands behind the one that it refers to', !odd.length, odd);
odd = ALL.filter((id) => !C.card(id, '15').parts.length || !C.card(id, '15').parts[0].pieces.length);
check('every concept says what it is', !odd.length, odd);
// In 60 min, each concept has what it is, how it works, an example and what it is often taken for. A card says "-" where no sentence of the
// knowledge base fits. Those are the gaps, and they are printed, so that nobody has to search for them.
const GAPS = ALL.flatMap((id) => ['what', 'how', 'ex', 'vs'].filter((k) => !partIds(id, '60').split(' ').includes(k)).map((k) => id + ' ' + k));
odd = GAPS.filter((x) => (D.cards[x.split(' ')[0]] || {})[x.split(' ')[1]] !== '-');
check('60 min says all four things about a concept, or its card marks the gap', !odd.length, odd);
odd = GAPS.filter((x) => !/ vs$/.test(x));
check('... and only a comparison may be missing', !odd.length, odd);
console.log('      No sentence fits: ' + (GAPS.join(', ') || 'none'));
odd = ALL.map((id) => [id, nw(said(id, '15').join(' '))]).filter((x) => x[1] > 36).map((x) => x.join(' '));
check('in 15 min a concept has one or two lines (36 words at most)', !odd.length, odd);
odd = ALL.map((id) => [id, nw(said(id, '60').join(' '))]).filter((x) => x[1] > 110).map((x) => x.join(' '));
check('in 60 min a concept has 110 words at most', !odd.length, odd);

// ---------------------------------------------------------------- a new length is one line
// The same site with a version of 30 min between the others: one line more in site/concepts.js, and nothing else.
const W30 = page('read.html', {}, { 'concepts.js': (s) => s.replace(/(\n *)(\{ id: '60', name: '60 min')/, "$1{ id: '30', name: '30 min', tag: 'Should know', words: 5000, tables: 0.2 },$1$2") }), C30 = W30.Concepts;
const net30 = C30.sheet({ job: 'aws-support', kind: 'tech', time: '1d' }).areas.find((a) => a.id === 'net'), in30 = (v) => net30.topics.flatMap((t) => t.concepts).filter((c) => C30.shows(v, c.from)).map((c) => c.id);
const words30 = (v) => nw(bareText(W30.ReadPage.list(W30.ReadPage.context({ job: 'aws-support', kind: 'tech', time: '1d' }, W30.ReadPage.versionOf(v), {}))));
check('a version of 30 min is one line more', C30.VERSIONS.map((v) => v.id).join(' ') === '15 30 60 full' && in30('15').length < in30('30').length, C30.VERSIONS.map((v) => v.id + ':' + in30(v.id).length).join(' '));
check('... it has everything of the shorter one, and the longer one has everything of it', in30('15').every((id) => in30('30').includes(id)) && in30('30').every((id) => in30('60').includes(id)));
check('... and every version keeps its limit', C30.VERSIONS.every((v) => !v.words || words30(v.id) <= v.words * net30.share), C30.VERSIONS.map((v) => v.words ? words30(v.id) + ' of ' + Math.round(v.words * net30.share) : '').join(', '));

// ---------------------------------------------------------------- every entry has a source that exists
const FIELD = { what: 'short', how: 'more', ex: 'ex', vs: 'vs' }, own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const whole = (id, part, q, p = q.replace(/^\+/, '')) => (/^\d/.test(p) ? id + '.' + FIELD[part] + ':' + p : /^[a-z]+(:|$)/.test(p) ? id + '.' + p : p);
const isText = (ref) => (ref.includes('#') ? !!(W.INTERVIEW[ref.split('#')[0]] || { topics: [] }).topics.find((t) => t.id === ref.split('#')[1]) : !!W.Ask.q(ref, null));
odd = ALL.filter((id) => !C.word(id) && !(own(D.cards, id) && D.cards[id].what));
check('every concept is a word of the word list or has a card that names its texts', !odd.length, odd);
odd = Object.keys(D.cards).filter((id) => !ALL.includes(id));
check('every card belongs to a topic', !odd.length, odd);
odd = Object.keys(D.topics).filter((t) => !W.SUBJECTS.some((g) => g.list.some((x) => x.id === t)));
check('every topic is a topic of the site', !odd.length, odd);
odd = Object.keys(D.topics).filter((t) => { const n = split(D.topics[t]).length; return n < 3 || n > 12; });
check('a topic has about 3 to 10 concepts', !odd.length, odd);
odd = Object.keys(D.topics).filter((t) => new Set(split(D.topics[t])).size !== split(D.topics[t]).length);
check('no topic names a concept twice', !odd.length, odd);
odd = Object.keys(D.cards).flatMap((id) => ['what', 'how', 'ex', 'vs'].flatMap((k) => split(D.cards[id][k]).filter((p) => p !== '-' && !C.read(whole(id, k, p)).length).map((p) => id + ' ' + k + ' ' + p)));
check('every pointer of a card names a sentence', !odd.length, odd);
// A pointer names a sentence by its number. When somebody adds a sentence in front, the same number means another one. So the first words
// of each sentence are on record. A corrected number or word further on changes nothing here.
const STARTS = path.join(__dirname, 'concepts-starts.json'), start4 = (x) => ((x.cells ? x.cells.join(' ') : x.text).toLowerCase().match(/[a-z0-9.]+/g) || []).slice(0, 4).join(' ');
const USED = {}; const use = (who, p) => C.read(p).forEach((x) => { USED[x.from] = { who, now: start4(x) }; });
Object.keys(D.cards).forEach((id) => ['what', 'how', 'ex', 'vs'].forEach((k) => split(D.cards[id][k]).filter((p) => p !== '-').forEach((p) => use(id, whole(id, k, p)))));
split(D.drop).forEach((p) => use('drop', p)); C.lines().forEach((x) => x.source.forEach((p) => use(x.id, p)));
if (process.argv.includes('--accept')) { fs.writeFileSync(STARTS, '{\n' + Object.keys(USED).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(USED[k].now)).join(',\n') + '\n}\n'); console.log('Saved the first words of ' + Object.keys(USED).length + ' sentences.'); process.exit(0); }
const WAS = fs.existsSync(STARTS) ? JSON.parse(fs.readFileSync(STARTS, 'utf8')) : {};
odd = Object.keys(USED).filter((p) => WAS[p] !== USED[p].now).map((p) => p + ' (' + USED[p].who + ') was "' + (WAS[p] || 'not there') + '", is "' + USED[p].now + '"');
check('every pointer still names the sentence that was chosen. If not: read it with --show ID, choose again, then --accept', !odd.length, odd);
odd = Object.keys(D.cards).flatMap((id) => split(D.cards[id].texts).filter((r) => !isText(r)).concat(split(D.cards[id].also).filter((w) => !C.word(w))).map((x) => id + ' ' + x));
check('every text and smaller word of a card exists', !odd.length, odd);
odd = split(D.drop).filter((p) => !C.read(p).length);
check('every sentence to leave out exists', !odd.length, odd);
const ROWS = C.lines();
odd = ROWS.filter((x) => !x.source.length || x.source.some((p) => !C.read(p).length) || !ALL.includes(x.id) || !LENGTHS.includes(x.from)).map((x) => x.id + ' ' + x.source.join(' '));
check('every row of a table names a concept and a sentence that exists', ROWS.length > 50 && !odd.length, odd);
// A cell written by hand is a short form. Its numbers, commands and words all stand in the source, or in the name of the word that it is about.
const SMALL = new Set('a an and are as at but by can for from has in into is it its no not of on or so that the their this to under until what which who will with'.split(' '));
const stem = (x) => x.toLowerCase().replace(/(ies|y)$/, 'i').replace(/(ing|ed|es|s|e)$/, '');
const bare = (s) => String(s).replace(/[`*"“”()]/g, ' ').split(/[\s,:;]+/).map((x) => x.replace(/[.?!]+$/, '')).filter((x) => x && !SMALL.has(x.toLowerCase()));
odd = ROWS.filter((x) => x.table !== 'pairs').flatMap((x) => { const about = x.source.map((p) => C.word(p.split('.')[0])).filter(Boolean).flatMap((g) => [g.term, g.full || '']).concat(C.card(x.id, '15').name, x.source.filter((p) => /\.table/.test(p)).flatMap((p) => W.INTERVIEW[p.split('#')[0]].topics.find((t) => t.id === p.split(/[#.]/)[1]).table.head));
  const src = new Set(x.source.flatMap((p) => C.read(p)).map((y) => (y.cells ? y.cells.join(' ') : y.text)).concat(about).flatMap(bare).map(stem)); return [x.left, x.right].filter(Boolean).flatMap(bare).filter((w) => !src.has(stem(w))).map((w) => x.left + ': "' + w + '"'); });
check('a cell written by hand has no number, command or word that its source does not have', !odd.length, odd);

// ---------------------------------------------------------------- knowledge to read, not questions
const QUESTIONS = new Set(); W.SUBJECTS.forEach((g) => g.list.forEach((t) => { const x = W.Ask.topic(t.id); x.core.concat(x.extra).forEach((r) => QUESTIONS.add(String((W.Ask.q(r, null) || {}).ask || '').toLowerCase())); }));
const names = ALL.map((id) => C.card(id, '15').name);
odd = names.filter((n) => /\?\s*$/.test(n) || QUESTIONS.has(n.toLowerCase()) || /^(how|what|why|when|which|who|can|do|does|is|are|tell|describe|a customer|a user|your)\b/i.test(n));
check('no concept is called like a question', !odd.length, odd);
check('no two concepts have the same name', new Set(names).size === names.length, names.filter((n, i) => names.indexOf(n) !== i));
const COACH = /\binterview|\bcandidate|\bthey (often )?ask|out loud|\b(you|I) (will|may|might) (hardly )?be asked|\b(a|the|an?) exam\b|test questions?|worth saying|in a live task|\bsay it\b|good answers?\b(?! from)|your answer/i;
odd = ALL.flatMap((id) => C.card(id, 'full').parts.flatMap((p) => p.pieces || []).filter((x) => COACH.test(x.text)).map((x) => x.from + ' ' + x.text.slice(0, 60)));
check('no sentence gives advice for an interview', !odd.length, odd);

// ---------------------------------------------------------------- the plan makes the sheet
const plan = (job, kind) => ({ job, kind: kind || 'tech', time: '1d' }), AWS = plan('aws-support');
const area = (s, id) => s.areas.find((a) => a.id === id), shown = (a, v) => (a ? a.topics.flatMap((t) => t.concepts).filter((c) => C.shows(v, c.from)).map((c) => c.id) : []);
const topicsOf = (s, id) => (area(s, id) ? area(s, id).topics.map((t) => t.id) : []);
let sheet = C.sheet(AWS), net = area(sheet, 'net');
check('AWS support, technical round: the sheet has Networking', !!net && net.name === 'Networking', sheet.areas.map((a) => a.id));
check('... its topics stand in the order of the reports', topicsOf(sheet, 'net').slice(0, 4).join(' ') === 'ip dns tcp open' && topicsOf(sheet, 'net').length === 14, topicsOf(sheet, 'net').join(' '));
const BASIC = 'ip-address subnet cidr port tcp udp dns tls http load-balancer nat firewall ipsec-vpn cdn'.split(' ');
['15', '60'].forEach((v) => { const miss = BASIC.filter((id) => !shown(net, v).includes(id)); check('... with every basic concept in the ' + v + ' min version', !miss.length, miss); });
check('... and more concepts in each longer version', shown(net, '15').length >= 15 && shown(net, '15').length < shown(net, '60').length && shown(net, '60').length < shown(net, 'full').length, LENGTHS.map((v) => shown(net, v).length).join(' '));
check('... each of them once', new Set(shown(net, 'full')).size === shown(net, 'full').length);
const homeOf = (id) => area(sheet, 'net').topics.find((t) => t.concepts.some((c) => c.id === id)).id;
check('a concept of two topics stands in the one that names it earlier', homeOf('security-group') === 'firewalls' && homeOf('subnet') === 'ip', homeOf('security-group') + ' ' + homeOf('subnet'));
const other = C.sheet(plan('devops'));
check('another job gives another sheet: DevOps has other topics first', topicsOf(other, 'net')[0] !== topicsOf(sheet, 'net')[0] && shown(area(other, 'net'), '15').join() !== shown(net, '15').join(), topicsOf(other, 'net').join(' '));
check('a job without a topic does not get it: a data center technician has IP addresses and commands only', topicsOf(C.sheet(plan('dc-tech')), 'net').join(' ') === 'ip net-tools', topicsOf(C.sheet(plan('dc-tech')), 'net').join(' '));
check('business operations has no Networking', !area(C.sheet(plan('bizops')), 'net'));
odd = Object.keys(W.ASKED.jobs).flatMap((j) => ['recruiter', 'final'].flatMap((k) => C.sheet(plan(j, k)).areas.filter((a) => a.id === 'net').map((a) => j + ' ' + k)));
check('a recruiter call and a final round get no Networking', !odd.length, odd);

// ---------------------------------------------------------------- the reader's own changes lie over the automatic sheet
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Where each concept stands: { tcp: 'tcp 15' } is the topic and the first version that shows it.
const places = (s) => Object.fromEntries(s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => [c.id, t.id + ' ' + c.from]))));
const moved = (a, b) => Object.keys(Object.assign({}, a, b)).filter((id) => a[id] !== b[id]).map((id) => id + ': ' + a[id] + ' > ' + b[id]);
const AUTO = places(sheet);
check('no changes give the automatic sheet', same(C.sheet(AWS, {}), sheet) && same(C.sheet(AWS, { topics: {}, concepts: {}, parts: {} }), sheet));
let mine = C.sheet(AWS, { topics: { dns: false } }), diff = moved(AUTO, places(mine));
check('a topic can be left out, and nothing else moves', !topicsOf(mine, 'net').includes('dns') && diff.length === split(D.topics.dns).length && diff.every((x) => /: dns \S+ > undefined$/.test(x)), diff);
diff = moved(AUTO, places(C.sheet(AWS, { topics: { firewalls: false } })));
check('... but a concept that another topic has too goes there', diff.some((x) => /^security-group: firewalls (\S+) > vpc \1$/.test(x)), diff);
mine = C.sheet(plan('bizops'), { topics: { dns: true } });
const dnsOf = (s) => area(s, 'net').topics.find((t) => t.id === 'dns').concepts.map((c) => c.from).join(' ');
check('a topic can be added to a plan that does not have it: its first concept is Must know, the next two are Good to know, the rest is Extra', topicsOf(mine, 'net').join() === 'dns' && /^15 60 60( full)+$/.test(dnsOf(mine)), dnsOf(mine));
check('... with its rows in the tables', area(mine, 'net').rows.some((x) => x.id === 'dns' || x.id === 'dig' || x.id === 'cname' || x.id === 'port') && area(mine, 'net').rows.every((x) => split(D.topics.dns).includes(x.id)), area(mine, 'net').rows.map((x) => x.id));
check('... and nothing else on the sheet moves', !moved(places(C.sheet(plan('bizops'))), places(mine)).some((x) => !split(D.topics.dns).includes(x.split(':')[0])));
mine = C.sheet(plan('aws-support', 'recruiter'), { topics: { tls: true } });
check('... also to a recruiter call', topicsOf(mine, 'net').join() === 'tls', topicsOf(mine, 'net'));
mine = C.sheet(AWS, { concepts: { bgp: '15', curl: 'hide', udp: 'full' } }); diff = moved(AUTO, places(mine));
check('a concept can be made Must know, hidden, or kept for Full, and nothing else moves', diff.sort().join(', ') === 'bgp: hybrid full > hybrid 15, curl: net-tools 15 > undefined, udp: tcp 15 > tcp full', diff);
check('... and the row of a hidden concept goes with it', area(sheet, 'net').rows.some((x) => x.id === 'curl') && !area(mine, 'net').rows.some((x) => x.id === 'curl'));
check('an example from 15 min on makes the sheet longer, but no concept leaves it', same(places(C.sheet(AWS, { parts: { ex: '15' } })), AUTO) && C.card('tcp', '15', { ex: '15' }).parts.map((p) => p.id).join(' ') === 'what ex');

// ---------------------------------------------------------------- a concept stands on a sheet once, also when topics of two areas have it
const W2 = page('read.html', {}, { 'data/concepts.js': (s) => s.replace(/(\n *)('net-tools':)/, "$1api: 'http-status-code http proxy',$1$2") }), sheet2 = W2.Concepts.sheet(AWS), all2 = sheet2.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => a.id + ' ' + t.id + ' ' + c.id)));
check('a concept of two areas is drawn once, in the topic that names it earliest', all2.includes('web api http-status-code') && !all2.includes('net http http-status-code') && all2.includes('net http http') && !all2.includes('web api http') && new Set(all2.map((x) => x.split(' ')[2])).size === all2.length, all2.filter((x) => /http-status-code$|http$/.test(x)));

// ---------------------------------------------------------------- Full: the checked texts, to read
const hand = W.INTERVIEW.network.topics.find((t) => t.id === 'handshake'); let r = W.Ask.read('network#handshake');
check('a text to read has its title, its faults, its commands and its sources', r && r.title === hand.title && /How it breaks/.test(r.html) && /How to check it/.test(r.html) && r.sources.length && /^http/.test(r.sources[0].u), r && r.title);
check('... and all of its faults, not only those after the second', hand.breaks.every((b) => bareText(r.html).includes(bareText(C.sentences(b)[0].replace(/\*\*|`/g, '')).trim().slice(0, 30))), hand.breaks.length);
check('... but not its question, its spoken answer or its follow-up questions', !bareText(r.html).includes(C.sentences(hand.short)[0].slice(0, 40)) && !(hand.next || []).some((x) => bareText(r.html).includes(x.q)));
r = W.Ask.read('chg-tls');
check('a "what changed" text gives its points', r && /200 days/.test(r.html), r && r.html.slice(0, 80));
const TEXTS = [...new Set(ALL.flatMap((id) => split((D.cards[id] || {}).texts)))];
r = C.rest('network#tcpudp', { 'network#tcpudp.what:1': true, 'network#tcpudp.deep:2/2-3': true });
check('a text leaves out the sentences that stand above it already', !/TCP first sets up/.test(r.what) && /UDP just sends/.test(r.what) && r.deep.length === W.INTERVIEW.network.topics.find((t) => t.id === 'tcpudp').deep.length, r.what);
odd = TEXTS.filter((ref) => { const x = W.Ask.read(ref, C.rest(ref, {})); return !x || !x.title || bareText(x.html).length < 80; });
check('every text of a concept can be read', !odd.length, odd);
odd = TEXTS.flatMap((ref) => { const h = bareText(W.Ask.read(ref, C.rest(ref, {})).html), m = COACH.exec(h); return m ? [ref + ': ' + h.slice(Math.max(0, m.index - 60), m.index + 60)] : []; });
check('no text gives advice for an interview', !odd.length, odd);
odd = TEXTS.map((ref) => C.title(ref)).filter((t) => /\?\s*$/.test(t) || QUESTIONS.has(t.toLowerCase()) || !t);
check('no text has a question as its title', !odd.length, odd);
odd = Object.keys(D.topics).flatMap((t) => { const x = W.Ask.topic(t); return x.core.concat(x.extra).filter((ref) => !TEXTS.includes(ref)).map((ref) => t + ' ' + ref); });
check('every checked text of a topic belongs to a concept', !odd.length, odd);

// ---------------------------------------------------------------- a short form is explained once
const spell = (text, area) => C.speller(area || 'net', [])(text);
let say = C.speller('net', []);
check('a short form gets its long form the first time', say('An ALB in front of an ALB.') === 'An ALB (Application Load Balancer) in front of an ALB.', spell('An ALB in front of an ALB.'));
check('... and not again', say('One more ALB.') === 'One more ALB.');
check('... and not when a concept on the sheet explains it beside its name', C.speller('net', ['alb'])('An ALB.') === 'An ALB.', C.speller('net', ['alb'])('An ALB.'));
check('... also when its word has more than the short form', spell('A network ACL filters by address, not by MAC address.') === 'A network ACL (access control list) filters by address, not by MAC (Media Access Control) address.', spell('A network ACL filters by address, not by MAC address.'));
check('... but not inside a command', spell('Run `dig EC2`.') === 'Run `dig EC2`.', spell('Run `dig EC2`.'));
say = C.speller('net', []);
check('... and not when the sentence explains it itself', say('An EC2 (virtual server) or a Simple Storage Service (S3) works.') === 'An EC2 (virtual server) or a Simple Storage Service (S3) works.' && say('EC2 and S3 again.') === 'EC2 and S3 again.', spell('An EC2 (virtual server) works.'));
check('... and not as a part of another name', spell('EC2/S3 and EC2-S3.') === 'EC2/S3 and EC2-S3.', spell('EC2/S3 and EC2-S3.'));
check('... and only with a meaning from its own area', spell('A POST request over DX.') === 'A POST request over DX.' && C.speller('no-such-area', [])('An ALB.') === 'An ALB.', spell('A POST request over DX.'));
odd = Object.keys(D.short).filter((a) => !W.SUBJECTS.some((g) => g.id === a)).concat(Object.values(D.short).flatMap(split).filter((id) => !C.word(id) || !C.word(id).full));
check('every word that explains a short form exists and has a long form', !odd.length, odd);

// ---------------------------------------------------------------- the page: from data to HTML
const R = W.ReadPage, V = (id) => C.VERSIONS.find((v) => v.id === id), ctx = (o, v, mine) => R.context(o, V(v), mine || {});
const count = (h, re) => (h.match(re) || []).length;
let html = R.list(ctx(AWS, '15'));
check('15 min: an area is a closed part with its count', /<button[^>]*data-area="net"[^>]*aria-expanded="false"[^>]*>Networking<span>\d+ concepts<\/span>/.test(html), html.slice(0, 300));
check('... each concept has its name in bold and its text with the source', /<a class="cn"[^>]*data-c="dns"[^>]*>DNS<\/a>/.test(html) && /<span data-from="dns\.short:1">The system that turns a name/.test(html));
check('... with a table of facts, one of commands and one of what not to confuse', ['Facts to remember', 'Commands', 'Don&#39;t confuse'].every((x) => html.includes(x) || html.includes(x.replace('&#39;', "'"))) && /<th scope="row">Port 443<\/th><td>HTTPS<\/td>/.test(html));
check('... with one small link to the questions for each topic, and no other', count(html, /Practice questions/g) === count(html, /<div class="topic"/g) && !/data-rate|Got it|Not yet|out loud/.test(html), count(html, /Practice questions/g));
check('... and a long form of a name only when the text does not start with it', /data-c="dns"[^>]*>DNS<\/a> <span class="fn">Domain Name System/.test(html) && /data-c="ttl"[^>]*>TTL<\/a><\/span>/.test(html));
check('... and only Must know, said once', !/Good to know/.test(html));
html = R.list(ctx(AWS, '60'));
check('60 min: what it is, how it works, an example, and what it is not', ['What it is:', 'How it works:', 'Example:', 'Not the same as UDP:'].every((x) => html.includes(x)) && /Must know/.test(html) && /Good to know/.test(html));
// Names and signs that need no long form: AWS and URL are plain words here, RFC 1918 is the name of a document, SYN, ACK and DROP are signs
// in a packet or in the output of a command, and the types of a DNS record have their meaning in brackets.
const PLAIN = new Set('AWS URL RFC SYN ACK DROP SQL AAAA TXT MX NS SOA PTR'.split(' '));
['15', '60'].forEach((v) => {
  const a = area(C.sheet(AWS), 'net'), page = bareText(R.list(ctx(AWS, v)).replace(/<code>[\s\S]*?<\/code>/g, ' ')), entries = shown(a, v).map((id) => C.card(id, '15')).filter((x) => x.full).map((x) => x.name);
  const short = [...new Set(page.match(/\b[A-Z][A-Z0-9]+\b/g))].filter((w) => !PLAIN.has(w) && !entries.some((n) => n.split(/\W+/).includes(w)) && !new RegExp('\\b' + w + ' \\(|\\(' + w + '\\)').test(page));
  check(v + ' min explains every short form', !short.length, short);
});
html = R.list(ctx(AWS, '60'));
odd = ['Application Load Balancer', 'Network Load Balancer', 'Amazon Elastic Compute Cloud', 'Amazon Simple Storage Service', 'access control list', 'Secure Shell', 'Media Access Control', 'Top-level domain'].filter((x) => count(html, new RegExp('\\(' + x + '\\)', 'g')) > 1);
check('... once, also when it stands in the text and in a table', !odd.length && /\(Amazon Elastic Compute Cloud\)/.test(html), odd);
html = R.whole('tcp', ctx(AWS, 'full'), {});
check('Full: a concept has all of that, a chart, its checked texts, its commands and its faults', ['What it is:', 'Not the same as UDP:', '<svg', 'How it breaks', 'How to check it', 'Closing a connection', 'Sources'].every((x) => html.includes(x) || (x === 'Closing a connection' && html.includes('close'))), ['What it is:', 'Not the same as UDP:', '<svg', 'How it breaks', 'How to check it', 'Sources'].filter((x) => !html.includes(x)));
odd = ALL.filter((id) => { const h = R.whole(id, ctx(AWS, 'full'), {}); return C.card(id, '60').parts.flatMap((p) => p.pieces).some((x) => !h.includes('<span data-from="' + x.from + '">')); });
check('... and every line of the 60 min version', !odd.length, odd);
check('... and one list of sources for the concept, each source once, with no numbers in the text', !/<sup/.test(html) && !/Key terms/.test(html) && count(html, /<ol class="srclist">/g) === 1 && (() => { const l = html.match(/<ol class="srclist">[\s\S]*<\/ol>/)[0].match(/href="[^"]+"/g); return new Set(l).size === l.length; })());
check('no script leaves "undefined" or "null" on the page', !ALL.some((id) => /undefined|\bnull\b(?![\w<`' ])/.test(bareText(R.whole(id, ctx(AWS, 'full'), {})))));
// The same sentence twice on one sheet is a waste of the reader's time.
odd = ['15', '60'].flatMap((v) => { const seen = {}, a = area(C.sheet(AWS), 'net'), out = []; shown(a, v).forEach((id) => C.card(id, v).parts.forEach((p) => p.pieces.forEach((x) => { if (seen[x.from]) out.push(v + ' min: ' + x.from + ' in ' + seen[x.from] + ' and ' + id); seen[x.from] = id; }))); return out; });
check('no two concepts of a sheet say the same sentence', !odd.length, odd);
// The limits hold for everything that stands on the page: names, labels, tags, tables and links.
const JOBS = Object.keys(W.ASKED.jobs), long = [], broken = [];
JOBS.forEach((j) => ['recruiter', 'test', 'tech', 'final'].forEach((k) => {
  const o = plan(j, k), s = C.sheet(o);
  C.VERSIONS.forEach((v) => { try { const x = nw(bareText(R.list({ o, v, mine: {}, sheet: s }))); if (v.words && x > v.words) long.push(j + ' ' + k + ' ' + v.id + ': ' + x); } catch (e) { broken.push(j + ' ' + k + ' ' + v.id + ': ' + e.message); } });
}));
check('all three versions of every plan can be drawn', !broken.length, broken);
check('in every plan of ' + JOBS.length + ' jobs, 15 min has 2,500 words at most and 60 min 10,000', JOBS.length === 23 && !long.length, long);
console.log('      AWS support, Networking: ' + ['15', '60'].map((v) => v + ' min ' + nw(bareText(R.list(ctx(AWS, v)))) + ' of ' + Math.round(V(v).words * net.share) + ' words').join(', '));
check('15 min for AWS support has the gateway errors, TCP and UDP, and refused and timeout; 60 min adds 401 and 403', [502, 503, 504].every((x) => R.list(ctx(AWS, '15')).includes('<th scope="row">' + x + '</th>')) && ['TCP and UDP', 'Refused and timeout'].every((x) => R.list(ctx(AWS, '15')).includes(x)) && /401 and 403/.test(R.list(ctx(AWS, '60'))));
check('... and the facts of both have ports, status codes and limits', ['15', '60'].every((v) => { const h = R.list(ctx(AWS, v)).split('Facts to remember')[1].split('</table>')[0]; return /Port \d/.test(h) && /<th scope="row">\d\d\d</.test(h) && /\d+ seconds/.test(h); }));
const share = net.share, w15 = nw(bareText(R.list(ctx(AWS, '15')))), w60 = nw(bareText(R.list(ctx(AWS, '60'))));
// The engine only estimates the words of a text (PIECE in site/concepts.js), so 1 percent more is fine. The limits above are exact.
check('... and Networking takes no more than its part of them', w15 <= 2500 * share * 1.01 && w60 <= 10000 * share * 1.01, [w15, Math.round(2500 * share), w60, Math.round(10000 * share)].join(' '));

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
