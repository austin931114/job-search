// Reads one job posting as data: title, place, full text, pay and posting date.
// tools/prescreen.mjs, tools/board-sweep.mjs and tools/form-gates.mjs use it. It writes nothing except a
// 12-hour copy of each posting in the system's temporary folder.
//
// For Greenhouse it also gives the required questions that are answered from a list (`gates`), and the
// number of the job behind the post (`jobId`), which several posts of one job share.
//
// Greenhouse, Ashby, Lever, BambooHR and Paylocity keep the pay in a field of its own, which the
// text often leaves out. Reading that field is what tells a $160,000 job from one without pay.
// Other sites go through career-ops' own readers (fetchJdText in jd-years.mjs). A site they do not
// know is opened as a page, where most employers put the posting for Google in a block of
// data (JobPosting). That happens only where the site's robots.txt allows the page.
//
// It keeps a pause between requests, and after 2 refusals (HTTP 403 or 429) it leaves that
// site alone for the rest of the run. Never work around a refusal. The sites in BY_HAND do
// not allow programs, so their postings are for the owner to open.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE_DIR = join(tmpdir(), 'job-search-postings');
const CACHE_MS = 12 * 60 * 60 * 1000;
const HEADERS = { 'user-agent': 'job-search-reader (personal use)', accept: 'application/json' };
const MAX_REFUSALS = 2;
const MAX_SILENT = 4; // career-ops doesn't say when a site refuses, only that nothing came back
const BY_HAND = /(?:^|\.)(?:linkedin|indeed|glassdoor|ziprecruiter|dice|monster|simplyhired|careerbuilder|wellfound|joinhandshake|governmentjobs|idealist|workatastartup|welcometothejungle|simplify|levels|higheredjobs|google)\.(?:com|org|fyi|jobs)$/i;

// ── Links ───────────────────────────────────────────────────────────

const PATTERNS = [
  ['gh', /greenhouse\.io\/(?:embed\/job_app\?for=)?([^/?&#]+)\/jobs\/(\d+)/i],
  ['as', /ashbyhq\.com\/([^/?#]+)\/([0-9a-f]{8}-[0-9a-f-]{27})/i],
  ['lv', /lever\.co\/([^/?#]+)\/([0-9a-f]{8}-[0-9a-f-]{27})/i],
  ['bh', /\/([a-z0-9-]+)\.bamboohr\.com\/careers\/(\d+)/i],
  ['pl', /recruiting\.(paylocity)\.com\/recruiting\/jobs\/details\/(\d+)/i],
];
// { system, board, id } for the five systems read here, else null.
export function parseLink(url) {
  for (const [system, re] of PATTERNS) {
    const m = re.exec(String(url ?? ''));
    if (m) return { system, board: decodeURIComponent(m[1]), id: system === 'gh' ? m[2] : m[2].toLowerCase() };
  }
  return null;
}
// Parameters that name the job itself. The others say where the reader came from, or name the employer or the language.
const JOB_PARAM = /^(?:pid|id|jid|jk|job|req|(?:job|job_?req|req|requisition|career_job_req|opportunity|position|posting|vacancy)_?id|showjob)$/i;
// One name for one posting, however its link is written.
export function postingKey(url) {
  const u = String(url ?? '').trim();
  const link = parseLink(u);
  if (link) return `${link.system}:${link.system === 'bh' ? `${link.board.toLowerCase()}:` : ''}${link.id}`;
  let m;
  if ((m = /[?&]gh_jid=(\d+)/.exec(u))) return `gh:${m[1]}`;
  // Two employers on Workday can have the same number.
  if ((m = /\/\/([^./]+)\.[^/]*myworkdayjobs\.com\/.*_([A-Z0-9-]+?)(?:-\d)?(?:\/apply.*)?(?:\?.*)?$/i.exec(u))) return `wd:${m[1].toLowerCase()}:${m[2].toUpperCase()}`;
  if ((m = /workable\.com\/(?:[^/]+\/)?j\/([A-Z0-9]+)/i.exec(u))) return `wk:${m[1].toUpperCase()}`;
  if ((m = /applytojob\.com\/apply\/([a-z0-9]+)/i.exec(u))) return `jz:${m[1].toLowerCase()}`;
  // Eightfold shows one position on its own address and on the employer's, under the same long number.
  if ((m = /\/careers(?:\/job\/|\?(?:[^#]*&)?pid=)(\d{8,})/i.exec(u))) return `ef:${m[1]}`;
  // Many boards keep the number of the job behind "?", and some a whole address behind "#/".
  const [page, hash = ''] = u.split('#'), [path, query = ''] = page.split('?');
  const params = query.split('&').filter((x) => JOB_PARAM.test(x.split('=')[0]) && x.includes('=')).sort();
  return `${path.replace(/^https?:\/\/(?:www\.)?/i, '').replace(/\/$/, '')}${params.length ? `?${params.join('&')}` : ''}${hash.startsWith('/') ? `#${hash.split('?')[0]}` : ''}`.toLowerCase();
}

// ── Text ────────────────────────────────────────────────────────────

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: '-', mdash: '-', bull: '•', middot: '·', hellip: '...', reg: '', trade: '', copy: '' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code) => {
  if (code[0] !== '#') return NAMED[code.toLowerCase()] ?? all;
  const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
  return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : '';
});
// Plain text with one line for each paragraph and list item.
export function textOf(html) {
  let s = String(html ?? '');
  if (/&lt;\s*\/?[a-z]/i.test(s)) s = decode(s); // Greenhouse sends its markup escaped
  s = s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/?(?:p|div|ul|ol|h[1-6]|br|tr|table|section)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decode(s).replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n[\n ]*/g, '\n').trim();
}

// ── The five systems ────────────────────────────────────────────────

const usd = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
const list = (parts) => [...new Set(parts.filter(Boolean))].join(' · ');
const day = (value) => { const d = new Date(value ?? NaN); return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10); };

// A required question answered by picking from a list can reject an application on the answer alone, before a
// person reads it (research/77-job-search-improvements-2026-12-24.md, section 3.1). Greenhouse sends each
// question with its field type and its choices: [{ label, many, options }].
const CLOSED_FIELD = /^multi_value_(?:single|multi)_select$/;
export function closedQuestions(questions) {
  return (questions ?? []).filter((q) => q?.required).flatMap((q) => {
    const field = (q.fields ?? []).find((f) => CLOSED_FIELD.test(f?.type ?? ''));
    return field ? [{ label: String(q.label ?? '').trim(), many: field.type === 'multi_value_multi_select', options: (field.values ?? []).map((v) => String(v?.label ?? '').trim()).filter(Boolean) }] : [];
  });
}

export function fromGreenhouse(j) {
  return {
    title: j.title,
    company: j.company_name ?? '',
    location: j.location?.name ?? '',
    text: textOf(j.content),
    pay: (j.pay_input_ranges ?? []).map((p) => `${usd(p.min_cents / 100)} - ${usd(p.max_cents / 100)} ${p.title ?? ''}`.trim()).join('\n'),
    posted: day(j.first_published ?? j.updated_at),
    questions: (j.questions ?? []).map((q) => q.label).filter(Boolean),
    gates: closedQuestions(j.questions),
    // The number of the job behind the post. Several posts of one job share it. A post without one is a
    // prospect post ("Join our talent community"), with no job behind it.
    jobId: j.internal_job_id == null ? null : String(j.internal_job_id),
    prospect: Object.hasOwn(j, 'internal_job_id') && j.internal_job_id === null,
  };
}
export function fromAshby(board, id) {
  const p = (board.jobs ?? []).find((x) => String(x.id).toLowerCase() === id);
  if (!p) return { closed: true };
  const c = p.compensation ?? {};
  return {
    title: p.title,
    location: list([p.location, ...(p.secondaryLocations ?? []).map((s) => s.location), p.isRemote ? 'Remote' : '']),
    text: p.descriptionPlain || textOf(p.descriptionHtml),
    pay: c.scrapeableCompensationSalarySummary || c.compensationTierSummary || '',
    posted: day(p.publishedAt),
  };
}
export function fromLever(j) {
  const s = j.salaryRange;
  return {
    title: j.text,
    location: list([...(j.categories?.allLocations ?? [j.categories?.location]), j.workplaceType === 'remote' ? 'Remote' : '']),
    text: [j.descriptionPlain, ...(j.lists ?? []).map((l) => `${l.text}\n${textOf(l.content)}`), j.additionalPlain, j.salaryDescriptionPlain].filter(Boolean).join('\n'),
    pay: s?.min && s?.max ? `${usd(s.min)} - ${usd(s.max)}${/hour/i.test(s.interval ?? '') ? ' an hour' : ''}` : '',
    posted: day(j.createdAt),
  };
}

// Workable. The short link /j/CODE leads to /employer/j/CODE, and the employer's name is in the API address.
export function fromWorkable(j) {
  if (!j?.title || (j.state && j.state !== 'published')) return { closed: true };
  const places = (j.locations?.length ? j.locations : [j.location ?? {}]).map((l) => [l.city, l.region, l.country].filter(Boolean).join(', '));
  return {
    title: j.title,
    location: list([...places, j.workplace === 'hybrid' ? 'Hybrid' : j.workplace === 'remote' || (j.remote && j.workplace !== 'on_site') ? 'Remote' : '']),
    text: [j.description, j.requirements && `Requirements\n${j.requirements}`, j.benefits && `Benefits\n${j.benefits}`].filter(Boolean).map(textOf).join('\n'),
    pay: '',
    posted: day(j.published),
  };
}

// BambooHR. A locationType of 1 is remote, 0 is on site, 2 is both.
export function bambooPlace(j) {
  const a = j.atsLocation ?? {}, l = j.location ?? {};
  return list([[a.city ?? l.city, a.state ?? a.province ?? l.state, a.country ?? l.addressCountry].filter(Boolean).join(', '), String(j.locationType) === '1' || j.isRemote ? 'Remote' : '']);
}
export function fromBamboo(data) {
  const j = data?.result?.jobOpening;
  if (!j || (j.jobOpeningStatus && j.jobOpeningStatus !== 'Open')) return { closed: true };
  const questions = [];
  const walk = (x) => { if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if ((k === 'label' || k === 'question') && typeof v === 'string') questions.push(v); else walk(v); };
  walk(data.result.formFields);
  return {
    title: j.jobOpeningName ?? '',
    location: bambooPlace(j),
    text: [j.employmentStatusLabel && `Employment: ${j.employmentStatusLabel}`, textOf(j.description), j.minimumExperience && `Experience: ${j.minimumExperience}`].filter(Boolean).join('\n'),
    pay: j.compensation ?? '',
    posted: day(j.datePosted),
    questions,
  };
}
// Oracle Recruiting (Oracle, Hilton, Navy Federal, Vertiv, Inova and others). The page itself is empty: its own data has
// the posting. Fields such as "Years: 0 to 2+ years" stand beside the text, so they are added to it.
export const ORACLE = /^(https:\/\/[a-z0-9.-]+\.oraclecloud\.com)\/hcmUI\/CandidateExperience\/.*?\/sites\/([^/?#]+)\/(?:requisitions\/(?:preview|job)|job)\/(\d+)/i;
export function fromOracle(data) {
  const j = data?.items?.[0];
  if (!j) return { closed: true };
  const fields = (j.requisitionFlexFields ?? []).filter((f) => f?.Prompt && f.Value && !/^no$/i.test(String(f.Value).trim()));
  return {
    title: j.Title ?? '',
    location: list([j.PrimaryLocation, ...(j.secondaryLocations ?? []).map((l) => l.Name), /remote/i.test(j.WorkplaceType ?? '') ? 'Remote' : /hybrid/i.test(j.WorkplaceType ?? '') ? 'Hybrid' : '']),
    text: [
      ...fields.map((f) => (/^years\b/i.test(f.Prompt) && /year/i.test(f.Value) ? `Required: ${f.Value} of experience` : `${f.Prompt}: ${f.Value}`)),
      textOf(j.ExternalDescriptionStr), textOf(j.ExternalResponsibilitiesStr), textOf(j.ExternalQualificationsStr),
    ].filter(Boolean).join('\n'),
    pay: '',
    posted: day(j.ExternalPostedStartDate),
  };
}
// Paylocity. A board is a page that carries its jobs as data, a posting is a page with marked parts.
const pageData = (html) => { try { return JSON.parse(/window\.pageData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/.exec(html)[1]); } catch { return null; } };
export function paylocityJobs(html) {
  const d = pageData(html);
  return (d?.Jobs ?? []).filter((j) => j.JobId && j.JobTitle && !j.IsInternal).map((j) => {
    const l = j.JobLocation ?? {}, shown = j.ShouldDisplayLocation !== false;
    return { url: `https://recruiting.paylocity.com/Recruiting/Jobs/Details/${j.JobId}`, company: d.ModuleTitle ?? '', title: j.JobTitle, place: list([shown ? [l.City, l.State].filter(Boolean).join(', ') || j.LocationName : '', j.IsRemote && j.IndeedRemoteType !== 1 ? 'Remote' : '']), posted: day(j.PublishedDate) };
  });
}
export function fromPaylocity(html) {
  const d = pageData(html);
  if (!d?.jobTitle) return null;
  const part = (from, to) => { const i = html.indexOf(from); return i < 0 ? '' : html.slice(html.indexOf('>', i) + 1, html.indexOf(to, i)); };
  return {
    title: d.jobTitle,
    company: d.moduleName ?? '',
    location: textOf(part('class="preview-location"', '</div>')).replace(/\s*•\s*/g, ' · ').replace(/\s+/g, ' '),
    text: textOf(part('class="job-preview-details"', 'class="preview-bottom-apply-btn"')),
    pay: textOf(/Salary Description<\/div>\s*<div>([\s\S]*?)<\/div>/i.exec(html)?.[1]),
    posted: '',
  };
}

// ── Any other page ──────────────────────────────────────────────────

const flat = (x) => (Array.isArray(x) ? x.flatMap(flat) : x && typeof x === 'object' && x['@graph'] ? flat(x['@graph']) : x ? [x] : []);
const isPosting = (x) => [x['@type']].flat().includes('JobPosting');
// "AR" is Argentina here, and Arkansas to anyone who reads "Remote, AR".
const COUNTRIES = new Intl.DisplayNames(['en'], { type: 'region' });
const country = (c) => { const v = typeof c === 'string' ? c : c?.name; try { return /^[A-Z]{2}$/.test(v) ? COUNTRIES.of(v) : v; } catch { return v; } };
// The posting a page describes in its JobPosting block, or null.
export function fromPage(html) {
  for (const m of String(html ?? '').matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let j;
    try { j = flat(JSON.parse(m[1].replace(/[\u0000-\u001f]+/g, ' '))).find(isPosting); } catch { continue; }
    if (!j?.description) continue;
    const places = flat(j.jobLocation).map((l) => { const a = l.address ?? {}; return typeof a === 'string' ? a : [a.addressLocality, a.addressRegion, country(a.addressCountry)].filter((x) => typeof x === 'string' && x).join(', '); });
    const wide = /telecommute/i.test(String(j.jobLocationType ?? '')) ? ['Remote', ...flat(j.applicantLocationRequirements).map((l) => country(l.name))] : [];
    const v = j.baseSalary?.value ?? {};
    const [lo, hi] = [Number(v.minValue ?? v.value), Number(v.maxValue ?? v.value)];
    const hourly = /hour/i.test(v.unitText ?? j.baseSalary?.unitText ?? '');
    return {
      title: decode(String(j.title ?? '')),
      company: j.hiringOrganization?.name ?? '',
      location: list([...places, ...wide]),
      text: textOf(j.description),
      pay: lo > 0 && hi > 0 && /^(?:USD)?$/.test(j.baseSalary?.currency ?? '') ? `${usd(lo)} - ${usd(hi)}${hourly && hi < 1000 ? ' an hour' : ''}` : '',
      posted: day(j.datePosted),
    };
  }
  // JazzHR pages without that block mark the description and the place.
  const marked = /id=["'](?:resumator-)?job-description["'][^>]*>([\s\S]*?)(?:<[^>]+id=["'](?:resumator-)?(?:job-)?application|<form\b|$)/i.exec(html ?? '');
  if (!marked) return null;
  const place = /fa-map-marker[^>]*>\s*<\/i>\s*([^<]+)/i.exec(html) ?? /id=["']resumator-job-location["'][^>]*>([^<]+)</i.exec(html);
  return { title: '', location: decode(place?.[1] ?? '').trim(), text: textOf(marked[1]), pay: '', posted: '' };
}
// ── The reader ──────────────────────────────────────────────────────

// Sites whose robots.txt asks for a longer pause between two requests, in milliseconds.
export const PAUSE = { 'api.lever.co': 1000, 'apply.workable.com': 1500, 'recruiting.paylocity.com': 400 };
// Every employer on BambooHR has an address of its own, but it is one site.
export const siteOf = (url) => { const { host } = new URL(url); return /\.bamboohr\.com$/i.test(host) ? 'bamboohr.com' : host; };

// open({ delayMs }) returns { read(url), refused }. read() gives { title, company, location,
// text, pay, posted, questions } with '' for what the site does not say, { closed: true } for
// a posting that is gone, or { error } when it could not be read.
export function openReader({ delayMs = 200, cacheMs = CACHE_MS, get = getJson, fallback = careerOpsText, page = getPage, movedTo = getMoved, allowed = robotsAllow } = {}) {
  const boards = new Map(); // one request for a whole Ashby board
  const refused = new Map(), silent = new Map();
  const next = new Map(); // the pause is kept for each site by itself
  const turn = async (url) => {
    const site = siteOf(url);
    const at = Math.max(next.get(site) ?? 0, Date.now());
    next.set(site, at + (delayMs && Math.max(delayMs, PAUSE[site] ?? 0)));
    if (at > Date.now()) await new Promise((r) => setTimeout(r, at - Date.now()));
  };
  const ask = async (url) => { await turn(url); return get(url); };

  async function fresh(url) {
    const link = parseLink(url);
    if (link?.system === 'gh') return fromGreenhouse(await ask(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(link.board)}/jobs/${link.id}?pay_transparency=true&questions=true`));
    if (link?.system === 'as') {
      if (!boards.has(link.board)) boards.set(link.board, ask(`https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(link.board)}?includeCompensation=true`));
      return fromAshby(await boards.get(link.board), link.id);
    }
    if (link?.system === 'lv') return fromLever(await ask(`https://api.lever.co/v0/postings/${encodeURIComponent(link.board)}/${link.id}`));
    if (link?.system === 'bh') return fromBamboo(await ask(`https://${link.board}.bamboohr.com/careers/${link.id}/detail`));
    const wk = /^https:\/\/apply\.workable\.com\/(?:([a-z0-9-]+)\/)?j\/([A-Z0-9]+)/i.exec(url);
    if (wk) {
      await turn(url);
      const employer = wk[1] ?? /\.com\/([^/]+)\/j\//.exec(await movedTo(`https://apply.workable.com/j/${wk[2]}`))?.[1];
      return employer ? fromWorkable(await ask(`https://apply.workable.com/api/v2/accounts/${encodeURIComponent(employer)}/jobs/${wk[2]}`)) : { closed: true };
    }
    const oracle = ORACLE.exec(url);
    if (oracle) return fromOracle(await ask(`${oracle[1]}/hcmRestApi/resources/latest/recruitingCEJobRequisitionDetails?expand=all&onlyData=true&finder=ById;Id=%22${oracle[3]}%22,siteNumber=${oracle[2]}`));
    await turn(url);
    if (link?.system === 'pl') return fromPaylocity(await page(url)) ?? { closed: true };
    const text = await fallback(url, boards);
    if (text) return { title: '', location: '', text: textOf(text), pay: '', posted: '' };
    if (!await allowed(url)) return { error: "the site's robots.txt does not allow this page" };
    return fromPage(await page(url)) ?? { error: 'no posting data on the page' };
  }

  async function read(url) {
    let host = '';
    try { host = siteOf(url); } catch { return { error: 'not a link' }; }
    if (BY_HAND.test(host)) return { error: `${host} does not allow programs, open it by hand` };
    if ((refused.get(host) ?? 0) >= MAX_REFUSALS) return { error: `${host} refused earlier requests, left alone` };
    const file = join(CACHE_DIR, `${createHash('md5').update(postingKey(url)).digest('hex')}.json`);
    if (cacheMs > 0 && existsSync(file) && Date.now() - statSync(file).mtimeMs < cacheMs) return JSON.parse(readFileSync(file, 'utf8'));
    try {
      const posting = await fresh(url);
      silent.set(host, 0);
      if (cacheMs > 0 && !posting.error) {
        mkdirSync(CACHE_DIR, { recursive: true });
        writeFileSync(file, JSON.stringify(posting));
      }
      return posting;
    } catch (err) {
      const status = err?.status ?? Number((/\b(4\d\d|5\d\d)\b/.exec(String(err?.message)) ?? [])[1]);
      if (status === 404 || status === 410) return { closed: true };
      if (status === 403 || status === 429) refused.set(host, (refused.get(host) ?? 0) + 1);
      if (/returned nothing/.test(String(err?.message))) silent.set(host, (silent.get(host) ?? 0) + 1);
      if ((silent.get(host) ?? 0) >= MAX_SILENT) refused.set(host, MAX_REFUSALS);
      return { error: String(err?.message ?? err).split('\n')[0].slice(0, 90) };
    }
  }
  return { read, refused };
}

export async function getJson(url, more = {}) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000), ...more });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  // A board that is gone often leads to the system's own home page instead.
  if (/html/i.test(res.headers.get('content-type') ?? '')) throw Object.assign(new Error('a page instead of data'), { status: 404 });
  return res.json();
}
// Where a short link leads.
export async function getMoved(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'manual', signal: AbortSignal.timeout(30_000) });
  const to = res.headers.get('location');
  if (!to) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return new URL(to, url).href;
}
export async function getPage(url) {
  const res = await fetch(url, { headers: { ...HEADERS, accept: 'text/html,text/plain' }, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return (await res.text()).slice(0, 5_000_000);
}
const careerOps = (file) => import(pathToFileURL(join(ROOT, 'career-ops', file)).href);
async function robotsAllow(url) {
  const { robotsAllows } = await careerOps('robots-check.mjs');
  return (await robotsAllows(url)).allowed;
}
async function careerOpsText(url, boardCache) {
  const { fetchJdText } = await careerOps('jd-years.mjs');
  return fetchJdText(url, { boardCache });
}

// Runs `work` on every item, `n` at a time.
export async function each(items, n, work) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; await work(items[k], k); }
  }));
}
