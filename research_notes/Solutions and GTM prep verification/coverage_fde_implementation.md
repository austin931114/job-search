# What interviews test for post-sale and deployment technical roles, and what the study site covers (checked 2026-12-23)

> **Later the same day (2026-12-23):** [research note 45](../../research/45-question-bank-solutions-gtm-2026-12-23.md) scored 417 questions reported from 2024 to 2026 against the site and changed some tags recorded here: `rfp`, `upset`, `fit` and `change` went from Can skip to Less important, and `teach`, `assessment`, `learning` and `aicoding` from Less to More important. Where this file and note 45 differ, use note 45 and the site.

Roles covered:
- Forward deployed engineer (FDE).
- Foundry deployment strategist, at Palantir and at Palantir partner firms.
- Implementation analyst, implementation engineer, and integration engineer.
- Product enablement engineer and AI enablement engineer.
- Delivery consultant: AWS Professional Services (ProServe) and SaaS companies.

The site was compared through three files: the topics in `site/data/interview/se-topics-1.js` and `se-topics-2.js`, and the `fde` and `implementation` job families in `site/data/paths.js`.

**How to read the numbers.**
- **Every count is a lower limit.** Glassdoor, Indeed, Blind and Reddit mostly refuse automated reading. Their details come from search-engine snippets, and which review a snippet belongs to is not always confirmed.
- **What was read in full.** The Blind and Levels.fyi posts about AWS were opened and read. From the other forums, only counts and the kinds of round are recorded, never the text of a question.
- **Two kinds of count for forward deployed engineers.** The counts of 25 jobs and 45 reports come from [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md). This pass adds a count over 10 named employers.
- **Prep sites are marked as prep sites.** Aced (formerly Exponent), Prepfully, Scaler and fdeprep.dev are not employers, and some of them sell courses.
- **The tag rule used below.**
  - **More important:** the item appears in at least a quarter of N for that role, or an employer the owner applied to prints it or is reported with it.
  - **Less important:** it appears less often, or only in postings.
  - **Can skip:** no interview evidence, and postings rarely name it.
- **The owner's own postings.** Eleven of the postings the owner applied to were downloaded on 2026-12-23, each with its job text. None of them prints its interview steps:
  - **Forward deployed engineer:** [Honeycomb](https://job-boards.greenhouse.io/honeycomb/jobs/5492289008), [Salesforce](https://salesforce.wd12.myworkdayjobs.com/en-US/External_Career_Site/job/California---San-Francisco/Forward-Deployed-Engineer--All-Levels-_JR349466), [ElevenLabs](https://jobs.ashbyhq.com/ElevenLabs/6c4c57c1-ec72-42ba-af3a-eb7aebbde2e6), [Vultr](https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180).
  - **Implementation and integration:** [Snowflake (Observe)](https://jobs.ashbyhq.com/snowflake/7e7eb6a8-fc30-46dd-b9d7-c881447b04c9), [MeridianLink](https://jobs.ashbyhq.com/meridianlink/dc3d547f-dfb9-4822-ac48-1c90dfafca73), [Torc Robotics](https://job-boards.greenhouse.io/torcrobotics/jobs/8924000002), [Oddball](https://job-boards.greenhouse.io/oddball/jobs/8213812003).
  - **Deployment, delivery and enablement:** [Ethicrithm](https://ethicrithm.bamboohr.com/careers/44), [AWS Associate Delivery Consultant, AI/ML](https://www.amazon.jobs/en/jobs/10495910/assoc-delivery-cons-ai-ml-a2c-proserve-shared-delivery), [OVHcloud US](https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer).
  - **Not checked:** the [Fieldguide](https://jobs.ashbyhq.com/fieldguide/90964e57-fed2-457b-9119-dd09f4249d35) page returned an empty frame, and the QTS page could not be read. Productsup and ECRS were not tried.

## 1. Forward deployed engineer: which rounds, how often, how long, and what is graded?

### Takeaway
Practical coding is the most common item at named employers: 8 of 10. A broad customer problem to break down is the round this job is known for: 14 of 25 jobs, 11 of 45 reports and 5 of 10 named employers. Debugging code that somebody else wrote appears at 5 of 10 named employers, more than the site's tag suggests.

The evidence for the four employers the owner applied to:
- **ElevenLabs:** a timed online test, then live coding, a customer case and a founder.
- **Salesforce:** agent design, coding on its own platform, and a customer panel.
- **Honeycomb:** a code exercise in older code, then a talk about your change.
- **Vultr:** four video interviews, without puzzles.

### Cited Findings

**Named employers (N = 10).**

| Employer | Rounds reported | Kind of source |
|---|---|---|
| Palantir, forward deployed software engineer | **Recruiter:** about 30 minutes.<br>**Technical screen:** live coding, or a HackerRank test with coding, SQL and an API task.<br>**Onsite:** three rounds of 60 minutes, drawn from five kinds: decomposition (nearly everyone gets it), learning, coding, re-engineering (debugging several hundred lines of unfamiliar code) and system design.<br>**Hiring manager:** 60 minutes. Tests the weakest area again, and covers past work.<br>**Length:** 3 to 4 weeks in all. | Prep site: [Aced](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), built on 5 reports |
| OpenAI | **Intro call.**<br>**Skills assessment:** differs by team. Pair coding, a take-home or technical tests, sometimes more than one.<br>**Final interviews:** 4 to 6 hours with 4 to 6 people, over 1 or 2 days.<br>**Decision:** within about a week. References may be asked. | Employer: [OpenAI](https://openai.com/interview-guide/) |
| Anthropic | **Recruiter:** 30 minutes. References may be asked this early.<br>**Use-case screen:** a technical screen on deploying Claude with MCP tools.<br>**Coding:** in stages, and each stage adds requirements.<br>**Hiring manager:** about one past project.<br>**Design:** a solution for a customer.<br>**Behavioral and values.** | Prep site: [Aced](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview) |
| Scale AI | A hard coding test, and debugging in a very large code base. Live SQL for deployment strategists. | Candidate report, [Aced, 2025](https://www.aced.io/experiences/scale-ai-forward-deployed-engineer-interview-f232b4), as cited in [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Ramp | Coding, debugging, data structures and system design are checked as a bar to pass. | Employer: [Ramp](https://builders.ramp.com/post/forward-deployed-engineering) |
| Stripe | **Scoping round:** from a list of requests, choose what a team can deliver in two weeks.<br>**AI tools:** allowed in the last coding round. | Prep site: [Aced](https://www.aced.io/guides/stripe-forward-deployed-engineer-interview), as cited in [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| ElevenLabs | **Recruiter:** 30 minutes.<br>**Online test:** 60 minutes of automated coding on CodeSignal.<br>**Live coding:** in a shared document, after a short behavioral start.<br>**Customer case study:** mostly talk, drawn on Excalidraw.<br>**Founder:** the CTO or a senior technical leader.<br>No take-home, and no separate behavioral round. 4 to 5 weeks, or about 2 with a referral. | Prep site: [Aced](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview) |
| Salesforce, Agentforce forward deployed engineer | **Recruiter.**<br>**Hiring manager:** past AI projects.<br>**Technical round:** agent design, and coding in Agentforce patterns (Apex, Flow, integration).<br>**Panel:** a customer scenario and behavioral questions.<br>**Two Glassdoor reports differ.** One had 5 rounds, with a HackerRank test that included generative AI questions. The other ended with a round on gathering requirements and talking with the business.<br>Salesforce publishes no process. | Prep site: [Scaler, October 2026](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/), built on 2 prep guides and 2 Glassdoor reports. [Glassdoor](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm) shows 2 interviews and about 60 days to a hire (snippet) |
| Honeycomb | **For engineers in general:** an exercise like real work. Set up the app, improve its README, add one to three small features or fixes in older code, and refactor. Then you talk through your pull request with a couple of engineers. They hire for strengths, not for a lack of weaknesses.<br>A secondhand summary adds a design talk.<br>Nothing is published for forward deployed engineers. | Employer: [blog](https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring) and [talk slides by its VP of Engineering, 2021](https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf). Aggregator: [techprep](https://www.techprep.app/blog/honeycomb-interview-process) |
| Vultr | A recruiter, a peer, the hiring manager and a director, all by video. The technical part had no puzzles. 2 weeks. The report does not name the role. | Candidate report, [Glassdoor, January 2026](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm) (snippet) |

**Items, counted.**
- **Employers:** the 10 named employers above.
- **Reports:** 45 forward deployed reports.
- **Jobs:** 25 forward deployed jobs that print their steps. Most are at small companies. Both of these counts come from [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md).

| Item | n of N | Typical form | Graded on | Sources |
|---|---|---|---|---|
| Practical coding, live or timed | **Employers:** 8 of 10<br>**Reports:** 14 of 45<br>**Jobs:** 5 of 25 | 45 to 60 minutes. Read data, build a small feature, call an API. 4 of the 14 reports describe a classic algorithm problem | **OpenAI:** a well-designed solution, quality code, speed and tests.<br>**ElevenLabs test:** fluency with patterns, correctness, clear code and use of time.<br>**Palantir:** problems built around what a user needs.<br>**Ramp:** a bar to pass, not a contest | [OpenAI](https://openai.com/interview-guide/), [Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview), [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [Ramp](https://builders.ramp.com/post/forward-deployed-engineering), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| A broad customer problem, a case or decomposition | **Employers:** 5 of 10<br>**Reports:** 11 of 45<br>**Jobs:** 14 of 25 | 45 to 90 minutes of talk. It can end with a table layout or a query | **ElevenLabs:** understanding the customer, discovery questions, a practical plan and technical judgment.<br>**Palantir:** weigh the options, reach a concrete approach, and deliver a working idea first, then expand it | [Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview), [Palantir](https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Debugging, or code you did not write | **Employers:** 5 of 10<br>**Reports:** 6 of 45<br>**Jobs:** 0 of 25 | **Palantir:** several hundred lines with faults in them.<br>**Scale AI:** a very large code base.<br>**Honeycomb:** a take-home in older code.<br>**Ramp, Anthropic:** debugging inside the coding rounds | **Palantir:** a methodical search, and proof that the fix works | [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [Scale AI report](https://www.aced.io/experiences/scale-ai-forward-deployed-engineer-interview-f232b4), [Honeycomb slides](https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf), [Ramp](https://builders.ramp.com/post/forward-deployed-engineering), [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview) |
| System, solution or agent design | **Employers:** 5 of 10 (one secondhand)<br>**Reports:** 5 of 45<br>**Jobs:** 4 of 25 | A whiteboard.<br>**Palantir:** data pipelines.<br>**Anthropic:** a customer in a regulated field.<br>**Salesforce:** agents | **Anthropic:** architecture, security and trust, judgment about how the parts work together, and taking ownership of the problem | [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview), [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [Scaler Salesforce](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/), [Ramp](https://builders.ramp.com/post/forward-deployed-engineering), [techprep](https://www.techprep.app/blog/honeycomb-interview-process) |
| Founder or senior leader | **Employers:** 2 of 10<br>**Jobs:** 18 of 25 | Often 30 minutes | **ElevenLabs:** your own track record, fit for a flat company, technical depth and curiosity | [Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview), [Vultr](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Values, motivation, behavioral questions | **Employers:** 5 of 10 name it; 1 of them gives it a round of its own (Anthropic)<br>**Reports:** 13 of 45<br>**Jobs:** 3 of 25 | Short behavioral parts inside the technical rounds (Palantir, ElevenLabs), or a round of its own, often with interviewers who are not engineers (Anthropic) | **OpenAI:** working together, clear communication, openness to feedback, and the mission.<br>**Anthropic:** honest engagement with the mission, ethics and self-awareness | [OpenAI](https://openai.com/interview-guide/), [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview), [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview) |
| Hiring manager on one past project | **Employers:** 3 of 10<br>**Reports:** 8 of 45 (own past work)<br>**Jobs:** 2 of 25 | 45 to 60 minutes | **Anthropic:** why you chose your approach, and knowing when an AI model is the wrong tool.<br>**Palantir:** numbers, trade-offs and failures | [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview), [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [Scaler Salesforce](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/) |
| Take-home | **Employers:** 2 of 10 (Honeycomb; OpenAI lists it as one option)<br>**Reports:** 12 of 45<br>**Jobs:** 6 of 25 | A few hours, then a review | **Honeycomb:** work like the real job, then a talk about your change | [Honeycomb blog](https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring), [OpenAI](https://openai.com/interview-guide/), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Automated online coding test | **Employers:** 3 of 10 (Palantir offers it as one option; ElevenLabs; Salesforce in one report)<br>**Reports:** 7 of 45 | **ElevenLabs:** 60 minutes on CodeSignal.<br>**Palantir:** HackerRank, with coding, SQL and an API task | **ElevenLabs:** fluency with patterns, correctness, clear code and use of time | [Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview), [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [Scaler Salesforce](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/) |
| AI systems in depth (agents, MCP, model choice) | **Employers:** 2 of 10 (Anthropic, Salesforce)<br>**Reports:** 6 of 45 | A use-case screen; agent design | Reasoning about the deployment, use of the tools, and reliability | [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview), [Scaler Salesforce](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Talk with a made-up customer, or a role play | **Employers:** 2 of 10 (ElevenLabs, Salesforce)<br>**Reports:** 4 of 45<br>**Jobs:** 4 of 25 | A customer scenario, mostly spoken | Discovery questions and understanding the customer (ElevenLabs) | [Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Presentation or demo | **Reports:** 8 of 45<br>**Jobs:** 6 of 25 | Present a project or the take-home | Not stated | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Trial day | **Employers:** 0 of 10<br>**Jobs:** 8 of 25, all at small companies | Half a day to two days. 4 of the 10 postings with a trial say that it is paid | Not stated | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md), [se-topics-2.js, topic trial](../../site/data/interview/se-topics-2.js) |
| SQL | **Employers:** 2 of 10 (Palantir's test; Scale AI for deployment strategists) | In a test, or live | Not stated | [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Learning round | **Employers:** 1 of 10 (Palantir) | 60 minutes with a library, a tool or an invented language that you have never seen | How fast and how well you learn | [Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview), [fdeprep.dev](https://fdeprep.dev/decomposition-interview) |
| Classic algorithm problem | **Reports:** 4 of 45 | Easy to hard | Not stated | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| References asked early | **Employers:** 1 of 10 (Anthropic) | At the recruiter stage | Not stated | [Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview) |
| The problem changes halfway | **Reports:** 1 of 45 | The interviewer adds a fact in the middle | Not stated | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |

**Rules on AI tools during interviews:**
- **Palantir:** not allowed, says a prep site ([Aced](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview)).
- **Anthropic:** not in live interviews or take-homes unless they say so (employer, [Anthropic](https://www.anthropic.com/candidate-ai-guidance)).
- **OpenAI:** depends on the interview (employer, [OpenAI](https://openai.com/interview-guide/)).
- **Stripe:** allowed in the last coding round, says a prep site ([Aced](https://www.aced.io/guides/stripe-forward-deployed-engineer-interview)).

**What employers say they look for:**
- **Ramp** names four things: drive, engineering basics, empathy for customers, and communication. It calls drive the best single predictor. Some people with "mixed" coding results became strong forward deployed engineers. Work with customers is not required, and teaching or work for an internal platform team counts too ([Ramp](https://builders.ramp.com/post/forward-deployed-engineering)).
- **A recruiter at Cresta** describes a candidate who had working code after 30 minutes and was still turned down, because the task called for questions and a comparison of options first ([Cresta recruiter](https://richcareers.substack.com/p/an-engineer-passed-the-technical), via [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)).

**What two postings name (job descriptions, not interview evidence):**
- **Honeycomb** asks for experience with SLO programs (targets for how reliable a service must be) or with handling incidents ([Honeycomb posting](https://job-boards.greenhouse.io/honeycomb/jobs/5492289008)).
- **Salesforce** places its forward deployed engineers with one customer for about three months ([Scaler](https://www.scaler.com/topics/salesforce-forward-deployed-engineer-interview-questions/)).

**How long the whole process takes:**
- Palantir 3 to 4 weeks ([Aced](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview)).
- ElevenLabs 4 to 5 weeks ([Aced](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview)).
- Vultr 2 weeks ([Glassdoor](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm)).
- Across 59 reports that give it, the middle value is 21 days. These are solutions, forward deployed and customer success reports together ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)).

### Inferences
**Recommended tags.**

**More important:**
- **Practical coding:** 8 of 10 employers, 14 of 45 reports.
- **Breaking down a broad customer problem:** 14 of 25 jobs, 5 of 10 employers.
- **Debugging code you did not write:** 5 of 10 employers. Higher than 6 of 45 reports suggests, because several named employers fold it into their coding rounds.
- **System or solution design:** 5 of 10 employers. Lean on AI systems: the `fde` design round in [paths.js](../../site/data/paths.js) counts 18 of 56 design reports and exercises about AI systems.
- **Founder or senior leader:** 18 of 25 jobs.
- **Values and motivation:** 13 of 45 reports, 5 of 10 employers.
- **One past project in depth:** 3 of 10 employers, 8 of 45 reports.
- **Take-home:** 12 of 45 reports. Honeycomb is one of the owner's employers.
- **Timed online coding test:** 3 of 10 employers, including ElevenLabs and Salesforce, which the owner applied to.

**Less important:**
- **AI systems as a named round:** 2 of 10, though more common at AI companies.
- **Customer role play:** 2 of 10 employers, 4 of 45 reports.
- **Presentation or demo:** 8 of 45 reports.
- **Trial day:** 0 of 10 named employers. It becomes More important when a startup's posting names it (8 of 25 jobs).
- **SQL:** 2 of 10.
- **Learning round:** 1 of 10, but More important for Palantir.
- **Classic algorithms:** 4 of 45.
- **A problem that changes halfway:** 1 of 45.
- **References asked early:** 1 of 10.

**Can skip:** none of the items above. Every one appears somewhere. The items to skip for this job are on the sales side; see section 7.

**For the owner's four applications:**
- **ElevenLabs:** practice a timed 60-minute test and live coding in a plain document.
- **Salesforce:** agent design, plus some reading on Agentforce.
- **Honeycomb:** a change in older code that you then explain, and the SLO and incident vocabulary that its posting names.
- **Vultr:** prepare for talk with a peer, the hiring manager and a director.

### Gaps
- **No process published for this job by the owner's four employers.** None of Honeycomb, Vultr or Salesforce publishes a process for forward deployed engineers. The Vultr report does not name its role. The Honeycomb evidence is about its engineering interviews in general.
- **Anthropic and OpenAI publish no forward deployed loop.** The Anthropic rounds rest on one prep site that does not say how many reports it used.
- **How much each round weighs is unknown,** and so is how many people pass it.
- **Later rounds are hidden.** In the Aced reports, the later rounds are for paying members only ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)), so late rounds are counted too low.

## 2. Foundry deployment strategist at Palantir and its partner firms: what are the current stages?

### Takeaway
**What Palantir publishes.** Palantir's own pages could not be read by automated tools, so this rests on another site's reading of them. That site says the timeline for students and new graduates names two onsite interviews of one hour each: "learning" and "decomposition". Palantir also publishes advice for open-ended questions.

**What deployment strategists report on top of that:**
- a screen about motivation;
- a technical round in an invented language that works like SQL;
- a hiring manager who digs into past work and into gaps from earlier rounds;
- lately, a take-home build in Foundry with a short recorded video.

**"Past experience"** was not found as a published stage name. Past work comes up inside the fit and hiring manager rounds.

**Partner firms.** The two reports found tested hands-on Foundry work or live coding. Nothing was found for Ethicrithm.

### Cited Findings
**What Palantir publishes:**
- **The timeline for early talent.** Read through [fdeprep.dev, verified September 2026](https://fdeprep.dev/decomposition-interview): the virtual onsite is two interviews of one hour each, named "learning" and "decomposition", with both behavioral and technical questions. The [students page](https://www.palantir.com/careers/students/) itself gave no readable text to a tool.
- **Open-ended questions.** Weigh the alternatives and trade-offs, reach a concrete approach, and deliver a working idea first, then expand it ([Palantir](https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/)).
- **Two more pages:** [working inside existing systems](https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/) and [writing good code](https://www.palantir.com/careers/getting-hired/writing-good-code/) (as cited in [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)).
- **No rubric.** The prep site says Palantir publishes no scoring rubric ([fdeprep.dev](https://fdeprep.dev/decomposition-interview)).

**Deployment strategist items.**
- **Candidate evidence:** one Aced report, from someone with an offer in 2025 ([Aced](https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-414e04)), plus Glassdoor snippets. The snippets may come from fewer reviews than they seem to.
- **Prep evidence:** two guides, [Aced](https://www.aced.io/guides/palantir-deployment-strategist-interview) and [Prepfully, August 2026](https://prepfully.com/interview-guides/palantir-deployment-strategist).

| Item | Evidence | Typical form | Graded on | Sources |
|---|---|---|---|---|
| Decomposition | **Palantir:** named in its timeline.<br>**Candidate reports:** 2 (one Glassdoor onsite of 45 minutes of decomposition; the Aced report with an offer calls it the most distinctive round).<br>**Prep guides:** 2 | **Aced:** 45 to 90 minutes, or 30 to 40 minutes of exercise plus 15 to 20 of talk.<br>**Glassdoor:** 45 minutes | **Aced:** a structured breakdown, instinct for data, communication when things are unclear, working together, and staying calm | [Glassdoor](https://www.glassdoor.com/Interview/Palantir-Technologies-Interview-E236375-RVW101096489.htm) (snippet), [Aced report](https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-414e04), [Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview) |
| Technical comprehension in an invented language like SQL (the learning interview) | **Palantir:** "learning" is named in its timeline.<br>**Candidate reports:** 1 (45 minutes of "technical comprehension").<br>**Prep guides:** 2 | On HackerRank, CodePair or Karat. Often on the same day as decomposition | **Aced:** reasoning out loud, speed of learning, recovering after a correction, and fluency with data. **Prepfully:** be quick in normal SQL first | [Glassdoor](https://www.glassdoor.com/Interview/Palantir-Technologies-Interview-E236375-RVW101096489.htm) (snippet), [Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview), [Prepfully](https://prepfully.com/interview-guides/palantir-deployment-strategist) |
| Motivation and fit screen | **Candidate reports:** 2 (a fit part on motivation, past experience and why you are leaving; the Aced report says they can tell at once if you did not prepare).<br>**Prep guides:** 2 | A first call | Motivation, knowledge of the product, and staying power in a demanding job | [Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview), [Glassdoor](https://fr.glassdoor.ca/Entretien/Palantir-Technologies-Entretien-E236375-RVW32242159.htm) (snippet), [Aced report](https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-414e04) |
| Take-home build in Foundry, with a recorded video | **Candidate reports:** 3 Glassdoor snippets, which may overlap (7 days to build; a demo with a video of about 4 minutes; an unlisted video about the project).<br>**Prep guides:** Aced calls it recent and not universal | About a week to build a demo, then a recorded walkthrough or a live presentation | Not stated | [Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview), [Glassdoor](https://www.glassdoor.com/Interview/Palantir-Technologies-Interview-E236375-RVW103680378.htm) (snippets; which review each one belongs to is not confirmed) |
| Hiring manager, on gaps and past work | **Candidate reports:** 3 Glassdoor snippets: motivation and self-reflection; "surface level" in one 2026 review; a recent project with questions on the decisions in it.<br>**Prep guides:** 2 | 30 to 60 minutes, one or two rounds. Teams are matched here | **Aced:** closing the gaps that earlier rounds found, an honest view of yourself, range, and consistency | [Prepfully](https://prepfully.com/interview-guides/palantir-deployment-strategist), [Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview), [Glassdoor](https://www.glassdoor.ca/Interview/Palantir-Technologies-Interview-E236375-RVW101347173.htm) (snippet) |

**How long the process takes:**
- Typically 3 to 4 weeks, sometimes 8 or more. The middle value reported is about 35 days ([Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview)).
- Single reports range from 3 weeks to about 2.5 months ([Glassdoor](https://www.glassdoor.co.in/Interview/Palantir-Technologies-Interview-E236375-RVW8392242.htm), snippet).

**Few true strategist reports exist.** Aced's 5 "deployment strategist" reports are mostly for engineering titles ([Aced experiences](https://www.aced.io/guides/palantir-deployment-strategist-interview/experiences)):
- 4 of them name a technical round.
- 1 names decomposition and 1 names SQL.
- 1 rejection is stated.

**Partner firms (N = 3 firms).**

| Firm | What is known | Source |
|---|---|---|
| Ethicrithm (Foundry deployment strategist, the owner's application) | The posting prints no steps. The work: workshops and interviews with the client's staff to find problems, solution design, governance of the deployment, getting people to use it, and measuring its value. You must also be able to write working code. No interview report was found | [posting](https://ethicrithm.bamboohr.com/careers/44) |
| Unit8 (Foundry engineer, Zurich) | A chat, a live coding challenge, then a coding interview on site. 3 months, no offer | [Glassdoor](https://www.glassdoor.com.hk/Interview/Unit8-Interview-E2908131-RVW103949240.htm) (snippet) |
| Deloitte (Palantir data engineer, Washington, DC) | A coding project inside Foundry, to show knowledge of the platform | [Glassdoor](https://www.glassdoor.com/Interview/Deloitte-Interview-E10177265-RVW101172435.htm) (snippet) |

**Deployment strategist loops at other companies,** for comparison:
- **Sierra:** values, a take-home that you present, a talk about designing an agent, and the hiring manager.
- **Cursor:** teach a group with a live demo, then defend the result of a pilot to executives.
- **OpenAI** (deployment lead): fast questions on product and project decisions, then a presentation.
- **Mistral:** business sense, AI in depth, then a customer meeting to play.

Source: [se-topics-2.js, topic strategist](../../site/data/interview/se-topics-2.js), citing [Aced Sierra](https://www.aced.io/guides/sierra-ai-deployment-strategist-interview), [Aced Cursor](https://www.aced.io/guides/cursor-ai-deployment-manager-interview), [Aced OpenAI report](https://www.aced.io/experiences/openai-deployment-strategist-interview-2fbc82) and the [Mistral posting](https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7).

### Inferences
**Recommended tags for the Palantir and partner roles.**

**More important:**
- **Decomposition:** Palantir names it, plus 2 reports.
- **The learning or technical comprehension round,** with fluency in normal SQL as the base: Palantir names it, plus 1 report.
- **Motivation and fit:** 2 reports.
- **The hiring manager on past work:** 3 snippets.
- **The take-home build in Foundry with a short video:** 3 snippets for Palantir, and 1 of 3 partner firms tests hands-on Foundry work. For Ethicrithm the posting itself asks for Foundry delivery.

**Less important:**
- **Live coding at partner firms:** 1 of 3 firms (Unit8), though the Ethicrithm posting asks for working code.

**Can skip:**
- **Market sizing or consulting frameworks.** The Aced guide and the strategist with an offer both call consulting-case instincts the wrong approach for decomposition ([Aced guide](https://www.aced.io/guides/palantir-deployment-strategist-interview), [Aced report](https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-414e04)).

**Partner firms seem to test what the client work needs:** Foundry hands-on work and code. Prepare a small Foundry project to show them.

### Gaps
- **Palantir's own pages could not be read.** They are built with JavaScript that the tools cannot read, so the stage names rest on [fdeprep.dev](https://fdeprep.dev/decomposition-interview) and [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md).
- **"Past experience" as a stage name.** No page that could be read shows Palantir naming such a stage.
- **Ethicrithm and the other partner firms.** No interview report was found for Ethicrithm, or for other partner firms such as Accenture Federal or PwC. The Unit8 and Deloitte reports are single snippets.
- **Strategist reports are few.** Hardly any deployment strategist report exists, as opposed to engineering ones. The government and commercial tracks may differ.

## 3. Implementation analyst, implementation engineer and integration engineer: how much SQL, Excel, data mapping, API, project plan and go-live? Is there a case or a mock kickoff call?

### Takeaway
**Analysts:** timed SQL and Excel tests are most of the evidence, with SQL at 6 of 8 employers and Excel at 4 of 8.

**Implementation engineers, consultants and specialists:**
- A case study or take-home is the main item, at 12 of 24 employers, and it is often presented (7 of 24).
- A mock customer call appears at 3 of 24 (Ashby 60 minutes, Agave 30 minutes, HubSpot).
- SQL (2 of 24) and API work (2 of 24) are rarer than the postings suggest.

**Integration engineers:** most build against an API, as a take-home or live (5 of 7).

**Not found in any report:** a file mapping test, questions on going live or switching over, or a troubleshooting case for these titles. They come only from postings and prep sites. No report was found for the six titles the owner applied to.

### Cited Findings
**How these counts were made:**
- **Reading.** From Glassdoor search snippets. None of the pages was opened.
- **Counting.** Counts are per employer.
- **One check.** One snippet that could be checked turned out wrong: InvoiceCloud's page lists technical fundamentals as required skills, not as a test. So read a row that rests on a snippet as a lead.
- **One move.** Intapp's report is for an implementation analyst, going by its address, so it is counted here with the analysts.

**3a. Implementation analyst.**
- **The 8 employers:** Enforce, MeridianLink, Gusto and Intapp have the title confirmed. Mercer, S&P Global, ContactEngine and Fidessa came up in a search for "implementation analyst", without the title confirmed.
- **Dates:** Gusto is from 2015, Fidessa 2016 and Mercer 2019. The rest have no date.

| Item | n of N (N = 8 employers) | Typical form | Graded on | Sources |
|---|---|---|---|---|
| SQL test | 6 of 8 | A timed written test, often next to an Excel test.<br>**Enforce:** in the office, about 15 minutes and about 15 items, a few of them on XML.<br>**ContactEngine:** one 1-hour questionnaire with SQL and Excel.<br>**S&P Global:** reading a query inside an Excel task.<br>**Intapp:** a technical round on SQL and databases | Not stated | [Enforce](https://www.glassdoor.co.uk/Interview/Enforce-Implementation-Analyst-Interview-Questions-EI_IE1749542.0,7_KO8,30.htm), [Mercer](https://www.glassdoor.com/Interview/Mercer-Interview-E35818-RVW24502501.htm), [S&P Global](https://www.glassdoor.co.in/Interview/S-and-P-Global-Interview-E1259396-RVW89213356.htm), [ContactEngine](https://static-pc.glassdoor.fr/Interview/implementation-interview-questions-SRCH_KO0,14_IP76.htm), [Fidessa](https://www.glassdoor.co.in/Interview/Fidessa-Interview-E11915-RVW13076493.htm), [Intapp](https://www.glassdoor.co.nz/Interview/Intapp-Implementation-Analyst-Interview-Questions-EI_IE195823.0,6_KO7,29.htm) |
| Excel test | 4 of 8 | **Enforce:** about 15 minutes and about 10 items (pivot tables, splitting text by a separator, dates rewritten with a formula, conditional formatting).<br>**S&P Global:** lookups, minimum and maximum, recording a macro.<br>**ContactEngine:** lookup and index functions.<br>**Mercer:** Excel and VBA | Not stated | [Enforce](https://www.glassdoor.ca/Interview/Enforce-Interview-E1749542-RVW88892610.htm), [S&P Global](https://www.glassdoor.co.in/Interview/S-and-P-Global-Interview-E1259396-RVW89213356.htm), [ContactEngine](https://static-pc.glassdoor.fr/Interview/implementation-interview-questions-SRCH_KO0,14_IP76.htm), [Mercer](https://www.glassdoor.com/Interview/Mercer-Interview-E35818-RVW24502501.htm) |
| Recruiter or HR screen | 3 of 8 | A phone call. At MeridianLink: interest, why the company, the resume, and the tools you used | Not stated | [MeridianLink](https://www.glassdoor.ca/Interview/MeridianLink-Interview-E374501-RVW81499533.htm) |
| Behavioral or customer service questions | 2 of 8 | MeridianLink names problem solving and explaining your ideas | Not stated | [MeridianLink careers](https://www.meridianlink.com/careers/), [Gusto](https://www.glassdoor.ca/Interview/Gusto-Interview-E1069704-RVW7113623.htm) |
| A skills exercise "relevant to the position" | 1 of 8 (MeridianLink, employer page) | Inside a virtual interview on camera. Technical roles get live coding | Not stated | [MeridianLink careers](https://www.meridianlink.com/careers/) |
| Logic, testing, scripting or Unix | 2 of 8 (Mercer 2019, Fidessa 2016) | A written test | Not stated | [Mercer](https://www.glassdoor.com/Interview/Mercer-Interview-E35818-RVW24502501.htm), [Fidessa](https://www.glassdoor.co.in/Interview/Fidessa-Interview-E11915-RVW13076493.htm) |
| Executive round | 1 of 8 (Enforce) | A video call with the CEO after the phone screen | Not stated | [Enforce](https://www.glassdoor.co.uk/Interview/Enforce-Implementation-Analyst-Interview-Questions-EI_IE1749542.0,7_KO8,30.htm) |
| One-way video interview | 1 of 8 (Gusto, 2015) | Recorded answers | Not stated | [Gusto](https://www.glassdoor.ca/Interview/Gusto-Interview-E1069704-RVW7113623.htm) |
| Data mapping, API work, troubleshooting, project plan, going live, case, mock call, presentation, coding test, trial day | 0 of 8 | None found for analyst titles | Not applicable | none |

**3b. Implementation engineer, consultant or specialist.**
- **The 24 employers.**
  - Five print their steps: Ashby (4 postings), Agave, PostHog, Greenhouse and InvoiceCloud.
  - Nineteen are known only from candidate snippets: Seismic, Panaseer, TrackVia, Verloop, impact.com, Adyen, Rippling, Toast, ServiceTitan, Epic, OneTrust, Catchafire, PERQ, HubSpot, Simpro, Userpilot, Fast Enterprises, Stellic and nCino.
- **Some titles are mixed or unconfirmed.** The Rippling and ServiceTitan reports are partly for implementation managers. The titles at Adyen, impact.com and TrackVia are not confirmed.
- **Dates.** Reports from 2025 to 2026: Seismic, Panaseer, TrackVia, part of Rippling, and ServiceTitan.

| Item | n of N (N = 24 employers) | Typical form | Graded on | Sources |
|---|---|---|---|---|
| Case study, take-home or work sample | 12 of 24 | Usually a take-home, then a round to review it.<br>**Ashby:** a take-home, then a 30-minute deep dive with two implementation specialists.<br>**Toast:** one case due within 2 days.<br>**Epic:** a case worked on with other candidates.<br>**Catchafire:** an exercise built from an email and a data set.<br>**Rippling:** a case presentation in one loop, and a take-home on putting emails in order of priority in another | Not stated. One TrackVia candidate found the instructions unclear | [Ashby posting](https://jobs.foundationcapital.com/companies/ashby/jobs/74791210-implementation-consultant-americas), [Toast](https://www.glassdoor.com/Interview/Toast-Inc-Interview-E989964-RVW93333622.htm), [Epic](https://www.glassdoor.com/Interview/Epic-Interview-E35163-RVW70258205.htm), [Catchafire](https://www.glassdoor.co.uk/Interview/Catchafire-Interview-E441561-RVW78041909.htm), [Rippling](https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW87694971.htm), [TrackVia](https://www.glassdoor.co.in/Interview/TrackVia-Interview-E672722-RVW87431801.htm), [Panaseer](https://www.glassdoor.ie/Interview/Panaseer-Interview-E1031634-RVW95973281.htm) |
| Presentation of a case, of a topic you choose, or a demo | 7 of 24, plus 2 reports with no employer named | **Epic and Simpro:** about 10 minutes on a topic that you pick.<br>**Panaseer:** present a SQL analysis.<br>**Adyen:** demo the case and take questions.<br>**Reports with no employer:** a slide deck on three topics; a Zoom presentation with a role play before five people from different teams | Not stated | [Simpro](https://www.glassdoor.co.in/Interview/Simpro-Interview-E1284211-RVW93047556.htm), [Adyen](https://www.glassdoor.ca/Interview/Adyen-Interview-E684495-RVW91203678.htm), [Panaseer](https://www.glassdoor.ie/Interview/Panaseer-Interview-E1031634-RVW95973281.htm), [technical implementation consultant reports](https://static.glassdoor.com.ar/Interview/technical-implementation-consultant-interview-questions-SRCH_KO0,35_IP716.htm) |
| Mock customer call or role play | 3 of 24, plus 1 report with no employer named | **Ashby:** 60 minutes, in 2 of its 4 postings, with implementation staff.<br>**Agave:** a 30-minute mock onboarding call, with a team member as the customer.<br>**HubSpot:** a role play, in an older report | **HubSpot:** one candidate was told afterwards to be more concise | [Ashby posting](https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas), [Agave posting](https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer), [HubSpot](https://www.glassdoor.co.uk/Interview/HubSpot-Interview-E227605-RVW17090868.htm) |
| Recruiter or HR screen | 11 of 24 | 20 to 30 minutes | **InvoiceCloud:** skills, experience, interest in learning, and a growth mindset | [InvoiceCloud](https://invoicecloud.net/?p=4845), [PostHog](https://posthog.com/handbook/people/hiring-process) |
| Hiring manager | 9 of 24 | **Ashby:** 45 minutes.<br>**Adyen:** a 30-minute technical call with the team lead.<br>**PostHog:** a technical interview of 45 to 60 minutes.<br>**InvoiceCloud:** two rounds with managers | **InvoiceCloud:** experience, ability and culture fit, then past situations in STAR form (situation, task, action, result) | [InvoiceCloud](https://invoicecloud.net/?p=4845), [PostHog](https://posthog.com/handbook/people/hiring-process), [Adyen](https://www.glassdoor.co.in/Interview/Adyen-Interview-E684495-RVW62616831.htm) |
| Panel with peers or other teams | 6 of 24 | InvoiceCloud about 90 minutes; Greenhouse a virtual onsite | **InvoiceCloud:** how you would work with the current team | [InvoiceCloud](https://invoicecloud.net/?p=4845), [Greenhouse](https://www.glassdoor.com.au/Interview/Greenhouse-Software-Interview-E657749-RVW88115848.htm) |
| Behavioral or values questions, named as such | 6 of 24 | **Seismic:** mostly behavioral.<br>**ServiceTitan:** motivation and problem solving.<br>**Rippling:** why Rippling, and competing priorities.<br>**Ashby:** a 30-minute round on working across teams | STAR answers (InvoiceCloud) | [Seismic](https://www.glassdoor.co.in/Interview/Seismic-Interview-E1151159-RVW99687577.htm), [ServiceTitan](https://www.glassdoor.com/Interview/ServiceTitan-Interview-E969695-RVW100602833.htm), [Rippling](https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW78061779.htm) |
| SQL | 2 of 24 | **Seismic (August 2025):** joins and date intervals.<br>**Panaseer (March 2025):** a SQL analysis that you then present | Not stated | [Seismic](https://www.glassdoor.co.in/Interview/Seismic-Interview-E1151159-RVW99687577.htm), [Panaseer](https://www.glassdoor.ie/Interview/Panaseer-Interview-E1031634-RVW95973281.htm) |
| API work (REST, JSON) | 2 of 24 | **Verloop:** a small REST wrapper around a public API that returns JSON or XML.<br>**impact.com:** an API assignment in round three.<br>No report names Postman or webhooks | Not stated | [Verloop](https://www.glassdoor.co.in/Interview/Verloop-Implementation-Engineer-Interview-Questions-EI_IE2984390.0,7_KO8,31.htm), [impact.com](https://www.glassdoor.ie/Interview/impact-com-Interview-E319986-RVW96907108.htm) |
| Executive or founder | 3 of 24 | **Ashby:** 30 minutes each with the head of professional services and a vice president of customer success.<br>**ServiceTitan (2018):** a vice president.<br>**PostHog:** the founders join the paid day | Not stated | [Ashby posting](https://www.purpose.jobs/discover/companies/ashby/jobs/99296594-mid-market-implementation-specialist-americas), [PostHog](https://posthog.com/handbook/people/hiring-process) |
| Product or domain knowledge | 2 of 24 | **Ashby:** a 30-minute "Product Complexity" interview.<br>**Userpilot:** a few questions on SaaS numbers | Not stated | [Ashby posting](https://jobs.foundationcapital.com/companies/ashby/jobs/74791210-implementation-consultant-americas), [Userpilot](https://www.glassdoor.com.au/Interview/Userpilot-Interview-E4308725-RVW91105940.htm) |
| Project plan, timeline or priorities | 2 of 24 | **ServiceTitan (2025):** questions on program management.<br>**Rippling:** competing priorities, and the take-home on ordering emails | Not stated | [ServiceTitan](https://www.glassdoor.ie/Interview/ServiceTitan-Interview-E969695-RVW102971266.htm), [Rippling](https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW98255923.htm) |
| Trial day or job shadow | 2 of 24 | **PostHog:** a paid full day, which can be split over two days, with a decision within 48 hours.<br>**PERQ:** a day shadowing implementation staff | PostHog: everybody involved gives feedback | [PostHog](https://posthog.com/handbook/people/hiring-process), [PERQ](https://www.glassdoor.com/Interview/PERQ-Interview-Questions-E770654.htm) |
| Small coding task | 2 of 24 (Verloop, Fast Enterprises) | **Fast Enterprises:** 2 to 3 hours, lighter than expected, with a small text-handling problem and explaining a programming idea to somebody who is not technical. No report names HackerRank or CodeSignal | Not stated | [Fast Enterprises](https://www.glassdoor.co.uk/Interview/Fast-Enterprises-Interview-E241404-RVW79345005.htm) |
| Data or file mapping | 0 of 24 | The OneTrust "data mapping" case (2019) is a privacy inventory, not a mapping of fields | Not applicable | [OneTrust](https://www.glassdoor.co.in/Interview/OneTrust-Interview-E1302799-RVW26572021.htm) |
| Troubleshooting case; going live or switching over; Excel | 0 of 24 | Only on prep sites, such as question lists that run "from kickoff to hypercare" | Not applicable | [startup.jobs prep list](https://startup.jobs/interview-questions/implementation-engineer) |

**3c. Integration engineer.**
- **The 7 employers:** Blend, Heidi Health, Stripe, InsideTrack, Merge, Epic and Unqork.
- **Titles not confirmed:** at Stripe, Heidi Health and Unqork.
- **Dates:** the reports from 2025 to 2026 are Blend, Stripe, Heidi Health, InsideTrack and Merge.

| Item | n of N (N = 7 employers) | Typical form | Graded on | Sources |
|---|---|---|---|---|
| A build or take-home against an API | 5 of 7, plus 4 reports with no employer named | **Blend (September 2025):** a take-home integration challenge after a screen on integration skills.<br>**Heidi Health (January 2025):** a small API in Python, from given endpoints.<br>**Stripe (March 2025):** a case presented with a working demo on Stripe's API.<br>**InsideTrack (April 2025):** an exercise, then an interview that covered the same ground.<br>**Unqork (older):** a take-home that needed more than 16 hours of training first.<br>**Reports with no employer:** a take-home on HL7 (a standard for health care messages); an integration take-home of about a day and a half; a REST or gRPC API | Not stated | [Blend](https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm), [Heidi Health](https://www.glassdoor.com/Interview/Heidi-Health-Interview-E8215615-RVW94426815.htm), [Stripe](https://www.glassdoor.co.in/Interview/Stripe-Interview-E671932-RVW98123093.htm), [InsideTrack](https://www.glassdoor.com/Interview/InsideTrack-Interview-E227643-RVW96771722.htm), [Unqork](https://www.glassdoor.ie/Interview/Unqork-Interview-E2100426-RVW33834094.htm), [integration engineer reports](https://static.glassdoor.com.mx/Interview/integration-engineer-interview-questions-SRCH_KO0,20_IP168.htm) |
| Presentation or demo | 2 of 7 (Stripe, Blend) | **Blend:** a step called "product demo and questions" | Not stated | [Blend](https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm), [Stripe](https://www.glassdoor.co.in/Interview/Stripe-Interview-E671932-RVW98123093.htm) |
| Recruiter or first screen | 3 of 7 | A phone call | Not stated | [Blend](https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm), [InsideTrack](https://www.glassdoor.com/Interview/InsideTrack-Interview-E227643-RVW96771722.htm), [Epic](https://www.glassdoor.com/Interview/Epic-Interview-E35163-RVW8533139.htm) |
| API basics, authentication and authorization | 1 of 7 (Blend) | Questions | Not stated | [Blend](https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm) |
| Online test | 1 of 7 (Epic) | Described as a step to weed people out | Not stated | [Epic](https://www.glassdoor.com/Interview/Epic-Interview-E35163-RVW8533139.htm) |
| Hiring manager; a behavioral round; founders | 1 of 7 each (InsideTrack; Blend; Merge, called hard) | | Not stated | [InsideTrack](https://www.glassdoor.com/Interview/InsideTrack-Interview-E227643-RVW96771722.htm), [Merge](https://www.glassdoor.com.au/Interview/Merge-API-Interview-E4850154-RVW104231099.htm) |
| Written messages to a client | 0 of 7, plus 1 report with no employer named | A take-home made mostly of written tasks, such as emails to a client | Not stated | [integration reports](https://clear.glassdoor.nl/Interview/integration-interview-questions-SRCH_KO0,11_IP41.htm) |
| Design under rate limits | 0 of 7 | On prep pages only | Not applicable | [Teal prep list](https://www.tealhq.com/interview-questions/integration-engineer) |
| Troubleshooting or data mapping | 0 of 7 | Only nearby evidence: Oddball's DevOps reports have fault cases (an AWS server, an app in Docker) | Not applicable | [Oddball DevOps](https://www.glassdoor.com.au/Interview/Oddball-Devops-Engineer-Interview-Questions-EI_IE2301908.0,7_KO8,23.htm) |
| SQL, Excel, mock call, project plan, going live, trial day, HackerRank or CodeSignal | 0 of 7 | None | Not applicable | none |

**3d. Implementation database specialist (ECRS).** No report was found for this title anywhere. Nearby evidence:
- **Snowflake cloud support:** a HackerRank SQL test of medium difficulty, then a manager round.
- **Snowflake solutions architect:** live SQL without looking up syntax, and tuning a query ([Snowflake](https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW95854409.htm), snippet).
- **ECRS itself (2011):** loosely structured. HR, a department manager and a lunch interview.
- **ECRS itself (2025, customer care):** HR, a department director, then the CEO, about 6 weeks. No technical content is reported ([ECRS](https://www.glassdoor.ca/Interview/ECRS-Interview-E353505-RVW97698237.htm)).

**The employers the owner applied to.**

**Snowflake, implementation engineer (Observe):**
- **Employer page:** Snowflake says only that some teams add steps ([Snowflake](https://careers.snowflake.com/us/en/gethired)).
- **Reports:** none for implementation.
- **Observe Inc.:** about 9 ratings on Glassdoor ([Observe](https://www.glassdoor.ca/Interview/Observe-CA-Interview-Questions-E4567528.htm)).
  - A sales role (January 2026) had an in-person technical interview with a mock sales call and a small project on site.
  - A software engineer (March 2026) had a technical round, then a mostly behavioral one.
- **The Observe posting** centers on moving customers off Splunk, Sumo Logic, Datadog, New Relic, ELK and CloudWatch ([posting copy](https://jobs.madrona.com/companies/observe-2/jobs/62352713-implementation-engineer)). That is a posting, not interview evidence.
- **AI tools:** Snowflake allows none in live interviews or take-homes, and none for answers on the application form ([Snowflake](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview)).

**Fieldguide, implementation analyst:**
- Nothing found for the title.
- The Glassdoor reports appear to be for forward deployed engineers (June 2026, no offer) ([Fieldguide](https://www.glassdoor.com/Interview/Fieldguide-Interview-E7738290-RVW104453383.htm)).

**MeridianLink, implementation analyst:**
- **The hiring FAQ,** read on 2026-12-23: you apply, recruiting gets in touch, then a virtual interview on camera. It may include a skills exercise for the job, and questions on problem solving and explaining ideas. Technical roles get live coding ([MeridianLink](https://www.meridianlink.com/careers/)).
- **Postings:** background, credit and drug checks before the offer. One asks for SQL and Python ([posting](https://jobs.lever.co/meridianlink/22ca053c-f51a-446e-9f87-7edaf9bb491a)).

**Torc Robotics, application integration engineer:**
- Nothing found for the title.
- **Other roles, 2018 to 2026:** a phone screen, a culture interview, then a technical interview about a week later. One loop added slides that the candidate presented. Entry software roles had two algorithm problems and C++ multiple choice ([Torc](https://www.glassdoor.com/Interview/TORC-Robotics-Interview-E1027022-RVW95314561.htm)).

**Oddball, integration engineer:**
- Nothing found for the title.
- **Overall:** 27 ratings, mostly positive, usually about 2 weeks.
- **DevOps reports:** Ansible, Kubernetes, Linux and fault cases.
- **Software engineer report:** a skills test ([Oddball](https://www.glassdoor.com/Interview/Oddball-Interview-Questions-E2301908.htm)).

**ECRS:** see 3d.

### Inferences
**Recommended tags.**

**Implementation analyst (N = 8):**
- **More important:**
  - SQL test (6 of 8);
  - Excel test (4 of 8);
  - recruiter screen (3 of 8);
  - behavioral questions (2 of 8, a quarter);
  - the MeridianLink skills exercise, because the owner applied there (1 of 8).
- **Less important:**
  - logic, testing and scripting tests (2 of 8, from 2016 and 2019);
  - an executive round (1 of 8);
  - a one-way video (1 of 8, from 2015);
  - data mapping, going live and troubleshooting. 0 of 8 interviews ask about them, but postings name them.
- **Can skip:** a coding test and a trial day (0 of 8).

**Implementation engineer, consultant or specialist (N = 24):**
- **More important:**
  - a case study or take-home (12 of 24);
  - the recruiter screen (11 of 24);
  - the hiring manager (9 of 24);
  - presenting a case or a topic (7 of 24);
  - a panel (6 of 24);
  - behavioral questions (6 of 24).
- **Less important:**
  - a mock customer call (3 of 24, but a whole round of 30 to 60 minutes where it appears);
  - an executive round (3 of 24);
  - SQL (2 of 24);
  - API work (2 of 24);
  - product knowledge (2 of 24);
  - project plan and priorities (2 of 24);
  - a trial or shadow day (2 of 24);
  - a small coding task (2 of 24);
  - mapping data, going live and troubleshooting. 0 of 24 interviews ask about them, but 50% to 71% of postings name them, according to the `implementation` round in [paths.js](../../site/data/paths.js).
- **Can skip:**
  - an Excel test (0 of 24);
  - algorithm puzzles (0 of 24; no HackerRank or CodeSignal is named).

**Integration engineer (N = 7):**
- **More important:**
  - a build against an API (5 of 7, plus 4 reports with no employer named);
  - the recruiter screen (3 of 7);
  - a presentation or demo of what you built (2 of 7).
- **Less important:**
  - authentication and authorization basics (1 of 7);
  - an online test (1 of 7);
  - the hiring manager, behavioral questions and founders (1 of 7 each);
  - written messages to a client (1 report with no employer named);
  - rate limits (prep pages only);
  - troubleshooting (nearby evidence from Oddball only);
  - SQL (0 of 7, but common in integration work).
- **Can skip:** Excel, a mock call and a trial day (0 of 7).

**What the evidence says about the owner's question:**
- A case is the most common round for implementation engineers.
- A mock kickoff or onboarding call exists, at Ashby, Agave and HubSpot, but it is not the usual round.
- SQL and Excel matter mainly for analyst titles.
- APIs matter mainly for integration titles.
- Project plans and going live are what the job does, more than what the interview tests.

### Gaps
- **No candidate report for any of the six titles the owner applied to:** Snowflake (Observe), Fieldguide, MeridianLink, ECRS, Torc and Oddball.
- **No Reddit or Blind thread** came up for these titles in four searches aimed at them.
- **Graders' criteria are almost never published.** The only signs are InvoiceCloud's STAR answers, PostHog's group feedback with its 48-hour decision, and the HubSpot feedback to be more concise.
- **Many rows rest on old or undated reports.** Gusto is from 2015, Fidessa 2016, Mercer and OneTrust 2019, and part of ServiceTitan 2018.
- **Nothing found for some employers:** Workday, Procore, Veeva, Guidewire, Paylocity, Zuora and Salesforce partners.

## 4. Product enablement engineer and AI enablement engineer: what do these interviews test?

### Takeaway
No interview report exists for either of the owner's roles: OVHcloud US and QTS. In 12 reports and sources for similar enablement jobs, two items lead, at 4 of 12 each:
- **Teaching:** a short teaching session or training presentation.
- **Building:** an AI or low-code flow, or an agent, that you build and then explain.

There is no interview evidence for Copilot Studio governance. Only the QTS posting names it.

### Cited Findings
**OVHcloud.**
- **Software engineers:** 2 interviews, difficulty 2 of 5, about 14 days. 67% one-on-one and 33% phone ([OVHcloud](https://www.glassdoor.co.in/Interview/OVHcloud-Software-Engineer-Interview-Questions-EI_IE523060.0,8_KO9,26.htm)).
- **An account manager in Montreal (December 2024):** HR, a technical step, then the manager ([OVHcloud](https://www.glassdoor.co.in/Interview/OVHcloud-Account-Manager-Interview-Questions-EI_IE523060.0,8_KO9,24.htm)).
- **Indeed Canada:** 14 interviews, medium difficulty ([Indeed](https://ca.indeed.com/cmp/Ovhcloud/interviews)).
- **The posting:** the job itself includes building quizzes and practical exercises to check that salespeople are ready ([posting](https://ovhus.applytojob.com/apply/2BHnG3EJHT/Product-Enablement-Engineer)).

**QTS.**
- **Mostly data center operations roles, 2013 to 2025:** from 1 day to about 3 months. A 2024 candidate had a recruiter call and two short interviews over 3 months ([QTS](https://www.glassdoor.co.uk/Interview/QTS-Interview-E293688-RVW93182756.htm)).

**Similar enablement jobs (N = 12; nearly all are snippets).**

| Item | n of N (N = 12) | Typical form | Graded on | Sources |
|---|---|---|---|---|
| A teaching session or training presentation | 4 of 12 | **Reddit r/Training (April 2024):** a 15-minute "how to" session on a topic you choose. The advice was to keep the topic small.<br>**Glassdoor question lists:** build a sample sales training; train a team from a chart.<br>**Mursion:** a presentation stage and a skills test.<br>**Zoom technical trainer** | Clarity, keeping to the time, and how the content is designed | [r/Training](https://www.reddit.com/r/Training/comments/1c09921/training_specialist_interview/), [enablement questions](https://static-pc.glassdoor.fr/Interview/enablement-interview-questions-SRCH_KO0,10_IP81.htm), [Mursion](https://www.glassdoor.com/Interview/Mursion-Interview-E2094107-RVW61778927.htm), [Zoom](https://www.glassdoor.ca/Interview/Zoom-Communications-Interview-E924644-RVW65446118.htm) |
| Build an AI or low-code flow, then explain it | 4 of 12 | **Bitovi:** a simple AI flow in a tool such as Make, Crew or n8n.<br>**HappyRobot:** a take-home that builds an AI sales agent on its platform, with a dashboard.<br>**Voyado:** a take-home on generative AI or agents, then a technical talk.<br>**HackerOne (AI automation engineer):** a presentation on a prompt sent ahead | A working build, and explaining it | [Bitovi](https://www.glassdoor.ca/Interview/Bitovi-Interview-E961772-RVW99679563.htm), [HappyRobot](https://www.glassdoor.com.mx/Entrevista/HappyRobot-Entrevista-E10675490-RVW104666204.htm), [Voyado](https://www.glassdoor.com/Interview/Voyado-Interview-Questions-E2881625.htm), [HackerOne](https://www.glassdoor.com/Interview/HackerOne-AI-Automation-Engineer-Interview-Questions-EI_IE1106769.0,9_KO10,32.htm) |
| How you plan enablement: measure training, scale it, design a workshop, build a demo environment | 2 of 12 | Questions | Program design and measurement | [Databricks](https://www.glassdoor.ca/Interview/Databricks-Interview-E954734-RVW99798433.htm), [startup.jobs prep list](https://startup.jobs/interview-questions/technical-enablement-manager) |
| Technical skills test | 1 of 12 (Databricks technical enablement: an online SQL test) | Online | Technical ability | [Databricks](https://www.glassdoor.ca/Interview/Databricks-Interview-E954734-RVW99798433.htm) |
| Walking through your own build, and how you used AI in it | 1 of 12 | The interview starts from the take-home code | Real understanding | [LeadDev](https://leaddev.com/ai/why-expect-candidates-ai-hiring-process) |
| Behavioral questions based on scenarios, for low-code jobs | 1 of 12 (r/PowerPlatform, probably 2025) | "A time you showed a skill" | Not stated | [r/PowerPlatform](https://www.reddit.com/r/PowerPlatform/comments/1mpzgb1/microsoft_low_code_developer_interview/) |
| Copilot Studio and its governance (data loss rules, sharing too widely, moving agents from test to live) | 0 interview reports | A training vendor's unverified list only | Not applicable | [cloudsoftsol](https://cloudsoftsol.com/blog/microsoft-copilot-studio-interview-questions/) |

### Inferences
**Recommended tags for enablement titles.**
- **More important:**
  - a teaching session of about 15 minutes (4 of 12);
  - an AI or low-code flow that you build and explain (4 of 12).
- **Less important:**
  - how you would measure and scale training (2 of 12);
  - a technical test (1 of 12);
  - a walkthrough of your own build (1 of 12);
  - behavioral questions from scenarios (1 of 12);
  - Copilot Studio governance. No report, but the QTS posting names it as critical, and that one employer is enough to keep it.

**These look less like forward deployed interviews.** Enablement interviews seem closer to teaching and to building small tools than to forward deployed decomposition and coding rounds.

### Gaps
- **The owner's two roles.** No interview report for the OVHcloud Product Enablement Engineer or the QTS AI Enablement Engineer. Nearly all the evidence on similar jobs is snippets.
- **Copilot Studio and low-code AI.** No first-hand report of an interview for such a role was found.
- **One source left out.** One snippet, for a Cato "technical enablement engineer", had a Glassdoor address that did not look right, so it was left out.

## 5. Delivery consultant: AWS ProServe Associate Delivery Consultant (AI/ML), and SaaS delivery consultant

### Takeaway
**The AWS steps as published:**
- application;
- assessments: a work style test of 10 to 20 minutes and a work sample of 20 to 60 minutes;
- a phone interview;
- a virtual loop that includes a bar raiser, an interviewer from outside the team.

AWS tells candidates to prepare STAR stories for its Leadership Principles (LPs).

**What 9 ProServe reports with a link show** (only 2 of them are from 2024 to 2026):
- LP questions in 7;
- a one-hour phone screen that mixes cloud basics with LPs in 6;
- a loop of 4 or 5 one-hour interviews in 4;
- some coding in 4, while 3 say there was no LeetCode;
- an online test in 2.

**Two things no report has:** none names SageMaker or Bedrock as a topic, and none has the 10-minute presentation that one prep site claims.

**Productsup:** nothing for this role. Similar SaaS delivery jobs mostly use a case study with a presentation (3 of 4).

### Cited Findings
**What Amazon publishes:**
- **The steps.** Application, assessments (work style 10 to 20 minutes, work sample 20 to 60 minutes), a phone interview, then the loop.
  - **Phone interview:** questions on past behavior, no brain teasers, and an answer within two business days.
  - **Loop:** currently virtual, with experts, future colleagues and bar raisers.
  - **Preparation:** STAR examples mapped to the LPs, failures included.
  - Source: [AWS](https://aws.amazon.com/careers/how-we-hire/).
- **The loop page** says each interviewer looks at "different aspects", but gives no count or length ([Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)).
- **There are 16 LPs** ([Amazon](https://atoz.amazon/en-us/discover/leadership-principles)).
- **No prep page for this job.** The role-specific prep pages cover software, BI, program and product managers, customer success, security and scientists. There is none for consultants, solutions architects or ProServe ([Amazon](https://atoz.amazon/en-us/jobs/hiring-process)).
- **AWS recruiters:** LP fit is judged at every role and level. Prepare one STAR story per LP, use data, and be ready for a whiteboard or another demonstration. The mistakes they name are rambling and reading notes ([AWS](https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview)).
- **The A2C program:** described as fast career growth for new graduates and people early in their careers (from a copy of the posting at [jobs.ca](https://www.jobs.ca/job/2f38f208-664f-4dd4-b76d-4de4e23e87af)).
- **ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR ([posting](https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services)). That describes the job, not the interview.

**ProServe reports (N = 9 with a link):**
- **R1:** Blind, April 2025, associate cloud consultant, AppDev, level 4 ([R1](https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh)).
- **R2:** Blind, 2022, associate cloud app developer, A2C ([R2](https://www.teamblind.com/post/technical-phone-screen-associate-cloud-app-dev-a2c-proserve-zlbzhbro)).
- **R3:** Blind, 2022, associate data and ML engineer, A2C ([R3](https://www.teamblind.com/post/aws-proserve-w5fcxwtk)).
- **R4:** Blind, 2022, associate security consultant ([R4](https://www.teamblind.com/post/amazon-associate-security-consultant-interview-advice-oi7xgwkg)).
- **R5:** Glassdoor, 2021, associate consultant ([R5](https://www.glassdoor.ca/Interview/Amazon-Interview-E6036-RVW73447860.htm)).
- **R6:** Blind, 2021, senior, level 6 ([R6](https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr)).
- **R7:** Blind, 2021, ML loop ([R7](https://www.teamblind.com/post/aws-proserve-virtual-loop-5bdicuhk)).
- **R8:** Blind, 2020, DevOps consultant ([R8](https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2)).
- **R10:** Blind, October 2025, senior delivery consultant, generative AI and ML ([R10](https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj)).

R9 and R11 are left out of this count; see Gaps.

| Item | n of N (N = 9) | Typical form and length | Graded on | Sources |
|---|---|---|---|---|
| Leadership Principle questions | 7 of 9 (R1 to R7). None says there were none | STAR stories, with follow-up questions that dig into details. R1 had 3 LP questions in the phone screen. One AWS snippet, role not shown, says about 2 LPs per loop interviewer. The senior loop R6 was almost all LP | **Employer:** LP fit, with data and specifics. **A hired commenter on R6:** several stories per LP, always give the results, and expect questions on the details | R1 to R7, [AWS recruiters](https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview), [Glassdoor](https://www.glassdoor.ie/Interview/Amazon-Web-Services-Interview-E7470741-RVW77541766.htm) (snippet) |
| Phone screen that mixes cloud basics with LPs | 6 of 9 (R1, R2, R3, R4, R6, R8) | About 1 hour.<br>**R2:** about 80% technical, no live coding.<br>**R3:** 10 minutes of background, 20 of technical questions from the resume, 20 of LPs, 10 for your questions | **R2:** breadth of cloud basics: architecture, compute, networking, storage, content delivery, scripting.<br>**R3:** depth on your own tools and data pipelines | R1 to R4, R6, R8 |
| A loop of 4 or 5 interviews | 4 of 9 (R1, R6, R8, R10) | About 1 hour each, 5 to 7 hours in all (R1 was told this). R6 had 5 interviewers including a bar raiser. R8 had a whiteboard session. R10 named 3 technical rounds | **Employer:** each interviewer looks at a different side of you | R1, R6, R8, R10, [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) |
| Some coding | 4 of 9 (R1, R5, R8, R10). 3 of 9 say no LeetCode or no live coding (R1 for the loop, R2, R3) | **Associate:** one medium problem in the phone screen (R1), or an online coding exam (R5).<br>**Senior:** "ML coding" (R10) | Not stated | R1, R2, R3, R5, R8, R10 |
| Online assessment | 2 of 9 (R1, R5), and the AWS page names it | Work style and work sample | **Employer:** traits for the role. The work style part rests on the LPs | [AWS](https://aws.amazon.com/careers/how-we-hire/), R1, R5 |
| AI and ML depth | 3 machine learning reports (R3, R7, R10). None names SageMaker or Bedrock | **R3 (associate, 2022):** questions from the resume on tools and pipelines.<br>**R7 (2021):** basic AWS and LPs.<br>**R10 (senior, 2025):** ML system design, ML coding, and depth and breadth in data science | Not stated | R3, R7, R10 |
| Bar raiser | 1 of 9 (R6), and the AWS page names it | One interviewer from outside the team | **Employer:** the long-term hiring bar | [AWS](https://aws.amazon.com/careers/how-we-hire/), R6 |
| A 10-minute presentation at the start of each interview | 0 of 9 | Claimed only by a prep site that cites nothing | Not applicable | [dataford.io](https://dataford.io/interview-guides/amazon-web-services/consultant) (prep site; not opened, seen only as a snippet) |
| Written exercise or take-home | 0 of 9 | None | Not applicable | none |

**Productsup and SaaS delivery consultants.**
- **Productsup, other roles (N = 5 Glassdoor reviews as snippets, 2019 to 2026):**
  - a recruiter or talent screen (3 of 5);
  - hiring manager or technical interviews (2 of 5);
  - a practical exercise or presentation like the daily work (1 of 5, a sales role, December 2025);
  - a coding task (1 of 5, an engineering role, 2022).
  - Source: [Productsup](https://www.glassdoor.co.uk/Interview/Productsup-Interview-E2066782-RVW103495384.htm).
  - Indeed says fewer than 10 interviews, rated difficult, often more than a month ([Indeed](https://in.indeed.com/cmp/Productsup/interviews)).
- **Similar SaaS delivery jobs (N = 4):** a case study with a presentation appears at 3 of 4:
  - **Akeneo** (a product information company close to Productsup): a 60-minute case study with a presentation. From the employer's posting, now removed and seen as a snippet ([Akeneo](https://careers.akeneo.com/jobs/7979486-business-consultant)).
  - **Salesforce professional services:** a take-home case on a made-up client's implementation, presented to a panel (prep site, [Hacking the Case Interview](https://www.hackingthecaseinterview.com/pages/salesforce-case-interview)).
  - **New Relic:** a mock presentation from a case, in an older sales review ([New Relic](https://www.glassdoor.es/Entrevista/New-Relic-Entrevista-E461657-RVW22871146.htm)).
  - **The fourth, Stellic:** a one-hour role play or data review that took a lot of preparation ([Stellic](https://fr.glassdoor.ca/Entretien/Stellic-Entretien-E2305182-RVW98948347.htm)).

### Inferences
**Recommended tags for AWS ProServe Associate Delivery Consultant (N = 9).**
- **More important:**
  - LP stories (7 of 9). Have one per principle, with numbers. Start with Have Backbone; Disagree and Commit, the owner's weakest in practice runs.
  - The one-hour phone screen on cloud basics and your own tools (6 of 9).
  - The shape of a 5 to 7 hour loop (4 of 9).
  - One medium coding problem in Python (4 of 9 had some coding; 3 of 9 say no LeetCode).
  - The work style and work sample tests (2 of 9, and printed by AWS).
  - One machine learning or generative AI project told end to end on AWS. The associate report (R3) asked about the candidate's own pipeline, and senior loops add ML design (R10).
- **Less important:**
  - service details such as SageMaker or Bedrock settings (0 of 9 name them);
  - what a bar raiser is (1 of 9, plus the AWS page).
- **Can skip, unless the recruiter names them:**
  - a 10-minute presentation (0 of 9);
  - a written exercise (0 of 9).

**For Productsup and SaaS delivery consultants:**
- **More important:**
  - a case study that you present (3 of 4 similar jobs);
  - a role play or data review (1 of 4, a quarter).
- **Less important:**
  - explaining the product in plain words (1 Productsup question list);
  - a practical exercise like the daily work (1 of 5 Productsup reviews, a sales role).

### Gaps
- **No report for the role itself.** No 2024 to 2026 report for the Associate Delivery Consultant AI/ML loop (A2C Shared Delivery) was found. Only R1 is at associate level and recent.
- **Two snippets have no confirmed link, so they are not counted above:**
  - **R9:** a Glassdoor review from October 2025 for a senior generative AI and ML delivery consultant in EMEA (Europe, the Middle East and Africa). An online test, then two interviews with basic infrastructure and network questions. No AI or delivery topics, although the title promised them.
  - **R11:** a 2024 Glassdoor review of a ProServe consultant interview. Rated easy, one LP question.
- **Unknown AI and ML depth for associates.** No report says whether an associate AI/ML candidate is tested on SageMaker, Bedrock, ML pipelines or architecture whiteboards.
- **The presentation claim is unchecked.** The prep site with the 10-minute claim could not be opened (HTTP 429, too many requests).
- **Productsup.** No Delivery Consultant report. Kununu came back empty, and Welcome to the Jungle was not searched.

## 6. What do candidates most often say caused a rejection?

### Takeaway
Most rejected candidates never learn why. Where they do, the most common reason for forward deployed and solutions jobs is a missing experience that the job needed: 6 of 16 people who say why. Next come weak answers about themselves (5 of 16), then code that was not finished in time (4 of 16).

Other jobs:
- **Implementation and integration jobs:** the most common outcome is no reason at all. 4 got little or no feedback. 5 more got no offer and no reason: 4 for integration jobs, and 1 for a forward deployed job at Fieldguide. Feedback that contradicted the interview comes next (2).
- **AWS:** the recruiter often says that Amazon gives no feedback. The one stated reason, from 2021, was LP stories with too little data.

### Cited Findings
| Reason | Count | Role family | Source |
|---|---|---|---|
| A specific experience was missing (pre-sales, one cloud, hands-on Linux) | 6 of 16 rejected people who say why | Forward deployed, solutions | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Answers about themselves: no figures, too long, weak on a gap in the CV, or on why this company | 5 of 16 | Forward deployed, solutions | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Not enough code, or not in time | 4 of 16 | Forward deployed, solutions | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Location or visa | 1 of 16 | Forward deployed, solutions | [note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md) |
| Little, generic or no feedback, or silence | 4 | Implementation (Ironclad; Toast, after six interviews and a case; Rippling); Torc (an engineering role) | [Ironclad](https://www.glassdoor.ca/Interview/Ironclad-Interview-Questions-E1857680.htm), [Toast](https://www.glassdoor.com/Interview/Toast-Inc-Interview-E989964-RVW93333622.htm), [Rippling](https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW98255923.htm), [Torc](https://www.glassdoor.com/Interview/TORC-Robotics-Interview-E1027022-RVW95314561.htm) |
| No offer, and no reason given | 5 | Merge, Stripe, Heidi Health, InsideTrack (integration); Fieldguide (forward deployed) | [Merge](https://www.glassdoor.com.au/Interview/Merge-API-Interview-E4850154-RVW104231099.htm), [Fieldguide](https://www.glassdoor.com/Interview/Fieldguide-Interview-E7738290-RVW104453383.htm) |
| Feedback that contradicted the interview | 2 | Implementation (Stellic, told they had been too involved in implementations; Simpro) | [Stellic](https://fr.glassdoor.ca/Entretien/Stellic-Entretien-E2305182-RVW98948347.htm), [Simpro](https://www.glassdoor.co.in/Interview/Simpro-Interview-E1284211-RVW93047556.htm) |
| Not enough years in SaaS implementation or professional services | 1 | Implementation (Userpilot) | [Userpilot](https://www.glassdoor.com.au/Interview/Userpilot-Interview-E4308725-RVW91105940.htm) |
| Strong on the technical part, weak on the consulting part | 1 | Implementation (nCino) | [nCino](https://clear.glassdoor.nl/Interview/nCino-Interview-Questions-E838848_P2.htm) |
| Not concise enough in a role play | 1 | Implementation (HubSpot) | [HubSpot](https://www.glassdoor.co.uk/Interview/HubSpot-Interview-E227605-RVW17090868.htm) |
| Personality or fit | 1 | Implementation (Mediaocean) | [Mediaocean](https://www2.glassdoor.co.in/Interview/Mediaocean-Interview-E538207-RVW103071797.htm) |
| An exercise graded on criteria that were not in the brief | 1 | Forward deployed (Postman) | [Postman](https://www.glassdoor.com.au/Interview/Postman-Forward-Deployed-Engineer-Interview-Questions-EI_IE1926052.0,7_KO8,33.htm) |
| LP stories with too little data to decide | 1 (2021, level 6) | AWS ProServe | [R6](https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr) |
| No reason; the recruiter says AWS gives no feedback | 2 or more (2024 to 2025, roles not confirmed) | AWS | [Blind](https://www.teamblind.com/post/aws-interview-experience-no-feedback-no-communication-2jvzwap8), [Blind](https://www.teamblind.com/post/amazons-no-interview-feedback-is-garbage-bjeydntk) |
| Turned down the next day for "lacking signals" | 1 (role not confirmed) | OpenAI | [Glassdoor](https://www.glassdoor.co.uk/Interview/OpenAI-Interview-E2210885-RVW96456123.htm) (snippet) |
| A verbal yes, then no offer | 1 | ElevenLabs (solutions architect) | [Aced report](https://www.tryexponent.com/experiences/eleven-labs-solutions-architect-interview-ce0689) (snippet) |

**What prep sites and employers warn about.** These are claims, not counts of rejections.
- **Anthropic:** the values round is reported to fail the most candidates, even strong technical ones, when answers are weak or rehearsed. Waiting for the interviewer to narrow a design problem reads as weak ([Aced Anthropic](https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview)).
- **Palantir forward deployed engineers:** a generic reason for joining, weak culture fit, and failing the round that the hiring manager tests again ([Aced Palantir](https://www.aced.io/guides/palantir-forward-deployed-engineer-interview)).
- **Palantir strategists:** consulting-case habits such as sizing a market, forcing a memorized framework on the problem, talking without checking in, and repeating an error after a correction ([Aced strategist guide](https://www.aced.io/guides/palantir-deployment-strategist-interview)).
- **ElevenLabs:** jumping to a solution before the customer's pain is clear, examples with heavily shared credit, and treating the founder round as a formality ([Aced ElevenLabs](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview)).
- **AWS recruiters:** rambling, and reading prepared notes ([AWS](https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview)).
- **Ramp:** a middling coding result alone is not why people fail. Some with mixed coding results became strong forward deployed engineers ([Ramp](https://builders.ramp.com/post/forward-deployed-engineering)).

### Inferences
- **Across these families, three things fail people often:**
  - a gap in experience that the candidate cannot bridge with a story;
  - unfocused answers about themselves;
  - code that is not finished.
- **Implementation and AWS candidates rarely hear why,** so the stated reasons there are too few to rank.

### Gaps
- **Few people give a reason.** Only 16 of 36 rejected forward deployed and solutions candidates say why ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)), and about 10 implementation reports give any reason or feedback.
- **No rejection reasons for some families.** No count exists for Palantir strategists, for partner firms, or for enablement roles.

## 7. How does the study site compare: gaps and over-coverage

### Takeaway
**The site's forward deployed sheet fits the evidence well:**
- practical code, code you did not write, and APIs;
- a vague customer problem;
- design with AI;
- a take-home;
- a trial day;
- a senior leader.

**Three weak spots in that sheet:**
- **Timed online tests:** missing from the sheet.
- **Debugging code you did not write:** under-tagged on the topic page.
- **Palantir Foundry:** missing entirely.

**The implementation sheet has three structural gaps, because the title patterns send three very different jobs to it:**
- **Analysts** face SQL and Excel tests. The sheet tags SQL Less important and does not list Excel.
- **Integration engineers** face a build against an API. The sheet has no coding round.
- **AWS ProServe consultants** face LPs and cloud basics. The sheet has no LP round and no AWS basics.

**Enablement titles land on the forward deployed sheet,** which has no teaching or low-code build round.

**On the other side,** several sales topics and three implementation items tagged More important have no interview evidence in these families.

### Cited Findings
**Topic tags on the site.** From [se-topics-1.js](../../site/data/interview/se-topics-1.js) and [se-topics-2.js](../../site/data/interview/se-topics-2.js):
- **process:**
  - loopse, loopfde, recruiter, manager, why, stories, leader: all More important.
- **customer:**
  - More important: discovery, demo, present, objections, pilot, sales.
  - Less important: value, teach, upset, rfp.
- **tech:**
  - More important: screen, coding, takehome, design.
  - Less important: algo, aicoding, unfamiliar, assessment, evals.
- **fde:**
  - More important: decomp.
  - Less important: fit, change, learning, trial.
- **similar:**
  - More important: sa.
  - Less important: tam, impl, strategist.
- **end:**
  - More important: ask.
  - Less important: pay, close.
  - Can skip: leaveout.

**The `fde` job family** ([paths.js](../../site/data/paths.js)):
- **Titles it catches:** forward deployed, deployment strategist, engineer or specialist, AI deployment, AI enablement or AI solutions, enablement engineer, and field engineer.
- **Rounds:**

| Round | More | Less |
|---|---|---|
| recruiter | | |
| code | code-data, code-read, api, ai-tools | code-puzzle, sql, scripts, git, browser |
| case | vague, discovery, design-how, design-defend | bizcase, explain, reconcile, design-connect |
| design | rag, agents, aieval and other design subjects | |
| takehome | | |
| trial | | explain |
| final | leader, why, stories, project | |

**The `implementation` job family** ([paths.js](../../site/data/paths.js)):
- **Titles it catches:** implementation, onboarding, integration engineer, specialist or analyst, delivery consultant, professional services, and consultant.
- **Rounds:**

| Round | More | Less |
|---|---|---|
| recruiter | rounds-similar | |
| tech | api, method, design-connect, design-live, signin | sql, patterns, api-fault, http, reconcile, db-change, limit |
| customer | onboarding, roleplay, explain, angry, discovery | vague, plan, pm-people, demo, writing, products, metrics |
| takehome | | |
| final | leader, stories | |

The tech round's own text says that of 28 implementation postings, 71% name APIs, 57% troubleshooting, 50% going live and 39% SQL or data models.

**What the subject map shows** ([subjects.js](../../site/data/subjects.js)):
- **Subject that holds each topic:**
  - teach and learning are inside `explain`;
  - unfamiliar is inside `code-read`;
  - assessment is inside `tests`;
  - impl is inside `rounds-similar`;
  - strategist is inside `rounds-fde`.
- **Subjects missing from these two sheets:**
  - `excel` is in neither.
  - `tests` is in neither. It appears in the cloud support, software support and analyst sheets.
  - The Amazon LP link appears only in the cloud support `values` round (`behavioral.html?employer=amazon`).

**What the site says about Palantir and three platforms:**
- **Palantir Foundry:** none. Every "Foundry" hit in the site data is Microsoft Foundry (Azure), for example in `site/data/guide/data-ai.js`. There is no Palantir ontology, Workshop or AIP.
- **Agentforce, Copilot Studio, HL7 and FHIR:** no hits in `site/data`.

**The 'assessment' topic** lists timed code only for Scale AI and Palantir. It does not list ElevenLabs or Salesforce ([se-topics-2.js](../../site/data/interview/se-topics-2.js)).

**The source 'meridian'** is labeled "careers page with interview questions and answers" ([se-sources.js](../../site/data/interview/se-sources.js)). The page read on 2026-12-23 is a hiring FAQ: process steps, a possible skills exercise, and live coding for technical roles. It has no list of questions and answers ([MeridianLink](https://www.meridianlink.com/careers/)).

### Inferences
#### Gaps in the site: items to add

| # | Item to add | Evidence | Where it would go | Tag |
|---|---|---|---|---|
| 1 | Timed online coding test for forward deployed jobs (CodeSignal, HackerRank) | **Employers:** 3 of 10 (ElevenLabs 60 minutes; Palantir with coding, SQL and an API task; Salesforce in one report).<br>**Reports:** 7 of 45 | Add `tests` to the `fde` code round, or a round of its own. Add ElevenLabs and Salesforce to topic `assessment` | More important |
| 2 | Amazon Leadership Principles for AWS ProServe | **Reports:** 7 of 9 ProServe reports.<br>**Employer:** AWS tells every candidate to prepare STAR stories for the LPs | A round in `implementation` for Amazon only, like the cloud support `values` round, with `stories`, `why` and the Amazon prompts link | More important |
| 3 | AWS cloud basics for the ProServe phone screen: compute, networks, storage, containers versus virtual machines, your own tools | **Reports:** 6 of 9 phone screens | `aws-core`, `net-short`, `compute` and `docker` exist but are not in `implementation`. Add them for AWS only | More important |
| 4 | AWS work style and work sample tests | **Employer:** printed by AWS.<br>**Reports:** 2 of 9 | Add `tests` (and its work styles drill) to `implementation`, for AWS | More important |
| 5 | Excel test for implementation analysts | **Employers:** 4 of 8 analyst employers | Add `excel` to `implementation`, marked for analyst titles | More important |
| 6 | SQL test for implementation analysts | **Employers:** 6 of 8 analyst employers. Engineers: 2 of 24 | Move `sql` from Less to More in `implementation` for analyst titles, or add an analyst test round with `sql` and `excel` | More important (analysts) |
| 7 | A build against an API for integration engineers (Torc, Oddball) | **Employers:** 5 of 7 integration employers, plus 4 reports with no employer named | A round in `implementation` for integration titles: `api`, `code-data`, `design-connect`, `api-fault`, `signin`, `takehome` | More important |
| 8 | A teaching session, and an AI or low-code flow you build and explain, for enablement titles (OVHcloud, QTS) | **Sources:** teaching 4 of 12, building 4 of 12 | The `fde` sheet catches these titles but has no such round, and `explain` (which holds `teach`) is only Less in two rounds. Add an enablement round with `explain`, `project`, `demo`, `ai-tools` and `agents`, or a sheet of its own | More important |
| 9 | Palantir Foundry basics, and the Foundry take-home with a short recorded video | **Palantir:** 3 snippets.<br>**Partners:** 1 of 3 firms (Deloitte).<br>**Ethicrithm posting:** asks for Foundry delivery | Topic `strategist`, or a new topic in group `fde` | More important (Palantir and partner roles) |
| 10 | The learning round in an invented language like SQL, with SQL fluency first | **Palantir:** names a learning interview.<br>**Reports:** 1.<br>**Prep guides:** 2 | Topic `learning` covers it. Put `sql` and `explain` on the `fde` code or case round, marked "for Palantir" | More important (Palantir) |
| 11 | A 10-minute talk on a topic that you choose | **Employers:** 2 of 24 implementation (Epic, Simpro). Presentations overall: 7 of 24 | Topic `teach` is three minutes. Add a 10-minute version with slides, and put `project` (which holds `present`) in the `implementation` customer round | Less important |
| 12 | A values round about the employer's mission (Anthropic) | **Employers:** 1 of 10 as a round of its own. A prep site calls it the round that fails the most people | `why` and `stories` cover motivation in general | Less important (More if applying to Anthropic) |
| 13 | A coding task in stages, each adding requirements | **Employers:** 1 of 10 (Anthropic, prep site) | Topic `coding` shows a task in one step | Less important |
| 14 | Agentforce, Apex and Flow | **Employers:** 1 of 10 (Salesforce, from a prep compilation) | None on the site | Less important (Salesforce only) |
| 15 | Observability: OpenTelemetry, SLOs, sampling, moving off Splunk or Datadog | **Postings only:** Honeycomb and Observe, both employers the owner applied to | Material exists in the devops parts, such as subject `monitoring`. Link it from `fde` and `implementation` for these two employers | Less important |
| 16 | Health care data standards (HL7, FHIR) | **Reports:** 1 with no employer named (an HL7 take-home). The Oddball posting works with CMS data files | None on the site | Less important (Can skip outside health care) |
| 17 | A paid trial or a shadow day for implementation | **Employers:** 2 of 24 (PostHog, PERQ) | Topic `trial` exists. The `implementation` sheet has no trial round | Less important |

**Site items tagged lower than the evidence.**
- **`unfamiliar`** (Working in code you did not write): Less now. Make it More for forward deployed jobs: 5 of 10 employers, 6 of 45 reports. The `fde` code round already lists `code-read` as More, so the topic tag and the sheet disagree.
- **`assessment`** (Online tests): Less now. Make it More for ElevenLabs, Palantir and Salesforce (3 of 10 employers), and for AWS, which prints the step.
- **`impl`** (Implementation and onboarding): Less now. Make it More for readers of the implementation sheet: a case in 12 of 24, a presentation in 7 of 24, a mock call in 3 of 24.
- **`strategist`** (Deployment strategist): Less now. Make it More for Palantir and partner roles such as Ethicrithm, and add the Foundry take-home to its Palantir row.
- **`learning`**: Less now. Make it More for Palantir, which names a learning interview.
- **`teach`**: Less now. Make it More for enablement titles (4 of 12).
- **Confirmed as they are:** `decomp` (More: 14 of 25 jobs, 5 of 10 employers) and `trial` (Less: 0 of 10 named employers, all large). The 90-day plan row in `leaveout` (Can skip) also holds: 0 of 24 implementation employers, 0 of 7 integration, 0 of 9 ProServe reports and 0 of 10 forward deployed employers ask for one.

#### Site items that interviews do not test: tag Can skip or cut for these families

| Site item (id) | Tag now | Evidence in these families | Recommended |
|---|---|---|---|
| `objections` (Objections and competitors) | More | 0 of 10 forward deployed employers, 0 of 24 implementation, 0 of 7 integration, 0 of 9 ProServe. Objections are in 0% of forward deployed postings ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)) | Can skip for forward deployed, implementation and delivery. Keep for solutions engineers |
| `sales` (Working with the account executive) | More | No interview evidence in these families. Account executives are in 3% of forward deployed postings ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)) | Can skip for forward deployed and implementation |
| `rfp` (Security questionnaires and requests for proposal) | Less | 0 reports in this pass. Requests for proposal are in 1% to 2% of postings ([note 31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)) | Can skip |
| `algo` (When the coding round is a puzzle) | Less | 0 of 8 analysts, 0 of 24 implementation, 0 of 7 integration (no HackerRank or CodeSignal named). Forward deployed: 4 of 45 reports | Can skip for the implementation sheet. Keep Less for forward deployed |
| `pilot` (Planning a proof of concept) | More | 0 of 10 forward deployed employers in this pass, 0 of 24 implementation. Proofs of concept are in 19% of forward deployed postings | Less for forward deployed. Defending a pilot's result matters for some deployment strategist jobs, such as Cursor. Can skip for implementation |
| `value` (The business case) | Less | 0 in implementation interviews | Can skip for implementation. Keep Less elsewhere |
| `design-live` in the `implementation` tech round | More in that round | 0 of 24 implementation and 0 of 7 integration reports ask about going live. 50% of postings name it | Less |
| `method` in the `implementation` tech round | More in that round | 0 of 24 and 0 of 7 reports show a troubleshooting case. 57% of postings name troubleshooting | Less (keep More for the support sheets) |
| `signin` in the `implementation` tech round | More in that round | 1 of 7 integration (Blend: authentication basics), 0 of 24 implementation | Less |
| `angry` in the `implementation` customer round | More in that round | No report names an angry customer. Role plays at 3 of 24 | Less |

**Notes for the people who keep the site** (reading only; nothing was changed):
- **Wrong label.** The label of source `meridian` should say "careers page with a hiring FAQ", not interview questions and answers.
- **Out-of-date notes.** These two notes predate this pass:
  - the `implementation` "sure" note in [paths.js](../../site/data/paths.js), which says no report could be opened;
  - the `impl` topic text, which says few reports were found.
- **What this pass found.** Glassdoor snippets now exist for 24 implementation engineer employers, 8 analyst employers and 7 integration employers. None of those pages could be opened, and many reports are old or undated.

### Gaps
- **Only the topic titles, tags and some topic text were read.** These files were not read: `se-patterns.js`, `se-practice.js`, `se-scenarios.js` and the guides. So a case there may already cover some of the gaps above, such as a kickoff call or an API build.
- **No counts for the solutions engineer and customer success parts.** They were not counted in this pass, so the "Can skip" advice covers only the forward deployed, implementation, integration, enablement and delivery readers.
