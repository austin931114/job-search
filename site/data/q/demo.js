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
      "Restate their goal, then show the end result first: a change merged, scanned, and deployed, before you show how it was set up",
      "Start with the login page and admin settings so they learn the basics before the workflow",
      "Present company history, funding, and customer logos for the first 20 minutes",
      "Open the pipeline configuration file and explain it line by line before running anything"
    ],
    "a": [
      0
    ],
    "e": "Lead with the customer's goal and the outcome they want, then show how the product gets there. GitLab's field guidance says to show the customer the desired end state and to leave the demo with an agreed plan, timeline, and target results.",
    "w": [
      "",
      "Setup screens come before any value, so the audience waits a long time to see why it matters.",
      "Company background does not address the stated goal and uses up the time the audience gave you.",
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
      "Say the feature is on the roadmap so the question goes away",
      "Move to the next screen without answering, since the AE can handle it later",
      "Say you are not certain, write the question down in a parking lot, and send a confirmed answer with your follow-up"
    ],
    "a": [
      3
    ],
    "e": "An honest \"let me get back to you on it\" keeps trust, and a guess that turns out wrong costs far more later. GitLab's objection handling guidance says to use that phrase when you are unsure, keep a parking lot of open questions, and follow up within 24 to 48 hours.",
    "w": [
      "A confident guess that proves wrong damages trust with the person who checks security claims.",
      "Claiming roadmap status you have not confirmed is a false statement to the customer.",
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
      "A longer slide deck you can switch to while you debug the runner",
      "Running the demo live for the first time so it looks natural to the audience",
      "A rehearsed recovery path and a backup of the finished result, both tested before the session",
      "An agreement with the customer to reschedule whenever something breaks"
    ],
    "a": [
      2
    ],
    "e": "Live demos fail, so preparation includes a plan for failure. GitLab's workshop guidance lists dry runs, testing demos in more than one environment, practising recovery procedures, and keeping backup copies, with a second person ready to take over if needed.",
    "w": [
      "Slides fill time but do not show the result the audience came to see.",
      "An unrehearsed demo is the most likely to fail and the hardest to recover.",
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
    "q": "In a first meeting, before any discovery, a prospect asks for a 60 day proof of value. You know of no champion, no decision date, and no agreed success criteria. What do you propose?",
    "o": [
      "More discovery and a demo or workshop first, then a POV only once the pain, decision date, champion, and success criteria are agreed",
      "Start the POV this week to show confidence in the product",
      "Refuse any kind of evaluation until a contract is signed",
      "Give them a free trial and check back at the end of the 60 days"
    ],
    "a": [
      0
    ],
    "e": "A POV started before discovery tends to run long and end without a clear result. GitLab's sales play says not to start with a POV, and to propose a demo or workshop until discovery is done and success criteria are agreed.",
    "w": [
      "",
      "An unqualified POV uses weeks of effort with nothing defined to prove, so it cannot produce a decision.",
      "Refusing to evaluate at all blocks a prospect who may be a real buyer.",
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
    "q": "On day 15 of a 30 day POV, the customer's champion asks to add four new use cases that were not in the signed plan. What do you do?",
    "o": [
      "Add them quietly so the champion stays happy",
      "Refuse to discuss anything outside the plan",
      "Record the request, check it against the agreed criteria, and change the scope or end date only with documented agreement and approval",
      "Restart the POV from day 0 with all use cases included"
    ],
    "a": [
      2
    ],
    "e": "Scope creep is work added after the plan is agreed, and it delays the decision the POV exists to produce. GitLab's POV standard allows plan changes at the midpoint only with agreement, and an end date can be extended only with a documented reason and an updated plan.",
    "w": [
      "Unrecorded additions push the readout back and blur what success means.",
      "Refusing to talk can miss a real requirement that matters to the decision.",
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
      "It counts as a technical win only after the economic buyer signs",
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
    "e": "Honesty about a gap keeps trust, and a workaround or roadmap fact may close it. GitLab's field guidance says to state the truth about capabilities, explain why a feature is missing or how to work around it, lead with facts, and position the bigger picture without going head-on with a competitor.",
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
    "q": "A prospect's security team sends a 300 question security questionnaire and asks for your SOC 2 report. What is the right first step for the solutions architect?",
    "o": [
      "Answer all 300 questions from memory tonight so the deal is not delayed",
      "Point them to the vendor's trust center for documents like the SOC 2 Type 2 report, do a first pass using existing self-service answers, then request help from the field security team",
      "Tell them security reviews happen only after the contract is signed",
      "Forward the whole file to the support team as a support ticket"
    ],
    "a": [
      1
    ],
    "e": "Security due diligence happens before contracting, and much of it is answered by published material. At GitLab, documents such as the SOC 2 Type 2 report are in the Trust Center, the SA or CSM uses the knowledge base and self-service sources first, and Field Security commits to 10 business days for questionnaires.",
    "w": [
      "Answers from memory can be wrong, and security answers may be written into the contract.",
      "",
      "Customers run security reviews before contracting, so refusing stalls the deal.",
      "Support handles product issues for customers, not pre-sales security reviews."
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
      "After the contract is signed, by emailing the CSM the account name",
      "At the first discovery call, so the CSM can run the demos",
      "Near the end of the technical evaluation or at the move to proposal, after an internal account team sync, with the solutions architect setting up the introduction",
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
  }
]);
