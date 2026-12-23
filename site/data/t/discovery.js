// Term cards, primary topic Discovery and qualification. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "discovery-call",
    "term": "Discovery call",
    "full": "",
    "topic": "discovery",
    "match": [
      "discovery call",
      "discovery calls"
    ],
    "local": true,
    "short": "A meeting where you learn the customer's situation, problems, and goals before you show or propose anything.",
    "more": "GitLab describes discovery in three phases: qualify whether to pursue the deal, understand the value points through repeated questions, and identify the buying process. You plan the call in advance with a desired outcome, the questions you will ask, an agenda, and the next step you will propose.",
    "ex": "Agenda for 30 minutes: introductions and goals (3), current state and tools (10), pains and their impact (10), desired outcome and how success is measured (5), agreed next step (2).",
    "vs": "A demo shows the product. Discovery comes first and decides which parts of the product are worth showing.",
    "test": "Say that you would not demo on a first call until you know the pain, its size, and who cares about it, and that every call ends with a dated next step.",
    "see": [
      "open-ended-question",
      "identify-pain",
      "happy-ears",
      "meddppicc"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:discovery-call"
    ]
  },
  {
    "id": "open-ended-question",
    "term": "Open-ended question",
    "full": "",
    "topic": "discovery",
    "match": [
      "open-ended question",
      "open-ended questions",
      "open question",
      "open questions",
      "TED"
    ],
    "short": "A question that cannot be answered with yes, no, or one word, so the customer explains in their own words.",
    "more": "GitLab teaches the TED pattern: Tell me about, Explain, Describe. A closed question (yes or no, or one fact) is still useful to confirm a detail once the customer has opened up.",
    "ex": "Open: \"Tell me how a change gets from a merged commit to production today.\" Closed: \"Do you use Jenkins?\"",
    "vs": "A closed question confirms a fact. A leading question suggests the answer you want, such as \"Would faster releases help?\"",
    "test": "Open with TED questions, then use closed questions to pin down numbers and names.",
    "see": [
      "discovery-call",
      "sol-five-whys",
      "identify-pain"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:open-ended-question"
    ]
  },
  {
    "id": "sol-five-whys",
    "term": "Five Whys",
    "full": "",
    "topic": "discovery",
    "match": [
      "five whys"
    ],
    "short": "Asking \"why does that matter?\" several times in a row to get from a technical request to the business goal behind it.",
    "more": "GitLab's CSM guide says it takes about five rounds on average to reach the core problem or strategic initiative. Each answer becomes the subject of the next question.",
    "ex": "\"We want high availability.\" Why? \"Uptime.\" Why does that matter? \"Outages at peak hours.\" What is the impact? \"Developers lose time.\" How does that tie to larger goals? \"The CTO wants releases shipped faster.\"",
    "test": "Use it when a customer asks for a feature: show that you can turn \"we need HA\" into the CTO's goal of shipping faster.",
    "see": [
      "open-ended-question",
      "identify-pain",
      "positive-business-outcome"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:five-whys"
    ]
  },
  {
    "id": "happy-ears",
    "term": "Happy ears",
    "full": "",
    "topic": "discovery",
    "match": [
      "happy ears"
    ],
    "short": "Hearing what you want to hear and starting to pitch the product before you understand the customer's problem.",
    "more": "GitLab lists it as a discovery pitfall: do not position the product until you know the challenge, its implications, its size, its urgency, and who cares about it. MEDDICC also uses the phrase for a warm contact who brings good news but has no power.",
    "ex": "The prospect says \"we need Kubernetes deploys\" and the engineer opens a 20 minute Kubernetes demo without asking why.",
    "test": "Name it as a mistake you avoid, and say what you ask instead: the problem behind the request.",
    "see": [
      "discovery-call",
      "sol-five-whys",
      "coach"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:happy-ears"
    ]
  },
  {
    "id": "meddpicc",
    "term": "MEDDPICC",
    "full": "Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify (or Implicate) Pain, Champion, Competition",
    "topic": "discovery",
    "match": [
      "MEDDPICC",
      "MEDDIC",
      "MEDDICC"
    ],
    "short": "A checklist of eight things a seller must know to qualify and win a complex business deal.",
    "more": "MEDDIC was created at PTC in 1996 with six elements. MEDDICC added Competition, and MEDDPICC added Paper Process. The MEDDICC company calls the I \"Implicate Pain\"; the original MEDDIC and GitLab call it \"Identify Pain\".",
    "ex": "Deal review line: \"M: lead time 6 weeks to 1 week. E: VP Engineering, not yet met. P: legal review takes 3 weeks. C: GitHub plus a self-built option.\"",
    "vs": "BANT checks four things for a quick first filter. MEDDPICC covers the buying group, the paperwork, and the competition.",
    "test": "Recite the letters in order and give one question you would ask for each.",
    "see": [
      "meddppicc",
      "bant",
      "economic-buyer",
      "champion"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:meddpicc"
    ]
  },
  {
    "id": "meddppicc",
    "term": "MEDDPPICC",
    "full": "Metrics, Economic Buyer, Decision Process, Decision Criteria, Partner, Paper Process, Identify Pain, Champion, Competition",
    "topic": "discovery",
    "match": [
      "MEDDPPICC"
    ],
    "short": "GitLab's version of MEDDPICC, with an added P for Partner, placed before Paper Process.",
    "more": "Partner means checking the partner landscape: the customer's cloud platforms, resellers, systems integrators, and advisors that can speed up or slow down the deal. GitLab qualifies with it throughout the sales process, especially in the 1-Discovery and 2-Scoping stages, and it is part of the Command Plan.",
    "ex": "Partner note: \"Buys through the AWS Marketplace. A systems integrator is advising on the CI choice.\"",
    "vs": "MEDDPICC has eight elements. MEDDPPICC has nine because of Partner.",
    "test": "If you interview at GitLab, say MEDDPPICC and explain the extra P. GitLab's rules say a solutions architect is engaged only after good MEDDPPICC qualification.",
    "see": [
      "meddpicc",
      "paper-process",
      "command-of-the-message"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:meddppicc"
    ]
  },
  {
    "id": "bant",
    "term": "BANT",
    "full": "Budget, Authority, Need, Timeline",
    "topic": "discovery",
    "match": [
      "BANT"
    ],
    "short": "A quick four-question check on whether a lead is worth a meeting.",
    "more": "It works when volume is high, cycles are short, and one person decides. It runs out when several stakeholders decide, budget is created during the deal, and you need a plan to win rather than a yes or no on pursuing.",
    "ex": "\"Do you have budget this year? Are you the decision maker? What do you need? When do you want it live?\"",
    "vs": "MEDDPICC adds the Champion, Decision Criteria, Decision Process, Paper Process, and Competition.",
    "test": "Say BANT is fine as an early filter and that many teams switch to MEDDPICC once a real opportunity exists.",
    "see": [
      "meddpicc",
      "economic-buyer"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:bant"
    ]
  },
  {
    "id": "metrics",
    "term": "Metrics",
    "full": "",
    "topic": "discovery",
    "match": [
      "metrics",
      "metric"
    ],
    "local": true,
    "short": "The M in MEDDPICC: the measurable economic impact the solution will have for the customer.",
    "more": "A good metric has a current value, a target, and an owner, and ties to a business outcome. GitLab separates economic metrics (cost, revenue, risk) from technical metrics (such as deployment frequency, change failure rate, mean time to recover).",
    "ex": "\"Lead time from commit to production is 6 weeks today; the VP of Engineering wants 1 week by Q3.\"",
    "vs": "A feature list is not a metric. \"Faster\" is not a metric until it has a number.",
    "test": "When a customer says \"faster\" or \"cheaper\", ask what it is today, what the target is, and what the gap costs.",
    "see": [
      "positive-business-outcome",
      "meddpicc",
      "economic-buyer"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:metrics"
    ]
  },
  {
    "id": "economic-buyer",
    "term": "Economic Buyer",
    "full": "",
    "topic": "discovery",
    "match": [
      "economic buyer",
      "economic buyers"
    ],
    "short": "The person whose final yes is required and who controls the money for the purchase.",
    "more": "GitLab describes them as having the power to spend or profit and loss responsibility for the solution. Their title may not say so, so confirm the name from more than one source.",
    "ex": "The VP of Engineering who owns the tooling budget, not the DevOps lead running the evaluation.",
    "vs": "The Champion sells for you inside the company. The Economic Buyer decides to spend.",
    "test": "Ask \"Who besides you needs to approve this, and have they funded something like it before?\"",
    "see": [
      "champion",
      "decision-process",
      "meddpicc"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:economic-buyer"
    ]
  },
  {
    "id": "champion",
    "term": "Champion",
    "full": "",
    "topic": "discovery",
    "match": [
      "champion",
      "champions"
    ],
    "local": true,
    "short": "A person inside the customer with power and influence who actively sells for you and shares inside information.",
    "more": "MEDDICC tests a Champion on three things: power and influence, a vested interest in your success, and selling for you when you are not in the room. GitLab's technical win also needs a technical champion among the customer's engineers.",
    "ex": "The platform director quotes your lead time numbers to the CTO in a meeting you did not attend.",
    "vs": "A Coach wants you to win but lacks the power to drive the decision.",
    "test": "Test a Champion with an action, such as asking for an introduction to the Economic Buyer.",
    "see": [
      "coach",
      "economic-buyer",
      "technical-win"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:champion"
    ]
  },
  {
    "id": "coach",
    "term": "Coach",
    "full": "",
    "topic": "discovery",
    "match": [
      "coach",
      "coaches"
    ],
    "local": true,
    "short": "A stakeholder who wants you to win and helps, but lacks the power and influence to drive the decision.",
    "more": "MEDDICC grades every stakeholder as a Contact, a Coach, or a Champion. A Coach is often your fastest route to the person who has the power. Several Coaches do not add up to one Champion.",
    "ex": "A senior engineer who tells you the internal timeline and argues for you, but whose opinion does not move the decision.",
    "vs": "A Champion has the same goodwill plus power and influence.",
    "test": "Say how you tell them apart: ask for something only a Champion can do.",
    "see": [
      "champion",
      "economic-buyer"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:coach"
    ]
  },
  {
    "id": "decision-criteria",
    "term": "Decision Criteria",
    "full": "",
    "topic": "discovery",
    "match": [
      "decision criteria"
    ],
    "short": "The formal requirements each person in the decision will judge the options against.",
    "more": "GitLab includes both a technical lens and a financial lens, and splits them into business decision criteria and technical decision criteria. A seller tries to learn the criteria early and influence them toward their strengths.",
    "ex": "\"Must run self-managed in our data center, support SAML single sign-on, and cost less than our current three tools.\"",
    "vs": "The Decision Process is the steps and timeline of the decision. The criteria are what the options are measured on.",
    "test": "Ask \"How will you compare the options, and how will each criterion be weighted?\"",
    "see": [
      "decision-process",
      "required-capability",
      "meddpicc"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:decision-criteria"
    ]
  },
  {
    "id": "decision-process",
    "term": "Decision Process",
    "full": "",
    "topic": "discovery",
    "match": [
      "decision process"
    ],
    "short": "The steps and timeline by which the customer will evaluate, select, and buy a solution.",
    "more": "It covers who is involved, whether one person or a committee decides, and which validations happen. GitLab suggests a reverse timeline: plan back from the date the customer needs the solution live.",
    "ex": "\"Shortlist by 1 March, two-week proof of value, architecture board review on 20 March, VP approval.\"",
    "vs": "The Paper Process starts once the decision is made: contracts, purchase order, signatures.",
    "test": "Ask \"Walk me through what happens between today and the day this is live, and who can change that process.\"",
    "see": [
      "paper-process",
      "decision-criteria",
      "economic-buyer"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:decision-process"
    ]
  },
  {
    "id": "paper-process",
    "term": "Paper Process",
    "full": "",
    "topic": "discovery",
    "match": [
      "paper process"
    ],
    "short": "How the customer documents and executes the purchase: master agreement, order form, purchase order, approvals, and signers.",
    "more": "GitLab's questions ask what paperwork is needed, who approves each step, whether legal or a board reviews it, and whether it fits in the quarter. A deal can be won technically and still slip here.",
    "ex": "\"Security questionnaire, then legal redlines the MSA, then procurement raises the PO; the CFO signs anything over a set amount.\"",
    "vs": "The Decision Process chooses the vendor. The Paper Process gets the contract signed.",
    "test": "Ask \"Has a purchase of this size happened here before, and what did the steps look like?\"",
    "see": [
      "decision-process",
      "meddppicc"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:paper-process"
    ]
  },
  {
    "id": "identify-pain",
    "term": "Identify Pain",
    "full": "",
    "topic": "discovery",
    "match": [
      "identify pain",
      "implicate pain",
      "implicate the pain"
    ],
    "short": "The I in MEDDPICC: the business and technical problems the customer's current state causes.",
    "more": "GitLab's questions ask how severe the pain is, how long it has lasted, who owns fixing it, and what happens if nothing changes. The MEDDICC company calls this element Implicate Pain and pushes it up to what the pain means for the business.",
    "ex": "\"Releases slip about two weeks each quarter because security findings arrive late, and the product launch date is at risk.\"",
    "vs": "A compelling event is a dated reason to act now. Pain is the problem itself.",
    "test": "Always ask the cost of doing nothing; GitLab lists failing to find it as a discovery pitfall.",
    "see": [
      "metrics",
      "before-and-after-scenario",
      "sol-five-whys"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:identify-pain"
    ]
  },
  {
    "id": "command-of-the-message",
    "term": "Command of the Message",
    "full": "",
    "topic": "discovery",
    "match": [
      "command of the message",
      "CotM"
    ],
    "short": "A value-based sales messaging method from Force Management that GitLab has adopted for talking about customer needs and value.",
    "more": "Its parts include customer value drivers, before and after scenarios, positive business outcomes, required capabilities, metrics, differentiators, discovery questions, trap-setting questions, and proof points. GitLab moved most of the detail to its internal handbook because of Force Management's intellectual property.",
    "ex": "GitLab lists value drivers such as Increase Operational Efficiencies, Deliver Better Products Faster, and Reduce Security and Compliance Risk.",
    "vs": "MEDDPPICC qualifies the deal (who, how, when). Command of the Message shapes what you say about value.",
    "test": "Explain how the two fit: discovery finds the before scenario and pain, you map them to required capabilities and differentiators, and back them with proof points.",
    "see": [
      "before-and-after-scenario",
      "positive-business-outcome",
      "trap-setting-question",
      "proof-point"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:command-of-the-message"
    ]
  },
  {
    "id": "positive-business-outcome",
    "term": "Positive business outcome",
    "full": "",
    "topic": "discovery",
    "match": [
      "positive business outcome",
      "positive business outcomes",
      "PBO",
      "PBOs"
    ],
    "short": "The measurable improvement the business gets once the problem is solved.",
    "more": "GitLab tells sellers to connect technical metrics to positive business outcomes: lead with outcomes for economic buyers and show technical buyers how their metrics drive them. In Command of the Message the after scenario is tied to these outcomes.",
    "ex": "\"New features reach customers in one week instead of six, so the product team can hit the launch date.\"",
    "vs": "A metric is the number you track. The outcome is what the business gains when the number moves.",
    "test": "Translate a technical win into an outcome a VP cares about.",
    "see": [
      "metrics",
      "before-and-after-scenario",
      "command-of-the-message"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:positive-business-outcome"
    ]
  },
  {
    "id": "before-and-after-scenario",
    "term": "Before and after scenarios",
    "full": "",
    "topic": "discovery",
    "match": [
      "before scenario",
      "after scenario",
      "before and after scenario",
      "before and after scenarios",
      "before/after scenario"
    ],
    "short": "Two pictures from Command of the Message: the customer's painful current state, and the better future state.",
    "more": "An older GitLab sales development guide defines the before scenario as the current situation and how it causes professional or personal pain, and the after scenario as a future situation that benefits the business and the individual. GitLab's sales development team still expects them to be identified on a qualified discovery call.",
    "ex": "Before: \"Scans run two weeks before release and block it.\" After: \"Every merge request is scanned and releases ship on the planned date.\"",
    "test": "Repeat the before scenario back in the customer's own words, then confirm the after scenario with them.",
    "see": [
      "positive-business-outcome",
      "identify-pain",
      "command-of-the-message"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:before-and-after-scenario"
    ]
  },
  {
    "id": "required-capability",
    "term": "Required capability",
    "full": "",
    "topic": "discovery",
    "match": [
      "required capability",
      "required capabilities"
    ],
    "short": "What the solution must be able to do for the customer to reach the after scenario.",
    "more": "GitLab's Decision Criteria questions ask for the highest priority required capabilities, and a technical win needs the customer to confirm the product meets them. When a required capability does not map to the product, GitLab's solutions architects first look for a workaround, then bring in the product manager.",
    "ex": "\"Block a merge when a critical vulnerability is found, with an audit trail for the compliance team.\"",
    "vs": "A feature is what the product has. A required capability is what the customer needs, stated in their terms.",
    "test": "Show you would say plainly when a required capability is not met and record it as a risk.",
    "see": [
      "decision-criteria",
      "technical-win",
      "command-of-the-message"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:required-capability"
    ]
  },
  {
    "id": "trap-setting-question",
    "term": "Trap-setting question",
    "full": "",
    "topic": "discovery",
    "match": [
      "trap-setting question",
      "trap-setting questions",
      "trap setting question",
      "trap setting questions"
    ],
    "short": "A question that leads the buyer to discover one of your differentiators when a competitor or objection comes up.",
    "more": "It asks about a requirement where your product is strong and the alternative is weak, so the buyer sees the gap without you attacking the competitor. GitLab's sales development team links knowledge of a prospect's competitor tools to these questions.",
    "ex": "\"When a vulnerability ships, how will you trace it to the commit and pipeline if those live in three different tools?\"",
    "vs": "A discovery question learns about the customer. A trap-setting question surfaces your differentiator.",
    "test": "Never name and criticise the competitor; ask about the requirement and let the customer weigh it.",
    "see": [
      "command-of-the-message",
      "proof-point",
      "decision-criteria"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:trap-setting-question"
    ]
  },
  {
    "id": "proof-point",
    "term": "Proof point",
    "full": "",
    "topic": "discovery",
    "match": [
      "proof point",
      "proof points"
    ],
    "short": "Third-party evidence that the product delivers what you claim, such as a customer case study or analyst report.",
    "more": "GitLab's proof points page lists customer references and case studies, industry awards, analyst reports and studies, GitLab reports, and peer reviews. Pick ones that match the prospect's industry, size, or pain.",
    "ex": "\"A bank of similar size moved from three tools to one and cut release lead time, as described in its public case study.\"",
    "vs": "A differentiator is what you claim makes you better. A proof point is evidence that it is true.",
    "test": "Prepare two or three proof points before the call that match the prospect's industry and likely pain.",
    "see": [
      "command-of-the-message",
      "trap-setting-question"
    ],
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:proof-point"
    ]
  },
  {
    "id": "technical-win",
    "term": "Technical win",
    "full": "",
    "topic": "discovery",
    "match": [
      "technical win",
      "tech win",
      "technical wins"
    ],
    "short": "The point when the customer's technical stakeholders confirm the product fits, trust it, and prefer it over the alternatives.",
    "more": "GitLab lists five parts: validated technical fit, confidence in the vendor, the product identified as preferred, technical risks addressed, and a technical champion established. It is not the financial close; a deal can still be lost on budget or organizational change.",
    "ex": "After a two-week proof of value, the lead architect says: \"It meets all our required capabilities and it is our preferred option.\"",
    "vs": "The commercial close is a signed contract, owned by the account executive.",
    "test": "Say the best way to confirm a technical win is to ask the customer directly whether the product is their preferred solution and whether any objections remain.",
    "see": [
      "champion",
      "required-capability",
      "decision-criteria",
      "proof-of-value",
      "kickoff-and-readout",
      "technical-champion"
    ],
    "topics": [
      "discovery",
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:technical-win",
      "solutions-prep:technical-win-demo"
    ],
    "also": [
      {
        "from": "solutions-prep:technical-win-demo",
        "term": "Technical win",
        "short": "The point where the customer's technical stakeholders confirm the solution fits, prefer it, and have no open technical concerns.",
        "more": "GitLab defines it as validated technical fit, confidence in the vendor, preference over alternatives, mitigated technical risk, and a technical champion. It is not the financial close: a deal can still be lost on budget or timing. The best check is to ask the customer directly.",
        "ex": "\"Does the solution give you the capabilities you need? Is it your preferred choice? Is anything still blocking adoption?\" All three answered yes, yes, no.",
        "vs": "The commercial close is the signed contract, which depends on budget, procurement, and legal.",
        "test": "Say a technical win removes technical blockers for the sales team; it is not the sale itself."
      }
    ]
  }
]);
