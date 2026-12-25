// Writes the index of the search that stands on every page (site/search.js): site/data/search.js. It holds each question with its
// other wordings, the words of its key points and of its 30-second answer, the topics, the employers and job families, the words
// with the start of their meaning, the short questions, and the tasks. The questions come from site/ask.js, as the pages show them.
//
//   node tools/build-search.js               writes site/data/search.js
//   node tools/build-search.js --check       only says if the file is out of date
//   node tools/build-search.js "slow query"  prints what this search finds with the data of now, and writes nothing
//
// Run it after a change to questions, topics, words, tasks, employers or job families, and after a change to the two lists below.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site'), OUT = path.join(SITE, 'data', 'search.js');
const MEANING = 84, SAYS = 110; // how many letters of a word's meaning, and of the problem of a task, the index keeps

// Words that mean the same, with = between them, one group in each line. A search with one of them finds the others.
// Plural and singular are the same already, and so is a short form with the full name that it has in the list of words (ALB).
const SAME = `
k8s = kubernetes
lb = load balancer = elb = alb = nlb
tf = terraform
iac = infrastructure as code
cfn = cloudformation
pg = postgres = postgresql
mssql = sql server
db = database
502 = bad gateway
503 = service unavailable
504 = gateway timeout
500 = internal server error
404 = not found
403 = forbidden = access denied
401 = unauthorized
429 = too many requests = rate limit = rate limiter = throttling
5xx = server error
4xx = client error
url = website = web page = web address = web site
ssl = tls = https
cert = certificate
vm = virtual machine
ec2 = instance
sg = security group
nacl = network acl
subnet = cidr
osi = osi model = network layers
3 way handshake = three way handshake = tcp handshake
ssh = log in to a server
cdn = content delivery network = cloudfront
r53 = route 53 = route53
ddb = dynamodb
cw = cloudwatch
os = operating system
ram = memory
cpu = processor
ci cd = cicd = continuous integration
sso = single sign on = company login
login = log in = sign in = signin
mfa = 2fa = multi factor = two factor
auth = authentication
jwt = json web token
regex = regular expression
repo = repository
env = environment
config = configuration = settings
admin = administrator = administration
js = javascript
ts = typescript
py = python
ps = powershell
gcp = google cloud
aws = amazon web services
azure = microsoft cloud
ad = active directory
gpo = group policy
pc = computer = laptop
o11y = observability
monitoring = observability = alerts
p95 = p99 = percentile = 95th percentile
latency = slow = response time
sre = site reliability
tam = technical account manager
csm = customer success
se = sales engineer = solutions engineer
sa = solutions architect
fde = forward deployed
swe = sde = software engineer = software developer
pm = project manager = program manager
tpm = technical program manager
ba = business analyst
bi = business intelligence
llm = large language model = language model
genai = generative ai
ai = artificial intelligence
ml = machine learning
rag = retrieval augmented generation
prompt injection = jailbreak
etl = elt = data pipeline
dwh = data warehouse = warehouse
cte = common table expression
big o = time complexity = big o notation
ab test = a b test = split test = experiment
p value = significance
kpi = metric
excel = spreadsheet
vlookup = xlookup = lookup
pbi = power bi
sfdc = salesforce
sla = service level agreement
slo = service level objective
rca = root cause analysis = root cause = postmortem = post mortem
outage = incident = downtime
dr = disaster recovery
ha = high availability
poc = proof of concept = pilot
rfp = request for proposal
roi = return on investment = payback
evm = earned value
cpm = critical path
po = purchase order
qbr = quarterly business review
wbs = work breakdown structure
psu = power supply
ups = uninterruptible power supply
bmc = ipmi = idrac = ilo
hdd = hard drive = disk
pii = personal data
gtm = go to market
deploy = release = rollout
rollback = roll back
bug = defect
customer = client
tell me about a time = give me an example of a time = describe a situation
coworker = colleague = teammate = team member
drop = fell = decrease = decline = went down
angry = upset = mad = difficult = frustrated = rude
priority = prioritize = prioritization
conflict = disagreement = disagree
mistake = failure = fail
achievement = accomplishment = proud
reply = response
resume = cv
boss = manager
salary = pay = compensation = comp
negotiate = negotiation = counter offer = counteroffer
layoff = laid off = lay off
quit = leave = left
phone screen = phone interview = recruiter call = recruiter screen = hr call = hr screen = screening call = hr interview
final loop = onsite = final round = final interview = panel interview
oa = online assessment = online test
take home = takehome = homework
lp = leadership principles = amazon principles
visa = work authorization = sponsorship
mock call = role play = roleplay
`;

// What people type, and what it means: topics (salary = hire-pay) or questions (weakness = support#g-fail). Words such as "job",
// "work", "time" or "best" do not count here, so that "conflict" stands for "tell me about a time you had a conflict" too. A search
// that holds a phrase of two words or more, and other words, finds the same. The best topic or question stands first in its line.
const MEANT = `
tell me about yourself, introduce yourself, self introduction, introduction, elevator pitch, walk me through your resume, walk me through your background = hire#intro recruiter
why should we hire you, right person, good fit, stand out, what sets you apart, strengths = hire#strengths recruiter why
why this company, why us, why do you want to work here, why this role, why this job, why are you interested, motivation, what motivates you = why
what do you know about us, what do you know about our company, know about the company, company research = why support#y-product
where do you see yourself in 5 years, where do you see yourself in five years, five year plan, 5 year plan, career goals, long term goals = support#p-why
weakness, strengths and weaknesses, areas for improvement = support#g-fail
stress, stressful, work under pressure, handle pressure, deal with pressure, everything is urgent = support#u-queue
salary, salary expectations, expected salary, how much do you want to earn, pay range, current salary = hire-pay
do you have any questions for us, questions to ask, questions to ask the interviewer, questions for the interviewer = questions
gap in resume, employment gap, laid off, layoff, why did you leave, why are you leaving, leaving your job, leaving your last job, leaving your current job = hire-leaving
overqualified, career change, change of career = why
start date, when can you start, notice period, two weeks notice, background check, drug test, drug screen, reference check, references = hire-checks
thank you email, thank you note, thank you letter, follow up email, follow up after the interview, after the interview = questions
apply again, reapply, applied before, have you applied before, have you interviewed with us before, several applications = hire#again questions
hiring committee, team matching, team match, downlevel, downleveled, one level lower = hire#decide hire-checks
contingent on award, contingent upon award, contract award, letter of intent = hire#award hire-checks
pay zone, pay zones, location based pay, geographic pay, pay by location = hire#payzone hire-pay
self identification, voluntary self identification, veteran status, race and gender, demographic questions = hire#illegal hire-auth
online reference check, reference form, skillsurvey, crosschq = hire#checks hire-checks
situational judgment, situational judgement, situational judgment test, sjt, most and least likely = oa#sjt oa-self
ai literacy, ai literacy test, ai skills test = oa#aiskills oa-self
chakra, ai coding interview, ai interviewer task = oa#aitask oa#aiint oa-video oa-code
loom, loom video, demo video, video walkthrough, record a video = oa#thvideo takehome
lost connection during the test, connection lost during the test, wifi drops during the test, disconnected during the test = oa#station oa#hackerrank
which submission counts, best submission, last submission, resubmit, submit twice = oa#pace oa#codesignal oa#hackerrank
hidden text, hidden message, white text, message for ai agents = oa#airules oa-ai
project presentation, technical presentation, present your work, present your own work, slides about your work = se#present project
data center tour, tour of the data center, data center visit, visit the data center = dct-hire rounds-dc
in person interview, interview in person, onsite interview, on site interview, office interview, whiteboard interview, what to wear, dress code, what to bring, travel expenses = hire#inperson interview-day
id check, photo id, show my id, show your id, identity check, identity verification, camera on, blurred background, wave your hand = hire#idcheck interview-day
ai session, session log, ai transcript, prompt log, show your setup, ai fluency = coding#aisession code-ai
relocate, relocation, willing to relocate, willing to travel, commute = hire#intro
second interview, second round, hiring manager interview, hiring manager call = why project
contract to hire, corp to corp, w2, c2c, 1099, staffing agency = hire-agency
star method, behavioral, behavioral questions, behavioural, teamwork, team player, tight deadline, meet a deadline, missed a deadline = stories
conflict, conflict with a coworker, conflict with your manager, difficult coworker, disagree with your manager = hire#conflict hire#disagree stories
failure, failed, mistake, you were wrong = stories support#y-reflect
attention to detail, found an error, found a mistake = se#stories
ambiguity, ambiguous, unclear requirements, vague requirements = vague se#p-story
leadership, led a project, lead a team, project you led = se#manager lp
learn something new, learn a new technology, learn quickly, keep learning, keep your skills up to date = support#g-how
communication, communication skills, explain technical to non technical people, explain a technical topic, explain it simply, plain language = explain
customer service, customer support, difficult situation with a customer = reply se#stories
troubleshooting, troubleshoot, troubleshooting steps, debug a problem, problem solving = method
case interview, case study, business case = bizcase
type a url, enter a url, type google.com, what happens when you type a url = open
slow website, website is slow, slow page, slow site, slow web page, page load time = web#web-perf network#curl design#cache devops#p-live
502, 503, 504, 5xx, bad gateway, gateway timeout = network#5xx network#http
s3, s3 bucket, object storage = web#aws-storage
networking, network, cisco, ccna, ccnp = open ip tcp net-tools
sql join, sql joins, join, joins, join types, inner join, left join, outer join = db#joins coding#fanout dai-sql
window function, window functions, row number, running total = db#window dai-sql
big o, big o notation, time complexity, space complexity = web#code-cs coding#slowcode
agent, ai agent, agentic, tool calling = agents
recommendation system, recommendation systems, recommender, recommenders, recommender system, recommender systems, recsys, personalization, feed ranking = aieng#d-recsys ml-rank
ranking, ranking model, learning to rank = aieng#d-rank ml-rank
two tower, two towers, two tower model, candidate generation = aieng#d-towers ml-rank
ml system design, machine learning system design, machine learning system, content moderation, harmful posts = design#mlsystem ml-live
serve a model, model serving, model inference, inference latency = aieng#d-serve ml-live
offline online, offline vs online, offline and online metrics, offline metrics, online metrics = aieng#e-nolift ml-live
distributed training, multi gpu, multi gpu training, ddp, fsdp = aieng#b-gpus ml-train
feature engineering, missing values, one hot encoding, impute = aieng#c-model ml-basics
amazon, amazon interview, amazon loop, bar raiser = lp
linux = boot disk load
ssl, tls, https, certificate, ssl certificate, certificate expired, expired certificate, certificate error, certificate warning = tls
ec2, ec2 instance = aws-core compute linux-in
snowflake = warehouse
ups, uninterruptible power supply, generator, backup generator, chiller, chilled water, cooling tower, hvac = dc-plant dc-power
pdu = dc-power
fire suppression, fire alarm, sprinkler, sprinklers = dco-fire
trip unit, trip units, trip settings, lsig, gfci, gfi, selective coordination, coordination study, tripped breaker = dco-breaker
category strategy, category strategies, category management, sourcing strategy, sourcing strategies, kraljic, kraljic matrix = dcc-category
cost savings, cost saving, cost avoidance, hard savings, soft savings, cost reduction, measure savings, save money = dcc-savings
spend analysis, spend analytics, spend data, spend cube, maverick spend, tail spend, annual spend = dcc-spend
should cost, should-cost, cost model, cost modeling, cost breakdown, clean sheet costing = dcc-should
old stock, excess stock, excess inventory, obsolete inventory, obsolete stock, dead stock, carrying cost, holding cost, overstock = dcc-excess
cross connect, cross connects, cross-connect, remote hands, smart hands, letter of authorization, loa = dct-request dc-capacity
rma, return a part, return merchandise authorization, failed part = dct-request gi-sh-track
vlan, vlans, virtual lan, trunk port, access port = dct-vlan network#switch
console port, console cable, console server, connect to a switch, spine leaf, spine and leaf, leaf spine, err disabled = dct-switch
pxe, pxe boot, network boot, kickstart, autoinstall, install an operating system, os install, os installation, install linux = dct-pxe
spare part, spare parts, shipping and receiving, receiving, shock label, pallet = dct-parts dcc-supply
decommission, decommissioning, decom, out of service, scream test = dct-decom
shift, shifts, shift work, night shift, nights, weekends, on call, handover, shift handover = dct-shift
dark fiber, lit service, lit fiber, ds1, ds3, t1 line = dct-fiber
sop, mop, eop, method of procedure, standard operating procedure, emergency operating procedure = dct-safe
single line diagram, one line diagram, delta and wye, delta wye, wye = dcc-power
loss of cooling, cooling fails, cooling failure = dco-chill
exchange rate, exchange rates, currency risk, forward contract = dcc-negotiate
master schedule, master production schedule, mps, incoming inspection, bad delivery = dcc-mrp
price analysis, cost analysis, simplified acquisition = dcc-proc
functional requirement, functional requirements, non-functional requirement, non-functional requirements, nfr, functional specification, functional spec, frd = analytics#ba-reqs
gap analysis, fit gap, fit gap analysis = analytics#ba-process
pi planning, art sync, release train, safe agile, velocity, burndown, burndown chart, sprint is slipping = pm-delivery
steering committee, steering group, steerco, status report = pm-stakeholders
reseller, resellers, channel partner, co-sell, co-selling = se#partner
saas or iaas, iaas or saas, iaas saas = se#sales
trunk based, trunk-based development, branching strategy, git flow, gitflow = devops#pipe
promql, grafana, grafana dashboard = devops#mlt
materialized view, materialized views, database view = db#indexes
stored procedure, stored procedures, database trigger, sql trigger, sql triggers = db#acid
backup table, copy a table = db#ddl
masking policy, data masking, row access policy, row level security = dataeng#sfchange
etl or elt, etl vs elt, elt = dataeng#lakehouse ipaas
mixture of experts, moe, reward hacking = aieng#b-lab
alarm flood, alarm handling, alarm management, alarm response, nuisance alarm, nuisance alarms = dco-alarm
group by, having, group by having = coding#having bi#sql
two sum = coding#hashmap
pod crash, pod crashes, crashing pod, crashloopbackoff, crash loop, pod keeps restarting = devops#crash
rate limit, rate limiter, rate limiting, throttling = design#ratelimits coding#ratelimit
pagination, paging, next page = coding#api api
xss, csrf, cross site scripting = websec
gantt, gantt chart, project schedule = plan
cac, ltv, mrr, arr, nrr, net revenue retention, saas metrics = metrics
evaluation, evals, llm evaluation = aieval
claude, chatgpt, copilot, cursor, ai coding tools = ai-tools
on call, oncall, pager = incident
vendor, vendors, vendor management = vendors
help desk, service desk, ticketing system, servicenow = it-desk
roleplay, role play, mock call = roleplay
website is down, site is down, app is down = method
password reset, forgot password, forgot my password, locked out, account locked, reset a password = it-desk signin
stakeholder management, difficult stakeholder = pm-people
counter offer, counteroffer, negotiate an offer, negotiate salary, salary negotiation, job offer, two offers, compare offers = hire-offer
work alone, work independently, alone or in a team = stories
irate customer, difficult customer, unhappy customer = angry
too expensive, price objection, competitor is cheaper = objections
metric drop, metric dropped, revenue dropped, sales dropped, conversion dropped, why did the metric change = bizcase
outage, production is down, major incident, when do you escalate = incident
ci/cd, cicd, build pipeline, deployment pipeline = pipeline ci
least privilege, principle of least privilege, permissions policy = iam
java, golang, c++, c#, rust, scala, ruby, php, programming language, new language = langs
prioritize, prioritization, multiple priorities, competing priorities, time management, manage your time, too much to do = pm-people
system design, system design interview, system design round, architecture question = design-how
biggest achievement, greatest accomplishment, project you are proud of = project
`;

const lines = (s) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const split = (s) => String(s || '').split(/\s+/).filter(Boolean);
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' };
// Text without tags, sources and marks.
function plain(s) {
  return String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/&(\w+|#\d+);/g, (m, x) => (x[0] === '#' ? String.fromCharCode(Number(x.slice(1))) : NAMED[x] || ' '))
    .replace(/\s*\[\[[^\]]*\]\]/g, '').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim();
}
// The first sentence, or as many whole words as fit.
function cut(s, n) {
  s = plain(s);
  const dot = s.search(/[.!?] [A-Z]/);
  if (dot > 0) s = s.slice(0, dot + 1);
  return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 3)).replace(/[ ,;:(]+$/, '') + '...';
}

// ------------------------------------------------------------ the site's data, as a page has it
function open() {
  const node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {}, insertBefore() {}, removeChild() {} });
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {}, location: { protocol: 'file:', search: '?role=all', pathname: '/', hash: '', href: '' },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), w, { filename: f });
  w.termFile = {};
  ['data/files.js', 'common.js'].forEach(w.run);
  ['base', 'map', 'plan', 'interview', 'scenarios', 'guide', 'terms'].forEach((k) => (w.DATA_FILES[k] || []).forEach((f) => {
    if (f === 'data/search.js') return;
    w.run(f);
    if (k === 'terms') (w.GLOSSARY || []).forEach((g) => { w.termFile[g.id] = w.termFile[g.id] || f; });
  }));
  if (!w.ASKED && fs.existsSync(path.join(SITE, 'data/asked.js'))) w.run('data/asked.js');
  w.GLOSSARY_ALL = w.GLOSSARY;
  ['map.js', 'plan.js', 'learn/review.js', 'sections.js', 'interview.js', 'ask.js', 'search.js'].forEach(w.run);
  return w;
}

// ------------------------------------------------------------ the index
function build(w) {
  w = w || open();
  const S = w.SiteSearch, A = w.Ask, out = {}, topicAt = {}, topics = [], groups = [];
  w.SUBJECTS.forEach((g) => { groups.push(plain(g.name)); g.list.forEach((s) => { topicAt[s.id] = topics.length; topics.push({ id: s.id, name: plain(s.name), group: groups.length - 1 }); }); });

  // The questions, by topic, and which words stand where. A word that the question holds already is not repeated further down.
  const questions = [], seen = {}, deep = [{}, {}, {}];
  topics.forEach((t) => { const x = A.topic(t.id); x.core.concat(x.extra).forEach((r) => { if (!seen[r] && A.topicOf(r) === t.id) { seen[r] = true; questions.push(A.q(r, null)); } }); });
  // The question of a part that was merged finds the part that it went to (data/moved.js).
  const asked = (w.MOVED || {}).also || {};
  questions.forEach((q) => { const have = new Set([plain(q.ask).toLowerCase()]); q.also = (q.also || []).concat(asked[q.ref] || []).filter((x) => { const k = plain(x).toLowerCase(); return !have.has(k) && have.add(k); }); });
  questions.forEach((q, i) => {
    const have = new Set(S.stems([q.ask].concat(q.also || []).join(' ')));
    [q.title, q.points.concat(q.next.map((x) => x.q)).join(' '), q.short].forEach((text, level) => {
      new Set(S.stems(plain(text))).forEach((x) => { if (have.has(x)) return; have.add(x); (deep[level][x] = deep[level][x] || []).push(i); });
    });
  });
  const pack = (list) => { let last = -1, s = ''; list.forEach((n) => { s += S.pack(n - last - 1); last = n; }); return s; };
  // A word that stands in a fourth of all answers says nothing about any of them.
  ['deepTitle', 'deepPoint', 'deepShort'].forEach((k, level) => {
    out[k] = Object.keys(deep[level]).sort().filter((x) => deep[level][x].length < questions.length / 4).map((x) => x + ' ' + pack(deep[level][x]));
  });

  // What people type. A question that moved has its new name, and a name that does not exist any more is left out with a note.
  const lost = [], meant = lines(MEANT).map((l) => {
    const p = l.split(' = ');
    return [p[0], split(p[1]).map((id) => (id in topicAt ? id : A.moved(id))).filter((id) => id in topicAt || seen[id] || (lost.push(id), false)).join(' ')];
  });
  if (lost.length) console.error('Note: MEANT in tools/build-search.js names what does not exist: ' + lost.join(', '));

  // The short questions and the rows "if you see this" that have a topic.
  const more = [], I = w.INTERVIEW;
  Object.keys(I).forEach((g) => [['short', I[g].practice], ['see', I[g].symptoms]].forEach(([kind, list]) => (list || []).forEach((x) => {
    const at = split([].concat(x.at || []).join(' '))[0], text = plain(x.q || x.see);
    if (x.same || !(at in topicAt) || !text) return;
    more.push([kind, topicAt[at], text, kind === 'see' ? cut(x.check, SAYS) : '']);
  })));

  // The tasks: the cases of the guides, and the ones of data/scen with the topic that they belong to.
  const tasks = [], taskTopic = {};
  topics.forEach((t) => { A.topic(t.id).cases.forEach((ref) => {
    const k = A['case'](ref), g = ref.split('#'), x = I[g[0]].scenarios.find((s) => s.id === g[1]);
    if (x && !tasks.some((y) => y[0] === ref)) tasks.push([ref, topicAt[t.id], k.kind === 'write' ? 'self' : k.kind, plain(x.title), cut(x.says, SAYS)]);
  }); split((w.PICKS[t.id] || {}).ex).forEach((id) => { taskTopic[id] = taskTopic[id] || t.id; }); });
  w.SCEN.forEach((x) => { if (taskTopic[x.id]) tasks.push([x.id, topicAt[taskTopic[x.id]], x.type, plain(x.title), '']); });

  // The words, with the topic whose page shows them.
  const files = [], wordTopic = {};
  topics.forEach((t) => split((w.PICKS[t.id] || {}).term).forEach((id) => { wordTopic[id] = wordTopic[id] || t.id; }));
  const words = w.GLOSSARY.map((g) => {
    const f = path.basename(w.termFile[g.id], '.js'), term = plain(g.term), full = plain(g.full);
    if (files.indexOf(f) < 0) files.push(f);
    // The words of its other forms that the name does not hold, and no id where the name gives it.
    const have = new Set(S.stems(term + ' ' + full)), also = [];
    (g.match || []).forEach((m) => S.words(plain(m)).forEach((x) => { const y = S.stem(x); if (S.stems(x).length && !have.has(y)) { have.add(y); also.push(S.stem(y) === y ? y : x); } }));
    return [S.slug(term) === g.id ? '' : g.id, term, full === term ? '' : full, also.join(' '), g.id in wordTopic ? topicAt[wordTopic[g.id]] : '', files.indexOf(f), cut(g.short, MEANING)];
  });

  // Texts that hold many of the same words get shorter: the most useful words become one letter each (encode).
  const also = questions.map((q, i) => [i].concat((q.also || []).map(plain))).filter((x) => x.length > 1);
  const texts = [topics.map((t) => t.name), questions.map((q) => q.ask), [].concat(...also.map((x) => x.slice(1))), more.map((x) => x[2]), more.map((x) => x[3]), words.map((x) => x[1]), words.map((x) => x[2]), words.map((x) => x[6]), tasks.map((x) => x[3]), tasks.map((x) => x[4])];
  const D = dictionary([].concat(...texts)), code = D.code;
  out.dict = [D.list.join('|')];
  out.same = lines(SAME).map((l) => l.split(/ = /).join('|'));
  out.rounds = w.PLANS.kinds.map((k) => k.id + '\t' + k.name);
  out.groups = groups;
  out.files = [files.join(' ')];
  out.meant = meant.map((x) => x.join('\t'));
  out.topics = topics.map((t) => [t.id, code(t.name), t.group].join('\t'));
  out.questions = questions.map((q) => [q.ref, topicAt[q.topic], q.n ? q.n + ',' + q.freq : '', code(q.ask)].join('\t'));
  out.also = also.map((x) => [x[0]].concat(x.slice(1).map(code)).join('\t'));
  out.more = more.map((x) => [x[0], x[1], code(x[2]), code(x[3])].join('\t').trimEnd());
  out.jobs = w.PATHS.jobs.map((j) => [j.id, j.name, j.short, j.also.join(', '), j.role, j.match].join('\t'));
  out.cards = w.CARDS.map((c) => [c.id, c.employer, c.title, c.job].join('\t'));
  out.tasks = tasks.map((x) => [x[0], x[1], x[2], code(x[3]), code(x[4])].join('\t').trimEnd());
  out.words = words.map((x) => [x[0], code(x[1]), code(x[2]), x[3], x[4], x[5], code(x[6])].join('\t'));
  const lit = (l) => '`' + l.join('\n').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
  const ORDER = ['dict', 'same', 'rounds', 'groups', 'files', 'meant', 'topics', 'questions', 'also', 'deepTitle', 'deepPoint', 'deepShort', 'more', 'jobs', 'cards', 'tasks', 'words'];
  return { w, out, lost, text: '// Written by tools/build-search.js from the data of the site. Do not edit by hand.\nwindow.SEARCH = {\n' + ORDER.map((k) => k + ': ' + lit(out[k])).join(',\n') + '\n};\n' };
}
// The letters \u00c0 to \u058f stand for the words that save the most space. The ones that change the letter before them are left
// out, and an own letter of a text from this range, such as an e with an accent, is an entry of its own.
function dictionary(texts) {
  const all = texts.join('\n'), free = [], count = {}, own = [...new Set(all.match(/[\u00c0-\u058f]/g) || [])].sort();
  for (let c = 0xc0; c < 0x590; c++) if (!(c >= 0x300 && c < 0x370) && !(c >= 0x483 && c < 0x48a)) free.push(c);
  (all.match(/ ?[A-Za-z][A-Za-z'-]*|\.\.\./g) || []).forEach((x) => { count[x] = (count[x] || 0) + 1; });
  const size = (x) => Buffer.byteLength(x), gain = (x) => count[x] * (size(x) - 2) - size(x) - 1;
  const best = Object.keys(count).filter((x) => gain(x) > 0).sort((a, b) => gain(b) - gain(a) || (a < b ? -1 : 1)).slice(0, free.length - own.length);
  const list = [], at = {};
  own.concat(best).forEach((x, i) => { list[free[i] - 0xc0] = x; at[x] = String.fromCharCode(free[i]); });
  for (let i = 0; i < list.length; i++) list[i] = list[i] || '';
  const code = (s) => s.replace(/ ?[A-Za-z][A-Za-z'-]*|\.\.\.|[\u00c0-\u058f]/g, (x) => at[x] || (x[0] === ' ' && at[x.slice(1)] ? ' ' + at[x.slice(1)] : x));
  return { list, code };
}

function main() {
  const arg = process.argv[2], old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '', b = build();
  if (arg === '--check') {
    if (old === b.text) return console.log('site/data/search.js is up to date.');
    console.log('site/data/search.js is out of date. Run: node tools/build-search.js');
    process.exitCode = 1;
    return;
  }
  if (arg && arg !== '--sizes') {
    vm.runInContext(b.text, b.w);
    const r = b.w.SiteSearch.find(arg, {});
    r.groups.forEach((g) => { console.log('\n' + g.name + ' (' + g.total + ')'); g.list.forEach((x) => console.log('  ' + x.title + (x.line ? '\n      ' + x.line : '') + '\n      ' + x.href)); });
    if (!r.groups.length) console.log('Nothing found. The nearest topics: ' + r.near.map((x) => x.title).join('; '));
    return;
  }
  if (old !== b.text) fs.writeFileSync(OUT, b.text);
  console.log((old === b.text ? 'No change in' : 'Wrote') + ' site/data/search.js: ' + Math.round(Buffer.byteLength(b.text) / 1000) + ' KB');
  if (arg === '--sizes') Object.keys(b.out).forEach((k) => console.log('  ' + k + ': ' + b.out[k].length + ' lines, ' + Math.round(Buffer.byteLength(b.out[k].join('\n')) / 1000) + ' KB'));
}
module.exports = { open, build };
if (require.main === module) main();
