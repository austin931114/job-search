// Tests what the engine of the cheat sheet (site/concepts.js) makes of a plan: which topics and concepts a sheet has, in which version, what the
// reader's own changes and the filters do, and that every plan keeps its word limits. The choices themselves are in tests/concepts-test.js, the
// texts and the page in tests/read-test.js. It needs no browser and touches no file. Run from the repository root:
//   node tests/sheet-test.js
'use strict';
const { page, count: nw, plain: bareText, split, unexplained } = require('../tools/check-concepts.js');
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
// The sheet of every plan: every job with its 4 rounds.
const KINDS = ['recruiter', 'test', 'tech', 'final'], JOBS = Object.keys(W.ASKED.jobs), PLANS = JOBS.flatMap((j) => KINDS.map((k) => ({ name: j + ' ' + k, kind: k, o: plan(j, k), s: C.sheet(plan(j, k)) })));
const planOf = (name) => PLANS.find((p) => p.name === name).s;
let odd, got, sheet = C.sheet(AWS), net = area(sheet, 'net');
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
// The basics of an area do not depend on the reports: who is asked about Networking has to know what a port is.
odd = PLANS.filter((p) => area(p.s, 'net')).flatMap((p) => BASIC.filter((id) => !shown(area(p.s, 'net'), '15').includes(id)).map((id) => p.name + ' ' + id));
check('every plan with Networking has all its basic concepts, also in 15 min', !odd.length && PLANS.filter((p) => p.kind === 'tech' && area(p.s, 'net')).length === 10, odd);
odd = PLANS.filter((p) => (area(p.s, 'aws') || { topics: [] }).topics.some((t) => t.n >= 1)).flatMap((p) => ['ec2', 's3', 'ebs', 'rds', 'region', 'availability-zone'].filter((id) => !shown(area(p.s, 'aws'), '15').includes(id)).map((id) => p.name + ' ' + id));
check('... and every plan whose reports name AWS has EC2, S3, EBS and RDS', !odd.length && ['aws-support', 'support', 'devops'].every((j) => area(C.sheet(plan(j)), 'aws')), odd);
got = C.sheet(plan('dc-tech'));
const named = area(got, 'net').topics.filter((t) => t.n).length; // the topics that reports of this job name
check('... a topic that is there only for a basic concept stands behind those of the plan', named >= 5 && area(got, 'net').topics.every((t, i) => (i < named ? t.n > 0 : !t.n && t.concepts.filter((c) => c.from !== 'full').every((c) => BASIC.includes(c.id)))) && area(got, 'net').topics.length > named, area(got, 'net').topics.map((t) => t.id + ':' + t.concepts.filter((c) => c.from !== 'full').map((c) => c.id).join(',')));
check('... and is no reason to bring an area into a plan', !area(C.sheet(plan('procure')), 'net') && !shown(area(C.sheet(plan('data-analyst')), 'aws'), '60').includes('ebs'));
check('business operations has no Networking', !area(C.sheet(plan('bizops')), 'net'));
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => ['15', '60'].filter((v) => !shown(a, v).length).map((v) => p.name + ' ' + a.id + ' ' + v)));
check('every version has every area of its plan, so the reader always knows where they are', !odd.length, odd);
// The reader may have only 15 minutes for all topics of a job.
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => a.topics).filter((t) => t.concepts.length && !t.concepts.some((c) => c.from === '15')).map((t) => p.name + ' ' + t.id));
check('... and also the shortest one has every topic of the plan', !odd.length && PLANS.find((p) => p.name === 'support tech').s.areas.flatMap((a) => a.topics).length > 75, odd);
// 60 min has every topic too. There the concepts that count most have all their parts, the first one of each topic that reports name has at least
// two of them, and the others have one line.
const lineOnly = (s, v) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).filter((c) => C.shows(v, c.from) && !C.shows(v, c.more)).map((c) => c.id);
const seen60 = (s) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).filter((c) => C.shows('60', c.from)), partsIn = (c, v) => C.view(c, v, '', {}).parts.map((p) => p.id).join(' ');
check('60 min has all parts of what is asked most', ['tcp', 'dns', 'ip-address', 'http', 'troubleshoot'].every((id) => { const c = seen60(sheet).find((x) => x.id === id); return c && /what how( ex)?( vs)?$/.test(partsIn(c, '60')) && partsIn(c, '60').split(' ').length > 2; }), ['tcp', 'dns', 'ip-address', 'http', 'troubleshoot'].map((id) => id + ': ' + partsIn(seen60(sheet).find((x) => x.id === id) || { id, from: '15', more: 'full' }, '60')));
odd = PLANS.filter((p) => p.kind === 'tech').flatMap((p) => p.s.areas.flatMap((a) => a.topics).filter((t) => t.n >= 1 && t.concepts.length && !t.concepts.some((c) => C.shows('60', c.more))).map((t) => p.name + ' ' + t.id));
check('... at least how it works for the first concept of every topic that reports name', !odd.length, odd);
odd = PLANS.filter((p) => p.kind === 'tech' && p.name !== 'calls tech').filter((p) => { const n = (v) => p.s.areas.flatMap((a) => shown(a, v)).length; return n('60') < 1.15 * n('15') && n('60') < n('full'); }).map((p) => p.name + ' ' + LENGTHS.map((v) => p.s.areas.flatMap((a) => shown(a, v)).length).join(' '));
check('... and clearly more concepts than 15 min', !odd.length, odd);
check('... and Full has all parts of every concept', !lineOnly(sheet, 'full').length && partsIn({ id: 'tls', from: '15', more: '60', parts: { ex: 'full', vs: 'full' } }, 'full').startsWith('what how ex vs'));
odd = PLANS.filter((p) => /recruiter|final/.test(p.kind) && area(p.s, 'net')).map((p) => p.name);
check('a recruiter call and a final round get no Networking', !odd.length, odd);

// ---------------------------------------------------------------- the business of the employer, and what is about one job only
const inShort = (s) => s.areas.flatMap((a) => shown(a, '15')), CALLS = PLANS.filter((p) => /recruiter|final/.test(p.kind));
odd = CALLS.filter((p) => !inShort(p.s).includes('in-business')).map((p) => p.name);
check('a recruiter call and a final round have how to find out what the business of an employer is', !odd.length, odd);
odd = JOBS.filter((j) => ['recruiter', 'final'].some((k) => !topicsOf(C.sheet(plan(j, k)), 'industry').concat(topicsOf(C.sheet(plan(j, k)), 'market')).some((t) => t !== 'ind-how'))).sort();
check('... and the market of the job, in every job but those that belong to no industry: project manager, and the calls in general', odd.join(' ') === 'calls pm', odd);
got = { 'aws-support recruiter': 'in-capacity', 'support recruiter': 'in-saas', 'it-gov recruiter': 'in-publicmoney', 'controls recruiter': 'in-builder', 'data-sci final': 'in-payments' };
odd = Object.keys(got).filter((n) => !shown(area(planOf(n), 'industry'), '15').includes(got[n]));
check('... and the market of the job: the cloud, software, counties, builders or payments', !odd.length, odd.map((n) => n + ': ' + shown(area(planOf(n), 'industry'), '15').join(' ')));
// The page loads the text of the employer's card before it draws a sheet.
W.StudyPlan.cardFiles({ card: 'databento-technical-support-engineer-l1' }).forEach(W.run);
got = C.sheet({ card: 'databento-technical-support-engineer-l1', kind: 'recruiter', time: '1d' });
check('... but a plan for one employer has the market of that employer', topicsOf(got, 'market').join() === 'market-databento' && topicsOf(got, 'industry').join() === 'ind-how', topicsOf(got, 'industry').concat(topicsOf(got, 'market')));
check('a technical round and an online test do not get these topics', !PLANS.some((p) => /tech|test/.test(p.kind) && topicsOf(p.s, 'industry').includes('ind-how') && !W.Ask.list(p.o).some((x) => W.Ask.topicOf(x.ref) === 'ind-how')));
const ONLY = Object.keys(D.cards).filter((id) => D.cards[id].only);
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => shown(a, 'full')).filter((id) => ONLY.includes(id) && !split(D.cards[id].only).some((x) => x === p.o.job || x === p.kind)).map((id) => p.name + ' ' + id));
check('a concept about one job or one kind of round is only in the plans of it', !odd.length && ONLY.length > 5, odd);
check('... a day in a support job is nothing for a project manager, and SQL nothing for a recruiter call', !shown(area(planOf('pm final'), 'talk'), 'full').includes('tk-support-day') && shown(area(planOf('support final'), 'talk'), '60').includes('tk-support-day') && !CALLS.some((p) => p.s.areas.some((a) => shown(a, 'full').includes('bz-crm-sql'))) && shown(area(planOf('bizops tech'), 'biz'), '60').includes('bz-crm-sql'));
check('... All areas has it, as Extra', (() => { const c = C.sheet(plan('pm', 'final'), {}, true).areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).find((x) => x.id === 'tk-support-day'); return c && c.from + ' ' + c.tag === 'full full'; })());
got = C.choices(plan('pm', 'final'), {}).flatMap((g) => g.topics.flatMap((t) => t.concepts)).find((c) => c.id === 'tk-support-day');
check('... and the tab Customize says that it is hidden, and can show it', got.from === 'hide' && shown(area(C.sheet(plan('pm', 'final'), { concepts: { 'tk-support-day': '15' } }), 'talk'), '15').includes('tk-support-day'), got.from);

// ---------------------------------------------------------------- a plan that the reader saved has its round in its choices, not in its address
const saved = (m) => { W.StudyPlan.saveMix(m); return C.sheet({ mix: m.name, time: '1d' }); }, areasOf = (s) => s.areas.map((a) => a.id), topicsIn = (s) => s.areas.flatMap((a) => a.topics.map((t) => t.id));
odd = KINDS.flatMap((k) => ['aws-support', 'pm'].filter((j) => { const a = areasOf(C.sheet(plan(j, k))), b = areasOf(saved({ name: j + ' ' + k, job: j, kind: k })); return a.slice().sort().join() !== b.slice().sort().join(); }).map((j) => j + ' ' + k));
check('a saved plan has the areas of its round, like the standard plan of the job', !odd.length, odd);
let mine = saved({ name: 'Two calls', job: 'aws-support', kind: 'recruiter', also: [{ job: 'aws-support', kind: 'tech' }] });
check('... and those of both, when it has two interviews', ['talk', 'hire', 'net', 'linux'].every((id) => areasOf(mine).includes(id)), areasOf(mine));
// Two interviews have more topics than 1,500 words can name. No topic is left out, and the sheet gets longer.
odd = JOBS.flatMap((j) => [['recruiter', 'tech'], ['test', 'tech'], ['tech', 'final']].map(([a, b]) => ({ name: j + ' ' + a + ' and ' + b, s: saved({ name: 'Two calls', job: j, kind: a, also: [{ job: j, kind: b }] }) })))
  .flatMap((p) => [['words', nw(bareText(R.list(Object.assign(ctx(AWS, '15'), { sheet: p.s }))))], ['topics', p.s.areas.flatMap((a) => a.topics).filter((t) => t.concepts.length && !t.concepts.some((c) => C.shows('15', c.from))).length]].map(([k, n]) => [p.name, k, n]));
check('... every topic of both has its line in 15 min, within 2,500 words', odd.length === JOBS.length * 6 && odd.every(([, k, n]) => n <= (k === 'words' ? 2500 : 0)), odd.filter(([, k, n]) => n > (k === 'words' ? 2500 : 0)).map((x) => x.join(' ')));
console.log('      the longest 15 min of two interviews: ' + odd.filter((x) => x[1] === 'words').sort((a, b) => b[2] - a[2])[0].join(' '));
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

// ---------------------------------------------------------------- the tag of a concept: Must know, Good to know or Extra
// 15 min has a line for every topic of the plan. The tag says which of them the reports ask for.
const conceptOf = (s, id) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => Object.assign({ n: t.n, topic: t.id }, c)))).find((c) => c.id === id) || {}, how = (s, id) => conceptOf(s, id).from + ' ' + conceptOf(s, id).tag;
const SUPPORT = C.sheet(plan('support'));
check('a topic that no report names has a line in 15 min, but it is no Must know', how(SUPPORT, 'wb-django') === '15 60' && how(SUPPORT, 'dns') === '15 15', how(SUPPORT, 'wb-django') + ', ' + how(SUPPORT, 'dns'));
check('... a basic concept is one in any case', BASIC.some((id) => conceptOf(SUPPORT, id).n < 1) && BASIC.every((id) => how(SUPPORT, id) === '15 15'), BASIC.map((id) => id + ' ' + Math.floor(conceptOf(SUPPORT, id).n) + ' ' + how(SUPPORT, id)));
odd = PLANS.flatMap((p) => p.s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.filter((c) => (c.from !== '15' || t.n >= 1 ? c.tag !== c.from : !(c.tag === '60' || (c.tag === '15' && /^(net|aws)$/.test(a.id))))).map((c) => p.name + ' ' + c.id + ' ' + c.from + ' ' + c.tag))));
check('... what starts in 60 min is Good to know, and what only Full has is Extra', !odd.length, odd);
mine = C.sheet(plan('bizops'), { topics: { dns: true }, concepts: { bgp: '15' } });
check('a topic that the reader adds has the tags of its versions, and so has a concept that the reader moves', how(mine, 'dns') === '15 15' && how(C.sheet(AWS, { concepts: { bgp: '15', udp: 'full' } }), 'bgp') === '15 15' && how(C.sheet(AWS, { concepts: { bgp: '15', udp: 'full' } }), 'udp') === 'full full', how(mine, 'dns'));
mine = saved({ name: 'Django too', job: 'aws-support', kind: 'tech', more: ['django'] });
check('... also one that was put into the plan itself', how(mine, 'wb-django') === '15 15', how(mine, 'wb-django'));

// ---------------------------------------------------------------- all areas
const WIDE = C.sheet(AWS, {}, true), idsIn = (s) => s.areas.flatMap((a) => a.topics.map((t) => t.id)), ofPlan = idsIn(sheet);
check('All areas has every topic that has concepts', idsIn(WIDE).length === Object.keys(D.topics).length && idsIn(WIDE).length > ofPlan.length, idsIn(WIDE).length + ' of ' + Object.keys(D.topics).length);
check('... those of the plan first, in the same order', WIDE.areas.slice(0, sheet.areas.length).map((a) => a.id).join() === sheet.areas.map((a) => a.id).join() && sheet.areas.every((a, i) => a.topics.every((t, j) => WIDE.areas[i].topics[j].id === t.id)), WIDE.areas.map((a) => a.id));
diff = moved(AUTO, places(WIDE)).filter((x) => !/: undefined > /.test(x));
check('... with every concept of the plan where it was', !diff.length, diff);
check('... and each concept once', (() => { const l = WIDE.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => c.id))); return new Set(l).size === l.length; })());
odd = WIDE.areas.flatMap((a) => a.topics).filter((t) => !ofPlan.includes(t.id) && t.concepts.length && !t.concepts.some((c) => c.from !== 'full')).map((t) => t.id);
check('a topic that is not in the plan has something in the short versions too', !odd.length, odd);
odd = WIDE.areas.flatMap((a) => a.topics).filter((t) => !ofPlan.includes(t.id)).flatMap((t) => t.concepts).filter((c) => c.tag !== 'full').map((c) => c.id);
check('... but there everything of it is Extra', !odd.length && ofPlan.length < idsIn(WIDE).length, odd);
check('... and a topic that the reader took off is there as well', idsIn(C.sheet(AWS, { topics: { dns: false } }, true)).includes('dns') && !idsIn(C.sheet(AWS, { topics: { dns: false } })).includes('dns'));

// ---------------------------------------------------------------- the filters: they only leave something out
const pick = (o, v, f, own2) => C.pick(C.sheet(o, own2 || {}, f.all), v, f), conceptsOf = (l) => l.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => c.id))), rowsOf = (l) => l.flatMap((a) => a.rows);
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
// What the sheet shows of a concept in 60 min: some of them have only their line there, or their first parts.
const text60 = (id) => { const c = C.sheet(AWS, {}, true).areas.flatMap((a) => a.topics.flatMap((t) => t.concepts)).find((x) => x.id === id), k = C.view(c, '60', '', {}); return [k.name, k.full].concat(k.parts.flatMap((p) => (p.pieces || []).map((x) => x.text))).join(' '); };
const saysTtl = (id) => /\bttl/i.test(text60(id));
check('a typed word leaves what has it: in a name, in the text or in a table', conceptsOf(got).join() === conceptsOf(FREE['60']).filter(saysTtl).join() && conceptsOf(got).includes('ttl') && conceptsOf(got).length > 2 && got.every((a) => a.n === a.rows.length + a.topics.flatMap((t) => t.concepts).length && a.n), conceptsOf(got));
check('... whatever its case, and with all the words that are typed', same(pick(AWS, '60', { q: ' TTL ' }), got) && conceptsOf(pick(AWS, '60', { q: 'ttl router' })).join() === 'ttl,request-path' && conceptsOf(pick(AWS, '60', { q: 'Router ttl' })).join() === 'ttl,request-path', conceptsOf(pick(AWS, '60', { q: 'ttl router' })));
check('... at the start of a word: "ip" is not in "ship"', !conceptsOf(pick(AWS, '60', { q: 'ip', all: true })).some((id) => !/(^|[^a-z0-9])ip/i.test(text60(id))));
check('... also a sign, as in a command', rowsOf(pick(AWS, '60', { q: '-zv' })).some((x) => /nc -zv/.test(C.cells(x)[0])) && pick(AWS, '60', { q: '(' }).length > 0);
check('... and a word that nothing has leaves nothing', pick(AWS, '60', { q: 'zebra' }).length === 0);
got = pick(AWS, 'full', { q: 'certificate', sort: 'az' });
check('Full from A to Z with typed words is one list for each area, because the matches do not stand under their topics', got.every((a) => a.topics.length < 2 && az(conceptsOf([a]).map(nameOf))) && conceptsOf(got).length > 8, got.map((a) => a.id + ' ' + a.topics.length));
got = pick(AWS, 'full', { q: 'conntrack' });
check('... Full looks for them in the checked texts too: "conntrack" is a word of one about logs', conceptsOf(got).some((id) => split((D.cards[id] || {}).texts).includes('linux#logs')) && !pick(AWS, '60', { q: 'conntrack' }).length, conceptsOf(got));
got = pick(AWS, '15', { q: 'udp', kind: 'pairs', area: 'net', sort: 'az' });
check('filters work together', got.length === 1 && rowsOf(got).some((x) => x.left === 'TCP and UDP') && got[0].n < pick(AWS, '15', { kind: 'pairs', area: 'net' })[0].n, got.map((a) => a.n));

// ---------------------------------------------------------------- nothing stands on a sheet twice
// Topics of two areas can have the same concept. It belongs to the area whose file has its line, so a webhook is no part of Buying and logistics.
const spotsOf = (s) => s.areas.flatMap((a) => a.topics.flatMap((t) => t.concepts.map((c) => a.id + ' ' + t.id + ' ' + c.id))), spots = spotsOf(sheet);
check('a concept of two areas is drawn once', ['http', 'api-fault'].every((t) => split(D.topics[t]).includes('http-status-code')) && PLANS.every((p) => { const l = spotsOf(p.s).map((x) => x.split(' ')[2]); return new Set(l).size === l.length; }));
check('... in its own area: a webhook is in Web, an Availability Zone in AWS, a purchase order in Buying', spotsOf(planOf('support tech')).includes('web api webhook') && spots.includes('aws aws-core availability-zone') && spotsOf(planOf('procure tech')).includes('buying vendors purchase-order') && spotsOf(planOf('data-eng tech')).includes('data warehouse data-warehouse'), [spotsOf(planOf('support tech')).find((x) => / webhook$/.test(x)), spots.find((x) => / availability-zone$/.test(x)), spotsOf(planOf('procure tech')).find((x) => / purchase-order$/.test(x)), spotsOf(planOf('data-eng tech')).find((x) => / data-warehouse$/.test(x))]);
check('... and in another one when the plan has no topic of its own area with it', spotsOf(planOf('logistics tech')).some((x) => /^buying last-mile webhook$/.test(x)) || !topicsIn(planOf('logistics tech')).includes('last-mile'), spotsOf(planOf('logistics tech')).filter((x) => / webhook$/.test(x)));
// Two files may write a line for the same concept.
odd = [WIDE].concat(PLANS.map((p) => p.s)).flatMap((x) => x.areas.flatMap((a) => { const seen = new Set(); return a.rows.map((r) => a.id + ' ' + r.table + ': ' + C.cells(r)[0].replace(/[`*]/g, '').toLowerCase()).filter((k) => seen.size === seen.add(k).size); }));
check('no table of an area has two lines with the same name', !odd.length, [...new Set(odd)]);

// ---------------------------------------------------------------- the word limits
// The limits hold for everything that stands on the page: names, labels, tags, tables and links.
const long = [], broken = [], short = {}, LONG = (areas) => (w) => areas.map((a) => C.longs(a)[w]).filter(Boolean);
PLANS.forEach((p) => C.VERSIONS.forEach((v) => {
  try {
    const html = R.list({ o: p.o, v, mine: {}, sheet: p.s }), x = nw(bareText(html));
    if (v.words && x > v.words) long.push(p.name + ' ' + v.id + ': ' + x);
    if (v.words) unexplained(html, p.s.areas.map((a) => a.id), LONG(p.s.areas.map((a) => a.id))).forEach((w) => { short[w] = (short[w] || 0) + 1; });
  } catch (e) { broken.push(p.name + ' ' + v.id + ': ' + e.message); }
}));
check('all three versions of every plan can be drawn', !broken.length, broken);
check('a sentence can explain a short form in its own words, and two sentences can\'t', !unexplained('<p>CMS, the federal Medicare and Medicaid agency, pays.</p>', ['biz'], LONG(['biz'])).length && unexplained('<p>CMS pays. The federal Medicare and Medicaid agency pays.</p>', ['biz'], LONG(['biz'])).join() === 'CMS');
check('... and 15 and 60 min explain each short form that they show', !Object.keys(short).length, Object.keys(short).sort((a, b) => short[b] - short[a]).map((w) => w + ' ' + short[w]).join(', '));
check('the row on the start page and in My plan names the lengths that there are', C.VERSIONS.every((v) => W.Ask.sheetRow(AWS).includes(v.name)), W.Ask.sheetRow(AWS));
check('in every plan of ' + JOBS.length + ' jobs, 15 min has 1,500 words at most and 60 min 10,000', JOBS.length >= 23 && V('15').words === 1500 && V('60').words === 10000 && !long.length, long);
console.log('      AWS support, technical round: ' + ['15', '60'].map((v) => v + ' min ' + nw(bareText(R.list(ctx(AWS, v)))) + ' of ' + V(v).words + ' words').join(', '));
check('15 min for AWS support tells TCP from UDP', R.list(ctx(AWS, '15')).includes('TCP and UDP'));
check('... and 60 min a refused connection from a timeout, the gateway errors from each other, and 401 from 403', ['Refused and timeout', 'HTTP 502', 'HTTP 503', 'HTTP 504', '401 and 403'].every((x) => R.list(ctx(AWS, '60')).includes('<th scope="row">' + x + '<')));
// The concepts that nothing on the site explained before research/83, each in a plan that needs it.
const ADDED = { 'swe tech': 'json html css dom git-branch sorting-algorithms technical-debt', 'support tech': 'json dom git-branch', 'data-analyst tech': 'database-view subquery contribution-margin ach hedis star-ratings ferpa',
  'ai-eng tech': 'agent-memory', 'procure tech': 'should-cost spend-analysis category-strategy inventory-turns bullwhip-effect eight-disciplines', 'logistics tech': 'route-planning', 'bizops tech': 'sales-cycle', 'dc-tech tech': 'structured-cabling',
  'ai-eng test': 'number-series syllogism' };
odd = Object.keys(ADDED).flatMap((p) => { const has = planOf(p).areas.flatMap((a) => shown(a, 'full')); return split(ADDED[p]).filter((id) => !C.word(id) || !has.includes(id)).map((id) => p + ': ' + id); });
check('26 concepts that were missing are words now, and on the sheets of the jobs that need them', !odd.length && new Set(Object.values(ADDED).flatMap(split)).size === 26, odd);
got = area(planOf('aws-support final'), 'talk').rows.filter((r) => r.table === 'facts' && C.shows('60', r.from)).map((r) => C.cells(r));
// The last field of a word is what the word page tells a reader to be able to do. On a sheet that is only read, a fact stands there and no task.
const note = (id) => (C.card(id, 'full').parts.find((p) => p.id === 'note') || { pieces: [] }).pieces.map((x) => x.text);
const tasks = ALL.filter((id) => note(id).some((x) => /^(Explain|Say) (why|how|which|what|when)\b[^:(]*$/.test(x)) && !split(D.own).some((o) => split(D.topics[o]).includes(id)));
check('under "Remember" stand facts and no tasks: "Explain why that comparison is meaningless" stays out, and "Know that partition count ..." says only what there is to know', !note('velocity').some((x) => /^Explain/.test(x)) && note('kafka-consumer-group').includes('Partition count caps a group\'s parallelism.') && note('snowflake-stream').includes('An UPDATE shows as a DELETE and INSERT pair.') && note('rds').some((x) => x.startsWith('Know the split: AWS handles hardware')), JSON.stringify([note('velocity'), note('kafka-consumer-group'), note('snowflake-stream'), note('rds')]).slice(0, 400));
check('a question with its answer in brackets is for the quiz, also without "Q:" in front', !note('npi').some((x) => /deactivated/.test(x)) && note('tcp').length > 0, note('npi').join(' '));
check('the final round of an Amazon job names all 16 Leadership Principles, each with one line', W.WORKSTYLES.lp.length === 16 && W.WORKSTYLES.lp.every((x) => got.some((c) => c[0] === x.name && c[1] === x.text)), got.map((c) => c[0]));
check('... and 15 min has the names of those that support work needs most', ['Customer Obsession', 'Ownership', 'Dive Deep', 'Earn Trust'].every((n) => said('tk-principles', '15').join().includes(n)), said('tk-principles', '15'));
odd = PLANS.filter((p) => p.kind === 'tech' && !p.s.areas.some((a) => a.rows.filter((r) => r.table === 'facts' && r.from === '15').length > 1)).map((p) => p.name);
check('... 15 min has facts to remember in the areas that are asked about most', !odd.length, odd);
odd = PLANS.flatMap((p) => p.s.areas.filter((a) => shown(a, '60').length > 2).flatMap((a) => ['facts', 'pairs'].filter((t) => !a.rows.some((r) => r.table === t && C.shows('60', r.from))).map((t) => p.name + ' ' + a.id + ' ' + t)));
check('... 60 min has facts and comparisons in every area of every plan, unless the area has only one or two concepts', !odd.length, odd);
check('... and facts of three kinds: ports, status codes and limits', (() => { const h = R.list(ctx(AWS, '60')).split('Facts to remember')[1].split('</table>')[0]; return /Ports? \d/.test(h) && /<th scope="row">HTTP \d\d\d</.test(h) && /\d+ seconds/.test(h); })());

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
