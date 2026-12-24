// Study guide sections first written for pm-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "pm-hiring",
    "title": "How these employers hire program managers",
    "roles": [
      "pm"
    ],
    "topics": [
      "hiring",
      "behavioral"
    ],
    "order": 1,
    "from": "pm-prep/data/guide-*.js#hiring",
    "sub": "What each employer says about its stages and how it scores answers, so you know what to practice. Read the row of the employer you are about to meet.",
    "summary": [
      "Amazon and Google publish the most; both ask for real examples in the STAR form.",
      "Google judges every candidate for a job on the same rubrics, with role-related, open-ended questions. Its careers pages name no attributes.",
      "Amazon gives each loop interviewer different competencies to judge, based on its Leadership Principles.",
      "Amazon program managers and TPMs both get a 60-minute phone screen with a senior leader, a writing assessment 2 days before the loop, and five 55-minute interviews.",
      "Eaton lists five steps. Micron and DataBank publish little for experienced hires: prepare the posting's skills and their values, and treat prep-site stage lists as reports."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "You take over a project that is already running. What do you do in your first two weeks?",
        "p": "I listen and read before I change anything. I read the charter, the schedule, the budget, the RAID log and the main contracts, and I meet the sponsor and each lead one on one. Then I test the plan against the facts, starting with the schedule and its critical path. By the end of the second week I send a short status with the real dates, the top risks and the decisions I need.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I meet the sponsor and each lead one on one, and I ask what is late, what worries them and which decisions are waiting.",
          "I read the charter, the schedule, the budget, the main contracts and the RAID log, which lists risks, assumptions, issues and dependencies.",
          "I check that the schedule is updated to a recent date, that its critical path makes sense and that the cost forecast is current.",
          "I send a short status by the end of the second week, so leaders hear bad news early and from me.",
          "I keep the team's rhythm unless something is broken."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What would you show after 30, 60 and 90 days?** By 30, a status with real dates and one small fix. By 60, a new forecast and a reporting rhythm people use. By 90, one result in numbers.",
          "**Here is a case. How do you present it?** I lead with the recommendation in one sentence. Then I give the facts that drive it, the risks with owners and responses, and the first steps.",
          "**What goes in a one-page plan for the case?** Phases with dates, milestones, the dependencies that drive the critical path, and the top risks, assumptions and issues, each with an owner.",
          "**How would your experience help with our current problems?** I ask one or two questions to find the real problem. Then I tell one matching story with my part and a number, and name my first step."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"We delivered the project on time.\" Amazon asks for \"I\", not \"we\", and for metrics. A scoring rubric rewards specific actions, decisions and results, so a vague answer scores low.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Here is exactly what I will change in my first 90 days.\" A plan written before you start is a set of guesses. Say what you would learn first and how you would check the plan with your manager.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Preparing for Google's \"four attributes\" or \"Googleyness\" as if they were official. Google's current hiring pages do not use those words. They describe clear rubrics and role-related, open-ended questions.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Structured interviews, in one paragraph",
        "p": "Google's research guide on structured interviewing describes the method: every candidate for a job gets the same vetted questions, and interviewers score answers against a rubric written in advance, from poor to outstanding. Verizon describes the same method in its own hiring pages. This is why vague answers score low: a rubric rewards specific actions, decisions and results.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Three kinds of question",
        "table": {
          "head": [
            "Kind",
            "Form",
            "What it tests",
            "How to answer"
          ],
          "rows": [
            [
              "Behavioral",
              "\"Tell me about a time...\"",
              "What you did in the past",
              "STAR: short situation and task, long action with \"I\", result with a number"
            ],
            [
              "Hypothetical or situational",
              "\"Imagine if...\" or \"What would you do if...\"",
              "How you think through a new problem",
              "Ask clarifying questions, state assumptions, structure the problem, then decide"
            ],
            [
              "Knowledge or functional",
              "\"How would you plan...\", \"What is...\"",
              "Role-related knowledge",
              "Use correct terms, give numbers, explain trade-offs"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Case and panel rounds",
        "tier": "more",
        "ol": [
          "**Read the brief twice.** Write down the goal, the limits such as the date and the budget, and exactly what you must hand in.",
          "**Ask one or two clarifying questions** if the format allows; otherwise state your assumptions out loud and write them on the first page.",
          "**Lead with the recommendation**, then the three facts that drive it, then the risks, each with an owner and a response, then the first steps.",
          "**Fit the plan on one page**: phases, milestones, dependencies, the critical path and the top risks, as a short RAID list. Leave time to check your numbers.",
          "**When the panel describes its own problems** and asks how you would help: ask one or two questions to find the real problem, tell one past story that matches it, and say the first thing you would do in the job.",
          "For a vague brief about a whole program, the method is in Program sense: plan a program from a vague brief."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a case you present",
        "tier": "more",
        "ol": [
          "**They ask:** Here is a case. Work it and present it. **You say:** I start with the recommendation in one sentence, then the facts that drive it, then the risks, then the first steps. For example: phase the fit-out in two parts, because the long-lead switchgear only supports the first hall by the target date.",
          "**Then:** What are the risks in this scenario? **You say:** Three specific ones, each with an owner and a response: for example, late switchgear, owned by procurement, mitigated by a weekly check of the factory test date and a backup slot with a second supplier.",
          "**Then:** Draft a high-level plan or a RAID log. **You say:** One page: phases with dates, the milestones, the dependencies that drive the critical path, and the top risks, assumptions, issues and dependencies, each with an owner.",
          "**Then:** How would your experience help with our current problems? **You say:** I ask one or two questions to find the real problem, tell one past story that matches it with my own part and a number, and name the first step I would take."
        ]
      },
      {
        "part": "deep",
        "h": "What the employers you may meet publish",
        "tier": "less",
        "table": {
          "head": [
            "Employer",
            "Stages published",
            "Scoring or values"
          ],
          "rows": [
            [
              "Amazon",
              "Yes, per role (phone screen, writing assessment for program managers and TPMs, loop of five 55-minute interviews)",
              "16 Leadership Principles; 2 or 3 behavioral questions per interviewer"
            ],
            [
              "Google",
              "Yes (assessments, recruiter calls, project work for some roles, panel, decision)",
              "Clear rubrics; role-related open-ended questions; no AI tools in interviews"
            ],
            [
              "Verizon",
              "Yes, general (assessments for some roles, structured interviews)",
              "Trust, Care, Excellence; behavioral, situational and knowledge questions"
            ],
            [
              "Eaton",
              "Yes, 5 steps (application, review, phone interview, formal interview, final selection and feedback); STAR per its interview tips",
              "Six leadership attributes: ethical, passionate, accountable, efficient, transparent, always learning"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Amazon program manager loops",
        "ul": [
          "Program manager: a 60-minute phone screen with a senior leader, about half Leadership Principles and half functional, and sometimes a second screen. Then a writing assessment 2 days before the loop, and a loop of five 55-minute interviews that covers program management, stakeholder management and a writing exercise.",
          "Technical program manager: a 60-minute technical phone screen with a senior leader, a writing assessment 2 days before the loop, then five 55-minute interviews, with at least one system design question. Competencies: program management, stakeholder and partner management, technical depth.",
          "Amazon asks for \"I\", not \"we\", and for metrics. It recommends STAR but does not require it.",
          "If your interview is at Amazon, treat this block as More important."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "trap": "Do not prepare for Google's \"four attributes\" or \"Googleyness\" from prep sites as if they were official. Google's current hiring pages do not use those words. Its re:Work guide, updated March 2026, suggests three categories for any employer: role-related knowledge, problem solving and leadership. Prepare for what the pages do say: structured rubrics, role-related open-ended questions, how you handle ambiguity, how you work with people, and your leadership style."
      },
      {
        "part": "deep",
        "h": "Other employers from the first search",
        "tier": "skip",
        "table": {
          "head": [
            "Employer",
            "Stages published",
            "Scoring or values"
          ],
          "rows": [
            [
              "GitLab",
              "Yes, 7 stages in the candidate handbook",
              "Three operating principles since mid-2026; CREDIT kept as heritage"
            ],
            [
              "Twilio",
              "Yes, 6 steps; 45 to 60 minutes each",
              "Five Twilio Magic values; \"bring them to life with real stories\""
            ],
            [
              "Micron",
              "No experienced-hire page",
              "Six values: People, Innovation, Tenacity, Collaboration, Customer Focus, Speed"
            ],
            [
              "DataBank",
              "No page found",
              "Four cultural cornerstones"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "trap": "GitLab's CREDIT values page now redirects to its operating principles. Lead with Speed with Quality, Ownership Mindset and Customer Outcomes. Mention CREDIT only as the earlier framework."
      },
      {
        "part": "deep",
        "tip": "Write one story per competency in the behavioral page, then tag each story with the values it shows for each employer. Six to eight true stories cover most behavioral questions at every employer here."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**You take over a project that is already running. What do you do in your first two weeks?** I listen and read before I change anything. I read the charter, the schedule, the budget, the RAID log and the main contracts, and I meet the sponsor and each lead one on one. I ask three questions: what is late, what worries you, and which decisions are waiting. Then I test the plan against the facts. Is the schedule updated to a recent date? Does its critical path make sense? Is the cost forecast current? By the end of the second week I send a short status with the real dates, the top risks and the decisions I need, so leaders hear bad news early and from me. I keep the team's rhythm unless something is broken."
      },
      {
        "part": "deep",
        "h": "A 30, 60 and 90 day plan",
        "tier": "less",
        "table": {
          "head": [
            "By day",
            "Focus",
            "What you can show"
          ],
          "rows": [
            [
              "30",
              "Learn: meet the sponsor and each lead, read the plans, find the real dates, risks and open decisions",
              "A short status with the real dates, the top risks and the decisions needed, and one small fix done"
            ],
            [
              "60",
              "Take over the rhythm: status reports, the RAID log, a forecast you trust, and the priorities agreed with the sponsor",
              "A re-forecast schedule and budget, and a meeting and reporting cadence that people use"
            ],
            [
              "90",
              "Deliver: the first improvement you proposed, with a measure",
              "One result in numbers, such as a milestone met or a cycle time cut, and the plan for the next quarter"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "Keep it honest: a plan written before you start is a set of guesses. Say what you would learn first and how you would check your plan with your manager after the first month."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Structured interview**: every candidate for a job gets the same vetted questions, scored on a rubric written in advance.",
          "**Rubric**: the written scale, from poor to outstanding, that interviewers score answers against.",
          "**Behavioral question**: \"Tell me about a time...\"; it asks what you did in the past.",
          "**Hypothetical question**: \"What would you do if...\"; it tests how you think through a new problem.",
          "**STAR**: situation, task, action, result; a shape for behavioral answers.",
          "**Leadership Principles**: Amazon's 16 principles. Each loop interviewer probes some of them.",
          "**Writing assessment**: Amazon's writing task, 2 days before the loop, for program managers and TPMs.",
          "**Loop**: the final round of several interviews in a row; five of 55 minutes at Amazon for these jobs."
        ]
      }
    ],
    "check": [
      {
        "q": "In Amazon's program manager and TPM hiring steps, when does the writing assessment come?",
        "a": "2 days before the interview loop."
      },
      {
        "q": "What three kinds of interview question does Verizon say it uses?",
        "a": "Behavioral, situational and knowledge questions, the same set for every candidate."
      },
      {
        "q": "What are GitLab's three operating principles?",
        "a": "Speed with Quality, Ownership Mindset and Customer Outcomes."
      }
    ],
    "sources": [
      {
        "title": "Amazon: Technical Program Manager interview prep",
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager",
        "why": "Stages, writing assessment, loop length, competencies"
      },
      {
        "title": "Amazon: Program Manager interview prep",
        "url": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager",
        "why": "Phone screen split, writing assessment, five 55-minute loop, competencies"
      },
      {
        "title": "Google: Our hiring process",
        "url": "https://www.google.com/about/careers/applications/how-we-hire/",
        "why": "Stages, rubrics, open-ended questions, 6 to 8 weeks"
      },
      {
        "title": "Google re:Work: structured interviewing guide",
        "url": "https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices",
        "why": "How structured interviews and rubrics work"
      },
      {
        "title": "GitLab: candidate handbook",
        "url": "https://handbook.gitlab.com/handbook/hiring/candidate-faq/",
        "why": "Seven hiring stages and references"
      },
      {
        "title": "Twilio: candidate resources",
        "url": "https://www.twilio.com/en-us/careers/candidate-resources",
        "why": "Six hiring steps and interview length"
      },
      {
        "title": "Verizon: interviewing",
        "url": "https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/",
        "why": "Structured behavioral interviews and question types"
      },
      {
        "title": "Eaton: interview tips",
        "url": "https://www.eaton.com/us/en-us/company/careers/hiring-process/interview-tips.html",
        "why": "STAR method"
      },
      {
        "title": "Eaton: hiring process",
        "url": "https://www.eaton.com/us/en-us/company/careers/hiring-process.html",
        "why": "Five hiring steps, background checks"
      }
    ]
  },
  {
    "id": "pm-vendors",
    "title": "Vendors, contracts and procurement",
    "roles": [
      "pm"
    ],
    "topics": [
      "vendors",
      "procurement"
    ],
    "order": 2,
    "from": "pm-prep/data/guide-*.js#vendors",
    "sub": "How work is bought, defined, changed and accepted, and who carries the risk at each step. Less important for most program jobs; read it first for programs that buy much of their work from vendors, such as telecom and data center builds and capital projects.",
    "summary": [
      "Match the document to the stage: RFI to learn the market, RFP to compare full proposals, RFQ to price a defined buy.",
      "Contract type decides who carries cost risk: the vendor under firm fixed price, the buyer under cost reimbursable and time and materials.",
      "A statement of work with measurable deliverables and acceptance criteria prevents most disputes before they start.",
      "Scope changes go through written change orders, and a possible supplier delay is reported early in writing with a recommendation."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you manage a vendor from the first request to final acceptance?",
        "p": "I define the work precisely, choose a contract that fits the risk, control every change in writing, and check the result before I sign. I start with market research, then ask for bids and score them only on the factors I published. The contract includes a statement of work with measurable deliverables and acceptance criteria. After award I track progress, and I report any possible delay early, in writing, with a recommendation.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I match the document to the stage: a request for information to learn the market, a request for proposal to compare full solutions, and a request for quotation to price a fixed item.",
          "The contract type decides who has the cost risk: the vendor under firm fixed price, and the buyer under cost reimbursable or time and materials.",
          "I write the statement of work as results that can be measured, with clear acceptance criteria.",
          "Every scope change goes through a written change order with its cost and schedule impact before the work starts.",
          "I rate the vendor on fixed factors with evidence, and I let the vendor respond."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**When do you use a firm fixed price contract?** When the scope is stable and the risk is small or predictable. I add a tight statement of work and change control, because every change reopens the price.",
          "**Would you ever pick a bid that is not the cheapest?** Yes, if its benefits merit the extra cost. The factors and their importance must be in the solicitation, and I document the reason for the tradeoff.",
          "**A key part has a single supplier. What do you do?** There is no quick alternative if it cannot deliver. So I list mitigation actions with owners and dates before anything slips.",
          "**What do you look for in a service level agreement?** How uptime is measured, the credit bands, and how to claim. Credits rarely cover the business cost of an outage, so redundancy is the real protection.",
          "**You have little federal experience. How would you work on a government contract?** I say so in one line. Then I map my habits: changes only in writing from the person with authority, notice deadlines met, and inspection records kept."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Telling a contractor on site to \"just add the extra tray\". That creates an unpriced change and a later dispute. Write the change order, with cost and schedule impact, before the work starts.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Staying on time and materials after the scope becomes clear. It gives the vendor no profit incentive to control cost. Move to a fixed price once experience gives a basis for firmer pricing.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Done to the customer's satisfaction\" as an acceptance criterion. Nobody can measure it. Write a result that can be checked, such as each circuit load tested and labeled per the drawing, with test records uploaded.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "p": "An infrastructure program manager rarely builds anything directly. Contractors install racks and busway, suppliers ship switchgear and chillers, and colocation providers run the building. Much of the job is buying the right work, defining it precisely, controlling changes, and confirming it was done. The examples below use the US Federal Acquisition Regulation (FAR) because it is public and precise. Commercial contracts use the same ideas with different wording. The FAR Council is rewriting the FAR in the Revolutionary FAR Overhaul, and agencies have been adopting the new text through class deviations. The new text keeps the rules described here for proposals, contract types and past performance, but renumbers some sections. The section numbers here are those of the official FAR."
      },
      {
        "part": "deep",
        "h": "The vendor lifecycle",
        "ol": [
          "Market research: send an RFI to learn options, lead times and price ranges.",
          "Solicitation: send an RFP (or an RFQ for a defined item) with requirements and evaluation factors.",
          "Evaluation and award: score bids only on the stated factors and document the decision.",
          "Contract: the SOW, price, schedule, SLA and acceptance criteria become binding.",
          "Execution: review submittals, track progress, and process change orders in writing.",
          "Acceptance: check the work against the acceptance criteria and sign off.",
          "Review: rate the vendor on a scorecard and let it respond."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Choosing a tool or technology",
        "tier": "less",
        "ol": [
          "**Start from the need**: the problem, who will use the tool and what they must be able to do. Write the must-have criteria before you look at products.",
          "**Shortlist and score** two or three options on the same criteria, as in Evaluating bids on more than price.",
          "**Try it on real work**: a short trial with a few real users and real data, with a pass line agreed in advance.",
          "**Count the whole cost**: licenses, setup, connection to the systems you already have, training, support, and the cost to leave later.",
          "**Plan the adoption**: who trains the users, which old tool or file is retired and when, and the measure that shows people use it, such as active users or work done in the new tool.",
          "**Record the decision**: the options, the scores, the trial result and who approved it."
        ]
      },
      {
        "part": "deep",
        "h": "RFI, RFP and RFQ",
        "table": {
          "head": [
            "Document",
            "Use it when",
            "What comes back"
          ],
          "rows": [
            [
              "Request for information (RFI)",
              "You do not yet intend to award and need price, delivery or capability information for planning",
              "Information only. Responses are not offers and cannot form a contract"
            ],
            [
              "Request for proposal (RFP)",
              "Requirements are defined and you want to compare full solutions on stated factors",
              "Proposals that you evaluate on the factors in the RFP"
            ],
            [
              "Request for quotation (RFQ)",
              "The item, quantity and delivery are fixed and you need a price",
              "Quotations. In federal buying a quotation is not an offer; the contract forms when the supplier accepts your order"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Contract types and who carries the risk",
        "table": {
          "head": [
            "Type",
            "How the vendor is paid",
            "Who carries cost risk",
            "Fits when",
            "Control to add"
          ],
          "rows": [
            [
              "Firm fixed price",
              "One agreed price",
              "Vendor: maximum risk and full responsibility for costs and profit or loss",
              "Scope is stable and risk is small or predictable",
              "A tight SOW and change control, since every change reopens price"
            ],
            [
              "Cost reimbursable",
              "Allowable incurred costs, usually plus a fee",
              "Buyer",
              "Requirements or costs cannot be defined or estimated well enough for a fixed price",
              "Buyer surveillance of costs and enough staff to manage the contract"
            ],
            [
              "Time and materials",
              "Labor hours at fixed rates that include overhead and profit, plus materials at cost",
              "Buyer, because more hours mean more pay",
              "The extent or duration of work cannot be estimated",
              "A ceiling price the vendor exceeds at its own risk, plus oversight of hours and methods"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "trap": "Leaving a job on time and materials after the scope becomes clear. T&M gives the vendor no profit incentive to control cost, so once experience gives a basis for firmer pricing, move to a fixed price."
      },
      {
        "part": "deep",
        "h": "Government contracts, and answering with little federal experience",
        "tier": "less",
        "ul": [
          "**Only the contracting officer changes the contract.** Under the federal construction changes clause, an informal order from the contracting officer counts as a change only if the contractor gives written notice, as in Submittals, change orders and acceptance. Nobody else's say-so changes the scope or the price.",
          "**Notice clauses run the job.** Differing site conditions need written notice before the conditions are disturbed (FAR 52.236-2). A contractor behind the approved schedule catches up without extra cost to the government, and the contracting officer may require more shifts or overtime (FAR 52.236-15).",
          "**Quality and acceptance.** The contractor controls the quality of its work, and the government's quality assurance checks it (FAR Part 46). Acceptance is final except for latent (hidden) defects, fraud, gross mistakes amounting to fraud, and warranty rights (FAR 52.246-12).",
          "**Savings are shared.** A value engineering proposal splits the saving between the government and the contractor (FAR 52.248-3); the numbers are in Value engineering when the client wants to cut cost, in Change orders and cost reports.",
          "**If your federal experience is small**, say so in one line, then map what you did to these habits: changes only in writing from the person with authority, notice deadlines met, inspection and test records kept, and the contract type known and respected. Tell one story of working to a strict written contract."
        ]
      },
      {
        "part": "deep",
        "h": "What a statement of work contains",
        "ul": [
          "Title and scope: the breadth and limits of the requirement.",
          "Background, objectives and requirements: why the work is needed and what it must achieve.",
          "Place and period of performance: where the work happens and for how long.",
          "Deliverables and delivery schedule: each item to be delivered, with dates.",
          "Government or customer furnished equipment and information: what you provide.",
          "Inspection and acceptance criteria: how and where the work is inspected and accepted."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "p": "Write requirements as results that can be measured. Federal guidance for performance-based work says to describe the work in terms of required results, not how to do it or how many hours to spend, and to make performance assessable against measurable standards. \"To the customer's satisfaction\" fails that test; \"each circuit load tested and labeled per drawing E-101, with test records uploaded\" passes it."
      },
      {
        "part": "deep",
        "h": "Evaluating bids on more than price",
        "p": "In a tradeoff evaluation you may award to a higher priced bid when its benefits merit the extra cost. Two rules: the factors and their relative importance must be in the solicitation, and the rationale for the tradeoff must be documented. You may evaluate only on the factors you published. Past performance is a standard factor. The other common method, lowest price technically acceptable, permits no tradeoffs: the cheapest acceptable bid wins.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "SLA credits, worked example",
        "code": "SLA bands (monthly uptime -> credit):\n  99.0% to below 99.99%   10%\n  95.0% to below 99.0%    30%\n  below 95.0%            100%\n\nMeasured uptime 98.7%, monthly bill $20,000\n98.7% is in the 95.0% to below 99.0% band\nCredit = 30% x $20,000 = $6,000\nOnly if claimed within the SLA window",
        "tier": "skip"
      },
      {
        "part": "deep",
        "p": "Read every SLA for three things: how uptime is measured, the credit bands, and how to claim. Many SLAs state that credits are the sole remedy. A credit rarely covers the business cost of an outage, so redundancy, not the SLA, is what protects the service."
      },
      {
        "part": "deep",
        "h": "Submittals, change orders and acceptance",
        "p": "Submittals such as shop drawings show how the contractor plans to meet the contract. The contractor must check and coordinate them before submitting and must describe any deviation in writing, separately from the drawings. Your approval does not relieve the contractor of errors it did not disclose. A change order is a written change to scope, method, schedule or price. Under the federal construction changes clause, an informal order from the contracting officer counts as a change only if the contractor gives written notice, and costs incurred more than 20 days before that notice are not covered. Acceptance is the formal acknowledgment that the work conforms to the contract's quality and quantity requirements, so check it against the acceptance criteria before you sign.",
        "tier": "less"
      },
      {
        "part": "deep",
        "trap": "Giving verbal direction on site. A site lead who says \"just add the extra tray\" creates an unpriced change and a later dispute. Route every change through a written change order with cost and schedule impact before work starts."
      },
      {
        "part": "deep",
        "h": "Scorecards, late suppliers and single sources",
        "p": "Federal past performance evaluations rate factors such as quality, schedule, cost control and management or business relations on five levels, from exceptional to unsatisfactory, and give the contractor up to 14 calendar days to comment. A commercial scorecard works best the same way: fixed factors, evidence, and a chance to respond. Production surveillance exists to measure progress and spot factors that may delay performance. When a delay is possible, report it in writing early enough for the decision maker to act, with a clear recommendation. A single source of supply, one supplier or one facility, raises the stakes: if it cannot deliver, there is no quick alternative, so list mitigation actions with owners and dates before anything slips.",
        "tier": "less"
      },
      {
        "part": "deep",
        "tip": "In interviews, tie each vendor tool to the risk it controls: contract type to cost risk, SOW and acceptance criteria to scope risk, change orders to cost creep, early written reporting to schedule risk."
      }
    ],
    "check": [
      {
        "q": "The scope is unknown and you choose time and materials. Which two controls do you add?",
        "a": "A ceiling price the vendor exceeds at its own risk, and active oversight of the hours and methods, because T&M gives no incentive to control cost."
      },
      {
        "q": "You want rough prices and lead times for a technology you have not budgeted. RFI, RFP or RFQ?",
        "a": "An RFI. It gathers planning information when you do not intend to award, and responses are not offers."
      },
      {
        "q": "Your engineer approved shop drawings that quietly deviated from the spec. Who answers for the error?",
        "a": "The contractor. Approval does not relieve it of errors unless it described the deviation in writing at submission."
      }
    ],
    "sources": [
      {
        "title": "FAR Part 16, Types of contracts",
        "url": "https://www.acquisition.gov/far/part-16",
        "why": "Fixed price, cost reimbursement, time and materials, and who carries risk"
      },
      {
        "title": "FAR 16.601, Time-and-materials contracts",
        "url": "https://www.acquisition.gov/far/16.601",
        "why": "No profit incentive, surveillance, ceiling price"
      },
      {
        "title": "FAR 15.201, Exchanges with industry before receipt of proposals",
        "url": "https://www.acquisition.gov/far/15.201",
        "why": "RFIs and what responses are"
      },
      {
        "title": "FAR 13.004, Legal effect of quotations",
        "url": "https://www.acquisition.gov/far/13.004",
        "why": "A quotation is not an offer"
      },
      {
        "title": "FAR 15.101-1, Tradeoff process",
        "url": "https://www.acquisition.gov/far/15.101-1",
        "why": "Awarding above the lowest price and documenting why"
      },
      {
        "title": "FAR 37.602, Performance work statement",
        "url": "https://www.acquisition.gov/far/37.602",
        "why": "Describing work as measurable results"
      },
      {
        "title": "NIH NITAAC, Statement of work template",
        "url": "https://nitaac.nih.gov/sites/default/files/2020-11/CIO-CS_SOW_Template_08222012.pdf",
        "why": "The standard sections of a SOW"
      },
      {
        "title": "FAR 52.236-21, Specifications and drawings for construction",
        "url": "https://www.acquisition.gov/far/52.236-21",
        "why": "Shop drawings and deviations"
      },
      {
        "title": "FAR 52.243-4, Changes",
        "url": "https://www.acquisition.gov/far/52.243-4",
        "why": "Change orders from the contracting officer, written notice and the 20-day rule"
      },
      {
        "title": "FAR 46.501, Acceptance",
        "url": "https://www.acquisition.gov/far/46.501",
        "why": "What acceptance means"
      },
      {
        "title": "FAR 42.1503, Past performance evaluation procedures",
        "url": "https://www.acquisition.gov/far/42.1503",
        "why": "Evaluation factors, rating scale, contractor comments"
      },
      {
        "title": "FAR Subpart 42.11, Production surveillance and reporting",
        "url": "https://www.acquisition.gov/far/subpart-42.11",
        "why": "Reporting potential delays early"
      },
      {
        "title": "Amazon EC2 service level agreement",
        "url": "https://aws.amazon.com/compute/sla/",
        "why": "A public example of uptime bands and service credits"
      },
      {
        "title": "GAO-17-768, Defense supply chain: single sources of supply",
        "url": "https://www.gao.gov/products/gao-17-768",
        "why": "Why single sources are a risk and need mitigation plans"
      },
      {
        "title": "FAR 16.202-1, Firm-fixed-price contracts",
        "url": "https://www.acquisition.gov/far/16.202-1",
        "why": "Fixed price puts the cost risk on the contractor"
      },
      {
        "title": "FAR Overhaul: Part 15 deviation guide",
        "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-15",
        "why": "The overhaul text keeps the rules on RFIs, proposals and tradeoffs"
      },
      {
        "title": "FAR Overhaul: Part 16 deviation guide",
        "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16",
        "why": "The overhaul text keeps the contract types"
      },
      {
        "title": "FAR Overhaul: Part 42 deviation guide",
        "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-42",
        "why": "The overhaul text keeps the past performance rules, renumbered"
      },
      {
        "title": "FAR 52.236-2, Differing Site Conditions",
        "url": "https://www.acquisition.gov/far/52.236-2",
        "why": "Written notice before the conditions are disturbed"
      },
      {
        "title": "FAR 52.236-15, Schedules for Construction Contracts",
        "url": "https://www.acquisition.gov/far/52.236-15",
        "why": "A contractor behind schedule catches up at no extra cost to the government"
      },
      {
        "title": "FAR Part 46, Quality Assurance",
        "url": "https://www.acquisition.gov/far/part-46",
        "why": "The contractor controls quality; government quality assurance checks it"
      },
      {
        "title": "FAR 52.246-12, Inspection of Construction",
        "url": "https://www.acquisition.gov/far/52.246-12",
        "why": "When acceptance is final"
      },
      {
        "title": "FAR 52.248-3, Value Engineering, Construction",
        "url": "https://www.acquisition.gov/far/52.248-3",
        "why": "How value engineering savings are shared"
      }
    ]
  },
  {
    "id": "pm-datacenter",
    "title": "Data center and colocation basics",
    "roles": [
      "pm"
    ],
    "topics": [
      "datacenter",
      "power",
      "cooling",
      "capacity"
    ],
    "order": 3,
    "from": "pm-prep/data/guide-*.js#datacenter",
    "sub": "The power chain, redundancy, Tiers, efficiency, cooling, colocation terms and the capacity math interviews ask for. More important for data center TPM and infrastructure program jobs; skim it for other program jobs.",
    "summary": [
      "Power flows from the utility through switchgear and transformers to the UPS, PDUs and dual-corded servers on A and B paths, with generators behind a transfer switch.",
      "N+1 survives one unit out; 2N survives a whole set out. Tier III is concurrently maintainable, Tier IV is fault tolerant, and the site gets its lowest subsystem rating.",
      "PUE = total facility energy / IT energy. Use energy (kWh), trend one site, and read it next to total energy.",
      "Usable capacity is the most restrictive of space, power and cooling. Whatever is left over in the others is stranded."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What do N+1 and 2N mean, and why do they matter to a program manager?",
        "p": "N is the capacity the load needs, N+1 adds one spare unit, and 2N builds two complete sets. If the load needs 4 UPS modules, the units that bridge a power cut, N+1 is 5 and 2N is 8. N+1 survives one module out, and 2N survives a whole set out. For a program manager this sets how much equipment to buy, install and commission, and how much capacity is usable.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "N+1 survives one unit out for failure or maintenance, but not two at once.",
          "2N puts two complete sets on separate A and B paths, and a dual-corded server plugs into both.",
          "On a 2N design, only half of the installed UPS capacity can carry IT load.",
          "Tier III means any component can be taken out for planned work without affecting IT, and Tier IV means a single failure does not affect IT.",
          "Usable capacity is the most restrictive of space, power and cooling, and what is left over in the others is stranded."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are the parts of the electrical chain, in order?** Utility, switchgear, transformer, automatic transfer switch with the generator on its other input, UPS, floor PDUs (power distribution units), rack PDUs A and B, then dual-corded servers.",
          "**What happens when the utility fails?** The UPS carries the critical load for the seconds the generators need to start. Then the automatic transfer switch moves the load to the generator.",
          "**You have 100 rack positions, 600 kW of power and 500 kW of cooling, at 8 kW per cabinet. How many cabinets fit?** 62. Space allows 100, power allows 75, and cooling allows 62.5, so I round down. Cooling is the limit, and 38 positions and 104 kW of power are stranded.",
          "**The requirements change during the build. What do you do?** I log a change request and check the effect on design, ordered equipment, schedule and cost, starting with long-lead gear. Nothing changes in the field until the owner decides.",
          "**Can PUE get worse when total energy falls?** Yes. PUE is total facility energy divided by IT energy. Lowering the IT load can raise it, because the fixed overhead stays the same."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Tier III means 99.982% uptime.\" Uptime Institute removed expected downtime per Tier in 2009. Tier III means concurrently maintainable: planned work does not affect IT.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Tier III survives any failure.\" That is Tier IV. In Tier III an unplanned failure may still affect IT.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We are Tier 3.5.\" Uptime Institute does not recognize fractional or incremental Tiers and calls them misleading.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "The power chain",
        "flow": [
          "Utility service",
          "Switchgear",
          "Transformer",
          "Automatic transfer switch (generator on the other input)",
          "UPS",
          "Floor PDU",
          "Rack PDU A and rack PDU B",
          "Dual-corded server"
        ],
        "cap": "A typical path. Large sites duplicate the chain from the UPS onward (or further up) as an A path and a B path.",
        "tier": "more"
      },
      {
        "part": "deep",
        "p": "The utility usually delivers medium voltage, around 12 kV or more, which switchgear and transformers step down toward the low voltage, around 120 to 240 V, used at each device. Uptime Institute treats on-site generators as the primary power source and the utility as an economic alternative: utility outages are an expected condition, so generators must start automatically and take the load. The automatic transfer switch moves the load from utility to generator and back. The usual open-transition switch never connects both at once; a closed-transition switch overlaps them for less than 100 milliseconds when both are live, as on the return to utility. The UPS bridges the seconds in between and conditions power for critical load; loads not on UPS must restart on their own. PDUs distribute UPS power to many circuits, and rack PDUs are the power strips inside each cabinet. A dual-corded server plugs one power supply into the A rack PDU and one into the B rack PDU, so it keeps running when either path is down."
      },
      {
        "part": "deep",
        "h": "Units that trip people up",
        "table": {
          "head": [
            "Pair",
            "Meaning",
            "Quick rule"
          ],
          "rows": [
            [
              "kW versus kVA",
              "kW is real power that does work; kVA is apparent power the equipment must carry. Power factor = kW / kVA",
              "kW = kVA x power factor. A 100 kVA UPS at 0.8 power factor carries 80 kW"
            ],
            [
              "kW versus kWh",
              "kW is power at one moment; kWh is energy over time",
              "kWh = kW x hours. 6 kW for 30 days = 4,320 kWh"
            ],
            [
              "kW per rack",
              "Power density of a cabinet",
              "Uptime's 2026 survey: the average of each site's most common rack density passed 11 kW for the first time (9 kW in 2025), pulled up by a few new sites whose typical rack is above 30 kW; without them it was 7.8 kW. 4 to 5 kW is still the most common band"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Redundancy: what each level survives",
        "table": {
          "head": [
            "Level",
            "Example if full load needs 4 UPS modules",
            "Survives",
            "Does not survive"
          ],
          "rows": [
            [
              "N",
              "4 modules",
              "Nothing: any failure or maintenance cuts capacity",
              "One module out"
            ],
            [
              "N+1",
              "5 modules",
              "One module out, for failure or maintenance",
              "Two modules out at once, such as maintenance plus a failure"
            ],
            [
              "2N",
              "8 modules in two sets of 4",
              "A whole set out for maintenance or failure",
              "Losses on both sets that leave neither able to carry the load"
            ],
            [
              "2(N+1)",
              "10 modules in two sets of 5. Some also call this 2N+1, but for others, such as CoreSite, 2N+1 is 2N plus one spare, 9 modules",
              "A whole set out, with N+1 still on the other side",
              "A whole set out plus two failures in the other set"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Follow-up chain: the electrical chain",
        "tier": "more",
        "ol": [
          "**They ask:** Briefly walk me through the electrical chain. **You say:** The utility at medium voltage, switchgear, transformers down to low voltage, an automatic transfer switch with the generator on its other input, the UPS, floor PDUs, rack PDUs A and B, and dual-corded servers. Large sites duplicate the chain as an A path and a B path.",
          "**Then:** What happens when the utility fails? **You say:** The UPS carries the critical load for the seconds the generators need to start. The automatic transfer switch moves the load to the generator, and back to the utility when it returns. Loads not on the UPS must restart on their own.",
          "**Then:** What do N+1 and 2N buy you? **You say:** N+1 survives one unit out, for failure or maintenance; 2N survives a whole set out. If the load needs 4 UPS modules, N+1 is 5 modules and 2N is 8, in two sets of 4.",
          "**Then:** The requirements change during the build. What do you do? **You say:** I log it as a change request and check what it does to the design, the equipment already on order, the schedule and the cost, starting with the long-lead gear. Nothing changes in the field until the owner decides."
        ]
      },
      {
        "part": "deep",
        "h": "Uptime Institute Tiers",
        "table": {
          "head": [
            "Tier",
            "Capacity components",
            "Distribution paths (power backbone)",
            "Concurrently maintainable",
            "Fault tolerant"
          ],
          "rows": [
            [
              "I Basic",
              "N",
              "1",
              "No",
              "No"
            ],
            [
              "II Redundant components",
              "N+1",
              "1",
              "No",
              "No"
            ],
            [
              "III Concurrently maintainable",
              "N+1",
              "1 active and 1 alternate",
              "Yes",
              "No"
            ],
            [
              "IV Fault tolerant",
              "N after any failure",
              "2 simultaneously active",
              "Yes",
              "Yes"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "p": "Concurrently maintainable means every component and path element can be removed for planned work without affecting IT; an unplanned failure may still do so. Fault tolerant means a single failure of any system, component or path element does not affect IT, which also requires compartmentalization and continuous cooling. Every Tier requires 12 hours of on-site fuel for the generators. The site rating is the lowest of its subsystem ratings: a Tier IV UPS with a Tier II chilled water plant yields a Tier II site. TIA-942 is a separate standard with its own four levels, Rated-1 to Rated-4; a TIA rating is not an Uptime Tier."
      },
      {
        "part": "deep",
        "trap": "Three Tier myths. \"Tier III means 99.982% uptime\": Uptime Institute removed expected downtime per Tier in 2009. \"We are Tier 3.5\" or \"Tier III+\": fractional and incremental Tiers are not recognized and are called misleading. \"Tier III survives any failure\": that is Tier IV."
      },
      {
        "part": "deep",
        "h": "PUE, worked example",
        "code": "PUE  = total facility energy / IT equipment energy\nDCiE = IT equipment energy / total facility energy = 1 / PUE\n\nAnnual total facility energy   8,760 MWh\nAnnual IT energy (PDU outputs) 6,000 MWh\nPUE  = 8,760 / 6,000 = 1.46\nDCiE = 6,000 / 8,760 = 68.5%\nOverhead = 8,760 - 6,000 = 2,760 MWh (cooling, losses, lighting)",
        "tier": "less"
      },
      {
        "part": "deep",
        "p": "The Green Grid says PUE is best used for trends in one facility and for measuring the effect of design and operating changes there. Ideal is 1.0. Measure energy over a period, ideally a year, rather than a one-time power reading. Lowering IT load, for example through virtualization, can raise PUE because fixed overhead stays the same, even though total energy falls. PUE says nothing about how productive the IT is. Uptime Institute's 2026 survey put the industry average at 1.52 (1.54 in 2025), nearly flat for seven years; new builds often reach 1.3 or better where fresh air or evaporative cooling suits the climate."
      },
      {
        "part": "deep",
        "h": "Temperature and airflow",
        "p": "ASHRAE TC 9.9 recommends a server inlet temperature range of 18 to 27 C for classes A1 to A4, and facilities should be designed and operated to that recommended range. Allowable ranges are wider, for example 15 to 32 C for Class A1; they show where equipment is tested to function, not a design target. In a hot aisle and cold aisle layout, rack fronts draw cool air from a cold aisle and exhaust into a hot aisle. Vacant rack slots are blocked off on the intake side and cable openings sealed so hot air cannot recirculate to the intakes. Containment with curtains, doors or roofs keeps the two airstreams apart, which allows warmer return air, slower fans and more economizer hours.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Colocation terms",
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Cabinet",
              "One lockable rack, usually sold with a power commitment"
            ],
            [
              "Cage",
              "A dedicated enclosed area, typically with mesh walls, holding several cabinets"
            ],
            [
              "Suite",
              "A private room, usually larger than a cage; providers use the word differently"
            ],
            [
              "Cross connect",
              "Dedicated physical cabling between two parties in the data center"
            ],
            [
              "A-side and Z-side",
              "The two ends of a cross connect, each with a demarcation point used for testing"
            ],
            [
              "Meet-me room",
              "The room where carriers and tenants interconnect"
            ],
            [
              "Letter of authorization (LOA)",
              "Permission from the far-end party to land a cross connect on its panel; required for extended cross connects to a third-party building"
            ],
            [
              "Remote hands",
              "On-site technician services, such as racking or reseating a cable, ordered from the provider"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Capacity math",
        "code": "Cabinet level (42U, 1U = 1.75 in, 8 kW budget)\n  Reserved for network: 3U\n  Space:  (42 - 3) / 2U per server = 19.5 -> 19 servers\n  Power:  8 kW / 0.65 kW per server = 12.3 -> 12 servers\n  Fit = min(19, 12) = 12 servers (power-limited)\n\nSuite level (8 kW per cabinet)\n  Space:   100 positions\n  Power:   600 kW / 8 = 75 cabinets\n  Cooling: 500 kW / 8 = 62.5 -> 62 cabinets\n  Usable = min(100, 75, 62) = 62 cabinets (cooling-limited)\n  Stranded: 38 positions and 600 - 62 x 8 = 104 kW of power",
        "tier": "more"
      },
      {
        "part": "deep",
        "tip": "Always round down when fitting equipment into a budget, state which resource binds, and name what is stranded. Interviewers listen for the binding constraint, not just the number."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What do N+1 and 2N mean, and why do they matter to a program manager?** N is the capacity the load needs, for example 4 UPS modules. N+1 adds one spare, 5 modules, so the hall survives one module out for failure or maintenance, but not two at once. 2N builds two complete sets, 8 modules on separate A and B paths, so a whole set can be out while the other carries the load, and dual-corded servers plug into both paths. Uptime Institute's Tiers rate the whole site by its weakest subsystem: Tier III is concurrently maintainable, and Tier IV is fault tolerant. For a program manager this sets the scope: more equipment to buy, install and commission, and planned maintenance that can happen without risk. It also sets usable capacity, because on a 2N design only half of the installed UPS capacity can carry IT load."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**UPS** (uninterruptible power supply): bridges the seconds until the generators take the load, and conditions power.",
          "**ATS** (automatic transfer switch): moves the load between utility and generator.",
          "**PDU** (power distribution unit): spreads UPS power to many circuits; rack PDUs are the power strips in a cabinet.",
          "**N, N+1, 2N**: the capacity the load needs; that plus one spare; two complete sets on A and B paths.",
          "**Concurrently maintainable (Tier III)**: any component can be taken out for planned work without affecting IT.",
          "**Fault tolerant (Tier IV)**: a single failure of any system, component or path does not affect IT.",
          "**PUE**: total facility energy divided by IT energy, measured over a period.",
          "**Stranded capacity**: space, power or cooling left over that cannot be used because another resource ran out first."
        ]
      }
    ],
    "check": [
      {
        "q": "A hall needs 4 UPS modules and has 5. One is in maintenance and another fails. What happens?",
        "a": "Only 3 remain, below N = 4, so the load is at risk. N+1 survives one unit out, not two."
      },
      {
        "q": "A site has a Tier IV electrical system and a Tier II cooling plant. What is its Tier?",
        "a": "Tier II. The site rating is the lowest subsystem rating, and there are no fractional Tiers."
      },
      {
        "q": "Total facility energy is 1,500 MWh and IT energy is 1,000 MWh. What are PUE and DCiE?",
        "a": "PUE = 1,500 / 1,000 = 1.5. DCiE = 1,000 / 1,500 = 66.7%."
      }
    ],
    "sources": [
      {
        "title": "Uptime Institute, Tier Standard: Topology",
        "url": "https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf",
        "why": "Tier requirements, lowest subsystem rule, no fractional Tiers, generators and fuel"
      },
      {
        "title": "Uptime Institute Journal, Explaining the Tier classification system",
        "url": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/",
        "why": "No availability percentages since 2009; Tiers do not prescribe technology"
      },
      {
        "title": "The Green Grid WP49, PUE: a comprehensive examination of the metric",
        "url": "https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
        "why": "PUE and DCiE, energy versus power, trending, virtualization effect"
      },
      {
        "title": "ASHRAE TC 9.9 thermal guidelines reference card",
        "url": "https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf",
        "why": "Recommended and allowable inlet temperature ranges"
      },
      {
        "title": "US DOE, Best practices guide for energy-efficient data center design",
        "url": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
        "why": "Power distribution path, UPS, PDUs, hot and cold aisles"
      },
      {
        "title": "US DOE, Reducing power factor cost",
        "url": "https://www.energy.gov/sites/prod/files/2014/04/f15/mc60405.pdf",
        "why": "Power factor as real power over apparent power"
      },
      {
        "title": "CoreSite, Data center redundancy: N+1 vs 2N+1",
        "url": "https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1",
        "why": "N, N+1 and 2N with unit counts, and 2N+1 as 2N plus one extra component"
      },
      {
        "title": "Fuji Electric, What are N+1, 2N, and 2(N+1) redundancy?",
        "url": "https://americas.fujielectric.com/what-are-n1-2n-and-2n1-redundancy/",
        "why": "2(N+1) as two independent systems, each with N+1 units"
      },
      {
        "title": "Generac, How does an automatic transfer switch work",
        "url": "https://support.generac.com/s/article/How-Does-an-Automatic-Transfer-Switch-Work",
        "why": "What a transfer switch does in an outage"
      },
      {
        "title": "Equinix, Cross connect documentation",
        "url": "https://docs.equinix.com/cross-connect/",
        "why": "Cross connects, A-side and Z-side, LOA for extended cross connects"
      },
      {
        "title": "CoreSite, Cage colocation",
        "url": "https://coresite.com/colocation/cage-colocation",
        "why": "Cage, suite and remote hands"
      },
      {
        "title": "TechTarget, What is a U (rack unit)",
        "url": "https://www.techtarget.com/it-infrastructure/definition/U-measurement",
        "why": "1U = 1.75 inches and 42U racks"
      },
      {
        "title": "Uptime Institute, Global Data Center Survey 2026",
        "url": "https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026",
        "why": "Survey figures for kW per rack and PUE"
      },
      {
        "title": "Data Center Knowledge, A forgotten data center cost: lost capacity",
        "url": "https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity",
        "why": "Capacity as a combination of space, power and cooling, and how it fragments"
      },
      {
        "title": "Schneider Electric WP75, UPS system design configurations",
        "url": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
        "why": "2N+1 drawn as 2(N+1)"
      },
      {
        "title": "Schneider Electric (ASCO): open and closed transition transfer switches",
        "url": "https://se.com/us/en/faqs/FAQ000219583",
        "why": "Closed-transition switches overlap the two sources briefly"
      },
      {
        "title": "NIH technical bulletin: closed transition automatic transfer switch (2016)",
        "url": "https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/16TB/Closed%20Transition%20Automatic%20Transfer%20Switch%20-%20September%202016%20Technical%20Bulletin_508.pdf",
        "why": "The overlap is under 100 milliseconds, when both sources are live"
      },
      {
        "title": "TIA: TIA-942 data center standard",
        "url": "https://tiaonline.org/products/tia-942/",
        "why": "Rated-1 to Rated-4, a different system from Uptime Tiers"
      }
    ]
  },
  {
    "id": "pm-fab",
    "title": "Semiconductor fab basics for program managers",
    "roles": [
      "pm"
    ],
    "topics": [
      "fab"
    ],
    "order": 4,
    "from": "pm-prep/data/guide-*.js#fab",
    "sub": "For jobs at a chip fab, such as Micron's program and industrial engineering jobs; other program jobs can skip it. The front-end process at outline level, the cleanroom, tool qualification, cycle time, equipment states, yield and new product readiness.",
    "summary": [
      "Chips are built layer by layer: deposit a film, coat photoresist, expose the pattern, etch, and repeat, with implant and CMP where needed.",
      "An operation with only one qualified tool is single-path. A second qualified tool roughly halves cycle time on a heavily loaded operation.",
      "X-factor = actual cycle time / theoretical cycle time. Utilization, variability and qualified tool count drive it.",
      "State the formula behind every tool KPI: SEMI E10 total uptime counts productive, standby and engineering time as up."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A new product is waiting at one operation in the fab. What do you check first, and how do you cut the cycle time?",
        "p": "I first ask how many tools are qualified for that recipe, not how many tools are in the group. If only one is qualified, the operation is single-path, and the lots wait when that tool goes down. Qualifying a second tool roughly halves the cycle time on a heavily loaded operation. I also look at utilization and variability, because both make the queue longer.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A tool must be qualified for each recipe before it runs product, so identical hardware does not help until it is qualified.",
          "A new recipe is commonly qualified on one tool first, so new products create single-path operations.",
          "X-factor is the actual cycle time divided by the theoretical cycle time, which is the time with no waiting.",
          "Three things raise the x-factor: high utilization, variability, and too few qualified tools per recipe.",
          "I link each KPI to a decision, such as which tool to qualify next or which maintenance to split."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How does utilization affect waiting?** Queue time rises steeply as utilization nears 100%. With one tool, the x-factor is 5.0 at 80% utilization and 10.0 at 90%.",
          "**How would you measure readiness for a new product?** The share of operations with at least two qualified tools, tools qualified against plan by week, uptime of the key tools, x-factor at the bottleneck, and early yield.",
          "**Which equipment states count as up time?** In SEMI E10 total uptime: productive, standby and engineering. Scheduled and unscheduled downtime do not count.",
          "**How is a chip built, in outline?** Layer by layer. Deposit a film, coat it with photoresist, expose the pattern, etch, and repeat, with ion implant and polishing on some layers.",
          "**What is the difference between functional and parametric yield?** Functional yield is the share of chips that pass a yes or no test. Parametric yield is the share that also meet performance specifications such as speed."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"We have four identical etchers, so we have four paths.\" If the recipe is qualified on only one, the operation is single-path. A 36-hour maintenance on that tool stops your lots.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Availability is 82%\", with no formula. Engineering time can be counted as up or left out, so two teams can report 82% and 77% for the same tool. State the formula with the number.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "p": "A wafer fab builds integrated circuits on silicon wafers. Front-end manufacturing patterns the circuits onto the wafer, layer by layer. Back-end work tests the die, cuts the wafer into chips with a saw, and packages them. A program manager in a fab rarely runs a tool. The job is to get new products and new tools ready on time: tools installed and qualified, recipes released, capacity in place, and the KPIs that show readiness reported honestly."
      },
      {
        "part": "deep",
        "h": "One layer, at outline level",
        "flow": [
          "Deposit a thin film",
          "Coat photoresist",
          "Expose the pattern (lithography)",
          "Etch",
          "Implant ions (some layers)",
          "CMP (some layers)",
          "Measure and inspect",
          "Next layer"
        ],
        "cap": "Each chip goes through this kind of loop many times; modern devices have dozens of layers.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "What each step does",
        "table": {
          "head": [
            "Step",
            "Purpose"
          ],
          "rows": [
            [
              "Deposition",
              "Adds thin films of conducting, insulating or semiconducting material"
            ],
            [
              "Photoresist coat",
              "Covers the wafer with a light-sensitive layer"
            ],
            [
              "Lithography",
              "Projects light through a reticle to print the pattern into the resist; it largely sets how small features can be"
            ],
            [
              "Etch",
              "Removes material the resist no longer protects, wet (chemical baths) or dry (gases)"
            ],
            [
              "Ion implantation",
              "Bombards the wafer with ions to tune the electrical conductivity of parts of the pattern"
            ],
            [
              "CMP",
              "Polishes the surface flat so the next lithography step can focus; it made many wiring levels possible"
            ],
            [
              "Metrology and inspection",
              "Measures films and patterns and checks for defects to support process control"
            ],
            [
              "Probe test",
              "Electrically tests the die on the wafer; results give die yield"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "The cleanroom",
        "p": "Tiny particles can ruin a die, so fabs run in cleanrooms. Cleanrooms are classified under ISO 14644-1 by the number of particles of a given size per volume of air. ISO Class 5 allows at most 3,520 particles of 0.5 micrometers or larger per cubic meter, close to the old US Class 100 (at most 100 per cubic foot), whose standard, FED-STD-209E, was cancelled in 2001. Typical urban outdoor air has around 1 million per cubic foot. Air is recirculated through HEPA filters from the ceiling to the floor, the room is held at positive pressure so unfiltered air cannot leak in, and staff enter through airlocks in full gowns. Lithography areas use amber light so stray light does not expose the photoresist.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Tool qualification and single-path operations",
        "p": "A tool must be qualified for each recipe before it runs product. A single-path operation is one that can run on only one specific tool, often because only one tool is qualified. A new recipe is commonly qualified on one tool first, so new products create single-path operations. If that tool goes down for a long maintenance, the operation has no path at all, and lots wait. Identical hardware does not help unless the other tools are qualified for the recipe.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Cycle time and x-factor",
        "p": "Cycle time is how long a lot takes from start to finish, at one operation or through the fab. X-factor is actual cycle time divided by theoretical cycle time, the time with no waiting. An x-factor of 10 means a lot spends 10 times its processing time at the step, mostly in queue. Three drivers push it up: utilization, which raises queue time steeply as it nears 100% (one tool: x-factor 5.0 at 80%, 10.0 at 90%); variability; and too few qualified tools per recipe.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Effect of a second qualified tool",
        "code": "X-factor from a queueing model (INFICON/FabTime)\nUtilization   1 tool   2 tools   3 tools\n70%           3.33     1.99      1.58\n80%           5.00     2.81      2.11\n90%          10.00     5.29      3.75\n\nAt 90% utilization, theoretical time 2 h per lot:\n  1 tool:  10.00 x 2 = 20.0 h at the operation\n  2 tools:  5.29 x 2 = 10.6 h  (47% less)\n  3 tools:  3.75 x 2 =  7.5 h  (63% less)",
        "tier": "more"
      },
      {
        "part": "deep",
        "trap": "Reading \"four identical etchers\" as four paths. If the new recipe is qualified on one of them, the operation is single-path, and a 36-hour PM on that tool stops your lots. Ask \"how many tools are qualified for this recipe\", not \"how many tools are in the group\"."
      },
      {
        "part": "deep",
        "h": "Equipment states (SEMI E10)",
        "table": {
          "head": [
            "State",
            "Meaning",
            "Counts as up time?"
          ],
          "rows": [
            [
              "Productive",
              "The tool is performing its intended function on product",
              "Yes"
            ],
            [
              "Standby",
              "Ready to run but no work",
              "Yes"
            ],
            [
              "Engineering",
              "Able to run, but used for engineering experiments",
              "Yes in total uptime; left out of manufacturing measures"
            ],
            [
              "Scheduled downtime",
              "Planned down, such as preventive maintenance",
              "No"
            ],
            [
              "Unscheduled downtime",
              "Down because of a failure",
              "No"
            ],
            [
              "Non-scheduled",
              "Not planned for use, mostly tools being installed, moved or decommissioned",
              "Removed from operations time"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "code": "Week of 168 h: productive 110, standby 20, engineering 8,\nscheduled down 18, unscheduled down 12\n\nTotal uptime %       = (110 + 20 + 8) / 168 = 82.1%\nManufacturing view % = (110 + 20) / 168     = 77.4%\nProductive share     = 110 / 168            = 65.5%"
      },
      {
        "part": "deep",
        "trap": "Reporting \"availability\" without the formula. Engineering time can be counted as up or left out, so two teams can report 82% and 77% for the same tool. Put the formula next to every tool KPI."
      },
      {
        "part": "deep",
        "h": "Yield basics",
        "p": "Yield is the share of product that passes a step. Wafer yield is the percentage of wafers that reach final probing. Functional die yield is the percentage of chips that pass a yes or no functional test. Parametric yield is the percentage that also meet performance specifications such as speed. With 500 die, 430 functional and 410 in spec, functional yield is 86% and parametric yield is 82%. Defects such as particles cause opens, shorts or failed function, which is why cleanroom discipline and inspection matter.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "What a new product or tool readiness KPI could measure",
        "ul": [
          "Share of the product's operations with at least two qualified tools, plus a list of the single-path ones.",
          "Tools installed versus planned, and tools qualified versus planned, by week.",
          "Total uptime of the key new tools, with the formula stated.",
          "X-factor at the new product's bottleneck operations.",
          "Yield at the first test steps, trended lot by lot."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "tip": "In an interview, link each KPI to a decision: which tool to qualify next, which PM to split, which risk to escalate. A KPI that changes no decision is noise."
      }
    ],
    "check": [
      {
        "q": "Why does lithography need CMP?",
        "a": "High resolution lithography has a small depth of focus, so the surface must be flat for the image to print on high and low areas. CMP polishes it flat."
      },
      {
        "q": "A step has a theoretical time of 2 hours and lots spend 20 hours there. What is the x-factor?",
        "a": "20 / 2 = 10. Most of the time is queue."
      },
      {
        "q": "What does a second qualified tool do to cycle time at 90% utilization in the INFICON model?",
        "a": "X-factor falls from 10.00 to 5.29, about 47% less cycle time at that operation."
      }
    ],
    "sources": [
      {
        "title": "ASML, 6 crucial steps in semiconductor manufacturing",
        "url": "https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps",
        "why": "Deposition, resist, lithography, etch, implant, packaging"
      },
      {
        "title": "Cornell NanoScale Facility, CMP primer",
        "url": "https://www.cnfusers.cornell.edu/sites/default/files/Equipment-Resources/CMP%20Primer.pdf",
        "why": "Why planarization matters for lithography"
      },
      {
        "title": "Notre Dame Nanofabrication Facility overview",
        "url": "https://nanofabrication.nd.edu/assets/521392/ndnf_onepager_c5.pdf",
        "why": "Cleanroom classes, HEPA airflow, positive pressure, gowning"
      },
      {
        "title": "INFICON, The impact of tool qualification on cycle time",
        "url": "https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time",
        "why": "Single-path operations and the x-factor table"
      },
      {
        "title": "INFICON, The three fundamental drivers of fab cycle time",
        "url": "https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time",
        "why": "Utilization, variability, qualified tools, x-factor definition"
      },
      {
        "title": "INFICON, What do we mean when we refer to tool availability",
        "url": "https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability",
        "why": "SEMI E10 states and uptime formulas"
      },
      {
        "title": "MIT OpenCourseWare 2.830J, Yield modeling lecture",
        "url": "https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/4aff1e21de13870355ef44dbe71f45c6_lecture10.pdf",
        "why": "Wafer, functional and parametric yield definitions"
      },
      {
        "title": "ISO 14644-1:2015, Cleanrooms, classification of air cleanliness by particle concentration",
        "url": "https://www.iso.org/standard/53394.html",
        "why": "ISO classes, such as Class 5"
      },
      {
        "title": "FED-STD-209E cancellation notice",
        "url": "https://everyspec.com/FED-STD/FED-STD-209E_NOTICE-1_21741/",
        "why": "The US Class 100 standard was cancelled in 2001"
      }
    ]
  },
  {
    "id": "pm-planning",
    "title": "Scope, schedule and critical path",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning"
    ],
    "order": 5,
    "from": "pm-prep/data/guide-*.js#planning",
    "sub": "From an approved charter to a WBS, a logic network, the critical path and the ways to shorten it. More important for every job in this family.",
    "summary": [
      "The charter authorizes the project; the WBS breaks the approved scope into deliverables, and work outside the WBS is not part of the project.",
      "The critical path is the longest path through the network. Without date constraints, its activities have zero total float: each day of delay on them moves the finish by a day.",
      "With an imposed finish date, the critical path is the path with the lowest total float, which can be negative.",
      "Shortening the project means shortening the critical path: crashing adds resources and cost, fast-tracking overlaps work and adds risk.",
      "The baseline changes only through change control. Otherwise scope creeps in unseen and variance disappears."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you build a schedule for a new project?",
        "p": "I start from the approved charter and break the scope into a work breakdown structure, a list of deliverables that covers all the work. I turn the lowest elements into activities, link them, and estimate durations with the people who do the work. Then I find the critical path, the longest chain, which sets the earliest finish. When the sponsor and the leads agree, I save the baseline and change it only through change control.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The work breakdown structure lists deliverables, not teams, and it covers all the work, including the contractors' work.",
          "Most links are finish-to-start, and overlapping work gets a start-to-start link with a finish-to-finish link.",
          "A vendor lead time is an activity of its own, so I can track it.",
          "Without date constraints, critical path activities have zero total float, so each day lost on them moves the finish by a day.",
          "Every week I update progress and report it against the baseline."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you calculate the critical path?** A forward pass gives early dates, and a backward pass gives late dates. Total float is late start minus early start, and the path with the lowest float is critical.",
          "**What is the difference between total float and free float?** Total float is how long an activity can slip before the project finish moves. Free float is how long it can slip before the next activity's early start moves.",
          "**How do you shorten a schedule?** I shorten the critical path. Crashing adds resources and costs more. Fast-tracking overlaps work and adds rework risk. I also remove lags and constraints that are not real.",
          "**Who owns what?** I use a RACI chart: responsible, accountable, consulted and informed. Each deliverable or decision has exactly one accountable person, agreed with the leads before work starts.",
          "**How do you handle a sudden change during the project?** I log a change request, model it in a copy of the schedule, and show the days and the cost. Only an approved change goes into the live schedule."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The critical path is the path with the most activities, or the one with the longest task.\" It is the path with the longest total duration. Add up each path: 4 activities can take longer than 5.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We add people to every late task.\" Crashing a task that has float does not move the finish. Also check the next-longest path, because it can become critical and limit the days you save.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Moving baseline dates to match the forecast. The variance vanishes and the real performance is hidden. Keep the baseline, move the forecast, and report the gap.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "From charter to schedule",
        "p": "A **charter** formally authorizes the project. It states goals, high-level scope, governance roles, who decides escalations, and high-level budget and milestones, and the sponsor approves it. Planning then breaks that scope into a **work breakdown structure (WBS)**, turns the lowest WBS elements into activities, links them with logic, estimates durations and assigns resources. The approved result is the **baseline**, and progress is measured against it.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Work breakdown structure",
        "ul": [
          "A WBS is a product-oriented family tree of deliverables, not an organization chart. Level 2 of a data hall might be power and cooling, network fabric, racks installed, commissioning and project management.",
          "It covers the total work, including contractor and partner work. Work not in the WBS is not part of the project. This is called the 100% rule.",
          "A **work package** is the lowest level, where work is planned and progress is measured. A WBS dictionary describes each element.",
          "Far-term work can sit in **planning packages**. Converting them to work packages as the work becomes clear is **rolling wave planning**. GAO advises planning each wave up to a major milestone, such as a design review."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Logic links",
        "table": {
          "head": [
            "Link",
            "Rule",
            "Typical use"
          ],
          "rows": [
            [
              "Finish-to-start (FS)",
              "Successor cannot start until predecessor finishes",
              "Most links in a detailed schedule"
            ],
            [
              "Start-to-start (SS)",
              "Successor cannot start until predecessor starts",
              "Overlapping work"
            ],
            [
              "Finish-to-finish (FF)",
              "Successor cannot finish until predecessor finishes",
              "Overlapping work; pair it with an SS or FS link so the start is driven"
            ],
            [
              "Start-to-finish (SF)",
              "Successor cannot finish until predecessor starts",
              "Rare; GAO calls it counterintuitive and discourages it"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Lags, leads and external work",
        "p": "A **lag** is waiting time on a link. It has no effort or resources and cannot be updated with progress. A **lead** is a negative lag. Dependencies can be internal (inside your schedule) or external (another team, a vendor, a customer). Model a vendor lead time as its own activity linked to your work, so you can status it and apply risk to it. A lag or a date-constrained milestone in its place hides the risk.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Follow-up chain: planning from the start",
        "tier": "more",
        "ol": [
          "**They ask:** You are handed a new project. How do you plan it? **You say:** I start from the charter: the goals, the scope, who decides and the budget and milestones the sponsor approved. Then I break the scope into a WBS, turn the work packages into activities with durations and links, and find the critical path.",
          "**Then:** What makes a good WBS? **You say:** It lists deliverables, not teams, and it covers all of the work, contractors' included; that is the 100% rule. The lowest level is the work package, where work is planned and progress is measured. Far-off work can stay in planning packages until it is clear.",
          "**Then:** How do you link the activities? **You say:** Mostly finish-to-start. Start-to-start with a finish-to-finish for overlapping work. A vendor's lead time is its own activity, not a lag, so it can be updated when the vendor's date changes.",
          "**Then:** Who owns what? **You say:** A RACI with exactly one accountable person per deliverable or decision, agreed with the leads before the work starts."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: critical path",
        "code": "Network (all links finish-to-start, durations in days)\n\nA(3) --+--> B(4) --+--> E(6) ---------------+\n       |           |                        +--> G(2)\n       |           +--> D(2) --+            |\n       |                       +--> F(3) ---+\n       +--> C(5) --------------+\n\nA Site survey   B Power design   C Cage build   D Cooling design\nE Power install F Rack install   G Commissioning\n\nForward pass: ES = latest EF of predecessors, EF = ES + duration\nBackward pass: LF = earliest LS of successors, LS = LF - duration\nTotal float = LS - ES\n\nAct  Dur  ES  EF  LS  LF  Float\nA     3    0   3   0   3    0\nB     4    3   7   3   7    0\nC     5    3   8   5  10    2\nD     2    7   9   8  10    1\nE     6    7  13   7  13    0\nF     3    9  12  10  13    1\nG     2   13  15  13  15    0\n\nPaths: A-B-E-G = 15 (critical)  A-B-D-F-G = 14  A-C-F-G = 13",
        "tier": "more"
      },
      {
        "part": "deep",
        "p": "Read the result: the project takes 15 days and A, B, E and G have zero float. If C slips 4 days, its 2 days of float absorb half and the finish moves to day 17. If D slips 1 day, nothing moves. **Free float** is the part of total float that does not delay the next activity: C can slip 1 day before F moves (F starts at day 9, C ends at day 8)."
      },
      {
        "part": "deep",
        "trap": "Picking the path with the most activities, or the one with the longest single task, as the critical path. Add up each path. Here the 5-activity path is 14 days and the 4-activity path is 15."
      },
      {
        "part": "deep",
        "h": "Shortening the schedule",
        "table": {
          "head": [
            "Technique",
            "What you do",
            "Side effect"
          ],
          "rows": [
            [
              "Crashing",
              "Add resources to finish critical activities faster",
              "Costs more; quality can drop with rushed or less experienced labor"
            ],
            [
              "Fast-tracking",
              "Overlap work planned in sequence, for example FS becomes SS",
              "Resources can be overloaded; rework risk rises"
            ],
            [
              "Split long activities",
              "Break one long task into parts that run in parallel",
              "Resources can be overloaded"
            ],
            [
              "Review lags and constraints",
              "Remove lags or dates that are not justified",
              "Not realistic if the original lag was real"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "trap": "Crashing a task with float, or forgetting the next-longest path. In the example, cutting E from 6 to 4 days saves only 1 day, because A-B-D-F-G (14 days) becomes critical. Cutting B by 2 days shortens both long paths and gets the project to day 13."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: critical path",
        "tier": "more",
        "ol": [
          "**They ask:** What is the critical path? **You say:** The longest chain of linked activities through the schedule. It sets the earliest finish. Without date constraints its activities have zero total float, so a day lost on any of them moves the finish by a day.",
          "**Then:** How is it calculated? **You say:** A forward pass gives each activity its early start and early finish; a backward pass from the finish gives its late start and late finish. Total float is late start minus early start, and the chain with the lowest float is critical. In the worked example that is A-B-E-G, 15 days.",
          "**Then:** Do you value schedule health checks, and why? **You say:** Yes, because a critical path is only as good as the logic under it. Open ends, hard constraints and links that are missing can hide the real path, so I check the schedule before I trust its dates. The checks are in Primavera P6: build, update and check a schedule."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: accelerating a schedule",
        "tier": "more",
        "ol": [
          "**They ask:** How do you accelerate a schedule? **You say:** Only time saved on the critical path helps. I crash critical work with more crews or shifts, fast-track by overlapping work, split long activities, and remove lags or constraints that are not real. Each option gets a cost and a risk.",
          "**Then:** You cut E by 2 days in the worked example. How much earlier do you finish? **You say:** Only 1 day, on day 14, because A-B-D-F-G at 14 days becomes critical. To gain more I must shorten work that both long paths share, such as B, or both paths at once.",
          "**Then:** Have you used what-if analysis? **You say:** I test each option in a copy of the schedule, which P6 calls a reflection, schedule it, and compare the finish and the critical path. Only the option the project manager approves goes into the live schedule."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: float",
        "tier": "more",
        "ol": [
          "**They ask:** What is the difference between total float and free float? **You say:** Total float is how long an activity can slip before the project finish moves; free float is how long it can slip before the next activity's early start moves. In the worked example C can slip 1 day before F moves, and 2 days before the finish moves.",
          "**Then:** How do you build the critical path in P6? **You say:** Every activity gets a predecessor and a successor, hard constraints only for real contract dates, then I schedule. P6 marks critical work by a total float threshold or by the longest path. With several calendars I use the longest path, because float is then counted in different working days.",
          "**Then:** The update shows negative float. What does it mean, and what do you do? **You say:** An imposed date cannot be met as planned: -5 days means 5 working days must be recovered on that path, or the date must move through change control. I first check that it is real and not a wrong constraint, then price recovery options on the driving path."
        ]
      },
      {
        "part": "deep",
        "h": "Resource leveling",
        "p": "Leveling moves activities or assignments so demand fits the resources you have. If one crew must do C (days 3 to 8) and D (days 7 to 9), delay D to start at day 8: it uses D's 1 day of float and the finish holds at day 15. Delaying C to day 9 instead pushes the finish to day 19. PMI uses two names here: resource smoothing moves work only within its float, so the finish date and the critical path stay the same, while resource leveling may move the finish date and change the critical path. Delaying D within its float is smoothing in PMI's terms. GAO calls both leveling.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Estimating",
        "table": {
          "head": [
            "Method",
            "How it works",
            "When it fits"
          ],
          "rows": [
            [
              "Analogous",
              "Actual cost or time of a similar past item, adjusted for differences",
              "Early, few data, rough estimate or cross-check"
            ],
            [
              "Parametric",
              "Statistical relationship between cost or time and drivers such as racks or MW",
              "Enough comparable history; budget estimates"
            ],
            [
              "Engineering build-up",
              "Sum of detailed estimates for each work element",
              "Detailed design known; slow but easy to audit"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Estimating with no past data",
        "tier": "less",
        "ul": [
          "**Ask the people who will do the work.** GAO calls this expert opinion, or engineering judgment: useful when there are no data, but subjective. Use it sparingly, ask for the reasoning behind each number, and probe for any real data, such as a similar job they remember.",
          "**Give a range, not one number**: optimistic, most likely and pessimistic. GAO notes that expert ranges have been shown to cover only 60 to 85 percent of the possible outcomes, so estimators widen them.",
          "**Break it down.** Estimate the parts of the WBS, not the whole. Small parts are easier to judge, and a missing part shows.",
          "**Buy data with a spike.** PMI defines a spike as a timeboxed story or task created to research a question or resolve a problem. A week of real work on the hardest part gives you a first actual.",
          "**Write down the assumptions and set points to re-estimate**: after the spike, at design approval, and after the first part of the real work. Report the estimate as a range until then."
        ]
      },
      {
        "part": "deep",
        "h": "Checking an estimate you are given",
        "tier": "less",
        "ul": [
          "**Scope**: what is in it and what is out? Are reviews, tests and rework in it? GAO's first test of a reliable estimate is that it is comprehensive: nothing left out and nothing counted twice.",
          "**Assumptions**: which ones, and are they written down? What happens to the number if the main one is wrong? GAO calls an estimate credible when its major assumptions are varied to see how sensitive it is.",
          "**Basis**: past actuals from similar work, or judgment? Who made it, and will that person do the work? GAO wants the method and the source data documented, so that someone else could repeat the estimate.",
          "**Range**: what is the low and the high, and how sure is the estimator?",
          "**Cross-check**: compare it with a second method, such as the last similar task or a rate per unit. GAO cross-checks major elements with another method.",
          "Example: an engineer says three weeks. Ask what is included, what it assumes, what the last similar task took and what the range is. Then agree on the number, write the assumptions down, and set the day you will check it against progress."
        ]
      },
      {
        "part": "deep",
        "h": "Three-point (PERT) estimate",
        "tier": "skip",
        "p": "PERT gives an expected duration of `(O + 4M + P) / 6` from optimistic, most likely and pessimistic values; the standard deviation is about `(P - O) / 6`. It fits uncertain or new work. For O = 2, M = 5 and P = 14 days: (2 + 20 + 14) / 6 = 6 days, with a standard deviation of (14 - 2) / 6 = 2 days. A long pessimistic tail pulls the expected value above the most likely one."
      },
      {
        "part": "deep",
        "h": "Milestones, baselines and change control",
        "p": "A **milestone** has zero duration and uses no resources; it marks an event such as power energized. The **baseline** is the approved schedule. Change it only for new or reduced scope or for formal replanning, through a documented change control process. When teams quietly move baseline dates to match their forecast, variance vanishes and performance is hidden. Added work that skips change control is **scope creep**.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Re-forecast or re-baseline",
        "tier": "more",
        "ul": [
          "**Re-forecast at every update.** Keep the baseline, move the forecast dates and the estimate at completion to what you now expect, and report the gap against the baseline. This is the normal case.",
          "**Re-baseline only for new or reduced scope, or a formal replan.** GAO's reason for a replan is to restore management's control of the remaining work, when the old baseline no longer gives a meaningful basis to measure it. GAO says a re-baseline should be rare; frequent ones suggest the scope is not understood or discipline is missing.",
          "**A slip on its own is not a reason.** It is variance: report it with its cause and the recovery options.",
          "**Who approves**: whoever approved the baseline, through a change request. PMI defines the schedule baseline as the approved version that changes only through formal change control.",
          "**In P6**: keep the old baseline. Project, Maintain Baselines, Add saves a copy of the current project as a new baseline; Project, Assign Baselines makes it the project baseline. Write the change request number, the date and the reason in the narrative.",
          "**What it does to reports**: GAO notes that a re-baseline normally wipes out the historical variances. Show the old and new baselines side by side once, and keep the old one assigned as a secondary baseline, so the history stays visible."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: baselines",
        "tier": "more",
        "ol": [
          "**They ask:** When do you change the initial baseline, and how? **You say:** Only for new or reduced scope or a formal replan, through an approved change request. In P6 I save the current schedule as a new baseline, assign it as the project baseline, keep the old one, and record the change number and the reason in the narrative.",
          "**Then:** The job is six weeks late. Is it time to re-baseline? **You say:** Not because of the slip alone. A slip is variance: I re-forecast the dates and report the six weeks against the baseline, with the cause and the recovery options. If the sponsor approves a formal replan, I re-baseline and keep the old baseline so the history stays visible.",
          "**Then:** How do you handle sudden changes during the project? **You say:** I log each one as a change request, model it in a copy of the schedule as a fragnet, and show the decision maker the days and the cost. Only an approved change goes into the live schedule, and into the baseline only if it changes scope."
        ]
      },
      {
        "part": "deep",
        "h": "RACI",
        "p": "A RACI chart shows who is **Responsible** (does the work), **Accountable** (owns the result), **Consulted** (opinion sought) and **Informed** (kept up to date) for each task, deliverable or decision. Each row has exactly one A. Two A on a go/no-go decision is a common cause of stalled cutovers.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tip": "In an interview, draw the network, write ES, EF, LS and LF on each box, and say the float out loud. Interviewers test the method more than the arithmetic."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you build a schedule for a new project?** I start from the approved charter, so the scope and the decision makers are written down. With the leads I break the scope into a WBS of deliverables, so all the work is in it and nothing is counted twice. I turn the lowest elements into activities and link them, mostly finish to start. A vendor lead time becomes an activity of its own, not a lag, so I can track it. I estimate durations with the people who do the work, using past jobs where I can. Then I find the critical path, the longest chain, and look at the float on the paths next to it. When the sponsor and the leads agree, I save the baseline and change it only through change control. Every week I update progress and report against it."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Charter**: the approved document that authorizes the project and names its sponsor, goals and decision rights.",
          "**WBS** (work breakdown structure): the breakdown of all the project's deliverables. Work outside it is not part of the project.",
          "**Work package**: the lowest WBS level, where work is planned and progress is measured.",
          "**Critical path**: the longest path through the network. It sets the earliest finish.",
          "**Total float**: how long an activity can slip before the project finish moves.",
          "**Free float**: how long an activity can slip before the next activity's early start moves.",
          "**Crashing and fast-tracking**: adding resources to critical work, and overlapping work planned in sequence.",
          "**Baseline**: the approved plan, changed only through change control."
        ]
      }
    ],
    "check": [
      {
        "q": "In the worked example, D slips 2 days. When does the project finish?",
        "a": "Day 16. D has 1 day of total float, so the finish moves 1 day; A-B-D-F-G becomes 3 + 4 + 4 + 3 + 2 = 16 days and is now critical."
      },
      {
        "q": "Why should a 6-week vendor delivery not be modeled as a lag?",
        "a": "A lag has no effort and cannot be statused, so a late shipment stays invisible. A delivery activity can be tracked and have risk applied."
      },
      {
        "q": "The customer imposes a finish date 3 days before the network's earliest finish. What is the total float on the critical path, and what does it mean?",
        "a": "-3 days. Negative float means the date cannot be met as planned: recover 3 days on the critical path, or move the date through change control."
      },
      {
        "q": "The project is 6 weeks late and the team asks to re-baseline. What do you say?",
        "a": "A slip alone is variance, not a reason. Re-forecast and report the 6 weeks against the baseline with the cause and recovery options. Re-baseline only for a scope change or a formal replan the sponsor approves, and keep the old baseline."
      },
      {
        "q": "There are no past data for a new kind of task. How do you estimate it?",
        "a": "Ask the people who will do it for a range, with their reasoning; break the work down; run a short spike to get a first actual; write the assumptions down and set points to re-estimate."
      }
    ],
    "sources": [
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Logic links, lags, forward and backward pass, float, rolling wave, leveling, crashing and fast-tracking, baselines, when and why to re-baseline"
      },
      {
        "title": "NASA Work Breakdown Structure Handbook",
        "url": "https://www.nasa.gov/wp-content/uploads/2023/08/nasa-work-breakdown-structure-handbook.pdf",
        "why": "Product-oriented WBS, total scope, work and planning packages"
      },
      {
        "title": "WaTech S1: Project Charter",
        "url": "https://watech.wa.gov/node/2925",
        "why": "What a charter authorizes and contains"
      },
      {
        "title": "GAO Cost Estimating and Assessment Guide (GAO-20-195G)",
        "url": "https://www.gao.gov/assets/gao-20-195g.pdf",
        "why": "Analogy, parametric and engineering build-up estimates compared; expert opinion and its ranges; the four characteristics of a reliable estimate"
      },
      {
        "title": "MIT ESD.36 Lecture 9: Probabilistic scheduling",
        "url": "https://ocw.mit.edu/courses/esd-36-system-project-management-fall-2012/e1b8131f4ee9e0a7d98d8616a26bdcbb_MITESD_36F12_Lec09.pdf",
        "why": "PERT three-point estimates and the expected time formula"
      },
      {
        "title": "Cornell IT: RACI and RASCI definitions",
        "url": "https://it.cornell.edu/index.php/it-service-management/raci-and-rasci-definitions",
        "why": "RACI roles and the one-A rule"
      },
      {
        "title": "Google Project Management Certificate: Project Initiation",
        "url": "https://www.coursera.org/learn/project-initiation-google",
        "why": "Course outline covering scope, scope creep, charters and RACI"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "PMI definitions, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      },
      {
        "title": "Oracle Primavera P6 help: Maintain Baselines dialog box",
        "url": "https://docs.oracle.com/cd/F88968_01/client_help/en_US/maintain_baselines_dialog_box.htm",
        "why": "Adding, copying, updating and restoring baselines"
      },
      {
        "title": "Oracle Primavera P6 help: Assign Baselines dialog box",
        "url": "https://docs.oracle.com/cd/F88968_01/client_help//en_US/assign_baselines_dialog_box.htm",
        "why": "Project, primary, secondary and tertiary baselines"
      }
    ]
  },
  {
    "id": "pm-cost",
    "title": "Budget, earned value and KPIs",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost",
      "supply"
    ],
    "order": 6,
    "from": "pm-prep/data/guide-*.js#cost",
    "sub": "Earned value math, forecasts at completion, reserves and KPI design. The utilization and supply planning math at the end can be skipped for program jobs.",
    "summary": [
      "Earned value compares three numbers: PV (budget for work scheduled), EV (budget for work done) and AC (cost of work done).",
      "SV = EV - PV and CV = EV - AC, and negative is unfavorable. SPI = EV / PV and CPI = EV / AC are the same comparisons as ratios.",
      "EAC = BAC / CPI assumes today's cost efficiency continues. Cumulative CPI tends to give a best case; if the project is also behind schedule, CPI x SPI gives a higher EAC.",
      "In PMI's terms, contingency reserve sits inside the baseline for identified risks, and management reserve outside it for unforeseen in-scope work, the unknown unknowns. GAO swaps only the known and unknown labels: its management reserve, also outside the baseline, is for known unknowns within the contract's scope, and its contingency is government money for unknown unknowns, held outside the contract.",
      "A good KPI leads rather than lags, cannot be shifted by the people it measures, and suits the scale of the data."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What do CPI and SPI tell you, and how do you forecast the final cost?",
        "p": "They compare the work done with its cost and with the plan. The cost performance index, CPI, is earned value divided by actual cost, and the schedule performance index, SPI, is earned value divided by planned value. Below 1.0 is unfavorable for both. To forecast the final cost, I divide the total budget by CPI if the cause will continue, and I give a range with the assumption behind each number.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Earned value is the budget for the work actually finished, whatever that work cost.",
          "A CPI of 0.80 means each dollar spent bought 80 cents of planned work.",
          "With a $500,000 budget and a CPI of 0.80, the estimate at completion is $625,000, which is $125,000 over.",
          "If the project is also behind schedule, using CPI times SPI gives a higher estimate, so I report a range.",
          "I check the real dates on the critical path, because SPI returns to 1.0 at the end even on a late job."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**You are over budget, and the sponsor holds the date. What do you do?** I show the forecast and the cause. Then I recommend one option, with its cost, date and risk: reserve held for this risk, less scope, or more funds.",
          "**What does TCPI tell you?** The to-complete performance index is the cost efficiency the remaining work must reach. If it is 1.16 and CPI so far is 0.80, I report a new estimate at completion.",
          "**How do you measure earned value honestly?** With objective evidence: fixed formulas for short work, weighted milestones for longer packages, and units done for repetitive work. Percent complete needs countable evidence.",
          "**How do you keep the contingency from being spent too early?** Each month I compare the reserve left with the risk and the work left. It is released only for named risks by the agreed approver, and every draw is logged.",
          "**When do you tell leadership that a cost code is trending over?** As soon as it crosses the agreed threshold, not at month end. I bring the cause and a new forecast with it."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"SPI is 1.0, so we finished on time.\" When all the work is done, earned value equals planned value, so SPI returns to 1.0 even for a late project. Check the dates and the critical path.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The budget divided by CPI is the final cost.\" It assumes today's cost efficiency continues. Cumulative CPI tends to get worse, so this estimate is usually a best case. Give a range.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "The three numbers",
        "p": "**Planned value (PV)** is the budget for the work scheduled by the status date. **Earned value (EV)** is the budget for the work actually completed. **Actual cost (AC)** is what that work cost. Government guides also use BCWS, BCWP and ACWP for the same three. A task earns its full budget when it is complete, whatever it cost, so EV can be compared with both PV and AC.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Formulas",
        "tier": "more",
        "table": {
          "head": [
            "Measure",
            "Formula",
            "Reading"
          ],
          "rows": [
            [
              "Schedule variance (SV)",
              "EV - PV",
              "Negative: less work done than planned (in dollars, not days)"
            ],
            [
              "Cost variance (CV)",
              "EV - AC",
              "Negative: work done cost more than its budget"
            ],
            [
              "SPI",
              "EV / PV",
              "Below 1.0: behind plan; returns to 1.0 at completion"
            ],
            [
              "CPI",
              "EV / AC",
              "Below 1.0: over budget for the work done"
            ],
            [
              "EAC with CPI",
              "BAC / CPI",
              "Assumes the rest of the work runs at today's cost efficiency"
            ],
            [
              "ETC",
              "EAC - AC",
              "Forecast cost of the remaining work"
            ],
            [
              "VAC",
              "BAC - EAC",
              "Negative: expected overrun at completion"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Other EAC forms and TCPI",
        "tier": "less",
        "table": {
          "head": [
            "Measure",
            "Formula",
            "Reading"
          ],
          "rows": [
            [
              "EAC (general)",
              "AC + (BAC - EV) / index",
              "Index can be CPI, SPI, CPI x SPI or 1"
            ],
            [
              "EAC (bottom-up)",
              "AC + a new estimate of all remaining work",
              "Use when past performance no longer predicts the rest, for example after a redesign"
            ],
            [
              "TCPI",
              "(BAC - EV) / (BAC - AC) to finish on budget, or (BAC - EV) / (EAC - AC) to finish at the EAC",
              "Cost efficiency the remaining work must reach. Above 1.0 means the rest must go better than budgeted"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Worked example: earned value",
        "code": "BAC = $500,000   Status at month 4\nPV  = $200,000   EV = $180,000   AC = $225,000\n\nSV  = 180,000 - 200,000 = -$20,000   (behind plan)\nCV  = 180,000 - 225,000 = -$45,000   (over budget)\nSPI = 180,000 / 200,000 = 0.90\nCPI = 180,000 / 225,000 = 0.80\n\nEAC = 500,000 / 0.80              = $625,000\nETC = 625,000 - 225,000           = $400,000\nVAC = 500,000 - 625,000           = -$125,000\nTCPI to BAC = 320,000 / (500,000 - 225,000) = about 1.16\n\nEAC with CPI x SPI (0.72):\n    225,000 + 320,000 / 0.72      = about $669,444",
        "tier": "more"
      },
      {
        "part": "deep",
        "p": "Use `BAC / CPI` when the cause of the cost variance is expected to continue, for example a lower productivity rate. GAO notes that once a program is about 20% complete, cumulative CPI rarely changes by more than 10% and tends to get worse, so an EAC from cumulative CPI is usually a best case. Give a range, such as CPI-based to CPI x SPI-based, and say which assumption each one makes."
      },
      {
        "part": "deep",
        "trap": "Reading SPI = 1.0 at the end as \"on time\". When all work is done, EV equals PV, so SPI returns to 1.0 even for a late project. SV is in dollars. Check the dates and the critical path for real schedule slip."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: earned value",
        "tier": "more",
        "ol": [
          "**They ask:** What is earned value, and what do CPI and SPI tell you? **You say:** Earned value is the budget of the work actually done. CPI = EV / AC and SPI = EV / PV, and below 1.0 means over budget or behind plan. In the worked example, a CPI of 0.80 means each dollar spent bought 80 cents of planned work.",
          "**Then:** Which estimate at completion would you report? **You say:** BAC / CPI, $625,000 here, if the cause of the overrun will continue. AC + (BAC - EV) / (CPI x SPI), about $669,444, if being late also costs money. A bottom-up estimate if the plan for the rest has changed. I give the range and say which assumption each one makes.",
          "**Then:** What does TCPI tell you? **You say:** The cost efficiency the remaining work must reach. Here (500,000 - 180,000) / (500,000 - 225,000) is about 1.16, against a CPI of 0.80 so far. That gap says the budget will not hold, so I report a new estimate at completion instead of promising the budget.",
          "**Then:** What exactly did you do with earned value? **You say:** Only your own part, such as setting the earned value method for each work package, collecting progress from the control account managers each month, or taking each control account below a CPI of 0.90 to the project manager with its cause and a fix."
        ]
      },
      {
        "part": "deep",
        "h": "Measuring EV honestly",
        "table": {
          "head": [
            "Method",
            "How EV is earned",
            "Fits"
          ],
          "rows": [
            [
              "Fixed formula (0/100, 50/50)",
              "Set share at start, the rest at finish",
              "Short work packages, receipt of material"
            ],
            [
              "Weighted milestones",
              "Value assigned to each observable milestone",
              "Longer packages with tangible interim results"
            ],
            [
              "Percent complete",
              "Estimate of work done",
              "Only with objective, countable evidence"
            ],
            [
              "Physical measurement",
              "Units done, such as cable laid or racks installed",
              "Repetitive physical work"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Contingency reserve and management reserve",
        "tier": "more",
        "table": {
          "head": [
            "Term",
            "PMI meaning",
            "GAO meaning"
          ],
          "rows": [
            [
              "Contingency reserve",
              "Time or money inside the schedule or cost baseline, for identified risks with planned responses",
              "Contingency: funds held at or above the government program office for unknown unknowns"
            ],
            [
              "Management reserve",
              "Time or money held outside the baseline, for unforeseen work within scope",
              "Budget for known unknowns, such as unanticipated in-scope effort, held outside the PMB"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "PMI's terms are the ones most PMP-trained interviewers use. In GAO guidance, management reserve becomes part of the PMB once it is allocated to work, and it cannot be used to offset existing cost variances. The DOJ guide uses contingency reserve for the reserve the department holds. Ask which definitions your employer uses."
      },
      {
        "part": "deep",
        "trap": "Moving reserve into an overrun account to bring its CV back to zero before a review. That hides real performance. Report the variance and its cause; reserve funds unplanned work ahead, not past overruns."
      },
      {
        "part": "deep",
        "h": "When the money changes: a cut, an overrun, the reserve",
        "tier": "more",
        "table": {
          "head": [
            "Situation",
            "First step",
            "Options to put to the sponsor"
          ],
          "rows": [
            [
              "The budget is cut in the middle of the project",
              "Re-forecast what the remaining work will cost and compare it with the new budget",
              "Cut or defer scope, ranked by the value it gives; phase the work so part ships now and the rest when funded; stretch the dates to lower the monthly spend, which can raise the total. Then re-baseline through change control and log the new risks"
            ],
            [
              "On schedule but over budget, and the sponsor holds the date",
              "The estimate at completion, the variance at completion and the cause",
              "Use reserve if this is a risk it was held for; cut or phase scope that the goal does not need now; ask for more funds. Each option with its cost, date and risk, and one recommendation"
            ],
            [
              "The reserve is being used up",
              "Compare the reserve left with the risk left and the work left",
              "Release reserve only for named risks in the register, with an approver agreed in advance, and log every draw. If it is going faster than the work, say so now. The worked example is in Contingency drawdown from exposure, in Cost forecasting, billing and month-end"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Follow-up chain: budget changes",
        "tier": "more",
        "ol": [
          "**They ask:** You are on schedule but over budget, and the sponsor wants the date held. What do you do? **You say:** First the numbers: the estimate at completion, the variance at completion and the cause. With a CPI of 0.80 on a $500,000 budget, the estimate is about $625,000, so $125,000 over. Then the options.",
          "**Then:** Which options would you put to the sponsor? **You say:** Two or three, each with cost, date and risk: use reserve if this is a risk it was held for, cut or phase scope that the goal does not need now, or add funds. I recommend one and ask for a decision by a date.",
          "**Then:** A cost code is trending over. When do you tell leadership? **You say:** As soon as it crosses the agreed threshold, not at month end. I re-estimate that code's cost to complete, find the cause, and bring the new forecast with it.",
          "**Then:** How do you keep the contingency from being spent too early? **You say:** Each month I compare the reserve left with the risk left and the work left. It is released only for named risks, by the agreed approver, and every draw is logged. If 60 percent is gone at 45 percent complete, I raise it before it runs out."
        ]
      },
      {
        "part": "deep",
        "h": "The cost baseline",
        "tier": "less",
        "p": "The **performance measurement baseline (PMB)** is the time-phased budget that performance is measured against: control account budgets plus undistributed budget. PMB plus management reserve gives the total allocated budget. These terms matter mostly in government earned value work."
      },
      {
        "part": "deep",
        "h": "Choosing KPIs",
        "ul": [
          "**Leading** indicators measure the preventive work that drives results, such as readiness checks done two weeks ahead. **Lagging** indicators count what already happened, such as missed cutovers.",
          "Check who controls each input. GAO found VA wait times were unreliable partly because some schedulers changed the desired date based on open slots, which shortened reported waits. Start clocks from timestamps the measured team cannot change, and audit samples.",
          "Match the measure to the data. Percentage errors such as MAPE are undefined at zero and extreme near zero, so low-volume parts dominate. Scaled errors such as MASE compare accuracy across parts of different volume; MAE cannot, because it is in units.",
          "Watch utilization targets. In a simple M/M/1 queue, time in system is 1 / (mu - lambda), so pushing utilization toward 100% makes waits grow without bound."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Profit and loss on a services project",
        "tier": "less",
        "ul": [
          "**Revenue** is what the client pays: a fixed price, hours times billing rates, or milestone payments. Approved change orders add revenue; work done without one is cost with no revenue.",
          "**Cost** is labor at cost rates, subcontractors, materials and travel.",
          "**Margin** = (revenue - cost) / revenue. $1,000,000 of revenue and $780,000 of forecast cost give a 22% margin. If the cost to complete grows by $50,000, the margin falls to (1,000,000 - 830,000) / 1,000,000 = 17%.",
          "Margin erodes through change work done before a change order is signed, scope creep on a fixed price, rework, and, on time and materials work, hours that cannot be billed. A falling expected profit is called fade; the monthly review of it is in Cost forecasting, billing and month-end.",
          "Each month, forecast revenue, cost and margin at completion against the plan, and explain each move, the same way as a cost report."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What do CPI and SPI tell you?** They compare the work done with the plan and with the cost. Earned value is the budget for the work actually finished. CPI is earned value divided by actual cost, so 0.8 means each dollar spent bought 80 cents of planned work. SPI is earned value divided by planned value, so 0.9 means we have done 90 percent of the work planned by now. Below 1.0 is unfavorable for both. Then I forecast: budget at completion divided by CPI, if the cause will continue. I give a range, because CPI times SPI gives a higher estimate when we are also behind. I also check the real dates on the critical path, because SPI returns to 1.0 at the end even on a late job. Then I find the cause and the fix."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Planned value (PV)**: the budget for the work scheduled by the status date.",
          "**Earned value (EV)**: the budget for the work actually done.",
          "**Actual cost (AC)**: what the work done cost.",
          "**CPI** (cost performance index): EV / AC. Below 1.0 means over budget for the work done.",
          "**SPI** (schedule performance index): EV / PV. Below 1.0 means behind plan.",
          "**EAC** (estimate at completion): the forecast total cost; BAC / CPI if today's efficiency continues.",
          "**Contingency reserve (PMI)**: time or money inside the baseline for identified risks.",
          "**Management reserve (PMI)**: time or money outside the baseline for unforeseen work within scope."
        ]
      },
      {
        "part": "deep",
        "h": "Utilization and waiting",
        "code": "Service rate mu = 10 per day, M/M/1, W = 1 / (mu - lambda)\n\nArrivals  Utilization  Avg time in system\n  5.0        50%         0.2 days\n  8.0        80%         0.5 days\n  9.0        90%         1.0 days\n  9.5        95%         2.0 days\n  9.9        99%        10.0 days",
        "tier": "skip"
      },
      {
        "part": "deep",
        "h": "Supply planning math",
        "code": "Reorder point (ROP) = expected lead-time demand + safety stock\nSafety stock        = z x std dev of lead-time demand\n\nDemand 40 units/day, lead time 10 days (fixed)\nStd dev of lead-time demand = 30 units, 95% cycle service (z = 1.65)\n\nExpected lead-time demand = 40 x 10   = 400 units\nSafety stock              = 1.65 x 30 = 49.5, round up to 50\nROP                       = 400 + 50  = 450 units\n\nRamp check: 1,200 servers must be installed by week 12.\nInstalls can run in weeks 5 to 12 = 8 weeks.\nRequired rate = 1,200 / 8 = 150 servers per week.\nWith a 4-week supplier lead time, the order for week 12\ninstalls must be placed by week 8.",
        "tier": "skip"
      },
      {
        "part": "deep",
        "tip": "Safety stock covers variable lead times as well as variable demand. A longer but reliable lead time can need less safety stock than a shorter, erratic one."
      }
    ],
    "check": [
      {
        "q": "PV = $100,000, EV = $90,000, AC = $120,000. Is the project ahead or behind, and over or under budget?",
        "a": "SV = -$10,000, so behind plan; CV = -$30,000, so over budget. SPI = 0.90 and CPI = 0.75."
      },
      {
        "q": "Why can management reserve not be used to clear an existing cost variance?",
        "a": "Reserve funds unplanned in-scope work ahead. Using it to cancel a past variance hides real performance, and GAO says it cannot be used that way."
      },
      {
        "q": "In PMI's terms, where do contingency reserve and management reserve sit?",
        "a": "Contingency reserve is inside the cost or schedule baseline, for identified risks with planned responses. Management reserve is outside the baseline, for unforeseen work within scope. GAO also keeps management reserve outside the baseline, but for known unknowns within the contract, and calls the government's money for unknown unknowns contingency."
      }
    ],
    "sources": [
      {
        "title": "GAO Cost Estimating and Assessment Guide (GAO-20-195G)",
        "url": "https://www.gao.gov/assets/gao-20-195g.pdf",
        "why": "EVM terms, indexes, EAC methods, EV measurement methods, management reserve"
      },
      {
        "title": "DOJ IT Investment Baseline Management Guide",
        "url": "https://www.justice.gov/media/736701/dl",
        "why": "PMB definition, contingency reserve and management reserve, total allocated budget, TCPI"
      },
      {
        "title": "OSHA: Using leading indicators",
        "url": "https://www.osha.gov/leading-indicators",
        "why": "Leading versus lagging indicators"
      },
      {
        "title": "GAO-13-130: VA outpatient wait times",
        "url": "https://www.gao.gov/products/gao-13-130",
        "why": "How an input the measured staff control made a wait-time measure unreliable"
      },
      {
        "title": "Forecasting: Principles and Practice (3rd ed.), Evaluating point forecast accuracy",
        "url": "https://otexts.com/fpp3/accuracy.html",
        "why": "MAE, MAPE, the problems with percentage errors, scaled errors"
      },
      {
        "title": "MIT 2.854: M/M/1 queue notes",
        "url": "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf",
        "why": "Utilization and time in system"
      },
      {
        "title": "University of Iowa: Reorder point lecture slides",
        "url": "https://user.engineering.uiowa.edu/~dbricker/Lecture_Slides/Reorder_Point.pdf",
        "why": "Reorder point, safety stock, service level, lead-time variability"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "PMI definitions, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      }
    ]
  },
  {
    "id": "pm-risk",
    "title": "Risk, issues and change control",
    "roles": [
      "pm"
    ],
    "topics": [
      "risk"
    ],
    "order": 7,
    "from": "pm-prep/data/guide-*.js#risk",
    "sub": "How to log, score and respond to risks, when a risk becomes an issue, and how changes and decisions are controlled and recorded. More important for every job in this family.",
    "summary": [
      "A risk may happen; an issue has happened or is certain. Keep both, plus assumptions and dependencies, in one RAID log with an owner on every line.",
      "Write each risk as cause, event and consequence, score it with the team's probability and impact scale, and give it a trigger and a planned response.",
      "Threat responses are avoid, transfer, mitigate, accept and escalate; opportunity responses are exploit, share, enhance, accept and escalate. Transfer never removes all responsibility.",
      "Changes to a baseline go through a change request and an authorized decision, and every major decision and incident is recorded so the team learns from it without blame."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you manage risk on a program?",
        "p": "I keep one RAID log, which lists risks, assumptions, issues and dependencies, each with one owner, and we review it in every status meeting. I write each risk as cause, event and consequence, and the team scores its probability and impact. Each high risk gets a trigger, which is the sign to act, and a planned response. When a trigger fires, the owner runs the response and the risk becomes an issue.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A risk may happen, while an issue has happened or is certain.",
          "The responses to a threat are avoid, transfer, mitigate, accept and escalate.",
          "I set the trigger on an early sign, such as shrinking float or a vendor missing its interim milestones.",
          "I plan the contingency in advance, so the switch is a decision we already made.",
          "We agree escalation rules in advance, such as any risk that would move a milestone by more than a week goes to the steering group within one business day."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How does your change control process work?** A written request, then the impact on scope, schedule, cost, resources and quality. The sponsor or change board decides. I record it, update the baseline and tell the people affected.",
          "**A director asks for a change in the hallway. What do you say?** I log it and say when the impact will be ready. I don't say yes or no on the spot, because informal changes are how scope creeps.",
          "**A stakeholder wants to skip a compliance control to hit the date. What do you do?** I keep the control and offer a faster path, such as starting the evidence earlier. An exception goes in writing to the person who owns that risk.",
          "**How do you know a risk response worked?** The trigger measure recovers and the score drops. Then I lower or close the risk and record what we learned.",
          "**How do you review an incident without blame?** I assume people acted reasonably on what they knew. I look for several contributing factors, and each finding becomes an action with an owner and a due date."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"We accepted the risk, so we can forget it.\" Accepting is not ignoring. The risk stays in the register and is tracked, and it may have a contingency reserve.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Five experts rated it, and the average likelihood is 2.4.\" On a scale of levels 1 to 5, a fraction suggests more precision than the scale has. Agree on one level and record the data behind it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The root cause was human error.\" Treat that as a prompt to ask why the error was possible. Look for gaps in the system and the process.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "The RAID log",
        "p": "A RAID log keeps the four things that most often move a plan in one place. Review it in status meetings, not only at kickoff. The test for each line is timing and certainty: a risk is a future event that may not happen, while an issue is already affecting progress.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "What goes in each part",
        "table": {
          "head": [
            "Entry",
            "What it is",
            "Data center example",
            "What you do with it"
          ],
          "rows": [
            [
              "Risk",
              "A possible future event that would affect objectives",
              "The fiber carrier may miss its handoff date",
              "Score it, assign an owner, set a trigger and a response"
            ],
            [
              "Assumption",
              "A condition the plan relies on that is not yet confirmed",
              "The landlord approves roof penetration by May 15",
              "Give it an owner who validates it; if it proves false, it becomes a risk or an issue"
            ],
            [
              "Issue",
              "A problem that is already affecting progress",
              "Staging network down for 2 days, blocking burn-in",
              "Assign an owner, severity and next update; act now"
            ],
            [
              "Dependency",
              "Work that waits on another team, vendor or approval",
              "Racks wait on cold-aisle containment",
              "Track the date and the other owner; watch it as a source of risk"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "The risk register",
        "ul": [
          "**Statement**: the event and its consequence, plus the cause when known. An if-then form keeps them apart. Leave the mitigation out of the statement.",
          "**Owner**: one named person who monitors the risk.",
          "**Trigger**: the sign that the risk is becoming an issue or needs action, for example \"CPI below 0.90\".",
          "**Probability and impact**: levels from the team policy, and the score.",
          "**Response**: the strategy, the actions, the response owner and the expected result.",
          "The DoD guide lists similar fields: statement, likelihood, consequence, mitigation, owner, schedule link and expected closure date."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Scoring",
        "p": "One open textbook scale uses probability levels 0.05, 0.10, 0.30, 0.50 and 0.70 and impact levels 0.10 to 0.90. The score is probability times impact: 0.50 x 0.70 = 0.35. Bands such as green up to 0.15, orange 0.16 to 0.40 and red 0.41 and above sort the register. If your scale is ordinal (levels 1 to 5), the DoD guide warns against fractional scores such as 2.4, which suggest more precision than the scale has.",
        "tier": "less"
      },
      {
        "part": "deep",
        "trap": "Averaging the ratings of five experts into a 2.4 likelihood looks rigorous but is not. Agree on one level and record the data behind it."
      },
      {
        "part": "deep",
        "h": "Putting numbers on risk",
        "tier": "less",
        "ul": [
          "**Expected monetary value (EMV)**: probability times cost impact. PMI defines EMV as the estimated value of an outcome expressed in money. A 30% chance of a $200,000 redesign has an EMV of $60,000. Add up the EMVs of the open risks and compare the total with the reserve left.",
          "**A schedule range**: a Monte Carlo simulation runs the schedule many times with ranges on durations and risks, and gives a date for each level of confidence. GAO describes choosing a finish date with, for example, a 70 percent chance of being met. For an 80 percent target, the schedule contingency is the gap between the 80th percentile date and the schedule's own finish date, and the program manager holds it and releases it through change control.",
          "**Leading indicators**: measures that move before the risk happens, such as float shrinking on a near-critical path, a vendor missing its interim milestones, or open RFIs getting older. Set the trigger on one of them, so you act on the early sign and not on the miss."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: risk",
        "tier": "more",
        "ol": [
          "**They ask:** How do you track risks before they hit the critical path? **You say:** One RAID log. Each risk has an owner, a score, a trigger and a planned response, and I link it to the activities it would hit. We review it in every status meeting.",
          "**Then:** How do you put numbers on a risk? **You say:** Probability times impact on the team's scale to rank them. For the large ones, the expected cost, for example a 30% chance of $200,000 is $60,000, and a schedule range from a Monte Carlo run, so the reserve matches the risk.",
          "**Then:** Early data says a launch is in danger. What do you do? **You say:** I act on the trigger, not on the miss: the owner runs the planned response, and I tell the sponsor with the options and the dates. If it has happened, it moves to the issue log.",
          "**Then:** How do you know the response worked? **You say:** The trigger measure recovers and the score drops. Then I lower or close the risk and record what we learned."
        ]
      },
      {
        "part": "deep",
        "h": "Responses to threats",
        "table": {
          "head": [
            "Response",
            "What it does",
            "Example"
          ],
          "rows": [
            [
              "Avoid",
              "Removes the source of the risk by taking another path",
              "Use the qualified power unit instead of a new discounted model"
            ],
            [
              "Transfer",
              "Shifts ownership or cost to another party",
              "Insurance, warranty, fixed-price contract with late penalties"
            ],
            [
              "Mitigate",
              "Keeps the activity and lowers probability or impact",
              "Burn-in test a sample of servers at the dock"
            ],
            [
              "Accept",
              "Takes no action now but tracks the risk; may hold a contingency reserve",
              "Keep a 2-day buffer for a low-impact signage delay"
            ],
            [
              "Escalate",
              "Hands a threat outside the project manager's control to a higher authority",
              "A resource conflict with another project goes to the sponsor"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "p": "Opportunities mirror these. Exploit makes the opportunity certain, for example by moving crews to earn an early-finish bonus. Share partners with a party that can capture it. Enhance raises its probability or impact without guaranteeing it. Accept does nothing. The DoD guide uses the words pursue now, defer, reevaluate and reject for the same decision."
      },
      {
        "part": "deep",
        "trap": "Treating transfer as \"gone\". A contract can move most of the financial risk, but schedule and performance risk cannot be fully transferred, so the risk stays in the register and is monitored. Accepting a risk is not ignoring it either: many programs call it a watch item."
      },
      {
        "part": "deep",
        "h": "When a risk becomes an issue",
        "p": "When the trigger fires, the owner carries out the planned response and the item moves to the issue log. An issue is characterized by its consequence, not its probability. Issues can also appear with no prior risk, and they can create new risks. Plan the contingency in advance, so the switch is a decision you already made.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Change control",
        "ol": [
          "Submit a change request: what changes, why now, the requester and the owner.",
          "Assess the impact on scope, schedule, cost, resources and quality.",
          "Decide: approve, reject, defer, or swap scope. A change control board, or the sponsor on smaller projects, makes the call. Board members must be able to commit the teams they represent.",
          "Record the decision: who approved it, when and why.",
          "Update the baseline and the plan, then tell the people affected."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "p": "A change that touches an external interface, such as a power feed shared with a tenant, must be coordinated with and approved by every affected stakeholder, not only your own board."
      },
      {
        "part": "deep",
        "h": "Escalation thresholds",
        "p": "Agree in advance what goes up and when: for example, any risk that would move a milestone by more than a week goes to the steering group within one business day. The UK Orange Book asks for clear processes to bring significant issues to leaders quickly, with agreed triggers, and for escalation based on agreed criteria.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Follow-up chain: change control and escalation",
        "tier": "more",
        "ol": [
          "**They ask:** Walk me through your change control process. **You say:** A written request: what changes, why now, and who asks. I assess its effect on scope, schedule, cost, resources and quality. The sponsor or the change board approves, rejects, defers or swaps scope. I record who decided and why, update the baseline and tell the people affected.",
          "**Then:** A director asks for a change in the hallway. **You say:** I log it and say when the impact will be ready, without a yes or no on the spot. Informal changes are how scope creeps.",
          "**Then:** A risk has happened. What changes? **You say:** It moves to the issue log, and the owner runs the response we planned. It is now judged by its consequence, not its probability, and it may create new risks.",
          "**Then:** When do you escalate? **You say:** On thresholds agreed in advance, for example anything that would move a milestone by more than a week goes to the steering group within one business day, with options and a recommendation."
        ]
      },
      {
        "part": "deep",
        "h": "Controls and compliance in the plan",
        "tier": "more",
        "ul": [
          "**Treat each control as a requirement**: give it an owner, the evidence it needs and the gate it blocks. PMI's PMP outline of July 2026 asks a project manager to confirm the compliance requirements, such as security, health and safety and regulation, and to measure how far the project complies.",
          "**Put the reviews in the schedule** as activities with durations and predecessors. A security review or a sign-off often sits on the critical path, so it cannot be a checkbox in the last week.",
          "**Federal systems**: NIST's Risk Management Framework (SP 800-37) builds security and privacy into the system development life cycle in seven steps: prepare, categorize the system, select, implement and assess the controls, authorize the system, then monitor it. The authorization is a milestone that go-live depends on, so plan its evidence early.",
          "**Data quality**: agree the checks before the data moves, such as record counts, totals and a sample of records compared by hand, and name the person who signs.",
          "**If someone wants to skip a control** to hit a date: keep the control and offer a faster path, such as starting the evidence earlier or adding a reviewer. An exception goes in writing to the person who owns that risk."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: compliance",
        "tier": "more",
        "ol": [
          "**They ask:** How do you balance fast delivery with regulatory requirements and data quality controls? **You say:** The control is a requirement, not an obstacle. I give each one an owner, plan its evidence and sign-off as tasks in the schedule, and find speed elsewhere, for example by starting the evidence early.",
          "**Then:** Which security and compliance checks go into the plan? **You say:** For each control: who owns it, what evidence it needs, when it is reviewed, and which gate it blocks. On a federal system that includes the security assessment and the authorization before go-live.",
          "**Then:** A stakeholder wants to skip a control to hit the date. **You say:** I keep the control and offer a faster path. If they still want an exception, it goes in writing to the person who owns that risk; it is not mine to waive.",
          "**Then:** How do you know the data is good enough to ship? **You say:** Checks agreed in advance, such as record counts, totals and a sample compared by hand, and a named owner who signs them off."
        ]
      },
      {
        "part": "deep",
        "h": "Decision log and lessons learned",
        "p": "A decision record states the decision, who decided and who was consulted, the alternatives and the reasoning, so settled questions are not reopened without new facts. Lessons learned are captured throughout the project and applied at the start of new work, not only written at closeout.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Blameless review",
        "ul": [
          "Assume people acted reasonably on what they knew; look for the system and process gaps.",
          "Look for several contributing factors, not one root cause.",
          "Treat \"human error\" as a prompt to ask why the error was possible.",
          "Turn each finding into a tracked action with an owner and a due date.",
          "Review near misses too, and share lessons across teams."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you manage risk on a program?** I keep one RAID log: risks, assumptions, issues and dependencies, each with one owner. I write each risk as cause, event and consequence, for example: if the generator misses its factory test, commissioning slips two weeks. The team scores probability and impact on an agreed scale. Each high risk gets a trigger, the sign to act, and a planned response: avoid, transfer, mitigate, accept or escalate. We review the log in every status meeting, not only at kickoff. When a trigger fires, the owner runs the response and the risk becomes an issue. Changes to the baseline go through a change request and an authorized decision. We also agree escalation rules in advance, so a risk that would move a milestone by more than a week reaches the sponsor within a day."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**RAID log**: one list of risks, assumptions, issues and dependencies, each with an owner.",
          "**Risk**: a future event that may happen and would affect objectives.",
          "**Issue**: a problem that has happened or is certain.",
          "**Trigger**: the sign that a risk is about to happen or needs action.",
          "**Risk response**: the plan for a threat: avoid, transfer, mitigate, accept or escalate.",
          "**Contingency plan**: the action planned in advance, carried out when the trigger fires.",
          "**Change request**: a formal proposal to change the baseline, decided by an authorized person or board.",
          "**Escalation threshold**: an agreed rule for what goes to leaders, and how fast."
        ]
      }
    ],
    "check": [
      {
        "q": "A vendor confirms a delivery will be 3 weeks late. Is this a risk or an issue, and what do you do?",
        "a": "It is an issue, because it is certain. Log it with an owner and severity, carry out the planned contingency if one exists, and assess new risks it creates."
      },
      {
        "q": "Your sponsor wants to close a risk after signing a fixed-price contract. What do you say?",
        "a": "Transfer moves cost but not all of the schedule and performance risk. Keep the risk open and monitored."
      },
      {
        "q": "What are the steps of change control?",
        "a": "Request, impact assessment, decision by the authorized person or board, record of the decision, and update of the baseline and plan."
      },
      {
        "q": "A risk has a 30% chance of costing $200,000. What is its expected monetary value, and what is it used for?",
        "a": "$60,000. Added to the EMVs of the other open risks, it shows whether the reserve left covers the risk left."
      }
    ],
    "sources": [
      {
        "title": "DoD Risk, Issue, and Opportunity Management Guide (2023)",
        "url": "https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf",
        "why": "Definitions of risk, issue and opportunity; risk statements; ordinal scoring; accept, avoid, transfer, control"
      },
      {
        "title": "Project Management (Oguz), 10.3 Identifying Risks",
        "url": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-3-identifying-risks/",
        "why": "Risk register fields and triggers"
      },
      {
        "title": "Project Management (Oguz), 10.4 Risk Assessment",
        "url": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-4-risk-assessment/",
        "why": "Probability and impact scales and bands"
      },
      {
        "title": "Project Management (Oguz), 10.5 Risk Responses",
        "url": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-5-developing-and-implementing-risk-responses/",
        "why": "Threat and opportunity responses, contingency plans"
      },
      {
        "title": "Atlassian: How to create a RAID log",
        "url": "https://www.atlassian.com/agile/project-management/raid-log",
        "why": "What each RAID entry means"
      },
      {
        "title": "Atlassian: Scope creep",
        "url": "https://www.atlassian.com/work-management/project-management/scope-creep",
        "why": "A simple change control process"
      },
      {
        "title": "NASA Systems Engineering Handbook 6.5 Configuration Management",
        "url": "https://www.nasa.gov/reference/6-5-configuration-management/",
        "why": "Change control boards and external interfaces"
      },
      {
        "title": "UK Government: The Orange Book",
        "url": "https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts",
        "why": "Escalation triggers, treatment options, lessons"
      },
      {
        "title": "GitLab Handbook: Making decisions",
        "url": "https://handbook.gitlab.com/handbook/leadership/making-decisions/",
        "why": "What a documented decision contains"
      },
      {
        "title": "AWS Well-Architected OPS07-BP01 Perform post-incident analysis",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
        "why": "Blameless review practice"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "Expected monetary value and Monte Carlo simulation, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      },
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Schedule risk analysis, confidence levels and schedule contingency"
      },
      {
        "title": "PMI: PMP Examination Content Outline, July 2026",
        "url": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf?rev=af7ae1c6006f43009fee4f613a350f9b",
        "why": "Plan and manage project compliance, among the exam tasks"
      },
      {
        "title": "NIST SP 800-37 Rev. 2: Risk Management Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/37/r2/final",
        "why": "Security built into the system development life cycle: prepare, categorize, select, implement, assess, authorize, monitor"
      }
    ]
  },
  {
    "id": "pm-stakeholders",
    "title": "Stakeholders, communication and status reporting",
    "roles": [
      "pm"
    ],
    "topics": [
      "stakeholders"
    ],
    "order": 8,
    "from": "pm-prep/data/guide-*.js#stakeholders",
    "sub": "Who to engage and how, what a good status report contains, and how to get decisions made without formal authority. More important for every job in this family.",
    "summary": [
      "Map stakeholders by power and interest, then set the level, cadence and channel of communication for each group.",
      "A status report leads with the status and the bottom line, then what changed, risks and asks, and next milestones with owners and dates.",
      "Each task has one accountable person and each decision has one decider; name them before the meeting.",
      "Escalate early and cleanly when teams cannot agree: why it matters, facts, what you tried, what you need, and no surprises."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A milestone will slip. How do you tell the leaders?",
        "p": "I tell them early, in writing, and with options. I change the status to at risk as soon as I know, and the first sentence gives the bottom line, such as the new date and what would prevent it. Then I give the facts, two or three options with cost and time, and the one I recommend. I end with the decision I need, from whom and by when.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I change the status as soon as I know, because a late red costs more trust than an early at risk.",
          "The first sentence of a decision request has the ask, the amount, the deadline and the consequence of no decision.",
          "I tell the people closest to the problem before I escalate, so nobody is surprised.",
          "Before the meeting, I name the one person who will make the decision.",
          "After the decision I record it, update the plan through change control, and keep reporting against it."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you influence a team you do not manage?** I build the case in their terms, with data. If we still disagree on a serious trade-off, I escalate to the leader we share.",
          "**What makes a good escalation?** It says why it matters to that leader, the relevant details, what I tried and what I need. The people involved hear it from me first.",
          "**Several priorities are due at once. How do you rank them?** By impact, urgency and the critical path. Work that moves the finish date or blocks other teams goes first. I share the ranking so everyone uses the same order.",
          "**A teammate you do not manage keeps missing dates. When do you bring in their manager?** When a small step we agreed is missed and the plan is at risk. I tell the person first, then give the manager the facts and the effect on dates.",
          "**A stakeholder asks for extra scope. What do you say?** I don't say yes or no on the spot. I log it, estimate the impact and offer trade-offs: move the date, swap other scope, or defer it."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I kept it green because the team was still trying.\" Leaders then hear too late to act. Report a significant problem while there is still time to decide.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I agreed in the hallway and will file the paperwork later.\" Informal changes are a main source of scope creep. Log the request and estimate its impact before anyone agrees.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Two leaders both wanted to be first, so I picked one.\" That is not yours to decide. Show the trade-off and take it to the leader they share.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Stakeholder analysis",
        "p": "A power/interest grid places each stakeholder by how much authority they have over the project and how much they care about its outcome. The quadrant sets the engagement strategy. Review it as people and priorities change.",
        "tier": "more"
      },
      {
        "part": "deep",
        "table": {
          "head": [
            "Quadrant",
            "Strategy",
            "Example"
          ],
          "rows": [
            [
              "High power, high interest",
              "Manage closely",
              "Sponsor, program director"
            ],
            [
              "High power, low interest",
              "Keep satisfied",
              "Regulator or inspector who signs off"
            ],
            [
              "Low power, high interest",
              "Keep informed",
              "End users, site operations staff"
            ],
            [
              "Low power, low interest",
              "Monitor without excess communication",
              "General public, distant teams"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Communication plan",
        "p": "For each person or team, write down what they need, how often and through which channel. Contributors need frequent, work-item detail and the in-the-weeds decisions. Beneficiaries such as leaders, partner teams and sponsors need less frequent, high-level updates: what the project is, goals and milestones, current status, and recent decisions that affect them.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Teams in other time zones and locations",
        "tier": "more",
        "ul": [
          "**Write it down in one place.** Decisions, status and owners go where everyone can read them, so nobody waits for a meeting to learn what was decided.",
          "**Use the overlap hours for what needs talk**, and rotate the meeting time so the same team does not always meet at night. GitLab's handbook says to check every participant's time zone before scheduling, to consider recording meetings that span time zones, and, when a meeting falls outside some people's hours, to consider leaving its decisions open for 24 to 48 hours so they can add their view.",
          "**End each location's day with a handoff note**: what was done, what is blocked, what the next location should pick up, and who to ask.",
          "**Onshore and offshore teams**: give each location whole pieces of work with one owner, not halves of a task; agree how fast each side answers; keep one plan and one board for both.",
          "**Spread critical news the same way every time**: a short written note first to the people it affects, then the wider list, with the decision or the ask in the first line."
        ]
      },
      {
        "part": "deep",
        "h": "Status report structure",
        "ol": [
          "**Status and bottom line**: on track, at risk or off track, and the one sentence a reader must know.",
          "**What changed** since the last report.",
          "**Risks, blockers and asks**: what you need from readers and by when.",
          "**Next milestones** with owners and dates."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Sample weekly status",
        "code": "Hall 3 expansion: weekly status, May 12\nStatus: AT RISK (was ON TRACK)\nBottom line: go-live slips from June 2 to June 16 unless\n  we approve $40,000 for temporary cooling by Fri May 16.\n\nWhat changed\n- Chiller vendor moved delivery from May 20 to June 10.\n- Power energized and tested on May 9 (milestone met).\n\nRisks and asks\n- ASK (VP Infra): approve temporary cooling, $40,000, by May 16.\n- RISK: fire sign-off depends on chiller test; owner: site lead.\n\nNext milestones\n- May 19  Temporary cooling installed (owner: facilities)\n- May 23  Fire marshal inspection (owner: site lead)\n- June 2  Customer go-live (owner: PM)\n\nColor rule: GREEN = all milestones on plan. AT RISK = a milestone\nslips without a decision or help. OFF TRACK = a milestone will slip\neven with help.",
        "tier": "more"
      },
      {
        "part": "deep",
        "tip": "Write the color rule into the report template. When every PM uses the same rule, leaders can compare projects and trust a green."
      },
      {
        "part": "deep",
        "h": "Writing for executives",
        "p": "Federal plain language guidance says to start with your purpose and the bottom line, put the most important information first, and move background toward the end. For a decision request, the first sentence carries the ask, the amount, the deadline and the consequence of no decision.",
        "tier": "more"
      },
      {
        "part": "deep",
        "trap": "Keeping a project green \"because the team is still trying\". Significant problems should reach decision makers quickly through agreed triggers, while there is still time to act. A late red costs more trust than an early at risk."
      },
      {
        "part": "deep",
        "h": "RACI and decision roles",
        "ul": [
          "RACI: Responsible does the work, Accountable has the final say, Consulted gives input before, Informed hears after.",
          "Exactly one A per task. Two A entries on a row is a defect: pick one and move the other to R or C.",
          "Limit R and C. Too many Rs blur ownership; too many Cs bring conflicting opinions.",
          "DACI names a Driver who runs the decision, one Approver who decides, Contributors who advise, and people to Inform.",
          "At GitLab, a DRI (directly responsible individual) owns a decision after consulting others; collaboration is not consensus."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Follow-up chain: status and decisions",
        "tier": "more",
        "ol": [
          "**They ask:** How do you report status to executives? **You say:** The bottom line first: on track, at risk or off track, with the one sentence they must know. Then what changed, the risks and the asks with dates, and the next milestones. A decision request opens with the ask, the amount, the deadline and the cost of no decision.",
          "**Then:** Your project is green, and today you learn a date will slip. **You say:** I change the status now and say what happened, what it does to the dates and what I need. A late red costs more trust than an early at risk.",
          "**Then:** Two leads both think they own a decision. **You say:** I name one accountable person on the RACI, with the other consulted, and get the sponsor to confirm it. A row with two As is a defect.",
          "**Then:** How do you tailor communication to different stakeholders? **You say:** By power and interest: manage the sponsor closely, keep end users and site operations informed, and keep a regulator or inspector who signs off satisfied with short, timely updates. I review the map when people or priorities change."
        ]
      },
      {
        "part": "deep",
        "h": "Running a meeting that decides",
        "ol": [
          "Before: name the decision, the one approver, the contributors and the due date.",
          "Share an agenda with the options and the data, so people prepare in writing.",
          "In the meeting: confirm the options, hear contributors, and have the approver decide or set a date to decide.",
          "After: write the decision, the owners and the dates in the notes and the decision log."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Influence without authority and team conflict",
        "p": "Program managers rarely manage the teams they depend on. Build the case in the other team's terms, with data. If two teams still disagree and a serious trade-off is needed, escalate to the leader they share. GitLab's handbook says a good escalation answers four questions: why it matters to the person you escalate to, the relevant details, what you tried, and what you need. Tell the people involved first, so nobody is surprised. After a decision, people may disagree but still commit.",
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "One person: low performance, low morale, resistance or doubt",
        "tier": "more",
        "table": {
          "head": [
            "Situation",
            "First step",
            "Then"
          ],
          "rows": [
            [
              "A teammate keeps missing dates, and you are not their manager",
              "Talk to them alone: what you see, with dates and what it does to the plan, and ask what is in the way",
              "Agree one small step with a date, and offer help such as pairing or a clearer task. If it is missed and the plan is at risk, tell them first, then give their manager the facts and the effect on the dates"
            ],
            [
              "Someone hurts the team's morale",
              "The same private talk, about the behavior and its effect, not the person",
              "Agree working rules with the whole team and hold everyone to them. PMI's PMP outline lists keeping to common ground rules, and dealing with breaks of them, under managing conflicts"
            ],
            [
              "People resist a change",
              "Find out why: what it costs them and what they fear losing",
              "Involve a few of them early, try it first on real work, lower their cost with training or templates, and measure how many use it. For users who resist a new system at go-live, see Users resist the new system, in Implementation delivery: test, go live, hand over"
            ],
            [
              "A stakeholder doubts your expertise",
              "Listen first and ask what worries them",
              "Show a small proof early, say clearly what you do not know and who does, and deliver what you promised"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "**Your leadership or management style** is the same skill asked directly. Name your style in one line and prove it with one story. PMI's PMP outline describes leading a team as setting expectations, giving the team room to decide, solving problems, speaking for the team, and choosing a leadership style that fits. For example: I make goals and roles clear, let people choose how they do the work, check progress in the open every week, and step in early when a date or the quality is at risk."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a teammate who underperforms",
        "tier": "more",
        "ol": [
          "**They ask:** A teammate keeps missing dates, and you are not their manager. What do you do? **You say:** I talk to them alone first: what I see, with dates and what it does to the plan, and I ask what is in the way. Often it is a blocker or a priority from somebody else.",
          "**Then:** What do you say first? **You say:** Facts and their effect, not a judgment: the test plan was due Tuesday and is still open, and integration starts Monday; what is getting in the way? Then we agree one small step with a date.",
          "**Then:** When do you bring in their manager? **You say:** When the agreed step is missed and the plan is at risk. I tell the person first, then give the manager the facts and the effect on the dates, as a problem to solve, not a complaint.",
          "**Then:** What changed afterward? **You say:** Give the result in numbers: for example, the next three deliveries were on time, or the work moved to someone with the right skill and the date held."
        ]
      },
      {
        "part": "deep",
        "h": "Saying no or negotiating scope",
        "p": "Do not say yes or no to a new request on the spot. Log it, estimate the schedule and cost impact, and offer trade-offs: add it and move the date, swap it for other scope, or defer it. No change should be approved without a trade-off, and the decision is recorded.",
        "tier": "more"
      },
      {
        "part": "deep",
        "trap": "Agreeing to a request in a hallway or chat and planning to \"file the paperwork later\". Informal changes are a main source of scope creep."
      },
      {
        "part": "deep",
        "h": "Ranking competing work",
        "tier": "more",
        "ul": [
          "**Start from the goal and the dates that cannot move.** Work on the critical path, or work that unblocks other teams, comes first. Work with float can wait.",
          "**Weigh impact, urgency and effort.** Ask what each item is worth and what one more week of waiting costs in money, risk or customers. This is called the cost of delay. Do first the items whose delay costs most for the effort they take.",
          "**A new request against repeat bugs**: put numbers on both, such as the hours and tickets the bugs cost each week and the value of the new request. Fixing the cause of a repeat bug often pays back fast, so propose a share of capacity for fixes and let the owner of the priorities decide.",
          "**Make the ranking visible** and let the person who owns the priorities decide: the Product Owner in Scrum, the sponsor in a project. MoSCoW, which sorts scope into must, should, could and won't have, is one way to agree it with stakeholders.",
          "**When two leaders both say first**, do not pick for them. Show the trade-off and take it to the leader they share."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: competing priorities",
        "tier": "more",
        "ol": [
          "**They ask:** Several priorities are due at once. How do you juggle them? **You say:** I rank them by impact, urgency and the critical path: what moves the finish date or blocks other teams goes first. I write the ranking down and share it, so everyone works from the same order.",
          "**Then:** Business wants a new feature, but engineering keeps hitting the same bugs. **You say:** I put numbers on both: the hours and tickets the bugs cost each week, against the value of the feature. Fixing the cause of the repeat bugs often pays back quickly, so I propose a split of capacity and let the product owner decide.",
          "**Then:** When do you bring in other stakeholders? **You say:** As soon as the ranking hurts someone's date. I tell them early and show the trade-off, and if two leaders both need to be first, I take it to the leader they share."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**A milestone will slip. How do you tell the leaders?** Early, in writing, and with options. As soon as I know, I change the status to at risk; I do not keep it green while the team keeps trying. The first sentence carries the bottom line, for example: go-live moves from June 2 to June 16 unless we approve temporary cooling by Friday. Then the facts: what happened and what it does to the critical path. Then two or three options with their cost and time, and the one I recommend. Then the decision I need, from whom and by when. I tell the people closest to the problem before I escalate, so nobody is surprised. After the decision I record it, update the plan through change control, and report against it the same way every week."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Power/interest grid**: places stakeholders by their authority and interest, to choose how to engage each one.",
          "**Communication plan**: what each group needs to hear, how often and through which channel.",
          "**Bottom line first**: the status and the ask go in the first sentence.",
          "**RACI**: Responsible, Accountable, Consulted and Informed, for each task or decision.",
          "**DACI**: Driver, Approver, Contributors and Informed, for one decision.",
          "**DRI** (directly responsible individual): the one person who owns a decision after consulting others.",
          "**Escalation**: taking a disagreement or a blocked decision to the leader both sides share.",
          "**Scope creep**: added work that skips change control."
        ]
      }
    ],
    "check": [
      {
        "q": "A regulator must sign off but rarely engages. Where on the grid, and what strategy?",
        "a": "High power, low interest: keep satisfied, with targeted contact before the decisions they control."
      },
      {
        "q": "Name the four parts of a status report in order.",
        "a": "Status and bottom line, what changed, risks and asks, and next milestones with owners and dates."
      },
      {
        "q": "A RACI row shows two people as A. What do you do?",
        "a": "Agree on one accountable person and move the other to responsible or consulted, so there is one final say."
      },
      {
        "q": "A teammate you do not manage has missed two dates. What is your first step?",
        "a": "A private talk: the facts with dates, what they do to the plan, and what is in the way. Agree one small dated step. Bring in their manager only if that is missed, and tell the person first."
      }
    ],
    "sources": [
      {
        "title": "Project Management (Oguz), 5.2 Stakeholder Analysis",
        "url": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/5-2-stakeholder-analysis/",
        "why": "Power/interest grid quadrants and strategies"
      },
      {
        "title": "Google Project Management: Project Initiation (Coursera syllabus)",
        "url": "https://www.coursera.org/learn/project-initiation-google",
        "why": "Shows that stakeholder analysis, the power grid and RACI are core skills"
      },
      {
        "title": "Atlassian Team Playbook: Stakeholder communications plan",
        "url": "https://www.atlassian.com/team-playbook/plays/stakeholder-communications-plan",
        "why": "Contributors versus beneficiaries, cadence and channels"
      },
      {
        "title": "Atlassian: Project status report",
        "url": "https://www.atlassian.com/agile/project-management/status-report",
        "why": "Elements of a status report"
      },
      {
        "title": "Digital.gov: Organize the information",
        "url": "https://digital.gov/guides/plain-language/principles/organize",
        "why": "Purpose and bottom line first"
      },
      {
        "title": "UK Government: The Orange Book",
        "url": "https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts",
        "why": "Agreed triggers for raising significant issues"
      },
      {
        "title": "Atlassian: RACI chart",
        "url": "https://www.atlassian.com/work-management/project-management/raci-chart",
        "why": "One accountable person per task"
      },
      {
        "title": "Atlassian Team Playbook: DACI",
        "url": "https://www.atlassian.com/team-playbook/plays/daci",
        "why": "Decision roles with one approver"
      },
      {
        "title": "GitLab Handbook: Directly Responsible Individuals",
        "url": "https://handbook.gitlab.com/handbook/people-group/directly-responsible-individuals/",
        "why": "DRI and its link to RACI"
      },
      {
        "title": "GitLab Handbook: Leadership",
        "url": "https://handbook.gitlab.com/handbook/leadership/",
        "why": "Effective escalations"
      },
      {
        "title": "GitLab Handbook: Communication",
        "url": "https://handbook.gitlab.com/handbook/communication/",
        "why": "Agendas, written notes and a single source of truth"
      },
      {
        "title": "Atlassian: Scope creep",
        "url": "https://www.atlassian.com/work-management/project-management/scope-creep",
        "why": "Trade-off options for change requests"
      },
      {
        "title": "GitLab Handbook: All-remote meetings",
        "url": "https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/",
        "why": "Time zones before scheduling, recordings, decisions left open 24 to 48 hours"
      },
      {
        "title": "PMI: PMP Examination Content Outline, July 2026",
        "url": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf?rev=af7ae1c6006f43009fee4f613a350f9b",
        "why": "People domain: manage conflicts and ground rules, lead the project team, choose a leadership style"
      }
    ]
  },
  {
    "id": "pm-delivery",
    "title": "Agile, Scrum and hybrid delivery",
    "roles": [
      "pm"
    ],
    "topics": [
      "delivery",
      "ba"
    ],
    "order": 9,
    "from": "pm-prep/data/guide-*.js#delivery",
    "sub": "Choosing predictive, adaptive or hybrid delivery, program against project, how Scrum and Kanban work, what the metrics mean, and how gates fit around Sprints. The Scrum structure is More important when the posting asks for Scrum.",
    "summary": [
      "Choose predictive when requirements are fixed and uncertainty is low, adaptive when scope is unclear, and hybrid when parts of a program differ.",
      "Scrum has three accountabilities, the Sprint with four events inside it, and three artifacts, each with a commitment: Product Goal, Sprint Goal and Definition of Done.",
      "Kanban limits work in progress and tracks flow: WIP, throughput, work item age and cycle time. Lead time adds the wait before work starts.",
      "Velocity is a planning tool for one team, never a way to compare teams. Gates in a hybrid program check evidence against agreed criteria."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which delivery method do you use, and how do you choose?",
        "p": "I choose by how well the scope is known. When requirements are fixed and the technology is proven, I plan predictively, with a full schedule, a baseline and change control. When users cannot yet say what they need, I work in short cycles with a review at the end of each. Many programs mix both, so the construction keeps milestone gates and the software teams' finished work is evidence at those gates.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Fixed requirements and proven technology fit a predictive plan, such as the fourth copy of an electrical fit-out.",
          "Unclear scope and high uncertainty fit an adaptive method, such as an internal tool for users who cannot yet state their needs.",
          "A hybrid program keeps a fixed schedule for the physical work and runs Sprints, which are fixed cycles of one month or less, for the software.",
          "Each gate is decided on criteria agreed in advance, not on velocity or percent complete.",
          "Whatever the method, one plan shows the dates, dependencies and risks across all teams."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you run the Scrum events?** Planning sets the Sprint Goal, the Daily Scrum adjusts the plan in 15 minutes, the Review shows finished work to stakeholders, and the Retrospective picks improvements.",
          "**What is the difference between a program and a project?** A project is temporary work with a unique result. A program manages related projects together, for benefits they would not give one by one.",
          "**What does a Kanban work in progress (WIP) limit do?** It caps how many items can be in one status. When a column is full, free people help finish existing work instead of starting more.",
          "**How do you close a project?** Get written acceptance, hand over to a ready team, settle contracts and cost codes, release people and equipment, then hold the lessons-learned session and archive the records."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Ranking teams by velocity, the work a team finishes per Sprint. Each team sizes points its own way, so 62 versus 31 points compares two different units.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Showing a \"90% done\" item at the Sprint Review. An item either meets the Definition of Done, the quality standard for finished work, or it is not part of the Increment.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Predictive, adaptive or hybrid",
        "table": {
          "head": [
            "Approach",
            "Fits when",
            "Example"
          ],
          "rows": [
            [
              "Predictive (waterfall)",
              "Requirements are well understood and fixed early, expectations are stable, technology is known, uncertainty is low",
              "Fourth copy of a proven electrical fit-out"
            ],
            [
              "Adaptive (agile)",
              "Scope cannot be defined up front and uncertainty is high; frequent stakeholder feedback is possible",
              "Internal ML platform for users who cannot yet state needs"
            ],
            [
              "Hybrid",
              "Parts of the program differ: fixed physical work plus uncertain software",
              "Data hall construction with Sprint-based provisioning tools"
            ]
          ]
        },
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Follow-up chain: choosing and running a method",
        "tier": "more",
        "ol": [
          "**They ask:** Waterfall or Agile: how do you choose? **You say:** By how well the scope is known. Fixed requirements and proven technology get a predictive plan, with a baseline and change control. Users who cannot yet say what they need get short cycles with a review at the end of each. Many programs mix both.",
          "**Then:** Walk me through the Scrum events and how you run them. **You say:** Planning sets the Sprint Goal and the work; the Daily Scrum is 15 minutes for the Developers to adjust the plan; the Review shows the Increment to stakeholders as a working session; the Retrospective picks the improvements. I bring the dependencies and dates of other teams into Planning and the Review.",
          "**Then:** How do the Sprints fit your milestone dates? **You say:** The hardware or construction keeps a schedule with gates. The teams' finished Increments and test results are the evidence at each gate, judged on criteria agreed in advance, not on velocity.",
          "**Then:** Explain the SDLC and how it applied to your last project. **You say:** Initiation, development, implementation, operation and disposal, with requirements, design, build and test inside development. Then I name where my project's test and release gates sat and who signed them."
        ]
      },
      {
        "part": "deep",
        "h": "Program, project and life cycle",
        "tier": "more",
        "ul": [
          "A **project** is temporary work to create a unique product, service or result.",
          "A **program** is a group of related projects and activities, managed together to get benefits that managing them one by one would not give.",
          "A **portfolio** groups projects, programs and operations to meet strategic goals.",
          "The **project life cycle** is the series of phases a project passes through, from start to finish. Name the phases your employer uses, for example initiate, plan, execute, monitor and close.",
          "An example for interviews: one data hall build is a project. A regional capacity expansion that coordinates five hall builds, the network and the supply contracts is a program, judged by the capacity it delivers.",
          "A program manager owns the shared goal, the dependencies between projects and the shared risks. Each project manager owns the scope, schedule and cost of one project."
        ]
      },
      {
        "part": "deep",
        "h": "The system development life cycle",
        "tier": "less",
        "p": "The **system development life cycle (SDLC)** is the series of phases a system passes through. NIST's glossary, quoting CNSSI 4009, names them: initiation, development and acquisition, implementation, operation and maintenance, and disposal. Teams often split development into requirements, design, build and test. The gates sit between them: test entry and exit criteria, user acceptance, and a go or no-go decision before implementation. In Agile delivery the same steps repeat inside each Sprint. Security work is part of every phase, not a step at the end; NIST's Risk Management Framework is built that way (see Controls and compliance in the plan, in Risk, issues and change control). To answer how it applied to your last project, name the phases, where testing and release were approved, and who signed."
      },
      {
        "part": "deep",
        "h": "Scrum accountabilities",
        "ul": [
          "**Product Owner**: one person, not a committee. Accountable for Product Backlog management, including ordering it. Others change the backlog by convincing the Product Owner. Only the Product Owner can cancel a Sprint.",
          "**Scrum Master**: accountable for the Scrum Team's effectiveness.",
          "**Developers**: create the Sprint plan, the Sprint Backlog.",
          "A Scrum Team is typically 10 or fewer people."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Scrum events",
        "tier": "less",
        "table": {
          "head": [
            "Event",
            "Purpose"
          ],
          "rows": [
            [
              "Sprint",
              "Container for all other events; produces a usable Increment"
            ],
            [
              "Sprint Planning",
              "Sets the Sprint Goal, selects items, plans the work"
            ],
            [
              "Daily Scrum",
              "Developers inspect progress toward the Sprint Goal and adapt the plan"
            ],
            [
              "Sprint Review",
              "Team and stakeholders inspect the Increment and decide next steps"
            ],
            [
              "Sprint Retrospective",
              "Team inspects how it worked and plans improvements"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Scrum timeboxes",
        "tier": "skip",
        "table": {
          "head": [
            "Event",
            "Timebox (for a one-month Sprint)"
          ],
          "rows": [
            [
              "Sprint",
              "One month or less, fixed length"
            ],
            [
              "Sprint Planning",
              "8 hours maximum"
            ],
            [
              "Daily Scrum",
              "15 minutes, every working day"
            ],
            [
              "Sprint Review",
              "4 hours maximum"
            ],
            [
              "Sprint Retrospective",
              "3 hours maximum"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "For shorter Sprints, Planning, Review and Retrospective are usually shorter. A two-week Sprint with a 10-hour planning session is a warning sign."
      },
      {
        "part": "deep",
        "h": "Running each Scrum event",
        "tier": "less",
        "table": {
          "head": [
            "Event",
            "What goes in",
            "What happens",
            "What comes out",
            "What a program manager adds"
          ],
          "rows": [
            [
              "Sprint Planning",
              "The ordered Product Backlog and the team's capacity",
              "Three topics: why this Sprint is valuable, what can be Done, and how the work will get done",
              "The Sprint Goal and the Sprint Backlog",
              "Dates and dependencies from other teams"
            ],
            [
              "Daily Scrum",
              "The Sprint Backlog",
              "A 15-minute event for the Developers, at the same time and place every working day, on progress toward the Sprint Goal",
              "An adjusted plan for the next day",
              "Remove the blockers named, after the event"
            ],
            [
              "Sprint Review",
              "The Increment",
              "The team shows its results to key stakeholders and they discuss progress toward the Product Goal. The Scrum Guide calls it a working session, not only a presentation",
              "An adjusted Product Backlog",
              "Bring the right stakeholders and the program dates"
            ],
            [
              "Sprint Retrospective",
              "How the last Sprint went",
              "The team inspects people, interactions, processes, tools and its Definition of Done",
              "The most helpful changes, addressed as soon as possible",
              "Track cross-team problems to closure"
            ],
            [
              "Backlog refinement (not an event)",
              "Product Backlog items",
              "Ongoing work to split items and add detail, such as description, order and size",
              "Items ready for a later Sprint Planning",
              "Flag items that wait on other teams"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "In Scrum the Scrum Master makes sure the events take place, stay useful and stay in their timebox. A program manager is not a Scrum role; the part you add is the link to other teams and to the program's dates."
      },
      {
        "part": "deep",
        "h": "Artifacts and commitments",
        "table": {
          "head": [
            "Artifact",
            "Commitment",
            "What the commitment does"
          ],
          "rows": [
            [
              "Product Backlog",
              "Product Goal",
              "The long-term objective the backlog serves"
            ],
            [
              "Sprint Backlog",
              "Sprint Goal",
              "The single objective for the Sprint; scope flexes around it"
            ],
            [
              "Increment",
              "Definition of Done",
              "The quality standard work must meet to count"
            ]
          ]
        },
        "tier": "less"
      },
      {
        "part": "deep",
        "p": "During a Sprint no changes are made that would endanger the Sprint Goal, but scope may be renegotiated with the Product Owner as the team learns. Work that does not meet the Definition of Done cannot be released or presented at the Sprint Review and returns to the Product Backlog."
      },
      {
        "part": "deep",
        "trap": "Showing a \"90% done\" item at the Sprint Review. An item either meets the Definition of Done or it is not part of the Increment. Also note: the Scrum Guide says the Sprint Review should never be considered a gate to releasing value."
      },
      {
        "part": "deep",
        "h": "Kanban basics",
        "ul": [
          "The Kanban Guide names three practices: define and visualize the workflow, actively manage items in it, and improve it.",
          "Control WIP so the team starts new work only when there is capacity. A WIP limit is the maximum number of items in a status.",
          "When a column is at its limit, free people help finish existing work, for example with code reviews or pairing.",
          "The four flow measures: WIP (started, not finished), throughput (finished per unit of time), work item age (time since start for unfinished items) and cycle time (start to finish).",
          "Lead time, used in Atlassian guidance, runs from when an item is added to the board until it is complete, so it includes the wait before work starts.",
          "Little's law links three flow measures: average WIP = average throughput x average cycle time, so with steady throughput, less WIP means shorter cycle time."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Worked example: lead time and cycle time",
        "code": "Ticket NET-214\nAdded to board:   March 1\nWork started:     March 10\nDone:             March 14\n\nLead time  = March 14 - March 1  = 13 days\nCycle time = March 14 - March 10 =  4 days\n\nSome tools count both the first and the last day,\nso check the tool's rule.",
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Velocity and forecasting",
        "p": "Velocity is the work a team completes per Sprint, averaged over several Sprints. With 200 points left and an average of 50 points per Sprint, forecast about 4 more Sprints. Velocity is team-specific: it does not measure quality or business value, and a lower velocity does not mean a team is less successful.",
        "tier": "less"
      },
      {
        "part": "deep",
        "trap": "Ranking teams by velocity. Each team sizes points its own way, so 62 versus 31 points compares two different units."
      },
      {
        "part": "deep",
        "h": "A release plan across several teams",
        "ul": [
          "Teams on one product share one Product Goal, one Product Backlog and one Product Owner.",
          "They define and follow one Definition of Done, so the integrated Increment is usable.",
          "A Scrum of Scrums, where a representative from each team meets regularly, handles dependencies, risks and integration.",
          "The program plan shows target releases by Sprint, the cross-team dependencies, and the milestones that need evidence from several teams."
        ],
        "tier": "less"
      },
      {
        "part": "deep",
        "h": "Milestone gates in a hybrid program",
        "p": "Physical work such as construction keeps a predictive schedule with milestone reviews. NASA guidance sets a purpose and entry and success criteria for each review in advance, and tracks the review's action items to closure. Software teams keep their Sprint cadence; their Increments and test results become evidence for the gate. The gate decision rests on the criteria, not on velocity or percent complete.",
        "tier": "less"
      },
      {
        "part": "deep",
        "tip": "In interviews, describe one gate you ran: the criteria, the evidence you checked, one item that failed, and how it was closed."
      },
      {
        "part": "deep",
        "h": "Design reviews and the quality plan",
        "tier": "more",
        "ul": [
          "**Before a design review**, set its purpose and its entry and success criteria, as NASA does for each review: which documents must be ready, such as requirements, drawings, calculations and the list of open issues.",
          "**Who attends**: the designers, the people who will build, test and run the system, a reviewer from outside the team, and the one person who decides.",
          "**The decision record**: approved, approved with actions, or not approved, with each action's owner and date. NASA records the results, recommendations and actions against the success criteria, and tracks the actions to closure.",
          "**How often**: at the phase points, such as the preliminary and the critical design reviews NASA names, and again for a change that touches an interface.",
          "**Quality assurance and quality control**: in federal contracts the contractor controls the quality of its own work, and the government's quality assurance checks, by inspection, whether the contract's quality terms are met (FAR Part 46). Many teams also use QA for checks of the process that prevent defects, such as reviews and audits, and QC for checks of the product that find them, such as inspections and tests. PMI calls an independent check of whether the project follows its processes a quality audit.",
          "**Acceptance criteria**: PMI defines them as the conditions that are met before deliverables are accepted. **Verification** asks whether the result meets the requirement or specification; **validation** asks whether it meets the customer's needs.",
          "**Defect tracking**: one log with severity, owner, status and the test that proves each fix."
        ]
      },
      {
        "part": "deep",
        "h": "Closing a project or phase",
        "tier": "more",
        "ol": [
          "**Acceptance**: the sponsor or the customer confirms in writing that the deliverables meet the acceptance criteria.",
          "**Handover**: to operations or to the next phase, with documents, training and support contacts. Check that the receiving team is ready before you leave.",
          "**Contracts and money**: final invoices and payments, release of any money held back, and closing the purchase orders and cost codes so that no new charges land.",
          "**People and equipment**: release them, with feedback to their managers.",
          "**Lessons learned and the archive**: hold the final lessons-learned session, and archive the records, including the final as-built schedule."
        ]
      },
      {
        "part": "deep",
        "p": "PMI's PMP outline of July 2026 lists the same steps under managing project closure: approval of completion by stakeholders, the criteria to close, readiness for transition to operations or the next phase, and closing the lessons learned, procurement, financials and resources. For a construction job, Closeout, from punch list to final payment, in The owner's side of capital projects, has the full list."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**Which delivery method do you use, and how do you choose?** It depends on how well the scope is known. When the requirements are fixed and the technology is proven, such as the fourth copy of an electrical fit-out, I plan predictively: a full schedule, a baseline and change control. When users cannot yet say what they need, such as a new internal tool, I work in short cycles, with a backlog that the product owner orders and a review at the end of each cycle, so we learn early. Many programs mix both. The construction or hardware keeps a fixed schedule with milestone gates, and the software teams run Sprints, with their finished work as evidence at the gates. Whatever the method, I keep one plan that shows dates, dependencies and risks across teams, and I report against it every week."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Predictive (waterfall)**: plan the full scope, schedule and cost up front, then control changes.",
          "**Adaptive (agile)**: deliver in short cycles and adjust the plan from feedback.",
          "**Hybrid**: predictive for the fixed parts and adaptive for the uncertain parts, in one program.",
          "**Program**: related projects managed together for benefits they would not give one by one.",
          "**Product Owner**: the one person accountable for ordering the Product Backlog.",
          "**Definition of Done**: the quality standard work must meet to be part of the Increment.",
          "**WIP limit**: the most items allowed in one status at a time.",
          "**Velocity**: the work one team finishes per Sprint, used to plan that team only."
        ]
      }
    ],
    "check": [
      {
        "q": "What are the three Scrum commitments and their artifacts?",
        "a": "Product Goal for the Product Backlog, Sprint Goal for the Sprint Backlog, and Definition of Done for the Increment."
      },
      {
        "q": "A ticket is added March 1, started March 10 and done March 14. What are lead time and cycle time?",
        "a": "Lead time 13 days, cycle time 4 days."
      },
      {
        "q": "A director wants to compare two teams by velocity. What do you say?",
        "a": "Velocity is team-specific and does not measure value or quality, so it cannot compare teams. Use each team's own trend to plan."
      },
      {
        "q": "What is the difference between verification and validation?",
        "a": "Verification checks that a result meets its requirement or specification; validation checks that it meets the customer's needs. A part can pass verification and still fail validation."
      }
    ],
    "sources": [
      {
        "title": "The 2020 Scrum Guide",
        "url": "https://scrumguides.org/scrum-guide.html",
        "why": "Accountabilities, events, timeboxes, artifacts and commitments"
      },
      {
        "title": "The Kanban Guide",
        "url": "https://kanbanguides.org/english/",
        "why": "Kanban practices and the four flow measures"
      },
      {
        "title": "Atlassian: Kanban metrics",
        "url": "https://www.atlassian.com/agile/project-management/kanban-metrics",
        "why": "Lead time versus cycle time"
      },
      {
        "title": "Atlassian: WIP limits",
        "url": "https://www.atlassian.com/agile/kanban/wip-limits",
        "why": "What WIP limits do and what to do when a column is full"
      },
      {
        "title": "Atlassian: Sprint velocity",
        "url": "https://www.atlassian.com/agile/project-management/velocity-scrum",
        "why": "Velocity forecasting and why it does not compare teams"
      },
      {
        "title": "Atlassian: Scrum of Scrums",
        "url": "https://www.atlassian.com/agile/scrum/scrum-of-scrums",
        "why": "Coordinating several Scrum Teams"
      },
      {
        "title": "Project Management (Oguz), 12.1 Introduction to Agile",
        "url": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/12-1-introduction-to-agile/",
        "why": "When predictive, adaptive or hybrid fits"
      },
      {
        "title": "NASA Systems Engineering Handbook 6.7 Technical Assessment",
        "url": "https://www.nasa.gov/reference/6-7-technical-assessment/",
        "why": "Entry and success criteria for milestone reviews, review records and action items, PDRs and CDRs"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "PMI definitions, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      },
      {
        "title": "J. D. C. Little, A proof for the queuing formula L = lambda W, Operations Research 9(3), 1961",
        "url": "https://doi.org/10.1287/opre.9.3.383",
        "why": "Little's law (not opened; standard queueing theory)"
      },
      {
        "title": "NIST glossary: system development life cycle",
        "url": "https://csrc.nist.gov/glossary/term/system_development_life_cycle",
        "why": "The SDLC phases, from CNSSI 4009"
      },
      {
        "title": "FAR Part 46, Quality Assurance",
        "url": "https://www.acquisition.gov/far/part-46",
        "why": "Government contract quality assurance; the contractor controls the quality of its own work"
      },
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Archiving the final as-built schedule at closeout"
      },
      {
        "title": "PMI: PMP Examination Content Outline, July 2026",
        "url": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf?rev=af7ae1c6006f43009fee4f613a350f9b",
        "why": "Manage project closure, among the exam tasks"
      }
    ]
  },
  {
    "id": "pm-p6",
    "title": "Primavera P6: build, update and check a schedule",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning"
    ],
    "order": 10,
    "sub": "How a Primavera P6 schedule is built, updated each month and checked. More important for scheduler and project controls jobs; skim it for other program jobs.",
    "summary": [
      "A P6 schedule rests on the WBS, activity codes, calendars, mostly finish-to-start logic, few constraints and a saved baseline.",
      "Each update has one data date. Enter the actual dates and remaining durations the field can support, then schedule.",
      "Handle out-of-sequence work on purpose, with retained logic or progress override, and record which one the project uses.",
      "Compare each update with the baseline, and explain every move of the finish date in the narrative.",
      "Check how a schedule is built before you trust its dates: open ends, constraints, high and negative float, and a critical path test."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you update a schedule each month?",
        "p": "I update everything to one cut-off date, the data date, using actual dates and remaining durations that I check against the daily reports. Then I schedule and read the new finish, the critical path and the near-critical paths. When work started before its logic allowed, I decide how to treat it and record the setting used. Last, I compare with the baseline and explain each move of the finish in a short narrative.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Every update has one data date, with actual work before it and forecast work after it.",
          "Actual starts, actual finishes and remaining durations come from the superintendents and foremen, checked against the daily reports.",
          "After scheduling, I check for actual dates after the data date and for activities that started before their logic allows.",
          "I compare the finish date, the critical path and the near-critical paths with the last update and with the baseline, the saved copy of the approved plan.",
          "The narrative says what moved, why, and which actions could win the days back."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**After an update the critical path shows -8 days of float. What does that mean?** The forecast misses the required date by 8 working days. I first rule out a wrong constraint or missing link, then find the activities that drive it.",
          "**How do you defend your completion forecast?** I separate facts from assumptions, show the driving path and its float, and compare the work rate the forecast needs with the rate achieved so far.",
          "**What do you know about P6 layouts?** A layout is a saved view of columns, bars, filters, grouping and timescale. I keep one per audience, such as a three-week look-ahead for the field.",
          "**What goes into a recovery plan?** Options on the driving path, such as resequencing or adding crews, each with days gained, cost and risk. I model them in a copy and recommend one.",
          "**Which path do you trust when activities use different calendars?** The longest path, the chain that drives the finish. Float is then counted in different working days, so a float threshold can mark the wrong chain."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Moving the baseline to match the forecast. The baseline changes only through change control, for new or reduced scope or a formal replan. Report the slip against it, with the cause and recovery options.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying a schedule is good because it passes the DCMA 14-point assessment, fourteen checks of how a schedule is built. A failed check is a reason to look, and passing all 14 does not prove the schedule is good.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "The parts of a P6 project",
        "tier": "more",
        "ul": [
          "**EPS and WBS**: the enterprise project structure groups projects; the WBS splits one project's scope into deliverables, and every activity sits under one WBS element.",
          "**Activity codes**: tags such as area, phase, trade or subcontractor. They let you group, filter and sort the same activities in different ways.",
          "**Calendars**: the working days, hours and holidays. Each activity follows one calendar.",
          "**Relationships**: mostly finish to start, with few lags. The four link types are in Scope, schedule and critical path.",
          "**Constraints**: dates put on activities. Use hard constraints only for real contract dates, because a hard constraint stops the logic from moving an activity.",
          "**Baseline**: a saved copy of the approved plan. Save it before the first update and compare every update with it.",
          "**Layouts and filters**: saved views for one audience, such as a three-week look-ahead for the field or a summary by area for the owner.",
          "**Global change**: edits many activities at once. Check the result before you schedule."
        ]
      },
      {
        "part": "deep",
        "h": "Critical path in P6: float or longest path",
        "tier": "more",
        "p": "The basics of total float, free float and the critical path are in Scope, schedule and critical path. Three points come up with P6. First, an imposed finish date can give the whole critical path **negative float**: -5 days means 5 days must be recovered, or the date must move through change control. Scheduling software marks every activity with zero or negative total float as critical, but GAO warns that with date constraints these can outnumber the activities that really drive the finish, so it prefers the longest path. Second, P6 can mark activities critical by a total float threshold or by the **longest path**, the chain that drives the finish. Third, when activities use different calendars, their float is counted in different working days, so a float threshold can mark the wrong chain. GAO says the longest path is the only sure way to find the driving path in that case."
      },
      {
        "part": "deep",
        "h": "Layouts, filters and grouping, step by step",
        "tier": "more",
        "ol": [
          "Open the activities: Project, Activities.",
          "Open, create or save a layout from View, Layout. A **layout** keeps the columns, bars, filters, grouping and timescale together, so one view can be reopened for one audience.",
          "**Columns**: View, Columns. Pick what this audience needs, for example activity ID and name, remaining duration, start, finish, total float and the baseline dates.",
          "**Filters**: View, Filter By. P6 has default, global, layout and user-defined filters, and a layout filter is saved with the layout. Several filters can be combined so that an activity must pass all of them, or any of them. Example: activities that start in the next three weeks.",
          "**Group and sort**: View, Group and Sort By. Group by WBS or by an activity code such as area or trade, and sort by start date. When both are used, P6 groups first and then sorts.",
          "**Bars**: View, Bars sets the style and labels of the Gantt bars, for example a baseline bar under the current bar.",
          "**For an update**: View, Progress Line draws progress against the baseline, and View, Progress Spotlight highlights the activities between the last data date and the new one.",
          "Save the layout with a name the audience knows, such as Hall 2, three-week look-ahead."
        ]
      },
      {
        "part": "deep",
        "h": "Loading resources and cost",
        "tier": "less",
        "ul": [
          "A **resource-loaded** schedule has labor, significant materials, equipment and other costs assigned to its activities. GAO says that, fully loaded, it becomes the basis of the performance measurement baseline used for earned value. Milestones never get resources.",
          "In P6, assign resources in Project, Activities, on the Resources tab of the Activity Details. Enter the budgeted units; as work goes on, P6 holds the actual units, and the remaining units for work in progress.",
          "Check the load in the **Resource Usage Profile** at the bottom of the Activities window: units or cost per period as bars, with a cumulative curve. It shows where a resource is overloaded.",
          "Resolve overloads with resource leveling (see Resource leveling in Scope, schedule and critical path), run from Tools, Level Resources. It can take other projects' assignments into account by priority, and it does not use resource curves.",
          "Cross-check the total loaded cost against the budget before you save the baseline, as GAO advises."
        ]
      },
      {
        "part": "deep",
        "h": "Earned value inside P6",
        "tier": "less",
        "ul": [
          "Earned value needs a baseline loaded with resources or cost. The project's settings choose whether earned value is measured against the project baseline or your primary baseline.",
          "Admin Preferences, Earned Value tab, sets how work earns value: activity percent complete, WBS milestones, 0/100, 50/50 or a custom percentage. These are the methods in Measuring EV honestly, in Budget, earned value and KPIs.",
          "The same tab sets the estimate to complete (ETC): either the remaining cost of the remaining units at their rates, or the formula ETC = PF x (BAC - EV), where the performance factor PF is 1, 1 / CPI, 1 / (CPI x SPI) or a custom value. With PF = 1 / CPI, AC + ETC equals BAC / CPI.",
          "Many controls teams run earned value in a separate tool fed by the schedule. Deltek Cobra, for example, is earned value software that integrates with Primavera P6, MS Project and Open Plan."
        ]
      },
      {
        "part": "deep",
        "h": "Other tools: MS Project and the tools around P6",
        "tier": "less",
        "table": {
          "head": [
            "Task",
            "Primavera P6",
            "Microsoft Project"
          ],
          "rows": [
            [
              "Mark the critical path",
              "Total float threshold or longest path, in the schedule options",
              "View, Gantt Chart Format, then the Critical Tasks box. File, Options, Advanced holds 'Tasks are critical if slack is less than or equal to' (0 days by default) and 'Calculate multiple critical paths'"
            ],
            [
              "Float",
              "Total float and free float",
              "Total Slack: the smaller of late finish minus early finish and late start minus early start. Negative slack is the time that must be saved to hold the finish"
            ],
            [
              "Baseline",
              "Project, Maintain Baselines, then Project, Assign Baselines",
              "Project tab, Set Baseline. Up to 11 baselines; the Tracking Gantt view shows baseline against current"
            ],
            [
              "Status date",
              "The data date, set when you schedule (Tools, Schedule)",
              "Project, Status Date. Actual work is placed before it and remaining work after it"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "tip": "Tools also sit around the schedule. Deltek Acumen, for example, runs checks such as the DCMA 14 points (see Checking a schedule's health), Deltek Cobra runs earned value, and Procore holds the field records such as RFIs and change events. If a posting names a tool you have not used, say so, then name the tool you know that does the same job and what you did in it."
      },
      {
        "part": "deep",
        "h": "If they ask whether you had P6 training",
        "tier": "less",
        "p": "Answer with what is true, a course or self-taught on real projects, and then prove it with tasks: I can build a schedule from a WBS, link it, load resources, save a baseline, update it on a data date, handle out-of-sequence progress, and report the critical path and float. Offer to show it in a practical test. Hands-on practice: build, baseline and update a small schedule gives you a project to rehearse on."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: P6 layouts and tools",
        "tier": "more",
        "ol": [
          "**They ask:** What do you know about P6 layouts? **You say:** A layout is a saved view: columns, bars, filters, grouping and sorting, and the timescale. I keep one per audience, such as a three-week look-ahead filtered on start dates and grouped by area for the field, and a critical path view for the owner.",
          "**Then:** How do earned value concepts work with P6? **You say:** I load the activities with resources or cost and save the baseline. The baseline gives planned value and progress gives earned value. The earned value settings choose the method, such as 0/100 or percent complete, and how the estimate to complete is worked out.",
          "**Then:** Which newer tools do you know? **You say:** I name what I have used and what it did, and say plainly which ones I know only by name. Common ones sit around P6: schedule checkers such as Deltek Acumen, earned value tools such as Deltek Cobra, and Procore for field records."
        ]
      },
      {
        "part": "deep",
        "h": "A monthly update, step by step",
        "tier": "more",
        "ol": [
          "Agree on the **data date**, the cut-off for this status. Work before it is actual; work after it is forecast. PMI defines it as the point in time when project status is recorded.",
          "Collect actual start and finish dates, and the remaining duration of work in progress, from the superintendents and foremen. Check them against the daily reports.",
          "Enter the actuals, move the data date, and schedule.",
          "Look for errors: actual dates after the data date, and activities that started before their logic allows.",
          "Read the new finish date, the critical path and the near-critical paths, and compare them with the last update and with the baseline.",
          "Write the narrative: what moved, why, and the actions that could win the days back. Send it with the update."
        ]
      },
      {
        "part": "deep",
        "h": "Out-of-sequence progress: retained logic or progress override",
        "tier": "more",
        "p": "Out-of-sequence progress means an activity started before its logic allows, for example before its finish-to-start predecessor finished. A setting in P6's schedule options decides what happens to its remaining work. **Retained logic** keeps the logic: the remaining work waits until the predecessors finish. **Progress override** ignores the open logic and lets the remaining work go on. A third setting, **actual dates**, schedules with the actual dates entered and can produce negative float when actual dates fall after the data date. If the plan really changed, fix the links. Either way, record which setting the project uses, so every update is computed the same way."
      },
      {
        "part": "deep",
        "trap": "Moving the baseline to match the forecast. The baseline changes only through change control, for new or reduced scope or a formal replan. Report the slip against the baseline instead, with its cause and the recovery options."
      },
      {
        "part": "deep",
        "h": "Getting update data you can trust",
        "tier": "more",
        "ul": [
          "**Ask for dates, not feelings**: actual start, actual finish and remaining duration, from the people who do or manage the work. GAO calls percent complete subjective, more so on long activities, and asks for actual and remaining durations instead.",
          "**Send one turnaround sheet each period**: each activity with its forecast or actual start, actual finish and remaining duration. The owner fills it in and sends it back. GAO uses the same name for this form.",
          "**Check before you enter**: daily reports, photos, inspection records or a site walk. Challenge a remaining duration that has not moved for two updates.",
          "**When data is late or wrong**, enter only what you can verify, say in the narrative what was not statused, and tell the project manager whose input is missing and by when it is needed. Never guess progress into the schedule.",
          "**After you schedule**, check as GAO does: finished work lies in the past, unfinished work in the future, out-of-sequence work is handled on purpose, and every constraint is still needed."
        ]
      },
      {
        "part": "deep",
        "h": "One update rhythm for many project managers",
        "tier": "less",
        "ul": [
          "One data date and one input cut-off for every project, for example inputs by Tuesday noon and the update out on Thursday. Publish the calendar.",
          "GAO advises tracking progress more often than you report it, for example updating weekly and reporting monthly.",
          "A request between updates gets a copy or a reflection, not a change to the live update. A what-if for a decision this week can run in a copy the same day.",
          "If every request is urgent, rank them with the person who sets priorities, by the decision each one supports and its date. Say what an extra update costs: the other projects' updates move."
        ]
      },
      {
        "part": "deep",
        "h": "The three-week look-ahead",
        "tier": "more",
        "p": "A look-ahead is a short window of the schedule, broken into the tasks crews will do, so that each task can be made ready before its week comes. In the Last Planner System of the Lean Construction Institute (LCI), the look-ahead is where the team finds and removes **constraints**: anything that would stop a task, such as a missing drawing, material, approval or inspection. LCI puts the window at 3 to 12 weeks, with 6 preferred on most projects; interview questions often say three weeks."
      },
      {
        "part": "deep",
        "ul": [
          "**Who builds it**: the people who direct the work in the field, such as the superintendent and the trade foremen, with the scheduler.",
          "**From the master schedule**: take the activities that fall in the window, split them into tasks of a few days, and keep each task tied to its master activity ID, so its progress flows back into the update. Do not keep a second plan that disagrees with the master.",
          "**Every week**: roll the window forward a week, check each task for constraints, and log each constraint with an owner and a date. LCI calls this list the constraint log. Only work free of constraints goes on next week's plan.",
          "**Measure it**: percent plan complete (PPC) is the tasks completed as planned divided by the tasks planned for the week. 18 of 22 is about 82%. LCI puts high performing teams at 75 to 90 percent.",
          "**In P6**: a layout filtered to the next three weeks from the data date, grouped by area or trade."
        ]
      },
      {
        "part": "deep",
        "h": "Schedule KPIs to report each update",
        "tier": "more",
        "table": {
          "head": [
            "KPI",
            "How to read it",
            "Warning sign"
          ],
          "rows": [
            [
              "Finish date trend",
              "The forecast finish at each update, against the baseline finish",
              "A slip that grows update after update"
            ],
            [
              "Total float trend",
              "Float on the critical and near-critical paths, this update against the last",
              "Float shrinking on a near-critical path means it is slipping. GAO: a quick draw-down of float early in a program may signal more serious delays and overruns later"
            ],
            [
              "Critical path changes",
              "Which activities joined or left the critical path",
              "A new driver that nobody planned for"
            ],
            [
              "BEI",
              "Activities finished / activities the baseline planned to finish by the status date",
              "Below 1.0: fewer finished than planned"
            ],
            [
              "CPLI",
              "(critical path length + total float) / critical path length",
              "Below 1.0: the date is at risk. 200 days of critical path with -10 days of float gives 190 / 200 = 0.95"
            ],
            [
              "Rate of work",
              "Activities finished per period, against the rate the forecast needs",
              "GAO's example: 15 activities finished every two weeks so far, but 30 needed every two weeks to finish on time. The forecast is most likely unrealistic"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "For each KPI that moves, say what it does to the milestone and what you propose. A number without an action is not a report."
      },
      {
        "part": "deep",
        "h": "A logic revision log",
        "tier": "less",
        "ul": [
          "Log every change that is not progress: links added or removed, lags, constraints, calendars and durations. For each: the date, the activity IDs, the old and new logic, the reason, who agreed, and the effect on the finish and the critical path.",
          "GAO asks that every change made in an update be documented, and that the narrative explain changes in logic, lags and constraints and their effect. The approved schedule gets a version number and is archived, so each update can be traced.",
          "Do not delete activities from a baselined schedule. GAO advises setting the duration to zero, marking the activity complete and adding a note.",
          "A large logic change may need change control, as the contract or your process requires."
        ]
      },
      {
        "part": "deep",
        "h": "Defending your completion forecast",
        "tier": "more",
        "ul": [
          "**Split fact from assumption.** Everything before the data date is actual and checked against field records. Everything after it rests on remaining durations and logic, each with an owner.",
          "**Show the driving path** to the milestone and the float on the paths next to it.",
          "**Compare rates**: the rate of work the forecast needs against the rate achieved so far, as in Schedule KPIs to report each update.",
          "**Give a range, not only a date.** GAO describes choosing a date with, for example, a 70 percent chance of finishing on or before it, from a schedule risk analysis.",
          "**Say what would change the date** and the trigger you watch, such as the switchgear ship date confirmed by a set day."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: logic revision and negative float",
        "tier": "more",
        "ol": [
          "**They ask:** Tell me about a logic revision you made. **You say:** One from your own work: the change, the reason and the effect. A typical case: cable pulling in every hall waits for all the cable trays, though each hall could start when its own trays are done, so the links become hall by hall. Say what you logged, who agreed and how far the finish moved.",
          "**Then:** After an update the critical path shows -8 days of float. What does that mean? **You say:** The forecast misses the required date by 8 working days. First I check that it is real, not a wrong constraint or a missing link; then I find the activities that drive it.",
          "**Then:** What goes into your recovery plan? **You say:** Options on the driving path, each with the days gained, the cost and the risk: resequence, add crews or shifts, overlap work, or remove lags and constraints that are not real. I model them in a copy and recommend one."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: after the P6 test",
        "tier": "more",
        "ol": [
          "**They ask:** In your update, how did you handle out-of-sequence progress? **You say:** Case by case. Where the logic still held I used retained logic, so the remaining work waited for its predecessor; where the plan had really changed I fixed the links. I noted the setting in the narrative.",
          "**Then:** Defend your completion forecast. **You say:** The dates before the data date are facts, checked against field records. After it, the forecast rests on remaining durations and logic. I show the driving path, its float and the near-critical paths, and compare the rate of work the forecast needs with the rate we have achieved.",
          "**Then:** Which activities drive turnover? **You say:** The ones on the longest path to the turnover milestone, read from the schedule, not from memory. On a data center job these are usually the long-lead electrical deliveries, energization and the commissioning tests."
        ]
      },
      {
        "part": "deep",
        "h": "Checking a schedule's health",
        "tier": "more",
        "table": {
          "head": [
            "Check",
            "What it looks for",
            "Usual line"
          ],
          "rows": [
            [
              "Logic",
              "Unfinished activities with no predecessor or no successor (open ends)",
              "5% or less"
            ],
            [
              "Leads",
              "Negative lags on links",
              "None"
            ],
            [
              "Lags",
              "Positive waits on links",
              "5% or less"
            ],
            [
              "Relationship types",
              "Links that are not finish to start",
              "At least 90% finish to start"
            ],
            [
              "Hard constraints",
              "Dates that stop the logic from moving activities",
              "5% or less"
            ],
            [
              "High float",
              "Total float over 44 working days, about two months; often a missing link",
              "5% or less"
            ],
            [
              "Negative float",
              "Dates the plan cannot meet",
              "None"
            ],
            [
              "High duration",
              "Baseline durations over 44 working days, which are hard to status",
              "5% or less"
            ],
            [
              "Invalid dates",
              "Actual dates after the data date, or forecast dates before it",
              "None"
            ],
            [
              "Resources",
              "Activities with no resources or cost, where the contract asks for a loaded schedule",
              "Check"
            ],
            [
              "Missed tasks",
              "Activities due by the data date in the baseline that finished late or are not finished",
              "5% or less"
            ],
            [
              "Critical path test",
              "Add a delay to an early critical activity; the finish must move by the same amount",
              "Must pass"
            ],
            [
              "CPLI",
              "(critical path length + its total float) / critical path length",
              "About 1.0 or more"
            ],
            [
              "BEI",
              "Activities finished / activities the baseline planned to finish by now",
              "About 1.0 or more"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "These are the 14 checks of the **DCMA 14-point assessment**, from the US Defense Contract Management Agency, with the lines given by Deltek Acumen and SmartPM. DCMA introduced it in 2005 for large Department of Defense programs, and its 2012 guidelines are the latest. It is guidance, not an industry standard. GAO calls its thresholds a starting point for analysis, not compliance triggers: a failed check is a reason to look, and passing all 14 does not prove a schedule is good. For CPLI and BEI, below 1.0 means the work is falling behind. Sources put the warning line in different places, at 0.95 or at 1.0 (SmartPM fails CPLI at 0.95 or below), so say which line you use."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you update a schedule each month?** Every update has one cut-off date, the data date. I collect actual start and finish dates and the remaining duration of work in progress from the superintendents and foremen, and I check them against the daily reports. Then I enter the actuals, move the data date and schedule. I look at what changed: the forecast finish, the critical path, the near-critical paths, and any activity that started before its predecessor finished. For that out-of-sequence work I agree with the project manager whether the logic still holds. P6 can keep the logic, with retained logic, or ignore it, with progress override, and I note which one we used. Last, I compare the update with the baseline, explain each move of the finish in a short narrative, and list the actions that could win the days back."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Data date**: the status date of an update. Work before it is actual; work after it is forecast.",
          "**Remaining duration**: the working time left on an activity that has started.",
          "**Out-of-sequence progress**: work that started or finished before its logic allows.",
          "**Retained logic**: the remaining work of a started activity waits until its predecessors finish.",
          "**Progress override**: P6 ignores the open logic and lets the remaining work go on.",
          "**Longest path**: the chain of activities that drives the project finish; the safest way to find the critical path when calendars differ.",
          "**Open end**: an unfinished activity with no predecessor or no successor.",
          "**DCMA 14-point assessment**: fourteen checks of how a schedule is built. A failed check is a reason to look, not a grade.",
          "**Look-ahead**: a short window of the schedule, often three to six weeks, broken into crew tasks so that each one can be made ready.",
          "**Percent plan complete (PPC)**: tasks completed as planned divided by tasks planned for the week."
        ]
      },
      {
        "part": "deep",
        "h": "If the interview has a practical test",
        "tier": "less",
        "p": "Some employers add a timed P6 task. No candidate report of one was found; this format is a recruiter's advice to employers that hire data center schedulers. Build a 12-week project of about 30 to 50 activities and save a baseline. Then enter progress: some activities finished early or late, one in progress with more remaining duration than planned, and one late and not started. Schedule again and explain the new finish. The task takes 90 to 120 minutes, plus a 30-minute walk-through. The reviewer checks open ends, unsupported links, too many constraints, calendar errors, float distortion, the data date, out-of-sequence progress and the driving path to turnover. Practice on a small project until you can do this without notes, and ask the recruiter whether the test is in P6 or in Excel."
      },
      {
        "part": "deep",
        "h": "Hands-on practice: build, baseline and update a small schedule",
        "tier": "more",
        "ol": [
          "**Build.** Enter the seven activities of Worked example: critical path, in Scope, schedule and critical path: A 3, B 4, C 5, D 2, E 6, F 3 and G 2 working days. All links are finish to start: A to B and to C, B to D and to E, D and C to F, E and F to G. In P6 or MS Project, start on a Monday with a five-day calendar. On paper, count working days from 0.",
          "**Schedule and check.** The finish should be day 15, with A, B, E and G critical and total float of 2 on C, 1 on D and 1 on F. If not, look for a missing or wrong link.",
          "**Save the baseline.** In P6: Project, Maintain Baselines, Add, then Project, Assign Baselines. In MS Project: Project tab, Set Baseline. On paper: copy the dates into a baseline column.",
          "**Status at the end of day 8.** A finished on days 0 to 3. B started on day 3 and has 1 day remaining. C started on day 3 and has 2 days remaining. D started on day 7, before B finished, and has 1 day remaining. E, F and G have not started. Set the data date (P6: Tools, Schedule, Current Data Date; MS Project: Project, Status Date), enter the actual starts, actual finishes and remaining durations, and schedule.",
          "**Out-of-sequence work.** D started before its predecessor B finished. In P6, schedule once with retained logic and once with progress override, and compare D's dates. On paper, work both by hand.",
          "**Read and write.** Compare the new finish and critical path with the baseline, and write a three-sentence narrative: what moved, why, and one recovery option with its cost.",
          "**Recover in a copy.** In a copy or a reflection, shorten E from 6 to 4 days and schedule again."
        ]
      },
      {
        "part": "deep",
        "code": "Baseline: finish day 15. Critical: A, B, E, G.\nTotal float: C 2, D 1, F 1.\n\nUpdate at the end of day 8, retained logic\nAct  Start  Finish  Total float\nB      3      9        0   (2 days later than planned)\nC      3     10        2\nD      7     10        2   (last day waits for B)\nE      9     15        0\nF     10     13        2\nG     15     17        0\nFinish: day 17, 2 days behind the baseline. Critical: B, E, G.\n\nProgress override: D finishes on day 9 (float 3).\nThe project finish stays at day 17.\n\nRecovery copy, E = 4 days, retained logic: finish day 15\nagain, but C, D and F now have zero float: every remaining\npath is critical."
      },
      {
        "part": "deep",
        "p": "A narrative for this update: the forecast finish moved from day 15 to day 17 because B, on the critical path, needs 2 more days than planned. D started before B finished; we used retained logic, so D's last day waits for B, and D still has 2 days of float. A second crew on E would recover the 2 days, but every remaining path would then be critical, so any further slip moves the finish."
      },
      {
        "part": "deep",
        "tip": "Time yourself. A practical test of this kind runs about 90 to 120 minutes on a larger project (see If the interview has a practical test). When this small one takes you under 30 minutes without notes, build a 30-activity version of a job you know and repeat the steps."
      }
    ],
    "check": [
      {
        "q": "What is the data date?",
        "a": "The status date of an update. Work before it is actual, work after it is forecast. PMI calls it the point in time when project status is recorded."
      },
      {
        "q": "An activity started before its finish-to-start predecessor finished. What are the two main P6 settings for its remaining work?",
        "a": "Retained logic: the remaining work waits until the predecessor finishes. Progress override: P6 ignores the open logic and lets the work go on. Record which one the project uses."
      },
      {
        "q": "A third of a schedule's activities have more than 44 working days of total float. What do you suspect?",
        "a": "Missing logic. High float usually means an activity has no real successor, so a delay on it would not push the finish. Find and fix the links."
      },
      {
        "q": "A superintendent reports an activity as 80 percent complete. What do you ask for instead?",
        "a": "The actual start and the remaining duration (and the actual finish if it is done). GAO calls percent complete subjective, especially on long activities."
      },
      {
        "q": "In the hands-on practice, B finishes 2 days late and D started before B finished. What happens to the finish date, and does the retained logic or progress override setting change it?",
        "a": "The finish moves from day 15 to day 17, because B is on the critical path. The setting changes only D's dates (finish day 10 with retained logic, day 9 with progress override), because D has float."
      }
    ],
    "sources": [
      {
        "title": "Oracle Primavera P6 help: Schedule Options, General tab",
        "url": "https://docs.oracle.com/cd/F51303_01/client_help/en_US/general_tab_-_schedule_options_dialog_box.htm",
        "why": "Retained logic, progress override, actual dates, critical activity settings. An older help library, last published January 2023"
      },
      {
        "title": "Oracle Primavera P6 EPPM help, Version 26: scheduling options",
        "url": "https://docs.oracle.com/cd/G48897_01/p6help/en/90519.htm",
        "why": "The same settings in P6 EPPM. Version 26 is the current help library in December 2026; 25.12 was the on-premises release of December 2025"
      },
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Longest path, negative float, updating with actual and remaining durations, turnaround documents, the narrative and change log, float trends, BEI, rate of work, baselines, ways to recover time"
      },
      {
        "title": "Deltek Acumen: DCMA 14-point assessment metric descriptions",
        "url": "https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html",
        "why": "The 14 checks and their thresholds"
      },
      {
        "title": "Deltek: What is the DCMA 14-point assessment",
        "url": "https://www.deltek.com/en/project-and-portfolio-management/project-scheduling/dcma-14-point-assessment",
        "why": "Origin in 2005, the 2012 guidelines, guidance not a standard"
      },
      {
        "title": "SmartPM: DCMA 14-point schedule assessment",
        "url": "https://smartpm.com/blog/dcma-14-checks",
        "why": "Pass lines for float, missed tasks, CPLI and BEI; why pass or fail use is disputed"
      },
      {
        "title": "ConstructionPlacements: Primavera P6 interview questions",
        "url": "https://www.constructionplacements.com/primavera-p6-interview-questions/",
        "why": "Beginner to advanced P6 interview topics"
      },
      {
        "title": "Ten Six: 10 Primavera P6 interview questions",
        "url": "https://tensix.com/10-primavera-p6-interview-questions/",
        "why": "What P6 interviews ask, what-if modeling with reflections"
      },
      {
        "title": "iRecruit: hiring construction schedulers for data centers",
        "url": "https://www.irecruit.co/insights/hiring-construction-schedulers-data-centers-p6-skills-pay",
        "why": "A recruiter's P6 build-and-update test and a switchgear delay scenario (advice to employers, not a candidate report)"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "PMI definitions, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      },
      {
        "title": "Oracle Primavera P6 help: View menu",
        "url": "https://docs.oracle.com/cd/F51303_01/client_help/en_US/49095.htm",
        "why": "Layouts, columns, bars, filters, grouping, progress line and progress spotlight"
      },
      {
        "title": "Oracle Primavera P6 help: Filters dialog box",
        "url": "https://docs.oracle.com/cd/F37128_01/client_help/en_US/filters_dialog_box.htm",
        "why": "Default, global, layout and user-defined filters; all or any selected filter"
      },
      {
        "title": "Oracle Primavera P6 user guide: Sort activities",
        "url": "https://docs.oracle.com/cd/F74771_01/English/User_Guides/p6_pro_user/sort_activities.htm",
        "why": "Group and Sort By; grouping comes before sorting"
      },
      {
        "title": "Oracle Primavera P6 help: Bars dialog box",
        "url": "https://docs.oracle.com/cd/F74771_01/client_help/en_US/bars_dialog_box.htm",
        "why": "Style and labels of the Gantt bars"
      },
      {
        "title": "Oracle Primavera P6 help: Project menu",
        "url": "https://docs.oracle.com/cd/F51303_01/client_help/en_US/49096.htm",
        "why": "Assign Baselines, Maintain Baselines and the other project commands"
      },
      {
        "title": "Oracle Primavera P6 help: Maintain Baselines dialog box",
        "url": "https://docs.oracle.com/cd/F88968_01/client_help/en_US/maintain_baselines_dialog_box.htm",
        "why": "Adding, copying, updating and restoring baselines"
      },
      {
        "title": "Oracle Primavera P6 user guide: Schedule a project",
        "url": "https://docs.oracle.com/cd/F88968_01/English/User_Guides/p6_pro_user/schedule_a_project.htm",
        "why": "Tools, Schedule and the Current Data Date field"
      },
      {
        "title": "Oracle Primavera P6 user guide: Enter unit information for resource assignments",
        "url": "https://docs.oracle.com/cd/F51303_01/English/User_Guides/p6_pro_user/enter_unit_information_for_resource_assignments.htm",
        "why": "Budgeted, actual and remaining units on the Resources tab"
      },
      {
        "title": "Oracle Primavera P6 user guide: The Resource Usage Profile",
        "url": "https://docs.oracle.com/cd/F74771_01/English/User_Guides/p6_pro_user/the_resource_usage_profile.htm",
        "why": "Units or cost per period, cumulative curves, overloaded resources"
      },
      {
        "title": "Oracle Primavera P6 help: Level Resources",
        "url": "https://docs.oracle.com/cd/F88968_01/client_help/en_US/level_resources.htm",
        "why": "Leveling steps, other projects by priority, curves not used"
      },
      {
        "title": "Oracle Primavera P6 help: Earned Value tab, Admin Preferences",
        "url": "https://docs.oracle.com/cd/F37128_01/client_help/en_US/earned_value_tab_-_admin_preferences_dialog_box.htm",
        "why": "Earned value techniques and the ETC formula with performance factors"
      },
      {
        "title": "Microsoft Support: Create or update a baseline in Project desktop",
        "url": "https://support.microsoft.com/en-us/project/create-or-update-a-baseline-or-an-interim-plan-in-project-desktop",
        "why": "Set Baseline, eleven baselines, the Tracking Gantt"
      },
      {
        "title": "Microsoft Support: Show the critical path of your project in Project",
        "url": "https://support.microsoft.com/en-us/project/show-the-critical-path-of-your-project-in-project",
        "why": "Critical Tasks, multiple critical paths, the slack threshold"
      },
      {
        "title": "Microsoft Support: Critical fields",
        "url": "https://support.microsoft.com/en-us/project/critical-fields",
        "why": "A task is critical when its total slack is at or below the threshold, 0 days by default"
      },
      {
        "title": "Microsoft Support: Total Slack (task field)",
        "url": "https://support.microsoft.com/en-us/project/total-slack-task-field",
        "why": "How total slack is calculated and what negative slack means"
      },
      {
        "title": "Microsoft Support: Set the status date for project reporting",
        "url": "https://support.microsoft.com/en-us/project/set-the-status-date-for-project-reporting",
        "why": "Project, Status Date and what it is used for"
      },
      {
        "title": "Lean Construction Institute: Last Planner System standard work (2023)",
        "url": "https://leanconstruction.org/wp-content/uploads/2023/10/2023_LCI_LeanConstructionPlannerStandard-Work.pdf",
        "why": "Look-ahead window, make ready, constraint log, weekly work plan and PPC"
      },
      {
        "title": "Deltek Cobra: earned value management software",
        "url": "https://www.deltek.com/products/delivery-assurance/ppm/cobra/",
        "why": "An earned value tool that integrates with P6, MS Project and Open Plan"
      }
    ]
  },
  {
    "id": "pm-changes",
    "title": "Change orders and cost reports",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost",
      "vendors"
    ],
    "order": 11,
    "sub": "How a construction change goes from an event to a signed change order, and how a monthly cost report says where a job will finish. More important for project controls and Procore jobs; less for schedulers and capital projects.",
    "summary": [
      "A change starts as an event: an RFI answer, an owner request or a condition found in the field. Log it at once, before it is priced.",
      "Check the price against the contract and ask about time as well as cost. Bill extra work only after a signed change order.",
      "A cost report shows, for each cost code, the revised budget, commitments, actual cost and cost to complete.",
      "EAC = actual cost + cost to complete. Cost to complete is a new estimate of the work left, not the budget left over.",
      "Show pending changes on their own line, spread cost over the schedule for cash flow, and keep billing in line with the work."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you handle a change on a construction job?",
        "p": "I log the event at once, before anyone knows the price, so the possible cost shows. The subcontractor prices it, and I check the price against the contract and ask whether it also costs time. Then it goes to the owner as a change order request. We bill the extra work only after someone with authority signs the change order.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A change starts as an event, such as an answer to a written question about the drawings, an owner request or a field condition.",
          "The event goes in the change log at once, before it is priced.",
          "The quantities, rates and markups are checked against the contract, and any days claimed are checked against the critical path.",
          "Extra work is billed only after a signed change order, which amends the contract.",
          "The log is reviewed every week, so the cost forecast includes pending changes."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What if work must start before the price is agreed?** Get a written directive from someone with authority first. Track the cost of that work from day one, so it can be priced later.",
          "**How do you decide whether a change order is valid?** Check whether the work is already in the contract, who caused it, whether notice was on time, and whether the backup, rates and days hold up.",
          "**What does your monthly cost report show?** For each cost code: revised budget, committed cost, actual cost, cost to complete, estimate at completion and variance. Pending changes sit on their own line.",
          "**Earned value gives a lower estimate at completion than the crew's. Which do you report?** The bottom-up one, built from the crew's estimate of the work left. I explain why it is higher than the trend.",
          "**The client refuses to sign. What then?** I keep the record and follow the contract's dispute steps. If the work must go on, I get a written directive and track its cost."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Leaving a change off the log until its price is known. Until it is logged, nobody sees the possible cost and the forecast is too low. Log the event first and add the price later.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Taking cost to complete as the budget left over. Revised budget minus actual cost is only what is left to spend. Cost to complete is a new estimate of the remaining work, and it can be larger.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "From event to change order",
        "tier": "more",
        "ol": [
          "**Event**: something may change cost or time, such as an RFI answer, an owner request or a condition found in the field. In construction an RFI (request for information) is a formal written question about the drawings, specifications or site. It is not the procurement RFI in Vendors, contracts and procurement.",
          "**Log it at once**, before anyone knows the price, so the exposure shows. In Procore this record is a change event, and it can be created from an RFI.",
          "**Price it**: the subcontractor quotes, and you check the quantities, rates and markups against the contract. Ask whether it also costs time. A priced change that is not approved yet is a potential change order (PCO).",
          "**Submit it** to the owner as a change order request, with the cost, the days and the backup.",
          "**Sign it**: a change order signed by someone with authority amends the contract. Only then is the extra work billed.",
          "**Update** the budget, the schedule and the change log."
        ]
      },
      {
        "part": "deep",
        "h": "When work must start before the price is agreed",
        "tier": "less",
        "p": "Sometimes changed work has to start before the price is agreed. Common practice is to get a written directive from someone with authority before the work starts, and to track the cost of that work from the first day, so it can be priced later. AIA contract forms call this a construction change directive. This is common practice, not a rule from one source: the change clause of your contract decides. Federal contracts have their own rule on written notice, described in Vendors, contracts and procurement."
      },
      {
        "part": "deep",
        "h": "Reviewing a change order: is it owed, and is the price right",
        "tier": "more",
        "table": {
          "head": [
            "Check",
            "What you ask",
            "Records to look at"
          ],
          "rows": [
            [
              "Scope",
              "Is the work already in the contract: the drawings, the specifications, the scope of work?",
              "The contract documents and the bid, with its exclusions"
            ],
            [
              "Cause",
              "Who caused it: an owner request, a design error, a site condition, or the contractor's own mistake?",
              "The RFI, the directive, meeting minutes"
            ],
            [
              "Notice",
              "Was written notice given within the time the contract sets?",
              "The notice letter and its date"
            ],
            [
              "Backup",
              "Are the quantities, hours and materials supported?",
              "Quotes, timesheets, invoices, daily reports"
            ],
            [
              "Price",
              "Do the rates and markups follow the contract?",
              "The contract's rate and markup clauses, and your own estimate"
            ],
            [
              "Time",
              "Are the days claimed on the critical path, and not already absorbed by float?",
              "A time impact analysis on the latest update"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "**A change for conditions nobody foresaw** gets the same checks, with more weight on the records. In federal construction contracts, FAR 52.236-2 covers two kinds of differing site conditions: hidden physical conditions at the site that differ materially from those shown in the contract, and unknown physical conditions of an unusual nature that differ materially from those ordinarily met in that kind of work. The contractor must give written notice promptly and before the conditions are disturbed; the contracting officer investigates, and if cost or time changes, the contract price or time is adjusted. Without that notice, no adjustment is allowed. In contracts written under the older FAR text, the contracting officer may extend the time for the notice; the overhaul text, which agencies have used by class deviation since 2025, drops that extension, so check which text your contract has. So compare the condition with the contract documents and the site data, such as the soil report, check the notice date against when the area was dug or opened, ask for photos and daily reports, and price it yourself. Other contracts have their own clause; read it."
      },
      {
        "part": "deep",
        "h": "Value engineering when the client wants to cut cost",
        "tier": "less",
        "ul": [
          "**What it is**: a change that lowers cost without hurting what the work must do. FAR 52.248-3 defines a value engineering change proposal as one that needs a contract change and reduces the price or cost without impairing essential functions or characteristics.",
          "**What the proposal shows**, in the FAR's list: what changes against the contract, which requirements must change, separate cost estimates before and after, what the owner pays to put it in place, such as redesign and testing, the effect on other costs such as operation and maintenance, the date a decision is needed, and any earlier submissions.",
          "**What to weigh**: the saving against the risk to performance, the days lost to redesign and new submittals, the warranty, and the cost of running it for years. A cheaper part that raises maintenance can cost more over its life.",
          "**Who decides**: the owner, after the designer of record checks it. Under the FAR clause, accepting a proposal is the contracting officer's decision alone, and a rejection is given in writing with reasons.",
          "**Who keeps the saving**: under FAR 52.248-3, the government's costs are taken off the saving on the contract, and the government's share of the rest is 45% on a fixed-price contract and 75% on a cost-reimbursement contract; the contractor keeps the remainder. Commercial contracts set their own split."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: reviewing change orders",
        "tier": "more",
        "ol": [
          "**They ask:** Walk me through how you manage a change order. **You say:** I log the event at once, get it priced, check it against the contract and for time, submit it, and bill only after a signed change order. The change log shows the status, amount, days and who must act next.",
          "**Then:** Here are two pending change orders. How do you evaluate them? **You say:** For each: is the work already in the contract, who caused it, was notice on time, is the backup complete, do the rates and markups follow the contract, and are the days claimed on the critical path. Then I accept, reject or negotiate each item, in writing.",
          "**Then:** One is for a field condition nobody foresaw. Is it valid? **You say:** I compare the condition with the contract documents and the site data, and check the notice. On a federal job, FAR 52.236-2 asks for written notice promptly and before the condition is disturbed. Then I ask for photos and daily reports and price it myself.",
          "**Then:** The client refuses to sign. What then? **You say:** I keep the record and follow the contract's dispute steps. If the work must go on, I get a written directive and track its cost from day one, so it can be priced later."
        ]
      },
      {
        "part": "deep",
        "h": "The change log",
        "tier": "more",
        "ul": [
          "One line per change: number, description, source (RFI, owner request, field condition), status, amount, days, and **ball in court**, the person who must act next.",
          "The status moves from event to priced (PCO), then submitted, then approved or rejected.",
          "**Exposure** is the possible cost of changes still pending or not yet priced. Show it on its own line in the cost report.",
          "Review the log every week with the project manager, so the forecast includes pending changes."
        ]
      },
      {
        "part": "deep",
        "trap": "Leaving a change off the log until its price is known. Until it is logged, nobody sees the exposure, and the forecast is too low. Log the event first and add the price later."
      },
      {
        "part": "deep",
        "h": "The monthly cost report",
        "tier": "more",
        "table": {
          "head": [
            "Column",
            "What it means"
          ],
          "rows": [
            [
              "Original budget",
              "The budget at contract award, by cost code"
            ],
            [
              "Approved changes",
              "Signed change orders added since"
            ],
            [
              "Revised budget",
              "Original budget plus approved changes"
            ],
            [
              "Committed cost",
              "Cost agreed in subcontracts and purchase orders"
            ],
            [
              "Actual cost to date",
              "Cost incurred so far"
            ],
            [
              "Cost to complete",
              "The work that is left, priced with what you know today"
            ],
            [
              "Estimate at completion (EAC)",
              "Actual cost to date plus cost to complete"
            ],
            [
              "Variance",
              "Revised budget minus EAC; negative means an overrun"
            ],
            [
              "Pending changes",
              "Exposure not yet approved, on its own line"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "trap": "Taking cost to complete as the budget left over. Revised budget minus actual cost is only what is left to spend. Cost to complete is a new estimate of the remaining work, and it can be larger."
      },
      {
        "part": "deep",
        "h": "Worked example: one cost code",
        "tier": "more",
        "code": "Cost code: electrical rough-in\nRevised budget          $500,000\nActual cost to date     $340,000\nBudget left over        500,000 - 340,000 = $160,000\nCost to complete        $260,000  (the crew's estimate of the work left)\nEAC                     340,000 + 260,000 = $600,000\nVariance                500,000 - 600,000 = -$100,000  (overrun)\n\nEarned value check: the work is 60% done\nEV  = 0.60 x 500,000   = $300,000\nCPI = 300,000 / 340,000 = about 0.882\nBAC / CPI = 500,000 / (300,000 / 340,000) = about $566,700"
      },
      {
        "part": "deep",
        "p": "The two forecasts differ. `BAC / CPI` assumes the rest of the work goes at today's cost efficiency. The crew's estimate says the remaining work will cost more than that. This is the bottom-up EAC in Budget, earned value and KPIs. Report the bottom-up EAC, and explain why it is higher than the trend."
      },
      {
        "part": "deep",
        "h": "Cash flow, billing and retainage",
        "tier": "more",
        "ul": [
          "**S-curve**: cost or progress added up over time. It is flat at the start and the end and steep in the middle. Spread the remaining cost and billing over the schedule to get the cash flow.",
          "**Schedule of values**: the contract price split into billable lines, approved before the first payment. Each monthly pay application bills progress against it. On AIA contracts the forms are G702, the cover sheet, and G703, the continuation sheet with the lines.",
          "**Retainage**: part of each payment held back until the work is finished, usually per line.",
          "**Overbilling** means billing ahead of the work done; **underbilling** is the reverse. When a pay application billed more than the work in place, correct it in the next one, and tell the client if a report overstated progress. On a contractor's monthly WIP schedule some overbilling is normal; see Worked example: over and under billing in Cost forecasting, billing and month-end."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: the monthly cost report",
        "tier": "more",
        "ol": [
          "**They ask:** Walk me through a cost report. **You say:** Per cost code: the original budget, approved changes, the revised budget, committed cost, actual cost, cost to complete, the EAC as actual plus cost to complete, and the variance against the revised budget. Pending changes sit on their own line.",
          "**Then:** Is cost to complete the budget left over? **You say:** No. Budget left is revised budget minus actual cost; cost to complete is a new estimate of the work left. In the worked example, $160,000 is left but the work left costs $260,000, so the EAC is $600,000 and the code is $100,000 over.",
          "**Then:** Earned value gives a lower EAC. Which do you report? **You say:** The bottom-up $600,000, with the reason it is above the $566,700 trend: the crew's estimate says the remaining work will cost more than today's efficiency.",
          "**Then:** How does that reach the client's billing? **You say:** Billing follows the schedule of values and work in place, with retainage held back. Change work is billed only after the change order is signed, and if a pay application overstated progress, I correct it in the next one."
        ]
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**How do you handle a change on a construction job?** A change usually starts as an event: an RFI answer, an owner request, or a condition found in the field. I log it at once as a potential change, for example a change event in Procore, before anyone knows the price, so the exposure shows. The subcontractor prices it. I check the quantities, rates and markups against the contract, and ask whether it also costs time. Then it goes to the owner as a change order request. Nothing is billed as extra work until a change order is signed by someone with authority to sign it. If the work must start first, I get a written directive. I keep one change log with status, amount, days and next step, and review it weekly, so the forecast includes pending changes."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**Walk me through your monthly cost report.** It answers one question: where will this job finish? For each cost code I show the original budget, approved changes, the revised budget, committed cost in subcontracts and purchase orders, actual cost to date, and the cost to complete. Cost to complete is the work that is left, priced with what we know today, not the budget that is left over. Actual cost plus cost to complete is the estimate at completion, and the revised budget minus that is the variance. I show pending changes on a separate line, so leaders see the risk. For cash flow I spread the remaining cost and billing over the schedule, which gives the S-curve. If billing runs ahead of the work, we are overbilled, and I correct it in the next pay application."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**RFI (in construction)**: a formal written question about the drawings, specifications or site.",
          "**Change event**: a Procore record of something that may change cost or time, logged before it is priced.",
          "**Potential change order (PCO)**: a priced change that is not approved yet.",
          "**Change order**: a signed change to scope, price or time. It amends the contract.",
          "**Exposure**: the possible cost of changes that are pending or not yet priced.",
          "**Commitment**: cost already agreed in subcontracts and purchase orders.",
          "**Cost to complete**: the expected cost of the work that is left, priced from today's facts.",
          "**Retainage**: part of each payment held back until the work is finished."
        ]
      }
    ],
    "check": [
      {
        "q": "The owner asks your foreman to add 40 outlets. What happens before anyone bills for them?",
        "a": "Log a change event at once, get the subcontractor's price, check it against the contract and for time, submit it, and bill only after a signed change order. If the work must start first, get a written directive."
      },
      {
        "q": "A cost code has a revised budget of $500,000, actual cost of $340,000 and a cost to complete of $260,000. What is the variance?",
        "a": "EAC = 340,000 + 260,000 = $600,000, so the variance is 500,000 - 600,000 = -$100,000, an overrun."
      },
      {
        "q": "What is overbilling, and what do you do about it?",
        "a": "Billing ahead of the work done. Correct it in the next pay application, and tell the client if a report overstated progress."
      },
      {
        "q": "On a federal job the contractor dug through rock not shown in the soil report and asks for a change order a month later. What do you check first?",
        "a": "Whether written notice was given promptly and before the condition was disturbed, as FAR 52.236-2 requires, then whether the rock differs materially from the contract documents and site data, with photos and daily reports. Without that notice, no adjustment is allowed."
      }
    ],
    "sources": [
      {
        "title": "Procore: RFIs (project-level user guide)",
        "url": "https://support.procore.com/products/online/user-guide/project-level/rfi",
        "why": "RFI roles, ball in court, statuses, change events created from an RFI"
      },
      {
        "title": "Procore library: progress payments",
        "url": "https://procore.com/library/progress-payments",
        "why": "Retainage held on each line of the schedule of values"
      },
      {
        "title": "Archdesk: AIA G702 and G703",
        "url": "https://archdesk.com/product/best-practices/aia-g702-g703-to-owners",
        "why": "Schedule of values on the G703, totals and retainage on the G702"
      },
      {
        "title": "Foundation Software: construction accounting glossary",
        "url": "https://www.foundationsoft.com/learn/construction-accounting-glossary",
        "why": "Overbilling and underbilling"
      },
      {
        "title": "Wikipedia: Schedule of values",
        "url": "https://en.wikipedia.org/wiki/Schedule_of_values",
        "why": "The contract sum split into billable lines"
      },
      {
        "title": "FAR 52.243-4, Changes",
        "url": "https://www.acquisition.gov/far/52.243-4",
        "why": "The federal construction rule on change orders and written notice"
      },
      {
        "title": "PMI Lexicon of Project Management Terms",
        "url": "https://www.pmi.org/pmbok-guide-standards/lexicon",
        "why": "PMI definitions, Version 4.0 (2024); PMI has since published Version 5.0, which needs a sign-in and was not read. A public copy of 4.0: https://www.coloradocollege.edu/offices/its/pmi-lexicon-pm-terms-compressed.pdf"
      },
      {
        "title": "FAR 52.236-2, Differing Site Conditions",
        "url": "https://www.acquisition.gov/far/52.236-2",
        "why": "The two kinds of differing site conditions, notice before they are disturbed, the adjustment"
      },
      {
        "title": "FAR Overhaul: Part 52 deviation text",
        "url": "https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-52",
        "why": "The overhaul text of 52.236-2, which agencies have used by class deviation since 2025: no adjustment without the notice, and no longer an extension by the contracting officer"
      },
      {
        "title": "FAR 52.248-3, Value Engineering, Construction",
        "url": "https://www.acquisition.gov/far/52.248-3",
        "why": "What a value engineering proposal is and contains, who decides, how savings are shared"
      }
    ]
  },
  {
    "id": "pm-delay",
    "title": "Delays and recovery schedules",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning",
      "risk"
    ],
    "order": 12,
    "sub": "How to measure what a delay does to the finish date, win the time back, and report it. The analysis is more important for schedulers; recovery and reporting matter in every program job.",
    "summary": [
      "Model a delay in a copy or a P6 reflection, never in the live schedule.",
      "Insert a fragnet into the latest update, schedule, and compare the finish and the critical path. The difference is the time impact.",
      "Recover time on the driving path: resequence, crash, fast-track or split work, and price each option.",
      "Report early, with the facts, the days lost, the options and a recommendation.",
      "If the delay is not your fault, the analysis supports a request for more time, so check the contract's notice rule early."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A key delivery will be six weeks late. What do you do?",
        "p": "I measure what the delay does to the finish date in a copy of the latest schedule, never in the live one. I add the delay as a few linked activities, schedule again, and compare the finish and the critical path before and after. Then I price ways to win the time back, such as a new sequence or more crews. I report the facts, the days lost, the options and my recommendation early.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The delay is modeled in a copy of the latest update, or in a reflection, which is a copy that Primavera P6 makes for testing changes.",
          "The event goes in as a fragnet, a small set of new or changed activities and links tied into the existing logic.",
          "The time impact is the difference in the finish date before and after, in working days.",
          "Recovery starts on the driving path, and each option has a cost and a risk.",
          "If the delay is not our fault, the analysis supports a request for more time, so I check the contract's notice rule early."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What do you do first when a trade falls behind?** Verify the cause and size on site with the superintendent and foreman. Then measure it in a copy and ask the trade for a written recovery plan.",
          "**The delay happened months ago. Is a time impact analysis still right?** Often not, because it looks forward. A windows analysis or an as-planned versus as-built comparison uses what really happened.",
          "**How does total float differ from free float?** Total float protects the project finish. Free float protects only the start of the next activity.",
          "**What happens when a slip uses up float?** The finish does not move, but the path has less room and may become critical. The next slip then moves the finish."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Testing a delay in the live schedule. The update then mixes facts with guesses, and nobody can tell which dates are real. Use a copy until the delay has happened or the change is approved.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Cutting inspections or tests to win the days back. A skipped test comes back as rework at turnover. Compress the installation, and keep the tests' durations and witnesses.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Measure the impact: a time impact analysis",
        "tier": "more",
        "ol": [
          "Make a copy of the latest updated schedule, or a reflection in P6, so the live schedule stays clean.",
          "Model the event as a **fragnet**: a small set of new or changed activities and links, such as \"switchgear delivery, 6 weeks late\", tied into the existing logic.",
          "Insert the fragnet and schedule again.",
          "Compare the finish date and the critical path before and after. The difference, in working days, is the time impact.",
          "Write down the assumptions, so somebody else can repeat the analysis."
        ]
      },
      {
        "part": "deep",
        "p": "AACE International's Recommended Practice 52R-06 describes time impact analysis as a forward-looking (prospective) method: you add a modeled event to a schedule that does not yet show it. The practice calls itself a guideline, not a standard. Contracts often define a fragnet as a fragmentary network that shows the sequence of new or revised activities."
      },
      {
        "part": "deep",
        "h": "Other delay analysis methods, and concurrent delay",
        "tier": "less",
        "table": {
          "head": [
            "Method",
            "What it does",
            "Limit"
          ],
          "rows": [
            [
              "Impacted as-planned",
              "Adds the delay events to the baseline and schedules again",
              "The simplest and cheapest, but it ignores actual progress"
            ],
            [
              "Time impact analysis",
              "Adds the delay events to the update current when they arose",
              "Shows the likely delay at the time; does not capture what happened later"
            ],
            [
              "Time slice windows",
              "Uses a series of updates, often monthly, to find the critical delay in each window",
              "Needs reliable updates"
            ],
            [
              "As-planned versus as-built windows",
              "Compares key dates on the actual critical path with the baseline, window by window, by practical analysis",
              "Used when updates are few or not reliable; the reasoning must be written out"
            ],
            [
              "Retrospective longest path",
              "Traces the as-built critical path back from the actual finish",
              "Does not see well when the critical path switched"
            ],
            [
              "Collapsed as-built (but-for)",
              "Takes the delay events out of a logic-linked as-built schedule, to see when work would have finished without them",
              "Needs a detailed as-built schedule, which is rare"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "These are the six methods of the Society of Construction Law's Delay and Disruption Protocol (2nd edition, 2017), a UK guidance note; contracts and courts in the US and elsewhere may treat delay differently, so read the contract first. The Protocol says not to wait and see: deal with time as the work goes on. It calls **concurrent delay** two or more delays at the same time, one the owner's risk and one the contractor's, both on the critical path, and says true concurrent delay is rare. Where it happens, the contractor's delay should not reduce the extension of time due, but the contractor recovers extra cost only if it can separate the costs the owner's delay caused. The Protocol also says float is not for the sole use of either party, unless the contract says so."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: delay analysis",
        "tier": "more",
        "ol": [
          "**They ask:** How do you measure the impact of a delay? **You say:** A time impact analysis: in a copy of the latest update I insert a fragnet for the event, schedule, and compare the finish and the critical path before and after. The difference is the time impact.",
          "**Then:** The delay happened months ago. Is that still the right method? **You say:** Often not. After the fact, a windows analysis or an as-planned versus as-built comparison uses what really happened. The SCL Protocol says a forward-looking analysis may no longer be right when the work is long past the event.",
          "**Then:** The owner says the contractor was late at the same time. **You say:** That is concurrent delay: two delays at the same time, one each side's risk, both on the critical path. Under the SCL Protocol it does not reduce the extension of time, but the contractor gets extra cost only for the costs it can separate. The contract decides, so I check it."
        ]
      },
      {
        "part": "deep",
        "p": "An undated question list asks the opening question. No report gives what comes next, so the follow-ups above are likely ones, not reported ones."
      },
      {
        "part": "deep",
        "h": "Recover the time",
        "tier": "more",
        "p": "Start from the driving path to the milestone you care about. The moves are in the table Shortening the schedule in Scope, schedule and critical path: crash (add crews or shifts), fast-track (overlap work), split long activities, and remove lags or constraints that are not real. A new sequence is often the cheapest move, for example installing first the halls whose equipment has arrived. Price each option in cost and risk, and recommend one. Teams use two words for the result: a **recovery schedule** keeps the contract finish by changing the sequence or adding resources, while a **revised schedule** accepts a new finish date. Contracts use these words differently, so check yours."
      },
      {
        "part": "deep",
        "h": "The first days after a trade falls behind",
        "tier": "more",
        "ol": [
          "**Verify the cause and the size.** Walk it with the superintendent and the trade's foreman. Count the crew against the plan, and check materials, drawings, access and inspections.",
          "**Measure it** in a copy of the schedule: what it does to the driving path and to the float on the paths next to it.",
          "**Ask the trade for a written recovery plan**: crews, shifts, sequence, and dates you can check each week. The superintendent owns the recovery in the field; you track it.",
          "**Check the contract**: notice to the subcontractor, or to the owner if the cause is theirs, and the deadline for written notice. On federal jobs, FAR 52.236-15 says a contractor behind the approved schedule must take steps to catch up without extra cost to the government, and the contracting officer may require more shifts, overtime, more days of work and a supplementary schedule showing how progress will be regained.",
          "**Report** the facts, the days, the options and your recommendation. Protect inspections and testing: compress installation, not the tests.",
          "**Absorb or claim**: a slip that float covers, at no cost, is absorbed and recorded. A slip on the critical path that is not your fault gets notice and records, for a request for more time."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a late delivery on the critical path",
        "tier": "more",
        "ol": [
          "**They ask:** Tell me how you recovered a late delivery on the critical path. **You say:** Lead with the numbers: the original date, the new date, the float it used and the days recovered. Then the moves, such as resequencing the halls or adding a shift, and what they cost.",
          "**Then:** What did you do in the first week after the milestone slipped? **You say:** I verified the cause and the crew numbers on site, measured the slip in a copy of the schedule, asked the trade for a written recovery plan, checked the notice rules, and reported the facts and options to the project manager.",
          "**Then:** How does using float change the forecast, and how does total float differ from free float? **You say:** Using float does not move the finish, but it leaves less room: the path may become critical, so the next slip moves the finish. Total float protects the project finish; free float protects only the next activity's start.",
          "**Then:** Did the recovery protect inspections and testing? **You say:** It should. I compress installation, not testing: tests and inspections keep their durations and their witnesses, because a skipped test comes back as rework at turnover."
        ]
      },
      {
        "part": "deep",
        "h": "Report it",
        "tier": "more",
        "ul": [
          "Tell the project manager as soon as you know: the facts, the days lost, the options and your recommendation.",
          "If the delay is not your company's fault, the analysis supports a request for more time. Contracts set a time limit for written notice after a delay starts, so check that rule early.",
          "Keep the delay in the narrative of every update until it is closed.",
          "For how to tell leaders, see Stakeholders, communication and status reporting."
        ]
      },
      {
        "part": "deep",
        "trap": "Testing a delay in the live schedule. The update then mixes facts with guesses, and nobody can tell which dates are real. Use a copy or a reflection, and put the delay into the live schedule only when it has happened or the change is approved."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**A key delivery will be six weeks late. What do you do?** I never test that in the live schedule. I make a copy, or a reflection in P6, and model the delay as a fragnet: a few new activities and links that show the event and tie into the existing logic. I add it to the latest update, schedule again, and compare the finish date and the critical path before and after. The difference is the time impact. Then I look for recovery: a new sequence, more crews, longer shifts or work that can overlap, with the cost of each. I write it up for the project manager with the facts, the days lost, the options and my recommendation. If the delay is not our fault, the analysis supports a request for more time, so I check the notice rules early."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Time impact analysis (TIA)**: a forward-looking method that adds a modeled delay to the latest schedule and measures how far the finish moves.",
          "**Fragnet**: a small set of new or changed activities and links that models one delay or change.",
          "**Reflection**: a P6 copy of a project, used to test changes without touching the live schedule.",
          "**Driving path**: the chain of activities that sets the date of the milestone you care about.",
          "**Recovery schedule**: a plan that keeps the contract finish by changing the sequence or adding resources.",
          "**Revised schedule**: a plan that accepts a new finish date.",
          "**Notice**: the written warning a contract requires within a set time after a delay starts."
        ]
      }
    ],
    "check": [
      {
        "q": "Why do you model a delay in a copy of the schedule?",
        "a": "So the live schedule keeps only facts. The copy shows the impact without mixing a guess into the update."
      },
      {
        "q": "Switchgear will arrive 6 weeks late, and in the copy the finish moves 4 weeks. How can that be?",
        "a": "The delayed activity had about 2 weeks of total float, which absorbed part of the delay. Read the new critical path: the delayed chain may now drive the finish."
      },
      {
        "q": "What is the difference between a recovery schedule and a revised schedule?",
        "a": "A recovery schedule keeps the contract finish by resequencing or adding resources; a revised schedule accepts a new finish. Check how your contract uses the words."
      },
      {
        "q": "The owner and the contractor each caused a delay in the same weeks, both on the critical path. What does the SCL Protocol call it, and what follows?",
        "a": "Concurrent delay. The contractor's delay should not reduce the extension of time due, but the contractor recovers extra cost only if it can separate the costs the owner's delay caused. The Protocol says true concurrent delay is rare, and the contract decides."
      }
    ],
    "sources": [
      {
        "title": "Ankura: Prospective time impact analysis in forensics, a case study",
        "url": "https://ankura.com/insights/prospective-time-impact-analysis-in-forensics-a-case-study",
        "why": "TIA as a forward-looking method under AACE RP 52R-06"
      },
      {
        "title": "MPUG: Time impact analysis, the effect of extra work on the finish date",
        "url": "https://www.mpug.com/articles/time-impact-analysis-extra-work-effect-finish-date/",
        "why": "Adding a modeled event to the schedule and measuring the finish"
      },
      {
        "title": "Law Insider: fragnet clauses",
        "url": "https://lawinsider.com/clause/fragnet/_1",
        "why": "Fragnet as a fragmentary network of new or revised activities"
      },
      {
        "title": "Ten Six: 10 Primavera P6 interview questions",
        "url": "https://tensix.com/10-primavera-p6-interview-questions/",
        "why": "What P6 interviews ask, what-if modeling with reflections"
      },
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Longest path, negative float, updating with actual progress, baselines, ways to recover time"
      },
      {
        "title": "iRecruit: hiring construction schedulers for data centers",
        "url": "https://www.irecruit.co/insights/hiring-construction-schedulers-data-centers-p6-skills-pay",
        "why": "A recruiter's P6 build-and-update test and a switchgear delay scenario (advice to employers, not a candidate report)"
      },
      {
        "title": "Society of Construction Law: Delay and Disruption Protocol, 2nd edition (2017)",
        "url": "https://www.scl.org.uk/sites/default/files/documents/SCL_Delay_Protocol_2nd_Edition_Final.pdf",
        "why": "The six delay analysis methods, concurrent delay, float, do not wait and see. The Protocol's page: https://www.scl.org.uk/resources/delay-disruption-protocol"
      },
      {
        "title": "FAR 52.236-15, Schedules for Construction Contracts",
        "url": "https://www.acquisition.gov/far/52.236-15",
        "why": "A contractor behind schedule catches up at no extra cost; shifts, overtime and a supplementary schedule"
      }
    ]
  },
  {
    "id": "pm-capex",
    "title": "Capex, opex and budget reports",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost"
    ],
    "order": 13,
    "sub": "What counts as capital or operating spend, and how to track a budget each month. More important for budget, capital projects and corporate IT program jobs; less for project controls.",
    "summary": [
      "Capex buys or builds something that lasts more than a year; opex runs the business now.",
      "The accounting team sets the policy; the program manager tags each line and asks when unsure.",
      "Track budget, committed, actual and forecast for every line, every month.",
      "Explain variances above the threshold, and accrue work done but not yet invoiced.",
      "Capital spending usually needs an approved business case first."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is the difference between capex and opex?",
        "p": "Capex, or capital spending, buys or builds something that lasts more than a year, such as servers or an office fit-out, and its cost is spread over its useful life. Opex, or operating spending, runs the business now, such as rent and subscriptions, and is an expense right away. The accounting team sets the policy. I tag each budget line and ask when I am unsure.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Capex pays for an asset expected to last more than a year, or for work that extends an asset's life.",
          "Capex is recorded as an asset and depreciated, which means its cost is spread over its useful life.",
          "Opex is the cost of running the business in the current period, and it is an expense when it is incurred.",
          "The split matters because companies approve, report and tax the two kinds differently.",
          "Each budget line has a capital or operating tag and shows budget, committed, actual and forecast every month."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**When does a variance need an explanation?** When it crosses the agreed threshold, for example 10% or $25,000. If a change order will push it past, I explain it before it does.",
          "**Who decides whether a cost is capital?** Accounting, by its policy. I ask when I am unsure, for example on software, cloud services and small purchases.",
          "**What does committed mean in a budget report?** Cost agreed in purchase orders and contracts, even if it is not invoiced yet.",
          "**What do leaders approve before capital is spent?** Usually a capital request with the business case, the cost estimate, the timing of the spending and the expected benefit. A large overrun often needs a new approval."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Waiting for the invoice to record a cost. If work is done in June and invoiced in July, June's actual cost looks too low. Accrue it, which means recording the cost when the work is done.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Calling a repair capex because the equipment is an asset. A repair that only keeps an asset working is an operating expense. Work that extends the asset's life is capital.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Capital or operating",
        "tier": "more",
        "table": {
          "head": [
            "",
            "Capital expenditure (capex)",
            "Operating expense (opex)"
          ],
          "rows": [
            [
              "What it pays for",
              "An asset expected to last more than a year, or work that extends an asset's life",
              "The cost of running the business in the current period"
            ],
            [
              "Examples",
              "An office fit-out, servers, a fiber build",
              "Rent, subscriptions, support contracts, repairs that only keep an asset working"
            ],
            [
              "In the accounts",
              "Recorded as an asset and depreciated over its useful life",
              "An expense when it is incurred"
            ],
            [
              "Approval",
              "Usually a capital request with a business case",
              "Usually the yearly operating budget"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "The split matters because companies approve, report and tax the two kinds differently. Under IRS Publication 946, property must be expected to last more than one year to be depreciated, and a repair that only keeps an asset working is generally deducted at once. Edge cases, such as software, cloud services and small purchases, depend on company policy and accounting standards, so the accounting team decides. Tag each budget line, and ask when unsure."
      },
      {
        "part": "deep",
        "h": "Track the budget every month",
        "tier": "more",
        "ul": [
          "Keep one sheet by budget line, with budget, committed, actual and forecast, and a tag for capital or operating.",
          "**Committed** is cost agreed in purchase orders and contracts, even if it is not invoiced yet.",
          "Compare actuals with the plan every month, and explain each variance above an agreed threshold, for example 10% or $25,000.",
          "**Accrue** work that is done but not yet invoiced, so the month shows its real cost.",
          "Update the forecast for the rest of the year or the project."
        ]
      },
      {
        "part": "deep",
        "h": "Worked example: a monthly budget view",
        "tier": "more",
        "code": "Office fit-out program, month 6 of 12 ($ thousands)\n\nLine       Type   Budget  Committed  Actual  Forecast  Variance\nFit-out    Capex     400        380     150       420       -20\nCabling    Capex     120         90      60       110       +10\nLicenses   Opex       60         60      30        60         0\nTotal                580        530     240       590       -10\n\nVariance = budget - forecast.\nFit-out is $20K over: explain it (for example, a change order)\nif it is above the threshold, and say what you will do."
      },
      {
        "part": "deep",
        "trap": "Waiting for the invoice to record a cost. If a contractor finished $45,000 of work in June and invoices in July, June's actual cost looks $45,000 too low unless you accrue it."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: capex and the monthly budget",
        "tier": "more",
        "ol": [
          "**They ask:** What is the difference between capex and opex? **You say:** Capex buys or builds something that lasts more than a year and is depreciated over its life; opex runs the business now and is an expense at once. The accounting team sets the policy.",
          "**Then:** A contractor finished $45,000 of work in June but invoices in July. What do you do for June? **You say:** Accrue it, so June shows its real cost. Otherwise June looks $45,000 too low and July too high.",
          "**Then:** When does a variance need an explanation? **You say:** When it crosses the agreed threshold, for example 10% or $25,000. Fit-out at $20,000 over a $400,000 budget is 5%, below both, so I note it and watch the trend. If a change order will push it past, I explain it before it does.",
          "**Then:** Who decides whether a cost is capital? **You say:** Accounting, by its policy. I tag each line and ask when I am unsure, for example on software, cloud services and small purchases."
        ]
      },
      {
        "part": "deep",
        "h": "Capital approval",
        "tier": "less",
        "p": "Before capital is spent, leaders usually approve a capital request: the business case, the cost estimate, when the money will be spent and the expected benefit. Spending against it is tracked by line, and a large overrun often needs a new approval. Ask how your employer's process works and where its thresholds are."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What is the difference between capex and opex?** Capital spending buys or builds something that lasts more than a year, such as an office fit-out, servers or a fiber build. It goes on the balance sheet and is depreciated over its useful life. Operating spending runs the business this year: rent, subscriptions, support contracts and repairs. It is an expense right away. The split matters because companies approve, report and tax the two differently, and the accounting team sets the policy, not the project manager. In a program I keep one budget sheet by line, with budget, committed, actual and forecast, and each line tagged capital or operating. Every month I compare actuals with the plan, explain each variance above the threshold, accrue work done but not yet invoiced, and update the forecast."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Capital expenditure (capex)**: spending on an asset expected to last more than a year. It is recorded as an asset and depreciated.",
          "**Operating expense (opex)**: the cost of running the business in the current period. It is an expense when it is incurred.",
          "**Depreciation**: spreading an asset's cost over its useful life.",
          "**Committed**: cost agreed in purchase orders and contracts but not yet invoiced or paid.",
          "**Forecast**: the expected final spend for the year or the project, updated every month.",
          "**Variance**: the gap between plan and actual or forecast. Explain the ones above the threshold.",
          "**Accrual**: recording a cost when the work is done, even if the invoice comes later.",
          "**Capital approval request**: the business case and estimate that leaders approve before capital is spent."
        ]
      }
    ],
    "check": [
      {
        "q": "A team buys 50 servers and a one-year support contract for them. Which part is capex?",
        "a": "The servers: they last more than a year and are depreciated. The support contract is an operating expense. Edge cases follow company policy."
      },
      {
        "q": "Work worth $45,000 was done in June, and the invoice arrives in July. What do you do at the June close?",
        "a": "Accrue $45,000 in June, so the cost lands in the month the work was done."
      },
      {
        "q": "One budget line is forecast $20,000 over. What do you report?",
        "a": "The variance, its cause (for example a change order), whether it is above the threshold, and the action or the approval you need."
      }
    ],
    "sources": [
      {
        "title": "IRS Publication 946: How to depreciate property",
        "url": "https://www.irs.gov/publications/p946",
        "why": "Property must last more than a year to be depreciated; repairs"
      },
      {
        "title": "Wikipedia: Capital expenditure",
        "url": "https://en.wikipedia.org/wiki/Capital_expenditure",
        "why": "Capital against operating spending"
      },
      {
        "title": "Wikipedia: Accrual",
        "url": "https://en.wikipedia.org/wiki/Accrual",
        "why": "Accrued expenses are recorded when incurred, even if payment comes later"
      }
    ]
  },
  {
    "id": "pm-procore",
    "title": "Procore administration",
    "roles": [
      "pm"
    ],
    "topics": [
      "cost",
      "vendors"
    ],
    "order": 14,
    "sub": "What a Procore administrator sets up and checks: tools, permissions, templates and the link to accounting. Read it first for a Procore administrator job, and skim it for other project controls jobs.",
    "summary": [
      "The administrator owns who can see and do what, and keeps project setup the same across jobs.",
      "Company tools hold data for the whole account; project tools, such as RFIs and the budget, are separate for each project.",
      "Access comes from templates: one level per tool (None, Read Only, Standard or Admin), plus granular permissions when needed.",
      "Give the least access the work needs, build templates by role, and use project templates for new jobs.",
      "When someone cannot see a tool, check the template first, then the tool settings."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What does a Procore administrator do?",
        "p": "I control who can see and do what in Procore, and I keep project setup the same across jobs. I give access through permissions templates built by role, and people get only the access their work needs. Every new job starts from a project template, so it has the same tools, cost codes and workflows. When someone cannot see a tool, I check their permissions template first.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Company tools, such as the directory, hold data for the whole account, while project tools, such as the budget, are separate for each project.",
          "Access comes from a permissions template, a saved set of levels with one level for each tool.",
          "Templates are built by role, such as superintendent or subcontractor, instead of editing users one by one.",
          "People get the least access that their work needs.",
          "A project template gives every new job the same tools, settings, cost codes and workflows."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you keep fifty projects set up the same way?** Every job starts from a project template, and access comes only from role templates. When the standard changes, I change the template and the projects it feeds.",
          "**How does an RFI connect to cost in Procore?** An RFI is a formal written question about the drawings, specifications or site. A change event can be created from it, which links the question to its cost.",
          "**What do you set up for RFIs on a new project?** The RFI manager, the assignees and the distribution list. The ball in court field then shows who must act next.",
          "**How does Procore link to accounting?** Many companies connect it to their accounting system, so commitments, invoices and job costs flow between them. I ask who owns the mapping of cost codes."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Fixing one user when everyone in that role has the same gap. The next person in the role will have the problem too. Fix the permissions template, not the single user.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Treating every access right as a template level. A few tools use role-based privileges set on the user's directory record, for example an accounting approver for the link to accounting.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Company tools and project tools",
        "tier": "more",
        "p": "Procore has two levels. **Company tools**, such as the directory, hold data for the whole account. **Project tools**, such as RFIs, submittals, the budget and change events, are separate for each project. Procore says an administrator has Admin permission on all company tools, manages user permissions and access, configures the company account, builds company reports, and makes administrative requests to Procore's support, customer success and sales teams."
      },
      {
        "part": "deep",
        "h": "Permissions",
        "tier": "more",
        "ul": [
          "Access is set with **permissions templates**: a saved set of levels, one per tool, given to users by role.",
          "As of December 2026, the levels are None, Read Only, Standard and Admin.",
          "A **granular permission** adds one action to a Read Only or Standard user, without making that person an admin.",
          "A few tools use role-based privileges set on the user's directory record, for example an accounting approver for ERP integrations.",
          "Procore advises giving only the access the work needs. Build templates by role, such as superintendent or subcontractor, instead of editing users one by one."
        ]
      },
      {
        "part": "deep",
        "h": "Project templates and tool setup",
        "tier": "more",
        "p": "A **project template** gives every new job the same tools, settings, cost codes and workflows. For RFIs, set the RFI manager, the assignees and the distribution list. Each RFI has a **ball in court** field for the person who must act next, and a status, such as Draft, Open or Closed. An RFI closed straight from Draft gets Closed-Draft. Since January 27, 2025, an RFI moved to the Recycle Bin keeps its status, so an Open RFI stays Open. RFIs deleted before then can still show Recycled. To find deleted RFIs, filter on the Recycle Bin. A change event, or a potential change order, can be created from an RFI, which links the question to its cost. Change orders and cost reports describes what happens next."
      },
      {
        "part": "deep",
        "h": "The link to accounting",
        "tier": "less",
        "p": "Many companies connect Procore to an accounting system (an ERP), so commitments, invoices and job costs flow between them. Postings for this job ask about that link, for example with Sage Intacct: accounts payable and receivable, job costing, budgeting workflows and reports. Ask which system the employer uses and who owns the mapping of cost codes."
      },
      {
        "part": "deep",
        "h": "When a user cannot see a tool",
        "tier": "less",
        "ol": [
          "Check the user's permissions template on that project, for that tool.",
          "Check that the tool is turned on in the project's tool settings.",
          "Check whether the task needs a granular permission or a role-based privilege.",
          "If the same gap would hit everyone in that role, fix the template, not the single user."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: permissions and setup",
        "tier": "more",
        "ol": [
          "**They ask:** What does a Procore administrator do? **You say:** I own who can see and do what, and I keep project setup the same across jobs, with permissions templates by role and project templates for new jobs.",
          "**Then:** A superintendent cannot see the budget tool. Why? **You say:** I check the permissions template on that project for that tool, then whether the tool is turned on in the project's settings, then whether the task needs a granular permission. If everyone in that role has the gap, I fix the template, not the one user.",
          "**Then:** How do you keep fifty projects set up the same way? **You say:** Every new job starts from a project template with the same tools, cost codes and workflows, and users get access only through role templates. When the standard changes, I change the template and the projects it feeds."
        ]
      },
      {
        "part": "deep",
        "p": "No candidate report asks about Procore permissions or project setup, but four Procore administrator postings name them. The follow-ups above are likely ones, not reported ones."
      },
      {
        "part": "deep",
        "h": "A mock Procore demo for a construction team",
        "tier": "less",
        "ol": [
          "**Start from their problem**, in one sentence: for example, an RFI that waited three weeks, or a change nobody logged until the invoice came.",
          "**Show one path, end to end**: an RFI with its ball in court, the answer, a change event created from that RFI, its rough cost on the budget, then the change order and the updated budget.",
          "**If they model in 3D**, show a coordination issue created from a clash, with its assignee, due date and location.",
          "**Keep it short**: ten to fifteen minutes of demo, then their questions. Use their words, such as superintendent and subcontractor, and their own kind of project.",
          "**End with the link to accounting**: which records flow to their ERP, and who owns the cost code mapping."
        ]
      },
      {
        "part": "deep",
        "h": "Certification",
        "tier": "less",
        "p": "As of December 2026, Procore's admin certification is a self-paced course in three parts: configure company settings; configure users and projects; manage tools and data. Each part ends with a final exam, and passing all three earns the Procore Admin certificate. The one administrator posting checked listed it as preferred, not required."
      },
      {
        "part": "deep",
        "h": "Procore's AI tools",
        "tier": "less",
        "p": "As of December 2026, Procore sells **Procore AI** in Digital Coworker packages, generally available since July 2026: ready-made agents, such as Deep Search, RFI and Daily Log, and in the Enterprise package **Agent Studio** to build your own. An agent here is an AI helper that carries out one task. The 2025 launch used the names Procore Helix and Procore Assist, and its Agent Builder takes no new activations."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What does a Procore administrator do?** I own who can see and do what, and I keep project setup the same across jobs. Access is set with permissions templates at two levels: company tools, such as the directory, and project tools, such as RFIs, submittals, the budget and change events. Each tool gets None, Read Only, Standard or Admin. A granular permission adds one extra action to a Read Only or Standard user without making that person an admin. I give people only the access their work needs, and I build templates by role, such as superintendent or subcontractor, instead of editing users one by one. I keep project templates, so every new job starts with the same tools, cost codes and workflows. When someone cannot see a tool, I check the template first."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Company tools and project tools**: company tools hold data for the whole account, such as the directory; project tools, such as RFIs, are separate for each project.",
          "**Permissions template**: a saved set of permission levels by tool, given to users by role.",
          "**Permission levels**: None, Read Only, Standard and Admin, set for each tool.",
          "**Granular permission**: one extra action for a Read Only or Standard user, such as adding users to the directory.",
          "**Role-based privilege**: a rare right set on a user's directory record, such as an accounting approver for ERP integrations.",
          "**Project template**: a starting setup, so new projects get the same tools and settings.",
          "**Ball in court**: the person who must act next on an item such as an RFI.",
          "**Procore Admin certification**: Procore's self-paced course in three parts, each with a final exam."
        ]
      }
    ],
    "check": [
      {
        "q": "What are Procore's four general permission levels?",
        "a": "None, Read Only, Standard and Admin, set for each tool."
      },
      {
        "q": "A superintendent with Standard access to RFIs needs one more action. Do you make them an admin?",
        "a": "No. Add a granular permission to their template, so they get only that action."
      },
      {
        "q": "Where do you look first when a user cannot see a tool?",
        "a": "Their permissions template on that project, then the project's tool settings."
      }
    ],
    "sources": [
      {
        "title": "Procore: Procore Administrator learning path",
        "url": "https://support.procore.com/procore-learning-paths/general-contractor/procore-administrator",
        "why": "What the administrator role covers"
      },
      {
        "title": "Procore: What are permissions in Procore and how do they work",
        "url": "https://support.procore.com/faq/what-are-permissions-in-procore-and-how-do-they-work",
        "why": "Templates, levels, granular permissions, role-based privileges, least access"
      },
      {
        "title": "Procore: RFIs (project-level user guide)",
        "url": "https://support.procore.com/products/online/user-guide/project-level/rfi",
        "why": "RFI roles, ball in court, statuses, change events created from an RFI"
      },
      {
        "title": "Procore certification: Procore Admin, Part 1, configure settings",
        "url": "https://learn.procore.com/product-certification-procore-admin-configure-settings",
        "why": "Part 1 of the admin certification"
      },
      {
        "title": "Procore certification: Procore Admin, Part 2, configure users and projects",
        "url": "https://learn.procore.com/product-certification-procore-admin-configure-users-and-projects",
        "why": "Part 2 of the admin certification"
      },
      {
        "title": "Procore certification: Procore Admin, Part 3, manage tools and data",
        "url": "https://learn.procore.com/product-certification-procore-admin-manage-tools-and-data",
        "why": "Part 3 of the admin certification"
      },
      {
        "title": "Procore: new AI innovations (Groundbreak 2025)",
        "url": "https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations",
        "why": "Procore Helix, Procore Assist and Agent Builder"
      },
      {
        "title": "Procore: Digital Coworker packages (July 2026)",
        "url": "https://www.procore.com/press/procore-introduces-digital-coworker-packages-expands-ai-agent-library-and-previews-skills-to-help-construction-teams-put-ai-to-work",
        "why": "Procore AI packages, the ready-made agents and Agent Studio"
      },
      {
        "title": "Procore: About Agent Builder",
        "url": "https://support.procore.com/products/online/user-guide/project-level/agent-builder/about-agent-builder",
        "why": "Agent Builder takes no new activations"
      },
      {
        "title": "Procore: About change events",
        "url": "https://support.procore.com/products/online/user-guide/project-level/change-events/tutorials/about-change-events",
        "why": "Change events, the budget ROM and the link to budget changes"
      },
      {
        "title": "Procore: Create coordination issues from Clash Manager",
        "url": "https://support.procore.com/products/online/user-guide/project-level/create_coordination_issues",
        "why": "Coordination issues created from Navisworks clashes, with type, assignee, due date, location and trade"
      }
    ]
  },
  {
    "id": "pm-dcbuild",
    "title": "Data center construction programs",
    "roles": [
      "pm"
    ],
    "topics": [
      "planning",
      "datacenter"
    ],
    "order": 15,
    "sub": "What drives a data center construction schedule, how commissioning runs in levels, and what to do when equipment is late. More important for data center TPM, scheduler and project controls jobs at data center builders.",
    "summary": [
      "Power drives a data center schedule: long-lead electrical gear, setting it, energization, then commissioning.",
      "Commissioning runs in levels, from factory tests at Level 1 to the integrated systems test at Level 5.",
      "Installed does not mean ready to test, so tests, test equipment and people are activities in the schedule.",
      "A late piece of switchgear delays the halls and tests it feeds, so trace them and resequence.",
      "Level names differ by client and are not Uptime Tiers, so read the job's commissioning plan."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What drives a data center construction schedule?",
        "p": "Power drives it in most cases. The main path runs through electrical equipment that takes months to make and deliver, such as switchgear and generators, then setting it and switching on permanent power. Commissioning, the staged testing, comes last and ends with the whole facility tested together. Installed does not mean ready to test, so I schedule the tests, the test equipment and the people as real activities.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The main path starts with long-lead electrical equipment, such as switchgear, generators, transformers and uninterruptible power supply (UPS) systems.",
          "Permanent power has to be energized before the systems can be started up and tested.",
          "Commissioning runs from factory tests at Level 1 to the integrated systems test at Level 5.",
          "Each test is an activity with its own duration, predecessors, equipment and people.",
          "Lead times change with the market, so I ask the supplier and quote them with a date."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**The switchgear is set on Friday. Can its functional test start on Monday?** Only if the steps between are done: installation checks, energization, startup and pre-functional checks. The test equipment, technicians and witnesses must also be booked.",
          "**Who decides that the integrated test can start?** One named person, on criteria written beforehand: Level 4 tests passed or open items accepted, no top-priority issues, an approved procedure, and equipment and people booked.",
          "**Why does a late Level 4 test matter so much?** Level 4 tests each system on its own. The integrated test needs everything before it finished, so a late Level 4 test moves Level 5.",
          "**Why build the cooling plant early?** Its own tests need permanent power, and the halls need cooling before load banks, a kind of test equipment, heat them.",
          "**How do you connect a new phase to live halls?** Shut down one path under a written procedure while the other carries the load. Keep the window short and agree it with the customer."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying the equipment is installed, so it is ready to test. Energization, startup checks, load banks, technicians and witnesses still have to come first, and each needs its place in the schedule.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Assuming commissioning level names mean the same on every job. They vary by client, and some sources describe seven stages, 0 to 6. Read the job's commissioning plan.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "What drives the schedule",
        "tier": "more",
        "flow": [
          "Order long-lead electrical equipment: switchgear, generators, transformers, UPS systems",
          "Factory witness test (Level 1), then delivery",
          "Set and connect the equipment (Level 2 checks)",
          "Energize permanent power, then start up each system (Level 3)",
          "Test each system on its own (Level 4), then the whole site together (Level 5)",
          "Turn over tested space to the owner or the customer"
        ],
        "cap": "Power usually drives the main path. Lead times change with the market, so ask the supplier and quote them with a date. The parts of the power chain are in Data center and colocation basics."
      },
      {
        "part": "deep",
        "h": "Commissioning levels",
        "tier": "more",
        "table": {
          "head": [
            "Level",
            "What happens"
          ],
          "rows": [
            [
              "Level 1",
              "Factory witness test: tests at the factory, watched by the buyer, before the equipment ships"
            ],
            [
              "Level 2",
              "Delivery and installation checks"
            ],
            [
              "Level 3",
              "Startup and pre-functional checks"
            ],
            [
              "Level 4",
              "Functional performance tests: each system tested on its own against its design"
            ],
            [
              "Level 5",
              "Integrated systems test (IST): the whole facility runs together, and failures such as a utility outage are simulated"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "p": "Sources agree on Level 1 and Level 5. IFMA and JLL describe seven stages, 0 to 6, with design at 0 and handover to operations at 6. Level names vary by client and are not Uptime Tiers, so read the job's commissioning plan."
      },
      {
        "part": "deep",
        "h": "Plan the tests as work",
        "tier": "more",
        "ul": [
          "Installed does not mean ready to test. Put each test in the schedule as an activity with its own duration and predecessors.",
          "Schedule what each test needs: test equipment such as load banks, the commissioning agent, the vendor's technicians and the owner's witnesses.",
          "The integrated systems test needs everything before it finished, so it sits at the end of the critical path. A late Level 4 test moves Level 5."
        ]
      },
      {
        "part": "deep",
        "p": "The go or no-go decision before energization and before the integrated test, the readiness tracker, and what to do when a test fails, such as cooling that does not recover after a utility-loss test, are in Commissioning: test scripts, failed tests and turnover."
      },
      {
        "part": "deep",
        "h": "When equipment is late",
        "tier": "more",
        "p": "Trace what the late item feeds: which halls, which systems and which tests. Model the delay in a copy of the schedule, as in Delays and recovery schedules. Then resequence: commission first the halls whose equipment has arrived, move crews, or overlap tests where the commissioning plan allows. Tell the customer early if a turnover date moves."
      },
      {
        "part": "deep",
        "h": "Follow-up chain: what drives a data center schedule",
        "tier": "more",
        "ol": [
          "**They ask:** What drives a data center build schedule? **You say:** Power, in most cases: the long-lead electrical gear, its factory test and delivery, setting it, energizing permanent power, then commissioning from startup to the integrated systems test. The cooling plant needs that power before its own tests.",
          "**Then:** The switchgear for Hall 1 is set on Friday. Can its functional test start on Monday? **You say:** Not unless the steps between are done and scheduled: installation checks, energization, startup and pre-functional checks, the load banks, and the commissioning agent, the vendor's technicians and the owner's witnesses.",
          "**Then:** The switchgear for Hall 2 will be 8 weeks late. What do you do? **You say:** Trace what it feeds, model the delay in a copy of the schedule, and resequence: commission Hall 1 first, move crews, and overlap tests where the commissioning plan allows. I tell the customer early if a turnover date moves.",
          "**Then:** Who decides that the integrated test can start? **You say:** One named person, on criteria written before the day: every Level 4 test passed or its open items accepted, no top-priority issues open, the procedure approved, and the load banks, technicians and witnesses booked. The details are in Go or no-go: energization and the integrated test."
        ]
      },
      {
        "part": "deep",
        "h": "MEP coordination and clashes",
        "tier": "less",
        "ul": [
          "**MEP** means mechanical, electrical and plumbing; on a data center it also covers the cooling plant, cable trays, busway and fire protection. The systems themselves are in MEP in one page, in The owner's side of capital projects.",
          "**Model, then check for clashes.** Each trade models its systems in 3D in the building information model (BIM). A clash run finds places where ducts, trays, pipes and structure take the same space, or leave no room to work or maintain.",
          "**Track each clash like an issue**: an assignee, a due date, a location and a trade. In Procore, coordination issues can be created straight from clashes found in Navisworks, with types such as Clash, Coordination and Design Review.",
          "**Settle them in coordination meetings before install**, hall by hall, and check the field against the model, for example measured openings, embeds and equipment pads, before anything is fabricated.",
          "**Records**: a fix that changes the design goes to the designer as an RFI; changed equipment goes through a submittal; cost or time goes through a change event. Keep the updated model and the meeting notes with them."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: a tight interface in a data hall",
        "tier": "less",
        "ol": [
          "**They ask:** Tell me about a tight MEP interface in a data hall that you resolved before install. **You say:** Name the spot and the systems, such as busway and chilled water pipe over the same aisle, how the clash was found, the fix, and the days it saved compared with fixing it after install.",
          "**Then:** Which systems conflicted, and did the field match the model? **You say:** Be exact: the elevation, the clearances, and what the field measurements showed against the BIM model. If they differed, say which one you trusted and why.",
          "**Then:** Who approved the fix, and what records back it up? **You say:** By role and record: the designer of record answers the RFI, the trade resubmits its shop drawing, and any cost goes through a change event. Name only the records you can point to."
        ]
      },
      {
        "part": "deep",
        "h": "Owner-furnished equipment, from receipt to warranty",
        "tier": "less",
        "p": "Under OFCI, owner furnished and contractor installed, the owner buys long-lead gear such as switchgear, generators and UPS systems, and the contractor installs it. Each handoff needs a named owner in the contract, agreed in writing before the gear ships: who witnesses the factory test, who books the delivery, who receives it and inspects it for damage, who stores and protects it on site, who sets and connects it, who brings the vendor's technician for startup, and when the warranty starts. Settle the warranty start in writing, because months can pass between delivery and use. The contract terms for equipment buys, such as OFCI, change orders and back charges, are in Procurement and sourcing."
      },
      {
        "part": "deep",
        "h": "Checking a design and judging materials",
        "tier": "less",
        "ul": [
          "**Reviews at set points**, each with entry and success criteria, as in Design reviews and the quality plan, in Agile, Scrum and hybrid delivery.",
          "**Shop drawings and submittals**: the contractor checks them for accuracy, completeness and compliance with the contract before submitting, and work done before approval is at its own risk. FAR 52.236-21 adds that approval does not relieve the contractor of errors or omissions in them.",
          "**Materials**: compare product data and samples with the specification, ask for test reports, and build a mockup for anything seen or hard to change.",
          "**Inspection**: under FAR 52.246-12, the contractor keeps an inspection system and records, government inspections do not take that duty away, and rejected work is fixed or replaced at the contractor's cost. Acceptance is final, except for hidden defects, fraud, gross mistakes amounting to fraud, and warranty rights."
        ]
      },
      {
        "part": "deep",
        "h": "Follow-up chain: design, procurement and materials",
        "tier": "less",
        "ol": [
          "**They ask:** How do you verify that a design is right? **You say:** Reviews at set points with criteria agreed beforehand, a second engineer checking the main calculations, and the people who will build, test and run it in the review. Each finding gets an owner and a date.",
          "**Then:** A long-lead item is late from the supplier. What do you do? **You say:** Trace what it feeds, model the delay in a copy, and resequence. With the buyer, push the supplier for a firm date and look at other sources or a temporary unit.",
          "**Then:** How do you judge construction materials? **You say:** Against the specification: product data, samples, test reports, and a mockup for anything that is seen or hard to change. Rejected material is replaced at the contractor's cost."
        ]
      },
      {
        "part": "deep",
        "h": "Power and cooling: the order of work for a reliability target",
        "tier": "less",
        "p": "The redundancy target, such as N+1 or 2N, decides what must be built and tested before load arrives; the levels are in Redundancy: what each level survives, in Data center and colocation basics. Plan the order so each path can be energized and tested on its own and then together."
      },
      {
        "part": "deep",
        "ol": [
          "**Permanent power first**: the utility service and the medium-voltage switchgear, then the transformers, so that the plant can run on permanent power and not on temporary generators.",
          "**Path A, then path B**, each from the switchgear to the UPS and the floor distribution, each started up and tested on its own before the next one is connected.",
          "**Generators and transfer switches** with each path, tested with load banks.",
          "**The cooling plant early**, because its own tests need permanent power, and the halls need cooling before load banks heat them.",
          "**Both paths together last**: the transfer between them, maintenance on one path while the other carries the load, and the failure tests of the integrated systems test."
        ]
      },
      {
        "part": "deep",
        "p": "On a campus built in phases, the halls already in use must keep running while the next phase is tied in. Each tie-in to live equipment needs a planned shutdown of one path with a written method of procedure, while the other path carries the load. For that window the live halls run on one path, so keep it short and agree it with the customer."
      },
      {
        "part": "deep",
        "h": "Live electrical work during a build or an emergency",
        "tier": "less",
        "ul": [
          "**The rule**: OSHA's rule for general industry, 29 CFR 1910.333, says live parts must be deenergized before anyone works on or near them, unless the employer can show that deenergizing adds or increases hazards, or is infeasible because of the equipment's design or operational limits. Construction work falls under 29 CFR 1926.416, which requires deenergizing and grounding a circuit, or guarding it, before work near it.",
          "**What counts**: OSHA's examples of added hazards are cutting off life support equipment, emergency alarm systems, ventilation of hazardous locations, or the lighting of an area. Its examples of infeasibility are testing that can only be done with the circuit energized, and work on circuits that are an integral part of a continuous industrial process in a chemical plant that would otherwise have to shut down completely. OSHA has written that a shutdown that would only interrupt production does not make deenergizing infeasible.",
          "**In a data center**, redundancy is the way out: move the load to the other path and deenergize the one you work on, with lockout and tagout, under a written method of procedure.",
          "**If work truly must be done live**: OSHA requires qualified persons, other safe work practices and suitable protective equipment. The site's energized work procedure, usually built on the NFPA 70E standard, adds a written justification approved by the person with authority and the protective equipment named on the arc flash label.",
          "**In an emergency**: make the area safe and call the qualified electrical staff and the site's emergency procedure. The program manager's part is to keep people out, inform the customer, and record what happened; never to direct live work. The technician side is in Safety and procedure."
        ]
      },
      {
        "part": "deep",
        "h": "What makes a hyperscale program different",
        "tier": "less",
        "ul": [
          "**Scale and repeats**: several large buildings on one campus, built from one standard design. One contractor's campus for a hyperscale client has five buildings of twelve data halls each, about 250 MW of IT load, and each building follows a standardized deployment model so it can be repeated quickly.",
          "**Phased turnover**: halls and buildings are handed over in phases, so the owner adds capacity as demand grows, while the next phase is still being built.",
          "**The owner buys early**: long-lead electrical and mechanical gear is bought by the owner or through an early procurement plan, often as OFCI.",
          "**What it means for a project manager**: the same schedule logic repeats, so lessons from building 1 should shorten building 2, and supply of the standard equipment drives every phase."
        ]
      },
      {
        "part": "deep",
        "h": "EPC sequencing in the schedule",
        "tier": "less",
        "p": "In engineering, procurement and construction (EPC) work, the schedule links the three. An equipment order cannot be placed before its specification is issued; the foundations and connections need the vendor's certified drawings; construction needs drawings issued for construction; and installation waits for delivery. So model engineering deliverables, the purchase order, vendor drawings, fabrication, the factory test and shipping as activities with links, not as dates on a list. A late drawing then shows its real effect on the delivery and the install."
      },
      {
        "part": "deep",
        "h": "What interviewers look for",
        "tier": "less",
        "p": "Postings for data center TPM jobs ask for a working knowledge of construction milestones and of how they move other dates, such as network deployment. One forum account of a data center program manager loop (2023) says interviewers expect a solid grasp of the domain and of how your work affects other teams, not expert depth, and that a round may ask you to plan a program's phases and workstreams. That is one report, so treat it as a hint."
      },
      {
        "part": "deep",
        "h": "Say it in 60 seconds",
        "tier": "more",
        "tip": "**What drives a data center construction schedule?** Power. The main path usually runs through long-lead electrical equipment, such as switchgear, generators, transformers and UPS systems, then setting that equipment, permanent power and energization, and then commissioning. Commissioning has levels. Level 1 is the factory witness test before the equipment ships. Level 2 checks the delivery and installation. Level 3 is startup and pre-functional checks. Level 4 tests each system on its own, and Level 5 is the integrated systems test, where the whole facility runs together and failures, such as a utility outage, are simulated. Installed does not mean ready to test, so I schedule the tests, the test equipment and the people as real activities. If one piece of switchgear is late, I trace which halls and tests it feeds and resequence around them."
      },
      {
        "part": "deep",
        "h": "Key terms",
        "tier": "more",
        "ul": [
          "**Long-lead equipment**: equipment that takes months to make and deliver, such as switchgear, generators and transformers.",
          "**Energization**: the first time permanent power is switched on to the equipment.",
          "**Level 1, factory witness test**: tests at the factory, watched by the buyer, before the equipment ships.",
          "**Levels 2 and 3**: delivery and installation checks, then startup and pre-functional checks.",
          "**Level 4, functional performance test**: each system tested on its own against its design.",
          "**Level 5, integrated systems test (IST)**: the whole facility tested together, with simulated failures.",
          "**Turnover**: handing finished, tested space to the owner or the customer."
        ]
      }
    ],
    "check": [
      {
        "q": "What is a Level 5 test?",
        "a": "The integrated systems test: the whole facility runs together, with simulated failures such as a utility outage."
      },
      {
        "q": "The switchgear for hall 2 will be 5 weeks late. What do you do first?",
        "a": "Trace what it feeds: the halls, systems and tests on its path. Model the delay in a copy, then resequence, for example by commissioning hall 1 first."
      },
      {
        "q": "Are commissioning levels the same as Uptime Tiers?",
        "a": "No. Levels are test stages during the build; Tiers rate how redundant the design is. Level names also vary by client."
      }
    ],
    "sources": [
      {
        "title": "Data center commissioning (practitioner newsletter)",
        "url": "https://peterjwicks.substack.com/p/data-center-commissioning",
        "why": "Commissioning Levels 1 to 5"
      },
      {
        "title": "IFMA FMJ: Beyond traditional NEBB",
        "url": "https://fmj.ifma.org/beyond-traditional-nebb",
        "why": "Seven commissioning stages, 0 to 6"
      },
      {
        "title": "JLL: The seven stages of data center commissioning",
        "url": "https://www.jll.com/en-ca/guides/do-you-know-the-seven-stages-of-data-center-commissioning",
        "why": "Seven stages, from design to handover"
      },
      {
        "title": "iRecruit: hiring construction schedulers for data centers",
        "url": "https://www.irecruit.co/insights/hiring-construction-schedulers-data-centers-p6-skills-pay",
        "why": "A recruiter's P6 build-and-update test and a switchgear delay scenario (advice to employers, not a candidate report)"
      },
      {
        "title": "Procore: Create coordination issues from Clash Manager",
        "url": "https://support.procore.com/products/online/user-guide/project-level/create_coordination_issues",
        "why": "Coordination issues created from Navisworks clashes, with type, assignee, due date, location and trade"
      },
      {
        "title": "FAR 52.236-21, Specifications and Drawings for Construction",
        "url": "https://www.acquisition.gov/far/52.236-21",
        "why": "Shop drawings: the contractor's check before submitting; approval does not relieve errors"
      },
      {
        "title": "FAR 52.246-12, Inspection of Construction",
        "url": "https://www.acquisition.gov/far/52.246-12",
        "why": "The contractor's inspection system, rejected work, when acceptance is final"
      },
      {
        "title": "Haskell: campus for a confidential hyperscale technology provider",
        "url": "https://www.haskell.com/project/confidential-hyperscale-technology-provider/",
        "why": "One contractor's example: five standard buildings, phased turnover, long-lead procurement, CMAR"
      },
      {
        "title": "OSHA 29 CFR 1910.333, Selection and use of work practices",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
        "why": "Deenergize before work unless it adds hazards or is infeasible, with OSHA's examples; other safe practices when parts stay live; lockout and tagging"
      },
      {
        "title": "OSHA letter of interpretation, 19 December 2006: continuous industrial processes",
        "url": "https://www.osha.gov/laws-regs/standardinterpretations/2006-12-19",
        "why": "A shutdown that would only interrupt production does not make deenergizing infeasible"
      },
      {
        "title": "OSHA 29 CFR 1926.416, General requirements (construction electrical safety)",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.416",
        "why": "On construction work, deenergize and ground a circuit, or guard it, before work near it"
      }
    ]
  }
]);
