// Written by tools/card-digest.js from career-data/interview-prep/verisign-site-reliability-engineer-ai-platform.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["verisign-site-reliability-engineer-ai-platform"] = {
 "id": "verisign-site-reliability-engineer-ai-platform",
 "employer": "Verisign",
 "title": "Site Reliability Engineer, AI Platform",
 "tracker": 39,
 "score": "3.7",
 "status": "Applied",
 "job": "devops",
 "line": "recruiter or HR screen, hiring manager, one or two technical rounds with engineers, a director, then checks after the offer; 3 to 5 conversations over about 4 weeks to 2 months [candidate reports only].",
 "risk": "Ansible is required and is not on your CV; build a small playbook before the screen.",
 "first": [
  "k8s",
  "linux-short",
  "terraform",
  "dns"
 ],
 "short": [
  "What decides this job: running a new team's on-premises AI and LLM platform on Kubernetes: clusters in development, QA and production, maintenance under change management, user onboarding and access, runbooks, CI/CD, Ansible automation (required) and alert response with other teams (as of 2026-12-23). The bar is lower than the sister Kubernetes SRE posting's: 2+ years and $89,900 to $121,700 base plus bonus, against 8+ years.",
  "No SRE report exists, so every step is borrowed from other Verisign roles (as of 2026-12-23; to) [candidate reports only]. Ask the recruiter for this team's rounds; one report says the process differs by department.",
  "The one exercise to practice: DNS out loud. Reports asked how DNS works (an intern, 2022) and how a resolver works (older reports), and none goes deeper [candidate reports only]. The Software Engineer II account with zone transfers, DNSSEC and key rotation is on an AI interview-practice site, not Glassdoor, so it is not counted (as of 2026-12-23). Practice: how a resolver finds an answer, from the root to the.com servers Verisign runs; then the deeper chain the employer invites: a zone transfer, a signed name that returns SERVFAIL, what breaks if a resolver misses a key rollover, how TTLs and negative caching hide a fix [inferred from JD].",
  "Ansible: required and not on your CV. Before the screen, write a playbook that sets up a RHEL node (users, packages, a systemd service, an SELinux context), run it in check mode, then twice to show the second run changes nothing. Answer: \"Not at work yet. I ran Kubernetes with Helm at Volvo Cars and wrote Terraform on Azure, and I built this playbook to learn Ansible.\"",
  "No citizenship, clearance or export-control wording appears in any of Verisign's 19 postings; checks come after an offer: references, criminal record and other background checks, and a credit check where the role needs it (as of 2026-12-23).",
  "Hybrid in Reston: the form requires living within 70 driving miles (as of 2026-12-23), and the 10-K says most staff are in the office at least two days a week (as of 2026-02-05). On-call: both Kubernetes SRE postings (Reston and Switzerland) name a 24x7 tier 2/3 rotation; this one names only alert response (as of 2026-12-23). Ask.",
  "Timed coding: no reports either way for SRE; software, intern and campus loops from 2024 to 2026 used easy to medium LeetCode-style problems [candidate reports only]. Do one light session."
 ],
 "steps": {
  "lead": "Typical: 3 to 5 conversations over about 4 weeks to 2 months for experienced hires (4 weeks for a Herndon software engineer in July 2024, about 1 month for another in November 2024, about 2 months for an older networking-heavy loop); a 2024 university hire took about 3 months (as of 2026-12-23) [candidate reports only]. Verisign publishes no hiring steps (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter or HR screen",
    "Call",
    "Recruiter",
    "Office days, the 70-mile rule, pay, Ansible, why Verisign"
   ],
   [
    "Hiring manager",
    "Online (software engineer, November 2024)",
    "Hiring manager",
    "Platform work, onboarding, runbooks, change windows"
   ],
   [
    "Technical, 1 or 2 rounds",
    "Video or onsite",
    "Engineers",
    "Linux, Kubernetes, Ansible, networking, DNS; light coding possible"
   ],
   [
    "Director",
    "Not reported",
    "A director",
    "Technical and behavioral mix, projects, judgment"
   ],
   [
    "After the offer",
    "Checks",
    "None",
    "References, criminal record, background, credit if required"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The Kubernetes SRE posting describes bare-metal clusters with Kyverno, GitOps and monthly patching. Does the AI platform share them or run its own GPU clusters, and what serves the models?",
  "Both Kubernetes SRE postings name a 24x7 tier 2/3 rotation; this one names alert response only. Will this role join a rotation, at what tier, and how is it paid?",
  "The 10-K says most staff are in the office at least two days a week. Which days does this team keep?",
  "This is a new team. What must the platform deliver in its first six months, who are its first users, and how will you know it works?",
  "Where does Ansible sit next to GitOps here (node builds, GPU drivers, RHEL settings), and how much is expected on day one? Spare: what data may go into the platform, and how are models vetted before they run?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "k8s",
    "k8s-bad"
   ],
   "why": "(it has a pod Pending on a GPU request)."
  },
  {
   "tier": "more",
   "ids": [
    "linux-short",
    "process",
    "boot",
    "disk",
    "load",
    "linux-logs",
    "linux-net"
   ],
   "why": "the posting requires Linux administration and desires RHEL."
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ],
   "why": "it holds the site's Ansible topic. The site tags Ansible Less important overall; for this job it is More important."
  },
  {
   "tier": "more",
   "ids": [
    "dns"
   ],
   "why": ", with its section on DNS at a company that runs DNS (zone transfers, DNSSEC, anycast). That section names Verisign but predates the 2026 KSK rollover."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "monitoring",
    "incident",
    "postmortem"
   ],
   "why": "alert response and problem isolation."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline",
    "git",
    "rounds-devops",
    "project",
    "stories"
   ],
   "why": "(the architecture drill, the director)."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "Verisign's line for \"What do you know about our industry?\": a registry paid a fee for each.com and.net name registered or renewed, 182.5 million names in Q3 2026, its renewal rate, and.web (added to the site 2026-12-23)."
  },
  {
   "tier": "less",
   "ids": [
    "net-short",
    "tcp",
    "tls",
    "lb",
    "firewalls",
    "net-tools",
    "docker",
    "release",
    "design-infra",
    "iam",
    "signin",
    "aicost"
   ],
   "why": "(what the platform's users weigh)."
  },
  {
   "tier": "less",
   "ids": [
    "hw",
    "hw-diag",
    "pm-risk",
    "explain",
    "scripts",
    "ai-tools",
    "ready",
    "why-that",
    "why",
    "recruiter",
    "questions",
    "hire-pay",
    "aws-core"
   ],
   "why": "(lowest; a 2017 systems engineer report asked AWS security questions,)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for SRE; one light session."
  }
 ],
 "missing": [
  "Serving LLMs on your own hardware: device plugins, model storage for many teams, quotas per team. The site now has inference servers (\"How a language model works\" in `ml`: prefill, decode, the KV cache, batching and vLLM's settings), and two cases in `k8s-bad`: \"The GPU job that nobody picks up\" (a GPU node's taint, and a Pod asking for nvidia.com/gpu) and \"The model server never finishes starting\" (a model file loaded over the network).",
  "Change management for platform work: `it-desk` now covers change windows, approvals and a rollback plan, for IT desk changes (\"Tickets, priorities and changes\"); patch cycles, and the same steps for a platform, are still missing.",
  "Bare-metal Kubernetes upkeep: `k8s` now has version upgrades (\"Drains, upgrades and disruption budgets\") and when to restore etcd from a snapshot (a follow-up in \"Pods, Deployments and what happens after apply\"); certificate rotation and admission policies such as Kyverno are still missing.",
  "Access lifecycle for an internal platform: onboarding, access reviews, offboarding. The site has onboarding and offboarding only for company apps with single sign-on, in the case \"Five thousand people, one sign-in\" (`design-access`), and `ind-sec` only names access reviews as audit evidence.- Registry and root zone primer: registry versus registrar (the site covers registrars only as where name servers are set, and `ind-sec` the registry's fee for each name), the root zone maintainer, KSK and ZSK, and the 2026 KSK rollover."
 ]
};
