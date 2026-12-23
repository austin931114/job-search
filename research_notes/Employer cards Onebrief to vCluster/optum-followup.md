# Optum (UnitedHealth Group), Associate AI/ML Engineer (tracker #47): follow-up research

Researched 2026-12-23. Read this next to `optum.md` (first round). It fills the sources the first round could not reach: 1point3acres and other Mandarin sources, Reddit, Blind, LeetCode Discuss and Indeed, plus the open item on whether the posting is still open.

Method limits, read these first:
- 1point3acres (一亩三分地) answers automated fetches with HTTP 403 and shows a bot check ("Just a moment...") in the browser, so its threads were read only as search-engine summaries. Thread bodies were not opened, and several threads are locked behind forum points.
- Reddit refuses both WebFetch and the built-in browser in this setup. Web searches that asked for Reddit returned no Reddit threads.
- Glassdoor still returns HTTP 403, so Glassdoor items are search-result summaries, not matched to review IDs with certainty.
- LeetCode Discuss posts were read in full in the built-in browser (one tab, closed afterward).
- Online assessment items are not recorded word for word; only format and topics.

## 1. What was searched, and how many new reports were found

### Takeaway
The Mandarin sources hold only old Optum and UHG posts (2019 and 2022, both analyst roles). The useful new material is on LeetCode Discuss: four 2025 and 2026 reports from Optum's India technology centers, with real question lists and follow-up chains. Blind adds one thread; Reddit and Indeed added nothing. Still no US report for this exact title.

### Cited Findings
- 1point3acres, searched "Optum 面经" and "UHG 面经 UnitedHealth 一亩三分地": found 2 threads with interview content (2019 and 2022) and 1 locked thread (Optum business or data analyst, title only); none from 2025 or 2026 (as of 2026-12-23; [thread 529185](https://www.1point3acres.com/bbs/thread-529185-1-1.html), [thread 629254](https://www.1point3acres.com/bbs/thread-629254-1-1.html); the 2022 post is one of [thread 933364](https://www.1point3acres.com/bbs/thread-933364-1-1.html), [thread 948329](https://www.1point3acres.com/bbs/thread-948329-1-1.html) or [thread 970813](https://www.1point3acres.com/bbs/thread-970813-1-1.html), which the search summary did not tell apart; one of the three is a Principal Data Scientist pay thread with little interview content).
- Reddit, searched "Optum AI ML engineer interview experience reddit": none found (as of 2026-12-23).
- Blind, searched "teamblind Optum UnitedHealth interview machine learning engineer": found 1 relevant thread, read in full ([Blind, UHG (Optum) Lead AI/ML engineer interview](https://www.teamblind.com/post/united-health-group-optum-lead-ai-ml-engineer-interview-ziafzgzy), posted 2024-06-28, reply dated 2025-11-13).
- LeetCode Discuss, searched "Optum interview experience leetcode discuss 2025", then the Optum topic list was read in the browser: found 4 interview reports from 2025 and 2026, read in full ([Optum topic list](https://leetcode.com/discuss/topic/optum/), as of 2026-12-23; the four posts are cited in section 2).
- Indeed, searched "Optum Indeed interviews machine learning engineer questions": none found (no Indeed interview page surfaced; as of 2026-12-23).
- Glassdoor, through the searches above: 9 Optum or UHG reports that round 1 did not list, plus new detail on 2 reports it did list (search summaries; see section 2). Some of the 9 may be among round 1's 7 undated reports, because the summaries do not tie text to review IDs.
- Secondary prep sites, not counted as candidate reports: a 2026 prep blog ([techprep.app, Optum interview process](https://www.techprep.app/blog/optum-interview-process), search summary) and an Interview Query UHG ML engineer guide ([Interview Query](https://www.interviewquery.com/interview-guides/unitedhealth-group-machine-learning-engineer), search summary).

New candidate reports counted in this round: 16. By site: 1point3acres 2 (2019 one, 2022 one); LeetCode Discuss 4 (2025 two, 2026 two); Blind 1 (thread from 2024, the useful reply from November 2025); Glassdoor 9 (2025 three, one more posted in October 2025 whose interview date reads 2021, 2024 one, undated four). Reddit 0, Indeed 0. From 2025 or 2026: 8 (LeetCode 4, Blind 1, Glassdoor 3).

### Inferences
- Optum's India technology centers produce most public reports. Their loops still describe the same employer's tools and habits (online test, recorded video, resume grilling), so they are useful for format, but the US Associate seat may weigh things differently.

### Gaps
- No 2025 or 2026 US report for "Associate AI/ML Engineer" in any source.
- The bodies of the 1point3acres threads could not be read (HTTP 403, bot check, locked content).

## 2. Reported questions and follow-up depth

### Takeaway
The new reports show real follow-up chains. Optum interviewers start from the resume and push into "how did you prove it", then into hands-on build tasks (data cleaning to an API to Docker to CI/CD), and Java and Spring questions go from the concept to writing the code. In 2026 the first online round for some India roles changed to an "AI-based" feature-building test, and one senior candidate was turned down at the manager round for lacking agent tooling experience.

### Cited Findings
Live rounds (questions may be recorded):
- Data Engineering, Mumbai, December 2025, rejected [candidate reports only] (as of 2025-12-20; [LeetCode Discuss](https://leetcode.com/discuss/post/7426368/optum-data-engineering-role-interview-ex-fm4r/)):
  - Round 1, about 1.5 hours with a senior data engineer: resume grilling on projects, tech stack choices and design choices, then one live hands-on task that grew step by step: clean and preprocess a given dataset, then expose the cleaned data through an API endpoint, then containerize it with a Dockerfile, then (optional) a CI/CD pipeline as a GitHub Actions workflow.
  - Round 2, about 1 hour with a machine learning engineer: Kubernetes basics (nodes, pods, clusters), then "draw and explain where the pod and node sit in a cluster", then behavioral questions on decisions and collaboration. An HR round was planned third.
  - Pace: recruiter contact on December 16, round 1 on December 17, round 2 on December 18, rejection a day later.
- SDE-1, Java full stack, Hyderabad, March 2025, selected [candidate reports only] (as of 2025-03-30; [LeetCode Discuss](https://leetcode.com/discuss/post/6596203/optum-sde-1-java-full-stack-hyderabad-ma-8bab/)):
  - Round 1: a one-transaction stock buy and sell profit problem on an array; what a ConcurrentModificationException is and how to prevent it; word counts with the Java Stream API; what dependency injection is and how many ways Spring Boot supports it; how Spring Boot handles exceptions, then "write an exception handler class" (concept, then code); from the resume, "how did you ensure 100% accuracy in a data migration from Oracle to PostgreSQL?"
  - Round 2: the pair with the largest product in an array, with negative numbers, in O(n) time (the constraint was the follow-up); how many React components you built and what the virtual DOM is; a SQL query for users who logged in more than twice; challenges in your project; the Java static keyword and exception handling.
- Senior Software Engineer, India, interviewed between October 2025 and May 2026: passed the technical rounds, then rejected in the managerial round "because I did not have experience with Agent Development Kit or related AI tooling" [candidate reports only] (as of 2026-05-23; [LeetCode Discuss, job switch 2025 to 2026](https://leetcode.com/discuss/post/8289157/job-switch-attempt-2025-26-4-years-exp-s-bo7h/)).
- Lead AI/ML engineer (Blind): a reply dated 2025-11-13, about an interview more than 1.5 years earlier for a lead ML and AI role, recalled LLM questions on quantization, catastrophic forgetting, RAG and knowledge graphs; the reply does not name Optum outright. An Optum-tagged reply in the same thread: "There is no standardized interview process", so it depends on the team [candidate reports only] (as of 2025-11-13; [Blind](https://www.teamblind.com/post/united-health-group-optum-lead-ai-ml-engineer-interview-ziafzgzy)).
- Glassdoor, November 2025 (role not named): a LeetCode-style coding quiz, then a self-submitted recording, then two virtual interviews, one with an HR representative and one with an engineer [candidate reports only] (as of 2025-11; [Glassdoor Optum interviews, for example RVW101426440](https://www.glassdoor.ca/Interview/Optum-Interview-E2409113-RVW101426440.htm), search summary).
- Glassdoor, November 2025, Richmond, BC: interviewers dig deep into the resume, then ask general OOP and data structures knowledge [candidate reports only] (as of 2025-11; same Glassdoor search summary).
- Glassdoor, posted 2025-10-19, Raleigh, NC: two coding questions with two engineers, one a LeetCode medium on counting islands in a grid; the review header shows an interview date of October 2021, so the year is uncertain [candidate reports only] (search summary of [Glassdoor Optum interviews](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW100743954.htm)).
- Glassdoor, May 2025, Bengaluru, AI/ML Engineer (already in round 1 as the binomial probability report; new detail only): three panelists; one asked statistics, one tested programming and general ML algorithms [candidate reports only] (as of 2025-05-17; [Glassdoor RVW96975056](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW96975056.htm), search summary).
- Glassdoor, 2025, AI/ML engineer: two technical rounds covering case studies, machine learning and deep learning concepts, Python coding and SQL coding [candidate reports only] (as of 2025; Glassdoor Optum reviews seen through a search summary that did not name the review; the results included [RVW94895297](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW94895297.htm)). Follow-up depth: not reported.
- Glassdoor, July 2024, UnitedHealth Group, Minnetonka, MN, ML role: bias and variance trade-off, overfitting, imbalanced datasets, model deployment [candidate reports only] (older source, 2024, kept because it is the only US UHG ML report found; [Glassdoor UHG interviews, for example RVW101066681](https://www.glassdoor.co.in/Interview/UnitedHealth-Group-Interview-E1991-RVW101066681.htm), search summary).
- Glassdoor, undated, AI/ML role: mostly questions on projects in the resume, plus LLM architecture questions [candidate reports only] (search summary of [Glassdoor Optum interviews](https://www.glassdoor.co.uk/Interview/Optum-Interview-E2409113-RVW96975056.htm)).
- Glassdoor, undated: recorded HireVue prompts about yourself, your projects and your motivation, such as why Optum and why you would be a great candidate; one reviewer felt the team cared more about the person and culture fit than engineering skill [candidate reports only] (search summary of [Glassdoor Optum interviews](https://www.glassdoor.sg/Interview/Optum-Interview-E2409113-RVW71780700.htm)).
- Glassdoor, undated: analyst, two rounds, behavioral, then behavioral plus a healthcare consulting strategy case; software engineer, projects, core subjects, Java and easy data structures questions [candidate reports only] (search summary seen through the "Optum 面经" search, for example [Glassdoor RVW29432512](https://www.glassdoor.com.hk/Interview/Optum-Interview-E2409113-RVW29432512.htm)).
- 1point3acres, 2019, Optum network pricing data analyst, new graduate, passed: online application, a recorded video interview with four questions, a technical phone interview, then onsite; the SQL was "standard syntax plus some window functions", and requirements differ by role [candidate reports only] (older source, 2019, kept because UHG still uses recorded video interviews; [thread 529185](https://www.1point3acres.com/bbs/thread-529185-1-1.html), search summary).
- 1point3acres, October 2022, UHG Configuration Data Analyst: a recorded video interview with time limits on some answers; the visible questions were a self-introduction and the hardest feedback you have received at work; the poster said the questions differed from older forum posts [candidate reports only] (older source, 2022; one of the threads listed in section 1, search summary).

Online tests (format only):
- Senior Software Developer (Java), India, February 2026: round 1 was "an AI-based coding round" in which the candidate implemented several features; round 2 was announced as problem solving and coding. Commenters in February and March 2026 had the same first round for Java and Java with Angular full-stack roles, and one said no other company had given anything like it [candidate reports only] (as of 2026-03-30; [LeetCode Discuss](https://leetcode.com/discuss/post/7564051/optum-interview-senior-software-develope-eobt/)).
- A 2026 prep blog describes two Optum online test formats: a 60 to 90 minute AI-assisted full-stack project (fix an existing Express and React or Django codebase with an embedded AI assistant) or a 90 to 120 minute proctored test of computer science multiple choice, aptitude and coding; it also says US and Ireland roles often pair a 15 to 30 minute recruiter call with an asynchronous HireVue screen [secondary, prep site] (as of 2026; [techprep.app](https://www.techprep.app/blog/optum-interview-process), search summary). The search summary notes no review confirmed the "AI-assisted project" format; the LeetCode reports above are consistent with it.

### Inferences
- Follow-up depth to prepare, from these reports: resume claim, then "how did you prove it" (the migration accuracy question); concept, then "write it" (exception handler); a small data task, then "serve it, ship it, automate it" (API, Docker, GitHub Actions); Kubernetes terms, then "draw it".
- For an AI/ML seat in 2026, the agent question may come from the manager, not only from the technical panel. Be ready to name the agent framework you used (LangGraph, Google's Agent Development Kit or similar), what the agent's tools were, and how you tested it.
- Prepare for either online test: a timed classic coding test, or "add features to an existing app", possibly with an AI assistant inside the tool. Ask the recruiter which one, and whether AI help is allowed in it.

### Gaps
- No report from the US Associate AI/ML seat; no follow-up chain on RAG or fine-tuning from an Optum interviewer. Follow-up depth for those topics: no reports either way.
- What "AI-based" means in the 2026 test (AI assistance allowed, or AI scoring) is not stated in the reports.

## 3. Open items from the first round

### Takeaway
The posting is closed: the job page returns 404 and a search for requisition 2394474 finds nothing. 1point3acres has far fewer recent Optum and UHG posts than expected, and none for AI/ML roles in 2025 or 2026 surfaced.

### Cited Findings
- The posting URL from report 047 returned HTTP 404 Not Found on 2026-12-23 ([posting URL](https://careers.unitedhealthgroup.com/job/eden-prairie/associate-ai-ml-engineer/34088/104401357872)).
- The UHG careers search for "2394474" showed "0 results" and no job titled Associate AI/ML Engineer on 2026-12-23 ([UHG careers search](https://careers.unitedhealthgroup.com/search-jobs/2394474)).
- 1point3acres: see section 1. The search summaries describe only the 2019 and 2022 analyst posts, a Principal Data Scientist pay thread and locked threads (as of 2026-12-23).

### Inferences
- A removed posting usually means the requisition is closed to new applicants; it does not say whether this application is still under review (inference; UHG says its review "can take several days or weeks", round 1, `optum.md` section 1).

### Gaps
- Whether the application is still being reviewed cannot be seen from public pages. The owner can check the Taleo candidate account (owner sign-in only).

## 4. What changes the first-round notes

### Takeaway
Five changes for the card: the posting is closed; a US-style order (coding quiz, recorded video, HR and engineer) is now reported; the 2026 online test may be a feature-building task with AI in the tool; the manager round may screen for agent tooling; and follow-up chains now exist where round 1 had none.

### Cited Findings
- Round 1 could not recheck the posting (rate-limited); it is now confirmed removed (as of 2026-12-23; section 3).
- Round 1 named HackerRank only from 2019 and 2020 reports; 2026 India reports and a prep blog describe an "AI-based" feature-building first round (as of 2026-03-30; section 2).
- Round 1 had no 2025 order of steps outside India; a November 2025 Glassdoor report gives coding quiz, recorded video, then HR and engineer interviews, which matches UHG's printed order of assessment, review, then interviews (as of 2025-11; section 2; UHG page cited in `optum.md` section 1).
- Round 1 said "No report states a follow-up chain beyond the topic list"; the LeetCode reports in section 2 now give chains (as of 2025-03-30 to 2026-05-23).
- Round 1 listed the agentic design report as undated; one search summary dates the Senior ML Engineer report (easy stack-based coding, then an agentic application design) to November 2025, Bengaluru [candidate reports only] (search summary of [Glassdoor RVW97407563](https://www.glassdoor.co.uk/Interview/Optum-Interview-E2409113-RVW97407563.htm)); the date is uncertain.

### Inferences
- Topics the reports now support adding to the Optum study list: Docker and a GitHub Actions workflow for a small data API; Kubernetes pods, nodes and clusters at a drawing level; Java concurrency basics (ConcurrentModificationException), Spring Boot dependency injection and exception handlers. These come from India software and data roles, so tag them below the AI topics.

### Gaps
- None beyond those above.

## Review, 2026-12-23

- Posting: the URL still returns HTTP 404 and UHG's careers search for "2394474" shows 0 results; it was live on 2026-12-18 (report 047), so it closed between those dates. A search for "Associate AI/ML Engineer" (257 results, three pages read) found no US repost. Similar open jobs: Associate Software Engineer, requisition 2397898 (Minneapolis, telecommute anywhere in the US, posted 2026-11-06, $60,200 to $107,400; LangGraph agents, RAG, LLM integration and evals in Python; asks for a bachelor's degree or 4+ years as a software engineer and 2+ years of AI/ML development; [posting](https://careers.unitedhealthgroup.com/job/minneapolis/associate-software-engineer/34088/102958121536)); AI/ML Engineer, requisition 2399313 (Eden Prairie, remote, posted 2026-12-21, $98,500 to $176,000, but its text asks for a lead engineer with 3+ years of leadership; [posting](https://careers.unitedhealthgroup.com/job/eden-prairie/ai-ml-engineer/34088/104898435248)).
- New candidate report, read in full: AI/ML Engineer, posted 2026-11-02, interviewed October 2026, location given in Virginia: "Proctored CodeSignal interview. Difficulty Level was Hard.", basic MCP questions then live coding, no outside materials, only basic syntax given for reference; it was the first screening round, with panels to follow [candidate reports only] ([Glassdoor RVW97407563 page](https://www.glassdoor.com/Interview/Optum-Interview-E2409113-RVW97407563.htm)). It is the newest US report for an AI/ML title, so the card now lists `oa-code` as More important.
- Read in full: RVW96975056 is an AI/ML Engineer (Band 27) in Bengaluru, interviewed December 2024 (two technical rounds with case studies, ML, deep learning, Python and SQL coding, then the hiring manager); RVW101426440 is a Software Engineer in Richmond, British Columbia, October 2025 (two LeetCode medium questions with two engineers); RVW71780700 is a 2022 US Software Engineer whose first step was HireVue, then a manager interview with STAR questions.
- UHG's "Digital video interviewing" link now opens the "Interview tips" page, which does not name HireVue; the 3-minute, 3-take and practice-question rules are confirmed there.
