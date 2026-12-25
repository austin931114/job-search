// Written by tools/card-digest.js from career-data/interview-prep/appian-software-engineer-ii-customer-networking.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["appian-software-engineer-ii-customer-networking"] = {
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
    "",
    "Not reported"
   ],
   [
    "Final round: values interview with an executive",
    "A behavioral interview centered on Appian's values, in person or on Google Meet; interns and new grads instead report a \"superday\" in McLean with coding, behavioral sessions and a short executive talk (2024 and 2025 where dated)",
    "An executive from outside the department you would join",
    "Excellence and Intensity, your stories, motivation"
   ]
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ip"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hybrid"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-net"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "net-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s-self"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vpc"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-infra"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "http"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "linux-inside"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "gcp"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-gov"
   ]
  }
 ]
};
