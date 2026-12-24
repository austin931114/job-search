# 47. Program, supply chain and behavioral question bank: the site now answers 316 of 335 dated role questions, up from 166, 2026-12-23

Reported interview questions from 2024 to 2026 were each matched to the study site and scored, for the program, project and supply chain job family: project manager, implementation project manager, program manager, TPM, project controls engineer, scheduler, Procore administrator, procurement buyer and agent, site procurement manager, supply chain specialist, logistics analyst, logistics planning specialist, industrial engineer and data center capacity roles. A separate bank did the same for behavioral rounds at employers other than Amazon. Four fills then changed the site, and each re-scored the rows it addressed. Two of them later ran more passes: four more TPM design prompts, and freight cost analysis.

**Role questions (dated): 166 Covered, 137 Shallow, 32 Missing before; 306 Covered, 20 Shallow, 9 Missing after the fills; 316, 15 and 4 after the review the same day ([section 9](#9-review-2026-12-23)).** **Behavioral questions (dated, non-Amazon): 78, 38 and 5 before; 100, 18 and 3 after the fills; 109, 10 and 2 after the review.** The most asked role topic is TPM system design (20 dated rows). The most asked behavioral type is "why this company or role" (12). The owner still needs 13 kinds of real story, listed in [Stories still needed](#73-what-needs-the-owner).

**To study, you don't need this note. Open [the start page](../site/index.html)** and choose the job and the round. The full report is [reports/Program and supply question bank.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/Program%20and%20supply%20question%20bank.md).

How the scores work ([coverage-pm-controls][cov-pm], [coverage-behavioral][cov-beh]):
- **Covered**: the site answers the question at the depth asked, meaning the opening question plus the follow-ups the reports show.
- **Shallow**: the topic is on the site, but not the follow-ups or not at the depth asked.
- **Missing**: nothing on the site answers it.
- **Behavioral rows** were scored against the prompts in `site/data/behavioral.js`. Interviewers' follow-ups fall into four kinds: what you did yourself, the result, the lesson, and how others saw it. Covered needs a prompt that prepares at least 3 of the 4.

**What this changes from [research/38](38-program-behavioral-verification-2026-12-23.md).** Note 38 checked facts and worked from the top down. This note counts what interviews asked, row by row, and changes the picture in 3 ways:
1. **The order is different.** Note 38 put timed Excel tests first. Here they have 6 dated rows (about 9 more undated). TPM system design (20), cost forecasts (12), change control (12) and delay recovery (10) lead. Supply chain cases out loud, which note 38 did not list, have 9 dated rows, 8 of them from candidates.
2. **Three items note 38 left unbuilt now exist:** the `program-sense` subject, safety stock when lead time varies too (exercise dcc-c09), and landed cost (a worked block in `dcc-freight`). The `sdlc` subject is still not built. Commissioning, capital projects and implementation also have their own sections now.
3. **The story gap is larger.** Note 38 asked for 6 stories. The behavioral bank shows 13 kinds of story are needed.

## 1. Question counts

### 1.1 Role questions, dated 2024 to 2026

**335 dated rows in 4 banks.** Q66 and Q67 in the procurement bank are omitted rows and are not counted anywhere.

Rows by role group and source type ([pm-tpm][q-pm], [controls-dc][q-ctrl], [pm-implementation][q-impl], [procurement-supply-ie][q-sup]):

| Role group | Candidate report | Candidate report on a vendor site | Vendor list | Recruiter or hiring guide | Other | Total |
|---|---|---|---|---|---|---|
| TPM | 7 | 28 | 54 | 0 | 1 | 90 |
| Program and project manager | 12 | 0 | 28 | 10 | 0 | 50 |
| Implementation | 12 | 0 | 13 | 0 | 0 | 25 |
| Capital projects, owner side | 5 | 0 | 10 | 8 | 0 | 23 |
| Project controls and scheduler | 14 | 0 | 0 | 10 | 0 | 24 |
| Procore administrator | 1 | 0 | 0 | 0 | 0 | 1 |
| Data center (construction, facilities, capacity) | 9 | 0 | 0 | 20 | 0 | 29 |
| Site procurement manager | 6 | 0 | 0 | 0 | 0 | 6 |
| Buyer and procurement agent | 9 | 0 | 9 | 0 | 0 | 18 |
| Supply chain specialist and planner | 43 | 0 | 0 | 0 | 0 | 43 |
| Logistics analyst and planner | 3 | 0 | 11 | 0 | 0 | 14 |
| Industrial engineer | 12 | 0 | 0 | 0 | 0 | 12 |
| **Total** | **133** | **28** | **125** | **48** | **1** | **335** |

- **Employer pages: 0 rows.** Employer pages were read for how the rounds run, not counted as questions.
- **"Candidate report on a vendor site"** means candidate experiences posted on aced.io (formerly Exponent). "Other" is one practitioner blog.
- **By bank:** pm-tpm 106 (3 of them Amazon; 6 dated only as "2 years ago"), controls-dc 54 (24 candidate rows and 30 recruiter-guide rows), pm-implementation 82, procurement-supply-ie 93.

### 1.2 Role questions, undated or older

These were scored but are kept apart:

| Bank | Undated rows | Older rows |
|---|---|---|
| pm-tpm | 65 (undated or older; not split in the bank) | in the 65 |
| controls-dc | 81 (74 candidate rows, 7 vendor rows from a scheduling vendor) | 16 |
| pm-implementation | 73 (50 candidate, 4 mixed, 17 vendor, 2 weak) | in the 73 |
| procurement-supply-ie | 57 (56 candidate, 1 vendor; undated, older or with dates that conflict) | in the 57 |
| **Total** | **276** | **16** |

### 1.3 Behavioral questions, non-Amazon

**121 dated rows**, plus 75 rows of unclear date (2 more are follow-up chains and are not scored), plus 2 older rows ([behavioral-questions][q-beh]).

| Source type | Dated rows |
|---|---|
| Candidate report, aced.io (24 reports) | 95 |
| Candidate report, Glassdoor search snippet | 19 |
| Candidate report, LeetCode search snippet | 2 |
| Vendor list | 5 |
| Recruiter or hiring guide | 0 |
| Employer page | 0 |
| **Total** | **121** |

- **By kind:** 63 past-behavior questions, 30 about-you questions, 20 "how do you" questions, 8 hypotheticals.
- **By role:** 54 TPM and program engineer, 33 program, project and engineering program manager, 11 engineering manager, 10 data science and analyst, 5 engineer, 4 operations manager, 2 sales engineer, 1 product manager, 1 sourcing analyst.
- **By employer:** Google 27, Apple 17, Nvidia 15, Microsoft 13, Meta 10, Anduril 8, Capital One 7, Netflix 7, Intel 6, Stripe 3, Booz Allen 2, Eaton 2, Snowflake 2, Verizon 1, Palantir 1.
- **In the role banks** there are 52 more dated non-Amazon behavioral rows, scored apart by the behavioral check: 21 in pm-tpm that the bank did not already hold, 6 in controls-dc and 25 in procurement-supply-ie ([coverage-behavioral][cov-beh] section 4a).

### 1.4 Targets

| Target | Count | Met? | On what basis |
|---|---|---|---|
| 200 role questions | 335 dated | **Yes, only counting vendor lists and guides** | 161 dated rows are from candidates (133 direct, 28 on aced.io). Without the 125 vendor rows and 48 guide rows the count is 161, short of 200 |
| 100 behavioral questions | 121 dated | **Yes** | 116 without the vendor rows. Counting only past-behavior and about-you questions, the count is 93. With the 52 dated role-bank rows, it is 173 |

## 2. Covered, Shallow and Missing, before and after

**How "after" was computed.** Each row starts from its score in the coverage note. Then the re-score tables in `applied-pm-rounds.md` (both passes), `applied-supply.md` (all three requests), `applied-pm.md` and `applied-behavioral.md` (second pass) replace that score for the rows they list. The counts were recomputed by script after the later passes, not edited by hand. A row that no log lists keeps its before score. Behavioral rows inside the role banks keep their score unless `applied-behavioral.md` re-scored them.

**Where two logs disagree, the later or more specific one wins.** Six rows differed:
- **Rows 5, 26, 27 and 81** (TPM design prompts): the first rounds pass left them Shallow, and its second pass scored them Covered. The second pass stands; it says its lines replace the first ones.
- **R02** (a data center build question): `applied-supply.md` left it Shallow and `applied-pm.md` scored it Covered. The `applied-pm.md` score stands, because that pass came later, took the rows the supply pass left open, and owns the section that answers it (`pm-dcbuild`).
- **Q17** (adapting to a changed task): `applied-supply.md` left it Shallow and the behavioral second pass scored it Covered. The behavioral score stands, because that pass read the supply log's open rows and owns the behavioral page.

13 more rows were re-scored in two logs with the same result: 84, 97, R11, R19, R24, P72, P80, Q3, Q53, Q62, Q78, Q83, U19. One small mismatch: `applied-pm-rounds.md` gives row 6's old score as Shallow, but the coverage note has it Covered. It ends Covered either way.

C/S/M below means Covered, Shallow, Missing.

### 2.1 By bank

| Bank | Dated rows | Before C/S/M | After C/S/M | Undated rows | Undated before | Undated after |
|---|---|---|---|---|---|---|
| pm-tpm | 106 | 61 / 39 / 6 | 99 / 3 / 4 | 65 | 42 / 17 / 6 | 54 / 10 / 1 |
| controls-dc | 54 | 29 / 20 / 5 | 53 / 0 / 1 | 81 | 51 / 28 / 2 | 77 / 3 / 1 |
| pm-implementation | 82 | 39 / 36 / 7 | 65 / 14 / 3 | 73 | 41 / 26 / 6 | 43 / 25 / 5 |
| procurement-supply-ie | 93 | 37 / 42 / 14 | 89 / 3 / 1 | 57 | 22 / 25 / 10 | 44 / 10 / 3 |
| **All role banks** | **335** | **166 / 137 / 32** | **306 / 20 / 9** | **276** | **156 / 96 / 24** | **218 / 48 / 10** |
| Behavioral | 121 | 78 / 38 / 5 | 100 / 18 / 3 | 75 | 65 / 9 / 1 | not re-scored |

- **After the review ([section 9](#9-review-2026-12-23)):** dated pm-tpm 103 / 0 / 3, controls-dc 54 / 0 / 0, pm-implementation 70 / 12 / 0, procurement-supply-ie 89 / 3 / 1; all role banks 316 / 15 / 4, 94% Covered (pm-tpm 97%, controls-dc 100%, pm-implementation 85%, procurement-supply-ie 96%). Undated 221 / 46 / 9. Behavioral 109 / 10 / 2. All dated rows together 425 / 25 / 6. The table above and the other figures in this section, 2.2 and 2.3 are the fills' figures.
- **Older controls rows (16):** 13 / 2 / 1 before, 15 / 0 / 1 after.
- **Share Covered, dated role rows:** 50% before, 91% after. pm-tpm 58% to 93%; controls-dc 54% to 98%; pm-implementation 48% to 79%; procurement-supply-ie 40% to 96%.
- **Rows moved up, dated:** 140 in all. pm-tpm 38 (36 from Shallow, 2 from Missing); controls-dc 24 (20 and 4); pm-implementation 26 (22 and 4); procurement-supply-ie 52 (39 and 13).
- **All dated rows, role and behavioral together (456):** 244 / 175 / 37 before, 406 / 38 / 12 after.
- **Behavioral "after".** `applied-behavioral.md` re-scored question types, not rows: its ten most frequent types are all now Covered. That verdict was applied to each of the 66 rows of those types (44 / 20 / 2 before, 66 / 0 / 0 after). The other 55 rows keep their scores (34 / 18 / 3). New prompts for strengths, ethics and AI use answer 12 of those 55, but they were not re-scored, so the true count is likely higher. The review re-scored those 12, and all are now Covered (section 9).

### 2.2 By source type, dated role rows

| Source type | Rows | Before C/S/M | After C/S/M |
|---|---|---|---|
| Candidate report | 133 | 70 / 49 / 14 | 121 / 7 / 5 |
| Candidate report on a vendor site | 28 | 17 / 9 / 2 | 27 / 0 / 1 |
| Vendor list | 125 | 63 / 51 / 11 | 114 / 8 / 3 |
| Recruiter or hiring guide | 48 | 16 / 27 / 5 | 43 / 5 / 0 |
| Other | 1 | 0 / 1 / 0 | 1 / 0 / 0 |

Candidate and vendor rows are now covered about equally: 148 of 161 candidate rows (92%) and 114 of 125 vendor rows (91%), and after the review 153 of 161 (95%) and 118 of 125 (94%). Before the freight and design passes, vendor rows trailed at 82%.

### 2.3 By role group, dated role rows

| Role group | Rows | Before C/S/M | After C/S/M |
|---|---|---|---|
| TPM | 90 | 51 / 33 / 6 | 84 / 2 / 4 |
| Program and project manager | 50 | 25 / 23 / 2 | 44 / 5 / 1 |
| Implementation | 25 | 15 / 8 / 2 | 18 / 5 / 2 |
| Capital projects, owner side | 23 | 9 / 11 / 3 | 18 / 5 / 0 |
| Project controls and scheduler | 24 | 14 / 10 / 0 | 24 / 0 / 0 |
| Procore administrator | 1 | 1 / 0 / 0 | 1 / 0 / 0 |
| Data center | 29 | 14 / 10 / 5 | 28 / 0 / 1 |
| Site procurement manager | 6 | 4 / 2 / 0 | 6 / 0 / 0 |
| Buyer and procurement agent | 18 | 8 / 4 / 6 | 17 / 0 / 1 |
| Supply chain specialist and planner | 43 | 18 / 21 / 4 | 41 / 2 / 0 |
| Logistics analyst and planner | 14 | 2 / 9 / 3 | 14 / 0 / 0 |
| Industrial engineer | 12 | 5 / 6 / 1 | 11 / 1 / 0 |

Logistics, the weakest group before the freight pass (2 of 14 Covered), is now fully Covered. The weakest groups now are implementation (18 of 25, 72%) and capital projects (18 of 23, 78%).

## 3. The 15 most asked topics

Dated rows across the 4 role banks. Behavioral and screening rows are left out here (88 of them) and counted in section 4. "Candidate" is how many of the rows are candidate reports.

| Rank | Topic | Dated rows | Candidate | Before C/S/M | After C/S/M | Site item that answers it now |
|---|---|---|---|---|---|---|
| 1 | TPM system design | 20 | 5 | 4 / 15 / 1 | 20 / 0 / 0 | Section `pm-sysdesign`, now nine worked prompts (subject `pm-sysdesign`), with the design guide |
| 2 | Budgets, cost forecasts, cash flow, billing | 12 | 2 | 3 / 9 / 0 | 12 / 0 / 0 | `pm-forecast` (subject `pm-forecast`); the `pm-cost` block on when the money changes; exercise pm-c01 |
| 3 | Scope change, change orders, change control | 12 | 0 | 9 / 3 / 0 | 11 / 1 / 0 | `pm-risk` "Change control"; `pm-changes` "Reviewing a change order" (subject `changes`) |
| 4 | Delay, slip and recovery | 10 | 0 | 7 / 3 / 0 | 10 / 0 / 0 | `pm-delay` (subject `delay`) |
| 5 | Supply chain cases out loud | 9 | 8 | 0 / 7 / 2 | 9 / 0 / 0 | `dcc-case` (subject `sc-case`) |
| 6 | Stakeholders, clients and influence | 9 | 4 | 7 / 2 / 0 | 9 / 0 / 0 | `pm-stakeholders` (subject `pm-people`); `pm-hiring` "Case and panel rounds" |
| 7 | Capital projects, owner side | 8 | 2 | 1 / 4 / 3 | 6 / 2 / 0 | `pm-capital` (subject `pm-capital`) |
| 8 | Go-live, testing, cutover and launch | 8 | 1 | 3 / 5 / 0 | 8 / 0 / 0 | `pm-implement` (subject `pm-implement`); `design#golive`, `design#migrate` |
| 9 | Commissioning and turnover | 8 | 0 | 0 / 4 / 4 | 8 / 0 / 0 | `pm-commissioning` (subject `pm-commissioning`) |
| 10 | Freight and logistics analysis | 8 | 0 | 1 / 7 / 0 | 8 / 0 / 0 | `dcc-freight` (subject `freight`), deepened: spend analysis, modes, rates, quote comparison, late deliveries, invoice matching, routing guide, landed cost, expediting, 3PL |
| 11 | Critical path, float, baselines, schedule health | 7 | 5 | 7 / 0 / 0 | 7 / 0 / 0 | `pm-planning` (subject `plan`); `pm-p6` |
| 12 | Data center power, cooling and capacity | 7 | 4 | 4 / 3 / 0 | 7 / 0 / 0 | `dcc-power` "What each part does when the utility fails"; `dcc-cooling` refrigeration block; `pm-dcbuild` (subjects `dc-power`, `dc-build`) |
| 13 | P6 and scheduling tools | 7 | 2 | 1 / 6 / 0 | 6 / 1 / 0 | `pm-p6` (subject `p6`) |
| 14 | Delivery methods and life cycle | 7 | 2 | 2 / 5 / 0 | 7 / 0 / 0 | `pm-delivery` (subject `pm-agile`) |
| 15 | Status reports and bad news | 7 | 1 | 5 / 2 / 0 | 7 / 0 / 0 | `pm-stakeholders`; exercise pm-w01 (subject `pm-people`) |

Next in line (dated rows): building a schedule and estimating 7, MRP and planning KPIs 6, Excel, SQL and tests 6, technical basics for TPM 6, discovery and onboarding 6, risk and compliance 6, procurement basics 6, implementation configuration 6, your buying in numbers 5, demand forecasting 5, safety stock 4, prioritization 4, earned value 3, industrial engineering 3, program sense 3.

**Undated rows change some counts.** Counting them would add about 9 rows to P6, 7 to earned value (4 of them from a scheduling vendor), about 9 to Excel and tests, and 6 practical tests (a mock schedule or a timed task). All of those undated rows are now Covered but one practical test.

**Report counts in the banks' own roll-ups** (distinct reports, all dates): TPM system design 19; in controls-dc, behavioral 13, cost forecasts 11, P6 10, earned value 8, data center electrical 7, practical tests 7; in pm-implementation, scope 7, schedule 7, budget 6, configuration 6; in procurement-supply-ie (dated candidate reports), cases 7, schedule and availability 5, Excel 4, capacity and bottlenecks 2 once the omitted row is removed, safety stock 2 (3 more undated).

## 4. The 10 most asked behavioral question types

Dated, non-Amazon rows. Story labels are the theme tags in `career-data/interview-prep/story-bank.md`. Every type is Covered after the work ([applied-behavioral][app-beh]).

| Rank | Question type | Rows | Before C/S/M | After | Prompt that answers it | Story that fits, or story still needed |
|---|---|---|---|---|---|---|
| 1 | Why this company or role | 12 | 7 / 5 / 0 | Covered | all-b04 (3 follow-ups); all-b05 for "why this kind of job" | A prepared answer; proof from [Leadership] or [Capacity]. Still worth finding: a real moment when planning or coordinating was the part liked best |
| 2 | Complex or proudest project, end to end | 11 | 8 / 3 / 0 | Covered | all-b06 (all 9 roles) | [Leadership], with figures from other stories; add scope, risk, measures, a trade-off and one change |
| 3 | Conflict with a coworker or team | 8 | 5 / 3 / 0 | Covered | all-b07; pm-s13 for senior leaders | None fits. Needed story 1 |
| 4 | Mistake or failure | 6 | 5 / 1 / 0 | Covered | pm-s09, and the same follow-ups on dcc-b04, ana-b02, p03, cc-02, dct-b02, sef-p05 | [Data Accuracy] only if the cause was the owner's own; otherwise needed story 3 |
| 5 | Obstacle or hard problem | 6 | 6 / 0 / 0 | Covered | dcc-b16 (now also pm); ae-p05 | [Data Accuracy]; add the first wrong idea about the cause |
| 6 | Leading people | 5 | 0 / 3 / 2 | Covered | all-b08; pm-s15, pm-s16 | [Leadership] with a real coaching moment; otherwise needed story 8 |
| 7 | A change you led | 5 | 4 / 1 / 0 | Covered | pm-s08; dcc-b21 | [Automation] or [Efficiency]; add how people adopted it. Resistance needs story 9 |
| 8 | Teamwork and collaboration | 5 | 3 / 2 / 0 | Covered | all-b09 | [Community] |
| 9 | Difficult stakeholder | 4 | 4 / 0 / 0 (Shallow for a pm reader) | Covered | p05 (now pm and dc-capacity, 3 follow-ups); dcc-b14 | None fits. Needed story 5 |
| 10 | Competing priorities | 4 | 2 / 2 / 0 | Covered | all-b10; dcc-b15 (now pm) | None fits. Needed story 6 |

Also at 4 dated rows each: why leaving (4 / 0 / 0, all-b01), strengths and self-assessment (0 / 4 / 0; new all-b11, pm-s18 and pm-s19), ethics hypotheticals (1 / 2 / 1; new all-b12) and AI use (2 / 2 / 0; new all-b13). The review re-scored these three types: each is now 4 / 0 / 0 (section 9).

**Reach before the work.** Scores use the best prompt anywhere on the site, but a prompt reaches only its roles. A reader on the program manager sheet had no prompt for 26 of the 121 dated rows ([coverage-behavioral][cov-beh] section 4a). The fill tagged 17 prompts and the Amazon employer for more roles, and the second pass added roles to sef-p07 and pm-s15.

## 5. What was added to the site

### 5.1 Totals

| Item | Count | One line |
|---|---|---|
| New guide sections | 9 | 7 in the new `site/data/guide/pm-rounds.js`, 2 in `dc-capacity.js` |
| New subjects | 9 | `pm-sysdesign`, `pm-forecast`, `pm-commissioning`, `pm-techbasics`, `program-sense`, `pm-implement`, `pm-capital`, `sc-case`, `demand` |
| Subjects changed | 10 | `p6`, `changes`, `delay`, `dc-build` (quiz lists); `ie`, `negotiate`, `mrp`, `dc-supply`, `vendors` (quiz items or exercises); `freight` (12 quiz items, 16 in all now). The new `pm-sysdesign` subject later gained six design guide links |
| Existing sections deepened | 25 | 14 in `pm.js` (most in `pm-p6`, `pm-dcbuild`, `pm-planning`, `pm-delivery`), 11 in `dc-capacity.js` (with `dcc-freight`); `dcc-forecast` also got a link |
| Follow-up chains | 78 | 28 in `pm.js`, 17 in `pm-rounds.js`, 33 in `dc-capacity.js`. Each is the opening question, then the follow-ups in the order reports give them. The four later design prompts also each have a follow-ups block |
| Quiz items | 83 | 23 for the program guide, 11 for the rounds, 49 for supply and capacity (12 of them on freight) |
| Exercises | 5 | pm-c01 (a cost sheet), dcc-c09, dcc-c10, dcc-c11 (calculations), dcc-m06 (a choice exercise with an exhibit) |
| Behavioral prompts | 21 | all-b05 to all-b15 (shared), pm-s13 to pm-s21, dcc-b26 |
| Prompts with follow-ups | 45 | the 21 new and 24 existing ones. The file had none before |
| Study sheet placements | 19 | 11 for the rounds, 4 for the program guide, 4 for supply |
| Worked design prompts | 9 | `pm-sysdesign` went from five to nine: an election ad filter with a model and reviewers, an ad exchange, live streaming, and an app store with its database choice. Each has follow-ups and a "Ship it as a TPM" block |

### 5.2 By file

| File | What was added |
|---|---|
| `site/data/guide/pm.js` ([applied-pm][app-pm]) | 42 headed blocks (15 More important, 27 Less important), 28 chains (27 More, 1 Less), 15 added paragraphs, 9 check questions, 2 key terms (look-ahead, PPC), 4 tag changes, 45 sources and 4 source notes updated. A hands-on P6 practice block with expected results (no labs file). The file grew from 186,290 to 293,788 bytes |
| `site/data/guide/pm-rounds.js` ([applied-pm-rounds][app-rounds]) | New file, registered in `files.js`. 7 sections, orders 16 to 22: `pm-sysdesign` (TPM system design), `pm-forecast` (cost forecasting), `pm-commissioning` (commissioning and turnover), `pm-techbasics` (technical basics for TPM), `pm-sense` (plan a program from a vague brief), `pm-implement` (implementation and go-live), `pm-capital` (capital projects, owner side). 17 chains; 82 blocks tagged More, 21 Less. A second pass added prompts 6 to 9 to `pm-sysdesign` (13 blocks, all Less important because each prompt was reported once), with a table of which store holds what, 11 key terms, 4 check questions and 8 sources, each opened. The file now has 82 More and 34 Less blocks |
| `site/data/guide/dc-capacity.js` ([applied-supply][app-sup]) | 2 sections: `dcc-case` (supply chain cases out loud) and `dcc-demand` (demand forecasting and S&OP). 10 deepened: `dcc-ie`, `dcc-analysis`, `dcc-supply`, `dcc-mrp`, `dcc-negotiate`, `dcc-interview`, `dcc-proc`, `dcc-power`, `dcc-cooling`, `dcc-capacity`, and later `dcc-freight`. 74 tagged blocks with 33 chains across the three requests, as the log counts them. The second request added a buyer ethics block (Less) in `dcc-proc`, and Amazon loop blocks and a chain (More) with an Amazon row in `dcc-interview`. The third request deepened `dcc-freight` with 18 blocks: 8 More important blocks, each with its chain (spend analysis, modes, what drives a rate, comparing quotes, late deliveries, matching invoices, routing guides, landed cost), and 2 Less important ones (expediting, 3PL renewal), plus 13 sources and 4 recall checks. The section now says 80 minutes. The file has 16 sections |
| `site/data/q/*.js` | Program: planning 9, risk 3, stakeholders 3, delivery 5, vendors 3. Rounds: cost 7, data center 4. Supply: procurement 5, supply 27 (su-20 to su-46, 12 of them on freight), capacity 3, power 3, cooling 3, fab and industrial engineering 8 (29 More, 20 Less). In the rounds and supply items, every wrong option has a reason and no right option is the longest |
| `site/data/behavioral.js` ([applied-behavioral][app-beh]) | 5 clusters (conflict, leading a team, strengths, ethics, AI use). 21 new prompts (12 More, 9 Less), each with a tip, what to look for, what to avoid, a model answer, why it is asked, and follow-ups. 24 existing prompts got follow-ups. The file holds 162 prompts (136 before; 5 came from another session); 53 reach pm and 49 reach dc-capacity |
| The `follow` field and its display | A prompt may now carry `follow`, a list of follow-up questions from the reports. `site/behavioral.html` draws it with `followList(p)` as a closed "Follow-ups to expect (n)" list in three places: the answer builder, the draft view and the review after a timed run. The reader opens it when ready for the next questions |
| `site/data/paths.js` (study sheets) | Rounds: `pm-forecast` More on the controls technical round; `pm-sysdesign` and `program-sense` More on the pm technical round for TPM jobs; `pm-commissioning` Less on the controls, pm and dc-capacity technical rounds; `pm-techbasics` and `pm-forecast` Less on the pm technical round; `pm-implement` Less on the pm skills round and the implementation technical round; `pm-capital` Less on the pm skills round. Program guide: `changes` and `onboarding` Less on the pm skills round, `p6` and `delay` Less on the pm technical round. Supply: `sc-case` Less on the procure and ie technical rounds; `demand` and `sc-case` More on the logistics technical round |
| `site/roles/dc-capacity.js` | `dcc-demand` and `dcc-case` placed in the supply topic after `dcc-forecast`, with Demand and Cases links on the supply step |
| `career-data/interview-prep/story-bank.md` | A new section, "Stories still needed (2026-12-23)": the 13 kinds of real event in [7.3](#73-what-needs-the-owner). It sits before the stories so the story provenance check still passes. No story was drafted |

### 5.3 Checks the logs report

Each fill ran `node tools/subject-picks.js`, `node check-data.js` and `node tests/serve-test.js` (42 passed, 0 failed every time). `check-data.js` reported problems each time, all in files other sessions were still writing, none in this work. The program and rounds passes opened their pages in a browser with a scratch answer log, and the supply passes checked their sections at tablet width (768 px). No console errors were reported. After the later passes, `subject-picks.js` wrote 225 subjects, `check-data.js` reported 30 and 31 problems, none from these passes, and `serve-test.js` again passed 42 of 42. `behavioral.js` has no en dash or em dash.

### 5.4 Fact and arithmetic review

[review-new-content.md][review] checked the new material after the fills:
- **Read:** all 71 quiz items, the 5 exercises, the 70 chains, the new check questions (9 in `pm.js`, 21 in `pm-rounds.js`, about 30 of the 66 recall checks in `dc-capacity.js`), and the 20 new prompts with the 23 deepened follow-up lists. About 300 calculations were worked out again in Node.
- **Fixed by the review: 12 items.** The Risk Management Framework steps (Prepare was missing; Rev. 2 has seven steps). Who must give an informal change order (the contracting officer). Two texts that disagreed on correcting overbilling. The order of commissioning tests, in two places. Closed-transition transfer switch wording, in three places (it needs both sources live, so it applies on the return to utility). One z value. The arithmetic of one quiz option (fab-13). Which employers publish how they interview. The source of a question named in the pm-s15 tip.
- **Fixed after the review by the coordinating session: 4 items.** The `pm-forecast` EAC example, its chain and its "Say it in 60 seconds" answer compared a bottom-up figure that included pending change work with earned value forecasts that left it out; all three now compare the same scope, and the answer explains or raises a bottom-up number below the CPI forecast. A worked example in `pm-changes` (an older block, not added today) now shows the CPI that gives its result.
- **Fixed from another session's fact review: 2 facts, in 6 places.** First, GAO swaps only the known and unknown labels for management reserve and contingency: its management reserve also sits outside the baseline and is for known unknowns within the contract, while its contingency is government money for unknown unknowns (GAO-20-195G). Corrected in the `pm-cost` reserves line and check answer, and in the `pm-forecast` contingency note. Second, scheduling software, not GAO, marks activities with zero or negative total float as critical; GAO warns that with date constraints they can outnumber the activities that drive the finish, and prefers the longest path (GAO-16-89G, Best Practice 6). Corrected in the `pm-p6` critical path paragraph, the critical path term card in `site/data/t/planning.js`, research/38 and the construction note in [`research_notes/Industry knowledge for interviews/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Industry%20knowledge%20for%20interviews).
- **Listed, not changed: 6 items.** A Microsoft Project default that its source page does not state; claims from a GitLab page that could not be read; a judgment call on an OSHA example; Microsoft Purview data governance, which Microsoft is retiring (maintenance mode until 12 November 2027) and which `pm-techbasics` still names; "invoice" where the FAR clause says "voucher"; and one quiz item's source that was not opened. The review of 2026-12-23 settled all six (section 9): Microsoft's "Critical fields" page states the 0-day default; the GitLab page was read and one line corrected; the OSHA points were checked against the standards and an interpretation letter, and corrected; the Purview notice was read (updated 8 December 2026) and the text stands; "voucher" now follows FAR 52.232-5; and pr-22 now cites the ISM ethics guide.
- **Not reviewed:** the later design prompts and the freight pass came after the review; their logs say each number was recomputed and each source opened. The review of 2026-12-23 (section 9) checked both.
- **Its checks:** `subject-picks.js` wrote 216 subjects; `check-data.js` reported 60 problems, none in the reviewed files; `serve-test.js` passed 42 of 42.

## 6. Tag changes by frequency, and the rule for Can skip

**4 existing blocks moved from Less important to More important**, all in `pm.js` and all by frequency: "Checking a schedule's health" (`pm-p6`), "Measuring EV honestly" (`pm-cost`), "Cash flow, billing and retainage" (`pm-changes`), and "Measure the impact: a time impact analysis" (`pm-delay`).

Tags on new items:

| Where | More important | Less important | Can skip |
|---|---|---|---|
| `pm.js` blocks and chains | 42 | 28 | 0 |
| `pm-rounds.js` blocks and chains, first pass | 82 | 21 | 0 |
| `pm-rounds.js`, design prompts 6 to 9 | 0 | 13 | 0 |
| `dc-capacity.js`, first pass | 46 | 7 | 0 |
| `dc-capacity.js`, second request | Amazon loop blocks | buyer ethics | 0 |
| `dc-capacity.js`, freight | 16 (8 blocks, 8 chains) | 2 | 0 |
| Supply quiz items | 29 | 20 | 0 |
| Behavioral prompts | 12 | 9 | 0 |

These are the fills' tags. The review retagged the items in 20 of the 21 rows marked Tag wrong in its [findings](<../research_notes/Program and supply question bank review/findings.md>), and gave the 21st, the fab blocks, a note on the industrial engineer sheet instead; after it, the freight pass's new items are 15 More important (8 blocks, 7 chains) and 4 Less important.

**The rule the gap lists followed** (the notes apply it case by case; they do not state it in one place):
- **More important:** several dated reports, or a follow-up chain that recurs. Examples: TPM system design (16 reports), cost forecasting (11 reports).
- **Less important:** 1 or 2 dated reports, vendor lists only with a saved posting that names the topic, or a topic that matters first for one kind of job. Examples: "First, if the job is a data center build program"; design prompts 6 to 9, each reported once.
- **Tags by role inside one section:** freight comes only from vendor lists, but logistics analyst postings center on it, so `dcc-freight` says More important for logistics analysts and Less important for the other roles in the family. (The fill also named planners; the review moved them to Less important and points them to the late delivery and mode blocks, which hold what the planning posting asks for: root causes of late arrivals, and lead times by lane and mode.)
- **Can skip:** no dated candidate report, at most one undated or vendor item, no saved posting naming it, or not needed by this owner. Examples: English level for a fluent speaker (Q12); Little's Law with WIP caps and simulation; exchange rate risk; whether to sell or hold excess stock; switching programs and deciding alone (vendor rows only, G17).

**No new item was tagged Can skip.** The Can skip topics were left unbuilt. One exception was raised a step: the gap list suggested Can skip for Bernoulli under a raised floor, but a candidate report asked it, so the supply pass added it as Less important. The Can skip tags set in note 38 are unchanged.

## 7. Open items

### 7.1 Dated rows still Shallow or Missing (19 after the review)

The fills left 29. The review of 2026-12-23 (section 9) closed 10 of them: rows 80 and 54 with new Less important blocks in `pm-sense` (a break-even case redone aloud when an input changes, and keeping pace and morale after a launch), and rows 103, 59, C82, P13, P21, P34, P41 and P42, re-scored against the prompts that now target them. None of the 19 left comes from an employer in the tracker (`career-data/data/applications.md`, checked 2026-12-23).

| Bank | Row | Topic | Score | Why still open |
|---|---|---|---|---|
| pm-tpm | 15, 30 | Product sense | Missing | Less important, Google and Meta TPM only. Not built; the new program sense section is a different round |
| pm-tpm | 40 | Behavioral: switching programs | Missing | Can skip, vendor only; the prompt was not written |
| pm-implementation | P12 | Behavioral: a written fit essay of about 500 words | Shallow | Re-scored by the review and still Shallow: pm-s18 gives the parts, but there is no practice in writing the essay |
| pm-implementation | P40, P75, P80 | Behavioral | Shallow | No prompt was written |
| pm-implementation | P35 | Smartsheet and Jira in practice | Shallow | No tool practice |
| pm-implementation | P48, P49, P50, P55 | XML; Workday integration tools; HR and payroll setup with a parallel payroll run; fit-gap analysis | Shallow | Vendor lists. Not built |
| pm-implementation | P64 | A practice case | Shallow | Not built |
| pm-implementation | P81, P82 | Reading a contract for risk; notice to cure and backcharges | Shallow | Recruiting firm probes. Not built |
| procurement-supply-ie | Q23 | Supply chain automation | Shallow | Warehouse and planning system automation not mentioned |
| procurement-supply-ie | Q56 | SQL on orders, shipments and stock | Shallow | SQL practice exists, but none on supply data |
| procurement-supply-ie | Q69 | Manufacturing processes | Shallow | Fab basics at outline level only. The review added a note to the industrial engineer sheet on which fab blocks to read as More important |
| procurement-supply-ie | Q12 | English level | Missing | Can skip for a fluent speaker |

Grouped, after the review: **5 behavioral rows** (40, P12, P40, P75, P80), **5 vendor-list rows** on project tools and HR system work, **2 TPM rows** on product sense, and **7 single items**. After the fills, before the review, there were 13 behavioral rows and 4 TPM rows. The later passes closed 11 rows: the four design prompts (5, 26, 27, 81) and seven freight rows (Q81, Q85, Q86, Q87, Q89, Q90, Q95); Q88, already Covered, was deepened.

### 7.2 Undated rows still open, worth knowing

- U51: a critical shipment held in customs or damaged. The 3PL block now gives the freight claim rule. The review added the customs half (a Less important block in `dcc-freight`) and re-scored U51 Covered.
- U10: FOB and CIF from the seller's side. Left because no ICC page with the rule text was opened and checked.
- U01, U02, U11, U15, U18: undated TPM design prompts. The review re-scored them against the nine worked prompts: U11 (Instagram) is now Covered; U01, U02, U15 and U18 stay Shallow.
- C51 (a 1.5-hour mock test), C57 and R36 (Shallow). C83 (behavioral) was Missing; the review re-scored it Covered against pm-s15.

### 7.3 What needs the owner

**Stories still needed, in the story bank's order.** Each is a real event that only the owner can supply. None was drafted.
1. A conflict with a coworker or another team, and how it ended.
2. A disagreement with a manager or lead: said with evidence, then supported. Best of all, one the owner lost. This is also the weakest Leadership Principle in the owner's practice runs (Have Backbone; Disagree and Commit).
3. A mistake of the owner's own that affected other people: what it cost, and what changed.
4. A date or commitment about to be missed: when people were told, and what was offered.
5. A stakeholder or customer who was unhappy or hard to work with.
6. Several projects or requests competing, and how one was chosen.
7. Acting under pressure before all the facts were in: an incident, a launch or a deadline.
8. A person on the team who was stuck or behind, and what the owner did.
9. People the owner did not manage who resisted a change or doubted the owner's expertise.
10. A goal or requirement that changed halfway: what was kept and what was thrown away.
11. Hard feedback given, and feedback received that the owner disagreed with at first.
12. For procurement and supply roles: a negotiation, and a vendor or service that let the owner down.
13. For the data center technician role: a time the owner followed a procedure or stopped work for safety.

**Existing stories to deepen first:**
- [Data Accuracy]: how the cause was found, and the first wrong idea about it.
- [Efficiency]: how the real need was learned, and how the result was measured.
- [Leadership]: a situation, a result and one coaching moment.

**Facts to have ready:** measures of performance in the last role, real scale in the owner's own units, and a plain statement on revenue ownership or government contract work.

### 7.4 Evidence limits

- **Sites that refused reads:** Glassdoor (every mirror), Indeed, AmbitionBox, NodeFlair, Medium, Fishbowl, 1point3acres, startup.jobs, Wall Street Oasis and LeetCode returned 403. Dataford, CleverPrep, Jointaro and Interview Query returned 429. The search tool refuses reddit.com. No browser workaround was used.
- **Snippet-only rows.** Glassdoor rows are paraphrases of search snippets, so they seldom show follow-ups. Prepfully gives relative dates and pools entries.
- **Vendor-heavy banks.** pm-tpm: 60 of 106 dated rows are vendor lists. pm-implementation: 63 of 82 are vendor lists or guides. controls-dc has only 24 dated candidate rows. In procurement-supply-ie, 30 dates are "likely", not pinned.
- **One site behind most behavioral rows.** 95 of the 121 dated behavioral rows come from aced.io, mostly big technology TPM loops. Only 1 row is from a sourcing role.
- **Employers with no report found:** Alarm.com, Tevora, Hilton capital projects, Vultr, Eaton (program roles), MeridianLink, Fieldguide, ECRS, Keeper Security, TTM (buyer), Agilent (buyer), M.C. Dean (procurement agent), Microsoft (site procurement manager), MWAA, Nebius (logistics planning), Leidos, General Dynamics and Lockheed Martin (procurement), TSMC Arizona and Samsung Austin (industrial engineer), Expeditors, Holder, Vantage, CoreSite (behavioral), and county governments.
- **Depth evidence.** The depth standard rests on 31 saved postings. They cluster (5 from M.C. Dean, 3 from Verizon), and no ISM primary document on buyer skills was read.
- **The fact and arithmetic review** checked the new material, not the question banks or the scores. Its results are in [5.4](#54-fact-and-arithmetic-review).

### 7.5 For other sessions

- A practice file in `labs/` for P6. The hands-on block in `pm-p6` stands in for now.
- Employer values for Meta, Apple, Nvidia, Netflix, Stripe, Intel and Anduril. Their values pages must be read first.
- A sourced study item on prioritization techniques.
- A write exercise for a short fit essay (`pm-w05`). It needs a subject.
- Energized work permit details in `dct-safe` (the safety half of C92).
- The CIF seller side (U10), checked against ICC text.
- SQL on supply data (orders, shipments, stock) and supply chain automation. (Customs holds for U51 were added by the review.)
- Implementation tools: XML, Workday integration tools, HR and payroll setup, fit-gap analysis. Capital projects: contract risk review, notice to cure, backcharges.
- Product sense for Google and Meta TPM jobs. (The re-score of the undated design rows was done by the review.)
- Prompts still unwritten: switching programs (Can skip), a WBS story prompt, and prompts for P40, P75, P80 and R36.
- Done by the review: the re-score of the behavioral rows that new prompts target (103, 59, C82, C83, P12, P13, P21, P34, P41, P42) and of the strengths, ethics and AI use rows in the behavioral bank.
- pm-s01 is unchanged; all-b06 now carries the project walkthrough for every role.
- From note 38: in 54 data center and capacity quiz items the right option is still the longest one. That was not addressed here.
- Done by the review: the 6 listed points of section 5.4, and a review of the later design prompts and the freight pass.

### 7.6 Time estimates (updated by the review)

`site/roles/dc-capacity.js` now lists `dcc-demand` and `dcc-case` in its supply topic, and `dcc-freight` in that topic says 80 minutes on its own. The fills left the topic at 55 minutes and the family totals at about 4 hours 35 minutes (More important path) and 3 hours 30 minutes (Less important path). The review updated them; section 9 gives the new figures and the method.

## 8. Where the evidence is

All in `research_notes/Program and supply question bank/`:

| File | What it holds |
|---|---|
| [pm-tpm-questions.md][q-pm] | Program manager and TPM questions, with follow-up chains |
| [controls-dc-questions.md][q-ctrl] | Project controls, scheduler, Procore and data center questions |
| [pm-implementation-questions.md][q-impl] | Project manager, implementation and capital projects questions |
| [procurement-supply-ie-questions.md][q-sup] | Procurement, supply chain, logistics and industrial engineering questions. Q66 and Q67 are omitted rows |
| [behavioral-questions.md][q-beh] | Non-Amazon behavioral questions and probe chains |
| [depth-standards-and-postings.md][depth] | Depth levels 1 to 5 and the 31 saved postings behind them |
| [00-site-inventory-before.md][inv] | The site's sections, quiz items, terms, exercises and prompts before the work |
| [coverage-pm-controls.md][cov-pm] | Before scores for pm-tpm and controls-dc, with gap lists |
| [coverage-pm-implementation.md][cov-impl] | Before scores for pm-implementation, with gap lists |
| [coverage-supply.md][cov-sup] | Before scores for procurement-supply-ie, with gap lists |
| [coverage-behavioral.md][cov-beh] | Before scores for behavioral rows, the type ranking and the story map |
| [applied-pm.md][app-pm] | Change log and re-scores for `pm.js` |
| [applied-pm-rounds.md][app-rounds] | Change log and re-scores for `pm-rounds.js`, with the second pass on four more design prompts |
| [applied-supply.md][app-sup] | Change log and re-scores for `dc-capacity.js`, with the second request (buyer ethics, Amazon loops) and the third (freight) |
| [applied-behavioral.md][app-beh] | Change log, type verdicts and re-scores for `behavioral.js`, with the second pass |
| [review-new-content.md][review] | The fact and arithmetic review of the new material, the fixes made after it, and the fixes from another session's fact review |

The second review, below, is in `research_notes/Program and supply question bank review/` ([findings.md][find]).

## 9. Review 2026-12-23

A second session checked this work the same day. Eight reviewers read the new material against primary sources and the evidence rows and worked every number out again. A coordinator checked the site in a browser with a scratch answer log and settled what the reviewers left open. Each claim checked is one row in [findings.md][find].

**Counts.** 792 claims checked: 624 right, 155 with a problem, 13 unverified. The 155 are 82 partly wrong, 21 wrong, 10 outdated, 21 tags that did not fit the evidence, 15 weak chains and 6 gaps in coverage, depth or placement. 150 are fixed. 5 are left, each with its reason: two coverage gaps from employers the owner has not applied to (Q23, Q56), two logs that keep their history, and one chain already marked as likely. 5 of the 13 unverified items are unchanged, because their source could not be opened and their text is older than this work.

**Main corrections.**
- **The "Only More important" filter** hid 8 More important "Say it in 60 seconds" tips: each took the tag of the Less important heading above it. Tips and traps now carry their own tag (`site/sections.js`).
- **Federal contracts and imports.** FAR 52.236-2: only contracts under the older FAR text let the contracting officer extend the time for the notice; the overhaul text, used by class deviation since 2025, drops it. The merchandise processing fee is 0.3464%, at least $34.58 and at most $670.86 from 1 October 2026. The $800 de minimis exemption has been suspended since 29 August 2025. FAR 52.232-5 says "voucher", not "invoice".
- **Commissioning, data centers and cost.** Commissioning levels (L2 and L3 checklists and startup, L4 functional tests, L5 integrated tests); chiller restart times (about 10 to 15 minutes, 4 to 5 with quick start); BAC / CPI shown exactly ($566,667); the re-baseline rule lost "however large", since GAO allows a formal replan when the old baseline no longer gives a meaningful basis for measuring the remaining work; and Procore's AI, described as a 2025 open beta, is now Procore AI in Digital Coworker packages, generally available since July 2026.
- **The owner's own stories.** Two invented stories in `pm.js` became prompts. The Excel self-rating step no longer says what the owner has and has not used. The `dcc-b15` model answer is neutral.
- **Tags.** 21 rows found a tag that did not fit the evidence. 20 were retagged, some with several items each. For example, the strengths, ethics and AI use prompts went from Less to More important on 4 or more dated reports each, and so did three `pm.js` blocks (teams in other time zones, design reviews and the quality plan, closing a project or phase). The cooling refrigeration block, the MEP coordination block and the hardware program blocks (impedance; EVT, DVT and PVT builds) went from More to Less. Freight is More important for logistics analysts only. The 21st, the fab blocks, keeps its tag for now, with a note on the industrial engineer sheet.
- **Placement and links.** The two Excel follow-up chains moved to a drill section, `dcc-ch-excel`, shown under "Say it out loud: follow-up chains". 26 links between sections now name their role (19 in `dc-capacity.js`, 7 in `dct-hire`), so they open from other roles' subject pages. Ten chains and prompts now say which follow-ups were reported and which are likely.

**Coverage after the review** (figures by bank in section 2.1): dated role rows 316 / 15 / 4, 94% Covered; behavioral 109 / 10 / 2. Closed: rows 80 and 54 (new Less important blocks in `pm-sense`); 103, 59, C82, P13, P21, P34, P41 and P42 (re-scored against the prompts that now target them; P12 stays Shallow); the strengths, ethics and AI use types (each now 4 / 0 / 0); and the undated U11, U51 and C83. U01, U02, U15 and U18 stay Shallow. None of the 19 dated rows still open comes from an employer in the tracker. One gap was filled because the employer is in the tracker: the Legrand logistics analyst posting asks for TMS, ERP and freight audit or payment systems, and the freight section now has a More important block on them, "Where freight data comes from: ERP, TMS and freight audit", with nine sources. Gaps the reviewers found and left: UPS eco mode, UCC 2-718, live Excel and cost sheet tasks (C50, C59 to C61), Last Planner and percent plan complete, and no candidate report for negative float, retained logic or Procore permissions.

**Study times.** Method: the old estimate, plus the new words at 180 a minute, 2 minutes per new chain and 1 per new quiz question; the role plan also adds 5 minutes per new calculation. Ten `dcc-` section times rose: power 40 to 50 minutes, cooling 25 to 35, capacity 40 to 50, procurement 40 to 55, supply 35 to 60, Excel and SQL 50 to 55, the interview 70 to 85, negotiation 20 to 30, MRP 25 to 30, industrial engineering 70 to 75. In `site/roles/dc-capacity.js` the More important path went from about 4 hours 35 minutes to 5 hours 20 minutes, and the Less important path from 3 hours 30 minutes to 3 hours 55 minutes.

**Checks.** `subject-picks.js` wrote 225 subjects. At its last run `check-data.js` reported 122 problems, all of them employer cards from another session's unfinished work that `site/data/files.js` does not list yet (`site/data/card/`). `serve-test.js` passed 42 of 42. In the browser, 86 pages for the pm, dc-capacity and dc-tech roles had no missing anchors, all 111 cross-page link targets opened, and on all 40 subject pages "Only More important" hid every Less important and Can skip part. At 768 pixels wide, no table on the three role guides pushed the page sideways. The new freight block shows on the freight subject page and the guide, and stays visible with "Only More important". The only console errors came from another session's edit of `site/interview.js`, which was fixed within minutes.

**For the owner.** Tags that rest on one or two postings or reports: landed cost, and freight and 3PL for planners (now Less important); the `pm-commissioning` blocks (More important) against their quiz items `dc-15` to `dc-18` (Less important); the MEP block (now Less important); the `pm-s19` tag; prompt 3 of the design section (the feed), kept More important on 2 dated reports; and the fab blocks, which say Can skip but which the industrial engineer sheet now asks to read as More important. Also: the roles taken off `all-b05` (data-ai and dc-tech); whether to keep the invented example stories elsewhere in the guides; and whether to add the proposed 5-day notice for differing site conditions (FAR Case 2026-010) once that rule is final. Git history still holds the two questions removed at an employer's request; no current file does.

[find]: <../research_notes/Program and supply question bank review/findings.md>
[q-pm]: <../research_notes/Program and supply question bank/pm-tpm-questions.md>
[q-ctrl]: <../research_notes/Program and supply question bank/controls-dc-questions.md>
[q-impl]: <../research_notes/Program and supply question bank/pm-implementation-questions.md>
[q-sup]: <../research_notes/Program and supply question bank/procurement-supply-ie-questions.md>
[q-beh]: <../research_notes/Program and supply question bank/behavioral-questions.md>
[depth]: <../research_notes/Program and supply question bank/depth-standards-and-postings.md>
[inv]: <../research_notes/Program and supply question bank/00-site-inventory-before.md>
[cov-pm]: <../research_notes/Program and supply question bank/coverage-pm-controls.md>
[cov-impl]: <../research_notes/Program and supply question bank/coverage-pm-implementation.md>
[cov-sup]: <../research_notes/Program and supply question bank/coverage-supply.md>
[cov-beh]: <../research_notes/Program and supply question bank/coverage-behavioral.md>
[app-pm]: <../research_notes/Program and supply question bank/applied-pm.md>
[app-rounds]: <../research_notes/Program and supply question bank/applied-pm-rounds.md>
[app-sup]: <../research_notes/Program and supply question bank/applied-supply.md>
[app-beh]: <../research_notes/Program and supply question bank/applied-behavioral.md>
[review]: <../research_notes/Program and supply question bank/review-new-content.md>
