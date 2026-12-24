// Written by tools/card-digest.js from career-data/interview-prep/torc-robotics-application-integration-engineer-1.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["torc-robotics-application-integration-engineer-1"] = {
 "id": "torc-robotics-application-integration-engineer-1",
 "employer": "Torc Robotics",
 "title": "Application Integration Engineer 1",
 "tracker": 83,
 "score": "4.0",
 "status": "Applied",
 "job": "implementation",
 "line": "Torc's 2019 page (an older source) lists a recruiter phone screen, a technical stage that depends on the role, then on-site or Zoom interviews with team leads; a 2025 IT Specialist report (not re-read: blocked) had a recruiter video call, a one-hour hiring manager talk and two one-hour IT team interviews; about 3 to 4 rounds over 2 to 5 weeks [candidate reports only]; expect nothing before January (the application records say Torc is closed December 24 to January 3).",
 "risk": "HR, finance, CRM and identity system integrations and Ansible are core duties not on your CV, and a coding assessment of unknown format is possible.",
 "first": [
  "access-life",
  "design-connect",
  "api"
 ],
 "short": [
  "The closest report, for an IT Specialist, could not be re-read (blocked): a recruiter video call, a one-hour talk with the hiring manager, then two back-to-back one-hour interviews with IT team members, mostly situational and behavioral, over 4 weeks (as of 2025-03-28) [candidate reports only]. Expect nothing before early January: the application records say Torc is closed December 24 to January 3; the posting names only holiday closures (as of 2026-12-22).",
  "What decides it: whether you can design and support secure data flows between HR (HCM), finance (ERP), CRM and identity (IAM) systems, keep the data right, and look after IT's Ansible and GitHub tooling under a weekly change board (as of 2026-11-02).",
  "The one exercise [inferred from JD]: a new hire entered in the HR system needs accounts, groups and a cost center downstream. Design the flow; then handle a changed or late HR record; then remove access safely on the last day; then prove both systems agree. Torc asked a Technical Product Manager how to turn a business request into a user story (undated) [candidate reports only], so also state the flow as a user story with an acceptance test.",
  "Bring a project to present: a software loop included a presentation of past work (as of 2024-02) [candidate reports only], and Torc's page asks for work you are proud of (as of 2019-06-21). Use [Automation] Stampin' Up!: OAuth REST APIs into Azure Synapse, with checks that cut validation time 50 percent.",
  "Biggest gap: HCM, ERP, CRM and IAM integrations are missing from your CV, and Ansible is partial (GitHub Actions, Terraform, Crossplane) (as of 2026-12-22). Say so plainly, then bridge with your API integrations, ETL work and data integrity checks. Torc has posted Workday administration roles for finance and HR, so Workday is likely in scope (search summaries; as of 2026-12-23); confirm with the recruiter.",
  "Coding and AI: engineering roles may get a coding assessment (as of 2019-06-21); a Software Engineer 1 had an online test of multiple choice plus 4 LeetCode-style problems (as of 2025-02) [candidate reports only]. The IT Specialist report (not re-read: blocked) names no test, so ask this role's format and language. Torc's Candidate AI Policy (updated 2026-12-14) covers only its own AI resume matching, with people deciding and an opt-out; it is silent on candidates using AI, so ask first (as of 2026-12-23).",
  "For \"why us\": Torc, part of Daimler Truck, builds software for self-driving heavy trucks; it opened its first autonomous truck hub near Fort Worth in May 2025 and aimed to run driverless trucks on public roads before the end of 2026, with paying freight in 2027 (as of 2026-09-30). No source confirms the driverless public-road start as of 2026-12-23, so do not say it happened; ask what 2027 freight will need from Enterprise IT.",
  "Export control: the form's export question covers Cuba, Iran, North Korea, Syria and the Crimea, Donetsk and Luhansk regions (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: about 3 to 4 rounds; most reports took 2 to 5 weeks, Glassdoor's average is 27 days, and some candidates heard nothing after interviews (search summaries; as of 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application review",
    "Greenhouse; AI-assisted talent matching ranks resumes against requirements the team sets; people decide; opt-out gives a manual review",
    "Recruiters, hiring manager",
    "Fit to the posting"
   ],
   [
    "Recruiter screen",
    "Phone, background and an elevator pitch (2019 page); a brief video call about skills (IT Specialist, 2025, not re-read)",
    "Talent acquisition",
    "Background, interest in self-driving trucks"
   ],
   [
    "Technical stage",
    "Depends on role: a coding assessment, a live CodePair interview on HackerRank, a case presentation, or none (2019); multiple choice plus 4 LeetCode-style problems (Software Engineer 1, 2025); none named in the IT Specialist report (2025, not re-read)",
    "Not reported for IT",
    "APIs, integrations, scripting [inferred from JD]"
   ],
   [
    "Hiring manager interview",
    "One hour, conversational (IT Specialist, 2025, not re-read)",
    "Hiring manager",
    "Situational and behavioral questions; integration design, data integrity, GitHub and Ansible [inferred from JD]"
   ],
   [
    "Team interviews and culture round",
    "Two back-to-back one-hour interviews with IT team members, most questions repeated (IT Specialist, 2025, not re-read); culture interviews and a project presentation in some engineering loops (2021 to 2024); team leads review technical scores first (2019)",
    "IT team members; team leads",
    "Fit, working style, willingness to learn, interest in self-driving"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Which systems would I own first: Workday for people and finance, the identity platform, the CRM? Do you build integrations on an integration platform or in code?",
  "What are the most common integration tickets today, and how do you find a failure before a user does?",
  "How do Enterprise IT and Developer Experience split ownership of GitHub and Ansible: repository standards, approvals, audits?",
  "As Torc moves toward driverless freight in 2027, which new internal systems or integrations are coming, for example for hubs and fleet operations?",
  "What does the weekly change board look like, and what would a strong first six months in this role produce?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "keep systems in step and prove both agree, the heart of the job."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ],
   "why": "its Integration engineer part is the site's closest round guide for this job (as of 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ],
   "why": "integration tickets, errors and alerts."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "IAM integrations; its deeper reading covers SCIM."
  },
  {
   "tier": "more",
   "ids": [
    "pipes",
    "quality"
   ],
   "why": "ETL tools and data integrity are required."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "database best practices are required."
  },
  {
   "tier": "more",
   "ids": [
    "git",
    "terraform"
   ],
   "why": "GitHub administration, and Terraform's page has the site's Ansible section."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "project"
   ],
   "why": "the disagreement question and the project presentation."
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ],
   "why": "Workato, MuleSoft and Boomi, point to point against a hub, batch against events, and retries."
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ],
   "why": "joiner, mover and leaver flows from Workday into identity, a likely exercise."
  },
  {
   "tier": "more",
   "ids": [
    "it-desk",
    "incident"
   ],
   "why": "weekly change board meetings, and answering tickets, alerts and incidents, are named duties."
  },
  {
   "tier": "less",
   "ids": [
    "pipeline",
    "it-analyst",
    "iam",
    "websec",
    "patterns",
    "method",
    "reconcile",
    "why",
    "hire-auth",
    "hire-pay"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-data",
    "tests",
    "oa-start",
    "oa-code",
    "code-puzzle",
    "ai-tools"
   ],
   "why": "for the AI question."
  },
  {
   "tier": "less",
   "ids": [
    "market-torc"
   ],
   "why": "Level 4 trucks, hub-to-hub lanes, driver-out and the safety case, for \"why Torc\"."
  }
 ],
 "missing": [
  "HR to finance flows: how a hire, a job change or a departure reaches the finance systems.",
  "GitHub organization administration: rulesets, required reviews and audit logs. The site covers protected branches and code owners for GitLab."
 ],
 "market": "market-torc"
};
