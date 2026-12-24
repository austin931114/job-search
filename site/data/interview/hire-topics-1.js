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
  G.topics = [
    // ------------------------------------------------------------ the first calls
    {
      id: "screen",
      group: "calls",
      imp: "more",
      title: "The recruiter screen: what it checks, and what ends it",
      why: "It is a real filter, not a formality: in Ashby's data from 54 million applications, only about 35% of candidates pass it. [[ashby]] It checks the hard limits (pay, place, work authorization, start date) and whether you can explain your work clearly, and a no on a must-have ends the process.",
      terms: ["recruiter-screen", "knockout-question"],
      see: "se#t-recruiter",
      what: "A first call, often with someone who is not an engineer. Career guides put it at 15 to 30 minutes, and some employers book 45. It checks the hard limits (pay, place, work authorization, start date) and whether you can explain your work clearly. In Ashby's data from 54 million applications, only about 35% of candidates pass it, so it is a real filter and not a formality. [[ashby]]",
      table: {
        head: ["They check", "What makes it a no", "Give them"],
        rows: [
          ["Your background", "Vague or generic descriptions of past work: a red flag for 42% of hiring managers in one vendor's poll [[rg2026]]", "60 to 90 seconds, with one result and its number"],
          ["Why you are looking", "Speaking badly of a past employer: a top mistake for 32% in a 2024 LinkedIn survey reported by CNBC [[li_mistakes]]", "One sentence about what you want next"],
          ["Why this company", "No research: a top mistake for 21% in the same survey [[li_mistakes]]", "One thing about the product and one about the team"],
          ["Pay", "A number far outside their range", "The posted range, or a range where both ends are fine for you"],
          ["Place, onsite days, work authorization", "A no on a must-have", "A clear yes or no"],
          ["Short jobs and gaps", "Job hopping: a red flag for 65%. A long or unexplained gap: 43% [[rg2026]]", "One calm sentence for each"]
        ]
      },
      more: [
        "**Why this tag.** Of the candidates who reach the recruiter screen, only about 35% move on, and 52% of those with a referral, in data from Ashby's hiring software (one vendor's customers). [[ashby]] Employers' own pages list the same short core: your resume, why this role, pay, place and the next steps. [[c1 amz booz shrm_screen]]",
        "**A gap needs a sentence, not a defense.** In a 2026 online poll of 1,500 US hiring managers by Resume Genius, a career-tools company, 63% said a gap raises questions but deserves an explanation, and only 12% called it a big negative. [[rg2026]]",
        "**Attitude weighs more than you think.** In the same poll, 75% said strong qualifications paired with a poor attitude make them less likely to hire, and 79% said enthusiasm makes them more likely to. [[rg2026]]",
        "**Camera on, ID near, your own words.** Employers now check that the person is real. Booz Allen may take a screenshot in a video interview to confirm who you are. [[booz]] And 49% of hiring managers in the same poll called heavily AI-written application materials a red flag. [[rg2026]]",
        "**Knockouts go beyond work authorization.** Forms and first calls also ask yes or no questions about the minimum years of experience, a required certificate or license, a shift, the location or onsite days, and sometimes a clearance. Career blogs name these as the usual knockouts; no data shows how many people each one removes. Answer each one truthfully: a stretched yes comes out at the reference or background check.",
        "**A test can come before or after this call.** Capital One says an automated assessment of skills such as communication and problem solving may come before its recruiter call, and that some roles add an hour-long virtual test after it. [[c1]] \"Online tests and screens\" covers those tests."
      ],
      breaks: [
        "A five-minute life story in answer to \"Tell me about yourself\".",
        "\"I'm flexible on pay\" with no range, and then a no weeks later because the numbers were far apart.",
        "Not knowing what the company sells.",
        "A yes to onsite days or a start date that you can't keep.",
        "No questions at the end: a top mistake for 25% of hiring managers in the same LinkedIn survey. [[li_mistakes]]"
      ],
      checks: [
        "Read the posting twice. Write down the pay range, the place, the onsite days and the must-haves.",
        "Have your 60-second introduction ready, and one calm sentence for each change of job.",
        "Write down the pay range you will say, before the call.",
        "Prepare three questions: the rounds, the timeline, and what the manager cares about most.",
        "Sit in a quiet room with the camera on and your ID near, in case they verify it."
      ],
      next: [
        { q: "\"Are you interviewing anywhere else?\"", a: "\"Yes, I'm in a few processes.\" Give a deadline only if a real one exists. You don't have to name the companies." },
        { q: "\"When could you start?\"", a: "The true date. If you can start at once, say so plainly: for many teams that is a plus." },
        { q: "\"Why should we move you forward?\"", a: "Two must-haves from the posting, and one piece of proof for each, in a sentence each." },
        { q: "\"Are you open to relocating?\" or \"Can you be in the Reston office three days a week?\"", a: "Answer the exact arrangement with a clear yes or no, then any condition: \"Yes, three days a week in Reston works for me.\" Or: \"I'm looking for roles I can do from [where you live], so relocating isn't an option right now. Is there flexibility on the location?\" A vague maybe reads as a no, and a yes you can't keep ends the job later." },
        { q: "\"You've had three jobs in four years. Why so many moves?\"", a: "One calm, true line for each move, then point to staying. For example: \"The first was a contract that ended on schedule, the second ended in a layoff, and I left the third for a role with more scope. Now I want a team where I can stay and grow, which is why this role appeals to me.\" Job hopping was the top red flag (65%) in one vendor's 2026 poll of hiring managers. [[rg2026]]" }
      ],
      q: "The recruiter says: \"Walk me through your background, and tell me why you're looking.\"",
      a: "Sure. I'm a [title] with [number] years of experience in [the two skills the posting names first]. Most recently I [your most recent work, in plain words], and the result I'm proudest of is [the result, with its number]. Before that, at [earlier employer], I [one earlier piece of work that supports this job]. As for why I'm looking: I want to do more [the kind of work this job is], and this role caught my eye because [one line from the posting that matches what you did]. I also looked at [one thing about the company: a product, a customer story, a recent change], and [why it matters to you]. In short, I'm looking for a team where I can [what you would do there] from the first month. Is there a part of my background you'd like me to go deeper on?",
      short: "I'm a [title] with [number] years in [the two skills the posting names first]. Most recently I [your most recent work], and the result I'm proudest of is [the result, with its number]. I'm looking because I want to do more [this kind of work], and [one thing about the company, such as a product] drew me here. Is there a part of my background you'd like me to go deeper on?",
      points: ["**Title and years.** Open with your title, years of experience and the two skills the posting names first.", "**One result.** Your most recent work, and the result you're proudest of with its number.", "**Why you're looking.** What you want to do more of, tied to one line from the posting.", "**Their company.** One thing you looked at: a product, a customer story or a recent change.", "**Hand it back.** Stop under 90 seconds and offer to go deeper on any part."],
      basis: "frame",
      own: "Keep it under 90 seconds. Your own versions, one for each job family, are kept outside this public site.",
      s: "ashby rg2026 c1"
    },
    {
      id: "aiscreen",
      group: "calls",
      imp: "more",
      title: "When the first interviewer is an AI",
      why: "It is common in tech, it is growing, and it costs little to prepare for. In Greenhouse's 2026 survey, 52% of 568 US hiring managers and recruiters said their employers already use AI interviewers, and most candidates are not clearly told in advance. [[gh_2026 hrdive_aiquit]]",
      terms: ["recruiter-screen"],
      what: "Some first interviews are run by software: a voice, chat or video agent asks the questions, and a model scores the answers. In Gartner's survey from the third quarter of 2025, 9% of candidates had done one, and 15% in technology. [[gartner_ai]] In a 2026 survey by Greenhouse, a hiring software vendor, 52% of 568 US hiring managers and recruiters said their employers already use them. [[gh_2026]] Most candidates are not clearly told in advance. [[hrdive_aiquit]]",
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
        "**Why this tag.** It is common in tech, it is growing, and it costs little to prepare for. The table is from Amazon Connect Talent, a product that AWS sells to employers, and not a statement about how Amazon itself hires. [[connect_scoring]] HireVue says that its customers approve the questions and the rubric, that candidates can ask for a path without AI, and that people make the decision. [[hirevue]]",
        "**The rules depend on the place.** New York City requires a bias audit and notice 10 business days before such a tool is used. [[nyc144]] California's rules on automated decision systems apply since October 1, 2025. [[ca_ads]] Colorado's rewritten law starts on January 1, 2027 and its rules on January 14, but the Attorney General's office says it will not enforce the law for the first three months. The lawsuit against the older version, which the Justice Department had joined, has been dropped. [[co_sb189 co_ai co_ag doj_co]] Virginia has no law on AI in hiring as of December 2026. The governor proposed AI bills on December 10, 2026, for the 2027 session. [[va_ai]] Federal anti-discrimination law still applies everywhere, and no federal AI hiring law has passed. But the EEOC took down its AI guidance in 2025 and says it will not bring disparate impact cases, and a December 2025 executive order told the Justice Department to challenge state AI laws. [[eeoc_nep eo14365]]",
        "**Not everyone likes them.** In Greenhouse's 2026 candidate survey, 38% of US candidates had left a process because it included an AI interview, and 70% of those assessed by AI said it was not clearly disclosed beforehand. [[hrdive_aiquit]] Leaving is your right, but it ends that application."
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
      why: "Nearly every first call starts here, and it steers what comes next, because the manager will dig into what you name. Career guides suggest about 30 to 90 seconds, in three parts: what you do now, what you did before, and why this job. [[penn]]",
      see: "se#t-recruiter",
      what: "Nearly every first call starts here. Career guides suggest about 30 to 90 seconds, told in three parts: what you do now, what you did before, and why this job. [[penn]] No study measures the best length, and the often-quoted \"93% of hiring managers ask it\" traces back to a statistics blog that names no source.",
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
        "**Three parts, in this order.** Now: your most recent role and one result with its number. Before: one or two earlier jobs that explain your strengths for this one. Next: why this role, tied to one line of the posting. Then stop, and let them pick what to ask. [[penn]]",
        "**Keep three lengths.** About 30 seconds for an AI interview or a timed video, 60 to 90 seconds for a recruiter, and about 2 minutes when a manager says \"take your time\". These lengths are common advice, not research. Past two minutes, Penn's career office says, an answer starts to feel long. [[penn]]",
        "**One version for each job family, not for each job.** The facts stay the same. Only the first example and the last sentence change. Put the project you most want to talk about in the first part, because the manager will dig into what you name."
      ],
      breaks: [
        "Reciting the resume from the first job on.",
        "Talking past two minutes. [[penn]]",
        "Starting with personal history that has nothing to do with the job.",
        "A different number for the same result in two calls."
      ],
      checks: [
        "Write one version for each job family you apply to, with facts from your resume only.",
        "Say it out loud with a timer. About 150 words is one minute.",
        "Record it once and listen: did the first 15 seconds say what you do?"
      ],
      next: [
        { q: "\"Tell me more about that project.\"", a: "That is the goal: you chose the project they ask about. Have the 3 to 5 minute version ready." },
        { q: "\"So why are you looking right now?\"", a: "One sentence about what you want next. The topic \"Why did you leave, and what have you done since?\" has the longer answer." }
      ],
      q: "Tell me about yourself.",
      a: "I'm a [your title] with [number] years of experience, and the part of the work I like most is [the part that this job is made of]. Most recently I was [role] at [employer], where I [the most relevant thing you did]. The result I'm proudest of is [result with its number]. Before that, at [earlier employer], I [one earlier piece of work], which is where I learned [the skill this job needs]. I also have [a degree or a skill that sets you apart, such as a second language]. What I'm looking for now is a role where [what this job is, in your words]. Your posting says the team needs someone who can [the first must-have in the posting], and that is close to what I did at [employer]. That's why this role caught my eye.",
      short: "I'm a [your title] with [number] years of experience. Most recently, at [employer], I [the most relevant thing you did], and the result I'm proudest of is [result with its number]. Before that, at [earlier employer], I [one earlier piece of work], where I learned [the skill this job needs]. Your posting asks for [the first must-have], which is close to what I did, so this role caught my eye.",
      points: ["**Now.** Your current or most recent role, with one result and its number.", "**Before.** One or two earlier jobs that explain your strengths for this one.", "**Why this job.** One must-have from the posting that matches your work, then stop.", "**Right length.** About 60 to 90 seconds for a recruiter, about 30 for an AI interview.", "**Same facts.** The same numbers in every call; only the first example and the last line change."],
      basis: "frame",
      own: "Fill it in for one job family and time it. Your own versions, one for each job family, are kept outside this public site.",
      s: "penn"
    },
    {
      id: "manager",
      group: "calls",
      imp: "more",
      title: "The hiring manager screen",
      why: "It is in almost every process, and by recruiters' accounts the manager's view often carries the most weight. The recruiter checks the limits; the manager checks whether you can do this team's work, and whether you want to. Capital One, for one, calls it a 30-minute pre-screen to judge fit. [[c1]]",
      see: "se#t-manager support#t-y-resume",
      what: "The recruiter checks the limits. The manager checks whether you can do this team's work, and whether you want to. Capital One calls it a 30-minute pre-screen about the role and your background, to judge fit. [[c1]] Expect a walkthrough of one project, why this team, and how you work.",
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
        "**Why this tag.** It is in almost every process, and the manager's view often carries the most weight, by recruiters' accounts rather than data. At Amazon, the rounds after the phone screens have 2 to 7 interviewers. [[amz]] Booz Allen asks candidates to prepare stories about solving problems and choosing tools, and to ask questions back. [[booz]]",
        "**Each interviewer writes a separate scorecard.** In Ashby's data, 38% of pairs of scorecards for the same candidate differ by one point or more. [[ashby]] Don't assume that a story you told the recruiter reached the manager.",
        "**Details only you would know.** In Greenhouse's 2025 survey, 74% of US hiring managers were more concerned about fake credentials, deepfakes or misrepresented experience than a year before. [[gh_2025]] The small details of your own project are the best proof that it is yours.",
        "**How you work.** Managers also ask how you set priorities, handle an unclear task, work with customers and other teams, disagree and then commit, and learn a new tool fast. Have one real example for each, and for support or cloud roles one problem you solved step by step. The study subject \"Stories: mistakes, conflict, bad news\" helps you build them."
      ],
      breaks: [
        "A project story that says \"we\" all the way through, so the manager can't find your part.",
        "Appearing unprepared for basic questions: a top mistake for 38% of hiring managers in a 2024 LinkedIn survey reported by CNBC. [[li_mistakes]]",
        "Appearing uninterested: 51% in the same survey, the third most named mistake. [[li_mistakes]]",
        "Talking only about the company, and not about this team's work."
      ],
      checks: [
        "Pick one project for this job family. Practice it in 3 to 5 minutes: the problem, your part, two decisions, the result, and what you would change.",
        "Read the first three duties in the posting, and prepare one example for each.",
        "Prepare two questions only the manager can answer: what success looks like in 90 days, and the hardest problem now."
      ],
      next: [
        { q: "\"What was the hardest part?\"", a: "One real difficulty, what you tried first, and what worked in the end." },
        { q: "\"What would you do differently?\"", a: "One honest change, and the reason for it." },
        { q: "\"Why did you leave your last job?\"", a: "See the topic \"Why did you leave, and what have you done since?\"" }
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
      see: "se#t-ask support#t-g-ask",
      what: "Every round ends with \"What questions do you have?\" Having none was a top mistake for 25% of hiring managers in a 2024 LinkedIn survey, and not researching the company for 21%. [[li_mistakes]] Ask each person what only they can answer.",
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
        "**Why this tag.** It comes at the end of nearly every round, and it is easy to prepare. Amazon points candidates to the recruiter for pay and next steps, and to current employees for questions about culture and work-life balance. [[amz]] Booz Allen asks candidates to treat the interview as a two-way conversation. [[booz]]",
        "**The best question comes from the talk itself.** Write down one thing the interviewer said, and ask about it at the end."
      ],
      breaks: [
        "\"No, I think you covered everything.\"",
        "Asking what the company does, or anything its website answers.",
        "Pay and time off in the manager round, instead of with the recruiter.",
        "The same question to every interviewer."
      ],
      checks: [
        "Write two questions for each kind of person before the call.",
        "End every round with: \"What are the next steps, and when should I expect to hear?\" Write down the date."
      ],
      next: [
        { q: "Only one minute is left.", a: "\"What would the person in this job need to do in the first 90 days for you to call it a good hire?\"" },
        { q: "They answered everything during the talk.", a: "Ask about something they said: \"You mentioned the migration. What would my part in it be?\"" }
      ],
      q: "The hiring manager asks: \"What questions do you have for me?\"",
      a: "Thank you, I have three. First, you mentioned that the team is moving its reports to a new warehouse this spring. What would my part in that be in the first few months? Second, think of the person who did best in this role. What did they do in their first 90 days that made you sure it was a good hire? And third, what is the hardest problem on the team right now, the one you'd most like the new person to help with? I ask that one because it tells me where I'd start. If we have time, I'd also like to know how you give feedback, and how often. Then, before we finish, can you tell me the next steps and when I should expect to hear? I'll make a note of it.",
      short: "Thank you, I have three. You mentioned the move to a new warehouse this spring: what would my part in that be in the first few months? What did the best person in this role do in their first 90 days, and what is the team's hardest problem right now? And could you tell me the next steps, and when I should expect to hear?",
      points: ["**From the talk.** One question about something the interviewer said, such as a project.", "**First 90 days.** What the best person in the role did early on.", "**Hardest problem.** The team's hardest problem now, which tells you where you'd start.", "**Next steps.** When you'll hear back; write down the date.", "**Right person.** Ask what only this interviewer can answer; pay goes to the recruiter."],
      basis: "sample",
      s: "li_mistakes amz"
    },
    {
      id: "follow",
      group: "after",
      imp: "more",
      title: "Thank-you notes and follow-up timing",
      why: "It comes after every round, and it costs minutes. A note rarely decides, since only 16% of hiring managers in a LinkedIn survey named a missing one as a top mistake, but it can tip a close call. [[li_mistakes]] Silence after an interview is normal, so knowing when to follow up lets you wait without worry.",
      what: "Send a short email the same day, and ask at the end of every round when you will hear back. Hiring is slow: Greenhouse, a hiring software vendor, puts the average US time to fill a job at about 62 days in its customers' data, with 19 days from applying to a first interview. [[gh_tth]] Silence after an interview is normal. In Ashby's data, it takes about 21 days to close out an interviewed candidate who is not hired, and about 6 days for one who was never interviewed. The report does not say when the candidate hears. [[ashby]] The follow-up timing below is common career-guide advice, not a measured rule.",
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
        "**Why this tag.** It comes after every round, and it costs minutes. The newest survey on thank-you notes is old: in 2017, 80% of HR managers called them helpful, but HR managers said only 24% of applicants sent one. [[rh_thanks]] In a LinkedIn survey of 1,024 hiring managers, reported by CNBC in 2024 with no published method, only 16% named a missing note as a top mistake, the lowest of ten. [[li_mistakes]] So a note rarely decides, but it can tip a close call.",
        "**The same day beats the next day.** In Ashby's data, about two in three interview scorecards (66%, or 70% where its AI notetaker was used) are submitted within 24 hours, so a note that arrives later can't shape most of them. [[ashby]]",
        "**Being ghosted is common.** In Greenhouse's 2026 survey, 81% of US job seekers had been turned down for a job in the past year without ever speaking to anyone there, human or AI, and among those who got an interview, the most common complaint was being ghosted (45%). [[hrdive_ghost]] Amazon is an exception that names its dates: a decision within 2 business days after a phone screen, and within 5 after the final loop. [[amz]] Remote jobs fill faster than onsite ones: 49 days against 68 in Greenhouse's data. [[gh_tth]]"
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
  ];
})();
