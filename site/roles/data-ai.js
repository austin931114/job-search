// Role profile: Data and AI engineer. Carried over from data-ai-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "data-ai",
  "order": 5,
  "blurb": "Data engineering, analytics engineering and applied AI roles: Coinbase, Comcast and FreeWheel, Navy Federal, ePlus.",
  "name": "Data and AI engineer",
  "short": "Data and AI",
  "testWord": "interview",
  "title": "Data and AI engineer interview practice",
  "lead": "Practice for data engineer, analytics engineer and applied AI engineer interviews at Coinbase, Comcast and FreeWheel, Navy Federal, and ePlus. All questions and scenarios are original and written from public documentation. None are an employer's.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 5 hours 20 minutes, for every role",
    "less": "Do the ones for the employers you are interviewing with"
  },
  "quizTitle": "Technical quiz",
  "quizLead": "Multiple-choice practice for technical screens and interviews. Every question is original and written from official documentation, linked beside each answer. None is an employer's question.",
  "topics": [
    {
      "id": "sql",
      "name": "SQL and window functions",
      "tier": "more",
      "minutes": 35,
      "guide": "dai-sql"
    },
    {
      "id": "python",
      "name": "Practical Python",
      "tier": "more",
      "minutes": 30,
      "guide": "dai-py"
    },
    {
      "id": "modeling",
      "name": "Data modeling",
      "tier": "more",
      "minutes": 30,
      "interview": "bi"
    },
    {
      "id": "pipelines",
      "name": "Pipelines and data quality",
      "tier": "more",
      "minutes": 30,
      "interview": "dataeng"
    },
    {
      "id": "reconcile",
      "name": "When two numbers disagree",
      "tier": "more",
      "minutes": 30,
      "interview": "bi"
    },
    {
      "id": "dbt",
      "name": "dbt",
      "tier": "less",
      "minutes": 30,
      "interview": "bi"
    },
    {
      "id": "streaming",
      "name": "Batch and streaming",
      "tier": "less",
      "minutes": 35,
      "interview": "design"
    },
    {
      "id": "cloud",
      "name": "Cloud data platforms",
      "tier": "less",
      "minutes": 30,
      "interview": "dataeng"
    },
    {
      "id": "llm",
      "name": "LLM applications",
      "tier": "more",
      "minutes": 40,
      "guide": "dai-llm"
    },
    {
      "id": "ops",
      "name": "Azure cloud operations",
      "tier": "less",
      "minutes": 25,
      "guide": "dai-ops"
    },
    {
      "id": "design",
      "name": "AI system design: assistants, agents and cost",
      "tier": "less",
      "minutes": 25,
      "guide": "dai-llm",
      "who": "AI engineer jobs"
    },
    {
      "id": "evals",
      "name": "Evals for LLM apps",
      "tier": "less",
      "minutes": 20,
      "guide": "dai-llm",
      "who": "AI engineer jobs"
    },
    {
      "id": "livecoding",
      "name": "Practical code with someone watching",
      "tier": "less",
      "minutes": 25,
      "guide": "psk-review",
      "who": "AI engineer and software jobs"
    },
    {
      "id": "aitools",
      "name": "AI coding tools and the rules on them",
      "tier": "less",
      "minutes": 15,
      "guide": "psk-aicode",
      "who": "Every role: ask before each round"
    }
  ],
  "related": [
    "databases",
    "bigdata",
    "analytics",
    "aiml",
    "stats",
    "excel"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide only for what you missed. Times assume about a minute per question plus reading for misses.",
  "plan": [
    {
      "key": "sql",
      "tier": "more",
      "minutes": 35,
      "name": "SQL",
      "why": "All five postings ask for SQL, and every candidate report that names a technical round names SQL. Window functions, NULLs, joins and grain.",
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
        ]
      ],
      "topics": [
        "sql"
      ]
    },
    {
      "key": "sqls",
      "tier": "more",
      "minutes": 60,
      "name": "SQL exercises",
      "why": "Write each query yourself against the sample tables, then compare with the model query and its result. This is the closest practice to a live SQL screen.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=sql"
        ]
      ],
      "types": [
        "sql"
      ]
    },
    {
      "key": "py",
      "tier": "more",
      "minutes": 30,
      "name": "Practical Python",
      "why": "Coinbase says it grades production-quality code, not optimal algorithms. Data structures, files, dates, pandas joins and pytest.",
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
          "Guide",
          "guide.html#dai-py"
        ]
      ],
      "topics": [
        "python"
      ]
    },
    {
      "key": "mod",
      "tier": "more",
      "minutes": 30,
      "name": "Data modeling",
      "why": "Coinbase asks for star and snowflake schemas. FreeWheel and Comcast ask for data warehousing and modeling. Grain, facts, dimensions and type 2 history.",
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
        ]
      ],
      "topics": [
        "modeling"
      ]
    },
    {
      "key": "pipe",
      "tier": "more",
      "minutes": 30,
      "name": "Pipelines and orchestration",
      "why": "Idempotent loads, backfills, Airflow, data quality checks and file formats. Every data posting here asks to build and maintain pipelines.",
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
        ]
      ],
      "topics": [
        "pipelines"
      ]
    },
    {
      "key": "design",
      "tier": "more",
      "minutes": 90,
      "name": "Design and debugging scenarios",
      "why": "Write a design for 20 to 30 minutes, then score it against the rubric. Do two designs now, the ones closest to your first interview, and all the debugging items. Coinbase ends most interview loops with a presentation to a panel, and candidates report design rounds at the others.",
      "links": [
        [
          "Designs",
          "scenarios.html?types=design"
        ],
        [
          "Debugging",
          "scenarios.html?types=debug,rank"
        ],
        [
          "How to answer, step by step",
          "interview.html?guide=design#answer"
        ],
        [
          "AI systems",
          "interview.html?guide=design#t-rag"
        ],
        [
          "Data pipeline",
          "interview.html?guide=design#t-pipeline"
        ]
      ],
      "types": [
        "design",
        "debug",
        "rank"
      ]
    },
    {
      "key": "beh",
      "tier": "more",
      "minutes": 45,
      "name": "Behavioral stories",
      "why": "Write 6 to 8 stories in the story bank first, then run the prompts for the employer you meet next. Each employer's values are quoted from its own page.",
      "links": [
        [
          "Practice",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "dbt",
      "tier": "less",
      "minutes": 30,
      "name": "dbt and analytics engineering",
      "why": "<b>Coinbase.</b> The posting asks for dbt or Airflow, Snowflake or Databricks, tests, documentation and GitHub pull requests with CI.",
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
        ]
      ],
      "topics": [
        "dbt"
      ]
    },
    {
      "key": "strm",
      "tier": "less",
      "minutes": 35,
      "name": "Spark and streaming",
      "why": "<b>FreeWheel.</b> The posting asks for streaming pipelines with Kinesis or Kafka and Spark or Flink. Shuffles, skew, watermarks, delivery guarantees and consumer lag.",
      "links": [
        [
          "Terms",
          "terms.html?topic=streaming&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=streaming&count=all&start=1"
        ],
        [
          "Guide",
          "interview.html?guide=design#t-batch"
        ]
      ],
      "topics": [
        "streaming"
      ]
    },
    {
      "key": "llm",
      "tier": "less",
      "minutes": 40,
      "name": "LLM applications",
      "why": "<b>Every AI engineer job, and Navy Federal.</b> For AI engineer titles this is More important: 8 of 11 target AI postings name RAG and 8 name agents, and agents come up in 14 of 30 AI engineer interview reports. The Navy Federal posting asks for agents and chatbots on Azure AI Foundry (now Microsoft Foundry), RAG, evaluation datasets, monitoring and Responsible AI controls.",
      "links": [
        [
          "Terms",
          "terms.html?topic=llm&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=llm&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dai-llm"
        ]
      ],
      "topics": [
        "llm"
      ]
    },
    {
      "key": "cloud",
      "tier": "less",
      "minutes": 30,
      "name": "Cloud data platforms",
      "why": "<b>ePlus, Navy Federal and Coinbase.</b> Azure networking and identity, storage, warehouses and lakehouses, and cost.",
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
          "Guide",
          "interview.html?guide=dataeng#t-snowflake"
        ]
      ],
      "topics": [
        "cloud"
      ]
    },
    {
      "key": "ops",
      "tier": "less",
      "minutes": 25,
      "name": "Operations, CI/CD and infrastructure as code",
      "why": "<b>ePlus.</b> The posting asks for Bicep, ARM or Terraform, Azure DevOps pipelines, monitoring, on-call and disaster recovery.",
      "links": [
        [
          "Terms",
          "terms.html?topic=ops&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=ops&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#dai-ops"
        ]
      ],
      "topics": [
        "ops"
      ]
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 15,
      "name": "The day before: redo your misses",
      "why": "A few hours after your other quizzes. Then go through the interview-day checklist.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=sql,python,modeling,pipelines,dbt,streaming,cloud,llm,ops&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "sql",
        "python",
        "modeling",
        "pipelines",
        "dbt",
        "streaming",
        "cloud",
        "llm",
        "ops"
      ],
      "missed": true
    }
  ],
  "skip": [
    "<b>Reading the whole study guide.</b> Read a section only when its quiz shows a gap.",
    "<b>The steps tagged Less important</b> until you have an interview with an employer that they name.",
    "<b>The background</b> at the bottom of this page: what each employer's process looks like and where the facts come from."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reread the posting. Pick two lines from it that your stories answer.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Live SQL: restate the question, ask about the grain, duplicates and NULLs, then write the query in small steps and check it on a few rows.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Live coding: say your plan first, start with the plain solution, name the edge cases, and test it out loud. An incomplete but clean answer is better than silence.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Design: requirements and numbers first, then the data flow, the model, failure handling, monitoring and cost. Say what you would check before choosing.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Behavioral: one story per answer, with your own actions and a number in the result.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Any online assessment or live round: no other person and no AI tool. The work must be yours alone.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Have two questions ready for the interviewer about the team's data and how success is measured.</span></label>\n  </div>",
  "background": "<p class=\"muted\">What each employer says about its process, how much algorithm coding to expect, and where the facts come from. All pages were read on 2026-12-16. The full note with every source is research/13-data-ai-engineer-hiring.md in this repository.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How much algorithm-style coding to expect</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Employer and role</th><th>What is known</th><th>Source</th></tr>\n      <tr><td>Coinbase, Data Analytics Engineer</td><td>Coinbase's own blog: a 30-minute vendor test of \"cognitive ability and culture alignment\", plus CodeSignal for Product, Engineering and Design roles. Its 2021 engineering post says pair programming looks for \"production-grade code\", not a \"Leetcode-style optimal solution\". This role sits in IT, so whether it gets CodeSignal is not stated. One 2026 analytics engineer report describes a screen of 4 SQL and 2 Python questions, the Python at LeetCode easy to medium. <b>Expect some timed Python, mostly SQL.</b></td><td><span class=\"tag src-amazon\">Employer</span> <span class=\"tag src-advice\">Candidate report</span></td></tr>\n      <tr><td>FreeWheel, Data Engineer 2</td><td>No official process page. Software engineer reports describe LeetCode-medium coding over about 4 rounds; no data engineer report was found. <b>The most likely of the five to include algorithm coding.</b></td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td>Comcast Business, Engineer 2</td><td>Closed, and limited to internal employees affected by a reorganization. Comcast data engineer reports describe SQL, Python or PySpark, ETL and behavioral rounds, with one saying LeetCode is \"less likely\".</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td>Navy Federal, Associate AI Engineer</td><td>The posting says \"An assessment may be required\" and lists \"software engineering fundamentals, including data structures, debugging, unit testing\". Reports describe a recruiter screen, then a behavioral and technical panel. No report mentions LeetCode-style coding.</td><td><span class=\"tag src-amazon\">Employer</span> <span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td>ePlus, Cloud Operations Engineer</td><td>No official process page. Reports describe a recruiter screen, then a conversational technical interview with engineers. No coding platform reported.</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n    </table></div>\n    <p class=\"muted small\">Candidate reports are unverified and few. They set topics and difficulty here, nothing more.</p>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">The postings</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Role</th><th>Status on 2026-12-16</th><th>Main skills asked for</th><th>Pay stated</th></tr>\n      <tr><td><a href=\"https://www.coinbase.com/careers/positions/8447396\" target=\"_blank\" rel=\"noopener\">Coinbase Data Analytics Engineer</a>, remote</td><td>Open, posted 2026-12-08</td><td>SQL, Python, dbt or Airflow, Snowflake or Databricks, star schemas, GitHub CI/CD, documentation</td><td>$117,385 to $138,100 base</td></tr>\n      <tr><td><a href=\"https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464\" target=\"_blank\" rel=\"noopener\">FreeWheel Data Engineer 2</a> (R450338), Reston</td><td>Open until 2027-01-15</td><td>Streaming with Kinesis or Kafka and Spark or Flink, Java, Scala or Python, SQL, warehousing, Databricks</td><td>$97,222 to $145,833 (Virginia)</td></tr>\n      <tr><td>Comcast Business Engineer 2, Data and Analytics (R450344)</td><td>Closed; internal only</td><td>Pipelines, data quality, Kubernetes, Teradata, Databricks, S3 and Redshift</td><td>$67,633 to $158,514 (national)</td></tr>\n      <tr><td><a href=\"https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/34618\" target=\"_blank\" rel=\"noopener\">Navy Federal Associate AI Engineer</a> (34618), Vienna, hybrid</td><td>Open, posted 2026-12-07</td><td>Agents and chatbots on Azure AI Foundry, RAG, evaluation and monitoring, Python, SQL, APIs, Databricks</td><td>$99,500 to $136,850</td></tr>\n      <tr><td><a href=\"https://job-boards.greenhouse.io/eplusinc/jobs/4375334009\" target=\"_blank\" rel=\"noopener\">ePlus Cloud Operations Engineer</a> (Req #1380), Herndon</td><td>Open, updated 2026-11-19</td><td>Azure operations and networking, Bicep, ARM or Terraform, Azure DevOps, Linux and Windows, SIEM, Kubernetes, on-call</td><td>$125,000 to $150,000 base</td></tr>\n    </table></div>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">Why this order</h3>\n    <ul>\n      <li><b>SQL first, with written exercises.</b> SQL is in every posting and every reported technical round. Writing queries is closer to a live screen than multiple choice.</li>\n      <li><b>Python next, as practical code.</b> Coinbase's own posts grade production-quality code over optimal algorithms. The two reports that mention Python difficulty put it at LeetCode easy to medium.</li>\n      <li><b>Modeling and pipelines before tools.</b> They are the design and judgment questions behind dbt, Airflow and Spark, and they carry to every role.</li>\n      <li><b>Role-specific topics last.</b> Each matches one posting. Study the one for your next interview first.</li>\n      <li><b>Test yourself; do not reread.</b> Practice testing beats rereading by about half a standard deviation (g = 0.51) in a meta-analysis of 118 articles. <a href=\"https://pubmed.ncbi.nlm.nih.gov/25150680/\" target=\"_blank\" rel=\"noopener\">Rowland 2014</a>.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How to get feedback</h3>\n    <ul>\n      <li><b>In the page.</b> Every quiz answer explains why and gives a reason for each wrong option. Every SQL exercise has a model query and its exact result. Every design has a rubric and a model answer.</li>\n      <li><b>From Claude.</b> Each page has a \"Copy for Claude\" button. Paste the result into a Claude session and ask for feedback, a mock follow-up question, or more practice on a weak topic.</li>\n      <li><b>Progress</b> is saved in this browser only. Nothing is sent anywhere.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written on 2026-12-16. Not affiliated with Coinbase, Comcast, FreeWheel, Navy Federal or ePlus, and contains no employer's assessment or interview content. The technical facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Practice in the shape of the live rounds: write SQL against sample tables, design a model or a pipeline out loud, diagnose a failed job, and design and evaluate an LLM feature. Every item is original and written from official documentation. None is an employer's question.",
  "scenarioTypes": {
    "sql": "Write the SQL",
    "design": "Design prompt",
    "debug": "Debug a failure",
    "rank": "Put in order",
    "script": "Write the Python"
  },
  "scenarioTiers": {
    "sql": "more",
    "design": "more",
    "debug": "more",
    "rank": "less",
    "script": "more"
  },
  "scenarioHowTitle": "How to use these items",
  "scenarioHow": "<ol>\n<li><b>SQL.</b> Read the tables, then write your query in the box before you look at anything else. Say your plan out loud first: the grain of the result, the edge cases (ties, NULLs, missing days), then the query. The page then shows the expected result and a model query. Every model query was run in SQLite and uses syntax PostgreSQL also accepts.</li>\n<li><b>Design.</b> Set a timer for the suggested minutes. Write or say your answer: the questions you would ask first, the design, the trade-offs, how it fails, and how you would test it. Then tick the rubric and read the model answer.</li>\n<li><b>Debug.</b> Choose the most likely cause. Each option shows why it is right or wrong.</li>\n<li><b>Order.</b> Put the steps in order. The score counts the pairs in the right order.</li>\n<li><b>Python.</b> Write the script in your own editor and run it before you open the model answer. The plain Python answers were run. Most pandas answers were checked against the pandas docs instead, because pandas was not installed where they were written, and each explanation says which.</li>\n</ol>\n<p class=\"muted small\">No employer in this track publishes a scoring rubric for these rounds. The rubrics here are a study aid built from the official documentation each item cites.</p>",
  "old": {
    "dir": "data-ai-prep",
    "key": "dataAiPrep.v1",
    "prefix": "dai"
  }
});
