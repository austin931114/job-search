# Vultr, Technical Program Manager, Data Center Architecture: research notes for the interview card

- **Tracker:** #26, score 3.5/5, status Applied (applied 2026-12-18 in batch 1, per `career-data/data/applications.md` row 26). The form asked for compensation expectations in free text. The draft (`career-data/application-drafts/026-vultr-2026-12-18.md`, line 3 and question 9) records the rule used but not the exact figure sent, so check it before the recruiter call and keep the answer consistent.
- **Report:** `career-data/reports/026-vultr-2026-12-18.md`. **Legitimacy:** High Confidence (report 026, section G).
- **Posting:** https://jobs.ashbyhq.com/Vultr/d1b05cb1-b44e-4995-baa5-347a2f236ba5 (department Infrastructure Operations, team Infrastructure Program Management, "Remote - United States", published 2026-11-11, pay "$120,000- 140,000"). Still listed, with the same pay, in Vultr's public Ashby feed on 2026-12-23 ([Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)). JD file: `career-data/jds/026-2026-12-18_vultr_technical-program-manager-dc-architecture.md`.
- **Title note:** the title says Technical Program Manager, but the body says "Vultr is seeking a Program Manager, Data Center Architecture" (Ashby feed, 2026-12-23). Ask which level the seat is.
- **Other Vultr applications:** #100 (Forward Deployed Engineer) is Applied; #190 (Customer Reliability Engineer) is Evaluated with the tracker note "3rd Vultr app (owner OK over cap)".
- **Company facts:** shared with `vultr-fde.md` (section 6) in this folder; the short version is in section 6 below.
- **Card file:** `career-data/interview-prep/vultr-technical-program-manager-dc-architecture.md`. **Researched:** 2026-12-23.
- **Research limits:** the session's shared web search budget ran out before any Vultr search; the one Vultr candidate report comes from an earlier repo note. vultr.com/news, Data Center Dynamics and Business Wire returned HTTP 403. 1point3acres was not searched. See Coverage.

Suggested card lines:
- **Process in one line:** no published process; the one Vultr report on record (January 2026, role not named) had a recruiter, a peer, the hiring manager and a director, all by video, no puzzles, about 2 weeks.
- **Study first:** `rounds-pm`, `plan`, `pm-people`, then `dc-build` and `dc-power`.
- **Biggest risk:** the posting's first ideal-candidate line is a background in data center architecture, which the candidate does not have; the role sits beside the Director, Data Center Architecture, who will test whether you understand the designs well enough to schedule them.
- **Audiences covered:** recruiter-screen, hiring-manager, panel-mixed.
- **Sources:** 1 Glassdoor review (January 2026, role not named, a snippet via a repo note), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 4 employer pages, 3 news (1 candidate report in all, 1 of them from 2025 or 2026). Not searched: Blind, Reddit, LeetCode Discuss, Indeed and 1point3acres, because the search budget ran out.
- **Evidence strength:** Weak: one candidate report that does not name its role; the rest rests on the posting, six nearby Vultr postings and report 026.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Vultr prints no interview steps. The only candidate report found (January 2026, role not named) had four video interviews: recruiter, a peer, the hiring manager and a director, with no puzzles, over about 2 weeks. Intel on this exact role is absent.

### Cited Findings
- Vultr's careers page publishes values but no stages (read in a browser on 2026-12-23 for `research_notes/Program and behavioral prep check/employer-hiring-facts.md`, line 256; [Vultr careers](https://www.vultr.com/company/careers/)).
- January 2026: a recruiter, a peer, the hiring manager and a director, all by video; no puzzles; 2 weeks; the role is not named [candidate reports only] ([Glassdoor, Vultr interviews](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm), snippet via `research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md`, line 53).
- The posting describes no steps (as of 2026-12-23; Ashby feed).

### Inferences
- Likely: recruiter; the Director, Data Center Architecture (the person this role sits beside); a peer such as an architect or a delivery TPM; and a more senior leader. Expect behavioral program stories plus checks on data center design vocabulary.

### Gaps
- Whether there is a case or written exercise (for example, an intake or tracking plan): no reports either way.

## 2. What a data center architecture TPM is tested on (posting and nearby Vultr roles)

### Takeaway
The job is to run the architecture team's operation: take design requirements in from customer contracts and other sources, keep one prioritized queue, help the Director assign a shared pool of architects, track every active design, report status to Construction, Infrastructure & Operations, Procurement and the delivery TPMs, and own the records. Interviews will test program craft first and enough data center design fluency to schedule the work.

### Cited Findings
- Responsibilities: own the intake of design requirements, documenting specifications from customer contracts and other upstream sources and turning them into "a clear, prioritized design queue"; with the Director, allocate architects across active designs by capacity and specialization, "keeping the pooled-team model running smoothly"; schedule and track design tasks across every active build, keeping "a single, accurate view" of what is in progress, what is blocked and what comes next; communicate status to Data Center Construction, Infrastructure & Operations, Procurement, TPM and leaders; own documentation and tracking systems; support the Director on hiring plans, process definition and team structure (as of 2026-12-23; [Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- Ideal candidate: "real fluency in data center architecture with program management skill", understanding "what the architects are designing well enough to schedule and prioritize"; intake and prioritization for "a shared, bandwidth-constrained resource pool"; resource and capacity planning across concurrent projects; cross-functional communication; "the connective layer between a technical team and the rest of the organization". Preferred: a hybrid architecture and program role; "data center design processes, hardware BOMs, or physical infrastructure deployment"; org planning for a growing function (as of 2026-12-23; same source).
- Nearby Vultr roles, same feed (as of 2026-12-23):
  - Sr. Technical Program Manager, Data Center & Network Delivery (same team, $120,000 to $150,000, 10+ years): end-to-end delivery of data center builds; the "source of truth" for schedules, dependencies and risks; executive summaries and dashboards; "Expert-level proficiency in Smartsheet and Jira Plans"; a strong foundational understanding of data center deployments and "the critical path items required for infrastructure rollouts".
  - Manager, Technical Program Management, Data Center Delivery (same team, $175,000 to $190,000, 12+ years): deep fluency in global data center deployments, "power/cooling dependencies, and critical-path execution".
  - Senior Electrical Design Engineer (Construction & Delivery, $135,000 to $180,000): "electrical design packages: power distribution, switchgear, generators, UPS, and busway"; constructibility reviews and RFI resolution; client and tenant design reviews; "multiple concurrent site designs".
  - AI Cluster Architect (Engineering, two postings, $200,000 to $220,000): power-aware design "starting from a fixed power envelope", sizing GPUs, storage, networking fabric and cooling; fabric designs "across technologies like InfiniBand, RoCE, and SpectrumX".
  - Data Center Acquisition Manager: operator deliverables "floor plans, one-line diagrams, ESA status, delivery schedules, and milestone commitments".

### Inferences
- The design packages this TPM will queue and track are likely electrical, mechanical and cooling, and cluster or network designs, started by customer contracts or site deals. Being able to say what each package contains and which ones block construction is the fluency the posting asks for.
- Tools: the delivery TPMs use Smartsheet and Jira Plans, so this team may too.

### Gaps
- Number of architects in the pool and number of active builds: not found.

## 3. Reported questions and follow-up depth

### Takeaway
No questions from a Vultr interview are on record. The likely questions below come from the posting and report 026.

### Cited Findings
- Technical part with no puzzles (January 2026, role not named) [candidate reports only] (section 1). Follow-ups: not reported.
- Interview risks named in report 026, section B [inferred from JD]:
  - "Walk me through the main design packages for a new data hall and which ones block the others."
  - "What is in a hardware BOM for a GPU cluster build, and what has the longest lead time?"
  - "Tell me about a time you ran intake and prioritization for a team with more requests than people."
  - "How would you keep one accurate view of 10 active builds and their blockers?"
  - "You have not worked in data center design." (section F)
- More likely questions [inferred from JD]:
  - A customer contract changes its power or rack density after design has started. What do you do with the queue and the architects?
  - Two builds need the same electrical architect in the same week. How do you decide?
  - Write the weekly status for Construction and Procurement in five lines.
  - How would you set up intake so requests from contracts arrive complete?
- Likely follow-up chain for the density-change question [inferred from JD, not reported]: which designs must be redone; who must agree; what it does to procurement lead times and the construction date; how you record the change.

### Inferences
- Report 026 recommends a one-page "design intake and tracking plan" as a case study to bring: an intake form (source, customer contract reference, MW, rack density, due date), priority rules, an architect allocation table by specialty (electrical, mechanical, network), a weekly status note to Construction and Procurement, and a dashboard of active builds and blockers (report 026, section F).

### Gaps
- Follow-up depth: no reports either way.

## 4. The team

### Takeaway
The role sits in Infrastructure Program Management, works "alongside the Director, Data Center Architecture", and is the operations hub for a pooled architecture team that serves every active build.

### Cited Findings
- The role "sits alongside the Director, Data Center Architecture", turning the team's technical work into "a well-run, predictable, and repeatable operation" (as of 2026-12-23; Ashby feed).
- Infrastructure Program Management had 3 listed jobs on 2026-12-23: this one, the Sr. TPM for Data Center & Network Delivery and the Manager, TPM, Data Center Delivery. Data center site roles were open in nine US states, with operations roles in Chennai, India, and Construction & Delivery had 3 listed jobs (same feed; see `vultr-fde.md`, section 6).

### Inferences
- Reporting line is not stated. Report 026 suggests asking whether the role reports to the Director (report 026, "Verification priorities").

### Gaps
- Reporting line and team size: not found.

## 5. Values and the behavioral round

### Takeaway
Vultr names three values: passion, collaboration and education. No rubric is published. For a program role, expect "tell me about a time" questions on prioritization, stakeholders and process.

### Cited Findings
- Values of passion, collaboration and education; a remote-first company (read in a browser on 2026-12-23; `research_notes/Program and behavioral prep check/employer-hiring-facts.md`, line 256, which rates its confidence medium; [Vultr careers](https://www.vultr.com/company/careers/)).
- The site's program manager guide sorts interview questions into three kinds (behavioral, hypothetical or situational, and knowledge or functional) and notes that Amazon and Google, which publish the most about their process, both ask for real examples in the STAR form (`site/data/guide/pm.js`, "How these employers hire program managers"; Vultr is not among the employers it covers).

### Inferences
- Stories to prepare: intake and prioritization with more requests than people; keeping several teams aligned on one status; building a tracking system or process from nothing; learning a new technical domain fast enough to plan the work.

### Gaps
- No behavioral questions reported for Vultr.

## 6. Company facts, news 2025 to 2026 (short version)

### Takeaway
A privately held cloud and GPU provider founded by David Aninowsky, valued at $3.5 billion in its December 2024 round, with about $329 million of credit in June 2025, a planned AMD GPU cluster in Ohio announced in December 2025, and a large data center hiring push in late 2026.

### Cited Findings
- 33 cloud data center locations; hundreds of thousands of active customers in 185 countries; Cloud Compute, Cloud GPU, Bare Metal and Cloud Storage; the $3.5 billion valuation (December 2024); founded by David Aninowsky and self-funded for over a decade; "the world's largest privately-held cloud infrastructure company" (a company claim) (as of 2026-12-23; [Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- The December 2024 round was reported at $333 million, led by LuminArx and AMD Ventures; $329 million in credit financing in June 2025 (via report 026, citing [DCD](https://www.datacenterdynamics.com/en/news/vultr-completes-333m-financing-with-luminarx-and-amd-ventures-values-company-at-35bn) and [Business Wire](https://www.businesswire.com/news/home/20250623608954/en/Vultr-Secures-329-Million-in-Credit-Financing-to-Expand-Global-AI-Infrastructure-and-Cloud-Computing-Platform/); not re-read, 403 on 2026-12-23).
- December 2026 blog posts: a Slack app for Vultr Support, IAM upgrades, a US AI exports program through AMD and NVIDIA technology consortia, VX1 CPU-optimized instances, new storage options (read 2026-12-23; [Vultr blog](https://blogs.vultr.com/)).
- Secondary, via the repo's industry note (`research_notes/Industry knowledge for interviews/cloud-datacenter.md`, lines 134, 135, 728 and 863 to 869; [Wikipedia, Vultr](https://en.wikipedia.org/wiki/Vultr), citing Reuters, Bloomberg, CNBC, the WSJ and Techzine; not re-read): founded in 2014, based in West Palm Beach, Florida; on December 2, 2025 Vultr said it plans to spend more than $1 billion on a 50 MW cluster of AMD chips in Ohio; an order of AMD "Helios" racks from HPE was reported at $1.2 billion (Techzine, dated October 1, 2026).

### Inferences
- Many open site roles plus acquisition and commercial diligence roles suggest a steady flow of new builds, which is the demand this TPM manages.
- A 50 MW AMD cluster and rack-scale Helios systems are the kind of build whose power, cooling and network designs this team would queue. Be ready to talk about what a fixed power envelope means for a design schedule.

### Gaps
- No 2025 or 2026 news on layoffs, leadership or named customers found. The AMD facts rest on one secondary source.

## 7. Five questions to ask

### Takeaway
Ask about the intake sources, the architect pool, the tools, the handoff to delivery, and the day-one domain bar.

### Cited Findings
- Facts behind them: sections 2 and 4; report 026's "Verification priorities" ("Ask how much data center design knowledge is expected on day one.").

### Inferences
1. "Where do design requirements come from today, customer contracts, site deals or internal plans, and how many active designs does the team carry?"
2. "How many architects are in the pool, by specialty, and where is the bottleneck right now?"
3. "Which tools hold the design queue and the trackers: Smartsheet and Jira Plans, like the delivery TPMs, or something else?"
4. "How do finished designs hand off to the Data Center & Network Delivery TPMs and to Construction, and where does that handoff break today?"
5. "How much data center design knowledge do you expect on day one, and what should the first 90 days deliver? Is the seat a Program Manager or a Technical Program Manager level?"

### Gaps
- None.

## 8. Site topics to study, and topics the site lacks

### Takeaway
Study program craft first (planning, stakeholders, risk, requirements), then the data center basics that let you schedule design work. Coding can be skipped on thin evidence. The data center design process itself is not on the site.

### Cited Findings
- The site covers rack density, liquid and direct-to-chip cooling and bills of materials in its data center capacity guide, its program guide and its term lists, and RACI and kanban in the program guide (search of `site/data/` on 2026-12-23). It has no material on the design phases (no match for basis of design, schematic design, design development or construction documents), and no mention of Smartsheet.
- Can skip evidence: one January 2026 Vultr report says the technical part had no puzzles [candidate reports only], and the posting asks for no coding.

### Inferences
More important, in this order:
1. `rounds-pm` (Program manager interviews, employer by employer): the archetype, since Vultr prints no stages.
2. `plan` (Scope, schedule and critical path): one accurate view across every active build.
3. `pm-people` (Stakeholders and status reports): status to Construction, Infrastructure & Operations, Procurement and leaders.
4. `dc-build` (Data center construction and commissioning): what drives a build schedule, and where design packages sit in it.
5. `dc-power` (Power and cooling): the fluency the posting asks for.
6. `dc-basics` (Data center and colocation basics): the vocabulary.
7. `dc-capacity` (Capacity planning): MW and rack density in the requirements.
8. `pm-risk` (Risk, issues and change control): contract changes after design starts.
9. `pm-agile` (Agile, Scrum and requirements): an intake queue and requirements that can be checked.
10. `stories` and `project`: the behavioral rounds.
11. `rounds-dc` (Data center interviews): how data center employers hire.

Less important:
- `vendors` (Vendors, contracts and buying) and `dc-supply` (Lead times, stock and freight): Procurement is one of the audiences; `hw` (what is in a server BOM); `changes` (Change orders and cost reports); `delay` (Delays and recovery schedules); `capex`; `dash` (Improve a dashboard); `excel`; `vague` (Break down a vague problem); `leader` (The talk with a founder or a senior leader); `why`; `recruiter`; `questions`; `offer`; `p6` (Primavera P6 schedules: Vultr's delivery TPMs name Smartsheet and Jira Plans, not P6).

Can skip, with evidence:
- `code-puzzle`: the January 2026 Vultr report had no puzzles and the posting asks for no coding [candidate reports only].

Not on the study list: support troubleshooting, Linux, networking, AI and SQL topics. They are outside the posting, with no reports either way.

Not on the site yet: the data center design process (basis of design, schematic design, design development, construction documents, design reviews and RFIs from the design side); GPU cluster design inputs as Vultr's AI Cluster Architect posting frames them (a fixed power envelope, GPU and network choices); hardware BOMs for a GPU cluster build; Smartsheet and Jira Plans; running intake for a pooled team of specialists.

### Gaps
- None beyond the missing topics.

## 9. Risks for this candidate

### Takeaway
The data center architecture gap is the main risk. Level ambiguity and several Vultr applications at once are smaller. No clearance or citizenship wording appears.

### Cited Findings
- "Background in data center architecture and program management" is the first ideal-candidate line; report 026 calls the missing background "the most likely reason for a screen-out" (report 026, section B).
- Title says TPM, body says Program Manager (Ashby feed, 2026-12-23).
- Posted 2026-11-11 and still listed on 2026-12-23 (Ashby feed).
- Several Vultr applications at once (tracker rows 26, 100 and 190).
- Clearance or citizenship: none; the form asks only about work authorization and sponsorship (report 026, section G).

### Inferences
- Close the gap with homework you can show: the intake and tracking plan from report 026, and a one-page map of a data hall's design packages and their dependencies.

### Gaps
- None.

## 10. Rules on AI tool use during interviews

### Takeaway
None found. Vultr's postings and careers page say nothing about AI tools in interviews or exercises.

### Cited Findings
- The posting's "INCLUSION & PRIVACY" text covers equal opportunity, a background check only after an accepted offer, and applicant data privacy, with no rule on AI tools (as of 2026-12-23; [Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- The one Vultr candidate report on record does not mention AI tools (section 1).

### Inferences
- If a written exercise or case appears (for example, an intake and tracking plan), ask the recruiter whether AI tools are allowed, and say how you checked anything a tool drafted.

### Gaps
- No rule either way, and no report either way.

## Coverage

- **Candidate reports counted (1):** Glassdoor 1 (January 2026, role not named, a snippet via an earlier repo note). Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0: no searches were possible after the session's web search budget ran out. 1point3acres 0: not searched. **From 2025 or 2026: 1.**
- **Employer pages (4):** the posting and nearby postings (Ashby feed), the careers page (via the repo note), the blog. **News (3, not re-read):** DCD and Business Wire, via report 026; Wikipedia (secondary), via the repo's industry note.
- **Where intel is sparse:** everything about the loop and its questions. The archetype rests on the posting, six nearby Vultr postings and the site's program and data center guides. Next searches when budget allows: "Vultr 面经", "Vultr technical program manager interview", "data center architecture program manager interview", Blind "Vultr TPM".
- **Disagreement with the study site:** none found; the site does not mention Vultr. The tracker and report agree with the live posting on pay ($120,000 to $140,000).
- **Missing site topics:** the data center design process, GPU cluster design inputs, GPU cluster BOMs, Smartsheet and Jira Plans, intake for a pooled specialist team.
- **Skip check (owner rule of 2026-12-23):** only `code-puzzle` is tagged Can skip, with its evidence named. Every program and data center topic the posting needs stays on the list.
