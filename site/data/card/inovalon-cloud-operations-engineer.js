// Written by tools/card-digest.js from career-data/interview-prep/inovalon-cloud-operations-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["inovalon-cloud-operations-engineer"] = {
 "first": [
  "incident",
  "postmortem",
  "method"
 ],
 "short": [
  "What decides this loop [inferred from JD]: hands-on AWS operations, told through real incidents. The posting names AWS networking, storage and security; Terraform; CI/CD in Azure DevOps or Azure Pipelines; Python, PowerShell or Linux shell; observability, with SLOs, SLIs and error budgets preferred; incident response and an on-call rotation that covers evenings, weekends and holidays; Windows and Linux; backup, disaster recovery and cost (as of 2026-12-18). No report covers this kind of role at Inovalon; no reports either way.",
  "The one thing to practice: talk through a 2 a.m. outage from the first alert to the review: how bad it is, stop the damage, find the cause, send updates in line with the SLA, then a blameless review with actions that someone owns. Then review a Terraform plan for a VPC out loud (report 075).",
  "Biggest gaps: AWS was secondary to Azure in your work, and Windows, PowerShell, Azure DevOps and on-call are not in your CV (report 075). Honest answer: say so, then show depth where you have it (Terraform, Kubernetes, CI/CD, Python automation) and how you would learn the rest.",
  "Ask early: which level the loop is for, how the on-call rotation works, and whether the 40-mile office rule applies to you (see above).",
  "Why us: Inovalon's platform serves more than 50,000 organizations across providers, payers, pharmacies and life sciences (as of 2025-08). In November 2026 it agreed to buy DrFirst, which brings e-prescribing, 270+ EHR interfaces and 71,000 pharmacies (as of 2026-11-11). More connections make steady cloud operations matter more [inferred]."
 ],
 "steps": {
  "rows": [
   [
    "HR or recruiter screen",
    "One-on-one; length not reported",
    "HR",
    "Fit"
   ],
   [
    "Hiring manager talk",
    "Not reported; one 2024 candidate expected 30 minutes with the manager and got a technical interview with a contract engineer instead, camera off",
    "Hiring manager, or an engineer",
    "Experience and technical depth"
   ],
   [
    "Online test",
    "Codility, for an internship only; data structures, algorithms and APIs (topics only)",
    "None",
    "Coding"
   ],
   [
    "Technical round",
    "A 45-minute technical quiz with a principal engineer, camera off (Staff Software Engineer, 2024); a backend API task in JavaScript plus a debugging exercise (2025)",
    "Principal or senior engineer",
    "Technical depth and debugging"
   ],
   [
    "Panel",
    "Behavioral and resume-based technical questions (Bowie, undated); \"group panel interview\" is listed as a stage for software engineers; three interviews with three different team members (engineering manager, 2022-07)",
    "Several interviewers",
    "Behavior and depth on your CV"
   ]
  ]
 },
 "ask": [
  "The posting calls the person a Senior Software Reliability Engineer, while the pay band and years read mid-level. Which level is the loop for, and what does success in the first year look like?",
  "Pipelines run in Azure DevOps or Azure Pipelines and deploy to AWS. How do they get AWS credentials, and who owns the pipeline templates?",
  "Which SLOs exist today, and does a spent error budget change what the teams ship?",
  "How often does the on-call rotation come round, how many people share it, and what do the SLAs require?",
  "When DrFirst joins, will its systems move onto the same AWS platform, and will this team carry that work?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "incident",
    "postmortem"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "monitoring",
    "watch"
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
    "vpc",
    "firewalls"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "iam"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline",
    "azure"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "survive"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "os",
    "boot",
    "process",
    "disk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "risk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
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
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "cloud-cost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ready",
    "design-cloud"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "k8s",
    "docker",
    "ecs-eks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-devops"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-health"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "design-infra"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ]
  }
 ]
};
