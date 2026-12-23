# HR and benefits data, and other BI tools: working notes (2026-12-23)

Notes for the session gaps-data-biz, written by the writer of these two topics. The drafts are the part files `hrdata.json` and `bitools.json` in the session's scratch folder; the coordinator merges them into `site/data/guide/gaps-data-biz.js` and the matching question, term and exercise files. Both parts pass the session's validator ("No problems found.").

The coordinator built a first version of the HR part into the site at about 18:37 on 2026-12-23. After that build the HR part changed (see "Corrections after the first build"), so it needs one more build.

## HR and benefits data

- Subject: `hr-data` (new, group biz), "HR and benefits data: recruiting funnels, headcount plans and enrollment". Quiz topic: `hrdata`.
- Section `gdb-hrdata`, "HR data: recruiting funnels, headcount against plan, and small groups": analyst More important, data-ai Less important. 12 sources.
- Section `gdb-hrdata-benefits`, "Benefits data: eligibility files, enrollment and open enrollment": solutions More important. 8 sources.
- Questions: `gdb-hrdata-01` to `gdb-hrdata-05` (analyst More important), `gdb-hrdata-06` to `gdb-hrdata-08` (solutions More important).
- Terms: `job-requisition`, `time-to-fill`, `time-to-hire`, `offer-acceptance-rate`, `requisition-aging`, `minimum-group-size`, `eligibility-file`, `enrollment-rate`, `open-enrollment`, `benefits-broker`.
- Exercise: `gdb-hrdata-x1` (sql): time to fill, offer acceptance and aging by team. The model answer was run in sqlite3 3.54.0 on exactly the exhibit's rows (the brief says 3.51; the installed version is 3.54.0), and the result in the part is its real output. The wrong versions named in the explanation were run too: joining offers first gives Revenue 56.0 days instead of 52.5, and aging on an empty filled date gives Finance 43.0 days instead of 36.0.

### Why the tags

- analyst, More important: Hilton, Analyst, Workforce Insights & Analytics (applied 2026-12-22). The posting asks for weekly and monthly reporting on workforce and recruiting metrics, data definitions and audits, and calls the data confidential; it requires Excel with pivot tables and VLOOKUP and would like SQL, Power BI or Tableau, Oracle HCM, Oracle Recruiting Cloud, OTBI, and familiarity with headcount, hiring, turnover and workforce forecasting. The card's process section says 4 of 9 Hilton analyst and HR data reports (2023 to 2026) describe a small data set analyzed and presented to the team, one of them a 2023 take-home.
- data-ai, Less important: Deepgram, People AI Operations Specialist (applied 2026-12-23) names Ashby, BambooHR, Lattice, Pave and Carta; its card only guesses at a SQL task on a people metric. The live subject `ipaas` already covers how a hire moves between those systems, so the section links it.
- solutions, More important: Maven Clinic, Client Success Operations Manager (applied 2026-12-23). The posting drives enrollment toward annual targets, owns quarterly reporting for all Client Resources clients and analyzes engagement with monthly webinars. The card expects the hiring manager video interview to probe that reporting, and lists Analytics among the partners in the three cross-functional interviews (inferred from the posting).

### Sources (all read 2026-12-23 unless noted)

- [Oracle Fusion HCM Analytics: HCM Talent Acquisition metrics, 26R2](https://docs.oracle.com/en/cloud/saas/analytics/26r2/fahia/hcm-talent-acquisition-do-not-remove-from-pub-metrics.html): time to fill (and the version minus suspended time), time to hire, applicant time to hire, offer acceptance rate, requisition open since, drop-off rate, hires by source.
- [Oracle Recruiting: Create a Candidate Selection Process](https://docs.oracle.com/en/cloud/saas/talent-management/faimh/create-a-candidate-selection-process.html): the required Offer and HR phases (HR last), the two required end states of every phase, pipeline processes without Offer and HR ("no hiring occurs"), contexts (locations, organizations, job families, job functions, recruiting types) and the default process for a recruiting type.
- [Oracle Recruiting: Configure Job Offers to Respect Requisition Headcount](https://docs.oracle.com/en/cloud/saas/talent-management/faimh/configure-job-offers-to-respect-requisition-headcount.html): when a requisition counts as full, and the privilege to extend offers anyway.
- [OPM: Guidance on Time-to-Hire Under the Merit Hiring Plan](https://www.opm.gov/chcoc/latest-memos/guidance-memorandum-on-time-to-hire-under-the-merit-hiring-plan.pdf), dated 2026-09-30: all hiring within 80 calendar days, 66 days from a validated need to a tentative offer, entry on duty within 14 days of acceptance, hiring models of about 46, 59 and 66 days, and continued time-to-hire reporting. The site does not name the memo's signer.
- [BLS: JOLTS technical note](https://www.bls.gov/news.release/jolts.tn.htm) and [BLS: JOLTS definitions](https://www.bls.gov/jlt/jltdef.htm): the job openings rate (openings divided by employment plus openings) and the three conditions for an opening.
- [Microsoft Learn: Viva Insights privacy settings](https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings), updated 2025-11-20: a minimum group size of at least 5 for reports and group comparisons.
- [Department of Labor: OFCCP](https://www.dol.gov/agencies/ofccp): Executive Order 14173 revoked Executive Order 11246 on 2025-01-21, the wind-down to 2025-04-21, and Section 503 and VEVRAA still in effect.
- [Federal Register, 2026-08-21: Rescission of Executive Order 11246 Implementing Regulations](https://www.govinfo.gov/content/pkg/FR-2026-08-21/html/2026-17114.htm): effective 2026-10-26; rescinds 41 CFR parts 60-1, 60-2, 60-3, 60-4, 60-20, 60-40 and 60-50, changes 60-30 and removes 60-999. Only the first part of this long page was read.
- [Federal Register, 2026-12-11: EEOC final rule, Removal of Reporting Requirements](https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25183.pdf): EEO-1 to EEO-6 reporting rescinded, effective 2027-02-09; no 2025 EEO-1 collection opened and none required for 2025 or later; general record rules kept; requests to restore a non-binary option declined. The site does not name the rule's contact person.
- [EEOC: EEO Data Collections](https://www.eeoc.gov/data/eeo-data-collections): the 2024 EEO-1 collection is closed. The 2024 Component 1 instruction booklet (binary sex categories only; open 2025-05-20 to 2025-06-24; who must file) was read from a law firm's copy, because the EEOC's own booklet link now redirects to this page.
- Hilton posting, job 232177 on Hilton's Oracle Recruiting Cloud site, read through the copy saved in `career-data/jds/` on 2026-12-22.
- [Maven: Eligibility Access and Company Utilization FAQ](https://info.mavenclinic.com/hubfs/Maven%20Access%20%26%20Utilization%20FAQ.pdf): CSV with a header row and the field names, one row per employee, SFTP or a secure web portal, processing within an hour, weekly full-population files, leavers removed on their last day but keeping a program already started until its end, employees who elect COBRA staying on the file, and which programs are subject to COBRA.
- [Maven: Member Access and Eligibility, Employer FAQ](https://info.mavenclinic.com/hubfs/Client%20Success/Digital%20CS-%20Employer%20Resource%20Hub/Employer%20Hub%202.0%20FAQs_AccessEligibility.pdf): matching on name, work email and date of birth, the common errors, up to a week for new additions, weekly files around open enrollment.
- [Maven: Client Success Operations Manager posting](https://job-boards.greenhouse.io/mavenclinic/jobs/8981446002) and [Maven for Consultants](https://www.mavenclinic.com/lp/mc/for-consultants): enrollment targets, quarterly reporting, webinars, channel and payer partners; design options from care management to carve-out administration and the outcome claims.
- [Department of Labor: Field Assistance Bulletin 2021-03](https://www.dol.gov/agencies/ebsa/employers-and-advisers/guidance/field-assistance-bulletins/2021-03): broker and consultant pay disclosure to group health plans at $1,000 or more expected, effective 2021-12-27.
- [Department of Labor: HIPAA FAQs for workers](https://www.dol.gov/sites/dolgov/files/EBSA/about-ebsa/our-activities/resource-center/faqs/hipaa-consumer-faqs.pdf): special enrollment requests within 30 days of a marriage, birth, adoption or loss of coverage, or 60 days for Medicaid or CHIP. First seen as a search summary, then read from the PDF itself.
- [IRS Notice 2025-15](https://www.irs.gov/pub/irs-drop/n-25-15.pdf) and [IRS: Instructions for Forms 1094-C and 1095-C](https://www.irs.gov/instructions/i109495c): the Paperwork Burden Reduction Act (Public Law 118-167, 2024-12-23) lets an employer post a notice and send Form 1095-C within 30 days of a request; for 2026 forms the notice is due 2027-03-02.

### Could not confirm, or read only second hand

- "Applicant flow data" as the name for what Executive Order 11246 plans used: not found in a primary source, so the site says only "affirmative action plans for women and minorities".
- The OPM memo's milestones as first read (66 days, then 2 days to accept, then 14 days to start) add up to 82, more than the 80-day standard, and the text extraction of that sentence was incomplete. The site gives the 80-day standard and the 66-day and 14-day milestones and does not add them up.
- The optional non-binary reporting in EEO-1 collections before 2024: only law firms' summaries say so. The site says that.
- The 2026-08-21 rule calls itself a final rule in one place and an interim final rule in another, so the site calls it a rule.
- Section 503 and VEVRAA: the OFCCP page says they remain in effect; the 2026-08-21 rule mentions separate rulemakings for procedures they share. Not followed further.
- Maven's terms for brokers and consultants (referral or commission): its consultant page shows none.

### Left out

- A workforce forecasting method (attrition curves, hiring plans by month): no Hilton report describes a forecasting exercise.
- SHRM definitions: Oracle, OPM, BLS and Microsoft gave primary ones.
- Oracle's phase and state names beyond the required ones: not confirmed.
- The buyers inside the employer (HR, Benefits and Finance) and whitespace: `renewals` covers them, so the benefits section links it.

### Study sheets

- data-analyst, case: More important. Hilton's case gives a small data set to analyze and present.
- data-analyst, takehome: Less important. One Hilton analytics report, from 2023, was a take-home case.
- data-analyst, test: Less important. Hilton requires Excel and names SQL, but no candidate reports a timed test.
- implementation, customer: More important. Maven's hiring manager is expected to probe quarterly client reporting.
- implementation, takehome: Less important. Some Maven loops add a take-home case.
- ai-eng, test: Less important. Deepgram's card only guesses at a task on people data.

### Card items

- Hilton: recruiting funnel metrics, yes; headcount plan against actual, partly (no forecasting method); hiding small groups in HR reports, yes; Oracle Recruiting Cloud basics, yes.
- Maven: eligibility files, enrollment and engagement rates, open enrollment and benefits brokers, yes; the HR, Benefits and Finance buyers are in `renewals`.

### Corrections after the first build

Checked against the sources after the 18:37 build: every selection process except a pipeline one has the Offer and HR phases (not every process); a pipeline requisition is one where no hiring occurs (the earlier "jobs that open often" was not in Oracle's text); the list of contexts and the default per recruiting type now follow Oracle's wording; the COBRA sentence now says what Maven's FAQ says (an employee who elects COBRA stays on the file); special enrollment is now worded as the Department of Labor words it; broker disclosure applies when $1,000 or more is expected; the EEOC "has not opened" a 2025 collection; the made-up new hire is "they"; four questions got answer options of more even length; OPM, EEOC, EEO-1, ERISA, HIPAA, CHIP, SFTP and CSV are now explained where they first appear; and one sheet (implementation, takehome) and two suggested links in other subjects were added.

## Other BI tools

- Subject: `bi-other` (new, group data, after `looker`), "Other BI tools: Domo, Hex, Sigma and ThoughtSpot". Quiz topic: `bitools`.
- Section `gdb-bitools`, "Other BI tools: Domo, Hex, Sigma and ThoughtSpot, piece by piece": analyst More important; bi-ae, solutions and data-ai Less important. 22 sources.
- Questions: `gdb-bitools-01` and `gdb-bitools-02` (analyst More important), `gdb-bitools-03` (bi-ae and solutions Less important), `gdb-bitools-04` (analyst Less important), `gdb-bitools-05` (data-ai Less important).
- Terms: `beast-mode`, `magic-etl`, `personalized-data-permissions`, `hex-threads`, `notebook-agent`, `spotter`, `liveboard`.
- No exercise: no card describes a hands-on round in these tools. The example's SQL check was run in sqlite3 on its made-up rows (shares of $6,000, $3,600 and $2,400 that add back to $12,000).

### Why the tags

- analyst, More important: Acquia, Cloud Financial Analyst (FinOps) (applied 2026-12-23) asks for Domo and CloudZero dashboards as the single source of truth for cloud cost, and the card's process section expects the hiring manager meeting to probe Domo among the gaps.
- bi-ae, Less important: Coinbase, Data Analytics Engineer (applied 2026-12-18) names Hex, Looker or Tableau; Carrot (applied 2026-12-22) names DOMO among four tools; BaubleBar (applied 2026-12-22) names Sigma among four.
- solutions, Less important: Lattice, GTM Engineer (applied 2026-12-23) names Looker, Tableau, Hex or Sigma; Appfire, Customer Success Manager (applied 2026-12-23) names Salesforce and Sigma.
- data-ai, Less important: Bold Orange, Snowflake Data Engineer (applied 2026-12-22) names Sigma or ThoughtSpot among five BI tools.
- Best Friends Animal Society names Sigma but is only Evaluated, so it adds no tag.

### Sources (all read 2026-12-23)

Domo's documentation answers automated fetches with HTTP 405, so its pages were read in the desktop app's built-in browser. Progress Software's release refused an automated fetch (HTTP 403) and was read the same way.

- [Domo: Glossary](https://www.domo.com/docs/s/article/360043427453) (last modified 2026-05-27): DataSet, DataFlow, card, page, Analyzer, Data Center, connector, Workbench.
- [Domo: Getting Started for Data Engineers](https://www.domo.com/docs/s/article/Getting-Started-for-Data-Engineers) (2026-05-27): files, more than 1,000 connectors, Workbench, federated sources, certification, SQL DataFlows.
- [Domo: Manage Your Federated Data Connection](https://www.domo.com/docs/s/article/360042932974) (2026-11-24): queries run in the customer's database; Cloud Integrations are recommended for Snowflake, BigQuery, Redshift and others.
- [Domo: Create a Magic ETL DataFlow](https://www.domo.com/docs/s/article/360055259234) (2026-11-06): input and output DataSets, tiles, manual runs until a trigger is set, PDP only on outputs.
- [Domo: Write Formulas in Magic ETL](https://www.domo.com/docs/s/article/360044258533) (2026-11-10): Add Formula works row by row; aggregates go in Group By.
- [Domo: Create a Beast Mode Calculation](https://www.domo.com/docs/s/article/360043429913) (2026-12-04): calculated fields in Analyzer, saving to the DataSet, heavy calculations better in a DataFlow.
- [Domo: Beast Mode FAQs](https://www.domo.com/docs/s/article/360043430053) (2026-11-13): Beast Modes run only in cards, cannot be certified, are shared through the DataSet, and work on one record or one card group at a time.
- [Domo: Beast Mode FIXED Functions](https://www.domo.com/docs/s/article/4408174643607) (2026-05-27): totals at a chosen level and percent of total. This is why the section does not repeat the FAQ's older line that Beast Mode cannot do a percent of total.
- [Domo: Certify Cards and DataSets](https://www.domo.com/docs/s/article/360043430613) (2026-11-24): company and department certification, approval processes, none enabled by default.
- [Domo: Pricing](https://www.domo.com/pricing): unlimited users, credit-based pricing, no per-seat fees.
- [Domo: Consumption Supplemental Terms](https://www.domo.com/consumption-terms) (last updated 2026-10-07): credits for data loads, DataFlow runs and stored rows, the daily caps, card loads as a yearly allowance, and AI chat moving into AI Pro on 2026-11-01.
- [Domo: Domo AI Pro](https://www.domo.com/product/new-features/domo-ai-pro) (September 2025): AI Pro priced by consumption from 2025-10-01; the Beast Mode, SQL and Magic ETL formula assistants stay free.
- [Progress Software: Completes Acquisition of Domo's AI and Data Platform Business](https://investors.progress.com/news-releases/news-release-details/progress-software-completes-acquisition-domos-ai-and-data) (2026-09-22): substantially all assets of Domo's AI and data platform business, for $400 million. domo.com still carries the Domo name, with a banner about the purchase.
- [Hex: AI overview](https://learn.hex.tech/docs/getting-started/ai-overview), [Hex: Threads](https://learn.hex.tech/docs/explore-data/threads), [Hex: SQL cells](https://learn.hex.tech/docs/explore-data/cells/sql-cells/sql-cells-introduction), [Hex: Apps](https://learn.hex.tech/docs/share-insights/apps/apps-introduction): the former Hex Magic name, the agents, Threads on all plans for Explorers and up, SQL results as dataframes, apps as published cells.
- [Hex: Fall 2025 launch](https://hex.tech/blog/fall-2025-launch/) (2025-10-01) and [Hex: A new era for Hex and data](https://hex.tech/blog/hex-new-era/) (2026-10-27): Notebook Agent launched weeks before October 2025, Threads in public beta, Magic first released in February 2023, Hex 4.0 as a rewrite for agents, a $100 million round.
- [ThoughtSpot documentation: Spotter, 26.12.0.cl](https://docs.thoughtspot.com/cloud/26.12.0.cl/spotter) and [ThoughtSpot: Liveboard](https://www.thoughtspot.com/glossary/liveboard): Spotter built on search, tokens checked against the semantic model then SQL, Spotter 3 and Spotter Classic, the Liveboard side panel.
- [Acquia: Cloud Financial Analyst (FinOps) posting](https://job-boards.greenhouse.io/acquia/jobs/8488139), saved copy of 2026-12-22, and the other postings' saved copies in `career-data/jds/`.

### Could not confirm

- When Domo moved from seats to credits: its pages give no date, so the site gives only the December 2026 state.
- The price of a Domo credit: set in each contract.
- The exact month Hex renamed Hex Magic: its documentation says only "formerly".

### Left out

- Mode, Metabase and Qlik: no saved posting names them; `worktools` covers Metabase.
- CloudZero, AWS Cost Explorer and the Cost and Usage Report: the live subject `cloud-cost` covers them, so the section links it.
- Domo Everywhere, App Studio, Workflows and Jupyter: no posting or round asks for them.
- Sigma beyond one line: `worktools` covers it.
- ThoughtSpot's older names: they changed before 2025.

### Study sheets

- data-analyst, tech: More important. Acquia's hiring manager is likely to probe Domo.
- analytics-eng, tools: Less important. Carrot, BaubleBar and Coinbase name Domo, Sigma and Hex.
- data-eng, tech: Less important. Bold Orange names Sigma and ThoughtSpot.

### Card items

- Acquia, "cloud cost tools and Domo's own features": partly. Domo is covered here; the cloud cost tools are in `cloud-cost`.
- Coinbase, "Hex": yes.

## Changes suggested in existing site text

- `worktools` (`site/data/guide/posting-skills.js`, card `psk-tools`): its evidence says the research checked no Domo product facts. Once `bi-other` is live, point to it for Domo, Hex and ThoughtSpot and drop that clause.
- `gov`: link `hr-data` from its small cell and complementary suppression text, since the same rule applies to HR reports.
- `renewals`: link `hr-data` from the Maven part on the enrollment rate, for the eligibility file under it.
