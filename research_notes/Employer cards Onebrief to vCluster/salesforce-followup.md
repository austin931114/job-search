# Salesforce, Forward Deployed Engineer: follow-up research (round 2, 2026-12-23)

Read this next to `salesforce.md`. It covers the sources the first round could not reach. Web searches used for Salesforce: 6 completed, plus 1 the search tool refused (a Reddit-only search). How the blocked sites were handled: Glassdoor pages return HTTP 403 to the fetch tool and a sign-in wall in the browser, so every Glassdoor fact below comes from search-result summaries. 1point3acres returns HTTP 403 to the fetch tool and shows a Cloudflare "verify you are human" check in the browser, which was not attempted. Reddit is blocked to the search, fetch and browser tools alike. Indeed returns HTTP 403 and a security check page. No sign-in was used anywhere.

## 1. What was searched, and what each source gave

### Takeaway
Blind gave two new Salesforce reports, both from December 2025. 1point3acres and LeetCode Discuss had nothing for the FDE title. Reddit and Indeed could not be reached at all, so they count as "not searched", not as "none found".

### Cited Findings
- 1point3acres and other Mandarin sources: searched twice ("Salesforce FDE 面经" on the open web; "Salesforce FDE forward deployed 面试" on 1point3acres.com). None found for Salesforce FDE. The only Salesforce hit was a 2022 referral post unrelated to FDE; the other hits were FDE posts about Google, Palantir and other employers (searched 2026-12-23).
- Blind: found 2 new reports ([FDE tech interview, 2025-12-11](https://www.teamblind.com/post/salesforce-fde-tech-interview-od4c5cn4); [Deployment Strategist leadership role, 2025-12-21](https://www.teamblind.com/post/deployment-strategist-leadership-role-salesforce-6wdlqhu1)). Re-read 1 known post ([Salesforce AI FDE, 2025-10-01](https://www.teamblind.com/post/salesforce-ai-forward-deployed-engineer-ing24ep7)): still no interview detail; one reply calls the process chaotic, others are about Amazon, Globant, Cisco and other employers (read 2026-12-23).
- LeetCode Discuss: searched once. None for FDE. Salesforce software engineer posts (MTS, SMTS, LMTS, full stack) exist; see section 2 (search summary, 2026-12-23).
- Glassdoor: searched three times (search summaries only). New details for FDE reviews and for nearby solutions engineer reviews; see sections 2 and 3.
- Reddit: not searched (blocked to all tools in this session). Indeed: not searched (blocked).
- Salesforce's own pages: [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/) re-read on 2026-12-23 (section 4). The datainterview.com FDE guide returned HTTP 429 and was not read.

### Inferences
- Reddit stays a blind spot for every employer in this batch. The card should say "Reddit not searched (blocked)", not "none found".

### Gaps
- 1point3acres threads could not be opened, so a Salesforce FDE post that the search engine did not index would be missed.

## 2. New candidate reports counted, by site and year

### Takeaway
New and certain: Blind 2 (both 2025). Glassdoor added details that may come from the 3 FDE reviews the first round already counted, so count them as new detail, not new reports. Nearby roles add Glassdoor solutions engineer pages and one LeetCode software engineer post.

### Cited Findings
- Blind, 2025: 2 (the FDE tech interview, and the Deployment Strategist leadership role, a nearby and more senior Agentforce deployment job) (as of 2026-12-23; links in section 1).
- Glassdoor FDE, 2025 to 2026: details from up to 3 accounts: an Italian-site review from 2026 (either [RVW103300591](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW103300591.htm) or [RVW105360671](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW105360671.htm); the summary does not say which), an Agentforce FDE review on the final round, and an Agentforce FDE review interviewed in September 2025 that took 2 months (search summaries, 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)). The first round's LangChain review and its 2-month Boston review are probably among these.
- Glassdoor nearby, Solutions Engineer and Senior Solutions Engineer: 2 or more accounts, years mixed from 2019 to 2026 (search summaries, 2026-12-23; the summaries did not say which review pages they came from, so no single review is linked).
- LeetCode Discuss nearby: 1 software engineer report, mid-level full stack, probably 2025 by its post number ([LeetCode post](https://leetcode.com/discuss/interview-question/6377788/Salesforce-oror-Mid-Level-oror-Interview-Experience-(Full-Stack-Software-Engineer)/), search summary, 2026-12-23).
- 1point3acres 0, Reddit not searched, Indeed not searched.

### Inferences
- Updated total for the card: about 13 candidate reports (the first round's 10 plus Blind 2 and LeetCode 1), about 11 of them from 2025 or 2026.

### Gaps
- Which Glassdoor detail belongs to which review stays uncertain.

## 3. Reported questions and follow-up depth

### Takeaway
The new reports describe the FDE technical round as mostly a conversation about your own AI work, after a HackerRank test that one candidate called easy. A 2026 report adds AI prompt questions inside the HackerRank step and a later round where two managers "grill" past experience, agentic AI and the Salesforce platform. One final round centered on requirements gathering. No report records a full follow-up chain.

### Cited Findings
- FDE, Blind, December 2025: the poster had cleared HackerRank and had a one-hour tech interview next. Replies: "Hackerrank is easy"; "Tech round is mostly communication and behavioral round with AI"; prepare to talk about a RAG system you built, Agentforce, and consulting work resolving customer queries; review RAG pipelines and vector databases. One reply called it "1 virtual last round". Follow-ups: not reported [candidate reports only] (read 2026-12-23; [Blind](https://www.teamblind.com/post/salesforce-fde-tech-interview-od4c5cn4)).
- FDE, Glassdoor, 2026: round 3 was a HackerRank coding question plus AI prompt questions; round 4 was with 2 managers the candidate might work under, who "grill you over past experience" and the technical side of agentic AI and the Salesforce platform, marked "important" by the candidate [candidate reports only] (search summary, 2026-12-23; Italian-site review, see section 2). Format and topics only; no test items are recorded here.
- FDE (Agentforce), Glassdoor: "my final round was mostly about how do i collect requirements, how do i ask clarification questions, how do i communicate with business"; the same account says there was little room to negotiate pay [candidate reports only] (search summaries, 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)).
- Nearby, Deployment Strategist (leadership), Blind, December 2025: cleared 3 rounds plus 1, then a final in-person round in New York. A commenter who faced similar questions listed: how to qualify accounts; how to define the business value of AI for an account; how to define an AI strategy, architecture and agent evolution; how to ensure consistent adoption when you are accountable for it [candidate reports only] (read 2026-12-23; [Blind](https://www.teamblind.com/post/deployment-strategist-leadership-role-salesforce-6wdlqhu1)).
- Nearby, Solutions Engineer, Glassdoor (years mixed): why SE, why Salesforce, alignment with previous account executives, how you prioritize conflicting tasks, what an SE's mission is. A Senior Solutions Engineer's final panel was a demo-style presentation, with feedback given right after [candidate reports only] (search summary, 2026-12-23).
- Nearby, software engineer, LeetCode, probably 2025: recruiter screen, HackerRank, a four-round final; behavioral questions and resume grilling came up in every round [candidate reports only] (search summary, 2026-12-23; [LeetCode post](https://leetcode.com/discuss/interview-question/6377788/Salesforce-oror-Mid-Level-oror-Interview-Experience-(Full-Stack-Software-Engineer)/)).

### Inferences
- The depth is on your own AI project, so prepare one project three levels down: what you built, why that retrieval or agent design, how you measured quality, and what you would change [inferred from the reports above, not a reported chain].
- Prepare a requirements-gathering walk-through for a vague customer ask: the first five questions you would ask, how you confirm the success metric, and how you write it back to the business [inferred from the final-round report].

### Gaps
- No report gives a question followed by its follow-ups. The HackerRank step's length is still not reported.

## 4. Open items from the first round

### Takeaway
Reports from 2025 and 2026 now exist with some depth (section 3). The in-person interview before an offer is still required by Salesforce's own page, and a December 2025 report on a nearby role had its final round in person in New York.

### Cited Findings
- Salesforce's page: "an on-site interview at a Salesforce office will be required prior to receiving an offer"; no exceptions are listed; most conversations are on Google Meet and candidates are expected to be on camera (read 2026-12-23; page shows no date; [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/)).
- The same page says "Salesforce uses an automated employment decision tool to help our recruiters assess and evaluate candidates' resumes", with an opt-out form (read 2026-12-23; same page).
- Deployment Strategist candidate, December 2025: the next step after 4 rounds was a final in-person round in New York [candidate reports only] ([Blind](https://www.teamblind.com/post/deployment-strategist-leadership-role-salesforce-6wdlqhu1)).
- No FDE report from 2025 or 2026 confirms or denies an on-site for the FDE title (sections 2 and 3).

### Inferences
- Plan on an on-site visit before any offer and ask the recruiter which office. The "1 virtual last round" phrase most likely means the last virtual round before the on-site, but that is a reading, not a fact.

### Gaps
- Whether the FDE on-site is a half-day loop (as in the engineering roadmap) or a single meeting: not reported.

## 5. What changes in the first-round notes

### Takeaway
Soften the coding-test risk a little, add AI prompt questions and requirements gathering to the round descriptions, and mark the source list as searched.

### Cited Findings
- HackerRank was called easy in one December 2025 FDE report, and a 2026 report says it held AI prompt questions as well as coding [candidate reports only] (section 3). The first round's "timed coding test is possible" warning still stands, because the test exists.
- New round content: a final round on requirements, clarifying questions and business communication; a managers' round on past experience, agentic AI and the Salesforce platform [candidate reports only] (section 3).
- New fact for the card: resume screening uses an automated tool, with an opt-out (section 4).
- Coverage line for the card: Blind 3 (1 from round one plus 2 new), 1point3acres 0 (searched twice), LeetCode Discuss 0 for FDE (searched), Reddit and Indeed not searched (blocked).

### Inferences
- "Salesforce platform knowledge (important)" in the 2026 report backs the first round's list of missing site topics (Agentforce building blocks, Data 360, Apex and Flow): keep them as More important.

### Gaps
- None beyond those above.
