// Written by tools/card-digest.js from career-data/interview-prep/micron-industrial-engineer-new-college-grad.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["micron-industrial-engineer-new-college-grad"] = {
 "first": [
  "why",
  "ie",
  "tests"
 ],
 "market": "market-micron",
 "short": [
  "Settle eligibility first. Micron publishes no graduation window for new college grad roles. Its only stated rule is for interns, who must still be students through the internship, and this posting names no window and no limit on work years (as of 2026-12-23). Ask the recruiter in the first call whether your graduation date and work years fit (report 046 lists this gap).",
  "What decides it: fab scheduling math plus data skills. The posting names cycle time, throughput, equipment utilization, dispatching, queue-time management, simulation, statistics, SQL, one programming language, and Power BI or Tableau (as of 2026-12-07).",
  "Expect an online assessment first. Two Micron IE reports describe one, one of them with reasoning questions of the IQ test kind plus IE problems (dates not shown) [candidate reports only, 2 of 14]. Then a manager round and a team panel or director round [candidate reports only].",
  "The one case to practice: lots break their queue-time limit at one tool group. Work out how many tools the step needs, which lot goes next by critical ratio, and what you would measure (report 046) [inferred from JD].",
  "For \"why Micron\": Manassas will make the first US LPDDR5X for Apple from 2028, and Micron already combines data from more than 600,000 equipment sensors with agentic AI and factory simulation to find bottlenecks (as of 2026-12-17)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Phone or video; length not reported",
    "Recruiter",
    "Eligibility, on-site work, shifts and on-call"
   ],
   [
    "Online assessment",
    "Online. Platform not confirmed: HackerRank for 60 to 90 minutes per a prep site; SHL per a test-prep vendor",
    "None",
    "Reasoning plus IE problems (one report); engineering basics (a process engineer)"
   ],
   [
    "Manager round",
    "30 minutes or more; video or in person",
    "Hiring manager or managers",
    "Introduction, projects, lean, analytical skill"
   ],
   [
    "Technical panel or director round",
    "Panel of team members, or a director. Some reviews name a presentation, so ask if you need slides",
    "IE engineers, a director",
    "Technical depth, fit with the pace of a fab"
   ],
   [
    "Take-home",
    "Not reported",
    "",
    "",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "With LPDDR5X for Apple coming to Manassas from 2028, how will the new product mix change the scheduling team's work?",
  "Micron combines data from more than 600,000 sensors with agentic AI and factory simulation to find bottlenecks. Does the Scheduling team build or own those simulation models?",
  "Which dispatching approach runs today: fixed rules such as critical ratio, or an optimizer like the one in Micron's 2024 scheduling paper?",
  "When a lot gets close to its queue-time limit, what does the system do, and what does the engineer do?",
  "What breaks most often during an on-call week, and when does a new engineer join the rotation?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ie"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stats-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "powerbi"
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
    "oa-speed"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-micron"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "excel"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "quality",
    "scripts"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code",
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-dc"
   ]
  }
 ]
};
