// Written by tools/card-digest.js from career-data/interview-prep/exiger-technical-account-manager.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["exiger-technical-account-manager"] = {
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
    "",
    "Not reported for client delivery roles"
   ]
  ]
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
    "api"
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
    "method"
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
    "sql",
    "code-data"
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
    "signin"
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
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs"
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
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "trade-risk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sec-frameworks"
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
    "warehouse",
    "monitoring"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-auth"
   ]
  }
 ]
};
