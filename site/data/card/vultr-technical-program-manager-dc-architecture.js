// Written by tools/card-digest.js from career-data/interview-prep/vultr-technical-program-manager-dc-architecture.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vultr-technical-program-manager-dc-architecture"] = {
 "first": [
  "rounds-pm",
  "pm-people",
  "dc-data"
 ],
 "short": [
  "What the job is: run the architecture team's operation. You take design requirements in from customer contracts and other sources and turn them into a clear, ranked design queue, help the Director assign a pooled team of architects, keep one accurate view of every active build, and report status to Data Center Construction, Infrastructure & Operations, Procurement, the TPMs and leaders (as of 2026-12-23).",
  "What decides it: whether you understand \"what the architects are designing well enough to schedule and prioritize\", in the posting's words (as of 2026-12-23). Report 026 calls the missing data center architecture background the most likely reason for a screen-out (as of 2026-12-18).",
  "The only reported content: in January 2026 (role not named), four video interviews, no puzzles, and one listed question about a conflict with another engineer [candidate reports only] (search summary, read 2026-12-23). Prepare a conflict story, and a second one about two teams competing for one specialist's time. The story bank still lists a coworker conflict story as needed (item 1).",
  "The one exercise to practice: bring the one-page design intake and tracking plan from report 026: an intake form (source, contract reference, MW, rack density, due date), priority rules, an architect allocation table by specialty (electrical, mechanical, network), a five-line weekly status note for Construction and Procurement, and a view of active builds and blockers (as of 2026-12-18).",
  "Biggest gap and the answer: no data center design work. Say so, show that intake plan, and add a one-page map of a data hall's design packages (electrical, mechanical and cooling, network) and which ones block construction; then point to program work you led, such as the Proptimal team of 4 engineers ([Leadership] in the story bank) [inferred from JD].",
  "Best \"why us\" fact: HPE announced a $1.2 billion order from Vultr for liquid-cooled AMD Helios racks on 2026-09-30, with no rack count or schedule published (as of 2026-09-30), and Vultr announced a 50 MW AMD cluster in Springfield, Ohio on 2025-12-02 (as of 2025-12-02). Builds like these are the demand this design queue serves; CEO J.J. Kardwell is quoted in both.",
  "Level, place and pay (live feed, 2026-12-23): remote in the United States, listed since 2026-11-11 and still open, no years of experience stated. The title says Technical Program Manager, while the body calls the job Program Manager, Data Center Architecture, so ask which level it is. Pay is $120,000 to $140,000, the same as the tracker; ask for the range for that level and give a narrow range inside it (\"The pay question, Virginia's pay law and market pay\").",
  "Your other Vultr applications: the Forward Deployed Engineer role (row 100, card vultr-forward-deployed-engineer.md) is Applied; the Customer Reliability Engineer role (row 190) is held, because Vultr's form allows at most 2 applications in any 30 days (as of 2026-12-23)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter",
    "Video, Zoom or Google Meet; length not reported",
    "Company recruiter",
    "Fit, pay, location, level"
   ],
   [
    "Peer interview",
    "Video; no puzzles",
    "A peer (here, likely an architect or a delivery TPM)",
    "Not reported"
   ],
   [
    "Hiring manager",
    "Video",
    "Hiring manager (here, likely the Director, Data Center Architecture)",
    "Not reported; one listed question on a conflict with another engineer"
   ],
   [
    "Director",
    "Video",
    "A director or more senior leader",
    "Not reported"
   ],
   [
    "Case or written exercise",
    "Not reported; an intake and tracking plan is the likely topic if one appears",
    "None",
    "None",
    "Not reported"
   ],
   [
    "Background check",
    "Only after an accepted offer",
    "None",
    "Not a test"
   ]
  ]
 },
 "ask": [
  "\"Where do design requirements come from today, customer contracts, site deals or internal plans, and how many active designs does the team carry? Are the Helios racks and the Ohio site in the queue now?\"",
  "\"How many architects are in the pool, by specialty, and where is the bottleneck right now?\"",
  "\"Which tools hold the design queue and the trackers: Smartsheet and Jira Plans, like the delivery TPMs, or something else?\"",
  "\"How do finished designs hand off to the Data Center & Network Delivery TPMs and to Construction, and where does that handoff break today?\"",
  "\"How much data center design knowledge do you expect on day one, and what should the first 90 days deliver? Is the seat a Program Manager or a Technical Program Manager level?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-pm"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "plan"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-people"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dc-build",
    "dc-power"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dc-capacity"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-risk",
    "pm-agile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "project",
    "rounds-dc"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dc-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gpu"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "vendors",
    "dc-supply",
    "hw",
    "changes",
    "pm-budget",
    "ship-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "dash",
    "excel",
    "worktools",
    "vague",
    "leader",
    "why",
    "recruiter",
    "questions",
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "p6"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-tools"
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
