// Tests what the cheat sheet shows: the checked texts of Full (Concepts.rest and Ask.read), the long forms of short forms, and the HTML that
// site/read.js makes. The choices are in tests/concepts-test.js, the sheets of the plans in tests/sheet-test.js, and what a finger does in
// tests/read-page-test.js. It needs no browser and touches no file. Run from the repository root:
//   node tests/read-test.js
'use strict';
const { page, count: nw, plain: bareText, split, unexplained } = require('../tools/check-concepts.js');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + (Array.isArray(detail) ? detail.slice(0, 12).join(' | ') : detail) + ')'));
}
const W = page('read.html'), C = W.Concepts, D = W.CONCEPTS, R = W.ReadPage, LENGTHS = C.VERSIONS.map((v) => v.id), own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const ALL = [...new Set(Object.values(D.topics).flatMap(split))], said = (id, v) => C.card(id, v).parts.flatMap((p) => p.pieces || []).map((x) => x.text);
let odd; const plan = (job, kind) => ({ job, kind: kind || 'tech', time: '1d' }), AWS = plan('aws-support');
const area = (s, id) => s.areas.find((a) => a.id === id), shown = (a, v) => (a ? a.topics.flatMap((t) => t.concepts).filter((c) => C.shows(v, c.from)).map((c) => c.id) : []);
const PLANS = Object.keys(W.ASKED.jobs).flatMap((j) => ['recruiter', 'test', 'tech', 'final'].map((k) => ({ name: j + ' ' + k, o: plan(j, k) })));
const V = (id) => C.VERSIONS.find((v) => v.id === id), ctx = (o, v, mine) => R.context(o, V(v), mine || {});

// ---------------------------------------------------------------- Full: the checked texts, to read
const hand = W.INTERVIEW.network.topics.find((t) => t.id === 'handshake'); let r = W.Ask.read('network#handshake');
check('a text to read has its title, its faults, its commands and its sources', r && r.title === hand.title && /How it breaks/.test(r.html) && /How to check it/.test(r.html) && r.sources.length && /^http/.test(r.sources[0].u), r && r.title);
check('... and all of its faults, not only those after the second', hand.breaks.every((b) => bareText(r.html).includes(bareText(C.sentences(b)[0].replace(/\*\*|`/g, '')).trim().slice(0, 30))), hand.breaks.length);
check('... but not its question, its spoken answer or its follow-up questions', !bareText(r.html).includes(C.sentences(hand.short)[0].slice(0, 40)) && !(hand.next || []).some((x) => bareText(r.html).includes(x.q)));
r = W.Ask.read('chg-tls', C.rest('chg-tls', {}));
check('a "what changed" text gives its points', r && /200 days/.test(r.html), r && r.html.slice(0, 80));
r = W.Ask.read('gi-vo-loop', C.rest('gi-vo-loop', { 'gi-vo-loop.points:1': true, 'gi-vo-loop.deep:1': true }));
check('a section of the study guide has its key points, its longer text, its tables, its mistakes and its sources', r && ['Turn-taking', 'how it works, step by step', 'Streaming speech to text sends', '<table', '885 ms', 'A longer wait slows every reply'].every((x) => bareText(r.html).toLowerCase().includes(bareText(x).toLowerCase()) || r.html.includes(x)) && r.sources.length > 2, r && bareText(r.html).slice(0, 200));
check('... but no question, no spoken answer, nothing about one job, and not what stands above it already', r && !/how does a voice ai agent|Cascade or speech-to-speech model\?|Forward Deployed Engineer|Deep dive|\*\*Two designs|Two designs|is software that holds a spoken/i.test(bareText(r.html)), r && (/how does a voice ai agent|Cascade or speech-to-speech model\?|Forward Deployed Engineer|Deep dive|Two designs|is software that holds a spoken/i.exec(bareText(r.html)) || [''])[0]);
r = W.Ask.read('sup-dep-cfn', C.rest('sup-dep-cfn', {}));
check('an older section in HTML gives its text too, without the parts to say out loud and without its list of terms', r && /What CloudFormation is/.test(r.html) && /ROLLBACK_COMPLETE/.test(r.html) && !/Say it in|Follow-up \d|Check yourself|Key terms:|Quiz me|data-qbtn|class="card/.test(r.html) && !/Sources:/.test(bareText(r.html)) && r.sources.some((x) => /AWSCloudFormation/.test(x.u)), r && (/Say it in|Follow-up \d|Check yourself|Key terms:|Quiz me|data-qbtn|class="card|Sources:/.exec(r.html) || ['', r.html.length])[0]);
// Advice for an interview stays out of every kind of place: the heading of a table, a step of a pattern, a box with a label.
const semhtml = W.INTERVIEW.coding.topics.find((t) => t.id === 'semhtml').more[2];
check('a table of what they ask goes as a whole', /They ask/.test(semhtml.head.join()) && !C.rest('coding#semhtml', {}).more.some((x) => x && x.title === semhtml.title), semhtml.title);
check('... and a title that is about the interview', /they ask about/.test(W.INTERVIEW.coding.topics.find((t) => t.id === 'react').more[1].title) && !C.rest('coding#react', {}).more[1].title && C.rest('coding#react', {}).more[1].rows.length > 3);
r = bareText(W.Ask.read('devops#p-live', C.rest('devops#p-live', { 'devops#p-live.frame:2': true })).html);
check('a pattern gives its steps, without advice and without those that stand above it already', /Change one thing at a time/.test(r) && /Test it like a user/.test(r) && !/Say it back|out loud|Name your first check/.test(r), r);
// Some parts have a heading on the question pages that speaks of the interview. Here they have plain names, or they stay out.
const drawnText = (ref) => bareText(W.Ask.read(ref, C.rest(ref, {})).html), group = (ref) => W.INTERVIEW[ref.split('#')[0]], topicIn = (ref) => group(ref).topics.find((t) => t.id === ref.split('#')[1]);
r = drawnText('industry#fin-pay');
check('a part about preparing for the interview stays out, with its heading', group('industry#fin-pay').labels.checks === 'Before the interview' && !/Before the interview/.test(r) && !r.includes(bareText(C.sentences(topicIn('industry#fin-pay').checks[0])[0]).slice(0, 40)), r.slice(0, 200));
check('... and so do weak answers, which are wrong without that heading', /Weak answers/.test(group('design#queue').labels.checks) && !/Weak answers|handled exactly once\."/.test(drawnText('design#queue')));
check('the faults of a text have a plain heading, not "How people fail it"', /How people fail it/.test(group('revops#bottleneck').labels.breaks) && /What goes wrong/.test(drawnText('revops#bottleneck')) && !/How people fail it|Level \d/.test(drawnText('revops#bottleneck') + drawnText('coding#window') + drawnText('design#queue')));
r = C.rest('industry#fin-pay', {}).more.find((x) => x.head && x.head[0] === 'Employer');
check('a table loses a column with what to say, and keeps the others', topicIn('industry#fin-pay').more.some((x) => x.head && x.head.join('|') === 'Employer|What it sells|A sentence for your answer') && r && r.head.join('|') === 'Employer|What it sells' && r.rows.every((x) => x.length === 2), r && r.head);
check('a table of questions with answers goes', topicIn('coding#pyquick').table.head[0] === 'They ask' && !C.rest('coding#pyquick', {}).table);
check('a note under an example goes when it is about the interview, and the example stays', /interview/.test(topicIn('aieng#d-model').ex.note) && !/interview/.test(C.rest('aieng#d-model', {}).ex.note) && C.rest('aieng#d-model', {}).ex.code === topicIn('aieng#d-model').ex.code);
check('an older section loses its box "Say it in 60 seconds", whatever its color', /class="callout tip">\s*<span class="label">Say it in 60 seconds/.test(W.GUIDE.find((g) => g.id === 'dcc-analysis').html) && !/Say it in 60 seconds|Which Excel functions do you use most/.test(drawnText('dcc-analysis')) && /XLOOKUP/.test(drawnText('dcc-analysis')));
check('... and lines about where the evidence comes from', /Evidence:/.test(W.GUIDE.find((g) => g.id === 'dai-llm').html) && !/Evidence:/.test(drawnText('dai-llm')));
check('Full has no links to other questions, only the one of the topic', topicIn('devops#sre-patterns').see.length && !/More on this site/.test(drawnText('devops#sre-patterns')));
check('what a job posting asks for is no knowledge either', /postings/.test(JSON.stringify(topicIn('se#value').more)) && !/postings/.test(drawnText('se#value')));
check('a word can mean something else: the candidates of a search stay', /50 to 100 candidates/.test(drawnText('aieng#r-rerank')) && /asked for|\bthey asked\b/.test(drawnText('devops#res')) && /ports a program|LISTEN|port/.test(drawnText('network#open')));
r = W.Ask.read('it-tickets', C.rest('it-tickets', {})).html;
check('a box about the interview goes as a whole', /ticketing software/.test(W.GUIDE.find((g) => g.id === 'it-tickets').html) && !/ticketing software|prefers ServiceNow/.test(r) && r.length > 1000, r.length);
// Nothing on the page asks the reader. The question pages keep all of this.
const guideOf = (id) => W.GUIDE.find((g) => g.id === id), raw = (id) => JSON.stringify(guideOf(id));
r = drawnText('pm-planning');
check('a talk with an interviewer stays out, with its heading, question and answer together', /Follow-up chain/.test(raw('pm-planning')) && /They ask:/.test(raw('pm-planning')) && !/Follow-up chain|They ask|You say|What makes a good WBS|The lowest level is the work package, where/.test(r) && r.length > 1500, r.length);
r = drawnText('dcc-power');
check('... also in an older section', /<strong>They ask:/.test(guideOf('dcc-power').html) && !/Follow-up chain|They ask|You say/.test(r) && r.length > 1500, r.length);
check('... and a likely question with its spoken answer', /Likely question/.test(guideOf('sup-dep-ecs').html) && !/Likely question/.test(drawnText('sup-dep-ecs')) && /aws ecs describe-services/.test(drawnText('sup-dep-ecs')));
check('a paragraph that starts with a question gets a plain name in its place', /\*\*Why two kinds of keys\?\*\*/.test(JSON.stringify(topicIn('network#tls').more)) && /Two kinds of keys\. The certificate belongs/.test(drawnText('network#tls')) && !/Why two kinds/.test(drawnText('network#tls')));
check('... without the "No." that answers it', /Can you put a password into user data\?\*\* No\. It is not/.test(JSON.stringify(topicIn('linux#userdata').deep)) && /No password in user data\. It is not protected/.test(drawnText('linux#userdata')), drawnText('linux#userdata').slice(0, 300));
check('... also in an older section, and one that is advice for an interview goes', /Is yesterday in another file\?/.test(raw('sup-scripts')) && /Yesterday in another file\s*\. It is/.test(drawnText('sup-scripts')) && /How would you learn it fast\?/.test(raw('psk-gcp')) && !/learn it fast|Skills Boost/.test(drawnText('psk-gcp')));
check('a part without a heading of its own goes with the follow-up chain above it', /No report gives what comes next/.test(raw('pm-delay')) && !/No report gives what comes next|Follow-up chain/.test(drawnText('pm-delay')), (/.{60}No report gives.{60}/.exec(drawnText('pm-delay')) || [])[0]);
check('a heading of a column that speaks to a candidate gets a plain name too, in a table and in an older section', /"Ask first","They say","So you build".*"My choice"/.test(JSON.stringify([topicIn('design#livetext').table, topicIn('design#livetext').more])) && !/Ask first|They say|So you build|My choice/.test(drawnText('design#livetext')) && /To settle first/.test(drawnText('design#livetext')) && /<th[^>]*>What to say<\/th>/.test(guideOf('sol-code').html) && !/What to say/.test(drawnText('sol-code')), topicIn('design#livetext').table.head);
r = C.read('psk-review.html').map((x) => x.text);
check('a pointer names a paragraph, an item or a row of an older section too, so that drop can leave it out', r.length > 20 && C.read('psk-review.html:3')[0].text === r[2] && !/<|&quot;/.test(r.join(' ')) && !drawnText('psk-review').includes('Situation: the change') && r.some((x) => /^Situation: the change/.test(x)), r.slice(0, 3));
check('the box "Common trap" goes when the section lists its mistakes already', /Common trap/.test(guideOf('dcc-case').html) && guideOf('dcc-case').blocks.some((b) => b.trap) && !/Common trap/.test(drawnText('dcc-case')) && /never giving a recommendation/.test(drawnText('dcc-case')));
r = guideOf('sup-dep-pipeline').blocks ? C.read('sup-dep-pipeline.points').map((x) => x.text) : guideOf('sup-dep-pipeline').summary;
check('a key point in the words of the person who answers stays out, and the others stay', r.some((x) => C.spoken(x)) && r.some((x) => !C.spoken(x)) && C.rest('sup-dep-pipeline', {}).points.join() === r.filter((x) => !C.spoken(x)).join(), r);
check('... and "I" in quotes, in code or as a number is nobody who speaks', !C.spoken('The log says "I have no space" in `my-bucket`.') && !C.spoken('A Type I report tests the design.') && C.spoken('I read the log first.') && C.spoken('Then we restart it.'));
const TEXTS = [...new Set(ALL.flatMap((id) => split((D.cards[id] || {}).texts)))];
r = C.rest('network#tcpudp', { 'network#tcpudp.what:1': true, 'network#tcpudp.deep:2/2-3': true });
check('a text leaves out the sentences that stand above it already', !/TCP first sets up/.test(r.what) && /UDP just sends/.test(r.what) && r.deep.length === W.INTERVIEW.network.topics.find((t) => t.id === 'tcpudp').deep.length, r.what);
odd = TEXTS.filter((ref) => { const x = W.Ask.read(ref, C.rest(ref, {})); return !x || !x.title || bareText(x.html).length < 80; });
check('every text of a concept can be read', !odd.length, odd);
// Not even in the texts about the interview itself: how a text was made is nothing to know.
odd = TEXTS.flatMap((ref) => drawnText(ref).split(/(?<=[.!?])\s+/).filter((x) => /saved postings?|\b(run|collected|checked) for this (site|section)\b|\b(material|guide \w+|Incidents) on this site\b|^(Evidence|Why this is here): |^Tags weigh|you hold a clearance/i.test(x)).map((x) => ref + ': ' + x.slice(0, 90)));
check('... and none tells how it was made, or where on the site something else stands', /24 of the 170 saved postings/.test(raw('psk-aicode')) && !odd.length, odd);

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
check('... and behind both parts of a word such as "IAM-protected"', C.speller('web', [])('An IAM-protected method.') === 'An IAM-protected (' + C.word('iam').full + ') method.', C.speller('web', [])('An IAM-protected method.'));
check('... and not as a part of another name', spell('EC2/S3 and EC2-S3.') === 'EC2/S3 and EC2-S3.', spell('EC2/S3 and EC2-S3.'));
check('several of them have a long form for several, and one that owns something has it behind the ending', spell('Two SLAs and an SLA.') === 'Two SLAs (service level agreements) and an SLA.' && spell('RFPs.') === 'RFPs (requests for proposal).' && spell("CISA's list.") === "CISA's (Cybersecurity and Infrastructure Security Agency) list.", [spell('Two SLAs and an SLA.'), spell('RFPs.'), spell("CISA's list.")]);
check('... and the name Power BI stays as it is', spell('Power BI is one of the BI tools.') === 'Power BI is one of the BI (business intelligence) tools.', spell('Power BI is one of the BI tools.'));
// A sentence that says the long form in its own words needs no second one: "CMS (federal Medicare and Medicaid agency), the federal ..." was on the sheet.
const TWICE = [['net', 'IP, the Internet Protocol, works at layer 3.'], ['biz', 'CMS, the federal Medicare and Medicaid agency, pays a plan more.'], ['data', '**KPI** means key performance indicator.'], ['buying', 'S&OP, sales and operations planning, usually repeats monthly.']];
check('... and not when the sentence says it itself', TWICE.every(([area, s]) => C.speller(area, [])(s) === s), TWICE.map(([area, s]) => C.speller(area, [])(s)));
check('... but only when both stand in one sentence', C.speller('biz', [])('CMS pays. The federal Medicare and Medicaid agency pays.').startsWith('CMS (federal'), C.speller('biz', [])('CMS pays. The federal Medicare and Medicaid agency pays.'));
check('... but a word that only looks like it is no explanation', spell('An NS record holds the name servers.') === 'An NS (Name server) record holds the name servers.', spell('An NS record holds the name servers.'));
check('... and only with a meaning from its own area', spell('A POST request over DX.') === 'A POST request over DX.' && C.speller('no-such-area', [])('An ALB.') === 'An ALB.', spell('A POST request over DX.'));
say = C.speller('data', []);
check('a name keeps its words, and the long form stands beside it', say.beside('SCD type 2') === 'Slowly changing dimension' && say.beside('SCD type 2') === '' && say('An SCD.') === 'An SCD.', C.speller('data', []).beside('SCD type 2'));
check('... of each short form in it, and none that the name explains itself', C.speller('net', []).beside('ALB and NLB') === 'Application Load Balancer, Network Load Balancer' && C.speller('net', []).beside('ALB (Application Load Balancer)') === '', C.speller('net', []).beside('ALB and NLB'));

// ---------------------------------------------------------------- the page: from data to HTML
const count = (h, re) => (h.match(re) || []).length;
let html = R.list(ctx(AWS, '15'));
check('15 min: an area has its name and its count, and nothing that opens and closes', !/aria-expanded|<details/.test(html) && /<section[^>]*data-of="net"[^>]*><h2[^>]*>Networking<span>\d+ concepts<\/span>/.test(html), html.slice(0, 300));
check('... each concept has its name in bold and its line with the source', /<a class="cn"[^>]*data-c="dns"[^>]*>DNS<\/a>/.test(html) && html.includes('>' + D.lines.dns + '</span>') && count(html, /<li class="c"/g) === count(html, /<p class="pt"><span data-from="[^"]+">/g), D.lines.dns);
check('... one line of 12 words at most, for every concept of every plan', !ALL.some((id) => !D.lines[id] || nw(D.lines[id]) > 12), ALL.filter((id) => !D.lines[id] || nw(D.lines[id]) > 12));
check('... with what not to confuse', html.includes('<h3>Don&#39;t confuse</h3>') || html.includes("<h3>Don't confuse</h3>"));
check('... and a long form of a name only when the name is a short form', /data-c="dns"[^>]*>DNS<\/a> <span class="fn">Domain Name System/.test(html) && /data-c="cloudwatch"[^>]*>CloudWatch<\/a><\/span>/.test(html) && !/Amazon CloudWatch/.test(html));
const other = R.context(plan('aws-support', 'recruiter'), V('60'), {}, { area: 'net' });
check('an area that the sheet does not have is no filter', !other.f.area && !/Filters \(/.test(R.controls(other)) && !/Clear filters/.test(R.summary(other, R.areas(other))) && /Filters \(1\)/.test(R.controls(R.context(AWS, V('60'), {}, { kind: 'pairs' }))));
check('... without tags, and the line above says how much it is', !/Must know|Good to know|class="lv/.test(html) && /^<p class="one-line sum">\d+ concepts from \d+ topics, about 1\d minutes\./.test(R.summary(ctx(AWS, '15'), R.areas(ctx(AWS, '15')))), R.summary(ctx(AWS, '15'), R.areas(ctx(AWS, '15'))));
check('... without headings and links for topics, because every topic has only a line or two', !/class="topic"/.test(html) && !/Practice questions/.test(html));
html = R.list(ctx(AWS, '60'));
check('60 min: each topic has one small link to its questions, and there is no other', count(html, /Practice questions/g) === count(html, /<div class="topic"/g) && count(html, /Practice questions/g) > 50 && !/data-rate|Got it|Not yet|out loud/.test(html), count(html, /Practice questions/g));
check('60 min: what it is, how it works, an example, and what it is not', ['How it works:', 'Example:', 'Not the same as UDP:'].every((x) => html.includes(x)) && /Must know/.test(html) && /Good to know/.test(html));
check('... with a table of facts, one of commands and one of what not to confuse', ['Facts to remember', 'Commands', "Don't confuse"].every((x) => html.includes('<h3>' + x + '</h3>') || html.includes('<h3>' + x.replace("'", '&#39;') + '</h3>')) && /<th scope="row">Ports 22, 53, 80, 443<\/th><td>SSH, DNS, HTTP, HTTPS<\/td>/.test(html));
odd = PLANS.flatMap((p) => { const s = C.sheet(p.o); return s.areas.flatMap((a) => ['facts', 'pairs'].filter((t) => { const l = a.rows.filter((x) => x.table === t); return l.length && !l.some((x) => C.shows('60', x.from)); }).map((t) => p.name + ' ' + a.id + ' ' + t)); });
check('... and every area of every plan has facts and comparisons, when there are any for its concepts', !odd.length, odd);

// ---------------------------------------------------------------- Full: one topic at a time, as a page of its own
html = R.list(ctx(AWS, 'full')); const NET = area(C.sheet(AWS), 'net');
check('Full: an area lists its topics with the names of their concepts, and no text yet', count(html, /<a href="[^"]*[?&](amp;)?t=dns[&"][^>]*data-t="dns"/g) === 1 && count(html, /data-t="/g) === C.sheet(AWS).areas.flatMap((a) => a.topics).filter((t) => t.concepts.length).length && !/class="pt"|<article/.test(html), count(html, /data-t="/g));
check('... and nothing that opens inside what was opened', !/<details|aria-expanded="[^"]*"[^>]*data-topic/.test(html));
const tcpT = NET.topics.find((t) => t.id === 'tcp');
html = R.topic(tcpT, ctx(AWS, 'full'), {});
check('a topic has all of its concepts in full, one after the other', count(html, /<article class="full"/g) === tcpT.concepts.length && tcpT.concepts.every((c) => html.includes('id="c-' + c.id + '"')) && /<svg/.test(html));
const [hasCmd, hasSee] = ['cmds', 'see'].map((k) => C.sheet(AWS).areas.filter((a) => !['talk', 'hire'].includes(a.id)).flatMap((a) => a.topics).find((t) => t.concepts.length && W.Ask.more(t.id)[k].length));
check('... then the commands of the topic, and what you see and what to do', /<h3>Commands<\/h3>/.test(R.topic(hasCmd, ctx(AWS, 'full'), {})) && /<h3>What you see, and what to do<\/h3>/.test(R.topic(hasSee, ctx(AWS, 'full'), {})) && /Check:<\/span>/.test(R.topic(hasSee, ctx(AWS, 'full'), {})), hasCmd.id + ' ' + hasSee.id);
const talkT = C.sheet(plan('support', 'recruiter')).areas.flatMap((a) => a.topics).find((t) => C.talks(t.id) && t.concepts.length && W.Ask.more(t.id).see.length);
check('... but not on a topic about the interview itself, where these are questions', talkT && !/What you see/.test(R.topic(talkT, ctx(plan('support', 'recruiter'), 'full'), {})), talkT && talkT.id);

// ---------------------------------------------------------------- the controls and the filters
const controls = (f, open) => R.controls(R.context(AWS, V('60'), {}, f), open), sumOf = (v, f) => { const x = R.context(AWS, V(v), {}, f); return R.summary(x, R.areas(x)); };
html = controls({});
check('the controls have the three lengths, a box for words and three filters', ['15 min', '60 min', 'Full'].every((x) => html.includes('>' + x + '</button>')) && count(html, /<input type="search" data-q/g) === 1 && ['all', 'kind', 'sort'].every((k) => count(html, new RegExp('<select data-f="' + k + '"', 'g')) === 1), html.slice(0, 200));
check('... My plan and the most important first are chosen', /<option value="" selected>My plan<\/option>/.test(html) && /<option value="" selected>Important first<\/option>/.test(html) && /<option value="" selected>Everything<\/option>/.test(html));
check('... and the kinds that the owner asked for', ['Concepts', 'Commands', 'Facts', 'Comparisons', 'Charts'].every((x) => html.includes('>' + x + '</option>')));
check('the button says how many filters are on, and the filters stay open', /Filters<\/button>/.test(html) && /Filters \(3\)<\/button>/.test(controls({ kind: 'facts', sort: 'az', q: 'ttl' })) && /class="filters open"/.test(controls({}, true)) && !/class="filters open"/.test(html));
check('typed words come back as text, never as HTML', controls({ q: '"><b>x' }).includes('value="&quot;&gt;&lt;b&gt;x"'), controls({ q: '"><b>x' }).slice(300, 700));
const ttl = R.context(AWS, V('60'), {}, { q: 'ttl' });
check('typed words give the number of matches, and one button that clears them', new RegExp('^<p class="one-line sum">' + R.areas(ttl).reduce((n, a) => n + a.n, 0) + ' matches in \\d+ areas?\\. <button[^>]*data-clear').test(sumOf('60', { q: 'ttl' })), sumOf('60', { q: 'ttl' }));
check('... in Full they show the concepts with one line, not the topics', (() => { const h = R.list(R.context(AWS, V('full'), {}, { q: 'ttl' })); return /<li class="c" id="c-ttl">/.test(h) && h.includes('>' + D.lines.ttl + '</span>') && !/data-t="/.test(h); })());
check('nothing found: the page says so and offers all areas', /Nothing found/.test(sumOf('60', { q: 'zebra' })) && /data-wide/.test(sumOf('60', { q: 'zebra' })) && !/data-wide/.test(sumOf('60', { q: 'zebra', all: '1' })) && /data-clear/.test(sumOf('60', { q: 'zebra' })));
check('one kind: the count is of that kind', /^<p class="one-line sum">\d+ commands in \d+ areas\./.test(sumOf('60', { kind: 'commands' })) && /\d+ facts in/.test(sumOf('60', { kind: 'facts' })) && /\d+ comparisons in/.test(sumOf('60', { kind: 'pairs' })) && /\d+ charts in/.test(sumOf('60', { kind: 'charts' })), sumOf('60', { kind: 'charts' }));
check('the kind Charts draws the charts, each with the concept it belongs to', (() => { const x = R.context(AWS, V('60'), {}, { kind: 'charts' }), h = R.list(x); return count(h, /<div class="fig">/g) === R.areas(x).reduce((n, a) => n + a.n, 0) && count(h, /<svg/g) >= count(h, /<div class="fig">/g) && !/class="pt"|<table/.test(h); })());
check('the kind Comparisons shows only what a concept is not', (() => { const h = R.list(R.context(AWS, V('60'), {}, { kind: 'pairs' })); return /Not the same as UDP:/.test(h) && !/What it is:|How it works:|Example:|Facts to remember/.test(h); })());
check('A to Z has one list for each area, without headings of topics', (() => { const h = R.list(R.context(AWS, V('60'), {}, { sort: 'az' })); return !/class="topic"/.test(h) && count(h, /<li class="c"/g) === count(R.list(ctx(AWS, '60')), /<li class="c"/g); })());
// What every sheet explains is in tests/sheet-test.js. An area can be opened alone, so it explains its short forms alone.
['15', '60'].forEach((v) => { const short = unexplained(R.list(R.context(AWS, V(v), {}, { area: 'net' })), ['net']); check(v + ' min explains every short form', !short.length, short); });
html = R.list(R.context(AWS, V('60'), {}, { area: 'net' }));
odd = ['Application Load Balancer', 'Network Load Balancer', 'Amazon Elastic Compute Cloud', 'Amazon Simple Storage Service', 'access control list', 'Secure Shell', 'Media Access Control', 'Top-level domain'].filter((x) => count(html, new RegExp('\\(' + x + '\\)', 'g')) > 1);
check('... once, also when it stands in the text and in a table', !odd.length && /\(Amazon Elastic Compute Cloud\)/.test(html), odd);
html = R.single('tcp', ctx(AWS, 'full')).html;
check('Full: a concept has all of that, a chart, its checked texts, its commands and its faults', ['Not the same as UDP:', '<svg', 'How it breaks', 'How to check it', 'Closing a connection', 'Sources'].every((x) => html.includes(x) || (x === 'Closing a connection' && html.includes('close'))), ['Not the same as UDP:', '<svg', 'How it breaks', 'How to check it', 'Sources'].filter((x) => !html.includes(x)));
const FULL = ctx(AWS, 'full'), ALONE = Object.fromEntries(ALL.map((id) => [id, R.single(id, FULL)])), WHOLE = Object.fromEntries(ALL.map((id) => [id, ALONE[id].html]));
check('... under its name, with the long form of a short name beside it', ALONE.tcp.title === 'TCP' && ALONE.tcp.name === 'TCP <span class="fn">Transmission Control Protocol</span>' && ALONE['availability-zone'].name === 'Availability Zone <span class="fn">AZ</span>', [ALONE.tcp.title, ALONE.tcp.name, ALONE['availability-zone'].name]);
const beside = (id) => (ALONE[id].name.match(/<span class="fn">([^<]+)<\/span>/) || [])[1];
odd = ALL.filter((id) => beside(id) && !said(id, 'full').some((t) => t.includes('(' + beside(id) + ')')) && WHOLE[id].split('<div class="txt"')[0].includes('(' + beside(id) + ')'));
check('... and its lines do not explain that name a second time', !odd.length, odd);
odd = ALL.filter((id) => beside(id) && (said(id, 'full')[0] || '').includes('(' + beside(id) + ')'));
check('... nor does the name, when its first line gives the long form itself: "OSPF (Open Shortest Path First) is a routing protocol"', !odd.length, odd);
odd = ALL.filter((id) => C.card(id, '60').parts.flatMap((p) => p.pieces).some((x) => !WHOLE[id].includes('<span data-from="' + x.from + '">')));
check('... and every line of the 60 min version', !odd.length, odd);
check('... and one list of sources for the concept, each source once, with no numbers in the text', !/<sup/.test(html) && !/Key terms/.test(html) && count(html, /<ol class="srclist">/g) === 1 && (() => { const l = html.match(/<ol class="srclist">[\s\S]*<\/ol>/)[0].match(/href="[^"]+"/g); return new Set(l).size === l.length; })());
odd = ALL.filter((id) => />\s*(undefined|null|\[object Object\]|NaN)\s*</.test(WHOLE[id].replace(/<code[\s\S]*?<\/code>/g, '')));
check('no script leaves "undefined" or "null" on the page', !odd.length, odd);
// An opened concept is the whole text already, so nothing in it waits for another tap.
odd = ALL.filter((id) => /<details/.test(WHOLE[id]));
check('nothing in a concept has to be opened, and its sources stand under a heading', !odd.length && html.includes('<h5>Sources</h5>'), odd);
odd = area(FULL.sheet, 'net').topics.filter((t) => { const h = R.topic(t, FULL, {}), l = h.match(/<ol class="srclist">[\s\S]*?<\/ol>/g) || [], u = (l[0] || '').match(/href="[^"]+"/g) || []; return l.length !== 1 || new Set(u).size !== u.length || !u.length; }).map((t) => t.id);
check('... and a topic has one list of sources for all its concepts, each source once', !odd.length, odd);
// The same sentence twice on one sheet is a waste of the reader's time.
odd = ['15', '60'].flatMap((v) => { const seen = {}, a = area(C.sheet(AWS), 'net'), out = []; shown(a, v).forEach((id) => C.card(id, v).parts.forEach((p) => p.pieces.forEach((x) => { if (seen[x.from]) out.push(v + ' min: ' + x.from + ' in ' + seen[x.from] + ' and ' + id); seen[x.from] = id; }))); return out; });
check('no two concepts of a sheet say the same sentence', !odd.length, odd);
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
