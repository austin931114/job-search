// BI and analytics engineering interview guide, part 7: 75 questions in five kinds. a is the short spoken answer, detail comes after it, and why is the evidence behind the tag.
(function () {
  var G = window.INTERVIEW.bi;
  G.patterns = [
    { id: "numbers", name: "Queries and numbers: four checks that they are right",
      ask: "A query, two totals or a slow job. They want to hear how you know that the number is right.",
      frame: [
        "**What is one row?** Say it for each table before you join.",
        "**Does anything repeat or go missing?** Count rows before and after each join.",
        "**Does the total match a source you trust?** Say both numbers.",
        "**Explain the gap with amounts.** Then say what stops it from coming back."
      ],
      qs: [
        { id: "q-sql-1", imp: "more",
          q: "You join charging sessions to fee lines and total energy goes from 110 to 150 kWh. What happened?",
          a: "The join repeated each session once per fee line, so some energy was added twice. I would total the fees to one row per session, then join.",
          basis: "points",
          detail: [
            "Six sessions became nine joined rows. Sessions 101, 103 and 105 each have two fee lines, and their energy is 20 + 10 + 10 = 40 kWh. That is the extra 40. The fix:",
            { code: "with fees as (\n    select session_id, sum(amount) as fees\n    from session_fees\n    group by session_id\n)\nselect s.station_id,\n       sum(s.kwh)               as kwh,\n       sum(coalesce(f.fees, 0)) as fees\nfrom sessions s\nleft join fees f on f.session_id = s.session_id\ngroup by s.station_id;" },
            "Result: S1 60 kWh and $32, S2 35 kWh and $15, S3 15 kWh and $6 (tested)."
          ],
          why: "SQL in 93% of postings; BaubleBar asks for people who can reason about \"grain, relationships, cardinality, duplication, nulls\". [[j-baublebar]]" },
        { id: "q-sql-2", imp: "more", q: "Which ranking function keeps only the latest row per driver?",
          a: "`ROW_NUMBER`, because exactly one row gets number 1. `RANK` can give two rows number 1 when there is a tie.",
          basis: "points",
          detail: [
            "Partition by driver, sort by `updated_at` descending, and add a tie-breaker such as `ingested_at` descending. When the same update was loaded twice, `RANK` on `updated_at` alone returned driver D1 twice, and `ROW_NUMBER` returned one row (tested)."
          ],
          why: "Carrot and BaubleBar postings name window functions; [[j-carrot j-baublebar]] candidates report them at Alma. [[c-alma]]" },
        { id: "q-sql-3", imp: "less", q: "Why might `NOT IN` return no rows at all?",
          a: "The list probably has a null in it. Then the check is never true. I use `NOT EXISTS`.",
          basis: "points",
          detail: [
            "With a null in the list and no match, the check gives null, [[pg-sub]] and `WHERE` keeps only rows where the condition is true. [[pg-select]] `NOT EXISTS` asks whether a matching row exists, so a null in the other table does not break it."
          ],
          why: "No posting or employer guide names it. It is a standard trap (our advice)." },
        { id: "q-reconcile-1", imp: "more",
          q: "Finance says October revenue is lower than your dashboard. What are your first questions?",
          a: "What does each number include? Which date does each use? When was each pulled? And which one have we agreed to trust?",
          basis: "points",
          detail: [
            "Ask all four before you name a cause. The recruiter's guide treats three or more questions first as a good sign [[k-bi]] (blog only). Then say the order of work: same period, same moment, compare by ID, name the causes with amounts."
          ],
          why: "13 of 46 postings (our count), such as Onebrief's posting; [[j-onebrief]] the main exercise in a recruiter's 2026 BI analyst guide [[k-bi]] (blog only)." },
        { id: "q-reconcile-2", imp: "less", q: "The gap is only 1%. Do you stop there?",
          a: "Not yet. I check whether it is one small cause or two big ones that cancel. Then I compare it with the tolerance we agreed.",
          basis: "points",
          detail: [
            "Compare by ID or by segment. If the causes are small and known, write them down and stop. If the gap grows each month, it is a rule difference, and it will not stay at 1%."
          ],
          why: "No direct evidence it is asked (our advice)." },
        { id: "q-reconcile-3", imp: "more",
          q: "Two dashboards show different active customer counts. How do you stop that happening again?",
          a: "I would find the two definitions, get the owners to agree on one, build it once in a shared model, and point both dashboards at it.",
          basis: "points",
          detail: [
            "Sometimes both are valid, such as \"bought in 30 days\" and \"logged in in 30 days\". Then keep both with different names. Retire the old version, with a date. See **Metric definitions and semantic layers**."
          ],
          why: "Metric definitions in 48% of postings (our count); a scenario in a recruiter's 2026 BI developer guide [[k-bidev]] (blog only)." },
        { id: "q-quality-1", imp: "more", q: "You are adding a new data source. Which checks do you set up?",
          a: "I look at the data first: row counts, nulls, repeats, odd values. Then I add checks for freshness, the key, the links, value ranges, and one total that matches the source.",
          basis: "points",
          detail: [
            "Ask the source owner three questions: how late can data arrive, can old rows change, and are deletes real deletes? The answers decide the load method as well as the checks. Start with few checks, then add one each time something breaks."
          ],
          why: "Data quality in 67% of postings, at about the same rate for both title groups (our count)." },
        { id: "q-quality-2", imp: "more",
          q: "A number moved a lot. How do you tell a data problem from a real change?",
          a: "Real changes usually have a shape. They show up in related numbers and make sense by region or product. Data problems tend to be sharp: one source, one hour, or exactly zero.",
          basis: "points",
          detail: [
            "Check freshness and row counts, then split the change by station, day and source. If one station dropped to zero at midnight, it is likely a feed. If all stations fell 10% on a snow day, it is likely real. Then find a second source that would also show it, such as payments."
          ],
          why: "Onebrief asks for people who catch problems \"before they reach stakeholders\"; [[j-onebrief]] Industrial Electric Mfg. wants issues followed \"through to root cause\". [[j-iem]]" },
        { id: "q-quality-3", imp: "less", q: "Your team ignores its data alerts. What do you do?",
          a: "I would look at the last month of alerts and ask how many led to an action. I would fix or delete the ones that never did, and give each one left an owner.",
          basis: "points",
          detail: [
            "Merge repeats: one late source can set off ten alerts. Raise limits that fire on normal days. Keep a short list that stops the pipeline, and send the rest as one daily summary."
          ],
          why: "No direct evidence it is asked (our advice)." },
        { id: "q-speed-1", imp: "less", q: "A dashboard query got slow last month. Where do you look first?",
          a: "At what changed: more data, a new join, a new filter, or more people using it. The query history and the plan will tell me which.",
          basis: "points",
          detail: [
            "Compare a fast run with a slow one: data read, rows after each join, time waiting in line. If it waits before it starts, the warehouse is busy and the query is fine."
          ],
          why: "13 of 25 BI postings (our count); Amazon names tuning and dashboard performance. [[amazon-bie]]" },
        { id: "q-speed-2", imp: "less", q: "`UNION` or `UNION ALL`?",
          a: "`UNION ALL` keeps every row. `UNION` also removes repeats, which costs extra work and can hide real rows.",
          basis: "points",
          detail: [
            "Two sales of the same amount on the same day are not a mistake. `UNION` would drop one of them. Use `UNION ALL`, and remove repeats on purpose, by key, if you need to."
          ],
          why: "An analytics engineering writer lists union types among common concept questions [[b-dbtips]] (blog only)." },
        { id: "q-speed-3", imp: "less", q: "Our warehouse bill doubled. What do you check?",
          a: "Which queries cost the most, and what started recently. Usually it is a few jobs, not everything.",
          basis: "points",
          detail: [
            "Sort last month's queries by cost, then group them by the job or dashboard that ran them. Typical causes are a model that rebuilds in full each hour, a dashboard that refreshes every few minutes, and a warehouse that never pauses. Fix the biggest one and measure again."
          ],
          why: "Two of 46 postings mention this kind of cost (our count). No report names the question." }
      ] },
    { id: "build", name: "dbt, pipelines and Python: four checks for any change",
      ask: "How you build a change, test it, and run it twice without harm.",
      frame: [
        "**Say where the logic belongs:** which layer, which file, which step.",
        "**Say what a second run does.** Rows must not double.",
        "**Say what the test checks:** the keys, the logic or the amount.",
        "**Say how you would undo it.**"
      ],
      qs: [
        { id: "q-dbt-1", imp: "more", q: "Why use `source()` and `ref()` when I could just type the table name?",
          a: "ref tells dbt what to build first, and it points to the right schema for whoever is running it. source does the same job for raw tables, so if a raw table moves I change one line.",
          basis: "points",
          detail: [
            "With a typed table name, dbt cannot see the dependency. It may build in the wrong order, and a development run would read production data. dbt Labs advises selecting from the source, never from a typed name, and doing it in one place. [[dbt-best]] Sources can also have freshness checks. [[dbt-sources]]"
          ],
          why: "For analytics engineer titles. dbt in 76% of those postings; one published rubric names `ref` and `source`." },
        { id: "q-dbt-2", imp: "more", q: "When do you change a view to a table, and a table to incremental?",
          a: "I start with a view. I switch to a table when dashboards query it or it gets slow. I go incremental only when the full rebuild takes too long, because incremental adds ways to be wrong.",
          basis: "points",
          detail: [
            "That order follows dbt's own advice: start with views, use tables for anything a BI tool queries, and do not start with incremental. [[dbt-mat]] Before going incremental, check whether a cheaper fix works, such as filtering earlier or splitting one heavy step."
          ],
          why: "For analytics engineer titles. A named exam topic; [[dbt-exam]] one published rubric grades using the right technique for the right reasons." },
        { id: "q-dbt-3", imp: "less",
          q: "The project has 400 models. How do you test a change without rebuilding everything?",
          a: "I compare my branch with production, build only what I changed and what depends on it, and read the rest from production.",
          basis: "points",
          detail: [
            "That is `state:modified+` with `--defer`. It needs the manifest file from the last production run. Add a comparison step for important marts: same row count, same key count, same totals, with any difference explained in the pull request (our advice)."
          ],
          why: "CI/CD in 10 of 46 postings (our count); state selection is an exam area. [[dbt-exam]]" },
        { id: "q-dbttests-1", imp: "more", q: "Which tests would you add first to a new sessions mart, and why?",
          a: "Unique and not null on session ID, because that proves the grain. Then a relationship test to stations. Then a check that total energy matches the raw table.",
          basis: "points",
          detail: [
            "Say what each one protects. The key tests catch fan-out inside the mart. The relationship test catches sessions at a station nobody set up. The total check catches rows lost or repeated upstream. One published rubric grades which tests you added and what they protect."
          ],
          why: "For analytics engineer titles. Tests or checks are graded in eight of ten published rubrics (our count)." },
        { id: "q-dbttests-2", imp: "less", q: "What is the difference between a data test and a unit test?",
          a: "A data test checks the real rows after the build. A unit test checks my logic on made-up rows before the build.",
          basis: "points",
          detail: [
            "They catch different faults. A unit test finds a wrong `case when` on the day you write it. A data test finds a new status value that arrived last night. Run unit tests in CI and data tests in production. [[dbt-unit]]"
          ],
          why: "An exam topic; [[dbt-exam]] no posting names unit tests." },
        { id: "q-dbttests-3", imp: "less", q: "What does a model contract give you that tests do not?",
          a: "It stops the build if the columns or types change. A test only tells me after the table exists.",
          basis: "points",
          detail: [
            "dbt compares your query's columns with the contract before building. [[dbt-contract]] It protects the shape of the table. It says nothing about whether the values are right, so you still need tests. dbt warns against adding contracts while a model still changes often. [[dbt-contract]]"
          ],
          why: "A named exam topic. [[dbt-exam]]" },
        { id: "q-incremental-1", imp: "less",
          q: "Your incremental table has fewer rows than the source. Where do you look?",
          a: "First the filter. If it uses the event date, late rows never get in. I would count rows per day in both tables to see which days are short.",
          basis: "points",
          detail: [
            "Short days in the past point to late data. Short days everywhere point to a filter or join. No short days but a wrong total points to corrections that were not picked up. Fix the filter, then run a full refresh or a targeted backfill, because the new filter will not bring back old gaps."
          ],
          why: "Three of ten published rubrics grade incremental logic (our count); one blog names missing rows as the classic failure [[b-techinterview]] (blog only)." },
        { id: "q-incremental-2", imp: "less", q: "Merge or insert_overwrite?",
          a: "Merge when single rows get corrected. insert_overwrite when I can replace whole days, because it does not have to look for matches row by row. On Snowflake I would not use it that way, because there it replaces the whole table.",
          basis: "points",
          detail: [
            "With insert_overwrite you must reload the whole partition each time. If you select only part of a day, the rest of that day is lost. It also ignores `unique_key`, so remove repeats yourself. [[dbt-inc]]"
          ],
          why: "Choosing \"the optimal incremental strategy\" is an exam topic. [[dbt-exam]]" },
        { id: "q-incremental-3", imp: "less",
          q: "You add a column to an incremental model. What happens on the next run?",
          a: "By default, nothing. The run succeeds and the column is missing.",
          basis: "points",
          detail: [
            "Set `on_schema_change='append_new_columns'`, then backfill, because old rows stay null. [[dbt-inc]] A contract needs `append_new_columns` or `fail` on an incremental model. [[dbt-contract]]"
          ],
          why: "No direct evidence it is asked; it follows from the exam topic (our advice)." },
        { id: "q-snapshots-1", imp: "less", q: "Timestamp or check strategy?",
          a: "Timestamp if I trust the updated_at column. Check if there isn't one, or if it does not move when the columns I care about change.",
          basis: "points",
          detail: [
            "Test the column before trusting it: pick rows you know changed and see whether `updated_at` moved. With check, list only the columns that matter, or every small edit makes a new version."
          ],
          why: "Exam topic. [[dbt-exam]]" },
        { id: "q-snapshots-2", imp: "less", q: "A driver is deleted from the app. What does your snapshot show?",
          a: "By default it still shows the driver as current, because deletes are ignored. I would set hard_deletes to invalidate or new_record.",
          basis: "points",
          detail: [
            "The blog says dbt snapshots cannot handle hard deletes. dbt's docs show the `hard_deletes` setting in version 1.9 and later, where it replaced `invalidate_hard_deletes`. [[dbt-hard]] It worked in our run (tested)."
          ],
          why: "No direct evidence it is asked. One interview blog gets this wrong, so it is worth knowing. [[b-datadriven]]" },
        { id: "q-macros-1", imp: "less", q: "When is a macro a bad idea?",
          a: "When it hides a business rule, or when it is used once. Then it only makes the model harder to read.",
          basis: "points",
          detail: [
            "A shared rule such as \"revenue leaves out idle fees\" belongs in one model that others use with `ref`. There you can test it and see it in the lineage. Use a macro for repeated syntax."
          ],
          why: "Blog only; [[b-datadriven]] the exam covers reusable code. [[dbt-exam]]" },
        { id: "q-macros-2", imp: "skip", q: "Can a macro use the value in the current row?",
          a: "No. The macro runs before the query, so there is no row yet. It can write a `case when` that looks at the row.",
          basis: "points",
          detail: [
            "`{% if amount > 10 %}` checks a Jinja variable called `amount`, which does not exist. To test the column, print the SQL: `case when amount > 10 then... end`."
          ],
          why: "No posting, guide or report names it." },
        { id: "q-code-1", imp: "more", q: "Return the first session ID that appears twice in a list.",
          a: "I keep a set of the IDs I have seen. For each one, if it is already in the set, that is the answer. If not, I add it.",
          basis: "points",
          detail: [
            "Ask what to return when nothing repeats. Then test an empty list and a list with no repeats (tested):",
            { code: "def first_repeat(ids):\n    seen = set()\n    for i in ids:\n        if i in seen:\n            return i\n        seen.add(i)\n    return None\n\nfirst_repeat([101, 102, 103, 102, 101])   # 102\nfirst_repeat([])                          # None" }
          ],
          why: "For analytics engineer titles. Python in 17 of 21 analytics engineer postings (our count); Alma's coding exercise used loops and dictionaries [[c-alma]] (candidate report only). This question is original." },
        { id: "q-code-2", imp: "less", q: "What goes in a good pull request?",
          a: "One change, the reason for it, how I checked it, and what will look different for the people who use it.",
          basis: "points",
          detail: [
            "For a data model, add the row count and one total before and after. Keep it small enough to read in ten minutes. Say what you want the reviewer to look at most."
          ],
          why: "Git in 41% of postings, and 14 of 46 name pull requests, code review or CI (our count)." },
        { id: "q-code-3", imp: "less",
          q: "The nightly job failed halfway and ran again. How do you avoid counting rows twice?",
          a: "I make the job safe to repeat. It replaces that day's rows instead of adding to them.",
          basis: "points",
          detail: [
            "Two ways: delete the day and load it again in one transaction, or merge on a unique key. Then test it by running the job twice on purpose and comparing the totals. In dbt this is an incremental model with a `unique_key` (**Incremental models**)."
          ],
          why: "A scheduling tool in 9 of 21 analytics engineer postings (our count); Airflow's own guide warns about it. [[af-best]]" }
      ] },
    { id: "models", name: "Data models and metrics: five questions to ask first",
      ask: "Design a table or define a number that other people will rely on.",
      frame: [
        "**Which process is this,** and who is asking?",
        "**What is one row?**",
        "**What can you add up, and what can you not?**",
        "**What happens when something changes?** Say which history you keep.",
        "**Who owns the definition?**"
      ],
      qs: [
        { id: "q-star-1", imp: "more", q: "What is grain, and what goes wrong if you do not state it?",
          a: "Grain is what one row means. If nobody states it, people join tables at different levels and the totals come out wrong without an error.",
          basis: "points",
          detail: [
            "State it in business words: \"one row per charging session\", then name the key that proves it. \"The grain is `session_id`\" names the key and skips the meaning. Test that key as unique. If the test fails, the grain is not what you said."
          ],
          why: "Nine of ten published rubrics grade the model or grain, and one counts a grain you never stated against you (our count)." },
        { id: "q-star-2", imp: "more", q: "Star schema or one big table?",
          a: "A star when several reports share the same things. One wide table when a single report needs speed and simple columns. I usually build the star, then make the wide table from it.",
          basis: "points",
          detail: [
            "A wide table copies station details onto every session, so a renamed station means rebuilding many rows. It also has one grain, so fee lines and sessions cannot both live in it. Power BI suits a star well, because dimension tables do the filtering and fact tables get added up. [[pbi-star]]"
          ],
          why: "Data modeling in 35 of 46 postings, and 14 of those name star schemas, dimensional modeling or Kimball (our count); one published take-home asks for a star schema with its grain and keys." },
        { id: "q-star-3", imp: "less", q: "How would you compare sessions with support tickets by station?",
          a: "I would not join the two fact tables. I would total each one by station and month, then join the totals.",
          basis: "points",
          detail: [
            "A direct join pairs every session with every ticket at the station, so both totals grow. Total first, then use a full join so a station with tickets and no sessions still shows up. This works only if both facts use the same station dimension."
          ],
          why: "No direct evidence it is asked; it follows from conformed dimensions, which CoreWeave names. [[j-coreweave]]" },
        { id: "q-star-4", imp: "less", q: "Give an example of a number you cannot sum over time.",
          a: "Open support tickets at the end of each day. I can add stations together, but adding Monday and Tuesday counts the same ticket twice.",
          basis: "points",
          detail: [
            "It is semi-additive. For a month, take the last day or the average. In the example in the exercise \"DAX: open tickets at month end\", adding three days gives 13 and the true month-end count is 6 (tested)."
          ],
          why: "Power BI candidates report running-total and share-of-total measures [[c-deloitte-pbi]] (candidate report only); no posting names this term." },
        { id: "q-scd-1", imp: "less",
          q: "A station moves from Owned to Partner on November 1. How do you report revenue by operator type?",
          a: "I would ask whether they want the operator at the time or the operator today. For past revenue it is usually at the time, so I would use type 2.",
          basis: "points",
          detail: [
            "Say S1 is Owned, S3 is Partner, and S2 changes on November 1. Type 2 gives Owned $37 and Partner $16. Type 1 gives Owned $32 and Partner $21, because S2's October revenue moves to Partner (tested). Show both once, so the business sees the difference before choosing."
          ],
          why: "One published rubric grades point-in-time history; SCD reported at Deliveroo (candidate report only)." },
        { id: "q-scd-2", imp: "less", q: "Why does a type 2 dimension need its own key?",
          a: "Because the driver ID is no longer unique. The same driver has one row per version, so each version needs its own key.",
          basis: "points",
          detail: [
            "The fact stores the version's key, so the join is a simple equals. [[kb-type2]] Keep the natural key too, to count drivers. Counting rows in a type 2 table counts versions."
          ],
          why: "Surrogate keys are standard in Kimball's and Microsoft's guidance; no report of it being asked was found." },
        { id: "q-scd-3", imp: "skip", q: "When would you use type 3?",
          a: "When people need to see old and new side by side for one planned change, like new sales regions. It usually keeps one step of history.",
          basis: "points",
          detail: [
            "Example columns: `region` and `previous_region`. A second change loses the first value unless you add another column, so use type 2 if changes keep happening."
          ],
          why: "Both Kimball and Microsoft call it uncommon. [[kb-type3 ms-dims]]" },
        { id: "q-semantic-1", imp: "more", q: "Two dashboards show different revenue. What do you do?",
          a: "I would pick one day and one station and trace both numbers back to the rows. The gap is nearly always a filter, a date, or a join. Then I would get the owner to choose one definition.",
          basis: "points",
          detail: [
            "Check in this order: same date range and time zone, same date column, same filters, refunds in or out, then a join that repeats rows. Write the cause in one sentence. Fix the definition in one shared place and point both dashboards at it. Tell both teams which number changed and why."
          ],
          why: "Metric definitions in 48% of postings (our count); Onebrief asks for people who catch \"conflicting metric definitions\". [[j-onebrief]]" },
        { id: "q-semantic-2", imp: "more", q: "What has to be settled before you write code for a metric?",
          a: "What decision it supports, what counts and what does not, which date we use, how it can be split, and who owns it.",
          basis: "points",
          detail: [
            "Then test the definition on awkward cases: a refund next month, a test account, a session that crosses midnight, a customer who leaves and comes back. If the group can answer those the same way, the definition is ready."
          ],
          why: "Semantic models or metric definitions in 14 of 25 BI postings (our count); Amazon assesses metrics. [[amazon-bie]]" },
        { id: "q-semantic-3", imp: "less",
          q: "Where should the logic live: the dbt model, the semantic layer or the dashboard?",
          a: "Row-level cleanup goes in the dbt model. Aggregations go in the semantic layer. The dashboard should only display.",
          basis: "points",
          detail: [
            "A rule such as \"this session is a test\" is true for each row, so it belongs in the model. \"Revenue per kWh\" depends on how people group it, so it belongs in the semantic layer or a measure. Logic inside one dashboard cannot be reused or tested."
          ],
          why: "No direct report; it follows from postings that ask for both (our advice)." },
        { id: "q-saas-1", imp: "less", q: "MRR went up 5%. Is the business healthy?",
          a: "Not enough to tell. I would split it into new, expansion, contraction and churn. New sales can hide customers leaving.",
          basis: "points",
          detail: [
            "An example: MRR starts at 100,000. New customers add 8,000 and upgrades 5,000. Downgrades take away 2,000, and customers who leave take 6,000. The month ends at 105,000, so MRR grew 5%. But the customers from the start are worth only 97% of what they were (NRR, worked out). Without new customers, the business would have shrunk. Ask what new customers cost to win, and which kind of customer is leaving."
          ],
          why: "More important at subscription companies. Onebrief's posting [[j-onebrief]] names ARR and retention; one writer names recurring revenue as a modeling prompt [[b-dbtips]] (blog only)." },
        { id: "q-saas-2", imp: "less", q: "What is the difference between bookings, billings and revenue?",
          a: "Bookings are what customers signed. Billings are what we invoiced. Revenue is what we have earned by delivering the service.",
          basis: "points",
          detail: [
            "A one-year contract for $12,000 is signed in March and billed every quarter from April. March: bookings $12,000, billings 0, revenue 0. April: billings $3,000, revenue $1,000 (worked out). All three can be right in the same month, and people often argue because each has a different one in mind."
          ],
          why: "Baseten's posting lists bookings, billed revenue, ARR and expansion. [[j-baseten]]" },
        { id: "q-saas-3", imp: "more", q: "How would you check your revenue model against finance?",
          a: "Pick one closed month, agree on the definition, compare by customer, and explain every gap with an amount.",
          basis: "points",
          detail: [
            "Use the steps in **When two numbers disagree**. Common gaps are tax, refunds, discounts, currency, and entries finance typed in by hand."
          ],
          why: "For jobs that work with finance. CoreWeave's posting; [[j-coreweave]] Woolpert's posting; [[j-woolpert]] Onebrief's posting. [[j-onebrief]]" }
      ] },
    { id: "tools", name: "Power BI, Tableau and Looker: checks for a wrong number",
      ask: "What a measure shows, why a report is wrong or slow, and how to make a page useful.",
      frame: [
        "**Say which filters are active** when the number is worked out.",
        "**Check the links between tables** before the formula.",
        "**Check the total row,** not only the rows above it.",
        "**Ask who uses it,** and what they decide with it."
      ],
      qs: [
        { id: "q-powerbi-1", imp: "more", q: "Measure or calculated column?",
          a: "A measure for anything I add up or divide, because it reacts to filters. A calculated column when I need a value per row to slice or filter by, and I would rather build that upstream.",
          basis: "points",
          detail: [
            "In Import mode a column is stored and makes the model bigger. In DirectQuery it is not stored and is worked out with each query. [[pbi-calccol]] DAX columns also tend to compress less well than Power Query columns. [[pbi-size]] A margin percentage must be a measure. As a column, it would be averaged or summed across rows and come out wrong."
          ],
          why: "For Power BI roles. DAX in 78% of Power BI developer ads; [[b-skill-pbi]] Woolpert's posting names measures and calculated columns. [[j-woolpert]]" },
        { id: "q-powerbi-2", imp: "more", q: "Explain `CALCULATE` and filter context.",
          a: "Filter context is every filter in force when a number is worked out. `CALCULATE` works out the number after changing those filters.",
          basis: "points",
          detail: [
            "In a table by city, the Ashburn row filters to Ashburn. `CALCULATE([Revenue], Station[City] = \"Reston\")` shows Reston's revenue on every row, because the new filter replaces the old one on that column. Wrap the filter in `KEEPFILTERS` to keep both. Then only the Reston row shows a value. [[dax-calc]]"
          ],
          why: "For Power BI roles. DAX in 78% of Power BI developer ads; [[b-skill-pbi]] filter functions are the most common theme in the Power BI reports we found [[c-deloitte-pbi]] (candidate reports only)." },
        { id: "q-powerbi-3", imp: "more", q: "`SUM` or `SUMX`?",
          a: "`SUM` when the column already holds the amount. `SUMX` when I have to multiply on each row before adding.",
          basis: "points",
          detail: [
            "Two charges: 20 kWh at $0.40 and 30 kWh at $0.50. Row by row that is 8 + 15 = $23. `SUM(kwh) * SUM(price)` gives 50 x 0.90 = $45, which is wrong (arithmetic tested)."
          ],
          why: "For Power BI roles. DAX in 78% of Power BI developer ads; [[b-skill-pbi]] named in Power BI developer reports [[c-deloitte-pbi]] (candidate reports only)." },
        { id: "q-powerbi-4", imp: "less", q: "Import or DirectQuery?",
          a: "Import by default, because it is fast. DirectQuery when the data is too big to load or has to be close to live, and the source can take the load.",
          basis: "points",
          detail: [
            "Ask how fresh the data needs to be. \"Hourly\" fits Import if the model sits on Premium Per User, Premium or Fabric capacity, which allows up to 48 scheduled refreshes a day (as of December 2026). Shared capacity allows 8, so it covers only part of the day. [[pbi-refresh]] A mix is possible: summary tables in Import and details in DirectQuery. [[pbi-size]]"
          ],
          why: "V4C.ai's posting names the trade-off; [[j-v4c]] candidates report it (candidate reports only)." },
        { id: "q-service-1", imp: "less", q: "The 6 a.m. refresh failed. What do you check?",
          a: "The error message first. Then the usual three: did a password expire, is the gateway running, and did a column change at the source?",
          basis: "points",
          detail: [
            "Tell readers the data is from yesterday before you start fixing. A renamed column gives an error that names the column. A gateway problem hits every report that uses it, so check whether others failed too. After the fix, look at the schedule, because repeated failures turn it off. [[pbi-sched]]"
          ],
          why: "More important for Power BI titles. Testing and troubleshooting is the largest group of different questions in one vendor's Power BI count, 23 of 145; [[v-ma-pbi]] Woolpert lists refresh schedules. [[j-woolpert]]" },
        { id: "q-service-2", imp: "less", q: "What is query folding, and how do you know it is happening?",
          a: "Power Query turns my steps into one query, and the database runs it. I check with View Native Query on the last step.",
          basis: "points",
          detail: [
            "If folding stops halfway, Power Query has to do the later steps itself: on your computer, on the gateway, or in the Power BI service. The refresh slows down. Move filters and column choices up. Leave the step that breaks folding until last, or do that work in a database view."
          ],
          why: "More important for Power BI titles. Power Query in 9 of 25 BI postings (our count); part of a recruiter's Power BI interview plan [[k-pbi]] (blog only)." },
        { id: "q-service-3", imp: "less", q: "How do you stop one regional manager from seeing the other regions?",
          a: "One rule in the model that matches the signed-in email to a table of who may see what. Then I check that they only have the Viewer role.",
          basis: "points",
          detail: [
            "Keep a table with one row per person and region. Put the managers in one security group, and add that group to the role in the Power BI service. Microsoft recommends groups for this. [[pbi-rls2]] A new manager then needs two things: a place in the group and a row in the table. People without a role usually see no data at all. [[pbi-rls]] Check the rule with View As in Power BI Desktop. In the service, use Test as role and pick a real person under \"Now viewing as\", because a rule that depends on who is signed in shows the data of the identity named there. For a DirectQuery model with single sign-on, Test as role does not work, so sign in as a real Viewer instead. [[pbi-rls]] The rule itself is in **Power BI**."
          ],
          why: "More important for Power BI titles. Row-level security in 5 of 25 BI postings (our count), and in at least 5 of 68 Power BI interviews in one vendor's count. [[v-ma-pbi]]" },
        { id: "q-service-4", imp: "less", q: "`VLOOKUP`, `XLOOKUP` or a PivotTable?",
          a: "`XLOOKUP` to fetch one value, because it is exact by default. A PivotTable to total by group. If I do it every month, Power Query.",
          basis: "points",
          detail: [
            "Say what you check after a lookup: how many \"not found\", and whether the ID repeats in the table you searched. `XLOOKUP` returns the first match, so a repeated ID gives you one answer without a warning."
          ],
          why: "Excel in 4 of 25 BI postings (our count); lookups came up in 6 of 186 data analyst interviews in one vendor's count. [[v-ma-da]]" },
        { id: "q-tableau-1", imp: "less", q: "`FIXED`, `INCLUDE` or `EXCLUDE`?",
          a: "`FIXED` uses only the fields I name. `INCLUDE` adds a field to the view's level. `EXCLUDE` takes one away.",
          basis: "points",
          detail: [
            "`{ FIXED [Driver Id]: MIN([Started On]) }` gives each driver's first charge, whatever is in the view. Driver D1 first charged on October 3. A dimension filter on Fairfax does not change that. A context filter on Fairfax makes it November 20, D1's first charge in Fairfax (dates tested in SQL)."
          ],
          why: "LOD use cases reported at EXL and Deloitte [[c-exl c-deloitte-tab]] (candidate reports only)." },
        { id: "q-tableau-2", imp: "less",
          q: "Your top 3 stations list shows one station after you filter to Reston. Why?",
          a: "The top 3 was picked from all stations, because Tableau works out the top N and the city filter at the same step, each on all the rows. Only one of those three is in Reston. I would make the city filter a context filter.",
          basis: "points",
          detail: [
            "By default, each Tableau filter looks at all the rows, without regard to the other filters. The top N and the city filter are both dimension filters, so the top 3 is chosen from every station, and the city filter keeps only the one in Reston. A context filter runs before both, so the top 3 is then chosen from Reston only. [[tab-order]]"
          ],
          why: "Filter order and top N are the first example in Tableau's own docs; [[tab-order]] no report of it being asked was found." },
        { id: "q-looker-1", imp: "less", q: "How does Looker avoid double counting?",
          a: "With symmetric aggregates. It uses the primary key and the join relationship to count each row once, even if the join repeats it.",
          basis: "points",
          detail: [
            "Both settings must be right. [[lk-sym]] To test it, run the measure alone, then again with a field from the joined view. The total should not change."
          ],
          why: "Looker in 33% of postings (our count); no candidate report found." },
        { id: "q-looker-2", imp: "less", q: "A user says the Explore is slow. What do you do?",
          a: "I would read the SQL Looker wrote and run it in the warehouse. Then I would reduce the data it scans, or build a summary table.",
          basis: "points",
          detail: [
            "Options, from cheapest: add a default date filter, remove joins nobody uses, tie the cache to the data load, then add a summary table through aggregate awareness, a PDT or dbt."
          ],
          why: "No direct evidence; it follows from the docs on caching and derived tables." },
        { id: "q-dashboard-1", imp: "more", q: "What are the first three things you look at?",
          a: "Who it is for, whether the main number is right and defined, and whether I can find the answer in a few seconds.",
          basis: "points",
          detail: [
            "If the interviewer shows a dashboard, ask the first question out loud. If they say \"you decide\", state an assumption: \"I will assume this is for a regional manager who checks it every Monday.\""
          ],
          why: "For BI titles. Dashboards in 88% of BI postings (our count); one candidate report of a dashboard review. [[c-jefferson]]" },
        { id: "q-dashboard-2", imp: "more", q: "A manager wants 25 charts on one page. What do you do?",
          a: "I would ask what they do on Monday morning with it, then build one page for that. The rest can go on detail pages.",
          basis: "points",
          detail: [
            "Sit with them while they use the current version, and note which charts lead to an action. Tableau suggests two or three views on a dashboard. [[tab-dash]] Offer a trial: \"Let's use the short page for two weeks. If you miss a chart, I will add it back.\""
          ],
          why: "For BI titles. Working with stakeholders is in 22 of 25 BI postings (our count)." },
        { id: "q-dashboard-3", imp: "more", q: "Walk me through a dashboard you built.",
          a: "It was for station managers, who choose two sites to fix each week. One page, one sorted list, and one click to see a site's last 30 days. They stopped asking me for the list by email.",
          basis: "points",
          detail: [
            "Made-up example. Use a real one.",
            "Go in this order: who needed it and why, the design choices, what people can click, where the data comes from, and what changed. Have one thing ready that you would do differently. If the real one is private, sketch it with made-up numbers."
          ],
          why: "For BI titles. Amazon's prep video tells BI engineer candidates to prepare this; [[amazon-bie-video]] Monzo's first interview is about your own projects. [[monzo]]" }
      ] },
    { id: "people", name: "Cases, statistics and take-homes: the same four moves",
      ask: "A number moved, a test ended, or a person wants something by Friday.",
      frame: [
        "**Ask what they will do with the answer.**",
        "**Agree on the definition.**",
        "**Split the problem into parts,** and find the one that matters.",
        "**Recommend one thing,** and say how sure you are."
      ],
      qs: [
        { id: "q-case-1", imp: "more", q: "Sign-ups are down 10% this month. Where do you start?",
          a: "What counts as a sign-up, and down against what? Then I check that tracking still works, and split the number by step, by channel and by device.",
          basis: "points",
          detail: [
            "Draw the steps: visit, start form, finish form, confirm email. Find the step where the rate changed. If the drop starts at an exact hour, suspect a release or broken tracking. If it builds slowly, suspect traffic or season."
          ],
          why: "Diagnosing a change is reported for Amazon BI engineers [[c-amzn-blind]] and named by an analytics engineering coach as a final-round theme [[b-dbtips]] (candidate report and blog)." },
        { id: "q-case-2", imp: "more", q: "We are launching 'reserve a charger'. Which numbers would you track?",
          a: "One main number tied to the goal, two that explain it, and one or two that would show harm.",
          basis: "points",
          detail: [
            "Goal: drivers find a free charger. Main number: share of arrivals that start charging within 5 minutes. Explaining numbers: reservations per driver, and share of reservations used. Harm: minutes a charger sits reserved but empty, and complaints from drivers without a reservation. State the bottom of each rate."
          ],
          why: "Metric design is reported in product rounds at Instacart [[c-instacart]] and at another large company [[c-kdn]] (candidate reports only); Amazon says BI engineers must \"define KPIs\". [[amazon-bie]]" },
        { id: "q-case-3", imp: "less", q: "The overall success rate fell, but every group is steady. How?",
          a: "The mix changed. More of the total now comes from a group with a lower rate.",
          basis: "points",
          detail: [
            "Show it with two groups. App starts work 95% of the time and card starts 80%. Last month 8,000 of 10,000 starts came from the app, so 92% worked. This month it is 5,000 of 10,000, so 87.5% work, although neither rate moved (worked out). Then ask why the mix changed, because that is the real question. Report the rate by group next to the total."
          ],
          why: "No report names it. It is a common trap in this kind of round (our advice)." },
        { id: "q-stats-1", imp: "less",
          q: "The result is 11.2% against 10.0%, with 5,000 people in each group. Did it work?",
          a: "It looks promising, but it is not clear yet. The likely range runs from about zero to 2.4 points.",
          basis: "points",
          detail: [
            "The difference is 1.2 points. Its standard error is 0.62 points, so the 95% range is about -0.01 to 2.41 points (worked out). It just includes zero. Say what that means for the decision: \"If the change is free, I would ship it and keep watching. If it costs money, I would run a larger test.\""
          ],
          why: "Reading a test result is reported for Amazon BI engineers [[c-amzn-blind]] (candidate report only); Carrot names statistical significance. [[j-carrot]]" },
        { id: "q-stats-2", imp: "less", q: "Explain a p-value to a marketing manager.",
          a: "If the change did nothing at all, how often would we see a gap this big just by luck? A small number means luck is a poor explanation.",
          basis: "points",
          detail: [
            "Then move to what they need: \"Our best guess is 1.2 points, and it could be anywhere from nothing to 2.4.\" Do not say \"there is a 95% chance it works\". The American Statistical Association warns against reading a p-value as the chance that the idea is true. [[asa-p]]"
          ],
          why: "Carrot names hypothesis testing and significance. [[j-carrot]]" },
        { id: "q-stats-3", imp: "less",
          q: "The average bill jumped 40% this week, but most drivers paid the same as before. What happened?",
          a: "A few very large bills are pulling the average up. I would look at the biggest ones first and ask whether they are real.",
          basis: "points",
          detail: [
            "Take 100 bills that average $10, and add one of $410. The average is now $13.96, up 40% (worked out). The median hardly moves. If the big bill is an error, such as a wrong unit, fix it at the source and add a range check. If it is real, such as a truck fleet, report the median next to the average and give fleets their own line."
          ],
          why: "Amazon's prep video names distributions and outliers. [[amazon-bie-video]]" },
        { id: "q-ai-1", imp: "less", q: "How do you use AI tools in your work?",
          a: "For first drafts, with a check on a total I trust. Once it wrote a month filter that dropped most of the last day. The total came out low, and that is how I found it.",
          basis: "points",
          detail: [
            "Made-up example. Use a real one.",
            "Have one story where it was wrong and you noticed. Say what you gave it, what it got wrong, how you caught it, and what you do now. Follow the employer's rule on AI during the interview itself (**Live rounds, timed tests and AI rules**)."
          ],
          why: "Rising. Three hiring managers warn against hiding it; [[i-dbtlabs i-trustwill i-vercel]] it came up in 3 of 186 data analyst interviews in one vendor's count. [[v-ma-da]]" },
        { id: "q-ai-2", imp: "less", q: "How would you get a table ready for an AI assistant?",
          a: "The same way I would for a new analyst: one row per thing, clear names, descriptions with units, and metrics defined once. Then I test it with ten questions whose answers I already know.",
          basis: "points",
          detail: [
            "A good description says what is left out: \"Fees after refunds and before tax, by the date the charge started.\" Fix the model first, then the descriptions, then add examples. Rerun the ten questions after every change."
          ],
          why: "Seven of 21 analytics engineer postings (our count); BaubleBar's posting. [[j-baublebar]]" },
        { id: "q-ai-3", imp: "less", q: "The assistant says revenue doubled in October. What do you do?",
          a: "Exactly double makes me suspect repeated rows. I would read the query it ran and look for a table with two grains, or a join that repeats.",
          basis: "points",
          detail: [
            "Compare with a total you trust. If a table holds daily and monthly rows, split it into two tables, so that nobody can add them together. Then add this question to the test list."
          ],
          why: "Snowflake documents this exact failure. [[sf-grain]] No report of it being asked was found." },
        { id: "q-walkthrough-1", imp: "more", q: "Tell me about a number you published that turned out to be wrong.",
          a: "I published a station report that counted some charges twice. A manager noticed. I told everyone who had it within the hour, fixed it that day, and added a check on the total.",
          basis: "points",
          detail: [
            "Made-up example. Use a real one.",
            "Cover four things: what was wrong and by how much, who found it, what you told people and when, and what now stops it. The recruiter's guide says a person who claims it has never happened is \"either very new or not paying attention\" [[k-bi]] (blog only). Do not blame a teammate."
          ],
          why: "Monzo and a dbt Labs manager both ask what went wrong in past work; [[monzo i-dbtlabs]] a recruiter's BI analyst guide uses this kind of question [[k-bi]] (blog only)." },
        { id: "q-walkthrough-2", imp: "more", q: "I need a churn dashboard by Friday. Can you do it?",
          a: "I can have something useful by Friday. First, what will you decide with it, and what counts as a lost customer for you?",
          basis: "points",
          detail: [
            "Ask two or three questions, then offer choices: \"One number with a trend by Friday, or the full breakdown by the 15th.\" Say what Friday's version will leave out. Do not say yes to all of it, and do not say no without another option."
          ],
          why: "Stakeholder role-play rounds described by managers from dbt Labs and Vercel; [[i-dbtlabs i-vercel]] stakeholders in 78% of postings (our count)." },
        { id: "q-walkthrough-3", imp: "more", q: "Tell me about a request you pushed back on.",
          a: "A manager asked for 30 charts on one page. I asked which ones had changed a decision last month. There were four. We shipped those four and a link to the rest.",
          basis: "points",
          detail: [
            "Made-up example.",
            "Good pushback has a question, a reason tied to their goal, and something they get instead. End with how you worked together afterward. Avoid a story where you were right and they were foolish."
          ],
          why: "Monzo asks for examples of working with stakeholders, \"including pushback\"; [[monzo]] one of five opening questions in a recruiter's guide [[k-da]] (blog only)." },
        { id: "q-walkthrough-4", imp: "less", q: "What questions do you have for us?",
          a: "Which number do people here argue about most? And who decides when two teams define it differently?",
          basis: "points",
          detail: [
            "Two more that tell you a lot: \"What would you want fixed in my first 90 days?\" and \"How do requests reach the team?\" Ask the recruiter about round formats and AI rules, not the panel (**Live rounds, timed tests and AI rules**)."
          ],
          why: "The dbt Labs manager pays attention to what candidates ask; [[i-dbtlabs]] Elastic says \"Don't be afraid to ask questions\"; [[elastic-hire]] a former Meta director calls having none \"a massive missed opportunity\". [[i-metadir]]" },
        { id: "q-live-1", imp: "more", q: "Before you write anything, how will you approach this?",
          a: "One row per what? What happens with ties and missing values? Then I will total first, join second, and check the total last.",
          basis: "points",
          detail: [
            "Write the requirements as comments at the top of the editor. Each one becomes a check at the end. If the question says \"top customers\", ask by what, over which dates, and how many."
          ],
          why: "Amazon tells candidates to write the requirements first and keep asking questions; [[amazon-bie]] SQL is in 93% of postings (our count)." },
        { id: "q-live-2", imp: "less", q: "The editor does not run queries. How do you know yours is right?",
          a: "I take three rows that could break it and work through them by hand.",
          basis: "points",
          detail: [
            "Pick a normal row, a tie, and a key with no match. With the Cedar Charge tables, session 101 has two fee lines. If your join gives 40 kWh for a 20 kWh session, you have found the repeat (tested)."
          ],
          why: "Reported in an Amazon BI engineer loop [[c-amzn-blind]] and one product analyst loop [[c-careem]] (candidate reports only)." },
        { id: "q-live-3", imp: "less", q: "You can use the AI assistant here. Show me how you work with it.",
          a: "I will write the plan myself, ask it for one step at a time, and check each step before I go on.",
          basis: "points",
          detail: [
            "Give it the meaning of one row, the table names, and the rule for ties. Read what it wrote and name one thing you would change. Common faults are a join that repeats rows, `BETWEEN` on a timestamp, and an average of ratios."
          ],
          why: "Rising. Datadog runs AI coding interviews for certain roles; [[ai-datadog]] a candidate met this at Spotify in 2026 [[b-fpds]] (blog only)." },
        { id: "q-takehome-1", imp: "more", q: "What would you change before running this in production?",
          a: "Schedule it, check freshness before it runs, stop it if the key or the total fails, and send alerts to a named owner. Then I would load only new data once a full rebuild gets slow.",
          basis: "points",
          detail: [
            "Order matters. Safety comes before speed. Add access rules, a backfill plan, and a note on who approves changes to the metric. Say what you would leave alone."
          ],
          why: "For analytics engineer titles. Two published take-homes ask for this in the write-up." },
        { id: "q-takehome-2", imp: "more", q: "What did you leave out, and why?",
          a: "I left out [thing], because it does not change the answer to your question. I wrote it down with how I would do it.",
          basis: "points",
          detail: [
            "Pick something real. \"Refunds that cross a month end are not handled. There are two of them, worth $40\" is far stronger than \"I would add more tests.\""
          ],
          why: "For analytics engineer titles. One published rubric scores gaps you name honestly, and another puts reasoning above completeness." },
        { id: "q-takehome-3", imp: "less", q: "Where did you use AI, and how did you check it?",
          a: "I used it to draft [part]. I checked it by [method], and I changed [thing] because it was wrong.",
          basis: "points",
          detail: [
            "Name one mistake you caught. Good checks are a hand-worked example, a total from the source, and reading the SQL line by line. You must be able to explain every line as your own."
          ],
          why: "Rising. Six of eight take-homes published in 2026 allow AI, and two ask how you used it (our count); Industrial Electric Mfg. asks for experience with AI coding assistants. [[j-iem]]" }
      ] }
  ];
})();
