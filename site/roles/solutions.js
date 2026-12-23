// Role profile: Solutions, customer success and forward deployed engineer. Carried over from solutions-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "solutions",
  "order": 4,
  "blurb": "Customer-facing technical roles: solutions engineer, solutions architect, forward deployed engineer, customer success and implementation. Includes an interview guide with every round.",
  "name": "Solutions, customer success and forward deployed engineer",
  "short": "Solutions engineer",
  "testWord": "interview",
  "title": "Solutions and success engineering prep",
  "lead": "Practice for solutions engineer, sales engineer, solutions architect, forward deployed engineer, customer success engineer, technical account manager and implementation interviews. All questions and scenarios here are original. None is an employer's interview question.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "tierNotes": {
    "more": "About 12 hours 10 minutes",
    "less": "Only the step for the interview that comes next"
  },
  "quizTitle": "Quiz",
  "quizLead": "Knowledge questions for solutions engineer, customer success engineer, and forward deployed engineer interviews. Every question is original and written from the page linked beside its answer: an employer handbook, vendor documentation, or a standard. None is an employer's interview question.",
  "topics": [
    {
      "id": "seloop",
      "name": "The interview, round by round",
      "tier": "more",
      "minutes": 45,
      "guide": "sol-loop",
      "interview": "se"
    },
    {
      "id": "discovery",
      "name": "Discovery and qualification",
      "tier": "more",
      "minutes": 30,
      "guide": "sol-disc"
    },
    {
      "id": "demo",
      "name": "Demos, proof of value, and objections",
      "tier": "more",
      "minutes": 30,
      "guide": "sol-demo"
    },
    {
      "id": "decomp",
      "name": "Vague problems, broken down",
      "tier": "more",
      "minutes": 60,
      "guide": "sol-decomp",
      "interview": "se"
    },
    {
      "id": "livecoding",
      "name": "Practical code with someone watching",
      "tier": "more",
      "minutes": 60,
      "guide": "sol-code",
      "interview": "se"
    },
    {
      "id": "cs",
      "name": "Customer success and onboarding",
      "tier": "more",
      "minutes": 35,
      "guide": "sol-cs"
    },
    {
      "id": "api",
      "name": "APIs and integrations",
      "tier": "more",
      "minutes": 35,
      "guide": "sol-api"
    },
    {
      "id": "design",
      "name": "Solution design",
      "tier": "more",
      "minutes": 140,
      "guide": "sol-design",
      "interview": "design"
    },
    {
      "id": "evals",
      "name": "Testing AI assistants",
      "tier": "less",
      "minutes": 45,
      "guide": "sol-evals",
      "interview": "se"
    },
    {
      "id": "sql",
      "name": "SQL and scripting",
      "tier": "less",
      "minutes": 20,
      "guide": "sol-sql"
    },
    {
      "id": "obs",
      "name": "Logs and observability",
      "tier": "less",
      "minutes": 35,
      "guide": "sol-obs"
    },
    {
      "id": "devsecops",
      "name": "DevSecOps and CI/CD",
      "tier": "less",
      "minutes": 35,
      "guide": "sol-devsecops"
    },
    {
      "id": "dsml",
      "name": "Data science platform",
      "tier": "less",
      "minutes": 30,
      "guide": "sol-dsml"
    },
    {
      "id": "products",
      "name": "Other employers' products",
      "tier": "less",
      "minutes": 20,
      "guide": "sol-products"
    }
  ],
  "related": [
    "networking",
    "linux",
    "databases",
    "aws-core",
    "python",
    "llm",
    "cloud",
    "customers",
    "scripts"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list. The order is by importance, not by day. The More important steps come up in most of these interviews. The Less important ones are for one kind of job or one employer. For each topic: skim its terms (about 5 minutes), take its quiz and tap any underlined word you do not remember, then read the guide only for what you missed. In the newer topics, each question has its own tag. Times assume about a minute per question.",
  "plan": [
    {
      "key": "loop",
      "tier": "more",
      "minutes": 45,
      "name": "The interview, round by round",
      "why": "Start here. The interview guide shows each round, what it looks for, how people fail it and how to prepare. It rests on 826 job postings, 76 candidate reports, and the printed interview steps of 54 jobs. Read the quick review and the first ten topics, then take the quiz.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=se"
        ],
        [
          "Rounds in short",
          "guide.html#sol-loop"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=seloop&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=seloop&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=seloop&brief=1"
        ]
      ],
      "topics": [
        "seloop"
      ]
    },
    {
      "key": "aloud",
      "tier": "more",
      "minutes": 75,
      "name": "Stories, objections and role-plays, out loud",
      "why": "These rounds are spoken, so reading is not enough. Fill the blanks in the nine stories with your own work first. Then answer the objections with a timer. In the role-plays, say your next line before you open it.",
      "links": [
        [
          "Nine stories",
          "interview.html?guide=se#p-story"
        ],
        [
          "Objections",
          "interview.html?guide=se#p-push"
        ],
        [
          "Role-plays",
          "interview.html?guide=se#g-disc-cases"
        ],
        [
          "Practice questions",
          "interview.html?guide=se#practice"
        ]
      ]
    },
    {
      "key": "disc",
      "tier": "more",
      "minutes": 30,
      "name": "Discovery and qualification",
      "why": "Every pre-sales loop and most customer success loops include a mock call or a case where you must ask before you show. GitLab's sales handbook documents the methods its teams use.",
      "links": [
        [
          "Terms",
          "terms.html?topic=discovery&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=discovery&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-disc"
        ]
      ],
      "topics": [
        "discovery"
      ]
    },
    {
      "key": "demo",
      "tier": "more",
      "minutes": 30,
      "name": "Demos, proof of value, and objections",
      "why": "GitLab's Customer Success Engineer panel is a 60-minute live demonstration prepared from the recruiter's guidance. Sumo Logic's posting names demos and proof of value evaluations as the core of the job.",
      "links": [
        [
          "Terms",
          "terms.html?topic=demo&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=demo&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-demo"
        ]
      ],
      "topics": [
        "demo"
      ]
    },
    {
      "key": "decomp",
      "tier": "more",
      "minutes": 60,
      "name": "A vague problem, from one sentence to a first version",
      "why": "This round is typical for forward deployed jobs. 14 of the 25 jobs that print their steps have a case, and it is in at least 11 of 45 candidate reports. A person with a Databricks offer called it the most important one. Read the method, then do the ten short problems out loud and one full case. The radio archive is a good one for a solutions engineer job, because it has a date and a budget.",
      "links": [
        [
          "Guide",
          "guide.html#sol-decomp"
        ],
        [
          "Ten problems",
          "interview.html?guide=se#p-vague"
        ],
        [
          "Full cases",
          "scenarios.html?types=design&topic=decomp"
        ],
        [
          "Quiz",
          "quiz.html?topics=decomp&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=decomp&brief=1"
        ]
      ],
      "topics": [
        "decomp"
      ],
      "types": [
        "design"
      ],
      "scenTopic": "decomp"
    },
    {
      "key": "code",
      "tier": "more",
      "minutes": 60,
      "name": "Practical code with someone watching",
      "why": "For forward deployed jobs: at least 14 of 45 reports have live code or debugging. Most of it is practical, such as messy files, a service to call, or a fault in somebody else's code. For a solutions engineer job, ask the recruiter first if there is a coding round. Do the five tasks in the guide without help, and talk while you type.",
      "links": [
        [
          "Guide",
          "guide.html#sol-code"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=livecoding&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=livecoding&count=all&start=1"
        ],
        [
          "Find the fault",
          "scenarios.html?types=debug&topic=livecoding"
        ],
        [
          "Small programs",
          "scenarios.html?types=script&topic=livecoding"
        ],
        [
          "Terms",
          "terms.html?topic=livecoding&brief=1"
        ]
      ],
      "topics": [
        "livecoding"
      ],
      "types": [
        "debug",
        "script"
      ],
      "scenTopic": "livecoding"
    },
    {
      "key": "cs",
      "tier": "more",
      "minutes": 35,
      "name": "Customer success and onboarding",
      "why": "Post-sale roles are measured on adoption, health, renewal, and go-live. GitLab lists net ARR as a CSE performance indicator, and Outreach measures its onboarding engineers on go-live, sign-off, and adoption.",
      "links": [
        [
          "Terms",
          "terms.html?topic=cs&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=cs&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-cs"
        ]
      ],
      "topics": [
        "cs"
      ]
    },
    {
      "key": "api",
      "tier": "more",
      "minutes": 35,
      "name": "APIs and integrations",
      "why": "Every product here is sold or supported through integrations: CRM sync, checkout APIs, ERP sync, SSO. Your engineering background makes this the fastest topic to secure.",
      "links": [
        [
          "Terms",
          "terms.html?topic=api&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=api&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-api"
        ]
      ],
      "topics": [
        "api"
      ]
    },
    {
      "key": "design",
      "tier": "more",
      "minutes": 140,
      "name": "Solution design: how to answer, and the parts",
      "why": "The light system design round: 42 of the 99 candidate reports we read have one, and 61% of the job postings ask for architecture or solution design. Read the quick review and How to answer first. Then switch on Only More important and read level 1 and 2 of the topics. With only 35 minutes, read the quick review and the first lines and the spoken answer of each important topic. For an implementation job, start with the Integrations group.",
      "links": [
        [
          "Interview guide",
          "interview.html?guide=design"
        ],
        [
          "In short",
          "guide.html#sol-design"
        ],
        [
          "Quiz, More important",
          "quiz.html?topics=design&imp=more&count=all&start=1"
        ],
        [
          "Quiz, all",
          "quiz.html?topics=design&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=design&brief=1"
        ]
      ],
      "topics": [
        "design"
      ]
    },
    {
      "key": "designaloud",
      "tier": "more",
      "minutes": 80,
      "name": "Design prompts, out loud and with a timer",
      "why": "This round is spoken, and there is little time. Take 20 minutes for each prompt: ask, follow one record, draw, break it, choose. Then compare with the checklist. Do one prompt from each of the first four groups: Start from the problem, Connect systems, AI systems, and Cloud. Answer the follow-ups in under a minute each.",
      "links": [
        [
          "23 prompts",
          "interview.html?guide=design#scenarios"
        ],
        [
          "Follow-up questions",
          "interview.html?guide=design#patterns"
        ],
        [
          "Timed prompts and faults",
          "scenarios.html?types=design,debug&topic=design"
        ]
      ],
      "types": [
        "design",
        "debug"
      ],
      "scenTopic": "design"
    },
    {
      "key": "sim",
      "tier": "more",
      "minutes": 40,
      "name": "Scenarios: judgment, planning, and ordering",
      "why": "Mock calls, demo plans, escalations, going live, and priorities. These are the live exercises the research found, in a form you can practice alone.",
      "links": [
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
      "key": "beh",
      "tier": "more",
      "minutes": 60,
      "name": "Values and your stories",
      "why": "GitLab interviewers rate values alignment on a scorecard and expect STAR answers. Every employer here publishes values. Read section 5, do part 1 of the drill, then draft 5 or 6 stories.",
      "links": [
        [
          "Read",
          "guide.html#sol-values"
        ],
        [
          "Drill",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "write",
      "tier": "more",
      "minutes": 40,
      "name": "Written replies",
      "why": "GitLab's CSE process has a written questionnaire before any interview with the team, and every role here writes to customers daily.",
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
      "key": "puzzle",
      "tier": "less",
      "minutes": 240,
      "name": "If the coding round is a puzzle",
      "why": "4 of the 14 forward deployed reports with code describe a classic algorithm problem: OpenAI (easy), Cresta (medium), Palantir and Scale AI (hard). Do this step when the recruiter says \"algorithms\", or can't tell you. First the table of eight patterns, then the harder small programs, 25 minutes for each.",
      "links": [
        [
          "Eight patterns",
          "interview.html?guide=se#t-algo"
        ],
        [
          "Small programs",
          "scenarios.html?types=script&topic=livecoding"
        ]
      ]
    },
    {
      "key": "evals",
      "tier": "less",
      "minutes": 45,
      "name": "AI companies: show that an assistant works",
      "why": "Companies that sell AI ask how you know that it works. Evals or model evaluation are named in 23% of forward deployed postings and in 11% of solutions engineer ones. For a job at such a company, do this step with the important ones.",
      "links": [
        [
          "Guide",
          "guide.html#sol-evals"
        ],
        [
          "Quiz",
          "quiz.html?topics=evals&count=all&start=1"
        ],
        [
          "Terms",
          "terms.html?topic=evals&brief=1"
        ]
      ],
      "topics": [
        "evals"
      ]
    },
    {
      "key": "obs",
      "tier": "less",
      "minutes": 35,
      "name": "Sumo Logic: logs, security, and observability",
      "why": "The PreSales Solutions Engineer posting supports the MSSP team and requires hands-on SIEM and log management knowledge. It prefers OpenTelemetry and other collectors.",
      "links": [
        [
          "Terms",
          "terms.html?topic=obs&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=obs&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-obs"
        ]
      ],
      "topics": [
        "obs"
      ]
    },
    {
      "key": "dso",
      "tier": "less",
      "minutes": 35,
      "name": "GitLab: DevSecOps and CI/CD",
      "why": "The CSE job page names the SCM, CI, CD, DevSecOps, and Agile Planning use cases. Plan your panel demo around one of them.",
      "links": [
        [
          "Terms",
          "terms.html?topic=devsecops&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=devsecops&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-devsecops"
        ]
      ],
      "topics": [
        "devsecops"
      ]
    },
    {
      "key": "dsml",
      "tier": "less",
      "minutes": 30,
      "name": "Dataiku: the data science platform",
      "why": "Your ML and data background covers the concepts. Learn Dataiku's own words for them: Flow, recipes, scenarios, nodes.",
      "links": [
        [
          "Terms",
          "terms.html?topic=dsml&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=dsml&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-dsml"
        ]
      ],
      "topics": [
        "dsml"
      ]
    },
    {
      "key": "sql",
      "tier": "less",
      "minutes": 20,
      "name": "SQL and scripting",
      "why": "Only some of these roles test it, and you use it daily. Do the quiz once to catch the traps that show in front of a customer.",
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
          "guide.html#sol-sql"
        ]
      ],
      "topics": [
        "sql"
      ]
    },
    {
      "key": "prod",
      "tier": "less",
      "minutes": 20,
      "name": "Outreach, Affirm, Ramp and NetSuite, Rescale, Schneider Electric",
      "why": "Product basics for the other five roles. Read only the part for your next interview.",
      "links": [
        [
          "Terms",
          "terms.html?topic=products&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=products&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#sol-products"
        ]
      ],
      "topics": [
        "products"
      ]
    },
    {
      "key": "redo",
      "tier": "less",
      "minutes": 15,
      "name": "The day before an interview: redo your misses",
      "why": "Do this a few hours after your other quizzes. A short self-test in the evening and a full night of sleep help what you relearned stay.",
      "links": [
        [
          "Missed questions",
          "quiz.html?topics=seloop,discovery,demo,decomp,livecoding,cs,api,design,evals,sql,obs,devsecops,dsml,products&mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "topics": [
        "seloop",
        "discovery",
        "demo",
        "decomp",
        "livecoding",
        "cs",
        "api",
        "design",
        "evals",
        "sql",
        "obs",
        "devsecops",
        "dsml",
        "products"
      ],
      "missed": true
    }
  ],
  "skip": [
    "<b>What you can leave out.</b> The interview guide has <a href=\"interview.html?guide=se#t-leaveout\">a short list with the reasons</a>, such as hard algorithm puzzles and sales methods letter by letter.",
    "<b>Read more</b> links in the study guide. Open one only when a quiz answer surprises you.",
    "<b>Product trials.</b> A free trial of the product you will demo helps for a demo round, but only once you know what the round asks for.",
    "<b>The background</b> at the bottom of this page: what each employer's process looks like and where the facts come from."
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<div class=\"card\">\n    <label class=\"check\"><input type=\"checkbox\"> <span>Reread the posting and write down the three things it asks for most. Have one story ready for each.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a demo round: confirm the length, the audience, and what the recruiter's brief asks you to show. Rehearse once out loud with a timer.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Prepare a fallback for every live step: screenshots or a short recording.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a mock discovery call: open with an agenda, ask before you show, quantify the impact, end with a dated next step.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a vague problem: say it back, choose one person and one number, draw today's steps, and have a first version on the board by half time.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>For a coding round: ask two questions, write one tiny example, say the plan in two sentences, and only then type.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Know the rule on AI tools for this round. It can differ from the last one.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Camera on, a quiet room, and a stable connection. GitLab expects interviews after the recruiter screen on camera.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Do any written assessment or take-home yourself, without AI tools unless the employer says they are allowed.</span></label>\n    <label class=\"check\"><input type=\"checkbox\"> <span>Bring two questions about how the team measures success in the role.</span></label>\n  </div>",
  "background": "<p>Newer research (December 2026), with 76 candidate reports and the printed steps of 54 jobs, is in the <a href=\"interview.html?guide=se\">interview guide</a>. How it was counted is in <code>research/31-solutions-and-forward-deployed-interviews-2026-12-22.md</code>. The design round has its own count, with 99 candidate reports and 16 exercises: <code>research/33-design-rounds-second-pass-2026-12-22.md</code>.</p>\n\n  <p class=\"muted\">What each employer's hiring looks like, and where the facts come from. The full research is in <code>research/12-solutions-engineer-hiring.md</code>.</p>\n\n  <div class=\"card\" id=\"process\">\n    <h3 style=\"margin-top:0\">What each employer publishes about its process</h3>\n    <div class=\"tw\"><table>\n      <tr><th>Employer and role</th><th>What is known</th><th>Source</th></tr>\n      <tr><td><b>GitLab</b>, Customer Success Engineer</td><td>Recruiter screen (30 min), written questionnaire, hiring manager (30 min), peer (30 min), panel with a live demonstration (60 min), executive (30 min), references. Scorecards rate Strong Yes, Yes, No, Strong No. STAR answers expected</td><td><span class=\"tag src-amazon\">Employer page</span></td></tr>\n      <tr><td><b>Sumo Logic</b>, PreSales Solutions Engineer</td><td>Posting: demos, proof of value evaluations, MSSP team, SIEM and log management required, base $114,000 to $133,000. No stages published</td><td><span class=\"tag src-amazon\">Posting</span></td></tr>\n      <tr><td><b>Outreach</b>, Forward Deployed Engineer, Onboarding Services</td><td>Posting: post-sale onboarding of AI agents, measured on go-live, budget, utilization, sign-off, adoption. Base $90,000 to $110,000. No stages published</td><td><span class=\"tag src-amazon\">Posting</span></td></tr>\n      <tr><td><b>Affirm</b>, Client Success Support Specialist II</td><td>Five values on the careers page. Humans make all hiring decisions. No stages published</td><td><span class=\"tag src-amazon\">Employer page</span></td></tr>\n      <tr><td><b>Rescale</b>, Customer Success Engineer</td><td>Human resume review, recruiter call, 45-minute hiring manager interview, team interviews that may include an assessment, offer. Base $110,000 to $150,000</td><td><span class=\"tag src-amazon\">Employer page</span></td></tr>\n      <tr><td><b>Schneider Electric</b>, EOEM Strategic Account Specialist</td><td>Interviews with recruiters, hiring managers, and team members, with extra assessments for some roles. Prepare 4 or 5 project examples. A 2025 Schneider blog describes two manager rounds for a US services role</td><td><span class=\"tag src-amazon\">Employer page</span></td></tr>\n      <tr><td><b>Dataiku</b>, Sales Engineer (East)</td><td>Posting: base $128,000 to $160,000 plus commission. No stages published. Reports describe recruiter, hiring manager, a role-play demo to a two-person panel, then a leadership round</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td><b>Ramp</b>, Technical Consultant, NetSuite</td><td>No stages published. Reports for other Ramp customer roles describe a prepared case presentation to a mock client, such as a kickoff deck</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n      <tr><td><b>Outreach</b> (reports)</td><td>Reports describe an HR call, a 30-minute hiring manager call, then a panel demo or mock presentation, sometimes of a product you choose</td><td><span class=\"tag src-advice\">Candidate reports</span></td></tr>\n    </table></div>\n    <p class=\"small muted\">Candidate reports are used only for the shape of a process, never for its questions, and are labeled as reports in the research note.</p>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">Why this order</h3>\n    <ul>\n      <li><b>Discovery, demo, and customer success first.</b> They are in every role here, and they are the skills furthest from your data engineering work.</li>\n      <li><b>APIs next.</b> Every product connects to something. Your background makes it a quick win.</li>\n      <li><b>Values and stories before employer products.</b> Every loop has a behavioral part, and good stories take longer to prepare than product facts.</li>\n      <li><b>Test yourself, do not reread.</b> The quiz and scenarios use the method in <code>research/04-preparation-method.md</code>: practice testing, explained feedback, and a second try after a gap.</li>\n    </ul>\n  </div>\n\n  <div class=\"card\">\n    <h3 style=\"margin-top:0\">How to get feedback</h3>\n    <ul>\n      <li><b>In the page.</b> Every quiz answer shows why, and why each other option is wrong. Every scenario choice shows a reason. The story builder checks structure.</li>\n      <li><b>From Claude.</b> Each page has a \"Copy for Claude\" button for practice feedback. Do every real interview and assessment yourself.</li>\n      <li><b>Progress</b> is saved in this browser only. Nothing is sent anywhere.</li>\n    </ul>\n  </div>",
  "footer": "Unofficial practice. Not affiliated with any employer or vendor named here, and it contains no employer's interview content. Facts come from public documentation, linked beside each answer.",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Original scenarios for the live exercises these roles use: a mock discovery call, a demo or presentation, a proof of value plan, a design prompt, a vague problem to break down, a fault to find, a written customer reply, and escalation or prioritization judgment. None is an employer's interview exercise.",
  "scenarioTypes": {
    "judge": "Most and least effective response",
    "design": "Design a solution, or break down a vague problem",
    "debug": "Find the fault",
    "mc": "Plan, scope, and read the data",
    "rank": "Put in order",
    "write": "Written reply",
    "script": "Write a small program"
  },
  "scenarioTiers": {
    "judge": "more",
    "design": "more",
    "debug": "more",
    "mc": "more",
    "rank": "more",
    "write": "more",
    "script": "more"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioRules": [
    {
      "t": "Understand before you show. Ask about the business problem, its cost, and who decides before you demo or propose anything.",
      "from": "GitLab Command of the Message",
      "src": "https://handbook.gitlab.com/handbook/sales/command-of-the-message/"
    },
    {
      "t": "Tie every feature you show to a pain the customer named. Skip features nobody asked about.",
      "from": "GitLab Command of the Message",
      "src": "https://handbook.gitlab.com/handbook/sales/command-of-the-message/"
    },
    {
      "t": "Agree on written success criteria, a time box, and owners before a proof of value starts.",
      "from": "Common pre-sales practice; no single employer page states all three",
      "src": ""
    },
    {
      "t": "Measure yourself by what changes for the customer, not by your own activity.",
      "from": "GitLab operating principle: Customer Outcomes",
      "src": "https://handbook.gitlab.com/handbook/company/operating-principles/"
    },
    {
      "t": "Own the problem. Say who is working on it, what happens next, and when the next update comes.",
      "from": "GitLab Ownership Mindset; Affirm \"It's on us\"; Outreach \"Take ownership\"",
      "src": "https://handbook.gitlab.com/handbook/company/operating-principles/"
    },
    {
      "t": "Be honest about gaps and limits. Never promise a feature, a date, or a fix you do not control.",
      "from": "Affirm \"No fine print\"; Outreach \"Trusted advisors\"",
      "src": "https://www.affirm.com/careers"
    }
  ],
  "scenarioHow": "<p>Each choice shows a reason after you submit. The reasons follow six working rules. Each rule names where it comes from:</p>\n<ol><li>Understand before you show. Ask about the business problem, its cost, and who decides before you demo or propose anything. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/sales/command-of-the-message/\" target=\"_blank\" rel=\"noopener\">GitLab Command of the Message</a></li><li>Tie every feature you show to a pain the customer named. Skip features nobody asked about. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/sales/command-of-the-message/\" target=\"_blank\" rel=\"noopener\">GitLab Command of the Message</a></li><li>Agree on written success criteria, a time box, and owners before a proof of value starts. <span class=\"muted small\">Common pre-sales practice; no single employer page states all three</span></li><li>Measure yourself by what changes for the customer, not by your own activity. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/company/operating-principles/\" target=\"_blank\" rel=\"noopener\">GitLab operating principle: Customer Outcomes</a></li><li>Own the problem. Say who is working on it, what happens next, and when the next update comes. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/company/operating-principles/\" target=\"_blank\" rel=\"noopener\">GitLab Ownership Mindset; Affirm \"It's on us\"; Outreach \"Take ownership\"</a></li><li>Be honest about gaps and limits. Never promise a feature, a date, or a fix you do not control. <a class=\"small\" href=\"https://www.affirm.com/careers\" target=\"_blank\" rel=\"noopener\">Affirm \"No fine print\"; Outreach \"Trusted advisors\"</a></li></ol>\n<p class=\"muted small\">No employer in this track publishes how it scores a mock call, a demo, or a written exercise, except where the start page says so. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "hideTierTags": true,
  "old": {
    "dir": "solutions-prep",
    "key": "solutionsPrep.v1",
    "prefix": "sol"
  },
  "modules": [
    "interview"
  ],
  "interviewNote": "Solutions and forward deployed, Solution design",
  "interviewLead": "The rounds one by one, nine stories to fill in, ten vague problems, objections, role-plays and practice questions. The second guide is only about the design round: how to answer, 41 topics, follow-up questions and 23 prompts."
});
