// Lists the slow spots of the short plans (site/plan.js), for the work that writes short answers. A plan shows each part's
// short answer first and folds the rest, and its times assume that the short answer can be said in about 30 seconds, which is
// about 75 words. This lists, for every subject that some plan teaches:
//   topics      whose short answer (short, else what) is over 75 words, or ends in a dangling "Sources:" line
//   follow-ups  (a topic's next list, said out loud in a plan) whose answer is over 75 words
//   sections    with no "In one minute" version, or one over 75 words
//   patterns    with no frame, or a frame over 75 words
//   questions   quiz questions whose right answer is over 40 words or whose explanation is over 75 words
//   subjects    that a plan has to split (more than set.learnMost minutes), that have no quiz, that hide More important parts
//               under "More, if there is time" (a plan never shows those; repeats folded on purpose are in REPEATS below), or
//               that have nothing for a plan to teach
// Each line says how early the part comes: "1h" when some 1-hour plan teaches it, else the number of 2-day plans that do.
// Run from the repository root: node tools/plan-gaps.js            prints the counts
//                               node tools/plan-gaps.js --md FILE  also writes the whole list as Markdown
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SITE = path.join(ROOT, 'site');
const { find } = require('./subject-picks.js');

// ---------------------------------------------------------------- load the site the way a page does
function load() {
  const ctx = vm.createContext({ window: {}, console: console }), W = ctx.window;
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), ctx, { filename: f });
  run('data/files.js');
  Object.keys(W.DATA_FILES).forEach((k) => W.DATA_FILES[k].forEach((f) => { if (fs.existsSync(path.join(SITE, f))) run(f); }));
  run('map.js'); run('plan.js');
  (W.CARDS || []).forEach((c) => { if (fs.existsSync(path.join(SITE, 'data', 'card', c.id + '.js'))) run('data/card/' + c.id + '.js'); });
  return W;
}
const LONG = 75, LONG_OPTION = 40;
// More important topics and patterns folded on purpose: each repeats what the subject already shows in its read list, from
// another guide. Everything else that is More important belongs in read, or in a subject of its own.
const REPEATS = ('bi#code web#code-python network#stories support#y-stories devops#ai se#unfamiliar bi#p-numbers design#agents design#guardrails bi#quality ' +
  'bi#case aieng#r-explain devops#ticket linux#textlogs support#u-angry bi#p-models web#api-codes design#llmwork se#loopse se#ask network#req ' +
  'support#r-role network#deeper network#review web#web-cache').split(' ');
function words(s) {
  return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\[\[[^\]]*\]\]/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}
function text(x) { return Array.isArray(x) ? x.join(' ') : String(x || ''); }
const dangling = (s) => /(sources?|source for [^:]*|sources for [^:]*):\s*$/i.test(text(s).replace(/<[^>]+>/g, '').trim());
// What a plan shows first of a study guide section: its short part (written in parts, see tools/study-modes.js), else its
// "In one minute" version: its summary, or its callout.
function oneMinute(sec) {
  const parts = (sec.blocks || []).filter((b) => b.part === 'short');
  if (parts.length) return parts.map((b) => [].concat(b.p || [], b.ul || [], b.ol || []).join(' ')).join(' ');
  if (sec.summary) return text(sec.summary);
  const m = /<div class="callout">\s*<span class="label">\s*In one minute\s*<\/span>([\s\S]*?)<\/div>/i.exec(sec.html || '');
  return m ? m[1] : null;
}

function gaps(W) {
  const SP = W.StudyPlan, M = W.StudyMap, S = W.PLANS.set, kinds = W.PLANS.kinds.map((k) => k.id);
  const sources = W.PATHS.jobs.map((j) => ({ job: j.id })).concat((W.CARDS || []).map((c) => ({ card: c.id })));
  // How early each subject comes: in a 1-hour plan, and in how many 2-day plans.
  const hour = new Set(), plans = {}, left = new Set(), taught = new Set();
  sources.forEach((o) => kinds.forEach((k) => {
    const h = SP.build(Object.assign({ kind: k, time: '1h' }, o)), d = SP.build(Object.assign({ kind: k, time: '2d' }, o));
    if (h) h.used.forEach((id) => hour.add(id));
    if (d) { d.used.forEach((id) => { plans[id] = (plans[id] || 0) + 1; taught.add(id); }); d.left.forEach((id) => left.add(id)); }
  }));
  const when = (id) => hour.has(id) ? '1h' : String(plans[id] || 0);
  const order = (a, b) => (hour.has(b.subject) - hour.has(a.subject)) || ((plans[b.subject] || 0) - (plans[a.subject] || 0)) || a.subject.localeCompare(b.subject);
  const out = { topics: [], follow: [], sections: [], patterns: [], questions: [], split: [], noquiz: [], hidden: [], empty: [], never: [] };
  const Q = {}; (W.QUESTIONS || []).forEach((q) => { Q[q.id] = q; });
  const seen = new Set();
  Array.from(taught).sort().forEach((id) => {
    const s = M.subject(id), k = M.picks(id), refs = M.split(s.read).map((r) => find(W, r)).filter(Boolean);
    const most = refs.filter((f) => f.kind !== 'topic' || f.imp === 'more'), mine = most.length ? most : refs;
    if (!mine.length) out.empty.push({ subject: id });
    mine.forEach((f) => {
      if (seen.has(f.at)) return; seen.add(f.at);
      const x = f.x, row = { subject: id, ref: f.at, title: x.title || x.name || '' };
      if (f.kind === 'topic') {
        const short = x.short || x.what, n = words(short);
        if (n > LONG || dangling(short)) out.topics.push(Object.assign(row, { words: n, dangling: dangling(short) }));
        (x.next || []).forEach((y, i) => { const m = words(y.a); if (m > LONG) out.follow.push({ subject: id, ref: f.at + ' follow-up ' + (i + 1), title: y.q, words: m }); });
      } else if (f.kind === 'section') {
        const one = oneMinute(x), n = one == null ? null : words(one);
        if (n == null || n > LONG || dangling(x.html)) out.sections.push(Object.assign(row, { words: n, dangling: dangling(x.html) }));
      } else if (f.kind === 'pattern') {
        const n = x.frame ? words(x.frame) : null;
        if (n == null || n > LONG) out.patterns.push(Object.assign(row, { words: n }));
      }
    });
    M.split(k.q).forEach((qid) => {
      const q = Q[qid];
      if (!q || seen.has('q ' + qid)) return; seen.add('q ' + qid);
      const right = (q.a || []).map((i) => (q.o || [])[i]).join(' '), r = words(right), e = words(q.e);
      if (r > LONG_OPTION || e > LONG) out.questions.push({ subject: id, ref: qid, title: q.q, words: r, explain: e });
    });
    const ps = SP.parts(id);
    if (ps.length > 1) out.split.push({ subject: id, parts: ps.length, minutes: SP.pieces(id, 'all').reduce((a, p) => a + p.learn, 0) });
    if (!M.split(k.q).length) out.noquiz.push({ subject: id });
    const hid = M.split(s.deeper).filter((r) => REPEATS.indexOf(r) < 0).map((r) => find(W, r)).filter((f) => f && (f.kind === 'pattern' || f.imp === 'more'));
    if (hid.length) out.hidden.push({ subject: id, refs: hid.map((f) => f.at) });
  });
  left.forEach((id) => { if (!taught.has(id)) out.never.push({ subject: id }); });
  Object.keys(out).forEach((k) => out[k].sort(order));
  return { out, when, S, taught: taught.size };
}

function markdown(g) {
  const { out, when } = g, L = [];
  const head = (t, n, about) => { L.push('', '## ' + t + ' (' + n + ')', '', about, ''); };
  const line = (r, rest) => L.push('- [' + when(r.subject) + '] `' + r.subject + '` ' + (r.ref ? '`' + r.ref + '` ' : '') + (r.title ? r.title.replace(/\s+/g, ' ').slice(0, 110) + ' ' : '') + (rest || ''));
  L.push('# Slow spots in the short plans', '', 'Written by `node tools/plan-gaps.js --md`. [1h] marks a part that some 1-hour plan teaches; otherwise the number is how many 2-day plans teach it. Fix the 1h ones first. ' + g.taught + ' subjects are in some plan.');
  head('Topics whose short answer is over 30 seconds', out.topics.length, 'A plan shows the topic\'s `what` (or `short`) first. Make it the answer to its question, in 75 words or fewer, and move the rest under the folded details.');
  out.topics.forEach((r) => line(r, '(' + r.words + ' words' + (r.dangling ? ', ends in a dangling sources line' : '') + ')'));
  head('Study guide sections with no short version', out.sections.length, 'A plan shows the "In one minute" box first and folds the rest. Write one, or cut it to 75 words.');
  out.sections.forEach((r) => line(r, '(' + (r.words == null ? 'no one-minute version' : r.words + ' words') + (r.dangling ? ', ends in a dangling sources line' : '') + ')'));
  head('Patterns with no short frame', out.patterns.length, 'The frame is what to say first. Keep it to 75 words.');
  out.patterns.forEach((r) => line(r, '(' + (r.words == null ? 'no frame' : r.words + ' words') + ')'));
  head('Follow-up answers over 30 seconds', out.follow.length, 'Said out loud after the quiz. Cut each to 75 words, or split it into two follow-ups.');
  out.follow.forEach((r) => line(r, '(' + r.words + ' words)'));
  head('Quiz questions with a long right answer or explanation', out.questions.length, 'Right answer over ' + LONG_OPTION + ' words, or explanation over ' + LONG + '.');
  out.questions.forEach((r) => line(r, '(right answer ' + r.words + ' words, explanation ' + r.explain + ')'));
  head('Subjects a plan has to split', out.split.length, 'More than ' + g.S.learnMost + ' minutes of More important reading. Shorter texts, or two subjects.');
  out.split.forEach((r) => line(r, '(' + r.parts + ' parts, ' + r.minutes + ' min)'));
  head('Subjects with no quiz', out.noquiz.length, 'A block tests itself right away. These subjects give it no questions.');
  out.noquiz.forEach((r) => line(r));
  head('More important parts hidden under "More, if there is time"', out.hidden.length, 'A plan never shows the deeper list. Move these into the subject\'s read list, or tag them Less important.');
  out.hidden.forEach((r) => line(r, r.refs.map((x) => '`' + x + '`').join(', ')));
  head('Subjects with nothing for a plan to teach', out.empty.length, 'Its read list is empty.');
  out.empty.forEach((r) => line(r));
  head('Important subjects that no 2-day plan reaches', out.never.length, 'Tagged More important on a sheet, but left out of every plan for lack of time.');
  out.never.forEach((r) => line(r));
  return L.join('\n') + '\n';
}

module.exports = { load, gaps, markdown, words };

if (require.main === module) {
  const g = gaps(load()), o = g.out, at = process.argv.indexOf('--md');
  const hour = (list) => list.filter((r) => g.when(r.subject) === '1h').length;
  console.log(g.taught + ' subjects are in some plan. In brackets: how many of them are in a 1-hour plan.');
  [['topics', 'topics with a short answer over 30 seconds'], ['sections', 'sections with no short version'], ['patterns', 'patterns with no short frame'],
    ['follow', 'follow-up answers over 30 seconds'], ['questions', 'quiz questions with a long right answer or explanation'], ['split', 'subjects a plan has to split'],
    ['noquiz', 'subjects with no quiz'], ['hidden', 'subjects with More important parts hidden'], ['empty', 'subjects with nothing to teach'], ['never', 'important subjects no plan reaches']]
    .forEach(([k, name]) => console.log(String(o[k].length).padStart(5) + ' ' + name + ' (' + hour(o[k]) + ')'));
  if (at > 0 && process.argv[at + 1]) { fs.writeFileSync(process.argv[at + 1], markdown(g)); console.log('Wrote ' + process.argv[at + 1]); }
}
