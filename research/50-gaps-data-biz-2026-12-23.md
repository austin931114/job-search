# 50. Missing data, analytics and business systems topics, 2026-12-23

The employer cards of 2026-12-23 end with a list "Missing from the site", and three indexes in `career-data/interview-prep/` collect the gaps that came up for more than one employer. This note records the data, analytics and business systems part of that work: what was added to the study site, where the facts come from, how the items were tagged, and what is still missing.

**To study,** open a subject. The 13 new ones:

- [Integration platforms](../site/subject.html?id=ipaas)
- [Work tracking tools by name](../site/subject.html?id=pm-tools)
- [Prioritization and intake](../site/subject.html?id=pm-intake)
- [CRM setup and sales systems from the builder's side](../site/subject.html?id=crm-admin)
- [Customer training](../site/subject.html?id=training)
- [A book of accounts](../site/subject.html?id=renewals)
- [Moving data off a legacy system](../site/subject.html?id=legacy-move)
- [Analytics event tracking](../site/subject.html?id=events)
- [Attribution](../site/subject.html?id=attribution)
- [Snowflake beyond SQL](../site/subject.html?id=snowflake-more)
- [Other BI tools](../site/subject.html?id=bi-other)
- [HR and benefits data](../site/subject.html?id=hr-data)
- [Time to event](../site/subject.html?id=time-to-event)

Two sections went into existing subjects: buying signals into [GTM engineering](../site/subject.html?id=gtm-build), and tree models into [Machine learning basics](../site/subject.html?id=ml-basics). The study sheets named under each topic list them.

## The short version

- **Asked for:** 14 topics, taken from the three indexes (`index-acquia-to-ellkay.md` items 2, 5, 8, 12, 17 and 18; `index-elevenlabs-to-oddball.md` items 5, 7, 10, 12 and 14; and ten topics in the "missing" list of `index-onebrief-to-vcluster.md`).
- **Added:** all 14, in the order of how many open applications need them. They make 24 study guide sections, 114 quiz questions, 112 term cards and 19 exercises, in 13 new subjects and 2 existing ones.
- **Written in two passes.** The first pass finished 5 topics. At about 18:00 the account reached its weekly usage limit and 7 of the 8 writers stopped. They were resumed later the same evening and finished the other 9.
- **Study modes.** Every section follows the study modes format of 2026-12-23 (see "How the sections are built" below): a short answer to one interview question that takes 30 seconds to say, key points to tick, who asks, follow-up questions, traps, then the deep dive, and three questions to check yourself. "Only More important" leaves the quick review.
- **Checks** when the sections were added: `node tools/subject-picks.js` rebuilt the picks (286 subjects, 1,477 places). `node check-data.js` found no problems, `node tests/serve-test.js` passed 51 of 51, and `node tools/study-modes.js` lists none of the 24 sections as lacking a part. In a browser, with a scratch answer log that stayed empty, all 15 subjects showed every block in both quick review and deep dive, with no console errors. "Only More important" hid every Less important block, every link inside the site opened, and the 34 study sheets that carry these subjects show each one under its tag. The source links were checked during review: IBM, Dune and Progress refuse automated requests but open in a browser.

## Ranking: open applications that need each topic

Counted from the cards against the tracker `career-data/data/applications.md` on 2026-12-23. Every employer named has status Applied. The full table, with tracker rows and each card's job family, is in [`research_notes/Missing data and business topics/00-plan-and-ranking.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20data%20and%20business%20topics/00-plan-and-ranking.md).

| Rank | Topic | Open applications | State |
|---|---|---|---|
| 1 | Integration platforms, managed ELT, system flows | 8 | Added |
| 2 | Work tracking, project tools, intake | 8 | Added |
| 3 | CRM and sales systems from the builder's side | 6 | Added |
| 4 | Running a training session, adoption | 6 | Added |
| 5 | Renewals and a book of accounts | 4 | Added |
| 6 | Moving data off a legacy system | 3 | Added |
| 7 | Analytics event tracking | 3 | Added |
| 8 | Attribution | 3 | Added |
| 9 | Snowflake beyond SQL, data shares | 2 | Added |
| 10 | Buying signals | 2 | Added |
| 11 | BI tools other than Power BI, Tableau and Looker | 2 | Added |
| 12 | HR and benefits data | 2 | Added |
| 13 | Time-to-event analysis | 2 | Added |
| 14 | Tree models (the rest of feature engineering) | 1 | Added |

## How the sections are built

All four site files are new: `site/data/guide/gaps-data-biz.js`, `site/data/q/gaps-data-biz.js`, `site/data/t/gaps-data-biz.js` and `site/data/scen/gaps-data-biz.js`.

Each section is written in blocks, in the order of the study modes format note (`study-modes-format-2026-12-23.md` in the session group's shared notes folder):

- **Short answer**, with the interview question it answers. At most 75 words, 2 to 4 sentences.
- **Key points:** 3 to 5, one sentence each.
- **Who asks this:** the employers and rounds behind the tag, with the date each card was read.
- **Follow-up questions:** 2 to 5, each answer at most 30 words.
- **Traps:** 1 to 4, each at most 40 words.
- **Deep dive:** what it is, why the job needs it, how it works, one or more worked examples, common mistakes; then any further follow-up questions, and what other subjects add.
- **Check yourself:** 3 questions with short answers, and the quiz.
- **Sources**, each with the date it was read.

The writers first wrote longer quick-review parts. A second pass trimmed them to the format's lengths without new facts: a follow-up that did not fit moved, with its full answer, into the deep dive. Text in a block cannot hold a link, so a section names other subjects by their titles, and each new subject links them under "The same subject in other places".

The quick-review blocks carry the section's tag, and the deep blocks are Less important, as the format sets. A section tagged Less important as a whole (the Gong section) is Less important in every block, so "Only More important" hides its text. Its title, its three check questions and its sources still show, because the site gives those no tag. The four all-Less sections of gaps-health-risk behave the same way.

The site underlines every spelling of a term card on every page. Some ordinary words in these sections would have opened a card with another meaning, such as "a record" (the DNS A record), "playbook" or "snapshot". They were reworded. A scan of everything the pages show, quiz questions and exercises included, found 7 such words left. 3 open the right card ("polling" twice, and a schedule milestone). The other 4 are two names that rewording would lose, listed under "Changes that existing texts need". The term list and the subject pages' term tables do not underline words inside a card, so the scan leaves the cards out.

Another session had turned the underlining off for "single source" in the BI tools section, with a span in its text (commit bd89ba59). Blocks cannot hold such spans, so the rebuild replaced that text. The phrase now reads "one trusted source".

## What was added

### Integration platforms, managed ELT and system flows

- **Subject:** `ipaas` (new, in "System and solution design", after "Connect two systems"). **Quiz topic:** `ipaas`.
- **Section `gdb-ipaas`, the tools and how a flow is built.** More important for solutions and data-ai, Less important for devops. It covers:
  - what an iPaaS, a managed ELT tool and a master data hub each do;
  - the parts of every flow;
  - where an agent runs;
  - Boomi, MuleSoft, Workato, Informatica, Logic Apps, Rewst, Fivetran and Airbyte compared, with the date of each change of name or owner;
  - managed ELT into Snowflake, with Airflow ordering the work.

  Boomi Data Hub is a Less important part. The worked example is a dashboard that ran before the data arrived.
- **Section `gdb-ipaas-flows`, three business syncs.** More important for support, solutions and data-ai. The three syncs:
  - Marketo and Eloqua to Salesforce;
  - a new hire from Ashby to BambooHR, Lattice, Pave and Carta;
  - a distributor's web store to its ERP (enterprise resource planning system), with contract prices and invoice payments.

  Punchout is a Less important part. The worked example is a contract price ticket.
- **11 questions; 5 terms:** iPaaS, golden record, punchout, dunning, API-led connectivity. **1 judgment exercise:** a hire event that arrived twice.
- **Study sheets:**
  - More important: data engineer, pipelines round; implementation, technical interview.
  - Less important: implementation, API build; forward deployed engineer, design round; AI engineer, AI systems round; support engineer, technical interview; DevOps, tools round.

### Work tracking tools by name

- **Subject:** `pm-tools` (new, in "Projects and programs", after "Primavera P6 schedules"). **Quiz topic:** `pmtools`.
- **Section `gdb-worktools`.** More important for pm, analyst and data-ai, Less important for solutions. It covers:
  - how each tool names an item, a link, an automation and a report;
  - Jira across a whole program, with Confluence for plans and decisions;
  - Asana automations, custom fields, portfolios, reporting and AI;
  - an Airtable base with linked records, rollups, interfaces and sync;
  - MS Project: entering tasks, durations and links;
  - Monday.com and Smartsheet, as Less important parts.

  The worked examples are one program across two teams, in MS Project and in Jira, and an Airtable base for grants and tree planting.
- **6 questions; 6 terms:** Jira Plans, linked record field, lookup and rollup fields, manually scheduled task, summary task, Asana AI Studio. **1 multiple choice exercise:** a security review that grows by 2 days.
- **Study sheets:**
  - More important: data engineer, pipelines round; business operations, interview on data, CRM and process; program manager, phone or panel interview.
  - Less important: implementation, customer case; program manager, technical part.

### Prioritization and intake

- **Subject:** `pm-intake` (new, in "Projects and programs", after "Stakeholders and status reports"). **Quiz topic:** `intake`.
- **Section `gdb-intake`.** More important for pm and analyst, Less important for data-ai. It covers:
  - RICE scoring, step by step (reach, impact, confidence and effort);
  - RICE against WSJF (weighted shortest job first) and MoSCoW;
  - intake for a pooled team of specialists: one form, a fixed triage day, a capacity budget and a promise of a first answer;
  - the measures that show whether intake works.

  The worked examples score five requests with RICE and run one week of a capacity budget.
- **6 questions; 3 terms:** RICE score, WSJF, service level expectation. **2 exercises:** a RICE calculation, and a judgment item, two teams that need the same specialist in the same week.
- **Study sheets:**
  - More important: business operations, interview on data, CRM and process; program manager, phone or panel interview.
  - Less important: data engineer, pipelines round.

### CRM setup and sales systems from the builder's side

- **Subject:** `crm-admin` (new, in "Business knowledge", after "CRM data"). **Quiz topic:** `crmadmin`. Seven sections:
  - **`gdb-crm`, Salesforce as an admin.** More important for analyst and solutions. Objects, stage rules, access with permission sets, reports and Flow, an opportunity process, and the product names to use in December 2026. Reports, names and API limits are Less important parts. The worked example puts federal and commercial deals in one org.
  - **`gdb-crm-hubspot`, a HubSpot deal pipeline.** More important for analyst, Less important for solutions. Stages that match the funnel, properties each stage requires, and one deal linked to both sides of a match.
  - **`gdb-crm-email`, email campaign numbers.** More important for solutions. HubSpot's definitions of delivered, open, click and bounce, why opens have been unreliable since 2021, segments, and how to judge a campaign.
  - **`gdb-crm-renewal`, renewal opportunities.** More important for solutions. A renewal created a set number of days before a contract ends, with its own stages, a link to the contract and an honest forecast.
  - **`gdb-crm-move`, moving a team to a new CRM.** More important for analyst. From spreadsheets or Monday.com to Salesforce or HubSpot: decide, map, keep the old IDs, cut over on a set date, reconcile, and get people to use it.
  - **`gdb-crm-gong`, call recordings as data.** Less important for solutions. What Gong records, how calls are matched to the CRM, the limits of its API, and the weekly forecast call and the executive business review as work to automate.
  - **`gdb-crm-gov`, CRMs at a government contractor.** More important for analyst. TechnoMile's WinIt and Deltek Vantagepoint, what a capture CRM holds, and four measures for the person who looks after it.
- **23 questions; 18 terms**, among them record type, report type, permission set, Salesforce Flow, deal pipeline, conditional stage property, click-to-open rate, Mail Privacy Protection, renewal opportunity, Gong, Deltek Vantagepoint and WinIt. **2 SQL exercises:** open deals missing a field their stage requires, and contracts ending soon with no renewal opportunity.
- **Study sheets:**
  - More important: business operations, interview on data, CRM and process, and panel at a government contractor; GTM engineer, take-home; implementation, customer case.
  - Less important: business operations, take-home; GTM engineer, live build; implementation, technical interview.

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
  - More important: implementation, customer case; forward deployed engineer, teaching session; support engineer, role play or ticket exercise.
  - Less important: implementation, take-home.

### Renewals and a book of accounts

- **Subject:** `renewals` (new, in "Working with customers", after the technical account manager subject). **Quiz topic:** `renewals`.
- **Section `gdb-renewals`.** More important for solutions. It covers:
  - a 30-60-90 day plan for a new book;
  - several contacts per account;
  - renewal, price increase and downsell talks against a retention number you own;
  - whitespace in dollars;
  - passing a qualified lead to sales;
  - customers that decide through boards and budget years (multiple listing services and REALTOR associations), and employers that buy benefits programs.
- **5 questions; 6 terms:** book of business, multi-threading, whitespace analysis, CSQL, MLS, mutual action plan.
- **2 exercises:** a calculation of gross and net retention, next quarter's renewals and whitespace for an 11-account book; and a judgment item, a champion who leaves 60 days before renewal.
- **Study sheets:** implementation, customer case (More important) and take-home (Less important).

### Moving data off a legacy system

- **Subject:** `legacy-move` (new, in "Data and analytics", after "Data pipelines"). **Quiz topic:** `legacymove`.
- **Section `gdb-legacy`.** More important for solutions and data-ai. It covers:
  - the migration as a project, from the inventory of what the old system does to the proof that nothing was lost;
  - the field map, one row per target field;
  - profiling, loading and reconciling with counts, sums and keys;
  - moving a clinic's records between EHRs (electronic health records), patients first;
  - patient matching: rules, scores and the two kinds of error;
  - mainframe files: the COBOL copybook, EBCDIC text and packed decimal numbers. REDEFINES and OCCURS are a Less important part.

  The worked examples are a discovery for one client after a merger, scoring four candidate pairs of patients, and reading one 24-byte record by hand.
- **6 questions; 7 terms:** copybook, EBCDIC, packed decimal (COMP-3), patient matching, EMPI (enterprise master patient index), overlay, data profiling. **2 exercises:** a SQL query that finds every claim the migration got wrong, and a Python script that decodes a mainframe claim record.
- **Study sheets:**
  - More important: implementation, technical interview; data engineer, design round.
  - Less important: implementation, take-home; data engineer, pipelines round and take-home.

### Analytics event tracking

- **Subject:** `events` (new, in "Data and analytics", after "Data quality"). **Quiz topic:** `events`.
- **Section `gdb-events`.** More important for analyst and bi-ae. It covers:
  - the tracking plan: what to log, the names and properties, and who owns the spec;
  - where events are sent from: the app, a tag manager or the server;
  - how to prove each event fires once, with the right properties, in a debug view, in the build and in the warehouse;
  - GA4, Adobe Analytics, Segment and Amplitude in short, as a Less important part;
  - what checking measurement means at Testlio.

  The worked examples are a tracking plan for a sign-up flow with 4 events, and the 3 faults a check finds.
- **5 questions; 9 terms:** tracking plan, tag manager, server-side tracking, DebugView, Segment Protocols, eVar, key event, anonymous ID, consent mode. **1 SQL exercise:** events missing a required property or fired twice.
- **Study sheets:**
  - More important: data analyst, numbers and tools; analytics engineer, the tools in the posting.
  - Less important: analytics engineer, live SQL.

### Attribution

- **Subject:** `attribution` (new, in "Business knowledge", after "GTM engineering"). **Quiz topic:** `attribution`.
- **Section `gdb-attrib`.** More important for analyst and solutions. It covers:
  - the rules that split the credit for a deal: first touch, last touch, linear, time decay, U-shaped and W-shaped;
  - sourced against influenced pipeline, and why team credits add up to more than 100%;
  - what GA4, Google Ads, Salesforce and HubSpot offer in December 2026, as a Less important part;
  - conversion windows, self-reported answers, and lift tests with a holdout or a geographic split.

  The worked examples follow one $60,000 deal under the single-touch and the multi-touch rules, and three teams that claim the same deal.
- **6 questions; 7 terms:** attribution model, data-driven attribution, sourced pipeline, Campaign Influence, incrementality test, conversion window, UTM parameters. **1 SQL exercise:** credit per channel under first touch, last touch and linear.
- **Study sheets:**
  - More important: business operations, interview on data, CRM and process, and business case; implementation, customer case.
  - Less important: data analyst, business case.

### Snowflake beyond SQL, and data delivered by share

- **Subject:** `snowflake-more` (new, in "Data and analytics", after "Warehouses: speed and cost"). **Quiz topic:** `snowflake`.
- **Section `gdb-snowflake`.** More important for data-ai and solutions. It covers:
  - Cortex AI Functions: calling a language model from a SQL query, with access, cost and region;
  - Cortex Search: setting up a service, querying it, and testing its answers;
  - Streamlit in Snowflake: a small app inside Snowflake, and whose rights it runs with;
  - data delivered by share into Snowflake, BigQuery, Databricks and files, and the order of checks when a share is stale or missing rows.

  The worked examples test a search service with 6 questions and estimate the token cost of tagging 2 million tickets.
- **6 questions; 8 terms:** Cortex AI Functions, Cortex Search, Streamlit in Snowflake, Secure Data Sharing, reader account, listing, BigQuery sharing, OpenSharing (formerly Delta Sharing). **1 debugging exercise:** a share that is a day behind.
- **Study sheets:**
  - More important: data engineer, pipelines round; solutions engineer, technical talk.
  - Less important: data engineer, design round and take-home; solutions engineer, demo.

### Buying signals

- **Subject:** the existing `gtm-build` ("GTM engineering: enrichment, scoring and outbound"); both sections, 10 questions, the exercise and 6 terms went on its lists. **Quiz topic:** the existing `salesops`.
- **Section `gdb-signals`.** More important for solutions. Job changes, website visits found by reverse IP lookup, first-party and third-party intent, and account-based marketing: how each signal is found, where it misleads, and how target accounts are chosen and measured. The worked example checks whether job-change signals pay off.
- **Section `gdb-signals-dev`.** More important for solutions. How a usage-based developer platform finds accounts ready for sales in its own product data (sign-ups, API use, docs visits), what a product-qualified lead is, and how to prove that a signal finds buyers. The worked example tests two rules on last year's accounts.
- **10 questions; 6 terms:** job-change signal, reverse IP lookup, first-party intent, third-party intent, account-based marketing, product-qualified lead. **1 case:** is the usage signal worth a seller's time?
- **Study sheets:** the subject was already More important on the GTM engineer rounds; it is now also More important on implementation, customer case, and forward deployed engineer, design round.

### Other BI tools: Domo, Hex, Sigma and ThoughtSpot

- **Subject:** `bi-other` (new, in "Data and analytics", after "Tableau and Looker"). **Quiz topic:** `bitools`.
- **Section `gdb-bitools`.** More important for analyst, Less important for bi-ae, solutions and data-ai. It covers:
  - Domo piece by piece: DataSets, Magic ETL DataFlows, Beast Mode calculated fields, cards and pages, and PDP (row-level access) with certification;
  - Domo's credits, AI features and owner in December 2026, as a Less important part;
  - Hex cell by cell, with Threads and the Notebook Agent, as a Less important part;
  - ThoughtSpot and Sigma in brief, as a Less important part;
  - where shared logic belongs, and how to check a number when a dashboard and an AI answer disagree.

  The worked example splits a shared cluster's cost once, in a DataFlow.
- **5 questions; 7 terms:** Beast Mode, Magic ETL, PDP, Hex Threads, Notebook Agent, Spotter, Liveboard. No exercise: the Acquia round is a talk with the hiring manager, and no card describes a round that tests Hex, Sigma or ThoughtSpot.
- **Study sheets:**
  - More important: data analyst, numbers and tools.
  - Less important: analytics engineer, the tools in the posting; data engineer, pipelines round.

### HR and benefits data

- **Subject:** `hr-data` (new, in "Business knowledge", after "Healthcare data and privacy rules"). **Quiz topic:** `hrdata`.
- **Section `gdb-hrdata`.** More important for analyst, Less important for data-ai. It covers:
  - recruiting numbers with exact definitions from Oracle, OPM and the Bureau of Labor Statistics: time to fill, time to hire, offer acceptance and requisition aging;
  - the headcount plan against actual, and how to split the gap;
  - rules for hiding small groups in HR reports;
  - Oracle Recruiting Cloud and its reports, as a Less important part;
  - HR reporting rules that changed in 2025 and 2026, as a Less important part.

  The worked example is December headcount against plan for one team.
- **Section `gdb-hrdata-benefits`.** More important for solutions. What a benefits vendor receives from each employer (the eligibility file), how enrollment and engagement are counted on top of it, open enrollment and life events, brokers and consultants (Less important), and Form 1095-C since the 2024 law (Less important). The worked example is an enrollment rate before and after fixing the file.
- **8 questions; 10 terms:** job requisition, time to fill, time to hire, offer acceptance rate, requisition aging, minimum group size, eligibility file, enrollment rate, open enrollment, benefits broker. **1 SQL exercise:** time to fill, offer acceptance and aging by team.
- **Study sheets:**
  - More important: implementation, customer case; data analyst, business case.
  - Less important: implementation, take-home; data analyst, SQL test and take-home; AI engineer, online test.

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
  - More important: data analyst, numbers and tools, and business case; business operations, business case.
  - Less important: data analyst, SQL test.

### Tree models

- **Subject:** `ml-basics` ("Machine learning basics", split off from `ml` later on 2026-12-23); the section went on its reading list. **Quiz topic:** the existing `dsml`.
- **Section `gdb-trees`.** More important for analyst, Less important for solutions. It covers:
  - one tree;
  - bagging and random forests with the out-of-bag error;
  - gradient boosting and XGBoost: missing values, overfitting and early stopping;
  - why a lender may still choose logistic regression;
  - the traps of feature importance;
  - rare fraud or default with `scale_pos_weight` and a threshold chosen from costs.
- **6 questions; 11 terms. 1 case:** the out-of-bag error of a 5-tree forest.
- **Study sheets:** solutions engineer, technical talk (Less important). The data scientist statistics round already listed the subject.

## Tags

- **More important** means that a round of an open application tests the topic, by the process section of its card.
- **Less important** means that a posting names it, but no round is known to test it.
- **Can skip** was not used.

Where a card said its expectation was inferred from the posting, the tag says so in its reason. Each section's "Who asks this" names the employers and the dates. It names no staff.

Sheet items lowered to Less important:
- training on the implementation take-home, because Beam's exercise is only probably an adoption plan;
- renewals on the same round, because UserGems' account review is a presentation round;
- hr-data on the same round, because only some Maven interview loops add a take-home case;
- the Gong section, because Lattice's card infers the business review question from the posting.

## Sources

The full lists, with what each source supports and the date read, are in the working notes in [`research_notes/Missing data and business topics/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20data%20and%20business%20topics):

| Notes file | Topics | Sources |
|---|---|---|
| `01-integration-platforms.md` | integration platforms | 58 |
| `02-work-tools-and-intake.md` | work tracking tools, intake | 58 |
| `03-crm-and-buying-signals.md` | CRM setup, buying signals | 53 |
| `04-attribution-and-event-tracking.md` | attribution, event tracking | 43 |
| `05-training-and-renewals.md` | customer training, renewals | 29 |
| `06-hr-data-and-bi-tools.md` | HR and benefits data, other BI tools | 41 |
| `06-time-to-event.md` | time to event | 6 |
| `07-snowflake-and-legacy-moves.md` | Snowflake, legacy moves | 53 |
| `08-tree-models.md` | tree models | 28 |

The sources are vendor documentation, standards, regulators and the employers' own postings and pages. Vendor advice that is one company's practice is labeled as such in the text, for example Klue, Gainsight, Vitally and UserGems. So are the few pages read only as a search result summary, and the interview reports from candidates.

Changes in 2025 and 2026 that the text states as of December 2026:

- **Integration platforms:**
  - Boomi bought Rivery (agreement announced 2024-12-17) and sells it as Boomi Data Integration; it renamed its platform terms in March 2025.
  - Salesforce completed its purchase of Informatica on 2025-11-18.
  - The merger of Fivetran and dbt Labs was announced 2025-10-13 and completed 2026-06-01. Census became Fivetran Activations in 2025.
  - Extended access to Azure AD Graph ended 2025-08-31, and the MSOnline PowerShell module stopped working between April and late May 2025.
  - BambooHR moved its API to OAuth 2.0 from 2025-03-31 and added real-time webhooks on 2025-08-05.
- **Work tracking tools:**
  - Jira Cloud calls an issue a work item (announced 2024-11-13) and a project a space (rolled out September to November 2025); JQL still accepts `project`.
  - Atlassian stopped selling Data Center to new customers on 2026-03-30.
  - Asana renamed rules to automations on 2026-09-21.
  - Blackstone and Vista Equity Partners completed their purchase of Smartsheet on 2025-01-22.
  - Microsoft retired Project for the web in August 2025, moving its plans into Planner, and retired Project Online on 2026-09-30.
- **CRM:**
  - Salesforce Workflow Rules and Process Builder lost support on 2025-12-31, so automation is built in Flow.
  - Salesforce still recommends permission sets on top of a minimal profile, although it cancelled its plan to retire permissions on profiles (help article of 2026-06-06).
  - HubSpot now calls lists segments. Since API version 2026-09 (September 2026), HubSpot rejects API writes that miss a conditionally required property; workflows and older API versions still skip the rule.
  - Gong's current matching rules are on its page Default CRM entity association (updated 2026-12-22), not on its June 2024 Salesforce page: contacts by email address or phone number, then accounts by website domain, then the deals open around the call whose owner joined, or all of them if no owner did.
- **Customer training:** Microsoft Teams live events were retired on 2026-06-30, so a hands-on class belongs in a meeting. Town hall attendees can chat if the organizer turns it on, but can't use mics or cameras.
- **Event tracking:** Adobe's upgrade guide (updated November 2026) calls props and eVars a legacy concept and points to Customer Journey Analytics. Google now recommends its Data Manager API over the Measurement Protocol for new server-to-server work (page updated June 2026).
- **Attribution:** since 2026-01-12 Meta's Ads Insights API no longer returns the 7-day view and 28-day view windows. Added 2026-12-24: since March 2026, only link clicks count as clicks for website and in-store conversions. Shares, saves and other clicks moved to engaged view, now called engage-through attribution ([Meta](https://business.meta.com/news/click-attribution/?locale=en_US)).
- **Snowflake:**
  - Most Cortex AI Functions reached general availability on 2025-11-04 (AI_COMPLETE on 2025-11-21, AI_FILTER and AI_AGG on 2026-01-22); AI_CLASSIFY costs 1.62 AI credits per million tokens in the Service Consumption Table of 2026-12-18, and an AI credit costs $2.00 with global routing or $2.20 with regional routing; the account privilege USE AI FUNCTIONS was added 2026-02-20; CORTEX_SEARCH_RETRIEVE runs searches from SQL since 2026-11-18.
  - Streamlit's container runtime reached general availability on 2026-03-09.
  - The three phases of required multi-factor sign-in ran from September 2025 to October 2026; phase 3 ends sign-in with a password alone for people and moves LEGACY_SERVICE users to SERVICE. Reader, trial and Snowflake Postgres accounts are exempt.
  - Delta Sharing became OpenSharing, announced 2026-06-10.
- **Other BI tools:**
  - Progress Software bought Domo's AI and data platform business on 2026-09-22.
  - Domo's AI Pro features use credits since 2025-10-01, and AI chat joined AI Pro on 2026-11-01.
  - Hex Threads went into public beta on 2025-10-01, and Hex announced Hex 4.0 on 2026-10-27.
  - ThoughtSpot's documentation lists Spotter 3, and since 2026 Spotter answers complex questions with AgentQL instead of search tokens.
- **HR data:**
  - Executive Order 14173 revoked Executive Order 11246, which required federal contractors to keep affirmative action plans (revoked 2025-01-21, wind-down until 2025-04-21); a Labor Department rule rescinding its regulations took effect 2026-10-26. Section 503 and VEVRAA remain. Since 2026-09-21, a rule under Section 503 no longer has the question about disability and the target share of employees ([Federal Register, 2026-08-21](https://www.federalregister.gov/documents/2026/08/21/2026-17115/modifications-to-the-regulations-implementing-section-503-of-the-rehabilitation-act-of-1973-as)).
  - A final rule of the EEOC, published 2026-12-11 and effective 2027-02-09, rescinds the EEO-1 to EEO-6 reports; no EEO-1 collection for 2025 was opened.
  - Since the Paperwork Burden Reduction Act (2024-12-23), an employer may post a notice that people can ask for their Form 1095-C instead of sending it to everyone; IRS Notice 2025-15 applies this to statements for 2024 onward.
- **Tree models:**
  - XGBoost 3.5.0 is current (2026-12-18). The `device` parameter and the `hist` default date from 2.0 (2023).
  - scikit-learn has read categorical columns from their data type by default since version 1.6.
  - The CFPB withdrew Circular 2022-03 on 2025-05-12. Regulation B still requires specific reasons for a decline.

## Left out, and why

- **Integration platforms:**
  - The identity half of joining and leaving (SCIM, single sign-on, access reviews) is in the subjects on sign-in, access design and the IT desk, as the task asked.
  - RainFocus's own connectors: no public RainFocus document was read.
  - How Airflow triggers Boomi Data Integration: Boomi's page returned 404.
  - Prophet 21's own screens: Epicor's pages refused automated reads.
  - Vendor prices.
- **Work tracking tools:** Airtable permissions beyond interfaces per audience, and its sync with outside finance and donor systems.
- **CRM:**
  - The Salesforce Administrator certification.
  - Federal sales tools other than GovWin and WinIt (Usul, Belisar), and federal year-end buying.
  - Who attends a forecast call or a business review.
- **Customer training:**
  - Webinar marketing.
  - Choosing an LMS or video tool by name.
  - Recording consent laws by state; the text says to announce the recording and follow the customer's rules.
- **Renewals:**
  - Association member dues and member-benefit buying.
  - A full mutual action plan template.
  - A typical price increase percentage: no primary source gives one.
- **Event tracking:** Adobe's media analytics, Nielsen, the full sequence of video events, and setting up Charles Proxy for connected TV testing (only a pointer to the TLS subject).
- **Attribution:** marketplace matching and placement fees, search traffic and the article-to-coupon-to-claim funnel, and the return on a pipeline tool against its cost.
- **Snowflake:** how a Streamlit app reads a secret in code was not confirmed, so secrets are described in principle only.
- **Other BI tools:** the cloud cost tools Acquia names are in the cloud cost subject, which the section links.
- **HR data:** a workforce forecasting method.
- **Time to event:**
  - Synthetic control, event-study regressions and Cox models.
  - Competing events, which are only named.
  - Recidiviz's own definition of a return: its public pages give none.
- **Tree models:**
  - LightGBM and CatBoost beyond a name.
  - The credit Gini coefficient: not confirmed in a primary source.
  - Stacking.
  - GPU settings.
- **Outside these topics:** Dataiku's TensorFlow and Hugging Face, AI use cases for life sciences and manufacturing, and Salesforce's Agentic Work Units stay open on their cards.

## Changes that existing texts need (not made here; other sessions own those files)

- **`site/data/t/aiml.js`:**
  - term `learning-rate`: add the boosting meaning, the share of each new tree's output that is added (XGBoost `eta`, default 0.3; scikit-learn `learning_rate`, default 0.1), and that smaller values need more trees.
  - term `early-stopping`: add that boosting stops adding trees when the validation score has not improved for a set number of rounds (`early_stopping_rounds`, `n_iter_no_change`).
  - term `class-imbalance`: add `scale_pos_weight`, and that reweighting helps the ranking but distorts the probabilities; add `scale-pos-weight` to its `see` list.
  - term `regularization` (optional): in XGBoost, `lambda` and `alpha` penalize leaf values and `gamma` each extra leaf.

  Sources: the XGBoost parameter, tuning and model pages and the scikit-learn ensemble guide.
- **`site/data/guide/posting-skills.js`, section `psk-tools`:** add that Jira Cloud renamed projects to spaces between September and November 2025 (JQL still accepts `project`). Point to "Other BI tools" for Domo, Hex and ThoughtSpot, and drop the clause that no Domo product facts were checked.
- **`site/data/interview/revops-topics-1.js`, topic `gtmmeasure`, its traps:** "Counting emails sent instead of delivered, so the rates look better than they are" is true for the spam rate but wrong for the reply rate, which looks worse over sent. Suggested: "Dividing by emails sent instead of delivered, so the spam rate looks safer than it is and bounces hide inside the reply rate." Its "control group" also opens the Linux cgroup card (see the term cards below).
- **`site/data/interview/dataeng-topics-3.js`, the Secure Data Sharing row:** add that Cross-Cloud Auto-Fulfillment copies the data on a refresh schedule from 1 minute to 8 days, so a consumer in another region sees it as of the last refresh, and that the provider pays for those copies.
- **`site/data/guide/changes.js`, section `chg-warehouse`:** add that Snowflake's password phases do not apply to reader accounts, trial accounts or Snowflake Postgres, and that LEGACY_SERVICE users move to SERVICE in phase 3.
- **`site/data/card/dune-solutions-engineer.js`:** "a Databricks share (Delta Sharing)" should read "OpenSharing, called Delta Sharing until June 2026".
- **The subject "Public sector data" (`gov`), its small cell suppression text:** link "HR and benefits data", which applies the same rule to HR reports.
- **Term cards whose spellings match ordinary words.** `site/gloss.js` underlines every spelling of a card that is not local, on every page:
  - `a-record` (`t/networking.js`): "A record" also matches "a record", as in "when a record is created". Mark it local to the DNS topics. This is the most important one.
  - `cgroup` (`t/linux.js`): drop "control group"; the comparison-group card already has that spelling.
  - `governance-profile` (`t/products.js`) matches "profile", `token-scope` (`t/web.js`) "scope", and `field-mapping` "field mapping".
  - `open-ended-question` (`t/discovery.js`) matches "open question", `dms` (`t/databases.js`) "full load", `playbook` (`t/support.js`) any playbook, and `http-status-code` any "status codes".
  - `db-snapshot` matches any "snapshot", `hive-metastore` any "metastore", and `http-redirect` "301" at the start of a number such as 301,870.
  - Words in these sections that opened cards of other fields, and were reworded here: "a record", region, side by side (the parallel run card), milestone, Incoterms (CFR), vacancy, SDK, ping, handoff, handover, packet, playbook, open question, lambda (now its alias `reg_lambda`), supplier scorecard, weighted scorecard, utilization, round-trip time, the SES sandbox, security trimming, sole source, support case and integration user. A real status code is written as "HTTP 429".
  - Two names stay, because rewording would lose them. Adobe's product "Web SDK" opens `aws-sdk` (`t/aws-core.js`), which matches a bare "SDK". "Section 503" of the Rehabilitation Act opens `http-503` (`t/networking.js`), which matches a bare "503". Mark those two cards local, or drop the bare spellings.
- **The "Only More important" filter (`site/subject.html`, `site/sections.js`):** a section whose every block is Less important still shows its title, its check questions and its sources with the filter on. Hiding such a section whole would match what the filter promises. It affects `gdb-crm-gong` here, and `ghr-pbm`, `ghr-hsa`, `ghr-soc-reports` and `ghr-audit-data` of gaps-health-risk.
- **This work's own term `tracking-plan`** underlines "tracking plan" on the Vultr card, where it means a project intake tracker. It stays, because the analytics texts use the phrase in its analytics sense.
- **Cards and indexes in `career-data/interview-prep/`**, for the card reviews:
  - `boomi-data-engineer-i.md`, line 99 and source 7: Boomi's own copy of the Rivery release is dated 2024-12-17 and announced a definitive agreement; the card uses the Business Wire date, 2024-12-12.
  - The "Missing from the site" items that this work covers can be marked so. The list per card is in [`research_notes/Missing data and business topics/00-plan-and-ranking.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20data%20and%20business%20topics/00-plan-and-ranking.md).

## How the files are kept

The four site files were first built from a kit, `gaps-data-biz-kit/`, in the session group's shared notes folder. The kit was retired in the review of 2026-12-23. Edit the site files directly, and never run the kit's `build.js` or `integrate.js`: they would write the old texts over the corrections. After a change, run the checks named in "The short version".

## Review 2026-12-23

Six checkers read the sources behind the 24 sections, 114 questions, 112 term cards and 19 exercises, and a second reader checked each correction against its source before it went in.

| Claims checked | Wrong | Outdated | Unsupported | Not confirmed at first |
|---|---|---|---|---|
| 1,217 | 59 | 38 | 20 | 35 |

The confirmed list had 230 items: 225 were applied and 5 were kept as they were. 28 more edits put the same facts right in other places, shortened quiz options that gave the answer away, or labeled a claim that could not be confirmed. Every fix with its source is in `research_notes/Missing data and business topics review/findings.md`.

The main corrections:

- **HubSpot:** required stage properties now also stop API writes, from API version 2026-09. Workflows still skip them.
- **Gong:** a call goes to the open deals whose owner joined it, or to all open deals if none did, not to the deal with the closest activity.
- **MS Project:** a manually scheduled task moves once, when the link is made, and not when its predecessor changes later.
- **Snowflake:** AI_CLASSIFY has one published rate, so the cost example now gives a real figure (about 1,636 AI credits, about $3,300). AI_CLASSIFY has no limit of 500 labels.
- **Staggered rollouts:** in the last launch year no comparison group is left, unless some places never launched.
- **The 834 file:** health plans must accept it, but employers need not use it.
- **Worked examples:** the CRM reconciliation table contradicted its own explanation (now 308 open and 644 won deals), and the dates of a sample action plan and one sum were corrected.

Confirmed during the fixes from one more source: a page layout requirement does not apply to API saves (Salesforce Help, 2026-11-09), the Data Import Wizard's 50,000 record and 50 field guidance, the Enterprise Edition API allowance, and TechnoMile's Growth CRM.

Still not confirmed, and labeled as such in the text or left out of it: candidate reports about interview rounds, how imports treat HubSpot's stage rules, which service type Snowflake shows for AI functions, and the month Pardot was renamed.
