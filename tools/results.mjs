#!/usr/bin/env node
// The weekly count: what the applications brought, by age of the posting, source, role and score.
//
//   node tools/results.mjs            all applications
//   node tools/results.mjs --days 28  only those sent in the last 28 days
//
// It reads the tracker, the scan log and the reports, and prints to the terminal. It changes no
// file, and its output is for the owner: don't copy it into a tracked file.
//
// Most answers need about two weeks, so the rates count only applications that are at least 14 days
// old, and only in groups of 50 or more. Each rate comes with its likely range. Two groups differ only
// if their ranges don't overlap: 2 of 60 and 5 of 60 can be the same thing.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openRecords, isoDay, load } from './prescreen.mjs';
import { postingKey } from './read-posting.mjs';

export const RIPE_DAYS = 14;
export const ENOUGH = 50;
const DAY = 24 * 60 * 60 * 1000;
const days = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);

// Where a job came from, by the name the scan log keeps for it.
export function sourceOf(portal) {
  if (!portal) return 'found by hand or by a search';
  if (/^board-sweep/.test(portal)) return 'sweep of all job boards';
  if (/^prescreen-dropped/.test(portal)) return 'dropped by the scan, saved by the rules';
  if (/^(?:prescreen-links|jazzhr-sitemap)/.test(portal)) return 'lists and sitemaps';
  return 'daily scan';
}
export function familyOf(title) {
  const t = String(title);
  if (/\b(?:supply|procurement|sourcing|buyer|planner|planning|capacity|inventory|logistics|vendor|program|project|commodity|materials|scheduler|coordinator)\b/i.test(t)) return 'planning, supply and program';
  if (/\b(?:support|account manager|customer|client|solutions?|sales engineer|pre-?sales|implementation|onboarding|integrations?|forward deployed|deployment|incident|consultant|help ?desk)\b/i.test(t)) return 'customer-facing technical';
  if (/\b(?:ai|ml|llm|genai|machine learning|software|developer)\b/i.test(t)) return 'AI and software';
  if (/\b(?:data|analyst|analytics|bi|business intelligence|reporting|operations|systems?|devops|cloud|automation|platform)\b/i.test(t)) return 'data, analytics and operations';
  return 'other';
}
export const ageGroup = (age) => (age == null ? 'date not known' : age <= 3 ? '0 to 3 days old' : age <= 7 ? '4 to 7 days old' : age <= 30 ? '8 to 30 days old' : 'over 30 days old');
const scoreGroup = (score) => (score == null ? 'no score' : score >= 4 ? '4.0 and up' : score >= 3.5 ? '3.5 to 3.9' : 'under 3.5');
const GOOD = /^(?:assessment|interview|offer)/i, NO = /^(?:rejected|no response)/i;

// The range in which the true rate lies in 95 of 100 cases (Wilson), in percent.
export function likely(good, n) {
  const z = 1.96, p = good / n, d = 1 + z * z / n, mid = p + z * z / (2 * n), half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return [(mid - half) / d, (mid + half) / d].map((x) => Math.max(0, Math.round(100 * x)));
}

// rows: { sent, title, score, status, posted, portal }. One table for each question.
export function tables(rows, today) {
  const by = { 'Age of the posting on the day of the application': (r) => ageGroup(r.posted ? Math.max(0, days(r.posted, r.sent)) : null), Source: (r) => sourceOf(r.portal), Role: (r) => familyOf(r.title), Score: (r) => scoreGroup(r.score) };
  return Object.entries(by).map(([name, group]) => {
    const groups = new Map();
    for (const r of rows) {
      const g = groups.get(group(r)) ?? { sent: 0, ripe: 0, good: 0, ripeGood: 0, no: 0 };
      const ripe = days(r.sent, today) >= RIPE_DAYS, good = GOOD.test(r.status);
      g.sent++; g.good += good; g.no += NO.test(r.status); g.ripe += ripe; g.ripeGood += ripe && good;
      groups.set(group(r), g);
    }
    return { name, groups: [...groups].map(([group, g]) => ({ group, ...g, rate: g.ripe >= ENOUGH ? Math.round((100 * g.ripeGood) / g.ripe) : null, range: g.ripe >= ENOUGH ? likely(g.ripeGood, g.ripe) : null })).sort((a, b) => b.sent - a.sent) };
  });
}

// The day a posting went online, as the top of its report states it ("posted 2026-12-16"). The scan
// log has the date of only one job in four, because most jobs came from a search.
export function postedIn(report, sent) {
  const top = report.split(/\n## /)[0];
  return [...top.matchAll(/\b(?:published|posted)(?:[ _]?(?:at|on|date))?\b[^0-9\n]{0,30}?(20\d\d-\d\d-\d\d)/gi)].map((m) => m[1]).filter((day) => day <= sent).sort()[0] ?? '';
}

// Rows of the tracker that were sent, joined with the scan log and the reports.
export function sentRows(trackerText, tracker, history, report = () => '') {
  const line = new Map(trackerText.split('\n').map((l) => [Number(l.split('|')[1]), l]));
  return tracker.filter((r) => r.sent).map((r) => {
    const l = line.get(r.n) ?? '', log = r.links.map((u) => history.get(postingKey(u))).find(Boolean);
    const sent = /\bApplied (20\d\d-\d\d-\d\d)/.exec(l)?.[1] ?? r.date;
    return { n: r.n, sent, title: r.title, status: r.status, score: Number(/(\d(?:\.\d)?)\/5/.exec(l)?.[1]) || null, posted: postedIn(report(r.n), sent) || log?.posted || '', portal: log?.portal ?? '' };
  });
}

async function main() {
  const i = process.argv.indexOf('--days'), last = i > 0 ? Number(process.argv[i + 1]) : Infinity, today = isoDay();
  if (Number.isNaN(last) || process.argv.slice(2).some((a, k) => a !== '--days' && k !== i - 1)) { console.error('Usage: node tools/results.mjs [--days 28]'); process.exit(1); }
  const records = openRecords({ today });
  const { parseScanHistoryLine, scanHistoryDataLines } = await load('lib/scan-history-columns.mjs');
  const history = new Map();
  if (existsSync(records.files.history)) for (const l of scanHistoryDataLines(readFileSync(records.files.history, 'utf8'))) {
    const r = parseScanHistoryLine(l), key = postingKey(r.url);
    // A job the scan dropped and another tool saved belongs to that tool.
    if (!history.has(key) || r.status === 'added') history.set(key, { portal: r.portal, posted: /^\d{4}-/.test(r.posted_at ?? '') ? r.posted_at.slice(0, 10) : history.get(key)?.posted ?? '' });
  }
  const folder = join(dirname(records.files.tracker), '..', 'reports'), names = existsSync(folder) ? readdirSync(folder) : [];
  const report = (n) => { const name = names.find((x) => Number(x.split('-')[0]) === n); return name ? readFileSync(join(folder, name), 'utf8') : ''; };
  const rows = sentRows(readFileSync(records.files.tracker, 'utf8'), records.tracker, history, report).filter((r) => days(r.sent, today) < last);
  const ripe = rows.filter((r) => days(r.sent, today) >= RIPE_DAYS), good = rows.filter((r) => GOOD.test(r.status));
  const week = rows.filter((r) => days(r.sent, today) < 7), dated = week.filter((r) => r.posted);
  console.log(`${rows.length} applications, ${good.length} with an assessment or interview, ${rows.filter((r) => NO.test(r.status)).length} turned down.`);
  console.log(`${ripe.length} are at least ${RIPE_DAYS} days old and count for the rates.`);
  if (week.length) console.log(`Last 7 days: ${week.length} sent. ${dated.filter((r) => days(r.posted, r.sent) <= 7).length} of the ${dated.length} with a known date went to a posting of the same week.`);
  for (const t of tables(rows, today)) {
    console.log(`\n${t.name}`);
    for (const g of t.groups) console.log(`  ${g.group.padEnd(42)} sent ${String(g.sent).padStart(3)} | old enough ${String(g.ripe).padStart(3)} | assessment or interview ${String(g.good).padStart(2)} | ${g.rate == null ? 'too few to compare' : `${g.rate}%, likely ${g.range.join(' to ')}%`}`);
  }
  if (ripe.length < 2 * ENOUGH) console.log(`\nToo early to change anything: wait for ${2 * ENOUGH} applications that are ${RIPE_DAYS} days old. Now it is ${ripe.length}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
