// Written by tools/card-digest.js from career-data/interview-prep/spreedly-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["spreedly-support-engineer"] = {
 "first": [
  "api",
  "api-fault",
  "payments",
  "proxy-debug"
 ],
 "short": [
  "What decides this job [inferred from JD]: owning complex investigations for top-tier merchants by reading source code, logs, and API and SDK behavior, reproducing the issue in a test environment before escalating, and writing an escalation engineering can act on; about 60% of the time goes to complex tickets (as of 2026-12-23).",
  "Expect a work sample. Spreedly's older careers text puts one right after the introductory call; a 2025 engineering loop had a take-home with a few days to do it, and a 2024 account project billed at 30 minutes took longer; a 2020 Technical Support report (not re-read) put its challenge at up to about 10 hours [candidate reports only]. Ask for its scope and time in writing.",
  "The one exercise to practice [inferred from JD]: \"Authorizations started failing on one gateway this morning.\" Pull the transaction's transcript (Spreedly's readable record of the exchange with the gateway), read the gateway response and Spreedly's mapped error code, check test versus production; then \"the transcript shows a timeout, whose side is it?\", \"the gateway never got the request\", and \"what do you tell the merchant?\".",
  "Know the pitch, because \"What do you know about Spreedly?\" was asked in a July 2025 Account Manager screen, and a 2024 project asked about a dozen questions on its products [candidate reports only]: an open payments platform with a vault, 140+ gateways, Composer 2.0 routing rules and Checkout SDKs; on average 7.9% of failed transactions succeed at once when retried on a second gateway (as of 2026-12-23).",
  "Biggest gaps: payments, Ruby on Rails and mobile SDKs. Answer: \"Not in a payments job yet. I have learned the card lifecycle, tokens and 3DS, and I debug from the request, the response and the logs. A Rails stack trace reads like a Python one: find the first frame in the app's own code.\"",
  "Pay, place and checks: pay is not posted, so ask for the range first (The pay question, Virginia's pay law and market pay); the live page says \"Remote, United States\", with no level tag (as of 2026-12-23). The saved copy and a Jobicy copy add no sponsorship, no remote staff living in New York, and background and reference checks, and Jobicy adds a \"Senior\" tag (as of 2026-12-21 and 2026-12-15); the live page lacks those lines. Hours and on-call are not stated.",
  "Why Spreedly: the support team is tiered (Tier 1 round the clock, Tier 2 deeper investigations), and this seat adds engineering depth and lays groundwork for a possible Tier 3 (as of 2026-12-23). A chance to shape that tier."
 ],
 "steps": {
  "rows": [
   [
    "Introductory call",
    "Call",
    "Recruiter",
    "Why support, why payments, why Spreedly; location"
   ],
   [
    "Work sample",
    "Take-home; up to about 10 hours in a 2020 support report (not re-read)",
    "None during the work",
    "Investigation and written escalation, perhaps code"
   ],
   [
    "Manager and engineer",
    "About an hour, video",
    "Hiring manager and an engineer",
    "A hard bug, reproduce before escalating"
   ],
   [
    "Culture fit, or a back-to-back block",
    "Four people back to back (2023); four 45-minute talks in a 3-hour slot (2019)",
    "Team members",
    "Values, broad experience"
   ],
   [
    "Final",
    "About an hour",
    "A director and an engineer",
    "Ownership, projects, judgment"
   ],
   [
    "References and background check",
    "After the final",
    "None",
    "Checks"
   ]
  ]
 },
 "ask": [
  "The posting says this role lays groundwork for a possible Tier 3. What would make leadership approve it, and how will you judge this role in six months?",
  "With the Checkout SDKs replacing the iFrame and Express, how many escalations come from merchants migrating, and which platform causes the most?",
  "Since Composer 2.0, do support engineers debug merchants' routing, retry and fraud rules, or only the calls to gateways?",
  "Spreedly began processing agentic commerce transactions in Q4 2025. Do those reach support yet, and how do they differ?",
  "When a gateway has an outage, how do Tier 1 and this role split the incident, and is there on-call or weekend coverage for Tier 2?"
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
    "api-fault",
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "browser"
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
    "method",
    "code-read",
    "rounds-support"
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
    "postmortem"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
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
    "ind-fin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "payments"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs",
    "mobile",
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "sec-frameworks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "patterns",
    "monitoring"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "websec",
    "tls",
    "signin",
    "scripts"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks",
    "hire-auth",
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "roleplay",
    "angry",
    "credit",
    "reconcile",
    "sql",
    "open",
    "tcp",
    "dns",
    "pm-people",
    "stories",
    "recruiter",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};
