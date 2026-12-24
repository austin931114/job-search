# Interview Intel: Chooch, Forward Deployed Engineer - Inventory Control Tower

**URL:** https://apply.workable.com/chooch/j/9EB8AE3D06
**Legitimacy:** High Confidence
**Report:** [146](../reports/146-chooch-2026-12-22.md)
**Tracker:** #146, score 3.5/5, status Applied (as of 2026-12-23); applied 2026-12-23 with a cover note ([3], [4])
**Researched:** 2026-12-23
**Sources:** 1 Glassdoor review (read as a search summary; an April 2022 interview for a different job, in a review that appears to be dated 2024-03-22), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 0 other candidate reports, 7 employer pages, 4 news and other (1 candidate report in all, 0 of them from 2025 or 2026); plus 4 source entries that are files in this repository
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: neither this posting nor Chooch's 10 other Workable postings describe a process, and the only candidate report in English or Mandarin is a Glassdoor review of an April 2022 interview for an ML Ops job in Istanbul, read as a search summary.
**Process in one line:** not published, and no report exists for this job or the current team; expect (inferred) an intro call, a technical deep dive on Django, PostgreSQL and Helm, a practical exercise in an existing codebase, a customer scenario and a leadership talk; time to offer not reported (about two weeks for a 2022 interview for another job [candidate reports only, 1]).
**Study first:** [Slow queries, plans and indexes](../../site/subject.html?id=db-slow), [Moves, upgrades and table changes](../../site/subject.html?id=db-change), [Read and repair code you did not write](../../site/subject.html?id=code-read)
**Biggest risk:** Django, DRF, Celery and TypeScript are must-haves that your CV lacks, so build a small Django, DRF and Celery practice app before the technical round, and settle how often you would travel on the first call.

## The 15-minute version (More important)

- Evidence is thin. No candidate report exists for this job or for Chooch's current engineering team, in English or Mandarin, and none of Chooch's 11 Workable postings describes interview steps (as of 2026-12-23; [1], [5], [12]). Every step on this card is [inferred from JD].
- The job has two halves: take over an existing Django, React, Celery and PostgreSQL platform and ship on it with Helm releases on Kubernetes; and work directly with hospital supply-chain and IT staff on requirements, PAR and ERP integrations, and incidents (as of 2026-12-20; [1]).
- Practice, from the evaluation report: reading a PostgreSQL query plan and adding an index; rolling out a change to one hospital tenant behind a feature flag; Django models, DRF serializers and migrations; a Celery scheduled job; and one production incident you wrote up ([3]).
- Biggest gap: Django, DRF, Celery and TypeScript are not in your CV ([3]). Honest answer: "Django is new to me. I have used SQLAlchemy and Alembic for the ORM and migrations, which carry over, and my strength is the delivery half: Kubernetes, Helm, CI/CD and Azure."
- Ask about travel on the first call: the posting leaves its frequency to the hiring process ([1]), and the tracker note says to withdraw if it is over about 30% ([4]).
- For "why us": Chooch's home page now leads with camera-based inventory tracking for hospital supply rooms (as of 2026-12-23; [15]), and Henry Schein began offering it to health systems in October 2026 ([6]). Corrected on 2026-12-23 (review): this line said Chooch sells one product; its Solutions menu still lists vision AI for safety and security, manufacturing and remote patient monitoring ([15]).

## Interview steps, in order (More important)

Typical: not published. The steps below are inferred, three to five rounds; time to offer not reported (as of 2026-12-23; [1]). The one candidate report, for an ML Ops job in Istanbul, describes an April 2022 interview: a friendly process that felt like a conversation, about two weeks long, ending in an offer the candidate declined ([12]) [candidate reports only, 1; 2022 interview, a different job, may not apply]. Corrected on 2026-12-23: this card called it a 2022 review; a second search shows the review itself dated 2024-03-22, likely its posting date, for the April 2022 interview ([12]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Intro call | Not reported | A recruiter or the hiring manager [inferred from JD] | Background, travel, why this job | [inferred from JD]; [1] employer page (travel) |
| 2 | Technical deep dive | Not reported | Engineers or the hiring manager [inferred from JD] | Django and DRF, PostgreSQL plans and indexes, React and TypeScript, CI/CD, Helm | [inferred from JD] |
| 3 | Practical exercise | Not reported; live or take-home unknown | Not reported | Fixing or extending an existing codebase safely, or reviewing a pull request | [inferred from JD] |
| 4 | Customer scenario | Not reported | Not reported | Requirements from a hospital supply-chain lead, or an incident | [inferred from JD] |
| 5 | Leadership talk | Not reported | The CEO or another leader [inferred from JD] | Judgment and fit with a small company | [inferred from JD] |

- Whether there is a live coding test, a take-home or a paid trial is not reported. The evaluation report notes that the posting mentions no coding test ([3]), and none of Chooch's 11 Workable postings mentions interview steps, a coding test, a paid trial or background checks; this one is the only posting that mentions hiring at all, in its travel line (read 2026-12-23; [5]).
- Chooch had 11 open jobs on Workable on 2026-12-23 ([5]):
  - this job; a Backend Software Engineer (Integrations), a DevOps / Cloud Engineer and a Frontend Engineer (Product UI), all remote US and posted 2026-12-17;
  - three on-site Field Deployment Technicians (San Francisco, Los Angeles, and Cary, NC) and a Healthcare Field Implementation Specialist (San Francisco);
  - a Healthcare Implementation Project Coordinator (remote, 2026-11-25), a Machine Learning Engineer (Pleasanton, hybrid, 2026-10-20) and a Technical Operations Engineer (San Mateo, hybrid, 2026-12-17).

## What each round tests, and how to prepare (More important)

### Intro call (More important)
- Travel first: the posting says travel frequency "will be confirmed during the hiring process" (as of 2026-12-20; [1]). Ask how often, and to which sites. The tracker note says to withdraw if it is over about 30% ([4]).
- Pay: the Workable form had no salary question and no custom screening questions (as of 2026-12-22; [16]), so the first call may be the first time pay comes up; decide your answer before it. The posted base is $120,000 to $150,000 ([1]). Corrected on 2026-12-23 (review): this line pointed to a form answer, but the form asked none.
- Likely questions [inferred from JD]: why a forward deployed job; your Kubernetes and Helm work; a customer you worked with directly.
- Follow-up depth: not reported. No reports either way, so the tag follows the posting, which leaves travel to be settled during hiring.

### Technical deep dive (More important)
- What the job owns (as of 2026-12-20; [1]):
  - backend: Python, Django, Django REST Framework, Celery, PostgreSQL and uv;
  - an OpenAPI contract made with drf-spectacular, with generated TypeScript types;
  - frontend: React, Vite, TypeScript, Ant Design and ECharts;
  - tenant configuration and feature flags;
  - GitHub Actions, Docker, Kubernetes, Helm, Azure Container Registry and preview environments;
  - daily rollups, Celery schedules, indexes and query tuning.
- Must-haves: 4+ years building and running production web apps; strong Python and Django (DRF, ORM, migrations) and PostgreSQL (query plans, indexing, data migrations); strong React and JavaScript or TypeScript; CI/CD and Docker with at least basic Kubernetes ([1]).
- Likely questions [inferred from JD]: a slow report page (read EXPLAIN ANALYZE and add the right index); change a Django model and migrate the data safely; a nightly Celery rollup failed; how a typed API contract catches a breaking change.
- Follow-up depth: not reported. No reports either way, so the tag follows the posting's must-haves.
- A strong answer starts from the symptom, shows the plan or the log, changes one thing, and says how to roll back. Stories: [Performance] Warehouse performance at Yatta Ops for database work (warehouse performance up 20%), and [Capacity] Platform capacity at Volvo Cars for Kubernetes and Helm.

### Practical exercise (More important)
- Not reported. The posting's plan: by day 30, run the full stack locally and ship a first fix through CI and preview; the platform is being moved into one repository (a monorepo) with a typed API contract ([1]). An exercise in an existing codebase, or a pull request review, fits that [inferred from JD].
- Daily upkeep in the posting: update dependencies, fix security alerts, refactor large components, and keep tests and lint passing ([1]).
- Follow-up depth: not reported. No reports either way, so the tag follows the posting, which makes taking over a codebase safely a must-have.
- A strong answer reads before it changes, adds a failing test first, and keeps the change small. Stories: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (from 40 rows to all 301), and [Community] Guiding the Aden/Hive open-source project (reviewing other people's pull requests).

### Customer scenario (More important)
- Not reported. The posting makes customer work a must-have: gather requirements from hospital supply-chain and IT teams, configure tenant and PAR and ERP integrations, and turn feedback into shipped changes ([1]).
- Product facts to use (as of 2026-12-23; [7]):
  - fixed cameras watch shelves and bins in supply rooms, closets and PAR locations;
  - the system shows stock against PAR or min/max levels and raises an alert when stock falls below PAR;
  - the data feeds the hospital's ERP and MMIS, which stay the system of record;
  - it runs in a dedicated Microsoft cloud; no patient data is processed, and people in images are blurred.
- It drafts replenishment orders into the ERP ([11]), and runs large vision models and ensemble models on images taken on a schedule ([10]).
- Likely scenarios [inferred from JD]: a change for one hospital behind a feature flag, with a staged rollout and customer sign-off; one hospital's camera feed went dark; counts in the ERP do not match Chooch's counts; the incident note you would write.
- Follow-up depth: not reported. No reports either way, so the tag follows the posting, which makes customer work a must-have.
- A strong answer asks what the customer sees first, then walks the data path: camera, image schedule, model, daily rollup, ERP. Story: [Leadership] Technical lead and product owner at Proptimal (requirements turned into specs).

### Leadership talk (Less important)
- Not reported. The CEO is Anubhav Saxena (as of 2026-10-06; [6]). Speak in results, cost and risk, not detail [inferred from JD].
- Follow-up depth: not reported; no reports either way.

## Values and the behavioral round (Less important)

- Stated values: none found on Workable or on the Chooch pages read; chooch.com/about-us returned 404 (as of 2026-12-23; [5], [7]).
- The posting's own signals (as of 2026-12-20; [1]): good production judgment; clear written communication; taking over an existing codebase and improving it safely; AI coding tools backed by careful tests and code review; security awareness under HIPAA and SOC 2.
- Round style: not reported.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: a data problem found, fixed and checked against the source.
  - [Leadership] Technical lead and product owner at Proptimal: requirements turned into specs, work assigned and code reviewed.
  - [Capacity] Platform capacity at Volvo Cars: Kubernetes clusters and Helm-deployed services run with autoscaling, logging and metrics.
  - [Deployment] Cancer-detection model on AWS: your computer vision exposure.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: Inventory Control Tower, camera-based inventory tracking for hospital supply rooms, sold to the supply chain, IT and clinical operations staff of hospitals and health systems ([7]). It runs in production for several large healthcare customers, each with its own setup and integrations (as of 2026-12-20; [1]). No customer is named: the page shows "Innovation Partners" logos (Kaiser Permanente, NVIDIA, EY, Intel, Cisco) and a webinar with Duke Health in its title, and Chooch says it shares its client list in a walkthrough (as of 2026-12-23; [7]). Security claims: ISO 27001, SOC 2 Type II, HIPAA aligned, NIST 800-171 and ISO 9001:2015 ([7]). The home page leads with hospital inventory, and its Solutions menu also lists vision AI for safety and security, manufacturing, remote patient monitoring and medical inventory (as of 2026-12-23; [15]).
- (More important) The team: the FDE owns the product end to end and works with hospital supply-chain and IT teams, on site and remotely ([1]). Chooch is also hiring for integrations, DevOps, frontend, field deployment and implementation ([5]). Headcount: not reported.
- (More important) News from 2025 and 2026:
  - 2026-10-06: a Henry Schein agreement. Chooch's inventory technology became part of Henry Schein's fully managed Supply Chain Services for health systems, medical offices and labs, and the two companies manage onboarding together ([6]).
  - 2026-06-25: an AI Breakthrough Decision Intelligence Innovation Award, with Saxena quoted as CEO ([8]).
  - Leadership: a July 2025 press release also calls Saxena CEO ([13]). CB Insights still lists a co-founder, Emrah Gultekin, as CEO, which looks out of date ([14]).
  - Funding: no 2025 or 2026 round found. The last one found is a $20M Series A on 2020-11-16, when TechCrunch called Chooch a computer vision startup ([9]) [2020 source, fact unchanged].
  - Layoffs and acquisitions: not reported.
- Results Chooch claims, checked by no one else, and they differ: up to 95% fewer stockouts and up to 40% inventory optimization in the first six months ([7]); a 98% cut in stockouts and over 25% less waste ([8]). Do not repeat either as fact.
- Founded in 2015 by the brothers Emrah and Hakan Gultekin (aggregator text; [14]). The Henry Schein deal and the field and implementation hiring suggest more hospitals going live, more tenants to set up, and maybe more travel (an inference, not reported; [5], [6]).
- Competitors and market context: not reported.

## Five questions to ask (More important)

1. For the first call: "How often is site travel, and to which customers or regions?" [travel is settled during hiring; [1]]
2. "With the Henry Schein agreement from October, who leads onboarding for those customers, and how does it change the FDE's work?" [the 2026-10-06 agreement; [6]]
3. "You are hiring field deployment technicians in three cities. Where does their work end and the FDE's begin?" [the open jobs; [5]]
4. "Which ERP and MMIS systems do current customers use, and how are PAR levels kept in sync?" [the ERP and MMIS stay the system of record; [7]]
5. "What does on-call look like from day 60: how many alerts, and what usually breaks: camera feeds, Celery jobs or integrations?" [the 30/60/90 plan; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Forward deployed engineer](../../site/prepare.html?job=fde)

In order of importance:
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`: query plans and indexing are must-haves.
- More important: [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change`: data migrations on a live database.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: taking over an existing codebase safely.
- More important: [Release strategies and rollback](../../site/subject.html?id=release) `release`: staged rollouts with customer sign-off.
- More important: [Implementation delivery: test, go live, hand over](../../site/subject.html?id=pm-implement) `pm-implement`: the 90-day goal is to lead a customer rollout or integration, with customer sign-off and current onboarding notes; go or no-go criteria, cutover, rollback and hypercare.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: JavaScript, TypeScript and React basics, a must-have; your CV has React but no TypeScript project.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to answer about Django and Celery, which you have not used; Django is a must-have.
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: CI/CD is a must-have: GitHub Actions and preview builds.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: basic Kubernetes is a must-have, and releases go out with Helm; one of your strengths.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: production incidents, and on-call from day 60.
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: PAR and ERP integrations that must agree.
- More important: [Discovery: what does the customer need?](../../site/subject.html?id=discovery) `discovery`: requirements from hospital supply-chain and IT teams.
- More important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`: the incident notes the posting asks for.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: daily rollups on Celery schedules that can run twice without harm.
- More important: [Consulting, scope, and feedback to the product team](../../site/subject.html?id=advise) `advise`: customer-requested features, and feedback turned into shipped changes.
- More important: [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access`: tenants, HIPAA and SOC 2.
- More important: [Lead times, stock and freight](../../site/subject.html?id=dc-supply) `dc-supply`: reorder points, the nearest idea to PAR levels and replenishment.
- More important: [Azure operations](../../site/subject.html?id=azure) `azure`: Azure Container Registry, AKS, and a dedicated Microsoft cloud.
- More important: [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`: HIPAA awareness, a nice-to-have; the product processes no patient data.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: the posting names AI coding tools used with strong testing and review.
- Less important: [Forward deployed interviews, round by round](../../site/subject.html?id=rounds-fde) `rounds-fde`: how FDE loops run elsewhere, since Chooch publishes none.
- Less important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the intro call may be with the hiring manager [inferred from JD]; walk through one Kubernetes and Helm project in depth; no reports either way.
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: whether the practical exercise is live, a take-home or a trial is not reported; the posting names none.
- Less important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: ERP counts against Chooch's counts.
- Less important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: a talk with the CEO of a small company.
- Less important: [Demand forecasting and S&OP](../../site/subject.html?id=demand) `demand`: the product flags replenishment needs, and this subject covers forecasts by item and location, the kind that replenishment and safety stock rest on; the posting names replenishment only as a nice-to-have, and forecasting not at all.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: the site files Chooch under vertical software, where the edge is deep knowledge of one industry's rules and AI features must be accurate and easy to audit; no reports either way, and the posting names no SaaS measures.

Missing from the site:
- Django and Django REST Framework: models, serializers, views, the ORM and migration files. The backend is Django ([1]); `worktools` covers only how to answer about a tool you have not used, and `db-change` covers changing a big table, not Django's migrations.
- Celery: workers, a message broker, beat schedules, retries and tasks that are safe to run twice. Daily rollups run on Celery schedules ([1]); `pipes` covers a daily load, not Celery itself.
- An OpenAPI contract with generated TypeScript client types (drf-spectacular). The typed API contract is in the posting ([1]); `langs` now covers JavaScript, TypeScript and React basics, but no subject covers API contracts or generated clients.
- Hospital supply chain basics: PAR and min/max levels, the ERP and MMIS as the system of record, and how a replenishment order flows. The customer round will use these ([7], [11]); `dc-supply` covers reorder points and freight, `demand` covers forecasts by item and location for replenishment, and `health` covers patient data rules, but none covers hospital supply rooms.
- Computer vision in production: camera feeds, images taken on a schedule, model confidence, and why a camera count can disagree with a manual or ERP count. The product runs on this ([10]); no subject covers it.

## Gaps and how to answer them (Less important)

- Django, DRF, Celery and TypeScript (not in your CV; [3]): "These are new to me. SQLAlchemy and Alembic gave me the ORM and migration habits, and I would learn Django on your codebase." Before the technical round, build a small Django and DRF app with one model, one serializer, one migration and one Celery scheduled task, and call it practice. `worktools` shows how to frame the answer.
- 4+ years of production web apps (partial; [3]): backend APIs, a FastAPI agent with SSE streaming, and data pipelines; web apps are not your main line of work. Say so, then lead with release and platform work.
- PostgreSQL query plans (partial; [3]): PostgreSQL and SQL Server, with warehouse performance up 20% at Yatta Ops; query plan work is not stated. Practice EXPLAIN ANALYZE on a slow query first.
- React and TypeScript (partial; [3]): React and Next.js are in your skills, but there is no TypeScript project. Study the TypeScript part of `langs`.
- Travel (unknown; [3], [4]): ask on the first call; the limit is about 30%.
- On-call from about day 60 (a risk in the report; [3]): decide whether you accept it before the first call, then ask what usually breaks.
- Hospital supply chain, PAR and ERP (nice to have, missing; [3]): your IEOR degree is related background only. Learn the basics before the customer round.
- Computer vision (nice to have, partial; [3]): a semantic segmentation model for cancer detection, at 91% accuracy.

## Sources (Can skip)

Compiled from research_notes/Employer interview cards Acquia to ELLKAY/group-4-canvas-capital-one-carrot-chainguard-chooch.md and, for the re-checks of [5] and [12], pass-2-group-4-canvas-capital-one-carrot-chainguard-chooch.md in the same folder (both researched 2026-12-23). The second pass searched 1point3acres, Zhihu and Xiaohongshu, and the open web with Mandarin terms, and found nothing on Chooch. Glassdoor refused automated page reads (HTTP 403) on 2026-12-23, so the Glassdoor claim rests on search-result text. A review on 2026-12-23 re-read the posting, the Workable job data, the Henry Schein release, the hospital inventory page and the home page, and corrected the card where they disagreed.

1. Chooch, "Forward Deployed Engineer - Inventory Control Tower" (Workable posting), https://apply.workable.com/chooch/j/9EB8AE3D06, published 2026-12-20, read 2026-12-23 through the saved copy in [2] and again live through the Workable API on 2026-12-23 (still published). employer page
2. Repository file: career-data/jds/146-2026-12-22_chooch_forward-deployed-engineer.md (saved copy of [1], fetched 2026-12-22 from Workable), read 2026-12-23.
3. Repository file: career-data/reports/146-chooch-2026-12-22.md (evaluation report, 2026-12-22; status line 2026-12-23), read 2026-12-23.
4. Repository file: career-data/data/applications.md, row 146 (tracker), read 2026-12-23.
5. Workable, job data for Chooch (all 11 open jobs), https://apply.workable.com/api/v1/widget/accounts/chooch?details=true, read 2026-12-23 and read again in the second pass; no posting describes interview steps. employer page
6. Henry Schein, "Henry Schein and Chooch AI Bring Full-Service AI Inventory Management to Health Systems" (press release PDF), https://s21.q4cdn.com/686911487/files/doc_news/2026/Oct/06/Henry_Schein_Press-Release_Chooch_10-6-26.pdf, 2026-10-06, read 2026-12-23. news and other (partner press release)
7. Chooch, hospital inventory management page, https://chooch.com/solutions/hospital-inventory-management, read 2026-12-23. employer page
8. AI Magazine (GlobeNewswire), "Chooch AI wins Decision Intelligence Innovation Award in 2026 AI Breakthrough Awards Program", https://aimagazine.com/globenewswire/3317689, 2026-06-25, search-result text only, seen 2026-12-23. employer page (press release)
9. TechCrunch, "Computer vision startup Chooch.ai scores $20M Series A", https://techcrunch.com/2020/11/16/computer-vision-startup-chooch-ai-scores-20m-series-a/, 2020-11-16, search-result text only, seen 2026-12-23 (older source, fact unchanged). news
10. Chooch, healthcare inventory management PDF, https://www.chooch.com/wp-content/uploads/2026/06/healthcare-inventory-management-v2.pdf, uploaded June 2026, search-result text only, seen 2026-12-23. employer page
11. Chooch, product tour, https://www.chooch.com/product-tour/, search-result text only, seen 2026-12-23. employer page
12. Glassdoor, Chooch interview review (ML Ops Engineer, Istanbul; interview April 2022, review apparently dated 2024-03-22), https://www.glassdoor.com/Interview/Chooch-Interview-E4423806-RVW85596663.htm, and the questions page, https://www.glassdoor.ca/Interview/Chooch-Interview-Questions-E4423806.htm, search-result text only, seen 2026-12-23 in two searches. candidate report
13. Marquis Who's Who press release on Chooch's CEO, https://markets.financialcontent.com/fourptsmedia.kutv/article/accwirecq-2025-7-29-marquis-whos-who-honors-anubhav-saxena-for-creating-a-global-impact-through-technology-and-purpose, 2025-07-29, search-result text only, seen 2026-12-23. news and other (press release)
14. CB Insights, Chooch people page, https://www.cbinsights.com/company/chooch-intelligence-technologies/people, search-result text only, seen 2026-12-23 (lists a co-founder as CEO; likely out of date). news and other (aggregator)
15. Chooch, home page, https://www.chooch.com/, read 2026-12-23 (leads with hospital inventory management; the Solutions menu lists five solutions). employer page
16. Repository file: career-data/application-drafts/146-chooch-2026-12-22.md (application draft; used only for which questions the form asked), read 2026-12-23 (the tracked draft is now a short stub; the full draft is in `private/application-drafts/146-chooch-2026-12-22.md`, not in git).
