# Sovos, AI Growth Engineer (tracker #82): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/sovos-ai-growth-engineer.md`. Inputs read: evaluation report `career-data/reports/082-sovos-2026-12-22.md`, JD file `career-data/jds/082-2026-12-22_sovos_ai-growth-engineer.md`, the application draft `career-data/application-drafts/082-sovos-2026-12-22.md` (process lines only), tracker row 82 (status Applied 2026-12-22, no-cap batch 2), site file `site/data/guide/ai-rounds.js`, and the repo note `research_notes/Data and AI interview verification/coverage-ai-eng.md`.

- Posting: Hirebridge job 613322, "US-Remote" listing (the role is also posted for other Sovos locations; the 2026-12-22 job-search report lists Atlanta, Wilmington and Hopkins), pay not posted, no closing date (as of 2026-12-22; [posting](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170), JD file; `research_notes/job-search-2026-12-22/REPORT.md`).
- Pay already stated: the application form asked for a salary band, and the band chosen is recorded in report 082 section D (as of 2026-12-22). Cards should say "give the same band you chose on the form" rather than repeat the number.
- Legitimacy: High Confidence (report 082, section G).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Sovos prints four steps: a pre-employment assessment, a video interview, a recruiter meeting, then live interviews with the hiring team. The assessment is almost certainly Criteria Corp's: the application's privacy consent names Criteria, and a 2026 candidate describes a 30-minute personality questionnaire plus aptitude test that cannot be paused, followed by a self-paced (one-way) video interview. So two automated screens come before any person. Reports put the whole process at about one to two weeks.

### Cited Findings
- "The Process" in the posting, in order: "1. Pre-Employment Assessment: Regionally specific assessments we use to mitigate bias and give every applicant a fair shot."; "2. Video Interview: A chance to meet as many qualified applicants as possible and get to know you beyond your resume."; "3. Meeting with a Recruiter: A conversation to talk through the role, your experience, and your goals."; "4. Live Interviews with the Hiring Team: Meet the people you'll work with and dig into the day-to-day of the role." (as of 2026-12-22; [posting](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170), JD file).
- After the offer: "Due to client contractual obligations, the successful candidate will be asked to clear a background check and drug test upon hire." (as of 2026-12-22; JD file).
- The application's privacy consent says data is shared with Hirebridge and Criteria Corp. (as of 2026-12-22; `career-data/application-drafts/082-sovos-2026-12-22.md`, question 15).
- Criteria's CCAT, its best-known aptitude test: 50 questions in 15 minutes; "verbal, math and logic, and spatial reasoning"; "No calculators allowed"; employers get the raw score and a percentile; "the average test taker only gets 24 questions right"; "Less than 1% of candidates answer all 50 questions"; "there's no penalty for wrong answers"; spend no more than about a minute per item. Criteria also sells personality tests and video interviewing (as of 2026-12-23, page undated with a 2005 to 2026 footer; [Criteria CCAT prep](https://www.criteriacorp.com/candidates/ccat-prep)).
- Analytics Engineer applicant, April 2026: the first step was a 30-minute unpaid pre-employment assessment, a personality questionnaire plus an aptitude test, that cannot be paused once started; those who pass get a self-paced video interview; then live team interviews [candidate reports only] (as of 2026-04; [Glassdoor Sovos interview reviews](https://www.glassdoor.com.au/Interview/Sovos-Interview-E972182-RVW102124233.htm), seen only as search snippets; Glassdoor returns HTTP 403 to automated reading, so statements are not matched to review IDs with certainty).
- Senior Software Developer, January 2025: about one week and four interviews; the technical rounds asked the candidate to solve a problem on the spot and explain the solution [candidate reports only] (as of 2025-01; [Glassdoor, Sovos Senior Software Developer](https://www.glassdoor.co.in/Interview/Sovos-Senior-Software-Developer-Interview-Questions-EI_IE972182.0,5_KO6,31.htm), search snippet).
- Older engineering reports (dates not shown, probably 2016 to 2022): "2 logic tests and 1 coding test", then an in-office interview with four people; a phone screen, "two aptitude tests", then in person with the direct supervisor and upper management; interviews with a lead software engineer, the VP of software engineering and two project managers, about 2+ hours in all [candidate reports only] ([Glassdoor Sovos reviews](https://www.glassdoor.com/Interview/Sovos-Interview-E972182-RVW20111365.htm), search snippets; older sources, kept because the assessment-first pattern still holds in 2026).
- Indeed: fewer than 10 Sovos interview reports, rated about average, process about two weeks (as of 2026-12-23; [Indeed UK, Sovos interviews](https://uk.indeed.com/cmp/Sovos-8/interviews), search summary).

### Inferences
- Expected order for this seat: Criteria aptitude plus personality test (about 30 minutes, timed, no pause), one-way video with preset questions, recruiter call, then 2 to 4 live interviews with the hiring team (likely the hiring manager, an engineer or AI CoE member, and someone from a user team such as Support or FDEs). About 4 to 6 steps over one to three weeks.

### Gaps
- Which Criteria tests this requisition uses (CCAT or another aptitude test, and which personality test) is not printed.
- The video interview platform and number of questions are not printed.

## 2. What each round tests (candidate reports counted)

### Takeaway
The automated steps test general reasoning speed and work style, not code. The live rounds, in older engineering reports, test on-the-spot problem solving and object-oriented design. For this AI role, expect the hiring team to probe agent design, diagnosis of a stuck e-invoice, measurement of adoption, and governance (inferred from the JD; no report for this title).

### Cited Findings
- Assessment: aptitude plus personality (as of 2026-04 [candidate reports only]; [Glassdoor](https://www.glassdoor.com.au/Interview/Sovos-Interview-E972182-RVW102124233.htm)). Sovos replies on Glassdoor say the assessments give "an unbiased way to measure fit" and that "each step in the interview process, the assessment, technical interview, conversations with various leaders all have specific purposes" (undated employer posts; [Glassdoor Sovos reviews](https://www.glassdoor.ca/Interview/Sovos-Interview-E972182-RVW12663866.htm), search snippets).
- Video interview: self-paced (as of 2026-04 [candidate reports only]; same Glassdoor source). One reviewer complained that no rejection email came after an assessment and a pre-recorded interview [candidate reports only] (undated; [Glassdoor](https://www.glassdoor.co.nz/Interview/Sovos-Interview-E972182-RVW103695226.htm), search snippet).
- Recruiter: "the role, your experience, and your goals" (as of 2026-12-22; posting). One reviewer praised a "very personable" recruiter who gave clear instructions [candidate reports only] (undated; Glassdoor search snippet).
- Live technical: on-the-spot problem solving with explanation (2025-01 [candidate reports only]); a "very high level, abstract system with OO principles" design; whether the candidate had PL/SQL experience (older [candidate reports only]; Glassdoor search snippets).
- Several reviews describe silence after the assessment or video stage; a recruiter reply said more than 20,000 candidates applied to Sovos roles in one year [candidate reports only] (undated; Glassdoor search snippets).

### Inferences
- The aptitude test is the one timed filter. It is not a LeetCode test, but it is a speed test: practice CCAT-style sets under a 15-minute timer.

### Gaps
- No live-round report for an AI or LLM role at Sovos.

## 3. Reported questions and follow-up depth

### Takeaway
Only topic-level questions are reported, all from older engineering roles. No follow-up chain is reported. 1point3acres (一亩三分地) was not searched: the run's shared web search budget ran out before the Mandarin-source rule arrived.

### Cited Findings
- "Solve a problem on the spot and explain the solution" (Senior Software Developer, 2025-01) [candidate reports only] ([Glassdoor](https://www.glassdoor.co.in/Interview/Sovos-Senior-Software-Developer-Interview-Questions-EI_IE972182.0,5_KO6,31.htm)). Follow-up depth: not reported.
- Design "a very high level, abstract system with OO principles" (older) [candidate reports only] (Glassdoor search snippet). Follow-up depth: not reported.
- "Experience coding or developing in PL/SQL?" (older) [candidate reports only] (Glassdoor search snippet).
- Assessment: format only (aptitude plus personality, 30 minutes, no pause); no items are recorded here, by rule.

### Inferences
Likely questions for this seat, none reported [inferred from JD]:
- "A client says invoices stopped reaching the tax authority. Walk me through how an agent would find where and why." Likely follow-ups: which logs and payload fields it reads (UBL, CII or Factur-X), how it avoids touching real client data, how a person approves a fix.
- "How would you measure whether a tool you built is used and saves time?" Follow-ups: baseline before launch, what you do with a tool nobody uses (the JD says retire it).
- "How do you use Claude Code day to day, and what stops a bad change from shipping?" Follow-ups: tests, human review, small pull requests.
- "Build an MCP server on a Sovos API: what tools would you expose, and how do you limit what an agent can do?" Follow-ups: least privilege, approved models, audit trail.

### Gaps
- No report on any AI round at Sovos. Follow-up depth: no reports either way.

## 4. Rules on AI tool use during interviews

### Takeaway
No candidate rule was found. The job itself expects daily use of an AI coding agent with tests and human review. Ask before using AI in any live exercise.

### Cited Findings
- No candidate AI rule on the posting or careers page (as of 2026-12-23; [Sovos careers](https://sovos.com/careers/); posting; `research_notes/Data and AI interview verification/coverage-ai-eng.md`).
- The JD: "You are comfortable with AI-assisted workflows and use an AI coding agent such as Claude Code day to day, backed by tests and human review before anything is released." Benefits list "AI Tools and Technology from Day 1". (as of 2026-12-22; JD file).

### Inferences
- In a live build or design exercise, AI use may well be welcome, but only after asking. In the Criteria test, assume no outside help.

### Gaps
- No rule for the assessment or the video step.

## 5. Values and the behavioral round

### Takeaway
Sovos lists six values as "behavioral traits", each starting with "Be". No report describes a values round, but the one-way video and recruiter steps are where behavior and fit are screened (inference).

### Cited Findings
- Values, exact names in page order: "Be Customer Centric", "Be Adaptable", "Be Results-Driven", "Be Collaborative", "Be Accountable", "Be Inclusive", introduced as "the behavioral traits that lie at the heart of our identity"; the page gives no descriptions (as of 2026-12-23; [Sovos careers](https://sovos.com/careers/)).
- A Sovos response to a review said the company "recently refreshed our core values based on employee feedback" (undated employer post; [Glassdoor Sovos reviews](https://www.glassdoor.co.uk/Reviews/Employee-Review-Sovos-E972182-RVW58111895.htm), search summary).
- The JD's own behavior signals: "You start from the user's problem, ship a first version quickly and iterate on usage data"; "Measure adoption and time saved for every tool, retire tools that go unused"; follow AI governance on every tool (as of 2026-12-22; JD file).

### Inferences
- Map stories to values: Customer Centric (a tool built after watching users), Adaptable (a pilot that changed course), Results-Driven (a measured time saving), Accountable (a tool you owned, documented and supported).

### Gaps
- No report quotes Sovos's video-interview or behavioral questions.

## 6. Company facts and recent news (2025 to 2026)

### Takeaway
Sovos sells tax compliance software (the Sovos Tax Compliance Cloud: e-invoicing, VAT and sales tax, reporting) to more than 100,000 customers, half the Fortune 500 among them. It is owned mainly by Hg, headquartered in Atlanta, and in 2026 went hard into AI: Sovi AI with MCP support and a planned MCP Gateway, two AI acquisitions (Blue dot, Flowie), and new Chief AI and Chief Data Officers. France's e-invoicing mandate went live on 2026-09-01, and Sovos says it ran it at scale.

### Cited Findings
- What it sells and scale: "Our flagship product, the Sovos Compliance Cloud platform, enables businesses to identify, determine, and report on every tax obligation across the globe"; "nearly 20 billion transactions per year"; "150+ countries"; "More than 100,000 customers - including half the Fortune 500" (as of 2026-12-22; JD file). The Flowie release says "more than 70 billion transactions per year" (as of 2026-10-01; [Sovos Flowie release](https://sovos.com/press-releases/sovos-acquires-flowie-launching-the-industrys-first-agentic-compliant-finance-orchestration-platform/)), and Hg's page says "16 billion+" (as of 2026-12-23; [Hg portfolio](https://hgcapital.com/portfolio/sovos/)). The three figures disagree; the card should quote one with its source or skip the number.
- Headquarters: Atlanta, GA (as of 2026-10-01; [Sovos Flowie release](https://sovos.com/press-releases/sovos-acquires-flowie-launching-the-industrys-first-agentic-compliant-finance-orchestration-platform/); the 2026-03-24 release is also datelined Atlanta).
- Ownership: Hg took majority ownership from Vista Equity Partners in 2016, with Vista keeping a minority; in 2020 Hg led a further majority investment through its Saturn 2 fund, with TA Associates as a significant minority investor (as of 2020-08-20, older source still true because no sale was found; [Hg 2016 announcement](https://hgcapital.com/insights/hgcapital-announces-investment-in-sovos-compliance), [TA Associates 2020](https://www.ta.com/news/sovos-to-gain-new-investment-by-hg-saturn-and-ta-associates-fueling-continued-growth-as-digital-transformation-of-tax-accelerates-worldwide/)). Hg still lists Sovos as a portfolio company, sector Tax and Accounting, founded 1979 (as of 2026-12-23; [Hg portfolio](https://hgcapital.com/portfolio/sovos/)). One secondary source says Hg clients held 57.8% of the equity at 2026-06-30, citing HgCapital Trust's interim report (as of 2026-06-30; [Revenue Memo](https://www.revenuememo.com/p/who-owns-sovos), single secondary source).
- Leaders (public executives): CEO Kevin Akeroyd (quoted 2026-03-24 and 2026-10-01); Chief Product Officer Swati Garodia (quoted 2026-03-24); CTO David McCann (appointed 2026-04-21); CIO Peter Gaffney (appointed 2025-10-07); Chief AI Officer Yann Ravel-Sibillot (Flowie's co-founder) and Chief Data Officer Yoni Lavi (Blue dot's former co-CEO), appointed 2026-11-11 (as of 2026-12-23; [Sovi AI release](https://sovos.com/press-releases/sovos-expands-sovi-ai/), [CTO release](https://sovos.com/press-releases/sovos-appoints-david-mccann-chief-technology-officer/), [CIO release](https://www.businesswire.com/news/home/20251007333497/en/Sovos-Appoints-Peter-Gaffney-as-Chief-Information-Officer), [Chief AI Officer release](https://sovos.com/press-releases/sovos-appoints-yann-ravel-sibillot-as-chief-ai-officer-and-yoni-lavi-as-chief-data-officer/), [press release list](https://sovos.com/press-releases)).
- Sovi AI expansion (2026-03-24): "Ask Sovi", an assistant inside the Tax Compliance Cloud; "error diagnosis and remediation features" where the AI "diagnoses root causes, proposes specific fixes, and executes corrections once approved by Sovos users"; "new interoperability support through Model Context Protocol (MCP) and Agent-to-Agent (A2A) frameworks"; "Sovos is also developing the foundation for open agent interoperability through its Sovos MCP Gateway", for "standardized, governed access" by AI agents; every recommendation, approval and action is logged for audit; "Customer data remains protected within the platform and is not used to train external models." (as of 2026-03-24; [Sovos release](https://sovos.com/press-releases/sovos-expands-sovi-ai/)).
- Acquisitions: Blue dot, a Tel Aviv AI VAT intelligence and recovery platform, which Sovos says strengthens readiness for ViDA and continuous transaction control mandates (as of 2026-09-15; [Sovos Blue dot release](https://sovos.com/press-releases/sovos-acquires-blue-dot-expanding-ai-native-diagnostics-workflow-and-intelligence-capabilities-widening-sovos-tax-compliance-platform-technology-lead/), [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/09/16/sovos-acquires-blue-dot-expanding-ai-native-diagnostics-workflow-and-intelligence-capabilities/190268/)). Flowie, an agentic finance orchestration platform (accounts payable, procure-to-pay, invoicing, collections, onboarding) on top of almost any ERP, plus the "Sovos Graph" (entity network, transaction intelligence, regulatory knowledge) and "Sovi Agent Studio" with pre-built compliance agents for code mapping, e-invoice error diagnosis and reconciliation (as of 2026-10-01; [Sovos Flowie release](https://sovos.com/press-releases/sovos-acquires-flowie-launching-the-industrys-first-agentic-compliant-finance-orchestration-platform/)).
- Other 2026 releases: Global 2000 clients live in France (2026-08-18); "Three Weeks into France E-Invoicing Mandate: Sovos Hits Unparalleled Production Scale" (2026-09-23); IDC MarketScape leader for compliant e-invoicing (2026-09-17); direct certified e-invoicing provider in Greece (2026-10-05); joined the Cloud Security Alliance (2026-10-15); 2026 State of Tax Report (2026-10-28); FIRE-to-IRIS switch for US information returns (2026-11-10); "100% Uptime Through Record Black Friday and Cyber Monday" (2026-12-03); UAE e-invoicing readiness through an accredited partner (2026-07-21) (as of 2026-12-23; [Sovos press releases](https://sovos.com/press-releases)).
- France's mandate: live 2026-09-01; every in-scope company must be able to receive e-invoices, large and mid-sized companies must also issue them, and the rest must issue from 2027-09-01; e-reporting of B2C and cross-border data also started in September 2026; penalties paused until the end of 2026 (as of 2026-12-23; [Thomson Reuters, France updates](https://europe.thomsonreuters.com/it/compliance/regulatory-updates/france), [The Paypers](https://thepaypers.com/regulations/news/frances-e-invoicing-mandate-takes-effect-on-1-september), search summaries). Invoices travel through accredited platforms (PDPs) ([BDO](https://www.bdo.be/en-gb/insights/articles/2026/france%E2%80%99s-e-invoicing-reform-what-companies-with-french-entities-need-to-know)); the French tax authority became the France Peppol Authority on 2025-07-08 ([Peppol, France profile](https://peppol.org/learn-more/country-profiles/france/)); sources differ on how central Peppol is for the domestic flow.
- EU ViDA (VAT in the Digital Age): adopted by the Council on 2025-03-11 and published on 2025-03-25; digital reporting with e-invoicing for intra-EU B2B trade from 2030-07-01; member states may require domestic e-invoicing from 2025-04-14 (as of 2025-03; [European Commission](https://taxation-customs.ec.europa.eu/news/adoption-vat-digital-age-package-2025-03-11_en), [EY](https://globaltaxnews.ey.com/news/2025-0656-eu-council-approves-vat-in-the-digital-age-vida-package), [Norton Rose Fulbright](https://www.nortonrosefulbright.com/en/insights/publications/2025/03/vat-in-the-digital-age-vida-package-finally-adopted), search summaries).

### Inferences
- The AI Growth Engineer's internal agents and MCP servers fit the company's own MCP Gateway direction; reuse of "existing Sovos infrastructure" in the JD probably means building on it.

### Gaps
- No search was run on Sovos layoffs or headcount in 2025 and 2026 (the search budget ran out first).

## 7. The team for this role

### Takeaway
An internal tools engineer serving every team that touches the platform: deployment (FDEs), support, sales and pre-sales, and TAMs. The backlog is agreed with the AI CoE, and every tool follows Sovos AI governance.

### Cited Findings
- Duties: deployment and configuration tools that generate workflows, mappings and test kits and check client setups against e-invoicing rules before go-live; test generators "using fictitious companies only"; diagnostic agents that read run logs, ERP files and "UBL, CII or Factur-X payloads to locate where an invoice stopped and why"; sales tools for demos and RFP and security questionnaire drafts "from approved sources"; "internal agents and MCP servers on top of Sovos APIs"; training and playbooks; a backlog "agreed jointly with the AI CoE"; measure adoption and time saved; retire unused tools (as of 2026-12-22; JD file).
- Governance: "approved models and providers, data classification, least-privilege access, and human review steps"; test, document and assign "a named owner to each tool"; partner with AI Product Owners, Product, Engineering, Governance, PMO and InfoSec (as of 2026-12-22; JD file).
- Stack signals: TypeScript/Node.js or Python, SQL, REST APIs, webhooks, files, authentication; nice to have: GCP, Kubernetes, GitHub Actions, MCP servers, French, e-invoicing and EDI formats (UBL, CII, Factur-X, Peppol) (as of 2026-12-22; JD file).

### Inferences
- The new Chief AI Officer (2026-11-11) probably sits above the AI CoE, so priorities may shift in early 2027 (inference).

### Gaps
- Team size and reporting line are not published.

## 8. Five questions to ask the interviewer

### Takeaway
Ask about the first users, the MCP Gateway, governance in practice, the most common stuck-invoice causes since the France go-live, and how adoption is measured.

### Cited Findings
- Bases: JD duties and governance lines (JD file); the Sovos MCP Gateway ([Sovi AI release](https://sovos.com/press-releases/sovos-expands-sovi-ai/)); the France mandate release ([Sovos press releases](https://sovos.com/press-releases)); the Chief AI Officer appointment ([release](https://sovos.com/press-releases/sovos-appoints-yann-ravel-sibillot-as-chief-ai-officer-and-yoni-lavi-as-chief-data-officer/)).

### Inferences
1. "Which team gets the first tools, FDEs, Support, TAMs or Sales, and which manual task costs them the most hours today?"
2. "Will internal agents go through the Sovos MCP Gateway that Sovi AI uses, or through separate MCP servers? How does that fit with the new Chief AI Officer's plans?"
3. "What do approved models, data classification and human review look like in practice for an internal tool? Who signs off before it goes live?" [inferred from JD]
4. "Since France went live on September 1, what are the most common reasons an invoice gets stuck, and how long does diagnosis take today?"
5. "How do you measure adoption and time saved, and has a tool already been retired because nobody used it?" [inferred from JD]

### Gaps
- None.

## 9. Site topics to study, ordered by importance, and topics the site lacks

### Takeaway
The automated tests come first, then agents, evals, APIs and the project deep dive. The site has nothing on e-invoicing or tax compliance, on Criteria's CCAT, or on one-way video interviews.

### Cited Findings
- Site text search on 2026-12-23: "e-invoic" 0 hits, "Peppol" 0, "Factur-X" 0, whole-word "UBL" 0, "CCAT" 0, "HireVue" 0, "aptitude" 2 hits in 1 file (`grep` over `site/data/`).

### Inferences
More important, in order:
1. `tests` (Online tests): the Criteria assessment is step 1 and timed.
2. `recruiter` and `why`: the one-way video and recruiter steps screen fit and motivation.
3. `agents` (Agents that act, and their limits): diagnostic agents, internal agents, guardrails and human review are the job.
4. `aieval` (Does the AI work?): the JD asks for evaluation and guardrails, and for measured time saved.
5. `ai-tools` (AI tools, in the interview and at work): daily Claude Code with tests and review.
6. `api` (APIs: pages, limits, retries and webhooks): REST, webhooks, files, auth and error handling.
7. `project` (Walk me through your project): live interviews "dig into the day-to-day"; shipped LLM apps with real users.
8. `rag` (Assistants over documents): retrieval in the JD; RFP drafts from approved sources.
9. `code-data` and `scripts`: agents that read run logs and payload files.
10. `sql`: "a working command of SQL".

Less important:
- `design-live` (From a demo to real use): "turn promising pilots into reliable products".
- `discovery` and `vague`: gathering needs from FDEs, TAMs, Sales and Support.
- `design-access` and `iam`: least privilege, data classification, security questionnaires.
- `pilot` (Proof of concept, business case and questionnaires): RFP and security questionnaire drafting.
- `metrics`: adoption and time saved.
- `signin` (auth in integrations), `k8s` and `pipeline` (GCP, Kubernetes, GitHub Actions are nice to have).
- `code-puzzle`: no reports either way for this role; a 2025 senior report had on-the-spot problem solving and older reports had a coding test.
- `stories`, `questions`.

Can skip: none. No evidence shows any round leaves out a topic that the JD names.

Not on the site yet: e-invoicing and tax compliance basics (invoice formats UBL, CII and Factur-X; the Peppol network; clearance and e-reporting models; France 2026 and EU ViDA dates); building an MCP server (the site mentions MCP inside AI topics but has no subject for it); Criteria CCAT format and practice; one-way video interview practice; AI governance basics for enterprise tools (approved models, data classification, model risk).

### Gaps
- None beyond the missing topics.

## 10. Risks for this candidate

### Takeaway
Two automated screens come before any person: a timed aptitude and personality test, then a one-way video. A background check and drug test come with the offer. There is no citizenship or clearance wording.

### Cited Findings
- Timed assessment before any person (as of 2026-12-22; posting); CCAT is 50 questions in 15 minutes (as of 2026-12-23; [Criteria](https://www.criteriacorp.com/candidates/ccat-prep)); a 2026 report says the assessment cannot be paused [candidate reports only].
- "Background check and drug test upon hire" (as of 2026-12-22; JD file).
- No citizenship or clearance line; the form asks only work authorization and sponsorship (as of 2026-12-22; report 082).
- Nice to have but missing: French; e-invoicing and EDI formats (as of 2026-12-22; report 082 section B).
- Pay not posted (as of 2026-12-22; posting).
- Reviewers describe silence after the assessment or video steps [candidate reports only] (Glassdoor search snippets).

### Inferences
- The timed test is an aptitude test, not a LeetCode test. Flag it anyway, because it is timed and decides whether a person ever reads the application.
- Not a senior bar: no years stated, title not senior.
- On-call: not stated.

### Gaps
- Which Criteria test and which video platform.

## Coverage

- **Candidate reports counted: 13.** Glassdoor 10 (search snippets only, Glassdoor returns HTTP 403: 2026 one (April, Analytics Engineer), 2025 one (January, Senior Software Developer), older or undated eight); Glassdoor employer replies 2 (counted as employer posts); Indeed 1 aggregate page (fewer than 10 reports, undated). Blind 0, Reddit 0, LeetCode Discuss 0, 1point3acres 0 (not searched). **From 2025 or 2026: 2 dated.**
- **Employer pages: 5** (the posting, the careers page, the Sovi AI release, the Flowie release, the press release list), plus 3 executive appointment releases and Hg's portfolio page; vendor page: Criteria's CCAT prep page.
- **News and regulation: 8 items** (CPA Practice Advisor, Business Wire, TA Associates, Revenue Memo, Thomson Reuters, The Paypers, BDO, Peppol, and the ViDA sources), several read only through search summaries.
- **Where intel is sparse:** no report for this title or any AI role at Sovos; no follow-up chains; which Criteria tests are used; video platform; layoffs and headcount in 2025 and 2026 (not searched).
- **Search limits in this run:** the shared web search budget (200 calls) ran out right after the Sovos searches, before the Mandarin-source rule arrived. 1point3acres ("Sovos 面经") was not searched. The Business Wire copy of the Sovi AI release returned HTTP 403, so the Sovos-hosted copy was used.
- **Agreement with the study site:** `site/data/guide/ai-rounds.js` lists "A test before employment, a video interview, a recruiter, live interviews with the hiring team" and guesses "Probably an aptitude test, not code: its consent form names the test company Criteria Corp. (our guess)". The April 2026 report supports the guess (personality plus aptitude, 30 minutes, then a self-paced video). One caution to add: older Sovos engineering reports had "2 logic tests and 1 coding test", so a coding test cannot be ruled out for an engineering seat. The site's "No rule found" for Sovos AI use still holds.
- **Missing site topics:** e-invoicing and tax compliance basics; MCP server building; Criteria CCAT practice; one-way video interviews; enterprise AI governance basics.
- **Unverified definitions for the card writer (no source fetched in this run, verify before use):** UBL is an OASIS XML standard for business documents such as invoices; CII is the UN/CEFACT Cross Industry Invoice XML; Factur-X is a hybrid invoice, a PDF/A-3 with CII XML embedded, used in France and Germany (as ZUGFeRD); Peppol is a network and set of specifications for sending e-invoices between access points.
