// Practice exercises for the data, analytics and business systems topics that the employer cards of 2026-12-23 found missing
// (the "Missing from the site" lists and the three indexes in career-data/interview-prep/). Written 2026-12-23; the sources, the tags and
// what was left out are in research/50-gaps-data-biz-2026-12-23.md, the working notes in research_notes/Missing data and business topics/.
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
   "scenario": "You run the automation that creates employees in BambooHR when Ashby sends a hire event. On Monday the People team finds two BambooHR records for one new hire, created 4 minutes apart. Your log shows the same Ashby application ID twice: your endpoint answered too slowly the first time, so the event was sent again. Lattice has already copied both records. What do you do?",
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
     "label": "Says when the open question will be answered",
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
    "Does every open question have an answer or a date?",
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
     "t": "Today, ask the champion who takes over and for a handover meeting this week. Then meet the new owner and the CFO with a one-page summary of results and the renewal steps, and pass the champion's new company to sales as a possible lead.",
     "why": "Best. It uses the champion's last days to hand over the relationship, brings in the person who signs while there is still time, and turns the departure into a lead."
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
   "e": "The naive rate, 4 of 12 or 33.3%, counts P08 to P12 as 'did not return', but they were released less than a year before 2026-06-30 and have not had the time. Only P01 to P07 have a full year (P07 exactly 365 days), and 3 of those 7 returned within 365 days: 42.9%. P03 came back on day 378, so it is not a 1-year return. Dropping recent people from the denominator while keeping P09's quick return would give 4 of 7, or 57.1%, which is too high.",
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
