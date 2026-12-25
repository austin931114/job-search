// Written by tools/card-digest.js from career-data/interview-prep/alarmcom-devops-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["alarmcom-devops-engineer"] = {
 "first": [
  "pipeline",
  "k8s-bad"
 ],
 "short": [
  "The evidence is thin. After two searches, no DevOps report exists at Alarm.com (as of 2026-12-23). The nearest, a Build and Release Engineer report from September 2024, says positive experience and average difficulty, offer declined, and shows no questions [candidate reports only]. The loop below is pieced together from software, device, embedded and quality engineer reports and the posting.",
  "What decides it: pipeline and troubleshooting depth. The posting reads like build and release work more than SRE work: CI/CD pipelines, Terraform, Kubernetes on RKE2 and AKS with ArgoCD, Grafana alerts, escalations from engineering teams, and on-call after ramp-up (as of 2026-12-22). Pipeline design and troubleshooting stories matter more than algorithm practice [inferred from JD].",
  "The one test to practice: a short script, out loud, because code can come early. A 2024 Tysons technical interview with two interviewers asked how the internet works and one coding problem from each interviewer, the first in C++ (probably a device engineer intern loop), and HackerRank appears in Alarm.com software and device engineer loops from 2019 to 2025, once as a timed 90-minute test rated difficult [candidate reports only]. No DevOps report confirms a test, so ask the recruiter, and practice parsing a log in Bash and in Python. Corrected on 2026-12-23 (review): this bullet said a May 2024 phone screen held the two coding questions; the review text has one problem from each of two interviewers and the month March 2024, so it was not a recruiter screen.",
  "Biggest gap: Jenkins, Bamboo, ArgoCD, RKE2, Grafana, PowerShell and Windows Server are not in the CV (as of 2026-12-22). Honest answer: \"I build CI/CD in GitHub Actions and run Kubernetes with Helm and Terraform on Azure. I have not run Jenkins or ArgoCD in production, and here is how what I know maps onto them.\"",
  "Why us: there are two openings for this exact job, posted 2026-10-19 and 2026-12-02, so the Tooling Team is likely growing [inferred from JD]. The team serves 1,150 research and development staff (as of 2025-12-31), and the acquired businesses (OpenEye, CHeKT, CellGate) run on their own for now, with integration planned later. The job is in Tysons, 4 days a week in the office; the application form asks you to agree to that, so give the same answer you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git).",
  "Plan for a behavioral last round: a Software Engineer II loop ended with behavioral questions from some company directors on culture fit and leadership potential (the page shows both March 2024 and May 2025), another loop ended with a video interview with a director on your resume and behavioral questions (date not shown), and a web development loop also ended with a behavioral interview [candidate reports only, 3]. Bring one story about leading without authority and one about a hard call [inferred from these reports]."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter or phone screen",
    "Phone; 15 minutes in a 2024 device engineer intern report; 30 minutes with a software engineering team lead in another (date not shown)",
    "A recruiter, or an engineer",
    "Background, office rule, pay; possibly high-level technical questions and how you use AI"
   ],
   [
    "Online test",
    "HackerRank, timed (90 minutes in a June 2025 software engineer report), or online coding at LeetCode easy to medium level; language set by role, such as C++ for a device intern",
    "None",
    "Coding"
   ],
   [
    "Hiring manager screen",
    "Not reported for DevOps; in other roles, a first phone call with the hiring manager, then an interview with the function's director, or a manager interview before a panel (dates not shown)",
    "Likely the Tooling Team manager [inferred from JD]",
    "Pipelines you built, troubleshooting, working with other teams"
   ],
   [
    "Technical rounds",
    "2 or 3 interviews; software engineers report online interviews with team members, then an onsite day; embedded and intern loops used a whiteboard and back-to-back interviews, one with a coding problem from each of two interviewers (2024)",
    "Tooling Team engineers [inferred from JD]",
    "CI/CD, Terraform, Kubernetes, ArgoCD, Grafana, scripting, troubleshooting [inferred from JD]; threads and concurrency, and how the internet works, in other loops"
   ],
   [
    "Take-home",
    "Not reported; the research could not confirm one either way",
    "",
    "",
    "Not reported"
   ],
   [
    "Panel or final round",
    "Possibly the onsite day in Tysons; a Software Engineer II loop (March 2024 or May 2025) and a web development loop ended with a behavioral interview, and another loop with a video interview with a director; an intern loop had a behavioral and a technical interview back to back, 45 minutes each",
    "Team members; directors in two reported final rounds",
    "Behavior, culture fit, leadership potential, communication"
   ]
  ]
 },
 "ask": [
  "The posting names both RKE2 and AKS, and the 10-K describes network operations centers in Phoenix and Ashburn. Which workloads run on self-managed RKE2 and which on AKS, and is anything moving between them?",
  "Jenkins, Bamboo and GitHub Actions are all listed. Which are live today, and is there a plan to consolidate?",
  "With ArgoCD and a separate Release Management group, who approves promotion to production, and how does that show up in Git?",
  "On-call starts after ramp-up. How long is ramp-up, how many people share the rotation, and what were the most common escalations last quarter?",
  "CellGate, OpenEye and CHeKT run on their own for now. Does the Tooling Team expect to bring their build and release work onto the shared pipelines?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ci"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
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
    "terraform"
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
    "monitoring"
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
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "boot",
    "process",
    "disk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "open"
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
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "os"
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
    "worktools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "postmortem"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why-that"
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
    "design-infra"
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
    "cfn"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ]
  }
 ]
};
