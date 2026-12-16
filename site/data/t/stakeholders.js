// Term cards, primary topic Stakeholders, communication and status reporting. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "power-interest-grid",
    "term": "Power/interest grid",
    "topic": "stakeholders",
    "match": [
      "power/interest grid",
      "power-interest grid",
      "power and interest grid"
    ],
    "short": "A 2 x 2 grid that places stakeholders by their power over the project and their interest in it, to choose how to engage each one.",
    "more": "High power, high interest: manage closely. High power, low interest: keep satisfied. Low power, high interest: keep informed. Low power, low interest: monitor without excess communication. Positions change, so review the grid.",
    "ex": "Sponsor: manage closely. Fire marshal: keep satisfied. End users of the new hall: keep informed. General public: monitor.",
    "vs": "A RACI assigns roles on tasks. The grid sets how much attention and what kind of contact each stakeholder gets.",
    "test": "Place a regulator or inspector on the grid and explain why \"keep satisfied\" is not \"ignore\".",
    "see": [
      "communication-plan",
      "raci"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:power-interest-grid"
    ]
  },
  {
    "id": "communication-plan",
    "term": "Communication plan",
    "topic": "stakeholders",
    "match": [
      "communication plan",
      "communications plan"
    ],
    "short": "A plan of who gets which information, how often and through which channel.",
    "more": "Contributors need frequent, detailed updates at the work-item level. Beneficiaries such as leaders and partner teams need less frequent, high-level updates on status, milestones and decisions that affect them.",
    "ex": "Dev team: daily, Jira board. Leadership: weekly written update with on track, at risk or off track. Sales and support: monthly town hall.",
    "vs": "A status report is one message in the plan. The plan covers every audience and cadence.",
    "test": "Interviewers ask how you would update an executive versus an engineer. Name the difference in level, cadence and channel.",
    "see": [
      "power-interest-grid",
      "status-report"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:communication-plan"
    ]
  },
  {
    "id": "status-report",
    "term": "Status report",
    "topic": "stakeholders",
    "match": [
      "status report",
      "status reports",
      "status update"
    ],
    "short": "A regular, short update on where a project stands: overall status, what changed, risks and asks, and next milestones.",
    "more": "It opens with a brief summary, states blockers openly, and lists next steps with owners and dates. The status color should follow a written rule so readers can trust it.",
    "ex": "Status: at risk. Bottom line: cutover slips 1 week unless weekend work is approved by Wed. Changed: vendor patch late. Ask: approve weekend work. Next: cutover rehearsal May 20.",
    "vs": "An activity list says what people did. A status report says what that means for dates and what readers must do.",
    "test": "You may be asked to write one in an exercise. Lead with the status and the ask, then the detail.",
    "see": [
      "bottom-line-first",
      "communication-plan"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:status-report"
    ]
  },
  {
    "id": "bottom-line-first",
    "term": "Bottom line first",
    "full": "Also called BLUF, bottom line up front",
    "topic": "stakeholders",
    "match": [
      "bottom line first",
      "bottom line up front",
      "BLUF"
    ],
    "short": "A writing pattern that states the purpose and main point in the first sentence, with background later.",
    "more": "Federal plain language guidance says to start with your purpose and bottom line and put the most important information first. Busy readers can act without reading the whole message.",
    "ex": "Please approve $40,000 for a temporary cooling unit by Friday, or the Hall 3 go-live slips 2 weeks.",
    "test": "In writing exercises, graders look at the first two lines. Put the decision, the deadline and the consequence there.",
    "see": [
      "status-report"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:bottom-line-first"
    ]
  },
  {
    "id": "daci",
    "term": "DACI",
    "full": "Driver, Approver, Contributors, Informed",
    "topic": "stakeholders",
    "match": [
      "DACI"
    ],
    "short": "A decision framework that names a driver who runs the process, one approver who decides, contributors who advise and people to inform.",
    "more": "The driver gathers information and gets a decision made by the agreed date. The approver is one person. Contributors have a voice but not a vote.",
    "ex": "Choosing a backup site vendor: Driver PM, Approver infrastructure director, Contributors security and finance, Informed site ops.",
    "vs": "RACI covers ongoing tasks. DACI is for one decision.",
    "test": "Use it to explain how you broke a stalled decision: name the approver and the date before the meeting.",
    "see": [
      "raci",
      "dri",
      "decision-log"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:daci"
    ]
  },
  {
    "id": "dri",
    "term": "DRI",
    "full": "Directly responsible individual",
    "topic": "stakeholders",
    "match": [
      "DRI",
      "DRIs",
      "directly responsible individual"
    ],
    "short": "The one person who owns a project, task or decision and has the final say after consulting others.",
    "more": "GitLab uses DRIs so there is no doubt about who decides. The DRI consults and collaborates, but collaboration is not consensus; others may disagree and still commit.",
    "ex": "The engineering manager is the DRI for delivery of a feature; the product manager is the DRI for its priority.",
    "vs": "In a RACI the DRI usually sits in the Accountable column.",
    "test": "For GitLab roles, be ready to explain how you work with a DRI you disagree with: give input, then disagree and commit.",
    "see": [
      "raci",
      "daci"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:dri"
    ]
  },
  {
    "id": "escalation",
    "term": "Escalation",
    "topic": "stakeholders",
    "match": [
      "escalation",
      "escalations",
      "escalate the risk"
    ],
    "short": "Bringing a problem to a higher authority when it is outside your control or teams cannot agree.",
    "more": "A good escalation is timely and short: why it matters, the facts, what you tried and what you need. Tell the people involved first so nobody is surprised. Thresholds for escalating should be agreed in advance.",
    "ex": "Two teams disagree on cutover order for two weeks. The PM sends their shared director a one-page note with both options, the impact of each and the decision needed by Friday.",
    "vs": "Escalation as a risk response hands a threat outside the project manager's control to a higher level. Escalating an issue asks for a decision on a problem that is already here.",
    "test": "Interviewers probe whether you escalate too late or too early. Show a threshold and a clear ask.",
    "see": [
      "status-report",
      "dri"
    ],
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:escalation"
    ]
  }
]);
