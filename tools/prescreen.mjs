#!/usr/bin/env node
// Sorts new job postings before anyone reads them. It opens each posting, applies the plain
// rules in tools/job-rules.mjs, and prints one line for each, best first, with the reason.
// No model reads anything, so it costs no tokens.
//
// Where the postings come from:
//   node tools/prescreen.mjs                 the lines under Pending in pipeline.md without a triage note
//   node tools/prescreen.mjs --dropped       jobs that today's scan dropped on title or place and that
//                                            pass the title and place rules here
//   node tools/prescreen.mjs --dropped --days 3   the last 3 days, today included
//   node tools/prescreen.mjs <link> ...      these links
//   node tools/prescreen.mjs --file jobs.txt one job a line: link | employer | title | place | posted
//
// Options:
//   --write        save the result: a job the rules stop moves to Processed with the reason, the others
//                  get a `rules` note. With --dropped, links or a file, the jobs that pass and are not in
//                  pipeline.md yet are added under Pending
//   --add 40       how many jobs --write may add (40 is the default), the best first. With --dropped,
//                  what is left comes back in the next run with --days 2 or more
//   --all          also list the jobs the rules stop
//   --max 50       read at most 50 postings
//   --json <file>  write the results to a file, for another tool
//
// Read the jobs marked `read` first, then `maybe`. The rules know the title, place, pay, years and
// travel. They do not know whether the work itself fits, so a person or a model still reads those.
// A job that is in the tracker, or that waits in pipeline.md under a link of another site, is stopped, also
// when the employer's name is written shorter or longer there. `employer limit?` in a line means that a
// similar name in the tracker may be the same employer: look there before you apply.
// A job that a person or a model turned down in the last 90 days under another link, with the same title and
// place at the same employer, gets that decision again instead of a new read. Greenhouse posts that share the
// number of their job (tools/job-ids.mjs keeps it) are one job, also when their titles and places differ.
// A job without pay gets a note with the area pay of its occupation (tools/pay-benchmarks.mjs). A Virginia job
// without pay also gets a note to look again: Virginia asks for pay in job postings since 2026-07-01.
// [Square brackets] at the end of a line compare the posting with the CV. They are for the terminal:
// the tool never saves them, because pipeline.md is public.
//
// It reuses career-ops' own readers and writers, so career-ops/ must be installed. Without --write
// it changes no file in the repository.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkJob, checkPlace, toolsIn, LIMITS } from './job-rules.mjs';
import { addJobIds, readJobIds, saveJobIds } from './job-ids.mjs';
import { guessNote, loadBenchmarks, payGuess } from './pay-benchmarks.mjs';
import { each, openReader, postingKey } from './read-posting.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CO = join(ROOT, 'career-ops');
const DATA = join(ROOT, 'career-data');
// The same variables as career-ops point both to other files, for a trial on copies.
const FILES = {
  pipeline: process.env.CAREER_OPS_PIPELINE || join(DATA, 'data', 'pipeline.md'),
  tracker: process.env.CAREER_OPS_TRACKER || join(DATA, 'data', 'applications.md'),
  history: process.env.CAREER_OPS_SCAN_HISTORY || join(DATA, 'data', 'scan-history.tsv'),
};
export const load = (rel) => import(pathToFileURL(join(CO, rel)).href);
// Optional, and not in git: a file with more steps for this computer. It says itself what it does.
const ADDON = join(ROOT, 'private', 'career-profile', 'local-steps.mjs');

const DAY = 24 * 60 * 60 * 1000;
export const isoDay = (ms = Date.now()) => new Date(ms - new Date(ms).getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
const daysSince = (day, today) => Math.round((Date.parse(today) - Date.parse(day)) / DAY);
const readText = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '');

// ── Is it the same job? ─────────────────────────────────────────────

const words = (s) => String(s ?? '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/\b(?:inc|llc|ltd|corp|corporation|company|co|the|group|holdings)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const plain = (s) => words(s).replace(/ /g, '');
// Equal names, or one is the start of the other. "Micron" and "Micron Technology" are one employer, but "Hilton"
// and "Hilton Grand Vacations" are two. So a similar name alone never stops a job.
function similarName(a, b) {
  const x = words(a), y = words(b);
  return Boolean(x && y) && (`${x} `.startsWith(`${y} `) || `${y} `.startsWith(`${x} `) || plain(a) === plain(b));
}
// What a title has in brackets, without a job number, "remote" and "m/f/d". "(Electrical)" and "(Mechanical)" are two jobs.
const inBrackets = (title) => [...String(title ?? '').toLowerCase().matchAll(/\((.*?)\)/g)].map((m) => m[1].trim()).filter((x) => !/^(?:[a-z]{0,4}[- ]?\d{3,}|remote|hybrid|on-?site|us|usa|[mfwdx](?:\/[mfwdx])+)$/.test(x)).join(' ');
// One job, whatever its link: an equal title at a similar name. On record, 15 of 16 such pairs were one employer.
export function sameJob(a, b) {
  const x = inBrackets(a.title), y = inBrackets(b.title);
  return plain(a.title) !== '' && plain(a.title) === plain(b.title) && (!x || !y || x === y) && similarName(a.company, b.company);
}
const site = (url) => postingKey(url).split(/[:/]/)[0];
// Finds the first job of a list that is the same as this one, and that fits.
function jobIndex(list = []) {
  const byTitle = new Map();
  const add = (j) => { const k = plain(j.title); if (!byTitle.has(k)) byTitle.set(k, []); byTitle.get(k).push(j); };
  list.forEach(add);
  return { add, find: (job, fits = () => true) => byTitle.get(plain(job.title))?.find((j) => sameJob(j, job) && fits(j)) };
}

// ── What the system knows already ───────────────────────────────────

const SENT = /^(?:applied|assessment|interview|offer|rejected|no response|responded)/i;
export function readTracker(text) {
  const rows = [];
  for (const line of text.split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (!/^\d+$/.test(c[1] ?? '')) continue;
    rows.push({ n: Number(c[1]), date: c[2], company: c[3], title: c[4], status: (c[6] ?? '').replace(/\*/g, ''), sent: SENT.test((c[6] ?? '').replace(/\*/g, '')), links: line.match(/https?:\/\/[^\s)|>\]]+/g) ?? [] });
  }
  return rows;
}
// The jobs of pipeline.md: { line, url, company, title, place, posted, note, section }.
export function readPipeline(text) {
  const jobs = [];
  let section = '';
  for (const line of text.split('\n')) {
    if (/^##\s/.test(line)) section = line.replace(/^#+\s*/, '').trim().toLowerCase();
    if (!/^- \[[ x]\]/.test(line)) continue;
    const c = line.replace(/^- \[[ x]\]\s*/, '').split(' | ').map((x) => x.trim());
    const url = c.find((x) => /^https?:\/\//.test(x)) ?? '';
    const field = (name) => (c.find((x) => x.startsWith(`${name}:`)) ?? '').slice(name.length + 1).trim();
    jobs.push({ line, url, section, company: c[1] ?? '', title: c[2] ?? '', place: /^[a-z]+:/i.test(c[3] ?? '') ? '' : c[3] ?? '', posted: field('posted'), note: field('note') });
  }
  return jobs;
}
export function openRecords({ files = FILES, today = isoDay(), jobIds = files === FILES ? readJobIds() : new Map() } = {}) {
  const pipeline = readPipeline(readText(files.pipeline));
  return { ...recordsOf(readTracker(readText(files.tracker)), pipeline, today, { jobIds, decided: decisionsOf(pipeline, readText(files.history)) }), files };
}

// ── Decisions made earlier ──────────────────────────────────────────

const REPEAT_DAYS = 90;
// The day on which a person or a model turned down a job under Processed ({ date }), or null. A stop of the rules or
// of an older pre-screen is left out, because the rules read the new posting themselves. So is a reason that is not
// about the job itself. The reason is never copied: the new line names the old link, and the reason stays there.
const NOT_THE_JOB = /\b(?:closed|expired|no longer|posted \d+ days|too old|older than|employer limit|in the tracker|waits in pipeline|not read|could not|refused|repeated posting|same job|same duty|duplicate|already)\b/i;
export function decisionOf(line) {
  const inner = /\| skipped \((.*)\)\s*$/.exec(line)?.[1] ?? /\| (triage FAIL[^|]*)$/.exec(line)?.[1];
  if (!inner || /^(?:rules|pre-?screen)\b/i.test(inner) || NOT_THE_JOB.test(inner)) return null;
  const day = (re) => re.exec(inner)?.[1];
  return { date: day(/^triage (?:FAIL )?(\d{4}-\d\d-\d\d)/) ?? day(/src:[^)]*?(\d{4}-\d\d-\d\d)/) ?? day(/\b(20\d\d-\d\d-\d\d)\b/) ?? '' };
}
// The jobs turned down earlier, with the employer, title and place that the scan log gives them, or else the line itself.
export function decisionsOf(pipeline, historyText) {
  const wanted = new Map();
  for (const j of pipeline) {
    const d = j.section === 'processed' && j.url ? decisionOf(j.line) : null;
    if (d) wanted.set(postingKey(j.url), { j, d });
  }
  const out = [];
  const take = (key, company, title, place, seen = '') => {
    const { j, d } = wanted.get(key);
    wanted.delete(key);
    out.push({ url: j.url, date: d.date || seen, company, title, place });
  };
  if (wanted.size && historyText) {
    const [head, ...lines] = historyText.split('\n');
    const col = Object.fromEntries(head.split('\t').map((c, i) => [c.trim(), i]));
    for (const line of lines) {
      const c = line.split('\t');
      const key = c[col.status] === 'added' ? postingKey(c[col.url]) : null;
      if (key && wanted.has(key)) take(key, c[col.company] ?? '', c[col.title] ?? '', c[col.location] ?? '', c[col.first_seen] ?? '');
    }
  }
  for (const [key, { j }] of [...wanted]) if (j.title && !/^(?:https?:|#)/.test(j.company) && !/^(?:skipped|triage)\b/i.test(j.title)) take(key, j.company, j.title, j.place);
  return out;
}
// One name for a list of places, whatever its order: "Reston, Virginia, United States · Remote" is "remote / reston virginia".
export const placeKey = (s) => [...new Set(String(s ?? '').toLowerCase().split(/\s*[·;|]\s*/)
  .map((p) => p.replace(/\bunited states(?: of america)?\b|\busa?\b|[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean))].sort().join(' / ');

// `decided` is what decisionsOf returns. `jobIds` maps a link to the number of its Greenhouse job (tools/job-ids.mjs).
export function recordsOf(tracker, pipeline, today = isoDay(), { jobIds = new Map(), decided = [] } = {}) {
  const byLink = new Map(tracker.flatMap((r) => r.links.map((u) => [postingKey(u), r])));
  const inTracker = jobIndex([...tracker].reverse()); // the newest row first
  const listed = new Set(pipeline.map((j) => postingKey(j.url)));
  const pending = pipeline.filter((j) => j.section === 'pending' && j.line.startsWith('- [ ]'));
  const waiting = jobIndex(pending);
  const sent = tracker.filter((r) => r.sent && daysSince(r.date, today) <= LIMITS.employerDays);
  const jobOf = (url) => jobIds.get(postingKey(url)) ?? null;
  const trackerJobs = new Map(), pendingJobs = new Map();
  for (const r of [...tracker].reverse()) for (const u of r.links) { const id = jobOf(u); if (id && !trackerJobs.has(id)) trackerJobs.set(id, r); }
  for (const j of pending) { const id = jobOf(j.url); if (id && !pendingJobs.has(id)) pendingJobs.set(id, j); }
  const earlier = jobIndex(decided);
  // What stands in the way of applying, or null.
  function flag(job) {
    const key = postingKey(job.url), own = byLink.get(key) ?? inTracker.find(job);
    if (own) return `in the tracker as #${own.n}${plain(own.company) === plain(job.company) ? '' : `, ${own.company}`} (${own.status} ${own.date})`;
    const id = job.jobId ?? jobOf(job.url);
    const post = id ? trackerJobs.get(id) : null;
    if (post && similarName(post.company, job.company)) return `in the tracker as #${post.n}, another post of the same job (${post.status} ${post.date})`;
    // Two numbers on one site are two openings, unless Greenhouse says that they are one job.
    const twin = listed.has(key) ? null : waiting.find(job, (j) => site(j.url) !== site(job.url));
    if (twin) return `waits in pipeline.md under another link: ${twin.url}`;
    const sibling = id ? pendingJobs.get(id) : null;
    if (sibling && postingKey(sibling.url) !== key && similarName(sibling.company, job.company)) return `waits in pipeline.md as another post of the same job: ${sibling.url}`;
    const before = placeKey(job.place) && earlier.find(job, (d) => postingKey(d.url) !== key && placeKey(d.place) === placeKey(job.place) && (!d.date || daysSince(d.date, today) <= REPEAT_DAYS));
    if (before) return `same job as one turned down${before.date ? ` on ${before.date}` : ''}: ${before.url}`;
    const n = sent.filter((r) => plain(r.company) === plain(job.company)).length;
    return n >= LIMITS.employerMax ? `employer limit: ${n} applications in ${LIMITS.employerDays} days` : null;
  }
  // The limit may be reached if a similar name is the same employer. Somebody has to look, or null.
  function doubt(job) {
    const near = sent.filter((r) => similarName(r.company, job.company)), other = near.filter((r) => plain(r.company) !== plain(job.company));
    return other.length && near.length >= LIMITS.employerMax ? `employer limit? ${near.length} applications in ${LIMITS.employerDays} days, with ${other.map((r) => `#${r.n} ${r.company}`).join(', ')}` : null;
  }
  return { tracker, pipeline, flag, doubt };
}

// ── The screening ───────────────────────────────────────────────────

// Reads and checks every job of `list` ({ url, company, title, place, posted }). Returns the same
// jobs with { verdict, score, line, cvNotes, age, error, addon }.
export async function screen(list, { records, today = isoDay(), log = () => {}, reader = openReader(), workers = 6 } = {}) {
  const { parseYearsRequirement } = await load('jd-years.mjs');
  const addon = existsSync(ADDON) ? await import(pathToFileURL(ADDON).href) : null;
  const { loadYaml } = await load('lib/yaml-document.mjs');
  const maxAge = loadYaml(readText(join(DATA, 'portals.yml')))?.max_posting_age_days ?? Infinity;
  const cv = readText(join(DATA, 'cv.md'));
  const cvTools = cv ? toolsIn(cv) : null;
  const benchmarks = loadBenchmarks();
  const out = [];
  let done = 0;
  await each(list, workers, async (job) => {
    const posting = await reader.read(job.url);
    if (++done % 50 === 0) log(`${done} of ${list.length} postings read`);
    if (posting.closed) return out.push({ ...job, verdict: 'skip', score: 0, stops: ['closed'], line: 'skip: closed' });
    if (posting.error) return out.push({ ...job, verdict: 'unread', score: 0, stops: [], line: `not read: ${posting.error}`, error: posting.error });
    const title = posting.title || job.title;
    const place = [...new Set([posting.location, job.place].filter(Boolean).flatMap((x) => x.split(' · ')))].join(' · ');
    const result = checkJob({ title, company: job.company, location: posting.location || job.place, text: posting.text, pay: posting.pay }, { years: parseYearsRequirement(posting.text), cvTools });
    const jobId = posting.jobId ?? job.jobId ?? null;
    // Greenhouse lists prospect posts among its jobs, but no job is behind them.
    if (posting.prospect && result.verdict !== 'skip') Object.assign(result, { verdict: 'skip', stops: [...result.stops, 'no open job behind it'], line: 'skip: no open job behind it (a talent pool post)' });
    const posted = posting.posted || job.posted;
    const age = /^\d{4}-/.test(posted ?? '') ? Math.max(0, daysSince(posted, today)) : null;
    const flag = records?.flag({ ...job, title, jobId }) ?? (age > maxAge ? `posted ${age} days ago` : null);
    if (flag && result.verdict !== 'skip') { result.verdict = 'skip'; result.stops.push(flag); result.line = `skip: ${flag}`; }
    const doubt = result.verdict === 'skip' ? null : records?.doubt(job);
    if (doubt) result.line += `; ${doubt}`;
    const more = result.verdict === 'skip' ? [] : noPayNotes(title, result.facts, benchmarks);
    if (more.length) result.line += `; ${more.join('; ')}`;
    const own = result.verdict !== 'skip' ? addon?.check?.([title, ...posting.text.split(/\n|(?<=[a-z0-9)]{2}[.!?;])\s+(?=[A-Z])/)], posting.questions ?? []) : null;
    out.push({ ...job, title, place, posted, age, jobId, gates: posting.gates?.length ?? 0, ...result, addon: own?.drop?.length ? own.drop : null, addonNotes: own?.notes ?? [] });
  });
  const order = { read: 0, maybe: 1, unread: 2, skip: 3 };
  return foldRepeats(out.sort((a, b) => order[a.verdict] - order[b.verdict] || b.score - a.score || (a.age ?? 99) - (b.age ?? 99) || a.company.localeCompare(b.company)));
}

// Notes for a job whose posting shows no pay: Virginia law asks for pay in every job posting since 2026-07-01
// (research/77-job-search-improvements-2026-12-24.md, section 3.6), and the area pay of the occupation is a guide.
export function noPayNotes(title, facts, benchmarks) {
  if (facts?.pay) return [];
  const guess = payGuess(title, benchmarks);
  return [/virginia/i.test(facts?.place ?? '') ? 'look again for pay: Virginia law asks for it in every job posting since 2026-07-01' : null, guess ? guessNote(guess) : null].filter(Boolean);
}

// One employer often posts one job several times. The first one of the list stays, the others are repeats of it.
// Greenhouse posts with the same job number are repeats too, whatever their titles.
export function foldRepeats(out) {
  const firsts = jobIndex(), byJob = new Map();
  for (const j of out) {
    if (j.verdict !== 'read' && j.verdict !== 'maybe') continue;
    const same = j.jobId ? byJob.get(j.jobId) : null;
    const first = (same && similarName(same.company, j.company) ? same : null) ?? firsts.find(j);
    if (!first) { firsts.add(j); if (j.jobId) byJob.set(j.jobId, j); continue; }
    first.copies = (first.copies ?? 1) + 1;
    Object.assign(j, { verdict: 'skip', stops: ['repeated posting'], line: `skip: repeated posting of ${first.url}` });
  }
  return out;
}

// The jobs to add now, at most `max`: `read` before `maybe`, and in each group the ones of the last week first.
export function bestFirst(results, max = Infinity) {
  const rank = (j) => (j.verdict === 'read' ? 0 : 2) + (j.age != null && j.age <= 7 ? 0 : 1);
  return results.filter((j) => !j.addon && (j.verdict === 'read' || j.verdict === 'maybe'))
    .sort((a, b) => rank(a) - rank(b) || b.score - a.score || (a.age ?? 99) - (b.age ?? 99)).slice(0, max);
}

const clip = (s, n) => (String(s ?? '').length > n ? `${String(s).slice(0, n - 1)}…` : String(s ?? ''));
export const reason = (job) => job.line.replace(/^(?:read|maybe|skip)(?: [\d.]+)?: /, '');
export function report(results, { all = false, print = console.log } = {}) {
  const shown = results.filter((j) => !j.addon);
  for (const [verdict, head] of [['read', 'READ FIRST'], ['maybe', 'MAYBE'], ['unread', 'NOT READ (open by hand)'], ['skip', 'SKIPPED']]) {
    const group = shown.filter((j) => j.verdict === verdict);
    if (!group.length || (verdict === 'skip' && !all)) continue;
    print(`\n${head} (${group.length})`);
    for (const j of group) print(`${verdict === 'read' || verdict === 'maybe' ? `${j.score.toFixed(1)} | ` : ''}${clip(j.company, 28)} | ${clip(j.title, 70)} | ${reason(j)}${j.copies ? ` | posted ${j.copies} times` : ''}${j.age != null ? ` | ${j.age}d` : ''}${j.gates ? ` | ${j.gates} closed question${j.gates === 1 ? '' : 's'} on the form` : ''}${j.cvNotes?.length ? ` | [${j.cvNotes.join('; ')}]` : ''} | ${j.url}`);
  }
  // Local scripts read this block. Keep its first words, the two spaces at the start of a line, and the link at the end.
  const own = results.filter((j) => j.addon && j.verdict !== 'skip');
  if (own.length) {
    print(`\nRuled out by the add-on: ${own.length} (a plain word search; open any that look wrong):`);
    for (const j of own) print(`  ${clip(j.company, 28)} | ${clip(j.title, 60)} | "${clip(j.addon.join('", "'), 60)}" | ${j.url}`);
  }
  const why = {};
  for (const j of shown.filter((x) => x.verdict === 'skip')) for (const s of new Set((j.stops.length ? j.stops : ['points']).map((x) => x.replace(/^posted \d+ days ago$/, 'too old').replace(/:.*| \d+%.*| as #.*| of http.*/, '')))) why[s] = (why[s] ?? 0) + 1;
  const n = (v) => shown.filter((j) => j.verdict === v).length;
  print(`\n${results.length} postings: ${n('read')} read first, ${n('maybe')} maybe, ${n('skip')} skipped, ${n('unread')} not read${own.length ? `, ${own.length} ruled out by the add-on` : ''}.`);
  if (n('skip')) print(`Skipped for: ${Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')}.${all ? '' : ' List them with --all.'}`);
}

// ── Saving ──────────────────────────────────────────────────────────

const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim();
// The new text of pipeline.md. A stopped job leaves Pending for the end of Processed, in the form
// triage uses. The others keep their line and get a `rules` note. A job the add-on rules out keeps
// its line as it is.
export function markPipeline(text, results, today) {
  const byLine = new Map(results.filter((j) => j.pipelineLine).map((j) => [j.pipelineLine, j]));
  const processed = [];
  let marked = 0;
  const lines = text.split('\n').flatMap((line) => {
    const j = byLine.get(line);
    if (!j || j.addon || j.verdict === 'unread') return [line];
    if (j.verdict === 'skip') {
      processed.push(`- [x] #-- | ${j.url} | skipped (rules ${today}: ${oneLine(j.company)} ${oneLine(j.title)}: ${oneLine(reason(j))})`);
      return [];
    }
    marked++;
    const note = `rules ${j.verdict} ${j.score.toFixed(1)} (${today}): ${oneLine(reason(j))}`;
    return [/ \| note: /.test(line) ? line.replace(/ \| note: /, ` | note: ${note}; `) : `${line} | note: ${note}`];
  });
  let out = lines.join('\n');
  if (processed.length) out = /^## Processed/m.test(out) ? `${out.replace(/\s*$/, '')}\n${processed.join('\n')}\n` : `${out.replace(/\s*$/, '')}\n\n## Processed\n\n${processed.join('\n')}\n`;
  return { text: out, skipped: processed.length, marked };
}
// Adds jobs that passed to pipeline.md and the scan log, through career-ops' own writers.
export async function addToPipeline(jobs, source, today) {
  const scan = await load('scan.mjs');
  const offers = bestFirst(jobs).map((j) => ({
    url: j.url, company: j.company, title: j.title, location: j.place, source, postedAt: j.posted ? Date.parse(j.posted) : undefined,
    note: [`rules ${j.verdict} ${j.score.toFixed(1)}: ${reason(j)}`, ...(j.addonNotes ?? [])].join('; '),
  }));
  const added = await scan.appendToPipeline(offers);
  await scan.appendToScanHistory(offers, today, 'added');
  return added;
}

// ── The command ─────────────────────────────────────────────────────

function parseArgs(argv) {
  const opts = { links: [], dropped: false, days: 1, write: false, all: false, max: Infinity, add: 40, json: null, file: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dropped') opts.dropped = true;
    else if (a === '--write') opts.write = true;
    else if (a === '--all') opts.all = true;
    else if (a === '--days' || a === '--max' || a === '--add') opts[a.slice(2)] = Number(argv[++i]);
    else if (a === '--json' || a === '--file') opts[a.slice(2)] = argv[++i];
    else if (/^https?:\/\//.test(a)) opts.links.push(a);
    else return null;
  }
  return [opts.days, opts.max, opts.add].some(Number.isNaN) ? null : opts;
}

// One line of a list: link | employer | title | place | posted. Only the link has to be there.
export function readLine(line) {
  const [url, company = '', title = '', place = '', posted = ''] = line.replace(/^- \[[ x]\]\s*/, '').split('|').map((x) => x.trim());
  return { url, company, title, place, posted: /^\d{4}-\d\d-\d\d$/.test(posted) ? posted : '' };
}

// Jobs the scanner dropped on title or place that pass the title and place rules here.
export async function droppedJobs(records, { today, days }) {
  const { parseScanHistoryLine, scanHistoryDataLines } = await load('lib/scan-history-columns.mjs');
  const from = isoDay(Date.parse(`${today}T12:00:00`) - (days - 1) * DAY);
  const known = new Set(records.pipeline.map((j) => postingKey(j.url)));
  const jobs = new Map();
  let rows = 0;
  for (const line of scanHistoryDataLines(readText(records.files.history))) {
    const r = parseScanHistoryLine(line);
    const key = postingKey(r.url);
    if (r.status === 'added' || r.status === 'skipped_expired') { known.add(key); jobs.delete(key); }
    if ((r.status !== 'skipped_title' && r.status !== 'skipped_location') || r.first_seen < from || known.has(key)) continue;
    rows++;
    const c = checkJob({ title: r.title, company: r.company, location: r.location });
    const place = checkPlace({ title: r.title, location: r.location });
    if (c.stops.length || c.facts.group === 'far' || c.facts.group === 'model' || (place.ok === null && /unclear|not stated$/.test(place.why))) continue;
    jobs.set(key, { url: r.url, company: r.company, title: r.title, place: r.location, posted: /^\d{4}-/.test(r.posted_at ?? '') ? r.posted_at.slice(0, 10) : '' });
  }
  return { rows, jobs: [...jobs.values()] };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts) {
    console.error('Usage: node tools/prescreen.mjs [--dropped [--days N] [--add N]] [--write] [--all] [--max N] [--json file] [--file list.txt] [links]');
    process.exit(1);
  }
  if (!existsSync(join(CO, 'scan.mjs'))) {
    console.error('career-ops/ is not installed in this folder. README.md has the setup steps.');
    process.exit(1);
  }
  const today = isoDay();
  const records = openRecords({ today });
  const log = (s) => process.stderr.write(`[${new Date().toTimeString().slice(0, 8)}] prescreen: ${s}\n`);
  let list;
  if (opts.links.length || opts.file) {
    const lines = opts.file ? readText(opts.file).split('\n').filter((l) => /https?:\/\//.test(l)) : opts.links;
    const byKey = new Map(records.pipeline.map((j) => [postingKey(j.url), j]));
    // What a line leaves out comes from pipeline.md, if the job is there.
    list = lines.map((l) => { const job = readLine(l), known = byKey.get(postingKey(job.url)); return Object.fromEntries(Object.entries(job).map(([k, v]) => [k, v || known?.[k] || ''])); });
  } else if (opts.dropped) {
    const found = await droppedJobs(records, { today, days: opts.days });
    log(`${found.rows} jobs dropped on title or place; ${found.jobs.length} pass the title and place rules here`);
    list = found.jobs;
  } else {
    list = records.pipeline.filter((j) => j.section === 'pending' && j.line.startsWith('- [ ]') && j.url && !/\b(?:triage|rules (?:read|maybe)|quick fit|OWNER)\b/i.test(j.note + j.place)).map((j) => ({ ...j, pipelineLine: j.line }));
  }
  if (list.length > opts.max) { log(`reading the first ${opts.max} of ${list.length}`); list = list.slice(0, opts.max); }
  if (!list.length) return console.log('Nothing to screen.');
  const results = await screen(list, { records, today, log });
  report(results, { all: opts.all });
  if (opts.json) writeFileSync(opts.json, JSON.stringify(results.filter((j) => !j.addon).map(({ pipelineLine, line, addon, addonNotes, cvNotes, ...j }) => ({ ...j, reason: reason({ line }) })), null, 1));
  if (!opts.write) return;
  const ids = readJobIds();
  if (addJobIds(ids, results)) saveJobIds(ids);
  const listed = new Set(records.pipeline.map((j) => postingKey(j.url)));
  if (opts.dropped || opts.links.length || opts.file) {
    const fresh = results.filter((j) => !listed.has(postingKey(j.url)));
    const now = bestFirst(fresh, opts.add), all = bestFirst(fresh).length;
    console.log(`\n${await addToPipeline(now, opts.dropped ? 'prescreen-dropped' : 'prescreen-links', today)} jobs added under Pending in pipeline.md${all > now.length ? `, ${all - now.length} left out (--add ${opts.add})` : ''}.`);
  }
  const old = results.filter((j) => listed.has(postingKey(j.url)));
  if (!old.length) return;
  const { withPipelineLock } = await load('pipeline-lock.mjs');
  const { atomicWriteFile } = await load('scan.mjs');
  await withPipelineLock(FILES.pipeline, async () => {
    const next = markPipeline(readText(FILES.pipeline), old, today);
    atomicWriteFile(FILES.pipeline, next.text);
    console.log(`\nSaved in pipeline.md: ${next.skipped} moved to Processed, ${next.marked} marked.`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
