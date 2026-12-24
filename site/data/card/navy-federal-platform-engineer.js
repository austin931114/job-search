// Written by tools/card-digest.js from career-data/interview-prep/navy-federal-platform-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["navy-federal-platform-engineer"] = {
 "id": "navy-federal-platform-engineer",
 "employer": "Navy Federal Credit Union",
 "title": "Platform Engineer",
 "tracker": 40,
 "score": "3.7",
 "status": "Applied",
 "job": "devops",
 "line": "Navy Federal's own steps: apply (a test only if a link came after you applied), a recruiter screen, interviews with the hiring manager and team (several rounds possible; the stage takes about 2 to 3 weeks), then a verbal offer, a letter and a background check. 2025 reports for other Vienna technical jobs describe a recruiter call, sometimes a video call with one team member, then a panel of three or four mixing technical and behavioral questions, up to about 3 months in all (candidate reports only; none for a platform job). The posting has closed; your application is in.",
 "risk": "the core duty is running and repairing AKS clusters, and report 040 finds cluster administration depth and scale numbers the weakest part of the match, so the question whether your past clusters were AKS, and how big they were, needs a true and exact answer.",
 "first": [
  "k8s-bad",
  "k8s",
  "azure"
 ],
 "short": [
  "The posting stopped taking applications at the end of 2026-12-22, Eastern time: its end time was 2026-12-23 05:00 UTC, and on 2026-12-23 the job feed had no record of it and the job page said the job is no longer available (as of 2026-12-23). Your application from 2026-12-18 is already in.",
  "What decides it: a recruiter screen, then interviews with the hiring manager and team, often a panel of three or four mixing technical and behavioral questions (as of 2026-12-23;; 2025 reports in) [candidate reports only, 3 of 5].",
  "Practice this, out loud: \"After an AKS upgrade, some pods are Pending and users get 502 errors through the ingress.\" Give your checks in order (events, node status, resource requests, ingress logs, DNS), what each result would mean, and how you would roll back.",
  "Biggest gaps (report 040): cluster administration depth, scale numbers, Kubernetes networking and storage, RBAC, Azure DevOps, Bicep, Prometheus and Grafana. Honest answer: name the clusters you ran and at what size, only as they were, then show you know the AKS way of doing each task.",
  "Rule for every round: Navy Federal asks candidates to avoid AI tools or other outside help during interviews (as of 2026-12-23).",
  "\"Why us\": the platform runs \"large-scale, business-critical applications\" for more than 15 million members (as of 2026-12;; as of 2026-05), and Navy Federal ranked No. 4 among large employers on Computerworld's 2026 Best Places to Work in IT (as of 2026-01)."
 ],
 "steps": {
  "lead": "Typical: a recruiter screen, then one or two interviews (as of 2025) [candidate reports only, 3 of 5]; the employer says the interview stage \"can typically take about 2-3 weeks\" and may have several rounds (as of 2026-12-23); 2025 reports from Vienna ran up to about 3 months (as of 2025) [candidate reports only, 1 of 5].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Online assessment",
    "Only if the posting needs one; the link comes after you apply and must be done before the application counts",
    "Nobody",
    "Not reported for technical jobs"
   ],
   [
    "Recruiter screen",
    "Phone",
    "Talent Acquisition recruiter",
    "Qualifications, interest, schedule"
   ],
   [
    "Team or hiring manager interview",
    "Microsoft Teams video or phone",
    "Hiring manager or one team member",
    "Your Kubernetes and cloud work"
   ],
   [
    "Panel",
    "Teams or on site in Vienna; \"multiple rounds\" possible",
    "Hiring manager and team; 3 or 4 people in reports",
    "Technical and behavioral, mixed"
   ],
   [
    "Offer and background check",
    "Verbal offer, then a letter by email; check of employment, education, criminal and credit history",
    "Recruiter, onboarding team",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "How many AKS clusters and nodes does the team run, and how do you roll an upgrade across them?",
  "Is GitOps in place today, or do changes still go through Azure DevOps pipelines with Helm?",
  "Which monitoring is primary: Azure Monitor and Log Analytics, Prometheus and Grafana, or Dynatrace?",
  "What was the last major platform incident, and what changed after the review?",
  "How is the work split between Vienna and Pensacola, and is there an on-call rotation?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
   ],
   "why": "troubleshooting pods and nodes is the core duty."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "architecture, scheduling, storage and networking are named."
  },
  {
   "tier": "more",
   "ids": [
    "k8s-self"
   ],
   "why": "upgrades, patching and node pools are named; its AKS column says who runs upgrades and that node images come weekly and must be applied within 90 days."
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ],
   "why": "AKS, Azure networking and Azure Monitor are named."
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ],
   "why": "named with Bicep."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "Prometheus, Grafana and Azure Monitor are named."
  },
  {
   "tier": "more",
   "ids": [
    "otel"
   ],
   "why": "Dynatrace, which the posting names among its monitoring tools."
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "postmortem"
   ],
   "why": "incidents and root cause are named."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "the way to answer every troubleshooting question."
  },
  {
   "tier": "more",
   "ids": [
    "lb",
    "dns"
   ],
   "why": "ingress, load balancing and DNS are named."
  },
  {
   "tier": "more",
   "ids": [
    "linux-net"
   ],
   "why": "node and pod networking."
  },
  {
   "tier": "more",
   "ids": [
    "docker",
    "pipeline",
    "release"
   ],
   "why": "containers, CI/CD and safe upgrades are named."
  },
  {
   "tier": "more",
   "ids": [
    "iam"
   ],
   "why": "RBAC and identity are named."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "scripting is named."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "rounds-devops"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro"
   ],
   "why": "the guide asks for an elevator pitch about you, your goals and how you will contribute."
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ],
   "why": "the guide's top tip is to know what sets Navy Federal apart from other financial firms."
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ],
   "why": "Navy Federal asks you to avoid AI tools in interviews."
  },
  {
   "tier": "less",
   "ids": [
    "git"
   ],
   "why": "GitOps is named; know branches and pull requests."
  },
  {
   "tier": "less",
   "ids": [
    "load",
    "design-cloud",
    "survive",
    "ecs-eks"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way at Navy Federal."
  },
  {
   "tier": "less",
   "ids": [
    "design-infra"
   ],
   "why": "rolling a change across a fleet in waves, as for an AKS upgrade across many clusters."
  },
  {
   "tier": "less",
   "ids": [
    "ind-fin",
    "ind-how"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "only if a test link came after you applied; the FAQ says it must be done before the application counts."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the posting gives the range; give the same number as on the form."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "the guide asks for a thank-you email to the recruiter the next day."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "the start waits on a check of employment, education, criminal and credit history."
  }
 ],
 "missing": [
  "the steps of an AKS node image upgrade and node surge settings, because the posting names upgrades, patching and node pools. Now on the site: Azure Pipelines (stages, jobs, agents, service connections), Bicep (no state file, what-if), AKS system and user node pools, AKS version support and its automatic upgrades from June 1, 2027, Azure Monitor with Log Analytics and managed Prometheus and Grafana, and the end of Ingress NGINX patches on AKS, in the topic \"Azure for a DevOps or platform job: AKS, Pipelines and Bicep\" in Azure operations; drains, version skew and PodDisruptionBudgets in the topic \"Drains, upgrades and disruption budgets\" in Kubernetes: how it works."
 ]
};
