// Practice exercises for the data, analytics and business systems topics that the employer cards of 2026-12-23 found missing
// (the "Missing from the site" lists and the three indexes in career-data/interview-prep/). Written 2026-12-23; the sources, the tags and
// what was left out are in research/50-gaps-data-biz-2026-12-23.md.
// Tags: More important when the rounds of an open application test the topic (the cards' process sections), Less important when only a posting
// names it. Original practice: every question, company, table and number in the exercises is made up, and each SQL and Python answer was run.
window.SCEN = (window.SCEN || []).concat([
  {
   "id": "gdb-ipaas-x1",
   "type": "judge",
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "topics": [
    "ipaas"
   ],
   "title": "The new hire who arrived twice",
   "scenario": "You run the automation that creates employees in BambooHR when Ashby sends a hire event. On Monday the People team finds two BambooHR records for one new hire, created less than a minute apart. Your log shows the same Ashby application ID twice: your endpoint answered too slowly the first time, so the event was sent again. Lattice has already copied both records. What do you do?",
   "options": [
    {
     "t": "Pause the create step, ask HR which record to keep, remove the other in BambooHR the way HR approves, and check that Lattice follows on its next sync. Then store the Ashby application ID on each employee and skip any event whose ID already exists.",
     "why": "Best. You stop new damage, fix the system of record so that the copies downstream follow, and add the check that makes a repeated event harmless."
    },
    {
     "t": "Delete the extra person in Lattice by hand and leave the flow as it is, because it happened only once.",
     "why": "Worst. Lattice copies from BambooHR, so the duplicate comes back on the next sync, and the next slow reply creates another one."
    },
    {
     "t": "Make the endpoint answer at once and do the work from a queue, then clean up the duplicate.",
     "why": "Worth doing for the time-out, but an event can still arrive twice for other reasons; without an ID check, duplicates stay possible."
    },
    {
     "t": "Ask for retries to be turned off on the webhook so that each hire is sent only once.",
     "why": "Usually not possible on the sender's side, and if it were, a real outage would lose hires instead of duplicating them."
    }
   ],
   "best": 0,
   "worst": 1,
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-ipaas-x1"
   ]
  },
  {
   "id": "gdb-worktools-x1",
   "type": "mc",
   "roles": [
    "pm"
   ],
   "imp": {
    "pm": "more"
   },
   "topics": [
    "pmtools"
   ],
   "asks": "pm-planning",
   "title": "The security review grows by 2 days",
   "scenario": "A made-up portal schedule, in working days: Design the API 5, then Build the API 10, then Security review 3. Design the screens 4, then Build the screens 8. Connect the screens 4, after both the screens build and the API build. Test end to end 3, after both connecting and the security review. Then Launch. Launch is on day 22. Now the security team needs 5 days instead of 3. When is launch?",
   "options": [
    {
     "t": "Day 22. The security review is not on the critical path, so it cannot move launch.",
     "why": "It has only 1 day of float. A 2-day slip uses that day, and the second day reaches launch."
    },
    {
     "t": "Day 23. The review had 1 day of float, so launch moves by 1 day.",
     "why": "Right. The review now ends on day 20, so Test end to end starts on day 20 instead of 19, and launch is day 23. The review is now on the critical path, and connecting the screens has 1 day of float."
    },
    {
     "t": "Day 24. The review is 2 days longer, so launch is 2 days later.",
     "why": "That ignores float. The test had to wait for connecting until day 19 anyway, so only 1 of the 2 days reaches launch."
    },
    {
     "t": "Day 25. The review and the test both move, so their slips add up.",
     "why": "The test does not get longer; it only starts later. Count the delay once."
    }
   ],
   "a": 1,
   "e": "Before you report a slip, take off the float of the task that slipped. Then check the new critical path: here the review joins it, so the next day lost there costs a day at launch.",
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-worktools-x1"
   ]
  },
  {
   "id": "gdb-intake-x1",
   "type": "calc",
   "roles": [
    "pm",
    "analyst"
   ],
   "imp": {
    "pm": "more",
    "analyst": "more"
   },
   "topics": [
    "intake"
   ],
   "asks": "gdb-intake",
   "title": "Score four requests with RICE",
   "scenario": "You run product operations at a made-up clinic software company. Score four requests with RICE. Reach is users per quarter, and effort is person-months.\n\n- Text reminders for appointments: reach 6,000, impact 1, confidence 80%, effort 3.\n- Fix for claim export errors: reach 900, impact 2, confidence 100%, effort 1.\n- New referral dashboard: reach 1,500, impact 0.5, confidence 50%, effort 2.\n- Patient portal redesign: reach 10,000, impact 2, confidence 50%, effort 10.\n\nThen a two-week test with customers raises the portal redesign's confidence to 100%.",
   "parts": [
    {
     "label": "Score of the text reminders",
     "unit": "points",
     "answer": 1600,
     "show": "1,600",
     "tol": 0.5,
     "why": "6,000 x 1 x 0.8 / 3"
    },
    {
     "label": "Score of the claim export fix",
     "unit": "points",
     "answer": 1800,
     "show": "1,800",
     "tol": 0.5,
     "why": "900 x 2 x 1 / 1"
    },
    {
     "label": "Score of the referral dashboard",
     "unit": "points",
     "answer": 187.5,
     "show": "187.5",
     "tol": 0.5,
     "why": "1,500 x 0.5 x 0.5 / 2"
    },
    {
     "label": "Score of the portal redesign before the test",
     "unit": "points",
     "answer": 1000,
     "show": "1,000",
     "tol": 0.5,
     "why": "10,000 x 2 x 0.5 / 10"
    },
    {
     "label": "Score of the portal redesign after the test",
     "unit": "points",
     "answer": 2000,
     "show": "2,000",
     "tol": 0.5,
     "why": "10,000 x 2 x 1 / 10. It moves from third to first."
    }
   ],
   "work": "Before the test: claim export fix 1,800, text reminders 1,600, portal redesign 1,000, referral dashboard 187.5.\nAfter the test: portal redesign 2,000, claim export fix 1,800, text reminders 1,600, referral dashboard 187.5.\n\nSay it like this: \"After the test the redesign scores 2,000, just above the claim fix at 1,800. The fix is one person-month and the redesign ten, so I'd do the fix now and start the redesign right after it: the fix is done long before the redesign could ship. The scores are close, so the order is a judgment call, and I'd write the reason down.\"",
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-x1"
   ]
  },
  {
   "id": "gdb-intake-x2",
   "type": "judge",
   "roles": [
    "pm",
    "analyst"
   ],
   "imp": {
    "pm": "more",
    "analyst": "less"
   },
   "topics": [
    "intake"
   ],
   "asks": "gdb-intake analytics#ba-push",
   "title": "Two teams, one electrical architect, the same week",
   "scenario": "You run intake for a pooled team of six data center design architects at a made-up cloud company. On Monday, two build teams ask for the only electrical architect who is free next week. Team North needs its one-line diagram (the drawing of the electrical system from the utility feed down to the racks) signed off for a utility filing due in 8 days; a late filing pushes the utility's review back by about a month. Team South wants a design change for a hall that goes live in 6 weeks, and its director says it is the company's top priority. What do you do?",
   "options": [
    {
     "t": "Ask both teams what a week's wait would cost them. Propose North this week and South next week, with the reason, to the person who owns the priorities; once they agree, confirm the plan and the dates to both teams in writing.",
     "why": "Best. North has a fixed date and loses a month if it misses; South has 6 weeks of room. You decide on cost of delay, the owner of the priorities makes the call, and South gets a firm date instead of a vague later."
    },
    {
     "t": "Give the architect to South, because its director is more senior and called it the company's top priority.",
     "why": "Worst. Rank and volume are not cost of delay. North misses a fixed filing date and loses about a month, while South had weeks to spare."
    },
    {
     "t": "Split the architect's week in half between the two teams, so that neither team is left out.",
     "why": "It sounds fair, but switching between two designs wastes time, and North may still miss its filing. Split only when both halves still meet their dates."
    },
    {
     "t": "Ask the architect to choose, because they know both designs best.",
     "why": "It hands a priority call to the one person both teams will blame. Ask the architect how long each job takes, but the decision belongs to the owner of the priorities."
    },
    {
     "t": "Send both requests to the vice president at once, without a recommendation.",
     "why": "Escalating is right when two directors cannot agree, but without the facts and a recommendation you turn a 10-minute decision into a meeting."
    }
   ],
   "best": 0,
   "worst": 1,
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-intake-x2"
   ]
  },
  {
   "id": "gdb-crm-x1",
   "type": "sql",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "level": "Medium",
   "who": "Revenue operations and CRM roles",
   "title": "Open deals missing a field their stage requires",
   "scenario": "Every open opportunity must have the fields its stage requires, as listed in `stage_rules`. Write a query that returns one row per open opportunity and missing field, with the columns `opp_id`, `account`, `stage` and `missing_field`, sorted by `opp_id` and then `missing_field`. Closed deals (`is_closed = 1`) are out of scope.",
   "exhibit": "opportunities\nopp_id | account | stage | owner | next_step | amount | close_date | is_closed\n101 | Alder Vet | Discovery | Ana | Book a demo | NULL | NULL | 0\n102 | Birch Clinic | Discovery | NULL | NULL | NULL | NULL | 0\n103 | Cedar Animal | Proposal | Ben | Send quote | 12000 | 2027-01-15 | 0\n104 | Dune Pets | Proposal | Ben | NULL | 8000 | NULL | 0\n105 | Elm Hospital | Negotiation | Cruz | Legal review | NULL | 2027-01-30 | 0\n106 | Fir Clinic | Closed Won | Ana | NULL | 15000 | 2026-12-01 | 1\n107 | Gale Vets | Negotiation | NULL | Final call | 20000 | 2027-02-10 | 0\n\nstage_rules\nstage | field\nDiscovery | owner\nDiscovery | next_step\nProposal | owner\nProposal | next_step\nProposal | amount\nProposal | close_date\nNegotiation | owner\nNegotiation | next_step\nNegotiation | amount\nNegotiation | close_date",
   "hint": "Join each open opportunity to the rules for its stage. Then use CASE on the rule's field name to pick that column, and keep the rows where the picked value IS NULL.",
   "checks": [
    {
     "label": "Joins stage_rules to the opportunities",
     "re": "join\\s+stage_rules|stage_rules[\\s\\S]*join"
    },
    {
     "label": "Matches each rule on the stage",
     "re": "\\.stage\\s*=\\s*\\w+\\.stage"
    },
    {
     "label": "Uses CASE to pick the column each rule names",
     "re": "case\\s+\\w*\\.?field|case\\s+when"
    },
    {
     "label": "Tests for missing values with IS NULL",
     "re": "is\\s+null"
    },
    {
     "label": "Leaves out closed deals",
     "re": "is_closed\\s*=\\s*0|is_closed\\s*(<>|!=)\\s*1|not\\s+\\w*\\.?is_closed"
    },
    {
     "label": "Does not compare with = NULL",
     "not": "=\\s*null"
    },
    {
     "label": "Sorts the result",
     "re": "order\\s+by"
    }
   ],
   "model": "SELECT o.opp_id, o.account, o.stage, r.field AS missing_field\nFROM opportunities o\nJOIN stage_rules r ON r.stage = o.stage\nWHERE o.is_closed = 0\n  AND CASE r.field\n        WHEN 'owner'      THEN o.owner\n        WHEN 'next_step'  THEN o.next_step\n        WHEN 'amount'     THEN CAST(o.amount AS TEXT)\n        WHEN 'close_date' THEN CAST(o.close_date AS TEXT)\n      END IS NULL\nORDER BY o.opp_id, missing_field;",
   "result": "opp_id | account | stage | missing_field\n102 | Birch Clinic | Discovery | next_step\n102 | Birch Clinic | Discovery | owner\n104 | Dune Pets | Proposal | close_date\n104 | Dune Pets | Proposal | next_step\n105 | Elm Hospital | Negotiation | amount\n107 | Gale Vets | Negotiation | owner",
   "e": "The join gives one row for each open opportunity and each rule of its stage, 20 rows here, because deal 106 is closed. CASE turns the rule's field name into that column's value, and IS NULL keeps the 6 gaps. In PostgreSQL every CASE branch must have one type, so the model casts the amount and the date to text; SQLite does not mind. Real CRM exports also hold blank text, which is not NULL, so wrap each value in `NULLIF(TRIM(...), '')` there. Because the rules live in a table, a new rule needs no change to the query.",
   "rubric": [
    "Did you leave closed deals out?",
    "Does your query read the rules from the table, so a new rule needs no code change?",
    "Would a blank string in next_step be caught on real data?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-x1"
   ],
   "topics": [
    "crmadmin"
   ]
  },
  {
   "id": "gdb-crm-x2",
   "type": "sql",
   "roles": [
    "analyst",
    "solutions"
   ],
   "imp": {
    "analyst": "more",
    "solutions": "less"
   },
   "level": "Medium",
   "who": "Revenue operations and customer success roles",
   "title": "Contracts ending soon with no renewal opportunity",
   "scenario": "Today is 2026-12-23. List the contracts that end in the next 90 days (from 2026-12-23 through 2027-03-23) and have no renewal opportunity linked to them. A renewal opportunity has `type = 'Renewal'` and names the contract it renews in `renews_contract`. Columns: `contract_id`, `account_id`, `end_date`, `annual_value`, soonest first.",
   "exhibit": "contracts\ncontract_id | account_id | end_date | annual_value\nC1 | A1 | 2027-01-15 | 24000\nC2 | A2 | 2027-02-28 | 18000\nC3 | A3 | 2027-03-20 | 30000\nC4 | A4 | 2027-04-10 | 12000\nC5 | A5 | 2026-12-20 | 9000\nC6 | A6 | 2027-03-01 | 15000\n\nopportunities\nopp_id | account_id | type | renews_contract | stage\nO1 | A1 | Renewal | C1 | Proposal\nO2 | A2 | New Business | NULL | Discovery\nO3 | A3 | Renewal | C0 | Closed Won\nO4 | A4 | Renewal | C4 | Discovery\nO5 | A6 | Renewal | C6 | Negotiation",
   "hint": "Filter the contracts by end date first. Then keep a contract only if no renewal opportunity names it in renews_contract. Matching on the account is the trap.",
   "checks": [
    {
     "label": "Keeps contracts without a match (NOT EXISTS, or LEFT JOIN with IS NULL)",
     "re": "not\\s+exists|is\\s+null"
    },
    {
     "label": "Matches the renewal to the contract, not the account",
     "re": "renews_contract\\s*=\\s*\\w*\\.?contract_id|contract_id\\s*=\\s*\\w*\\.?renews_contract"
    },
    {
     "label": "Counts only renewal opportunities",
     "re": "type\\s*=\\s*'renewal'"
    },
    {
     "label": "Starts the window today",
     "re": "end_date\\s*>=?\\s*'2026-12-23'|end_date\\s+between"
    },
    {
     "label": "Ends the window 90 days out",
     "re": "90|2027-03-23"
    },
    {
     "label": "Avoids NOT IN, which returns nothing if the list holds a NULL",
     "not": "not\\s+in\\s*\\("
    },
    {
     "label": "Sorts by end date",
     "re": "order\\s+by\\s+\\w*\\.?end_date"
    }
   ],
   "model": "SELECT c.contract_id, c.account_id, c.end_date, c.annual_value\nFROM contracts c\nWHERE c.end_date >= '2026-12-23'\n  AND c.end_date <= date('2026-12-23', '+90 days')\n  AND NOT EXISTS (\n        SELECT 1\n        FROM opportunities o\n        WHERE o.type = 'Renewal'\n          AND o.renews_contract = c.contract_id\n      )\nORDER BY c.end_date;",
   "result": "contract_id | account_id | end_date | annual_value\nC2 | A2 | 2027-02-28 | 18000\nC3 | A3 | 2027-03-20 | 30000",
   "e": "C1 and C6 have renewals that name them, C4 ends after 2027-03-23 and C5 has already ended, which leaves C2 and C3. C3 is the trap: account A3 has a renewal, but it renewed an older contract (C0), so a check by account drops C3 and returns only C2. In PostgreSQL write the window end as `DATE '2026-12-23' + 90`; SQLite uses `date('2026-12-23', '+90 days')`.",
   "rubric": [
    "Did you match renewals by contract, not by account?",
    "Does your window include both 2026-12-23 and 2027-03-23?",
    "Would your query still be right if an opportunity had NULL in renews_contract?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-crm-x2"
   ],
   "topics": [
    "crmadmin"
   ]
  },
  {
   "id": "gdb-training-x1",
   "type": "write",
   "roles": [
    "solutions",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "support": "more"
   },
   "topics": [
    "training"
   ],
   "title": "Follow-up note after a training session",
   "scenario": "Yesterday you ran a 45-minute Teams training for 14 staff at Northwind Supply (made up) on paying invoices in your customer portal. Write the follow-up email to the attendees, with their finance manager in copy. Aim for 120 to 220 words.\n\nWhat happened:\n\n- 12 of 14 scheduled a test payment in the practice account. 2 had sign-in problems and left early.\n- Parked question 1: can a customer pay part of an invoice? You checked after the session: yes, partial payments are turned on for their account.\n- Parked question 2: can payment reminders go to a second email address? You don't know yet. The product team will answer by Friday.\n- The recording and a one-page guide are ready to share.\n- The goal agreed with the finance manager: 40% of invoices paid online within 60 days.\n- Your follow-up call is on Thursday, January 14, at 10:00 am Eastern.",
   "checks": [
    {
     "label": "Shares the recording",
     "re": "recording"
    },
    {
     "label": "Shares the guide",
     "re": "guide"
    },
    {
     "label": "Gives one task with a deadline",
     "re": "(this week|by (monday|tuesday|wednesday|thursday|friday)|before (our|the) (call|visit))"
    },
    {
     "label": "Answers the partial payment question",
     "re": "partial"
    },
    {
     "label": "Says when the parked question will be answered",
     "re": "friday"
    },
    {
     "label": "Offers help to the two who left early",
     "re": "(sign-in|sign in|log ?in|left early|missed)"
    },
    {
     "label": "States the goal with its number",
     "re": "40 ?%"
    },
    {
     "label": "Gives the follow-up date",
     "re": "(january 14|jan\\.? 14|thursday)"
    },
    {
     "label": "Length between 100 and 240 words",
     "len": [
      100,
      240
     ]
    }
   ],
   "rubric": [
    "Can someone who missed the session act on it?",
    "Is there exactly one task for this week?",
    "Does every parked question have an answer or a date?",
    "Would the finance manager see the goal and when progress gets checked?"
   ],
   "model": "Subject: Invoice payments training: recording, guide and one task\n\nHi all,\n\nThank you for joining yesterday's session on paying invoices in the portal. Here is everything in one place.\n\n- Recording (45 minutes): [link]. The payment steps start at minute 15.\n- One-page guide: [link].\n\nYour one task this week: by Friday, set up online payment for 2 of your own customers, using the guide.\n\nAnswers to your questions:\n- Can a customer pay part of an invoice? Yes. Partial payments are turned on for your account.\n- Can reminders go to a second email address? I don't know yet. Our product team will answer by Friday, and I'll send you the answer that day.\n\nIf you had sign-in trouble and left early, reply to this email and I'll book 15 minutes with you this week to go through it.\n\nOur goal, agreed with [finance manager], is 40% of invoices paid online within 60 days. We'll look at the first numbers together on our call on Thursday, January 14, at 10:00 am Eastern.\n\nBest regards,\n[Name]",
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-training-x1"
   ]
  },
  {
   "id": "gdb-renewals-x1",
   "type": "calc",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "renewals"
   ],
   "title": "Your new book: retention, next quarter's renewals and whitespace",
   "scenario": "On December 31, 2026, you take over this book of 11 accounts (all made up). Before your first one-on-one, your manager wants three answers: how the book did on retention in 2026, what renews next quarter (January to March 2027), and how much whitespace there is. Every account has Core. List prices for the products a client doesn't own yet: Reports $100 and Payments $150 per seat per year.",
   "exhibit": "Account  ARR Jan 1  ARR Dec 31  Change        Renews      Owns                     Seats\nAspen      120,000     120,000  flat          2027-02-15  Core, Reports              200\nBriar       80,000      96,000  more seats    2027-03-31  Core                       160\nClove       60,000           0  left (June)   none        none                      none\nDahlia     150,000     135,000  fewer seats   2027-06-30  Core, Reports, Payments    225\nEmber       40,000      40,000  flat          2027-01-31  Core                       100\nFlint      200,000     230,000  more seats    2027-09-30  Core, Reports, Payments    300\nGarnet      30,000           0  left (March)  none        none                      none\nHeath       90,000      90,000  flat          2027-04-15  Core, Reports              150\nIndigo      70,000      63,000  lower tier    2027-03-01  Core                       140\nJuno        60,000      72,000  more seats    2027-11-30  Core, Reports              120\nKite          none      50,000  new (July)    2027-07-01  Core                       100",
   "parts": [
    {
     "label": "Gross revenue retention for 2026",
     "unit": "%",
     "answer": 87.56,
     "show": "87.6",
     "tol": 0.1,
     "why": "(900,000 - 90,000 lost to churn - 22,000 lost to contraction) / 900,000. Kite is new this year, so it is left out of both rates."
    },
    {
     "label": "Net revenue retention for 2026",
     "unit": "%",
     "answer": 94,
     "show": "94.0",
     "tol": 0.1,
     "why": "(900,000 - 90,000 - 22,000 + 58,000 expansion) / 900,000 = 846,000 / 900,000. Kite's 50,000 does not count."
    },
    {
     "label": "Accounts that renew next quarter",
     "unit": "accounts",
     "answer": 4,
     "show": "4",
     "tol": 0,
     "why": "Aspen, Briar, Ember and Indigo. Heath renews on April 15, in the quarter after."
    },
    {
     "label": "ARR that renews next quarter",
     "unit": "dollars",
     "answer": 319000,
     "show": "319,000",
     "tol": 0.5,
     "why": "120,000 + 96,000 + 40,000 + 63,000, at today's ARR."
    },
    {
     "label": "Whitespace at list price, current customers",
     "unit": "dollars",
     "answer": 195500,
     "show": "195,500",
     "tol": 0.5,
     "why": "Payments: 970 seats x $150 = $145,500 (all but Dahlia and Flint). Reports: 500 seats x $100 = $50,000 (Briar, Ember, Indigo, Kite). Clove and Garnet left, so they are not whitespace."
    }
   ],
   "work": "Start ARR, Aspen to Juno         900,000\nChurn (Clove, Garnet)            -90,000\nContraction (Dahlia, Indigo)     -22,000\nExpansion (Briar, Flint, Juno)   +58,000\nSame accounts today              846,000\n\nGRR = 788,000 / 900,000 = 87.6%\nNRR = 846,000 / 900,000 = 94.0%\n\nSay it like this: \"The book kept 87.6% of its revenue before upsell and 94% after it, so it shrank this year, mostly because two customers left. Next quarter 4 accounts with $319,000 renew. I'm meeting Indigo first, because it already moved to a lower tier, then Aspen, the largest of the four. Whitespace is $195,500 at list price, three quarters of it Payments. I'll qualify the biggest gaps before anyone calls them pipeline.\"",
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-x1"
   ]
  },
  {
   "id": "gdb-renewals-x2",
   "type": "judge",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "renewals"
   ],
   "title": "Your champion leaves 60 days before the renewal",
   "scenario": "You are the CSM for Harbor Logistics (made up): $180,000 a year, renewing in 60 days, usage steady. This morning your champion, the operations director who bought the product and runs your monthly calls, wrote that Friday is their last day; they are moving to another company. You met the CFO, who signs, once, a year ago.",
   "options": [
    {
     "t": "Ask the champion today for a handover meeting this week, then meet the new owner and CFO.",
     "why": "Best. It uses the champion's last days to hand over the relationship, brings in the person who signs while there is still time, and shows them results before a price talk. Bring a one-page results summary and the renewal steps, and pass the champion's new company to sales as a possible lead."
    },
    {
     "t": "Send the renewal quote to the CFO today, so that it is signed before anything else changes.",
     "why": "A quote to someone you met once, with no recent proof of value, invites a delay or a look at other vendors."
    },
    {
     "t": "Wait until the customer names a new contact; telling you is their job.",
     "why": "Least effective. With 60 days left, weeks of silence leave no time to rebuild the relationship before the renewal."
    },
    {
     "t": "Offer the CFO a 15% discount for an early signature, to lock in the renewal.",
     "why": "A discount before you know whether there is any risk gives away revenue and net retention, and it builds no relationship with the new owner."
    }
   ],
   "best": 0,
   "worst": 2,
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-renewals-x2"
   ]
  },
  {
   "id": "gdb-legacy-x1",
   "type": "sql",
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more"
   },
   "topics": [
    "legacymove"
   ],
   "topic": "legacymove",
   "level": "Medium",
   "who": "Implementation analyst or data engineer, after a test load",
   "title": "Find every claim the migration got wrong",
   "scenario": "A test load moved claims from a legacy platform into the new one. The vendor's sign-off report compares row counts by client: Acme 3 and 3, Birch 3 and 3, Cedar 1 and 2. They want to sign off Acme and Birch today. Write one query that lists every claim where the two tables disagree, with a label: `missing in new`, `extra in new`, `duplicated in new` or `amount differs`. Columns: `claim_id`, `problem`, `paid_old`, `paid_new` (totals per claim, in cents).",
   "exhibit": "legacy_claims: the old platform\nclaim_id | client | paid_cents\nC101     | Acme   | 12000\nC102     | Acme   | 8050\nC103     | Acme   | 30000\nC104     | Birch  | 4500\nC105     | Birch  | 21000\nC106     | Birch  | 9999\nC107     | Cedar  | 1500\n\nnew_claims: after the test load\nclaim_id | client | paid_cents\nC101     | Acme   | 12000\nC102     | Acme   | 8050\nC102     | Acme   | 8050\nC104     | Birch  | 4500\nC105     | Birch  | 20100\nC106     | Birch  | 9999\nC107     | Cedar  | 1500\nC108     | Cedar  | 6000",
   "hint": "Bring each table to one row per claim, with a count and a sum. Then keep the claims of both sides, matched or not, and say what is wrong with each.",
   "checks": [
    {
     "label": "Brings each side to one row per claim before joining (`GROUP BY claim_id`)",
     "re": "group\\s+by\\s+(\\w+\\.)?claim_id"
    },
    {
     "label": "Keeps claims found on only one side (`FULL OUTER JOIN`, or two queries joined with `UNION`)",
     "re": "full\\s+(outer\\s+)?join|union"
    },
    {
     "label": "Counts the rows per claim, to catch duplicates",
     "re": "count\\s*\\(\\s*\\*?\\s*\\)|count\\s*\\(\\s*\\w"
    },
    {
     "label": "Adds up the amount per claim",
     "re": "sum\\s*\\(\\s*(\\w+\\.)?paid_cents\\s*\\)"
    },
    {
     "label": "Shows the claim number when one side is missing (`COALESCE`)",
     "re": "coalesce\\s*\\(\\s*\\w+\\.claim_id"
    },
    {
     "label": "Labels each problem with `CASE`",
     "re": "case\\s+when"
    }
   ],
   "model": "WITH o AS (\n  SELECT claim_id, COUNT(*) AS n_old, SUM(paid_cents) AS paid_old\n  FROM legacy_claims\n  GROUP BY claim_id\n), n AS (\n  SELECT claim_id, COUNT(*) AS n_new, SUM(paid_cents) AS paid_new\n  FROM new_claims\n  GROUP BY claim_id\n)\nSELECT COALESCE(o.claim_id, n.claim_id) AS claim_id,\n       CASE\n         WHEN n.claim_id IS NULL THEN 'missing in new'\n         WHEN o.claim_id IS NULL THEN 'extra in new'\n         WHEN n.n_new > o.n_old THEN 'duplicated in new'\n         ELSE 'amount differs'\n       END AS problem,\n       o.paid_old,\n       n.paid_new\nFROM o\nFULL OUTER JOIN n ON n.claim_id = o.claim_id\nWHERE o.claim_id IS NULL\n   OR n.claim_id IS NULL\n   OR o.n_old <> n.n_new\n   OR o.paid_old <> n.paid_new\nORDER BY claim_id;",
   "result": "claim_id | problem | paid_old | paid_new\nC102 | duplicated in new | 8050 | 16100\nC103 | missing in new | 30000 | (null)\nC105 | amount differs | 21000 | 20100\nC108 | extra in new | (null) | 6000",
   "e": "Acme's counts match only because the duplicated C102 hides the missing C103: Acme's total falls from 50,050 cents to 28,100. Birch's counts match too, but C105 lost 900 cents, the kind of error a misread digit makes. So neither client can be signed off on counts. Grouping before the join matters: joined row by row, C102's two new rows would each pair with its one old row and look like two good matches. Whole cents compare exactly, which is also how COBOL keeps money, with an implied decimal point.",
   "rubric": [
    "Did you check counts and sums, and can you say why counts alone would have passed Acme?",
    "Would your query still flag C102 if the duplicate had a different amount?",
    "How would you run this on 40 million claims? (Compare counts and sums by client and month first, then look inside the groups that differ.)"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-x1"
   ]
  },
  {
   "id": "gdb-legacy-x2",
   "type": "script",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "less"
   },
   "topics": [
    "legacymove"
   ],
   "area": "Python",
   "level": "Medium",
   "title": "Decode a mainframe claim record",
   "scenario": "A legacy claims system sends fixed-length records of 24 bytes in EBCDIC (code page 037), laid out by the copybook in the exhibit. Write `decode(rec)`, which takes the 24 bytes of one record and returns a dict with `claim_id`, `last_name` (trailing spaces removed), `paid` (an exact `Decimal`) and `units` (an `int`). Use only the standard library, and fail loudly on any record of the wrong length or a field that is not packed decimal. Print the decoded records.",
   "exhibit": "Copybook\n       01  CLAIM-REC.\n           05  CLAIM-ID       PIC X(8).\n           05  PATIENT-LAST   PIC X(10).\n           05  PAID-AMT       PIC S9(5)V99 COMP-3.\n           05  UNITS          PIC S9(3)    COMP-3.\n\nTwo records, as hex (the file was sent in binary mode)\nc3f0f0f0f4f4f7f1c7c1d9c3c9c1404040400123456c012c\nc3f0f0f0f4f4f7f2d67dd5c5c9d3404040400007500d001d",
   "hint": "Text fields: slice the bytes and decode them with `cp037`. Packed fields: each byte holds two digits (`byte >> 4` and `byte & 0x0F`), and the last half byte is the sign. V99 means 2 implied decimal places.",
   "checks": [
    {
     "label": "Decodes the text fields with an EBCDIC code page (`cp037`, `cp500` or `cp1140`)",
     "re": "cp0?37|cp500|cp1140|ibm0?37|ebcdic[-_]cp"
    },
    {
     "label": "Splits each byte into two half bytes (shift and mask, `divmod` or `.hex()`)",
     "re": ">>\\s*4|&\\s*0x0?f\\b|divmod\\s*\\(|\\.hex\\s*\\("
    },
    {
     "label": "Treats a sign half byte of D (or B) as negative",
     "re": "0x0?[bd]\\b|['\"][bd]['\"]"
    },
    {
     "label": "Keeps money exact with `Decimal`",
     "re": "\\bdecimal\\s*\\("
    },
    {
     "label": "Applies the 2 implied decimal places",
     "re": "scaleb|/\\s*100\\b|10\\s*\\*\\*\\s*-?\\d|quantize|scale\\s*=\\s*2"
    },
    {
     "label": "Checks the record length",
     "re": "len\\s*\\("
    },
    {
     "label": "Trims the trailing spaces of the name",
     "re": "rstrip|strip\\s*\\("
    },
    {
     "label": "Does not turn money into a float",
     "not": "\\bfloat\\s*\\("
    }
   ],
   "model": "from decimal import Decimal\n\nRECORD_LEN = 24\n\n\ndef unpack_comp3(b, scale=0):\n    # Two digits per byte; the last half byte is the sign.\n    digits = []\n    for byte in b[:-1]:\n        digits += [byte >> 4, byte & 0x0F]\n    digits.append(b[-1] >> 4)\n    sign = b[-1] & 0x0F\n    if any(d > 9 for d in digits) or sign < 0x0A:\n        raise ValueError(\"not packed decimal: \" + b.hex())\n    n = int(\"\".join(str(d) for d in digits))\n    if sign in (0x0B, 0x0D):\n        n = -n\n    # The V in the PIC clause: shift the point, store nothing.\n    return Decimal(n).scaleb(-scale)\n\n\ndef decode(rec):\n    if len(rec) != RECORD_LEN:\n        raise ValueError(\"expected %d bytes, got %d\" % (RECORD_LEN, len(rec)))\n    return {\n        \"claim_id\": rec[0:8].decode(\"cp037\"),\n        \"last_name\": rec[8:18].decode(\"cp037\").rstrip(),\n        \"paid\": unpack_comp3(rec[18:22], scale=2),\n        \"units\": int(unpack_comp3(rec[22:24])),\n    }\n\n\ndata = bytes.fromhex(\n    \"c3f0f0f0f4f4f7f1c7c1d9c3c9c1404040400123456c012c\"\n    \"c3f0f0f0f4f4f7f2d67dd5c5c9d3404040400007500d001d\"\n)\nfor i in range(0, len(data), RECORD_LEN):\n    print(decode(data[i:i + RECORD_LEN]))",
   "result": "{'claim_id': 'C0004471', 'last_name': 'GARCIA', 'paid': Decimal('1234.56'), 'units': 12}\n{'claim_id': 'C0004472', 'last_name': \"O'NEIL\", 'paid': Decimal('-75.00'), 'units': -1}",
   "e": "The packed field `01 23 45 6C` splits into the digits 0123456 and the sign C, so it is +1234.56 once the 2 implied decimals are applied, and `00 07 50 0D` is -75.00. Decoding the whole record as text would turn those bytes into junk characters, and `float` can lose cents on large sums. Checking the sign half byte is also a cheap test that you are reading the right layout: a header record read with the detail layout usually fails it.",
   "rubric": [
    "What does your code do with a sign half byte of F, and why is that right for an unsigned field?",
    "How would you change it for a file whose records start with a 4-byte RDW (record descriptor word)?",
    "Where would you write down which code page you used, so that the next person can check it?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-legacy-x2"
   ]
  },
  {
   "id": "gdb-events-x1",
   "type": "sql",
   "roles": [
    "analyst",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "bi-ae": "more"
   },
   "topics": [
    "events"
   ],
   "topic": "events",
   "level": "Medium",
   "who": "Data and BI analysts",
   "title": "Find events missing a required property or fired twice",
   "scenario": "The `events` table holds raw sign-up events, with their properties as JSON text, and `required_props` lists the properties the tracking plan requires for each event name. Return every event that breaks the plan in one of two ways: a required property is missing or empty, or the same user sent the same event name again less than 1 second after the previous one. Columns: `event_id`, `user_id`, `event_name`, `problem`, sorted by event_id.",
   "exhibit": "events\nevent_id | user_id | event_name | event_ts | properties\n101 | u1 | Signup Form Submitted | 2026-12-01 10:00:00.120 | {\"method\":\"email\"}\n102 | u1 | Account Created | 2026-12-01 10:01:05.400 | {\"method\":\"email\",\"plan\":\"free\"}\n103 | u1 | Account Created | 2026-12-01 10:01:05.950 | {\"method\":\"email\",\"plan\":\"free\"}\n104 | u2 | Signup Form Submitted | 2026-12-01 11:20:00.000 | {\"method\":\"google\"}\n105 | u2 | Account Created | 2026-12-01 11:21:30.000 | {\"plan\":\"free\"}\n106 | u3 | Signup Form Submitted | 2026-12-01 12:00:00.000 | {\"method\":\"\"}\n107 | u3 | Account Created | 2026-12-01 12:00:41.000 | {\"method\":\"email\",\"plan\":\"pro\"}\n108 | u3 | Account Created | 2026-12-01 12:00:44.500 | {\"method\":\"email\",\"plan\":\"pro\"}\n109 | u4 | account_created | 2026-12-01 13:05:00.000 | {\"method\":\"email\",\"plan\":\"free\"}\n110 | u4 | Email Verified | 2026-12-01 13:07:10.000 | {}\n\nrequired_props\nevent_name | prop\nSignup Form Submitted | method\nAccount Created | method\nAccount Created | plan",
   "hint": "Read a property with json_extract. For repeats, LAG gives the previous time within each user and event name, and a julianday difference times 86400 is seconds.",
   "checks": [
    {
     "label": "Reads the property from the JSON (`json_extract`)",
     "re": "json_extract"
    },
    {
     "label": "Treats an empty value as missing",
     "re": "nullif\\s*\\(|=\\s*''|length\\s*\\(|trim\\s*\\("
    },
    {
     "label": "Joins each event to its required properties",
     "re": "join\\s+required_props"
    },
    {
     "label": "Takes the previous time within each user and event name",
     "re": "lag\\s*\\([^)]*\\)\\s*over\\s*\\(\\s*partition\\s+by\\s+(\\w*\\.?user_id\\s*,\\s*\\w*\\.?event_name|\\w*\\.?event_name\\s*,\\s*\\w*\\.?user_id)"
    },
    {
     "label": "Measures the gap in seconds",
     "re": "86400|subsec"
    },
    {
     "label": "Puts both kinds of fault in one result",
     "re": "union"
    }
   ],
   "model": "WITH missing AS (\n  SELECT e.event_id, e.user_id, e.event_name, 'missing ' || r.prop AS problem\n  FROM events e\n  JOIN required_props r ON r.event_name = e.event_name\n  WHERE NULLIF(TRIM(json_extract(e.properties, '$.' || r.prop)), '') IS NULL\n),\nordered AS (\n  SELECT event_id, user_id, event_name, event_ts,\n         LAG(event_ts) OVER (PARTITION BY user_id, event_name ORDER BY event_ts) AS prev_ts\n  FROM events\n),\nrepeats AS (\n  SELECT event_id, user_id, event_name, 'fired again within 1 second' AS problem\n  FROM ordered\n  WHERE prev_ts IS NOT NULL\n    AND (julianday(event_ts) - julianday(prev_ts)) * 86400 < 1\n)\nSELECT * FROM missing\nUNION ALL\nSELECT * FROM repeats\nORDER BY event_id;",
   "result": "event_id | user_id | event_name | problem\n103 | u1 | Account Created | fired again within 1 second\n105 | u2 | Account Created | missing method\n106 | u3 | Signup Form Submitted | missing method",
   "e": "Event 103 came 0.55 seconds after 102 for the same user and name: a double send. Event 108 came 3.5 seconds after 107, so it passes the 1-second rule but deserves a second look. Event 105 has no `method` at all and 106 has an empty one; `json_extract(...) IS NULL` alone finds only 105, which is why the model wraps it in `NULLIF(TRIM(...), '')`. Event 109, `account_created`, matches no plan entry, so neither check sees it: an anti-join to the plan's full list of event names would.",
   "rubric": [
    "Does your query count an empty string as missing?",
    "Did you compare only events of the same user and the same name?",
    "Which faulty event does neither check find, and which check would?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-events-x1"
   ]
  },
  {
   "id": "gdb-attrib-x1",
   "type": "sql",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "topics": [
    "attribution"
   ],
   "topic": "attribution",
   "level": "Medium",
   "who": "Data and revenue operations analysts",
   "title": "Credit per channel under first touch, last touch and linear",
   "scenario": "Each deal has an amount and the time it was created, and `touches` lists the marketing touches on each deal. Credit every deal's amount by three rules: first touch (all to the earliest touch), last touch (all to the latest touch) and linear (an equal share to each touch). Count only touches before the deal was created. Return one row per channel with the columns `channel`, `first_touch`, `last_touch` and `linear`, sorted by channel, with linear rounded to 2 decimals.",
   "exhibit": "deals\ndeal_id | created_at | amount\nD1 | 2026-10-30 17:00 | 60000\nD2 | 2026-10-21 09:00 | 25000\nD3 | 2026-11-03 12:00 | 9000\n\ntouches\ntouch_id | deal_id | touch_ts | channel\n1 | D1 | 2026-10-01 09:00 | paid_social\n2 | D1 | 2026-10-09 14:00 | webinar\n3 | D1 | 2026-10-22 10:30 | email\n4 | D1 | 2026-10-30 16:45 | direct\n5 | D2 | 2026-10-05 11:00 | paid_search\n6 | D2 | 2026-10-12 08:15 | email\n7 | D2 | 2026-10-20 13:40 | paid_search\n8 | D2 | 2026-10-28 15:00 | email\n9 | D3 | 2026-11-02 10:00 | partner",
   "hint": "Number each deal's touches from both ends with ROW_NUMBER, count them with COUNT(*) OVER, then sum per channel.",
   "checks": [
    {
     "label": "Numbers the touches of each deal with a window function",
     "re": "row_number\\s*\\(\\s*\\)\\s*over\\s*\\(\\s*partition\\s+by"
    },
    {
     "label": "Orders newest first to find the last touch (`DESC`)",
     "re": "order\\s+by[^)]*desc"
    },
    {
     "label": "Counts the touches of each deal for the linear share",
     "re": "count\\s*\\(\\s*\\*\\s*\\)\\s*over\\s*\\(\\s*partition\\s+by"
    },
    {
     "label": "Keeps only touches before the deal was created",
     "re": "touch_ts\\s*<=?\\s*\\w*\\.?created_at|created_at\\s*>=?\\s*\\w*\\.?touch_ts"
    },
    {
     "label": "Avoids integer division in the linear share",
     "re": "1\\.0\\s*\\*|\\*\\s*1\\.0|cast\\s*\\(|/\\s*1\\.0|\\breal\\b"
    },
    {
     "label": "Groups by channel",
     "re": "group\\s+by\\s+\\w*\\.?channel"
    }
   ],
   "model": "WITH t AS (\n  SELECT x.channel, d.amount,\n         ROW_NUMBER() OVER (PARTITION BY x.deal_id ORDER BY x.touch_ts, x.touch_id) AS n_first,\n         ROW_NUMBER() OVER (PARTITION BY x.deal_id ORDER BY x.touch_ts DESC, x.touch_id DESC) AS n_last,\n         COUNT(*) OVER (PARTITION BY x.deal_id) AS n_touches\n  FROM touches x\n  JOIN deals d ON d.deal_id = x.deal_id\n  WHERE x.touch_ts < d.created_at\n)\nSELECT channel,\n       SUM(CASE WHEN n_first = 1 THEN amount ELSE 0 END) AS first_touch,\n       SUM(CASE WHEN n_last = 1 THEN amount ELSE 0 END) AS last_touch,\n       ROUND(SUM(1.0 * amount / n_touches), 2) AS linear\nFROM t\nGROUP BY channel\nORDER BY channel;",
   "result": "channel | first_touch | last_touch | linear\ndirect | 0 | 60000 | 15000.0\nemail | 0 | 0 | 23333.33\npaid_search | 25000 | 25000 | 16666.67\npaid_social | 60000 | 0 | 15000.0\npartner | 9000 | 9000 | 9000.0\nwebinar | 0 | 0 | 15000.0",
   "e": "Touch 8 (D2's email on 2026-10-28) came after D2 was created on 2026-10-21, so it is left out: D2's last touch is paid search, and its linear share is $25,000 / 3 = $8,333.33 a touch. Without that filter, email takes D2's last-touch credit. `1.0 *` stops integer division, which would cut email to 23333 and lose $1 across the table. Each model's column adds up to $94,000, the total of the 3 deals: run that check before you share the numbers.",
   "rubric": [
    "Does each model's column add up to the total of all deals?",
    "Did you leave out touches that came after the deal was created?",
    "What happens in your query if two touches on one deal have the same time?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-attrib-x1"
   ]
  },
  {
   "id": "gdb-snowflake-x1",
   "type": "debug",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "topics": [
    "snowflake"
   ],
   "title": "The share is a day behind",
   "area": "Data shares",
   "scenario": "Your company shares a `trades` table with a fund through a Snowflake listing. Your account is in AWS US East and the fund's is in AWS Europe, so Cross-Cloud Auto-Fulfillment copies the data every 6 hours. On 2026-12-22 at 15:00 UTC the fund writes: \"December 21 is short and December 22 is empty.\" You pull the numbers in the exhibit. What is wrong, and what do you do?",
   "exhibit": "Rows by trade_date (UTC), in your account\ntrade_date | rows\n2026-12-19 | 1,204,118\n2026-12-20 | 1,198,442\n2026-12-21 | 1,187,905\n2026-12-22 | 640,233\n\nRows by trade_date (UTC), as the fund counted them\ntrade_date | rows\n2026-12-19 | 1,204,118\n2026-12-20 | 1,198,442\n2026-12-21 | 297,416\n2026-12-22 | 0\n\nRefresh history for the fund's region (simplified)\nstarted (UTC)    | state\n2026-12-21 06:00 | SUCCEEDED\n2026-12-21 12:00 | FAILED\n2026-12-21 18:00 | FAILED\n2026-12-22 00:00 | FAILED\n2026-12-22 06:00 | FAILED\n2026-12-22 12:00 | FAILED",
   "options": [
    {
     "t": "The fund counts by its local date in Europe, which moves rows into the wrong days. Ask them to group by the UTC date, and the numbers will match.",
     "why": "A time zone moves a few hours of rows between neighboring days; it cannot empty a whole day or remove about 890,000 rows. The fund already counted by UTC date."
    },
    {
     "t": "Your own pipeline is late and December 22 is not loaded yet. Wait for the nightly load, and the share will catch up by itself.",
     "why": "Your account shows December 21 complete and December 22 filling up, so the source is current. The copy to Europe is what stopped."
    },
    {
     "t": "Refreshes into the fund's region have failed since 12:00 UTC on December 21, so its copy stops at 06:00. Fix that, refresh, and tell the fund.",
     "why": "Right. December 19 and 20 match exactly, December 21 holds about a quarter of a day (6 of 24 hours), and nothing after. That is the shape of a copy that stopped at 06:00. Read LISTING_REFRESH_HISTORY and the daily failure email for the cause, and give the fund times and counts once it is fixed."
    },
    {
     "t": "A secure view filter is hiding the fund's rows. Check that the mapping table holds the fund's account locator.",
     "why": "A filter would cut rows on every day, but December 19 and 20 match exactly. The fund's rows are not filtered."
    }
   ],
   "a": 2,
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-snowflake-x1"
   ]
  },
  {
   "id": "gdb-signals-x1",
   "type": "case",
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "title": "Is the usage signal worth a seller's time?",
   "scenario": "A developer platform wants sellers to call accounts whose API calls grew 3 weeks in a row on 2 or more keys. You tested the rule on last year's accounts, then ran a live test this quarter: of 400 flagged accounts, a random 200 got a seller's call and 200 were held out. All numbers are made up.",
   "exhibit": "Last year: accounts with a first successful call\n                        accounts   paid within 90 days\nAll                     4,000      200\nFlagged by the rule       300      105\n\nThis quarter: flagged accounts, split at random\n                        accounts   paid within 90 days\nCalled by a seller        200       56\nHeld out                  200       40",
   "steps": [
    {
     "q": "Last year, what share of all accounts paid within 90 days?",
     "unit": "%",
     "a": 5,
     "how": "200 / 4,000 = 5%. This is the base rate."
    },
    {
     "q": "Last year, what share of flagged accounts paid?",
     "unit": "%",
     "a": 35,
     "how": "105 / 300 = 35%, 7 times the base rate."
    },
    {
     "q": "What share of all paying accounts did the rule flag?",
     "unit": "%",
     "a": 52.5,
     "how": "105 / 200 = 52.5%. The rule finds about half of the buyers."
    },
    {
     "q": "This quarter, how many more accounts paid per 100 called than per 100 held out?",
     "a": 8,
     "how": "Called: 56 / 200 = 28%. Held out: 40 / 200 = 20%. The difference is 8 per 100."
    },
    {
     "q": "Sales wants credit for all 56 paying accounts that got a call. What do you report?",
     "options": [
      "All 56: they paid after the call",
      "About 16: 8 extra per 100, on 200 accounts",
      "None: held-out accounts paid too"
     ],
     "a": 1,
     "how": "Only the difference over the holdout group comes from the calls: 8 per 100 x 200 = 16. The other 40 would have paid anyway, as the held-out group shows."
    },
    {
     "q": "Each call costs $150 of seller time, and each paying account brings $2,000 in its first year. What do the calls add in the first year, after their cost?",
     "pre": "$",
     "a": 2000,
     "how": "16 extra paying accounts x $2,000 = $32,000. 200 calls x $150 = $30,000. $32,000 less $30,000 leaves $2,000."
    }
   ],
   "model": "The rule is a good filter: flagged accounts paid at 35% against a 5% base rate, and it finds about half of all buyers. The calls added less than it looks. Called accounts paid at 28% against 20% for the held-out ones, so the calls added about 16 paying accounts out of 200, not 56. With 200 accounts a side, a gap this size could still be chance (p is about 0.06). At $150 a call and $2,000 of first-year revenue, that is $32,000 for $30,000 of seller time, close to break-even in the first year.\n\nRecommendation: keep the rule, send flagged accounts a self-serve offer first, keep sellers for the largest accounts, and keep a holdout group to measure it again next quarter.",
   "rubric": [
    "Did you separate how well the rule finds buyers from what the calls added?",
    "Did you credit only the difference over the holdout group?",
    "Did you end with one recommendation and its number?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-signals-x1"
   ],
   "topics": [
    "salesops"
   ]
  },
  {
   "id": "gdb-hrdata-x1",
   "type": "sql",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "title": "Time to fill, offer acceptance and aging by team",
   "scenario": "A made-up company's recruiting data, read on 2026-12-01. Return one row per team with: the average days to fill (filled requisitions only), offers extended, offers accepted, offers pending, offer acceptance as offers accepted divided by offers extended (a percent with one decimal), open requisitions, and their average age in days on 2026-12-01. Leave cancelled requisitions out of the aging. Before you write, say what one row is in each table.",
   "exhibit": "requisitions: one row per job requisition (made up)\nreq_id | team    | opened_on  | status    | filled_on\nR1     | Revenue | 2026-08-03 | filled    | 2026-09-14\nR2     | Revenue | 2026-08-17 | filled    | 2026-10-19\nR3     | Revenue | 2026-09-21 | open      |\nR4     | Finance | 2026-07-06 | filled    | 2026-08-31\nR5     | Finance | 2026-10-05 | cancelled |\nR6     | Finance | 2026-10-19 | open      |\nR7     | Finance | 2026-11-02 | open      |\n\noffers: one row per offer extended\noffer_id | req_id | extended_on | outcome\nO1       | R1     | 2026-09-01  | accepted\nO2       | R2     | 2026-09-28  | declined\nO3       | R2     | 2026-10-09  | accepted\nO4       | R4     | 2026-08-14  | accepted\nO5       | R6     | 2026-11-24  | pending\nO6       | R3     | 2026-11-10  | declined\nO7       | R7     | 2026-11-20  | declined\n\nAn empty filled_on is NULL.",
   "hint": "R2 has two offers. What happens to its 63 days if you join offers before you average time to fill?",
   "checks": [
    {
     "label": "Measures time to fill from the opening date to the filled date",
     "re": "julianday\\s*\\(\\s*(\\w+\\.)?filled_on\\s*\\)\\s*-\\s*julianday\\s*\\(\\s*(\\w+\\.)?opened_on"
    },
    {
     "label": "Uses only filled requisitions for time to fill",
     "re": "status\\s*=\\s*'filled'|filled_on\\s+is\\s+not\\s+null"
    },
    {
     "label": "Ages only open requisitions, so cancelled ones stay out",
     "re": "status\\s*=\\s*'open'|status\\s*(<>|!=)\\s*'cancelled'|status\\s+not\\s+in"
    },
    {
     "label": "Ages requisitions to the report date, not to today",
     "re": "2026-12-01"
    },
    {
     "label": "Divides accepted offers by offers extended, as a decimal",
     "re": "100\\.0|1\\.0|cast\\s*\\("
    },
    {
     "label": "Keeps every team, even one with no offers or no open requisitions",
     "re": "left\\s+(outer\\s+)?join"
    }
   ],
   "model": "WITH teams AS (\n  SELECT DISTINCT team FROM requisitions\n),\nfill AS (\n  SELECT team,\n         ROUND(AVG(julianday(filled_on) - julianday(opened_on)), 1) AS avg_days_to_fill\n  FROM requisitions\n  WHERE status = 'filled'\n  GROUP BY team\n),\noffer_counts AS (\n  SELECT r.team,\n         COUNT(*)                     AS extended,\n         SUM(o.outcome = 'accepted')  AS accepted,\n         SUM(o.outcome = 'pending')   AS pending\n  FROM offers o\n  JOIN requisitions r ON r.req_id = o.req_id\n  GROUP BY r.team\n),\naging AS (\n  SELECT team,\n         COUNT(*) AS open_reqs,\n         ROUND(AVG(julianday('2026-12-01') - julianday(opened_on)), 1) AS avg_days_open\n  FROM requisitions\n  WHERE status = 'open'\n  GROUP BY team\n)\nSELECT t.team,\n       f.avg_days_to_fill,\n       o.extended,\n       o.accepted,\n       o.pending,\n       ROUND(100.0 * o.accepted / o.extended, 1) AS acceptance_pct,\n       a.open_reqs,\n       a.avg_days_open\nFROM teams t\nLEFT JOIN fill f         ON f.team = t.team\nLEFT JOIN offer_counts o ON o.team = t.team\nLEFT JOIN aging a        ON a.team = t.team\nORDER BY t.team;",
   "result": "team | avg_days_to_fill | extended | accepted | pending | acceptance_pct | open_reqs | avg_days_open\nFinance | 56.0 | 3 | 1 | 1 | 33.3 | 2 | 36.0\nRevenue | 52.5 | 4 | 2 | 0 | 50.0 | 1 | 71.0",
   "e": "Aggregate each table at its own grain before you join. Join offers first and R2, with two offers, counts its 63 days twice, so Revenue's time to fill reads 56.0 instead of 52.5. Finance's acceptance is 1 of 3, 33.3%, because the pending offer stays in the denominator; say so, since it becomes 66.7% if that candidate accepts. Filtering the aging on an empty filled_on pulls in the cancelled R5 and gives Finance 43.0 days instead of 36.0.",
   "rubric": [
    "Did you say what one row is in each table before you wrote?",
    "Did you check Revenue's 52.5 days by hand: 42 for R1 and 63 for R2?",
    "Did you show the pending offer next to the acceptance rate?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-hrdata-x1"
   ],
   "topics": [
    "hrdata"
   ]
  },
  {
   "id": "gdb-tte-x1",
   "type": "sql",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "title": "Return within 1 year, counting only people with a full year",
   "scenario": "A made-up state's releases. Return data is complete through the date in `asof`. Return one row with: people released, people back within 365 days, that naive rate, people with a full year of follow-up, those of them back within 365 days, and that rate. Show rates as percents with one decimal. Before you write, say which people can show a 1-year return.",
   "exhibit": "releases: one row per release (made up)\nperson_id | release_date | return_date\nP01       | 2024-11-04   | 2025-03-10\nP02       | 2024-12-15   |\nP03       | 2025-01-20   | 2026-02-02\nP04       | 2025-02-11   |\nP05       | 2025-03-03   | 2025-08-19\nP06       | 2025-04-28   |\nP07       | 2025-06-30   | 2026-05-01\nP08       | 2025-08-14   |\nP09       | 2025-10-01   | 2026-01-15\nP10       | 2025-12-09   |\nP11       | 2026-02-23   |\nP12       | 2026-04-06   |\n\nasof: one row, the last day the return data is complete\nas_of\n2026-06-30\n\nAn empty return_date is NULL: no return recorded.",
   "hint": "P09 came back after 106 days but was released less than a year before the data date. Which of your two rates counts P09?",
   "checks": [
    {
     "label": "Counts a return only within 365 days of release",
     "re": "365"
    },
    {
     "label": "Measures follow-up to the data date, not to today",
     "re": "as_of|2026-06-30|2025-06-30"
    },
    {
     "label": "Treats an empty return date as no return",
     "re": "is\\s+(not\\s+)?null|coalesce|ifnull"
    },
    {
     "label": "Uses decimal division for the rates",
     "re": "100\\.0|1\\.0|cast\\s*\\(|real"
    },
    {
     "label": "Does not drop the people who have not returned",
     "not": "where\\s+(\\w+\\.)?return_date\\s+is\\s+not\\s+null"
    },
    {
     "label": "Does not use today's date",
     "not": "'now'|current_date"
    }
   ],
   "model": "WITH r AS (\n  SELECT p.person_id,\n         CASE WHEN p.return_date IS NOT NULL\n               AND julianday(p.return_date) - julianday(p.release_date) <= 365\n              THEN 1 ELSE 0 END AS back_in_1y,\n         CASE WHEN julianday(a.as_of) - julianday(p.release_date) >= 365\n              THEN 1 ELSE 0 END AS full_year\n  FROM releases p\n  CROSS JOIN asof a\n)\nSELECT COUNT(*)                                        AS released,\n       SUM(back_in_1y)                                 AS back_any,\n       ROUND(100.0 * SUM(back_in_1y) / COUNT(*), 1)    AS naive_pct,\n       SUM(full_year)                                  AS full_year,\n       SUM(back_in_1y * full_year)                     AS back_full,\n       ROUND(100.0 * SUM(back_in_1y * full_year)\n                   / SUM(full_year), 1)                AS full_year_pct\nFROM r;",
   "result": "released | back_any | naive_pct | full_year | back_full | full_year_pct\n12 | 4 | 33.3 | 7 | 3 | 42.9",
   "e": "The naive rate, 4 of 12 or 33.3%, counts P08, P10, P11 and P12 as 'did not return', but they were released less than a year before 2026-06-30 and have not had the time. Only P01 to P07 have a full year (P07 exactly 365 days), and 3 of those 7 returned within 365 days: 42.9%. P03 came back on day 378, so it is not a 1-year return. Dropping recent people from the denominator while keeping P09's quick return would give 4 of 7, or 57.1%, which is too high.",
   "rubric": [
    "Did you say which people can show a 1-year return before you wrote?",
    "Did you report how many people the full-year rule left out (5 here)?",
    "Did you check P03 (back on day 378) and P07 (exactly 365 days of follow-up) by hand?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-x1"
   ],
   "topics": [
    "timetoevent"
   ]
  },
  {
   "id": "gdb-tte-x2",
   "type": "calc",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "title": "A two-step Kaplan-Meier curve",
   "scenario": "A pilot follows 20 people released in early 2026 (made up). By the data date:\n\n- In month 2 after release, 3 people returned.\n- In month 3, the data for 4 other people ends with no return, because they were released last.\n- In month 5, 2 of the people still being watched returned.\n- Everyone else is still out.\n\nWork out the Kaplan-Meier curve, then compare it with the plain share.",
   "parts": [
    {
     "label": "Share still out after month 2",
     "unit": "percent",
     "answer": 85,
     "show": "85%",
     "tol": 0.1,
     "why": "17 of the 20 at risk stayed out."
    },
    {
     "label": "People at risk just before month 5",
     "unit": "people",
     "answer": 13,
     "show": "13",
     "tol": 0.5,
     "why": "20 minus 3 returns minus 4 censored."
    },
    {
     "label": "Kaplan-Meier share still out after month 5",
     "unit": "percent",
     "answer": 71.9,
     "show": "71.9%",
     "tol": 0.1,
     "why": "85% x 11/13."
    },
    {
     "label": "Estimated share returned by month 5",
     "unit": "percent",
     "answer": 28.1,
     "show": "28.1%",
     "tol": 0.1
    },
    {
     "label": "The plain share: 5 returns divided by all 20",
     "unit": "percent",
     "answer": 25,
     "show": "25%",
     "tol": 0.1,
     "why": "It counts the 4 censored people as still out for 5 months, which nobody saw."
    }
   ],
   "work": "Month 2: 20 at risk, 3 return, 17 stay out.  S = 17/20 = 0.850\nMonth 3: 4 censored leave the count.     17 - 4 = 13 at risk\nMonth 5: 13 at risk, 2 return.           S = 0.850 x 11/13 = 0.719\nReturned by month 5 = 1 - 0.719 = 0.281, or 28.1%\n\nPlain share: 5 / 20 = 25%, too low (the 4 censored people count as out).\nDropping the censored: 5 / 16 = 31.3%, too high (their months without a return are thrown away).\n\nSay it like this: \"By month 5 about 28% have returned. The plain 25% is too low, because 4 people were watched for only 3 months.\"",
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-tte-x2"
   ],
   "topics": [
    "timetoevent"
   ]
  },
  {
   "id": "gdb-trees-x1",
   "type": "case",
   "roles": [
    "analyst"
   ],
   "imp": {
    "analyst": "more"
   },
   "topics": [
    "dsml"
   ],
   "title": "Out-of-bag error in a 5-tree forest",
   "scenario": "A made-up lender trains a random forest of 5 deep trees on 6 past applicants (1 = defaulted). Each tree was grown on its own bootstrap sample of 6 draws, so each left some applicants out. The table shows, for each applicant, the trees that never saw them and how those trees vote. Every tree predicts its own training rows perfectly.",
   "exhibit": "Applicant | Defaulted | Trees that left it out | Their votes (1 = default)\nP1        | 1         | T2, T4                 | 1, 1\nP2        | 0         | T1, T3, T5             | 0, 1, 0\nP3        | 0         | T2                     | 1\nP4        | 1         | T1, T5                 | 0, 0\nP5        | 0         | T3, T4                 | 0, 0\nP6        | 0         | none                   | none",
   "steps": [
    {
     "q": "The forest's error on these 6 training rows, with all 5 trees voting",
     "unit": "%",
     "a": 0,
     "how": "Every tree that trained on an applicant votes correctly for that applicant. The closest case is P4: T2, T3 and T4 saw P4 and vote default, against 2 wrong votes from T1 and T5, so the forest still gets it right. 0 of 6 wrong."
    },
    {
     "q": "The out-of-bag prediction for P2",
     "options": [
      "Default",
      "No default"
     ],
     "a": 1,
     "how": "Only T1, T3 and T5 count, since they never saw P2. 2 of the 3 vote 0, so the out-of-bag prediction is no default, which is right."
    },
    {
     "q": "How many applicants get an out-of-bag prediction?",
     "a": 5,
     "how": "P6 was in all 5 samples, so no tree is left that can judge it fairly. It is skipped, not guessed."
    },
    {
     "q": "How many of those out-of-bag predictions are wrong?",
     "a": 2,
     "how": "P3: its one out-of-bag tree votes default, but P3 repaid, a false alarm. P4: both out-of-bag trees vote no default, but P4 defaulted, a miss. P1, P2 and P5 are right."
    },
    {
     "q": "The out-of-bag error",
     "unit": "%",
     "a": 40,
     "how": "2 wrong out of the 5 with a prediction = 40%. The training error was 0%; the out-of-bag number is the honest one."
    },
    {
     "q": "The chance that one applicant is left out of one bootstrap sample of 6 draws",
     "unit": "%",
     "a": 33.5,
     "tol": 0.5,
     "how": "Each draw misses that applicant with a chance of 5/6, so all 6 draws miss it with (5/6) to the power 6 = 0.335. With many rows this tends to 1/e, 36.8%, the \"about one-third\" in Breiman and Cutler's description."
    },
    {
     "q": "The chance that an applicant is in all 5 samples, like P6",
     "unit": "%",
     "a": 13,
     "tol": 0.5,
     "how": "(1 - 0.335) to the power 5 = 0.665 to the power 5 = 0.13. With 100 trees it is close to 0, one reason forests use hundreds of trees."
    }
   ],
   "model": "On its own training rows the forest is perfect, which tells us nothing, because each tree memorized its sample. The out-of-bag error judges each applicant only with the trees that never saw it: P1, P2 and P5 are right, P3 is a false alarm and P4 a miss, so 2 of 5 are wrong, 40%. P6 was in every sample, so it has no out-of-bag prediction; with hundreds of trees that almost never happens. I would quote the 40%, not the 0%, and with data in time order I would also test on a later month.",
   "rubric": [
    "Did you count only the trees that left each applicant out?",
    "Did you skip the applicant with no out-of-bag tree instead of guessing?",
    "Did you say why the training error of 0% is not the number to report?"
   ],
   "basis": "original",
   "from": [
    "gaps-data-biz-2026-12-23:gdb-trees-x1"
   ]
  }
 ]);
