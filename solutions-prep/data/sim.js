// Scenario practice. Original items. Not any employer's interview exercise.
// Types: judge (pick most and least effective), mc (one best answer), rank (order the items), write (written reply).
// Facts about a product come from the page in `src`. The judgment in each reason follows SIM_RULES below.

window.SIM_RULES = [
  { t: 'Understand before you show. Ask about the business problem, its cost, and who decides before you demo or propose anything.', from: 'GitLab Command of the Message', src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },
  { t: 'Tie every feature you show to a pain the customer named. Skip features nobody asked about.', from: 'GitLab Command of the Message', src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },
  { t: 'Agree on written success criteria, a time box, and owners before a proof of value starts.', from: 'Common pre-sales practice; no single employer page states all three', src: '' },
  { t: 'Measure yourself by what changes for the customer, not by your own activity.', from: 'GitLab operating principle: Customer Outcomes', src: 'https://handbook.gitlab.com/handbook/company/operating-principles/' },
  { t: 'Own the problem. Say who is working on it, what happens next, and when the next update comes.', from: 'GitLab Ownership Mindset; Affirm "It\'s on us"; Outreach "Take ownership"', src: 'https://handbook.gitlab.com/handbook/company/operating-principles/' },
  { t: 'Be honest about gaps and limits. Never promise a feature, a date, or a fix you do not control.', from: 'Affirm "No fine print"; Outreach "Trusted advisors"', src: 'https://www.affirm.com/careers' }
];

window.SIM = [

/* ---------- judge ---------- */
{ id: 'j01', type: 'judge', title: 'The prospect asks for a demo in the first minute',
  scenario: 'Mock discovery call. You are the solutions engineer for a log analytics product. Thirty seconds in, the prospect\'s IT director says: "We have 20 minutes. Just show me the product." You know nothing yet about their environment or problem.',
  options: [
    { t: 'Agree, and ask for two minutes first: "So I show you the part that matters, what made you take this call, and what happens today when something breaks?" Then show only that.', why: 'Best. It respects the time limit and still gets the one fact that decides what to show. A tailored 15-minute demo beats a generic 20-minute tour.' },
    { t: 'Share your screen and run the standard 20-minute product tour.', why: 'Least effective. A tour with no context shows features the prospect may not need and gives no reason to take a next step.' },
    { t: 'Decline the demo and insist on a full discovery call first.', why: 'Refusing what the buyer asked for loses trust. Ask for a short trade instead of a refusal.' },
    { t: 'Send a recorded demo link and suggest a follow-up call next week.', why: 'It removes the live conversation, which is where you would learn what matters.' }
  ], best: 0, worst: 1,
  src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },

{ id: 'j02', type: 'judge', title: 'The technical buyer asks about a missing feature',
  scenario: 'Demo of a CI/CD platform. The lead engineer asks: "Can it deploy to our on-premises mainframe test environment?" You are not sure, and you think it probably cannot without custom work.',
  options: [
    { t: 'Say "I do not know for certain. I will check with our product team and reply by Thursday." Then ask what that deployment does today and how often it runs.', why: 'Best. It is honest, sets a date, and turns the question into discovery: you learn how much the gap matters.' },
    { t: 'Say "Yes, that works" so the demo keeps its momentum, and check later.', why: 'Least effective. A false yes is found in the proof of value or after the sale and destroys trust in everything else you said.' },
    { t: 'Say "No, we do not support mainframes" and move on.', why: 'You are not sure it is a no, and moving on skips the question of how much this matters to them.' },
    { t: 'Say it is on the roadmap.', why: 'Naming a roadmap item you have not confirmed is a promise you do not control.' }
  ], best: 0, worst: 1 },

{ id: 'j03', type: 'judge', title: 'A health score turns red',
  scenario: 'You are a customer success engineer. A customer renewing in 4 months moved from green to red. Weekly active users fell from 410 to 180 over six weeks, and two P2 support tickets are open. Your champion has not replied to your last email.',
  options: [
    { t: 'Look at the usage data and tickets to form a view of the cause, then reach the champion by another channel and propose a 30-minute call with a specific agenda: the drop, the open tickets, and what they need.', why: 'Best. It acts early, comes with evidence, and gives the customer a reason to talk. A red score is a signal to investigate, not a verdict.' },
    { t: 'Wait for the quarterly business review in 7 weeks to raise it.', why: 'Least effective. Six more weeks of decline leaves too little time before the renewal to recover.' },
    { t: 'Email the economic buyer directly that the account is at risk.', why: 'Going over the champion\'s head before you understand the cause can damage the relationship you need.' },
    { t: 'Ask support to close the two tickets quickly so the score improves.', why: 'This treats the score, not the problem. Closing tickets without solving them makes things worse.' }
  ], best: 0, worst: 1,
  src: 'https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/' },

{ id: 'j04', type: 'judge', title: 'The prospect wants a proof of value with no end date',
  scenario: 'A prospect says: "Give us a 90-day trial and we will see how it goes." No success criteria were discussed. Your account executive wants to say yes to keep the deal alive.',
  options: [
    { t: 'Propose a short written plan: three success criteria tied to the pains from discovery, 3 weeks, named owners on both sides, and a readout meeting with the decision maker at the end.', why: 'Best. Agreed criteria and a time box turn a trial into a decision. A readout with the decision maker makes a yes or no possible.' },
    { t: 'Agree to 90 days with no plan, to avoid friction.', why: 'Least effective. Without criteria nobody can say the trial succeeded, and a long open trial often ends with no decision.' },
    { t: 'Refuse any trial until they sign.', why: 'Most buyers need proof before they buy. Refusing ends the deal for no reason.' },
    { t: 'Agree to 90 days and plan to check in at day 60.', why: 'Better than nothing, but it still has no criteria, so the check-in has nothing to measure.' }
  ], best: 0, worst: 1 },

{ id: 'j05', type: 'judge', title: 'An angry merchant before a holiday weekend',
  scenario: 'You support merchants who use a buy now, pay later checkout. A merchant writes on Friday afternoon: "Your checkout has been failing since this morning. We are losing orders. Fix it now." You see no platform incident on the status page.',
  options: [
    { t: 'Reply within minutes: say you own the case, ask for the time of the first failure, an example order ID, and whether they changed anything today (keys, plugin version, site code), and say when your next update comes.', why: 'Best. It owns the case, asks for the facts that separate a merchant-side change from a platform fault, and sets the next update.' },
    { t: 'Reply that the status page shows no incident, so the problem must be on their side.', why: 'Least effective. It blames the customer before any evidence and gives them nothing to do.' },
    { t: 'Escalate to engineering at once with no details.', why: 'An escalation with no order ID, time, or change history cannot be worked, and it wastes the first hour.' },
    { t: 'Send a link to the integration guide.', why: 'A link alone, during an outage, moves the work to the customer and shows no ownership.' }
  ], best: 0, worst: 1,
  src: 'https://docs.affirm.com/payments/docs/direct-api-overview' },

{ id: 'j06', type: 'judge', title: 'The champion asks you to talk down a competitor',
  scenario: 'A friendly champion at a prospect says: "My VP likes the competitor. Can you tell me what is wrong with them so I can push back?"',
  options: [
    { t: 'Ask what the VP likes about it, then give two or three facts on how your product meets the required capabilities they named, with a proof point for each.', why: 'Best. It arms the champion with evidence tied to their own criteria, which survives scrutiny better than criticism.' },
    { t: 'List every weakness of the competitor you have heard about, including rumors.', why: 'Least effective. Unverified claims about a competitor are easy to disprove and can cost you credibility with the VP.' },
    { t: 'Say you cannot discuss competitors at all.', why: 'Competitive questions are normal. Refusing leaves the champion with nothing.' },
    { t: 'Offer a discount so the VP stops comparing.', why: 'A discount before you know the VP\'s reasons gives away value and does not answer the comparison.' }
  ], best: 0, worst: 1,
  src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },

{ id: 'j07', type: 'judge', title: 'Go-live is at risk in an onboarding project',
  scenario: 'You are the onboarding engineer for a sales engagement platform. Go-live is in 6 days. The customer\'s Salesforce admin has not granted the integration user API access, and without it no records sync.',
  options: [
    { t: 'Tell the customer\'s project sponsor today, in writing: what is blocked, why it blocks go-live, the one action needed, who can do it, and the last date that still keeps go-live.', why: 'Best. It surfaces the risk early, to the person who can remove it, with a clear ask and a deadline.' },
    { t: 'Say nothing and hope the admin finishes in time.', why: 'Least effective. A silent risk becomes a missed go-live that the customer learns about too late to act.' },
    { t: 'Move the go-live date yourself without asking the customer.', why: 'The date is agreed with the customer. Changing it alone breaks trust and may not be needed.' },
    { t: 'Ask the admin for their Salesforce password so you can do it.', why: 'Never ask for or use a customer\'s password. Access must be granted by the customer through their own controls.' }
  ], best: 0, worst: 3,
  src: 'https://support.outreach.io/hc/en-us/articles/204659768' },

{ id: 'j08', type: 'judge', title: 'Your demo environment breaks live',
  scenario: 'In a final-round demo to a panel of four, the page you need returns an error. You have 25 minutes left.',
  options: [
    { t: 'Say plainly that the demo environment has an error, switch to the backup recording or screenshots you prepared for that step, and continue with the story. Offer to show it live in a follow-up.', why: 'Best. Calm, honest, prepared. Panels often watch how you handle a failure more than the failure itself.' },
    { t: 'Spend the rest of the time debugging the environment live.', why: 'Least effective. The panel watches you debug and never sees the outcome you planned to show.' },
    { t: 'Pretend the error is expected and move on without comment.', why: 'The panel saw the error. Pretending looks evasive.' },
    { t: 'End the demo early and ask to reschedule.', why: 'You lose the slot. Most of the demo can still go on with a fallback.' }
  ], best: 0, worst: 1 },

{ id: 'j09', type: 'judge', title: 'A customer asks for a custom feature',
  scenario: 'A strategic customer asks you, their customer success engineer, to have engineering build a custom export format for them. Two other customers have asked for something similar.',
  options: [
    { t: 'Ask what decision or process the export feeds, check whether an existing API or report already meets it, and log the request with the business impact and the two similar requests so product can weigh it.', why: 'Best. It solves for the outcome, may find an answer today, and gives product the evidence it needs.' },
    { t: 'Promise the feature next quarter so the customer stays happy.', why: 'Least effective. You do not control the roadmap, and a broken promise costs more than a clear "not yet".' },
    { t: 'Tell the customer feature requests are not your job.', why: 'Feedback to product is part of the role, and the reply shows no ownership.' },
    { t: 'Build a script for them yourself and support it forever.', why: 'A one-off script nobody else maintains becomes a hidden risk. Check supported options first.' }
  ], best: 0, worst: 1,
  src: 'https://handbook.gitlab.com/handbook/company/operating-principles/' },

{ id: 'j10', type: 'judge', title: 'A pre-sales handoff with no notes',
  scenario: 'A deal just closed. You are the customer success engineer. The account executive\'s handoff note says only "Big win, they want CI." Kickoff is in 2 days.',
  options: [
    { t: 'Ask the account executive and solutions engineer for 20 minutes today: the business outcomes the customer bought for, the success criteria from the proof of value, and the names and roles of the key people. Use that to draft the kickoff agenda.', why: 'Best. The customer already told the sales team why they bought. Asking again at kickoff wastes their time.' },
    { t: 'Run the standard kickoff deck and ask the customer to explain their goals from scratch.', why: 'Least effective. It makes the customer repeat themselves and signals that your company does not talk internally.' },
    { t: 'Postpone the kickoff until a full handoff document exists.', why: 'Delaying the customer\'s start for an internal gap hurts time to value.' },
    { t: 'Skip the kickoff and send setup documentation.', why: 'Setup docs without agreed outcomes do not lead to adoption.' }
  ], best: 0, worst: 1,
  src: 'https://handbook.gitlab.com/job-families/sales/customer-success-engineer/' },

/* ---------- mc ---------- */
{ id: 'm01', type: 'mc', title: 'Which question uncovers impact',
  scenario: 'Discovery call. The prospect says: "Our deploys are slow." Which follow-up question best uncovers business impact?',
  options: [
    { t: '"Which CI tool do you use today?"', why: 'Useful later, but it asks about tools, not about what slow deploys cost the business.' },
    { t: '"What happens to the business when a fix takes a week to reach production instead of a day?"', why: 'Correct. It invites the prospect to describe the cost in their own terms, which is what a metric and a business case are built from.' },
    { t: '"Would faster deploys be valuable to you?"', why: 'A closed, leading question. The answer is always yes and tells you nothing.' },
    { t: '"Did you know our customers deploy 10 times faster?"', why: 'A pitch, not a question. It skips their situation entirely.' }
  ], a: 1,
  src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },

{ id: 'm02', type: 'mc', title: 'Read the usage table',
  scenario: 'A customer bought 500 seats 5 months ago. Their sponsor says the rollout "is going fine". You have this monthly data.',
  exhibit: 'Month              1     2     3     4     5\nSeats assigned    120   260   410   470   480\nMonthly active     95   180   210   205   190\nSupport tickets     4     9    14    18    22',
  options: [
    { t: 'Adoption is healthy: 480 of 500 seats are assigned.', why: 'Assigned seats are not use. Active users are 190, about 40% of assigned seats, and falling.' },
    { t: 'Active use is flat and falling while seats and tickets grow. Ask what blocks the new users, starting with the ticket themes.', why: 'Correct. Seats assigned and actual use have split since month 3, and tickets rise as use falls, which points to a blocker the users hit.' },
    { t: 'The customer needs more seats.', why: 'Most assigned seats are not in active use, so more seats would not help.' },
    { t: 'Support is the problem, so escalate to the support manager.', why: 'Ticket volume is a symptom. You do not yet know the cause.' }
  ], a: 1,
  src: 'https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/' },

{ id: 'm03', type: 'mc', title: 'Plan a 45-minute panel demo',
  scenario: 'You must present a 45-minute demo to a panel acting as a prospect. The recruiter\'s brief names three pains: slow releases, security findings found late, and no view of team throughput. Which plan is best?',
  options: [
    { t: 'Ten minutes of company slides, then a tour of every product area in menu order, then questions.', why: 'Slides and a menu tour do not connect to the three pains in the brief.' },
    { t: 'Recap the three pains and agree the goal (3 min); show one workflow that solves all three, ending on the result (25 min); recap value per pain and propose a next step (7 min); questions (10 min).', why: 'Correct. It starts from their pains, shows the outcome, leaves time for questions, and ends with a next step.' },
    { t: 'Show the most advanced feature first to impress the panel, then take questions.', why: 'Impressive features that solve none of their pains do not move a buyer.' },
    { t: 'Skip the demo and spend 45 minutes asking discovery questions.', why: 'Discovery matters, but the brief asks for a demo. Confirm the pains briefly, then show.' }
  ], a: 1,
  src: 'https://handbook.gitlab.com/job-families/sales/customer-success-engineer/' },

{ id: 'm04', type: 'mc', title: 'Why the CRM record is missing',
  scenario: 'Onboarding a sales engagement platform connected to Salesforce. A rep created a new Contact in Salesforce 3 minutes ago and cannot find it in the platform. The integration is healthy. What is the most likely reason?',
  options: [
    { t: 'The integration polls Salesforce for new records on an interval, 10 minutes by default, so the record has not been pulled yet.', why: 'Correct. Outreach documents that it pulls new records and updates from the CRM every 10 minutes by default.' },
    { t: 'Contacts never sync from Salesforce.', why: 'Contacts are among the objects the documented integration syncs.' },
    { t: 'The rep must re-enter the contact manually.', why: 'Manual entry creates duplicates. Wait for the next poll first.' },
    { t: 'Salesforce Professional Edition blocks all syncing.', why: 'Edition affects API access, but the integration here is healthy and other records sync.' }
  ], a: 0,
  src: 'https://support.outreach.io/hc/en-us/articles/204659768' },

{ id: 'm05', type: 'mc', title: 'Where the checkout breaks',
  scenario: 'A merchant using a direct API integration with Affirm says customers finish checkout at Affirm and return to the store, but the orders never show as paid. Which step is most likely missing?',
  options: [
    { t: 'The merchant never sends the returned `checkout_token` to Affirm to authorize the transaction.', why: 'Correct. Approval returns a `checkout_token` to the confirmation URL. The merchant must send it to Affirm to authorize and store the `transaction_id`.' },
    { t: 'The customer did not see the promotional messaging.', why: 'Messaging affects whether shoppers choose Affirm, not whether a finished checkout is authorized.' },
    { t: 'Affirm did not approve any customer.', why: 'The customers returned to the store after checkout, which happens after approval.' },
    { t: 'The merchant must call `affirm.checkout.open()` again on return.', why: 'That opens a new checkout. The returned token is what completes this one.' }
  ], a: 0,
  src: 'https://docs.affirm.com/payments/docs/direct-api-overview' },

{ id: 'm06', type: 'mc', title: 'Which DORA number to show',
  scenario: 'A customer\'s VP of engineering asks: "How long does it take a merged change to reach production?" In GitLab terms, which metric answers that?',
  options: [
    { t: 'Deployment frequency.', why: 'It counts deployments per day. It says nothing about how long one change waits.' },
    { t: 'Lead time for changes.', why: 'Correct. GitLab measures it from merge request merge time to code running in production.' },
    { t: 'Value stream analytics lead time, from issue created to issue closed.', why: 'That includes planning and coding time, so it answers a wider question.' },
    { t: 'Change failure rate.', why: 'It measures how often deployments cause incidents, not speed.' }
  ], a: 1,
  src: 'https://docs.gitlab.com/user/analytics/dora_metrics/' },

{ id: 'm07', type: 'mc', title: 'Reimbursements in NetSuite',
  scenario: 'A Ramp customer\'s controller asks where employee reimbursements will appear in NetSuite after go-live. What should the implementer say, based on Ramp\'s documentation?',
  options: [
    { t: 'As credit card transactions on the Ramp card account.', why: 'Ramp documents that card transactions sync as credit card transactions. Reimbursements are handled differently.' },
    { t: 'As vendor bills, with the employee as the vendor, paid by a bill payment.', why: 'Correct. Ramp documents reimbursements as vendor bills with the employee as vendor; a batch produces one bill payment applied to them.' },
    { t: 'As journal entries only.', why: 'Ramp uses journal entries for accruals of unsynced card transactions, not for reimbursements.' },
    { t: 'They do not sync, and must be keyed in by hand.', why: 'They do sync. Keying them in would create duplicates.' }
  ], a: 1,
  src: 'https://support.ramp.com/hc/en-us/articles/4435677996947-NetSuite-overview' },

/* ---------- rank ---------- */
{ id: 'r01', type: 'rank', title: 'Order a discovery call',
  scenario: 'Put the parts of a 30-minute first discovery call in order, first to last.',
  items: [
    { t: 'Agree on the agenda, the time, and the outcome you both want from the call.', why: 'Setting the agenda first makes the rest of the call feel planned and lets the prospect add what matters to them.' },
    { t: 'Ask open questions about the current state and what is not working.', why: 'You need the situation before you can talk about its cost.' },
    { t: 'Quantify the impact: time, money, or risk, in the prospect\'s own numbers.', why: 'Impact turns a pain into a reason to change, and it becomes the metric for success.' },
    { t: 'Ask what a good outcome looks like and who else decides.', why: 'Desired outcome and decision makers come once the pain is clear.' },
    { t: 'Summarize what you heard and agree on a specific next step with a date.', why: 'A summary checks your understanding; a dated next step keeps the deal moving.' }
  ],
  e: 'Agenda, situation, impact, outcome and decision process, then a summary and a next step. Showing the product comes after, once you know what to show.',
  src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },

{ id: 'r02', type: 'rank', title: 'Order four customer requests',
  scenario: 'You are a customer success engineer. Four things land at 9:00. Put them in the order you would start them, first to last.',
  items: [
    { t: 'A customer\'s production pipelines all fail since 8:30, blocking every release.', why: 'Production down for a whole customer comes first.' },
    { t: 'A renewal-stage customer asks for the agreed health review deck, due at noon today.', why: 'A dated commitment to an at-risk renewal comes next.' },
    { t: 'A customer asks how to set up a new feature they plan to roll out next month.', why: 'Useful, but no deadline is near.' },
    { t: 'An internal request to update your account notes in the CRM by Friday.', why: 'Important for the team, but it can wait until the customer work is done.' }
  ],
  e: 'Order by customer impact and deadline: an outage, then a same-day commitment, then planned work, then internal tasks.' },

{ id: 'r03', type: 'rank', title: 'Order a proof of value',
  scenario: 'Put the steps of a proof of value in order, first to last.',
  items: [
    { t: 'Agree in writing on success criteria tied to the pains found in discovery.', why: 'Criteria first, so both sides know what success means before any work starts.' },
    { t: 'Agree on the time box, the owners on each side, and the readout date with the decision maker.', why: 'A fixed scope and a decision meeting prevent an open-ended trial.' },
    { t: 'Hold a kickoff and set up the environment with the customer\'s own data.', why: 'Real data makes the result believable.' },
    { t: 'Run the tests against each criterion and check progress with the customer weekly.', why: 'Regular check-ins catch blockers early.' },
    { t: 'Present the readout: each criterion, the result, and the proposed next step.', why: 'The readout turns the evaluation into a decision.' }
  ],
  e: 'Criteria, then scope and owners, then setup, then execution, then a readout. Work that starts before criteria are agreed has nothing to be measured against.' },

{ id: 'r04', type: 'rank', title: 'Order a late shipment response',
  scenario: 'You support a strategic manufacturing customer. A confirmed order for 200 breakers will ship 10 days late, and the customer\'s line needs them in 7. Put your steps in order.',
  items: [
    { t: 'Confirm the facts in the order system: the confirmed date, the new date, and the cause.', why: 'You need correct facts before you call the customer.' },
    { t: 'Tell the customer now, with the new date and what you are doing about it.', why: 'Early, honest notice gives them time to plan.' },
    { t: 'Look for options: partial shipment, another warehouse, or a substitute part, and check each with the customer.', why: 'Options turn bad news into a plan.' },
    { t: 'Track the chosen option to delivery and confirm receipt with the customer.', why: 'Ownership ends when the customer has the parts.' },
    { t: 'Record the cause and share it so the same delay does not repeat.', why: 'Fixing the cause comes after the customer is served.' }
  ],
  e: 'Facts, early notice, options, follow-through, prevention. Calling before checking the facts risks giving a wrong date twice.' },

/* ---------- write ---------- */
{ id: 'w01', type: 'write', title: 'Follow-up email after a discovery call',
  scenario: 'Write the follow-up email after a first discovery call. Aim for 120 to 220 words.\n\nWhat you learned: the prospect, a 300-person fintech, runs logs through three separate tools. An outage last month took 6 hours to diagnose because engineers searched each tool by hand. Their head of platform, Dana, is the champion. The CTO signs any purchase over $50,000. They want to cut diagnosis time for major incidents to under 1 hour. Next step: a tailored demo.',
  checks: [
    { label: 'Restates their problem: logs in three separate tools', re: '(three|3) (separate |different )?tools' },
    { label: 'States the impact with their numbers', re: '(6 hours|six hours|1 hour|one hour|under an hour)' },
    { label: 'States the outcome they want', re: '(under (1|one) hour|under an hour|cut|reduce|faster diagnosis)' },
    { label: 'Proposes a specific next step with a date or time', re: '(demo|session|call).{0,80}(monday|tuesday|wednesday|thursday|friday|\\d{1,2}(:\\d{2})? ?(am|pm)|next week|on \\w+ \\d)' },
    { label: 'Asks to confirm or correct your summary', re: '(correct|confirm|did I miss|anything (I|we) missed|let me know if)' },
    { label: 'Invites the decision maker or asks who should attend', re: '(CTO|who (else )?should (join|attend)|invite)' },
    { label: 'Length between 100 and 240 words', len: [100, 240] }
  ],
  rubric: ['Is the email about their problem, not about your product?', 'Could Dana forward it to the CTO as it is?', 'Does it avoid claims you cannot yet back up, such as a promised time saving?', 'Is every sentence plain enough for a non-engineer?'],
  model: 'Subject: Summary of our call and next step\n\nHi Dana,\n\nThank you for the time today. Here is what I heard, so you can correct anything I got wrong.\n\n- Logs sit in three separate tools today, so engineers search each one by hand.\n- Last month\'s outage took 6 hours to diagnose because of that.\n- Your goal is to diagnose major incidents in under 1 hour.\n- Any purchase over $50,000 needs the CTO\'s approval.\n\nNext step: a 45-minute demo built around that outage. I will show how one search across all your sources would have found the cause, and how an alert could have flagged it earlier. Would Thursday at 2:00 pm Eastern work? If the CTO can join for the first 15 minutes, I will open with the outcome and the numbers so the time is well spent.\n\nIf you can share a sample of the logs from that incident, with anything sensitive removed, I will use them in the demo.\n\nBest regards,\n[Name]',
  src: 'https://handbook.gitlab.com/handbook/sales/command-of-the-message/' },

{ id: 'w02', type: 'write', title: 'Reply to a merchant whose refunds are missing',
  scenario: 'Write the first reply to this merchant email. Aim for 90 to 180 words.\n\n"Subject: Refunds not showing\n\nThree customers say the refunds we issued on Monday have not appeared in their Affirm accounts. We issued them from our store admin. This is making us look bad. What is going on?"',
  checks: [
    { label: 'Acknowledges the impact on their customers', re: '(understand|sorry|apolog|frustrat|look bad|your customers)' },
    { label: 'States ownership and that you are checking', re: '(I am (checking|looking|reviewing)|I\'m (checking|looking|reviewing)|I will (check|look|review|trace)|I\'ll (check|look|review|trace)|I own)' },
    { label: 'Asks for the order IDs or transaction IDs, amounts, and refund times', re: '(order (ID|number)|transaction (ID|number)|amount)' },
    { label: 'Asks how the refund was sent (store admin, plugin, or API) or what the admin showed', re: '(plugin|admin|API|error|confirmation|status)' },
    { label: 'States when the next update will come', re: '(within \\d+ (hours|minutes)|by \\d{1,2}|by (end of|tomorrow|today)|next update)' },
    { label: 'No blame or defensive wording', not: '(you should have|your fault|as stated|unfortunately you|you failed)' },
    { label: 'Length between 70 and 200 words', len: [70, 200] }
  ],
  rubric: ['Does it avoid guessing a cause before you have the IDs?', 'Would the merchant know exactly what to send back?', 'Does it avoid promising a date by which the customers will see the refund?', 'Is it plain enough for a store owner who is not technical?'],
  model: 'Hi [Name],\n\nI understand this is awkward with your customers, and I am looking into it now.\n\nTo trace each refund, please send me:\n1. The order ID or Affirm transaction ID for each of the three customers.\n2. The refund amount for each, and whether it was a full or partial refund.\n3. How you issued it: the button in your store admin, a plugin, or your own API call, and any message the admin showed afterward.\n\nWith those I can check each transaction\'s status on our side and see whether the refund reached us. If it did not, the cause is usually in the connection between the store and Affirm, and I will tell you exactly what to fix.\n\nI will update you within 2 hours of receiving the IDs, and sooner if I find the cause.\n\nBest regards,\n[Name]',
  src: 'https://docs.affirm.com/payments/docs/direct-api-overview' },

{ id: 'w03', type: 'write', title: 'Escalation note to your own team',
  scenario: 'Write an internal escalation to the support engineering lead. Aim for 100 to 180 words.\n\nFacts: a strategic customer (renewal in 6 weeks, $420,000 a year) has had CI jobs stuck in "pending" on their self-managed runners since yesterday 16:00 UTC. Ticket 88213 is at priority 2. Their 140 developers cannot merge. You confirmed the runners are online and the job tags match. You need a runner expert today.',
  checks: [
    { label: 'States the customer impact in the first two sentences', re: '(140|cannot merge|blocked|no merges)' },
    { label: 'Gives the ticket number and start time', re: '(88213).*|(16:00)' },
    { label: 'Lists what you already checked', re: '(online|tags (match|matched)|checked|confirmed|ruled out)' },
    { label: 'Makes one clear ask with a time', re: '(need|ask|request).{0,80}(today|by \\d|within \\d|this afternoon)' },
    { label: 'Mentions the business context (renewal or value)', re: '(renewal|420|strategic)' },
    { label: 'Length between 80 and 200 words', len: [80, 200] }
  ],
  rubric: ['Could the lead act on it without asking you a question first?', 'Is the ask specific: who, what, by when?', 'Does it avoid blaming another team?', 'Does it separate facts from your guesses?'],
  model: 'Subject: Escalation: ticket 88213, 140 developers unable to merge since 16:00 UTC yesterday\n\nHi [Lead],\n\n[Customer]\'s CI jobs have been stuck in pending on their self-managed runners since yesterday 16:00 UTC. Their 140 developers cannot merge. Ticket 88213 is at priority 2.\n\nWhat I checked: the runners show online, and the job tags match the runner tags. So the obvious causes are ruled out.\n\nAsk: can a runner specialist join a call with the customer today, by 15:00 UTC? I will set it up and take notes.\n\nContext: the account renews in 6 weeks at $420,000 a year, and the sponsor has asked twice for an update.\n\nI will post updates in the ticket every 2 hours until it is resolved.\n\nThanks,\n[Name]',
  src: 'https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/' },

{ id: 'w04', type: 'write', title: 'Tell a prospect about a product gap',
  scenario: 'Write an email to a prospect\'s lead engineer. Aim for 90 to 170 words.\n\nIn yesterday\'s demo you promised to check whether your data science platform can run their existing R models on a GPU cluster they manage. Product confirmed today: R code recipes run, but there is no GPU support for R in their setup. Python models can use GPUs. The engineer said only 2 of their 30 models are in R.',
  checks: [
    { label: 'Answers the question in the first two sentences', re: '(not|no) .{0,40}(GPU|gpu)' },
    { label: 'States what does work', re: '(Python|R code|run)' },
    { label: 'Puts the gap in proportion with their own numbers', re: '(2 of (your )?30|two of (your )?30|28)' },
    { label: 'Offers an option or a next step', re: '(option|could|suggest|propose|call|next step)' },
    { label: 'No overpromising', not: '(roadmap|soon|next release|coming|will be added)' },
    { label: 'Length between 70 and 190 words', len: [70, 190] }
  ],
  rubric: ['Is the bad news clear and early, not buried?', 'Does it avoid hinting at a roadmap date you do not have?', 'Does it give them a way to decide whether the gap matters?', 'Would you trust this sender more after reading it?'],
  model: 'Hi [Name],\n\nI promised to check on GPU support for your R models. The answer is no: R code recipes run on the platform, but in your setup they cannot use your GPU cluster. Python models can.\n\nYou mentioned that 2 of your 30 models are in R. Two options to consider:\n1. Run those 2 R models on CPU and measure whether the run time is acceptable. I can help you test one this week.\n2. Keep them where they run today and move the 28 Python models first.\n\nI would rather tell you this now than have you find it in the evaluation. If GPU support for R is a hard requirement, tell me, and we can decide together whether to continue.\n\nWould a 20-minute call on Friday work to choose?\n\nBest,\n[Name]' }
];
