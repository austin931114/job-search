// Quiz questions, primary topic Discovery and qualification. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "disc-01",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Ten minutes into a first call, a platform engineer says: \"Just show us how your tool deploys to Kubernetes.\" You have a polished Kubernetes demo ready. What is the better next move?",
    "o": [
      "Ask what problem the Kubernetes work is meant to solve, how big it is, and who else it affects",
      "Run the Kubernetes demo now so the call keeps its momentum",
      "Send a link to the Kubernetes documentation and close the call early",
      "List every deployment target the product supports so nothing is missed"
    ],
    "a": [
      0
    ],
    "e": "GitLab's discovery guide calls jumping to the product before you understand the challenge \"happy ears\". First learn the business problem behind the technical request, its size, its urgency, and who cares about it; only then can a demo attach to the biggest problem.",
    "w": [
      "",
      "A demo before discovery shows features with no link to a pain, so it cannot show value.",
      "Documentation answers the literal request and skips the reason the customer is asking.",
      "A feature list is still positioning the product before you know what matters to this buyer."
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/playbook/discovery/",
    "from": [
      "solutions-prep:disc-01"
    ]
  },
  {
    "id": "disc-02",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You want a customer to describe their release process in their own words. Which question does that best?",
    "o": [
      "Do you use Jenkins for CI today?",
      "Is your release process mostly manual today, with several teams who have to approve each change?",
      "Tell me how a change gets from a merged commit to production today.",
      "Would faster releases help your team?"
    ],
    "a": [
      2
    ],
    "e": "An open-ended question cannot be answered with yes, no, or one word, so the customer explains context you did not know to ask about. GitLab teaches the TED pattern for this: Tell me about, Explain, Describe.",
    "w": [
      "This is closed: it gets one tool name or a yes or no and nothing about the process.",
      "This is closed and leading: it suggests the answer you expect.",
      "",
      "This is closed and leading: almost everyone says yes, and you learn nothing."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/success-plans/questions-techniques/",
    "from": [
      "solutions-prep:disc-02"
    ]
  },
  {
    "id": "disc-03",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your notes for the MEDDPPICC Metrics field say \"Customer wants to go faster.\" What should you go back and get?",
    "o": [
      "The list of features that the customer liked in the demo, with the name of the person who asked for each one and the date",
      "A number for today and a target, such as the lead time now and the goal, and what that change is worth to the business",
      "The name of the person who will sign the order form",
      "A list of the competitors the customer has looked at"
    ],
    "a": [
      1
    ],
    "e": "GitLab defines Metrics as the economic impact of the solution, and its qualifying questions ask whether the challenge and its impact have been quantified. A Metric needs a measurable baseline and target tied to a business outcome, not an adjective like \"faster\".",
    "w": [
      "Liked features are reactions to the demo, not a measure of economic impact.",
      "",
      "The signer belongs to the Paper Process, not Metrics.",
      "Competitors belong to the Competition element, not Metrics."
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/meddppicc/",
    "from": [
      "solutions-prep:disc-03"
    ]
  },
  {
    "id": "disc-04",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A DevOps lead loves the product and runs the evaluation. The VP of Engineering holds the budget and must approve the spend. In MEDDPPICC terms, who is the Economic Buyer?",
    "o": [
      "The DevOps lead, because they run the evaluation",
      "The DevOps lead and the VP together, because the deal needs a yes from both",
      "The procurement manager, because the purchase order and the contract cannot leave the company without them",
      "The VP of Engineering, because their yes is required and they control the money"
    ],
    "a": [
      3
    ],
    "e": "GitLab defines the Economic Buyer as the person whose final yes is required, with the power to spend or profit and loss responsibility for the solution. Enthusiasm and running the evaluation make someone a possible Champion, not the Economic Buyer.",
    "w": [
      "Running the evaluation makes the lead an evaluator or possible Champion, not the person who releases funds.",
      "Only one person gives the final yes to the money, and that is the VP. The lead may be your Champion.",
      "Procurement executes the purchase in the Paper Process; it does not decide to spend.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/meddppicc/",
    "from": [
      "solutions-prep:disc-04"
    ]
  },
  {
    "id": "disc-05",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A senior engineer shares inside information, wants you to win, and argues for you internally, but has no influence over who decides or what gets bought. How should you classify them?",
    "o": [
      "As your Champion, because they want you to win and already argue for you inside the company",
      "As a Technical Buyer, because a senior engineer can judge whether the product fits",
      "As a Coach: helpful, but without the power and influence a Champion needs",
      "As a Contact, because they have not met the Economic Buyer"
    ],
    "a": [
      2
    ],
    "e": "MEDDICC grades every stakeholder as a Contact, a Coach, or a Champion. A Champion passes three tests: power and influence, a vested interest in your success, and selling for you when you are not there. Someone with the last two but not the first is a Coach, often a route to the person who has the power.",
    "w": [
      "Selling for you is only one of the three tests; without power and influence they are not a Champion.",
      "MEDDICC grades people as Contact, Coach or Champion. Judging the product does not decide the grade.",
      "",
      "They already want you to win and act on it, which is more than a Contact."
    ],
    "s": "https://meddicc.com/what-is-meddpicc/champion",
    "from": [
      "solutions-prep:disc-05"
    ]
  },
  {
    "id": "disc-06",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect says they buy all software through their cloud provider's marketplace, and a systems integrator is advising them on the tool choice. Which element of GitLab's MEDDPPICC does this information belong to?",
    "o": [
      "Partner",
      "Paper Process",
      "Decision Criteria",
      "Competition"
    ],
    "a": [
      0
    ],
    "e": "GitLab's variant adds a second P, Partner, to MEDDPICC: validating the partner landscape and what it means for the deal. Its questions ask which cloud platforms the customer uses and which integrator, reseller, or advisor influences the decision or the order.",
    "w": [
      "",
      "Paper Process covers contracts, purchase orders, and signers, not who influences the choice.",
      "Decision Criteria are the requirements each option is judged against.",
      "Competition covers rival options; an advising integrator is a partner to understand and work with."
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/meddppicc/",
    "from": [
      "solutions-prep:disc-06"
    ]
  },
  {
    "id": "disc-07",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your champion confirms the technical decision is made. Then you learn the purchase needs a security review, a legal review of the master agreement, and a purchase order approved by procurement. Which MEDDPPICC element did you under-qualify?",
    "o": [
      "Decision Criteria",
      "Paper Process",
      "Identify Pain",
      "Metrics"
    ],
    "a": [
      1
    ],
    "e": "GitLab separates the Decision Process (how the customer evaluates and selects) from the Paper Process (how the purchase is documented and executed: master agreement, order form, purchase order, approvals, signers). A deal can be won on the decision and still slip on paperwork nobody mapped.",
    "w": [
      "Decision Criteria are the requirements used to choose, which are already met here.",
      "",
      "The pain is what drives the purchase, not the steps to sign it.",
      "Metrics are the economic impact, not the approval steps."
    ],
    "s": "https://handbook.gitlab.com/handbook/sales/meddppicc/",
    "from": [
      "solutions-prep:disc-07"
    ]
  },
  {
    "id": "disc-08",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A colleague says: \"BANT and MEDDPICC are the same thing, so I just check BANT on enterprise deals.\" Where does BANT fall short?",
    "o": [
      "BANT has no letter for budget",
      "BANT only applies after the contract is signed",
      "BANT asks about the customer's competitors in more detail than MEDDPICC",
      "BANT has no Champion, Paper Process, or Competition, so it cannot guide a deal with a buying group"
    ],
    "a": [
      3
    ],
    "e": "BANT stands for Budget, Authority, Need, Timeline, and is a fast first check on whether a lead deserves a meeting. It runs out when several stakeholders decide, budget is created during the deal, and you need to know how to win rather than only whether to pursue.",
    "w": [
      "The B in BANT is Budget.",
      "BANT is an early qualification check, used before a real opportunity exists.",
      "BANT has no competition element at all.",
      ""
    ],
    "s": "https://meddicc.com/meddpicc-sales-methodology-and-process",
    "from": [
      "solutions-prep:disc-08"
    ]
  },
  {
    "id": "disc-09",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "On a call, the customer says: \"Security scans run two weeks before each release, findings block the release, and my team takes the blame in every postmortem.\" In Command of the Message terms, what have you just captured?",
    "o": [
      "A before scenario",
      "A proof point",
      "A trap-setting question",
      "A positive business outcome"
    ],
    "a": [
      0
    ],
    "e": "A before scenario describes the customer's current situation and how it causes them professional or personal pain. The after scenario, tied to positive business outcomes, describes a better future state; the gap between the two is what motivates the purchase.",
    "w": [
      "",
      "A proof point is evidence you bring, such as a customer case study, not the customer's own situation.",
      "A trap-setting question is something you ask, not something the customer tells you.",
      "A positive business outcome describes the improved future, not the painful present."
    ],
    "s": "https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/228e22856732c6dd6c5ec83ed68b442681b76ce0/content/handbook/marketing/sales-development/_index.md",
    "from": [
      "solutions-prep:disc-09"
    ]
  },
  {
    "id": "disc-10",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect mentions they are also evaluating a rival that needs separate tools for code hosting, CI, and security scanning. Your product does all three in one application. Which is the best trap-setting question here?",
    "o": [
      "Did you know that the rival needs three tools for what we do in one?",
      "Which rival are you leaning toward?",
      "How do you plan to trace a vulnerability back to its commit when that data lives in three tools?",
      "Can I send you our comparison sheet against that rival, with a row for each feature that they leave to another tool?"
    ],
    "a": [
      2
    ],
    "e": "A trap-setting question leads the buyer to discover one of your differentiators on their own when a competitor or objection comes up. It asks about a requirement the competitor handles poorly, without attacking the competitor.",
    "w": [
      "This attacks the rival and makes your point for them. A trap-setting question lets the buyer find the gap.",
      "This collects competitive information but does not surface your differentiator.",
      "",
      "A comparison sheet is a claim you make, not a question that lets the buyer find the gap."
    ],
    "s": "https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/228e22856732c6dd6c5ec83ed68b442681b76ce0/content/handbook/marketing/sales-development/_index.md",
    "from": [
      "solutions-prep:disc-10"
    ]
  },
  {
    "id": "disc-11",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The customer's architects and DevOps leads confirmed your product meets their required capabilities, named it their preferred option, and a staff engineer is advocating for it. Then the deal is lost because the budget was frozen. How should the solutions engineer record the technical result?",
    "o": [
      "As a technical loss, because the deal was lost",
      "As a technical win: the technical team validated fit and preference, and the loss was not technical",
      "As no result: a technical win only counts when the deal closes, and this deal was lost before a contract was signed",
      "As a technical win only if the economic buyer also signed off"
    ],
    "a": [
      1
    ],
    "e": "GitLab defines a technical win as the customer's technical stakeholders validating fit, gaining confidence, choosing the product as preferred, having risks addressed, and a technical champion emerging. It states that a technical win is not the financial close, and a deal can be lost on budget or organizational changes after one.",
    "w": [
      "Losing the deal on budget says nothing about whether the technical team validated the product.",
      "",
      "GitLab says explicitly that a technical win and the commercial close are separate.",
      "Economic buyer sign-off is part of the commercial close, not the technical win."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/processes/technical-win/",
    "from": [
      "solutions-prep:disc-11"
    ]
  },
  {
    "id": "disc-12",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An account executive and a solutions architect run a joint discovery and scoping call with a prospect's platform team. According to GitLab's guidance, how should the work be split?",
    "o": [
      "The solutions architect owns the whole discovery, and the account executive takes notes",
      "The account executive runs a product demo and shares the price, while the solutions architect asks about the budget and the buying process",
      "They share all topics equally, so that the customer can ask either of them about anything",
      "The account executive owns discovery and business information; the solutions architect leads on technical challenges and matching capabilities"
    ],
    "a": [
      3
    ],
    "e": "GitLab's strategic solution selling playbook says discovery is a shared effort owned by the account executive, who sets up the meeting with the right people, takes notes, and confirms the organization. The solutions architect leads on technical challenges and the technology landscape and judges whether the deal is a narrow transaction or a broader strategic solution.",
    "w": [
      "GitLab states the account executive owns discovery.",
      "This swaps the roles: budget is business information and demos come after discovery.",
      "The playbook splits the work: the account executive owns discovery, and the solutions architect leads on the technical side.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/strategic-solution-selling/",
    "from": [
      "solutions-prep:disc-12"
    ]
  },
  {
    "id": "disc-13",
    "t": "discovery",
    "topics": [
      "discovery"
    ],
    "roles": [
      "solutions"
    ],
    "q": "After a technical call, a solutions architect updates the `SA Next Steps` field in Salesforce. Which entry follows GitLab's guidance for that field?",
    "o": [
      "Planned activities with target dates, such as a hands-on workshop on 14 January, plus a summary of what is still needed for the technical win",
      "A full transcript of today's call",
      "A list of every activity completed since the opportunity opened",
      "The SA's red, yellow, or green view of deal health"
    ],
    "a": [
      0
    ],
    "e": "GitLab describes `SA Next Steps` as planned activities with target dates that move the deal forward, updated weekly. It must not be used as a log of past activities, and its summary should say what the next step is to reach the technical win.",
    "w": [
      "",
      "Call detail belongs in activity logging, not in the next steps field.",
      "GitLab says not to use this field as a log of past activities.",
      "Deal health goes in the separate SA Feasibility Rating field."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/processes/activity-capture/sfdc-logging/",
    "from": [
      "solutions-prep:disc-13"
    ]
  }
]);
