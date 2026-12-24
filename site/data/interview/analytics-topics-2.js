// Statistics, tests, metrics and cases, part 4: A/B tests and causal questions. The basics of a test (the unit, one
// metric, whole weeks, the split check) are in the BI guide's topic "Experiments and basic statistics"; these topics
// carry the follow-ups that the bank reports after it.
(function () {
  var G = window.INTERVIEW.analytics;

  G.topics = (G.topics || []).concat([
    { id: "ab-design", group: "ab", imp: "more", title: "Designing an A/B test: effect size, sample and length",
      why: "Test design is the second biggest tag in the bank: 17 rows by our count (ST-034 to ST-050), 7 of them at Meta, with Chime, Capital One, Google, Intuit, DoorDash, Uber, Anthropic and Home Depot. Statistics or experiments appear in 6 of the 13 analyst postings the owner saved (our count: 020, 035, 041, 042, 050 and 087). Google asks how to evaluate ads ranking (ST-042), at awareness level for an analyst, and a Meta onsite asked for power and the minimum detectable effect by name (ST-037). The first answer is in Experiments and basic statistics in the BI guide; the follow-ups here are the ones it leaves out. [[gd-meta aced-meta pc-chime pc-cap-ab]]",
      what: "A test design is a chain: the goal, the hypothesis, one primary metric, guardrails, the unit of randomization, the minimum detectable effect (the smallest effect the test is built to find), the sample size and the length. Each follow-up questions one link of it.",
      more: [
        { title: "The chain, for a progress bar in onboarding", head: ["Link", "Say", "Why"], rows: [
          ["Goal and hypothesis", "\"A progress bar makes more new users finish setup\"", "It names the change and the direction"],
          ["Primary metric", "Share of new users who finish setup within 7 days", "One number, decided before the test"],
          ["Guardrails", "Support tickets, and time to finish", "Harm you will not accept"],
          ["Unit", "The user, at sign-up", "A user should see one version only"],
          ["Minimum detectable effect (MDE)", "+1 point on a 10% base", "The lift that pays for the work"],
          ["Size and length", "14,400 users per group, two full weeks", "Worked out below"]
        ] },
        "**Sample size.** Per group, n is about 16 x variance / effect squared, for a two-sided 5% test with 80% power. For a rate p, the variance is p(1 - p). [[miller]] The 16 is 2 x (1.96 + 0.84) squared, which is 15.7, from the two-sample formula with z values for 95% confidence and 80% power. [[psu-size]]",
        { title: "Worked out (tested in python3)", items: [
          "Base 10%, find +1 point: 16 x 0.10 x 0.90 / 0.01^2 = 14,400 per group.",
          "4,000 new users a day, split in two, is 2,000 per group a day, so 7.2 days. Run 14 days, two full weeks, so every weekday counts twice.",
          "Base 2%, find a 10% relative lift (0.2 points): 16 x 0.02 x 0.98 / 0.002^2 = 78,400 per group.",
          "Half the effect needs four times the users, because the effect is squared."
        ] },
        { title: "The minimum detectable effect (tested in python3)", items: [
          "**What it is.** The minimum detectable effect (MDE) is the smallest true effect the test will detect as often as its power says, usually 80% of the time. [[em-mde]] Set it to the smallest effect worth finding, and the sample size follows from it.",
          "**Turned around.** From the users you have: MDE is about the square root of 16 x variance / n. On a 10% base with 10,000 users per group, that is about 1.2 points; with 40,000 per group, 0.6 points. Four times the users halves the MDE.",
          "**Power below the MDE.** With 14,400 per group the MDE is 1 point. If the true lift is only half a point, the test finds it about 29% of the time, not 80%. So a flat result does not mean \"no effect\": report the interval, whose top can still be as high as about 1.4 points here (tested).",
          "**Absolute or relative.** 1 point on a 10% base (10% to 11%) is a 10% relative lift. Say which one you mean, because they differ on every other base. [[em-mde]]"
        ] },
        { title: "Evaluating a ranking model, such as ads ranking (awareness level)", items: [
          "**Offline first.** On held-out logs, check how well the model's predicted click chances rank what users later clicked. AUC is the chance that a random clicked ad is ranked above a random unclicked one. [[google-auc]] Also check that predicted and actual click rates match.",
          "**Then online.** An A/B test with a metric for each side: users (ads hidden, engagement over weeks), advertisers (conversions, cost per conversion) and the platform (revenue per 1,000 impressions). The number of ads shown is a guardrail.",
          "**The catch.** Advertisers' budgets are shared by both groups, so a model that spends budget faster in treatment can starve control. For advertiser metrics, split budgets or randomize by advertiser.",
          "Offline and online evaluation of an AI feature is covered in more depth in the Applied AI engineering guide, in An offline test set from real cases, and a golden set."
        ] }
      ],
      breaks: [
        "**Choosing the effect size from the users you have.** Choose it from the business, then say if the traffic cannot reach it.",
        "**Counting users who never saw the change.** Include only users who reach the screen with the change, or the effect is diluted.",
        "**Stopping after 7.2 days.** Round up to whole weeks.",
        "**Randomizing sessions when the metric is per user.** One user would see both versions."
      ],
      checks: [
        "Say the chain from memory, in order, in under a minute.",
        "Do the sample size rule for a 5% and a 20% base rate.",
        "Have one sentence for the minimum detectable effect: the smallest effect the test will catch 80% of the time, set to the lift that pays for building and keeping the feature."
      ],
      q: "Walk me through how you would design an A/B test for a progress bar in our onboarding flow.",
      a: "I would start with the goal: more new users finish setup, because those users stay longer. My hypothesis is that a progress bar raises the share of new users who finish setup within seven days, so that is my one primary metric. As guardrails I would watch support tickets and the time it takes to finish, so we do not win by confusing people. I would randomize users at sign-up, and include only users who reach the first step, because everyone else cannot see the change. Then the size. Say 10% finish today, and the smallest lift worth building is one point, so that is my minimum detectable effect. The rule of thumb is 16 times the variance over the effect squared, which is about 14,400 users per group. With 4,000 new users a day, that is a bit over a week, so I would run two full weeks. Before reading the result, I would check that the two groups came out the size we planned.",
      short: "The goal is more new users finishing setup, so my one primary metric is the share who finish within seven days, with support tickets and time to finish as guardrails. I randomize users at sign-up, counting only those who reach the first step. On a 10% base, a one-point minimum detectable effect at 80% power needs about 14,400 users per group. With 4,000 new users a day, I run two full weeks.",
      points: ["**Goal and metric.** One primary metric: the share of new users who finish setup within 7 days.", "**Guardrails.** Support tickets and time to finish, so we do not win by confusing people.", "**Unit and who.** Randomize users at sign-up, and include only users who reach the first step.", "**Size.** 16 x variance / effect squared, for 80% power: about 14,400 per group for one point on a 10% base.", "**Length and split.** Run two full weeks, and check that the groups came out the planned size."],
      basis: "know",
      next: [
        { q: "How do you choose the minimum detectable effect?", a: "From the business: the lift that pays for building and keeping the feature. Power is the chance of catching an effect that big, usually 80%, and the two together set the sample size. If that needs more users than we have, I say so and suggest a bolder version, a longer test or a metric that moves more." },
        { q: "The base rate is 2% and the PM wants to find a 10% relative lift. How many users?", a: "That is 0.2 points: 16 x 0.02 x 0.98 / 0.002^2 = 78,400 per group (tested). Rare outcomes need large tests." },
        { q: "Why two full weeks instead of 7.2 days?", a: "People behave differently on different days of the week, so every weekday should count the same number of times. It also gives returning users time to come back." },
        { q: "Who should be in the test?", a: "Only users who could see the change, such as new sign-ups who reach step 1. Users who never reach it add noise and no effect, so the test needs more people." }
      ],
      terms: ["power", "oec", "guardrail-metric", "triggered-filtering"],
      see: "bi#t-stats aieng#t-e-offline",
      s: "miller em-mde psu-size google-auc gd-meta aced-meta pc-chime pc-cap-ab" },

    { id: "ab-pitfalls", group: "ab", imp: "more", title: "What goes wrong in A/B tests: peeking, many metrics, novelty and a bad split",
      why: "Rows ST-051 (a search change: size it, then peeking, mixed metrics and novelty, at Google), ST-053 (defend your own test, at Kikoff), ST-054 (a soft launch muddied by marketing, at Chime) and ST-055 (design a test that avoids the usual mistakes, at OpenAI). Our count: 5 rows tagged, and these mistakes come up as follow-ups in many of the 17 design rows. [[pc-search pc-kikoff4 pc-chime aced-st2]]",
      what: "Four mistakes cause most false results: checking every day and stopping when it looks good (peeking), testing many metrics (multiple testing), reading the first days of something new (novelty), and a split that is not the one planned (sample ratio mismatch, SRM).",
      more: [
        { head: ["Mistake", "What it does", "What to do"], rows: [
          ["Peeking", "Checking ten times makes what looks like 1% significance really 5%. Testing after every visitor, up to 150, gave false wins 26.1% of the time [[miller]]", "Fix the size and end date first. Look early only with a method planned for it"],
          ["Many metrics", "With 20 independent metrics at 5% and no real change, the chance of at least one false win is 64%; metrics that move together give less", "Name one primary metric. For several tests, compare each p with 0.05 divided by the number of tests (Bonferroni) [[psu-bonf]]"],
          ["Novelty", "Interest in something new fades, so early effects are not always stable. Primacy is the opposite: an effect that grows as users learn [[novelty]]", "Plot the effect by day or by week of exposure"],
          ["A bad split", "The groups differ in who got in, not only in the change. Microsoft finds it in about 6% of its tests [[ms-srm]]", "Chi-square test on the counts. Stop and find the cause if p is below 0.0005"]
        ] },
        { title: "The split check (tested in python3)", items: [
          "Planned 50/50, got 50,600 and 49,400. Expected 50,000 each, so chi-square = 600^2 / 50,000 + 600^2 / 50,000 = 14.4, and p is about 0.00015. That is a mismatch.",
          "Got 50,150 and 49,850: chi-square 0.9, p about 0.34. That is normal noise."
        ] },
        "Microsoft lists the usual causes: users bucketed wrongly, faulty user ids, users carried over from an earlier test, redirects, data joins, and conditions that drop users after they were assigned. [[ms-srm]]"
      ],
      breaks: [
        "**Reading the result before the split check.** If the split is wrong, the result is not trusted, however good it looks.",
        "**Extending a test because p is 0.06.** That is peeking too. Decide the length before you start.",
        "**Reporting the one metric of twelve that moved.** Say how many you looked at.",
        "**Shipping on the first week of a visible change.** Check whether the effect fades."
      ],
      checks: [
        "Do the chi-square split check by hand once.",
        "Know 1 - 0.95^k for k = 3, 12 and 20: about 14%, 46% and 64%.",
        "Have one sentence on novelty and one on primacy."
      ],
      q: "A test of a new search ranking shows a 3% lift after four days, and the product manager wants to ship it. What do you check first?",
      a: "Four days in, I would not ship yet. First I would check the split. If we planned 50/50, the group sizes should be close to equal, and a chi-square test tells me whether the gap is more than chance. If the split is off, something is wrong with who got into each group, and the lift cannot be trusted. Second, I would ask whether four days was the plan. If we sized the test for two weeks, stopping now because it looks good is peeking, and that makes false wins much more common. Third, I would look at the daily lift. A new ranking can get extra clicks just because it is new, and that fades. If the lift is shrinking day by day, that is what I would expect from novelty. Last, I would ask whether search clicks was the one metric we chose, or one of several we watched. Then I would come back with a date to decide.",
      short: "Not yet. First the split: a chi-square test tells me whether the group sizes differ from the planned 50/50 by more than chance, and if they do, the lift cannot be trusted. Then whether four days was the plan, because stopping when it looks good is peeking. Then the daily lift, since novelty fades, and whether search clicks was our one chosen metric.",
      points: ["**Split first.** A chi-square test on the group sizes; a bad split means the lift cannot be trusted.", "**Planned length.** Stopping at four days because it looks good is peeking, which makes false wins more common.", "**Daily lift.** A lift that shrinks day by day points to novelty.", "**One metric.** Ask whether search clicks was the one metric chosen, or one of several.", "**Date to decide.** Do not ship on day four; come back with a date to decide."],
      basis: "know",
      next: [
        { q: "The split is 50,600 to 49,400. Does that matter?", a: "Yes. Chi-square is 14.4 and p is about 0.00015, below Microsoft's 0.0005 line. Find the cause, such as a redirect or a filter after assignment, before reading any result. [[ms-srm]]" },
        { q: "We tracked 12 metrics and two moved. Good news?", a: "With 12 independent metrics at 5% and no real effect, the chance of at least one false win is about 46%, less if they move together. Look at the primary metric; treat the others as ideas for the next test, or use 0.05 / 12 for each." },
        { q: "How would you tell novelty from a real effect?", a: "Plot the lift by days since each user first saw the change. If it falls toward zero, it was novelty; if it holds or grows, it is real, or even primacy. [[novelty]]" },
        { q: "Can we ever look early?", a: "Yes, if the rule was set before the test: a method built for repeated looks, with a stricter threshold at each look, or a rule to stop early only for harm. Miller shows how much stricter the threshold must be. [[miller]]" }
      ],
      terms: ["sample-ratio-mismatch", "multiple-testing", "chi-square-test"],
      see: "bi#t-stats",
      s: "miller psu-bonf novelty ms-srm pc-search pc-kikoff4 pc-chime aced-st2" },

    { id: "ab-strat", group: "ab", imp: "less", title: "Stratified randomization, uneven splits, ramps and several versions",
      why: "These come as follow-ups to a design question: ST-035 (is X better than Y), ST-039 (is a new ad model better), ST-040 (the best limit on group call size, several versions), ST-047 (a card offer with a new disclosure and a sign-up bonus, two changes at once) and ST-056 (results by region). Our count: 5 rows, at Meta, Capital One and Kikoff. Less important because they are the second or third question, not the first. [[aced-meta pc-meta-l5 blind-meta pc-cap-ab pc-kikoff]]",
      what: "Stratified randomization splits users into groups (strata) such as region or new against returning users, then randomizes inside each, so the arms are balanced on what matters most. An uneven split, a ramp and extra versions each change how many users you need.",
      more: [
        "**Stratified randomization.** Make a separate block for each combination of the variables you balance on, and randomize simply inside each block. It helps most in smaller tests, and gets hard with many variables. [[strat]]",
        { title: "Uneven splits: the total you need, against 50/50 (tested in python3)", head: ["Split", "Relative total", "Times a 50/50 test"], rows: [
          ["50/50", "(1 + 1)^2 / 1 = 4", "1"],
          ["80/20", "(4 + 1)^2 / 4 = 6.25", "1.56"],
          ["90/10", "(9 + 1)^2 / 9 = 11.1", "2.78"]
        ] },
        "The ratio comes from the two-sample formula with an allocation ratio: the smaller arm limits how precise the comparison is. [[psu-size]]",
        { title: "Ramps, several versions and two changes", items: [
          "**Ramp.** Start at 1% to 5% for a day or two to catch bugs and harm, then go to the planned split. Analyze the period at the final split, or each stage on its own: pooling stages with different splits can mix early and late users unevenly.",
          "**Several versions (A/B/n).** Each version needs its own sample, and each comparison with the control is one more test, so use 0.05 divided by the number of comparisons. [[psu-bonf]]",
          "**Two changes at once.** A 2 x 2 design (disclosure yes or no, bonus yes or no) gives four groups. It measures each change and whether they work better together."
        ] }
      ],
      breaks: [
        "**Thinking a 10% test arm saves users.** It costs more users in total for the same power.",
        "**Pooling ramp stages as one test.**",
        "**Testing four versions at 5% each and taking the best.** That is four chances of a false win.",
        "**Changing two things in one version.** You cannot tell which change did it."
      ],
      checks: [
        "Know the (AR + 1)^2 / AR rule and the 2.8 for 90/10.",
        "Say when to stratify: few users, or one variable that drives the outcome strongly.",
        "Sketch a 2 x 2 design on paper."
      ],
      q: "Leaders want to test a new card offer on only 10% of applicants, to limit the risk. What does that do to the test?",
      a: "It is a fair worry, and it has a cost. The comparison is only as precise as its smaller group, so with 10% in the new offer, the test needs about 2.8 times as many applicants in total to reach the same power as a 50/50 split. If we have the traffic, that is fine: it just takes longer. If we do not, I would offer a ramp instead: 5% for the first days to catch any problem, and then a larger share for the rest of the test, and I would analyze only the period at the final split. I would also stratify by something that drives approval, such as credit tier, so both groups get the same mix even though one is small. And if the offer changes two things, the disclosure and the bonus, I would ask whether we need to know which one worked, because then we need four groups.",
      short: "It is a fair worry, but a small arm costs more users, not fewer. The comparison is only as precise as its smaller group, so a 10% arm needs about 2.8 times as many applicants in total as a 50/50 split for the same power. If we lack the traffic, I would ramp instead: 5% for the first days, then a larger share, analyzing only the period at the final split.",
      points: ["**Smaller arm limits.** The comparison is only as precise as its smaller group.", "**More users.** For the same power, a 10% arm needs about 2.8 times the total applicants of a 50/50 split.", "**Ramp instead.** Start at 5% to catch problems, then a larger share; analyze only the final split.", "**Stratify.** Randomize within credit tiers, so both groups get the same mix.", "**Two changes.** If we must know whether the disclosure or the bonus worked, we need four groups."],
      basis: "know",
      next: [
        { q: "Why does a 10/90 split need more people?", a: "The variance of the difference depends on 1 / n1 + 1 / n2, which the small group dominates. For the same power, the total grows by (AR + 1)^2 / (4 AR), which is 2.78 for a 9 to 1 ratio (tested). [[psu-size]]" },
        { q: "How would you balance credit tiers?", a: "Randomize inside each tier separately, so each tier is split 90/10. Then compare within tiers and combine, weighting each tier by its size." },
        { q: "We want to test the disclosure and the bonus at once.", a: "Use a 2 x 2 design with four groups. It tells you the effect of each, and whether together they do more than the sum." }
      ],
      s: "strat psu-size psu-bonf aced-meta pc-meta-l5 blind-meta pc-cap-ab pc-kikoff" },

    { id: "ab-network", group: "ab", imp: "less", title: "When users affect each other: cluster and switchback tests",
      why: "Rows ST-041 (show content from people who are not friends, at Meta), ST-044 (better use of delivery drivers' time, at DoorDash), ST-052 (a test under network interference: clusters and the design effect), ST-078 (a delivery marketplace) and ST-106 (a skip-the-line pass). Our count: 5 rows. Less important for bank and government jobs, more for marketplaces and social apps. [[aced-st pc-network pc-meta-pa pc-cap-ab]]",
      what: "When one user's treatment changes another user's outcome (interference), a test that randomizes users is biased. Randomize clusters, such as cities or groups of friends, or time slots (a switchback test), and plan for fewer effective units.",
      more: [
        "**Why a user-level test fails.** If treated customers get faster drivers, those drivers are taken from control customers. The gap between the groups is then bigger than the effect a full launch would have.",
        "**Design effect.** A cluster test needs the user-level sample times DE = 1 + (m - 1) x ICC, where m is the number of users per cluster and the ICC (intracluster correlation) is the share of the variance that lies between clusters. [[de-icc]]",
        { head: ["Users per cluster", "ICC", "Design effect"], rows: [
          ["50", "0.02", "1.98, about twice the users"],
          ["400", "0.05", "about 21 times (tested)"]
        ] },
        "**Switchback test.** One unit, such as a city, switches between treatment and control at random over time. It is used from ride-hailing to online marketplaces. The main risk is carryover: one period's treatment still affects the next. [[switchback]]",
        { title: "Estimate the ICC from past data, before the test (tested in python3)", items: [
          "Take a past period of the metric for users in a few clusters, and split its variance into the part between clusters and the part within them, with a one-way ANOVA by cluster.",
          "Example: four past cities, five users each, weekly orders. City averages 4, 5, 3 and 5. The mean square between cities is 4.58, and within cities 2.5.",
          "The between-city part is (4.58 - 2.5) / 5 = 0.42, so ICC = 0.42 / (0.42 + 2.5), about 0.14. The ICC is the share of the variance that lies between clusters. [[de-icc]]",
          "Use many more clusters than four in practice: an ICC from a handful of clusters is itself very uncertain."
        ] },
        "**Contamination check.** During the test, measure how many control users dealt with treated ones, such as orders served by a driver from a treated area. If that share is large, the clusters were too small."
      ],
      breaks: [
        "**Randomizing riders when drivers are shared.**",
        "**Counting users as the sample in a cluster test.** The number of clusters sets the precision.",
        "**Switching too often.** Carryover blurs the periods.",
        "**Too few clusters.** With 6 cities, one odd city can decide the result."
      ],
      checks: [
        "Say in one sentence why interference biases a user-level test.",
        "Compute one design effect by hand.",
        "Know what carryover means, and one way to reduce it: drop a short buffer after each switch."
      ],
      q: "You want to test a new way of assigning delivery orders to drivers. Why not just randomize customers, and what would you do instead?",
      a: "Customers share the same drivers. If the new method gives treated customers faster drivers, those drivers are taken from control customers, so control looks worse than it would without the test. The difference we measure is then bigger than what a full launch would bring. So I would randomize something that keeps the two versions apart. One option is cities: half the cities get the new method. But with few cities, one unusual city can decide the result. The other option is a switchback test: each city switches between the old and new method in random time slots, say every two hours, for two weeks. Every city then serves as its own control, so I need far fewer cities. The risk is carryover, orders from one slot still being delivered in the next, so I would drop a short buffer after each switch. The main metric would be delivery time, with driver earnings as a guardrail.",
      short: "Customers share drivers: if treated customers get faster drivers, those drivers are taken from control customers, so the gap looks bigger than a full launch would bring. I would randomize cities, or run a switchback test, where each city switches methods in random time slots and serves as its own control, so I need far fewer cities. I would drop a short buffer after each switch, because orders carry over.",
      points: ["**Shared drivers.** Treated customers take drivers from control, so control looks worse than it would.", "**Biased gap.** The measured difference is bigger than a full launch would bring.", "**Clusters.** Randomize cities, but with few cities one unusual city can decide the result.", "**Switchback.** Each city switches methods in random time slots and serves as its own control.", "**Carryover and metrics.** Drop a short buffer after each switch; delivery time as the main metric, driver earnings as a guardrail."],
      basis: "know",
      next: [
        { q: "How much bigger must a cluster test be?", a: "Multiply the user-level sample by 1 + (m - 1) x ICC. With 50 users per cluster and an ICC of 0.02, that is 1.98, about twice the users. [[de-icc]]" },
        { q: "How long should each switchback slot be?", a: "Longer than the effect lasts, so one slot does not spill into the next, and short enough to get many slots. A delivery that takes 40 minutes suggests slots of an hour or more." },
        { q: "A feed shows content from people who are not friends. Where is the interference?", a: "Friends see each other's posts and reactions. Randomize clusters of connected users, or compare a user-level test with a cluster-level one to see how big the spillover is." },
        { q: "How do you get the ICC before the test?", a: "From past data: a one-way ANOVA of the metric by cluster gives the variance between clusters and within them, and the ICC is the between part over the total. Then check during the test how many control users dealt with treated ones. [[de-icc]]" }
      ],
      s: "de-icc switchback aced-st pc-network pc-meta-pa pc-cap-ab" },

    { id: "ab-readout", group: "ab", imp: "more", title: "Reading a flat, mixed or conflicting result",
      why: "Rows ST-003 (p = 0.10 at a 0.05 level: do you launch), ST-051 (decide on launch), ST-056 (an email test up overall but down in one region, at Kikoff), ST-057 and ST-058 (which metrics decide, and launch to all, one segment or no one, at Chime) and ST-073 (compute the launch metrics in SQL from messy data, at Chime). Our count: 6 rows. [[pc-nda pc-search pc-kikoff pc-chime]]",
      what: "Read a result in order: the split and the data first, then the primary metric with its confidence interval, then the guardrails, then the segments you planned, and end with a decision.",
      more: [
        { title: "Up overall, down in one region (tested in python3)", head: ["Region", "Users", "Change", "95% interval"], rows: [
          ["North", "8,000", "+2.0 points", "clearly above zero"],
          ["South", "2,000 (1,000 per group)", "-1.0 point (10.0% to 9.0%)", "-3.6 to +1.6 points"],
          ["Overall", "10,000", "+1.4 points", ""]
        ] },
        "South's interval includes zero, so its drop may be noise. If you had planned the region split, say so; if you found it after the test, treat it as a new question to test.",
        "**A flat result.** \"Not significant\" does not mean \"no effect\". Report the interval, such as -0.3 to +0.9 points, and ask whether a gain as big as +0.9 would matter. If it would, the test was too small to decide.",
        { title: "Launch metrics in SQL from messy logs (tested in SQLite, DuckDB and PostgreSQL)", code: "with first_assign as (            -- one row per user: the first assignment\n  select user_id, min(assigned_at) as assigned_at,\n         count(distinct variant) as n_variants, min(variant) as variant\n  from assignments group by user_id\n),\nclean as (                        -- drop users who saw both versions\n  select user_id, variant, assigned_at from first_assign where n_variants = 1\n),\nper_user as (                     -- only orders after assignment\n  select c.user_id, c.variant, count(o.user_id) as orders_after,\n         coalesce(sum(o.amount), 0) as spend_after\n  from clean c\n  left join orders o on o.user_id = c.user_id and o.ordered_at >= c.assigned_at\n  group by c.user_id, c.variant\n)\nselect variant, count(*) as users,\n       sum(case when orders_after > 0 then 1 else 0 end) as buyers,\n       round(1.0 * sum(case when orders_after > 0 then 1 else 0 end) / count(*), 3) as conversion,\n       round(avg(spend_after), 2) as spend_per_user\nfrom per_user group by variant order by variant;", note: "On 8 made-up users, one of whom saw both versions and two of whom ordered before assignment, it returns control 3 users at 0.333 and treatment 4 users at 0.75. The left join keeps users with no orders, so they count as zeros. The case when form works in every dialect; PostgreSQL cannot sum a true or false value. Dropping users who saw both versions is safe only if they are few and about equal in both groups; otherwise keep each one in the first group they were assigned." }
      ],
      breaks: [
        "**Reading a segment found after the test as a result.** It is a hypothesis for the next test.",
        "**\"Not significant, so it does nothing.\"** Give the interval.",
        "**Counting orders from before assignment.**",
        "**Inner join to orders.** Users who bought nothing vanish, and the rate goes up."
      ],
      checks: [
        "Say the reading order from memory: split, primary metric, guardrails, planned segments, decision.",
        "Compute one interval for a difference of two rates by hand.",
        "Run the SQL above on your own small tables."
      ],
      q: "Your email test lifted conversions overall, but one of the two regions went down. What do you tell the team?",
      a: "First I would make sure the data is right: the split is as planned in both regions, and conversions are counted only after each person got the email. Then I would look at the size of each region. If the region that went down is small, its result is much noisier. Say it had 1,000 people per group and fell from 10% to 9%: the 95% interval for that change runs from about minus 3.6 to plus 1.6 points, so it may be noise. I would also ask whether we planned to compare regions before the test. If we did, and the drop is clear, I would look for a reason, such as a different offer or a holiday there. If we did not, I would report the overall result as the finding and treat the region as a question for the next test. My recommendation would be to send the email everywhere and watch that region.",
      short: "Send it everywhere and watch that region. First I check the split in both regions, and that conversions count only after the email. A small region is noisy: with 1,000 per group, a fall from 10% to 9% has a 95% interval of about minus 3.6 to plus 1.6 points. Unless we planned to compare regions, I report the overall result and treat the region as a question for the next test.",
      points: ["**Data first.** Check the split in both regions, and count conversions only after the email.", "**Small region is noisy.** 1,000 per group, 10% to 9%: the interval runs about minus 3.6 to plus 1.6 points.", "**Planned or not.** A region split not planned before the test is a question for the next test.", "**If planned and clear.** Look for a reason, such as a different offer or a holiday there.", "**Recommend.** Send the email everywhere, and watch that region."],
      basis: "know",
      next: [
        { q: "p is 0.10 and our level was 0.05. Do we launch?", a: "By our own rule it is not a win, and I would not extend the test to chase it. I would show the interval: if the change is cheap and the interval is mostly positive, it can ship as a product decision, said plainly, not as a test result. [[asa-p]]" },
        { q: "The primary metric rose but a guardrail fell.", a: "If the guardrail was set as a line we would not cross, the answer is no. Otherwise put both in the same unit, such as dollars a month, and decide whether the gain is worth the harm." },
        { q: "Launch to everyone, to one segment, or to no one?", a: "Launch where the result and the cost per acquisition both clear the bar we set. A segment that looks good only after the fact needs its own test first." },
        { q: "How would you compute the launch metrics from messy logs?", a: "One row per user: the first assignment, users who saw both versions removed, and only outcomes after assignment, with a left join so non-buyers count as zero. The query is above." }
      ],
      terms: ["confidence-interval", "simpsons-paradox"],
      s: "asa-p pc-nda pc-search pc-kikoff pc-chime" },

    { id: "ab-did", group: "ab", imp: "less", title: "Difference in differences, when you cannot run a test",
      why: "Rows ST-059 (recommend content with no experiment, at Meta), ST-060 (review a difference in differences notebook for a pay incentive, at Headway), ST-061 (a billboard campaign, at Pinterest), ST-062 (decide from past data, at OpenAI) and ST-054 (a soft launch muddied by marketing, at Chime). Our count: 5 rows. Less important for most analyst jobs, more for data scientists. [[pc-headway pc-meta-l5 aced-st pc-chime]]",
      what: "Difference in differences estimates an effect without a random test: the change in the treated group minus the change in a comparison group over the same time. It holds only if the two groups would have moved in parallel without the change.",
      more: [
        { title: "A driver bonus in one city (worked out)", head: ["Group", "Weekly hours before", "After", "Change"], rows: [
          ["City with the bonus", "20", "26", "+6"],
          ["Comparison city", "18", "20", "+2"],
          ["Difference in differences", "", "", "+4 hours"]
        ] },
        "500 drivers x 4 hours x $24 of margin an hour is $48,000 a week. The bonus costs 500 x $50 = $25,000, so it pays by about $23,000 a week, if the trends were parallel.",
        "**Parallel trends.** The difference between the groups must stay constant over time without the change. It is the hardest assumption to meet, and no statistical test can prove it: look at many periods before the change. Use robust standard errors, because weeks in a row are correlated. [[did-cu]]",
        "**As a regression:** hours = b0 + b1 x treated + b2 x after + b3 x (treated x after). b3 is the difference in differences."
      ],
      breaks: [
        "**Comparing only before and after in the treated city.** Everything else that changed is mixed in.",
        "**Picking the comparison group after seeing the results.**",
        "**One week before and one week after.** You cannot see the trends.",
        "**Ignoring something else that changed in one city only.**"
      ],
      checks: [
        "Work the 2 x 2 table by hand.",
        "Say the parallel trends assumption in one sentence, and how you would check it.",
        "Know which regression term is the effect."
      ],
      q: "We gave drivers in one city a weekly bonus and want to know whether it raised their hours. There was no test. How would you measure it?",
      a: "I would use difference in differences. I need a comparison city without the bonus that looked like this one before it started: similar size, and hours that moved the same way week by week. Then the effect is the change in the bonus city minus the change in the comparison city over the same weeks. For example, if hours went from 20 to 26 in the bonus city and from 18 to 20 in the comparison city, the bonus added about four hours a week per driver. The idea is that the comparison city shows what would have happened anyway, such as the season. That only holds if the two cities moved in parallel before, so I would plot several months of weekly hours for both and check that the lines run side by side. I would also ask whether anything else changed in either city at the same time, such as a marketing campaign.",
      short: "I would use difference in differences: the change in the bonus city minus the change in a comparison city without the bonus, whose hours moved the same way before. If hours went from 20 to 26 in the bonus city and 18 to 20 in the other, the bonus added about four hours a week per driver. It holds only if the trends were parallel, so I plot several months of weekly hours first.",
      points: ["**Method.** Difference in differences: the change in the bonus city minus the change in a comparison city.", "**Comparison city.** Similar size, no bonus, and hours that moved the same way week by week before.", "**Example.** 20 to 26 against 18 to 20 is about four more hours a week per driver.", "**Parallel trends.** Plot several months of weekly hours for both, and check the lines run side by side.", "**Other changes.** Ask whether anything else, such as a marketing campaign, changed in either city."],
      basis: "know",
      next: [
        { q: "How do you check parallel trends?", a: "Plot many weeks before the start for both groups. The gap should stay about the same; there is no formal test that proves it. [[did-cu]]" },
        { q: "Something else changed in the bonus city at the same time.", a: "Then difference in differences mixes the two. Look for a comparison that had the other change too, or a group inside the city that the bonus did not reach." },
        { q: "Review this notebook. What would you look for?", a: "How the comparison group was chosen, and when; the trends before the start; whether the effect is the interaction term; and standard errors that allow for weeks being correlated." },
        { q: "We have only past data and no comparison group.", a: "Compare with a forecast from the weeks before, and say clearly that the season or other changes could explain the gap. It is weaker evidence, so use it for small decisions or to choose what to test." }
      ],
      terms: ["comparison-group", "confounder"],
      s: "did-cu pc-headway pc-meta-l5 aced-st pc-chime" },

    { id: "ab-defend", group: "ab", imp: "less", title: "Defend a test you ran",
      why: "Rows ST-034 (tell us about an A/B test you designed, at Home Depot) and ST-053 (defend one of your own experiments: which test, and why, at Kikoff). Our count: 2 rows, but any data scientist loop can ask it after the design question. Less important by count; prepare it if your work had any test or before-and-after comparison. [[aced-hd pc-kikoff4]]",
      what: "Tell one test you ran as a short story with the statistics inside: the goal, the metric, the unit, the size, the test you used and why, the result with its range, and what was decided.",
      more: [
        { title: "Which test to name", head: ["Your outcome per user", "Test", "Why it fits"], rows: [
          ["Yes or no, such as converted", "Two-proportion z-test, or chi-square on the 2 x 2 table", "On a 2 x 2 table the chi-square statistic, without the continuity correction, is the square of the z statistic, so they agree [[psu-chisq]]"],
          ["An amount, such as spend", "Two-sample t-test", "With large samples the mean is close to normal even for skewed data [[psu-twoprop]]"],
          ["Three or more versions", "ANOVA, then Tukey or Bonferroni comparisons", "One test first, then the pairs [[psu-anova]]"]
        ] },
        "If your work had no A/B test, use a before-and-after comparison you did, such as a model or pipeline change, and say plainly what it could not rule out."
      ],
      breaks: [
        "**Naming a test with no reason.**",
        "**Leaving out the result's range.**",
        "**A story with no decision at the end.**",
        "**Claiming a test you did not run.** Use an honest before-and-after story instead."
      ],
      checks: [
        "Fill in the frame below with your own story, and time it: about 90 seconds.",
        "Know one weakness of your test and what you would change.",
        "Have the numbers ready: users per group, the result, the interval."
      ],
      q: "Tell me about an A/B test you designed. Which statistical test did you use, and why?",
      a: "At [the team], we wanted to know whether [the change] would raise [the outcome], because [why it mattered]. I chose [the primary metric] and watched [one guardrail]. We randomized [the unit, such as users at sign-up], and I sized the test for [the smallest effect worth finding], which needed about [number] users per group, so we ran [length]. The outcome was [yes or no per user, or an amount], so I used [a two-proportion z-test, or a t-test], because [the reason: a rate per user, or a mean with a large sample]. Before reading it, I checked that the split matched the plan. The result was [the change], with a 95% interval of [range]. We decided to [decision]. Looking back, I would [one change], because [reason].",
      short: "At [the team], we tested whether [the change] would raise [the outcome], randomizing [the unit] and sizing for [the smallest effect worth finding]. The outcome was [a yes or no per user], so I used [a two-proportion z-test]; for an amount, such as spend, I would use a t-test. I checked the split before reading it. The result was [the change], with a 95% interval of [range], and we decided to [decision].",
      points: ["**A story with numbers.** The goal, metric, unit, size, test and why, result with its range, and decision.", "**Name the test.** Yes or no per user: a two-proportion z-test. An amount: a two-sample t-test.", "**Give the reason.** A rate per user, or a mean with a large sample.", "**Split check.** Say you checked that the split matched the plan before reading the result.", "**Look back.** End with the decision, and one thing you would change, with the reason."],
      basis: "frame",
      next: [
        { q: "Why a z-test and not a chi-square test?", a: "For a yes or no outcome in two groups they give the same answer: the chi-square statistic is the square of z. Some software, such as SciPy by default, adds a continuity correction to a 2 x 2 table, which makes the p-value a little larger (tested). [[psu-chisq]]" },
        { q: "Spend is skewed. Was a t-test safe?", a: "With thousands of users per group, the average is close to normal even when spend is skewed, so yes. I would also check the median or trim extreme values to see that one big buyer did not drive the result." },
        { q: "What would you do differently?", a: "Name one real weakness: a test that was too small, a metric chosen late, or a split you did not check. Then say what you do now instead." }
      ],
      terms: ["two-sample-t-test", "chi-square-test"],
      s: "psu-chisq psu-twoprop psu-anova aced-hd pc-kikoff4" }
  ]);
})();
