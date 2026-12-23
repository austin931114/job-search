# Interview Intel: Appian, Software Engineer II - Customer Networking

**URL:** https://job-boards.greenhouse.io/appian/jobs/8473884
**Legitimacy:** High Confidence
**Report:** [154](../reports/154-appian-2026-12-22.md)
**Tracker:** #154, score 3.7/5, status Applied (as of 2026-12-23); applied 2026-12-23 in the owner-approved batch 4 of that day
**Researched:** 2026-12-23
**Sources:** about 33 Glassdoor reviews (the researchers' counts: about 20 on the pages listed as sources 17 to 22, and about 13 more in a second search on 2026-12-23, cited as sources 20, 21 and 30 to 34, mostly Chennai campus and US intern loops), 0 Blind posts (1 search), 0 Reddit threads (2 searches), 0 LeetCode Discuss posts (2 searches), 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found), 2 other candidate reports (Jointaro), 13 employer pages, 10 news and other, including 2 prep-site or aggregator guides that are not counted as reports (about 35 candidate reports in all, at least 4 of them from 2025 or 2026). All candidate reports were read as search summaries: Glassdoor showed a sign-in wall or HTTP 403, and Jointaro, TechPrep and Interview Query HTTP 429, on 2026-12-23, so no candidate report was read in full. Appian's two interview guidance posts were read in full.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: Appian publishes its three interview stages for experienced hires (2024, read in full), and about 35 software engineer reports exist, but they are mostly intern, new grad and India campus loops read as search summaries, and none is for Customer Networking or any Appian cloud team after 2019.

## The 15-minute version (More important)

- The evidence is thin for this team: nobody has reported a Customer Networking interview (as of 2026-12-23; [17]). Appian's own guide for experienced hires gives three stages: a recruiter call; hiring manager, team and technical assessment interviews, in person or on Google Meet; and a values interview with an executive from outside the department you would join (2024; [27]) [employer page]. Candidate reports, mostly interns and new grads, add one or two live coding rounds at LeetCode easy to medium level ([17], [23]) [candidate reports only]. The networking questions below are inferred from the posting.
- What decides it: live coding, said out loud. Practice common patterns in Python: sliding window, hash maps, BFS and DFS, heaps. One candidate said explaining your thinking may matter more than the answer ([17], [23]) [candidate reports only]. No report says which languages are allowed; the posting asks for Go or Python, so Python is likely fine, but confirm with the recruiter [inferred from JD].
- The last step is a real values interview with an executive, not a short chat ([27]). Prepare two stories, one for Excellence (a high bar, fewer things done well) and one for Intensity (owning a hard result), each with what you were proud of, the impact, how you worked with others, what you would change and what you learned: Appian's own prep list ([27], [2]).
- The networking part tests basics and the wish to learn. The posting says you do not need VPN, DNS or BGP experience and that they will teach it; it wants comfort with Kubernetes, TCP/IP basics, and a wish to learn Linux networking (iptables or nftables, routing tables, network namespaces), enough to read a packet capture (as of 2026-12-22; [1]). Expect a discussion of TCP, Linux routing, overlapping addresses and how to change a live system safely [inferred from JD].
- Biggest gap: IPsec, BGP and Linux networking are new to you, and your AWS networking is partial (as of 2026-12-22; [26]). Honest answer: "I have not run VPNs or BGP. I have built on Crossplane XRDs, Kubernetes, Helm and Terraform, which is what the new platform uses, and I am learning Linux networking now. Here is what I can already read in a TCP handshake capture."
- Why us: the team is moving an imperative Pulumi and Terraform VPN service onto Stratus, a declarative platform built on Crossplane and Kubernetes, and must move every live customer with no change on their side ([1]). That is your platform stack. Cloud subscriptions grew 20% in Q3 2026, and Appian raised its 2026 guidance on 2026-11-05 ([3]). The job is in the McLean office and includes an on-call rotation ([1]).

## Interview steps, in order (More important)

Typical: 3 stages ([27]) over about 3 to 8 weeks [inferred from candidate reports]. Appian's guide for experienced hires, which says the steps may vary by team, lists a recruiter intro call; hiring manager, team and technical assessment interviews, in person at an office hub or on Google Meet, depending on the role; and a behavioral interview with an executive from outside the department you would join, centered on Appian's values (published 2024-02-14, read 2026-12-23; [27]) [employer page]. Appian describes its Super Day only for interns and early career roles ([28]). Reported times: 4 weeks (internship, January 2025, via a recruiter; [20]) and 2 months (intern, McLean, March 2025; [19]) [candidate reports only]. A Glassdoor summary of 7 software engineer interviews gave an average of 11 days, with stages one-on-one 28%, skills test 28% and background check 11% ([18]); which page it came from is unclear, so treat it with care [candidate reports only]. The only Appian cloud infrastructure reports are old: a Cloud Engineer in Reston (January 2016), a Senior Cloud Engineer (September 2019) and a cloud role from about 2019 with a networking knowledge test, used below only as a sign ([21], [33], [34]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | A call on your past work, motivation and proudest accomplishments (employer); one candidate had a video interview with resume and HR questions plus one coding question | A recruiter | Background, why Appian, motivation, logistics | [27] employer page; [17] [18] [candidate reports only] |
| 2 | Online test | No US report names one; Chennai campus and developer loops start with one (2 coding questions in one report); an aggregator guide says mid-level candidates usually get a remote live coding session, commonly on HackerRank (unverified) | An engineer, if live | Coding | [30] [31] [candidate reports only, India]; [24] aggregator guide |
| 3 | Technical round(s) | Appian's second stage: hiring manager, team and technical assessment interviews, in person or on Google Meet; reported: 1 or 2 live coding rounds at LeetCode easy to medium level, 45 minutes in the 2023 and 2025 reports | The hiring manager, team members, engineers | Algorithms, explaining your thinking, the impact of past work; networking and live-change judgment [inferred from JD] | [27] employer page; [17] [23] [candidate reports only]; [1] |
| 4 | Take-home | Not reported | | | none found |
| 5 | Final round: values interview with an executive | A behavioral interview centered on Appian's values, in person or on Google Meet; interns and new grads instead report a "superday" in McLean with coding, behavioral sessions and a short executive talk | An executive from outside the department you would join | Excellence and Intensity, your stories, motivation | [27] employer page; [17] [23] [28] intern and early career |

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- Changed 2026-12-23 from Less to More important: Appian's own guide says this call covers your past work, what motivates you, environments where you thrived and your proudest accomplishments, and that you can ask about the team and the process ([27]) [employer page]. It is a first interview, not only logistics.
- Reported [candidate reports only]: resume and HR questions, once with one coding question ([18]); why Appian, what you know about Appian, and future goals ([17]); for cloud roles, your day-to-day tasks at your last company (senior cloud engineer, 2019, older; [34]) and your experience with GCP or cloud in general (date not shown; [21]).
- Ask: which language the coding rounds allow, how many interviews the second stage holds, whether they are in McLean or on Google Meet, and whether one is a networking or design discussion.
- Follow-up depth: not reported.
- A strong answer shows: one proud result told with its impact and what you learned, since that is how Appian frames the call ([27]); and "why Appian" tied to Stratus and your Crossplane and Kubernetes work ([1], [26]).

### Online test (Less important)
- No US report names an online test; US reports describe live coding instead ([17], [23]). Chennai, India campus and developer loops (2024 and 2025) start with an online test, in one report of 2 coding questions, then a face-to-face round on data structures, algorithms and SQL, then HR ([30]); another loop, location not shown, had an online assessment, two technical rounds and a final HR interview ([31]) [candidate reports only, India campus loops]. Appian's early career guide says a coding exercise may be part of the virtual team interviews, and that the recruiter confirms it in the first call ([28]) [employer page].
- An aggregator guide (TechPrep, not a candidate report) says junior and mid-level candidates usually get a remote live coding session, commonly on HackerRank, and that US interns often skip the online test ([24], search summary only; treat as unverified). No reports either way for this team: ask the recruiter.
- Follow-up depth: in India, 2 coding questions in the test, then live data structures and SQL questions ([30]); not reported for US loops.

### Technical rounds: live coding (More important)
- Reported [candidate reports only]: LeetCode-style easy to medium problems, live with an interviewer. Topics named: sliding window, graphs and DFS, heaps, stacks, linked lists, arrays, recursion (one candidate called it medium but tricky), sorting at different time complexities, and collections and hash map questions ([17], [23]). One software engineer was asked how HTTP and HTTPS work ([17]).
- Added 2026-12-23, mostly from Chennai campus and US intern loops of 2024 and 2025, with the round not stated, so topics only [candidate reports only]: graph traversal (2025); a string problem of the sliding window kind; a palindrome number problem; the longest consecutive run in an unsorted array ([30]); rounds called relatively easy, with a first-round array problem ([32]). A prep site says candidates report short coding rounds on linked lists, graphs, DFS, sorting and sets, plus resume and behavioral questions ([35]) [prep-site retelling].
- Appian's guide says this stage looks at the impact and outcomes of your past work and at projects that show your skills, with a mix of technical and behavioral questions that depends on the team ([27]) [employer page]. Its link to an "Engineering technical interview" page has no address, and the page was not found.
- Reported formats [candidate reports only]: in McLean, a first technical round, then a second round that is technical plus behavioral ([17]); in 2023, one 45-minute medium algorithms round and one 30-minute behavioral round ([17]).
- Follow-up depth: live code with an interviewer, where explaining your thinking counts ([17], [23]); in India, live data structures and SQL questions after the online test ([30]) [candidate reports only]. No report says how far interviewers pushed past a working answer.
- A strong answer shows:
  - The plan before the code, then Python, a test with a small example, and the time cost said out loud.
  - When stuck, what you know, where it ends, and the next thing you would try.

### Technical discussion: networking and the live system (More important)
- No reports for this team. The only Appian report that tests networking is old: a cloud role about 2019 (a review written in Spanish), whose third interview was a knowledge test on networking and cloud plus a programming test in SQL and Python ([33]) [candidate reports only; older source, may not reflect 2026]. Take it only as a sign that an Appian cloud team has run a networking knowledge check.
- Likely questions [inferred from JD]:
  - Walk through a TCP handshake, and say what a packet capture would show if a firewall drops the SYN or the reply.
  - What a route table, NAT and network namespaces do on Linux, and what iptables or nftables rules do to a packet.
  - Two customers use the same private range: how do you keep their traffic apart? (Ideas: separate namespaces or VRFs, NAT, DNS-based routing.)
  - A pod holding a VPN tunnel is about to be rescheduled: how do you avoid dropping the connection? (Ideas: active and passive pairs, drain and hand over, BGP failover.)
  - Kubernetes controllers and reconcile loops; how a Crossplane composition maps to AWS resources; Elastic IPs and ENIs for fixed egress addresses.
  - Moving a live service with no customer change: staged rollout, canary, a rollback plan, and the metrics that prove it works (SLOs, alerts).
  - The outline of a design note or runbook for one piece.
- How the VPN works today, from Appian's public docs (version 26.12, read 2026-12-23; [5]):
  - Static VPN uses policy-based tunnels, and static and dynamic VPN cannot be mixed in one environment. An active and passive pair of tunnels fails over when a ping test to one customer IP fails.
  - Appian Cloud starts the tunnel and uses LibreSwan, not AWS Site-to-Site VPN. IKEv1 is deprecated in favor of IKEv2, and only listed AES and Diffie-Hellman combinations are supported.
  - 172.30.0.0/24 and 172.31.0.0/24 are reserved. Customer blocks can be up to /16 (GovCloud /24). For address conflicts the docs suggest DNS-based routing, NAT, new addresses, or AWS PrivateLink or Cloud Secure Link.
  - Outbound traffic to hosts that resolve to private RFC 1918 addresses goes over the VPN. Customers set it up in Self Service VPN in MyAppian, or with a worksheet and a support case; it needs a Foundation, Professional or Signature Success Plan.
  - Dynamic routing uses BGP and needs a customer device that supports route-based VPN. Two Appian gateways sit in separate availability zones, active and passive, and BGP reroutes traffic when one fails (docs version 26.3; [6]).
- Follow-up depth: not reported for this team; the about-2019 cloud loop asked for code (SQL and Python) next to the knowledge test ([33]).
- A strong answer shows:
  - Each answer tied to your Crossplane XRD and Kubernetes platform work at Volvo Cars ([26]).
  - Answers of a sentence or two on TCP, routing, NAT and DNS, in case a quick knowledge check comes first [inferred, old evidence].
  - The learning attitude the posting asks for: what you know, where it ends, and how you would find out.

### Take-home (Less important)
- Not reported for any Appian software engineer report seen: no reports either way. Ask the recruiter.
- Follow-up depth: not reported.

### Final round: values interview with an executive (More important)
- Changed 2026-12-23: this card called the last step a "superday" or onsite in McLean with a short talk with an executive, taken from intern and new grad reports. Appian's guide for experienced hires (published 2024-02-14 by its Director of Talent Acquisition, read in full; [27]) [employer page] has no superday: its last stage is a behavioral interview with an executive from outside the department you would join, centered on Appian's values, and its interviews may be in person at an office hub or on Google Meet. Appian describes the Super Day only for interns and early career roles ([28]). For a Software Engineer II, prepare it as a real values interview.
- Appian's prep list, for each past experience: what you were proud of, the impact and final outcome, how you worked with others, what you would do differently, and what you learned ([27]).
- Reported by interns, new grads and senior engineers [candidate reports only]: a superday with technical, behavioral and executive sessions ([17]); in McLean in 2025, three 30-minute behavioral sessions and one 45-minute technical session ([23]); a US intern superday of two interviews, each with a different engineer, each mixing technical and behavioral questions ([20]); a 15-minute talk with an executive ([17], [23]); for senior engineers, an open-ended design question and a final interview with a founder about background and motivation ([17]); in an older senior report, two programming questions on a computer, a design question and a presentation of a past project ([22], older source).
- Design, if it comes: senior candidates report a simple object design (a deck of cards) and an open-ended design question with no single right answer ([17]) [candidate reports only]. Another Appian posting (lead applied AI engineer) names retries, idempotency and partial failure as design skills (as of 2026-12-22; [8]).
- Follow-up depth: chained, by Appian's own account: the prep list above names the angles to expect on each story ([27]) [employer page], and one candidate said the interviewers dug deep into each behavioral answer ([17]) [candidate reports only]. No candidate report describes the executive interview's depth.
- A strong answer shows: two values stories, one for Excellence (a high bar, doing fewer things well) and one for Intensity (owning a hard result), each with its outcome, what you would change and what you learned [inferred from [27]]; results, cost and risk in a few sentences for the executive; for design, questions first, then a drawing, then a defense of each choice.

## Values and the behavioral round (More important)

- Values: Appian's careers page names two. Excellence: set high standards and meet them, and do fewer things rather than lower quality. Intensity: be committed and ambitious, own results, and expect leaders to hold people accountable even when it is uncomfortable. The page says Appian hires, promotes and acts on these values (as of 2026-12-23; [2]). The posting opens with the same pair (as of 2026-12-22; [1]). Older postings and an Indeed company page list an earlier set (Respect; Work to Impact; Ambition; Constructive Dissent and Resolution) ([25], search summary only); use the 2026 pair in answers.
- What the round looks for: Appian's guide says the last stage is a behavioral interview with an executive, centered on its values, which it puts at the core of all its work ([27]) [employer page]. Candidate reports: four STAR questions, why Appian, what you know about Appian, and future goals; one candidate wrote that interviewers "drilled down quite a bit in behavioral" ([17]) [candidate reports only]. Given the values, expect probes on owning a hard result and holding a high bar [inferred from JD]. Use the prep list in the final round section for every story.
- Awards on the careers page: Washington Post Top Workplaces (2025) and Great Place To Work Certified (2026 to 2027) ([2]).
- Stories to have ready (headings from story-bank.md):
  - [Capacity] Platform capacity at Volvo Cars: production Kubernetes that other teams depend on.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: debugging when you see only part of the problem.
  - [Community] Guiding the Aden/Hive open-source project: written standards and code review.
  - [Deployment] Cancer-detection model on AWS: shipping on AWS.
  - Not in the bank: a change to a live system with a staged rollout and a way back. The CV names no migration story ([26]), so do not invent one.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells, and to whom: AI automation for the most important business processes at large organizations; Appian has automated processes for more than 25 years (as of 2026-12-22; [1]). Main office in McLean, Virginia, in the Tysons area ([11]); CEO Matt Calkins ([12], search summary only). FY2025 (released 2026-02-19): total revenue $726.9M, up 18%; cloud subscriptions $437.4M, up 19%; cloud net ARR expansion 114% at 2025-12-31 ([4], search summary only).
- (More important) The team: Customer Networking builds private IPsec VPN links between customer networks (offices or other clouds) and hosted Appian Cloud, automated end to end in more than 20 AWS regions including GovCloud. You build Crossplane compositions, the system that lets each VPN pod configure itself (IPsec, BGP, DNS, forwarding), the migration path for live customers, and observability, working with senior engineers. Named challenges: an invisible VPN, overlapping addresses, handing over connections when pods restart, fixed public egress IPs that customers allow-list, tenant isolation on shared gateways, debugging when you see only one end, and migration with no change for customers. Base $100,000 to $200,000 plus a discretionary bonus (as of 2026-12-22; [1]). Stratus was presented at Appian World 2024 as the platform running the product for "thousands of cloud sites" ([7], 2024 source, fact unchanged). Appian's Engineering page names a Resilient Services Group that is moving Appian Engineering to a microservices architecture, and lists AWS, Kubernetes, Docker and Linux (undated, read 2026-12-23; [29]). Team size and on-call load: not reported.
- (More important) Recent news, 2025 and 2026:
  - Q3 2026 (released 2026-11-05): cloud subscriptions $136.4M, up 20%; total revenue $234.6M, up 25%; cloud net ARR expansion 120%; GAAP operating income $21.3M; operating cash flow negative $15.4M for the quarter. 2026 guidance raised to total revenue of $873M to $877M and cloud subscriptions of $536M to $538M (23% growth). $83.0M of stock bought back in nine months ([3]).
  - Hiring after cuts: in July 2024 TD Cowen estimated that about 170 people (7% to 8%) were laid off or moved, mostly in sales, customer success and marketing ([10], 2024 source, used for context); later coverage says 150 of 2,243 jobs were cut ([13], search summary only). By 2026-06-24 Appian had made 193 hires in 2026, 48 of them recent graduates and more than half local to McLean, with more than 200 roles open in sales, engineering and marketing ([11]). On 2026-08-07 the Washington Business Journal quoted Calkins calling it the biggest hiring spurt yet ([12], headline and preview only).
  - Pegasystems case: on 2026-01-08 the Supreme Court of Virginia upheld the decision that threw out Appian's $2 billion trade secrets verdict against Pegasystems and ordered a new trial in Fairfax County; no retrial date found ([9], search summary only).
  - Product: at Appian World 2026 (2026-04-28) Appian adopted the Model Context Protocol (MCP), partnered with Snowflake, let agents in Agent Studio call other agents, and added AI-assisted spec-driven development; tools such as Claude Code can build Appian apps through MCP ([14], [15], search summaries only). On 2026-11-17 it announced control plane features for tracking and orchestrating AI agents ([16], search summary only).

## Five questions to ask (More important)

1. The docs say Appian Cloud uses LibreSwan today, and the posting mentions Libreswan and strongSwan. Will the VPN pods on Stratus keep LibreSwan, and how does each pod get its IPsec and BGP configuration? [[5]; [1]]
2. The docs reserve 172.30.0.0/24 and 172.31.0.0/24 and offer NAT or DNS-based routing when addresses clash. How does the new design tell overlapping networks apart: namespaces per tenant, NAT, or something else? [[5]]
3. Today an active tunnel fails over to a passive one. On Kubernetes, is the plan to hand a tunnel to a standby pod before a node drains, and how long a blip is acceptable? [[5]; [6]]
4. Customers allow-list Appian's public IPs and need weeks to change them. Are Elastic IPs moved between nodes, or is there a fixed NAT layer in front? [[1]]
5. GovCloud limits customer blocks to /24. Does GovCloud migrate last or on its own track, and what is the rollback plan per customer? [[5]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Software engineer](../../site/prepare.html?job=swe). For the Kubernetes and Terraform side, also see [DevOps, SRE or platform engineer](../../site/prepare.html?job=devops).

In order of importance:
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: live LeetCode easy to medium rounds are the most reported part.
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`: the last stage is a values interview, Appian's prep list asks each story's outcome, teamwork, what you would change and what you learned ([27]), and STAR questions drill down ([17]).
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: the last stage is a behavioral interview with an executive from outside the department ([27]); interns also report a short executive talk ([17]).
- More important: [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`: TCP/IP basics are required, and the handshake is what you read in a packet capture.
- More important: [Layers, IP addresses and subnet math](../../site/subject.html?id=ip) `ip`: TCP/IP basics are required; /16 and /24 blocks, reserved ranges and overlapping addresses.
- More important: [Connected networks: peering, VPN, Direct Connect](../../site/subject.html?id=hybrid) `hybrid`: the team's domain; it covers IKE and IPsec phases, BGP basics, "tunnel up, nothing flows" and overlapping ranges.
- More important: [Networking on a Linux server](../../site/subject.html?id=linux-net) `linux-net`: routes, iptables and nftables on the server itself.
- More important: [Network commands](../../site/subject.html?id=net-tools) `net-tools`: packet captures are named; tcpdump and the other tools for one-sided debugging.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: basic Kubernetes is required; node drains matter for pods that hold tunnels.
- More important: [Release strategies and rollback](../../site/subject.html?id=release) `release`: changing a live system with staged rollouts and a way back is required.
- More important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: the networking will go past what you know, and the posting wants learners.
- More important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: "why Appian" is a reported question, and the recruiter call covers your motivation ([27]).
- More important: [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access`: keeping tenants apart on shared gateways.
- More important: [VPC: subnets, route tables and gateways](../../site/subject.html?id=vpc) `vpc`: Elastic IPs and ENIs for fixed egress.
- More important: [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`: metrics, logs, alerts and SLOs are a duty.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: the on-call rotation.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: AI coding tools are a required qualification.
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`: design reviews and design notes are duties, and senior reports had a design question.
- More important: [Infrastructure design for SRE rounds](../../site/subject.html?id=design-infra) `design-infra`: design notes, the observability stack, capacity scaling and moving live customers are named duties; its metrics pipeline and fleet rollout designs are the nearest practice; no reports either way.
- More important: [DNS](../../site/subject.html?id=dns) `dns`: each VPN pod configures DNS, and DNS-based routing is one fix for address conflicts; the posting says it will teach DNS.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to answer about Prometheus, Grafana, Pulumi, Libreswan and strongSwan, which the posting names and your CV does not; its worked examples are support and sales tools.
- More important: [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: the posting asks for Go or Python; Python covers it, but be ready for "do you know Go?".
- Less important: [HTTP: methods, headers and status codes](../../site/subject.html?id=http) `http`: one candidate was asked how HTTP and HTTPS work.
- Less important: [SQL](../../site/subject.html?id=sql) `sql`: SQL was tested in Chennai campus loops (2024 and 2025) and an about-2019 cloud loop ([30], [33]), not in US reports; the posting does not name it.
- Less important: [Inside Linux: signals, open files and tracing](../../site/subject.html?id=linux-inside) `linux-inside`: the posting asks only working knowledge of Linux, and `linux-net` covers its network side; strace and /proc help when you see only one end of a problem [inferred]; no reports either way.
- Less important: [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: one cloud role's report asked about GCP or cloud experience (date not shown; [21]); the posting names AWS only.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: no US report names an online test, but Chennai campus loops start with one ([30]); ask the recruiter which test, if any.

Missing from the site:
- Running IPsec yourself on Linux with Libreswan or strongSwan, BGP daemons such as FRR or Bird, and policy-based versus route-based tunnels. Appian Cloud runs LibreSwan, and static VPN uses policy-based tunnels ([5]); the `hybrid` topics on IKE and BGP describe AWS Site-to-Site VPN only.
- Using Linux network namespaces, policy routing (ip rule with several route tables), NAT rules in iptables or nftables, and VRFs to keep customers with overlapping addresses apart. `linux-net` covers listening ports and firewall rules, and the site defines a network namespace only as a glossary term (the wall around a container's network).
- Writing or running a Kubernetes controller, and Crossplane compositions and XRDs with their reconcile loops: the base of Stratus. The `k8s` page defines an operator (a controller loop for a resource type you add) only as a glossary term, and no page mentions Crossplane.

## Gaps and how to answer them (Less important)

- Networking basics such as TCP/IP are partial: not written in the CV, studied for an earlier online assessment ([26]). "I have studied TCP/IP, DNS and VPC networking recently, but I have not run networks at work."
- IPsec, IKE and BGP are missing; the posting says they will teach them ([1], [26]). "These are new to me. I have started with how IKE brings a tunnel up and how BGP shares routes."
- Changing a live system with staged rollouts is partial: production platform work, but no named migration story ([26]). "I have run production platforms; I have not led a live migration. I would stage it with canary customers, a way back per customer, and metrics that prove nothing changed on their side."
- Kubernetes controllers or operators are partial: Crossplane XRD APIs, no custom controllers ([26]). "I have defined XRDs for self-service infrastructure; I have not written a custom controller."
- AWS networking is partial: S3, EC2, Lambda and SageMaker, no VPC networking at work ([26]). Say so, and name what you studied.
- Linux, Prometheus and Grafana are partial: Linux yes, logging and metrics yes, the tools not named ([26]). Say exactly that. Pulumi, Libreswan and strongSwan are not in the CV either: say how each works and which tool you know does the same job (Terraform for Pulumi).
- Go: the posting asks for Go or Python, and Python is a strong match ([26]); Go is not in the CV. If asked, give a true level, what carries over from Python, and how you would learn it.
- Pay: the posted base is $100,000 to $200,000 plus a discretionary bonus ([1]). If the recruiter asks for a number, keep it inside that range and the same in every round. The owner approved applying after weighing the range (tracker note).

## Sources (Can skip)

1. Appian on Greenhouse, "Software Engineer II - Customer Networking", https://job-boards.greenhouse.io/appian/jobs/8473884, posted 2026-12-10, updated 2026-12-22, fetched 2026-12-22 (saved copy: career-data/jds/154-2026-12-22_appian_software-engineer-ii-customer-networking.md). Employer page.
2. Appian, careers page, https://careers.appian.com/, read 2026-12-23. Employer page.
3. Appian, Q3 2026 earnings release (8-K exhibit 99.1), SEC, https://www.sec.gov/Archives/edgar/data/0001441683/000144168326000056/appnex991earningsrelease-9.htm, released 2026-11-05, read 2026-12-23. Employer filing.
4. Barchart copy, "Appian Announces Fourth Quarter and Full Year 2025 Financial Results", https://www.barchart.com/story/news/300945/appian-announces-fourth-quarter-and-full-year-2025-financial-results, 2026-02-19, seen 2026-12-23 as a search summary only. Employer release.
5. Appian documentation, "Cloud VPN Integration", version 26.12, https://docs.appian.com/suite/help/26.12/Cloud_VPN_Integration.html, read 2026-12-23. Employer page.
6. Appian documentation, "Dynamic VPN Routing", version 26.3, https://docs.appian.com/suite/help/26.3/Dynamic_VPN_Routing.html, read 2026-12-23. Employer page.
7. Appian, Appian World 2024 session page, "Unveiling Stratus: Appian's next-generation cloud-native strategy", https://appian.com/learn/events/event-videos/appian-world-2024/unveiling-stratus-appians-next-generation-cloud-native-strategy, 2024, read 2026-12-23. Employer page (older source).
8. Appian on Greenhouse, lead applied AI engineer posting, https://job-boards.greenhouse.io/appian/jobs/8204996, as cited in research/20-light-system-design-2026-12-22.md (2026-12-22). Employer page, via local research.
9. Greenberg Traurig, "Virginia Supreme Court Orders New Trial in $2 Billion Trade Secrets Case", https://www.gtlaw.com/en/insights/2026/01/virginia-supreme-court-orders-new-trial-in-2-billion-trade-secrets-case, January 2026, seen 2026-12-23 as a search summary only. News (law firm).
10. TipRanks / The Fly, "TD uncovers layoffs at Appian representing up to 8% of staff", https://www.tipranks.com/news/the-fly/td-uncovers-layoffs-at-appian-representing-up-to-8-of-staff, 2024-07-12, read 2026-12-23. News (older source, for context).
11. Technical.ly, Appian hiring in 2026, https://technical.ly/workforce/appian-software-hires-100-dc-workers-power-moves/, 2026-06-24, read 2026-12-23. News.
12. Washington Business Journal article as previewed on BizToc, https://biztoc.com/x/cf16ac70877ba5e2, 2026-08-07, headline and preview only. News.
13. Virginia Business, 2026 profile of Matt Calkins, https://virginiabusiness.com/government-contractors-technology-2026-matt-calkins/, 2026, seen 2026-12-23 as a search summary only. News.
14. SiliconANGLE, "Appian adopts MCP protocol, partners with Snowflake ...", https://siliconangle.com/2026/04/28/appian-adopts-mcp-protocol-partners-snowflake-provide-structure-control-ai-agents/, 2026-04-28, seen 2026-12-23 as a search summary only. News.
15. Finviz copy of Appian press release, "Appian Advances AI in Process to Deliver Enterprise Outcomes at Scale", https://finviz.com/news/348322/appian-advances-ai-in-process-to-deliver-enterprise-outcomes-at-scale, 2026-04-28, seen 2026-12-23 as a search summary only. Employer release.
16. SHRM vendor directory copy of Appian press release, "Appian Advances Control Plane Capabilities ...", https://vendordirectory.shrm.org/company/357058/news/3909481/appian-advances-control-plane-capabilities-to-drive-safety-and-business-value-from-ai-agents, 2026-11-17, seen 2026-12-23 as a search summary only. Employer release.
17. Glassdoor, "Appian Interview Questions", https://clear.glassdoor.nl/Interview/Appian-Interview-Questions-E27819.htm, seen 2026-12-23 as search summaries only (Glassdoor blocked reading). Candidate reports.
18. Glassdoor, "Appian Software Engineer Full Stack Interview Questions", https://www.glassdoor.com/Interview/Appian-Software-Engineer-Full-Stack-Interview-Questions-EI_IE27819.0,6_KO7,35.htm, seen 2026-12-23 as a search summary only. Candidate reports.
19. Glassdoor, "Appian Software Engineer Intern Interview Questions", https://www.glassdoor.com.au/Interview/Appian-Software-Engineer-Intern-Interview-Questions-EI_IE27819.0,6_KO7,31.htm, seen 2026-12-23 as a search summary only. Candidate reports.
20. Glassdoor, "Appian Software Engineer Internship Interview Questions", https://www.glassdoor.com.au/Interview/Appian-Software-Engineer-Internship-Interview-Questions-EI_IE27819.0,6_KO7,35.htm, seen 2026-12-23 as a search summary only; a second search the same day showed a US intern superday of two interviews (January 2025 page). Candidate reports.
21. Glassdoor, review RVW9115397 (Cloud Engineer, Reston, January 2016; a Senior Cloud Engineer report from September 2019 was seen with it; a second search showed a cloud role's question on GCP or cloud experience, date not shown, not tied to one review), https://www.glassdoor.com.au/Interview/Appian-Interview-E27819-RVW9115397.htm, seen 2026-12-23 as a search summary only. Candidate reports.
22. Glassdoor, review RVW1362587 (older senior engineer report), https://www.glassdoor.com/Interview/Appian-Interview-E27819-RVW1362587.htm, seen 2026-12-23 as a search summary only. Candidate report.
23. Jointaro, Appian interview experiences, https://www.jointaro.com/interviews/companies/appian/experiences/software-engineer-intern-mclean-virginia-march-1-2025-no-offer-positive-e8847340/ (March 2025) and https://www.jointaro.com/interviews/companies/appian/work-experiences/software-engineer-internship-mclean-virginia-march-11-2024-3-9fdc40c1/ (March 2024), HTTP 429 on 2026-12-23, seen as search summaries only. Candidate reports.
24. TechPrep, "Appian's Interview Process (2026)", https://www.techprep.app/blog/appian-interview-process, 2026, HTTP 429, seen 2026-12-23 as a search summary only. Aggregator guide, not a candidate report.
25. Indeed, Appian company page, https://www.indeed.com/cmp/Appian-8/about, and Comparably, Appian mission and values, https://www.comparably.com/companies/appian/mission, both undated, seen 2026-12-23 as search summaries only. Aggregators.
26. Evaluation report 154, https://github.com/austin931114/job-search/blob/main/career-data/reports/154-appian-2026-12-22.md, 2026-12-22. Local file.
27. Appian, "Experienced Hire Interviewing at Appian: What to Expect and How to Succeed", AppianLife blog, by Appian's Director of Talent Acquisition, https://careers.appian.com/blog/talent-acquisition/experienced-hire-interviewing-at-appian-what-to-expect-and-how-to-succeed, published 2024-02-14, read in full 2026-12-23 (2024 source, used because it is the employer's current published guidance). Employer page.
28. Appian, "Tips for Interviewing for Internships and Early Career Roles at Appian", AppianLife blog, https://careers.appian.com/blog/early-careers-and-internships/tips-for-interviewing-for-internships-and-early-career-roles-at-appian, published 2024-11-12, read in full 2026-12-23. Employer page.
29. Appian careers, Engineering team page, https://careers.appian.com/teams/engineering, undated, read in full 2026-12-23 (no interview content). Employer page.
30. Glassdoor, "Appian Developer Interview Questions" (Developer, Chennai, August 2025, through a university; Chennai campus and developer loops of 2024 and 2025), https://www.glassdoor.co.in/Interview/Appian-Developer-Interview-Questions-EI_IE27819.0,6_KO7,16.htm (copy on glassdoor.com.hk), seen 2026-12-23 as a search summary only; claims not tied to one review. Candidate reports.
31. Glassdoor, review RVW20261454 (location and date not shown), https://www.glassdoor.co.in/Interview/Appian-Interview-E27819-RVW20261454.htm, seen 2026-12-23 as a search summary only. Candidate report.
32. Glassdoor, review RVW30157758 (dates not shown), https://www.glassdoor.co.in/Interview/Appian-Interview-E27819-RVW30157758.htm, seen 2026-12-23 as a search summary only; claims not tied to one review. Candidate reports.
33. Glassdoor, review RVW29366667 (written in Spanish, a cloud role, about 2019 judging by its review number), https://www.glassdoor.fr/Entretien/Appian-Entretien-E27819-RVW29366667.htm, seen 2026-12-23 as a search summary only (older source). Candidate report.
34. Glassdoor, senior cloud engineer question page (a 2019 Appian question and "Why Appian?"), https://static.glassdoor.com.br/Interview/senior-cloud-engineer-interview-questions-SRCH_KO0,21_IP35.htm, seen 2026-12-23 as a search summary only (older source). Candidate reports.
35. Interview Query, Appian Corporation software engineer guide, https://www.interviewquery.com/guides/appian-corporation-software-engineer, undated, HTTP 429, seen 2026-12-23 as a search summary only. Prep site, not a candidate report.

Mandarin sources: on 2026-12-23 a 1point3acres site search for Appian returned only threads about AppFolio, a different company (for example https://www.1point3acres.com/bbs/tag-709-1.html); a search with Chinese interview terms on Zhihu and Xiaohongshu returned 1point3acres threads about other companies; and 1point3acres' own search for "Appian" returned HTTP 403. None found is a fact about these searches, not proof that no post exists.
