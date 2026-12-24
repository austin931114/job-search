// BI and analytics engineering interview guide, part 7: 75 questions in five kinds. a is the short spoken answer, detail comes after it, and why is the evidence behind the tag.
(function () {
  var G = window.INTERVIEW.bi;
  G.patterns = [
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
          why: "Metric design is reported in product rounds at Instacart [[c-instacart]] and at another large company [[c-kdn]] (candidate reports only); Amazon says BI engineers must \"define key performance indicators (KPIs)\". [[amazon-bie]]" },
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
