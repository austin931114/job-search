// Quiz questions, primary topic Vendors, contracts and procurement. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "vend-01",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "You are reviewing a draft statement of work (SOW) for a cage fit-out. One line reads: \"Vendor will install 20 cabinets and power whips to the customer's satisfaction.\" Which edit does the most to prevent a dispute at sign-off?",
    "o": [
      "Attach the vendor's standard terms and conditions to the SOW",
      "Replace it with measurable acceptance criteria, such as test records for every whip",
      "Add that the customer will review the work within 5 business days",
      "Raise payment retention from 5% to 10% to keep the vendor motivated"
    ],
    "a": [
      1
    ],
    "e": "\"To the customer's satisfaction\" cannot be measured, so both sides can honestly disagree about whether the work is done. Describe the required result in measurable terms so anyone can check performance against a standard, and acceptance becomes a check, not a negotiation.",
    "w": [
      "The vendor's standard terms protect the vendor and say nothing about what \"done\" looks like for this job.",
      "",
      "A review deadline is useful, but the reviewer still has no objective test to apply, so the dispute just happens sooner.",
      "More retention adds pressure but does not define the result, so the argument about \"done\" remains."
    ],
    "s": "https://www.acquisition.gov/far/37.602",
    "from": [
      "pm-prep:vend-01"
    ]
  },
  {
    "id": "vend-02",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "The scope is fully drawn and stable: install 40 cabinets, overhead cable tray and labeling per issued drawings. Your director wants the vendor, not your company, to absorb any cost overrun. Which contract type fits?",
    "o": [
      "Cost reimbursable",
      "Time and materials",
      "Firm fixed price",
      "Cost reimbursable with an award fee"
    ],
    "a": [
      2
    ],
    "e": "A firm fixed price contract puts maximum risk and full responsibility for all costs, and the resulting profit or loss, on the contractor. It suits work whose risk is minimal or can be predicted, as with a fully drawn scope. The FAR overhaul text that agencies adopted in 2026 also makes fixed price the default contract type.",
    "w": [
      "Cost reimbursable pays the vendor's allowable incurred costs, so overruns land on the buyer.",
      "Time and materials pays hours at fixed rates plus materials at cost, so more hours means a higher bill for the buyer.",
      "",
      "An award fee adds an incentive, but the base is still cost reimbursement, so the buyer still pays the overrun."
    ],
    "s": "https://www.acquisition.gov/far/16.202-1",
    "from": [
      "pm-prep:vend-02"
    ]
  },
  {
    "id": "vend-03",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "A cooling vendor must troubleshoot intermittent alarms whose cause is unknown, so nobody can estimate the hours. You choose time and materials (T&M). Which control should the contract and your plan include?",
    "o": [
      "A ceiling price, plus your own review of the hours and methods",
      "A fixed lump sum for the whole job, paid in full at the start",
      "A clause that lets the vendor keep any savings below the estimate",
      "No controls, since T&M already rewards the vendor for working fast"
    ],
    "a": [
      0
    ],
    "e": "T&M gives the vendor no profit incentive to control cost or work efficiently: more hours earn more money. So the buyer needs a ceiling price and active surveillance of the work. Use T&M only when the extent or duration of the work cannot be estimated.",
    "w": [
      "",
      "A lump sum is a fixed price arrangement, which does not fit work nobody can estimate yet, and paying up front removes your leverage.",
      "Sharing savings below an estimate needs an estimate, which this job does not have.",
      "T&M pays per hour, so it rewards more hours, not speed. That is why it needs a ceiling and oversight."
    ],
    "s": "https://www.acquisition.gov/far/16.601",
    "from": [
      "pm-prep:vend-03"
    ]
  },
  {
    "id": "vend-05",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your RFP for generator maintenance said technical approach and past performance together count more than price. Bid A is 8% cheaper but has two missed response times in its references. Bid B is rated higher on both non-price factors. What is the right way to award to B?",
    "x": "Bid   Price      Technical   Past performance\nA     $460,000   Acceptable  Marginal\nB     $500,000   Good        Very good",
    "o": [
      "Award to B and document why its higher ratings are worth the extra $40,000",
      "Award to B, but first add response time as a new evaluation factor",
      "You cannot award to B, because the lowest price must always win",
      "Ask A to lower its price again, then award to the lowest bid"
    ],
    "a": [
      0
    ],
    "e": "In a tradeoff evaluation you may pick a higher priced bid when its benefits merit the extra cost, as long as the factors and their relative weight were stated in the solicitation and the rationale is documented. Evaluate only on the factors you published.",
    "w": [
      "",
      "Bids must be judged only on the factors in the solicitation. Adding a factor after bids arrive is unfair to bidders.",
      "Lowest price wins only in a lowest price technically acceptable evaluation. This RFP said non-price factors outweigh price.",
      "Reopening price for one bidder is unfair to the other, and it ignores the stated weight of non-price factors."
    ],
    "s": "https://www.acquisition.gov/far/15.101-1",
    "from": [
      "pm-prep:vend-05"
    ]
  },
  {
    "id": "vend-06",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your monthly bill for a cloud compute service is $20,000. The provider's SLA gives a 10% credit for monthly uptime from 99.0% to below 99.99%, 30% from 95.0% to below 99.0%, and 100% below 95.0%. Measured monthly uptime was 98.7%. What credit applies, and what must you do?",
    "o": [
      "$2,000, and it is applied automatically",
      "$6,000, and you must file a claim within the window the SLA sets",
      "$260, which is the bill times the 1.3% of downtime",
      "$20,000, because uptime missed the 99.99% commitment"
    ],
    "a": [
      1
    ],
    "e": "98.7% falls in the 95.0% to below 99.0% band, so the credit is 30% of $20,000 = $6,000. Credits are usually not automatic: the customer must request them within a set window, and the SLA often states that credits are the sole remedy.",
    "w": [
      "10% is the band for 99.0% and above. 98.7% is below 99.0%, so the 30% band applies.",
      "",
      "Credits follow the SLA's bands, not the downtime fraction times the bill.",
      "A full 100% credit applies only below 95.0%."
    ],
    "s": "https://aws.amazon.com/compute/sla/",
    "from": [
      "pm-prep:vend-06"
    ]
  },
  {
    "id": "vend-07",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "You built a quarterly scorecard for your fit-out vendor that rates quality, schedule, cost control and management on a five-level scale. The vendor scored Marginal on schedule. Procurement will use the scorecard for the renewal decision next month. What should you do before it goes to procurement?",
    "o": [
      "Send it straight to procurement, since a scorecard is an internal document",
      "Drop the schedule score so that the relationship stays friendly",
      "Share it with the vendor, allow time to comment, and attach the reply",
      "Replace the ratings with one overall pass or fail before sending it"
    ],
    "a": [
      2
    ],
    "e": "Federal past performance evaluations rate factors such as quality, schedule, cost control and management, and give the contractor a set period (up to 14 calendar days) to comment before the record is used. The same practice makes a commercial scorecard fairer and catches factual errors.",
    "w": [
      "Using a rating for a renewal decision without letting the vendor respond risks acting on an error and damages trust.",
      "Hiding a real schedule problem makes the scorecard useless for the decision it exists to support.",
      "",
      "One pass or fail loses the detail that tells the vendor what to fix and tells procurement where the risk is."
    ],
    "s": "https://www.acquisition.gov/far/42.1503",
    "from": [
      "pm-prep:vend-07"
    ]
  },
  {
    "id": "vend-08",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "The electrical contractor submitted shop drawings for an overhead busway. Your engineer approved them. During install you find the busway rating is lower than the specification. The submittal did not call out the change. Who is responsible for the error?",
    "o": [
      "Your company, because your engineer reviewed and approved the drawings",
      "Nobody, because an approved submittal replaces the specification",
      "The busway manufacturer, because it designed and made the part",
      "The contractor, because it did not describe the change in writing"
    ],
    "a": [
      3
    ],
    "e": "The contractor must check and coordinate shop drawings before submitting them and must describe any variation from the contract in writing, separate from the drawings. Approval does not relieve the contractor of responsibility for errors that were not called out this way.",
    "w": [
      "Approval is a check, not a transfer of responsibility for errors the contractor did not disclose.",
      "A submittal shows how the contractor plans to meet the specification. It does not silently change the specification.",
      "The contractor chose and submitted the part. Its contract is with you, so it answers to you for the deviation.",
      ""
    ],
    "s": "https://www.acquisition.gov/far/52.236-21",
    "from": [
      "pm-prep:vend-08"
    ]
  },
  {
    "id": "vend-09",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "Under a contract that uses the federal construction changes clause, the contracting officer verbally told the contractor to add extra cable tray. The contractor did the work over several weeks and sent written notice that it treats the request as a change 45 days after it started. What happens to costs from the first weeks?",
    "o": [
      "All costs are paid because the contracting officer asked for the work",
      "Costs from more than 20 days before the notice are not allowed",
      "No costs are paid, because only written change orders count",
      "The contractor gets the costs plus a penalty payment for the delay"
    ],
    "a": [
      1
    ],
    "e": "An informal order can count as a change only if the contractor gives written notice saying that it treats the order as one. Adjustments do not cover costs incurred more than 20 days before that notice, except where the government's own specifications were defective. The lesson for a PM: route every scope change through a written change order right away. The clause covers only orders from the contracting officer, so direction from a site lead without that authority does not count.",
    "w": [
      "A verbal request alone does not trigger payment. The written notice rule limits recovery.",
      "",
      "An informal order can become a change once the contractor gives written notice, so costs after the 20-day line can be recovered.",
      "The clause provides an equitable adjustment for cost or time, not a penalty payment."
    ],
    "s": "https://www.acquisition.gov/far/52.243-4",
    "from": [
      "pm-prep:vend-09"
    ]
  },
  {
    "id": "vend-10",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "q": "Your only qualified supplier of custom switchgear tells you on a call that delivery may slip 5 weeks. Switchgear is on the critical path to energizing the hall. What do you do first?",
    "o": [
      "Wait until the supplier confirms the slip in writing, so you do not raise a false alarm",
      "Cancel the order and place it with another supplier today",
      "Ask the supplier to work overtime and tell nobody else yet",
      "Tell the decision maker in writing now: the possible delay, its impact and your recommendation"
    ],
    "a": [
      3
    ],
    "e": "Report a potential or actual delay early, in writing, with enough time for the decision maker to act and a clear recommendation. A single source makes early warning more important, because there is no qualified alternative to switch to quickly.",
    "w": [
      "Waiting for certainty eats the time the decision maker needs to act on a critical path item.",
      "With a single qualified source, a new supplier would need qualification and a new lead time, which is likely slower than the slip.",
      "Overtime may help, but hiding a critical path risk from stakeholders removes their chance to plan.",
      ""
    ],
    "s": "https://www.acquisition.gov/far/subpart-42.11",
    "from": [
      "pm-prep:vend-10"
    ]
  },
  {
    "id": "vend-11",
    "t": "vendors",
    "topics": [
      "vendors"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "On a federal construction job, the contractor hits rock that the soil report did not show. Under FAR 52.236-2, what must the contractor do first?",
    "o": [
      "Remove the rock, then bill the cost with the next invoice",
      "Give written notice promptly, before the conditions are disturbed",
      "Stop all work on the site until a change order is signed",
      "Nothing for now, because claims for site conditions can be filed when the contract ends"
    ],
    "a": [
      1
    ],
    "e": "FAR 52.236-2 requires prompt written notice before the conditions are disturbed. The contracting officer investigates, and if cost or time changes, the contract is adjusted. Without the required written notice, no claim is allowed.",
    "w": [
      "Disturbing the condition before notice can lose the right to an adjustment.",
      "",
      "The clause asks for notice, not a site-wide stop. Other work can go on.",
      "Waiting until the end can lose the claim: the clause needs prompt notice."
    ],
    "s": "https://www.acquisition.gov/far/52.236-2",
    "from": [
      "pm-applied-2026-12-23:vend-11"
    ]
  },
  {
    "id": "vend-12",
    "t": "vendors",
    "topics": [
      "vendors",
      "planning"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "On a federal construction job, the contractor's own slow progress has put it behind the approved schedule. Under FAR 52.236-15, what can the contracting officer require?",
    "o": [
      "A change order that pays for the overtime",
      "More shifts, overtime or days of work, at no extra cost to the government",
      "Nothing until the completion date has passed",
      "Only a revised schedule, because how to staff the work is always the contractor's decision alone"
    ],
    "a": [
      1
    ],
    "e": "FAR 52.236-15 says a contractor behind the approved schedule must take the steps needed to improve progress, without additional cost to the government. The contracting officer may require more shifts, overtime, days of work or plant, and a supplementary schedule showing how progress will be regained.",
    "w": [
      "The catch-up is at the contractor's cost when the delay is its own.",
      "",
      "The clause lets the contracting officer act as soon as the contractor falls behind.",
      "The contracting officer can require more shifts and overtime, not only a schedule."
    ],
    "s": "https://www.acquisition.gov/far/52.236-15",
    "from": [
      "pm-applied-2026-12-23:vend-12"
    ]
  },
  {
    "id": "vend-13",
    "t": "vendors",
    "topics": [
      "vendors",
      "cost"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "q": "A value engineering proposal on a federal fixed-price construction contract saves $100,000 after the government's own costs. Under FAR 52.248-3, what is the government's share?",
    "o": [
      "$55,000",
      "$45,000",
      "$75,000",
      "$100,000"
    ],
    "a": [
      1
    ],
    "e": "FAR 52.248-3 sets the government's share at 45 percent on fixed-price contracts and 75 percent on cost-reimbursement contracts, after subtracting the government's costs. Here 0.45 x $100,000 = $45,000, and the contractor keeps $55,000.",
    "w": [
      "$55,000 is the contractor's share.",
      "",
      "75 percent is the rate for cost-reimbursement contracts.",
      "The clause shares the saving with the contractor; the government does not keep it all."
    ],
    "s": "https://www.acquisition.gov/far/52.248-3",
    "from": [
      "pm-applied-2026-12-23:vend-13"
    ]
  }
]);
