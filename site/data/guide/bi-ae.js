// Study guide sections of the BI and analytics engineer role. The longer version of each part is in interview.html?guide=bi.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "ae-how",
    "title": "How six people prepared",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "order": 2,
    "from": "bi-ae:ae-how",
    "sub": "Six people describe what they did before their interviews. Read them as examples, not as proof.",
    "summary": [
      "**What they did:** three of the six put SQL practice first, two of them under time pressure. The same three gave experiments, metrics or business cases their own practice time.",
      "**Where it went wrong:** two others say the weak spot was how they answered, not how much they knew. One rebuilt the weak answers, and one practiced explaining out loud.",
      "**Timed coding:** put most of your timed practice into SQL, add easy Python without pandas, and leave hard algorithm problems alone unless a recruiter tells you to expect them.",
      "**Ask the recruiter** what the round is, whether it is SQL, Python or both, which tool you will use, and what the rule on AI is.",
      "**Read these as examples:** five of the six report an offer, but none of them can show that their way of studying caused it."
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How do people prepare for a data interview?",
        "p": "Six people wrote down how they prepared. Three put SQL practice first, two of them against the clock. The same three gave experiments, metrics or business cases their own practice time. Two others found that their weak spot was how they answered, not how much they knew. One rebuilt the weak answers after three final rounds, and one practiced explaining out loud. Five of the six report an offer, but six people are examples, not proof."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "SQL first, with a clock: five easy or medium questions in 40 minutes.",
          "Experiments, metrics and business cases get practice time of their own.",
          "Easy Python without pandas: dictionaries, loops, grouping, messy rows.",
          "Say it out loud. Knowing an answer and saying it are two skills.",
          "Ask the recruiter: SQL or Python, which tool, and what the rule on AI is."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What do you ask the recruiter before a technical round?** Is there a live coding round, and is it SQL, Python or both? How long is it? Which tool will I use, and can I run the query? May I look things up, and what is your rule on AI? Which database is it, because a few functions differ?",
          "**Do I need hard algorithm problems?** Mostly not. Monzo, GitLab and Amazon describe no algorithm round for data jobs. Leave them alone, unless a recruiter tells you to expect them.",
          "**I freeze when somebody watches. What helps?** Practice with a clock, out loud, and write answers from scratch. One data engineer passed the take-homes but froze in live rounds, and trained exactly that."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Only reading solutions. Two of the six knew enough and still answered badly, so say your answers out loud."
      },
      {
        "h": "What six people did",
        "tier": "less",
        "table": {
          "head": [
            "Who",
            "What they practiced",
            "Result"
          ],
          "rows": [
            [
              "Product data scientist, Nov 2025",
              "One SQL course, then three weeks of SQL problems. Two free courses, on statistics and on A/B testing. Metric and business questions were the hardest",
              "Got the job"
            ],
            [
              "Business analyst at Swiggy in India, Sep 2026",
              "Medium and hard SQL problems inside the time limit of the real test, plus A/B testing",
              "Offer"
            ],
            [
              "Product analyst, Sep 2024 (older)",
              "SQL under time pressure on two practice sites (they say one is enough), one book on online experiments, and the product and case chapters of an interview book",
              "Six offers from eight final rounds"
            ],
            [
              "Data scientist, spring 2026 (sells a course)",
              "After three final rounds, worked out where the answers fell short and rebuilt them",
              "One offer from the first three finals, four from the next five"
            ],
            [
              "Consultant at Spotify, 2026",
              "An AI assistant was allowed in the live round. They wrote the SQL without it, and said openly that they used it for Python syntax. They advise others to practice mostly without AI",
              "Got the job (a consulting assignment)"
            ],
            [
              "Data engineer, 2023 (a personal blog, not linked because its address names a private person)",
              "Passed take-homes but froze in live rounds. Practiced explaining out loud, and writing answers from scratch",
              "Not stated"
            ]
          ]
        }
      },
      {
        "h": "If timed coding is your weak spot",
        "tier": "more",
        "p": "**Evidence:** Amazon's online assessment for BI engineers has two SQL parts, and candidates report timed or live SQL at Instacart, Netflix, Coinbase and Capital One (candidate reports only). Monzo, GitLab, Amazon and incident.io describe no algorithm round."
      },
      {
        "ul": [
          "Most of your timed practice goes into SQL. Five easy or medium questions in 40 minutes is a good set (our advice).",
          "Practice easy Python without pandas: dictionaries, loops, grouping, messy rows.",
          "Leave hard algorithm problems alone, unless a recruiter tells you to expect them. Monzo, GitLab, Amazon and incident.io describe no algorithm round. Amazon's page does link to a sample coding question, so open that before you interview there.",
          "If you freeze under a clock, practice with a clock, out loud.",
          "Ask the recruiter: \"Is there a live coding round, and is it SQL, Python or both?\" It is a normal question."
        ]
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**The recruiter asks: do you have any questions about the technical round?** Yes, a few, so that I prepare for the right thing. Is there a live coding round, and is it SQL, Python or both? How long is it, and is it one long problem or several short ones? Which tool will I use: a shared document, a notebook, or an editor that runs the query, so that I can see results? May I look things up in the documentation, and what is your rule on AI assistants? Which database is it, for example PostgreSQL or Snowflake, because a few functions differ? And is there a take-home? If so, about how long should it take, and how is it graded? Thank you, that helps me practice the right way."
      },
      {
        "p": "**Key terms:** **live coding round** (you write code while the interviewer watches), **timed test** (an online test with a clock), **pandas** (a Python library for tables; some tests do not allow it, so practice plain Python too), **algorithm problem** (a puzzle about data structures and speed, like those on LeetCode)."
      },
      {
        "tip": "After each real round, write down where your answer got weak, on the same day. Fix that before the next one."
      }
    ],
    "check": [
      {
        "q": "What do you ask the recruiter before a technical round?",
        "a": "What the round is, how long it takes, whether it is SQL, Python or both, which tool they use, and what the rule on AI and documentation is."
      },
      {
        "q": "Which part of a take-home should never be cut when time runs out?",
        "a": "The check of one total against the source, and the README. Leave out a chart instead."
      }
    ],
    "sources": [
      {
        "url": "https://www.kdnuggets.com/how-i-prepared-for-a-data-science-interview-at-a-large-tech-company",
        "title": "How I got my data science job (KDnuggets)",
        "why": "One person's account"
      },
      {
        "url": "https://prachub.com/interview-experiences/swiggy-business-analyst-hackerrank-sql-and-experimentation-interviews-10627",
        "title": "Candidate report, Swiggy",
        "why": "One person's account"
      },
      {
        "url": "https://futureproductanalyst.substack.com/p/how-to-pass-the-product-analytics",
        "title": "How to pass the product analytics interview in tech",
        "why": "One person's blog, 2024"
      },
      {
        "url": "https://whatstheimpact.com/data-science-interview-course/",
        "title": "The data science interview playbook (course page)",
        "why": "One person's blog; sells a course"
      },
      {
        "url": "https://read.futureproofds.com/p/how-ai-is-changing-data-science-interviews",
        "title": "How AI is changing data science interviews",
        "why": "One person's blog"
      },
      {
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
        "title": "Business Intelligence Engineer interview prep",
        "why": "No algorithm round, but a link to a sample coding question"
      }
    ]
  }
]);
