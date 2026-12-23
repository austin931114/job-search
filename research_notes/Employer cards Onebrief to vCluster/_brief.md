# Brief: interview cards, Onebrief to vCluster Labs (2026-12-23)

Shared by every researcher and card writer in this group. Read it all before you start.

## The candidate (for tailoring only; never put more than this in a card)

- AI and data engineer, laid off, about 4 years of Python, SQL, data pipelines, and ML and LLM applications.
- BS in Statistics; M.Eng. in Industrial Engineering and Operations Research.
- Lives in Northern Virginia. Wants Northern Virginia jobs or fully remote US jobs.
- Work authorization, citizenship and clearance: never write the owner's own status in any file, because the repository is public. Flag any citizenship, clearance, export-control or sponsorship wording in a posting as a question to settle at the first call. (Review, 2026-12-23: the status line that stood here was removed.)
- Fluent in Mandarin. Weak at LeetCode-style algorithm puzzles, so flag any round that is a timed algorithm test.
- Has applied to about 87 employers across support, solutions, data, AI, program and supply chain roles.
- Wants material that is quick to study, covers only what the interviews test, ordered by importance, with every fact current as of December 2026.

## Hard rules

- The repository is public. No recruiter or interviewer names, no emails, no personal links, nothing from the owner's private notes. Public executives (CEO, founders) may be named.
- Never include leaked or confidential test questions (for example verbatim CodeSignal, HackerRank, Karat or other online assessment items). Describe the test's format, length, platform and topic areas only.
- Never link to repos, gists or posts that hold other candidates' take-home submissions. Describe the take-home in general words.
- Prefer sources published in 2025 or 2026. Use an older source only for a fact that has not changed, and say so ("older source, 2023, still true because ...").
- Every fact gets an "as of" date and a source. Mark any claim that rests only on candidate reports with `[candidate reports only]`. Mark questions you derived from the job description with `[inferred from JD]`.
- Count the candidate reports you used (Glassdoor, Blind, Reddit, LeetCode Discuss, Indeed, the employer's own posts) and say how many were from 2025 or 2026.
- Plain, literal English. No em dashes and no en dashes anywhere (use commas, colons, periods, or the word "to").
- Do not edit `career-data/data/applications.md`, `career-data/reports/`, `career-data/application-drafts/`, `career-data/data/pipeline.md` or anything under `site/`. Read them freely.
- Do not apply to jobs, send messages, or sign in anywhere.

## Added rules from the owner (2026-12-23, after the research started)

- Finding no reports does not show that a topic is not tested. An earlier study of the Amazon assessment made that mistake: the real test asked detailed Spark, Hadoop and networking questions that the site had cut. Tag a topic `Can skip` only when there is evidence that the round does not test it, and cite that evidence. With no evidence either way, write "no reports either way", and keep the topic on the study list if the job description needs it.
- Search for the questions candidates actually report, not only the topic names, and record how deep the follow-up questions went (for example: "asked what an index is, then why the planner ignored it, then how to prove that with EXPLAIN"). Include Mandarin sources such as 1point3acres (一亩三分地; search "{employer} 面经" and "{employer} 面试"), and the employer's own interview prep pages. Count them with the other reports.
- Where this meets the rule on leaked tests: record the questions candidates report from live rounds (recruiter, technical, panel), along with their follow-ups. For proctored online tests (CodeSignal, HackerRank, HireVue and similar), record the format, length, topics and difficulty only, never the items word for word.
- Cards: each round in section 2 lists its reported questions with the follow-up depth, for example "Reported (2 reports, 2025): X; follow-ups went to Y, then Z". A `Can skip` tag in section 6 must name its evidence.

## Inputs in the repository (read, do not edit)

Repository root: `/Users/zhangyongnan/Desktop/Tools/Job Finding/job-search`

- The evaluation report for each job: `career-data/reports/NNN-....md` (role summary, CV match and gaps, pay, legitimacy in section G, interview plan in section F). Read it first: it names the team and the job's requirements.
- The job description, when saved: `career-data/jds/` (search by company name).
- Site subject ids and names: other sessions keep adding subjects to `site/data/subjects.js` (216 on 2026-12-23, up from 159 that morning, including `hire-auth`, `hire-mandarin`, `hire-pay`, `health`, `advise`, `worktools`, `langs` and `gcp`). Get a fresh list right before you write, and use only ids in it:
  `cd "/Users/zhangyongnan/Desktop/Tools/Job Finding/job-search" && node -e 'global.window=global;require("./site/data/subjects.js");(function w(l){for(const x of l){if(x.id&&x.name&&!x.list)console.log(x.id+"\t"+x.name);if(x.list)w(x.list)}})(window.SUBJECTS)'`
  A subject page is `site/subject.html?id=ID`.
- Existing site text about some of these employers (grep the employer name): `site/data/guide/ai-rounds.js` (Optum, Sovos, vCluster, Twilio, Shopify), `site/data/guide/analyst.js` (Onebrief, RVO Health, Recidiviz), `site/data/interview/bi-*.js` (Onebrief, Woolpert), `site/data/interview/se-*.js` (Talkdesk, Shopify), `site/data/guide/support.js` (Verisign), `site/data/guide/dc-capacity.js` (Vantage). If the site already says something about this employer's rounds, check it against your sources and note any disagreement in your notes (do not edit the site).
- The career-ops mode the card follows: `career-ops/modes/interview-prep.md` (Step 1 queries are a good search plan).

## Card file names (writers use exactly these)

Folder: `career-data/interview-prep/`

| Tracker # | Employer | Role | Score | Card file |
|---|---|---|---|---|
| 78 | Onebrief | Business Intelligence Analyst | 3.7 | onebrief-business-intelligence-analyst.md |
| 48 | OpenX | Support Engineer II | 3.6 | openx-support-engineer-ii.md |
| 47 | Optum (UnitedHealth Group) | Associate AI/ML Engineer | 3.6 | optum-associate-ai-ml-engineer.md |
| 151 | Ping Identity | Customer Success Manager | 3.5 | ping-identity-customer-success-manager.md |
| 81 | Productsup | Delivery Consultant | 4.0 | productsup-delivery-consultant.md |
| 149 | RFA | Automation Engineer | 3.4 | rfa-automation-engineer.md |
| 50 | RVO Health | Data Analyst | 3.5 | rvo-health-data-analyst.md |
| 35 | Recidiviz | Impact Analytics Data Analyst | 3.6 | recidiviz-impact-analytics-data-analyst.md |
| 17 | Salesforce | Forward Deployed Engineer (FDE) (Mid/Senior Level) | 4.2 | salesforce-forward-deployed-engineer.md |
| 135 | SentiLink | Fraud Intelligence Analyst, Insurance | 3.7 | sentilink-fraud-intelligence-analyst-insurance.md |
| 24 | Shopify | Partner Solutions Architect | 3.3 | shopify-partner-solutions-architect.md |
| 11 | SingleStore | Support Engineer | 4.0 | singlestore-support-engineer.md |
| 77 | Socure | Data Scientist II, Client Analysis | 3.6 | socure-data-scientist-ii-client-analysis.md |
| 134 | Solen Software Group (Trackit) | Customer Success Representative | 3.5 | solen-trackit-customer-success-representative.md |
| 82 | Sovos | AI Growth Engineer | 4.3 | sovos-ai-growth-engineer.md |
| 56 | Spreedly | Support Engineer | 4.0 | spreedly-support-engineer.md |
| 23 | Talkdesk | Associate Solutions Engineer, Mixed Industries (West) | 4.0 | talkdesk-associate-solutions-engineer.md |
| 95 | Tevora | Project Manager | 3.5 | tevora-project-manager.md |
| 91 | TherapyNotes | Cloud Systems Engineer, Infrastructure | 3.8 | therapynotes-cloud-systems-engineer.md |
| 83 | Torc Robotics | Application Integration Engineer 1 | 4.0 | torc-robotics-application-integration-engineer-1.md |
| 44 | Twilio | Software Engineer (L2) | 3.6 | twilio-software-engineer-l2.md |
| 141 | UserGems | Customer Success Manager | 3.5 | usergems-customer-success-manager.md |
| 3 | Vantage Data Centers | Data Infrastructure and Systems Specialist, NA | 4.2 | vantage-data-centers-data-infrastructure-systems-specialist.md |
| 39 | Verisign | Site Reliability Engineer, AI Platform | 3.7 | verisign-site-reliability-engineer-ai-platform.md |
| 100 | Vultr | Forward Deployed Engineer | 3.5 | vultr-forward-deployed-engineer.md |
| 26 | Vultr | Technical Program Manager, Data Center Architecture | 3.5 | vultr-technical-program-manager-dc-architecture.md |
| 66 | Woolpert | Business Intelligence Developer | 3.6 | woolpert-business-intelligence-developer.md |
| 60 | YipitData | Solutions Engineering Analyst | 4.4 | yipitdata-solutions-engineering-analyst.md |
| 7 | Yugabyte | Technical Support Engineer | 4.3 | yugabyte-technical-support-engineer.md |
| 64 | vCluster Labs | People Engineer (AI Engineer for HR) | 4.1 | vcluster-labs-people-engineer.md |

Marked Applied after this work started (added 2026-12-23; same name range in the case-sensitive order the list above uses, so iManage and Zero Networks are in it):

| Tracker # | Employer | Role | Score | Card file |
|---|---|---|---|---|
| 156 | Telnyx | Forward Deployed Engineer, GTM (RevOps) | 4.2 | telnyx-forward-deployed-engineer-gtm-revops.md |
| 157 | PointClickCare | Database Analyst, Data Operations (SQL Server) | 4.0 | pointclickcare-database-analyst-data-operations.md |
| 166 | Testlio | Data Quality Analyst, Measurement Operations | 3.3 | testlio-data-quality-analyst-measurement-operations.md |
| 167 | iManage | Customer Success Manager, Closing Folders (West Coast) | 3.2 | imanage-customer-success-manager-closing-folders.md |
| 169 | Sereact | Customer Success Manager, North America | 3.3 | sereact-customer-success-manager-north-america.md |
| 170 | Solera Health | Client Success Manager | 3.2 | solera-health-client-success-manager.md |
| 175 | Shift5 | Revenue Operations Specialist | 3.1 | shift5-revenue-operations-specialist.md |
| 198 | Zero Networks | Customer Success Engineer | 3.6 | zero-networks-customer-success-engineer.md |
| 200 | Quest Analytics | Product Operations Manager | 3.4 | quest-analytics-product-operations-manager.md |
| 201 | Roo | Revenue Operations Analyst | 3.5 | roo-revenue-operations-analyst.md |
| 203 | RainFocus | Client Care Analyst (Remote) | 3.5 | rainfocus-client-care-analyst.md |

Found in a second tracker check (2026-12-23, both applied 2026-12-23 in batch 5):

| Tracker # | Employer | Role | Score | Card file |
|---|---|---|---|---|
| 168 | Sardine | IT Helpdesk Technician | 3.0 | sardine-it-helpdesk-technician.md |
| 179 | Penn Foster Group | Client Success Manager, Veterinary Vertical | 3.1 | penn-foster-group-client-success-manager-veterinary.md |

## What the research must find, per employer and role

1. The interview steps in order: recruiter screen, online test and its platform, technical rounds, take-home, panel, final round. The typical number of rounds and the time from application to offer.
2. What each round tests, from the employer's own careers and hiring pages, its engineering blog, and candidate reports from 2025 and 2026. Count the reports used.
3. The employer's stated values (exact names from its own site, with the date) and what its behavioral round looks for.
4. Company facts: what it sells, its customers, recent news from 2025 and 2026 (funding, layoffs, launches, acquisitions, leadership changes), and the team the role sits in.
5. Five good questions to ask the interviewer, specific to this employer and team.
6. Site topics to study for this job (subject ids from the list), and any topic the job needs that the site does not have.
7. Any risk for this candidate: clearance or citizenship wording, on-site needs, a timed algorithm test, a senior bar.

If intel on the exact role is thin, use the same employer's nearby roles (say which), then the role archetype at similar companies, and say plainly that intel is sparse.

## Card template (writers)

The other card sessions (cards for employers A to N, same folder) all use one layout. Match it, so the owner gets one set of cards that read the same way. Look at `career-data/interview-prep/canvas-medical-technical-support-specialist.md` or `honeycomb-forward-deployed-engineer.md` as a model before you write.

Length: the whole card may run 1,800 to 3,000 words, but "The 15-minute version" must stand alone: 5 to 8 bullets that tell the owner what decides the job, the one exercise to practice, the biggest gap and how to answer it, and the best "why us" fact. Tag every section heading in parentheses: `(More important)`, `(Less important)` or `(Can skip)`.

Study sheet ids for `site/prepare.html?job=ID`: aws-support, it-gov, support, devops, dc-tech, solutions, fde, implementation, gtm, analytics-eng, data-analyst, data-eng, data-sci, ai-eng, swe, bizops, controls, pm, procure, logistics, ie, dc-capacity.

```markdown
# Interview Intel: {Company}, {Role}

**URL:** {posting URL from the tracker}
**Legitimacy:** {tier from the evaluation report's section G, or "unknown"}
**Report:** [{NNN}](../reports/{report file})
**Tracker:** #{N}, score {X.X}/5, status {status} (as of 2026-12-23); applied {date}
**Researched:** 2026-12-23
**Sources:** {N} Glassdoor reviews, {N} Blind posts, {N} Reddit threads, {N} LeetCode Discuss posts, {N} 1point3acres or other Mandarin posts, {N} other candidate reports, {N} employer pages, {N} news and other ({N} candidate reports in all, {N} of them from 2025 or 2026). Say which sources were not searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** {Strong, Medium or Weak}: {one sentence on why}
**Process in one line:** {e.g. recruiter screen, then hiring manager, then a 90-minute take-home, then a 3-person panel; about 4 rounds over 3 to 5 weeks}
**Study first:** [{subject name}](../../site/subject.html?id={id}), [{...}](...), [{...}](...)
**Biggest risk:** {one sentence}

## The 15-minute version (More important)

## Interview steps, in order (More important)
A table: # | Step | Format, length, platform | Who you meet | What it tests | Evidence. Then the typical number of rounds and the time to offer.

## What each round tests, and how to prepare (More important)
### {Round name} ({tag})
- What they probe; reported questions with follow-up depth ("Reported (2 reports, 2025): X; follow-ups went to Y, then Z"); questions `[inferred from JD]`; your angle.

## Values and the behavioral round ({tag})
Exact value names from the employer's own site, with the date; what the behavioral round looks for; which of the owner's kinds of stories fit (no private details).

## Company facts (Less important; the first three bullets More important)
What it sells, customers, news from 2025 and 2026 with dates, the team for this role, and who leads the company (CEO and founders only).

## Five questions to ask (More important)

## Site topics to study for this job (More important)
Study sheet for the job family: [{name}](../../site/prepare.html?job={id})
- More important: [{name}](../../site/subject.html?id={id}) `{id}`: why.
- Less important: ...
- Can skip: ... (only with evidence that the round does not test it; name the evidence)
Missing from the site:
- {short topic name}: why the job needs it.

## Gaps and how to answer them (Less important)

## Sources (Can skip)
1. {Title}, {publisher}, {date published or "accessed 2026-12-23"}, {URL}
```

Rules for the card: every fact ends with `(as of {date}; [n])`; `[candidate reports only]` where it applies; `[inferred from JD]` for questions from the posting; no em dashes or en dashes; no names of recruiters, interviewers or staff below the CEO and founders; no verbatim online test items; no links to other candidates' take-home work, and no link to a take-home brief posted on a personal account (describe it in words instead).
