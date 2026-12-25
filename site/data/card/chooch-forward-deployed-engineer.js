// Written by tools/card-digest.js from career-data/interview-prep/chooch-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["chooch-forward-deployed-engineer"] = {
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
  "rows": [
   [
    "Intro call",
    "Not reported",
    "A recruiter or the hiring manager [inferred from JD]",
    "Background, travel, why this job",
    "Not reported"
   ],
   [
    "Technical deep dive",
    "Not reported",
    "Engineers or the hiring manager [inferred from JD]",
    "Django and DRF, PostgreSQL plans and indexes, React and TypeScript, CI/CD, Helm",
    "Not reported"
   ],
   [
    "Practical exercise",
    "Not reported; live or take-home unknown",
    "Not reported",
    "Fixing or extending an existing codebase safely, or reviewing a pull request",
    "Not reported"
   ],
   [
    "Customer scenario",
    "Not reported",
    "Not reported",
    "Requirements from a hospital supply-chain lead, or an incident",
    "Not reported"
   ],
   [
    "Leadership talk",
    "Not reported",
    "The CEO or another leader [inferred from JD]",
    "Judgment and fit with a small company",
    "Not reported"
   ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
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
    "pm-implement"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "django"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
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
    "pipeline"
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
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "postmortem"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dc-supply"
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
    "health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-fde"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "demand"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  }
 ]
};
