// Role profile: Data and business analyst. Carried over from analyst-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "analyst",
  "order": 3,
  "blurb": "Data, business and operations analyst roles: Capital One, Affirm, Freddie Mac, Navy Federal, Fairfax County, Hilton.",
  "name": "Data and business analyst",
  "short": "Analyst",
  "testWord": "interview",
  "title": "Analyst interview practice",
  "lead": "Practice for data, business, and operations analyst interviews at Capital One, Affirm, Freddie Mac, Navy Federal Credit Union, Fairfax County and Hilton. All questions and scenarios here are original, written from official documentation and the employers' own pages. None is an employer's real question.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 3 hours 30 minutes, for every role",
    "less": "Before each interview"
  },
  "quizTitle": "Quiz",
  "quizLead": "Multiple-choice practice for analyst screens and interviews. Every question is original and written from the public source linked beside its answer. None is an employer's question.",
  "topics": [
    {
      "id": "sql",
      "name": "SQL",
      "tier": "more",
      "minutes": 45,
      "guide": "dai-sql",
      "who": "All roles"
    },
    {
      "id": "stats",
      "name": "Statistics and experiments",
      "tier": "more",
      "minutes": 45,
      "interview": "analytics",
      "who": "All roles"
    },
    {
      "id": "excel",
      "name": "Excel",
      "tier": "more",
      "minutes": 30,
      "guide": "ana-excel",
      "who": "All roles"
    },
    {
      "id": "bi",
      "name": "Power BI and Tableau",
      "tier": "more",
      "minutes": 30,
      "interview": "bi",
      "who": "All roles"
    },
    {
      "id": "case",
      "name": "Business cases",
      "tier": "more",
      "minutes": 40,
      "interview": "bi",
      "who": "Capital One, Affirm"
    },
    {
      "id": "payments",
      "name": "Payment networks",
      "tier": "less",
      "guide": "ana-pay",
      "who": "Capital One cases; card network jobs"
    },
    {
      "id": "credit",
      "name": "Credit and fraud risk",
      "tier": "less",
      "minutes": 60,
      "guide": "ana-credit",
      "who": "Freddie Mac, Affirm"
    },
    {
      "id": "salesops",
      "name": "Sales operations",
      "tier": "less",
      "minutes": 25,
      "interview": "revops",
      "who": "Clipboard, Kin, Leidos"
    },
    {
      "id": "ba",
      "name": "Requirements, delivery, and balance sheet risk",
      "tier": "less",
      "minutes": 35,
      "interview": "design",
      "who": "Navy Federal, business analysts"
    },
    {
      "id": "govdata",
      "name": "Public sector data",
      "tier": "less",
      "minutes": 30,
      "guide": "ana-gov",
      "who": "Fairfax County, public sector"
    },
    {
      "id": "metrics",
      "name": "Metric definitions and workforce numbers",
      "tier": "less",
      "minutes": 15,
      "interview": "bi",
      "who": "Recidiviz, Onebrief, Hilton"
    },
    {
      "id": "python",
      "name": "Python and pandas for analysts",
      "tier": "less",
      "minutes": 20,
      "guide": "dai-py",
      "who": "Analyst jobs whose posting asks for Python: 3 of 13 analyst postings require it, most often in fraud and risk. Live tasks are in the SQL and Python rounds guide."
    }
  ],
  "related": [
    "python",
    "modeling",
    "analysis",
    "pipelines",
    "databases",
    "analytics"
  ],
  "planTitle": "Study plan",
  "planIntro": "Do the steps tagged More important once, in order. Then, before each interview, do that employer's steps. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide only for what you missed. Times assume about a minute per quiz question.",
  "plan": [
    {
      "key": "sql",
      "tier": "more",
      "minutes": 45,
      "name": "SQL",
      "why": "Named in the Freddie Mac, Navy Federal, and Fairfax County postings. Do the 11 SQL exercises after the quiz; write each query before you look at the model.",
      "links": [
        [
          "Terms",
          "terms.html?topic=sql&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=sql&count=all&start=1"
        ],
        [
          "Exercises",
          "scenarios.html?types=sql"
        ],
        [
          "Guide",
          "guide.html#dai-sql"
        ]
      ],
      "topics": [
        "sql"
      ],
      "types": [
        "sql"
      ]
    },
    {
      "key": "stats",
      "tier": "more",
      "minutes": 45,
      "name": "Statistics and experiments",
      "why": "p-values, intervals, designing a test, and reading a result. Named in the Freddie Mac quantitative and Fairfax postings; A/B tests are in the RVO Health, Affirm and Recidiviz postings.",
      "links": [
        [
          "Terms",
          "terms.html?topic=stats&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=stats&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=analytics#t-st-pvalue"
        ]
      ],
      "topics": [
        "stats"
      ]
    },
    {
      "key": "excel",
      "tier": "more",
      "minutes": 30,
      "name": "Excel",
      "why": "Lookups, SUMIFS, references, PivotTables. Named in the Freddie Mac credit risk and Fairfax postings, and the Hilton workforce analytics posting requires pivot tables and VLOOKUP.",
      "links": [
        [
          "Terms",
          "terms.html?topic=excel&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=excel&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#ana-excel"
        ]
      ],
      "topics": [
        "excel"
      ]
    },
    {
      "key": "bi",
      "tier": "more",
      "minutes": 30,
      "name": "Power BI and Tableau",
      "why": "Star schema, measures, DAX, level of detail. Power BI for Fairfax; Tableau for Freddie Mac.",
      "links": [
        [
          "Terms",
          "terms.html?topic=bi&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=bi&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-powerbi"
        ]
      ],
      "topics": [
        "bi"
      ]
    },
    {
      "key": "co",
      "tier": "more",
      "minutes": 60,
      "name": "Business cases: Capital One and Affirm",
      "why": "Capital One says business analyst candidates face a mini case and then 2 to 3 more cases on Power Day, with \"a good deal of math\", and Affirm gave a case in 4 of 9 candidate accounts. Do the case scenarios out loud. Payment networks: Less important. Know who does what in a card purchase, because one 2025 Power Day case asked about card authorization; the rest is for a job at a card network.",
      "links": [
        [
          "Guide",
          "interview.html?guide=bi#t-case"
        ],
        [
          "Quiz",
          "quiz.html?topics=case&count=all&start=1"
        ],
        [
          "Cases",
          "scenarios.html?types=case,rank"
        ]
      ],
      "topics": [
        "case"
      ],
      "types": [
        "case",
        "rank"
      ]
    },
    {
      "key": "fm",
      "tier": "less",
      "minutes": 60,
      "name": "Credit and fraud risk: Freddie Mac, Affirm",
      "why": "LTV, DTI, delinquency, vintages, expected loss and CECL for Freddie Mac; fraud and credit score cutoffs for Affirm's risk team. Credit risk transfer: Can skip. Then the two credit SQL exercises.",
      "links": [
        [
          "Terms",
          "terms.html?topic=credit&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=credit&count=all&start=1"
        ],
        [
          "Scenarios",
          "scenarios.html?topic=credit"
        ],
        [
          "Guide",
          "guide.html#ana-credit"
        ]
      ],
      "topics": [
        "credit"
      ],
      "scenTopic": "credit"
    },
    {
      "key": "cs",
      "tier": "less",
      "minutes": 25,
      "name": "Sales and revenue operations: Clipboard, Kin, Leidos",
      "why": "Forecast categories, pipeline coverage, quota capacity, bookings versus revenue. The Cisco posting this step was written for has closed; the open applications are Clipboard (sales operations, with a take-home), Kin Insurance (revenue operations) and Leidos (growth operations). The interview guide on revenue operations covers the whole round.",
      "links": [
        [
          "Terms",
          "terms.html?topic=salesops&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=salesops&count=all&start=1"
        ],
        [
          "Scenarios",
          "scenarios.html?topic=salesops"
        ],
        [
          "Guide",
          "interview.html?guide=revops#t-coverage"
        ],
        [
          "Interview guide",
          "interview.html?guide=revops"
        ]
      ],
      "topics": [
        "salesops"
      ],
      "scenTopic": "salesops"
    },
    {
      "key": "nf",
      "tier": "less",
      "minutes": 35,
      "name": "Requirements and delivery: Navy Federal and business analyst jobs",
      "why": "User stories, acceptance criteria, process maps, Scrum roles and UAT. NCUA interest rate risk: Can skip unless the job is in asset liability management. Navy Federal names any assessment in the posting.",
      "links": [
        [
          "Terms",
          "terms.html?topic=ba&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=ba&count=all&start=1"
        ],
        [
          "Scenarios",
          "scenarios.html?topic=ba"
        ],
        [
          "Guide",
          "interview.html?guide=design#t-clarify"
        ]
      ],
      "topics": [
        "ba"
      ],
      "scenTopic": "ba"
    },
    {
      "key": "ff",
      "tier": "less",
      "minutes": 30,
      "name": "Fairfax County: public sector data",
      "why": "A panel of three or more, and some hiring processes add a written exercise. Privacy, small counts, survey margins, and dashboards for program managers.",
      "links": [
        [
          "Terms",
          "terms.html?topic=govdata&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=govdata&count=all&start=1"
        ],
        [
          "Scenarios",
          "scenarios.html?topic=govdata"
        ],
        [
          "Guide",
          "guide.html#ana-gov"
        ]
      ],
      "topics": [
        "govdata"
      ],
      "scenTopic": "govdata"
    },
    {
      "key": "beh",
      "tier": "less",
      "minutes": 45,
      "name": "Behavioral stories for that employer",
      "why": "Read its stated values, then build and time one story per prompt. Every employer here asks for examples from your work.",
      "links": [
        [
          "Behavioral drill",
          "behavioral.html"
        ],
        [
          "Hiring stages",
          "guide.html#ana-hiring"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 20,
      "name": "The day before: redo your misses",
      "why": "Use the quiz's missed-questions mode, then the interview-day checklist below.",
      "links": [
        [
          "Quiz",
          "quiz.html"
        ]
      ],
      "missed": true
    }
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<ul>\n      <li>Reread the posting. Pick two duties and have one story for each.</li>\n      <li>For a case: paper and pen, a calculator if allowed, and the structure profit = revenue - cost ready.</li>\n      <li>For a live SQL or Excel exercise: restate the output, ask about edge cases, build in steps, and check row counts.</li>\n      <li>For video interviews (Capital One requires video; Navy Federal may use Teams): test the camera and link 15 minutes early.</li>\n      <li>Fairfax County: your application is what was scored, so reread your own supplemental answers.</li>\n      <li>Have two questions for them about how the team measures success.</li>\n    </ul>",
  "background": "<p><b>Why this order.</b> Every posting in this track asks for at least one of SQL, Excel, or a BI tool, and the quantitative roles ask for statistics. Those four come first because they pay off in every interview. Business cases come fifth: Capital One and Affirm weigh them most, and a question on why a number moved can come up in any analyst interview. Each employer's own topic comes next, in the order its interviews are likely to come.</p>\n    <p><b>Where the facts come from.</b> Hiring stages and values come from the employers' careers pages and postings, read on 2026-12-16 and rechecked on 2026-12-23. Technical facts come from official documentation, linked on every quiz question. A research run checked 17 claims about Capital One, Freddie Mac, and Cisco with three independent reads each; the rest were read once. The full notes are <code>research/11-analyst-hiring.md</code> and <code>research/37-data-ai-verification-2026-12-23.md</code> in this repository.</p>\n    <p><b>What could not be confirmed.</b> No employer here publishes a scoring rubric or pass mark. Navy Federal's interview format was read on its own FAQ and interview guidance pages on 2026-12-23; its job 34692 could not be found. Fairfax County's class specification for Statistical and Data Specialist II could not be found. Capital One's interview articles are written mainly for students and early-career candidates; a senior role may differ. Two facts changed recently: the 2027 conforming loan limit is $855,400, and an appeals court upheld the ruling against the 21-cent debit cap of Regulation II in October 2026, effective when its mandate issues (both checked 2026-12-23).</p>",
  "footer": "Unofficial study notes. Not affiliated with any employer named here. Nothing on this page leaves your computer.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Work samples in the forms analyst hiring uses: read a table or chart, write a SQL query against sample tables, work a business case to a number and a recommendation, and write a short summary. Every item is original. None is an employer's question.",
  "scenarioTypes": {
    "mc": "Read the data",
    "sql": "SQL exercise",
    "case": "Business case",
    "rank": "Put in order",
    "judge": "Most and least effective",
    "write": "Written summary",
    "calc": "Work out the numbers",
    "script": "Write the Python"
  },
  "scenarioNotes": {
    "mc": "A table or chart and one best reading of it.",
    "sql": "Sample tables, a question, and a query you write.",
    "case": "A business problem worked step by step to a number and a recommendation.",
    "rank": "Steps of a method in the right order.",
    "judge": "A workplace situation and four responses.",
    "write": "A finding explained to a manager in a few sentences.",
    "calc": "Numbers to work out by hand or in a spreadsheet, with each step shown.",
    "script": "A small pandas task to write and run on the rows shown."
  },
  "scenarioHowTitle": "How the checking works",
  "scenarioHow": "<ul>\n<li><b>Read the data</b> and <b>most and least effective</b> items are scored, with a reason under every option.</li>\n<li><b>SQL exercises</b> do not run your query. The page looks for the clauses a correct query needs, then shows a model query, the result it returns on the sample rows, and why. Each model query was run against the sample rows in SQLite when the item was written. Compare your result with the expected one line by line.</li>\n<li><b>Business cases</b> check each number you enter and show the working. A case interview also scores how you structure the problem and explain it aloud, which a page cannot hear. Say your reasoning out loud as you go, then compare it with the model answer.</li>\n<li><b>Work out the numbers</b> items check each number you enter, within a small tolerance, and show every step.</li>\n<li><b>Python</b> items are pandas tasks. Write and run your script first, then compare it with the model answer. These were checked against the pandas docs, not run, and each explanation says so.</li>\n<li><b>Written summaries</b> get keyword checks, a self-check list, and a model answer. \"Copy for Claude feedback\" copies the task, your answer, and the criteria.</li>\n</ul>\n<p class=\"muted small\">No employer in this track publishes how it scores a work sample. Use the reasons to learn the method, not to memorize answers.</p>",
  "hideTierTags": true,
  "old": {
    "dir": "analyst-prep",
    "key": "analystPrep.v1",
    "prefix": "ana"
  }
});
