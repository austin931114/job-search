// Written by tools/card-digest.js from career-data/interview-prep/vultr-technical-program-manager-dc-architecture.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vultr-technical-program-manager-dc-architecture"] = {
 "id": "vultr-technical-program-manager-dc-architecture",
 "employer": "Vultr",
 "title": "Technical Program Manager, Data Center Architecture",
 "tracker": 26,
 "score": "3.5",
 "status": "Applied",
 "job": "pm",
 "line": "no published process; the January 2026 Vultr report had four video interviews (recruiter, a peer, the hiring manager, a director) on Zoom or Google Meet, no puzzles, one listed question on a conflict with another engineer, about 2 weeks.",
 "risk": "the posting's first ideal-candidate line asks for a background in data center architecture and program management, and you have no data center design work; the role sits beside the Director, Data Center Architecture, who will test whether you understand the designs well enough to schedule them.",
 "first": [
  "rounds-pm",
  "plan",
  "pm-people"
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
  "lead": "Typical: 4 interviews in about 2 weeks (January 2026); about 3 weeks in a 2023 report (older); a March 2026 candidate was disappointed with the professionalism of the process [candidate reports only] (search summaries, read 2026-12-23). The posting went up on 2026-11-11 and was still listed on 2026-12-23.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "No reports either way; an intake and tracking plan is the likely topic if one appears",
    "None",
    "None"
   ],
   [
    "Background check",
    "Only after an accepted offer",
    "None",
    "Not a test"
   ]
  ],
  "notes": []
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
   ],
   "why": "the archetype, since Vultr prints no stages."
  },
  {
   "tier": "more",
   "ids": [
    "plan"
   ],
   "why": "one accurate view across every active build."
  },
  {
   "tier": "more",
   "ids": [
    "pm-people"
   ],
   "why": "status to Construction, Infrastructure & Operations, Procurement and leaders."
  },
  {
   "tier": "more",
   "ids": [
    "dc-build",
    "dc-power"
   ],
   "why": "what drives a build schedule and where design packages sit in it."
  },
  {
   "tier": "more",
   "ids": [
    "dc-basics",
    "dc-capacity"
   ],
   "why": "the vocabulary, MW and rack density."
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ],
   "why": "the guide's Vultr line (cloud servers and GPUs, 33 locations), why Vultr is a neocloud and not a hyperscaler, and why power and memory now limit new builds, for \"What do you know about our industry?\"."
  },
  {
   "tier": "more",
   "ids": [
    "pm-risk",
    "pm-agile"
   ],
   "why": "contract changes after design starts, and an intake queue with requirements you can check."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "project",
    "rounds-dc"
   ],
   "why": "the behavioral rounds and how data center employers hire."
  },
  {
   "tier": "less",
   "ids": [
    "vendors",
    "dc-supply",
    "hw",
    "changes",
    "delay",
    "capex",
    "dc-forecast"
   ],
   "why": "."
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
    "hire-pay",
    "offer",
    "hire-fit"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "p6"
   ],
   "why": "Vultr's delivery TPMs name Smartsheet and Jira Plans, not P6, so read it only for scheduling terms."
  },
  {
   "tier": "skip",
   "ids": [
    "code-puzzle"
   ],
   "why": ". Evidence: the January 2026 Vultr report had no puzzles [candidate reports only], and the posting asks for no coding."
  }
 ],
 "missing": [
  "The data center design process you would schedule: schematic design, design development, construction documents and answering RFIs. The site covers only the basis of design (\"Commissioning: test scripts, failed tests and turnover\"), design reviews (\"Design reviews and the quality plan\") and the RFI term (`ind-build`).",
  "GPU cluster design inputs, as Vultr's AI Cluster Architect posting frames them: a fixed power envelope, GPU, storage and network choices, and cooling.",
  "Hardware BOMs for a GPU cluster build: what is in one and which parts have the longest lead times.",
  "Smartsheet and Jira Plans: the tools Vultr's delivery TPMs name.",
  "Running intake for a pooled team of specialists: intake forms, priority rules, allocation by specialty. The nearest site topic, \"Use case intake and prioritization (AI business analyst and enablement)\", scores AI ideas. Where the site and the record differ: none found. The site names Vultr only in `ind-dc`, which agrees with this card on 33 locations; the tracker and report 026 agree with the live posting on pay."
 ]
};
