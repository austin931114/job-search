#!/usr/bin/env node
// Finds new JazzHR jobs in Northern Virginia or remote US. JazzHR hosts about 7,000
// small employers' job boards (*.applytojob.com) and has no list of them, so the
// daily scan reads only the JazzHR boards named in career-data/portals.yml. JazzHR's
// sitemap does list them: robots.txt on app.jazz.co names five sitemap files that
// link every open job.
//
// What a run does:
//   1. Reads the sitemap and keeps the links whose title passes title_filter.
//   2. Leaves out every link already in career-data/data/scan-history.tsv (any
//      status), pipeline.md, applications.md or the private log of step 4.
//   3. Reads each remaining employer's board once, for each job's real title and
//      place, and applies title_filter and location_filter again. It also drops a
//      place whose every named state is outside Virginia, unless the place or the
//      title says remote. location_filter lets "Arlington, TX" and "Gainesville, FL"
//      through, because its allow list names bare town names
//      (research_notes/job-search-2026-12-23/NEW-SOURCES.md, section 7).
//   4. Opens each job that passes. It applies max_posting_age_days, the
//      blacklist, and the word filter in private/career-profile/posting-filter.json
//      to the description and the employer's own application-form questions. The
//      filter is a word search, so the run prints the words it found for each job
//      it drops, and logs those jobs in private/career-profile/word-filter-log.tsv.
//      Neither file is in git: on a computer without the filter, the run says so
//      and leaves that check to triage.
//   5. Adds the rest to pipeline.md for triage, with experience_filter's years
//      label. Every other job it checked gets one row in scan-history.tsv (portal
//      `jazzhr-sitemap`), so the next run skips it.
// It starts with one more step, for every source: the private filter file also has a
// list of title words. The scanner cannot read it, so a run first takes the waiting
// jobs whose title has one of those words out of pipeline.md, and prints them.
// Links whose title fails title_filter are not recorded, so the public scan log
// gets only the title-matching jobs, not all 100,000 links in the sitemap.
//
// It reuses career-ops' own filters and writers, so career-ops/ must be installed.
// It stops when JazzHR refuses requests (HTTP 403 or 429, or a Cloudflare check):
// run it again another day, and never work around a refusal.
//
// Usage, from the repository root:
//   node tools/jazzhr-sitemap.mjs                  check new links and save the results
//   node tools/jazzhr-sitemap.mjs --dry-run        check, but change no file in the repository
//   node tools/jazzhr-sitemap.mjs --max-boards 40  read at most 40 boards (a test)
//   node tools/jazzhr-sitemap.mjs --concurrency 2  read 2 boards at a time (default 3, at most 6)
//   node tools/jazzhr-sitemap.mjs --job <link>     check this job link instead of the
//                                                  sitemap; repeat for more links
// The sitemap files are kept for 12 hours in the system's temporary folder, so a
// second run on the same day does not download them again; --fresh downloads them.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CO = join(ROOT, 'career-ops');
if (!existsSync(join(CO, 'scan.mjs'))) {
  console.error('career-ops/ is not installed in this folder. README.md has the setup steps.');
  process.exit(1);
}
const load = (rel) => import(pathToFileURL(join(CO, rel)).href);
const scan = await load('scan.mjs');
const { loadYaml } = await load('lib/yaml-document.mjs');
const { parseScanHistoryLine, scanHistoryDataLines } = await load('lib/scan-history-columns.mjs');
const http = await load('providers/_http.mjs');
const jazz = await load('providers/jazzhr.mjs');
const { htmlToText } = await load('providers/_html-to-text.mjs');
const { decodeEntities } = await load('providers/_html-entities.mjs');
const { DEFAULT_USER_AGENT } = await load('user-agent.mjs');
const { resolveExperienceFilter, applyExperienceFilter } = await load('jd-years.mjs');
const { withPipelineLock } = await load('pipeline-lock.mjs');

const SOURCE = 'jazzhr-sitemap';
const FILTER_FILE = 'private/career-profile/posting-filter.json';
// Same columns as scan-history.tsv. Kept beside the filter, so not in git either.
const FILTER_LOG = join(ROOT, 'private/career-profile/word-filter-log.tsv');
const ROBOTS_URL = 'https://app.jazz.co/robots.txt';
const CACHE_DIR = join(tmpdir(), 'job-search-jazzhr-sitemap');
const CACHE_MS = 12 * 60 * 60 * 1000;
const DELAY_MS = 300; // pause before each board or job page request, per worker
const FLUSH_EVERY = 200; // boards between saves of the scan log rows for dropped jobs
const MAX_REFUSALS = 5;
// The same request the career-ops JazzHR reader makes for a board or job page.
const PAGE_OPTS = { redirect: 'error', headers: { 'User-Agent': http.BROWSER_LIKE_USER_AGENT, Accept: 'text/html' } };
const SITEMAP_OPTS = { headers: { 'User-Agent': DEFAULT_USER_AGENT, Accept: 'application/xml,text/xml' }, timeoutMs: 120_000, maxBytes: 64 * 1024 * 1024 };

// ── Options ─────────────────────────────────────────────────────────

const JOB_URL_RE = /^https?:\/\/([a-z0-9][a-z0-9-]*)\.applytojob\.com\/apply\/([a-z0-9]+)(?:\/([^?#\s<]*))?/i;
function parseJobUrl(raw) {
  const m = JOB_URL_RE.exec(String(raw ?? '').trim());
  if (!m) return null;
  const tenant = m[1].toLowerCase();
  const slug = (m[3] || '').replace(/\/+$/, '');
  return { tenant, id: m[2], slug, url: `https://${tenant}.applytojob.com/apply/${m[2]}${slug ? `/${slug}` : ''}` };
}
const idKey = (job) => `${job.tenant}/${job.id.toLowerCase()}`;

function usage(message) {
  if (message) console.error(message);
  console.error('Usage: node tools/jazzhr-sitemap.mjs [--dry-run] [--fresh] [--max-boards N] [--concurrency N] [--job <link>]...');
  process.exit(1);
}
const opts = { dryRun: false, fresh: false, maxBoards: Infinity, concurrency: 3, jobs: [] };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--dry-run') opts.dryRun = true;
  else if (a === '--fresh') opts.fresh = true;
  else if (a === '--max-boards' || a === '--concurrency') {
    const n = Number(argv[++i]);
    if (!Number.isInteger(n) || n < 1) usage(`${a} needs a whole number, 1 or more.`);
    if (a === '--max-boards') opts.maxBoards = n;
    else opts.concurrency = Math.min(n, 6);
  } else if (a === '--job') {
    const job = parseJobUrl(argv[++i]);
    if (!job) usage('--job needs a JazzHR job link: https://<employer>.applytojob.com/apply/<id>/<title>');
    opts.jobs.push(job);
  } else usage(`Unknown option: ${a}`);
}

// ── Settings and what was checked before ────────────────────────────

const localDate = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = localDate(new Date());
const cfg = loadYaml(readFileSync(scan.PORTALS_PATH, 'utf8')) ?? {};
const privateFilter = loadPrivateFilter();
const titleOk = scan.buildTitleFilter({
  ...cfg.title_filter, negative: [...(cfg.title_filter?.negative ?? []), ...(privateFilter?.titles ?? [])],
});
const locationOk = scan.buildLocationFilter(cfg.location_filter);
const ageOk = scan.buildPostingAgeFilter(cfg.max_posting_age_days);
const blacklist = scan.loadBlacklist();
const experience = resolveExperienceFilter(cfg.experience_filter, scan.loadCandidateYears());

// A JazzHR job counts as checked when any row in the scan log, the word filter's log,
// the pipeline or the tracker names it, whatever its status. Matched on employer and job id, so a job
// whose title (and so its link) changed is not checked twice.
function loadCheckedIds() {
  const ids = new Set();
  const add = (url) => {
    const job = parseJobUrl(url);
    if (job) ids.add(idKey(job));
  };
  for (const path of [scan.SCAN_HISTORY_PATH, FILTER_LOG]) {
    for (const line of scanHistoryDataLines(existsSync(path) ? readFileSync(path, 'utf8') : '')) {
      if (line.includes('.applytojob.com/')) add(parseScanHistoryLine(line).url);
    }
  }
  for (const key of scan.loadSeenUrls(scan.scanHistoryPolicy(cfg)).seen) add(key);
  return ids;
}

// ── robots.txt and the sitemap ──────────────────────────────────────

// The Allow and Disallow rules for all robots (`User-agent: *`).
function robotsRules(text) {
  const rules = [];
  let agents = [];
  let inRules = false;
  for (const raw of text.split(/\r?\n/)) {
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(raw.replace(/#.*/, '').trim());
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') {
      if (inRules) { agents = []; inRules = false; }
      agents.push(m[2].trim().toLowerCase());
    } else if (key === 'allow' || key === 'disallow') {
      inRules = true;
      if (agents.includes('*')) rules.push({ allow: key === 'allow', path: m[2].trim() });
    }
  }
  return rules;
}
// The longest matching rule wins. A rule with a wildcard is cut at its first `*`,
// which reads it more broadly than a crawler would: a doubt means "do not fetch".
function robotsAllow(rules, path) {
  let best = null;
  for (const rule of rules) {
    if (!rule.path) continue;
    const prefix = rule.path.split('*')[0].replace(/\$$/, '');
    if (path.startsWith(prefix) && (!best || prefix.length > best.prefix.length)) best = { ...rule, prefix };
  }
  return !best || best.allow;
}

async function readSitemap(ctx) {
  const robots = await http.fetchTextWithRetry(ctx, ROBOTS_URL, { headers: { 'User-Agent': DEFAULT_USER_AGENT }, timeoutMs: 30_000 });
  const rules = robotsRules(robots);
  // JazzHR serves this same robots.txt on every employer's host (checked 2026-12-23).
  for (const path of ['/feeds/google/xml/0', '/apply', '/apply/x/y']) {
    if (!robotsAllow(rules, path)) throw new Error(`JazzHR's robots.txt now disallows ${path}. Stop using this tool and check the rules.`);
  }
  const files = [...robots.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1].replace(/^http:/i, 'https:'));
  if (files.length === 0) throw new Error('JazzHR\'s robots.txt names no sitemap files.');
  mkdirSync(CACHE_DIR, { recursive: true });
  const links = new Map();
  for (const [i, url] of files.entries()) {
    const file = join(CACHE_DIR, `${i}.xml`);
    let xml;
    if (!opts.fresh && existsSync(file) && Date.now() - statSync(file).mtimeMs < CACHE_MS) {
      xml = readFileSync(file, 'utf8');
    } else {
      xml = await http.fetchTextWithRetry(ctx, url, SITEMAP_OPTS);
      writeFileSync(file, xml);
    }
    for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) {
      const job = parseJobUrl(m[1].replace(/&amp;/g, '&'));
      if (job) links.set(idKey(job), job);
    }
  }
  return { files: files.length, links: [...links.values()] };
}

const slugTitle = (slug) => {
  let text = slug;
  try { text = decodeURIComponent(slug); } catch { /* keep the raw slug */ }
  return text.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
};
// In the sitemap, a job id of 16 or more hex digits marks a closed posting: every
// page sampled on 2026-12-23 answered HTTP 410.
const closedId = (id) => /^[0-9a-f]{16,}$/i.test(id);

// ── Same-name towns in other states ─────────────────────────────────

const STATES = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado',
  CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky',
  LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota',
  MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire',
  NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota',
  OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia',
  WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
};
const STATE_NAME_RE = new RegExp(`\\b(${Object.values(STATES).sort((a, b) => b.length - a.length).join('|')})\\b`, 'gi');
const CODE_OF = Object.fromEntries(Object.entries(STATES).map(([code, name]) => [name.toLowerCase(), code]));
// True when the place names US states and none is Virginia, and neither the place
// nor the title says remote.
function otherStateOnly(location, title = '') {
  const text = String(location ?? '');
  if (/\b(?:remote|anywhere|work from home|telework)\b/i.test(`${text} ${title}`)) return false;
  const found = new Set();
  for (const m of text.matchAll(/,\s*([A-Z]{2})\b/g)) if (STATES[m[1]]) found.add(m[1]);
  for (const m of text.matchAll(STATE_NAME_RE)) found.add(CODE_OF[m[1].toLowerCase()]);
  return found.size > 0 && !found.has('VA');
}

// ── The private word filter ─────────────────────────────────────────
//
// The filter file lists `titles`, title words written as in title_filter.negative,
// and `rules` for the text of a posting. Each rule has `find`, the words to look for, and two lists
// of steps: `text` for the posting's sentences and `questions` for the employer's own
// application-form questions. For each match, the first step whose `if` is in the same
// sentence, and whose `unless` is not, decides: `drop` rules the job out, `note` adds a
// note for triage, `skip` ignores the match. A step without `if` always applies, and
// `{words}` stands for the words found.

function loadPrivateFilter() {
  const path = join(ROOT, FILTER_FILE);
  if (!existsSync(path)) return null;
  const re = (source) => (source ? new RegExp(source, 'i') : null);
  const steps = (list) => (list ?? []).map((step) => ({ ...step, if: re(step.if), unless: re(step.unless) }));
  const { titles = [], rules } = JSON.parse(readFileSync(path, 'utf8'));
  return { titles, rules: rules.map((rule) => ({ find: new RegExp(rule.find, 'gi'), text: steps(rule.text), questions: steps(rule.questions) })) };
}
const wordFilter = privateFilter?.rules;

// Takes the waiting jobs whose title has a private title word out of pipeline.md.
// Their links stay in the scan log, so the next scan does not add them again.
async function clearPipelineTitles() {
  if (!privateFilter?.titles.length || !existsSync(scan.PIPELINE_PATH)) return [];
  const passes = scan.buildTitleFilter({ negative: privateFilter.titles });
  return withPipelineLock(scan.PIPELINE_PATH, () => {
    const removed = [];
    const kept = readFileSync(scan.PIPELINE_PATH, 'utf8').split('\n').filter((line) => {
      if (!/^- \[ \] https?:\/\//.test(line) || passes(line.split(' | ')[2] ?? '')) return true;
      removed.push(line);
      return false;
    });
    if (removed.length > 0 && !opts.dryRun) scan.atomicWriteFile(scan.PIPELINE_PATH, kept.join('\n'));
    return removed;
  });
}

// The posting's sentences: block tags end one, and so does a full stop after a
// lowercase word ("U.S. based" stays whole). A description sent as escaped
// markup is unescaped first, so its tags still end sentences.
function sentences(title, html) {
  let raw = String(html ?? '');
  if (/&lt;\s*\/?[a-z]/i.test(raw)) raw = decodeEntities(raw);
  const marked = raw.replace(/<\/?(?:p|div|li|ul|ol|br|h[1-6]|tr|td|table|section)\b[^>]*>/gi, ' ¶ ');
  const text = htmlToText(marked, { cap: 200_000 });
  return [title, ...text.split(/¶|(?<=[a-z0-9)]{2}[.!?;])\s+(?=[A-Z])|\s[•·▪●]\s/)]
    .map((s) => String(s ?? '').trim())
    .filter(Boolean);
}

// { drop: the words that rule the job out, notes: wording worth a look in triage }
// `questions` are the employer's own application-form questions. JazzHR's standard
// questions, which are on every form, are not among them.
function screen(title, html, questions = []) {
  const drop = [];
  const notes = new Set();
  const check = (rule, steps, sentence) => {
    for (const m of sentence.matchAll(rule.find)) {
      const step = steps.find((x) => (!x.if || x.if.test(sentence)) && !x.unless?.test(sentence));
      if (step?.drop) drop.push(step.drop.replaceAll('{words}', () => m[0]));
      else if (step?.note) notes.add(step.note.replaceAll('{words}', () => m[0]));
    }
  };
  for (const s of sentences(title, html)) for (const rule of wordFilter ?? []) check(rule, rule.text, s);
  for (const q of questions) for (const rule of wordFilter ?? []) check(rule, rule.questions, q);
  return { drop: [...new Set(drop.map((w) => w.replace(/\s+/g, ' ')))], notes: [...notes] };
}

// ── Job pages ───────────────────────────────────────────────────────

function jobPostingNode(html) {
  for (const m of String(html).matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let parsed;
    try { parsed = JSON.parse(m[1].trim()); } catch { continue; }
    const items = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : [parsed];
    const node = items.find((it) => it && [].concat(it['@type']).includes('JobPosting'));
    if (node) return node;
  }
  return null;
}

const PER_YEAR = { YEAR: 1, MONTH: 12, WEEK: 52, DAY: 260, HOUR: 2080 };
function salaryOf(node) {
  const base = node?.baseSalary;
  const value = base?.value;
  if (!base || !value) return null;
  const factor = PER_YEAR[String(value.unitText || 'YEAR').toUpperCase()];
  if (!factor) return null;
  const min = Number(value.minValue ?? value.value);
  const max = Number(value.maxValue ?? value.value);
  if (!Number.isFinite(min) && !Number.isFinite(max)) return null;
  return { min: min * factor, max: max * factor, currency: base.currency || 'USD' };
}

// JazzHR job pages come in two layouts. The first marks the description
// `id="job-description"` and each employer question with a label whose id is
// `resumator-questionnaire-q<number>-label`. The second marks the description
// `id="resumator-job-description"`, the place `id="resumator-job-location"`, and
// puts each question's text in a `resumator-label` block inside `id="resumator-q<number>"`.
// Questions with a number are the employer's own; JazzHR's standard ones have names.

// The job description on the page: from the description block to the application form.
function pageDescription(html) {
  const start = html.search(/id=["'](?:resumator-)?job-description["']/i);
  if (start < 0) return '';
  const rest = html.slice(start);
  const ends = [/id=["']job-application["']/i, /id=["']resumator-job-application["']/i, /id=["']resumator-application/i, /<form\b/i]
    .map((re) => rest.search(re)).filter((i) => i > 0);
  return rest.slice(rest.indexOf('>') + 1, ends.length ? Math.min(...ends) : undefined);
}
const formQuestions = (html) => [
  ...html.matchAll(/<label\b[^>]*id=["']resumator-questionnaire-q\d+-label["'][^>]*>([\s\S]*?)<\/label>/gi),
  ...html.matchAll(/id=["']resumator-q\d+["'][^>]*>\s*<div\b[^>]*class=["'][^"']*resumator-label[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi),
].map((m) => htmlToText(m[1]).replace(/\*\s*$/, '').trim()).filter(Boolean);

// Fills the offer from its job page: description, posting and closing dates,
// employer name, pay, job type, and the place when the board gave none. Some
// employers' pages carry no structured job details (JSON-LD); the page's own
// header and description block are read then. Null when the page shows no job.
function readJobPage(html, offer) {
  const node = jobPostingNode(html);
  const described = node?.description || pageDescription(html);
  if (!node && !described) return null;
  if (node) {
    jazz.parseJazzHRDetail(html, offer);
    const name = node.hiringOrganization?.name;
    if (typeof name === 'string' && name.trim()) offer.company = htmlToText(name);
    const salary = salaryOf(node);
    if (salary) offer.salary = salary;
    if (typeof node.validThrough === 'string') offer.closesAt = node.validThrough;
    if (typeof node.employmentType === 'string') offer.employmentType = node.employmentType;
  }
  // The page title reads "Job title - Employer - Career Page".
  const parts = htmlToText((/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || '').split(/\s+-\s+/);
  if (parts.length >= 3 && /^career page$/i.test(parts.at(-1))) {
    if (!offer.title) offer.title = parts.slice(0, -2).join(' - ');
    if (!node?.hiringOrganization?.name) offer.company = parts.at(-2);
  }
  if (!offer.location) {
    const place = /title=["']Location["'][^>]*>\s*<i\b[^>]*fa-map-marker[^>]*>\s*<\/i>\s*([^<]+)/i.exec(html)
      || /id=["']resumator-job-location["'][^>]*>([^<]+)</i.exec(html);
    if (place) offer.location = htmlToText(place[1]);
  }
  if (!offer.description) offer.description = htmlToText(described);
  return { html: described, questions: formQuestions(html) };
}

const boardCompany = (html) => htmlToText((/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || '')
  .replace(/\s*-\s*Career Page\s*$/i, '').trim();

// ── The run ─────────────────────────────────────────────────────────

const ctx = http.makeHttpCtx();
const pause = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));
const isRefusal = (err) => err?.status === 403 || err?.status === 429 || http.isCloudflareChallenge(err);
const isGone = (err) => err?.status === 404 || err?.status === 410;
const brief = (err) => String(err?.message ?? err).split('\n')[0].slice(0, 120);

const STATUSES = ['skipped_title', 'skipped_location', 'skipped_age', 'skipped_content', 'skipped_expired'];
let pending = { kept: [], text: new Map(), ...Object.fromEntries(STATUSES.map((s) => [s, []])) };
const totals = { boards: 0, kept: 0, added: 0, blacklisted: 0, otherState: 0, failed: [], ...Object.fromEntries(STATUSES.map((s) => [s, 0])) };
const dropsForWording = [];
const keptForReport = [];
let refusals = 0;
let stopped = '';

function noteRefusal(err, url) {
  refusals++;
  if (refusals >= MAX_REFUSALS && !stopped) stopped = `JazzHR refused ${refusals} requests (last: ${brief(err)} for ${url})`;
}
function record(status, offer) {
  // A closed job keeps the title its link spells out.
  if (!offer.title) offer.title = slugTitle(parseJobUrl(offer.url)?.slug ?? '');
  pending[status].push(offer);
  totals[status]++;
}

function placeOk(offer) {
  if (!locationOk(offer.location, offer.url, offer.title, offer)) return false;
  if (!otherStateOnly(offer.location, offer.title)) return true;
  totals.otherState++;
  return false;
}

// Checks one job from its board row (or from its link alone when the board does
// not list it) and files it under a status, or keeps it for the pipeline.
async function checkJob(offer, { onBoard }) {
  if (onBoard) {
    if (!titleOk(offer.title)) return record('skipped_title', offer);
    if (offer.location && !placeOk(offer)) return record('skipped_location', offer);
  }
  const hadPlace = Boolean(offer.location);
  let html;
  try {
    await pause();
    html = await http.fetchTextWithRetry(ctx, jazz.assertJazzHRUrl(offer.url).href, PAGE_OPTS);
  } catch (err) {
    if (isRefusal(err)) return noteRefusal(err, offer.url);
    if (isGone(err)) return record('skipped_expired', offer);
    return totals.failed.push(`${offer.url}: ${brief(err)}`);
  }
  const page = readJobPage(html, offer);
  // A job missing from its employer's board whose page shows no job is closed.
  if (!page) return onBoard ? totals.failed.push(`${offer.url}: no job details on the page`) : record('skipped_expired', offer);
  if (!onBoard && !titleOk(offer.title)) return record('skipped_title', offer);
  if ((!onBoard || !hadPlace) && !placeOk(offer)) return record('skipped_location', offer);
  if (!ageOk(offer.postedAt)) return record('skipped_age', offer);
  if (blacklist.size > 0 && scan.findBlacklistEntry(blacklist, offer.company || '', offer.url)) {
    totals.blacklisted++;
    return;
  }
  const { drop, notes } = screen(offer.title, page.html, page.questions);
  if (drop.length > 0) {
    dropsForWording.push({ offer, words: drop });
    return record('skipped_content', offer);
  }
  offer.note = [`src: JazzHR sitemap ${today}`, ...notes].join('; ');
  pending.text.set(offer.url, htmlToText(page.html, { cap: 200_000 }));
  pending.kept.push(offer);
  totals.kept++;
}

async function readBoard(tenant, wanted) {
  const board = `https://${tenant}.applytojob.com/apply`;
  let html;
  try {
    await pause();
    html = await http.fetchTextWithRetry(ctx, board, PAGE_OPTS);
  } catch (err) {
    if (isRefusal(err)) return noteRefusal(err, board);
    if (isGone(err)) {
      for (const job of wanted) record('skipped_expired', { url: job.url, title: slugTitle(job.slug), company: tenant, source: SOURCE });
      totals.boards++;
      return;
    }
    return totals.failed.push(`${board}: ${brief(err)}`);
  }
  totals.boards++;
  const company = boardCompany(html) || tenant;
  const closed = (job) => record('skipped_expired', { url: job.url, title: slugTitle(job.slug), company: tenant, source: SOURCE });
  // An employer that left JazzHR keeps a board page with this title and no jobs.
  if (/^JazzHR\b.*\binactive\b/i.test(company)) {
    for (const job of wanted) closed(job);
    return;
  }
  let listed;
  try {
    listed = jazz.parseJazzHRList(html, board, company);
  } catch (err) {
    return totals.failed.push(`${board}: ${brief(err)}`);
  }
  const byId = new Map();
  for (const row of listed) {
    const job = parseJobUrl(row.url);
    if (job) byId.set(idKey(job), row);
  }
  for (const job of wanted) {
    if (stopped) return;
    const row = byId.get(idKey(job));
    const offer = row
      ? { ...row, source: SOURCE }
      : { url: job.url, title: '', company, location: '', source: SOURCE };
    await checkJob(offer, { onBoard: Boolean(row) });
  }
}

// Saves a scan log row for every job dropped so far. The kept jobs wait for the
// end of the run (`final`), so pipeline.md gets them as one block. If the run
// crashes before its end, the kept jobs are not recorded, and the next run
// finds them again.
async function flush(final = false) {
  const batch = pending;
  pending = { kept: final ? [] : batch.kept, text: final ? new Map() : batch.text, ...Object.fromEntries(STATUSES.map((s) => [s, []])) };
  let kept = final ? batch.kept : [];
  if (experience.enabled && kept.length > 0) {
    const { kept: labelled, dropped } = await applyExperienceFilter(kept, experience, { fetchJd: async (url) => batch.text.get(url) || null });
    kept = labelled;
    if (dropped.length > 0) {
      totals.kept -= dropped.length;
      if (!opts.dryRun) await scan.appendUnrecordedToScanHistory(dropped, today, 'skipped_experience');
    }
  }
  keptForReport.push(...kept);
  if (opts.dryRun) return;
  if (kept.length > 0) {
    totals.added += await scan.appendToPipeline(kept);
    await scan.appendToScanHistory(kept, today, 'added');
  }
  for (const status of ['skipped_title', 'skipped_location', 'skipped_age']) {
    if (batch[status].length > 0) await scan.appendUnrecordedToScanHistory(batch[status], today, status);
  }
  if (batch.skipped_content.length > 0) await scan.appendToScanHistory(batch.skipped_content, today, 'skipped_content', { historyPath: FILTER_LOG });
  if (batch.skipped_expired.length > 0) await scan.appendToScanHistory(batch.skipped_expired, today, 'skipped_expired');
}

const cleared = await clearPipelineTitles();
if (cleared.length > 0) {
  console.log(`${opts.dryRun ? 'Would take' : 'Took'} ${cleared.length} waiting jobs out of pipeline.md on the private title words:`);
  for (const line of cleared) console.log(`  ${line.slice(6, 220)}`);
}
const checked = loadCheckedIds();
const byTenant = new Map();
let summary;
if (opts.jobs.length > 0) {
  let skipped = 0;
  for (const job of opts.jobs) {
    if (checked.has(idKey(job))) { skipped++; continue; }
    byTenant.set(job.tenant, [...(byTenant.get(job.tenant) || []), job]);
  }
  summary = `${opts.jobs.length} job links given; ${skipped} checked before.`;
} else {
  let sitemap;
  try {
    sitemap = await readSitemap(ctx);
  } catch (err) {
    console.error(`Could not read JazzHR's sitemap: ${brief(err)}`);
    process.exit(2);
  }
  const links = sitemap.links;
  const open = links.filter((job) => !closedId(job.id));
  const matching = open.filter((job) => titleOk(slugTitle(job.slug)));
  const fresh = matching.filter((job) => !checked.has(idKey(job)));
  for (const job of fresh) byTenant.set(job.tenant, [...(byTenant.get(job.tenant) || []), job]);
  const boards = new Set(links.map((job) => job.tenant)).size;
  summary = `JazzHR sitemap: ${links.length.toLocaleString('en-US')} job links on ${boards.toLocaleString('en-US')} boards`
    + ` (${sitemap.files} files); ${(links.length - open.length).toLocaleString('en-US')} closed;`
    + ` ${matching.length.toLocaleString('en-US')} pass the title filter;`
    + ` ${(matching.length - fresh.length).toLocaleString('en-US')} checked before;`
    + ` ${fresh.length.toLocaleString('en-US')} new on ${byTenant.size.toLocaleString('en-US')} boards.`;
}
console.log(summary);
if (!wordFilter) console.log(`${FILTER_FILE} is not on this computer, so the word filter is off. Check each added job against the private profile in triage.`);

const queue = [...byTenant.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(0, opts.maxBoards);
if (queue.length < byTenant.size) console.log(`Reading the first ${queue.length} of those boards (--max-boards).`);
let next = 0;
let done = 0;
let sinceFlush = 0;
let flushing = Promise.resolve();
async function worker() {
  while (next < queue.length && !stopped) {
    const [tenant, wanted] = queue[next++];
    await readBoard(tenant, wanted);
    done++;
    if (done % 50 === 0 || done === queue.length) {
      process.stderr.write(`[${new Date().toTimeString().slice(0, 8)}] jazzhr: ${done}/${queue.length} boards done\n`);
    }
    if (++sinceFlush >= FLUSH_EVERY) {
      sinceFlush = 0;
      flushing = flushing.then(() => flush());
      await flushing;
    }
  }
}
await Promise.all(Array.from({ length: Math.min(opts.concurrency, queue.length) }, worker));
await flushing;
await flush(true);

// ── Report ──────────────────────────────────────────────────────────

const clip = (s, n) => (String(s ?? '').length > n ? `${String(s).slice(0, n - 1)}…` : String(s ?? ''));
console.log(`\nBoards read: ${totals.boards} of ${queue.length}. Jobs checked: ${STATUSES.reduce((n, s) => n + totals[s], 0) + totals.kept + totals.blacklisted}.`);
console.log(`  dropped: ${totals.skipped_title} on title, ${totals.skipped_location} on location (${totals.otherState} of them in another state), ${totals.skipped_age} on posting age,`
  + ` ${totals.skipped_content} on the word filter, ${totals.skipped_expired} closed, ${totals.blacklisted} on the blacklist`);
console.log(`  passed: ${totals.kept}${opts.dryRun ? ' (dry run: nothing written)' : `; ${totals.added} added to pipeline.md`}`);
if (keptForReport.length > 0) {
  console.log('\nPassed (triage these in pipeline.md):');
  for (const o of keptForReport) {
    const pay = scan.formatCompensation(o.salary);
    console.log(`  ${clip(o.company, 30)} | ${clip(o.title, 60)} | ${clip(o.location, 30)}${pay ? ` | ${pay}` : ''}${o.years?.label ? ` | yrs: ${o.years.label}` : ''} | ${o.url}`);
  }
}
if (dropsForWording.length > 0) {
  console.log('\nDropped on the word filter (it is a word search; open any that look wrong):');
  for (const { offer: o, words } of dropsForWording) {
    console.log(`  ${clip(o.company, 30)} | ${clip(o.title, 60)} | ${clip(o.location, 25)} | "${clip(words.join('", "'), 60)}" | ${o.url}`);
  }
}
if (totals.failed.length > 0) {
  console.log(`\n${totals.failed.length} pages could not be read; their jobs stay unchecked and the next run tries them again:`);
  for (const line of totals.failed.slice(0, 15)) console.log(`  ${line}`);
  if (totals.failed.length > 15) console.log(`  and ${totals.failed.length - 15} more`);
}
if (stopped) {
  console.error(`\nStopped early: ${stopped}. Run again another day; do not work around a refusal.`);
  process.exitCode = 2;
}
