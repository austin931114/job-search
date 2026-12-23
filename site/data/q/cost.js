// Quiz questions, primary topic Budget, earned value and KPIs. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cost-01",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Use the status in the exhibit. What do the schedule variance and the cost variance tell you?",
    "x": "Status at week 10 of a 20-week fit-out (cumulative)\nPlanned value (PV)   $250,000\nEarned value (EV)    $200,000\nActual cost (AC)     $180,000",
    "o": [
      "SV = -$50,000 and CV = +$20,000: behind schedule, and under budget for the work done",
      "SV = +$50,000 and CV = -$20,000: ahead of schedule, and over budget for the work done",
      "SV = -$70,000 and CV = -$20,000: behind schedule, and over budget for the work done",
      "SV = -$50,000 and CV = -$20,000: behind schedule, and over budget for the work done"
    ],
    "a": [
      0
    ],
    "e": "`SV = EV - PV` = 200,000 - 250,000 = -$50,000, so less work was done than planned. `CV = EV - AC` = 200,000 - 180,000 = +$20,000, so the work done cost less than its budget. For both, negative is unfavorable.",
    "w": [
      "",
      "This reverses the subtraction. Both variances start from EV.",
      "SV is EV - PV, not AC - PV. Comparing spend with plan says nothing about how much work was done. The sign of CV is also wrong.",
      "SV is right, but CV has the wrong sign: AC is lower than EV, so the work cost less than budgeted."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-prep:cost-01"
    ]
  },
  {
    "id": "cost-02",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "The overrun so far comes from slower work than planned, and the team expects that rate to continue. Using `EAC = BAC / CPI`, what are the estimate at completion (EAC) and the variance at completion (VAC)?",
    "x": "Budget at completion (BAC)   $800,000\nPlanned value (PV)           $400,000\nEarned value (EV)            $320,000\nActual cost (AC)             $400,000",
    "o": [
      "EAC $640,000 and VAC +$160,000",
      "EAC $880,000 and VAC -$80,000",
      "EAC $1,000,000 and VAC +$200,000",
      "EAC $1,000,000 and VAC -$200,000"
    ],
    "a": [
      3
    ],
    "e": "CPI = EV / AC = 320,000 / 400,000 = 0.8. EAC = 800,000 / 0.8 = $1,000,000. VAC = BAC - EAC = -$200,000, an expected overrun. The estimate to complete is EAC - AC = $600,000. BAC / CPI assumes the remaining work runs at the same cost efficiency, which fits here because the cause is expected to continue.",
    "w": [
      "This multiplies BAC by CPI. With CPI below 1, the forecast must rise above BAC, not fall below it.",
      "$880,000 is AC + (BAC - EV), which assumes the remaining work will run exactly on budget. The team expects the slow rate to continue.",
      "The EAC is right, but VAC = BAC - EAC, so an EAC above BAC gives a negative VAC.",
      ""
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-prep:cost-02"
    ]
  },
  {
    "id": "cost-03",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Finance asks for a range of estimates at completion. You compute one EAC with the cumulative CPI and one with CPI x SPI as the efficiency index, using `EAC = AC + (BAC - EV) / index`. Which statement is right?",
    "x": "BAC   $1,200,000\nPV      $640,000\nEV      $480,000\nAC      $600,000",
    "o": [
      "CPI gives $1,500,000 and CPI x SPI gives $1,800,000; the CPI figure is the more optimistic end of the range",
      "CPI gives $1,500,000 and CPI x SPI gives $1,800,000; the CPI x SPI figure is the more optimistic end",
      "CPI gives $1,500,000 and CPI x SPI gives $1,350,000, because being behind schedule lowers future cost",
      "Both give $1,500,000, because SPI has no place in a cost forecast"
    ],
    "a": [
      0
    ],
    "e": "CPI = 480 / 600 = 0.8 and SPI = 480 / 640 = 0.75. Remaining budget = 1,200,000 - 480,000 = $720,000. With CPI: 600,000 + 720,000 / 0.8 = $1,500,000, the same as BAC / CPI. With CPI x SPI = 0.6: 600,000 + 720,000 / 0.6 = $1,800,000. GAO notes that cumulative CPI tends to give a best-case EAC, and CPI x SPI a higher one, because catching up on schedule usually costs more.",
    "w": [
      "",
      "The numbers are right but the labels are reversed. Dividing by the smaller index (0.6) gives the higher, more pessimistic EAC.",
      "A lower EAC would need an index above 0.8. When both indexes are below 1, their product is smaller, so the EAC rises.",
      "The CPI x SPI method uses SPI on purpose: it assumes recovering the schedule will need overtime or more labor."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-prep:cost-03"
    ]
  },
  {
    "id": "cost-04",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A deployment program finished 3 months after its baseline date. In the final earned value report, SPI is 1.0 and schedule variance is $0. A stakeholder concludes the schedule was fine. What do you tell them?",
    "o": [
      "They are right: an SPI of 1.0 means the work finished on the planned dates",
      "At completion EV equals PV, so SPI returns to 1.0; check the dates in the schedule instead",
      "SPI is 1.0 because the cost underruns on some tasks offset the delay on others",
      "The report must be wrong, because a late program always ends with an SPI below 1.0"
    ],
    "a": [
      1
    ],
    "e": "SPI = EV / PV and SV = EV - PV measure work in budget dollars, not in time. When all work is done, EV reaches the full budget, which is also the full PV, so SPI returns to 1.0 even for a late program. GAO notes that SPI loses predictive value as a program nears completion and that schedule variance should be checked against the critical path.",
    "w": [
      "SPI compares earned budget with planned budget. It reached 1.0 because all work was eventually earned, not because the dates were met.",
      "",
      "Actual costs do not enter SPI at all; it is EV / PV.",
      "Once all work is earned, EV equals PV, so an SPI of 1.0 at completion is expected, not an error."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-prep:cost-04"
    ]
  },
  {
    "id": "cost-05",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "The cabling control account has a cost variance of -$40,000 after rework. The account owner asks to move $40,000 of management reserve into the account so its cost variance returns to zero before the quarterly review. What do you do?",
    "o": [
      "Approve it, because management reserve exists to absorb overruns",
      "Approve it, but only after the review so the variance is reported once",
      "Decline: reserve funds unplanned in-scope work, not past cost variances",
      "Decline, and instead move budget from another account that has a positive variance"
    ],
    "a": [
      2
    ],
    "e": "In GAO guidance, management reserve covers uncertainties such as unanticipated in-scope effort. Once allocated, it becomes part of the performance measurement baseline for that work. It cannot be used to offset or reduce existing cost variances, because that would hide real performance.",
    "w": [
      "Management reserve is for unplanned in-scope effort ahead, not for erasing a variance that has already happened.",
      "Timing does not change the rule. Erasing the variance after the review still hides performance.",
      "",
      "Netting variances by moving budget also hides real performance. Budget for past work, earned value and actual cost must stay together."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-prep:cost-05"
    ]
  },
  {
    "id": "cost-06",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "You run a program to move 30 colocation sites onto a new monitoring stack by quarter end. Which metric is a leading indicator of on-time completion?",
    "o": [
      "Number of sites that missed their cutover date last month",
      "Share of next sites with readiness checks done two weeks before cutover",
      "Total number of sites cut over to date across the program",
      "Number of incidents reported in the week after each cutover"
    ],
    "a": [
      1
    ],
    "e": "A leading indicator is a proactive measure of whether the work that prevents problems is happening. A lagging indicator counts events that already occurred. Readiness two weeks ahead lets you act before a cutover slips.",
    "w": [
      "Missed dates are counted after they happen, so this is a lagging indicator.",
      "",
      "Completed cutovers record past results. They show progress but give no warning about the next sites.",
      "Post-cutover incidents are counted after the fact, which makes them lagging."
    ],
    "s": "https://www.osha.gov/leading-indicators",
    "from": [
      "pm-prep:cost-06"
    ]
  },
  {
    "id": "cost-07",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your service delivery KPI is \"days from the customer requested date to install\". The requested date is typed in by the same schedulers whose team is measured. The KPI improves every month, but customer complaints about waiting are rising. What is the most likely cause, and the fix?",
    "o": [
      "Customers complain more than before; run a satisfaction survey before changing the KPI",
      "The target is too strict; widen it from 10 days to 15 days so the team stops rushing",
      "Schedulers shift the requested date; start the clock from a system timestamp instead",
      "Installs really are faster; add more KPIs so the team has more areas to improve"
    ],
    "a": [
      2
    ],
    "e": "A KPI is only as reliable as its inputs. GAO found that VA wait times were unreliable partly because some schedulers changed the desired date based on slot availability, which made reported waits shorter than what patients experienced. Anchor the start on a timestamp outside the measured team's control, such as order receipt, and check samples.",
    "w": [
      "Complaints rising while the KPI improves is the sign that the measure and reality have split. A survey alone leaves the broken KPI in place.",
      "A looser target does not fix a measure whose start date can be moved by the people being measured.",
      "",
      "Real speed gains would show up as fewer complaints, not more. New KPIs built on the same inputs inherit the same flaw."
    ],
    "s": "https://www.gao.gov/products/gao-13-130",
    "from": [
      "pm-prep:cost-07"
    ]
  },
  {
    "id": "cost-08",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Leadership wants the install team to take on more requests because it is \"only at 90% utilization\". If arrivals rise from 9 to 9.5 per day, what happens to the average time a request spends in the system?",
    "x": "Install request queue (one team, random arrivals and service times, M/M/1)\nService rate (mu)            10 requests per day\nCurrent arrivals (lambda)     9 requests per day\nProposed arrivals             9.5 requests per day\nAverage time in system:      W = 1 / (mu - lambda)",
    "o": [
      "It rises about 5%, in line with the 5-point rise in utilization",
      "It stays about the same until utilization reaches 100%",
      "It doubles, from 1 day to 2 days",
      "It falls, because a busier team works faster"
    ],
    "a": [
      2
    ],
    "e": "W = 1 / (10 - 9) = 1 day at 90% utilization and W = 1 / (10 - 9.5) = 2 days at 95%. Time in system grows faster and faster as utilization nears 100%, so a high utilization target trades directly against turnaround time.",
    "w": [
      "Time in system is not linear in utilization. It depends on 1 / (mu - lambda), which grows without bound as lambda nears mu.",
      "Waiting builds well before 100%: the formula already doubles the time between 90% and 95%.",
      "",
      "The model holds the service rate fixed at 10 per day. More arrivals only lengthen the queue."
    ],
    "s": "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf",
    "from": [
      "pm-prep:cost-08"
    ]
  },
  {
    "id": "cost-09",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A supply planning program reports one MAPE across all parts as its forecast accuracy KPI. What is wrong, and what is a better way to compare accuracy across parts?",
    "x": "Weekly forecast accuracy by part\nPart          Actual  Forecast  Abs % error\nServer PSU      500      480       4%\nRail kit        300      330      10%\nOptic SR4         2        6     200%\nFan module        0        1     undefined\nProgram MAPE (tool skips undefined rows): 71%",
    "o": [
      "Percentage errors blow up near zero, so small parts dominate; use a scaled error (MASE)",
      "Nothing is wrong; MAPE has no units, so it can be averaged across any parts",
      "Report the total MAE across all parts instead, since errors in units can simply be added",
      "Drop the low-volume parts from the KPI so the number reflects only the important parts"
    ],
    "a": [
      0
    ],
    "e": "Percentage errors are infinite or undefined when the actual is zero and extreme when it is close to zero. Here one optic with 2 units of demand pulls the average to (4 + 10 + 200) / 3 = 71%. Scaled errors such as MASE were proposed for comparing accuracy across series with different scales.",
    "w": [
      "",
      "Having no units does not help when actuals are near zero: the 2-unit optic alone contributes a 200% error.",
      "MAE is scale-dependent, so high-volume parts such as power supplies would dominate, and series in different units cannot be compared.",
      "Dropping parts hides real forecast misses, and a missing low-volume part can still stop an install."
    ],
    "s": "https://otexts.com/fpp3/accuracy.html",
    "from": [
      "pm-prep:cost-09"
    ]
  },
  {
    "id": "cost-10",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Use reorder point = expected lead-time demand + z x (standard deviation of lead-time demand). At what inventory position should you reorder the optics?",
    "x": "Optics for a server ramp\nAverage demand                       25 units per day\nSupplier lead time                    8 days (fixed)\nStd dev of demand over the lead time 40 units\nTarget cycle service level           95% (z = 1.65)",
    "o": [
      "200 units",
      "266 units",
      "387 units",
      "66 units"
    ],
    "a": [
      1
    ],
    "e": "Expected lead-time demand = 25 x 8 = 200 units. Safety stock = 1.65 x 40 = 66 units. Reorder point = 200 + 66 = 266 units. With this reorder point there is a 95% chance of not running out before the order arrives.",
    "w": [
      "200 units covers average lead-time demand only. With no safety stock you would run out in about half of the cycles.",
      "",
      "387 units multiplies the 40-unit figure by the square root of 8, but 40 units is already the standard deviation over the whole lead time.",
      "66 units is the safety stock alone, not the reorder point."
    ],
    "s": "https://user.engineering.uiowa.edu/~dbricker/Lecture_Slides/Reorder_Point.pdf",
    "from": [
      "pm-prep:cost-10"
    ]
  },
  {
    "id": "cost-11",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "During a site walk, the owner's representative asks the electrical foreman to add 40 floor outlets. Nobody has priced the work yet. What should project controls do first?",
    "o": [
      "Wait for the subcontractor's price before recording anything",
      "Log a change event now, so the exposure shows",
      "Bill the owner for the outlets in this month's pay application",
      "Add the cost of the outlets to the original budget of the electrical cost code"
    ],
    "a": [
      1
    ],
    "e": "Log the potential change at once, before it is priced, so the exposure shows in the forecast. Then get the price, check it against the contract and for time, submit it to the owner, and bill only after a change order is signed.",
    "w": [
      "Until it is logged, nobody sees the exposure, and the forecast is too low. The price can be added later.",
      "",
      "Extra work is billed only after a signed change order. Billing it now would be overbilling.",
      "The original budget does not change. A signed change order is added as an approved change, which gives the revised budget."
    ],
    "s": "https://support.procore.com/products/online/user-guide/project-level/rfi",
    "from": [
      "pm-controls-2026-12-23:cost-11"
    ]
  },
  {
    "id": "cost-12",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A cost code has a revised budget of $800,000. Actual cost to date is $520,000, and the crew estimates the remaining work at $360,000. What are the estimate at completion (EAC) and the variance?",
    "o": [
      "EAC $880,000, variance -$80,000",
      "EAC $800,000, variance $0",
      "EAC $520,000, variance +$280,000",
      "EAC $360,000, variance +$440,000"
    ],
    "a": [
      0
    ],
    "e": "EAC = actual cost to date + cost to complete = 520,000 + 360,000 = $880,000. Variance = revised budget - EAC = 800,000 - 880,000 = -$80,000, an overrun. The budget left over, $280,000, is not the cost to complete.",
    "w": [
      "",
      "This assumes the job finishes on budget. The crew's estimate says the remaining work costs more than the budget left over.",
      "This uses the actual cost alone and leaves out the work still to do.",
      "The cost to complete covers only the remaining work, not the whole job."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-controls-2026-12-23:cost-12"
    ]
  },
  {
    "id": "cost-13",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "Which of these costs in an office move program is most likely a capital expenditure?",
    "o": [
      "The monthly rent for the new floor",
      "The fit-out of the new floor",
      "A yearly subscription for the meeting room booking software",
      "Repairing a broken door closer in the old office"
    ],
    "a": [
      1
    ],
    "e": "A fit-out builds something that lasts more than a year, so it is usually recorded as an asset and depreciated. Rent and subscriptions are operating expenses of the period, and a repair that only keeps an asset working is generally an expense right away. The accounting team's policy decides the edge cases.",
    "w": [
      "Rent is the cost of using the space in the current period, so it is an operating expense.",
      "",
      "A yearly subscription is a cost of the current period. Software has edge cases, so ask the accounting team.",
      "A repair that only keeps an asset working is generally deducted at once under IRS Publication 946."
    ],
    "s": "https://www.irs.gov/publications/p946",
    "from": [
      "pm-controls-2026-12-23:cost-13"
    ]
  },
  {
    "id": "cost-14",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A contractor finished $45,000 of cabling in June, and its invoice will arrive in July. At the June close, what should June's actual cost show for this work?",
    "o": [
      "Nothing until the invoice arrives in July",
      "$45,000, recorded as an accrual",
      "$22,500 now and $22,500 in July",
      "$45,000 in July only, when the invoice is paid"
    ],
    "a": [
      1
    ],
    "e": "An accrual records a cost when the work is done, even if the invoice comes later, so June's report shows the real cost of June's work.",
    "w": [
      "Waiting for the invoice makes June's actual cost $45,000 too low.",
      "",
      "All of the work was done in June, so all of its cost belongs to June. Splitting it has no basis.",
      "The month of the cost follows the work done, not the date of payment."
    ],
    "s": "https://en.wikipedia.org/wiki/Accrual",
    "from": [
      "pm-controls-2026-12-23:cost-14"
    ]
  },
  {
    "id": "cost-15",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A subcontractor's project manager needs to work on RFIs but must not see the budget. What is the best way to set this up in Procore?",
    "o": [
      "Give them Admin on the project, so they can reach every tool they might need",
      "A permissions template with Standard on RFIs and None on the budget",
      "Make them a company-level administrator and ask them not to open the budget",
      "Give them Read Only on all tools and do their RFI work for them"
    ],
    "a": [
      1
    ],
    "e": "Procore sets access per tool through permissions templates, with the levels None, Read Only, Standard and Admin (as of December 2026; Procore keeps adding finer permissions). Give the least access the work needs: Standard on RFIs and None on the budget. Build it as a template for that role, so everyone in the role gets the same access.",
    "w": [
      "Admin on the project opens every tool, including the budget. Procore advises giving only the access the work needs.",
      "",
      "A company administrator has Admin on all company tools. Asking someone not to look is not access control.",
      "Read Only on every tool still shows them the budget, and doing their RFI work moves it to you."
    ],
    "s": "https://support.procore.com/faq/what-are-permissions-in-procore-and-how-do-they-work",
    "from": [
      "pm-controls-2026-12-23:cost-15"
    ]
  },
  {
    "id": "cost-16",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "q": "A superintendent has Standard access to the Directory tool and now needs to add new users to the project directory. Nothing else should change. What do you do?",
    "o": [
      "Give them Admin on the Directory tool",
      "Add a granular permission for that one action",
      "Make them a company-level Procore administrator",
      "Add the users yourself every time they ask"
    ],
    "a": [
      1
    ],
    "e": "A granular permission adds one action to a Read Only or Standard user without making that person an admin. Procore advises giving only the access the work needs. If others in the same role need it too, add it to their template.",
    "w": [
      "Admin on the tool gives far more than the one action, which breaks the least access rule.",
      "",
      "A company administrator has Admin on all company tools, far more than the task needs.",
      "This works, but it makes you a bottleneck, and the permission system is built for this case."
    ],
    "s": "https://support.procore.com/faq/what-are-permissions-in-procore-and-how-do-they-work",
    "from": [
      "pm-controls-2026-12-23:cost-16"
    ]
  },
  {
    "id": "cost-17",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A job has a contract price of $3,000,000 and an estimated total cost of $2,400,000. Cost to date is $1,200,000 and billing to date is $1,350,000. What does the WIP schedule show?",
    "o": [
      "Overbilled by $150,000",
      "Underbilled by $150,000",
      "Overbilled by $150,000, since billing is above cost to date",
      "Underbilled by $1,650,000, the price not yet billed"
    ],
    "a": [
      1
    ],
    "e": "Percent complete by cost to cost is 1,200,000 / 2,400,000 = 50%, so revenue earned is 50% x 3,000,000 = $1,500,000. Billing of $1,350,000 is $150,000 less: underbilled. Underbilling is uncommon and worth a question: is billing behind, or is the cost estimate too low?",
    "w": [
      "Billing is below the revenue earned, not above it.",
      "",
      "Over and under billing compares billing with revenue earned, not with cost to date.",
      "That is the part of the price not yet billed, not the gap between billing and the work done."
    ],
    "s": "https://www.cmaanet.org/sites/default/files/resource/WIP%20Schedules.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-17"
    ]
  },
  {
    "id": "cost-18",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A project is 70 percent complete. What is left is mostly commissioning, testing and closeout. The cumulative CPI is 0.99. Which forecast should you report?",
    "o": [
      "BAC / CPI, since 0.99 shows costs are on track",
      "A bottom-up EAC, checked against the CPI forecasts",
      "The revised budget, since the variance is small",
      "AC + (BAC - EV), assuming the rest goes exactly to budget"
    ],
    "a": [
      1
    ],
    "e": "When the work left differs from the work done, past cost efficiency does not predict it, and GAO's guide notes that the cumulative CPI forecast tends to be a best case. Build the EAC bottom-up, with the retest and delay risks priced, and show the CPI and CPI x SPI forecasts as a check.",
    "w": [
      "Testing and closeout do not follow the cost efficiency of the build, and this forecast tends to be a best case.",
      "",
      "The budget is the plan, not a forecast of the final cost.",
      "This assumes no further overrun at all, the most optimistic choice with testing still ahead."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-18"
    ]
  },
  {
    "id": "cost-19",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A data center job is delayed four weeks near the end. Which of these costs grows with the length of the delay?",
    "o": [
      "Mobilization of the site team",
      "Trailer rental and site staff",
      "The building permit fee",
      "Setting up the trailers and the temporary power"
    ],
    "a": [
      1
    ],
    "e": "Time-related costs, such as site staff, trailer rental, temporary utilities and standing equipment, grow with each week on site; one-time costs do not. Price the extra weeks at the rate of the people actually on site then, which can differ from the job's average.",
    "w": [
      "Mobilization is paid once, however long the job runs.",
      "",
      "A permit fee is a one-time cost.",
      "Setting up is a one-time cost; only the monthly rental and running costs grow with time."
    ],
    "s": "https://www.cmaanet.org/sites/default/files/resource/Pricing%20Contractor%20Delay%20Costs.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-19"
    ]
  },
  {
    "id": "cost-20",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "Contingency was $600,000. At 30 percent complete, $390,000 of it is used, and the expected cost of the open risks is $350,000. What is the best first step?",
    "o": [
      "Wait until month end to see whether the trend holds",
      "Report the $140,000 gap now, with options",
      "Use management reserve to cover the overrun so far",
      "Lower the risk register's estimates to fit"
    ],
    "a": [
      1
    ],
    "e": "$600,000 - $390,000 leaves $210,000 against $350,000 of risk: a $140,000 gap, with 65 percent of the contingency used at 30 percent complete. Report it now, with options: reduce the risks, find savings or ask for funds. GAO warns about reserve spent faster than the work is done, and says management reserve cannot offset cost variances already incurred.",
    "w": [
      "The gap is already known; waiting only removes options.",
      "",
      "Management reserve is for future in-scope work, not for overruns already incurred.",
      "Changing the estimates to fit hides the risk instead of managing it."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-20"
    ]
  },
  {
    "id": "cost-21",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "On a government program that uses earned value, what is the main purpose of an Integrated Baseline Review?",
    "o": [
      "To approve the contractor's final invoice and release the retainage held",
      "To check that the baseline covers all the work and is realistic",
      "To audit the contractor's accounting system for fraud",
      "To reset the baseline each time costs run over"
    ],
    "a": [
      1
    ],
    "e": "GAO's guide describes the IBR as a joint government and contractor review, before or soon after award and after major changes, that checks the baseline holds all the work in the statement of work, with enough staff and materials, in one schedule. It samples control accounts and interviews their managers.",
    "w": [
      "Final payment comes at closeout, not at a baseline review.",
      "",
      "Audits of the accounting system are separate; the IBR looks at the baseline.",
      "A baseline is not reset to hide an overrun; the IBR checks it at the start and after major changes."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-21"
    ]
  },
  {
    "id": "cost-22",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "Which statement about a project's budget and its forecast is right?",
    "o": [
      "The budget changes only by approved change; the forecast monthly",
      "Budget and forecast should always be the same number, by design",
      "The forecast is the budget minus the cost spent so far to date",
      "The budget is revised every month so that it matches the forecast"
    ],
    "a": [
      0
    ],
    "e": "The budget is the approved plan and moves only when a change is approved or the project gets a new baseline. The forecast, the estimate at completion, is today's best estimate of the final cost and is updated every month. The gap between them is the variance you explain.",
    "w": [
      "",
      "If they were always equal there would be no variance to report, and no early warning.",
      "Budget minus spent is only what is left to spend; the forecast is a new estimate of the final cost.",
      "Moving the budget to match the forecast hides every overrun."
    ],
    "s": "https://www.gao.gov/assets/gao-20-195g.pdf",
    "from": [
      "pm-rounds-2026-12-23:cost-22"
    ]
  },
  {
    "id": "cost-23",
    "t": "cost",
    "topics": [
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "q": "A subcontractor finishes $85,000 of work in March. The invoice arrives on April 10, and the March cost report closes on April 6. What should March show?",
    "o": [
      "Nothing, since no invoice arrived in March",
      "$85,000 accrued as March cost",
      "$85,000 as a pending change",
      "$42,500 in March and $42,500 in April"
    ],
    "a": [
      1
    ],
    "e": "A cost belongs to the month the work was done. Accrue the $85,000 in March, and reverse the accrual when the invoice posts in April. Without it, March cost is $85,000 too low and April's too high, and the CPI moves for no real reason.",
    "w": [
      "Waiting for the invoice puts the cost in the wrong month.",
      "",
      "It is agreed work, already done, not a change.",
      "Splitting it has no basis; all the work was done in March."
    ],
    "s": "https://www.irs.gov/publications/p538",
    "from": [
      "pm-rounds-2026-12-23:cost-23"
    ]
  }
]);
