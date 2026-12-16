// Role profile: Cloud support engineer (AWS online assessment). Carried over from aws-support-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "support",
  "order": 1,
  "blurb": "Amazon Support Engineer II, AWS Support Engineering: online assessment practice.",
  "name": "Cloud support engineer (AWS online assessment)",
  "short": "Cloud support",
  "testWord": "test",
  "title": "AWS support assessment practice",
  "lead": "Practice for the online assessment of the Support Engineer II role (AWS Support Engineering). All questions and scenarios here are original. None are Amazon's.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 2 hours 35 minutes",
    "less": "About 2 hours 30 minutes, if you have time"
  },
  "quizTitle": "Technical quiz",
  "quizLead": "Practice for the Technical Competency Test. These are original practice questions written from AWS documentation and standard references. They are not Amazon's questions.",
  "quizName": "Technical quiz",
  "scenarioName": "Work simulation",
  "modules": [
    "workstyles"
  ],
  "topics": [
    {
      "id": "networking",
      "name": "Networking",
      "tier": "more",
      "minutes": 35,
      "guide": "sup-net"
    },
    {
      "id": "linux",
      "name": "Linux",
      "tier": "more",
      "minutes": 30,
      "guide": "sup-linux"
    },
    {
      "id": "bigdata",
      "name": "Big data",
      "tier": "more",
      "minutes": 20,
      "guide": "sup-bd"
    },
    {
      "id": "analytics",
      "name": "Analytics",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-an"
    },
    {
      "id": "aiml",
      "name": "AI and machine learning",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-ml"
    },
    {
      "id": "databases",
      "name": "Databases",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-db"
    },
    {
      "id": "aws-core",
      "name": "AWS core",
      "tier": "less",
      "minutes": 30,
      "guide": "sup-core"
    }
  ],
  "related": [
    "sql",
    "cloud",
    "streaming",
    "llm",
    "obs",
    "api",
    "linuxnet",
    "ops"
  ],
  "planTitle": "Priority list",
  "planIntro": "Work down the list and stop when you run out of time. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide only for what you missed. Times assume about a minute per question.",
  "plan": [
    {
      "key": "net",
      "tier": "more",
      "minutes": 35,
      "name": "Networking",
      "why": "Every AWS Cloud Support Engineer posting lists it first, and candidates report networking questions on the technical test.",
      "links": [
        [
          "Terms",
          "terms.html?topic=networking&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=networking&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-net"
        ]
      ],
      "topics": [
        "networking"
      ]
    },
    {
      "key": "linux",
      "tier": "more",
      "minutes": 30,
      "name": "Linux",
      "why": "Candidates describe the test as \"networking and bash scripts\", and the postings ask for operating system troubleshooting.",
      "links": [
        [
          "Terms",
          "terms.html?topic=linux&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=linux&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-linux"
        ]
      ],
      "topics": [
        "linux"
      ]
    },
    {
      "key": "lp",
      "tier": "more",
      "minutes": 15,
      "name": "Leadership Principles",
      "why": "Amazon builds the work styles survey on them, and the work simulation may ask you to decide by them. Read them once, then think of one real example each for Customer Obsession, Ownership, Dive Deep, Bias for Action, and Earn Trust.",
      "links": [
        [
          "Read",
          "guide.html#sup-lp"
        ]
      ]
    },
    {
      "key": "sim",
      "tier": "more",
      "minutes": 40,
      "name": "Work simulation",
      "why": "A whole scored part of the assessment. Skim the support practice section, then do the choice, diagnosis, and ordering items.",
      "links": [
        [
          "Read",
          "guide.html#sup-sup"
        ],
        [
          "Practice",
          "scenarios.html?types=judge,mc,rank"
        ]
      ],
      "types": [
        "judge",
        "mc",
        "rank"
      ]
    },
    {
      "key": "bd",
      "tier": "more",
      "minutes": 20,
      "name": "Big data: Spark, Hadoop, and Hive",
      "why": "One of your three profiles, and the one with the clearest topic list: Amazon's Big Data posting asks for Spark, Hive, and data lakes, and interviewers asked about the Spark driver and executors, HDFS, YARN, and Hive bucketing. You know Spark from work, so spend the time on Hive, HDFS, and YARN.",
      "links": [
        [
          "Terms",
          "terms.html?topic=bigdata&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=bigdata&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-bd"
        ]
      ],
      "topics": [
        "bigdata"
      ]
    },
    {
      "key": "redo",
      "tier": "more",
      "minutes": 15,
      "name": "Before the test: redo your misses",
      "why": "Do this last, a few hours after your other quizzes. A short self-test in the evening and a full night of sleep help what you relearned stay. Then go through the test-day checklist.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=networking,linux,databases,analytics,aiml,aws-core,bigdata&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "networking",
        "linux",
        "databases",
        "analytics",
        "aiml",
        "aws-core",
        "bigdata"
      ],
      "missed": true
    },
    {
      "key": "an",
      "tier": "less",
      "minutes": 30,
      "name": "Analytics",
      "why": "One of your three profiles. Amazon publishes no topic list for it, so the topics here are a best guess.",
      "links": [
        [
          "Terms",
          "terms.html?topic=analytics&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=analytics&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-an"
        ]
      ],
      "topics": [
        "analytics"
      ]
    },
    {
      "key": "ml",
      "tier": "less",
      "minutes": 30,
      "name": "AI and machine learning",
      "why": "One of your three profiles. Its topics here are also a best guess.",
      "links": [
        [
          "Terms",
          "terms.html?topic=aiml&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=aiml&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-ml"
        ]
      ],
      "topics": [
        "aiml"
      ]
    },
    {
      "key": "db",
      "tier": "less",
      "minutes": 30,
      "name": "Databases",
      "why": "No longer one of your profiles, but a few candidate reports mention SQL or database questions. Amazon's support skills map names SQL, performance, backup, restore, and migration.",
      "links": [
        [
          "Terms",
          "terms.html?topic=databases&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=databases&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-db"
        ]
      ],
      "topics": [
        "databases"
      ]
    },
    {
      "key": "core",
      "tier": "less",
      "minutes": 30,
      "name": "AWS core",
      "why": "VPC, IAM, S3, EC2, and load balancers. Useful background, but the test reports found name networking and Linux, not these.",
      "links": [
        [
          "Terms",
          "terms.html?topic=aws-core&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=aws-core&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sup-core"
        ]
      ],
      "topics": [
        "aws-core"
      ]
    },
    {
      "key": "write",
      "tier": "less",
      "minutes": 20,
      "name": "Written customer replies",
      "why": "Candidates report customer emails and chats in the simulation, but not whether you write the reply or choose it.",
      "links": [
        [
          "Practice",
          "scenarios.html?types=write"
        ]
      ],
      "types": [
        "write"
      ]
    },
    {
      "key": "ws",
      "tier": "less",
      "minutes": 10,
      "name": "Work styles drill",
      "why": "Only to see the format. Amazon asks you to answer as yourself, so there is nothing to memorize.",
      "links": [
        [
          "Practice",
          "workstyles.html"
        ]
      ],
      "workstyles": true
    }
  ],
  "skip": [
    "<b>Videos and reading</b> in the study guide. Open one only when a quiz answer surprises you.",
    "<b>Official AWS practice sets.</b> Certification questions that need a sign-up. No source links them to this test.",
    "<b>The quiz's \"Second pass\" and \"Test\" modes.</b> They pay off over several days. With one day, practice mode and redoing your misses do more.",
    "<b>The background</b> at the bottom of this page: why the list is in this order, and where the facts come from."
  ],
  "checklistTitle": "Test-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reply to the recruiter's 6 questions first, if not done.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Use a laptop on a stable connection, with a quiet 90 minutes free.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Close chat tools and AI tools. The work must be yours alone.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Choose the profiles decided in advance: AI &amp; Machine Learning, Analytics, Big Data.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Technical questions: remove the options that are clearly wrong, answer, and move on.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Work simulation: prefer the response that owns the problem, asks for the missing fact, and gives a next step and a time.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Work styles: answer as you really work, at a steady pace, without changing answers to look perfect.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Pause only between modules, if you need a break.</span></label>\n  </div>",
  "background": "<p class=\"muted\">Why the list is in this order, and where the facts come from.</p>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">What the real assessment contains</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Module</th><th>Length</th><th>What is known</th><th>Source</th></tr>\n      <tr><td>Work Simulation</td><td>About 20 minutes</td><td>Tasks tied to the job: answer a customer question, choose how to resolve an issue, read a chart, find information in several sources</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n      <tr><td>Work Styles Survey</td><td>About 10 minutes</td><td>Built on the Leadership Principles. Pick which of two statements describes you, or rate how well a statement fits</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n      <tr><td>Technical Competency Test</td><td>35 to 45 minutes</td><td>You choose up to 3 role profiles. Candidates report multiple choice questions, with networking and Linux in every profile</td><td><span class=\"tag src-amazon\">Amazon</span> <span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td>Feedback survey</td><td>Optional</td><td>Not scored</td><td><span class=\"tag src-amazon\">Amazon</span></td></tr>\n    </table></div>\n    <ul>\n      <li>The assessment is untimed and takes 60 to 75 minutes. You may pause and resume.</li>\n      <li>Amazon's rule: \"All assessments must be completed solely by the applicant.\" Use no other person and no AI tool during the real assessment.</li>\n      <li>Amazon publishes no question count, scoring method, or pass mark. Candidates report that a fail ends the process.</li>\n      <li>Planned profiles: <b>AI &amp; Machine Learning, Analytics, Big Data</b>. Big Data replaced Databases on 2026-12-15: your resume shows Spark work at two jobs and no database administration. Do not choose \"Support Requiring Government Security Clearance\".</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">Why this order</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Rule</th><th>Evidence</th><th>In the list</th></tr>\n      <tr><td><b>Networking and Linux first.</b></td><td>Every current AWS Cloud Support Engineer posting lists operating system troubleshooting and networking (HTTP, TCP/IP, DNS, routing) first. Candidates describe the technical test as \"networking and bash scripts\" (Blind, 2021). No source describes the questions for each profile</td><td>Steps 1 and 2</td></tr>\n      <tr><td><b>Then the Leadership Principles and the simulation.</b></td><td>Amazon builds the work styles survey on the principles, and says the work simulation may ask you to decide by them. Amazon also says no advance preparation is required, so the list gives them one read and one practice round</td><td>Steps 3 and 4</td></tr>\n      <tr><td><b>Big data before Analytics and AI and ML.</b></td><td>Amazon's Big Data posting asks for Spark, Hive, and data lakes, and interview reports name Spark internals, HDFS, and YARN. The Analytics and AI and ML topics in these pages are a best guess, and your work covers many of their concepts. Databases left your profiles on 2026-12-15, so it moved to the Less important group</td><td>Step 5, then steps 7 and 8</td></tr>\n      <tr><td><b>Test yourself. Do not reread.</b></td><td>A meta-analysis of 118 articles found that practice testing beats rereading by about half a standard deviation (g = 0.51). <a href=\"https://pubmed.ncbi.nlm.nih.gov/25150680/\" target=\"_blank\" rel=\"noopener\">Rowland 2014</a> and Adesope, Trevisan, and Sundararajan 2017 (Review of Educational Research 87(3), DOI 10.3102/0034654316689306)</td><td>Each topic ends in its quiz</td></tr>\n      <tr><td><b>Recall first, then look at the options.</b></td><td>Studies disagree on whether recall practice or multiple-choice practice helps more. Answering from memory and then checking the options is safe under both views. <a href=\"https://pubmed.ncbi.nlm.nih.gov/24059563/\" target=\"_blank\" rel=\"noopener\">Smith and Karpicke 2014</a></td><td>The \"Recall first\" option in the quiz, on by default</td></tr>\n      <tr><td><b>Redo your misses after a gap.</b></td><td>For a test about a week away, the best review gap tested was 1 day, and the gain for multiple-choice recognition is small. A gap of a few hours before a test the next day is an extrapolation, not a tested result. <a href=\"https://pubmed.ncbi.nlm.nih.gov/19076480/\" target=\"_blank\" rel=\"noopener\">Cepeda et al. 2008</a></td><td>Step 6, done last</td></tr>\n      <tr><td><b>Practice the day before, not only right before.</b></td><td>Practice tests taken 1 to 6 days before the final test showed a larger effect than those taken less than 1 day before (g = 0.82 against 0.56, a comparison across studies). Adesope et al. 2017</td><td>Quizzes first. Before the test, only your misses</td></tr>\n      <tr><td><b>Spend most of the time on the technical test.</b></td><td>It is the only module with knowledge you can study. Amazon says the other modules need no advance preparation. The share is a judgment, not a measured result</td><td>About 70% of the list's time</td></tr>\n    </table></div>\n    <p><b>What Amazon says:</b> \"For all other roles, no advance preparation is required to complete the assessment(s). Just be yourself and do your best.\" Amazon publishes no topic list for support engineering roles and no retake rule on its assessments page or its assessment FAQ. <a href=\"https://atoz.amazon/en-us/jobs/hiring-process/assessments\" target=\"_blank\" rel=\"noopener\">Assessments page</a>, <a href=\"https://atoz.amazon/en-us/faq/assessment\" target=\"_blank\" rel=\"noopener\">assessment FAQ</a></p>\n    <p class=\"muted small\">Not verified by the research: studies on how situational judgment tests and work style surveys are scored, and whether coaching changes scores. The advice for those two modules rests on Amazon's own pages and on inference.</p>\n  </div>\n\n  <div class=\"card\" id=\"practice\">\n    <h3 style=\"margin-top:0\">Official free practice material</h3>\n    <p>Each set has 20 questions written by AWS, with feedback and recommended reading on every question. They copy the style of AWS certification exams. No source says they match the hiring test. They need a free AWS Builder ID.</p>\n    <ul>\n      <li><a href=\"https://skillbuilder.aws/learn/2JS5H1Z9KP/official-practice-question-set-aws-certified-data-engineer--associate-deac01--english/VX268Y5VBA\" target=\"_blank\" rel=\"noopener\">Data Engineer Associate practice question set</a> (analytics and databases)</li>\n      <li><a href=\"https://skillbuilder.aws/learn/FCCHUGZKPJ/official-practice-question-set-aws-certified-machine-learning--associate-mlac02--english/6HKC8HDE5C\" target=\"_blank\" rel=\"noopener\">Machine Learning Engineer Associate practice question set</a></li>\n      <li><a href=\"https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX\" target=\"_blank\" rel=\"noopener\">AI Practitioner practice question set</a></li>\n      <li><a href=\"https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG\" target=\"_blank\" rel=\"noopener\">CloudOps Engineer Associate practice question set</a> (operations and troubleshooting)</li>\n      <li><a href=\"https://atoz.amazon/en-us/jobs/hiring-process/assessments\" target=\"_blank\" rel=\"noopener\">Amazon's page about its assessments</a></li>\n      <li><a href=\"https://www.aboutamazon.com/about-us/leadership-principles\" target=\"_blank\" rel=\"noopener\">Amazon's Leadership Principles</a></li>\n    </ul>\n    <h3>Topic maps from AWS</h3>\n    <p>Amazon publishes no syllabus for this test. These AWS certification exam guides are the closest first-party topic lists. No AWS page links them to the hiring test.</p>\n    <ul>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html\" target=\"_blank\" rel=\"noopener\">Data Engineer Associate (DEA-C01) exam guide</a> for Analytics. Its troubleshooting skills are in <a href=\"https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain3.html\" target=\"_blank\" rel=\"noopener\">Domain 3, Data Operations and Support</a>.</li>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html\" target=\"_blank\" rel=\"noopener\">Machine Learning Engineer Associate (MLA-C02) exam guide</a> for AI and Machine Learning. It covers SageMaker AI and Bedrock, including RAG, knowledge bases, guardrails, and agents.</li>\n      <li><a href=\"https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html\" target=\"_blank\" rel=\"noopener\">CloudOps Engineer Associate (SOA-C03) exam guide</a> for operations and database operations. AWS lists Cloud Support Engineer as a candidate role for it.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How to get feedback</h3>\n    <ul>\n      <li><b>In the page.</b> Every quiz answer shows why, a diagram when one fits, and links to the study guide section and the source. Every simulation choice shows a reason. The work styles drill shows a consistency report.</li>\n      <li><b>From Claude.</b> Each page has a \"Copy for Claude\" button. It copies your results, or your written reply with the criteria. Paste it into a Claude session and ask for feedback, more questions on your weak topics, or an explanation of any answer.</li>\n      <li><b>Progress</b> is saved in this browser only, so each device keeps its own. Nothing is sent anywhere.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice written for one candidate on 2026-12-15. It is not affiliated with Amazon or AWS and contains no Amazon assessment content. The technical facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Work simulation practice",
  "scenarioLead": "Original scenarios for a cloud support role. These are not Amazon's questions. Amazon says its work simulation uses tasks such as answering a customer question, choosing how to resolve an issue, reading a chart, and finding information from several sources.",
  "scenarioTypes": {
    "judge": "Most and least effective response",
    "mc": "Diagnosis, charts, and sources",
    "rank": "Put in order",
    "write": "Written reply"
  },
  "scenarioTiers": {
    "judge": "more",
    "mc": "more",
    "rank": "more",
    "write": "less"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioHow": "<p>Each choice shows a reason after you submit. The reasons follow five working rules. Rule 2 and the no-blame part of rule 4 come from the AWS Well-Architected guidance on incidents. The others are common support practice and my reading of the Leadership Principles (Customer Obsession, Ownership, Earn Trust, Dive Deep):</p>\n<ol>\n<li>Own the case. Say who is working on it and when the next update comes.</li>\n<li>Restore service first. Analyze causes after recovery.</li>\n<li>Ask scoped questions: when it started, what changed, which resources, what share of users.</li>\n<li>State facts with evidence. Do not guess, blame, or promise what you cannot control.</li>\n<li>Protect the customer's security. Never use or ask for passwords or secret keys.</li>\n</ol>\n<p class=\"muted small\">Amazon does not publish how it scores the real simulation. It says the simulation may ask you to make decisions based on the Leadership Principles and to show problem-solving, prioritization, and interpersonal abilities. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "hideTierTags": false,
  "old": {
    "dir": "aws-support-prep",
    "key": "awsSupportPrep.v1",
    "prefix": "sup"
  }
});
