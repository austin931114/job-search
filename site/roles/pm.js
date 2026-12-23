// Role profile: Program and project manager. Carried over from pm-prep/ (study plan, tiers, topics, page text).
// Items in data/ carry this id in their roles field. To add a role, add a file like this one and list it in data/files.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "pm",
  "order": 2,
  "blurb": "Program manager, technical program manager (TPM), IT and implementation project manager, project controls engineer, scheduler and capital projects jobs.",
  "name": "Program and project manager",
  "short": "Program manager",
  "testWord": "interview",
  "stages": [
    {
      "name": "Amazon: program manager and technical program manager roles",
      "roles": "For example Technical Infrastructure Program Manager I (data center power utilization).",
      "stages": [
        {
          "name": "Phone screen, 60 minutes",
          "basis": "official",
          "what": "For program managers and TPMs: with a senior leader, and a second screen is possible. For program managers, about half Leadership Principles and half functional; for TPMs, behavioral, situational and technical."
        },
        {
          "name": "Writing assessment",
          "basis": "official",
          "what": "For program managers and TPMs, 2 days before the loop. The recruiter sends it while setting up the loop."
        },
        {
          "name": "Interview loop",
          "basis": "official",
          "what": "Program managers and TPMs: five 55-minute interviews. TPM loops include at least one system design question. Each interviewer asks 2 or 3 Leadership Principle questions."
        },
        {
          "name": "Outcome",
          "basis": "official",
          "what": "Within 5 business days, for program managers and TPMs."
        }
      ],
      "focus": "Behavioral stories mapped to the Leadership Principles, with \"I\" and numbers. The status report written answer. Data center basics for infrastructure roles.",
      "sources": [
        "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager",
        "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager",
        "https://atoz.amazon/en-us/discover/leadership-principles"
      ]
    },
    {
      "name": "Google: Technical Program Manager I and II, Colocation Infrastructure (Reston)",
      "roles": "TPM I: 1 year of program management plus data center or colocation experience (rack, space, power, cooling). TPM II: 2 years; statements of work, drawing sets, vendor proposals and submittals.",
      "stages": [
        {
          "name": "Assessments",
          "basis": "official",
          "what": "Possibly the Google Hiring Assessment (workstyle skills) and a role-related assessment."
        },
        {
          "name": "Recruiter conversations",
          "basis": "official",
          "what": "One or two short calls."
        },
        {
          "name": "Project work, for some roles",
          "basis": "official",
          "what": "For example a case study or a writing sample."
        },
        {
          "name": "Interview panel",
          "basis": "official",
          "what": "Video or in person. Structured, rubric-scored, role-related open-ended questions. No brain teasers, no AI tools."
        },
        {
          "name": "Decision and offer",
          "basis": "official",
          "what": "Google says the whole process takes about 6 to 8 weeks."
        },
        {
          "name": "TPM-specific rounds",
          "basis": "reported",
          "what": "Prep sites describe a recruiter screen, a hiring manager screen and 5 or 6 one-hour interviews. Google has no TPM page."
        }
      ],
      "focus": "Data center and colocation basics first, then scope, schedule and critical path, then vendors. Practice \"Imagine if...\" problems out loud.",
      "sources": [
        "https://www.google.com/about/careers/applications/how-we-hire/",
        "https://www.google.com/about/careers/applications/interview-tips/",
        "https://www.google.com/about/careers/applications/jobs/results/139145311015576262-technical-program-manager-i",
        "https://www.google.com/about/careers/applications/jobs/results/138419014865953478-technical-program-manager-ii"
      ]
    },
    {
      "name": "Verizon: Program Manager, AI Connect Control Tower (R-1104797)",
      "roles": "Vendor management, supply planning and material allocation, Engineering Work Orders and outside-plant network applications, Google Workspace. Ashburn among 5 sites. $78,000 to $150,000.",
      "stages": [
        {
          "name": "Application",
          "basis": "official"
        },
        {
          "name": "Assessments, some roles",
          "basis": "official"
        },
        {
          "name": "Structured interviews",
          "basis": "official",
          "what": "Phone, video or in person. The same questions for every candidate: behavioral, situational and knowledge."
        },
        {
          "name": "Pre-employment checklist and onboarding",
          "basis": "official"
        }
      ],
      "focus": "Vendors and contracts, risk and change control, budget and KPIs. Read up on outside-plant work orders at a basic level.",
      "sources": [
        "https://mycareer.verizon.com/life-at-verizon/how-we-hire/",
        "https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/",
        "https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1"
      ]
    },
    {
      "name": "Eaton: Area Projects Operations Lead (75675)",
      "roles": "Project administration for data center (MTDC and hyperscale) projects: revenue forecasts, SAP purchase records against SOWs, vendor invoices, material risks. Tools: SAP, Procore, CxAlloy. $97,000 to $143,000.",
      "stages": [
        {
          "name": "Published steps",
          "basis": "official",
          "what": "Submit application, application review, phone interview, formal interview, final selection and feedback."
        },
        {
          "name": "Video and in-person interviews",
          "basis": "official",
          "what": "The posting says roles \"may require\" both."
        },
        {
          "name": "STAR behavioral questions",
          "basis": "official",
          "what": "From Eaton's interview tips page."
        }
      ],
      "focus": "Vendors and procurement (SOW, purchase orders, invoices), cost and forecasting, data center power basics.",
      "sources": [
        "https://www.eaton.com/us/en-us/company/careers/hiring-process/interview-tips.html",
        "https://eaton.eightfold.ai/careers/job/687239741004",
        "https://www.eaton.com/us/en-us/company/careers/hiring-process.html"
      ]
    },
    {
      "name": "Micron: Program Manager, Manassas (JR114945)",
      "roles": "New product introduction and tool install and qualification (NPI/TIQ). Phase gates Plan, Learn, Setup, Pilot, Qualify. KPIs: cycle time, readiness, risk. Tools: Microsoft Project, Power BI, JIRA, Tableau, SQL, Python. $105,560 to $139,000.",
      "stages": [
        {
          "name": "Behavioral and technical questions",
          "basis": "official",
          "what": "Micron's university page only: \"Tell me about a time\" questions and role-based technical assessments."
        },
        {
          "name": "On-site interview",
          "basis": "official",
          "what": "Micron's candidate page covers on-site logistics, with no stage list."
        },
        {
          "name": "Experienced-hire stages",
          "basis": "unknown",
          "what": "No Micron page found."
        }
      ],
      "focus": "Can skip unless you apply here; this card comes from an earlier search. Fab basics, KPIs and dashboards (your SQL and Power BI work counts here), scope, schedule and cost control, supplier management.",
      "sources": [
        "https://careers.micron.com/careers/job/44973445",
        "https://www.micron.com/about/careers/university-recruiting",
        "https://www.micron.com/about/company"
      ]
    },
    {
      "name": "GitLab: Professional Services Program Manager",
      "roles": "Multi-workstream customer engagements; hybrid agile and traditional delivery; RACI, WBS, success criteria, escalation paths. KPIs: 70% or more billable utilization for engineers, 100% of quarterly revenue target, forecast within 5%.",
      "stages": [
        {
          "name": "Application",
          "basis": "official"
        },
        {
          "name": "Screening call, 30 to 40 minutes",
          "basis": "official",
          "what": "With a recruiter."
        },
        {
          "name": "Assessment",
          "basis": "official",
          "what": "Only for certain roles. Not known for this one."
        },
        {
          "name": "Technical interview",
          "basis": "official",
          "what": "Only for certain roles."
        },
        {
          "name": "Team interviews",
          "basis": "official",
          "what": "Behavioral, panel or technical."
        },
        {
          "name": "References and TMRG connection",
          "basis": "official",
          "what": "Three references, at least one a past manager."
        },
        {
          "name": "Offer and background screening",
          "basis": "official"
        }
      ],
      "focus": "Can skip unless you apply here; this card comes from an earlier search. Cost and KPIs, agile and hybrid delivery, stakeholders and written status. GitLab works mostly in writing.",
      "sources": [
        "https://handbook.gitlab.com/handbook/hiring/candidate-faq/",
        "https://handbook.gitlab.com/job-families/sales/professional-services-program-manager/",
        "https://handbook.gitlab.com/handbook/company/operating-principles/"
      ]
    },
    {
      "name": "Twilio: Partner Program Manager",
      "roles": "Operations-heavy, 2 to 4 years: partner support queues, deal registration, onboarding SLAs, data hygiene. Tools: Zendesk, Jira, Salesforce, Airtable. Applications accepted until about 30 December 2026.",
      "stages": [
        {
          "name": "Application review",
          "basis": "official"
        },
        {
          "name": "Recruiter interview",
          "basis": "official"
        },
        {
          "name": "Hiring manager interview",
          "basis": "official"
        },
        {
          "name": "Meet with Twilions",
          "basis": "official",
          "what": "3 to 5 team members, possibly over several days. Each interview 45 to 60 minutes."
        },
        {
          "name": "Presentation or technical assessment",
          "basis": "official"
        },
        {
          "name": "Offer",
          "basis": "official",
          "what": "Twilio says AI helps screening, but people make every hiring decision."
        }
      ],
      "focus": "Can skip unless you apply here; this card comes from an earlier search. Stakeholders and communication, process improvement stories, KPIs and SLAs. Map stories to the five Twilio Magic values.",
      "sources": [
        "https://www.twilio.com/en-us/careers/candidate-resources",
        "https://job-boards.greenhouse.io/twilio/jobs/8370335",
        "https://www.twilio.com/en-us/company/values"
      ]
    },
    {
      "name": "DataBank: Service Delivery Project Manager (remote)",
      "roles": "Customer liaison for managed services and cloud installations; delivery plans, early risk flags, escalations. CAPM or PMP preferred.",
      "stages": [
        {
          "name": "Any stage",
          "basis": "unknown",
          "what": "No DataBank page on its hiring process was found."
        }
      ],
      "focus": "Can skip unless you apply here; this card comes from an earlier search. Stakeholders and status, risk, delivery planning, colocation basics.",
      "sources": [
        "https://apply.jobappnetwork.com/clients/14459/posting/11105790/en",
        "https://www.databank.com/about/culture/"
      ]
    }
  ],
  "evaluation": {
    "Amazon": "Behavioral questions follow the Leadership Principles. Each loop interviewer asks two or three. Amazon recommends the STAR structure, \"I\" rather than \"we\", and metrics.",
    "Google": "Every candidate is assessed with clear rubrics, and the questions are role-related and open-ended. Google recommends STAR (its \"A\" is \"Activity\") and allows no AI tools during interviews.",
    "Twilio": "Twilio tells candidates to bring its values to life with real stories. Each interview takes 45 to 60 minutes.",
    "GitLab": "GitLab replaced its CREDIT values with three operating principles in 2026. Know both: lead with the new three, and recognize CREDIT if an interviewer mentions it.",
    "Verizon": "Verizon uses structured behavioral interviews: the same questions for every candidate, of three kinds: behavioral, situational and knowledge.",
    "Eaton": "Eaton's interview tips say interviews ask for real examples in the STAR form, and the Result should include what you learned.",
    "Micron": "Micron's university page says to expect \"Tell me about a time\" questions and, for some roles, technical assessments. No page covers experienced hires.",
    "DataBank": "No DataBank page describes its interviews. Prepare stories for its four cultural cornerstones."
  },
  "title": "Program and project manager",
  "lead": "Practice for program manager, technical program manager (TPM), IT and implementation project manager, project controls engineer, scheduler and capital projects interviews. All questions and scenarios are original. None are an employer's.",
  "tiers": {
    "more": "More important",
    "less": "Less important",
    "skip": "Can skip"
  },
  "quizTitle": "Quiz",
  "quizLead": "Original practice questions written from the source linked on each answer. They are not any employer's interview or assessment questions.",
  "topics": [
    {
      "id": "planning",
      "name": "Scope, schedule and critical path",
      "tier": "more",
      "minutes": 30,
      "why": "Every program and project job asks for it. Google's TPM postings ask for \"project plans that identify resource needs and critical path\", and 4 candidate reports from controls and planning interviews ask about critical path and float.",
      "guide": "pm-planning",
      "guides": [
        "pm-p6",
        "pm-delay"
      ]
    },
    {
      "id": "cost",
      "name": "Budget, earned value and KPIs",
      "tier": "more",
      "minutes": 30,
      "why": "Earned value comes up in 5 candidate reports from project controls interviews, and budgets and forecasts in 3. Postings for capital projects, corporate IT and budget-heavy program jobs ask for capex, opex and budget tracking, and construction controls jobs for change orders and cost reports.",
      "guide": "pm-cost",
      "guides": [
        "pm-changes",
        "pm-capex",
        "pm-procore"
      ]
    },
    {
      "id": "risk",
      "name": "Risk, issues and change control",
      "tier": "more",
      "minutes": 25,
      "why": "Google's TPM description starts with \"identify risks\", and Amazon names obstacle identification and escalation handling. Six candidate reports ask about a project that slipped, which you answer with your risk log and escalations.",
      "guide": "pm-risk"
    },
    {
      "id": "stakeholders",
      "name": "Stakeholders, communication and status reporting",
      "tier": "more",
      "minutes": 25,
      "why": "Amazon lists stakeholder management and influence without authority as competencies, and gives a writing assessment. Behavioral questions come up in every program interview (more than 25 candidate reports), often about conflict, bad news or a demanding customer.",
      "guide": "pm-stakeholders"
    },
    {
      "id": "vendors",
      "name": "Vendors, contracts and procurement",
      "tier": "less",
      "minutes": 25,
      "why": "Postings for telecom, data center build and capital projects jobs name vendor management, statements of work and contracts, and Google TPM II reviews vendor proposals and submittals. Only 1 candidate report names it.",
      "guide": "pm-vendors"
    },
    {
      "id": "delivery",
      "name": "Agile, Scrum and hybrid delivery",
      "tier": "less",
      "minutes": 25,
      "why": "Six candidate reports ask about methods, the project life cycle or program against project, mostly in IT jobs. Scrum detail matters only when the posting asks for Scrum; infrastructure and construction work is mostly predictive.",
      "guide": "pm-delivery"
    },
    {
      "id": "datacenter",
      "name": "Data center and colocation basics",
      "tier": "less",
      "minutes": 35,
      "why": "More important for data center TPM and infrastructure jobs: Google's Reston TPM postings ask for \"rack, space, power and cooling\". Other program jobs rarely ask; the 2 candidate reports seen are both from data center TPM interviews.",
      "guide": "pm-datacenter",
      "guides": [
        "pm-dcbuild"
      ]
    },
    {
      "id": "fab",
      "name": "Semiconductor fab basics",
      "tier": "skip",
      "minutes": 20,
      "why": "Can skip unless the job is a fab program, such as Micron's in Manassas. No candidate report from the other job types asks about it.",
      "guide": "pm-fab"
    }
  ],
  "related": [
    "power",
    "cooling",
    "capacity",
    "procurement",
    "supply",
    "rack",
    "safety",
    "ba"
  ],
  "planTitle": "Study plan",
  "planIntro": "Work down the list and stop when you run out of time. For each topic: skim its terms (about 5 minutes), take its quiz from memory first, then read the guide only for what you missed. Times assume about a minute per question. Before a specific interview, use its study sheet above (Program and project manager, or Project controls and scheduling) and read that employer's card below, if it has one.",
  "plan": [
    {
      "key": "hiring",
      "tier": "more",
      "minutes": 10,
      "name": "Read how these employers hire",
      "why": "Know the stages and the scoring before you study. Amazon gives program managers and TPMs a writing assessment 2 days before a loop of five 55-minute interviews; Google scores every answer on a shared rubric. Read the card of the employer you will meet.",
      "links": [
        [
          "Read",
          "guide.html#pm-hiring"
        ],
        [
          "Employer cards",
          "#stages"
        ]
      ]
    },
    {
      "key": "planning",
      "tier": "more",
      "minutes": 30,
      "name": "Scope, schedule and critical path",
      "why": "Every program and project job asks for it. Google's TPM postings ask for \"project plans that identify resource needs and critical path\", and 4 candidate reports from controls and planning interviews ask about critical path and float.",
      "links": [
        [
          "Terms",
          "terms.html?topic=planning&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=planning&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-planning"
        ]
      ],
      "topics": [
        "planning"
      ]
    },
    {
      "key": "cost",
      "tier": "more",
      "minutes": 30,
      "name": "Budget, earned value and KPIs",
      "why": "Earned value comes up in 5 candidate reports from project controls interviews, and budgets and forecasts in 3. Postings for capital projects, corporate IT and budget-heavy program jobs ask for capex, opex and budget tracking, and construction controls jobs for change orders and cost reports.",
      "links": [
        [
          "Terms",
          "terms.html?topic=cost&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=cost&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-cost"
        ]
      ],
      "topics": [
        "cost"
      ]
    },
    {
      "key": "risk",
      "tier": "more",
      "minutes": 25,
      "name": "Risk, issues and change control",
      "why": "Google's TPM description starts with \"identify risks\", and Amazon names obstacle identification and escalation handling. Six candidate reports ask about a project that slipped, which you answer with your risk log and escalations.",
      "links": [
        [
          "Terms",
          "terms.html?topic=risk&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=risk&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-risk"
        ]
      ],
      "topics": [
        "risk"
      ]
    },
    {
      "key": "stakeholders",
      "tier": "more",
      "minutes": 25,
      "name": "Stakeholders, communication and status reporting",
      "why": "Amazon lists stakeholder management and influence without authority as competencies, and gives a writing assessment. Behavioral questions come up in every program interview (more than 25 candidate reports), often about conflict, bad news or a demanding customer.",
      "links": [
        [
          "Terms",
          "terms.html?topic=stakeholders&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=stakeholders&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-stakeholders"
        ]
      ],
      "topics": [
        "stakeholders"
      ]
    },
    {
      "key": "stories",
      "tier": "more",
      "minutes": 60,
      "name": "Behavioral stories",
      "why": "Behavioral questions come up in every program, project and controls interview (more than 25 candidate reports), and half of an Amazon program manager phone screen is behavioral. Write 6 to 8 true stories from your own work, with a number in each result.",
      "links": [
        [
          "Story builder",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    },
    {
      "key": "scen",
      "tier": "more",
      "minutes": 35,
      "name": "Scenarios: judgment, reading, ordering",
      "why": "Google tests problem solving with \"Imagine if...\" questions. These items practice the same moves: protect the critical path, surface bad news early, read a schedule or a capacity report.",
      "links": [
        [
          "Practice, 17 items",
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
      "key": "redo",
      "tier": "more",
      "minutes": 15,
      "name": "Before an interview: redo your misses",
      "why": "Do this the evening before, then sleep. A short self-test after a gap helps what you relearned stay.",
      "links": [
        [
          "Missed questions",
          "quiz.html?mode=missed&count=all&start=1"
        ],
        [
          "Checklist",
          "#checklist"
        ]
      ],
      "missed": true
    },
    {
      "key": "controls",
      "tier": "less",
      "minutes": 60,
      "name": "Project controls: P6, change orders, delays, capex, Procore, data center builds",
      "why": "More important if the job is project controls, scheduling, capital projects, Procore administration or a data center build; then use the Project controls and scheduling study sheet. Otherwise read only the section the posting names.",
      "links": [
        [
          "P6",
          "guide.html#pm-p6"
        ],
        [
          "Change orders",
          "guide.html#pm-changes"
        ],
        [
          "Delays",
          "guide.html#pm-delay"
        ],
        [
          "Capex",
          "guide.html#pm-capex"
        ],
        [
          "Procore",
          "guide.html#pm-procore"
        ],
        [
          "Data center builds",
          "guide.html#pm-dcbuild"
        ],
        [
          "Quiz",
          "quiz.html?subjects=p6,changes,delay,capex,procore,dc-build&count=12&start=1"
        ],
        [
          "Study sheet",
          "prepare.html?job=controls"
        ]
      ]
    },
    {
      "key": "datacenter",
      "tier": "less",
      "minutes": 35,
      "name": "Data center and colocation basics",
      "why": "More important for data center TPM and infrastructure jobs: Google's Reston TPM postings ask for \"rack, space, power and cooling\". Other program jobs rarely ask; the 2 candidate reports seen are both from data center TPM interviews.",
      "links": [
        [
          "Terms",
          "terms.html?topic=datacenter&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=datacenter&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-datacenter"
        ]
      ],
      "topics": [
        "datacenter"
      ]
    },
    {
      "key": "vendors",
      "tier": "less",
      "minutes": 25,
      "name": "Vendors, contracts and procurement",
      "why": "Postings for telecom, data center build and capital projects jobs name vendor management, statements of work and contracts, and Google TPM II reviews vendor proposals and submittals. Only 1 candidate report names it.",
      "links": [
        [
          "Terms",
          "terms.html?topic=vendors&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=vendors&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-vendors"
        ]
      ],
      "topics": [
        "vendors"
      ]
    },
    {
      "key": "delivery",
      "tier": "less",
      "minutes": 25,
      "name": "Agile, Scrum and hybrid delivery",
      "why": "Six candidate reports ask about methods, the project life cycle or program against project, mostly in IT jobs. Scrum detail matters only when the posting asks for Scrum; infrastructure and construction work is mostly predictive.",
      "links": [
        [
          "Terms",
          "terms.html?topic=delivery&brief=1"
        ],
        [
          "Quiz",
          "quiz.html?topics=delivery&count=all&start=1"
        ],
        [
          "Guide",
          "guide.html#pm-delivery"
        ]
      ],
      "topics": [
        "delivery"
      ]
    },
    {
      "key": "write",
      "tier": "less",
      "minutes": 40,
      "name": "Written answers: status report, reply, risk entry, project walk-through",
      "why": "Amazon sends a writing assessment before the loop, and GitLab works mostly in writing. Write each one, then compare with the model answer.",
      "links": [
        [
          "Practice, 4 items",
          "scenarios.html?types=write"
        ]
      ],
      "types": [
        "write"
      ]
    },
    {
      "key": "pairs",
      "tier": "less",
      "minutes": 10,
      "name": "Two ways to act: employer values",
      "why": "Learn how each employer's values read in practice before you map your stories to them.",
      "links": [
        [
          "Drill",
          "behavioral.html"
        ]
      ],
      "behavioral": true
    }
  ],
  "checklistTitle": "Interview-day checklist",
  "checklist": "<ul class=\"checks\"><li><label><input type=\"checkbox\"> <span>Read the posting again and list its 3 to 5 must-have skills. Pick one story or one example for each.</span></label></li><li><label><input type=\"checkbox\"> <span>Read the employer card above and that employer's values on the behavioral page.</span></label></li><li><label><input type=\"checkbox\"> <span>For data center and infrastructure roles at Google, Amazon or a data center builder, re-read Data center and colocation basics and redo its quiz misses.</span></label></li><li><label><input type=\"checkbox\"> <span>For scheduler and project controls roles, walk through one monthly P6 update and one cost report out loud, from memory.</span></label></li><li><label><input type=\"checkbox\"> <span>Prepare a 2-minute walk-through of one project you led: goal, your role, plan, one problem, a measured result.</span></label></li><li><label><input type=\"checkbox\"> <span>Prepare 2 or 3 questions for the interviewer about how the team plans, reports status and makes decisions.</span></label></li><li><label><input type=\"checkbox\"> <span>Say \"I\" for what you did. Give numbers. If you do not know an answer, say so and say how you would find out.</span></label></li><li><label><input type=\"checkbox\"> <span>Close chat and AI tools during any real assessment or interview. The work must be yours alone.</span></label></li></ul>",
  "scenarioTitle": "Scenarios",
  "scenarioLead": "Original program scenarios: judgment calls, reading a schedule, a risk register or a capacity report, ordering steps, and written status reports and replies. They are not any employer's interview content.",
  "scenarioTypes": {
    "judge": "Most and least effective response",
    "mc": "Read and decide",
    "rank": "Put in order",
    "write": "Written answer"
  },
  "scenarioTiers": {
    "judge": "more",
    "mc": "more",
    "rank": "more",
    "write": "less"
  },
  "scenarioHowTitle": "How the feedback works",
  "scenarioHow": "<p>Each choice shows a reason after you submit. The reasons follow these working rules:</p><ol><li>Surface bad news early, with the facts, the impact and the options. A late warning costs more than a revised one.</li><li>Protect the critical path first. Look for recovery before you declare a slip.</li><li>Make trade-offs visible and recommend one option. Take decisions above your authority to the person who owns them.</li><li>Status follows a stated rule, not a mood. A color that disagrees with the facts destroys trust in every later report.</li><li>Change goes through change control: log, assess, decide, re-baseline, communicate.</li><li>Safety and security outrank the schedule.</li></ol><p class=\"muted small\">No employer publishes how it scores exercises like these. Rules 1 to 5 follow PMI's exam outlines and the US government schedule and cost guides cited in the study guide; rule 6 is standard site practice. Use the reasons to learn the pattern, not to memorize answers.</p>",
  "writeMinWords": 8,
  "old": {
    "dir": "pm-prep",
    "key": "pmPrep.v1",
    "prefix": "pm"
  },
  "skip": [
    "<b>Semiconductor fab basics</b>, unless the job is a fab program, such as Micron's in Manassas.",
    "<b>Scrum timeboxes in minutes and PERT math</b>, unless the posting asks for Scrum, or a scheduler job asks for three-point estimates.",
    "<b>Utilization, queueing and supply planning math</b> in Budget, earned value and KPIs, unless the job runs a supply or control tower program.",
    "<b>The SLA credits worked example</b> in Vendors, contracts and procurement, unless the job manages service contracts.",
    "<b>The Micron, GitLab, Twilio and DataBank cards</b>, unless you apply there. They come from an earlier search."
  ]
});
