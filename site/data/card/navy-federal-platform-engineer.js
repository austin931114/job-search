// Written by tools/card-digest.js from career-data/interview-prep/navy-federal-platform-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["navy-federal-platform-engineer"] = {
 "first": [
  "k8s-bad",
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
  ]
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
    "azure"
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
    "monitoring"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "otel"
   ]
  },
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
    "lb",
    "dns"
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
    "docker",
    "pipeline",
    "release"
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
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "rounds-devops"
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
    "ind-how"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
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
    "load",
    "design-cloud",
    "survive",
    "ecs-eks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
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
    "ind-fin"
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
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ]
  }
 ]
};
