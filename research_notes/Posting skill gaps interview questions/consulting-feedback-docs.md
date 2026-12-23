# Consulting, product feedback and documentation: what 2025 and 2026 interviews ask

Research notes, 2026-12-23. For implementation and customer success, technical account manager (TAM), solutions engineer (SE), support engineer and forward deployed engineer (FDE) jobs in the United States.

How to read this:

- Tags: **More important** means several sources show interviewers ask it. **Less important** means it comes up, but in only one or two sources or only for some roles. **Can skip** means interviews rarely ask it directly.
- Counts: "Found in N sources" counts separate websites or employer pages that list the question or describe the task. Two question pages on one site count once. Most sources are interview-prep sites and employer handbooks, not a random sample of interviews, so treat counts as a rough guide to how common a question is, not as a statistic.
- "(snippet)" means I saw the text only in search results and could not open the page (for example startup.jobs returned 403 Forbidden to the fetch tool).
- Second review, 2026-12-23: the startup.jobs, Teal, DigitalDefynd, 4 Day Week, Good Space, Automattic, Doist, Harness and Rootly pages were opened (startup.jobs and Teal in a browser), and the bullets below now say what those pages say. "(read 2026-12-23)" marks them. Glassdoor, Jobya, the Cursor prep course, the birdcar blog, TechTarget and Nobl9 are still snippets; Jobya, the Cursor course and birdcar no longer load at all.
- Live employer pages (GitLab handbook, PostHog handbook, Microsoft style guide) were read on 2026-12-23. Older sources give their year.
- The 60-second answers are my drafts. Words in [brackets] are places for the owner's real story and real numbers. Do not use them with made-up numbers. Sentences outside the brackets that say what happened (for example "They took that plan") are placeholders too: keep them only if they are true of the owner's story. The site's versions of these answers are hedged and use whole-sentence "Your example" slots instead.
- No leaked or confidential test content is included. Where a candidate report names a specific test prompt, I describe only its format.

## A. Consulting skills with customers: questions, follow-ups, frequency and good answers

### Takeaway

Interviews test consulting skill mostly through one situation: the customer wants something you should not simply say yes to (more than the contract covers, an unsafe or unrealistic request, a vague problem). Good answers across sources follow the same pattern: ask what the customer is trying to achieve, show the options and their trade-offs, offer a path forward (a change request, a phase two, a workaround) rather than a flat no, confirm who on the customer side approves, and write the agreement down. SE and FDE loops also test it live as a discovery role-play.

### Cited Findings

**A1. "The customer wants more than the contract covers" (scope creep). More important. Found in 5 sources.**

- Glassdoor's question pages for technical implementation consultant, implementation and implementation project manager roles all show a question asking for an example of managing a project with a tight deadline and scope creep (search result titles only). ([Glassdoor, technical implementation consultant questions](https://static-pc.glassdoor.fr/Interview/technical-implementation-consultant-interview-questions-SRCH_KO0,35_IP719.htm); [Glassdoor, implementation project manager questions](https://static.glassdoor.fr/Interview/implementation-project-manager-interview-questions-SRCH_KO0,30_IP99.htm))
- Teal's implementation consultant guide asks how you manage scope creep during an implementation. Its sample answer documents the requirements and gets written approval of the scope at kickoff (read 2026-12-23; the old address now redirects to tealhq.com/career-paths/implementation-consultant-interview-questions). A search summary also said the question checks whether you can balance customer satisfaction with project limits, and that the answer should say how you handle requests that arrive after kickoff. ([Teal, implementation consultant interview questions](https://www.tealhq.com/career-paths/implementation-consultant-interview-questions))
- The FDE behavioral lesson on aced.io (the course site formerly at tryexponent.com; no date shown) names client scoping and pushing back tactfully as customer interaction themes. It says a good answer holds the boundary but keeps the relationship by offering a path, such as a change request or a phase two, instead of a flat refusal. ([aced.io, FDE customer interaction questions](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions))
- An Educative FDE lesson (no date shown) uses a role-play where a support supervisor asks for automatic routing of urgent complaints at 99 percent accuracy by the next day. Good handling, per the lesson: clarify the real task and what success means before picking tools, present scope options with trade-offs, refuse to promise an accuracy number without evaluation evidence, confirm who can approve a scope change, keep the customer's main goal central, and send a written handoff with the agreed scope, limits and next steps. The lesson says its timings and criteria are illustrative and not shared by every employer. ([Educative, customer role play and scope changes](https://www.educative.io/courses/forward-deployed-engineer/customer-role-play-and-scope-changes))
- A TAM question list updated in December 2026 asks how you handle scope creep when customers request features outside the agreed roadmap (question 9; read 2026-12-23). The sample answers are the site's own. ([DigitalDefynd, TAM interview questions 2026](https://digitaldefynd.com/IQ/technical-account-manager-interview-questions-and-answers/))
- On the job side, GitLab's professional services engineer job family asks for a consultative approach ("does not focus on just doing the work"), delivery against the SOW, managing customer expectations and project scope discussions, and giving technical recommendations that shape customer decisions. ([GitLab, Professional Services Engineer job family](https://handbook.gitlab.com/job-description-library/sales/professional-services-engineer/))

**A2. "A customer asks for something that is a bad idea" or "a time you had to say no". More important. Found in 3 sources (startup.jobs has it in two lists, counted once).**

- aced.io's FDE lesson works through a story where the customer asked for something the system could not do reliably, and the candidate had to decline without losing trust. It says to frame the story as working together through a trade-off, and warns against telling it as winning an argument or as "I told them it couldn't be done." It also says nearly every customer story draws the follow-up "what would you do differently?" ([aced.io, FDE customer interaction questions](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions))
- A startup.jobs customer success list asks for a time you had to say no to a feature request and still strengthened the relationship (read 2026-12-23). ([startup.jobs, client success manager questions](https://startup.jobs/interview-questions/client-success-manager))
- A startup.jobs TAM list asks about a customer who needed a feature your product didn't have: how you managed expectations and still moved the relationship forward. Its sample answer acknowledges the gap, validates the use case, offers a temporary workaround with clear trade-offs, and logs a feature request with quantified impact (read 2026-12-23). ([startup.jobs, technical account manager questions](https://startup.jobs/interview-questions/technical-account-manager))
- The Educative 99-percent-accuracy role-play above is the same kind of request: an unrealistic target with a deadline. ([Educative](https://www.educative.io/courses/forward-deployed-engineer/customer-role-play-and-scope-changes))
- How a real team handles it: when GitLab's professional services engagement manager or technical architect disagrees with the approach a customer proposed, they hold an internal call with the account team, lay out why the current path is wrong, define better alternatives, and agree a plan for telling the customer, with one named owner for that conversation. ([GitLab, PS scoping information](https://handbook.gitlab.com/handbook/customer-experience/professional-services-engineering/engagement-mgmt/scoping-information/))

**A3. Discovery: "here is a vague customer problem, ask your questions". More important for SE and FDE, Less important for CSM and support. Found in 4 sources.**

- aced.io's solutions architect lesson (credited to a Salesforce senior solutions architect; no date) says the interviewer gives a vague technical prompt and expects you to refine it with questions. It suggests asking for business context first, then pinning down vague words (for example, does "secure storage" mean a specific rule such as GDPR, or data that must stay in one region). Interviewers watch listening, preparation on the customer's industry, and grasp of limits such as security and deployment. End by restating the business context, the problems to solve and the limits, then propose a next step such as a deeper technical session or a tailored demo. Mistakes it names: jumping to a solution before understanding the business problem, and proposing to rip out a competitor's product instead of finding where yours fits. ([aced.io, SA discovery calls](https://www.aced.io/courses/solution-architect-interview/sa-customer-interaction/discovery-calls))
- In the Educative FDE role-play, the strong opening questions are: what happens if an urgent complaint is missed, how the team reviews complaints today, what data is available, and who can approve changes to scope. ([Educative](https://www.educative.io/courses/forward-deployed-engineer/customer-role-play-and-scope-changes))
- A startup.jobs implementation manager list asks you to walk through your end-to-end implementation method for a B2B SaaS product, and to describe a troubled implementation you inherited and turned around (snippet). ([startup.jobs, implementation manager questions](https://startup.jobs/interview-questions/implementation-manager))
- A Glassdoor page for senior implementation consultants includes a question about rolling out SaaS for large multinational customers (snippet). ([Glassdoor, senior implementation consultant questions](https://static.glassdoor.com.ar/Interview/senior-implementation-consultant-interview-questions-SRCH_KO0,32_IP3.htm))
- Microsoft's Dynamics 365 deployment training tells consultants to ask about users' needs rather than detailed system settings, because working out the technical details is the consultant's job (snippet; training guidance, not an interview). ([Microsoft Learn, Dynamics 365 deployment module](https://learn.microsoft.com/en-us/training/modules/design-dynamics-365-deployment/questions))

**A4. "How do you run a workshop?" Less important. Found as an interview task in 1 source; named in job descriptions.**

- Help Scout's list of hiring projects (July 2022), written as advice to other hiring teams rather than as Help Scout's own process, includes a presentation, such as a customer kickoff call presentation for a role close to customer success. It tells interviewers to watch how the candidate answers questions on the spot, to ask how they prepared, and to judge how polished the delivery is. ([Help Scout, customer service hiring project ideas, 2022](https://www.helpscout.com/blog/customer-service-hiring-project-ideas/))
- A Salesforce consulting guide splits a requirements workshop into preparation before the session and follow-up after it, when notes become concrete requirements. It warns consultants not to only ask how the customer works today and forget they are there to advise (snippet). ([Salesforce Ben, discovery workshops](https://www.salesforceben.com/gathering-salesforce-requirements-running-discovery-workshops/))
- GitLab's professional services engineer job expects the engineer to run technical workshops and training sessions alone at the intermediate level, and GitLab's solutions architect job lists workshop facilitation experience as a requirement for senior solutions architects. ([GitLab, PSE job family](https://handbook.gitlab.com/job-description-library/sales/professional-services-engineer/); [GitLab, Solutions Architect job family](https://handbook.gitlab.com/job-description-library/sales/solutions-architect/))

**A5. "How do you scope a project or a statement of work (SOW)?" Less important. Not found as an interview question in this search (Teal's scope creep question comes closest); described in detail on employer pages.**

- GitLab's professional services engagement manager process: meet the customer to learn the current state, limits and desired outcomes; build an estimate; write a proposal with the current understanding, desired outcome, method, timeline, customer responsibilities and price; revise it on customer feedback; then write an order form or SOW; review delivery risks; and get internal and customer approval. ([GitLab, PS engagement management](https://handbook.gitlab.com/handbook/customer-experience/professional-services-engineering/engagement-mgmt/))
- At GitLab, any professional services estimate over $50,000 needs a technical architect's review of the scoping issue before an SOW is written. ([GitLab, PS scoping information](https://handbook.gitlab.com/handbook/customer-experience/professional-services-engineering/engagement-mgmt/scoping-information/))
- Teal's sample answer to its scope creep question documents the requirements and gets written approval of the scope at kickoff (read 2026-12-23). A search summary also mentioned a scope charter with stakeholder sign-off. ([Teal](https://www.tealhq.com/career-paths/implementation-consultant-interview-questions))

**A6. "Explain a technical limit to a non-technical person" and "how do you give a recommendation?" Less important by count: found in 1 source (two aced.io lessons). It may be asked more often in SE loops, but this search did not confirm that.**

- aced.io's FDE lesson lists explaining a technical limitation to a non-technical stakeholder, a time you told leadership their timeline was unrealistic, and influencing without authority. It names six behaviors to show: explain why, not only how; translate technical points live in plain words or with an analogy; handle pushback with tact; change your level of detail for the audience; say when you do not know and give a path forward; and tie the story to a measurable business result. Pitfalls: leaving the customer out of the story, staying in jargon, stopping at the technical result, and making up experience. ([aced.io](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions))
- aced.io's SA lesson ends discovery with a summary and a recommended next step. ([aced.io, SA discovery calls](https://www.aced.io/courses/solution-architect-interview/sa-customer-interaction/discovery-calls))

**A7. Frameworks candidates use.**

- BLUF then CARL (from the aced.io FDE lesson): open with the customer outcome in one line, then a short Context, most of the time on Action, a Result the customer felt, and a Lesson. More important (it fits every story above). ([aced.io](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions))
- STAR (Situation, Task, Action, Result): GitLab's support hiring page tells candidates to prepare with STAR for its behavioral panel. More important. ([GitLab, Interviewing at GitLab: Customer Support](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/))
- Pyramid principle: developed by Barbara Minto at McKinsey; put the main answer at the top, then grouped reasons, then the evidence. SCQA (Situation, Complication, Question, Answer) is the lead-in, and SCR (Situation, Complication, Resolution) is the shorter form. These come from management consulting case interview sites (2026-dated pages), not from SE or implementation hiring pages. Less important: use the structure, do not name it. ([StrategyCase, pyramid principle](https://strategycase.com/the-pyramid-principle-case-interview/); [Management Consulted, SCR framework](https://managementconsulted.com/mckinsey-scr-framework/); [Management Consulted, SCQA](https://managementconsulted.com/scqa-framework/))
- SCORE (Situation, Complication, Outcome expectation, Remedial action, End result) is a consulting-site variant of SCR for behavioral answers. Can skip. ([StrategyCase, SCORE framework](https://strategycase.com/the-score-framework-the-best-tool-to-answer-behavioral-interview-questions/))

### Inferences

- The single most useful thing to prepare for consulting questions is one strong "I did not just say yes" story. It answers A1, A2 and A6, and most loops for these roles ask one of them.
- The good-answer pattern is the same in every source: ask the goal behind the request, bring evidence, give two or three options with cost and time, offer a path, name who approves, and confirm in writing. Interviewers seem to score the path forward more than the refusal.
- For the owner, LLM application work gives a natural story for A2: a stakeholder who wants an LLM feature to be fully accurate or fully automatic. The Educative role-play uses almost the same situation, which suggests FDE interviewers like it.
- Discovery role-plays (A3) are where SE and FDE loops test consulting live. Practice asking five or six questions before proposing anything, then a 30-second summary.
- Framework names matter less than answer-first structure. No SE or implementation source says interviewers score the pyramid principle by name.

### Draft 60-second answers

**"A customer wants more than the contract covers. What do you do?"** (More important)

"On one project, [the customer] asked for [real-time data] when the agreed scope was [a nightly batch load]. I did not say yes or no on the call. First I asked what problem real time would solve. It turned out [their sales team needed fresh numbers by 9 a.m.]. Then I wrote up three options: move the nightly load earlier, which fit the current scope; add an [hourly incremental load] as a change request, with my estimate of [X days]; or plan true streaming as a phase two. I named who on their side had to approve a change, and I copied the account owner. They chose [the earlier load now and the hourly load as a small change order], and we still delivered on the original date. What I learned: ask for the goal behind a request before talking about scope, and always put the options and their cost in writing."

**"A customer asks for something you think is a bad idea."** (More important)

"A stakeholder wanted an LLM feature to [answer customer questions with no human review], [by the end of the month]. I did not argue that it was impossible. I asked what happens when an answer is wrong and who would catch it. Then I ran a quick test on [50] real questions and showed the results: [it was right on X of 50, and the misses were the costly kind]. I offered a path: launch it as a draft that an agent approves, measure accuracy every week, and switch on automatic answers only for question types that pass a bar we agreed on together. They took that plan. My rule in these cases is: bring evidence, give a safer way to reach the same goal, and let the customer decide with the trade-off in front of them."

**"How do you give a recommendation to a customer?"** (Less important)

"I lead with the recommendation in one sentence, then give two or three reasons, then what it costs and what I need from them. For example: 'I recommend we keep the batch pipeline and add an hourly refresh for the two sales tables. It meets your 9 a.m. need, it costs [X days], and it avoids running a streaming system you would have to support. I need [your data owner] to confirm which tables matter.' Then I stop and ask what would change their mind. If they push back, I ask what I am missing before I defend my view. I send the same recommendation in writing after the call, so the decision and the reasons are on record."

### Key terms

- **Statement of work (SOW):** the contract document that says what will be delivered, by when, who does what, and the price.
- **Scope creep:** work growing past what was agreed, one small request at a time, without changing the time or price.
- **Change request (change order):** a written request to change the agreed scope, with its effect on time and cost, approved by both sides before the extra work starts.
- **Discovery:** the questions you ask before proposing anything, to learn the business goal, how things work today, the limits, and who decides.
- **Pyramid principle:** give the answer first, then the few reasons that support it, then the evidence.
- **BLUF:** "bottom line up front"; say the outcome or the answer in your first sentence.

### Gaps

- I found no 2025 or 2026 Reddit or Blind threads that list these questions for United States implementation or SE roles, so the counts lean on prep sites and employer pages. A Reddit-only search returned no Reddit threads.
- No source for these roles describes "hypothesis-driven" work as an interview topic. It appears to be a management consulting term that these loops do not test by name.
- Exact interview wording for "how do you run a workshop" is thin. Only Help Scout's kickoff presentation (2022) is a published task, and job descriptions name workshops without saying how they are tested.
- startup.jobs pages blocked the fetch tool, so their questions first came from search snippets. The second review read them in a browser on 2026-12-23 and corrected their wording here.
- The aced.io and Educative course pages show no date, so I cannot confirm they are from 2025 or 2026. FDE as a job family became common in 2025, which suggests they are recent, but that is not confirmed.

## B. Bringing customer product feedback to product teams (voice of the customer)

### Takeaway

Two questions dominate: "tell me about feedback you brought to the product team" and "a big customer demands a feature (or threatens to leave over one)". The follow-up to both is "how do you decide which requests matter?" A good answer shows judgment (one customer's custom wish versus a problem many customers share), numbers (how many accounts, how much revenue, renewal dates), the problem in the customer's words rather than a solution, evidence (quotes, ticket links, dates), what you did for the customer meanwhile, and closing the loop when it ships. PostHog's public handbook is the clearest published example of how a team logs and counts requests.

### Cited Findings

**B1. "Tell me about feedback you brought to the product team." More important. Found in 3 sites (Exponent's question pages now belong to aced.io, so the first count of 4 counted one site twice).**

- aced.io's FDE lesson lists a time you took customer feedback into a product improvement. It says the question tests whether you can carry feedback to the product team and judge which feedback applies to many customers; strong answers separate a one-off custom request from a feature worth taking to product. ([aced.io, FDE customer interaction questions](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions))
- aced.io's question bank, which took over Exponent's (the tryexponent.com pages redirect there), has two question pages on the same theme (read 2026-12-23). Question 527, a time you used customer feedback to drive innovation, is listed from product manager and growth marketing manager interviews at Amazon, OpenAI and Blend. Question 6594, a time you took customer feedback into a product improvement or a new feature, is listed from 2 forward deployed engineer interviews at Rippling and Cohere. ([aced.io, question 527](https://www.aced.io/questions/527/using-customer-feedback-for-innovation); [aced.io, question 6594](https://www.aced.io/questions/6594/customer-feedback-product-improvement))
- A startup.jobs TAM list asks how you prioritize and advocate customer feature requests with product without becoming a request queue. Its sample answer weighs business value, frequency across accounts, ARR at risk and effort, and groups requests into themes (read 2026-12-23). ([startup.jobs, TAM questions](https://startup.jobs/interview-questions/technical-account-manager))
- The DigitalDefynd TAM list (updated December 2026) asks for an example of when you influenced the product roadmap based on customer feedback (question 28; read 2026-12-23). A search summary also described a sample answer with regular syncs with engineering and product. ([DigitalDefynd, TAM questions 2026](https://digitaldefynd.com/IQ/technical-account-manager-interview-questions-and-answers/))
- Job descriptions name it directly. GitLab's solutions architect job family says SAs become the voice of the customer back to product management. GitLab's support engineer job asks engineers to work with product managers on goals and roadmap based on what they hear from customers, and to write bug reports for hand-off to development. GitLab's senior professional services engineer works with product and engineering to give field feedback and influence the roadmap. ([GitLab, Solutions Architect](https://handbook.gitlab.com/job-description-library/sales/solutions-architect/); [GitLab, Support Engineer](https://handbook.gitlab.com/job-description-library/engineering/support-engineer/); [GitLab, PSE](https://handbook.gitlab.com/job-description-library/sales/professional-services-engineer/))

**B2. "A big customer demands a feature" or "threatens to churn over a missing feature". More important. Found in 3 sources (startup.jobs has it in two lists, counted once).**

- A startup.jobs customer success list asks: a customer threatens to churn over a missing feature that will not ship for six months; what is your plan? Its guidance asks you to quantify the impact, offer workarounds, align executives and propose commercial options; the sample answer offers a temporary concession tied to adoption milestones and a review in 30 days (read 2026-12-23). ([startup.jobs, client success manager questions](https://startup.jobs/interview-questions/client-success-manager))
- The startup.jobs TAM list asks about a customer who needed a feature your product didn't have; the sample answer acknowledges the gap, validates the use case, offers a temporary workaround with trade-offs, and logs a request with quantified impact (read 2026-12-23). ([startup.jobs, TAM questions](https://startup.jobs/interview-questions/technical-account-manager))
- A 4 Day Week CSM list (published September 2023, updated August 2026) asks how you handle feature requests that are not on the product roadmap (question 9; read 2026-12-23). A search summary said its sample answer acknowledges the input and passes it to product. ([4dayweek.io, CSM questions](https://4dayweek.io/interview-questions/customer-success-manager))
- The 2026 DigitalDefynd TAM list asks how you handle scope creep when customers request features outside the agreed roadmap (read 2026-12-23). It has no question about a customer who threatens to leave. ([DigitalDefynd](https://digitaldefynd.com/IQ/technical-account-manager-interview-questions-and-answers/))
- How a real team handles it: PostHog's customer success handbook says it will not build a niche feature for one big customer, but captures and feeds back requests that would help several customers. If a customer is at risk of churning or unhappy about a missing feature, the CSM posts in the product team's Slack channel with the urgency and the account's ARR and tags the team lead. The CSM still owns the customer and may need to follow up, because the product team lacks the customer context. The handbook also says not to create false urgency. ([PostHog handbook, feature request tracking](https://posthog.com/handbook/customer-success/feature-requests))

**B3. "How do you decide which requests matter?" More important (the usual follow-up to B1 and B2). Found in 3 interview sources, plus practice guides.**

- startup.jobs (TAM, not becoming a request queue), aced.io (which feedback applies to many customers) and PostHog (several customers, not one big one) all frame it as separating a shared problem from a one-off. ([startup.jobs TAM](https://startup.jobs/interview-questions/technical-account-manager); [aced.io](https://www.aced.io/courses/forward-deployed-engineering/fde-behavioral/answering-customer-interaction-questions); [PostHog](https://posthog.com/handbook/customer-success/feature-requests))
- Outreach suggests asking how many customers face the problem and the total ARR of those accounts. ([Outreach, customer-led product roadmap](https://outreach.io/resources/blog/customer-led-product-roadmap-b2b-saas))
- Plane suggests linking each request to the company, account size, ARR, segment and lifecycle stage. ([Plane, managing feature requests at scale](https://plane.so/blog/managing-feature-requests-from-customers-at-scale))
- Mind the Product suggests customer success record the account health and renewal date with each request. ([Mind the Product, B2B feature request process](https://www.mindtheproduct.com/creating-a-feature-request-process-for-b2b-product-and-customer-success-teams.md))
- Beamer lists revenue or retention impact as a ranking factor. ([Beamer, feature request 101](https://www.getbeamer.com/blog/feature-request-101))
- Caveat: Outreach, Plane, Beamer and similar pages are vendor blogs selling feedback tools, so their weighting rules are suggestions, not an industry standard.

**B4. What a good feedback report contains. More important (it is what interviewers listen for in B1).**

- PostHog's request form: a one-line title saying what the customer needs, written for a product team with none of your context; a description in the customer's language, including the workaround they use today and why it is not enough; the account; the product areas, which route it to a team; and evidence. A request with no evidence is much harder for a product team to act on. ([PostHog](https://posthog.com/handbook/customer-success/feature-requests))
- PostHog's evidence item for each account: a short internal summary, the customer's exact quote (pasted, not paraphrased, because a direct quote carries the most weight), the source (call or ticket), the date asked (so a team can see whether it is fresh or two quarters old), a link to the thread or ticket, and screenshots if helpful. ([PostHog](https://posthog.com/handbook/customer-success/feature-requests))
- Inference from these fields: the report answers who, how many, how much money, what problem (not what solution), and with what proof.

**B5. How support and customer success teams log and count requests. Less important as an interview question; useful background for B1 to B3.**

- PostHog keeps one request record per need and adds each new asking account to it, rather than filing a new one; people must search first, because a duplicate splits the evidence for one need. Statuses are Requested, Planned, Completed, Won't fix and Duplicate, with an optional High, Medium or Low priority set once a team picks it up. Duplicates are marked and their evidence is moved, not deleted. Non-urgent requests are shared with teams before quarterly planning. ([PostHog](https://posthog.com/handbook/customer-success/feature-requests))
- UserVoice recommends pulling feedback from sales, success, support and in-product channels into one place. ([UserVoice, managing feature requests](https://uservoice.com/blog/managing-feature-requests))
- Plane describes a flow where requests are centralized, tagged by category, counted by how often they appear, and weighed against business priorities. ([Plane](https://plane.so/blog/managing-feature-requests-from-customers-at-scale))
- One guide uses priority levels from P0 (blocks core use) to P3 (nice to have). ([Rework, customer feedback management](https://resources.rework.com/fr/libraries/post-sale-management/customer-feedback-management))
- Atlassian's Trello blog calls keeping requesters updated and following up after a feature ships one of the biggest problems for customer success teams; a Monetizely guide lists not telling users their request shipped as a common failure. ([Atlassian, 3 ways to manage feature requests](https://www.atlassian.com/blog/trello/3-ways-to-manage-feature-requests); [Monetizely, feature request metrics](https://www.getmonetizely.com/articles/the-complete-guide-to-tracking-feature-request-and-feedback-metrics-for-saas-success))
- Tools named in these guides: spreadsheets, Trello boards, Canny (public voting and roadmaps) and Beamer (changelogs). ([Atlassian](https://www.atlassian.com/blog/trello/3-ways-to-manage-feature-requests))

**B6. Questions you ask customers to gather feedback. Can skip for interviews.**

- Lists of voice-of-the-customer survey and interview questions (for example what users want to do but cannot yet, or how they would feel if they could no longer use the product) are written for talking to customers, not for job interviews. They help only as discovery questions. ([tl;dv, customer interview questions](https://tldv.io/blog/customer-interview-questions-for-deep-customer-insights/); [UserVoice, open-ended questions](https://uservoice.com/blog/open-ended-questions); [Aha!, 20 questions, June 2025](https://www.aha.io/blog/20-questions-to-uncover-what-your-customers-are-not-saying))

### Inferences

- A strong B1 story has seven parts: the pattern you noticed, how you counted it (accounts, tickets, revenue, renewal dates), the problem stated without a solution, the evidence (quotes, links, dates), the workaround you gave customers meanwhile, what product did, and how you told customers when it shipped.
- The owner's SQL, Python and LLM experience is a real advantage here: counting tickets with a query, or tagging free-text tickets with an LLM classifier and checking a sample by hand, turns "customers keep asking" into numbers. Saying how you counted is likely to stand out, since most sample answers only say "I passed it to product."
- For B2, interviewers want to hear that you do not promise dates you do not control, and that you neither ignore nor inflate a big customer's demand. PostHog's "no false urgency" rule is a good line to borrow in your own words.

### Draft 60-second answers

**"Tell me about feedback you brought to the product team."** (More important)

"While supporting [customers on a data product], I saw the same complaint in [N] tickets over [two months]: [exports failed without an error when a column type changed]. I pulled the tickets with a SQL query, tagged them, and found [N] accounts, about [$X] in annual revenue, with [two] up for renewal that quarter. I wrote it up for the product manager as a problem, not a solution: who hits it, how often, what it costs them, the workaround they use today and why it falls short, with three customer quotes and the ticket links. I also wrote a short internal article so support could share the workaround. The team added [a schema check with a clear error] in [the next release]. I went back to each customer to tell them it shipped, and tickets on that issue dropped [by X]."

**"A big customer demands a feature we do not have."** (More important)

"First I find out the problem behind the request: what they are trying to do, how they do it today, and what happens if it waits. Then I check whether a workaround or setting covers most of the need, and offer that right away. I log the request with evidence: their own words, the account's revenue and renewal date, and whether other customers have asked for the same thing. If the account is truly at risk, I take it to the product lead directly with those facts, without inflating the urgency. Then I tell the customer exactly what I can promise: the request is in front of the right team, when they will hear from me next, and what we can do now. I do not promise a date I do not control."

### Key terms

- **Voice of the customer (VoC):** collecting what customers say and need and bringing it, with evidence, to the teams that build the product.
- **ARR (annual recurring revenue):** how much a customer pays per year for a subscription; used to weigh how much a request matters.
- **Churn:** a customer leaving or not renewing.
- **Workaround:** a way to get the result today without the missing feature.
- **Closing the loop:** going back to the customers who asked to tell them what happened, especially when the feature ships.
- **Feature request versus bug report:** a request asks for something new; a bug report says something does not work as documented. They go to product teams through different paths.

### Gaps

- Exponent's two question pages could not be opened, so I do not know their sample answers or dates.
- No source gave hard numbers on how often B1 or B2 is asked in 2025 or 2026 loops. Counts are from prep sites.
- I found no primary employer page, other than PostHog and GitLab, describing how support teams count feature requests. Many companies use tools such as Productboard or Zendesk tags, but I did not find a 2025 or 2026 source to cite on them.

## C. Documentation and technical writing (runbooks, knowledge base articles, internal docs, READMEs)

### Takeaway

Documentation is named in 82 of the owner's 170 postings, but interviews rarely ask "how do you write docs?" by itself. Instead, support hiring tests writing directly: 8 sources describe a writing task in support hiring. A written take-home or a reply to a customer ticket is the most common format (5 sources), then paid work on real tickets (3 sources), then a help center article (2 sources). Spoken questions come as follow-ups: how you turn a solved ticket into a knowledge base article, how you would build runbooks from nothing, and how you keep docs current. Knowledge-centered service (KCS) gives a simple article template; the Google and Microsoft style guides give a few rules worth using, not memorizing.

### Cited Findings

**C1. A written exercise in the hiring process. More important for support engineer roles; Less important for CSM, TAM and SE. Found in 8 sources.**

- GitLab (live handbook, read 2026-12-23): the first step for support engineers is a written, asynchronous take-home, with 6 calendar days to finish. GitLab's advice: give details that stay relevant, address every area asked, check that scripts run, proofread grammar and punctuation, write in your own words, and cite outside sources. Grading takes 1 to 3 days. ([GitLab, Interviewing at GitLab: Customer Support](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/))
- GitLab's support hiring page says the questionnaire contains customer scenarios and technical questions, including written English ability, and support engineers review the answers. The 90-minute technical interview includes live break-fix problems and customer scenarios. ([GitLab, Support Hiring](https://handbook.gitlab.com/handbook/support/managers/hiring/); [GitLab, Support Engineer job family](https://handbook.gitlab.com/job-description-library/engineering/support-engineer/))
- A GitLab candidate report on Glassdoor describes an assessment that covered searching, Linux and bash, writing and Git, followed by mock ticket writing (snippet). ([Glassdoor, GitLab interview review](https://www.glassdoor.com/Interview/GitLab-Interview-E1296544-RVW98011425.htm))
- Stripe candidate reports on Glassdoor (spanning 2015 to 2025) describe a writing exercise after the recruiter screen, answering a customer's how-to email. One support specialist said it took 3 to 8 hours against an estimate of about 2 hours (snippets; these are individual reports, not Stripe's official process). ([Glassdoor, Stripe support engineer questions](https://www.glassdoor.co.in/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm))
- Help Scout (2022) lists hiring projects for support: a help center article on a familiar everyday process, which shows how a candidate explains their thinking in writing and takes feedback; sample support requests across chat, email and social; a day or two of paid work in the queue; and a presentation. ([Help Scout, 2022](https://www.helpscout.com/blog/customer-service-hiring-project-ideas/)) A separate Help Scout page says technical support candidates give a live product demo and answer realistic customer questions (snippet). ([Help Scout, how to hire remote](https://articles.helpscout.com/blog/how-to-hire-remote/))
- Automattic replaces technical interviews for some roles with a paid trial project of 5 to 40 hours on real work, and stresses clear written communication (snippet). ([Automattic, how we hire](https://automattic.com/how-we-hire))
- Doist's handbook lists a paid task with feedback among its standard hiring steps (snippet). ([Doist handbook, hiring FAQ](https://handbook.doist.com/s/e4006490-4bd7-40dd-9209-f17903efb6f9/doc/hiring-frequently-asked-questions-dmZBKLmwD3))
- A support interview guide says product companies weight writing heavily: a recruiter screen, then a written assessment with one or two real customer scenarios, then a chat simulation or situational interview. It advises practicing writing under time pressure without templates (snippet). ([Good Space, customer support interview questions](https://goodspace.ai/interview-questions/customer-support))
- A third-party prep course for a Cursor support interview (not Cursor's own page) describes a written reply to a messy, angry ticket, judged on clarity and substance more than politeness (snippet). ([learncursor.dev, technical support communication lesson](https://www.learncursor.dev/tracks/technical-support-engineer-interview/technical-support-communication-and-automation/technical-support-communication-and-automation--technical-support-communication-and-automation-s1--l1))
- A support professional's blog post says take-homes often ask for a help center article or help desk ticket replies, and argues employers should ask for an existing writing sample instead. ([birdcar blog, stop giving me take homes](https://birdcar.pages.dev/blog/stop-giving-me-take-homes))
- Format count from the sources above (Glassdoor counted once, though its reports cover several employers): a written customer reply or ticket scenario appears in 5 sources (the GitLab handbook; Glassdoor reports for GitLab, Stripe and other support teams such as Freshworks and Last9 that ask for replies to customers ([Glassdoor, customer support engineer questions](https://static-pc.glassdoor.fr/Interview/customer-support-engineer-interview-questions-SRCH_KO0,25_IP75.htm)); Help Scout; Good Space; and the Cursor prep course). A help center article appears in 2 (Help Scout, birdcar). Paid trial work on real tickets appears in 3 (Automattic, Doist, Help Scout).

**C2. Spoken questions about documentation. More important as follow-ups for support engineer and FDE; Less important for CSM. Found in 2 interview sources, plus GitLab's job description.**

- startup.jobs support engineer lists ask how you create and maintain a knowledge base that actually reduces ticket volume, your process for turning a resolved issue into a useful article, and how you would build runbooks and a knowledge base from nothing without slowing the team. One guide says these questions check documentation habits and scale, and suggests covering KCS, how articles are organized, feedback loops, and numbers such as deflection rate and article usefulness (snippets). ([startup.jobs, senior technical support engineer questions](https://startup.jobs/interview-questions/senior-technical-support-engineer); [startup.jobs, technical support engineer questions](https://startup.jobs/interview-questions/technical-support-engineer))
- Jobya lists a question on the steps you take to create and update technical documentation and knowledge base articles (search title). ([Jobya, technical support engineer question](https://jobya.com/library/roles/usbuwf9l/technical_support_engineer/senior/questions/clqpehavx044t18rw7teskw8v/what_steps_do_you_take_to_create_and_update_technical_documentation_and_knowledge-based_articles))
- GitLab's support engineer job asks engineers to create and update documentation based on customer interactions and to be experienced in writing support content, and lists ticket deflection through documentation updates. ([GitLab, Support Engineer job family](https://handbook.gitlab.com/job-description-library/engineering/support-engineer/))

**C3. What makes a good knowledge base article. More important.**

- KCS v6 simple template (Consortium for Service Innovation; the page shows no date): **Issue**, the situation in the requester's words; **Environment**, the products, versions, platforms and setup involved, written precisely, true both before and after the fix, and the main way to tell apart articles with similar symptoms but different fixes; **Resolution**, the answer or the steps; **Cause**, optional, mainly for complex problems or defects. The guide advises starting with one simple template. ([KCS v6 Practices Guide, Technique 2.1](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/020/010))
- KCS says an article should have only one cause; an article with more than one cause should probably be split. ([KCS v6 Practices Guide, environment and cause](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/040/010/020))
- The next KCS technique is titled "Complete Thoughts, Not Complete Sentences" (title seen as a link; content not read). ([KCS v6 Practices Guide, Technique 2.1 page](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/020/010)) A newer edition renamed "Knowledge-Centered Success Practices Guide" exists, with a Content Health practice. ([Knowledge-Centered Success Practices Guide, Technique 5.1](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_5_Content_Health/Technique_5.1))
- GitLab's knowledge base best practices: search before creating an article to avoid duplicates; a specific, short title with keywords; a summary; a problem statement so readers can tell whether it applies to them; clear steps; workaround and troubleshooting steps; where to get more help; tags and categories for search; consistent product terms; simple wording for translation; and keep articles updated. ([GitLab handbook, KB FAQ and best practices](https://handbook.gitlab.com/handbook/support/knowledge-base/kb-faq/))
- GitLab's knowledge base principles: start an article every time you solve a problem; capture it while the context is fresh; write the error and the issue the way the customer described it, so others can find it; and "reuse is review," meaning you fix an article whenever you use it. GitLab separates product docs, which answer how something works, from knowledge articles, which answer how to fix something, and lists article types: how-to, break/fix, FAQ, troubleshooting and process. ([GitLab handbook, Global Knowledge Base](https://handbook.gitlab.com/handbook/support/knowledge-base/))

**C4. "How do you write a runbook?" More important for support engineer and FDE; Less important for CSM and TAM. Found as interview wording in 1 source; well described in practice guides.**

- Interview wording: the startup.jobs question on building runbooks from nothing (snippet). ([startup.jobs, senior technical support engineer](https://startup.jobs/interview-questions/senior-technical-support-engineer))
- One vendor guide says a trustworthy runbook follows five simple principles, and another says every step should be a command, not a paragraph (snippet). ([Harness, how to build runbooks that work](https://www.harness.io/blog/how-to-build-runbooks-that-work----and-automate-them-with-harness-ai-sre))
- TechTarget advises testing procedures and checking them for accuracy and completeness, and keeping steps to what is needed to fix the problem rather than theory (snippet). ([TechTarget, interactive DevOps runbook](https://www.techtarget.com/searchitoperations/tip/Develop-an-interactive-DevOps-runbook))
- Rootly says to keep one home for the approved, current version of each runbook; Nobl9 says subject experts should keep runbooks accurate and recommends rehearsing them in mock incidents (snippets). ([Rootly, incident response runbooks](https://rootly.com/incident-response/runbooks); [Nobl9, runbook example](https://nobl9.com/it-incident-management/runbook-example))
- Common structure across these guides: the trigger (alert or symptom), the steps, the expected result of each step, and when and how to escalate; give each alert its own linked runbook; give each runbook an owner, keep it in version control, and update it after each incident (snippets; vendor blogs). ([SolarWinds, runbook template](https://www.solarwinds.com/sre-best-practices/runbook-template); [Rootly](https://rootly.com/incident-response/runbooks))
- GitLab's senior professional services engineer is expected to create runbooks, automation tools and reference architectures for the wider team. ([GitLab, PSE job family](https://handbook.gitlab.com/job-description-library/sales/professional-services-engineer/))

**C5. "How do you keep docs current?" Less important on its own: the interview wording is in 1 source (startup.jobs, as the "maintain" half of the C2 question). The practice is described in 2 more.**

- GitLab: anyone who finds an article needing more information should update it; technical reviewers approve and publish; reuse is review. ([GitLab, KB FAQ](https://handbook.gitlab.com/handbook/support/knowledge-base/kb-faq/); [GitLab, Global Knowledge Base](https://handbook.gitlab.com/handbook/support/knowledge-base/))
- Runbook guides: owner, version control, and an update after each incident review. ([Rootly](https://rootly.com/incident-response/runbooks))
- startup.jobs: answer with feedback loops and numbers such as deflection rate and article usefulness (snippet). ([startup.jobs](https://startup.jobs/interview-questions/senior-technical-support-engineer))

**C6. Published style guidance. Less important to memorize; use a handful of rules.**

- Google developer documentation style guide highlights (page shows no date): be conversational and friendly without being silly; do not announce future features; use descriptive link text; write for accessibility and a global audience; use second person ("you"); use active voice so it is clear who does what; put conditions before instructions; use sentence case for headings; numbered lists for steps and bulleted lists for other lists; code in code font; UI elements in bold; unambiguous dates; alt text for images. ([Google developer documentation style guide, highlights](https://developers.google.com/style/highlights))
- Microsoft Writing Style Guide, "Top 10 tips for Microsoft style and voice" (updated 2026-10-15): bigger ideas, fewer words; write like you speak; be friendly, with contractions; get to the point fast and put key words first; be brief; when in doubt, do not capitalize; no period at the end of headings; use the serial comma; one space after periods; and revise weak writing by starting with a verb and cutting "you can" and "there is". ([Microsoft Style Guide, top 10 tips](https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice))

### Inferences

- For support engineer roles, the written exercise is where documentation skill is actually graded. Practice two formats under a timer: a reply to a frustrated customer with a technical problem, and a short help article. GitLab's own advice (address every point asked, proofread, cite sources, test any script) is a good checklist for both.
- A good written reply, combining GitLab's advice, the Cursor prep course and Help Scout's projects: restate the problem in one line, give the answer or the next step first, use numbered steps, ask only for the specific information you need, say when you will update them, and link the doc you used.
- In spoken answers, naming KCS and its four parts (issue, environment, resolution, cause) plus "reuse is review" shows method without needing a long story.
- The owner's pipeline work maps well to runbooks and READMEs: a README for a pipeline (what it does, how to run it, what it depends on, who owns it) and runbooks for failed loads are believable, concrete examples. I found no interview source that asks about READMEs by name, so treat READMEs as an example to mention, not a topic to prepare separately.
- Style guide rules are Can skip as memorization. Knowing four or five (second person, active voice, answer first, numbered steps, sentence-case headings) is enough to sound informed.

### Draft 60-second answers

**"How do you turn a solved ticket into a knowledge base article?"** (More important)

"I write it right after I solve the ticket, while the details are fresh. First I search for an existing article, because a second article on the same problem splits the search results. I use a simple structure: a title in the words the customer used, often the exact error message; the environment, such as product version and setup; numbered steps to fix it, with commands ready to copy; and the cause, if I know it. I write for someone with less context than me, and I test the steps once on a clean setup. Then I link the article in my reply to the customer. If other agents keep linking it, it works. If customers still open tickets after reading it, I fix the article. This is the knowledge-centered service idea: capture while solving, and improve on reuse."

**"How do you write a runbook?"** (More important for support engineer and FDE)

"I write a runbook for someone tired at 3 a.m., so every step is an action. It starts with when to use it: the alert or symptom that triggers it. Then what to check first, with exact commands and what a good and bad result look like. Then the fix steps, each with a way to confirm it worked, and a rollback step if it did not. Last, when to escalate and to whom. I copy commands from a real run instead of typing from memory, and I have someone else follow it once before I call it done. I link it from the alert, so nobody has to search for it. After each incident I add whatever was missing. For my data pipelines I kept runbooks for [failed loads, late upstream files and schema changes]."

**"How do you keep documentation current?"** (Less important on its own; it is the usual second half of the C2 question)

"Three habits. Every runbook or article has an owner and a last-reviewed date. When I use a doc and find a wrong step, I fix it right then, not later. And doc updates are part of other work: a release, a closed incident, or a ticket where the article did not help each trigger a check. I also look at the numbers: which articles get used, which customers still open a ticket after reading one, and which searches return nothing. Searches that return nothing tell me what to write next. For code, I keep the README in the same repository and update it in the same pull request as the change, so they cannot drift apart."

### Key terms

- **KCS (knowledge-centered service, renamed knowledge-centered success):** a method from the Consortium for Service Innovation where support staff write and fix articles as part of solving tickets, not as a separate project.
- **Knowledge base (KB) article versus product doc:** a KB article answers "how do I fix this?" for one problem; a product doc explains how a feature works.
- **Runbook:** step-by-step instructions for handling one known alert or task, written so any trained person can follow them under pressure.
- **Environment (in KCS):** the products, versions and setup where a problem happens; it tells apart problems with the same symptom but different fixes.
- **Ticket deflection:** a customer finds the answer in self-service content and does not open a ticket.
- **README:** the front-page document in a code repository that says what the project does, how to set it up and run it, and where to get help.

### Gaps

- I found no published writing exercise from Stripe itself; the Stripe evidence is candidate reports on Glassdoor, mostly before 2025.
- GitLab keeps its actual assessment questions in internal repositories. I did not look for or include them.
- Zapier and Buffer support hiring pages did not give writing-task details I could confirm.
- No source in this search asks about READMEs by name in an interview.
- The "five principles" of runbooks are repeated across vendor blogs (Harness, Rootly, SolarWinds and others) without one primary source; treat them as common practice, not a standard.
- The KCS v6 pages show no publication date, so I cannot say whether they are from 2025 or 2026; KCS is long-standing published guidance.
