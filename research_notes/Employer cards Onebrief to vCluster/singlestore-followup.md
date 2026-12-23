# SingleStore, Support Engineer (tracker #11): follow-up research (round 2)

Researched 2026-12-23. Read next to [singlestore.md](singlestore.md) (round one).

Access limits this round, for every employer: Reddit could not be read at all (the search tool refuses reddit.com as a domain, the fetch tool cannot fetch it, and the built-in browser refused it). Glassdoor refused fetches (HTTP 403) and showed a sign-in wall in the browser, so Glassdoor facts are search-result summaries, not opened pages. LeetCode Discuss posts, Indeed and AmbitionBox refused fetches (HTTP 403), so LeetCode facts are search summaries too. SingleStore used 6 of the shared 60 searches, plus one shared LeetCode search.

## 1. Sources searched this round

### Takeaway
1point3acres has no SingleStore or MemSQL post. LeetCode Discuss has 4 SingleStore software engineer posts. Blind has no interview post. Glassdoor summaries show no support report newer than 2023.

### Cited Findings
- 1point3acres and other Mandarin sources: searched "SingleStore MemSQL 面经" and "MemSQL 面经 一亩三分地"; none found; results were product pages, install notes and English guides (2026-12-23). The techinterview.org page that came up is an editor-written engineering guide, not a candidate report, so it is not counted. [techinterview.org guide](https://www.techinterview.org/companies/singlestore-interview-guide/)
- Glassdoor: 4 searches (support 2025, support India and Hyderabad, interview experience, customer success and TAM); found engineering reports from 2021 and 2025 and older Customer Success Manager reports; no support report from 2024 to 2026 (search summaries, 2026-12-23). [Glassdoor, SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm)
- LeetCode Discuss: found 4 software engineer posts (search summaries; each post returned HTTP 403 to a fetch). [6482969](https://leetcode.com/discuss/interview-experience/6482969/SingleStore-oror-Software-Engineer-oror-Remote/), [6643412](https://leetcode.com/discuss/post/6643412/software-engineer-singlestore-interview-jf6so/), [8312878](https://leetcode.com/discuss/post/8312878/sde-1-singlestore-interview-experience-1-8b87/), [5932802](https://leetcode.com/discuss/interview-experience/5932802)
- Blind: the company page shows 35 reviews and no interview post; one post titled "Singlestore call" (2023-10-14) shows no content (as of 2026-12-23). [Blind, SingleStore](https://www.teamblind.com/company/SingleStore/)
- Reddit: not reachable (2026-12-23). Indeed: no Indeed result in any search; round one got HTTP 403.
- AmbitionBox (an Indian review site, tried because SingleStore hires support engineers in India): HTTP 403 (2026-12-23). [AmbitionBox, SingleStore](https://www.ambitionbox.com/interviews/singlestore-interview-questions)

### Inferences
- MemSQL renamed itself SingleStore on 2020-10-27 (search summary of the encyclopedia entry), so any Mandarin post would sit under either name; neither name has one. [Wikipedia, SingleStore](https://en.wikipedia.org/wiki/SingleStore)

### Gaps
- AmbitionBox and Indeed, where India support candidates might post, could not be read.

## 2. New reports counted, by site and year

### Takeaway
8 to 10 new reports, all for engineering or customer success: LeetCode Discuss 4 (undated), Glassdoor Customer Success Manager 3 (2015 to 2018), Glassdoor engineering 1 (2021) plus 0 to 2 from 2025 that may repeat round one's 2025 engineering reports. 0 new support reports.

### Cited Findings
- LeetCode Discuss, software engineer, 4 posts (titles above); one summary says some are about two years old [candidate reports only] (search summaries, 2026-12-23).
- Glassdoor, 2025, software engineer: data structures questions and debugging a C code base built on threads; another 2025 summary: a talent partner screen, then a one-hour task to understand a C code base and add features using its functions, then a deep technical round on low-level topics (these two may be one review) [candidate reports only] (search summaries). [Glassdoor, SingleStore interviews](https://www.glassdoor.co.uk/Interview/SingleStore-Interview-Questions-E633058.htm)
- Glassdoor, November 2021, San Francisco, engineering: advice to focus on C and system calls (older source) [candidate reports only] (search summary). Same source.
- Glassdoor, Customer Success Manager, San Francisco, 2015 to 2018, 3 reviews (older sources, kept only for the customer-facing format) [candidate reports only] (search summaries). [RVW14080415](https://www.glassdoor.com/Interview/SingleStore-Interview-E633058-RVW14080415.htm), [RVW21243764](https://www.glassdoor.com/Interview/SingleStore-Interview-E633058-RVW21243764.htm), [RVW9812029](https://www.glassdoor.com/Interview/SingleStore-Interview-E633058-RVW9812029.htm)
- Glassdoor, Support Engineer, year not shown: a phone screen with the Prague support team, then onsite interviews, about two months [candidate reports only] (search summary). It may repeat a round-one report, so it is not counted. Not re-read: a page read earlier dated it to a 2018 Customer Support Engineer review. [Glassdoor, Support Engineer](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)

### Inferences
- LeetCode post numbers give a rough age: post 5234887 (another employer) was described as about 2.5 years old, so 6482969 and 6643412 are probably from 2025 and 8312878 later. These years are estimates from numbering, not dates read on the page. Not re-read: LeetCode's own data interface, used later because the pages refuse automated fetches, gave 6482969 2025-03-01, 6643412 2025-04-12, 8312878 2026-06-04 and 5932802 2024-10-18.

### Gaps
- Exact dates of the LeetCode posts (pages blocked).

## 3. Reported questions and follow-up depth

### Takeaway
The clearest pattern across roles: SingleStore drops the candidate into something unfamiliar and watches how they explore it. Engineers get an unknown code base on a remote machine and must add a feature; support candidates in 2019 and 2023 got live servers and unfamiliar scenarios (round one). One coding round asked for a solution and then an optimization. Hiring manager rounds go deep on whatever the posting lists as required.

### Cited Findings
- Unfamiliar code base (software engineer, LeetCode, dates not read): log into an unknown code base on an EC2 machine and add features; in another post, SSH into the code base of a command-line tool and build a feature it lacked; in a third, a C code base where the point was how well the candidate explored new code [candidate reports only] (search summaries).
- Follow-up depth: a data structures round on linking pointers in a binary tree, then an optimization follow-up; the candidate called the optimized solution hard [candidate reports only] (search summary).
- Hiring manager rounds went deep on Kubernetes or Go when the role listed them as prerequisites; one HR screen of about 30 minutes covered the current role and expectations [candidate reports only] (search summaries).
- One software engineer loop in full: HR screen, hiring manager, remote code base task, two data structures rounds, a managerial round with a VP of Engineering; about 1.5 months. One candidate found an interviewer somewhat rude; another found the rounds smooth [candidate reports only] (search summaries).
- Customer Success Manager (2015 to 2018, older): answer a customer email about a security concern with the product; knowledge of distributed computing and databases expected; bring a project plan or onboarding document as a work sample; a four-hour onsite with several interviewers [candidate reports only] (search summaries). Sources in section 2.
- Support (2023, restated by this round's summary): several variations of a situation meant to be unfamiliar, plus example tickets and scenarios [candidate reports only]. [Glassdoor, Support Engineer](https://www.glassdoor.ca/Interview/SingleStore-Support-Engineer-Interview-Questions-EI_IE633058.0,11_KO12,28.htm)

### Inferences
- For the support loop, practice exploring a strange Linux host out loud: find the logs, grep for the error, read the config, say what each step rules out. This joins the 2019 live-server report, the 2023 unfamiliar-scenario report and the 2025 engineering code base task [inferred from reports across roles].
- Expect at least one written answer to a customer (the 2023 sample tickets and the older CSM customer email).
- Expect the hiring manager to probe the posting's required items in depth: database internals, memory allocators, Linux host configuration and SQL behavior [inferred from JD and the engineering pattern].

### Gaps
- Any support follow-up chain from 2024 to 2026.

## 4. Open items from round one

### Takeaway
Open item: support reports from 2025 and 2026. None found in Glassdoor summaries (including India and Hyderabad), LeetCode Discuss, Blind or 1point3acres; AmbitionBox and Indeed were blocked and Reddit was not reachable. The newest support report stays 2023.

### Cited Findings
- SingleStore has posted support roles in India too, for example a Database Cloud Support Engineer, India; the Khosla Ventures copy of that posting says it no longer accepts applications (search summaries, 2026-12-23). [NodeFlair copy](https://nodeflair.com/jobs/singlestore-database-cloud-support-engineer-india-477560); [Khosla Ventures copy](https://jobs.khoslaventures.com/companies/singlestore-2-53e10681-19ff-410f-9b37-a2fc709a6354/jobs/75944190-database-cloud-support-engineer-india)

### Inferences
- India support candidates are the most likely source of a recent report, on sites that block automated reading. The owner could look at AmbitionBox or Glassdoor in a normal browser if they want one more data point.

### Gaps
- A 2024 to 2026 support report of any kind.

## 5. What changes the round-one notes

### Takeaway
No change to the support steps. Add the "unfamiliar environment" pattern from 2025 engineering loops as supporting evidence for a hands-on round, and record that Mandarin sources were searched with none found.

### Cited Findings
- Round one listed 1point3acres, Reddit, Blind and LeetCode Discuss as not searched (2026-12-23). [singlestore.md](singlestore.md)

### Inferences
- Card Sources line: round one's 13, plus LeetCode Discuss 4 (engineering, undated), Glassdoor engineering 1 to 3 (2021; 2025, may overlap) and CSM 3 (2015 to 2018), for about 21 to 23 in all; 1point3acres 0 (two searches, none found), Blind 0, Reddit 0 (not reachable), Indeed 0 (blocked).
- Support reports from 2025 or 2026 stay at 0, so evidence strength for the support loop stays Medium to Weak.

### Gaps
- None beyond those above.
