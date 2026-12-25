// Tests the last-10-minutes page (site/brief.html and site/brief.js): the functions that draw it run here with the site's own data
// and a stand-in for the browser, as in tests/plan-page-test.js (jsdom is not installed). Run from the repository root:
//   node tests/brief-test.js          add --cues to print every cue
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const SCRIPTS = {};
const code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.join(SITE, f), 'utf8'), { filename: f }));
// page(address, box, cards): the global object of a page opened at that address, with every data file of the answers loaded.
function page(address, box, cards) {
  const u = new URL('http://localhost:8080/site/' + address), node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  box = box || {};
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {}, fetch: () => new Promise(() => {}),
    location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href, origin: u.origin },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    document: { createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, head: node(), body: node(), documentElement: node(), title: '', readyState: 'complete' } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => code(f).runInContext(w);
  ['data/files.js', 'common.js'].forEach(w.run);
  const done = new Set();
  Object.keys(w.DATA_FILES).forEach((k) => w.DATA_FILES[k].forEach((f) => { if (!done.has(f) && !/card\//.test(f)) { done.add(f); w.run(f); } }));
  cards.forEach((id) => w.run('data/card/' + id + '.js'));
  ['data/asked.js', 'map.js', 'plan.js', 'learn/review.js', 'sections.js', 'interview.js', 'ask.js', 'stories.js', 'brief.js'].forEach(w.run);
  return w;
}
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const KINDS = ['recruiter', 'test', 'tech', 'final'];
const CARDS = ['chainguard-technical-support-engineer', 'kin-insurance-revenue-operations-analyst-ai-agents'];
const box = {}, W = page('brief.html', box, CARDS), B = W.BriefPage, SP = W.StudyPlan, A = W.Ask, M = W.StudyMap;
const families = [].concat(...W.PATHS.groups.map((g) => g.jobs));
check('every job family is tested', families.length >= 23 && families.length === W.PATHS.jobs.length, families.length);

const plans = [];
families.forEach((job) => KINDS.forEach((kind) => plans.push({ job, kind, time: '1d', role: M.job(job).role })));
CARDS.forEach((card) => KINDS.forEach((kind) => plans.push({ card, job: SP.card(card).job, kind, time: '1d', role: M.job(SP.card(card).job).role })));

const bad = { top: [], cue: [], primary: [], ask: [], words: [], html: [], stories: [], check: [] }, cues = new Map();
const BACK = /^(this|that|these|those|it|its|they|their|then|so|and|but|or|also|because|which|such|here|second|finally|next|otherwise|instead|same)\b/i;
const beh = { stories: { 'all-b07': { s: 'The release team and I disagreed about a date. More.' }, 'all-b02': { a: 'My introduction' }, 'pm-s09': { title: 'The wrong report', s: 'x' }, 'all-b06': { s: '  ' } }, bank: [{ id: 'k1', title: 'Night <migration>', st: 'x' }] };
let fallback = 0;
plans.forEach((o) => {
  const name = (o.card || o.job) + ' ' + o.kind, p = B.picks(o);
  if (p.top.length < 6 || p.top.length > 8 || new Set(p.top).size !== p.top.length) bad.top.push(name + ' ' + p.top.length);
  p.top.forEach((r) => {
    const q = A.q(r, o), c = B.cue(q), n = c.split(/\s+/).filter((x) => x && x !== '·').length;
    if (!cues.has(r)) { cues.set(r, c); if (c === q.title) fallback++; }
    if (!n || n > 12 || BACK.test(c) || /[:;,]$/.test(c) || /<|\[\[|\*\*|`|&[a-z]+;/.test(c)) bad.cue.push(r + ': ' + c);
  });
  [{}, beh].forEach((b, i) => {
    const h = B.body(o, b), t = plain(h.replace(/<div class="short">[\s\S]*?<\/div><\/details>/g, ''));
    if (/class="btn primary/.test(h) || !/<button class="btn noprint" type="button" data-print>/.test(h)) bad.primary.push(name);
    if (/undefined|\[object|\bNaN\b/.test(t)) bad.html.push(name);
    if (/[\u2013\u2014]/.test(t) || /\b(study guide|interview guide|scenario|more important|can skip)\b/i.test(t)) bad.words.push(name + ': ' + (/.{0,40}(?:[\u2013\u2014]|study guide|interview guide|scenario|more important|can skip).{0,30}/i.exec(t) || [''])[0]);
    if (o.kind === 'test') { if (/Your stories|Have an answer ready|>Ask them</.test(h)) bad.stories.push(name); }
    else if (i ? !/Your stories/.test(h) || !h.includes('Night &lt;migration&gt;') : !/Have an answer ready/.test(h) || !/behavioral\.html\?q=all-b04/.test(h)) bad.stories.push(name);
  });
  const ask = B.ask(o, o.kind, o.job);
  if (ask.length !== 3 || ask.some((x) => !x || /\[|undefined/.test(x))) bad.ask.push(name + ' ' + ask.length);
  const want = { recruiter: 'Phone call', test: 'Online test', tech: 'Video call', final: 'Video call' }[o.kind];
  if (!B.body(o, {}).includes('<span data-mode-name>' + want + '</span>')) bad.check.push(name);
});
check(plans.length + ' plans: 6 to 8 questions, each once', !bad.top.length, bad.top.slice(0, 4));
check(cues.size + ' cues: 1 to 12 words, no pointing back, no markup', !bad.cue.length, bad.cue.slice(0, 6));
check('most cues come from the answer, not the topic name (' + fallback + ' names)', fallback < cues.size / 5);
check('nothing to do but read: Print is no main button, and a phone does not show it', !bad.primary.length && /@media screen and \(max-width: 40rem\) \{[^@]*\.head \[data-print\] \{ display: none; \}/.test(fs.readFileSync(path.join(SITE, 'brief.html'), 'utf8')), bad.primary.slice(0, 4));
check('three questions to ask', !bad.ask.length, bad.ask.slice(0, 4));
check('in a technical round the first one is the same for every job', new Set(families.map((job) => B.ask({ job }, 'tech', job)[0])).size === 1, families.map((job) => B.ask({ job }, 'tech', job)[0])[0]);
check('no broken text', !bad.html.length, bad.html.slice(0, 4));
check('no old words or dashes', !bad.words.length, bad.words.slice(0, 4));
check('stories: own titles, else three questions, none for an online test', !bad.stories.length, bad.stories.slice(0, 4));
check('checklist follows the round', !bad.check.length, bad.check.slice(0, 4));

const card = B.ask({ card: CARDS[0] }, 'tech', 'support');
check('an employer card gives its own questions, without quotes', /posting|on-call/.test(card.join(' ')) && !/^"/.test(card[0]), card[0]);
const T = W.Stories, s = T.ready('recruiter', 'all', 5, [], beh).map((x) => x.name);
check('recruiter call: the introduction comes first', s[0] === 'My introduction', s);
const t = T.ready('tech', 'all', 5, [], beh).map((x) => x.name);
check('technical round: work stories first, an empty one is left out', t[0] === 'The release team and I disagreed about a date' && t.length === 4, t);
check('at most 5 stories', T.ready('tech', 'all', 5, [], { bank: Array.from({ length: 9 }, (_, i) => ({ id: 'k' + i, title: 'S' + i, st: 'x' })) }).length === 5);
{
  // A written answer stands in the place of the general one, in the reader's words, and not a second time under "Your stories".
  const rec = plans.filter((x) => x.job === 'support' && x.kind === 'recruiter')[0], first = plain((/<li><details>[\s\S]*?Tell me about yourself[\s\S]*?<\/details><\/li>/.exec(B.body(rec, beh)) || [''])[0]), none = plain((/<li><details>[\s\S]*?Tell me about yourself[\s\S]*?<\/details><\/li>/.exec(B.body(rec, {})) || [''])[0]);
  check('the own answer comes in the place of the one with blanks', /^Tell me about yourself\. My introduction /.test(first) && !/\[your title\]/.test(first) && /\[your title\]/.test(none), first.slice(0, 200));
  check('... and only once', B.body(rec, beh).split('My introduction').length === 3 && !/Your stories[\s\S]*My introduction/.test(B.body(rec, beh)), B.body(rec, beh).split('My introduction').length - 1);
  check('the first five words of each part help to remember it', T.cue('hire#conflict', beh) === 'The release team and I' && T.cue('hire#conflict', {}) === '' && T.cue('network#dns', beh) === '', T.cue('hire#conflict', beh));
}

const o = plans.filter((x) => x.job === 'support' && x.kind === 'tech')[0], top = B.picks(o).top;
const rest = A.list(o).map((x) => x.ref).filter((r) => !top.includes(r)).slice(0, 7);
rest.concat(top[0]).forEach((r) => A.rate(r, 'again'));
const again = B.picks(o).again;
check('rated Not yet: at most 5, not the ones shown above', again.length === 5 && !again.some((r) => top.includes(r)), again);
check('a top question rated Not yet has the mark', B.body(o, {}).includes('class="flag">Not yet'));

check('no plan opened: null', SP.recent() === null);
SP.remember({ job: 'support', kind: 'tech', time: '1d' });
check('the last plan comes back', SP.recent() && SP.recent().job === 'support' && SP.recent().kind === 'tech');
SP.remember({ card: CARDS[1], job: SP.card(CARDS[1]).job, kind: 'final', time: '2d' });
check('the last plan of an employer card comes back', SP.recent() && SP.recent().card === CARDS[1]);

// A plan with a focus is a saved plan, and its address has only its name. It keeps the employer's questions, and its job when the card has none.
{
  const id = CARDS[0], o = { card: id, job: SP.card(id).job, kind: 'final', time: '1d' }, them = (x) => plain(/Ask them<\/h2>([\s\S]*?)<\/section>/.exec(B.body(x, {}))[1]);
  SP.saveMix({ name: 'With a tool', card: id, kind: 'final', tools: ['aws'] });
  const both = () => [them(o), them({ mix: 'With a tool', time: '1d' })], own = both(), ask = W.CARD[id].ask;
  check('a saved plan of an employer has the same questions to ask', own[0] === own[1] && own[0].length > 80, own[1]);
  W.CARD[id].ask = []; const bare = both(); W.CARD[id].ask = ask;
  check('and without questions on the card, those of its job', bare[0] === bare[1] && /customer problems/.test(bare[0]), bare.join(' | '));
}

// The last of the questions to ask them names the work of the job (work in data/paths.js).
{
  const bare = W.PATHS.jobs.filter((j) => j.id !== 'calls' && !(j.work && B.ask({ job: j.id, kind: 'final' }, 'final', j.id).includes('Which of ' + j.work + ' would I take on first?'))).map((j) => j.id);
  check('each job has its own words for its work, and the question uses them', !bare.length, bare);
}

if (process.argv.includes('--cues')) cues.forEach((c, r) => console.log(r + '\t' + c));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
