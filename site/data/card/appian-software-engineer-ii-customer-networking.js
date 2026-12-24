// Written by tools/card-digest.js from career-data/interview-prep/appian-software-engineer-ii-customer-networking.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["appian-software-engineer-ii-customer-networking"] = {
 "id": "appian-software-engineer-ii-customer-networking",
 "employer": "Appian",
 "title": "Software Engineer II - Customer Networking",
 "tracker": 154,
 "score": "3.7",
 "status": "Applied",
 "job": "swe",
 "line": "Appian's guide for experienced hires: a recruiter call on your past work, then hiring manager, team and technical interviews in person or on Google Meet, then a values interview with an executive from outside your department; reports add one or two live coding rounds, and times from 11 days on average to 2 months [candidate reports only].",
 "risk": "live coding is the most reported filter and IPsec, BGP and Linux networking are new to you, so practice easy to medium problems out loud and show how fast you learn the networking.",
 "first": [
  "code-puzzle",
  "stories",
  "leader"
 ],
 "short": [
  "The evidence is thin for this team: nobody has reported a Customer Networking interview (as of 2026-12-23). Appian's own guide for experienced hires gives three stages: a recruiter call; hiring manager, team and technical assessment interviews, in person or on Google Meet; and a values interview with an executive from outside the department you would join (2024) [employer page]. Candidate reports, mostly interns and new grads, add one or two live coding rounds at LeetCode easy to medium level (2023 to 2025 where dated) [candidate reports only]. The networking questions below are inferred from the posting; the nearest reported ones are for other roles: a Technical Support loop (March 2023) asked Linux commands, opening ports, IP addresses and DNS, and an Associate Solution Engineer (review dated 2024-11-11) took a networking and cloud knowledge test [candidate reports only].",
  "What decides it: live coding, said out loud. Practice common patterns in Python: sliding window, hash maps, BFS and DFS, heaps. One candidate said explaining your thinking may matter more than the answer (date not shown; not found again in the review search on 2026-12-23) [candidate reports only]. No report says which languages are allowed; the posting asks for Go or Python, so Python is likely fine, but confirm with the recruiter [inferred from JD].",
  "The last step is a real values interview with an executive, not a short chat. Prepare two stories, one for Excellence (a high bar, fewer things done well) and one for Intensity (owning a hard result), each with what you were proud of, the impact, how you worked with others, what you would change and what you learned: Appian's own prep list.",
  "The networking part tests basics and the wish to learn. The posting says you do not need VPN, DNS or BGP experience and that they will teach it; it wants comfort with Kubernetes, TCP/IP basics, and a wish to learn Linux networking (iptables or nftables, routing tables, network namespaces), enough to read a packet capture (as of 2026-12-22). Expect a discussion of TCP, Linux routing, overlapping addresses and how to change a live system safely [inferred from JD].",
  "Biggest gap: IPsec, BGP and Linux networking are new to you, and your AWS networking is partial (as of 2026-12-22). Honest answer: \"I have not run VPNs or BGP. I have built on Crossplane XRDs, Kubernetes, Helm and Terraform, which is what the new platform uses, and I am learning Linux networking now. Here is what I can already read in a TCP handshake capture.\"",
  "Why us: the team is moving an imperative Pulumi and Terraform VPN service onto Stratus, a declarative platform built on Crossplane and Kubernetes, and must move every live customer with no change on their side. That is your platform stack. Cloud subscriptions grew 20% in Q3 2026, and Appian raised its 2026 guidance on 2026-11-05. The job is in the McLean office and includes an on-call rotation."
 ],
 "steps": {
  "lead": "Typical: 3 stages. Reported times run from 11 days on average to 2 months (details below) [candidate reports only]. Corrected on 2026-12-23 (review): this line gave \"about 3 to 8 weeks [inferred from candidate reports]\"; the reports themselves give the wider range. Appian's guide for experienced hires, which says the steps may vary by team, lists a recruiter intro call; hiring manager, team and technical assessment interviews, in person at an office hub or on Google Meet, depending on the role; and a behavioral interview with an executive from outside the department you would join, centered on Appian's values (published 2024-02-14, read 2026-12-23) [employer page]. Appian describes its Super Day only for interns and early career roles. Reported times: about two weeks (Technical Support, March 2023), 4 weeks (internship, January 2025, via a recruiter) and 2 months (intern, McLean, March 2025) [candidate reports only]. A Glassdoor summary of 7 software engineer interviews gave an average of 11 days, with stages one-on-one 28%, skills test 28% and background check 11%; which page it came from is unclear, so treat it with care [candidate reports only]. The only Appian cloud infrastructure reports are old: a Cloud Engineer in Reston (January 2016) and a Senior Cloud Engineer (September 2019) [candidate reports only]. Two newer reports for other roles touch networking and are used below only as signs: an Associate Solution Engineer (review dated 2024-11-11) with a networking and cloud knowledge test, and a Technical Support candidate (March 2023) asked about Linux commands, ports, IP addresses and DNS [candidate reports only]. Corrected on 2026-12-23 (review): source 33 was described as a cloud role from about 2019 (review RVW29366667, which could not be found); the search summaries tie the knowledge test to review RVW92723507, an Associate Solution Engineer.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "A call on your past work, motivation and proudest accomplishments (employer); one candidate had a video interview with resume and HR questions plus one coding question (date not shown)",
    "A recruiter",
    "Background, why Appian, motivation, logistics"
   ],
   [
    "Online test",
    "No US report names one; Chennai campus and developer loops start with one (2 coding questions in one report; 5 mostly Java questions in 60 minutes on Glider AI, August 2025); an aggregator guide says experienced US hires often skip it and get a 45 to 60 minute remote live coding session, commonly on HackerRank (unverified; reading corrected 2026-12-23, see Online test)",
    "An engineer, if live",
    "Coding"
   ],
   [
    "Technical round(s)",
    "Appian's second stage: hiring manager, team and technical assessment interviews, in person or on Google Meet; reported: 1 or 2 live coding rounds at LeetCode easy to medium level, 45 minutes in the 2023 and 2025 reports",
    "The hiring manager, team members, engineers",
    "Algorithms, explaining your thinking, the impact of past work; networking and live-change judgment [inferred from JD]"
   ],
   [
    "Take-home",
    "Not reported",
    "",
    ""
   ],
   [
    "Final round: values interview with an executive",
    "A behavioral interview centered on Appian's values, in person or on Google Meet; interns and new grads instead report a \"superday\" in McLean with coding, behavioral sessions and a short executive talk (2024 and 2025 where dated)",
    "An executive from outside the department you would join",
    "Excellence and Intensity, your stories, motivation"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The docs say Appian Cloud uses LibreSwan today, and the posting mentions Libreswan and strongSwan. Will the VPN pods on Stratus keep LibreSwan, and how does each pod get its IPsec and BGP configuration?",
  "The docs reserve 172.30.0.0/24 and 172.31.0.0/24 and offer NAT or DNS-based routing when addresses clash. How does the new design tell overlapping networks apart: namespaces per tenant, NAT, or something else?",
  "Today an active tunnel fails over to a passive one. On Kubernetes, is the plan to hand a tunnel to a standby pod before a node drains, and how long a blip is acceptable?",
  "Customers allow-list Appian's public IPs and need weeks to change them. Are Elastic IPs moved between nodes, or is there a fixed NAT layer in front?",
  "GovCloud limits customer blocks to /24. Does GovCloud migrate last or on its own track, and what is the rollback plan per customer?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "live LeetCode easy to medium rounds are the most reported part."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the last stage is a values interview, Appian's prep list asks each story's outcome, teamwork, what you would change and what you learned, and STAR questions drill down."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "the last stage is a behavioral interview with an executive from outside the department; interns also report a short executive talk."
  },
  {
   "tier": "more",
   "ids": [
    "tcp"
   ],
   "why": "TCP/IP basics are required, and the handshake is what you read in a packet capture."
  },
  {
   "tier": "more",
   "ids": [
    "ip"
   ],
   "why": "TCP/IP basics are required; /16 and /24 blocks, reserved ranges and overlapping addresses."
  },
  {
   "tier": "more",
   "ids": [
    "hybrid"
   ],
   "why": "the team's domain; it covers IKE and IPsec phases, BGP basics, \"tunnel up, nothing flows\" and overlapping ranges."
  },
  {
   "tier": "more",
   "ids": [
    "linux-net"
   ],
   "why": "routes, iptables and nftables on the server itself; a Technical Support loop (March 2023) was asked terminal commands for opening ports."
  },
  {
   "tier": "more",
   "ids": [
    "net-tools"
   ],
   "why": "packet captures are named; tcpdump and the other tools for one-sided debugging."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "basic Kubernetes is required; node drains matter for pods that hold tunnels."
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ],
   "why": "changing a live system with staged rollouts and a way back is required."
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ],
   "why": "the networking will go past what you know, and the posting wants learners."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "\"why Appian\" is a reported question, and the recruiter call covers your motivation."
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ],
   "why": "\"what you know about Appian\" is a reported question (date not shown); it builds a one-minute answer on how the employer earns its money, one number with its date and one change from 2025 or 2026."
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ],
   "why": "keeping tenants apart on shared gateways."
  },
  {
   "tier": "more",
   "ids": [
    "vpc"
   ],
   "why": "Elastic IPs and ENIs for fixed egress."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "metrics, logs, alerts and SLOs are a duty."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "the on-call rotation."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "AI coding tools are a required qualification."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "design reviews and design notes are duties, and senior reports had a design question."
  },
  {
   "tier": "more",
   "ids": [
    "design-infra"
   ],
   "why": "design notes, the observability stack, capacity scaling and moving live customers are named duties; its metrics pipeline and fleet rollout designs are the nearest practice; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "dns"
   ],
   "why": "each VPN pod configures DNS, and DNS-based routing is one fix for address conflicts; the posting says it will teach DNS, and a Technical Support loop (March 2023) was asked to explain it."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer about Prometheus, Grafana, Pulumi, Libreswan and strongSwan, which the posting names and your CV does not; its worked examples are support and sales tools."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "the posting asks for Go or Python; Python covers it, but be ready for \"do you know Go?\"."
  },
  {
   "tier": "less",
   "ids": [
    "http"
   ],
   "why": "a Senior Software Engineer was asked how HTTP and HTTPS work (date not shown)."
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ],
   "why": "SQL was tested in Chennai campus loops (2024 and 2025) and an Associate Solution Engineer loop (2024), not in US software engineer reports; the posting does not name it."
  },
  {
   "tier": "less",
   "ids": [
    "linux-inside",
    "linux-net"
   ],
   "why": "covers its network side; strace and /proc help when you see only one end of a problem [inferred]; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "gcp"
   ],
   "why": "one cloud role's report asked about GCP or cloud experience (date not shown); the posting names AWS only."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "no US report names an online test, but Chennai campus loops start with one; ask the recruiter which test, if any."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
   ],
   "why": "added 2026-12-23 (review): an aggregator says the live coding session is commonly on HackerRank (unverified); if the recruiter names it, this covers how the platform scores and what it tracks."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "one change for that answer: it names Appian among the seat-priced employers that the 2026 seat compression touches. The posting names no pricing or revenue measure."
  },
  {
   "tier": "less",
   "ids": [
    "ind-gov"
   ],
   "why": "the service also runs in GovCloud, the AWS Regions built for US government agencies and regulated customers, so some customers are likely public sector [inferred]; the posting names no budget, contract or federal rule."
  }
 ],
 "missing": [
  "Running IPsec yourself on Linux with Libreswan or strongSwan, BGP daemons such as FRR or Bird, and policy-based versus route-based tunnels. Appian Cloud runs LibreSwan, and static VPN uses policy-based tunnels; the `hybrid` topics on IKE and BGP describe AWS Site-to-Site VPN only.",
  "Using Linux network namespaces, policy routing (ip rule with several route tables), NAT rules in iptables or nftables, and VRFs to keep customers with overlapping addresses apart. `linux-net` covers listening ports and firewall rules. Narrowed on 2026-12-23 (review): the site explains a network namespace only for containers, in a glossary term and in a support question on Docker's bridge and host network modes; no page covers ip rule, SNAT, DNAT or masquerade rules, or VRFs.",
  "Writing or running a Kubernetes controller, and Crossplane compositions and XRDs with their reconcile loops: the base of Stratus. The `k8s` page defines an operator (a controller loop for a resource type you add) and has a follow-up on how an operator differs from a controller, but nothing shows how to write one, and no page mentions Crossplane."
 ]
};
