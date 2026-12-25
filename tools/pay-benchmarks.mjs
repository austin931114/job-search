#!/usr/bin/env node
// What an occupation pays in the Washington-Arlington-Alexandria metro area, from BLS (Occupational Employment and
// Wage Statistics, the newest May release). It gives a posting that shows no pay an estimate to go by
// (research/77-job-search-improvements-2026-12-24.md, section 3.7). The figures cover all levels of experience
// and the whole metro area, with DC and parts of Maryland and West Virginia. So they are a rough guide, never a
// limit: tools/prescreen.mjs only notes them.
//
// Usage, from the repository root:
//   node tools/pay-benchmarks.mjs                   the saved figures
//   node tools/pay-benchmarks.mjs "Supply Planner"  which occupation a title gets, and its figures
//   node tools/pay-benchmarks.mjs --refresh         asks the BLS API again and writes career-data/data/pay-benchmarks.tsv.
//                                                   Once a year is enough: BLS publishes the May figures each spring.
// The BLS API without a key allows 25 requests a day of 25 series each. A refresh takes 3. The request holds
// only series numbers.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const BENCHMARKS = join(ROOT, 'career-data', 'data', 'pay-benchmarks.tsv');
const AREA = '0047900'; // Washington-Arlington-Alexandria, DC-VA-MD-WV
const API = 'https://api.bls.gov/publicAPI/v1/timeseries/data/';
const TYPES = { p25: '12', median: '13', p75: '14', mean: '04' }; // annual wages
const COLUMNS = ['soc', 'occupation', 'p25', 'median', 'p75', 'mean', 'year', 'area', 'source'];

// [SOC code, BLS occupation, which titles belong to it]. The first match wins. Only titles that name the occupation
// or fit its BLS definition plainly are listed. A title that fits none, or several, gets no estimate: data analyst,
// customer support, customer success, DevOps and data engineer titles, for example.
export const OCCUPATIONS = [
  ['41-9031', 'Sales Engineers', /\b(?:sales engineer|solutions? (?:engineer|consultant)|pre-?sales (?:engineer|consultant))/i],
  ['15-2051', 'Data Scientists', /\b(?:data scientist|machine learning scientist|applied scientist|business intelligence (?:analyst|developer|engineer)|bi (?:analyst|developer|engineer))/i],
  ['15-1231', 'Computer Network Support Specialists', /\b(?:network (?:support|technician)|noc (?:engineer|technician|analyst))/i],
  ['15-1232', 'Computer User Support Specialists', /\b(?:(?:technical|application|it|desktop|end[- ]user|computer) support|support (?:engineer|technician)|help ?desk|service desk)/i],
  ['15-1244', 'Network and Computer Systems Administrators', /\b(?:systems? administrator|sysadmin|network administrator|(?:linux|unix|windows) administrator)/i],
  ['43-5061', 'Production, Planning, and Expediting Clerks', /\b(?:expediter|expeditor|production (?:scheduler|control (?:clerk|coordinator)))/i],
  ['13-1020', 'Buyers and Purchasing Agents', /\b(?:buyer|purchasing (?:agent|specialist|analyst|coordinator)|procurement (?:specialist|analyst|coordinator))/i],
  ['13-1081', 'Logisticians', /\b(?:logistics|logistician|supply chain|demand planner|supply planner|materials? planner)/i],
  ['13-1051', 'Cost Estimators', /\b(?:cost )?estimator\b/i],
  ['17-2112', 'Industrial Engineers', /\bindustrial engineer/i],
  ['15-2031', 'Operations Research Analysts', /\boperations research/i],
  ['13-1082', 'Project Management Specialists', /\b(?:project (?:manager|coordinator|specialist|analyst)|program (?:manager|coordinator|specialist|analyst)|pmo (?:analyst|specialist))/i],
  ['15-1211', 'Computer Systems Analysts', /\b(?:systems analyst|business systems|erp analyst|crm (?:analyst|administrator)|salesforce (?:analyst|administrator))/i],
  ['15-1243', 'Database Architects', /\b(?:database architect|data warehous\w* (?:engineer|developer|specialist|architect))/i],
  ['13-1111', 'Management Analysts', /\b(?:management analyst|business analyst|business process analyst|process improvement (?:analyst|specialist))/i],
  ['15-1252', 'Software Developers', /\b(?:software (?:engineer|developer)|full[- ]?stack (?:engineer|developer)|back[- ]?end (?:engineer|developer)|front[- ]?end (?:engineer|developer)|(?:web|application|mobile|salesforce|python|java(?:script)?) developer)/i],
];

const usd = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
const seriesOf = (soc, type) => `OEUM${AREA}000000${soc.replace('-', '')}${TYPES[type]}`;

// The saved figures: Map(SOC code => { soc, occupation, p25, median, p75, mean, year }).
export function loadBenchmarks(file = BENCHMARKS) {
  if (!existsSync(file)) return new Map();
  const [head, ...lines] = readFileSync(file, 'utf8').split('\n').filter(Boolean);
  const cols = head.split('\t');
  return new Map(lines.map((line) => {
    const r = Object.fromEntries(line.split('\t').map((v, i) => [cols[i], v]));
    for (const k of Object.keys(TYPES)) r[k] = r[k] ? Number(r[k]) : null;
    return [r.soc, r];
  }));
}

// The occupation of a title and its figures, or null.
export function payGuess(title, rows = loadBenchmarks()) {
  const hit = OCCUPATIONS.find(([, , re]) => re.test(String(title ?? '')));
  const row = hit && rows.get(hit[0]);
  return row && row.median ? { ...row, occupation: hit[1] } : null;
}
// The words for a note: "estimate, not from the posting: area pay for logisticians (BLS May 2025, all levels)
// 25th percentile $81,410, median $104,330".
export const guessNote = (g) => `estimate, not from the posting: area pay for ${g.occupation.toLowerCase()} (BLS ${g.year}, all levels) ${g.p25 ? `25th percentile ${usd(g.p25)}, ` : ''}median ${usd(g.median)}`;

// Asks the BLS API for every occupation above and returns the rows.
export async function fetchBenchmarks({ post = postJson } = {}) {
  const socs = [...new Map(OCCUPATIONS.map(([soc, occupation]) => [soc, occupation])).entries()];
  const wanted = socs.flatMap(([soc]) => Object.keys(TYPES).map((t) => seriesOf(soc, t)));
  const values = new Map();
  let year = '';
  for (let i = 0; i < wanted.length; i += 25) {
    const answer = await post(API, { seriesid: wanted.slice(i, i + 25) });
    if (answer.status !== 'REQUEST_SUCCEEDED') throw new Error(`BLS: ${answer.status} ${(answer.message ?? []).join(' ')}`.trim());
    for (const s of answer.Results?.series ?? []) {
      const newest = [...(s.data ?? [])].sort((a, b) => String(b.year).localeCompare(String(a.year)))[0];
      const v = Number(String(newest?.value ?? '').replace(/,/g, ''));
      if (newest && Number.isFinite(v) && v > 0) { values.set(s.seriesID, v); year = year > newest.year ? year : newest.year; }
    }
  }
  return socs.map(([soc, occupation]) => ({
    soc, occupation, ...Object.fromEntries(Object.keys(TYPES).map((t) => [t, values.get(seriesOf(soc, t)) ?? null])),
    year: `May ${year}`, area: 'Washington-Arlington-Alexandria, DC-VA-MD-WV', source: `BLS OEWS, series OEUM${AREA}000000`,
  }));
}
async function postJson(url, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'job-search-tools (personal use)' }, body: JSON.stringify(body), signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`BLS answered HTTP ${res.status}`);
  return res.json();
}
export const benchmarksText = (rows) => `${[COLUMNS.join('\t'), ...rows.map((r) => COLUMNS.map((c) => r[c] ?? '').join('\t'))].join('\n')}\n`;

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--refresh') {
    const rows = await fetchBenchmarks();
    const missing = rows.filter((r) => !r.median).map((r) => r.occupation);
    writeFileSync(BENCHMARKS, benchmarksText(rows));
    console.log(`${rows.length} occupations written to career-data/data/pay-benchmarks.tsv (${rows[0]?.year}).${missing.length ? ` No median for: ${missing.join(', ')}.` : ''}`);
    return;
  }
  const rows = loadBenchmarks();
  if (!rows.size) return console.log('No figures saved yet. Run: node tools/pay-benchmarks.mjs --refresh');
  if (args.length) {
    for (const title of args) { const g = payGuess(title, rows); console.log(`${title}: ${g ? guessNote(g) : 'no occupation fits this title'}`); }
    return;
  }
  for (const r of rows.values()) console.log(`${r.soc}  ${r.occupation.padEnd(46)} 25th ${r.p25 ? usd(r.p25) : '-'}  median ${r.median ? usd(r.median) : '-'}  75th ${r.p75 ? usd(r.p75) : '-'}  (${r.year})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
