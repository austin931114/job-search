// Statistics, tests, metrics and cases, part 6: product metrics and product cases, and the rounds that ask these.
(function () {
  var G = window.INTERVIEW.analytics;

  G.topics = (G.topics || []).concat([
    { id: "pr-success", group: "product", imp: "more", title: "Defining success for a feature, with a target",
      why: "Defining metrics is 10 rows by our count (ST-063 to ST-072): Meta (email engagement, metrics for a product problem, the success of Groups, data for group video calls), Affirm (five metrics for a new in-app feature, and one metric for the company), Google (retention), OpenAI (metrics after a feature changes behavior), Kikoff (a credit dispute feature, whose credit score and revenue only move months later, ST-071) and Chime (an early engagement metric). [[aced-meta gd-meta gd-affirm aced-google pc-kikoff4 pc-chime]]",
      what: "Success is a change in what a named user does, tied to a business goal. Give one primary metric with a target and a time frame, a few supporting metrics, and one or two guardrails (harm you will not accept).",
      more: [
        { title: "A feature that helps users dispute errors on their credit report (made-up numbers)", head: ["Part", "Example"], rows: [
          ["User and goal", "Users with an error on their report get it fixed faster"],
          ["Primary metric", "Share of users with a flagged error who send a dispute within 14 days"],
          ["Target", "From 12% to 16% within a quarter, set from a similar past launch that moved 4 points"],
          ["Supporting", "Share of disputes decided in the user's favor, and days to a decision"],
          ["Guardrails", "Disputes rejected as invalid, and support contacts per user"]
        ] },
        "**Write each metric so two people get the same number:** the numerator, the denominator, who counts, and the time window. \"Share of users with a flagged error\" is the denominator here, not all users.",
        { title: "Five metrics for any new in-app feature", items: [
          "**Reach:** share of eligible users who see it.",
          "**Adoption:** share of those who try it.",
          "**Repeat use:** share still using it in week 4.",
          "**Effect on the goal:** the primary metric above.",
          "**Guardrail:** what must not get worse, such as complaints or time to finish a task."
        ] },
        { title: "When the outcome arrives months later", items: [
          "**The chain is slow.** A dispute goes out, the company that supplied the information generally must investigate within 30 days of receiving it, and only then is the report fixed and the score recomputed. [[cfpb-dispute]] Metrics such as a credit score or revenue per user move a month or more after the user files.",
          "**Measure early what moves first:** disputes filed, disputes accepted and fixed within 45 days, and users who come back to check the result. Then read the score change at 90 days, and revenue and retention after a quarter.",
          "**Run the test long enough for the slow metric.** Enroll users for two to four weeks, then follow each group to day 90. Decide early on the leading indicator only if, in past data, users whose errors were fixed did see their scores rise. The same method for credit losses, with worked numbers, is in A credit card portfolio case."
        ] }
      ],
      breaks: [
        "**Listing metrics before saying the goal.**",
        "**A target with no time frame or no baseline.**",
        "**Counting all users in the denominator.** Only users the feature is for can move.",
        "**Usage as success.** A feature can be used a lot and still not help."
      ],
      checks: [
        "Practice the frame on three features: goal, primary metric with target, supporting, guardrails.",
        "Say where a target comes from: the baseline, a similar launch, and what the business needs.",
        "Write one metric with its numerator, denominator and window."
      ],
      q: "We launched a feature that helps users dispute errors on their credit report. How would you measure whether it works?",
      a: "I would start with who it is for and what should change. It is for users with an error on their report, and the goal is that those errors get fixed. So my primary metric is the share of users with a flagged error who send a dispute within 14 days, and I would only count users the feature applies to. Today, say 12% do. A similar past launch moved a comparable rate by about 4 points, so I would set a target of 16% within the quarter and check it after four weeks. Sending a dispute is not the end goal, though, so I would also track the share of disputes decided in the user's favor and how long that takes. As guardrails I would watch disputes rejected as invalid, because a too-easy button can produce weak disputes, and support contacts. If disputes rise but the share decided in favor falls, the feature is creating noise, not value.",
      short: "The goal is that errors on users' credit reports get fixed. My primary metric is the share of users with a flagged error who send a dispute within 14 days, counting only those users: say 12% today, with a target of 16% this quarter, set from a similar launch. I would also track the share decided in the user's favor and how long that takes. Guardrails are disputes rejected as invalid, and support contacts.",
      points: ["**User and goal.** Users with an error on their report; success is the error getting fixed.", "**Primary metric.** The share of users with a flagged error who dispute within 14 days, counting only them.", "**Target.** From 12% to 16% within the quarter, based on a similar past launch.", "**Supporting.** The share of disputes decided in the user's favor, and how long that takes.", "**Guardrails.** Disputes rejected as invalid, and support contacts."],
      basis: "know",
      next: [
        { q: "Why 16% and not 20%?", a: "The target comes from the baseline and what similar launches did. I would revise it after four weeks of data, and say plainly that it is a planning number, not a promise." },
        { q: "Disputes are up, but the share decided in the user's favor is flat.", a: "Users file more, but not better disputes. Look at the rejected ones: if many are not real errors, the feature needs a better check before the user files." },
        { q: "What one metric shows the whole company is succeeding?", a: "The number of customers who got the core value this month, such as members who made an on-time payment. Then say what it misses; North star metrics and guardrails covers how to choose it." },
        { q: "Name five metrics for a new feature, quickly.", a: "Reach, adoption, repeat use in week 4, its effect on the goal it serves, and one guardrail." }
      ],
      terms: ["metric-definition", "ratio-metric", "guardrail-metric", "leading-indicator"],
      s: "cfpb-dispute aced-meta gd-meta gd-affirm aced-google pc-kikoff4 pc-chime" },

    { id: "pr-drop", group: "product", imp: "more", title: "Diagnosing a metric drop: the follow-ups",
      why: "Diagnosing a drop is 5 rows by our count (ST-074 to ST-078): calls per user fell and you must argue it may be fine (Meta), successful orders fell in one city and browse-to-order conversion fell week over week (DoorDash), a funnel scorecard with more than 15 entry points and very uneven traffic (Intuit), and a delivery marketplace (Meta). The first answer is in Business cases: why did this number move? in the BI guide; the follow-ups here are the ones it does not cover. [[blind-meta pc-pa aced-st pc-meta-pa]]",
      what: "First check that the drop is real, then split the metric into parts (funnel steps, platform, region, new and returning users) until one part explains most of it, then test the cause that part points to.",
      more: [
        { title: "Browse-to-order conversion, split by step (worked out)", head: ["Step", "Last week", "This week"], rows: [
          ["Sessions that view a menu", "60%", "60%"],
          ["Add to cart, of menu views", "30%", "30%"],
          ["Order, of carts", "70%", "56%"],
          ["Browse to order", "12.6%", "10.1%"]
        ] },
        "All of the drop is at the last step, so look at checkout: payment errors, a new fee, an app release, one payment method.",
        "**Many entry points with uneven traffic.** For each entry point, multiply its change in rate by its share of traffic. That product is its contribution to the total change, so a big swing in a tiny entry point matters little. Sort by contribution and explain the top few. This holds while the traffic shares stay about the same; if the shares moved too, the rest of the change is a mix shift.",
        "**A drop that may be fine.** Calls per user fell after messaging got better: if messages rose and people still reach the people they wanted, fewer calls may mean the need is met faster. Check a metric of the goal, not the activity."
      ],
      breaks: [
        "**Guessing causes before splitting the number.**",
        "**Splitting by everything at once.** Start with the funnel, then the split the funnel points to.",
        "**Ranking entry points by their change in rate alone.** Weight by traffic.",
        "**Treating every drop as bad.** Ask what the metric is for."
      ],
      checks: [
        "Write a three-step funnel for a product you use, and do the multiplication.",
        "Have a list of \"is it real?\" checks: logging, a holiday, a release, a change in a definition.",
        "Practice the contribution rule on a table of five segments."
      ],
      q: "Browse-to-order conversion at a food delivery app fell from 12.6% to 10.1% week over week. How would you find out why?",
      a: "First I would check that the drop is real: that tracking did not change with an app release, that it is not a holiday week, and that the definition of a session is the same. Then I would split conversion into the steps of the funnel: sessions that view a menu, menu views that add to cart, and carts that turn into orders. Multiplying the three gives the 12.6% and the 10.1%, so I can see which step moved. Say the first two are flat and orders per cart fell from 70% to 56%. Then the problem is at checkout, and I would split that step by platform, app version and payment method, and line it up with anything that changed that week: a release, a new fee, a payment provider issue. If it is one app version, I would ask the team to roll back or fix it, and estimate the lost orders so they know how urgent it is.",
      short: "First I check the drop is real: tracking, a holiday, and the session definition. Then I split it into funnel steps, menu views, adds to cart and orders per cart, which multiply to the 12.6% and 10.1%. If only orders per cart fell, from 70% to 56%, the problem is checkout, so I split that by platform, app version and payment method and match it to that week's changes.",
      points: ["**Check it is real.** Tracking after a release, a holiday week, and the session definition.", "**Split the funnel.** Menu views, adds to cart and orders per cart multiply to the total.", "**Find the step.** If orders per cart fell from 70% to 56%, look at checkout.", "**Split that step.** By platform, app version and payment method, against what changed that week.", "**Act.** If it is one app version, roll back or fix it, and estimate the lost orders."],
      basis: "know",
      next: [
        { q: "The drop is all at checkout, on one app version. Next?", a: "Look at errors on that version's payment screen and at what changed in the release. Roll back if you can, and count the orders lost per day to set the urgency." },
        { q: "Calls per user fell. Argue that this may be fine.", a: "If a new messaging feature solves the same need faster, calls fall while people still reach each other. Check messages, replies and whether active users stayed the same." },
        { q: "There are 15 entry points with very uneven traffic.", a: "Multiply each entry point's change in rate by its share of traffic, and sort. The top two or three usually explain most of the change." },
        { q: "Successful orders fell in one city only.", a: "Look for local causes: fewer couriers, weather, a big restaurant leaving, a local outage. Compare with nearby cities in the same week to rule out a company-wide cause." }
      ],
      terms: ["funnel-conversion", "metric-tree", "mix-shift"],
      see: "bi#t-case",
      s: "blind-meta pc-pa aced-st pc-meta-pa" },

    { id: "pr-north", group: "product", imp: "less", title: "North star metrics and guardrails",
      why: "Rows ST-036 (propose North Star, guardrail and secondary metrics, then design a test, at Meta), ST-069 (the one metric that best shows the company is succeeding, at Affirm) and ST-067 and ST-074 (Meta product cases that need it). Our count: 4 rows. Less important as a topic of its own; it is the start of many product cases. [[gd-meta2 gd-affirm blind-meta]]",
      what: "A north star metric is the one number that best shows users getting the product's core value, in a way that leads to revenue. Guardrails are metrics that must not get worse while you push it up.",
      more: [
        { title: "What makes a good north star", items: [
          "It counts users getting value, not just activity.",
          "It moves within weeks, so teams can learn from it.",
          "Teams can change it with their work.",
          "Users who reach it stay longer or pay more, which you can check in past data."
        ] },
        { title: "A messaging app", head: ["Kind", "Metric"], rows: [
          ["North star", "Users who had a two-way conversation in the last 7 days"],
          ["Secondary", "Messages per active user, share of chats with 3 or more people"],
          ["Guardrails", "Spam reports, crashes, notifications turned off"]
        ] },
        "**Why guardrails.** Any single number can be pushed the wrong way. More notifications raise opens for a while, then people turn them off or leave."
      ],
      breaks: [
        "**Daily active users as the answer to everything.** Opening the app is not getting value.",
        "**A north star nobody can move in a quarter.**",
        "**No guardrail.**",
        "**Revenue as the north star.** It lags, and it can rise while users get less value."
      ],
      checks: [
        "Propose a north star and two guardrails for three apps you use.",
        "Say how you would check that the north star predicts retention.",
        "Know the difference between a north star, a secondary metric and a guardrail."
      ],
      q: "Propose a north star metric for a messaging app, with guardrails.",
      a: "The value of a messaging app is talking to people you care about, so I would count that, not app opens. My north star would be the number of users who had a two-way conversation in the last seven days, meaning they sent a message and got a reply. It moves within weeks, product teams can change it, and I would expect users who reach it to stay longer, which I would check in past data. Under it I would track secondary metrics that explain it, such as messages per active user and the share of chats with three or more people. Then the guardrails, which must not get worse while we push the north star: spam reports, crash rates, and the share of users who turn notifications off. Those catch the cheap ways to raise conversations, such as sending more prompts, that hurt the product over time.",
      short: "The value of a messaging app is talking to people, so my north star is users who had a two-way conversation in the last seven days: they sent a message and got a reply. It moves within weeks, and I would check in past data that users who reach it stay longer. Guardrails are spam reports, crash rates, and users turning notifications off, which catch cheap wins such as more prompts.",
      points: ["**Value, not opens.** Count people talking to each other, not app opens.", "**North star.** Users who had a two-way conversation in the last 7 days: a message sent and a reply.", "**Why it works.** It moves within weeks, teams can change it, and users who reach it should stay longer.", "**Secondary.** Messages per active user, and the share of chats with 3 or more people.", "**Guardrails.** Spam reports, crash rates and notifications turned off catch cheap wins, such as more prompts."],
      basis: "know",
      next: [
        { q: "Why not daily active users?", a: "A user who opens the app and talks to nobody counts the same as one who had ten conversations. Daily users is a fine secondary metric, but it does not measure value." },
        { q: "How do you know the north star leads to retention?", a: "Compare cohorts in past data: users who reached it in their first month against similar users who did not, at month 3. Then confirm with a test that moves it." },
        { q: "The north star rose and a guardrail fell.", a: "If the guardrail was a line we agreed not to cross, do not ship. Otherwise put both in the same unit and decide whether the gain is worth the harm." }
      ],
      terms: ["oec", "guardrail-metric", "metric-tree"],
      s: "gd-meta2 gd-affirm blind-meta" },

    { id: "pr-case", group: "product", imp: "more", title: "A product case: scope, size, target and a recommendation",
      why: "Product cases are 10 rows by our count (ST-080 to ST-089): Meta product analyst cases (Instagram, group video calls, reactions, growth), Robinhood (fractional shares), Kikoff (a banner that invites a dispute), a feature only subscribers can use, and TikTok (choosing between leaders' strategies). The follow-ups ask you to say first whether you judge a feature, a screen or the whole app (ST-080), and to pick the goal yourself (ST-088). [[aced-meta pc-meta-pa pc-kikoff4 pc-nda pc-da aced-st]]",
      what: "A product case asks whether to build, launch or grow something. Clarify the goal and the user, size the opportunity, pick a metric with a target, say how you will learn whether it works, and recommend.",
      more: [
        { head: ["Step", "Say something like", "Minutes in a 30-minute case"], rows: [
          ["Clarify", "\"Is the goal new users, or more trading from current ones?\"", "2"],
          ["User and need", "\"Who is stuck today, and what do they do instead?\"", "4"],
          ["Size", "\"How many users could this reach, and what would one of them be worth?\"", "6"],
          ["Metric and target", "\"Share of small accounts that buy a share in 30 days, from x to y\"", "6"],
          ["How to learn", "\"A test on a random half of new users\"", "6"],
          ["Risks and decision", "\"Launch to new users first, because...\"", "6"]
        ] },
        "The minutes are a suggestion. Ask how long the case is.",
        { title: "At Clarify, say the level first", head: ["Level", "Example", "A main metric that fits"], rows: [
          ["One feature", "Stories in a photo app", "Stories viewed per daily user"],
          ["One screen", "The search screen", "Share of visits to the screen that end in a tap on a result"],
          ["The whole app", "The photo app itself", "Weekly active users who post or send a message"]
        ] },
        "\"Are we judging the feature, this screen or the whole app?\" Each level needs a different main metric, and a target only makes sense at one level. If they leave it to you, pick one, say why, and keep the other levels as guardrails.",
        "**Signs of an unmet need in data.** For group video calls: how often a one-to-one call is followed within minutes by another call to a third person, or by a group chat. A workaround people already use shows the need."
      ],
      breaks: [
        "**Jumping to metrics before the goal.**",
        "**No size.** Without one, every idea looks equally good.",
        "**Ending with \"it depends\".** Recommend, then say what would change your mind.",
        "**A target with no baseline.**"
      ],
      checks: [
        "Do the six steps on three apps you use, out loud, in 20 minutes each.",
        "Have one sizing line ready: users who could use it, times the share who will, times the value of each.",
        "End each practice case with one sentence: the decision and the main risk."
      ],
      q: "Should our trading app let users buy part of a share, for example $10 of a $500 stock?",
      a: "Let me first ask what the goal is: bringing in new users with little money, or getting current users to trade more. I will assume new and small accounts. Today a user with $100 cannot buy a $500 stock, so they buy something else or nothing. To size it, I would look at users with balances under $500 who view expensive stocks but do not buy. Say that is 20% of 2 million active users, 400,000 people. If a quarter of them made a first purchase within a month, that is 100,000 newly active users. My primary metric would be the share of small accounts that make a purchase within 30 days, with guardrails on support contacts and on trades that users cancel. I would test it on a random half of new users for a month. My recommendation is to build it, because the need is visible in the data, and launch it to new users first.",
      short: "I would build it, assuming the goal is new and small accounts. Say 20% of 2 million active users have balances under $500 and view expensive stocks without buying: 400,000. If a quarter buy within a month, that is 100,000 newly active users. I would measure the share of small accounts that buy within 30 days, test it on a random half of new users, and launch to new users first.",
      points: ["**Clarify the goal.** New users with little money, or more trading from current users; here, new and small accounts.", "**Size it.** 20% of 2 million active users is 400,000; a quarter buying gives 100,000.", "**Metric.** The share of small accounts that buy within 30 days, with guardrails on support contacts and trades users cancel.", "**Learn.** Test it on a random half of new users for a month.", "**Recommend.** Build it, because the need shows in the data, and launch to new users first."],
      basis: "know",
      next: [
        { q: "How big is the opportunity, roughly?", a: "Users who could use it, times the share who will, times the value of each. Here 400,000 small accounts x 25% gives 100,000 new buyers; the value per buyer comes from what similar users are worth after a year." },
        { q: "Two leaders disagree: one wants more notifications, the other a better first week. How do you choose?", a: "Estimate each from past data: how many users it reaches, how much it moved similar metrics before, and the cost. Run a small test of each if you can, and pick the higher expected gain per week of work, with guardrails on both." },
        { q: "A feature only subscribers can use. What is its goal? You choose.", a: "Look at where people who do not subscribe meet it. If they see it locked, its job is to make them subscribe, and the metric is conversion to paid among those who saw it; if only subscribers ever see it, its job is to keep them, and the metric is subscriber churn. Revenue comes from both, so it is the result, not the goal of one feature." },
        { q: "What would make you say no?", a: "If small accounts who buy fractions leave as fast as those who do not, the feature brings activity, not value. That is what the month after the test would show." }
      ],
      terms: ["sizing-estimate", "funnel-conversion"],
      s: "aced-meta pc-meta-pa pc-kikoff4 pc-nda pc-da aced-st" },

    { id: "pr-notest", group: "product", imp: "less", title: "Recommending without a test",
      why: "Rows ST-059 (recommend content when no experiment can be run, at Meta), ST-062 (decide with imperfect or past data when you cannot run many experiments, at OpenAI) and ST-089 (choose between strategies). Our count: 3 rows. Less important by count; it is the natural follow-up when you answer \"I would run a test\". In ST-059 the task is to build the recommendations themselves, not to measure a launch. [[pc-meta-l5 aced-st pc-da]]",
      what: "When you cannot test, use the best comparison you have, say how strong the evidence is, and make the decision easy to undo: a staged rollout, a holdout, or a natural experiment.",
      more: [
        { title: "From the strongest evidence to the weakest", head: ["Method", "What it rules out", "What can still fool you"], rows: [
          ["Randomized test", "Almost everything else", "A bad split, novelty"],
          ["Rollout with a holdout (5% kept without it)", "Changes over time", "A holdout that is too small"],
          ["Difference in differences on a natural split", "Shared trends", "Trends that were not parallel"],
          ["Before and after, against a forecast", "Little", "The season, other launches"],
          ["Correlation in past data", "Nothing by itself", "Who chose to use it"]
        ] },
        "Say which row you are on. \"We have a before-and-after only, so I would treat a 5% lift as likely but not proven.\"",
        { title: "Building recommendations when you cannot test them", items: [
          "**Check candidate models on past data first.** Hide each user's last week, and ask: does the model put near the top what the user later clicked or watched? Compare that against a simple popular list.",
          "**New users have no history.** Show them a popular list, perhaps by region or by sign-up source, and switch to personal lists once they have a few clicks.",
          "**Keep a small holdout** on the popular list, so you can still measure the personal lists after launch."
        ] }
      ],
      breaks: [
        "**Presenting a before-and-after as proof.**",
        "**Comparing users who chose a feature with users who did not.** They differ in many ways.",
        "**Launching to everyone with no holdout.** Then you can never measure it."
      ],
      checks: [
        "Learn the table, and one example for each row.",
        "Have a sentence for how sure you are.",
        "Know how to set up a holdout."
      ],
      q: "Legal review means we cannot run an experiment on this recommendation change. How would you decide whether to launch it?",
      a: "I would still try to make the launch measurable, because that is where most of the value is. First, I would ask whether a small holdout is allowed: launch to 95% of users and keep 5% on the old version for a month. That is almost as good as a test. If not, I would look for a natural comparison, such as a region or an app version that gets it later, and compare the change there with the change where it launched, which is difference in differences. If even that is impossible, I would compare against a forecast built from the weeks before, and say clearly that the season or other changes could explain any gap. Then the decision. If the change is low risk and easy to undo, I would launch in stages and watch the guardrails closely. If it is hard to undo, I would want stronger evidence first.",
      short: "I would ask for a small holdout first: launch to 95% and keep 5% on the old version for a month, almost as good as a test. If not, a region or app version that gets it later allows a difference in differences, and failing that, a forecast from the weeks before. If the change is low risk and easy to undo, I launch in stages; if not, I want stronger evidence first.",
      points: ["**Holdout first.** Launch to 95% and keep 5% on the old version for a month.", "**Natural comparison.** A region or app version that gets it later allows difference in differences.", "**Last resort.** A forecast from the weeks before, saying the season or other changes could explain any gap.", "**Fit the risk.** Low risk and easy to undo means a staged launch with close watch on guardrails; hard to undo needs stronger evidence."],
      basis: "know",
      next: [
        { q: "What is a holdout?", a: "A small random group kept on the old version after launch, so you can keep comparing. It costs a little of the gain for that group, in exchange for knowing the effect." },
        { q: "How do you use past data?", a: "Find something similar that launched earlier in one place and not another, and compare the changes; Difference in differences, when you cannot run a test explains the check you need." },
        { q: "How sure would you be?", a: "Say it as a level: \"likely but not proven\" for a before-and-after, \"fairly sure\" for a holdout. Then say what result would change your mind." },
        { q: "You have to recommend content with no experiment at all. Where do you start?", a: "Check candidate models on past data: hide the last week and see whether each model ranks near the top what users later chose. Give new users a popular list until they have history, then personal lists, and keep a small holdout." }
      ],
      terms: ["comparison-group"],
      s: "pc-meta-l5 aced-st pc-da" },

    { id: "rd-capone", group: "rounds", imp: "more", title: "Capital One's case and statistics rounds",
      why: "Capital One is 48 of the 128 rows by our count, the biggest employer in the bank, and some of its reports are for jobs in McLean, Virginia (ST-019, ST-094). Its own pages describe the case rounds. Candidates describe a statistics round built on reading and critiquing a model (ST-020 to ST-025) and a Power Day with four separate cases (ST-113). [[cap-ba cap-expect pc-cap-stat pc-cap-ab gd-cap-sda]]",
      what: "Capital One's analyst process uses cases with a good deal of math and an answer in the form of a recommendation; a candidate reports the numbers read aloud. Its data science process adds a take-home before the Power Day. Candidates also report a statistics round on explaining and critiquing a model; Capital One's pages do not describe that one.",
      more: [
        { title: "What Capital One's own pages say", head: ["Part", "What the page says"], rows: [
          ["Mini case", "About 30 minutes; for business analyst, product manager, finance and campus roles [[cap-expect]]"],
          ["Power Day (business analyst)", "Two to three more case interviews and a product strategy conversation [[cap-ba]]"],
          ["Job fit", "One or two job fit interviews on the Power Day [[cap-expect]]"],
          ["Data science", "A Data Science Challenge, a take-home before the Power Day: data and engineering analytics, written communication and predictive modeling [[cap-expect]]"],
          ["What they look for", "Strategic thinking, analytical and quantitative skills; a recommendation with reasons; no single right answer [[cap-expect cap-tips]]"]
        ] },
        "**What candidates report, not on Capital One's pages:** an interviewer playing a business partner, who hands you a regression or model output and asks what it means and what is wrong with it. Prepare with Regression output, read aloud to a business partner, and Logistic regression and odds. Treat the format as a report, not a rule. [[pc-cap-stat aced-cap-ds]]",
        "For the other analyst employers, read Hiring stages by employer in the study guide."
      ],
      breaks: [
        "**Doing the math silently.** They score your process too.",
        "**Ending with numbers and no recommendation.** [[cap-tips]]",
        "**Losing track of a number read aloud.** Write it down as you hear it.",
        "**Reading a model output line by line with no point.** Start with what it means for the decision."
      ],
      checks: [
        "Practice the profit cases in this guide with someone reading the numbers to you.",
        "Read one regression and one logistic regression output aloud, then name two problems with each model.",
        "Ask the recruiter which rounds your role has, and whether there is a take-home."
      ],
      q: "How would you prepare for Capital One's case and statistics rounds?",
      a: "For the cases, I would practice profit math out loud with numbers read to me, because one candidate reported the numbers being read aloud: break-even, a discount on a thin margin, a required return, a voucher deal and a card portfolio. I would write each number down as I hear it, say my plan before the math, and end every case with a recommendation, which is what Capital One's own pages ask for, and the main risk. For the statistics part, I would practice reading model output to someone without statistics: what a coefficient means in dollars, what the p-value and R-squared do and do not say, and odds in a logistic regression. Candidates also report being asked what is wrong with a model, so I would prepare a short list: leakage from the future, correlated inputs, a target that is not the business goal, and results checked only on training data. Then I would ask the recruiter which rounds my role has.",
      short: "For the cases, I would practice profit math with someone reading the numbers aloud, as one candidate reported: break-even, discounts, a required return and a card portfolio. I would write each number down, say my plan first, and end with a recommendation and the main risk. For statistics, I would practice explaining model output plainly and naming what is wrong with a model. Then I would ask the recruiter which rounds my role has.",
      points: ["**Numbers read aloud.** Practice profit cases with someone reading the numbers, and write each one down.", "**Case structure.** Say the plan before the math, and end with a recommendation and the main risk.", "**Read model output.** A coefficient in dollars, what the p-value and R-squared do and do not say, and odds.", "**Model critique.** Leakage from the future, correlated inputs, the wrong target, results checked only on training data.", "**Ask the recruiter.** Which rounds your role has."],
      basis: "points",
      next: [
        { q: "What do they score in a case?", a: "Their pages name strategic thinking, analytical and quantitative skills, thinking out loud, asking clarifying questions and staying organized, and an answer in the form of a recommendation. [[cap-expect cap-ba cap-tips]]" },
        { q: "Are the numbers shown on a screen?", a: "One candidate reported them read aloud with nothing shown [[aced-cap-ba]], and the employer's page warns about losing track of numbers. Ask the recruiter what you may use, such as paper. [[cap-ba]]" },
        { q: "What would you say is wrong with a model in the critique?", a: "Check the target against the business goal, inputs that would not be known at prediction time, correlated inputs, how it was tested, and whether its errors cost the same both ways." }
      ],
      s: "cap-ba cap-expect cap-tips pc-cap-stat pc-cap-ab aced-cap-ds aced-cap-ba gd-cap-sda" },

    { id: "rd-gov", group: "rounds", imp: "less", title: "Government statistics panels: Census and county jobs",
      why: "Rows ST-008, ST-009 and ST-010 (US Census Bureau mathematical statistician: explain standard deviation to a beginner, and which SAS procedure counts frequencies) and ST-127 (a data task sent before a Fairfax County panel, which the panel never discussed). Our count: 4 rows. Less important unless you apply to a county or federal statistics job. [[gd-census gd-fairfax]]",
      what: "For federal jobs, the Merit Hiring Plan of May 2025, posted by the US Office of Personnel Management (OPM), says hiring managers should conduct structured interviews. [[opm-merit]] That means every applicant gets the same questions, scored against the same benchmarks, usually by a panel; in the most structured kind, the follow-ups are the same too. [[opm-def opm]] Fairfax County usually interviews with a panel of three or more, and some of its processes add a job-related exercise or a written test. [[fairfax]]",
      more: [
        { title: "Fairfax County's process, from its own page [[fairfax]]", items: [
          "Screening takes about 10 business days. The list sent to the hiring manager usually has 10 to 15 names, and at least half plus one are interviewed.",
          "Interviews are usually by a panel of three or more people. There may be a job-related exercise, a written test, an oral exam, a performance test or an assessment center.",
          "References come before the offer and a background check before the start; selection takes about 6 to 8 weeks."
        ] },
        "**Structured interviews.** The same questions for everyone, answers scored on one scale with set benchmarks, situational or behavioral questions. The most structured kind fixes the probes (follow-ups) too. [[opm-def opm]] Answer each question fully, because a panel scores what you say, not what it guesses you meant.",
        "**SAS in a statistics interview.** PROC FREQ makes one-way to n-way frequency and cross tables; TABLES a*b gives a two-way table, and the CHISQ option asks for chi-square tests. [[sas-freq]]"
      ],
      breaks: [
        "**Short answers that rely on the panel to ask more.** Probes may be fixed, so give the full answer.",
        "**Skipping a pre-sent task because nobody mentions it.** Bring a one-page summary anyway.",
        "**Technical words with no plain explanation.**"
      ],
      checks: [
        "Prepare a plain explanation of standard deviation, a margin of error and a p-value.",
        "Prepare six behavioral stories, each with a result.",
        "Know one or two SAS procedures if the posting names SAS."
      ],
      q: "How is a government panel interview different, and how would you prepare for one?",
      a: "For federal jobs, the Merit Hiring Plan says hiring managers should conduct structured interviews: every candidate gets the same questions, and answers are scored against the same benchmarks, usually by a panel. A county such as Fairfax usually interviews with a panel of three or more. So I would give complete answers without waiting for follow-ups, because probes may be fixed in advance, and I would make sure each behavioral story has a clear situation, what I did, and the result. For a statistics job, I would expect at least one question about explaining a concept to someone without training, such as standard deviation or a margin of error, and possibly a software question, such as which SAS procedure makes frequency tables. Fairfax adds a job-related exercise or a written test to some interviews, and one candidate reported a data task sent before the panel. If one is sent ahead, I would bring a one-page summary of my approach and offer it at the end, even if nobody asks. Finally, I would expect the process to take several weeks.",
      short: "The federal Merit Hiring Plan says hiring managers should use structured interviews: the same questions for everyone, scored against the same benchmarks, usually by a panel. So I would give complete answers without waiting for probes, each story with a situation, my action and the result. For a statistics job, I would prepare plain explanations of standard deviation and a margin of error, and bring a summary of any task sent ahead.",
      points: ["**Structured.** For federal jobs, the Merit Hiring Plan says hiring managers should conduct structured interviews.", "**Same questions, benchmarks.** Everyone gets the same questions, scored against the same benchmarks, usually by a panel.", "**Complete answers.** Probes may be fixed, so give the full story: situation, action, result.", "**Statistics job.** Explain standard deviation or a margin of error plainly; a SAS question is possible.", "**Pre-sent task.** Bring a one-page summary, and offer it at the end even if nobody asks."],
      basis: "points",
      next: [
        { q: "Why do they ask everyone the same questions?", a: "So that interviewers agree more on their ratings: the same questions and set benchmarks limit how much each interviewer decides alone. Answers are usually scored by a panel, each member rating alone before they discuss big differences. [[opm]]" },
        { q: "They sent a data task before the panel, and nobody asked about it.", a: "Offer a two-minute summary at the end: the question, the method, the answer and one limit. It shows the work and costs the panel nothing." },
        { q: "Which SAS procedure makes a frequency table?", a: "PROC FREQ. TABLES region*answer gives a cross table, and the CHISQ option tests whether the two are related. [[sas-freq]]" }
      ],
      s: "opm-merit opm-def opm fairfax sas-freq gd-census gd-fairfax" },

    { id: "rd-takehome", group: "rounds", imp: "less", title: "Presenting a take-home analysis",
      why: "Rows ST-030 (a data task comparing outcome rates between groups, at Capital One), ST-127 (a data task before a Fairfax County panel) and ST-128 (a case tied to the job, given by a Prosper hiring manager). Capital One's own page describes the Data Science Challenge. Our count: 3 rows. Formats and grading are in Take-homes: formats and grading in the BI guide; this topic is the five-minute talk. [[cap-expect pc-cap-da gd-fairfax aced-prosper]]",
      what: "Present a take-home the way you would present to the business: the answer first, then the data and the checks, the method, the result with its range, and what you would do with more time.",
      more: [
        { title: "Five minutes (the times are a suggestion)", head: ["Part", "Say", "Time"], rows: [
          ["Answer", "The question and your recommendation in two sentences", "45 seconds"],
          ["Data and checks", "What one row is, what you removed and why, one total you checked", "60 seconds"],
          ["Method", "What you compared or modeled, and why that method", "90 seconds"],
          ["Result", "The number with its range, and what it means for the decision", "60 seconds"],
          ["Limits and next", "What could be wrong, and the next step", "45 seconds"]
        ] },
        "Then stop and ask which part they want to go into. Do not practice on another candidate's published take-home or solution; use public data of your own choosing."
      ],
      breaks: [
        "**Walking through the notebook cell by cell.** Start with the answer.",
        "**Hiding the rows you dropped.** Say how many and why.",
        "**A result with no range.**",
        "**No limits.** Name one before they do."
      ],
      checks: [
        "Time your talk: five minutes, then stop.",
        "Prepare answers to \"why did you drop those rows?\" and \"what if the data were ten times bigger?\"",
        "Keep one slide or one page per part."
      ],
      q: "Walk us through your take-home analysis in five minutes.",
      a: "You asked whether [the question]. My answer is [the recommendation], because [the main number]. The data has one row per [unit], about [count] rows. I removed [what], [how many] rows, because [reason], and I checked that [one total] matched [the source]. To answer the question I [compared or modeled what], because [why that method fits]. The result is [the number], with a range of [interval], which means [what it means for the decision]. Two limits: [the main limit], and [a second one]. With more time I would [next step]. Which part would you like to go into?",
      short: "You asked whether [the question], and my answer is [the recommendation], because [the main number]. The data has one row per [unit]; I removed [how many] rows because [reason], and checked [one total] against [the source]. I [compared or modeled what] because [why], and the result is [the number], with a range of [interval]. The main limit is [limit], and with more time I would [next step].",
      points: ["**Answer first.** The question and your recommendation in two sentences.", "**Data and checks.** What one row is, what you removed and why, and one total you checked.", "**Method and result.** Why that method, and the number with its range.", "**Limits and next.** Name the main limit before they do, and the next step.", "**Hand over.** Stop, and ask which part they want to go into."],
      basis: "frame",
      next: [
        { q: "Why did you drop those rows?", a: "Give the rule, the count, and the result with them kept. If the answer does not change, say so; if it does, explain which version you trust." },
        { q: "What would you do with another week?", a: "One check that would most change your confidence, such as a holdout period or a second data source. Not a longer list of features." },
        { q: "Your model is a black box to us. Explain it.", a: "Say what goes in, what comes out, how good it is on data it had not seen, and one example: \"for this customer it predicts 12%, mostly because of the late payment\"." }
      ],
      see: "bi#t-takehome",
      s: "cap-expect pc-cap-da gd-fairfax aced-prosper" }
  ]);
})();
