// Online tests and screens guide, part 3a: where to start, take-homes, and the coding and SQL test platforms.
// Every practice item is original. None is an employer's test question. Facts come from research note 39.
// basis: 'know' is plain knowledge, 'frame' has [blanks] to fill in, 'points' lists the points to make.
(function () {
  var G = window.INTERVIEW.oa;
  G.topicGroups = [
    { id: "start", title: "Start here: which test, and how to get ready" },
    { id: "coding", title: "Coding and SQL tests" },
    { id: "speed", title: "Speed reasoning and Excel tests" },
    { id: "self", title: "Personality, work style and game tests" },
    { id: "video", title: "Recorded video and AI interviewers" },
    { id: "ai", title: "AI tools, proctoring and honest disclosure" },
    { id: "gov", title: "County and state hiring" },
    { id: "end", title: "What you can leave out" }
  ];
  G.topics = [
    // ------------------------------------------------------------ start here
    {
      id: "upcoming",
      group: "start",
      imp: "more",
      title: "Your next four tests",
      terms: ["online-assessment", "hidden-test-case", "cognitive-aptitude-test", "one-way-video-interview"],
      what: "Four of your applications have a test step that you can prepare for now. Lumen's comes first: for some roles a Vervoe skills assessment, which Lumen asks you to finish as soon as possible and at the latest within 3 days of applying, so about 2026-12-25 for an application of 2026-12-22. Lumen sends the instructions in a separate message after you apply, so check your email, the spam folder included [[lumen_faq]].",
      table: {
        head: ["Employer and test", "What it is", "How it is scored", "Practice first"],
        rows: [
          ["Lumen: Vervoe, due about 2026-12-25", "Job tasks that the employer mixes: video and written answers, multiple choice, spreadsheet tasks and code [[vervoe_types]]", "Against answers that Lumen's leaders and experts define, never on looks, accent or time used. Only those who finish are considered, and a score is reused for 6 months [[lumen_faq]]", "Two or three video answers of 60 to 90 seconds with one real example each, and short Python on messy data"],
          ["Twilio: HackerRank", "In software engineer II reports from 2021 to 2024, one to three algorithm problems, mostly at LeetCode medium level, in 90 to 120 minutes. Two other reports had three mediums in 50 minutes, and about 3 hours in 2025 (candidate reports) [[twilio_res twilio_gd twilio_card]]", "Credit for each hidden test case passed [[hr_hidden]]. An assigned assessment should be done on your own, and help that isn't allowed may lead to disqualification [[twilio_ai]]", "Two medium problems in 90 minutes, edge cases first, in Python"],
          ["Sovos: Criteria, then a recorded video", "Its application names Criteria [[sovos_privacy]]. An April 2026 applicant describes about 30 minutes of aptitude and personality questions that could not be paused, then a self-paced video interview (a candidate report) [[sovos_gd]]", "On the CCAT, Criteria's best-known test, a wrong answer costs nothing [[ccat_prep]]. The personality part has no right answers, and the video's scoring isn't described", "Timed sets of 50 mixed items in 15 minutes, verbal first, and video answers of 90 seconds"],
          ["Keeper: possibly a PI-style test", "One March 2025 report of 6 describes an adjective list, then a timed test of about 50 questions, right after the HR screen [[keeper_gd]]. A prep site names PI [[keeper_dataford]]", "If it is PI: only right answers count, and you get one attempt unless the employer sends another [[pi_score pi_attempts]]", "PI's free 20-item sample, then sets of 50 items in 12 minutes"]
        ]
      },
      why: "These are the tests on your calendar or likely soon, so they come before every other topic. Lumen's has a deadline, Twilio's takes the longest to prepare, and Sovos's and Keeper's are speed tests, where practice at the real pace pays most.",
      more: [
        "**Lumen.** After the assessment, Lumen describes a recruiter pre-screen and then hiring manager interviews by video [[lumen_int]]. The topic \"Vervoe: a skills test that mixes video, writing and code\" has Vervoe's rules on timers, pausing and AI tools.",
        "**Twilio.** Its policy bans AI that writes or feeds you answers in live interviews, and asks you to disclose AI that significantly shaped work you hand in, such as code; a short note is enough [[twilio_ai]]. The topic \"HackerRank: credit per hidden test case\" covers the platform, and the subject Algorithm puzzles and small functions covers the problems.",
        "**Sovos.** One candidate was asked to retake the logic test on a video call while sharing the screen (year not shown), and older engineering loops added a coding test (candidate reports) [[sovos_card]]. So take it alone in a quiet room, and keep a coding warm-up going.",
        "**Keeper.** The vendor is not confirmed, and one report is thin evidence. Ask the recruiter which test follows the HR screen and how long it is. The topic \"PI Cognitive Assessment: 50 items in 12 minutes\" covers PI."
      ],
      breaks: [
        "Missing Lumen's 3-day window, or the email with its link, which may land in spam.",
        "Practicing only SQL for Twilio's test, which candidates describe as algorithm problems.",
        "Starting Sovos's test without 30 quiet minutes, since it can't be paused.",
        "Leaving items blank on a timed test where only right answers count.",
        "Using AI where the test's own screen doesn't allow it. Lumen, Sovos and Keeper publish no rule for their tests."
      ],
      checks: [
        "Today: look for Lumen's Vervoe email, spam folder included, and finish the assessment within the window.",
        "Twilio: two timed sets of two medium problems in 90 minutes, in HackerRank's editor or one like it.",
        "Sovos: two timed sets of 50 mixed items in 15 minutes, then a recorded 90-second answer on why Sovos.",
        "Keeper: PI's 20-item sample, then a set of 50 items in 12 minutes. [[pi_sample]]",
        "For each, ask the recruiter in writing about the length, pausing and the AI rule, as in the topic \"When the invitation arrives: what to ask\"."
      ],
      q: "You have one evening and two invitations: Lumen's Vervoe assessment, due in two days, and Sovos's Criteria test, due in a week. How do you split the evening?",
      a: "Lumen comes first, because its window closes first and only candidates who finish are considered. I'd spend the first half of the evening taking it, not practicing for it: Vervoe's tasks copy the job, and Vervoe says no special practice is needed. Before I start, I use Chrome on the Mac, check the camera and the microphone, and read whether a Complete Later button shows, because the timers keep running if I pause. In the video answers I give one real example and one number in 60 to 90 seconds, and in the code tasks I keep the code simple and tested. Then I spend the second half on Sovos: one timed set of 50 mixed items in 15 minutes, verbal items first, with a guess on every blank, since on the CCAT a wrong answer costs nothing. Sovos's test reportedly can't be paused, so I book 30 quiet minutes for it later in the week, and I ask the recruiter which Criteria test it is.",
      short: "Lumen comes first, because its window closes first and only candidates who finish are considered. I take that test in the first half of the evening, on the Mac in Chrome, after checking the camera and the microphone. The second half goes to Sovos: one timed set of 50 mixed items in 15 minutes, with a guess on every blank. Then I book 30 quiet minutes later in the week for the real test.",
      points: ["**Lumen first.** Its window closes first, and only candidates who finish are considered.", "**Take it, don't practice.** Vervoe's tasks copy the job, and Vervoe says no special practice is needed.", "**Check the setup.** Chrome on the Mac, the camera and the microphone, and whether a Complete Later button shows.", "**Then Sovos practice.** One timed set of 50 mixed items in 15 minutes, with a guess on every blank.", "**Book the real one.** Sovos's test reportedly can't be paused, so find 30 quiet minutes later in the week."],
      basis: "know",
      next: [
        { q: "Lumen's email hasn't come?", a: "Look in the spam folder too, because Lumen sends the instructions in a separate message after you apply. Only some roles get the assessment, and it's due at the latest 3 days after you apply [[lumen_faq]], so check every day of that window." },
        { q: "May you use AI in these tests?", a: "Only where the test's own screen allows it: Lumen, Sovos and Keeper publish no rule for theirs. Twilio wants an assigned assessment done on your own, and help that isn't allowed may lead to disqualification [[twilio_ai]]. Ask each recruiter in writing." },
        { q: "Twilio's link comes next?", a: "Practice algorithm problems, not only SQL: two medium ones in 90 minutes, in Python, edge cases first. Candidates describe one to three problems, mostly at LeetCode medium level [[twilio_res twilio_gd twilio_card]], and each hidden test case that passes earns credit [[hr_hidden]]." }
      ],
      s: "lumen_faq vervoe_expect vervoe_access sovos_gd ccat_prep"
    },
    {
      id: "likely",
      group: "start",
      imp: "more",
      title: "The five tests most likely to reach you",
      terms: ["online-assessment", "take-home"],
      see: "se#t-assessment",
      what: "Counted by employer in your tracker, five kinds of screen lead. Prepare them in this order. A test that no source names for one of your employers is still possible: \"nothing found\" describes the search, not the employer.",
      table: {
        head: ["Rank and test", "Employers behind it", "Practice first"],
        rows: [
          ["1. A take-home or work task", "Clipboard has invited you [[clip_job]]. Hologram, BJAK, Capital One, Shopify, Kin, vCluster, Talkdesk and OVHcloud print one, and Carrot a 60-minute performance task [[carrot_job]]. Honeycomb's VP of Engineering describes a coding challenge with a time window [[honeycomb_yeka]]. Your employer cards describe a task or a case at more than 20 others [[cards]]", "A task of 1 to 2 hours with a README, tests and a note on AI use, then a walkthrough with a small live change. Where an invitation gives its own window or walkthrough, the invitation wins"],
          ["2. HackerRank coding and SQL", "Twilio names it, and an Exiger recruiting posting lists it [[twilio_res exiger_job]]. Salesforce's engineering roadmap has a timed HackerRank take-home [[sf_roadmap]]. Alarm.com and Yugabyte by report, Comcast in older reports, and Affirm and Micron by prep sites [[cards]]", "SQL with exact output (joins, window functions, CTEs) at 15 to 30 minutes a question, and easy or medium Python with edge cases"],
          ["3. A CodeSignal test", "Capital One names it for AI and machine learning engineers [[c1_aiml]], and data science candidates report it [[c1_ds_report]]. Coinbase named it in 2024 [[cb_blog]], but since March 2026 its engineering test is an AI-assisted coding test on a platform it doesn't name [[cb_blog_ai]]. ElevenLabs by one prep guide [[eleven_aced]]", "For Capital One: pandas, feature engineering and a classifier judged by precision and recall, in 90 minutes. For others: GCA practice sets, reading all four tasks first and finishing two cleanly"],
          ["4. A recorded video, mostly HireVue", "UnitedHealth Group describes it [[uhg_video]]. Hilton in 4 of 9 analyst reports, 3 of them naming HireVue [[hilton_gd hilton_gd2]]. Sovos lists a video step [[sovos_job]]", "Eight true stories of 90 seconds to 2 minutes, each tied to a must-have in the posting"],
          ["5. A speed reasoning test, 12 to 15 minutes for the reasoning part", "Sovos names Criteria [[sovos_privacy]], and an April 2026 applicant describes about 30 minutes with a personality part [[sovos_gd]]. Keeper in one 2025 report [[keeper_gd]]. In 2024 Coinbase described a test of about 30 minutes on cognitive ability and culture fit, vendor not named [[cb_blog]]. Shopify candidates report a cognitive test, and test-prep sellers name the CCAT for Ping Identity [[cards]]", "Timed mixed sets at about 18 seconds an item, verbal items first, and a guess on every blank"]
        ]
      },
      why: "The order counts employers, not reports, and it leans on what employers print. The first count ran out of searches before about 35 of the 45 employers from A to E, so their rows rested on postings alone. Their employer cards, written later the same day, add tests at several of them: see the topic \"Test steps at your other employers, from their cards\". Any employer may still send a test that nobody reported.",
      more: [
        "**Just outside the five:** Amazon's work style survey and work simulation, if the delivery consultant application moves on [[aws_hire]]; the exercise that a county panel may add, at Fairfax, Loudoun and Prince William [[ffx_board]]; Karat, which Exiger names [[exiger_job]]; and at Navy Federal, any test that a posting names, with a link after you apply, which you must finish before the application counts as complete [[navy_faq]].",
        "**One skill runs through most of them: SQL with exact output, under time.** Capital One's analyst test, Affirm's SQL round, Recidiviz's live SQL [[recid_post]], a Snowflake support test and Coinbase's analytics screen all use it, and HackerRank scores a SQL answer all or nothing by default. [[hr_db]]",
        "**Algorithm puzzles matter in fewer tests than you may think.** They decide results mainly in CodeSignal's general test and in HackerRank tests for engineering titles, such as Twilio's. The data versions of the same platforms test pandas, SQL and models instead. [[cs_ds cs_sql]]"
      ],
      breaks: [
        "Spending a week on algorithm puzzles when the next screen is a take-home or a SQL test.",
        "Reading \"nothing found\" as \"no test\". Ask the recruiter instead.",
        "Starting a test on the day the link arrives, before you know its rules."
      ],
      checks: [
        "Find the employer in the table, then open the topic for that test.",
        "When a link arrives, ask the questions in the topic \"When the invitation arrives: what to ask\".",
        "Do one timed set on the vendor's own practice page for the test that the invitation names.",
        "Set up the station in the topic \"One test station for every platform\" the day before.",
        "Afterwards, write down the platform, the length and the kinds of items, so that the next one is easier to plan."
      ],
      next: [
        { q: "Only one evening before an unknown test?", a: "Practice SQL with exact output under a timer. It shows up in more of these screens than any other skill." },
        { q: "An employer is not in the table?", a: "Ask the recruiter which platform and which test it is. Then open that topic." }
      ],
      q: "In one minute, say which test you expect from Capital One, Twilio, Hilton and Fairfax County, and what you would practice for each.",
      a: "Capital One: a CodeSignal test, because its careers page names CodeSignal for AI and machine learning engineers and data science candidates report it too. For a data scientist, one report describes four tasks in 90 minutes on pandas, feature engineering and a model judged by precision and recall, so I would practice those in a notebook with a timer. Twilio: HackerRank, which its candidate page names. Candidate reports describe one to three medium algorithm problems in about 90 minutes, so I would practice two in 90 minutes in Python with edge cases, and I would work alone, because Twilio says an assigned assessment should be done independently. Hilton: a recorded video interview first, in 4 of 9 analyst reports, 3 of them naming HireVue, so I would prepare eight true stories of under two minutes each. Fairfax County: no posting names a test vendor. The screen is the application form, where the supplemental answers are checked against my work history, and then a panel that may add a practical exercise. So I would write full duties for every job, and practice a short SQL and Excel exercise that I explain out loud.",
      short: "Capital One: a CodeSignal test, so I'd practice pandas, feature engineering and a model judged by precision and recall, with a timer. Twilio: HackerRank, so two medium algorithm problems in 90 minutes, with edge cases. Hilton: a recorded HireVue interview, so eight true stories of under two minutes each. Fairfax County: the application form and then a panel, so full duties for every job and a short SQL and Excel exercise explained out loud.",
      points: ["**Capital One.** CodeSignal: pandas, feature engineering and a model judged by precision and recall, against a timer.", "**Twilio.** HackerRank: two medium problems in 90 minutes, in Python with edge cases, working alone.", "**Hilton.** A recorded HireVue interview first: eight true stories of under two minutes each.", "**Fairfax County.** No test vendor is named: the application form comes first, then a panel that may add an exercise.", "**County practice.** Full duties for every job, and a short SQL and Excel exercise explained out loud."],
      basis: "know",
      s: "c1_aiml c1_ds_report twilio_res twilio_ai hilton_gd ffx_board"
    },
    {
      id: "invite",
      group: "start",
      imp: "more",
      title: "When the invitation arrives: what to ask",
      terms: ["online-assessment", "proctoring", "accommodation-request", "interview-ai-policy"],
      what: "Most invitations name a platform, a length and a deadline, and leave out the rest. The rest decides how you prepare: whether AI tools are allowed, what is watched, and how many tries you get. Ask in writing, on the same day.",
      table: {
        head: ["Ask", "Why it matters"],
        rows: [
          ["Which platform, and which test by name?", "CodeSignal alone lists 1,837 certified tests, and a data test is not its general coding test [[cs_catalog]]"],
          ["How long, and is it one sitting?", "The clocks of Codility and CodeSignal never pause [[cod_time cs_faq]]"],
          ["May I use AI tools, the documentation or web search?", "The rule differs by round, even inside one employer [[snow_ai twilio_ai]]"],
          ["Is it proctored: a webcam, screen recording, a locked browser or a desktop app?", "HackerRank's desktop app needs macOS permissions that you set up in advance [[hr_app]]"],
          ["How many attempts, and what happens if my connection drops?", "CodeSignal allows 1 to 3 attempts in 180 days [[cs_cooldown]]. HireVue retakes are a setting that the employer chooses [[hv_explain]]"]
        ]
      },
      why: "Every rule that costs points by surprise (a paste that raises a flag, an attempt used up, an AI tool that is banned in this round) is printed somewhere before the test. One email finds it.",
      more: [
        "**Ask for an accommodation before you start, not after.** For a test while you apply, the federal disability law, the ADA, is the clearer right: the Justice Department's guidance names online interactive games and personality tests among the tests that may need one [[ada_ai]]. Virginia's law requires reasonable accommodation, with an interactive process for employees who ask [[va_accom]]. In HireVue's sample notice, sent before the interview, a button relaxes the time limits for a disability, and other requests go to the employer, which decides. [[hv_explain]]",
        "**Ask whether a recent score can be shared instead.** CodeSignal's Assessment Hub can send your best verified score to a new employer. You can't undo its Decline button, though the employer can reactivate the invitation. [[cs_hub cs_invites]]",
        "**Read the rules screen at the start.** HackerRank's onboarding screen says whether its AI assistant is on for that test. [[hr_oct25]]"
      ],
      breaks: [
        "Assuming that an AI button on the platform means AI is allowed.",
        "Asking for extra time after the test has started.",
        "Pressing Decline in CodeSignal's Assessment Hub to start fresh."
      ],
      checks: [
        "Reply on the same day, in writing, with the questions in the table.",
        "Put the deadline in your calendar with a reminder two days before it.",
        "Ask for an accommodation in the same email, if you need one.",
        "Find the vendor's practice test and take it on the same computer.",
        "Keep the answers with the invitation, so that you can show them if a flag comes up later."
      ],
      next: [
        { q: "The recruiter doesn't answer before the deadline?", a: "Ask once more and ask for a short extension. If none comes, take the test with no AI tools and no outside help." }
      ],
      q: "Write the short email that you send the recruiter when an assessment link arrives.",
      a: "Thank you for the link. Before I start, I'd like to check a few things so that I follow the rules exactly. Which test is it, by name, and how long does it take? Is it one sitting? May I use AI tools, and if so only the platform's assistant or my own? Are the documentation and web search allowed? Will the platform use a webcam, screen recording or a locked browser, so that I can set up my computer the day before? How many attempts are there, and what should I do if my connection drops in the middle? I plan to take it by [date], within the deadline. If the test allows AI tools, would you like a short note on how I used them? Thank you, [name].",
      short: "Thank you for the link; I plan to take the test by [date]. Before I start, which test is it, by name, how long does it take, and is it one sitting? May I use AI tools, documentation or web search, and will the platform use a webcam, screen recording or a locked browser? How many attempts are there, and what should I do if my connection drops?",
      points: ["**Which test.** Its name, how long it takes, and whether it's one sitting.", "**What you may use.** AI tools (the platform's or your own), the documentation, and web search.", "**Monitoring.** A webcam, screen recording or a locked browser, so you can set up the computer the day before.", "**Attempts and drops.** How many tries there are, and what to do if the connection drops.", "**Your date.** Say when you plan to take it, within the deadline."],
      basis: "frame",
      s: "twilio_ai cs_cooldown hr_app"
    },
    {
      id: "station",
      group: "start",
      imp: "more",
      title: "One test station for every platform",
      terms: ["proctoring"],
      what: "Use the Mac, not the iPad. Karat and Codility rule out tablets, every HackerRank test needs a computer [[hr_before]], and a keyboard and a large screen help even where a tablet is allowed. One setup passes every platform's checks.",
      table: {
        head: ["Platform", "Browser", "Connection", "Watch for"],
        rows: [
          ["CodeSignal", "Latest Chrome or Firefox", "500 Kb/s [[cs_tech]]", "A government photo ID for proctored tests. The clock never stops"],
          ["HackerRank", "Latest Chrome or Firefox", "Uninterrupted", "One monitor in Proctor Mode. The desktop app needs macOS 12 or later and refuses virtual machines [[hr_app hr_desktop]]"],
          ["CoderPad", "Chrome, Firefox or Edge 132 and later, Safari 18 and later [[cp_browsers]]", "Not stated", "Full screen, if the employer turns it on. No phones"],
          ["Karat", "Chrome or Firefox", "15 Mbps recommended, though slower can work [[karat_faq]]", "A recorded video call. No tablets"],
          ["Codility", "Chrome, Firefox, Safari 17 and later, Edge [[cod_devices]]. With video proctoring, Chrome, Edge 137 or Opera 118 and later, not Safari or Firefox [[cod_setup]]", "Run its setup check. The clock starts after it", "A second display stops a proctored test from starting [[cod_setup]]"],
          ["TestGorilla", "Chrome, on a laptop or desktop", "1.5 Mbps down, 2 Mbps up [[tg_devices]]", "Webcam snapshots. One display"],
          ["HireVue", "None named. A computer, tablet or phone", "0.35 Mbps up and down [[hv_faq]]", "Camera near the top of the screen, light in front of you"],
          ["Alex, Mercor", "Latest Chrome for Mercor, not Firefox [[mercor]]", "10 Mbps or 5G for Alex [[alex_faq]]", "Turn off VPNs and browser extensions"]
        ]
      },
      why: "A setup problem costs more than a hard question: the clock runs on, a second monitor can end a proctored test, and an attempt may be gone.",
      breaks: [
        "A second monitor still plugged in, or a phone on the desk that the test didn't ask for.",
        "Mail, chat or an AI app open in the background, which can look like a second window.",
        "A VPN or a browser extension that blocks the camera or the test page.",
        "Starting a new attempt after a dropped connection, on a platform that limits attempts."
      ],
      checks: [
        "Unplug the second monitor. Use wired Ethernet or strong Wi-Fi of at least 15 Mbps, the speed that Karat recommends.",
        "Keep the latest Chrome as the default and Firefox as a backup. Turn off VPNs and extensions.",
        "Quit mail, chat and AI apps, and turn on Do Not Disturb.",
        "Photo ID on the desk, charger plugged in, camera at eye level, light in front of you, and a headset for any video round.",
        "A day ahead, run the vendor's sample test on this exact setup, and grant any macOS permissions that it asks for."
      ],
      next: [
        { q: "Which rooms work?", a: "A closed door and a plain wall behind you. Tell the people at home the time of the test." }
      ],
      q: "Your Wi-Fi drops 25 minutes into a timed test. What do you do, in order?",
      a: "First I reconnect and go back in the way the platform says, not through a new attempt. On CodeSignal I refresh the page, on HireVue I reopen the same link, and on a Criteria test I open ondemandassessment.com and enter my Event ID. Alex lets you restart a paused interview. On CodeSignal and Codility the clock keeps running, so every minute counts. I don't start a fresh attempt on a platform that limits attempts, because CodeSignal allows only 1 to 3 tries in 180 days. Once I'm back in, I submit what I have before I go on, so that nothing is lost if it happens again. If I can't get back in, I take screenshots of the error and the time, and I email the recruiter at once, and on CodeSignal its support team too, since an attempt that it rules a technical problem doesn't count. Otherwise retakes are the employer's decision, so I ask politely. Next time I'd use a wired connection.",
      short: "I reconnect and go back in the way the platform says: on CodeSignal I refresh the page, on HireVue I reopen the same link. I don't start a new attempt, because some platforms limit them. Once I'm back in, I submit what I have before I go on. If I can't get back in, I take screenshots of the error and the time, and I email the recruiter at once.",
      points: ["**The platform's way.** Refresh CodeSignal, reopen HireVue's link, or enter your Event ID on a Criteria test.", "**No new attempt.** CodeSignal allows only 1 to 3 tries in 180 days.", "**Submit first.** Once you're back in, submit what you have, so that nothing is lost if it drops again.", "**If you're shut out.** Take screenshots of the error and the time.", "**Then email at once.** Write to the recruiter, and on CodeSignal to its support team too."],
      basis: "know",
      s: "cs_interrupt cs_cooldown hv_faq alex_faq ccat_faq cs_faq"
    },
    {
      id: "phonecam",
      group: "start",
      imp: "more",
      title: "A phone as a second camera",
      terms: ["second-camera", "proctoring"],
      what: "Some proctored tests ask for your phone as a second camera. It goes on a stand or a shelf, often off to one side, and films you, your keyboard and your screen, which the webcam can't see. It runs in the phone's browser with no app to install, and you pair it by scanning a QR code, the square barcode on the test screen, or by opening the same test link on the phone [[talview_2cam mettl_dual testlify_2cam]]. BJAK's candidates describe a phone camera on the keyboard and monitor while they share their screen (candidate reports, date not shown) [[bjak_card]]. TestGorilla, which those reports name, describes only webcam snapshots in its guide for candidates [[tg_equip]], so look for the phone steps in BJAK's invitation.",
      table: {
        head: ["Vendor", "Pairing", "Where the phone goes", "If it fails"],
        rows: [
          ["Talview", "Scan the QR code, then type the 8-digit code that the phone shows into the computer. The latest Chrome or Safari on the phone [[talview_2cam]]", "On a stand or a shelf, diagonally from the desk and no more than 2 to 2.5 feet away, turned sideways, a little above eye level. It shows your face, upper body, screen, keyboard and desk. Never in your hand [[talview_2cam]]", "Starting without a required second camera may end the session or disqualify you. Stuck on connecting: put both devices on the same Wi-Fi and restart the phone [[talview_2cam talview_2fail]]"],
          ["Mercer Mettl", "An email invites you to a setup check before the test. Scan its QR code, allow the camera and the microphone, and pick the front or back camera [[mettl_dual]]", "About 3 meters (10 feet) away, matched to a reference picture. The page is about 3 years old [[mettl_dual]]", "Not stated on its page"],
          ["Testlify", "Open the same test link on the phone and allow the camera. The test won't start until the phone is connected [[testlify_2cam]]", "Where the setup screen says. Don't move it, cover it, lock it or switch to another app [[testlify_2cam]]", "Don't go on while it's disconnected: pair it again first. Blocked, or need a new attempt: ask the employer who invited you [[testlify_2cam]]"]
        ]
      },
      why: "BJAK's first step is the test, its card reads that step as the one that decides most outcomes, and its candidates describe this setup [[bjak_card]]. A test that needs the phone can refuse to start without it, or end the session, so the setup is part of passing [[testlify_2cam talview_2cam]]. No other employer card in your tracker mentions one, so it is More important for the AI engineer jobs at BJAK and worth a read before any proctored test.",
      breaks: [
        "Holding the phone, or moving it once the test has started. [[talview_2cam testlify_2cam]]",
        "The phone locking its screen, a call or a notification taking over, or the battery running out. [[talview_2cam testlify_2cam]]",
        "Switching networks during the test, or the phone on mobile data while the computer is on Wi-Fi. [[talview_2fail testlify_2cam]]",
        "A charging cable across the camera's view. [[testlify_2cam]]"
      ],
      checks: [
        "Read the invitation for the words second camera, dual camera or mobile camera. If the vendor offers a setup check, as Mettl does by email, run it a day ahead [[mettl_dual]].",
        "Have a phone stand, a shelf or a stack of books, a charging cable that reaches, and the latest Chrome or Safari on the phone [[talview_2cam]].",
        "Turn off auto-lock, turn on Do Not Disturb, close other apps that use the camera, such as Zoom, Teams or WhatsApp, and put both devices on the same Wi-Fi [[talview_2cam talview_2fail]].",
        "No phone that works? Tell the employer before you start, and wait for an answer [[talview_2cam testlify_2cam]]."
      ],
      next: [
        { q: "And when the test doesn't ask for the phone?", a: "Then it stays out of reach and out of the webcam's view. HackerRank can flag a phone or tablet that the webcam sees, for a person to review [[hr_jan26]]. TestGorilla flags one in use, though not one that only lies on the desk [[tg_snap]], and Criteria's AI proctoring looks for phones and tablets too [[crit_proctor]]." }
      ],
      q: "Your invitation asks for your phone as a second camera. Walk me through your setup, from the day before to the end of the test.",
      a: "The day before, I read the invitation to see which vendor runs the camera, and if it offers a setup check, I run it with the Mac and the phone together. I update Chrome or Safari on the phone, since the second camera runs in its browser, and I find a stand and a charging cable that reaches. On the day, I put both devices on the same Wi-Fi, turn off auto-lock, turn on Do Not Disturb, and close Zoom, Teams and any other app that uses the camera. I pair the phone by scanning the QR code or opening the test link, allow the camera and the microphone, and place it where the setup screen says, often off to one side, so that it shows me, the keyboard and the screen. Talview, for one, says no more than 2 to 2.5 feet away and never in your hand. Then I leave it alone until the end. If its video drops, I stop and pair it again before I go on, because Testlify says not to continue while it's disconnected. And if I had no phone that works, I'd tell the employer before starting, not after.",
      short: "The day before, I check which vendor runs the camera, run its setup check if it has one, and find a stand and a cable that reaches. On the day, I put both devices on the same Wi-Fi, turn off auto-lock and turn on Do Not Disturb. I pair the phone, place it where the setup screen says, and leave it alone. If its video drops, I stop and pair it again.",
      points: ["**Day before.** Find out which vendor it is, run its setup check if it has one, and get a stand and a cable.", "**Ready the phone.** Same Wi-Fi as the computer, auto-lock off, Do Not Disturb on, other camera apps closed.", "**Pair it.** Scan the QR code or open the test link, and allow the camera and the microphone.", "**Place it.** Put it where the setup screen says, so that it shows you, the keyboard and the screen, then leave it alone.", "**If it drops.** Stop, and pair it again before you go on."],
      basis: "know",
      s: "talview_2cam talview_2fail testlify_2cam mettl_dual"
    },
    {
      id: "pace",
      group: "start",
      imp: "more",
      title: "Time per question, test by test",
      terms: ["cognitive-aptitude-test", "adaptive-test"],
      what: "Each test pays for one pacing habit. Speed tests give you 14 to 30 seconds an item and count only right answers, coding tests give you 15 to 20 minutes a task and count only submitted work, and recorded answers do best near their typical length.",
      table: {
        head: ["Test", "Items and time", "Time per item", "Blanks and guesses"],
        rows: [
          ["Criteria CCAT", "50 in 15 minutes", "18 seconds", "No penalty for a wrong answer [[ccat_prep]]"],
          ["Wonderlic Select, cognitive part", "50 in 12 minutes", "14 seconds", "A best choice, not a blind guess: scoring weighs the effect of guessing [[wl_cog wl_sample]]"],
          ["PI Cognitive", "50 in 12 minutes", "14 seconds", "Only right answers count [[pi_score]]"],
          ["Criteria UCAT", "40 in 20 minutes", "30 seconds", "No verbal part [[ucat]]"],
          ["SHL Verify Deductive", "Up to 18 in 20 minutes", "67 seconds or more", "Adaptive, plus a verification test [[shl_ded]]"],
          ["TestGorilla multiple choice", "12, 15 or 20 in about 10 minutes", "30 to 50 seconds", "A skip counts as wrong [[tg_guide tg_settings]]"],
          ["CodeSignal GCA", "4 tasks in 70 minutes", "About 17 minutes", "Only submitted code counts [[cs_gca_rules]]"],
          ["CodeSignal SQL Assessment", "4 tasks in 60 minutes", "About 15 minutes", "Tasks get harder [[cs_sql]]"],
          ["HackerRank SQL", "Set by the employer", "15, 30 or 45 to 60 minutes by level", "All or nothing by default [[hr_sqltime hr_db]]"],
          ["HireVue answer", "Up to 3 minutes is common", "About 90 seconds to 2 minutes", "Too short is not AI scored [[hv_explain]]"]
        ]
      },
      why: "Pacing is the cheapest point you can win. Fewer than 1% of people answer all 50 CCAT items, so the goal is a steady pace, not the end of the test. [[ccat_prep]]",
      breaks: [
        "Spending a minute on one speed item, then rushing the last ten.",
        "Polishing one coding task while another is unread.",
        "Answering a recorded question in 30 seconds."
      ],
      checks: [
        "Know the time per item before you start, and check the clock every 10 items.",
        "On speed tests, cap each item, then guess and move on. Never leave a blank where wrong answers carry no penalty.",
        "On coding tests, read every task first, then do the ones you can finish cleanly.",
        "Submit each coding answer as soon as it works, then improve it.",
        "Practice with a real timer at the real pace, so that the pace feels normal on the day."
      ],
      q: "A CCAT has 50 items in 15 minutes. After 5 minutes you are on item 12. What do you change?",
      a: "The pace is 18 seconds an item, so after 5 minutes, which is 300 seconds, I should be near item 17. I'm about five items behind. I don't panic and I don't skip ahead at random, because the items are mixed and an easy one may come next. I set a hard cap: if I can't see the way in about 15 seconds, I pick the most likely answer and move on, since the CCAT gives no penalty for a wrong answer. I do arithmetic in my head or with a quick sketch, because no calculator is allowed. I also keep in mind that almost nobody finishes: the median is 24 right, and fewer than 1% answer all 50. So I aim for a steady pace, and in the last minute I make sure that every item I've reached has an answer.",
      short: "At 18 seconds an item, I should be near item 17 after 5 minutes, so I'm about five behind. I set a hard cap: if I can't see the way in about 15 seconds, I pick the most likely answer and move on, because a wrong answer costs nothing. I don't aim to finish, because fewer than 1% do. I aim for a steady pace and an answer on every item I reach.",
      points: ["**Where you stand.** At 18 seconds an item you should be near item 17, so you're about five behind.", "**Set a cap.** After about 15 seconds without a way in, pick the most likely answer and move on.", "**Guessing is free.** The CCAT gives no penalty for a wrong answer.", "**Stay in order.** The items are mixed, so an easy one may come next.", "**Steady, not finished.** The median is 24 right, and fewer than 1% answer all 50."],
      basis: "know",
      next: [
        { q: "The invitation gives no time per item?", a: "Divide the minutes by the number of items before you start, then check the clock every 10 items. Speed tests give 14 to 30 seconds an item, and coding tests 15 to 20 minutes a task." },
        { q: "Should you ever leave a blank?", a: "Not where a wrong answer costs nothing, as on the CCAT [[ccat_prep]]. PI counts only right answers [[pi_score]] and TestGorilla scores a skip as wrong [[tg_guide tg_settings]], so a blank can't score there either. On Wonderlic, mark your best choice on every item you read, but don't click blindly: its official sample says that guessing isn't likely to improve your score [[wl_sample]]." },
        { q: "One coding task eats all the time?", a: "Submit the version that works, then move to a task that you can finish cleanly. Only submitted code counts in CodeSignal's general test, which gives about 17 minutes a task [[cs_gca_rules]]. If time is left, come back and improve the first one." }
      ],
      s: "ccat_prep ccat_brief"
    },
    {
      id: "worktask",
      group: "start",
      imp: "more",
      title: "Take-homes and work tasks at your employers",
      terms: ["take-home", "interview-ai-policy"],
      see: "se#t-takehome bi#t-takehome dataeng#t-thlayout",
      what: "Counted by employer, a work task is the most common screen in your tracker, and one is already in hand. People score it against the role, with no timer beyond the deadline and usually no proctoring. The check comes afterwards, when you explain or change what you made.",
      table: {
        head: ["Employer and role", "What the employer or reports say", "Length"],
        rows: [
          ["Clipboard, Sales Operations Analyst (invited)", "The posting: a made-up company with a mock website and a CRM, AI tools encouraged, then a 30-minute walkthrough with a small live change, then a 30-minute manager interview, and for some an executive talk [[clip_job]]. The invitation you received sets its own window and walkthrough, and it wins over the posting", "About 2 hours, within 48 hours, in the posting"],
          ["Carrot, BI Analytics Engineer", "A performance task after the recruiter, manager and panel rounds [[carrot_job]]", "60 minutes"],
          ["Hologram, Solutions Engineer I", "A take-home technical assessment, then a 60-minute technical interview with a peer [[hologram_job]]", "45 to 60 minutes"],
          ["BJAK, Applied AI Engineer", "An online assessment or a practical task. Candidates who finish fast are moved up [[bjak_job]]. Candidate reports name TestGorilla and describe a phone as a second camera [[bjak_card]]","Not stated by BJAK. 30 minutes to about 3 hours in reports"],
          ["Capital One, Associate Data Scientist", "A take-home Data Science Challenge before the Power Day, the final round [[c1_expect]]. Its FAQ also names a Virtual Job Tryout, an online assessment that takes 20 to 45 minutes on average, depending on the role [[c1_faq]]", "Not stated. One October 2025 report gave about 9 days [[cards]]"],
          ["Recidiviz, Impact Analytics Data Analyst", "Live SQL and pandas interviews [[recid_post]], and a 45-minute technical interview or a take-home [[recid_job]]", "45 minutes, or a take-home"],
          ["Honeycomb, Forward Deployed Engineer", "Its VP of Engineering describes a coding challenge with a time window, sent back as a zip file or a pull request in a private repository, then a debrief with two team members (2025) [[honeycomb_yeka]]", "No length given. A prep site says 1 to 3 hours, within 48 hours [[honeycomb_tp]]"]
        ]
      },
      why: "More than 20 employers you applied to describe a work task or a case, on their own pages or in candidate reports, often only \"if applicable\". That is more than name any one test vendor. [[cards]]",
      more: [
        "**The others that print one:** Shopify's partner solutions architect process starts with a Life Story interview, then an online assessment and a craft assessment, then craft interviews [[shopify_job]]. Kin names a skills assessment where relevant [[kin_job]], vCluster a step called The Challenge [[vcluster]], Talkdesk a challenge or a panel [[talkdesk]], and OVHcloud a practical assessment if relevant [[ovh_faq]]. Dataiku reports describe a prepared role-play demo [[dataiku_df]].",
        "**The AI rule flips by employer.** Clipboard encourages AI tools in its take-home [[clip_job]]. Snowflake bans it in interviews, in take-homes and even in application answers [[snow_ai]]. Ask before you start.",
        "**The follow-up is the integrity check.** Clipboard adds a live change, Honeycomb a review with two engineers, and Codility's take-homes can add three AI follow-up questions about your code, two minutes each. [[cod_followup]]"
      ],
      breaks: [
        "Missing the window, or building far past the stated time.",
        "Handing in parts that an AI tool wrote and that you can't explain.",
        "Using AI where the employer bans it.",
        "Code that is hard to change live: one long function and no instructions to run it."
      ],
      checks: [
        "Get the rules in writing before you start: allowed tools, AI, data, and the time it should take.",
        "Start early where speed counts, as BJAK says it does.",
        "Build for the walkthrough: small functions, clear names, and a README that says how to run it, so that a live change takes minutes.",
        "Show your checks: tests, row counts and one data validation step. The AI-allowed rounds that Meta and Canva describe (Canva calls its round a pilot) judge how you read, test and fix output. [[canva meta_hi]]",
        "Where AI was allowed, add a short section on how you used it, as in the topic \"How to state your AI use honestly\"."
      ],
      next: [
        { q: "\"How long did it take you?\"", a: "The true number. If it took longer than asked, say so, and say what you would cut next time." }
      ],
      q: "The take-home allows AI tools. Write the README section on how you used them.",
      a: "How I used AI. Tools: [the assistant and the model], in [the editor]. What it did: it drafted [the parsing function and the first version of the tests], and it suggested [one approach to the join]. What I did: I chose [the data model], wrote [the core logic and the checks], and rewrote [the part it got wrong: what was wrong, in one sentence]. How I checked it: I ran [the tests], compared [the row counts before and after], and checked [two results] by hand against the source file. What I did not use it for: [the conclusions and the recommendation], which are my own. I can walk through any line in the call and change it live.",
      short: "I used [the assistant and the model] to draft [the parsing function and the first tests]. I chose [the data model], wrote [the core logic and the checks], and rewrote [the part it got wrong]. I ran [the tests], compared [the row counts before and after], and checked [two results] by hand. [The conclusions and the recommendation] are my own, and I can walk through any line in the call and change it live.",
      points: ["**The tools.** Name the assistant, the model and the editor.", "**What it did.** The parts it drafted, and what it suggested.", "**What you did.** What you chose and wrote, and what you rewrote because it was wrong.", "**How you checked.** The tests, the row counts before and after, and two results by hand.", "**What stayed yours.** The conclusions and the recommendation, and an offer to walk through any line and change it live."],
      basis: "frame",
      s: "clip_job twilio_ai gitlab"
    },
    {
      id: "others",
      group: "start",
      imp: "less",
      title: "Test steps at your other employers, from their cards",
      terms: ["online-assessment", "take-home"],
      what: "Your employer cards, one for each application, describe test steps at many employers that the topic \"The five tests most likely to reach you\" leaves out. Most rest on one or two candidate reports, often old or for another role, so treat each as a hint and confirm it with the recruiter. [[cards]]",
      table: {
        head: ["Kind of step", "Employers, as their cards report it", "Topic to read"],
        rows: [
          ["Timed coding test", "Salesforce's engineering roadmap has a timed HackerRank take-home [[sf_roadmap]]. In candidate reports: HackerRank at Alarm.com (90 minutes, 2025) and Yugabyte (India, 2025), Codility at Inovalon and Shift5, CoderPad for Onebrief and Fieldguide engineers, Karat at CircleCI (2025), and a coding test, CodePair or a case at Torc [[cards]]", "\"HackerRank: credit per hidden test case\", or the topic for the platform that the invitation names"],
          ["SQL or Excel test", "SQL at Boomi (3 questions in 2024) and in older PointClickCare analyst reports, a mostly SQL online test at Affirm, an Excel question in a March 2026 Leidos financial analyst loop, and an Excel test in a Legrand report from Brazil [[cards]]", "\"SQL in a timed test: exact output\" and \"Excel tests: simulations and multiple choice\""],
          ["Speed reasoning or personality test", "Shopify candidates report a cognitive and a personality test, one naming Criteria. Test-prep sellers name the CCAT for Ping Identity, whose older customer success reports mention a reasoning test. Freestar's application asked about the Culture Index Survey, NICE had an aptitude test in older reports, and a 2025 Testlio report for another role had personality tests [[cards]]", "\"Criteria CCAT and its shorter forms\" and \"Personality questionnaires: answer the same way each time\""],
          ["Recorded video", "TherapyNotes: a one-way video and a timed test of about 1.5 hours, in one 2026 software engineer report. Hilton: the video due within 7 days, in one report [[cards]]", "\"HireVue: recorded answers scored from the transcript\""],
          ["Take-home with a deadline", "About a week at CircleCI, Telnyx and YipitData and for a Launchmetrics case, 24 to 48 hours at Testlio and Affirm, a few days at Spreedly, about 3 days of work at SentiLink, 2 hours at Socure, a deadline at Sereact, and an older 10-day project at EverHealth [[cards]]", "\"Take-homes and work tasks at your employers\""],
          ["Case, demo or role play", "Acquia, Appfire, Appspace, Dataiku, MeridianLink, Quest Analytics, Roo, SingleStore, Solen, Talkdesk, UserGems and Vantage, often only \"if applicable\" [[cards]]", "The employer's own card"]
        ]
      },
      why: "When an invitation arrives, find the employer here, then read the topic for that kind of test. The cards were written on 2026-12-23 and are still being updated, so open the employer's card for the dates and the sources.",
      breaks: [
        "Treating one old report as the employer's rule.",
        "Missing a deadline that starts when the link is sent: one Hilton report gave 7 days for the video."
      ],
      checks: [
        "Open the employer's card in career-data/interview-prep for the dates and the sources behind each step.",
        "Ask the recruiter which platform it is, how long it takes, and the rule on AI tools, as in the topic \"When the invitation arrives: what to ask\"."
      ],
      q: "A Boomi recruiter writes that a SQL test comes next. What do you do in the next hour?",
      a: "First I ask the recruiter three things in writing: which platform it runs on, how long it is, and whether AI tools or documentation are allowed. Boomi's card has older reports of a SQL test with 3 questions in 30 to 45 minutes, but reports from 2023 and 2024 may not match today's test. Then I practice under a timer: three SQL questions in 40 minutes, with joins, a GROUP BY with HAVING, and one window function, checking the exact columns, the rounding and the row order that each task asks for, because a platform such as HackerRank scores a SQL answer all or nothing by default. Last, I plan the station for the day before the test: the Mac, the latest Chrome, and every other app closed.",
      short: "First I ask the recruiter in writing which platform it runs on, how long it is, and whether AI tools or documentation are allowed. Then I practice three SQL questions in 40 minutes, with joins, a GROUP BY with HAVING and one window function, and I check the exact columns, rounding and row order. Last, I plan the station for the day before: the Mac, the latest Chrome, and every other app closed.",
      points: ["**Ask first.** The platform, the length, and whether AI tools or documentation are allowed, in writing.", "**Old reports.** Take them as a hint, because reports from 2023 and 2024 may not match today's test.", "**Timed practice.** Three SQL questions in 40 minutes: joins, GROUP BY with HAVING, and one window function.", "**Exact output.** Check the columns, the rounding and the row order, because HackerRank scores SQL all or nothing by default.", "**Plan the station.** The Mac, the latest Chrome, and every other app closed."],
      basis: "know",
      next: [
        { q: "The only report is two years old?", a: "Treat it as a hint, not as the employer's rule. Most of these steps rest on one or two candidate reports, often old or for another role, so confirm the format with the recruiter [[cards]]." },
        { q: "The test has a deadline?", a: "Find out when it starts, because some run from the moment the link is sent: one Hilton report gave 7 days for the video. Take-homes in the cards give 24 to 48 hours at Testlio and Affirm, for example, and about a week at CircleCI, Telnyx and YipitData [[cards]]." },
        { q: "The next step is a case or a demo, not a test?", a: "Open that employer's own card, and ask the recruiter whether your process has the step. Cards such as Dataiku's and Talkdesk's report a case, a demo or a role play, often only \"if applicable\" [[cards]]." }
      ],
      s: "cards hr_db"
    },

    // ------------------------------------------------------------ coding and SQL tests
    {
      id: "codesignal",
      group: "coding",
      imp: "more",
      title: "CodeSignal: the general coding test and the data tests",
      terms: ["suspicion-score", "retake-cooldown", "proctoring"],
      see: "coding#t-stages",
      what: "CodeSignal's General Coding Assessment (GCA) turns written specifications into working code: 4 tasks of varying difficulty in 70 minutes. For your roles the test is often one of its data tests instead. Every version grades only code that you submit.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Format", "4 tasks of varying difficulty, all open from the start, in any order, in CodeSignal's own editor [[cs_gca_structure]]"],
          ["Time", "70 minutes in one sitting, about 17 minutes a task. The clock never pauses [[cs_faq]]"],
          ["Scoring", "200 to 600: 500 and up is Expert, 400 to 499 Advanced, 300 to 399 Intermediate, 200 to 299 Developing [[cs_bands]]. Base points grow with each completed task in a module, bonus points need the whole module, and your highest-scoring submission of each task counts [[cs_score]]"],
          ["Proctoring", "A face photo and a government photo ID, then camera, microphone and screen recorded [[cs_proctor]]. A Suspicion Score built from code similarity, pastes, language switches, copying the question text and retyping [[cs_suspicion]]. Only CodeSignal reviews the recordings [[cs_proctor]]"],
          ["Attempts", "1, 2 or 3 in 180 days, depending on the test: 3 for the GCA, 2 for the Industry Coding and Data Analytics tests. Never more than 2 in 30 days. An attempt that CodeSignal rules a technical problem doesn't count [[cs_cooldown]]"],
          ["Invitations", "Expire after 14 days by default, and the employer can reactivate an expired or declined one [[cs_invites]]"]
        ]
      },
      why: "Capital One names CodeSignal on its page for AI and machine learning engineers, and data science candidates report it too [[c1_aiml c1_ds_report]]. Coinbase named it in 2024 for product, engineering and design [[cb_blog]], and one prep guide names it for ElevenLabs. [[cs_customers eleven_aced]]",
      more: [
        "**The data tests fit you better.** The SQL Assessment gives 4 tasks in 60 minutes, from basic SELECT to aggregations, nested queries and complex joins [[cs_sql]]. The Data Science and Data Engineering assessments give 4 tasks in 90 minutes [[cs_ds cs_de]]. The Data Analytics Assessment gives 1 coding task and 14 quiz questions in 70 minutes on downloaded data files. You may explore the files in Excel, Sheets, R or Python, but you write the coding answer in CodeSignal's editor, and outside coding tools are not allowed [[cs_daa]].",
        "**AI-assisted versions have other formats.** The AI-assisted General Coding Assessment is 1 task in 1 hour, the AI-assisted Data Analytics and Data Science tests are 4 tasks in 90 minutes, and AI-assisted Data Engineering is 1 task in 1 hour [[cs_catalog]]. Since April 2026 agentic coding tests have you build with Claude Code, Cursor or Codex inside the test [[cs_agentic_ds]]. Ask which version the invitation is for.",
        "**Capital One.** A data scientist reported four CodeSignal tasks in 90 minutes in August 2026: Python data handling, table work, feature engineering, and a classification or regression model on unbalanced data, judged by precision and recall [[c1_ds_report]]. Its page for AI and machine learning engineers describes a 70-minute test of four data structure and algorithm questions, graded pass or fail, with 10 days to start it but done in one sitting, and its live coding round runs on CodeSignal too [[c1_aiml]].",
        "**Coinbase.** Engineers described one problem in 4 levels, the format that CodeSignal calls the Industry Coding Assessment: 90 minutes, each level building on the last, and Level 4 forcing a refactor that keeps the earlier behavior working [[cs_ica]]. Coinbase's own post says that since March 2026 the first engineering test is an AI-assisted coding test, without naming the platform [[cb_blog_ai]]. A senior analytics engineer reported a screen of 4 SQL and 2 Python questions [[cb_blind]]."
      ],
      breaks: [
        "Leaving a task without submitting it. Unsubmitted code is lost.",
        "Pressing Decline in the Assessment Hub. You can't undo it, though the employer can reactivate the invitation.",
        "Spending one of only 1 to 3 attempts in 180 days on a test you haven't prepared for.",
        "Switching languages halfway, which raises the Suspicion Score.",
        "Expecting the clock to stop when the connection drops."
      ],
      checks: [
        "Read all four tasks first. Finish the ones that you can solve cleanly before the rest, because base points come per completed task and the bonus needs a whole module.",
        "Submit after every improvement and before every switch. Submissions are unlimited, and the best one is graded even if a later one breaks. [[cs_gca_rules]]",
        "Hold to about 17 minutes a task, and move on when stuck. CodeSignal says it doesn't expect everyone to solve every task. [[cs_prep]]",
        "Rehearse in the practice area, which employers can't see and which has the same question types as the real test. [[cs_practice cs_oct26]]",
        "If the connection drops, refresh the page to reconnect. If you're shut out, write at once to support@codesignal.com and to the employer. [[cs_interrupt cs_cooldown]]",
        "Look up syntax and type it in, don't paste it. Searching how a method works is allowed, searching for the logic of a solution isn't, and the standard GCA bans AI even for syntax. [[cs_search]]"
      ],
      next: [
        { q: "Which language?", a: "The one you're fastest in, for you Python 3. Stay with it for the whole test." },
        { q: "A test case fails and you can't see why?", a: "Check the edge cases in the task text first: empty input, ties, the largest size. Then submit what passes and move on." }
      ],
      q: "40 minutes into the GCA, tasks 1 and 2 are solved and submitted, task 3 is half done, and task 4 is unread. How do you spend the last 30 minutes?",
      a: "First I read task 4 for two minutes, so that I know whether it's quicker than finishing task 3. The tasks vary in difficulty, but usually task 3 is the better bet, because a completed task adds base points and I already know half of it. So I spend about 20 minutes finishing task 3, and I submit each time a version passes more cases, because the best submission counts even if a later one breaks. If task 3 works with 8 minutes left, I submit it and try the simplest version of task 4, even a slow one, since a partly correct submission may still earn points and an empty one earns none. I don't paste code or switch languages, which would raise the Suspicion Score. In the last minute I make sure that everything I've written is submitted, because unsubmitted code is lost.",
      short: "First I read task 4 for two minutes, to see whether it's quicker than finishing task 3. Usually task 3 is the better bet, so I spend about 20 minutes on it and submit each time a version passes more cases. With the time left, I try the simplest version of task 4. In the last minute I check that everything is submitted, because unsubmitted code is lost.",
      points: ["**Read task 4.** Two minutes show whether it's quicker than finishing task 3.", "**Finish task 3.** A completed task adds base points, and you already know half of it.", "**Submit every gain.** The best submission counts, even if a later version breaks.", "**Simple task 4.** With time left, try even a slow version, because an empty task earns nothing.", "**Last-minute check.** Make sure that everything is submitted, because unsubmitted code is lost."],
      basis: "know",
      s: "cs_gca_rules cs_score cs_suspicion"
    },
    {
      id: "cschanges",
      group: "coding",
      imp: "less",
      title: "What CodeSignal changed in 2025 and 2026",
      terms: ["suspicion-score", "proctoring"],
      what: "CodeSignal changed more in these two years than any other vendor: tests with an AI assistant, tighter proctoring, and new rules on sharing a score. If an invitation names one of these features, read this first. CodeSignal's monthly update pages refuse automated reading, so the rows from January, July, October, November and December 2026 rest on search summaries of them: check the live page if a row decides what you do.",
      table: {
        head: ["When", "What changed"],
        rows: [
          ["May 2025", "Tests with its AI assistant Cosmo, as a full co-pilot or as lighter guided support [[cs_ai2025]]"],
          ["January 2026", "A rejected proctored result expires at once [[cs_jan26]]. The catalog now has a Kubernetes Administration Assessment, a RAG Assessment and an Agentic RAG Pipelines test [[cs_catalog]]"],
          ["April 2026", "Employers can have Cosmo build a test from a job description [[cs_apr26]]"],
          ["July 2026", "Prep sites say that a score can now be shared again only into a test with the same AI setting. CodeSignal's own notes on it couldn't be read to confirm this [[cs_jul26]]"],
          ["September 2026", "Newly written conversation questions for its AI interviewers come one at a time. The retirement of Python 2 has started [[cs_sep26]]"],
          ["October 2026", "Text pasted from Cosmo's chat is no longer flagged. The practice area gets the same question types as the real test [[cs_oct26]]. A new LLM Prompt Evaluation Assessment: 3 tasks in 1 hour [[cs_catalog]]"],
          ["November 2026", "A minimum proctoring rule, languages limited per question, and up to 10 custom practice questions [[cs_nov26]]"],
          ["December 2026", "No change for candidates [[cs_dec26]]"]
        ]
      },
      why: "Less important: these change how a test runs, not what it asks. They matter on the day if the invitation names an AI setting or proctoring.",
      more: [
        "**Agentic Interviewing.** In a live interview, one question type has you work alongside Claude Code, Codex or Cursor [[cs_agentic]]. Since April 2026 agentic coding tests do the same inside an assessment [[cs_agentic_ds]].",
        "**Why the rules got tighter.** CodeSignal says the share of proctored attempts flagged for cheating or fraud rose from 16% in 2024 to 35% in 2025. [[cs_fraud]]"
      ],
      breaks: [
        "Using a 2024 guide that doesn't know about AI settings.",
        "Counting on an old score being shared into a test with a different AI setting.",
        "Coding in Python 2 syntax."
      ],
      checks: [
        "Ask which AI setting the test uses: none, guided support, or a full co-pilot.",
        "In an AI-assisted test, use the assistant's own chat and paste from nothing else.",
        "Ask whether a recent certified score can be shared instead of a new attempt, and whether the AI setting has to match [[cs_hub]].",
        "Use the practice area, which now has the same question types as the real test.",
        "Write Python 3 only."
      ],
      q: "The invitation says that the test is AI-assisted with Cosmo. What does that change about how you work?",
      a: "It changes the tools, not the standard. I may use Cosmo as the test allows. Search summaries of CodeSignal's October 2026 notes say that text pasted from Cosmo's own chat is no longer flagged, while pasting from any other tool still is, so I keep other AI apps closed. I still read the task myself first and decide the approach, because the employer sees how I worked, not only the result. I ask Cosmo for small, checkable pieces, such as a parsing step or a syntax reminder, and I test every piece before I submit it. If its code is wrong, I fix it and I know why. Before I start, I also ask whether a score from this test could later stand in for a test without AI, since prep sites say a shared score must match the AI setting.",
      short: "It changes the tools, not the standard. I use Cosmo as the test allows, keep other AI apps closed, and paste from nothing else. I still read the task and decide the approach myself, ask Cosmo for small, checkable pieces, and test each one before I submit it. Before I start, I ask whether the score could later stand in for a test without AI.",
      points: ["**Only Cosmo.** Use it as the test allows, and keep other AI apps closed.", "**You decide.** Read the task and choose the approach first, because the employer sees how you worked.", "**Small pieces.** Ask for things you can check, such as a parsing step or a syntax reminder.", "**Test each piece.** If its code is wrong, fix it and know why.", "**Ask about sharing.** Prep sites say that a shared score must match the AI setting."],
      basis: "know",
      s: "cs_oct26 cs_jul26 cs_ai2025"
    },
    {
      id: "hackerrank",
      group: "coding",
      imp: "more",
      title: "HackerRank: credit per hidden test case",
      terms: ["hidden-test-case", "partial-credit", "similarity-check", "proctoring"],
      what: "Each employer builds its own HackerRank test from the library: coding, SQL, multiple choice and project tasks, whose editor moved to VS Code in October 2025, when code repository tasks also came to tests [[hr_oct25]]. Coding earns credit for each hidden test case that passes. Code that you never ran or submitted scores nothing at time-out.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Scoring", "Coding: credit for each hidden test case passed, with 8 to 15 cases recommended to employers [[hr_hidden hr_cases]]. SQL: full marks or zero by default, as in the topic \"SQL in a timed test: exact output\""],
          ["Limits", "Python 3.14.2 gets 10 seconds and 512 MB per case, 1,024 MB with pandas, numpy and pyspark. MySQL 8.0.33 and PostgreSQL 14.3 get 60 seconds [[hr_env]]. Switching language resets the editor [[hr_coding]]"],
          ["Hidden cases", "Run Code runs them and shows your own output and debug prints, though not the expected output, unless the question's author turned that off [[hr_hidden]]"],
          ["Time-out", "Code that was never run or submitted is not scored, and code that was run but not submitted is graded on its last run [[hr_timeout]]"],
          ["Proctoring", "Paste and tab tracking on by default, and a code similarity check [[hr_oct25]]. Employers can add Secure Mode, Proctor Mode, part of the AI add-on (a screenshot every 15 seconds, a webcam image every 5 where the test collects your details, copy and paste off, one monitor) [[hr_proctor]], or the desktop app, which closes overlay tools [[hr_desktop]]. 2026 added phone and tablet detection in January and gaze detection in July, in limited release [[hr_jan26 hr_jul26n]]. Since April 2026 a replay records the whole screen, and a webcam check of face and lighting runs before the start [[hr_apr26]]"]
        ]
      },
      why: "Twilio says its tests and live interviews may use HackerRank [[twilio_res]], and Exiger's own recruiter posting names it [[exiger_job]]. Reports add Comcast FreeWheel, Affirm (engineering), Salesforce and a Snowflake support test [[sf_scaler affirm_gd snow_gd]]. Amazon lists it among its formats and ties it to software development engineer roles, so it is unlikely in a support or consultant test [[amazon_faq]].",
      more: [
        "**Study from HackerRank's own lists for the role.** Its Data Engineer role lists Problem Solving (Basic), SQL (Intermediate), system design, Spark, Hadoop and Kafka. Its Data Analyst role lists SQL (Advanced), Python (Basic), statistics, Excel, Power BI and Tableau. SQL (Advanced) covers window functions, recursive CTEs, execution plans, stored procedures and prepared statements. [[hr_de_role hr_da_role hr_sqladv]]",
        "**AI now runs through it too.** Employers can turn on an AI assistant, guarded or not, and the onboarding screen says whether it is on [[hr_ai]]. Since October 2026 they also choose which AI models are allowed. AI Fluency grades began in January 2026, but since October 2026 single-file coding questions get none; project and code repository questions keep them [[hr_jan26 hr_oct26]]. The plan, build and review tasks of July 2026, written like support tickets, are for live interviews [[hr_jul26 hr_jul26n]].",
        "**Fast coders can be flagged.** An unsigned HackerRank marketing article warns that its detector may flag a legitimate fast coder [[hr_detect]], so work in a way that looks normal: type, run, fix, run again.",
        "**Twilio.** Candidate reports from 2021 to 2024 describe 90 to 120 minutes, most often 90, with one to three problems, mostly at LeetCode medium level. A Toronto software engineer II had 100 minutes for one medium in autumn 2024. Lengths vary by team: another software engineer II had three mediums in 50 minutes, and a 2025 one about 3 hours [[twilio_gd twilio_lc twilio_card]]. Practice two medium problems in 90 minutes in HackerRank's editor, and see the topic \"Your next four tests\".",
        "**Other changes in 2026.** Tests in your own offline editor ended in April, and the desktop app now blocks screen mirroring [[hr_apr26]]. HackerRank doesn't reschedule tests, so ask the employer, and every test needs a computer: iPads are not supported [[hr_before]]."
      ],
      breaks: [
        "Switching language in the middle of a question, which resets the editor.",
        "Debug prints left in code that is graded on what it prints, which break an exact match.",
        "MySQL-only syntax in a test that runs another database.",
        "Pasting code in, leaving the tab, a second monitor, or a virtual machine.",
        "Assuming that an AI assistant is allowed because the platform has one."
      ],
      checks: [
        "Submit a plain, correct version early, then improve it. Each passed case counts on its own.",
        "Write for the hidden cases, which target boundary values and errors: empty input, ties, duplicates, nulls, and inputs large enough to hit the 10-second limit.",
        "Run your code before time is up. Code that was never run or submitted scores nothing.",
        "Study the skills list of the role that the job matches, at its level.",
        "Take the sample test on the same Mac and browser. If the invitation names the desktop app, install it and grant its macOS permissions the day before. [[hr_before hr_app]]"
      ],
      next: [
        { q: "Can you see the hidden cases?", a: "Not their expected output. Run Code shows what your own code printed on them, unless the author turned that off, and print statements help you debug. Still write and test the edge cases yourself." }
      ],
      q: "A Python question has 12 hidden test cases. Your first version passes the 3 sample cases. What do you do next, and why?",
      a: "I submit it right away, because each hidden case that passes earns credit on its own, and a submitted version is safe if time runs out. Then I test the edges that hidden cases usually target: an empty input, a single item, ties, duplicates, negative numbers or nulls if they're allowed, and the largest size in the constraints. I write each one as a small custom input and run it. If the largest input is slow, I look for a loop inside a loop, because Python gets about 10 seconds per case. After each fix I run the samples again, so that I don't break what worked, and I submit again. I don't paste code from anywhere, and I stay in the tab, because pastes and tab switches are tracked by default.",
      short: "I submit it right away, because each hidden case that passes earns credit on its own, and a submitted version is safe if time runs out. Then I test the edges: an empty input, a single item, ties, duplicates and the largest size. If the largest one is slow, I look for a loop inside a loop. After each fix I run the samples again, then submit again.",
      points: ["**Submit now.** Each hidden case that passes earns credit on its own, and a submitted version is safe if time runs out.", "**Test the edges.** An empty input, a single item, ties, duplicates, and negative numbers or nulls if they're allowed.", "**Try the largest.** Python gets about 10 seconds a case, so if it's slow, look for a loop inside a loop.", "**Fix and resubmit.** Run the samples again after each fix, then submit again.", "**Stay in the tab.** Pastes and tab switches are tracked by default."],
      basis: "know",
      s: "hr_hidden hr_env hr_timeout"
    },
    {
      id: "exactsql",
      group: "coding",
      imp: "more",
      title: "SQL in a timed test: exact output",
      terms: ["hidden-test-case"],
      see: "coding#t-nth coding#t-latest",
      what: "HackerRank compares your SQL output with the expected output exactly: the values and the columns, and the row order when the task asks for one. By default a SQL question earns full marks or zero, though the employer can give partial credit by hand, and 9.0 does not match 9. Most lost points are formatting, not logic. [[hr_db hr_sqltime]]",
      table: {
        head: ["Habit", "Why it keeps points"],
        rows: [
          ["Return exactly the columns asked for, in the order asked", "An extra or a missing column fails the match [[hr_db]]"],
          ["Add ORDER BY whenever an order is implied, with a tie-breaker", "Row order counts when the task asks for one, and the question's author decides whether it counts [[hr_db]]"],
          ["Use ROUND or CAST so that numbers print as expected", "9.0 does not match 9 [[hr_db]]"],
          ["Write the dialect of the test's engine", "HackerRank runs MySQL 8.0.33, PostgreSQL 14.3, SQL Server 2022, Oracle 11g or DB2 10.5 [[hr_env]]. TestGorilla's SQLite tests reject MySQL-only commands [[tg_coding]]"],
          ["Check the sample output by eye before you submit", "One stray character scores zero"]
        ]
      },
      why: "SQL runs through more of your screens than any other skill, and an exact-match grader turns a right idea into zero points. [[hr_db]]",
      more: [
        { title: "An example of the habits", code: "SELECT region,\n       ROUND(AVG(amount), 2) AS avg_amount\nFROM orders\nGROUP BY region\nORDER BY avg_amount DESC, region;", note: "Only the two columns asked for, rounded to 2 places, sorted as asked, with region as the tie-breaker. The table and the task are made up for practice." },
        "**Time per question.** HackerRank's advice to employers is 15 minutes for an easy SQL question, 30 for a medium one and 45 to 60 for a hard one. [[hr_sqltime]]"
      ],
      breaks: [
        "SELECT * or an extra helper column left in the final query.",
        "No ORDER BY when the task asks for an order.",
        "An average printed with 6 decimals when 2 were asked.",
        "A function that the engine doesn't have, such as MySQL's IFNULL in PostgreSQL."
      ],
      checks: [
        "Before you write, copy the expected column names and their order from the task.",
        "Always end with ORDER BY when the task says highest, lowest, first or sorted, and add a tie-breaker.",
        "Round or cast every computed number to the format in the sample output.",
        "Check which engine the question runs, and use its functions.",
        "Run, compare with the sample row by row, then submit."
      ],
      next: [
        { q: "The task gives no order?", a: "Sort by the key columns anyway. It costs nothing and protects against a grader that expects one." }
      ],
      q: "The task says \"list each region with its average order amount, rounded to 2 decimals, highest first\". Your query returns the right numbers but scores zero. Name the likely reasons.",
      a: "Because the grader matches the output exactly, I'd check formatting before logic. First, the order: if I left out ORDER BY, or sorted by region instead of the average, the rows don't match, and with two regions on the same average I need a tie-breaker. Second, the rounding: if I printed AVG without ROUND, I get extra decimals, and 9.0 is not 9, so the format must match the sample. Third, the columns: an extra column, such as a count I used for checking, or the columns in another order, fails the match. Fourth, the engine: a function that works in MySQL may fail in PostgreSQL. So I'd compare my output with the sample row by row, fix the order, the rounding and the columns, run it once more, and submit.",
      short: "The grader matches the output exactly, so I check formatting before logic. The likely reasons are a missing ORDER BY or tie-breaker, an average printed without ROUND, an extra column or columns in another order, and a function that the test's engine doesn't have. I compare my output with the sample row by row, fix what differs, run it once more, and submit.",
      points: ["**Row order.** ORDER BY is missing, sorts by region, or has no tie-breaker for equal averages.", "**Rounding.** AVG without ROUND prints extra decimals, and 9.0 is not 9.", "**Columns.** A helper column is left in, or the columns come in another order.", "**Engine.** A function that works in MySQL may fail in PostgreSQL.", "**Compare by row.** Check your output against the sample, fix it, run it once more, and submit."],
      basis: "know",
      s: "hr_db hr_env"
    },
    {
      id: "coderpad",
      group: "coding",
      imp: "less",
      title: "CoderPad: timed Screen tests and live pads",
      terms: ["hidden-test-case"],
      what: "CoderPad has two products. Screen is a timed test with a time limit on each question. Interview is a live coding pad that you share with an interviewer. A Screen question that times out is submitted automatically and keeps its points, but the graders differ from the checks that you can run.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Scoring", "Automatic submit at time-out. The graders are not the visible checks. Some employers add a Request retake button to the results email [[cp_screen]]"],
          ["Proctoring", "Question text can't be copied, and multiple-choice questions are timed by default. If the employer turns them on: full screen with a 10-second grace period, and one follow-up question that ChatGPT asks about part of your code. Webcam proctoring only for Enterprise customers, on request [[cp_cheat]]"],
          ["Help allowed", "Stack Overflow and Google for programming help in Screen, but nobody else may solve it [[cp_screen]]. AI Assist only where the employer turns it on [[cp_cand]]"],
          ["Live pads", "AI Assist in Ask, Edit and Plan modes, and every prompt is saved in the playback [[cp_ai]]"]
        ]
      },
      why: "Candidate reports on your employer cards name it for Onebrief and Fieldguide engineers and for a Coinbase SQL screen, and a prep guide for ElevenLabs software engineers [[cards]]. Meta's AI-enabled coding round runs on CoderPad, but Meta is not on your list. [[meta_hi cp_meta]]",
      breaks: [
        "Leaving full screen for more than 10 seconds, when the test runs in full screen.",
        "Switching languages on a question that has a database attached, which can cut off the database.",
        "A phone on the desk.",
        "The Dvorak keyboard layout, which it doesn't support."
      ],
      checks: [
        "Write your own edge-case tests, because the graders differ from the visible checks.",
        "Keep the code runnable at every moment, since time-out submits what is there.",
        "Look up syntax freely where the guide allows it, and practice in CoderPad's free sandbox, which has no AI Assist. [[cp_prep]]",
        "Be ready to explain any part of your code, in case the employer turned on the AI follow-up question.",
        "In a live pad with AI Assist on, say what you ask it and why you accept or reject the answer. The interviewer can replay it."
      ],
      q: "In a CoderPad Screen test, your function passes all the visible checks with 10 minutes left. What do you do with the time?",
      a: "I don't stop, because the graders are not the same as the checks I can see. I write a few cases of my own: an empty input, one item, duplicates, the largest input that the task allows, and any special value it mentions, such as zero or a negative number. I run each one and compare the result with what I work out by hand. If one fails, I fix it and run all the visible checks again, so that I don't break them. I keep the code runnable at every step, because if time runs out CoderPad submits whatever is there. If the test runs in full screen, I stay in it the whole time. And I make sure that I can explain each part of my code, since the employer can turn on a follow-up question that an AI asks about it.",
      short: "I don't stop, because the graders are not the same as the checks I can see. I write a few cases of my own: an empty input, one item, duplicates, and the largest input that the task allows. I run each one, compare the result with what I work out by hand, and rerun the visible checks after any fix. I keep the code runnable, because if time runs out CoderPad submits whatever is there.",
      points: ["**Don't stop.** The graders are not the same as the checks you can see.", "**Your own cases.** An empty input, one item, duplicates, the largest input, and any special value the task mentions.", "**Check by hand.** Compare each result with what you work out yourself, and rerun the visible checks.", "**Keep it runnable.** If time runs out, CoderPad submits whatever is there.", "**Explain your code.** The employer can turn on a follow-up question that an AI asks about it."],
      basis: "know",
      next: [
        { q: "May you look things up?", a: "In a Screen test, yes: Stack Overflow and Google are allowed for programming help, but nobody else may solve it [[cp_screen]]. AI Assist is allowed only where the employer turns it on [[cp_cand]]." },
        { q: "A question times out before you finish?", a: "It's submitted as it stands and keeps its points, so keep the code runnable at every moment. Some employers add a Request retake button to the results email [[cp_screen]]." },
        { q: "It's a live pad with an interviewer?", a: "Say what you ask AI Assist, if it's on, and why you accept or reject its answer. Every prompt is saved in the playback, so the interviewer can replay it [[cp_ai]]. Practice first in CoderPad's free sandbox, which has no AI Assist [[cp_prep]]." }
      ],
      s: "cp_screen cp_cheat"
    },
    {
      id: "karat",
      group: "coding",
      imp: "less",
      title: "Karat: a live interview run by an outside engineer",
      terms: ["edge-case"],
      what: "Some employers hand the first technical interview to Karat. A Karat engineer runs it on video: 45 to 60 minutes, with 30 to 45 of them for coding. The score is mainly how far you get through a problem in parts, and the next part opens only when the current one works.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Classic", "45 to 60 minutes, at least half of it coding: 10 to 20 of introduction and 30 to 45 of coding. ChatGPT only for documentation lookups, never for an approach or a solution, and only if you tell the interviewer [[karat_faq karat_best]]"],
          ["NextGen", "About an hour, with 50 minutes on a project with several files, Karat's built-in AI assistant only and no web search, in Python, Java, JavaScript, TypeScript or Ruby. A demo editor opens up to 48 hours ahead [[karat_nextgen]]"],
          ["Scoring", "Mainly progress through the parts. Optimal code comes second. A slight penalty when the interviewer has to point out an edge case [[karat_best]]"],
          ["Integrity and a redo", "Recorded. Flags don't change the score or stop the interview, you are not told of them, and the employer decides [[karat_integrity]]. Where the employer offers a Redo, an email after the interview gives you 24 hours to ask for one, and both results go to the employer [[karat_redo]]"]
        ]
      },
      why: "Exiger's own recruiter posting names Karat for technical assessments, but not for which roles [[exiger_job]]. A 2025 CircleCI report describes a live Karat round [[cards]].",
      breaks: [
        "Spending ten minutes looking for a better approach before anything works.",
        "Saying \"done\" before checking edge cases.",
        "A tablet, or a slow connection.",
        "Using an outside AI tool or a web search in a NextGen interview."
      ],
      checks: [
        "Get each part working quickly, because progress is the main score.",
        "Spend no more than a minute or two hunting for a better approach.",
        "Run your code as often as you like. Running is not penalized.",
        "Take 30 to 60 seconds to check edge cases before you say that you are done.",
        "Stick to common data structures, which is all the problems need."
      ],
      q: "In a Karat interview, part 1 works, and you can see a faster approach. What do you do?",
      a: "I say it out loud in one sentence, and then I move on to part 2 with the code that works. Karat scores mainly how far I get through the parts, and part 2 opens only once part 1 works, so a faster version of part 1 earns less than reaching part 2. Before I move on, I take 30 to 60 seconds to check the edge cases, such as an empty list or a tie, because there is a slight penalty if the interviewer has to point one out. If time is left at the end, I come back and improve part 1, and I explain the trade-off: what it costs now and what it saves on large inputs. I keep to plain lists, dictionaries and sets, which is all the problems need.",
      short: "I say the faster approach out loud in one sentence, then move on to part 2 with the code that works, because Karat scores mainly how far I get. Before I move on, I take 30 to 60 seconds to check the edge cases, since there's a slight penalty if the interviewer has to point one out. If time is left at the end, I come back and improve part 1.",
      points: ["**Say it.** Name the faster approach in one sentence.", "**Move on.** Karat scores mainly how far you get, and part 2 opens only once part 1 works.", "**Check the edges.** Take 30 to 60 seconds, because there's a slight penalty if the interviewer points one out.", "**Come back.** With time left, improve part 1 and explain the trade-off.", "**Plain structures.** Lists, dictionaries and sets are all the problems need."],
      basis: "know",
      next: [
        { q: "May you use ChatGPT or a web search?", a: "In the classic interview, only to look up documentation, never an approach or a solution, and only if you tell the interviewer [[karat_faq karat_best]]. In NextGen you may use only Karat's built-in AI assistant, with no web search [[karat_nextgen]]." },
        { q: "You get stuck on a part?", a: "Get something working first, because the next part opens only when the current one works. Spend no more than a minute or two hunting for a better approach, and run your code as often as you like: running isn't penalized [[karat_best]]." },
        { q: "The interview goes badly?", a: "Look for an email afterwards: where the employer offers a Redo, you have 24 hours to ask for one. Both results go to the employer [[karat_redo]]." }
      ],
      s: "karat_best"
    },
    {
      id: "codility",
      group: "coding",
      imp: "less",
      title: "Codility: correctness and scalability, scored after you finish",
      terms: ["similarity-check"],
      what: "A Codility test runs 30 minutes to 2 hours under one time limit, with no pause and an automatic submit at the end. Its full tests run only after you finish: one set for correctness and one for scalability. The time you use doesn't change the score.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Time", "30 minutes to 2 hours, no pause [[cod_time]]"],
          ["Scoring", "Correctness and scalability tested separately after you finish. Code must compile [[cod_score]]"],
          ["Integrity", "A similarity check against more than 12 million assessments, for coding tasks only: not SQL, project, bug-fix or multiple-choice tasks [[cod_integrity]]. A second display stops a proctored test from starting [[cod_setup]]. AI on or off per task [[cod_ai]]"],
          ["Libraries", "Standard libraries only, unless the task says otherwise [[cod_libs]]"]
        ]
      },
      why: "Blind threads, most of them old, name Codility for Microsoft software engineers: the 2022 thread cited here describes 2 problems in 70 minutes, and others 2 to 4 problems in 60 to 140 minutes. None is for procurement, which is your Microsoft role [[ms_blind]]. Your employer cards add a Codility test in an undated Inovalon internship report and in a 2020 Shift5 engineer report [[cards]].",
      breaks: [
        "Code that doesn't compile when time runs out.",
        "A second monitor during a proctored test.",
        "A phone or a tablet.",
        "A solution that is right on small inputs and too slow on large ones."
      ],
      checks: [
        "Make sure the code compiles before time runs out.",
        "Design for large inputs, because scalability is tested on its own.",
        "Use the whole time. Time used doesn't count against you.",
        "Test corner cases yourself, because the correctness tests check them.",
        "If the invitation asks for the Codility App (macOS or Windows), install it the day before [[cod_cand]]. For a proctored test, run the setup check first: the clock starts after it [[cod_setup]].",
        "Practice on the 30-minute demo test and its lessons. [[cod_demo cod_lessons]]"
      ],
      q: "Your Codility solution is correct but uses a loop inside a loop on a list that can hold 100,000 items. You have 25 minutes left. What do you do?",
      a: "I keep the working version safe first: I copy it into a comment or note the approach, so that I can go back if the new version breaks. Then I look for a way to avoid the inner loop, because Codility tests scalability separately, and 100,000 items times 100,000 is ten billion steps, far too slow. Often a dictionary or a set makes the lookup constant time, or sorting once lets me walk the list with two pointers. I write the faster version, test it on the same small cases as before, and add one large case to see that it runs quickly. Since the time I use doesn't affect the score, I use the 25 minutes fully. Two minutes before the end I make sure that the final code compiles.",
      short: "I keep the working version safe, then look for a way to avoid the inner loop, because Codility tests scalability separately and 100,000 times 100,000 is ten billion steps. Often a dictionary or a set does it, or sorting once and walking the list with two pointers. I test the faster version on the same small cases plus one large one. Two minutes before the end, I make sure it compiles.",
      points: ["**Save a copy.** Keep the working version, so that you can go back.", "**Why change it.** Scalability is tested on its own, and the inner loop means ten billion steps.", "**Drop the loop.** Use a dictionary or a set, or sort once and walk the list with two pointers.", "**Test again.** Run the same small cases, plus one large case for speed.", "**Use the time.** It doesn't change the score, so use it all, and check at the end that the code compiles."],
      basis: "know",
      next: [
        { q: "You need a break halfway?", a: "There isn't one: the clock never pauses, and the test submits itself at the end [[cod_time]]. Plan to sit for the whole length, 30 minutes to 2 hours." },
        { q: "The test is proctored?", a: "Unplug the second display, because it stops a proctored test from starting, and run the setup check first, since the clock starts only after it [[cod_setup]]. If the invitation asks for the Codility App, install it the day before [[cod_cand]]." },
        { q: "May you use AI or import a library?", a: "AI only on a task where it's switched on, and only the standard libraries, unless the task says otherwise [[cod_ai cod_libs]]. Write your own code too: coding tasks go through a similarity check against more than 12 million assessments [[cod_integrity]]." }
      ],
      s: "cod_score cod_time"
    },
    {
      id: "testgorilla",
      group: "coding",
      imp: "less",
      title: "TestGorilla: short tests where a skip counts as wrong",
      terms: ["hidden-test-case", "proctoring"],
      what: "An employer picks up to 5 short tests from TestGorilla's library. Most multiple-choice tests have 12, 15 or 20 questions in about 10 minutes, so 30 to 50 seconds a question, and coding tests take 15 to 35 minutes. You can't go back, a wrong answer costs nothing, and a skipped one counts as wrong.",
      table: {
        head: ["Part", "What to know"],
        rows: [
          ["Scoring", "No penalty for wrong answers, but a skip counts as wrong [[tg_guide]]. Coding scores the share of hidden cases passed, and an exception or a timeout in any case gives 0% for the test. A changed function signature stops it compiling [[tg_coding]]"],
          ["Proctoring", "An honesty agreement that bans AI, full screen, webcam snapshots every 15 seconds unless the employer turns them off [[tg_snap]], one display (a second monitor is blocked by default since late 2026) [[tg_notes]], and ID checks since December 2025 on the plan that includes them, when the employer turns them on [[tg_dec25]]"],
          ["Time and retakes", "An employer can add up to 90% extra time to a test, so ask before you start if you need it [[tg_settings]]. The link works once, and a retake happens only if the employer allows it. At time-out only submitted answers are kept [[tg_retake]]"]
        ]
      },
      why: "BJAK is the one employer in your tracker where candidate reports name it, in at least 2 of its reports [[cards]]. Its tests are short and its rules are strict, so read this if an invitation names it. [[tg_library]]",
      breaks: [
        "Skipping a hard question, which scores as wrong and can't be revisited.",
        "Changing the function signature in a coding test, which gives 0%.",
        "Writing MySQL syntax in a SQLite test.",
        "Moving the mouse off the page: the question hides and the timer runs on. [[tg_cheat]]"
      ],
      checks: [
        "Answer every item. A skip is scored wrong and you can't go back.",
        "Budget 30 to 50 seconds a multiple-choice question, from the count and the time on the start screen. [[tg_settings]]",
        "Use the practice questions where a test starts with them. They don't count.",
        "Submit written answers before time runs out, because only submitted answers are kept.",
        "Guard coding answers against exceptions and timeouts, and never change the function signature.",
        "Write SQLite syntax in SQLite tests."
      ],
      q: "A TestGorilla question stumps you after 25 seconds. Do you skip it or guess?",
      a: "I guess. On TestGorilla a skipped question counts as wrong, a wrong answer costs nothing extra, and I can't go back to it later. So a guess can only help. I rule out the options that I know are wrong, pick the most likely of the rest, and move on, because the next question has its own time and may be easy. I don't move the mouse off the page to think, since the question hides and the timer keeps running. If it's a coding test instead, the logic is different: I make sure that my code never throws an exception and never times out on any case, and I don't touch the function signature, because any of those gives 0% for the whole test.",
      short: "I guess. On TestGorilla a skipped question counts as wrong, a wrong answer costs nothing extra, and I can't go back to it later. So I rule out the options that I know are wrong, pick the most likely of the rest, and move on. I keep the mouse on the page, because if it leaves, the question hides and the timer keeps running.",
      points: ["**Guess.** A skip counts as wrong, and a wrong answer costs nothing extra.", "**No way back.** You can't return to a question later.", "**Rule out first.** Drop the options you know are wrong, then pick the most likely one.", "**Mouse on the page.** If it leaves, the question hides and the timer keeps running.", "**Coding differs.** An exception, a time-out or a changed function signature gives 0% for the whole test."],
      basis: "know",
      next: [
        { q: "You need more time?", a: "Ask the employer before you start, because it can add up to 90% extra time to a test [[tg_settings]]. Once you begin, submit each written answer before time runs out: only submitted answers are kept [[tg_retake]]." },
        { q: "May you use AI or a second monitor?", a: "No to both: the honesty agreement bans AI, and a second monitor is blocked by default. Expect full screen too, and webcam snapshots every 15 seconds unless the employer turns them off [[tg_snap tg_notes]]." },
        { q: "The link won't open a second time?", a: "Write to the employer, because the link works once, and a retake happens only if the employer allows it [[tg_retake]]." }
      ],
      s: "tg_guide tg_coding"
    }
  ];
})();
