// Term cards, primary topic Risk, issues and change control. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "raid-log",
    "term": "RAID log",
    "full": "Risks, Assumptions, Issues, Dependencies (or Decisions)",
    "topic": "risk",
    "match": [
      "RAID log",
      "RAID logs"
    ],
    "short": "One shared log that tracks risks, assumptions, issues and dependencies (some teams use the D for decisions).",
    "more": "Risks may happen; assumptions are conditions the plan relies on but has not confirmed; issues are already hurting progress; dependencies are links to other teams, vendors or approvals. Each entry gets an owner and is reviewed in status meetings.",
    "ex": "Risk: carrier may miss its handoff. Assumption: landlord approves roof work by May 15. Issue: staging network down for 2 days. Dependency: racks wait on cold-aisle containment.",
    "vs": "A risk register holds only risks, with fuller scoring and response fields. A RAID log puts all four kinds side by side.",
    "test": "Interviewers give you a list of items and ask you to sort them. The key test is timing: a risk is future and uncertain, an issue is happening now.",
    "see": [
      "risk-register",
      "issue-log",
      "decision-log"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:raid-log"
    ]
  },
  {
    "id": "risk-register",
    "term": "Risk register",
    "topic": "risk",
    "match": [
      "risk register",
      "risk registers"
    ],
    "short": "The table of identified risks with their description, owner, trigger, probability, impact, score and response.",
    "more": "Typical fields: ID, description (cause, event, effect), risk owner, trigger, category, probability, impact, probability-impact score, response strategy, response owner and expected result. It is reviewed on a regular cadence, not filled in once.",
    "ex": "R-07: Because the only qualified optics vendor is supply constrained, if its shipment slips past June 1, cluster turn-up would slip 3 weeks. Owner: procurement lead. P 0.30, I 0.70, score 0.21. Response: mitigate by pre-ordering.",
    "vs": "An issue log tracks problems that have already happened. A risk moves from the register to the issue log when it occurs.",
    "test": "Asked \"what goes in a risk register\", name the fields and stress that every risk has one named owner and a trigger.",
    "see": [
      "risk-statement",
      "risk-trigger",
      "probability-impact-score"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-register"
    ]
  },
  {
    "id": "risk-statement",
    "term": "Risk statement",
    "topic": "risk",
    "match": [
      "risk statement",
      "risk statements"
    ],
    "short": "A one-sentence description of a risk that names the possible event and its consequence, plus the cause when known.",
    "more": "An if-then form keeps the event (\"if\") apart from the consequence (\"then\"). The statement should not contain the mitigation; that goes in its own field.",
    "ex": "Because the vendor is capacity constrained (cause), if the transceiver shipment slips past June 1 (event), then cluster turn-up would slip about 3 weeks (consequence).",
    "vs": "A vague label such as \"supply chain risk\" is not a risk statement: it has no event or consequence to score.",
    "test": "You may be asked to rewrite a weak risk. Show cause, event and consequence, and keep the response out of the sentence.",
    "see": [
      "risk-register"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-statement"
    ]
  },
  {
    "id": "risk-trigger",
    "term": "Risk trigger",
    "topic": "risk",
    "match": [
      "risk trigger",
      "risk triggers"
    ],
    "short": "The observable sign that a risk is becoming an issue or has reached the point where the planned response must start.",
    "more": "A good trigger is specific and measurable, so nobody has to debate whether to act. Triggers can also be early warning indicators that fire before the event itself.",
    "ex": "If the cost performance index drops below 0.90, request extra funding from management.",
    "test": "Interviewers ask what you do when a trigger fires. Answer: the owner carries out the planned response. The item moves to the issue log only when the event has happened, or is certain to happen.",
    "see": [
      "risk-register",
      "issue-log",
      "contingency-plan"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-trigger"
    ]
  },
  {
    "id": "issue-log",
    "term": "Issue log",
    "topic": "risk",
    "match": [
      "issue log",
      "issue logs",
      "issue register"
    ],
    "short": "The list of problems that are already affecting the project, each with an owner, severity and next action.",
    "more": "An issue is certain, not probabilistic. It can come from a risk that occurred or appear with no warning, and it can create new risks.",
    "ex": "I-12: Staging network down since Monday; blocks burn-in tests. Owner: network lead. Severity: high. Next update: Wednesday 10:00.",
    "vs": "A risk may or may not happen and is managed by lowering its probability or impact. An issue has happened and is managed by reducing its consequence.",
    "test": "Expect \"what is the difference between a risk and an issue\". Say: probability. A risk is uncertain; an issue has occurred or is certain to occur.",
    "see": [
      "raid-log",
      "risk-trigger"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:issue-log"
    ]
  },
  {
    "id": "probability-impact-score",
    "term": "Probability-impact score",
    "topic": "risk",
    "match": [
      "probability-impact score",
      "probability and impact matrix",
      "probability-impact matrix"
    ],
    "short": "A risk rating found by multiplying a probability level by an impact level, used to rank risks into bands.",
    "more": "Teams define the levels and band limits in their risk policy. When levels are ordinal (1 to 5), do not average them into fractions such as 2.4, which suggests precision the scale lacks.",
    "ex": "Probability 0.50 x impact 0.70 = 0.35. With bands green 0 to 0.15, orange 0.16 to 0.40 and red 0.41 and up, the risk is orange.",
    "vs": "A qualitative score ranks risks. It is not a cost estimate; it does not tell you how much contingency to hold.",
    "test": "You may get a small table to score. Show the multiplication, then name a risk with low probability but very high impact that still deserves a watch.",
    "see": [
      "risk-register"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:probability-impact-score"
    ]
  },
  {
    "id": "risk-avoidance",
    "term": "Risk avoidance",
    "topic": "risk",
    "match": [
      "risk avoidance",
      "avoid the risk"
    ],
    "short": "A threat response that removes the source of the risk by taking a different path.",
    "more": "Examples are using a proven technology, choosing a vendor with a track record, or deferring a capability to a later release. It often costs more than the risky option.",
    "ex": "The team drops a new, discounted rack power unit and uses the qualified model it has deployed before.",
    "vs": "Mitigation keeps the risky path and lowers the probability or impact. Avoidance leaves the risky path.",
    "test": "Asked to classify a response, check whether the risky element is still in the plan. If it is gone, it is avoidance.",
    "see": [
      "risk-mitigation",
      "risk-transfer",
      "risk-acceptance"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-avoidance"
    ]
  },
  {
    "id": "risk-mitigation",
    "term": "Risk mitigation",
    "topic": "risk",
    "match": [
      "risk mitigation",
      "mitigation plan",
      "mitigation plans"
    ],
    "short": "A threat response that keeps the activity but reduces the probability, the impact, or both.",
    "more": "Typical actions are extra testing, prototypes, skilled staff on a risky task, or a second supplier. The DoD guide calls this option \"control\".",
    "ex": "Burn-in tests run on 10% of servers at the dock, so bad batches are caught before they reach the racks.",
    "vs": "Contingency plans act after a risk occurs. Mitigation acts before, to make the risk less likely or less harmful.",
    "test": "Interviewers like a mitigation with a measurable effect, for example \"cut the chance of a late batch from high to low\".",
    "see": [
      "risk-avoidance",
      "contingency-plan"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-mitigation"
    ]
  },
  {
    "id": "risk-transfer",
    "term": "Risk transfer",
    "topic": "risk",
    "match": [
      "risk transfer",
      "transfer the risk"
    ],
    "short": "A threat response that shifts ownership or financial impact of a threat to another party, such as an insurer or contractor.",
    "more": "Insurance, performance bonds, warranties and contract terms are common tools. Transfer does not remove all responsibility: schedule and performance risk usually cannot be fully transferred, so the risk is still monitored.",
    "ex": "A fixed-price fiber contract with a $5,000 per day late penalty moves cost to the vendor, but a late link still delays your launch.",
    "vs": "Sharing is the matching response for opportunities: you partner with another party to capture a gain.",
    "test": "A common follow-up: \"Is the risk gone once transferred?\" No. Keep it in the register and watch the schedule effect.",
    "see": [
      "risk-avoidance",
      "risk-acceptance"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-transfer"
    ]
  },
  {
    "id": "risk-acceptance",
    "term": "Risk acceptance",
    "topic": "risk",
    "match": [
      "risk acceptance",
      "accept the risk",
      "accepted risk"
    ],
    "short": "A response that takes no action now but tracks the risk and prepares to absorb the consequence if it occurs.",
    "more": "It suits risks with low probability and impact, or where no other response is practical. Active acceptance sets aside a contingency reserve of time, money or resources. Many programs call an accepted risk a watch item.",
    "ex": "A 1-day delay risk on signage delivery is accepted with a 2-day buffer before the inspection date.",
    "vs": "Accepting is not ignoring. An ignored risk is untracked; an accepted risk stays in the register with an owner.",
    "test": "Explain when acceptance is the right call and say what you would still monitor.",
    "see": [
      "risk-transfer",
      "contingency-plan"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:risk-acceptance"
    ]
  },
  {
    "id": "contingency-plan",
    "term": "Contingency plan",
    "topic": "risk",
    "match": [
      "contingency plan",
      "contingency plans",
      "contingency reserve"
    ],
    "short": "A prepared alternative that the team carries out if a risk occurs, often funded from a contingency reserve.",
    "more": "It is tied to a trigger, so the team knows when to switch. Contingency funds are set aside for risk events, and high-risk projects usually hold larger reserves.",
    "ex": "If the transformer test slips past June 1, activate the rental generator contract so commissioning can continue.",
    "vs": "Mitigation changes the odds before the event. A contingency plan limits the damage after it.",
    "test": "When you describe a risk you managed, name the trigger and the contingency, not just the mitigation.",
    "see": [
      "risk-trigger",
      "risk-mitigation"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:contingency-plan"
    ]
  },
  {
    "id": "opportunity-response",
    "term": "Opportunity responses",
    "topic": "risk",
    "match": [
      "opportunity response",
      "opportunity responses",
      "exploit the opportunity"
    ],
    "short": "Responses to positive risks: escalate, exploit (make it happen), share (partner to capture it), enhance (raise its odds or size) or accept.",
    "more": "Exploit mirrors avoid, share mirrors transfer and enhance mirrors mitigate. The DoD guide uses pursue now, defer, reevaluate or reject for the same decision.",
    "ex": "A $200,000 early-handover bonus: moving two crews to guarantee the early finish is exploit; adding a night shift that only improves the odds is enhance.",
    "vs": "Threat responses aim to cut probability or impact. Opportunity responses aim to raise them.",
    "test": "Interviewers test whether you treat risk as two-sided. Have one example of an opportunity you captured.",
    "see": [
      "risk-avoidance",
      "risk-transfer",
      "risk-mitigation"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:opportunity-response"
    ]
  },
  {
    "id": "change-request",
    "term": "Change request",
    "topic": "risk",
    "match": [
      "change request",
      "change requests"
    ],
    "short": "A documented proposal to change an approved baseline of scope, schedule, cost or quality.",
    "more": "It records what changes, why, and the impact on scope, resources, time and cost. Any stakeholder can raise one; an authorized person or board decides, and the decision is recorded.",
    "ex": "CR-14: add Site D to the rollout. Impact: +3 weeks, +$120,000. Options: move the date, swap Site C, or defer to phase 2. Decision: defer, approved by the sponsor on May 2.",
    "vs": "Scope creep is change that enters without a request or a decision.",
    "test": "When asked how you handle a late request, walk through: request, impact, trade-off decision, record, update the plan.",
    "see": [
      "change-control-board",
      "decision-log"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:change-request"
    ]
  },
  {
    "id": "change-control-board",
    "term": "Change control board",
    "full": "CCB",
    "topic": "risk",
    "match": [
      "change control board",
      "configuration control board",
      "CCB"
    ],
    "short": "A group with authority to approve, reject or defer changes to a project baseline.",
    "more": "It is chaired by someone with change authority, and its members represent stakeholders who can commit their teams. Not every project needs a board; many route small changes to the sponsor. Changes to an external interface need agreement from every affected party.",
    "ex": "The CCB meets weekly, reviews three change requests with impact estimates, approves one, defers one and rejects one, and logs the reasons.",
    "vs": "A steering committee sets direction and priorities. A CCB rules on specific changes to the baseline.",
    "test": "Be ready to say who sits on a CCB and why members need authority to commit their teams.",
    "see": [
      "change-request"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:change-control-board"
    ]
  },
  {
    "id": "decision-log",
    "term": "Decision log",
    "topic": "risk",
    "match": [
      "decision log",
      "decision logs",
      "decision record"
    ],
    "short": "A written record of key decisions: what was decided, who decided, who was consulted, the options and the reasoning.",
    "more": "It stops settled questions from being reopened without new facts, and it helps new team members learn why the plan looks the way it does.",
    "ex": "D-09, March 4: single-vendor switch design chosen. Decider: network lead. Consulted: security, facilities. Rejected: dual vendor (adds 6 weeks of qualification).",
    "vs": "Meeting notes capture discussion. A decision log captures only the outcomes and their reasons, in one place.",
    "test": "Interviewers ask how you keep a distributed team aligned. A decision log with a single source of truth is a strong answer.",
    "see": [
      "raid-log",
      "dri"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:decision-log"
    ]
  },
  {
    "id": "lessons-learned",
    "term": "Lessons learned",
    "topic": "risk",
    "match": [
      "lessons learned",
      "lessons-learned"
    ],
    "short": "Captured experience from a project, recorded so current and future work can repeat what worked and avoid what did not.",
    "more": "Good practice is to apply relevant lessons at the start of new work and to capture them throughout, not only at closeout. A lessons learned register pairs each lesson with a recommendation.",
    "ex": "Lesson: the CPI trigger fired but the risk owner did not tell the team. Recommendation: trigger alerts go to the PM and the owner automatically.",
    "vs": "A blameless review studies one incident in depth. Lessons learned covers a whole project or phase.",
    "test": "Say how you used a lesson from a past project at kickoff, not only how you wrote one down.",
    "see": [
      "blameless"
    ],
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:lessons-learned"
    ]
  }
]);
