# Shift5, Revenue Operations Specialist (tracker #175): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/shift5-revenue-operations-specialist.md`. Inputs read: evaluation report `career-data/reports/175-shift5-2026-12-23.md`, JD file `career-data/jds/175-2026-12-23_shift5_revenue-operations-specialist.md`, the shared brief, `site/data/subjects.js`, `site/data/paths.js` (study sheet `bizops`), `site/data/interview/revops-topics-1.js` (topics `loop`, `govpipe`, `capture`, `feddata`, `leaveout`) and a grep of `site/data/` (the site says nothing about Shift5). Repo notes that mention Shift5: `research_notes/Solutions GTM question bank/jd_depth.md` (group (d), GTM and revenue operations; "3+ years") and `research_notes/Online assessments and screening tests/employers-p-to-z.md` (no test found).

- Posting: Greenhouse job 6261970004, requisition 261, department General & Administrative, "Rosslyn, VA or Remote" (office "Remote/HQ"); base $90,000 to $120,000 plus a bonus program and equity; posted 2026-11-16 and still listed 2026-12-23; cover letter required; the form asks only work authorization and sponsorship (as of 2026-12-23; [posting](https://job-boards.greenhouse.io/shift5/jobs/6261970004), report 175).
- Legitimacy: High Confidence (report 175, section G).
- Clearance and export control: none in the posting or the form (read 2026-12-23). See section 6.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Shift5 publishes no interview process. Candidate reports, all for engineering or analytics roles and mostly from 2020 to 2024, describe 3 to 5 rounds: a recruiter screen, the hiring manager, a team or technical panel (often with a take-home), and a final with the CEO or an engineering executive. Reported length runs from 4 weeks to 2 months, with gaps of 1 to 2 weeks between rounds. No report covers a revenue operations or other business role.

### Cited Findings
- The careers page does not describe a hiring or interview process; it links to roles on Greenhouse (as of 2026-12-23; [Shift5 careers](https://shift5.io/careers)).
- One reviewer: a recruiter review first, then the hiring manager and a technical panel with several people, then a final interview with the chief executive; called "quick and fairly basic", with the take-home assignment as the most interesting part (dated 2024 in one summary, undated in another) [candidate reports only] ([Glassdoor RVW48641028](https://www.glassdoor.com/Interview/Shift5-Interview-E3512335-RVW48641028.htm), search summaries; Glassdoor blocks direct reading, so the ID behind each summary is not confirmed).
- A candidate who applied through a recruiter in June 2024 said the process took 4 weeks [candidate reports only] (Glassdoor search summary, 2024).
- Another candidate: 2 months from application to rejection, five rounds, "sometimes with 1-2 weeks of no communication between rounds"; a candidate was declined after the final round because the company wanted someone more senior (possibly the same person) [candidate reports only] (Glassdoor search summaries, undated).
- Interview Query's Shift5 software engineer guide, built from one candidate report: recruiter phone screen, manager, prospective team, a tech challenge, then a final with an engineering executive; it says the manager and team rounds focus on long-term fit and expectations more than algorithmic coding [candidate reports only; third-party summary] (as of 2026-12-23; [Interview Query](https://www.interviewquery.com/guides/shift5-software-engineer)).
- One candidate received a Codility test after applying [candidate reports only] (Glassdoor search summary, undated).
- A 2025-dated Glassdoor review reports a negative experience, with sparse text [candidate reports only] (Glassdoor search summary).

### Inferences
- Likely loop for this seat: recruiter (pay, remote or Rosslyn, start date), the hiring manager (probably on the Growth side, which the JD says this role partners with), a panel with Growth, Finance or Contracts people, perhaps a short exercise (a pipeline dashboard or a CRM clean-up), and a final with a senior leader. In a company of about 100 people, the final may again be the CEO. Plan for 4 to 8 weeks.
- The cover letter is required, so the hiring manager will likely open with it. Have a plain line ready on the Salesforce, federal sales and enablement gaps the report flags.

### Gaps
- No report for any Shift5 business, sales or operations role. No published time to offer. Whether a take-home or a test is used for this role: no reports either way.

## 2. What each round tests (reports counted in Coverage)

### Takeaway
Reports show that Shift5 checks mission fit (why defense and operational technology), your background in depth, and practical work (a take-home rather than puzzles). For this role the JD adds the real bar: building a Salesforce CRM around government contracting, Tableau revenue dashboards, data hygiene, and sales enablement (playbooks, SLAs, training) without authority over the sellers.

### Cited Findings
- Mission fit: a 2020 candidate was asked why they wanted to work there, implying how they felt about working at a defense contractor; Interview Query advises being ready to explain why the defense and OT domain appeals [candidate reports only] (Glassdoor search summary, 2020; [Interview Query](https://www.interviewquery.com/guides/shift5-software-engineer)).
- Background depth: "Tell me about your development background" [candidate reports only] (Glassdoor search summary, undated).
- Practical work: a 2021 software engineer take-home to write an HTTP echo service in Flask; the 2024 reviewer found the take-home the most interesting part [candidate reports only] ([Glassdoor Software Engineer page](https://www.glassdoor.ca/Interview/Shift5-Software-Engineer-Interview-Questions-EI_IE3512335.0,6_KO7,24.htm), search summary).
- JD duties: "Maintain and mature our current CRM in Monday.com while assessing, auditing, and implementing the CRM tech stack for scale"; dashboards "to track pipeline health, forecasting, and revenue performance"; "present data-backed recommendations to leadership"; "developing sales playbooks, establishing internal SLAs, and leading ongoing sales training"; integration of the GTM stack "across sales, marketing, and product marketing" (as of 2026-12-23; [posting](https://job-boards.greenhouse.io/shift5/jobs/6261970004)).
- JD requirements: "3+ years of experience in Revenue Operations"; "Deep hands-on experience building and managing Salesforce CRM instances (Salesforce Administrator experience or certifications strongly preferred)"; "dashboards, reports, and data models in Tableau"; "Strong familiarity with government contracting, Federal/GTM tools (e.g. TechnoMile, GovWin, Usul, Belisar, Monday.com ...)"; influence "sales teams without direct reporting authority" (same source).
- JD success measures: a CRM "architected ... around government contracting workflows"; "100% data integrity and compliance across gating, pricing structures, contract execution, and customer handoffs" between RevOps, Growth, Contracts and Finance; SLAs "like marketing-to-sales handoffs" (same source).
- The site's own count for this job family: a case in 16 of 21 process descriptions, a take-home in 9, a walkthrough or presentation in 7, a timed SQL or Excel test in 1 (`site/data/paths.js`, sheet `bizops`; `site/data/interview/revops-topics-1.js`, topic `loop`).

### Inferences
- Expect the hiring manager to test the Monday.com to Salesforce question directly: what you would audit, what you would move, and in what order. Expect a "build me the first pipeline dashboard" discussion, with stages, forecast categories and how federal deals differ (long cycles, contract vehicles, fiscal-year timing).

### Gaps
- No report shows a Shift5 case, take-home or presentation for a business role.

## 3. Reported questions and follow-up depth

### Takeaway
Only a few Shift5 questions are reported, and none for a business role: why defense, your background, and a practical take-home. Follow-up depth is not described in any report found. 1point3acres and other Mandarin sources had no Shift5 posts (the hits were for Sift, a different company).

### Cited Findings
- "Why do you want to work here?", with the implied follow-up of how you feel about working at a defense contractor (2020). Depth: one follow-up implied [candidate reports only] (Glassdoor search summary).
- "Tell me about your development background" (undated). Depth: not reported [candidate reports only] (Glassdoor search summary).
- Take-home: an HTTP echo service in Flask (software engineer, 2021). Follow-up: the 2024 reviewer says the take-home was the most interesting part; no report says whether it was discussed in a later round [candidate reports only] (Glassdoor search summaries).
- A Codility test after applying (role and date not given). Content not reported [candidate reports only].
- Mandarin sources: "Shift5 面经" searched once (2026-12-23); 1point3acres results were about Sift, a different company; nothing on Shift5.

### Inferences (questions [inferred from JD], with likely follow-up chains)
- "Our CRM is in Monday.com. How would you decide whether and how to move to Salesforce?" Likely chain: what you audit first (objects, fields, who uses what, reports people rely on); how you keep history (closed deals, activities); cutover plan and training; how you measure adoption [inferred from JD].
- "Build the first pipeline dashboard for leadership in Tableau. What is on it?" Likely chain: stage definitions and exit criteria; weighted versus category forecast; aging deals; how federal deals with long cycles and option years distort win rate; where the data comes from and how you keep it clean [inferred from JD].
- "How would you track a federal opportunity from early capture to award in the CRM?" Likely chain: qualification gates and probability of win; contract vehicle and prime or subcontract role; sources such as GovWin and SAM.gov; how contracts and finance hand-offs are tracked [inferred from JD].
- "Write the SLA for marketing-to-sales handoffs." Likely chain: what counts as a qualified lead; response time; what happens on a breach; the report that shows it [inferred from JD].
- "Tell me about a time you got a team that did not report to you to change how they work." Likely chain: what resistance looked like; the data you used; what you would do differently [inferred from JD].
- "Why Shift5, and why defense?" Likely chain: what you know about operational technology and the NGC2 work; comfort with a mission-first culture [inferred from JD and the reported 2020 question].

### Gaps
- No reported follow-up chains exist for any role at Shift5.

## 4. Values and the behavioral round

### Takeaway
Shift5 names three values on its careers page: Mission-First Mindset, Relentless Innovation and Data-Driven Precision. It says it hires "low-ego, high-horsepower individuals". The behavioral round is not described in any report; mission fit is the one theme reported.

### Cited Findings
- Values (careers page, as of 2026-12-23; [Shift5 careers](https://shift5.io/careers)):
  - Mission-First Mindset: "We exist to protect the servicemembers who defend our nation and secure the critical systems that keep our economy moving."
  - Relentless Innovation: "We're motivated by the challenge of solving the toughest problems facing transportation and defense industries."
  - Data-Driven Precision: decisions are rooted in data so that the team and its stakeholders have the best information when lives and missions are at stake (paraphrase; the fetch tool did not return the exact sentence).
- Culture wording: "a group of doers from a variety of backgrounds across both public and private sectors"; hires "low-ego, high-horsepower individuals"; "Forged in America. For America." (same source).
- The company page repeats the tagline "Operational Intelligence for the Modern Age" and the same values (as of 2026-12-23; [Shift5 company](https://shift5.io/company)).

### Inferences
- Map stories to the three values: Mission-First (work where users' safety or operations depended on your data), Relentless Innovation (a system you built from nothing), Data-Driven Precision (a data quality fix that changed a decision). Data-Driven Precision fits this candidate's data quality work best.

### Gaps
- No report describes a separate behavioral round or a values rubric.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Shift5 is a Rosslyn, Virginia company of about 100 people that captures and analyzes data from the onboard data buses of military and commercial vehicles. It raised a $75M Series C in September 2025, replaced its founding CEO with an interim (January 2026) and then permanent CEO (June 2026), formalized a C-suite after its best first quarter, and won a $99M Army IDIQ for Next Generation Command and Control (NGC2) in October 2026. This role sits in General & Administrative and builds the revenue engine the new Chief Growth Officer's federal sales team runs on.

### Cited Findings
- What it does: "the data platform for onboard operational technology (OT)", delivering "cybersecurity, predictive maintenance, and compliance capabilities" for defense and commercial fleets (as of 2026-12-23; [posting](https://job-boards.greenhouse.io/shift5/jobs/6261970004)). The platform page says it reads MIL-STD-1553, ARINC 429, 717 and 664, CAN and gigabit Ethernet; it captures passively; outputs run from near-real-time alerts to post-mission forensics and a fleet dashboard; hardware includes the Manifold 4, Manifold 10 (110 channels, for commercial aviation) and a bus interface card with up to 12 channels (as of 2026-12-23; [Shift5 platform](https://shift5.io/platform)).
- Founding: founded 2019 by "Former officers who stood up U.S. Army Cyber Command and pioneered modern weapons system cyber assessments"; Josh Lospinoso is listed as "Founder"; $185M in venture funding; 100+ employees across five time zones; partners named include Carahsoft, Booz Allen, Boeing and ForeFlight; sectors are aviation, ground, maritime and rail (as of 2026-12-23; [Shift5 company](https://shift5.io/company)).
- HQ: 1100 Wilson Blvd, Ste 2100, Rosslyn VA; teams are Product Engineering, Value Engineering, Go-to-Market and General & Administrative (as of 2026-12-23; [Shift5 careers](https://shift5.io/careers)).
- Series C: $75M announced 2025-09-03, led by Hedosophia, with Insight Partners, Booz Allen Ventures, AE Industrial and others; uses named include R&D and scaling go-to-market operations (as of 2025-09-03; [Shift5 release](https://shift5.io/shift5-raises-75-million-series-c/)). Earlier: a $50M Series B led by Insight Partners in 2023 ([SecurityWeek](https://www.securityweek.com/ot-security-firm-shift5-raises-50m-protect-planes-trains-and-tanks-cyberattacks/amp/)). An aggregator puts the post-Series C valuation near $591M (unverified).
- CEO change: on 2026-01-26 Shift5 named Toby Magsig, a former L3Harris executive with a 26-year Army career, President and Interim CEO; co-founder Josh Lospinoso moved to longer-term planning and the board (as of 2026-01-26; [Shift5 release](https://shift5.io/insights/shift5-appoints-l3harris-executive-toby-magsig-president-and-interim-ceo)). In June 2026 the board made Magsig permanent CEO ([Washington Technology, 2026-06](https://washingtontechnology.com/companies/2026/06/shift5s-board-stays-magsig-names-him-full-time-ceo/414381/)).
- Leadership team: "Shift5 Formalizes Executive Leadership Team Following Best Q1 in Company History" created a Chief Growth Officer (federal sales, marketing and external affairs), a CFO (finance, accounting, business operations and capital strategy), a Chief Strategy Officer and a new Chief Legal Officer for government contracting and compliance (as of 2026-06; [Shift5 release](https://shift5.io/insights/shift5-formalizes-executive-leadership-team)). Names below CEO are left out on purpose.
- NGC2: on 2026-10-15 Shift5 announced a $99M contract to support the Army's Next Generation Command and Control; it feeds vehicle and weapon-system data through Anduril's Lattice; the Army received nine bids; the award creates a direct contract between Shift5 and the Army (as of 2026-10-16; [Tectonic](https://www.tectonicdefense.com/shift5-scores-99m-idiq-for-ngc2/), [HigherGov](https://www.highergov.com/news/shift5-wins-up-to-99-million-army-commercial-offe-6492286/)).
- Other 2026 items on the insights page: a 12-month Army prototyping contract on predictive sustainment with Gallatin AI and Chariot Defense; a partnership with Air; a CSfC listing; a Raglan partnership on vehicle cyber and electronic warfare defense, shown at SOF Week 2026 (May); a Rune Technologies partnership on predictive logistics (June). Earlier items include an F-16 contract, NIAP certification for full drive encryption, Fast Company's 2025 list (#2 in Security), a Boeing ANSP compliance service and AWS Partner Network membership (as of 2026-12-23; [Shift5 insights](https://shift5.io/insights)).
- Carahsoft partnership: an Executive Gov article dated 2024-11; a search summary placed it in January 2026; the dates conflict ([Executive Gov](https://www.executivegov.com/articles/shift5-carahsoft-ot-partnership)).

### Inferences
- The timing fits the role: new growth leadership, a large Army contract, and Series C money for "scaling go-to-market operations" all point to a company building its revenue process for the first time. The JD's "stand up core RevOps enablement functions" says the same.

### Gaps
- No public revenue figures. Who the role reports to is not stated.

## 6. Clearance, citizenship and export control

### Takeaway
This posting has no clearance, citizenship, ITAR, EAR or "U.S. person" wording, and the form asks only work authorization and sponsorship. Several other Shift5 jobs do ask for clearances. A green card holder counts as a "U.S. person" under ITAR, so export control alone would not exclude this candidate.

### Cited Findings
- The Revenue Operations Specialist posting and form: no clearance, citizenship, export-control or "U.S. person" wording (read 2026-12-23; [posting](https://job-boards.greenhouse.io/shift5/jobs/6261970004), report 175).
- Other Shift5 postings on the same board ask for "eligibility for clearance" with TS/SCI preferred (Senior Reverse Engineer), a Secret clearance or the ability to obtain one (Senior Technical Project Manager), an active Secret (Solutions Engineer) and an active clearance (Systems Engineer) (as of 2026-12-23; [Greenhouse API with content](https://boards-api.greenhouse.io/v1/boards/shift5/jobs?content=true)).
- ITAR defines "U.S. person" to include a lawful permanent resident (22 CFR 120.62; [Cornell LII](https://www.law.cornell.edu/cfr/text/22/120.62)). The definition has not changed in substance in years.

### Inferences
- If a recruiter raises clearance, the honest answer is that the candidate is a permanent resident who cannot hold a clearance but is a U.S. person for export control. Ask whether any part of the job needs access to classified data or spaces.

### Gaps
- None for the posting itself. Whether the job could later require a clearance is unknown.

## 7. Five questions to ask

1. "What is in Monday.com today, and what is the timeline and budget for Salesforce?" (JD: assess, audit and implement the CRM stack.)
2. "How does the NGC2 award change pipeline tracking: task orders under the IDIQ, or a new motion?" ([Tectonic](https://www.tectonicdefense.com/shift5-scores-99m-idiq-for-ngc2/)).
3. "Who owns the forecast today, and which number does leadership trust least?" (JD: "predictable forecasting".)
4. "How do commercial deals in aviation and rail fit into the same CRM as federal deals?" ([Shift5 company](https://shift5.io/company)).
5. "Which GovWin, Usul or Belisar tools are you already paying for, and which would this role pick?" (JD tool list.)
- Spare: "Who does this role report to, and how does it work with the Chief Growth Officer's team?" ([Shift5 release](https://shift5.io/insights/shift5-formalizes-executive-leadership-team)).

## 8. Site topics to study, and topics the site does not have

Study sheet: `site/prepare.html?job=bizops` (Business, sales or revenue operations). Its "Panel at a government contractor" round rests on Leidos reports, not Shift5, but its federal sales topics apply.

More important, in order:
- `rounds-revops` (Sales, revenue and growth operations interviews, round by round).
- `growth-ops` (Growth operations at a government contractor): federal pipeline, capture, gates, GovWin and SAM.gov.
- `salesops` (Pipeline and forecast numbers) and `ops-case` (The sales operations case).
- `crm-data` (CRM data: duplicates, clean records and safe bulk changes): the Monday.com audit and the Salesforce move.
- `looker` (Tableau and Looker) and `dash` (Improve a dashboard): Tableau is required.
- `worktools` (Tools in the posting that you have not used): Salesforce administration, Monday.com, GovWin, TechnoMile, Usul, Belisar.
- `why` (Why this job, and why them?): mission fit is the one reported theme.
- `stories` and `explain`: influence without authority, and presenting to leaders.
- `takehome`: a take-home appears in 9 of the site's 21 descriptions and in Shift5's engineering loops.

Less important:
- `routing`, `metrics`, `reconcile`, `quality`, `model`, `bizcase`.
- `design-connect` (Connect two systems): GTM stack integration.
- `pm-people` and `plan`: rolling out playbooks and training.
- `excel`, `sql`.
- `hire-auth` (Work authorization and citizenship) and `hire-fit` (A new kind of job, less pay, or "overqualified").
- `leader` (The talk with a founder or a senior leader): finals with the CEO are reported.

Can skip: none. Note a conflict: the site's `leaveout` topic in `site/data/interview/revops-topics-1.js` lists "Clay, LeanData, Gong, Clari and Tableau, for sales operations" and "Salesforce limits and product trivia" as things to leave out. For Shift5 those rows do not apply: the posting requires Tableau data models and deep Salesforce administration. The topic's own rule says a row "moves up" when the employer names it.

Missing from the site (grep of `site/data/`, 2026-12-23):
- Sales enablement: writing a sales playbook, internal SLAs such as the marketing-to-sales handoff, and running sales training. No site text.
- A CRM move from Monday.com to Salesforce (inventory, field mapping, history, cutover, adoption). "Monday.com" appears nowhere.
- Federal sales tools other than GovWin: TechnoMile, Usul, Belisar. None appears.
- Contract vehicles and the federal fiscal year (year end on September 30 and the end-of-year buying surge). Neither phrase appears; IDIQ does.
- Operational technology basics for a non-engineer: what a vehicle data bus such as MIL-STD-1553 or CAN is, and why passive capture matters. No site text.

## 9. Risks for this candidate

- Required and missing: 3+ years of revenue operations, Salesforce administration, federal sales, and sales playbooks and training (report 175).
- Posted 2026-11-16; five weeks old when applied, so the loop may be far along (report 175).
- Defense context: other Shift5 jobs ask for clearances; this one does not. Be ready for a clearance question anyway (section 6).
- Reports describe gaps of 1 to 2 weeks between rounds and a 2-month process; one candidate was declined for not being senior enough [candidate reports only].
- Remote is allowed, but the HQ is in Rosslyn; in-person meetings are possible (report 175).

## Coverage

- Candidate reports counted: Glassdoor about 8 distinct reports seen only as search-result summaries (2025: 1, text sparse; 2024: 1 or 2; 2023: 1; 2021: 1; 2020: 1; undated: about 3; some may be the same person); Interview Query 1 guide built on 1 report. In all about 9, of which 1 is from 2025 or 2026. None is for a business, sales or revenue operations role. Review IDs RVW95032354 and RVW103367663 look recent, but their text was not readable.
- Mandarin sources: "Shift5 面经" searched once; no Shift5 posts.
- Not searched or not found: Blind, Reddit, LeetCode Discuss, Indeed, ClearanceJobs and LinkedIn posts by employees (not searched separately).
- Employer pages read: careers, company, platform, insights, the Series C release, the two CEO releases, the posting, the Greenhouse board with content.
- News read: Washington Technology (2026-06), Tectonic and HigherGov on NGC2 (2026-10), SecurityWeek (2023, Series B), Executive Gov (Carahsoft).
- Sparse: the interview loop for business roles; follow-up depth; who the role reports to.
- Missing site topics: sales enablement (playbooks, SLAs, training); a Monday.com to Salesforce move; federal sales tools other than GovWin; contract vehicles and the federal fiscal year; operational technology basics.
