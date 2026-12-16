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
    "sub": "What each employer says about its stages and how it scores answers, so you know what to practice.",
    "summary": [
      "Amazon and Google publish the most. Both score structured answers against a fixed standard, and both ask for real examples in the STAR form.",
      "Amazon program manager phone screens are about half behavioral and half functional. Amazon TPMs get a writing assessment 2 days before a loop of five 55-minute interviews.",
      "Google scores every candidate on clear rubrics with role-related, open-ended questions. Its current pages no longer name the attributes that older guides and prep sites list.",
      "Micron, DataBank and Eaton publish little about their stages. Prepare the posting's skills and their stated values, and treat stage lists from prep sites as reports only."
    ],
    "blocks": [
      {
        "h": "Structured interviews, in one paragraph",
        "p": "Google's research guide on structured interviewing describes the method: every candidate for a job gets the same vetted questions, and interviewers score answers against a rubric written in advance, from poor to outstanding. Verizon describes the same method in its own hiring pages. This is why vague answers score low: a rubric rewards specific actions, decisions and results."
      },
      {
        "h": "Two kinds of question",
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
        }
      },
      {
        "h": "What each employer publishes",
        "table": {
          "head": [
            "Employer",
            "Stages published",
            "Scoring or values"
          ],
          "rows": [
            [
              "Amazon",
              "Yes, per role (phone screen, writing assessment for TPMs, loop)",
              "16 Leadership Principles; 2 or 3 behavioral questions per interviewer"
            ],
            [
              "Google",
              "Yes (assessments, recruiter calls, project work for some roles, panel, decision)",
              "Clear rubrics; role-related open-ended questions; no AI tools in interviews"
            ],
            [
              "GitLab",
              "Yes, 7 stages in the candidate handbook",
              "Three operating principles since November 2026; CREDIT kept as heritage"
            ],
            [
              "Twilio",
              "Yes, 6 steps; 45 to 60 minutes each",
              "Five Twilio Magic values; \"bring them to life with real stories\""
            ],
            [
              "Verizon",
              "Yes, general (assessments for some roles, structured interviews)",
              "Trust, Care, Excellence; behavioral, situational and knowledge questions"
            ],
            [
              "Micron",
              "No experienced-hire page",
              "Six values: People, Innovation, Tenacity, Collaboration, Customer Focus, Speed"
            ],
            [
              "Eaton",
              "No stage list; STAR per its interview tips",
              "Six leadership attributes"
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
        "h": "Amazon program manager loops",
        "ul": [
          "Program manager: a 60-minute phone screen, about half Leadership Principles and half functional. The loop covers program management, stakeholder management and a writing exercise.",
          "Technical program manager: a 60-minute technical phone screen with a senior leader, a writing assessment sent 2 days before the loop, then five 55-minute interviews, with at least one system design question. Competencies: program management, stakeholder and partner management, technical depth.",
          "Amazon asks for \"I\", not \"we\", and for metrics. It recommends STAR but does not require it."
        ]
      },
      {
        "trap": "Do not prepare for Google's \"four attributes\" or \"Googleyness\" from prep sites as if they were official. Google's current hiring pages do not use those words. Prepare for what the pages do say: structured rubrics, role-related open-ended questions, how you handle ambiguity, how you work with people, and your leadership style."
      },
      {
        "trap": "GitLab's CREDIT values page now redirects to its operating principles. Lead with Speed with Quality, Ownership Mindset and Customer Outcomes. Mention CREDIT only as the earlier framework."
      },
      {
        "tip": "Write one story per competency in the behavioral page, then tag each story with the values it shows for each employer. Six to eight true stories cover most behavioral questions at every employer here."
      }
    ],
    "check": [
      {
        "q": "How long before an Amazon TPM loop does the writing assessment arrive?",
        "a": "2 days before the loop."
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
        "why": "Phone screen split and loop competencies"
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
    "sub": "How work is bought, defined, changed and accepted, and who carries the risk at each step.",
    "summary": [
      "Match the document to the stage: RFI to learn the market, RFP to compare full proposals, RFQ to price a defined buy.",
      "Contract type decides who carries cost risk: the vendor under firm fixed price, the buyer under cost reimbursable and time and materials.",
      "A statement of work with measurable deliverables and acceptance criteria prevents most disputes before they start.",
      "Scope changes go through written change orders, and a possible supplier delay is reported early in writing with a recommendation."
    ],
    "blocks": [
      {
        "p": "An infrastructure program manager rarely builds anything directly. Contractors install racks and busway, suppliers ship switchgear and chillers, and colocation providers run the building. Much of the job is buying the right work, defining it precisely, controlling changes, and confirming it was done. The examples below use the US Federal Acquisition Regulation (FAR) because it is public and precise. Commercial contracts use the same ideas with different wording."
      },
      {
        "h": "The vendor lifecycle",
        "ol": [
          "Market research: send an RFI to learn options, lead times and price ranges.",
          "Solicitation: send an RFP (or an RFQ for a defined item) with requirements and evaluation factors.",
          "Evaluation and award: score bids only on the stated factors and document the decision.",
          "Contract: the SOW, price, schedule, SLA and acceptance criteria become binding.",
          "Execution: review submittals, track progress, and process change orders in writing.",
          "Acceptance: check the work against the acceptance criteria and sign off.",
          "Review: rate the vendor on a scorecard and let it respond."
        ]
      },
      {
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
        }
      },
      {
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
        }
      },
      {
        "trap": "Leaving a job on time and materials after the scope becomes clear. T&M gives the vendor no profit incentive to control cost, so once experience gives a basis for firmer pricing, move to a fixed price."
      },
      {
        "h": "What a statement of work contains",
        "ul": [
          "Title and scope: the breadth and limits of the requirement.",
          "Background, objectives and requirements: why the work is needed and what it must achieve.",
          "Place and period of performance: where the work happens and for how long.",
          "Deliverables and delivery schedule: each item to be delivered, with dates.",
          "Government or customer furnished equipment and information: what you provide.",
          "Inspection and acceptance criteria: how and where the work is inspected and accepted."
        ]
      },
      {
        "p": "Write requirements as results that can be measured. Federal guidance for performance-based work says to describe the work in terms of required results, not how to do it or how many hours to spend, and to make performance assessable against measurable standards. \"To the customer's satisfaction\" fails that test; \"each circuit load tested and labeled per drawing E-101, with test records uploaded\" passes it."
      },
      {
        "h": "Evaluating bids on more than price",
        "p": "In a tradeoff evaluation you may award to a higher priced bid when its benefits merit the extra cost. Two rules: the factors and their relative importance must be in the solicitation, and the rationale for the tradeoff must be documented. You may evaluate only on the factors you published. Past performance is a standard factor. The other common method, lowest price technically acceptable, permits no tradeoffs: the cheapest acceptable bid wins."
      },
      {
        "h": "SLA credits, worked example",
        "code": "SLA bands (monthly uptime -> credit):\n  99.0% to below 99.99%   10%\n  95.0% to below 99.0%    30%\n  below 95.0%            100%\n\nMeasured uptime 98.7%, monthly bill $20,000\n98.7% is in the 95.0% to below 99.0% band\nCredit = 30% x $20,000 = $6,000\nOnly if claimed within the SLA window"
      },
      {
        "p": "Read every SLA for three things: how uptime is measured, the credit bands, and how to claim. Many SLAs state that credits are the sole remedy. A credit rarely covers the business cost of an outage, so redundancy, not the SLA, is what protects the service."
      },
      {
        "h": "Submittals, change orders and acceptance",
        "p": "Submittals such as shop drawings show how the contractor plans to meet the contract. The contractor must check and coordinate them before submitting and must describe any deviation in writing, separately from the drawings. Your approval does not relieve the contractor of errors it did not disclose. A change order is a written change to scope, method, schedule or price. Under the federal construction changes clause, an informal order counts as a change only after the contractor gives written notice, and costs incurred more than 20 days before that notice are not covered. Acceptance is the formal acknowledgment that the work conforms to the contract's quality and quantity requirements, so check it against the acceptance criteria before you sign."
      },
      {
        "trap": "Giving verbal direction on site. A site lead who says \"just add the extra tray\" creates an unpriced change and a later dispute. Route every change through a written change order with cost and schedule impact before work starts."
      },
      {
        "h": "Scorecards, late suppliers and single sources",
        "p": "Federal past performance evaluations rate factors such as quality, schedule, cost control and management or business relations on five levels, from exceptional to unsatisfactory, and give the contractor 14 calendar days to comment. A commercial scorecard works best the same way: fixed factors, evidence, and a chance to respond. Production surveillance exists to measure progress and spot factors that may delay performance. When a delay is possible, report it in writing early enough for the decision maker to act, with a clear recommendation. A single source of supply, one supplier or one facility, raises the stakes: if it cannot deliver, there is no quick alternative, so list mitigation actions with owners and dates before anything slips."
      },
      {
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
        "why": "Change orders, written notice and the 20-day rule"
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
    "sub": "The power chain, redundancy, Tiers, efficiency, cooling, colocation terms and the capacity math interviews ask for.",
    "summary": [
      "Power flows from the utility through switchgear and transformers to the UPS, PDUs and dual-corded servers on A and B paths, with generators behind a transfer switch.",
      "N+1 survives one unit out; 2N survives a whole set out. Tier III is concurrently maintainable, Tier IV is fault tolerant, and the site gets its lowest subsystem rating.",
      "PUE = total facility energy / IT energy. Use energy (kWh), trend one site, and read it next to total energy.",
      "Usable capacity is the most restrictive of space, power and cooling. Whatever is left over in the others is stranded."
    ],
    "blocks": [
      {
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
        "cap": "A typical path. Large sites duplicate the chain from the UPS onward (or further up) as an A path and a B path."
      },
      {
        "p": "The utility usually delivers medium voltage, around 12 kV or more, which switchgear and transformers step down toward the low voltage, around 120 to 240 V, used at each device. Uptime Institute treats on-site generators as the primary power source and the utility as an economic alternative: utility outages are an expected condition, so generators must start automatically and take the load. The automatic transfer switch moves the load from utility to generator and back, never connecting both at once. The UPS bridges the seconds in between and conditions power for critical load; loads not on UPS must restart on their own. PDUs distribute UPS power to many circuits, and rack PDUs are the power strips inside each cabinet. A dual-corded server plugs one power supply into the A rack PDU and one into the B rack PDU, so it keeps running when either path is down."
      },
      {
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
              "Uptime's 2020 survey found a mean of 8.4 kW per rack, most often 5 to 9 kW"
            ]
          ]
        }
      },
      {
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
              "2N+1",
              "2N plus one spare",
              "A whole set out, with N+1 still on the other side",
              "Rare multiple failures beyond that"
            ]
          ]
        }
      },
      {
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
        }
      },
      {
        "p": "Concurrently maintainable means every component and path element can be removed for planned work without affecting IT; an unplanned failure may still do so. Fault tolerant means a single failure of any system, component or path element does not affect IT, which also requires compartmentalization and continuous cooling. Every Tier requires 12 hours of on-site fuel for the generators. The site rating is the lowest of its subsystem ratings: a Tier IV UPS with a Tier II chilled water plant yields a Tier II site."
      },
      {
        "trap": "Three Tier myths. \"Tier III means 99.982% uptime\": Uptime Institute removed expected downtime per Tier in 2009. \"We are Tier 3.5\" or \"Tier III+\": fractional and incremental Tiers are not recognized and are called misleading. \"Tier III survives any failure\": that is Tier IV."
      },
      {
        "h": "PUE, worked example",
        "code": "PUE  = total facility energy / IT equipment energy\nDCiE = IT equipment energy / total facility energy = 1 / PUE\n\nAnnual total facility energy   8,760 MWh\nAnnual IT energy (PDU outputs) 6,000 MWh\nPUE  = 8,760 / 6,000 = 1.46\nDCiE = 6,000 / 8,760 = 68.5%\nOverhead = 8,760 - 6,000 = 2,760 MWh (cooling, losses, lighting)"
      },
      {
        "p": "The Green Grid says PUE is best used for trends in one facility and for measuring the effect of design and operating changes there. Ideal is 1.0. Measure energy over a period, ideally a year, rather than a one-time power reading. Lowering IT load, for example through virtualization, can raise PUE because fixed overhead stays the same, even though total energy falls. PUE says nothing about how productive the IT is."
      },
      {
        "h": "Temperature and airflow",
        "p": "ASHRAE TC 9.9 recommends a server inlet temperature range of 18 to 27 C for classes A1 to A4, and facilities should be designed and operated to that recommended range. Allowable ranges are wider, for example 15 to 32 C for Class A1; they show where equipment is tested to function, not a design target. In a hot aisle and cold aisle layout, rack fronts draw cool air from a cold aisle and exhaust into a hot aisle. Vacant rack slots are blocked off on the intake side and cable openings sealed so hot air cannot recirculate to the intakes. Containment with curtains, doors or roofs keeps the two airstreams apart, which allows warmer return air, slower fans and more economizer hours."
      },
      {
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
              "A larger space that may contain many cages or private rooms"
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
        }
      },
      {
        "h": "Capacity math",
        "code": "Cabinet level (42U, 1U = 1.75 in, 8 kW budget)\n  Reserved for network: 3U\n  Space:  (42 - 3) / 2U per server = 19.5 -> 19 servers\n  Power:  8 kW / 0.65 kW per server = 12.3 -> 12 servers\n  Fit = min(19, 12) = 12 servers (power-limited)\n\nSuite level (8 kW per cabinet)\n  Space:   100 positions\n  Power:   600 kW / 8 = 75 cabinets\n  Cooling: 500 kW / 8 = 62.5 -> 62 cabinets\n  Usable = min(100, 75, 62) = 62 cabinets (cooling-limited)\n  Stranded: 38 positions and 600 - 62 x 8 = 104 kW of power"
      },
      {
        "tip": "Always round down when fitting equipment into a budget, state which resource binds, and name what is stranded. Interviewers listen for the binding constraint, not just the number."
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
        "why": "N, N+1, 2N, 2N+1 with unit counts"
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
        "title": "Uptime Institute Journal, Rack density is rising",
        "url": "https://journal.uptimeinstitute.com/rack-density-is-rising/",
        "why": "Survey figures for kW per rack"
      },
      {
        "title": "Data Center Knowledge, A forgotten data center cost: lost capacity",
        "url": "https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity",
        "why": "Capacity as a combination of space, power and cooling, and how it fragments"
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
    "sub": "The front-end process at outline level, the cleanroom, tool qualification, cycle time, equipment states, yield and new product readiness.",
    "summary": [
      "Chips are built layer by layer: deposit a film, coat photoresist, expose the pattern, etch, and repeat, with implant and CMP where needed.",
      "An operation with only one qualified tool is single-path. A second qualified tool roughly halves cycle time on a heavily loaded operation.",
      "X-factor = actual cycle time / theoretical cycle time. Utilization, variability and qualified tool count drive it.",
      "State the formula behind every tool KPI: SEMI E10 total uptime counts productive, standby and engineering time as up."
    ],
    "blocks": [
      {
        "p": "A wafer fab builds integrated circuits on silicon wafers. Front-end manufacturing patterns the circuits onto the wafer, layer by layer. Back-end work tests the die, cuts the wafer into chips with a saw, and packages them. A program manager in a fab rarely runs a tool. The job is to get new products and new tools ready on time: tools installed and qualified, recipes released, capacity in place, and the KPIs that show readiness reported honestly."
      },
      {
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
        "cap": "Each chip goes through this kind of loop many times; modern devices have dozens of layers."
      },
      {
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
        }
      },
      {
        "h": "The cleanroom",
        "p": "Tiny particles can ruin a die, so fabs run in cleanrooms. Cleanrooms are classified by particles of a given size per volume of air: Class 100 means fewer than 100 particles of 0.5 micrometers or larger per cubic foot, while typical urban outdoor air has over 1 million. Air is recirculated through HEPA filters from the ceiling to the floor, the room is held at positive pressure so unfiltered air cannot leak in, and staff enter through airlocks in full gowns. Lithography areas use amber light so stray light does not expose the photoresist."
      },
      {
        "h": "Tool qualification and single-path operations",
        "p": "A tool must be qualified for each recipe before it runs product. A single-path operation is one that can run on only one specific tool, often because only one tool is qualified. A new recipe is commonly qualified on one tool first, so new products create single-path operations. If that tool goes down for a long maintenance, the operation has no path at all, and lots wait. Identical hardware does not help unless the other tools are qualified for the recipe."
      },
      {
        "h": "Cycle time and x-factor",
        "p": "Cycle time is how long a lot takes from start to finish, at one operation or through the fab. X-factor is actual cycle time divided by theoretical cycle time, the time with no waiting. An x-factor of 10 means a lot spends 10 times its processing time at the step, mostly in queue. Three drivers push it up: utilization, which hurts sharply above about 85%; variability; and too few qualified tools per recipe."
      },
      {
        "h": "Effect of a second qualified tool",
        "code": "X-factor from a queueing model (INFICON/FabTime)\nUtilization   1 tool   2 tools   3 tools\n70%           3.33     1.99      1.58\n80%           5.00     2.81      2.11\n90%          10.00     5.29      3.75\n\nAt 90% utilization, theoretical time 2 h per lot:\n  1 tool:  10.00 x 2 = 20.0 h at the operation\n  2 tools:  5.29 x 2 = 10.6 h  (47% less)\n  3 tools:  3.75 x 2 =  7.5 h  (63% less)"
      },
      {
        "trap": "Reading \"four identical etchers\" as four paths. If the new recipe is qualified on one of them, the operation is single-path, and a 36-hour PM on that tool stops your lots. Ask \"how many tools are qualified for this recipe\", not \"how many tools are in the group\"."
      },
      {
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
        }
      },
      {
        "code": "Week of 168 h: productive 110, standby 20, engineering 8,\nscheduled down 18, unscheduled down 12\n\nTotal uptime %       = (110 + 20 + 8) / 168 = 82.1%\nManufacturing view % = (110 + 20) / 168     = 77.4%\nProductive share     = 110 / 168            = 65.5%"
      },
      {
        "trap": "Reporting \"availability\" without the formula. Engineering time can be counted as up or left out, so two teams can report 82% and 77% for the same tool. Put the formula next to every tool KPI."
      },
      {
        "h": "Yield basics",
        "p": "Yield is the share of product that passes a step. Wafer yield is the percentage of wafers that reach final probing. Functional die yield is the percentage of chips that pass a yes or no functional test. Parametric yield is the percentage that also meet performance specifications such as speed. With 500 die, 430 functional and 410 in spec, functional yield is 86% and parametric yield is 82%. Defects such as particles cause opens, shorts or failed function, which is why cleanroom discipline and inspection matter."
      },
      {
        "h": "What a new product or tool readiness KPI could measure",
        "ul": [
          "Share of the product's operations with at least two qualified tools, plus a list of the single-path ones.",
          "Tools installed versus planned, and tools qualified versus planned, by week.",
          "Total uptime of the key new tools, with the formula stated.",
          "X-factor at the new product's bottleneck operations.",
          "Yield at the first test steps, trended lot by lot."
        ]
      },
      {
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
    "sub": "From an approved charter to a WBS, a logic network, the critical path and the ways to shorten it.",
    "summary": [
      "The charter authorizes the project; the WBS breaks the approved scope into deliverables, and work outside the WBS is not part of the project.",
      "The critical path is the longest path through the network. Its activities have zero total float, so each day of delay on them moves the finish by a day.",
      "Shortening the project means shortening the critical path: crashing adds resources and cost, fast-tracking overlaps work and adds risk.",
      "The baseline changes only through change control. Otherwise scope creeps in unseen and variance disappears."
    ],
    "blocks": [
      {
        "h": "From charter to schedule",
        "p": "A **charter** formally authorizes the project. It states goals, high-level scope, governance roles, who decides escalations, and high-level budget and milestones, and the sponsor approves it. Planning then breaks that scope into a **work breakdown structure (WBS)**, turns the lowest WBS elements into activities, links them with logic, estimates durations and assigns resources. The approved result is the **baseline**, and progress is measured against it."
      },
      {
        "h": "Work breakdown structure",
        "ul": [
          "A WBS is a product-oriented family tree of deliverables, not an organization chart. Level 2 of a data hall might be power and cooling, network fabric, racks installed, commissioning and project management.",
          "It covers the total work, including contractor and partner work. Work not in the WBS is not part of the project.",
          "A **work package** is the lowest level, where work is planned and progress is measured. A WBS dictionary describes each element.",
          "Far-term work can sit in **planning packages**. Converting them to work packages as the work becomes clear is **rolling wave planning**. GAO advises planning each wave up to a major milestone, such as a design review."
        ]
      },
      {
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
        }
      },
      {
        "h": "Lags, leads and external work",
        "p": "A **lag** is waiting time on a link. It has no effort or resources and cannot be updated with progress. A **lead** is a negative lag. Dependencies can be internal (inside your schedule) or external (another team, a vendor, a customer). Model a vendor lead time as its own activity linked to your work, so you can status it and apply risk to it. A lag or a date-constrained milestone in its place hides the risk."
      },
      {
        "h": "Worked example: critical path",
        "code": "Network (all links finish-to-start, durations in days)\n\nA(3) --+--> B(4) --+--> E(6) ---------------+\n       |           |                        +--> G(2)\n       |           +--> D(2) --+            |\n       |                       +--> F(3) ---+\n       +--> C(5) --------------+\n\nA Site survey   B Power design   C Cage build   D Cooling design\nE Power install F Rack install   G Commissioning\n\nForward pass: ES = latest EF of predecessors, EF = ES + duration\nBackward pass: LF = earliest LS of successors, LS = LF - duration\nTotal float = LS - ES\n\nAct  Dur  ES  EF  LS  LF  Float\nA     3    0   3   0   3    0\nB     4    3   7   3   7    0\nC     5    3   8   5  10    2\nD     2    7   9   8  10    1\nE     6    7  13   7  13    0\nF     3    9  12  10  13    1\nG     2   13  15  13  15    0\n\nPaths: A-B-E-G = 15 (critical)  A-B-D-F-G = 14  A-C-F-G = 13"
      },
      {
        "p": "Read the result: the project takes 15 days and A, B, E and G have zero float. If C slips 4 days, its 2 days of float absorb half and the finish moves to day 17. If D slips 1 day, nothing moves. **Free float** is the part of total float that does not delay the next activity: C can slip 1 day before F moves (F starts at day 9, C ends at day 8)."
      },
      {
        "trap": "Picking the path with the most activities, or the one with the longest single task, as the critical path. Add up each path. Here the 5-activity path is 14 days and the 4-activity path is 15."
      },
      {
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
        }
      },
      {
        "trap": "Crashing a task with float, or forgetting the next-longest path. In the example, cutting E from 6 to 4 days saves only 1 day, because A-B-D-F-G (14 days) becomes critical. Cutting B by 2 days shortens both long paths and gets the project to day 13."
      },
      {
        "h": "Resource leveling",
        "p": "Leveling moves activities or assignments so demand fits the resources you have. If one crew must do C (days 3 to 8) and D (days 7 to 9), delay D to start at day 8: it uses D's 1 day of float and the finish holds at day 15. Delaying C to day 9 instead pushes the finish to day 19."
      },
      {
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
              "Three-point (PERT)",
              "`(O + 4M + P) / 6` from optimistic, most likely and pessimistic values",
              "Uncertain or new work"
            ],
            [
              "Engineering build-up",
              "Sum of detailed estimates for each work element",
              "Detailed design known; slow but easy to audit"
            ]
          ]
        }
      },
      {
        "h": "Milestones, baselines and change control",
        "p": "A **milestone** has zero duration and uses no resources; it marks an event such as power energized. The **baseline** is the approved schedule. Change it only for new or reduced scope or for formal replanning, through a documented change control process. When teams quietly move baseline dates to match their forecast, variance vanishes and performance is hidden. Added work that skips change control is **scope creep**."
      },
      {
        "h": "RACI",
        "p": "A RACI chart shows who is **Responsible** (does the work), **Accountable** (owns the result), **Consulted** (opinion sought) and **Informed** (kept up to date) for each task, deliverable or decision. Each row has exactly one A. Two A on a go/no-go decision is a common cause of stalled cutovers."
      },
      {
        "tip": "In an interview, draw the network, write ES, EF, LS and LF on each box, and say the float out loud. Interviewers test the method more than the arithmetic."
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
        "q": "What is the PERT expected duration for O = 2, M = 5 and P = 14 days?",
        "a": "(2 + 20 + 14) / 6 = 36 / 6 = 6 days."
      }
    ],
    "sources": [
      {
        "title": "GAO Schedule Assessment Guide (GAO-16-89G)",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf",
        "why": "Logic links, lags, forward and backward pass, float, rolling wave, leveling, crashing and fast-tracking, baselines"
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
        "why": "Analogy, parametric and engineering build-up estimates compared"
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
    "sub": "Earned value math, forecasts at completion, reserves, KPI design, utilization and basic supply planning math.",
    "summary": [
      "Earned value compares three numbers: PV (budget for work scheduled), EV (budget for work done) and AC (cost of work done).",
      "SV = EV - PV and CV = EV - AC, and negative is unfavorable. SPI = EV / PV and CPI = EV / AC are the same comparisons as ratios.",
      "EAC = BAC / CPI assumes the remaining work runs at today's cost efficiency. Cumulative CPI tends to give a best case; CPI x SPI gives a higher EAC.",
      "A good KPI leads rather than lags, cannot be shifted by the people it measures, and suits the scale of the data. Utilization near 100% means long queues."
    ],
    "blocks": [
      {
        "h": "The three numbers",
        "p": "**Planned value (PV)** is the budget for the work scheduled by the status date. **Earned value (EV)** is the budget for the work actually completed. **Actual cost (AC)** is what that work cost. Government guides also use BCWS, BCWP and ACWP for the same three. A task earns its full budget when it is complete, whatever it cost, so EV can be compared with both PV and AC."
      },
      {
        "h": "Formulas",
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
              "EAC (general)",
              "AC + (BAC - EV) / index",
              "Index can be CPI, SPI, CPI x SPI or 1"
            ],
            [
              "EAC with CPI",
              "BAC / CPI",
              "Same as the general form with index = CPI"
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
            ],
            [
              "TCPI",
              "(BAC - EV) / (EAC - AC)",
              "Efficiency needed on remaining work to hit the target"
            ]
          ]
        }
      },
      {
        "h": "Worked example: earned value",
        "code": "BAC = $500,000   Status at month 4\nPV  = $200,000   EV = $180,000   AC = $225,000\n\nSV  = 180,000 - 200,000 = -$20,000   (behind plan)\nCV  = 180,000 - 225,000 = -$45,000   (over budget)\nSPI = 180,000 / 200,000 = 0.90\nCPI = 180,000 / 225,000 = 0.80\n\nEAC = 500,000 / 0.80              = $625,000\nETC = 625,000 - 225,000           = $400,000\nVAC = 500,000 - 625,000           = -$125,000\n\nEAC with CPI x SPI (0.72):\n    225,000 + 320,000 / 0.72      = about $669,444"
      },
      {
        "p": "Use `BAC / CPI` when the cause of the cost variance is expected to continue, for example a lower productivity rate. GAO notes that once a program is about 20% complete, cumulative CPI rarely changes by more than 10% and tends to get worse, so an EAC from cumulative CPI is usually a best case. Give a range, such as CPI-based to CPI x SPI-based, and say which assumption each one makes."
      },
      {
        "trap": "Reading SPI = 1.0 at the end as \"on time\". When all work is done, EV equals PV, so SPI returns to 1.0 even for a late project. SV is in dollars. Check the dates and the critical path for real schedule slip."
      },
      {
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
        }
      },
      {
        "h": "Reserves and the cost baseline",
        "p": "The **performance measurement baseline (PMB)** is the time-phased budget that performance is measured against: control account budgets plus undistributed budget. **Management reserve** sits outside the PMB. In GAO guidance it covers unanticipated in-scope effort; once allocated, it becomes part of the PMB for that work. It cannot be used to offset existing cost variances. PMB plus reserves gives the total allocated budget. The word **contingency** means different things in different guides: GAO uses it for funds held at or above the government program office for unknown unknowns, and the DOJ guide uses contingency reserve for the reserve the department holds. Ask which definitions your employer uses."
      },
      {
        "trap": "Moving reserve into an overrun account to bring its CV back to zero before a review. That hides real performance. Report the variance and its cause; reserve funds unplanned work ahead, not past overruns."
      },
      {
        "h": "Choosing KPIs",
        "ul": [
          "**Leading** indicators measure the preventive work that drives results, such as readiness checks done two weeks ahead. **Lagging** indicators count what already happened, such as missed cutovers.",
          "Check who controls each input. GAO found VA wait times were unreliable partly because some schedulers changed the desired date based on open slots, which shortened reported waits. Start clocks from timestamps the measured team cannot change, and audit samples.",
          "Match the measure to the data. Percentage errors such as MAPE are undefined at zero and extreme near zero, so low-volume parts dominate. Scaled errors such as MASE compare accuracy across parts of different volume; MAE cannot, because it is in units.",
          "Watch utilization targets. In a simple M/M/1 queue, time in system is 1 / (mu - lambda), so pushing utilization toward 100% makes waits grow without bound."
        ]
      },
      {
        "h": "Utilization and waiting",
        "code": "Service rate mu = 10 per day, M/M/1, W = 1 / (mu - lambda)\n\nArrivals  Utilization  Avg time in system\n  5.0        50%         0.2 days\n  8.0        80%         0.5 days\n  9.0        90%         1.0 days\n  9.5        95%         2.0 days\n  9.9        99%        10.0 days"
      },
      {
        "h": "Supply planning math",
        "code": "Reorder point (ROP) = expected lead-time demand + safety stock\nSafety stock        = z x std dev of lead-time demand\n\nDemand 40 units/day, lead time 10 days (fixed)\nStd dev of lead-time demand = 30 units, 95% cycle service (z = 1.65)\n\nExpected lead-time demand = 40 x 10   = 400 units\nSafety stock              = 1.65 x 30 = 49.5, round up to 50\nROP                       = 400 + 50  = 450 units\n\nRamp check: 1,200 servers must be installed by week 12.\nInstalls can run in weeks 5 to 12 = 8 weeks.\nRequired rate = 1,200 / 8 = 150 servers per week.\nWith a 4-week supplier lead time, the order for week 12\ninstalls must be placed by week 8."
      },
      {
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
        "q": "Arrivals are 8 per day and the service rate is 10 per day in an M/M/1 queue. What is the average time in system?",
        "a": "1 / (10 - 8) = 0.5 days, at 80% utilization."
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
    "sub": "How to log, score and respond to risks, when a risk becomes an issue, and how changes and decisions are controlled and recorded.",
    "summary": [
      "A risk may happen; an issue has happened or is certain. Keep both, plus assumptions and dependencies, in one RAID log with an owner on every line.",
      "Write each risk as cause, event and consequence, score it with the team's probability and impact scale, and give it a trigger and a planned response.",
      "Threat responses are avoid, transfer, mitigate, accept and escalate; opportunity responses are exploit, share, enhance, accept and escalate. Transfer never removes all responsibility.",
      "Changes to a baseline go through a change request and an authorized decision, and every major decision and incident is recorded so the team learns from it without blame."
    ],
    "blocks": [
      {
        "h": "The RAID log",
        "p": "A RAID log keeps the four things that most often move a plan in one place. Review it in status meetings, not only at kickoff. The test for each line is timing and certainty: a risk is a future event that may not happen, while an issue is already affecting progress."
      },
      {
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
        }
      },
      {
        "h": "The risk register",
        "ul": [
          "**Statement**: the event and its consequence, plus the cause when known. An if-then form keeps them apart. Leave the mitigation out of the statement.",
          "**Owner**: one named person who monitors the risk.",
          "**Trigger**: the sign that the risk is becoming an issue or needs action, for example \"CPI below 0.90\".",
          "**Probability and impact**: levels from the team policy, and the score.",
          "**Response**: the strategy, the actions, the response owner and the expected result.",
          "The DoD guide lists similar fields: statement, likelihood, consequence, mitigation, owner, schedule link and expected closure date."
        ]
      },
      {
        "h": "Scoring",
        "p": "One open textbook scale uses probability levels 0.05, 0.10, 0.30, 0.50 and 0.70 and impact levels 0.10 to 0.90. The score is probability times impact: 0.50 x 0.70 = 0.35. Bands such as green up to 0.15, orange 0.16 to 0.40 and red 0.41 and above sort the register. If your scale is ordinal (levels 1 to 5), the DoD guide warns against fractional scores such as 2.4, which suggest more precision than the scale has."
      },
      {
        "trap": "Averaging the ratings of five experts into a 2.4 likelihood looks rigorous but is not. Agree on one level and record the data behind it."
      },
      {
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
        }
      },
      {
        "p": "Opportunities mirror these. Exploit makes the opportunity certain, for example by moving crews to earn an early-finish bonus. Share partners with a party that can capture it. Enhance raises its probability or impact without guaranteeing it. Accept does nothing. The DoD guide uses the words pursue now, defer, reevaluate and reject for the same decision."
      },
      {
        "trap": "Treating transfer as \"gone\". A contract can move most of the financial risk, but schedule and performance risk cannot be fully transferred, so the risk stays in the register and is monitored. Accepting a risk is not ignoring it either: many programs call it a watch item."
      },
      {
        "h": "When a risk becomes an issue",
        "p": "When the trigger fires, the owner carries out the planned response and the item moves to the issue log. An issue is characterized by its consequence, not its probability. Issues can also appear with no prior risk, and they can create new risks. Plan the contingency in advance, so the switch is a decision you already made."
      },
      {
        "h": "Change control",
        "ol": [
          "Submit a change request: what changes, why now, the requester and the owner.",
          "Assess the impact on scope, schedule, cost, resources and quality.",
          "Decide: approve, reject, defer, or swap scope. A change control board, or the sponsor on smaller projects, makes the call. Board members must be able to commit the teams they represent.",
          "Record the decision: who approved it, when and why.",
          "Update the baseline and the plan, then tell the people affected."
        ]
      },
      {
        "p": "A change that touches an external interface, such as a power feed shared with a tenant, must be coordinated with and approved by every affected stakeholder, not only your own board."
      },
      {
        "h": "Escalation thresholds",
        "p": "Agree in advance what goes up and when: for example, any risk that would move a milestone by more than a week goes to the steering group within one business day. The UK Orange Book asks for clear processes to bring significant issues to leaders quickly, with agreed triggers, and for escalation based on agreed criteria."
      },
      {
        "h": "Decision log and lessons learned",
        "p": "A decision record states the decision, who decided and who was consulted, the alternatives and the reasoning, so settled questions are not reopened without new facts. Lessons learned are captured throughout the project and applied at the start of new work, not only written at closeout."
      },
      {
        "h": "Blameless review",
        "ul": [
          "Assume people acted reasonably on what they knew; look for the system and process gaps.",
          "Look for several contributing factors, not one root cause.",
          "Treat \"human error\" as a prompt to ask why the error was possible.",
          "Turn each finding into a tracked action with an owner and a due date.",
          "Review near misses too, and share lessons across teams."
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
    "sub": "Who to engage and how, what a good status report contains, and how to get decisions made without formal authority.",
    "summary": [
      "Map stakeholders by power and interest, then set the level, cadence and channel of communication for each group.",
      "A status report leads with the status and the bottom line, then what changed, risks and asks, and next milestones with owners and dates.",
      "Each task has one accountable person and each decision has one decider; name them before the meeting.",
      "Escalate early and cleanly when teams cannot agree: why it matters, facts, what you tried, what you need, and no surprises."
    ],
    "blocks": [
      {
        "h": "Stakeholder analysis",
        "p": "A power/interest grid places each stakeholder by how much authority they have over the project and how much they care about its outcome. The quadrant sets the engagement strategy. Review it as people and priorities change."
      },
      {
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
        "h": "Communication plan",
        "p": "For each person or team, write down what they need, how often and through which channel. Contributors need frequent, work-item detail and the in-the-weeds decisions. Beneficiaries such as leaders, partner teams and sponsors need less frequent, high-level updates: what the project is, goals and milestones, current status, and recent decisions that affect them."
      },
      {
        "h": "Status report structure",
        "ol": [
          "**Status and bottom line**: on track, at risk or off track, and the one sentence a reader must know.",
          "**What changed** since the last report.",
          "**Risks, blockers and asks**: what you need from readers and by when.",
          "**Next milestones** with owners and dates."
        ]
      },
      {
        "h": "Sample weekly status",
        "code": "Hall 3 expansion: weekly status, May 12\nStatus: AT RISK (was ON TRACK)\nBottom line: go-live slips from June 2 to June 16 unless\n  we approve $40,000 for temporary cooling by Fri May 16.\n\nWhat changed\n- Chiller vendor moved delivery from May 20 to June 10.\n- Power energized and tested on May 9 (milestone met).\n\nRisks and asks\n- ASK (VP Infra): approve temporary cooling, $40,000, by May 16.\n- RISK: fire sign-off depends on chiller test; owner: site lead.\n\nNext milestones\n- May 19  Temporary cooling installed (owner: facilities)\n- May 23  Fire marshal inspection (owner: site lead)\n- June 2  Customer go-live (owner: PM)\n\nColor rule: GREEN = all milestones on plan. AT RISK = a milestone\nslips without a decision or help. OFF TRACK = a milestone will slip\neven with help."
      },
      {
        "tip": "Write the color rule into the report template. When every PM uses the same rule, leaders can compare projects and trust a green."
      },
      {
        "h": "Writing for executives",
        "p": "Federal plain language guidance says to start with your purpose and the bottom line, put the most important information first, and move background toward the end. For a decision request, the first sentence carries the ask, the amount, the deadline and the consequence of no decision."
      },
      {
        "trap": "Keeping a project green \"because the team is still trying\". Significant problems should reach decision makers quickly through agreed triggers, while there is still time to act. A late red costs more trust than an early at risk."
      },
      {
        "h": "RACI and decision roles",
        "ul": [
          "RACI: Responsible does the work, Accountable has the final say, Consulted gives input before, Informed hears after.",
          "Exactly one A per task. Two A entries on a row is a defect: pick one and move the other to R or C.",
          "Limit R and C. Too many Rs blur ownership; too many Cs bring conflicting opinions.",
          "DACI names a Driver who runs the decision, one Approver who decides, Contributors who advise, and people to Inform.",
          "At GitLab, a DRI (directly responsible individual) owns a decision after consulting others; collaboration is not consensus."
        ]
      },
      {
        "h": "Running a meeting that decides",
        "ol": [
          "Before: name the decision, the one approver, the contributors and the due date.",
          "Share an agenda with the options and the data, so people prepare in writing.",
          "In the meeting: confirm the options, hear contributors, and have the approver decide or set a date to decide.",
          "After: write the decision, the owners and the dates in the notes and the decision log."
        ]
      },
      {
        "h": "Influence without authority and team conflict",
        "p": "Program managers rarely manage the teams they depend on. Build the case in the other team's terms, with data. If two teams still disagree and a serious trade-off is needed, escalate to the leader they share. GitLab's handbook says a good escalation answers four questions: why it matters to the person you escalate to, the relevant details, what you tried, and what you need. Tell the people involved first, so nobody is surprised. After a decision, people may disagree but still commit."
      },
      {
        "h": "Saying no or negotiating scope",
        "p": "Do not say yes or no to a new request on the spot. Log it, estimate the schedule and cost impact, and offer trade-offs: add it and move the date, swap it for other scope, or defer it. No change should be approved without a trade-off, and the decision is recorded."
      },
      {
        "trap": "Agreeing to a request in a hallway or chat and planning to \"file the paperwork later\". Informal changes are a main source of scope creep."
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
    "sub": "Choosing predictive, adaptive or hybrid delivery, how Scrum and Kanban work, what the metrics mean, and how gates fit around Sprints.",
    "summary": [
      "Choose predictive when requirements are fixed and uncertainty is low, adaptive when scope is unclear, and hybrid when parts of a program differ.",
      "Scrum has three accountabilities, five events with timeboxes, and three artifacts, each with a commitment: Product Goal, Sprint Goal and Definition of Done.",
      "Kanban limits work in progress and tracks flow: WIP, throughput, work item age and cycle time. Lead time adds the wait before work starts.",
      "Velocity is a planning tool for one team, never a way to compare teams. Gates in a hybrid program check evidence against agreed criteria."
    ],
    "blocks": [
      {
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
        }
      },
      {
        "h": "Scrum accountabilities",
        "ul": [
          "**Product Owner**: one person, not a committee. Accountable for Product Backlog management, including ordering it. Others change the backlog by convincing the Product Owner. Only the Product Owner can cancel a Sprint.",
          "**Scrum Master**: accountable for the Scrum Team's effectiveness.",
          "**Developers**: create the Sprint plan, the Sprint Backlog.",
          "A Scrum Team is typically 10 or fewer people."
        ]
      },
      {
        "h": "Scrum events and timeboxes",
        "table": {
          "head": [
            "Event",
            "Purpose",
            "Timebox (for a one-month Sprint)"
          ],
          "rows": [
            [
              "Sprint",
              "Container for all other events; produces a usable Increment",
              "One month or less, fixed length"
            ],
            [
              "Sprint Planning",
              "Sets the Sprint Goal, selects items, plans the work",
              "8 hours maximum"
            ],
            [
              "Daily Scrum",
              "Developers inspect progress toward the Sprint Goal and adapt the plan",
              "15 minutes, every working day"
            ],
            [
              "Sprint Review",
              "Team and stakeholders inspect the Increment and decide next steps",
              "4 hours maximum"
            ],
            [
              "Sprint Retrospective",
              "Team inspects how it worked and plans improvements",
              "3 hours maximum"
            ]
          ]
        }
      },
      {
        "p": "For shorter Sprints, Planning, Review and Retrospective are usually shorter. A two-week Sprint with a 10-hour planning session is a warning sign."
      },
      {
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
        }
      },
      {
        "p": "During a Sprint no changes are made that would endanger the Sprint Goal, but scope may be renegotiated with the Product Owner as the team learns. Work that does not meet the Definition of Done cannot be released or presented at the Sprint Review and returns to the Product Backlog."
      },
      {
        "trap": "Showing a \"90% done\" item at the Sprint Review. An item either meets the Definition of Done or it is not part of the Increment. Also note: the Scrum Guide says the Sprint Review should never be considered a gate to releasing value."
      },
      {
        "h": "Kanban basics",
        "ul": [
          "The Kanban Guide names three practices: define and visualize the workflow, actively manage items in it, and improve it.",
          "Control WIP so the team starts new work only when there is capacity. A WIP limit is the maximum number of items in a status.",
          "When a column is at its limit, free people help finish existing work, for example with code reviews or pairing.",
          "The four flow measures: WIP (started, not finished), throughput (finished per unit of time), work item age (time since start for unfinished items) and cycle time (start to finish).",
          "Lead time, used in Atlassian guidance, runs from when an item is added to the board until it is complete, so it includes the wait before work starts."
        ]
      },
      {
        "h": "Worked example: lead time and cycle time",
        "code": "Ticket NET-214\nAdded to board:   March 1\nWork started:     March 10\nDone:             March 14\n\nLead time  = March 14 - March 1  = 13 days\nCycle time = March 14 - March 10 =  4 days"
      },
      {
        "h": "Velocity and forecasting",
        "p": "Velocity is the work a team completes per Sprint, averaged over several Sprints. With 200 points left and an average of 50 points per Sprint, forecast about 4 more Sprints. Velocity is team-specific: it does not measure quality or business value, and a lower velocity does not mean a team is less successful."
      },
      {
        "trap": "Ranking teams by velocity. Each team sizes points its own way, so 62 versus 31 points compares two different units."
      },
      {
        "h": "A release plan across several teams",
        "ul": [
          "Teams on one product share one Product Goal, one Product Backlog and one Product Owner.",
          "They define and follow one Definition of Done, so the integrated Increment is usable.",
          "A Scrum of Scrums, where a representative from each team meets regularly, handles dependencies, risks and integration.",
          "The program plan shows target releases by Sprint, the cross-team dependencies, and the milestones that need evidence from several teams."
        ]
      },
      {
        "h": "Milestone gates in a hybrid program",
        "p": "Physical work such as construction keeps a predictive schedule with milestone reviews. NASA guidance sets a purpose and entry and success criteria for each review in advance, and tracks the review's action items to closure. Software teams keep their Sprint cadence; their Increments and test results become evidence for the gate. The gate decision rests on the criteria, not on velocity or percent complete."
      },
      {
        "tip": "In interviews, describe one gate you ran: the criteria, the evidence you checked, one item that failed, and how it was closed."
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
        "why": "Entry and success criteria for milestone reviews"
      }
    ]
  }
]);
