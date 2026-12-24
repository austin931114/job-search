// Written by tools/card-digest.js from career-data/interview-prep/therapynotes-cloud-systems-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["therapynotes-cloud-systems-engineer"] = {
 "id": "therapynotes-cloud-systems-engineer",
 "employer": "TherapyNotes",
 "title": "Cloud Systems Engineer, Infrastructure",
 "tracker": 91,
 "score": "3.8",
 "status": "Applied",
 "job": "devops",
 "line": "an automated application screen (knock-out questions and Tofu Technologies verification and fraud checks), then, in engineering reports, an HR screen, a recorded behavioral video, a timed technical test of about 1.5 hours, and a manager or panel conversation; 3 days to 2 weeks in most reports.",
 "risk": "a timed technical test (multiple choice plus two coding problems, about 1.5 hours, in a 2026 developer report) whose cloud version is unknown, on top of tool gaps in Windows Server, PowerShell, Packer and Azure networking [candidate reports only for the test].",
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
  "lead": "Typical: four rounds in engineering reports, and the Cloud Engineer was told there are 4 rounds (as of 2025-03) [candidate reports only]. Process length: 3 days for a Lead Database Engineer (January 2025) and 2 weeks for a Software Engineer (September 2025) and a Senior Developer (January 2024) (search summaries); Indeed's summary says about two weeks (as of 2026-12-23) [candidate reports only]. Time to offer: not published.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "only a partial cloud loop is reported here."
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "azure"
   ],
   "why": "IaC with modules, review and pipelines on an Azure platform; the form screened on Kubernetes plus IaC."
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "k8s-bad"
   ],
   "why": "AKS."
  },
  {
   "tier": "more",
   "ids": [
    "vpc",
    "firewalls",
    "endpoints",
    "hybrid",
    "dns"
   ],
   "why": "private connectivity and resource discovery; these pages are written for AWS, so map each part to Azure."
  },
  {
   "tier": "more",
   "ids": [
    "survive",
    "db-copies"
   ],
   "why": "backup, recovery, restore tests and retention."
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "postmortem",
    "monitoring"
   ],
   "why": "on-call, Datadog, and learning from incidents."
  },
  {
   "tier": "more",
   "ids": [
    "otel"
   ],
   "why": "Datadog is the monitoring tool the posting names: traces, sampling and Datadog queries by name."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
   ],
   "why": "troubleshooting across layers."
  },
  {
   "tier": "more",
   "ids": [
    "linux-short",
    "process",
    "disk",
    "linux-logs",
    "os"
   ],
   "why": "RHEL and Windows Server."
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ],
   "why": "Windows Server and PowerShell are in the posting's stack: safe scripts, running them on many servers, and service accounts."
  },
  {
   "tier": "more",
   "ids": [
    "scripts",
    "tests",
    "oa-start",
    "oa-video"
   ],
   "why": "scripts, the timed test and the recorded video."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline",
    "git",
    "iam",
    "why-that"
   ],
   "why": "delivery as code, least privilege and auditability, and reasons for every choice."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health",
    "ind-how"
   ],
   "why": "for the one-minute answer to \"what do you know about us\"."
  },
  {
   "tier": "more",
   "ids": [
    "patch"
   ],
   "why": "patching Windows Server and RHEL without an outage, which the posting names."
  },
  {
   "tier": "more",
   "ids": [
    "vuln"
   ],
   "why": "vulnerability remediation is named in the posting: which findings to fix first, with KEV, EPSS and CVSS."
  },
  {
   "tier": "more",
   "ids": [
    "sec-frameworks"
   ],
   "why": "read \"Audit evidence from cloud work: what passes and fails\" for access reviews, patch records and restore tests under HIPAA and HITRUST."
  },
  {
   "tier": "less",
   "ids": [
    "health",
    "design-infra",
    "design-cloud",
    "load",
    "boot",
    "release",
    "docker"
   ],
   "why": "no reports either way."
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
   ],
   "why": "(the Tofu checks)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle",
    "langs"
   ],
   "why": "the developer test had two coding problems. If the recruiter says the cloud test includes C#, review C# basics first."
  }
 ],
 "missing": [
  "Packer, for building machine images.",
  "Spacelift, and OpenTofu as a daily tool.",
  "Azure networking specifics: Virtual WAN, Azure Firewall, hub-and-spoke and private DNS zones.",
  "Restore tests for Azure VMs and files. The site's restore-test text covers databases, and the record a restore test leaves for an auditor."
 ]
};
