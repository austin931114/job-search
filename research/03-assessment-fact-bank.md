# Assessment fact bank, verified 2026-12-15

A research run read live AWS and Amazon pages on 2026-12-15. Three independent checks voted on each claim. All 25 surviving claims passed 3 to 0. They cover AWS Support practice and incident handling (H) and the Amazon Leadership Principles (I).

The run verified no facts for networking, Linux, databases, analytics, AI and machine learning, or AWS core operations. The practice questions for those areas are written from AWS documentation, RFCs, and man pages, with a source link on each question.

## Summary

Only areas H (AWS Support practice and incident handling) and I (Amazon Leadership Principles) produced verified facts: all 25 surviving claims fall there, each passed 3-0, and each was checked against a live AWS or Amazon page on 2026-12-15. Areas A to G (networking, AWS networking and access, Linux, databases, analytics and big data, AI and machine learning, core operations) have no verified facts in this set, so the Technical Competency Test material cannot be written from this fact bank yet. For H, the bank covers the five case severity levels with codes, definitions and first-response targets, the current plan lineup and features, what a good support case contains, and the Well-Architected guidance on post-incident analysis, COE, 5 Whys, game days, runbooks and playbooks, and RTO and RPO. For I, it covers the 16 principle names in order and the verbatim wording of principles 1 to 14. The main change flag is the support plan restructure announced in December 2025: Developer, Business and Enterprise On-Ramp are replaced by Business Support+, Enterprise Support and Unified Operations, and the old plans end on January 1, 2027.

## Verified facts

### H1

H1. AWS Support has five case severity levels. The four lower levels have the same first-response target on Business Support+, Enterprise Support and Unified Operations: General guidance (code low) 24 hours, System impaired (normal) 12 hours, Production system impaired (high) 4 hours, Production system down (urgent) 1 hour. The top level, Business-critical system down (critical), differs by plan: less than 30 minutes on Business Support+, less than 15 minutes on Enterprise Support, and 5 minutes from an Incident Management Engineer on Unified Operations. FLAG, changed in December 2025: older material quoting Developer, Business or Enterprise On-Ramp targets is out of date. FLAG, sources differ in wording: the plans page calls the top row 'Business/Mission-critical system down' and writes '< 5 mins'; the User Guide calls it 'Business-critical system down' and writes '5 minutes'.

**Evidence and limits.** Merged from claims 0, 1, 5 and 6. The User Guide severity table and the plans page 'Human response times' block were both fetched on 2026-12-15 and agree on every figure. The Support API Reference lists the same five codes (low, normal, high, urgent, critical). These are first-response targets, not guarantees and not resolution times: the User Guide says AWS 'makes every reasonable effort to respond to your initial request within the indicated timeframe'. Basic Support cannot open technical cases. The plans page footnote on the Unified Operations 5-minute cell says resolution effectiveness depends on available context (alarm-onboarded workloads start with fuller workload information). One search summary tied the 5-minute figure to Incident Detection and Response; no verifier confirmed that on a fetched page, so do not state it as fact.

Sources:
- https://docs.aws.amazon.com/awssupport/latest/user/case-management.html
- https://aws.amazon.com/premiumsupport/plans/
- https://docs.aws.amazon.com/awssupport/latest/APIReference/API_SeverityLevel.html

### H2

H2. Official severity definitions: General guidance is a general development question or a feature request. System impaired is non-critical functions behaving abnormally, or a time-sensitive development question. Production system impaired is important functions impaired or degraded. Production system down is the business significantly impacted, with important functions not available. Business-critical system down is the business at risk, with critical functions not available. AWS says it is a best practice to choose the highest severity only for cases that cannot be worked around or that directly affect production applications.

**Evidence and limits.** Claim 2. Table text and the best-practice sentence were read on the live page on 2026-12-15. 'Highest severity' in the AWS sentence means the highest severity the customer's plan allows, not specifically the critical level. Useful for Work Simulation questions on picking or challenging a severity.

Sources:
- https://docs.aws.amazon.com/awssupport/latest/user/case-management.html

### H3

H3. AWS guidance on a good support case: make the description as detailed as possible, include relevant resource information, include timestamps and logs when troubleshooting performance, and for feature requests or general guidance include a description of the environment and purpose. AWS states that giving as much detail as possible increases the chance the case is resolved quickly.

**Evidence and limits.** Claim 3. The 'Describing your problem' text matches the live page word for word. The statement that response times are 'not a guarantee of resolution time' is a fair inference from 'every reasonable effort', 'initial request' and the 'First-response time' column header, but those words are not on the page, so do not present them as an AWS quote. A Knowledge Center article (ec2-support-case-details) was reported as consistent (state when the issue started and the time zone of timestamps) but was not opened by the verifier.

Sources:
- https://docs.aws.amazon.com/awssupport/latest/user/case-management.html

### H4

H4. Current AWS Support plans are Basic, Business Support+, Enterprise Support and Unified Operations. FLAG, changed in December 2025: Developer Support, Business Support and Enterprise On-Ramp are no longer in the main plan list and will be discontinued on January 1, 2027, but they remain available in the AWS GovCloud (US) Region. Enterprise On-Ramp customers are upgraded automatically to Enterprise Support through 2026, at contract renewal or in periodic batches, with an email notice a month before. Business Support+ has a minimum of $29 per month per account, and the Enterprise Support minimum was reduced from $15,000 to $5,000.

**Evidence and limits.** Merged from claims 4, 7 and 8. Raw HTML string counts on the plans page showed zero hits for 'Developer Support' and 'On-Ramp'. The User Guide carries three End of Support notices. As of 2026-12-15 the legacy plans still exist for existing subscribers (17 days before the cutoff), so say 'no longer in the main list' and not 'no longer exist'. The docs give the $5,000 and $15,000 figures without stating a billing period. The docs say GovCloud 'will remain available' and do not address other partitions. The date the old plans closed to new subscriptions (reported as December 2, 2025) came from a search summary and the end-of-support page, and was not read on the FAQ page itself. A third-party page says Business customers move automatically to Business Support+ on January 1, 2027; AWS pages do not say this, so leave it out.

Sources:
- https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- https://aws.amazon.com/premiumsupport/plans/
- https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html

### H5

H5. Plan features. Business Support+ gives 24x7 phone, web and chat access to Cloud Support Engineers, real time and contextual responses through generative AI, human engagement in less than 30 minutes for business critical system down cases, more than 500 Trusted Advisor checks, the AWS Support API, third-party software support and unlimited support cases. Enterprise Support adds a designated Technical Account Manager (TAM), up to 15 minute response for production-critical cases, access to AWS Security Incident Response, strategic business reviews and AWS Countdown event management. Unified Operations includes application architecture guidance, infrastructure event management, a designated TAM plus a Domain Specialist Engineer (DSE), one recurring AWS Countdown Premium subscription, and critical workload reviews with personalized runbooks and operational procedures.

**Evidence and limits.** Merged from claims 9, 10 and 11. Each feature maps to a bullet on the live User Guide page. The same page says some features, such as 24x7 phone and chat, are not available in all languages. The plans page words the Trusted Advisor entitlement as 'Full set of checks' instead of 'More than 500' (wording difference, not a conflict). The 15 minute Enterprise figure applies to the highest severity (critical) cases, not all production cases; another AWS page ties it to a business-critical system being down. The aws-support-plans page gives no response time figure for Unified Operations; use the case-management page for that. The Unified Operations team page was reported (from search results only) to also name a Senior Billing and Account Specialist and plural Domain Specialist Engineers; not verified on a fetched page.

Sources:
- https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- https://aws.amazon.com/premiumsupport/plans/

### H6

H6. Well-Architected best practice OPS07-BP01 (Perform post-incident analysis) has risk level High if not established. It says to run a consistent post-incident analysis for every customer-impacting event, to identify the multiple contributing factors behind an incident and not a single root cause, and to use a blameless approach that assumes responders acted reasonably on what they knew at the time and focuses on system and process gaps. Amazon's Correction of Error (COE) process is built on this principle. FLAG, identifier changed: older framework versions list this practice as OPS11-BP02.

**Evidence and limits.** Merged from claims 12 and 13. All quoted sentences were read on the live page on 2026-12-15. The page lists as anti-patterns documenting a single root cause and stopping, and treating the analysis as a search for who to blame. The guidance also says to analyze by default every customer-impacting incident and any near miss that could have been severe. AWS presents blameless analysis as recommended best practice, so write 'AWS recommends' and not 'AWS requires'. A sibling practice REL12-BP02 exists in the Reliability pillar but its text was not opened by the verifiers.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html

### H7

H7. A correction of error (COE) is a process for improving quality by documenting and addressing issues. The Well-Architected Concepts page lists 7 steps to write one: document what happened; document the impact on customers and the business; identify the root cause; gather supporting data, especially metrics and graphs; identify the critical pillar implications, especially security; document lessons learned; define corrective actions, action items and related tickets. It recommends having the COE reviewed by your team and other teams, and reviewing high-impact COEs in operational meetings. OPS07-BP01 adds four areas of questions from the COE structure: detection, diagnosis, mitigation and prevention, and for the first three it asks what would halve the time to detect, diagnose or mitigate.

**Evidence and limits.** Merged from claims 14 and 17. Both pages were fetched on 2026-12-15. The detection question is when and how you learned there was customer impact; diagnosis asks what underlying condition caused the impact; mitigation asks how you determined where to intervene and how you knew service was restored; prevention asks why the underlying causes were possible and has no halving question. The AWS Cloud Operations blog post 'Why you should develop a correction of error (COE)' words it as 'reduce the time-to-detect in half'. The 7 steps are specific to the Concepts page and are not a universal Amazon-internal COE template; other AWS pages describe COE sections in different words. The four question areas are one part of a COE, not the whole document.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html
- https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html

### H8

H8. The 5 Whys: AWS defines it as a technique that identifies the root cause of a problem by determining the relationship between different root causes. Apply it to each candidate cause, asking why at each level, in a blame-free way that pursues why and not who. You may need more than five whys. If an answer is human error, ask why the error was possible, because it usually points to a missing validation, check or fail-safe. Plan a remediation for each answer, not only the last one.

**Evidence and limits.** Merged from claims 15 and 16. Both pages were read live and agree. The Concepts page also says the technique can identify the reasons for a positive outcome, and gives a four-step procedure: identify the problem; ask why and record the reason; decide if the reason is the root cause (preventable, detectable, and if human error, why it was possible); repeat until confident. Do not mix the step counts on the Concepts page: five whys 4 steps, RCA 5 steps, COE 7 steps, game day 4 steps.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html
- https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html

### H9

H9. AWS Well-Architected separates three terms. An event is an observation of an action, occurrence, or change of state. An incident is an event that requires intervention or response. A problem is an event that requires intervention and either recurs or cannot currently be resolved. Mitigations for known issues should be communicated to those affected to limit impact.

**Evidence and limits.** Claim 18. The three-row table was read on the live page. The page adds that events can be planned or unplanned, that incidents can come from normal operation (a component failure) or be self-inflicted (an incompatible patch), and that the cause of a problem may not yet be understood or may be a known issue. These are AWS definitions; ITIL words them slightly differently, so attribute them to AWS in practice questions.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html

### H10

H10. A playbook documents the investigation process for responding to failure scenarios: predefined steps to identify an issue, where the result of each step decides the next step until the issue is identified or escalated. A runbook documents the procedures to achieve a specific outcome and holds the minimum information needed to perform the procedure. Runbooks should be reversible (by reverting the change or running a procedure that returns the environment to the previous state) and should include a mechanism to verify that the intended outcome was achieved.

**Evidence and limits.** Claim 19. Every sentence matches the live Concepts page. Reversibility and verification appear in a 'consider the following' list for writing runbooks. Short memory aid supported by the source: playbook for an unknown cause (investigate), runbook for a known procedure (execute). OPS05-BP01 was reported as consistent but was not opened.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html

### H11 (also serves area G)

H11 (also serves area G). RTO is the maximum acceptable delay between the interruption of service and restoration of service. RPO is the maximum acceptable amount of time since the last data recovery point. A game day simulates a failure or event to test systems, processes and team responses; the Concepts page lists 4 steps (define the scenario, prepare the environment, run the simulation, analyze results), says not to announce individual events because prompt detection is part of what is tested, and says to debrief and use a COE process for issues found. Root cause analysis has 5 steps on that page (define the problem; collect data; identify root causes using five whys and Ishikawa diagrams; implement countermeasures; evaluate and follow up), and AWS notes that causes are usually plural.

**Evidence and limits.** Claim 20. All text was read on the live page on 2026-12-15. The 'do not announce' rule applies to individual simulated events inside the game day, not to the game day itself. Game day step 2 says to replicate production with infrastructure as code and add safeguards so simulations do not run against production. The step counts come from numbered lists on this one page; other AWS pages describe game days without a fixed step count, so tie any 'how many steps' question to the Concepts page. The four disaster recovery strategies were not verified in this set.

Sources:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html

### I1

I1. Amazon's official page lists 16 Leadership Principles in this order: Customer Obsession; Ownership; Invent and Simplify; Are Right, A Lot; Learn and Be Curious; Hire and Develop the Best; Insist on the Highest Standards; Think Big; Bias for Action; Frugality; Earn Trust; Dive Deep; Have Backbone; Disagree and Commit; Deliver Results; Strive to be Earth's Best Employer; Success and Scale Bring Broad Responsibility. The page intro says the principles describe how Amazon does business, how leaders lead, and how Amazon keeps the customer at the center of its decisions. The list of names has been the same since principles 15 and 16 were added on July 1, 2021.

**Evidence and limits.** Claim 21. The page was downloaded directly on 2026-12-15 (HTTP 200, news items dated December 2026). 'Have Backbone; Disagree and Commit' is one principle. The page never states the number 16 in a sentence; the count comes from the 16 sections. The principles carry no official numbers, and the page's overview navigation shows Customer Obsession twice, so do not test a principle's number. amazon.jobs now redirects to the atoz.amazon page, which shows the same order. 'Unchanged since 2021' was verified for names and order only, not for each paragraph's wording.

Sources:
- https://www.aboutamazon.com/about-us/leadership-principles
- https://atoz.amazon/en-us/discover/leadership-principles

### I2

I2. Official wording, principles 1 to 5. Customer Obsession: Leaders start with the customer and work backwards. They work vigorously to earn and keep customer trust. Although leaders pay attention to competitors, they obsess over customers. Ownership: Leaders are owners. They think long term and don't sacrifice long-term value for short-term results. They act on behalf of the entire company, beyond just their own team. They never say "that's not my job." Invent and Simplify: Leaders expect and require innovation and invention from their teams and always find ways to simplify. They are externally aware, look for new ideas from everywhere, and are not limited by "not invented here." As we do new things, we accept that we may be misunderstood for long periods of time. Are Right, A Lot: Leaders are right a lot. They have strong judgment and good instincts. They seek diverse perspectives and work to disconfirm their beliefs. Learn and Be Curious: Leaders are never done learning and always seek to improve themselves. They are curious about new possibilities and act to explore them.

**Evidence and limits.** Claim 22. Text extracted from the live page on 2026-12-15 and matched word for word. The live page uses curly quotation marks around "that's not my job." and "not invented here."

Sources:
- https://www.aboutamazon.com/about-us/leadership-principles

### I3

I3. Official wording, principles 6 to 10. Hire and Develop the Best: Leaders raise the performance bar with every hire and promotion. They recognize exceptional talent, and willingly move them throughout the organization. Leaders develop leaders and take seriously their role in coaching others. We work on behalf of our people to invent mechanisms for development like Career Choice. Insist on the Highest Standards: Leaders have relentlessly high standards, and many people may think these standards are unreasonably high (the official text joins these two parts with a dash). Leaders are continually raising the bar and drive their teams to deliver high-quality products, services, and processes. Leaders ensure that defects do not get sent down the line and that problems are fixed so they stay fixed. Think Big: Thinking small is a self-fulfilling prophecy. Leaders create and communicate a bold direction that inspires results. They think differently and look around corners for ways to serve customers. Bias for Action: Speed matters in business. Many decisions and actions are reversible and do not need extensive study. We value calculated risk taking. Frugality: Accomplish more with less. Constraints breed resourcefulness, self-sufficiency and invention. There are no extra points for growing headcount, budget size, or fixed expense.

**Evidence and limits.** Claim 23. Raw HTML downloaded on 2026-12-15 and matched word for word. One sentence is not verbatim here: the first sentence of Insist on the Highest Standards contains an em dash on the official page ('high standards' then a dash then 'many people may think these standards are unreasonably high'). It is reworded above to meet the no em dash rule, so practice material cannot label that one sentence as verbatim.

Sources:
- https://www.aboutamazon.com/about-us/leadership-principles

### I4

I4. Official wording, principles 11 to 14. Earn Trust: Leaders listen attentively, speak candidly, and treat others respectfully. They are vocally self-critical, even when doing so is awkward or embarrassing. Leaders do not believe their or their team's body odor smells of perfume. They benchmark themselves and their teams against the best. Dive Deep: Leaders operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdote differ. No task is beneath them. Have Backbone; Disagree and Commit: Leaders are obligated to respectfully challenge decisions when they disagree, even when doing so is uncomfortable or exhausting. Leaders have conviction and are tenacious. They do not compromise for the sake of social cohesion. Once a decision is determined, they commit wholly. Deliver Results: Leaders focus on the key inputs for their business and deliver them with the right quality and in a timely fashion. Despite setbacks, they rise to the occasion and never settle.

**Evidence and limits.** Claim 24. Text extracted from the live page on 2026-12-15 and matched word for word. The atoz.amazon page was seen only through a summarizing fetch, so it confirms order and opening sentences, not every word. The paragraph wording of principles 15 (Strive to be Earth's Best Employer) and 16 (Success and Scale Bring Broad Responsibility) was not among the verified claims; only their names and positions are verified.

Sources:
- https://www.aboutamazon.com/about-us/leadership-principles
- https://atoz.amazon/en-us/discover/leadership-principles

## Caveats

Coverage gap, most important: all 25 verified claims fall in areas H and I. Areas A (networking fundamentals), B (AWS networking and access), C (Linux), D (databases), E (analytics and big data), F (AI and machine learning) and G (core operations, apart from the RTO and RPO definitions) have no verified facts in this set. Practice questions for the Technical Competency Test must not be presented as verified from this fact bank until those areas are researched.

Gaps inside H and I: not verified here are AWS's definitions of incident management roles, published guidance on customer communication during an incident, the definitions of MTTR, MTTD, SLA, SLO and SLI, the four disaster recovery strategies, the Reliability pillar text (REL12-BP02 and the game day practice were named but not opened), the wording of Leadership Principles 15 and 16, Amazon's description of the work style assessment and its advice to candidates, and Amazon's description of the STAR method.

Time sensitivity: the support plan facts are the most time-sensitive. The plan lineup changed in December 2025, and Developer Support, Business Support and Enterprise On-Ramp end on January 1, 2027 (17 days after the check date), except in AWS GovCloud (US). Until that date some customers are still on legacy plans with different targets. Response times are first-response targets under 'every reasonable effort', not guarantees and not resolution times.

Wording differences between AWS sources: 'Business-critical system down' (User Guide) versus 'Business/Mission-critical system down' (plans page); '5 minutes' versus '< 5 mins' for Unified Operations; 'More than 500 checks' versus 'Full set of checks' for Trusted Advisor; the Enterprise 15 minute target is described as 'production-critical' on one page and tied to a business-critical system being down on another. The Well-Architected practice ID changed from OPS11-BP02 to OPS07-BP01.

Items resting on search summaries only, not on a fetched page: the December 2, 2025 closing date for new Developer and Business subscriptions as stated in the FAQ, the condition that the 5-minute Unified Operations target applies to cases raised with Incident Detection and Response, the 'Countdown Standard' label for Enterprise, and the extra Unified Operations team roles. Treat these as unverified. Update 2026-12-23: a check of the fetched Support FAQ and Unified Operations pages confirmed the December 2, 2025 closing date, the Incident Detection and Response condition, and the Unified Operations team (designated Technical Account Managers, a Domain Specialist Engineer, a Senior Billing and Account Specialist, Incident Management Engineers, and 24/7 access to the AWS Customer Incident Response Team). To get the 5-minute response, the customer opens a technical case with service "Incident Detection and Response", category "Active Incident" and severity "Business-critical system down", whether or not the workload's alarms are onboarded yet ([Support FAQ](https://aws.amazon.com/premiumsupport/faqs/), [Unified Operations benefits](https://docs.aws.amazon.com/awssupport/latest/user/unified-operations-benefits.html)). The 'Countdown Standard' label was not rechecked.

Source quality: every source is a first-party AWS or Amazon page read on 2026-12-15. The plans page is a marketing page but its figures match the User Guide. Step counts (COE 7, game day 4, RCA 5, five whys 4) are counts of numbered lists on one Concepts page, not named AWS rules. One Leadership Principle sentence (Insist on the Highest Standards) is reworded because the official text contains an em dash. No tools were run in this synthesis step; it merges the verifier evidence as given.

## Open questions

- Areas A to G have no verified facts. What are the exact, sourced figures for the technical topics (for example DynamoDB RCU and WCU rules, Kinesis shard limits, RDS backup retention, Redshift distribution styles, SageMaker and Bedrock error causes, Linux and networking command behavior)?
- What is the official wording of Leadership Principles 15 and 16, and what do Amazon's own pages say about the work style assessment, advice to candidates, and the STAR method?
- Does the Unified Operations 5-minute target apply to every critical case or only to cases on workloads onboarded to Incident Detection and Response, and what does AWS publish about incident management roles and customer communication during an incident? (First half answered 2026-12-23: see the update at the end of "Items resting on search summaries only" above.)
- Where does AWS define MTTR, MTTD, SLA, SLO and SLI, and what does the Reliability pillar (REL12-BP02 and the game day practice) add beyond the Operational Excellence text?
