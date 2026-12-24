// Written by tools/card-digest.js from career-data/interview-prep/chooch-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["chooch-forward-deployed-engineer"] = {
 "id": "chooch-forward-deployed-engineer",
 "employer": "Chooch",
 "title": "Forward Deployed Engineer - Inventory Control Tower",
 "tracker": 146,
 "score": "3.5",
 "status": "Applied",
 "job": "fde",
 "line": "not published, and no report exists for this job or the current team; expect (inferred) an intro call, a technical deep dive on Django, PostgreSQL and Helm, a practical exercise in an existing codebase, a customer scenario and a leadership talk; time to offer not reported (about two weeks for a 2022 interview for another job [candidate reports only, 1]).",
 "risk": "Django, DRF, Celery and TypeScript are must-haves that your CV lacks, so build a small Django, DRF and Celery practice app before the technical round, and settle how often you would travel on the first call.",
 "first": [
  "db-slow",
  "db-change",
  "code-read"
 ],
 "short": [
  "Evidence is thin. No candidate report exists for this job or for Chooch's current engineering team, in English or Mandarin, and none of Chooch's 11 Workable postings describes interview steps (as of 2026-12-23). Every step on this card is [inferred from JD].",
  "The job has two halves: take over an existing Django, React, Celery and PostgreSQL platform and ship on it with Helm releases on Kubernetes; and work directly with hospital supply-chain and IT staff on requirements, PAR and ERP integrations, and incidents (as of 2026-12-20).",
  "Practice, from the evaluation report: reading a PostgreSQL query plan and adding an index; rolling out a change to one hospital tenant behind a feature flag; Django models, DRF serializers and migrations; a Celery scheduled job; and one production incident you wrote up.",
  "Biggest gap: Django, DRF, Celery and TypeScript are not in your CV. Honest answer: \"Django is new to me. I have used SQLAlchemy and Alembic for the ORM and migrations, which carry over, and my strength is the delivery half: Kubernetes, Helm, CI/CD and Azure.\"",
  "Ask about travel on the first call: the posting leaves its frequency to the hiring process, and the tracker note says to withdraw if it is over about 30%.",
  "For \"why us\": Chooch's home page now leads with camera-based inventory tracking for hospital supply rooms (as of 2026-12-23), and Henry Schein began offering it to health systems in October 2026. Corrected on 2026-12-23 (review): this line said Chooch sells one product; its Solutions menu still lists vision AI for safety and security, manufacturing and remote patient monitoring."
 ],
 "steps": {
  "lead": "Typical: not published. The steps below are inferred, three to five rounds; time to offer not reported (as of 2026-12-23). The one candidate report, for an ML Ops job in Istanbul, describes an April 2022 interview: a friendly process that felt like a conversation, about two weeks long, ending in an offer the candidate declined [candidate reports only, 1; 2022 interview, a different job, may not apply]. Corrected on 2026-12-23: this card called it a 2022 review; a second search shows the review itself dated 2024-03-22, likely its posting date, for the April 2022 interview.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Intro call",
    "Not reported",
    "A recruiter or the hiring manager [inferred from JD]",
    "Background, travel, why this job"
   ],
   [
    "Technical deep dive",
    "Not reported",
    "Engineers or the hiring manager [inferred from JD]",
    "Django and DRF, PostgreSQL plans and indexes, React and TypeScript, CI/CD, Helm"
   ],
   [
    "Practical exercise",
    "Not reported; live or take-home unknown",
    "Not reported",
    "Fixing or extending an existing codebase safely, or reviewing a pull request"
   ],
   [
    "Customer scenario",
    "Not reported",
    "Not reported",
    "Requirements from a hospital supply-chain lead, or an incident"
   ],
   [
    "Leadership talk",
    "Not reported",
    "The CEO or another leader [inferred from JD]",
    "Judgment and fit with a small company"
   ]
  ],
  "notes": [
   "Whether there is a live coding test, a take-home or a paid trial is not reported. The evaluation report notes that the posting mentions no coding test, and none of Chooch's 11 Workable postings mentions interview steps, a coding test, a paid trial or background checks; this one is the only posting that mentions hiring at all, in its travel line (read 2026-12-23).",
   "Chooch had 11 open jobs on Workable on 2026-12-23 :",
   "this job; a Backend Software Engineer (Integrations), a DevOps / Cloud Engineer and a Frontend Engineer (Product UI), all remote US and posted 2026-12-17;",
   "three on-site Field Deployment Technicians (San Francisco, Los Angeles, and Cary, NC) and a Healthcare Field Implementation Specialist (San Francisco);",
   "a Healthcare Implementation Project Coordinator (remote, 2026-11-25), a Machine Learning Engineer (Pleasanton, hybrid, 2026-10-20) and a Technical Operations Engineer (San Mateo, hybrid, 2026-12-17)."
  ]
 },
 "ask": [
  "For the first call: \"How often is site travel, and to which customers or regions?\"",
  "\"With the Henry Schein agreement from October, who leads onboarding for those customers, and how does it change the FDE's work?\"",
  "\"You are hiring field deployment technicians in three cities. Where does their work end and the FDE's begin?\"",
  "\"Which ERP and MMIS systems do current customers use, and how are PAR levels kept in sync?\"",
  "\"What does on-call look like from day 60: how many alerts, and what usually breaks: camera feeds, Celery jobs or integrations?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "db-slow"
   ],
   "why": "query plans and indexing are must-haves."
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ],
   "why": "data migrations on a live database."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "taking over an existing codebase safely."
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ],
   "why": "staged rollouts with customer sign-off."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "the 90-day goal is to lead a customer rollout or integration, with customer sign-off and current onboarding notes; go or no-go criteria, cutover, rollback and hypercare."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "JavaScript, TypeScript and React basics, a must-have; your CV has React but no TypeScript project."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer about Django and Celery, which you have not used; Django is a must-have."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "CI/CD is a must-have: GitHub Actions and preview builds."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "basic Kubernetes is a must-have, and releases go out with Helm; one of your strengths."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "production incidents, and on-call from day 60."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "PAR and ERP integrations that must agree."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "requirements from hospital supply-chain and IT teams."
  },
  {
   "tier": "more",
   "ids": [
    "postmortem"
   ],
   "why": "the incident notes the posting asks for."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "daily rollups on Celery schedules that can run twice without harm."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "customer-requested features, and feedback turned into shipped changes."
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ],
   "why": "tenants, HIPAA and SOC 2."
  },
  {
   "tier": "more",
   "ids": [
    "dc-supply"
   ],
   "why": "reorder points, the nearest idea to PAR levels and replenishment."
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ],
   "why": "Azure Container Registry, AKS, and a dedicated Microsoft cloud."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "HIPAA awareness, a nice-to-have; the product processes no patient data."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "the posting names AI coding tools used with strong testing and review."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-fde"
   ],
   "why": "how FDE loops run elsewhere, since Chooch publishes none."
  },
  {
   "tier": "less",
   "ids": [
    "hire-manager"
   ],
   "why": "the intro call may be with the hiring manager [inferred from JD]; walk through one Kubernetes and Helm project in depth; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "whether the practical exercise is live, a take-home or a trial is not reported; the posting names none."
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ],
   "why": "ERP counts against Chooch's counts."
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ],
   "why": "a talk with the CEO of a small company."
  },
  {
   "tier": "less",
   "ids": [
    "demand"
   ],
   "why": "the product flags replenishment needs, and this subject covers forecasts by item and location, the kind that replenishment and safety stock rest on; the posting names replenishment only as a nice-to-have, and forecasting not at all."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "the site files Chooch under vertical software, where the edge is deep knowledge of one industry's rules and AI features must be accurate and easy to audit; no reports either way, and the posting names no SaaS measures."
  }
 ],
 "missing": [
  "Django and Django REST Framework: models, serializers, views, the ORM and migration files. The backend is Django; `worktools` covers only how to answer about a tool you have not used, and `db-change` covers changing a big table, not Django's migrations.",
  "Celery: workers, a message broker, beat schedules, retries and tasks that are safe to run twice. Daily rollups run on Celery schedules; `pipes` covers a daily load, not Celery itself.",
  "An OpenAPI contract with generated TypeScript client types (drf-spectacular). The typed API contract is in the posting; `langs` now covers JavaScript, TypeScript and React basics, but no subject covers API contracts or generated clients.",
  "Hospital supply chain basics: PAR and min/max levels, the ERP and MMIS as the system of record, and how a replenishment order flows. The customer round will use these; `dc-supply` covers reorder points and freight, `demand` covers forecasts by item and location for replenishment, and `health` covers patient data rules, but none covers hospital supply rooms.",
  "Computer vision in production: camera feeds, images taken on a schedule, model confidence, and why a camera count can disagree with a manual or ERP count. The product runs on this; no subject covers it."
 ]
};
