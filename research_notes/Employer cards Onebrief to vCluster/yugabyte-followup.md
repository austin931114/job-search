# Yugabyte, Technical Support Engineer (tracker #7): follow-up research (round 2)

Researched 2026-12-23. Read next to [yugabyte.md](yugabyte.md) (round one).

Access limits this round, for every employer: Reddit could not be read at all (the search tool refuses reddit.com as a domain, the fetch tool cannot fetch it, and the built-in browser refused it). Glassdoor refused fetches (HTTP 403) and showed a sign-in wall in the browser, so Glassdoor facts are search-result summaries, not opened pages. LeetCode Discuss posts refused fetches (HTTP 403), so LeetCode facts are search summaries too. Yugabyte used 5 of the shared 60 searches, plus one shared LeetCode search.

## 1. Sources searched this round

### Takeaway
No Mandarin post exists. Glassdoor summaries still show no Technical Support Engineer report after 2021. LeetCode Discuss adds two engineering posts. The posting itself answers part of the on-call question.

### Cited Findings
- 1point3acres: searched "Yugabyte 面经"; none found (2026-12-23). The techinterview.org pages that came up are editor-written guides, not candidate reports, so they are not counted. [techinterview.org guide](https://www.techinterview.org/companies/yugabyte-interview-guide/)
- Glassdoor: 3 searches (support engineer interview; interview experience 2025; support engineer India); found testing and intern reports from Bengaluru in 2025 and no support report newer than 2021 (search summaries, 2026-12-23). [Glassdoor, Yugabyte interviews](https://www.glassdoor.com/Interview/YugaByte-Interview-Questions-E2427869.htm); [Glassdoor, SDET](https://www.glassdoor.com/Interview/Yugabyte-Software-Development-Engineer-In-Test-SDET-Interview-Questions-EI_IE2427869.0,8_KO9,51.htm)
- LeetCode Discuss: one domain-limited search covering five employers; found 2 Yugabyte interview posts and 1 compensation post with no interview content (search summary, 2026-12-23). [SDE 2 post](https://leetcode.com/discuss/interview-experience/5234887/Yugabyte-or-SDE-2-or-Remote-or-Reject/); [compensation post](https://leetcode.com/discuss/compensation/1299210/yugabyte-software-engineer-india-new-grad)
- Blind: no new post; the search summary says the Yugabyte interview page was last updated 2024-07-16 (2026-12-23). [Blind, Yugabyte interview](https://www.teamblind.com/company/YugaByte/posts/yugabyte-interview)
- Reddit: not reachable. Indeed: no Indeed result in any search (2026-12-23).
- Peer check, Cockroach Labs Technical Support Engineer: one search; no report from 2025 or 2026, only the 2020 reports round one already used (search summary, 2026-12-23). [Glassdoor review RVW37495823](https://www.glassdoor.com/Interview/Cockroach-Labs-Interview-E1168502-RVW37495823.htm)
- Employer pages re-read: the Greenhouse record for this job, checked word by word for shift and on-call terms, and two Built In copies of US support postings (2026-12-23).

### Inferences
- Yugabyte's support hiring is too small for forum write-ups; the recruiter is the only reliable source for the steps.

### Gaps
- Reddit, Indeed and full Glassdoor text.

## 2. New reports counted, by site and year

### Takeaway
2 to 4 new reports, all engineering or testing; 0 to 2 are from 2025. Technical Support Engineer reports from 2025 or 2026 stay at 0.

### Cited Findings
- LeetCode Discuss, SDE 2, remote, rejected: the search summary calls it about 2.5 years old, so roughly 2024; LeetCode's own data interface, used later because the page refuses automated fetches, gives 2024-05-31 (not re-read) [candidate reports only]. [Post 5234887](https://leetcode.com/discuss/interview-experience/5234887/Yugabyte-or-SDE-2-or-Remote-or-Reject/)
- LeetCode Discuss, a candidate rejected at the phone screen, no details, undated [candidate reports only] (search summary, 2026-12-23).
- Glassdoor, Bengaluru, 2025: this round's summaries separate four reports where round one counted two: July 2025 SDET intern; September 2025 with a LeetCode-hard question; November 2025 Software Testing Engineer; November 2025 online round on HackerRank [candidate reports only] (search summaries, 2026-12-23). [RVW102185093](https://www.glassdoor.com/Interview/Yugabyte-Interview-E2427869-RVW102185093.htm), [RVW98532371](https://www.glassdoor.com/Interview/Yugabyte-Interview-E2427869-RVW98532371.htm), [RVW97706436](https://www.glassdoor.ca/Interview/Yugabyte-Interview-E2427869-RVW97706436.htm)

### Inferences
- If the September 2025 and second November 2025 summaries are separate reviews, Yugabyte has 4 reports from 2025, all testing or intern roles in India. Round one's warning stands: they say nothing either way about US support.

### Gaps
- Which review page holds which summary.

## 3. Reported questions and follow-up depth

### Takeaway
No support question is new. Engineering and testing loops lean on timed coding. An editor-written guide (not a candidate) says the coding talk turns into consensus and failure questions, which fits the distributed database depth round one predicted.

### Cited Findings
- SDE 2 (2024-05-31, not re-read): a recruiter call, then rounds booked one at a time, each about an hour with 50 to 55 minutes of coding [candidate reports only] (search summary). [Post 5234887](https://leetcode.com/discuss/interview-experience/5234887/Yugabyte-or-SDE-2-or-Remote-or-Reject/)
- Testing roles, 2025, format only: a timed online test with 2 data structures and algorithms problems in 1 hour, then an interview on testing, software engineering basics and the development life cycle; another candidate had a HackerRank round at LeetCode-hard level and could not pass every test case [candidate reports only] (search summaries). Sources in section 2.
- Editor-written guide, not counted: the coding rounds lead into a longer talk about consensus, replication and what the system does when a node dies in the middle of a write; it suggests learning how PostgreSQL plans and runs a query, because YSQL reuses that code (as of 2026-12-23). [techinterview.org guide](https://www.techinterview.org/post/3233476967/yugabyte-interview-guide/)

### Inferences
- A support version of that chain worth practicing [inferred from JD and the guide]: "A client got a timeout on a write. Did it commit?", then "How does the Raft leader decide?", then "What in the logs would prove it either way?", then "What do you tell the customer before you know?"
- The guide's PostgreSQL point matches round one's advice to study query plans with EXPLAIN.

### Gaps
- Any question from a Yugabyte support round after 2021.

## 4. Open items from round one

### Takeaway
Open item 1: 2025 and 2026 support reports. None found.

Open item 2: on-call for the US job. Not settled. The current posting has no on-call, rotation or after-hours wording. It describes a Monday to Friday shift and says overnight issues are handed to offshore teams. But the 2025 posting for the same title did require a rotation with weekend support, the live India posting still names a "global on-call rotation", and one job-board copy of the US posting still mentions weekends.

### Cited Findings
- Current posting (Greenhouse job 4683728006, first published 2026-05-22, updated 2026-11-19): "Shift: Monday-Friday"; "Location: Remote, Americas (Preference for Central Time)"; the words "on-call", "on call", "rotation" and "after-hours" do not appear; "weekend" appears once, in a line about a customer whose "weekend just got complicated"; "overnight" appears once: "Know that some issues need overnight support, so we prepare the offshore teams appropriately" (word check of the API text, 2026-12-23). [Greenhouse API, job 4683728006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006)
- Built In's copy of the US posting (reposted about two months before 2026-12-23, USD 90,000 to 120,000) adds a line the Greenhouse text lacks: "a proactive approach to problem-solving, especially during weekends." (read 2026-12-23). That line sits in Built In's machine-written summary, not in Yugabyte's own text, and Built In's skills list also adds "Bilingual in English and Spanish" (checked 2026-12-23). [Built In copy](https://builtin.com/job/technical-support-engineer-us/9474203)
- 2025 US posting for the same title (removed 2025-11-19): "Participate in a global on-call rotation, providing after-hours and weekend support when assigned", and align the workday with Central Time business hours (read 2026-12-23). [Built In, 2025 posting](https://builtin.com/job/technical-support-engineer/7038024)
- The live India posting (Technical Support Engineer APJ, updated 2026-09-03) still has the 2025 rotation sentence, with "Week-off" where the US text said "weekend". It also sets early morning IST hours and requires weekend coverage, with two fixed, consecutive weekdays off (read 2026-12-23). [Greenhouse API, job 4677134006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4677134006)
- Yugabyte's live Greenhouse board lists 21 jobs; the only support roles are this one and the APJ role in India (as of 2026-12-23). [Greenhouse board API](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs)

### Inferences
- The likely model: the US seat works the Americas weekday and hands nights and weekends to India, where weekend shifts are written into the job. Weekend or after-hours duty for the US seat is still possible: the rotation is called "global" in the live India posting, the 2025 US text required it, and Severity One cases get round-the-clock effort under the support agreement round one cited.
- Ask it plainly in the first call: "Does this seat join an on-call or weekend rotation, how often, and is it paid?"

### Gaps
- The actual coverage model and pay for on-call.

## 5. What changes the round-one notes

### Takeaway
Soften the on-call risk from "probable" to "possible": the current US posting dropped the 2025 rotation sentence and now says Monday to Friday with overnight hand-offs, though the live India posting keeps a "global" rotation. Add the LeetCode posts and the separated 2025 testing reports to the counts.

### Cited Findings
- Round one called on-call and weekend work "probable" and "more likely than report 007 implied" (2026-12-23). [yugabyte.md](yugabyte.md)
- The word check in section 4 found no on-call, rotation or after-hours wording in the current text (2026-12-23). [Greenhouse API, job 4683728006](https://boards-api.greenhouse.io/v1/boards/yugabyte/jobs/4683728006)

### Inferences
- Card Sources line: Glassdoor 1 support report (2021), 2 to 4 testing or intern reports from 2025 and 2 engineering reports with no year shown (all search summaries); Cockroach Labs peer 2 (2020); LeetCode Discuss 2 (about 2024 and undated); Blind 1 (2022); 1point3acres 0 (searched, none found), Reddit 0 (not reachable), Indeed 0.
- Evidence strength for the support loop stays Weak.

### Gaps
- None beyond those above.
