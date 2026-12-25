#!/usr/bin/env node
// Greenhouse gives each post a number of its own, and the number of the job behind it (internal_job_id).
// One job can have several posts, with other titles, places or dates, and they are one job to apply to.
// On five large boards, posts outnumbered jobs by 9 percent (research/77-job-search-improvements-2026-12-24.md,
// section 3.5). This file keeps the job number of every Greenhouse post that the tools read, so that a later
// post of a job is known for what it is. tools/prescreen.mjs and tools/board-sweep.mjs read it and add to it.
// It lives in career-data/data/cache/, which is not in git.
//
// Usage, from the repository root:
//   node tools/job-ids.mjs              how many posts and jobs it knows
//   node tools/job-ids.mjs --backfill   reads, once, the Greenhouse links of the tracker and of the jobs waiting in
//                                       pipeline.md that it does not know yet. A closed post no longer names its
//                                       job, so it stays unknown.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openReader, parseLink, postingKey } from './read-posting.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const JOB_IDS = join(ROOT, 'career-data', 'data', 'cache', 'job-ids.json');

// { posting key: job number }
export function readJobIds(file = JOB_IDS) {
  try { return new Map(Object.entries(JSON.parse(readFileSync(file, 'utf8')))); } catch { return new Map(); }
}
export function saveJobIds(ids, file = JOB_IDS) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(`${file}.new`, JSON.stringify(Object.fromEntries(ids)));
  renameSync(`${file}.new`, file);
}
// Adds the job numbers of jobs that were read ({ url, jobId }). Returns how many were new or changed.
export function addJobIds(ids, jobs) {
  let n = 0;
  for (const j of jobs) {
    if (!j?.url || !j.jobId) continue;
    const key = postingKey(j.url);
    if (ids.get(key) !== j.jobId) { ids.set(key, j.jobId); n++; }
  }
  return n;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length && args[0] !== '--backfill') {
    console.error('Usage: node tools/job-ids.mjs [--backfill]');
    process.exit(1);
  }
  const ids = readJobIds();
  if (args[0] === '--backfill') {
    const { openRecords } = await import('./prescreen.mjs');
    const records = openRecords();
    const pending = records.pipeline.filter((j) => j.section === 'pending').map((j) => j.url);
    const links = [...new Set([...records.tracker.flatMap((r) => r.links), ...pending].filter((u) => parseLink(u)?.system === 'gh'))]
      .filter((u) => !ids.has(postingKey(u)));
    const reader = openReader({ cacheMs: 0 }); // a saved copy from before 2026-12-24 has no job number
    const count = { known: 0, closed: 0, none: 0, failed: 0 };
    for (const url of links) {
      const p = await reader.read(url);
      if (p.closed) count.closed++;
      else if (p.error) count.failed++;
      else if (p.jobId) { ids.set(postingKey(url), p.jobId); count.known++; }
      else count.none++;
    }
    saveJobIds(ids);
    console.log(`${links.length} Greenhouse links read: ${count.known} with a job number, ${count.closed} closed, ${count.none} without one, ${count.failed} not read.`);
  }
  const jobs = new Map();
  for (const job of ids.values()) jobs.set(job, (jobs.get(job) ?? 0) + 1);
  console.log(`Known: ${ids.size} posts of ${jobs.size} jobs; ${[...jobs.values()].filter((n) => n > 1).length} jobs have 2 or more posts.`);
}

// No top-level await: --backfill imports tools/prescreen.mjs, which imports this file.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((err) => { console.error(err); process.exitCode = 1; });
