// Term cards, primary topic Demos, proof of value, and objections. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "discovery",
    "term": "Discovery",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "discovery",
      "technical discovery",
      "discovery calls"
    ],
    "short": "The questions you ask a prospect before any demo to learn their goal, current tools, and problems.",
    "more": "Business discovery finds why the customer is looking and what outcome they want. Technical discovery finds the tools in place, the workflows that could change, and the specific roadblocks. The demo, the evaluation, and its success criteria are all built from what discovery found.",
    "ex": "\"What triggered the interest now? Which tools would this replace? What is your current release frequency?\"",
    "vs": "A demo shows the product. Discovery comes first and decides what the demo should show.",
    "test": "Say that you tailor every demo to discovery, and that a combined discovery and demo call is a weak plan because you cannot tailor what you have not yet heard.",
    "see": [
      "demo",
      "success-criteria",
      "feature-tour"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:discovery"
    ]
  },
  {
    "id": "demo",
    "term": "Demo",
    "full": "Demonstration",
    "topic": "demo",
    "local": true,
    "match": [
      "demo",
      "demos",
      "demonstration",
      "demonstrations"
    ],
    "short": "A live showing of the product that proves it solves the problems the customer named in discovery.",
    "more": "A good demo states the customer's goal, shows the end result first, then shows how, and ties each feature to a pain. It ends with a recap and an agreed next step. GitLab sizes a demo at 30 to 60 minutes and aims it at at least 3 pains from discovery.",
    "ex": "\"You said release approvals take two weeks. Here is a change that went from merge to production today, with its approval trail. Now let me show how it got there.\"",
    "vs": "A workshop is hands-on for the audience. A demo is mostly watched, with questions.",
    "test": "Describe your structure out loud: goal, end result, how, pain by pain, recap, next step.",
    "see": [
      "discovery",
      "feature-tour",
      "workshop",
      "demo-environment"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:demo"
    ]
  },
  {
    "id": "feature-tour",
    "term": "Feature tour",
    "full": "",
    "topic": "demo",
    "match": [
      "feature tour",
      "feature tours",
      "feature dump"
    ],
    "short": "A demo that walks through menus and features one by one without linking them to the customer's problems.",
    "more": "It feels thorough to the presenter but leaves the audience to work out why any of it matters. It usually happens when discovery was skipped. A technical win needs proof of relevance and value, not a list of features shown.",
    "ex": "Forty minutes of \"and here is the settings page, and here is another dashboard\" with no mention of the customer's 40 minute pipeline problem.",
    "vs": "A tailored demo shows fewer features, each one answering a stated pain.",
    "test": "If asked how you avoid it, say you cut every segment that does not map to a pain from discovery.",
    "see": [
      "demo",
      "discovery",
      "technical-win"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:feature-tour"
    ]
  },
  {
    "id": "parking-lot",
    "term": "Parking lot",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "parking lot",
      "parking-lot"
    ],
    "short": "A visible list of questions and topics you agree to answer later so the meeting can stay on track.",
    "more": "You write the question down in front of the customer, say when you will answer, and close each item in the follow-up. It is the honest way to handle a question you cannot answer on the spot. GitLab suggests following up within 24 to 48 hours.",
    "ex": "Parking lot: \"Does feature X work through the customer's outbound proxy in an air-gapped install? Owner: SA. Due: Thursday.\"",
    "test": "Say \"I want to give you a correct answer, so I will confirm and send it by Thursday\", then do it.",
    "see": [
      "demo",
      "objection-handling"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:parking-lot"
    ]
  },
  {
    "id": "demo-environment",
    "term": "Demo environment",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "demo environment",
      "demo environments",
      "demo instance",
      "sandbox"
    ],
    "short": "A prepared product instance with realistic sample data and projects, kept ready for demos and workshops.",
    "more": "It should look like what the customer will run in production, for example self-managed rather than SaaS if that is their choice. Shared environments can be changed by colleagues, so check yours before each call. Workshops need extra capacity because many people run the same jobs at once.",
    "ex": "A demo group with a sample Java service, an issue board with 12 open issues, and one merge request whose pipeline already passed, kept as a backup result.",
    "test": "Mention that you rehearse in the environment, keep a backup of the finished result, and have a recovery path if a live step fails.",
    "see": [
      "demo",
      "workshop"
    ],
    "topics": [
      "demo",
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:demo-environment"
    ]
  },
  {
    "id": "workshop",
    "term": "Workshop",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "workshop",
      "workshops",
      "hands-on workshop",
      "hands-on workshops"
    ],
    "short": "A hands-on session, often half a day, where the customer's own people use the product on several use cases in a prepared environment.",
    "more": "GitLab lists a typical length of 2 to 4 hours, with a context discussion, a demo, guided exercises, and independent labs. It often reduces or removes the need for a POV. It needs a dedicated instance, prepared projects, and a second person to help attendees.",
    "ex": "A 3 hour CI workshop for 20 developers: 30 minutes of context, 30 minutes of demo, then guided labs building a pipeline on a sample repository.",
    "vs": "A demo is 30 to 60 minutes and mostly watched. A POV is weeks long, with success criteria and a decision.",
    "test": "Offer a workshop when the customer wants hands-on time but has no measurable criteria or decision date yet.",
    "see": [
      "demo",
      "proof-of-value",
      "trial"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:workshop"
    ]
  },
  {
    "id": "trial",
    "term": "Trial",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "trial",
      "trials",
      "free trial",
      "guided trial"
    ],
    "short": "Time-limited access to the product so the customer can try it, with or without help.",
    "more": "GitLab calls the trial the access mechanism and the POV the managed evaluation around it. A self-guided trial should get a playbook, a smoke test, and a support route, not dedicated engineer time. It becomes a POV when there is a named outcome, a decision date, and a need for guidance.",
    "ex": "A prospect starts a trial from the website and tests merge request approvals on their own, with no one from the vendor involved.",
    "vs": "A POV adds written success criteria, named owners, a schedule, and a readout.",
    "test": "Say you do not turn every trial into a POV; you qualify it first.",
    "see": [
      "proof-of-value",
      "workshop",
      "success-criteria"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:trial"
    ]
  },
  {
    "id": "proof-of-value",
    "term": "POV",
    "full": "Proof of value",
    "topic": "demo",
    "match": [
      "POV",
      "POVs",
      "proof of value",
      "proofs of value"
    ],
    "short": "A time-boxed, qualified evaluation that tests agreed success criteria and ends with a decision: technical win, loss, or inconclusive.",
    "more": "Before it starts, both sides agree the problem, one to three measurable goals, use cases, owners, environment, schedule, and decision date. GitLab runs a 30 day rhythm with a kickoff, weekly cadence, a midpoint check near day 15, and a final readout. It is not a generic demo, a sandbox without criteria, or free consulting.",
    "ex": "\"In 30 days, cut median pipeline time on 3 repositories from 40 minutes to under 15, measured from pipeline logs. Readout on 12 March with the VP of Engineering.\"",
    "vs": "A trial is product access. A POC often means a narrower feasibility test. A POV is tied to business value and a decision.",
    "test": "List the preconditions: pain, champion, executive sponsor, decision date, written criteria, time box. No preconditions, no POV.",
    "see": [
      "proof-of-concept",
      "success-criteria",
      "time-box",
      "kickoff-and-readout"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:proof-of-value"
    ]
  },
  {
    "id": "proof-of-concept",
    "term": "POC",
    "full": "Proof of concept",
    "topic": "demo",
    "match": [
      "POC",
      "POCs",
      "PoC",
      "proof of concept",
      "proofs of concept"
    ],
    "short": "A test that the product can technically do a specific thing in the customer's setting.",
    "more": "Many companies use POC and POV interchangeably. GitLab's current handbook uses POV for an outcome-led evaluation tied to a decision, while its sales stage definitions (updated December 2026) still say POC for the same activity. Ask which meaning the interviewer or customer uses.",
    "ex": "\"Show that the runner can build our Go service behind our proxy\" is a feasibility check. \"Show that build time drops by half\" is about value.",
    "vs": "A POV adds a measured business outcome and a decision to the technical test.",
    "test": "Define both briefly, then say the label matters less than having written criteria and a decision date.",
    "see": [
      "proof-of-value",
      "success-criteria"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:proof-of-concept"
    ]
  },
  {
    "id": "success-criteria",
    "term": "Success criteria",
    "full": "",
    "topic": "demo",
    "match": [
      "success criteria",
      "success criterion"
    ],
    "short": "Written, measurable conditions, agreed before an evaluation starts, that decide whether it succeeded.",
    "more": "Each one names a metric, a baseline, a target, and where the evidence comes from. GitLab asks for one to three goals per POV and requires the customer to acknowledge the plan before kickoff. Without them nobody can call the result.",
    "ex": "\"Critical vulnerabilities found before merge: baseline 0 percent, target 80 percent, evidence from the security dashboard on the 3 pilot projects.\"",
    "vs": "A requirement says what the product must do. A success criterion says how you will measure that it did it for this customer.",
    "test": "When given a vague criterion like \"developers like it\", rewrite it with baseline, target, and evidence source.",
    "see": [
      "proof-of-value",
      "evaluation-plan",
      "scope-creep"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:success-criteria"
    ]
  },
  {
    "id": "time-box",
    "term": "Time box",
    "full": "",
    "topic": "demo",
    "match": [
      "time box",
      "time-box",
      "time-boxed",
      "timebox",
      "time boxed"
    ],
    "short": "A fixed start and end date for an evaluation, agreed in advance.",
    "more": "A time box forces a decision and protects both teams' effort. GitLab's model runs 30 days for many POVs, and its 3 goals in 30 days format proves 1 to 3 goals in that time. The clock starts only when the customer can actually run the use cases, and the end date moves only with a documented reason.",
    "ex": "Kickoff 3 February, midpoint check 17 February, readout 4 March.",
    "test": "Say you do not start the clock until access, licences, and a smoke test are done.",
    "see": [
      "proof-of-value",
      "kickoff-and-readout",
      "scope-creep"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:time-box"
    ]
  },
  {
    "id": "executive-sponsor",
    "term": "Executive sponsor",
    "full": "",
    "topic": "demo",
    "match": [
      "executive sponsor",
      "executive sponsors",
      "executive buyer",
      "executive approver"
    ],
    "short": "The senior customer leader who owns the decision and budget and agrees that the evaluation matters.",
    "more": "A POV with no executive sponsor can succeed technically and still lead nowhere. GitLab's enterprise POV standard names an executive approver before kickoff and has the AE send the executive buyer a weekly progress report.",
    "ex": "The VP of Engineering signs off the success criteria, gets a weekly status email, and attends the readout.",
    "vs": "A champion pushes for you from inside. The executive sponsor has the authority to decide.",
    "test": "Ask \"who will make the decision at the readout, and will they attend?\" before agreeing to a POV.",
    "see": [
      "technical-champion",
      "proof-of-value",
      "kickoff-and-readout"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:executive-sponsor"
    ]
  },
  {
    "id": "technical-champion",
    "term": "Technical champion",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "technical champion",
      "champions"
    ],
    "short": "A technical person at the customer who wants your solution to win and advocates for it with peers and managers.",
    "more": "The champion helps you get access, data, and people during the evaluation. GitLab counts a technical champion emerging as one sign of a technical win. A named champion is a precondition for a serious POV.",
    "ex": "A platform lead who books the kickoff, gets the 3 test repositories ready, and presents the results to her director.",
    "vs": "The executive sponsor decides. The champion influences and does the internal work.",
    "test": "Say you confirm the champion's influence by asking what they would do to move the decision forward.",
    "see": [
      "executive-sponsor",
      "technical-win"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:technical-champion"
    ]
  },
  {
    "id": "kickoff-and-readout",
    "term": "Kickoff and readout",
    "full": "",
    "topic": "demo",
    "match": [
      "kickoff",
      "kickoffs",
      "kick-off",
      "readout",
      "readouts",
      "read-out"
    ],
    "short": "The meeting that starts an evaluation and the meeting that ends it with a decision.",
    "more": "At kickoff both teams confirm scope, roles, dates, success criteria, and the escalation path. At readout you present results against each criterion, the evidence, any gaps, and a recommendation, and the decision makers state the result. GitLab's readout outcomes are technical win, loss, or inconclusive.",
    "ex": "Readout slide: \"Goal 1 met: pipeline time 40 to 12 minutes. Goal 2 met. Goal 3 not met: one integration gap, workaround agreed. Recommendation: proceed.\"",
    "test": "Say the readout is scheduled before kickoff, with the decision makers invited.",
    "see": [
      "proof-of-value",
      "success-criteria",
      "technical-win"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:kickoff-and-readout"
    ]
  },
  {
    "id": "evaluation-plan",
    "term": "Evaluation plan",
    "full": "Technical evaluation plan",
    "topic": "demo",
    "match": [
      "evaluation plan",
      "evaluation plans",
      "technical evaluation plan",
      "POV plan",
      "mutual plan"
    ],
    "short": "The shared written plan for a technical evaluation: goals, use cases, owners, environment, schedule, risks, and how the result is decided.",
    "more": "It is customer-specific, not a copied template, and the customer acknowledges it before kickoff. During the evaluation it holds progress, issues, and evidence, so the readout is built from a complete record.",
    "ex": "Sections: goals with baseline and target, 3 use cases, in-scope and out-of-scope list, named owners on both sides, risks log, kickoff and readout dates.",
    "test": "Say what is in your plan and who on the customer side signs it.",
    "see": [
      "success-criteria",
      "proof-of-value",
      "scope-creep"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:evaluation-plan"
    ]
  },
  {
    "id": "objection-handling",
    "term": "Objection handling",
    "full": "",
    "topic": "demo",
    "match": [
      "objection handling",
      "objection",
      "objections"
    ],
    "short": "Responding to a customer's concern in a way that resolves it or changes their mind, without arguing.",
    "more": "GitLab's process is listen, question, think, handle, then check whether the concern is resolved and whether others remain. Common types include price, an incumbent tool, security and compliance, a missing feature, and timing. Respond with evidence such as customer proof points, not pressure.",
    "ex": "\"It is too expensive.\" \"Compared with what? What do you spend today across the tools this would replace?\"",
    "test": "Show the steps in order and finish by checking: \"Does that answer your concern? Is there anything else?\"",
    "see": [
      "fud",
      "parking-lot",
      "technical-win"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:objection-handling"
    ]
  },
  {
    "id": "fud",
    "term": "FUD",
    "full": "Fear, uncertainty, and doubt",
    "topic": "demo",
    "match": [
      "FUD",
      "fear, uncertainty, and doubt",
      "fear, uncertainty and doubt"
    ],
    "short": "A tactic of steering a buyer away from a competitor by raising fears and doubts rather than presenting facts.",
    "more": "GitLab's objection handling guidance says some competitors use it and recommends leading with facts instead. Attacking a competitor also makes the customer question their earlier choices and your objectivity.",
    "ex": "FUD: \"Their product will cause outages.\" Fact-based: \"Here is how this customer cut build time from 2 weeks to 1 day with us.\"",
    "test": "Say you position on the customer's goals and your strengths, and never run down a competitor.",
    "see": [
      "objection-handling",
      "technical-win"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:fud"
    ]
  },
  {
    "id": "security-questionnaire",
    "term": "Security questionnaire",
    "full": "",
    "topic": "demo",
    "match": [
      "security questionnaire",
      "security questionnaires",
      "trust center"
    ],
    "short": "A list of security and compliance questions a customer sends a vendor before buying, as part of due diligence.",
    "more": "Many answers already exist in published documents such as a SOC 2 Type 2 report, which vendors share through a trust center, often after a click-through NDA. At GitLab the SA or CSM does a first pass with self-service sources, then asks the field security team, which commits to 10 business days for questionnaires.",
    "ex": "A bank sends a 300 row spreadsheet asking about encryption at rest, data residency, and incident response times.",
    "test": "Say you start from published documents, never guess on a security answer, and bring in the security team for the rest.",
    "see": [
      "request-for-proposal",
      "objection-handling"
    ],
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:security-questionnaire"
    ]
  },
  {
    "id": "handoff",
    "term": "Pre-sales to post-sales handoff",
    "full": "",
    "topic": "demo",
    "local": true,
    "match": [
      "handoff",
      "handoffs",
      "hand-off",
      "pre-sales to post-sales"
    ],
    "short": "Passing a won or nearly won customer from the pre-sales team to the post-sales team without losing context.",
    "more": "At GitLab the SA arranges the Customer Success Manager (CSM) introduction near the end of the technical evaluation or at proposal, after an internal account team meeting. The SA shares the success plan, meeting notes, and POV results. The CSM takes primary responsibility once the deal is Closed Won.",
    "ex": "Handoff notes: business outcomes, success criteria for the next 6 to 12 months, key people, open POV issues, known risks.",
    "test": "Say you introduce the CSM while decision makers are still engaged and you do not promise what the CSM will do.",
    "see": [
      "technical-win",
      "kickoff-and-readout",
      "proof-of-value"
    ],
    "topics": [
      "demo",
      "cs",
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:handoff"
    ]
  }
]);
