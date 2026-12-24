# Interview Intel: NICE, AI Interactions Engineer, CX

**URL:** https://job-boards.eu.greenhouse.io/nice/jobs/5082190101
**Legitimacy:** High Confidence
**Report:** [065](../reports/065-nice-2026-12-22.md)
**Tracker:** #65, score 4.1/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 12 Glassdoor reviews, 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 11 employer pages, 5 news and other (12 candidate reports in all, 5 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: NiCE publishes no hiring steps; the 12 reports (read as search summaries) are for other NiCE and Cognigy roles, none for this title; no Mandarin post was found.
**Process in one line:** no published steps; NiCE and Cognigy reports for other roles show 3 to 4 steps: a recruiter screen, a call of about 30 minutes with a manager or VP, sometimes a test or a take-home task, then a panel (candidate reports only; time to offer not reported for this title).
**Study first:** [Agents that act, and their limits](../../site/subject.html?id=agents), [Voice agents and contact centers](../../site/subject.html?id=ind-voice), [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval), [Discovery: what does the customer need?](../../site/subject.html?id=discovery)
**Biggest risk:** no contact center (CCaaS, ACD or IVR) work and no conversation designer title, for a posting that asks for 3+ years of conversational or UX design.

## The 15-minute version (More important)

- No published steps. Reports for NiCE and Cognigy roles show a recruiter screen, a call of about 30 minutes with a manager or VP, sometimes a test (aptitude or numeracy in older engineering reports) or a take-home task (Cognigy), then a panel (2017 to 2026; [16] [17] [18]); Glassdoor's averages are 12 days to hire across NiCE and 6 days across 39 software engineer interviews (date not shown; read 2026-12-23 as a search summary) [candidate reports only].
- What decides it: can you design, build and test an AI agent conversation for a customer (intents and journeys, a persona, prompts, testing, multimodal experiences), and can you lead a design workshop (as of 2026-12-21; [1]). Voice flows and the handover to a person are likely parts of that work [inferred from JD].
- The one case to practice: in 20 minutes, design a virtual agent for one use case (for example, a customer who wants to change a delivery date): intents, the happy path, two failure paths, the handover to a human agent, and how you would test it. Then present it as you would in a customer workshop [inferred from JD].
- Biggest gap: no CCaaS, ACD or IVR work and no conversation designer title (report 065). Honest answer: you have built LLM agents with a person in the loop and measured them, and you have learned how Cognigy builds agents and the contact center words (see Gaps).
- For "why NiCE": AI annual recurring revenue grew 46% to $392 million (as of 2026-11-04; [9]), and on the results call the CEO said that within AI, Cognigy "continues to be the key growth driver" (the transcript spells it "NICE Cognitive"; as of 2026-11-04; [19]).
- If pay comes up: give the same number you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git). The posted range is $102,080 to $125,280 a year, and the role may also be eligible for an annual bonus (as of 2026-12-23; [1]).

## Interview steps, in order (More important)

Typical: 3 to 4 steps in NiCE and Cognigy reports (2017 to 2026; [16] [17] [18]); Glassdoor's averages are 12 days to hire across NiCE and 6 days across 39 software engineer interviews (date not shown; read 2026-12-23 as a search summary) [candidate reports only]. Dataford gives 5 rounds over about 4 to 6 weeks for a NiCE AI Engineer ([15]; a prep site, not checked against reports).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | Phone or video | Recruiter | Background, remote work, pay | [17] [18] candidate reports; [15] third-party |
| 2 | Manager or leader call | About 30 minutes, virtual (one 2026 report) | Hiring manager or a VP | Why NiCE, your view of AI's future, your hardest task | [16] candidate reports |
| 3 | Test or take-home | Older NiCE engineering reports: an aptitude (verbal and quantitative) or numeracy test. Cognigy: a take-home technical task after the first interview | None | Reasoning; building something that works | [17] [18] candidate reports |
| 4 | Technical panel or presentation | Panel; 14% of NiCE software engineer interviews include a presentation (aggregate) | Team members; Professional Services leads [inferred from JD] | Technical depth, presenting | [16] candidate reports |
| 5 | Final round | HR and director rounds in one Pune report; not reported for US roles | | | [17] candidate report |

## What each round tests, and how to prepare (More important)

### Recruiter screen (Less important)
- Reported: the first step is a recruiter or HR call (2017; [17]); a Cognigy recruiter approached one candidate on LinkedIn (as of 2024-10; [18]) [candidate reports only, 2 of 12].
- Ask: the steps; whether there is a design exercise or take-home; whether the team builds on Cognigy, CXone or both; any rule on AI tools in interviews (none published).
- Follow-up depth: not reported.

### Manager or leader conversation (More important)
- Reported: why NiCE, and your view of the future of AI (AI Solution Architect; date not shown; [16]); the most challenging task you have had (Solutions Consultant; as of 2024-11; [16]); a 30-minute virtual meeting with a VP (Senior AI Product Manager; as of 2026-05; [16]) [candidate reports only, 3 of 12].
- Likely questions [inferred from JD]: walk me through an AI agent you built, end to end; how you turn a customer's business goal into intents and journeys; what you do when a customer wants the bot to do everything.
- Follow-up depth: not reported.
- A strong answer: one agent, end to end, with the measure you used, such as the share of requests resolved without a person or the errors found in review.

### Design exercise, take-home or presentation (More important)
- Reported: at Cognigy, a take-home technical assignment after the first interview, with weeks of waiting afterwards, and a very short first interview followed at once by a take-home (dates not shown; [18]) [candidate reports only, 2 of 12]. Presentations appear in 14% of NiCE software engineer interviews (aggregate of 39; [16]).
- Likely tasks for this role [inferred from JD]: design the dialog flow and intents for one use case; write the persona and the agent's instructions; explain how you would test and tune it; run part of a design workshop while the panel plays the customer.
- Follow-up depth: not reported.
- A strong answer:
  - Start from the business goal and the users, then the intents, then the flow.
  - Show the failure paths: the user is not understood, the user asks for a person, a back-end system is down.
  - Say how you would test before go-live: real transcripts, a test set and a pass mark.

### Technical panel (More important)
- Reported for NiCE software engineers: Java, Spring Boot, SQL, Kafka, APIs, Docker and Kubernetes, and a project you led (2025 to 2026; [16]) [candidate reports only, 2 of 12, another role]. Dataford says NiCE AI Engineer questions cover retrieval and reducing hallucinations ([15]) [third-party, not checked].
- Topics the posting names: NLU and NLP concepts, multimodal design, prompt engineering, LLM conversation design, and CCaaS, ACD or IVR integrations as a plus (as of 2026-12-21; [1]).
- Cognigy facts worth knowing: an AI Agent node gives an agent its job, tools and knowledge; one project can mix NLU intents with LLM agents; Voice Gateway connects phone lines and speech providers (as of 2026-12-23; [7]). Next-generation Cognigy builds agents from reusable skills, tools and personas, records each decision the agent makes, and adds speech-to-speech models (as of 2026-11-12; [13]).
- Follow-up depth: not reported. Be ready to go from "what is an intent" to "how would you fix low intent confidence" to "when would you use an LLM instead" [inferred from JD].

## Values and the behavioral round (More important)

- NiCE's Winning@NiCE competencies describe how to win at NiCE. Three could be read: Execute with Excellence (anticipate, adjust quickly, embrace change and stay resilient), Partner for Success (engage stakeholders and work together for NiCE and its customers) and Earn Our Customers' Admiration (keep the customer's view in everything you do) (as of 2026-12-23; [4]). Leader competencies include Own Your Strategy, Make Quick Data-Driven Decisions and Build a Winning Team ([5]). The full list could not be read.
- The posting's tone: "We challenge our limits", play to win, the highest standards (as of 2026-12-21; [1]). The careers page describes a culture of respect and teamwork (as of 2026-12-23; [6]).
- Style: no source describes the behavioral format; prepare STAR stories [inferred from JD].
- Stories to have ready (headings from story-bank.md):
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: an AI agent with a handover to a person.
  - [Efficiency] Support processing time at Volvo Cars: customer support work with a measured gain.
  - [Leadership] Technical lead and product owner at Proptimal: business goals turned into a product, with customers.
  - [Community] Guiding the Aden/Hive open-source project: teaching others, like partner enablement.

## Company facts (Less important)

- (More important) NiCE sells a CX AI platform (CXone Mpower, with Cognigy AI agents, routing, workforce management and analytics), plus software against financial crime and for public safety; more than 25,000 businesses use it, including 85 of the Fortune 100, and it has more than 8,500 employees in more than 30 countries (as of 2026-12-21; [1]).
- (More important) The team: Professional Services, which builds AI agents, virtual assistants and journeys with customers and partners, runs workshops and partner enablement, and supports onboarding and delivery (as of 2026-12-21; [1]). A similar NiCE posting calls the work customer-facing and billable ([2]).
- (More important) Cognigy: NiCE agreed to buy it on 2025-07-28 for about $955 million ([12]) and closed on 2025-09-08; it runs inside CXone Mpower or on its own ([8]), and connects to Amazon Connect, Avaya and Genesys contact centers (as of 2026-12-23; [3]).
- Results: Q3 2026 revenue $790.7 million, up 8.0%; cloud revenue $622.7 million; AI ARR $392 million, up 46%; 2026 revenue guidance $3.17 billion to $3.19 billion (as of 2026-11-04; [9]).
- Job cuts: about 500 jobs, about 5% of the workforce, with restructuring charges of about $15 million to $20 million, mainly in Q4 2026; NiCE linked them to wider use of AI, fewer management layers and simpler decisions (as of 2026-11-04; [9]), and on the call to "slower growing areas", with cuts mainly in product development, go-to-market, customer support and services (as of 2026-11-04; [19]); the figure of about 500 jobs is from [14].
- Launches: Nexus, March 2026: wider MCP support, and automation discovery that proposes AI agents from engagement data ([10]); NiCE World, June 2026: an AI-native CX platform with Cognigy's agentic AI at its core ([11]); next-generation Cognigy, November 2026 ([13]).
- Leadership and standing: CEO Scott Russell (as of 2026-11; [14]); a Gartner Magic Quadrant leader for CCaaS in 2026, the 11th year in a row (as of 2026-12-23; [3]).

## Five questions to ask (More important)

1. Next-generation Cognigy builds agents from reusable skills and personas. Does Professional Services keep a library of skills that it reuses across customers? [CMSWire, November 2026 [13]]
2. How do you test an agent before go-live today: the Cognigy Simulator, decision tracing, or your own test sets from transcripts? [[13]]
3. What share of your projects are voice and what share chat, and are customers using the speech-to-speech models yet? [[13]]
4. For customers on Amazon Connect or Genesys rather than CXone, how does the handover to a human agent work? [NiCE home page [3]]
5. How is a delivery judged: containment, customer satisfaction, or time to go-live? One of your telecom stories cites 95% AI containment. [[3]]

## Site topics to study for this job (More important)

Study sheet for the job family: [AI engineer](../../site/prepare.html?job=ai-eng) (for the customer side, also [Implementation, technical account and customer success](../../site/prepare.html?job=implementation))

In order of importance:
- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: the job is to design, build, test and refine AI agents.
- More important: [Voice agents and contact centers](../../site/subject.html?id=ind-voice) `ind-voice`: the core of the posting is designing conversations: dialog flows, user intents, journeys and personas. It names no voice or chat channel; this subject teaches that design for both, and the contact center terms the posting prefers (CCaaS, ACD, IVR).
- More important: [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: testing and refining agents is named.
- More important: [Discovery: what does the customer need?](../../site/subject.html?id=discovery) `discovery`: design workshops and turning business goals into solutions are named.
- More important: [The mock demo](../../site/subject.html?id=demo) `demo`: a design exercise or presentation is likely.
- More important: [Assistants over documents (RAG)](../../site/subject.html?id=rag) `rag`: Cognigy agents answer from knowledge stores.
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: customer and partner onboarding is named.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain`: you consult for customers and partners who are not engineers.
- More important: [Walk me through your project](../../site/subject.html?id=project) `project`: one agent told end to end.
- More important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: a reported NiCE leader call asked why NiCE and your view of AI's future; NICE is in its customer experience row.
- Less important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: dialog scripts and prompts are written work.
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: a workshop run with the panel as the customer.
- Less important: [Proof of concept, business case and questionnaires](../../site/subject.html?id=pilot) `pilot`: delivery projects often start small.
- Less important: [Machine learning basics: trees, metrics and an ML system](../../site/subject.html?id=ml-basics) `ml-basics`: precision and recall help when you tune intents.
- Less important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [AI app design: cost, speed and streaming](../../site/subject.html?id=aicost) `aicost`: back-end calls and model choice.
- Less important: [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`: when an LLM is the wrong tool, for the "when would you use an LLM instead" follow-up, and how to rank a customer's use cases.
- Less important: [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed) `oa-speed`: older NiCE engineering reports had an aptitude or numeracy test.
- Less important: [AI and software engineer interviews, and the rules on AI tools](../../site/subject.html?id=rounds-ai) `rounds-ai`: its row for this job says no process is printed, and no NiCE rule on AI tools was found, so ask the recruiter.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: no conversation designer title (report 065).
- Can skip: none. No source shows a round that leaves one of these out.

Missing from the site:
- Building in Cognigy and CXone: flows, intents, knowledge stores and voice settings on their own screens. The site describes both products in a few lines.

## Gaps and how to answer them (Less important)

- 3+ years of conversational design or UX (partial, report 065): name the conversation flows you designed for LLM agents and how you tested them with users.
- Multimodal design (partial; the posting names no channel): explain how a voice flow differs from chat: shorter prompts, spoken confirmations, interruptions, silence and keypad input.
- CCaaS, ACD and IVR (missing): know the words (ACD routes calls to human agents; IVR is the automated phone menu; CCaaS is a contact center run as a cloud service), and say where an AI agent sits in front of them.
- Workshops (partial): describe a 60-minute design workshop: goals, users, the top intents, a first flow, and next steps.

## Sources (Can skip)

1. NiCE, "AI Interactions Engineer, CX" (requisition 12197), https://job-boards.eu.greenhouse.io/nice/jobs/5082190101, first published 2026-12-17, updated 2026-12-21, read 2026-12-23 through the public Greenhouse job API. employer page
2. NiCE, "AI Interaction Engineer, CX" (a similar posting), https://job-boards.greenhouse.io/nice/jobs/4883764101, date not shown, read 2026-12-23 as a search summary. employer page
3. NiCE, home page, https://www.nice.com/, read 2026-12-23. employer page
4. NiCE, "Winning@NiCE", https://www.nice.com/websites/winningatnice, date not shown, read 2026-12-23 as a search summary. employer page
5. NiCE, "Increase your leadership impact" (Winning for leaders), https://www.nice.com/websites/winningatnice/winning-for-leaders.html, date not shown, read 2026-12-23 as a search summary. employer page
6. NiCE, Careers, https://www.nice.com/careers, date not shown, read 2026-12-23 as a search summary. employer page
7. Cognigy documentation, "AI Agent" node and key features, https://docs.cognigy.com/ai/agents/develop/node-reference/ai/ai-agent, date not shown, read 2026-12-23 as a search summary. employer page
8. NiCE, "NiCE Closes Acquisition of Cognigy, Transforming Customer Experience with Best-in-Class, Data-Driven CX AI Platform", https://www.nice.com/press-releases/press-releases-nice-closes-acquisition-of-cognigy-transforming-customer-experience-with-best-in-class-data-driven-cx-ai-platform, 2025-09-08, read 2026-12-23 as a search summary. employer page
9. NiCE, "NiCE Exceeds Revenue and EPS Guidance Ranges, Reporting 8% Year-Over-Year Revenue Growth in Third Quarter 2026" (copy on finviz), https://finviz.com/news/415113/nice-exceeds-revenue-and-eps-guidance-ranges-reporting-8-year-over-year-revenue-growth-in-third-quarter-2026, 2026-11-04, read 2026-12-23 as a search summary. employer page
10. NiCE, "NiCE Cognigy Unveils Breakthrough Agentic AI Innovations at Nexus 2026", https://www.businesswire.com/news/home/20260310494828/en/NiCE-Cognigy-Unveils-Breakthrough-Agentic-AI-Innovations-at-Nexus-2026, 2026-03-10, read 2026-12-23 as a search summary. employer page
11. NiCE, "NiCE Announces the Future of AI Powered CX", https://www.businesswire.com/news/home/20260609594222/en/NiCE-Announces-the-Future-of-AI-Powered-CX, 2026-06-09, read 2026-12-23 as a search summary. employer page
12. SiliconANGLE, "NiCE acquires customer service AI startup Cognigy for $955M", https://siliconangle.com/2025/07/28/nice-acquires-customer-service-ai-startup-cognigy-955m/, 2025-07-28, read 2026-12-23 as a search summary. news
13. CMSWire, "NiCE launches next-generation Cognigy with reusable skills and decision tracing", https://www.cmswire.com/contact-center/nice-launches-next-generation-cognigy-with-reusable-skills-and-decision-tracing/, 2026-11-12, read 2026-12-23. news
14. Ynet, "Israeli software giant NICE to lay off 500 employees worldwide, 5% of workforce", https://www.ynetnews.com/business/article/hj4dhkw6ge, 2026-11, read 2026-12-23 as a search summary. news
15. Dataford, NiCE interview guide and AI Engineer guide, https://dataford.io/interview-guides/nice and https://dataford.io/interview-guides/nice/ai-engineer, date not shown, read 2026-12-23 as search summaries. news and other (prep site)
16. Glassdoor, six NiCE reports (AI Solution Architect; Senior AI Product Manager, 2026-05; Lead Implementation Engineer, 2026; Solutions Consultant, 2024-11; two software engineers, 2025 to 2026) and the software engineer aggregate of 39 interviews, for example https://www.glassdoor.com.au/Interview/NiCE-Interview-E5674-RVW101211626.htm and https://www.glassdoor.com.hk/Interview/NiCE-Interview-E5674-RVW103545498.htm (which page holds which report was not identifiable), read 2026-12-23 as search summaries. candidate report
17. Glassdoor, two older NiCE engineering reports (a Pune aptitude test with technical, HR and director rounds; a 2017 recruiter call, numeracy test and hiring manager round), for example https://www.glassdoor.co.uk/Interview/NiCE-Support-Engineer-Interview-Questions-EI_IE5674.0,4_KO5,21.htm, read 2026-12-23 as search summaries. candidate report
18. Glassdoor, four Cognigy reports (two take-home tasks, dates not shown; Technical Support Engineer, Berlin, 2026-03; Software Developer, London, 2024-10), https://www.glassdoor.ca/Interview/Cognigy-Interview-Questions-E3307003.htm, read 2026-12-23 as search summaries. candidate report
19. Benzinga, "NICE Q3 2026 Earnings Call Transcript" (on Webull), https://www.webull.com/news/15866020560724992, 2026-11-04, read 2026-12-23. news
