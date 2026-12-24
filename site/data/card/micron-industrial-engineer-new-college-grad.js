// Written by tools/card-digest.js from career-data/interview-prep/micron-industrial-engineer-new-college-grad.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["micron-industrial-engineer-new-college-grad"] = {
 "id": "micron-industrial-engineer-new-college-grad",
 "employer": "Micron Technology",
 "title": "New College Grad - Industrial Engineer",
 "tracker": 46,
 "score": "3.6",
 "status": "Applied",
 "job": "ie",
 "line": "a recruiter screen, an online assessment (reported in 2 Micron IE reports; platform not confirmed), a manager round, then a team panel or a director round; about 4 weeks to an offer in one Manassas report (candidate reports only; none for this title).",
 "risk": "Micron publishes no graduation window for new college grad roles, so the recruiter may decide that your graduation date and work years put you outside the program.",
 "first": [
  "hire-fit",
  "ie",
  "tests"
 ],
 "short": [
  "Settle eligibility first. Micron publishes no graduation window for new college grad roles. Its only stated rule is for interns, who must still be students through the internship, and this posting names no window and no limit on work years (as of 2026-12-23). Ask the recruiter in the first call whether your graduation date and work years fit (report 046 lists this gap).",
  "What decides it: fab scheduling math plus data skills. The posting names cycle time, throughput, equipment utilization, dispatching, queue-time management, simulation, statistics, SQL, one programming language, and Power BI or Tableau (as of 2026-12-07).",
  "Expect an online assessment first. Two Micron IE reports describe one, one of them with reasoning questions of the IQ test kind plus IE problems (dates not shown) [candidate reports only, 2 of 14]. Then a manager round and a team panel or director round [candidate reports only].",
  "The one case to practice: lots break their queue-time limit at one tool group. Work out how many tools the step needs, which lot goes next by critical ratio, and what you would measure (report 046) [inferred from JD].",
  "For \"why Micron\": Manassas will make the first US LPDDR5X for Apple from 2028, and Micron already combines data from more than 600,000 equipment sensors with agentic AI and factory simulation to find bottlenecks (as of 2026-12-17)."
 ],
 "steps": {
  "lead": "Typical: an online assessment, then 2 interviews (managers, then a director, in one IE report; date not shown) or a manager round and then a team panel (a Manassas planning engineer; as of 2025-04); about 4 weeks in one Manassas report (date not shown); and 15 to 21 days in Glassdoor's averages, with 19 days across 55 Engineer interviews and no average for industrial engineers (date not shown; Glassdoor pages read 2026-12-23 as a search summary) [candidate reports only]. Micron recruits new college grads all year; the August to March window on its page is for internships (as of 2026-11-25).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Panel of team members, or a director",
    "IE engineers, a director",
    "Technical depth, fit with the pace of a fab"
   ],
   [
    "Take-home",
    "Not reported",
    "",
    ""
   ]
  ],
  "notes": []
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
    "hire-fit"
   ],
   "why": "the eligibility gate; a new college grad job with work years behind you can bring \"overqualified\", and the recruiter's answer can end the application."
  },
  {
   "tier": "more",
   "ids": [
    "ie"
   ],
   "why": "the core of every technical round; the posting names cycle time, throughput, utilization and dispatching."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "two Micron IE reports start with an online assessment."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "the online assessment is a gate and its platform is not confirmed, so ask which test it is before you study for it."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "a minimum qualification."
  },
  {
   "tier": "more",
   "ids": [
    "fab"
   ],
   "why": "shifts, cleanroom pace and how a fab runs come up at Manassas."
  },
  {
   "tier": "more",
   "ids": [
    "stats"
   ],
   "why": "statistics is named for capacity planning."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "one programming language is required."
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "powerbi"
   ],
   "why": "dashboards and Power BI or Tableau are named."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "ETL pipelines are named."
  },
  {
   "tier": "more",
   "ids": [
    "oa-speed"
   ],
   "why": "one Micron IE online assessment had reasoning questions of the IQ test kind; a test-prep vendor claims SHL."
  },
  {
   "tier": "less",
   "ids": [
    "excel"
   ],
   "why": "common in IE work; not named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "agents"
   ],
   "why": "agentic AI is a preferred skill."
  },
  {
   "tier": "less",
   "ids": [
    "quality",
    "scripts"
   ],
   "why": "for root cause work on 24/7 systems."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code",
    "oa-ai"
   ],
   "why": "a prep site says HackerRank, 60 to 90 minutes, with no AI assistants allowed; Micron has not confirmed it, and SQL and Python are required."
  },
  {
   "tier": "less",
   "ids": [
    "ind-dc"
   ],
   "why": "its table has a row for this Manassas job; for \"why Micron\"."
  }
 ],
 "missing": [
  "Discrete-event simulation of a tool group: the posting names simulation; `ie` covers tool counts, critical ratio and control charts, and says to test a dispatching change in a simulation, but does not teach building one.",
  "Now on the site: queue-time limits and how a fab manages them, a More important part of Industrial engineering: bottlenecks, dispatching, lean and SPC.",
  "Semiconductor memory basics (DRAM versus NAND, and what HBM is): the site names these chips only in a table row. Now on the site: the front-end process flow at outline level (deposition, lithography, etch, implant, polishing, measurement), cycle time, X-factor and equipment states in Semiconductor fab basics; and what Manassas makes (DDR4 and LPDDR4) and why memory is scarce in 2026, in Cloud, data centers and chips."
 ],
 "market": "market-micron"
};
