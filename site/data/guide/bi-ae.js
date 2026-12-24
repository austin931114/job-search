// Study guide sections of the BI and analytics engineer role. The longer version of each part is in interview.html?guide=bi.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "ae-rnd",
    "title": "Interview rounds, take-homes and AI rules",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "birounds"
    ],
    "order": 1,
    "from": "bi-ae:ae-rnd",
    "sub": "What these interviews look like, how people score you, and what to do in each round.",
    "summary": [
      "**Rounds:** there is no standard set. Plan for six kinds: a SQL test, a data modeling talk, a take-home or timed task, a walkthrough of a past project, a business case, and a behavioral or stakeholder round. Ask the recruiter which ones you will get.",
      "**Live SQL:** they grade how you work. Say the question back, ask what one row is, say your plan, build in small steps, then check the total and the number of rows.",
      "**Take-home:** they grade your judgment. All ten published take-homes that say how they score grade the explanation. Hand in a right number, how you know it is right, and a README with the answers first.",
      "**AI rules:** they differ between employers, and between rounds at one employer. If nobody told you the rule, use none and ask.",
      "**Stakeholder round:** ask what they want to decide, agree on what the words mean, offer two options with dates, and say what is left out.",
      "**Your project:** about five minutes on the problem, your part, the data, the hard choice, the result and what you would change. Have one project and five short stories ready, and about ten stories for Amazon."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "I will give you a schema and a question. Talk me through how you will solve it.",
        "p": "First I say the question back and ask what one row is in each table. Then I say my plan before I type, for example to total the fees to one row per session and then join. I build the query in small steps and look at a few rows after each one. At the end I check the total against the raw table, and the number of rows.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I say the question back in my own words before I start.",
          "I ask what one row is in each table, and what to do with ties, missing values and canceled orders.",
          "I say my plan before I type.",
          "I build the query in small steps and look at a few rows after each one.",
          "I check that the total matches the raw table and that the number of rows makes sense."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Your join returns too many rows. What happened?** It is a fan-out: several rows of one table match each row of the other. I total that table to one row per key before I join.",
          "**Walk me through your take-home. Where do you start?** With the answer to the question. Then how I got there, how I know the number is right, and what I assumed.",
          "**\"Why not something simpler?\" How do you answer?** Name the simpler option you turned down, and the reason. Then say what your choice costs.",
          "**Sales wants a dashboard by Friday. What do you say?** I ask what they will decide and agree on what the words mean. I offer a small version by Friday, a full one later, and say what is left out.",
          "**Tell me about a data project. What do you cover?** The problem, my part, the data, the hard choice, the result, and what I would do differently. It takes about five minutes, and the choice gets the longest part."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Typing as soon as you hear the question. A live SQL round grades how you work, so say the question back, ask what one row is, and say your plan first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Answering the take-home questions before you check the data. One director's analyst homework has broken joins and other faults planted in the data, to test whether you notice. Check first, and write down what you found.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Assuming the AI rule from your last interview still holds. Rules differ between employers, and between rounds at one employer. If nobody told you the rule, use none and ask.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "What employers say on their own pages",
        "tier": "less",
        "table": {
          "head": [
            "Employer and role",
            "Steps",
            "What they say they judge"
          ],
          "rows": [
            [
              "Monzo, analytics engineer (UK page)",
              "Recruiter call, 45 minutes about one or two projects, take-home (1 week), 1-hour case study, 1-hour behavioral",
              "How you structure work, think about trade-offs, and explain decisions. Work that is \"not over-engineered\""
            ],
            [
              "GitLab, analytics engineer",
              "30-minute recruiter screen, data manager or director, take-home, data team, business partners, possibly a VP",
              "The page does not say. The job asks for years of work with Kimball models"
            ],
            [
              "Amazon, BI engineer",
              "Online assessment (two SQL parts and a work-styles part), one or two 60-minute phone screens, five 55-minute interviews",
              "SQL and basic scripting, metrics and reporting, business questions with basic statistics, Leadership Principles"
            ],
            [
              "incident.io, data team (2022, older)",
              "Call, 1-hour technical call, take-home of 2 hours at most, 45-minute skills interview, 1-hour culture interview",
              "Your past work with data models and tools, how you approach an unclear problem, and a write-up of two pages at most"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "**Candidates add this** (each one is a single anonymous report, so treat it as an example): about seven SQL questions in an hour at Instacart; a SQL screen and then mostly conversation at Netflix; a final business case of two hours at Capital One; and an editor that could not run code at Amazon."
      },
      {
        "part": "deep",
        "h": "A live SQL question, step by step",
        "tier": "more",
        "p": "**Evidence:** SQL is in 43 of the 46 postings we read (our count). Amazon's online assessment for BI engineers has two SQL parts, and its phone screens last 60 minutes. Candidates report timed or live SQL at Instacart, Netflix, Coinbase and Capital One (candidate reports only)."
      },
      {
        "part": "deep",
        "ol": [
          "Read the question twice, and say it back in your own words.",
          "Ask what one row is in each table, and what to do with ties, missing values and canceled orders.",
          "Say your plan before you type: \"I total the fees to one row per session, then I join.\"",
          "Build it in steps, and look at a few rows after each one.",
          "Say what you are doing and why. If you forget a function name, say what it should do, and ask if you may look it up.",
          "Check the result: does the total match the raw table, and does the number of rows make sense?"
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**Here is the schema and the question. Talk me through how you will solve it.** First I read the question back: we want each customer's total fees for November, and customers with no fees should show zero. Is that right? Then two questions about the data. What is one row in each table? I think `sessions` has one row per charging session, and `session_fees` can have several rows per session, so I will total the fees per session before I join. Otherwise the join repeats rows. And do canceled sessions and refunds count? My plan: a CTE that sums the fees per session, then a left join from customers, so that customers with no fees stay in, and COALESCE turns their empty total into zero. I run each step and look at a few rows. At the end I check that the grand total matches the raw fees table for November, and that there is one row per customer."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **grain** (what one row stands for, such as one session or one fee line), **CTE** (common table expression: a named query in a `WITH` clause, used as one step of a longer query), **fan-out** (a join that repeats the rows of one table, because several rows of the other table match each of them), **COALESCE** (returns the first of its values that is not NULL, so it can turn an empty total into 0)."
      },
      {
        "part": "deep",
        "h": "How take-homes are graded (our count)",
        "tier": "more",
        "p": "We read 17 take-homes that employers for analytics engineers and similar roles have published. Ten of them say how they score. All ten score the explanation. Nine score the data model or what one row means, eight score tests or checks, and five score whether it runs. The time they name runs from 1 to 6 hours, and 3 hours is typical. Their names are left out here, because reading a live task before they send it to you would not be fair."
      },
      {
        "part": "deep",
        "p": "**Evidence:** Monzo, GitLab and incident.io all include a take-home. Only employers that use take-homes can publish one, so our count may overstate how common they are, and some teams use none. Ask the recruiter."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**Walk me through the take-home you sent us.** (A made-up example: tell your own.) The question was which stations lose money, so the answer is the first line of my README: three stations, with the amount for each. Then how I got there. I looked at the data first. The sessions table has one row per session, but some sessions had two fee rows, and 40 sessions had no station. I built one fact table at the grain of one session, with the fees totaled per session, and a table of stations. I added tests on the keys, and I checked the total fees against the raw table: they match to the cent. I assumed that a refund belongs to the month of its session, and I wrote that down. With another day, I would fill in the missing stations from the operations team's list, instead of showing them as unknown."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **README** (the text file that opens a project: your answers, how to run it, what you found and your assumptions), **fact table** (a table of events, such as sessions, with the amounts to add up), **data test** (a query that looks for rows that break a rule, such as a repeated key; it passes when it finds none), **assumption** (a choice you made where the task was unclear, written down so that the reader can disagree with it)."
      },
      {
        "part": "deep",
        "h": "Three hours for a take-home (our advice)",
        "tier": "less",
        "table": {
          "head": [
            "Time",
            "Do this"
          ],
          "rows": [
            [
              "First 15 minutes",
              "Read everything twice. List the questions, and what you have to hand in."
            ],
            [
              "Next 30",
              "Look at the data: rows, keys, empty values, repeats, date ranges."
            ],
            [
              "Next 15",
              "Write down what one row is in each table. Sketch the model."
            ],
            [
              "Next 60",
              "Build the simplest version that answers every question."
            ],
            [
              "Next 25",
              "Add tests on the keys, and one check of a total against the source."
            ],
            [
              "Next 25",
              "Write the README: answers first, then problems and assumptions."
            ],
            [
              "Last 10",
              "Copy it to a new folder, and run it from your own instructions."
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Some homework is broken on purpose",
        "trap": "One director calls the analyst homework a \"trap\": it has broken joins and other faults planted in the data, and the test is whether you notice. So check the data before you answer the questions, and write down what you found."
      },
      {
        "part": "deep",
        "h": "AI rules differ, so ask before each round",
        "tier": "more",
        "p": "**Evidence:** each of the five employers in the table publishes its own rule, and the rules differ. GitLab welcomes open use in technical assessments, while Datadog and Anthropic do not allow AI unless they say so. So find out the rule for each round, and ask when nobody has told you."
      },
      {
        "part": "deep",
        "table": {
          "head": [
            "Employer",
            "Take-home",
            "Live interview"
          ],
          "rows": [
            [
              "GitLab",
              "Research with AI is fine. Cite it, and answer in your own words",
              "Technical assessments: open use is welcome if you can explain it. In conversations, do not read out AI answers"
            ],
            [
              "Datadog",
              "Must be your own conclusions, which you explain live",
              "Not allowed, unless they tell you in advance"
            ],
            [
              "Anthropic",
              "Not allowed unless they say so",
              "Not allowed unless they say so"
            ],
            [
              "Elastic",
              "Fine for structuring your work. Be ready to explain why",
              "Conversations stay \"strictly human-to-human\""
            ],
            [
              "Monzo (2024)",
              "Fine to refine your own work, not to replace it",
              "\"please do not use AI live in the interview\""
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**How do you use AI tools in your work?** Openly, and for the parts where a mistake is easy to see. I use an assistant for syntax I do not remember, a first draft of a model's documentation, or a second look at a long query. I do not hand it the decisions: what one row is, which joins to use and what a metric means stay mine. I check everything it writes like a colleague's work: I run it on a case where I know the answer, and I compare one total with a number I trust. In interviews I follow your rule. Some employers welcome AI, some allow it only when they say so, and some allow it in a take-home but not in a live round. So if nobody has told me the rule, I do not use it, and I ask at the start."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **AI assistant** (a tool such as ChatGPT, Claude or Copilot that suggests text or code), **live round** (you work while the interviewer watches, often on a shared screen), **take-home** (a task that you do on your own time and hand in)."
      },
      {
        "part": "deep",
        "h": "Employers near Washington",
        "tier": "less",
        "ul": [
          "**Published steps.** At Booz Allen, Deloitte, Navy Federal and Peraton, a recruiter or a first screening comes before interviews with the team or a panel. Booz Allen and Navy Federal add a skills test for some jobs, and Deloitte uses cases for some.",
          "**Candidate reports.** We found eleven short ones about contractors, and read them only as search summaries. Where they give a number, there were one to three talks. Six were about the person's own resume or past work, and one had live coding, in 2022. At MITRE, several people gave a technical talk to a panel.",
          "**AI help.** The five employers whose rule we found all rule it out or advise against it during the interview: Booz Allen, BAE Systems, Deloitte, ICF and Navy Federal."
        ]
      },
      {
        "part": "deep",
        "h": "The stakeholder round: a pretend meeting",
        "tier": "more",
        "p": "**Evidence:** a dbt Labs manager and a former Vercel manager describe a round that copies a meeting with a stakeholder (both on one coach's blog). Candidates report stakeholder rounds at Netflix and Instacart (candidate reports only). Stakeholders are in 78% of the postings we read (our count)."
      },
      {
        "part": "deep",
        "ol": [
          "Ask what they want to decide, and what they use today.",
          "Agree on what one word means, such as \"customer\" or \"active\".",
          "Offer two options with dates: something small by Friday, the full version by the 15th.",
          "Say what will not be in it.",
          "Repeat the agreement in one sentence."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**I run sales. I need a dashboard of rep performance by Friday. Can you do it?** Yes, and I would like to get it right, so a few questions first. What will you decide with it: coaching, quotas or bonuses? That changes what we show. What do you use today? And one word we should agree on: by performance, do you mean bookings, revenue or the number of deals closed? They rank reps differently. Here is what I can do. By Friday, a simple version: bookings by rep for this quarter, next to last quarter, from the CRM data we already trust. By the 15th, the full version, with win rates. Commissions will not be in it, because they come from finance's system. So to confirm: bookings by rep by Friday, the rest by the 15th, and I will check the totals with your operations lead before you share it."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **stakeholder** (a person who uses your work or decides with it, such as a head of sales), **scope** (what the work includes and what it leaves out), **CRM** (customer relationship management system, such as Salesforce, where sales deals are recorded), **bookings** (the value of the contracts that customers signed), **win rate** (the share of deals that a rep closes)."
      },
      {
        "part": "deep",
        "h": "Telling one project",
        "tier": "more",
        "p": "Problem, your part, the data, the hard choice, the result, and what you would do differently. Take five minutes, spend the longest part on the choice, and then ask: \"Which part would you like to go into?\" Say \"I\" for your work, and name what others did."
      },
      {
        "part": "deep",
        "p": "**Evidence:** Monzo's first interview after the recruiter call is 45 minutes about one or two of your projects, and behavioral questions get a full hour. At Amazon, each interviewer asks two or three behavioral questions."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**Tell me about a data project you are proud of.** (A made-up example: tell your own.) Finance and the operations dashboard disagreed on monthly revenue by about 4%, and people stopped trusting both. I built the fix, and a finance analyst owned the definitions. The data came from the billing system and the session logs. The hard choice was the date: operations counted a charge when the session started, and finance when it was invoiced. Instead of picking a winner, I built one model at the grain of one invoice line, with both dates, so that each team kept its own number under its own name. I added tests on the keys and a monthly check of the total against the ledger. The gap went to zero for every closed month, and the weekly meeting about it was canceled. Next time I would agree on the definitions before I build. Which part would you like to go into?"
      },
      {
        "part": "deep",
        "p": "**Key terms:** **walkthrough** (you explain one past project from start to end, and they ask about any part of it), **trade-off** (what a choice costs you, as well as what it gives you), **ledger** (finance's record of every amount it has booked), **closed month** (a month whose books finance has finished and locked)."
      }
    ],
    "check": [
      {
        "q": "Nobody mentioned AI tools. What do you do in the live round?",
        "a": "Switch them off, and ask at the start: \"Do you allow AI suggestions or documentation in this round?\""
      },
      {
        "q": "What are the first two lines of a good README?",
        "a": "The answers to their questions. Then how to run it, what one row is in each table, the problems you found with their effect, and your assumptions."
      },
      {
        "q": "You run out of time on the last query. What do you say?",
        "a": "How you would finish it, step by step, and how you would check it."
      },
      {
        "q": "\"Why not something simpler?\" How do you answer?",
        "a": "Name the simpler option you turned down, and the reason. Then say what your choice costs."
      }
    ],
    "sources": [
      {
        "url": "https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo",
        "title": "Interviewing for Analytics Engineering at Monzo",
        "why": "The rounds and what they judge"
      },
      {
        "url": "https://handbook.gitlab.com/job-description-library/marketing/enterprise-data/analytics-engineer/",
        "title": "Analytics Engineer job family, with hiring process",
        "why": "The hiring steps"
      },
      {
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
        "title": "Business Intelligence Engineer interview prep",
        "why": "Rounds, topics and advice on live SQL"
      },
      {
        "url": "https://incident.io/blog/our-data-interview-process",
        "title": "Our data interview process",
        "why": "An older example with a two-hour take-home"
      },
      {
        "url": "https://about.gitlab.com/jobs/ai-interview-process/",
        "title": "Using AI in the interview process",
        "why": "AI rule"
      },
      {
        "url": "https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/",
        "title": "Interviewing at Datadog: AI guidelines",
        "why": "AI rule"
      },
      {
        "url": "https://www.anthropic.com/candidate-ai-guidance",
        "title": "Guidance on candidates' AI usage",
        "why": "AI rule"
      },
      {
        "url": "https://www.elastic.co/blog/ai-guidelines-interview-process",
        "title": "Elastic's guide to AI in the interview process",
        "why": "AI rule"
      },
      {
        "url": "https://monzo.com/blog/the-ultimate-guide-on-using-ai-to-ace-an-interview-at-monzo",
        "title": "The ultimate guide on using AI to ace an interview at Monzo",
        "why": "AI rule, from 2024"
      },
      {
        "url": "https://getthedataoffer.substack.com/archive#interview-2026-08-07",
        "title": "Inside the Data Interview, with the director of data and analytics at Trust & Will (August 7, 2026)",
        "why": "Homework with planted faults; on a coach's blog"
      },
      {
        "url": "https://getthedataoffer.substack.com/archive#interview-2026-03-25",
        "title": "Inside the Data Interview, with a senior data engineering manager at dbt Labs (March 25, 2026)",
        "why": "Role-play and whiteboard rounds; on a coach's blog"
      },
      {
        "url": "https://prachub.com/interview-experiences/instacart-analytics-engineer-interview-experience-seven-sql-questions-in-an-hour-then-a-three-interview-final-loop",
        "title": "Candidate report, Instacart",
        "why": "One person's experience"
      },
      {
        "url": "https://www.teamblind.com/post/analytics-engineer-netflix-interview-experience-jnsw8gsx",
        "title": "Candidate report, Netflix",
        "why": "One person's experience"
      },
      {
        "url": "https://prachub.com/interview-experiences/capital-one-data-analyst-interview-sql-and-final-business-case-815590f1a8",
        "title": "Candidate report, Capital One",
        "why": "One person's experience"
      },
      {
        "url": "https://www.teamblind.com/post/amazon-business-intelligence-engineer-bie-l5-interview-2025-jdr2idmd",
        "title": "Candidate report, Amazon BI engineer",
        "why": "One person's experience; a commenter says they reported the post as spam"
      },
      {
        "url": "https://www.boozallen.com/careers/candidate-resources.html",
        "title": "Booz Allen, candidate resources",
        "why": "Hiring steps"
      },
      {
        "url": "https://www.dice.com/job-detail/b9bc83fd-db35-4d3b-8bdc-6ff1789434f9",
        "title": "Booz Allen posting with its rule on AI",
        "why": "AI rule"
      },
      {
        "url": "https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips.html",
        "title": "Deloitte US, recruiting tips",
        "why": "Interview rounds"
      },
      {
        "url": "https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/using-ai-tools-in-recruitment-process.html",
        "title": "Deloitte US on AI tools in recruiting",
        "why": "AI rule"
      },
      {
        "url": "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs",
        "title": "Navy Federal, careers FAQ",
        "why": "Hiring steps"
      },
      {
        "url": "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance",
        "title": "Navy Federal, interview guidance",
        "why": "Kinds of question, and its advice on AI"
      },
      {
        "url": "https://www.careers.peraton.com/experienced-professionals",
        "title": "Peraton, experienced professionals",
        "why": "Hiring steps"
      },
      {
        "url": "https://jobs.baesystems.com/global/en/faq",
        "title": "BAE Systems, careers FAQ",
        "why": "AI rule"
      },
      {
        "url": "https://builtin.com/job/senior-data-analyst-databricks-remote-usa/9847035",
        "title": "ICF posting with its rule on AI",
        "why": "AI rule"
      },
      {
        "url": "https://www.glassdoor.com/Interview/Booz-Allen-Hamilton-Data-Scientist-Interview-Questions-EI_IE2735.0,19_KO20,34.htm",
        "title": "Candidate reports, Booz Allen data scientist",
        "why": "Read only as a search summary"
      },
      {
        "url": "https://www.glassdoor.com/Interview/MITRE-McLean-Interview-Questions-EI_IE3976.0,5_IL.6,12_IC1158535.htm",
        "title": "Candidate reports, MITRE in McLean",
        "why": "Read only as a search summary"
      }
    ]
  },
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
  },
  {
    "id": "ae-rec",
    "title": "When two numbers disagree",
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "topics": [
      "reconcile"
    ],
    "order": 3,
    "from": "bi-ae:ae-rec",
    "sub": "Two reports should match, and they do not. Find out why, with an amount on every cause.",
    "summary": [
      "**Ask first, do not guess:** what does each number include, which date and time zone does it use, when was it pulled, and which system has the company agreed to trust?",
      "**Compare rows, not totals:** total each side to one row per ID, then join with a full outer join. You get three lists: only in yours, only in theirs, and in both with different amounts.",
      "**Read the pattern:** a steady share each month suggests a different definition, gaps at the edges of the month a different date, and a higher total with repeated IDs a join that repeats rows.",
      "**Put an amount on each cause,** and stop when they add up to the gap. A small gap can hide two big causes that cancel.",
      "**Report it as a bridge** from one number to the other. Say which number to use now, what is still open, and when you will write again."
    ],
    "blocks": [
      {
        "h": "Four questions before you look",
        "tier": "more",
        "p": "**Evidence:** 13 of 46 US job postings we read name reconciling numbers or discrepancies (our count). A recruiting firm built its 2026 interview guides for BI analysts and Tableau developers around this one exercise (a blog, so take it as one firm's view)."
      },
      {
        "ol": [
          "What does each number include: refunds, tax, discounts, test accounts?",
          "Which date does each one use, and in which time zone?",
          "When was each one pulled?",
          "Which system has the company agreed to trust?"
        ]
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**Finance says November revenue is $25,000. Your dashboard says $26,000. What do you do?** I do not guess, and I do not assume that mine is right. First I find out what each number means. Does each one include refunds, tax and discounts, and does each leave out test accounts? Which date does each use, the order date or the payment date, and in which time zone? When was each one pulled? And which system have we agreed to trust for revenue? Then I compare the two lists of orders, not only the totals: one row per order on each side, matched by order ID. That gives me the orders only in mine, the orders only in theirs, and the orders in both with different amounts. I put an amount on each cause, and I stop when the causes add up to the $1,000 gap. Then I tell finance which number to use, and why."
      },
      {
        "p": "**Key terms:** **reconcile** (make two numbers agree, or explain every difference between them), **definition** (the rule for what a number counts and what it leaves out), **source of truth** (the system that the company has agreed to trust for a number), **time zone** (a sale at 9 p.m. in New York is already on the next day in UTC, the time zone that many databases store)."
      },
      {
        "h": "Causes, and how each one looks",
        "tier": "more",
        "table": {
          "head": [
            "Cause",
            "What it looks like",
            "How to test it"
          ],
          "rows": [
            [
              "Different definition",
              "A steady gap, about the same share each month",
              "Rebuild your number with their rule"
            ],
            [
              "Different date",
              "The orders that only one side has are from the first or last days of the month. Daily totals can differ on any day",
              "Match by ID, then read both dates"
            ],
            [
              "Time zone",
              "Evening rows land on the next day",
              "Count again in their time zone"
            ],
            [
              "Different rows",
              "Test accounts, canceled orders, deleted rows",
              "List the IDs that are only on one side"
            ],
            [
              "A join repeats rows",
              "Yours is higher, and some IDs appear twice",
              "Count rows before and after each join"
            ],
            [
              "A join drops rows",
              "Yours is lower, and the missing IDs share something",
              "Count the keys with no match"
            ],
            [
              "Pulled at different times",
              "The gap shrinks when both run now",
              "Run both again, minutes apart"
            ],
            [
              "Typed in by hand",
              "A few round amounts with no order ID",
              "Ask finance for manual entries"
            ]
          ]
        }
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**Your total is higher than the source system's. What could cause that, and how do you test it?** Higher usually means extra rows or a wider definition. The most common cause in SQL is a join that repeats rows: an order joined to a table with several rows per order is counted once for each of them. I test that by counting rows before and after each join, and by looking for order IDs that appear twice. Next, a wider definition: maybe I include tax, test accounts or canceled orders, and they do not. I rebuild my number with their rule and see whether the gap closes. Then the dates: if the extra orders all come from the first or last days of the month, we use different dates or time zones. Last, timing: if the gap shrinks when both are run now, one of them was pulled earlier."
      },
      {
        "p": "**Key terms:** **fan-out** (a join that repeats rows, because several rows of one table match one row of the other), **grain** (what one row stands for), **test account** (a fake customer used for testing, which real numbers should leave out), **manual entry** (an amount typed into the books by hand, often with no order ID)."
      },
      {
        "h": "The query that does most of the work",
        "tier": "more",
        "code": "with dash as (\n    select s.session_id, sum(f.amount) as dash_amount\n    from sessions s\n    join session_fees f on f.session_id = s.session_id\n    where s.started_on >= '2026-11-01' and s.started_on < '2026-12-01'\n    group by s.session_id\n),\nledger as (\n    select session_id, sum(amount) as ledger_amount\n    from ledger_entries\n    where posted_on >= '2026-11-01' and posted_on < '2026-12-01'\n    group by session_id\n)\nselect coalesce(d.session_id, l.session_id) as session_id,\n       d.dash_amount,\n       l.ledger_amount,\n       coalesce(d.dash_amount, 0) - coalesce(l.ledger_amount, 0) as gap\nfrom dash d\nfull outer join ledger l on l.session_id = d.session_id\nwhere coalesce(d.dash_amount, 0) <> coalesce(l.ledger_amount, 0)\norder by 1;"
      },
      {
        "p": "Total each side to one row per ID first. Otherwise the comparison itself repeats rows. The result is three lists: only in yours, only in theirs, and in both with different amounts. Each list usually has one cause."
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**How do you find, in SQL, which sessions explain the gap?** I bring each side to one row per session first. One CTE totals the dashboard's fees per session for November, and another totals the ledger entries per session. If I joined the raw rows instead, the comparison itself would repeat rows. Then I join the two with a full outer join, so that sessions on only one side are kept, with NULL on the other side. COALESCE turns that NULL into zero, and I keep only the rows where the two amounts differ. The result falls into three lists: only on the dashboard, only in the ledger, and on both with different amounts. Each list usually has one cause, so I read a few rows from each, name the cause, and total its amount."
      },
      {
        "p": "**Key terms:** **CTE** (a named query in a `WITH` clause, used as one step of a longer query), **FULL OUTER JOIN** (keeps the rows of both tables, with NULL where one side has no match), **COALESCE** (returns the first of its values that is not NULL), **ledger entry** (one amount that finance has booked)."
      },
      {
        "h": "Show it as a bridge",
        "tier": "more",
        "code": "Dashboard, November                       $26\nTake out a refund it missed      -6       $20\nAdd an October charge, paid Nov  +5       $25\nFinance, November                         $25"
      },
      {
        "p": "This gap is only $1, but it is made of $6 one way and $5 the other. Next month they may not cancel."
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**The meeting is in an hour, and you have not found every cause. What do you say?** I show what I know as a bridge, and I am clear about what I do not know yet. Something like this: the dashboard says $26 for November, and finance says $25. Two causes explain it. The dashboard missed a $6 refund, which takes it down to $20. And finance counts a $5 October charge that was paid in November, which brings it to $25. So the gap is only $1, but it is made of two bigger causes that happen to cancel, and next month they may not. For today's decision, use finance's number, because it is the one we have agreed to trust. What is still open is why the refund never reached the dashboard. I will have that by Thursday, and I will add a check so that it cannot happen quietly again."
      },
      {
        "p": "**Key terms:** **bridge** (a list of steps from one number to the other, with an amount on each step), **offsetting causes** (two causes that push in opposite directions, so the gap looks smaller than the problem), **refund** (money paid back to a customer, which lowers revenue)."
      },
      {
        "h": "Weak answers",
        "trap": "\"It is probably timing\" is a guess. \"Mine is right, I tested it\" is no better: tests show that your logic runs, not that both teams mean the same thing. And never change a published number quietly."
      }
    ],
    "check": [
      {
        "q": "Finance is lower than your dashboard. What are your first questions?",
        "a": "What does each number include? Which date does each one use? When was each pulled? Which one have we agreed to trust?"
      },
      {
        "q": "There is no shared order ID. What now?",
        "a": "Compare by day and store, or by day and amount. Say that this is weaker, because two errors can cancel."
      },
      {
        "q": "The meeting is in an hour. What do you say?",
        "a": "Which number to use now, what you know, what you do not know yet, and when you will finish."
      }
    ],
    "sources": [
      {
        "url": "https://www.kore1.com/bi-analyst-interview-questions/",
        "title": "BI analyst interview questions 2026",
        "why": "A recruiting firm's guide built around this exercise (blog)"
      },
      {
        "url": "https://www.kore1.com/tableau-developer-interview-questions/",
        "title": "Tableau developer interview questions 2026",
        "why": "The same exercise for Tableau (blog)"
      },
      {
        "url": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
        "title": "PostgreSQL, table expressions",
        "why": "How a full join keeps rows from both sides"
      },
      {
        "url": "https://www.irs.gov/publications/p538",
        "title": "Publication 538, accounting periods and methods",
        "why": "Cash and earned income count at different times"
      }
    ]
  },
  {
    "id": "ae-met",
    "title": "Metric definitions and semantic layers",
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "topics": [
      "metrics"
    ],
    "order": 4,
    "from": "bi-ae:ae-met",
    "sub": "Agree on what a number means, write it once, and let every tool use that one definition.",
    "summary": [
      "**A full definition** gives the plain meaning, the formula, what counts and what is left out, which date, how the number can be split, who owns it, and its known limits.",
      "**Adding up:** fees, kWh and orders add up over everything. A balance at the end of a day adds up across stations, but not across days. Rates, shares and counts of different people do not add up at all.",
      "**For a rate,** add up the top and the bottom first, and divide last. An average of the stations' rates is wrong when they sell different amounts.",
      "**A semantic layer** keeps metrics and joins in one place, which every tool reads. The tool is the easy part. Agreeing on the rules is the hard part.",
      "**When two teams need two versions,** give them two names. Test a definition on awkward cases before you build it."
    ],
    "blocks": [
      {
        "h": "What a full definition covers",
        "tier": "more",
        "p": "**Evidence:** 22 of 46 US postings we read ask for metric definitions, semantic models or a semantic layer, and 14 of the 25 BI ones do (our count). Amazon lists \"visualization, metrics and reporting\" as a technical area of its BI engineer interviews."
      },
      {
        "table": {
          "head": [
            "Part",
            "Example: revenue per kWh"
          ],
          "rows": [
            [
              "Plain meaning",
              "The average price a driver pays for a unit of energy"
            ],
            [
              "Formula",
              "Total fees divided by total kWh"
            ],
            [
              "Counts",
              "Energy, idle and session fees, before refunds"
            ],
            [
              "Leaves out",
              "Test sessions"
            ],
            [
              "Date",
              "Start of the session, in the station's local time"
            ],
            [
              "Can be split by",
              "Station, city, plan, month"
            ],
            [
              "Owner",
              "Finance"
            ],
            [
              "Known limits",
              "Sessions with zero kWh add fees but no energy"
            ]
          ]
        }
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**How do you define a metric so that everyone uses it the same way?** I write the definition down before I build anything, and I get its owner to agree. Take revenue per kWh. The plain meaning: the average price a driver pays for a unit of energy. The formula: total fees divided by total kWh. What counts: energy, idle and session fees, before refunds. What is left out: test sessions. Which date: the start of the session, in the station's local time. How it can be split: by station, city, plan and month. Who owns it: finance, because they decide with it, while the data team owns the code. And its known limits: sessions with zero kWh add fees but no energy. Then I test it on awkward cases, such as a refund in the next month, and I write it once, in the semantic layer, so that every tool uses the same formula."
      },
      {
        "p": "**Key terms:** **metric** (a number that the business tracks, with one agreed formula), **semantic layer** (one place that stores metrics, joins and their rules, which every tool reads instead of keeping its own copy), **metric owner** (the team that decides with the number and agrees to its rules), **dimension** (a field that you split a number by, such as station or month)."
      },
      {
        "h": "What you may add up",
        "tier": "more",
        "table": {
          "head": [
            "Kind of number",
            "Can you add it up?",
            "Do this instead"
          ],
          "rows": [
            [
              "Fees, kWh, orders",
              "Yes, over everything",
              ""
            ],
            [
              "Balance or open tickets at the end of a day",
              "Across stations yes, across days no",
              "Take the last day of the period"
            ],
            [
              "Rate, share, average",
              "No",
              "Add up both parts, then divide"
            ],
            [
              "Different people or accounts",
              "No",
              "Count again from the detail rows"
            ]
          ]
        }
      },
      {
        "p": "**A rate, with numbers.** Three stations earn $0.53, $0.43 and $0.40 per kWh. The average of these is $0.45. The real rate is $53 / 110 kWh = $0.48, because the stations do not sell the same amount."
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**Why can't you average the stations' rates to get the company's rate?** Because the stations do not sell the same amount, and a plain average gives a small station the same weight as a big one. Say three stations earn $0.53, $0.43 and $0.40 per kWh. Their average is $0.45. But together they earned $53 on 110 kWh, so the real rate is $0.48. The rule for any rate, share or average: add up the top and the bottom first, and divide last. Two other kinds of numbers do not add up either. A balance at the end of a day, such as open tickets, adds up across stations but not across days, so for a month you take the last day. And counts of different people do not add up across groups, because one customer can be in two groups, so you count again from the detail rows."
      },
      {
        "p": "**Key terms:** **additive** (a number that you can add up over every dimension, such as fees), **semi-additive** (one that you can add up over some dimensions but not over time, such as a balance), **non-additive** (one that you can never add up, such as a rate or a count of distinct customers), **weighted average** (an average in which each part counts by its size, which is what total over total gives you)."
      },
      {
        "h": "Where each tool keeps it",
        "tier": "less",
        "p": "**Evidence:** writing a tool's metric code comes up less than defining the metric well, unless the posting names the tool. The dbt exam guide does not mention dbt's Semantic Layer or metrics (we searched its text)."
      },
      {
        "table": {
          "head": [
            "Tool",
            "Where the metric lives"
          ],
          "rows": [
            [
              "Looker",
              "A measure in a LookML view (LookML is Looker's modeling language)"
            ],
            [
              "Power BI",
              "A measure written in DAX, Power BI's formula language, in the semantic model"
            ],
            [
              "dbt",
              "YAML next to the model. MetricFlow, the engine behind dbt's Semantic Layer, writes the SQL"
            ],
            [
              "Snowflake",
              "A semantic view, stored in the database"
            ],
            [
              "Databricks",
              "A metric view, registered in Unity Catalog, Databricks' catalog of tables and permissions"
            ]
          ]
        }
      },
      {
        "tip": "Test a definition with three awkward cases before you build it: a refund in the next month, a test account, and a customer who leaves and comes back."
      }
    ],
    "check": [
      {
        "q": "Two dashboards show different numbers of active customers. What do you do?",
        "a": "Find the two definitions, and show the gap on the same data. Let the owners choose. If both are useful, keep both with different names."
      },
      {
        "q": "Why not store revenue per kWh as a column?",
        "a": "A ratio has to be worked out after grouping. A stored one gets averaged or summed, and both are wrong."
      },
      {
        "q": "Who should own a metric?",
        "a": "The team that makes decisions with it. The data team owns the code."
      }
    ],
    "sources": [
      {
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
        "title": "Business Intelligence Engineer interview prep",
        "why": "Metrics as a technical area"
      },
      {
        "url": "https://handbook.gitlab.com/handbook/company/kpis/",
        "title": "GitLab handbook, KPIs",
        "why": "A public example of what a definition has to say"
      },
      {
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
        "title": "Additive, semi-additive and non-additive facts",
        "why": "What can be added up"
      },
      {
        "url": "https://docs.getdbt.com/docs/build/metrics-overview",
        "title": "Metrics overview",
        "why": "Simple, ratio, derived and other metric types"
      },
      {
        "url": "https://docs.snowflake.com/en/user-guide/views-semantic/overview",
        "title": "Overview of semantic views",
        "why": "Metrics inside the database"
      },
      {
        "url": "https://docs.databricks.com/aws/en/uc-semantics/metric-views",
        "title": "Unity Catalog metric views",
        "why": "The same idea in Databricks"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/lookml-terms-and-concepts",
        "title": "LookML terms and concepts",
        "why": "Measures and views"
      },
      {
        "url": "https://learn.microsoft.com/en-us/dax/dax-overview",
        "title": "DAX overview",
        "why": "Measures in Power BI"
      }
    ]
  },
  {
    "id": "ae-dash",
    "title": "Critiquing and improving a dashboard",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "dashboards"
    ],
    "order": 5,
    "from": "bi-ae:ae-dash",
    "sub": "Purpose first, then the number, then the message, then the design. Colors come last.",
    "summary": [
      "**Go in this order:** purpose, trust, message, context, chart, color, access, speed. Colors come last.",
      "**Purpose and trust first:** ask who uses it, what they decide with it, and how often. Check that the main number is right, defined and dated before you talk about design.",
      "**The answer belongs at the top left,** with something to compare it with: a target, the change and the trend.",
      "**Name the two or three changes** that help the decision most, not twenty small ones.",
      "**Rules worth knowing:** lines for change over time, sorted bars to compare categories, no 3D charts, text contrast of at least 4.5 to 1, and never color as the only sign.",
      "**Your own dashboard:** say why and for whom you built it, your design choices, what people can filter, where the data comes from, and what changed for its users."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Here is one of our dashboards. What would you change?",
        "p": "Before I change anything, I ask who uses it, what they decide with it, and how often. Then I check that the main number is right, defined and dated. After that, I put the key number at the top left, next to a target and the change. I name the two or three changes that help the decision most, and colors come last.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I ask who uses the dashboard, what they decide with it, and how often.",
          "I check that the main number is right, has a definition and shows when the data was last loaded.",
          "I put the key number at the top left, where people look first.",
          "I add context to the number: a target, the change and the trend.",
          "I name the two or three changes that help the decision most."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which chart would you use instead of a pie with 12 slices?** Sorted bars, because the question is how categories compare. I use a line for change over time.",
          "**The dashboard shows status only in red and green. What is wrong?** Some people cannot tell red and green apart. I add words or shapes, so that color is never the only sign.",
          "**The dashboard loads slowly. What do you do?** I show fewer charts and move the details to a second page.",
          "**Tell me about a dashboard you built. What do you cover?** Why I built it and for whom, my design choices, what people can filter, where the data comes from, and what changed for its users."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Starting with colors and fonts. They come last. First ask which decision the dashboard supports, and check that the main number is right, defined and dated.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Listing twenty problems of the same weight. A long list does not show which changes help the decision most. Name those two or three.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying \"I would rebuild it\" before you know who uses it. You cannot judge a dashboard until you know which decision it supports.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "The order to go in (our advice)",
        "tier": "more",
        "p": "**Evidence:** 22 of the 25 BI postings we read name dashboards, and 11 of the 21 analytics engineer postings do (our count). We found only a few reports of the exact exercise, critiquing a dashboard, so prepare both it and a dashboard of your own."
      },
      {
        "part": "deep",
        "table": {
          "head": [
            "Look at",
            "Ask",
            "Common fault",
            "Fix"
          ],
          "rows": [
            [
              "Purpose",
              "Which decision does this support?",
              "It shows everything and answers nothing",
              "One question per page"
            ],
            [
              "Trust",
              "Is it right, defined and dated?",
              "No definition, no refresh time",
              "Add both, and check one total"
            ],
            [
              "Message",
              "What do I see first?",
              "A logo or filters at the top left",
              "Put the key number there"
            ],
            [
              "Context",
              "Is this good or bad?",
              "A bare number",
              "Add a target, the change and the trend"
            ],
            [
              "Chart",
              "Does the shape fit the question?",
              "A pie with 12 slices",
              "Sorted bars"
            ],
            [
              "Color",
              "Does color mean something?",
              "Ten colors",
              "A neutral base and one highlight"
            ],
            [
              "Access",
              "Can everyone read it?",
              "Only red and green",
              "Add words or shapes"
            ],
            [
              "Speed",
              "Does it load quickly?",
              "Too many visuals",
              "Fewer charts, details on a second page"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**Here is one of our dashboards. What would you change?** Before I change anything: who uses it, what do they decide with it, and how often? Say it is the weekly operations review, which decides where to send a technician. Then trust: the main number has no definition and no refresh time, so I would add both, and check one total against the source. Then the message: the top left, where people look first, holds the logo and the filters. I would put the key number there, stations out of service, with last week and the target next to it, so that people can see whether it is good or bad. The pie chart with twelve slices would become sorted bars. And it shows status only in red and green, so I would add labels for people who cannot tell them apart. Those changes matter most. Colors and fonts can wait."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **KPI** (key performance indicator: the main number that a team watches), **refresh time** (when the data was last loaded), **context** (what tells you whether a number is good or bad: a target, the change and the trend), **color vision deficiency** (trouble telling some colors apart, most often red and green)."
      },
      {
        "part": "deep",
        "h": "Numbers and rules from official guidance",
        "tier": "less",
        "ul": [
          "Line for change over time, bars to compare categories.",
          "A bullet chart (one bar, with a mark for the goal) for progress against a goal.",
          "Symbols of different size for totals on a map, colored areas for rates.",
          "No 3D charts. Fewer than 8 slices in a pie, if you use one at all.",
          "Two or three views on a Tableau dashboard. One screen without scrolling in Power BI, if you can.",
          "Text contrast of at least 4.5 to 1. About 1 in 12 men of Northern European ancestry has red-green color vision deficiency, so never let color alone carry the meaning."
        ]
      },
      {
        "part": "deep",
        "h": "Five things to say about a dashboard you built",
        "tier": "more",
        "p": "**Evidence:** Amazon's prep video tells BI engineers to be ready to talk about a dashboard they built. One published BI analyst exercise ends with a panel that asks how you present data to people who are not technical."
      },
      {
        "part": "deep",
        "ol": [
          "Why you built it, and for whom.",
          "Which design choices you made.",
          "What people can click or filter.",
          "Where the data comes from.",
          "What changed for the people who use it."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tip": "**Tell me about a dashboard you built.** (A made-up example: tell your own.) I built a weekly dashboard for the operations managers of about forty charging stations, because every Monday they pulled numbers from three spreadsheets. The decision was where to send a technician. So the top left shows the stations out of service, against last week and the target, and below it a sorted bar chart of failed sessions by station. I kept it to one screen, with the details on a second page. Managers can filter by region and click a station to see its sessions. The data comes from the session logs through our dbt models, with tests on the keys and a check of the totals against the billing system. Afterward, the Monday meeting went from an hour to twenty minutes, and nobody used the spreadsheets again."
      },
      {
        "part": "deep",
        "p": "**Key terms:** **filter** (a control that limits the data shown, such as one region), **drill-down** (clicking a part of a chart to see the rows behind it), **adoption** (whether people really use the dashboard, and how often)."
      },
      {
        "part": "deep",
        "h": "Weak answers",
        "trap": "Starting with colors and fonts. Listing twenty problems of the same weight. Saying \"I would rebuild it\" before you know who uses it."
      }
    ],
    "check": [
      {
        "q": "What are the first three things you look at?",
        "a": "Who it is for, whether the main number is right and defined, and whether I can find the answer in a few seconds."
      },
      {
        "q": "The VP likes the pie chart. What do you do?",
        "a": "Ask what they use it for. Show both versions with their own data. If they still prefer it, keep it and move on."
      },
      {
        "q": "How do you know that a dashboard works?",
        "a": "People open it when the decision comes up, and they stop asking for the number by email."
      }
    ],
    "sources": [
      {
        "url": "https://static.jobs.production.amazon-jobs.brightspot.cloud/bf/5d/07e4c33e47d6bbe40ddfb4754170/transcript-amazon-prep-video-business-intelligence-engineer.docx",
        "title": "Transcript: prep video for BI engineer interviews",
        "why": "What to say about a dashboard you built"
      },
      {
        "url": "https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm",
        "title": "Best practices for effective dashboards",
        "why": "Top left, two or three views"
      },
      {
        "url": "https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm",
        "title": "Tableau Blueprint: visual best practices",
        "why": "Chart choice, maps and color"
      },
      {
        "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips",
        "title": "Tips for designing a dashboard",
        "why": "One screen, pie charts, 3D charts, digits"
      },
      {
        "url": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
        "title": "Understanding use of color",
        "why": "Color must not be the only sign"
      },
      {
        "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
        "title": "Understanding contrast (minimum)",
        "why": "4.5 to 1 for text"
      },
      {
        "url": "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness",
        "title": "Color blindness",
        "why": "Red-green color vision deficiency is the most common kind, and far more common in men"
      }
    ]
  },
  {
    "id": "ae-saas",
    "title": "SaaS and finance metrics",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "saas"
    ],
    "order": 6,
    "from": "bi-ae:ae-saas",
    "sub": "Recurring revenue, retention, and why finance's number differs from yours.",
    "summary": [
      "**Recurring revenue is a level,** like a bank balance. Never add up twelve months of it. A yearly plan of $1,200 is $100 in each month.",
      "**Five movements explain the change** from one month to the next: new, returning, expansion, contraction and churn. If you bill in several currencies, add a line for exchange rates.",
      "**Gross retention** shows what you kept from the customers you already had. **Net retention** adds their upgrades. New customers are in neither.",
      "**Bookings** (signed), **billings** (invoiced), **cash** (collected) and **revenue** (earned) can all be right in the same month and still differ.",
      "**Ask before you build:** do late payers count, do discounts and usage count, when does a cancellation count, and is a returning customer new?"
    ],
    "blocks": [
      {
        "h": "One month, worked out",
        "tier": "less",
        "p": "**Evidence:** six of 46 postings we read name subscription or customer-value metrics, and 11 name finance teams or financial data (our count). Move this section to More important if the company sells subscriptions, or if the job sits with finance."
      },
      {
        "table": {
          "head": [
            "Line",
            "Amount"
          ],
          "rows": [
            [
              "Recurring revenue at the start of the month",
              "$100,000"
            ],
            [
              "New customers",
              "+$8,000"
            ],
            [
              "Expansion",
              "+$5,000"
            ],
            [
              "Contraction",
              "-$2,000"
            ],
            [
              "Churn",
              "-$6,000"
            ],
            [
              "At the end of the month",
              "$105,000"
            ]
          ]
        }
      },
      {
        "ul": [
          "Gross retention: (100,000 - 2,000 - 6,000) / 100,000 = 92%.",
          "Net retention: (100,000 + 5,000 - 2,000 - 6,000) / 100,000 = 97%.",
          "Recurring revenue grew by 5%, and the existing customers shrank by 3%. That is the sentence they want to hear."
        ]
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**Recurring revenue grew 5% last month. Is the business healthy?** Maybe, but the total alone cannot tell me. I would split the change into its movements. Say we started the month at $100,000. New customers added $8,000, and upgrades added $5,000. Downgrades took away $2,000, and customers who left took $6,000. We ended at $105,000, which is the 5%. Now look only at the customers we already had. Gross retention, what we kept before upgrades, is 92%. Net retention, with upgrades, is 97%. So existing customers shrank by 3%, and new sales are hiding it. That is what I would want leadership to hear. Next I would look at who left, and whether it is one plan or one kind of customer, because new sales cannot cover a leak like that for long."
      },
      {
        "p": "**Key terms:** **MRR** (monthly recurring revenue: what subscriptions bring in each month), **churn** (recurring revenue lost from customers who leave), **expansion** and **contraction** (customers you already had paying more or less), **gross retention** (the share of last month's recurring revenue that you kept, after downgrades and churn but without upgrades), **net retention** (the same share with upgrades added)."
      },
      {
        "h": "How to build it",
        "tier": "less",
        "ol": [
          "One row per customer and month, with that customer's recurring revenue.",
          "A yearly plan is divided by 12. Taxes and one-time fees stay out.",
          "Compare each month with the one before, and label the change.",
          "Test that the five movements add up to the difference between the two months."
        ]
      },
      {
        "h": "Four words that people mix up",
        "tier": "less",
        "table": {
          "head": [
            "Word",
            "Means",
            "A $12,000 yearly contract, signed in March, billed every quarter from April"
          ],
          "rows": [
            [
              "Bookings",
              "What customers signed",
              "$12,000 in March"
            ],
            [
              "Billings",
              "What you invoiced",
              "$3,000 in April"
            ],
            [
              "Revenue",
              "What you earned by delivering",
              "$1,000 in April"
            ],
            [
              "Deferred revenue",
              "Paid for, and not delivered yet",
              "What is left of the invoice"
            ]
          ]
        }
      },
      {
        "h": "Ask before you build",
        "tier": "less",
        "ul": [
          "Do late payers count as active? Stripe counts them until the subscription is canceled or marked unpaid.",
          "Do discounts lower recurring revenue? Does usage count?",
          "When does a cancellation count: on the day of the notice, or on the last day of service?",
          "Is a returning customer new?"
        ]
      },
      {
        "trap": "Putting new customers into net retention. It hides that existing customers are leaving."
      }
    ],
    "check": [
      {
        "q": "Recurring revenue went up 5%. Is the business healthy?",
        "a": "Not enough to tell. I would split it into the five movements. New sales can hide customers leaving."
      },
      {
        "q": "A customer pays $1,200 for a year. What is the monthly recurring revenue?",
        "a": "$100 in each of the 12 months, and not $1,200 in the first."
      },
      {
        "q": "How do you check a revenue model against finance?",
        "a": "Pick one closed month, agree on the definition, compare by customer, and put an amount on every gap."
      }
    ],
    "sources": [
      {
        "url": "https://docs.stripe.com/billing/subscriptions/analytics",
        "title": "Billing analytics: how MRR, churn and LTV are worked out",
        "why": "How Stripe counts active and churned subscriptions"
      },
      {
        "url": "https://stripe.com/resources/more/what-is-monthly-recurring-revenue",
        "title": "Monthly recurring revenue explained",
        "why": "The movements"
      },
      {
        "url": "https://stripe.com/resources/more/net-revenue-retention",
        "title": "Net revenue retention for SaaS businesses",
        "why": "Gross and net retention"
      },
      {
        "url": "https://stripe.com/resources/more/bookings-vs-arr-explained-what-each-is-and-how-businesses-should-use-both",
        "title": "Bookings vs. ARR: what each is and how businesses should use both",
        "why": "Bookings, and why money paid in advance is deferred revenue"
      },
      {
        "url": "https://www.irs.gov/publications/p538",
        "title": "Publication 538, accounting periods and methods",
        "why": "Cash and accrual methods"
      },
      {
        "url": "https://www.saasmetricsboard.com/",
        "title": "List of standard metric definitions",
        "why": "Published definitions, because companies differ"
      }
    ]
  },
  {
    "id": "ae-look",
    "title": "Looker and LookML",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "looker"
    ],
    "order": 7,
    "from": "bi-ae:ae-look",
    "sub": "Describe the data once in code. Looker writes the SQL.",
    "summary": [
      "**A view** lists the fields of one table: dimensions to group by, and measures to add up. **An Explore** says which views may be joined, and how.",
      "**Two settings protect your totals:** the primary key of each view, and the `relationship` of each join. The default relationship is many to one, so on a one-to-many join you must change it.",
      "**With both set, symmetric aggregates** count each row once, even when a join repeats it. Test each new join: a measure alone, then with a field from the joined view. The total must not change.",
      "**Caching:** results are kept for one hour by default. A datagroup ties the cache to your data load.",
      "**Row filters belong to one Explore.** Another Explore on the same table shows everything.",
      "**A slow Explore:** read the SQL that Looker wrote, add a default date filter, remove unused joins, tie the cache to the load, and only then add a summary table."
    ],
    "blocks": [
      {
        "h": "The smallest useful example",
        "tier": "less",
        "p": "**Evidence:** Looker is in 15 of 46 postings we read, and LookML in 3 (our count). We found almost no candidate reports about LookML questions, so this rests on the documentation. Move it up when the posting names Looker or LookML."
      },
      {
        "code": "view: sessions {\n  sql_table_name: analytics.fct_sessions ;;\n  dimension: session_id {\n    primary_key: yes\n    type: number\n    sql: ${TABLE}.session_id ;;\n  }\n  measure: energy_kwh {\n    type: sum\n    sql: ${TABLE}.kwh ;;\n  }\n}\n\nexplore: sessions {\n  join: session_fees {\n    type: left_outer\n    relationship: one_to_many\n    sql_on: ${sessions.session_id} = ${session_fees.session_id} ;;\n  }\n}"
      },
      {
        "ul": [
          "`${TABLE}.kwh` is a column in the database. `${sessions.session_id}` is a field in LookML.",
          "A ratio is a measure of `type: number` that divides two other measures.",
          "Symmetric aggregates: with both keys and the right relationship, Looker counts each row once, even when the join repeats it.",
          "Results are cached for one hour by default. A datagroup ties the cache to your data load.",
          "A derived table, a table that Looker builds from a query of yours, is saved in the database only if you add a rule for it.",
          "Aggregate awareness sends a question to the smallest summary table that can answer it.",
          "A row filter set with `access_filter` belongs to one Explore. Another Explore on the same table shows every row."
        ]
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**Energy goes from 110 to 150 kWh when you add a fee field. Why, and how do you fix it?** The join repeats sessions. A session can have several fee rows, so when I add a field from the fees view, Looker joins the two tables, and each session's kWh is counted once for every fee row. That is how 110 becomes 150. Looker can prevent this with symmetric aggregates, which count each row once even when a join repeats it, but only if it knows the shape of the join. So I check two settings. Each view needs a primary key: `session_id` in sessions, and a fee ID in the fees view. And the join needs `relationship: one_to_many`, because the default, many to one, is wrong here. Then I test it: I run the energy measure alone, then with a fee field. The total has to stay at 110."
      },
      {
        "p": "**Key terms:** **LookML** (Looker's language for describing tables, joins and calculations), **view** (the LookML for one table), **Explore** (a starting point for questions: one view, and the views it may join), **dimension** (a field you group or filter by), **measure** (a field that adds up, such as a sum or a count), **symmetric aggregates** (Looker's way of counting each row once when a join repeats rows)."
      },
      {
        "h": "A slow Explore: from cheap to costly",
        "tier": "less",
        "ol": [
          "Read the SQL that Looker wrote, and run it in the warehouse.",
          "Add a default date filter.",
          "Remove joins that nobody uses.",
          "Tie the cache to the data load.",
          "Add a summary table, in dbt or in Looker."
        ]
      },
      {
        "tip": "Test every new join: run a measure alone, then again with a field from the joined view. The total must not change."
      }
    ],
    "check": [
      {
        "q": "What is LookML?",
        "a": "Looker's language for describing tables, joins and calculations. You define revenue once, in a file under version control, and Looker writes the SQL."
      },
      {
        "q": "Energy goes from 110 to 150 when you add a fee field. Why?",
        "a": "The join repeats sessions. Set `relationship: one_to_many`, and give both views a primary key."
      },
      {
        "q": "Where does the logic go, dbt or LookML?",
        "a": "Cleaning and heavy joins in dbt. Totals and labels in LookML (our advice)."
      }
    ],
    "sources": [
      {
        "url": "https://docs.cloud.google.com/looker/docs/what-is-lookml",
        "title": "Introduction to LookML",
        "why": "The language"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/lookml-terms-and-concepts",
        "title": "LookML terms and concepts",
        "why": "Views, Explores, dimensions and measures"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship",
        "title": "relationship parameter",
        "why": "Many to one is the default"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/reference/param-field-primary-key",
        "title": "primary_key parameter",
        "why": "Needed on both sides"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/best-practices/understanding-symmetric-aggregates",
        "title": "Understanding symmetric aggregates",
        "why": "How double counting is avoided"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/caching-and-datagroups",
        "title": "Caching queries and datagroups",
        "why": "One hour, and datagroups"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/reference/param-explore-access-filter",
        "title": "access_filter parameter",
        "why": "Row filters per Explore"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/derived-tables",
        "title": "Derived tables in Looker",
        "why": "When results are saved"
      },
      {
        "url": "https://docs.cloud.google.com/looker/docs/aggregate_awareness",
        "title": "Aggregate awareness",
        "why": "Summary tables"
      }
    ]
  },
  {
    "id": "ae-aid",
    "title": "Data for AI tools, and checking AI-written SQL",
    "roles": [
      "bi-ae"
    ],
    "topics": [
      "aidata"
    ],
    "order": 8,
    "from": "bi-ae:ae-aid",
    "sub": "If a new analyst would misread your tables, an AI tool will too. Check its answers the way you check a person's.",
    "summary": [
      "**AI tools read your table names, descriptions and metrics.** Where these are missing, they guess. If a new analyst would misread a table, so will the tool.",
      "**AI-written SQL usually fails quietly:** the query runs, and the number is wrong.",
      "**Six checks:** what one row is before and after each join, one total against the raw table, the last day and the time zone, total over total for a rate, what a filter left out, and rows with no match or an empty value.",
      "**Getting tables ready:** a small star of 5 to 10 tables, descriptions with units, each metric defined once, one kind of row per table, approved example queries, and about ten test questions with known answers.",
      "**Say how you use AI and how you check it.** Do not hide it."
    ],
    "blocks": [
      {
        "h": "Six checks for a query that AI wrote (our advice)",
        "tier": "more",
        "p": "**Evidence:** seven of 21 analytics engineer postings we read want data that AI tools can query, and none of the 25 BI ones do. Ten of all 46 want people who use AI tools in the work (our count). Three hiring managers on one coach's blog warn against hiding it. Most of the six checks also find the causes in When two numbers disagree, which is More important for every title."
      },
      {
        "ol": [
          "What is one row, before and after each join?",
          "Does one total match the raw table?",
          "Is the last day in, and in which time zone?",
          "Is a rate total over total, or an average of averages?",
          "What did a filter leave out without telling you?",
          "What happens to rows with no match, or with an empty value?"
        ]
      },
      {
        "h": "Say it in 60 seconds",
        "tip": "**The assistant wrote this query, and it runs. How do you decide whether to trust the number?** A query that runs is valid SQL, not a right number, so I check it the way I would check a new colleague's query. First the grain: what is one row before and after each join? If a join repeats rows, every total after it is too high. Then one total against the raw table, or against a number I trust. Then the dates: is the last day of the period in, and in which time zone? For a rate: is it total over total, or an average of averages? What did a filter leave out without saying so? And what happens to rows with no match or with an empty value: does an inner join drop them? If a result is exactly double, I look for repeated rows first. Only then do I share the number."
      },
      {
        "p": "**Key terms:** **grain** (what one row stands for), **text-to-SQL** (a tool that writes SQL from a question in plain words), **mixed grain** (one table that holds two kinds of rows, such as daily and monthly totals, so that a sum counts the same sales twice), **semantic layer** (one place that stores metrics and joins, which the tool can use instead of writing its own SQL)."
      },
      {
        "h": "Getting tables ready",
        "tier": "less",
        "table": {
          "head": [
            "Do this",
            "Why"
          ],
          "rows": [
            [
              "Start with one small star of 5 to 10 tables",
              "Fewer ways to join wrongly"
            ],
            [
              "Describe each table and column, with units and what is left out",
              "A name like `amt_2` says nothing"
            ],
            [
              "Define each metric once",
              "The tool picks a formula instead of making one up"
            ],
            [
              "Keep one kind of row per table",
              "Daily and monthly rows together double a total without a warning"
            ],
            [
              "Add approved example queries",
              "The tool can copy a pattern you checked"
            ],
            [
              "Keep about ten test questions with known answers",
              "You notice when a change breaks something"
            ]
          ]
        }
      },
      {
        "h": "A total that was exactly double",
        "tier": "less",
        "p": "In Snowflake's own example, one table held daily and monthly rows for the same sales. Two of the assistant's totals came out exactly 2.00 times too high, and \"nothing in the answers signals a problem\". It answered 1 of 4 test questions right, and then 0 of 4. With a column that names the level, written rules and approved queries, it got 4 of 4 twice."
      },
      {
        "h": "One published test",
        "tier": "skip",
        "p": "dbt Labs asked 11 questions 20 times each. On well-modeled tables, SQL written by two AI models was right 90.0% and 84.1% of the time. Through a semantic layer it was 98.2% and 100%. When the semantic layer cannot answer, you get an error. When AI-written SQL fails, you get a wrong number that looks right. dbt Labs sells a semantic layer, so read this with that in mind."
      },
      {
        "h": "How to say it",
        "tip": "\"I use it for first drafts, and I check one total against a number I trust. Once it wrote a month filter that lost the last day, and that is how I caught it.\" Use a real example of your own."
      }
    ],
    "check": [
      {
        "q": "How do you get a table ready for an AI assistant?",
        "a": "As for a new analyst: one row per thing, clear names, descriptions with units, and metrics defined once. Then I test it with ten questions whose answers I know."
      },
      {
        "q": "The assistant says revenue doubled in October. What do you check?",
        "a": "Exactly double suggests repeated rows. I read its query, and look for a table with two kinds of rows, or a join that repeats."
      },
      {
        "q": "Will AI replace this job?",
        "a": "It writes queries faster. Someone still has to agree on what the number means, and notice when it is wrong."
      }
    ],
    "sources": [
      {
        "url": "https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling",
        "title": "Best practices for modeling semantic views",
        "why": "Small stars, definitions and test questions"
      },
      {
        "url": "https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/mixed-grain-and-verified-queries",
        "title": "Mixed-grain tables: diagnose and fix wrong agent answers",
        "why": "The doubled total"
      },
      {
        "url": "https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository",
        "title": "Verified query repository",
        "why": "Approved examples"
      },
      {
        "url": "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026",
        "title": "Semantic layer vs. text-to-SQL: 2026 benchmark update",
        "why": "The published test, by a vendor"
      },
      {
        "url": "https://getthedataoffer.substack.com/archive#interview-2026-03-25",
        "title": "Inside the Data Interview, with a senior data engineering manager at dbt Labs (March 25, 2026)",
        "why": "On hiding AI use; on a coach's blog"
      },
      {
        "url": "https://getthedataoffer.substack.com/archive#interview-2026-08-07",
        "title": "Inside the Data Interview, with the director of data and analytics at Trust & Will (August 7, 2026)",
        "why": "On directing AI tools; on a coach's blog"
      },
      {
        "url": "https://getthedataoffer.substack.com/archive#interview-2026-04-08",
        "title": "Inside the Data Interview, with a former senior analytics engineering manager at Vercel (April 8, 2026)",
        "why": "On AI use; on a coach's blog"
      }
    ]
  }
]);
