# Brief: interview cards, Onebrief to vCluster Labs (2026-12-23)

Shared by every researcher and card writer in this group. Read it all before you start.

## The candidate (for tailoring only; never put more than this in a card)

- AI and data engineer, laid off, about 4 years of Python, SQL, data pipelines, and ML and LLM applications.
- BS in Statistics; M.Eng. in Industrial Engineering and Operations Research.
- Lives in Northern Virginia. Wants Northern Virginia jobs or fully remote US jobs.
- US green card holder, Taiwan citizen. Needs no sponsorship. Cannot hold a US security clearance, so any citizenship or clearance wording is a risk to flag.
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
- Site subject ids and names: `/private/tmp/claude-501/s/277804118444/scratchpad/subject-ids.txt` (from `site/data/subjects.js`). A subject page is `site/subject.html?id=ID`.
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

The card must be studyable in 15 minutes: about 900 to 1,500 words before the source list. Put the most important parts first. Tag every section heading with `[More important]`, `[Less important]` or `[Can skip]`.

```markdown
# Interview Intel: {Company}, {Role}

**Tracker:** #{N}, score {X.X}/5, status {status} (applied {date})
**URL:** {posting URL from the tracker}
**Legitimacy:** {tier from the evaluation report's section G, or "unknown"}
**Report:** [{NNN}](../reports/{report file})
**Researched:** 2026-12-23
**Sources:** {N} Glassdoor, {N} Blind, {N} Reddit, {N} other candidate reports ({N} of them from 2025 or 2026); {N} employer pages; {N} news
**Audiences covered:** {recruiter-screen, hiring-manager, peer-tech, panel-mixed}
**Process in one line:** {e.g. recruiter screen, then hiring manager, then 90-minute take-home, then 3-person panel; about 4 rounds over 3 to 5 weeks}
**Study first:** [{subject name}](../../site/subject.html?id={id}), [{...}](...), [{...}](...)
**Biggest risk:** {one sentence}

## 1. The process [More important]
- **Rounds:** ... (as of {date}; [source n])
- **Online test:** platform, length, topics, or "none reported"
- **Take-home:** ...
- **Time to offer:** ...
- **Quirks:** ...

## 2. Round by round [More important]
### Round 1: {type}, audience `recruiter-screen`
- **Tests:** ...
- **Likely questions:** ... (sourced, or `[inferred from JD]`)
- **Your angle:** one or two lines tying the candidate's background to it
(repeat per round)

## 3. Values and the behavioral round [More important or Less important]
## 4. The company and the team [Less important]
- What it sells; customers; news 2025 to 2026 (each with date and source); the team for this role
## 5. Five questions to ask [More important]
## 6. Site topics for this job [More important]
- More important: [name](../../site/subject.html?id=ID) because ...
- Less important: ...
- Can skip: ...
- **Not on the site yet:** {short topic names, or "none"}
## 7. Gaps and risks for you [Less important]
## Sources
1. {Title}, {publisher}, {date published or "accessed 2026-12-23"}, {URL}
```

Rules for the card: every fact line ends with `(as of {date}; [n])`; `[candidate reports only]` where it applies; no em dashes or en dashes; no names of recruiters or interviewers; no verbatim test items; no links to other candidates' take-home work.
