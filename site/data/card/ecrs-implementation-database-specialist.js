// Written by tools/card-digest.js from career-data/interview-prep/ecrs-implementation-database-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["ecrs-implementation-database-specialist"] = {
 "id": "ecrs-implementation-database-specialist",
 "employer": "ECRS",
 "title": "Implementation Database Specialist",
 "tracker": 89,
 "score": "3.6",
 "status": "Applied",
 "job": "implementation",
 "line": "from other ECRS jobs only: an HR or phone screen, a department interview with a director or manager (with job shadowing in 2025), a lunch interview only in a 2011 report, then a final with the CEO in 2025; about 4 to 6 weeks to an offer; no test reported [candidate reports only].",
 "risk": "With 255 applicants by 2026-12-23 and no retail or point-of-sale work on the CV, a vague answer on item data loses: bring a step-by-step plan for cleaning a supplier file, learn the item data terms in the Missing list, and ask for the pay range in the first call.",
 "first": [
  "excel",
  "quality",
  "crm-data"
 ],
 "short": [
  "The evidence is thin. No report exists for this role. The ECRS reports found are search summaries for other jobs: a Customer Care Representative (review dated 2025-05-30) and a Deployment Coordinator review from 2015 that describes a January 2011 interview. Changed on 2026-12-23: the card counted a third, separate 2011 report, but a second search tied the 2011 interview to the 2015 review, and only two review addresses were found, so there are 2 or 3 reports; Glassdoor cannot be read directly, so this stays unresolved ( [candidate reports only]). They describe a slow, personal process of about 4 to 6 weeks: HR, a department director or manager, and in 2025 a final interview with the CEO ( [candidate reports only]).",
  "What likely decides it [inferred from JD]: proof that you can take a customer's or a supplier's messy product file, clean it, import it on time, and keep the customer and the project manager informed while you do it (as of 2026-12-21).",
  "The one thing to practice: cleaning a supplier product file in Excel (UPCs, duplicates, units, price formats), then saying how you keep a customer on schedule when their data is late. Both are the evaluation's predicted questions (as of 2026-12-22). Add how you calm that customer: de-escalation is one of the two topics the 2025 report lists, with past sales experience, in a process whose first two rounds HR and the customer care director ran; the summary does not say which round asked it ( [candidate reports only]). Corrected on 2026-12-23 (review): the card said it was asked in the rounds HR joined, which the summary does not show. An Excel or data exercise is plausible, since the posting requires advanced Excel and data set management via API [inferred from JD].",
  "Biggest gap: no retail inventory or buyer experience, which the posting prefers, and no point-of-sale work. Honest answer: \"I have not worked in retail. I have cleaned and loaded data from spreadsheets, PDFs and APIs, with checks that catch bad rows before they load.\" The application asked about retail inventory experience in an essay; give the same answer you gave there (see the status line of the evaluation report). Corrected on 2026-12-23 (review): the card quoted the essay, and this public repository keeps form answers out.",
  "\"Why us\" fact: ECRS keeps adding AI features to CATAPULT: Cognition analytics was live in 600+ stores by 2025-05-30, DemandFill 3.0 AI ordering reported results on 2025-12-11, and Vision Match produce recognition launched on 2026-11-11. All of them depend on clean item data, which is what this job builds [inferred from JD].",
  "Pay is not posted, and the evaluation expects it to be low for your level, so ask early (as of 2026-12-22). If asked for a number, give the same number you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git)."
 ],
 "steps": {
  "lead": "Typical: 3 or 4 conversations over about 4 to 6 weeks (2025: about 6 weeks from the first interview to the offer; 2011: about 4 weeks) ( [candidate reports only]). This rests on candidate reports only, all read as search summaries: a Customer Care Representative (review dated 2025-05-30; ECRS approached the candidate, who rated the difficulty average and the experience negative) and a Deployment Coordinator (a 2015 review of a January 2011 interview, called \"the old review\" below). The first pass read the 2011 details as a third report; they may come from the same 2015 review, so the EVP of HR, the department manager and the lunch interview below may all describe one 2011 interview. None is for an implementation or database role. The posting and the careers page list no steps, and ECRS publishes no interview prep page (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "HR or phone screen",
    "A phone interview (the old review); in 2025 HR joined the first two rounds; length not reported",
    "HR; the EVP of HR in the old review",
    "The 2025 questions include past sales experience and de-escalation; which round asked them is not shown"
   ],
   [
    "Department interview",
    "In 2025 the customer care director joined the first two rounds, and the candidate shadowed an employee during round 1; in the old review, an in-person interview after the phone interview, in a process it calls loosely structured, with probing questions",
    "The department director or manager; the department manager in the old review",
    "See step 1; the job itself [inferred from JD]"
   ],
   [
    "Online test or exercise",
    "Not reported",
    "Not reported",
    "Likely Excel and data handling [inferred from JD]"
   ],
   [
    "Take-home",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Lunch interview",
    "Only in the old review, after the in-person interview",
    "Not reported",
    "Not reported"
   ],
   [
    "Final",
    "In the 2025 report, a final interview with the CEO",
    "The CEO",
    "Not reported"
   ]
  ],
  "notes": [
   "Likely steps for this role [inferred from JD]: an HR phone screen; the implementation or database team manager; possibly an Excel or data exercise; maybe a project manager or an installer and trainer, the people this role works with; a final with a senior leader, since the 2025 report names the CEO."
  ]
 },
 "ask": [
  "For a new CATAPULT store, how much of the item file comes from the old point-of-sale system through POS Data Bridge, and how much from supplier files or the UPD?",
  "What share of suppliers now connect through Gateway EDI or EDI Fast Track, and how do you handle suppliers who still send spreadsheets?",
  "Which API does this role use for data set management: the Passport API, or the integration guidance published in March 2026?",
  "Which database does CATAPULT run on, and does this role write SQL or work only in Excel and import tools?",
  "How long before go-live does the database build start, where do delays usually begin, and how is data quality checked before the customer approves the import?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "excel"
   ],
   "why": "advanced Excel is required, and an Excel task is the likeliest test."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "evaluating supplier data, and checking that an import is complete and its totals right."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "manipulating and importing customer data, which the posting names: duplicates, bad data at entry, bulk changes with a backup and a dry run."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "when the supplier's item count and the customer's do not match."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "bringing a new store and its suppliers to go-live."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "customer implementation and supplier onboarding are the posting's core duties; this covers go or no-go, hand-over and an onboarding plan, though the posting does not name UAT or hypercare."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "the email updates and data requests the job sends every day."
  },
  {
   "tier": "more",
   "ids": [
    "pm-people"
   ],
   "why": "regular status updates to project managers."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "data set management via API is required."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "supplier connections to the Universal Product Database, which the posting names; its text touches file exchange."
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ],
   "why": "importing a customer's data to create its CATAPULT database, which the posting names, with a way back."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "the honest answer about CATAPULT and point-of-sale systems, which you have not used."
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ],
   "why": "de-escalation is one of the two topics the only recent ECRS report names (2025, for a customer care job; which round asked it is not shown) [candidate reports only], and this job keeps customers informed by phone when their data is late."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "expect \"why this role\", since the evaluation calls it below your level."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "why ECRS, for the final."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "it lists ECRS among software vendors for one industry, whose edge is deep knowledge of that industry's rules, which helps for why ECRS; its pricing and contract parts are far from the posting's data work, and there are no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "code-data"
   ],
   "why": "reading a messy product file, joining it to another and counting it, if Python is allowed; the posting names Excel and APIs, not code."
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ],
   "why": "in case the role writes SQL; ask."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-similar"
   ],
   "why": "what implementation interviews ask at other employers."
  },
  {
   "tier": "less",
   "ids": [
    "tests"
   ],
   "why": "if the recruiter names an Excel or data test."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "pay is not posted and may be low, so ask for the range first."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "the short recap after each round, with 190 applicants in the first day and 255 by the second."
  }
 ],
 "missing": [
  "Retail point-of-sale item and price data: UPC and PLU codes, SKU and vendor item codes, case pack and unit of measure, and price batches. The only UPC on the site is a fiber connector, and PLU and case pack appear nowhere. Checked on 2026-12-23: none of the new industry subjects covers retail; `ind-saas` names ECRS in one line only.",
  "Supplier EDI for item data: how suppliers send item, cost and price updates to a retailer by EDI instead of spreadsheets, as with ECRS's Gateway EDI and EDI Fast Track. The site mentions EDI only in passing: in the text behind Connect two systems (file links to old systems), in Freight cost analysis (`freight`: carrier status messages, EDI 214), in Lead times, stock and freight (`dc-supply`: a warehouse provider's EDI links), and as healthcare X12 files (claims and coverage checks) in Healthcare: who pays whom, health data and the 2027 deadlines (`ind-health`); nothing covers retail supplier item EDI. Corrected on 2026-12-23 (review): the freight and stock mentions were missing from this list."
 ]
};
