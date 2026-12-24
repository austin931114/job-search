# 38. Program, supply chain and behavioral prep: verification (2026-12-23)

This note checks the interview prep for the program, project, project controls, procurement, supply chain, logistics, industrial engineering and data center capacity jobs, and the behavioral prep for every job family. It lists each fix, each added topic and each tag change, with its source. The appendices are the change logs of the three edits, copied in full.

Where the evidence is:

- Seven research notes in `research_notes/Program and behavioral prep check/`: `pm-method-facts.md`, `procurement-supply-facts.md`, `dc-capacity-facts.md`, `employer-hiring-facts.md`, `pm-family-coverage.md`, `supply-family-coverage.md` and `behavioral-coverage.md`. Each gives the primary source for every claim it checked.
- The full report built from those notes: [`reports/Program and behavioral prep check.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/Program%20and%20behavioral%20prep%20check.md). It has the tag tables per job type and the frequency counts.
- The owner's story audit is private, outside the repository. It is named in the owner's own reports folder and not linked here.

## Counts

| | Count | Where |
|---|---|---|
| Claims checked | 1,172 | 335 program and project method, 193 procurement and supply, 293 data center and fab, 124 employer hiring pages, 227 behavioral |
| Claims wrong or outdated | 64 | 1 method (an old gap line in research/10), 10 procurement, 9 data center, 34 hiring pages, 10 behavioral. A further 14 method claims were imprecise. No quiz answer key was wrong, and every calculation recomputed |
| Fixes applied | 143 | 50 program files, 70 procurement, supply and data center files, 23 behavioral. One fact fixed in several places counts once per change log line. The count includes dated 2025 and 2026 additions |
| Study topics added | 13 | 6 program sections, 7 supply sections, each with its own subject (list below) |
| Other items added | 27 quiz questions, 32 term cards, 8 behavioral prompts, 10 story checklist items, 4 job families | |
| Tags set or changed on existing items | 228 | 80 headed blocks in pm.js that had no tag, 11 program tags moved, 137 in the supply and data center files |
| Tags on new items | about 135 | 58 program, 57 supply, the rest behavioral |

## What changed in how the site is built

- **New job families** in `site/data/paths.js`. "Project controls and scheduling" (`controls`) now takes project controls, scheduler, estimator, cost engineer, planning engineer and Procore titles away from the program manager sheet. The procurement and capacity family is split four ways: `procure`, `logistics`, `ie` and `dc-capacity`, all on the role `dc-capacity`. Each has its own rounds and its own More important, Less important and Can skip lists. The bare word "construction" in the pm pattern became "construction (manager|project|program|coordinator)", so construction buying titles reach `procure`. A routing check with `StudyMap.findJobs` sends every target title to its own family first.
- **Tags inside pm.js.** Its sections are data, so a heading could not carry a tag before. A block may now have `"tier": "more"`, `"less"` or `"skip"` (`site/sections.js` draws it, and `check-data.js` checks it).
- **Can skip now shows.** `site/guide.html` and `site/terms.html` drew no label for a Can skip topic, so it looked like part of the Less important group. Both now show the tag.
- **Role tags** (`site/roles/`). Program role: earned value and cost moved from Less to More important, data center from More to Less, fab from Less to Can skip. Procurement and capacity role: procurement, supply and Excel analysis moved to More important. Power, cooling and capacity are Less important at role level, with a note that capacity analysts should treat them as More important. A fab and industrial engineering topic was added, Less important at role level and More important for industrial engineers.

## The 13 added topics

| Section | Subject | Tag | Why it was added |
|---|---|---|---|
| pm-p6: Primavera P6, build, update and check a schedule | p6 | More important (controls) | P6 experience is in 5 controls and scheduler reports, and most of these postings name it |
| pm-changes: Change orders and cost reports | changes | More important (controls) | Earned value and cost forecasting are in 5 controls reports, and change control is asked across the family |
| pm-delay: Delays and recovery schedules | delay | Less important | 1 to 2 reports; no report names a time impact analysis |
| pm-capex: Capex, opex and budget reports | capex | Less important | Budget and reporting program jobs and capital projects jobs |
| pm-procore: Procore administration | procore | Less important | One target job; no candidate report found |
| pm-dcbuild: Data center construction programs | dc-build | Less important | Data center program and scheduler jobs; weak evidence |
| dcc-negotiate: Negotiating with suppliers | negotiate | More important (buying) | Glassdoor's buyer page calls it the most common question |
| dcc-bids: Construction bids and subcontracts | bids | More important (construction buying) | Rated medium for the procurement agent, supply chain specialist and site procurement manager |
| dcc-mrp: MRP, shortages and expediting | mrp | Less important | 1 to 4 reports |
| dcc-freight: Freight cost analysis | freight | Less important (More for the logistics analyst) | Logistics analyst postings center on freight spend |
| dcc-forecast: Delivery and capacity forecasts | dc-forecast | Less important | Logistics planning and capacity jobs |
| dcc-ie: Industrial engineering, bottlenecks, dispatching, lean and SPC | ie | More important (industrial engineer) | The fab industrial engineer job; weak report evidence |
| dcc-qmsr: Supplier controls in regulated buying (FDA QMSR) | qmsr | Less important | One life sciences buyer job |

Also added: a timed Excel test part in dcc-analysis (More important; about 11 reports of a hands-on Excel task, most of them at other employers), an ITAR paragraph in dcc-proc, and four shared behavioral prompts for every role: the layoff and the move to a new kind of job, tell me about yourself, a weakness, and why this employer. Each More important section has a 60-second answer, a key terms list and an "In one minute" summary of 5 lines or fewer.

## The most important fixes

The full lists are in the appendices. These are the ones most likely to come up in an interview:

- **Amazon's process** (Amazon's interview prep pages for program managers and technical program managers, now served from atoz.amazon; the amazon.jobs addresses redirect there). The writing assessment two days before the loop, the five 55-minute interviews and the answer within 5 business days apply to program managers too, not only to TPMs. Amazon does not say that every candidate gets the same questions; that claim is Google's.
- **Contingency and management reserve.** PMI puts contingency reserve inside the cost baseline for identified risks, and management reserve outside it for unforeseen work. GAO swaps only the known and unknown labels: its management reserve, also outside the baseline, is for known unknowns within the contract's scope, and its contingency is government money for unknown unknowns, held outside the contract (corrected 2026-12-23; GAO-20-195G p. 13 note 5, p. 235 and the glossary). The site now gives both (PMI Lexicon; GAO-20-195G).
- **Critical path.** Zero total float marks the critical path only when the schedule has no date constraints. Scheduling software marks zero or negative float as critical; GAO warns that with date constraints these can outnumber the activities that really drive the finish, and prefers the longest path (corrected 2026-12-23; GAO-16-89G, Best Practice 6, pp. 75 to 76).
- **Change orders under the FAR.** Only the contracting officer can order a change, and an informal order counts as a change only if the contractor gives written notice (FAR 52.243-4). A separate fix: contractors get "up to 14 calendar days" to comment on a performance evaluation, not a fixed 14 (FAR 42.1503(d)).
- **2N+1** means 2(N+1), a spare in each set (Schneider Electric WP 75), in three places that said one spare in total.
- **ATS.** "Never connects both sources" holds only for open transition; a closed transition switch overlaps the sources for under 100 ms.
- **Rack density** is now from Uptime Institute's 2026 survey, not the 2020 figure of 8.4 kW. The average of each site's typical rack passed 11 kW (7.8 kW without a few very dense sites), and Uptime treats 30 kW as the start of high density.
- **Cleanroom class.** ISO 14644-1 Class 5, with Class 100 named as the old US equivalent (FED-STD-209E was cancelled in 2001).
- **Eaton** publishes a five-step hiring process; the site said it published none.

## Study first: 10 topics for this family

From the report's frequency evidence. Most of it is medium or weak, because candidate report sites refused direct reads and the counts are small.

1. Timed Excel test practice: exact lookups with missing keys, SUMIFS, a two-field pivot table, sorting, cleaning text and dates, one chart, each step said out loud (subject `excel`, section dcc-analysis). More important for 7 of 9 supply roles, project controls and capital projects.
2. Critical path and float: forward and backward pass, total and free float, negative float under a finish constraint, crashing the right activity (`plan`).
3. Risk, issues, change control and bad news: the RAID log, when a risk becomes an issue, escalation thresholds, telling a client about a delay (`pm-risk`).
4. Earned value and the cost forecast: SV, CV, SPI, CPI, EAC, TCPI, the bottom-up EAC, cash flow (`pm-budget`, `changes`). More important for project controls, capital projects and budget roles.
5. Updating a P6 schedule and checking its health: the data date, actuals and remaining duration, retained logic against progress override, DCMA checks (`p6`).
6. Supplier negotiation: target, walk-away point, BATNA, trading concessions, one real negotiation story (`negotiate`).
7. Sourcing and bid evaluation: RFI, RFQ or RFP, bid leveling, total cost of ownership, weighted scorecards with weights fixed before bids arrive (`vendors`, `bids`).
8. Purchase order control: MRP net requirements, shortage and open order reports, the three-way match, reorder point and safety stock (`mrp`, `dc-supply`).
9. Long-lead equipment and the construction side: back-scheduling from the need date, owner-furnished equipment, change orders and who may direct them (`dc-build`, `bids`).
10. Data center capacity: installed, usable and sellable capacity, N+1 and 2N, the 80% rule and three-phase math, stranded capacity, run-out dates (`dc-capacity`, `dc-power`). More important for the capacity analyst and data center program roles only.

Swaps from the report: a fab industrial engineer replaces items 9 and 10 with fab capacity and with dispatching and queue-time limits (`ie`, `fab`), and adds SQL. A logistics analyst replaces item 8 with freight cost analysis (`freight`). A logistics planning specialist replaces item 7 with the rolling delivery forecast (`dc-forecast`). An Amazon program manager or TPM puts Leadership Principle stories, the writing assessment and, for TPMs, design at the level of architecture ahead of items 4 and 5.

## Prepare first: 6 behavioral stories

The story bank's 14 stories are all technical wins. None is built around a conflict, a mistake, a disagreement, a deadline under pressure, competing priorities or an unhappy customer. One story set can serve every job family once it has those. A core of 8 stories answers 14 of the 18 common question types. The labels are the ones the notes use (B for the story bank).

1. A disagreement with a manager or a peer, and how it ended. New; it needs a real event. This is also the weakest principle in the owner's practice runs, Have Backbone; Disagree and Commit.
2. A mistake of your own, what it cost, and what you changed. New.
3. B3, missing rows in an extraction pipeline (existing): add how you found the cause.
4. B4, the support ticket classifier (existing): add how you learned the real need and how the result was measured.
5. B5, leading a small engineering team, joined with P4 (existing): add a situation, a result and one coaching moment.
6. Acting under pressure before all the facts were in: an incident, a launch or a deadline. New; it needs a real event.

Together they cover 13 of the 18 question types, every job family and 12 of the 16 Leadership Principles. Prepared answers to why this role, a weakness and the layoff (the new shared prompts) cover three more types. Support and solutions jobs also need an angry customer story. Procurement needs a supplier or negotiation story, and the data center technician needs a safety or procedure story.

## Open items

- **Git history.** An early auto-synced version of `supply-family-coverage.md` cited a Glassdoor link whose address quotes an Excel test question (commit eeeea6f). The current file does not have it, but removing it from history would need a force-push, which AGENTS.md forbids. The owner may decide.
- **Stories.** Stories 1, 2 and 6 above need real events that only the owner knows. None was drafted.
- **Capital One.** The value with id `capitalone-do-the-right-thing-responsible` is named "Excellence: Responsible". The page that showed the values is gone, so which name is right could not be checked.
- **Quiz options.** In 54 data center and capacity quiz items the right option is still the longest one, which can give it away. The 18 that the notes flagged are fixed.
- **Stated with care.** The written change directive and the CPLI and BEI targets (0.95 or 1.0; sources differ) are given as common practice with both values.
- **Not built.** The `sdlc` and `program-sense` subjects (Less important, no drafts), and the formulas the notes could not source: safety stock with demand or lead time variation, inventory turns, landed cost, blanket POs, Kraljic, should-cost, cash-to-cash.
- **Evidence limits.** Glassdoor, Indeed and Reddit refused direct reads, so report counts come from search snippets. For 7 of the 9 supply titles there was no report under the exact title. No candidate report of a timed P6 test was found; the evidence for it is a recruiter guide and test vendors.

## Integration checks (after all three edits)

- Three items that Appendix A lists as not done were finished afterwards. The change order card in `t/vendors.js` now has the informal order wording. The cleanroom card in `t/fab.js` gives ISO 14644-1 Class 5. `guide.html` and `terms.html` now label a Can skip topic.
- The problems that the earlier check-data runs in Appendix A report came from work still in progress. They are gone.
- `node tools/subject-picks.js --check`: up to date. `node check-data.js`: "No problems found" (176 subjects, 22 job families, 136 study sheets; the one subject on no sheet, db-server, belongs to another area). `node tests/serve-test.js`: 42 passed, 0 failed.
- Routing: all 23 target titles land in the intended family first (5 controls, 8 pm, 5 procure, 2 logistics, 1 ie, 1 dc-capacity, and Implementation Project Manager in implementation, as before).

## Appendix A: Program, project and project controls changes

Copied from `research_notes/Program and behavioral prep check/applied-pm.md`. One line per change: file | item | what changed | source | kind.

What changed in the program manager part of the study site, taken from the notes in this folder: `pm-method-facts.md`, `pm-family-coverage.md`, `employer-hiring-facts.md` (sections 2a, 2b and 2d), and the pm-vendors, pm-datacenter and pm-fab rows of `procurement-supply-facts.md` and `dc-capacity-facts.md`. One line per change. Kinds: fact fix, added topic, tag change, rewrite, cut. Old and new texts are shortened; the files hold the full wording.

This pass read the text of the PMI Lexicon of Project Management Terms (Version 4.0) to put its definitions in plain words. The other sources were not opened again: each fix follows the note that checked it, and the note names the source.

| File | Item | What changed | Source | Kind |
|---|---|---|---|---|
| site/data/guide/pm.js | pm-hiring, summary | Four lines rewritten as five short lines: Amazon assigns competencies per interviewer and does not say every candidate gets the same questions; the writing assessment and the five-interview loop apply to program managers too; Eaton publishes five steps (was "publish little") | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager ; https://www.google.com/about/careers/applications/how-we-hire/ ; https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| site/data/guide/pm.js | pm-hiring, "Two kinds of question" | Heading "Two kinds of question" to "Three kinds of question" (the table has three rows) |  | rewrite |
| site/data/guide/pm.js | pm-hiring, table "What each employer publishes", Amazon row | "writing assessment for TPMs, loop" to "writing assessment for program managers and TPMs, loop of five 55-minute interviews" | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/guide/pm.js | pm-hiring, table "What each employer publishes", Eaton row | "No stage list" to the five published steps; values now named (ethical, passionate, accountable, efficient, transparent, always learning) | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| site/data/guide/pm.js | pm-hiring, table "What each employer publishes" | Split into "What the employers you may meet publish" (Amazon, Google, Verizon, Eaton; Less important) and "Other employers from the first search" (GitLab, Twilio, Micron, DataBank; Can skip) |  | tag change |
| site/data/guide/pm.js | pm-hiring, "Amazon program manager loops", item 1 | Added the senior leader, the possible second screen, the writing assessment 2 days before the loop and the five 55-minute interviews for program managers | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/guide/pm.js | pm-hiring, "Amazon program manager loops", item 2 | "a writing assessment sent 2 days before the loop" to "a writing assessment 2 days before the loop" (Amazon does not say when it is sent) | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager | fact fix |
| site/data/guide/pm.js | pm-hiring, trap on Google attributes | Added: re:Work (March 2026) suggests role-related knowledge, problem solving and leadership for any employer | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | fact fix |
| site/data/guide/pm.js | pm-hiring, check 1 | "How long before an Amazon TPM loop does the writing assessment arrive?" to the program manager and TPM wording, answer "2 days before the interview loop" | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/guide/pm.js | pm-hiring, sources | Added "Eaton: hiring process"; Amazon program manager source why now names the writing assessment and the five-interview loop | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| site/data/guide/pm.js | pm-hiring, "Say it in 60 seconds" and "Key terms" | Added a 136-word spoken answer (taking over a running project) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-vendors, first paragraph | Added the Revolutionary FAR Overhaul sentence (rules kept, some sections renumbered; numbers here are the official FAR) | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | fact fix |
| site/data/guide/pm.js | pm-vendors, "Submittals, change orders and acceptance" | "an informal order counts as a change only after the contractor gives written notice" to "an informal order from the contracting officer counts as a change only if the contractor gives written notice" | https://www.acquisition.gov/far/52.243-4 | fact fix |
| site/data/guide/pm.js | pm-vendors, "Scorecards, late suppliers and single sources" | "14 calendar days to comment" to "up to 14 calendar days to comment" | https://www.acquisition.gov/far/42.1503 | fact fix |
| site/data/guide/pm.js | pm-vendors, sources | Added FAR 16.202-1 and the FAR Overhaul deviation guides for Parts 15, 16 and 42; FAR 52.243-4 why names the contracting officer | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-15 | fact fix |
| site/data/guide/pm.js | pm-datacenter, paragraph after the power chain | ATS "never connecting both at once" to: open-transition switches never do; closed-transition switches overlap for less than 100 ms when both sources are live | https://se.com/us/en/faqs/FAQ000219583 | fact fix |
| site/data/guide/pm.js | pm-datacenter, table "Units that trip people up", row "kW per rack" | Uptime 2020 figure (mean 8.4 kW) to the 2026 survey (above 11 kW; 7.8 kW without the new 30 kW sites; 4 to 5 kW most common) | https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026 | fact fix |
| site/data/guide/pm.js | pm-datacenter, table "Redundancy: what each level survives", row 2N+1 | "2N plus one spare" / "Rare multiple failures beyond that" to "10 modules in two sets of 5, also written 2(N+1)" / "A whole set out plus two failures in the other set" | https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/ | fact fix |
| site/data/guide/pm.js | pm-datacenter, Tier paragraph | Added: TIA-942 has its own levels, Rated-1 to Rated-4, and a TIA rating is not an Uptime Tier | https://tiaonline.org/products/tia-942/ | fact fix |
| site/data/guide/pm.js | pm-datacenter, Green Grid paragraph | Added the 2026 industry average PUE, 1.52 (1.54 in 2025) | https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026 | fact fix |
| site/data/guide/pm.js | pm-datacenter, table "Colocation terms", row Suite | "A larger space that may contain many cages or private rooms" to "A private room, usually larger than a cage; providers use the word differently" | dc-capacity-facts.md, section 4 (a judgment call; the note read no primary source). Section source: https://coresite.com/colocation/cage-colocation | fact fix |
| site/data/guide/pm.js | pm-datacenter, sources | Source 12 "Rack density is rising" (2020) replaced by the Uptime 2026 survey; added WP75, the ASCO FAQ, the NIH bulletin and TIA-942 | https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026 | fact fix |
| site/data/guide/pm.js | pm-datacenter, "Say it in 60 seconds" and "Key terms" | Added a 148-word spoken answer (N+1, 2N and Tiers) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-fab, "The cleanroom" | US Class 100 (standard cancelled in 2001) to ISO 14644-1 Class 5, at most 3,520 particles per cubic meter, with Class 100 named as the old equivalent | https://www.iso.org/standard/53394.html | fact fix |
| site/data/guide/pm.js | pm-fab, "Cycle time and x-factor" | "hurts sharply above about 85%" to "raises queue time steeply as it nears 100% (one tool: x-factor 5.0 at 80%, 10.0 at 90%)" | dc-capacity-facts.md, section 4 (a judgment call, using the section's own x-factor table). Section source: https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | fact fix |
| site/data/guide/pm.js | pm-fab, sources | Added ISO 14644-1 and the FED-STD-209E cancellation notice | https://everyspec.com/FED-STD/FED-STD-209E_NOTICE-1_21741/ | fact fix |
| site/data/guide/pm.js | pm-planning, summary line 2 | "Its activities have zero total float" to "When the schedule has no date constraints, its activities have zero total float ... With an imposed finish date, the critical path is the path with the lowest total float, which can be negative" | https://www.gao.gov/assets/gao-16-89g.pdf | fact fix |
| site/data/guide/pm.js | pm-planning, "Work breakdown structure" | Added the name "the 100% rule" | https://www.gao.gov/assets/gao-20-195g.pdf | rewrite |
| site/data/guide/pm.js | pm-planning, "Resource leveling" | Added PMI's resource smoothing against resource leveling, and that GAO calls both leveling | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/guide/pm.js | pm-planning, table "Estimating", row "Three-point (PERT)" | Moved to its own block "Three-point (PERT) estimate" (Can skip), with the standard deviation (P - O) / 6 added | https://ocw.mit.edu/courses/esd-36-system-project-management-fall-2012/e1b8131f4ee9e0a7d98d8616a26bdcbb_MITESD_36F12_Lec09.pdf | fact fix |
| site/data/guide/pm.js | pm-planning, check 3 | PERT check replaced by a negative float check (PERT is now Can skip) | https://www.gao.gov/assets/gao-16-89g.pdf | rewrite |
| site/data/guide/pm.js | pm-planning, "Say it in 60 seconds" and "Key terms" | Added a 145-word spoken answer (building a schedule) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-planning, sources | Added the PMI Lexicon | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/guide/pm.js | pm-cost, summary line 3 | "CPI x SPI gives a higher EAC" to "when the project is also behind schedule, CPI x SPI gives a higher EAC" | https://www.gao.gov/assets/gao-20-195g.pdf | fact fix |
| site/data/guide/pm.js | pm-cost, summary | Line 4 split: a new line on PMI against GAO reserve labels; the utilization sentence dropped from the summary (that block is now Can skip) | https://www.pmi.org/pmbok-guide-standards/lexicon | rewrite |
| site/data/guide/pm.js | pm-cost, table "Formulas" | Split into "Formulas" (SV, CV, SPI, CPI, EAC with CPI, ETC, VAC; More important) and "Other EAC forms and TCPI" (Less important). The EAC with CPI reading "Same as the general form with index = CPI" became "Assumes the rest of the work runs at today's cost efficiency" |  | tag change |
| site/data/guide/pm.js | pm-cost, "Other EAC forms and TCPI", new row "EAC (bottom-up)" | Added: AC + a new estimate of all remaining work | https://www.gao.gov/assets/gao-20-195g.pdf | fact fix |
| site/data/guide/pm.js | pm-cost, "Other EAC forms and TCPI", row TCPI | "(BAC - EV) / (EAC - AC)" to "(BAC - EV) / (BAC - AC) to finish on budget, or (BAC - EV) / (EAC - AC) to finish at the EAC"; reading now "Above 1.0 means the rest must go better than budgeted" | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/guide/pm.js | pm-cost, "Worked example: earned value" | Added "TCPI to BAC = 320,000 / (500,000 - 225,000) = about 1.16" | https://www.gao.gov/assets/gao-20-195g.pdf | fact fix |
| site/data/guide/pm.js | pm-cost, "Reserves and the cost baseline" | Rewritten as a table "Contingency reserve and management reserve" (PMI meaning against GAO meaning; More important), a paragraph, the trap, and "The cost baseline" (PMB and total allocated budget; Less important). PMI's definitions added | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/guide/pm.js | pm-cost, check 3 | M/M/1 queue check replaced by a PMI reserves check (utilization is now Can skip) | https://www.pmi.org/pmbok-guide-standards/lexicon | rewrite |
| site/data/guide/pm.js | pm-cost, "Say it in 60 seconds" and "Key terms" | Added a 139-word spoken answer (CPI and SPI) and 8 key terms, before the Can skip blocks |  | added topic |
| site/data/guide/pm.js | pm-cost, sources | Added the PMI Lexicon | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/guide/pm.js | pm-risk, "Say it in 60 seconds" and "Key terms" | Added a 140-word spoken answer (managing risk on a program) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-stakeholders, "Say it in 60 seconds" and "Key terms" | Added a 137-word spoken answer (reporting a slipped milestone) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-delivery, summary line 2 | "five events with timeboxes" to "the Sprint with four events inside it", to match the term card and the Scrum Guide | https://scrumguides.org/scrum-guide.html | rewrite |
| site/data/guide/pm.js | pm-delivery, new block "Program, project and life cycle" | Added PMI's project, program, portfolio and life cycle definitions in plain words, with an example (6 candidate reports ask program against project or the life cycle) | https://www.pmi.org/pmbok-guide-standards/lexicon | added topic |
| site/data/guide/pm.js | pm-delivery, table "Scrum events and timeboxes" | Split into "Scrum events" (event and purpose; Less important) and "Scrum timeboxes" (Can skip) |  | tag change |
| site/data/guide/pm.js | pm-delivery, "Kanban basics" | Added Little's law | https://doi.org/10.1287/opre.9.3.383 | added topic |
| site/data/guide/pm.js | pm-delivery, "Worked example: lead time and cycle time" | Added: some tools count both the first and the last day | https://kanbanguides.org/english/ | rewrite |
| site/data/guide/pm.js | pm-delivery, "Say it in 60 seconds" and "Key terms" | Added a 142-word spoken answer (choosing a delivery method) and 8 key terms |  | added topic |
| site/data/guide/pm.js | pm-p6 (new section "Primavera P6: build, update and check a schedule") | Added: 8 headed blocks, 5-line summary, 3 checks, 10 sources | https://docs.oracle.com/cd/F51303_01/client_help/en_US/general_tab_-_schedule_options_dialog_box.htm | added topic |
| site/data/guide/pm.js | pm-changes (new section "Change orders and cost reports") | Added: 9 headed blocks, 5-line summary, 3 checks, 7 sources | https://support.procore.com/products/online/user-guide/project-level/rfi | added topic |
| site/data/guide/pm.js | pm-delay (new section "Delays and recovery schedules") | Added: 5 headed blocks, 5-line summary, 3 checks, 6 sources | https://ankura.com/insights/prospective-time-impact-analysis-in-forensics-a-case-study | added topic |
| site/data/guide/pm.js | pm-capex (new section "Capex, opex and budget reports") | Added: 6 headed blocks, 5-line summary, 3 checks, 3 sources | https://www.irs.gov/publications/p946 | added topic |
| site/data/guide/pm.js | pm-procore (new section "Procore administration") | Added: 8 headed blocks, 5-line summary, 3 checks, 6 sources | https://support.procore.com/procore-learning-paths/general-contractor/procore-administrator | added topic |
| site/data/guide/pm.js | pm-dcbuild (new section "Data center construction programs") | Added: 7 headed blocks, 5-line summary, 3 checks, 4 sources | https://peterjwicks.substack.com/p/data-center-commissioning | added topic |
| site/data/guide/pm.js | pm-planning, pm-hiring and pm-cost, summaries | Long lines split or shortened so each summary has at most 5 short lines (same facts) |  | rewrite |
| site/data/guide/pm.js | pm-hiring, blocks with a heading | No tag before. Now More: "Structured interviews, in one paragraph", "Three kinds of question"; Less: "What the employers you may meet publish", "Amazon program manager loops"; Can skip: "Other employers from the first search" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-hiring, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-vendors, blocks with a heading | No tag before. Now Less: "The vendor lifecycle", "RFI, RFP and RFQ", "Contract types and who carries the risk", "What a statement of work contains", "Evaluating bids on more than price", "Submittals, change orders and acceptance", "Scorecards, late suppliers and single sources"; Can skip: "SLA credits, worked example" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-datacenter, blocks with a heading | No tag before. Now More: "The power chain", "Redundancy: what each level survives", "Capacity math"; Less: "Units that trip people up", "Uptime Institute Tiers", "PUE, worked example", "Temperature and airflow", "Colocation terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-datacenter, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-fab, blocks with a heading | No tag before. Now Can skip: "One layer, at outline level", "What each step does", "The cleanroom", "Tool qualification and single-path operations", "Cycle time and x-factor", "Effect of a second qualified tool", "Equipment states (SEMI E10)", "Yield basics", "What a new product or tool readiness KPI could measure" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-planning, blocks with a heading | No tag before. Now More: "From charter to schedule", "Work breakdown structure", "Logic links", "Lags, leads and external work", "Worked example: critical path", "Shortening the schedule", "Milestones, baselines and change control", "RACI"; Less: "Resource leveling", "Estimating"; Can skip: "Three-point (PERT) estimate" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-planning, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-cost, blocks with a heading | No tag before. Now More: "The three numbers", "Formulas", "Worked example: earned value", "Contingency reserve and management reserve"; Less: "Other EAC forms and TCPI", "Measuring EV honestly", "The cost baseline", "Choosing KPIs"; Can skip: "Utilization and waiting", "Supply planning math" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-cost, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-risk, blocks with a heading | No tag before. Now More: "The RAID log", "What goes in each part", "The risk register", "Responses to threats", "When a risk becomes an issue", "Change control", "Escalation thresholds"; Less: "Scoring", "Decision log and lessons learned", "Blameless review" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-risk, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-stakeholders, blocks with a heading | No tag before. Now More: "Stakeholder analysis", "Communication plan", "Status report structure", "Sample weekly status", "Writing for executives", "RACI and decision roles", "Influence without authority and team conflict", "Saying no or negotiating scope"; Less: "Running a meeting that decides" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-stakeholders, new blocks | Tags on new blocks: More: "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-delivery, blocks with a heading | No tag before. Now More: "Predictive, adaptive or hybrid"; Less: "Scrum accountabilities", "Scrum events", "Artifacts and commitments", "Kanban basics", "Worked example: lead time and cycle time", "Velocity and forecasting", "A release plan across several teams", "Milestone gates in a hybrid program"; Can skip: "Scrum timeboxes" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table; section 4) | tag change |
| site/data/guide/pm.js | pm-delivery, new blocks | Tags on new blocks: More: "Program, project and life cycle", "Say it in 60 seconds", "Key terms" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-p6 (new section) | Tags on new blocks: More: "The parts of a P6 project", "Critical path in P6: float or longest path", "A monthly update, step by step", "Out-of-sequence progress: retained logic or progress override", "Say it in 60 seconds", "Key terms"; Less: "Checking a schedule's health", "If the interview has a practical test" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-changes (new section) | Tags on new blocks: More: "From event to change order", "The change log", "The monthly cost report", "Worked example: one cost code", "Say it in 60 seconds", "Say it in 60 seconds", "Key terms"; Less: "When work must start before the price is agreed", "Cash flow, billing and retainage" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-delay (new section) | Tags on new blocks: More: "Recover the time", "Report it", "Say it in 60 seconds", "Key terms"; Less: "Measure the impact: a time impact analysis" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-capex (new section) | Tags on new blocks: More: "Capital or operating", "Track the budget every month", "Worked example: a monthly budget view", "Say it in 60 seconds", "Key terms"; Less: "Capital approval" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-procore (new section) | Tags on new blocks: More: "Company tools and project tools", "Permissions", "Project templates and tool setup", "Say it in 60 seconds", "Key terms"; Less: "The link to accounting", "When a user cannot see a tool", "Certification" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/guide/pm.js | pm-dcbuild (new section) | Tags on new blocks: More: "What drives the schedule", "Commissioning levels", "Plan the tests as work", "When equipment is late", "Say it in 60 seconds", "Key terms"; Less: "What interviewers look for" | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2, tag table) | tag change |
| site/data/q/planning.js | plan-13 | Added: In the March update, the activity "Pull cable, Hall 2" has an actual start, but its finish... | https://docs.oracle.com/cd/F51303_01/client_help/en_US/general_tab_-_schedule_options_dialog_box.htm | added topic |
| site/data/q/planning.js | plan-14 | Added: A contractor's schedule passes most checks, but 30% of its unfinished activities show more... | https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html | added topic |
| site/data/q/planning.js | plan-15 | Added: The switchgear supplier says delivery will be 6 weeks late. The project manager asks how m... | https://www.mpug.com/articles/time-impact-analysis-extra-work-effect-finish-date/ | added topic |
| site/data/q/planning.js | plan-16 | Added: In a copy of the schedule, you model the switchgear arriving 6 weeks late. The project fin... | https://www.gao.gov/assets/gao-16-89g.pdf | added topic |
| site/data/q/planning.js | plan-17 | Added: On a data center build, which commissioning level runs the whole facility together and sim... | https://peterjwicks.substack.com/p/data-center-commissioning | added topic |
| site/data/q/planning.js | plan-18 | Added: The switchgear for Hall 1 was set in place on Friday, and the schedule shows its Level 4 f... | https://peterjwicks.substack.com/p/data-center-commissioning | added topic |
| site/data/q/cost.js | cost-11 | Added: During a site walk, the owner's representative asks the electrical foreman to add 40 floor... | https://support.procore.com/products/online/user-guide/project-level/rfi | added topic |
| site/data/q/cost.js | cost-12 | Added: A cost code has a revised budget of $800,000. Actual cost to date is $520,000, and the cre... | https://www.gao.gov/assets/gao-20-195g.pdf | added topic |
| site/data/q/cost.js | cost-13 | Added: Which of these costs in an office move program is most likely a capital expenditure? | https://www.irs.gov/publications/p946 | added topic |
| site/data/q/cost.js | cost-14 | Added: A contractor finished $45,000 of cabling in June, and its invoice will arrive in July. At ... | https://en.wikipedia.org/wiki/Accrual | added topic |
| site/data/q/cost.js | cost-15 | Added: A subcontractor's project manager needs to work on RFIs but must not see the budget. What ... | https://support.procore.com/faq/what-are-permissions-in-procore-and-how-do-they-work | added topic |
| site/data/q/cost.js | cost-16 | Added: A superintendent has Standard access to the Directory tool and now needs to add new users ... | https://support.procore.com/faq/what-are-permissions-in-procore-and-how-do-they-work | added topic |
| site/data/q/delivery.js | deliv-05, e | "Only the Product Owner can cancel a Sprint, and only when the Sprint Goal becomes obsolete" to "A Sprint may be cancelled if its Sprint Goal becomes obsolete, and only the Product Owner has the authority to cancel it" | https://scrumguides.org/scrum-guide.html | fact fix |
| site/data/t/planning.js | critical-path, more | "Activities with zero total float are on the critical path" to the no-constraints condition plus GAO's zero or negative float rule | https://www.gao.gov/assets/gao-16-89g.pdf | fact fix |
| site/data/t/planning.js | resource-leveling, more and vs | "smooths peaks" to "removes peaks"; vs now separates PMI's resource smoothing from resource leveling | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/t/planning.js | pert, more and ex | Added the standard deviation (P - O) / 6, and about 1.7 days in the example | https://ocw.mit.edu/courses/esd-36-system-project-management-fall-2012/e1b8131f4ee9e0a7d98d8616a26bdcbb_MITESD_36F12_Lec09.pdf | fact fix |
| site/data/t/planning.js | logic-link, test | "can make a schedule look shorter than it is" to GAO's stated concerns: a critical path hard to trace and dangling logic | https://www.gao.gov/assets/gao-16-89g.pdf | rewrite |
| site/data/t/cost.js | eac, test | Added the condition "when the project is behind schedule" | https://www.gao.gov/assets/gao-20-195g.pdf | fact fix |
| site/data/t/cost.js | management-reserve, vs | Added PMI's definitions and that GAO uses the labels the other way | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| site/data/t/delivery.js | sprint-review, test | "the four events" to "the Sprint and the four events inside it" | https://scrumguides.org/scrum-guide.html | fact fix |
| site/data/t/planning.js | data-date | Added term card "Data date" |  | added topic |
| site/data/t/planning.js | retained-logic | Added term card "Retained logic and progress override" |  | added topic |
| site/data/t/planning.js | time-impact-analysis | Added term card "Time impact analysis" |  | added topic |
| site/data/t/cost.js | capex | Added term card "Capex and opex" |  | added topic |
| site/data/t/cost.js | change-event | Added term card "Change event" |  | added topic |
| site/data/scen/mc.js | pm-m04, right option, why | Added "The product only ranks risks on this scale; it is not a measured quantity." (optional fix, keeps pm-m04 in line with risk-05) | https://www.nasa.gov/reference/6-4-technical-risk-management/ | fact fix |
| site/roles/pm.js | blurb and lead | Employer list (Google, Micron, GitLab, Twilio, Verizon, DataBank, Eaton, Amazon) replaced by the role types: program manager, TPM, IT and implementation project manager, project controls engineer, scheduler, capital projects | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | rewrite |
| site/roles/pm.js | topic cost, tier | less to more | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | topic datacenter, tier | more to less | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | topic fab, tier | less to skip | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | topics, why | Each why rewritten from the candidate-report counts (planning, cost, risk, stakeholders, vendors, delivery, datacenter, fab) | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | rewrite |
| site/roles/pm.js | topics, order and guides | Order now planning, cost, risk, stakeholders, vendors, delivery, datacenter, fab. planning places pm-p6 and pm-delay after pm-planning; cost places pm-changes, pm-capex and pm-procore; datacenter places pm-dcbuild. cost minutes 25 to 30 |  | rewrite |
| site/roles/pm.js | plan step hiring, why | "Amazon gives a writing assessment and five 55-minute interviews" now says program managers and TPMs | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/roles/pm.js | plan step cost | tier less to more, 25 to 30 minutes, new why | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | plan step datacenter | tier more to less, new why | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | plan step stories, why | Now cites the candidate-report count for behavioral questions | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | rewrite |
| site/roles/pm.js | plan step fab | Removed from the plan (was Less important); listed under Can skip instead | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | plan step controls (new) | Added, Less important, 60 minutes: links to the six new sections, a quiz on their subjects and the Project controls study sheet |  | added topic |
| site/roles/pm.js | planIntro | Points to the two study sheets as well as the employer cards |  | rewrite |
| site/roles/pm.js | skip (new list) | Added a Can skip list: fab, Scrum timeboxes and PERT, utilization and supply math, SLA credits, the Micron, GitLab, Twilio and DataBank cards | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | Amazon card, stages "Phone screen", "Writing assessment", "Interview loop", "Outcome" | TPM-only wording to program managers and TPMs (the senior leader and second screen, the writing assessment 2 days before the loop, five 55-minute interviews, outcome within 5 business days) | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/roles/pm.js | Eaton card, stages | Added first stage "Published steps" (the five steps); removed the stage "Stage list" ("No Eaton stage-by-stage page found."); added the hiring process source | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| site/roles/pm.js | cards, order and focus | Order now Amazon, Google, Verizon, Eaton, then Micron, GitLab, Twilio, DataBank; the last four start their study focus with a Can skip note | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | tag change |
| site/roles/pm.js | checklist | The data center item now names data center builders; added an item for scheduler and project controls roles |  | rewrite |
| site/roles/pm.js | plan steps scen and write, link labels | "Practice, 17 items" and "Practice, 4 items" to "Practice" (the page adds the count itself, so it showed twice) |  | rewrite |
| site/data/subjects.js | p6 (group pm) | Added subject "Primavera P6 schedules": read pm-p6, q plan-13 plan-14; no all or rest, no term ids |  | added topic |
| site/data/subjects.js | changes (group pm) | Added subject "Change orders and cost reports": read pm-changes, q cost-11 cost-12; no all or rest, no term ids |  | added topic |
| site/data/subjects.js | delay (group pm) | Added subject "Delays and recovery schedules": read pm-delay, q plan-15 plan-16; no all or rest, no term ids |  | added topic |
| site/data/subjects.js | capex (group pm) | Added subject "Capex, opex and budget tracking": read pm-capex, q cost-13 cost-14; no all or rest, no term ids |  | added topic |
| site/data/subjects.js | procore (group pm) | Added subject "Procore administration": read pm-procore, q cost-15 cost-16; no all or rest, no term ids |  | added topic |
| site/data/subjects.js | dc-build (group dc) | Added subject "Data center construction and commissioning": read pm-dcbuild, q plan-17 plan-18; no all or rest, no term ids |  | added topic |
| site/data/paths.js | job controls (new) | Added "Project controls and scheduling" (short Project controls, role pm) before pm, with match project controls, scheduler, planning engineer, cost engineer, estimator, procore, primavera, p6; also Project Controls Engineer, Project Scheduler, Scheduler, Procore Administrator | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 4, Change the structure) | added topic |
| site/data/paths.js | job controls, sure | Report counts with labels: P6 5, earned value 5, critical path and float 4 (medium); updates, baselines, delays, change orders, Procore 0 to 2 (weak); P6 practical tests from a recruiter guide, a blog and vendors only (weak). Cites Research note 38 | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2) | added topic |
| site/data/paths.js | job controls, rounds | recruiter (kind recruiter); tech: More p6, plan, pm-budget, changes, procore (first for Procore jobs), Less delay, pm-risk, capex, excel, dc-build, Can skip pm-agile, fab; test (P6 or Excel practical test, more p6 and excel); manager (kind manager, more stories and pm-people); final (kind final) | research_notes/Program and behavioral prep check/pm-family-coverage.md (sections 2 and 4) | added topic |
| site/data/paths.js | groups, Business and projects | [bizops, pm, dc-capacity] to [bizops, controls, pm, dc-capacity] |  | added topic |
| site/data/paths.js | job pm, match | Removed project controls, project scheduler, scheduler, estimator, cost engineer, planning engineer, procore; bare planner to project planner | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 4) | rewrite |
| site/data/paths.js | job pm, also | [Technical Program Manager, Project Manager, Project Controls Engineer, Scheduler] to [Technical Program Manager, Project Manager, Program Manager, IT Project Manager]; each routes to pm |  | rewrite |
| site/data/paths.js | job pm, sure | "From the pages of eight employers ... No reports were read. (Research note 10)" to the hiring pages of Amazon, Google, Verizon and Eaton plus report counts: behavioral more than 25 (strong); methods and program against project 6, a slipped project 6 (medium); Leadership Principles 5 at Amazon (strong). (Research notes 10 and 38) | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 2) | rewrite |
| site/data/paths.js | job pm, round skills, what | "Amazon and Google ask every candidate the same questions" to: Google says it asks every candidate for a job the same questions and scores them on the same rubric; at Amazon each loop interviewer judges different skills based on the Leadership Principles | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/paths.js | job pm, round write, what | "Amazon sends technical program managers a writing task two days before the final round" to: 2 days before the interview loop, for program managers and TPMs alike, with Amazon's two example prompts | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/paths.js | job pm, round skills, less | Added excel and capex ("First, if the job is about budgets or capital projects.") | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 4) | tag change |
| site/data/paths.js | job pm, round tech | fab: Less to Can skip; added dc-build (Less, first for data center build programs); design-defend and survive keep Less with the note "For Amazon TPM loops; other jobs can skip it." | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 4) | tag change |
| site/data/paths.js | job pm, round recruiter, less | Added tests ("Some employers start with a recorded video screen or an online test.") | research_notes/Program and behavioral prep check/pm-family-coverage.md (section 4) | tag change |
| research/10-program-manager-hiring.md | Top of the note | Added a dated correction line | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | rewrite |
| research/10-program-manager-hiring.md | Summary, bullet 1 | "Both use structured interviews: the same questions for each candidate" to Google only; Amazon assigns competencies per interviewer | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices ; https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| research/10-program-manager-hiring.md | Summary, bullet 2 | "Amazon TPMs also get a writing assessment..." to program managers and TPMs both | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| research/10-program-manager-hiring.md | Summary, bullet 4 | Eaton now publishes five steps | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| research/10-program-manager-hiring.md | Amazon section, Tier 1, "Program manager:" line | Added the full stage list for program managers (senior leader, writing assessment, five 55-minute interviews, outcome in 5 business days) | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| research/10-program-manager-hiring.md | Verizon section, Be BOLD line | "No Verizon page defines it" to the definition in the posting | https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1 | fact fix |
| research/10-program-manager-hiring.md | Verizon sources | Culture URL moved: .../our-company/our-culture to .../our-company/who-we-are/our-culture | https://www.verizon.com/about/our-company/who-we-are/our-culture | fact fix |
| research/10-program-manager-hiring.md | Eaton section, "Hiring:" line | Added the five published steps and the FAQ points | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| research/10-program-manager-hiring.md | Eaton section, "Values:" line | "no US page lists named values" (UK page) to the US supply chain page and Life at Eaton | https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html | fact fix |
| research/10-program-manager-hiring.md | Eaton sources | UK supply chain URL to the US one; added the hiring process and Life at Eaton pages | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| research/10-program-manager-hiring.md | "What the research did not answer", Eaton item | Stage list gap closed | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | fact fix |
| research/10-program-manager-hiring.md | "What the research did not answer", Verizon item | Be BOLD half of the gap closed | https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1 | fact fix |
| research/10-program-manager-hiring.md | "What the research did not answer", PMI item | "PMI's own definitions ... are not cited" to the Lexicon reading and its reserve definitions | https://www.pmi.org/pmbok-guide-standards/lexicon | fact fix |
| research/10-program-manager-hiring.md | Knowledge sources, PMP line | Added the launch date, unscored items, breaks and new item types | https://www.pmi.org/certifications/project-management-pmp/new-exam | fact fix |
| research/10-program-manager-hiring.md | "What the research did not answer", Tier 3 item | Notes the second reading of the PMP and CAPM outlines and the Scrum Guide | https://scrumguides.org/scrum-guide.html | rewrite |

### Counts

**Facts checked** (by the notes; this pass applied their results)
- `pm-method-facts.md`: 335 claims in pm-planning, pm-cost, pm-risk, pm-stakeholders and pm-delivery, 6 quiz files, 5 term files, the 21 `pm-` scenarios and the method claims of research/10.
- `employer-hiring-facts.md`, in these files: 63 claims (pm-hiring 35, the pm job in paths.js 9, research/10 19), plus the 5 stage texts of the Amazon and Eaton cards in `site/roles/pm.js`, which the note lists without counting.
- `procurement-supply-facts.md`: 11 claims in pm-vendors.
- `dc-capacity-facts.md`: pm-datacenter and pm-fab are part of its 142 guide units and are not counted apart. It flags in them 2 wrong, 2 outdated, 2 judgment calls and 2 optional additions.
- Counted total: 409 claims, plus the dc units that are not split out.

**Facts fixed: 50**
- Method: 15 (14 imprecise or incomplete, 1 outdated gap in research/10), plus the optional pm-m04 sentence: 16. Two more optional updates in research/10: the PMP outline details and the note on the second reading.
- Employer: 23 (pm-hiring 7, paths.js 2, research/10 9, `site/roles/pm.js` 5).
- pm-vendors: 3 (2 wrong, 1 dated: the FAR overhaul).
- pm-datacenter 6 (ATS, 2N+1, kW per rack and its source, Suite, plus the optional PUE average and TIA-942) and pm-fab 2 (cleanroom class, x-factor wording): 8.

**Topics added**
- 6 guide sections: pm-p6, pm-changes, pm-delay, pm-capex, pm-procore, pm-dcbuild.
- 6 subjects: p6, changes, delay, capex, procore (group pm) and dc-build (group dc).
- 12 quiz questions: plan-13 to plan-18 and cost-11 to cost-16. In none of them is the right option the longest.
- 5 term cards: data-date, retained-logic, time-impact-analysis (`t/planning.js`); capex, change-event (`t/cost.js`).
- 1 job family, controls, with 5 rounds, and 1 plan step, controls.
- In old sections: the block "Program, project and life cycle" and Little's law (pm-delivery), and the PERT row moved to its own block (pm-planning).
- Study aids: 14 "Say it in 60 seconds" answers of 120 to 150 words, and 13 "Key terms" lists of 7 or 8 terms.

**Tags**
- No block in pm.js had a tag before. 71 old blocks with a heading got a tag directly, and 9 more tagged blocks come from old blocks that were renamed or split (1 renamed, 8 parts split out of 5 old blocks). So all 75 old blocks with a heading are now covered by tags.
- Tags on new items: 15 on new blocks in old sections (14 study aids and "Program, project and life cycle"), 43 in the six new sections. In all, pm.js now has 138 tags: 81 More important, 42 Less important, 15 Can skip.
- Role topics: cost Less to More, datacenter More to Less, fab Less to Can skip. Plan steps: cost Less to More, datacenter More to Less, fab moved to a new Can skip list. 4 employer cards (Micron, GitLab, Twilio, DataBank) marked Can skip.
- paths.js: fab Less to Can skip on the pm technical round; new tags on the pm sheet for excel, capex, dc-build and tests.

**Routing** (`StudyMap.findJobs`, with `data/paths.js` and `map.js` loaded the way check-data.js loads them; the first family, then the others)

| Title | Before | After |
|---|---|---|
| Project Controls Engineer 2 | pm | controls |
| Project Controls - Engineer | pm | controls |
| Scheduler - Ashburn | pm | controls |
| Project Scheduler 2 | pm | controls |
| Procore Administrator | pm | controls |
| Project Manager | pm | pm |
| Program Manager, Corporate IT | pm | pm |
| Technical Program Manager, Data Center Architecture | pm | pm |
| Program Manager, AI Connect Control Tower | pm | pm |
| Associate, Global Capital Projects | pm | pm |
| Area Projects Operation Lead | pm | pm |
| Implementation Project Manager | implementation (also pm) | implementation (also pm) |

Also checked: Planning Engineer, Cost Engineer, Estimator and Primavera P6 Scheduler go to controls; IT Project Manager, Program Manager, Technical Program Manager and Project Planner go to pm. A side effect of replacing the bare word "planner": Demand Planner and Material Planner, which used to land in pm, now find no family, and Data Center Capacity Planner now lands first in dc-capacity (before: pm, then dc-capacity).

**Rows in this file**: 158 (fact fix 58, rewrite 21, tag change 36, added topic 43).

### Checks

- `node tools/subject-picks.js`, then `node check-data.js`: no problem in the files of this change. The run still reports 14 problems, all in another editor's work in progress: the guide sections dcc-negotiate, dcc-bids, dcc-qmsr, dcc-mrp, dcc-freight, dcc-forecast and dcc-ie link to subjects that are not in subjects.js yet, and so belong to no subject.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- Pages looked at on a local server with a scratch answer log: guide.html?role=pm, index.html?role=pm, prepare.html?job=controls&round=tech, subject.html?id=changes.

### Not done, and why

- Files of other editors: `site/data/behavioral.js`, `site/data/guide/dc-capacity.js` and research/14. The change-order card in `t/vendors.js` needs the same informal order fix as pm-vendors, and the cleanroom card in `t/fab.js` may need the ISO class; those term files belong to the procurement and data center editor.
- `pm-family-coverage.md` section 4 also suggests two Less important subjects without drafts, sdlc and program-sense, and links to the reconcile subject. Not built: they are not among the six sections of this task.
- In pm-delivery the block "Artifacts and commitments" stays Less important. The note puts the three commitments under Can skip and the artifacts under Less, and the block holds both.
- No forum post or other candidate post is linked. The one forum account used in pm-dcbuild is described in words only.
- guide.html shows no label for a Can skip group (its own tierTag returns nothing for skip), so on the pm guide page the fab section seems to sit under Less important. The blocks inside it carry "Can skip" tags. guide.html is outside this change.

## Appendix B: Procurement, supply chain, logistics, industrial engineering and data center capacity changes

Copied from `research_notes/Program and behavioral prep check/applied-dc.md`. One line per change: file | item | what changed | source | kind.

The changes made from the notes in this folder (procurement-supply-facts.md, dc-capacity-facts.md, supply-family-coverage.md and employer-hiring-facts.md) to the files of role `dc-capacity`. One line per change: file | item id or section and heading | what changed | source | kind. A source that starts with "notes:" is a note in this folder. Rows the notes gave for pm.js and behavioral.js were left to their owners.

site/data/guide/dc-capacity.js | dcc-proc / Comparing bids (table, TCO row) | TCO example: "2 points of efficiency" to "97% instead of 95% efficiency" on a 1,000 kW UPS load | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/guide/dc-capacity.js | dcc-supply / Trucking: LTL, freight class and accessorials (Freight class row) | added: since July 2025 many items are classed by density alone (NMFC Docket 2025-1) | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix
site/data/guide/dc-capacity.js | dcc-cooling / PUE | added: Uptime Institute 2026 survey average 1.52 (1.54 in 2025); ISO/IEC 30134-2 revised 2026 | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers | new paragraph: TIA-942 is a separate standard with its own ratings (Rated-1 to Rated-4) | https://tiaonline.org/products/tia-942/ | fact fix
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule (80% rule row) | "breaker sized at 125%" to the NEC rule: continuous = 3 hours or more; breaker rated at least noncontinuous + 125% of continuous; 2026 NEC note | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/guide/dc-capacity.js | dcc-power / Redundancy (2N+1 row) | "2N with a spare module on each side" + "also written 2(N+1)"; some sources use 2N+1 for one spare | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers (Tier I row) | "an engine generator" to "on-site power production, usually an engine generator" | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule (kW row) | "what does work and what is billed" to "what does work. Capacity is sold in kW; energy is billed in kWh" | https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters | fact fix
site/data/guide/dc-capacity.js | dcc-interview / In one minute, first item | "the same questions for every candidate" to: Google, same questions and rubrics; Microsoft, a consistent framework | https://careers.microsoft.com/v2/global/en/hiring-tips | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (row "Hines, Oracle, Nebius") | split in two: Nebius (interview steps for backend, frontend and SRE engineers only; none for logistics) and Hines, Oracle | https://nebius.com/careers/interviews/backend | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (Google row) | "role-related knowledge, problem solving, leadership" to structured interviews with the same rubrics for everyone, behavioral and hypothetical questions | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (new rows) | added rows: Agilent (recruiter call, then at least one behavioral interview), Micron (students and new graduates only); Microsoft row: 2 to 4 talks, structured, consistent framework | https://careers.agilent.com/faqs/ | fact fix
site/data/guide/dc-capacity.js | dcc-proc / Certifications and export controls on buyer postings | h3 renamed (was part of "Terms that come up"); added one line on the ITAR (US rules on defense articles and technical data), as on the TTM posting | TTM posting R19761, saved copy | added topic
site/data/guide/dc-capacity.js | dcc-power / From the utility to the server | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Redundancy | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / How heat leaves the hall | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / ASHRAE class table (inlet air) (was "ASHRAE ranges") | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / PUE (split from "Efficiency metrics") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / WUE and CUE (split from "Efficiency metrics") | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / The capacity stack | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Four kinds of excess capacity | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Forecasting a run-out date | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Colocation pricing (split from "Colocation commercial terms") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Lease types and deal sizes (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Market figures (split) | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / The sourcing cycle | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Comparing bids: leveling, total cost and scorecards (split from "Terms that come up") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Contract terms on equipment and construction buys (split) | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Purchase to pay | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Certifications and export controls on buyer postings | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Long-lead equipment and back-scheduling | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Inventory: reorder point, safety stock and counts | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Incoterms and FOB: who carries the risk (split from "Freight and trade") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Trucking: LTL, freight class and accessorials (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Ocean and customs (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / Excel functions that come up | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / SQL | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / Working a scenario out loud | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-interview / What is published | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-interview / A strong behavioral answer | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-cooling / every More important h3 | added 1 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-capacity / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-proc / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-supply / every More important h3 | added 3 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / every More important h3 | added 3 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-interview / every More important h3 | added 1 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / A timed Excel test | new h3 (More important): what about 11 candidate reports, most at other employers, describe, and how to work the test (look before you build, keep the raw data, one step at a time, label, end with findings), with a 30-minute practice drill; section time 50 minutes | https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 | added topic
site/data/guide/dc-capacity.js | dcc-* / sub lines and times | sub lines rewritten for the four job families (dcc-proc no longer "For Microsoft, Vantage, and Aligned"; dcc-supply no longer lists employers); times now 15 to 70 minutes per section | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-negotiate / Negotiating with suppliers | new section: Preparing and running the negotiation [More]; When you have little leverage [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.pon.harvard.edu/tag/batna | added topic
site/data/guide/dc-capacity.js | dcc-bids / Construction bids and subcontracts | new section: The bid cycle, from requisition to award [More]; After award: submittals, changes, retainage and bonds [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/guide/dc-capacity.js | dcc-qmsr / Supplier controls in regulated buying (FDA QMSR) | new section: Supplier controls under the QMSR [More]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/guide/dc-capacity.js | dcc-mrp / MRP, shortages and expediting | new section: How MRP works out what to order [More]; Working the shortage report [More]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/guide/dc-capacity.js | dcc-freight / Freight cost analysis | new section: Finding savings in a year of freight bills [More]; Carrier bids, routing guides and scorecards [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/guide/dc-capacity.js | dcc-forecast / Delivery and capacity forecasts | new section: A rolling delivery forecast [More]; Checking a forecast: misses, accuracy and ranges [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/guide/dc-capacity.js | dcc-ie / Industrial engineering: bottlenecks, dispatching, lean and SPC | new section: Tool capacity and the bottleneck [More]; Dispatching and queue-time limits [More]; Lean, Six Sigma and control charts [More]; OEE and takt time [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/vendors.js | vend-09 `q` | "a site lead verbally asked the contractor to add extra..." to "the contracting officer verbally told the contractor to add extra cable tray" | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-09 `o.0` | "All costs are paid because the site lead asked for the work" to "All costs are paid because the contracting officer asked for the work" | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-09 `e` | "route every scope change through a written change order..." to "route every scope change through a written change order right away. The..." | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-07 `e` | "a set period (14 calendar days)" to "a set period (up to 14 calendar days)" | https://www.acquisition.gov/far/42.1503 | fact fix
site/data/q/vendors.js | vend-02 `e` | "as with a fully drawn scope." to "as with a fully drawn scope. The FAR overhaul text that agencies adopted in..." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | fact fix (dated addition)
site/data/q/procurement.js | pr-06 `e` | "The FAR defines it as a written order signed by the..." to "The FAR defines it as a written order signed by the contracting officer..." | https://www.acquisition.gov/far/2.101 | fact fix
site/data/q/procurement.js | pr-13 `e` | "a difference of about 22 kW. 22 kW × 8,760 hours × $0.08..." to "a difference of about 21.7 kW. 21.7 kW × 8,760 hours × $0.08 = about $15,200..." | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/q/procurement.js | pr-13 `e` | "TCO adds purchase, installation, energy, maintenance,..." to "TCO adds purchase, installation, energy, maintenance, and end of life...." | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/q/supply.js | su-05 `e` | "DPU replaced the old DAT rule and requires the seller to..." to "DPU replaced the old DAT rule and requires the seller to unload. Incoterms..." | https://iccwbo.org/wp-content/uploads/sites/3/2026/01/2026_ICC_Global-Policy-Commissions_Workplan.pdf | fact fix (dated addition)
site/data/q/supply.js | su-08 `e` | "Misclassified freight can be reclassified and rebilled." to "Misclassified freight can be reclassified and rebilled. On July 19, 2025,..." | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix (dated addition)
site/data/q/supply.js | su-11 `e` | "Its 2020 rule defines them by the asset that is the..." to "Its 2020 interpretive rule treats the two terms together: any charges,..." | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
site/data/q/supply.js | su-13 `e` | "Federal rules require every for-hire motor carrier to..." to "Federal rules require every for-hire, non-exempt motor carrier to issue a..." | https://www.law.cornell.edu/cfr/text/49/373.101 | fact fix
site/data/q/power.js | pw-05 `w.3` | "2N+1 needs two full systems plus a spare: at least seven..." to "2N+1, also written 2(N+1), needs two separate systems that each have a..." | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/q/power.js | pw-04 `e` | "The National Electrical Code treats a load that runs for..." to "The NEC treats a load that runs 3 hours or more as continuous, and a..." | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/q/power.js | pw-08 `w.0` | "Tier I already requires an engine generator." to "Tier I already requires on-site power production, usually an engine generator." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/q/power.js | pw-12 `e` | "A single-corded device needs a static or rack-mounted..." to "A single-corded device needs a transfer switch to get similar protection...." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/q/cooling.js | cl-08 `e` | "ISO/IEC 30134-2 standardizes the same metric." to "ISO/IEC 30134-2, revised in 2026, standardizes the same metric." | https://webstore.iec.ch/en/publication/111538 | fact fix (dated addition)
site/data/q/capacity.js | cp-07 `e` | "Many interconnection-focused operators earn a meaningful..." to "At Equinix, interconnection was 19% of recurring revenue in 2024." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/q/capacity.js | cp-07 `s` | "https://www.coresite.com/blog/colocation-pricing-how-it-w..." to "https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-2..." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/q/procurement.js | pr-02 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/15.203 | rewrite
site/data/q/procurement.js | pr-03 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/13.004 | rewrite
site/data/q/procurement.js | pr-04 | options rebalanced so the right one is not the longest; explanation unchanged | https://aligneddc.wd12.myworkdayjobs.com/aligneddc | rewrite
site/data/q/procurement.js | pr-05 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/11.501 | rewrite
site/data/q/procurement.js | pr-09 | options rebalanced so the right one is not the longest; explanation unchanged | https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html | rewrite
site/data/q/procurement.js | pr-10 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/2.101 | rewrite
site/data/q/procurement.js | pr-11 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.law.cornell.edu/ucc/2/2-319 | rewrite
site/data/q/procurement.js | pr-12 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/42.1501 | rewrite
site/data/q/procurement.js | pr-13 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | rewrite
site/data/q/supply.js | su-01 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf | rewrite
site/data/q/supply.js | su-05 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/know-your-incoterms | rewrite
site/data/q/supply.js | su-06 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/know-your-incoterms | rewrite
site/data/q/supply.js | su-09 | options rebalanced so the right one is not the longest; explanation unchanged | https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/ | rewrite
site/data/q/supply.js | su-11 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.fmc.gov/detention-and-demurrage/ | rewrite
site/data/q/supply.js | su-12 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/harmonized-system-hs-codes | rewrite
site/data/q/vendors.js | vend-03 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/16.601 | rewrite
site/data/q/vendors.js | vend-07 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/42.1503 | rewrite
site/data/q/vendors.js | vend-08 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/52.236-21 | rewrite
site/data/q/procurement.js | pr-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-03 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-04 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-05 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-06 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-07 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-08 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-09 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-11 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-12 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-13 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-01 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-03 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-04 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-05 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-06 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-07 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-08 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-09 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-10 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-11 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-12 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-13 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-04 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-05 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-06 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-08 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | an-10 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/excel.js | ex-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-01 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-02 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-03 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-04 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-05 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-06 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-07 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-08 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-09 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-10 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-11 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-12 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-01 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-02 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-03 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-04 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-05 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-06 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-08 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-09 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-10 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-11 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-12 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/datacenter.js | dc-02 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/datacenter.js | dc-09 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-07 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-08 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-09 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/fab.js | fab-03 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time | rewrite
site/data/q/fab.js | fab-04 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | rewrite
site/data/q/fab.js | fab-05 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time | rewrite
site/data/q/fab.js | fab-06 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability | rewrite
site/data/q/procurement.js | pr-14 (new) | new question (more): You need 500 cable tray brackets. Your usual supplier asks $55 each. A second... | https://www.pon.harvard.edu/tag/batna | added topic
site/data/q/procurement.js | pr-15 (new) | new question (more): A supplier will not lower its price for transformers, and your project needs a shorter... | https://www.pon.harvard.edu/tag/batna | added topic
site/data/q/procurement.js | pr-16 (new) | new question (more): During bidding for a switchgear package, one bidder asks whether the scope includes... | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/q/procurement.js | pr-17 (new) | new question (more): Bid A is $1,200,000 and excludes the crane and the permits. Bid B is $1,320,000 and... | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/q/procurement.js | pr-18 (new) | new question (less): Which statement about FDA's Quality Management System Regulation (QMSR) for medical... | https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions | added topic
site/data/q/procurement.js | pr-19 (new) | new question (less): A medical device maker audits its key suppliers every year. What changed for those... | https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions | added topic
site/data/q/supply.js | su-14 (new) | new question (less): A board uses 2 connectors. The plan builds 150 boards in week 6. You have 60... | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/q/supply.js | su-15 (new) | new question (less): In an MRP record, what is a scheduled receipt? | https://en.wikiversity.org/wiki/Materials_Requirements_Planning | added topic
site/data/q/supply.js | su-16 (new) | new question (more): Each week you send three LTL shipments on one lane, at about $450 each. A truckload on... | https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/ | added topic
site/data/q/supply.js | su-17 (new) | new question (more): A lane's primary carrier in your routing guide now accepts only 70% of the loads you... | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/q/supply.js | su-18 (new) | new question (more): In your rolling delivery forecast, a rack order is on the vendor's books, but the... | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/q/supply.js | su-19 (new) | new question (more): Each week you compare last week's delivery forecast with what arrived. What is the... | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/q/fab.js | fab-09 (new) | new question (more): A tool group must do 600 hours of processing a week. Each tool is available 168 hours... | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/fab.js | fab-10 (new) | new question (more): Two lots wait at a tool. Lot A is due in 20 hours and still needs about 25 hours to... | https://arxiv.org/pdf/2505.11135 | added topic
site/data/q/fab.js | fab-11 (new) | new question (more): On a control chart for film thickness, one point falls beyond the upper 3-sigma... | https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm | added topic
site/data/q/procurement.js | pr-09 | right option shortened again: "To order long-lead gear early, standardize it and buy in volume" | https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html | rewrite
site/data/q/vendors.js | vend-09 `o[1]` | distractor lengthened: "Costs from more than 20 days before the notice are not allowed" | https://www.acquisition.gov/far/52.243-4 | rewrite
site/data/t/procurement.js | tco `ex` | "A UPS 2 points more efficient saves about $15,000 a year" to "A UPS at 97% efficiency instead of 95% saves about $15,000 a year" | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/t/procurement.js | procure-to-pay `short` | "requisition, sourcing, PO, receipt, invoice, match, payment." to "requisition, approval, PO, receipt, invoice, match, payment." | https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process | fact fix
site/data/t/procurement.js | procure-to-pay `vs` | Source to pay adds the sourcing and contract steps at... to Source to pay adds the sourcing and contract steps at the front. A purchase... | https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process | rewrite
site/data/t/procurement.js | supplier-scorecard `also.0.more` | "give the contractor 14 calendar days to comment." to "give the contractor up to 14 calendar days to comment." | https://www.acquisition.gov/far/42.1503 | fact fix
site/data/t/vendors.js | change-order `more` | "an informal order counts as a change only after the..." to "an informal order from the contracting officer counts as a change only if..." | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/t/vendors.js | single-source `short` | "A part or service that you get from only one supplier or..." to "A part or service that comes from only one supplier or one facility." | https://www.gao.gov/products/gao-17-768 | fact fix
site/data/t/vendors.js | single-source `vs` | "(none)" to "CIPS uses single sourcing for choosing one supplier when others exist, and..." | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | fact fix
site/data/t/vendors.js | single-source `match` | "["single source","single-source","sole-source"]" to "["single source","single-source"]" | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | fact fix
site/data/t/vendors.js | firm-fixed-price `more` | "It fits work whose risk is small or can be predicted." to "It fits work whose risk is small or can be predicted. In the FAR overhaul..." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | fact fix (dated addition)
site/data/t/supply.js | demurrage `more` | "The FMC defines them by the asset that is the source of..." to "FMC rules treat the two together as charges for the use of marine terminal..." | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
site/data/t/supply.js | freight-class `more` | "Lower classes usually cost less per pound." to "Lower classes usually cost less per pound. Since July 19, 2025 (NMFC Docket..." | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix (dated addition)
site/data/t/supply.js | bill-of-lading `more` | "Federal rules require for-hire motor carriers to issue one." to "Federal rules require for-hire, non-exempt motor carriers to issue one." | https://www.law.cornell.edu/cfr/text/49/373.101 | fact fix
site/data/t/power.js | two-n `also.0.more` | "2N+1 adds one more spare." to "2N+1, also written 2(N+1), adds a spare module to each set." | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/t/power.js | ats `also.0.more` | "It switches so the two sources never feed the load at..." to "In the common open-transition type, the two sources never feed the load at..." | https://se.com/us/en/faqs/FAQ000219583 | fact fix
site/data/t/power.js | eighty-percent `more` | "It comes from the National Electrical Code." to "It comes from the National Electrical Code (NFPA 70): Article 100 defines a..." | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/t/power.js | generator `test` | "Uptime Institute requires an engine generator even at..." to "Uptime Institute requires on-site power production, usually an engine..." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/t/power.js | sts `test` | "Use it in an answer about single-corded loads in a 2N site." to "Use it in an answer about single-corded loads in a 2N site, and add that..." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/t/power.js | tier `vs` | "Not an availability guarantee; SLAs in contracts set..." to "Not an availability guarantee; SLAs in contracts set commitments. Not the..." | https://tiaonline.org/products/tia-942/ | fact fix
site/data/t/power.js | distributed-redundant `more` | "Loads must be balanced carefully." to "Loads must be balanced carefully. Block redundant usually means the catcher..." | https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/ | fact fix
site/data/t/capacity.js | power-density `also.0.more` | "An Uptime Institute survey found a mean of 8.4 kW per..." to "Uptime Institute's 2026 survey found that the average of each site's most..." | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/t/capacity.js | power-density `more` | "Schneider Electric's older paper called above 8 kW per..." to "Uptime Institute's 2026 survey treats 30 kW per rack as the lower bound of..." | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/t/capacity.js | cross-connect `more` | "Usually billed with a one-time fee and a monthly fee. A..." to "Usually billed with a one-time installation fee and a monthly fee. A strong..." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/t/cooling.js | pue `more` | "Defined by The Green Grid and standardized in ISO/IEC..." to "Defined by The Green Grid and standardized in ISO/IEC 30134-2 (second..." | https://webstore.iec.ch/en/publication/111538 | fact fix
site/data/t/fab.js | cleanroom `more` | "Class 100 means fewer than 100 particles of 0.5..." to "ISO 14644-1 Class 5 allows at most 3,520 particles of 0.5 micrometers or..." | https://www.iso.org/standard/53394.html | fact fix
site/data/t/fab.js | cleanroom `match` | ["cleanroom","clean room","cleanrooms","Class... to ["cleanroom","clean room","cleanrooms","Class 100","bunny suit","ISO Class 5"] | https://www.iso.org/standard/53394.html | rewrite
site/data/t/procurement.js | tco | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | weighted-scorecard | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | three-way-match | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | procure-to-pay | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | ofci | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | liquidated-damages | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | back-charge | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/vendors.js | change-order | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | fob | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | back-schedule | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | ltl | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | accessorial | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | freight-class | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | demurrage | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | hts | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | bill-of-lading | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | long-lead | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | eighty-percent | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | three-phase | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | kw | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | kva | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | power-factor | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | two-n | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | n | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | tier | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/datacenter.js | n-plus-1 | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | pue | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | ashrae-range | imp: (none) to dc-capacity less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | w-class | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | wue | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | cue | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | colo-pricing | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | flat-rate-power | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | metered-power | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | mrc-nrc | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | cross-connect | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | stranded-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | spare-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | idle-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | safety-margin | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | vacancy | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | batna (new) | new term card "BATNA" (more), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | reservation-price (new) | new term card "Walk-away point" (more), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | zopa (new) | new term card "ZOPA" (less), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | addendum (new) | new term card "Addendum" (more), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | retainage (new) | new term card "Retainage" (less), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | performance-bond (new) | new term card "Performance and payment bonds" (less), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | qmsr (new) | new term card "QMSR" (less), explained in dcc-qmsr | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/t/procurement.js | dual-sourcing (new) | new term card "Dual sourcing" (less), explained in dcc-qmsr | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/t/procurement.js | itar (new) | new term card "ITAR" (less), explained in dcc-proc | https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120/subpart-B | added topic
site/data/t/supply.js | mrp (new) | new term card "MRP" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | net-requirement (new) | new term card "Net requirement" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | scheduled-receipt (new) | new term card "Scheduled receipt" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | shortage-report (new) | new term card "Shortage report" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | expediting (new) | new term card "Expediting" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | routing-guide (new) | new term card "Routing guide" (less), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | tender-acceptance (new) | new term card "Tender acceptance" (less), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | freight-audit (new) | new term card "Freight audit" (more), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | rolling-forecast (new) | new term card "Rolling forecast" (more), explained in dcc-forecast | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/t/supply.js | supply-gap (new) | new term card "Supply gap" (more), explained in dcc-forecast | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/t/fab.js | littles-law (new) | new term card "Little's Law" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | critical-ratio (new) | new term card "Critical ratio" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | dispatching-rule (new) | new term card "Dispatching rule" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | queue-time-limit (new) | new term card "Queue-time limit" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | dmaic (new) | new term card "DMAIC" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | control-limits (new) | new term card "Control limits" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | oee (new) | new term card "OEE" (less), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | takt-time (new) | new term card "Takt time" (less), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/{procurement,supply,capacity,cooling,datacenter,vendors,fab}.js | header comment | Fields line now names imp (more, less or skip per role) | (none) | rewrite
site/data/diagrams.js | proc-cycle, label under "Purchase order" | "binding order" to "order to supplier" | https://www.acquisition.gov/far/13.004 | fact fix
site/data/diagrams.js | cooling-pue, caption | "ISO/IEC 30134-2 standardizes it" to "ISO/IEC 30134-2 (revised 2026) standardizes it" | https://webstore.iec.ch/en/publication/111538 | fact fix
site/data/media.js | line 1847, Aligned values link | https://www.aligneddc.com/about/ to https://aligneddc.com/about-aligned/ | https://aligneddc.com/about-aligned/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | opening paragraph | "Only Microsoft and Google publish how they interview." to "... for roles like these. Nebius publishes interview steps for its engineering roles only." | https://nebius.com/careers/interviews/backend | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Target postings, Microsoft row | "listing removed by 2026-10-31" to "live on 2026-12-23: created 2026-11-09, updated 2026-12-04, same pay ranges" | https://apply.careers.microsoft.com/careers/job/1970393557070157 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Hiring stages, last bullet | "Hines, Vantage, Aligned, Legrand, Nebius: no stages" to Hines, Vantage, Aligned, Legrand (Hines not re-checked) + a Nebius bullet (engineers only, all on Zoom, none for logistics) | https://nebius.com/careers/interviews/backend | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Values table, Microsoft row | customer obsession and One Microsoft to the full list of culture traits on the interview tips page, including "diverse and inclusive" | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Power, kW line | single and three phase formulas with ÷ 1,000 and kW = kVA × power factor | https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Power, continuous load line | added NFPA 70 210.20(A) and the EC&M source for the 2026 NEC load calculation change | https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Cooling, PUE line | The Green Grid labeled an industry consortium; ISO/IEC 30134-2 second edition 2026-01-16; industry average 1.52 in 2026 | https://webstore.iec.ch/en/publication/111538 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Supply, demurrage | FMC treats demurrage and detention together; 46 CFR 545.5 and 541.3 | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Sources, Aligned values | https://www.aligneddc.com/about/ to https://aligneddc.com/about-aligned/ | https://aligneddc.com/about-aligned/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Sources | added the sources read on 2026-12-23: Microsoft posting, Nebius interview page, EC&M, IEC webstore, Uptime 2026 survey, 46 CFR 545.5 and 541.3 | (as listed) | fact fix
research/14-datacenter-capacity-procurement-hiring.md | new section "Update 2026-12-23: four job families and new topics" | the split into four families, what candidate reports add (with evidence strength), employer pages read on 2026-12-23, new sections, corrected facts | https://careers.agilent.com/faqs/ | added topic
site/data/subjects.js | new group 'buying' after 'dc' | seven subjects: negotiate, bids, qmsr, mrp, freight, dc-forecast, ie (name, can, read, q; no term ids) | (none) | added topic
site/data/paths.js | job 'dc-capacity' split in place | into 'procure' (Procurement and buying), 'logistics' (Logistics and supply planning), 'ie' (Industrial engineering) and 'dc-capacity' (Data center capacity, match now capacity|ofci|colocation); each with also, about, sure and rounds | notes: supply-family-coverage.md section 4, item 14 | added topic
site/data/paths.js | procure rounds | recruiter (+ tests, Less: recorded video round only in Bechtel reports); team interviews More vendors, negotiate, bids; Less mrp, dc-supply, qmsr, excel; Skip dc-power; Excel test More excel | https://careers.agilent.com/faqs/ | added topic
site/data/paths.js | logistics rounds | team interviews More dc-supply, freight, dc-forecast; Less vendors, reconcile, mrp, dc-capacity; Skip dc-power; Excel test or data set More excel | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/paths.js | ie rounds | online assessment More tests, ie (Micron reports); technical More ie, fab, sql; Less excel, pm-budget; Skip dc-power; manager; final | https://www.micron.com/about/careers/university-recruiting | added topic
site/data/paths.js | dc-capacity rounds | "Microsoft names two to four talks" (a buying employer) to what CoreSite reports for other roles describe; team More dc-capacity, dc-power; case More dc-capacity, excel, dc-power | https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI | rewrite
site/data/paths.js | groups, 'Business and projects' | ['bizops', 'controls', 'pm', 'dc-capacity'] to ['bizops', 'controls', 'pm', 'procure', 'logistics', 'ie', 'dc-capacity'] | (none) | rewrite
site/data/picks.js | whole file | rebuilt by node tools/subject-picks.js (175 subjects, 998 places) | (none) | rewrite
site/roles/dc-capacity.js | topic procurement | tier less to more; 30 to 55 minutes; guides dcc-negotiate, dcc-bids, dcc-qmsr | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic supply | tier less to more; 30 to 55 minutes; guides dcc-mrp, dcc-freight, dcc-forecast | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic analysis | tier less to more; 25 to 50 minutes | notes: supply-family-coverage.md section 2 (Excel test, about 11 reports) | tag change
site/roles/dc-capacity.js | topic capacity | tier more to less (who: "Capacity analysts: More important"); 30 to 40 minutes | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic power | tier more to less (who: "Capacity analysts: More important"); 35 to 40 minutes | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic cooling | tier more to less (who: "Capacity analysts: More important") | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic fab (new to this role) | "Industrial engineering and fab basics", Less (who: "Industrial engineers: More important"), 45 minutes, guide dcc-ie | notes: supply-family-coverage.md section 5, drafts 6 to 8 | added topic
site/roles/dc-capacity.js | tierNotes | more "About 3 hours 25 minutes" to "About 4 hours 35 minutes"; less "About 2 hours 25 minutes" to "About 3 hours 30 minutes", naming what capacity analysts and industrial engineers treat as More | (none) | rewrite
site/roles/dc-capacity.js | name, title, blurb, lead, quizLead, quizPresets | now cover buying, logistics, industrial engineering and capacity; four quiz presets, one per job family | (none) | rewrite
site/roles/dc-capacity.js | plan and skip | study plan reordered (buying, supply and analysis first; capacity, power, cooling and IE second); two Can skip items added | notes: supply-family-coverage.md section 4 | rewrite
site/roles/dc-capacity.js | background: postings table | read on 2026-12-16 and 2026-12-23; new rows TTM, Agilent, M.C. Dean (saved copy, board offline, not linked), Bechtel, Nebius Logistics Planning Specialist ($30 to $40 an hour), Micron industrial engineer | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/roles/dc-capacity.js | background: interview card | Microsoft "publishes the most"; added Agilent, Micron, Nebius bullets; the Excel test seen in about 11 reports (labeled as reports); reports-use bullet reworded | https://careers.agilent.com/faqs/ | fact fix
site/roles/dc-capacity.js | background: reliability card and footer | added "Checked again on 2026-12-23"; footer date 2026-12-23 | (none) | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / A timed Excel test | About 11 candidate reports at other employers to About 11 candidate reports, most of them at other employers (one is a Legrand report) | notes: supply-family-coverage.md section 2 | fact fix
site/roles/dc-capacity.js | topic analysis why, and plan step 3 why | same wording fix: most of the 11 reports, not all, are at other employers | notes: supply-family-coverage.md section 2 | fact fix

### Counts

- Facts checked: 193 claims in procurement-supply-facts.md (178 correct, 10 wrong or outdated, 5 unverifiable), 293 in dc-capacity-facts.md (279 correct, 6 wrong, 3 outdated, 5 unverifiable), and in employer-hiring-facts.md 15 for dcc-interview, 9 for paths.js and 20 for research note 14.
- Facts fixed (lines of kind fact fix above, dated 2026 additions included): 70.
- Topics added (sections, h3s, questions, term cards, subjects, job families and note sections): 59.
- Tags changed on existing items: 137 (guide h3s, quiz questions, term cards and role topics).
- Tags on new items: 57 (h3s of the seven new sections, 15 new questions, 27 new term cards).
- Rewrites: 42. Cuts: 0 (no item was deleted; low-value items were tagged Can skip instead).

### Routing check (StudyMap.findJobs, 2026-12-23)

```
ok   Procurement Buyer                        -> procure
ok   Procurement Buyer - Genomics Materials   -> procure
ok   Procurement Agent 2                      -> procure
ok   Site Procurement Manager                 -> procure
ok   Supply Chain Specialist                  -> procure
ok   Logistics Analyst                        -> logistics
ok   Logistics Planning Specialist            -> logistics
ok   New College Grad - Industrial Engineer   -> ie
ok   Data Center Capacity Analyst             -> dc-capacity
     Supply Planner                           -> logistics
     Demand Planner                           -> logistics
     Materials Planner                        -> logistics
     Warehouse Coordinator                    -> logistics
     Inventory Analyst                        -> logistics
     Buyer/Planner                            -> procure
     Category Manager                         -> procure
     Subcontracts Administrator               -> procure
     Manufacturing Engineer                   -> ie
     Continuous Improvement Engineer          -> ie
     Capacity Planner                         -> dc-capacity
     Supply Chain Analyst                     -> procure
     Transportation Analyst                   -> logistics
     Construction Procurement Manager         -> pm, procure
     Senior Supply Demand Planner             -> logistics
```

Every title the brief named finds its own family first. "Construction Procurement Manager" also finds `pm`, whose pattern has "construction"; `pm` comes first because it is earlier in the list. That pattern belongs to the other editor.

## Appendix C: Behavioral practice changes

Copied from `research_notes/Program and behavioral prep check/applied-behavioral.md`. One line per change: file | item | what changed | source | kind.

What was changed from [behavioral-coverage.md](behavioral-coverage.md) (fixes table, wording points and section 6), [employer-hiring-facts.md](employer-hiring-facts.md) (sections 2a, 2b and 2c, the `behavioral.js` rows) and [supply-family-coverage.md](supply-family-coverage.md) (section 4, item 13). One line per change: file | item id or key | what changed | source | kind.

Before editing, these pages were read again on 2026-12-23 and matched the notes: Amazon's interview loop, phone screening, program manager, BI engineer, assessments, assessment FAQ and Leadership Principles pages; Google's interview tips; Microsoft's interview tips; Capital One's culture and How We Work pages; Legrand's vision and values page; Aligned's about page; Verizon's culture page. Eaton's pages refuse scripts (HTTP 403) and Navy Federal's careers pages load their text by script, so their texts come from the notes, which record a direct read.

| File | Item id or key | What changed | Source | Kind |
|---|---|---|---|---|
| site/data/behavioral.js | byRole.support.how[1] | "mapped to 10 of the principles" to "mapped to all 16 principles" | the file itself: the 36 support prompts reference all 16 `amzn-` values (counted with node) | fact fix |
| site/data/behavioral.js | employers.microsoft.about (dc-capacity, What the employer says) | "Microsoft is the one employer in this family that publishes how it interviews. Its interview tips page" to "Microsoft and Google are the employers in this family that publish how they interview. Microsoft's interview tips page" | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips ; https://www.google.com/about/careers/applications/how-we-hire/ | fact fix |
| site/data/behavioral.js | employers.microsoft.values: microsoft-diverse-inclusive | new value "Diverse and inclusive" with the notes' text, themes team and learn, read 2026-12-23 | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips | fact fix |
| site/data/behavioral.js | employers.capitalone.about (analyst, How solid this is) | "Values from Capital One's careers site." to "Capital One's culture page names Excellence and Do the right thing, with one line on each. The six values under them were read on its How We Work page on 2026-12-16. That page no longer shows them (checked 2026-12-23)."; culture page added to src | https://www.capitalonecareers.com/culture | fact fix |
| site/data/behavioral.js | employers.capitalone.values (all six) | added read 2026-12-16; src stays How We Work, where they were read | https://www.capitalonecareers.com/culture | fact fix |
| site/data/behavioral.js | amzn-ownership.text | 'Never say "that is not my job".' to 'Never say "that's not my job."' | https://atoz.amazon/en-us/discover/leadership-principles | fact fix |
| site/data/behavioral.js | employers.amazon.about (pm, How it evaluates) | "Each loop interviewer asks two or three." to "Each loop interviewer typically asks two or three." | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | fact fix |
| site/data/behavioral.js | employers.amazon.about (pm, How it evaluates) | added "Its interview loop page adds that STAR is one way to structure an answer, not the only way."; loop page added to src | https://atoz.amazon/en-us/jobs/hiring-process/interview-loop | fact fix |
| site/data/behavioral.js | employers.amazon.about (support, Online assessment) | one long sentence split into short ones with the notes' text, facts unchanged; the last sentence (where the 16 principles are on the site) kept; assessment FAQ added to src | https://atoz.amazon/en-us/jobs/hiring-process/assessments ; https://atoz.amazon/en-us/faq/assessment | rewrite |
| site/data/behavioral.js | employers.google.about (pm, How it evaluates) | "allows no AI tools during interviews." to "allows no AI tools and no Google Search during interviews." | https://www.google.com/about/careers/applications/interview-tips/ | fact fix |
| site/workstyles.html | principles note (line 33) | "short summaries in plain words, not Amazon's wording." to "short summaries in plain words. Some keep Amazon's own phrases." | https://atoz.amazon/en-us/discover/leadership-principles | fact fix |
| career-data/interview-prep/story-bank.md | line 1, title | the em dash after "Story Bank" replaced by a colon: "# Story Bank: Master STAR+R Stories" | AGENTS.md, Writing for the owner | rewrite |
| career-data/interview-prep/story-bank.md | line 19, Source line of the format example | the two em dashes replaced by commas: "**Source:** Report #NNN, Company, Role". The line is inside a code fence, and the title is not a story block. career-ops' parser (lib/story-bank.mjs, used by match-star.mjs, story-provenance-check.mjs and negotiation-roi.mjs) gives the same 14 stories with the same content before and after | AGENTS.md, Writing for the owner | rewrite |
| site/data/behavioral.js | prompts.sef-p06 (q and theme) | "something that you took from a first talk to daily use" to "something you took from the first conversation with a user to daily use"; theme "From the first talk to daily use" to "From the first conversation to daily use" | behavioral-coverage.md, smaller wording points | rewrite |
| site/data/behavioral.js | prompts.sef-p03.q | "something that hurt your own side" to "something that cost your own company, such as a sale" | behavioral-coverage.md, smaller wording points | rewrite |
| site/data/behavioral.js | byRole.bi-ae.scoring | "Amazon asks two or three behavioral questions in each of its five interviews." to "Amazon's BI engineer page says the loop has five 55-minute interviews, and each interviewer typically asks two or three behavioral questions." | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer | fact fix |
| site/data/behavioral.js | employers.eaton.values: eaton-attributes (text and src) | "Eaton names these six attributes ... No US page lists named values." to the US page wording (leaders and employees work daily to be ethical, passionate, accountable, efficient, transparent and always learning; Life at Eaton calls learning a leadership attribute); src from the gb/en-gb page to the us/en-us page; name unchanged | https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html | fact fix |
| site/data/behavioral.js | employers.navyfederal.about (analyst, Interview format) | "Unconfirmed: ..." to text N1 of the notes; interview guidance page added to src; read 2026-12-23 | https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs ; https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance | fact fix |
| site/data/behavioral.js | employers.navyfederal.about (analyst, How solid this is) | "Weakest entry ... search-engine snippets ... treat them as unconfirmed" to "Interview details were read directly on Navy Federal's FAQ and interview guidance pages on 2026-12-23. Its About page names three values ..."; src is now the FAQ, interview guidance and About pages | https://www.navyfederal.org/about.html ; https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance | fact fix |
| site/data/behavioral.js | employers.navyfederal.conflicts[0] | "found no formal values list" to "first found no formal values list"; added "Those are company values, so they apply to every role here." | https://www.navyfederal.org/about.html | fact fix |
| site/data/behavioral.js | byRole.analyst.sourcesCard, Navy Federal line | "Not confirmed: ... comes from search snippets of its FAQ page, not a direct read." to "Employer page: Navy Federal's interview guidance page says to expect opinion-based, hypothetical and behavioral questions, suggests the STAR method, and asks candidates not to use AI tools in the interview."; that page added to the card's sources. Same stale claim as the two rows above | https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance | fact fix |
| site/data/behavioral.js | legrand-we-seize-the-future (text, src, read) | "Value as published." to text L1; src our-story to vision-and-values; read 2026-12-23 | https://www.legrand.us/about-us/vision-and-values | fact fix |
| site/data/behavioral.js | legrand-we-seize-the-future.themes | learn, simple to learn | https://www.legrand.us/about-us/vision-and-values | tag change |
| site/data/behavioral.js | legrand-we-move-in-sync (text, src, read) | "Value as published." to text L2; src and read as above | https://www.legrand.us/about-us/vision-and-values | fact fix |
| site/data/behavioral.js | legrand-we-move-in-sync.themes | team to cust, team | https://www.legrand.us/about-us/vision-and-values | tag change |
| site/data/behavioral.js | legrand-we-embrace-inclusion (text, src, read) | "Value as published." to text L3; src and read as above; themes unchanged | https://www.legrand.us/about-us/vision-and-values | fact fix |
| site/data/behavioral.js | legrand-we-are-dependable (text, src, read) | "Value as published." to text L4; src and read as above | https://www.legrand.us/about-us/vision-and-values | fact fix |
| site/data/behavioral.js | legrand-we-are-dependable.themes | own, press, integ to excel, own, integ | https://www.legrand.us/about-us/vision-and-values | tag change |
| site/data/behavioral.js | legrand-we-strive-for-simplicity (text, src, read) | "Value as published." to text L5; src and read as above | https://www.legrand.us/about-us/vision-and-values | fact fix |
| site/data/behavioral.js | legrand-we-strive-for-simplicity.themes | simple, cost to integ, simple | https://www.legrand.us/about-us/vision-and-values | tag change |
| site/data/behavioral.js | verizon-trust, verizon-care, verizon-excellence and choice pm-p12 (src, 4 places) | https://www.verizon.com/about/our-company/our-culture to https://www.verizon.com/about/our-company/who-we-are/our-culture | https://www.verizon.com/about/our-company/who-we-are/our-culture | fact fix |
| site/data/behavioral.js | aligned: seven values and the about note (src, 8 places) | https://www.aligneddc.com/about/ to https://aligneddc.com/about-aligned/ | https://aligneddc.com/about-aligned/ | fact fix |
| site/data/behavioral.js | prompts.all-b01 (all 9 roles) | new prompt on the layoff and the move to a new kind of job, with the five-step frame (tip for the story builder, outline for the technician page, note for the answer runs), look and avoid lists from the notes; More important | https://www.shrm.org/resourcesandtools/hr-topics/organizational-and-employee-development/pages/ask-hr-explaining-a-layoff-caused-by-covid-19.aspx ; https://careers.wgu.edu/blog/2026/01/24/how-to-talk-about-a-layoff-in-job-applications-and-interviews/ ; https://career.du.edu/blog/2025/05/20/how-to-talk-about-a-layoff-in-an-interview-with-examples/ ; https://career.ucf.edu/blog/2024/08/21/how-to-address-concerns-about-a-career-change-during-an-interview/ | added item |
| site/data/behavioral.js | prompts.all-b02 (all 9 roles) | new prompt "Tell me about yourself." with the now, before, next frame, labeled as our frame; More important | https://www.nbcbayarea.com/news/business/money-report/these-are-the-3-most-common-job-interview-questions-how-to-ace-them-according-to-experts/3752376 | added item |
| site/data/behavioral.js | prompts.all-b03 (all 9 roles) | new prompt on a weakness you are working on, labeled as our advice; More important | behavioral-coverage.md section 3, row 9 (the question is common; no source sets a frame) | added item |
| site/data/behavioral.js | prompts.all-b04 (8 roles, not dc-tech) | new prompt on why this employer, with the three-sentence frame; More important. The technician page is left out because dct-b11 already asks why here, with an outline | https://atoz.amazon/en-us/jobs/hiring-process/interview-loop | added item |
| site/data/behavioral.js | prompts.sup-b17 (support) | new prompt on a customer angry about something you did not cause; values Customer Obsession and Earn Trust; Less important | behavioral-coverage.md section 6, item 7 | added item |
| site/data/behavioral.js | prompts.dcc-b23 (dc-capacity) | new prompt on a supplier or carrier that let you down; theme Ownership and follow-through; More important for buyer, purchasing and supplier management roles, Less important for the others | supply-family-coverage.md section 4, item 13, and its pm-vendors row (late suppliers M for buyers and supplier managers) | added item |
| site/data/behavioral.js | prompts.dcc-b24 (dc-capacity) | new prompt on overtime, weekend work and on-call; no theme key, so it shows for every employer; Less important, More important for plant and fab roles and postings that name on-call or weekend work | https://www.glassdoor.sg/Interview/Samsung-Austin-Semiconductor-Interview-E229652-RVW104369307.htm ; https://careers.micron.com/careers/job/45684583 | added item |
| site/data/behavioral.js | prompts.dcc-b25 (dc-capacity) | new prompt on why this industry, what you know about it and your experience in it; no theme key; More important (motivation reports are medium evidence; the experience question has one report) | supply-family-coverage.md section 4, item 13, and its behavioral themes table | added item |
| site/data/behavioral.js | clusters | added career-change, intro and weakness (labels for the new prompts, audit false) | structure for the new prompts | added item |
| site/data/behavioral.js | prefixes | added "all": "all" for the ids of prompts shared by every role | structure for the new prompts | added item |
| site/data/behavioral.js | byRole.all.how | new item "Check your story coverage": the six core kinds, a note that each role page adds its own, and the three short answers; More important | behavioral-coverage.md sections 5 and 6, item 6 | added item |
| site/data/behavioral.js | byRole.support.how | same checklist; role add-on: a trade-off you explained to someone senior | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.devops.how | checklist that adds to the page's five stories: a project you led, influencing a team you do not manage, an unhappy customer or user | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.pm.how | same checklist; add-ons: a missed date and when you told people, a vendor who was not delivering | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.analyst.how | same checklist; add-ons: an analysis that changed a decision, something technical explained to a non-technical person, an error found after you shared your work | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.solutions.can | same checklist; add-ons: a time you told a customer no, why you want a customer-facing role | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.data-ai.how | same checklist; add-on: make the disagreement one about a design | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.dc-capacity.can | same checklist; add-ons: a vendor or contractor problem, a negotiation, an improper request you refused, a safety stop, several urgent requests at once | behavioral-coverage.md, matrix C (procurement and supply chain; data center capacity) | added item |
| site/data/behavioral.js | byRole.dc-tech.how | same checklist; add-ons: a safety stop, a procedure you followed exactly, a handover, several urgent requests at once | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.bi-ae.how | checklist that adds to the page's story bank: a mistake of your own, a deadline or incident under pressure, influencing a team you do not manage, an unhappy customer, two teams with different numbers, a report nobody used | behavioral-coverage.md, matrix C | added item |
| site/data/behavioral.js | byRole.support.how (new third item) | Amazon's own answer guidance: context, task, actions and outcome; STAR as one way; pause and ask if they want more detail; recent examples, nothing confidential; principles assigned to interviewers who share notes; links to the three pages; More important | https://atoz.amazon/en-us/jobs/hiring-process/interview-loop ; https://atoz.amazon/en-us/jobs/hiring-process/phone-screening ; https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | added item |
| site/data/behavioral.js | employers.google.about (pm, How it evaluates) | added "Google suggests stating a result as: accomplished X, as measured by Y, by doing Z."; Less important | https://www.google.com/about/careers/applications/interview-tips/ | added item |

private LP file: 3 lines reworded to match Amazon's guidance

### Not applied

- Fixes 9 and 10 (a second source for google-leadership and for verizon-excellence): a value holds one source URL, and behavioral.html draws one link per value. A second link needs a change to the page script. The Verizon about entry already cites the posting.
- One word target for every role: the notes give no text, and it would change how the checks score saved stories.
- Section 6, item 9 (make p12 shared by every role): all-b01 already covers every role, and new wording on p12 would sit over stories already saved under its old question.
- Section 6, item 10 (Googleyness note): tagged Can skip.
- Section 6, item 6 as a table with a box per question type: that needs a page script change. It is a checklist item in each role's list instead.
- Eaton "Hiring process" about item and role pm for Navy Federal: optional in employer-hiring-facts.md and not requested.
- The Google URL was not added to the Microsoft note's sources: that item's source label ("Microsoft Careers: interview tips") is printed on every one of its links. The Google entry in the same family cites Google's own pages.
- The Microsoft value id is microsoft-diverse-inclusive, as in employer-hiring-facts.md, not microsoft-inclusive.
- Open question, not changed: the Capital One value with id capitalone-do-the-right-thing-responsible is named "Excellence: Responsible". How We Work no longer shows the values, so the right parent value could not be checked.

### Counts

- Facts fixed: 23 lines (the Verizon URL counts once for 4 places and the Aligned URL once for 8 places).
- Items added: 20 (8 prompts, 10 story coverage checklist items, 1 Amazon guidance item, 1 Google formula sentence), plus 3 clusters and 1 prefix key that the new prompts need.
- Tags changed: 4 (Legrand practice themes on 4 values). No existing More important, Less important or Can skip tag was changed; the new items carry their own.
- Rewrites: 5 lines in tracked files, plus 3 lines in the private LP file.

