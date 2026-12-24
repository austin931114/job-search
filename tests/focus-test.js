// Tests the parts of a plan: the job, the specialties, the tools, the posting and the owner's own changes (site/plan.js, site/ask.js,
// site/data/focus.js). It runs the site's own scripts and data with a stand-in for the browser, as in ask-test.js.
// Run from the repository root: node tests/focus-test.js
// It changes no file of the repository, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + String(detail).slice(0, 700) + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const some = (list) => list.length + ': ' + list.slice(0, 6).join(' | ');

// ---------------------------------------------------------------- the stand-in for a browser
const SCRIPTS = {}, script = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
// page(box, cards, own): the global object of a page. box: the saved progress of the browser. cards: the employer cards that are loaded.
// own: the text of scripts to take instead of the ones of the site.
function page(box, cards, own) {
  box = box || {};
  const node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {},
    location: { protocol: 'file:', search: '', pathname: '/site/plan.html', hash: '', href: 'file:///site/plan.html' },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  const run = (f) => (own && own[f] ? new vm.Script(own[f], { filename: 'before/' + f }) : script(f)).runInContext(w);
  ['data/files.js', 'common.js'].forEach(run);
  ['base', 'map', 'plan'].forEach((k) => w.DATA_FILES[k].forEach(run));
  (cards || []).forEach((id) => run('data/card/' + id + '.js'));
  ['data/asked.js', 'old-links.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js'].concat(own ? [] : ['focus.js']).forEach(run);
  // sheet(): the cheat sheet (concepts.js) with the words that it counts.
  w.sheet = () => { ['terms', 'concepts'].forEach((k) => w.DATA_FILES[k].forEach(run)); w.GLOSSARY_ALL = w.GLOSSARY; run('concepts.js'); return w.Concepts; };
  // draws(page): the functions of a page that make HTML from data, in the first script inside it.
  w.draws = (f) => new vm.Script(/<script>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(SITE, f), 'utf8'))[1], { filename: f }).runInContext(w);
  return w;
}
const W = page(), A = W.Ask, SP = W.StudyPlan, JOBS = W.PATHS.jobs.map((j) => j.id), KINDS = ['recruiter', 'test', 'tech', 'final'], TIMES = ['1h', '4h', '1d', '2d', 'all'];
const sets = (p) => p && p.sets.map((s) => s.refs.join(' ')).concat('enough ' + p.enough, 'left ' + p.left.join(' '));

// ---------------------------------------------------------------- node check-data.js with mistakes in data/focus.js
// It takes some seconds, so it runs beside the other checks, and the end of this file looks at what it said. The mistakes are only added to
// what check-data.js reads. No file of the site is changed.
const checking = new Promise((done) => {
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'focus-test-')), hook = path.join(dir, 'hook.js');
  fs.writeFileSync(hook, "const fs = require('fs'), read = fs.readFileSync; fs.readFileSync = function (f) { const s = read.apply(fs, arguments); return /data[\\\\/]focus\\.js$/.test(String(f)) ? s + process.env.ADD : s; };");
  const good = { name: 'Zz', jobs: { 'aws-support': 1 }, up: 'dns', own: '', find: 'zz', source: 'test' }, add = (list, x) => 'window.FOCUS.' + list + '.push(' + JSON.stringify(Object.assign({}, good, x)) + ');';
  const wrong = [add('specialties', { id: 'zz-topic', up: 'dns no-such-topic' }), add('specialties', { id: 'zz-job', jobs: { 'no-such-job': 1 } }), add('tools', { id: 'zz-source', source: '' }), add('tools', { id: 'zz-own', own: 'network#no-such-question' }), add('tools', { id: 'zz-find', find: '(' }), add('specialties', { id: 'zz-topic' }), add('tools', { id: 'zz-none', up: '' }), add('specialties', { id: 'zz-fine', up: 'coding#java dns' })];
  const p = require('child_process').spawn(process.execPath, ['-r', hook, 'check-data.js'], { cwd: path.join(__dirname, '..'), env: Object.assign({}, process.env, { ADD: '\n' + wrong.join('\n') }) });
  let out = '';
  [p.stdout, p.stderr].forEach((x) => x.on('data', (d) => { out += d; }));
  p.on('close', (code) => { fs.rmSync(dir, { recursive: true, force: true }); done({ code, out }); });
});

// ---------------------------------------------------------------- nothing chosen
{
  const bad = [];
  let n = 0;
  JOBS.forEach((job) => KINDS.forEach((kind) => TIMES.forEach((time) => {
    n++;
    if (JSON.stringify(sets(A.plan({ choices: { job, kind }, time }))) !== JSON.stringify(sets(A.plan({ job, kind, time })))) bad.push([job, kind, time].join(' '));
  })));
  check('without a focus, each of the ' + n + ' plans is the standard plan of its job, round and time', n === 480 && !bad.length, some(bad));
}
// The same against the engine of the plans as it was: the scripts of the commit BEFORE, with the data of today. When the order or the time of
// the standard plans is changed on purpose, set BEFORE to the commit of that change. The cheat sheet's own script (concepts.js) is the one of
// today in both, because tests/sheet-test.js says what that has to do. Without git or the commit this says so.
{
  const BEFORE = 'ce7ccc5ba81f9bf0ea914463e67a0fd1647d8d07', PLANS = JOBS.flatMap((job) => KINDS.map((kind) => ({ job, kind })));
  const show = (f) => require('child_process').execFileSync('git', ['show', BEFORE + ':site/' + f], { cwd: path.join(__dirname, '..'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  let old = null;
  try { old = page({}, [], Object.fromEntries(['common.js', 'map.js', 'plan.js', 'learn/review.js', 'ask.js'].map((f) => [f, show(f)]))); } catch (e) { console.log('note  the engine from before is not in this copy of the repository, so it was not compared'); }
  if (old) {
    const look = (p) => JSON.stringify([sets(p), p.minutes, p.sets.map((s) => s.title)]), other = PLANS.flatMap((x) => TIMES.map((time) => Object.assign({ time }, x))).filter((o) => look(old.Ask.plan(o)) !== look(A.plan(o)));
    check('and exactly the plan of the engine from before, for every job, round and time', !other.length, some(other.map((o) => [o.job, o.kind, o.time].join(' '))));
    const C = page().sheet(), was = old.sheet(), sheets = PLANS.map((x) => Object.assign({ time: '1d' }, x)).filter((o) => JSON.stringify(was.choices(o, {})) !== JSON.stringify(C.choices(o, {})));
    check('and the same cheat sheet', !sheets.length, some(sheets.map((o) => o.job + ' ' + o.kind)));
  }
}

// ---------------------------------------------------------------- the rules, with parts made up for this test
// The real ones are in site/data/focus.js. These are only as large as the rules need.
const RULES = {
  basics: { 'aws-support': { topics: 'dns boot method', source: 'test' } },
  specialties: [
    { id: 'ship', name: 'Shipping', jobs: { 'aws-support': 9 }, up: 'docker pipeline dns', own: 'docker pipeline', source: 'test' },
    { id: 'web', name: 'Web', jobs: { 'aws-support': 1 }, up: 'api browser boot', own: 'browser boot', source: 'test' }
  ],
  tools: [
    { id: 'aws', name: 'AWS', group: 'cloud', jobs: { 'aws-support': 9 }, up: 'lambda dns', own: 'lambda', source: 'test' },
    { id: 'azure', name: 'Azure', group: 'cloud', jobs: { 'aws-support': 5 }, up: 'azure', own: 'azure', source: 'test' },
    { id: 'python', name: 'Python', group: 'language', jobs: { 'aws-support': 7 }, up: 'python-deep', own: 'python-deep', source: 'test' }
  ]
};
const T = page(), TA = T.Ask, job = 'aws-support', refs = (p) => [].concat(...p.sets.map((s) => s.refs)), topics = (l) => l.map(TA.topicOf);
T.FOCUS = RULES;
const all = (choices) => TA.plan({ choices: Object.assign({ job, kind: 'tech' }, choices), time: 'all' }), first = (p, n) => refs(p).slice(0, n), standard = all({});
const needed = (p) => [].concat(...p.sets.slice(0, p.enough).map((s) => s.refs)), extra = (p) => [].concat(...p.sets.slice(p.enough).map((s) => s.refs));
{
  const p = all({ spec: ['ship'] }), up = ['docker', 'pipeline'], count = (q) => topics(first(q, 20)).filter((t) => up.includes(t)).length;
  check('a specialty brings its topics forward', count(standard) <= 1 && count(p) >= 7, count(standard) + ' then ' + count(p));
  const lost = refs(standard).filter((r) => !refs(p).includes(r)), twice = refs(p).filter((r, i, l) => l.indexOf(r) !== i);
  check('no question is lost, and none comes twice', !lost.length && !twice.length, some(lost) + ' / ' + some(twice));
  // A focus does not replace the order of the interview reports: the questions that it does not name keep their order among themselves.
  const rest = (c) => TA.list({ choices: Object.assign({ job, kind: 'tech' }, c) }).filter((x) => !x.later && !['docker', 'pipeline', 'dns', 'browser'].includes(TA.topicOf(x.ref))).map((x) => x.ref);
  same('the other questions keep the order from the interview reports', rest({ spec: ['ship'] }), rest({}));
  // The topics that only another specialty needs go to the extra sets. They are not deleted.
  const has = (l, t) => topics(l).includes(t);
  check('the own topics of the other specialties are extra', has(needed(standard), 'browser') && !has(needed(p), 'browser') && has(extra(p), 'browser'), topics(needed(p)).filter((t) => t === 'browser').length);
  check('the basics of the job stay, even when another specialty calls them its own', has(needed(p), 'boot') && has(needed(p), 'method') && has(needed(p), 'dns'));
}
// The level of some topics in a plan, by the parts that are chosen: more, normal, extra or off.
const level = (choices, ids) => { const of = T.StudyPlan.levels(T.StudyPlan.choices(Object.assign({ job, kind: 'tech' }, choices))).of; return ids.split(' ').map((id) => id + ' ' + ((of[id] || {}).level || 'normal')).join(', '); };
{
  const p = all({ tools: ['azure'] }), has = (l, t) => topics(l).includes(t);
  check('a tool brings its topics forward, also one that the job does not list first', topics(first(p, 10)).filter((t) => t === 'azure').length >= 2, topics(first(p, 10)).join());
  check('the topics of the other tools of its kind go to extra', !has(needed(p), 'lambda') && has(extra(p), 'lambda'));
  same('tools of another kind stay as they are', level({ tools: ['azure'] }, 'azure lambda python-deep docker'), 'azure more, lambda extra, python-deep normal, docker normal');
  same('two tools of one kind: both stay', level({ tools: ['azure', 'aws'] }, 'azure lambda'), 'azure more, lambda more');
  // The order of the parts: the job, the specialties, the tools. The later one wins.
  T.FOCUS.specialties[0].up += ' lambda';
  same('a tool wins against a specialty', level({ spec: ['ship'], tools: ['azure'] }, 'docker lambda'), 'docker more, lambda extra');
  same('whatever was picked first', level({ tools: ['azure'], spec: ['ship'] }, 'docker lambda'), 'docker more, lambda extra');
  T.FOCUS.specialties[0].up = 'docker pipeline dns';
  // Each part gets its share: with a specialty and a tool, the forward half goes to both.
  const both = topics(first(all({ spec: ['ship'], tools: ['azure'] }), 20));
  const parts = topics(first(all({ job: '', kind: '', spec: ['ship'], tools: ['azure', 'python'] }), 12)).map((t) => ({ docker: 's', pipeline: 's', dns: 's', azure: 'a', 'python-deep': 'p' })[t] || t).join('');
  same('a specialty has two turns for each turn of the tools, however many tools there are', parts, 'ssassp'.repeat(2));
  const tool = both.filter((t) => t === 'azure').length, ship = both.filter((t) => t === 'docker' || t === 'pipeline').length;
  check('with a job, both have places in front, and the specialty has more', tool >= 2 && ship > tool, both.join());
}
// The owner's own changes come last, so they always win.
{
  const list = (c) => TA.list({ choices: Object.assign({ job, kind: 'tech' }, c) }), of = (c, t) => list(c).filter((x) => !x.later && TA.topicOf(x.ref) === t).map((x) => x.ref);
  check('Off takes a topic out of the plan, also one of the basics', !topics(refs(all({ drop: ['dns'] }))).includes('dns') && !topics(refs(all({ spec: ['ship'], drop: ['docker'] }))).includes('docker'));
  const iam = TA.topic('iam'), late = (c) => Math.max(...list(c).map((x, i) => (iam.core.includes(x.ref) ? i : 0)));
  check('More puts the questions of a topic earlier', late({ more: ['iam'] }) < 12 && late({}) > 60, late({}) + ' then ' + late({ more: ['iam'] }));
  check('and adds the rest of its questions', iam.extra.length > 0 && of({}, 'iam').length === iam.core.length && of({ more: ['iam'] }, 'iam').length === iam.core.length + iam.extra.length, of({ more: ['iam'] }, 'iam').length);
  same('Normal undoes what a specialty or a tool does', level({ spec: ['ship'], tools: ['azure'], norm: ['docker', 'lambda'] }, 'docker pipeline lambda'), 'docker normal, pipeline more, lambda normal');
  same('then the questions have the place that the reports give them', of({ spec: ['ship'], norm: ['docker'] }, 'docker'), of({}, 'docker'));
  same('More wins against a tool that was not picked', level({ tools: ['azure'], more: ['lambda'] }, 'lambda'), 'lambda more');
  const one = 'web#iam-role', without = refs(all({ drop: [one] }));
  check('one question can be off alone', !without.includes(one) && iam.core.filter((r) => r !== one).every((r) => without.includes(r)) && without.length === refs(standard).length - 1, without.length + ' of ' + refs(standard).length);
  const p = all({ add: ['excel'] });
  check('a topic that the job does not have can be added, and gets into a short plan', !topics(refs(standard)).slice(0, 240).includes('excel') && topics(first(p, 15)).filter((t) => t === 'excel').length >= 4, topics(first(p, 15)).join());
}
// An entry can bring a single question, when the rest of its topic is for other jobs.
{
  const N = page(), one = 'aieng#r-explain', rules = JSON.parse(JSON.stringify(RULES)), NA = N.Ask;
  rules.specialties[1].up += ' ' + one + ' web#iam-role'; rules.specialties[0].up += ' excel';
  rules.tools[1].up += ' ' + one; rules.tools.push({ id: 'gcp', name: 'Google Cloud', group: 'cloud', jobs: { 'aws-support': 5 }, up: 'gcp', own: 'gcp rag excel', source: 'test' });
  N.FOCUS = rules;
  const get = (c) => NA.plan({ choices: Object.assign({ job, kind: 'tech' }, c), time: 'all' }), at = (c) => refs(get(c)).indexOf(one);
  const row = (c, id) => { const t = NA.topics({ choices: Object.assign({ job, kind: 'tech' }, c), time: 'all' }).filter((x) => x.id === id)[0]; return t ? [t.level, t.why.what, t.why.name || '', t.of] : null; };
  check('one question comes forward, and the rest of its topic stays out', at({}) < 0 && at({ spec: ['web'] }) >= 0 && at({ spec: ['web'] }) < 40, at({ spec: ['web'] }));
  same('its topic says which choice brings it', row({ spec: ['web'] }, 'rag'), ['normal', 'spec', 'Web', 1]);
  same('a topic that the job has anyway is still from the job', row({ spec: ['web'] }, 'iam').slice(0, 2), ['normal', 'job']);
  check('when you turn the topic off, that question is off too', at({ spec: ['web'], drop: ['rag'] }) < 0);
  check('also when the choice is a tool', at({ tools: ['azure'] }) >= 0 && at({ tools: ['azure'], drop: ['rag'] }) < 0);
  // A later part can move what an earlier one brings to the extra sets. It is not lost.
  check('a tool wins against a specialty here as well', needed(get({ spec: ['web'] })).includes(one) && extra(get({ spec: ['web'], tools: ['aws'] })).includes(one), at({ spec: ['web'], tools: ['aws'] }));
  same('the same for a whole topic', [row({ spec: ['ship'] }, 'excel'), row({ spec: ['ship'], tools: ['aws'] }, 'excel')].map((x) => x && x.slice(0, 3)), [['more', 'spec', 'Shipping'], ['extra', 'tool', 'Google Cloud']]);
  check('but your own word about the question itself counts most', needed(get({ spec: ['web'], tools: ['aws'], more: [one] })).includes(one));
  // Normal for a topic that only the focus brings: it stays in the plan, but no longer comes first.
  const excel = (c) => refs(get(c)).map((r, i) => (NA.topicOf(r) === 'excel' ? i : -1)).filter((i) => i >= 0);
  check('Normal keeps a topic that only the focus brings', excel({ spec: ['ship'] }).length > 3 && excel({ spec: ['ship'], norm: ['excel'] }).length === excel({ spec: ['ship'] }).length, excel({ spec: ['ship'], norm: ['excel'] }).length);
  const off = NA.change(N.StudyPlan.choices({ job, kind: 'tech', spec: ['web'], more: ['aieng#b-embed'], drop: ['aieng#r-chunk'] }), 'rag', 'off');
  same('Off for a whole topic takes back what you had raised in it', [off.more, off.drop], [[], ['aieng#r-chunk', 'rag']]);
}
// The round, the employer card, and names that changed.
{
  // A recruiter call and an online test only ask what they ask. A focus changes their own topics, and brings no others.
  T.FOCUS.specialties.push({ id: 'big', name: 'Big', jobs: { 'aws-support': 9 }, up: 'stream docker', own: 'stream', source: 'test' });
  same('a technical round and a final loop take every topic of the focus', [level({ spec: ['big'] }, 'stream docker'), level({ kind: 'final', spec: ['big'] }, 'stream docker')], ['stream more, docker more', 'stream more, docker more']);
  same('an online test takes the ones that it asks about', [level({ kind: 'test', spec: ['big'] }, 'stream docker'), level({ kind: 'test', spec: ['ship'] }, 'stream docker')], ['stream more, docker normal', 'stream extra, docker normal']);
  same('a recruiter call stays as it is', level({ kind: 'recruiter', spec: ['big'], tools: ['azure'] }, 'stream docker azure lambda'), 'stream normal, docker normal, azure normal, lambda normal');
  same('a plan without a job takes them all', level({ job: '', kind: '', spec: ['ship'] }, 'docker pipeline'), 'docker more, pipeline more');
  T.FOCUS.specialties.pop();

  // What an employer card names is what this one job asks for, so no specialty and no tool makes it extra.
  const C = page({}, ['chainguard-technical-support-engineer']), card = { card: 'chainguard-technical-support-engineer', kind: 'tech', spec: ['web'] };
  C.FOCUS = { FEW: 5, basics: {}, specialties: [{ id: 'web', name: 'Web', jobs: { support: 9 }, up: 'http', own: '', source: 'test' }, { id: 'ship', name: 'Shipping', jobs: { support: 9 }, up: 'docker lb', own: 'docker lb', source: 'test' }], tools: [] };
  const l = C.StudyPlan.levels(C.StudyPlan.choices(card)).of, t = C.Ask.topics({ choices: C.StudyPlan.choices(card), time: 'all' }), why = (id) => { const x = t.filter((y) => y.id === id)[0]; return x && [x.level, x.why.what, x.why.name].join(' '); };
  same('an employer card wins against a specialty', [(l.docker || {}).level, (l.lb || {}).level], ['normal', 'extra']);
  same('and says that the topic comes from this job', [why('docker'), why('http'), why('dns')], ['normal card Chainguard', 'more spec Web', 'normal job ']);
  check('the owner still wins against the card', C.StudyPlan.levels(C.StudyPlan.choices(Object.assign({ drop: ['docker'] }, card))).of.docker.level === 'off');

  // data/moved.js: a topic or a question that was merged into another one counts as that one.
  const m = T.StudyPlan.choices({ job, add: ['bi-other', 'looker'], drop: ['sec:ae-look', 'aws-news'], more: ['aidata'] });
  same('a saved plan follows a topic and a question that were merged', [m.add, m.drop, m.more], [['looker'], ['bi#looker', 'aws-core'], ['ai-tools']]);
}
// ---------------------------------------------------------------- saved plans
{
  // As the site saved it before a plan had parts: no version, and only added and dropped topics.
  const box = { 'prepSite.v1': JSON.stringify({ mixes: { Mine: { name: 'Mine', card: '', job, kind: 'tech', also: [], add: ['excel'], drop: ['dns'], at: '2026-12-20 10:00' } }, planDone: { 'mix:Mine': { 'l:network#open': '2026-12-20 10:05' } } }) };
  const O = page(box), p = O.Ask.plan({ mix: 'Mine', time: '1d' }), t = refs(p).map(O.Ask.topicOf), saved = () => JSON.parse(box['prepSite.v1']).mixes.Mine;
  check('a plan that was saved before still opens, with its topics', p.name === 'Mine' && t.includes('excel') && !t.includes('dns'));
  O.StudyPlan.saveMix(Object.assign(O.StudyPlan.mixOf('Mine'), { spec: ['ship'], tools: ['azure'], more: ['iam'], norm: ['docker'] }));
  same('saved again, it has the version, the focus and everything it had', saved(), Object.assign({}, saved(), { v: 2, name: 'Mine', job, kind: 'tech', spec: ['ship'], tools: ['azure'], add: ['excel'], more: ['iam'], norm: ['docker'], drop: ['dns'] }));
  check('only the choices are saved, not the questions', !/#/.test(JSON.stringify(saved())) && JSON.stringify(saved()).length < 400, JSON.stringify(saved()));
  O.FOCUS = RULES;
  const q = O.Ask.plan({ mix: 'Mine', time: '1d' });
  check('the saved plan follows its focus', refs(q).map(O.Ask.topicOf).filter((x) => x === 'azure').length > 2 && JSON.parse(box['prepSite.v1']).planDone['mix:Mine']['l:network#open'] === '2026-12-20 10:05');
}
// ---------------------------------------------------------------- the topics of a plan, and one change by hand
{
  const c = (x) => T.StudyPlan.choices(Object.assign({ job, kind: 'tech' }, x)), lists = (m) => ({ add: m.add, more: m.more, norm: m.norm, drop: m.drop });
  const at = (x, id, time) => { const t = TA.topics({ choices: c(x), time: time || 'all' }).filter((y) => y.id === id)[0]; return t && [t.level, t.why.what, t.why.name || '', t.mine ? '(changed)' : ''].join(' ').replace(/ +/g, ' ').trim(); };
  same('each topic has a level, says why it is there, and if the owner changed it', [at({}, 'dns'), at({ spec: ['ship'] }, 'docker'), at({ tools: ['azure'] }, 'azure'), at({ add: ['excel'] }, 'excel'), at({ more: ['dns'] }, 'dns'), at({ spec: ['ship'], norm: ['docker'] }, 'docker')],
    ['normal job', 'more spec Shipping', 'more tool Azure', 'normal me (changed)', 'more job (changed)', 'normal spec Shipping (changed)']);
  same('a topic of two parts names both', at({ spec: ['ship'], tools: ['aws'] }, 'dns'), 'more spec Shipping and AWS');
  same('an extra topic and one that is off are in the list too', [at({ spec: ['ship'] }, 'browser'), at({ drop: ['dns'] }, 'dns'), at({}, 'excel')], ['extra spec Web', 'off job (changed)', undefined]);
  const day = TA.topics({ choices: c({}), time: '1d' }), plan1 = TA.plan({ choices: c({}), time: '1d' }), inSets = topics(needed(plan1));
  check('the number of questions is that of the sets that are enough', day.reduce((n, t) => n + t.n, 0) === needed(plan1).length && day.every((t) => t.n === inSets.filter((x) => x === t.id).length), day.reduce((n, t) => n + t.n, 0) + ' and ' + needed(plan1).length);

  const none = { add: [], more: [], norm: [], drop: [] }, put = (x, id, level) => lists(TA.change(c(x), id, level));
  same('More, Off and back to Normal', [put({}, 'dns', 'more'), put({}, 'dns', 'off'), put({ more: ['dns'] }, 'dns', 'normal'), put({ drop: ['dns'] }, 'dns', 'normal')], [Object.assign({}, none, { more: ['dns'] }), Object.assign({}, none, { drop: ['dns'] }), none, none]);
  same('Normal for a topic that the focus brought forward is a change of its own', [put({ spec: ['ship'] }, 'docker', 'normal'), put({ spec: ['ship'], norm: ['docker'] }, 'docker', 'more')], [Object.assign({}, none, { norm: ['docker'] }), none]);
  same('a topic from outside is added, raised, and taken out again', [put({}, 'excel', 'normal'), put({ add: ['excel'] }, 'excel', 'more'), put({ add: ['excel'] }, 'excel', 'off')], [Object.assign({}, none, { add: ['excel'] }), Object.assign({}, none, { more: ['excel'] }), none]);
  same('one question', [put({}, 'network#dns', 'off'), put({ drop: ['network#dns'] }, 'network#dns', 'normal')], [Object.assign({}, none, { drop: ['network#dns'] }), none]);
}
// ---------------------------------------------------------------- any combination, with the real parts of site/data/focus.js
{
  // Always the same "random" numbers, so that a failure comes back.
  let seed = 20261224;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; }, any = (l) => l[rnd(l.length)], few = (l, n) => [...new Set(Array.from({ length: rnd(n + 1) }, () => any(l)))];
  const F = W.FOCUS, specs = F.specialties.map((x) => x.id), tools = F.tools.map((x) => x.id), ids = [].concat(...W.SUBJECTS.map((g) => g.list.map((s) => s.id))), bad = [], kept = [], seen = new Set();
  for (let i = 0; i < 260; i++) {
    const c = { job: i % 13 ? any(JOBS) : '', kind: any(KINDS), spec: few(specs, 3), tools: few(tools, 3), more: few(ids, 2), drop: few(ids, 3), add: few(ids, 2) }, time = any(TIMES);
    if (i % 5 === 0) c.also = [{ job: any(JOBS), kind: any(KINDS) }];
    c.add = c.add.filter((x) => !c.drop.includes(x) && !c.more.includes(x)); c.more = c.more.filter((x) => !c.drop.includes(x));
    const name = JSON.stringify(c) + ' ' + time;
    seen.add(name);
    try {
      const p = A.plan({ choices: c, time }), l = refs(p).concat(p.left), says = refs(p).map((r) => (W.ASKED.q[r] || {}).ask || r);
      if (!p.sets.length || p.sets.some((s) => !s.refs.length || !s.title)) bad.push('no sets: ' + name);
      if (new Set(l).size !== l.length || new Set(says).size !== says.length) bad.push('a question twice: ' + name);
      if (l.some((r) => c.drop.includes(A.topicOf(r)))) bad.push('a topic that is off: ' + name);
      const L = SP.levels(SP.choices(c)), lv = (r) => SP.levelOf(L, A.nameIn(r), A.topicOf(r)); // of the question and its topic, the later part counts
      if (p.sets.slice(0, p.enough).some((s) => s.refs.some((r) => lv(r) === 'extra'))) bad.push('an extra topic in the sets that are enough: ' + name);
      // Taking a part away again gives the plan that never had it.
      const more = Object.assign({}, c, { spec: c.spec.concat(any(specs)), tools: c.tools.concat(any(tools)) }), back = Object.assign({}, more, { spec: c.spec, tools: c.tools }), id = any(ids);
      const by = (m, lv) => A.change(m, id, lv), here = A.topics({ choices: c, time: 'all' }).filter((t) => t.id === id)[0], was = here ? here.level : 'off';
      if (JSON.stringify(sets(A.plan({ choices: back, time }))) !== JSON.stringify(sets(p))) kept.push('a specialty or a tool: ' + name);
      if (was !== 'extra' && !c.drop.includes(id) && !c.more.includes(id) && !c.add.includes(id) && JSON.stringify(sets(A.plan({ choices: by(by(c, 'more'), was), time }))) !== JSON.stringify(sets(p))) kept.push('a change by hand to ' + id + ' (' + was + '): ' + name);
    } catch (e) { bad.push(e.message + ': ' + name); }
  }
  check(seen.size + ' mixed combinations: each has sets, no question twice, nothing that is off, and no error', seen.size >= 200 && !bad.length, some(bad));
  check('a part that is taken away leaves the plan as if it had never been there', !kept.length, some(kept));
}
// ---------------------------------------------------------------- the start page
const plain = (h) => h.replace(/<\/(li|p|h\d|summary|ul|div|button|a|b|small|span)>/g, '$& ').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const buttons = (h) => (h.match(/<button[^>]*>[^<]*/g) || []).map((x) => ({ name: x.replace(/^[^>]*>/, ''), on: /aria-pressed="true"/.test(x), what: (/data-focus="([^"]*)"/.exec(x) || [])[1], id: (/data-id="([^"]*)"/.exec(x) || [])[1] }));
{
  const box = {}, H = page(box); H.FOCUS = RULES; H.draws('index.html');
  const X = H.HomePage, p = Object.assign(X.first(), { job: 'job:' + job, kind: 'tech', time: '1d' });
  const h = X.focus(p), b = buttons(h);
  check('the start page has one part more, and it is open: Focus (optional)', /^<section id="focusPart"><h2>Focus \(optional\)/.test(h) && !/<details/.test(h), h.slice(0, 200));
  same('with the specialties and the tools of the job, none of them chosen', [b.map((x) => x.name), b.filter((x) => x.on).length], [['Shipping', 'Web', 'AWS', 'Python', 'Azure'], 0]);
  same('no focus for a job without one, for no job, and for a plan that has its own', [X.focus(Object.assign({}, p, { job: 'job:swe' })), X.focus(Object.assign({}, p, { job: '' })), X.focus(Object.assign({}, p, { job: 'new:' }))], ['', '', '']);
  same('nothing chosen: the standard plan, no line, and nothing is saved', [X.planOf(p), X.result(p), H.StudyPlan.mixes()], [{ kind: 'tech', time: '1d', job, role: 'support' }, '', {}]);
  // A specialty and two tools: open the part, then one tap for each. That is 4 taps more than a standard plan.
  X.tap(p, 'spec', 'ship'); X.tap(p, 'tools', 'azure'); X.tap(p, 'tools', 'python');
  same('three taps choose a specialty and two tools', buttons(X.focus(p)).filter((x) => x.on).map((x) => x.name), ['Shipping', 'Python', 'Azure']);
  check('its heading says what is chosen', /<h2>Focus \(optional\) <span>Shipping, Python, Azure<\/span>/.test(X.focus(p)), X.focus(p).slice(0, 160));
  const line = plain(X.result(p));
  check('one line says what this does to the plan', /^Adds [^.]+\. More on [^.]*Docker[^.]*\. Moves [^.]*Lambda[^.]* to extra\.$/.test(line) && !/undefined|\b(docker|dns)\b/.test(line), line);
  // Each name in the line, against the sets of the two plans.
  const inPlan = (c) => { const q = H.Ask.plan({ choices: Object.assign({ job, kind: 'tech' }, c), time: '1d' }), n = {}; q.sets.slice(0, q.enough).forEach((s) => s.refs.forEach((r) => { const t = H.Ask.shortName(H.Ask.topicOf(r)); n[t] = (n[t] || 0) + 1; })); return n; };
  const n0 = inPlan({}), n1 = inPlan({ spec: ['ship'], tools: ['azure', 'python'] }), named = (re) => ((re.exec(line) || [])[1] || '').split(/, and |, | and /).filter((x) => x && !/^\d+ more$/.test(x));
  const adds = named(/Adds (.*?)\./), more = named(/More on (.*?)\./), moves = named(/Moves (.*?) to extra/);
  check('and every name in it is true', adds.length && more.length && moves.length && adds.every((t) => !n0[t] && n1[t]) && more.every((t) => n0[t] && n1[t] > n0[t]) && moves.every((t) => n0[t] && !n1[t]), JSON.stringify([adds, more, moves].map((l) => l.map((t) => t + ' ' + (n0[t] || 0) + '>' + (n1[t] || 0)))));
  same('each choice is named in turn, its most important topic first', more.slice(0, 3), ['Docker', 'Azure', 'build pipelines']);
  const o = X.planOf(p), m = H.StudyPlan.mixOf(o.mix);
  same('the plan has these choices, and a name by itself', [o, m.spec, m.tools, m.job, m.kind], [{ mix: 'Cloud support, Shipping, Python, Azure', time: '1d', role: 'support' }, ['ship'], ['azure', 'python'], job, 'tech']);
  same('the same choices again open the same plan', [X.planOf(p).mix, Object.keys(H.StudyPlan.mixes()).length], [o.mix, 1]);
  X.tap(p, 'tools', 'azure'); X.tap(p, 'tools', 'python'); X.tap(p, 'spec', 'ship');
  same('tapped again, they are gone, and so is the line', [buttons(X.focus(p)).filter((x) => x.on).length, X.result(p)], [0, '']);
  X.tap(p, 'spec', 'web');
  // What the site has little on is said too, when the entry has a line for it (gaps).
  H.FOCUS.specialties[0].gaps = 'Glue, Trino';
  X.tap(p, 'spec', 'ship');
  const gap = plain(X.result(p));
  X.tap(p, 'spec', 'ship');
  check('a choice says what the site has little on', /Little on the site yet: Glue, Trino\.$/.test(gap) !== /Little on/.test(plain(X.result(p))), gap + ' / ' + plain(X.result(p)));
  delete H.FOCUS.specialties[0].gaps;
  check('a specialty that few reports name says so', /Few reports for this/.test(X.result(p)) && !/Few reports/.test((X.tap(p, 'spec', 'web'), X.tap(p, 'spec', 'ship'), X.result(p))), plain(X.result(p)));
  const call = Object.assign({}, p, { kind: 'recruiter', spec: ['ship'], tools: [] });
  // How the line names what a choice brings, on its own rules. An entry that brings only single questions is named itself, with their number:
  // the topics that they stand in would say too much, such as Python for a question on Java.
  {
    const L = page(), says = (c) => plain(L.Focus.says(L.StudyPlan.choices(Object.assign({ job, kind: 'tech' }, c)), '1d')), rules = JSON.parse(JSON.stringify(RULES));
    L.FOCUS = rules;
    rules.tools.push({ id: 'java', name: 'Java', jobs: { 'aws-support': 5 }, up: 'coding#java coding#oop', own: 'coding#java', source: 'test' });
    rules.specialties.push({ id: 'data', name: 'Data', jobs: { 'aws-support': 9 }, up: 'sql sec:sup-an', own: 'warehouse sql', source: 'test' }, { id: 'one', name: 'One', jobs: { 'aws-support': 9 }, up: 'coding#java', own: '', source: 'test' });
    same('an entry with only single questions is named itself, with their number', [says({ tools: ['java'] }), says({ spec: ['one'] })].map((x) => x.split('. ')[0].replace(/\.$/, '')), ['Adds 2 questions on Java', 'Adds 1 question on One']);
    rules.specialties.push({ id: 'two', name: 'Two', jobs: { 'aws-support': 9 }, up: 'sql coding#java coding#spring web#iam-role aieng#r-explain', own: '', source: 'test' });
    const two = says({ spec: ['two'] });
    check('beside a whole topic, a topic is named when two of its questions come in, not for one', /^Adds SQL and programming languages\./.test(two), two);
    const both = says({ spec: ['ship'], tools: ['java'] });
    check('beside the topics of the other choices', /^Adds [^.]*2 questions on Java/.test(both) && /Docker/.test(both), both);
    const data = says({ spec: ['data'] });
    check('a topic that comes with some of its questions is not called extra', /^Adds SQL/.test(data) && !/data warehouses/.test(data), data);
    same('few reports: short for one specialty, by name when there are several', [says({ spec: ['web'] }), says({ spec: ['ship', 'web'] })].map((x) => (/Few reports.*$/.exec(x) || [''])[0]), ['Few reports for this, so its order is less certain.', 'Few reports for Web, so its order is less certain.']);
  }
  check('a round that asks the same in every specialty says so', /stays the same/.test(plain(X.result(call))), plain(X.result(call)));
}
{
  // Many tools: eight, and More with a search field for the rest.
  const H = page(); H.FOCUS = { FEW: 5, basics: {}, specialties: [], tools: Array.from({ length: 12 }, (x, i) => ({ id: 't' + i, name: 'Tool ' + i, jobs: { [job]: i }, up: 'docker', own: '', source: 'test' })).concat({ id: 'far', name: 'Fartool', jobs: { swe: 5 }, up: 'docker', own: '', source: 'test' }) };
  H.draws('index.html');
  const X = H.HomePage, p = Object.assign(X.first(), { job: 'job:' + job }), few1 = buttons(X.focus(p));
  same('the 8 tools that postings name most, and More', few1.map((x) => x.name), ['Tool 11', 'Tool 10', 'Tool 9', 'Tool 8', 'Tool 7', 'Tool 6', 'Tool 5', 'Tool 4', 'More']);
  check('no row for specialties when the job has none', !/Specialty/.test(X.focus(p)));
  p.all = true;
  check('More shows the others and a search field', buttons(X.focus(p)).length === 12 && /<input type="search"/.test(X.focus(p)));
  same('the search finds the tools of other jobs too, and shows which ones are chosen', ['fart', 'tool 1', 'zzzz'].map((t) => buttons(H.Focus.found(H.StudyPlan.choices({ job, kind: 'tech', tools: ['t11'] }), t)).map((x) => x.name + (x.on ? ' on' : ''))), [['Fartool'], ['Tool 1', 'Tool 10', 'Tool 11 on'], []]);
  p.all = false; X.tap(p, 'tools', 't0');
  check('a chosen tool is always in sight', buttons(X.focus(p)).some((x) => x.name === 'Tool 0' && x.on));
}
// ---------------------------------------------------------------- a plan is saved, and its name follows its focus
{
  const box = { 'prepSite.v1': JSON.stringify({ planDone: { 'job:aws-support:tech': { 'l:network#open': '2026-12-20 10:05' } }, planMany: { 'job:aws-support:tech': 40 }, planPick: { job, kind: 'tech', time: '1d' }, planRecent: [{ job, kind: 'tech', time: '1d' }] }) };
  const B = page(box); B.FOCUS = RULES;
  const FX = B.Focus, SX = B.StudyPlan, state = () => JSON.parse(box['prepSite.v1']), std = { job, kind: 'tech', time: '1d', role: 'support' }, c = (x) => SX.choices(Object.assign({ job, kind: 'tech' }, x)), names = () => Object.keys(SX.mixes());
  let o = FX.save(std, c({ drop: ['excel'] }));
  same('the first change makes a plan of your own, with a name by itself', [o, names()], [{ mix: 'Cloud support, technical round', time: '1d', role: 'support' }, ['Cloud support, technical round']]);
  same('it takes the ticks and the number of questions along, and the standard plan keeps its own', [state().planDone['mix:' + o.mix], state().planMany['mix:' + o.mix], state().planDone['job:aws-support:tech']], [{ 'l:network#open': '2026-12-20 10:05' }, 40, { 'l:network#open': '2026-12-20 10:05' }]);
  SX.remember(o); B.Prep.update((s) => { s.planRecent.unshift({ mix: o.mix, time: '1d' }); });
  o = FX.save(o, Object.assign(SX.mixOf(o.mix), { spec: ['ship'] }));
  same('a name by itself follows the focus, and so does everything kept for the plan', [o.mix, names(), state().planDone['mix:' + o.mix], state().planPick.mix, state().planRecent.map((r) => r.mix || r.job)], ['Cloud support, Shipping', ['Cloud support, Shipping'], { 'l:network#open': '2026-12-20 10:05' }, 'Cloud support, Shipping', ['Cloud support, Shipping', job]]);
  o = FX.rename(o, 'Monday');
  same('a name that you chose stays', [FX.save(o, Object.assign(SX.mixOf('Monday'), { spec: ['web'] })).mix, names(), SX.mixOf('Monday').spec], ['Monday', ['Monday'], ['web']]);
  const two = FX.save(std, c({ spec: ['ship'] })), three = FX.save(std, c({ spec: ['ship'], drop: ['dns'] }));
  same('two plans with the same focus get two names', [two.mix, three.mix], ['Cloud support, Shipping', 'Cloud support, Shipping 2']);
  same('and keep them when only a topic changes', FX.save(three, Object.assign(SX.mixOf(three.mix), { drop: ['dns', 'boot'] })).mix, three.mix);
  SX.remember(three); SX.dropMix(three.mix);
  same('a deleted plan is gone everywhere', [names(), state().planPick || null, state().planRecent.some((r) => r.mix === three.mix), 'mix:' + three.mix in state().planDone], [['Monday', two.mix], null, false, false]);
}
// ---------------------------------------------------------------- Edit topics
{
  const box = {}, E = page(box); E.FOCUS = RULES; E.draws('edit.html');
  const X = E.EditPage, SX = E.StudyPlan, AX = E.Ask, std = { job, kind: 'tech', time: '1d', role: 'support' }, e = X.start(std);
  const own = () => { const m = SX.mixOf(e.o.mix); return m && Object.fromEntries(['spec', 'tools', 'add', 'more', 'norm', 'drop'].filter((f) => m[f].length).map((f) => [f, m[f]])); };
  const row = (h, id) => { const i = h.indexOf('<li id="t-' + id + '"'); return i < 0 ? '' : h.slice(i, h.indexOf('</li>', i)); }, on = (id) => (/data-level="(\w+)" aria-pressed="true"/.exec(row(X.list(e), id)) || [])[1] || '';
  const h = X.body(e), p0 = AX.plan(std), area = (id) => (E.StudyMap.groupOf(id) || {}).id;

  // What the page shows.
  const listed = (X.list(e).match(/<li id="t-[^"]+"/g) || []).map((x) => x.slice(10, -1)), want = [...new Set(AX.list(std).filter((x) => !x.later).map((x) => AX.topicOf(x.ref)))];
  same('every topic of the plan is there once', listed.slice().sort(), want.slice().sort());
  const areas = (x) => [...x.matchAll(/<details class="fold" id="a-([^"]+)"/g)].map((y) => y[1]).sort(), [inPlan1, rest] = X.list(e).split('id="rest"');
  same('in the areas of the site, and the areas without a topic in the plan come after them', [areas(inPlan1), areas(rest)], [[...new Set(want.map(area))].sort(), E.SUBJECTS.map((g) => g.id).filter((g) => !want.some((t) => area(t) === g)).sort()]);
  check('all of them are closed', !/<details[^>]* open/.test(h));
  check('one control with three choices, and Normal is on', (row(h, 'dns').match(/<button/g) || []).length === 3 && on('dns') === 'normal' && />More<.*>Normal<.*>Off</.test(row(h, 'dns')), row(h, 'dns'));
  check('it says why the topic is there, and what it gives', /^From the job\. \d+ questions?, the first in set \d+\.$/.test(plain(/<small>(.*?)<\/small>/.exec(row(h, 'dns'))[1])), plain(row(h, 'dns')));
  const first = AX.plan(std), effect = (p) => p.enough + ' sets, ' + p.sets.slice(0, p.enough).reduce((n, s) => n + s.refs.length, 0) + ' questions';
  check('the bar shows the sets and the time', plain(X.dock(e)).indexOf(effect(first)) === 0 && /about 5 h/.test(X.dock(e)) && /<a class="btn primary[^>]*>Done</.test(X.dock(e)) && /data-undo[^>]* disabled/.test(X.dock(e)), plain(X.dock(e)));
  check('one main button, and nothing is saved by looking', (h.match(/class="btn primary/g) || []).length === 1 && !Object.keys(SX.mixes()).length);

  // A tap on the choice that is on already changes nothing, so it makes no plan of your own.
  X.set(e, 'dns', 'normal');
  same('a tap on the choice that is on already changes nothing', [Object.keys(SX.mixes()).length, e.o, e.was.length, e.say], [0, std, 0, '']);
  // One tap each.
  X.set(e, 'dns', 'off');
  check('Off with one tap: the plan has no question of the topic', e.o.mix === 'Cloud support, technical round' && on('dns') === 'off' && !refs(AX.plan(e.o)).some((r) => AX.topicOf(r) === 'dns'), JSON.stringify(e.o));
  check('a topic that interviews ask often gets one short line', /^Off: DNS\. Interviews ask about it often: at least 23 of 239 reports name it\.$/.test(e.say), e.say);
  X.set(e, 'cfn', 'off');
  check('another one does not', /^Off: CloudFormation\. /.test(e.say) && !/often/.test(e.say), e.say);
  X.set(e, 'iam', 'more');
  const iam = AX.plan(e.o).sets.filter((s) => s.refs.some((r) => AX.topicOf(r) === 'iam'))[0].num;
  check('More with one tap: its questions come early', iam <= 2 && on('iam') === 'more' && new RegExp('^More: IAM\\. \\d+ questions, the first in set ' + iam + '\\.$').test(e.say), iam + ' ' + e.say);
  same('only the changes are saved', own(), { more: ['iam'], drop: ['dns', 'cfn'] });
  X.undo(e); X.undo(e);
  same('Undo takes back one tap at a time', own(), { drop: ['dns'] });
  X.undo(e);
  same('back at the start, there is no plan of your own any more', [e.o, Object.keys(SX.mixes()), /data-undo[^>]* disabled/.test(X.dock(e))], [std, [], true]);

  // A whole area.
  const linux = want.filter((t) => area(t) === 'linux'), sw = (id) => (new RegExp('role="switch" aria-checked="(\\w+)"[^>]*data-all="' + id + '"').exec(X.list(e)) || [])[1];
  check('an area has a switch that is on', sw('linux') === 'true' && linux.length > 4, linux.join());
  X.area(e, 'linux', false);
  check('one tap turns the whole area off', sw('linux') === 'false' && !refs(AX.plan(e.o)).some((r) => linux.includes(AX.topicOf(r))) && linux.every((t) => on(t) === 'off') && /^Off: Linux, \d+ topics\. Interviews ask often about /.test(e.say), e.say);
  X.area(e, 'linux', true);
  same('and on again', [sw('linux'), own(), linux.every((t) => on(t) === 'normal')], ['true', {}, true]);
  X.area(e, 'market', true);
  check('an area that the plan does not have can be added', own().add.length > 2 && own().add.every((t) => area(t) === 'market') && sw('market') === 'true', JSON.stringify(own()));
  X.undo(e);

  // Any topic of the site.
  check('the search finds a topic that is not in the plan, with one button to add it', /data-add="excel"/.test(X.found(e, 'excel')) && !/data-level/.test(row(X.found(e, 'excel'), 'excel')), X.found(e, 'excel').slice(0, 300));
  check('and one that is, with its three choices', /data-level="off"/.test(X.found(e, 'dns')), X.found(e, 'dns').slice(0, 300));
  check('one letter finds nothing yet, and an unknown word says so', X.found(e, 'd') === '' && /No topic has this name/.test(X.found(e, 'zzzzqq')));
  X.set(e, 'excel', 'normal');
  check('added, it says so', on('excel') === 'normal' && /Added by you\./.test(row(X.list(e), 'excel')) && /^Added: Excel\. \d+ questions, the first in set \d+\.$/.test(e.say) && own().add[0] === 'excel', e.say + ' ' + plain(row(X.list(e), 'excel')));
  X.set(e, 'excel', 'off');
  check('turned off, it stays in the list until you leave, so that one more tap brings it back', on('excel') === 'off' && !own().add && (X.set(e, 'excel', 'normal'), own().add[0] === 'excel'));

  // The focus.
  X.focus(e, 'spec', 'ship');
  check('the focus can be changed here too', own().spec[0] === 'ship' && on('docker') === 'more' && /From your focus: Shipping\./.test(row(X.list(e), 'docker')) && /^(Adds|More on) /.test(e.say) && e.o.mix === 'Cloud support, Shipping', e.say + ' ' + e.o.mix);
  check('an extra topic says which choice needs it, and one tap brings it back', on('browser') === '' && /Extra: for Web\./.test(row(X.list(e), 'browser')) && (X.set(e, 'browser', 'normal'), on('browser') === 'normal' && own().norm[0] === 'browser'), row(X.list(e), 'browser'));
  check('the way back to the standard plan', /data-standard/.test(X.body(e)));
  X.standard(e);
  same('takes the focus and all changes out, and keeps the plan', [own(), e.o.mix, JSON.stringify(sets(AX.plan(e.o))) === JSON.stringify(sets(p0)), /data-standard/.test(X.body(e))], [{}, 'Cloud support, technical round', true, false]);
  X.undo(e);
  same('and can be taken back as well', [own().spec, own().norm, own().add], [['ship'], ['browser'], ['excel']]);

  // The line under the title says what the name of the plan does not say.
  const who = (o, m) => { if (m) SX.saveMix(Object.assign({ name: o.mix }, m)); return X.who(X.start(Object.assign({ time: '1d', role: 'support' }, o))); };
  same('the line under the title says which plan this is', [who({ job, kind: 'recruiter' }), who({ mix: 'Cloud support, Shipping' }, { job, kind: 'tech', spec: ['ship'] }), who({ mix: 'Monday' }, { job, kind: 'final' }), who({ mix: 'Two' }, { job: 'data-eng', kind: 'tech', also: [{ job, kind: 'tech' }] }), who({ mix: 'Empty' }, {})],
    ['Cloud support, recruiter call, 1 day', 'Cloud support, Shipping. Technical round, 1 day', 'Monday. Cloud support, final loop, 1 day', 'Two. Data engineer and Cloud support, 1 day', 'Empty, 1 day']);
  // An empty plan can take any part: a specialty, a tool, a topic.
  const none = X.start({ mix: 'Empty', time: '1d', role: 'support' }), names = (h) => [...h.matchAll(/data-id="([^"]+)"/g)].map((y) => y[1]);
  same('an empty plan offers every specialty and tool', names(X.body(none).split('id="list"')[0]), ['ship', 'web', 'aws', 'python', 'azure']);
  X.focus(none, 'spec', 'ship');
  same('and one of them alone makes a plan', [none.o.mix, [...new Set(refs(AX.plan(none.o)).map(AX.topicOf))].sort()], ['Empty', ['dns', 'docker', 'pipeline']]);

  const old = /\b(mix|mixes|subjects?|guides?|study sheets?|sections?|lessons?|exercises?|scenarios?|undefined|null|NaN)\b/i;
  check('the words are the ones of the site', !old.test(plain(X.body(e)) + ' ' + e.say), (old.exec(plain(X.body(e))) || [])[0]);
}
// ---------------------------------------------------------------- the cheat sheet
// It takes its topics from the plan (weights in site/concepts.js), so the parts of a plan count there too.
{
  const w = page(), C = w.sheet(), of = (choices) => ({ choices: Object.assign({ job, kind: 'tech' }, choices), time: '1d' });
  const topicsOf = (choices) => C.sheet(of(choices), {}).areas.flatMap((a) => a.topics), must = (choices, id) => topicsOf(choices).filter((t) => t.id === id).flatMap((t) => t.concepts).filter((c) => c.from === C.VERSIONS[0].id).length;
  const place = (choices, id) => topicsOf(choices).findIndex((t) => t.id === id), custom = (choices, id) => C.choices(of(choices), {}).flatMap((g) => g.topics).find((t) => t.id === id);
  same('the cheat sheet leaves out a topic that is off', [place({}, 'dns') >= 0, place({ drop: ['dns'] }, 'dns')], [true, -1]);
  check('a topic on More comes earlier in it, with more of its concepts as Must know', place({ more: ['hybrid'] }, 'hybrid') < place({}, 'hybrid') && must({ more: ['hybrid'] }, 'hybrid') > must({}, 'hybrid'), [place({}, 'hybrid'), place({ more: ['hybrid'] }, 'hybrid'), must({}, 'hybrid'), must({ more: ['hybrid'] }, 'hybrid')].join(' '));
  same('and says the same number of reports as before', custom({ more: ['hybrid'] }, 'hybrid').n, custom({}, 'hybrid').n);
  w.FOCUS = { basics: {}, specialties: [{ id: 'far', name: 'Far', jobs: { [job]: 9 }, up: 'hybrid', own: 'hybrid', source: 'test' }, { id: 'near', name: 'Near', jobs: { [job]: 9 }, up: 'http', own: 'http', source: 'test' }], tools: [] };
  check('a specialty does the same with its topics', place({ spec: ['far'] }, 'hybrid') < place({}, 'hybrid') && must({ spec: ['far'] }, 'hybrid') > must({}, 'hybrid'), place({ spec: ['far'] }, 'hybrid') + ' ' + must({ spec: ['far'] }, 'hybrid'));
  // Coding puzzles come up in many jobs. For this one, few reports name them, and only those count.
  w.FOCUS.specialties.push({ id: 'code', name: 'Code', jobs: { [job]: 9 }, up: 'code-puzzle', own: '', source: 'test' });
  const share = (choices) => C.sheet(of(choices), {}).areas.find((a) => a.id === 'net').share;
  check('only reports on this job count, also for what a specialty brings', share({ spec: ['code'] }) > 0.9 * share({}), share({}).toFixed(2) + ' ' + share({ spec: ['code'] }).toFixed(2));
  same('and what it moves to extra is not on the sheet', [place({ spec: ['near'] }, 'hybrid'), place({ spec: ['near'], norm: ['hybrid'] }, 'hybrid') >= 0], [-1, true]);
}
// ---------------------------------------------------------------- what node check-data.js said (started above)
checking.then((r) => {
  const says = r.out.split('\n').filter((l) => /zz-/.test(l)), told = (id, re) => says.some((l) => l.includes(id) && re.test(l));
  check('node check-data.js reports an unknown topic, an unknown job, and an entry without a source', r.code === 1 && told('zz-topic', /no-such-topic/) && told('zz-job', /no-such-job/) && told('zz-source', /no source/), says.join(' | ') || r.out.slice(-600));
  check('also a question that does not exist, a pattern that does not work, an id that is there twice, and an entry that does nothing', told('zz-own', /no-such-question/) && told('zz-find', /find/) && told('zz-topic', /duplicate/) && told('zz-none', /up/), says.join(' | '));
  check('and nothing about an entry that is right', !says.some((l) => l.includes('zz-fine')), says.join(' | '));
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
});
