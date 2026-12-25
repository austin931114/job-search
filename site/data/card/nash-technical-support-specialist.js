// Written by tools/card-digest.js from career-data/interview-prep/nash-technical-support-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["nash-technical-support-specialist"] = {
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
  "rows": [
   [
    "Recruiter screen",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Technical interview",
    "Not reported for support; a backend engineer had video interviews with coding and system design (2025)",
    "Not reported",
    "Not reported",
    "Not reported for support"
   ],
   [
    "Ticket, troubleshooting or incident exercise",
    "Not reported for support; a backend engineer had a take-home project (2025)",
    "Not reported",
    "Not reported",
    "Not reported for support"
   ],
   [
    "Final or hiring manager interview",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ]
  ]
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
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "last-mile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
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
    "design-connect",
    "postmortem"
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
    "monitoring"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "otel"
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
    "rounds-support"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "scripts"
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
    "ind-saas"
   ]
  }
 ]
};
