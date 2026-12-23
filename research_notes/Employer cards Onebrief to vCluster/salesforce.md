# Salesforce, Forward Deployed Engineer (FDE) (Mid/Senior Level): research notes for the interview card

- **Tracker:** #17, score 4.2/5, status Applied (applied 2026-12-17 through Workday, per `career-data/data/applications.md` row 17). One of the 3 Salesforce applications the posting allows in 12 months.
- **Report:** `career-data/reports/017-salesforce-2026-12-16.md`. **Legitimacy:** High Confidence (report 017, section G).
- **Posting:** https://salesforce.wd12.myworkdayjobs.com/en-US/External_Career_Site/job/California---San-Francisco/Forward-Deployed-Engineer--All-Levels-_JR349466 (requisition JR349466, Workday start date 2026-11-02, end date 2027-03-31). Not re-read on 2026-12-23: Workday answers scripted reads with HTTP 429 (report 017).
- **Card file:** `career-data/interview-prep/salesforce-forward-deployed-engineer.md`. **Researched:** 2026-12-23.
- **Research limits:** Glassdoor pages returned HTTP 403 in this round, so Glassdoor facts here come from search-result summaries. The session's shared web search budget ran out before 1point3acres could be searched. See Coverage. (Review, 2026-12-23: the Glassdoor FDE pages were seen before a fetch rule ended direct reading; `salesforce-followup.md` section 6 lists what they showed, marked not re-read: blocked.)

Suggested card lines:
- **Process in one line:** recruiter call, hiring manager on a past AI project, one or more technical rounds on agent design that may include a timed HackerRank test or Agentforce coding, a customer-scenario panel with behavioral questions, and an in-person interview at a Salesforce office before any offer; about 4 to 5 rounds; two reports say about 2 months.
- **Study first:** `rounds-fde`, `agents`, `aieval`, then `project` and `discovery`.
- **Biggest risk:** a timed coding test is possible (one FDE report names HackerRank, and Salesforce's own 2026 engineering roadmap includes a timed HackerRank assessment), and the Salesforce platform (Agentforce, Apex, Flow, Data 360) is new to the candidate.
- **Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed.
- **Sources:** 7 Glassdoor reviews (3 for the FDE title, all seen through search summaries), 1 Blind post (via a repo note), 0 Reddit threads (searched, none found), 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 2 other candidate reports (Taro), 11 employer pages, 8 news and 4 prep sites (10 candidate reports in all, 8 of them from 2025 or 2026). Not searched: 1point3acres, LeetCode Discuss and Indeed; Blind only through a repo note.
- **Evidence strength:** Medium: four FDE reports from 2025 and 2026 and Salesforce's own 2026 candidate pages agree on the rough shape, but no report gives the full FDE loop or the coding test's format.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Salesforce prints no FDE-specific process. Prep guides, three Glassdoor reports and Salesforce's own 2026 candidate pages point to: recruiter, hiring manager, technical round(s) on agent design with some coding (a timed HackerRank test is possible), a customer-scenario panel, and a required in-person interview at a Salesforce office before any offer. Plan for 4 to 5 rounds and about 2 months.

### Cited Findings
- Salesforce's FDE blog posts describe the job but give no interview steps (as of 2025-11-19; [Salesforce blog, "Today's Hottest Role: Forward Deployed Engineer"](https://www.salesforce.com/blog/forward-deployed-engineer/)); same for the career-growth post (as of 2025-11-14; [Salesforce blog, From Code to Career](https://www.salesforce.com/blog/from-code-to-career-fde-career-growth/)).
- Prep guides give 4 stages: recruiter screen (background, fit), hiring manager (past AI or agent delivery), technical round (agent design plus coding built around Agentforce patterns; some partner and candidate reports add a proof-of-concept build that you present), and a panel (customer scenario plus behavioral questions). Scaler builds this on two prep guides that may share one source, and labels its own sample questions "author inference" (as of 2026-10-28; [Scaler guide](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)). FDE Academy repeats the same 4 stages without sources (as of 2026-08-29; [FDE Academy](https://fde.academy/blog/does-salesforce-hire-forward-deployed-engineers)).
- One Glassdoor FDE report describes 5 rounds, one of them a HackerRank assessment, with a technical interview on the generative AI landscape [candidate reports only] (search summary read 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)). Scaler says this one account may describe a different role (as of 2026-10-28; [Scaler guide](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)).
- Glassdoor's FDE page, seen on 2026-12-23 before the fetch rule (not re-read: blocked): average 29 days to hire across 8 interviews, against 35 days for Salesforce overall (an earlier search summary said 60 against 34, from 2 interviews). One Boston candidate said the process took 2 months, two others 4 weeks; another called it time-consuming [candidate reports only] (read 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)).
- Salesforce's page for all candidates: most conversations are on Google Meet with camera on; questions are behavioral, competency-based or situational; an on-site interview at a Salesforce office is required before an offer (as of 2026-12-23; [Salesforce, How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/)).
- Salesforce's 2026 page for sales-team candidates: Recruiter Connect 15 to 30 minutes; Hiring Manager Connect 30 to 45 minutes; a Competency and Conversation Review (a 1:1 with an AVP or RVP, a behavioral interview, or a panel of cross-functional leaders); a 60-minute Strategic Sales Presentation for account executive roles; an on-site visit is required before an offer (page footer 2026, read 2026-12-23; [Trailhead, Ace your sales interview](https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview)).
- Salesforce's 2026 page for software engineer candidates: Recruiter Connect 20 to 30 minutes; Hiring Manager Connect 30 to 45 minutes; a HackerRank take-home assessment (asynchronous and timed, length not given); a virtual technical loop (coding, problem solving, system design); a half-day final on-site. Every engineering candidate, including remote roles, has an on-site, and Salesforce covers the travel. Decisions typically come 1 to 2 weeks after the loop and after the final (read 2026-12-23; [Trailhead, software engineer interview roadmap](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- The FDE posting lists "Job Category: Sales" (as of 2026-12-16; posting text archived in report 017).
- The posting accepts applications on an ongoing basis until 2027-03-31 (as of 2026-12-16; report 017).

### Inferences
- Because the job sits in Sales but does engineering work, either roadmap could apply, or a mix: a sales-style panel with a customer scenario plus an engineering-style coding check. Ask the recruiter in the first call which one this requisition uses.
- The in-person final applies to both the sales and the engineering roadmaps, so expect it here.

### Gaps
- No first-hand FDE report could be opened in this round (Glassdoor HTTP 403); the review pass of 2026-12-23 saw them before the fetch rule (see `salesforce-followup.md` section 6; not re-read: blocked). The length and language of the HackerRank test for FDE are still unknown; one August 2026 candidate called it relatively easy.
- Whether the sales or the engineering roadmap applies to FDE is not stated anywhere.

## 2. What each round tests

### Takeaway
The hiring manager round is about one past AI delivery end to end. The technical round is agent design on Salesforce's platform plus integration and data work, with coding of unknown form. The panel tests customer handling: vague requirements, a deployment that went wrong, and talking with sales teams and customer architects.

### Cited Findings
- Recruiter: background, fit and interest in customer-facing work (as of 2026-10-28; [Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)). Salesforce's sales page: the role, the process and why Salesforce (read 2026-12-23; [Trailhead sales](https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview)).
- Hiring manager: one AI delivery, covering the business problem, design decisions, testing, production issues and results (as of 2026-10-28; [Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)). Salesforce's engineering page: your engineering background, how you approach challenges, and collaboration (read 2026-12-23; [Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- Technical round topic areas named by prep guides: the Salesforce data model and permissions; agent design (topics, instructions, actions, reasoning, deterministic logic, outside frameworks); Apex and Flow; bulk-safe code and governor limits; error handling; integration patterns; grounding agents in data; testing; trust and guardrails (as of 2026-10-28; [Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)). These are prep-guide claims, not candidate reports.
- Salesforce's engineering roadmap: clean, well-structured code with complexity explained aloud; algorithms and data structures, problem solving and low-level design, and quality or test automation are assessed in the loop; system design in some roles; live coding or whiteboarding on site; familiarity with LLMs, MCP, RAG and prompt techniques is expected as a baseline (read 2026-12-23; [Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- Panel topic areas named by prep guides: gathering vague client requirements, a deployment that went wrong, and handing over to the customer's team (as of 2026-10-28; [Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)). Salesforce's sales page scores presentations on value-based discovery, strategic account planning, execution mechanics and AI fluency (read 2026-12-23; [Trailhead sales](https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview)).
- The posting's own bar: at least one production system "you'd be proud to walk us through"; explain why a prompt failed and what you'd change; design data models, APIs and integration patterns, not just use them; hold your own with sales teams and customer architects; ship quality code and evaluate AI outputs with engineering rigor; customer-facing technical delivery is "a requirement, not a nice-to-have" (as of 2026-12-16; posting archived in report 017).
- Salesforce's FDE article lists the skills it looks for: problem solving first; technical skills from Apex functions to custom JavaScript, agent instructions, prompts and integrations; talking with non-technical executives; business sense; a learning mindset (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).

### Inferences
- The panel is where the posting's hard requirement (customer-facing delivery) gets tested, so it carries the most weight after the technical round.
- Expect agent questions to mix general LLM engineering (prompts, tool calls, evaluation) with Salesforce specifics (Agentforce building blocks, Apex, Flow, permissions). The candidate is strong on the first and new to the second.

### Gaps
- No source gives the panel's length, the number of panelists, or whether the case is sent ahead.
- No source says whether the technical round codes in Apex, in a language of choice, or on HackerRank.

## 3. Reported questions and follow-up depth

### Takeaway
Few real questions are on record for this title: Glassdoor and Blind reports give one scenario question (a client who wants a different LLM), one framework question (LangChain), one opening question (your AI projects and their problems) and one test format (HackerRank). No FDE report says how deep the follow-ups went. Nearby Salesforce roles add an agent-system walk-through, governor limit questions, and one recorded follow-up on a client who resists change.

### Cited Findings
- Live round, scenario: what do you do if the client insists on a different large language model than the one you proposed? (Glassdoor FDE review dated October 2025) [candidate reports only] (search summary read 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm); the review the same search surfaced first is [RVW100783028](https://www.glassdoor.co.in/Interview/Salesforce-Interview-E11159-RVW100783028.htm)). Follow-ups: not reported.
- Live round: asked about LangChain; the process was slow and ended without an offer (a Glassdoor FDE review on the Italian site, dated March 2026 in an earlier repo note; the summaries do not say which of [RVW103300591](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW103300591.htm) or [RVW105360671](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW105360671.htm)). Another review called the process time-consuming [candidate reports only] (search summaries read 2026-12-23; `research_notes/Solutions GTM question bank/fde_strategist.md`, row FD-67). Follow-ups: not reported.
- First round, September 2025: your experience with AI, and the challenges you hit in your AI projects; a technical round followed [candidate reports only] ([Blind, Salesforce FDE interview](https://www.teamblind.com/post/salesforce-forward-deployed-engineer-interview-hvwc5kcr), read in a browser for the earlier repo note, `fde_strategist.md`, row FD-68). Follow-ups: not reported. The earlier note calls the LLM-choice snippet undated, while this session's search summary dated it October 2025.
- Nearby role, Salesforce AI Engineer: "walk through how you built an AI agent system and which technologies you used"; the interviewers explained their product first, then asked about the parts of the candidate's projects that matched their interests (August 2025, London) [candidate reports only] ([Taro](https://www.jointaro.com/interviews/companies/salesforce/experiences/ai-engineer-london-england-august-18-2025-declined-offer-neutral-aca8079d/)). A US AI Engineer candidate had a take-home exam with two coding questions, one communication question and some multiple-choice theory questions (format only, August 2026) [candidate reports only] ([Taro](https://www.jointaro.com/interviews/companies/salesforce/experiences/ai-engineer-united-states-august-25-2026-no-offer-neutral-35bebce3/)). Both via `fde_strategist.md`, rows FD-69 and FD-70.
- Nearby roles on the Salesforce platform, 2025 Glassdoor snippets: a Technical Architect was asked which governor limits they hit most often and how they got around them, and the difference between Platform Events and Change Data Capture; a Technical Consultant was asked how to move a client from legacy workflows to a target state on Salesforce, with the follow-up "what if the client resists changing how they work?", plus platform questions on triggers, integration, Lightning Web Components, test classes, sharing defaults, the security model and asynchronous Apex [candidate reports only] ([Glassdoor Technical Architect](https://www.glassdoor.com.au/Interview/Salesforce-Technical-Architect-Interview-Questions-EI_IE11159.0,10_KO11,30.htm), [Glassdoor Technical Consultant](https://www.glassdoor.com/Interview/Salesforce-Technical-Consultant-Interview-Questions-EI_IE11159.0,10_KO11,31.htm); via `research_notes/Solutions GTM question bank/partner_delivery.md`, rows PD-37 to PD-43).
- Test format: 5 rounds including a HackerRank assessment; the technical interview checked understanding of the generative AI landscape; interviewers were friendly (Glassdoor FDE report, date not visible) [candidate reports only] (search summary read 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)). Length, language and difficulty: not reported.
- Nearby role, Salesforce Solution Engineer: a demo of about 40 minutes to executives who each had different worries [candidate reports only]. An earlier note in this repo dates the report 2025, but its review number suggests an older report, so treat the date as uncertain ([Glassdoor review](https://www.glassdoor.com/Interview/Salesforce-Interview-RVW64630934.htm), via `research_notes/Solutions and GTM prep verification/coverage_se_presales.md`). A prep guide says the case comes about two weeks ahead and the demo runs 30 to 45 minutes to an executive panel (as of 2024-08; [Prepfully](https://prepfully.com/interview-guides/salesforce-solution-engineer)).
- Nearby role, Associate Solutions Engineer (some reports from 2017 and 2018; pages dated late 2025 in an earlier note, date uncertain): the recruiter asked why solutions engineering, what a solutions engineer does, and how you would present to a non-technical audience; other questions were your favorite Salesforce product, how you would resolve a disagreement at work, and how you would answer a customer objection; the hiring manager spent about an hour on background and resume; the final was a case study and a mock sales pitch with a few slides in a "day in the life" scenario to a panel, after a dry run with a mentor [candidate reports only] ([Glassdoor Associate SE interviews](https://www.glassdoor.com/Interview/Salesforce-Associate-Solutions-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,39.htm), via the same repo note and `research_notes/Solutions GTM question bank/se_presales.md`, rows SE-57 to SE-62).
- Likely questions from the posting [inferred from JD]:
  - Walk us through a production system you are proud of: the problem, your design choices, what broke, and the result.
  - Tell us about a prompt that failed. Why did it fail, and what did you change?
  - Design an agent that takes real actions in a customer's system: instructions, reasoning, tool calls, the integration, and what must stay deterministic.
  - How do you check AI output before a customer depends on it?
  - Model the data and ship a pipeline into Data 360, Snowflake or Databricks, then show how you would validate it.
  - A seller promised the customer something the platform cannot do yet. What do you do? (The posting asks FDEs to surface platform gaps to product.)
- Likely follow-up chain for the LLM-choice scenario [inferred from JD, not reported]: why your model first; what changes in cost, latency and quality if you switch; how you would prove the difference on the customer's own test set; what the trust and data rules allow.

### Inferences
- With so little on record, prepare the JD-derived questions above with real stories, and treat the LLM-choice scenario as the one confirmed pattern: a customer pushes back on a technical choice.

### Gaps
- No FDE report records the follow-up depth in any round. Reddit search found no FDE threads; a second Blind post on a Salesforce AI FDE interview had no question content (`fde_strategist.md`, sources); 1point3acres was not searched.

## 4. Salesforce's FDE organization, Agentforce and Data 360, and the Mid/Senior bar

### Takeaway
Salesforce started its FDE team in April 2025 and committed to 1,000 FDEs. FDEs work in pods with a Deployment Strategist, build and deploy Agentforce agents with one customer for about three months, and feed field problems back to product. The posting uses one requisition and one pay band for mid and senior levels; the mid level owns components inside a pod with mentoring from senior FDEs.

### Cited Findings
- Salesforce launched its FDE team in April 2025 and has committed to building a team of 1,000 FDEs (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).
- Pods: some FDEs work alone with a customer, others in pods of one Deployment Strategist and two FDEs. The strategist finds the use case and the AI strategy; the FDEs design, build and deploy the agent as technical architects and main coders. A pod works full time with one client for about three months, or until an agent is live for one or two use cases, sometimes on site (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)). Another post confirms the two-FDE, one-strategist pod and says field urgency has moved features up by six months (as of 2025-11-15; [Salesforce blog, FDEs back to build Agentforce](https://www.salesforce.com/blog/fdes-back-to-build-agentforce/)).
- Example of FDE work with Data 360: a reservation platform's first Agentforce agent struggled because its data library and knowledge-article updates were not syncing with Data 360; FDEs worked with product to fix it within a week. Early FDE feedback shaped Agentforce Observability and session tracing (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).
- New FDEs go through "Ready in Six", a six-week onboarding with technical training, field work, a capstone and a two-week on-site intensive. Customers reach FDEs through the Momentum program, nominated by their account executive, free at the time, with paid FDE services possible within a year (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).
- Growth path in three stages: FDE expertise on Agentforce deployments, pod thought leader on multi-agent designs, then FDE leadership (as of 2025-11-14; [Salesforce blog, From Code to Career](https://www.salesforce.com/blog/from-code-to-career-fde-career-growth/)).
- The posting's work: build agents that take real actions; design prompts, reasoning, tool calls and integration with customer systems; own components from architecture to production; build pipelines on Data 360, Snowflake, Databricks and customer data platforms; build agent performance dashboards and customer KPI reporting; proofs of concept and MVPs in days; co-build with customers and partners; surface platform gaps to senior engineers and product. Tools at work include Cursor, Claude and Salesforce coding products such as Vibes (as of 2026-12-16; posting archived in report 017).
- Dreamforce in October 2025 introduced Agentforce 360 (Agentforce Platform, Data 360, Customer 360 apps and Slack), renamed Data Cloud to Data 360, and introduced Agentforce Builder (pilot) with Agent Script for code-level control and a Canvas view for no-code building (search summaries of [Salesforce Developers blog, October 2025](https://developer.salesforce.com/blogs/2025/10/build-and-optimize-agents-with-new-agentforce-360-features) and [SiliconANGLE, 2025-10-16](https://siliconangle.com/2025-10-16/salesforce-data-360-agentic-ai-dreamforce/), read 2026-12-23; pages not opened). Whether Agentforce Builder has left pilot: not found.
- Scale: in Q3 fiscal 2026, Agentforce ARR passed $500 million (up 330%), Agentforce plus Data 360 ARR reached nearly $1.4 billion (up 114%), with over 9,500 paid Agentforce deals and over 18,500 deals since launch (as of 2025-12-03; [Salesforce Q3 FY26 release](https://www.salesforce.com/news/press-releases/2025/12/03/fy26-q3-earnings/)). In Q3 fiscal 2027, Data 360 ingested 177 trillion records (up 461%), Salesforce reported 15.2 billion Agentic Work Units to date (7.2 billion in the quarter), and weekly calls to its MCP servers grew more than 6 times quarter over quarter; the release gives no Agentforce ARR figure (as of 2026-12-02; [Salesforce Q3 FY27 release](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/); [LetsDataScience](https://letsdatascience.com/news/salesforce-drops-agentforce-arr-from-q3-results-reports-72b-bf781284) notes the missing ARR).
- The "Mid/Senior Level" wording: one requisition asks for "3+ years (6-10 years for Senior levels)"; mid-level FDEs "own real components" with "structured mentorship" from senior FDEs and a path to leading complex deliveries; one base band of $88,970 to $287,910 (DC metro and other listed metros $97,860 to $316,750), base only, before bonus, sales incentive, equity and benefits (as of 2026-12-16; posting archived in report 017).
- FDE job postings rose more than 800% from January to September 2025, per Indeed and the Financial Times as cited by Salesforce (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).

### Inferences
- One loop probably scores both levels, and the level is set at the offer. At mid level, the bar is owning a component end to end inside a pod and handling the customer well; leading a whole delivery is the senior bar.
- Agentic Work Units and Data 360 volumes are the numbers Salesforce now leads with in public, so they are good words to use when asking how FDE success is measured.

### Gaps
- Salesforce's internal level names for FDE and the mid-level slice of the band: not found.
- Whether Momentum is still free, and whether paid FDE services launched in 2026: not found.

## 5. Values and the behavioral round

### Takeaway
Salesforce's five values are Trust, Customer Success, Innovation, Equality and Sustainability, and it calls Trust its #1 value. Behavioral questions use STAR and run through the hiring manager round and the final; Salesforce's 2026 pages ask for 3 to 5 story types and an AI story.

### Cited Findings
- Values as named: Trust, Customer Success, Innovation, Equality, Sustainability. The page says Trust is the #1 value and that the values guide every decision (read 2026-12-23; no date on the page; [Salesforce, Our values](https://www.salesforce.com/company/our-values/)).
- Question types are behavioral, competency-based or situational, with examples from real situations; candidates are assessed on merit, competence and qualifications (read 2026-12-23; [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/)).
- An older interviewing page (it still mentions COVID-19 and 2020 to 2021 awards, so treat it as old) tells candidates to expect "Tell us about a time when..." questions and to prepare for teamwork, adapting to change, equality, problem solving, innovation and passion for the work (read 2026-12-23; [Salesforce, Interviewing](https://www.salesforce.com/company/careers/interviewing/)).
- Engineering roadmap (2026): behavioral questions in the hiring manager round and the final on-site, answered with STAR; prepare 3 to 5 story buckets (a complex technical challenge, an innovation, cross-team collaboration, quality or operational rigor, handling ambiguity); the traits it ties to Salesforce values are how you deliver (ownership, sound decisions, working through ambiguity), how you connect (clear communication, trust, influence, teamwork on diverse teams) and how you grow (curiosity, challenging the status quo, focus on customer success) (read 2026-12-23; [Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- Sales roadmap (2026): STAR questions; prepare an AI story, including early or exploratory use; in a presentation you may discuss the AI tools you used to prepare, your prompts and the decisions you made; a "builder mindset" of curiosity, experimentation and adaptability (read 2026-12-23; [Trailhead sales](https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview)).
- Salesforce's people chief said in September 2026 that hiring focuses on "builder archetypes", so every role has a builder part (as of 2026-09-18; [SalesforceBen](https://www.salesforceben.com/20000-salesforce-employees-are-now-in-roles-that-didnt-exist-a-year-ago/)).

### Inferences
- A Trust story should be about protecting customer data or saying no to an unsafe shortcut; the posting's "evaluate AI outputs with engineering rigor" fits it.
- The AI story the sales page asks for doubles as the FDE technical story.

### Gaps
- No FDE-specific behavioral rubric found.

## 6. Company facts, news 2025 to 2026, and the team

### Takeaway
Salesforce (NYSE: CRM) sells CRM software and the Agentforce 360 agent platform. It closed the Informatica purchase in November 2025, grew revenue 13% in its latest quarter, cut support and some product jobs during 2025 and 2026, and keeps hiring FDEs as one of its named "hot" AI roles.

### Cited Findings
- Q3 fiscal 2027 (quarter ended 2026-10-31): revenue $11.6 billion, up 13%, including $470 million from Informatica; current remaining performance obligation $33.6 billion, up 14%; full-year fiscal 2027 revenue guidance $46.25 to $46.40 billion, up 11% to 12%; Slackbot over 2 million monthly active users; a $25 billion accelerated share repurchase settled (as of 2026-12-02; [Salesforce Q3 FY27 release](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/)).
- Informatica acquisition completed on 2025-11-18, adding data catalog, integration, governance, quality and master data management (as of 2025-11-18; [Salesforce release](https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/)).
- In early September 2025 the CEO said support headcount went from about 9,000 to about 5,000 as AI agents took on work (as of 2025-09-02; search summaries of [NBC News](https://www.nbcnews.com/business/business-news/salesforce-ceo-confirms-4000-layoffs-need-less-heads-ai-rcna228703) and [Fortune](https://fortune.com/2025/09/02/salesforce-ceo-billionaire-marc-benioff-ai-agents-jobs-layoffs-customer-service-sales/)).
- About 1,000 roles were reported cut in February 2026, including people on the Agentforce AI team; Salesforce did not publicly disclose the cuts (as of 2026-02-11; search summaries of [Business Today](https://www.businesstoday.in/amp/technology/story/salesforce-cuts-nearly-1000-jobs-as-ai-push-reshapes-operations-515580-2026-02-11) and [SalesforceBen](https://salesforceben.com/salesforce-lays-off-nearly-1000-employees-in-early-2026-cuts)). A smaller round of about 86 roles across Agentforce, MuleSoft and Marketing Cloud followed; sources disagree on whether Agentforce product teams were hit (as of 2026-06-10; search summaries of [Business Today](https://www.businesstoday.in/technology/news/story/salesforce-cuts-more-jobs-across-agentforce-and-mulesoft-teams-536102-2026-06-10) and [SalesforceBen](https://www.salesforceben.com/salesforce-cuts-more-roles-across-agentforce-marketing-cloud-and-mulesoft/)).
- Almost 20,000 employees are in roles that did not exist 12 months earlier; almost 1,000 former employees were rehired; FDE is one of four "hot" AI roles Salesforce is hiring for; 1,400+ open roles (as of 2026-09-18; [SalesforceBen](https://www.salesforceben.com/20000-salesforce-employees-are-now-in-roles-that-didnt-exist-a-year-ago/)).
- The team for this role: a delivery pod with a Deployment Strategist and Senior FDEs; engagements range from one large strategic customer to several accounts at once; 35 US locations including Virginia - Remote, Virginia - Herndon and Virginia - Mclean; remote type "Office - Flexible"; travel about 25%. Sibling postings: FDE - Agentforce Orchestration, and FDE - Public Sector, Nonprofit & Education (as of 2026-12-16; posting archived in report 017).

### Inferences
- The cuts in support and the hiring of FDEs are two sides of one move: Salesforce is shifting people from reactive support to building agents with customers. That is a good frame for "why now".

### Gaps
- Fiscal 2026 full-year results (reported early 2026) were not read.
- No source on how many FDEs Salesforce has now, against the 1,000 target.

## 7. Five questions to ask

### Takeaway
Ask about pod staffing, travel shape, the build tools, how success is measured, and the mid-to-senior path. Each one ties to a sourced fact above.

### Cited Findings
- Facts the questions rest on: pods of one strategist and two FDEs, about three months per client, sometimes on site (as of 2025-11-19; [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)); engagements from one large customer to several accounts, about 25% travel, "Office - Flexible" (as of 2026-12-16; report 017); Agentforce Builder and Agent Script (October 2025; search summary above); Agentic Work Units as a reported metric (as of 2026-12-02; [Q3 FY27 release](https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/)); Ready in Six and the three-stage growth path (2025-11; Salesforce blogs above).

### Inferences
1. "How are pods staffed on this team now, and how many accounts does a mid-level FDE carry at one time?"
2. "For someone based in Northern Virginia, how is the 25% travel spread: on-site weeks at one customer, or a few days a month? And what does Office - Flexible mean for Virginia - Remote?"
3. "How much of a typical build is in Agentforce Builder and Agent Script, and how much is Apex, Flow or outside code against headless APIs?"
4. "How do you judge an engagement a success: the customer's own KPI, Agentic Work Units, or agents in production? Who owns the agent performance dashboards?"
5. "What does onboarding look like now, Ready in Six or something newer, and what separates a mid-level FDE from a senior one at review time?"

### Gaps
- None.

## 8. Site topics to study, and topics the site lacks

### Takeaway
Study the forward deployed round guide, agent design and AI evaluation first, then the project walk-through and customer discovery. Keep the coding-test topics on the list because a timed HackerRank test is possible. The Salesforce platform itself is not on the site.

### Cited Findings
- Evidence for each pick is in sections 1 to 4: agent design and trust in the technical round ([Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)); HackerRank and algorithms in Salesforce's engineering roadmap ([Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)); one FDE report with HackerRank ([Glassdoor](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)); a customer-scenario panel; JD duties (report 017).
- A search of `site/data/` on 2026-12-23 found no mention of Agentforce, Data Cloud, Data 360 or governor limits. "Apex" appears only in sales-operations and products files. Research note 20 (`research/20-light-system-design-2026-12-22.md`) covers Salesforce API limits, upsert by external ID and integration patterns, and the site uses part of it in the design guide.

### Inferences
More important, in this order:
1. `rounds-fde` (Forward deployed interviews, round by round): the loop shape.
2. `agents` (Agents that act, and their limits): the core of the technical round and the job.
3. `aieval` (Does the AI work? Test sets and graders): "evaluate AI outputs with engineering rigor".
4. `project` (Walk me through your project): the hiring manager round and the "production system" ask.
5. `discovery` (Discovery: what does the customer need?): the customer-scenario panel.
6. `vague` (Break down a vague problem): vague client requirements in the panel.
7. `tests` (Online tests): a timed HackerRank test is possible.
8. `code-puzzle` (Algorithm puzzles and small functions): Salesforce's engineering roadmap assesses algorithms and data structures, and one FDE report has HackerRank. Confirm with the recruiter before spending much time.
9. `code-data` (Practical code on messy data): live coding and integration code.
10. `design-connect` (Connect two systems): integration patterns with customer systems; the Salesforce API notes live here.
11. `rag` (Assistants over documents): grounding agents in knowledge articles and Data 360.
12. `stories` (Stories: mistakes, conflict, bad news): STAR rounds, a deployment that went wrong.

Less important:
- `limit` (When the questions go deeper than you know: the Salesforce platform questions), `design-defend` (the LLM-choice pushback), `aicost` (model choice, cost and speed), `pilot` (proofs of concept and MVPs in days), `design-live` (from a demo to real use), `explain`, `objections` (sales teams and customer architects), `demo` and `roleplay` (if the panel includes a presentation), `model` and `pipes` (data modeling and pipelines), `warehouse` (Snowflake and Databricks), `dash` and `metrics` (agent performance dashboards and KPI reporting), `api`, `signin` (OAuth for integrations), `design-access` (security review and trust), `code-read`, `ai-tools` (AI tools at work; interview rules unknown), `leader`, `why`, `recruiter`, `questions`, `offer` (which band slice applies).

Not on the study list: networking, Linux and data center topics. They are outside this posting, and there are no reports either way.

Not on the site yet: Salesforce platform basics (objects, permission sets and sharing, governor limits, bulk-safe Apex); Agentforce building blocks (topics, instructions, actions, the reasoning engine, Agentforce Builder and Agent Script, testing, Observability, the trust layer); Data 360 (formerly Data Cloud) and zero-copy access to Snowflake and Databricks; Flow; MuleSoft and Informatica in one paragraph each; Agentic Work Units as a metric.

### Gaps
- None beyond the platform topics listed.

## 9. Risks for this candidate

### Takeaway
The main risks are a possible timed coding test, a platform the candidate has not used, an in-person interview before any offer, and travel of about 25%, inside the owner's limit of about 30% (`_profile.md`, read 2026-12-23; report 017 used the older 25% limit). No clearance or citizenship wording appears on this posting.

### Cited Findings
- Timed test: HackerRank in one FDE report [candidate reports only] and in Salesforce's 2026 engineering roadmap, which assesses algorithms and data structures (read 2026-12-23; sources in section 1). A nearby AI Engineer loop had a take-home exam with two coding questions (August 2026) [candidate reports only] (section 3).
- In-person interview at a Salesforce office before any offer, for all candidates; Salesforce covers travel for engineering candidates (read 2026-12-23; [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/), [Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- Travel about 25% (the owner's limit) and pods that sometimes sit on site with one client for about three months (as of 2026-12-16, report 017; as of 2025-11-19, [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)).
- "Office - Flexible": Salesforce's hybrid guidelines describe about three office days a week for flexible roles (report 017, citing [Salesforce hybrid work guidelines](https://www.salesforce.com/news/stories/hybrid-work-guidelines/); not re-read on 2026-12-23).
- Senior bar: the same requisition and band cover senior levels, and customer-facing delivery is a hard requirement (as of 2026-12-16; report 017).
- Platform gap: Agentforce, Apex, Flow, Data 360, Snowflake and Databricks are not in the candidate's background (report 017, section B).
- Clearance: none on this posting; the sibling Public Sector FDE posting may carry clearance terms and was not checked (report 017).
- Restructuring: the 2026 cuts touched Agentforce-related teams (section 6).

### Inferences
- Ask in the recruiter call: which assessment this requisition uses, the on-site location, and the travel pattern. Those three answers change the study plan.

### Gaps
- Whether the on-site can be at a Virginia office: not found.

## 10. Rules on AI tool use during interviews

### Takeaway
Salesforce prints no rule on AI tools during FDE interviews. Its 2026 sales page lets candidates say which AI tools they used to prepare a presentation; its engineering page sets no AI rule beyond camera on. Salesforce itself screens resumes with an automated tool, and candidates may opt out.

### Cited Findings
- Sales roadmap: in a presentation you may discuss the AI tools you used to prepare, your prompts and the decisions you made (read 2026-12-23; [Trailhead sales](https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview)).
- Engineering roadmap: no AI tool rule is stated; cameras must be on in all virtual interviews (read 2026-12-23; [Trailhead engineering](https://trailhead.salesforce.com/content/learn/modules/strategies-for-successful-software-engineer-interviews-26/explore-your-interview-roadmap)).
- How we hire: Salesforce uses an "automated employment decision tool" to help recruiters assess resumes, and candidates can opt out through a separate form; candidates are expected to be on camera in each virtual interview (read 2026-12-23; [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/)).
- The posting: AI tools help recruiters assess resumes; humans make every selection and hiring decision (as of 2026-12-16; posting archived in report 017).

### Inferences
- Assume no AI help in live coding or in any HackerRank test unless the recruiter says otherwise. (Review, 2026-12-23, not re-read: blocked: a 2025-10-21 Glassdoor FDE review says Salesforce sent written guidance on how to use AI and how not to, and an August 2026 HackerRank test had an AI-assisted coding part; ask for the written rules. See `salesforce-followup.md` section 6.) In a case or presentation, saying how you used AI to prepare fits the sales page and the posting's own tools (Cursor, Claude, Vibes).

### Gaps
- No FDE-specific rule found.

## Coverage

- **Candidate reports counted (10):** for the FDE title, Glassdoor 3 (seen only through search summaries: the LLM-choice review, dated October 2025 in one summary and undated in another; the LangChain review, March 2026; the HackerRank review, date not visible; which detail belongs to which review ID is partly uncertain) plus Glassdoor's FDE page summary of 2 interviews (not counted again), and Blind 1 (September 2025). Nearby roles: Taro 2 (AI Engineer, August 2025 and August 2026); Glassdoor 2 pages (Technical Architect and Technical Consultant, 2025); Glassdoor 1 page for Associate Solutions Engineer (late 2025 pages, partly older reports); Glassdoor 1 for Solution Engineer (date uncertain). Reddit 0 (a search found no FDE threads). LeetCode Discuss 0 and Indeed 0: not searched on their own. Blind was not searched directly; the 1 Blind post comes from a repo note. 1point3acres 0: not searched, because this session's web search budget, shared by all agents, ran out. **From 2025 or 2026: 8** (all 4 FDE reports, since the FDE team started in April 2025; the 2 Taro reports; the 2 platform-role pages).
- **Employer pages (11):** the posting (via report 017), 3 FDE blog posts, How we hire, Interviewing (old), Our values, Trailhead sales roadmap, Trailhead engineering roadmap, Q3 FY27 release, Q3 FY26 release, Informatica release. **News (8):** SalesforceBen 3, Business Today 2, NBC News, Fortune, LetsDataScience; Dreamforce coverage 2 (search summaries only). **Prep sites (4):** Scaler, FDE Academy, Prepfully, plus Tryexponent and Dataford seen in search only.
- **Where intel is sparse:** real FDE questions and their follow-ups; the HackerRank test's length and topics; the panel's format; which roadmap (sales or engineering) applies; level names. Next searches to run when budget allows: "Salesforce FDE 面经", "Salesforce forward deployed engineer 面试", "Agentforce FDE interview", Blind "Salesforce FDE".
- **Disagreement with the study site:** (1) `rounds-fde` text in `site/data/interview/se-topics-2.js` counts Salesforce among 3 of 10 FDE employers that "use a timed coding test", citing Scaler. Scaler's FDE evidence is one Glassdoor account that Scaler says may be another role. Salesforce's own 2026 engineering roadmap does include a timed HackerRank test, which supports keeping the warning, but the FDE-specific evidence stays at one report. (2) The site does not mention Salesforce's required in-person interview before an offer. (3) The repo note that feeds the site dates Glassdoor review RVW64630934 to 2025; its review number suggests an older report.
- **Missing site topics:** Salesforce platform basics, Agentforce building blocks, Data 360 and zero-copy, Apex and Flow, MuleSoft and Informatica basics, Agentic Work Units.
- **Skip check (owner rule of 2026-12-23):** no topic in this file is marked skippable. Topics left off the list (networking, Linux, data center) are outside the posting, with no reports either way.
