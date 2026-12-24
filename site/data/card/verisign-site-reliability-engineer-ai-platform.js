// Written by tools/card-digest.js from career-data/interview-prep/verisign-site-reliability-engineer-ai-platform.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["verisign-site-reliability-engineer-ai-platform"] = {
 "first": [
  "k8s",
  "boot",
  "terraform",
  "dns"
 ],
 "short": [
  "What decides this job: running a new team's on-premises AI and LLM platform on Kubernetes: clusters in development, QA and production, maintenance under change management, user onboarding and access, runbooks, CI/CD, Ansible automation (required) and alert response with other teams (as of 2026-12-23). The bar is lower than the sister Kubernetes SRE posting's: 2+ years and $89,900 to $121,700 base plus bonus, against 8+ years.",
  "No SRE report exists, so every step is borrowed from other Verisign roles (as of 2026-12-23; to) [candidate reports only]. Ask the recruiter for this team's rounds; one report says the process differs by department.",
  "The one exercise to practice: DNS out loud. Reports asked how DNS works (an intern, 2022) and how a resolver works (older reports), and none goes deeper [candidate reports only]. The Software Engineer II account with zone transfers, DNSSEC and key rotation is on an AI interview-practice site, not Glassdoor, so it is not counted (as of 2026-12-23). Practice: how a resolver finds an answer, from the root to the.com servers Verisign runs; then the deeper chain the employer invites: a zone transfer, a signed name that returns SERVFAIL, what breaks if a resolver misses a key rollover, how TTLs and negative caching hide a fix [inferred from JD].",
  "Ansible: required and not on your CV. Before the screen, write a playbook that sets up a RHEL node (users, packages, a systemd service, an SELinux context), run it in check mode, then twice to show the second run changes nothing. Answer: \"Not at work yet. I ran Kubernetes with Helm at Volvo Cars and wrote Terraform on Azure, and I built this playbook to learn Ansible.\"",
  "Checks come after an offer: references, criminal record and other background checks, and a credit check where the role needs it (as of 2026-12-23).",
  "Hybrid in Reston: the form requires living within 70 driving miles (as of 2026-12-23), and the 10-K says most staff are in the office at least two days a week (as of 2026-02-05). On-call: both Kubernetes SRE postings (Reston and Switzerland) name a 24x7 tier 2/3 rotation; this one names only alert response (as of 2026-12-23). Ask.",
  "Timed coding: no reports either way for SRE; software, intern and campus loops from 2024 to 2026 used easy to medium LeetCode-style problems [candidate reports only]. Do one light session."
 ],
 "steps": {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "process",
    "boot",
    "disk",
    "load",
    "linux-logs",
    "linux-net"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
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
    "method",
    "monitoring",
    "incident",
    "postmortem"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline",
    "git",
    "rounds-devops",
    "project",
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "patch"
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
    "open",
    "docker",
    "scripts"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tcp",
    "tls",
    "lb",
    "firewalls",
    "net-tools",
    "release",
    "design-infra",
    "iam",
    "signin",
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hw",
    "pm-risk",
    "explain",
    "ai-tools",
    "ready",
    "why-that",
    "recruiter",
    "questions",
    "hire-pay",
    "aws-core"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "gpu"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};
