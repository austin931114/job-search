// Quiz questions, primary topic Customer success and onboarding. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sol-cs-01",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You are the Customer Success Engineer (CSE) for a customer. Their platform lead asks you to log in to their GitLab instance next week and move 300 repositories from their old tool yourself. What do you do?",
    "o": [
      "Do the migration yourself in the quiet hours of next week, since the customer already pays for CSE coverage and trusts you",
      "Ask Support to run the migration as a high priority ticket",
      "Give migration guidance and flag to the account team that hands-on work is a Professional Services engagement",
      "Say no, because GitLab helps with upgrades but not with moves from another tool"
    ],
    "a": [
      2
    ],
    "e": "GitLab draws a \"hands on keyboard\" line: CSMs, CSEs, and CSAs advise and recommend but do not change customer environments. Implementation and migration work is done by Professional Services under a scoped statement of work, so the CSE gives guidance and tells the account team about the need.",
    "w": [
      "CSE coverage is advisory, so doing the migration crosses the line into Professional Services work.",
      "Support handles break/fix problems, not planned migration projects.",
      "",
      "GitLab does help with migrations, through Professional Services."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/roles-overview/",
    "from": [
      "solutions-prep:cs-01"
    ]
  },
  {
    "id": "sol-cs-02",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A pooled CSE session on CI caching went well. At the end, the customer asks for a standing call every two weeks and a quarterly business review with the same CSE. What should the CSE do?",
    "o": [
      "Explain that a CSE session covers one topic, and pass the wish on to the account executive and the renewals manager",
      "Book the recurring calls and the reviews for one quarter, because a happy customer is worth the time, and then see if they are still needed",
      "Tell the customer to open a support ticket each time they want a call",
      "Agree to the reviews but skip the recurring calls"
    ],
    "a": [
      0
    ],
    "e": "Pooled CSE engagements are short and cover one topic, and CSEs do not run business reviews or own success plans. Ongoing advisory, cadence calls, and business reviews belong to the paid Success Tiers, so the CSE passes the request to the Account Executive and Renewals Manager.",
    "w": [
      "",
      "Recurring calls are outside pooled scope, and one CSE covers many customers.",
      "Support tickets are for product problems, not for advisory calls.",
      "CSEs do not run EBRs or QBRs, so agreeing to the reviews is also out of scope."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/segment/cse/",
    "from": [
      "solutions-prep:cs-02"
    ]
  },
  {
    "id": "sol-cs-03",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer signs for 400 licenses with an original contract date of March 2. Activated licenses: 30 on March 20, 44 on March 27, 400 on April 15 after their migration ends. Using GitLab's definition, what is their time to first value?",
    "o": [
      "18 days",
      "25 days",
      "44 days",
      "30 days"
    ],
    "a": [
      1
    ],
    "e": "GitLab counts first value as the day at least 10% of the licenses are activated, measured from the original contract date. 10% of 400 is 40, first reached on March 27 with 44 licenses, so time to first value is 25 days. The 30-day figure is the goal, not the measurement.",
    "w": [
      "On March 20 only 30 of 400 licenses (7.5%) were active, below the 10% threshold.",
      "",
      "First value is an early milestone; it does not wait for the migration to finish.",
      "Thirty days is GitLab's target for this metric, not this customer's result."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/onboarding/",
    "from": [
      "solutions-prep:cs-03"
    ]
  },
  {
    "id": "sol-cs-04",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's CTO has accepted an executive business review (EBR) invitation. The AE suggests using the session to present the renewal quote with a price increase. What do you advise?",
    "o": [
      "Agree, because executives are in the room and can sign quickly",
      "Cancel the EBR and send the quote by email instead",
      "Present the quote in the first ten minutes, while everybody is there, and cover adoption and results in the time that is left",
      "Keep the EBR on outcomes, ROI, adoption, and next-year goals, and hold the renewal talk separately"
    ],
    "a": [
      3
    ],
    "e": "GitLab defines the EBR as a strategic review of business outcomes, return on investment, adoption, and future goals with leaders from both sides. Its own FAQ says the EBR is not a renewal pitch, and renewal discussions follow a separate process.",
    "w": [
      "Turning the EBR into a sales pitch loses the strategic purpose that brought executives to the meeting.",
      "The EBR has value on its own; the renewal can still be handled through its own process.",
      "Leading with a price increase turns a strategic review into a negotiation.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/ebr/",
    "from": [
      "solutions-prep:cs-04"
    ]
  },
  {
    "id": "sol-cs-05",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "At GitLab, all product usage measures for an account are green. On today's call the champion said they may move half their seats to a competitor at renewal. You log the call and set CSM Sentiment to red. What happens to the overall health score?",
    "o": [
      "It stays green, because usage carries 50% of the weight",
      "It turns yellow, because the green usage score and the red sentiment are averaged",
      "It stays unchanged until the renewal is lost",
      "It turns red, because red CSM Sentiment overrides the weighted score"
    ],
    "a": [
      3
    ],
    "e": "In GitLab's Gainsight model, a red CSM Sentiment forces the overall health to red. The normal weighting returns only when sentiment moves back to yellow or green. This lets a known risk from a conversation outrank good usage numbers.",
    "w": [
      "Usage weight does not matter here, because a red sentiment overrides the weighted score.",
      "The override does not average; it sets overall health to red.",
      "Health is meant to flag risk early, before the renewal, not after a loss.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/customer-health-scoring/",
    "from": [
      "solutions-prep:cs-05"
    ]
  },
  {
    "id": "sol-cs-06",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You mark an account red: adoption has stalled and the customer has hinted at churn. You need help from Product, Support, and managers to fix it. What is the right next step?",
    "o": [
      "Open an account escalation and log a health update every week until the risk is resolved",
      "Wait for the next monthly health update before telling anyone",
      "Raise every open support ticket to Urgent priority",
      "Ask the Renewals Manager to offer a discount right away"
    ],
    "a": [
      0
    ],
    "e": "GitLab says to open an account escalation when a red account needs help from Product, Support, or managers. Red accounts get weekly health updates that show progress on the risk plan, and the notify list for red includes sales leadership and the VP of Customer Success.",
    "w": [
      "",
      "Red accounts need weekly updates, not monthly ones, and the right people must be told now.",
      "Ticket priority reflects technical impact, and raising it does not address account risk.",
      "A discount does not fix stalled adoption, which is the cause of the risk."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/",
    "from": [
      "solutions-prep:cs-06"
    ]
  },
  {
    "id": "sol-cs-07",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer is unhappy that one support ticket about slow merge request pages has had no progress for a week. Nothing else on the account is wrong. Which process fits?",
    "o": [
      "An account escalation at Critical severity",
      "A Support Ticket Attention Request (STAR) for that ticket",
      "An emergency ticket, so that an on-call engineer looks at it today",
      "Asking the customer to open a second ticket about the same slow pages"
    ],
    "a": [
      1
    ],
    "e": "GitLab separates two paths. A STAR raises attention on a single support ticket that is moving too slowly. An account escalation covers wider account risk, such as delays across many tickets or a blocking product gap, and the handbook says not to use it just to raise one ticket's priority.",
    "w": [
      "Account escalations are for account-level risk, not for speeding up one ticket.",
      "",
      "Emergencies are for a production system that is down for everyone. Slow pages are not.",
      "A duplicate ticket splits the history and does not raise attention."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/escalations/",
    "from": [
      "solutions-prep:cs-07"
    ]
  },
  {
    "id": "sol-cs-08",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "At 2 a.m. on a Saturday, a Premium self-managed customer reports that every page of their production GitLab instance returns HTTP 502 for all users. What should they do?",
    "o": [
      "Open a normal web form ticket with logs and screenshots, and expect a first reply within 4 hours",
      "Call their CSM, who decides whether an on-call engineer should look at it",
      "Engage emergency support, which targets a first response within 30 minutes, 24x7",
      "Post in the community forum, since weekends are not covered"
    ],
    "a": [
      2
    ],
    "e": "A production instance that is down or unusable for everyone is Severity 1, an emergency. Priority Support, included with Premium and Ultimate, answers emergencies within 30 minutes on a 24x7 basis. Other severities are covered 24x5.",
    "w": [
      "A normal web form ticket is for lower severities, and the 4-hour target applies to Highly Degraded issues during 24x5 hours.",
      "The CSM is not the emergency path. The customer contacts emergency support directly.",
      "",
      "Premium includes Priority Support, and emergencies are covered 24x7."
    ],
    "s": "https://support.gitlab.com/hc/en-us/articles/11626483177756-GitLab-Support",
    "from": [
      "solutions-prep:cs-08"
    ]
  },
  {
    "id": "cs-09",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer filed a Severity 2 (High) ticket at 8 a.m. and says, \"Your SLA is 4 hours, so this must be fixed by noon.\" What is accurate?",
    "o": [
      "Correct: a Severity 2 ticket has to be resolved within 4 hours, so noon is the deadline for the fix",
      "The SLA is 8 hours for Severity 2",
      "The SLA only applies if the CSM approves the severity",
      "Four hours is the target for the first response; the time to a fix is not guaranteed"
    ],
    "a": [
      3
    ],
    "e": "GitLab's support SLA times are first response times, not time to resolution. Support works to resolve issues quickly, but the SLA promises only how soon the first reply arrives. Severity 2 has a 4-hour first response target.",
    "w": [
      "The SLA measures the first reply, not the fix.",
      "Eight hours is the target for Severity 3 (Normal), not Severity 2.",
      "Severity comes from the customer's choice and Support's priority setting, not from CSM approval.",
      ""
    ],
    "s": "https://support.gitlab.com/hc/en-us/articles/11626483177756-GitLab-Support",
    "from": [
      "solutions-prep:cs-09"
    ]
  },
  {
    "id": "cs-10",
    "t": "cs",
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "q": "A year ago, a group of customers had $1,000,000 in recurring revenue. Today the same customers: $50,000 churned, $30,000 contracted, $180,000 expanded. What are gross revenue retention (GRR) and net revenue retention (NRR)?",
    "o": [
      "GRR 92%, NRR 110%",
      "GRR 110%, NRR 92%",
      "GRR 92%, NRR 118%",
      "GRR 95%, NRR 110%"
    ],
    "a": [
      0
    ],
    "e": "NRR counts everything from the starting customers: (1,000,000 minus 50,000 minus 30,000 plus 180,000) divided by 1,000,000 is 110%. GRR caps each customer at its starting amount, so expansion is left out: (1,000,000 minus 80,000) divided by 1,000,000 is 92%. GRR can never be above 100%.",
    "w": [
      "",
      "This swaps the two: GRR excludes expansion, so it cannot be above 100%.",
      "This NRR adds expansion but forgets to subtract churn and contraction.",
      "This GRR subtracts churn but forgets contraction."
    ],
    "s": "https://posthog.com/handbook/growth/revops/retention-metrics",
    "from": [
      "solutions-prep:cs-10"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "cs-11",
    "t": "cs",
    "topics": [
      "cs",
      "saas"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "q": "A customer's contract commits $9,000 per month in subscription fees. They also bought a one-time $40,000 Professional Services migration. Using GitLab's public definition, what is this customer's ARR?",
    "o": [
      "$148,000",
      "$108,000",
      "$9,000",
      "$49,000"
    ],
    "a": [
      1
    ],
    "e": "GitLab computes ARR as monthly recurring revenue times 12. MRR counts committed subscription amounts and excludes professional services, so the ARR here is 9,000 times 12, which is $108,000.",
    "w": [
      "Professional services are one-time and are excluded from MRR and ARR.",
      "",
      "This is the monthly figure; ARR multiplies it by 12.",
      "This adds one month of subscription to the services fee, which mixes recurring and one-time revenue."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/0001653482/000162828026059943/gtlb-20260731.htm",
    "from": [
      "solutions-prep:cs-11"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "cs-12",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You review four accounts before planning with the AE. Which one shows the signals GitLab lists for seat expansion?",
    "o": [
      "License utilization at 60% and falling month over month",
      "Many users deactivated each month and a renewal risk of seat loss",
      "92% of licenses assigned and 85% of billable users active in the last 28 days",
      "All licenses assigned, but fewer than half of those users log in each month"
    ],
    "a": [
      2
    ],
    "e": "GitLab lists high license utilization (around 90%) and high user activity (above 80% monthly active) as signs a customer may need more seats. Low utilization (under 75%), steady deactivations, and low engagement point the other way, toward seat reduction.",
    "w": [
      "Utilization under 75% is a seat reduction signal, not expansion.",
      "Steady deactivations and a seat-loss risk point to contraction.",
      "",
      "Assigned but unused seats show weak engagement, which is a renewal risk."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/customer-health-scoring/",
    "from": [
      "solutions-prep:cs-12"
    ]
  },
  {
    "id": "cs-13",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A new customer is in CSE-led First Order onboarding. The kickoff booked before close never happened, and the champion has not answered the CSE for three weeks. What should the CSE do?",
    "o": [
      "Wait until Day 150, then hand the account to the pooled team",
      "Open an emergency support ticket to get attention",
      "Set the account to Will Churn so renewals can plan",
      "Reach more customer contacts and ask the closing AE for help, then bring in the CSE manager"
    ],
    "a": [
      3
    ],
    "e": "When the kickoff does not happen, GitLab's play is to widen the customer contacts and ask the closing AE for help, then involve the CSE manager. If the customer stays unresponsive, onboarding is closed and the renewal team is told, because silence early on is a risk signal.",
    "w": [
      "Waiting wastes the onboarding window that leads to adoption by Day 90.",
      "Emergency support is for production outages, not for unresponsive contacts.",
      "Will Churn needs leadership agreement after every option is exhausted, which has not happened.",
      ""
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/csm/segment/cse/customer-onboarding/",
    "from": [
      "solutions-prep:cs-13"
    ]
  },
  {
    "id": "cs-14",
    "t": "cs",
    "topics": [
      "cs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A relationship survey gets 200 answers to \"How likely are you to recommend us?\" on a 0 to 10 scale: 110 answered 9 or 10, 50 answered 7 or 8, and 40 answered 0 to 6. What is the Net Promoter Score?",
    "o": [
      "+35",
      "+55",
      "+70",
      "+80"
    ],
    "a": [
      0
    ],
    "e": "NPS is the percentage of promoters (9 or 10) minus the percentage of detractors (0 to 6). Here that is 55% minus 20%, which is +35. Passives (7 or 8) count in the total but are not added or subtracted.",
    "w": [
      "",
      "This is only the promoter percentage; detractors must be subtracted.",
      "This subtracts raw counts (110 minus 40) instead of percentages of all 200 answers.",
      "This adds passives to promoters (160 of 200) and subtracts no detractors. Passives count in the total but are neither."
    ],
    "s": "https://help.surveymonkey.com/en/surveymonkey/create/net-promoter-score/",
    "from": [
      "solutions-prep:cs-14"
    ]
  }
]);
