// Tests what the engine of the cheat sheet (site/concepts.js) makes of a plan: which topics and concepts a sheet has, in which version, what the
// reader's own changes and the filters do, and that every plan keeps its word limits. The choices themselves are in tests/concepts-test.js, the
// texts and the page in tests/read-test.js. It needs no browser and touches no file. Run from the repository root:
//   node tests/sheet-test.js
'use strict';
const { page, count: nw, plain: bareText, split } = require('../tools/check-concepts.js');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + (Array.isArray(detail) ? detail.slice(0, 12).join(' | ') : detail) + ')'));
}
const W = page('read.html'), C = W.Concepts, D = W.CONCEPTS, R = W.ReadPage, LENGTHS = C.VERSIONS.map((v) => v.id), own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const ALL = [...new Set(Object.values(D.topics).flatMap(split))], said = (id, v) => C.card(id, v).parts.flatMap((p) => p.pieces || []).map((x) => x.text);
const plan = (job, kind) => ({ job, kind: kind || 'tech', time: '1d' }), AWS = plan('aws-support');
const area = (s, id) => s.areas.find((a) => a.id === id), shown = (a, v) => (a ? a.topics.flatMap((t) => t.concepts).filter((c) => C.shows(v, c.from)).map((c) => c.id) : []);
const V = (id) => C.VERSIONS.find((v) => v.id === id), ctx = (o, v, mine) => R.context(o, V(v), mine || {});

// ---------------------------------------------------------------- the plan makes the sheet
const topicsOf = (s, id) => (area(s, id) ? area(s, id).topics.map((t) => t.id) : []);
// The sheet of every plan: 24 jobs with 4 rounds each.
const KINDS = ['recruiter', 'test', 'tech', 'final'], JOBS = Object.keys(W.ASKED.jobs), PLANS = JOBS.flatMap((j) => KINDS.map((k) => ({ name: j + ' ' + k, kind: k, o: plan(j, k), s: C.sheet(plan(j, k)) })));
let odd, sheet = C.sheet(AWS), net = area(sheet, 'net');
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
check('a job without a topic does not get it: a data center technician has five of the topics on networks', topicsOf(C.sheet(plan('dc-tech')), 'net').join(' ') === 'ip tcp dns vpc net-tools', topicsOf(C.sheet(plan('dc-tech')), 'net').join(' '));
check('business operations has no Networking', !area(C.sheet(plan('bizops')), 'net'));
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => ['15', '60'].filter((v) => !shown(a, v).length).map((v) => p.name + ' ' + a.id + ' ' + v)));
check('every version has every area of its plan, so the reader always knows where they are', !odd.length, odd);
// The reader may have only 15 minutes for all topics of a job.
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => a.topics).filter((t) => t.concepts.length && !t.concepts.some((c) => c.from === '15')).map((t) => p.name + ' ' + t.id));
check('... and also the shortest one has every topic of the plan', !odd.length && PLANS.find((p) => p.name === 'support tech').s.areas.flatMap((a) => a.topics).length > 75, odd);
// 60 min has every topic too. There the concepts that count most have all their parts, and the others one line.
const lineOnly = (s, v) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).filter((c) => C.shows(v, c.from) && !C.shows(v, c.more)).map((c) => c.id), full60 = (s) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).filter((c) => C.shows('60', c.more)).map((c) => c.id);
check('60 min has all parts of what is asked most, and one line of a topic that reports hardly name', ['tcp', 'dns', 'ip-address', 'http', 'troubleshoot'].every((id) => full60(sheet).includes(id)) && lineOnly(sheet, '60').length > 5 && full60(sheet).length > 60, full60(sheet).length + ' with parts, only a line: ' + lineOnly(sheet, '60').join(' '));
check('... and Full has all parts of every concept', !lineOnly(sheet, 'full').length);
odd = PLANS.filter((p) => /recruiter|final/.test(p.kind) && area(p.s, 'net')).map((p) => p.name);
check('a recruiter call and a final round get no Networking', !odd.length, odd);

// ---------------------------------------------------------------- a plan that the reader saved has its round in its choices, not in its address
const saved = (m) => { W.StudyPlan.saveMix(m); return C.sheet({ mix: m.name, time: '1d' }); }, areasOf = (s) => s.areas.map((a) => a.id), topicsIn = (s) => s.areas.flatMap((a) => a.topics.map((t) => t.id));
odd = KINDS.flatMap((k) => ['aws-support', 'pm'].filter((j) => { const a = areasOf(C.sheet(plan(j, k))), b = areasOf(saved({ name: j + ' ' + k, job: j, kind: k })); return a.slice().sort().join() !== b.slice().sort().join(); }).map((j) => j + ' ' + k));
check('a saved plan has the areas of its round, like the standard plan of the job', !odd.length, odd);
let mine = saved({ name: 'Two calls', job: 'aws-support', kind: 'recruiter', also: [{ job: 'aws-support', kind: 'tech' }] });
check('... and those of both, when it has two interviews', ['talk', 'hire', 'net', 'linux'].every((id) => areasOf(mine).includes(id)), areasOf(mine));
mine = saved({ name: 'With DNS', job: 'aws-support', kind: 'final', more: ['dns'] });
check('a topic that the reader added to a plan by hand is on its sheet, whatever the round', topicsIn(mine).includes('dns') && topicsOf(mine, 'net').join() === 'dns' && areasOf(mine).includes('talk'), topicsIn(mine));
mine = saved({ name: 'Networking', job: 'aws-support', kind: 'recruiter', spec: ['networking'] });
check('... but a specialty brings no technical topics into a recruiter call', !areasOf(mine).includes('net') && areasOf(mine).includes('hire'), areasOf(mine));
mine = saved({ name: 'Only topics', kind: 'tech', add: ['dns', 'hire-offer'] });
check('a plan without a job, only with topics, has each of them', ['dns', 'hire-offer'].every((id) => topicsIn(mine).includes(id)), topicsIn(mine));

// ---------------------------------------------------------------- the reader's own changes lie over the automatic sheet
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Where each concept stands: { tcp: 'tcp 15' } is the topic and the first version that shows it.
const places = (s) => Object.fromEntries(s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => [c.id, t.id + ' ' + c.from]))));
const moved = (a, b) => Object.keys(Object.assign({}, a, b)).filter((id) => a[id] !== b[id]).map((id) => id + ': ' + a[id] + ' > ' + b[id]);
const AUTO = places(sheet);
check('no changes give the automatic sheet', same(C.sheet(AWS, {}), sheet) && same(C.sheet(AWS, { topics: {}, concepts: {}, parts: {} }), sheet));
mine = C.sheet(AWS, { topics: { dns: false } }); let diff = moved(AUTO, places(mine));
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

// ---------------------------------------------------------------- all areas
const WIDE = C.sheet(AWS, {}, true), idsIn = (s) => s.areas.flatMap((a) => a.topics.map((t) => t.id)), ofPlan = idsIn(sheet);
check('All areas has every topic that has concepts', idsIn(WIDE).length === Object.keys(D.topics).length && idsIn(WIDE).length > ofPlan.length, idsIn(WIDE).length + ' of ' + Object.keys(D.topics).length);
check('... those of the plan first, in the same order', WIDE.areas.slice(0, sheet.areas.length).map((a) => a.id).join() === sheet.areas.map((a) => a.id).join() && sheet.areas.every((a, i) => a.topics.every((t, j) => WIDE.areas[i].topics[j].id === t.id)), WIDE.areas.map((a) => a.id));
diff = moved(AUTO, places(WIDE)).filter((x) => !/: undefined > /.test(x));
check('... with every concept of the plan where it was', !diff.length, diff);
check('... and each concept once', (() => { const l = WIDE.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => c.id))); return new Set(l).size === l.length; })());
odd = WIDE.areas.flatMap((a) => a.topics).filter((t) => !ofPlan.includes(t.id) && t.concepts.length && !t.concepts.some((c) => c.from !== 'full')).map((t) => t.id);
check('a topic that is not in the plan has something in the short versions too', !odd.length, odd);
check('... and a topic that the reader took off is there as well', idsIn(C.sheet(AWS, { topics: { dns: false } }, true)).includes('dns') && !idsIn(C.sheet(AWS, { topics: { dns: false } })).includes('dns'));

// ---------------------------------------------------------------- the filters: they only leave something out
let got; const pick = (o, v, f, own2) => C.pick(C.sheet(o, own2 || {}, f.all), v, f), conceptsOf = (l) => l.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => c.id))), rowsOf = (l) => l.flatMap((a) => a.rows);
const FREE = Object.fromEntries(LENGTHS.map((v) => [v, pick(AWS, v, {})])), sum = (l) => l.reduce((n, a) => n + a.n, 0);
check('without a filter, a version has its concepts and its tables', LENGTHS.every((v) => conceptsOf(FREE[v]).join() === sheet.areas.flatMap((a) => shown(a, v)).join() && rowsOf(FREE[v]).length === sheet.areas.flatMap((a) => a.rows).filter((x) => C.shows(v, x.from)).length));
check('... and the count of an area is that of its concepts', FREE['60'].every((a) => a.n === a.topics.flatMap((t) => t.concepts).length && a.n > 0));
got = pick(AWS, '60', { area: 'net' });
check('the filter Area leaves one area', got.length === 1 && got[0].id === 'net' && conceptsOf(got).join() === shown(net, '60').join(), got.map((a) => a.id));
check('... and is ignored when the sheet does not have that area', pick(plan('aws-support', 'recruiter'), '60', { area: 'net' }).map((a) => a.id).join() === pick(plan('aws-support', 'recruiter'), '60', {}).map((a) => a.id).join());
got = pick(AWS, '60', { kind: 'concepts' });
check('the kind Concepts leaves the tables out', conceptsOf(got).join() === conceptsOf(FREE['60']).join() && !rowsOf(got).length);
['commands', 'facts'].forEach((k) => { got = pick(AWS, '60', { kind: k }); check('the kind ' + k + ' leaves only these lines, and counts them', !conceptsOf(got).length && rowsOf(got).length > 10 && rowsOf(got).every((x) => x.table === k) && rowsOf(got).length === rowsOf(FREE['60']).filter((x) => x.table === k).length && got.every((a) => a.n === a.rows.length && a.n), got.map((a) => a.id + ' ' + a.n)); });
got = pick(AWS, '15', { kind: 'pairs' });
check('the kind Comparisons has the lines "A and B" and the concepts that say what they are not, also in 15 min', rowsOf(got).every((x) => x.table === 'pairs') && rowsOf(got).length && conceptsOf(got).includes('tcp') && conceptsOf(got).every((id) => C.card(id, '60').parts.some((p) => p.id === 'vs')) && got.every((a) => a.n === a.rows.length + a.topics.flatMap((t) => t.concepts).length), conceptsOf(got).length);
got = pick(AWS, '15', { kind: 'charts' });
check('the kind Charts has the charts of the texts of these concepts', got.flatMap((a) => a.charts).some((x) => x.ref === 'network#handshake' && x.id === 'tcp') && got.every((a) => a.n === a.charts.length && !a.rows.length && !a.topics.length && a.charts.every((x) => W.Ask.q(x.ref, null).chart)), got.map((a) => a.id + ' ' + a.n));
check('... each chart once', (() => { const l = pick(AWS, 'full', { kind: 'charts', all: true }).flatMap((a) => a.charts.map((x) => x.ref)); return l.length > 50 && new Set(l).size === l.length; })());
const az = (l) => l.every((x, i) => !i || l[i - 1].toLowerCase().localeCompare(x.toLowerCase(), 'en', { numeric: true }) <= 0), nameOf = (id) => C.card(id, '15').name.replace(/`/g, '');
got = pick(AWS, '60', { sort: 'az' });
check('A to Z: the areas and the concepts of each area by name, and the same ones', az(got.map((a) => a.name)) && got.every((a) => az(a.topics.flatMap((t) => t.concepts.map((c) => nameOf(c.id))))) && conceptsOf(got).sort().join() === conceptsOf(FREE['60']).sort().join(), got.map((a) => a.name));
check('... and the lines of a table too', got.every((a) => ['facts', 'commands', 'pairs'].every((t) => az(a.rows.filter((x) => x.table === t).map((x) => C.cells(x)[0].replace(/`/g, ''))))));
got = pick(AWS, 'full', { sort: 'az' });
check('... in Full its topics by name, each with its concepts by name', got.every((a) => az(a.topics.map((t) => t.name)) && a.topics.every((t) => t.name && az(t.concepts.map((c) => nameOf(c.id))))));
got = pick(AWS, '60', { q: 'ttl' });
const saysTtl = (id) => /\bttl/i.test([C.card(id, '60').name, C.card(id, '60').full].concat(said(id, '60')).join(' '));
check('a typed word leaves what has it: in a name, in the text or in a table', conceptsOf(got).join() === conceptsOf(FREE['60']).filter(saysTtl).join() && conceptsOf(got).includes('ttl') && conceptsOf(got).length > 2 && got.every((a) => a.n === a.rows.length + a.topics.flatMap((t) => t.concepts).length && a.n), conceptsOf(got));
check('... whatever its case, and with all the words that are typed', same(pick(AWS, '60', { q: ' TTL ' }), got) && conceptsOf(pick(AWS, '60', { q: 'ttl router' })).join() === 'ttl,request-path' && conceptsOf(pick(AWS, '60', { q: 'Router ttl' })).join() === 'ttl,request-path', conceptsOf(pick(AWS, '60', { q: 'ttl router' })));
check('... at the start of a word: "ip" is not in "ship"', !conceptsOf(pick(AWS, '60', { q: 'ip', all: true })).some((id) => !/(^|[^a-z0-9])ip/i.test([C.card(id, '60').name, C.card(id, '60').full].concat(said(id, '60')).join(' '))));
check('... also a sign, as in a command', rowsOf(pick(AWS, '60', { q: '-zv' })).some((x) => /nc -zv/.test(C.cells(x)[0])) && pick(AWS, '60', { q: '(' }).length > 0);
check('... and a word that nothing has leaves nothing', pick(AWS, '60', { q: 'zebra' }).length === 0);
got = pick(AWS, '15', { q: 'udp', kind: 'pairs', area: 'net', sort: 'az' });
check('filters work together', got.length === 1 && rowsOf(got).some((x) => x.left === 'TCP and UDP') && got[0].n < pick(AWS, '15', { kind: 'pairs', area: 'net' })[0].n, got.map((a) => a.n));

// ---------------------------------------------------------------- nothing stands on a sheet twice
// Topics of two areas can have the same concept: http-status-code is one of HTTP (Networking) and of API errors (Web).
const spots = sheet.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => a.id + ' ' + t.id + ' ' + c.id)));
check('a concept of two areas is drawn once, in the topic that names it earliest', ['http', 'api-fault'].every((t) => split(D.topics[t]).includes('http-status-code')) && spots.includes('web api-fault http-status-code') && !spots.includes('net http http-status-code') && new Set(spots.map((x) => x.split(' ')[2])).size === spots.length, spots.filter((x) => / http-status-code$/.test(x)));
// Two files may write a line for the same concept.
odd = [WIDE].concat(PLANS.map((p) => p.s)).flatMap((x) => x.areas.flatMap((a) => { const seen = new Set(); return a.rows.map((r) => a.id + ' ' + r.table + ': ' + C.cells(r)[0].replace(/[`*]/g, '').toLowerCase()).filter((k) => seen.size === seen.add(k).size); }));
check('no table of an area has two lines with the same name', !odd.length, [...new Set(odd)]);

// ---------------------------------------------------------------- the word limits
// The limits hold for everything that stands on the page: names, labels, tags, tables and links.
const long = [], broken = [];
PLANS.forEach((p) => C.VERSIONS.forEach((v) => {
  try { const x = nw(bareText(R.list({ o: p.o, v, mine: {}, sheet: p.s }))); if (v.words && x > v.words) long.push(p.name + ' ' + v.id + ': ' + x); } catch (e) { broken.push(p.name + ' ' + v.id + ': ' + e.message); }
}));
check('all three versions of every plan can be drawn', !broken.length, broken);
check('the row on the start page and in My plan names the lengths that there are', C.VERSIONS.every((v) => W.Ask.sheetRow(AWS).includes(v.name)), W.Ask.sheetRow(AWS));
check('in every plan of ' + JOBS.length + ' jobs, 15 min has 1,500 words at most and 60 min 10,000', JOBS.length === 24 && V('15').words === 1500 && V('60').words === 10000 && !long.length, long);
console.log('      AWS support, technical round: ' + ['15', '60'].map((v) => v + ' min ' + nw(bareText(R.list(ctx(AWS, v)))) + ' of ' + V(v).words + ' words').join(', '));
check('15 min for AWS support tells TCP from UDP', R.list(ctx(AWS, '15')).includes('TCP and UDP'));
check('... and 60 min a refused connection from a timeout, the gateway errors from each other, and 401 from 403', ['Refused and timeout', '502', '503', '504', '401 and 403'].every((x) => R.list(ctx(AWS, '60')).includes('<th scope="row">' + x + '</th>')));
check('... and facts of three kinds: ports, status codes and limits', (() => { const h = R.list(ctx(AWS, '60')).split('Facts to remember')[1].split('</table>')[0]; return /Port \d/.test(h) && /<th scope="row">\d\d\d</.test(h) && /\d+ seconds/.test(h); })());

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
