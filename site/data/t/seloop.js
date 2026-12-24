// Term cards, primary topic Solutions and forward deployed interviews: the rounds. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "payback-period",
    "term": "Payback period",
    "full": "",
    "topic": "seloop",
    "match": [
      "payback period",
      "paid back",
      "pays for itself"
    ],
    "short": "The time until the savings have covered what was spent at the start.",
    "more": "Divide the one-time cost by what is left each month. What is left is the saving minus the monthly price. Always give a second result, for the case that the tool helps only half as much.",
    "ex": "\"The setup is $4,000. You save $1,500 a month and pay us $500. So $1,000 is left, and the setup is paid back in four months.\"",
    "vs": "Break-even is an amount: how much you must sell until you stop losing money. The payback period is a time.",
    "test": "Do it on paper in one minute: setup, divided by the monthly saving minus the monthly price.",
    "see": [
      "break-even",
      "account-executive"
    ],
    "topics": [
      "seloop",
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:payback-period"
    ]
  },
  {
    "id": "account-executive",
    "term": "Account executive",
    "full": "AE",
    "topic": "seloop",
    "match": [
      "account executive",
      "account executives",
      "AE",
      "AEs"
    ],
    "short": "The salesperson who owns the deal, the price and the relationship with the customer.",
    "more": "The account executive opens the deal, agrees on dates and money, and gets the signature. The solutions engineer owns the technical side. Pre-sales managers in a survey published in 2023 rated work in account teams about as highly as demos, above all other parts of the job.",
    "ex": "\"I bring the right people to the call. You show that it works. I ask for the signature.\"",
    "vs": "A solutions engineer proves that the product fits. The account executive closes the deal.",
    "test": "Have one story about a colleague whose goal was different from yours, and say something good about them.",
    "see": [
      "solutions-engineer",
      "sales-quota",
      "sales-pipeline"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:account-executive"
    ]
  },
  {
    "id": "solutions-engineer",
    "term": "Solutions engineer",
    "full": "SE, also sales engineer or pre-sales engineer",
    "topic": "seloop",
    "match": [
      "solutions engineer",
      "solutions engineers",
      "sales engineer",
      "sales engineers",
      "pre-sales engineer"
    ],
    "short": "The technical person in a sale. They find out what the customer needs, and show that the product can do it.",
    "more": "The daily work is discovery calls, demos, pilots, technical questions and security forms, for several deals at the same time. Some companies call the same job solutions architect or solutions consultant.",
    "ex": "Monday: two first calls. Tuesday: a demo for a bank. Wednesday: a pilot that has stopped, because a password is missing.",
    "vs": "A forward deployed engineer works with one customer or a few, mostly after the sale, and writes the code that runs there.",
    "test": "Say what the job is in one sentence that a relative would understand.",
    "see": [
      "account-executive",
      "forward-deployed-engineer",
      "discovery-call"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:solutions-engineer"
    ]
  },
  {
    "id": "forward-deployed-engineer",
    "term": "Forward deployed engineer",
    "full": "FDE",
    "topic": "seloop",
    "match": [
      "forward deployed engineer",
      "forward deployed engineers",
      "forward deployed engineering",
      "FDE",
      "FDEs"
    ],
    "short": "An engineer who works inside one customer's team and systems, and builds what makes the product useful there.",
    "more": "Palantir made the title known, and many AI companies use it now. The interviews often add two rounds that few solutions architects report: a vague problem to break down, and practical code. Ask anyway. Databricks prints a coding round for solutions jobs too. Some employers use the title for other work: Vultr's posting of December 22, 2026 is a 24/7 shift job that troubleshoots customers' infrastructure faults.",
    "ex": "Four weeks at an insurance company: understand how claims are sorted, connect two systems, and get a first version into daily use.",
    "vs": "A solutions engineer proves that something would work. A forward deployed engineer makes it work.",
    "test": "Have one project ready where you went from a vague request to something that people used.",
    "see": [
      "deployment-strategist",
      "decomposition",
      "take-home"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:forward-deployed-engineer"
    ]
  },
  {
    "id": "deployment-strategist",
    "term": "Deployment strategist",
    "full": "",
    "topic": "seloop",
    "match": [
      "deployment strategist",
      "deployment strategists"
    ],
    "short": "The partner of the forward deployed engineer. They own the problem, the people and the plan at the customer.",
    "more": "The job needs technical understanding, but usually less code. Interviews lean on open cases, data questions, and how you deal with people.",
    "ex": "They find out which of twelve wishes matters, get the data owner to agree, and tell the customer's boss what comes next.",
    "vs": "The engineer builds the solution. The strategist makes sure that it is the right one, and that it gets used.",
    "test": "Practice open cases, and end each one with a clear recommendation.",
    "see": [
      "forward-deployed-engineer",
      "decomposition"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:deployment-strategist"
    ]
  },
  {
    "id": "recruiter-screen",
    "term": "Recruiter screen",
    "full": "",
    "topic": "seloop",
    "match": [
      "recruiter screen",
      "recruiter call",
      "recruiter screens"
    ],
    "short": "The first call, mostly about 30 minutes. It checks your reason, your basics, the place and the pay.",
    "more": "It is short, but people fail it: they can't say what the company does, or they talk for five minutes. It is also your best chance to ask about the next rounds.",
    "ex": "\"What will the next interview look like: code, a design, or a talk about the product?\"",
    "vs": "The hiring manager interview goes deeper into your work. The recruiter screen checks if it makes sense to go on.",
    "test": "Say your 90 second story, and leave with the list of rounds.",
    "see": [
      "on-target-earnings",
      "mock-demo"
    ],
    "topics": [
      "seloop",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "se-fde:recruiter-screen"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "mock-discovery",
    "term": "Mock discovery call",
    "full": "role-play",
    "topic": "seloop",
    "match": [
      "mock discovery",
      "mock discovery call",
      "discovery role-play",
      "role-play",
      "role-plays"
    ],
    "short": "A practice call in the interview. An interviewer plays a customer, and you have to find out what they need.",
    "more": "The interviewer often holds back a few facts, such as a date or a second person who decides. They note what you found, and also how you asked.",
    "ex": "\"You have 20 minutes. I run 14 bakeries, and we throw away a lot of bread.\"",
    "vs": "In a mock demo you show something. Here you mostly listen.",
    "test": "Ask about the last time it happened, about the cost, and about who else decides. Then say it all back.",
    "see": [
      "discovery-call",
      "mock-demo",
      "open-ended-question"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:mock-discovery"
    ]
  },
  {
    "id": "mock-demo",
    "term": "Mock demo",
    "full": "",
    "topic": "seloop",
    "match": [
      "mock demo",
      "mock demos",
      "demo round"
    ],
    "short": "A product demo to interviewers who play the customer. In a survey of 103 pre-sales managers, published in 2023, about 81% used one.",
    "more": "You get a brief, or you choose a product yourself. Common lengths are 15 to 30 minutes. They interrupt on purpose, so plan less than the time that you have. Their questions can count for more than your talk.",
    "ex": "Three roles in the room: a user, an engineer and a manager. Each of them asks a different kind of question.",
    "vs": "A real demo has to win a customer. A mock demo has to show how you think, listen and recover.",
    "test": "Show the result first, stop after each part, and have a backup for every live step.",
    "see": [
      "demo",
      "mock-discovery",
      "coachability"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:mock-demo"
    ]
  },
  {
    "id": "take-home",
    "term": "Take-home project",
    "full": "",
    "topic": "seloop",
    "match": [
      "take-home",
      "take-homes",
      "take-home project",
      "take-home projects"
    ],
    "short": "A small task that you do in your own time and then explain in a call.",
    "more": "Published ones take from about 90 minutes to four hours. OpenAI gives about a week to hand it in, says a prep guide. The call afterwards matters most: why you built it like this, what you left out, and what breaks first.",
    "ex": "\"Connect our API to this messy file, and tell us in half a page what you would do next.\"",
    "vs": "In live coding they watch you work. In a take-home they see only the result and your reasons.",
    "test": "Start with something that runs, and keep a quarter of the time for the write-up.",
    "see": [
      "live-coding",
      "edge-case"
    ],
    "topics": [
      "seloop",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "se-fde:take-home"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "bar-raiser",
    "term": "Bar raiser",
    "full": "",
    "topic": "seloop",
    "match": [
      "bar raiser",
      "bar raisers"
    ],
    "short": "At Amazon, a trained interviewer from another team who joins the final round and looks at the long term, not at the open job.",
    "more": "They don't work in the team that is hiring, so its hurry does not count for them. Their questions are often the behavioral ones, and they go deep into one story.",
    "ex": "Five interviews in one day, and one of the five people is from a different part of the company.",
    "vs": "The hiring manager wants somebody for this team. The bar raiser asks if you would make the whole company better.",
    "test": "Expect three or four follow-ups on one story. Know your own numbers.",
    "see": [
      "star",
      "panel-interview"
    ],
    "topics": [
      "seloop",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "from": [
      "se-fde:bar-raiser"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "back-channel-reference",
    "term": "Back-channel reference",
    "full": "",
    "topic": "seloop",
    "match": [
      "back-channel",
      "back-channel reference",
      "back-channel references"
    ],
    "short": "Someone at the company asks a person they know about you, without telling you.",
    "more": "In a survey of 103 pre-sales managers, published in 2023, about 67% did this, and 60% took formal references. You can't stop it. But you can part well, and keep your story the same everywhere.",
    "ex": "Your interviewer once worked with your old colleague, and sends them a short message.",
    "vs": "You choose the people for a formal reference. A back-channel reference happens without you.",
    "test": "Tell the same true story in your resume, in the interview and to your references.",
    "see": [
      "recruiter-screen"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:back-channel-reference"
    ]
  },
  {
    "id": "on-target-earnings",
    "term": "On-target earnings",
    "full": "OTE",
    "topic": "seloop",
    "match": [
      "on-target earnings",
      "OTE"
    ],
    "short": "Base pay plus the variable part that you get if the target is met in full.",
    "more": "For pre-sales jobs, common splits are 70/30, 75/25 and 80/20. Ask what the variable part depends on, and how the team did against its targets this year and last.",
    "ex": "$160,000 at 75/25 means $120,000 base and $40,000 variable.",
    "vs": "Base pay is safe. The rest depends on a target that you may not control alone.",
    "test": "When they ask about pay, first find out if they mean base or on-target earnings.",
    "see": [
      "sales-quota",
      "recruiter-screen"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:on-target-earnings"
    ]
  },
  {
    "id": "sales-quota",
    "term": "Quota",
    "full": "sales target",
    "topic": "seloop",
    "local": true,
    "match": [
      "quota",
      "quotas",
      "sales target",
      "sales targets"
    ],
    "short": "The amount that a salesperson or a team has to sell in a quarter or a year.",
    "more": "Solutions engineers often share the number of the team they support. It explains why the last two weeks of a quarter are so busy.",
    "ex": "An account executive has a quota of $1,000,000 a year, and has sold $700,000 by October.",
    "vs": "The pipeline is what might still be sold. The quota is what has to be sold.",
    "test": "Ask: \"Does my variable pay depend on my own accounts, or on the whole team?\"",
    "see": [
      "sales-pipeline",
      "on-target-earnings",
      "account-executive"
    ],
    "topics": [
      "seloop",
      "salesops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:sales-quota"
    ]
  },
  {
    "id": "sales-pipeline",
    "term": "Sales pipeline",
    "full": "",
    "topic": "seloop",
    "local": true,
    "match": [
      "sales pipeline",
      "sales pipelines"
    ],
    "short": "All the open deals of a salesperson, with their size, stage and expected date.",
    "more": "Teams look at it every week. Your part is to say honestly how the technical side of each deal stands.",
    "ex": "Twelve open deals: five first calls, four demos, two pilots, and one at the lawyers.",
    "vs": "A data pipeline moves data. This one is a list of deals.",
    "test": "Know the word, and be ready to say which deal you would work on first, and why.",
    "see": [
      "sales-stage",
      "sales-quota"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:sales-pipeline"
    ]
  },
  {
    "id": "sales-stage",
    "term": "Sales stage",
    "full": "",
    "topic": "seloop",
    "local": true,
    "match": [
      "sales stage",
      "sales stages",
      "deal stage"
    ],
    "short": "How far a deal has come: for example first call, demo, pilot, proposal, signed.",
    "more": "Each company has its own names. A deal moves on when the customer has done something, such as sharing data, and not when you have sent something.",
    "ex": "\"It's in the pilot stage. The next step is their security review, on the 12th.\"",
    "vs": "A stage says where a deal is. The forecast says if it will be won, and when.",
    "test": "Ask at the start: \"What has to be true before a deal moves to the next stage here?\"",
    "see": [
      "sales-pipeline",
      "discovery-call"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:sales-stage"
    ]
  },
  {
    "id": "coachability",
    "term": "Coachability",
    "full": "",
    "topic": "seloop",
    "match": [
      "coachability",
      "coachable"
    ],
    "short": "How well you take advice, and how fast it shows in your work.",
    "more": "Some interviewers give you feedback in the middle, and let you try again. They want to see a change, not hear a thank you. One published scorecard for pre-sales hiring calls it the best sign of later success.",
    "ex": "\"Your opening was long.\" The second time, you start with the result.",
    "vs": "Being polite about feedback is easy. Using it five minutes later is coachability.",
    "test": "Have one true story about hard feedback, and what you did differently the week after.",
    "see": [
      "mock-demo"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:coachability"
    ]
  },
  {
    "id": "partner-solutions-architect",
    "term": "Partner solutions architect",
    "full": "",
    "topic": "seloop",
    "match": [
      "partner solutions architect",
      "partner solutions architects",
      "partner architect",
      "partner architects"
    ],
    "short": "A technical advisor who works with partner companies, such as consulting firms and software makers that build on the product, more than with buyers.",
    "more": "You help the partner's engineers build on the product, and help the partner sell what it builds to its own customers. At AWS a partner development manager owns the business side, such as the partner's growth and joint selling. At Shopify the architect also manages the partner and does some project management.",
    "ex": "A consulting firm wants to offer moves to your database. You review its first design, run a workshop for its engineers, and join its first call with a customer.",
    "vs": "A solutions engineer helps one buyer decide. A partner solutions architect helps a partner build and sell, for many buyers.",
    "test": "Say in one sentence who your customer is in this job: the partner's engineers and sellers, not the buyer.",
    "see": [
      "solutions-engineer",
      "solutions-architect"
    ],
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:partner-solutions-architect"
    ]
  }
]);
