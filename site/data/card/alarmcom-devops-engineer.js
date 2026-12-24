// Written by tools/card-digest.js from career-data/interview-prep/alarmcom-devops-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["alarmcom-devops-engineer"] = {
 "id": "alarmcom-devops-engineer",
 "employer": "Alarm.com",
 "title": "DevOps Engineer (JR106244)",
 "tracker": 110,
 "score": "3.8",
 "status": "Applied",
 "job": "devops",
 "line": "no DevOps report; Alarm.com engineering reports [candidate reports only] show possibly a HackerRank test, a recruiter or HR screen, a phone or video interview with an engineer or the hiring manager, 2 or 3 technical interviews ending in an onsite day in Tysons, and sometimes a final behavioral round with directors; about 2 to 5 weeks.",
 "risk": "the build and release tools the posting names and the CV lacks (Jenkins, Bamboo, ArgoCD, RKE2, Grafana, PowerShell, Windows Server), in a loop where coding can come early; map each one to a tool you have run, and practice a short log-parsing script out loud.",
 "first": [
  "pipeline",
  "k8s-bad",
  "k8s"
 ],
 "short": [
  "The evidence is thin. After two searches, no DevOps report exists at Alarm.com (as of 2026-12-23). The nearest, a Build and Release Engineer report from September 2024, says positive experience and average difficulty, offer declined, and shows no questions [candidate reports only]. The loop below is pieced together from software, device, embedded and quality engineer reports and the posting.",
  "What decides it: pipeline and troubleshooting depth. The posting reads like build and release work more than SRE work: CI/CD pipelines, Terraform, Kubernetes on RKE2 and AKS with ArgoCD, Grafana alerts, escalations from engineering teams, and on-call after ramp-up (as of 2026-12-22). Pipeline design and troubleshooting stories matter more than algorithm practice [inferred from JD].",
  "The one test to practice: a short script, out loud, because code can come early. A 2024 Tysons technical interview with two interviewers asked how the internet works and one coding problem from each interviewer, the first in C++ (probably a device engineer intern loop), and HackerRank appears in Alarm.com software and device engineer loops from 2019 to 2025, once as a timed 90-minute test rated difficult [candidate reports only]. No DevOps report confirms a test, so ask the recruiter, and practice parsing a log in Bash and in Python. Corrected on 2026-12-23 (review): this bullet said a May 2024 phone screen held the two coding questions; the review text has one problem from each of two interviewers and the month March 2024, so it was not a recruiter screen.",
  "Biggest gap: Jenkins, Bamboo, ArgoCD, RKE2, Grafana, PowerShell and Windows Server are not in the CV (as of 2026-12-22). Honest answer: \"I build CI/CD in GitHub Actions and run Kubernetes with Helm and Terraform on Azure. I have not run Jenkins or ArgoCD in production, and here is how what I know maps onto them.\"",
  "Why us: there are two openings for this exact job, posted 2026-10-19 and 2026-12-02, so the Tooling Team is likely growing [inferred from JD]. The team serves 1,150 research and development staff (as of 2025-12-31), and the acquired businesses (OpenEye, CHeKT, CellGate) run on their own for now, with integration planned later. The job is in Tysons, 4 days a week in the office; the application form asks you to agree to that, so give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git).",
  "Plan for a behavioral last round: a Software Engineer II loop ended with behavioral questions from some company directors on culture fit and leadership potential (the page shows both March 2024 and May 2025), another loop ended with a video interview with a director on your resume and behavioral questions (date not shown), and a web development loop also ended with a behavioral interview [candidate reports only, 3]. Bring one story about leading without authority and one about a hard call [inferred from these reports]."
 ],
 "steps": {
  "lead": "Typical: 3 to 5 steps over 2 to 5 weeks [inferred from JD and candidate reports]. Indeed says the process usually takes about two weeks (from 29 interviews; its medium difficulty comes from 36 and its favorable experience from 26, so the three counts belong to three measures), Glassdoor's Software Engineer page gives an average of 29 days against 27 for Alarm.com overall, and single reports say 3 to 5 weeks [candidate reports only]. Software Engineer stage mix (not company-wide), from Glassdoor's summary of 65 Software Engineer interviews: phone interview 30%, one-on-one 24%, skills test 13%, presentation 11%; 55% positive, difficulty 3 of 5 [candidate reports only]. One software engineer report gives the order as an online test, an HR screen, a phone interview, then 3 in-person interviews back to back; another had an onsite in Tysons of 5 interviews of about 30 minutes each (dates not shown) [candidate reports only]. After each interview the recruiter calls to schedule the next one, per one report. Likely loop: a recruiter or phone screen, possibly with an engineer, a hiring manager screen from the Tooling Team, possibly a HackerRank or scripting test, two or three technical interviews (one could be onsite in Tysons), a behavioral final round, then an offer [inferred from JD and candidate reports].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    ""
   ],
   [
    "Panel or final round",
    "Possibly the onsite day in Tysons; a Software Engineer II loop (March 2024 or May 2025) and a web development loop ended with a behavioral interview, and another loop with a video interview with a director; an intern loop had a behavioral and a technical interview back to back, 45 minutes each",
    "Team members; directors in two reported final rounds",
    "Behavior, culture fit, leadership potential, communication"
   ]
  ],
  "notes": []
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
   ],
   "why": "the core of build and release work; it includes the Jenkins, GitHub Actions and GitOps (Argo CD) topics."
  },
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
   ],
   "why": "debugging a failed rollout."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "RKE2 and AKS clusters; it includes Helm and node drains."
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ],
   "why": "state, plan and apply in CI, drift."
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ],
   "why": "deployments and the way back."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "Grafana dashboards and alerts."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "Bash or PowerShell scripting, and the likely test."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "troubleshooting escalations with limited direction."
  },
  {
   "tier": "more",
   "ids": [
    "linux-short"
   ],
   "why": "Windows Server or Linux administration is required, and Alarm.com engineering loops report Linux questions."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "the posting asks for a programming language, HackerRank tests appear in Alarm.com engineering loops, and one 2024 technical interview held a coding problem from each of two interviewers."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "HackerRank is the test platform named in Alarm.com engineering reports from 2019 to 2025."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "ask which test this team sends and its rules; one reported test ran 90 minutes."
  },
  {
   "tier": "more",
   "ids": [
    "open"
   ],
   "why": "a 2024 Alarm.com technical interview, probably for a device engineer intern, asked how the internet works."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "engineering loops end with a behavioral round, held by directors in two reports."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "Alarm.com reports describe a call or interview with the hiring manager before the final rounds; walk through one pipeline you built in depth and say why the Tooling Team."
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ],
   "why": "containers in build and release environments."
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ],
   "why": "Azure and AKS are named; its Azure topic covers AKS, ACR and Azure Pipelines."
  },
  {
   "tier": "more",
   "ids": [
    "os"
   ],
   "why": "Windows Server and PowerShell are named, with a topic on them for a Linux person; it also covers threads and race conditions, which came up in Alarm.com intern and embedded loops."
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
   "why": "a recent Alarm.com phone screen asked how you use AI; the posting does not name AI."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer about Jenkins, Bamboo, ArgoCD, RKE2 and Grafana, which the posting names and your CV does not; its worked examples are support and sales tools, not build tools."
  },
  {
   "tier": "less",
   "ids": [
    "postmortem"
   ],
   "why": "blameless reviews."
  },
  {
   "tier": "less",
   "ids": [
    "git",
    "pipeline"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "why-that"
   ],
   "why": "defending tool choices."
  },
  {
   "tier": "less",
   "ids": [
    "linux-inside",
    "linux-short"
   ],
   "why": "covers first; no Alarm.com report goes down to signals, file descriptors or strace; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "design-infra"
   ],
   "why": "the posting asks you to design pipelines, not systems; a 2024 onsite covered higher-level topics, but no report names an infrastructure design prompt."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-devops"
   ],
   "why": "how these loops run elsewhere."
  },
  {
   "tier": "less",
   "ids": [
    "cfn"
   ],
   "why": "the posting names Terraform for infrastructure as code and Azure or AWS as clouds, not CloudFormation; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ],
   "why": "for \"why us\": its practice question written for a DevOps engineer works out that 68% of Alarm.com's Q3 2026 revenue was SaaS and license revenue, so an outage or a bad release reaches many dealers' customers at once. The posting names no security industry topic; no reports either way."
  }
 ],
 "missing": [
  "RKE2, Rancher's Kubernetes that you run yourself, next to AKS: who runs the control plane, upgrades and etcd backups on RKE2. The site covers AKS in its Azure topic but never names RKE2 or Rancher; `worktools` gives only the way to answer about a tool you have not used.",
  "Atlassian Bamboo: build plans, stages and deployment projects. The posting lists it next to Jenkins and GitHub Actions; `pipeline` teaches those two and its terms cover GitLab CI, but no page covers Bamboo, and `worktools` does not cover build tools.",
  ".NET builds on Windows build agents (dotnet build or MSBuild, NuGet packages), if their builds are.NET, as the C#, PowerShell and Windows Server lines suggest [inferred from JD]. The site's Windows topic covers PowerShell commands and service checks, not builds.",
  "Test design for a connected device: how you would test a smart door lock or a video doorbell (normal use, battery and network loss, a firmware update, security), asked in Alarm.com quality engineer loops [candidate reports only]; the Tooling Team works with Quality Engineering. `pipeline` covers the test stages of a pipeline, and no page covers test design for a product."
 ]
};
