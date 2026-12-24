// Role profile: BI and analytics engineer (added 2026-12-22). The study plan follows the twenty things to learn first in interview.html?guide=bi.
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "bi-ae",
  "order": 3,
  "blurb": "Analytics engineer, BI engineer, BI developer and BI analyst roles: SQL, data models, dbt, Power BI, Tableau, Looker, and take-homes.",
  "name": "BI and analytics engineer",
  "short": "BI and AE",
  "testWord": "interview",
  "title": "BI and analytics engineer interview practice",
  "lead": "Practice for analytics engineer, BI engineer, BI developer, BI analyst and data analytics engineer interviews. It rests on 46 US job postings, employers' own interview pages, published grading guides and candidate reports, all read in December 2026. Every question and case is original. None is an employer's.",
  "modules": [
    "interview"
  ],
  "interviewNote": "What the rounds test: 25 topics at three levels, with model answers",
  "interviewLead": "The twenty things to learn first, 75 questions with spoken answers and the evidence behind each tag, 25 worked cases, and quick questions with answers.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "Asked in most interviews for this role, or for one of its two title groups",
    "less": "Asked sometimes. Do the ones that your posting names"
  },
  "quizTitle": "Technical quiz",
  "quizLead": "Multiple-choice practice for technical screens and interviews. Every question is original, with its source beside the answer. Each one is tagged More important, Less important or Can skip for this role.",
  "topics": [
    {
      "id": "sql",
      "name": "SQL: joins, windows and grain",
      "tier": "more",
      "minutes": 50,
      "guide": "dai-sql"
    },
    {
      "id": "reconcile",
      "name": "When two numbers disagree",
      "tier": "more",
      "minutes": 30,
      "interview": "bi"
    },
    {
      "id": "modeling",
      "name": "Dimensional modeling",
      "tier": "more",
      "minutes": 35,
      "interview": "bi"
    },
    {
      "id": "metrics",
      "name": "Metric definitions and semantic layers",
      "tier": "more",
      "minutes": 25,
      "interview": "bi"
    },
    {
      "id": "case",
      "name": "Business cases: why did this number move?",
      "tier": "more",
      "minutes": 25,
      "interview": "bi"
    },
    {
      "id": "dbt",
      "name": "dbt",
      "tier": "more",
      "minutes": 40,
      "interview": "bi"
    },
    {
      "id": "bi",
      "name": "Power BI and Tableau",
      "tier": "more",
      "minutes": 35,
      "interview": "bi"
    },
    {
      "id": "birounds",
      "name": "Interview rounds, take-homes and AI rules",
      "tier": "more",
      "minutes": 35,
      "guide": "ae-how"
    },
    {
      "id": "pipelines",
      "name": "Data quality, freshness and scheduling",
      "tier": "more",
      "minutes": 25,
      "interview": "dataeng"
    },
    {
      "id": "python",
      "name": "Light Python",
      "tier": "more",
      "minutes": 25,
      "guide": "dai-py"
    },
    {
      "id": "dashboards",
      "name": "Critiquing and improving a dashboard",
      "tier": "more",
      "minutes": 25,
      "interview": "bi"
    },
    {
      "id": "cloud",
      "name": "Query speed and warehouse cost",
      "tier": "less",
      "minutes": 20,
      "interview": "dataeng"
    },
    {
      "id": "stats",
      "name": "Experiments and basic statistics",
      "tier": "less",
      "minutes": 25,
      "interview": "analytics"
    },
    {
      "id": "saas",
      "name": "SaaS and finance metrics",
      "tier": "less",
      "minutes": 20,
      "interview": "bi"
    },
    {
      "id": "looker",
      "name": "Looker and LookML",
      "tier": "less",
      "minutes": 20,
      "interview": "bi"
    },
    {
      "id": "aidata",
      "name": "Data for AI tools, and checking AI-written SQL",
      "tier": "less",
      "minutes": 20,
      "interview": "bi"
    },
    {
      "id": "excel",
      "name": "Excel and Power Query",
      "tier": "less",
      "minutes": 20,
      "guide": "ana-excel"
    }
  ],
  "related": [
    "databases",
    "analytics",
    "salesops",
    "livecoding",
    "evals",
    "seloop",
    "analysis"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list. It follows the twenty things to learn first. For each topic: skim the terms, take the quiz, and read the guide only for what you missed. Say the model answers out loud. <b>Two title groups differ:</b> analytics engineer interviews lean on dbt, Python and take-homes, and BI titles lean on Power BI, dashboards and stakeholders.",
  "plan": [
    {
      "key": "twenty",
      "tier": "more",
      "minutes": 20,
      "name": "Read the twenty things first",
      "why": "The interview guide opens with twenty things to learn, in order. The steps below follow that order. Read them once now, and again right before the call.",
      "links": [
        [
          "The twenty",
          "interview.html?guide=bi"
        ],
        [
          "How people prepared",
          "guide.html#ae-how"
        ]
      ]
    },
    {
      "key": "sql",
      "tier": "more",
      "minutes": 50,
      "name": "SQL: total the \"many\" side first, and know four window patterns",
      "why": "SQL is in 43 of the 46 US postings we counted. Two habits decide most rounds: say what one row is before you join, and know the latest row, the running total, the change from last month, and the top few per group.",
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
          "Guide",
          "guide.html#dai-sql"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-sql"
        ]
      ],
      "topics": [
        "sql"
      ]
    },
    {
      "key": "sqls",
      "tier": "more",
      "minutes": 75,
      "name": "SQL out loud, with a clock",
      "why": "Write each query yourself, and say what you are doing while you type. Then check one total. Employers grade how you work: Amazon tells people to write down the requirements first and to keep asking questions.",
      "links": [
        [
          "Write the SQL",
          "scenarios.html?types=sql"
        ],
        [
          "Put it in order",
          "scenarios.html?types=rank"
        ],
        [
          "Live rounds",
          "interview.html?guide=bi#t-live"
        ]
      ],
      "types": [
        "sql",
        "rank"
      ]
    },
    {
      "key": "rec",
      "tier": "more",
      "minutes": 45,
      "name": "When two numbers disagree",
      "why": "13 of 46 postings name this kind of work, and a recruiting firm built its 2026 guides around it. Put an amount on every cause until the gap is explained.",
      "links": [
        [
          "Terms",
          "terms.html?topic=reconcile&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=reconcile&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-reconcile"
        ],
        [
          "Cases",
          "scenarios.html?topic=reconcile"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-reconcile"
        ]
      ],
      "topics": [
        "reconcile"
      ],
      "scenTopic": "reconcile"
    },
    {
      "key": "mod",
      "tier": "more",
      "minutes": 45,
      "name": "Star schemas, grain and history",
      "why": "Data modeling is in 76% of the postings, and nine of the ten published grading guides score the model or what one row means. Type 2 history comes later in the list, so learn grain first.",
      "links": [
        [
          "Terms",
          "terms.html?topic=modeling&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=modeling&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-star"
        ],
        [
          "Cases",
          "scenarios.html?topic=modeling"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-star"
        ]
      ],
      "topics": [
        "modeling"
      ],
      "scenTopic": "modeling"
    },
    {
      "key": "stories",
      "tier": "more",
      "minutes": 60,
      "name": "One project, five short stories, one story about AI",
      "why": "Monzo spends 45 minutes on your projects and a full hour on behavioral questions. Amazon asks two or three behavioral questions in each of five interviews, so have about ten stories ready for Amazon.",
      "links": [
        [
          "Practice",
          "behavioral.html"
        ],
        [
          "Model answers",
          "interview.html?guide=se#t-manager"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "met",
      "tier": "more",
      "minutes": 30,
      "name": "Define a number completely",
      "why": "What it counts, what it leaves out, which date, and who owns it. Know what you cannot add up: rates, counts of different people, and balances from several months. 14 of 25 BI postings ask for this.",
      "links": [
        [
          "Terms",
          "terms.html?topic=metrics&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=metrics&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-semantic"
        ],
        [
          "Cases",
          "scenarios.html?topic=metrics"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-semantic"
        ]
      ],
      "topics": [
        "metrics"
      ],
      "scenTopic": "metrics"
    },
    {
      "key": "case",
      "tier": "more",
      "minutes": 45,
      "name": "Split a number that moved",
      "why": "Volume times rate, then by group. One Capital One candidate passed the SQL and failed the business case (one person's report).",
      "links": [
        [
          "Terms",
          "terms.html?topic=case&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=case&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-case"
        ],
        [
          "Cases",
          "scenarios.html?topic=case"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-case"
        ]
      ],
      "topics": [
        "case"
      ],
      "scenTopic": "case"
    },
    {
      "key": "dbt",
      "tier": "more",
      "minutes": 50,
      "name": "dbt: three layers, and tests that prove the total",
      "why": "<b>For analytics engineer titles.</b> dbt is in 16 of those 21 postings and in only 4 of the 25 BI ones. Know staging, intermediate and marts, and why a green test run can still hide a wrong number.",
      "links": [
        [
          "Terms",
          "terms.html?topic=dbt&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=dbt&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-dbt"
        ],
        [
          "Cases",
          "scenarios.html?topic=dbt"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-dbt"
        ]
      ],
      "topics": [
        "dbt"
      ],
      "scenTopic": "dbt"
    },
    {
      "key": "bi",
      "tier": "more",
      "minutes": 45,
      "name": "The BI tool in the posting. If none is named, start with Power BI",
      "why": "<b>For BI titles.</b> Power BI is in 18 of 25 BI postings, and DAX in 12. A star model, measures, and which filters are in force.",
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
        ],
        [
          "Cases",
          "scenarios.html?topic=bi"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-powerbi"
        ]
      ],
      "topics": [
        "bi"
      ],
      "scenTopic": "bi"
    },
    {
      "key": "rnd",
      "tier": "more",
      "minutes": 50,
      "name": "The rounds, and asking before you build",
      "why": "What each round looks like, what people score, and how to handle a pretend stakeholder who wants everything by Friday.",
      "links": [
        [
          "Terms",
          "terms.html?topic=birounds&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=birounds&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-live"
        ],
        [
          "Cases",
          "scenarios.html?topic=birounds"
        ]
      ],
      "topics": [
        "birounds"
      ],
      "scenTopic": "birounds"
    },
    {
      "key": "take",
      "tier": "more",
      "minutes": 150,
      "name": "One practice take-home, with a timer",
      "why": "Two hours of work, then half an hour to explain it to somebody. All ten published grading guides score how you explain your work. State what one row is, test one total, and write a short README.",
      "links": [
        [
          "Take-home and a role-play",
          "scenarios.html?types=design&topic=birounds"
        ],
        [
          "How they grade",
          "interview.html?guide=bi#t-takehome"
        ]
      ]
    },
    {
      "key": "dq",
      "tier": "more",
      "minutes": 35,
      "name": "Why a number moved overnight",
      "why": "Check how fresh the data is and how many rows arrived before you blame the business. Warn people early. Data quality is in 67% of the postings.",
      "links": [
        [
          "Terms",
          "terms.html?topic=pipelines&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=pipelines&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=dataeng#t-daily"
        ],
        [
          "Cases",
          "scenarios.html?topic=pipelines"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-quality"
        ]
      ],
      "topics": [
        "pipelines"
      ],
      "scenTopic": "pipelines"
    },
    {
      "key": "py",
      "tier": "more",
      "minutes": 40,
      "name": "Easy Python without pandas",
      "why": "Python is in 17 of 21 analytics engineer postings and 12 of 25 BI ones. Dictionaries, sets, loops and messy rows. Leave hard algorithm problems alone, unless a recruiter tells you to expect them.",
      "links": [
        [
          "Terms",
          "terms.html?topic=python&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=python&count=all&start=1"
        ],
        [
          "Exercise",
          "scenarios.html?types=script"
        ],
        [
          "Guide",
          "guide.html#dai-py"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-code"
        ]
      ],
      "topics": [
        "python"
      ],
      "types": [
        "script"
      ]
    },
    {
      "key": "dash",
      "tier": "more",
      "minutes": 40,
      "name": "Critique a dashboard, and tell the story of one you built",
      "why": "<b>For BI titles.</b> Purpose first, then the number, then the message, then the design. Amazon's prep video tells people to be ready to talk about a dashboard they built.",
      "links": [
        [
          "Terms",
          "terms.html?topic=dashboards&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=dashboards&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-dashboard"
        ],
        [
          "Cases",
          "scenarios.html?topic=dashboards"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-dashboard"
        ]
      ],
      "topics": [
        "dashboards"
      ],
      "scenTopic": "dashboards"
    },
    {
      "key": "cloud",
      "tier": "less",
      "minutes": 30,
      "name": "Slow queries and their cost",
      "why": "20 of 46 postings ask for faster queries, models or reports. Read less, repeat less, and look at the plan before you change anything.",
      "links": [
        [
          "Terms",
          "terms.html?topic=cloud&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=cloud&count=all&start=1"
        ],
        [
          "Cases",
          "scenarios.html?topic=cloud"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-speed"
        ]
      ],
      "topics": [
        "cloud"
      ],
      "scenTopic": "cloud"
    },
    {
      "key": "stats",
      "tier": "less",
      "minutes": 35,
      "name": "Read a test in three looks",
      "why": "<b>Product and data analyst titles.</b> Are the groups the size you planned? How big is the effect? How wide is its range?",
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
        ],
        [
          "Cases",
          "scenarios.html?topic=stats"
        ],
        [
          "Model answers",
          "interview.html?guide=analytics#t-ab-design"
        ]
      ],
      "topics": [
        "stats"
      ],
      "scenTopic": "stats"
    },
    {
      "key": "saas",
      "tier": "less",
      "minutes": 30,
      "name": "Recurring revenue and retention",
      "why": "<b>Companies that sell subscriptions, and finance teams.</b> Five movements explain the change, and new customers never count in retention.",
      "links": [
        [
          "Terms",
          "terms.html?topic=saas&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=saas&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-saas"
        ],
        [
          "Cases",
          "scenarios.html?topic=saas"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-saas"
        ]
      ],
      "topics": [
        "saas"
      ],
      "scenTopic": "saas"
    },
    {
      "key": "look",
      "tier": "less",
      "minutes": 25,
      "name": "Looker and LookML",
      "why": "<b>Postings that name Looker.</b> The primary key of each view and the relationship of each join protect your totals.",
      "links": [
        [
          "Terms",
          "terms.html?topic=looker&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=looker&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-looker"
        ],
        [
          "Cases",
          "scenarios.html?topic=looker"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-looker"
        ]
      ],
      "topics": [
        "looker"
      ],
      "scenTopic": "looker"
    },
    {
      "key": "ai",
      "tier": "less",
      "minutes": 25,
      "name": "Data that AI tools can use",
      "why": "<b>Analytics engineer postings, and rising.</b> 7 of those 21 ask for it. Check AI-written SQL the way you check a person's.",
      "links": [
        [
          "Terms",
          "terms.html?topic=aidata&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=aidata&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=bi#t-ai"
        ],
        [
          "Cases",
          "scenarios.html?topic=aidata"
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-ai"
        ]
      ],
      "topics": [
        "aidata"
      ],
      "scenTopic": "aidata"
    },
    {
      "key": "excel",
      "tier": "less",
      "minutes": 25,
      "name": "Excel and Power Query",
      "why": "<b>County jobs and Power BI titles.</b> Power Query is in 9 of the 25 BI postings, and Excel in 4.",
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
        ],
        [
          "Model answers",
          "interview.html?guide=bi#t-service"
        ]
      ],
      "topics": [
        "excel"
      ]
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 20,
      "name": "The day before: redo your misses",
      "why": "A few hours after your other quizzes. Then go through the checklist, and read the twenty once more.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=sql,reconcile,modeling,metrics,case,dbt,bi,birounds,pipelines,python,dashboards,cloud,stats,saas,looker,aidata,excel&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ],
        [
          "The twenty",
          "interview.html?guide=bi"
        ]
      ],
      "topics": [
        "sql",
        "reconcile",
        "modeling",
        "metrics",
        "case",
        "dbt",
        "bi",
        "birounds",
        "pipelines",
        "python",
        "dashboards",
        "cloud",
        "stats",
        "saas",
        "looker",
        "aidata",
        "excel"
      ],
      "missed": true
    }
  ],
  "stages": [
    {
      "name": "Monzo",
      "roles": "Analytics engineer. A UK page, but the clearest public description of these rounds",
      "stages": [
        {
          "name": "Recruiter call, 30 minutes",
          "basis": "official",
          "what": "A two-way conversation, \"not an assessment\"."
        },
        {
          "name": "Initial call, 45 minutes",
          "basis": "official",
          "what": "One or two of your projects: the problem, the trade-offs, how it was used, what you learned."
        },
        {
          "name": "Take-home, one week",
          "basis": "official",
          "what": "Like the real work. They look at how you structure it, your trade-offs, and how you explain them."
        },
        {
          "name": "Case study, 1 hour",
          "basis": "official",
          "what": "A discussion, not a test you have to finish: clarify the problem, state assumptions, go in steps, name trade-offs and risks."
        },
        {
          "name": "Behavioral, 1 hour",
          "basis": "official",
          "what": "Your own part, your decisions, and examples where things did not go perfectly."
        }
      ],
      "focus": "One project told well, a star model you can defend, and work that is \"not over-engineered\".",
      "sources": [
        "https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo",
        "https://monzo.com/blog/the-ultimate-guide-on-using-ai-to-ace-an-interview-at-monzo"
      ]
    },
    {
      "name": "Amazon",
      "roles": "BI engineer",
      "stages": [
        {
          "name": "Online assessment",
          "basis": "official",
          "what": "Two SQL parts and a work-styles part."
        },
        {
          "name": "Phone screen, 60 minutes",
          "basis": "official",
          "what": "One or two of them. Some people skip this step."
        },
        {
          "name": "Five interviews, 55 minutes each",
          "basis": "official",
          "what": "SQL and basic scripting, visualization and metrics, business questions with basic statistics, and Leadership Principles."
        },
        {
          "name": "What one candidate says",
          "basis": "reported",
          "what": "The editor could not run code, and the hiring manager and the interviewer from another team seemed to count most. One commenter says they reported this post as spam."
        }
      ],
      "focus": "Joins, unions, HAVING, window functions and CTEs in a reasonable time, a dashboard you built, and about ten stories.",
      "sources": [
        "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
        "https://static.jobs.production.amazon-jobs.brightspot.cloud/bf/5d/07e4c33e47d6bbe40ddfb4754170/transcript-amazon-prep-video-business-intelligence-engineer.docx",
        "https://www.teamblind.com/post/amazon-business-intelligence-engineer-bie-l5-interview-2025-jdr2idmd"
      ]
    },
    {
      "name": "GitLab",
      "roles": "Analytics engineer. The steps have read the same since at least March 2023, so ask the recruiter",
      "stages": [
        {
          "name": "Recruiter screen, 30 minutes",
          "basis": "official",
          "what": "The page does not say what this call covers."
        },
        {
          "name": "Data manager or director",
          "basis": "official",
          "what": "The page does not say what they ask."
        },
        {
          "name": "Take-home",
          "basis": "official",
          "what": "Done in your own time."
        },
        {
          "name": "Data team and business partners",
          "basis": "official",
          "what": "One or more interviews with each, and possibly a vice president at the end."
        }
      ],
      "focus": "The job asks for years of work with Kimball models. For a take-home you may research with AI, if you cite it and answer in your own words.",
      "sources": [
        "https://handbook.gitlab.com/job-description-library/marketing/enterprise-data/analytics-engineer/",
        "https://about.gitlab.com/jobs/ai-interview-process/"
      ]
    },
    {
      "name": "incident.io",
      "roles": "Data team. The page is from 2022, so check it",
      "stages": [
        {
          "name": "Call, 20 to 30 minutes",
          "basis": "official",
          "what": "Your background in analytics and SQL, and what you want next."
        },
        {
          "name": "Technical call, 1 hour",
          "basis": "official",
          "what": "A talk about your past work: tools, a data model you built, trade-offs. They publish the questions in advance, and mention no SQL test."
        },
        {
          "name": "Take-home, 2 hours at most",
          "basis": "official",
          "what": "A write-up of two pages at most, and your SQL."
        },
        {
          "name": "Skills interview, 45 minutes",
          "basis": "official",
          "what": "About 20 minutes on your take-home. Then about 15 on a made-up case: how you would measure a new feature, and which data models you would build."
        },
        {
          "name": "Culture interview, 1 hour",
          "basis": "official",
          "what": "How you work with people."
        }
      ],
      "focus": "Two pages at most, with a clear recommendation and the SQL you used.",
      "sources": [
        "https://incident.io/blog/our-data-interview-process"
      ]
    },
    {
      "name": "Capital One",
      "roles": "Data and business analyst titles. The official steps come from its pages for students",
      "stages": [
        {
          "name": "Online test, about an hour",
          "basis": "official",
          "what": "For some positions. One candidate reports one basic SQL question and many multiple-choice ones."
        },
        {
          "name": "Mini case, about 30 minutes",
          "basis": "official",
          "what": "Typical for campus, business analyst, product manager and finance positions."
        },
        {
          "name": "Power Day",
          "basis": "official",
          "what": "Several video interviews in a row. Business analysts get two or three more cases and a product strategy talk. Everyone gets one or two job fit interviews."
        },
        {
          "name": "What one candidate says",
          "basis": "reported",
          "what": "For a data analyst job in McLean: a technical round with SQL on a business problem, and a final case of about two hours. That was the round they failed."
        }
      ],
      "focus": "Business cases with clean arithmetic, said out loud.",
      "sources": [
        "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101",
        "https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev",
        "https://prachub.com/interview-experiences/capital-one-data-analyst-interview-sql-and-final-business-case-815590f1a8"
      ]
    },
    {
      "name": "Navy Federal Credit Union",
      "roles": "Any role. Its offices include Vienna and Winchester, Virginia",
      "stages": [
        {
          "name": "Assessment",
          "basis": "official",
          "what": "Only for some jobs. The posting says so, and the link comes after you apply."
        },
        {
          "name": "Recruiter",
          "basis": "official",
          "what": "May contact you to talk about the role."
        },
        {
          "name": "Interviews",
          "basis": "official",
          "what": "With a panel that the hiring team picks, by phone, video or in person. Some jobs have more than one round. They may ask \"a mix of opinion-based, hypothetical and behavioral-style questions\"."
        }
      ],
      "focus": "Short stories in the order situation, task, action, result, and what sets this credit union apart from its competitors. The page asks you to avoid AI tools.",
      "sources": [
        "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs",
        "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance"
      ]
    },
    {
      "name": "Booz Allen",
      "roles": "Any role. A government contractor",
      "stages": [
        {
          "name": "Recruiter",
          "basis": "official",
          "what": "May contact you about your experience and goals, after the application is reviewed."
        },
        {
          "name": "Technical assessment",
          "basis": "official",
          "what": "For some roles: a skills-based test of the basic qualifications."
        },
        {
          "name": "Interviews",
          "basis": "official",
          "what": "Technical screens plus individual or panel interviews, online or in person. The camera has to be on, for assessments too."
        },
        {
          "name": "What candidates say",
          "basis": "reported",
          "what": "Data scientists describe one or two talks, mostly about their resume and past projects. We read these reports only as search summaries."
        }
      ],
      "focus": "The hardest problem in your last job, a time technology made something better, and how you chose a tool. AI help in the interview is prohibited unless they permit it.",
      "sources": [
        "https://www.boozallen.com/careers/candidate-resources.html",
        "https://www.boozallen.com/careers/candidate-resources/application-faqs.html",
        "https://www.dice.com/job-detail/b9bc83fd-db35-4d3b-8bdc-6ff1789434f9",
        "https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Data-Scientist-Interview-Questions-EI_IE2735.0,19_KO20,34.htm",
        "https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Research-Data-Scientist-Interview-Questions-EI_IE2735.0,19_KO20,43.htm"
      ]
    },
    {
      "name": "Deloitte (US)",
      "roles": "Any role. Consulting, with a large government practice",
      "stages": [
        {
          "name": "First interview",
          "basis": "official",
          "what": "A recruiter sets it up. It is about your background, the company and the role."
        },
        {
          "name": "Two to three rounds in total",
          "basis": "official",
          "what": "By phone, video or in person: \"a mix of behavioral, technical, and case-based interviews, depending on the role\"."
        },
        {
          "name": "What candidates say",
          "basis": "reported",
          "what": "Two analysts in the government practice describe a case plus one or two talks about themselves. We read these reports only as search summaries."
        }
      ],
      "focus": "One practice case, and stories in the order situation, task, action, result. AI is fine for preparing, and not allowed in interviews or assessments unless they permit it.",
      "sources": [
        "https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips.html",
        "https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/using-ai-tools-in-recruitment-process.html",
        "https://www.glassdoor.com/Interview/Deloitte-GPS-Analyst-Interview-Questions-EI_IE2763.0,8_KO9,20.htm"
      ]
    },
    {
      "name": "Other employers near Washington",
      "roles": "Data and analyst titles. Little is known, and what candidates say was read only as search summaries",
      "stages": [
        {
          "name": "Peraton",
          "basis": "official",
          "what": "A first screening with the hiring team, then more interviews with the same team."
        },
        {
          "name": "BAE Systems and ICF",
          "basis": "official",
          "what": "No AI tools in interviews. BAE says so on its careers page, ICF in its postings."
        },
        {
          "name": "SAIC and CACI",
          "basis": "reported",
          "what": "An analyst in Reston met the team lead and a supervisor. A data analyst in California had a phone screen and one round with a manager."
        },
        {
          "name": "Guidehouse",
          "basis": "reported",
          "what": "A data analyst was asked about SQL and Python in past projects. Another analyst was asked about Excel and Power BI. A data scientist had a live Python round in 2022."
        },
        {
          "name": "MITRE",
          "basis": "reported",
          "what": "Several people gave a technical talk to a panel, often 20 minutes long and on a topic they could choose."
        }
      ],
      "focus": "Your own resume, line by line: what you did, with which tool, and when. One project ready as a 20-minute talk.",
      "sources": [
        "https://www.careers.peraton.com/experienced-professionals",
        "https://jobs.baesystems.com/global/en/faq",
        "https://builtin.com/job/senior-data-analyst-databricks-remote-usa/9847035",
        "https://www.glassdoor.com/Interview/SAIC-Analyst-Interview-Questions-EI_IE41130.0,4_KO5,12.htm",
        "https://www.glassdoor.com/Interview/CACI-International-Interview-Questions-E1201_P2.htm",
        "https://www.glassdoor.ie/Interview/Guidehouse-Data-Analyst-Interview-Questions-EI_IE2188107.0,10_KO11,23.htm",
        "https://www.glassdoor.com/Interview/Guidehouse-Analyst-Interview-Questions-EI_IE2188107.0,10_KO11,18.htm",
        "https://www.glassdoor.com/Interview/Guidehouse-Data-Scientist-Interview-Questions-EI_IE2188107.0,10_KO11,25.htm",
        "https://www.glassdoor.com/Interview/MITRE-McLean-Interview-Questions-EI_IE3976.0,5_IL.6,12_IC1158535.htm"
      ]
    }
  ],
  "skip": [
    "<b>Hard algorithm problems</b>, unless a recruiter tells you to expect them. The pages of Monzo, Amazon, GitLab and incident.io name no such round, though Amazon's links to a sample coding question.",
    "<b>Memorizing DAX or LookML functions.</b> Know the ideas, and say that you would look up the name.",
    "<b>Slowly changing dimension type 3</b>, beyond one sentence. Kimball calls it infrequent.",
    "<b>Reading an employer's public take-home</b> before they send it to you. It would not be fair to the other candidates."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Read the posting again. Which tool does it name, and which two lines do your stories answer?</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Ask the recruiter, if you have not yet: what is this round, how long is it, which tool, and what is the rule on AI and documentation?</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Switch off AI suggestions in your editor, unless they told you to use them.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Live SQL: say the question back, ask what one row is, say your plan, build in steps, and check one total.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Two numbers disagree: ask what each one means before you name a cause.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Dashboard: ask who uses it and what they decide, before you talk about colors.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Your project: problem, your part, the hard choice, the result, and what you would change. Five minutes.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>When you do not know something, say so, and say how you would find out.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Two questions for them: how do you decide what a metric means here, and what does the first project look like?</span></label>\n  </div>",
  "background": "<p class=\"muted\">Where the facts come from, and how far to trust them.</p>\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What the counts rest on</h3>\n    <ul>\n      <li><b>46 US job postings</b> from 36 employers, dated April 16 to December 22, 2026: 21 analytics engineer titles and 25 BI titles. We counted them by hand and by script, so a number can be off by one or two. A posting shows what an employer wants, which is not the same as what it asks.</li>\n      <li><b>17 published take-homes</b> for analytics engineers and similar roles. Ten say how they score. Their names are left out here on purpose.</li>\n      <li><b>Candidate reports</b> are single anonymous people. Reddit could not be read at all. Glassdoor was read only as summaries from a search engine, so treat those reports as weaker.</li>\n      <li><b>Blogs, coaches and vendors</b> are marked. Some of them sell courses or software.</li>\n    </ul>\n    <h3>The importance tags</h3>\n    <p><b>More important:</b> at least half of the postings of one title group ask for it, and an employer page, a published take-home or a candidate report shows it being tested. <b>Less important:</b> some postings ask for it, or only one kind of evidence supports it. <b>Can skip:</b> rare in postings, and we found nobody testing it. The tags on single quiz questions are our judgment.</p>\n    <p>The <a href=\"interview.html?guide=bi\">interview guide</a> lists every source.</p>\n  </div>",
  "footer": "Unofficial practice written on 2026-12-22. Not affiliated with any employer named here, and contains no employer's assessment or interview content.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Practice in the shape of the rounds: write SQL, find the fault, work out a business case, design a model, critique a dashboard, do a two-hour take-home, and answer an upset message. Every item is original.",
  "scenarioTypes": {
    "sql": "Write the SQL",
    "debug": "Find the fault",
    "design": "Design, critique or define",
    "case": "Business case",
    "calc": "Work out the numbers",
    "mc": "Read the evidence",
    "judge": "Best and worst response",
    "rank": "Put in order",
    "write": "Write it",
    "script": "Write the Python"
  },
  "scenarioTiers": {
    "sql": "more",
    "debug": "more",
    "design": "more",
    "case": "more",
    "calc": "more",
    "judge": "more",
    "rank": "more",
    "write": "more",
    "script": "more",
    "mc": "less"
  },
  "scenarioHowTitle": "How to use these items",
  "scenarioHow": "<ol>\n<li><b>SQL and Python.</b> Say your plan out loud first: what one row is, the odd cases, then the query. The SQL answers were run in SQLite on the rows shown, and the plain Python answers in Python. Most pandas answers were checked against the pandas docs instead of run, and each explanation says which.</li>\n<li><b>Design, critique or define.</b> Set a timer. Write or say your answer, then tick the points you covered and read the model answer.</li>\n<li><b>Business cases and numbers.</b> Work on paper. Give the answer in one sentence before you explain it.</li>\n<li><b>Find the fault.</b> Choose the most likely cause. Each option shows why it is right or wrong.</li>\n<li><b>The take-home</b> is under \"Design, critique or define\". It needs two hours without a break.</li>\n</ol>\n<p class=\"muted small\">The importance tag stands next to each title. DAX, LookML, Tableau and BigQuery items were checked against the documentation and not run.</p>"
});
