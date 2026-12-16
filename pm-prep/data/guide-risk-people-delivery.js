// Study guide sections for risk, stakeholders and delivery. Original summaries; every fact traces to a source listed in its section.
(window.GUIDE = window.GUIDE || []).push(
{ id: 'risk', topic: 'risk', title: 'Risk, issues and change control',
  sub: 'How to log, score and respond to risks, when a risk becomes an issue, and how changes and decisions are controlled and recorded.',
  summary: [
    'A risk may happen; an issue has happened or is certain. Keep both, plus assumptions and dependencies, in one RAID log with an owner on every line.',
    'Write each risk as cause, event and consequence, score it with the team\'s probability and impact scale, and give it a trigger and a planned response.',
    'Threat responses are avoid, transfer, mitigate, accept and escalate; opportunity responses are exploit, share, enhance, accept and escalate. Transfer never removes all responsibility.',
    'Changes to a baseline go through a change request and an authorized decision, and every major decision and incident is recorded so the team learns from it without blame.'
  ],
  blocks: [
    { h: 'The RAID log', p: 'A RAID log keeps the four things that most often move a plan in one place. Review it in status meetings, not only at kickoff. The test for each line is timing and certainty: a risk is a future event that may not happen, while an issue is already affecting progress.' },
    { h: 'What goes in each part', table: { head: ['Entry', 'What it is', 'Data center example', 'What you do with it'], rows: [
      ['Risk', 'A possible future event that would affect objectives', 'The fiber carrier may miss its handoff date', 'Score it, assign an owner, set a trigger and a response'],
      ['Assumption', 'A condition the plan relies on that is not yet confirmed', 'The landlord approves roof penetration by May 15', 'Give it an owner who validates it; if it proves false, it becomes a risk or an issue'],
      ['Issue', 'A problem that is already affecting progress', 'Staging network down for 2 days, blocking burn-in', 'Assign an owner, severity and next update; act now'],
      ['Dependency', 'Work that waits on another team, vendor or approval', 'Racks wait on cold-aisle containment', 'Track the date and the other owner; watch it as a source of risk']
    ] } },
    { h: 'The risk register', ul: [
      '**Statement**: the event and its consequence, plus the cause when known. An if-then form keeps them apart. Leave the mitigation out of the statement.',
      '**Owner**: one named person who monitors the risk.',
      '**Trigger**: the sign that the risk is becoming an issue or needs action, for example "CPI below 0.90".',
      '**Probability and impact**: levels from the team policy, and the score.',
      '**Response**: the strategy, the actions, the response owner and the expected result.',
      'The DoD guide lists similar fields: statement, likelihood, consequence, mitigation, owner, schedule link and expected closure date.'
    ] },
    { h: 'Scoring', p: 'One open textbook scale uses probability levels 0.05, 0.10, 0.30, 0.50 and 0.70 and impact levels 0.10 to 0.90. The score is probability times impact: 0.50 x 0.70 = 0.35. Bands such as green up to 0.15, orange 0.16 to 0.40 and red 0.41 and above sort the register. If your scale is ordinal (levels 1 to 5), the DoD guide warns against fractional scores such as 2.4, which suggest more precision than the scale has.' },
    { trap: 'Averaging the ratings of five experts into a 2.4 likelihood looks rigorous but is not. Agree on one level and record the data behind it.' },
    { h: 'Responses to threats', table: { head: ['Response', 'What it does', 'Example'], rows: [
      ['Avoid', 'Removes the source of the risk by taking another path', 'Use the qualified power unit instead of a new discounted model'],
      ['Transfer', 'Shifts ownership or cost to another party', 'Insurance, warranty, fixed-price contract with late penalties'],
      ['Mitigate', 'Keeps the activity and lowers probability or impact', 'Burn-in test a sample of servers at the dock'],
      ['Accept', 'Takes no action now but tracks the risk; may hold a contingency reserve', 'Keep a 2-day buffer for a low-impact signage delay'],
      ['Escalate', 'Hands a threat outside the project manager\'s control to a higher authority', 'A resource conflict with another project goes to the sponsor']
    ] } },
    { p: 'Opportunities mirror these. Exploit makes the opportunity certain, for example by moving crews to earn an early-finish bonus. Share partners with a party that can capture it. Enhance raises its probability or impact without guaranteeing it. Accept does nothing. The DoD guide uses the words pursue now, defer, reevaluate and reject for the same decision.' },
    { trap: 'Treating transfer as "gone". A contract can move most of the financial risk, but schedule and performance risk cannot be fully transferred, so the risk stays in the register and is monitored. Accepting a risk is not ignoring it either: many programs call it a watch item.' },
    { h: 'When a risk becomes an issue', p: 'When the trigger fires, the owner carries out the planned response and the item moves to the issue log. An issue is characterized by its consequence, not its probability. Issues can also appear with no prior risk, and they can create new risks. Plan the contingency in advance, so the switch is a decision you already made.' },
    { h: 'Change control', ol: [
      'Submit a change request: what changes, why now, the requester and the owner.',
      'Assess the impact on scope, schedule, cost, resources and quality.',
      'Decide: approve, reject, defer, or swap scope. A change control board, or the sponsor on smaller projects, makes the call. Board members must be able to commit the teams they represent.',
      'Record the decision: who approved it, when and why.',
      'Update the baseline and the plan, then tell the people affected.'
    ] },
    { p: 'A change that touches an external interface, such as a power feed shared with a tenant, must be coordinated with and approved by every affected stakeholder, not only your own board.' },
    { h: 'Escalation thresholds', p: 'Agree in advance what goes up and when: for example, any risk that would move a milestone by more than a week goes to the steering group within one business day. The UK Orange Book asks for clear processes to bring significant issues to leaders quickly, with agreed triggers, and for escalation based on agreed criteria.' },
    { h: 'Decision log and lessons learned', p: 'A decision record states the decision, who decided and who was consulted, the alternatives and the reasoning, so settled questions are not reopened without new facts. Lessons learned are captured throughout the project and applied at the start of new work, not only written at closeout.' },
    { h: 'Blameless review', ul: [
      'Assume people acted reasonably on what they knew; look for the system and process gaps.',
      'Look for several contributing factors, not one root cause.',
      'Treat "human error" as a prompt to ask why the error was possible.',
      'Turn each finding into a tracked action with an owner and a due date.',
      'Review near misses too, and share lessons across teams.'
    ] }
  ],
  check: [
    { q: 'A vendor confirms a delivery will be 3 weeks late. Is this a risk or an issue, and what do you do?', a: 'It is an issue, because it is certain. Log it with an owner and severity, carry out the planned contingency if one exists, and assess new risks it creates.' },
    { q: 'Your sponsor wants to close a risk after signing a fixed-price contract. What do you say?', a: 'Transfer moves cost but not all of the schedule and performance risk. Keep the risk open and monitored.' },
    { q: 'What are the steps of change control?', a: 'Request, impact assessment, decision by the authorized person or board, record of the decision, and update of the baseline and plan.' }
  ],
  sources: [
    { title: 'DoD Risk, Issue, and Opportunity Management Guide (2023)', url: 'https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf', why: 'Definitions of risk, issue and opportunity; risk statements; ordinal scoring; accept, avoid, transfer, control' },
    { title: 'Project Management (Oguz), 10.3 Identifying Risks', url: 'https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-3-identifying-risks/', why: 'Risk register fields and triggers' },
    { title: 'Project Management (Oguz), 10.4 Risk Assessment', url: 'https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-4-risk-assessment/', why: 'Probability and impact scales and bands' },
    { title: 'Project Management (Oguz), 10.5 Risk Responses', url: 'https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/10-5-developing-and-implementing-risk-responses/', why: 'Threat and opportunity responses, contingency plans' },
    { title: 'Atlassian: How to create a RAID log', url: 'https://www.atlassian.com/agile/project-management/raid-log', why: 'What each RAID entry means' },
    { title: 'Atlassian: Scope creep', url: 'https://www.atlassian.com/work-management/project-management/scope-creep', why: 'A simple change control process' },
    { title: 'NASA Systems Engineering Handbook 6.5 Configuration Management', url: 'https://www.nasa.gov/reference/6-5-configuration-management/', why: 'Change control boards and external interfaces' },
    { title: 'UK Government: The Orange Book', url: 'https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts', why: 'Escalation triggers, treatment options, lessons' },
    { title: 'GitLab Handbook: Making decisions', url: 'https://handbook.gitlab.com/handbook/leadership/making-decisions/', why: 'What a documented decision contains' },
    { title: 'AWS Well-Architected OPS07-BP01 Perform post-incident analysis', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html', why: 'Blameless review practice' }
  ] },

{ id: 'stakeholders', topic: 'stakeholders', title: 'Stakeholders, communication and status reporting',
  sub: 'Who to engage and how, what a good status report contains, and how to get decisions made without formal authority.',
  summary: [
    'Map stakeholders by power and interest, then set the level, cadence and channel of communication for each group.',
    'A status report leads with the status and the bottom line, then what changed, risks and asks, and next milestones with owners and dates.',
    'Each task has one accountable person and each decision has one decider; name them before the meeting.',
    'Escalate early and cleanly when teams cannot agree: why it matters, facts, what you tried, what you need, and no surprises.'
  ],
  blocks: [
    { h: 'Stakeholder analysis', p: 'A power/interest grid places each stakeholder by how much authority they have over the project and how much they care about its outcome. The quadrant sets the engagement strategy. Review it as people and priorities change.' },
    { table: { head: ['Quadrant', 'Strategy', 'Example'], rows: [
      ['High power, high interest', 'Manage closely', 'Sponsor, program director'],
      ['High power, low interest', 'Keep satisfied', 'Regulator or inspector who signs off'],
      ['Low power, high interest', 'Keep informed', 'End users, site operations staff'],
      ['Low power, low interest', 'Monitor without excess communication', 'General public, distant teams']
    ] } },
    { h: 'Communication plan', p: 'For each person or team, write down what they need, how often and through which channel. Contributors need frequent, work-item detail and the in-the-weeds decisions. Beneficiaries such as leaders, partner teams and sponsors need less frequent, high-level updates: what the project is, goals and milestones, current status, and recent decisions that affect them.' },
    { h: 'Status report structure', ol: [
      '**Status and bottom line**: on track, at risk or off track, and the one sentence a reader must know.',
      '**What changed** since the last report.',
      '**Risks, blockers and asks**: what you need from readers and by when.',
      '**Next milestones** with owners and dates.'
    ] },
    { h: 'Sample weekly status', code: 'Hall 3 expansion: weekly status, May 12\nStatus: AT RISK (was ON TRACK)\nBottom line: go-live slips from June 2 to June 16 unless\n  we approve $40,000 for temporary cooling by Fri May 16.\n\nWhat changed\n- Chiller vendor moved delivery from May 20 to June 10.\n- Power energized and tested on May 9 (milestone met).\n\nRisks and asks\n- ASK (VP Infra): approve temporary cooling, $40,000, by May 16.\n- RISK: fire sign-off depends on chiller test; owner: site lead.\n\nNext milestones\n- May 19  Temporary cooling installed (owner: facilities)\n- May 23  Fire marshal inspection (owner: site lead)\n- June 2  Customer go-live (owner: PM)\n\nColor rule: GREEN = all milestones on plan. AT RISK = a milestone\nslips without a decision or help. OFF TRACK = a milestone will slip\neven with help.' },
    { tip: 'Write the color rule into the report template. When every PM uses the same rule, leaders can compare projects and trust a green.' },
    { h: 'Writing for executives', p: 'Federal plain language guidance says to start with your purpose and the bottom line, put the most important information first, and move background toward the end. For a decision request, the first sentence carries the ask, the amount, the deadline and the consequence of no decision.' },
    { trap: 'Keeping a project green "because the team is still trying". Significant problems should reach decision makers quickly through agreed triggers, while there is still time to act. A late red costs more trust than an early at risk.' },
    { h: 'RACI and decision roles', ul: [
      'RACI: Responsible does the work, Accountable has the final say, Consulted gives input before, Informed hears after.',
      'Exactly one A per task. Two A entries on a row is a defect: pick one and move the other to R or C.',
      'Limit R and C. Too many Rs blur ownership; too many Cs bring conflicting opinions.',
      'DACI names a Driver who runs the decision, one Approver who decides, Contributors who advise, and people to Inform.',
      'At GitLab, a DRI (directly responsible individual) owns a decision after consulting others; collaboration is not consensus.'
    ] },
    { h: 'Running a meeting that decides', ol: [
      'Before: name the decision, the one approver, the contributors and the due date.',
      'Share an agenda with the options and the data, so people prepare in writing.',
      'In the meeting: confirm the options, hear contributors, and have the approver decide or set a date to decide.',
      'After: write the decision, the owners and the dates in the notes and the decision log.'
    ] },
    { h: 'Influence without authority and team conflict', p: 'Program managers rarely manage the teams they depend on. Build the case in the other team\'s terms, with data. If two teams still disagree and a serious trade-off is needed, escalate to the leader they share. GitLab\'s handbook says a good escalation answers four questions: why it matters to the person you escalate to, the relevant details, what you tried, and what you need. Tell the people involved first, so nobody is surprised. After a decision, people may disagree but still commit.' },
    { h: 'Saying no or negotiating scope', p: 'Do not say yes or no to a new request on the spot. Log it, estimate the schedule and cost impact, and offer trade-offs: add it and move the date, swap it for other scope, or defer it. No change should be approved without a trade-off, and the decision is recorded.' },
    { trap: 'Agreeing to a request in a hallway or chat and planning to "file the paperwork later". Informal changes are a main source of scope creep.' }
  ],
  check: [
    { q: 'A regulator must sign off but rarely engages. Where on the grid, and what strategy?', a: 'High power, low interest: keep satisfied, with targeted contact before the decisions they control.' },
    { q: 'Name the four parts of a status report in order.', a: 'Status and bottom line, what changed, risks and asks, and next milestones with owners and dates.' },
    { q: 'A RACI row shows two people as A. What do you do?', a: 'Agree on one accountable person and move the other to responsible or consulted, so there is one final say.' }
  ],
  sources: [
    { title: 'Project Management (Oguz), 5.2 Stakeholder Analysis', url: 'https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/5-2-stakeholder-analysis/', why: 'Power/interest grid quadrants and strategies' },
    { title: 'Google Project Management: Project Initiation (Coursera syllabus)', url: 'https://www.coursera.org/learn/project-initiation-google', why: 'Shows that stakeholder analysis, the power grid and RACI are core skills' },
    { title: 'Atlassian Team Playbook: Stakeholder communications plan', url: 'https://www.atlassian.com/team-playbook/plays/stakeholder-communications-plan', why: 'Contributors versus beneficiaries, cadence and channels' },
    { title: 'Atlassian: Project status report', url: 'https://www.atlassian.com/agile/project-management/status-report', why: 'Elements of a status report' },
    { title: 'Digital.gov: Organize the information', url: 'https://digital.gov/guides/plain-language/principles/organize', why: 'Purpose and bottom line first' },
    { title: 'UK Government: The Orange Book', url: 'https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts', why: 'Agreed triggers for raising significant issues' },
    { title: 'Atlassian: RACI chart', url: 'https://www.atlassian.com/work-management/project-management/raci-chart', why: 'One accountable person per task' },
    { title: 'Atlassian Team Playbook: DACI', url: 'https://www.atlassian.com/team-playbook/plays/daci', why: 'Decision roles with one approver' },
    { title: 'GitLab Handbook: Directly Responsible Individuals', url: 'https://handbook.gitlab.com/handbook/people-group/directly-responsible-individuals/', why: 'DRI and its link to RACI' },
    { title: 'GitLab Handbook: Leadership', url: 'https://handbook.gitlab.com/handbook/leadership/', why: 'Effective escalations' },
    { title: 'GitLab Handbook: Communication', url: 'https://handbook.gitlab.com/handbook/communication/', why: 'Agendas, written notes and a single source of truth' },
    { title: 'Atlassian: Scope creep', url: 'https://www.atlassian.com/work-management/project-management/scope-creep', why: 'Trade-off options for change requests' }
  ] },

{ id: 'delivery', topic: 'delivery', title: 'Agile, Scrum and hybrid delivery',
  sub: 'Choosing predictive, adaptive or hybrid delivery, how Scrum and Kanban work, what the metrics mean, and how gates fit around Sprints.',
  summary: [
    'Choose predictive when requirements are fixed and uncertainty is low, adaptive when scope is unclear, and hybrid when parts of a program differ.',
    'Scrum has three accountabilities, five events with timeboxes, and three artifacts, each with a commitment: Product Goal, Sprint Goal and Definition of Done.',
    'Kanban limits work in progress and tracks flow: WIP, throughput, work item age and cycle time. Lead time adds the wait before work starts.',
    'Velocity is a planning tool for one team, never a way to compare teams. Gates in a hybrid program check evidence against agreed criteria.'
  ],
  blocks: [
    { h: 'Predictive, adaptive or hybrid', table: { head: ['Approach', 'Fits when', 'Example'], rows: [
      ['Predictive (waterfall)', 'Requirements are well understood and fixed early, expectations are stable, technology is known, uncertainty is low', 'Fourth copy of a proven electrical fit-out'],
      ['Adaptive (agile)', 'Scope cannot be defined up front and uncertainty is high; frequent stakeholder feedback is possible', 'Internal ML platform for users who cannot yet state needs'],
      ['Hybrid', 'Parts of the program differ: fixed physical work plus uncertain software', 'Data hall construction with Sprint-based provisioning tools']
    ] } },
    { h: 'Scrum accountabilities', ul: [
      '**Product Owner**: one person, not a committee. Accountable for Product Backlog management, including ordering it. Others change the backlog by convincing the Product Owner. Only the Product Owner can cancel a Sprint.',
      '**Scrum Master**: accountable for the Scrum Team\'s effectiveness.',
      '**Developers**: create the Sprint plan, the Sprint Backlog.',
      'A Scrum Team is typically 10 or fewer people.'
    ] },
    { h: 'Scrum events and timeboxes', table: { head: ['Event', 'Purpose', 'Timebox (for a one-month Sprint)'], rows: [
      ['Sprint', 'Container for all other events; produces a usable Increment', 'One month or less, fixed length'],
      ['Sprint Planning', 'Sets the Sprint Goal, selects items, plans the work', '8 hours maximum'],
      ['Daily Scrum', 'Developers inspect progress toward the Sprint Goal and adapt the plan', '15 minutes, every working day'],
      ['Sprint Review', 'Team and stakeholders inspect the Increment and decide next steps', '4 hours maximum'],
      ['Sprint Retrospective', 'Team inspects how it worked and plans improvements', '3 hours maximum']
    ] } },
    { p: 'For shorter Sprints, Planning, Review and Retrospective are usually shorter. A two-week Sprint with a 10-hour planning session is a warning sign.' },
    { h: 'Artifacts and commitments', table: { head: ['Artifact', 'Commitment', 'What the commitment does'], rows: [
      ['Product Backlog', 'Product Goal', 'The long-term objective the backlog serves'],
      ['Sprint Backlog', 'Sprint Goal', 'The single objective for the Sprint; scope flexes around it'],
      ['Increment', 'Definition of Done', 'The quality standard work must meet to count']
    ] } },
    { p: 'During a Sprint no changes are made that would endanger the Sprint Goal, but scope may be renegotiated with the Product Owner as the team learns. Work that does not meet the Definition of Done cannot be released or presented at the Sprint Review and returns to the Product Backlog.' },
    { trap: 'Showing a "90% done" item at the Sprint Review. An item either meets the Definition of Done or it is not part of the Increment. Also note: the Scrum Guide says the Sprint Review should never be considered a gate to releasing value.' },
    { h: 'Kanban basics', ul: [
      'The Kanban Guide names three practices: define and visualize the workflow, actively manage items in it, and improve it.',
      'Control WIP so the team starts new work only when there is capacity. A WIP limit is the maximum number of items in a status.',
      'When a column is at its limit, free people help finish existing work, for example with code reviews or pairing.',
      'The four flow measures: WIP (started, not finished), throughput (finished per unit of time), work item age (time since start for unfinished items) and cycle time (start to finish).',
      'Lead time, used in Atlassian guidance, runs from when an item is added to the board until it is complete, so it includes the wait before work starts.'
    ] },
    { h: 'Worked example: lead time and cycle time', code: 'Ticket NET-214\nAdded to board:   March 1\nWork started:     March 10\nDone:             March 14\n\nLead time  = March 14 - March 1  = 13 days\nCycle time = March 14 - March 10 =  4 days' },
    { h: 'Velocity and forecasting', p: 'Velocity is the work a team completes per Sprint, averaged over several Sprints. With 200 points left and an average of 50 points per Sprint, forecast about 4 more Sprints. Velocity is team-specific: it does not measure quality or business value, and a lower velocity does not mean a team is less successful.' },
    { trap: 'Ranking teams by velocity. Each team sizes points its own way, so 62 versus 31 points compares two different units.' },
    { h: 'A release plan across several teams', ul: [
      'Teams on one product share one Product Goal, one Product Backlog and one Product Owner.',
      'They define and follow one Definition of Done, so the integrated Increment is usable.',
      'A Scrum of Scrums, where a representative from each team meets regularly, handles dependencies, risks and integration.',
      'The program plan shows target releases by Sprint, the cross-team dependencies, and the milestones that need evidence from several teams.'
    ] },
    { h: 'Milestone gates in a hybrid program', p: 'Physical work such as construction keeps a predictive schedule with milestone reviews. NASA guidance sets a purpose and entry and success criteria for each review in advance, and tracks the review\'s action items to closure. Software teams keep their Sprint cadence; their Increments and test results become evidence for the gate. The gate decision rests on the criteria, not on velocity or percent complete.' },
    { tip: 'In interviews, describe one gate you ran: the criteria, the evidence you checked, one item that failed, and how it was closed.' }
  ],
  check: [
    { q: 'What are the three Scrum commitments and their artifacts?', a: 'Product Goal for the Product Backlog, Sprint Goal for the Sprint Backlog, and Definition of Done for the Increment.' },
    { q: 'A ticket is added March 1, started March 10 and done March 14. What are lead time and cycle time?', a: 'Lead time 13 days, cycle time 4 days.' },
    { q: 'A director wants to compare two teams by velocity. What do you say?', a: 'Velocity is team-specific and does not measure value or quality, so it cannot compare teams. Use each team\'s own trend to plan.' }
  ],
  sources: [
    { title: 'The 2020 Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', why: 'Accountabilities, events, timeboxes, artifacts and commitments' },
    { title: 'The Kanban Guide', url: 'https://kanbanguides.org/english/', why: 'Kanban practices and the four flow measures' },
    { title: 'Atlassian: Kanban metrics', url: 'https://www.atlassian.com/agile/project-management/kanban-metrics', why: 'Lead time versus cycle time' },
    { title: 'Atlassian: WIP limits', url: 'https://www.atlassian.com/agile/kanban/wip-limits', why: 'What WIP limits do and what to do when a column is full' },
    { title: 'Atlassian: Sprint velocity', url: 'https://www.atlassian.com/agile/project-management/velocity-scrum', why: 'Velocity forecasting and why it does not compare teams' },
    { title: 'Atlassian: Scrum of Scrums', url: 'https://www.atlassian.com/agile/scrum/scrum-of-scrums', why: 'Coordinating several Scrum Teams' },
    { title: 'Project Management (Oguz), 12.1 Introduction to Agile', url: 'https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/12-1-introduction-to-agile/', why: 'When predictive, adaptive or hybrid fits' },
    { title: 'NASA Systems Engineering Handbook 6.7 Technical Assessment', url: 'https://www.nasa.gov/reference/6-7-technical-assessment/', why: 'Entry and success criteria for milestone reviews' }
  ] }
);
