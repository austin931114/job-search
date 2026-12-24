// Quiz questions, primary topic Stakeholders, communication and status reporting. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "stake-01",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "You run a data center expansion. The local fire marshal must sign off before the hall can be energized, but shows little interest in the project between inspections. Where does the marshal sit on a power/interest grid, and what is the strategy?",
    "o": [
      "High power, low interest: keep satisfied, with targeted contact before the decisions they control.",
      "High power, high interest: manage closely, with weekly meetings.",
      "Low power, high interest: keep informed with regular updates.",
      "Low power, low interest: monitor with minimum effort."
    ],
    "a": [
      0
    ],
    "e": "Stakeholders with high power and low interest need to be kept satisfied, because an unsatisfied stakeholder with power can use it against the project. Regulators and inspection agencies are a typical example.",
    "w": [
      "",
      "The marshal has power but little interest. Weekly meetings would cost them time they do not want to spend.",
      "The marshal can stop energization, which is high power, not low.",
      "Treating a sign-off authority as low power invites a late surprise at inspection."
    ],
    "s": "https://pressbooks.ulib.csuohio.edu/project-management-navigating-the-complexity/chapter/5-2-stakeholder-analysis/",
    "from": [
      "pm-prep:stake-01"
    ]
  },
  {
    "id": "stake-02",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your executive sponsor says your updates are \"too much to read\". You send her the same daily list of ticket moves and blockers that the core engineers get. What should you change in the communication plan?",
    "o": [
      "Keep the daily list, but add a one-line summary at the top for her.",
      "Send the same ticket list weekly instead of daily so she has less to skim.",
      "Stop the written updates and invite her to the daily standup instead.",
      "Send her a less frequent, high-level update: status, milestones, and recent decisions or changes that affect her."
    ],
    "a": [
      3
    ],
    "e": "Different stakeholders need different information at different cadences. Contributors need frequent, work-item detail. Beneficiaries such as sponsors need less frequent, high-level updates: status, goals and milestones, and recent decisions that affect them.",
    "w": [
      "A summary line on a daily ticket feed still sends her the wrong level of detail at the wrong cadence.",
      "Batching the same ticket detail makes it longer, not more useful. The content should change, not only the cadence.",
      "A standup is a working session for contributors, and it costs her more time, not less.",
      ""
    ],
    "s": "https://www.atlassian.com/team-playbook/plays/stakeholder-communications-plan",
    "from": [
      "pm-prep:stake-02"
    ]
  },
  {
    "id": "stake-03",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "A director reads the status report in the exhibit and still cannot tell whether she needs to act. What is the most important fix?",
    "x": "Weekly status: Site B network refresh\nStatus: GREEN\nThis week:\n- Racked 14 of 20 switches\n- Held vendor sync on Tuesday\n- Updated the runbook\n- Closed 23 tickets",
    "o": [
      "Add a chart of tickets closed per day.",
      "Change the status to yellow so the director reads it more carefully.",
      "Add the risks and blockers, any decision or help needed from readers, and the next milestones with owners and dates.",
      "List every task each engineer worked on this week."
    ],
    "a": [
      2
    ],
    "e": "A useful status report opens with a short summary, then states the blockers and challenges and the next steps and milestones with owners and due dates. An activity list alone does not tell readers what is at risk or what they must do.",
    "w": [
      "More activity data still does not say what is at risk or what is needed.",
      "The status should follow the facts, not the reaction you want. A color changed without a reason makes every later color less trusted.",
      "",
      "Task-level detail suits contributors, not a director, and buries the ask further."
    ],
    "s": "https://www.atlassian.com/agile/project-management/status-report",
    "from": [
      "pm-prep:stake-03"
    ]
  },
  {
    "id": "stake-04",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "You need a VP to approve $40,000 for a temporary cooling unit by Friday, or the Hall 3 go-live slips 2 weeks. Which opening sentence for your email follows federal plain language guidance?",
    "o": [
      "\"Over the past month the team has tracked a range of thermal readings in Hall 3.\"",
      "\"Please approve $40,000 for a temporary cooling unit by Friday, or the Hall 3 go-live slips 2 weeks.\"",
      "\"As you may know, cooling capacity has come up in several recent meetings.\"",
      "\"I wanted to share some background on our Hall 3 thermal work before next steps.\""
    ],
    "a": [
      1
    ],
    "e": "Start with your purpose and the bottom line, and put the most important information first. Background goes toward the end, so a busy reader can act after one sentence.",
    "w": [
      "This opens with background. The VP must read on to learn that a decision is needed.",
      "",
      "This opens with context the reader may not need and hides the ask and the deadline.",
      "This promises background first, which is the reverse of the guidance."
    ],
    "s": "https://digital.gov/guides/plain-language/principles/organize",
    "from": [
      "pm-prep:stake-04"
    ]
  },
  {
    "id": "stake-05",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your program status is green. Today you learn the cutover will miss its date unless a director approves weekend work by Wednesday. Last month another PM kept a similar project green \"because the team was still trying\". What should you do?",
    "o": [
      "Keep green until the date is actually missed, so you do not alarm leadership early.",
      "Mark it yellow, but leave the approval out of the report and ask the director in a private chat.",
      "Change the status now, lead the report with the decision needed and its deadline, and propose written color rules for the program.",
      "Report green with a footnote about weekend work, since the team can still recover."
    ],
    "a": [
      2
    ],
    "e": "Significant problems should reach decision makers quickly, through triggers agreed in advance, so they can act while options remain. A written rule for each color, for example \"red means a milestone will be missed without a decision\", keeps reports consistent across PMs.",
    "w": [
      "Waiting for the miss removes the time the director needs to approve the fix.",
      "A private chat leaves the written record wrong and other readers unaware of the risk.",
      "",
      "A footnote buries the one fact that needs action, and the color no longer matches the situation."
    ],
    "s": "https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts",
    "from": [
      "pm-prep:stake-05"
    ]
  },
  {
    "id": "stake-06",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "You review the RACI row in the exhibit before a cutover. What is the defect, and how do you fix it?",
    "x": "Task: Approve cutover runbook\nNetwork lead      A\nFacilities lead   A\nPM                R\nSecurity          C\nSite ops          I",
    "o": [
      "Two people are accountable. Agree on one accountable person and make the other consulted or responsible.",
      "Security should be R, because they review the runbook.",
      "The PM cannot be R. Move the PM to A.",
      "Site ops should be C so they can comment before cutover."
    ],
    "a": [
      0
    ],
    "e": "Each task should have exactly one accountable person, so there is no doubt about who has the final say. Two A entries invite conflicting decisions and delays.",
    "w": [
      "",
      "Reviewing and advising is the consulted role. Making security responsible does not fix the double accountability.",
      "A PM can be responsible for doing the work. Moving the PM to A would make three accountable people.",
      "Site ops may want input, but that is a minor choice. The real defect is the two A entries."
    ],
    "s": "https://www.atlassian.com/work-management/project-management/raci-chart",
    "from": [
      "pm-prep:stake-06",
      "pm-prep:plan-12"
    ]
  },
  {
    "id": "stake-07",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your 45-minute meeting on choosing a backup site vendor ended with \"let's sync again next week\". Six people attended and nobody knew who would decide. What would most likely have produced a decision?",
    "o": [
      "Invite more senior people so the room carries more authority.",
      "Hold a vote at the end and go with the majority.",
      "Run the meeting as an open brainstorm so every option gets heard.",
      "Before the meeting, name the decision, the one approver, the contributors and the due date; share the options in the agenda; record the decision and owners in the notes."
    ],
    "a": [
      3
    ],
    "e": "Decisions stall when nobody owns them. Name one approver who makes the call, contributors who advise, and a date for the decision, so the meeting has a clear purpose and an owner.",
    "w": [
      "Senior attendees without a named decider usually add opinions, not a decision.",
      "A vote spreads the decision across the room. One named approver owns the outcome.",
      "An open brainstorm gathers ideas but does not set who decides or by when.",
      ""
    ],
    "s": "https://www.atlassian.com/team-playbook/plays/daci",
    "from": [
      "pm-prep:stake-07"
    ]
  },
  {
    "id": "stake-08",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "The network team and the facilities team disagree on whether the cutover happens before or after a cooling upgrade. You have met with both leads twice and they still disagree. The launch date is at risk. What is the best next step?",
    "o": [
      "Pick the date yourself and announce it, since you own the schedule.",
      "Send the escalation directly to the VP without telling the two leads, to avoid more debate.",
      "Escalate to the leader both teams report to with a short note: why it matters, the facts, what you tried, and what you need. Tell both leads first.",
      "Wait another week for the teams to settle it, since escalating can look like failure."
    ],
    "a": [
      2
    ],
    "e": "Escalation is useful when teams disagree or a serious trade-off is needed, because it brings in a decision maker and speeds up the decision. A good escalation says why it matters, the details, what you tried and what you need, and it does not surprise the people involved.",
    "w": [
      "You own the plan, but this trade-off is between two teams' priorities that you do not control. Imposing a date tends to restart the conflict.",
      "Going around the leads surprises them. Relevant people should know an escalation is happening.",
      "",
      "Delay eats the time needed to recover. A timely escalation speeds up decisions and is a normal part of the job."
    ],
    "s": "https://handbook.gitlab.com/handbook/leadership/",
    "from": [
      "pm-prep:stake-08"
    ]
  },
  {
    "id": "stake-09",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "Three weeks before launch, a VP asks you to add a fourth site to the rollout \"without moving the date\". The team has no spare capacity. What is the best response?",
    "o": [
      "Agree, then ask the team to work weekends to absorb it.",
      "Refuse, since the scope was approved at kickoff.",
      "Agree informally now and file the change request after launch.",
      "Log a change request, show the schedule and cost impact, and offer options: add the site and move the date, swap it for another site, or defer it."
    ],
    "a": [
      3
    ],
    "e": "Scope is controlled by making each change visible, assessed and decided with an explicit trade-off, not by saying no to everything. A request can be approved, rejected, deferred, or swapped for other scope, and the decision is recorded.",
    "w": [
      "Silent overtime hides the trade-off from the person who asked for the change.",
      "A flat refusal ignores what may be a valid need. Change control exists to evaluate requests, not to block them.",
      "Informal changes are a main cause of scope creep. The impact should be agreed before the work starts.",
      ""
    ],
    "s": "https://www.atlassian.com/work-management/project-management/scope-creep",
    "from": [
      "pm-prep:stake-09"
    ]
  },
  {
    "id": "stake-10",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "q": "Two months after the team chose a single-vendor design, a new director asks to reopen the decision. Nobody remembers why the alternatives were rejected. Which record would have settled this fastest?",
    "o": [
      "The meeting recording, since it captures the full discussion.",
      "A decision entry stating what was decided, who decided and who was consulted, the alternatives considered, and the reasoning.",
      "The chat thread where the team agreed on the vendor.",
      "The project charter, since it lists the scope."
    ],
    "a": [
      1
    ],
    "e": "A documented decision records the setting, the people involved (the decider and who was consulted), the alternatives, the option chosen and the reasoning. It lets the team answer \"why\" without repeating the debate.",
    "w": [
      "A recording holds the discussion, but nobody can scan it quickly for the choice and its reasons.",
      "",
      "A chat thread is hard to find later and rarely lists the alternatives and the reasoning.",
      "A charter sets scope at the start. It does not record later design decisions or why options were rejected."
    ],
    "s": "https://handbook.gitlab.com/handbook/leadership/making-decisions/",
    "from": [
      "pm-prep:stake-10"
    ]
  },
  {
    "id": "stake-11",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A teammate you do not manage has missed two dates on your program. What is your first step?",
    "o": [
      "Report it to their manager today",
      "Talk to them alone: the facts, the effect on the plan, and what is in the way",
      "Quietly move their tasks to someone else",
      "Raise it in the team meeting, so that everyone sees the dates matter and the team can push them to catch up"
    ],
    "a": [
      1
    ],
    "e": "Start with a private talk about facts and their effect, and ask what is blocking them. Agree one small step with a date. Bring in their manager only if that is missed and the plan is at risk, and tell the person first.",
    "w": [
      "Going to the manager first skips the chance to fix it and costs trust.",
      "",
      "Moving work silently hides the problem and leaves its cause in place.",
      "Calling someone out in public hurts trust and morale; the talk belongs in private."
    ],
    "s": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf?rev=af7ae1c6006f43009fee4f613a350f9b",
    "from": [
      "pm-applied-2026-12-23:stake-11"
    ]
  },
  {
    "id": "stake-12",
    "t": "stakeholders",
    "topics": [
      "stakeholders",
      "delivery"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "The business wants a new feature, but engineering keeps losing hours to the same repeat bugs. What is the best first move?",
    "o": [
      "Build the feature first, because the business asked",
      "Put numbers on both and let the product owner decide on a split of capacity",
      "Stop all feature work until every bug is fixed",
      "Let engineering decide alone, since bugs are a technical matter, and tell the business afterward"
    ],
    "a": [
      1
    ],
    "e": "Show what the bugs cost each week and what the feature is worth, propose a share of capacity for fixing causes, and let the person who owns the priorities decide. In Scrum that is the Product Owner, who orders the Product Backlog.",
    "w": [
      "That ignores a cost the team pays every week.",
      "",
      "An all-or-nothing rule blocks value the business needs.",
      "Priorities belong to the product owner, and leaving the business out loses its trust."
    ],
    "s": "https://scrumguides.org/scrum-guide.html",
    "from": [
      "pm-applied-2026-12-23:stake-12"
    ]
  },
  {
    "id": "stake-13",
    "t": "stakeholders",
    "topics": [
      "stakeholders"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A design decision is made in a meeting at 9 a.m. Eastern, after the working day in Singapore has ended. What does GitLab's handbook suggest?",
    "o": [
      "Treat the decision as final, since enough people were there",
      "Record the meeting, write the decision down, and leave it open 24 to 48 hours for their input",
      "Hold all meetings at 9 a.m. Eastern so the time is predictable",
      "Repeat the meeting live at night for Singapore, so that both teams hear everything from the speakers and nothing is lost"
    ],
    "a": [
      1
    ],
    "e": "GitLab's all-remote meetings page says to consider recording meetings that span time zones and, when a meeting is outside some participants' hours, to consider leaving decisions open for 24 to 48 hours. Rotating meeting times and writing decisions down keep one location from always missing out.",
    "w": [
      "People who could not attend lose their say, and the decision may miss what they know.",
      "",
      "A fixed time puts the cost on the same team every time.",
      "A second live meeting doubles the time; a recording and a written decision do the same job."
    ],
    "s": "https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/",
    "from": [
      "pm-applied-2026-12-23:stake-13"
    ]
  }
]);
