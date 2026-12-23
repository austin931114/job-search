# What analyst interviews test at five employers: research, 2026-12-16

A research run on 2026-12-16 asked what data, business, and operations analyst roles are tested on in hiring, for seven target positions: Cisco Sales Operations Analyst (job 2023574, Reston); Freddie Mac Credit Risk Data Analyst Professional (JR17693) and Quantitative Analytics Professional (JR17762), McLean; Capital One Sr. Business Analyst, Global Payment Network (R1007646); Fairfax County Statistical and Data Specialist II (26-01265); and Navy Federal Technical Product Analyst (32243) and System Analyst (34692). It read the employers' careers pages and postings, their filings and regulators' pages, and official documentation for the tools the postings name. It did not search for, and the pages do not use, any real interview question.

## Summary

Only Capital One describes its analyst interview in detail, and its description is cases: a mini case, then a virtual Power Day with two or three more cases, a product strategy conversation, and one or two behavioral interviews, with "a good deal of math". Freddie Mac describes four steps and says to expect technical questions plus behavioral questions tied to its values and competencies. Cisco describes six generic steps that vary by role. Fairfax County describes how its Referred List and panel interviews work and that a selection may include an exercise. Navy Federal's process could only be read through search snippets. No employer publishes a scoring rubric or pass mark.

The postings set the technical content. SQL is named by Freddie Mac (both roles) and implied by Navy Federal and Fairfax data duties; Excel by Freddie Mac and Fairfax; Tableau by Freddie Mac credit risk; Power BI, SPSS, and ArcGIS by Fairfax; Python by Freddie Mac quantitative. The Cisco posting names no data tool; it asks for sales operations, process optimization, program execution, and licensing and order support, and prefers a Secret clearance. So the track puts SQL, statistics, Excel, and BI first, then one domain section per employer.

## How the pages use this

- **Order.** `analyst-prep/index.html` puts four core topics first (SQL, statistics, Excel, BI: about 2 hours 10 minutes), then one block per employer to do before that interview, then behavioral stories.
- **Quiz.** 89 original questions, each with an explanation, a reason for every wrong option, and a source link: SQL 15, statistics 10, Excel 8, BI 8, cases 8, payments 8, credit 15, sales operations 7, requirements and ALM 6, public sector data 4.
- **Scenarios.** 23 items: 6 SQL exercises with sample tables (each model query run in SQLite 3.54 on the sample rows), 4 business cases with numbered steps, 6 data-reading items (3 with charts, all with tables), 2 ordering items, 3 judgment items, and 2 short write-ups.
- **Behavioral drill.** Each employer's values in its own words, 14 original practice prompts mapped to them, a STAR builder with checks, a 2-minute timer, and a story map.
- **Study guide and terms.** 12 guide sections and 65 term cards.
- **Status tags.** The guide marks facts from employer pages, from official documentation, and claims that could not be confirmed.

## Verification status

The deep-research workflow ran three independent checks per claim, but a usage limit stopped 23 of its agents. 17 claims were confirmed by all three checks: the Capital One interview stages and case format, the Discover acquisition and Global Payment Network, the Freddie Mac loan-level dataset definitions, and the Cisco hiring steps. 8 more were read once with their checks failed, and the rest of the 123 extracted claims were read once by one agent. Two follow-up agents then read the employer pages and every citation link directly on 2026-12-16; their reads are single reads. Every quiz and scenario source link was fetched on 2026-12-16; 52 of 56 returned HTTP 200 to a script, and the other 4 (Cisco investor relations, SEC, HHS, Venable) block scripts and were opened in a browser.

No claim in the pages rests only on forums, blogs, or candidate reports. Candidate reports were not used for facts. The Navy Federal interview format rests on search-engine snippets of its FAQ page and is marked as not confirmed.

## Capital One: Sr. Business Analyst, Global Payment Network

- **Process.** Possible automated assessment (communication, customer focus, leadership, problem solving), recruiter phone screen, mini case of about 30 minutes, then a virtual Power Day with two or three more cases, a product strategy conversation, and one or two job fit or "Tell me about a time" interviews on problem solving, influence, and results focus. Some positions have an hour-long virtual knowledge exam. Video is required for virtual interviews. Confirmed 3-0. Sources: [what to expect](https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101), [cracking the BA interview](https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev), [7 case tips](https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101).
- **Case format.** A hypothetical scenario like real work; the answer is a recommendation on what to do and why; process matters as much as the answer; explain in non-technical terms; do not discuss your resume during a case. Confirmed 3-0.
- **Caveat.** These articles are written for students and early-career candidates, who interview for a job family. A senior lateral role may differ; nothing found says how.
- **Values.** "Excellence" (Strategically Bold, Intellectually Rigorous, Responsible) and "Do the right thing" (Vulnerable, Teamwork Mindset, Respectful). Corrected 2026-12-16: the page files Responsible under Excellence. Source: [how we work](https://www.capitalonecareers.com/how-we-work).
- **Business.** Capital One completed its all-stock acquisition of Discover on May 18, 2025 (1.0192 Capital One shares per Discover share; agreement February 19, 2024). The 2025 10-K places the Global Payment Network (Discover Network, PULSE, Diners Club International, Network Partners) in Consumer Banking and reports net discount and interchange fees of $6,443 million for 2025. Source: [2025 10-K](https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm).
- **Regulation II.** The rule text caps large-issuer debit interchange at 21 cents plus 5 basis points, plus up to 1 cent for fraud prevention, for issuers with $10 billion or more in assets ([eCFR](https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-235)). On October 26, 2026 the Eighth Circuit affirmed a district court judgment vacating the 21-cent cap; it does not take effect until the mandate issues ([Venable summary](https://www.venable.com/insights/publications/2026/11/eighth-circuit-vacates-federal-reserves-debit-card)). The pages say "the rule text sets".

## Freddie Mac: Credit Risk Data Analyst and Quantitative Analytics

- **Process.** Apply; Talent Advisor screen; a series of interviews with the hiring leader and team, with technical questions, specific examples, and behavioral questions tied to values and competencies; selection, offer, and reference checks. Source: [recruitment process](https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process).
- **STAR.** Freddie Mac says STAR "is not formally used" there but can be effective. Source: [competency-based interviewing](https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing).
- **Values and competencies.** We are mission driven; We do the right thing; We perform with excellence; We are welcoming. Competencies: Lead, Collaborate, Deliver Results, Focus on Stakeholders, Grow and Develop. Source: [values and competencies](https://careers.freddiemac.com/us/en/values-and-competencies).
- **JR17693.** Single-Family Business Analytics; SQL, Tableau, Excel, PowerPoint, MicroStrategy; credit risk and the mortgage life cycle; two years' experience. **JR17762.** Master's in a quantitative field; Python and SQL; counterparty risk models (EAD, PD, LGD). Corrected 2026-12-16: both were still open on Freddie Mac's Workday job site that day; the "no longer posted" text in the page source is part of the page template.
- **Domain sources.** [Loan-level dataset user guide, July 2026](https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf) (about 56 million loans from 1999 through June 30, 2026; LTV, CLTV, DTI, credit score, delinquency and zero balance codes); [CRT handbook](https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf); [FHFA AB 2013-07](https://www.fhfa.gov/advisory-bulletin/ab-2013-07) on model risk; [FASB CECL summary](https://storage.fasb.org/FASB_in_Focus_Credit_Losses_(6-16).pdf); [FHFA 2027 conforming loan limit](https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027), $855,400 for one-unit homes, announced 2026-11-24.

## Cisco: Sales Operations Analyst

- **Process.** Six steps (Learn; Search and apply; Connect; Prepare; Interview and assessment; What's next). Varies by role; some roles add a third-party assessment; about 2 to 3 weeks; interviews by Webex, phone, or in person, never chat or email. Confirmed 3-0. Source: [how we hire](https://careers.cisco.com/global/en/how-we-hire).
- **Principles.** Think Really Big, Play to Win, Drive Durable Growth. Source: [purpose reporting hub](https://www.cisco.com/c/m/en_us/about/purpose/reporting-hub/people/employee-experience.html).
- **Posting 2023574.** Cisco Workspace for Government; must be a U.S. Person; 5 years' experience or a master's; sales operations, process optimization, program execution; preferred Secret clearance, Smart Licensing, IOS command line, Jira and Confluence. Names no SQL, Excel, BI, or CRM tool. Closed to new applications when checked on 2026-12-23. Source: [posting](https://careers.cisco.com/global/en/job/2023574).
- **Domain sources.** [Trailhead sales forecasting](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce) and Salesforce Help on forecast category mapping and report formats; Cisco's FY2022 results for ARR and RPO.

## Navy Federal Credit Union: Technical Product Analyst and System Analyst

- **Posting 32243.** Vienna; user stories and acceptance criteria; reports and dashboards; core banking platforms (Fiserv, FIS, Oracle), Zafin, MuleSoft, Kafka; agile; "An assessment may be required". Posted 2026-12-03, closing 2026-12-18.
- **Posting 34692.** Not found on 2026-12-16; probably closed.
- **Process.** Not confirmed. Search snippets of the [FAQ page](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs) say required assessments come before an application is complete, interviews may take several rounds, and they are by phone, Teams, or in person. The page renders by script and could not be read directly.
- **Values.** No formal list found. The careers site says "We promote collaboration, camaraderie and fun"; postings say "Make our mission your passion".
- **Domain sources.** [Scrum Guide](https://scrumguides.org/scrum-guide.html); [NCUA interest rate risk framework](https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0) (NEV Supervisory Test, sensitivity to interest rate risk added to CAMELS on April 1, 2022).

## Fairfax County: Statistical and Data Specialist II

- **Process.** Application screened on minimum then preferred qualifications; supplemental answers compared with the application; 10 to 15 applicants on the Referred List; at least half plus one interviewed, usually by a panel of three or more; some selections include an exercise, written test, oral exam, performance test, or assessment center; references before an offer and background checks after. Sources: [hiring process overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview), [application guidelines](https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips).
- **Posting 26-01265.** Family Services, Domestic and Sexual Violence Services; $76,983.71 to $134,721.60; closes 12/18/2026; Power BI dashboards, grant reporting, data quality and governance; Excel, SPSS, Power BI, ArcGIS, survey software; "Panel Interview and may include exercise". Source: [posting](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii).
- **Values.** One Fairfax and the countywide strategic plan; the division's own values include Manage with Data. Source: [division strategic plan](https://www.fairfaxcounty.gov/familyservices/domestic-and-sexual-violence-services/strategic-plan).
- **Structured interviews.** OPM's guide describes the same questions in the same order, a common rating scale, and panels; OPM recommends STAR to candidates. Fairfax does not publish its own scoring. Source: [OPM structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/).

## What the research could not confirm

- Any employer's scoring rubric, pass mark, or question bank.
- Whether Capital One's senior business analyst process matches its student and early-career articles.
- Navy Federal's interview stages and values from a direct read; job 34692.
- Fairfax County's official class specification for Statistical and Data Specialist II (the class plan confirms grade S26; no specification text was found).
- Whether Cisco's role includes any assessment, and of what kind.
- Whether Freddie Mac's technical questions are live exercises, take-home work, or discussion.
- The US Federal Reserve's SR 26-2 (April 17, 2026) on model risk was read once and is not used in the pages.

## Open questions for the candidate

- Ask each recruiter what the technical part looks like: a live SQL or Excel exercise, a case, or discussion.
- For Capital One, ask whether the senior role uses the same case format and whether a knowledge exam applies.
- For Navy Federal, ask which assessment applies to 32243.
- Recheck the Regulation II status before a Capital One interview.
