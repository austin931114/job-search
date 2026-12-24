// First calls and final steps, part 3a: the first calls (recruiter, AI interviewer, the introduction, the hiring manager)
// and what comes after every round (your questions, thank-you notes, follow-up). Every company and number in a sample
// answer is made up for practice. basis: 'sample' is a sample answer, 'frame' has [blanks] to fill in, 'know' is knowledge.
(function () {
  var G = window.INTERVIEW.hire;
  G.topicGroups = [
    { id: "calls", title: "The first calls" },
    { id: "hard", title: "Hard questions, honest answers" },
    { id: "agency", title: "Staffing agencies and contracts" },
    { id: "pay", title: "Pay" },
    { id: "offer", title: "The offer and the final checks" },
    { id: "after", title: "Your questions, and what to do after each round" },
    { id: "mandarin", title: "Mandarin and bilingual interviews" }
  ];
  G.topics = (G.topics || []).concat([
    // ------------------------------------------------------------ the first calls
    {
      id: "aiscreen",
      group: "calls",
      imp: "more",
      title: "When the first interviewer is an AI",
      why: "It is common in tech, it is growing, and it costs little to prepare for. In a 2026 survey by Greenhouse, a hiring software vendor, 52% of 568 US hiring managers and recruiters said their employers already use AI interviewers. [[gh_2026]]",
      terms: ["recruiter-screen"],
      what: "Some first interviews are run by software: a voice, chat or video agent asks the questions, and a model scores the answers. In Gartner's survey from the third quarter of 2025, 9% of candidates had done one, and 15% in technology. [[gartner_ai]] Most candidates are not clearly told in advance. [[gh_candai]]",
      table: {
        head: ["One documented scorer counts", "It does not count"],
        rows: [
          ["Concrete past actions and their results", "\"I would...\" and \"I'm good at...\""],
          ["Each skill on the job's rubric, scored 1 to 5, set before anyone interviews", "Accent, pace, pauses and filler words"],
          ["Evidence. When there is too little, it says so instead of guessing", "Disability, health or pregnancy, if you mention them"],
          ["It reports to a person", "It never recommends whether to hire"]
        ]
      },
      more: [
        "**Where the facts come from.** The table is from Amazon Connect Talent, a product that AWS sells to employers, and not a statement about how Amazon itself hires. [[connect_scoring]] HireVue says that its customers approve the questions and the rubric, that candidates can ask for a path without AI, and that people make the decision. [[hirevue]]",
        "**The rules depend on the place.** New York City requires a bias audit and notice 10 business days before such a tool is used. [[nyc144]] California's rules on automated decision systems apply since October 1, 2025. [[ca_ads]] In Illinois, since January 1, 2026, an employer may not use AI that discriminates in hiring, and must give notice when it uses AI for such decisions. Rules proposed on December 18, 2026 say how, and they are not final. For a recorded video that AI analyzes, the employer needs your consent first, if the job is based in Illinois. [[il_act il_rules il_video]] Colorado's rewritten law starts on January 1, 2027 and its rules on January 14, but the Attorney General's office says it will not enforce the law for the first three months. The lawsuit against the older version, which the Justice Department had joined, has been dropped. [[co_sb189 co_ai co_ag doj_co]] Virginia has no law on AI in hiring as of December 2026. The governor proposed AI bills on December 10, 2026, for the 2027 session. [[va_ai]] Federal anti-discrimination law still applies everywhere, and no federal AI hiring law has passed. But the EEOC took down its AI guidance in 2025 and says it will not bring disparate impact cases, and a December 2025 executive order told the Justice Department to challenge state AI laws. [[cooley_eeoc eeoc_nep eo14365]]",
        "**Not everyone likes them.** In Greenhouse's 2026 candidate survey, 38% of US candidates had left a process because it included an AI interview, and 70% of those assessed by AI said it was not clearly disclosed beforehand. [[gh_candai hrdive_aiquit]] Leaving is your right, but it ends that application.",
        "In the same survey, of 2,950 job seekers in 5 countries, 63% of the US job seekers had faced an AI interview. [[gh_candai]]"
      ],
      breaks: [
        "Hypothetical answers (\"I would...\"), which the documented scorer does not count. [[connect_scoring]]",
        "Reading an AI-written script. In a 2025 survey by Greenhouse, a hiring software vendor, 32% of US hiring managers said they had caught candidates doing it. [[gh_2025]]",
        "Long silences while you think, if the agent moves on. Say \"Let me think for a moment\" first.",
        "Not asking for an accommodation or a human interview when you need one."
      ],
      checks: [
        "Ask the recruiter: \"Does any step use an AI interviewer, or a recorded video that is scored? Is there another option?\"",
        "Answer every question with one real situation: what happened, what you did, and the result with its number.",
        "Practice with a timer: 60 to 90 seconds an answer.",
        "Test the microphone and camera, and use a quiet room."
      ],
      next: [
        { q: "The agent asks a follow-up you did not expect.", a: "Answer it the same way: one real example, your own part, and the result." },
        { q: "\"Do you agree to AI analysis of this interview?\"", a: "Your choice. If you want a human interview or an accommodation, ask before you start." }
      ],
      q: "An AI interviewer asks: \"Tell me about a time you solved a hard technical problem.\"",
      a: "At [employer or client], [the system] had a problem: [what was going wrong, in one sentence, with a number if you have one]. It mattered because [who it hurt, and how]. I was responsible for [your part]. First I [the first check you made], and that showed [what you learned]. Then I [the change you made], and I tested it by [how you checked that it worked]. The result was [the result with its number: before and after]. What I took from it is [one habit you kept, such as comparing counts against the source]. If it happened again, I would [one thing you would do earlier]. Everything in that answer is something I did, not something I would do, because that is what a scorer counts as evidence.",
      short: "At [employer], [the system] had a problem: [what went wrong, with a number], and I was responsible for [your part]. First I [the first check], which showed [what you learned]. Then I [the change you made], tested it by [how you checked], and the result was [before and after, with the number]. What I took from it is [one habit you kept, such as comparing counts against the source].",
      points: ["**A real problem.** One true situation, with a number, and who it hurt.", "**Your part.** What you yourself were responsible for.", "**Your steps.** The first check, what it showed, the change, and how you tested it.", "**Result and lesson.** Before and after, with the number, and one habit you kept.", "**Did, not would.** Only what you did: one documented scorer doesn't count \"I would\" answers."],
      basis: "frame",
      own: "Use your strongest troubleshooting story, with its real numbers. Say it in under 90 seconds.",
      s: "connect_scoring gartner_ai"
    },
    {
      id: "intro",
      group: "calls",
      imp: "more",
      title: "Tell me about yourself: 60 seconds, one version for each job family",
      terms: ["recruiter-screen", "knockout-question"],
      why: "Nearly every first call starts here, and it steers what comes next, because the manager will dig into what you name.",
      what: "\"Tell me about yourself\" asks for a short introduction, not your whole resume. Career guides suggest about 30 to 90 seconds, told in three parts: what you do now, what you did before, and why this job. [[penn]] No study measures the best length, and the often-quoted \"93% of hiring managers ask it\" traces back to a statistics blog that names no source.",
      table: {
        head: ["Job family", "Lead with", "End with why this job"],
        rows: [
          ["Cloud and software support, IT technician", "A fault you found and fixed, with its number", "You want troubleshooting with a customer on the other end"],
          ["DevOps, SRE, platform", "A platform you ran, and how you kept it up", "Things should deploy the same way every time"],
          ["Solutions, forward deployed, implementation, customer success, GTM", "Something you built that people used, and how you explained it", "You want to be close to the people who use it"],
          ["Data analyst, analytics engineer, BI, data engineer, data scientist", "A number you made right, or a pipeline you made faster", "You want people to trust the numbers"],
          ["AI engineer, software engineer", "One system you built from start to end, and one cost or speed result", "Reliable, tested and affordable"],
          ["Program, project controls, procurement, logistics, industrial engineer, capacity planner", "A team or a process you organized, and your degree", "You want to own the plan, not only the data"],
          ["Data center technician", "Infrastructure you ran, and how you follow procedures", "You want to work closer to the hardware"]
        ]
      },
      more: [
        "**Three parts.** Now, before, next is one good order, and past, present, future works as well. Now: your most recent role and one result with its number. Before: one or two earlier jobs that explain your strengths for this one. Next: why this role, tied to one line of the posting. Then stop, and let them pick what to ask. [[penn]]",
        "**Keep three lengths.** About 30 seconds for an AI interview or a timed video, 60 to 90 seconds for a recruiter, and about 2 minutes when a manager says \"take your time\". These lengths are common advice, not research. Past two minutes, says a guide on Penn's career site, an answer starts to feel long. [[penn]]",
        "**One version for each job family, not for each job.** The facts stay the same. Only the first example and the last sentence change. Put the project you most want to talk about in the first part, because the manager will dig into what you name.",
        "**They take notes.** The recruiter is often not an engineer. They write down what you did, why this company, pay, place, travel and dates, and the hiring manager reads these notes. So say it in plain words that are easy to note. A recruiter call is in 56 of the 76 reports on solutions and forward deployed jobs that we collected. GitLab and Databricks print 30 minutes for it. [[tally gl_loop dbx_pdf]]",
        "**For a job with customers, add three things.** The part of your work with users that you liked best. Your gap, and what you have started doing about it. And one thing that you noticed when you tried their product this week.",
        "**It is a real filter.** In Ashby's data from 54 million applications, only about 35% of candidates pass the recruiter screen. With a referral it is 52%. Both numbers come from one vendor's customers. [[ashby]] The call takes 15 to 30 minutes, and some employers book 45. Their own pages name the same core: your resume, why this role, pay, place and the next steps. [[c1 amz booz shrm_screen]] It checks hard limits: pay, place, onsite days, work authorization and start date. A no on a must-have ends the process, so give a clear yes or no.",
        "**What managers call a red flag.** In a 2026 poll of 1,500 hiring managers: job hopping (65%), application materials that look heavily AI-written (49%), a long or unexplained gap (43%) and vague descriptions of past work (42%). In the same poll, 75% said that a poor attitude makes them less likely to hire a well qualified person, and 79% that enthusiasm makes them more likely to. [[rg2026]] In a 2024 LinkedIn survey, 32% named speaking badly of a past employer as a top mistake. [[li_mistakes]]",
        "**Yes or no questions, also called knockout questions.** Forms and first calls also ask about minimum years, a certificate or license, a shift, the location and sometimes a clearance. Answer each one truthfully. A stretched yes comes out at the reference or background check.",
        "**A test can come before or after this call.** Capital One says that an automated assessment of skills, such as communication and problem solving, may come before its recruiter call, and that some roles add an hour-long virtual test after it. [[c1]]",
        "**Hand it back.** If you have said why you are looking, end with a question: \"Is there a part of my background you'd like me to go deeper on?\"",
        "**For an analyst job,** name your main tools in one sentence too, such as SQL, Excel and Power BI or Tableau."
      ],
      breaks: [
        "Reciting the resume from the first job on.",
        "Talking past two minutes. [[penn]]",
        "Starting with personal history that has nothing to do with the job.",
        "A different number for the same result in two calls.",
        "The answer is too technical to write down. A Cresta recruiter wants detail that a person outside engineering can note, such as which systems you connected and what came out of it. [[cresta]] Leave out every tool name that the listener would have to look up.",
        "You make something up about the company. One person had no real answer to \"What do you know about Databricks?\" The no came minutes after the call, but the report does not say why. [[fastprep]]",
        "You recite a prepared speech. PostHog's recruiter says that the people who do well listen to the question, and then change what they planned to say. They can also name a past choice that was wrong, and why. [[posthog_csm]]",
        "You act as if the call did not count: a change of time at the last minute, or no laptop. [[cresta]]",
        "In any round: you open the code of your present employer to show it. In a job with customers' data, this is serious. [[cresta]]",
        "A yes to onsite days or a start date that you can't keep."
      ],
      checks: [
        "Write one version for each job family you apply to, with facts from your resume only.",
        "Say it out loud with a timer. About 150 words is one minute.",
        "Record it once and listen: did the first 15 seconds say what you do?",
        "Say your introduction to somebody who does not work with software, and then ask them what you do. In Sauna's first call, forward deployed engineers explain something technical as if the listener were not technical. [[sauna]]",
        "Use the product for 30 minutes, or read one customer story. Note one thing that you liked and one question.",
        "Read the posting twice. Write down the pay range, the place, the onsite days and the must-haves.",
        "Write one calm sentence for each change of job.",
        "Sit in a quiet room with the camera on and your ID near. Booz Allen may take a screenshot in a video interview to confirm who you are. [[booz]]"
      ],
      next: [
        { q: "\"Tell me more about that project.\"", a: "That is the goal: you chose the project they ask about. Have the 3 to 5 minute version ready." },
        { q: "\"So why are you looking right now?\"", a: "One sentence about what you want next. The topic \"Why did you leave, and what have you done since?\" has the longer answer." },
        { q: "\"How much of your work was with customers?\"", a: "Give an honest share. Count users inside your own company, and say so. A Stripe candidate was asked for this share on the first call. [[c_stripe]]" },
        { q: "\"Do you still code?\"", a: "Give an honest share, and the last thing that you built, with its date. If it was a while ago, say what you build in your own time, and how you keep up, such as reading the release notes of the tools you use every week. OpenAI's screens asked this. [[qb1_oai1 qb1_oai2]]" },
        { q: "\"What have you built or learned lately that nobody asked you to?\"", a: "One thing, why you did it, what it taught you, and how it ties to this job. A small project that runs says more than a list of courses. A prep guide for Google's forward deployed jobs lists this question. [[qb1_ac_goog]]" },
        { q: "\"Most of our customers are banks. Have you worked with any?\"", a: "Say your closest experience honestly, such as finance users inside your company, or data with strict rules. Then name two things about how banks buy: long security reviews before they buy software, and risk and compliance teams who must approve new uses of data or AI. End with what you would learn first. A Snowflake sales engineer was asked about financial services clients. [[qb1_snow_fs]]" },
        { q: "\"Why should a bank trust you with this?\"", a: "Do not argue. Say what carries over, such as careful work with sensitive data, and how you would close the gap in the first month: their main rules, three customer stories, and time with a colleague who has sold to banks." },
        { q: "\"Walk me through the big choices in your career so far.\"", a: "Two or three choices, each with its reason and what it taught you. End with the choice in front of you now: this job. A Palantir screen asked for the main decisions that brought the person to where they are. [[qb1_pal_path]]" },
        { q: "\"Are you interviewing anywhere else?\"", a: "\"Yes, I'm in a few processes.\" Give a deadline only if a real one exists. You don't have to name the companies." },
        { q: "\"When could you start?\"", a: "The true date. If you can start at once, say so plainly: for many teams that is a plus." },
        { q: "\"Why should we move you forward?\"", a: "Two must-haves from the posting, and one piece of proof for each, in a sentence each." },
        { q: "\"Are you open to relocating?\" or \"Can you be in the Reston office three days a week?\"", a: "Answer the exact arrangement with a clear yes or no, then any condition: \"Yes, three days a week in Reston works for me.\" Or: \"I'm looking for roles I can do from [where you live], so relocating isn't an option right now. Is there flexibility on the location?\" A vague maybe reads as a no." },
        { q: "\"You've had three jobs in four years. Why so many moves?\"", a: "One calm, true line for each move, then point to staying. \"The first was a contract that ended on schedule, the second ended in a layoff, and I left the third for a role with more scope. Now I want a team where I can stay and grow, which is why this role appeals to me.\"" }
      ],
      q: "Tell me about yourself.",
      a: "I'm a [your title] with [number] years of experience, and the part of the work I like most is [the part that this job is made of]. Most recently I was [role] at [employer], where I [the most relevant thing you did]. The result I'm proudest of is [result with its number]. Before that, at [earlier employer], I [one earlier piece of work], which is where I learned [the skill this job needs]. I also have [a degree or a skill that sets you apart, such as a second language]. What I'm looking for now is a role where [what this job is, in your words]. Your posting says the team needs someone who can [the first must-have in the posting], and that is close to what I did at [employer]. That's why this role caught my eye.",
      short: "I'm a [your title] with [number] years of experience. Most recently, at [employer], I [the most relevant thing you did], and the result I'm proudest of is [result with its number]. Before that, at [earlier employer], I [one earlier piece of work], where I learned [the skill this job needs]. Your posting asks for [the first must-have], which is close to what I did, so this role caught my eye.",
      points: ["**Now.** Your current or most recent role, with one result and its number.", "**Before.** One or two earlier jobs that explain your strengths for this one.", "**What sets you apart.** A degree or a skill, such as a second language.", "**What you want now.** A role like this one, in your own words.", "**Why this job.** One must-have from the posting that matches your work, then stop."],
      basis: "frame",
      own: "Fill it in for one job family and time it. Your own versions, one for each job family, are kept outside this public site.",
      s: "penn"
    },
    {
      id: "manager",
      group: "calls",
      imp: "more",
      title: "Why this company, and why this team",
      why: "It is in almost every process, and by recruiters' accounts the manager's view often carries the most weight. The recruiter checks hard limits such as pay and place; the manager checks whether you can do this team's work, and whether you want to.",
      see: "se#t-manager support#t-y-resume",
      what: "In the hiring manager screen, expect a walkthrough of one project, why this team, and how you work. Capital One calls it a 30-minute pre-screen about the role and your background, to judge fit. [[c1]]",
      table: {
        head: ["The manager asks", "They listen for"],
        rows: [
          ["Walk me through a recent project", "Your own part, the choices you made, the result, and what you would change"],
          ["Why this team, why this role", "Something from the posting or the team's work, not only about the company"],
          ["How do you work when the task is unclear?", "A real example, and a habit you keep"],
          ["What do you know about our users?", "That you looked, and that you care about the people who use it"],
          ["What would you need to learn here?", "An honest gap, with a plan"]
        ]
      },
      more: [
        "**What employers say.** At Amazon, the rounds after the phone screens have 2 to 7 interviewers. [[amz]] Booz Allen asks candidates to prepare stories about solving problems and choosing tools, and to ask questions back. [[booz]]",
        "**Tell your best story again.** Don't assume that what you told the recruiter reached the manager.",
        "**Interviewers judge on their own.** In Ashby's data, 38% of pairs of scorecards for the same candidate differ by one point or more, on a scale of 1 to 4. [[ashby]]",
        "**Details only you would know.** In Greenhouse's 2025 survey, 74% of US hiring managers were more concerned about fake credentials, deepfakes or misrepresented experience than a year before. [[gh_2025]] The small details of your own project are the best proof that it is yours.",
        "**How you work.** Managers also ask how you set priorities, handle an unclear task, work with customers and other teams, disagree and then commit, and learn a new tool fast. Have one real example for each, and for support or cloud roles one problem you solved step by step. The topic \"Stories: mistakes, conflict, bad news\" helps you build them.",
        "**Three questions, three answers.** Why this kind of job, why this company, and why now. Give each one its own answer, in under 45 seconds. For why now, say what you have done and what comes next, not what was wrong with the last job. In our question bank for solutions jobs this is the largest group: 32 of 417 rows from 2024 to 2026. 12 more ask what the employer sells or does. [[qb1_tally]] In 6 of 76 reports it was pressed hard. [[tally]]",
        "**What single employers asked.** Palantir: why Palantir, what you believe in, whether you are comfortable with all of its work, and why you want to work for the government. [[c_palds c_palwhy qb1_pal_why qb1_pal_all qb1_pal_gov c_palinf]] OpenAI: how the company started and what sets it apart. [[qb1_oai1 qb1_oai2]] One Anthropic HR screen was mostly about AI safety and ethics, and the writer, who got the offer, advises reading the CEO's essays. [[qb1_anth]]",
        "**A product map, with Databricks as the example (December 2026).** Data sits in open table formats, Delta Lake and Apache Iceberg, so other tools can read the same files. Unity Catalog decides who may see what, and records where data came from. Then come a SQL warehouse, Lakeflow for loading data and running pipelines, Agent Bricks for AI agents, Lakebase, a managed Postgres database for apps, and Genie, which answers business questions in plain words. [[qb1_dbx_plat]] Its guide says that the hiring manager may ask what you know of its products. [[dbx_pdf]] Write five such lines for each employer, from its own pages."
      ],
      breaks: [
        "A project story that says \"we\" all the way through, so the manager can't find your part.",
        "Appearing unprepared for basic questions: a top mistake for 38% of hiring managers in a 2024 LinkedIn survey reported by CNBC. [[li_mistakes]]",
        "Appearing uninterested: 51% in the same survey, the third most named mistake. [[li_mistakes]]",
        "Talking only about the company, and not about this team's work.",
        "Praise that fits any company. If a competitor's name fits just as well, start again."
      ],
      checks: [
        "Pick one project for this job family. Practice it in 3 to 5 minutes: the problem, your part, two decisions, the result, and what you would change.",
        "Read the first three duties in the posting, and prepare one example for each.",
        "Prepare two questions only the manager can answer: what success looks like in 90 days, and the hardest problem now.",
        "To learn a product fast, read the getting started guide, the price page, one customer story and the last two release notes. Then say in three sentences what it sells, to whom, and how it differs.",
        "Read two postings from the same team, and mark the words that come up in both.",
        "Read the pages on the mission and on the customers, including customers that people argue about, and one critic. Then write down where you stand, in two sentences.",
        "For a public company, read the risk factors in the last annual report and a summary of the last earnings call. Note two challenges, and what you would do about one of them in this job. [[qb1_sfops]]"
      ],
      next: [
        { q: "\"What was the hardest part?\"", a: "One real difficulty, what you tried first, and what worked in the end." },
        { q: "\"What would you do differently?\"", a: "One honest change, and the reason for it." },
        { q: "\"Why did you leave your last job?\"", a: "See the topic \"Why did you leave, and what have you done since?\"" },
        { q: "\"Tell me what you know about us.\"", a: "In under a minute: what they sell and to whom, one customer story with its result, and one thing that you tried yourself." },
        { q: "\"How did we start, and what makes us different?\"", a: "Two sentences of the founding story, from their own About page or the founder's posts. Then one difference that you can explain and check, such as how they price or how they deploy. \"Better technology\" is not one." },
        { q: "\"Why us, and not one of the others?\"", a: "Three reasons. The product: \"I tried it, and [one concrete thing that you liked or that surprised you].\" How they work: \"I read [a page, a post or a talk], and you [one specific thing, such as letting support engineers fix small bugs].\" Their customers: \"They are [who], and I know their problems, because [your link to them].\" You can add: \"You aren't the only company I'm talking to. But for most of the others I couldn't say these three sentences.\" End with one open question that you can't answer from outside." },
        { q: "\"What do you care about, and why does it lead here and not to a normal software company?\"", a: "Name one belief that already changed a choice at work, such as \"software only counts when people use it\". Tie it to one line on their own mission page. Then give the example in two sentences." },
        { q: "\"Some of our customers are ones that people argue about. Would you work on their accounts?\"", a: "Read their own statement and one critic before the call. Say where you stand and why, in two sentences, and never give a yes that you do not mean. If one kind of work is a no for you, say so now, not after the offer." },
        { q: "\"What do you think about AI safety?\"", a: "Name one risk that you take seriously in a product like theirs, such as a confident wrong answer. Say what you once did about it, such as a test set or a launch that you held back. Then connect it to what the employer itself has published on safety." },
        { q: "\"What will be hardest for us over the next five years?\"", a: "Name two challenges from their annual report or from their competitors, and say what you would do about one of them in this job. For a private company, use its blog, its rivals' pages and its customers' complaints. A Salesforce operations candidate was asked this. [[qb1_sfops]]" },
        { q: "\"What are you looking for in your next role?\"", a: "Three must-haves, each with a reason, such as a share of time with customers, code that runs in production, and a field that you care about. Then one thing that you can live without, and how this job matches. Databricks, Sierra and Palantir asked this in a first call. [[qb1_dbx_next qb1_sierra qb1_pal_next]]" },
        { q: "\"Why that?\", two or three times in a row", a: "Each answer goes one level down, to a real event: the project where you learned it. If the third answer is \"I don't know\", the must-have was not really yours. Practice with a friend who asks why three times." },
        { q: "\"Which part of presales matters most?\"", a: "Pick one and defend it. Trust is a good pick: in a survey published in 2023, presales managers rated building trust 9.4 out of 10, above every task they rated, such as discovery at 8.4. [[survey qb1_mongo]] Then say how you earn it: honest limits, and doing what you promised by the date." },
        { q: "\"This team works for government agencies. Why would you want that?\"", a: "One real reason, such as work at public scale or rules that make it matter, and any work that you did with public bodies. Read the posting for clearance lines before the call." }
      ],
      q: "\"Why do you want to work on this team?\"",
      a: "Three reasons. First, the work itself: your posting says the team [the first duty in the posting], and that is close to what I did at [employer], where I [what you did, with a number]. I'd like to do more of that, and do it for [this team's users or customers]. Second, what I learned about the team: in [the recruiter call, a talk, a blog post or the product], I saw that you [one concrete thing], and [why that appeals to you]. Third, what I'd bring that you may not have yet: [one skill or experience, such as a language, a degree or a kind of system]. What I'd still need to learn is [an honest gap], and I'd start on that by [a plan]. Can I ask what the team's biggest problem is right now? That would tell me where I could help first.",
      short: "First, the work: your posting says the team [the first duty], which is close to what I did at [employer], where I [what you did, with a number]. Second, I saw that you [one concrete thing about the team], and that appeals to me because [why]. Third, I'd bring [one skill or experience you may not have yet]. Can I ask what the team's biggest problem is right now?",
      points: ["**The work.** The posting's first duty, matched to work you did, with a number.", "**The team.** One concrete thing you learned about this team, and why it appeals.", "**What you add.** One skill or experience the team may not have yet.", "**An honest gap.** What you'd still need to learn, and how you'd start.", "**Ask back.** The team's biggest problem now, to show where you'd help first."],
      basis: "frame",
      own: "Say the first reason with your own project and number. Keep the whole answer under two minutes.",
      s: "c1 booz"
    },

    // ------------------------------------------------------------ after every round
    {
      id: "ask",
      group: "after",
      imp: "more",
      title: "Questions to ask in each round",
      why: "Every round ends with \"What questions do you have?\", and having none was a top mistake for 25% of hiring managers in a 2024 LinkedIn survey. [[li_mistakes]] It is easy to prepare, and a good question shows you are already thinking about the work.",
      what: "The right questions depend on the round, so ask each person what only they can answer. Read up on the company first: not doing so was a top mistake for 21% of hiring managers in a 2024 LinkedIn survey. [[li_mistakes]]",
      table: {
        head: ["Round", "Ask", "Why"],
        rows: [
          ["Recruiter", "What is the pay range? How many rounds are there, and does any of them use an AI interviewer? Remote, hybrid or onsite? What is the timeline?", "You need these to decide and to follow up. In Virginia, asking about the pay range is protected by law. [[va_law]]"],
          ["Hiring manager", "What does success look like after 90 days? What is the team's hardest problem now? Why is the role open?", "It shows that you are already thinking about the work"],
          ["Future colleague", "What does a normal week look like, on-call included? What would you change about the tools?", "You learn what the job really is"],
          ["Senior leader", "What are next year's priorities, and how does this team support them?", "It shows that you think about the business"],
          ["Staffing recruiter", "Which client is it? W2 or corp-to-corp? How long is the contract, and is there a plan to convert? Has anyone submitted me there before?", "It protects you from a duplicate submission"]
        ]
      },
      more: [
        "**What employers say.** Amazon points candidates to the recruiter for pay and next steps, and to current employees for questions about culture and work-life balance. [[amz]] Booz Allen asks candidates to treat the interview as a two-way conversation. [[booz]]",
        "**The best question comes from the talk itself.** Write down one thing the interviewer said, and ask about it at the end.",
        "Ask the recruiter also what the hiring manager cares about most. Then you can prepare it.",
        "**For a support team.** \"When the same bug brings in the tenth ticket, what happens?\" The answer shows how support gets heard by the people who build the product. \"How do you measure good work: closed tickets, or whether the customer had to write again?\" \"What do new people find hardest in the first two months, and who do they ask?\" \"May support look into a customer's system, or do you work with what they send?\" \"Where are the people now who did this job two years ago?\" And to an engineer: \"What was the last case you enjoyed, and why?\"",
        "**A safe last question.** \"Is there a part of my answers that you'd like to hear more about?\" Amazon's prep page for student jobs says that it can't give feedback on how the interview went. [[a_nofb]] Two people who were hired for AWS support asked for feedback anyway, in 2017 and 2019, and one heard later that it had counted in their favor. [[c_jp17 c_csa19]]",
        "**It is still part of the interview.** A Cresta recruiter sees it come up in the feedback again and again when someone asked nothing. [[cresta]] Notes are taken on this part too. In a 2024 report on a call with a senior manager at Apple, the team's challenges were one of the topics. [[r_qsre]]",
        "**For a solutions team, know a good answer from a warning.** How many account executives does each solutions engineer support? About four or fewer is good, and Sourcegraph had three. [[psc_metric sourcegraph_nums]] Who looks after the demo system? A named person is good, \"everybody has their own\" is a warning. How many pilots did you run last quarter, and how many became customers? They should know both numbers. [[kore1]]",
        "**For a forward deployed team.** Who owns the code when a project ends? A named team is good. \"You, for every customer, for ever\" is a warning.",
        "**Ask about something that went wrong.** \"Tell me about the last deal or project that went badly\", or about the last pilot that did not become a customer. A real one, with what changed after it, is a good sign. \"We can't think of one\" is a warning.",
        "**To a future colleague:** \"What did you spend yesterday on?\" That gives a better picture of the job than any posting."
      ],
      breaks: [
        "\"No, I think you covered everything.\"",
        "Asking what the company does, or anything its website answers.",
        "Pay and time off in the manager round, instead of with the recruiter.",
        "The same question to every interviewer.",
        "Asking the final panel what the job is. In 2023, a solutions architect candidate at VMware heard this as one of two reasons for the no. [[hn_vmware]] Someone who passed at AWS warns against it too. [[c_tamloop]] Ask the recruiter and the manager, early."
      ],
      checks: [
        "Write two questions for each kind of person before the call.",
        "End every round with: \"What are the next steps, and when should I expect to hear?\" Write down the date.",
        "Write down the answers right after the call. You need them for the next round, and for your decision."
      ],
      next: [
        { q: "Only one minute is left.", a: "\"What would the person in this job need to do in the first 90 days for you to call it a good hire?\"" },
        { q: "They answered everything during the talk.", a: "Ask about something they said: \"You mentioned the migration. What would my part in it be?\"" },
        { q: "\"Why do you ask how we measure good work?\"", a: "\"Because it changes how people behave.\" Some teams count closed tickets, others look at whether the customer had to write again." },
        { q: "\"Do you have questions about the hours or the pay?\"", a: "Ask about the hours here: \"Who's on call, how often, and what happens the day after a bad night?\" Keep pay and time off for the recruiter." },
        { q: "\"Good question. What made you ask it?\"", a: "Give the reason in one line, tied to the job: \"In my last team, the demo system broke before big calls, so I'd like to know who looks after it here.\" It shows that the question comes from experience, not from a list." },
        { q: "\"Honestly, the last pilot failed because we promised too much.\"", a: "Thank them, and go one level deeper: \"What would you do differently now, and would that be part of this job?\" Then say in one sentence how you would help, without promising to fix it alone." },
        { q: "\"Is there anything that would stop you from taking this job?\"", a: "Be honest and short. Name one open point, such as travel or which team you would join, and ask the question that would settle it. A vague no now can surprise both sides at the offer." }
      ],
      q: "The hiring manager asks: \"What questions do you have for me?\"",
      a: "Thank you, I have three. First, you mentioned that the team is moving its reports to a new warehouse this spring. What would my part in that be in the first few months? Second, think of the person who did best in this role. What did they do in their first 90 days that made you sure it was a good hire? And third, what is the hardest problem on the team right now, the one you'd most like the new person to help with? I ask that one because it tells me where I'd start. If we have time, I'd also like to know how you give feedback, and how often. Then, before we finish, can you tell me the next steps and when I should expect to hear? I'll make a note of it.",
      short: "Thank you, I have three. You mentioned the move to a new warehouse this spring: what would my part in that be in the first few months? What did the best person in this role do in their first 90 days, and what is the team's hardest problem right now? And could you tell me the next steps, and when I should expect to hear?",
      points: ["**From the talk.** One question about something the interviewer said, such as a project.", "**First 90 days.** What the best person in the role did early on.", "**Hardest problem.** The team's hardest problem now, which tells you where you'd start.", "**Feedback.** If there is time, how the manager gives feedback, and how often.", "**Next steps.** When you'll hear back; write down the date."],
      basis: "sample",
      s: "li_mistakes amz"
    },
    {
      id: "follow",
      group: "after",
      imp: "more",
      title: "Thank-you notes and follow-up timing",
      why: "It comes after every round, it costs minutes, and knowing when to follow up lets you wait without worry. A note rarely decides, since only 16% of hiring managers in a LinkedIn survey named a missing one as a top mistake, but it can tip a close call. [[li_mistakes]]",
      what: "Send a short email the same day, and ask at the end of every round when you will hear back. Hiring is slow: Greenhouse, a hiring software vendor, puts the average US time to fill a job at about 62 days in its customers' data, with 19 days from applying to a first interview. [[gh_tth]] Silence after an interview is normal. The follow-up timing below is common career-guide advice, not a measured rule.",
      table: {
        head: ["When", "Do this"],
        rows: [
          ["The same day as the interview", "A thank-you email of 3 to 5 sentences to each interviewer, or to the recruiter to pass on. Name one point from the talk."],
          ["The date they gave passes, or 5 business days go by with no date", "One short follow-up to the recruiter: thanks, still interested, and a question about the timing."],
          ["About a week later, still nothing", "One more short follow-up."],
          ["A week after that", "A last, friendly note. Then keep applying elsewhere."],
          ["You get another offer with a deadline", "Tell the recruiter at once, and give the date."]
        ]
      },
      more: [
        "**How long silence lasts.** In Ashby's data, it takes about 21 days to close out an interviewed candidate who is not hired, and about 6 days for one who was never interviewed. The report does not say from which day it counts, or when the candidate hears. [[ashby]]",
        "**The surveys.** The newest survey on thank-you notes is old: in 2017, 80% of HR managers called them helpful, but HR managers said only 24% of applicants sent one. [[rh_thanks]] The LinkedIn survey asked 1,024 hiring managers, and CNBC reported it in 2024 with no published method. A missing note came last of its ten mistakes. [[li_mistakes]]",
        "**The same day beats the next day.** In Ashby's data, about two in three interview scorecards (66%, or 70% where its AI notetaker was used) are submitted within 24 hours, so a note that arrives later can't shape most of them. [[ashby]]",
        "**Being ghosted is common.** In Greenhouse's 2026 survey of more than 2,800 job seekers in five countries, 81% had been turned down for a job in the past year without ever speaking to anyone there, human or AI, and among those who got an interview, the most common complaint was being ghosted (45%). [[hrdive_ghost]] Amazon is an exception that names its dates: a decision within 2 business days after a phone screen, and within 5 after the final loop. [[amz]] Remote jobs fill faster than onsite ones: 49 days against 68 in Greenhouse's data. [[gh_tth]]"
      ],
      breaks: [
        "A long note that repeats the resume.",
        "A generic note that sounds machine-written. [[rg2026]]",
        "Following up every two days.",
        "Waiting for one employer and stopping all other applications."
      ],
      checks: [
        "Write down each interviewer's name during the call.",
        "Send the note within a few hours.",
        "Put the follow-up dates in your calendar right after the call."
      ],
      next: [
        { q: "After the call you notice a mistake in one of your answers.", a: "Fix it in one sentence in the thank-you note: \"One more thought on your question about...\"" },
        { q: "The recruiter says they went with someone else.", a: "Thank them, ask if they would keep you in mind for similar roles, and ask what one thing you could do better." }
      ],
      q: "Write the thank-you email after a hiring manager screen.",
      a: "Subject: Thank you for today's conversation. Hi Dana, thank you for taking the time to talk with me today about the Data Analyst role. I enjoyed hearing about the move of your reports to the new warehouse, and especially your point that the team spends too long checking numbers by hand. That is the kind of problem I like most: in my last role I added checks that ran on every load, and they cut the time we spent on validation in half. One more thought on your question about dashboards: I'd start by agreeing with the finance team on what one row means, before building anything. I'm very interested in the role, and I look forward to hearing about the next steps. Best regards, and thanks again.",
      short: "Subject: Thank you for today's conversation. Hi Dana, thank you for talking with me today about the Data Analyst role. I enjoyed hearing about the move to the new warehouse, and your point that the team spends too long checking numbers by hand: in my last role, checks on every load cut our validation time in half. I'm very interested in the role, and I look forward to hearing about the next steps.",
      points: ["**Same day.** Send it within a few hours, to each interviewer or through the recruiter.", "**From the talk.** Name something the interviewer said, not your resume.", "**Your own proof.** One line on how you solved that kind of problem, with a number.", "**Add one thought.** One sentence can add to, or fix, an answer from the call.", "**Keep it short.** About 3 to 5 sentences, ending with your interest and the next steps."],
      basis: "sample",
      s: "rh_thanks ashby"
    }
  ]);
})();
