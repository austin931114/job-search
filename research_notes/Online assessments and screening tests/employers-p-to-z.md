# Online assessments and screening tests: employers P to Z, plus Ethicrithm (39 employers)

## Corrections from the review of 2026-12-23

These notes are a dated log and stay as written. Where a line below disagrees with this bullet, the bullet is right.

- **Sovos and Criteria: likely, not certain, for US jobs.** The notes said Sovos names Criteria Corp. as its assessment vendor (the opening count, the Sovos row and the "Employer names a test vendor" list). The privacy notice names Criteria in its section on moving data out of the EEA (European Economic Area). That section still cites the Privacy Shield, an EU to US data transfer framework that a court struck down in 2020. Sovos calls its step "regionally specific", so Criteria for US jobs is likely, not certain. Source: Sovos's Hirebridge posting and the privacy notice on its application page (© Sovos 2026, no date), https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170, read in the review on 2026-12-23.

## 1. What each employer's own pages, vendor evidence and candidate reports say

### Takeaway
On their own pages, only 2 of the 39 employers name an outside test vendor: Twilio (HackerRank) and Sovos (Criteria Corp.). Seven more print a test-like step without naming a platform: Recidiviz, Shopify, Talkdesk, Tailscale, vCluster Labs, Snowflake (for engineers) and Verizon (for some roles). For 25 employers nothing was found about tests. That is a fact about this search, which could not reach candidate reports. It is not evidence that those employers send no test.

### Cited Findings

#### How the evidence was gathered (2026-12-23)
- Web search was unavailable for this whole turn. Every WebSearch call returned "web search budget is used up (limit: 200 WebSearch calls per turn, shared by every agent in it)", and the tool asked that the limit not be worked around. So no new Glassdoor, Blind, Reddit, LeetCode Discuss or vendor customer pages were searched this turn.
- What was read instead, all on 2026-12-23:
  - the employers' own careers pages;
  - their live postings, mostly through the public job-board data of Greenhouse, Lever, Ashby, Workday and BambooHR;
  - Criteria Corp.'s test catalog and HackerRank's skills directory;
  - for the two staffing firms, their own site indexes (sitemaps), read directly from their sites (not through a search engine) to find candidate pages about tests.
- Earlier sessions saved findings in this repository, with URLs. Where a row relies on one, it names the file and the date it was committed.
- Pages that refused automated reading (HTTP 403) today:
  - Glassdoor, every time it was tried;
  - Workday for QTS and TransUnion, and Rippling for Spreedly;
  - vultr.com, Verizon's careers site and teksystems.com.
- A usage limit stopped some page reads early on. Retries later opened Twilio's candidate page, Twilio's AI policy (downloaded as a PDF), the Shopify posting and candidate guide, and HackerRank's skills directory. The Shopify Engineering article was not reopened.
- No test question was looked for or recorded, and no take-home submission is linked.

#### One row per employer
Confidence labels:
- "employer says so"
- "vendor case study"
- "candidate reports (n)": n is the number of separate reports from 2024 to 2026 that agree. Undated reports are marked.
- "nothing found": a fact about this search, not proof that no test exists.

| Employer [role type] | Tests or test types found, and for which role type | Confidence | Published AI rule | Sources (date the source shows; when opened) |
|---|---|---|---|---|
| Penn Foster Group [client success manager] | No test or platform named. The posting says "All video interviews conducted during the hiring process will be recorded to support internal hiring consistency and process improvement". It does not say whether these are live or one-way. Background checks come before hire. | employer says so (recorded video interviews); nothing found on tests | None found | [Dayforce posting 4688](https://jobs.dayforcehcm.com/en-US/pennfostercarrus/PENNFOSTERGROUPCAREERSITE/jobs/4688) (posting start 2026-11-12; the page draws by script, so the wording is from the copy saved 2026-12-23); [Built In copy](https://builtin.com/job/client-success-manager-veterinary-vertical/13892016) (opened 2026-12-23) |
| Ping Identity [customer success manager] | Nothing found in the posting or on the careers page. The form has a "Non-Disclosure Agreement" item, because Ping may share non-public information while you apply. That is an NDA, not a test. | nothing found | None found | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/pingidentity/jobs/8912619002?questions=true) (published 2026-11-09; opened 2026-12-23); [careers page](https://www.pingidentity.com/en/company/careers.html) (no date; opened 2026-12-23) |
| Productsup [delivery consultant] | Nothing found on tests. The form has one written screening question about a past data transformation task: the goal, data formats, method and main problem. | nothing found (tests) | Screening only: "this recruitment process utilizes AI-assisted tools to help analyze and match applicant resumes. All screening decisions and resumes are reviewed by human recruiters, who make all hiring decisions." | [posting](https://productsup.careers.hibob.com/jobs/574fdb29-ddab-4343-bd27-12f848bd876f) (posted 2026-12-22; read through HiBob's public careers data on 2026-12-23); [careers page](https://www.productsup.com/careers/) (no process; opened 2026-12-23) |
| QTS Data Centers [AI enablement engineer] | Nothing found. Workday refused automated reading (403). The copy saved 2026-12-18 has no process wording. | nothing found | None found | [Workday posting](https://qtsdatacenters.wd5.myworkdayjobs.com/en-US/QTS/job/US-TX-Irving-DAL1/Enterprise-AI-Enablement-Engineer-II_R2026-2500-1) (403 on 2026-12-23) |
| Recidiviz [impact analytics data analyst] | For this role, the form says there will be live technical coding interviews in SQL and Python (Pandas), and asks whether you are comfortable being tested in both. For all roles, the careers page lists: a 30-minute intro call; a 45-minute technical interview or a take-home project with a follow-up interview; 3 to 4 video interviews; a decision a few days after each stage. No platform or take-home length is named. | employer says so; candidate reports (1, date unknown): seven interviews, two of them live SQL and Python | On the form: the team reads every answer, and applicants who use AI to help write answers should make sure their own experience, views and skills come through. Screening: Greenhouse's AI Talent Matching compares applications with the job requirements. No rule for interviews. | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/recidiviz/jobs/4713473006?questions=true) (published 2026-10-26; opened 2026-12-23); [careers page](https://www.recidiviz.org/careers) (no page date, cites a June 2025 staff survey; opened 2026-12-23); [Glassdoor](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm) (report recorded 2026-12-18 in career-data/reports/035; 403 on 2026-12-23) |
| RFA (Richard Fleischman & Associates, the IT and security provider for financial firms) [automation engineer] | Nothing found. | nothing found | None for hiring. The job itself requires daily AI coding tools and checks of AI-written code. That is a duty, not an interview rule. | [Lever posting data](https://api.lever.co/v0/postings/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498) (created 2026-11-11; opened 2026-12-23); [careers page](https://www.rfa.com/careers) (opened 2026-12-23) |
| RVO Health [data analyst] | No test named. The form says the role may involve an in-person interview at the Charlotte, NC office. | employer says so (possible in-person interview); candidate reports (1): April 2026, an analyst role. It went recruiter, hiring manager, team, a technical interview of "average" difficulty, then an executive. No platform named. | None for hiring | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/rvohealth/jobs/4765429005?questions=true) (published 2026-12-17; opened 2026-12-23); [Glassdoor review](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm) (April 2026; recorded 2026-12-18 in report 050; 403 on 2026-12-23) |
| SentiLink [fraud intelligence analyst] | No test named. A short section on the careers page says interviews are two-way, SentiLink expects careful preparation and clear thinking, and it shares tips when it schedules interviews. | employer says so (general note only); nothing found on tests | None found | [careers page](https://www.sentilink.com/careers) (shows 2026-12-23; opened 2026-12-23); [posting](https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0) (posted 2026-12-12 per the saved copy; opened 2026-12-23) |
| Shift5 [role not known; the tracker's posting is Revenue Operations Specialist] | Nothing found. | nothing found | None found | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/shift5/jobs/6261970004?questions=true) (published 2026-11-16; opened 2026-12-23); [careers page](https://shift5.io/careers) (opened 2026-12-23) |
| SingleStore [support engineer] | Nothing found. | nothing found | None found (the AI notice field in the posting data is empty) | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/singlestore/jobs/8230462?questions=true) (published 2026-09-24, updated 2026-12-04; opened 2026-12-23); [careers page](https://www.singlestore.com/careers/) (opened 2026-12-23) |
| Socure [data scientist II] | Nothing found. | nothing found | None found | [posting](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576) (published 2026-12-21 per the saved copy; opened 2026-12-23); [careers page](https://www.socure.com/careers) (opened 2026-12-23) |
| Solen Software Group, maker of Trackit [customer success representative] | Nothing found. The posting says only that candidates picked for an interview will be contacted, that real email comes only from @solensoftwaregroup.com, and that Solen never asks for payment or bank details. | nothing found | None found | [posting](https://solen-software-group.breezy.hr/p/3e0823d67f0b-customer-success-representative) (no date; opened 2026-12-23) |
| Sovos [AI growth engineer] | Step 1, "Pre-Employment Assessment: Regionally specific assessments we use to mitigate bias and give every applicant a fair shot." Step 2, "Video Interview". Then a recruiter, then live interviews. The privacy notice names "Hirebridge, LLC and Criteria Corp., which provide applicant tracking services and assessment services". Not stated: which Criteria test, its length or topics, and whether the video is one-way. | employer says so (the assessment step, with Criteria as vendor) | No rule on candidates using AI. The privacy notice says "You will not be subject to decisions that will have a significant impact on you based solely on automated decision-making." | [posting](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170) (no posting date, footer "© Sovos 2026"; opened 2026-12-23); [application page and privacy notice](https://recruit.hirebridge.com/v3/applicationv2/JobApplylogin.aspx?cid=6875&jid=613322) (opened 2026-12-23) |
| Spreedly [support engineer] | Nothing found. Rippling refused automated reading (403), and the careers page has no process text. | nothing found | None found | [posting](https://ats.rippling.com/spreedly/jobs/8c5c8e73-8b1e-4777-ac0a-087540911861) (403 on 2026-12-23); [careers page](https://www.spreedly.com/careers) (opened 2026-12-23) |
| Tailscale [customer reliability engineer] | Engineering, product and design hires get a recruiter, the hiring manager, 2 to 3 team interviews, a "Technical Working Session", then the offer. Other roles skip the working session. The page does not say which track this role is on. The AI policy names take-home assignments and live coding assessments as formats Tailscale may use. No outside platform is named. | employer says so | Detailed, last updated 1 October 2025 (see section 3). The posting adds: "Our hiring process uses AI-assisted tools to help screen and assess candidates. All hiring decisions are made by people." | [posting](https://job-boards.greenhouse.io/tailscale/jobs/4715160005); [careers page](https://tailscale.com/careers); ["Information about AI for Candidates"](https://cdn.sanity.io/files/w77i7m8x/production/0de35a24de4d425390546ebd521107d5444985e9.pdf) (last updated 1 October 2025); all opened 2026-12-23 |
| Talkdesk [associate solutions engineer] | Recruiter, then the hiring manager or team, then "Challenge/Panel: Many of our roles include a challenge or panel component which provides us with a glimpse of you in action!" The challenge's format is not stated, and no platform is named. | employer says so; candidate reports (1, date unknown, not reopened): a demo for a made-up client, presented to a panel | Talkdesk says it uses AI tools, "including the interview intelligence platform BrightHire", to review applications, analyze interview content and assess role-related skills. Recording happens only with consent, and consent can be withdrawn "without impact on your candidacy". No rule on candidates using AI. | [hiring process page](https://careers.talkdesk.com/hiring-process) (published Nov 10, 2026; opened 2026-12-23); [posting](https://job-boards.greenhouse.io/talkdesk2/jobs/8249947) ("posted on 10/02/2026"; opened 2026-12-23); [Glassdoor review](https://www.glassdoor.com.au/Interview/Talkdesk-Interview-E999845-RVW65651503.htm) (recorded 2026-12-17 in report 023) |
| Telnyx [role not known; the tracker's posting is Forward Deployed Engineer, GTM (RevOps)] | Nothing found. | nothing found | None found | [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003) (no date shown; opened 2026-12-23); [careers page](https://telnyx.com/careers) (opened 2026-12-23) |
| Testlio [role not known; the tracker's posting is Data Quality Analyst, Measurement Operations] | The posting lists: application, recruiter, hiring manager and stakeholder interviews, reference checks, then offer and background check, "typically" taking 3 to 4 weeks. It lists no test, which does not prove there is none. Testlio's freelance tester track has its own onboarding and was not checked. | employer says so (stages, no test listed) | None for hiring | [posting](https://job-boards.greenhouse.io/testlio/jobs/8471257) (first published 2026-12-17 per the saved copy; opened 2026-12-23) |
| Tevora [project manager] | Nothing found on tests. | nothing found (tests) | Screening only: Tevora "may use artificial intelligence (AI) tools to support parts of the hiring process, such as reviewing applications, analyzing resumes, or assessing responses", including "identifying potential inconsistencies or verification signals in application materials"; "Final hiring decisions are ultimately made by humans." | [posting](https://jobs.lever.co/tevora/da5652da-afe8-4e3e-8a96-690a31dfe134) (no date; opened 2026-12-23) |
| TherapyNotes [cloud systems engineer] | Nothing found. | nothing found | None found | [posting](https://apply.workable.com/j/E280D07E6D) (posted 2026-12-21 per the saved copy; opened 2026-12-23); [careers page](https://www.therapynotes.com/careers/) (opened 2026-12-23) |
| Torc Robotics [application integration engineer] | Nothing found. | nothing found | The posting data holds "We use Greenhouse's AI-powered Talent Matching tool to compare your application against our job requirements", flagged as not shown on the page. | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/torcrobotics/jobs/8924000002) (published 2026-11-02, updated 2026-11-30; opened 2026-12-23); [careers page](https://torc.ai/careers/) (opened 2026-12-23) |
| UserGems [customer success manager] | Nothing found. The mock demos in the posting are part of onboarding after hire, not a hiring test. | nothing found | None found | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/usergems/jobs/5353624004) (published 2024-10-13, evergreen, updated 2026-12-18; opened 2026-12-23); [careers page](https://www.usergems.com/careers) (opened 2026-12-23) |
| Vantage Data Centers [data infrastructure specialist] | Nothing found on employer pages. The Workday posting has a screening questionnaire attached, but its contents could not be seen. | nothing found | None found | [Workday posting data](https://vantagedc.wd1.myworkdayjobs.com/wday/cxs/vantagedc/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648) (start 2026-12-15; opened 2026-12-23); [careers page](https://vantage-dc.com/careers/) (opened 2026-12-23) |
| vCluster Labs, formerly Loft Labs [AI engineer for HR; the posting is People Engineer] | For all roles: application review (resume, track record, prior work examples), a talent screen, "a 45-minute deep dive" with the hiring manager, a panel of 1:1 talks, then "The Challenge": "Depending on the role, you will complete a work sample, presentation, or technical assessment." Then an executive interview and the offer. Not stated: which challenge this role gets, how long it is, and any platform. | employer says so | None found | [careers page](https://www.vcluster.com/careers) (opened 2026-12-23) |
| Verisign [site reliability engineer] | Nothing found on employer pages. One Glassdoor review, recorded by an earlier session, names DNS topics and no platform; its date is unknown. | nothing found (platform); candidate reports (1, date unknown), topics only | Screening only: Greenhouse's "assistive artificial intelligence tool, Talent Matching", which "does not automatically reject or advance candidates"; "You may choose to opt out". | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/verisign/jobs/8010830003) (published 2026-10-27, updated 2026-11-30; opened 2026-12-23); [careers page](https://www.verisign.com/careers/) (opened 2026-12-23); [Glassdoor review](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm) (search snippet recorded 2026-12-23 in research/35) |
| Vultr [technical program manager; forward deployed engineer; customer reliability engineer] | Nothing found in any of the three postings, and vultr.com's careers page refused (403). One candidate report, role not named: a recruiter, a peer, the hiring manager and a director, all by video, with no puzzles in the technical part, over about 2 weeks. | nothing found (employer); candidate reports (1), January 2026, snippet | None found | postings for the [TPM](https://jobs.ashbyhq.com/Vultr/d1b05cb1-b44e-4995-baa5-347a2f236ba5), [FDE](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180) and [CRE](https://jobs.ashbyhq.com/Vultr/32789093-2cfc-4a66-a657-3e28bb21c9d3) (opened 2026-12-23; full texts saved 2026-12-18, 2026-12-22 and 2026-12-23); [Glassdoor](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm) (snippet recorded 2026-12-23 in research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md) |
| Woolpert [BI developer] | Nothing found. The posting mentions only accommodation "throughout the application and interview process". | nothing found | None found (the posting data has an AI opt-out link field) | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/woolpert/jobs/4541376009) (published 2026-12-17; opened 2026-12-23); [careers page](https://woolpert.com/careers/) (opened 2026-12-23) |
| YipitData [solutions engineering analyst] | Nothing found. | nothing found | None found | [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/yipitdata/jobs/8164264) (published 2026-10-05, updated 2026-11-24; opened 2026-12-23); [careers page](https://www.yipitdata.com/careers) (opened 2026-12-23) |
| Yugabyte [technical support engineer] | "Steps to Join Us": application ("The average response time is 7-14 business days"), interview, decision ("Decisions generally take less than 14 business days"). No test named for support. One Glassdoor report for engineering or SDET roles in India, a different role type, mentions a HackerRank coding round; its date is unknown. | employer says so (steps only); candidate reports (1, date unknown), other role type | None found | [careers page](https://www.yugabyte.com/careers/) (opened 2026-12-23); [Greenhouse posting data](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006) (published 2026-05-22, updated 2026-11-19; opened 2026-12-23); [Glassdoor review](https://www.glassdoor.com/Interview/Yugabyte-Interview-E2427869-RVW102185093.htm) (recorded 2026-12-16 in report 007; 403 on 2026-12-23) |
| Ethicrithm [Foundry deployment strategist] | No test named. The application has a required written question asking for a short description of a project recently built in Foundry or AIP. The "Foundry Maturity Assessment" on its site is a 5-minute quiz for client companies, not a candidate test. | employer says so (written question) | Screening only: "Ethicrithm uses artificial intelligence to assist in analyzing applications as part of our recruitment process." | [posting](https://ethicrithm.bamboohr.com/careers/44) (posted 2026-12-22; opened 2026-12-23); [careers page](https://www.ethicrithm.com/careers) (opened 2026-12-23) |
| Salesforce [forward deployed engineer] | See section 2. For FDE, 1 of 2 Glassdoor reports had a HackerRank test with generative AI questions. For software engineers, a different role type, December 2026 reports describe online assessments, one on HackerRank with an AI bug-fixing task. The posting names no test. | candidate reports (1) for FDE; candidate reports (2) for software engineers | Screening only: "Salesforce uses artificial intelligence (AI) tools to help our recruiters assess and evaluate candidates' resumes" | see section 2 |
| Shopify [partner solutions architect] | See section 2. The posting prints Life Story, then "an online assessment, followed by a craft assessment", then craft interviews. No platform or length is named. | employer says so | For software engineers: AI-enabled coding rounds with your own tools (secondhand). Nothing found for partner roles; the candidate guide states no rule. | see section 2 |
| Snowflake [implementation engineer] | See section 2. An engineering process with live coding; a HackerRank SQL test in one cloud support report; nothing found for implementation roles. | employer says so (engineering); candidate reports (1), cloud support | No AI in assessments, take-homes, exercises or coding interviews (20 January 2026) | see section 2 |
| Twilio [software engineer L2] | See section 2. "Tests and live interviews may use HackerRank" (candidate page), and step 5 is a "Presentation/ Technical assessment". No CodeSignal evidence found. | employer says so | No AI tools to "generate or feed answers during live interviews"; a "technical or situational assessment" must be done "independently" | see section 2 |
| Verizon [program manager] | See section 2. An assessment "for some roles, such as retail sales". Nothing found for program managers, and no HireVue evidence found this turn. | employer says so (some roles); nothing found (program manager, HireVue) | None found | see section 2 |
| TransUnion [DevOps engineer] | See section 2. Nothing found from TransUnion; older candidate reports name no platform. | nothing found; candidate reports (few, 2018 to 2025, snippet only, count not kept) | None found | see section 2 |
| Zillow [applications analyst] | See section 2. Nothing found. | nothing found | None found | see section 2 |
| Robert Half [systems business analyst, staffing firm] | See section 2. Nothing found: neither the posting nor Robert Half's candidate help pages mention skills tests. | nothing found | None in the posting | see section 2 |
| TEKsystems [network deployment planner, staffing firm] | See section 2. Nothing found on tests. Its FAQ says the recruiter checks your qualifications against the job and coordinates "a formal interview with the hiring manager" of the client. | nothing found (tests) | Screening only: AI may be used for "sourcing, screening, and evaluating candidates" | see section 2 |

### Inferences
- The employers that print a test step mostly have a published hiring page (Twilio, Talkdesk, Tailscale, vCluster Labs, Recidiviz, Snowflake, Verizon) or a scripted posting (Sovos, Shopify). Candidate reports would add most for the smaller employers that publish nothing, and those could not be searched this turn.
- Sovos's step 1 is probably an aptitude or personality test, not code. Criteria's catalog leads with cognitive aptitude and personality tests (section 4), and Sovos describes the step as reducing bias. The page does not say this.
- Criteria also sells async video interviewing (section 4). Sovos's step 2 video interview comes before any recruiter call, so it may be a one-way recorded video on Criteria's platform. This is inferred, not stated.
- For a pre-sales role, Talkdesk's "challenge or panel" most likely means a demo or case presented to a panel, given the one candidate report. Treat it as a presentation task, not an online test.

### Gaps
- Candidate reports (Glassdoor, Blind, Reddit, LeetCode Discuss) were not searched for any of the 30 smaller employers this turn, because the shared search budget was used up. Every "nothing found" above needs that search before it means much. A follow-up turn would have a fresh budget.
- Vendor customer pages and case studies were not searched: HackerRank, CodeSignal, HireVue, Karat, Criteria, Harver, TestGorilla and Spark Hire.
- Pages that refused automated reading: Glassdoor (all), the QTS and TransUnion Workday data, the Spreedly posting on Rippling, vultr.com/company/careers, Verizon's careers site and teksystems.com.
- Not stated by the employer:
  - Sovos: which Criteria test it sends, and whether its video interview is one-way.
  - Tailscale: which track a customer reliability engineer follows.
  - Talkdesk: the format of its challenge.
  - vCluster Labs: which challenge a People Engineer gets.
  - Penn Foster: whether its recorded video interviews are live or one-way.

## 2. The large employers in depth: Salesforce, Shopify, Snowflake, Twilio, Verizon, TransUnion, Zillow, Robert Half, TEKsystems

### Takeaway
- **Twilio** is the only large employer here that names its test platform (HackerRank). Its policy bans AI in live interviews and requires assessments to be done independently.
- **Snowflake** publishes an engineering process with live coding, and bans AI in assessments and coding interviews.
- **Shopify** prints an online assessment followed by a craft assessment for its partner architect role.
- **Salesforce**: a HackerRank test appears in 1 of 2 forward deployed reports.
- **Verizon** says only that some roles, such as retail sales, take an assessment.
- **TransUnion, Zillow, Robert Half and TEKsystems**: nothing was found on tests. The two staffing firms' candidate pages do not mention skills tests.

### Cited Findings

#### Salesforce [forward deployed engineer]
- The posting names no interview step or test. It says "Salesforce uses artificial intelligence (AI) tools to help our recruiters assess and evaluate candidates' resumes" and "Humans will always make any candidate selection and hiring decisions." Its Candidate Privacy Statement covers "use of AI tools and opt out options". The listing shows start date 2026-11-02, end date 2027-03-31, and applications accepted on an ongoing basis. ([Salesforce FDE posting JR349466](https://salesforce.wd12.myworkdayjobs.com/en-US/External_Career_Site/job/California---San-Francisco/Forward-Deployed-Engineer--All-Levels-_JR349466), read through Workday's posting data on 2026-12-23)
- FDE candidate reports, as summarized by a prep page dated October 2026 that draws on 2 prep guides and 2 Glassdoor reports:
  - The rounds: a recruiter; the hiring manager on past AI projects; a technical round on agent design, with coding in Agentforce patterns (Apex, Flow, integration); and a panel with a customer scenario and behavioral questions.
  - The two Glassdoor reports differ. One had 5 rounds, including a HackerRank test with generative AI questions. The other ended with a round on gathering requirements.
  - Sources: [Scaler, October 2026](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/) and [Glassdoor Salesforce FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm) (snippet). Both were recorded 2026-12-23 in research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md and not reopened.
- Software engineers, a different role type. All three reports below were recorded 2026-12-23 in research_notes/Data and AI interview verification/coverage-ai-eng.md:
  - A December 2026 report describes an online assessment, a LeetCode-style puzzle, system design, debugging, behavioral and hiring manager rounds ([prachub, Salesforce MTS, Dec 2026](https://prachub.com/interview-experiences/salesforce-mts-interview-round)).
  - Another December 2026 report is titled "HackerRank, an AI bug-fixing assessment, then DSA, LLD and HLD", with AI allowed in that assessment ([prachub, Salesforce Software Engineer, Dec 2026](https://prachub.com/interview-experiences/salesforce-software-engineer-interview-experience-hackerrank-an-ai-bug-fixing-assessment-then-dsa-lld-and-hld)).
  - An October 2026 MTS report describes practical coding (an Apex HTTP callout), behavioral and hiring manager rounds, with no online test ([prachub, Oct 2026](https://prachub.com/interview-experiences/apex-http-callout-and-a-prioritization-conversation-36454)).
- Salesforce professional services, another role type: a prep site describes a take-home case on a made-up client's implementation, presented to a panel. This is a prep site, not a candidate report. ([Hacking the Case Interview](https://www.hackingthecaseinterview.com/pages/salesforce-case-interview), recorded 2026-12-23 in coverage_fde_implementation.md)

#### Shopify [partner solutions architect]
The posting, opened 2026-12-23 (no date shown), prints three stages ([Shopify Partner Solutions Architect posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539)):
- **Life Story:** "how we understand the themes of your career journey so far, human to human": the problems you solved, the challenges, the decisions and the lessons.
- **Online assessment, then craft assessment:** "You'll start with an online assessment, followed by a craft assessment." The craft assessment "looks at your personal journey toward mastery, and your potential to go broader and deeper in novel ways." Neither has a platform, length or topics given. This settles a doubt from the copy saved 2026-12-17: the online assessment is a separate step that comes before the craft assessment.
- **Craft interviews:** "Depending on the role, this may include technical deep dives focusing on projects you've previously worked on, collaborating in a design critique, exploring a dataset using SQL, or taking the lead on solving a problem with your interviewer as your co-pilot."
- **The /alt path:** "Skip the resume. Show us what you've built instead."

Around the posting:
- **The application form**, as recorded 2026-12-17, has a required written answer about your most complex cross-border or tax project, and a required checkbox agreeing to a candidate NDA (research_notes/Solutions and GTM prep verification/coverage_se_presales.md, citing career-data/application-drafts/024). The posting page does not mention the NDA.
- **Shopify's candidate guide** covers only booking the Life Story interview. It gives no length and says nothing about the assessments or about candidates using AI. Its dated items are internal messages from the CEO (August 2020, March 2025, May 2026) about work, not hiring. ([Shopify candidate guide](https://www.shopify.com/careers/candidate-guide), opened 2026-12-23)
- **Life Story length:** search excerpts of Shopify's own pages gave 60 to 75 minutes. The earlier session could not open that text, so this is snippet-only. As quoted in search results, Shopify Engineering's interview article lists impact, readiness, trust, engagement and self-awareness. ([Shopify Engineering](https://shopify.engineering/nail-your-technical-shopify-interview), recorded in coverage_se_presales.md; today's read hit the usage limit)

AI in Shopify interviews, for software engineers rather than partner architects (both sources recorded 2026-12-23 in coverage-ai-eng.md):
- A secondhand 2026 account says the coding rounds in the screen and the loop are AI-enabled, done in your own IDE with your own AI tools ([Hello Interview](https://www.hellointerview.com/blog/shopify-ai-enabled-coding)).
- A November 2026 software engineer report describes a recruiter, an online assessment, then pair programming on a bank system "after an AI-enabled assessment", with AI allowed ([prachub, Nov 2026](https://prachub.com/interview-experiences/pair-programming-on-a-bank-system-after-an-ai-enabled-assessment-36714)).

#### Snowflake [implementation engineer, on the Observe team]
Snowflake's hiring page describes only engineering roles ([Snowflake: get hired](https://careers.snowflake.com/us/en/gethired), © 2025; opened 2026-12-23):
- "Initial Screen - 30 minutes", with a recruiter and/or hiring manager.
- Technical interviews of 60 minutes each. "Coding and/or system design interviews will be covered" here, and candidates should expect "live coding questions and assessments with interviewers".
- "Panel Interviews - three to five 60-minute interviews": technical, expertise, system design, behavioral and collaboration.
- "A 30-minute Tech Talk presentation may be included depending on the level and role".
- You "may be asked to attend at least one interview in-person", and the process "may vary depending on the role or team".
- No online test or take-home is described.

Snowflake's AI rule, dated 20 January 2026 ([Snowflake AI cheat sheet](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview)):
- Application answers must be in your own words.
- No AI in written assessments, take-homes, technical exercises or coding interviews.
- One coding interview is in person.
- AI is fine for polishing a resume, for mock practice and for research.
- This was read on 2026-12-23 by an earlier session (research_notes/Solutions and GTM prep verification/se_guide_part2_facts.md). Today's read returned only the title, because the body draws by script.

Candidate reports, other role types:
- **Cloud support engineer:** a HackerRank SQL test of medium difficulty, then a manager round. This was recorded 2026-12-23 in coverage_fde_implementation.md without its own link. A 2026-12-16 snippet describes SQL questions "LeetCode or HackerRank style" for the same role ([Glassdoor review](https://www.glassdoor.com/Interview/Snowflake-Interview-RVW87694935.htm), snippet recorded in research_notes/AWS support role and similar jobs/similar_roles_elsewhere.md).
- **Solutions architect:** live SQL without looking up syntax, plus query tuning ([Glassdoor review](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW95854409.htm), snippet).
- **Implementation roles:** nothing found.

Observe Inc., the company Snowflake bought, whose team this role joins, has about 9 Glassdoor ratings ([Glassdoor Observe](https://www.glassdoor.ca/Interview/Observe-CA-Interview-Questions-E4567528.htm), snippet recorded 2026-12-23 in coverage_fde_implementation.md):
- A January 2026 sales report: an in-person technical interview with a mock sales call and a small project on site.
- A March 2026 software engineer report: a technical round, then a mostly behavioral one.

#### Twilio [software engineer L2]
Twilio's candidate page gives its "general approach", noting "the process may vary by position" ([Twilio candidate resources](https://www.twilio.com/en-us/careers/candidate-resources), no date shown; opened 2026-12-23):
- The steps:
  1. Application review.
  2. A recruiter.
  3. The hiring manager.
  4. "Meet with Twilions": "Interview with 3-5 team members, which can span across multiple days".
  5. "Presentation/ Technical assessment": "Depending on the role, you may be asked to demonstrate your technical abilities, present your portfolio, or deliver a pitch".
  6. The offer.
- It also says "All interview times will range between 45 minutes to 1 hour", "We focus on coding, system design and architecture" and "Tests and live interviews may use HackerRank", linking to HackerRank's practice site.

Twilio's "Candidate AI Responsible Use Policy" is undated. The candidate page now links to an HTML version that draws by script, so the PDF copy was downloaded and read on 2026-12-23 ([policy PDF](https://www.twilio.com/content/dam/twilio-com/global/en/company/jobs/candidate-assets/candidate-ai-responsible-use-policy.pdf); [policy page](https://www.twilio.com/en-us/company/jobs/candidate-ai-policy)):
- **Allowed:** AI for preparation, research, practice, grammar and formatting, including structuring your experience with STAR. Disclose it if AI "significantly shaped" part of your application, for example writing samples or code.
- **Not allowed:**
  - submitting AI-generated text, code, portfolio or video as your own;
  - pasting AI answers into applications or interviews;
  - "Do not use AI tools (e.g., ChatGPT, teleprompters, voice synths) to generate or feed answers during live interviews. This includes screen-sharing or hidden browser tabs."
  - avatars, deepfakes or third-party agents.
- **Assessments:** "AI can support, but should not replace, candidates input during assessments". Also: "If we assign a technical or situational assessment, candidates should complete it independently. We monitor for use of third-party tools, and unauthorized assistance may result in disqualification."
- **Twilio's own use:** AI helps make hiring efficient, "but automation never makes the final call".

The L2 posting says "We use Artificial Intelligence (AI) to help make our hiring process efficient. That said, every hiring decision is made by real Twilions!" ([Twilio posting 8476924](https://job-boards.greenhouse.io/twilio/jobs/8476924), saved 2026-12-18 in career-data/jds/044)

Candidate reports for Twilio software engineers, all recorded 2026-12-23 in coverage-ai-eng.md (none names CodeSignal):
- April, year not shown but probably 2026: a recruiter, a debugging round and a hiring manager round, with AI banned ([Blind](https://www.teamblind.com/post/twilio-debugging-interview-3stotz0u)).
- February 2025: system design (database design) and behavioral ([Jointaro, snippet](https://www.jointaro.com/interviews/companies/twilio/experiences/software-engineer-united-states-february-17-2025-no-offer-neutral-d9228bb8)).
- June 2025: practical coding and behavioral ([Jointaro, snippet](https://www.jointaro.com/interviews/companies/twilio/experiences/software-engineer-united-states-june-30-2025-no-offer-positive-8aa8d8ee)).

HackerRank or CodeSignal? Twilio's own page names HackerRank, and nothing found points to CodeSignal. No vendor case study was searched this turn.

#### Verizon [program manager]
These facts come from a browser reading on 2026-12-23 by an earlier session (research_notes/Program and behavioral prep check/employer-hiring-facts.md). Today's direct read was refused (403).
- **"How we hire" page:** explore, apply, then post-interview steps; "an assessment for some roles, such as retail sales"; phone, video or in-person interviews; and pre-employment screening ([Verizon how we hire](https://mycareer.verizon.com/life-at-verizon/how-we-hire/)).
- **Interviewing page:** structured behavioral interviews are the foundation of Verizon's hiring. Interviewers rate every candidate on the same questions and rating scales, and interviews may hold behavioral, situational and knowledge questions that measure job competencies ([Verizon interviewing](https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/)).
- **Vendors:** the same check found that no employer page it read names SHL, HireVue or Criteria.
- **The posting:** program manager posting R-1104797 (posted 2026-12-10, ends 2027-01-09) names no test ([Verizon posting](https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1), saved 2026-12-18 in career-data/jds/031).
- **HireVue at Verizon:** nothing found. No HireVue customer page and no candidate report could be searched this turn.

#### TransUnion [DevOps engineer]
- The Workday posting data refused automated reading (HTTP 403) on 2026-12-23 ([TransUnion DevOps posting](https://transunion.wd5.myworkdayjobs.com/en-US/TransUnion/job/Chicago-Illinois/DevOps-Engineer--Cloud---Hybrid-Infrastructure-_19043198)). TransUnion's robots.txt lists no sitemap to find a hiring-process page from.
- A search summary recorded on 2026-12-16 covers the few Glassdoor reports for TransUnion DevOps interviews, from 2018 to 2025 ([Glassdoor TransUnion DevOps](https://www.glassdoor.com/Interview/TransUnion-Devops-Engineer-Interview-Questions-EI_IE11441.0,10_KO11,26.htm); search summary in career-data/reports/018, not opened; the count of reports was not kept):
  - The rounds: a phone screen, one-on-one rounds and sometimes a presentation.
  - The questions were on tools: Git, Terraform, Docker, Kubernetes, monitoring and logging.
  - No algorithm round and no test platform were named.

#### Zillow [applications analyst, incentive planning: an Anaplan model builder]
- The posting describes no interview, assessment, Anaplan exercise or video step, and has no AI statement. Its data shows resume parsing switched on and a start date of 2026-12-02. ([Zillow posting P751931-2](https://zillow.wd5.myworkdayjobs.com/Zillow_Group_External/job/Remote-USA/Applications-Analyst--Incentive-Planning---Finance-Operations_P751931-2), read through Workday's posting data on 2026-12-23)
- Nothing else was found this turn. Zillow's careers pages, its candidate guidance and vendor pages (Karat, CodeSignal, HackerRank) could not be searched.

#### Robert Half [systems business analyst, staffing firm]
- **The posting** (a W2 contract through Robert Half) says nothing about skills tests. Applying needs a Robert Half account and an emailed code. ([Robert Half posting 04510-0013559997-usen](https://www.roberthalf.com/us/en/job/arlington-va/systems-business-analyst/04510-0013559997-usen), posted 2026-12-17, saved 2026-12-23 in career-data/jds/188)
- **The candidate help page** on finding a job covers a profile, a resume upload, job recommendations, search and apply. It says a cover letter is not needed because "Our branch offices do not review them." A check of the whole page text found no mention of tests or assessments. ([Finding a Job With Robert Half](https://www.roberthalf.com/us/en/contact/candidate/job-search/finding-a-job-with-robert-half), no date shown; opened 2026-12-23)
- **The US site index** lists candidate help pages on device setup, job search, remote work, time and pay, the online account, tax forms and the mobile app. None is about skills tests. ([Robert Half US sitemap](https://www.roberthalf.com/content/roberthalf.sitemap.us-sitemap.xml), opened 2026-12-23)
- **Nothing found** on Robert Half's skills tests (Excel, typing, accounting or software tests, Indeed Assessments, Prove It), or on candidate reports of them, because web searches could not run this turn.

#### TEKsystems [network deployment planner, staffing firm]
- **The posting** says: "Use of Artificial Intelligence (AI): We may use Artificial Intelligence (AI) to support parts of our hiring process, including sourcing, screening, and evaluating candidates. AI helps assess applications and qualifications, but final decisions are made by our hiring team. By applying, you acknowledge and agree that your application may be reviewed using AI tools." ([TEKsystems posting JP-006466278](https://careers.teksystems.com/us/en/job/JP-006466278/Network-Deployment-Planner-Project), posted December 7, 2026; read from the page's job data on 2026-12-22 and saved in career-data/jds/155)
- **The candidate FAQ** ([TEKsystems FAQ](https://careers.teksystems.com/us/en/faq), no date shown; opened 2026-12-23):
  - It says a recruiter will "Present a job opportunity you may be interested in", "Ensure your qualifications align with the job description", "Coordinate a formal interview with the hiring manager of a prospective client" and "Provide the next steps needed to proceed in the hiring process".
  - Its text mentions no skills test or assessment.
  - Its footer links an "AI Principles and Governance" page, which could not be read because teksystems.com refused automated reading.
- **Nothing found** on TEKsystems' own skills tests, or on tests its client employers add, because web searches could not run this turn.

### Inferences
- **Twilio:** expect a HackerRank test or a HackerRank live interview, with no AI help during live interviews and independent work on any assessment. A debugging or practical coding round and a system design round are likely too. (Medium: the platform comes from the employer, the round mix from 3 reports.)
- **Salesforce FDE:** a HackerRank test is possible but not standard. 1 of 2 reports had one, and the software engineer reports suggest Salesforce runs its online assessments on HackerRank. (Low to medium.)
- **Snowflake implementation engineer:** nothing found on an online test for this role. The engineering process is the best guide: live coding with interviewers, a panel, maybe a Tech Talk, and one in-person round. AI tools are banned in all of it. (Low for this role, since Snowflake says the process varies by team.)
- **Shopify partner architect:** at application, a written answer and an NDA. Then Life Story, then an online assessment and a craft assessment, then craft interviews that may include exploring a dataset with SQL. The AI rules seen apply to software engineers, so ask the recruiter what applies to the online and craft assessments. (Medium to high for the stages, since the posting prints them.)
- **Verizon program manager:** Verizon names retail sales as an example of a role with an assessment. Whether program managers get one is not stated, so prepare as if one may come. (Low.)
- **Robert Half and TEKsystems:** their candidate pages describe a recruiter matching you to a client's job and setting up the client's interview, and say nothing about tests. Any test would therefore most likely come from the recruiter on request, or from the client employer. This is an inference from silence, not evidence that no test is sent.

### Gaps
- **Verizon and HireVue:** no HireVue customer story or candidate report was searched. This is the first thing to search in a follow-up turn.
- **Robert Half and TEKsystems:** their candidate pages were checked and do not mention tests. Candidate reports of Excel, typing or technical tests (Indeed Assessments, Prove It or others) could not be searched. Treat any vendor named for them in other notes as unverified until a source is opened.
- **TransUnion and Zillow:** no employer hiring page was found or opened, and use of HackerRank, CodeSignal or Karat was not searched.
- **Shopify:** no page opened states the online assessment's platform, length or content. The Shopify Engineering article could not be reopened today.
- **Salesforce:** the HackerRank claim for FDE rests on 1 Glassdoor report seen through a prep page, and needs a direct check.

## 3. How sure each row is, and the published rules on AI tools

### Takeaway
Only Tailscale, Twilio and Snowflake publish clear rules on candidates using AI in interviews and tests. All three bar reading AI answers in live interviews, though Tailscale allows AI in some live coding. Recidiviz covers only application answers. Ten employers say they use AI themselves to screen applicants, always with humans deciding.

### Cited Findings
Confidence summary across the 39 employers, from section 1:
- **Employer names a test vendor (2):** Twilio (HackerRank) and Sovos (Criteria Corp.).
- **Employer prints a test-like step but names no platform (7):** Recidiviz, Shopify, Talkdesk, Tailscale, vCluster Labs, Snowflake (for engineers) and Verizon (for some roles).
- **Employer prints stages without a test:** Testlio and Yugabyte.
- **A platform is known only from candidate reports:** Salesforce (HackerRank, 1 FDE report), Snowflake (HackerRank, cloud support) and Yugabyte (HackerRank, engineering roles in India).
- **A technical interview reported by a candidate, with no platform:** RVO Health.
- **Written screening questions on the form, which are not tests:** Ethicrithm, Productsup, Shopify and Recidiviz.
- **Nothing found on tests (25):** Penn Foster, Ping Identity, Productsup, QTS, RFA, SentiLink, Shift5, SingleStore, Socure, Solen, Spreedly, Telnyx, Tevora, TherapyNotes, Torc, UserGems, Vantage, Verisign, Vultr, Woolpert, YipitData, Zillow, TransUnion, Robert Half and TEKsystems.

Tailscale's candidate AI rules, last updated 1 October 2025 ([Information about AI for Candidates](https://cdn.sanity.io/files/w77i7m8x/production/0de35a24de4d425390546ebd521107d5444985e9.pdf), opened 2026-12-23):
- **Resumes and cover letters:** using AI is acceptable, if the materials are accurate.
- **Phone and video interviews:** candidates are asked to "engage in our interviews without reading from or referencing AI-produced answers". Doing so without permission or advance disclosure "may" disqualify, and so may using a deepfake to hide identity.
- **Take-homes:** they must reflect your own conclusions. AI for research is fine, and you own the quality of the work.
- **Live coding:** assessments "may include the use of generative AI tools such as Copilot or Claude". Transparent AI use is welcome "for certain engineering roles", if you can explain your prompts and decisions.
- **Tailscale's own use:** it uses AI to draft job descriptions, interview questions and sourcing messages, to parse resumes for anonymizing, and to check for fraud and plagiarism. With consent, it also transcribes and summarizes interviews. It says it does "not" use AI to make hiring decisions.
- **The form** requires an acknowledgement of the use of AI tools in hiring and interviewing.

Other employers' rules:
- **Twilio** (undated policy, read 2026-12-23):
  - AI is fine for preparation, practice and formatting, with disclosure if it "significantly shaped" your application.
  - No AI to "generate or feed answers during live interviews", including through "screen-sharing or hidden browser tabs".
  - A "technical or situational assessment" must be done "independently". Twilio monitors for third-party tools, and "unauthorized assistance may result in disqualification".
  - Source: [Twilio policy PDF](https://www.twilio.com/content/dam/twilio-com/global/en/company/jobs/candidate-assets/candidate-ai-responsible-use-policy.pdf).
- **Snowflake** (20 January 2026): no AI in written assessments, take-homes, technical exercises or coding interviews, and application answers must be your own words ([Snowflake AI cheat sheet](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview), as read 2026-12-23 by an earlier session).
- **Recidiviz** (application answers only): the team reads every answer, and applicants who use AI should make sure their own experience comes through ([Recidiviz posting data](https://boards-api.greenhouse.io/v1/boards/recidiviz/jobs/4713473006?questions=true), opened 2026-12-23).
- **Shopify** (software engineers only, secondhand): AI-enabled coding rounds with your own tools ([Hello Interview](https://www.hellointerview.com/blog/shopify-ai-enabled-coding)). Shopify's own candidate guide and the partner architect posting state no rule for candidates. The posting only asks applicants to "Use AI by default in your everyday work" as part of the job ([candidate guide](https://www.shopify.com/careers/candidate-guide), [posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539), both opened 2026-12-23).

Employers that disclose using AI in their own screening, with humans deciding (each is in section 1 or 2):
- Salesforce, Twilio, Tailscale, Talkdesk (BrightHire), Tevora, Productsup, Recidiviz (Greenhouse Talent Matching), Verisign (Talent Matching, opt-out allowed), Ethicrithm and TEKsystems.
- Torc's posting data holds a Talent Matching notice, flagged as not shown on the page.
- Sovos rules out decisions "based solely on automated decision-making".

### Inferences
- Where an employer publishes no rule, the safe default is no AI in live interviews or tests unless the recruiter or the test invitation says otherwise. Every employer here with a published rule bars reading AI answers in live interviews.
- AI screening notices mean software reads the resume and the written answers on the form first. So the written answers that Productsup, Ethicrithm, Shopify and Recidiviz ask for work as an early screen.

### Gaps
- No published candidate AI rule was found for the other 34 employers. For most of them, only the posting and the careers page were read.
- Shopify: no candidate AI rule was found on the posting or the candidate guide. A separate rule page, if one exists, was not found.
- Salesforce's Candidate Privacy Statement, which the posting says covers AI tools and opt-outs, was not opened.
- TEKsystems' "AI Principles and Governance" page could not be read.

## 4. Skill areas the tests can draw on, where the employer or the test picks the areas (coordinator's added rule)

### Takeaway
Two vendor lists were read today. HackerRank's skills directory matters for Twilio, and for the Salesforce and Snowflake reports; most of its skills come in Basic, Intermediate and Advanced levels. Criteria's catalog matters for Sovos. The staffing firms' own test lists (Robert Half, TEKsystems) were not found. Per the owner's rule, assume any such test goes deep in each area it covers.

### Cited Findings

#### HackerRank skills directory
The directory lists these skills, with the levels offered for each ([HackerRank skills directory](https://www.hackerrank.com/skills-directory), no date shown; opened 2026-12-23, read through a page reader). The page does not say how employers pick skills, and shows no question counts or time limits.
- **Basic, Intermediate and Advanced:** .NET, Agent Building, Android, Angular, AngularJS, Ansible, Apache Spark, AWS, Azure, Bash, C, C#, C++, Chef, Computer Vision, Cucumber, Cypress, Databricks, Django, Docker, Drupal, DynamoDB, Express.js, Flask, Flutter, GCP, Git, Go, Grafana, Hadoop, iOS, Java, JavaScript, Kotlin, Kubernetes, Laravel, Linux, MongoDB, Natural Language Processing, Node.js, PHP, PL/SQL, Playwright, PowerBuilder, PowerShell, Problem Solving, Prometheus, Prompt Engineering, Puppet, PySpark, Python, Python for Applied Data Science, R, R for Applied Data Science, RAG, React, React Native, RoR, Ruby, Rust, Scala, Selenium, Spring Boot, SQL, Swift, Terraform, TypeScript.
- **Two levels:** DBMS, Java for Android, Jenkins, Kotlin for Android and Vue.js (Basic and Intermediate); REST API (Intermediate and Advanced).
- **Basic only:** CI/CD, Couchbase, Dart, JavaSpark, Kafka, Machine Learning, ScalaSpark, Solidity.
- **A skill description but no levels shown:** Apigee, Appium, Application Security, Applied Math, Aptitude, AUTOSAR, AWS CloudFormation, AWS Security, Boomi, CISSP, Cloud Computing, Code Quality, Cryptography, CSS, Data Center, Data Modeling, Data Quality and Governance, Data Visualization, Data Wrangling, Datadog, Deep Learning, ELK, Embedded C, Excel, F&O, Helm, HTML/CSS/JS, Hyperledger Fabric, Informatica Intelligent Cloud Services, Information Security, JUnit, Kubernetes Security, Language Proficiency, Large Language Models, Master Data Management, Microservices, Mulesoft, Network Security, Networking, NUnit, Offensive Security, Operating Systems, Oracle APEX, Oracle Integration Cloud, OWASP Top 10, Power BI, Product Management Cross-functional Skills, Product Management Job Knowledge, Product Management Tools, PyTorch, Salesforce Administration, Salesforce Apex, Salesforce Sales Cloud, Salesforce Service Cloud, Salt, SAP, Security Testing Tools, Snowflake, Software Development Methodologies, Statistics, Storage, System Design, Tableau, Talend, Technical Communication, TensorFlow, Testing Techniques, TIBCO, Virtualization, Workato.
- **Listed with a "CRM" link instead of levels:** Customer Engagement.

#### What the employers say about the skills tested
- **Twilio** names HackerRank for "Tests and live interviews" and says "We focus on coding, system design and architecture" ([Twilio candidate resources](https://www.twilio.com/en-us/careers/candidate-resources), opened 2026-12-23).
- **The Twilio L2 posting** asks for Python or Java and SQL, "strong software engineering fundamentals (system design, testing, version control, code reviews)", ML evaluation work, and familiarity with AI-assisted development tools ([Twilio posting 8476924](https://job-boards.greenhouse.io/twilio/jobs/8476924), saved 2026-12-18 in career-data/jds/044).

#### Criteria Corp. catalog (Sovos's named assessment vendor)
- The catalog lists these assessment families: Cognitive Aptitude, Personality, Emotional Intelligence, Risk, Skills, Video Interviewing (Async Video Interviewing, Real-Time Video Interviewing, an AI Interview Agent and an AI Scoring Add-On), Game-Based ("short, fun, and engaging mini-games"), and tests in many languages ("across 60 countries"). There is also an AI Proctoring add-on for test security.
- The page shows no test lengths or question counts. ([Criteria assessments](https://www.criteriacorp.com/assessments), "Copyright ©2005-2026"; opened 2026-12-23)
- Sovos calls its step 1 "Regionally specific assessments" and does not say which of these families it uses ([Sovos posting](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170), opened 2026-12-23).

### Inferences
- **Twilio:** mapping the L2 posting onto HackerRank's list, a test built from this job would most likely draw on these skills:
  - with all three levels: Python or Java, SQL, Problem Solving, and for the ML platform team RAG, Prompt Engineering and Agent Building;
  - REST API (Intermediate and Advanced);
  - Machine Learning (Basic only);
  - System Design and Large Language Models, which show no levels.

  Under the owner's rule, prepare the Advanced level of each skill that has one. Twilio does not say which skills it picks.
- **Salesforce FDE:** the reported HackerRank test had generative AI questions. The matching HackerRank skills are:
  - Agent Building, Prompt Engineering, RAG and Python (all three levels each);
  - REST API (Intermediate and Advanced);
  - Large Language Models and the four Salesforce skills (Administration, Apex, Sales Cloud, Service Cloud), which show no levels.
- **Snowflake cloud support SQL test:** SQL (all three levels), DBMS (Basic and Intermediate) and Snowflake (no levels shown).
- **Sovos:** prepare for a cognitive aptitude test and a personality test, the most common Criteria families. Prepare also for an async video interview, since Criteria sells one and Sovos's step 2 is a video interview before any recruiter. This is an inference from the catalog, not a statement by Sovos.

### Gaps
- HackerRank does not publish which skills Twilio, Salesforce or Snowflake pick for a given test. Its directory also shows no question counts or time limits per level. The list was read through a page reader, so check it against the live page before relying on a single entry.
- Robert Half's and TEKsystems' own lists of the skills tests they send (for example Excel, typing, accounting, networking or other technical tests) were not found. Neither firm's candidate pages mention tests, and searches could not run.
- Criteria's page gives no list of individual skills tests (for example, which software or typing tests) and no lengths.
