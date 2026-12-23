# Vultr, Forward Deployed Engineer: research notes for the interview card

- **Tracker:** #100, score 3.5/5, status Applied (applied 2026-12-22, per `career-data/data/applications.md` row 100; for the pay answer on the form, check the tracker note).
- **Report:** `career-data/reports/100-vultr-2026-12-22.md`. **Legitimacy:** High Confidence (report 100, section G: Vultr's own Ashby board, posted pay).
- **Posting:** https://jobs.ashbyhq.com/Vultr/69e91180-0af9-42ad-91a1-cbb401a30180 (Engineering department, Production Fleet team, "Remote - United States", published 2026-12-22). JD file: `career-data/jds/100-2026-12-22_vultr_forward-deployed-engineer.md`.
- **Pay changed:** the posting read "$135,000 - $160,000" on 2026-12-22 (JD file, report 100, tracker). Vultr's public Ashby feed downloaded on 2026-12-23 shows $135,000 to $150,000 for the same job ID ([Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)); re-read 2026-12-23 by the card review, still $135,000 to $150,000. The tracker row still shows the old top of $160,000.
- **Other Vultr applications:** #26 (Technical Program Manager, Data Center Architecture) is Applied; #190 (Customer Reliability Engineer, same Production Fleet team) is Evaluated with the tracker note "3rd Vultr app (owner OK over cap)". The same recruiters may see all of them.
- **Card file:** `career-data/interview-prep/vultr-forward-deployed-engineer.md`. Shares company facts with `vultr-tpm.md` in this folder. **Researched:** 2026-12-23.
- **Research limits:** the session's shared web search budget ran out before any Vultr search, so there is no new candidate report here; the one Vultr report comes from an earlier repo note. vultr.com/news, Data Center Dynamics and Business Wire all returned HTTP 403. 1point3acres was not searched. See Coverage.

Suggested card lines:
- **Process in one line:** no published process; the one Vultr report on record (January 2026, role not named) had a recruiter, a peer, the hiring manager and a director, all by video, no puzzles, about 2 weeks.
- **Study first:** `rounds-support`, `hw-diag`, `hw`, then `k8s` and `incident`.
- **Biggest risk:** the job needs hands-on GPU server, BMC/IPMI and InfiniBand or RoCE skills the candidate does not have, on fixed shifts that include weekends and may include nights.
- **Audiences covered:** recruiter-screen, hiring-manager, peer-tech.
- **Sources:** 1 Glassdoor review (January 2026, role not named, a snippet via a repo note), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 4 employer pages, 3 news (1 candidate report in all, 1 of them from 2025 or 2026). Not searched: Blind, Reddit, LeetCode Discuss, Indeed and 1point3acres, because the search budget ran out.
- **Evidence strength:** Weak: one candidate report that does not name its role; everything else comes from the posting and nearby Vultr postings.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Vultr prints no interview steps. The only candidate report found (January 2026, role not named) describes four video interviews: recruiter, a peer, the hiring manager and a director, with a technical part that had no puzzles, over about 2 weeks. Intel is sparse.

### Cited Findings
- Vultr's careers page publishes values but no stages (read in a browser on 2026-12-23 for `research_notes/Program and behavioral prep check/employer-hiring-facts.md`, line 256; [Vultr careers](https://www.vultr.com/company/careers/)).
- January 2026: a recruiter, a peer, the hiring manager and a director, all by video; the technical part had no puzzles; 2 weeks. The report does not name the role [candidate reports only] (Glassdoor snippet; [Glassdoor, Vultr interviews](https://www.glassdoor.ca/Interview/Vultr-Interview-Questions-E1426275.htm); via `research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md`, line 53).
- The posting describes no steps. It says a background check happens only after an accepted offer (as of 2026-12-22; JD file).

### Inferences
- Expect a recruiter screen (shift fit, pay, location), a peer technical interview on Linux, GPU and network troubleshooting, the hiring manager, and a director. Because the team is being built fast (section 4), the loop may move quickly.
- The peer round is the one to prepare for most: it is where hands-on gaps show.

### Gaps
- Whether a hands-on lab, a written troubleshooting exercise or an online test is used: no reports either way.
- The interviewers' roles for this team: not found.

## 2. What each round tests

### Takeaway
No source describes this team's rounds. The posting and the nearby Production Fleet postings show what will be judged: fast, methodical troubleshooting of GPU, bare metal and network faults; clear writing in customer channels; clean handoffs; and comfort with shift work.

### Cited Findings
- What the job asks for: 3+ years in infrastructure engineering, technical support, SRE or systems administration in a cloud, HPC or data center environment; direct customer support, ideally enterprise or AI/ML; strong Linux troubleshooting; servers, BMC/IPMI and bare metal provisioning; hands-on GPU servers (NVIDIA HGX/DGX or AMD Instinct) with drivers, nvidia-smi or rocm-smi, and DCGM; TCP/IP, VLANs and BGP; familiarity with InfiniBand/RDMA or RoCE; Python or Bash; Grafana, Prometheus or similar; "Clear written communication in real-time channels"; willingness to work fixed 5-day, 8-hour shifts that include weekends and, for evening and night shifts, overnight US hours; Slurm or Kubernetes for AI workloads is a plus (as of 2026-12-23; [Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true), same text as the JD file).
- Duties: respond within 5 minutes in customer channels and queues; watch dashboards and alerts (GPU health, XID and ECC errors, link flaps, node availability) and tell customers about issues and fixes; own issues end to end; troubleshoot NVIDIA and AMD GPUs, bare metal, storage and networking with the on-duty network and storage engineers, "escalating with clear, complete evidence"; work from each account's current-state page and hand off cleanly; back up 2 or 3 strategic accounts; coordinate with on-site data center staff; on your own, drain or cordon a node, reboot a single node, open an RMA or run an approved runbook, while wider changes need the account CRE's agreement; join incident bridges and root-cause reports; write runbooks, scripts and automation; log customer pain points for the account team (as of 2026-12-23; same source).
- The team's manager posting reports on "response time, MTTR, proactive detection, and coverage metrics" (as of 2026-12-22; same feed, Manager, Forward Deployed Engineering Operations).

### Inferences
- A peer round will likely walk a fault: a GPU drops off the bus or throws XID errors, or a node's fabric link flaps, and you say what you check, in what order, what you may do alone, and what you write to the customer.

### Gaps
- No question-level report for any Vultr engineering role.

## 3. Reported questions and follow-up depth

### Takeaway
No questions from a Vultr interview are on record. The only reported fact about content is "no puzzles". Everything below is derived from the posting and labeled.

### Cited Findings
- Technical part with no puzzles (January 2026, role not named) [candidate reports only] (section 1). Follow-ups: not reported.
- Likely questions from the posting [inferred from JD]:
  - A customer says one node in their training job is slow. Walk us through your first five minutes.
  - nvidia-smi shows a GPU with XID errors, or DCGM flags ECC errors. What do you check, and when do you drain the node and open an RMA?
  - A node keeps dropping from the InfiniBand or RoCE fabric. How do you tell a cable or port problem from a driver or firmware problem?
  - The BMC shows a power or thermal fault. What do you do from IPMI, and what needs on-site staff?
  - What can you do on your own at 3 a.m., and what waits for the account's CRE?
  - Write the customer update for an outage you are still working on.
  - How do you hand off an open issue to the next shift so nothing is lost?
  - Tell us about an issue you owned end to end, and about a time you escalated with evidence.
- Likely follow-up chain for the XID question [inferred from JD, not reported]: which XID codes point to hardware and which to the application or driver; what you capture before a reboot; how you prove the fix held; what goes in the RMA ticket.

### Inferences
- Prepare one real story of owning a production issue to the end (report 100, section F says the same), then practice the GPU and fabric walks above aloud.

### Gaps
- Follow-up depth: no reports either way.

## 4. The team: Production Fleet and the 24/7 FDE group

### Takeaway
Despite the title, this is not a software FDE job. It is a 24/7 shift group that gives Vultr's largest GPU customers an engineer in their channel within 5 minutes, covering for each account's dedicated reliability engineers when they are off. The team is new and growing: on 2026-12-22 Vultr also posted its manager, who "will hire most of this team".

### Cited Findings
- The role: give Vultr's largest AI infrastructure customers an empowered engineer "within 5 minutes, at any hour". Those customers "run thousands of GPUs on Vultr". As part of a 24/7 shift group, the FDE sits in their channels, watches their infrastructure health, reaches out when something looks wrong, works issues through to resolution, and picks up from each account's dedicated reliability engineers when they are off. Schedule: fixed 5 × 8-hour shifts with weekends on a rotating pattern, as a day, evening or night shift, "hours stated per posting"; this posting states no shift (as of 2026-12-23; [Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- Team shape, from the manager's posting: a 24/7 team of Forward Deployed Engineers in "three shift groups, each led by two Senior FDEs"; fixed 5 × 8 shifts with rotating days off, weekends, holidays and a float engineer on each shift; shift leads act as incident commanders off-hours; written and live handoffs between shifts and with each account's CREs; growth paths to Senior FDE and Customer Reliability Engineer; "You will hire most of this team" (as of 2026-12-22; Manager, Forward Deployed Engineering Operations, $165,000 to $200,000, same feed).
- Nearby Production Fleet postings (all 2026-12-22 or 2026-12-23, same feed): Senior FDE, $150,000 to $165,000, incident commander for strategic accounts outside customer business hours; Customer Reliability Engineer, $135,000 to $150,000, one of three engineers in a "reliability pod" for one strategic customer that runs thousands of GPUs, 4 × 10-hour days including weekends, aligned to the customer's time zone, handing off to the 24/7 FDE team at the end of the day; Senior CRE, $150,000 to $165,000, Monday to Friday, leads the pod and runs the daily account standup with the network and storage engineers, the product manager and the 24/7 FDE shift lead.
- The Production Fleet team had 6 of Vultr's 73 listed jobs on 2026-12-23 (same feed).

### Inferences
- Interviewers will care as much about handoffs, written updates and calm under pressure at night as about deep GPU knowledge. The candidate's support and platform background fits that half.
- Growth path: FDE to Senior FDE or CRE.

### Gaps
- Which shift (day, evening or night) this opening fills, and its hours: not stated.
- How many strategic accounts the group covers: not stated.

## 5. Values and the behavioral round

### Takeaway
Vultr's careers page names three values: passion, collaboration and education. No behavioral rubric is published.

### Cited Findings
- Values of passion, collaboration and education; a remote-first company; no stages (read in a browser on 2026-12-23; `research_notes/Program and behavioral prep check/employer-hiring-facts.md`, line 256, which rates its confidence medium; [Vultr careers](https://www.vultr.com/company/careers/)).
- The posting's own bar: "strong technical fundamentals, clear communication" and owning issues "rather than handing them to a queue" (as of 2026-12-23; posting).

### Inferences
- One story per value: passion (a problem you chased to the root), collaboration (a clean handoff or a joint fix with another team), education (a runbook or guide you wrote so others could act).

### Gaps
- No behavioral questions reported.

## 6. Company facts, news 2025 to 2026

### Takeaway
Vultr is a privately held cloud and GPU infrastructure provider founded by David Aninowsky. It raised equity at a $3.5 billion valuation in December 2024, took about $329 million of credit in June 2025, announced a large AMD GPU cluster in Ohio in December 2025, and in late 2026 was hiring across many US data center sites.

### Cited Findings
- From Vultr's postings: 33 cloud data center locations; "hundreds of thousands of active customers across 185 countries"; Cloud Compute, Cloud GPU, Bare Metal and Cloud Storage; "In December 2024 Vultr announced an equity financing at a $3.5 billion valuation."; founded by David Aninowsky and self-funded for over a decade; it calls itself "the world's largest privately-held cloud infrastructure company" (a company claim) (as of 2026-12-23; [Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- Funding: the December 2024 round was reported at $333 million, led by LuminArx and AMD Ventures; a $329 million credit financing followed in June 2025, to expand its global AI infrastructure and cloud platform per the Business Wire headline (via report 026, citing [DCD](https://www.datacenterdynamics.com/en/news/vultr-completes-333m-financing-with-luminarx-and-amd-ventures-values-company-at-35bn) and [Business Wire](https://www.businesswire.com/news/home/20250623608954/en/Vultr-Secures-329-Million-in-Credit-Financing-to-Expand-Global-AI-Infrastructure-and-Cloud-Computing-Platform/); both returned 403 on 2026-12-23, not re-read). Report 026 also mentions a 33rd region in Milan in 2026, without a link.
- From a secondary source read on 2026-12-23 by the repo's industry note (`research_notes/Industry knowledge for interviews/cloud-datacenter.md`, lines 134, 135, 728 and 863 to 869; [Wikipedia, Vultr](https://en.wikipedia.org/wiki/Vultr), citing Reuters, Bloomberg, CNBC, the WSJ and Techzine): founded in 2014, based in West Palm Beach, Florida; the June 2025 credit came from Bank of America, Citi and Goldman Sachs; on December 2, 2025 Vultr said it plans to spend more than $1 billion on a 50 MW cluster of AMD chips in Ohio; and an order of AMD "Helios" racks from HPE was reported at $1.2 billion (Techzine, dated October 1, 2026). Not re-read for this note.
- Vultr's blog, December 2026: a Vultr app for Slack that gives access to Vultr Support (Dec 9); Vultr IAM upgrades and a listing in the Okta Integration Network (Dec 9); support for a US AI exports program through AMD and NVIDIA technology consortia (Dec 9); VX1 CPU-optimized instances and new Block Storage and File System options (Dec 10); a sovereign cloud report and Gartner's infrastructure conference (Dec 17) (read 2026-12-23; [Vultr blog](https://blogs.vultr.com/)).
- Hiring: 73 listed jobs on 2026-12-23, including data center technician and site manager roles in Springfield (OH), Lithia Springs (GA), Kansas City (MO), Eagan (MN), Piscataway (NJ), Royse City (TX), Wise (VA), Pryor (OK) and East Wenatchee (WA), a construction lead in Pecos (TX), and operations roles in Chennai, India (same feed).

### Inferences
- The Slack app for support fits this job's "sit in their channels" model; a natural thing to ask about.
- The AMD cluster and the Helios order mean AMD Instinct hardware may be a large share of the fleet, so the posting's "NVIDIA and AMD" is not a formality. Vultr was hiring data center technicians in Springfield, Ohio on 2026-12-23; whether that is the AMD cluster site is not confirmed.

### Gaps
- No 2025 or 2026 news on layoffs, leadership changes or named customers was found; the newsroom was blocked and no search budget was left. The AMD facts above rest on one secondary source.

## 7. Five questions to ask

### Takeaway
Ask about the shift, the accounts, what you may do alone, the GPU and fabric mix, and how the team is measured.

### Cited Findings
- Facts behind them: sections 2 and 4.

### Inferences
1. "Which shift is this opening, day, evening or night, and what hours in Eastern time? How often does the weekend rotation come around?"
2. "How many strategic accounts does one shift cover, and what does a quiet shift look like?"
3. "Beyond drain, cordon, single-node reboot, RMA and approved runbooks, where is the line that needs the CRE's agreement, and how is it written down?"
4. "Which platforms and fabrics are most common in the fleet now, NVIDIA HGX or AMD Instinct, InfiniBand or RoCE? What does onboarding look like for someone strong on Linux and Kubernetes but new to GPU fleet operations?"
5. "The manager posting mentions response time, MTTR and proactive detection. Which of these matters most for an FDE in the first six months, and what is the path to Senior FDE or CRE?"

### Gaps
- None.

## 8. Site topics to study, and topics the site lacks

### Takeaway
Use the support round guide, not the forward deployed one: this job is 24/7 infrastructure support. Study hardware faults, Linux, Kubernetes node handling, networking and incident work. GPU fleet operations and GPU fabrics are not on the site.

### Cited Findings
- The site's forward deployed guide is built on software FDE loops: practical coding on messy data, puzzles at some employers, and vague problems or cases (`site/data/interview/se-topics-2.js`, the topics around lines 56 to 104 and 423 to 441). This job's duties match support and operations work (sections 2 and 4).
- A search of `site/data/` on 2026-12-23 found no mention of nvidia-smi, DCGM, InfiniBand, RDMA, NVLink or PXE. "XID" appears only as a PostgreSQL field and inside the word "oxide". Slurm appears only in a list of sites. IPMI, BMC, ECC and Redfish appear in the hardware and diagnosis topics; cordon in the Kubernetes topics; BGP in the support networking guide and the AWS hybrid networking topic; VLAN in two networking files. GPUs appear only in passing: a Kubernetes case where a GPU job stays Pending because of a taint (`devops#cs-gpu`), lspci, and GPU drivers on EC2.
- Evidence for the one Can skip tag: the January 2026 Vultr report says the technical part had no puzzles, and the posting asks for scripting, not algorithms [candidate reports only] (section 1).

### Inferences
More important, in this order:
1. `rounds-support` (Support interviews, round by round): the closest round guide for this job.
2. `hw-diag` (Find a hardware fault): GPU node faults, RMAs, one change at a time.
3. `hw` (Server hardware, drives and RAID): BMC and IPMI, ECC memory, parts you can swap.
4. `method` (How to search for a fault, out loud): "quickly and methodically".
5. `k8s` and `k8s-bad` (Kubernetes: how it works; the four bad states): cordon and drain, and the case of a GPU job that stays Pending; Kubernetes for AI workloads is a plus.
6. `linux-short`, `load`, `linux-logs` and `linux-net` (Linux in short; CPU, memory and load; Logs and scheduled jobs; Networking on a Linux server): "Strong Linux troubleshooting".
7. `net-short`, `tcp`, `ip` and `net-tools` (Networking in short; TCP, UDP and ports; Layers, IP addresses and subnet math; Network commands): TCP/IP fundamentals.
8. `hybrid` (Connected networks: peering, VPN, Direct Connect): the site's only BGP and VLAN material.
9. `incident` and `postmortem` (Lead an incident; After the incident): incident bridges and root-cause reports.
10. `reply` (First reply, updates and handover): the 5-minute response and shift handoffs.
11. `monitoring` (Monitoring, targets and alerts): Grafana and Prometheus.
12. `scripts` (Log files and small scripts): Python or Bash runbooks and automation.
13. `patterns` (It stops halfway, fails sometimes, or works only here): intermittent link flaps and slow nodes.

Less important:
- `writing` (Written answers and ticket exercises: updates in channels), `angry` (Angry customers, and saying no), `roleplay` (The interviewer plays the customer), `dc-basics` and `hw-safety` (working with on-site staff), `stories`, `project`, `why` (why shift work, why Vultr), `recruiter` (shift fit), `questions`, `offer`, `ready` (Find risks before they hurt: proactive detection), `rounds-fde` (only for the title; its content does not fit this job).

Can skip, with evidence:
- `code-puzzle`: the January 2026 Vultr report says the technical part had no puzzles, and the posting asks for scripting, not algorithms [candidate reports only]. The evidence is one report that does not name its role, so keep `scripts`.

Not on the study list: cloud design, AI agents and RAG, SQL and BI topics. They are outside the posting, with no reports either way.

The repo's industry note defines XID errors, ECC errors and link flaps in one line each (not checked against NVIDIA documentation) and gives GPU hour and allocation math (`research_notes/Industry knowledge for interviews/cloud-datacenter.md`, lines 276 and 335 to 344). It is a start, not a study topic.

Not on the site yet: GPU server operations (nvidia-smi and rocm-smi output, DCGM health checks and diagnostics, XID error codes, ECC errors on GPUs, NVLink and PCIe faults, drivers and firmware); GPU fabrics (InfiniBand, RDMA, RoCE, link flaps and how to localize them); Slurm basics (drain a node, read a job's state); bare metal provisioning (PXE, BMC and Redfish workflows); NVIDIA HGX/DGX versus AMD Instinct platforms; an RMA flow with a hardware vendor.

### Gaps
- None beyond the missing topics.

## 9. Risks for this candidate

### Takeaway
The skill gap on GPU, BMC and fabrics is the main risk, then the shift pattern. No clearance or citizenship wording appears.

### Cited Findings
- Missing: GPU server operations (HGX/DGX, Instinct, nvidia-smi, DCGM) and networking (VLANs, BGP, InfiniBand/RDMA). Partial: BMC/IPMI and bare metal. Strong: supporting customers directly, written communication in real-time channels, Python and Bash, Kubernetes (report 100, section B).
- Shifts: fixed 5 × 8-hour shifts with rotating weekends, possibly overnight US hours; the tracker notes "fixed 24/7 shifts incl. weekends (owner OK)" (posting; tracker row 100).
- Several Vultr applications at once (#26, #100, and #190 if sent) (tracker).
- Pay: the top of the range fell from $160,000 to $150,000 between 2026-12-22 and 2026-12-23 (JD file; Ashby feed).
- Clearance and citizenship: none; background check only after an accepted offer (JD file).
- Interview format unknown, from one report on record (section 1).

### Inferences
- In the recruiter call, say plainly which shifts you can work, and name GPU fleet operations as the area you will ramp on fastest, with the Kubernetes and Linux work as the base (report 100, section C).
- If asked which Vultr role comes first, have a clear answer ready.

### Gaps
- None.

## 10. Rules on AI tool use during interviews

### Takeaway
None found. Vultr's postings and careers page say nothing about AI tools in interviews or exercises.

### Cited Findings
- The posting's "INCLUSION & PRIVACY" text covers equal opportunity, a background check only after an accepted offer, and applicant data privacy, with no rule on AI tools (as of 2026-12-23; [Vultr Ashby feed](https://api.ashbyhq.com/posting-api/job-board/Vultr?includeCompensation=true)).
- The one Vultr candidate report on record does not mention AI tools (section 1).

### Inferences
- Expect to reason aloud without an assistant in live troubleshooting questions. If a written or take-home exercise appears, ask the recruiter whether AI tools are allowed before using one.

### Gaps
- No rule either way, and no report either way.

## Coverage

- **Candidate reports counted (1):** Glassdoor 1 (January 2026, role not named, via an earlier repo note; a search snippet, not a full page). Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0: no searches were possible, because this session's web search budget ran out before Vultr. 1point3acres 0: not searched. An earlier repo question bank also found no question-level report for Vultr FDE (`research_notes/Solutions GTM question bank/fde_strategist.md`, line 176). **From 2025 or 2026: 1.**
- **Employer pages (4):** the posting and nearby Production Fleet postings (Ashby feed), the careers page (via the repo note), the blog. **News (3, not re-read):** DCD and Business Wire, via report 026; Wikipedia (secondary, citing Reuters, Bloomberg, CNBC, the WSJ and Techzine), via the repo's industry note.
- **Where intel is sparse:** everything about the loop, the questions and the follow-ups. Next searches when budget allows: "Vultr 面经", "Vultr 面试", "Vultr interview GPU", "Vultr forward deployed engineer interview", Blind "Vultr", Glassdoor Vultr interview pages.
- **Disagreement with the study site:** the site's `rounds-fde` guide assumes software FDE loops (coding, vague problems, take-homes). This Vultr job is 24/7 infrastructure support, so `rounds-support` fits better. The site does not mention Vultr anywhere. The pay in report 100, the JD file and tracker row 100 ($135,000 to $160,000) is out of date; the posting now says $135,000 to $150,000.
- **Missing site topics:** GPU server operations, GPU fabrics, Slurm, bare metal provisioning, GPU platforms, the RMA flow.
- **Skip check (owner rule of 2026-12-23):** only `code-puzzle` is tagged Can skip, with its evidence named (one Vultr report with no puzzles, and a posting that asks for scripting). All the hardware, network and Linux topics the posting needs stay on the list.
