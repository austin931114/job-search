// BI and analytics engineering interview guide, part 6: cases, statistics, AI, and the rounds themselves.
// why: the evidence behind the tag. more: level 2. deep: level 3. In more, an item is a text, a list, a table or a code block.
(function () {
  var G = window.INTERVIEW.bi;
  G.topics = (G.topics || []).concat([
    { id: "case", group: "case", imp: "more", title: "Business cases: why did this number move?",
      why: "Monzo, Capital One and Amazon describe such a round themselves [[monzo capitalone amazon-bie-video]], and candidates report it at Netflix and Instacart, too [[c-netflix c-instacart]]. One Capital One candidate in McLean said that the final case was the round they failed [[c-capone]]. Someone who got a product data job in 2025 called metrics and business cases the hardest part [[c-kdn]].",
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
        "Neither rate moved. More people used the card reader. That is a mix shift, and \"success is falling everywhere\" would be the wrong story (worked out).",
        "**What the employers say.** Monzo's case study for analytics engineers takes one hour, and is not about the perfect answer [[monzo]]. Capital One says that business analyst jobs typically include a case or a mini-case, and that two or three more cases follow on one long interview day [[capitalone c1-ba]]. In Amazon's prep video you ask for context first, then offer methods with the pros and cons of each [[amazon-bie-video]]."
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
          a: "Give a rough one with the assumptions said out loud, then say which assumption matters most." },
        { q: "The drop is all at checkout, on one app version. What next?", a: "Look at the errors on the payment screen of that version, and at what the release changed. Recommend to roll it back today, and say how many orders are lost each day, so that everybody sees how urgent it is." },
        { q: "Calls per user fell. Argue that this may be fine.", a: "A new messaging feature may do the same job faster. Check messages, replies and active users. If those rose and people stay, fewer calls are no loss." },
        { q: "People come in through 15 places, with very uneven traffic. Where do you start?", a: "For each place, multiply the change in its rate by its share of the traffic, and sort. The top two or three usually explain most of the drop. A big swing in a tiny one matters little. If the shares moved too, the rest is a change in the mix." },
        { q: "Successful orders fell in one city only. What do you check?", a: "What is local: fewer couriers, weather, a large restaurant that left, an outage. Compare with nearby cities on the same days." }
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
        "**Length varies a lot.** About 30 minutes for Capital One's mini-cases, [[capitalone]] one hour at Monzo, [[monzo]] and two hours for the final Capital One case one candidate described [[c-capone]] (candidate report only).",
        "**When the number is the end of a funnel,** multiply the steps. 60% see a menu, 30% of those add to the cart, 70% of those order: 12.6%. This week the last step is 56%, so 10.1%. Only checkout moved, so look at payment errors, a new fee, an app release, or one payment method.",
        "**Is the drop real?** Four checks: did all the data load, did a release break the tracking, did a definition change, and is it a holiday week?",
        "**Loan approvals work the same way:** visits, applications started, applications sent, approvals. Divide each step by the one before it, find the step that fell, then split it by channel, device, and new or returning customers. If only 40% finish the form that they started, and it was 50%, find the field where they stop, on which device, and whether a release changed the form."
      ] },
    { id: "ai", group: "case", imp: "less", title: "Data that AI tools can use, and checking AI-written SQL",
      why: "Move it up if the posting names AI tools or a semantic layer. 7 of 21 analytics engineer postings want data that AI tools can query, and 10 of all 46 want people who use AI tools in the work (our count). Onebrief wants people who \"verify every output against underlying data before trusting it\" [[j-onebrief]].",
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
          ] },
        "**What six managers say** (all on one coach's blog). Three warn against hiding your AI use [[i-dbtlabs i-trustwill i-vercel]]. One would turn down a person who calls AI useless [[i-metamgr]]. One is fine with AI, as long as the thinking is yours [[i-metadir]]. One wants to see it used well in a take-home [[i-gldn]].",
        "**What two employers want.** Perplexity's posting wants the warehouse \"AI-readable\" [[j-perplexity]]. A Coinbase thread says that a manager-level modeling round also judged how well AI tools could use the model [[c-coinbase-mgr]] (candidate report only)."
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
          a: "When it answers your test questions correctly several times in a row. Start with a small group." },
        { q: "How do you get a table ready for an AI tool?", a: "As for a new analyst: one row per thing, clear names, descriptions with units and with what is left out, and each metric defined once. Then I test it with ten questions whose answers I know, and again after every change." }
      ],
      q: "How do you use AI in your analysis work, and how do you check the SQL it writes?",
      a: "I use it for first drafts: a query outline, a test, or a table description. I give it the tables, what one row means, and the rule I want. Then I check it the way I would check a new teammate. I read every line, because a query that runs is valid SQL, not a right number. First the grain: what is one row, before and after each join? If a join repeats rows, every total after it is too high. Then one total against the raw table, or against a number I already trust. Is the last day of the month in, and in which time zone? Is a rate total over total, or an average of averages? What did a filter leave out without telling me, and what happened to rows with no match? If a result is exactly double, I look for repeated rows first. I do not let the tool decide what a metric means, because that is a business decision. I do not paste customer data into a tool the company has not approved. And if I cannot explain a line, it does not go in. The time I save goes into checking, and into talking to the people who use the number.",
      short: "I use it for first drafts: a query outline, a test or a table description. A query that runs isn't a right number yet, so I check it like a new teammate's work. What is one row, before and after each join? Does one total match the raw table? Is the last day in, and what did a filter drop? It doesn't decide what a metric means, and customer data stays out of unapproved tools.",
      points: ["**First drafts.** A query outline, a test or a table description, given the tables and what one row means.", "**The grain first.** What is one row, before and after each join? Repeated rows make every total too high.", "**One total, dates, rates.** It matches the raw table, the last day is in, and a rate is total over total.", "**What is missing.** What did a filter leave out, and what happened to rows with no match?", "**Limits.** It doesn't decide what a metric means. No customer data in unapproved tools, and no line I can't explain."],
      basis: "sample",
      own: "one query that an AI tool got wrong, and how you noticed.",
      s: "i-trustwill i-vercel",
      deep: [
        "**A doubled total that looked fine.** In Snowflake's worked example, one table held both daily and monthly rows for the same sales. Two of the assistant's totals came out exactly 2.00 times too high, and a third 1.94 times. Asked which stores missed their target, it said none did. Snowflake's comment: \"Nothing in the answers signals a problem.\" The assistant scored 1 of 4 and 0 of 4. With a grain column, written rules and verified queries, it scored 4 of 4 twice. [[sf-grain]]",
        "**One published test.** dbt Labs asked 11 questions 20 times each. On well-modeled tables, SQL written by two AI models was right 90.0% and 84.1% of the time. Through a semantic layer it was 98.2% and 100%. On the original tables, before that modeling work, AI-written SQL reached 64.5%. [[dbt-bench]] dbt Labs sells a semantic layer, so read the comparison with that in mind.",
        "**How each one fails.** When a semantic layer cannot answer, you get an error message. When AI-written SQL fails, you get a wrong number that looks right. [[dbt-bench]]",
        "**Same question, new answer.** Microsoft says Copilot \"doesn't always produce the exact same response, even with the same input\". [[pbi-ai]] Copilot also answers the exact same prompt from a cache for 24 hours if the model has not changed, and Clear chat does not reset that. [[pbi-copilot]] So test each question in two or three different wordings, and again after the model refreshes.",
        "**Size.** Snowflake suggests keeping one semantic view under about 100,000 tokens. A token is a few characters of text. [[sf-best]]",
        "**Power BI.** You can mark a model \"Approved for Copilot\", a setting called Prepped for AI until January 2026. [[pbi-ai pbi-archive]] Microsoft plans to retire standalone Copilot (the full-screen one in the left menu) and Copilot in apps by the end of January 2027; Copilot inside a report stays. [[pbi-new]] The older Q&A feature is being retired. Microsoft's Q&A page, as updated on September 10, 2026, says it goes away in February 2027, later than the December 2026 first announced. [[pbi-qna]]",
        "**Two more good uses.** Let it explain a function that you don't know, or draft the text around a chart, and edit that text yourself. Run a new query on a small sample first."
      ] },
    { id: "live", group: "rounds", imp: "more", title: "Live rounds, timed tests and AI rules",
      why: "Amazon's online assessment for BI engineers has two SQL parts, and its phone screens last 60 minutes [[amazon-bie]]. Capital One says that some roles take an hour-long online test [[capitalone]]. Candidates report timed or live SQL at Instacart, Netflix, Coinbase and Capital One [[c-instacart c-netflix2 c-coinbase c-capone]].",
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
        "**Guessing the AI rule.** Ask the recruiter, for each round.",
        "**Saying yes to every request.** In the played meeting, asking first is the skill that they test."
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
          a: "Keep talking, and check in: \"Does this match what you had in mind?\"" },
        { q: "I run sales. I need a dashboard of rep performance by Friday. Can you do it?", a: "\"Yes, and a few questions first. What will you decide with it: coaching, quotas or bonuses? And by performance, do you mean bookings, revenue or the number of deals closed? They rank people differently. By Friday I can show bookings by rep for this quarter next to last quarter, from data that we already trust. The full version, with win rates, comes by the 15th. Commissions will not be in it. I will check the totals with your operations lead before you share it.\"" },
        { q: "Your join returns too many rows. What happened?", a: "\"A fan-out: several rows of one table match each row of the other. I total that table to one row per key before I join.\"" },
        { q: "Why not something simpler?", a: "Name the simpler option that you turned down, and the reason. Then say what your choice costs." }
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
        "**Managers disagree about AI.** One former Meta manager would give you a coding task without any AI. [[i-metamgr]] A former Meta director is fine with it, but says there is \"nothing worse\" than explaining a choice with \"because AI told me\" [[i-metadir]] (both on one coach's blog).",
        "**When nobody mentions AI,** assume it is not allowed [[b-fpds]] (blog only). In a survey of 400 engineering leaders by Karat, which sells interviews, 62% of the organizations still ban it in technical interviews. [[b-fpds]]",
        "**Camera on, photo ID ready.** Booz Allen wants your camera on in interviews and in online assessments, and may take your picture to check who you are. [[bah-faq]]",
        "**Never use a hidden helper.** Datadog and Elastic both say that misuse or misrepresentation can end your application. [[ai-datadog ai-elastic]]",
        "**If you freeze under a clock,** practice the clock. Meta's advice to software engineers: practice under time pressure, do a mock interview with a friend if you can, and think out loud in the round. [[meta-prep]] One data engineer who kept freezing in live rounds says that explaining answers out loud under time pressure is what helped (a personal blog, not linked).",
        "**Which rounds to expect.** There is no standard set. Plan for six kinds: a SQL test, a data modeling talk, a take-home or timed task, a talk about a past project, a business case, and a behavioral or stakeholder round. Ask the recruiter which ones you will get.",
        "**What employers print: Monzo and GitLab.** Monzo, analytics engineer (UK): a recruiter call, 45 minutes about one or two projects, a take-home with a week of time, a one-hour case study, a one-hour behavioral round. It judges how you structure work, think about trade-offs and explain decisions, and it wants work that is not over-engineered. [[monzo]] GitLab: a 30-minute recruiter screen, a data manager or director, a take-home, the data team, business partners, possibly a vice president. [[gitlab]]",
        "**What employers print: Amazon and incident.io.** Amazon, BI engineer: an online assessment with two SQL parts and a work style part, due seven days after the link is sent (after a no, you may apply again in six months), one or two phone screens of 60 minutes, five interviews of 55 minutes. They judge SQL and basic scripting, metrics and reports, business questions with basic statistics, and the Leadership Principles. [[amazon-bie]] incident.io in 2022: a one-hour technical call, a take-home of two hours at most, a 45-minute skills interview, an hour on culture. [[incident]]",
        "**What candidates add.** Netflix: a SQL screen, and then mostly conversation. [[c-netflix2]] Capital One: a final business case of two hours. [[c-capone]] Each is one anonymous report.",
        "**Near Washington.** Booz Allen: a recruiter may call, some roles have a technical test, then technical screens and single or panel interviews. [[bah-process]] Deloitte US: two to three rounds, behavioral, technical or with a case, depending on the role. [[deloitte-tips]] Navy Federal: a test only if the posting says so, perhaps a recruiter, then a panel that the hiring team picks. It may mix questions about your opinion, \"what if\" questions and questions about your past. [[nfcu-faq nfcu-guide]] Peraton: a first screening with the hiring team, then more interviews with the same team. [[peraton]] Hilton's recruiters say that they ask behavioral questions. [[hilton-tips]]",
        "**What candidates say about contractors there.** Eleven short reports, read only as search summaries, so take them as hints. Where they give a number, there were one to three talks. Six were about the person's own resume or past work. Both at Deloitte had a case. One at Guidehouse asked about Excel and Power BI, and one there had live Python in 2022. [[c-bah c-bah-rds c-saic c-caci c-dgps c-guide-da c-guide-an c-guide-ds]]",
        "**An example out loud.** \"We want each customer's total fees for November, and customers with no fees should show zero. Is that right? What is one row in each table? I think `sessions` has one row for each charging session, and `session_fees` can have several, so I total the fees for each session before I join. Do canceled sessions and refunds count? Then I use a left join from customers, so that customers with no fees stay in, and `COALESCE` turns their empty total into zero. At the end, the grand total must match the raw fees for November, with one row for each customer.\"",
        "**The meeting with a stakeholder, played.** Managers from dbt Labs and Vercel describe a round that copies such a meeting [[i-dbtlabs i-vercel]], and candidates report one at Netflix and Instacart. [[c-netflix2 c-instacart]] Ask what they want to decide, and what they use today. Agree on what one word means, such as \"customer\" or \"active\". Offer two options with dates: something small by Friday, the full version by the 15th. Say what will not be in it. Repeat the agreement in one sentence."
      ] },
    { id: "takehome", group: "rounds", imp: "more", title: "Take-homes: formats and grading",
      why: "Monzo, GitLab and incident.io all include one [[monzo gitlab incident]], and we read 17 that employers have published. For BI titles they vary more: we found a take-home of about 2 hours, an online assessment at Amazon [[amazon-bie]], and a 60-minute task at Carrot [[j-carrot]]. Some teams use none [[i-dbtlabs i-vercel]], so ask the recruiter.",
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
          ] },
        "**Few postings say so.** Of our 46, only Carrot's names a task, and Navy Federal's says that an assessment may be required [[j-carrot j-navyfed]]."
      ],
      breaks: [
        "**\"All my tests pass.\"** Say what they prove, and show the total.",
        "**Building too much.** Monzo asks for pragmatic work. [[monzo]] Extra models are extra things to defend.",
        "**Hiding a gap.** They will find it in the debrief.",
        "**No instructions.** If they cannot run it, they cannot score it.",
        "**Fixing data silently.** Every removed or changed row needs a line in the README.",
        "**Walking through the notebook cell by cell.** Start with the answer.",
        "**A result with no range, and no limit.** Name the main limit before they do."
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
        { q: "Change this rule for us.", a: "Say what else the change affects before you type." },
        { q: "Does your answer change if you keep the rows that you dropped?", a: "Give the result both ways. If it does not change, say so. If it does, explain which version you trust." },
        { q: "What would you do with another week?", a: "The one check that would most change your confidence, such as a holdout period or a second data source. Not a longer list of features." },
        { q: "Your model is a black box to us. Explain it.", a: "Say what goes in, what comes out, how good it is on data it had not seen, and one example: \"for this customer it predicts 12%, mostly because of the late payment\"." }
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
        "**Oversized ones exist.** One candidate reported an oversized take-home, passing it, and then silence [[c-fetch]] (candidate report only). It is fair to ask how long it should take and what happens next.",
        "**A five-minute talk (our advice).** The question and your recommendation in two sentences (45 seconds). What one row is, what you removed and why, and one total that you checked (60). What you compared or modeled, and why that method (90). The number with its range, and what it means for the decision (60). What could be wrong, and the next step (45). Then stop, and ask which part they want to go into. One slide or one page for each part is enough.",
        "**Analyst jobs have it too.** Capital One's Data Science Challenge asked one candidate to compare outcome rates between groups. A data task came before a Fairfax County panel. Prosper gave a case tied to the job. [[capitalone pc-cap-da gd-fairfax aced-prosper]]",
        "**Practice on public data that you choose yourself,** not on another candidate's published solution.",
        "**The README for a data task, in this order:** the answers to their questions, how to run it, what one row is in each table, the problems that you found with their effect, and your assumptions.",
        "**An example (made up).** \"The question was which stations lose money. The answer is the first line of my README: three stations, with the amount for each. Some sessions had two fee rows, and 40 sessions had no station. So I built one table with one row per session and the fees totaled, and a table of stations. The total fees match the raw table to the cent. I assumed that a refund belongs to the month of its session, and I wrote that down. With another day, I would fill in the missing stations from the operations team's list.\""
      ] }
  ]);
})();
