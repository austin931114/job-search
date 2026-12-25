// Written by tools/card-digest.js from career-data/interview-prep/canvas-medical-technical-support-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["canvas-medical-technical-support-specialist"] = {
 "first": [
  "method",
  "health",
  "ind-health"
 ],
 "short": [
  "Evidence is thin. The posting lists no interview steps, the careers page has no process text, and no candidate report turned up for any Canvas Medical role, in English or Mandarin (as of 2026-12-23). Every step and question on this card is [inferred from JD]. Ask the recruiter for the steps, and whether AI tools are allowed in any exercise.",
  "What will likely decide it: hands-on troubleshooting with the tools the posting names (Sentry, Elastic ES|QL, read-only SQL, REST and FHIR API responses), and writing that both clinicians and engineers can act on (as of 2026-12-22) [inferred from JD].",
  "The one exercise to practice: one ticket from start to end, out loud. Read the symptom, query the logs, confirm the data with a read-only SQL query, read the stack trace, then write the escalation: steps to reproduce, expected and actual result, and the evidence [inferred from JD]. Practice it with someone watching: Canvas's only published hiring note, on a security posting, makes its main technical interview a paired session with an engineer on job-like work, so a live, paired ticket walk-through is plausible here too [inferred from JD] (the researcher's inference from that other posting; not reported for this job).",
  "Biggest gap: healthcare. The posting's healthcare section asks for experience with clinical workflows and EMR systems, and familiarity with FHIR, HL7 or CCDA, and medical billing, while another line accepts a strong willingness to learn clinical and operational workflows fast instead of healthcare experience (as of 2026-12-23). Your CV shows none of them. Corrected on 2026-12-23 (review): this card said the posting requires these; it lists them under their own heading, apart from its required experience. Honest answer: \"Healthcare is new to me. I learn a domain fast, as I did with commercial real estate at Proptimal.\" Add what you studied (FHIR resources, HL7 versus FHIR, EPCS, claims) only after you have studied it; the site's `health` topic covers HIPAA, FHIR, HL7 v2 and claims basics.",
  "For \"why us\": Canvas Studio, in beta since 2026-05-21, lets clinicians and staff build EMR workflows that run as plugins, powered by Claude Code and the Canvas SDK. Your Python and AI coding agent work fits the plugin tickets that will bring. Canvas was also named 2026 Best in KLAS for Ambulatory Specialty EHR (as of 2026-02-04)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter or talent screen",
    "Not reported; likely about 30 minutes, with links through Ashby, Canvas's applicant system",
    "A recruiter",
    "Background, why healthcare, remote setup, pay, start date",
    "Not reported"
   ],
   [
    "Hiring manager talk",
    "Not reported",
    "Likely the support lead",
    "Ranking 10 to 20 open issues; writing for clinicians and developers",
    "Not reported"
   ],
   [
    "Troubleshooting exercise",
    "Live or take-home: not reported; a live, paired session is plausible, as in Canvas's one published hiring note for another job",
    "Not reported; an engineer or the support lead is plausible",
    "A stack trace, a log query, read-only SQL, API status codes and JSON, an escalation write-up",
    "Not reported"
   ],
   [
    "Panel or team talks",
    "Not reported",
    "Engineering, customer success or implementation",
    "Working with engineers; care for customers",
    "Not reported"
   ],
   [
    "Senior leader talk",
    "Possible; not reported",
    "A senior leader",
    "Motivation and fit, as is common at a small company",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "\"Canvas Studio went into beta in May, with plugins built on Claude Code and the SDK. How much of the queue is about customer-built plugins now, and does Support debug them?\"",
  "\"Do tickets about Hyperscribe's AI-written notes and orders come to this team? How are clinical-safety issues escalated?\"",
  "\"Tickets come from Slack, email and web forms, and your help center publishes a Patient Safety Scale. How does Support use it to route and rank tickets, and is there any after-hours cover?\"",
  "\"In the first month, what access does a new specialist get: read-only SQL on which databases, which Sentry projects, which Elastic indexes?\"",
  "\"The posting mentions an AI-assisted flywheel for guidance. What exists today, and what would you want built in the first 90 days?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "method"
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
    "ind-health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hc-exchange"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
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
    "code-read"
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
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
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
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "roleplay"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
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
