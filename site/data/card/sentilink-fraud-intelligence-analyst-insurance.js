// Written by tools/card-digest.js from career-data/interview-prep/sentilink-fraud-intelligence-analyst-insurance.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["sentilink-fraud-intelligence-analyst-insurance"] = {
 "id": "sentilink-fraud-intelligence-analyst-insurance",
 "employer": "SentiLink",
 "title": "Fraud Intelligence Analyst, Insurance",
 "tracker": 135,
 "score": "3.7",
 "status": "Applied",
 "job": "data-analyst",
 "line": "no published steps; the one FIT report (June 2026) describes long behavioral rounds and a take-home that took the candidate 3 days, about 5 steps in all; other loops ended with founders, such as the CEO and CTO in a May 2026 engineering loop; SentiLink loops average 27 days.",
 "risk": "fraud, identity and insurance are all new to you, in a job judged on fraud calls, and the take-home's content, time limit and AI rule are unknown.",
 "first": [
  "id-fraud",
  "credit",
  "sql",
  "takehome"
 ],
 "short": [
  "Evidence is thin. The only Fraud Intelligence Team (FIT) Analyst report, from June 2026, describes long behavioral rounds and a take-home that took the candidate 3 days; they were turned down after 3 of about 5 steps (search summaries, as of 2026-12-23) [candidate reports only]. Other SentiLink loops ran 7 to 10 conversations, and a May 2026 engineering loop ended with the CEO and CTO (as of 2026-12-23) [candidate reports only].",
  "What decides it: judgment on ambiguous fraud cases, explained clearly, plus the four values (Follow through, Deep understanding, Whatever it takes, Do something smart). FIT analysts label cases at scale, size new fraud patterns and write narratives for partners (as of 2026-12-12).",
  "The one exercise: the only follow-up chain on record, from a data science interview, went from reading a model result, to what you would do next, to how you would advise the client (date not shown; as of 2026-12-23) [candidate reports only]. Practice it on an insurance case: a new policy application scores high for synthetic identity; what do you check first, what would change your mind, which label do you give and how sure are you, what do you tell the carrier [inferred from JD]. Add a SQL query for applications that share a phone, email or address within days [inferred from JD].",
  "The take-home: it took the FIT candidate 3 days, and no report gives its content, time limit or AI rule; an engineer's timed take-home needed AI tools to finish, and a search summary says they were allowed (undated; as of 2026-12-23) [candidate reports only]. When it comes, ask the recruiter for all three, and the expected output.",
  "Biggest gap: no fraud, identity or insurance work, against 2 to 3 years asked in fraud, risk or a related analytical field (as of 2026-12-22). Say fraud is new (the Deep understanding value ends \"Don't BS\"; as of 2026-12-23), then bridge: classifiers you measured (patent classification from 62 to 71 percent), the Llama threat classifier and CVE database at CrowdStrike, and data checks that cut validation time 50 percent.",
  "For \"why us\": SentiLink was the first company live on eCBSV, the Social Security Administration's consent-based SSN check, and checks more than 3 million identities a day (as of 2026-12-12). Insurance is a new push: FIT seats for insurance, healthcare, public sector and anti-money-laundering (AML) opened in December, and an insurance account executive role on 2026-12-10 (as of 2026-12-23).",
  "Level and logistics: the job is built for early-career people who learn fast, so expect \"why this level?\" (as of 2026-12-12); answer with the pull toward fraud and the paths from FIT into Product, Data Science or Solutions that the posting names. It is remote in the US at $110,000 to $120,000 plus equity, with in-person SentiWeeks twice a year and team offsites (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: about 5 steps in the FIT report, 7 to 10 in other roles' loops, 3 to 4 weeks. Glassdoor counts 62 SentiLink interviews: 58.1 percent positive, difficulty 3.11 of 5, 27 days on average; named stages are phone 22 percent, one-on-one 21, skills test 16, panel 12, background check 11, presentation 7 (as of 2026-12-17) [candidate reports only]. SentiLink's careers page calls interviews a two-way conversation, with a high bar for preparation and clear thinking (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Video or phone; length not reported; Ashby scheduling",
    "A recruiter",
    "Motivation, remote work, pay, vertical"
   ],
   [
    "Hiring manager",
    "Video; length not reported",
    "Likely a FIT lead",
    "Fraud reasoning, learning speed"
   ],
   [
    "Take-home",
    "Took one FIT candidate 3 days (June 2026); limit and AI rule not reported",
    "The team",
    "Find, label and size fraud; write it up"
   ],
   [
    "Long behavioral rounds",
    "Several video rounds",
    "Not reported",
    "The four values"
   ],
   [
    "Possible fraud case or founders round",
    "A fraud case walk-through in a 10-round loop (role not named); founder rounds of 30 to 45 minutes (Senior Solutions Engineer, early 2024); a final with the CEO and CTO (Software Engineer, May 2026)",
    "Founders in two loops",
    "Fraud judgment, fit"
   ],
   [
    "Background check",
    "Named in 11 percent of Glassdoor reports",
    "Not applicable",
    "Not applicable"
   ]
  ],
  "notes": []
 },
 "ask": [
  "What does an insurance case look like here: policy applications, quotes, claims, or all three, and which fraud types do carriers bring most?",
  "How are FIT labels checked and fed back into the models, and how would my label quality be measured in my first 90 days?",
  "The new FIT leaders are meant to transform the team. What changes for analysts in 2027?",
  "Do analysts work in Intercept, in SQL and notebooks, or both, and how much of the week is case review against pattern analysis?",
  "How do analysts support retrostudies for insurance prospects, and what does a move from FIT into Data Science or Solutions look like?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "credit"
   ],
   "why": "cutoffs, a review band, precision and recall."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ],
   "why": "strongly preferred in the posting; live coding in a Model Risk Analyst loop."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "SQL or Python experience is strongly preferred in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data"
   ],
   "why": "it took one FIT candidate 3 days."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "long behavioral rounds and a values question."
  },
  {
   "tier": "more",
   "ids": [
    "bizcase",
    "case-worth"
   ],
   "why": "size a pattern and the loss it avoids."
  },
  {
   "tier": "more",
   "ids": [
    "ml-basics"
   ],
   "why": "reading a model result is the reported chain."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "narratives for partners, and advice to the client."
  },
  {
   "tier": "more",
   "ids": [
    "limit"
   ],
   "why": "fraud is new, and the values reward saying where your knowledge ends."
  },
  {
   "tier": "more",
   "ids": [
    "why",
    "hire-fit"
   ],
   "why": "why fraud, and why an early-career role."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "\"What do you know about our industry?\", synthetic identity fraud and what eCBSV confirms, KYC and CIP, and a retro study answer (added 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "id-fraud"
   ],
   "why": "the posting's first duty, investigating and labeling cases: fraud types as they look in an application, insurer fraud, link analysis and label checks by sampling."
  },
  {
   "tier": "more",
   "ids": [
    "fraud-score"
   ],
   "why": "precision and recall in the riskiest basis points, outcome labels and seasoning for retrostudies."
  },
  {
   "tier": "less",
   "ids": [
    "stats-basics",
    "quality",
    "advise",
    "writing",
    "ai-tools",
    "rounds-analyst",
    "hire-pay"
   ],
   "why": "(the range is posted,)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for FIT; an unnamed role's 10-round loop had an easy LeetCode-style question, so treat it as a risk check only."
  }
 ],
 "missing": []
};
