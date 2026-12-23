# Talkdesk, Associate Solutions Engineer, Mixed Industries (West): research notes for the interview card

- **Tracker:** #23, score 4.0/5, status Applied (applied 2026-12-17 through Greenhouse, per `career-data/data/applications.md` row 23).
- **Report:** `career-data/reports/023-talkdesk-2026-12-17.md`. **Legitimacy:** Proceed with Caution, because of posting age; the role itself looks real (report 023, section G).
- **Posting:** https://job-boards.greenhouse.io/talkdesk2/jobs/8249947 (requisition R0011796, "Remote - United States", department "Solution Engineering & Shared Services"). The public Greenhouse API still returned it on 2026-12-23: first published 2026-10-13, last updated 2026-10-21 ([Greenhouse API](https://boards-api.greenhouse.io/v1/boards/talkdesk2/jobs/8249947)). The posting text itself says it was posted on 10/02/2026 (JD file `career-data/jds/023-2026-12-17_talkdesk_associate-solutions-engineer.md`).
- **Card file:** `career-data/interview-prep/talkdesk-associate-solutions-engineer.md`. **Researched:** 2026-12-23.
- **Research limits:** Glassdoor pages return HTTP 403, so every candidate report here comes from search-result summaries and earlier repo notes. The session's shared web search budget ran out before 1point3acres could be searched. See Coverage.

Suggested card lines:
- **Process in one line:** a virtual recruiter interview, a virtual interview with the hiring manager and/or team, sometimes a director or VP, then the "Challenge/Panel": set up a Talkdesk instance and demo it to a panel against a made-up client's pains, sometimes followed by a sales director; about 4 to 5 conversations over 4 weeks to more than 2 months.
- **Study first:** `demo`, `discovery`, `rounds-solutions`, then `objections` and `agents`.
- **Biggest risk:** the panel demo is the main test and the candidate has never run a sales demo or used a contact center platform; second, the "West" territory against a home in Northern Virginia.
- **Audiences covered:** recruiter-screen, hiring-manager, panel-mixed.
- **Sources:** 6 to 8 Glassdoor reviews (search summaries and an earlier repo note), 0 Blind posts (one appeared in results, not opened), 0 Reddit threads (searched, none found), 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 6 employer pages, 5 news (6 to 8 candidate reports in all, 2 to 4 of them from 2025 or 2026). Not searched: 1point3acres, LeetCode Discuss and Indeed.
- **Evidence strength:** Medium: Talkdesk publishes its steps and several solutions engineering reports agree on the Challenge/Panel demo, but only 2 to 4 reports are from 2025 or 2026 and none is for the Associate title.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Talkdesk's own page gives the order: recruiter, hiring manager and/or team, then "Challenge/Panel" in many roles, then a verbal and a written offer. Solutions engineering reports from 2023 to 2026 say the challenge is a demo you build on a Talkdesk instance and present to a panel. Expect 4 to 5 conversations over 4 weeks to more than 2 months. No report mentions an online test or a coding round.

### Cited Findings
- Talkdesk's hiring page, in order: Prepare; Apply; talk with a recruiter (a virtual interview); talk with the hiring manager and team (a virtual interview with the hiring manager and/or team members); "Challenge/Panel", which many roles include and which gives Talkdesk "a glimpse of you in action!"; Hire (a verbal offer from the recruiter, then a written offer). The page gives no timelines, no format for the challenge, and nothing on AI use (read 2026-12-23; [Talkdesk, Hiring process](https://careers.talkdesk.com/hiring-process)).
- April 2023 (solutions engineering, applied online): a phone screen, then the hiring manager and a director, then a panel; the candidate had a partner for panel prep, a current employee in the role; the process took 4 weeks [candidate reports only] (search summaries read 2026-12-23; [Glassdoor review RVW79512374](https://www.glassdoor.ca/Interview/Talkdesk-Interview-E999845-RVW79512374.htm); the Mexican site's title for the same review gives "4 semanas" and "abr 2023", [Glassdoor MX](https://www.glassdoor.com.mx/Entrevista/Talkdesk-Entrevista-E999845-RVW79512374.htm)).
- February 2025, Montreal, rated difficult: an HR interview with typical getting-to-know-you questions, then the hiring manager. One search summary also puts the instance demo and a possible sales director round in this review; another says its snippet did not describe the panel stage [candidate reports only] (search summaries read 2026-12-23; Glassdoor reviews listed in Coverage).
- 2026, Porto: candidates are invited to set up an instance of Talkdesk and present the product against a fake client's pain points. Another 2026 review: a demo presentation to a panel, and possibly an additional interview with a sales director [candidate reports only] (search summaries read 2026-12-23; Glassdoor reviews listed in Coverage).
- Undated: a process of more than two months with a VP or director round, ending in a cancellation tied to headcount uncertainty; another reviewer complained of a long wait after "hours of work" for a panel demo [candidate reports only] (search summaries read 2026-12-23).
- One report describes a 90-minute case study: a full presentation plus a custom product demo (Porto, 2025 or 2026, date uncertain); a prep site adds that the panel throws curveball questions [candidate reports only] ([Glassdoor, Talkdesk Solution Engineer](https://www.glassdoor.co.uk/Interview/Talkdesk-Solution-Engineer-Interview-Questions-EI_IE999845.0,8_KO9,26.htm), search snippet, via `research_notes/Solutions GTM question bank/se_presales.md`, row SE-18; also `research_notes/Solutions and GTM prep verification/coverage_se_presales.md`, line 90).
- The posting describes no steps (as of 2026-12-17; JD file).

### Inferences
- Plan for: recruiter, hiring manager, maybe a director or VP, the panel demo, maybe a sales director. The demo takes hours of preparation, so ask for the brief, the length and the audience as soon as it is offered.
- The 2023 "partner" who helps you prepare is worth using: ask for a dry run.

### Gaps
- The panel's length, the number of people and whether the instance is a trial account: not found.
- Which details belong to which Glassdoor review is partly uncertain (see Coverage).

## 2. What each round tests

### Takeaway
The recruiter and hiring manager check motivation, communication and coachability. The panel tests a demo that starts from the client's pain, plus calm answers to objections. No report has a coding or design round.

### Cited Findings
- Recruiter: typical getting-to-know-you questions (February 2025) [candidate reports only] (search summary read 2026-12-23). For associate SE roles at Talkdesk and Salesforce, the recruiter asked why solutions engineering, what an SE does, and how you would present to a non-technical audience (repo note `coverage_se_presales.md`, line 87; the Salesforce part of that evidence is partly from 2017 and 2018).
- Hiring manager and director: no question content reported for Talkdesk.
- Panel: a demo against a made-up client's pain points (2025 to 2026 reports); objection handling, for example a prospect whose current system already integrates with Salesforce; describing a complex deal (a 2023 Solutions Engineer review, not the associate title) [candidate reports only] (search summaries read 2026-12-23).
- The posting's bar: support discovery, demos and technical sales; prepare and deliver demos that show measurable business outcomes; document requirements, integration needs, risks and next steps; explain technical concepts in a clear, simple, business-oriented way; a "high level of curiosity, coachability, initiative, and willingness to learn", and a "go- getter attitude"; AI experience "strongly preferred"; familiarity with Salesforce, Zendesk, ServiceNow, Amazon Connect, Genesys, NICE or Five9 "is a plus" (as of 2026-12-17; JD file).
- No coding or design round appears in any Talkdesk or Salesforce associate SE report the site's tally used (as of 2026-12-22; `site/data/interview/se-topics-2.js`, section "junior", now line 908). This session's reports agree: the 2023, 2025 and 2026 accounts list each step and none includes code [candidate reports only].

### Inferences
- The panel likely scores three things: discovery before the demo, a demo built around the client's pain with one measurable outcome, and composure under objections.

### Gaps
- No scoring rubric found.

## 3. Reported questions and follow-up depth

### Takeaway
Only a few real questions are on record, and none of them says how far the follow-ups went.

### Cited Findings
- Recruiter or hiring manager, February 2025: "What do you understand about CXA?" (the review was rated difficult) [candidate reports only] (search summary read 2026-12-23). Follow-ups: not reported.
- Panel, playing the buyer during the demo: "My current system already integrates with Salesforce. Why is yours better?" (2026, Porto, per an earlier repo note; this session's summary showed no date) [candidate reports only] (search summary read 2026-12-23; `research_notes/Solutions GTM question bank/se_presales.md`, row SE-17). Follow-ups: not reported.
- Solutions Engineer, Singapore, undated: your personal goals; why Talkdesk; why this role [candidate reports only] (`se_presales.md`, row SE-O6, from a Glassdoor snippet). Follow-ups: not reported.
- Panel, 2023, Solutions Engineer title: describe a complex deal and how you went about it [candidate reports only] (search summary read 2026-12-23). Follow-ups: not reported.
- Demo brief, 2026: set up a Talkdesk instance and present the product against a fictional client's pain points [candidate reports only] (search summary read 2026-12-23).
- Likely questions from the posting and report 023 [inferred from JD]:
  - Why solutions engineering, why Talkdesk, and why an associate role with your years of experience?
  - Explain an AI agent, or a model's limits, to a contact center director who is not technical.
  - Tell us about a time you learned a new technology fast, and about feedback that changed how you work (coachability).
  - How would you run discovery with a contact center that wants to automate calls?
  - How would you position Talkdesk against Genesys, NICE, Five9 or Amazon Connect?
  - What would you document after a discovery call?
- Likely follow-up chain for the CXA question [inferred from JD, not reported]: how an agent differs from a scripted bot or phone menu; how guardrails and the hand-off to a human work; how you would show the result in reporting.

### Inferences
- Prepare a 60-second answer on CXA in Talkdesk's own words (section 5), then one concrete example of an agent handling a call end to end.

### Gaps
- No report records the depth of follow-ups in any round. 1point3acres was not searched; Blind had one Talkdesk post in search results, not opened.

## 4. The demo round and the Associate SE program

### Takeaway
The associate job is a developmental pre-sales seat: you support senior SEs and AEs on discovery, demos, use cases and documents while you learn the platform. The interview mirrors it: you build and present a Talkdesk demo for a made-up client.

### Cited Findings
- The posting calls it "an early-career technical sales role" and "a developmental role for high-potential early talent". The Solutions Engineering organization is "the technical and business advisory arm of the Go-to-Market team". Associates work with experienced SEs, Account Executives, Customer Success, Product Management, Engineering, Marketing, Value Advisory, Enterprise Architecture, AI Solutions Engineering, Partner Engineering, Proposal Management and Demo Engineering (as of 2026-12-17; JD file).
- Duties: discovery, demos and technical sales activities; customer demos, use cases, presentations, follow-up materials and technical documentation; customer meetings, AI workshops, deal reviews and enablement; competitive positioning; demo assets and reusable content; training, mentorship and certifications; travel "as needed" (as of 2026-12-17; JD file).
- Knowledge to build: Talkdesk's AI Platform, cloud contact center technology, customer service workflows, reporting, integrations, workforce engagement and automation (as of 2026-12-17; JD file).
- Pay: "Pay Range (OTE): $124,000 to $164,000"; equity and "short term incentives of either bonus or commission" by level and role; base not posted (as of 2026-12-17; JD file). A sibling "Associate Solutions Engineer - Commercial" posting shows the same range (search result read 2026-12-23; [The Ladders](https://www.theladders.com/job/associate-solutions-engineer-commercial-talkdesk-virtual-travel_87311137)).
- Demo round evidence: section 1.

### Inferences
- A good demo for this panel: five discovery questions first, then about 10 minutes showing an AI agent taking a common call (for example order status), a hand-off to a human with context, and the reporting view, closing on one number the client cares about. Report 023 section F sketches the same plan.

### Gaps
- Program length, cohort size and the path to full Solutions Engineer: not found.

## 5. Talkdesk's AI products

### Takeaway
Talkdesk now sells itself as Customer Experience Automation (CXA): coordinated AI agents across the whole customer journey, built on the Talkdesk Data Cloud, with guardrails and human oversight. In 2026 it added Automation Flows, proactive outbound agents, Agent Builder, Voyager for long journeys and an AI analytics product.

### Cited Findings
- CXA launch: a platform that automates full customer journeys with coordinated AI agents instead of disconnected bots; prebuilt agents, including one for high-volume outbound voice campaigns; a Discover, Build, Orchestrate, Measure cycle; guardrails against hallucinations and for policy compliance; human-in-the-loop oversight; the Talkdesk Data Cloud unifies transcripts, recordings, messages and CRM data. Industries: healthcare, financial services, retail, utilities and government, with travel in the boilerplate. More than half of customers already use CXA capabilities, naming BankUnited, Ouro Global, United Rentals, Memorial Healthcare, Michaels and TEKA. Products named: Talkdesk Data Cloud, CXA, AI Gateway, Copilot, Autopilot, Navigator, Agentic Outbound, Talkdesk Voyager. (Review, 2026-12-23: the release text itself names the Data Cloud, AI Gateway, Copilot and the outbound agent; the other names come from the site menu on the same page, and Voyager launched on 2026-11-12.) The CEO and founder, Tiago Paiva, is quoted: "CXA ends that tradeoff." (as of 2025-06-11; [Talkdesk press release](https://www.talkdesk.com/news-and-press/press-releases/talkdesk-cxa/)).
- February 2026: Automation Flows, an orchestration engine for workflows across back-end systems, and Autopilot agentic AI extended to email (as of 2026-02-23; search summary of [GlobeNewswire](https://www.globenewswire.com/news-release/2026/02/23/3242832/0/en/talkdesk-extends-agentic-ai-with-cross-system-business-workflow-automation.html)).
- May 2026: proactive agents that start conversations on voice and digital channels; retail uses include abandoned carts and product recalls, banking uses include pre-qualifying borrowers, deposit offers and early collections outreach. The publication was skeptical about the thin line between helpful outreach and AI spam calls (as of 2026-05-27; search summary of [TNW](https://thenextweb.com/news/talkdesk-proactive-ai-agents-retail-financial-services)).
- June 2026: Agent Builder builds customer-facing agents from plain-language instructions; it creates, tests, diagnoses and validates an agent before it meets a customer; after a human approves deployment, the agent is monitored, evaluated and governed in the CXA Operations Center (as of 2026-06-23; search summary of [GlobeNewswire](https://www.globenewswire.com/news-release/2026/06/23/3316084/0/en/talkdesk-ends-the-guesswork-in-deploying-customer-facing-ai-agents.html); the page itself returned 403).
- Later 2026 releases by title: bank branch as an AI advisory hub (Aug 18); a Leader in two IDC MarketScape assessments (Aug 21); expanded Microsoft partnership for enterprise contact centers (Sep 10); commerce orchestration on the retail floor (Sep 15); a Leader in the 2026 Gartner Magic Quadrant for CCaaS (Oct 22); automating long-horizon customer journeys, with Voyager labeled new (Nov 12); Life Sciences Experience Cloud (Nov 16); AI-driven customer experience analytics, with Insights labeled new (Dec 10). The page banner reads "Talkdesk crosses $100M AI ARR for CXA!", a company claim (read 2026-12-23; [Talkdesk press releases](https://www.talkdesk.com/news-and-press/press-releases/)).

### Inferences
- For the demo, Autopilot (a self-service agent) plus Copilot (help for the human agent) plus reporting is the simplest story that touches CXA's main claims.

### Gaps
- What each product does in detail (Navigator, AI Gateway, Agentic Outbound): not read.

## 6. Values and the behavioral round

### Takeaway
Talkdesk names five values on its careers site. The posting's behavioral bar is curiosity, coachability and a go-getter attitude.

### Cited Findings
- Values as named: COURAGEOUS INNOVATION ("We pursue bold ideas to transform customer experiences and lead the way in innovation."); CUSTOMER OBSESSED; DIVERSITY, EQUITY & INCLUSION; TRUST AND TRANSPARENCY; COMMUNITY AND ENVIRONMENTAL GIVING (page published 2026-11-10, read 2026-12-23; [Talkdesk careers, About](https://careers.talkdesk.com/about)).
- The posting's company text describes a team of "courageous innovators" that is "customer-obsessed", building "AI-first solutions" with empathy, trust and transparency at the center. The ideal candidate is "curious, coachable, customer-focused, technically minded" (as of 2026-12-17; JD file).
- The hiring page calls interviews "a two-way street" and says "Come with questions." (read 2026-12-23; [Hiring process](https://careers.talkdesk.com/hiring-process)).

### Inferences
- Prepare one story each for: learning something new fast (curiosity), taking hard feedback and changing (coachability), putting a customer's need first (customer obsessed), and an honest "I don't know yet" (trust and transparency).

### Gaps
- No behavioral rubric or named competencies found.

## 7. Company facts, news 2025 to 2026, and the team

### Takeaway
Talkdesk is a private contact center software (CCaaS) company of about 1,300 people in 19 countries, a Gartner Magic Quadrant Leader in 2025 and 2026, now selling AI agents under the CXA name. Its documented layoffs were in 2022 and 2023; none is confirmed for 2025 or 2026.

### Cited Findings
- About 1,300 employees in 19 countries; "remote-friendly", with autonomy over where and how people work (page published 2026-11-10; [About](https://careers.talkdesk.com/about)). Third-party headcount estimates differ: 1,050 with a 7.2% change over a year (UnifyGTM, 2026-04-22) and 1,661 (Built In, 2026-04-04) (search summary read 2026-12-23; [UnifyGTM](https://www.unifygtm.com/insights-headcount/talkdesk)).
- 2025 Gartner Magic Quadrant for CCaaS: a Leader for the fifth time; coverage says it returned from Visionary the year before; the other Leaders were NiCE, Genesys, AWS and Five9 (search summaries only; the Talkdesk release does not name them, review 2026-12-23); Gartner cited "AI service orchestration" and "high service availability" (as of 2025-09-10; [Talkdesk release](https://www.talkdesk.com/news-and-press/press-releases/2025-gartner-mq-for-ccaas/) and search summaries). 2026: a Leader again (as of 2026-10-22; [press releases](https://www.talkdesk.com/news-and-press/press-releases/)); a headline calls it the sixth time (search result title, citybiz; page returned 403).
- The posting's boilerplate also claims seven consecutive years on the Forbes Cloud 100 and Leader placements in G2 grids for AI Agents and Contact Center (as of 2026-12-17; JD file).
- Layoffs: a third round in under 14 months was reported in September 2023, after rounds in 2022 and early 2023 (as of 2023-09-26; [TechCrunch](https://techcrunch.com/2023/09/26/talkdesk-conducts-third-round-of-layoffs-in-less-than-14-months/)); the company was once valued at $10 billion (older source, 2023, still true as history; [IBTimes](https://ibtimes.com/once-valued-10b-talkdesk-cuts-staff-third-round-layoffs-since-last-year-report-3713241)). No 2025 or 2026 layoff announcement was found; one anonymous employee review dated 2026-01-09 describes people let go the same day (search summary read 2026-12-23; one account, unverified).
- The team: "Solution Engineering & Shared Services" department; title "Mixed Industries (West)", a sales territory; the posting says "Remote - United States" with no residence rule; the form asks whether you reside "in the hiring region" without defining it (as of 2026-12-17; report 023 and JD file).

### Inferences
- A company that names AI ARR on its press page will want associates who can tie a demo to a business number.

### Gaps
- Funding or valuation news in 2025 or 2026: none found. The 2026 Gartner placement details: not read.

## 8. Five questions to ask

### Takeaway
Ask about the territory's hours, the first six months, which products lead in this segment, how associates are measured, and the path to Solutions Engineer.

### Cited Findings
- Facts behind them: the "(West)" territory and the region question (report 023); the developmental role and certifications (JD file); CXA, Agent Builder and the 2026 launches (section 5); OTE with bonus or commission (JD file); the reported Salesforce-integration objection (section 3).

### Inferences
1. "The title says Mixed Industries (West). Which time zone do the AEs and customers work in, and how does someone based in Northern Virginia cover it?"
2. "What does an associate do alone in the first six months, and what is still shadowing? Which certifications do you expect, and by when?"
3. "In Mixed Industries deals right now, which CXA pieces lead the conversation: Autopilot, Copilot, Agent Builder or Automation Flows?"
4. "How is an associate measured: team quota, demos delivered, certifications? And how is the $124,000 to $164,000 OTE split between base and variable?"
5. "When a prospect already runs Salesforce with a contact center tool built in, how does the team win? What does the path from associate to Solutions Engineer usually look like?"

### Gaps
- None.

## 9. Site topics to study, and topics the site lacks

### Takeaway
Study the demo, discovery and the solutions engineer round guide first. Coding and system design can be skipped, with evidence from the reports. The contact center domain and Talkdesk's products are not on the site.

### Cited Findings
- Evidence for each pick: sections 1 to 4. Skip evidence: no coding or design round in any Talkdesk or Salesforce associate report (`site/data/interview/se-topics-2.js`, section "junior", now line 908; this session's 2023 to 2026 reports, section 2), and the posting asks for no coding (JD file).
- A search of `site/data/` on 2026-12-23 found no mention of CCaaS, IVR, Genesys, Five9 or Amazon Connect, and "contact center" only in an AWS throughput example. The site does have a discovery role-play about a clinic's call center whose contract is ending (`site/data/interview/se-scenarios.js`), which fits Talkdesk's healthcare focus.

### Inferences
More important, in this order:
1. `demo` (The mock demo): the Challenge/Panel.
2. `discovery` (Discovery: what does the customer need?): the demo must start from the client's pain.
3. `rounds-solutions` (Solutions engineer interviews, round by round): the loop, including its junior SE part.
4. `objections` (Objections, competitors and salespeople): the Salesforce-integration question and the competitors the posting names.
5. `explain` (Explain it in plain words): a stated requirement.
6. `agents` (Agents that act, and their limits): CXA is agents; "What do you understand about CXA?".
7. `roleplay` (The interviewer plays the customer): the panel plays the client.
8. `why` (Why this job, and why them?): why an associate role, why Talkdesk.
9. `stories` (Stories: mistakes, conflict, bad news): coachability and feedback stories.
10. `project` (Walk me through your project): the hiring manager round.
11. `recruiter` (The recruiter call): the region question and OTE.

Less important:
- `aieval` (testing agents before launch, as Agent Builder does), `rag` (agents that answer from a knowledge base), `crm-data` and `design-connect` (CRM integrations), `api`, `pilot` (proofs of concept and business cases), `writing` (follow-up materials and documentation), `leader` (a director, VP or sales director round), `vague`, `onboarding`, `metrics`, `questions`, `offer` (OTE split), `ai-tools` (it covers Talkdesk's BrightHire recording).

Can skip, with evidence:
- `code-puzzle`, `code-data`, `code-read`, `tests`: no coding round or online test in any report from 2023 to 2026, and the posting asks for no code [candidate reports only] (section 2).
- `design-how`, `design-blocks`: no design round in any report (same evidence).

Not on the study list: networking, Linux, cloud and data center topics. They are outside the posting, with no reports either way.

Not on the site yet: contact center basics (phone menus and IVR, queues and routing, workforce engagement, quality management, average handle time, first contact resolution, CSAT); Talkdesk's product map (CXA, Autopilot, Copilot, Agent Builder, Automation Flows, Navigator, Voyager, Data Cloud, AI Gateway, Insights); how Genesys, NICE, Five9 and Amazon Connect compete; OTE and quota basics for an associate SE.

### Gaps
- None beyond the missing topics.

## 10. Risks for this candidate

### Takeaway
The panel demo is the main test, and the candidate has no sales demo or contact center background. The West territory and the region answer need a clear, honest line. No clearance or citizenship wording appears.

### Cited Findings
- No sales, demo or contact center platform experience in the CV; the panel demo is the main interview test (report 023, section B gaps 1 and 2).
- Region: the title says "(West)"; the form asks "Location & Relocation Status." with four choices, from living in the hiring region to not being open to relocation, and asks for the state of residence. The posting says "Remote - United States" and neither the posting nor the form defines the region (as of 2026-12-23; [Greenhouse API](https://boards-api.greenhouse.io/v1/boards/talkdesk2/jobs/8249947?questions=true), report 023).
- Pay is OTE only, with bonus or commission inside it; base not posted (JD file).
- Posting age: first published 2026-10-13, last updated 2026-10-21, still live 2026-12-23 (Greenhouse API).
- Process length: 4 weeks to more than 2 months, and one undated report of a cancellation over headcount [candidate reports only] (section 1).
- Interviews are recorded and transcribed with BrightHire when the candidate consents; the form says declining will not affect the candidacy (form question).
- Clearance or citizenship: none in the posting (JD file).

### Inferences
- Before the recruiter call, decide what hours and travel you can cover for a Western territory, and say it plainly if asked.
- Bring the AI depth as the edge: the panel will hear many associates who cannot explain how an agent works.

### Gaps
- Whether "hiring region" means the US or the Western states: not found.

## 11. Rules on AI tool use and recording during interviews

### Takeaway
Talkdesk prints no rule on candidates using AI tools. It records and transcribes interviews with BrightHire, with consent.

### Cited Findings
- The hiring page says nothing on candidate AI use (read 2026-12-23; [Hiring process](https://careers.talkdesk.com/hiring-process)).
- The application form asks consent to "record and transcribe interviews" with BrightHire and says "Declining will not affect your candidacy." (as of 2026-12-17; application draft 023, question 14; report 023 section G). The site's `ai-tools` text describes the same form (`site/data/interview/se-topics-2.js`, line 168).

### Inferences
- Do not run your own notetaker in these interviews; Talkdesk already records them.

### Gaps
- Whether AI help is allowed while preparing the demo: not stated. Ask.

## Coverage

- **Candidate reports counted (6 to 8):** Glassdoor accounts seen through search summaries and an earlier repo question bank, 6 to 8 distinct reviews: April 2023 (RVW79512374, solutions engineering, 4 weeks); a 2023 Solutions Engineer review with the complex-deal question (possibly the same review); February 2025 Montreal (CXA question); 2026 Porto (instance demo and the Salesforce-integration objection); a 90-minute case in Porto (2025 or 2026, possibly the same Porto review); a 2026 review with a panel demo and a sales director (one summary merges it with Montreal); an undated review (more than 2 months, VP or director round, cancellation); an undated Singapore review (goals, why Talkdesk). Review pages seen in results: [RVW79512374](https://www.glassdoor.ca/Interview/Talkdesk-Interview-E999845-RVW79512374.htm), [RVW65651503](https://www.glassdoor.com.au/Interview/Talkdesk-Interview-E999845-RVW65651503.htm), [RVW94934805](https://fr.glassdoor.be/Entretien/Talkdesk-Entretien-E999845-RVW94934805.htm), [RVW45378591](https://www.glassdoor.ie/Interview/Talkdesk-Interview-E999845-RVW45378591.htm); which detail belongs to which review is uncertain except for RVW79512374. Blind 0 read (one post appeared in results, not opened). Reddit 0 (a search found none). LeetCode Discuss 0 and Indeed 0: not searched on their own. 1point3acres 0: not searched, because this session's web search budget ran out. **From 2025 or 2026: 2 to 4** (Montreal 2025 and Porto 2026 for sure; the 90-minute case and the other 2026 account if they are separate reviews).
- **Employer pages (6):** hiring process, About (values), the posting and its Greenhouse API record, CXA release, 2025 Gartner release, press release list. **News (5):** GlobeNewswire 2 (search summaries), TNW, TechCrunch (2023), IBTimes (2023); plus third-party headcount pages.
- **Where intel is sparse:** what the recruiter, hiring manager and director ask; the panel's length and scoring; follow-up depth everywhere; the associate program's structure. Next searches when budget allows: "Talkdesk 面经", "Talkdesk 面试 solutions engineer", Blind "Talkdesk SE", the full Glassdoor Associate SE page.
- **Disagreement with the study site:** none on substance. The site's practice item on "Challenge/Panel" (`site/data/interview/se-practice.js`, line 272) says "You don't know more than that"; for solutions engineering roles, 2025 and 2026 reports add that the challenge is a demo built on a Talkdesk instance for a fictional client, so the practice answer could say so. The site's "four weeks to more than two months" and "no coding or design round" match this research.
- **Missing site topics:** contact center basics, Talkdesk's product map, CCaaS competitors, OTE and quota basics.
- **Skip check (owner rule of 2026-12-23):** coding, online tests and system design are tagged Can skip with cited evidence (reports from 2023 to 2026 that list every round, the site's own tally, and a posting with no coding). Everything else the posting needs stays on the list.

## Review pass (2026-12-23)

Fetch rule (coordinator, 2026-12-23): Glassdoor, Blind, Indeed, LinkedIn and Reddit may not be read directly. The Blind findings above were read before that rule and count as not re-read: blocked. The Glassdoor findings come from search summaries; the shared web search budget ran out before they could be searched again, so the review could not re-check them.

- The posting is still open (Greenhouse API, HTTP 200, read 2026-12-23): first published 2026-10-13, updated 2026-10-21; the text says it was posted on 10/02/2026 and that the window "is expected to close at least 5 days from the posting date", so there is no closing date. Location "Remote - United States", office "USA (Remote)"; "West" appears only in the title. Pay: OTE $124,000 to $164,000; by level and role, equity and a bonus or commission may come on top; no base is posted (as of 2026-12-23; [Greenhouse API](https://boards-api.greenhouse.io/v1/boards/talkdesk2/jobs/8249947?pay_transparency=true&questions=true)).
- Form questions, as posted (read 2026-12-23; same API record): work authorization, state or province of residence, "Location & Relocation Status." with four choices, visa sponsorship, and the BrightHire consent. No answers are recorded here.
- Talkdesk pages re-read on 2026-12-23: the hiring process page (six steps; many roles include a challenge or panel; a verbal, then a written offer), the About page (published 2026-11-10; 1,300 employees in 19 countries; five values), the press list (2026 Gartner Leader on 2026-10-22; Microsoft on 2026-09-10; Voyager on 2026-11-12; Insights on 2026-12-10; a banner claiming $100M AI ARR for CXA), the 2025 Gartner release (fifth year as a Leader), and Talkdesk's own Agent Builder release of 2026-06-23 (agents are tested before launch and approved by a human operator): [Agent Builder](https://www.talkdesk.com/news-and-press/press-releases/agent-builder/), [Voyager](https://www.talkdesk.com/news-and-press/press-releases/voyager/), [Insights](https://www.talkdesk.com/news-and-press/press-releases/talkdesk-insights/).
- TNW, 2026-05-27, read directly: the proactive agents article warns the line between a helpful agent and an AI spam call is thin.
- Built In, read directly: the Associate Solutions Engineer, Commercial listing was posted on 2026-06-10 and removed on 2026-07-03, with the same OTE range ([Built In](https://builtin.com/job/associate-solutions-engineer-commercial/9723755)).
- The Talkdesk board lists 43 jobs today; this is its only associate solutions engineer posting (read 2026-12-23).

