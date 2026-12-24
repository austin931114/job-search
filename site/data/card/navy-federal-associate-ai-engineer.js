// Written by tools/card-digest.js from career-data/interview-prep/navy-federal-associate-ai-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["navy-federal-associate-ai-engineer"] = {
 "id": "navy-federal-associate-ai-engineer",
 "employer": "Navy Federal Credit Union",
 "title": "Associate AI Engineer",
 "tracker": 13,
 "score": "4.1",
 "status": "Applied",
 "job": "ai-eng",
 "line": "Navy Federal's own steps: apply (a test only if a link came after you applied), a recruiter screen, interviews with the hiring manager and team (several rounds possible; the stage takes about 2 to 3 weeks), then a verbal offer, a letter and a background check. 2025 reports for Vienna technical jobs describe a recruiter call, sometimes a video call with one team member, then a panel of three or four mixing technical and behavioral questions: 2 to 3 rounds in all, a few weeks to about 3 months to an answer (candidate reports only; none for this title).",
 "risk": "the panel goes deep into your own projects, and the posting's core duties (evaluation datasets, monitoring and Responsible AI) are where report 013 finds the least evidence, so a project story without a test set and a before-and-after number is the likeliest way to fall short.",
 "first": [
  "project",
  "rag",
  "aieval"
 ],
 "short": [
  "What decides it: a recruiter screen, then interviews with the hiring manager and team, often ending in a panel of three or four that mixes technical and behavioral questions (as of 2026-12-23;; 2025 reports in) [candidate reports only, 3 of 8 for the panel].",
  "Rule for every round: Navy Federal asks candidates to answer in their own words and avoid AI tools or other outside help during interviews (as of 2026-12-23). Notes are fine on a phone call (as of 2026-12-23). No AI assistant on screen, ever.",
  "Practice this: a five-minute walk through one AI project you built, then the follow-ups \"how did you know it worked?\", \"what broke?\" and \"how would you monitor it in production?\". One report says the questions went deep into the candidate's own projects, with some Python coding problems (date not shown) [candidate reports only, 1 of 8].",
  "Biggest gaps (report 013): Responsible AI and governance, AI monitoring, evaluation frameworks, vector and graph databases, Databricks, and Microsoft Foundry. Honest answer: say which of these you have used, and for the rest name the closest thing you built and how you would learn the tool.",
  "\"Why us\": the role sits in the AI Center for Enablement (C4E), whose members \"contribute to platform, engineering, and operations\" to drive the adoption of AI (as of 2026-12-23), and Navy Federal serves more than 15 million members (as of 2026-05). Tie your answer to members first, the \"Integrity\" value (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: a recruiter screen, then one or two interviews (as of 2025) [candidate reports only, 4 of 8]; the employer says the interview stage \"can typically take about 2-3 weeks\" and may have several rounds (as of 2026-12-23); reports run from a few weeks to about 3 months (as of 2025) [candidate reports only, 2 of 8].",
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
    "Phone; length not reported",
    "Talent Acquisition recruiter",
    "Qualifications, interest, schedule"
   ],
   [
    "Team or hiring manager interview",
    "Microsoft Teams video or phone",
    "Hiring manager or one team member",
    "Your projects and skills"
   ],
   [
    "Panel",
    "Teams or on site in Vienna; \"multiple rounds\" possible",
    "Hiring manager and team; 3 or 4 people (engineers and a manager) in reports",
    "Technical and behavioral, mixed"
   ],
   [
    "Offer and background check",
    "Verbal offer from the recruiter, then a letter by email; check of employment, education, criminal and credit history",
    "Recruiter, onboarding team",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Which AI solutions has the team put into production, and how are they evaluated before each release?",
  "What does C4E give other teams today: a shared platform, reusable parts, or training?",
  "How does an AI use case get approved for fairness, privacy and model risk, given the scrutiny on automated decisions?",
  "Is the team moving to the new Foundry agent API before the classic agents retire, and what does that change for you?",
  "How many days a week does the team work on site in Vienna?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "the most reported round at Navy Federal is a deep look at your projects."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "evaluation datasets and automated evaluation are named."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agents and chatbots are named."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python is named; one report had Python problems."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "Navy Federal asks you to avoid AI tools in interviews; GitHub Copilot is named for the job."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "api"
   ],
   "why": "SQL, NoSQL and REST APIs are named."
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
   ],
   "why": "React or Angular with Node.js is named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "for \"how would you build\" questions."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "every panel has behavioral questions."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "CI/CD is named."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-ai"
   ],
   "why": "round patterns across employers."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "the guide asks you to know what sets Navy Federal apart; it has a sentence for Navy Federal and SR 26-2, the 2026 model risk guidance."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "the posting names AI governance and Responsible AI (report 013); fairness tests and when to delay a launch."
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
   "why": "the facts."
  },
  {
   "tier": "less",
   "ids": [
    "design-live",
    "design-defend",
    "aicost"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ml"
   ],
   "why": "one 2025 data scientist report asked about classic models."
  },
  {
   "tier": "less",
   "ids": [
    "aidata",
    "code-read",
    "azure"
   ],
   "why": "."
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
    "tests",
    "oa-start"
   ],
   "why": "only if a test link came; the FAQ says it must be done before the application counts."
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
    "hire-fit"
   ],
   "why": "the recruiter may ask why an associate title (report 013)."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "a verbal offer, a letter, then a check of employment, education, criminal and credit history."
  }
 ],
 "missing": [
  "graph databases, because the posting names vector and graph databases. Now on the site: what React is (components, props and state) in Languages in the posting that you do not use yet; how a regulated lender reviews AI for fairness and model risk, in Fintech: payments, lending, identity and insurance (SR 26-2 and decline reasons for credit models) and AI at work: use cases, value and rules (fairness tests and the four-fifths rule). Site wording to fix: the AI engineer sheet says Navy Federal \"bans\" AI in live rounds; its own page asks candidates to \"avoid\" AI tools or outside help (as of 2026-12-23)."
 ]
};
