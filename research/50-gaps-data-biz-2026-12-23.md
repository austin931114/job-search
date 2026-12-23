# 50. Missing data, analytics and business systems topics, 2026-12-23

The employer cards of 2026-12-23 end with a list "Missing from the site", and three indexes in `career-data/interview-prep/` collect the gaps that came up for more than one employer. This note records the data, analytics and business systems part of that work: what was added to the study site, where the facts come from, how the items were tagged, and what is still missing.

**To study,** open a subject: [Integration platforms](../site/subject.html?id=ipaas), [Customer training](../site/subject.html?id=training), [A book of accounts](../site/subject.html?id=renewals), [Time to event](../site/subject.html?id=time-to-event), or the tree models section in [Machine learning basics](../site/subject.html?id=ml). The study sheets of the job families below now list them.

## The short version

- **Asked for:** 14 topics, taken from the three indexes (`index-acquia-to-ellkay.md` items 2, 5, 8, 12, 17 and 18; `index-elevenlabs-to-oddball.md` items 5, 7, 10, 12 and 14; and ten topics in the "missing" list of `index-onebrief-to-vcluster.md`).
- **Added:** 5 of the 14, in the order of how many open applications need them:
  - integration platforms, managed ELT and system flows;
  - customer training;
  - renewals and a book of accounts;
  - time to event;
  - tree models.
  
  They make 6 study guide sections, 33 quiz questions, 31 term cards and 7 exercises (1 SQL, 2 calculations, 1 case, 2 judgment items and 1 writing task), in 4 new subjects and 1 existing one.
- **Not added:** 9 topics. Eight writers worked in parallel. At about 18:00 the account reached its weekly usage limit, which resets on 2026-12-30 at 1 PM Eastern, and 7 of the 8 stopped. Three of those 7 had already handed in their drafts. No draft exists of these topics:
  - work tracking, project tools and intake;
  - CRM setup and sales systems;
  - buying signals;
  - attribution;
  - analytics event tracking;
  - Snowflake beyond SQL and data shares;
  - moving data off a legacy system;
  - BI tools other than Power BI, Tableau and Looker;
  - HR and benefits data.
  
  How to finish them is at the end of this note.
- **Checks:** every draft passed a shape and writing check. Every link was fetched. Every SQL answer and every number was run again. `node check-data.js` printed "No problems found", and `node tests/serve-test.js` passed 47 of 47. In a browser, the 5 subject pages and the 16 changed study sheet rounds loaded with no console errors and no broken links, and "Only More important" hid every Less important part.

## Ranking: open applications that need each topic

Counted from the cards against the tracker `career-data/data/applications.md` on 2026-12-23. Every employer named has status Applied. The full table, with tracker rows and each card's job family, is in `research_notes/Missing data and business topics/00-plan-and-ranking.md`.

| Rank | Topic | Open applications | State |
|---|---|---|---|
| 1 | Integration platforms, managed ELT, system flows | 8 | Added |
| 2 | Work tracking, project tools, intake | 8 | Not written (usage limit) |
| 3 | CRM and sales systems from the builder's side | 6 | Not written (usage limit) |
| 4 | Running a training session, adoption | 6 | Added |
| 5 | Renewals and a book of accounts | 4 | Added |
| 6 | Moving data off a legacy system | 3 | Not written (usage limit) |
| 7 | Analytics event tracking | 3 | Not written (usage limit) |
| 8 | Attribution | 3 | Not written (usage limit) |
| 9 | Snowflake beyond SQL, data shares | 2 | Not written (usage limit) |
| 10 | Buying signals | 2 | Not written (usage limit) |
| 11 | BI tools other than Power BI, Tableau and Looker | 2 | Not written (usage limit) |
| 12 | HR and benefits data | 2 | Not written (usage limit) |
| 13 | Time-to-event analysis | 2 | Added |
| 14 | Tree models (the rest of feature engineering) | 1 | Added |

## What was added

All four site files are new: `site/data/guide/gaps-data-biz.js`, `site/data/q/gaps-data-biz.js`, `site/data/t/gaps-data-biz.js` and `site/data/scen/gaps-data-biz.js`. Each section has the same parts in the same order, marked with `data-part` so that a quick review or deep dive mode can choose parts:
- Short answer, Key points and why it has its tag;
- follow-up questions with one-line answers;
- traps;
- a deep dive: what it is, why the job needs it, how it works, a worked example and common mistakes;
- what other subjects add;
- sources.

### Integration platforms, managed ELT and system flows

- **Subject:** `ipaas` (new, in "System and solution design", after "Connect two systems"). **Quiz topic:** `ipaas`.
- **Section `gdb-ipaas`, the tools and how a flow is built.** More important for solutions and data-ai, Less important for devops. It covers:
  - what an iPaaS, a managed ELT tool and a master data hub each do;
  - the parts of every flow;
  - where an agent runs;
  - Boomi, MuleSoft, Workato, Informatica, Logic Apps, Rewst, Fivetran and Airbyte side by side, with the date of each change of name or owner;
  - managed ELT into Snowflake, with Airflow ordering the work.
  
  Boomi Data Hub is a Less important part. The worked example is a dashboard that ran before the data arrived.
- **Section `gdb-ipaas-flows`, three business syncs.** More important for support, solutions and data-ai. The three syncs:
  - Marketo and Eloqua to Salesforce;
  - a new hire from Ashby to BambooHR, Lattice, Pave and Carta;
  - a distributor's web store to its ERP (enterprise resource planning system), with contract prices and invoice payments.
  
  Punchout is a Less important part. The worked example is a contract price ticket.
- **11 questions; 5 terms:** iPaaS, golden record, punchout, dunning, API-led connectivity. **1 judgment exercise:** a hire event that arrived twice.
- **Study sheets:**
  - More important: data engineer, technical round; implementation, technical round.
  - Less important: implementation, API build; forward deployed engineer, design; AI engineer, technical round; support, technical round; DevOps, tools round.

### Customer training

- **Subject:** `training` (new, in "Working with customers", after "Explain it in plain words"). **Quiz topic:** `training`.
- **Section `gdb-training`.** More important for solutions and support. It covers:
  - a 45-minute remote session with half the time on practice;
  - the Teams and Zoom formats that allow it, as of December 2026;
  - staff who never asked for the tool, and staff who change often;
  - program design with checkable objectives and short videos;
  - battle cards;
  - Kirkpatrick's four levels tied to product usage.
- **5 questions; 5 terms:** battle card, Kirkpatrick model, learning objective, train the trainer, LMS (learning management system). **1 writing exercise:** the follow-up email.
- **Study sheets:**
  - More important: implementation, customer case; forward deployed engineer, enablement round; support, customer round.
  - Less important: implementation, take-home.

### Renewals and a book of accounts

- **Subject:** `renewals` (new, in "Working with customers", after the technical account manager subject). **Quiz topic:** `renewals`.
- **Section `gdb-renewals`.** More important for solutions. It covers:
  - a 30-60-90 day plan for a new book;
  - several contacts per account;
  - renewal, price increase and downsell talks against a retention number you own;
  - whitespace in dollars;
  - handing a qualified lead to sales;
  - customers that decide through boards and budget years (multiple listing services and REALTOR associations), and employers that buy benefits programs.
- **5 questions; 6 terms:** book of business, multi-threading, whitespace analysis, CSQL, MLS, mutual action plan.
- **2 exercises:** a calculation of gross and net retention, next quarter's renewals and whitespace for an 11-account book; and a judgment item, a champion who leaves 60 days before renewal.
- **Study sheets:** implementation, customer case (More important) and take-home (Less important).

### Time to event

- **Subject:** `time-to-event` (new, in "Data and analytics", after "Statistics and experiments"). **Quiz topic:** `timetoevent`.
- **Section `gdb-tte`.** More important for analyst. It covers:
  - right-censoring;
  - the full-window rule for a return rate;
  - a Kaplan-Meier curve in plain words;
  - cohorts still in progress, open deals and time to placement;
  - staggered rollouts compared at the same time since launch.
- **6 questions; 4 terms:** right-censoring, Kaplan-Meier, follow-up window, staggered rollout.
- **2 exercises:** a SQL query for a 1-year return rate, and a two-step Kaplan-Meier calculation.
- **Study sheets:**
  - More important: data analyst, technical round and case; business operations, case.
  - Less important: data analyst, test.

### Tree models

- **Subject:** the existing `ml` ("Machine learning basics"); the section went on its reading list. **Quiz topic:** the existing `dsml`.
- **Section `gdb-trees`.** More important for analyst, Less important for solutions. It covers:
  - one tree;
  - bagging and random forests with the out-of-bag error;
  - gradient boosting and XGBoost: missing values, overfitting and early stopping;
  - why a lender may still choose logistic regression;
  - the traps of feature importance;
  - rare fraud or default with `scale_pos_weight` and a threshold chosen from costs.
- **6 questions; 11 terms. 1 case:** the out-of-bag error of a 5-tree forest.
- **Study sheets:** solutions, technical round (Less important). The data scientist statistics round already listed the subject.

## Tags

- **More important** means that a round of an open application tests the topic, by the process section of its card.
- **Less important** means that a posting names it, but no round is known to test it.
- **Can skip** was not used.

Where a card said its expectation was inferred from the posting, the tag says so in its reason.

Two sheet items were lowered to Less important by the coordinator:
- training on the implementation take-home, because Beam's exercise is only probably an adoption plan;
- renewals on the same round, because UserGems' account review is a presentation round.

Each section's tag reason names the employers and the dates. It names no staff.

## Sources

The full lists, with what each source supports and the date read, are in the working notes:
- `research_notes/Missing data and business topics/01-integration-platforms.md`: 58 sources;
- `05-training-and-renewals.md`: 29 sources;
- `06-time-to-event.md`: 6 sources;
- `08-tree-models.md`: 28 sources.

The sources are vendor documentation, standards, regulators and the employers' own postings and pages:
- **Integration platforms:** Boomi, MuleSoft, Workato, Microsoft, Rewst, Fivetran, Airbyte, Apache Airflow, Adobe Experience League, Oracle Eloqua, Ashby, BambooHR, Lattice, Carta, Aldrich Web Solutions and cXML.
- **Customer training:** Kirkpatrick Partners, Microsoft, Zoom and W3C.
- **Tree models:** scikit-learn, XGBoost, the CFPB and govinfo.
- **Time to event:** the NIST statistics handbook, the National Institute of Justice and the `did` package documentation.

Vendor advice that is one company's practice is labeled as such in the text: Klue, Gainsight, Vitally and UserGems. So are the few pages read only as a search result summary.

Changes in 2025 and 2026 that the text states as of December 2026:
- **Boomi:** bought Rivery (agreement announced 2024-12-17), and sells it as Boomi Data Integration. Boomi renamed its platform terms in March 2025.
- **Salesforce:** completed its purchase of Informatica on 2025-11-18.
- **Fivetran:** its merger with dbt Labs was announced 2025-10-13 and completed 2026-06-01. Census became Fivetran Activations in 2025.
- **Microsoft identity:** extended access to Azure AD Graph ended 2025-08-31, and the MSOnline PowerShell module stopped working between April and late May 2025.
- **BambooHR:** moved its API to OAuth 2.0 from 2025-03-31, and added real-time webhooks on 2025-08-05.
- **Microsoft Teams:** live events were retired on 2026-06-30, so a hands-on class belongs in a meeting.
- **XGBoost:** 3.5.0 is current (2026-12-18). The `device` parameter and the `hist` default date from 2.0 (2023).
- **scikit-learn:** has read categorical columns from their data type by default since version 1.6.
- **CFPB:** withdrew Circular 2022-03 on 2025-05-12. Regulation B still requires specific reasons for a decline.

## Left out, and why

- **The 9 unwritten topics:** see the short version. No draft of them exists.
- **Integration platforms:**
  - The identity half of joining and leaving (SCIM, single sign-on, access reviews) is in the subjects on sign-in, access design and the IT desk, as the task asked.
  - RainFocus's own connectors: no public RainFocus document was read.
  - How Airflow triggers Boomi Data Integration: Boomi's page returned 404.
  - Prophet 21's own screens: Epicor's pages refused automated reads.
  - Vendor prices.
- **Customer training:**
  - Webinar marketing.
  - Choosing an LMS or video tool by name.
  - Recording consent laws by state; the text says to announce the recording and follow the customer's rules.
- **Renewals:**
  - Association member dues and member-benefit buying.
  - Benefits terms such as eligibility files, open enrollment and brokers. These fit the unwritten HR and benefits data topic.
  - A typical price increase percentage: no primary source gives one.
- **Time to event:**
  - Synthetic control, event-study regressions and Cox models.
  - Competing events, which are only named.
  - Recidiviz's own definition of a return: its public pages give none.
- **Tree models:**
  - LightGBM and CatBoost beyond a name.
  - The credit Gini coefficient: not confirmed in a primary source.
  - Stacking.
  - GPU settings.

## Changes that existing texts need (not made here; other sessions own those files)

- **`site/data/t/aiml.js`:**
  - term `learning-rate`: add the boosting meaning (XGBoost `eta`, default 0.3; scikit-learn `learning_rate`, default 0.1).
  - term `early-stopping`: add stopping when the validation score has not improved for a set number of rounds (`early_stopping_rounds`, `n_iter_no_change`).
  - term `class-imbalance`: add `scale_pos_weight`, and that reweighting helps the ranking but distorts the probabilities; add `scale-pos-weight` to its `see` list.
  - term `regularization` (optional): `lambda`, `alpha` and `gamma` for trees.
  
  Sources: the XGBoost parameter and tuning pages and the scikit-learn ensemble guide.
- **`career-data/interview-prep/boomi-data-engineer-i.md`** (line 99 and source 7): the card dates Boomi's Rivery release by a Business Wire address (2024-12-12). Boomi's own copy is dated 2024-12-17 and announced a definitive agreement. Cards are for the card reviews to change.
- **The cards and indexes:** these "Missing from the site" items are now covered and can be marked so. The list per card is in the final report of this session and in the working notes.

## How to finish the 9 topics left

Everything needed is in the shared notes folder of the session group, in `gaps-data-biz-kit/`:
- the writers' brief (`BRIEF.md`);
- the shape and writing checker (`validate-part.js`), whose list of new subjects now holds the 9 unwritten ones;
- the build script, which rewrites the four site files from every part in `parts/`. Keep the 5 finished parts there, or they disappear from the site.
- the register script (`integrate.js`), which skips what is already registered;
- a link checker and a notes writer.

The 5 writers whose topics are missing kept their work so far inside the session "gaps-data-biz", and that session can resume them after 2026-12-30 at 1 PM Eastern. Their research downloads are in that session's scratch folder, which a cleanup can clear, but no draft of these topics exists. A new session can also start from the kit and the brief.
