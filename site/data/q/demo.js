// Quiz questions, primary topic Demos, proof of value, and objections. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "demo-01",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Discovery with a prospect found three pains: pipelines take 40 minutes, security findings arrive a week after merge, and auditors cannot see who approved a release. You have a 45 minute demo next week. How do you plan it?",
    "o": [
      "Walk through every menu in the product so they see how broad it is",
      "Build the demo around the three pains, one segment for each, and show the capability that fixes it",
      "Run the standard company demo script unchanged so every prospect sees the same thing",
      "Spend the time on roadmap slides and leave the product for a later call"
    ],
    "a": [
      1
    ],
    "e": "A demo is built on what technical discovery found. GitLab asks its solutions architects to aim each demo at at least 3 specific pain points from discovery, so every feature shown answers a problem the customer said they have.",
    "w": [
      "A tour of every menu shows breadth but never connects a feature to the customer's problem.",
      "",
      "A fixed script ignores what discovery found, so most of it will not match this customer's pains.",
      "Slides about the future do not show that the product solves the pains they have today."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/",
    "from": [
      "solutions-prep:demo-01"
    ]
  },
  {
    "id": "demo-02",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The prospect's goal is to ship a change to production in one day instead of two weeks. Which opening for the demo fits that goal best?",
    "o": [
      "Restate their goal, then show the end result first: one change merged, scanned, and deployed",
      "Start with the login page, the user roles and the admin settings, so that they learn the basics before they see the workflow",
      "Give a quick tour of all the main features, so that they see how much the product can do",
      "Open the pipeline configuration file and explain it line by line before running anything"
    ],
    "a": [
      0
    ],
    "e": "Lead with the customer's goal and the outcome they want, then show how the product gets there. GitLab's field guidance says to show the customer the desired end state and to leave the demo with an agreed plan, timeline, and target results.",
    "w": [
      "",
      "Setup screens come before any value, so the audience waits a long time to see why it matters.",
      "A tour does not show the one thing they asked for, and the important part gets lost in it.",
      "Configuration detail before any result asks the audience to care about the how before they have seen the what."
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/build-value-with-customers/",
    "from": [
      "solutions-prep:demo-02"
    ]
  },
  {
    "id": "demo-03",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Mid-demo, the prospect's security lead asks whether a feature works in an air-gapped self-managed install with their specific proxy setup. You do not know. What do you do?",
    "o": [
      "Give your best guess with confidence so the demo keeps its momentum",
      "Stop the demo and look for the answer in the documentation, so that no question stays open",
      "Move to the next screen without answering, and tell the AE after the call, so that they can handle it when the security review starts",
      "Say you are not certain, write the question down in a parking lot, and send a confirmed answer with your follow-up"
    ],
    "a": [
      3
    ],
    "e": "An honest \"let me get back to you on it\" keeps trust, and a guess that turns out wrong costs far more later. GitLab's objection handling guidance says to use that phrase when you are unsure, keep a parking lot of open questions, and follow up within 24 to 48 hours.",
    "w": [
      "A confident guess that proves wrong damages trust with the person who checks security claims.",
      "Everybody waits for one question, and an answer found in a hurry can still be wrong.",
      "Ignoring a direct question from a security lead signals that the answer may be bad.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/",
    "from": [
      "solutions-prep:demo-03"
    ]
  },
  {
    "id": "demo-04",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "During a live demo for 30 engineers, the pipeline you are running fails on a runner error. Which preparation would have let you recover fastest?",
    "o": [
      "A longer slide deck that you can switch to while a colleague in the background finds out why the runner failed",
      "A second rehearsal on the day before, with the same project and the same runner",
      "A rehearsed recovery path and a backup of the finished result, both tested before the session",
      "An agreement with the customer to reschedule whenever something breaks"
    ],
    "a": [
      2
    ],
    "e": "Live demos fail, so preparation includes a plan for failure. GitLab's workshop guidance lists dry runs, testing demos in more than one environment, practising recovery procedures, and keeping backup copies, with a second person ready to take over if needed.",
    "w": [
      "Slides fill time but do not show the result the audience came to see.",
      "A rehearsal lowers the risk, but it does not help once the runner fails in front of 30 people.",
      "",
      "Rescheduling wastes 30 people's time when a backup could show the result now."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/workshops/",
    "from": [
      "solutions-prep:demo-04"
    ]
  },
  {
    "id": "demo-05",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect wants 15 developers to try several use cases hands-on for an afternoon. They have no written success criteria or decision date yet. Which engagement fits?",
    "o": [
      "A formal proof of value with a kickoff, a midpoint check, and a final readout",
      "A 30 minute demo that the developers watch",
      "A hands-on workshop in a prepared environment, run by the solutions architect",
      "A written response to a request for proposal"
    ],
    "a": [
      2
    ],
    "e": "A workshop is a half-day hands-on session in a prepared environment, typically 2 to 4 hours, covering several use cases. GitLab treats it as an efficient alternative to a POV that often reduces or removes the need for one, while a demo is a 30 to 60 minute presentation the audience mostly watches.",
    "w": [
      "A POV needs measurable success criteria and a decision path, which this prospect does not have yet.",
      "A short demo is mostly watching, but they asked for hands-on time with several use cases.",
      "",
      "An RFP response is a written procurement document, not a hands-on session."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/workshops/",
    "from": [
      "solutions-prep:demo-05"
    ]
  },
  {
    "id": "demo-06",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "In a first meeting, before any discovery, a prospect asks for a 60-day proof of value. You know of no champion, no decision date, and no agreed success criteria. What do you propose?",
    "o": [
      "More discovery and a demo first, and a POV only when the pain, the date, a champion and the success criteria are agreed",
      "Start the POV this week to show confidence in the product",
      "Offer a shorter POV of 14 days, and agree on the success criteria once it is running",
      "Give them a free trial for all 60 days, send them the documentation, and check back at the end to ask how the product did for them"
    ],
    "a": [
      0
    ],
    "e": "A POV started before discovery tends to run long and end without a clear result. GitLab's sales play says not to start with a POV, and to propose a demo or workshop until discovery is done and success criteria are agreed.",
    "w": [
      "",
      "An unqualified POV uses weeks of effort with nothing defined to prove, so it cannot produce a decision.",
      "A shorter trial without agreed criteria still has nothing to prove, so it cannot produce a decision.",
      "An unguided trial with no criteria or check-ins gives no evidence for a decision at day 60."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/sales-plays/",
    "from": [
      "solutions-prep:demo-06"
    ]
  },
  {
    "id": "demo-07",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A draft POV plan lists one success criterion: `Developers like the new tool`. Which rewrite meets the standard for a success criterion?",
    "o": [
      "Developers like the new tool more than the current one",
      "Median pipeline time for the 3 chosen repositories drops from 40 minutes today to under 15 minutes, measured from pipeline logs",
      "The tool works as expected in the customer environment",
      "Every feature in the product is tested during the evaluation"
    ],
    "a": [
      1
    ],
    "e": "A success criterion is measurable: it names a metric, a baseline, a target, and where the evidence comes from. GitLab's POV standard asks for one to three goals, each with baseline, target, metric, and an evidence plan, agreed before kickoff.",
    "w": [
      "Liking is an opinion with no baseline or target, so no one can say whether it was met.",
      "",
      "Working as expected has no metric, so both sides can disagree about the result.",
      "Testing everything has no target and no link to the customer's goal, and it invites scope creep."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/",
    "from": [
      "solutions-prep:demo-07"
    ]
  },
  {
    "id": "demo-08",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "On day 15 of a 30-day POV, the customer's champion asks to add four new use cases that were not in the signed plan. What do you do?",
    "o": [
      "Add them quietly so the champion stays happy",
      "Say no, because a signed plan cannot change after the POV has started",
      "Record the request, check it against the agreed criteria, and change the scope only with written agreement",
      "Restart the POV from day 0 with all use cases included, so that the old and the new ones are tested for the same 30 days"
    ],
    "a": [
      2
    ],
    "e": "Scope creep is work added after the plan is agreed, and it delays the decision the POV exists to produce. GitLab's POV standard allows plan changes at the midpoint only with agreement, and an end date can be extended only with a documented reason and an updated plan.",
    "w": [
      "Unrecorded additions push the readout back and blur what success means.",
      "The plan can change with written agreement, and a flat no can miss a real requirement.",
      "",
      "Restarting throws away 15 days of evidence and moves the decision date with no agreement."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/",
    "from": [
      "solutions-prep:demo-08"
    ]
  },
  {
    "id": "demo-09",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "At the POV readout, the customer's architects confirm the product meets every success criterion, call it their preferred choice, and list no open concerns. A week later the CFO freezes the budget. What is the technical status?",
    "o": [
      "There is no technical win because no contract was signed",
      "It counts as a technical win only after the economic buyer signs, because without a budget nobody has really chosen the product",
      "It is not a technical win until the post-sales kickoff happens",
      "It is a technical win; the commercial close is a separate outcome that can still be lost for budget reasons"
    ],
    "a": [
      3
    ],
    "e": "A technical win means the customer's technical stakeholders have validated fit, prefer the product, and have no unresolved technical concerns. GitLab states that a technical win is not the financial close: a deal can still be lost for budget or other non-technical reasons.",
    "w": [
      "A technical win is defined by technical validation, not by the contract.",
      "The economic buyer's signature is the commercial close, which is a different milestone.",
      "The post-sales kickoff happens after the deal closes and does not define the technical result.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/processes/technical-win/",
    "from": [
      "solutions-prep:demo-09"
    ]
  },
  {
    "id": "demo-10",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect says: \"We already pay for a code scanner, so we do not need yours.\" What is your first move?",
    "o": [
      "Listen fully, then ask open questions about how developers see and fix findings with the current scanner",
      "Offer a discount right away so the scanner cost does not matter",
      "Explain why the incumbent scanner is unreliable and risky",
      "Skip the topic and continue with the next demo segment"
    ],
    "a": [
      0
    ],
    "e": "Objection handling starts with listening and questioning before answering, because the stated objection is often not the real concern. GitLab's process is listen, question, think, handle, then check that the concern is resolved.",
    "w": [
      "",
      "A discount answers a price concern the prospect has not raised and lowers value before you understand the need.",
      "Attacking a competitor is fear, uncertainty, and doubt, which GitLab tells its team not to use.",
      "Ignoring the objection leaves it unresolved, and it will return at decision time."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/",
    "from": [
      "solutions-prep:demo-10"
    ]
  },
  {
    "id": "demo-11",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect asks whether your product has a feature that it does not have today. A competitor has it. Which two responses fit? Choose two.",
    "o": [
      "Say the feature exists and plan to sort out the details after the contract",
      "State plainly that it is not supported today, then give the reason, any public roadmap status, or a workaround, and ask how central it is to their criteria",
      "Tell them the competitor's version is unstable and will cause outages",
      "Bring the conversation back to the bigger picture of their goals with facts about what you do well, without attacking the competitor"
    ],
    "a": [
      1,
      3
    ],
    "e": "Honesty about a gap keeps trust, and a workaround or roadmap fact may close it. GitLab's RFP guidance says to state the truth about capabilities and explain why a feature is missing or how to work around it. Its objection handling guidance says to lead with facts and position the bigger picture without going head-on with a competitor.",
    "w": [
      "Claiming a missing feature exists is false and will surface during the evaluation or after purchase.",
      "",
      "This is fear, uncertainty, and doubt, which GitLab advises against; lead with facts instead.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/processes/rfp/",
    "from": [
      "solutions-prep:demo-11"
    ]
  },
  {
    "id": "demo-12",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect's security team sends a 300-question security questionnaire and asks for your SOC 2 report. How should the solutions architect handle this?",
    "o": [
      "Answer all 300 questions from memory tonight, so that the deal is not delayed, and correct single answers later if their team finds a mistake",
      "Point them to the trust center for the SOC 2 report, do a first pass with the answers that already exist, then ask field security for help",
      "Send them the file that you filled in for another customer, since most of the questions are the same",
      "Answer the questions you are sure of, leave the others empty, and send the file back"
    ],
    "a": [
      1
    ],
    "e": "Security due diligence happens before contracting, and much of it is answered by published material. At GitLab, documents such as the SOC 2 Type 2 report are in the Trust Center, the SA or CSM uses the knowledge base and self-service sources first, and Field Security commits to 10 business days for questionnaires.",
    "w": [
      "Answers from memory can be wrong, and security answers may be written into the contract.",
      "",
      "Another customer's answers are confidential, and they may not fit this product or this contract.",
      "Empty answers come back as new questions, and nobody has checked the ones that you filled in."
    ],
    "s": "https://handbook.gitlab.com/handbook/security/security-assurance/field-security/customer-security-assessment-process/",
    "from": [
      "solutions-prep:demo-12"
    ]
  },
  {
    "id": "demo-13",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "q": "At GitLab, your POV ended with a technical win and the deal is moving toward a proposal. When and how should the customer meet their Customer Success Manager (CSM)?",
    "o": [
      "After the contract is signed, in an email from the account executive that names the CSM and sums up the POV",
      "At the first discovery call, so the CSM can run the demos",
      "At the move to proposal, after an internal account team sync, with the solutions architect setting up the introduction",
      "When the customer opens their first support ticket"
    ],
    "a": [
      2
    ],
    "e": "The pre-sales to post-sales handoff starts before the deal closes, while the decision makers are still engaged. At GitLab the SA coordinates the CSM introduction at the end of stage 3 Technical Evaluation or the move to stage 4 Proposal, after an internal account team meeting, and the CSM takes primary responsibility once the deal is Closed Won.",
    "w": [
      "Waiting until after signing means the CSM misses the decision makers, who rarely join later calls.",
      "GitLab does not engage a CSM before stage 3, and demos are pre-sales work.",
      "",
      "A support ticket is far too late and starts the relationship with a problem."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/pre-sales-post-sales-transition/",
    "from": [
      "solutions-prep:demo-13"
    ]
  },
  {
    "id": "demo-14",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Your final round is a demo with the company's own devices, which you install yourself. Which plan lowers the risk most?",
    "o": [
      "Unpack and set up the devices on the morning of the demo, so that everything is fresh.",
      "Install and test them days before, on a network like the one that you will use. Record a short video of them working, and decide what you show if one fails.",
      "Learn every setting of the devices, so that you can answer any question.",
      "Show slides instead, because hardware can fail in front of the panel."
    ],
    "a": [
      1
    ],
    "e": "Hardware can fail in ways that software does not: power, the network, a device that will not connect. Test days ahead, on a similar network, so that there is time to fix things. Keep a recording and a plan for a failed device, so that you can keep talking about the customer's task. The plan is ours. Samsara's final round for one enterprise sales engineer was a demo with devices that the candidate installed.",
    "w": [
      "No time is left to fix anything that goes wrong.",
      "",
      "The panel judges the demo and how you handle the customer, not your memory of every setting.",
      "Skipping the task that they set looks like avoiding it. A backup is better than no demo."
    ],
    "s": "https://www.jointaro.com/interviews/companies/samsara/experiences/enterprise-sales-engineer-chicago-il-february-1-2025-no-offer-neutral-b27c4335/",
    "from": [
      "question-bank-2026-12-23:SE-20"
    ]
  },
  {
    "id": "demo-15",
    "t": "demo",
    "topics": [
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A head of engineering and a product manager from the same customer join one demo. What does each of them most likely need to see?",
    "o": [
      "Both need every feature, in the same order, so that nobody misses anything.",
      "The product manager needs the user's job and the result. The head of engineering needs how it fits their systems, how it is kept secure, and the work to run it.",
      "The product manager needs the price, and the head of engineering needs the roadmap.",
      "Only the head of engineering matters, because engineers choose the tools."
    ],
    "a": [
      1
    ],
    "e": "Ask each person what they need to see, then give each their part, with one customer story running through both. A product leader judges whether users can do their job better. A technical leader judges the fit, the security and the cost of running it. ThoughtSpot has asked how you would change a demo for a CTO and for a product manager, on a list of questions that users report.",
    "w": [
      "A tour of every feature loses both of them. Pick what matters to each.",
      "",
      "Price and roadmap can come up, but neither one is what each person needs to judge the product.",
      "Product managers often shape the choice too. Losing them can lose the deal."
    ],
    "s": "https://prepfully.com/interview-questions/r/solutions-engineer",
    "from": [
      "question-bank-2026-12-23:PX-46"
    ]
  }
]);
