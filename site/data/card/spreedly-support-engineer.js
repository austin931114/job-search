// Written by tools/card-digest.js from career-data/interview-prep/spreedly-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["spreedly-support-engineer"] = {
 "id": "spreedly-support-engineer",
 "employer": "Spreedly",
 "title": "Support Engineer",
 "tracker": 56,
 "score": "4.0",
 "status": "Applied",
 "job": "support",
 "line": "introductory call, a work sample, an hour with a manager and an engineer, a culture-fit talk or a block of back-to-back interviews, a final hour with a director, then reference and background checks; 2 to 3 weeks in 2023 and 2025 reports [candidate reports only].",
 "risk": "payments and SDK depth: the posting strongly prefers payments experience and wants the Checkout SDK expert, and the site has only a little payments operations material (in `ind-fin`, the `payments` quiz, and the Spreedly card form and gateway transcript parts of \"Proxy and SDK debugging on web and mobile\").",
 "first": [
  "api",
  "api-fault",
  "browser"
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
  "lead": "Typical: 2 weeks (Account Manager, July 2025, Durham) to 3 weeks (Partner Manager, 2023, who felt strung along for weeks); a search summary of Glassdoor gives about 36 days on average from 25 interviews, date not shown [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "retries with idempotency keys keep a payment from being charged twice; webhooks."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault",
    "http"
   ],
   "why": "compare a failing call with a working one."
  },
  {
   "tier": "more",
   "ids": [
    "browser"
   ],
   "why": "the Checkout SDK and the iFrame run in the merchant's page."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "reply"
   ],
   "why": "the escalation, the work sample, long investigations."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "code-read",
    "rounds-support"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "helping run incidents and keeping customers informed."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "Spreedly's older careers text and 2024 and 2025 reports include a work sample."
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ],
   "why": "pay is not posted."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "a Spreedly sentence for \"What do you know about our industry?\", a falling approval rate (soft and hard declines), 3-D Secure, tokens and PCI scope."
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ],
   "why": "the Checkout SDK and iFrame in the browser, seeing what a phone app sends, and reading a gateway transcript to tell a decline from a setup error."
  },
  {
   "tier": "less",
   "ids": [
    "payments"
   ],
   "why": "authorization, capture, void, refund and expiry."
  },
  {
   "tier": "less",
   "ids": [
    "sec-frameworks"
   ],
   "why": "what PCI DSS keeps in scope when a product stores card tokens, the vault included."
  },
  {
   "tier": "less",
   "ids": [
    "patterns",
    "postmortem",
    "monitoring"
   ],
   "why": "(Datadog)."
  },
  {
   "tier": "less",
   "ids": [
    "langs",
    "mobile",
    "websec",
    "tls",
    "signin",
    "ai-tools",
    "scripts"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks",
    "hire-auth",
    "hire-fit"
   ],
   "why": "(support after engineering titles)."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay",
    "angry",
    "credit",
    "reconcile",
    "sql",
    "net-short",
    "tcp",
    "dns",
    "pm-people",
    "stories",
    "why",
    "recruiter",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for support; one light session."
  }
 ],
 "missing": [
  "Orchestration and routing: `ind-fin` says only that an orchestrator routes each payment to the best gateway; how routing rules and a retry on a second gateway work is missing.",
  "The vault: the `payments` quiz compares network tokens with vault tokens and says tokens shrink PCI scope, and \"Security frameworks: PCI DSS, HITRUST, CMMC and FedRAMP\" (`sec-frameworks`) adds that the vault itself stays in scope; how the vault keeps the card and passes it to a gateway is missing.",
  "3DS2: `ind-fin` defines 3-D Secure only as the card's bank checking the online buyer; the frictionless and challenge flows and strong customer authentication are missing.",
  "Declines and error mapping: `ind-fin` covers a falling approval rate and soft and hard declines, and \"Proxy and SDK debugging on web and mobile\" (`proxy-debug`) tells a decline from a setup error or a timeout in a gateway transcript and shows Spreedly's normalized failure reasons. Missing: blocked payments need a response of their own, and decline codes and API errors are separate lists (as of 2026-12-23).",
  "Account updater, which refreshes stored cards when a bank reissues them; the `payments` quiz has network tokens only.",
  "Payment SDK debugging inside the mobile Checkout SDKs (iOS, Android, React Native). \"Proxy and SDK debugging on web and mobile\" (`proxy-debug`) covers the browser side, what a phone app sends, and reading a gateway transcript.",
  "Ruby on Rails and Sidekiq stack traces, and Sentry errors (Datadog is on the site)."
 ]
};
