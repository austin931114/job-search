// Tests the links between the site's own pages: each one must open a page, a topic, a question, a task or a word that exists.
// Run from the repository root:
//   node tests/links-test.js          prints each broken link with its file and line, and exits 1 when there is one
//   node tests/links-test.js --list   also prints every link to an old page with its new address
// It reads the texts in site/data and site/roles, the scripts and pages of site/, the small pages in the 7 old folders, and the
// notes that point into site/ (research/, career-data/interview-prep/, README.md, AGENTS.md and the skills). A link to an old
// page goes through site/old-links.js first, as it does on the pages. Then it checks every address that the old pages had, for
// the owner's bookmarks. Links to other sites are not checked here.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SITE = path.join(ROOT, 'site');

// ---------------------------------------------------------------- the data, loaded the way a page does
const ctx = vm.createContext({ window: {}, console }), W = ctx.window;
const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f });
run('data/files.js');
const listed = [...new Set([].concat(...Object.values(W.DATA_FILES)))];
listed.filter((f) => !/^data\/charts\//.test(f) || fs.existsSync(path.join(SITE, f))).forEach(run);
if (listed.indexOf('data/moved.js') < 0 && fs.existsSync(path.join(SITE, 'data/moved.js'))) run('data/moved.js');
run('old-links.js');
const O = W.OldLinks, split = (s) => String(s || '').split(/\s+/).filter(Boolean), ids = (list) => new Set((list || []).map((x) => x.id));
const GROUPS = W.SUBJECTS, TOPICS = [].concat(...GROUPS.map((g) => g.list)), GUIDES = W.INTERVIEW, JOBS = W.PATHS.jobs;
const topicIds = ids(TOPICS), groupIds = ids(GROUPS), sectionIds = ids(W.GUIDE), wordIds = ids(W.GLOSSARY), quizIds = ids(W.QUESTIONS), quizTopics = ids(W.TOPIC_LIST),
  roleIds = ids(W.ROLES), cardIds = ids(W.CARDS), kindIds = ids(W.PLANS.kinds), timeIds = ids(W.PLANS.times), employerIds = ids(W.BEHAVIORAL.employers), taskTypes = new Set(W.SCEN.map((s) => s.type));
// Where each question and each case is told: the topic that lists it, after the merges in data/moved.js.
// A text and a topic can have the same id (pm-forecast), so each has its own list.
const MOVED = W.MOVED || {}, follow = (m, x) => { for (let i = 0; i < 10 && m[x] && m[x] !== x; i++) x = m[x]; return x; };
const now = (x) => follow(MOVED.parts || {}, x), nowTopic = (x) => follow(MOVED.topics || {}, x);
const listedIn = (field) => { const at = {}; TOPICS.forEach((s) => split(s[field]).forEach((r) => { (at[now(r)] = at[now(r)] || []).push(nowTopic(s.id)); })); return at; };
const told = listedIn('read'), deeper = listedIn('deeper'), cases = listedIn('cases');
const exists = (ref) => { const i = ref.indexOf('#'), g = GUIDES[ref.slice(0, i)], x = ref.slice(i + 1); return i < 0 ? sectionIds.has(ref) : !!g && (/^p-/.test(x) && (g.patterns || []).some((p) => 'p-' + p.id === x) || g.topics.some((t) => t.id === x)); };
const caseExists = (ref) => { const g = GUIDES[ref.split('#')[0]]; return !!g && (g.scenarios || []).some((s) => s.id === ref.split('#')[1]); };

// ---------------------------------------------------------------- one link
// The pages of the rebuild. Until one is built, a link to it is not broken, only early.
const NEW = ['home.html', 'plan.html', 'learn.html', 'mock.html', 'case.html', 'practice.html', 'topics.html'], early = {};
const MORE = ['short', 'see', 'cmds', 'say', 'ideas', 'cases', 'refs'];
const pageIds = {}; // the ids written in a page, for the anchors of the pages that stay
const hasId = (page, id) => { if (!pageIds[page]) pageIds[page] = fs.readFileSync(path.join(SITE, page), 'utf8'); return pageIds[page].indexOf('id="' + id + '"') >= 0; };
// What is wrong with a link: a list of [cause, detail], empty when it works.
function faults(href) {
  const r = O.read(href), a = O.parse(r.href), q = a.q, out = [], is = (ok, cause, x) => { if (!ok) out.push([cause, x]); };
  // The name of a page alone, as in a comment, says nothing about a topic.
  if (/[?#]/.test(href)) r.lost.forEach((x) => out.push([x[0] === '#' ? 'a text that does not exist' : x.indexOf('id=') === 0 ? 'a topic that does not exist' : 'a guide that does not exist', x]));
  if (!fs.existsSync(path.join(SITE, a.page))) { if (NEW.indexOf(a.page) >= 0) early[a.page] = (early[a.page] || 0) + 1; else return out.concat([['a page that does not exist', a.page]]); }
  const each = (k, set, cause) => (q[k] || '').split(',').filter((x) => x && x !== 'all').forEach((x) => is(set.has(x), cause, k + '=' + x));
  each('role', roleIds, 'a role that does not exist');
  each('card', cardIds, 'an employer card that does not exist');
  each('kind', a.page === 'case.html' ? new Set(['fault', 'role', 'design', 'write']) : kindIds, 'a kind that does not exist');
  each('time', timeIds, 'a time that does not exist');
  each('subjects', topicIds, 'a topic that does not exist');
  each('topics', quizTopics, 'a quiz topic that does not exist');
  each('types', taskTypes, 'a kind of task that does not exist');
  each('more', new Set(MORE), 'a part of a topic that does not exist');
  if (q.job) {
    const j = JOBS.filter((x) => x.id === q.job)[0];
    is(j, 'a job family that does not exist', 'job=' + q.job);
    if (j && q.round) is(j.rounds.some((x) => x.id === q.round), 'a round that does not exist', 'round=' + q.round);
  }
  if (a.page === 'learn.html' || a.page === 'mock.html' || a.page === 'case.html') each('topic', topicIds, 'a topic that does not exist'); else each('topic', quizTopics, 'a quiz topic that does not exist');
  if (a.page === 'learn.html' && q.q) {
    // Without topic=, the page finds the topic. A question that was merged opens the one that took its place.
    const ref = now(q.q), at = told[ref] || deeper[ref];
    is(exists(ref), 'a question that does not exist', q.q);
    is(at && (!q.topic || at.indexOf(nowTopic(q.topic)) >= 0), 'a question of another topic', q.q + ' is in ' + (at || ['no topic']).join(', ') + (q.topic ? ', not in ' + q.topic : ''));
  }
  if (a.page === 'case.html' && q.id) is(caseExists(q.id) && cases[q.id], 'a task that does not exist', q.id);
  if (a.page === 'quiz.html') each('ids', quizIds, 'a quiz question that does not exist');
  if (a.page === 'terms.html') each('ids', wordIds, 'a word that does not exist');
  if (a.page === 'behavioral.html') each('employer', employerIds, 'an employer that does not exist');
  if (a.hash) {
    if (a.page === 'terms.html' && /^g-/.test(a.hash)) is(wordIds.has(a.hash.slice(2)), 'a word that does not exist', '#' + a.hash);
    else if (a.page === 'topics.html') is(groupIds.has(a.hash), 'a group of topics that does not exist', '#' + a.hash);
    else if (NEW.indexOf(a.page) < 0) is(hasId(a.page, a.hash), 'a place that the page does not have', '#' + a.hash);
  }
  return out;
}

// ---------------------------------------------------------------- collect
const PAGES = [...new Set(fs.readdirSync(SITE).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).concat(NEW.map((f) => f.slice(0, -5))))];
const LINK = new RegExp('[^\\s"\'`<>()|\\[\\]\\\\{},;]*\\b(?:' + PAGES.join('|') + ')\\.html(?:[?#][^\\s"\'`<>()|\\[\\]\\\\{}]*)?', 'g');
// A page of the site that nobody knows: href="glosary.html", ](../../site/quizz.html), href('termz.html').
const UNKNOWN = /(?:href=\\?["']|href\(["']|\]\((?:\.\.\/)*site\/|`site\/)([a-z0-9-]+\.html)/g;
// A page and its parameters as two texts: href('quiz.html', 'topics=sql&start=1').
const CALL = /href\('([a-z]+\.html)', '([\w=&,-]+)'\)/g;
const walk = (dir, test) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name), test) : test.test(d.name) ? [path.join(dir, d.name)] : []));
const under = (rel, test) => walk(path.join(ROOT, rel), test);
const top = (rel, test) => fs.readdirSync(path.join(ROOT, rel)).filter((f) => test.test(f)).map((f) => path.join(ROOT, rel, f));
const OLD_FOLDERS = ['aws-support-prep', 'pm-prep', 'analyst-prep', 'solutions-prep', 'data-ai-prep', 'datacenter-ops-prep', 'technician-prep'];
const SETS = {
  'texts of the site': under('site/data', /\.js$/).concat(under('site/roles', /\.js$/)),
  'scripts and pages of the site': top('site', /\.(js|html)$/).concat(under('site/learn', /\.js$/)),
  'small pages in the old folders': OLD_FOLDERS.flatMap((d) => (fs.existsSync(path.join(ROOT, d)) ? under(d, /\.html$/) : [])).concat(top('', /^index\.html$/)),
  'notes and skills': under('research', /\.md$/).concat(under('career-data/interview-prep', /\.md$/), top('', /^(README|AGENTS)\.md$/), under('.claude/skills', /\.(md|m?js)$/))
};
function collect() {
  const links = [];
  Object.keys(SETS).forEach((set) => SETS[set].forEach((file) => {
    const text = fs.readFileSync(file, 'utf8'), code = /\.(m?js|html)$/.test(file) && set !== 'texts of the site', rel = path.relative(ROOT, file);
    if (text.indexOf('.html') < 0) return;
    let line = 1, at = 0;
    const add = (href, i) => {
      for (; at < i; at++) if (text.charCodeAt(at) === 10) line++;
      // The start of an address that a script puts together ("subject.html?id=" + id), or a form ("?job=..&kind=.."): only the page.
      const part = /[&=#-]$/.test(href) || /[<{]/.test(text.charAt(i + href.length)) || /=\.\./.test(href);
      href = part ? href.split(/[?#]/)[0] : href.replace(/[.,;:!?*_]+$/, '');
      if (O.parse(href)) links.push({ href, file: rel, line, set });
    };
    let m; LINK.lastIndex = 0;
    while ((m = LINK.exec(text))) add(m[0], m.index);
    if (set !== 'small pages in the old folders') for (UNKNOWN.lastIndex = 0; (m = UNKNOWN.exec(text));) if (PAGES.indexOf(m[1].slice(0, -5)) < 0) links.push({ href: m[1], file: rel, line: text.slice(0, m.index).split('\n').length, set });
    if (code) for (at = 0, line = 1, CALL.lastIndex = 0; (m = CALL.exec(text));) links.push({ href: m[1] + '?' + m[2], file: rel, line: text.slice(0, m.index).split('\n').length, set });
  }));
  return links;
}

// ---------------------------------------------------------------- every address that the old pages had
function bookmarks() {
  const out = [], add = (h) => out.push(h), anchor = (r) => r.replace('#', '-'), key = (r) => (r.indexOf('#') < 0 || /#p-/.test(r) ? r : r.replace('#', '#t-'));
  TOPICS.forEach((s) => {
    add('subject.html?id=' + s.id);
    ['read', 'deeper', 'also'].forEach((f) => split(s[f]).forEach((r) => { if (exists(r)) { add('subject.html?id=' + s.id + '#' + anchor(key(r))); add('subject.html?id=' + s.id + '&card=x&kind=tech&time=1d&b=2#in-' + anchor(key(r))); } }));
    split(s.cases).forEach((r) => add('subject.html?id=' + s.id + '#' + anchor(r)));
    ['read', 'drill', 'say', 'test', 'cases', 'deeper', 'terms', 'sources'].forEach((x) => add('subject.html?id=' + s.id + '#' + x));
  });
  GROUPS.forEach((g) => add('subjects.html#' + g.id));
  W.GUIDE.forEach((g) => add('guide.html#' + g.id));
  Object.keys(GUIDES).forEach((id) => {
    const g = GUIDES[id], at = (h) => add('interview.html?guide=' + id + '#' + h), num = (list, x) => (list || []).forEach((_, i) => at(x + '-' + (i + 1)));
    add('interview.html?guide=' + id);
    ['quick', 'answer', 'topics', 'commands', 'drill', 'patterns', 'scenarios', 'practice', 'answers', 'sources'].forEach(at);
    g.topics.forEach((t) => at('t-' + t.id)); (g.patterns || []).forEach((p) => { at('p-' + p.id); (p.qs || []).forEach((x) => { if (x.id) at(x.id); }); });
    (g.scenarios || []).forEach((s) => at(s.id)); num(g.practice, 'q'); num(g.practice, 'a'); num(g.commands, 'c');
    (g.groups || []).forEach((x) => { if (g.topics.some((t) => t.group === x.id)) at('g-' + x.id); if ((g.scenarios || []).some((s) => s.group === x.id)) at('g-' + x.id + '-cases'); });
    if (g.leadership) { at('principles'); g.leadership.items.forEach((p) => { at('lp-' + p.id); (p.qs || []).forEach((x) => { if (x.id) at(x.id); }); }); }
  });
  JOBS.forEach((j) => { add('prepare.html?job=' + j.id); j.rounds.forEach((r) => add('prepare.html?job=' + j.id + '&round=' + r.id)); W.PLANS.kinds.forEach((k) => add('prepare.html?job=' + j.id + '&kind=' + k.id + '&time=1d#b-2')); });
  W.CARDS.forEach((c) => add('prepare.html?card=' + c.id + '&kind=tech&time=2d'));
  W.ROLES.forEach((r) => ['index.html', 'subjects.html', 'study.html', 'guide.html', 'interview.html', 'prepare.html', 'terms.html', 'quiz.html', 'scenarios.html', 'behavioral.html', 'workstyles.html'].forEach((p) => add(p + '?role=' + r.id)));
  return out;
}

// ---------------------------------------------------------------- the rules, on a small set of made-up data
const small = vm.createContext({ window: {
  SUBJECTS: [
    { id: 'net', list: [{ id: 'dns', read: 'cable#dns cable#p-partial', deeper: 'sup-net support#t-proof linux#boot', cases: 'cable#nsc-1', also: 'web#names' }, { id: 'tls', read: 'cable#tls' }] },
    { id: 'data', list: [{ id: 'sql', read: 'ana-sql', deeper: 'db#joins' }] }
  ],
  MOVED: { parts: { 'cable#old': 'cable#dns' }, topics: { names: 'dns' } },
  PLANS: { kinds: [{ id: 'recruiter' }, { id: 'test' }, { id: 'tech' }, { id: 'final' }], rounds: { fde: { recruiter: 'recruiter', test: 'takehome', tech: 'tech demo', final: 'manager' } } },
  INTERVIEW: { linux: { practice: [{ q: 'The only one that is left', at: 'dns' }], topics: [] }, cable: {
    topics: [{ id: 'dns', group: 'g1' }, { id: 'tls', group: 'g1' }], patterns: [{ id: 'partial', qs: [{ id: 'np-1' }] }], scenarios: [{ id: 'nsc-1', group: 'g1' }],
    practice: [{ q: 'What does a <b>resolver</b> do when the name is unknown to it?', at: 'dns' }, { q: 'Q2', same: 'cable#tls' }, { q: 'Q3' }], commands: [{ rows: [{ c: 'dig +short example.com', at: 'dns' }] }],
    leadership: { items: [{ id: 'dive', qs: [{ id: 'nl-1' }] }] }
  } }
} });
vm.runInContext(fs.readFileSync(path.join(SITE, 'old-links.js'), 'utf8'), small);
// An old address, and the new one. With a third value: the same through fix(), for a reader with that role.
const RULES = [
  ['subject.html?id=dns', 'learn.html?topic=dns'],
  ['subject.html?id=dns#cable-t-dns', 'learn.html?topic=dns&q=cable%23dns'],
  ['subject.html?id=dns#in-sup-net', 'learn.html?topic=dns&q=sup-net'],
  ['subject.html?id=dns#cable-t-tls', 'learn.html?topic=tls&q=cable%23tls'],
  ['subject.html?id=dns#support-t-t-proof', 'learn.html?topic=dns&q=support%23t-proof'],
  ['subject.html?id=dns#cable-nsc-1', 'case.html?id=cable%23nsc-1'],
  ['subject.html?id=dns#cases', 'case.html?topic=dns'],
  ['subject.html?id=tls#cases', 'learn.html?topic=tls'],
  ['subject.html?id=dns#deeper', 'learn.html?topic=dns&more=refs'],
  ['subject.html?id=names', 'learn.html?topic=dns'],
  ['subject.html?id=nothing&role=pm', 'topics.html?role=pm'],
  ['subject.html?id=dns&card=acme-dev&kind=tech&time=1d&b=3&part=2&role=pm', 'learn.html?topic=dns&card=acme-dev&kind=tech&time=1d&role=pm'],
  ['subject.html?id=dns&job=fde&round=demo&role=solutions', 'learn.html?topic=dns&job=fde&kind=tech&role=solutions'],
  ['subject.html?id=dns&t=net&find=name+server&src=https%3A%2F%2Fexample.com%2Fa', 'learn.html?topic=dns&find=name+server&src=https%3A%2F%2Fexample.com%2Fa&t=net'],
  ['guide.html#sup-net', 'learn.html?topic=dns&q=sup-net'],
  ['guide.html?role=analyst#sql', 'learn.html?topic=sql&q=ana-sql&role=analyst'],
  ['guide.html', 'topics.html'],
  ['interview.html?guide=cable&amp;role=support#t-old', 'learn.html?topic=dns&q=cable%23dns&role=support'],
  ['interview.html?role=support#t-tls', 'learn.html?topic=tls&q=cable%23tls&role=support'],
  ['interview.html?guide=cable#p-partial', 'learn.html?topic=dns&q=cable%23p-partial'],
  ['interview.html?guide=cable#np-1', 'learn.html?topic=dns&q=cable%23p-partial'],
  ['interview.html?guide=web#t-names', 'learn.html?topic=dns'],
  ['interview.html?guide=cable#nsc-1', 'case.html?id=cable%23nsc-1'],
  ['interview.html?guide=cable#q-1', 'learn.html?topic=dns&more=short&find=What+does+a+resolver+do+when+the+name'],
  ['interview.html?guide=cable#a-2', 'learn.html?topic=tls&q=cable%23tls'],
  ['interview.html?guide=cable#q-3', 'topics.html#net'],
  ['interview.html?guide=linux#q-1', 'topics.html#net'],
  ['interview.html?guide=cable#c-1', 'learn.html?topic=dns&more=cmds&find=dig+%2Bshort+example.com'],
  ['interview.html?guide=cable#g-g1-cases', 'case.html?id=cable%23nsc-1'],
  ['interview.html?guide=cable#lp-dive', 'behavioral.html?employer=amazon'],
  ['interview.html?guide=cable#quick', 'topics.html#net'],
  ['prepare.html?card=acme-dev&kind=final&time=4h&role=pm#b-2', 'plan.html?card=acme-dev&kind=final&time=4h&role=pm'],
  ['prepare.html?mix=Two%20jobs&time=2d', 'plan.html?mix=Two+jobs&time=2d'],
  ['prepare.html?job=fde&round=takehome', 'plan.html?job=fde&kind=test'],
  ['prepare.html?job=fde', 'plan.html?job=fde&kind=tech'],
  ['prepare.html', 'index.html'],
  ['subjects.html?find=mtu', 'topics.html?q=mtu'],
  ['subjects.html#data', 'topics.html#data'],
  ['study.html?role=pm', 'practice.html?role=pm'],
  ['index.html?role=pm#background', 'index.html?role=pm'],
  ['home.html?also=1&job=fde&kind=tech', 'index.html?also=1&job=fde&kind=tech'],
  ['http://192.168.1.5:8080/site/subject.html?id=dns', 'http://192.168.1.5:8080/site/learn.html?topic=dns'],
  ['../../site/guide.html#sup-net', '../../site/learn.html?topic=dns&q=sup-net'],
  ['quiz.html?subjects=names,tls&count=10&start=1', 'quiz.html?subjects=dns,tls&count=10&start=1'],
  ['https://example.com/site/guide.html#sup-net', 'https://example.com/site/guide.html#sup-net'],
  ['https://docs.example.com/index.html', 'https://docs.example.com/index.html'],
  ['terms.html#g-dns', 'terms.html#g-dns'], ['#sup-net', '#sup-net'], ['mailto:a@example.com', 'mailto:a@example.com'],
  ['guide.html?role=analyst#ana-sql', 'learn.html?topic=sql&q=ana-sql&role=pm', 'pm'],
  ['prepare.html?job=fde&kind=tech&time=1d&role=solutions', 'plan.html?job=fde&kind=tech&time=1d&role=solutions', 'pm'],
  ['quiz.html?topics=sql&start=1', 'quiz.html?topics=sql&start=1&role=pm', 'pm'],
  ['quiz.html?topics=sql&role=analyst', 'quiz.html?topics=sql&role=analyst', 'pm'],
  ['terms.html?topic=sql&brief=1', 'terms.html?topic=sql&brief=1&scope=all&role=pm', 'pm'],
  ['terms.html?topic=sql', 'terms.html?topic=sql&role=all', 'all'],
  ['#top', '#top', 'pm']
];
function rules() {
  const L = small.window.OldLinks;
  return RULES.map(([a, b, role]) => [a, b, role ? L.fixed(a, role) : L.to(a)]).filter((x) => x[1] !== x[2]);
}

// ---------------------------------------------------------------- run
module.exports = { W, O, collect, bookmarks, faults };
if (require.main === module) {
  let fail = 0;
  const seen = {}, check = (href) => seen[href] || (seen[href] = faults(href)), num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  const say = (ok, name) => { if (!ok) fail++; console.log((ok ? 'ok    ' : 'FAIL  ') + name); };
  const links = collect(), causes = {};
  Object.keys(SETS).forEach((set) => {
    const mine = links.filter((l) => l.set === set), broken = mine.filter((l) => check(l.href).length);
    say(!broken.length, set + ': ' + num(mine.length) + ' links in ' + num(new Set(mine.map((l) => l.file)).size) + ' files' + (broken.length ? ', ' + num(broken.length) + ' broken' : ''));
    broken.forEach((l) => check(l.href).forEach(([cause, x]) => { (causes[cause] = causes[cause] || []).push(l.file + ':' + l.line + '  ' + l.href + '  (' + x + ')'); }));
  });
  Object.keys(causes).sort((a, b) => causes[b].length - causes[a].length).forEach((c) => { console.log('\n' + num(causes[c].length) + ' to ' + c + ':'); causes[c].forEach((x) => console.log('  ' + x)); });
  if (Object.keys(causes).length) console.log('');

  const wrong = rules();
  say(!wrong.length, 'the ' + RULES.length + ' rules for old addresses');
  wrong.forEach(([a, b, c]) => console.log('  ' + a + '\n    gives ' + c + '\n    not   ' + b));
  const old = bookmarks(), dead = old.map((h) => [h, check(h.replace('card=x&', ''))]).filter((x) => x[1].length);
  say(!dead.length, 'addresses that the old pages had: ' + num(old.length) + (dead.length ? ', ' + num(dead.length) + ' lead nowhere' : ''));
  dead.forEach(([h, f]) => console.log('  ' + h + '  (' + f.map((x) => x.join(': ')).join('; ') + ')'));
  // A link to a text must open that text, or the topic that says it better (field also).
  const lost = Object.keys(told).concat(Object.keys(deeper)).filter((r) => { const p = O.place(r); return !p || p.q !== r || !(told[r] || deeper[r]).includes(p.topic); });
  say(!lost.length, 'each question opens in a topic that lists it' + (lost.length ? ': not ' + lost.slice(0, 10).join(', ') : ''));
  const none = Object.keys(told).concat(Object.keys(deeper)).filter((r) => !exists(r)).concat(Object.keys(cases).filter((r) => !caseExists(r)));
  say(!none.length, 'each question and task that a topic lists exists' + (none.length ? ': not ' + none.slice(0, 10).join(', ') : ''));
  const nowhere = Object.keys(W.PLACES || {}).filter((k) => !O.place(k));
  say(!nowhere.length, 'every text of the guides has a topic' + (nowhere.length ? ': not ' + nowhere.slice(0, 20).join(', ') : ''));
  if (Object.keys(early).length) console.log('\nNot built yet: ' + Object.keys(early).join(', '));
  if (process.argv.includes('--list')) [...new Set(links.map((l) => l.href))].filter((h) => O.read(h).old).sort().forEach((h) => console.log(h + '  ->  ' + O.to(h)));
  console.log(fail ? '\n' + fail + ' checks failed.' : '\nAll links work.');
  process.exit(fail ? 1 : 0);
}
