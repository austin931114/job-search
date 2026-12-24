// Written by tools/card-digest.js from career-data/interview-prep/clipboard-sales-operations-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["clipboard-sales-operations-analyst"] = {
 "id": "clipboard-sales-operations-analyst",
 "employer": "Clipboard",
 "title": "Sales Operations Analyst",
 "tracker": 58,
 "score": "4.0",
 "status": "Assessment",
 "job": "bizops",
 "line": "printed in the posting: application review, a take-home of about 2 hours (48 hours to finish, AI tools encouraged), a 30-minute technical walkthrough with a small live change, a 30-minute manager interview, then for some an executive conversation, and references and an offer.",
 "risk": "both talks last only 30 minutes, so a long demo, a choice nobody can explain, or a live change that touches more rows than it should leaves no time to recover; in the manager talk, the same goes for a plan that changes live data before anyone has checked it [inferred from JD].",
 "first": [
  "rounds-revops",
  "routing",
  "crm-data",
  "ai-tools"
 ],
 "short": [
  "What decides it: practical work, then two 30-minute talks. In the technical walkthrough you demo what you built, explain your decisions and make a small live change. The manager interview is about communication, ownership, judgment and work that is not clearly defined (as of 2026-12-23).",
  "The job in one line: half builder, half operator of the live systems behind a sales team: account distribution, deal intelligence, competitor tracking and data syncs. AI agents do much of the work, and the analyst writes their specs and checks their output before it reaches production data.",
  "How Clipboard judges work: the reasoning counts more than the answer. Show the work, explain the trade-offs, label the assumptions, and write down the questions you would ask and how each answer would change the plan. It looks for ownership, clarity and sound judgment (2026-02-05).",
  "The habit to show in both talks is the safe change: say what will change, back it up, list the changes without saving them, try a small batch, compare the counts, and keep a way back [inferred from JD].",
  "The decision to know cold: who gets a lead or an account. Match it to a customer the CRM already knows, then apply the rules for kind of customer and area, and only then take turns among the reps who are free. Account distribution is the first system the posting names, so know the five steps by heart: match, rules, take turns, catch the rest, measure.",
  "The business in two lines: healthcare facilities post open shifts, and nurses and aides book them in an app. A facility pays only when a shift is filled, and Clipboard keeps the difference between what the facility pays and what the worker gets.",
  "Pay, place and safety: $75,000 to $110,000 base, full time, remote in North America with no US state named. The posting also says Clipboard never asks for money or bank details while hiring (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: 5 printed steps; no total time is given. Reports for other Clipboard roles describe 1 to 6 weeks [candidate reports only; not re-read].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application review",
    "The form on Ashby; no call",
    "Nobody",
    "Things you built, automated or owned"
   ],
   [
    "Take-home assessment",
    "About 2 hours of work, 48 hours to finish; AI tools encouraged",
    "Nobody; at Clipboard people, not AI, read every case",
    "Practical work; this card gives only the public format"
   ],
   [
    "Technical walkthrough",
    "30 minutes: a demo, your decisions, a small live change",
    "Not published",
    "Whether you understand what you built and can change it safely [inferred]"
   ],
   [
    "Manager interview",
    "30 minutes",
    "The manager",
    "Communication, ownership, judgment, work that is not clearly defined"
   ],
   [
    "Executive conversation (some candidates)",
    "Length not published",
    "An executive; for two other roles, a co-CEO",
    "Not published"
   ],
   [
    "References and offer",
    "After the talks",
    "The people you name",
    "Not published"
   ]
  ],
  "notes": [
   "Not published: who joins the walkthrough, how you share your screen, and whether AI tools are allowed during the live change. Ask all three before the call.",
   "The same idea runs through the company: all 7 other postings with printed steps (Account Manager, Customer Success Manager, SDR Manager, Field SDR, Strategic WFM Analyst, Strategic Fixer and Counsel) start with a case study and end with a culture or executive talk. The two account jobs give the reason: the work is remote and independent, so a case shows how you operate (as of 2026-12-23).",
   "No recruiter call is printed for this job, so your reasons for wanting it may come up for the first time with the manager [inferred]."
  ]
 },
 "ask": [
  "Which live system would I own first: account distribution, deal intelligence, competitor tracking or a data sync, and what breaks there most often?",
  "What may an AI agent change today without a person looking, and where does a person have to approve?",
  "When two rules claim the same account, who decides, and is that rule written down?",
  "Where does the truth about an account live, Salesforce or Snowflake, and which way does the sync run?",
  "Which weekly manual job do the reps still do that you would most like to see gone?",
  "Spare: when one customer runs nursing homes and a hospital, how do the two sales teams share it?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-revops"
   ],
   "why": "its parts on the walkthrough, the live change and the manager round use this posting as their example."
  },
  {
   "tier": "more",
   "ids": [
    "routing"
   ],
   "why": "account distribution is the first live system the posting names; read \"Lead routing: match first, then rotate\" and \"Territories and fair account distribution\"."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "merges, deduplication and account mapping are named, and it teaches a bulk change with a backup and a dry run."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "writing specs for AI and checking its output is a duty; read \"AI at work: specs, agents and checking the output\"."
  },
  {
   "tier": "more",
   "ids": [
    "design-defend"
   ],
   "why": "the walkthrough asks you to explain decisions and to change the system while they watch."
  },
  {
   "tier": "more",
   "ids": [
    "code-build"
   ],
   "why": "practice for the live change: a new rule goes in and the old behavior keeps working."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "supervising AI agents is a duty."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "output must be checked before it touches production data."
  },
  {
   "tier": "more",
   "ids": [
    "crm-admin"
   ],
   "why": "Salesforce flows and data model design are a nice to have, and its part on call recordings fits deal intelligence."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "ops-case"
   ],
   "why": "SQL is a strong plus and the way to answer revenue questions; read \"SQL on CRM data\", which also covers SOQL."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "hire-manager"
   ],
   "why": "the manager interview is about ownership and judgment."
  },
  {
   "tier": "more",
   "ids": [
    "vague",
    "pm-intake"
   ],
   "why": "unclear requests from reps, managers and leaders are a duty."
  },
  {
   "tier": "more",
   "ids": [
    "postmortem"
   ],
   "why": "the posting wants the underlying problem fixed, not only the symptom."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect",
    "pipes",
    "ipaas"
   ],
   "why": "data sync pipelines are a named system."
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs",
    "scripts",
    "api"
   ],
   "why": "scripts and scheduled jobs are a duty, and API work is a nice to have."
  },
  {
   "tier": "more",
   "ids": [
    "gtm-build"
   ],
   "why": "enrichment is named."
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "reconcile",
    "code-data"
   ],
   "why": "messy data problems, and reports that people can trust."
  },
  {
   "tier": "more",
   "ids": [
    "salesops",
    "metrics",
    "dash"
   ],
   "why": "revenue questions and reporting are a duty."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "the second printed step."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "explain"
   ],
   "why": "both talks reward a short, clear account, and communication is a printed topic."
  },
  {
   "tier": "more",
   "ids": [
    "leader",
    "hire-checks"
   ],
   "why": "printed steps, the first for some candidates only."
  },
  {
   "tier": "less",
   "ids": [
    "why",
    "questions"
   ],
   "why": "no recruiter call is printed, so the manager may ask; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "code-ai"
   ],
   "why": "whether AI is allowed during the live change is not published."
  },
  {
   "tier": "less",
   "ids": [
    "code-read"
   ],
   "why": "helps you explain code that an AI wrote [inferred]; not named."
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ],
   "why": "one report for a related role mentions deep questions [candidate reports only; not re-read]."
  },
  {
   "tier": "less",
   "ids": [
    "ind-health",
    "hc-plans"
   ],
   "why": "read only the line on Clipboard in the first and the part on nursing home data in the second; the posting does not ask for healthcare knowledge."
  },
  {
   "tier": "less",
   "ids": [
    "excel"
   ],
   "why": "not named here, though other employers test it for this kind of job."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the range is posted, and no step mentions pay."
  }
 ],
 "missing": [
  "A Slack bot that asks a person before it acts: a message with buttons, who may press them, and a log of each change. The posting names Slack bots; the site covers agents that wait for approval, but not Slack's own parts.",
  "Competitor tracking as a system: what to record about rivals, where it comes from, how fresh it is, and which rep needs it. The site covers battle cards only."
 ]
};
