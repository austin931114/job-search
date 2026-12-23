# Verisign, Site Reliability Engineer, AI Platform (tracker #39): follow-up research (round 2)

Researched 2026-12-23. Read next to [verisign.md](verisign.md) (round one).

Access limits this round, for every employer: Reddit could not be read at all (the search tool refuses reddit.com as a domain, the fetch tool cannot fetch it, and the built-in browser refused it). Glassdoor refused fetches (HTTP 403) and showed a sign-in wall in the browser, so Glassdoor facts are search-result summaries, not opened pages. Verisign used 7 of the shared 60 searches, plus one shared LeetCode search.

## 1. Sources searched this round

### Takeaway
Still no SRE, DevOps, platform or operations interview report anywhere that could be read. Mandarin sources, Indeed and LeetCode Discuss have nothing; Reddit could not be read. Glassdoor summaries add a few older software and intern reports. Verisign's live job list now shows a second SRE Kubernetes posting, in Switzerland.

### Cited Findings
- 1point3acres: searched "Verisign 面经" and "Verisign 面试 一亩三分地"; none found; results were Verisign Labs pages, encyclopedia entries and Glassdoor (2026-12-23).
- Glassdoor: 3 searches (site reliability engineer; systems engineer Reston; DevOps, Kubernetes and Linux); no SRE or operations report; summaries surfaced older software and intern reports (search summaries, 2026-12-23). [Glassdoor, Verisign Reston interviews](https://www.glassdoor.sg/Interview/Verisign-Reston-Interview-Questions-EI_IE7492.0,8_IL.9,15_IC1130404.htm)
- Reddit: one search found no Reddit thread; Reddit itself was not reachable (2026-12-23).
- Indeed: one search returned no Indeed page; round one got HTTP 403 (2026-12-23).
- LeetCode Discuss: one domain-limited search covering five employers; none for Verisign (2026-12-23).
- Blind: not re-searched; round one found 2 threads from 2021.
- Employer pages: Verisign's live Greenhouse job list with full text, 19 jobs (2026-12-23). [Greenhouse board API](https://boards-api.greenhouse.io/v1/boards/verisign/jobs?content=true)

### Inferences
- For SRE and platform roles at Verisign there is no public interview record; the round-by-round guide must keep leaning on the postings.

### Gaps
- Reddit (r/sysadmin, r/devops, r/nova) and full Glassdoor text.

## 2. New reports counted, by site and year

### Takeaway
4 to 5 new reports, all software or intern roles, none for SRE. Round one's total of 20 becomes about 24 or 25. (Corrected by the card review, 2026-12-23: two of them are 2025 and 2026 intern reports, and the full Glassdoor list holds 93 reports; see the card's Sources line below.)

### Cited Findings
All five come from Glassdoor search summaries (2026-12-23). Their result sets listed Verisign review pages such as [RVW12785632](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW12785632.htm), [RVW16301531](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW16301531.htm), [RVW7618115](https://www.glassdoor.co.uk/Interview/Verisign-Interview-E7492-RVW7618115.htm) and [RVW23606117](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW23606117.htm); which page holds which report is not confirmed.
- Intern, 2017 (older source): a phone screen, then a technical interview on project architecture, AJAX requests, JavaScript and HTML5 [candidate reports only].
- Intern, 2017 or 2018 (summaries disagree; older source): system design questions, basic Python questions and the resume [candidate reports only]. It may be the same review as the line above.
- Software, Pittsburgh, 2015 (older source): when would you use a HashSet over an ArrayList [candidate reports only].
- Software, undated: a phone interview with a senior engineer, then a coding interview, then a technical and attitude interview, then a motivation interview with the hiring manager [candidate reports only].
- Software, undated: React's useState and useEffect hooks, and how to delete from a linked list [candidate reports only].
- Not counted, because they likely repeat round-one reports: May 2024 Reston (easy coding plus resume review, then a harder round), July 2024 Herndon (walk through a past project), a 2025 Herndon talk with an engineer then "a low-key coding problem", a 2018 intern (phone screens with the team manager and then a mentor), and the 2014 senior review that drilled into the candidate's most complex system.

### Inferences
- None of the new reports changes the picture: experienced-hire loops are 3 to 5 conversations, coding is light, and the deep questions come from the candidate's own past systems.

### Gaps
- Exact page for each summary; dates for the undated ones.

## 3. Reported questions and follow-up depth

### Takeaway
Round one's two follow-up chains still stand: DNS basics pushed into zone transfers, DNSSEC, key rotation and caching; and a drill into the architecture of the candidate's most complex system. This round adds only older software questions.

### Cited Findings
- Older reports list explaining how a DNS resolver works, a simple whiteboard algorithm, Java collections (HashSet against ArrayList), StringBuffer against StringBuilder, printing the diagonals of an array and detecting a palindrome [candidate reports only] (search summary, 2026-12-23). [Glassdoor, Software Developer](https://www.glassdoor.com/Interview/Verisign-Software-Developer-Interview-Questions-EI_IE7492.0,8_KO9,27.htm)
- A 2014 senior-level review: interviewers asked problem-solving questions, then drilled into the architecture of the most complex system the candidate had built [candidate reports only] (older source; already in round one).
- One Reston software report says the process "depends from department to department" [candidate reports only] (search summary, 2026-12-23).

### Inferences
- The "most complex system" drill is the one to rehearse for SRE: pick the AI platform or pipeline work you know best and be ready for "why this design", "what broke", "how did you know", and "what would you change" [inferred from the 2014 report and the JD].
- "Depends from department to department" supports asking the recruiter for this team's exact rounds.

### Gaps
- Any SRE or platform question.

## 4. Open items from round one

### Takeaway
Open item: any SRE or operations interview report. None found. The live postings add one fact: Verisign's Kubernetes platform team is hiring in Reston and in Villars-sur-Glâne, Switzerland, and both SRE Kubernetes postings carry a 24x7 rotation. This AI Platform posting still has no rotation wording.

### Cited Findings
- Live list: 19 Verisign jobs. Site Reliability Engineer - Kubernetes appears twice: Reston (8215249003, updated 2026-12-09) and Villars-sur-Glâne, Switzerland (8235764003, updated 2026-12-16). Both say "Own platform incident response as a primary on-call engineer" and "Participate in a 24x7 on call rotation for tier 2/3 support" (read 2026-12-23). [Greenhouse, job 8235764003](https://job-boards.greenhouse.io/verisign/jobs/8235764003); [Greenhouse, job 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003)
- This job (8010830003, updated 2026-11-30) asks the engineer to assist with "monitoring, alert response, problem isolation, and resolution" alongside other teams, with no on-call or rotation wording (read 2026-12-23). [Greenhouse, job 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Older ops postings that came up in search, such as Production Operations Engineer (Linux) (7692642003), Systems Engineer - Kubernetes Platform (7589683003), Platform Engineer III (7453657003) and Site Reliability Engineer - Big Data (6551729003), are not in the live list (2026-12-23). Search summaries of them mention Kubernetes operators, infrastructure and configuration as code, Prometheus, Grafana and Splunk, a mostly Kanban workflow, and Jenkins, Ansible, Artifactory and Terraform (search summaries; postings closed). [Platform SRE on Built In](https://builtin.com/job/platform-sre/7057768)

### Inferences
- A Switzerland twin of the Reston SRE posting suggests the platform team works across both sites, which could mean follow-the-sun cover and lighter nights for Reston. That is a guess; ask.
- The closed ops postings show the house toolset (Ansible, Jenkins, Terraform, Prometheus, Grafana, Splunk). Being able to talk through each one is a cheap way to cover the technical rounds [inferred from postings].

### Gaps
- Whether the AI Platform SRE joins the Kubernetes team's 24x7 rotation.

## 5. What changes the round-one notes

### Takeaway
No change to the steps or questions. Add the Switzerland SRE Kubernetes posting, note that the older ops postings are closed, and add 4 to 5 older reports to the count.

### Cited Findings
- Round one cited only the Reston SRE Kubernetes and network management postings for on-call (2026-12-23). [verisign.md](verisign.md)

### Inferences
- Card Sources line (corrected by the card review, 2026-12-23): Glassdoor 93 (all read in full from the list pages, posted 2010 to 2026; 10 posted in 2025 or 2026, none SRE), Blind 2 (2021), Taro 0 (its page copies Glassdoor review RVW8038610), 1point3acres 0 (two searches, none found), LeetCode Discuss 0, Indeed 0, Reddit 0 (not reachable). The "undated" software report with a coding interview, then technical and attitude rounds, is the 2015 Switzerland report; the React hooks and linked list items are 2025 and 2026 intern reports (RVW99154655, RVW102074744).
- The on-call question for the recruiter can now cite both Kubernetes postings: "Both SRE Kubernetes postings, in Reston and Switzerland, name a 24x7 tier 2/3 rotation. Will this role join it?"

### Gaps
- None beyond those above.
