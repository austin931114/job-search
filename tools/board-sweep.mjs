#!/usr/bin/env node
// Finds new jobs on every public Greenhouse, Ashby, Lever, BambooHR and Paylocity job board and in
// Workable's public feed.
// career-ops has a sweep of its own (scan-ats-full.mjs), but it asks without a pause: on
// 2026-12-22 Greenhouse refused 7,751 of its 8,333 boards. This tool asks each system 5 times a
// second, except Lever (once, as its robots.txt asks) and Paylocity (2 or 3 times). On 2026-12-23
// Greenhouse answered for all 8,091 names that way, in 27 minutes.
//
// What a run does:
//   1. Takes the board names from career-ops' own list of employers. Workable needs no list: one
//      file, renewed every hour, holds every job of every employer (about 35 seconds to read).
//   2. Reads the boards that are due. A board that had a fitting job in the last 45 days is due every
//      day, any other board once a week (Paylocity: every 2 weeks), and a name without a board every
//      60 days. A run stops
//      after --minutes; what is left comes first in the next run.
//   3. Keeps the jobs that pass the title and place rules (job-rules.mjs), are not too old
//      (max_posting_age_days in portals.yml), are not blacklisted, and are not in the scan log,
//      pipeline.md, the tracker or an earlier run.
//   4. Opens each of them and applies all the rules (prescreen.mjs).
//   5. Adds the best 40 of them (--add) under Pending in pipeline.md, each with its reason in a note:
//      `read` before `maybe`, the ones of the last week first. The others come back in the next run.
//   6. Greenhouse prospect posts (a talent pool, with no job behind it) never go to pipeline.md. Those of the
//      target employers (the Greenhouse employers in portals.yml and in the tracker) are listed in
//      career-data/data/talent-pools.md. The job numbers of the Greenhouse posts it read go to
//      tools/job-ids.mjs, so that a later post of the same job is known.
// What it knows about each board stays in career-data/data/cache/, which is not in git. Without that
// file (a new computer) the first runs read every board once, --minutes at a time.
//
// It stops asking a system that refuses 3 requests (HTTP 403 or 429). Run it again the next day,
// and never work around a refusal. When Workable refuses its feed, it says until when. No run asks
// again before that, not even a trial.
//
// Usage, from the repository root:
//   node tools/board-sweep.mjs                    read the due boards for at most 10 minutes
//   node tools/board-sweep.mjs --minutes 30       for at most 30 minutes
//   node tools/board-sweep.mjs --ats ashby,lever  only these systems
//   node tools/board-sweep.mjs --add 20           add at most 20 jobs
//   node tools/board-sweep.mjs --dry-run          change no file in the repository, except the cache of
//                                                 downloaded lists. Workable allows only a few downloads of
//                                                 its feed a day, so every run has to share one copy
//   node tools/board-sweep.mjs --index <file>     another file for what it knows about the boards
//   node tools/board-sweep.mjs --json <file>      also write the results to a file

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkJob } from './job-rules.mjs';
import { PAUSE, bambooPlace, fromAshby, fromLever, getJson, getPage, openReader, parseLink, paylocityJobs, postingKey, siteOf } from './read-posting.mjs';
import { ROOT, addToPipeline, bestFirst, isoDay, load, openRecords, reason, report, screen } from './prescreen.mjs';
import { addJobIds, readJobIds, saveJobIds } from './job-ids.mjs';

const INDEX = join(ROOT, 'career-data', 'data', 'cache', 'job-boards.json');
const WAITS = join(dirname(INDEX), 'job-boards-wait.json'); // { workable: the time until which it refuses }
const GAP_MS = 200; // between two requests to one system
const IN_FLIGHT = 8;
const MAX_REFUSALS = 3;
const BUSY_DAYS = 45;
const QUIET_DAYS = 7;
const GONE_DAYS = 60;
const DAY = 24 * 60 * 60 * 1000;

const dayOf = (value) => { const d = new Date(value ?? NaN); return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10); };
const enc = encodeURIComponent;
// For each system: the address of a board, and its jobs as { url, company, title, place, posted, posting }.
// `posting` is the whole posting where the board already sends it.
export const SYSTEMS = {
  greenhouse: {
    board: (b) => `https://boards-api.greenhouse.io/v1/boards/${enc(b)}/jobs`,
    // A post without the number of a job is a prospect post: a talent pool, with no job behind it.
    jobs: (data, b) => (data.jobs ?? []).map((j) => ({ url: `https://job-boards.greenhouse.io/${b}/jobs/${j.id}`, company: j.company_name || b, title: j.title, place: j.location?.name ?? '', posted: dayOf(j.first_published ?? j.updated_at), jobId: j.internal_job_id == null ? null : String(j.internal_job_id), prospect: Object.hasOwn(j, 'internal_job_id') && j.internal_job_id === null })),
  },
  ashby: {
    board: (b) => `https://api.ashbyhq.com/posting-api/job-board/${enc(b)}?includeCompensation=true`,
    jobs: (data, b) => (data.jobs ?? []).filter((j) => j.isListed !== false).map((j) => { const posting = fromAshby({ jobs: [j] }, String(j.id).toLowerCase()); return { url: `https://jobs.ashbyhq.com/${enc(b)}/${j.id}`, company: b, title: j.title, place: posting.location, posted: posting.posted, posting }; }),
  },
  workable: {
    // `load` is career-ops' reader of the feed. Its own copy of the file is used again within the hour.
    feed: async (load, { today }) => {
      const titleFilter = (title, company) => looksRight({ title, company, place: 'Remote, United States' });
      const { list } = await load({ cutoff: Date.parse(today) - BUSY_DAYS * DAY, includeUndated: false, titleFilter });
      return list.flatMap((c) => (c.jobs ?? []).map((j) => { const posted = dayOf(j.postedAt); return { url: j.url, company: c.company, title: j.title, place: j.location ?? '', posted, posting: { title: j.title, location: j.location ?? '', posted, pay: '', text: j.description ?? '', questions: [] } }; }));
    },
  },
  bamboohr: {
    inFlight: 12, // its answers take 1 to 2 seconds
    get: (url) => getJson(url, { redirect: 'manual' }), // an employer that left leads to BambooHR's home page
    board: (b) => `https://${enc(b)}.bamboohr.com/careers/list`,
    jobs: (data, b) => (data.result ?? []).map((j) => ({ url: `https://${b}.bamboohr.com/careers/${j.id}`, company: b, title: j.jobOpeningName, place: bambooPlace(j), posted: '' })),
  },
  paylocity: {
    names: (rows) => [...rows].sort((a, b) => (b.jobs > 0) - (a.jobs > 0)).map((r) => r.guid), // its list holds { guid, name, jobs }
    get: getPage,
    quietDays: 14,
    board: (b) => `https://recruiting.paylocity.com/Recruiting/Jobs/All/${enc(b)}`,
    jobs: (html) => paylocityJobs(html),
  },
  lever: {
    board: (b) => `https://api.lever.co/v0/postings/${enc(b)}?mode=json`,
    jobs: (data, b) => (Array.isArray(data) ? data : []).map((j) => { const posting = fromLever(j); return { url: `https://jobs.lever.co/${enc(b)}/${j.id}`, company: b, title: j.text, place: posting.location, posted: posting.posted, posting }; }),
  },
};

// Does the job pass on title and place alone?
export function looksRight(job) {
  const r = checkJob({ title: job.title, company: job.company, location: job.place });
  return !r.stops.length && r.facts.group !== 'far' && r.facts.group !== 'model' && !/^place (?:unclear|not stated)/.test(r.facts.place);
}

// Which boards to read now, the most useful first. known = { name: [status, last read, newest fitting job] }
export function dueBoards(names, known, today, quietDays = QUIET_DAYS) {
  const age = (day) => (day ? (Date.parse(today) - Date.parse(day)) / DAY : Infinity);
  const what = (name) => (Object.hasOwn(known, name) ? known[name] : []); // a board may be called "constructor"
  const rank = (name) => {
    const [status, read, fit] = what(name);
    if (!read) return 1; // never read
    if (age(read) < 1) return null;
    if (status === 404) return age(read) >= GONE_DAYS ? 3 : null;
    if (age(fit) <= BUSY_DAYS) return 0;
    return age(read) >= quietDays ? 2 : null;
  };
  return names.map((name) => ({ name, rank: rank(name), read: what(name)[1] ?? '' }))
    .filter((b) => b.rank !== null)
    .sort((a, b) => a.rank - b.rank || a.read.localeCompare(b.read))
    .map((b) => b.name);
}

// Reads the boards of one system until the list or the time is over, or the system refuses. The prospect posts of
// the boards in `targets` come back as `pools`, and `poolBoards` says which of those boards were read.
export async function sweep(system, names, known, { today, until, get = system.get ?? getJson, gapMs = GAP_MS, log = () => {}, targets = null }) {
  const jobs = [], pools = [], poolBoards = new Set();
  const count = { read: 0, gone: 0, failed: 0, refused: 0, jobs: 0 };
  const gap = gapMs && Math.max(gapMs, PAUSE[siteOf(system.board('a'))] ?? 0);
  let next = 0, slot = Date.now();
  const worker = async () => {
    while (next < names.length && count.refused < MAX_REFUSALS && Date.now() < until) {
      const name = names[next++];
      const wait = slot - Date.now();
      slot = Math.max(slot, Date.now()) + gap;
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      try {
        const found = system.jobs(await get(system.board(name)), name);
        const right = found.filter((j) => !j.prospect && (!j.posted || Date.parse(today) - Date.parse(j.posted) <= BUSY_DAYS * DAY) && looksRight(j));
        if (targets?.has(String(name).toLowerCase())) { poolBoards.add(String(name).toLowerCase()); pools.push(...found.filter((j) => j.prospect)); }
        known[name] = [200, today, right.map((j) => j.posted || today).sort().at(-1) ?? (Object.hasOwn(known, name) ? known[name][2] : '') ?? ''];
        jobs.push(...right);
        count.read++;
        count.jobs += found.length;
      } catch (err) {
        if (err?.status === 404 || (err?.status >= 301 && err?.status <= 308)) { known[name] = [404, today, '']; count.gone++; }
        else if (err?.status === 403 || err?.status === 429) count.refused++;
        else count.failed++;
      }
      const done = count.read + count.gone + count.failed;
      if (done % 500 === 0) log(`${done} of ${names.length} boards`);
    }
  };
  await Promise.all(Array.from({ length: system.inFlight ?? IN_FLIGHT }, worker));
  return { jobs, count, left: names.length - next, pools, poolBoards };
}

// ── Talent pools ────────────────────────────────────────────────────
// Prospect posts are not openings, so they never go to pipeline.md. Those of the target employers are listed in
// talent-pools.md instead (research/77-job-search-improvements-2026-12-24.md, section 3.5). No study measured
// whether joining one brings recruiter contact, so the list is for the owner to decide on.

export const POOLS = join(ROOT, 'career-data', 'data', 'talent-pools.md');
// The Greenhouse boards of the employers in portals.yml and in the tracker.
export function greenhouseTargets(portalsText, trackerLinks = []) {
  const boards = new Set([...String(portalsText ?? '').matchAll(/greenhouse\.io\/(?:v1\/boards\/)?(?!embed\b)([a-z0-9_-]+)/gi)].map((m) => m[1].toLowerCase()));
  for (const url of trackerLinks) { const link = parseLink(url); if (link?.system === 'gh') boards.add(link.board.toLowerCase()); }
  return boards;
}
const POOL_ROW = /^\| (.*) \| (.*) \| (\d{4}-\d\d-\d\d) \| (https?:\/\/\S+) \|$/;
export const readPools = (text) => String(text ?? '').split('\n').flatMap((l) => { const m = POOL_ROW.exec(l); return m ? [{ company: m[1], title: m[2], first: m[3], url: m[4] }] : []; });
// The new list: the rows of boards not read in this run stay, the boards read now give their posts of today.
export function mergePools(old, fresh, readBoards, today) {
  const first = new Map(old.map((r) => [r.url, r.first]));
  const kept = old.filter((r) => !readBoards.has(parseLink(r.url)?.board?.toLowerCase()));
  const cell = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
  const now = fresh.map((j) => ({ company: cell(j.company), title: cell(j.title), first: first.get(j.url) ?? today, url: j.url }));
  return [...new Map([...kept, ...now].map((r) => [r.url, r])).values()].sort((a, b) => a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
}
export const poolsText = (rows) => `# Talent pools at target employers

Written by \`node tools/board-sweep.mjs\`. Greenhouse lists these posts with the jobs of a board, but no job is behind them: they collect people for later openings (\`research/77-job-search-improvements-2026-12-24.md\`, section 3.5). The target employers are the Greenhouse employers in \`portals.yml\` and in the tracker. Joining a pool is the owner's choice. No study measured whether it brings recruiter contact, so it never takes the place of an application.

${rows.length ? `| Employer | Post | First seen | Link |\n|---|---|---|---|\n${rows.map((r) => `| ${r.company} | ${r.title} | ${r.first} | ${r.url} |`).join('\n')}` : 'None found yet.'}
`;

// ── The command ─────────────────────────────────────────────────────

function parseArgs(argv) {
  const opts = { ats: Object.keys(SYSTEMS), minutes: 10, add: 40, dryRun: false, index: INDEX, json: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--dry-run') opts.dryRun = true;
    else if (argv[i] === '--ats') opts.ats = String(argv[++i]).split(',').map((s) => s.trim());
    else if (argv[i] === '--minutes' || argv[i] === '--add') opts[argv[i].slice(2)] = Number(argv[++i]);
    else if (argv[i] === '--index' || argv[i] === '--json') opts[argv[i].slice(2)] = argv[++i];
    else return null;
  }
  return opts.minutes > 0 && opts.add >= 0 && opts.ats.every((a) => SYSTEMS[a]) ? opts : null;
}
// "... refused this request (HTTP 429); try again after 2026-12-25T04:49:19.036Z"
export const waitUntil = (message) => /try again after (\d{4}-\d\d-\d\dT[\d:.]+Z)/.exec(message)?.[1] ?? null;
export const mayAsk = (waits, ats, now = Date.now()) => !(Date.parse(waits[ats]) > now);
const readIndex = (file) => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return {}; } };

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts) {
    console.error('Usage: node tools/board-sweep.mjs [--minutes 10] [--ats greenhouse,ashby,workable,bamboohr,paylocity,lever] [--add 40] [--dry-run] [--index file] [--json file]');
    process.exit(1);
  }
  if (!existsSync(join(ROOT, 'career-ops', 'scan-ats-full.mjs'))) {
    console.error('career-ops/ is not installed in this folder. README.md has the setup steps.');
    process.exit(1);
  }
  const today = isoDay();
  const log = (s) => process.stderr.write(`[${new Date().toTimeString().slice(0, 8)}] board-sweep: ${s}\n`);
  const directory = await load('scan-ats-full.mjs');
  const scan = await load('scan.mjs');
  const { loadYaml } = await load('lib/yaml-document.mjs');
  const { parseScanHistoryLine, scanHistoryDataLines } = await load('lib/scan-history-columns.mjs');
  const maxAge = loadYaml(readFileSync(join(ROOT, 'career-data', 'portals.yml'), 'utf8')).max_posting_age_days ?? BUSY_DAYS;
  const index = readIndex(opts.index);
  index.boards ??= {};
  index.jobs ??= {}; // job key: the day a run checked it
  const records = openRecords({ today });
  const seen = new Set([...Object.keys(index.jobs), ...records.pipeline.map((j) => postingKey(j.url)), ...records.tracker.flatMap((r) => r.links.map(postingKey))]);
  if (existsSync(records.files.history)) for (const line of scanHistoryDataLines(readFileSync(records.files.history, 'utf8'))) {
    const r = parseScanHistoryLine(line);
    // What the scanner dropped on title or place gets a second look here.
    if (r.status !== 'skipped_title' && r.status !== 'skipped_location') seen.add(postingKey(r.url));
  }
  const blacklist = scan.loadBlacklist();
  const until = Date.now() + opts.minutes * 60_000;
  const found = [], pools = [], poolBoards = new Set();
  const targets = greenhouseTargets(readFileSync(join(ROOT, 'career-data', 'portals.yml'), 'utf8'), records.tracker.flatMap((r) => r.links));
  await Promise.all(opts.ats.map(async (ats) => {
    const source = directory.SOURCES[ats];
    if (SYSTEMS[ats].feed) {
      const waits = readIndex(WAITS);
      if (!mayAsk(waits, ats)) return log(`${ats}: not asked, because it refused and said to wait until ${waits[ats]}`);
      try {
        const jobs = await SYSTEMS[ats].feed(source.loadDataset, { today });
        found.push(...jobs.filter(looksRight));
        log(`${ats}: the feed has ${jobs.length.toLocaleString('en-US')} jobs of the last ${BUSY_DAYS} days with a fitting title`);
      } catch (err) {
        log(`${ats}: the feed was not read (${err.message})`);
        const again = waitUntil(err.message);
        if (again) { mkdirSync(dirname(WAITS), { recursive: true }); writeFileSync(WAITS, JSON.stringify({ ...waits, [ats]: again })); }
      }
      return;
    }
    const { list, status } = await directory.loadCompanyList(ats, source.dataset, source.parseDataset);
    const known = (index.boards[ats] ??= {});
    const names = [...new Set([...(SYSTEMS[ats].names?.(list) ?? list.map(String)), ...Object.keys(known)])];
    const due = dueBoards(names, known, today, SYSTEMS[ats].quietDays);
    log(`${ats}: ${due.length} of ${names.length} boards are due${status === 'ok' ? '' : ` (board list: ${status})`}`);
    const r = await sweep(SYSTEMS[ats], due, known, { today, until, log: (s) => log(`${ats}: ${s}`), targets: ats === 'greenhouse' ? targets : null });
    log(`${ats}: ${r.count.read} boards with ${r.count.jobs.toLocaleString('en-US')} jobs read, ${r.count.gone} gone, ${r.count.failed} failed${r.left ? `, ${r.left} left for the next run` : ''}${r.count.refused ? `, ${r.count.refused} REFUSED${r.count.refused >= MAX_REFUSALS ? ', stopped' : ''}` : ''}`);
    found.push(...r.jobs);
    pools.push(...r.pools);
    for (const b of r.poolBoards) poolBoards.add(b);
  }));
  const fresh = [...new Map(found.map((j) => [postingKey(j.url), j])).entries()]
    .filter(([key, j]) => !seen.has(key) && !(j.posted && Date.parse(today) - Date.parse(j.posted) > maxAge * DAY) && !scan.findBlacklistEntry(blacklist, j.company, j.url)).map(([, j]) => j);
  log(`${found.length} jobs pass on title and place, ${fresh.length} of them are new`);
  const whole = new Map(fresh.filter((j) => j.posting).map((j) => [j.url, j.posting]));
  const reader = openReader({ cacheMs: 7 * DAY }); // a job that waits for a later run is not opened again
  const results = await screen(fresh.map(({ posting, ...j }) => j), { records, today, log, reader: { read: async (url) => whole.get(url) ?? reader.read(url) } });
  report(results);
  const now = bestFirst(results, opts.add);
  const later = new Set(bestFirst(results).slice(now.length));
  for (const j of results) if (j.verdict !== 'unread' && !later.has(j)) index.jobs[postingKey(j.url)] = today;
  for (const [key, checked] of Object.entries(index.jobs)) if (Date.parse(today) - Date.parse(checked) > 120 * DAY) delete index.jobs[key];
  if (!opts.dryRun) {
    console.log(`\n${await addToPipeline(now, 'board-sweep', today)} jobs added under Pending in pipeline.md${later.size ? `, ${later.size} left for the next run` : ''}.`);
    const ids = readJobIds();
    if (addJobIds(ids, results)) saveJobIds(ids);
    const old = existsSync(POOLS) ? readFileSync(POOLS, 'utf8') : '';
    const rows = mergePools(readPools(old), pools, poolBoards, today);
    const text = poolsText(rows);
    if ((rows.length || old) && text !== old) writeFileSync(POOLS, text);
    if (pools.length) console.log(`${pools.length} talent pool posts at target employers, listed in career-data/data/talent-pools.md.`);
  }
  if (!opts.dryRun || opts.index !== INDEX) {
    mkdirSync(dirname(opts.index), { recursive: true });
    writeFileSync(`${opts.index}.new`, JSON.stringify(index));
    renameSync(`${opts.index}.new`, opts.index);
  }
  if (opts.json) writeFileSync(opts.json, JSON.stringify(results.filter((j) => !j.addon).map(({ line, addon, addonNotes, cvNotes, ...j }) => ({ ...j, reason: reason({ line }) })), null, 1));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
