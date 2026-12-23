# Twilio, Software Engineer (L2), AI/ML platform (tracker #44): follow-up research

Researched 2026-12-23. Read this next to `twilio.md` (first round). It fills the sources the first round could not reach (1point3acres and other Mandarin sources, Blind, LeetCode Discuss, Indeed) and looks for follow-up chains.

Method limits, read these first:
- 1point3acres (一亩三分地) answers automated fetches with HTTP 403 and shows a bot check in the browser, so its pages were read only as search-engine summaries. Several posts hide their content.
- Reddit refuses both WebFetch and the built-in browser in this setup; searches that asked for Reddit returned no Reddit threads.
- Glassdoor returns HTTP 403, so Glassdoor items are search-result summaries, not matched to review IDs with certainty.
- LeetCode Discuss posts were read in full in the built-in browser (one tab, closed afterward). Blind posts were read with WebFetch.
- Online assessment items are not recorded, only format and topics.

## 1. What was searched, and how many new reports were found

### Takeaway
1point3acres has almost nothing recent on Twilio: the only readable interview content is from 2022, and the 2025 posts hide their content. The useful new material is three 2025 LeetCode Discuss reports, four 2022 Blind threads, and a batch of Glassdoor summaries that include 2026 reports and one March 2026 machine learning engineer loop. Reddit and Indeed added nothing.

### Cited Findings
- 1point3acres, searched "Twilio 面经 2025" and "Twilio 面试 VO 店面 2026": found the Twilio tag pages and 3 posts with interview content; 1 is readable (2022: the phone screen was an LRU cache, the virtual onsite had four rounds of behavioral and coding questions); 2 posts from July and August 2025 hide their content. Other 2025 posts were a March 2025 question from an intern about the voice and media team, not an interview report. The tag page shows a last update of 2026-10-28 but no visible 2026 interview reports (as of 2026-12-23; [1point3acres Twilio tag, page 2](https://www.1point3acres.com/bbs/tag-1205-2.html), [page 8](https://www.1point3acres.com/bbs/tag-1205-8.html), [page 1](https://www.1point3acres.com/bbs/tag-1205-1.html), search summaries).
- Reddit, searched "Twilio software engineer interview reddit 2025": none found (as of 2026-12-23).
- Blind, searched "teamblind Twilio interview 2025 L2 onsite": found 4 threads, all from 2022, read in full ([Blind, Twilio Onsite coming up](https://www.teamblind.com/post/twilio-onsite-coming-up-2ojfcpvd), [L2/L3 interview tips](https://www.teamblind.com/post/twilio-l2l3-interview-tips-scheduled-8be1kprl), [L2 Infrastructure interview](https://www.teamblind.com/post/twilio-l2-infrastructure-interview-rndnvahw), [SWE L2 Final round](https://www.teamblind.com/post/twilio-swe-l2-final-round-gngre5o3)). No 2025 or 2026 Blind thread surfaced.
- LeetCode Discuss, searched "Twilio interview leetcode discuss 2026", then the Twilio topic list was read in the browser: found 3 interview reports from 2025, read in full; no 2026 post; older posts from 2022 to 2024 were seen only as list entries (as of 2026-12-23; [LeetCode Discuss, Twilio topic](https://leetcode.com/discuss/topic/twilio/)).
- Indeed, searched "Twilio software engineer interview questions Indeed": none found; every result was Glassdoor (as of 2026-12-23).
- Glassdoor, through the searches above and "Twilio machine learning engineer interview AI platform 2026": 13 items that round 1 did not list (2026 five, four of them dated only by a search summary; 2025 three; undated five). Some may come from the same review, and the undated ones may overlap round 1's three undated reports (search summaries; see section 2; for example [Glassdoor RVW100159209](https://www.glassdoor.ie/Interview/Twilio-Interview-E410790-RVW100159209.htm) and [RVW98379308](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW98379308.htm) were in the results).
- Secondary, not counted as candidate reports: a 2026 third-party guide describes a recruiter screen, a 45 to 60 minute technical phone round with one data structures problem and one applied or system question, then an onsite of 4 to 5 rounds whose coding leans toward strings, queues and rate limiters (as of 2026; [techinterview.org Twilio guide](https://www.techinterview.org/companies/twilio-interview-guide/), search summary).

New candidate reports counted in this round: 21. By site: 1point3acres 1 (2022); LeetCode Discuss 3 (2025 three); Blind 4 (2022 four); Glassdoor 13 (2026 five, 2025 three, undated five). Reddit 0, Indeed 0. From 2025 or 2026: 11 (LeetCode 3, Glassdoor 8, of which 4 have an unconfirmed 2026 date).

### Inferences
- The October 2025 L1 LeetCode report is probably the same one the PracHub guide summarized in round 1; it is counted here because it was read first-hand for the first time.
- Twilio interview reports cluster in India (Bengaluru) on LeetCode and in 2022 on Blind. They show the building blocks of the loop well, but the US L2 seat may differ.

### Gaps
- No 2025 or 2026 report for an L2 engineer on an AI/ML platform team in the US.
- The two hidden 2025 posts on 1point3acres could not be read.

## 2. Reported questions and follow-up depth

### Takeaway
Two round types recur from 2023 to 2025 and were missing from round 1: building a small working service on your own machine (a chat server in 120 minutes, or a REST API with create, read, update and delete), and a design round that ends with a values scenario. The one follow-up chain on record: the interviewer narrowed the scope to a working in-memory app, then seemed to want extensions such as group chat. For ML roles, a March 2026 loop had SQL and ML coding as well as ML system design.

### Cited Findings
Live rounds (questions may be recorded):
- Software Developer L1, India, October 2025, selected [candidate reports only] (as of 2025-10-07; [LeetCode Discuss](https://leetcode.com/discuss/post/7255342/twilio-sde-l1-interview-process-selected-y6po/)):
  - A recruiter reached out on LinkedIn; a recruiter screen on Zoom the next day covered current work and the process.
  - Round 1, coding: two problems in 45 minutes, finding duplicates in an array and reordering a linked list.
  - Round 2, high-level design: an audit system for e-commerce platforms, "with a focus on the data aspect"; the candidate presented a complete design; the same interviewer then asked a scenario question on Twilio's MAGIC values.
  - Round 3, hiring manager: introductions, current experience, behavioral and scenario questions.
- Peer coding round, June 2025, level not stated [candidate reports only] (as of 2025-06-18; [LeetCode Discuss](https://leetcode.com/discuss/post/6858027/twilio-peer-coding-round-by-anonymous_us-0gbo/)): build a REST API with create, read, update and delete around a stock price data problem. Each data point has a stock code, a timestamp and a price; POST stores a point, PUT updates a price, DELETE removes a point, GET returns the latest, minimum and maximum price for a stock; timestamps are unique per stock. Follow-up depth: not reported.
- Staff Software Engineer, remote, interviewed by January 2025, rejected [candidate reports only] (as of 2025-01-29; [LeetCode Discuss, multi-company post](https://leetcode.com/discuss/post/6344830/agoda-goto-gojek-twilio-tide-syfe-by-ano-mjw2/)):
  - Round 2, 120 minutes: implement a chat server application on your own machine.
  - Follow-up chain: the candidate proposed WebSockets; the interviewer asked instead for a working application that keeps everything in memory, plus the APIs needed to exchange messages. The candidate finished "just in time", was rejected, and guessed "the focus was on api completion and he had more to ask like group chat".
- Older posts in the LeetCode topic list show the same round types: a two-hour onsite round to set up a chat server (July 2023), a 90-minute pair programming round that asked for a local IDE set up (September 2023, Segment), and a December 2024 loop of four back-to-back 45-minute interviews [candidate reports only] (older sources, 2023 and 2024, kept because they match the 2025 reports; [LeetCode Discuss, Twilio topic](https://leetcode.com/discuss/topic/twilio/), list entries only).
- L2, Flex team, April 2022, offer: four onsite rounds, two technical (LeetCode-tagged coding questions and system design) and two behavioral, drawn from the Magic values; a non-Twilio commenter advised asking the recruiter for the prep packet [candidate reports only] (older source, 2022; [Blind](https://www.teamblind.com/post/twilio-onsite-coming-up-2ojfcpvd)).
- L2 or L3, February 2022: a Twilio-tagged commenter said question types depend on the team, LeetCode medium is typical and hard is possible, L3 includes system design, and fit with the "Twilio Magic Value" is the most important factor across rounds [candidate reports only] (older source, 2022; [Blind](https://www.teamblind.com/post/twilio-l2l3-interview-tips-scheduled-8be1kprl)).
- L2, Infrastructure, May 2022: the recruiter mentioned a possible take-home project [candidate reports only] (older source, 2022; [Blind](https://www.teamblind.com/post/twilio-l2-infrastructure-interview-rndnvahw)).
- L2 final round, May 2022: described as "something like a batch hiring day"; no rounds listed [candidate reports only] (older source, 2022; [Blind](https://www.teamblind.com/post/twilio-swe-l2-final-round-gngre5o3)).
- Staff Machine Learning Engineer, Bengaluru, review dated 2026-03-20 (title and date corrected 2026-12-23; a search summary that day confirms the title, date and four rounds): four rounds, DSA coding and SQL, ML coding with DSA, ML system design, and a hiring manager round. Older ML reports (2022 to 2025) describe a coding and SQL round, a basic ML round that might ask you to code an ML algorithm from scratch, and an ML design round [candidate reports only] (as of 2026-03; Glassdoor search summary; results included [RVW100159209](https://www.glassdoor.ie/Interview/Twilio-Interview-E410790-RVW100159209.htm)). Follow-up depth: not reported.
- Glassdoor, 2026: a phone screen and an onsite with a few LeetCode and system design questions; a senior candidate had LeetCode-style coding plus a rate limiter design [candidate reports only] (dated 2026 only by the search summary for "Twilio interview leetcode discuss 2026"; the review pages in that result list carry older review IDs, so the year is not confirmed).
- Glassdoor, 2025: a recruiter screen, a take-home test and an onsite, called simple and focused on practical skills; a coding task to implement an LRU cache (the year of this report is not re-read: blocked, so the card calls it unconfirmed); one candidate ghosted after the first round; a hard problem where the interviewer did not expect a working solution, "only see your thought process" [candidate reports only] (as of 2025; Glassdoor search summaries; results included [RVW98379308](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW98379308.htm)).
- Glassdoor, undated: implement a queue using stacks; design a rate limiter; design a photo printing service; a Node prompt to query an API; build a UI timer in React; a values interview built on hypothetical customer situations [candidate reports only] (search summary for "Twilio software engineer interview questions Indeed"; results included [RVW34881196](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW34881196.htm)).

Online tests (format only):
- 2026: a 90-minute test with two string-processing problems; a 2026 intern test of 60 minutes on HackerRank [candidate reports only] (dated 2026 only by the same search summary; year not confirmed).
- Undated: a 2-hour HackerRank round; a 90-minute test with 2 questions [candidate reports only] (Glassdoor search summary).
- Staff, January 2025: a HackerRank round with 2 LeetCode medium problems [candidate reports only] (as of 2025-01-29; [LeetCode Discuss](https://leetcode.com/discuss/post/6344830/agoda-goto-gojek-twilio-tide-syfe-by-ano-mjw2/)).
- L2, remote, May 2024: 2 easy to medium problems in about 90 minutes [candidate reports only] (older source, 2024; [LeetCode Discuss, Twilio topic](https://leetcode.com/discuss/topic/twilio/), list entry).

### Inferences
- The build rounds reward finishing a working, tested service over a clever design. Practice building a small HTTP API with in-memory storage in a language you can type fast (Python with FastAPI or Flask suits this candidate), with create, read, update, delete and an aggregate query (latest, minimum, maximum), inside 60 to 90 minutes. Then add one extension (group chat, pagination, input validation) to show what comes next.
- Ask the recruiter whether a build or pair programming round is in the loop, which language and IDE to have ready, and whether AI tools are allowed.
- In design rounds, keep the data model and the write path clear (the audit-system prompt focused on data), and have a MAGIC values story ready to tell at the end of a technical round.
- For an AI/ML platform seat, expect SQL even in an engineering loop (March 2026 ML report), and possibly coding a simple ML algorithm by hand.

### Gaps
- No follow-up chain from a US L2 loop; follow-up depth on system design and on ML topics: no reports either way.
- Whether the build round is used for L2 on the AI/ML platform team is not reported.

## 3. Open item: 1point3acres posts on SWE loops from 2025 and 2026

### Takeaway
None readable. The Twilio tag on 1point3acres shows mostly 2019 to 2022 posts; two 2025 posts hide their content, and no 2026 interview report is visible. The only readable loop is from 2022 (LRU cache phone screen, four-round virtual onsite).

### Cited Findings
- See section 1, first bullet (as of 2026-12-23; [1point3acres Twilio tag, page 2](https://www.1point3acres.com/bbs/tag-1205-2.html), search summary).

### Inferences
- The LRU cache shows up in a 2022 report and in reports of unconfirmed year (section 2); it is still worth practicing, with a clean O(1) design and tests.

### Gaps
- Signed-in or points-based content on 1point3acres was not accessed, by rule.

## 4. What changes the first-round notes

### Takeaway
Add the build round (a working service in 90 to 120 minutes on your own machine), the values scenario inside a technical round, the March 2026 ML loop with SQL, and the 2026 online test formats. Round 1's statement that reports almost never give a follow-up chain still mostly holds, with one exception (the chat server).

### Cited Findings
- Round 1 searched no Mandarin source and read 1 LeetCode post (2022); this round adds 3 LeetCode reports from 2025 and 4 Blind threads (section 1).
- Round 1 lists "debugging, pair programming, system design and a values round"; the 2025 reports add a chat server build and a REST API build (as of 2025-01-29 and 2025-06-18; section 2).
- Round 1 puts the values check in the recruiter call and a values round; the October 2025 L1 report has a MAGIC scenario question inside the design round (as of 2025-10-07; section 2).
- Round 1 describes the online test as about 100 minutes at LeetCode medium; 2026 reports also mention 90-minute and 60-minute tests (as of 2026; section 2). Correction (2026-12-23, from search summaries): the 100 minutes comes from one SWE II report (Toronto, interviewed October 2024, posted April 2025, the same text on Jointaro); L2 reports from 2021 to 2024 give 90, 115 and 120 minutes, and two other L2 reports give 50 minutes and about 3 hours; one 60-minute test was an intern's.

### Inferences
- Topics to add to the Twilio study list: a small REST service with in-memory storage, built and run locally; an LRU cache; a rate limiter design; an audit log or event data design; SQL for an ML or data platform loop.

### Gaps
- None beyond those above.

## Review, 2026-12-23

Read in full on 2026-12-23: the posting (still open, applications "intended to be accepted until December 26, 2026, but may change based on business needs", same pay tiers and excluded states; [Greenhouse](https://job-boards.greenhouse.io/twilio/jobs/8476924)), the candidate resources and values pages, and the AI policy PDF. Under the coordinator's fetch rule of 2026-12-23, Glassdoor and Blind pages are not opened; the items below rest on search summaries, or are marked not re-read: blocked [candidate reports only]:
- Software Engineer, San Jose, 2026-10-20: a Karat interview with React and Node.js questions and an AI assistant provided (not re-read: blocked; no search summary supports it, so the card leaves it out; see the [Glassdoor review list](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW98379308.htm)).
- Software Engineer, 2026-04-20, a large take-home then a rejection; Software Engineer, Dublin, 2026-10-30, a hiring manager on the trade-offs of several databases; Software Engineer II, Phoenix, September 2026 (all not re-read: blocked; not in the card).
- A May 2026 SDE-1 backend review describes a take-home "quite a bit more hefty than most others", and the candidate declined the offer; April 2026 reviews describe a coding problem unlike the prep doc, and real-life scenario questions (search summary, 2026-12-23).
- The 2025-06-30 Software Engineer review may be the same report as the Jointaro June 2025 entry (not re-read: blocked).
- Older L2 test lengths: 90 minutes with 2 questions (Bangalore, August 2021), 120 minutes (Bengaluru, March 2022), 3 questions in 115 minutes (full stack, September 2022), about 90 minutes with 2 easy to medium problems (remote, 2024), from LeetCode Discuss (search summaries); three mediums in 50 minutes, and about 3 hours for a 2025 L2 Channels candidate, from a search summary that named no page. A 2022-07-25 Blind post with a 90-minute test is not re-read: blocked.
- The January 2024 L2 question (a method that pulls data from a backend service and filters it) and the Toronto October 2024 report (100-minute HackerRank test, 30-minute recruiter call, 60-minute technical screen about half coding) are confirmed by search summaries.
- The PracHub guide is a prep site, not a candidate report; the card no longer counts it.
