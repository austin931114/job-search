// Written by tools/card-digest.js from career-data/interview-prep/ecrs-implementation-database-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["ecrs-implementation-database-specialist"] = {
 "first": [
  "excel",
  "quality",
  "ind-retail"
 ],
 "short": [
  "The evidence is thin. No report exists for this role. The ECRS reports found are search summaries for other jobs: a Customer Care Representative (review dated 2025-05-30) and a Deployment Coordinator review from 2015 that describes a January 2011 interview. Changed on 2026-12-23: the card counted a third, separate 2011 report, but a second search tied the 2011 interview to the 2015 review, and only two review addresses were found, so there are 2 or 3 reports; Glassdoor cannot be read directly, so this stays unresolved ( [candidate reports only]). They describe a slow, personal process of about 4 to 6 weeks: HR, a department director or manager, and in 2025 a final interview with the CEO ( [candidate reports only]).",
  "What likely decides it [inferred from JD]: proof that you can take a customer's or a supplier's messy product file, clean it, import it on time, and keep the customer and the project manager informed while you do it (as of 2026-12-21).",
  "The one thing to practice: cleaning a supplier product file in Excel (UPCs, duplicates, units, price formats), then saying how you keep a customer on schedule when their data is late. Both are the evaluation's predicted questions (as of 2026-12-22). Add how you calm that customer: de-escalation is one of the two topics the 2025 report lists, with past sales experience, in a process whose first two rounds HR and the customer care director ran; the summary does not say which round asked it ( [candidate reports only]). Corrected on 2026-12-23 (review): the card said it was asked in the rounds HR joined, which the summary does not show. An Excel or data exercise is plausible, since the posting requires advanced Excel and data set management via API [inferred from JD].",
  "Biggest gap: no retail inventory or buyer experience, which the posting prefers, and no point-of-sale work. Honest answer: \"I have not worked in retail. I have cleaned and loaded data from spreadsheets, PDFs and APIs, with checks that catch bad rows before they load.\" The application asked about retail inventory experience in an essay; give the same answer you gave there (see the status line of the evaluation report). Corrected on 2026-12-23 (review): the card quoted the essay, and this public repository keeps form answers out.",
  "\"Why us\" fact: ECRS keeps adding AI features to CATAPULT: Cognition analytics was live in 600+ stores by 2025-05-30, DemandFill 3.0 AI ordering reported results on 2025-12-11, and Vision Match produce recognition launched on 2026-11-11. All of them depend on clean item data, which is what this job builds [inferred from JD].",
  "Pay is not posted, and the evaluation expects it to be low for your level, so ask early (as of 2026-12-22). If asked for a number, give the same number you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git)."
 ],
 "steps": {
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
    "Likely Excel and data handling [inferred from JD]",
    "Not reported"
   ],
   [
    "Take-home",
    "Not reported",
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
  ]
 },
 "ask": [
  "For a new CATAPULT store, where does the item file come from: an export from the old point-of-sale system, supplier files or the UPD? And how much history does POS Data Bridge bring into Cognition?",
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-retail"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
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
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-similar"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  }
 ]
};
