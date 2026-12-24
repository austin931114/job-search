// Written by tools/card-digest.js from career-data/interview-prep/micron-ai-product-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["micron-ai-product-engineer"] = {
 "id": "micron-ai-product-engineer",
 "employer": "Micron",
 "title": "AI Product Engineer",
 "tracker": 2,
 "score": "4.2",
 "status": "Applied",
 "job": "ai-eng",
 "line": "a recruiter screen, possibly an online test (HackerRank, says a prep site; not confirmed), a hiring manager round of 30 minutes or more, then a technical panel of team members: 2 to 3 rounds after the recruiter and about 4 weeks to an offer in Manassas reports for other engineering roles (candidate reports only; none for this title).",
 "risk": "no semiconductor background and no product you owned through adoption, for a posting that has been open 97 days, so the team may have moved on or changed the scope.",
 "first": [
  "project",
  "agents",
  "aieval"
 ],
 "short": [
  "This is a product owner job and a builder job in one. One half is discovery, user stories, backlog and adoption; the other is Python, SQL, LLM APIs, tool calling and testing agents (as of 2026-09-17). Expect both halves in the same loop [inferred from JD].",
  "No report covers this title. Manassas engineers report a recruiter, a manager round of 30 minutes or more, then a technical panel of team members, about 4 weeks in all (as of 2025-04) [candidate reports only, 2 of 13]. Micron tells students that some roles add a technical assessment (as of 2026-11-25), so ask the recruiter whether one comes first.",
  "The one case to practice: a business team (finance or supply chain) says \"we want an AI assistant\". Turn that into users, a first version, a test set, an adoption measure and a rollout plan [inferred from JD].",
  "Biggest gap: no semiconductor background, and no product you owned through launch and adoption, because Proptimal is pre-launch (report 002). Honest answer: you owned product decisions as technical lead and product owner at Proptimal, and you have learned how Micron's memory is made and sold (see Gaps).",
  "For \"why Micron\": Micron says its AI spending paid back more than 10 times in fiscal 2026, and AI spending will grow several fold in fiscal 2027 (as of 2026-12-17).",
  "The posting is 97 days old. In the recruiter call, ask whether the team or the scope has changed since it opened (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: 2 to 3 rounds after the recruiter for Manassas engineers (as of 2025-04); about 4 weeks from first contact to offer in one Manassas report (date not shown); and 15 to 21 days in Glassdoor's averages, with 19 days across 55 Engineer interviews (date not shown; Glassdoor pages read 2026-12-23 as a search summary) [candidate reports only]. No source covers this title.",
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
    "Fit, on-site work in Manassas, timeline"
   ],
   [
    "Online test",
    "Possible, not confirmed for this title. A prep site says HackerRank, 60 to 90 minutes, for North American early-career and some experienced roles; a test-prep vendor claims SHL",
    "None",
    "Coding, reasoning or core concepts, in Micron's advice to students"
   ],
   [
    "Hiring manager round",
    "Video or in person, 30 minutes or more",
    "Hiring manager, sometimes with a second manager",
    "Your introduction, a project like this job, the project you are proudest of"
   ],
   [
    "Technical panel",
    "Panel of team members",
    "Engineers; for this job likely business partners too [inferred from JD]",
    "Depth on your projects; for data roles, ML step by step, SQL and probability"
   ],
   [
    "Take-home",
    "Not reported",
    "",
    ""
   ],
   [
    "Final round",
    "Not reported for this title",
    "",
    ""
   ]
  ],
  "notes": []
 },
 "ask": [
  "Micron says its AI spending paid back more than 10 times last year. For a product in the business function, which measure counts most: hours saved, a business number, or how many people use it?",
  "Which business teams does the Business Function team serve first: Finance, Supply Chain, Sales or a business unit?",
  "Do your AI products run on governed Snowflake data products, and do you use Cortex or call other model APIs?",
  "How do you test an agent before a business team relies on it, and who signs off?",
  "Nearly all first-draft code at Micron is written by AI. How does this team review and test that code?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "the manager round asks for a project like this job and your proudest one."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agentic AI, tool calling and workflow agents are named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "the posting asks you to test and validate agents."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "user research, personas and requirements are named."
  },
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ],
   "why": "user stories, acceptance criteria and sprint planning are named."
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
    "code-data"
   ],
   "why": "Python and data manipulation are named, and a short test is possible."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "context engineering and vector databases are named."
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ],
   "why": "the posting asks for semiconductor industry experience; why memory is scarce, and a sentence for this job."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "adoption is named; the case to practice is an AI assistant for a business team, with a rollout plan."
  },
  {
   "tier": "less",
   "ids": [
    "aidata"
   ],
   "why": "Snowflake and Cortex are preferred, not required."
  },
  {
   "tier": "less",
   "ids": [
    "metrics"
   ],
   "why": "for adoption and outcome measures."
  },
  {
   "tier": "less",
   "ids": [
    "pipes",
    "quality"
   ],
   "why": "you partner with data engineering on both."
  },
  {
   "tier": "less",
   "ids": [
    "api"
   ],
   "why": "API design is named; this subject is more about using APIs."
  },
  {
   "tier": "less",
   "ids": [
    "aicost"
   ],
   "why": "Micron measures AI payback, so cost can come up."
  },
  {
   "tier": "less",
   "ids": [
    "fab"
   ],
   "why": "the posting asks for semiconductor or related experience, but this team serves business functions."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-ai"
   ],
   "why": "its row for this job says no process is printed; Micron's only AI rule found covers application materials."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code",
    "oa-ai"
   ],
   "why": "a prep site says the online test is on HackerRank, 60 to 90 minutes, with no AI assistants allowed; Micron has not confirmed it."
  },
  {
   "tier": "less",
   "ids": [
    "oa-speed"
   ],
   "why": "a test-prep vendor claims SHL; not confirmed."
  }
 ],
 "missing": [
  "Semiconductor memory basics (what DRAM, NAND and HBM are and how they differ): the posting asks for semiconductor industry experience, and the site names these chips only in a table row. Now on the site: a fab's front end at outline level (deposition, lithography, etch, implant, polishing, measurement) in Semiconductor fab basics, and why memory is scarce in 2026 and HBM is sold out for 2027, with a sentence for this job, in Cloud, data centers and chips.",
  "Now on the site: product owner work after launch for an internal AI tool (training, rollout in waves, adoption measures) in AI at work: use cases, value and rules."
 ],
 "market": "market-micron"
};
