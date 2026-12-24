#!/usr/bin/env node
// Lists the jobs the scanner dropped on title alone that may still be worth a look:
// in Northern Virginia or remote US, and not rejected by a negative title keyword.
// The scanner records these as `skipped_title` rows in career-data/data/scan-history.tsv.
// It reuses career-ops' own title and location rules, so career-ops/ must be installed.
//
// Usage, from the repository root:
//   node tools/title-review.mjs              today's scan
//   node tools/title-review.mjs 2026-12-22   one day's scan
//   node tools/title-review.mjs --days 3     the last 3 days, today included
//
// Read the promising titles. When one kind of title keeps producing good jobs,
// add it to title_filter.positive in career-data/portals.yml.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CO = join(ROOT, 'career-ops');
const PORTALS = join(ROOT, 'career-data', 'portals.yml');
const HISTORY = join(ROOT, 'career-data', 'data', 'scan-history.tsv');

if (!existsSync(join(CO, 'scan.mjs'))) {
  console.error('career-ops/ is not installed in this folder. README.md has the setup steps.');
  process.exit(1);
}
const load = (rel) => import(pathToFileURL(join(CO, rel)).href);
const { loadYaml } = await load('lib/yaml-document.mjs');
const { buildTitleFilter } = await load('title-keywords.mjs');
const { buildLocationFilter } = await load('scan.mjs');
const { parseScanHistoryLine } = await load('lib/scan-history-columns.mjs');

const localDate = (d) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
const args = process.argv.slice(2);
const days = new Set();
const di = args.indexOf('--days');
if (di >= 0) {
  const n = Number(args[di + 1]);
  if (!Number.isInteger(n) || n < 1) {
    console.error('--days needs a whole number, 1 or more.');
    process.exit(1);
  }
  for (let i = 0; i < n; i++) days.add(localDate(new Date(Date.now() - i * 86400000)));
} else if (args[0] && /^\d{4}-\d{2}-\d{2}$/.test(args[0])) {
  days.add(args[0]);
} else if (args.length === 0) {
  days.add(localDate(new Date()));
} else {
  console.error('Usage: node tools/title-review.mjs [YYYY-MM-DD | --days N]');
  process.exit(1);
}

const cfg = loadYaml(readFileSync(PORTALS, 'utf8')) ?? {};
// More title words from this computer's local steps, if it has any (tools/jazzhr-sitemap.mjs says what they are).
const LOCAL_STEPS = join(ROOT, 'private', 'career-profile', 'local-steps.mjs');
const localTitles = existsSync(LOCAL_STEPS) ? (await import(pathToFileURL(LOCAL_STEPS).href)).titles ?? [] : [];
// With no positive list, career-ops' title filter only applies the negative keywords.
const notRejected = buildTitleFilter({ negative: [...(cfg.title_filter?.negative ?? []), ...localTitles] });
const locationOk = buildLocationFilter(cfg.location_filter);
// The local places are the allow-list entries that are not country-wide or generic.
const GENERIC = new Set(['united states', 'usa', 'remote', 'north america', 'americas']);
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const places = (cfg.location_filter?.allow ?? []).map(String).filter((p) => !GENERIC.has(p.toLowerCase()));
const localRe = new RegExp(`\\b(${places.map(escape).join('|')})\\b|,\\s*VA\\b|\\bVirginia\\b`, 'i');
const remoteRe = /\b(remote|anywhere|work from home)\b/i;

const seen = new Set();
const rows = [];
for (const line of readFileSync(HISTORY, 'utf8').split('\n').slice(1)) {
  if (!line.trim()) continue;
  const r = parseScanHistoryLine(line);
  if (r.status !== 'skipped_title' || !days.has(r.first_seen) || seen.has(r.url)) continue;
  const loc = r.location || '';
  if (!(localRe.test(loc) || remoteRe.test(loc))) continue;
  if (!locationOk(loc, r.url, r.title) || !notRejected(r.title)) continue;
  seen.add(r.url);
  rows.push(r);
}
rows.sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
for (const r of rows) console.log(`${clip(r.title, 70)} | ${clip(r.company, 30)} | ${clip(r.location, 50)} | ${r.url}`);
console.log(`\n${rows.length} jobs dropped on title alone (${[...days].sort().join(', ')}), in Northern Virginia or remote US, not rejected by a negative keyword.`);
