# Telnyx, Forward Deployed Engineer, GTM (RevOps) (tracker #156): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/telnyx-forward-deployed-engineer-gtm-revops.md`. Inputs read: evaluation report `career-data/reports/156-telnyx-2026-12-23.md`, JD file `career-data/jds/156-2026-12-23_telnyx_forward-deployed-engineer-gtm-revops.md`, the shared brief, `site/data/subjects.js`, `site/data/paths.js` (study sheets `fde` and `gtm`), and a grep of `site/data/` (the site says nothing about Telnyx). Repo notes that mention Telnyx: `research_notes/Solutions GTM question bank/jd_depth.md` (puts this job in the FDE group by title but says its work is RevOps tooling) and `research_notes/Online assessments and screening tests/employers-p-to-z.md` (found nothing on Telnyx tests).

- Posting: Greenhouse job 8240985003, requisition 790, posted 2026-12-21, "United States; Brazil; London, United Kingdom; Canada; Dublin, Ireland"; board office tags "United States - Remote" and "Dublin Office"; pay not posted; the form asks salary expectations with currency, work authorization, sponsorship and an OFAC sanctioned-country question (as of 2026-12-23; [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003), [Greenhouse API list](https://boards-api.greenhouse.io/v1/boards/telnyx54/jobs), report 156).
- Legitimacy: High Confidence (report 156, section G).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Telnyx publishes no hiring process on its careers page or in this posting. Candidate reports for engineering and support roles describe 3 to 4 steps: a recruiter call, one or two technical steps (a practical take-home of about a week, live coding, or a system design round), and a team or manager conversation, over about 4 weeks or a little more. No report covers a forward deployed or RevOps role.

### Cited Findings
- The careers page describes no interview steps, assessments, take-home or timeline; it says only that each role links to its application and that roles are remote, hybrid or office-based as each listing states (as of 2026-12-23; [Telnyx careers](https://telnyx.com/careers)).
- Software Engineer, Dublin, review dated 2026-05-14: three rounds in total, "first is recruiter, then technical, then team fit"; the system design round was the longest; negative experience, no offer [candidate reports only] (as of 2026-05; Glassdoor search-result summary. Glassdoor blocked direct reading (HTTP 403), so the review ID behind each summary was not confirmed; Telnyx review pages found include [RVW96151051](https://www.glassdoor.co.nz/Interview/Telnyx-Interview-E841349-RVW96151051.htm) and [RVW88815615](https://www.glassdoor.ie/Interview/Telnyx-Interview-E841349-RVW88815615.htm)).
- Product Support Engineer, 2025: a call with the recruiter, then about a week later a team interview and a brief interview with the team's manager [candidate reports only] (as of 2025; [Glassdoor Product Support Engineer page](https://static.glassdoor.ie/Interview/Telnyx-Product-Support-Engineer-Interview-Questions-EI_IE841349.0,6_KO7,31.htm), search summary).
- Technical Product Support Engineer, March 2025: an emailed technical assignment: open a packet capture (.pcap) file, troubleshoot a call problem, then draft a customer email with the fix [candidate reports only] (as of 2025-03; Glassdoor search summary, same page as above).
- Dublin, January 2024, applied through a recruiter: "The process took 4 weeks" [candidate reports only] (as of 2024-01; [Glassdoor RVW83733421](https://www.glassdoor.ca/Interview/Telnyx-Interview-E841349-RVW83733421.htm)).
- A Chicago candidate said the process took more than 1 month (undated) [candidate reports only] (Glassdoor search summary).
- Python developer, Dublin (undated): a coding challenge built on a real problem Telnyx had faced, with about a week to submit [candidate reports only] ([Glassdoor Python Developer page](https://www.glassdoor.ca/Interview/Telnyx-Python-Developer-Interview-Questions-EI_IE841349.0,6_KO7,23.htm), search summary).
- Backend API Engineer (undated): live coding of a simple GenServer (an Elixir construct), API design and monitoring; another candidate used their own open-source code as the exercise and got design questions mostly about APIs. Glassdoor's summary showed 100% positive experiences for that title against a 47.5% company average [candidate reports only] ([Glassdoor Backend API Engineer page](https://www.glassdoor.com/Interview/Telnyx-Backend-API-Engineer-Interview-Questions-EI_IE841349.0,6_KO7,27.htm), search summary).
- Undated: friendly engineers asked technical questions and some live coding, plus a part with a manager "digging into my past experiences, future plans" [candidate reports only] (Glassdoor search summary).
- Older: Senior Front End Developer, 2019: phone screen, then an at-home technical test; details of the last stage arrived the day before; Python engineer, US, June 2018: a coding challenge graded with test input and output files, no offer [candidate reports only; older sources, kept only to show the take-home habit is long-standing] (2019: Glassdoor search summary, review ID not confirmed; 2018: [Jointaro](https://www.jointaro.com/interviews/companies/telnyx/experiences/python-engineer-united-states-june-23-2018-no-offer-negative-efa37159/)).
- Several reviews mention slow or no feedback after interviews; one Dublin candidate in 2024 was invited to a technical interview without first speaking to a recruiter and later got a generic rejection [candidate reports only] (Glassdoor search summaries).

### Inferences
- Likely loop for this seat: recruiter call (remote status, pay in USD, work authorization), hiring manager from RevOps or GTM engineering, one technical step (a practical take-home on an agent or API integration, or live coding plus an agent system design), then a team or manager fit talk. About 3 to 4 conversations over 4 to 5 weeks. This is built from other roles' reports plus the JD; no report covers this role.
- The JD's "prototype in days" and "production software engineering with AI as a core primitive" make a build exercise more likely than a slide case.

### Gaps
- No report for any Telnyx forward deployed, GTM or RevOps role. No published time to offer.
- Whether the technical step is a take-home or live, and whether AI tools are allowed in it: no reports either way.

## 2. What each round tests (reports counted in Coverage)

### Takeaway
Reports show three things Telnyx checks in technical people: practical code on a realistic problem (not puzzles in the reports found), how you debug production issues, and design of APIs and systems. Support roles also get telecom basics (SIP, VoIP). The behavioral side is about work ethic, problem solving and ownership.

### Cited Findings
- Recruiter call: background and logistics; one 2024 Dublin candidate skipped it entirely [candidate reports only] (Glassdoor search summaries). For this job the form already asked salary expectations "include type of currency" (report 156).
- Technical, practical: a take-home on a real Telnyx problem with about a week to submit (Python developer); live coding of a simple GenServer, API design and monitoring (Backend API Engineer) [candidate reports only] (Glassdoor pages cited in section 1).
- Technical, production debugging: "Describe in detail a production environment [problem] you have solved"; a .pcap call-troubleshooting assignment plus a customer email (support roles) [candidate reports only] (Glassdoor search summaries, 2025 and undated).
- Telecom knowledge: "a simple question about SIP protocol" and VoIP for support roles [candidate reports only] (Glassdoor search summary, undated).
- System design: the longest round in the May 2026 software engineer loop [candidate reports only] (Glassdoor search summary, 2026-05).
- Behavioral: one reviewer said the interview "focused a lot about work ethic and problem solving" [candidate reports only] (Glassdoor search summary, undated).
- The JD's own bar: "3+ years building backend services in Python, with strong SQL"; "Production experience with multi-step AI agents that call tools and manage state, not single-shot API wrappers"; Docker, Kubernetes and CI/CD for your own services; third-party APIs "(auth, rate limits, retries, data normalization)"; judgment on "external side effects like outreach and spend"; "you deploy your own code, investigate your own incidents, and tie your work to revenue outcomes" (as of 2026-12-21; [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003)).

### Inferences
- For this seat the technical step will most likely probe an agent that acts on the CRM and on outreach: tool calling, state, retries and rate limits, idempotent sends, approval gates, and how you measure it against pipeline. This is inferred from the JD and the GTM AI posting in section 6, not reported.
- Telecom depth: support candidates got SIP questions; for this RevOps seat telecom is a bonus in the JD, so expect at most "what do our customers buy" level questions. No reports either way.

### Gaps
- No report shows a RevOps case, a SQL test or a CRM data exercise at Telnyx.

## 3. Reported questions and follow-up depth

### Takeaway
Reported Telnyx questions are few and short on follow-ups. The richest chains are the support assignment (find the fault in a call capture, then explain it to the customer in writing) and the 2026 system design round, which ran longest. 1point3acres (一亩三分地) and other Mandarin sources returned no Telnyx posts.

### Cited Findings
- "Describe in detail a production environment [problem] you have solved" (support or ops role, undated). Follow-up depth: not reported [candidate reports only] (Glassdoor search summary).
- A simple question about the SIP protocol, and VoIP (support role, undated). Follow-up depth: not reported [candidate reports only] (Glassdoor search summary).
- "What do you like and not like about Python?" (Python role, undated). Follow-up depth: not reported [candidate reports only] (Glassdoor search summary).
- Live coding a simple GenServer, then API design, then monitoring (Backend API Engineer, undated). The chain went from code to design to operations, but depth inside each is not reported [candidate reports only] ([Glassdoor](https://www.glassdoor.com/Interview/Telnyx-Backend-API-Engineer-Interview-Questions-EI_IE841349.0,6_KO7,27.htm), search summary).
- Technical assignment: open a .pcap, troubleshoot a call problem, then write the customer email with the fix (Technical Product Support Engineer, 2025-03). Follow-up went from the diagnosis to the written explanation [candidate reports only] (Glassdoor search summary).
- System design was the longest round (Software Engineer, Dublin, 2026-05). Follow-up depth: not described [candidate reports only] (Glassdoor search summary).
- Mandarin sources: a search for "Telnyx 面经" returned no interview posts on 1point3acres, Nowcoder, Zhihu or Maimai (search run 2026-12-23).

### Inferences (questions [inferred from JD], with likely follow-up chains)
- "Walk me through an agent you shipped that acts, not just suggests." Likely follow-ups: what state it keeps and where; what happens on a tool error halfway; how a human approves risky actions; what you log for an audit [inferred from JD].
- "A CRM or enrichment API returns 429 errors during a bulk run. What do you do?" Likely chain: exponential backoff with jitter and honoring Retry-After; then "how do you stop a retry from sending the same email twice" (idempotency keys, an outbox table, dedupe on a message key); then "how do you alert on it" [inferred from JD].
- "How would you detect developer buying signals?" Likely chain: which sources (sign-ups, API usage spikes, docs visits, GitHub activity, third-party platforms named in the JD); how to score and route them; how to prove the signal predicts pipeline [inferred from JD].
- "How do you evaluate a non-deterministic agent before and after launch?" Likely chain: a labeled test set and graders; online A/B tests with a fixed metric; model comparisons on cost and latency; guardrails for spend and outreach [inferred from JD].
- "Tell me about an incident in something you owned." Likely chain: how you found it, the fix, what you changed so it cannot recur, and how you told the users [inferred from JD and the reported production-issue question].

### Gaps
- No follow-up chains are reported for any GTM, RevOps or FDE interview at Telnyx.

## 4. Values and the behavioral round

### Takeaway
Telnyx publishes no named list of values. Its careers page describes the culture in phrases: one global team, trust, no bureaucracy, a low-ego culture, and freedom to try AI tools. The JD's behavioral bar is ownership: deploy your own code, own your incidents, tie work to revenue, and work through ambiguity with non-technical people.

### Cited Findings
- Careers page wording: the heading "How we work: One global team, real trust, room to experiment"; employee quotes about "no bureaucracy", "You're trusted to make the call", "think bigger, learn faster", a "low-ego culture", and freedom to test AI tools that "might reshape how we work"; no named value list (as of 2026-12-23; [Telnyx careers](https://telnyx.com/careers)).
- The about page lists approach headings, not values: "Long-running experience", "Global reach", "Problem-solving mindset" (as of 2026-12-23; [About Telnyx](https://telnyx.com/about-us)).
- A third-party profile lists four values (innovation, collaboration, customer focus, continuous improvement); it is an aggregator and not confirmed by Telnyx (as of 2026-12-23; [Teal profile](https://tealhq.com/company/telnyx)).
- JD: "High ownership: you deploy your own code, investigate your own incidents, and tie your work to revenue outcomes"; "Comfort with ambiguity and with working directly with non-technical stakeholders to find the right problem" (as of 2026-12-21; [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003)).
- One reviewer said interviews "focused a lot about work ethic and problem solving" [candidate reports only] (Glassdoor search summary, undated). An employee review describes the engineering culture around ownership, impact and growth ([Glassdoor employee review](https://www.glassdoor.com/Reviews/Employee-Review-Telnyx-E841349-RVW94357922.htm), search summary).

### Inferences
- Stories that fit: an agent with a human approval step and its guardrails; a production problem you traced and fixed; a time you sat with non-technical users and changed what you built; a cost or latency cut you measured. The card should not use a value list from an aggregator.

### Gaps
- No report describes a separate values or behavioral round at Telnyx.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Telnyx is a Chicago-founded, privately held communications and AI infrastructure company that says it owns its network, edge compute and GPUs and is profitable. In 2026 it pushed hard into voice AI: a Telarus distribution deal, LiveKit hosting, WhatsApp calling, Edge Compute, and a stream of model and MCP releases through December 2026. The role sits in the RevOps team (Greenhouse department "Business Operations"), which runs Salesforce and the agents that serve Sales, Marketing and Customer Success.

### Cited Findings
- What it sells: three families on the homepage: AI and Compute (Serverless Inference, B300 GPUs, AI Gateway, speech-to-text, text-to-speech, AgentSDK, Edge Compute), Voice and Messaging (Voice API, SIP Trunking, Messaging, Email API, Voice AI agents, Numbers, Verify API, WebRTC) and Wireless and IoT (IoT SIM, eSIM, Mobile Voice), plus networking (Cloud VPN, Global IP, Private Wireless Gateways, WireGuard) and runtime pieces such as CPU sandboxes, storage and MCP servers (as of 2026-12-23; [telnyx.com](https://telnyx.com/)).
- Network claims: "A licensed carrier that owns the network, the edge compute and the GPUs"; carrier infrastructure licensed in 39 countries, numbers in 180 (review, 2026-12-23: the home page and the global communications page now say "carrier licenses in 30+ countries"; use that); 24 points of presence on a private backbone; 600 roaming partners; eight B300 GPU sites (as of 2026-12-23; [telnyx.com](https://telnyx.com/)). Older pages give smaller numbers: "30+ markets" on the careers page and "17 multi-cloud points of presence" on the about page (as of 2026-12-23; [careers](https://telnyx.com/careers), [about](https://telnyx.com/about-us)); treat the homepage as newest.
- Customers named on the homepage include Cisco, OpenAI, Microsoft, IBM, ServiceNow and Zillow (21 named in all); compliance claims SOC 2 Type II, ISO 27001, ISO 27701, HIPAA with a BAA available, GDPR (as of 2026-12-23; [telnyx.com](https://telnyx.com/)).
- Profitability: the posting says "we're proud to stand as a financially stable and profitable company" (as of 2026-12-21; [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003)).
- Founding and leaders: founded in 2009 by David Casem and Ian Reither; David Casem is co-founder and CEO, and Wellfound lists Ian Reither as co-founder and COO; headquarters listed in Chicago on Wellfound and in Austin on Built In (third-party profiles; as of 2026-12-23; [Wellfound](https://wellfound.com/company/telnyx), [TechTarget contributor page](https://www.techtarget.com/contributor/David-Casem), [Built In Chicago](https://builtinchicago.org/company/telnyx)).
- Funding: aggregators list only small seed amounts ($2.1M on Wellfound, $4.85M on CB Insights, with Pritzker Group Venture Capital and Chicago Ventures named); no 2025 or 2026 round found (as of 2026-12-23; [CB Insights](https://www.cbinsights.com/investor/telnyx), [Wellfound](https://wellfound.com/company/telnyx)). Unverified by Telnyx.
- Size: estimates conflict (Built In Chicago 304 employees, 57 of them in Chicago, when first read; 280 employees and headquarters in Austin on the same page when re-read 2026-12-23; Himalayas 51 to 200; Seamless.ai 501 to 1,000) (as of 2026-12-23; [Built In Chicago](https://builtinchicago.org/company/telnyx)); one directory gives Austin, TX instead of Chicago. Offices: Chicago, Denver, San Francisco, Dublin, Amsterdam, Sydney, Dubai; 54 open roles (as of 2026-12-23; [careers](https://telnyx.com/careers)).
- Hiring signal: 14 Forward Deployed Engineer postings worldwide on the Greenhouse board (ANZ, DACH, France, GTM RevOps, India, Israel, LATAM, Mexico, Japan, New York or Dallas remote, SEA, Singapore, Southern Europe, UKI) The same board lists a "Technical Product Manager, Developer Experience & Product-Led Growth" (US remote, Dublin or London), a sign that developer self-serve growth is a current focus (as of 2026-12-23; [Greenhouse API](https://boards-api.greenhouse.io/v1/boards/telnyx54/jobs)).
- 2026 news: partnership with Telarus to distribute Voice AI Agents, Programmable Voice and SIP trunking across North America (2026-02-10; [GlobeNewswire copy](https://business.mammothtimes.com/mammothtimes/article/gnwcq-2026-2-10-telnyx-and-telarus-partner-to-accelerate-ai-driven-communications-across-north-america)); "LiveKit on Telnyx" for hosting voice AI agents (2026-04-06; [GlobeNewswire copy](https://lite.aol.com/pf/story/0022/20260406/9684654.htm)); WhatsApp Business Calling (2026-04-30; [AAP copy](https://www.aap.com.au/aapreleases/globenewswire9710384/)); Edge Compute so a whole real-time voice agent runs on Telnyx-owned infrastructure (2026-08-03; [StreetInsider copy](https://www.streetinsider.com/Globe+Newswire/Telnyx+Launches+Edge+Compute+to+Complete+the+Real-Time+AI+Stack/26856231.html)).
- Release notes, 2026-11-23 to 2026-12-17: WhatsApp messaging for AI Assistants (11-23); Gemma 4 31B for Voice AI Assistants (11-25); CPU Sandbox in five regions (11-26); community speech-to-text engines (12-01); new text-to-speech and streaming transcription models (12-03); speaker diarization (12-09); an open-source "Telnyx Agent CLI" for Claude Code, Codex and Cursor (12-11); a speech-to-speech model option (12-14); local two-way voice in 98 countries (12-15); "Agent Skills Now Available on the Telnyx MCP Server" and per-agent Git repositories (12-16); a new open-weight model on Telnyx Inference (12-17) (as of 2026-12-23; [release notes](https://telnyx.com/release-notes)).
- No acquisition or layoff by Telnyx in 2025 or 2026 was found (absence of evidence, searched 2026-12-23).
- Telnyx sells the same GTM pattern to customers: Voice AI templates such as a "High-Intent Lead Screener" (qualify inbound calls, warm-transfer hot leads) and "B2B demo qualification" (as of 2026-12-23; [template](https://telnyx.com/templates/high-intent-lead-screener-voice-ai), [template](https://telnyx.com/templates/b2b-demo-qualification-voice-ai)).
- The team: the posting is on the RevOps team, Greenhouse department "Business Operations" (JD file). A closed sister posting, "Software Engineer, AI - Python" (posted 2026-09-10), says the RevOps team "owns the systems layer, operations & automation" behind Telnyx's growth (review, 2026-12-23: the earlier quote here was a paraphrase); it historically administered Salesforce, marketing automation, enrichment vendors, routing and reporting, and now supports both human-facing and bot-facing infrastructure (as of 2026-09-10; [Techstars job mirror](https://jobs.techstars.com/companies/telnyx/jobs/92710404-software-engineer-gtm-ai-python)).

### Inferences
- "Why Telnyx" angle: the GTM agents run on Telnyx's own voice, messaging and AI APIs, so this engineer is also an internal customer of the products the 2026 releases describe (MCP server, Agent CLI, Voice AI Assistants). That is a strong, specific reason to want this team.

### Gaps
- No primary source for founding year, headcount or funding; Telnyx does not publish them on the pages read.

## 6. What a GTM forward deployed engineer in RevOps builds, and the coding round

### Takeaway
The work is production Python: multi-agent systems that qualify leads, detect developer buying signals, enrich contacts, route meetings and run outbound, on top of Salesforce and enrichment vendors, deployed by the engineer on Kubernetes, with evaluation, guardrails and A/B tests. A coding or build exercise is likely; Telnyx reports show practical tasks rather than puzzle tests, but there are no reports for this role.

### Cited Findings
- JD duties: embed with Sales, Marketing and Customer Success; "Build on top of our existing agent workflows to qualify leads, detect developer buying signals, enrich contacts, route meetings, and run outbound"; agents "run on Telnyx's own voice, messaging, and AI APIs"; "These agents are trusted to act, not just suggest"; integrations "across CRM, enrichment vendors, outreach channels, and Slack, with solid error handling, retries, and rate limiting"; evaluation, observability and guardrails "for agents acting on real customers and real money"; A/B tests, prompts and model comparisons (as of 2026-12-21; [posting](https://job-boards.greenhouse.io/telnyx54/jobs/8240985003)).
- Bonus tools in the JD: Salesforce, HubSpot, Apollo, Lusha; Slack bots, open-source agent frameworks, MCP servers; telecom, CPaaS or developer platforms (same source).
- Stack named in the sister posting: Salesforce as the CRM; Apollo and Lusha as nice-to-have enrichment tools; Python with FastAPI or Flask; Claude, GPT and open-source models behind "model-agnostic abstraction layers that decouple business logic from LLM providers"; Kubernetes, Docker, CI/CD, ArgoCD; structured logging, tracing and alerting; rate limits, token budgets and cost targets (as of 2026-09-10; [Techstars job mirror](https://jobs.techstars.com/companies/telnyx/jobs/92710404-software-engineer-gtm-ai-python)).
- Coding round evidence at Telnyx: a week-long take-home on a real problem (Python developer), live coding with API design and monitoring (Backend API Engineer), and a long system design round (Software Engineer, 2026) [candidate reports only] (Glassdoor pages in section 1). No report mentions a timed algorithm test, HackerRank or CodeSignal for Telnyx; the repo's assessment study also found nothing (`research_notes/Online assessments and screening tests/employers-p-to-z.md`).

### Inferences
- Practice target: a small FastAPI service with one agent loop that reads a lead, calls an enrichment API with backoff, writes to a mock CRM with an upsert keyed on an external ID, and drafts (not sends) an email behind an approval flag, with logs and a tiny evaluation set. That covers most of the JD in one exercise.
- Because "no reports either way" exist on puzzle tests for this role, keep one hour of basic Python practice on the plan, but weight practical build and design work far higher.

### Gaps
- Exercise format, length and AI-tool rules for this role are unknown; ask the recruiter.

## 7. Five questions to ask

1. "Which GTM workflow is the most manual today, and what would you want shipped in my first 30 days?" (the JD promises prototypes "in days").
2. "Which agent actions need a human approval today, and how are outbound volume, spend and audit logs controlled?" (the JD: agents "trusted to act" on "real customers and real money").
3. "How do you measure an agent's impact on pipeline: sourced pipeline, meetings booked, conversion? Who owns attribution in Salesforce?" (JD; Salesforce named in the sister posting).
4. "What is the agent stack now: framework, model routing across Claude, GPT and open models, Telnyx Inference, and the evaluation harness?" (sister posting: model-agnostic layers; release notes: MCP server and Agent CLI).
5. "How does the team split Salesforce administration from the bot-facing services, and who is on call when an agent misbehaves?" (sister posting; JD: "investigate your own incidents").
- Spare, for the recruiter: "Is this role fully remote in the US, and is there travel to Chicago, Denver or San Francisco?" (location is not stated in the posting text; report 156).

## 8. Site topics to study, and topics the site does not have

Study sheet: `site/prepare.html?job=fde` (also useful: `site/prepare.html?job=gtm`).

More important, in order:
- `rounds-fde` (Forward deployed interviews, round by round): the likely shape of the loop.
- `agents` (Agents that act, and their limits): the core of the JD.
- `aieval` (Does the AI work? Test sets and graders): JD asks evaluation, A/B tests and model comparisons.
- `api` (APIs: pages, limits, retries and webhooks): JD names auth, rate limits, retries, normalization.
- `design-blocks` (Queues, retries, limits and caches) and `design-connect` (Connect two systems): CRM, enrichment, outreach and Slack integrations.
- `gtm-build` (GTM engineering: enrichment, scoring and outbound) and `routing` (Territories, lead routing and sales capacity): the workflows the agents run.
- `crm-data` (CRM data: duplicates, clean records and safe bulk changes): agents write to Salesforce.
- `code-data` (Practical code on messy data) and `takehome` (Take-home work and trial days): Telnyx reports show week-long practical take-homes and live coding.
- `sql` (SQL): "strong SQL" is required.
- `project` and `stories`: production incident and ownership stories.

Less important:
- `monitoring`, `docker`, `k8s`, `pipeline`: you deploy your own services.
- `aicost` (Which model, how fast, how much): token budgets and cost targets in the sister posting.
- `salesops` and `stats`: pipeline vocabulary and experiment basics.
- `incident`, `postmortem`: owning incidents.
- `signin` (OAuth and tokens) and `messages` (queues and workflows): API auth and async work.
- `why`, `questions`, `ai-tools`.
- Also in `subjects.js` but not in the brief's list: `worktools` (Tools in the posting that you have not used), for Salesforce, HubSpot, Apollo and Lusha.

Can skip: none. No report shows that a Telnyx round leaves any of these out.

Missing from the site:
- Telecom and CPaaS basics (SIP, PSTN, phone numbers, A2P messaging registration such as 10DLC, caller ID attestation): a JD bonus, and SIP came up in Telnyx support interviews; the site has no SIP or 10DLC text (grep 2026-12-23).
- Voice AI pipeline basics (speech-to-text, model, text-to-speech, latency, turn-taking, warm transfer): the GTM agents run on Telnyx voice AI; the site has no voice AI text.
- Salesforce APIs for engineers (REST and Bulk API, API limits, upsert by external ID, SOQL): the site covers CRM data for operators, not the integration side.
- Developer buying signals and product-led growth data (sign-ups, API usage, docs visits): named in the JD; no site text on product-led growth.

## 9. Risks for this candidate

- Remote status comes from the Greenhouse office tag and Built In, not the posting text; US offices are Chicago, Denver and San Francisco (report 156; [careers](https://telnyx.com/careers)). Confirm at the first call.
- Pay not posted; forward deployed roles can pay above the owner's ceiling (report 156).
- No CRM, RevOps or telecom experience; the team runs Salesforce ([Techstars job mirror](https://jobs.techstars.com/companies/telnyx/jobs/92710404-software-engineer-gtm-ai-python)).
- A practical exercise is likely, possibly a week-long take-home or live coding plus system design [candidate reports only, other roles]. No timed algorithm test is reported, but there are no reports either way for this role.
- No clearance or citizenship wording in the posting. The form asks about work authorization, sponsorship and an OFAC sanctioned-country question (report 156); if anything there is unclear, settle it at the first call (see [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`). One undated review says a candidate got no offer "due to specific legal requirements", with no detail [candidate reports only].
- Slow or missing feedback after interviews appears in several reviews [candidate reports only].

## Coverage

- Candidate reports counted: Glassdoor about 14 distinct reports seen only as search-result summaries (2026: 2; 2025: 2; 2024: 2; 2021: 1; 2019: 1; undated: about 6; some may be the same person); Jointaro 1 (2018). In all about 15, of which 4 are from 2025 or 2026. None is for a forward deployed, GTM or RevOps role.
- Mandarin sources: "Telnyx 面经" searched once; no posts found on 1point3acres or elsewhere.
- Not searched or not found: Blind and Reddit (searched, nothing found); LeetCode Discuss, Indeed, Levels.fyi, Xiaohongshu, Nowcoder, Maimai (not searched separately).
- Employer pages read: careers, about, homepage, release notes, the posting, the Greenhouse job list, the closed GTM AI posting (Techstars mirror), two Voice AI templates.
- News read: GlobeNewswire copies of four 2026 releases; release notes page 1.
- Sparse: the interview loop for this role; Telnyx's values (none published); funding and headcount (aggregators only); the exercise format and AI-tool rules.
- Missing site topics: telecom and CPaaS basics; voice AI pipeline basics; Salesforce APIs for engineers; developer buying signals and product-led growth data.

## Review pass (2026-12-23)

- Posting re-read through Greenhouse's job API on 2026-12-23: open, first published 2026-12-21, requisition 790, department Business Operations, offices "Dublin Office" and "United States - Remote", no pay range, and the text never says remote, hybrid, office or travel. The form asks salary expectations with currency, primary work location, work authorization, sponsorship and an OFAC sanctioned-country question.
- Telnyx's careers page says some roles are remote, some hybrid and some office based, and that each listing says which up front (read 2026-12-23; [careers](https://telnyx.com/careers)). This listing does not, so the remote check at the first call stands.
- Built In's company page lists this job as "In-Office or Remote", 5 locations (read 2026-12-23; [Built In Chicago](https://builtinchicago.org/company/telnyx)).
- The Greenhouse board lists 14 Forward Deployed Engineer jobs, as the card says.
- Glassdoor: under the coordinator's fetch rule of 2026-12-23, Glassdoor may not be read directly. Search summaries that day support: a May 2026 Dublin software engineer loop of recruiter, technical and team-fit rounds with system design the longest; a May 2026 product support review with SIP questions and a 30-minute video interview; a 2025 support loop of an assessment, then the manager and team on the same day; a phone screen followed by an at-home test; a 2024 Dublin request for a full coding project before any salary range. No summary found a review for a forward deployed role. Two 2026 reviews (a Forward Deployed Engineer review of 2026-10-14 with no steps, and a 2026-11-23 review reporting an offer range 30% below the figure discussed with the recruiter) were seen on the review page before that rule and are not re-read: blocked.
- 2025 FCC action: a search summary mentions an FCC robocall matter; not confirmed from a primary source, so it is not in the card.
