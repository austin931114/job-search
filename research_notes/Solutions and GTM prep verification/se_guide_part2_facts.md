# Solutions engineer and forward deployed engineer guide, part 2: fact check

Checked on 2026-12-23. Files checked (read only, not edited):

- `site/data/interview/se-topics-2.js` (topic groups tech, fde, similar, end)
- `site/data/guide/solutions-rounds.js` (sections sol-loop, sol-decomp, sol-code, sol-evals)
- `site/data/q/seloop.js` (sel-01 to sel-14) and `site/data/q/livecoding.js` (lc-01 to lc-19)
- Source keys `[[key]]` resolve in `site/data/interview/se-sources.js`. Background: `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md`.

How it was checked:

- Employer pages and postings first: careers pages, and the public job board data of Greenhouse, Lever, Ashby and amazon.jobs. Then the cited secondary pages where a claim rests on them.
- Rows marked "tally" were recounted with `research_notes/se-fde-interviews-2026-12-22/count.py` on the project's own tables (`reports.tsv`, `steps.tsv`, `postings.tsv`). That shows that the guide matches its own data. It does not prove the underlying candidate reports.
- Code, arithmetic and SQL were run locally (Python 3.14.2, sqlite).
- "(2026 ...)" in the verdict column means the source or rule is dated 2026. "Changed in 2026" means the fact itself changed this year.
- Sources are paraphrased. No candidate's interview or test question is recorded. The GitHub links are employers' own published exercises or an open prep guide, not candidate submissions. No recruiter names or emails.
- The PostHog handbook page contains text addressed to AI agents (an install command and a feedback request). It was ignored, and nothing from it was run.

## Key questions: what primary sources say

### Palantir

- **Takeaway.** Palantir prints a general process and a timeline for students and early talent. The timeline names the learning and the decomposition interviews. Palantir prints no steps for deployment strategists, and no rule on AI tools.
- General page: one or two phone interviews, then an onsite. Onsite questions ask how you executed, challenged yourself, motivated others, made judgments and failed. [Source](https://www.palantir.com/careers/getting-hired/)
- Phone page: one or two calls of 20 to 45 minutes. HackerRank or Google Docs may be used. Start with a simple solution. An answer comes within a week or two. [Source](https://www.palantir.com/careers/getting-hired/the-phone-interview/)
- Students and early talent page: the process differs for Forward Deployed Software Engineer and Software Engineer. Timeline: a HackerRank coding challenge; a 30 minute recruiter chat; a 30 to 45 minute technical interview with an engineer; a virtual onsite of two one-hour interviews, learning and decomposition, with behavioral and technical questions; a hiring manager interview based on the onsite; the offer. The page also contrasts Dev teams (one capability, many customers) with Delta teams of FDSEs (one customer, many capabilities). [Source](https://www.palantir.com/careers/students-and-early-talent/)
- "Re-engineering" and "past experience" as round names appear only on prep sites, for example the Design Gurus guide. The nearest Palantir texts are the onsite advice above and the page on existing systems. [Source](https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/)
- AI tools: no Palantir page states a rule. Prep guides say AI is not allowed. Treat it as unknown and ask the recruiter.
- Pay on Palantir's own postings (Lever, 2026): FDSE in the US $135,000 to $200,000 plus restricted stock; FDSE new grad $135,000 to $145,000; Deployment Strategist (Chicago, New York) $110,000 to $170,000. No posting prints interview steps. [Source](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37) [Source](https://jobs.lever.co/palantir/bc087dba-1e41-49e0-83bd-36832122363d)
- "Foundry Deployment Strategist" is not a Palantir job. Palantir partner consultancies that deliver Foundry projects (Unit8, PVM and others) use the title and run their own interviews. One Unit8 US posting paid $130,000 to $180,000 and was taken down in October 2026. An unrelated robotics company called Foundry also hires deployment strategists. [Source](https://builtincharlotte.com/job/deployment-strategist-usa/10661305)

### AI tool rules on employers' own pages

- Anthropic (updated July 10, 2025): write the first draft of an application yourself, then Claude may refine it. No Claude in take-homes or live interviews unless they say otherwise. [Source](https://www.anthropic.com/candidate-ai-guidance)
- OpenAI: the rules differ by interview, the preparation materials say what is allowed, and you should ask the recruiter if unsure. [Source](https://openai.com/interview-guide/)
- Datadog (updated May 13, 2026): no AI in live interviews unless you are told in advance that the interview tests AI skills. Take-homes may use AI for structure and research, and the use must be disclosed. [Source](https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/)
- Snowflake (January 20, 2026): application answers in your own words; no AI in written assessments, take-homes, technical exercises or coding interviews; one coding interview is in person. AI is fine for polishing a resume, mock practice and research. [Source](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview)
- Google: AI tools are not permitted in interviews. [Source](https://www.google.com/about/careers/applications/how-we-hire/)
- Sierra (April 22, 2026, new this year): engineering candidates plan, build for about two hours with AI tools of their choice, then demo and explain how they used AI. Sierra decided that this applies to infrastructure roles as well. [Source](https://sierra.ai/blog/the-ai-native-interview)
- Elastic: AI is fine for organizing your thoughts or polishing a resume, but it should not do the thinking for you. [Source](https://www.elastic.co/careers/how-we-hire)
- Amazon, changed in 2026: since January 2026 the online coding assessment for software development engineers lets candidates work with an interactive AI assistant. [Source](https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon) In February 2025, press reports described internal guidelines that bar GenAI tools in interviews unless Amazon permits them. [Source](https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews) AWS's own hiring page states no AI rule. [Source](https://aws.amazon.com/careers/how-we-hire/)
- Postings with their own rules (2026): ClickHouse runs live SQL without AI [Source](https://jobs.ashbyhq.com/clickhouse/c3a55a5b-479c-409c-b5c5-8e0eec6b25f2); Provectus expects AI and judges how you use it [Source](https://jobs.lever.co/provectus/5c0f91d1-9a44-49db-a3a8-248bb0522074); Clicks Health allows any AI if you say how you used it [Source](https://www.ycombinator.com/companies/clicks-health/jobs/YsqWAXA-forward-deployed-strategist); Glean gives every candidate a short exercise or discussion about AI [Source](https://job-boards.greenhouse.io/gleanwork/jobs/4755859005); Deepgram (a pre-sales post in Singapore) asks you to walk through a workflow you built and where you drew the line between AI and your own judgment [Source](https://jobs.ashbyhq.com/Deepgram/d28f0a61-4a59-4817-b101-3457077b01b7).

### Other employers that hire forward deployed engineers

- OpenAI: final interviews are typically 4 to 6 hours with 4 to 6 people over 1 to 2 days; an answer within one week; references may be asked for then; take-home projects may be used, with no time limit printed. FDE postings print no steps. FDE in San Francisco, New York and Seattle: $185,000 to $300,000 plus equity (2026). [Source](https://openai.com/interview-guide/) [Source](https://jobs.ashbyhq.com/openai/967f94aa-1706-4dba-ac89-bfbc2c38b688)
- Anthropic: FDE postings print no steps, and the AI guidance above applies. FDE in New York, San Francisco and Seattle: $280,000 to $320,000 (December 2026). [Source](https://job-boards.greenhouse.io/anthropic/jobs/5302966008)
- Scale AI: postings print no steps. FDSE, Public Sector: $138,000 to $292,560 by location tier. Frontier Agents Engineer (forward deployed), San Francisco: $180,000 to $225,000 (November 2026). [Source](https://job-boards.greenhouse.io/scaleai/jobs/4481921005) [Source](https://job-boards.greenhouse.io/scaleai/jobs/4694861005)
- Ramp: its engineering blog says that drive predicts success best, coding is a bar to pass, customer-facing experience is helpful but not needed, and some people with mixed coding interviews became excellent FDEs. 7 of its 16 FDEs had founded companies. It prints no rounds, take-home, trial or AI rule. FDE postings: $189,000 to $330,000 plus equity; AI Solutions Engineer: $119,000 to $275,000. [Source](https://builders.ramp.com/post/forward-deployed-engineering) [Source](https://jobs.ashbyhq.com/ramp/b614563f-3ce6-4dca-b5ba-0e5a6c8bda27)
- Salesforce (Agentforce FDE): no Salesforce page found that prints the FDE loop. Only Glassdoor and prep sites describe it, so none of it is used here.
- ElevenLabs: FDE and deployment strategist postings print no steps, AI rule or pay. Strategists find high-impact use cases, spend time onsite with customers, and work with the FDSEs who build. [Source](https://jobs.ashbyhq.com/ElevenLabs/7758cdc5-b5c9-4a5c-8c80-11678f7cba9d)
- Honeycomb: FDE postings print no steps. US remote: $112,000 to $148,000; UK and Ireland: £96,400 to £108,960 (December 2026). [Source](https://job-boards.greenhouse.io/honeycomb/jobs/5492289008)
- Vultr (December 22, 2026): FDE, US remote, $135,000 to $150,000; Senior FDE $150,000 to $165,000. No steps printed. [Source](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180)
- Small companies print trial days: Zymbly (paid, at a customer), Arini (two days in San Francisco), The Prompting Company (a paid short task), Sauna (paid, in person), Clicks Health (a day in the office). [Source](https://www.ycombinator.com/companies/zymbly/jobs/ueWPYCh-forward-deployed-engineer) [Source](https://jobs.ashbyhq.com/sauna.ai/aa78d487-4a6d-4445-8a6c-380e1eca0aec)

### Job titles

- AWS solutions architect: AWS's own posting calls the account SA the customer's technical advisor from first engagement through production and beyond. So the job is before and after the sale. [Source](https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket)
- AWS partner solutions architect: part of the AWS Specialist and Partner Organization, where partner teams own the strategy, recruiting, development and growth of technology and consulting partners. The work is mostly with partners, not end customers. The guide does not cover this title. [Source](https://www.amazon.jobs/en/jobs/10593744/senior-public-sector-partner-solutions-architect-applied-ai-partner-solutions-architecture)
- AWS technical account manager: part of AWS Enterprise Support. Grows adoption and guides operations for existing customers. [Source](https://www.amazon.jobs/en/jobs/10624439/sr-technical-account-manager-strategic-industries-hcls)
- Amazon customer success manager: works with vendors who sell on Amazon.com, not with AWS. A 60 minute phone screen, then four to five 60 minute interviews, and an outcome within 5 business days. [Source](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/customer-success-manager)
- Microsoft cloud solution architect: the postings sit in CE&S (consulting, customer success and support) and focus on taking customers from a pilot to lasting use. [Source](https://careers.microsoft.com/v2/global/en/locations/dc-metro.html)
- Deployment strategist compared with FDE: ElevenLabs and Mistral strategist postings put use cases, business value and customer leaders first, while FDSEs build. Palantir pays its strategists less than its FDSEs ($110,000 to $170,000 against $135,000 to $200,000).
- Implementation roles: not checked against a posting.

### Pay, quizzes and gaps

- Pay: every employer range in the guide was rechecked on a live 2026 posting and still matches. The Cresta range belongs to a Senior title. The BLS median ($124,900, May 2025) is current on the BLS page, modified November 30, 2026. The PreSales Collective article on pay splits has no date. Most survey answers came in late 2022.
- Quizzes: all 14 marked answers in seloop.js and all 19 in livecoding.js are right, and their explanations match their sources. The quiz counts printed in solutions-rounds.js (14, 14, 32, 16) are right, because the quiz page also takes questions tagged with the same topic from other files.
- Gaps (not opened): candidate reports (c_ keys), prep guides (ac_ and pf_ keys), FastPrep, fdeprep's source list, the Hacker News comment about VMware, MeridianLink, PreSales Collective's article on the hiring process, and the Databricks PDF of April 2025 (the current postings confirm its order of steps). Google Cloud's solutions architect job and implementation jobs were not checked.

## Verification table

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source URL | Date checked |
|---|---|---|---|---|---|---|
| B-1 | se-topics-2, tech intro (line 26) | Almost half of solutions postings are from Databricks, MongoDB, Snowflake; at the other 29 employers SQL 5%, Python 43%, big cloud 27% | Correct | Tally: 268 of 552 from those three; the other 284 at 29 employers show SQL 5%, Python 43%, AWS, Azure or Google Cloud 27% | research_notes/se-fde-interviews-2026-12-22/count.py | 2026-12-23 |
| B-2 | se-topics-2, screen (line 27) | 46 of 76 reports have a technical interview; in at least 13 people wrote code | Correct | Tally: 46 list that round; 13 of them carry the code tag (14 reports with code in all) | research_notes/se-fde-interviews-2026-12-22/reports.tsv | 2026-12-23 |
| B-3 | se-topics-2, screen (line 27) | GitLab's has three parts: its field and AI, its values, working from home | Correct | GitLab technical peer interview, 60 minutes: DevSecOps, AI and platform knowledge; GitLab values; remote work at an all-remote company | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/peer_instructions/ | 2026-12-23 |
| B-4 | se-topics-2, coding (line 63) | 14 of 45 FDE reports code, none of 24 SA; Databricks prints live coding for SEs and SAs | Correct | Tally matches. Databricks Sr. Solutions Engineer (US, $152,300 to $209,450) and Senior Solutions Architect (L6) both list a live coding assessment. Both are Senior titles | https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002 and https://databricks.com/company/careers/open-positions/job?gh_jid=8819053002 | 2026-12-23 |
| B-5 | se-topics-2, coding (line 65) | TypeScript, JavaScript or React in 51% of FDE postings; ClickHouse: SQL, live, without AI | Correct (2026 posting) | Tally 51%. ClickHouse FDE (India, April 2026): a 90 minute session to write and tune SQL live, without AI tools | https://jobs.ashbyhq.com/clickhouse/c3a55a5b-479c-409c-b5c5-8e0eec6b25f2 | 2026-12-23 |
| B-6 | se-topics-2, coding (line 68); also lc-01, sel-08 | A Cresta candidate had working code in 30 minutes and was turned down for not asking questions and comparing options first | Correct (2026) | A career coach's write-up (November 18, 2026) of a talk by a Cresta technical recruiter tells this case. Secondhand, not a Cresta page | https://richcareers.substack.com/p/an-engineer-passed-the-technical | 2026-12-23 |
| B-7 | se-topics-2, coding (line 70) | A Cresta recruiter says SEs who apply for FDE jobs often fail here, because demos need little code | Correct (2026) | The same write-up says so | https://richcareers.substack.com/p/an-engineer-passed-the-technical | 2026-12-23 |
| B-8 | se-topics-2, coding (line 90) | Palantir asks you to think of edge cases and ways code breaks, and to know what each library call does and costs | Correct | Palantir's page on good code says this, and says it will not ask about obscure language features | https://www.palantir.com/careers/getting-hired/writing-good-code/ | 2026-12-23 |
| B-9 | se-topics-2, coding, worked example | The example prints Herndon 1 and skips rows without an id | Correct | Ran: prints Herndon 1; two bad rows counted; a numeric id merges with its text form | local run, Python 3.14.2 | 2026-12-23 |
| B-10 | se-topics-2, algo (line 115) | 14 FDE reports have code, 4 a puzzle: easy at OpenAI, medium at Cresta, hard at Scale AI; first technical screen at Palantir | Correct | Tally: 4 with a classic problem; the writers rate them OpenAI Easy, Cresta Moderate, Scale AI Difficult, Palantir Difficult. Reports not reopened | research_notes/se-fde-interviews-2026-12-22/reports.tsv | 2026-12-23 |
| B-11 | se-topics-2, algo (line 115) | FastPrep: one person with two hard ones at Databricks; fdeprep: a medium one at Google in July 2026 | Cannot verify | Not opened | https://www.fastprep.io/experience/databricks-forward-deployed-engineer-interviews-7-experiences-2iy56qg6in and https://fdeprep.dev/forward-deployed-engineer-interview | 2026-12-23 |
| B-12 | se-topics-2, algo (lines 120, 142) | Palantir: just try something; a new problem is rarely unique once the details are gone | Correct | Palantir's page on technical problems says both | https://www.palantir.com/careers/getting-hired/solving-technical-problems/ | 2026-12-23 |
| B-13 | se-topics-2, algo (line 141) | Palantir asks for the cost in memory and time, and what a faster version changes in real life | Correct | Palantir's efficiency page covers time and space and the practical effect of an optimization | https://www.palantir.com/careers/getting-hired/analyzing-the-efficiency-of-code/ | 2026-12-23 |
| B-14 | se-topics-2, algo, deep part | 100,000 rows: a sort is about 1.7 million steps, all pairs about 5 billion; 10,000 bookings about 50 million pairs | Correct | Computed: 1.66 million, 5.0 billion, 50 million | local run, Python 3.14.2 | 2026-12-23 |
| B-15 | se-topics-2, aicoding table | Anthropic: not live and not at home, unless it says otherwise | Correct | Anthropic guidance, updated July 10, 2025 | https://www.anthropic.com/candidate-ai-guidance | 2026-12-23 |
| B-16 | se-topics-2, aicoding table | Snowflake: also not in the answers on its form | Correct (2026 page) | Snowflake, January 20, 2026: application answers must be your own; no AI in assessments, take-homes, exercises or coding interviews; one coding interview in person | https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview | 2026-12-23 |
| B-17 | se-topics-2, aicoding table | Google: not in interviews | Correct | Google's hiring and interview tips pages say AI tools are not permitted in interviews | https://www.google.com/about/careers/applications/how-we-hire/ | 2026-12-23 |
| B-18 | se-topics-2, aicoding table (line 158) | Two prep guides say the same (no AI in interviews) about Amazon and Palantir | Partly right (changed in 2026) | Since January 2026 Amazon's online coding assessment for software development engineers includes an interactive AI assistant. 2025 press reports describe a rule against GenAI in interviews unless permitted. Palantir publishes no rule; only prep guides do | https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon and https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews | 2026-12-23 |
| B-19 | se-topics-2, aicoding table | Datadog: not live, unless the interview is announced as AI coding | Correct (2026 page) | Datadog guidelines, updated May 13, 2026 | https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ | 2026-12-23 |
| B-20 | se-topics-2, aicoding table | OpenAI: it depends on the round, and its notes say which | Correct | OpenAI: rules vary by interview; the preparation materials explain what is allowed | https://openai.com/interview-guide/ | 2026-12-23 |
| B-21 | se-topics-2, aicoding table | Stripe allows AI in the last coding round, says a prep guide | Cannot verify | Prep guide not opened; no Stripe page found | https://www.aced.io (ac_stripe) | 2026-12-23 |
| B-22 | se-topics-2, aicoding table | Provectus: expected and judged, when you plan a solution for 90 minutes | Correct (2026 posting) | Provectus FDE: a 1.5 hour live building session; it expects AI and looks at how you use it; base $180,000 to $250,000 | https://jobs.lever.co/provectus/5c0f91d1-9a44-49db-a3a8-248bb0522074 | 2026-12-23 |
| B-23 | se-topics-2, aicoding table | WorkOS: welcome | Correct | WorkOS README: documentation, search and AI are welcome in the 50 minute live session | https://github.com/workos/se-live-interview | 2026-12-23 |
| B-24 | se-topics-2, aicoding table | Sierra, for software engineers | Correct (new in April 2026) | Sierra, April 22, 2026: a two hour build with AI tools of choice, then a review of how AI was used; it covers engineering hiring, infrastructure included | https://sierra.ai/blog/the-ai-native-interview | 2026-12-23 |
| B-25 | se-topics-2, aicoding table | Algolia, if you understand every setting | Correct | Algolia encourages AI tools, but you must explain what you built, why, and its effect on search, including which attributes you indexed and made searchable | https://github.com/algolia/solutions-hiring-assignment | 2026-12-23 |
| B-26 | se-topics-2, aicoding table | Clicks Health, if you say how you used them | Correct | Clicks Health posting says so | https://www.ycombinator.com/companies/clicks-health/jobs/YsqWAXA-forward-deployed-strategist | 2026-12-23 |
| B-27 | se-topics-2, aicoding more | 3 of 76 reports mention AI tools; published exercises allow or expect AI, and some want a record | Correct | Tally 3. Cassi: record AI use in DECISIONS.md. Matic: AI expected, plus AI_LOG.md. Coframe: name every AI tool in the video. Polar: heavy AI use expected | https://github.com/cassi-home/pawtrack-integration-challenge and https://github.com/Matic-Tribe-AB/matic-take-home-assignment and https://github.com/Coframe/fde-take-home and https://github.com/polar-analytics/solutions-engineer-case | 2026-12-23 |
| B-28 | se-topics-2, aicoding (lines 176, 189) | Matic wants at least one case where you corrected the AI; Cassi wants what you checked in fixes the AI suggested | Correct | Both READMEs say so | https://github.com/Matic-Tribe-AB/matic-take-home-assignment and https://github.com/cassi-home/pawtrack-integration-challenge | 2026-12-23 |
| B-29 | se-topics-2, takehome (line 211) | 19 of 76 reports have a take-home (12 FDE, 4 CS, 3 SA); 14 of 54 printed jobs name work at home | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/count.py | 2026-12-23 |
| B-30 | se-topics-2, takehome (line 211) | Published exercises run from 90 minutes to about four hours; ClickHouse: three to four hours, three working days | Correct (2026 posting) | Cassi 90 minutes; Ethyca 3 to 4 hours; Matic 2 to 4 hours, 4 at most. ClickHouse FDE India: 3 to 4 hours in 3 working days; its TAM Architect postings say 4 to 5 hours | https://github.com/cassi-home/pawtrack-integration-challenge and https://github.com/ethyca/fde-takehome and https://jobs.ashbyhq.com/clickhouse/c3a55a5b-479c-409c-b5c5-8e0eec6b25f2 | 2026-12-23 |
| B-31 | se-topics-2, takehome (line 212) | Ethyca: faults in a product you do not know; Clicks Health: written instructions for an agent and where it fails; Terminal: 72 hours for a case, then a talk | Correct | Ethyca: not a programming test; reproduce a customer's issue and write tickets. Clicks: about an hour at home and a 30 minute call. Terminal: 72 hours to prepare, then 60 minutes | https://github.com/ethyca/fde-takehome and https://www.ycombinator.com/companies/terminal/jobs/yD28Izp-founding-customer-engineer | 2026-12-23 |
| B-32 | se-topics-2, takehome (line 225) | Diagrid, Cassi and Matic print what they grade; WorkOS asks you not to do the task early | Correct | Each of the three has an evaluation section. WorkOS says not to implement before the session | https://github.com/workos/se-live-interview | 2026-12-23 |
| B-33 | se-topics-2, takehome (line 238) | Diagrid grades the framework, business value, clarity, code and real use; extra credit for failure and recovery and for trade-offs | Correct | Matches Diagrid's criteria and bonus list. The bonus list also has a Dapr API or MCP server, and a realistic customer use case | https://github.com/diagrid-labs/diagrid-solns-eng-take-home | 2026-12-23 |
| B-34 | se-topics-2, takehome (lines 239, 240) | Polar: messy identity data, heavy AI, must be usable by the business; Coframe: two hours, code and a recorded video | Correct | Both READMEs say so | https://github.com/polar-analytics/solutions-engineer-case and https://github.com/Coframe/fde-take-home | 2026-12-23 |
| B-35 | se-topics-2, takehome, sample plan | 34 + 4 + 2 = 40 minutes | Correct | Arithmetic | local check | 2026-12-23 |
| B-36 | se-topics-2, unfamiliar (line 262) | In 6 of 45 FDE reports and 0 of 24 SA; Palantir: far more time on existing code; five steps from an open guide | Correct | Tally. Palantir's page on existing systems. Design Gurus: reproduce, form a hypothesis, isolate, fix, verify | https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/ and https://github.com/design-gurus/forward-deployed-engineer-interview | 2026-12-23 |
| B-37 | se-topics-2, unfamiliar (line 283) | A guide lists the usual faults: counting twice, missing first or last item, empty value, kept state, wrong unit or time zone | Correct | Design Gurus defect table: double counting, boundary error, missing value, stale state (its fifth row was not rechecked) | https://github.com/design-gurus/forward-deployed-engineer-interview | 2026-12-23 |
| B-38 | se-topics-2, unfamiliar (line 284) | Cassi asks for a test that would have caught the fault and a written decision on a customer request | Correct | Cassi: a guard or test that fails before the fix and passes after it, and a written call in DECISIONS.md | https://github.com/cassi-home/pawtrack-integration-challenge | 2026-12-23 |
| B-39 | se-topics-2, design (line 305) | 10 of 76 reports have design, half SA; 10 of 54 printed jobs; Databricks prints design for SEs | Correct | Tally SA 5, FDE 5; steps 10; Databricks lists a design and architecture interview | https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002 | 2026-12-23 |
| B-40 | se-topics-2, design (lines 307, 640, 907) | A former AWS hiring manager turned down correct lists of services; learning 200 services is wasted effort | Correct | Post of November 27, 2025 by a former AWS principal SA who sat on hiring panels: a correct list was rejected; most prep is wasted; 200 services give shallow knowledge | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o | 2026-12-23 |
| B-41 | se-topics-2, design (lines 316, 328) | An Amazon report: no diagram, rising requirements; a prep guide says the same | Cannot verify | Not opened | c_amzgen and ac_aws (aced.io) | 2026-12-23 |
| B-42 | se-topics-2, design (line 327) | Two former AWS people disagree: solid knowledge in every area for the phone round, or depth in what you used | Correct (2026 post) | A 2026 post by a former AWS SA who sells a course: solid knowledge across compute, networking, storage, security, microservices and DevOps. The 2025 post: depth in services you have used | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you | 2026-12-23 |
| B-43 | se-topics-2, assessment table | AWS work style 10 to 20 minutes; work situations 20 to 60 minutes | Correct | AWS: work style assessment 10 to 20 minutes; work sample simulation 20 to 60 minutes | https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| B-44 | se-topics-2, assessment table | Cloud knowledge: harder than the Associate exam, easier than the Professional one | Correct (2026 post) | The 2026 post places it between the SA Associate and Professional exams. AWS itself does not say this | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you | 2026-12-23 |
| B-45 | se-topics-2, assessment table | Timed code: Scale AI, Palantir | Correct | Palantir's student timeline starts with a HackerRank challenge, and its phone page says HackerRank may be used. Scale AI rests on a report, not reopened | https://www.palantir.com/careers/students-and-early-talent/ and https://www.palantir.com/careers/getting-hired/the-phone-interview/ | 2026-12-23 |
| B-46 | se-topics-2, assessment more (line 348) | 19 of 76 reports have an online test; 8 at Amazon or AWS | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/reports.tsv | 2026-12-23 |
| B-47 | se-topics-2, evals (lines 378, 400, 408) | 20 to 50 simple tasks are a great start; 3 passes of 4 gives three in a row in about 42 of 100; the every-time measure counts for a customer | Correct (2026 article) | Anthropic, January 9, 2026: 20 to 50 tasks from real failures; 0.75 cubed is about 42%; pass^k measures consistency | https://www.anthropic.com/research/demystifying-evals-for-ai-agents | 2026-12-23 |
| B-48 | se-topics-2, evals (line 409) | Glean: every candidate does a short exercise or talk about how they use AI | Correct (2026 posting) | Glean Enterprise Solutions Engineer, East (remote US, updated December 21, 2026): the process includes a brief AI-focused exercise or discussion about how you think about, design and use AI | https://job-boards.greenhouse.io/gleanwork/jobs/4755859005 | 2026-12-23 |
| B-49 | se-topics-2, decomp (line 432) | Palantir calls it decomposition, in the timeline on its page for students | Correct | Palantir's student page: two one-hour onsite interviews, learning and decomposition. The guide cites fdeprep instead of Palantir | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| B-50 | se-topics-2, decomp (line 433) | Provectus 90 minutes; Zymbly two hours on a real problem while they play users; Turing Labs 75 minutes, half finding, half building | Correct | All three postings say so | https://jobs.lever.co/provectus/5c0f91d1-9a44-49db-a3a8-248bb0522074 and https://www.ycombinator.com/companies/zymbly/jobs/ueWPYCh-forward-deployed-engineer and https://www.ycombinator.com/companies/turing-labs-inc/jobs/TrS7dJW-forward-deployed-engineer | 2026-12-23 |
| B-51 | se-topics-2, decomp (line 434) | 11 of 45 FDE reports have a vague problem; 14 of 25 FDE printed jobs a case; Palantir has a page on open questions | Correct | Tally 11 and 14; the page exists | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ | 2026-12-23 |
| B-52 | se-topics-2, decomp (line 457) | Palantir: alternatives and trade-offs, stay pragmatic, a working idea first, expand later | Correct | Palantir's page on open-ended questions says so | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ | 2026-12-23 |
| B-53 | se-topics-2, decomp (line 458) | An open guide says such rounds grade five things | Correct | The Design Gurus decomposition page lists the same five, credited to prep guides | https://github.com/design-gurus/forward-deployed-engineer-interview | 2026-12-23 |
| B-54 | se-topics-2, change (line 518) | 3 of 76 reports show a change halfway; a former AWS hiring manager changed the problem on purpose, and good candidates adapted | Correct | Tally 3. The 2025 post describes changing the problem and hiring the candidate who adapted the design | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o | 2026-12-23 |
| B-55 | se-topics-2, learning (line 553) | It is known mostly from Palantir | Correct | Palantir's own student timeline names a learning interview. The infrastructure report was not reopened | https://www.palantir.com/careers/students-and-early-talent/ | 2026-12-23 |
| B-56 | se-topics-2, learning (line 553) | For strategists, a prep site describes an invented query language | Cannot verify | Not opened; Palantir prints no strategist steps | https://prepfully.com/interview-guides/palantir-deployment-strategist | 2026-12-23 |
| B-57 | se-topics-2, learning (lines 553, 557) | The first ten minutes follow an open guide | Correct | The Design Gurus learning round page has a plan for the first ten minutes | https://github.com/design-gurus/forward-deployed-engineer-interview | 2026-12-23 |
| B-58 | se-topics-2, trial (line 579) | 4 of the 10 postings with a trial say it is paid | Correct | steps.tsv: 10 trial postings; paid at Sauna, Zymbly, The Prompting Company and Sira | research_notes/se-fde-interviews-2026-12-22/steps.tsv | 2026-12-23 |
| B-59 | se-topics-2, trial (line 591) | 8 of 25 FDE and 1 of 22 SE printed jobs have a trial; all small companies | Correct | Tally (the SE one is Finto); all ten are startups | research_notes/se-fde-interviews-2026-12-22/steps.tsv | 2026-12-23 |
| B-60 | se-topics-2, trial (line 591) | Zymbly paid and at a customer; Arini two days on one project; The Prompting Company pays for a short task; PostHog has a paid day | Correct | Zymbly: paid trial at a customer, speaking with users. Arini: a 2-day project in San Francisco, pay not stated. Prompting: paid short task. PostHog: a paid full day (USD 1,000 for customer success) | https://www.ycombinator.com/companies/zymbly/jobs/ueWPYCh-forward-deployed-engineer and https://www.ycombinator.com/companies/arini/jobs/UatrDy5-forward-deployed-engineer and https://www.ycombinator.com/companies/the-prompting-company/jobs/BulSAbS-forward-deployed-engineer and https://posthog.com/handbook/people/hiring-process/sales-cs-hiring | 2026-12-23 |
| B-61 | se-topics-2, sa what (line 623) | At GitLab and Databricks it is pre-sales, like a solutions engineer | Correct | GitLab's SA panel is discovery and a tailored demo; the Databricks SA loop ends with a Build, Demo, Pitch presentation | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ and https://databricks.com/company/careers/open-positions/job?gh_jid=8819053002 | 2026-12-23 |
| B-62 | se-topics-2, sa what (line 623) | At AWS and Google Cloud it is pre-sales as well, with more design and breadth | Partly right | AWS's own posting (December 16, 2026) calls the account SA the customer's technical advisor from first engagement through production and beyond, so it is before and after the sale. Google Cloud not checked | https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket | 2026-12-23 |
| B-63 | se-topics-2, sa what (line 623) | Microsoft's cloud solution architect works mostly after the sale | Correct | The CSA postings sit in CE&S (consulting, customer success, support) and focus on lasting use after a pilot. The cited link is a locations page that lists them, not one posting | https://careers.microsoft.com/v2/global/en/locations/dc-metro.html | 2026-12-23 |
| B-64 | se-topics-2, sa (lines 627, 636) | An online test in 10 of 24 SA reports, 7 at Amazon or AWS; 10 of the 24 from Amazon or AWS | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/reports.tsv | 2026-12-23 |
| B-65 | se-topics-2, sa (line 637) | GitLab's SA panel is a discovery and a demo | Correct | Panel plan: introductions and discovery 10 to 15, tailored demo 20 to 30, discussion 15 to 20 minutes | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ | 2026-12-23 |
| B-66 | se-topics-2, sa (line 641) | At AWS the behavioral part can be more than half of the final day | Correct (2026 post) | The 2026 post: three of the five loop rounds are behavioral | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you | 2026-12-23 |
| B-67 | se-topics-2, sa (line 646) | AWS: a test, a phone round that goes wide, four to six final interviews, often a presentation | Correct (2026 post) | The 2026 post: the online assessment is required for most people; a wide phone round; a five-round loop with a 20 minute presentation and 10 minutes of questions | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you | 2026-12-23 |
| B-68 | se-topics-2, sa (lines 646, 658) | Many teams also ask for a written work sample | Cannot verify | Only the prep guide says so. The 2026 post and AWS's page do not mention one | ac_aws (aced.io) and https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| B-69 | se-topics-2, sa (line 659) | Someone with an Amazon offer suggests splitting the final round over two days | Cannot verify | Report not reopened. A 2025 AWS TAM report also had its loop over two days | https://www.aced.io/experiences?role=solutions-architect | 2026-12-23 |
| B-70 | se-topics-2, tam what | The customer has already bought; keep them running, using the product and renewing | Correct | AWS Sr. TAM posting (December 9, 2026): AWS Enterprise Support; grows adoption and guides operations | https://www.amazon.jobs/en/jobs/10624439/sr-technical-account-manager-strategic-industries-hcls | 2026-12-23 |
| B-71 | se-topics-2, tam table (line 673) | AWS: an assessment, a one-hour technical screen, four to five finals, no coding | Cannot verify | Prep guide not opened; AWS prints no TAM loop. A 2025 TAM report had four one-hour rounds over two days | https://prepfully.com/interview-guides/aws-technical-account-manager | 2026-12-23 |
| B-72 | se-topics-2, tam table (line 674) | MongoDB (2021), specialist: a role-play with a future colleague after a prep call, then made-up accounts to put in order | Correct | MongoDB blog, September 9, 2021 | https://www.mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb | 2026-12-23 |
| B-73 | se-topics-2, tam table (line 675) | MongoDB (2021), manager: a talk of about 20 minutes on a case they send, then a first meeting with a made-up new customer | Partly right | The use case is sent before a peer interview and discussed there for about 20 minutes. The last step is a mock onboarding meeting that you structure, with a prep call before it | https://www.mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb | 2026-12-23 |
| B-74 | se-topics-2, tam table (line 676) | PostHog, customer success: a short pitch and scenario questions, then a paid day of job tasks, with a demo | Correct | A small-team interview with scenario questions and a quick pitch (not a full demo), then a paid full day with real work such as ranking customers or a demo | https://posthog.com/handbook/people/hiring-process/sales-cs-hiring | 2026-12-23 |
| B-75 | se-topics-2, tam table (line 677) | PostHog, TAM: demo your current product for 15 to 20 minutes to someone who plays a customer, then a paid day | Correct | Questions for 25 to 30 minutes, then a 15 to 20 minute role-play demo of your current product, then the paid day | https://posthog.com/handbook/people/hiring-process/sales-cs-hiring | 2026-12-23 |
| B-76 | se-topics-2, tam (line 681) | An Amazon CSM works with the companies whose products Amazon.com sells, not AWS customers | Correct | Amazon: CSMs work with vendor partners on their Amazon.com business | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/customer-success-manager | 2026-12-23 |
| B-77 | se-topics-2, tam (line 690) | For AWS, go wide first, then two or three areas in depth | Cannot verify | Prep guide not opened | https://prepfully.com/interview-guides/aws-technical-account-manager | 2026-12-23 |
| B-78 | se-topics-2, tam (line 701) | PostHog: about 6,000 applied or contacted, 479 first calls, 187 technical, 41 paid days, 12 offers | Correct (2026 post) | PostHog, October 26, 2026: 4,345 applied and 1,702 contacted; 479; 187; 83 culture calls; 41; 12 | https://posthog.com/blog/hiring-technical-csms | 2026-12-23 |
| B-79 | se-topics-2, tam (line 702) | Someone who passed the AWS loop: four one-hour rounds over two days, a fast quiz over six areas, deeper after each right answer | Correct | AWS TAM report of February 27, 2025: two technical and two behavioral rounds over two days; a rapid breadth round over six areas; the depth round got harder with each right answer | https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience | 2026-12-23 |
| B-80 | se-topics-2, tam (line 723) | Agave prints a 30 minute mock onboarding call with a team member as the customer | Correct | Agave posting; $130,000 to $190,000 | https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer | 2026-12-23 |
| B-81 | se-topics-2, tam (line 723) | MeridianLink's video interview may include an exercise for the job | Cannot verify | Not opened | meridian key in se-sources.js | 2026-12-23 |
| B-82 | se-topics-2, impl what | From contract to daily use; implementation titles; close to FDE work with more planning, less code | Cannot verify | No implementation posting was checked | none | 2026-12-23 |
| B-83 | se-topics-2, strategist what | Find where the product fits, prove it pays, get people to use it; less code than FDE, more presenting to leaders | Correct | ElevenLabs strategist postings (2026): find high-impact use cases, work onsite, partner with the FDSEs who build. Mistral's strategist loops test business sense | https://jobs.ashbyhq.com/ElevenLabs/7758cdc5-b5c9-4a5c-8c80-11678f7cba9d and https://jobs.ashbyhq.com/mistral.ai | 2026-12-23 |
| B-84 | se-topics-2, strategist table | Palantir, Sierra, Cursor and OpenAI rows | Cannot verify | Prep sites and one report, not opened. Palantir's strategist postings print no steps | pf_pal, ac_sierra, ac_cursor, c_oaids in se-sources.js | 2026-12-23 |
| B-85 | se-topics-2, strategist table (line 759) | Mistral, printed: 45 minutes on business sense, AI in depth, then a customer meeting to play and a use case to scope | Partly right (2026 postings) | True for the cited posting only (AI Deployment Strategist, Physics, Palo Alto, December 8, 2026). Most Mistral strategist postings of 2026 print: business acumen 45 minutes, LLM deep dive 60 minutes, a panel on work prepared at home, a value talk of 30 minutes, references | https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7 and https://jobs.ashbyhq.com/mistral.ai | 2026-12-23 |
| B-86 | se-topics-2, strategist more (line 762) | What we know rests on candidate reports and prep sites | Partly right | Mistral prints its steps in its strategist postings. Palantir prints none | https://jobs.ashbyhq.com/mistral.ai | 2026-12-23 |
| B-87 | se-topics-2, ask table and more | Three questions from a staffing firm's list; about four AEs per SE from a 2023 article without a source; three at Sourcegraph | Correct | KORE1 (October 15, 2026) lists questions on the SE to AE ratio, the demo system owner, and pilots run and converted. PreSales Collective (September 15, 2023) gives a global median of 4 AEs per SC, no source. Sourcegraph pairs CEs 1 to 3 with AEs | https://www.kore1.com/sales-engineer-interview-questions/ and https://www.presalescollective.com/content/9-key-technical-sales-metrics-your-team-needs-to-know and https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md | 2026-12-23 |
| B-88 | se-topics-2, ask more | A Cresta recruiter sees it in the feedback when someone asked nothing | Correct (2026) | The coach's write-up says interviewers flag it | https://richcareers.substack.com/p/an-engineer-passed-the-technical | 2026-12-23 |
| B-89 | se-topics-2, ask breaks | A VMware SA candidate in 2023 asked the final panel what the job was | Cannot verify | Not opened | hn_vmware key in se-sources.js | 2026-12-23 |
| B-90 | se-topics-2, pay what | FDE jobs are often paid like engineering jobs, with a base and company stock | Correct | Palantir FDSE US $135,000 to $200,000 plus restricted stock; OpenAI FDE $185,000 to $300,000 plus equity; Ramp FDE $189,000 to $330,000 plus equity | https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37 and https://jobs.ashbyhq.com/openai/967f94aa-1706-4dba-ac89-bfbc2c38b688 and https://jobs.ashbyhq.com/ramp/b614563f-3ce6-4dca-b5ba-0e5a6c8bda27 | 2026-12-23 |
| B-91 | se-topics-2, pay table | Usual split for SEs: 70/30, 75/25 or 80/20 | Correct | PreSales Collective (no date): those splits, and 60/40 is rare | https://www.presalescollective.com/content/what-to-know-about-compensation-plans | 2026-12-23 |
| B-92 | se-topics-2, pay table | Fivetran, customer solutions architect: 80% base, 20% variable | Correct (2026 posting) | Fivetran (Austin, updated December 22, 2026): 80/20; on-target earnings $155,000 to $175,000 | https://www.fivetran.com/careers/job?gh_jid=7796439003 | 2026-12-23 |
| B-93 | se-topics-2, pay table | Backblaze SE: $99,000 to $108,000 base, plus variable pay and stock | Correct | Backblaze posting says so | https://job-boards.greenhouse.io/backblaze/jobs/5456407008 | 2026-12-23 |
| B-94 | se-topics-2, pay table (line 833) | Sales engineers in the US, official count, May 2025: median $124,900 | Correct | BLS Occupational Outlook Handbook, modified November 30, 2026. The guide cites KORE1, which quotes BLS | https://www.bls.gov/ooh/sales/sales-engineers.htm | 2026-12-23 |
| B-95 | se-topics-2, pay table | A pay site, June 2026: median $145,000 base, $203,000 at target, about 60% meet it | Correct (2026) | Quota Crushers (October 16, 2026), citing RepVue data as of June 2026 | https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/ | 2026-12-23 |
| B-96 | se-topics-2, pay table (line 835) | Cresta, forward deployed: $185,000 to $235,000 base | Partly right | The range belongs to Senior Forward Deployed Engineer (AI Agent), United States, remote, updated October 19, 2026 | https://job-boards.greenhouse.io/cresta/jobs/4759347008 | 2026-12-23 |
| B-97 | se-topics-2, close table | AWS tries to answer within two business days after the phone interview | Correct | AWS hiring page says so | https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| B-98 | se-topics-2, close table | OpenAI: an answer within a week after the finals; may ask for references then | Correct | OpenAI interview guide | https://openai.com/interview-guide/ | 2026-12-23 |
| B-99 | se-topics-2, close table | PostHog aims to answer within 48 hours after its paid day | Correct | PostHog handbook | https://posthog.com/handbook/people/hiring-process/sales-cs-hiring | 2026-12-23 |
| B-100 | se-topics-2, close table | Databricks: feedback within 48 hours; two to three months; references after the presentation, before the offer | Correct | Databricks interview prep page; the current Senior SE and SA postings also put the reference check after the presentation | https://www.databricks.com/company/careers/interview-prep and https://databricks.com/company/careers/open-positions/job?gh_jid=8819053002 | 2026-12-23 |
| B-101 | se-topics-2, close table | Anthropic: references may be asked for early, says a prep guide | Cannot verify | Not opened; no Anthropic page says this | ac_anth (aced.io) | 2026-12-23 |
| B-102 | se-topics-2, close more | 67% of managers asked people they knew, 60% took formal references | Correct | Bright Dynamics survey chart | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| B-103 | se-topics-2, close checks (line 881) | Ask three people now, including someone from the customer's side | Cannot verify | PreSales Collective article not opened | https://www.presalescollective.com/content/inside-the-presales-hiring-process | 2026-12-23 |
| B-104 | se-topics-2, leaveout | MEDDPICC is named by only 2 of 32 employers; Backblaze lists it as a plus | Correct | Tally 2 employers; Backblaze lists a method such as MEDDPICC as a plus | https://job-boards.greenhouse.io/backblaze/jobs/5456407008 | 2026-12-23 |
| B-105 | se-topics-2, leaveout | AWS says that it avoids brain teasers | Correct | AWS hiring page says so | https://aws.amazon.com/careers/how-we-hire/ | 2026-12-23 |
| B-106 | se-topics-2, leaveout | None of the 54 printed jobs asks for a 90 day plan | Correct | No such step in steps.tsv | research_notes/se-fde-interviews-2026-12-22/steps.tsv | 2026-12-23 |
| B-107 | se-topics-2, leaveout | Personality and thinking tests: each used by just under 20% of managers | Correct | Survey chart: personality about 19 to 20%, cognitive about 18% | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| B-108 | solutions-rounds, sol-loop tables | Printed steps (22 SE, 25 FDE) and reports (24 SA, 45 FDE), for example trial 1 and 8 | Correct | Tally matches every cell checked | research_notes/se-fde-interviews-2026-12-22/count.py | 2026-12-23 |
| B-109 | solutions-rounds, sol-loop | 10 of 24 architect reports from Amazon or AWS; Databricks has the most solutions postings and prints live coding | Correct | Tally (Databricks 153 of 552); Databricks posting | https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002 | 2026-12-23 |
| B-110 | solutions-rounds, sol-loop; also sel-07 | A survey of 103 managers, mostly from late 2022 | Correct | 103 managers in EMEA, North America and APAC answered in full; the survey notes that most answers came in late 2022 | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| B-111 | solutions-rounds, sol-loop AI table | Rules for OpenAI, Anthropic, Snowflake, Datadog, Google, Sierra (engineering jobs), Elastic | Correct (Snowflake, Datadog, Sierra from 2026) | As B-15 to B-24. Elastic: AI to organize thoughts or polish a resume, not to think for you | https://www.elastic.co/careers/how-we-hire | 2026-12-23 |
| B-112 | solutions-rounds, sol-loop | 59 reports give a length, middle 21 days; Databricks two to three months | Correct | Tally: 59 reports, middle 21 days, 7 to 60; Databricks page | https://www.databricks.com/company/careers/interview-prep | 2026-12-23 |
| B-113 | solutions-rounds, sol-loop check | OTE $160,000 at 75/25 means $120,000 base | Correct | Arithmetic | local check | 2026-12-23 |
| B-114 | solutions-rounds, sol-loop and sol-decomp | Quiz counts: 14 questions, 14 questions | Correct | seloop.js 14; decomp.js 14 | local check | 2026-12-23 |
| B-115 | solutions-rounds, sol-decomp trap | Someone with a Palantir offer: it is not a consulting case either | Cannot verify | Report not reopened. Fits Palantir's advice to deliver a working idea first | candidate report key in se-sources.js | 2026-12-23 |
| B-116 | solutions-rounds, sol-code fetch_all | Retries 429, 500 and above, and broken connections, with waits 1, 2, 4; stops on other errors; reads to the last page | Correct | Ran with a fake get(): as stated; 401 raises at once; a lasting 500 raises after 4 tries | local run, Python 3.14.2 | 2026-12-23 |
| B-117 | solutions-rounds, sol-code | The join counts 370; pre-aggregated, 250 | Correct | Ran in sqlite | local run | 2026-12-23 |
| B-118 | solutions-rounds, sol-code | Palantir's own advice is to resist the wish to rewrite | Correct | Palantir's page on existing systems says to resist that urge | https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/ | 2026-12-23 |
| B-119 | solutions-rounds, sol-code | 4 of the 14 reports with code had a classic problem, from easy (OpenAI) to hard (Scale AI) | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/reports.tsv | 2026-12-23 |
| B-120 | solutions-rounds, sol-code check | Worth a retry: 429, 500 and above, broken connections; 400 and 401 stay wrong; GitHub also uses 403 when you send too much | Correct | GitHub docs: over the primary or secondary rate limit you get 403 or 429, and should wait for the reset time or retry-after | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api | 2026-12-23 |
| B-121 | solutions-rounds, sol-code | Quiz me on practical code (32 questions) | Correct | 19 in livecoding.js, plus 13 tagged livecoding in python.js (8), scripts.js (4) and sql.js (1) | local check | 2026-12-23 |
| B-122 | solutions-rounds, sol-evals | 20 to 50 cases; 0.75 cubed about 42%; grade the outcome; calibrate model graders with people and allow Unknown; test cases where it should and should not act | Correct (2026 article) | Anthropic, January 9, 2026, says all of these | https://www.anthropic.com/research/demystifying-evals-for-ai-agents | 2026-12-23 |
| B-123 | solutions-rounds, sol-evals | Wilson table: 40/40 at least 91%; 45/50 79 to 96%; 180/200 85 to 93%; 200/200 at least 98% | Correct | Computed 95% Wilson intervals: 91.2 to 100; 78.6 to 95.7; 85.1 to 93.4; 98.1 to 100 | local run, Python 3.14.2 | 2026-12-23 |
| B-124 | solutions-rounds, sol-evals | Evals in 23% of FDE postings and 11% of SE postings | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/count.py | 2026-12-23 |
| B-125 | solutions-rounds, sol-evals | Quiz me on testing AI (16 questions) | Correct | evals.js 11 plus llm.js 5 | local check | 2026-12-23 |
| B-126 | solutions-rounds, all outside links | 25 links | Correct | All returned HTTP 200. The GitHub links are the owner's research note and an open prep guide, not candidate submissions | local check | 2026-12-23 |
| B-127 | seloop sel-01 (answer 2) | Elastic's recruiter call is about 30 minutes; come ready to talk about experience and motivation | Correct | Elastic says so. The phrase about room for your own questions was not rechecked | https://www.elastic.co/careers/how-we-hire | 2026-12-23 |
| B-128 | seloop sel-02 (answer 1) | GitLab panel: 10 to 15 discovery, 20 to 30 demo, then discussion; one page says 60 minutes, another 90 | Correct | The panel page says 60 minutes in all; the overview page lists the panel at 90 minutes | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ and https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/ | 2026-12-23 |
| B-129 | seloop sel-03 (answers 0 and 2) | OpenAI's rules and timing | Correct | OpenAI interview guide | https://openai.com/interview-guide/ | 2026-12-23 |
| B-130 | seloop sel-04 (answer 3) | Anthropic and Datadog rules | Correct | Both pages | https://www.anthropic.com/candidate-ai-guidance and https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ | 2026-12-23 |
| B-131 | seloop sel-05 (answer 1) | Building inside one customer's systems is the FDE job; First Round's definition | Correct (2026 article) | First Round, February 24, 2026: an FDE embeds with a customer to build the last mile in production and is still an engineer on production code | https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/ | 2026-12-23 |
| B-132 | seloop sel-06 (answer 0) | OTE $190,000 at 75/25 is $142,500 base plus $47,500 at target | Correct | Arithmetic; the splits match PreSales Collective | https://www.presalescollective.com/content/what-to-know-about-compensation-plans | 2026-12-23 |
| B-133 | seloop sel-07 (answer 2) | Survey scores: motivation 9.3, cultural fit and soft skills 8.6, hard skills 6.1 | Correct | Survey: 9.32, 8.59, 8.56, 6.05 | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| B-134 | seloop sel-08 (answer 0) | The Cresta case | Correct (2026) | As B-6 | https://richcareers.substack.com/p/an-engineer-passed-the-technical | 2026-12-23 |
| B-135 | seloop sel-09 (answer 3) | 15 of 22 SE printed jobs have a demo; 14 of 25 FDE a case; 14 of 45 FDE reports code | Correct | Tally matches | research_notes/se-fde-interviews-2026-12-22/count.py | 2026-12-23 |
| B-136 | seloop sel-10 (answer 1) | Databricks timing | Correct | Databricks interview prep page | https://www.databricks.com/company/careers/interview-prep | 2026-12-23 |
| B-137 | seloop sel-11 (answer 2) | 60% took formal references, 67% asked around | Correct | Survey chart | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf | 2026-12-23 |
| B-138 | seloop sel-12 (answer 0) | Palantir's onsite asks how you executed, challenged yourself, motivated others, judged and failed | Correct | Palantir's general hiring page | https://www.palantir.com/careers/getting-hired/ | 2026-12-23 |
| B-139 | seloop sel-13 (answer 1) | Eightfold offers a dry run; declining is a red flag; taking coaching well is a good sign | Correct (2022 talk) | PreSales Collective summary of the 2022 talk (page dated August 1, 2022) | https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates | 2026-12-23 |
| B-140 | seloop sel-14 (answer 1) | The setup is paid back after 4 months | Correct | 60 hours x $25 = $1,500 a month, less $500 = $1,000; $4,000 / $1,000 = 4 | local check | 2026-12-23 |
| B-141 | livecoding lc-01 (answer 1) | Ask first; the tiny example becomes the first test | Correct | Fits the Cresta case (B-6) | https://richcareers.substack.com/p/an-engineer-passed-the-technical | 2026-12-23 |
| B-142 | livecoding lc-02 (answer 2) | The code gives 200 | Correct | Ran | local run, Python 3.14.2 | 2026-12-23 |
| B-143 | livecoding lc-03 (answer 0) | The result is Herndon and Vienna | Correct | Ran. The docs link under builtins/ is valid: the 3.15 docs moved that page and the old one redirects | https://docs.python.org/3/builtins/stdtypes.html | 2026-12-23 |
| B-144 | livecoding lc-04 (answer 1) | The result is 5, 0, 7 | Correct | Ran | local run, Python 3.14.2 | 2026-12-23 |
| B-145 | livecoding lc-05 (answer 3) | 4 names, then 2 after strip and lower | Correct | Ran | local run, Python 3.14.2 | 2026-12-23 |
| B-146 | livecoding lc-06 (answer 0) | 0.1 + 0.2 == 0.3 is False; with Decimal it is True | Correct | Ran | local run, Python 3.14.2 | 2026-12-23 |
| B-147 | livecoding lc-07 (answer 2) | Mean 30.0; weighted mean about 13.64 | Correct | Ran; statistics.fmean takes weights since Python 3.11 | https://docs.python.org/3/library/statistics.html | 2026-12-23 |
| B-148 | livecoding lc-08 (answer 1) | Run the one failing test first; Palantir's question about reading every line | Correct | Palantir's page on existing systems | https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/ | 2026-12-23 |
| B-149 | livecoding lc-09 (answer 3) | float of "1,200.50" raises ValueError | Correct | Ran | local run, Python 3.14.2 | 2026-12-23 |
| B-150 | livecoding lc-10 (answers 1 and 3) | An empty list gives IndexError; a tie keeps the first value seen | Correct | Ran; Counter.most_common orders equal counts by first appearance | https://docs.python.org/3/library/collections.html#collections.Counter.most_common | 2026-12-23 |
| B-151 | livecoding lc-11 (answer 0) | Sierra: two hours with AI tools of choice, then a review of how AI was used | Correct (2026) | Sierra, April 22, 2026 | https://sierra.ai/blog/the-ai-native-interview | 2026-12-23 |
| B-152 | livecoding lc-12 (answer 2) | Test one odd case, then name the speed-up; Palantir: a working idea first | Correct | Palantir's page on open-ended questions | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ | 2026-12-23 |
| B-153 | livecoding lc-13 (answer 1) | 2 billion operations, 250 million per core | Correct | Ran; the docs link under builtins/ is valid | https://docs.python.org/3/builtins/time-complexity.html | 2026-12-23 |
| B-154 | livecoding lc-14 (answer 2) | Read the file line by line, keep one total per customer, ask how many customers | Correct | The Python tutorial calls looping over a file object memory efficient | https://docs.python.org/3/tutorial/inputoutput.html | 2026-12-23 |
| B-155 | livecoding lc-15 (answer 2) | One pass with a set | Correct | Ran; all pairs would be about 3.2 billion | local run, Python 3.14.2 | 2026-12-23 |
| B-156 | livecoding lc-16 (answer 0) | Sort by start; sorted by end, (9, 17) breaks the merge | Correct | Ran: by start one block, by end two wrong blocks | local run, Python 3.14.2 | 2026-12-23 |
| B-157 | livecoding lc-17 (answer 3) | Sort once, then one pass: about 3.6 million steps; all pairs 20 billion, about 17 minutes | Correct | Ran: 3.5 million; 2.0e10 pairs at 20 million a second is about 1,000 seconds | local run, Python 3.14.2 | 2026-12-23 |
| B-158 | livecoding lc-18 (answer 1) | Halving: 10 tests, about 30 minutes | Correct | log2 of 1,000 is about 10; git bisect works this way | https://git-scm.com/docs/git-bisect | 2026-12-23 |
| B-159 | livecoding lc-19 (answer 1) | Parts that contain each other cause the RecursionError | Correct | Ran: a cycle raises RecursionError; a missing entry or a shared part does not | https://docs.python.org/3/library/exceptions.html#RecursionError | 2026-12-23 |

## Fixes needed

Only the rows marked Partly right. No row was Wrong. B-18 also records a change made in 2026. Two of these facts also stand in `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md`: line 203 (the Amazon and Palantir AI row, which says no employer page settles it; Amazon's January 2026 page now covers its coding test for software engineers) and line 217 (AWS and Google Cloud as pre-sales). Its Mistral row (line 141) is already right. `private/solutions-fde-guide/` is not on this computer, so check it on the computer that has it (AGENTS.md). After editing, run `node tools/subject-picks.js`, then `node check-data.js`.

**B-18.** `site/data/interview/se-topics-2.js`, topic aicoding, table, line 158.

Now:

```
["Not in interviews", "Google [[google]]. Two prep guides say the same about Amazon and Palantir [[ac_aws ac_pal]]"],
```

Replace with:

```
["Not in interviews", "Google [[google]]. Two prep guides say the same about Amazon and Palantir [[ac_aws ac_pal]]. Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant [[amz_ai]], so ask what your own round allows"],
```

Add to `se-sources.js`:

```
amz_ai: { g: OWN, t: "Amazon: how it uses AI in hiring, with an AI assistant in the coding test for software engineers (January 2026)", u: "https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon" },
```

**B-62.** `site/data/interview/se-topics-2.js`, topic sa, field `what`, line 623.

Now:

```
This is the closest relative. At GitLab and Databricks it is a pre-sales job, much like a solutions engineer. At AWS and Google Cloud it is a pre-sales job as well, with more design and more breadth. Microsoft's cloud solution architect works mostly after the sale. [[ms_csa]]
```

Replace with:

```
This is the closest relative. At GitLab and Databricks it is a pre-sales job, much like a solutions engineer. At AWS the account solutions architect advises the customer from the first meeting through production and after, so the job is before and after the sale, with more design and more breadth. [[aws_sa]] Microsoft's cloud solution architect sits in its customer success organization and works mostly after the sale. [[ms_csa]]
```

Google Cloud is left out because it was not checked. Add to `se-sources.js`:

```
aws_sa: { g: OWN, t: "AWS: solutions architect posting, Commercial MidMarket (December 2026)", u: "https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket" },
```

**B-73.** `site/data/interview/se-topics-2.js`, topic tam, table, line 675.

Now:

```
["MongoDB (2021), manager", "A talk of about 20 minutes on a case that they send you, then a first meeting with a made-up new customer [[mongo_cs]]"],
```

Replace with:

```
["MongoDB (2021), manager", "A use case that they send before a peer interview, discussed there for about 20 minutes, then a mock onboarding meeting that you plan and lead, with a preparation call first [[mongo_cs]]"],
```

**B-85.** `site/data/interview/se-topics-2.js`, topic strategist, table, line 759.

Now:

```
["Mistral, printed", "45 minutes on business sense, AI in depth, then a customer meeting to play and a use case to scope [[mistral]]"]
```

Replace with:

```
["Mistral, printed", "Most 2026 postings: 45 minutes on business sense, 60 minutes deep on LLMs, a panel on work that you prepare at home, a 30 minute value talk, then references. One Palo Alto posting for physics uses the panel for a customer meeting to play and a use case to scope [[mistral mistral_jobs]]"]
```

Add to `se-sources.js`, and give the existing `mistral` key a clearer title:

```
mistral_jobs: { g: OWN, t: "Mistral: job board with its AI deployment strategist postings (2026)", u: "https://jobs.ashbyhq.com/mistral.ai" },
mistral: { g: OWN, t: "Mistral: AI deployment strategist, physics, Palo Alto, a posting that prints its steps (December 2026)", u: "https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7" },
```

**B-86.** `site/data/interview/se-topics-2.js`, topic strategist, field `more`, line 762.

Now:

```
**Why this tag.** The job is newer and rarer, and what we know rests on candidate reports and prep sites. The rounds are the same as for forward deployed engineers: a vague problem, a talk and a customer.
```

Replace with:

```
**Why this tag.** The job is newer and rarer. Mistral prints its steps, but Palantir prints none for its deployment strategists, so most of what we know rests on candidate reports and prep sites. [[mistral_jobs]] The rounds are the same as for forward deployed engineers: a vague problem, a talk and a customer.
```

**B-96.** `site/data/interview/se-topics-2.js`, topic pay, table, line 835.

Now:

```
["Cresta, forward deployed", "$185,000 to $235,000 base [[cresta]]"]
```

Replace with:

```
["Cresta, senior forward deployed engineer (AI agent), US remote", "$185,000 to $235,000 base [[cresta_job]]"]
```

Add to `se-sources.js`:

```
cresta_job: { g: OWN, t: "Cresta: senior forward deployed engineer (AI Agent), United States, remote (2026)", u: "https://job-boards.greenhouse.io/cresta/jobs/4759347008" },
```

## Count

- Claims checked: 159
- Correct: 138
- Wrong or outdated: 0 (one Partly right row, B-18, records a change made in 2026)
- Partly right: 6 (B-18, B-62, B-73, B-85, B-86, B-96)
- Cannot verify: 15 (B-11, B-21, B-41, B-56, B-68, B-69, B-71, B-77, B-81, B-82, B-84, B-89, B-101, B-103, B-115)

## Also worth doing (not errors)

1. Cite Palantir directly for the round names. In decomp (line 432), replace `[[fde_decomp]]` with `[[pal_students]]` and keep fdeprep for the method. In learning (line 553), add: "Palantir's timeline for students names it next to decomposition. [[pal_students]]" New key: `pal_students: { g: OWN, t: "Palantir: students and early talent, with its interview timeline", u: "https://www.palantir.com/careers/students-and-early-talent/" },`
2. Cite BLS directly in the pay table row of line 833: `bls_se: { g: OWN, t: "BLS: sales engineers, Occupational Outlook Handbook", u: "https://www.bls.gov/ooh/sales/sales-engineers.htm" },`
3. Retitle `ms_csa`. Its title says it is one posting, but the link is Microsoft's DC Metro locations page, which lists several CSA postings. Suggested title: "Microsoft: DC Metro jobs page with cloud solution architect postings in its customer success organization (December 2026)".
4. sol-code, under fetch_all: add one line, because many people will call `requests` inside `get()`: "With the requests library, catch requests.exceptions.ConnectionError and requests.exceptions.Timeout as well. They are not the built-in ConnectionError and TimeoutError." In the requests source, RequestException derives from IOError, and ConnectionError and Timeout derive from RequestException. [Source](https://github.com/psf/requests/blob/main/src/requests/exceptions.py)
5. The pay table only has a Senior example for forward deployed work. Examples without Senior in the title, all on live postings in December 2026: Palantir FDSE in the US, $135,000 to $200,000 plus stock ([posting](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37)); Palantir Deployment Strategist, $110,000 to $170,000 ([posting](https://jobs.lever.co/palantir/bc087dba-1e41-49e0-83bd-36832122363d)); Honeycomb FDE, US remote, $112,000 to $148,000 ([posting](https://job-boards.greenhouse.io/honeycomb/jobs/5492289008)); Vultr FDE, US remote, $135,000 to $150,000 ([posting](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180)).
6. Both Databricks postings cited for live coding and design (`dbx_post`, `dbx_arch`) have Senior titles. The steps are probably the same at other levels, but no non-senior posting was checked.
7. Line 646 cites `[[ac_aws aws_hire26]]` for "a presentation or a written work sample". Only the prep guide supports the work sample. Suggested: "Many teams also ask for a presentation [[aws_hire26]], and a prep guide adds a written work sample [[ac_aws]]."
8. Outside these files: `research/31` (line 157) says that KORE1 tells employers to break the demo on purpose and to ask for a written answer to a customer who wants a 90-day trial without a goal. When KORE1 was read for this check, its scenario was a buyer who interrupts the demo with a question about a release that does not exist, and the strong answer it describes is spoken and proposes 2 to 4 weeks with success criteria. Reread KORE1 and adjust that sentence when research/31 is next edited.
