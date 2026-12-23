# Employer interview research, group 5: CircleCI, Coinbase, Comcast (FreeWheel) and Confiant

Researched 2026-12-23 for five roles the owner applied to in December 2026. These are notes for a later writer, who turns them into one 15-minute study card per role. The owner is a mid-level AI and data engineer (Python, SQL, data pipelines, ML and LLM apps, about 4 years) who is weak at LeetCode-style coding and has no interviews scheduled yet.

**Method.** For each role I first read the saved job description and the evaluation report, then the earlier local research named in the brief (only the parts about these employers). Then I read employer pages, press releases, news and candidate reports on the web. Source numbers in square brackets point to the numbered list in section 8.

**Labels.**
- [P] the employer's own page, posting, press release or job board API.
- [N] news or trade press. [S] prep site, vendor case study, aggregator or encyclopedia.
- [C] candidate report (Glassdoor, Blind, prachub, a personal blog). [SS] read only as a search-engine summary, because the page refused automated readers or was not opened. Treat [SS] items as hints.
- [candidate reports only] the claim rests only on candidate reports.
- [inferred from JD] my inference from the posting, with no other source. Never present one of these as a reported question.

**Limits of this run (the cards should say so where it matters).**
- The shared web search budget ran out partway through the run. After that I could only open pages whose addresses I already had (from earlier search results, the local research, or the employer's own site). As a result, no fresh 2025 or 2026 candidate-report search was possible for FreeWheel, for Confiant support, or for more Coinbase operations and analytics reports. The FreeWheel and Comcast candidate reports below come from the earlier local research (report 005, note 13 and coverage-ae-de), which read them as search summaries between 2026-12-15 and 2026-12-23. I did not re-read them.
- Glassdoor refused every direct read (HTTP 403). Every Glassdoor item here is a search summary.
- coinbase.com and help.coinbase.com refused direct reads (HTTP 403). Coinbase's mission, careers and blog pages were read through Wayback Machine copies, with the capture dates given, fetched before the search limit was reached.
- IT Brief and PR Newswire hit a fetch rate limit, so the two CircleCI product items from them come from report 022 and were not re-opened. Interview Query and Dataford returned HTTP 429.
- No leaked or confidential test questions were looked for or recorded. Tests are described by platform, length and topic only. No take-home submissions were looked for or linked.
- Reddit was not searchable (an earlier run found the search tool refuses the domain), and no Reddit thread is used.

---

## 1. CircleCI, Support Engineer (tracker row 22, score 4.2, Applied 2026-12-17)

### Takeaway

CircleCI publishes only a guide to how it interviews engineers (updated 2023) and five guiding principles. It publishes nothing on support hiring, and I found no 2025 or 2026 candidate report for a CircleCI support role. Older support, customer engineer and solutions engineer reports (about 2019 to 2021, all read as search summaries) describe a short, practical loop: recruiter, hiring manager on support background, a take-home or live troubleshooting exercise (Docker in one report), a demo or presentation, then team interviews. For this AI-first seat, the posting itself says the job is half building and testing AI support agents, and CircleCI's support already runs Kapa-based AI answers on its docs, app, ticket form and an MCP server, so expect agent questions next to Kubernetes, Helm, self-hosted installs, iOS signing and SSO [inferred from JD].

### Cited Findings

**The posting and where it sits**
- Remote US, requisition P000590, with a header asking for Mountain or Central time. Base pay $68,000 to $92,250. Asks for 2 or more years in technical product support or software engineering (as of 2026-12-17; [1]).
- The job: build and improve AI support agents (instructions, workflows, sources), test agent answers and fix errors, take the cases agents cannot solve using logs, code tools and monitoring data, write help articles, report bugs and incidents and update customers during incidents, pass feedback to Product and Engineering, meet response targets, describe honestly what the product can and cannot do, and join on-call (as of 2026-12-17; [1]).
- Skills it names: AI agents and workflows, cloud and distributed debugging from logs, Docker, Kubernetes and kubectl, self-hosted installs with Helm and support bundles, CI/CD and automated tests, iOS app testing and code signing, Git, Linux and scripts to reproduce problems, networking and security basics, SSO, OAuth and identity providers, clear writing, time-zone handoffs. Nice to have: Terraform, tracing and monitoring, AWS, GCP or Azure with OIDC trust policies, self-hosted runners, Windows, macOS or Arm builds, CVE and certificate work (as of 2026-12-17; [1]).
- Support Engineering is part of Customer Engineering and Success and works around the clock across North America, Asia Pacific and Europe (as of 2026-12-17; [1]).
- How CircleCI says it uses AI in hiring: for some roles an AI tool scores applications and writes a summary for recruiters; with advance notice an AI note-taker may join interviews, and the candidate may opt out at any stage with no effect; no one is rejected on an AI score alone; human-only review is available on request (as of 2026-12-17; [1]).
- Greenhouse still lists the job (first published 2026-12-07). CircleCI had 17 open jobs, including a Senior Support Engineer in Japan (2026-11-19), a Director, Technical Success (2026-12-15) and a Technical Success Manager, Growth (2026-12-11) (as of 2026-12-23; [10]). Corrected on 2026-12-23 (review): the second job's first publish date is 2026-12-11.

**Interview steps, in order** (no source covers this exact title after 2021; steps are pieced together and labeled)

| # | Step | What sources say | Evidence |
|---|------|------------------|----------|
| 1 | Recruiter screen | First step for every candidate; content not described | [4] [P, 2023, engineers]; [15] [C, SS] |
| 2 | Hiring manager screen | For engineers: experience, communication, running your own code in production. For customer engineer: background and customer support experience | [4] [P, 2023]; [15] [C, SS, 2020 to 2021] |
| 3 | Practical exercise | Engineers: paired programming on CircleCI legacy code in a language of your choice, no whiteboard. Customer engineer: a take-home, then a demo and live challenge with the team lead. Solutions engineer: a Docker troubleshooting take-home with one week, then a walkthrough of each step | [4] [P, 2023]; [15] [16] [C, SS] |
| 4 | Presentation or demo | The Support Engineer page lists a one-on-one interview and a presentation as common stages. A solutions engineer report ends with a pitch to a panel | [14] [16] [candidate reports only, SS] |
| 5 | Team interviews | Engineers: a team screen with several members, about fit and how you would adapt. Customer engineer: three final interviews with the team and sister teams | [4] [P, 2023]; [15] [C, SS] |
| 6 | Wrap-up | Engineers: hiring manager or department director, about growth, career path and team structure | [4] [P, 2023] |

- Typical length: Glassdoor's Support Engineer page said hires took 7 days on average, against 20 days for CircleCI overall, and one review called the process one week long. A customer engineer applicant in January 2021 said three weeks (as of 2026-12-23; [14] [15]) [candidate reports only, SS; reviews from about 2019 to 2021].
- 2025 reports for other CircleCI roles (all [candidate reports only, SS]): a Senior Software Engineer (January 2025) had a first screen run by Karat with an easy LeetCode-style problem, and felt the engineer round was unstructured; a Software Engineer in Toronto (2025) got situational behavioral questions; a Product Manager (April 2025) called the process disorganized; a Senior Product Manager (May 2025) found everyone friendly (as of 2026-12-23; [17]).

**What each round tests, and questions reported (paraphrased)**
- Support Engineer (2 Glassdoor reports, about 2019 to 2021): describe your customer-facing support experience; have you worked remotely before. One rated difficulty 2 of 5 (as of 2026-12-23; [14]) [candidate reports only, SS].
- Customer engineer (2 reports, late 2020 and January 2021): relaxed conversations about background, culture fit, HR topics and support background; a take-home and a live challenge (as of 2026-12-23; [15]) [candidate reports only, SS].
- Solutions engineer (3 reports, about 2019 to late 2021): the Docker part of the take-home was easy and a second part on testing code was harder; afterward the candidate explained each troubleshooting step; one reviewer said an offer was pulled after all steps (as of 2026-12-23; [16]) [candidate reports only, SS].
- A CircleCI support engineer's own blog (October 2023) mentions one interview question, where you see yourself in three years. It describes the work as troubleshooting with the customer's engineers, sharing best practices, handling sensitive incident communications, keeping public test repositories to reproduce problems, and learning customers' stacks (for example Packer, Nomad, Git LFS, PowerShell). Skills it stresses: empathy for users, debugging and root cause, patient communication (as of 2023-10-19; [18]) [C, read in full; 2023 source].
- Earlier local research found 2 Glassdoor reports for CircleCI Support Engineer and confirmed that the Docker take-home belonged to a solutions engineer, not support (as of 2026-12-23; [19]).
- Likely, from the posting: write or fix an AI agent's instructions and sources, grade agent answers for accuracy, debug a CircleCI server install on Kubernetes with Helm and a support bundle, walk through an iOS signing failure, an SSO or OAuth sign-in failure, a build that fails on DNS, a proxy or a certificate, and write a customer reply or an incident update [inferred from JD].

**Values and the behavioral round**
- Guiding principles on the careers page: **Understand the problem** (write the problem down and start from shared clarity); **Think like the customer** (everyone has a customer; do what is right for them); **Own the outcome** (tie your work to business success; back thinking with data); **Learn fast** (state a hypothesis, run an experiment, accept failure, scale what works); **Do our best work** (diverse perspectives, learning from feedback, team success over individual success) (as of 2026-12-23; [3]).
- The same page describes a hybrid model (office or home) and staff in the US, Canada, the UK, Ireland, Germany, Mexico and Japan (as of 2026-12-23; [3]).
- CircleCI's mission line on its about page: it builds CI/CD tooling so strong engineers keep shipping good code (as of 2026-12-22; [5]).
- Interview style: CircleCI says it moved all applicants to a more structured, behavior-based process, and names kindness, testing real skills (it opposes whiteboard interviews), respect for candidates' time and listening more than talking (updated 2023-08-10, written for engineers; [4]) [2023 source].
- The posting asks the hire to say plainly what the product cannot do and not oversell (as of 2026-12-17; [1]).

**Company, team and news (2025 and 2026)**
- What it sells: a CI/CD platform in cloud and self-hosted (server) editions. The posting claims more than 3 million jobs a day and names Hinge, Hugging Face and Samsung as customers. Founded 2011, San Francisco headquarters, remote workforce, venture-backed (as of 2026-12-17; [1]).
- Leadership: Jim Rose, CEO, with a President and CFO, a CTO, a Chief Revenue Officer and an SVP of Business Development (as of 2026-12-22; [5]). Corrected on 2026-12-23 (review): executives below the CEO are named by title only, under the public repository rule.
- **Chunk** (the AI agent): announced 2025-09-23 by the CTO as an autonomous agent for CI/CD upkeep: flaky tests first (in private beta it opened pull requests for 90% of the flaky tests it analyzed), failed builds, config tuning and selective testing (as of 2025-09-23; [6]).
- Chunk docs: still beta; no extra charge in beta, though it uses CircleCI credits and model tokens; it will become a paid feature at general availability. GitHub only, and it needs the CircleCI GitHub App and an org setting turned on. Model options: a default "CircleCI (Powered by Anthropic)" option with 400,000 tokens a day, or the customer's own Anthropic, OpenAI or Amazon Bedrock credentials (as of 2026-12-23; [7]).
- **Chunk Sidecars and Microbuilds**: checks that run inside an AI coding agent's loop before code is pushed, which CircleCI calls inner-loop validation; a linked changelog title says preview for Performance and Scale plans. Earlier in 2026 Chunk gained pipeline-history analysis to find bottlenecks and propose fixes (as of 2026-06-19; [8]).
- **AI in CircleCI support** (directly relevant to this seat): Kapa powers agents in the docs, inside the app, on the Zendesk support form, and through a hosted MCP server that gives coding agents CircleCI's config schema, orbs registry and API reference. Vendor-reported results: 32,000+ questions answered, 28% faster support responses, 500+ support hours saved a month, 10% more non-English coverage (as of 2026-12-21; [9]) [S, vendor claims].
- In February 2025 CircleCI ran a one-month beta of AI answers on its ticket form: an answer appears in about 10 to 15 seconds, the customer can use it or opt out, and the ticket then goes to Customer Success and Support Engineering (as of 2025-02-21; [11]).
- Report 022 found the 2026 State of Software Delivery report (February 2026) and a Smarter Testing product release (November 2026) (as of 2026-12-17; [2]) [not re-opened in this run].
- Pricing: credit-based plans. A CircleCI support article describes a free plan with a 30,000-credit monthly pool, and a forum post describes per-user credits on committed plans. A third-party tracker claims a January 2026 price cut that other trackers contradict, so treat it as unverified (as of 2026-12-23; [12]) [SS].
- Layoffs: none found for 2025 or 2026. Earlier cuts: about 17% in December 2022 (Blind threads) and about 100 jobs in January 2024 (a layoff tracker). An April 2026 Glassdoor employee review mentions two large rounds in recent years (as of 2026-12-23; [13]) [SS].
- Funding: no 2025 or 2026 round found in this run.

**Glassdoor and Indeed statistics**
- Not seen on Glassdoor itself (HTTP 403). A search summary of the Support Engineer interview page reported 2 interviews, an average of 7 days to hire for Support Engineer against 20 days company-wide, and one review rating difficulty 2 of 5. No share of positive experiences was shown (as of 2026-12-23; [14]) [SS].
- Indeed interview statistics: not seen.

**Questions to ask (each tied to a fact)**
1. Kapa now answers on the docs, in the app, on the support form and through an MCP server. Which of those agents would I own first, and how do you decide that an agent's answer is correct? [9]
2. Chunk is GitHub-only and becomes paid at general availability. Are Chunk questions a growing part of the queue, and how does support learn a feature like Sidecars before customers see it? [7] [8]
3. The February 2025 ticket-form beta passed unanswered tickets to Support Engineering. What share of tickets do the agents now close, and what kinds still need a person? [11]
4. How much of the escalation work is CircleCI server (self-hosted) installs, and what does a typical support bundle review look like? [1]
5. The posting asks for Mountain or Central time, and the team covers three regions. What hours does the US shift cover, and how do handoffs to Asia Pacific and Europe work? [1]
6. How often is the on-call rotation, and is it paid? [1] [2]
7. "Think like the customer" sits next to the posting's rule against overselling. Can you give an example where support told a customer plainly that the product could not do something? [3] [1]

### Inferences

- The current loop for this seat is probably the customer engineer pattern (hiring manager, one practical exercise, a presentation or demo, team interviews) plus an AI-agent exercise, because the posting makes agent building and testing half the job and the support org already runs agents. Practicing one written "agent instruction plus test questions" artifact fits both halves.
- The 2023 engineer guide's pairing on legacy code may not apply to support, but its rule against whiteboard puzzles and its structured, behavior-based style probably carry across, so LeetCode-style coding is unlikely; scripting to reproduce a problem is likely.
- Stories that fit (headings from career-data/interview-prep/story-bank.md): [Efficiency] Support processing time at Volvo Cars; [Agentic] Human-in-the-loop LLM agent at Proptimal; [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Capacity] Platform capacity at Volvo Cars (Kubernetes, Helm, logging); [Cost] Prompt caching at Proptimal (agent cost); [Community] Guiding the Aden/Hive open-source project (CI/CD practices, review feedback).
- Gaps to answer honestly (from report 022): iOS code signing, SSO and identity provider troubleshooting, support bundles for customer installs, the time-zone header and no support title. A short, true "I have not done X; here is how I would troubleshoot it" answer fits the "Learn fast" principle.

### Gaps

- No 2025 or 2026 candidate report for a CircleCI support role was found, so the current steps, the take-home and the time to offer are unknown.
- Whether the Mountain or Central time header means residence or working hours is not stated anywhere I could read.
- Whether there is an AI-agent exercise, and whether the AI note-taker is used, is not reported.
- No Glassdoor statistics were read on the page itself.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) The leadership line named executives below the CEO; they are now named by title only (public repository rule). (2) Chunk's next steps: the 2025-09-23 post names fixes for failed builds, config tuning, test management and faster builds as its wider job, and calls selective testing a feature already available, not a Chunk step (https://circleci.com/blog/introducing-chunk, read in full 2026-12-23). (3) The Technical Success Manager, Growth job was first published 2026-12-11, not 2026-12-15 (Greenhouse job board API, https://boards-api.greenhouse.io/v1/boards/circleci/jobs, read 2026-12-23). (4) The Support Engineer job is still open, with the same pay and header (same API, job 8950379002, read 2026-12-23). (5) Glassdoor's Support Engineer page bases its stage figures on 2 interviews, one-on-one 50% and presentation 50%, so a presentation is possible, not expected; process lengths of 2 to 6 weeks, and once about two months, come from 2024 and 2025 reviews for other roles, not support (Glassdoor, seen only as search summaries on 2026-12-23; addresses are listed in the card's source 29). Glassdoor still refused direct reads.

---

## 2. Coinbase, facts shared by both roles

### Takeaway

Coinbase is the only employer in this group that publishes its hiring process. Its March 2024 guide, still linked as "How to Interview" from the careers page in December 2026, lists six stages over about 60 days: application review (about 5% pass), a recruiter screen on mission, cultural tenets and crypto interest, a 30-minute vendor test of reasoning and culture fit (plus CodeSignal for Product, Engineering and Design roles), up to four 1:1 video interviews whose focus is shared in advance, a work trial presented to the panel (engineering gets live coding instead), and an offer review signed off by the CEO or COO. Since then, AI-run first screens have been disclosed and reported, and engineering interviews were rebuilt around AI use (March 2026). The 10 cultural tenets were unchanged on 2026-12-14.

### Cited Findings

**The published process**
- Six stages, about 60 days on average, order may vary by role (2024-03-19 post, captured 2026-07-26; [27]):
  1. Application review: only about 5% of applicants pass; verbose, generic or careless resumes are red flags, and explaining gaps or short tenures is advised.
  2. Recruiter screen: questions on your experience and the role, how the mission resonates with you, your fit with the cultural tenets, and your crypto experience or interest; the recruiter shares level and pay.
  3. Structured assessment: about 30 minutes, from an outside vendor, measuring cognitive ability (logical and spatial, verbal and math reasoning) and culture alignment, scored against internal benchmarks. Product, Engineering and Design applicants also take CodeSignal.
  4. Up to four 1:1 interviews on Google Meet, often back to back, each with a distinct focus that is shared with you in advance; managers do not decide alone.
  5. Work trial: you get a scenario, prepare a solution and a short presentation, and present to the same panel in a 30-minute call, about 10 to 15 minutes of presenting and the rest questions. Engineering roles do live coding instead.
  6. Offer review: the panel meets; an offer needs no unanimous vote but any risk raised must be addressed; the hiring manager or executive decides; the CEO (Brian Armstrong, a co-founder) or the COO reviews every offer.
- The careers page (captured 2026-12-14) still links "How to Interview" to that 2024 post, and lists Mission and Culture, Product Groups and Extraordinary Ability pages (as of 2026-12-14; [26]).
- A 2023 Coinbase post called CEO and COO approval of all hires a temporary guardrail; whether it still applies is unknown (as of 2026-12-16; [38]).

**AI in Coinbase hiring (2025 and 2026)**
- A 2025 Coinbase custody operations posting said Coinbase was testing an AI tool that runs first screening interviews for some roles, with a human recruiter reviewing the recorded or transcribed answers, and an AI note-taking pilot; it said AI would not make employment decisions (posting removed 2025-11-24; [36]).
- The Data Analytics Engineer application form required acknowledging that Coinbase may use AI tools in the application and interview process (as of 2026-12-18; [21]).
- Engineering loop rebuilt for AI (2026-07-13 post, captured 2026-11-08; [28]): AI-generated code went from 5.7% of merged code in Q1 2025 to over 50% in Q4 2025 and now roughly all of it, with humans reviewing everything. Pilot on frontend in the second half of 2025, backend in January 2026 (repo-based questions: debug, review code, reason about rollback, with AI tools), and AI signals across every engineering stage from March 2026. Its "AI Fluency" rubric has three parts: Usage, Application, and Understanding Limits (privacy, security, human judgment). Rounds: repo-based coding and debugging (live), system design with AI (early testing), leadership and behavioral (live, now with direct questions about how you use AI at work). It now runs an AI-assisted coding assessment and says, on a small sample, that those who pass it advance through onsites at a higher rate than those on the old assessment. Coinbase says it does not add rounds.
- Every Coinbase posting carries a line asking for responsible use of generative AI with human oversight (as of 2026-12-18; [21]).

**Cultural tenets** (Mission and Culture page, captured 2026-12-14; [25]). Ten, unchanged from the 2021 culture post except that the 2021 list had nine without Mission first ([38]):
- **Clear communication**: direct, succinct, active listening.
- **Efficient execution**: bias for action, the 20% of work that gives 80% of the impact.
- **Act like an owner**: full responsibility for the mission, improving things outside your job.
- **Continuous learning**: humble, candid feedback both ways, setbacks as lessons.
- **Top Talent**: each hire should raise the team average; weak performance gets a generous severance.
- **Championship team**: a winning team, not a family; intense culture; rest taken seriously; commitment earned both ways.
- **Customer focus**: easy, trusted products; obsession with quality and details.
- **Repeatable innovation**: ship ideas rather than discuss them; high tolerance for failure; 10% of resources on ambitious bets.
- **Positive energy**: optimism; co-create solutions instead of blaming.
- **Mission first**: the mission is to increase economic freedom in the world; no social or political activism unrelated to the mission at work.
- The careers page adds three themes: apolitical, remote-first but not remote-only (periodic in-person events), and a championship team where outperformance is rewarded (as of 2026-12-14; [26]).

**What Coinbase sells, and recent news**
- Products in the site menu: retail trading, Coinbase One, staking, USDC rewards, the Base App; for businesses, asset listings, Token Manager and Coinbase Business; for institutions, Prime (trading and financing, custody, staking, an onchain wallet), the Exchange and a Derivatives Exchange; for developers, payments, wallets, stablecoins, x402 and AgentKit (as of 2026-12-14; [25]).
- The postings describe Coinbase as one place to trade crypto, equities, derivatives and prediction markets, use stablecoins and connect AI agents with controls (as of 2026-12-18; [20]).
- Q3 2026 results (released 2026-10-29): revenue $1.22 billion, flat on the quarter and down 35% on the year; net income $719 million, mostly from a $715 million gain on crypto held for investment; subscription and services near half of net revenue; prediction markets above $200 million in annualized revenue, about double the prior quarter; stablecoin revenue $328 million; spot volume $135 billion (as of 2026-10-30; [29]). (Review 2026-12-23: Coinbase's own Q3 2026 earnings call transcript gives stablecoin revenue of $307 million, up 5% on the quarter, not $328 million; the card is corrected.)
- Layoffs: on 2026-05-05 Coinbase said it would cut about 14% of staff (roughly 700), citing the crypto downturn and a rebuild as a lean, AI-native company; management capped at five layers below the CEO and COO, leaders expected to stay hands-on, and hiring focused on small AI-native pods (as of 2026-05-05; [30]) [SS, several outlets agree].
- Acquisitions in 2025: Deribit, the crypto derivatives exchange, for about $2.9 billion (May 2025); Liquifi, a token-management startup (July 2025, its fourth deal of 2025); Vector.fun, a Solana trading platform (November 2025, described as its ninth deal of 2025). No 2026 acquisition was found (as of 2026-12-23; [31]) [SS].
- Coinbase's blog listed a postmortem of a 2026-07-14 disruption: about 50 minutes of degraded transfers, card transactions and onchain services across retail, institutional and developer platforms, caused by a misconfigured network component (posted 2026-07-21; seen in the blog sidebar of [27]).
- The same sidebar lists Marex accepting USDC as collateral in regulated derivatives clearing, powered by Coinbase (2026-07-15), and a post on Coinbase's Risk ML team using agentic skills with human review gates (2026-07-09) ([27]).
- Application limit: both December 2026 postings allow 3 applications in 6 months (as of 2026-12-22; [20] [22]). A 2025 Coinbase posting allowed up to four applications in any 30 days ([36]), so the rule became stricter.

**Glassdoor and Indeed statistics**
- None seen for Coinbase (Glassdoor returned 403 and no search summary gave Coinbase interview statistics).

### Inferences

- The 2024 guide's split (work trial for most roles, live coding for engineering) decides which path each Coinbase role gets; neither posting says which, so it is a fair question for the recruiter.
- Expect a question about how you use AI at work in any Coinbase behavioral round, since every posting asks for it and the engineering loop now asks it directly. A concrete answer with a human check (the Proptimal human-in-the-loop agent) fits the "Understanding Limits" idea.
- The tenets reward short, direct answers ("Clear communication"), owning outcomes beyond your job ("Act like an owner") and an explicit view on crypto and the mission; the recruiter screen asks about crypto interest, so prepare one honest sentence on why crypto (the crypto market data agent in cv.md is the only crypto work).

### Gaps

- The assessment vendor is not named by Coinbase. One 2026 candidate describes a 50-question, 15-minute reasoning test (section 3).
- Whether CEO or COO offer review continues in December 2026 is unknown.
- No Coinbase custody or Prime news from 2025 or 2026 could be checked after the search limit (for example any Vault launch).

**Review 2026-12-23.** What was wrong, and the correct facts: (1) The offer review line named the COO; the COO is now named by title only (public repository rule). (2) Stage 4: the guide says the 1:1s may be scheduled back to back where possible, not that they often are. Stage 5: the guide itself, not only a search snippet, calls the work trial the final part of most panels and asks you to present for no more than half the time (Wayback copy of the guide, https://web.archive.org/web/20260726031724/https://www.coinbase.com/en-ca/blog/how-to-interview-at-coinbase, captured 2026-07-26 and the newest capture of 2026, read 2026-12-23). (3) Not every posting carries the line on responsible generative AI: 187 of the 216 Coinbase jobs listed on Greenhouse do, while all 216 carry the limit of 3 applications within a 6-month period and the quarterly in-person line (https://boards-api.greenhouse.io/v1/boards/coinbase/jobs?content=true, read about 16:10 on 2026-12-23). (4) The 2025 posting that allowed at most four applications within any 30-day period is Job P74526, posted 2025-11-14 by the page's data and removed 2025-11-24 (https://www.builtincolorado.com/job/senior-associate-custody-product-operations/7706112, read 2026-12-23). (5) Liquifi was Coinbase's fifth deal of 2025, not its fourth (Fortune's article, as corrected, https://fortune.com/crypto/2025/07/02/coinbase-liquifi-acquisition-mergers-acquisitions-crypto-industry/, read in full 2026-12-23), and the list left out Echo, bought for $375 million in October 2025 (Fortune, https://fortune.com/2025/11/21/coinbase-buys-solana-vector-fun-acquisition-spree/, read in full 2026-12-23). (6) Layoffs, now read in full: The Block estimates about 680 people (https://www.theblock.co/news/business/2026-05-05-coinbase-cuts-staff-400023); Fortune gives just under 700 and at most five layers below the CEO, not below the CEO and COO (https://fortune.com/2026/05/05/coinbase-layoffs-14-of-employees-ai-tech-ai-job-anxiety-crypto/); both read 2026-12-23. (7) The guardrail line's source in [38] is research note 13, which quotes Coinbase's "Talent density at Coinbase" (2023-11-16, https://www.coinbase.com/blog/talent-density-at-coinbase); the voter2 file in [38] covers only the 2021 culture post. Confirmed on 2026-12-23: the six stages, about 60 days, about 5% passing review, the recruiter screen topics, the 30-minute vendor test with CodeSignal only for Product, Engineering and Design, live coding for Engineering, and the offer review ([27]); the careers page link and themes ([26]); the 10 tenets ([25]); the AI-era post's figures, rubric and rounds ([28]); the Q3 2026 figures ([29]); the blog sidebar items ([27]).

---

## 3. Coinbase, Data Analytics Engineer (tracker row 51, score 4.0, Applied 2026-12-18)

### Takeaway

No candidate report exists for this exact title or for IT's Governance and Analytics team. The nearest family is analytics engineering at Coinbase in 2026: an AI-run recruiter screen, culture and cognitive tests, a technical screen of 4 SQL and 2 Python questions (Senior level), then final rounds of technical execution, domain knowledge, data modeling (one report: designing tables that analysts and LLMs can both query) and a design presentation built as a slide deck. The posting was removed from Coinbase's Greenhouse board by 2026-12-23, so the first question is whether the role is still open.

### Cited Findings

**The posting and its status**
- Governance and Analytics team within IT. It builds the governed data layer that EE and IT leadership uses: source data loaded and modeled into tested, version-controlled Snowflake tables and exposed through BI tools so every leadership number can be traced and trusted. Duties: dbt and Airflow pipelines into Snowflake, star and snowflake schemas per business domain, tests, monitoring and documentation, data issues fixed at the source, datasets behind Hex, Looker or Tableau, Python tooling. Asks for 1+ years, SQL and Python, dbt or Airflow, a cloud warehouse, GitHub pull requests and CI/CD, written data-flow documentation and responsible AI use. Remote US with quarterly in-person sessions. Base $117,385 to $138,100 plus equity and bonus eligibility (as of 2026-12-18; [20]).
- Greenhouse job 8447396 now returns 404 (not found), while 218 Coinbase jobs are listed, the custody job among them (as of 2026-12-23; [24]).
- The posting says nothing about the interview, and none of Coinbase's postings mentions CodeSignal, HackerRank or a timed test (as of 2026-12-16; [38]).

**Interview steps, in order** (nearest role family: analytics engineering; plus the published process in section 2)

| # | Step | Format | Evidence |
|---|------|--------|----------|
| 1 | Recruiter screen, possibly run by AI first | Experience, mission, tenets, crypto interest; level and pay shared. A Senior Analytics Engineer candidate's first screen was run by AI | [27] [P, 2024]; [36] [P, 2025]; [32] [C] |
| 2 | Culture and cognitive assessments | About 30 minutes per Coinbase; a May 2026 software engineer report describes 50 reasoning questions in 15 minutes, not meant to be finished | [27] [P]; [32] [C]; [34] [C] |
| 3 | Technical screen | Senior Analytics Engineer: 4 SQL and 2 Python questions; the candidate put the Python at LeetCode easy to medium and medium. No platform named | [32] [candidate reports only] |
| 4 | Final rounds | Senior AE (IC5): Tech Execution, a Domain round and a Systems Design Presentation (about 25 minutes of slides, then about 20 minutes of questions). Manager AE: a SQL round (complex queries, tuning, practical data problems) and a Data Modeling round with a screen-share exercise | [32] [33] [candidate reports only] |
| 5 | Work trial (non-engineering path) | A scenario solved and presented to the panel in a 30-minute call | [27] [P, 2024] |
| 6 | Offer review | Panel, then hiring manager or executive decision; executive review | [27] [P, 2024] |

- Timing: Coinbase says about 60 days on average ([27]). The Senior AE candidate got a verbal offer almost three weeks after the final round (as of 2026-12-23; [32]) [candidate reports only].
- For engineering titles in 2026, a software engineer candidate (May 2026) described an automated profiling interview (personality, public speaking, handling disagreement), the timed reasoning test, one CodeSignal algorithm problem, and an AI-assisted coding round judged on prompting, checking output and choosing what to keep (as of 2026-12-03; [34]) [candidate reports only]. Whether this IT data role is treated as engineering is not known.

**What each round tests** (paraphrased; no question wording)
- SQL: complex transformations and query tuning are in the posting ([20]). The manager-level round covered writing complex queries, optimizing them and practical data problems ([33]) [candidate reports only]. Earlier local research found one Coinbase data engineer SQL round described as reconciling messy data with duplicates, and a Python round that felt hard in 35 to 40 minutes ([38], from prep sites, [S, SS]).
- Python: two questions at Senior level, easy to medium and medium ([32]) [candidate reports only]. The posting asks for Python scripting and automation, not algorithms ([20]).
- Data modeling: tables designed for performance and for analysts, and also so that LLMs can answer business questions from them; trade-offs discussed while sharing a screen ([33]) [candidate reports only].
- Design presentation: a prepared deck, not a live whiteboard ([32]) [candidate reports only].
- Likely for this seat: a star schema for an IT or employee domain (facts at a clear grain, conformed dimensions, slowly changing dimensions), dbt model layers and tests, an Airflow DAG with retries and backfills, a leadership metric traced back to its source, and documentation of an undocumented data flow [inferred from JD].

**Values and the behavioral round**
- Tenets and AI questions: see section 2. The recruiter screen asks about tenet fit ([27]); the engineering loop asks how you use AI day to day ([28]).

**Company and team**
- The team serves EE and IT leadership; EE is not spelled out in the posting (report 051 guesses employee experience) (as of 2026-12-18; [20] [21]).
- The May 2026 restructuring capped management layers and moved hiring toward AI-native pods ([30]); an internal IT data team that must make numbers traceable fits the posting's governance emphasis.

**Glassdoor and Indeed statistics**
- None seen.

**Questions to ask (each tied to a fact)**
1. The posting no longer shows on Coinbase's job board. Is the role still open, or has it moved or been filled? [24]
2. The posting says every leadership number must be traceable and tested. Which source systems and domains would I own first, and what tests or freshness checks does a number need before it reaches a leadership forum? [20]
3. Does this IT data role take the CodeSignal or AI-assisted engineering path, or the SQL screen and work trial? [27] [28]
4. Is the team preparing Snowflake models for AI agents or LLM questions, the way a Coinbase analytics modeling round described tables built for LLM use? [33]
5. With management capped at five layers and hiring in AI-native pods since May 2026, how is Governance and Analytics organized and who sets its priorities? [30]
6. Where and how often are the quarterly in-person sessions? [20]

### Inferences

- If the role is still live, the loop will probably be: AI or human recruiter screen, the reasoning and culture test, a SQL and Python screen, then three or four rounds (SQL or technical execution, data modeling, a design presentation or work trial, and a hiring manager and tenets round). This rests on two analytics engineering reports at higher levels, so the difficulty for this lower band may be lower.
- The two Python questions are the main LeetCode risk; practical Python (dictionaries, loops, pandas merges and groupby) is the safer prep, since the posting wants scripting.
- Stories that fit: [Automation] Validation automation at Stampin' Up! (tests and data quality); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (fix at the source); [Performance] Warehouse performance at Yatta Ops; [Reporting] KPI dashboards for Aden; [Community] Guiding the Aden/Hive open-source project (pull requests and CI/CD); [Agentic] Human-in-the-loop LLM agent at Proptimal (responsible AI).
- Gaps to own (report 051): no production dbt or Airflow, no Snowflake, star schemas not named in cv.md.

### Gaps

- No report for this title or team; the format for an IT-based data role is unknown.
- The posting's removal from Greenhouse could mean filled, paused or moved; nothing says which.
- What EE stands for is not stated.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) Row 4 left out a round: the Senior Analytics Engineer's final round lists Tech Execution, Domain, Foundational and a Systems Design Presentation; what Foundational covered is not reported ([32], read in full again 2026-12-23). (2) Row 4's Manager rounds are the round descriptions the candidate received before the onsite, posted as a request for advice, not a report of what was asked ([33]). (3) Both Blind posts show only a month and day, but their page data dates them 2026-07-25 (Senior, replies to 2026-09-04) and 2026-01-31 (Manager) (read 2026-12-23). Confirmed on 2026-12-23: job 8447396 still returns 404 on the Greenhouse API, and its Greenhouse job page, https://job-boards.greenhouse.io/coinbase/jobs/8447396, redirects to the board with an error flag; the board then listed 216 jobs, none titled Data Analytics Engineer (https://boards-api.greenhouse.io/v1/boards/coinbase/jobs, read about 16:10); none of the 216 postings mentions CodeSignal, HackerRank or a timed test (same API with content); coinbase.com still refuses automated reads, and the Wayback Machine has no copy of this posting.

---

## 4. Coinbase, Specialist, Custody Product Operations (tracker row 138, score 3.4, Applied 2026-12-23)

### Takeaway

There is no candidate report for Custody Product Operations. The only nearby report is one Glassdoor snippet for a Coinbase Senior Operations Associate (November 2025: about two weeks, rated difficult, no offer). So the likely loop is Coinbase's published non-engineering path: a recruiter screen (possibly AI-run first), the 30-minute reasoning and culture test, up to four 1:1 interviews with the partners the posting names, and a work trial presentation, plausibly a launch readiness plan or an asset delisting runbook [inferred from JD]. The knowledge to show is how Prime Custody and Prime Vault differ, and how a launch, migration or delisting is run with controls, decision records and client notices.

### Cited Findings

**The posting**
- The team keeps Coinbase's institutional custody products running for clients with high standards for controls and client experience. The role owns operational readiness for Vault launches (impact assessment, procedures, testing and approvals, go-live and monitoring), drives custody asset migrations, disablements and delistings with named owners, decision records, Legal and Compliance checkpoints and documented client notices, keeps entity-aware supported-asset information accurate and reconciled, and improves workflows with tracking, templates and carefully reviewed AI or automation. Partners: Product, Engineering, Prime Client Services, Account Management, Legal, Compliance and Communications. Asks for 2+ years coordinating launches or process changes across product, engineering, support and risk in financial services or tech, client-impact and procedure writing, and working knowledge of institutional digital assets, custody or asset lifecycle operations, including when to escalate. Remote US with quarterly in-person sessions. Base $95,030 to $111,800 plus equity and bonus eligibility. Posted 2026-12-11 (as of 2026-12-22; [22]).
- Still listed on Greenhouse (as of 2026-12-23; [24]).
- A 2025 posting for a Senior Associate on the same team described it as keeping Coinbase Custody's products running, with a focus on risk mitigation, controls, client experience and efficiency; duties included workflows for product operations and support teams, launch support (asset management, internal readiness, client experience), procedures and internal databases, and triage of feature requests; it asked for 5+ years and paid $130,900 to $154,000 (removed 2025-11-24; [36]).

**Interview steps, in order**
- No source covers this team. Use the published process in section 2: recruiter screen, the 30-minute assessment (no CodeSignal, since this is not a Product, Engineering or Design role), up to four 1:1 interviews, a work trial presented in a 30-minute call, and offer review (as of 2024-03-19; [27]) [P, 2024 source, still linked in December 2026].
- Who the 1:1s are with is not reported; the posting's partner list (Product, Engineering, Prime Client Services, Account Management, Legal, Compliance, Communications) is the best guess [inferred from JD].
- The one nearby report: a Senior Operations Associate (2025-11-08) said the process took about two weeks, called it difficult, had no offer and a negative experience; no stages were given in the snippet (as of 2026-12-23; [35]) [candidate reports only, SS].
- Report 138 notes no coding test is expected for this role (as of 2026-12-22; [23]).

**What each round tests**
- Recruiter screen: mission, tenets and crypto interest ([27]); for this team, expect "why custody" and what you know about institutional crypto [inferred from JD].
- Work trial: a business scenario solved and presented in 10 to 15 minutes ([27]). Plausible scenarios: a readiness plan for a Vault feature launch, a plan for delisting or migrating an asset (client notice, Legal and Compliance sign-off, cut-off times, records), or reconciling a supported-asset list across entities [inferred from JD].
- 1:1s: client-impact assessment, writing a procedure or client notice, tracking dependencies to a documented close, knowing when to stop and escalate, and AI or automation that does not weaken controls [inferred from JD].

**Custody product knowledge to have** (read as a search summary of Coinbase's Help Center, which returns 403 to direct reads; as of 2026-12-23; [37]) [P, SS]
- Prime Vault: a standalone, custody-only product; assets in cold storage; staking without moving assets out of the Vault; assets must be swept out before trading.
- Prime Custody: a full prime brokerage portfolio type that combines trading, financing and custody under one qualified custodian, so clients can trade without sweeping first; it needs an amendment to the Prime Brokerage Agreement.
- Both sit under Coinbase Custody Trust Company, a New York trust company and qualified custodian whose controls are audited under SOC 1 Type II and SOC 2 Type II.
- Prime Custody's omnibus wallet does not support staking; clients stake through a segregated Vault wallet inside the same portfolio.
- Report 138's study list adds: qualified custodian, hot and cold wallets, multi-party approval (quorum), staking, token migrations, delisting and entity-level asset support (as of 2026-12-22; [23]).

**Values and the behavioral round**
- Tenets: see section 2. "Customer focus" and "Act like an owner" map to client notices and owning a migration end to end; "Efficient execution" to templates and automation (as of 2026-12-14; [25]).
- Expect a question about how you use AI with human oversight, since the posting asks for AI or automation that keeps controls intact ([22]) [inferred from JD].

**Recent events this team would touch**
- The 2026-07-14 disruption hit institutional platforms among others, for about 50 minutes ([27], blog sidebar).
- Marex began accepting USDC as collateral in regulated clearing, powered by Coinbase (2026-07-15; [27], blog sidebar).
- Coinbase is spreading into equities, derivatives and prediction markets ([20] [29]); whether custody operations covers new asset types is not stated.

**Glassdoor and Indeed statistics**
- None seen.

**Questions to ask (each tied to a fact)**
1. Vault holds assets in cold storage and needs sweeps before trading, while Prime Custody combines trading and custody. How does readiness work differ for a Vault launch and a Prime Custody change? [37] [22]
2. For a delisting or migration, which Legal and Compliance checkpoints are fixed, and who signs the decision record? [22]
3. The posting asks for entity-aware supported-asset data. Which entities and approved sources does the team reconcile against, and how often? [22] [37]
4. After the July 14, 2026 disruption, how were institutional clients kept informed, and what changed in the runbooks? [27]
5. Which AI or automation has the team already shipped, and what review gate keeps it from weakening a control? [22]
6. Is there a work trial for this role, and what kind of scenario should I expect? [27]

### Inferences

- The work trial is the round that most likely decides this loop, since the posting is about writing procedures, client communications and decision records; a crisp 10-minute plan with owners, checkpoints, a client notice and a rollback or escalation step answers it directly.
- Stories that fit: [Leadership] Technical lead and product owner at Proptimal (specs, owners, reviews); [Finance] Excel export for a financial modeling platform (verified output, controls); [Agentic] Human-in-the-loop LLM agent at Proptimal (automation with a human gate); [Automation] Validation automation at Stampin' Up! (checks before release).
- The biggest gap (report 138) is institutional custody knowledge; the Prime Custody versus Vault facts above and the study list give an honest bridge, without claiming custody experience.

### Gaps

- No report for this team; the 1:1 interviewers and the work trial scenario are unknown.
- Whether a Vault launch is planned or already happened in 2025 or 2026 could not be checked after the search limit.
- The Help Center facts are from a search summary; the page itself refused automated reads.

**Review 2026-12-23.** Nothing in this section was found wrong. Confirmed on 2026-12-23: the job is still open on Greenhouse, first published 2026-12-11, base $95,030 to $111,800, with the limit of 3 applications within a 6-month period; the board files it under the Finance & Accounting department and the Institutional team, which supports the point that no CodeSignal applies, since that test is only for Product, Engineering and Design (https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8477722, read about 16:10). The 2025 Senior Associate posting is Job P74526, posted 2025-11-14 by the page's data and removed 2025-11-24, with the duties, 5+ years and $130,900 to $154,000 given above (https://www.builtincolorado.com/job/senior-associate-custody-product-operations/7706112, read 2026-12-23). Not re-checked: the Glassdoor snippet in [35] (Glassdoor still refused reads) and the Help Center facts in [37] (the page still refused reads on 2026-12-23).

---

## 5. Comcast (FreeWheel), Data Engineer 2, Reston, VA (tracker row 5, score 4.0, Applied about 2026-12-15)

### Takeaway

Neither Comcast nor FreeWheel publishes an interview process for experienced hires. Candidate reports, mostly old and all read as search summaries by earlier runs, describe a HackerRank online test that mixes SQL with one or two algorithm problems, then SQL, Python, PySpark and data warehousing questions, a hiring manager behavioral talk and a project walkthrough; FreeWheel software engineer reports describe LeetCode-medium problems. The team runs the data platform of Buyer Cloud, FreeWheel's demand-side platform (formerly Beeswax), whose streaming log application reads Kinesis at over 5 GB a second and was rebuilt in Scala on Spark Structured Streaming on Databricks. Comcast completed the Versant cable-network spin-off on 2026-01-02 and in June 2026 announced a plan to spin off NBCUniversal and Sky within about a year; which company FreeWheel ends up in is not stated.

### Cited Findings

**The posting and its status**
- Buyer Cloud Data Platform Engineering. Buyer Cloud is FreeWheel's demand-side platform for advertisers and buyers in programmatic trading; the platform processes billions of ad events a day, delivers real-time and batch logs to customers and offers reporting and troubleshooting products. Duties: streaming pipelines at scale, monitoring and troubleshooting, working with product managers, documentation. Qualifications: 1 to 2+ years of software engineering (the record says 2 to 5 years), Java, Scala or Python, streaming (Kinesis or Kafka, Spark or Flink), solid SQL with stored procedures and tuning, relational databases, warehousing, modeling and ETL. A second, more generic duty list names Kubernetes, Teradata, Databricks, minIO, S3 and Redshift. Must be able to work nights and weekends as needed. Virginia pay $97,222 to $145,833 (as of 2026-12-15; [39]).
- The posting lists what all Comcast employees are expected to do: follow the Operating Principles, own the customer experience, know your stuff, win as a team, take part in the Net Promoter System, drive results and growth, support inclusion, and do what is right (as of 2026-12-15; [39]).
- Workday still shows it open: posted 2026-12-14, end date 2027-01-15, 22 days left, hiring organization "Comcast (CC) of Willow Grove" (as of 2026-12-23; [41]).
- An older Comcast Data Engineer 2 listing for Chicago or Reston said on-site four days a week; that page now returns 404 (as of 2026-12-15; [40]) [unverified older listing].

**Interview steps, in order** (no published process; nearest families: FreeWheel engineering and Comcast data engineering)

| # | Step | What reports say | Evidence |
|---|------|------------------|----------|
| 1 | Online test | FreeWheel big data engineer (2017): a HackerRank test of one easy, one hard and one SQL question. FreeWheel (2018): a HackerRank challenge, then a phone interview. Comcast Lead Data Engineer (Philadelphia, January 2024 per a 2026-12-23 summary of its page; see the review below): a HackerRank coding test | [53] [candidate reports only, SS] |
| 2 | Recruiter or HR call | 2017 report: HR talk on big data background | [53] [candidate reports only, SS] |
| 3 | Hiring manager | Comcast Philadelphia: behavioral talk with the hiring manager | [53] [candidate reports only, SS] |
| 4 | Technical rounds | Comcast data engineer reports (many outside the US): SQL and Python problems, PySpark, window functions (rank, LEAD and LAG, joins), ETL and project discussion; Philadelphia added live coding, a project walkthrough and a case study. FreeWheel software engineer (2026): LeetCode-medium questions; another: 15 minutes of C++ basics, a 45-minute HackerRank-style problem and a 1-hour system design | [53] [candidate reports only, SS] |
| 5 | Final | Prep sites describe a final round including data warehousing; not verified | [54] [S, not opened] |

- Number of rounds: two to four or more after the test, sometimes with system design (as of 2026-12-15; [40] [53]) [candidate reports only, SS].
- Timing: a 2024 Comcast data engineer report on Blind said about 2 to 3 weeks and described questions on daily work plus behavioral, and said whiteboards and LeetCode were less likely (as of 2026-12-16; [53]) [candidate reports only; 2024 source].
- Comcast's careers FAQ confirms assessments and interviews exist (it offers extra assessment time as an accommodation) and says recruiters contact candidates only from @comcast.com or @cable.comcast.com addresses. Its internship section describes an application review, a video screening and a virtual interview with the hiring team; it does not describe experienced-hire steps (as of 2026-12-23; [51]).
- No FreeWheel data engineer report from 2025 or 2026 was found by the earlier runs (as of 2026-12-16; [38]).

**What each round tests** (paraphrased)
- SQL: joins, window functions, ranking, LEAD and LAG, deduplication, query tuning ([53]) [candidate reports only]; the posting adds stored procedures and database performance ([39]).
- Coding: one or two algorithm problems on HackerRank, at LeetCode easy to medium in FreeWheel software engineer reports ([53]) [candidate reports only]. Report 005 flags this as the main risk for the owner and suggests SQL first, then Python data work and PySpark, then a short set of easy and medium problems (as of 2026-12-15; [40]).
- Spark and streaming: likely questions on event time and processing time, watermarks, late and duplicate events, checkpoints, exactly-once delivery and backpressure, because the team's own system moved to exactly-once delivery most of the time [inferred from JD and [47]].
- Pipeline design: a log-delivery or reporting pipeline from Kinesis or Kafka to S3 and a warehouse, with data quality checks and replays [inferred from JD and [47]].
- Behavioral: hiring manager talk and project walkthrough ([53]) [candidate reports only].

**The team's system** (Databricks customer story, published 2024-11-27; [47]) [S, vendor case study, 2024 source; still the best public description]
- FreeWheel serves both supply and demand sides; on the demand side its programmatic buying platform was Beeswax, whose data platform runs a streaming application that reads ad events from Kinesis at over 5 GB a second, processes over 3 million events a second (over 400 TB a day), and routes output to hundreds of destinations: the S3 data lake, HTTP and Kinesis endpoints, customers' log endpoints and the data warehouse that is the single source of truth for reporting.
- The old Java application on the Kinesis Client Library had instance failures, frozen nodes and lag spikes. FreeWheel evaluated Flink, Storm and others, chose Spark Structured Streaming on Databricks, and rewrote the application in Scala. Customer log configurations moved to Delta tables in Unity Catalog and can now be queried with SQL by product managers and customer support.
- Reported results: about 7 times lower consumption latency, error incidents down from 15 to 4 over comparable six-month periods, maintenance time down from about 100 to about 8 person-hours a month, and delivery mostly exactly-once instead of at-least-once.
- FreeWheel's home page now places Buyer Cloud, described as a full-stack DSP, in its Advertiser Suite next to Curation Hub; the Publisher Suite holds the FreeWheel SSP and Streaming Hub; there are developer APIs (For Builders) and Strata (as of 2026-12-23; [42]).

**Values and the behavioral round**
- Comcast's Code of Conduct names four values: An entrepreneurial spirit; Doing the right thing and acting with integrity; Respect for each other; Giving back. The live page and the July 2026 Code edition match (verified 2026-12-16; [52]).
- The posting's "Employees at all levels" list (above) is the operating language the interviewers' company uses, including the Net Promoter System of customer feedback huddles and call-backs ([39]).
- FreeWheel's careers page speaks of a culture of creativity, ingenuity and inclusion, says FreeWheel is a division of Comcast, and links to Comcast's job site (as of 2026-12-23; [43]).
- Behavioral style: no published format; reports describe a hiring manager behavioral talk and project walkthrough ([53]) [candidate reports only].

**Company facts and news (2025 and 2026)**
- FreeWheel describes itself as the leading global technology platform for streaming advertising, "A Comcast Company", with technology, data and marketplaces for buyers and sellers across screens and channels; offices in New York, Chicago, London, Paris and elsewhere (as of 2026-12-16; [46]); the posting says nine countries ([39]). A general manager runs it (as of 2026-03-11; [45]). Corrected on 2026-12-23 (review): named by title only, under the public repository rule.
- FreeWheel news, from its own news page (as of 2026-12-23; [44]):
  - 2026-01-06: NBCUniversal, RPA, FreeWheel and Newton Research introduce agentic AI buying across linear and digital premium video.
  - 2026-01-14: a new general manager named for Strata, FreeWheel's media management software (name removed on 2026-12-23 in the review, under the public repository rule).
  - 2026-03-11: AI agent infrastructure built on FreeWheel's own MCP server plus "Intelligence" tools for deal performance, spend and inventory quality, piloted with the agency PMG ([45]).
  - 2026-04-14: a Context Engine for AI-driven contextual targeting across premium video. 2026-04-22: a new partner portal for its open platform strategy.
  - 2026-05-19 and 2026-03-18: political advertising partnerships (DSPolitical; Tunnl audiences) for the 2026 midterms.
  - 2026-07-29: series-level reporting from direct publisher data for CTV buyers. 2026-09-17: attention, quality and emotional resonance signals in CTV buying.
  - 2026-12-16: renewed as ad server for Monumental Sports Network, the Washington, DC regional sports network ([46]).
  - 2025: Experian targeting partnership (2025-08-27), Roku joins the Streaming Hub (2025-10-07), Lionsgate exclusive FAST inventory deal (2025-12-18).
- Comcast structure: the spin-off of the cable networks as Versant (USA, CNBC, MSNBC, E!, Syfy, Oxygen, Golf Channel and digital assets such as Fandango and Rotten Tomatoes) was completed 2026-01-02; FreeWheel is not among Versant's assets (as of 2026-12-23; [49]).
- On 2026-06-29 Comcast announced a plan to spin off NBCUniversal (with Sky) as a separate public company in about one year. Comcast would keep broadband, wireless, business services and its technology platforms; co-CEO Mike Cavanagh would lead NBCUniversal and a former Comcast CFO would become Comcast's CEO after completion, with Chairman and co-CEO Brian Roberts involved in both. The release does not say which company FreeWheel joins (as of 2026-06-29; [48] [49]).
- Layoffs: WARN notices covered nearly 1,000 Comcast jobs (Philadelphia 634, Washington 159, New Jersey 119, California 82), mostly ending 2026-12-31; Comcast cited an organizational redesign and planned a fourth-quarter restructuring charge above $1 billion. FreeWheel, advertising and Virginia were not named (as of 2026-11-02; [50]).
- Comcast 2025: revenue $123.7 billion and about 179,000 employees (as of 2026-12-23; [49]; the employee count also in [50]).

**Glassdoor and Indeed statistics**
- Not seen in this run. An earlier run's search snippet gave FreeWheel software engineer interviews a Glassdoor difficulty of 2.8 of 5 (as of 2026-12-16; [53] via [38] note 13) [SS, not seen on the page].

**Questions to ask (each tied to a fact)**
1. The Databricks story says the log application was rewritten in Scala. Is new pipeline work in Scala, PySpark or both? [47]
2. The posting names Databricks and also Teradata and minIO. Which platforms does the Buyer Cloud data team use day to day? [39] [40]
3. Delivery became exactly-once most of the time. Where does it still fall back to at-least-once, and how do customers deal with duplicates in their logs? [47]
4. FreeWheel launched an MCP server and Intelligence tools in March 2026. Does the Buyer Cloud data platform feed those, and what new data products are planned? [45]
5. Comcast plans to spin off NBCUniversal in about a year. Which company will FreeWheel be part of, and does it change the team's plans? [48]
6. What does "nights and weekends as necessary" mean in practice: an on-call rotation, how often, and is it paid? [39]
7. How many days a week is the team in the Reston office? [40]
8. What does the technical assessment involve, and on which platform? [53]

### Inferences

- The online test is the hardest part for the owner: expect at least one algorithm problem next to SQL, based on FreeWheel reports. The later rounds lean on SQL, Spark and pipeline design, which match the owner's batch ETL work; streaming vocabulary is the gap to close (report 005).
- Because FreeWheel's posting uses Comcast's employee expectations list and is hired through a Comcast Cable entity, FreeWheel probably sits on the Comcast (connectivity and technology) side rather than NBCUniversal, but no source says so; ask.
- Stories that fit: [Automation] Validation automation at Stampin' Up! (Spark ETL and data quality checks); [Performance] Warehouse performance at Yatta Ops (SQL tuning); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (silent data loss, which the streaming system's "missing output records" metric also tracks); [Capacity] Platform capacity at Volvo Cars (Kubernetes, availability, monitoring).

### Gaps

- No FreeWheel data engineer report from 2025 or 2026; whether HackerRank is still used for this team is unconfirmed.
- No new candidate-report search was possible in this run (search limit); all candidate reports here were read by earlier runs as search summaries.
- Where FreeWheel lands after the NBCUniversal spin-off is not stated in the release.
- On-site days in Reston are unconfirmed.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) Three executives were named who are not a CEO or a founder (FreeWheel's general manager, Strata's general manager, and Comcast's future CEO, now a strategic advisor); they are now named by title only (public repository rule). (2) The Philadelphia HackerRank-first loop is dated in two ways: a summary of the Comcast Lead Data Engineer page gives Philadelphia, January 2024, 4 weeks (https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm), while another summary gives the same steps for a Comcast data scientist, November 2020 (https://www.glassdoor.com/Interview/Comcast-Data-Scientist-Interview-Questions-EI_IE1280.0,7_KO8,22.htm); both seen only as search summaries on 2026-12-23. (3) No source found on 2026-12-23 rates a Comcast data engineer HackerRank test easy to medium or medium to hard; the 30 to 60 minute item is a Chennai written first round with one LeetCode easy to medium problem, role not shown (search summaries of Comcast reviews such as https://www.glassdoor.co.in/Interview/Comcast-Interview-E1280-RVW74088056.htm, 2026-12-23). (4) Confirmed: the Workday job is open, posted 2026-12-14, end date 2027-01-15, Virginia Pay Range $97,222.00 to $145,833.00, no workplace type given (Workday job API, https://comcast.wd115.myworkdayjobs.com/wday/cxs/comcast/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1, read 2026-12-23); the Blind thread is dated 2024-02-26 and its 2 to 3 weeks is in a reply dated 2024-03-05; the Databricks story's numbers and the news dates match their pages (read 2026-12-23).

---

## 6. Confiant, Support Engineer (III or IV) (tracker row 73, score 3.7, Applied 2026-12-22)

### Takeaway

Confiant publishes no interview process and no named list of values, and Glassdoor has only three Confiant interview reports (2023 to 2025, engineering-side roles, all negative in tone, read as search summaries); none is for support. So the loop must be inferred from the posting: a recruiter screen, a hiring manager talk with Customer Operations, practical tests that match the job (reproduce a malicious redirect from ad markup with DevTools and a HAR file, judge a flagged creative, explain a root cause to a non-technical publisher), and a product demo or whiteboard, which the posting asks for [inferred from JD]. The company news that matters is its own security research: the Discover-Tech surveillance takedown with Citizen Lab (published December 2026) and the SourTrade malware campaign (July 2026).

### Cited Findings

**The posting and its status**
- Customer Operations, Technical Escalations team. The front line when a malicious or disruptive ad reaches a publisher or platform partner: triage live incidents (forced redirects, scareware, malware, scam and prohibited creatives), review flagged creatives and apply or refine blocking rules, settle false-positive and false-negative disputes, reproduce problems with ad traces, network and DevTools analysis and device, geo and environment testing, trace redirect chains through ad markup, verify and enable integrations (display, video, in-app; wrappers, Prebid, APS, APIs), investigate impression and monitoring discrepancies, serve as the technical go-to for customer teams, and feed findings to Product and Security (as of 2026-12-22; [55]).
- Asks for 3+ years in support engineering, technical support or trust and safety or security operations, ad operations or ad tech experience, reading and debugging JavaScript and ad markup, Chrome DevTools and HAR analysis, a high-volume queue, clear incident communication, and the ability to demonstrate and whiteboard Confiant's products. Nice to have: Google Ad Manager, Python and PHP, the SSP and DSP supply chain, Prebid.js, VAST and in-app SDK debugging, debugging with Claude, regular expressions, basic SQL, and security concepts such as cloaking and phishing (as of 2026-12-22; [55]).
- Fully remote, own time zone with occasional on-call. Pay: Support Engineer III $85,000 to $160,000; IV $100,000 to $180,000 (as of 2026-12-22; [55]). Corrected on 2026-12-23 (review): this line also said optional monthly gatherings in New York City; the posting text does not say that (see the review below).
- AI in hiring: Confiant may use AI and ML tools to help screen applications against the job's criteria; humans review and the tools do not make decisions; a New York City notice gives residents 10 business days to decide whether to proceed (as of 2026-12-22; [55]).
- The posting says Confiant cannot answer messages or emailed resumes because of high volume (as of 2026-12-22; [55]).
- On 2026-12-23 this was the only job on Confiant's Ashby board, published 2026-12-21, department Customer Operations, team Technical Escalations (as of 2026-12-23; [57]).

**Interview steps, in order**
- No published process and no support report. Earlier local research also found 0 Confiant support reports, only engineering ones (as of 2026-12-23; [19]).
- Glassdoor (3 reports, search summaries): a Detection Engineer (October 2023) described being ignored and treated without respect during the process; a Jr Engineer (May 2024) said the process took six months; a report from May 2025 (role not shown) said about four weeks. All three were rated negative experiences (as of 2026-12-23; [64]) [candidate reports only, SS].
- Likely steps for this seat: recruiter screen; hiring manager from Customer Operations; a practical exercise (live or take-home) on reproducing a malvertising redirect or analyzing a HAR file and ad markup; a written customer or incident update; a product demo or whiteboard; possibly a talk with the Security team, since the posting names it as the escalation partner [inferred from JD].

**What each round tests** (no reported questions exist; all [inferred from JD])
- Investigation: reproduce a forced redirect a publisher reports (device, browser, geo, network trace, ad markup); find the creative and the demand path; explain cloaking.
- Ad tech basics: how a header-bidding auction works (Prebid wrapper, SSP, DSP, ad server such as Google Ad Manager), where Confiant's script sits, VAST for video.
- Judgment: a blocking decision on a flagged creative, a false-positive dispute with a platform, consistency of rules.
- Communication: a calm update to a publisher during a live incident; a root cause explained without jargon.
- Data: an impression discrepancy between Confiant's monitoring and an ad server report; a regular expression for a blocklist; basic SQL.
- Tools: Chrome DevTools, HAR waterfalls, and debugging with an AI assistant such as Claude.

**Values and the behavioral round**
- No named values list was found on Confiant's site (the careers page needs JavaScript and showed no text) (as of 2026-12-23; [58]).
- The About page invites people who think in systems and work from evidence, and says Confiant protects people by serving businesses (as of 2026-12-23; [58]).
- Traits the posting asks for: calm judgment during escalations, a customer-first mindset, organization, attention to detail, accountability, transparency, an investigative mindset and entrepreneurial spirit, and passion for web technology and malvertising trends (as of 2026-12-22; [55]).
- Behavioral style: not reported.

**Company facts and news (2025 and 2026)**
- What it sells: cybersecurity infrastructure for the ad economy, for publishers and platforms (SSPs and DSPs). It blocks harmful ads before they render and lets an eligible ad take the slot through automatic re-auction, classifies ads by brand and category, offers creative search, incident reports and quality controls, and connects the ad, landing page and demand path to trace risk to its source. For SSPs it offers in-auction or asynchronous verification and publisher-specific rules; for DSPs, creative checks before the bidstream. Coverage spans display, native and video. Pricing is not per scan (as of 2026-12-23; [59]).
- A platform customer quoted on that page says most of its cases are now requests to adjust ad quality filters for publishers, with almost no malware reports, which hints at what many tickets look like (as of 2026-12-23; [59]).
- Leadership: co-founder and CEO Louis-David (LD) Mangin; co-founder and CTO Jerome Dangu. The site says more than 1,000 brands trust Confiant. Case studies name Complex, Equativ and Insider Inc. (as of 2026-12-23; [58] [59]).
- News from Confiant's own feed (as of 2026-12-23; [60]):
  - 2026-12-11: the CTO's article on Discover-Tech: Confiant and Citizen Lab found Al Jazeera editorial staff targeted with ads meant to install Candiru spyware, which Confiant calls the first documented case of the full chain from ad to on-device malware. After a coordinated shutdown, the operators reappeared as a new entity with new domains and two DSPs onboarded, then went dark about a week later. IAB Europe suspended the firm only for technical violations based on a Confiant audit, and approved the new entity the same day before terminating both. Confiant asks for vendor vetting in the industry's consent framework, and for DSPs to adopt buyers.json and the DemandChain object ([61]).
  - The briefing page says the unusual ad was found in April, blocking began for clients, and four months later Confiant led the takedown; it describes the firm selling ad-based tracking to surveillance and spyware vendors since 2020 (undated; [62]).
  - 2026-07-28: SourTrade, a persistent malvertising operation impersonating crypto and trading brands (TradingView, Solana, Luno) that delivers the parts and instructions to assemble malware in the browser, so every file differs and hash-based detection fails; it uses cloaking to show analysts different content ([63]).
  - Other 2026 posts: scam operations built to rebuild (2026-09-11), uncertainty as an ad management problem (2026-08-18), the industry's verification steps after Google's expanded verification and Ofcom's proposed scam ad rules (2026-07-16), "the rubber-stamp ad economy" (2026-06-05), and a piece on Ogury's ad quality (2026-05-12) ([60]).
  - 2025: protection against expanding ads (2025-07-10), a partnership with AdPushup (2025-10-01), the cost of a bad ad for ad ops teams (2025-10-15), a holiday scam warning (2025-11-24), and a Magnite piece on trust (2025-12-04) ([60]).
- Funding, headcount and revenue: not found in this run.

**Glassdoor and Indeed statistics**
- None seen. The three Glassdoor snippets were all negative experiences, but no page statistics were visible (as of 2026-12-23; [64]) [SS].

**Questions to ask (each tied to a fact)**
1. During the Discover-Tech case, how did Technical Escalations work with Security Research and with affected publishers? [61] [62]
2. SourTrade cloaks and assembles its payload in the browser. How does the team reproduce a cloaked redirect a publisher reports: devices, geos, VPNs, emulators? [63]
3. A platform customer says most cases are now ad quality filter changes. What does the queue look like today by ticket type, and what are the response targets? [59] [55]
4. How are blocking decisions and false-positive disputes kept consistent across analysts and platforms? [55]
5. The posting lists debugging with Claude as a plus. How does the team use AI in investigations, and what are the rules for customer data and creatives? [55]
6. How often is on-call, and what separates Support Engineer III from IV in scope? [55]

### Inferences

- With no reports, the safest preparation is the posting's own task list: one written walkthrough of a redirect investigation (markup, network waterfall, redirect chain, root cause, customer update) covers investigation, tools and communication at once.
- The negative Glassdoor reports suggest slow or uneven communication from Confiant; following up politely after a week or two of silence is reasonable [candidate reports only].
- Stories that fit: [Standards] Normalized CVE database at CrowdStrike (security data); [Efficiency] Support processing time at Volvo Cars (support automation); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (root cause explained plainly); [Agentic] Human-in-the-loop LLM agent at Proptimal (AI with checks, matching "debugging with Claude").
- Gaps to own (report 073): no ad tech or ad operations work, and DevTools and HAR analysis are not in cv.md.

### Gaps

- No support report and no published process; every step above is inferred.
- No values list, funding, size or customer count beyond the site's 1,000+ brands claim.
- No new search for Confiant candidate reports was possible after the search limit.

**Review 2026-12-23.** What was wrong, and the correct facts: (1) "Optional monthly gatherings in New York City" is not in the posting text; the only New York items are the company address (106 West 32nd Street) and the notice for New York City residents (Ashby posting API with compensation, https://api.ashbyhq.com/posting-api/job-board/confiant?includeCompensation=true, read 2026-12-23). The line seems to come from the saved posting's summary header. (2) Confirmed from the same API: the job is still listed, remote, published 2026-12-21, with two pay tiers, Support Engineer III $85K to $160K and Support Engineer IV $100K to $180K. (3) The case study names are right, but they come from the case studies page, which lists 13 items including Complex Media, Equativ, Insider Inc., Gannett, Freestar, Raptive and Fandom (https://www.confiant.com/case-studies, read 2026-12-23). (4) The AdPushup partnership (2025-10-01) is older than the 10 items in Confiant's feed and was not re-checked; the 2026 items match the feed (https://www.confiant.com/news/rss.xml, read 2026-12-23). (5) The three Glassdoor reports could not be re-read; Glassdoor refused direct reads, and no Mandarin source exists (1point3acres returned 404 on 2026-12-23).

---

## 7. Candidate reports counted, by employer and platform

"Read" means I or an earlier run opened the report itself. "Snippet" means only a search-engine summary was seen. Earlier-run items are marked.

| Employer | Platform | Reports | How read | Roles and dates | From 2025 or 2026 |
|----------|----------|---------|----------|-----------------|-------------------|
| CircleCI | Glassdoor | 2 | Snippet | Support Engineer, about 2019 to 2021 | 0 |
| CircleCI | Glassdoor | 2 | Snippet | DevOps Customer Engineer, late 2020 and January 2021 | 0 |
| CircleCI | Glassdoor | 3 | Snippet | Solutions Engineer, about 2019 to late 2021 | 0 |
| CircleCI | Glassdoor | 4 | Snippet | Senior Software Engineer, Software Engineer, Product Manager, Senior Product Manager, all 2025 | 4 |
| CircleCI | Personal blog | 1 | Read | Support engineer, 2023 | 0 |
| CircleCI | Blind, Reddit, LeetCode, Indeed | 0 | | none found | 0 |
| **CircleCI total** | | **12** | 1 read, 11 snippets | 0 for this role after 2021 | **4** |
| Coinbase | Blind | 2 | Read | Senior Analytics Engineer (Jul 25, year not shown, recorded 2026 by an earlier run); Manager, Analytics Engineering (Jan 31, year not shown, recorded 2026) | 2 |
| Coinbase | prachub | 1 | Read | Software Engineer, May 2026 | 1 |
| Coinbase | Glassdoor | 1 | Snippet | Senior Operations Associate, 2025-11-08 | 1 |
| Coinbase | Prep-site retellings | 2 | Earlier run, snippets | A data engineer (SQL reconciliation, hard Python); an April 2026 engineering candidate (AI-assisted debugging round) | 1 or 2 |
| **Coinbase total** | | **6** | 3 read, 3 snippets | 0 for either exact role | **5 or 6** |
| Comcast and FreeWheel | Glassdoor | 4 | Earlier runs, snippets | FreeWheel big data engineer 2017; FreeWheel 2018; FreeWheel software engineer 2026; another FreeWheel software engineer (undated) | 1 |
| Comcast and FreeWheel | Glassdoor | 2 | Earlier runs, snippets | Comcast data engineer pages (Philadelphia, dated 2024 or 2025; a page of mostly non-US reports) | 0 or 1 |
| Comcast and FreeWheel | Blind | 1 | Earlier run, read | Comcast data engineer, 2024 | 0 |
| **Comcast total** | | **7** | 1 read, 6 snippets | 0 for FreeWheel data engineer after 2018 | **1 or 2** |
| Confiant | Glassdoor | 3 | Snippet | Detection Engineer October 2023; Jr Engineer May 2024; role not shown May 2025 | 1 |
| **Confiant total** | | **3** | 3 snippets | 0 for support | **1** |

Employer and other pages used: CircleCI 8 employer pages or postings (plus 2 pricing pages seen only as search summaries) and 5 news, vendor or tracker items; Coinbase 8 employer pages or postings (4 read through Wayback copies, 1 only as a search summary) and 5 news items (4 as search summaries); Comcast and FreeWheel 10 employer pages or postings and 3 news or reference items; Confiant 8 employer pages or postings. Evidence strength: Coinbase medium (published process plus 2026 reports for nearby roles); CircleCI weak to medium (2023 engineer guide plus old reports); Comcast and FreeWheel weak (old reports, read as snippets, by earlier runs); Confiant weak (no support reports, no process).

---

## 8. Sources

Read dates are 2026-12-23 unless stated. Local files are paths in this repository.

**CircleCI**
1. CircleCI Support Engineer job description, saved copy `career-data/jds/022-2026-12-17_circleci_support-engineer.md` (saved 2026-12-17). Posting: https://job-boards.greenhouse.io/circleci/jobs/8950379002 [P]
2. Evaluation report 022, `career-data/reports/022-circleci-2026-12-17.md` (2026-12-17). Its news sources, not re-opened here because of a rate limit: PR Newswire, 2026 State of Software Delivery, https://www.prnewswire.com/news-releases/circleci-publishes-2026-state-of-software-delivery-302691131.html (February 2026); IT Brief, Smarter Testing, https://itbrief.com.au/story/circleci-adds-smarter-testing-to-cut-ai-coding-costs (November 2026).
3. CircleCI careers page, https://circleci.com/careers/ (read 2026-12-23) [P]
4. CircleCI blog, How we interview engineers at CircleCI, https://circleci.com/blog/how-we-interview-engineers-at-circleci/ (last updated 2023-08-10) [P]
5. CircleCI about page, https://circleci.com/about.md (page metadata updated 2026-12-22) [P]
6. CircleCI blog, Introducing Chunk, https://circleci.com/blog/introducing-chunk (2025-09-23) [P]
7. CircleCI docs, Chunk setup and overview, https://circleci.com/docs/guides/toolkit/chunk-setup-and-overview/ (read 2026-12-23) [P]
8. InfoQ, CircleCI Chunk Sidecars, https://www.infoq.com/news/2026/06/circleci-chunk-sidecars/ (2026-06-19) [N]
9. Kapa.ai customer page, CircleCI, https://www.kapa.ai/customer-examples/circleci (2026-12-21) [S, vendor claims]
10. Greenhouse job board API, CircleCI, https://boards-api.greenhouse.io/v1/boards/circleci/jobs and https://boards-api.greenhouse.io/v1/boards/circleci/jobs/8950379002 (read 2026-12-23) [P]
11. CircleCI community forum, Beta test for automated ticket responses using Kapa, https://discuss.circleci.com/t/beta-test-for-automated-ticket-responses-using-kapa/52718 (2025-02-21) [P]
12. CircleCI pricing, search summaries (2026-12-23): forum post https://discuss.circleci.com/t/changes-to-unregistered-user-billing-on-committed-plans/54446 (date not shown); support article https://support.circleci.com/hc/en-us/articles/44220333228827-Free-Tier-User-Seat-Limits; third-party tracker https://costbench.com/changelog/circleci-price-decrease-2026-01/ [SS]
13. CircleCI layoff history, search summaries (2026-12-23): Blind thread https://www.teamblind.com/post/circleci-lays-off-17-staff-hzbzc1k4 (December 2022); tracker https://6figr.com/layoffs/circleci (January 2024); Glassdoor employee reviews https://www.glassdoor.com/Reviews/CircleCI-layoff-Reviews-EI_IE919755.0,8_KH9,15.htm (one review April 2026) [SS]
14. Glassdoor, CircleCI Support Engineer interview questions, https://static.glassdoor.co.uk/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm (search summary 2026-12-23; reviews about 2019 to 2021) [C, SS]
15. Glassdoor, CircleCI DevOps Customer Engineer interview questions, https://www.glassdoor.co.nz/Interview/CircleCI-DevOps-Customer-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,33.htm (search summary 2026-12-23; late 2020 and January 2021) [C, SS]
16. Glassdoor, CircleCI Solutions Engineer interview questions, https://www.glassdoor.com/Interview/CircleCI-Solutions-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,27.htm (search summary 2026-12-23; about 2019 and late 2021) [C, SS]
17. Glassdoor, CircleCI interview reviews for other roles in 2025, seen in one search summary (2026-12-23); review addresses returned include https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW97473184.htm, https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW99095802.htm, https://www.glassdoor.co.in/Interview/CircleCI-Interview-E919755-RVW100051317.htm and https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW96834683.htm (the summary did not say which address is which role) [C, SS]
18. Personal blog of a CircleCI support engineer, Reflections from software engineering to technical support, on write.as (2023-10-19) [C]. Address removed on 2026-12-23 (review): it held the engineer's handle, and this public repository names no staff below the CEO and the founders.
19. Local research: `research/29-support-interview-experiences-2026-12-22.md` and `research_notes/Support infra prep verification/web-api.md` (2026-12-22 to 2026-12-23) [local]

**Coinbase**
20. Coinbase Data Analytics Engineer job description, saved copy `career-data/jds/051-2026-12-18_coinbase_data-analytics-engineer.md` (saved 2026-12-18). Posting: https://www.coinbase.com/careers/positions/8447396?gh_jid=8447396 [P]
21. Evaluation report 051, `career-data/reports/051-coinbase-dae-2026-12-18.md` (2026-12-18; includes the application form's AI acknowledgment) [local]
22. Coinbase Specialist, Custody Product Operations job description, saved copy `career-data/jds/138-2026-12-22_coinbase_specialist-custody-product-operations.md` (fetched 2026-12-22). Posting: https://www.coinbase.com/careers/positions/8477722?gh_jid=8477722 [P]
23. Evaluation report 138, `career-data/reports/138-coinbase-custody-ops-2026-12-22.md` (2026-12-22) [local]
24. Greenhouse job board API, Coinbase: https://boards-api.greenhouse.io/v1/boards/coinbase/jobs (218 jobs listed, the custody job among them), https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8447396 (HTTP 404) and https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8477722 (open) (read 2026-12-23) [P]
25. Coinbase Mission and Culture page, https://www.coinbase.com/mission, read through the Wayback copy https://web.archive.org/web/20261214030122/https://www.coinbase.com/en-ca/mission (captured 2026-12-14; the live site returns 403) [P]
26. Coinbase careers page, https://www.coinbase.com/careers, Wayback copy https://web.archive.org/web/20261214131919/https://www.coinbase.com/en-ca/careers (captured 2026-12-14) [P]
27. Coinbase blog, How to interview at Coinbase, https://www.coinbase.com/blog/how-to-interview-at-coinbase (2024-03-19), Wayback copy https://web.archive.org/web/20260726031724/https://www.coinbase.com/en-ca/blog/how-to-interview-at-coinbase (captured 2026-07-26). Its sidebar lists later posts used above: incident postmortem for 2026-07-14 (posted 2026-07-21), Marex and USDC collateral (2026-07-15), Risk ML agentic skills (2026-07-09) [P]
28. Coinbase blog, Interviewing Engineers in the AI Era: Lessons from a Year of Rebuilding, https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding (2026-07-13), Wayback copy https://web.archive.org/web/20261108043727/https://www.coinbase.com/en-ca/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding (captured 2026-11-08) [P]
29. The Block, Coinbase Q3 net income jumps 66% as prediction markets gain traction, https://theblock.co/news/business/2026-10-30-coinbase-q3-net-income-jumps-432189 (2026-10-30) [N]
30. The Block, Coinbase cuts 14% of staff as it navigates downturn, shifts to AI-native operations, https://www.theblock.co/news/business/2026-05-05-coinbase-cuts-staff-400023 (2026-05-05; search summary, consistent with Fortune https://fortune.com/2026/05/05/coinbase-layoffs-14-of-employees-ai-tech-ai-job-anxiety-crypto/ and SiliconANGLE https://siliconangle.com/2026/05/05/coinbase-cuts-staff-14-citing-crypto-market-downturn-ai-adoption/) [N, SS]
31. Coinbase 2025 acquisitions, search summaries (2026-12-23): The Block on Deribit, https://www.theblock.co/news/business/2025-05-08-coinbase-agrees-to-acquire-crypto-derivatives-exchange-deribit-in-record-2-9-billion-deal-353657 (2025-05-08); Fortune on Liquifi, https://fortune.com/crypto/2025/07/02/coinbase-liquifi-acquisition-mergers-acquisitions-crypto-industry/ (2025-07-02); Fortune on Vector.fun, https://fortune.com/2025/11/21/coinbase-buys-solana-vector-fun-acquisition-spree/ (2025-11-21) [N, SS]
32. Blind, Coinbase final interviews for a Senior Analytics Engineer role, https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5 (dated Jul 25, year not shown; an earlier run recorded 2026-07-25) [C]
33. Blind, onsite interviews for Coinbase Manager, Analytics Engineering, https://www.teamblind.com/post/need-guidance-on-onsite-interviews-for-coinbase-manager-analytics-engineering-role-c81n6bf2 (dated Jan 31, year not shown; an earlier run recorded January 2026) [C]
34. prachub, Coinbase Software Engineer interview with CodeSignal and an AI coding round, https://prachub.com/interview-experiences/coinbase-software-engineer-interview-with-codesignal-and-an-ai-coding-round-30211 (interview May 2026, published 2026-12-03) [C]
35. Glassdoor, Coinbase Senior Operations Associate interview, https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW101157534.htm (2025-11-08; search summary) [C, SS]
36. Built In Colorado copy of Coinbase's Senior Associate, Custody Product Operations posting, https://www.builtincolorado.com/job/senior-associate-custody-product-operations/7706112 (removed 2025-11-24) [S, copy of an employer posting]
37. Coinbase Help Center, Prime Custody introduction, https://help.coinbase.com/en/prime/prime-custody/introduction (search summary; the page returns 403) [P, SS]
38. Local research on Coinbase and Comcast: `research/13-data-ai-engineer-hiring.md` (2026-12-16); `research/32-bi-analytics-engineer-interviews-2026-12-22.md` with `research_notes/bi-ae-interviews-2026-12-22/accounts.tsv`; `research_notes/Data and AI interview verification/coverage-ae-de.md` (2026-12-23; it cites algo.monster https://algo.monster/ai-coding-interview/coinbase, DataInterview https://www.datainterview.com/blog/coinbase-data-engineer-interview and Interview Query https://www.interviewquery.com/interview-guides/coinbase-data-engineer); `research_notes/Employer values verification C/voter2-coinbase-blog-tenets.md` (2026-12-16) [local]

**Comcast and FreeWheel**
39. FreeWheel Data Engineer 2 job description, saved copy `career-data/jds/005-2026-12-15_comcast_data-engineer-2-reston-va-freewheel_180741dd3bcc388d.md` (retrieved 2026-12-15) [P]
40. Evaluation report 005, `career-data/reports/005-comcast-2026-12-15.md` (2026-12-15) [local]
41. Comcast Workday job record R450338, https://comcast.wd115.myworkdayjobs.com/Comcast_Careers/job/VA---Reston-11951-Freedom-Dr-Ste-900/Data-Engineer-2---Reston--VA---Freewheel_R450338-1 (public JSON record read 2026-12-23) [P]
42. FreeWheel home page, https://www.freewheel.com/ (read 2026-12-23) [P]
43. FreeWheel careers page, https://www.freewheel.com/careers (read 2026-12-23) [P]
44. FreeWheel news page, https://www.freewheel.com/news (read 2026-12-23; page 1 of 8) [P]
45. FreeWheel release, AI agent infrastructure and PMG pilot, https://www.freewheel.com/news/freewheel-launches-ai-agent-infrastructure-to-transform-how-premium-video-advertising-is-bought-and-sold-pilots-with-pmg (2026-03-11) [P]
46. FreeWheel release, Monumental Sports Network renewal, https://www.freewheel.com/news/freewheel-renews-agreement-with-monumental-sports-network (2026-12-16) [P]
47. Databricks customer story, FreeWheel and Spark Structured Streaming, https://www.databricks.com/customers/freewheel/spark-structured-streaming (published 2024-11-27) [S]
48. Comcast press release, Comcast announces plans to separate media and technology businesses into two leading public companies, https://corporate.comcast.com/press/releases/comcast-announces-plans-to-separate-media-and-technology-businesses-into-two-leading-public-companies (2026-06-29; text read from the page source) [P]
49. Wikipedia, Comcast, https://en.wikipedia.org/wiki/Comcast (read 2026-12-23; used for the Versant completion date, the date of source 48 and 2025 figures) [S]
50. Light Reading, Comcast state-level layoff warnings start to roll in, https://lightreading.com/cable-technology/comcast-state-level-layoff-warnings-start-to-roll-in (2026-11-02) [N]
51. Comcast careers FAQ, https://jobs.comcast.com/faqs (read 2026-12-23) [P]
52. Comcast Code of Conduct, Who we are, https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are, and the Code edition updated July 2026, https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/07/26_673-Code-of-Conduct.pdf (verified 2026-12-16 in `research_notes/Employer values verification C/`) [P]
53. FreeWheel and Comcast candidate reports, read as search summaries by earlier runs (2026-12-15 to 2026-12-23) and listed in report 005, note 13 and coverage-ae-de: Glassdoor FreeWheel https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW27651592.htm, https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW93742312.htm and https://www.glassdoor.ca/Interview/FreeWheel-Interview-E313920-RVW16200835.htm; Glassdoor Comcast Data Engineer https://www.glassdoor.ie/Interview/Comcast-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,21.htm; Glassdoor Comcast Lead Data Engineer https://www.glassdoor.co.uk/Interview/Comcast-Lead-Data-Engineer-Interview-Questions-EI_IE1280.0,7_KO8,26.htm; Blind Comcast data engineer https://www.teamblind.com/post/data-engineer-interview-7zewioyv (2024) [C, SS]
54. Prep guides named in report 005, not opened (HTTP 429 or paywalled): Interview Query, https://www.interviewquery.com/interview-guides/freewheel-data-engineer (2025); Dataford, https://dataford.io/interview-guides/freewheel/data-engineer (2026) [S]

**Confiant**
55. Confiant Support Engineer job description, saved copy `career-data/jds/073-2026-12-22_confiant_support-engineer.md` (fetched 2026-12-22). Posting: https://jobs.ashbyhq.com/confiant/7f99ae2e-4e1f-4fa8-b3fe-20a125f70b6b [P]
56. Evaluation report 073, `career-data/reports/073-confiant-2026-12-22.md` (2026-12-22) [local]
57. Ashby job board API, Confiant, https://api.ashbyhq.com/posting-api/job-board/confiant (read 2026-12-23) [P]
58. Confiant About us, https://www.confiant.com/about-us (read 2026-12-23) [P]
59. Confiant customers page, https://www.confiant.com/customers (read 2026-12-23) [P]
60. Confiant news page and RSS feed, https://www.confiant.com/news and https://www.confiant.com/news/rss.xml (read 2026-12-23) [P]
61. Confiant, After Discover-Tech, an Existential Crisis for Online Advertising, https://www.confiant.com/news/an-existential-crisis-for-online-advertising (2026-12-11) [P]
62. Confiant, Not business as usual (Discover-Tech briefing), https://www.confiant.com/not-business-as-usual (undated; read 2026-12-23) [P]
63. Confiant, Understanding SourTrade, https://www.confiant.com/news/understanding-sourtrade (2026-07-28) [P]
64. Glassdoor, Confiant interview reviews (Detection Engineer October 2023, Jr Engineer May 2024, role not shown May 2025), search summary 2026-12-23; addresses returned: https://www.glassdoor.com/Interview/Confiant-Interview-E2287138-RVW78850799.htm, https://www.glassdoor.co.uk/Interview/Confiant-Interview-E2287138-RVW80592379.htm, https://www.glassdoor.com/Interview/Confiant-Interview-E2287138-RVW87805023.htm and https://www.glassdoor.ca/Interview/Confiant-Interview-E2287138-RVW97659092.htm (the summary did not say which address is which role) [C, SS]
