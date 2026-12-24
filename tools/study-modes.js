// The two study modes of the site, quick review and deep dive (site/interview.js for interview topics, site/sections.js for
// study guide sections, the switch on site/subject.html), and what they still lack.
//
// For every item that a subject reads (data/subjects.js read: interview topics, question patterns, study guide sections) it
// lists the parts each mode needs that the item does not have yet:
//   quick review  topic:   a short answer (short; until it exists the page shows what), follow-ups (next), traps (breaks)
//                          and key points to tick (points).
//                 section: the parts short, points, followups and trap (the study modes format note); until they exist the
//                          page asks for the "In one minute" version (summary), so a section without one has nothing to say
//                          first. check: 3 questions to say out loud.
//   deep dive     topic:   why it is asked (why) and how it works (table, more, ex, cmds or deep).
//                 section: the deep parts, for a section written in parts.
// It also measures one item in each mode, before and after the modes: the words a reader sees (closed parts are not counted,
// except the answers a mode says to open after saying them), read at 200 words a minute, plus 1 minute to say the main answer
// out loud and half a minute for each follow-up said. Before: the plan view (the short answer first, the rest closed) and the
// whole topic. After: quick review and deep dive. --jobs measures the items of 3 real jobs (research note 49).
// Run from the repository root: node tools/study-modes.js            prints the counts
//                               node tools/study-modes.js --md FILE  also writes the lists as Markdown
//                               node tools/study-modes.js --jobs     also prints the times for the 3 jobs
'use strict';
const fs = require('fs'), path = require('path');
const { load } = require('./plan-gaps.js');
const { find } = require('./subject-picks.js');

const WPM = 200, SAY = 1, FOLLOW = 0.5;
// Every word in a value: a string, or the strings inside an array or object (tags and [[term]] marks left out).
function wordsOf(x) {
  if (x == null) return 0;
  if (typeof x === 'string') return x.replace(/<[^>]+>/g, ' ').replace(/\[\[[^\]|]*\|?([^\]]*)\]\]/g, ' $1 ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  if (Array.isArray(x)) return x.reduce((a, y) => a + wordsOf(y), 0);
  if (typeof x === 'object') return Object.keys(x).reduce((a, k) => a + (k === 'part' || k === 'tier' || k === 'id' ? 0 : wordsOf(x[k])), 0);
  return 0;
}
const has = (x) => Array.isArray(x) ? x.length > 0 : !!x;
// The "In one minute" version of a section: its summary, or the callout in its html.
function oneMinute(sec) {
  if (sec.summary) return sec.summary;
  const m = /<div class="callout">\s*<span class="label">\s*In one minute\s*<\/span>([\s\S]*?)<\/div>/i.exec(sec.html || '');
  return m ? m[1] : null;
}
function byPart(sec) {
  const o = { short: [], points: [], who: [], followups: [], trap: [], deep: [], other: [] };
  (sec.blocks || []).forEach((b) => (o[b.part] || o.other).push(b));
  return o;
}
const followCount = (bs) => bs.reduce((a, b) => a + (b.ul || b.ol || []).length, 0);

// ---------------------------------------------------------------- what an item lacks
function lacksTopic(t) {
  const quick = [], deep = [];
  if (!t.short) quick.push('short');
  else if (wordsOf(t.short) > 75) quick.push('short over 75 words');
  if (!has(t.next)) quick.push('follow-ups');
  if (!has(t.breaks)) quick.push('traps');
  if (!has(t.points)) quick.push('points');
  if (!t.why) deep.push('why');
  if (!has(t.table) && !has(t.more) && !t.ex && !has(t.cmds) && !has(t.deep)) deep.push('how it works');
  return { quick, deep };
}
function lacksSection(sec) {
  const quick = [], deep = [], o = byPart(sec), parts = o.short.length || o.points.length;
  if (!parts) {
    quick.push('parts');
    if (!oneMinute(sec)) quick.push('one-minute version');
  } else {
    if (!o.short.length) quick.push('short');
    if (!o.points.length) quick.push('points');
    if (!followCount(o.followups)) quick.push('follow-ups');
    if (!o.trap.length) quick.push('traps');
    if (!o.deep.length && !sec.html) deep.push('deep parts'); // a section in html: its html is the deep dive
  }
  if ((sec.check || []).length < 3) quick.push('check');
  return { quick, deep };
}

// ---------------------------------------------------------------- how long one item takes in each layout
function min(words, said) { return Math.round((words / WPM + said) * 10) / 10; }
function timeTopic(t) {
  const title = wordsOf(t.title), q = wordsOf(t.q), what = wordsOf(t.what), short = wordsOf(t.short), body = wordsOf([t.table, t.more, t.ex, t.breaks, t.checks, t.cmds]);
  const next = (t.next || []).length, nextW = wordsOf(t.next), traps3 = wordsOf((t.breaks || []).slice(0, 3));
  return {
    // Before. The plan view: the short answer (short, else what) above the question, the rest closed. The whole topic: what, how
    // it works and the follow-ups open, the model answer and the deeper points closed.
    plan: min(title + (t.short ? short : what) + q, SAY),
    whole: min(title + what + body + nextW + q, SAY),
    // After. Quick review: the question, then (opened after saying it) the short answer, the follow-ups with their answers,
    // and the first 3 traps; the deep dive closed. Deep dive: what, why, how it works and the deeper points, then the test.
    quick: min(title + q + (t.short ? short : what) + nextW + traps3, SAY + FOLLOW * next),
    // In a plan the quick review keeps the follow-ups closed: the block's last step says them, after its quiz.
    quickPlan: min(title + q + (t.short ? short : what) + traps3, SAY),
    deep: min(title + what + wordsOf(t.why) + body + wordsOf(t.deep) + q + short + wordsOf(t.a) + nextW, SAY + FOLLOW * next)
  };
}
function timeSection(sec) {
  const title = wordsOf(sec.title), all = wordsOf([sec.blocks, sec.html]) + wordsOf(sec.summary), one = wordsOf(oneMinute(sec)), o = byPart(sec);
  const parts = o.short.length || o.points.length, nf = followCount(o.followups);
  const quick = parts ? wordsOf([o.short, o.points, o.who, o.followups, o.trap, o.other]) : one + wordsOf((sec.blocks || []).filter((b) => b.trap));
  const quickPlan = parts ? wordsOf([o.short, o.points, o.who, o.trap, o.other]) : quick;
  return { plan: min(title + one, one ? SAY : 0), whole: min(title + all, 0), quick: min(title + quick, (parts || one ? SAY : 0) + FOLLOW * nf), quickPlan: min(title + quickPlan, parts || one ? SAY : 0), deep: min(title + all, (parts ? SAY : 0) + FOLLOW * nf) };
}
function timePattern(p) { const w = wordsOf([p.name, p.ask, p.frame, p.word, p.table, p.qs]), m = min(w, SAY); return { plan: m, whole: m, quick: m, quickPlan: m, deep: m }; }

// ---------------------------------------------------------------- every item that a subject reads
function items(W) {
  const M = W.StudyMap, out = [], seen = new Set();
  (W.SUBJECTS || []).forEach((g) => g.list.forEach((s) => M.split(s.read).forEach((ref) => {
    if (seen.has(ref)) return;
    seen.add(ref);
    const f = find(W, ref);
    if (!f) return;
    const x = f.kind === 'section' ? (W.GUIDE || []).filter((y) => y.id === ref)[0] : f.kind === 'topic' ? f.x : f.x;
    out.push({ ref, subject: s.id, kind: f.kind, imp: f.imp, x });
  })));
  return out;
}
function lacks(W) {
  return items(W).map((it) => {
    if (it.kind === 'topic') return Object.assign(it, lacksTopic(it.x), { time: timeTopic(it.x) });
    if (it.kind === 'section') return Object.assign(it, lacksSection(it.x), { time: timeSection(it.x) });
    return Object.assign(it, { quick: [], deep: [], time: timePattern(it.x) });
  });
}
function counts(list) {
  const c = { items: list.length, topics: 0, sections: 0, patterns: 0, quickReady: 0, deepReady: 0, need: {} };
  list.forEach((it) => {
    c[it.kind + 's']++;
    if (!it.quick.length) c.quickReady++;
    if (!it.deep.length) c.deepReady++;
    it.quick.concat(it.deep).forEach((k) => { const key = it.kind + ': ' + k; c.need[key] = (c.need[key] || 0) + 1; });
  });
  return c;
}

// ---------------------------------------------------------------- the 3 jobs
const JOBS = [{ job: 'aws-support', name: 'Amazon, AWS support (job family)' }, { card: 'elevenlabs-forward-deployed-engineer', name: 'ElevenLabs, forward deployed engineer' }, { card: 'coresite-data-center-capacity-analyst', name: 'CoreSite, data center capacity analyst' }];
function median(a) { const s = a.slice().sort((x, y) => x - y); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : 0; }
function jobs(W, list) {
  const SP = W.StudyPlan, M = W.StudyMap, byRef = {};
  list.forEach((it) => { byRef[it.ref] = it; });
  return JOBS.map((j) => {
    const p = SP.build(Object.assign({ kind: 'tech', time: '2d', modes: 'quick' }, j)), mine = [], got = new Set();
    if (!p) return { name: j.name, missing: true };
    p.used.forEach((id) => M.split(M.subject(id).read).forEach((ref) => {
      const it = byRef[ref];
      if (it && !got.has(ref) && (it.kind !== 'topic' || it.imp === 'more')) { got.add(ref); mine.push(it); }
    }));
    const keys = ['plan', 'whole', 'quick', 'quickPlan', 'deep'], med = {}, sum = {};
    keys.forEach((k) => { med[k] = median(mine.map((it) => it.time[k])); sum[k] = Math.round(mine.reduce((a, it) => a + it.time[k], 0)); });
    const kinds = {}; mine.forEach((it) => { kinds[it.kind] = (kinds[it.kind] || 0) + 1; });
    // The plan's own time model per subject: quick review and deep dive minutes of learning.
    const planQ = p.used.reduce((a, id) => a + SP.pieces(id, p.role, 'quick').reduce((b, x) => b + x.learn, 0), 0);
    const planD = p.used.reduce((a, id) => a + SP.pieces(id, p.role, 'deep').reduce((b, x) => b + x.learn, 0), 0);
    return { name: j.name, subjects: p.used.length, items: mine.length, kinds, median: med, total: sum, planQuick: planQ, planDeep: planD,
      quickReady: mine.filter((it) => !it.quick.length).length, deepReady: mine.filter((it) => !it.deep.length).length };
  });
}

function markdown(list, c) {
  const L = ['# What the study modes still lack', '', 'Made by `node tools/study-modes.js --md FILE` on ' + new Date().toISOString().slice(0, 10) + '. Each line is an item that a subject reads, with the parts it lacks.', '',
    '- Items: ' + c.items + ' (' + c.topics + ' topics, ' + c.sections + ' sections, ' + c.patterns + ' patterns).', '- Ready for a quick review: ' + c.quickReady + '. Ready for a deep dive: ' + c.deepReady + '.', '', '## Counts', ''];
  Object.keys(c.need).sort((a, b) => c.need[b] - c.need[a]).forEach((k) => L.push('- ' + k + ': ' + c.need[k]));
  ['quick', 'deep'].forEach((mode) => {
    L.push('', '## ' + (mode === 'quick' ? 'Quick review' : 'Deep dive'), '');
    list.filter((it) => it[mode].length).sort((a, b) => a.subject.localeCompare(b.subject) || a.ref.localeCompare(b.ref)).forEach((it) => L.push('- `' + it.subject + '` ' + it.kind + ' `' + it.ref + '`: ' + it[mode].join(', ')));
  });
  return L.join('\n') + '\n';
}

if (require.main === module) {
  const W = load(), list = lacks(W), c = counts(list), args = process.argv.slice(2);
  console.log('Items that subjects read: ' + c.items + ' (' + c.topics + ' topics, ' + c.sections + ' sections, ' + c.patterns + ' patterns)');
  console.log('Ready for a quick review: ' + c.quickReady + '. Ready for a deep dive: ' + c.deepReady + '.');
  Object.keys(c.need).sort((a, b) => c.need[b] - c.need[a]).forEach((k) => console.log('  lacks ' + k + ': ' + c.need[k]));
  const md = args.indexOf('--md');
  if (md >= 0 && args[md + 1]) { fs.writeFileSync(args[md + 1], markdown(list, c)); console.log('Wrote ' + args[md + 1]); }
  if (args.indexOf('--jobs') >= 0) jobs(W, list).forEach((j) => {
    if (j.missing) return console.log(j.name + ': no plan');
    console.log('\n' + j.name + ': ' + j.subjects + ' subjects in the 2-day plan, ' + j.items + ' items (' + Object.keys(j.kinds).map((k) => j.kinds[k] + ' ' + k + 's').join(', ') + ')');
    console.log('  one item, median minutes: before, plan view ' + j.median.plan + ', whole ' + j.median.whole + '; after, quick review ' + j.median.quick + ' (in a plan ' + j.median.quickPlan + '), deep dive ' + j.median.deep);
    console.log('  all items, minutes:       before, plan view ' + j.total.plan + ', whole ' + j.total.whole + '; after, quick review ' + j.total.quick + ' (in a plan ' + j.total.quickPlan + '), deep dive ' + j.total.deep);
    console.log('  the plan time model:      quick review ' + j.planQuick + ' min of learning, deep dive ' + j.planDeep);
    console.log('  ready: quick review ' + j.quickReady + ' of ' + j.items + ', deep dive ' + j.deepReady + ' of ' + j.items);
  });
}
module.exports = { lacks, counts, jobs, markdown, wordsOf, timeTopic, timeSection, lacksTopic, lacksSection };
