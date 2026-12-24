// Sales, revenue and GTM operations interview guide, part 3b: pipeline and forecast numbers, CRM data, territories and
// routing, and the analysis case. Every company, number and story in an answer is made up for practice.
(function () {
  var G = window.INTERVIEW.revops;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ pipeline and forecast numbers
    {
      id: "funnel",
      group: "pipeline",
      imp: "more",
      title: "The funnel and stage conversion",
      terms: ["stage-conversion", "sales-pipeline", "customer-cohort"],
      see: "bi#t-case",
      what: "A sales **funnel** follows possible customers from the first contact to a signed deal, stage by stage. The **conversion rate** of a stage is the share of deals that enter it and later reach the next one. When a result drops, the funnel tells you at which step the deals got lost.",
      table: {
        head: ["Step", "Count", "Conversion to the next step"],
        rows: [
          ["Entered Discovery", "200", "80 of 200 reached Proposal: 40%"],
          ["Reached Proposal", "80", "30 of 80 were won: 37.5%"],
          ["Won", "30", "From Discovery to won: 30 of 200 = 15%, which is 40% times 37.5%"]
        ]
      },
      why: "A case on go-to-market data is the most common kind of case content: 5 of 21 descriptions ask you to analyze sales or go-to-market data and recommend, for example by finding a bottleneck or saying where sales should focus. [[count]] The funnel is the usual first cut.",
      more: [
        "**Count by cohort.** Take the deals that entered a stage in one period, and follow those same deals. Dividing this month's wins by this month's new deals mixes deals from different months.",
        "**The win rate you plan with depends on where you start counting.** A win rate from Discovery is lower than one from Proposal, so pair each rate with pipeline counted from the same stage. [[hs_coverage]]"
      ],
      breaks: [
        "Dividing this month's wins by this month's new leads, so a slow sales cycle looks like a bad month.",
        "Comparing stages that were renamed or merged halfway through the year.",
        "Counting duplicate leads, so the top of the funnel looks bigger than it is."
      ],
      checks: [
        "Work the table above from memory: each rate, and the rate from first step to won.",
        "Practice the first cut out loud: by stage, then by segment, then by month of entry.",
        "Ask in the case: \"When does a deal enter each stage, and can it skip one?\""
      ],
      next: [
        { q: "\"Conversion from Proposal to won fell. What next?\"", a: "Split it by segment, seller, deal size and competitor, and check whether the stage's meaning changed." },
        { q: "\"Can a deal skip a stage?\"", a: "Often yes. Then count it as having passed the skipped stage, or the rate of that stage looks too low." },
        { q: "\"The stages were renamed in March. How do you compare this year with last?\"", a: "Map the old stages to the new ones in a table that sales agrees with, and recount last year with the map. Where no clean match exists, compare only the steps that stayed the same, and say so." }
      ],
      q: "\"Meetings booked are flat, but new revenue fell 20% this quarter. Where do you look?\"",
      a: "If meetings are flat, the loss is later in the funnel, so I'd follow the deals step by step. First I'd take the meetings from the last few quarters and check what share became opportunities, what share of those reached a proposal, and what share were won, each counted on the same group of deals. That shows which step changed. Then I'd check the other two parts of revenue: the number of wins and the average deal size. Revenue can fall with the same win rate if deals got smaller, for example because of more discounts or a shift to smaller customers. I'd also check timing: a longer sales cycle pushes wins into next quarter, which looks like a loss now. And I'd make sure the data didn't change, such as renamed stages or deals closed as lost in a cleanup. Then I'd split the step that changed by segment and seller, and recommend one fix for that step.",
      short: "Flat meetings mean the loss is later in the funnel, so I follow the same group of deals step by step. What share of meetings became opportunities, then proposals, then wins? Next I check deal size, because smaller deals cut revenue even at the same win rate, and timing, because a longer sales cycle pushes wins into next quarter. Then I split the step that changed by segment and seller, and recommend one fix.",
      points: ["**Later in the funnel.** Meetings are flat, so the loss comes after the meeting.", "**Same group of deals.** Follow them from meeting to opportunity, proposal and win, and find the step that changed.", "**Deal size.** Revenue can fall with the same win rate when deals get smaller.", "**Timing and data.** A longer cycle pushes wins into next quarter, and renamed stages can look like a drop.", "**Split, then one fix.** Break that step down by segment and seller, and recommend one thing."],
      basis: "sample",
      s: "hs_coverage"
    },
    {
      id: "winrate",
      group: "pipeline",
      imp: "more",
      title: "Win rate, by count and by value",
      terms: ["win-rate", "sales-pipeline"],
      what: "**Win rate** is the share of decided deals that were won: won divided by won plus lost. [[hs_coverage]] Leave open deals out, and say whether you count deals or dollars. The two can tell very different stories. Salesforce's own page divides won deals by all qualified opportunities in a period, so ask which way a company counts. [[sf_winrate]]",
      table: {
        head: ["Example", "By count", "By value"],
        rows: [
          ["12 won, 11 lost, 6 still open", "12 / 23 = 52.2% (the open 6 are left out)", "Needs the amounts"],
          ["4 small wins of $50K, 1 large loss of $1M", "4 / 5 = 80%", "$200K / $1.2M = 16.7%"]
        ]
      },
      why: "Win rate sits inside most cases, and it is the number behind pipeline coverage and capacity plans. Pipeline reviews, with numbers such as bookings, awards and win rate, are named in 7 of 8 growth operations postings. [[count]] Salesforce calls 20% to 30% a good baseline for qualified opportunities, but gives no source, so use it as a rule of thumb only. [[sf_winrate]]",
      more: [
        "**Decide what counts as a loss.** A deal closed as \"no decision\" or dropped by our side is a loss in some companies and left out in others. Write down the rule.",
        "**Measure it on deals that reached the same stage.** A win rate from first meeting and one from proposal are both right, but they answer different questions."
      ],
      breaks: [
        "Dividing won by all deals, including the ones still open.",
        "Reporting a rising win rate after sellers stopped entering early deals in the CRM.",
        "One number for all segments, when small and large deals behave differently."
      ],
      checks: [
        "Work both examples in the table without looking.",
        "Say the formula and the two choices you must state: count or value, and from which stage.",
        "Prepare one sentence on why a higher win rate can be bad news."
      ],
      next: [
        { q: "\"Our win rate is 50%. Is that good?\"", a: "Compared with what? Last year, the same segment, the same starting stage. And check that the pipeline didn't shrink to only the easy deals." },
        { q: "\"Next quarter it drops to 40%. Where do you look?\"", a: "Split it by seller, region and deal size, to see whether the drop is in one place or everywhere. Check how many deals it rests on, and whether losses grew or wins fell." },
        { q: "\"It's all in one region. What now?\"", a: "Look at that region's lost deals: the stage where they were lost, the loss reasons, and whether a seller left or a new competitor arrived. Talk to its manager before you report it." }
      ],
      q: "\"Your win rate went from 20% to 30%. Is that good news?\"",
      a: "Maybe, but I'd check three things before celebrating. First, did the definition change? If sellers now create opportunities later, only after a deal looks likely, the win rate goes up while nothing real improved. I'd check the number of new opportunities and the stage at which they enter. Second, did the mix change? If we stopped chasing large, hard deals, we win more often but earn less. So I'd look at the win rate by value next to the win rate by count, and at revenue. Third, how many deals is it based on? Thirty percent of 20 decided deals could easily be luck. If the definition and the mix are the same, the base is large enough, and revenue went up too, then yes, it's good news. And then I'd want to know what caused it, so we can do more of it.",
      short: "Maybe, but I'd check three things first. If sellers now enter deals later, the rate goes up while nothing real improved. If we stopped chasing large, hard deals, we win more often but earn less, so I look at the win rate by value and at revenue. And thirty percent of 20 decided deals could easily be luck.",
      points: ["**Definition.** If sellers enter deals later, the rate goes up while nothing real improved.", "**Mix.** Dropping large, hard deals means winning more often but earning less.", "**Value and revenue.** Look at both next to the win rate by count.", "**How many deals.** Thirty percent of 20 decided deals could easily be luck.", "**When it is good.** Same definition and mix, enough deals, and revenue up too; then find the cause."],
      basis: "sample",
      s: "sf_winrate"
    },
    {
      id: "coverage",
      group: "pipeline",
      imp: "less",
      title: "Pipeline coverage and sales velocity",
      terms: ["pipeline-coverage", "sales-velocity", "win-rate"],
      what: "**Pipeline coverage** is open pipeline divided by the revenue target for the period. Partway through the period you can divide by the part of the target that is still open instead, so say which one you use. The coverage you need is about one divided by the win rate. **Sales velocity** says how much revenue the pipeline produces per day. [[hs_coverage sf_velocity]]",
      table: {
        head: ["Measure", "Formula", "Example"],
        rows: [
          ["Coverage", "Open pipeline / (target minus closed so far). At the start of the period, that is the whole target", "$1,050,000 open, $300,000 left to close: 3.5x"],
          ["Coverage needed", "About 1 / win rate", "Win rate 25%: about 4x"],
          ["Sales velocity", "(Qualified deals x average deal x win rate) / cycle length in days", "150 x $1,000 x 25% / 30 days = $1,250 a day [[sf_velocity]]"]
        ]
      },
      why: "A forecast is the main task in only 1 of 21 descriptions, [[count]] but coverage comes up inside cases and with leaders, so know the formula and its limits.",
      more: [
        "**Coverage is a floor, not a forecast.** It can't tell you whether deals close on time. Deals created too late in the quarter can't close in it, so count only pipeline that can close in time. [[hs_coverage]]",
        "**\"3x\" is a rule of thumb** that fits a win rate of about 33%. HubSpot's page gives no fixed rule. [[hs_coverage]]",
        "**Velocity has four levers:** more qualified deals, larger deals, a higher win rate, or a shorter cycle. A case can ask which lever is easiest to move."
      ],
      breaks: [
        "Using a win rate counted from first meeting with pipeline counted from proposal.",
        "Counting deals whose close date is next quarter as coverage for this one.",
        "Treating 3x as a law."
      ],
      checks: [
        "Work all three examples in the table from memory.",
        "Explain in one sentence why coverage needs the win rate measured from the same stage.",
        "Halfway through the quarter, two teams report different coverage for the same open pipeline. Say why: one divides by the target of the whole quarter, the other by the part that is left to close."
      ],
      q: "\"We need $2 million more this quarter, and our win rate is 25%. Do we have enough pipeline?\"",
      a: "At a 25% win rate, we need about four times the gap, so roughly $8 million of open pipeline that can still close this quarter. I'd check three things before giving a yes or no. First, the win rate: is that 25% measured by value, and from the same stage where we start counting this pipeline? If it's measured from proposal but our pipeline includes early deals, we need more than 4x. Second, timing: only deals with a realistic close date in this quarter count. A deal created last week with a 90-day sales cycle won't close in time. Third, quality: I'd remove deals with close dates in the past or no activity in a month. If what's left is below $8 million, I'd say how big the gap is, and which segment or seller is short, so leaders know where to push.",
      short: "At a 25% win rate we need about four times the gap, so roughly $8 million of open pipeline that can still close this quarter. Before I answer, I check that the 25% is by value and from the same stage as this pipeline, and I drop deals that can't close in time or show no activity for a month. If less than $8 million is left, I say how much is missing and where.",
      points: ["**About four times.** One divided by a 25% win rate, so roughly $8 million of open pipeline.", "**Same measure.** The 25% must be by value, and counted from the same stage as this pipeline.", "**Timing.** Count only deals that can really close this quarter.", "**Quality.** Take out past close dates, and deals with no activity in a month.", "**The gap.** Say how much is missing, and which segment or seller is short."],
      basis: "sample",
      next: [
        { q: "\"Everyone says 3x coverage is enough. Is it?\"", a: "Only if you win about a third of your deals or more, because the coverage you need is about one divided by the win rate. [[hs_coverage]] At a 25% win rate it takes about 4x. So I'd use our own win rate, not the rule of thumb." },
        { q: "\"We had 4x coverage and still missed the target. How?\"", a: "Coverage says how much pipeline there is, not whether the deals close in time. [[hs_coverage]] I'd check three things: deals created too late to close in the quarter, deals whose close date was already in the next one, and a win rate counted from a different stage than the pipeline." },
        { q: "\"Our sales velocity is $1,250 a day. How would you raise it?\"", a: "With one of four levers: more qualified deals, larger deals, a higher win rate, or a shorter cycle. For example, 150 deals times $1,000 times 25%, divided by 30 days, is $1,250 a day. [[sf_velocity]] I'd work out what each lever could add here, and start with the one that is easiest to move." },
        { q: "What is the difference between bookings, revenue, ARR and RPO?", a: "Bookings are the contracts signed in the period. Revenue is the amount recognized under accounting rules. ARR, annual recurring revenue, is the yearly value of recurring contracts at one point in time. RPO, remaining performance obligations, is contracted revenue that is not recognized yet: Cisco reported $46.7 billion at the end of fiscal 2026 (July 25, 2026), up 7% from a year earlier. A contract signed today counts in bookings now and in revenue later. I use the company's definitions, and I say which one a report shows. [[s21-cisco-reports-fourth-quarter-and-fiscal-year a16z-16-startup-metrics]]" }
      ],
      s: "hs_coverage sf_velocity help-articleview a16z-16-startup-metrics"
    },
    {
      id: "forecast",
      group: "pipeline",
      imp: "less",
      title: "Forecast categories, rollups and forecast error",
      terms: ["forecast-category", "weighted-pipeline", "forecast-error"],
      see: "bi#t-reconcile",
      what: "In Salesforce each sales stage maps to a **forecast category**: Pipeline, Best Case, Commit, Closed, or Omitted for lost deals. Totals can count each category alone, or **cumulatively**, adding every category closer to closing. **Forecast error** is the actual minus the forecast. [[sf_map th_forecast fpp]]",
      table: {
        head: ["Category", "Amount", "Cumulative total"],
        rows: [
          ["Closed", "$400K", "$400K"],
          ["Commit", "$300K", "Commit = $300K + $400K = $700K"],
          ["Best Case", "$200K", "Best Case = $900K"],
          ["Pipeline", "$500K", "Open pipeline = $1.0M, without Closed [[th_forecast]]"]
        ]
      },
      why: "Only 1 of 21 descriptions has a forecast as the case, [[count]] so this is Less important. Growth operations at Leidos includes forecasts in its pipeline reviews. [[leidos_job]]",
      more: [
        "**Weighted pipeline** multiplies each deal by its stage probability. HubSpot shows it as amount times deal probability. Example: $100K at 75%, $50K at 90% and $200K at 10% weigh $140K, against $350K unweighted. [[hs_forecast]]",
        "**Weight by your own history.** Closed plus each open category times its past close rate. Say Commit has closed 85% of the time, Best Case 40%, and Pipeline too rarely to count: $400K + $300K x 85% + $200K x 40% = $735K. The rates must come from your own data.",
        "**A manager's adjustment** changes the forecast only, never the deals. So a report on the deals and the forecast page can differ by the amount of the adjustment. [[th_forecast]]",
        "**Error.** Forecast $2.0M, actual $1.7M: the error is minus $300K, or minus 17.6% of the actual. With the forecast as the base it would be minus 15.0%, so say which base you use. If a team reports \"forecast accuracy\", ask how they compute it. [[fpp]]",
        "**Names changed.** As of December 2026, Salesforce Help calls the feature Salesforce Forecasting and says some places still call it Collaborative Forecasts. Some Help pages say Pipeline Forecasts, so know all three names. [[sf_forecasting sf_map]]"
      ],
      breaks: [
        "Adding Commit and Best Case as if both will close. In cumulative totals, Best Case already includes Commit and Closed, so the sum counts those deals twice.",
        "Comparing a cumulative total with a single-category one.",
        "Using the forecast as the base of the error in one report and the actual in another."
      ],
      checks: [
        "Do the table's rollups from memory.",
        "Work the error example both ways, and say which base you'd use and why."
      ],
      next: [
        { q: "\"The forecast was off by 15% two quarters in a row. What do you do?\"", a: "Check if it was too high both times, find which category missed most, and weight that category by its real past close rate." }
      ],
      q: "\"How would you build next quarter's forecast?\"",
      a: "I'd build it from two sides and compare them. From the deals: take what's already closed, then add the open deals by category, each weighted by how often deals in that category actually closed in past quarters, not by the stage's default probability. From history: look at what we closed in the same quarter in the last few years, adjusted for the trend and for changes in the team. If the two numbers are far apart, that's a finding in itself, and I'd look at which deals explain the gap. I'd also take out deals with close dates in the past or no activity for a month, because they inflate every method. Then I'd show leaders one number with a range, and the three largest deals that decide where in that range we end up. After the quarter I'd measure the error and adjust the weights.",
      short: "I build it from two sides and compare them. From the deals: what's already closed, plus each open category weighted by how often it really closed in past quarters. From history: the same quarter in the last few years, adjusted for the trend and changes in the team. I show leaders one number with a range, and after the quarter I measure the error and adjust the weights.",
      points: ["**From the deals.** Closed, plus each open category times its real past close rate.", "**From history.** The same quarter in past years, adjusted for the trend and changes in the team.", "**Compare the two.** If they are far apart, find the deals that explain the gap.", "**Clean first.** Take out close dates in the past, and deals with no activity for a month.", "**One number, a range.** Name the three largest deals that decide it, and measure the error after the quarter."],
      basis: "sample",
      s: "th_forecast fpp"
    },

    // ------------------------------------------------------------ CRM data
    {
      id: "objects",
      group: "crm",
      imp: "less",
      title: "Leads, contacts, accounts and opportunities",
      terms: ["lead-conversion", "account-hierarchy", "sf-external-id"],
      see: "design#t-crm",
      what: "A **lead** is a person who may become a customer but hasn't been qualified yet. An **account** is a company, a **contact** is a person at it, and an **opportunity** is a possible deal with an amount, a stage and a close date. Converting a qualified lead creates or matches an account and a contact, and also an opportunity unless the seller says not to. [[sf_convert sf_leadconvert]]",
      table: {
        head: ["Record", "What one row means", "Watch out for"],
        rows: [
          ["Lead", "One person, not yet qualified", "The same person entered twice from two forms"],
          ["Account", "One company, or one location of it", "A chain whose locations are separate accounts, with no parent"],
          ["Contact", "One person at an account", "A person who changed jobs and still sits at the old company"],
          ["Opportunity", "One possible deal", "Several open deals for the same purchase"]
        ]
      },
      why: "Salesforce is named in 2 of 3 postings we read, and Clipboard lists its data model as a nice-to-have, but only 1 of the 18 candidate reports in our count describes an interview built around a CRM. [[count clip_job]] Know the words well enough to read the data in a case.",
      more: [
        "**Say what one row means** before you count anything. \"One row per facility\" and \"one row per company\" give different totals.",
        "**Convert into what already exists.** A lead from a company that's already in the CRM should be converted into that account, not into a new one. The seller can also skip creating an opportunity when there is no deal yet. [[sf_leadconvert]]",
        "**People change jobs.** Median time with the current employer was 4.1 years in January 2026, so every year some of your contacts change jobs and their records go out of date. [[bls_tenure]]"
      ],
      breaks: [
        "Counting leads and contacts together, so one person is counted twice.",
        "Treating each location of a chain as a separate customer in a report about customers.",
        "Joining opportunities to contacts and summing the amount, so a deal is counted once per contact."
      ],
      checks: [
        "Draw the four records and how they connect, from memory.",
        "Say what happens when a lead is converted, in one sentence.",
        "Practice: \"How many customers do we have?\" Say which object and which rule you'd count with."
      ],
      q: "\"How many customers do we have? Write me the logic.\"",
      a: "First I'd ask what a customer means here. Is it a company that has ever signed, or one with an active contract today? And is a chain with ten locations one customer or ten? Once that's agreed, I'd count accounts, not contacts or leads, because one company can have many people. I'd take accounts with at least one won opportunity whose contract is still active, or an active subscription if we track those on the account. If locations are separate accounts under a parent, I'd count distinct parents for \"how many companies\" and distinct locations for \"how many sites\", and show both. Before giving the number, I'd check for the same company entered twice, because duplicates would inflate the count. And I'd write the definition down next to the number, so the next person who asks gets the same answer.",
      short: "First I'd ask what a customer is: any company that ever signed, or one with an active contract, and is a chain of ten locations one customer or ten? Then I'd count accounts, not contacts, with a won opportunity whose contract is still active. I'd check for the same company entered twice, show both companies and locations if each location is its own account, and write the definition next to the number.",
      points: ["**Ask what counts.** Ever signed or active today, and is a chain one customer or ten?", "**Count accounts.** Not contacts or leads, because one company can have many people.", "**The rule.** Accounts with a won opportunity whose contract is still active.", "**Both totals.** If each location is its own account, count distinct parents for companies and distinct locations for sites.", "**Check and write down.** Look for companies entered twice, and put the definition next to the number."],
      basis: "sample",
      next: [
        { q: "\"What happens when a seller converts a lead?\"", a: "It creates or matches an account and a contact, and also an opportunity, unless the seller skips that because there is no deal yet. [[sf_convert sf_leadconvert]] If the company is already in the CRM, convert the lead into that account, not into a new one. [[sf_leadconvert]] Otherwise the same company is in there twice." },
        { q: "\"A chain has ten locations in the CRM, with no parent account. What goes wrong?\"", a: "It counts as ten customers, so a count of companies comes out too high. I'd set up one parent account, link the ten locations to it, and report both numbers: one company and ten locations." },
        { q: "\"You joined opportunities to contacts, and the pipeline total doubled. Why?\"", a: "Because each deal is now counted once per contact, so a deal with two contacts counts twice. I'd go back to one row per deal, add up the amounts there, and only then look at the contacts." }
      ],
      s: "sf_convert"
    },
    {
      id: "dupes",
      group: "crm",
      imp: "more",
      title: "Duplicates: match, choose a survivor, merge",
      terms: ["matching-rule", "survivorship-rule", "account-hierarchy"],
      what: "Duplicates are the same company or person entered more than once. Cleaning them has three steps: **match** the records that may be the same, decide which record **survives** and which values it keeps, and **merge**. A wrong merge is worse than a missed one, because it mixes two real customers and is hard to undo.",
      table: {
        head: ["Tool", "What it does", "Limit to know"],
        rows: [
          ["Salesforce matching rule", "Finds possible duplicates, by exact or fuzzy comparison of fields", "Does nothing until a duplicate rule or a duplicate job uses it [[th_dupes sf_duprules]]"],
          ["Salesforce duplicate rule", "Blocks the save, or allows it with an alert, and can report it", "Through the API, an alert rule blocks the save [[sf_duprules]]"],
          ["Salesforce merge", "A main record plus up to two others", "In Apex, the main record's values win, even blank ones [[sf_merge]]. On the merge screen you choose the values to keep [[sf_mergeui]]"],
          ["HubSpot", "Matches contacts by email and companies by domain; merges two at a time (as of December 2026)", "Merges can't be undone [[hs_dedupe hs_merge]]"]
        ]
      },
      why: "Clipboard's posting names merges, deduplication, account mapping and enrichment as duties. [[clip_job]] No description in our count names cleanup as the task (0 of 21), but duplicates break the counts in an analysis case, and one hiring vendor's practice task plants a possible duplicate among its problems. [[count opus_ws]]",
      more: [
        "**Same website is not the same account.** Twelve locations of one operator can share a website. They are a family of accounts under a parent, not twelve duplicates. Salesforce's standard rule never matches on the website alone. [[sf_stdmatch]]",
        "**Rules miss records saved together.** A rule set to block or alert compares records saved together only with records already saved, not with each other, so both copies get in. A rule set to report still lists them. So dedupe a load file before you load it. [[sf_duprules]]",
        "**Keep a map of what was merged into what.** In Salesforce, a merged-away record keeps the ID of the survivor in MasterRecordId. Use it to repoint counts and other systems. [[sf_account]] If a survivor was itself merged away later, follow its MasterRecordId too, until you reach a record that still exists. Merged-away records stay in the Recycle Bin for up to 15 days, so build the map soon after the merge, with a query that includes deleted records, such as queryAll. [[sf_merge]]",
        "**Merge math.** One Salesforce merge handles three records, so seven copies of one company take three merges. [[sf_merge]]"
      ],
      breaks: [
        "Merging on the name alone, so two different clinics called \"Main Street Clinic\" become one.",
        "Choosing the newer record as the survivor, when the older one has the contracts and the history.",
        "Copying a value to the wrong record before an Apex merge, because the main record's blanks win."
      ],
      checks: [
        "Write your matching rule in plain words: which fields, exact or fuzzy, and what counts as a match.",
        "Decide your survivor rule: for example, the record with won deals and billing history, then the oldest.",
        "Plan a review list for close calls instead of merging them.",
        "Practice explaining why two records that look alike are not duplicates."
      ],
      next: [
        { q: "\"How do you know your matching found the real duplicates?\"", a: "Test it on pairs whose answer I know, including look-alikes that must not merge, and count both kinds of mistake." },
        { q: "\"Two records have different phone numbers. Which do you keep?\"", a: "The one from the more trusted source, or the newer one with evidence. Keep the other in a note or a second field, don't throw it away." },
        { q: "\"What would you watch after the new duplicate rule goes live?\"", a: "Blocked saves by user and by integration, new duplicates per week, and complaints. A rule that blocks a nightly load can fail without anyone noticing, and through the API an alert blocks the save too. So start with a rule that allows the save and only reports the duplicate, then block. [[sf_duprules sf_dupheader]]" }
      ],
      q: "\"We think 10% of our accounts are duplicates. How would you clean them up?\"",
      a: "I'd go in four steps, and I'd change nothing until the last one. First, measure: normalize names, addresses, phones and websites, then group records that match on strong keys, such as the same address and phone, and on weaker ones, such as a similar name in the same city. Second, sort the groups. Clear duplicates go in one list. Close calls, like the same website but different addresses, go to a review list, because they're often separate locations of one company. Those need a parent account, not a merge. Third, choose a survivor for each group: the record with won deals and billing history first, then the oldest. I'd copy any values the survivor lacks before merging. Fourth, merge in small batches, starting with the clearest groups, keep a map of every merged ID to its survivor, and recount afterwards to check the result. I'd also add a rule to stop new duplicates.",
      short: "I change nothing until the last of four steps. First I normalize names, addresses and phones, and group the accounts that match. Then I split clear duplicates from close calls, which go to a review list, because they're often locations of one company. Each group keeps the record with won deals and billing history, and I merge in small batches, with a map of what went into what.",
      points: ["**Measure first.** Normalize names, addresses and phones, then group on strong keys and on weaker ones.", "**Clear or close.** Clear duplicates in one list; close calls go to review, because they're often locations, which need a parent, not a merge.", "**Choose a survivor.** Won deals and billing history first, then the oldest, and copy in the values it lacks.", "**Merge in batches.** Start with the clearest groups, keep a map of merged IDs, and recount.", "**Stop new ones.** Add a rule that catches duplicates as they come in."],
      basis: "sample",
      s: "sf_stdmatch sf_merge sf_duprules"
    },
    {
      id: "hygiene",
      group: "crm",
      imp: "more",
      title: "Keeping data clean: required fields, validation rules and owners",
      terms: ["validation-rule", "required-field", "record-owner"],
      what: "Clean data is cheaper to keep than to fix. Stop bad data at entry with **required fields** and **validation rules**, find what slips through with regular reports, and give every record an **owner** who is responsible for it.",
      table: {
        head: ["Problem", "Stop it at entry", "Find it later"],
        rows: [
          ["Empty important field", "A field required on every save, not only on the screen [[sf_required]]", "A report of records where it is empty"],
          ["Impossible value", "A validation rule, such as one that stops a billing country that is not a valid two-letter code [[th_validation]]", "A weekly check of the same condition"],
          ["Deal left open for months", "Make sellers update stage and close date", "Open deals with a close date in the past"],
          ["No owner, or an owner who left", "For leads, an assignment rule that sends each one to a user or a queue [[sf_assign]]", "Accounts whose owner is inactive or missing"]
        ]
      },
      why: "Clipboard wants someone who guards data quality before changes reach production. [[clip_job]] Leidos asks its analyst to improve CRM data quality and user adoption. [[leidos_job]] CRM data quality is named in 5 of 8 growth operations postings. [[count]]",
      more: [
        "**Required on the screen is not required.** A field made required only on the page layout still lets imports and integrations save without it. A field required on every save applies to the API too. [[sf_required]]",
        "**A validation rule describes the bad data.** When its formula is true, the save stops with your message. Example: a billing country that is not a valid two-letter code. [[th_validation]] Be careful with a rule such as close date before created date: a deal entered after it was won has exactly that, and is fine.",
        "**Getting sellers to use the CRM.** Ask for fewer fields, fill in what can be filled automatically, and show sellers a report that helps them, such as their own pipeline. Ask managers to review deals from the CRM in their meetings, so sellers see that the data gets used."
      ],
      breaks: [
        "Making twenty fields required, so sellers type anything to get past them.",
        "A validation rule that blocks a nightly integration, so the load fails silently.",
        "Cleaning data once, with no check that keeps it clean."
      ],
      checks: [
        "Write one validation rule in plain words, and the message the user sees.",
        "List five checks you'd run every week on a CRM, and who gets each list.",
        "Prepare a story about data that you made easier to keep clean."
      ],
      next: [
        { q: "\"Sellers say the CRM is a waste of time.\"", a: "Ask which fields they fill in that nobody uses, remove those, and give them something back: a list of their accounts with new signals, for example." },
        { q: "\"Which fields would you remove?\"", a: "The ones nobody uses: fields that appear in no report, rule or integration, and are rarely filled. Ask the owner of each report first, and hide a field before you delete it." },
        { q: "\"How would you know the sellers use it more?\"", a: "The share of open deals updated in the last 14 days, before and after the change. I'd also compare the share with a close date in the future, and how many managers run their deal reviews from the CRM." }
      ],
      q: "\"Our pipeline report has deals with close dates in the past. How do you fix it for good?\"",
      a: "First the ones there now. I'd pull every open deal with a close date in the past, group them by owner, and send each owner their list with a deadline: update the date and stage, or close the deal as lost. Deals whose owner has left go to their manager. Then I'd make it hard to happen again. A weekly report of open deals with past close dates goes to each manager, so they can follow up in their deal reviews. In the forecast, those deals shouldn't count until they're updated. I'd be careful with a validation rule that blocks saves on these deals, because it can also block other updates and integrations. So I'd test it in a sandbox first. After a month I'd measure the number of stale deals each week, and report whether it's going down.",
      short: "First the ones there now: each owner gets a list with a deadline to update the deal or close it as lost. Then a weekly report goes to each manager for their deal reviews, and those deals don't count in the forecast until they're updated. I'd test a validation rule in a sandbox first, because it can block other updates too. After a month, I measure whether the number is falling.",
      points: ["**Fix today's list.** Each owner gets their deals and a deadline; if the owner left, the manager does.", "**Weekly report.** Open deals with past close dates go to each manager for their deal reviews.", "**Forecast.** These deals don't count until someone updates them.", "**Careful with rules.** A validation rule can block other updates and integrations, so test it in a sandbox.", "**Measure it.** Count the stale deals each week, and report after a month if it is going down."],
      basis: "sample",
      s: "sf_required th_validation"
    },
    {
      id: "bulk",
      group: "crm",
      imp: "more",
      title: "Bulk changes without breaking production",
      terms: ["upsert", "sf-external-id", "dry-run", "idempotent", "sandbox"],
      see: "design#t-idempotency design#t-sync se#t-sfdc",
      what: "Changing thousands of records at once is where operations does the most damage. A safe bulk change has a **backup**, a **dry run** that shows what would change, a small first batch, and a way to **undo**. A job that runs every night must give the same result when it runs twice.",
      table: {
        head: ["Step", "What you do", "Why"],
        rows: [
          ["Rehearse", "Run it in a Full sandbox, which copies all the data, or a Partial Copy sandbox, which copies a sample of it. A Developer sandbox copies only the setup [[sf_sandbox]]", "Find the rules and triggers that fire"],
          ["Back up", "Export the records and the fields you will change", "So you can put them back"],
          ["Dry run", "Print what would change, and count it", "A count far from what you expected stops the job"],
          ["Small batch", "Change 50 records, then check them", "Mistakes stay small"],
          ["Check", "Recount, and compare with the dry run", "Proves it did what you said"]
        ]
      },
      why: "Clipboard's posting asks for someone \"comfortable being the last line of defense before changes affect production systems and large datasets\", and names data sync pipelines among the systems the analyst owns. [[clip_job]] One hiring vendor's published practice task asks for a dry-run change list, a test plan, a staged rollout and recovery limits. [[opus_ws]]",
      more: [
        "**Upsert on an External ID** creates a record when none matches, updates it when exactly one matches, and returns status 300 and writes nothing when several match. So a rerun updates instead of creating copies, and a 300 tells you there are duplicates to fix. [[sf_upsert]]",
        "**Duplicate rules can block a script.** Through the API, a rule set to alert blocks the save, unless the call says to allow it. [[sf_duprules sf_dupheader]]",
        "**Moving owners by API moves only the record.** A script that changes 5,000 account owners leaves their contacts and open deals with the old owner unless it moves them too. [[sf_owner]]",
        "**Keep IDs as text.** Codes such as 015009 lose their leading zero when a tool reads them as numbers.",
        "**Large loads.** Salesforce suggests Bulk API 2.0 above 2,000 records, and sending only the fields that change. [[sf_ldv]]",
        "**Limits per transaction.** Salesforce caps what one transaction can do, and calls the caps governor limits. A trigger, code that runs when records are saved, gets the records in batches of 200. Apex, Salesforce's own programming language, may run 100 SOQL queries and 150 DML calls (inserts, updates and deletes) per transaction when it runs right away rather than in the background. [[qb4_th_bulk]] So an automation that works on one record can fail on a load. A prep site's list for solutions architects asks how you work within these limits. [[qb4_prepfully]]"
      ],
      breaks: [
        "A job that creates new records on every run, so a rerun doubles them.",
        "No backup, so a wrong owner change can't be undone.",
        "Changing accounts and forgetting the deals and contacts under them."
      ],
      checks: [
        "Say the five steps of the table in order, without looking.",
        "Explain why upsert on an External ID makes a nightly job safe to rerun.",
        "Practice: \"Move 5,000 accounts to new owners by Friday.\" What do you ask before you start?"
      ],
      next: [
        { q: "\"Your automation works on one record and fails when 5,000 are loaded. Why?\"", a: "Triggers get the records in batches of 200, and each transaction has caps, such as 100 SOQL queries, so code that queries or saves once per record runs out. Query once for the whole batch, and save in one call. [[qb4_th_bulk]]" },
        { q: "\"The job failed halfway. What now?\"", a: "Check which records changed from the log, fix the cause, and rerun. If it is safe to run twice, the rerun only does the rest." },
        { q: "\"How do you undo it?\"", a: "Load the backup of the changed fields for the records in the log, then check a sample by hand." }
      ],
      q: "\"A sales leader wants 5,000 accounts moved to new owners by Friday. What do you do?\"",
      a: "I'd say yes to the goal and ask three questions first. What's the rule for who gets what? Should open deals and contacts move with the accounts? And are there accounts that must not move, such as ones with a renewal this month? Then I'd prepare it safely. I'd write the new owner for each account in a file, and run a dry run that lists every change with a count by new owner, so the leader can check it looks fair. I'd export the current owners as a backup. I'd rehearse in a sandbox that holds a copy of the data, to see which rules and automations fire on an owner change. On the day, I'd move a small batch first, check it, then the rest, and move the deals and contacts with them if that's what we agreed, because changing the account alone doesn't. Afterwards I'd recount by owner, compare with the dry run, and send the leader the summary.",
      short: "I say yes to the goal and ask three things: the rule for who gets what, whether open deals and contacts move too, and which accounts must not move. Then I export the current owners as a backup, do a dry run with a count by new owner, and rehearse in a sandbox. On the day, a small batch goes first, then the rest, and I recount against the dry run.",
      points: ["**Three questions.** Who gets what, do deals and contacts move too, and which accounts must stay?", "**Dry run.** List every change, with a count by new owner that the leader can check.", "**Backup and rehearsal.** Export the current owners, and rehearse in a sandbox that holds a copy of the data.", "**Small batch first.** Check it, then move the rest, with deals and contacts if that was agreed.", "**Recount.** Compare the owners with the dry run, and send the leader the summary."],
      basis: "sample",
      s: "sf_owner sf_upsert sf_sandbox"
    },

    // ------------------------------------------------------------ territories, routing and quota
    {
      id: "capacity",
      group: "territory",
      imp: "less",
      title: "Quota and capacity: how many sellers do we need?",
      terms: ["sales-quota", "ramp-time", "quota-attainment"],
      what: "A **capacity plan** asks how many sellers it takes to reach a target, given what one seller can sell. New sellers need months to reach full speed, which is their **ramp**, and not everyone reaches quota, so the plan counts both. [[bridge]]",
      table: {
        head: ["Input", "Example", "Where it comes from"],
        rows: [
          ["Bookings target", "$9.6M for the year", "The company plan"],
          ["Quota per seller", "$960K", "The median in a 2026 survey [[bridge]]"],
          ["Expected attainment", "80%", "Your own history"],
          ["Sellers needed", "$9.6M / ($960K x 80%) = 12.5 fully ramped sellers", "A seller hired on January 1 who sells little for 6 months counts as about 0.5 for the year"]
        ]
      },
      why: "Capacity, headcount or resource allocation is the case in 2 of 21 descriptions. [[count]] Know the arithmetic and its inputs.",
      more: [
        "**Benchmarks from the Bridge Group's 2026 survey** of 158 companies: 48% of account executives reached quota, ramp took 6.2 months on average, and the median quota was $960K. It is a survey, so use it as a reference, not a rule. [[bridge]]",
        "**Top-down and bottom-up.** Top-down starts from the company's financial goal and divides it. Bottom-up starts with managers and sellers setting quotas they believe they can reach, which then go up to the leaders. Most companies mix the two. Salesforce's rule of thumb is a quota that at least half the team can reach. [[sf_quota]]",
        "**Over-assignment** means the sellers' quotas add up to more than the team's target. Example: quotas of $11M under a $10M target is 10% over-assigned. Forrester warns that it is fine only if the commission rate allows for it, and that most companies don't do that. [[forrester_quota]]"
      ],
      breaks: [
        "Counting a new hire as a full seller from day one.",
        "Assuming everyone reaches 100% of quota.",
        "Hiring to the plan in the last quarter, when the new sellers can't ramp in time."
      ],
      checks: [
        "Work the table's example, then change attainment to 60% and say what happens.",
        "Explain ramp and attainment in one sentence each."
      ],
      q: "\"Next year's target is $12 million. How many sellers do we need?\"",
      a: "I'd start with what one seller really brings in. Say the quota is $1 million, and last year sellers reached about 80% of it on average. Then one fully ramped seller is worth about $800,000, so $12 million needs 15 fully ramped sellers. Next, ramp: a seller hired this year sells little for the first months. If ramp takes about six months and new sellers sell little until then, someone hired in January counts as about half a seller for the year, and someone hired in July counts for almost nothing. So with 10 sellers today, five new hires are not enough: hired in January, they add only about two and a half. We'd need about ten, early in the year, or a lower target. I'd also allow for people leaving, using last year's rate. Then I'd show leaders the answer as a range, with the two inputs that move it most, attainment and ramp, because small changes there change the hiring plan a lot.",
      short: "Say the quota is $1 million and sellers reach 80% of it on average. Then one fully ramped seller brings in $800,000, so $12 million needs 15 of them. With a six-month ramp, a January hire counts as about half a seller for the year, so with 10 sellers today I'd need about ten hires early in the year, not five. I'd show it as a range, because attainment and ramp move it a lot.",
      points: ["**One seller's worth.** Quota times attainment: $1 million at 80% is about $800,000.", "**Full sellers needed.** $12 million divided by $800,000 is 15 fully ramped sellers.", "**Ramp.** If it takes about six months, a January hire counts as about half, and a July hire for almost nothing.", "**How many to hire.** With 10 today, about ten more early in the year, or a lower target.", "**A range.** Allow for people leaving, and show how attainment and ramp change the answer."],
      basis: "sample",
      next: [
        { q: "\"What if sellers reach only 60% of quota, not 80%?\"", a: "Then each seller brings in about $600,000, and $12 million needs 20 fully ramped sellers instead of 15. One input changed and the plan grew by five fully ramped sellers, so I'd check last year's attainment before I show any headcount." },
        { q: "\"Where do your attainment and ramp numbers come from?\"", a: "From our own history first: what sellers really reached last year, and how long new ones took to get there. A 2026 survey of 158 companies gives a reference: ramp took 6.2 months on average, and 48% of account executives reached quota. [[bridge]] That 48% is a share of people, not the average attainment, so I'd keep it out of the formula." },
        { q: "\"Can't we just raise the quota instead of hiring?\"", a: "Only while sellers can still reach it, because the plan rests on what they really bring in, not on what we ask for. One rule of thumb is a quota that at least half the team can reach. [[sf_quota]] If the quota goes up but sellers still bring in the same amount, we need the same number of people." }
      ],
      s: "bridge sf_quota"
    },
    {
      id: "territory",
      group: "territory",
      imp: "less",
      title: "Territories and fair account distribution",
      terms: ["territory", "account-hierarchy"],
      what: "A **territory** is a set of accounts, defined by rules such as region, industry or company size, plus the sellers who work them. Good territories are balanced: each has about the same chance of reaching its quota. In Salesforce the feature is called Sales Territories (as of December 2026), formerly Enterprise Territory Management. [[th_terr sf_terr]]",
      table: {
        head: ["Split by", "Example rule", "Risk"],
        rows: [
          ["Region", "Billing state in CA, OR or WA goes to West", "One big state outweighs three small ones"],
          ["Size", "Revenue under $50M is small business, above is enterprise", "Sizes in the data are wrong or missing"],
          ["Industry", "Hospitals to one team, clinics to another", "An account fits two industries"],
          ["Named accounts", "A list of large accounts per seller", "The list goes stale"]
        ]
      },
      why: "Territory design is the case in none of the 21 descriptions, [[count]] but Clipboard's analysts own an account distribution system, [[clip_job]] so know how fairness is judged.",
      more: [
        "**Plan the new model next to the old one.** In Salesforce a territory model can be planned while the current one stays active, and only one model is active at a time. [[sf_terr]]",
        "**Judge balance with numbers:** accounts per seller, total potential per seller, and last year's bookings per territory. In the Bridge Group's 2026 survey, 48% of account executives reached quota. [[bridge]] So if only 3 of 20 sellers (15%) reach it, suspect the quotas or territories before the sellers.",
        "**Rules of engagement** say who owns an account when two rules disagree, such as a new location of a company whose other locations already have an owner."
      ],
      breaks: [
        "Moving accounts in the middle of a deal, so the seller who did the work loses it.",
        "Rules that leave some accounts in no territory.",
        "Balancing by account count when the accounts differ hugely in size."
      ],
      checks: [
        "Describe how you'd check that territories are fair, with three numbers.",
        "Say what happens to open deals when an account moves."
      ],
      q: "\"Two sellers say their territories aren't fair. How would you check?\"",
      a: "I'd compare the territories on numbers, not opinions. First, potential: how many accounts each has, and how much they could buy, using company size or past spending. Second, results: last year's pipeline created, win rate and bookings in each territory, because a territory can look big and still produce little. Third, workload: how many active deals and open accounts each seller handles. I'd look at all sellers, not only the two who complained, so the answer is fair to everyone. If one territory has much more potential, I'd propose moving a few accounts that have no open deals, so nobody loses work in progress, and adjusting the quota to match. Then I'd show both sellers the same table, explain the rule, and agree on a date to check again. If the numbers are balanced, I'd show them that too, and look at what the more successful seller does differently.",
      short: "I'd compare every seller's territory on numbers, not only these two. Three things: potential, meaning how many accounts there are and how much they could buy; last year's results; and workload. If one has much more potential, I'd propose moving a few accounts that have no open deals and adjusting the quota to match. Then I'd show both sellers the same table and agree on a date to check again.",
      points: ["**All sellers.** Compare every territory on the same numbers, not only these two.", "**Potential.** How many accounts each has, and how much they could buy.", "**Results and workload.** Last year's pipeline, win rate and bookings, and the active deals each seller handles.", "**If it's uneven.** Propose moving a few accounts with no open deals, and adjusting the quota to match.", "**Show the table.** Both sellers see the same numbers and the rule, and you agree on a date to check again."],
      basis: "sample",
      next: [
        { q: "\"Only 3 of our 20 sellers reached quota. What does that tell you?\"", a: "Look at the quotas and territories before the sellers, because only 15% reached it. In a 2026 survey, 48% of account executives did. [[bridge]] I'd compare accounts per seller, total potential per seller and last year's bookings per territory, to see whether the three who made it had the best ones." },
        { q: "\"What happens to open deals when an account moves?\"", a: "The seller who did the work should not lose them, so I'd start with accounts that have no open deals. If an account with an open deal has to move, I'd agree with both sellers first on who finishes it, and write that down as a rule." },
        { q: "\"How would you move to new territories without stopping sales?\"", a: "Plan the new model next to the old one, and switch only when it's complete. In Salesforce the old model stays active while you plan, and only one is active at a time. [[sf_terr]] Before the switch, check that every account falls in a territory, and that there is a rule for when two rules disagree." }
      ],
      s: "th_terr sf_terr"
    },
    {
      id: "routing",
      group: "territory",
      imp: "less",
      title: "Lead routing: match first, then rotate",
      terms: ["round-robin", "speed-to-lead", "account-hierarchy"],
      what: "**Routing** decides which seller gets a new lead or account. The usual order: first match it to an existing account and its owner, then apply territory rules, and only then rotate among the sellers who are free. Speed matters, because leads go cold fast. [[leandata hbr_leads]]",
      table: {
        head: ["Method", "How it works", "Good for"],
        rows: [
          ["Match to the account", "The owner of the company or its parent gets it [[leandata]]", "Keeps one seller per customer"],
          ["Rules", "By region, size or industry, in a numbered list [[sf_assign]]", "Clear territories"],
          ["Round robin", "The next seller in turn [[hs_rotate]]", "Even spread among equals"],
          ["Weighted", "A ramping seller gets a smaller share, such as 10% to 15% of the team's leads at first, raised as they ramp [[revhero]]", "Mixed experience"]
        ]
      },
      why: "Routing is the case in none of the 21 descriptions, [[count]] but Clipboard names account distribution among the systems its analysts own. [[clip_job]] If you apply there, give it more time.",
      more: [
        "**HubSpot** can rotate records to owners in a workflow, with load balanced, round robin or random spreading, and can skip sellers who are set to away. [[hs_rotate]]",
        "**Weighted shares** are weight divided by the sum of weights: weights 1, 1 and 0.5 give 40%, 40% and 20%.",
        "**Speed to lead.** Research in Harvard Business Review found that most companies answer online leads too slowly. [[hbr_leads]] A routing vendor says a reply within five minutes greatly improves the chance of reaching the person, compared with 30 minutes or more. [[leandata]] So set a target in minutes for working hours."
      ],
      breaks: [
        "Round robin before matching, so a known customer gets a new seller.",
        "A seller on vacation who keeps getting leads.",
        "A rule nobody can explain when a seller asks why a lead went elsewhere."
      ],
      checks: [
        "Write a routing order in four steps for a new lead.",
        "Work out the weighted shares for three sellers with weights 1, 1 and 0.5."
      ],
      next: [
        { q: "\"A new location of a chain comes in. Rotation says Rep B, but Rep A owns the chain's other five locations.\"", a: "Rep A, because matching to the account comes before rotation. Then check that the parent account is set, so it routes right next time." }
      ],
      q: "\"Design our lead routing so it's fast and fair.\"",
      a: "I'd route in a fixed order. First, match: is this person or company already in the CRM, or part of a company we know, such as a new location of an existing customer? If yes, it goes to that account's owner. Second, territory: if there's no owner, the rules for region, size or industry pick the team. Third, rotate within that team, but only among sellers who are working today, and with a smaller share for sellers who are still ramping. Fourth, anything that matches no rule goes to a queue that a manager checks every hour, so nothing is lost. For speed, I'd measure the time from the lead's arrival to the first contact, and alert the manager when it passes our target. For fairness, I'd report every month how many leads each seller got, and their quality. And I'd write the rules down in plain words, so any seller can see why a lead went where it went.",
      short: "I'd route in a fixed order. First match: if the person or company is already in the CRM, the lead goes to that account's owner. If there's no owner, territory rules pick the team, and the lead rotates among the sellers working today. Anything that matches no rule goes to a queue a manager checks every hour, and I track the time to first contact and the leads each seller gets.",
      points: ["**Match first.** If the company is already in the CRM, its owner gets the lead.", "**Then territory.** With no owner, rules by region, size or industry pick the team.", "**Then rotate.** Only among sellers working today, with a smaller share for those still ramping.", "**Nothing lost.** Leads that match no rule go to a queue a manager checks every hour.", "**Fast and fair.** Measure the time to first contact, and report how many leads each seller got."],
      basis: "sample",
      s: "leandata hs_rotate"
    },

    // ------------------------------------------------------------ the analysis case
    {
      id: "bottleneck",
      group: "case",
      imp: "more",
      title: "Find the bottleneck, and recommend one thing",
      terms: ["stage-conversion", "customer-cohort", "trade-off", "operating-model", "gross-margin"],
      see: "bi#t-case",
      what: "Most cases end the same way: a business number moved or a team wants to grow, and you must find where the problem is and recommend one thing. Clipboard says there is rarely one right answer, and asks you to show your work, explain trade-offs, state your assumptions and note the questions you would ask. [[clip_hire]]",
      table: {
        head: ["Step", "What you do"],
        rows: [
          ["1. The question", "Say what decision the answer is for, and agree on the metric"],
          ["2. The data", "Check rows, duplicates, empty fields and date ranges before you trust a total"],
          ["3. Split", "By stage, then by segment, seller and time, until one part explains most of the change"],
          ["4. Size it", "Put a number on the cause: how much of the drop it explains"],
          ["5. Recommend", "One action, its expected effect, its risk, and how you'd measure it"]
        ]
      },
      why: "A case of some kind is in 16 of 21 descriptions, and 5 of 21 ask you to analyze go-to-market data and recommend [[count]]. One report, seen only in a search summary, says that Rippling's case asked for bottlenecks in such data [[g_rippling]]. For LinkedIn's case, a reply on Blind advises structure, thought process and data mindset [[b_linkedin]].",
      more: [
        "**Start with the answer.** Open the presentation with your recommendation and the one number behind it. Then show how you got there.",
        "**Data traps are part of the test.** Duplicates that inflate counts, deals with close dates in the past, renamed stages, and a period that is not complete yet. Name the ones you found and what you did.",
        "**Weighing points of view.** One final-round case at Okta looked at how the candidate weighed different points of view (one report, December 2024, for a senior title). [[qb4_g_okta]] When a case gives you views that disagree, write down each side's goal, its evidence and what it gives up. Then recommend one, say what result would change your mind, and say how you would tell the side that loses.",
        "**A case on an operating model.** One Rippling implementation case asked for an operating model (one report, about 2024). [[qb4_g_rippling_ops]] An **operating model** says how a team is set up to do its work: the customer segments, who owns each step and each handoff from first contact to a live, renewing customer, how many accounts one person can carry, the weekly and monthly meetings, and the three numbers that show it works.",
        "**Margin on a deal.** One Salesforce sales operations report (Tokyo, March 2024) asked metric questions, such as the margin on a deal. [[qb4_g_sftokyo]] **Margin** is profit divided by price, and **markup** is profit divided by cost. [[qb4_psu_markup]] A $100 deal that costs $60 has a 40% margin and a 66.7% markup. At 10% off, the profit per deal falls from $40 to $30, so it takes 40 / 30 = 1.33 times the deals to earn the same (worked out)."
      ],
      breaks: [
        "Describing the data without a recommendation.",
        "Ten findings of equal weight, so nobody knows what to do.",
        "A recommendation that the data doesn't support, or no number for its effect."
      ],
      checks: [
        "Practice a 10-minute presentation: answer first, three slides, then the risks.",
        "For each recommendation you make, say how you'd know in a month whether it worked.",
        "Do one practice case with a messy file, and list every data problem you find before you analyze."
      ],
      next: [
        { q: "\"What if you're wrong?\"", a: "Say what would show it early, and make the first step small enough to undo." },
        { q: "\"What would you need to be more sure?\"", a: "Name one piece of data you didn't have, and what it would change." },
        { q: "\"The sales leader disagrees and wants the focus on large hospitals. What do you do?\"", a: "Put both options side by side: each one's goal, evidence and cost. Keep my recommendation if the numbers support it, say what result would change it, and agree on a date to look again." }
      ],
      q: "\"Here is a year of deals. Where should sales focus next quarter?\"",
      a: "I'd begin by checking the data, because it decides whether the answer is right. How many deals, how many duplicates, which fields are empty, and whether the last quarter is complete. Then I'd split the results to find where we win. By segment: which customer sizes and industries have the highest win rate and the largest deals. By source: which channels bring deals that close. And by stage: where deals from each segment get lost. Say mid-size clinics win 35% of the time with a short sales cycle, while large hospitals win 10% and take nine months. Then my recommendation would be to put more of next quarter's effort on mid-size clinics, with the expected effect in pipeline and bookings. I'd state the risks, such as a small sample in one segment, and the assumptions I made. And I'd end with two questions I'd ask the sales leaders, because they know things the data doesn't.",
      short: "First I'd check the data: duplicates, empty fields, and whether the last quarter is complete. Then I'd split the deals by segment, source and stage to find where we win. Say mid-size clinics win 35% of the time and large hospitals only 10%, after nine months: I'd recommend more effort on the clinics, with the bookings I expect from it. I'd end with my assumptions and two questions for the sales leaders.",
      points: ["**Check the data.** Duplicates, empty fields, and whether the last quarter is complete.", "**Split it.** By segment, source and stage, to see where deals are won and lost.", "**Recommend one thing.** For example, more effort on mid-size clinics, with the number behind it and the expected effect.", "**Risks and assumptions.** Such as a small sample in one segment.", "**Two questions.** What you'd ask the sales leaders, because they know things the data doesn't."],
      basis: "sample",
      s: "b_linkedin clip_hire"
    },
    {
      id: "sqlops",
      group: "case",
      imp: "more",
      title: "SQL on CRM data",
      terms: ["soql", "customer-cohort", "survivorship-rule"],
      see: "db#t-window bi#t-sql",
      what: "Sales operations SQL is mostly counting things correctly: deals by stage and month, win rates by segment, accounts that look alike, and the latest stage of each deal. The hard part is not the syntax. It is deciding what one row means, and not counting a deal twice.",
      table: {
        head: ["Question", "The idea in SQL"],
        rows: [
          ["Win rate by segment", "Count won and lost per segment with conditional sums; leave open deals out"],
          ["Possible duplicate accounts", "Group by a cleaned-up key, such as lower-case name plus ZIP, and keep groups with more than one row"],
          ["Latest stage of each deal", "Number the history rows per deal, newest first, and keep row 1"],
          ["Accounts with no active owner", "Left join accounts to active users and keep the ones with no match"]
        ]
      },
      ex: { label: "Win rate by segment", code: "SELECT segment,\n       SUM(CASE WHEN stage = 'Closed Won' THEN 1 ELSE 0 END) AS won,\n       SUM(CASE WHEN stage = 'Closed Lost' THEN 1 ELSE 0 END) AS lost,\n       1.0 * SUM(CASE WHEN stage = 'Closed Won' THEN 1 ELSE 0 END)\n         / NULLIF(SUM(CASE WHEN stage IN ('Closed Won', 'Closed Lost') THEN 1 ELSE 0 END), 0) AS win_rate\nFROM opportunities\nGROUP BY segment;", note: "NULLIF stops a division by zero in a segment with no decided deals. 1.0 makes the division a decimal." },
      why: "SQL is named in 2 of 3 postings: a strong plus at Clipboard, and basic SQL is on Kin's list of what you'll bring. [[clip_job kin_job]] An older Clipboard posting asked for joins, CTEs and window functions. [[count]] Only 1 of 21 descriptions has a timed SQL or Excel test, so expect SQL inside a case more than as a test.",
      more: [
        "**SOQL** is Salesforce's own query language. It has no JOIN: a query starts from one object and reaches related records through their relationships. [[sf_soql]] Clipboard names it as a nice-to-have. [[clip_job]]",
        "**Count after merges with the survivor map.** If activity rows still point to merged-away accounts, map each to its survivor first, then count distinct survivors.",
        "**Rating yourself.** In our later bank of 51 GTM and operations questions, only 1 is about SQL, and it asks how much you have done (HubSpot, 2024). [[qb4_bank qb4_g_hubspot]] Give an honest level and one real example, then offer to write a query. Excel comes up more often, in 3 of the 51, so read the topic The live spreadsheet test too."
      ],
      breaks: [
        "Joining deals to contacts and summing amounts, so each deal counts once per contact.",
        "Dividing by all deals, including the open ones.",
        "Grouping by the raw name, so \"ACME Inc.\" and \"Acme\" stay separate."
      ],
      checks: [
        "Write the four queries in the table on a small made-up table, and check each total by hand.",
        "Say what one row means before every query.",
        "Practice the window function for the latest row per group until you can write it without looking."
      ],
      next: [
        { q: "\"How would you rate your SQL?\"", a: "Your level in one sentence, then what you have written: joins, grouping and window functions, with one real example. Then one thing you have not done yet, such as tuning a slow query." },
        { q: "\"Write one now: the latest stage of each deal.\"", a: "Number each deal's history rows newest first with `ROW_NUMBER() OVER (PARTITION BY deal_id ORDER BY changed_at DESC)`, and keep row 1. Say what one row means before you start." },
        { q: "\"Two changes have the same time. Which one wins?\"", a: "Either, and the pick can change between runs, because the order is not unique. Add a tie-breaker to the order, such as the history row's ID. To see how often it decides, count the deals whose latest time appears twice. Getting one row per deal proves nothing here, because ROW_NUMBER always keeps exactly one. [[qb4_ms_rownumber]]" }
      ],
      q: "\"Find accounts that might be duplicates, using SQL.\"",
      a: "I'd start by making a key that ignores the differences that don't matter. Lower-case the name, remove punctuation and words like \"Inc\" or \"LLC\", and trim the spaces. Then I'd group by that key plus something that should match for the same place, such as the ZIP code or the phone with only its digits, and keep the groups with more than one account. That gives a list of possible duplicates, not a list to merge. Next I'd join each group back to its accounts to show the details side by side: address, owner, won deals, created date. That's what a person needs to decide. I'd also run a looser version, for example the same phone with different names, as a separate list of weaker matches. And I'd report the counts: how many groups, how many accounts, and how many of those have open deals, because those need the most care.",
      short: "I'd make a key that ignores differences that don't matter: the name in lower case, with no punctuation and no \"Inc\" or \"LLC\". Then I group by that key plus the ZIP code or phone, and keep the groups with more than one account. That gives possible duplicates, not a list to merge, so I join each group back to show address, owner and won deals, and a person decides.",
      points: ["**A clean key.** Lower-case name, no punctuation, no \"Inc\" or \"LLC\", spaces trimmed.", "**Group and count.** Group by the key plus ZIP or phone, and keep groups with more than one account.", "**Join back.** Show address, owner, won deals and created date, because a person decides.", "**Weaker matches.** The same phone with different names goes in a separate list.", "**Report counts.** How many groups, how many accounts, and how many have open deals."],
      basis: "sample",
      s: "clip_job"
    },
    // Added 2026-12-23 from the question bank (research note 45): the round itself. The functions are in the study guide.
    {
      id: "sheettest",
      group: "case",
      imp: "more",
      title: "The live spreadsheet test",
      terms: ["pivot", "xlookup"],
      see: "bi#t-live",
      what: "Some operations loops include a spreadsheet test: a file and a list of short tasks, done against a clock or while someone watches. It checks speed with Excel and care with the numbers. The functions are explained in the topic Excel, and a method for timed tests in the topic Excel and SQL analysis. This topic is about the round: what they hand you, how to work and talk, and how to check your numbers.",
      table: {
        head: ["What was reported", "Where and when", "What it means for you"],
        rows: [
          ["A live technical test in Excel", "Revenue operations at Figment, November 2025 [[qb4_g_figment]]", "Someone watches, so say each step"],
          ["Which Excel functions and formulas you use", "Revenue operations at Signifyd, May 2025 [[qb4_g_signifyd]]", "Name the few you use, each with a task it solved"],
          ["Formulas and pivot tables as the main thing to prepare", "Sales strategy and operations at Salesforce, June 2025 [[qb4_g_sfops]]", "Practice pivot tables until they are quick"],
          ["About 10 tasks in 15 minutes: pivot tables, splitting text, rewriting dates, conditional formatting", "Implementation analyst at Enforce, about mid 2024 [[qb4_g_enforce]]", "Speed on small cleanup tasks"],
          ["Lookups, the smallest and largest value, recording a macro, reading a SQL query", "An Excel task at S&P Global, likely for an implementation analyst, about mid 2024 [[qb4_g_spglobal]]", "Know MINIFS, MAXIFS and the macro recorder"]
        ]
      },
      why: "Excel comes up in 3 of 51 reported questions for GTM and operations jobs, and SQL in 1 [[qb4_bank]]. Two tests for implementation analysts, one of them with the title not confirmed, add the task lists in the table. Each row rests on one review, read as a search summary, so treat the details as examples, not a syllabus.",
      more: [
        "**Before it starts, ask.** How long, which program and version, whether someone watches, and whether you may search the web. Microsoft lists TEXTSPLIT, for example, for Excel for Microsoft 365, Excel for the web and Excel 2024, but not for Excel 2021. [[qb4_ms_textsplit]]",
        "**Talk in short lines.** Say the task back, name the tool, then work: \"I'll split the name at the comma, then check that every row gave two parts.\" When you are stuck, say what you are trying, and move to the next task rather than going quiet.",
        "**Splitting text.** `TEXTSPLIT(A2, \", \")` spills the parts of A2 across columns, splitting wherever a comma and a space appear together. [[qb4_ms_textsplit]] Without it, select the column, then Data, Text to Columns, Delimited, and tick the delimiters. [[qb4_ms_ttc]]",
        "**Rewriting dates.** `TEXT(A2, \"yyyy-mm-dd\")` shows the date 3 March 2026 as 2026-03-03. The result is text, so keep the real date in its own column for sorting and math. [[qb4_ms_text]]",
        "**Conditional formatting with a formula.** The rule starts with = and must return TRUE or FALSE. To color each open deal whose close date in column C has passed, select the rows and use `=$C2<TODAY()`: the $ keeps column C fixed, and the row number, with no $, moves from row to row. [[qb4_ms_cf qb4_ms_refs]]",
        "**The smallest or largest value that meets a condition.** `MAXIFS(C:C, B:B, \"West\")` gives the largest amount in column C where column B says West, and `MINIFS` the smallest. If nothing matches, both return 0, so a 0 may mean no rows, not a zero amount. [[qb4_ms_maxifs qb4_ms_minifs]]",
        "**What a macro is.** The macro recorder writes each step you take as VBA (Visual Basic for Applications, Excel's programming language). A macro recorded on a range runs only on that range, so rows added later are missed. A .xlsx file can't store the code, so save the workbook as .xlsm. [[qb4_ms_macro qb4_ms_formats]]",
        "**Check every number before you say it.** Compare a pivot table's total with the total of the raw column, and count the rows before and after each filter. Say the check out loud, because care with numbers is part of what they judge."
      ],
      breaks: [
        "Editing the raw data, so a wrong step can't be undone.",
        "Working in silence for ten minutes, so nobody can tell whether you are stuck.",
        "Turning dates into text early, so later sorts and sums go wrong.",
        "Giving a number without checking it against the raw total."
      ],
      checks: [
        "Make a file of 200 made-up deals with messy names and dates, and do 10 small tasks in 15 minutes, out loud.",
        "Practice splitting text, rewriting dates, a conditional format, MINIFS and MAXIFS, and a recorded macro until each takes under a minute.",
        "For each task, say one check that proves the answer.",
        "Prepare a short answer on the functions you use most: three, each with a real task it solved."
      ],
      next: [
        { q: "\"Why a pivot table there, and not a formula?\"", a: "A pivot table is quick for a one-time summary and easy to check. A number that must update when rows are added, or feed another step, is better as a formula." },
        { q: "\"Your total is 3 rows off from ours. Why?\"", a: "Count the rows first: a blank row, a duplicate, a filter left on, or numbers stored as text. Find the 3 rows, say which rule they broke, and fix the step, not only the total." },
        { q: "\"How would you turn this into a weekly report?\"", a: "Keep the raw export on its own tab and build every step from it, so next week is a paste and a refresh. If I record a macro, I test it on a longer file, because it runs on the range it saw. [[qb4_ms_macro]]" }
      ],
      q: "\"Here's a sheet of 500 deals, and you have 15 minutes. First task: split the owner's full name into first and last name.\"",
      a: "Before I touch anything, I'll copy the raw tab, so I can always go back. Let me look at the column first. Most names are written \"Last, First\", a few have no comma, and two have a middle name, which can stay with the first name. So I'll use TEXTSPLIT to split where the comma and space are, into two new columns next to the original, and keep the original. Now the check: I'll count the rows where the second part is empty. There are four, the names with no comma. I won't guess those, because a wrong split puts a person under the wrong name in every report. I'll mark them and come back at the end if there's time. If this version of Excel doesn't have TEXTSPLIT, I'd use Text to Columns on a copy of the column instead, with only the comma ticked, and then TRIM, which removes the space left before each first name. That one's done, so on to the next task. For each task, I'll say the check I used, so you can stop me if you'd like it done another way.",
      short: "First I copy the raw tab, so I can go back. Then I look at how the names are written. If they're \"Last, First\", I use TEXTSPLIT at the comma and space, into two new columns, and I keep the original. Then I count the rows with an empty second part: those had no comma, so I mark them and don't guess. If this Excel has no TEXTSPLIT, I use Text to Columns, then TRIM.",
      points: ["**Copy the raw tab.** Then you can always go back.", "**Look, then split.** For \"Last, First\", TEXTSPLIT at the comma and space, into new columns.", "**Say your check.** Count the rows where the second part is empty.", "**Don't guess.** Mark the names with no comma, and come back at the end if there's time.", "**Plan B.** Without TEXTSPLIT: Text to Columns on a copy of the column, then TRIM."],
      basis: "sample",
      s: "qb4_g_enforce qb4_ms_textsplit"
    }
  ]);
})();
