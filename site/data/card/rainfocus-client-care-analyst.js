// Written by tools/card-digest.js from career-data/interview-prep/rainfocus-client-care-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["rainfocus-client-care-analyst"] = {
 "first": [
  "reply",
  "patterns",
  "hire-pay"
 ],
 "market": "market-rainfocus",
 "short": [
  "Ask for the pay range at the recruiter screen, before anything else. The posting says only \"competitive salaries\" (as of 2026-12-22). A job board estimates $50,000 to $75,000, not an employer figure (search summary; as of 2026-12-23). RainFocus's Labor Department wage filings for a Solution Analyst title show $65,000 to $72,539 base, filed 2020 to 2023 (older; as of 2026-12-23). Glassdoor's estimate for this title is $46,000 to $70,000 base, median $57,000 ($50,000 to $77,000 total pay), from 4 salaries; the 3 it shows were entered for Lehi, Utah, between 2021 and 2024, and its FAQ's $84,411 is the US average for the title, not RainFocus pay (as of 2026-10-08;; not re-read: blocked). No newer RainFocus figure for support work was found on Levels.fyi, Built In or other pay sites (as of 2026-12-23). If the range tops out under $80,000, your rule makes this Consider at most.",
  "Ask about shifts in the same call: \"Client Care is open 24/7, shifts may vary\", and on-call may be required (as of 2026-12-22). A twin Client Care Analyst posting in Manila (as of 2026-12-23) suggests the US and Manila teams split the clock; confirm.",
  "What decides it: owning cases on a platform that runs live events: judge each ticket's risk, impact and severity, troubleshoot, keep each case inside its SLA targets, write case notes and knowledge base articles, and update the client on a set rhythm; measured on 90%+ client satisfaction, first response, resolution and handle times (as of 2026-12-22).",
  "The one exercise: three tickets at once. A client's registration page is down an hour before registration opens; a confirmation email has a typo; an admin cannot export a report. Rank them, write the first reply to the top one (the problem, the next step, the time of your next update), and say when you bring in engineering [inferred from JD].",
  "Evidence is thin: no Client Care or support report exists at RainFocus (as of 2026-12-23). Reports from the same department (2024 to 2026) describe a recruiter screen, then the manager, peers and a department leader, sometimes HR [candidate reports only].",
  "Biggest gap: no support desk title and no Salesforce in your CV (as of 2026-12-23). Answer: \"I have not worked a ticket queue as an analyst. I built the GPT classifier that cut support processing time 90% at Volvo Cars, so I know where a queue loses time, and I trace faults to the root cause. Salesforce cases are new to me; the habits are not.\"",
  "Why us: RainFocus was a Leader in Gartner's 2026 Magic Quadrant for Event Marketing and Management Platforms for the third year (2026-03-30), and launched Nexus AI agents (2026-01-20), MCP connections for event data (2026-07-08) and an Anthropic Connector for managing events from Claude (2026-11-10) (as of 2026-12-23). Your LLM agent work fits the tickets these bring."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Phone; length not reported",
    "Recruiter",
    "Background, SaaS experience, pay, shifts"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Likely a Client Care manager",
    "Troubleshooting, case ownership, writing"
   ],
   [
    "Panel or one-on-ones",
    "Several rounds (2026)",
    "Peers, the direct manager, a department leader, sometimes the head of HR",
    "Background fit, SaaS and event experience"
   ],
   [
    "Work exercise (possible)",
    "Solutions Consultants: a work product (2026); an assignment presented to a director (2024); a Product Manager: a panel presentation (2026)",
    "A director, or a panel",
    "Decision making, clear presentation"
   ],
   [
    "Background check, maybe a drug test",
    "After the offer",
    "None",
    "Checks"
   ]
  ]
 },
 "ask": [
  "\"How are shifts, weekends and on-call split between the US and Manila analysts, and how often does a shift change?\"",
  "\"When a client's event is live and something breaks, what counts as severity 1, what is the response target, and who joins from engineering and project management?\"",
  "\"What are the top three ticket types, and which tools do analysts use: Salesforce for cases, a tracker for engineering, the Help Center for articles?\"",
  "\"How long until a new analyst takes the queue alone, and do analysts move into Solution Consulting or Implementation?\"",
  "\"Are Nexus, MCP and the Anthropic Connector creating new kinds of tickets, and does Client Care use AI to draft replies or articles?\" [2026 launches;] Ask the recruiter first, before these: \"What is the pay range for this role?\"."
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "hire-pay"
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
    "patterns",
    "method"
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
    "api"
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
    "angry",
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
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter",
    "stories",
    "questions"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-rainfocus"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools",
    "crm-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "http",
    "api-fault",
    "signin",
    "explain",
    "ai-tools",
    "hire-leaving"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-voice"
   ]
  },
  {
   "tier": "skip",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};
