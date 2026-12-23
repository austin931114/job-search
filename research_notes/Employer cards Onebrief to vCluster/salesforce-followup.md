# Salesforce, Forward Deployed Engineer: follow-up research (round 2, 2026-12-23)

Read this next to `salesforce.md`. It covers the sources the first round could not reach. Web searches used for Salesforce: 6 completed, plus 1 the search tool refused (a Reddit-only search). How the blocked sites were handled: Glassdoor pages return HTTP 403 to the fetch tool and a sign-in wall in the browser, so every Glassdoor fact below comes from search-result summaries. 1point3acres returns HTTP 403 to the fetch tool and shows a Cloudflare "verify you are human" check in the browser, which was not attempted. Reddit is blocked to the search, fetch and browser tools alike. Indeed returns HTTP 403 and a security check page. No sign-in was used anywhere.

## 1. What was searched, and what each source gave

### Takeaway
Blind gave two new Salesforce reports, both from December 2025. 1point3acres and LeetCode Discuss had nothing for the FDE title. Reddit and Indeed could not be reached at all, so they count as "not searched", not as "none found".

### Cited Findings
- 1point3acres and other Mandarin sources: searched twice ("Salesforce FDE 面经" on the open web; "Salesforce FDE forward deployed 面试" on 1point3acres.com). None found for Salesforce FDE. The only Salesforce hit was a 2022 referral post unrelated to FDE; the other hits were FDE posts about Google, Palantir and other employers (searched 2026-12-23).
- Blind: found 2 new reports ([FDE tech interview, 2025-12-11](https://www.teamblind.com/post/salesforce-fde-tech-interview-od4c5cn4); [Deployment Strategist leadership role, 2025-12-21](https://www.teamblind.com/post/deployment-strategist-leadership-role-salesforce-6wdlqhu1)). Re-read 1 known post ([Salesforce AI FDE, 2025-10-01](https://www.teamblind.com/post/salesforce-ai-forward-deployed-engineer-ing24ep7)): still no interview detail; one reply calls the process chaotic, others are about Amazon, Globant, Cisco and other employers (read 2026-12-23).
- LeetCode Discuss: searched once. None for FDE. Salesforce software engineer posts (MTS, SMTS, LMTS, full stack) exist; see section 2 (search summary, 2026-12-23).
- Glassdoor: searched twice (search summaries only). New details for FDE reviews and for nearby solutions engineer reviews; see sections 2 and 3.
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
The new reports describe the FDE technical round as mostly a conversation about your own AI work, after a HackerRank test that one candidate called easy. One final round centered on requirements gathering. No report records a full follow-up chain. (Review correction, 2026-12-23: the claim below about AI prompt questions and two managers who "grill" candidates is not in any of the 7 Glassdoor FDE reviews seen on 2026-12-23 before the fetch rule; see section 6.)

### Cited Findings
- FDE, Blind, December 2025: the poster had cleared HackerRank and had a one-hour tech interview next. Replies: "Hackerrank is easy"; "Tech round is mostly communication and behavioral round with AI"; prepare to talk about a RAG system you built, Agentforce, and consulting work resolving customer queries; review RAG pipelines and vector databases. One reply called it "1 virtual last round". Follow-ups: not reported [candidate reports only] (read 2026-12-23; [Blind](https://www.teamblind.com/post/salesforce-fde-tech-interview-od4c5cn4)).
- Withdrawn on review (2026-12-23): a search summary said a 2026 Glassdoor FDE review had a HackerRank round with AI prompt questions and a round where 2 managers grilled past experience, agentic AI and the Salesforce platform. Neither Italian-site review says so (RVW103300591 is the 2026-03-25 LangChain review; RVW105360671 is the 2026-08-27 Chicago review), and none of the 7 FDE reviews seen before the fetch rule does. Treat it as unsupported.
- FDE (Agentforce), Glassdoor: the final round was "mostly about how do i collect requirements", how to ask clarifying questions and how to communicate with the business; the same account says there was little room to negotiate pay [candidate reports only] (search summaries, 2026-12-23; [Glassdoor FDE interviews](https://www.glassdoor.co.in/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm)).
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
- Salesforce's page: "an on-site interview at a Salesforce office will be required" before an offer; no exceptions are listed; most conversations are on Google Meet and candidates are expected to be on camera (read 2026-12-23; page shows no date; [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/)).
- The same page says Salesforce uses "an automated employment decision tool" to help recruiters assess resumes, with an opt-out form (read 2026-12-23; same page).
- Deployment Strategist candidate, December 2025: the next step after 4 rounds was a final in-person round in New York [candidate reports only] ([Blind](https://www.teamblind.com/post/deployment-strategist-leadership-role-salesforce-6wdlqhu1)).
- No FDE report from 2025 or 2026 confirms or denies an on-site for the FDE title (sections 2 and 3).

### Inferences
- Plan on an on-site visit before any offer and ask the recruiter which office. The "1 virtual last round" phrase most likely means the last virtual round before the on-site, but that is a reading, not a fact.

### Gaps
- Whether the FDE on-site is a half-day loop (as in the engineering roadmap) or a single meeting: not reported.

## 5. What changes in the first-round notes

### Takeaway
Soften the coding-test risk a little, add requirements gathering to the round descriptions, and mark the source list as searched.

### Cited Findings
- HackerRank was called easy in one December 2025 FDE report [candidate reports only] (section 3). The first round's "timed coding test is possible" warning still stands, because the test exists. (The 2026 "AI prompt questions" detail was withdrawn on review; section 6 has the August 2026 test as a candidate described it.)
- New round content: a final round on requirements, clarifying questions and business communication [candidate reports only] (section 3).
- New fact for the card: resume screening uses an automated tool, with an opt-out (section 4).
- Coverage line for the card: Blind 3 (1 from round one plus 2 new), 1point3acres 0 (searched twice), LeetCode Discuss 0 for FDE (searched), Reddit and Indeed not searched (blocked).

### Inferences
- Two 2026 reports in which the final interviewer wanted prior Salesforce experience (section 6) back the first round's list of missing site topics (Agentforce building blocks, Data 360, Apex and Flow): keep them as More important. (The "Salesforce platform knowledge (important)" wording came from the withdrawn search summary.)

### Gaps
- None beyond those above.

## 6. Review pass (2026-12-23): Glassdoor seen, posting and on-site rule re-checked

Fetch rule (coordinator, 2026-12-23, set during this pass): Glassdoor and Blind may no longer be read directly. The Glassdoor and Blind findings below were seen before that rule; except where a search summary also supports them (the LangChain, five-round, different-model and requirements reviews), they count as not re-read: blocked.

### Takeaway
Glassdoor's FDE pages were seen on 2026-12-23, before the fetch rule. They hold 8 reviews, 7 of them visible, from 2025-10-21 to 2026-12-16. They confirm HackerRank, an on-site final and the weight on Salesforce experience, and they correct the time to hire.

### Cited Findings
- Glassdoor's FDE page showed an average of 29 days to hire across 8 reviews, against 35 days for Salesforce overall; difficulty 2.8 of 5; 25% positive (seen 2026-12-23; not re-read: blocked; [Glassdoor FDE interviews](https://www.glassdoor.com/Interview/Salesforce-Forward-Deployed-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,36.htm), pages 1 and 2). This replaces the first round's "60 days against 34", which came from a search summary of 2 reviews.
- 2025-10-21 (Boston, process 2 months, declined offer): written guidance on how to prepare and how to use AI and how not to; final round mostly on collecting requirements; the different-LLM question; the offer started one level down and below current pay, with no room to negotiate [candidate reports only] ([RVW100783028](https://www.glassdoor.co.in/Interview/Salesforce-Interview-E11159-RVW100783028.htm)).
- 2026-03-03 (via a recruiter, 4 weeks): 4 rounds, a test and 2 interviews; AI and Salesforce concepts plus hands-on knowledge; "tell me about yourself", background and concept questions [candidate reports only] (Glassdoor FDE page 2).
- 2026-03-25: 5 rounds including HackerRank; the technical interview was on the generative AI landscape; asked about LangChain; no offer [candidate reports only] ([RVW103300591](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW103300591.htm)).
- 2026-08-27 (Chicago, referral, 4 weeks): technical rounds until a final interviewer who wanted Salesforce experience; questions on general AI development work (tools, use case, outcome) and on Salesforce apps used [candidate reports only] ([RVW105360671](https://www.glassdoor.it/Colloquio/Salesforce-Colloquio-E11159-RVW105360671.htm)).
- 2026-09-30: a short negative review with no process detail [candidate reports only] (Glassdoor FDE page 1).
- 2026-12-11 (San Francisco, via a recruiter): five rounds, the final one on site with a demo and a project; no reply after it [candidate reports only] (Glassdoor FDE page 1).
- 2026-12-16 (interviewed August 2026, rated easy): recruiter screen; a HackerRank test called relatively easy, in four parts (an easy coding question on heaps, an email to a customer, multiple-choice system design, an AI-assisted coding exercise); a lead FDE reviewed the coding solution, then asked STAR questions; the final interviewer preferred prior Salesforce experience, and rejection feedback cited too little shipped work and no formal leadership [candidate reports only] (Glassdoor FDE page 1). Format and topics only; no test items are recorded here.
- Blind, September 2025 thread ([Blind](https://www.teamblind.com/post/salesforce-forward-deployed-engineer-interview-hvwc5kcr), seen 2026-12-23 before the fetch rule; not re-read: blocked): a reply labeled Salesforce says to make sure your HackerRank is good (2025-09-04); later replies ask about the "onsite" final round (September to November 2025) [candidate reports only].
- The posting, re-read 2026-12-23 through Workday's job feed: open, start date 2026-11-02, end date 2027-03-31, same title, 35 locations, Office - Flexible, travel about 25%, base $88,970 to $287,910 (DC metro and other listed metros $97,860 to $316,750); the text says nothing about interviews or offices.
- How we hire: the line requiring an on-site interview at a Salesforce office before an offer is absent from Wayback Machine copies of 2025-08-10, 2026-07-14 and 2026-08-19 and present from 2026-09-07 on ([2026-09-07 copy](https://web.archive.org/web/20260907005343/https://www.salesforce.com/company/careers/culture/how-we-hire/?bc=WA)). The 2026 Trailhead sales roadmap says the same; the 2026 engineering roadmap says every engineering candidate, even for remote roles, has an on-site, with travel paid.
- Salesforce's hybrid work guidelines are dated 2024-07-09: Office-Flex means three days a week in person, or 10 days a quarter for some engineering teams ([Salesforce](https://www.salesforce.com/news/stories/hybrid-work-guidelines/)).

### Inferences
- With an on-site final in a December 2026 FDE review and no exception on Salesforce's page, plan on travel to an office before any offer.

### Gaps
- The eighth Glassdoor FDE review is hidden behind sign-in. Taro pages returned HTTP 429 on 2026-12-23 and were not re-read.
