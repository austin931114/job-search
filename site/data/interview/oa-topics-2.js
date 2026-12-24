// Online tests and screens guide, part 3b: speed reasoning and Excel tests, personality and game tests, and recorded
// video and AI interviewers. Every practice item is original. None is an employer's test question.
(function () {
  var G = window.INTERVIEW.oa;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ speed reasoning and Excel tests
    {
      id: "ccat",
      group: "speed",
      imp: "more",
      title: "Criteria CCAT and its shorter forms",
      terms: ["cognitive-aptitude-test", "percentile-score", "norm-group", "adaptive-test"],
      what: "The Criteria Cognitive Aptitude Test (CCAT) gives 50 questions in 15 minutes: verbal, math and logic, and spatial items, mixed, with no calculator. A wrong answer costs nothing, and almost nobody finishes. Criteria also sells shorter and newer forms.",
      table: {
        head: ["Test", "Items and time", "What to know"],
        rows: [
          ["CCAT", "50 in 15 minutes, about 18 seconds each", "The median is 24 right, fewer than 1% answer all 50, and wrong answers carry no penalty [[ccat_prep ccat_brief]]"],
          ["UCAT", "40 in 20 minutes, about 30 seconds each", "No verbal part [[ucat]]"],
          ["CTRS Express (June 2025)", "12 adaptive items, about 5 minutes", "Up to 60 seconds an item. Difficulty follows your answers [[ctrs]]"],
          ["Cognify", "3 games, about 10 minutes", "Scoring looks at more than right answers [[cognify]]"]
        ]
      },
      why: "Sovos's privacy notice names Criteria, the maker of the CCAT, in its section on applicant data sent abroad, without naming a test [[sovos_privacy]]. An April 2026 applicant describes about 30 minutes of aptitude and personality questions that could not be paused, then a recorded video interview (a candidate report) [[sovos_gd]]. In 2024 Coinbase described a test of about 30 minutes on cognitive ability and culture fit, with stages that vary by role and no vendor named [[cb_blog]]; a prep site describes 50 questions in 15 minutes, the CCAT's format [[cb_prepfully]].",
      more: [
        "**What a score means.** Criteria's norm group of 106,740 adults has a median of 24 right and a standard deviation of 7 [[ccat_brief]]. With a normal spread, 31 right sits near the 84th percentile and 35 near the 94th. That is arithmetic, not a Criteria table. Criteria's sample report suggests a range for each of 42 job families, such as 20 to 50 for IT Support and for Software Development, 22 to 50 for Analyst and for Engineering, and 24 to 50 for Data Analytics and Statistics. Employers can set their own [[crit_sample ccat_guide]].",
        "**Practice pays a little.** A review of 50 studies found an average gain of 0.26 standard deviations when people retook a cognitive test [[hausknecht]]. At the CCAT's spread that is about 2 points, so drill the item types at the real pace.",
        "**The rules.** There are no restarts, and only the employer can send a new link [[ccat_faq crit_kit]]. Criteria publishes no waiting time before a retake. Its sample emails include a retake link that an employer sends after an Invalid Result, and an older Criteria post (2014) suggests that employers confirm a remote score with an onsite retest on a different version [[crit_kit crit_trust]]. A run that is very fast and has no errors is marked an Invalid Result, which Criteria reads as a sign that you have seen that version before; a separate Candidate Integrity section flags signs of outside help [[ccat_guide]]. Employers can switch on AI proctoring, and you are told before you start. Results are not shared between companies. [[crit_proctor ccat_faq]]",
        "**If the connection drops.** Criteria's sample invitations say a test can't be stopped or restarted once begun. To continue after a drop, open ondemandassessment.com and enter your Event ID. Criteria doesn't say whether the clock stops meanwhile. [[crit_kit ccat_faq]]",
        "**Aptitude and personality together.** Criteria advises employers to pair an aptitude test with a personality test and keep the total under 40 to 45 minutes. Its sample invitation for that pair says 20 to 30 minutes, with an untimed personality part of about 10. That fits the April 2026 Sovos report. [[crit_kit crit_types]]"
      ],
      breaks: [
        "Lingering on a hard item while easy ones wait.",
        "Reaching for a calculator, which the CCAT doesn't allow.",
        "Counting on a restart. Criteria allows none.",
        "Taking it on a phone. Criteria says any device works, but small drawings in spatial items are easier to read on a computer."
      ],
      checks: [
        "Answer every item. A blank always loses to a guess.",
        "Cap each item. Criteria advises about a minute at most before an educated guess [[ccat_prep]], and the real pace is 18 seconds, so move on after about 20.",
        "Don't plan to finish. Aim for a steady pace and an answer on every item you reach.",
        "Drill the verbal items first: analogies, word meanings and sentence completion. For an engineer these are the likelier limit, not the math.",
        "Start with Criteria's own practice questions, then do timed mixed sets of 50 in 15 minutes."
      ],
      next: [
        { q: "The invitation says Criteria but not which test?", a: "Ask the recruiter. A CCAT, a UCAT and a game test need different practice." }
      ],
      q: "Which word is most nearly the opposite of LENIENT: tolerant, strict, generous or quiet? Then say how long it should take, and what you do if you are unsure.",
      a: "Strict. Lenient means easygoing about rules or punishment, so the opposite is holding firmly to the rules. Tolerant is close to a synonym, generous often goes with lenient but isn't its opposite, and quiet is unrelated. It should take about 5 to 8 seconds: I define the stem word in my head in two or three words, then look for the option that reverses it. If I'm torn between two options, I pick the one that reverses the meaning most directly and move on, because the CCAT gives no penalty for a wrong answer and an average of 18 seconds an item leaves no room to linger. The seconds I save go to the word problems and the spatial items, which take longer.",
      short: "Strict. Lenient means easygoing about rules or punishment, so the opposite is holding firmly to the rules. It should take about 5 to 8 seconds: I define the word in my head, then look for the option that reverses it. If I'm unsure, I pick the one that reverses the meaning most directly and move on, because the CCAT gives no penalty for a wrong answer.",
      points: ["**Strict.** Lenient means easygoing about rules, so the opposite holds firmly to them.", "**The traps.** Tolerant is close to a synonym, and generous often goes with lenient.", "**The method.** Define the word in two or three words, then look for the option that reverses it.", "**5 to 8 seconds.** The average is 18, and the seconds you save go to word problems and spatial items.", "**Unsure.** Pick the most direct reversal and move on, because a wrong answer costs nothing."],
      basis: "know",
      s: "ccat_prep"
    },
    {
      id: "picog",
      group: "speed",
      imp: "more",
      title: "PI Cognitive Assessment: 50 items in 12 minutes",
      terms: ["cognitive-aptitude-test", "percentile-score"],
      what: "The Predictive Index (PI) Cognitive Assessment gives 50 multiple-choice items in 12 minutes, about 14 seconds each, mixing verbal, numerical and abstract reasoning [[pi_cog]]. Only right answers count, so a blank always loses to a guess [[pi_score]].",
      table: {
        head: ["Part", "What PI says"],
        rows: [
          ["Items and time", "50 in 12 minutes. With extra time as an accommodation, the employer can give time and a half or double time, 18 or 24 minutes [[pi_cog pi_score pi_send]]"],
          ["Scoring", "Only right answers count, on a scale of 100 to 450 [[pi_score]]. Since May 2026 employers can show your fit to the job as a number out of 10 and filter by a minimum [[pi_may26]]"],
          ["Attempts", "One by default. The employer can send it again, up to 2 more times. An invitation left unstarted until it expires, or started and not finished, uses an attempt [[pi_attempts pi_cog]]"],
          ["Moving around", "The official sample and PI's 2019 guide for employers show five items a page with Previous and Next buttons, so you can go back. PI's current pages don't say [[pi_sample pi_admin2019]]"],
          ["Official practice", "A 20-item sample in 4 minutes 48 seconds, the real pace, in one sitting and with no score to compare [[pi_sample]]"]
        ]
      },
      why: "Keeper makes this More important. A March 2025 candidate report, 1 of 6 Keeper reports, describes an adjective list and then a timed test of about 50 questions right after the HR screen. The candidate finished about half, and says a fail removes you from every Keeper opening [[keeper_gd]]. A prep site says Keeper uses PI [[keeper_dataford]], and Keeper's posting mentions assessment providers without naming one [[keeper_job]]. So PI is likely but not confirmed.",
      more: [
        "**The adjective list is PI too.** PI's Behavioral Assessment shows the same 86 adjectives twice and is untimed. The topic \"Personality questionnaires: answer the same way each time\" covers it. [[pi_beh]]",
        "**Ask first.** Ask the recruiter which test follows the HR screen, how long it is, and whether a fail affects other openings. One report is thin evidence."
      ],
      breaks: [
        "Leaving items blank at the end. Only right answers count, so a guess can only help.",
        "Opening the link to look and closing it. That uses your attempt.",
        "Spending 40 seconds on one hard item while easy ones wait.",
        "Skipping the official sample, which shows the real pace and the page layout."
      ],
      checks: [
        "Take PI's 20-item sample first, on the computer you'll use. [[pi_sample]]",
        "Drill mixed sets of 50 items in 12 minutes: verbal, number and pattern items.",
        "Skip an item that takes more than about 20 seconds, and come back to it if time allows.",
        "In the last 30 seconds, put an answer on every item you haven't reached.",
        "Start only when you have 15 quiet minutes and a steady connection."
      ],
      q: "You're 9 minutes into a PI Cognitive Assessment and have just reached item 30, with two hard items skipped. How do you spend the last 3 minutes?",
      a: "Three minutes for 20 items is 9 seconds each, so I won't solve them all, and I change the goal from finishing to banking the most right answers. Only right answers count and a wrong one costs nothing, so a blank is the only real loss. First I move through the remaining items and answer the quick ones: word meanings, simple number patterns and short sums. Anything that needs more than about 15 seconds gets my best guess, and I move on rather than leave it blank. With about 30 seconds left I stop solving and make sure every item has an answer, including the two I skipped, using Previous and Next if the test shows them. I don't spend the last minute on one hard item, because the same minute answers three or four easy ones. And I don't count on a retake: PI gives one attempt unless the employer sends another.",
      short: "Three minutes for 20 items is 9 seconds each, so I stop trying to finish and bank the most right answers. I answer the quick items first, and anything that needs more than about 15 seconds gets my best guess. With about 30 seconds left, I make sure every item has an answer, including the two I skipped, because only right answers count and a wrong one costs nothing.",
      points: ["**Do the math.** Three minutes for 20 items is 9 seconds each, so you won't solve them all.", "**Quick ones first.** Word meanings, simple number patterns and short sums.", "**Cap the rest.** Anything over about 15 seconds gets your best guess, not a blank.", "**Last 30 seconds.** Put an answer on every item, including the two you skipped.", "**No retake.** PI gives one attempt unless the employer sends another."],
      basis: "know",
      next: [
        { q: "You only want a look at the test first?", a: "Take PI's official 20-item sample instead, because opening the real link and closing it uses your attempt [[pi_sample pi_cog]]. An invitation that expires unstarted uses one too [[pi_cog]], so start it when you have 15 quiet minutes." },
        { q: "Can you go back to a skipped item?", a: "Probably: the official sample and PI's 2019 guide for employers show Previous and Next buttons, with five items a page [[pi_sample pi_admin2019]]. PI's current pages don't say, so leave a guess on any item you pass." },
        { q: "You need extra time?", a: "Ask for it as an accommodation: the employer can give time and a half or double time, 18 or 24 minutes [[pi_cog pi_score pi_send]]." }
      ],
      s: "pi_score pi_attempts"
    },
    {
      id: "wonderlic",
      group: "speed",
      imp: "less",
      title: "Wonderlic Select: 50 items in 12 minutes, then a long survey",
      terms: ["cognitive-aptitude-test", "percentile-score"],
      what: "Wonderlic Select starts with a cognitive part of 50 items in 12 minutes, about 14 seconds each, that gets harder as you go. Untimed motivation and personality parts follow. Wonderlic weighs each item by its difficulty and by the effect of guessing, and advises making your best guess and moving on.",
      table: {
        head: ["Part", "What Wonderlic says"],
        rows: [
          ["Items and time", "Cognitive part: 50 in 12 minutes. Then untimed motivation (58 items) and personality (150 items) parts, about 35 minutes in all [[wl_faq]]"],
          ["Scoring", "No pass mark. Difficulty rises as you go. Each item is weighed by difficulty and the effect of guessing [[wl_cog]]"],
          ["The link", "Active for up to 14 days, and the employer can turn it off sooner [[wl_faq]]"],
          ["Official practice", "5 free questions in 72 seconds [[wl_takers]]"]
        ]
      },
      why: "No employer in your tracker names Wonderlic. The habits are the ones in the topics \"Criteria CCAT and its shorter forms\" and \"PI Cognitive Assessment: 50 items in 12 minutes\", so practice there covers most of this.",
      more: [
        "**Guess, don't skip.** Wonderlic advises a best guess and moving on, and advises against skipping an item to come back to it [[wl_takers wl_faq]]. Its official sample says that guessing isn't likely to improve your score, but that you should mark your best choice when you think you know the answer [[wl_sample]]. So don't click blindly at the end.",
        "**Bank the early items.** The first items are the easiest, so answer them fast. The classic Wonderlic average is about 20 right [[wl_takers]]."
      ],
      breaks: [
        "Letting the link lapse. It stays active for up to 14 days, or less if the employer turns it off.",
        "Skipping items to come back to later.",
        "Lingering on the early, easy items.",
        "Racing through the survey parts, which are untimed."
      ],
      checks: [
        "Ask which test it is: Wonderlic, PI or a Criteria test.",
        "Take the official sample on the same computer.",
        "Drill sets of 50 items in 12 minutes.",
        "Move fast through the early items, and give a best guess on any item you can't solve in about 20 seconds."
      ],
      q: "A backup job copies 18 gigabytes in 4 minutes. At the same rate, how many minutes does it take to copy 45 gigabytes? Say the fast method and how long it should take.",
      a: "10 minutes. The fast way is to compare the sizes instead of finding the rate: 45 is 2.5 times 18, because twice 18 is 36, half of 18 is 9, and 36 plus 9 is 45. So the time is 2.5 times 4 minutes, which is 10. The other way is the rate: 18 divided by 4 is 4.5 gigabytes a minute, and 45 divided by 4.5 is 10. Either takes about 10 to 12 seconds in my head, since these tests allow no calculator. I also check the size of the answer: 45 is between twice and three times 18, so the time must be between 8 and 12 minutes, and a result like 1 or 100 tells me at once that I slipped a decimal. If two options are close, I multiply back to check the one I picked, which takes two seconds.",
      short: "10 minutes. The fast way is to compare the sizes: 45 is 2.5 times 18, so the time is 2.5 times 4 minutes, which is 10. It takes about 10 to 12 seconds in my head. I also check the size of the answer: 45 is between twice and three times 18, so the time must be between 8 and 12 minutes.",
      points: ["**10 minutes.** 45 is 2.5 times 18, and 2.5 times 4 is 10.", "**The fast method.** Compare the sizes instead of finding the rate.", "**The other way.** 18 divided by 4 is 4.5 gigabytes a minute, and 45 divided by 4.5 is 10.", "**10 to 12 seconds.** Do it in your head, because these tests allow no calculator.", "**Check the size.** Between twice and three times 18 means between 8 and 12 minutes."],
      basis: "know",
      next: [
        { q: "An item takes more than 20 seconds?", a: "Give your best guess and move on, and don't plan to come back: that's Wonderlic's own advice [[wl_takers wl_faq]]. Don't click blindly at the end, though, because its official sample says that guessing isn't likely to improve your score [[wl_sample]]." },
        { q: "You'd like to put it off?", a: "Not for long: the link stays active for up to 14 days, and the employer can turn it off sooner [[wl_faq]]. First take the official practice, 5 questions in 72 seconds, on the same computer [[wl_takers]]." },
        { q: "The timed part ends, but more questions come?", a: "Those are the motivation and personality parts, 58 and 150 items, and they are untimed. Don't race through them: the whole test takes about 35 minutes [[wl_faq]]." }
      ],
      s: "wl_cog wl_faq"
    },
    {
      id: "shl",
      group: "speed",
      imp: "less",
      title: "SHL Verify: adaptive reasoning tests",
      terms: ["adaptive-test"],
      what: "SHL's Verify tests are adaptive: the next item depends on your last answer. The Interactive versions use hands-on item types, give partial credit and can be proctored remotely [[shl_vin_cat]]. They give more time per item than the CCAT, 67 to 108 seconds.",
      table: {
        head: ["Test", "Items", "Time", "Per item"],
        rows: [
          ["Verify G+, standard", "30", "36 minutes", "72 seconds [[shl_gplus]]"],
          ["Verify Interactive G+", "Up to 24", "36 minutes", "90 seconds [[shl_vig]]"],
          ["Verify Interactive Numerical", "Up to 10", "18 minutes", "108 seconds [[shl_vin]]"],
          ["Verify Interactive Inductive", "Up to 15", "18 minutes", "72 seconds [[shl_vii]]"],
          ["Verify Deductive", "Up to 18, plus a verification test", "20 minutes", "67 seconds [[shl_ded]]"]
        ]
      },
      why: "No employer in your tracker is known to use SHL Verify. Read this if an invitation names SHL.",
      more: [
        "**Practice the exact style.** SHL has 28 free practice tests, including an Excel 365 simulation and a work simulation with an AI helper. Practice the style that the invitation names, interactive or standard. [[shl_practice]]",
        "**A deductive score can be checked.** An employer can add a verification test after the Deductive test. [[shl_ded]]",
        "**You can hide the timer.** Since June 2026 SHL lets candidates hide the clock. If you do, check it every few items. [[shl_notes]]"
      ],
      breaks: [
        "Practicing the standard style when the invitation says interactive, or the reverse.",
        "An outdated browser.",
        "A simulation that needs a computer, attempted on a phone.",
        "Skipping the examples before the timed part, then losing time on the item types."
      ],
      checks: [
        "Read the instructions and do the examples before the timed part starts. [[shl_advice]]",
        "Budget 67 to 108 seconds an item, by test.",
        "Check the clock every few items, even if you hide it.",
        "Use SHL's free practice in the same style.",
        "Take it on a computer, not a phone."
      ],
      q: "All the analysts on a team know SQL. Some people who know SQL also know Spark. Dana is an analyst on the team. Which must be true: Dana knows Spark, Dana knows SQL, Dana doesn't know Spark, or nobody on the team knows Spark?",
      a: "Only \"Dana knows SQL\" must be true. The first statement puts every analyst on the team inside the group that knows SQL, and Dana is one of them. The second says only that some SQL users know Spark, not which ones, so Dana may or may not know Spark. That rules out the two options about Dana and Spark, which both claim more than the facts give. \"Nobody on the team knows Spark\" isn't forced either: the facts allow it but don't require it. The quick method is to ask of each option whether some case fits every statement but makes the option false. If one does, the option doesn't have to be true. With practice this takes 20 to 30 seconds, well inside SHL's 67 seconds per deductive item.",
      short: "Only \"Dana knows SQL\" must be true, because every analyst on the team knows SQL and Dana is one of them. The second statement says only that some SQL users know Spark, not which ones, so Dana may or may not know it. The quick method is to ask of each option whether some case fits every statement but makes the option false. With practice this takes 20 to 30 seconds.",
      points: ["**Dana knows SQL.** Every analyst on the team does, and Dana is one of them.", "**Some, not all.** Some SQL users know Spark, but the facts don't say which ones.", "**Allowed, not forced.** \"Nobody on the team knows Spark\" fits the facts, but they don't require it.", "**The method.** Look for a case that fits every statement but makes the option false.", "**The time.** 20 to 30 seconds with practice, inside SHL's 67 seconds per deductive item."],
      basis: "know",
      next: [
        { q: "The invitation says only SHL?", a: "Ask which test it is, and whether the style is interactive or standard. Then take SHL's free practice tests in that style [[shl_practice]], and do the examples before the timed part starts [[shl_advice]]." },
        { q: "The timer makes you nervous?", a: "You can hide it: SHL has let candidates hide the clock since June 2026 [[shl_notes]]. Then check it every few items, against the 67 to 108 seconds an item that your test allows." },
        { q: "Another test follows the Deductive one?", a: "That's the verification test, which an employer can add to check your deductive score [[shl_ded]]. Read its instructions before you start, as with any timed part [[shl_advice]]." }
      ],
      s: "shl_ded"
    },
    {
      id: "excel",
      group: "speed",
      imp: "less",
      title: "Excel tests: simulations and multiple choice",
      terms: ["partial-credit", "xlookup", "pivot"],
      what: "Excel tests come in two forms. A simulation runs in a working copy of Excel and counts a task only if it's finished exactly as asked. A multiple-choice test asks what a formula or a feature does. Both reward the same short list of skills.",
      table: {
        head: ["Test", "Format", "What to know"],
        rows: [
          ["Kenexa Excel tests, delivered by SHL", "A full Excel simulation at Normal User or Power User level, timed or untimed. The timed Excel 2010 Normal User test allows 45 minutes", "Most shortcuts work, and a task counts only if done correctly [[kx_catalog shl_ibm shl_kx]]"],
          ["SHL Excel 365", "A newer simulation, among SHL's practice tests [[shl_practice]]", "Listed next to the Kenexa catalog, which SHL still sells [[shl_excel shl_kx]]"],
          ["IKM", "Adaptive multiple choice, 5 options with up to 3 correct", "Partial credit, and badly wrong answers lose substantial credit [[ikm]]"],
          ["TestGorilla", "Excel General 12 minutes (worksheet basics, VLOOKUP, SUMIF), Advanced 10 minutes, a Google Sheets simulation 60 minutes [[tg_excel tg_excel_adv tg_sheets]]", "No going back, and a skip counts as wrong [[tg_guide]]"],
          ["Criteria Excel 365", "12 questions in about 5 minutes, or 3 simulations plus 12 questions in about 7", "Scored 1 to 20 [[crit_excel]]"]
        ]
      },
      why: "No employer in your tracker is known to use these vendors. Excel skill still gets checked: Lumen names Excel among the skills its Vervoe test checks [[lumen_faq]], a March 2026 Leidos financial analyst report describes an Excel question [[cards]], and Fairfax data postings ask you to rate your Excel level against set descriptions [[ffx_data]].",
      more: [
        "**One study list covers them all:** XLOOKUP and INDEX with MATCH, SUMIFS, nested IF, text and date functions, data cleaning, PivotTables and pivot charts, conditional formatting, data validation, sorting and filtering, Power Query, and basic macros. The Excel subject on this site teaches the formulas.",
        "**IKM rewards honest doubt.** A question can have up to three right options. Add an option only when you have a reason: IKM says badly wrong answers lose substantial credit, while slightly wrong ones that show some understanding lose less [[ikm]]. A prep site describes 30 to 50 questions in 30 to 60 minutes, with no skipping and no going back [[wikijob_ikm]]."
      ],
      breaks: [
        "Trial and error inside a simulation.",
        "A task done almost as asked. Partial work scores nothing.",
        "Skipping on TestGorilla, where a skip counts as wrong.",
        "Not checking the Excel version before starting."
      ],
      checks: [
        "Finish each simulation task exactly as worded.",
        "Use the fastest method you know. Shortcuts are supported and not penalized.",
        "In IKM, add an option only when you have a reason for it.",
        "Check the Excel version and whether the test is timed.",
        "Drill the study list until each item takes under a minute."
      ],
      q: "Column A holds regions, column B months as text, and column C sales. Write one formula for the total sales of the East region in March, and say why it beats filtering by hand in a simulation.",
      a: "=SUMIFS(C:C, A:A, \"East\", B:B, \"March\"). SUMIFS takes the column to add first, then pairs of a column and a condition, and adds only the rows where every condition holds. In a simulation it beats filtering and adding by hand for three reasons. First, the task usually checks the cell, and a typed total from a manual sum may not count as finishing the task as asked. Second, the formula updates if the data changes. Third, it's faster: one formula instead of two filters, a selection and a sum. If the months were real dates instead of text, I'd use two date conditions, \">=\"&DATE(2026,3,1) and \"<\"&DATE(2026,4,1), because a date never equals the word March.",
      short: "`=SUMIFS(C:C, A:A, \"East\", B:B, \"March\")`: the column to add first, then pairs of a column and a condition. In a simulation it beats filtering by hand for three reasons. The task usually checks the cell, where a typed total may not count; the formula updates if the data changes; and one formula is faster than two filters, a selection and a sum.",
      points: ["**The formula.** `=SUMIFS(C:C, A:A, \"East\", B:B, \"March\")` adds only the rows where both conditions hold.", "**Argument order.** The column to add comes first, then pairs of a column and a condition.", "**The cell counts.** The task usually checks it, and a typed total may not count as finishing the task.", "**Live and faster.** It updates if the data changes, and replaces two filters, a selection and a sum.", "**Real dates.** Use two date conditions, because a date never equals the word March."],
      basis: "know",
      next: [
        { q: "How does a simulation score a task?", a: "It counts only if it's done exactly as worded, and partial work scores nothing [[kx_catalog shl_ibm shl_kx]]. So avoid trial and error, and use the fastest method you know: most shortcuts work." },
        { q: "It's multiple choice, and you're unsure?", a: "It depends on the test: guess on TestGorilla, but on IKM add an option only when you have a reason. TestGorilla has no going back and counts a skip as wrong [[tg_guide]]. IKM can have up to three right options, and badly wrong answers lose substantial credit [[ikm]]." },
        { q: "You don't know which Excel it runs?", a: "Check the version, and whether the test is timed, before you start. Kenexa's timed Excel 2010 test for normal users allows 45 minutes [[kx_catalog shl_ibm shl_kx]], and SHL also has a newer Excel 365 simulation among its practice tests [[shl_practice]]." }
      ],
      s: "kx_catalog crit_excel"
    },

    // ------------------------------------------------------------ personality, work style and game tests
    {
      id: "amazon",
      group: "self",
      imp: "more",
      title: "Amazon's work style survey and work simulation",
      terms: ["work-style-assessment", "work-sample-simulation"],
      what: "AWS says its online assessments can include a Work Style Assessment of 10 to 20 minutes and a work sample simulation of 20 to 60 minutes, which may include decisions based on its 16 Leadership Principles. How many you get depends on the role [[aws_hire amazon_lp]]. For a support job in Taipei, a March 2025 candidate also describes multiple-choice theory questions on the areas they chose [[aws_test]].",
      table: {
        head: ["Part", "What it is", "How to handle it"],
        rows: [
          ["Work Style Assessment", "10 to 20 minutes of statements about how you work [[aws_hire]]", "Answer from real behavior, and the same way each time a theme comes back"],
          ["Work sample simulation", "20 to 60 minutes of messages, data and choices in a made-up workday [[aws_hire]]", "Read every message and attachment before acting. Choose what helps the customer and keeps the right people informed"],
          ["Technical profiles, in some roles", "Multiple choice on the areas you pick, in a candidate report [[aws_test]]", "Pick only areas you can go deep in, and set the depth from AWS's own lists [[aws_skills dea_guide]]"]
        ]
      },
      why: "Your Associate Delivery Consultant, AI/ML application at AWS is live, and AWS's general description lists both parts, though the number depends on the role, and only 2 of 9 ProServe candidate reports in an earlier note mentioned an online test. [[aws_hire coverage_fde]]",
      more: [
        "**AI tools.** Amazon asks candidates to confirm that they won't use unauthorized tools in interviews or assessments [[nbc_amazon]]. In January 2026 Amazon said that it had reimagined its software engineer test so that candidates can work with an AI assistant. It gave no start date, and no page says that the support or consultant tests have one [[amazon_ai]].",
        "**The formats Amazon lists:** a written exercise, a HackerRank assessment, the Workstyle Assessment and the SDE II online assessment. It ties HackerRank and the SDE test to software development engineer roles, and HireVue to some roles in Europe, the Middle East and Africa. [[amazon_faq]]",
        "**Set the depth from AWS's own lists.** For support profiles, the Cloud Support Associate skills map. For data profiles, the four domains of the Data Engineer Associate exam, weighted 34, 26, 22 and 18 percent. [[aws_skills dea_guide]]"
      ],
      breaks: [
        "Answering the survey to look ideal instead of consistent.",
        "Choosing broad profiles that you can't go deep in.",
        "Acting on the first message in the simulation before reading the rest.",
        "Assuming the software engineer test's AI rule carries over."
      ],
      checks: [
        "Do the Work styles drill on this site until your answers are steady.",
        "Map each Leadership Principle to one true story.",
        "In the simulation, read everything first, then act in order of customer impact.",
        "Pick profiles you can go deep in, and study from AWS's own lists.",
        "Take it alone, with no AI tool."
      ],
      q: "In a work simulation, your queue shows a customer whose production dashboard has been blank for an hour, a teammate asking for a review of their documentation, and a manager asking for a weekly report due tomorrow. What do you do first, and what do you send?",
      a: "The customer with the blank production dashboard comes first, because they're blocked right now and the other two can wait a few hours. I'd check the facts the simulation gives, such as the status page or the logs, and then reply to the customer within minutes: I'm on it, here is what I know, and here is when you'll hear from me next. If the cause is beyond my access, I escalate to the right team with what I found, so they don't start over. Then I tell my manager that the weekly report may slip by a few hours because of a live customer issue, which is better than missing it silently. The documentation review comes last, and I tell my teammate when I'll get to it. That's the pattern these items reward: the customer first, facts before action, and the right people kept informed.",
      short: "The customer with the blank production dashboard comes first, because they're blocked right now and the other two can wait. I check the facts that the simulation gives, then reply within minutes: I'm on it, here is what I know, and here is when you'll hear from me next. Then I tell my manager that the report may slip a few hours. The review comes last, and I tell my teammate when.",
      points: ["**Customer first.** They're blocked right now, and the other two can wait a few hours.", "**Facts before action.** Check what the simulation gives, such as the status page or the logs.", "**The reply.** I'm on it, here is what I know, and here is when you'll hear from me next.", "**Escalate with facts.** If the cause is beyond your access, send the right team what you found.", "**Tell the others.** Warn the manager that the report may slip, and tell the teammate when you'll review."],
      basis: "know",
      next: [
        { q: "The survey comes back to the same theme?", a: "Answer the way you really work, and the same way each time the theme comes back. Answering to look ideal instead of consistent is how people lose points." },
        { q: "May you use an AI tool?", a: "No: Amazon asks candidates to confirm that they won't use unauthorized tools in interviews or assessments [[nbc_amazon]]. Its reimagined software engineer test lets candidates work with an AI assistant, but no page says that the support or consultant tests have one [[amazon_ai]]." },
        { q: "The test lets you choose technical profiles?", a: "Pick only areas you can go deep in, and set the depth from AWS's own lists. For support that's the Cloud Support Associate skills map, and for data the four domains of the Data Engineer Associate exam [[aws_skills dea_guide]]." }
      ],
      s: "aws_hire amazon_lp"
    },
    {
      id: "personality",
      group: "self",
      imp: "less",
      title: "Personality questionnaires: answer the same way each time",
      terms: ["forced-choice", "percentile-score", "norm-group"],
      see: "se#t-assessment",
      what: "Personality questionnaires have no right answers and usually no timer. They map your answers to the traits a job needs, and they look for answers that don't hang together. Being consistent counts for more than looking ideal.",
      table: {
        head: ["Test", "Format and time", "How it is read"],
        rows: [
          ["Hogan HPI, HDS and MVPI", "15 to 20 minutes each, no time limit stated, and answers save as you go, so you can stop and resume [[hogan_faq]]", "Percentiles against a job profile. In a 2016 sample, the minimums sat at the 10th or 15th percentile on a few scales, and only the top fit tier capped 3 of the 11 risk scales near the 90th [[hogan_sample]]"],
          ["PI Behavioral", "The same 86 adjectives twice, at least 6 picks each time, about 6 minutes, untimed [[pi_beh]]", "Since 2026-05-05 employers can show fit as a number out of 10 and filter by it. The test itself did not change [[pi_may26]]"],
          ["SHL OPQ32r", "104 blocks of 3 statements to rank, 15 to 25 minutes [[shl_opq shl_opq_ex]]", "Your preferences relative to each other, mapped to job competencies [[shl_opq]]"],
          ["Criteria EPP", "140 prompts [[crit_types]], about 10 minutes, 12 traits [[crit_epp]]", "Fit to a job family"]
        ]
      },
      why: "One Keeper report describes an adjective list, which matches PI Behavioral, and a prep site names PI [[keeper_gd keeper_dataford]]. Sovos names Criteria, which sells the EPP, and an April 2026 applicant describes a personality part [[sovos_privacy sovos_gd]]. Freestar's application asked about the Culture Index Survey, and Shopify candidates report a personality test [[cards]]. No employer's own page names the test it uses.",
      more: [
        "**Faking shows up as a pattern.** Real applicants who retook a personality test after a rejection barely changed: at most 5.2% improved on any scale [[hogan2007]]. Among 32,311 applicants for retail manager jobs, extreme answers rose among internal applicants after a coaching rumor, a known pattern of faking [[landers2011]].",
        "**You don't need perfect scores.** In Hogan's 2016 sample, the minimums used no risk scale, only the top fit tier capped any risk scale, and 70% of a US sample met the minimums. [[hogan_sample]]"
      ],
      breaks: [
        "Answering similar items differently.",
        "Picking too few PI adjectives, or nearly all of them.",
        "Extreme answers on every item.",
        "Trying to decode single items. They are scored in groups."
      ],
      checks: [
        "Answer for how you behave at work, not at home.",
        "Answer honestly and consistently.",
        "Avoid blanket extremes.",
        "On PI, pick at least 6 adjectives but not nearly all: first how others expect you to act, then how you really are. [[pi_beh]]",
        "Take each item at face value and keep moving."
      ],
      q: "A forced-choice block asks you to rank three statements from most like you to least like you: I finish tasks ahead of schedule. I enjoy meeting new people. I stay calm when plans change. How do you choose, and why not rank by what the job wants?",
      a: "I rank them by what is true of me at work. For me that's staying calm when plans change, then finishing ahead of schedule, then enjoying meeting new people. A forced-choice block is meant to make its statements sound about equally good, and a test like SHL's OPQ32r reads my preferences relative to each other across 104 blocks, not one block at a time. If I guess what the job wants, I'll rank the same trait first in one block and last in another, and that inconsistency is what the scoring notices. The true order also matches my interviews, where the same traits come up in my stories. So I decide quickly, in about 10 seconds a block, and I don't go back to second-guess earlier blocks.",
      short: "I rank them by what is true of me at work: staying calm when plans change, then finishing ahead of schedule, then meeting new people. If I guess what the job wants, I'll rank the same trait first in one block and last in another, and the scoring notices that inconsistency. The true order also matches my interview stories. So I decide quickly, in about 10 seconds a block.",
      points: ["**What's true.** Rank by what is true of you at work, not by what the job wants.", "**Guessing shows.** If you rank for the job, the same trait ends up first in one block and last in another.", "**Read together.** SHL's OPQ32r compares your preferences across 104 blocks, not one block at a time.", "**Matches your stories.** The same traits come up in your interviews.", "**Decide quickly.** Take about 10 seconds a block, and don't go back to second-guess."],
      basis: "know",
      next: [
        { q: "Two items ask nearly the same thing?", a: "Answer both the same way, for how you behave at work. These questionnaires look for answers that don't hang together, so being consistent counts for more than looking ideal." },
        { q: "How much time do you have?", a: "Usually as much as you need, because most of these questionnaires have no timer. Expect about 6 minutes for PI Behavioral [[pi_beh]] and 15 to 25 for OPQ32r [[shl_opq shl_opq_ex]]. Each Hogan test takes 15 to 20 and saves your answers, so you can stop and resume [[hogan_faq]]." },
        { q: "Most adjectives on the PI list fit you?", a: "Pick at least 6 but not nearly all: first how others expect you to act, then how you really are [[pi_beh]]. Picking too few, or nearly all of them, is how people lose points here." }
      ],
      s: "shl_opq landers2011"
    },
    {
      id: "games",
      group: "self",
      imp: "less",
      title: "Game-based tests: Harver, pymetrics and others",
      terms: ["game-based-assessment", "bias-audit"],
      what: "Some employers use short browser games instead of a questionnaire. Trait games have no correct answer: they measure how you play, such as how you take risks or keep attention. Cognitive games measure speed and accuracy, like a timed test.",
      table: {
        head: ["Vendor", "What it is"],
        rows: [
          ["Harver, which absorbed pymetrics", "15 games in two sets: 11 core games covering 14 traits, and 4 cognitive games on quantitative reasoning and numerical agility, in a browser with no app [[harver_games]]"],
          ["Harver's results", "Tiers from do-not-recommend to highly recommend, with the 50th percentile as the line by default, in a 2025 audit summary. Employers can change the bands [[harver_audit]]"],
          ["HireVue games", "Adaptive, under 20 minutes each [[hv_games]]"]
        ]
      },
      why: "No employer in your tracker is known to use game tests. Read this if an invitation names one.",
      more: [
        "**Bias is still being measured.** A May 2026 study of 1,746 positions found adverse impact on Black applicants in 10.62% of them. Of the applicants who applied to 10 positions, the tool recommended rejecting 4% at every one. [[pym_paper fortune_harver]]",
        "**The first attempt is the one that counts.** Prep sites report a wait of about 330 days before a pymetrics retake [[mcc_pymetrics]]. HireVue says its games can't be tried in advance, so read the directions instead [[hv_games_blog]].",
        "**Accommodated versions exist.** Harver offers versions for color blindness, dyslexia and ADHD, and you choose one yourself, without disclosing a disability. For other needs, such as blindness, ask the recruiter before you start. [[harver_accom]]"
      ],
      breaks: [
        "Playing a trait game to look a certain way.",
        "A touchpad or a weak connection in reaction-time games.",
        "Resting in the middle of a game.",
        "Hunting for practice copies of HireVue's games."
      ],
      checks: [
        "Read each game's instructions and use its practice round.",
        "Play the trait games as you naturally would.",
        "Use a laptop with a mouse and a stable connection.",
        "Rest between games, not during one.",
        "Choose an accommodated version if you need one, and ask the recruiter for any other need."
      ],
      q: "A risk game pays a few cents for each pump of a balloon, and the balloon may pop and lose that round's money. What is it measuring, and how do you play it?",
      a: "It's measuring how I take risks and learn from feedback, not whether I win the most money, so there's no single right way to play. I play the way I actually make decisions at work: a few careful pumps at first to learn how the game behaves, an adjustment after a pop, and a steady approach instead of switching at random. Trying to look bold or careful usually backfires, because these games read patterns across many rounds, and a forced style tends to look inconsistent. What I can control is the setup: I read the instructions, use the practice round, play on a laptop with a mouse and a stable connection, and rest between games rather than during one. And because prep sites report that a retake may be about a year away, I treat the first attempt as the real one.",
      short: "It's measuring how I take risks and learn from feedback, not whether I win the most money. I play the way I make decisions at work: a few careful pumps first to learn the game, an adjustment after a pop, then a steady approach. I don't force a bold or careful style, because these games read patterns across many rounds. And I treat the first attempt as the real one.",
      points: ["**What it measures.** How you take risks and learn from feedback, not whether you win the most money.", "**Play your way.** A few careful pumps, an adjustment after a pop, then a steady approach.", "**No forced style.** These games read patterns across many rounds, and acting tends to look inconsistent.", "**Set up well.** Read the instructions, use the practice round, and play on a laptop with a mouse.", "**One real try.** Prep sites report that a retake may be about a year away."],
      basis: "know",
      next: [
        { q: "It's a cognitive game, not a trait game?", a: "Then work for speed and accuracy, as in a timed test. Trait games have no correct answer, but Harver's 4 cognitive games test quantitative reasoning and numerical agility [[harver_games]]." },
        { q: "You want to practice first?", a: "Use each game's own practice round, and don't hunt for copies. HireVue says its games can't be tried in advance, so read the directions instead [[hv_games_blog]]." },
        { q: "You need an accommodated version?", a: "At Harver you choose it yourself, without disclosing a disability: there are versions for color blindness, dyslexia and ADHD. For another need, such as blindness, ask the recruiter before you start [[harver_accom]]." }
      ],
      s: "harver_games mcc_pymetrics"
    },

    // ------------------------------------------------------------ recorded video and AI interviewers
    {
      id: "hirevue",
      group: "video",
      imp: "more",
      title: "HireVue: recorded answers scored from the transcript",
      terms: ["one-way-video-interview", "bias-audit", "accommodation-request"],
      what: "In a HireVue one-way interview you record answers to 5 to 8 questions on your own, in 20 to 30 minutes: plan for 45. Where AI scores it, it scores the transcript of what you say. Face, body, background and tone are left out. [[hv_faq hv_explain]]",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Time per answer", "Set by the employer: preparation from none to 5 minutes or unlimited, and retakes on or off [[hv_explain]]. In HireVue's own study, candidates used about 1 minute 45 seconds of a 3-minute limit [[liff]]"],
          ["Scoring", "Rev.ai turns speech into text. Then one of 19 competency models, built on RoBERTa, scores each answer on a 5-level scale, with an average correlation of 0.69 with expert raters. Short or unclear answers go to a person, and you can opt out of AI scoring [[hv_explain]]"],
          ["Fairness", "Models are retrained about yearly and must pass the four-fifths rule: no group's pass rate may fall below 80% of the highest group's [[hv_explain]]. The rule comes from the federal Uniform Guidelines of 1978, whose selection standards the EEOC voted on 2026-12-08 to rescind. The change starts 30 days after it appears in the Federal Register, which it had not by 2026-12-23 [[eeoc_ugesp fr_eeoc]]"],
          ["Proctoring", "HireVue already flags browser switching, pasting from AI tools and live AI answer writing. In November 2026 it added ID checks with a live face check, and IP and VPN signals. A flag goes to a person [[hv_fraud hv_cheat]]"],
          ["Retakes", "The employer's decision: retakes are a setting that it turns on or off [[hv_explain]]"]
        ]
      },
      why: "A recorded video comes first in 4 of 9 Hilton analyst reports, 3 of them naming HireVue [[hilton_gd hilton_gd2]]. UnitedHealth Group's own pages describe recorded answers of up to 3 minutes, which in most cases you can re-record up to 3 times, reviewed by a person [[uhg_hire uhg_video]]. Sovos lists a video step [[sovos_job]], and an April 2026 applicant describes a self-paced recorded video after its aptitude test (a candidate report) [[sovos_gd]].",
      more: [
        { title: "The shape of a 90-second answer", items: [
          "Situation, about 15 seconds: where, when, and what was at stake.",
          "Task, about 10 seconds: what you had to do.",
          "Action, about 45 seconds: two or three steps you took, with the tool or method named.",
          "Result, about 20 seconds: what changed, with a number, and what you learned."
        ] },
        "**Clean audio is part of the score.** HireVue reports a word error rate under 10% for US English, against 15 to 25% for other services it tested, and a transcription error goes straight into the score. [[hv_explain]]",
        "**What changed in 2025 and 2026.** Interview Insights in October 2025, and the purchase of Hireguide in March 2026 [[hv_insights hv_hireguide]]. In June 2026 an AI Interviewer: a two-way voice conversation, not a recording, that asks follow-ups and scores on a 1 to 5 rubric, a meets-or-not check or HireVue's competencies, with an opt-out and paths without AI [[hv_aiint_pr hv_aiint]]. In November 2026 the ID checks [[hv_fraud]].",
        "**Ask for feedback.** Employers can turn on HireVue's Candidate Feedback Report, and HireVue's sample email offers feedback on request, so ask the recruiter for it. [[hv_explain]]"
      ],
      breaks: [
        "Answers that are too short, which the AI doesn't score at all.",
        "Long silences, or reading a script.",
        "Spending retakes on small slips.",
        "Switching tabs or using AI tools.",
        "Asking for an accommodation after starting. In HireVue's sample notice the request button comes before the interview. [[hv_explain]]",
        "An ID check failing because the ID isn't at hand or a VPN is on."
      ],
      checks: [
        "Aim for about 90 seconds to 2 minutes when 3 are allowed.",
        "Use the STAR order, with a number in the result. HireVue's training questions were built on it. [[liff]]",
        "Name the competency and the posting's must-haves in plain words, each backed by a specific example. HireVue says its model reads meaning, which makes keyword stuffing harder to game. [[hv_explain]]",
        "Use the practice question, and take at least a minute to outline each answer. UnitedHealth Group says its practice question can be repeated and isn't sent to recruiters. [[uhg_video]]",
        "Get clean audio first: a headset or an external microphone, in a quiet room.",
        "Keep your photo ID at hand and your VPN off. [[hv_fraud]]"
      ],
      next: [
        { q: "Should you opt out of AI scoring?", a: "You may. People then rate you on the same scales. It can make sense if a transcript may mangle how you speak." }
      ],
      q: "A recorded question asks, \"Tell us about a time you made data easier for others to use.\" You have 1 minute to prepare and 3 to answer. Outline your answer.",
      a: "Situation: at [company], [team] spent [hours] a week pulling the same numbers by hand from [system]. Task: I was asked to [goal], so that [who] could answer their own questions. Action: I built [the pipeline or dashboard] in [tool], added [one check that kept the numbers right], and showed [the users] how to use it in a 20-minute session. Result: manual pulls dropped from [number] to [number] a week, and [one decision] was made from it within [time]. What I'd do again: [one lesson]. Spoken, this runs about 90 seconds, inside the 3-minute limit and long enough to give the scoring a full answer to read.",
      short: "At [company], [team] spent [hours] a week pulling the same numbers by hand, and I was asked to [goal]. I built [the pipeline or dashboard] in [tool], added [one check that kept the numbers right], and showed [the users] how to use it. Manual pulls dropped from [number] to [number] a week, and [one decision] was made from it within [time]. What I'd do again: [one lesson].",
      points: ["**Situation.** Who pulled the same numbers by hand, and how many hours a week it took.", "**Task.** What you were asked to do, and who could then answer their own questions.", "**Action.** What you built, in which tool, one check, and how you showed the users.", "**Result.** A number before and after, and one decision made from it.", "**The length.** About 90 seconds: inside the 3-minute limit, and a full answer for the scoring to read."],
      basis: "frame",
      s: "hv_explain liff"
    },
    {
      id: "oneway",
      group: "video",
      imp: "less",
      title: "Spark Hire, Willo and other recorded interviews",
      terms: ["one-way-video-interview"],
      what: "Spark Hire and Willo are one-way video tools too. The employer sets the number of questions, the thinking time, the answer time and the retakes, and both vendors say a person makes the decision. Both now add AI scoring, and Willo says it scores the transcript [[willo_faq]].",
      table: {
        head: ["Tool", "What is new", "What to know"],
        rows: [
          ["Spark Hire", "AI Video Review, since August 2025 [[sparkhire_ai]]. Its help center, read only as a search summary, describes six factors rated Strong, Neutral or Weak and an overall score from 1 to 5. Since March 2026 an English factor rewards clarity and job words over small grammar slips, and since April 2026 employers mark each factor required or not [[sparkhire_eng sparkhire_req]]", "Up to 10 questions [[sparkhire_ow]]"],
          ["Willo", "Scores answers against the employer's Blueprint [[willo_int]]. Real Talk flags answers that sound scripted or AI-written, and Willo says it can miss cases [[willo_faq]]", "Runs in a browser on a phone, tablet or computer, and lets you practice before recording [[willo_faq]]"],
          ["A video you record yourself", "Nash's customer success posting asks for a Loom video of 2 to 3 minutes, though its support posting doesn't [[nash_job]]", "You record it and send a link"]
        ]
      },
      why: "Neither vendor is known at an employer in your tracker. The habits in the topic \"HireVue: recorded answers scored from the transcript\" carry over unchanged.",
      more: [
        "**Two additions to the HireVue habits:** use the practice before recording, and speak from an outline, not a script, since Willo flags answers that sound read aloud. [[willo_faq]]"
      ],
      breaks: [
        "Reading a script on a tool that flags scripted answers.",
        "Skipping the practice question.",
        "Treating a video you record yourself as a casual message."
      ],
      checks: [
        "Use the practice until the setup feels routine.",
        "Speak from three or four words on a sticky note, not a script.",
        "Keep to the answer time.",
        "Check light, sound and framing in the practice."
      ],
      q: "A Spark Hire question gives you 30 seconds to think and 2 minutes to answer: \"Why this role?\" Write the outline you'd keep on a sticky note, and the answer it stands for.",
      a: "The answer: the posting asks for [two must-haves], and I have done both: [one line of proof for each]. Why this company: [one specific thing about the product or its customers], which I learned from [source]. What I'd do first: in my first months I would [one concrete contribution]. So this is a role where my [skill] helps [their customers or team] from the start. On the sticky note go only four words: must-haves, proof, company, first. That keeps the answer spoken rather than read, which matters on a tool that flags scripted answers, and it fits easily in 2 minutes.",
      short: "My note has four words: must-haves, proof, company, first. The posting asks for [two must-haves], and I have done both: [one line of proof for each]. I chose this company for [one specific thing about the product or its customers]. In my first months I would [one concrete contribution], so my [skill] helps [their customers or team] from the start.",
      points: ["**The note.** Four words only: must-haves, proof, company, first.", "**Must-haves and proof.** Two from the posting, with one line of proof for each.", "**Why this company.** One specific thing about its product or customers, and where you learned it.", "**What comes first.** One concrete contribution in your first months.", "**Spoken, not read.** Four words keep you from reading, which matters on a tool that flags scripted answers."],
      basis: "frame",
      next: [
        { q: "How many notes can you keep in view?", a: "Three or four words on a sticky note, not a script. Willo flags answers that sound scripted or AI-written, though it says it can miss cases [[willo_faq]]." },
        { q: "You slip while recording?", a: "Finish the answer, because the employer decides whether you get a retake at all. In Spark Hire's AI review, clarity and job words have counted for more than small grammar slips since March 2026 [[sparkhire_eng]]." },
        { q: "They want a video that you record yourself?", a: "Treat it like an interview, not a casual message: check the light, the sound and the framing, and keep to the time. Nash's customer success posting, for one, asks for a Loom video of 2 to 3 minutes [[nash_job]]." }
      ],
      s: "sparkhire_ow willo_int"
    },
    {
      id: "vervoe",
      group: "video",
      imp: "more",
      title: "Vervoe: a skills test that mixes video, writing and code",
      terms: ["online-assessment", "one-way-video-interview"],
      what: "A Vervoe assessment is a set of job tasks that the employer picks: multiple choice, written answers, recorded video or audio answers, document and spreadsheet tasks, simulations and code [[vervoe_expect vervoe_types]]. The employer sets the timers and the deadline, and its graders and Vervoe's AI score the content of what you hand in [[vervoe_settings vervoe_ai]].",
      table: {
        head: ["Part", "What Vervoe says"],
        rows: [
          ["Time", "An overall timer that starts when you begin, timers on single questions, and a deadline, all set by the employer. The deadline is 4 days by default, with a reminder 48 hours before [[vervoe_settings vervoe_deadline]]"],
          ["Pausing", "Only if a Complete Later button shows, and the timers keep running [[vervoe_expect]]"],
          ["Extensions and retakes", "Only the employer can extend or resend, and if it does, the timers reset and saved answers stay. One attempt per email address, and a retake only after a reapply window, 180 days by default [[vervoe_deadline vervoe_cheat vervoe_settings]]"],
          ["Scoring", "The employer sets the criteria. Vervoe's AI learns from the employer's own grading and sample answers, recruiters can override it, and the employer decides. For audio and video the AI reads only the transcript, not your face, tone or accent [[vervoe_ai]]"],
          ["AI tools and checks", "The employer decides whether AI tools are allowed. With plagiarism checks on, a screen says no AI tools and no pasting, and flagged answers go to the employer. Other checks: answers matched across candidates, copying blocked, full screen and, where paid for, random camera stills [[vervoe_aiexp vervoe_cheat]]"],
          ["Device", "Chrome on a computer. A phone works, but spreadsheets are easier on a computer, and Safari is best avoided. Video questions need a webcam, a microphone and a setup check [[vervoe_expect]]"]
        ]
      },
      why: "Lumen uses a Vervoe skills assessment for some roles, asks you to finish it at the latest within 3 days of applying, and considers only those who finish. Its examples of the skills checked are decision making, Excel, data analysis and communication, and its FAQ names Vervoe when it answers whether Lumen uses AI or automated interviewing. [[lumen_faq]]",
      more: [
        "**Lumen's rules.** Lumen scores answers against what its leaders and subject matter experts define as a great answer, never on looks, accent or the time you take, and its Talent Acquisition team audits the scoring. A score is reused for 6 months for the same assessment, video interview results for 12 months, and Lumen doesn't use facial recognition. [[lumen_faq]]",
        "**After you submit.** Vervoe says reviews typically take 1 to 4 weeks, and asks you to contact the employer, not Vervoe, about your status. [[vervoe_expect]]",
        "**Accessibility.** Vervoe says no practice is needed, and you can ask the employer for extra time or a version without timers. [[vervoe_access]]"
      ],
      breaks: [
        "Opening the link to look, then finding the overall timer running.",
        "Leaving for a break where no Complete Later button shows.",
        "Pasting text into an answer where pasting is checked.",
        "A spreadsheet task on a phone, or a video answer without the setup check.",
        "Video answers read from a script, or so short that they hold no example."
      ],
      checks: [
        "Read the whole first screen: the timers, the deadline, the AI rule and whether you can pause.",
        "Use Chrome on the Mac, and check the webcam and microphone first.",
        "In video answers, give one real example and one number in 60 to 90 seconds.",
        "In written answers, lead with the answer, then the reason, in a few short paragraphs.",
        "In code tasks, keep the code simple, test it on an edge case, and say what you would add with more time.",
        "Review each answer before you submit it."
      ],
      q: "A Vervoe task asks you to record a 2-minute video: \"A teammate's script that loads daily sales data failed this morning, and the report is due at noon. What do you do?\" Outline your answer.",
      a: "I'd answer in four parts and keep it under two minutes. First, the impact and the time: the report is due at noon, so I tell its owner now that it may be late and when I'll update them. Second, the facts: I read the script's error and its log, and check whether the source file arrived, changed its format or has bad rows, because most failed loads are a missing file or a changed column. Third, the fix: if it's bad data, I load the good rows and set the bad ones aside with a note; if it's the script, I make the smallest safe fix, test it on a copy, and rerun it. Fourth, the follow-up: I tell my teammate what I found, add a check that would have caught it, and confirm that the report went out. I'd tie it to one real example from my own work, with a number, such as how long the fix took.",
      short: "First I tell the report's owner that it may be late, and when I'll update them. Then I read the script's error and log, and check whether the source file arrived or changed. If it's bad data, I load the good rows and set the bad ones aside; if it's the script, I make the smallest safe fix, test it and rerun it. Last, I tell my teammate and add a check.",
      points: ["**Impact and time.** Tell the report's owner now that it may be late, and when you'll update them.", "**The facts.** Read the error and the log, and check the source file.", "**The fix.** Load the good rows if it's bad data, or make the smallest safe fix to the script.", "**The follow-up.** Tell your teammate, add a check, and confirm that the report went out.", "**One real example.** Tie it to your own work, with a number, in under two minutes."],
      basis: "know",
      next: [
        { q: "You need a break in the middle?", a: "Take one only if a Complete Later button shows, and keep it short, because the timers keep running [[vervoe_expect]]." },
        { q: "You can't finish before the deadline?", a: "Write to the employer, because only the employer can extend or resend it. If it does, the timers reset and your saved answers stay [[vervoe_deadline vervoe_cheat vervoe_settings]]. The deadline is 4 days by default [[vervoe_settings vervoe_deadline]], but Lumen asks you to finish within 3 days of applying [[lumen_faq]]." },
        { q: "May you use AI or paste text?", a: "Only if the employer allows it, so read the whole first screen before you start. With plagiarism checks on, a screen says no AI tools and no pasting, and flagged answers go to the employer [[vervoe_aiexp vervoe_cheat]]." }
      ],
      s: "vervoe_expect vervoe_ai lumen_faq"
    },
    {
      id: "aiint",
      group: "video",
      imp: "less",
      title: "AI interviewers: Chakra, Alex, Mercor and others",
      terms: ["ai-interviewer"],
      see: "hire#t-aiscreen",
      what: "An AI interviewer holds the conversation itself: it asks questions, follows up and writes a scored summary for the employer. Most vendors say people make the decisions, but Mercor's AI interview is its only screen [[mercor]]. These conversations reward complete, specific answers, not long ones.",
      table: {
        head: ["Tool", "How it works", "Scoring, as the vendor describes it"],
        rows: [
          ["HackerRank Chakra", "Generally available since October 2026, after more than 500,000 interviews [[techcrunch]]. It listens for signs that you are reading from another source, and a webcam check flags no face or a second face [[hr_ai]]", "The same plan for every candidate. Specific examples count more, longer answers don't score higher, a follow-up doesn't mean an answer was wrong, and people decide [[hr_chakra]]"],
          ["CodeSignal AI Interviewer", "Typically 15 minutes, by phone or browser. Since September 2026, newly written conversation questions come one at a time [[cs_aiint cs_sep26]]", "Scored 1 to 5 [[cs_aiint]]"],
          ["Alex, formerly Apriora", "Video, phone, text message or WhatsApp. A proctor feature watches eye movement and tab switching, and an identity check compares a government ID with a live selfie [[alex_llms]]", "People make every decision, and nothing is rejected automatically. You can restart a paused interview [[alex_faq]]"],
          ["Mercor", "About 20 minutes, and the AI result is the only screen [[mercor]]", "Up to 3 retakes per interview, shared by every application that uses it, and hiring managers see the count. A too-short interview doesn't count, and redoing it uses a retake. Practice interviews are unlimited and don't affect applications [[mercor]]"]
        ]
      },
      why: "Lumen's FAQ names Vervoe when it answers whether Lumen uses AI or automated interviewing [[lumen_faq]], and a 2025 copy of a Coinbase posting says that for select roles Coinbase was piloting an AI tool to conduct initial screening interviews, and wouldn't use AI to make employment decisions [[cb_custody]]. AI also screens applications. Oddball's posting says it uses AI to review applications [[oddball]]. CircleCI's posting says it may use AI to score applications and gives a review by a person if you ask, and you can opt out of AI note-taking in interviews [[circleci]]. A Talkdesk posting says interviews may be recorded in BrightHire, now part of Zoom, with consent that you can withdraw [[talkdesk_job]]. One Coinbase report describes an AI-run recruiter screen [[cb_blind]].",
      more: [
        "**Candidates are uneasy.** In Greenhouse's 2026 survey of 2,950 job seekers in 5 countries, 63% of US job seekers had faced an AI interview, 70% of those who had one said it wasn't clearly disclosed beforehand, and 38% had withdrawn from a process because of one. [[greenhouse26]]",
        "**Your rights depend on where the job is based.** Virginia has no AI hiring law: a 2025 bill was vetoed, and a 2026 bill on public employers died in committee [[va_veto va_hb1514]]. Virginia's law requires reasonable accommodation, with an interactive process for employees who ask. For a test while you apply, the federal disability law, the ADA, is the clearer right [[va_accom ada_ai]]. The topic \"When the first interviewer is an AI\" in First calls and final steps covers the laws and the human path."
      ],
      breaks: [
        "Long silences. Mercor's AI may cut in, so say that you weren't finished.",
        "Answers written by an AI.",
        "Sharing the questions, which Mercor forbids.",
        "Wasting a capped retake.",
        "Looking away often where a proctor feature tracks eye movement."
      ],
      checks: [
        "Give one specific example for each requirement.",
        "Treat follow-ups as normal.",
        "Keep your eyes and cursor in the interview window.",
        "Use a connection of 10 Mbps or better.",
        "Practice where the vendor offers it. Mercor's practice interviews don't count. [[mercor]]",
        "Where a human path exists, decide in advance whether to take it."
      ],
      q: "An AI interviewer asks, \"Walk me through how you would check a dashboard number that a stakeholder says is wrong,\" then follows up: \"What if the source data is correct?\" Answer both, briefly.",
      a: "First I'd ask which number, on which date and filter, and what they expected, because a wrong number is often a different definition. Then I'd trace it back: rerun the dashboard's query, compare it with a direct count from the source table, and check the filters, the joins and the refresh time. If the counts differ, I've found a pipeline or query problem: I'd fix it, tell the stakeholder, and note what changed. To the follow-up: if the source data is correct and the query matches it, the gap is in the definition. For example, the dashboard counts orders by ship date while the stakeholder counts them by order date. I'd show both numbers side by side, agree on one definition with the owner of the metric, and label the dashboard so the question doesn't come back. A follow-up like this doesn't mean my first answer was wrong. It's how these tools probe for depth.",
      short: "First I'd ask which number, on which date and filter, and what they expected. Then I'd rerun the dashboard's query, compare it with a direct count from the source table, and check the filters, the joins and the refresh time. If the source is correct and the query matches it, the gap is in the definition. I'd show both numbers, agree on one definition with the metric's owner, and label the dashboard.",
      points: ["**Ask first.** Which number, on which date and filter, and what they expected.", "**Trace it back.** Rerun the query, compare it with a direct source count, and check filters, joins and refresh time.", "**If counts differ.** Fix the pipeline or query problem, tell the stakeholder, and note what changed.", "**Source is right.** The gap is in the definition, such as ship date against order date.", "**Settle it.** Show both numbers, agree on one definition with the metric's owner, and label the dashboard."],
      basis: "know",
      next: [
        { q: "The AI cuts in before you finish?", a: "Say that you weren't finished, and go on. Mercor's AI may cut in during a long silence [[mercor]], so don't leave one." },
        { q: "It asks a follow-up question?", a: "Treat it as normal: on HackerRank's Chakra, a follow-up doesn't mean that your answer was wrong. Give one specific example, because examples count more there and longer answers don't score higher [[hr_chakra]]." },
        { q: "You want to practice, or to redo it?", a: "On Mercor you can do both: practice interviews are unlimited and don't affect applications, and each interview allows up to 3 retakes. Every application that uses the interview shares them, and hiring managers see the count, so don't waste one [[mercor]]." }
      ],
      s: "hr_chakra"
    }
  ]);
})();
