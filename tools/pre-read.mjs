#!/usr/bin/env node
// A first opinion on new postings from a cheap reader, so that only the good ones get a full evaluation.
//
//   node tools/pre-read.mjs                   packs the pending jobs that passed the rules, the best 90
//   node tools/pre-read.mjs --max 45          fewer
//   node tools/pre-read.mjs --file list.txt   packs a list instead: link | employer | title | place | posted
//   node tools/pre-read.mjs --show            prints what the reader said, the best first
//
// 1. The first command writes private/pre-read/packet.md: the postings with their pay, place and
//    date, without benefits and legal text. Git ignores that folder.
// 2. Start one subagent with the model sonnet and this task:
//    "Read tools/pre-read-brief.md and do what it says." It writes private/pre-read/labels.json.
//    90 postings take about a minute and 180,000 tokens, 2,000 each.
// 3. --show lists the jobs. Evaluate the ones marked apply first, and leave out the ones marked skip.
//
// Tested on 61 past postings that had passed the rules and had a full evaluation: of the 23 that the
// reader marked apply, 20 were good. Of the 34 good ones it marked 4 skip.
//
// What the reader says is about the owner. It stays in private/ and out of tracked files.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openRecords } from './prescreen.mjs';
import { each, openReader, postingKey } from './read-posting.mjs';

const FOLDER = join(dirname(fileURLToPath(import.meta.url)), '..', 'private', 'pre-read');
const MAX = 90; // one reader keeps its care up to about this many
const LONG = 3000; // characters of one posting

// Lines that decide nothing, and lines that must stay even among them.
const DROP = /equal (?:opportunity|employment)|accommodat|dental|vision insurance|401\s?\(?k|paid time off|\bPTO\b|\bperks?\b|our values|privacy (?:policy|notice)|e-verify|background check|fraud|scam|recruiting agenc|unsolicited|pronoun|diversity|inclusi|protected veteran|disabilit|parental leave|wellness|holidays|cookies|personal data/i;
const KEEP = /citizen|clearance|sponsor|authoriz|travel|on-?site|hybrid|remote|relocat|\byears?\b|degree|certif|\$\s?\d|salary|commission|shift|on-?call|weekend|contract/i;
const NEEDS = /requirements|qualifications|what (?:you|we)[^\n]{0,30}(?:bring|need|look)|who you are|you have|must[- ]have|skills|about you/i;
export function shorten(text) {
  const t = text.split('\n').map((l) => l.trim()).filter((l) => l && (!DROP.test(l) || (KEEP.test(l) && l.length < 220))).join('\n');
  if (t.length <= LONG) return t;
  const at = t.slice(700).search(NEEDS), from = Math.max(1000, 700 + Math.max(0, at));
  const rest = t.slice(from + 1700).split('\n').filter((l) => KEEP.test(l)).map((l) => l.slice(0, 200)).join('\n').slice(0, 450);
  return `${t.slice(0, 1000)}\n[...]\n${t.slice(from, from + 1700)}${rest ? `\n[...]\n${rest}` : ''}`;
}

// The pending jobs with a note of the rules: `read` before `maybe`, then the higher score, then the newer one.
export function toRead(pipeline, max = MAX) {
  const rules = (j) => /\brules (read|maybe) (\d(?:\.\d)?)/.exec(j.note);
  return pipeline.filter((j) => j.section === 'pending' && j.line.startsWith('- [ ]') && j.url && rules(j)).map((j) => ({ ...j, rules: rules(j) }))
    .sort((a, b) => b.rules[1].localeCompare(a.rules[1]) || b.rules[2] - a.rules[2] || b.posted.localeCompare(a.posted)).slice(0, max);
}

export function packet(jobs) {
  return jobs.map(({ job, posting: p }, i) => [
    `## ${i + 1}. ${p.title || job.title}`,
    `Employer: ${job.company}`,
    `Place: ${[...new Set([p.location, job.place].filter(Boolean).flatMap((x) => x.split(' · ')))].join(' · ') || 'not stated'}`,
    `Pay field: ${(p.pay || 'none').split('\n').slice(0, 3).join('; ').slice(0, 200)}`,
    `Posted: ${p.posted || job.posted || 'unknown'}`,
    '', shorten(p.text), '',
  ].join('\n')).join('\n');
}

// The reader's labels joined with the jobs, the best first. It says which numbers are missing.
export function joined(jobs, labels) {
  const by = new Map(labels.map((l) => [l.n, l])), order = { apply: 0, consider: 1, skip: 2 };
  const missing = jobs.filter((j) => !Object.hasOwn(order, by.get(j.n)?.label ?? '')).map((j) => j.n);
  const list = jobs.filter((j) => !missing.includes(j.n)).map((j) => ({ ...j, ...by.get(j.n) }));
  return { missing, list: list.sort((a, b) => order[a.label] - order[b.label] || b.score - a.score) };
}

async function main() {
  const argv = process.argv.slice(2), value = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : null);
  const files = { packet: join(FOLDER, 'packet.md'), jobs: join(FOLDER, 'jobs.json'), labels: join(FOLDER, 'labels.json') };
  if (argv.includes('--show')) {
    if (!existsSync(files.labels)) return console.log('No labels yet. The reader writes private/pre-read/labels.json.');
    const { missing, list } = joined(JSON.parse(readFileSync(files.jobs, 'utf8')), JSON.parse(readFileSync(files.labels, 'utf8')));
    for (const j of list) console.log(`${j.label.padEnd(8)} ${Number(j.score).toFixed(1)} | ${j.company} | ${j.title} | ${j.why} | ${j.url}`);
    const n = (label) => list.filter((j) => j.label === label).length;
    return console.log(`\n${n('apply')} apply, ${n('consider')} consider, ${n('skip')} skip.${missing.length ? ` No label for: ${missing.join(', ')}.` : ''}`);
  }
  const max = Number(value('--max') ?? MAX), file = value('--file');
  if (!max || argv.some((a) => a.startsWith('--') && !['--max', '--file'].includes(a))) { console.error('Usage: node tools/pre-read.mjs [--max 90] [--file list.txt] | --show'); process.exit(1); }
  const list = file
    ? readFileSync(file, 'utf8').split('\n').filter((l) => /^https?:/.test(l)).map((l) => { const [url, company = '', title = '', place = '', posted = ''] = l.split('|').map((x) => x.trim()); return { url, company, title, place, posted }; }).slice(0, max)
    : toRead(openRecords().pipeline, max);
  if (!list.length) return console.log('Nothing to pack: no pending job has a note of the rules ("rules read 3.9: ..."). prescreen.mjs --write and board-sweep.mjs write them.');
  const reader = openReader(), read = new Map();
  await each(list, 6, async (job) => { read.set(postingKey(job.url), await reader.read(job.url)); });
  const jobs = list.map((job) => ({ job, posting: read.get(postingKey(job.url)) })).filter((x) => x.posting.text);
  if (!jobs.length) return console.log(`Nothing to pack: none of the ${list.length} jobs could be read.`);
  mkdirSync(FOLDER, { recursive: true });
  rmSync(files.labels, { force: true });
  writeFileSync(files.packet, packet(jobs));
  writeFileSync(files.jobs, JSON.stringify(jobs.map(({ job }, i) => ({ n: i + 1, url: job.url, company: job.company, title: job.title }))));
  console.log(`${jobs.length} postings are in private/pre-read/packet.md${list.length > jobs.length ? `, ${list.length - jobs.length} are closed or could not be read` : ''}.\nNow start one sonnet subagent: "Read tools/pre-read-brief.md and do what it says."`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
