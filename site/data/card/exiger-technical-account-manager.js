// Written by tools/card-digest.js from career-data/interview-prep/exiger-technical-account-manager.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["exiger-technical-account-manager"] = {
 "id": "exiger-technical-account-manager",
 "employer": "Exiger",
 "title": "Technical Account Manager",
 "tracker": 80,
 "score": "4.3",
 "status": "Applied",
 "job": "implementation",
 "line": "a phone screen on background, salary and industry knowledge, then a round with one technical and one behavioral interviewer, then a mostly behavioral panel or one-on-ones, 2 to 3 rounds [candidate reports only, intern 2025 and research associate 2026; none for a TAM]; time to offer from about 3 weeks to 12 months in other roles' reports.",
 "risk": "the posting asks for 3 to 6 years in a client-facing technical role, and SFTP, SAML and webhooks are not yet in your record, so the technical round is where the gap shows.",
 "first": [
  "rounds-similar",
  "api",
  "api-fault"
 ],
 "short": [
  "What decides this loop: whether you can be the technical owner of live enterprise integrations: read logs, trace a data flow, coordinate a change, and explain it to a client. The required list is mostly data engineering (Python, SQL, pipelines, PostgreSQL or Snowflake, ML deployment on AWS or Azure) (as of 2026-12-23).",
  "The one case to practice: \"After our release, a client's nightly supplier load fails.\" Say how you find the cause from logs, compare documented and actual configuration, fix or escalate under the SLA, and tell the client what changed [inferred from JD].",
  "Biggest gap: the posting asks for 3 to 6 years in a client-facing technical role, and SFTP, SAML and webhooks are not yet in your record (as of 2026-12-23;; report 080). Honest answer: name the client-facing solution and support work you have done, then show the integration method on one real fault.",
  "Exiger's own reports describe a phone screen on salary and industry knowledge, then a mixed technical and behavioral round or a mostly behavioral panel (2025 and 2026) [candidate reports only, 2 of 7].",
  "Why us: 1EXIGER.AI (launched 2026-09-10) turns the platform into an AI execution layer for supply chain work, and the TAM keeps each client's integrations stable as it changes."
 ],
 "steps": {
  "lead": "Typical: 2 to 3 rounds after the application; from about 3 weeks (intern, April 2025) to 12 months (director of customer success, 2024) [candidate reports only, 2 of 7]. No report covers a TAM; the steps below come from intern, research, implementation and customer success reports at Exiger.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Phone screen",
    "Phone; length not reported",
    "Recruiter",
    "Background, salary expectations, knowledge of the industry"
   ],
   [
    "Technical and behavioral round",
    "Two interviewers, one technical and one behavioral (intern, 2025)",
    "Team members",
    "Technical depth and conduct"
   ],
   [
    "Panel or one-on-ones",
    "Mostly behavioral panel (research associate, 2026); group panel, phone and one-on-one (implementation manager, 2023)",
    "Panel",
    "Behavior, fit, first steps in the role"
   ],
   [
    "Online test or timed case",
    "Reported for research roles only: a timed case and a language test (2023); a research test of about a week (undated)",
    "",
    "Research skills"
   ],
   [
    "Take-home",
    "Not reported for client delivery roles",
    "",
    ""
   ]
  ],
  "notes": []
 },
 "ask": [
  "Which industries are the accounts in this portfolio in, and how does the work differ between them?",
  "With 1EXIGER.AI on an AI product development lifecycle, how far ahead does a TAM see a release, and what does a release impact review look like?",
  "Which integration patterns do enterprise clients use most: REST APIs, SFTP file drops, SSO/SAML or webhooks? Which one causes the most escalations?",
  "How is technical account health measured, and how does it feed the QBR with the CSM?",
  "When a new integration goes live, how do TAMs split the work with Application Support and Implementation?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ],
   "why": "names the TAM loop directly."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "REST and webhooks are named."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "integrations that break after a change."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "the technical round's likely shape."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "keeping two systems in step, including files and SFTP."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "code-data"
   ],
   "why": "Python and SQL are required."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "Airflow, Spark and dbt are named."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "SSO/SAML and credential rotation."
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ],
   "why": "release readiness is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "escalation owner under SLAs."
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs"
   ],
   "why": "reading logs is required."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "non-technical audiences are named."
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ],
   "why": "the job title; technical account health at QBRs, and a first-90-days plan."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "the phone screen tests industry knowledge; it has a sentence for Exiger and explains third-party risk."
  },
  {
   "tier": "more",
   "ids": [
    "trade-risk"
   ],
   "why": "what Exiger's clients screen for: suppliers below the first tier, the forced labor import rules, and how a sanctions match is worked."
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ],
   "why": "the phone screen asks for salary expectations."
  },
  {
   "tier": "more",
   "ids": [
    "sec-frameworks"
   ],
   "why": "its FedRAMP section says what FedRAMP means for a government client's data; the phone screen tests industry knowledge."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "a change order with a client, a written change to the agreed scope priced and approved before the work starts; the posting names change orders."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse",
    "monitoring",
    "onboarding"
   ],
   "why": "Snowflake, watching machine learning models in the cloud, and quarterly business reviews are all named in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-auth"
   ],
   "why": "the authorization questions on the form."
  }
 ],
 "missing": [
  "Credential rotations as a client process: the notice, the days when the old and the new one both work, and the check before the old one is turned off. The site covers rotating a secret on AWS."
 ]
};
