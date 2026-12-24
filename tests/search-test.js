// Tests the search on every page (site/search.js), its index (tools/build-search.js, site/data/search.js), and the menu (nav() in
// site/common.js). No browser: the scripts run here with the site's own data and a stand-in for the page.
// Run from the repository root: node tests/search-test.js            all tests
//                               node tests/search-test.js "slow sql"  the first rows of this search, with their keys
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site'), { open, build } = require('../tools/build-search.js');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}

// What people type before an interview, and the best answers. One of them must be among the first 3 rows of the results.
//   dns         the topic, or a question of it        job:pm     a job family
//   network#ip  this question                         card:kin   an employer, by the start of its name
//   word:p95    a word                                task:sup-w-01
const SEARCHES = [
  ['dns', 'dns'], ['what happens when you type a url', 'open net-short'], ['kuberntes', 'k8s'], ['slow query', 'db-slow'], ['angry customer', 'angry'],
  ['tell me about yourself', 'hire-intro'], ['stakeholder', 'pm-people'], ['window functions', 'db#window dai-sql'], ['why do you want to work here', 'why'],
  ['aws-support', 'job:aws-support'], ['databento', 'card:databento'], ['rag', 'rag'], ['p95', 'word:p99'], ['salary', 'hire-pay offer'],
  ['sql joins', 'db#joins coding#fanout ana-sql word:sql-join'], ['502', 'network#5xx sup-dep-elb'], ['load balancer', 'lb'], ['terraform state', 'devops#state sup-dep-terraform'],
  ['conflict with a coworker', 'stories'], ['revenue dropped', 'bizcase'], ['a/b test', 'stats'], ['p value', 'stats-basics word:p-value'], ['earned value', 'pm-budget'],
  ['critical path', 'plan'], ['docker image too big', 'docker'], ['crashloopbackoff', 'devops#crash'], ['disk full', 'disk'], ['cannot ssh', 'linux-in'], ['subnet mask', 'network#cidr word:subnet-mask'],
  ['tcp vs udp', 'network#tcpudp'], ['certificate expired', 'tls'], ['cors', 'web#web-cors browser'], ['idempotent', 'design#idempotency dataeng#daily'], ['s3 access denied', 'iam'],
  ['lambda timeout', 'lambda'], ['deadlock', 'db#deadlock'], ['replication lag', 'db#lag'], ['star schema', 'model model-worked'], ['slowly changing dimension', 'bi#scd dataeng#scd2'],
  ['dbt incremental', 'dbt'], ['dax', 'powerbi'], ['vlookup', 'excel'], ['prompt injection', 'aieng#a-secure'], ['why are you leaving your job', 'hire-leaving'], ['overqualified', 'hire-fit'],
  ['questions to ask the interviewer', 'questions'], ['capacity planning', 'dc-capacity'], ['pue', 'dcc-cooling word:pue'], ['raid', 'dct-stor word:raid'], ['outage', 'incident'], ['postmortem', 'postmortem'],
  ['demo', 'demo'], ['discovery call', 'discovery'], ['too expensive', 'objections'], ['data engineer', 'job:data-eng'], ['technical account manager', 'job:implementation'], ['negotiate offer', 'hire-offer'],
  ['take home', 'takehome takehome-data'], ['url shortener', 'devops#sre-shortener'], ['leadership principles', 'lp'], ['load average', 'load'], ['connection refused', 'task:network#nsc-5 network#handshake db-connect'],
  ['undo git commit', 'git'], ['snowflake', 'warehouse snowflake-more'], ['churn', 'metrics word:churn'], ['mandarin', 'hire-mandarin'],
  // What nearly every interview asks.
  ['why should we hire you', 'hire-intro hire-manager'], ['where do you see yourself in 5 years', 'why'], ['what is your greatest weakness', 'support#g-fail'], ['strengths and weaknesses', 'support#g-fail'],
  ['why are you leaving your current job', 'hire-leaving'], ['how do you handle stress', 'support#u-queue'], ['tell me about a time you made a mistake', 'stories'], ['tell me about a time you failed', 'stories'],
  ['tell me about a time you had a conflict with a coworker', 'stories'], ['a project you are proud of', 'project'], ['when can you start', 'hire-checks'], ['background check', 'hire-checks'], ['thank you email', 'hire-follow'],
  ['counter offer', 'hire-offer'], ['learn a new technology', 'support#g-how'], ['time management', 'pm-intake'], ['attention to detail', 'ana-behav'], ['second interview', 'hire-manager'], ['phone interview', 'recruiter'],
  ['what do you know about our company', 'why'], ['troubleshooting', 'method'], ['explain a technical topic to a customer', 'explain'], ['system design interview', 'design-how'],
  // Words of the work, and typing mistakes.
  ['oauth', 'signin word:oauth'], ['sql injection', 'websec'], ['cold start', 'lambda'], ['readiness probe', 'k8s k8s-bad'], ['blue green', 'release deploy'], ['terraform drift', 'terraform'], ['scope creep', 'word:scope-creep pm-risk plan'], ['change order', 'changes'],
  ['active directory', 'windows it-desk'], ['password reset', 'it-desk signin'], ['cohort retention', 'time-to-event metrics sql'], ['hallucination', 'rag aieval word:hallucination'], ['terrafrom', 'terraform'], ['salery', 'hire-pay'], ['permision denied', 'process iam'], ['loadbalancer', 'lb']
];
// Two ways to say the same thing find the same thing first.
const SAME = [['k8s', 'kubernetes'], ['lb', 'load balancer'], ['tf', 'terraform'], ['pg', 'postgres'], ['502', 'bad gateway'], ['sql join', 'sql joins'], ['data center', 'data centers'], ['cicd', 'ci/cd'], ['Terraform', 'teraform'], ['dns record', 'record dns'], ['datacenter', 'data center'], ['front end', 'frontend'], ['dynamo db', 'dynamodb']];

function tidy(s) { return String(s).toLowerCase(); }
function keys(r) { return r.kind === 'jobs' ? (r.card ? ['card:' + tidy(r.title)] : ['job:' + r.job]) : r.kind === 'words' ? ['word:' + r.word] : r.kind === 'tasks' ? ['task:' + r.task] : r.kind === 'topics' ? [r.topic] : [r.ref || '', r.topic]; }
function hits(r, want) { return want.split(' ').some((w) => keys(r).some((k) => (/^card:/.test(w) ? k.indexOf(w) === 0 : k === w))); }
function rows(found) { return [].concat(...found.groups.map((g) => g.list)); }

const W = open(), b = build(W), P = W.Prep, S = W.SiteSearch;
const disk = fs.readFileSync(path.join(SITE, 'data/search.js'), 'utf8');
vm.runInContext(b.text, W);

if (process.argv[2]) {
  const r = S.find(process.argv[2], {});
  r.groups.forEach((g) => { console.log(g.name + ' (' + g.total + ')'); g.list.forEach((x) => console.log('  ' + x.title + '\n      ' + keys(x).join(' ') + (x.line ? '   ' + x.line : ''))); });
  if (!r.groups.length) console.log('Nothing found. Nearest: ' + r.near.map((x) => x.title).join('; '));
  process.exit(0);
}

// ---------------------------------------------------------------- the index
check('data/search.js is up to date (node tools/build-search.js)', disk === b.text);
check('what people type (MEANT) names only topics and questions that exist', !b.lost.length, b.lost.join(', '));
check('the index has at most 700 KB', Buffer.byteLength(disk) <= 700000, Math.round(Buffer.byteLength(disk) / 1000) + ' KB');
{
  const s = { window: {} };
  vm.createContext(s);
  vm.runInContext(disk, s);
  check('the index has every topic, employer, job family and word', s.window.SEARCH.topics.split('\n').length === [].concat(...W.SUBJECTS.map((g) => g.list)).length && s.window.SEARCH.cards.split('\n').length === W.CARDS.length &&
    s.window.SEARCH.jobs.split('\n').length === W.PATHS.jobs.length && s.window.SEARCH.words.split('\n').length === W.GLOSSARY.length);
}

// ---------------------------------------------------------------- what the searches find
{
  const missed = [], times = [];
  S.find('warm up', {});
  SEARCHES.forEach(([text, want]) => {
    const t = process.hrtime.bigint(), r = S.find(text, {});
    times.push(Number(process.hrtime.bigint() - t) / 1e6);
    if (!rows(r).slice(0, 3).some((x) => hits(x, want))) missed.push(text);
  });
  times.sort((x, y) => x - y);
  check(SEARCHES.length - missed.length + ' of ' + SEARCHES.length + ' searches have the best answer among the first 3 rows (at least 95 percent)', missed.length <= SEARCHES.length * 0.05, missed.join(', '));
  if (missed.length) console.log('      not among the first 3: ' + missed.join(', '));
  check('a search takes less than 50 ms', times[Math.floor(times.length * 0.9)] < 50, times[Math.floor(times.length * 0.9)].toFixed(1) + ' ms');
  const typed = [];
  SEARCHES.slice(0, 20).forEach(([text]) => { for (let i = 2; i <= text.length; i++) { const r = S.find(text.slice(0, i), {}); if (!r.groups.length && !r.near.length) typed.push(text.slice(0, i)); } });
  check('there are results, or the nearest topics, after every letter', !typed.length, typed.slice(0, 5).join(', '));
}
SAME.forEach(([x, y]) => {
  const a = S.find(x, {}), c = S.find(y, {}), first = (r) => (r.groups[0] || { kind: '', list: [] }).list.slice(0, 3).map((z) => z.id);
  check('"' + x + '" finds what "' + y + '" finds', first(a).length && first(c).some((id) => first(a).indexOf(id) >= 0), first(a).join(' ') + ' / ' + first(c).join(' '));
});
{
  const none = S.find('qwxzyv', {}), few = S.find('dns', { kinds: ['topics'] }), all = S.find('customer', { full: 'questions' }), some = S.find('customer', {});
  const apart = S.find('java deadlock', {}), word = S.find('scope creep', {}), long = S.find('why are you leaving your current job after only one year', {}), also = rows(S.find('where do you want to be in five years', {}))[0] || {};
  check('words that no text holds together still find something', apart.groups.length > 0 && rows(apart).length > 2);
  check('a search that finds only a word brings its topic too', word.groups.some((g) => g.kind === 'topics' || g.kind === 'questions'), word.groups.map((g) => g.kind).join(', '));
  check('a longer search that holds a known phrase finds the same', rows(long)[0].topic === 'hire-leaving', rows(long)[0].topic);
  check('a question that was found by another wording says so', /five years/.test(also.also || ''), also.title);
  check('a search without a result offers the 3 nearest topics', !none.groups.length && none.near.length === 3 && none.near.every((r) => r.kind === 'topics' && r.href));
  check('kinds limits the groups', few.groups.length === 1 && few.groups[0].kind === 'topics' && few.groups[0].list[0].topic === 'dns');
  check('at most 6 rows in a group, and all of them with full', some.groups.every((g) => g.list.length <= 6) && all.groups.find((g) => g.kind === 'questions').list.length > 6);
}

// ---------------------------------------------------------------- where the results lead
{
  const bad = [], seen = {}, twice = [];
  SEARCHES.forEach(([text]) => S.find(text, {}).groups.forEach((g) => { const l = g.list.map((r) => tidy(r.title) + (g.kind === 'questions' ? '' : r.line)); if (g.kind !== 'jobs' && new Set(l).size < l.length) twice.push(text + ' (' + g.name + ')'); }));
  check('no two rows of a group look the same', !twice.length, twice.join(', '));
  SEARCHES.forEach(([text]) => rows(S.find(text, {})).forEach((r) => {
    const page = r.href.split(/[?#]/)[0], q = new URLSearchParams((r.href.split('?')[1] || '').split('#')[0]);
    seen[r.kind] = true;
    const ok = r.kind === 'questions' ? page === 'learn.html' && W.StudyMap.subject(q.get('topic')) && (r.more || W.Ask.topicOf(q.get('q')) === q.get('topic')) : r.kind === 'topics' ? page === 'learn.html' && W.StudyMap.subject(q.get('topic'))
      : r.kind === 'jobs' ? page === 'plan.html' && (q.get('card') ? W.StudyPlan.card(q.get('card')) : W.StudyMap.job(q.get('job'))) && W.StudyPlan.kind(q.get('kind')) && W.StudyPlan.time(q.get('time'))
      : r.kind === 'words' ? page === 'terms.html' && W.GLOSSARY.some((g) => g.id === r.word) : page === 'case.html' ? W.Ask['case'](q.get('id')) : W.SCEN.some((x) => x.id === q.get('ids'));
    if (!ok || !r.title || /undefined|\[object|`|\*\*|<\w|[.?!]\./.test((r.title + ' ' + r.line + ' ' + (r.also || '')).replace(/\.\.\./g, ''))) bad.push(r.kind + ' ' + r.id + ' ' + r.href);
  }));
  check('every result has a title, and leads to a page that knows it', !bad.length, bad.slice(0, 4).join(' | '));
  check('the searches bring results of all 5 kinds', Object.keys(seen).length === 5, Object.keys(seen).join(', '));
  check('no em dash, no old word on the results', !Object.values(S.KINDS).some((k) => /subject|guide|exercise|scenario|section/i.test(k.join(' '))));
}

// ---------------------------------------------------------------- the menu
{
  let html = '';
  const header = { className: '', set innerHTML(h) { html = h; }, get innerHTML() { return html; }, querySelector: () => null, setAttribute() {}, style: {} };
  const make = W.document.createElement;
  W.document.createElement = (tag) => (tag === 'header' ? header : make(tag));
  const at = (page, search, state) => {
    if (search) new URLSearchParams(search).forEach((v, k) => P.params.set(k, v));
    P.save(Object.assign({}, P.load(), { planPick: state || null }));
    P.nav(page);
    if (search) new URLSearchParams(search).forEach((v, k) => P.params.delete(k));
    return { links: [...html.matchAll(/<a href="([^"]*)"([^>]*)>([^<]*)<\/a>/g)].map((m) => ({ to: m[1].replace(/&amp;/g, '&'), on: /aria-current/.test(m[2]), page: /"page"/.test(m[2]), name: m[3] })), html };
  };
  const box = {};
  W.localStorage.getItem = (k) => (k in box ? box[k] : null); W.localStorage.setItem = (k, v) => { box[k] = String(v); };
  const none = at('topics.html'), last = at('topics.html', '', { job: 'devops', card: '', kind: 'tech', time: '4h' });
  check('the menu: My plan, Questions, Practice, My stories, and the search', none.links.map((l) => l.name).join(', ') === 'My plan, Questions, Practice, My stories' && /class="ss-in"/.test(html) && /class="ss-open"/.test(html), none.links.map((l) => l.name).join(', '));
  check('no role in the menu', !/chip|rolechip|Role/.test(html));
  check('My plan opens the start page without a plan, and the last plan with one', none.links[0].to.indexOf(P.START) === 0 && /^plan\.html\?job=devops&kind=tech&time=4h/.test(last.links[0].to), none.links[0].to + ' | ' + last.links[0].to);
  const on = (r) => r.links.filter((l) => l.on).map((l) => l.name).join(', ');
  check('the current page is marked', on(none) === 'Questions' && none.links[1].page);
  [['learn.html', 'topic=dns', 'Questions'], ['learn.html', 'set=2&job=devops&kind=tech&time=1d', 'My plan'], ['plan.html', 'job=devops&kind=tech&time=1d', 'My plan'], ['mock.html', '', 'Practice'], ['case.html', '', 'Practice'], ['quiz.html', '', 'Practice'], ['scenarios.html', '', 'Practice'], ['terms.html', '', 'Questions'], ['workstyles.html', '', 'My stories'], [P.START, '', '']]
    .forEach(([page, search, want]) => check(page + (search ? '?' + search : '') + ' belongs to ' + (want || 'no item'), on(at(page, search)) === want, on(at(page, search))));
  const pages = fs.readdirSync(SITE).filter((f) => f.endsWith('.html')), lost = pages.filter((f) => f !== 'index.html' && f !== 'home.html' && !on(at(f)));
  check('every page of the site belongs to an item of the menu', !lost.length, lost.join(', '));
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exitCode = fail ? 1 : 0;
