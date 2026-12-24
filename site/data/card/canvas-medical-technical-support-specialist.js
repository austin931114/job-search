// Written by tools/card-digest.js from career-data/interview-prep/canvas-medical-technical-support-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["canvas-medical-technical-support-specialist"] = {
 "id": "canvas-medical-technical-support-specialist",
 "employer": "Canvas Medical",
 "title": "Technical Support Specialist",
 "tracker": 101,
 "score": "4.2",
 "status": "Applied",
 "job": "support",
 "line": "not published; likely a recruiter screen, a hiring manager talk, a troubleshooting exercise (perhaps live and paired with an engineer), then team or leader talks [inferred from JD]; time to offer not reported.",
 "risk": "healthcare: the posting asks for clinical workflows, EMR systems, FHIR, HL7 or CCDA, and billing, and your CV shows none of them, so study them before the hiring manager talk and say plainly what is new to you.",
 "first": [
  "method",
  "health",
  "ind-health"
 ],
 "short": [
  "Evidence is thin. The posting lists no interview steps, the careers page has no process text, and no candidate report turned up for any Canvas Medical role, in English or Mandarin (as of 2026-12-23). Every step and question on this card is [inferred from JD]. Ask the recruiter for the steps, and whether AI tools are allowed in any exercise.",
  "What will likely decide it: hands-on troubleshooting with the tools the posting names (Sentry, Elastic ES|QL, read-only SQL, REST and FHIR API responses), and writing that both clinicians and engineers can act on (as of 2026-12-22) [inferred from JD].",
  "The one exercise to practice: one ticket from start to end, out loud. Read the symptom, query the logs, confirm the data with a read-only SQL query, read the stack trace, then write the escalation: steps to reproduce, expected and actual result, and the evidence [inferred from JD]. Practice it with someone watching: Canvas's only published hiring note, on a security posting, makes its main technical interview a paired session with an engineer on job-like work, so a live, paired ticket walk-through is plausible here too [inferred from JD] (the researcher's inference from that other posting; not reported for this job).",
  "Biggest gap: healthcare. The posting's healthcare section asks for experience with clinical workflows and EMR systems, and familiarity with FHIR, HL7 or CCDA, and medical billing, while another line accepts a strong willingness to learn clinical and operational workflows fast instead of healthcare experience (as of 2026-12-23). Your CV shows none of them. Corrected on 2026-12-23 (review): this card said the posting requires these; it lists them under their own heading, apart from its required experience. Honest answer: \"Healthcare is new to me. I learn a domain fast, as I did with commercial real estate at Proptimal.\" Add what you studied (FHIR resources, HL7 versus FHIR, EPCS, claims) only after you have studied it; the site's `health` subject covers HIPAA, FHIR, HL7 v2 and claims basics.",
  "For \"why us\": Canvas Studio, in beta since 2026-05-21, lets clinicians and staff build EMR workflows that run as plugins, powered by Claude Code and the Canvas SDK. Your Python and AI coding agent work fits the plugin tickets that will bring. Canvas was also named 2026 Best in KLAS for Ambulatory Specialty EHR (as of 2026-02-04)."
 ],
 "steps": {
  "lead": "Typical: about 3 to 5 talks after the application; time from application to offer not reported (as of 2026-12-23) [inferred from JD]. No candidate report covers any Canvas Medical role, so no step below is confirmed. Canvas's only posting that says how it hires, for a Founding Security Engineer (published 2026-12-08), names one step, its main technical interview: a paired threat-modeling session with an engineer, worked as on the job.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter or talent screen",
    "About 30 minutes; links come through Ashby, Canvas's applicant system",
    "A recruiter",
    "Background, why healthcare, remote setup, pay, start date"
   ],
   [
    "Hiring manager talk",
    "Not reported",
    "Likely the support lead",
    "Ranking 10 to 20 open issues; writing for clinicians and developers"
   ],
   [
    "Troubleshooting exercise",
    "Live or take-home: not reported; a live, paired session is plausible, as in Canvas's one published hiring note for another job",
    "Not reported; an engineer or the support lead is plausible",
    "A stack trace, a log query, read-only SQL, API status codes and JSON, an escalation write-up"
   ],
   [
    "Panel or team talks",
    "Not reported",
    "Engineering, customer success or implementation",
    "Working with engineers; care for customers"
   ],
   [
    "Senior leader talk",
    "Possible; not reported",
    "A senior leader",
    "Motivation and fit, as is common at a small company"
   ]
  ],
  "notes": [
   "The posting mentions no coding test, and the Ashby form asked only for name, email and resume (as of 2026-12-22).",
   "Canvas's older job board on Lever now returns a not-found page, but that page still carries Canvas's notice that it may use AI tools to support parts of the hiring process and that people make the final hiring decisions (read 2026-12-23). The board's 6 postings, created 2025-06-04 to 2025-09-09, describe no interview steps (read in full 2026-12-23).",
   "The same title was open earlier: a listing on Upfront's job board, read 2026-12-23, shows Technical Support Specialist at Canvas Medical, remote, at $80K to $100K a year plus equity, posted 6+ months ago and no longer accepting applications. So the 2026-12-22 posting is a new opening or a repost. The 2026-04-03 date for it came from a search summary and was not on the page; no candidate from an earlier round has posted."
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
   ],
   "why": "the posting wants logs, data and code checked before any guess."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "FHIR resources, calls and errors, HL7 v2, and what to do when patient data turns up in a ticket or a log; the posting asks for familiarity with FHIR, HL7 or CCDA."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "the posting asks for familiarity with medical billing and names insurance eligibility and C-CDA: the claim path from the eligibility check (270 and 271) and prior authorization (278) to the 837 and 835, a worked case on denied claims, C-CDA in one line, and the CMS FHIR API deadline of January 1, 2027."
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ],
   "why": "read a 401, a 403 or a 422 and its JSON body."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "compare a FHIR call that works with one that fails."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "read-only queries that confirm the data state."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "the posting names log analysis with Elastic; this subject teaches finding and counting errors in a log, with shell rather than ES|QL. Added on 2026-12-23 (review)."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "stack traces, and Django or React code read with a co-pilot."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "co-pilot assisted stack tracing, listed under technical expertise in the posting, and asking for the rules first."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "escalations and knowledge base articles."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer \"have you used Sentry or Elastic?\" honestly; the posting asks for familiarity with both."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "ranking 10 to 20 open issues by urgency, and updates on urgent clinical tickets."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "clinicians need answers without jargon."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "developer questions on the FHIR API and the SDK, and GraphQL errors that come back inside a 200 answer."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "SSO setup, account unlocks and permission changes, all duties in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "roleplay"
   ],
   "why": "a clinician who cannot work; the posting asks for empathy with people who cannot afford downtime."
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ],
   "why": "healthcare questions past what you know; the posting asks you to say you do not know yet, then find out."
  },
  {
   "tier": "less",
   "ids": [
    "incident",
    "reply"
   ],
   "why": "covers. Added on 2026-12-23 (review)."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ],
   "why": "the usual support rounds, since Canvas publishes none."
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
   ],
   "why": "three common shapes of a support question, each with its first check; a lab order that stops between the EMR and the lab is the first shape; no reports either way, and the posting does not name it."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "how a software company charges and keeps its customers; the site's healthcare subject notes that Canvas prices by monthly active patients, a usage price; no reports either way, and the posting does not name it."
  }
 ],
 "missing": [
  "C-CDA documents, the clinical summaries that EHRs exchange: the posting asks for familiarity with FHIR, HL7 or CCDA; `health` covers FHIR and HL7 v2, and `ind-health` now defines C-CDA in one line with an example, but no subject covers what a C-CDA holds or how a document exchange fails.",
  "Claims rejected before the payer sees them: billing work the posting asks about. `ind-health` now covers the eligibility check (270 and 271), prior authorization (278) and a worked case on denied claims read from the 835, but no subject covers a claim that a clearinghouse rejects before it reaches the payer.",
  "ePrescribing, including EPCS, and lab order interfaces: where an order or a prescription can stop between the EMR and the outside system; named in the posting's how-to and onboarding work. `health` mentions lab results only as an HL7 v2 event, and `ind-health` names LOINC codes for lab tests and dates the DEA's telemedicine rule for controlled drugs, but no subject covers how an e-prescription or a lab order travels.",
  "Sentry issues and Elastic ES|QL log queries: named in the posting. `worktools` covers how to answer about a tool you have not used, and `scripts` and the other log subjects use shell, journald and CloudWatch, but no subject explains these two tools.",
  "A Django request path (URL, view, ORM query): named in the posting. `code-read` covers reading code in general, and `api` now covers GraphQL errors inside the response body, but no subject covers Django."
 ]
};
