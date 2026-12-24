// Written by tools/card-digest.js from career-data/interview-prep/nash-technical-support-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["nash-technical-support-specialist"] = {
 "id": "nash-technical-support-specialist",
 "employer": "Nash",
 "title": "Technical Support Specialist, US East Coast",
 "tracker": 85,
 "score": "4.2",
 "status": "Applied",
 "job": "support",
 "line": "not reported for any Nash support role; expect a recruiter screen, a technical interview, a ticket or incident exercise and a final interview, about 4 rounds [inferred from JD]; a backend engineer reported video interviews with coding, system design and a take-home [candidate reports only, late 2025]; time to offer not reported.",
 "risk": "no job titled technical support, and Datadog and ticketing tools are not in your record (report 085), with no candidate report to show how Nash tests support skills.",
 "first": [
  "api",
  "api-fault",
  "last-mile"
 ],
 "short": [
  "No one has reported a Nash support interview (the one report found is a backend engineer's, late 2025), so every round below is prepared from the posting and Nash's own documentation [inferred from JD]. Ask the recruiter which rounds come and whether there is a ticket or troubleshooting exercise.",
  "What decides this loop: second-line support for enterprise merchants on a delivery orchestration platform. You investigate API, webhook and integration problems, escalate with reproduction steps, impact and severity, coordinate P1 incidents, and watch Datadog (as of 2026-10-20).",
  "The one case to practice: \"A merchant says our webhooks stopped.\" Nash sends webhooks through Svix with signature headers; any 2xx counts as delivered; after a network error, a 5xx or a 408, 409 or 429, Svix tries again, up to 8 tries in all, the last about 27.5 hours after the event; 410 disables the endpoint; duplicates happen, and failed messages can be replayed (as of 2026-12-23, date read).",
  "Second case: triage an API error from its envelope. Read error.code, the message and details, and log the RequestID. A 404 means check the ID, the environment and the Nash-Org-Id header; 429 means back off; on 5xx retry only idempotent requests; after a timeout on a write, check the resource's state before writing again (as of 2026-12-23, date read).",
  "Biggest gap: no job titled technical support, and Datadog and ticketing tools are not in your record (report 085). Honest answer: show one problem you diagnosed end to end, and how you would learn Datadog's dashboards, monitors and log search in the training weeks.",
  "Know the schedule: Friday to Tuesday, 8 AM to 5 PM Eastern, after 4 weeks of Monday to Friday training; living in the Eastern time zone is a hard requirement because of customer data access contracts (as of 2026-10-20)."
 ],
 "steps": {
  "lead": "Typical: not reported for this role. No candidate report for a Nash support role was found (as of 2026-12-23). One 1point3acres post for a backend engineer at \"Nash AI\" (probably this Nash) names video interviews with a coding problem, a system design discussion and a take-home project, but its round details need a sign-in (interview October to December 2025, listed 2025-12-22) [candidate reports only, 1 of 1]. The careers page lists no steps (as of 2026-12-23). The rows show the usual support steps, all unconfirmed for Nash.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Technical interview",
    "Not reported for support; a backend engineer had video interviews with coding and system design (2025)",
    "Not reported",
    "Not reported"
   ],
   [
    "Ticket, troubleshooting or incident exercise",
    "Not reported for support; a backend engineer had a take-home project (2025)",
    "Not reported",
    "Not reported"
   ],
   [
    "Final or hiring manager interview",
    "Not reported",
    "Not reported",
    "Not reported"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Which issues reach Technical Support most often: webhook delivery, provider behavior, or merchant configuration?",
  "When a provider sends pickup_complete before the delivery is done, how does support explain it to the merchant?",
  "What does an escalation that is \"actionable on arrival\" look like here; is there a template?",
  "Which Datadog dashboards and monitors does the weekend shift watch, and who owns each alert?",
  "With autonomous delivery partners such as Autolane and Flytrex joining in 2026, what new support problems do you expect?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "webhook and API issues are the first duty."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "compare a working call with a failing one."
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ],
   "why": "401, 403, 404, 409, 429 and 5xx all have set meanings in Nash's API."
  },
  {
   "tier": "more",
   "ids": [
    "last-mile"
   ],
   "why": "the product's own steps: quotes, dispatch, courier events, webhooks and proof of delivery, and which step a ticket belongs to."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
   ],
   "why": "the detective work the posting asks for."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "P1 coordination is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect",
    "postmortem"
   ],
   "why": "integration issues are the daily work, and post-mortem experience is a nice-to-have."
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "writing"
   ],
   "why": "calm writing and clean escalations."
  },
  {
   "tier": "more",
   "ids": [
    "monitoring"
   ],
   "why": "Datadog dashboards and alerts are named."
  },
  {
   "tier": "more",
   "ids": [
    "otel"
   ],
   "why": "Datadog dashboards and log search, which the posting names."
  },
  {
   "tier": "more",
   "ids": [
    "roleplay"
   ],
   "why": "frustrated customers are named."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-support"
   ],
   "why": "how support loops usually run."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Datadog is named, and Datadog and ticketing tools are not in your record; it covers how to answer, and Zendesk-style ticketing tools."
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "scripts"
   ],
   "why": "not named in the posting; no reports either way."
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
    "ind-saas"
   ],
   "why": "Nash is in its row for sales, commerce and workplace software, as delivery logistics (the vertical software row until the 2026-12-23 review); for \"why Nash\"."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "no job titled technical support; say why support, and why now."
  }
 ],
 "missing": []
};
