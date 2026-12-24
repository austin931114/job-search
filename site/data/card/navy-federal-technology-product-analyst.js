// Written by tools/card-digest.js from career-data/interview-prep/navy-federal-technology-product-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["navy-federal-technology-product-analyst"] = {
 "id": "navy-federal-technology-product-analyst",
 "employer": "Navy Federal Credit Union",
 "title": "Technology Product Analyst (33203)",
 "tracker": 86,
 "score": "4.0",
 "status": "Applied",
 "job": "data-eng",
 "line": "Navy Federal's own steps: apply (a test only if a link came after you applied), a recruiter screen, interviews with the hiring manager and team (several rounds possible; the stage takes about 2 to 3 weeks), then a verbal offer, a letter and a background check. 2025 reports for other Vienna technical jobs describe a recruiter call, sometimes a video call with one team member, then a panel of three or four mixing technical and behavioral questions, a few weeks to about 3 months in all (candidate reports only; none for this job family).",
 "risk": "the posting says typically 5 to 8 years and names six governance and modeling tools that report 086 does not find in your work, so the screen can stop on years and tools unless you show the governance work inside your pipeline jobs.",
 "first": [
  "sql",
  "code-data",
  "quality"
 ],
 "short": [
  "The posting is open, and it stops taking applications at the end of 2027-01-05, Eastern time: the job feed's end time is 2027-01-06 05:00 UTC, and the job page says \"Apply Before 01/06/2027, 12:00 AM\" (as of 2026-12-23). The posting adds that it may close early or stay open longer at the hiring team's choice. Your application from 2026-12-22 is already in. The job is half business analyst, half hands-on engineer for Enterprise Data Governance: requirements from data stewards, plus Python and SQL code for data quality, metadata, lineage and automation (as of 2026-12-22).",
  "What decides it: a recruiter screen, then interviews with the hiring manager and team, often a panel of three or four that mixes technical and behavioral questions (as of 2026-12-23;; 2025 reports in) [candidate reports only, 3 of 7].",
  "Practice this: write SQL that finds duplicate and orphan member records, turn it into a data quality rule with a threshold, and explain to a data steward in plain words what fails and who fixes it.",
  "Biggest gaps (report 086): the posting says typically 5 to 8 years, and names Ataccama, Alation, Collibra, Unity Catalog, Erwin and Hackolade. Honest answer: give your years as they are, show the governance work inside your pipeline jobs (validation, standard definitions, lineage of a broken number), and say which tools you have not used.",
  "Rule for every round: Navy Federal asks candidates to avoid AI tools or other outside help during interviews (as of 2026-12-23).",
  "\"Why us\": the job protects \"sensitive and Navy Federal member data\" and makes it trustworthy for more than 15 million members (as of 2026-12-22;; as of 2026-05)."
 ],
 "steps": {
  "lead": "Typical: a recruiter screen, then one or two interviews (as of 2025) [candidate reports only, 3 of 7]; the employer says the interview stage \"can typically take about 2-3 weeks\" and may have several rounds (as of 2026-12-23); reports range from weeks to about 3 months (as of 2025) [candidate reports only, 2 of 7].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Online assessment",
    "Only if the posting needs one; the link comes after you apply and must be done before the application counts",
    "Nobody",
    "Not reported for technical jobs"
   ],
   [
    "Recruiter screen",
    "Phone",
    "Talent Acquisition recruiter",
    "Qualifications, years, interest"
   ],
   [
    "Team or hiring manager interview",
    "Microsoft Teams video or phone",
    "Hiring manager or one team member",
    "Your projects, Python and SQL"
   ],
   [
    "Panel",
    "Teams or on site in Vienna; \"multiple rounds\" possible",
    "Hiring manager and team; 3 or 4 people in reports",
    "Technical and behavioral, mixed"
   ],
   [
    "Offer and background check",
    "Verbal offer, then a letter by email; check of employment, education, criminal and credit history",
    "Recruiter, onboarding team",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Which tools are live today: Ataccama for data quality, and which catalog (Alation, Collibra or Unity Catalog)?",
  "How is a typical week split between hands-on Python and SQL work and requirements and steward work?",
  "Which data domains come first for lineage and quality rules, and who are their stewards?",
  "How does the team show that governance helps the business, for example fewer data incidents or faster access requests?",
  "How does Enterprise Data Governance work with the AI Center for Enablement on data for AI tools?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "named in the posting; the core of quality rules."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python is named."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "data quality and observability are named."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "pipelines and integrations are named."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "data structures and modeling tools are named."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "discovery talks with business units are named."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "\"clear business language\" is named."
  },
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ],
   "why": "requirements are a main duty."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "git",
    "pipeline"
   ],
   "why": "APIs, Git and CI/CD are named."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "debugging and code reviews are named."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "cloud data lakes and warehouses are named."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "every panel is partly behavioral."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "the posting names Ataccama, Alation, Collibra, Unity Catalog, Erwin and Hackolade; how to say plainly which you have not used."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "the guide asks you to know what sets Navy Federal apart from other financial firms; it explains credit unions, with a sentence for Navy Federal."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro"
   ],
   "why": "the guide asks for an elevator pitch about you, your goals and how you will contribute."
  },
  {
   "tier": "more",
   "ids": [
    "ind-how",
    "ind-fin"
   ],
   "why": "has the facts."
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ],
   "why": "its master data section explains data stewards, golden records and lineage, the words of this job."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-analyst"
   ],
   "why": "it has a Navy Federal row (steps, the assessment rule, the AI rule); the start page files this title under the Data analyst sheet."
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ],
   "why": "Navy Federal asks you to avoid AI tools in interviews."
  },
  {
   "tier": "less",
   "ids": [
    "azure"
   ],
   "why": "Azure is preferred, not required."
  },
  {
   "tier": "less",
   "ids": [
    "reconcile",
    "db-choose",
    "aidata"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "dbt",
    "stream"
   ],
   "why": "not named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "the product analyst title is new to you; show the requirements half from your product owner work."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "only if a test link came after you applied; the FAQ says it must be done before the application counts."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the posting gives the range; give the same number as on the form."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "the guide asks for a thank-you email to the recruiter the next day."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "the start waits on a check of employment, education, criminal and credit history."
  }
 ],
 "missing": [
  "data governance practice and tools: catalogs such as Collibra and Alation, Ataccama quality rules, and how lineage is captured in practice (none of the three tools is mentioned); Erwin and Hackolade modeling tools (no mention). Now on the site: SAFe (the Agile Release Train and PI Planning), which similar Navy Federal postings asked for, in Agile, Scrum and requirements; data stewards, golden records, master data and lineage in Technical basics for TPM interviews; OpenLineage in the deeper reading of Data pipelines: load, schedule, repair; Unity Catalog in the deeper reading of Warehouses: speed and cost."
 ]
};
