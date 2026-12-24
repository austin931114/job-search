// BI and analytics engineering interview guide, part 6: cases, statistics, AI, and the rounds themselves.
// why: the evidence behind the tag. more: level 2. deep: level 3. In more, an item is a text, a list, a table or a code block.
(function () {
  var G = window.INTERVIEW.bi;
  G.topics = (G.topics || []).concat([
    { id: "case", group: "case", imp: "more", title: "Business cases: why did this number move?",
      why: "This holds for every title. The tag rests on employer pages and candidate reports, because postings rarely describe rounds. Three employers describe such a round. Monzo runs a one-hour case study for analytics engineers and says it is not about the perfect answer. [[monzo]] Capital One says that business analyst positions typically include a case or a mini-case, and that two or three more cases follow on one long interview day. [[capitalone c1-ba]] Amazon's prep video describes a made-up but likely business question, where you ask for context first, then offer methods with the pros and cons of each. [[amazon-bie-video]] Candidates report business cases for analytics engineers at Netflix and Instacart [[c-netflix c-instacart]] and for BI engineers at Amazon. [[c-amzn-blind]] A Capital One data analyst candidate in McLean said the loop was more about business than advertised, and that the final case was the round they failed [[c-capone]] (candidate reports only). Someone who got a product data job in 2025 said questions about metrics and business cases were the hardest part. [[c-kdn]]",
      what: "Clarify the metric, check that the data is right, split the number into parts, find the part that moved, then recommend something.",
      more: [
        { head: ["Step", "Say something like", "Time in a 45-minute case"],
          rows: [
            ["Clarify", "\"Who asked, and what will they do with the answer?\"", "3 minutes"],
            ["Define", "\"By sessions I mean completed charges over 1 kWh. Is that right?\"", "3 minutes"],
            ["Check the data", "\"Did all stations report on every day?\"", "5 minutes"],
            ["Split", "\"Drivers times sessions per driver, then by station\"", "15 minutes"],
            [
              "Test causes",
              "\"If it is the price change, only stations with the new price should fall\"",
              "12 minutes"
            ],
            ["Recommend", "\"Send a technician today, and watch it for a week\"", "7 minutes"]
          ] },
        "The times are a suggestion. Ask how long the round is.",
        "**Putting a size on each part.** Last week: 2,000 drivers at 3.0 sessions each, so 6,000. This week: 1,900 drivers at 2.7, so 5,130. The drop is 870.",
        [
          "Fewer drivers: 100 x 3.0 = 300.",
          "Fewer sessions each: 1,900 x 0.3 = 570.",
          "So about two thirds of the drop is how often people charge, not how many people came (worked out)."
        ],
        "**When the rate fell but no group changed.** App starts succeed 95% of the time and card starts 80%.",
        { head: ["", "App starts", "Card starts", "Overall success"],
          rows: [["Last month", "8,000", "2,000", "92.0%"], ["This month", "5,000", "5,000", "87.5%"]] },
        "Neither rate moved. More people used the card reader. That is a mix shift, and \"success is falling everywhere\" would be the wrong story (worked out)."
      ],
      breaks: [
        "**Naming a cause in the first minute.** Ask what the number means first.",
        "**Listing fifteen causes.** Give three, with the check for each, cheapest first.",
        "**Forgetting to recommend.** End with what you would do today.",
        "**Losing track of the numbers.** Write each one down with its unit. Capital One names this as a common problem. [[c1-ba]]"
      ],
      checks: [
        "**Case:** A business problem you talk through with the interviewer, usually with little data.",
        "**Driver tree:** A number broken into the parts that multiply or add up to it.",
        "**Segment:** A slice of the data, such as city, device or customer type.",
        "**Mix shift:** The overall rate changes because the shares changed, while each group's rate stays the same.",
        "**Guardrail:** A number you watch to make sure a change does no harm.",
        "**Hypothesis:** A possible cause, stated so that one check could prove it wrong.",
        "**Recommendation:** What you would do now, and what would change your mind."
      ],
      next: [
        { q: "You find nothing. What now?",
          a: "Say what you ruled out, give the range that is normal for this number, and say what you would watch." },
        { q: "Two things changed at once.", a: "Look for a place or group that got only one of them." },
        { q: "Give me a number.",
          a: "Give a rough one with the assumptions said out loud, then say which assumption matters most." }
      ],
      q: "Charging sessions fell 15% last week. How would you find out why?",
      a: "First, what counts as a session, and 15% compared with what: last week or the same week last year? Next I rule out a data problem. Did every station send data, and did anything change in the pipeline? If the data is fine, I split the number. Sessions are active drivers times sessions per driver, so I see which one fell. Then I split by station, by day and by app or card. Usually one slice explains most of the drop. Say it is one station, starting on Wednesday. Now I can form two or three causes, such as a broken charger, a price change or road work, and name the check for each. I start with the cheapest check. At the end I say what I would do today, how sure I am, and what would change my mind.",
      short: "First I clarify what counts as a session and what the 15% is compared with. Then I rule out a data problem, like a station that stopped sending data. Next I split sessions into active drivers times sessions per driver, then by station, day, and app or card, to find the slice that moved. I test two or three causes, cheapest check first, and end with what I would do today.",
      points: ["**Clarify.** What counts as a session, and 15% compared with what: last week or the same week last year.", "**Rule out data problems.** Did every station send data, and did anything change in the pipeline?", "**Split the number.** Active drivers times sessions per driver, then by station, day, and app or card.", "**Test causes.** Two or three causes, each with a check, cheapest first.", "**Recommend.** Say what to do today, how sure you are, and what would change your mind."],
      basis: "know",
      s: "monzo k-bi",
      deep: [
        "**Splitting a product exactly.** The change in A x B equals (change in A) x old B, plus new A x (change in B). The two parts always add up. If you use old A and old B for both, a small leftover remains. Say which way you did it.",
        "**Normal range first.** Look at the last 8 to 12 same weekdays. If sessions move 10% most weeks, a 6% drop may be nothing (our advice).",
        "**Simpson's paradox.** Every group can improve while the total gets worse, because the mix changed. Always look at one level below the total.",
        "**What a case round scores.** Monzo's page lists clear structure, assumptions said out loud, trade-offs, and links to customer impact. [[monzo]] Capital One tells candidates to think aloud, and to keep track of the numbers. [[c1-ba]] For take-home cases, a prep company says panels score your structure, your assumptions, the analysis, the recommendations and how you communicate [[b-exponent]] (blog only).",
        "**Length varies a lot.** About 30 minutes for Capital One's mini-cases, [[capitalone]] one hour at Monzo, [[monzo]] and two hours for the final Capital One case one candidate described [[c-capone]] (candidate report only)."
      ] },
    { id: "stats", group: "case", imp: "less", title: "Experiments and basic statistics",
      why: "Move it to More important if the posting names experiments or statistics, or if the title is data analyst or product analyst. 28% of postings name statistics or experiments: 38% of analytics engineer postings and 20% of BI ones (our count). Carrot asks for \"experiment design, hypothesis testing, statistical significance, probability, and distributions\". [[j-carrot]] Amazon says it checks that BI engineers \"understand basic statistics and can apply statistical methods to business problems\", [[amazon-bie]] and one 2025 candidate had to read an A/B test there. [[c-amzn-blind]] Its prep video names distributions, outliers, significance, regression and A/B tests. [[amazon-bie-video]] In one count of 2,585 data analyst ads, 38% name statistics and 7% name A/B testing [[b-istack-da]] (39% of those ads are in the US). Netflix accounts differ by team: one had no experiment questions [[c-netflix]] and another did [[c-netflix2]] (candidate reports only).",
      what: "Decide the metric, the unit and the length before you start. Check the split before you read the result. Report a range, not only \"significant\".",
      more: [
        { head: ["Decision", "Good default", "Why"],
          rows: [
            ["Unit", "The person, not the visit", "One person seeing both versions blurs the result"],
            ["Primary metric", "One, tied to the goal", "Ten metrics give you ten chances of a false win"],
            ["Harm metrics", "One or two", "A win that loses money is not a win"],
            ["Size", "Work it out first", "See the rule in Level 3"],
            ["Length", "Whole weeks, fixed in advance", "Weekdays differ, and stopping early misleads [[miller]]"],
            ["First check", "Group sizes", "About 6% of Microsoft's tests had the wrong split [[ms-srm]]"],
            ["Report", "The difference and its range", "A p-value does not tell you the size of the effect [[asa-p]]"]
          ] },
        { title: "Three more ideas Amazon names, with the example data [[amazon-bie-video]]",
          items: [
            "**Average or median?** Six sessions average 18.3 kWh, and the median is 17.5. A seventh arrives as 25,000, because the charger sent watt-hours. The average jumps to 3,587. The median moves to 20 (tested).",
            "**Outliers.** First ask whether the value is wrong or only rare. Fix a wrong one at the source. Keep a real one, and show the result with and without it.",
            "**Regression.** Fit a line to all fees, and it says $4.53 plus about $0.24 per kWh. Fit it to energy fees only, and it says $0.40 per kWh, which is the real price (tested). Idle and session fees had bent the first line. A line shows what goes together. It does not show why."
          ] }
      ],
      breaks: [
        "**\"p is 0.05, so there is a 95% chance it works.\"** That is not what it means. [[asa-p]]",
        "**\"Not significant, so it had no effect.\"** You did not find a clear one. The test may have been too small.",
        "**\"Run it until it is significant.\"** That makes false wins common. [[miller]]",
        "**\"Conversion went up, ship it.\"** Check the split, the harm metric and the cost first."
      ],
      checks: [
        "**A/B test:** Two groups chosen at random see different versions, and you compare them.",
        "**Unit:** What you assign at random: a driver, a session, a station.",
        "**Primary metric:** The one number that decides the test, chosen before it starts.",
        "**p-value:** How surprising data like this would be if the change did nothing. It is not the chance that the idea works. [[asa-p]]",
        "**Confidence interval:** A range of effects that fit the data.",
        "**Power:** The chance that the test finds an effect that is really there.",
        "**Median:** The middle value when you sort them. A few huge values hardly move it.",
        "**Outlier:** A value far from the rest, by mistake or for real. [[nist-outlier]]",
        "**Regression:** Fitting a line that says how much one number goes up when another goes up by one.",
        "**Sample ratio mismatch:** The groups are not the size you planned, which points to a fault in the test. [[ms-srm]]"
      ],
      next: [
        { q: "We cannot assign people at random.",
          a: "Assign whole stations. With only a few, pair similar ones and change one of each pair. Your sample is then the number of stations, so expect a wide range." },
        { q: "The team wants to stop early because it is winning.",
          a: "Early leads are often noise. Agree on the end date before you start." },
        { q: "The effect is real but tiny.",
          a: "Compare it with the cost. With enough people, a useless change can still be statistically significant." }
      ],
      q: "How would you test a cheaper overnight price?",
      a: "The goal is to move charging to quiet hours, so my main number is the share of drivers who charge overnight at least once in the test period. I pick drivers at random, not sessions, because the same person should always see the same price. I also watch one number for harm, which is revenue per driver. Before I start, I work out how many drivers I need to spot a change worth having, and I run for whole weeks, so weekdays and weekends both count. When it ends, I first check that the two groups are the size I planned. Then I report the difference with its range, and compare that with the cost of the discount. If the range includes zero, I say we did not see a clear effect. I do not keep running it until it looks good.",
      short: "The goal is to move charging to quiet hours, so my main number is the share of drivers who charge overnight at least once in the test, and revenue per driver is the harm metric. I assign drivers at random, not sessions, so each person always sees one price. I calculate the sample size first and run whole weeks. Afterward I check group sizes, then compare the difference and its range with the discount's cost.",
      points: ["**One main metric.** Share of drivers who charge overnight at least once in the test, tied to the goal.", "**Drivers, not sessions.** Assign at random by driver, so each person always sees the same price.", "**Harm metric.** Watch revenue per driver alongside the main number.", "**Size and length.** Work out the drivers needed first, and run whole weeks.", "**Read it honestly.** Check group sizes, report the range against the cost, and do not keep running it until it looks good."],
      basis: "know",
      s: "miller ms-srm asa-p",
      deep: [
        "**Sample size rule.** People per group is about 16 x variance / (smallest change you care about) squared [[miller]] (a well-known blog by a statistician). For a rate, the variance is p x (1 - p).",
        "**From a 10% starting rate** you need about 3,600 people per group to detect a change of 2 points, 14,400 for 1 point, and 57,600 for half a point. Half the effect needs four times the people (worked out).",
        "**Checking too often.** If you test after every new person, up to 150 people, and stop at the first \"significant\" result, you get a false win 26.1% of the time, not 5%. [[miller]]",
        "**Is the split broken?** Planned 5,000 and 5,000, got 5,210 and 4,790. A chi-square test gives p = 0.00003 (worked out). Microsoft uses p below 0.0005 as its alarm. [[ms-srm]] Do not read the result until you find the cause. A split of 5,040 and 4,960 is fine (p = 0.42, worked out).",
        "**What a p-value is not.** It does not give the probability that the idea is true, and it does not measure how big or important the effect is. [[asa-p]]",
        "**A rule for outliers.** Take the middle half of the values and measure how wide it is. A value more than 1.5 times that width beyond either end is a mild outlier, and more than 3 times is an extreme one. [[nist-outlier]] In the example the middle half runs from 11.25 to 23.75 kWh, so anything above 42.5 is worth a look (worked out).",
        "**One bad point can bend a line.** NIST says one or two outliers can seriously skew a least squares fit, and that predicting beyond your data is risky. [[nist-reg]] Plot the points before you trust the line.",
        "**Analyze the same unit you assigned.** If you assign drivers, compare drivers. Sessions from one driver are alike, so counting sessions makes the result look more certain than it is."
      ] },
    { id: "ai", group: "case", imp: "less", title: "Data that AI tools can use, and checking AI-written SQL",
      why: "It is rising, so move it up if the posting names AI tools or a semantic layer. Seven of 21 analytics engineer postings want data that AI tools can query, and none of the 25 BI ones do. Ten of all 46 want people who use AI tools in the work (our count). Perplexity's wants the warehouse \"AI-readable\", and BaubleBar's wants better \"metadata, descriptions, and semantic context\" for an AI tool. [[j-perplexity j-baublebar]] Onebrief wants people who \"verify every output against underlying data before trusting it\". [[j-onebrief]] One Coinbase thread says a manager-level modeling round also judged how well AI tools could use the model [[c-coinbase-mgr]] (candidate report only). Six managers on one coach's blog talk about it. Three warn against hiding your AI use. [[i-dbtlabs i-trustwill i-vercel]] One would turn down a person who calls AI useless. [[i-tulski]] One is fine with AI, as long as the thinking is yours. [[i-meir]] One wants to see it used well in a take-home. [[i-gldn]]",
      what: "An AI tool reads your table names, descriptions and metrics. If a new analyst would misread them, so will the tool. Checking its answers is the same job as checking anyone's numbers.",
      more: [
        { title: "What helps an AI tool read your data",
          head: ["Do this", "Why"],
          rows: [
            ["Start with one small star schema, 5 to 10 tables", "Fewer ways to join wrongly [[sf-best]]"],
            [
              "Describe each table and column, with units and what is left out",
              "A name like `amt_2` tells the tool nothing"
            ],
            ["Define each metric once", "The tool picks a formula instead of making one up [[sf-best]]"],
            ["Keep one grain per table", "Mixed grains can double a total without any warning [[sf-grain]]"],
            ["Add approved example queries", "The tool can copy a pattern you checked [[sf-vqr]]"],
            [
              "Keep about ten test questions with known answers",
              "You find out when a change breaks something [[sf-best]]"
            ]
          ] },
        { title: "A checklist for AI-written SQL (our advice)",
          items: [
            "What is one row, before and after each join?",
            "Does one total match the raw table?",
            "Is the last day included, and in which time zone?",
            "Is a rate total over total, or an average of averages?",
            "What did a filter leave out without telling you?",
            "What happens to rows with no match, or with a null?"
          ] }
      ],
      breaks: [
        "**\"I do not use AI,\"** when you do. Say how you use it and how you check it.",
        "**\"AI writes it and I run it.\"** That leaves nobody checking.",
        "**\"We can write the descriptions later.\"** The tool reads them now, and guesses where they are missing.",
        "**\"I asked it once and it was right.\"** Answers can change from one run to the next."
      ],
      checks: [
        "**LLM:** A large language model, such as Claude or ChatGPT.",
        "**Text-to-SQL:** An AI tool writes the query from a plain question.",
        "**Semantic layer:** Metrics and joins defined once, which tools ask for by name.",
        "**Metadata:** Descriptions, units and links stored next to the tables.",
        "**Verified query:** A question with an approved query, kept as an example for the tool.",
        "**Test questions:** A fixed list with known answers that you rerun after every change.",
        "**Mixed grain:** One table that holds rows of different sizes, such as days and months."
      ],
      next: [
        { q: "Will AI replace this job?",
          a: "It writes queries faster. Someone still has to agree what the number means, and notice when it is wrong." },
        { q: "Semantic layer, or let the tool write SQL?",
          a: "For numbers people rely on, define the metric and let the tool ask for it. For exploring, SQL is fine if a person reads it." },
        { q: "When is the tool good enough to release?",
          a: "When it answers your test questions correctly several times in a row. Start with a small group." }
      ],
      q: "How do you use AI in your work?",
      a: "I use it for first drafts: a query outline, a test, or a table description. I give it the tables, what one row means, and the rule I want. Then I check it the way I would check a new teammate. I read every line, run it, and compare one total with a number I already trust. The mistakes are usually quiet ones. The query runs, but a join repeats rows, or the last day of the month is missing. I do not let it decide what a metric means, because that is a business decision. I do not paste customer data into a tool the company has not approved. And if I cannot explain a line, it does not go in. The time I save goes into checking, and into talking to the people who use the number.",
      short: "I use it for first drafts: a query outline, a test or a table description. I check it like a new teammate's work: read every line, run it, and compare one total with a number I trust. It does not decide what a metric means, and customer data stays out of tools the company has not approved. If I cannot explain a line, it does not go in.",
      points: ["**First drafts.** A query outline, a test or a table description, given the tables, what one row means and the rule.", "**Check like a teammate.** Read every line, run it, and compare one total with a trusted number.", "**Quiet mistakes.** The query runs, but a join repeats rows or the last day is missing.", "**Limits.** It does not decide what a metric means, and customer data stays out of unapproved tools.", "**Explain every line.** If I cannot explain a line, it does not go in."],
      basis: "sample",
      s: "i-trustwill i-vercel",
      deep: [
        "**A doubled total that looked fine.** In Snowflake's worked example, one table held both daily and monthly rows for the same sales. Two of the assistant's totals came out exactly 2.00 times too high, and a third 1.94 times. Asked which stores missed their target, it said none did. Snowflake's comment: \"Nothing in the answers signals a problem.\" The assistant scored 1 of 4 and 0 of 4. With a grain column, written rules and verified queries, it scored 4 of 4 twice. [[sf-grain]]",
        "**One published test.** dbt Labs asked 11 questions 20 times each. On well-modeled tables, SQL written by two AI models was right 90.0% and 84.1% of the time. Through a semantic layer it was 98.2% and 100%. On the original tables, before that modeling work, AI-written SQL reached 64.5%. [[dbt-bench]] dbt Labs sells a semantic layer, so read the comparison with that in mind.",
        "**How each one fails.** When a semantic layer cannot answer, you get an error message. When AI-written SQL fails, you get a wrong number that looks right. [[dbt-bench]]",
        "**Same question, new answer.** Microsoft says Copilot \"doesn't always produce the exact same response, even with the same input\". [[pbi-ai]] Copilot also answers the exact same prompt from a cache for 24 hours if the model has not changed, and Clear chat does not reset that. [[pbi-copilot]] So test each question in two or three different wordings, and again after the model refreshes.",
        "**Size.** Snowflake suggests keeping one semantic view under about 100,000 tokens. A token is a few characters of text. [[sf-best]]",
        "**Power BI.** You can mark a model \"Approved for Copilot\", a setting called Prepped for AI until January 2026. [[pbi-ai pbi-archive]] Microsoft plans to retire standalone Copilot (the full-screen one in the left menu) and Copilot in apps by the end of January 2027; Copilot inside a report stays. [[pbi-new]] The older Q&A feature is being retired. Microsoft's Q&A page, as updated on September 10, 2026, says it goes away in February 2027, later than the December 2026 first announced. [[pbi-qna]]"
      ] },
    { id: "walkthrough", group: "rounds", imp: "more", title: "Project walkthroughs and stakeholder rounds",
      why: "This holds for every title. The tag rests on employer pages, hiring managers and candidate reports, because postings rarely describe rounds. Monzo's first interview after the recruiter call is 45 minutes about one or two of your projects, and behavioral questions get a full hour. [[monzo]] At Amazon, each interviewer asks two or three behavioral questions. [[amazon-bie]] Hilton's recruiters say \"We ask behavioral interview questions at Hilton\". [[hilton-tips]] A dbt Labs manager and a former Vercel manager describe a round that copies a meeting with a stakeholder [[i-dbtlabs i-vercel]] (both on one coach's blog). Candidates report stakeholder rounds at Netflix and Instacart [[c-netflix2 c-instacart]] (candidate reports only). Stakeholders are in 78% of postings (our count).",
      what: "Tell one project as a problem, a choice, a result and a lesson. Say \"I\" for your part.",
      more: [
        { title: "A five-minute walkthrough (the times are a suggestion)",
          head: ["Part", "What to say", "Time"],
          rows: [
            ["Problem", "Who needed what, and what went wrong without it", "45 seconds"],
            ["Your part", "\"I did this. A teammate did that.\"", "15 seconds"],
            ["The data", "The main table and what one row means", "45 seconds"],
            ["The hard choice", "Two options, the one you picked, what you gave up", "90 seconds"],
            ["Result", "What people do now that they did not do before", "45 seconds"],
            ["Lesson", "One thing you would change", "30 seconds"]
          ] },
        "Then stop and ask, \"Which part would you like to go into?\"",
        { title: "Five stories to have ready",
          head: ["Story", "What they listen for"],
          rows: [
            ["You found a wrong number and fixed it", "How you noticed, whom you told, what stops it happening again"],
            ["You disagreed about a definition", "Both sides, and how it was settled"],
            ["You said no, or \"not yet\"", "A reason tied to their goal, and another option"],
            ["You explained something technical to someone who is not", "The plain words you used"],
            ["A project that did not go well", "An honest cause, and what you changed"]
          ] },
        "A recruiting firm's 2026 guide opens every data analyst interview with almost the same list: your last project, a stakeholder talk that went badly, your worst data problem, a metric definition you argued for, and a request you pushed back on [[k-da]] (blog only).",
        { title: "Employers near Washington, on their own pages",
          head: ["Employer", "How the interviews run"],
          rows: [
            [
              "Booz Allen [[bah-process]]",
              "A recruiter may contact you. Some roles have a skills-based technical test. Then \"a combo of technical screens and individual or panel interviews\", online or in person"
            ],
            [
              "Deloitte US [[deloitte-tips]]",
              "Two to three rounds: \"a mix of behavioral, technical, and case-based interviews, depending on the role\""
            ],
            [
              "Navy Federal [[nfcu-faq]]",
              "A test only if the posting says so, maybe a talk with a recruiter, then a panel that the hiring team picks. It may ask \"a mix of opinion-based, hypothetical and behavioral-style questions\" [[nfcu-guide]]"
            ],
            ["Peraton [[peraton]]", "A first screening with the hiring team, then more interviews with the same team"]
          ] },
        "**What candidates say about contractors there.** We found eleven short reports: four from Booz Allen, three from Guidehouse, two from Deloitte, and one each from SAIC and CACI. Where they give a number, there were one to three talks. Six were about the person's own resume or past work. Both at Deloitte had a case, one at Guidehouse asked about Excel and Power BI, and one there in 2022 had a live Python round [[c-bah c-bah-rds c-saic c-caci c-dgps c-guide-da c-guide-an c-guide-ds]] (candidate reports only). We read them only as search summaries, so treat them as hints."
      ],
      breaks: [
        "**\"We built...\" from start to finish.** They cannot tell what you did.",
        "**Starting with the tools.** Start with who needed what.",
        "**A perfect story.** With no trade-off in it, there is nothing for them to ask about.",
        "**Saying yes to every request.** In the role-play, asking first is the skill being tested."
      ],
      checks: [
        "**Project walkthrough:** You explain one past project while they ask \"why?\" at each step.",
        "**Stakeholder:** Anyone who uses your numbers or depends on them.",
        "**Role-play:** The interviewer acts as a stakeholder, and you run the meeting.",
        "**STAR:** Situation, task, action, result: an order for telling a story.",
        "**Trade-off:** What you gave up to get what you chose.",
        "**Scope:** What the work includes, and what it does not."
      ],
      next: [
        { q: "How many stories do I need?",
          a: "Five cover most loops. For Amazon, prepare about ten. Five interviews with two or three behavioral questions each make 10 to 15 [[amazon-bie]] (our arithmetic). Match each story to one of its Leadership Principles." },
        { q: "What was your part?",
          a: "Monzo says \"we're interviewing you, not your team\". [[monzo]] Say \"I\" for your work and name what others did." },
        { q: "Why not something simpler?", a: "Have the option you turned down ready, with the reason." },
        { q: "How do you know it helped?",
          a: "Use something people did differently: a report they dropped, a question they stopped asking. Do not invent a percentage." }
      ],
      q: "Walk me through a project you are proud of.",
      a: "Our operations team had two different numbers for how busy each station was, so nobody trusted either one. My job was to give them one number. I met the two people who used it most and found that one counted failed starts and the other did not. We agreed to count completed charges only. I built one table with a row per charge, and a check that compares its total with the raw data every morning. The hard choice was how far back to go. I fixed six months, not two years, because six months is all they compare against. The weekly meeting stopped arguing about the number and started talking about two slow stations. One thing I would do differently: I told people about the change on the day it went live. A week of notice would have saved a lot of questions.",
      short: "Operations had two numbers for how busy each station was, so nobody trusted either. I found one counted failed starts and the other did not, so we agreed on completed charges, and I built one table checked daily against raw data. I fixed six months of history, not two years, because that is all they compare against. The meeting moved on to two slow stations, and next time I would tell people a week ahead.",
      points: ["**The problem.** Who needed what, and what went wrong without it.", "**Say \"I\".** Name my part: meeting the two main users, finding the difference, building the table.", "**The hard choice.** Two options, the one I picked, and what I gave up: six months, not two years.", "**The result.** What people do now: the meeting talks about slow stations, not the number.", "**One lesson.** What I would change, like telling people a week ahead."],
      basis: "sample",
      s: "monzo",
      deep: [
        "**How depth is judged.** The dbt Labs manager describes four levels: you do not know the idea, you know the theory, you have done it, or you have done it, thought about the edge cases, and could teach them something. [[i-dbtlabs]] To reach the fourth, bring one edge case that surprised you.",
        "**Failure is a real question.** The same manager wants to see whether you can be honest about what went wrong. [[i-dbtlabs]] Monzo says examples that did not go perfectly are \"often the most insightful\". [[monzo]]",
        "**This is the easiest round to prepare for.** A former Meta director is \"always surprised at how little people prepare\" for it, \"because these are stories you already have\". [[i-meir]] The advice in that interview: write down answers to 20 likely questions, practice them out loud, then do 20 more.",
        "**They ask about your resume line by line.** One head of data marks lines on the printed resume and asks about each. A resume that repeats the posting's exact wording makes that manager suspicious. [[i-gldn]]",
        "**Prepare three lengths** (our advice): one minute, five minutes, and 15 minutes with slides. A course site puts the walkthrough at 10 to 15 minutes with interruptions [[b-aecom]] (blog only). One Coinbase candidate had a 25-minute deck and 20 minutes of questions [[c-coinbase]] (candidate report only).",
        "**A technical talk to a panel.** Several people who interviewed at MITRE in McLean describe one, often 20 minutes long and on a topic they could choose, and then questions about the talk and about themselves [[c-mitre]] (candidate reports only, read as a search summary).",
        "**Slides for a remote panel** (our advice): put the answer on the first slide, one chart per slide, and the model and tests at the back.",
        "**Numbers you cannot share.** Say \"a mid-size retailer\", and give a ratio: \"the refresh went from an hour to ten minutes\".",
        "**A tool you have not used at work.** Say so, then show the bridge: \"I have not used Looker in a job. I have defined the same kind of metric in SQL views. The part I would need to learn is how Explores control joins.\""
      ] },
    { id: "live", group: "rounds", imp: "more", title: "Live rounds, timed tests and AI rules",
      why: "This holds for every title. The tag rests on employer pages and candidate reports. Amazon's online assessment for BI engineers has two SQL parts, and its phone screens last 60 minutes. [[amazon-bie]] Capital One says some roles take an hour-long online test. [[capitalone]] Candidates report timed or live SQL at Instacart, Netflix, Coinbase and Capital One [[c-instacart c-netflix2 c-coinbase c-capone]] (candidate reports only). Rules on AI tools come from the employers' own pages, linked below.",
      what: "They grade how you work, not only the final query. Read, ask, plan, build in steps, check.",
      more: [
        { title: "Formats you may meet",
          head: ["Format", "What is known", "How to practice (our advice)"],
          rows: [
            [
              "Live SQL with an interviewer",
              "30 to 60 minutes, one or more business questions, in a tool like HackerRank or in your own editor [[b-gdo-sql]] (blog only). Amazon sends a live code link [[amazon-bie-video]]",
              "Answer out loud, with a clock"
            ],
            [
              "SQL speed round",
              "About seven questions in an hour for one Instacart candidate [[c-instacart]] (candidate report only)",
              "Five easy or medium questions in 40 minutes"
            ],
            [
              "Online SQL assessment",
              "Two SQL parts at Amazon [[amazon-bie]]",
              "The employer's own samples, then timed sets"
            ],
            [
              "Online SQL test with a clock",
              "75 minutes for eight questions at Swiggy in India: three easy, three medium, two hard [[c-swiggy]] (candidate report only)",
              "Set a timer: about nine minutes each"
            ],
            [
              "Quiz about data files",
              "CodeSignal's data analytics test: 70 minutes, 14 quiz questions on data files and one SQL task, with basic statistics [[v-codesignal]]",
              "Take a public CSV and answer ten questions about it"
            ],
            [
              "Power BI or Tableau test",
              "From 10 minutes [[v-testgorilla]] to 40 questions in 50 minutes [[v-mettl]]",
              "Timed questions on measures, links and filters"
            ],
            [
              "Editor that cannot run code",
              "Reported in an Amazon BI engineer loop [[c-amzn-blind]] (candidate report only)",
              "Write on paper, then trace three rows"
            ],
            [
              "Review someone else's query",
              "Part of two published take-homes (our count)",
              "the exercise \"Review an AI-written query\""
            ]
          ] },
        { title: "AI rules differ, so ask before each round",
          head: ["Employer", "Take-home", "Live interview"],
          rows: [
            [
              "GitLab [[ai-gitlab]]",
              "Research with AI is fine. Cite it, and answer in your own words",
              "Technical assessments: open use is welcome if you can explain it. Conversations: do not read out AI answers"
            ],
            [
              "Datadog [[ai-datadog]]",
              "Must be your own conclusions, which you explain live",
              "Not allowed, unless they tell you in advance that it is an AI coding interview"
            ],
            ["Anthropic [[ai-anthropic]]", "Not allowed unless they say so", "Not allowed unless they say so"],
            [
              "Elastic [[ai-elastic]]",
              "Fine for structuring your work. Be ready to explain why",
              "Conversations stay \"strictly human-to-human\""
            ],
            [
              "Monzo, AI guide [[monzo-ai]] (2024)",
              "Fine to refine your own work, not to replace it",
              "\"please do not use AI live in the interview\""
            ],
            [
              "Toast (from its posting) [[j-toast]]",
              "On your own, without real-time AI tools, unless they tell you in advance",
              "The same rule"
            ]
          ] },
        "Across employers there is no single rule. In a survey by CoderPad, which sells interview software, 34% ban AI in interviews and tests, 46% allow it in some form, and 20% decide case by case. [[v-coderpad]]",
        "**Near Washington the answer is mostly no.** Booz Allen, BAE Systems, Deloitte, ICF and Navy Federal all rule out or advise against AI help during the interview. [[j-bah bae-faq deloitte-ai j-icf nfcu-guide]] Booz Allen and Deloitte make an exception if they gave you permission. Deloitte's rule covers assessments too, and it is fine with AI for preparing."
      ],
      breaks: [
        "**Typing at once.** You may solve the wrong problem quickly.",
        "**Going quiet.** They can only grade what they can see and hear.",
        "**\"It runs, so it is done.\"** Check the total.",
        "**Guessing the AI rule.** Ask the recruiter, for each round."
      ],
      checks: [
        "**Live coding:** You write code while someone watches, and you talk as you go.",
        "**Shared editor:** A web page, such as CoderPad or HackerRank, where both of you see the code.",
        "**Timed assessment:** An online test with a clock and no interviewer.",
        "**Dry run:** Working through a query by hand on three or four rows.",
        "**Edge case:** A row that breaks the simple answer: a tie, a null, a repeat.",
        "**AI policy:** The employer's rule on AI tools, which can differ by round."
      ],
      next: [
        { q: "Can I look something up?",
          a: "Ask first: \"I would normally check the docs for this function. Is that all right?\"" },
        { q: "What if I do not finish?",
          a: "Say how you would finish it. One Instacart candidate ran out of time on the last question and still reached the later rounds [[c-instacart]] (candidate report only)." },
        { q: "What if the interviewer says nothing?",
          a: "Keep talking, and check in: \"Does this match what you had in mind?\"" }
      ],
      q: "How do you work through a live SQL question?",
      a: "I read the question twice and say it back in my own words. Then I ask what one row of each table means, and what to do with ties, missing values and canceled orders. I say my plan before I type. For example: total the fees to one row per session, then join. I build the query in steps and look at a few rows after each one, so a mistake shows up early. While I type, I say what I am doing and why. If I forget a function name, I say what it should do and ask if I can look it up. When I have a result, I check it. Does the total match the table I started from? Does the number of rows make sense? If I get stuck, I say what I know, what I am unsure of, and what I would try next.",
      short: "I read the question twice and say it back, then ask what one row of each table means and how to treat ties, missing values and canceled orders. I say my plan before I type, build the query in steps, and look at a few rows after each one. I explain as I type. At the end I check that the total matches the starting table and the row count makes sense.",
      points: ["**Restate and ask.** Say it back, then ask what one row means and how to treat ties and missing values.", "**Plan out loud.** Say the plan before typing, such as total fees per session, then join.", "**Build in steps.** Look at a few rows after each step, so a mistake shows up early.", "**Keep talking.** Say what I am doing and why, and ask before looking something up.", "**Check the result.** Does the total match the starting table, and does the row count make sense?"],
      basis: "know",
      s: "amazon-bie b-gdo-sql",
      deep: [
        "**A 30-minute screen, minute by minute** (our advice). 0 to 3: read it twice and say it back. 3 to 6: ask about rows, ties and missing values, and write the answers as comments. 6 to 8: say your plan. 8 to 20: build in steps and run each one. 20 to 25: check the total and two edge cases. 25 to 30: say what you would improve, and take the follow-up.",
        "**Where people fail.** An interviewer who runs SQL screens says the ones who struggle usually do not struggle with SQL. They misread the question, do not ask, go quiet, or miss an edge case [[b-gdo-sql]] (blog only).",
        "**What Amazon wants to see.** Joins, unions, `WHERE` and `HAVING`, window functions and CTEs, but only where they are needed, and an efficient query \"in a reasonable amount of time\". [[amazon-bie-video]]",
        "**Pace.** Seven questions in 60 minutes is about eight and a half minutes each. Do the easy ones first and leave a comment where you stop.",
        "**Plain code before libraries.** A manager at Trust & Will ran more than 35 interviews with senior engineers this past year, using a 45-minute basic Python task. Six people finished. Twenty-nine went straight to pandas on a problem that needed a simple loop, then froze [[i-trustwill]] (on a coach's blog). See **Light Python, Git and scheduling**.",
        "**Explain before you type.** The same manager fails people who jump straight to code, and plants a test that fails on purpose, to see who reads the tests. [[i-trustwill]]",
        "**When AI is allowed,** read its draft out loud, say what it assumed, run it, and check a total. Some interviewers want to go through your prompts with you. [[i-trustwill]]",
        "**Managers disagree about AI.** One former Meta manager would give you a coding task without any AI. [[i-tulski]] A former Meta director is fine with it, but says there is \"nothing worse\" than explaining a choice with \"because AI told me\" [[i-meir]] (both on one coach's blog).",
        "**When nobody mentions AI,** assume it is not allowed [[b-fpds]] (blog only). In a survey of 400 engineering leaders by Karat, which sells interviews, 62% of US organizations still ban it in technical interviews. [[b-fpds]]",
        "**Camera on, photo ID ready.** Booz Allen wants your camera on in interviews and in online assessments, and may take your picture to check who you are. [[bah-faq]]",
        "**Never use a hidden helper.** Datadog and Elastic both say that misuse or misrepresentation can end your application. [[ai-datadog ai-elastic]]",
        "**If you freeze under a clock,** practice the clock. Meta's advice to software engineers: practice under time pressure, do a mock interview with a friend if you can, and think out loud in the round. [[meta-prep]] One data engineer who kept freezing in live rounds says that explaining answers out loud under time pressure is what helped (a personal blog, not linked)."
      ] },
    { id: "takehome", group: "rounds", imp: "more", title: "Take-homes: formats and grading",
      why: "The tag is for analytics engineer titles. BI titles vary more. The tag rests on employer pages, not on postings. Monzo, GitLab and incident.io all include a take-home. [[monzo gitlab incident]] We also read 17 that employers have published. Only employers that use take-homes can publish one, so this may overstate how common they are. For BI titles we found three examples, all different: a take-home of about 2 hours, an online assessment with two SQL parts at Amazon, [[amazon-bie]] and a 60-minute performance task at Carrot. [[j-carrot]] Only one of the 46 postings names a task (Carrot's), and one more says an assessment may be required, [[j-navyfed]] so ask the recruiter. Some teams use none: a dbt Labs manager and a former Vercel manager both say so [[i-dbtlabs i-vercel]] (both on one coach's blog).",
      what: "They are hiring your judgment. Get the number right, say how you know, and explain your choices in plain words.",
      more: [
        "This topic describes formats and grading. It does not name the published take-homes or link to them, because some may still be in use. If you find one from an employer you may apply to, do not open it until they send it to you.",
        { title: "Formats we found",
          head: ["Format", "What you do", "Seen at"],
          rows: [
            [
              "Online SQL test",
              "Solve SQL problems online. Amazon gives you seven days to complete it, and its page does not say whether a clock runs",
              "Amazon [[amazon-bie]]"
            ],
            ["Live task", "Work for about an hour with them, or on a clock", "Carrot [[j-carrot]]"],
            ["Model and answer", "Build a star schema, answer questions, write one page", "Published take-homes"],
            ["Small dbt project", "Raw files to tested marts", "Published take-homes, the most common kind"],
            [
              "Model plus charts",
              "Model the data in SQL, then present it in a BI tool you choose",
              "One BI analyst exercise"
            ],
            ["Fix a broken pipeline", "Find what is wrong, measure it, repair it", "One published take-home"],
            ["SQL code review", "Comment on someone else's queries", "Two published take-homes"],
            ["Analysis write-up", "Short document with numbers and SQL", "incident.io [[incident]]"],
            [
              "Open question",
              "Research it with public data. There is no single right answer",
              "One head of data's plan for finalists [[i-gldn]]"
            ]
          ] },
        "**Some homework is broken on purpose.** One director calls the analyst homework a \"trap\". It has broken joins and other faults planted in the data, and the test is whether you notice [[i-trustwill]] (on a coach's blog). So check the data before you answer the questions, and write down what you found.",
        "**What the 17 have in common** (our count): 13 mention dbt, 11 mention DuckDB, and 10 mention a conversation afterward.",
        { title: "A plan for a 3-hour exercise (our advice)",
          head: ["Time", "Do this"],
          rows: [
            ["0:00 to 0:15", "Read everything twice. List the questions and the deliverables."],
            ["0:15 to 0:45", "Look at the data: rows, keys, nulls, repeats, date ranges."],
            ["0:45 to 1:00", "Write the grain of each table. Sketch the model."],
            ["1:00 to 2:00", "Build the simplest version that answers every question."],
            ["2:00 to 2:25", "Add key tests and one total that matches the source."],
            ["2:25 to 2:50", "Write the README."],
            ["2:50 to 3:00", "Copy it to a new folder and run it from your own instructions."]
          ] }
      ],
      breaks: [
        "**\"All my tests pass.\"** Say what they prove, and show the total.",
        "**Building too much.** Monzo asks for pragmatic work. [[monzo]] Extra models are extra things to defend.",
        "**Hiding a gap.** They will find it in the debrief.",
        "**No instructions.** If they cannot run it, they cannot score it.",
        "**Fixing data silently.** Every removed or changed row needs a line in the README."
      ],
      checks: [
        "**Take-home:** An exercise you do in your own time and send back.",
        "**Debrief:** A meeting where you explain your work and answer questions.",
        "**Live change:** A small edit they ask you to make during the debrief.",
        "**Rubric:** The list of things they score.",
        "**Assumption log:** Notes on what was unclear and what you chose.",
        "**Clean run:** The project works from a fresh copy using only your instructions."
      ],
      next: [
        { q: "What if the data were 100 times bigger?", a: "Name the slowest step first, then the fix." },
        { q: "Why did you remove those rows?", a: "Give the count, the reason, and the effect on the total." },
        { q: "Change this rule for us.", a: "Say what else the change affects before you type." }
      ],
      q: "Walk us through your take-home.",
      a: "The question was [one sentence]. The short answer is [number], and I trust it because it matches [source total]. The main table has one row per [thing]. I chose that because [question] needs it. I found [count] problems in the raw data. The biggest was [problem], and it would have changed the answer by [amount]. I handled it by [rule], and that is written in the README. There was one real judgment call: [call]. I chose [option]. If the business sees it the other way, the change is one line, here. I did not get to [gap]. With another day I would do that first. Before running this every day, I would add [check] and [alert]. I can show you the tests or make a change live, whichever is more useful.",
      short: "The question was [one sentence], and the answer is [number], which I trust because it matches [source total]. The main table has one row per [thing]. I found [count] problems in the raw data, handled the biggest by [rule] as the README says, and made one judgment call, [option], which is one line to change. I did not get to [gap], and I can show the tests or make a change live.",
      points: ["**Answer first.** The question, the number, and the source total it matches.", "**Grain and why.** One row per [thing], because the question needs it.", "**Data problems.** How many, the biggest with its effect on the answer, and the rule in the README.", "**One judgment call.** The option I chose, and the one-line change if the business disagrees.", "**Gaps and next steps.** What I did not get to, the checks I would add, and an offer to change it live."],
      basis: "frame",
      deep: [
        "**Employer A, a 3-hour exercise:** correct, reproducible numbers 30%; finding and measuring defects 25%; model and judgment 15%; tests and what they protect 15%; use of AI 10%; one-command run 5%.",
        "**Employer B, 3 to 4 hours:** loading correctness 30%; dbt modeling 25%; data quality 20%; write-up and judgment 15%; reproducibility 10%.",
        "**Employer C, \"a few hours\":** about 80% on the dimensional model and 20% on the reporting model.",
        "**How often each thing is graded, across the ten that state criteria** (our count): explanation or documentation in all 10, data model or grain in 9, tests or data checks in 8, runs cleanly or reproduces in 5.",
        "**Time limits.** Nine of the 17 give hours. The range is 1 to 6, and the middle upper limit is 3 hours (our count).",
        "**A conversation afterward.** Ten of the 17 mention one (our count). One sets aside 10 of its 45 minutes for a live change to your code.",
        "**AI rules.** Of the eight published in 2026, six say you may use AI tools. The other two do not mention it (our count). One wants the prompts that shaped a decision, and looks at how you checked the output. Another scores AI use at 10%. Always follow the rule you are given.",
        "**What sinks a submission.** One employer lists a project that does not run, a grain never stated, tests that check nothing, and README claims the code does not support.",
        "**Unfinished can win.** One says an incomplete solution with clear reasoning beats a complete one with none.",
        "**The costliest mistake is a wrong number that looks fine.** Two rubrics warn about exactly that.",
        "**Oversized ones exist.** One candidate reported an oversized take-home, passing it, and then silence [[c-fetch]] (candidate report only). It is fair to ask how long it should take and what happens next."
      ] }
  ]);
})();
