# Interview Intel: Vultr, Forward Deployed Engineer

**URL:** https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180
**Legitimacy:** High Confidence
**Report:** [100](../reports/100-vultr-2026-12-22.md)
**Tracker:** #100, score 3.5/5, status Applied (as of 2026-12-23); applied 2026-12-22
**Researched:** 2026-12-23
**Sources:** 18 Glassdoor interview reports (all read in full on 2026-12-23, posted 2017 to 2026, none for this title or for the Technical Program Manager title), 0 Blind posts (searched: one post names Vultr among failed final rounds, with no detail), 0 Reddit threads (not searched: blocked), 0 LeetCode Discuss posts (searched, none), 0 1point3acres or other Mandarin posts (searched, none), 0 other candidate reports, 5 employer pages, 5 news and other (18 candidate reports in all, 7 of them posted in 2025 or 2026; none for this title). Not searched: Reddit and Indeed (both blocked).
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: 18 short Glassdoor reports from other roles; the nearest are a 2026 Data Center Technician loop and 2021 and 2022 Linux administrator loops; everything else comes from the posting and the nearby Production Fleet postings.
**Process in one line:** no published process; 2025 and 2026 Vultr reports from other roles describe a recruiter or HR video screen, then the hiring manager, peers and a director or several managers, in 2 to 3 weeks; a 2026 Data Center Technician met three managers and was asked about GPUs, CPUs and cabling; 2021 Linux loops added a Linux skills test [candidate reports only].
**Study first:** [Support interviews, round by round](../../site/subject.html?id=rounds-support), [Find a hardware fault](../../site/subject.html?id=hw-diag), [Server hardware, drives and RAID](../../site/subject.html?id=hw)
**Biggest risk:** the job needs hands-on GPU server, BMC/IPMI and InfiniBand or RoCE skills you do not have yet, on fixed 24/7 shifts that include weekends and may include nights.

## The 15-minute version (More important)

- What the job is: despite the title, a 24/7 infrastructure shift job, not a software forward deployed job. A shift group gives Vultr's largest GPU customers an engineer "within 5 minutes, at any hour", watches GPU health, XID and ECC errors (GPU driver error codes and memory errors) and link flaps, and owns each issue to the end; the team's manager posting describes "three shift groups, each led by two Senior FDEs" (as of 2026-12-22 and 2026-12-23; [1] [2]). Prepare with the support round guide, not the forward deployed one.
- What decides it: the fault walks a peer round is likely to use: a GPU throws XID errors, a node's fabric link keeps dropping, one node in a training job is slow. Say what you check, in what order, what you may do alone (drain or cordon a node, reboot a single node, open an RMA, run an approved runbook) and what needs the account's reliability engineer (CRE) to agree (as of 2026-12-23; [2]) [inferred from JD].
- The reported content, all from other roles [candidate reports only]: a Data Center Technician (August 2026) had three interviews with different managers on GPU and CPU knowledge, cabling and many behavioral questions; a Software Engineer (January 2026) called the technical part "not leetcode" and listed one question, a conflict you had with another engineer; 2021 Linux administrator loops added a skills test on Linux commands (older) (read in full 2026-12-23; [11]). Your story bank still lists a coworker conflict story as needed (item 1), so write it now.
- The one exercise to practice: out loud, the first five minutes of "one node in my training job is slow", then the customer update you would post in their channel and the handoff note for the next shift [inferred from JD].
- Biggest gap and the answer: no hands-on GPU fleet, BMC/IPMI or InfiniBand work (report 100, section B; [12]). Say so, name what you are learning first (nvidia-smi and rocm-smi, DCGM health checks, XID codes), and lean on what the posting also asks for: Linux, Kubernetes node handling, Python or Bash, and "Clear written communication in real-time channels" (as of 2026-12-23; [2]).
- Pay and shifts: Vultr's Ashby feed showed $135,000 to $150,000 on 2026-12-23, while the tracker and report 100 say $135,000 to $160,000 (as of 2026-12-23 and 2026-12-22; [2] [12] [13]). Ask for the range at the recruiter screen and give a narrow range inside the current one ("The pay question, Virginia's pay law and market pay"). Shifts are five 8-hour days a week with weekends on a rotating pattern, as a day, evening or night shift, and this posting does not say which (as of 2026-12-23; [2]).
- Best "why us" fact: on 2026-09-30 HPE announced a $1.2 billion order from Vultr for AMD Helios racks, HPE's first Helios order, with CEO J.J. Kardwell quoted (as of 2026-09-30; [7]). The 50 MW Ohio cluster of AMD MI355X GPUs was announced on 2025-12-02 for early 2026 (as of 2025-12-02; [5] [6]); no 2026 source found says it is live, so ask rather than assume.
- Your other Vultr applications: the Technical Program Manager role (row 26, card [vultr-technical-program-manager-dc-architecture.md](vultr-technical-program-manager-dc-architecture.md)) is Applied; the Customer Reliability Engineer role (row 190) is held, because Vultr's form allows at most 2 applications in any 30 days (as of 2026-12-23; [13]). Have an answer ready if asked which role comes first.

## Interview steps, in order (More important)

Vultr prints no interview steps on its careers page or in the posting (read 2026-12-23; [3] [2]). The rows below combine reports from other Vultr roles; none is for this title [inferred].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or HR screen | Phone or video; 30 minutes in a 2025 report | Company recruiter | Background; for this job, shift fit and pay [inferred from JD] | [11] [candidate reports only] |
| 2 | Managers and peers | Video; three interviews with different managers (Data Center Technician, 2026) | Managers, peer engineers | GPU and CPU knowledge, cabling, behavioral questions | [11] [candidate reports only] |
| 3 | Hiring manager | Video | Hiring manager | Fit; a 2026 question on a conflict with another engineer | [11] [candidate reports only] |
| 4 | Director | Zoom or Google Meet (Trust and Safety, 2025) | A director | Not reported | [11] [candidate reports only] |
| - | Online test | Linux skills tests in two 2021 loops (older); none reported since | None | Linux commands | [11] [candidate reports only] |
| 5 | Background check | Only after an accepted offer | None | Not a test | [1] [2] employer pages |

Typical: 14 to 21 days in 2026 reports, and Glassdoor's average is 15 days; in 2023 recruiters missed scheduled screens, which two candidates called unprofessional (older) [candidate reports only] (read in full 2026-12-23; [11]). The team is new: the manager posting says "You will hire most of this team" (as of 2026-12-22; [2]), so the loop may move fast.

## What each round tests, and how to prepare (More important)

### Recruiter (More important)
- What they probe: not reported beyond the steps above.
- Likely: which shifts you can work, including overnight US hours for evening and night shifts; weekends on a rotation; why shift work; pay; which Vultr role you want first [inferred from JD] (as of 2026-12-23; [2]).
- Your angle: decide before the call which shifts you can work and say it plainly; ask which shift group the opening is in and for the pay range, then give a narrow range inside it (site topic `hire-pay`).

### Peer technical interview (More important)
- What they probe: GPU and CPU knowledge and cabling (Data Center Technician, 2026); a technical part that was not LeetCode-style (Software Engineer, 2026); command line basics and difficult customer situations (Systems Administrator, 2021, older) [candidate reports only] ([11]). The posting asks for 3+ years in infrastructure, support, SRE or systems administration in a cloud, HPC or data center setting; strong Linux troubleshooting; servers, BMC/IPMI (the out-of-band management chip and its protocol) and bare metal provisioning; NVIDIA HGX/DGX or AMD Instinct GPU servers, nvidia-smi or rocm-smi, and DCGM (NVIDIA's GPU health and diagnostics tool); TCP/IP, VLANs and BGP; InfiniBand/RDMA or RoCE (the fast networks between GPU servers); Python or Bash; Grafana or Prometheus; Slurm or Kubernetes is a plus (as of 2026-12-23; [2]).
- Likely: a customer says one node in their training job is slow, so walk through your first five minutes; nvidia-smi shows XID errors or DCGM flags ECC errors, so what do you check, and when do you drain the node and open an RMA; a node keeps dropping from the InfiniBand or RoCE fabric, so how do you tell a cable or port problem from a driver or firmware problem; the BMC shows a power or thermal fault, so what can you do from IPMI and what needs on-site staff; what can you do alone at 3 a.m. [inferred from JD].
- A likely follow-up chain for the XID question, not reported: which codes point to hardware and which to the application or driver; what you capture before a reboot; how you prove the fix held; what goes in the RMA ticket [inferred from JD].
- Your angle: work out loud with one change at a time, and write down what you saw before you touched anything. Bring Kubernetes node handling (cordon and drain) and your platform capacity work at Volvo Cars ([Capacity] in the story bank) as the base you build on.

### Hiring manager and director (More important)
- Reported: a conflict you had with another engineer (Software Engineer, January 2026); processes, experiences and metrics (Senior Talent Acquisition Specialist, May 2026, who met people leaders and the C-suite). Follow-ups: not reported [candidate reports only] ([11]).
- Likely: an issue you owned end to end, "rather than handing them to a queue"; a time you escalated "with clear, complete evidence"; writing the customer update for an outage you are still working on; handing an open issue to the next shift so nothing is lost [inferred from JD] (as of 2026-12-22; [1]).
- What the manager will be measured on: "response time, MTTR, proactive detection, and coverage metrics" (as of 2026-12-22; [2]). Use those words when you describe your own results.
- Your angle: the Volvo Cars support story ([Efficiency]: processing time cut 90%) for ownership, and a conflict story with a peer engineer: what you disagreed on, how you settled it with evidence, and what changed after [inferred from JD].

## Values and the behavioral round (More important)

- Vultr's careers page names three values: passion, collaboration and education, and calls Vultr remote-first (archived copy of 2026-11-19, read 2026-12-23; [3]).
- The posting wants "strong technical fundamentals, clear communication" and people who own issues "rather than handing them to a queue" (as of 2026-12-22; [1]).
- No behavioral rubric is published; reported behavioral questions are the conflict question above, tell me about yourself, and why you left your last job ([11]).

Stories to have ready:
- Passion, a problem chased to the root: the lost rows in the Proptimal extraction pipeline ([Data Accuracy]: 40 rows to all 301).
- Collaboration: a joint fix or a clean handoff with another team, from your support work at Volvo Cars ([Efficiency]).
- Education: a runbook or guide you wrote so others could act, such as guiding contributors on the Aden/Hive project ([Community]).
- Conflict with another engineer: still to be written (story bank, "Stories still needed", item 1).
- Running something in production: the cancer-detection model on AWS ([Deployment]).

## Company facts (Less important; the first three bullets More important)

- The team: Production Fleet, in Engineering, had 6 of Vultr's 73 listed jobs on 2026-12-23. The manager posting ($165,000 to $200,000) describes five 8-hour shifts with rotating days off, weekends, holidays and a float engineer on each shift; shift leads act as incident commanders off-hours; written and live handoffs between shifts and with each account's CREs; growth to Senior FDE or CRE. Nearby postings: Senior FDE ($150,000 to $165,000); CRE ($135,000 to $150,000, one of three engineers in a "reliability pod" for one strategic customer, four 10-hour days including weekends); Senior CRE ($150,000 to $165,000) (as of 2026-12-22 and 2026-12-23; [2]). You would back up 2 or 3 strategic accounts and work from each account's current-state page (as of 2026-12-23; [2]).
- The fleet: Vultr's blog announced "a new 50 MW deployment at 5C's Springfield, Ohio campus" with more than 24,000 AMD Instinct MI355X GPUs, and called MI450 GPUs and the Helios rack "on the horizon" (as of 2025-12-02; [5]). Reuters reported more than $1 billion of spending, a forecast to go online by early 2026, no clients yet, and Kardwell saying "We expect the cluster to be sold before it goes live" (as of 2025-12-02; [6]). HPE's Helios racks hold 72 AMD Instinct MI455X GPUs each, with ROCm software, Ethernet scale-up switch trays and direct liquid cooling; no rack count or schedule was given (as of 2026-09-30; [7]). The same HPE page lists a related release on Vultr choosing HPE and NVIDIA systems; search summaries call it a June 2026 GB300 NVL72 choice, not confirmed from the release itself ([7]).
- The company: founded in 2014 by David Aninowsky and based in West Palm Beach, Florida (secondary source; [10]); self-funded for over a decade; 33 cloud data center locations and "hundreds of thousands of active customers across 185 countries"; it calls itself "the world's largest privately-held cloud infrastructure company", a company claim (as of 2026-12-23; [2]).
- Money: an equity round at a $3.5 billion valuation in December 2024, reported at $333 million and led by LuminArx and AMD Ventures (as of 2026-12-23; [2] [8]); $329 million of credit in June 2025 (as of 2025-06-23; [9]). Neither news page could be re-read on 2026-12-23.
- December 2026 blog posts: a Vultr app for Slack that gives access to Vultr Support, IAM upgrades with an Okta listing, and support for the U.S. SI Exports Program (December 9); VX1 CPU-optimized instances and new storage options (December 10); a sovereign cloud report (December 17) (read 2026-12-23; [4]). The Slack app fits this job's "sit in their channels" model.
- Hiring: data center technician and site manager roles in nine US states, including Springfield (OH) and Wise (VA) (as of 2026-12-23; [2]). No 2025 or 2026 news on layoffs or leadership changes was found.
- Benefits: 100% company-paid medical, dental and vision premiums; a 401(k) match of 100% up to 4% with immediate vesting; $2,500 a year for development; a paid month of sabbatical every 5 years (as of 2026-12-22; [14]).

## Five questions to ask (More important)

1. "Which shift is this opening, day, evening or night, and what hours in Eastern time? How often does the weekend rotation come around?" ([2])
2. "How many strategic accounts does one shift cover, and what does a quiet shift look like?" ([2])
3. "Beyond drain, cordon, single-node reboot, RMA and approved runbooks, where is the line that needs the CRE's agreement, and how is it written down?" ([2])
4. "Which platforms and fabrics are most common in the fleet now, NVIDIA HGX or AMD Instinct, InfiniBand or RoCE? What does onboarding look like for someone strong on Linux and Kubernetes but new to GPU fleet operations?" ([2] [5] [7])
5. "The manager posting names response time, MTTR and proactive detection. Which matters most for an FDE in the first six months, and what is the path to Senior FDE or CRE?" ([2])

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support). The title maps to the forward deployed sheet, but this job is 24/7 infrastructure support, so use the support sheet, and read [Data center technician](../../site/prepare.html?job=dc-tech) for the hardware.

- More important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`: the closest round guide.
- More important: [Find a hardware fault](../../site/subject.html?id=hw-diag) `hw-diag` and [Server hardware, drives and RAID](../../site/subject.html?id=hw) `hw`: GPU node faults, RMAs, BMC and IPMI, ECC memory.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: troubleshoot "quickly and methodically"; link flaps and slow nodes.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s` and [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: cordon and drain, and a GPU job that stays Pending.
- More important: [Linux in short](../../site/subject.html?id=linux-short) `linux-short`, [CPU, memory and load](../../site/subject.html?id=load) `load`, [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`, [Networking on a Linux server](../../site/subject.html?id=linux-net) `linux-net`: "Strong Linux troubleshooting".
- More important: [Networking in short](../../site/subject.html?id=net-short) `net-short`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [Layers, IP addresses and subnet math](../../site/subject.html?id=ip) `ip`, [Network commands](../../site/subject.html?id=net-tools) `net-tools`, [Connected networks: peering, VPN, Direct Connect](../../site/subject.html?id=hybrid) `hybrid` (the site's only BGP and VLAN material).
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`, [After the incident](../../site/subject.html?id=postmortem) `postmortem`, [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: incident bridges, the 5-minute response and shift handoffs.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`, [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`, [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: Grafana and Prometheus, runbook scripts, and how to answer GPU questions past your depth.
- More important: [Cloud, data centers and chips](../../site/subject.html?id=ind-dc) `ind-dc`: the guide's Vultr line (strategic customers run thousands of GPUs, so a failing GPU node must be caught within minutes), why Vultr is a neocloud and not a hyperscaler, and GPU allocation, for "What do you know about our industry?" (added to the site 2026-12-23).
- Less important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`, [Angry customers, and saying no](../../site/subject.html?id=angry) `angry`, [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`, [Data center and colocation basics](../../site/subject.html?id=dc-basics) `dc-basics`, [Safety, racks and cabling](../../site/subject.html?id=hw-safety) `hw-safety` (working with on-site staff), [Find risks before they hurt](../../site/subject.html?id=ready) `ready` (proactive detection).
- Less important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Walk me through your project](../../site/subject.html?id=project) `project`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Your questions to them](../../site/subject.html?id=questions) `questions`, [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`, [Pay, references and the offer](../../site/subject.html?id=offer) `offer`, [Forward deployed interviews, round by round](../../site/subject.html?id=rounds-fde) `rounds-fde` (only for the title; its software loops do not fit this job).
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: two 2021 Vultr Linux loops had a skills test on commands (older); none since ([11]).
- Can skip: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`. Evidence: a January 2026 Vultr Software Engineer said the technical part was not LeetCode-style, and no Vultr report since 2021 names an algorithm round [candidate reports only] ([11]); the posting asks for Python or Bash scripting, not algorithms ([2]). Keep `scripts`.
- Not on the list: cloud design, AI agents and RAG, SQL and BI topics. They are outside the posting; there are no reports either way.

Missing from the site:
- GPU server operations: nvidia-smi and rocm-smi output, DCGM health checks, XID error codes, GPU ECC errors, NVLink and PCIe faults, drivers and firmware. The core of the job.
- GPU fabrics: InfiniBand, RDMA and RoCE, link flaps and how to find the bad cable, port or driver.
- Slurm basics: drain a node and read a job's state.
- Bare metal provisioning: PXE boot, BMC and Redfish workflows.
- GPU platforms: NVIDIA HGX/DGX versus AMD Instinct, and ROCm next to CUDA.
- The RMA flow with a hardware vendor.

Where the site and the record differ: the site's forward deployed guide is built on software FDE loops with coding and vague-problem cases ([15]), which do not fit this job. The pay in report 100, the JD file and tracker row 100 ($135,000 to $160,000) is out of date; the feed showed $135,000 to $150,000 on 2026-12-23 ([2] [12] [13] [14]). The repo's industry note gives one-line definitions of XID errors, ECC errors and link flaps, not checked against NVIDIA documentation ([16]).

## Gaps and how to answer them (Less important)

- GPU servers, DCGM and XID codes: not done yet (report 100, section B; [12]). Answer: "I have not run a GPU fleet. Here is how I would read an XID error, what I would capture, and when I would drain and RMA." Then show the method.
- BMC/IPMI and bare metal: partial ([12]). Answer with the server work you have done and the IPMI commands you have practiced.
- VLANs, BGP and InfiniBand: missing ([12]). Learn what each does and how a fault shows up, enough to escalate "with clear, complete evidence" to the network engineers on duty ([2]).
- Shifts: confirm the shift and its Eastern-time hours before the hiring manager round ([2]).

## Sources (Can skip)

1. Forward Deployed Engineer, Vultr on Ashby, published 2026-12-22, read 2026-12-22, https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180 (employer page)
2. Vultr job board feed with pay (this posting's text and pay on 2026-12-23, the Production Fleet manager, Senior FDE, CRE and Senior CRE postings, company text, 73 listed jobs), Ashby posting API, downloaded 2026-12-23, https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true (employer page)
3. Careers, Vultr, read in a browser 2026-12-23 for the repo note research_notes/Program and behavioral prep check/employer-hiring-facts.md (confidence medium), https://www.vultr.com/company/careers/; values and remote-first line re-read 2026-12-23 in the archived copy of 2026-11-19, https://web.archive.org/web/20261119081137/https://www.vultr.com/company/careers/ (employer page)
4. Vultr blog, December 2026 posts, accessed 2026-12-23, https://blogs.vultr.com/ (employer page)
5. Vultr and AMD AI supercluster in Ohio, Vultr blog, 2025-12-02, https://blogs.vultr.com/vultr-amd-ai-supercluster (employer page)
6. Vultr to invest $1 billion in Ohio AI cluster using AMD chips, Reuters via The Star, 2025-12-02, https://www.thestar.com.my/tech/tech-news/2025/12/03/vultr-to-invest-1-billion-in-ohio-ai-cluster-using-amd-chips (news)
7. HPE secures its first AMD Helios order in $1.2 billion deal with Vultr, HPE press release, 2026-09-30, read in a browser 2026-12-23, https://www.hpe.com/us/en/newsroom/press-release/2026/09/hpe-secures-its-first-amd-helios-order-in-12-billion-deal-with-vultr.html (news and other: a partner's release)
8. Vultr completes $333M financing with LuminArx and AMD Ventures, values company at $3.5bn, Data Center Dynamics, 2024-12, cited in report 026 and not re-read (HTTP 403 on 2026-12-23), https://www.datacenterdynamics.com/en/news/vultr-completes-333m-financing-with-luminarx-and-amd-ventures-values-company-at-35bn (news)
9. Vultr secures $329 million in credit financing, Business Wire, 2025-06-23, cited in report 026 and not re-read (HTTP 403 on 2026-12-23), https://www.businesswire.com/news/home/20250623608954/en/Vultr-Secures-329-Million-in-Credit-Financing-to-Expand-Global-AI-Infrastructure-and-Cloud-Computing-Platform/ (news)
10. Vultr, Wikipedia, read for the repo's industry note on 2026-12-23 (secondary, citing Reuters, Bloomberg, CNBC, the WSJ and Techzine), https://en.wikipedia.org/wiki/Vultr (other)
11. Vultr interview questions, Glassdoor, all 18 reports read in full 2026-12-23 from the list pages (page updated 2026-08-11; average 15 days; 44.4% positive), https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm, including RVW103228244 (Software Engineer, interviewed January 2026), RVW105138959 (Data Center Technician, Eagan, August 2026), RVW104375823 (Senior Talent Acquisition Specialist, May 2026), RVW100597189 (Trust and Safety Investigator, 2025, four video interviews), RVW95281049 (2025, a 30-minute HR screen), RVW81539045 (Software Engineer, 2023, a missed phone screen), RVW71090753 (Systems Administrator, 2021), RVW47048497 (Junior Linux Administrator, 2021, a Linux skills test) and RVW53929495 (DevOps Engineer, 2021, a Linux and development test) (candidate reports)
12. Repository file: career-data/reports/100-vultr-2026-12-22.md, evaluation report, 2026-12-22
13. Repository file: career-data/data/applications.md, rows 26, 100 and 190, read 2026-12-23
14. Repository file: career-data/jds/100-2026-12-22_vultr_forward-deployed-engineer.md, the posting text with pay and benefits, saved 2026-12-22
15. Repository file: site/data/interview/se-topics-2.js, the forward deployed topics, read 2026-12-23
16. Repository file: research_notes/Industry knowledge for interviews/cloud-datacenter.md, GPU cloud operations and metric definitions, read 2026-12-23
