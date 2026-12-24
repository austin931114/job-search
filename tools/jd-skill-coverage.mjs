#!/usr/bin/env node
// Counts the skills that the saved job postings ask for, and how well the study site covers each one.
// Run from anywhere:  node tools/jd-skill-coverage.mjs [--top 100] [--min 5] [--family data-eng] [--gaps] [--json]
//   --top N      rows to print (default 100)          --min N    only skills named in at least N postings
//   --family ID  count only postings of one job family (ids in site/data/paths.js, or "other")
//   --gaps       only skills scored Shallow or Missing  --json     print the rows as JSON instead of a table
//   --show NAME  list the site headings and the postings that matched one skill (part of its name is enough), to check by hand
//   --tools      for each job family, how many of 100 saved postings ask for each tool of site/data/focus.js
// Reads career-data/jds/*.md and *.pdf (a PDF needs pdftotext), career-data/data/applications.md and every site data file.
//   Postings   a posting counts a skill once. "Req" counts postings that name it outside a list of preferred skills.
//              "Wt" weighs each posting 2 if the tracker says Applied, Assessment or Interview, else 1.
//   Family     the first job family of site/data/paths.js whose title pattern matches the tracker's role (else the posting's title).
//   Coverage   Covered  the skill has a subject, a heading on the site names it, and at least 5 site items mention it
//              Shallow  some site text mentions it, but not all three of the above
//              Missing  no site text mentions it
//   A site item is one guide topic or h3 block, term, question, exercise or subject. The site pattern (4th field) is the
//   posting pattern unless given. A tool is one entry in site/data/focus.js, any other skill or product one line in site/data/skills.js. research/48-job-posting-skill-coverage-2026-12-23.md
//   explains the method and has the first results.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// The technical skills are data of the site: the tools (data/focus.js), and the skills and products that "Paste the job posting" finds as
// well (data/skills.js). Here are the habits and the wide fields, such as security in general, which say little about one job. A wide field
// can hold a word that a skill there has too, such as CVE. A posting then counts for both.
// [name, posting pattern, subject ids in site/data/subjects.js (space separated, '' for none), site pattern]
const GENERAL = [
  ['Scripting and automation', /scripting|automat(e|ed|es|ion|ing)\b/i, 'scripts gtm-build', /scripting|automat/i],
  ['Software testing', /unit test|integration test|automated test|test automation|\bQA\b|quality assurance|pytest|testing frameworks?|software testing|test (cases|plans|scripts)|user acceptance|\bUAT\b|regression test/i, 'code-read'],
  ['Debugging', /debug/i, 'code-read'],
  ['Object-oriented and software design', /object[- ]oriented|design patterns|software (design|architecture)|clean code/i, 'code-read'],
  ['Cloud platforms in general', /cloud (platforms?|services|infrastructure|environments?|computing|technologies)|public cloud|multi-?cloud/i, 'aws-core', /\bcloud\b/i],
  ['Cloud certifications', /(AWS|Azure|Google Cloud|GCP)[^.\n]{0,30}certif|certified (cloud|solutions architect)|Solutions Architect[- ]Associate|Cloud Practitioner|AZ-\d{3}/i, 'aws-core', /certif/i],
  ['Windows and Windows Server', /\bWindows\b/, 'it-desk'],
  ['macOS', /mac ?OS|\bMac\b/, 'it-desk'],
  ['DevOps and platform engineering', /DevOps|DevSecOps|platform engineering/i, 'pipeline rounds-devops'],
  ['Security and vulnerability management', /vulnerabilit|\bCVEs?\b|patch(ing|es)\b|security (best practices|controls|posture|operations|tools)|cybersecurity (best practices|controls|principles|fundamentals)|hardening|data (security|protection)|information security|application security|cloud security|encryption/i, 'websec'],
  ['Compliance and regulated work (SOC 2, FedRAMP, NIST)', /SOC ?2|ISO ?27001|FedRAMP|\bNIST\b|\bCMMC\b|\bPCI\b|compliance\b|regulat(ory|ed|ions)/i, 'design-access vendors'],
  ['IT hardware and end-user support', /desktops?|laptops?|printers?|end[- ]user|hardware (support|troubleshooting)|imaging|peripherals/i, 'it-desk hw'],
  ['Server hardware and data center operations', /data cent(er|re)|\bservers?\b|\bracks?\b|cabling|\bRAID\b|IPMI|\bBMC\b|bare[- ]metal/i, 'dc-power hw'],
  ['JSON and XML', /\bJSON\b|\bXML\b|\bYAML\b/, 'api'],
  ['Data governance, lineage and catalogs', /data governance|lineage|data catalog|metadata|Collibra|Alation|master data/i, 'quality'],
  ['Google Sheets and Workspace', /Google (Sheets|Workspace|Docs|Suite)|\bG ?Suite\b|Apps Script/i, 'worktools excel'],
  ['Data analysis', /data analy|analy[sz](e|ing) (data|trends|large|usage|results)|analytical skills|data-driven insights|derive insights/i, 'bizcase', /data analy|analy[sz]e|analysis/i],
  ['Forecasting', /forecast/i, 'salesops ship-data'],
  ['Generative AI', /generative AI|GenAI|Gen AI/i, 'rag agents'],
  ['NLP and text analytics', /\bNLP\b|natural language processing|text (analytics|classification|mining)/i, 'ml'],
  ['Slack and Teams', /\bSlack\b|Microsoft Teams|MS Teams/, 'worktools'],
  ['Microsoft Office and 365', /Microsoft (Office|365)|MS Office|Office 365|\bM365\b|PowerPoint|\bWord\b|Outlook/, 'excel'],
  ['Technical support and customer issue resolution', /technical support|customer support|support (tickets|cases|queue|engineer)|resolv(e|ing) (customer|technical|issues)|customer issues|customer service|tickets?\b|triag/i, 'reply rounds-support'],
  ['SLAs and response times', /\bSLAs?\b|service level|response times?/i, 'reply'],
  ['Customer communication', /customer(-| )(facing|communication)|client(-| )facing|communicat\w* with (customers|clients)|customer interactions?/i, 'reply roleplay', /customer (call|update|reply|message|email|facing)|first reply|talk(ing)? (to|with) (the |a )?customer|role play|client(-| )facing/i],
  ['Customer onboarding and implementation', /customer onboarding|onboard(ing)? (new )?(customers|clients|partners|users|accounts)|go-?live|implementations?\b(?= (projects?|managers?|engineers?|specialists?|consultants?|process|services|plans?|lifecycle|teams?))|customer implementations?|software implementations?|rollouts?\b/i, 'tam-account'],
  ['Customer success, retention and renewals', /customer success|client success|renewals?|churn|customer (health|retention|adoption|satisfaction)|product adoption|drive adoption|\bCSAT\b|\bNPS\b/i, 'tam-account'],
  ['Account management, upsell and QBRs', /account (management|manager|planning)|upsell|cross-sell|expansion|\bQBRs?\b|business reviews?/i, 'tam-account'],
  ['Customer training and enablement', /customer training|train(ing)? (customers|clients|users|end[- ]users|partners|internal teams|teams)|enablement|workshops?|webinars?|training (sessions|materials|programs|content)/i, 'explain tam-account'],
  ['Product demos and presentations', /\bdemos?\b|demonstrat|presentations?|present(ing)? (to|findings)/i, 'discovery'],
  ['Discovery and requirements gathering', /discovery|requirements? (gathering|elicitation|analysis)|gather(ing)? requirements|business requirements|user stories/i, 'discovery pm-agile'],
  ['Product feedback and voice of the customer', /product feedback|voice of (the )?customers?|feature requests?|feedback to (the )?(internal )?(product|engineering|R&D|help shape)|(feedback|insights)( and [^.]{0,40})? (with|to) (the )?(product|engineering)|(product|engineering) teams?, translating (customer|client) feedback|(customer|client) (feedback|insights) (into|to improve|for) (the )?(product|roadmap)|(customer|client) feedback and insights to relay|provide customer insights|close the loop with product|customer advoca|advocate for (the )?customers?/i, 'angry tam-account'],
  ['Sales engineering and pre-sales', /pre-?sales|sales engineer|solutions? engineer|technical (win|sales)/i, 'rounds-solutions discovery'],
  ['Sales and revenue operations', /revenue operations|\bRevOps\b|sales operations|sales ops|\bGTM\b|go-to-market|pipeline (management|reviews?|hygiene)|territor|quota/i, 'salesops routing'],
  ['Consulting', /(?<!Solutions? )consult(ing|ative|ancy)\b(?! (appropriate|magazine))|(?<!(third-party|Solutions?) )\bconsultants?\b(?!,? (vendors|contractors))(?<!architects, consultants)/i, 'angry discovery vague'],
  ['Written and verbal communication', /communicat/i, 'explain reply', /communicat|plain words|explain/i],
  ['Technical writing and documentation', /documentation|document(ing)? (processes|procedures|solutions|findings|issues)|technical writ|knowledge base|help (center|articles)|\bFAQs?\b/i, 'reply', /documentation|runbooks?|knowledge base|README|design doc|write-?up|written answers?/i],
  ['Explaining technical ideas to non-technical people', /non-?technical|technical concepts|translat(e|ing) (technical|complex)|complex (technical )?(concepts|ideas|topics)/i, 'explain', /plain (words|English|language)|non-?technical|without (the )?(jargon|technical detail)|layperson/i],
  ['Executive communication', /executives?|leadership (teams?|updates)|senior (leaders|stakeholders)|C-?(level|suite)/i, 'leader risk'],
  ['Stakeholder management', /stakeholders?/i, 'pm-people'],
  ['Cross-functional collaboration', /cross-?functional|collaborat|partner(ing)? (with|closely)/i, 'pm-people stories', /cross-?functional|collaborat|another team|other teams|team you do not manage/i],
  ['Problem solving', /problem[- ]solv|solve (complex|problems)|analytical (thinking|skills)|critical thinking/i, 'method vague', /problem[- ]solv|critical thinking|break (it )?down/i],
  ['Attention to detail', /attention to detail|detail[- ]oriented|accuracy|meticulous/i, 'quality stories', /detail|accura/i],
  ['Prioritization and time management', /prioriti[sz]|time management|multi-?task|organi[sz]ational|highly organi[sz]ed|manage (multiple|competing)|deadlines/i, 'stories pm-people', /prioriti|deadline|several tasks|multi-?task/i],
  ['Working with ambiguity and fast pace', /ambigu|fast-?paced|self-?starter|autonom|work(s|ing)? independently|start-?up (environment|experience|pace)|under pressure/i, 'vague stories', /ambigu|startup|vague/i],
  ['Ownership and initiative', /ownership|bias for action|proactive|tak(e|ing) (the )?initiative|show(s|ing)? initiative/i, 'stories', /ownership|initiative|bias for action/i],
  ['Mentoring and coaching', /mentor|coach/i, 'stories'],
  ['Customer empathy and relationship building', /empath|relationships?\b|rapport|trust(ed)? (advisor|partner)|interpersonal/i, 'roleplay angry', /empath|relationship|rapport|trust/i],
  ['Facilitation and running meetings', /facilitat|run(ning)? meetings|workshops?/i, 'pm-people'],
  ['Negotiation, influence and conflict', /negotiat|influenc|conflict/i, 'vendors objections stories'],
  ['Project management', /project management|manag(e|ing) projects|project (plans?|coordination|delivery|lifecycle)/i, 'plan', /project (plan|manager|management|schedule|scope|charter)|work breakdown|\bWBS\b/i],
  ['Program management', /program management|manag(e|ing) programs|programs? (delivery|governance)/i, 'plan pm-people', /program manag/i],
  ['Product management and roadmaps', /product management|roadmaps?|backlogs?|product requirements|\bPRDs?\b/i, 'pm-agile'],
  ['Change management', /change management|change control|change requests?|organizational change/i, 'pm-risk changes'],
  ['Process improvement, Lean and Six Sigma', /process improvement|continuous improvement|\bLean (Six Sigma|manufacturing|principles|methodolog)|Six Sigma|Kaizen|streamlin|(optimi[sz]|improv)(e|ing) (processes|workflows|operations|efficiency)/i, 'ie', /process improvement|continuous improvement|\blean\b|Six Sigma|Kaizen|streamlin|bottleneck|process simpler|simplif/i],
  ['Business analysis and process mapping', /business analy|process (mapping|flows?|documentation|design)|workflow (design|analysis)|current[- ]state|future[- ]state|\bBPMN\b/i, 'pm-agile it-analyst'],
  ['PMP or project certifications', /\bPMP\b|\bCAPM\b|\bPMI\b|Certified Scrum|\bCSM\b|PMI-ACP|\bSAFe\b/, 'plan', /PMP|PMI|certif/],
  ['IT certifications (CompTIA, CCNA)', /CompTIA|\bA\+|Network\+|Security\+|\bCCNA\b|\bCCNP\b|\bMCSA\b|\bRHCSA\b|\bCKA\b|\bCISSP\b/, 'it-desk', /CompTIA|CCNA|certif/],
  ['SaaS and B2B software', /\bSaaS\b|B2B software|enterprise software/i, 'metrics'],
  ['Healthcare', /health ?care (industry|data|technology|organi[sz]ations|clients|customers|providers|systems|IT|software|space)|healthcare\b(?! (benefits|coverage|plans?|insurance|options|administration))|clinical|\bpatients\b|patient (care|data|records?|safety|outcomes|experience|engagement)|(?<!animal )\bhospitals?\b(?![^.]{0,60}veterinar|-provider)|(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})pharma|\bpayers?\b/i, 'health', /health ?care|clinical|patients?\b|hospital|HIPAA/i],
  ['Financial services and banking', /financial services|banking|\bbanks?\b|fintech|lending|credit (cards?|risk)|mortgage|capital markets/i, 'credit payments'],
  ['Government and public sector', /public sector|government (agencies|customers|clients|contracts?|contracting|programs?|entities)|federal (agencies|government|customers|clients|contracts?|civilian)|state and local|\bFOIA\b|county (government|agencies|departments)|\bGovCon\b/i, 'gov oa-gov'],
  ['Construction and data center builds', /construction|commissioning|general contractor|subcontract|change orders?/i, 'dc-build vendors changes'],
  ['Manufacturing and semiconductors', /manufactur|semiconductor|\bfab\b|wafer|yield/i, 'ie'],
  ['Security products and threat tools', /cybersecurity (products|tools|platforms|space|workflows|frameworks|operations)|security (products|vendors?|tools|platforms)|threat (detection|intelligence|hunting|models?|actors)|\bSIEM\b|\bEDR\b|\bSOAR\b|identity security/, 'websec']
];

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const JDS = path.join(ROOT, 'career-data', 'jds'), SITE = path.join(ROOT, 'site');
const argv = process.argv.slice(2), flag = (k) => argv.includes('--' + k), opt = (k, d) => (argv.includes('--' + k) ? argv[argv.indexOf('--' + k) + 1] : d);
const TOP = Number(opt('top', 100)), MIN = Number(opt('min', 1)), FAMILY = opt('family', '');

// ------------------------------------------------ the site: subjects, job families, and every text a reader sees
const ctx = vm.createContext({ window: {}, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(SITE, rel), 'utf8'), ctx, { filename: rel });
load('data/files.js');
Object.values(ctx.window.DATA_FILES).flat().filter((f) => !/^data\/charts\//.test(f) || fs.existsSync(path.join(SITE, f))).forEach(load);
const W = ctx.window;
const subjects = new Map([].concat(...W.SUBJECTS.map((g) => g.list)).map((s) => [s.id, s]));
// The topics of an entry of data/focus.js. A single question in it counts as its topic (window.PLACES in data/picks.js).
const topicsOf = (ids) => [...new Set(ids.split(/\s+/).filter(Boolean).map((id) => id.replace(/\?$/, '')).map((id) => (subjects.has(id) ? id : ((W.PLACES || {})[/^sec:/.test(id) ? id.slice(4) : id.replace(/#(?!p-)/, '#t-')] || [])[1])).filter(Boolean))].join(' ');
const word = (name) => new RegExp('(?:^|[^\\w])' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\w)');
const SKILLS = [].concat(W.FOCUS.tools.map((x) => [x.name, new RegExp(x.find, 'i'), topicsOf(x.up)]), W.SKILLS.topics, W.SKILLS.none.split(', ').map((x) => [x, word(x), '']), W.SKILLS.noneBy.map((x) => [x[0], x[1], '']), GENERAL);
const families = W.PATHS.jobs.map((j) => ({ id: j.id, re: new RegExp(j.match, 'i') }));
const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\[\[[^\]]*\]\]/g, ' ');
const items = [];
const add = (head, body) => items.push({ head: plain(head), text: plain(head) + ' ' + plain(typeof body === 'string' ? body : JSON.stringify(body)) });
W.GUIDE.forEach((g) => (g.html || JSON.stringify(g.blocks || '')).split(/<h3[^>]*>/).forEach((part, i) => add(i ? part.split('</h3>')[0] : g.title, part)));
Object.values(W.INTERVIEW).forEach((G) => ['topics', 'patterns', 'scenarios'].forEach((k) => (G[k] || []).forEach((t) => add(t.title || t.name, t))));
W.GLOSSARY.forEach((t) => add(t.term + ' ' + (t.full || ''), t));
W.QUESTIONS.forEach((q) => add('', [q.q, q.o, q.e]));
W.SCEN.forEach((s) => add(s.title, s));
subjects.forEach((s) => add(s.name + '. ' + s.can, ''));
const B = W.BEHAVIORAL || {};
(B.clusters || []).forEach((c) => add(c.label, ''));
(B.prompts || []).concat(B.choices || []).forEach((p) => add('', p));

// ------------------------------------------------ the postings
const weightOf = { Applied: 2, Assessment: 2, Interview: 2 };
const tracker = new Map();
fs.readFileSync(path.join(ROOT, 'career-data', 'data', 'applications.md'), 'utf8').split('\n').forEach((l) => {
  const c = l.split('|').map((x) => x.trim());
  if (/^\d+$/.test(c[1] || '')) tracker.set(Number(c[1]), { role: c[4], status: c[6] });
});
const textOf = (f) => {
  if (!f.endsWith('.pdf')) return fs.readFileSync(path.join(JDS, f), 'utf8');
  try { return execFileSync('pdftotext', ['-layout', path.join(JDS, f), '-'], { encoding: 'utf8' }); } catch (e) { console.error('left out, because it needs pdftotext: ' + f); return null; }
};
const titleOf = (t, f) => (t.match(/^\W*Title:\**\s*(.+)$/m) || t.match(/^#\s*(.+?):\s/m) || [0, f.split('_')[2].replace(/-/g, ' ')])[1];
const BOILER = /benefit|arbitration|critical illness|employer contributions?|insurance (premiums|coverage|plans?|benefits?|options)|\b(life|health|medical|dental|disability|accident|hospital|pet|supplemental|vision|AD&D) insurance|dental|vision (insurance|coverage|care|plans?)|401\(?k|paid time|\bPTO\b|parental|wellness|equal (employment )?opportunity|\bEEO|disabilit|veteran|accommodation|background check|drug|e-?verify|sponsorship|salary|compensation|pay range/i;
const HEAD = /^\W*(Source|URL|Apply|Retrieved|Fetched|Read|Posted|Pay|Salary|Location|Job ID|Conditions|Employer|Hiring organization)\b[^:]*:/i;
const PREF = /prefer|nice[ -]to[ -]have|bonus|\ba plus\b|desired|ideal(ly)?|good to have|stand out|extra credit/i;
const postings = fs.readdirSync(JDS).filter((f) => /\.(md|pdf)$/.test(f)).sort().map((f) => {
  const raw = textOf(f), row = (/^\d{3}-/.test(f) && tracker.get(Number(f.slice(0, 3)))) || {};
  if (raw == null) return null;
  const title = row.role || titleOf(raw, f), fam = (families.find((x) => x.re.test(title)) || { id: 'other' }).id;
  let pref = false; // a line is preferred if it says so, or if the last short heading above it did
  const lines = raw.split('\n').filter((l) => !HEAD.test(l) && !BOILER.test(l)).map((l) => {
    const t = l.trim(), heading = t && t.length < 80 && !/[.;,]$/.test(t);
    if (heading) pref = PREF.test(t);
    return { l, pref: pref || PREF.test(t) };
  });
  return { f, title, fam, status: row.status || 'not tracked', w: weightOf[row.status] || 1, lines };
}).filter((p) => p && (!FAMILY || p.fam === FAMILY));

// ------------------------------------------------ count and score
const rows = SKILLS.map(([name, re, subj, siteRe = re]) => {
  const r = { name, n: 0, req: 0, wt: 0, fam: {}, subj: subj.split(' ').filter(Boolean) };
  postings.forEach((p) => {
    const hit = p.lines.filter((x) => re.test(x.l));
    if (!hit.length) return;
    r.n++; r.wt += p.w; r.fam[p.fam] = (r.fam[p.fam] || 0) + 1;
    if (hit.some((x) => !x.pref)) r.req++;
  });
  const missingSubj = r.subj.filter((s) => !subjects.has(s));
  if (missingSubj.length) console.error('warning: ' + name + ' names unknown subject ' + missingSubj.join(' '));
  r.items = items.filter((x) => siteRe.test(x.text)).length;
  r.heads = items.filter((x) => siteRe.test(x.head)).length;
  r.score = r.subj.length && !missingSubj.length && r.heads && r.items >= 5 ? 'Covered' : r.items ? 'Shallow' : 'Missing';
  return r;
}).filter((r) => r.n >= MIN && (!flag('gaps') || r.score !== 'Covered')).sort((a, b) => b.n - a.n || b.wt - a.wt || a.name.localeCompare(b.name));

if (opt('show')) {
  const q = opt('show').toLowerCase(), sk = SKILLS.find((x) => x[0].toLowerCase() === q) || SKILLS.find((x) => x[0].toLowerCase().includes(q));
  if (!sk) { console.log('No skill matches ' + opt('show')); process.exit(1); }
  const re = sk[3] || sk[1];
  console.log(sk[0] + ': ' + items.filter((x) => re.test(x.text)).length + ' site items. Headings:\n' + items.filter((x) => re.test(x.head)).map((x) => '  ' + x.head.trim().slice(0, 120)).join('\n'));
  const hits = postings.map((p) => [p.f, p.lines.find((x) => sk[1].test(x.l))]).filter((x) => x[1]);
  console.log('\nPostings that name it: ' + hits.length + ' (file, then the words around the first match)');
  hits.forEach(([f, x]) => { const i = x.l.search(sk[1]); console.log('  ' + f.slice(0, 40) + '  ' + x.l.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, ' ').trim()); });
  process.exit(0);
}
if (flag('tools')) {
  W.PATHS.jobs.forEach((j) => {
    const mine = postings.filter((p) => p.fam === j.id), l = W.FOCUS.tools.map((x) => { const re = new RegExp(x.find, 'i'); return [x.name, mine.filter((p) => p.lines.some((y) => re.test(y.l))).length]; }).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
    if (mine.length) console.log(j.id + ' (' + mine.length + '): ' + l.map((x) => x[0] + ' ' + Math.round(x[1] / mine.length * 100)).join(', '));
  });
  process.exit(0);
}
if (flag('json')) { console.log(JSON.stringify(rows.slice(0, TOP), null, 1)); process.exit(0); }
const fams = (r) => Object.entries(r.fam).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + ' ' + v).join(', ');
const applied = postings.filter((p) => p.w > 1).length;
console.log('Postings: ' + postings.length + (FAMILY ? ' in family ' + FAMILY : '') + ' (' + applied + ' Applied, Assessment or Interview). Site items searched: ' + items.length + '.');
const all = rows.length, by = (s) => rows.filter((r) => r.score === s).length;
console.log('Skills listed: ' + all + '. Covered ' + by('Covered') + ', Shallow ' + by('Shallow') + ', Missing ' + by('Missing') + '.\n');
console.log('| # | Skill | Postings | Req | Wt | Top families | Subject | Site items | Headings | Coverage |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
rows.slice(0, TOP).forEach((r, i) => console.log(['', i + 1, r.name, r.n, r.req, r.wt, fams(r), r.subj.join(' ') || '-', r.items, r.heads, r.score, ''].join(' | ').trim()));
