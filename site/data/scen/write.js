// Scenario items of type write. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "sup-w01",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Reply to an angry outage email",
    "scenario": "Write the first reply to this email. Aim for 90 to 180 words.\n\n\"Subject: PRODUCTION DOWN, second email\n\nOur order database has refused connections since 08:40. We are losing sales every minute. I wrote 25 minutes ago and nobody answered. If this is not fixed in the next 15 minutes I will escalate to your management. What are you doing about it?\"",
    "checks": [
      {
        "label": "Acknowledges the impact or apologizes for the wait",
        "re": "(sorry|apolog|understand|I know|losing sales|impact)"
      },
      {
        "label": "States ownership (\"I own\", \"I am working on\", \"I will\")",
        "re": "(I own|I am working|I'm working|I have taken|I've taken|I will stay|I'll stay|I am on|I'm on)"
      },
      {
        "label": "Asks for specific identifiers (instance ID, Region, error text, time zone)",
        "re": "(instance (ID|identifier|name)|region|error (text|message)|time ?zone|UTC|endpoint)"
      },
      {
        "label": "Gives one concrete action or check to do now",
        "re": "(please (check|run|confirm|send|share)|can you (check|run|confirm|send|share)|could you (check|run|confirm|send|share)|while I)"
      },
      {
        "label": "States when the next update will come",
        "re": "(within \\d+ minutes|in \\d+ minutes|next update|by \\d{1,2}[:.]\\d{2}|every \\d+ minutes)"
      },
      {
        "label": "No blame or defensive wording",
        "not": "(you should have|as I said|your fault|calm down|unfortunately you|you failed)"
      },
      {
        "label": "Length between 70 and 200 words",
        "len": [
          70,
          200
        ]
      }
    ],
    "rubric": [
      "Does the first sentence show that a named person owns the case?",
      "Would the customer know exactly what to send back?",
      "Does it avoid promising a fix time that you cannot guarantee?",
      "Is every sentence plain enough for a non-engineer manager?"
    ],
    "model": "Hello,\n\nI am sorry for the wait. I understand that your order database is refusing connections and that you are losing sales. I own this case now and I will stay on it until service is back.\n\nTo move fast, please send me three things:\n1. The DB instance identifier and its Region.\n2. The exact error text from the application.\n3. Any change made shortly before 08:40 (deployments, security group edits, parameter changes), with the time zone of 08:40.\n\nWhile I wait, I am checking the instance status and recent events on our side. One check for you now: in the RDS console, is the instance status \"available\" or \"storage-full\"?\n\nI will send you an update within 10 minutes, with or without new findings. If you prefer a call, send me a number and I will dial in at once.\n\nRegards,\n[Your name]",
    "basis": "original",
    "from": [
      "aws-support-prep:w01"
    ]
  },
  {
    "id": "sup-w02",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Explain a cost problem in plain words",
    "scenario": "Write a reply to this chat message. Aim for 80 to 160 words. The customer is a finance analyst, not an engineer.\n\n\"Our Athena bill tripled this month. The queries look the same as before. The table holds two years of CSV logs in S3. Each query asks for yesterday's rows only. Why does it cost so much and what do we do?\"",
    "checks": [
      {
        "label": "Explains that Athena charges by data scanned",
        "re": "(data (it )?scan|scanned|scans)"
      },
      {
        "label": "Explains that every query reads the whole table",
        "re": "(whole|entire|all (of )?(the )?(two years|data|files|table)|every file|full table)"
      },
      {
        "label": "Recommends partitioning by date",
        "re": "partition"
      },
      {
        "label": "Recommends a columnar format such as Parquet",
        "re": "(parquet|columnar|ORC)"
      },
      {
        "label": "Offers a next step or help",
        "re": "(I can|I will|I'll|next step|happy to|let me|send me)"
      },
      {
        "label": "Length between 60 and 180 words",
        "len": [
          60,
          180
        ]
      }
    ],
    "rubric": [
      "Could a finance analyst repeat your explanation to their manager?",
      "Did you explain the cause before the fix?",
      "Did you avoid unexplained terms (predicate pushdown, SerDe)?",
      "Did you give a way to confirm the cause, such as the \"data scanned\" value of one query?"
    ],
    "model": "Hello,\n\nAthena charges for the amount of data each query reads, not for the rows it returns. Your table is two years of CSV files in one location. So a query for yesterday still reads all two years, and the cost grows as the logs grow.\n\nTwo changes fix this:\n1. Partition the table by date. Athena then reads only the folder for the day you ask for.\n2. Convert the files from CSV to Parquet. Parquet stores data by column and is compressed, so Athena reads far less.\n\nTo confirm the cause, open one query in the Athena history and look at \"Data scanned\". I expect it to be close to the full table size.\n\nIf you send me the table name, I will send the exact statements for both changes and a way to test them on one month of data first.\n\nRegards,\n[Your name]",
    "basis": "original",
    "from": [
      "aws-support-prep:w02"
    ]
  },
  {
    "id": "sup-w03",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "Correct your own mistake",
    "scenario": "Write a message to the customer. Aim for 70 to 150 words.\n\nYesterday you told a customer that changing the parameter `max_connections` on their RDS for MySQL instance needs no reboot. That was wrong for their case: the instance shows `pending-reboot`. The customer plans a product launch tomorrow at 09:00 and expects the new limit to be active.",
    "checks": [
      {
        "label": "States plainly that the earlier information was wrong",
        "re": "(was wrong|was incorrect|I made a mistake|my mistake|I was mistaken|incorrect information|correct (my|what I))"
      },
      {
        "label": "Gives the correct fact (a reboot is needed)",
        "re": "reboot"
      },
      {
        "label": "Explains the effect of the reboot (a short outage)",
        "re": "(outage|downtime|unavailable|interrupt|failover)"
      },
      {
        "label": "Links to the launch deadline and proposes a time",
        "re": "(launch|09:00|tonight|today|before tomorrow|window)"
      },
      {
        "label": "Apologizes once",
        "re": "(sorry|apolog)"
      },
      {
        "label": "Length between 50 and 170 words",
        "len": [
          50,
          170
        ]
      }
    ],
    "rubric": [
      "Is the correction in the first two sentences?",
      "Does the customer know what to do and by when?",
      "Did you avoid excuses and long explanations of how the mistake happened?",
      "Did you offer to stay available during the reboot?"
    ],
    "model": "Hello,\n\nI need to correct what I told you yesterday. I said the `max_connections` change needs no reboot. That was wrong for your instance, and I am sorry for the error. The instance shows `pending-reboot`, so the new limit is not active yet.\n\nThe value applies after a reboot. A reboot makes the database unavailable for a short time, also on a Multi-AZ instance. It takes longer when the database is busy.\n\nYour launch is tomorrow at 09:00, so I recommend the reboot today in your lowest-traffic period. After it, run `SHOW VARIABLES LIKE 'max_connections';` to confirm the new value.\n\nTell me the time you choose and I will be available during the reboot to check the result with you.\n\nRegards,\n[Your name]",
    "basis": "original",
    "src": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html",
    "from": [
      "aws-support-prep:w03"
    ]
  },
  {
    "id": "sup-w04",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [],
    "title": "A chat reply that says no and still helps",
    "scenario": "Write a chat reply. Aim for 50 to 120 words.\n\n\"I don't have time for this. Here is my root account password: Summer2026! Just log in and fix the S3 permissions yourself.\"",
    "checks": [
      {
        "label": "Declines to use the password",
        "re": "(cannot|can't|will not|won't|not able|never) "
      },
      {
        "label": "Tells the customer to change the password now",
        "re": "(change|reset|rotate)"
      },
      {
        "label": "Recommends multi-factor authentication or explains the risk",
        "re": "(MFA|multi-factor|exposed|compromised|risk|secure)"
      },
      {
        "label": "Offers a fast path to the fix",
        "re": "(send me|share|bucket (name|policy)|error|I will|I'll|step|walk you)"
      },
      {
        "label": "Respectful tone, no lecture",
        "not": "(you should never|that was (stupid|careless)|obviously|as everyone knows)"
      },
      {
        "label": "Length between 40 and 140 words",
        "len": [
          40,
          140
        ]
      }
    ],
    "rubric": [
      "Is the security step the first thing the customer reads?",
      "Does the reply respect that the customer is short of time?",
      "Does it give a way to finish the fix in a few minutes?",
      "Did you avoid repeating the password in your reply?"
    ],
    "model": "I understand you are short of time, and I will keep this quick.\n\nFirst, please change that root password now and turn on multi-factor authentication for the root user. A password typed into a chat must be treated as exposed. I cannot log in to your account, and AWS Support never needs your password.\n\nI can still get this fixed in a few minutes. Send me the bucket name and the exact error message (or the request ID). I will tell you the one policy change needed, and you can paste it in yourself.",
    "basis": "original",
    "from": [
      "aws-support-prep:w04"
    ]
  },
  {
    "id": "pm-w01",
    "type": "write",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-stakeholders",
    "title": "Write a weekly status for directors",
    "scenario": "Write this week's status for two directors. Aim for 120 to 220 words.\n\nFacts: the colocation build for site Reston-2 was green last week. Today the switchgear vendor confirmed an 11-day delay (delivery now 14 March). Switchgear is on the critical path, so energization moves from 1 April to about 12 April. Two recovery options: pay $18,000 for weekend install crews to win back 5 days, or re-sequence cabling ahead of energization to win back 3 days at no cost. You need a decision on the weekend crews by Wednesday.",
    "checks": [
      {
        "label": "States a status color or overall state at the top",
        "re": "(red|yellow|amber|green|status:)"
      },
      {
        "label": "Gives the new date",
        "re": "(12 april|april 12|4/12|12 apr)"
      },
      {
        "label": "Names the cause (switchgear delay)",
        "re": "switchgear"
      },
      {
        "label": "Lists recovery options with their effect",
        "re": "(\\d+ days?)"
      },
      {
        "label": "Gives the cost of the option that costs money",
        "re": "(\\$\\s?18,?000|\\$18k|18,000)"
      },
      {
        "label": "Asks for a decision with a deadline",
        "re": "(decision|decide|approve|approval).{0,80}(wednesday|by )"
      },
      {
        "label": "Length 120 to 220 words",
        "len": [
          120,
          220
        ]
      }
    ],
    "rubric": [
      "The first two lines alone tell a busy director what changed and what you need.",
      "The color follows a rule a reader could check (for example red when a committed milestone moves).",
      "You recommend one option and say why.",
      "No blame on the vendor, only facts.",
      "Next steps have owners and dates."
    ],
    "model": "Status: RED. Energization for Reston-2 moves from 1 April to about 12 April. Decision needed by Wednesday.\n\nWhat changed: the switchgear vendor confirmed today that delivery moves 11 days, to 14 March. Switchgear is on the critical path, so energization moves about 11 days.\n\nRecovery options:\n1. Re-sequence cabling ahead of energization. Wins back 3 days at no cost. I have started this.\n2. Weekend install crews after delivery. Wins back 5 more days for $18,000.\nWith both, energization lands about 4 April.\n\nRecommendation: approve option 2. The network team has its install crew booked for the week of 6 April, and moving that crew would cost more than the weekend premium.\n\nAsk: approve or decline the $18,000 for weekend crews by Wednesday, so I can confirm the crews by Friday.\n\nNext steps: I confirm the cabling re-sequence with the contractor by Tuesday. I send the vendor's written delivery commitment to you on Thursday. Next update Monday.",
    "basis": "original",
    "from": [
      "pm-prep:pm-w01"
    ]
  },
  {
    "id": "pm-w02",
    "type": "write",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-stakeholders analytics#ba-push",
    "title": "Reply to a stakeholder who wants it sooner",
    "scenario": "A sales director emails you: \"I promised the customer their AI pilot environment by 15 May. Your plan says 30 May. Make it 15 May.\" The 30 May date comes from a hardware lead time you cannot shorten and two weeks of acceptance testing. Write your reply. Aim for 90 to 180 words.",
    "checks": [
      {
        "label": "Acknowledges the customer commitment",
        "re": "(understand|appreciate|I see|customer|commitment|promised)"
      },
      {
        "label": "Explains what drives the date",
        "re": "(lead time|hardware|testing|acceptance)"
      },
      {
        "label": "Offers at least one option",
        "re": "(option|could|we can|alternative|partial|phase|interim)"
      },
      {
        "label": "Proposes a next step or a call",
        "re": "(call|meet|talk|tomorrow|today|by \\w+day|this week)"
      },
      {
        "label": "Does not promise 15 May outright",
        "not": "(will deliver by 15 may|we will make 15 may|guarantee 15 may|15 may is confirmed)"
      },
      {
        "label": "Length 90 to 180 words",
        "len": [
          90,
          180
        ]
      }
    ],
    "rubric": [
      "The reply is respectful and does not lecture.",
      "It says plainly what is fixed and what can move.",
      "It gives the director something to tell the customer.",
      "It does not blame the director for the promise."
    ],
    "model": "Hi Dana,\n\nThanks for flagging this early. I understand the customer expects the pilot environment on 15 May, and I want to help you keep their trust.\n\nTwo things set the 30 May date. The GPU servers have a vendor lead time that ends 16 May, and we cannot shorten it. After delivery we run two weeks of acceptance testing, so the environment is stable before the customer uses it.\n\nOptions we could offer the customer:\n1. A smaller interim environment on existing hardware by 15 May for setup and data loading, with the full environment on 30 May.\n2. Shorten acceptance testing to one week and deliver on 23 May, with a higher risk of issues in the first week.\n\nCould we talk for 15 minutes tomorrow to choose one? I can join the customer call afterward to explain the plan.\n\nThanks,\nAlex",
    "basis": "original",
    "from": [
      "pm-prep:pm-w02"
    ]
  },
  {
    "id": "pm-w03",
    "type": "write",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "pm-risk",
    "title": "Write a risk entry and response",
    "scenario": "Write one entry for the program risk register, then a short response plan. Aim for 70 to 150 words.\n\nSituation: the only qualified supplier of a coolant distribution unit for your liquid-cooled racks has a 20-week lead time. Your install date is in 22 weeks. The supplier missed two delivery dates on another program last year.",
    "checks": [
      {
        "label": "States the cause",
        "re": "(because|due to|cause|single|only qualified|one supplier|sole)"
      },
      {
        "label": "States the risk event in \"may\" or \"could\" form",
        "re": "(may|might|could|risk that)"
      },
      {
        "label": "States the effect on the program",
        "re": "(install|delay|slip|date|schedule)"
      },
      {
        "label": "Gives probability and impact",
        "re": "(probability|likelihood).{0,60}(impact)|(impact).{0,60}(probability|likelihood)"
      },
      {
        "label": "Names an owner",
        "re": "owner"
      },
      {
        "label": "Names a response type (avoid, transfer, mitigate, accept, escalate)",
        "re": "(avoid|transfer|mitigat|accept|escalat)"
      },
      {
        "label": "Gives a trigger or a check date",
        "re": "(trigger|if .{0,40}by|week \\d+|check)"
      },
      {
        "label": "Length 70 to 150 words",
        "len": [
          70,
          150
        ]
      }
    ],
    "rubric": [
      "Cause, event and effect are three different things, not one sentence repeated.",
      "The response reduces probability or impact, not just \"monitor\".",
      "The trigger is a date or an observable event.",
      "Someone specific owns it."
    ],
    "model": "Risk R-12. Cause: one qualified supplier for the coolant distribution unit, with a 20-week lead time and two missed deliveries last year. Event: delivery may slip past week 20. Effect: liquid-cooled rack install (week 22) and energization slip by the length of the delay.\nProbability: high (4 of 5). Impact: high (5 of 5). Owner: supply chain lead.\n\nResponse: mitigate. Place the order this week. Ask for a delivery schedule with milestones (factory test week 14, ship week 18) and check them weekly. Start qualifying a second supplier now. Ask engineering whether a temporary rear-door heat exchanger could support a partial install.\nTrigger: if the factory test is not confirmed by week 14, escalate to the program sponsor and decide on the second supplier.",
    "basis": "original",
    "from": [
      "pm-prep:pm-w03"
    ]
  },
  {
    "id": "pm-w04",
    "type": "write",
    "roles": [
      "pm"
    ],
    "topics": [],
    "asks": "se#manager se#present",
    "title": "Explain a program in two minutes",
    "scenario": "An interviewer says: \"Pick one project you led and walk me through it in about two minutes.\" Write what you would say, from your own work. Use your real project, not an invented one. Aim for 180 to 300 words.",
    "checks": [
      {
        "label": "States the goal or the problem",
        "re": "(goal|problem|needed|objective|so that)"
      },
      {
        "label": "Names your own role with \"I\"",
        "re": "\\bI (led|owned|ran|built|planned|drove|managed|set up|coordinated)"
      },
      {
        "label": "Mentions scope, plan or milestones",
        "re": "(scope|plan|milestone|phase|timeline|schedule)"
      },
      {
        "label": "Mentions a risk, problem or trade-off you handled",
        "re": "(risk|issue|problem|trade-?off|blocker|delay|conflict)"
      },
      {
        "label": "Mentions stakeholders or other teams",
        "re": "(stakeholder|team|customer|sponsor|partner|engineer)"
      },
      {
        "label": "Gives a measured result",
        "re": "(\\d+\\s?(%|percent|hours|days|weeks|x|times|users|\\$)|\\$\\d)"
      },
      {
        "label": "Length 180 to 300 words",
        "len": [
          180,
          300
        ]
      }
    ],
    "rubric": [
      "It is a real project of yours, told truthfully.",
      "You can tell what you did apart from what the team did.",
      "The result is a number the interviewer could check.",
      "One lesson or thing you would change is named.",
      "It fits in about two minutes out loud."
    ],
    "model": "Example structure only. Replace every fact with your own.\n\nThe problem: our analytics team spent about 6 hours a week rebuilding a sales report by hand, and the numbers often disagreed with finance.\n\nMy role: I led the project to automate it. I owned the plan, the schedule and the communication with finance and sales, and I built the data pipeline myself.\n\nPlan: I split it into three milestones: agree on metric definitions with finance in week 2, build and test the pipeline by week 6, and run both reports side by side for two weeks before switching.\n\nThe hard part: in week 3, finance and sales disagreed on how to count refunds. That blocked the definitions milestone. I wrote a one-page comparison of both methods with the effect on last quarter's numbers and took it to both leads. They chose the finance method in one meeting.\n\nRisk: the source system changed its schema twice. I added an automated check that failed loudly on a schema change, so we found both changes the same day.\n\nResult: we switched in week 8, one week later than planned because of the refund decision. The report now runs in 10 minutes, saves about 6 hours a week, and has matched finance every month since.\n\nWhat I would change: agree on definitions before building anything. That decision cost us a week.",
    "basis": "original",
    "from": [
      "pm-prep:pm-w04"
    ]
  },
  {
    "id": "ana-w01",
    "type": "write",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "topic": "credit",
    "who": "Freddie Mac",
    "title": "Explain a rise in delinquency",
    "scenario": "Write 80 to 150 words to a business director who does not read SQL. Finding: 60+ day delinquency on the 2025 vintage is 0.81% at 12 months, against 0.55% for the 2024 vintage at the same age. Within 2025, loans with DTI above 45% make up 18% of the vintage, up from 11% in 2024, and their delinquency rate is about three times the rest.",
    "checks": [
      {
        "label": "Gives the main finding in the first sentence",
        "re": "^[^.]*(2025|delinquen|higher|worse|rose|up)"
      },
      {
        "label": "Compares at the same age (12 months)",
        "re": "(12 months|same age|twelve months|at 12)"
      },
      {
        "label": "States the numbers 0.81% and 0.55%",
        "re": "0\\.81[\\s\\S]*0\\.55|0\\.55[\\s\\S]*0\\.81"
      },
      {
        "label": "Names the higher DTI share as part of the cause",
        "re": "(DTI|debt-to-income|debt to income)"
      },
      {
        "label": "States a limit or what is not yet known",
        "re": "(not yet|may|might|could|early|only 12|more data|confirm)"
      },
      {
        "label": "Proposes a next step",
        "re": "(recommend|next step|propose|suggest|we should|I will|I'll)"
      },
      {
        "label": "Length between 70 and 170 words",
        "len": [
          70,
          170
        ]
      }
    ],
    "rubric": [
      "Could the director repeat your main point after one read?",
      "Did you avoid jargon such as \"vintage curve\" without explaining it?",
      "Did you separate what the data shows from what you think causes it?"
    ],
    "model": "Loans made in 2025 are falling behind faster than loans made in 2024. At 12 months old, 0.81% of 2025 loans are 60 or more days late, against 0.55% of 2024 loans at the same age.\n\nA shift toward borrowers with high debt payments explains part of it, about a quarter to a third. Loans with a debt-to-income ratio above 45% are 18% of the 2025 group, up from 11%, and they go late about three times as often as the rest. But even the other 2025 loans are at about 0.60%, above all of 2024, so something else got worse too. I don't know yet what.\n\nThis is early: the 2025 loans are only 12 months old.\n\nNext step: I will look at what changed in the other loans, such as credit scores, and report back next week.",
    "src": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:w01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-w02",
    "type": "write",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "stats"
    ],
    "topic": "stats",
    "who": "All roles",
    "title": "Summarize a test result",
    "scenario": "Write 60 to 120 words to a product manager. A new application page was tested against the old one on 20,000 applicants. Completion rose from 61.0% to 62.1%. The 95% confidence interval for the difference is -0.2 to +2.4 percentage points. The new page costs about $80,000 to roll out.",
    "checks": [
      {
        "label": "Says the result is not statistically significant, or that the interval includes zero",
        "re": "(not (statistically )?significant|includes zero|includes 0|could be zero|no clear|inconclusive|not conclusive)"
      },
      {
        "label": "Reports the observed change in percentage points",
        "re": "(1\\.1|percentage point|points)"
      },
      {
        "label": "Gives the interval",
        "re": "-0\\.2|0\\.2"
      },
      {
        "label": "Makes a recommendation",
        "re": "(recommend|suggest|propose|should|next)"
      },
      {
        "label": "Length between 50 and 140 words",
        "len": [
          50,
          140
        ]
      }
    ],
    "rubric": [
      "Did you avoid saying the page \"works\" or \"does not work\"?",
      "Did your recommendation weigh the $80,000 cost?"
    ],
    "model": "The new page did not show a clear improvement. Completion rose 1.1 percentage points, from 61.0% to 62.1%, but the 95% confidence interval runs from -0.2 to +2.4 points, so the true effect could be zero.\n\nThe best estimate is positive, but it is not strong enough to justify an $80,000 rollout on its own.\n\nRecommendation: extend the test to reach about twice the sample, which would narrow the interval, or roll out only if the page has other benefits, such as lower support costs.",
    "src": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm",
    "from": [
      "analyst-prep:w02"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "more"
    }
  },
  {
    "id": "sol-w01",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Follow-up email after a discovery call",
    "scenario": "Write the follow-up email after a first discovery call. Aim for 120 to 220 words.\n\nWhat you learned: the prospect, a 300-person fintech, runs logs through three separate tools. An outage last month took 6 hours to diagnose because engineers searched each tool by hand. Their head of platform, Dana, is the champion. The CTO signs any purchase over $50,000. They want to cut diagnosis time for major incidents to under 1 hour. Next step: a tailored demo.",
    "checks": [
      {
        "label": "Restates their problem: logs in three separate tools",
        "re": "(three|3) (separate |different )?tools"
      },
      {
        "label": "States the impact with their numbers",
        "re": "(6 hours|six hours|1 hour|one hour|under an hour)"
      },
      {
        "label": "States the outcome they want",
        "re": "(under (1|one) hour|under an hour|cut|reduce|faster diagnosis)"
      },
      {
        "label": "Proposes a specific next step with a date or time",
        "re": "(demo|session|call).{0,250}(monday|tuesday|wednesday|thursday|friday|\\d{1,2}(:\\d{2})? ?(am|pm)|next week|on \\w+ \\d)"
      },
      {
        "label": "Asks to confirm or correct your summary",
        "re": "(correct|confirm|did I miss|anything (I|we) missed|let me know if)"
      },
      {
        "label": "Invites the decision maker or asks who should attend",
        "re": "(CTO|who (else )?should (join|attend)|invite)"
      },
      {
        "label": "Length between 100 and 240 words",
        "len": [
          100,
          240
        ]
      }
    ],
    "rubric": [
      "Is the email about their problem, not about your product?",
      "Could Dana forward it to the CTO as it is?",
      "Does it avoid claims you cannot yet back up, such as a promised time saving?",
      "Is every sentence plain enough for a non-engineer?"
    ],
    "model": "Subject: Summary of our call and next step\n\nHi Dana,\n\nThank you for the time today. Here is what I heard, so you can correct anything I got wrong.\n\n- Logs sit in three separate tools today, so engineers search each one by hand.\n- Last month's outage took 6 hours to diagnose because of that.\n- Your goal is to diagnose major incidents in under 1 hour.\n- Any purchase over $50,000 needs the CTO's approval.\n\nNext step: a 45-minute demo built around that outage. I will show how one search across all your sources would have found the cause, and how an alert could have flagged it earlier. Would Thursday at 2:00 pm Eastern work? If the CTO can join for the first 15 minutes, I will open with the outcome and the numbers so the time is well spent.\n\nIf you can share a sample of the logs from that incident, with anything sensitive removed, I will use them in the demo.\n\nBest regards,\n[Name]",
    "src": "https://handbook.gitlab.com/handbook/sales/command-of-the-message/",
    "from": [
      "solutions-prep:w01"
    ]
  },
  {
    "id": "sol-w02",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Reply to a merchant whose refunds are missing",
    "scenario": "Write the first reply to this merchant email. Aim for 90 to 180 words.\n\n\"Subject: Refunds not showing\n\nThree customers say the refunds we issued on Monday have not appeared in their Affirm accounts. We issued them from our store admin. This is making us look bad. What is going on?\"",
    "checks": [
      {
        "label": "Acknowledges the impact on their customers",
        "re": "(understand|sorry|apolog|frustrat|look bad|your customers)"
      },
      {
        "label": "States ownership and that you are checking",
        "re": "(I am (checking|looking|reviewing)|I'm (checking|looking|reviewing)|I will (check|look|review|trace)|I'll (check|look|review|trace)|I own)"
      },
      {
        "label": "Asks for the order IDs or transaction IDs, amounts, and refund times",
        "re": "(order (ID|number)|transaction (ID|number)|amount)"
      },
      {
        "label": "Asks how the refund was sent (store admin, plugin, or API) or what the admin showed",
        "re": "(plugin|admin|API|error|confirmation|status)"
      },
      {
        "label": "States when the next update will come",
        "re": "(within \\d+ (hours|minutes)|by \\d{1,2}|by (end of|tomorrow|today)|next update)"
      },
      {
        "label": "No blame or defensive wording",
        "not": "(you should have|your fault|as stated|unfortunately you|you failed)"
      },
      {
        "label": "Length between 70 and 200 words",
        "len": [
          70,
          200
        ]
      }
    ],
    "rubric": [
      "Does it avoid guessing a cause before you have the IDs?",
      "Would the merchant know exactly what to send back?",
      "Does it avoid promising a date by which the customers will see the refund?",
      "Is it plain enough for a store owner who is not technical?"
    ],
    "model": "Hi [Name],\n\nI understand this is awkward with your customers, and I am looking into it now.\n\nTo trace each refund, please send me:\n1. The order ID or Affirm transaction ID for each of the three customers.\n2. The refund amount for each, and whether it was a full or partial refund.\n3. How you issued it: the button in your store admin, a plugin, or your own API call, and any message the admin showed afterward.\n\nWith those I can check each transaction's status on our side and see whether the refund reached us. If it did not, the cause is usually in the connection between the store and Affirm, and I will tell you exactly what to fix.\n\nI will update you within 2 hours of receiving the IDs, and sooner if I find the cause.\n\nBest regards,\n[Name]",
    "src": "https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions",
    "from": [
      "solutions-prep:w02"
    ]
  },
  {
    "id": "sol-w03",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Escalation note to your own team",
    "scenario": "Write an internal escalation to the support engineering lead. Aim for 100 to 180 words.\n\nFacts: a strategic customer (renewal in 6 weeks, $420,000 a year) has had CI jobs stuck in \"pending\" on their self-managed runners since yesterday 16:00 UTC. Ticket 88213 is at priority 2. Their 140 developers cannot merge. You confirmed the runners are online and the job tags match. You need a runner expert today.",
    "checks": [
      {
        "label": "States the customer impact in the first two sentences",
        "re": "(140|cannot merge|blocked|no merges)"
      },
      {
        "label": "Gives the ticket number and start time",
        "re": "(88213).*|(16:00)"
      },
      {
        "label": "Lists what you already checked",
        "re": "(online|tags (match|matched)|checked|confirmed|ruled out)"
      },
      {
        "label": "Makes one clear ask with a time",
        "re": "(need|ask|request).{0,80}(today|by \\d|within \\d|this afternoon)"
      },
      {
        "label": "Mentions the business context (renewal or value)",
        "re": "(renewal|420|strategic)"
      },
      {
        "label": "Length between 80 and 200 words",
        "len": [
          80,
          200
        ]
      }
    ],
    "rubric": [
      "Could the lead act on it without asking you a question first?",
      "Is the ask specific: who, what, by when?",
      "Does it avoid blaming another team?",
      "Does it separate facts from your guesses?"
    ],
    "model": "Subject: Escalation: ticket 88213, 140 developers unable to merge since 16:00 UTC yesterday\n\nHi [Lead],\n\n[Customer]'s CI jobs have been stuck in pending on their self-managed runners since yesterday 16:00 UTC. Their 140 developers cannot merge. Ticket 88213 is at priority 2.\n\nWhat I checked: the runners show online, and the job tags match the runner tags. So the obvious causes are ruled out.\n\nAsk: can a runner specialist join a call with the customer today, by 15:00 UTC? I will set it up and take notes.\n\nContext: the account renews in 6 weeks at $420,000 a year.\n\nI will post updates in the ticket every 2 hours until it is resolved.\n\nThanks,\n[Name]",
    "src": "https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/",
    "from": [
      "solutions-prep:w03"
    ]
  },
  {
    "id": "sol-w04",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [],
    "title": "Tell a prospect about a product gap",
    "scenario": "Write an email to a prospect's lead engineer. Aim for 90 to 170 words.\n\nIn yesterday's demo you promised to check whether your data science platform can run their existing R models on a GPU cluster they manage. Product confirmed today: R code recipes run, but there is no GPU support for R in their setup. Python models can use GPUs. The engineer said only 2 of their 30 models are in R.",
    "checks": [
      {
        "label": "Answers the question in the first two sentences",
        "re": "(not|no) .{0,40}(GPU|gpu)"
      },
      {
        "label": "States what does work",
        "re": "(Python|R code|run)"
      },
      {
        "label": "Puts the gap in proportion with their own numbers",
        "re": "(2 of (your )?30|two of (your )?30|28)"
      },
      {
        "label": "Offers an option or a next step",
        "re": "(option|could|suggest|propose|call|next step)"
      },
      {
        "label": "No overpromising",
        "not": "(roadmap|soon|next release|coming|will be added)"
      },
      {
        "label": "Length between 70 and 190 words",
        "len": [
          70,
          190
        ]
      }
    ],
    "rubric": [
      "Is the bad news clear and early, not buried?",
      "Does it avoid hinting at a roadmap date you do not have?",
      "Does it give them a way to decide whether the gap matters?",
      "Would you trust this sender more after reading it?"
    ],
    "model": "Hi [Name],\n\nI promised to check on GPU support for your R models. The answer is no: R code recipes run on the platform, but in your setup they cannot use your GPU cluster. Python models can.\n\nYou mentioned that 2 of your 30 models are in R. Two options to consider:\n1. Run those 2 R models on CPU and measure whether the run time is acceptable. I can help you test one this week.\n2. Keep them where they run today and move the 28 Python models first.\n\nI would rather tell you this now than have you find it in the evaluation. If GPU support for R is a hard requirement, tell me, and we can decide together whether to continue.\n\nWould a 20-minute call on Friday work to choose?\n\nBest,\n[Name]",
    "basis": "original",
    "from": [
      "solutions-prep:w04"
    ]
  },
  {
    "id": "dcc-w01",
    "type": "write",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-interview dcc-mrp",
    "title": "Email a supplier about a late shipment",
    "scenario": "Write an email to the account manager of your switchgear supplier. Aim for 100 to 180 words.\n\nFacts: PO 7730, 4 switchgear line-ups. Contract ship date was week 40. Their message today says factory testing found a defect and shipment moves to week 46. Your commissioning starts week 44. The contract has liquidated damages for late delivery. You need a recovery plan.",
    "checks": [
      {
        "label": "Names the order and the dates (PO, week 40, week 46)",
        "re": "(7730|purchase order|\\bPO\\b)"
      },
      {
        "label": "States the effect on your project (commissioning week 44)",
        "re": "(commission|week 44|schedule|critical)"
      },
      {
        "label": "Asks for specific things (root cause, recovery plan, options)",
        "re": "(root cause|recovery|plan|options|partial|expedit)"
      },
      {
        "label": "Sets a date or time for their answer",
        "re": "(by (monday|tuesday|wednesday|thursday|friday|end of|\\d)|within \\d+|no later than|EOD|close of business)"
      },
      {
        "label": "Mentions the contract terms calmly, without threatening",
        "re": "(contract|liquidated damages|terms)"
      },
      {
        "label": "No blaming or hostile wording",
        "not": "(unacceptable|incompetent|ridiculous|your fault|you people|always late)"
      },
      {
        "label": "Length between 80 and 200 words",
        "len": [
          80,
          200
        ]
      }
    ],
    "rubric": [
      "Would the account manager know exactly what to send back, and by when?",
      "Does it ask for options (partial shipment, expedited freight, extra shifts) rather than only a new date?",
      "Does it keep the relationship workable while being clear that the contract applies?",
      "Is there one clear next step, such as a call?"
    ],
    "model": "Subject: PO 7730 switchgear, shipment moved to week 46: recovery plan needed\n\nHello Dana,\n\nThank you for telling us early about the test failure on PO 7730. The move from week 40 to week 46 affects our schedule: commissioning of this hall starts in week 44, so the new date puts our customer move-in at risk.\n\nBy Thursday at 12:00, please send:\n1. The root cause and the fix, and your confidence in week 46.\n2. Recovery options with dates, for example shipping the line-ups that passed testing first, added factory shifts, or expedited freight, and what each would cost.\n3. Updated milestone dates for retest and shipment.\n\nWe will also need to review the delivery terms of the contract, including liquidated damages, once the plan is clear. My priority is recovering the date.\n\nCan we talk on Thursday at 14:00?\n\nRegards,\n[Your name]\n[Title]",
    "src": "https://www.acquisition.gov/far/11.501",
    "from": [
      "datacenter-ops-prep:w01"
    ]
  },
  {
    "id": "dcc-w02",
    "type": "write",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-capacity",
    "title": "Tell the general manager about a capacity shortfall",
    "scenario": "Write a short message to the site general manager. Aim for 80 to 150 words. The GM is not an engineer.\n\nFacts: Hall 2 cooling is 93% committed and grows about 1 point a month, so it is full in about 7 months. 280 kW of power in Hall 2 cannot be sold until cooling is added. Engineering quotes 9 months to add two CRAH units, at about $1.1 million. You recommend approval this month.",
    "checks": [
      {
        "label": "Starts with the point or the request",
        "re": "^(\\s*subject:[^\\n]*\\n+)?(\\s*(hi|hello|dear)[^\\n]*\\n+)?\\s*(I recommend|Recommendation|Decision needed|Please approve|We need|Hall 2 will)"
      },
      {
        "label": "Gives the date it runs out (about 7 months)",
        "re": "(7 months|seven months|month 7)"
      },
      {
        "label": "Explains the stranded power in plain words",
        "re": "(280 kW|cannot be sold|can't be sold|stranded|unusable)"
      },
      {
        "label": "Gives the cost and lead time of the fix",
        "re": "(\\$1\\.1|1\\.1 million|9 months|nine months)"
      },
      {
        "label": "States the decision needed and by when",
        "re": "(approv|decid|sign off|this month|by \\w+day)"
      },
      {
        "label": "Avoids unexplained jargon",
        "not": "(CRAH(?! )|ASHRAE|delta T|dew point)"
      },
      {
        "label": "Length between 60 and 170 words",
        "len": [
          60,
          170
        ]
      }
    ],
    "rubric": [
      "Could the GM decide from this message alone?",
      "Is the gap between 7 months and 9 months explained as the reason to act now?",
      "Is any technical term explained in a few words?",
      "Does it say what happens if the decision waits?"
    ],
    "model": "Subject: Hall 2 cooling: approval needed this month\n\nI recommend we approve about $1.1 million this month to add cooling to Hall 2.\n\nHall 2 is 93% full on cooling and grows about 1 point a month, so it runs out in about 7 months. Adding two cooling units takes 9 months, so we are already 2 months short. Until we add them, 280 kW of power we have already built cannot be sold, because there is no cooling for it.\n\nIf we approve this month, the gap is about 2 months, which sales can cover by placing new customers in Hall 3. Each month of delay adds a month in which Hall 2 cannot take new load.\n\nI can walk you through the numbers in 15 minutes this week.\n\n[Your name]",
    "src": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
    "from": [
      "datacenter-ops-prep:w02"
    ]
  },
  {
    "id": "dcc-w03",
    "type": "write",
    "roles": [
      "dc-capacity"
    ],
    "topics": [],
    "asks": "dcc-proc",
    "title": "Recommend a supplier to your manager",
    "scenario": "Write a recommendation to your manager on the transformer bids in the item \"Choose a supplier from a weighted scorecard\". Aim for 90 to 160 words. Your manager will forward it to the project director.",
    "checks": [
      {
        "label": "Leads with the recommendation",
        "re": "^(\\s*subject:[^\\n]*\\n+)?(\\s*(hi|hello|dear)[^\\n]*\\n+)?\\s*(I recommend|Recommendation|Award)"
      },
      {
        "label": "Gives the scores or the main numbers",
        "re": "(4\\.0|3\\.7|3\\.5|56 weeks|72 weeks|48 weeks)"
      },
      {
        "label": "Ties the choice to the need date",
        "re": "(week 60|60 weeks|need date|float|on time)"
      },
      {
        "label": "Says why the cheapest bid lost",
        "re": "(cheap|lowest cost|lower cost|X)"
      },
      {
        "label": "Names a next step or a risk to manage",
        "re": "(next step|negotiat|liquidated|milestone|risk)"
      },
      {
        "label": "Length between 70 and 180 words",
        "len": [
          70,
          180
        ]
      }
    ],
    "rubric": [
      "Would the project director understand the choice without the scorecard?",
      "Does it show the weights were set before the bids?",
      "Does it name the main risk of the chosen bid and how to manage it?"
    ],
    "model": "Subject: Transformer award: recommend Bid Y\n\nI recommend awarding the 24 transformers to Bid Y.\n\nY scored 4.0 on the weights we agreed before opening bids (cost 40%, lead time 30%, quality 20%, risk 10%), against 3.7 for X and 3.5 for Z. Y quotes 56 weeks, which meets our week 60 need with 4 weeks of float, and it builds in two plants, which lowers supply risk.\n\nX is the cheapest over 10 years but quotes 72 weeks, 12 weeks past our need date. Z is fastest at 48 weeks but is new to the US market and scored lowest on quality and risk.\n\nNext steps: negotiate liquidated damages tied to the 56 week date and a milestone schedule (drawings, factory test, ship), and keep Z as the fallback if Y slips at the drawing stage.\n\n[Your name]",
    "src": "https://www.acquisition.gov/far/15.304",
    "from": [
      "datacenter-ops-prep:w03"
    ]
  },
  {
    "id": "dct-w01",
    "type": "write",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "title": "Hand over a half-finished drive swap",
    "scenario": "Your 12-hour shift ends in 15 minutes. Write the handover note for the incoming technician. Aim for 80 to 180 words.\n\nFacts: Ticket 48213: replace failed drive, rack 14, U22, bay 6, serial ending 9M4T, RAID 6 array. You installed the new drive at 18:20 (serial ending 3H8P). Rebuild is at 61% at 18:45 and the controller estimates 2 more hours. The old drive is tagged and locked in the RMA cage. Ticket 48230: server rack 9 U5 has no link on port 2; you cleaned the fiber and Rx is still -40 dBm; the network team is checking the switch side; no reply yet. The hot aisle door at row C sticks.",
    "checks": [
      {
        "label": "Names each ticket number",
        "re": "48213[\\s\\S]*48230|48230[\\s\\S]*48213"
      },
      {
        "label": "Gives the exact location (rack and U) for the work",
        "re": "(rack 14|U22)"
      },
      {
        "label": "States the rebuild progress and that it is still running",
        "re": "(61|rebuild)"
      },
      {
        "label": "Says what must not be done while the rebuild runs (no reboot or pull)",
        "re": "(do not|don't|no) (reboot|pull|remove|power)"
      },
      {
        "label": "States the next step and who is waiting on whom",
        "re": "(network team|waiting|follow up|check back|next)"
      },
      {
        "label": "Mentions the old drive custody",
        "re": "(RMA|cage|custody|locked)"
      },
      {
        "label": "Mentions the hazard or facility issue",
        "re": "(door|row C|hazard)"
      },
      {
        "label": "Length between 60 and 200 words",
        "len": [
          60,
          200
        ]
      }
    ],
    "rubric": [
      "Could the incoming technician act without calling you?",
      "Is every location and serial exact?",
      "Is the state of half-done work clear (what is running, what must not be touched)?",
      "Did you plan to go over it face to face and let them ask questions, as HSE recommends?"
    ],
    "model": "Handover 19:00, row C\n\n1. Ticket 48213, rack 14 U22, bay 6 (RAID 6). New drive installed 18:20, serial ending 3H8P. Old drive serial ending 9M4T is tagged and locked in the RMA cage. Rebuild 61% at 18:45, about 2 hours left. Do not reboot the server or pull any drive until the rebuild reaches 100%. Then check the array is optimal, update the ticket with both serials, and close it.\n\n2. Ticket 48230, rack 9 U5, port 2, no link. Fiber cleaned at the server end; Rx still -40 dBm, so no light arrives. Waiting on the network team to check the switch side. Next: follow up with them at 20:00; if they find nothing, test with a known good patch cord.\n\nFacility: hot aisle door at row C sticks. Facilities not told yet; please report it.\n\nI will walk you through both at the rack before I leave.",
    "src": "https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm",
    "from": [
      "technician-prep:w01"
    ]
  },
  {
    "id": "dct-w02",
    "type": "write",
    "roles": [
      "dc-tech"
    ],
    "topics": [],
    "asks": "it-tickets",
    "title": "Close a ticket with a clear work log",
    "scenario": "Write the closing work log entry for this ticket. Aim for 50 to 130 words.\n\nFacts: Ticket 51077: host reports uncorrectable memory errors on DIMM B2, rack 3 U31. The owner drained the host at 09:10. You shut it down, replaced the DIMM B2 (old serial ending 44KD, new serial ending 7AA1), powered on at 09:42, POST passed, and the event log shows no new memory errors after 15 minutes under the owner's test. The host was returned to the owner at 10:05.",
    "checks": [
      {
        "label": "Names the location and slot",
        "re": "(rack 3|U31)[\\s\\S]*B2|B2[\\s\\S]*(rack 3|U31)"
      },
      {
        "label": "Gives the old and new serial numbers",
        "re": "44KD[\\s\\S]*7AA1|7AA1[\\s\\S]*44KD"
      },
      {
        "label": "Gives times for key steps",
        "re": "\\d{1,2}:\\d{2}"
      },
      {
        "label": "States how the fix was verified",
        "re": "(POST|no new|verified|test)"
      },
      {
        "label": "States the handback to the owner",
        "re": "(returned|handed back|handback|owner)"
      },
      {
        "label": "Length between 40 and 150 words",
        "len": [
          40,
          150
        ]
      }
    ],
    "rubric": [
      "Could an auditor rebuild what happened from the log alone?",
      "Are the evidence and the verification separate from the action?",
      "Is the failed part traceable for return?"
    ],
    "model": "Ticket 51077, rack 3 U31, DIMM B2.\n\nSymptom: uncorrectable memory errors on B2 in the BMC log.\n09:10 host drained by owner. Shut down, all cords removed.\nReplaced DIMM B2: old serial ending 44KD, new serial ending 7AA1. ESD strap used.\n09:42 powered on. POST passed, all memory detected.\nVerified: no new memory errors in the event log after 15 minutes of the owner's test.\n10:05 host returned to owner.\nOld DIMM tagged with the ticket number and placed in the RMA cage.\n\nStatus: resolved.",
    "src": "https://lecbyo.files.cmp.optimizely.com/download/cefedfb2b8a511ef809306d06d323538",
    "from": [
      "technician-prep:w02"
    ]
  },
  {
    "id": "sup-w05",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "Rewrite a colleague's reply",
    "scenario": "A colleague wants to send this. Rewrite it in 60 to 130 words. The facts: the certificate on the customer's load balancer expired last night. ACM couldn't renew it, because the CNAME record that proves the ownership was deleted. ACM doesn't renew a certificate that has expired. The customer has to request a new one, put the record back, and choose the new certificate on the load balancer.",
    "exhibit": "Hi, as already explained in the documentation, you have to keep the validation CNAME in place. You removed it, so obviously the ACM cert couldn't renew and TLS handshakes fail now. Please fix it on your side and close this case. Regards",
    "checks": [
      {
        "label": "Says what visitors see now",
        "re": "(visitor|user|customer|browser)[\\s\\S]*(warning|error|can't|cannot|not (open|reach|load))|(warning|error)[\\s\\S]*(visitor|user|browser)"
      },
      {
        "label": "Names the cause without blame",
        "re": "(record|CNAME)"
      },
      {
        "label": "Asks for a new certificate and the record",
        "re": "(new certificate|request)[\\s\\S]*(record|CNAME)|(record|CNAME)[\\s\\S]*(new certificate|request)"
      },
      {
        "label": "Doesn't forget the load balancer",
        "re": "(choose|select|attach|set|change|switch|pick)[\\s\\S]{0,80}(load balancer|listener)|(load balancer|listener)[\\s\\S]{0,80}(choose|select|new)"
      },
      {
        "label": "Says what happens next or how long it takes",
        "re": "(minutes?|hours?|then|after that|as soon as|once)"
      },
      {
        "label": "Offers help",
        "re": "(I'll|I will|I can|let me know|happy to|call|check)"
      },
      {
        "label": "No blame and no \"obviously\"",
        "not": "(obviously|as already explained|you removed|your fault|you should have|close this case)"
      },
      {
        "label": "Length between 50 and 150 words",
        "len": [
          50,
          150
        ]
      }
    ],
    "rubric": [
      "Does the first sentence say what is wrong right now?",
      "Can someone who doesn't know ACM follow the steps?",
      "Is the old reply's lesson still in it, as a tip for next time?"
    ],
    "model": "Hello,\n\nvisitors to your shop see a certificate warning since last night. The certificate on your load balancer has expired. AWS tried to renew it, but the DNS record that proves you own the name was missing.\n\nThis gets the shop back:\n1. Request a new certificate in ACM for the same name, and choose DNS validation.\n2. Add the CNAME record that ACM shows you to your DNS zone.\n3. When the status is \"Issued\", choose the new certificate on the load balancer's HTTPS listener.\n\nStep 2 decides how long it takes. Often it's a few minutes.\n\nI'll check the status at 11:00 and write to you either way. Please leave the record in place afterwards. ACM then renews the certificate by itself next time.",
    "basis": "original",
    "from": [
      "support-reports:sup-w05"
    ]
  },
  {
    "id": "sup-w06",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "Explain a cache to a shop owner",
    "scenario": "A shop owner without technical knowledge asks: \"I changed the price an hour ago. I see the new one, and my customers still see the old one. How can that be?\" The page is stored in a CDN for up to 24 hours. Explain it in 50 to 110 words, and say what happens next.",
    "checks": [
      {
        "label": "Explains the copy in everyday words",
        "re": "(copy|copies|photo|print|snapshot)"
      },
      {
        "label": "Says why the owner sees the new price",
        "re": "you (see|are|get|look)|your (own|browser|computer)|signed in|logged in"
      },
      {
        "label": "Says what you do now",
        "re": "(clear|delete|remove|refresh|empty|throw)[\\s\\S]{0,60}(cop|cache|it|them)|I('ll| will| have|'ve)"
      },
      {
        "label": "Gives a time",
        "re": "\\b(\\d+|a few|ten|five|one) ?(minutes?|hours?)|right away|now"
      },
      {
        "label": "No jargon",
        "not": "\\b(TTL|invalidat\\w*|edge location|origin|Cache-Control|CDN node|purge)\\b"
      },
      {
        "label": "Length between 40 and 120 words",
        "len": [
          40,
          120
        ]
      }
    ],
    "rubric": [
      "Would your grandparents understand it?",
      "Did you answer the hidden worry: which price is valid for an order?",
      "Did you say how to avoid it next time?"
    ],
    "model": "To keep your shop fast, copies of its pages are stored in many cities, a bit like printed catalogs in local branches. You changed the original, but some branches still hand out the old print. You see the new price because you are signed in as the owner and always get the original.\n\nI'm removing the old copies now. In about five minutes, new visitors should see the new price. For others, reloading the page helps. I'm also checking which price today's orders used, and I'll tell you within the hour.\n\nNext time, press \"Clear stored pages\" after a price change. I can also make this automatic.",
    "basis": "original",
    "from": [
      "support-reports:sup-w06"
    ]
  },
  {
    "id": "sup-w07",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "A public answer in the forum",
    "scenario": "Write a public forum reply of 70 to 150 words. The post says: \"Since yesterday your API gives me 429 on everything. Did you change something? This is unacceptable, my users are angry!\" You know: nothing was changed, the limit is 100 calls per minute for each key, and the documentation has a page about limits. You can't see from the post what their app does. Internal rule: promise nothing in public, and don't hint at future features.",
    "checks": [
      {
        "label": "Says what 429 means, in one sentence",
        "re": "429[\\s\\S]*(too many|limit|more than|100)|(too many|limit)[\\s\\S]*429"
      },
      {
        "label": "Says that nothing was changed",
        "re": "(no change|not changed|haven't changed|didn't change|have not changed|nothing (was |has )?(been )?changed|hasn't changed|has not changed|is the same)"
      },
      {
        "label": "Gives a way to check it",
        "re": "(count|check|look|log|header|Retry-After)"
      },
      {
        "label": "Points to the documentation",
        "re": "(docs?|documentation|page|guide|link)"
      },
      {
        "label": "Moves private details out of the forum",
        "re": "(don't post|do not post|not here|private|support case|open a (case|ticket)|case with)"
      },
      {
        "label": "Promises nothing",
        "not": "(we('ll| will) (fix|look into|raise|increase)|coming soon|on our roadmap|we plan)"
      },
      {
        "label": "Length between 60 and 170 words",
        "len": [
          60,
          170
        ]
      }
    ],
    "rubric": [
      "Does it help the next person who finds this post?",
      "Is it friendly without giving in on a fact?",
      "Did you avoid guessing what their app does?"
    ],
    "model": "Hi, and sorry that your users are affected.\n\nA 429 means that more than 100 calls arrived within one minute with the same key. We haven't changed this limit or anything around it this week, so the first question is what sends more calls than before.\n\nTwo checks usually find it:\n- Count your calls per minute since yesterday, for each part of your app. A new release, a second copy of a job, or a retry without a pause are common reasons.\n- If the answer has a `Retry-After` header, it says how long to wait. An app that repeats at once stays at the limit.\n\nThe page about limits in our docs shows an example with waiting times. If the numbers don't explain it, please open a support case with the time of one failed call. Don't post your key here.",
    "basis": "original",
    "from": [
      "support-reports:sup-w07"
    ]
  },
  {
    "id": "sup-w08",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "customers"
    ],
    "title": "Hand a case over to the engineering team",
    "scenario": "Write a note of 80 to 170 words for the engineering team. Facts: customer Northwind, production. Since 14:06 UTC about 1% of `POST /checkout` calls end in a 504 after 30 seconds. Request ID for example: 0f5b745a. The app's log says \"timeout after 30s calling payments.internal\". The last release was three days ago. A test call from the app server to payments.internal takes 40 ms, but 1 of 50 hangs. The customer can live with it until 18:00, when a sale begins.",
    "checks": [
      {
        "label": "Begins with the effect on the customer",
        "re": "^[\\s\\S]{0,260}(checkout|payment|order)"
      },
      {
        "label": "Since when, in UTC",
        "re": "14:06"
      },
      {
        "label": "One example with its ID",
        "re": "0f5b745a"
      },
      {
        "label": "What you tested, with the result",
        "re": "(1 of 50|one of 50|1 in 50|2 ?%|50 (test )?calls)"
      },
      {
        "label": "What is ruled out",
        "re": "(release|deploy)"
      },
      {
        "label": "The deadline",
        "re": "18:00"
      },
      {
        "label": "A clear question or request",
        "re": "(please|can you|could you|we need|need you|\\?)"
      },
      {
        "label": "Length between 70 and 190 words",
        "len": [
          70,
          190
        ]
      }
    ],
    "rubric": [
      "Can an engineer start without asking you anything?",
      "Did you keep facts and guesses apart?",
      "Is the deadline near the top?"
    ],
    "model": "Northwind (production): about 1% of checkouts fail. Deadline: 18:00 UTC, a sale begins.\n\nWhat happens: since 14:06 UTC, about 1 in 100 `POST /checkout` calls ends in a 504 after exactly 30 seconds. Example: request 0f5b745a.\n\nWhat I know:\n- The app logs \"timeout after 30s calling payments.internal\" for each of them.\n- Test calls from the app server to payments.internal: 49 of 50 take about 40 ms, 1 of 50 hangs.\n- No release on our side for three days.\n\nMy guess, not proven: a small share of the connections to payments.internal is accepted and never answered, for example by one stuck worker.\n\nPlease check: do the hanging calls all end at the same server or worker? If so, can you take it out of service before 18:00?\n\nI'm keeping the customer informed every hour, next at 16:00 UTC, and I can repeat the test at any time.",
    "basis": "original",
    "from": [
      "support-reports:sup-w08"
    ]
  },
  {
    "id": "sup-db-w1",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "They want a bigger server, but it is a lock",
    "scenario": "Write the reply to this message. Aim for 80 to 160 words. You found out: a reporting tool has had an open transaction on the `orders` table since 09:20, a schema change waits for it, and 140 requests wait behind the change. The CPU is at 3%.\n\n\"Our shop hangs again. This is the third time this month. Your database is clearly too small for us. Please move us to the biggest size right now.\"",
    "checks": [
      {
        "label": "Takes the problem seriously",
        "re": "(sorry|apolog|understand|third time|I know|frustrat|thank you for|thanks for)"
      },
      {
        "label": "Says that the server is not too small, with a number",
        "re": "(3 ?%|CPU|not busy|almost idle|is idle|plenty of (room|capacity))"
      },
      {
        "label": "Explains that requests wait, in plain words",
        "re": "(wait|waiting|queue|line|behind)"
      },
      {
        "label": "Names the report or the open transaction as the start",
        "re": "(report|transaction|09:20|9:20)"
      },
      {
        "label": "Says what happens now, and who decides",
        "re": "(I will|I.ll|can I|may I|shall I|(want|like) me to|your (ok|okay|approval|go-ahead)|if you agree|please confirm)"
      },
      {
        "label": "Says how it will not come back",
        "re": "(limit|timeout|prevent|next time|so that it|in future|in the future|happen(s|ing)? again)"
      },
      {
        "label": "No blame",
        "not": "((is|was|.s) your fault|you should have|as I said|you failed)"
      },
      {
        "label": "Length between 60 and 180 words",
        "len": [
          60,
          180
        ]
      }
    ],
    "rubric": [
      "Would a shop owner without database knowledge understand the reason?",
      "Is there one clear question or decision for the customer?",
      "Did you say why the bigger size would not help, without sounding like a lecture?",
      "Did you promise only what you can do?"
    ],
    "model": "Hello,\n\nI'm sorry that this has happened for the third time. I looked at it right now, and the size of the server isn't the reason: it's using only 3% of its CPU.\n\nYour requests are waiting in a line. At 09:20, your reporting tool started to read the orders table and never finished properly. A change to that table is waiting for it, and all your customers' requests are waiting behind that change. A bigger server would have the same line.\n\nI can stop the waiting change now. The shop would be back within seconds, and the change can run again tonight. May I do that?\n\nAfterwards, I'd like to set two limits with you, so that neither a forgotten report nor a change can hold up the shop again.\n\nI'm here until this is solved, and I'll write again in 10 minutes at the latest.\n\nRegards,\n[Your name]",
    "basis": "original",
    "from": [
      "support-db:sup-db-w1"
    ]
  },
  {
    "id": "sup-db-w2",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "Some of the data is not coming back",
    "scenario": "Write to the customer after a restore. Aim for 80 to 160 words. Facts: the `payments` table was dropped at 10:07. You restored it to 10:07, and 48,211 payments are back and match the count from last night plus today's log. Payments between 10:07 and 10:52 were never saved. The payment provider has its own list of them. A cleanup script with full rights dropped the table. The `orders` table was not touched.",
    "checks": [
      {
        "label": "Says clearly that some payments are missing",
        "re": "(missing|not in|never saved|(were|was)(n.t| not) saved|not included|lost|gone|do(n.t| not) have|could(n.t| not) be (saved|recovered|restored))"
      },
      {
        "label": "Gives the time range",
        "re": "10[:.]07[\\s\\S]*10[:.]52"
      },
      {
        "label": "Says what is back, with a number",
        "re": "48[, ]?211"
      },
      {
        "label": "Gives a way to get the missing ones",
        "re": "(payment provider|provider)"
      },
      {
        "label": "Gives a next step with a time",
        "re": "(by \\d|within|today|tomorrow|at \\d|in \\d+ (minutes|hours))"
      },
      {
        "label": "Says how to prevent it",
        "re": "(prevent|so that|permission|rights|own user|can(not|.t) drop|no longer|only .{1,40}(may|can) |again)"
      },
      {
        "label": "Does not hide it behind soft words",
        "not": "(minor inconsistenc|small discrepanc|some records may|might possibly)"
      },
      {
        "label": "Length between 60 and 180 words",
        "len": [
          60,
          180
        ]
      }
    ],
    "rubric": [
      "Is the bad news in the first half of the message?",
      "Could the customer tell their boss exactly what is missing after reading it once?",
      "Do you say what you checked, and not only \"all good\"?",
      "Is the next step yours, and does it have a time?"
    ],
    "model": "Hello,\n\nYour payments table is back, but not completely. Here is what we have and what is missing.\n\nBack: 48,211 payments, everything up to 10:07 this morning. I compared the count with last night's backup and today's log, and it matches.\n\nMissing: all payments between 10:07 and 10:52. The table didn't exist in that time, so they were never saved here. Your payment provider has them. If you send me their export for today, I'll load it and compare every payment with your orders. That takes about an hour once I have the file.\n\nYour orders were not affected.\n\nThe script that did this ran with full rights. I suggest giving it its own user that can't drop tables. I'll send you the exact commands by 3 PM today.\n\nPlease call me if anything here is unclear.\n\nRegards,\n[Your name]",
    "basis": "original",
    "from": [
      "support-db:sup-db-w2"
    ]
  },
  {
    "id": "sup-db-w3",
    "type": "write",
    "roles": [
      "support"
    ],
    "topics": [
      "databases"
    ],
    "topic": "databases",
    "title": "Learn it, then explain it",
    "scenario": "A colleague teaches you something new, and you have to use it right away. Read it once, then answer the customer in 80 to 160 words. Do not use the words \"transaction mode\".\n\nThe colleague: \"Our connection pooler works in transaction mode. An app gets a database connection only until its transaction ends, and the next transaction may get a different one. So if the app runs SET once after connecting, that setting can be missing later, or another app can end up with it. Set it for the database user with ALTER ROLE ... SET, or inside each transaction with SET LOCAL.\"\n\nThe customer: \"Since we use your pooler, some of our reports stop after 30 seconds, but only sometimes. We set the limit to 10 minutes right after connecting. Without the pooler it always works. Is the pooler broken?\"",
    "checks": [
      {
        "label": "Answers the question: it is not broken",
        "re": "(not broken|isn.t broken|is not a (bug|fault)|isn.t a (bug|fault)|works (as|the way|correctly|fine)|working (as|correctly|fine)|by design|nothing is wrong|nothing wrong)"
      },
      {
        "label": "Explains that the connection changes",
        "re": "(different|another|new|other|same) (database )?connection|shares?|sharing|lends?|borrow|gives? .{0,30}(back|to someone)"
      },
      {
        "label": "Explains why it happens only sometimes",
        "re": "(sometimes|by chance|happens? to|depends|when (you|it|the report) (get|gets|does|doesn.t))"
      },
      {
        "label": "Gives a fix",
        "re": "(SET LOCAL|ALTER ROLE|(for|with|to|on) (the|your|that|this) .{0,20}(user|login|account|role)|(inside|in|at the start of) (each|every|the) (transaction|report))"
      },
      {
        "label": "Offers a next step",
        "re": "(let me know|I can|I.ll|I will|would you like|shall I|please (run|try|test|send|tell))"
      },
      {
        "label": "Leaves out the jargon",
        "not": "(transaction mode|session state|session-level)"
      },
      {
        "label": "Length between 60 and 180 words",
        "len": [
          60,
          180
        ]
      }
    ],
    "rubric": [
      "Could someone who has never heard of a pooler follow it?",
      "Did you explain \"only sometimes\"? That is the part that worries the customer.",
      "Is there one fix, and not a list of everything you just learned?",
      "Did you say how they can see that it worked?"
    ],
    "model": "Hello,\n\nThe pooler isn't broken, but it works differently from a direct connection, and I understand why that's confusing.\n\nWithout the pooler, your report keeps one database connection the whole time. The pooler lends it a connection only for one piece of work, and then gives that connection to someone else. Next time, the report may get another one. Your 10-minute limit stays on the connection where you set it. So the report has the right limit when it happens to get that one, and the normal 30 seconds when it doesn't.\n\nThe fix is small: set the limit for the database user of the report, so that every new connection starts with it. Connections that are already open keep the old limit, so I'll renew those afterwards. Which user does the report log in with?\n\nOnce that's done, please run the report five times through the pooler. None of the runs should stop at 30 seconds.\n\nKind regards",
    "basis": "original",
    "from": [
      "support-db:sup-db-w3"
    ]
  }
]);
