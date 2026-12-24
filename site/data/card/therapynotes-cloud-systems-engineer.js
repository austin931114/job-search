// Written by tools/card-digest.js from career-data/interview-prep/therapynotes-cloud-systems-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["therapynotes-cloud-systems-engineer"] = {
 "first": [
  "terraform",
  "azure",
  "rounds-devops"
 ],
 "short": [
  "**Confirm remote first.** The posting says remote (as of 2026-12-18), and the form says it cannot hire people whose primary work location is in AK, CA, HI, MN, MT, ND, OK, PR, DC, WA or WY, so Virginia is allowed (as of 2026-12-22). Built In lists this job as \"In-Office or Remote\" (as of 2026-12-23). Ask the recruiter in the first minute.",
  "**No published process.** No hiring steps were found on the posting or the careers page (as of 2026-12-23). A software engineer describes four rounds: an HR screen of about 30 minutes, a recorded video with behavioral questions, a timed technical test (C# and.NET multiple choice plus two coding problems, about 1.5 hours), then a final conversation (as of 2026-07). The one Cloud Engineer had an HR screen, then the department manager, and was told there are 4 rounds (as of 2025-03) [candidate reports only].",
  "**Timed test flag.** Ask what the technical test covers for a cloud role and how long it is. If it follows the developer test, expect multiple choice plus two small coding problems in about 1.5 hours (as of 2026-07) [candidate reports only]. Practice short timed sets on Azure, Linux, networking and small scripts, and read Before any online test: the rules, the setup and the pace.",
  "**Automated screening.** The form requires consent to Tofu Technologies' verification and automated screening, \"a mandatory condition of consideration\" (as of 2026-12-23), plus required questions, one of them a short text on deploying and supporting Kubernetes with infrastructure as code (as of 2026-12-22). Tofu sells fraud checks (identity, location, proxy interviewers, deepfakes) and AI ranking of applicants (as of 2026-12-23). A Technical Lead report, not re-read (blocked), said it came down to an audio-based screening and an HR decision, and blamed AI tools like Tofu (as of 2026-11-18) [candidate reports only]. Be ready to expand on what you wrote (inference).",
  "**What decides it:** infrastructure as code with review and pipelines, Azure networking and private connectivity, backup and restore tests, patching Windows Server and RHEL, troubleshooting \"across multiple layers of a technology stack\", and on-call (as of 2026-12-18). Your Volvo platform work (Azure architecture, Terraform, Kubernetes, Helm, Crossplane) is the closest match.",
  "**Biggest gap and the answer:** Windows Server, PowerShell, Packer, Ansible, Spacelift, Datadog and Azure Virtual WAN and Firewall are not in your CV, and you have no on-call history (as of 2026-12-22). Say so, name the nearest tools you used (Terraform, Helm, Crossplane, GitHub Actions, Kubernetes logging and metrics), and show a hub-and-spoke network and a patching plan you have practiced.",
  "**Best \"why us\" fact:** a behavioral health EHR company founded in 2010 by a clinical psychologist and a web technologist (as of 2026-12-23) that earned a HITRUST AI security certification for the AI features in TherapyFuel in April 2026 (as of 2026-04-23). Audited controls likely mean your infrastructure work feeds audit evidence (inference)."
 ],
 "steps": {
  "rows": [
   [
    "Application screen",
    "Workable form: 3+ years, hands-on cloud, a Kubernetes and IaC text of at most 127 characters, work authorization, US residence, a primary work location outside the excluded list; consent to Tofu Technologies screening and fraud checks",
    "Nobody",
    "Basics, fraud checks"
   ],
   [
    "HR screen",
    "About 30 minutes (2026); an audio-based screening in a 2026 Technical Lead report (not re-read)",
    "HR",
    "Background; why you want to work here and what you know about us"
   ],
   [
    "Recorded video (developer reports)",
    "One-way, behavioral questions, about 30 minutes (2026)",
    "Nobody live",
    "Behavior"
   ],
   [
    "Timed technical test (developer reports)",
    "Multiple choice plus two coding problems, about 1.5 hours (2026); C# and.NET, or.NET or Python in 2022; cloud version not reported",
    "Nobody",
    "Technical basics"
   ],
   [
    "Manager or panel",
    "The Cloud Engineer met the department manager (2025); a 2022 developer met the development manager and 2 developers; another report had a one-hour video call with two managers",
    "Manager, engineers",
    "Experience, situations"
   ],
   [
    "Final",
    "A final conversation; the CTO in a 2022 offer",
    "Leadership",
    "Fit"
   ]
  ]
 },
 "ask": [
  "\"What is the split today between Windows Server and RHEL, and between virtual machines and AKS, and where is the platform heading next year?\"",
  "\"How is the Azure network laid out, with Virtual WAN hubs and Azure Firewall, and what was the hardest connectivity problem the team solved recently?\"",
  "\"How do Terraform or OpenTofu changes flow through Spacelift: who approves a plan, and how do you catch drift?\"",
  "\"How often do you run restore tests, and what recovery targets do you hold for patient data, especially with HITRUST audits?\"",
  "\"What does on-call look like: how many people share it, how often does it page, and how do incidents turn into backlog work?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-devops"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "azure"
   ]
  },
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
    "vpc",
    "firewalls",
    "endpoints",
    "hybrid",
    "dns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "survive",
    "db-copies"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "postmortem",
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
    "method",
    "patterns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "boot",
    "process",
    "disk",
    "linux-logs",
    "os"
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
    "scripts",
    "tests",
    "oa-start",
    "oa-video"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline",
    "git",
    "iam",
    "why-that"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-health",
    "ind-how"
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
    "vuln"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sec-frameworks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "health",
    "design-infra",
    "design-cloud",
    "load",
    "release",
    "docker"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "risk",
    "tls",
    "net-tools",
    "it-desk",
    "why",
    "questions",
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle",
    "langs"
   ]
  }
 ]
};
