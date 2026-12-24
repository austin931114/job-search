// Sales, revenue and GTM operations interview guide, part 3a: the rounds and the take-home, GTM engineering, and growth
// operations at a government contractor. Every company, number and story in an answer is made up for practice.
// basis: 'sample' is a sample answer, 'frame' has [blanks] to fill in, 'know' is plain knowledge.
(function () {
  var G = window.INTERVIEW.revops;
  G.topicGroups = [
    { id: "rounds", title: "The rounds, the take-home and the walkthrough" },
    { id: "pipeline", title: "Pipeline and forecast numbers" },
    { id: "crm", title: "CRM data: clean records and safe changes" },
    { id: "territory", title: "Territories, routing and quota" },
    { id: "case", title: "The analysis case" },
    { id: "gtm", title: "GTM engineering" },
    { id: "growth", title: "Growth operations at a government contractor" },
    { id: "end", title: "What to keep short, and what you can leave out" }
  ];
  G.topics = [
    {
      id: "loop",
      group: "rounds",
      imp: "more",
      title: "The rounds, in order",
      terms: ["take-home", "work-sample", "live-change"],
      see: "se#t-recruiter bi#t-takehome",
      what: "Sales operations and revenue operations (RevOps) interviews are built around a **case**: data about a sales team, a question, and then a talk where you defend your answer. A timed test is rare. Growth operations at a government contractor looks different: panels that ask about your past work.",
      table: {
        head: ["Round", "How often", "What it decides"],
        rows: [
          ["A case on business data", "16 of 21 descriptions, 9 of them as a take-home [[count]]", "Whether you find what matters in the data and recommend one thing"],
          ["Walkthrough or presentation of your work", "7 of 21 [[count]]", "Whether you can defend your choices, and change the work when asked"],
          ["Hiring manager", "3 of 21, and 30 minutes at Clipboard [[count clip_job]]", "Ownership, judgment, and how you work when the task is unclear"],
          ["Panel or senior leader", "A panel or onsite in 4 of 21, a senior leader in 2 of 21 [[count]]", "Fit with the team and the business"],
          ["Timed SQL or Excel test", "1 of 21, at LinkedIn [[count g_linkedin]]", "Speed with the tools"]
        ]
      },
      why: "Knowing the rounds tells you what to practice, and the case is in most of them. Our count of 21 process descriptions is small, and most come from search summaries of review sites, so read the numbers as a rough guide. [[count]]",
      more: [
        "**Clipboard prints its steps.** First a review of your application, looking for things you built, automated or owned. Then a take-home of about 2 hours, with 48 hours to hand it in, on a fictional company with a mock website and a CRM. AI tools are encouraged. Then a 30-minute walkthrough: you demo what you built, explain your decisions and make a small live change. Then 30 minutes with the manager. Some people also talk with an executive, and then come references. [[clip_job]]",
        "**Kin** names interviews with recruiters, hiring managers and team members, and a skills assessment \"if applicable\", without saying what kind. [[kin_job]]",
        "**Leidos** reports, all for other jobs, describe behavioral and resume questions. Three of the four describe panels: interviewers in pairs in one report, three or more people in another. None mentions a take-home. [[count g_leidos]]",
        "**People read the work.** Clipboard says that people, not AI, review every case. They look for ownership, clarity and judgment, and say there is rarely one right answer. [[clip_hire]]",
        "**Show your builds at the first step.** Clipboard's first step reviews \"evidence of things you've built, automated, or owned\". [[clip_job]] So make that evidence easy to open. For each build, give a link to the code or a short write-up, a screen video of a minute or two, and one number, such as hours saved or rows fixed. Put the best one near the top of your resume, and add the links wherever the form allows. Leave out anything that belongs to an employer or a customer."
      ],
      breaks: [
        "Preparing for a SQL test that never comes, and not for the defense of a case.",
        "Not asking what the case is, so you bring slides to a round that wants a running system.",
        "Treating the manager round as small talk. At Clipboard it is a published step of its own. [[clip_job]]"
      ],
      checks: [
        "Ask the recruiter what kind of case it is, how long it should take, the rule on AI tools, and who is in the walkthrough.",
        "Read the posting twice and list its duties. The case is usually a small copy of one of them.",
        "Practice one case from start to end, out loud, with a clock.",
        "If the recruiter names a spreadsheet test, read the topic The live spreadsheet test."
      ],
      next: [
        { q: "\"Why sales operations?\"", a: "One reason from your past (you liked fixing the data and the process behind a number), and one about this team." },
        { q: "\"What do you think will be hardest for us in the next few years?\"", a: "Name two challenges, each with where you read it. For a public company: the risk factors in its annual report (Item 1A of the 10-K, which lists the most significant risks), its last earnings call, and its main competitors. For a private one: its blog, its postings and its competitors. [[qb4_g_sfops qb4_sec_10k]]" },
        { q: "\"Pick one. What could sales operations do about it?\"", a: "Turn it into a number the team can watch, such as the win rate against one competitor, build the report, and suggest one change to test for a quarter." }
      ],
      q: "The recruiter asks: \"Do you have any questions about our process?\"",
      a: "Yes, a few. First, what is the case like? Is it a file and a question, or something that I build? Second, how long do you expect it to take, and may I use AI tools? If I may, would you like a short note on how I used them and how I checked the results? Third, who is in the walkthrough, and will they ask me to change something live? That tells me whether to bring a few slides or a running system. I'd also like to know what the manager round focuses on, and whether there's a talk with a senior leader at the end. And one about the job itself: what does a great first three months look like? That tells me which part of the case matters most to you.",
      short: "Yes, a few. Is the case a file with a question or something I build, how long should it take, and may I use AI tools? Who is in the walkthrough, and will they ask me to change something live? And what does a great first three months in the job look like, so I know which part of the case matters most to you?",
      points: ["**The case.** Is it a file and a question, or something you build?", "**Time and AI.** How long it should take, whether AI tools are allowed, and whether they want a note on how you used them.", "**The walkthrough.** Who is in it, and whether you must change something live, so you bring slides or a running system.", "**Later rounds.** What the manager round focuses on, and whether you talk with a senior leader at the end.", "**The job.** What a great first three months looks like."],
      basis: "sample",
      s: "clip_job count"
    },
    {
      id: "kinds",
      group: "rounds",
      imp: "more",
      title: "Two kinds of take-home: the analysis and the build",
      terms: ["take-home", "golden-case", "dry-run"],
      see: "bi#t-takehome se#t-takehome",
      what: "Most take-homes are an **analysis**: a file of deals or accounts and a business question, answered in a few hours and then presented. Some are a **build**: you make a small working system on a fictional company, often with AI tools, and then demo it. Find out which one you have before you start.",
      table: {
        head: ["", "The analysis", "The build"],
        rows: [
          ["What you get", "A file of accounts, deals or activity, and a question", "A fictional company: a mock website, a CRM, and a task [[clip_job]]"],
          ["What you hand in", "A short answer with numbers, a few slides or a sheet", "Something that runs, a readme, and a note on your choices"],
          ["Where it goes wrong", "Counting duplicates twice, then a confident wrong number", "A script that writes bad data, or runs twice and doubles it"],
          ["What they look for", "Structure, thought process and a data mindset, in advice on Blind for a LinkedIn case [[b_linkedin]], and a clear thesis backed by the data, in a prep guide [[count]]", "Ownership, clarity and sound judgment, which Clipboard looks for in every case [[clip_hire]], and care with data and with checking AI work, which its posting asks for [[clip_job]]"]
        ]
      },
      why: "A take-home is in 9 of 21 descriptions, and a case of some kind in 16. [[count]] The build kind is the one at Clipboard, where it is the second of five published steps, before the walkthrough. [[clip_job]]",
      more: [
        "**Time.** Clipboard asks for about 2 hours, within 48 hours. [[clip_job]] One other report names about 6 hours, and another says 8 to 12 hours for thorough work. [[count]] Stop near the time they asked for, and write down what you would do next.",
        "**A published practice task.** One hiring vendor publishes a small fictional CRM file with planted problems: a possible duplicate, a missing lead status, a lead with no company, a customer whose open status the policy does not cover, an owner change without a note, a routing case with no rule, an activity date before the created date, and one approved exception that is not a defect. You sort each record and plan a safe change. [[opus_ws]] It is a good model of what a build or a data cleanup case looks for.",
        "**No employer publishes a score sheet** in what we read. The vendor above rates four things as Strong, Adequate or Weak, to guide a discussion rather than to give a score: telling a defect from a decision, applying the policy exactly, testing and recovery, and the note to a sales leader. [[opus_ws]]"
      ],
      breaks: [
        "Starting to code or chart before writing down the question in your own words.",
        "Loading IDs and ZIP codes as numbers, so leading zeros disappear.",
        "Fixing a problem in the data without saying so in the write-up.",
        "A long deck with no recommendation."
      ],
      checks: [
        "Spend the first 10 to 15 minutes on the question, the data and a plan, with no code.",
        "Before you build, write five or more test cases whose right answer you work out by hand. Check every step against them.",
        "Keep the raw files unchanged, and write every change to a new file or a log.",
        "End the write-up with: what I assumed, what I would ask the business, and what I would do next."
      ],
      next: [
        { q: "\"How long did the take-home take you?\"", a: "The true number. If it took longer than asked, say so, and say what you would cut next time." },
        { q: "\"What did you leave out to finish in time?\"", a: "Name one or two things, why they mattered less for the question, and where the write-up says so." },
        { q: "\"What would you do with another day?\"", a: "Name the one thing that would change the answer most, not the nicest feature. Often it is the close calls you sent to review." },
        { q: "\"Why didn't you merge these two accounts?\"", a: "Say the rule you used, and the evidence on this pair. If you were unsure, say that you sent it to review on purpose." }
      ],
      q: "You get a file of 2,000 accounts and two hours. The question: \"Which accounts should the team call first?\" How do you spend the time?",
      a: "I'd spend the first fifteen minutes without code. I'd write the question in my own words, look at the columns, and decide what \"first\" means: likely to buy, large, or about to leave. Then I'd check the data: how many rows, how many look like the same account twice, which fields are empty. Duplicates matter here, because one account listed three times would get three calls. For the next hour I'd clean only what the answer needs, and build a simple score from two or three fields I can explain. I'd test it on a few accounts whose answer I can reason out by hand. In the last half hour I'd write the answer: the top accounts, why they're there, and what I assumed. I'd also list what I didn't fix and the questions I'd ask the sales team. If something took longer, I'd cut the extra chart, not the checks.",
      short: "The first fifteen minutes go to the question, with no code: what does \"first\" mean, likely to buy, large, or about to leave? Then I check the data, because an account listed three times would get three calls. I spend the next hour on a simple score from two or three fields, tested by hand. The last half hour is for the answer: the top accounts, why, and what I assumed.",
      points: ["**Question first.** Fifteen minutes with no code: your own words, the columns, and what \"first\" means.", "**Check the data.** Count the rows, the accounts listed twice and the empty fields.", "**A simple score.** Clean only what the answer needs, and use two or three fields you can explain.", "**Test by hand.** Try it on a few accounts whose answer you can reason out.", "**Write it up.** The top accounts, why, your assumptions, what you didn't fix, and your questions for the sales team."],
      basis: "sample",
      s: "count opus_ws"
    },
    {
      id: "walkthrough",
      group: "rounds",
      imp: "more",
      title: "The walkthrough and the live change",
      terms: ["live-change", "golden-case", "trade-off"],
      see: "design#t-defense bi#t-walkthrough",
      what: "After the take-home comes a call where you show the work and defend it. At Clipboard it is 30 minutes: demo what you built, explain your decisions, and make a small **live change** to your system. [[clip_job]] Prepare the change as carefully as the demo.",
      table: {
        head: ["Part of the call", "About", "What to show"],
        rows: [
          ["Demo", "5 to 8 minutes", "It runs from start to end on their data, with one number that proves it works"],
          ["Your decisions", "8 to 10 minutes", "The two or three choices that mattered, the option you turned down, and why"],
          ["The live change", "10 minutes", "You change one rule, rerun, and show that only the expected rows changed"],
          ["Their questions", "the rest", "Limits, what breaks first, how you used AI"]
        ]
      },
      why: "A walkthrough or presentation is in 7 of 21 descriptions. [[count]] The live change is printed only by Clipboard, but it is a published step there, and it shows quickly whether you understand what you built. [[clip_job]] The minutes in the table are our suggestion. Clipboard does not publish a plan for the call.",
      more: [
        "**Build so that a change is quick.** Keep rules, thresholds and mappings in one place, such as one settings file or the top of the script. Name things plainly. Keep your test cases with known answers, so you can show that a change broke nothing.",
        "**Show a before and after.** \"I changed the rule, ran it again, and 14 accounts moved. Here they are, and here's why.\" A change that moves 2,000 rows when you expected 14 is a finding, not a failure, if you notice it.",
        "**Expect questions on authorship.** A guide from a GTM recruiter suggests that interviewers ask which parts you wrote, which tools you used, and why you designed it that way. It also suggests an exercise in which you present a plan you prepared, and the interviewer stops you to change one fact, to see whether you can let go of part of the plan. [[gtmsearch]]"
      ],
      breaks: [
        "The project only runs on your computer in one order of steps, and nobody can say which.",
        "A rule is copied in three places, so the live change misses two of them.",
        "Typing silently for five minutes. Say your plan first, then type.",
        "Hiding a limit that the interviewer then finds."
      ],
      checks: [
        "The day before, make one change yourself from start to end with a clock: change a threshold, rerun, compare.",
        "Have a short list of numbers ready: rows in, rows out, duplicates found, records sent to review.",
        "Keep the AI log or notes open, in case they ask how you checked the AI's work.",
        "Ask a friend to name a small change and make it while you talk."
      ],
      next: [
        { q: "\"What if the rule had been wrong for a month?\"", a: "Say how you'd find the records it touched, how you'd undo the change, and who you'd tell." },
        { q: "\"Which part are you least sure of?\"", a: "Name it, say why, and say what check would make you sure." },
        { q: "\"Did the AI write this?\"", a: "Say which parts it drafted, which you wrote, and the checks that made you trust it." }
      ],
      q: "In the walkthrough they say: \"New accounts in Texas should now go to the new rep, Dana. Can you make that change now?\"",
      a: "Sure. First I'll say what I expect, so we can check it. The routing rules are in the settings file at the top, so this is one new rule: state Texas, new accounts only, owner Dana. Existing accounts keep their owner, because moving them would break the rule we agreed on earlier. Before I run it, I'll do a dry run that only prints what would change. I'd expect a small number of accounts, only new ones, all in Texas. Here it says 9. Let me look at two of them... both are new Texas accounts with no owner, so that's right. Now I run it for real, and my test cases still pass. If the number had been 900, I'd stop and look, because that would mean the rule also caught existing accounts. One question for you: should a Texas account that belongs to a company with an owner elsewhere go to Dana, or stay with that owner?",
      short: "Sure, it's one new rule in the settings file: state Texas, new accounts only, owner Dana. Before I run it, a dry run prints what would change, and I expect only a few new Texas accounts. If it says 9 and the two I open look right, I run it and check that my test cases still pass. At 900 I'd stop, because the rule would also be catching existing accounts.",
      points: ["**Say what you expect.** A small number of accounts, only new ones, all in Texas.", "**One rule, one place.** State Texas, new accounts only, owner Dana; existing accounts keep their owner.", "**Dry run.** Print what would change, open two of the accounts, and stop if the count is far off.", "**Run and recheck.** Run it for real, then show that your test cases still pass.", "**Ask one question.** Does a Texas account whose company has an owner elsewhere go to Dana?"],
      basis: "sample",
      s: "clip_job gtmsearch"
    },
    {
      id: "ownership",
      group: "rounds",
      imp: "more",
      title: "The manager round: ownership and judgment",
      terms: ["dry-run", "sandbox"],
      see: "se#t-stories se#t-manager",
      what: "The manager wants to know how you behave when nobody tells you what to do. Clipboard's 30-minute round looks at communication, ownership, judgment, and how you work when the task is unclear. [[clip_job]] Bring stories in which you found a problem, owned it, and protected the data that others rely on.",
      table: {
        head: ["They want to hear", "A story about", "The detail that convinces"],
        rows: [
          ["Ownership", "Something you built and kept running", "What broke later, and what you did about it"],
          ["Judgment", "A request you questioned before doing it", "The risk you saw, and the safer way you offered"],
          ["Care with data", "A bulk change or a fix to bad data", "The backup, the dry run, the check afterwards"],
          ["Working without a clear task", "A vague request", "The question you asked first, and the small first version"]
        ]
      },
      why: "Clipboard prints it as a step of its own, and the posting asks for someone \"comfortable being the last line of defense before changes affect production systems and large datasets\". [[clip_job]] Kin's values include acting like an owner. [[kin_job]] A manager round is named in 3 of 21 descriptions, which probably under-counts it, because the reports focus on the case. [[count]]",
      more: [
        "**Clipboard's posting also asks for** evidence of building, strong attention to detail, and an \"AI-native\" way of working where you know where AI can fail and how to check it. [[clip_job]] Prepare one story for each.",
        "**Use the stories you already have.** The site's behavioral prompts and the guide topic Behavioral questions explain the form. Here, add one number to each story: rows fixed, hours saved, or errors caught."
      ],
      breaks: [
        "Stories where \"we\" did everything and your own part is unclear.",
        "Saying yes to every request. They want to hear that you checked first.",
        "No number in the story."
      ],
      checks: [
        "Write four stories, one per row of the table, each with your part, a number and what you learned.",
        "Practice the question \"Tell me about a time you said no to a sales leader.\"",
        "Prepare one honest mistake with data, and what you changed afterwards."
      ],
      next: [
        { q: "\"Was there another way to handle it?\"", a: "Yes: name one or two real options, such as running it as asked with a backup, or doing only the safe part. Then say why you chose yours: the risk, the time, or what the owner needed." },
        { q: "\"How do you decide when to escalate?\"", a: "When the change is large, hard to undo, or touches money or customers, and the owner hasn't agreed. Otherwise I decide and tell people." },
        { q: "\"And if the owner says to run it anyway?\"", a: "Put the risk and the numbers in writing once, and ask for the decision in writing. If it is theirs to make, run it the safest way: a backup, a dry run and a small first batch." },
        { q: "\"What would you do in your first month?\"", a: "Learn how the numbers are made: the CRM, the reports, the jobs that run at night. Fix one small thing that people complain about." }
      ],
      q: "\"Tell me about a time you stopped a change that would have hurt the data.\"",
      a: "At [company], a [team or person] asked me to [the change, such as reassigning all accounts in a region] before [a deadline]. Before running it, I [the check you did, such as a dry run or a count] and saw that [what was wrong, such as 400 accounts that belonged to customers with signed contracts]. Running it as asked would have [the harm: wrong owners, lost history, a bad report to leaders]. I told [the person] what I found, with the numbers, and offered [a safer version: only the new accounts, or a list to review first]. We agreed to [what you did], and I [backed up the data, ran it in small steps, checked the result]. The result was [a number: accounts moved correctly, zero complaints]. Since then I [what you changed: always run a dry run first, or added a check to the script].",
      short: "At [company], [a team] asked me for [a bulk change] by [a deadline]. Before running it, I did [a dry run or a count] and saw [what was wrong, with a number], which would have [the harm]. I showed them the numbers, offered [a safer version], and ran it [in small steps, with a backup]. The result was [a number], and since then I [what you changed].",
      points: ["**The request.** Who asked, for what change, and by when.", "**Your check.** The dry run or count you did before running it, and what it showed.", "**The harm.** What running it as asked would have done: wrong owners, lost history or a bad report.", "**A safer way.** Show the numbers, and offer a smaller version or a list to review first.", "**Result and lesson.** One number at the end, and what you do differently since then."],
      basis: "frame",
      own: "Use a real change from your data or pipeline work. A change to a table, a job or a model counts, even if it was not a CRM.",
      s: "clip_job"
    },
    {
      id: "aiwork",
      group: "rounds",
      imp: "more",
      title: "AI at work: specs, agents and checking the output",
      terms: ["ai-agent", "eval-set", "golden-case", "ab-test"],
      see: "support#t-y-ai se#t-evals",
      what: "These jobs ask you to work with AI tools and to check what they produce. Clipboard wants you to write specs and prompts, supervise AI agents, and check their output before it touches production data. [[clip_job]] Kin wants QA of AI agents and A/B tests of models, prompts or workflows. [[kin_job]] Leidos lists ChatGPT and Claude among the required skills. [[leidos_job]]",
      table: {
        head: ["Step", "What you do", "What it catches"],
        rows: [
          ["Spec", "Write the task, the inputs, the rules and what done means, before you ask the AI", "An agent that solves a different problem"],
          ["Known answers", "Write test cases whose answer you know, and keep a few that the AI never sees", "Output that looks right and isn't"],
          ["Small steps", "One step at a time, read the result, keep a log of what changed", "A wrong step that the next ten steps build on"],
          ["Review queue", "Send unsure cases to a person instead of guessing", "Confident errors on the hard cases"],
          ["Measure", "Report accuracy on labeled cases, with how many cases", "A claim of 95% that rests on 10 examples"]
        ]
      },
      why: "AI work is in all 3 of the postings we read in full (Clipboard, Kin and Leidos), and in none of the 18 candidate reports in our count, which are mostly older than these postings. [[count]] Expect at least one question on how you check AI output.",
      more: [
        "**Separate what the source says from what the model added.** A guide on GTM case interviews rewards exactly this, and in another exercise marks down accuracy measured against labels written after reading the output. [[gtmsearch]]",
        "**A/B tests of prompts** need clean test and control environments, as Kin's posting puts it. [[kin_job]] Split the cases at random, decide the measure before you look, and run both versions on the same kind of cases.",
        "**Leidos** speaks of \"approved AI tools\" and \"responsible AI adoption\". [[leidos_job]] Ask which tools are approved, and keep customer and contract data out of the others.",
        "**An AI process, taken to market.** One GTM engineer report (December 2025) asked which process you would change with AI, and how you would take it to market. [[qb4_g_activecampaign]] Answer in two halves. The process: one with high volume and a clear cost, who checks the output, and a small pilot with one number, such as minutes per case or the error rate. The market: who buys it, the message in one sentence, the price, and how you would measure use after launch."
      ],
      breaks: [
        "Letting an agent write to the CRM before a person has checked a sample.",
        "Testing the prompt on the same examples you used to write it.",
        "Reporting \"it works\" without a number and the count behind it.",
        "Pasting private data into a tool the company hasn't approved."
      ],
      checks: [
        "Practice writing a one-page spec for a small task, such as sorting sales notes by reason for a lost deal.",
        "For any AI step you build, keep 20 labeled examples, and score it on the ones you did not use to write the prompt.",
        "Prepare one story about AI output that looked right and wasn't, and how you caught it."
      ],
      next: [
        { q: "\"What would make you trust the agent enough to let it write to the CRM?\"", a: "A score on held-out cases above a bar we agreed on, a review queue for unsure cases, a dry run, and a way to undo its writes." },
        { q: "\"How do you test a new prompt against the old one?\"", a: "Same cases, split at random, one measure decided in advance, enough cases to tell a real difference from luck." },
        { q: "\"And when the provider changes or retires the model?\"", a: "Call one fixed model version, not the latest, and watch the provider's retirement dates. Before switching, run the same held-out cases on the new version and compare accuracy, cost and speed. Then move a small share of the work first, and keep the old version as a fallback until the numbers hold." }
      ],
      q: "\"How do you check the work of an AI agent before it changes our CRM?\"",
      a: "I start before the agent does anything, with a short spec: the task, the inputs, the rules, and what a correct result looks like. Then I write test cases whose answers I know, and I keep some aside that the agent never sees while I build. I let it work one step at a time, and I read each result before the next step. I don't let it write to the CRM directly. It produces a list of proposed changes first, as a dry run. I check that list against my test cases, look at a random sample by hand, and count how many it got right on the cases it never saw. Anything it isn't sure about goes to a review list for a person. Only then do I apply the changes, in a small batch first, with a backup so I can undo them. And I report the result with the number of cases behind it, not just \"it works\".",
      short: "I start with a short spec, and test cases whose answers I know, some of which the agent never sees. I don't let it write to the CRM directly: first it gives me a list of proposed changes. I check that list against my test cases, read a random sample by hand, and send unsure cases to a person. Then I apply a small batch first, with a backup to undo it.",
      points: ["**Spec first.** The task, the inputs, the rules, and what a correct result looks like.", "**Known answers.** Test cases you can score, with some the agent never sees while you build.", "**Dry run.** The agent lists its proposed changes; it doesn't write to the CRM directly.", "**Sample and review.** Read a random sample by hand, and send unsure cases to a person.", "**Small batch, backup.** Apply a few changes first, keep a way to undo them, and report the score with the number of cases."],
      basis: "sample",
      s: "clip_job kin_job gtmsearch"
    },

    // ------------------------------------------------------------ GTM engineering
    {
      id: "gtmloop",
      group: "gtm",
      imp: "more",
      title: "GTM engineer rounds: founder, build, debrief, trial",
      terms: ["gtm-engineer", "work-sample", "take-home", "gtm-motion", "ideal-customer-profile", "mock-discovery"],
      see: "se#t-takehome se#t-trial se#t-discovery",
      what: "A **GTM (go-to-market) engineer** builds the systems that find possible customers, add facts about them, rank them and reach them, often with Clay, APIs and AI. The interviews are hands-on and often led by a founder. In 8 loops that print their steps, none lists a mock discovery call or a product demo, [[gtmcount]] but one review from February 2026 says Clay's own loop had a mock discovery call, where you play the seller. [[qb4_g_clay]]",
      table: {
        head: ["Round", "In 8 printed loops", "What it looks like"],
        rows: [
          ["Founder or CEO", "6, and a VP at a seventh [[gtmcount]]", "15 to 60 minutes, often first: why you and why this company, and fit with its mission and pace"],
          ["Take-home or timed task", "4", "From a few hours of work to about 8 to 10 hours, handed in within 48 hours to 7 days [[bluejay_job lemlist_job lumana_job secfix_job]]"],
          ["Work trial", "3", "1 to 5 days with the team, paid at two of them [[hud_job weave_job folsom_job]]"],
          ["Live build", "3", "Live work while you think out loud: a systems problem at Bluejay, a 45-minute launch and video sprint at Reason, live coding in a 90-minute interview at Secfix [[bluejay_job folsom_job secfix_job]]"],
          ["Debrief of the take-home", "2 say so", "Your choices, where it breaks and how it would scale; at Bluejay this shares a 30-minute round with a live problem [[bluejay_job lemlist_job]]"],
          ["Mock discovery call", "0, but one review reports it at Clay [[qb4_g_clay]]", "You play the seller and question a pretend buyer. The topic The discovery round in the solutions guide covers it"]
        ]
      },
      why: "7 of the 8 printed loops have a take-home, a timed task or a multi-day trial, and 6 of 8 include a founder or the CEO. [[gtmcount]] The sample is small and comes from startups, so read it as a pattern, not a rule.",
      more: [
        "**The title means two jobs.** Often it is an internal builder. Adaption's posting asks for Clay enrichment across providers, SQL with Python or TypeScript, APIs and webhooks, daily building with an AI coding tool, and work measured in meetings booked, pipeline and hours saved. [[adaption_job]] At Clay, the title is also used for a customer-facing technical seller, and the posting for that team's manager names discovery methods, demo structures and qualification, so for that job prepare the solutions engineer material too. [[gtmcount]]",
        "**Clay's own hiring guide** suggests take-homes such as: find what drives reply rates in an outbound data set, build a campaign from GTM data in 60 minutes, form a hypothesis about target accounts and find matches, or find which inbound leads convert. Its red flags: tunnel vision, chasing new tools, ignoring deliverability or data quality, over-building, and no sense of the business. [[clay_hire]]",
        "**Rules on AI differ.** Lumana forbids real-time AI help in interviews without permission. [[lumana_job]] A recruiter's guide for employers says to assume candidates use AI in take-homes, to say whether that is allowed, and to ask for a short account of the tools used. [[gtmsearch_ai]] Ask every time.",
        "**Clay's own loop.** In our later question bank, 6 of 51 GTM and operations rows come from Clay's GTM engineer loop, and 4 rows, at Clay and elsewhere, ask about Clay itself. [[qb4_bank]] Reports name a hiring manager who asks how you would start designing a go-to-market motion and how you would describe Clay to a customer, [[qb4_g_clay]] then an open-ended take-home built in Clay, where creativity and humor are welcome, [[qb4_taro_clay qb4_g_clay2]] and the mock discovery call. Each of these rests on one or two reports.",
        "**Clay's take-home.** A prep vendor adds that it comes with a video walkthrough and a live presentation, and that people new to Clay report more than 40 hours on it. [[qb4_nora]] One reviewer says the hiring manager hadn't reviewed it and gave no feedback. [[qb4_g_clay2 qb4_taro_clay]] So learn the product before you start: build one small table first, with Clay University, Clay's own documentation site, open beside it. [[qb4_clay_sources]] Then set your own time limit, and say where you stopped.",
        "**Clay asked by name elsewhere.** Improvado asked a GTM engineer candidate about their Clay experience (March 2026), and at Finout a candidate was told that having none could rule them out (January 2026). [[qb4_g_improvado qb4_g_finout]] If you haven't used it, say so, then show that you know how it works (the topic Enrichment, signals, scoring and routing describes it) and one small thing you built. The study guide section Tools in the posting that you have not used has the frame.",
        "**Designing a GTM motion.** A **motion** is the repeatable way a company finds, reaches and wins one kind of customer. Start with the ideal customer profile (ICP): the companies most like your best customers. Then the buyer inside them, the trigger or signal that says now, the channel and the message, a small test on 100 to 200 accounts, and the one number that decides whether to scale it, such as meetings per 100 accounts reached.",
        "**The shape of a build in Clay.** A source table of companies or people, a few enrichment columns in a waterfall, one AI research column with a fixed answer format, a score or a filter, and a last step that sends the good rows on, to the CRM or an email tool. Keep it to 20 to 50 rows you can check by hand, and write down the credits it used."
      ],
      breaks: [
        "A beautiful workflow with no link to meetings or pipeline.",
        "No plan for when enrichment finds nothing, or finds the wrong company.",
        "Spending days on an unpaid take-home without saying where you stopped.",
        "Naming every tool you know instead of the one that fits."
      ],
      checks: [
        "Do Clay's four sample tasks as practice, 60 to 90 minutes each, and write a one-page debrief for each.",
        "Prepare one automation story with three numbers: time saved, meetings or leads, and errors caught.",
        "Learn the tools the posting names. Saying what you tried and what broke counts.",
        "Say the motion frame out loud for one product you know, in two minutes: ICP, buyer, trigger, channel and message, a small test, the deciding number.",
        "If you can, build one small table in Clay itself: 20 companies, a waterfall of two providers, one AI column, and a note on the credits used."
      ],
      next: [
        { q: "\"Why GTM engineering, and not sales operations?\"", a: "You like to build the system, not only to report on it, and you want your work measured in pipeline." },
        { q: "\"How well do you know Clay?\"", a: "Say exactly what you have done with it, or that you haven't. Then map what you built in code to its parts: a table of accounts, a waterfall of providers, an AI research column, a push to the CRM." },
        { q: "\"Without Clay, why should we take the risk?\"", a: "Because the hard parts are not the tool: matching records, handling misses, keeping the cost down, and proving the work booked meetings. Show one of them, and say how fast you learned the last tool you picked up." },
        { q: "\"What would you build in your first two weeks?\"", a: "One small flow that saves the sales team time every day, measured before and after." }
      ],
      q: "\"Walk me through an automation you built, and how you knew it worked.\"",
      a: "At [company], [the people] spent [hours a week] on [the manual task, such as finding the right contact at each new account]. I built [what you built] with [tools]. It [the steps: pulls new accounts each night, looks them up in two sources, keeps the match only when the website domain agrees, and writes the result to a review sheet]. I tested it on [number] accounts whose right answer I already knew, and it was right on [number]. The misses were [the pattern, such as companies with several brands], so I [the fix, such as sending those to a person]. After a month, [the result: hours saved, more meetings, fewer wrong records]. What I'd do differently is [one honest change].",
      short: "At [company], [the people] spent [hours a week] on [a manual task]. I built [what] with [tools], and it [the main steps]. I tested it on [number] accounts whose right answer I already knew: it got [number] right, and I handled the misses by [the fix]. After a month, [the result: hours saved, more meetings or fewer wrong records], and next time I'd [one honest change].",
      points: ["**The manual task.** Who did it, and how many hours a week it took.", "**What you built.** The tools, and each step from the data that went in to what it wrote back.", "**How you tested it.** On cases whose right answer you knew, with how many it got right.", "**The misses.** The pattern behind them, and what you changed because of it.", "**The result.** Hours saved, more meetings or fewer wrong records, and one thing you'd do differently."],
      basis: "frame",
      own: "Any pipeline, scraper or report you automated in your data work fits this frame. Keep the three numbers.",
      s: "gtmcount clay_hire qb4_g_clay"
    },
    {
      id: "enrich",
      group: "gtm",
      imp: "more",
      title: "Enrichment, signals, scoring and routing",
      terms: ["enrichment-waterfall", "intent-signal", "lead-scoring", "round-robin", "data-credits", "claygent"],
      see: "design#t-crm design#t-sync",
      what: "**Enrichment** adds facts to a record from outside sources, such as company size or a work email. A **signal** is an event that suggests a good time to reach out, such as a new funding round or a job posting. **Scoring** ranks the accounts, and **routing** sends each one to an owner or an email sequence.",
      table: {
        head: ["Step", "What it does", "What goes wrong"],
        rows: [
          ["Enrich", "Look up each account in one source, and try the next source when the first finds nothing", "A match to the wrong company, old data, cost per lookup"],
          ["Signals", "Watch for events: funding, hiring, a visit to the price page", "Noise, and events that are months old"],
          ["Score", "Points for fit (who they are) and for intent (what they do)", "A score that nobody can explain or test"],
          ["Route", "To the owner of the account if there is one, else by a rule", "Two sellers on one account"]
        ]
      },
      why: "In 30 GTM engineer postings read on 2026-12-23, 20 name enrichment, 22 APIs or webhooks, 22 signals and 17 scoring or routing. [[gtmrecount]] Adaption asks for enrichment across several providers. [[adaption_job]]",
      more: [
        "**Keep the evidence.** For each enriched field, keep where it came from and when. When two sources disagree, have a rule, and send close calls to review.",
        "**Match on something stable.** A website domain is a better key than a company name, but one company can own many domains, and one domain can cover many locations.",
        "**Test a score on the past.** Score last year's accounts with the new model, and check that the deals you won rank near the top. If they don't, the score is a guess.",
        "**How Clay works, in short.** Clay is a table tool for GTM data. Its rows are companies or people from a source: Clay's own search, a CRM, a webhook or a CSV file. [[qb4_clay_sources]] Each column you add is a step: an enrichment from one of many data providers, an AI research step, or a call to another tool's API. [[qb4_clay_http]]",
        "**Waterfalls and credits in Clay.** A waterfall asks several providers in a set order and stops at the first valid answer. You pay credits only for the provider that finds a match, and a validation step costs credits too. [[qb4_clay_waterfall qb4_clay_email]] Clay counts Actions for the work it runs, one for each record enriched or exported, and Data Credits for data or AI bought from providers through Clay. With your own provider key, the Data Credits go away, but the Action stays. [[qb4_clay_credits]]",
        "**AI research, and writing back.** Claygent, Clay's agent, takes inputs and instructions, researches public web pages, and writes a structured answer with its reasoning. [[qb4_claygent]] Results can go back to the CRM. With HubSpot, look a record up before you create one, and an update needs the record's HubSpot ID. [[qb4_clay_hubspot]]",
        "**Limits to know.** Clay's documentation, read in December 2026, says a table holds at most 50,000 rows on every plan, and an import that reaches the limit stops there without an error. [[qb4_clay_sources]]"
      ],
      breaks: [
        "Overwriting good data in the CRM with worse data from an outside source.",
        "A score with twenty inputs that nobody can explain to a seller.",
        "Routing a new contact to a new seller when the account already has an owner."
      ],
      checks: [
        "Build a tiny version: 50 company domains, a made-up lookup, a score from three fields, and a routing rule. Test it on 10 accounts you know.",
        "Explain the difference between fit and intent in two sentences.",
        "Say what you'd do when two sources give two different sizes for one company.",
        "Explain Clay in three sentences: a table of rows, columns that enrich in a waterfall, and the two kinds of credits.",
        "Practice telling a buyer what Clay does, in under a minute: what it does, for whom, and the result."
      ],
      next: [
        { q: "\"How do you know a signal is worth anything?\"", a: "Compare how often accounts with and without it turned into meetings in the past." },
        { q: "\"Enrichment costs money per lookup. How do you keep the cost down?\"", a: "Look up only accounts that pass a cheap first filter, reuse results, and stop at the first source that answers." },
        { q: "\"Now it must run on 200,000 accounts. What changes?\"", a: "Split the work into batches, and check the cost and the miss rate after the first one. Skip accounts enriched recently. In Clay, one table holds at most 50,000 rows, so plan several tables." },
        { q: "\"Some accounts match nothing. Then what?\"", a: "They go to a review list with the reason, a person checks a sample each week, and the share of misses is one of the numbers I report. One named person owns that list." }
      ],
      q: "\"Design a lead score for us in five minutes.\"",
      a: "First, what is the score for? I'll assume it's to decide which new accounts a seller calls first. I'd split it into two parts. Fit: does this account look like the customers we already win? That's things like size, industry and the region we sell in. Intent: is it showing interest now? That's a visit to the pricing page, a reply, or a job posting for the role our product helps. I'd give a few points for each, no more than five or six inputs, so a seller can see why an account ranks high. Then I'd test it on last year's accounts: the deals we won should mostly be in the top part. If they aren't, I change the weights before anyone uses it. I'd also keep a rule that accounts with an owner go to that owner, whatever the score says. After a month, I'd check meetings booked by score band.",
      short: "I'll assume the score decides which new accounts a seller calls first. I'd give points for fit, such as size and industry, and for intent, such as a visit to the pricing page or a reply. Five or six inputs at most, so a seller can see why an account ranks high. Then I'd test it on last year's accounts: the deals we won should mostly be near the top.",
      points: ["**What it's for.** Name the decision: which new accounts a seller calls first.", "**Fit and intent.** Points for looking like customers you win, and points for showing interest now.", "**Few inputs.** Five or six at most, so a seller can see why an account ranks high.", "**Test on the past.** Last year's won deals should mostly rank near the top; if not, change the weights.", "**Owner rule and check.** Owned accounts still go to their owner, and after a month you check meetings by score band."],
      basis: "sample",
      s: "gtmrecount"
    },
    {
      id: "gtmmeasure",
      group: "gtm",
      imp: "more",
      title: "Measure GTM work, and keep email out of spam",
      terms: ["ab-test", "spam-rate", "sales-pipeline"],
      see: "bi#t-saas",
      what: "Say how a GTM system pays off in numbers that sales cares about: meetings booked, pipeline created, and hours saved. And protect the sending domain: Google warns that when people often report a domain's email as spam, its future email is more likely to be marked as spam, and that can include the company's other messages. [[gmail_rules]]",
      table: {
        head: ["Measure", "How to count it"],
        rows: [
          ["Meetings booked", "Per 100 contacts reached, by sequence and by segment"],
          ["Pipeline created", "The value of new opportunities linked to the campaign"],
          ["Reply rate", "Replies divided by emails delivered, not sent"],
          ["Hours saved", "Time per task before and after, times the people who do it"],
          ["Spam rate", "The share of mail delivered to engaged recipients' inboxes that they mark as spam, as Postmaster Tools counts it for DKIM-authenticated mail to Gmail. Google asks senders to stay below 0.3%, and advises below 0.1% [[gmail_rules gmail_pm]]"]
        ]
      },
      why: "Adaption measures the job in meetings booked, pipeline and hours saved. [[adaption_job]] Clay's guide lists ignoring deliverability or data quality as a red flag, [[clay_hire]] and a GTM career site names not tying the work to revenue as a common reason for a no. [[gtmepulse]]",
      more: [
        "**Compare with a control group.** Hold back a random part of the list, or run the old version beside the new one. Without it, a better month may only be a better season.",
        "**Google's rules for bulk senders** (5,000 or more messages a day to Gmail): set up SPF, DKIM and DMARC, offer one-click unsubscribe, and keep the spam rate low. [[gmail_rules]]"
      ],
      breaks: [
        "Dividing by emails sent instead of delivered, so bounces make the spam rate look safer than it is and the reply rate look worse.",
        "Taking credit for pipeline that sellers would have found anyway.",
        "Sending a large campaign from the main company domain on day one."
      ],
      checks: [
        "Explain why a control group matters, with one example.",
        "Know the three email checks by name (SPF, DKIM, DMARC) and what a spam complaint is.",
        "Turn one of your past projects into a before and after with one number."
      ],
      next: [
        { q: "\"Pipeline went up 30% after your project. Was it you?\"", a: "Compare with the control group or the same months last year, and check whether something else changed, such as a new seller or a price cut." },
        { q: "\"Is outbound worth what it costs us?\"", a: "Work out the cost per meeting booked and per dollar of pipeline: add up tools, data and people's time, then divide by the meetings, and separately by the pipeline dollars. Then compare with other channels over the same months." },
        { q: "\"A sequence books meetings, but few turn into deals. Keep it?\"", a: "Follow those meetings to opportunities and wins. If the cost per won deal is above other channels, change the list or the message before sending more." }
      ],
      q: "\"Our reply rate fell from 6% to 3% last month. What do you check?\"",
      a: "First I'd check that it's real. Did we change how we count, for example from delivered to sent, or did tracking break? If the number is real, I'd look at delivery before the message. How many emails bounced, and are we landing in spam? A rise in spam complaints or a new sending domain would explain a sudden drop. Then the list: did we start sending to a new segment, or buy contacts that are older? I'd compare the reply rate by segment and by sequence, to see whether the drop is everywhere or in one place. If it's one sequence, I'd look at what changed in its text or timing. If it's everywhere at once, delivery is the most likely cause. I'd report what I found with the numbers by segment, and propose one change with a small test group first.",
      short: "First I'd check it's real: did we change how we count, or did tracking break? Then delivery before the message: bounces, spam complaints, or a new sending domain. Then the list, such as a new segment or older contacts. I compare the rate by segment and by sequence: a drop everywhere at once points to delivery, and a drop in one sequence points to its text or timing.",
      points: ["**Is it real?** Check whether the way you count changed, such as sent instead of delivered, or whether tracking broke.", "**Delivery first.** Bounces, spam complaints or a new sending domain can explain a sudden drop.", "**The list.** A new segment, or bought contacts that are older.", "**Everywhere or one place.** Compare by segment and sequence: everywhere points to delivery, one sequence to its text or timing.", "**Report and test.** Show the numbers by segment, and propose one change with a small test group first."],
      basis: "sample",
      s: "gmail_rules clay_hire"
    },

    // ------------------------------------------------------------ growth operations at a government contractor
    {
      id: "govpipe",
      group: "growth",
      imp: "more",
      title: "Pipeline reviews: submissions, awards and win rate",
      terms: ["pwin", "win-rate", "idiq", "bookings-billings-revenue"],
      see: "bi#t-reconcile",
      what: "At a government contractor, growth means winning contracts, and growth operations keeps the numbers behind it. The Leidos posting asks for monthly sector pipeline reviews and a yearly review for the CGO, most likely the chief growth officer: pipeline health, awards, bookings, submissions, forecasts, and how they compare with the growth plan. It also asks you to reconcile awards with Finance. [[leidos_job]]",
      table: {
        head: ["Number", "What it means", "Ask before you count"],
        rows: [
          ["Pipeline value", "The value of open pursuits, often weighted by PWin", "Weighted or not? Whose value: the ceiling or the expected share?"],
          ["Submissions", "Proposals sent in the period", "Count, value, or both?"],
          ["Awards", "Contracts won", "Counted at the award notice or at signature? Protests?"],
          ["Win rate", "Won divided by decided (won plus lost)", "Only decided bids, or pending ones too? By count or by value? Are cancelled pursuits left out?"],
          ["Bookings", "As Finance defines them", "Use Finance's definition, and say so"]
        ]
      },
      why: "Pipeline reporting is named in 7 of 8 growth operations postings, and it is the first duty in the Leidos posting. [[count leidos_job]]",
      more: [
        "**Ceilings are not money yet.** An indefinite-delivery, indefinite-quantity contract (IDIQ) sets limits, and the government then places orders under it. [[far_idiq]] So the award of a large IDIQ may bring little money until task orders come. Ask how the company counts it.",
        "**Awards often come months after submissions.** Compare a period's awards with the submissions that were decided in it, not with what was sent that month.",
        "**Reconcile with Finance** by contract number. List every difference with its cause and amount, such as timing, a different value, or a contract missing in one system."
      ],
      breaks: [
        "Mixing the win rate by count with the win rate by value in one slide.",
        "Adding PWin-weighted and unweighted values in one total.",
        "A number that doesn't match Finance, with no note on why."
      ],
      checks: [
        "Work out both win rates for a small made-up list: 10 decided bids, 4 won, worth 20, 5, 5 and 2 million, with the 6 losses worth 40 million in total.",
        "Write a one-line definition for each row of the table, then ask in the interview how they define them.",
        "Learn what a recompete is: a new competition for work whose current contract is ending. The company that holds it now, the incumbent, bids to keep it, and others bid to take it."
      ],
      next: [
        { q: "\"Which matters more, win rate by count or by value?\"", a: "Both. By count shows how well we choose and write bids. By value shows whether we win the large ones. Show them side by side." },
        { q: "\"Finance's award total for last month is $4 million below the CRM's. Where do you start?\"", a: "Match the two lists by contract number, then sort each difference by its cause: timing, a different value, or a contract missing on one side, with the amount of each." },
        { q: "\"How would you make the monthly review faster?\"", a: "One source for the numbers, a check against Finance before the meeting, and a page that shows only what changed and what needs a decision." }
      ],
      q: "\"Leadership says our win rate is 45%, but Finance says it's 30%. Why might both be right?\"",
      a: "They may be counting different things. The first question is count or value. If we win many small bids and lose a few large ones, the win rate by count can be 45% while the win rate by value is 30%. Second, what's in the base? One side may leave out bids that are still pending, cancelled, or protested. Third, the period: bids submitted this year, or bids decided this year. Fourth, the value itself. For a contract with a ceiling, such as an IDIQ, one side may use the ceiling and the other the money expected. I'd take the list of bids behind each number, match them by bid or contract number, and sort every difference into one of these causes, with the amount. Then I'd suggest one definition for each use, write it down, and show both win rates side by side in the review.",
      short: "They may be counting different things. If we win many small bids and lose a few large ones, the rate can be 45% by count and 30% by value. One side may also leave out pending bids, use another period, or count a contract's ceiling instead of the money expected. I'd match the two lists of bids, sort every difference by its cause, and write down one definition for each use.",
      points: ["**Count or value.** Many small wins and a few large losses can give 45% by count and 30% by value.", "**The base.** One side may leave out bids that are pending or protested.", "**The period.** Bids submitted this year, or bids decided this year.", "**The value.** A contract's ceiling, or the money expected from it.", "**Match the lists.** Compare bid by bid, put a cause and an amount on each difference, then write one definition per use."],
      basis: "sample",
      s: "far_idiq leidos_job"
    },
    {
      id: "capture",
      group: "growth",
      imp: "more",
      title: "Winning a contract: gate reviews and chance of winning",
      terms: ["capture-plan", "gate-review", "pwin", "color-team"],
      see: "se#t-rfp",
      what: "**Capture** is the work of positioning to win one contract, often long before the request for proposal comes out. A **gate review** is a decision meeting: go on with the pursuit, or stop. **PWin** is the estimated chance of winning. Leidos calls its own process the **Win Plan**, and its steps are not public. [[count]]",
      table: {
        head: ["Word", "What it means", "What the analyst does"],
        rows: [
          ["Capture plan", "How the company will win this one contract: the customer, the competitors, the solution, the team and the price strategy [[shipley_capture]]", "Keeps it current and ready for the gate"],
          ["Gate review", "A decision to go on or stop. Shipley puts the color team reviews between the gates [[shipley]]", "Prepares the materials and tracks the actions"],
          ["Bid or no bid", "The decision to write a proposal at all", "Brings the numbers: value, PWin, cost to bid, fit"],
          ["PWin", "Estimated chance of winning", "Keeps it current in the CRM, and flags old values"]
        ]
      },
      why: "Gate reviews or the Win Plan are named in 4 of 8 growth operations postings, and PWin or competitive intelligence in 3 of 8. [[count]] Leidos asks the analyst to coordinate the sector gate reviews. [[leidos_job]] A capture analyst posting in Leesburg asks for capture briefings, gate review materials and PWin assessments. [[capture_job]]",
      more: [
        "**Gates and color teams are different.** In Shipley's words, decision gates decide whether a pursuit goes on, while color team reviews strengthen the capture plan and the proposal between the gates, and are often more tactical than strategic. [[shipley]] The topic Color team reviews lists the colors.",
        "**You support, you don't decide.** The capture manager and leaders decide. The analyst makes sure the facts are complete, on time and the same in every system."
      ],
      breaks: [
        "PWin values that nobody has changed in six months.",
        "A gate deck with numbers that differ from the CRM.",
        "Actions from the last gate with no owner and no date."
      ],
      checks: [
        "Explain capture, gate, PWin and bid or no bid in one sentence each.",
        "Sketch one slide for a gate review: the pursuit, value, PWin, timing, cost to bid, open risks, the decision asked for.",
        "Learn one simple way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award. Companies name and split them differently, so ask how this one does."
      ],
      next: [
        { q: "\"How would you keep PWin honest?\"", a: "Show when each was last changed, ask the capture lead to confirm at each gate, and compare past PWin with what we actually won." },
        { q: "\"Last year our bids had an average PWin of 60%, and we won 30% of them. What does that tell you?\"", a: "The estimates run high. Compare them by capture lead and by kind of bid, show the gap at the next gate, and ask about any PWin far above what similar bids won." },
        { q: "\"A capture lead won't lower a PWin. What do you do?\"", a: "I don't change it myself. I show its history next to what similar bids won, note the disagreement at the gate, and let the leaders who own the decision weigh it." }
      ],
      q: "\"What would you put on one slide for a gate review?\"",
      a: "The decision we're asking for, at the top: go on to the next stage or stop. Then the facts in one place: the customer and the contract, the value and how we counted it, the expected date of the request for proposal, and our PWin with the date it was last updated. Next, what it costs us to bid, in money and in the people we'd need, because those people can't work on another bid at the same time. Then the main risks, such as a strong incumbent or a gap in our team, with what we're doing about each one. Last, the open actions from the last gate, each with an owner and a date. Before the meeting I'd check that every number matches the CRM and the capture plan, so nobody argues about the numbers instead of the decision.",
      short: "At the top, the decision we're asking for: go on to the next stage, or stop. Then the facts: the customer, the value and how we counted it, when the request for proposal is expected, and our PWin, the estimated chance of winning, with its last update. Then the cost to bid, the main risks, and the open actions, each with an owner and a date. Every number matches the CRM.",
      points: ["**Decision on top.** Go on to the next stage, or stop.", "**The facts.** Customer, value and how you counted it, the expected date of the request for proposal, and PWin with its last update.", "**Cost to bid.** The money, and the people who then can't work on another bid.", "**Risks and actions.** Each risk with what you are doing about it, each open action with an owner and a date.", "**Numbers that match.** Check every figure against the CRM and the capture plan before the meeting."],
      basis: "sample",
      s: "shipley leidos_job"
    },
    {
      id: "colors",
      group: "growth",
      imp: "less",
      title: "Color team reviews",
      terms: ["color-team"],
      what: "Color team reviews are set points where a team reads a proposal or its plan and improves it. Each color has a job. Companies may use other colors, or give a color a different job, so ask which ones this company uses.",
      table: {
        head: ["Color", "What it checks, in Shipley's words, simplified"],
        rows: [
          ["Blue", "The capture plan and the strategy [[shipley]]"],
          ["Black Hat", "What the competitors will likely offer and how they will try to win"],
          ["Pink", "Compliance, and whether the proposal carries out the win strategy"],
          ["Red", "How the proposal will likely be scored, and how to improve it"],
          ["Green", "The price, for review and approval"],
          ["Gold", "That the Red and Green changes are in, before the decision to submit"],
          ["White Hat", "Lessons learned, and changes to the process"]
        ]
      },
      why: "Color teams are named in 2 of 8 growth operations postings. In one, the analyst schedules the reviews and tracks the action items; in the other, the analyst supports them with content reviews and input coordination. [[count capture_job]] Neither posting says who leads them. Know the words, but don't spend long on them.",
      breaks: [
        "Reviews scheduled too late to make the changes.",
        "Findings from Red that nobody checks at Gold."
      ],
      checks: [
        "Say what Pink, Red and Gold check, one line each.",
        "Say what the analyst does: books the people, sends the materials, records the findings, and tracks each one to closed."
      ],
      q: "\"What's the difference between a Red team and a gate review?\"",
      a: "A gate review is a decision: do we keep spending money on this pursuit, or stop? Leaders make it, with the facts on value, chance of winning and cost to bid. A Red team is a review of the proposal itself. A group reads the draft the way the government evaluators will, predicts how it will be scored, and recommends changes. So the gate decides whether we go on, and the Red team makes the bid better. In Shipley's method the color teams sit between the gates. As the analyst, I'd schedule both, make sure the reviewers get the materials in time, record the findings, and track each one until it's closed. I'd also ask early which colors this company uses, because companies may use the names differently.",
      short: "A gate review is a decision: do we keep spending money on this pursuit, or stop? Leaders make it. A Red team reviews the proposal itself: a group reads the draft the way the government evaluators will, predicts how it will be scored, and recommends changes. As the analyst, I'd schedule both, get the materials out on time, and track every finding until it's closed.",
      points: ["**Gate review.** Leaders decide whether to keep spending money on the pursuit, or stop.", "**Red team.** Reviewers read the draft as the government evaluators will, predict the score, and recommend changes.", "**How they fit.** The gate decides if you go on; the Red team makes the bid better, between gates in Shipley's method.", "**Your part.** Schedule both, send the materials in time, record the findings, and track each one to closed.", "**Ask early.** Which colors this company uses, because companies may use the names differently."],
      basis: "know",
      next: [
        { q: "\"Which color teams do you know, and what does each one check?\"", a: "Pink checks compliance and the win strategy, Red predicts how the proposal will be scored, and Gold checks that the changes are in before the decision to submit. [[shipley]] Blue looks at the capture plan, Black Hat at what the competitors will likely offer, and Green at the price. Companies may use other colors, so I'd ask which ones you use." },
        { q: "\"How do you make sure the Red team's findings get fixed?\"", a: "I record each finding with an owner, track it until it's closed, and check at Gold that the change is in. [[shipley]] Red also has to come early enough to leave time for the changes. A finding that nobody checks at Gold can go out with the proposal." },
        { q: "\"Would you lead these reviews?\"", a: "I'd expect to support them, not lead them: book the people, send the materials, record the findings, and track each one to closed. In one posting, the analyst also helps run Black Hat reviews, helps with content reviews and coordinates the input. [[capture_job]] So I'd ask who leads the reviews here, and what the analyst does in them." }
      ],
      s: "shipley"
    },
    {
      id: "feddata",
      group: "growth",
      imp: "less",
      title: "Federal market data: SAM.gov, FPDS, USAspending and GovWin",
      terms: ["sam-gov", "fpds", "usaspending"],
      what: "Growth teams research the market with public data on what the government buys and from whom, plus paid services that collect it. Know what each source is for, so you can say where a number came from.",
      table: {
        head: ["Source", "What you find there"],
        rows: [
          ["SAM.gov", "Contract opportunities that agencies post [[sam_opps]], the registration of companies that want to do business with the government [[sam_reg]], and now also the contract award data that used to be in FPDS [[fpds]]"],
          ["FPDS, now inside SAM.gov", "The record of federal contract awards and changes to them. FPDS.gov now sends you to SAM.gov, where searching the award data needs a SAM.gov account [[fpds]]"],
          ["USAspending.gov", "Federal spending, including contracts and grants, searchable by agency and company [[usaspending]]"],
          ["GovWin IQ", "A paid service from Deltek that tracks opportunities and the market [[govwin]]"]
        ]
      },
      why: "Federal market research is named in 4 of 8 growth operations postings, two of them for capture roles, but not among the duties in the Leidos growth operations posting. [[count leidos_job]] A capture analyst posting names SAM.gov, GovWin IQ and USAspending.gov among its tools. [[capture_job]]",
      breaks: [
        "Comparing an award's ceiling in one source with obligated dollars in another.",
        "Using a number without saying which source and which date."
      ],
      checks: [
        "Open USAspending.gov and look up the awards of one large contractor for one agency.",
        "Say in one sentence what each source in the table is for."
      ],
      q: "\"How would you find out how much an agency spends with our competitors?\"",
      a: "I'd start with public award data. USAspending.gov lets me search federal awards by agency and by company, so I'd pull the contracts of the agency we care about for the last few years and group them by company. The contract award data in SAM.gov, which used to be FPDS, holds the underlying contract records, so I'd use it to check details on the large awards, such as the contract type and the dates. I'd be careful with the values: an award can show a ceiling, while the money actually obligated is often much less, so I'd label which one each number is. If we have GovWin IQ, I'd use it for what's coming next, such as recompetes and expected requests for proposal. Then I'd show the top competitors by obligated dollars, the contracts that expire soon, and say where each number came from and when I pulled it.",
      short: "I'd start with USAspending.gov, which is public: pull the agency's contracts for the last few years and group them by company. For details on the large awards, I'd check the contract award data in SAM.gov. I'd label each value as a ceiling or as money obligated, which is often much less. Then I'd rank the competitors by obligated dollars, with the source and date of each number.",
      points: ["**USAspending.gov.** Pull the agency's contracts for the last few years, and group them by company.", "**SAM.gov award data.** The contract records that used to be in FPDS, for details on the large awards.", "**Ceiling or obligated.** Label each value, because the money obligated is often much less than the ceiling.", "**What's coming.** GovWin IQ, if the company has it, for recompetes and expected requests for proposal.", "**Show your sources.** Where each number came from, and when you pulled it."],
      basis: "know",
      next: [
        { q: "\"Our own number for a competitor is twice what you found. Why?\"", a: "One of us may be counting the contract's ceiling and the other the money obligated, which is often much less. I'd compare the two contract by contract, with the source and the date of each number, because awards change after they are made. [[fpds]] Then I'd show one kind of value in the report, and label it." },
        { q: "\"Where do you look for contracts that are coming up, not past ones?\"", a: "SAM.gov, where agencies post contract opportunities, and GovWin IQ, a paid service, if the company has it. [[sam_opps govwin]] The award data helps too: a competitor's contract that ends soon may be competed again, so I'd keep a list of those with their end dates." },
        { q: "\"Do you still use FPDS?\"", a: "Its data, yes, but on SAM.gov: FPDS.gov now sends you there, and searching the award data needs a SAM.gov account. [[fpds]] For spending by agency and company, I'd use USAspending.gov. [[usaspending]]" }
      ],
      s: "usaspending fpds govwin"
    },
    {
      id: "update",
      group: "growth",
      imp: "more",
      title: "The weekly leadership update",
      terms: ["status-report", "pwin", "dynamic-dashboard"],
      see: "incident#t-adv-leaders",
      what: "Leaders read a short update every week: what changed in the pipeline, why, and what needs their decision. The Leidos posting asks for weekly leadership updates, executive briefings and dashboards, and for automating recurring reports with approved AI tools. [[leidos_job]]",
      table: {
        head: ["Part", "What it says"],
        rows: [
          ["Headline", "The one change that matters most this week, with a number"],
          ["What moved", "New pursuits, submissions, awards and losses since last week"],
          ["Needs a decision", "Each item with the decision asked for, the owner and the date"],
          ["Data notes", "What changed in the numbers themselves, such as a corrected value"]
        ]
      },
      why: "Executive reporting is named in 3 of 8 growth operations postings, and it is a main duty at Leidos, together with automating it. [[count leidos_job]]",
      more: [
        "**Automate the gathering, check the numbers.** An AI tool can draft the update from a CRM export. Before it goes out, check every number against the source totals, and read every sentence that names a customer or an amount.",
        "**The posting calls them \"5-15\" updates.** It doesn't define the term, so ask what format they expect. [[leidos_job]]",
        "**A dashboard instead of a page.** One person who hires for a RevOps team, writing on the HubSpot Community in June 2024, describes a hands-on task in a sandbox, a test copy of the system: design a dashboard, to show you can reach and use the data. [[qb4_hs_community]] In Salesforce, a report starts from a report type, which sets the records and fields it can use, and each dashboard part shows one source report. [[qb4_th_reports]] Build it the way a leader reads: the headline number, then what moved, then the detail."
      ],
      breaks: [
        "A long list of everything, so the one important change is lost.",
        "Numbers that differ from last week's with no note on why.",
        "An AI draft sent without checking."
      ],
      checks: [
        "Write a made-up weekly update in under 150 words, with one headline and two decisions.",
        "List the checks you'd run before sending an AI-drafted report."
      ],
      next: [
        { q: "\"A leader says the update is too long.\"", a: "Cut it to the headline and the decisions, and move the rest to a linked page." },
        { q: "\"Could that linked page be a CRM dashboard?\"", a: "Yes: open deals grouped by stage and by close month, filtered by owner, in four or five charts, each fed by one report. I'd check each chart's total against its report before I share it." },
        { q: "\"Each manager should see only their own team.\"", a: "A Salesforce dashboard shows data the way its running user sees it. A dynamic dashboard uses whoever is logged in, so each manager sees what their own access allows. If that is more than their team, also filter the source report to the viewer's team. [[qb4_th_reports]]" }
      ],
      q: "\"How would you automate our weekly pipeline update without making mistakes?\"",
      a: "I'd split it into the parts a machine is good at and the parts a person must check. First, one source: a saved export or report from the CRM that runs at the same time each week, so the numbers always come from the same place. Then a script or a spreadsheet works out what changed since last week: new pursuits, submissions, awards, losses and big changes in value or PWin. An approved AI tool can turn that list into a short draft with a headline. Before anything goes out, I check the totals against the CRM and, for awards, against Finance. I read every sentence that names a customer or an amount, because a fluent sentence can still carry a wrong number. I'd keep a short log of corrections, and if the same mistake shows up twice, I'd fix the step that makes it.",
      short: "I'd split what a machine does well from what a person must check. A saved CRM report runs at the same time each week, a script lists what changed since last week, and an approved AI tool drafts the text. Before it goes out, I check the totals against the CRM, check awards against Finance, and read every sentence that names a customer or an amount.",
      points: ["**One source.** The same saved CRM report, at the same time every week.", "**What changed.** A script lists new pursuits, submissions, awards, losses, and big changes in value or PWin.", "**AI only drafts.** An approved tool turns that list into a short text with a headline.", "**Check before sending.** Totals against the CRM, awards against Finance, and every sentence with a customer or an amount.", "**Correction log.** When the same mistake shows up twice, fix the step that makes it."],
      basis: "sample",
      s: "leidos_job"
    },

    // ------------------------------------------------------------ what you can leave out
    {
      id: "leaveout",
      group: "end",
      imp: "less",
      title: "What to keep short, and what you can leave out",
      terms: ["on-target-earnings"],
      what: "Some subjects look important for these jobs but rarely come up in the interviews we read. For most of them, learn the words and the logic, and keep them short. Two can be left out.",
      table: {
        head: ["Subject", "Tag", "Why"],
        rows: [
          ["Commission math", "Less important", "0 of 21 descriptions. It shows up only in Excel practice questions and exercises [[count]], and in 0 of 51 rows of the later question bank [[qb4_bank]]"],
          ["Clay, LeanData, Gong, Clari and Tableau, for sales operations", "Less important", "Named in none of the 3 postings and none of the 21 descriptions [[count]]. For GTM engineers, Clay is More important: see the topic Enrichment, signals, scoring and routing [[gtmcount qb4_bank]]"],
          ["Salesforce limits and product trivia", "Less important", "No sales operations report asks for them, but a prep site's list for Salesforce solutions architects asks about governor limits [[qb4_prepfully]]. Know the few in the topic Bulk changes without breaking production"],
          ["A take-home for Leidos", "Less important", "0 of 4 reports and 0 of 8 postings mention one [[count]]. The 3 Leidos rows in the later bank are behavioral: a time you failed, why Leidos, and a difficult stakeholder [[qb4_bank]]"],
          ["Writing or pricing proposals", "Can skip", "Proposal and pricing teams do it. The Leidos posting doesn't list it, and a capture analyst posting names Pricing and Proposals as teams the analyst works with [[leidos_job capture_job]]"],
          ["The security clearance process", "Can skip", "The Leidos growth operations posting needs no clearance [[leidos_job]]"]
        ]
      },
      why: "Four rows have no interview report in our counts: 0 of 21 process descriptions [[count]], and 0 of 51 GTM and operations rows in the 2026-12-23 question bank (research note 45) ask about commission math, OTE, Salesforce limits or a Leidos take-home. [[qb4_bank]] No report is not proof that a round never asks, so they are Less important, not Can skip. The last two rows are Can skip, because the postings give the work to other teams or don't need it. If a recruiter names one, it moves up.",
      breaks: ["Spending an evening on commission formulas while the case and its walkthrough go unpracticed."],
      checks: [
        "Know the words only: OTE is on-target earnings, the pay at 100% of quota. An accelerator pays a higher rate above quota. A clawback takes back commission already paid, for example when the money is not collected or a signed contract changes, such as an early cancellation. [[varicent]]",
        "If the posting names a tool, read its overview page and stop there."
      ],
      q: "\"What does OTE mean, and why does sales operations care?\"",
      a: "OTE means on-target earnings: what a seller earns in a year at exactly 100% of quota, base pay plus variable pay. How much of it is variable differs by role and company, so ask. Sales operations cares because the plan has to fit the quota. If quotas are set too high, few people reach them, and good sellers leave. If they're too low, the company pays a lot for sales it would have made anyway. Operations often runs the numbers behind that: how many people reach quota, how much the plan costs at different outcomes, and whether accelerators above quota and clawbacks for early cancellations work as intended. For an analyst interview, I'd know these words and the logic, and leave the detailed commission math to the job itself.",
      short: "OTE is on-target earnings: what a seller earns in a year at exactly 100% of quota, base pay plus variable pay. Sales operations cares because the pay plan has to fit the quota. If the quota is too high, few people reach it and good sellers leave; if it's too low, the company pays a lot for sales it would have made anyway. Operations often checks how many reach quota and what the plan costs.",
      points: ["**The meaning.** What a seller earns in a year at 100% of quota: base plus variable pay.", "**Quota too high.** Few people reach it, and good sellers leave.", "**Quota too low.** The company pays a lot for sales it would have made anyway.", "**What operations checks.** How many reach quota, and what the plan costs at different outcomes.", "**Two more words.** An accelerator pays a higher rate above quota; a clawback takes back commission already paid."],
      basis: "know",
      s: "varicent count"
    }
  ];
})();
