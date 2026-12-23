// Quiz questions, primary topic Risk, issues and change control. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "risk-01",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "You are setting up a RAID log for a colocation build-out. Four entries come from the kickoff notes. Which one belongs in the Issues section?",
    "o": [
      "The fiber carrier may miss its handoff date because its permit is still under review.",
      "The schedule assumes the landlord approves the roof penetration by May 15.",
      "Rack install cannot start until the facilities team finishes the cold-aisle containment.",
      "The staging network has been down for two days and is blocking burn-in tests now."
    ],
    "a": [
      3
    ],
    "e": "An issue is a problem that is already affecting the project, so it needs an owner and action now. The other entries are a possible future event (risk), a planning condition not yet confirmed (assumption) and a link between pieces of work (dependency).",
    "w": [
      "This is a risk: the delay has not happened and may not happen. Log it with a probability, an impact and an owner.",
      "This is an assumption: a condition the plan relies on that is not yet confirmed. Give it an owner who will validate it.",
      "This is a dependency: one piece of work waits on another. It becomes an issue only if the containment work actually slips.",
      ""
    ],
    "s": "https://www.atlassian.com/agile/project-management/raid-log",
    "from": [
      "pm-prep:risk-01"
    ]
  },
  {
    "id": "risk-02",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your team drafts four risk statements for the register. Which one follows the guidance in the DoD risk, issue, and opportunity guide?",
    "o": [
      "Because the only qualified transceiver vendor is supply constrained, if its shipment slips past June 1, then cluster turn-up would slip about 3 weeks.",
      "Supply chain risk on optics.",
      "If the transceiver shipment slips, then we will qualify a second vendor and pay for expedited freight.",
      "The transceiver shipment arrived 3 weeks late and cluster turn-up is now delayed."
    ],
    "a": [
      0
    ],
    "e": "A good risk statement names the potential event and its consequence, and adds the existing cause when it is known. An if-then form keeps the event (\"if\") and the outcome (\"then\") apart.",
    "w": [
      "",
      "Too vague: it names no event and no consequence, so nobody can score it or plan a response.",
      "It puts the response inside the statement. The guide says a risk statement should not include a mitigation strategy; record the response in its own field.",
      "This has already happened, so it is an issue, not a risk. Its occurrence is certain."
    ],
    "s": "https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf",
    "from": [
      "pm-prep:risk-02"
    ]
  },
  {
    "id": "risk-03",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "A risk in your register has owner: procurement lead; trigger: \"transformer factory acceptance test slips past June 1\"; planned response: activate the rental generator contract. On June 3 the vendor confirms the test moved to June 20. What should happen first?",
    "o": [
      "Lower the probability score, since the test now has a firm date.",
      "Wait for the June 20 test result before acting, since the transformer may still pass.",
      "Treat it as an issue: the owner carries out the planned response, and the issue is logged with an owner and a due date.",
      "Add a new risk for the June 20 date and keep the original risk open as written."
    ],
    "a": [
      2
    ],
    "e": "A risk trigger tells you the risk is becoming an issue or has reached the point that requires action. When it fires, the owner carries out the planned response instead of reassessing from the start.",
    "w": [
      "The trigger condition has been met. Rescoring the probability hides a problem that now needs action.",
      "Waiting spends the lead time the trigger was set to protect. The response was planned so you could act at exactly this point.",
      "",
      "A duplicate entry splits ownership. The existing risk has fired; move it to the issue log and act on the plan."
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-3-identifying-risks/",
    "from": [
      "pm-prep:risk-03"
    ]
  },
  {
    "id": "risk-04",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your team scores risks with the policy in the exhibit. Which risk is rated red?",
    "x": "Probability: very low 0.05, low 0.10, medium 0.30, high 0.50, very high 0.70\nImpact:      very low 0.10, low 0.30, medium 0.50, high 0.70, very high 0.90\nScore = probability x impact\nGreen 0 to 0.15, orange 0.16 to 0.40, red 0.41 and above\n\nRisk  Probability  Impact\nA     high         high\nB     very high    high\nC     low          very high\nD     medium       medium",
    "o": [
      "Risk A",
      "Risk B",
      "Risk C",
      "Risk D"
    ],
    "a": [
      1
    ],
    "e": "The score is probability times impact. Risk B is `0.70 x 0.70 = 0.49`, the only score at 0.41 or above. The others are A `0.35` (orange), C `0.09` (green) and D `0.15` (green).",
    "w": [
      "`0.50 x 0.70 = 0.35`, which is orange.",
      "",
      "`0.10 x 0.90 = 0.09`, which is green. Its impact is very high, but its low probability keeps the score out of red.",
      "`0.30 x 0.50 = 0.15`, which is green, at the top of the band."
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-4-risk-assessment/",
    "from": [
      "pm-prep:risk-04"
    ]
  },
  {
    "id": "risk-05",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Five engineers rate a risk on the program's 1 to 5 likelihood scale: 2, 2, 3, 2, 3. A teammate wants to record a likelihood of 2.4 so the heat map looks more precise. What does the DoD risk guide say?",
    "o": [
      "Record 2.4, because averaging expert ratings removes individual bias.",
      "Record 2.4 only if the consequence score is also an average.",
      "Avoid the fractional score: the 1 to 5 levels are ordinal, so 2.4 implies precision the scale does not have.",
      "Convert 2.4 to a percentage and multiply it by the dollar impact."
    ],
    "a": [
      2
    ],
    "e": "The guide calls its likelihood and consequence levels ordinal (1 through 5) and says to avoid fractional scores such as 2.4, which incorrectly imply more fidelity. Agree on one level and support it with data.",
    "w": [
      "The levels are ordered labels, not measurements, so their average has no clear meaning. The guide uses 2.4 as the example to avoid.",
      "Averaging both scores repeats the same mistake on two scales.",
      "",
      "An ordinal level is not a probability. Turning an average of levels into a percentage adds false precision."
    ],
    "s": "https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf",
    "from": [
      "pm-prep:risk-05"
    ]
  },
  {
    "id": "risk-06",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your data hall design uses a rack power distribution model that your company has never deployed. Its vendor offers a 15% discount. A proven model costs more and is already qualified. The team switches to the proven model. Which threat response is this?",
    "o": [
      "Avoid",
      "Mitigate",
      "Transfer",
      "Escalate"
    ],
    "a": [
      0
    ],
    "e": "Avoidance removes the source of the risk by taking another path. Choosing a proven, existing technology over a promising new one is a common avoidance technique, and it often costs more.",
    "w": [
      "",
      "Mitigation keeps the new model and reduces the likelihood or impact, for example with extra testing. The team did not keep it.",
      "Transfer shifts ownership of the threat to another party, for example through insurance or a warranty. Here the team removed the threat.",
      "Escalation hands a threat that is outside the project manager's control to a higher authority. The team had the authority and made the choice itself."
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-5-developing-and-implementing-risk-responses/",
    "from": [
      "pm-prep:risk-06"
    ]
  },
  {
    "id": "risk-07",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "A fiber vendor signs a fixed-price contract with a penalty of $5,000 per day of late delivery. Your sponsor says the delay risk is now transferred and asks you to close it in the register. What is the best reply?",
    "o": [
      "Agree and close it, since the vendor now owns the risk and pays for any delay.",
      "Close it, and open a new risk only if the vendor misses the date.",
      "Change the response to accept, since the penalty covers the full cost of a delay.",
      "Keep it open and monitored: the penalty moves some cost, but a late link would still delay your launch."
    ],
    "a": [
      3
    ],
    "e": "Transfer does not remove all responsibility. Financial risk can be largely transferred by contract, but schedule and performance risk cannot be fully transferred because you still need the product, so the risk stays in the register and is monitored.",
    "w": [
      "The contract moves money, not time. Your milestone still slips if the link is late.",
      "Waiting for the miss turns a managed risk into a surprise. A transferred risk must still be monitored.",
      "Acceptance is a different response, and the penalty does not cover lost schedule. Even an accepted risk is still tracked, not ignored.",
      ""
    ],
    "s": "https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf",
    "from": [
      "pm-prep:risk-07"
    ]
  },
  {
    "id": "risk-08",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your customer contract pays a $200,000 bonus if the second data hall is handed over 30 days early. Early handover looks possible but not certain. You move two crews from a low-priority site to make sure the hall finishes early. Which opportunity response is this?",
    "o": [
      "Enhance",
      "Exploit",
      "Accept",
      "Share"
    ],
    "a": [
      1
    ],
    "e": "Exploit tries to remove the uncertainty and make sure the opportunity happens, for example by reallocating resources to finish early and earn a bonus. Enhance only raises the probability or impact.",
    "w": [
      "Enhance increases the probability or impact but does not seek to ensure the outcome. Moving crews to guarantee the early finish is exploit.",
      "",
      "Accept means doing nothing about the opportunity. The team took action.",
      "Share partners with another party that can help capture the opportunity, and both take the gains. No partner is involved here."
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-5-developing-and-implementing-risk-responses/",
    "from": [
      "pm-prep:risk-08"
    ]
  },
  {
    "id": "risk-09",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "Mid-build, the electrical contractor proposes changing the busway that feeds a tenant cage. The busway is a baselined interface shared with the tenant's own engineering team. Your internal change control board approves changes inside your project. What must happen before the change is approved?",
    "o": [
      "The board chair approves it, since the board has change authority for the project.",
      "The contractor makes the change and documents it at the next configuration audit.",
      "The change is coordinated with and approved by every affected stakeholder, including the tenant.",
      "The project manager approves it if the cost impact is under the agreed threshold."
    ],
    "a": [
      2
    ],
    "e": "Changes that affect an external interface must be coordinated and approved by all affected stakeholders. A change control board decides changes within its authority, and its members must be able to commit the teams they represent.",
    "w": [
      "The internal board controls your baseline, but the tenant owns the other side of the interface and is not represented on it.",
      "A baseline change goes through a change request and a recorded disposition before the work, not after.",
      "",
      "A cost threshold can route small internal changes, but it does not remove the need for the affected outside party to agree."
    ],
    "s": "https://www.nasa.gov/reference/6-5-configuration-management/",
    "from": [
      "pm-prep:risk-09"
    ]
  },
  {
    "id": "risk-10",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "q": "A post-incident review finds that a technician pulled the wrong power cable during maintenance and a customer rack went down. Which corrective action best fits a blameless review?",
    "o": [
      "Ask why the wrong cable could be pulled, then add a check such as labels verified against the work order, with an owner and a due date.",
      "Record \"human error\" as the root cause and retrain the technician.",
      "Remove the technician from maintenance work until the review is closed.",
      "Close the review once the rack is back up, since the cause is already known."
    ],
    "a": [
      0
    ],
    "e": "A blameless review assumes people acted reasonably on what they knew and looks for the system gaps that allowed the error. Treat \"human error\" as a prompt to ask why the error was possible, and turn each finding into a tracked action with an owner and a due date.",
    "w": [
      "",
      "Stopping at \"human error\" names one cause and misses the conditions, such as a missing check, that made the mistake possible.",
      "When people expect blame, they hold back detail, and the analysis loses the information it needs.",
      "Moving on without analysis is a named anti-pattern: the same failure tends to recur later."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
    "from": [
      "pm-prep:risk-10"
    ]
  },
  {
    "id": "risk-11",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A risk has a 25 percent chance of causing a $400,000 redesign. What is its expected monetary value (EMV)?",
    "o": [
      "$400,000",
      "$100,000",
      "$300,000",
      "$25,000"
    ],
    "a": [
      1
    ],
    "e": "EMV is probability times impact: 0.25 x $400,000 = $100,000. Add up the EMVs of the open risks and compare the total with the reserve left.",
    "w": [
      "That is the impact alone, without the probability.",
      "",
      "That uses 75 percent, the chance the risk does not happen.",
      "That multiplies the percentage by a thousand, not by the impact."
    ],
    "s": "https://www.pmi.org/pmbok-guide-standards/lexicon",
    "from": [
      "pm-applied-2026-12-23:risk-11"
    ]
  },
  {
    "id": "risk-12",
    "t": "risk",
    "topics": [
      "risk",
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A Monte Carlo run of the schedule gives an 80th percentile finish of March 14. The schedule's own finish is February 21 of the same year (not a leap year). For 80 percent confidence, how much schedule contingency is needed, and who holds it?",
    "o": [
      "21 days, spread across the activities as extra duration",
      "21 days, held by the program manager and released through change control",
      "None, because the schedule's own date is the plan",
      "21 days, given to each subcontractor to add to its own activities as it sees fit"
    ],
    "a": [
      1
    ],
    "e": "GAO's schedule guide sizes the contingency as the gap between the 80th percentile date and the deterministic finish: 7 days left in February plus 14 in March is 21 days. The program manager holds it and allocates it through a formal change process.",
    "w": [
      "Padding each activity hides the reserve and tends to get used up.",
      "",
      "The schedule's own date has a low chance of being met if the simulation puts 80 percent three weeks later.",
      "GAO has the program manager allocate contingency to a subcontractor only as needed, through a formal change process."
    ],
    "s": "https://www.gao.gov/assets/gao-16-89g.pdf",
    "from": [
      "pm-applied-2026-12-23:risk-12"
    ]
  },
  {
    "id": "risk-13",
    "t": "risk",
    "topics": [
      "risk"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A program must meet a security standard before go-live. Where should that requirement first show up?",
    "o": [
      "In the closeout checklist, to be checked once at the end",
      "In the plan, as requirements with owners, controls, evidence and checkpoints",
      "Only in the security team's own plan",
      "In the risk register only, scored for likelihood and impact like any other risk to the program"
    ],
    "a": [
      1
    ],
    "e": "Compliance is a requirement, not a chance. PMI's PMP outline lists planning and managing project compliance as a project manager task, and NIST's Risk Management Framework builds security into every phase of the system life cycle. Put it in the plan with owners, evidence and checkpoints.",
    "w": [
      "A gap found at the end costs the most to fix and can stop the go-live.",
      "",
      "The program manager plans and tracks compliance with the security team, not apart from it.",
      "It is a requirement that must be met, so it needs owners and evidence, not only a score."
    ],
    "s": "https://csrc.nist.gov/pubs/sp/800/37/r2/final",
    "from": [
      "pm-applied-2026-12-23:risk-13"
    ]
  }
]);
