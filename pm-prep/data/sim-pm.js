// Program manager scenarios. Original items written for practice. They are not any employer's interview or assessment content.
// Types: judge (pick most and least effective), mc (one best answer), rank (put in order), write (a written answer).
(window.SIM = window.SIM || []).push(

/* ---------- judge ---------- */
{ id: 'pm-j01', type: 'judge', title: 'A vendor will miss a critical-path date',
  scenario: 'You run the fit-out of a colocation cage. The electrical contractor tells you on Tuesday that the busway for your cage will arrive 3 weeks late. The busway install is on the critical path, and the cage hand-over date was promised to the network team, who have booked their own install crew for that week.',
  options: [
    { t: 'Confirm the new date in writing, check what work can move ahead of the busway, tell the network team today with the new date and the options, and log the change in the risk and issue log.', why: 'Best. It turns a rumor into a fact, looks for schedule recovery before declaring the slip, and warns the downstream team early, while they can still rebook their crew.' },
    { t: 'Say nothing until the contractor confirms the date twice, so you do not alarm the network team with a date that may still change.', why: 'Worst. The network team loses the days they need to rebook. Bad news that arrives late costs more than bad news that is later revised.' },
    { t: 'Ask the contractor to pay for expediting and wait for their answer before you plan anything else.', why: 'Asking about expediting is reasonable, but waiting on it alone delays the rest of the response and the warning to the network team.' },
    { t: 'Move the hand-over date in the plan by 3 weeks and send the new plan to everyone without comment.', why: 'Honest, but it skips recovery options and gives no explanation, owner or decision request. People learn of the slip from a file, not from you.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j02', type: 'judge', title: 'Two teams want the same engineers',
  scenario: 'Two projects in your program each need the same two network engineers in March. Project A has a contract date with a customer. Project B is an internal tooling upgrade that its sponsor calls "urgent". Both leads ask you to decide by Friday.',
  options: [
    { t: 'Lay out the impact of each choice in dates and cost, recommend giving March to Project A because of the contract date, and take the decision to the person who owns both priorities if the sponsors disagree.', why: 'Best. It makes the trade-off visible, gives a recommendation with a reason, and uses the escalation path when the conflict is above your authority.' },
    { t: 'Split each engineer 50/50 between the projects so neither team feels it lost.', why: 'Worst. Splitting people across two urgent efforts adds switching cost and can make both projects miss. It avoids the decision instead of making it.' },
    { t: 'Ask the engineers which project they prefer and go with that.', why: 'Their input on effort is useful, but priority between a contract and an internal project is a business decision, not a preference.' },
    { t: 'Give March to Project B because its sponsor is more senior.', why: 'Seniority is not a priority rule. The contract date has a concrete cost if missed, and the choice is not explained.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j03', type: 'judge', title: 'The status is red and the review is tomorrow',
  scenario: 'Your weekly status to directors is due tomorrow. A dependency on another team slipped 2 weeks this morning, which moves your launch milestone by about 10 days. Last week the program was green. Your manager suggests showing it as yellow "to avoid a fire drill".',
  options: [
    { t: 'Show it as red under the program\'s color rule, state the cause, the new date, the recovery options you are working, and the one decision you need from the directors.', why: 'Best. Status colors only work if they follow a stated rule. A clear ask turns the red into a decision, not a panic.' },
    { t: 'Show it as green this week and fix the color next week once you know more.', why: 'Worst. It hides a known slip from the people who could help. When it surfaces, trust in every later report drops.' },
    { t: 'Show it as yellow as your manager suggests, and explain the slip in the text.', why: 'Better than hiding it, but the color then disagrees with the facts, and readers who only scan colors miss it. Talk to your manager about the rule instead.' },
    { t: 'Skip this week\'s report and call a meeting instead.', why: 'A meeting may help, but dropping the regular report breaks the cadence readers rely on and still needs the same facts.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j04', type: 'judge', title: 'A request arrives in the middle of a sprint',
  scenario: 'A sales leader messages a developer on your program directly and asks for a small report change "by Thursday" for a customer demo. The team is halfway through a two-week sprint with a sprint goal that does not include this.',
  options: [
    { t: 'Thank the sales leader, ask the product owner to weigh the request against the sprint goal, and give the sales leader a date once the product owner decides.', why: 'Best. The product owner orders the backlog. The request gets a fast, real answer without quietly breaking the sprint goal.' },
    { t: 'Tell the developer to do it tonight so the team does not have to discuss it.', why: 'Worst. Hidden work erodes the sprint goal, the developer carries the cost, and the next "small" request will come the same way.' },
    { t: 'Tell the sales leader that nothing can change until the next sprint, with no further discussion.', why: 'It protects the sprint but ignores a possibly valuable request. The product owner may decide it is worth the trade.' },
    { t: 'Add it to the backlog and do not reply to the sales leader.', why: 'The request is recorded, but the person who asked gets no answer and will likely go around the process again.' }
  ], best: 0, worst: 1, src: 'https://scrumguides.org/scrum-guide.html' },

{ id: 'pm-j05', type: 'judge', title: 'You find your own mistake in a plan',
  scenario: 'Two days after you sent a capacity plan to three teams, you notice that you used kVA instead of kW for one hall. The usable power you reported for that hall is about 10% too high. No one has acted on it yet.',
  options: [
    { t: 'Send a correction today to the same people: what was wrong, the corrected number, which decisions it affects, and how you will check unit conversions from now on.', why: 'Best. Owning the error quickly, with the impact and a prevention step, keeps the plan trusted.' },
    { t: 'Quietly replace the file in the shared folder and hope no one used the old number.', why: 'Worst. People who saved or quoted the old number will make decisions on it, and a silent change damages trust when found.' },
    { t: 'Wait until the next planning cycle and correct it then, since no one has acted yet.', why: 'Someone may act before then. A known error in a planning document should be fixed while it is cheap.' },
    { t: 'Tell only your manager and let them decide whether to tell the teams.', why: 'Telling your manager is fine, but the teams who received the plan need the correction, and it is your document to fix.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j06', type: 'judge', title: 'An engineer disagrees in a planning meeting',
  scenario: 'In a planning meeting a senior engineer says your estimate of 6 weeks for a migration is "fantasy" and that it will take at least 12. The discussion is getting heated, and 8 people are waiting.',
  options: [
    { t: 'Ask the engineer for the two or three items that drive the 12-week view, note them, agree a 30-minute follow-up to re-estimate those items together, and move the meeting on.', why: 'Best. It treats the disagreement as information, makes the gap specific, and protects everyone else\'s time.' },
    { t: 'Say the 6-week date is already committed and ask the team to find a way.', why: 'Worst. It ignores an expert warning and creates a plan that people do not believe, which is how slips start.' },
    { t: 'Change the plan to 12 weeks on the spot to end the argument.', why: 'It ends the conflict but replaces one unexamined number with another. Find out which items differ first.' },
    { t: 'Ask the rest of the room to vote on 6 or 12 weeks.', why: 'Estimates are not settled by majority. The people with the details need to compare their assumptions.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j07', type: 'judge', title: 'A partner wants an exception',
  scenario: 'You manage a partner program. A large partner asks to skip the required technical certification for its new staff so it can launch a joint offer 4 weeks sooner. The certification exists because uncertified partners caused support escalations last year.',
  options: [
    { t: 'Explain why the certification exists, offer a faster path such as a dedicated certification session next week, and bring the exception request to the program owner with the risk stated if the partner still wants it.', why: 'Best. It keeps the standard, solves the partner\'s real problem (time), and routes a true exception to the person who owns that risk.' },
    { t: 'Grant the exception yourself because the partner is large and the offer brings revenue.', why: 'Worst. It removes a control that exists for a known reason, on your own authority, and sets a precedent for every other partner.' },
    { t: 'Refuse and point the partner to the certification page.', why: 'It protects the standard but does nothing for the partner\'s timeline or the relationship.' },
    { t: 'Ask the partner to put the request in writing and wait for the quarterly review.', why: 'Writing it down is good, but waiting a quarter on a 4-week timing question loses the opportunity without a decision.' }
  ], best: 0, worst: 1 },

{ id: 'pm-j08', type: 'judge', title: 'A safety concern on a site walk',
  scenario: 'During a walk of a data hall under construction you see a contractor working inside an open electrical panel without the lockout tag that the site procedure requires. You are the program manager, not a safety officer. The contractor says the work will take 5 minutes.',
  options: [
    { t: 'Ask the contractor to stop, and call the site safety lead or the contractor\'s supervisor right away to handle it under the site procedure.', why: 'Best. Anyone may stop unsafe work, and the site\'s own safety owner handles the rest. A schedule never outranks an electrical hazard.' },
    { t: 'Let the 5-minute task finish and mention it in your weekly report.', why: 'Worst. The hazard exists now. A report next week does nothing for the person at the panel.' },
    { t: 'Take a photo and send it to the contractor\'s company later.', why: 'Evidence may help, but it does not stop the unsafe work happening in front of you.' },
    { t: 'Tell the contractor you will raise it with their manager if it happens again.', why: 'It accepts the current risk and puts off action until a second time.' }
  ], best: 0, worst: 1 },

/* ---------- mc ---------- */
{ id: 'pm-m01', type: 'mc', title: 'Read the schedule',
  scenario: 'This is the task list for a cage build. Durations are in working days. Which path is critical, and how long is the project?',
  exhibit: 'Task  Duration  Depends on\nA     3         -\nB     5         A\nC     2         A\nD     4         C\nE     3         B, D\nF     1         E',
  options: [
    { t: 'A-B-E-F, 12 days', why: 'A-B-E-F takes 3 + 5 + 3 + 1 = 12 days, but A-C-D-E-F takes 3 + 2 + 4 + 3 + 1 = 13 days, so it is longer and sets the end date.' },
    { t: 'A-C-D-E-F, 13 days', why: 'Correct. The longest path through the network sets the project duration: 3 + 2 + 4 + 3 + 1 = 13. B has 1 day of float, because E cannot start until D finishes on day 9.' },
    { t: 'A-B-E-F, 13 days', why: 'The duration is right, but the path is wrong: A-B-E-F sums to 12, so B has 1 day of float and is not critical.' },
    { t: 'All tasks are critical, 18 days', why: '18 is the sum of every duration, which assumes all work happens in sequence. B and the C-D chain run in parallel after A.' }
  ], a: 1, src: 'https://www.gao.gov/products/gao-16-89g' },

{ id: 'pm-m02', type: 'mc', title: 'Read the earned value',
  scenario: 'At the end of month 4 of a fixed-scope tooling project, finance gives you these numbers. What do they say?',
  exhibit: 'Budget at completion (BAC)   $800,000\nPlanned value (PV)           $400,000\nEarned value (EV)            $320,000\nActual cost (AC)             $360,000',
  options: [
    { t: 'Behind schedule and over budget: SPI = 0.80, CPI = 0.89.', why: 'Correct. SPI = EV / PV = 320 / 400 = 0.80, and CPI = EV / AC = 320 / 360 = 0.89. Both below 1 mean behind schedule and over budget for the work done.' },
    { t: 'Ahead of schedule and under budget, because actual cost is below planned value.', why: 'Comparing AC with PV mixes cost and schedule. Earned value compares each with EV, the value of the work actually done.' },
    { t: 'On budget, because $360,000 spent is less than half of the $800,000 budget.', why: 'Spend against the total budget says nothing about how much work that spend bought. EV shows only $320,000 of work for $360,000.' },
    { t: 'Behind schedule but under budget: SPI = 0.80, CPI = 1.13.', why: 'The CPI is inverted. CPI = EV / AC = 0.89, not AC / EV.' }
  ], a: 0, src: 'https://www.gao.gov/products/gao-20-195g' },

{ id: 'pm-m03', type: 'mc', title: 'Which limit binds this hall',
  scenario: 'A team asks how many more racks of a new design fit in hall 2. Each new rack draws 12 kW. Read the hall data. How many new racks can the hall take?',
  exhibit: 'Hall 2 capacity report\nOpen rack positions          40\nUsable IT power left         300 kW\nCooling capacity left        360 kW\nNew rack draw                12 kW each',
  options: [
    { t: '40 racks, the number of open positions.', why: '40 racks at 12 kW would need 480 kW, more than the 300 kW of power or the 360 kW of cooling left.' },
    { t: '30 racks, limited by cooling.', why: '360 / 12 = 30 for cooling, but power allows only 300 / 12 = 25, which is lower.' },
    { t: '25 racks, limited by power.', why: 'Correct. Usable capacity is set by the most restrictive resource: power allows 25, cooling 30, space 40. The other 15 positions would be stranded space.' },
    { t: '55 racks, from adding power and cooling.', why: 'Power and cooling are not additive. Each rack needs both, so the smaller limit applies.' }
  ], a: 2, src: 'https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity' },

{ id: 'pm-m04', type: 'mc', title: 'Read the risk register',
  scenario: 'You have time to work on one risk this week. Probability and impact are scored 1 to 5. Which one should you work first, and why?',
  exhibit: 'ID  Risk                                     P  I  Owner     Response\nR1  Generator delivery slips past test date  4  5  Vendor PM  none yet\nR2  Badge access delays for new staff        5  2  Security   tracked\nR3  Fiber route damage during civil work     2  5  Carrier    mitigated\nR4  Cooling unit firmware bug at commission  3  3  OEM        none yet',
  options: [
    { t: 'R2, because it has the highest probability.', why: 'High probability alone is not the measure. Its impact is low, so its score of 10 is below R1\'s 20.' },
    { t: 'R3, because fiber damage would be the most visible failure.', why: 'Its impact is high, but its probability is low and it already has a mitigation in place.' },
    { t: 'R1, because it has the highest probability times impact and no response yet.', why: 'Correct. R1 scores 4 x 5 = 20, the highest, and it has no response. A high score with no plan is the first gap to close.' },
    { t: 'R4, because firmware problems are hard to predict.', why: 'It needs a response too, but it scores 9, well below R1.' }
  ], a: 2, src: 'https://www.nasa.gov/reference/6-4-technical-risk-management/' },

{ id: 'pm-m05', type: 'mc', title: 'Choose the redundancy',
  scenario: 'A hall has a design IT load that needs 4 UPS modules (N = 4). The owner wants the hall to keep full load if any one UPS module fails or is taken down for maintenance, at the lowest module count. How many modules?',
  options: [
    { t: '4 modules (N)', why: 'With exactly N modules, losing any one drops capacity below the load.' },
    { t: '5 modules (N+1)', why: 'Correct. N+1 adds one spare module, so any one module can fail or be maintained while 4 still carry the load.' },
    { t: '8 modules (2N)', why: '2N survives much more, including the loss of a whole system, but the question asks for the lowest count that survives one module.' },
    { t: '6 modules (N+2)', why: 'N+2 survives two module losses at once. One is all the owner asked for.' }
  ], a: 1, src: 'https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf' },

{ id: 'pm-m06', type: 'mc', title: 'A metric that went the wrong way',
  scenario: 'After a virtualization project, the IT load in a data center fell from 1,000 kW to 700 kW. Total facility power fell from 1,600 kW to 1,260 kW. A director asks why the efficiency report got worse. What is the best answer?',
  options: [
    { t: 'PUE rose from 1.60 to 1.80 because cooling and power losses did not fall as fast as the IT load. The site uses less energy in total, which is the result that matters.', why: 'Correct. PUE = 1,600 / 1,000 = 1.60 before and 1,260 / 700 = 1.80 after. Lower IT load with a fixed overhead raises PUE even though total energy fell by 340 kW.' },
    { t: 'The meters are wrong, because PUE cannot rise when total power falls.', why: 'PUE is a ratio. It rises when the overhead falls less, in proportion, than the IT load.' },
    { t: 'PUE fell from 1.60 to 1.40, so the report is wrong.', why: '1,260 / 700 = 1.80, not 1.40.' },
    { t: 'The virtualization project failed and should be reversed.', why: 'Total energy fell by 340 kW. PUE measures overhead relative to IT load, not whether the site does more work per watt.' }
  ], a: 0, src: 'https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf' },

/* ---------- rank ---------- */
{ id: 'pm-r01', type: 'rank', title: 'Start a program you just inherited',
  scenario: 'You take over a program whose manager left last week. Put your first steps in order.',
  items: [
    { t: 'Read the charter, plan, risk log and last status reports.', why: 'You learn what was promised and what is known before you talk to anyone, so your questions are specific.' },
    { t: 'Meet the sponsor to confirm goals, priorities and what success means now.', why: 'Goals may have changed since the charter. The sponsor sets the priorities you will plan against.' },
    { t: 'Meet each workstream lead to learn real status, risks and blockers.', why: 'The leads know where the plan and reality differ.' },
    { t: 'Rebuild the schedule and risk log from what you learned.', why: 'Only now do you have the facts to make a plan people believe.' },
    { t: 'Send your first status report with any changes in date or risk.', why: 'Reset expectations early and in writing, with your name on it.' }
  ],
  e: 'Learn what exists, confirm what matters with the sponsor, find the truth with the leads, then plan and report. Re-planning before you know the facts produces a plan no one trusts.' },

{ id: 'pm-r02', type: 'rank', title: 'Handle a change request',
  scenario: 'A customer asks to add a second cage to a colocation build already under way. Put the steps in order.',
  items: [
    { t: 'Log the request with what is asked and why.', why: 'A written request is the start of change control.' },
    { t: 'Assess the impact on scope, schedule, cost, power and risk with the teams involved.', why: 'No one can decide without knowing what the change costs.' },
    { t: 'Take the impact and a recommendation to the people who approve changes.', why: 'The change control board or sponsor decides, not the program manager alone.' },
    { t: 'If approved, update the baseline plan, budget and contracts.', why: 'The baseline changes only after approval, so variance stays measurable.' },
    { t: 'Tell all stakeholders what changed and the new dates.', why: 'Everyone works from the same plan.' }
  ],
  e: 'Log, assess, decide, re-baseline, communicate. Skipping the assessment or the approval is how scope creep starts.' },

{ id: 'pm-r03', type: 'rank', title: 'Run an incident on a program you own',
  scenario: 'A cooling fault in a hall you manage raised inlet temperatures above the recommended range for 40 minutes. Service is restored. Put the follow-up steps in order.',
  items: [
    { t: 'Confirm the hall is stable and tell affected teams the facts known so far.', why: 'Stability and a first update come before analysis.' },
    { t: 'Collect the timeline, sensor data and actions taken while memories are fresh.', why: 'Facts fade fast after an incident.' },
    { t: 'Hold a blameless review that looks for all contributing causes.', why: 'Blame hides causes. Several factors usually combine.' },
    { t: 'Agree actions with owners and dates, and track them in the program log.', why: 'A review without owned actions changes nothing.' },
    { t: 'Report the closed actions and check that the fix worked.', why: 'Closing the loop proves the risk is lower.' }
  ],
  e: 'Stabilize and inform, gather facts, analyze without blame, assign actions, then verify. The order protects service first and learning second.',
  src: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html' },

/* ---------- write ---------- */
{ id: 'pm-w01', type: 'write', title: 'Write a weekly status for directors',
  scenario: 'Write this week\'s status for two directors. Aim for 120 to 220 words.\n\nFacts: the colocation build for site Reston-2 was green last week. Today the switchgear vendor confirmed a 2-week delay (delivery now 14 March). Switchgear is on the critical path, so energization moves from 1 April to about 12 April. Two recovery options: pay $18,000 for weekend install crews to win back 5 days, or re-sequence cabling ahead of energization to win back 3 days at no cost. You need a decision on the weekend crews by Wednesday.',
  checks: [
    { label: 'States a status color or overall state at the top', re: '(red|yellow|amber|green|status:)' },
    { label: 'Gives the new date', re: '(12 april|april 12|4/12|12 apr)' },
    { label: 'Names the cause (switchgear delay)', re: 'switchgear' },
    { label: 'Lists recovery options with their effect', re: '(\\d+ days?)' },
    { label: 'Gives the cost of the option that costs money', re: '(\\$\\s?18,?000|\\$18k|18,000)' },
    { label: 'Asks for a decision with a deadline', re: '(decision|decide|approve|approval).{0,80}(wednesday|by )' },
    { label: 'Length 120 to 220 words', len: [120, 220] }
  ],
  rubric: ['The first two lines alone tell a busy director what changed and what you need.', 'The color follows a rule a reader could check (for example red when a committed milestone moves).', 'You recommend one option and say why.', 'No blame on the vendor, only facts.', 'Next steps have owners and dates.'],
  model: 'Status: RED. Energization for Reston-2 moves from 1 April to about 12 April. Decision needed by Wednesday.\n\nWhat changed: the switchgear vendor confirmed today that delivery moves 2 weeks, to 14 March. Switchgear is on the critical path, so energization moves about 11 days.\n\nRecovery options:\n1. Re-sequence cabling ahead of energization. Wins back 3 days at no cost. I have started this.\n2. Weekend install crews after delivery. Wins back 5 more days for $18,000.\nWith both, energization lands about 4 April.\n\nRecommendation: approve option 2. The network team has its install crew booked for the week of 6 April, and moving that crew would cost more than the weekend premium.\n\nAsk: approve or decline the $18,000 for weekend crews by Wednesday, so I can confirm the crews by Friday.\n\nNext steps: I confirm the cabling re-sequence with the contractor by Tuesday. I send the vendor\'s written delivery commitment to you on Thursday. Next update Monday.' },

{ id: 'pm-w02', type: 'write', title: 'Reply to a stakeholder who wants it sooner',
  scenario: 'A sales director emails you: "I promised the customer their AI pilot environment by 15 May. Your plan says 30 May. Make it 15 May." The 30 May date comes from a hardware lead time you cannot shorten and two weeks of acceptance testing. Write your reply. Aim for 90 to 180 words.',
  checks: [
    { label: 'Acknowledges the customer commitment', re: '(understand|appreciate|I see|customer|commitment|promised)' },
    { label: 'Explains what drives the date', re: '(lead time|hardware|testing|acceptance)' },
    { label: 'Offers at least one option', re: '(option|could|we can|alternative|partial|phase|interim)' },
    { label: 'Proposes a next step or a call', re: '(call|meet|talk|tomorrow|today|by \\w+day|this week)' },
    { label: 'Does not promise 15 May outright', not: '(will deliver by 15 may|we will make 15 may|guarantee 15 may|15 may is confirmed)' },
    { label: 'Length 90 to 180 words', len: [90, 180] }
  ],
  rubric: ['The reply is respectful and does not lecture.', 'It says plainly what is fixed and what can move.', 'It gives the director something to tell the customer.', 'It does not blame the director for the promise.'],
  model: 'Hi Dana,\n\nThanks for flagging this early. I understand the customer expects the pilot environment on 15 May, and I want to help you keep their trust.\n\nTwo things set the 30 May date. The GPU servers have a vendor lead time that ends 16 May, and we cannot shorten it. After delivery we run two weeks of acceptance testing, so the environment is stable before the customer uses it.\n\nOptions we could offer the customer:\n1. A smaller interim environment on existing hardware by 15 May for setup and data loading, with the full environment on 30 May.\n2. Shorten acceptance testing to one week and deliver on 23 May, with a higher risk of issues in the first week.\n\nCould we talk for 15 minutes tomorrow to choose one? I can join the customer call afterward to explain the plan.\n\nThanks,\nAlex' },

{ id: 'pm-w03', type: 'write', title: 'Write a risk entry and response',
  scenario: 'Write one entry for the program risk register, then a short response plan. Aim for 70 to 150 words.\n\nSituation: the only qualified supplier of a cooling distribution unit for your liquid-cooled racks has a 20-week lead time. Your install date is in 22 weeks. The supplier missed two delivery dates on another program last year.',
  checks: [
    { label: 'States the cause', re: '(because|due to|cause|single|only qualified|one supplier|sole)' },
    { label: 'States the risk event in "may" or "could" form', re: '(may|might|could|risk that)' },
    { label: 'States the effect on the program', re: '(install|delay|slip|date|schedule)' },
    { label: 'Gives probability and impact', re: '(probability|likelihood).{0,60}(impact)|(impact).{0,60}(probability|likelihood)' },
    { label: 'Names an owner', re: 'owner' },
    { label: 'Names a response type (avoid, transfer, mitigate, accept, escalate)', re: '(avoid|transfer|mitigat|accept|escalat)' },
    { label: 'Gives a trigger or a check date', re: '(trigger|if .{0,40}by|week \\d+|check)' },
    { label: 'Length 70 to 150 words', len: [70, 150] }
  ],
  rubric: ['Cause, event and effect are three different things, not one sentence repeated.', 'The response reduces probability or impact, not just "monitor".', 'The trigger is a date or an observable event.', 'Someone specific owns it.'],
  model: 'Risk R-12. Cause: one qualified supplier for the cooling distribution unit, with a 20-week lead time and two missed deliveries last year. Event: delivery may slip past week 20. Effect: liquid-cooled rack install (week 22) and energization slip by the length of the delay.\nProbability: high (4 of 5). Impact: high (5 of 5). Owner: supply chain lead.\n\nResponse: mitigate. Place the order this week. Ask for a delivery schedule with milestones (factory test week 14, ship week 18) and check them weekly. Start qualifying a second supplier now. Ask engineering whether a temporary rear-door heat exchanger could support a partial install.\nTrigger: if the factory test is not confirmed by week 14, escalate to the program sponsor and decide on the second supplier.' },

{ id: 'pm-w04', type: 'write', title: 'Explain a program in two minutes',
  scenario: 'An interviewer says: "Pick one project you led and walk me through it in about two minutes." Write what you would say, from your own work. Use your real project, not an invented one. Aim for 180 to 300 words.',
  checks: [
    { label: 'States the goal or the problem', re: '(goal|problem|needed|objective|so that)' },
    { label: 'Names your own role with "I"', re: '\\bI (led|owned|ran|built|planned|drove|managed|set up|coordinated)' },
    { label: 'Mentions scope, plan or milestones', re: '(scope|plan|milestone|phase|timeline|schedule)' },
    { label: 'Mentions a risk, problem or trade-off you handled', re: '(risk|issue|problem|trade-?off|blocker|delay|conflict)' },
    { label: 'Mentions stakeholders or other teams', re: '(stakeholder|team|customer|sponsor|partner|engineer)' },
    { label: 'Gives a measured result', re: '(\\d+\\s?(%|percent|hours|days|weeks|x|times|users|\\$)|\\$\\d)' },
    { label: 'Length 180 to 300 words', len: [180, 300] }
  ],
  rubric: ['It is a real project of yours, told truthfully.', 'You can tell what you did apart from what the team did.', 'The result is a number the interviewer could check.', 'One lesson or thing you would change is named.', 'It fits in about two minutes out loud.'],
  model: 'Example structure only. Replace every fact with your own.\n\nThe problem: our analytics team spent about 6 hours a week rebuilding a sales report by hand, and the numbers often disagreed with finance.\n\nMy role: I led the project to automate it. I owned the plan, the schedule and the communication with finance and sales, and I built the data pipeline myself.\n\nPlan: I split it into three milestones: agree on metric definitions with finance in week 2, build and test the pipeline by week 6, and run both reports side by side for two weeks before switching.\n\nThe hard part: in week 3, finance and sales disagreed on how to count refunds. That blocked the definitions milestone. I wrote a one-page comparison of both methods with the effect on last quarter\'s numbers and took it to both leads. They chose the finance method in one meeting.\n\nRisk: the source system changed its schema twice. I added an automated check that failed loudly on a schema change, so we found both changes the same day.\n\nResult: we switched in week 8, one week later than planned because of the refund decision. The report now runs in 10 minutes, saves about 6 hours a week, and has matched finance every month since.\n\nWhat I would change: agree on definitions before building anything. That decision cost us a week.' }
);
