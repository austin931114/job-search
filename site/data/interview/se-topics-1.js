// Solutions and forward deployed interview guide, part 3a: the rounds and getting ready, and the rounds with a customer.
// Every story and customer here is made up. basis: 'sample' is a sample answer, 'frame' has [blanks] to fill in, 'know' is plain knowledge.
(function () {
  var G = window.INTERVIEW.se;
  G.topicGroups = [
    { id: "process", title: "The rounds, and getting ready for them" },
    { id: "customer", title: "Rounds where you act with a customer" },
    { id: "tech", title: "Technical rounds" },
    { id: "fde", title: "Rounds for forward deployed engineers" },
    { id: "similar", title: "Similar jobs, and how their interviews differ" },
    { id: "end", title: "Your questions, pay and the end" }
  ];
  G.topics = [
    {
      id: "loopse",
      group: "process",
      imp: "more",
      title: "The solutions engineer rounds, in order",
      why: "Loops differ even between similar jobs: GrowthBook wants a demo and no algorithm puzzles, and Backblaze names no demo at all. [[growthbook backblaze]] So the recruiter call is where you learn what to prepare. Asking well also shows the skill of the job, because a first call with a customer finds out the same things: who will be in the room, what they need to see, and how they decide.",
      terms: ["solutions-engineer", "account-executive", "recruiter-screen", "mock-discovery", "mock-demo"],
      see: "design#t-kinds support#t-r-path",
      what: "A solutions engineer (SE) helps win the technical yes before a sale. The interviews usually go from talking to doing: first your past, then what you know, then a round where you act with a customer. People call the whole set the **loop**.",
      table: {
        head: ["Round", "In 22 jobs", "Usual length", "What it decides"],
        rows: [
          ["Recruiter call", "15", "30 minutes [[gl_loop dbx_pdf]]", "Pay, place, dates, and whether you know the company"],
          ["Hiring manager", "13", "30 to 60 minutes. GitLab and Databricks print an hour, Mistral 30 minutes [[gl_hm dbx_pdf mistral]]", "Your past work, and why you want this job"],
          ["Technical: a talk, a design or live code", "A design in 6, code in 3", "45 to 90 minutes", "What you know, and how clearly you explain it"],
          ["A case, or work at home", "10", "It varies, so ask", "How you get from a problem to a plan"],
          ["Demo or presentation", "15", "GitLab: 60 to 90 minutes. Databricks: one hour, after two or three interviews of one hour [[gl_panel gl_loop dbx_pdf]]", "How you deal with a customer"],
          ["Founder or senior leader", "10", "Often 30 minutes", "Whether they would send you to their best customer"],
          ["References", "6", "Some days", "Whether your story holds"]
        ]
      },
      more: [
        "**The second column** counts 22 jobs whose employers print the steps in a posting or a guide. Most of these companies are small. [[tally]] Many write only \"technical interview\", so ask what it is. Of the 22, 12 name a recruiter or a talent team and 3 more start with an intro call. 11 name a manager and 2 more a head of team or a vice president. At several small companies a founder takes the first call. [[tally]]",
        "**Databricks prints its steps in more than 60 postings:** recruiter, hiring manager, design and architecture, live coding, then a presentation where you build, demo and pitch. [[tally dbx_post]]",
        "**The lists differ.** GrowthBook wants a demo of any technical product, and no algorithm puzzles. [[growthbook]] Deepgram asks for a live demo and the architecture of a technical win from your past. [[deepgram]] Fivetran ends with a mock demo, for an architect who looks after customers once they have bought. [[fivetran]] Backblaze has four conversations, asks about a proof of concept that you ran, and names no demo at all. [[backblaze]]",
        "**Why this tag.** Employers print these steps themselves. In a survey of 103 pre-sales managers, mostly from late 2022, about 95% used a hiring manager interview, 89% a senior leader, 82% a panel and 81% a demo. [[survey]] The panel and the demo can be one meeting.",
        "**From somebody who does the job.** A sales engineer who used to run systems and write software wrote in 2026 that these interviews are calmer than those for software engineers, without algorithm puzzles. The panel is usually the hardest part. [[hn_se]]"
      ],
      breaks: [
        "They prepare only the technical part. At Eightfold, people who were flawless in the interviews often did badly in the presentation. [[pslc]]",
        "They think that every company does the same. One has live coding, the next has none.",
        "They come to the panel and do not know who will be in the room."
      ],
      checks: [
        "Ask for five things about each round: the length, who is in it, the format, the rules on tools, and what a good result looks like.",
        "Keep one page with all rounds, the dates, and one sentence on what each must prove.",
        "Do one full practice run, out loud, at least two days before the demo. Then there is time to change something."
      ],
      next: [
        { q: "How long does it all take?", a: "Often about three weeks, but ask. In 59 candidate reports that gave a length, the middle one was 21 days, and the range was 7 to 60. [[tally]] Databricks itself says two to three months. [[dbx_prep]] A guide to Stripe says three to eight weeks. [[ac_stripe]]" },
        { q: "Will I have to code?", a: "Ask. Only 3 of the 22 jobs print live code, but Databricks is one of them. [[tally]] GitLab's technical round is a talk, not code. It covers how software is built and kept safe, AI, GitLab's values, and remote work. [[gl_peer]]" },
        { q: "And in that talk: \"How do you work with a team that is spread across places and time zones?\"", a: "Name what you like about it, such as long quiet stretches for focus, and what is hard, such as slow answers. Then your habits: you write things down so that nobody needs a meeting, you keep a few hours of overlap, and you say early when you are stuck. End with one example." },
        { q: "And \"When was writing it down not enough?\"", a: "A case where a thread went around in circles for days. You set up a 15-minute call, agreed on the decision, and wrote it down for everyone who was not there. Say what you do earlier now." }
      ],
      q: "You are on the first call with the recruiter. How do you find out what the rounds will be?",
      a: "Near the end I'd say, \"Could you walk me through the rounds? For each one, I'd like to know how long it is, who I'll meet, and what they want to see.\" Then I'd ask about the two rounds where preparation helps most. \"For the demo, do I choose the product, or do you? Is there a brief? May I ask the hiring manager questions before the day?\" And, \"Is the technical round a conversation, a design, or live code? Are AI tools allowed?\" I'd say the plan back in one sentence, and ask if they can send it by email. If the recruiter doesn't know something, I'd ask who does. I like to do it this way for a second reason. It's how I'd run a first call with a customer. I want to know who will be in the room, what they need to see, and how they'll decide.",
      short: "Near the end of the call, I ask the recruiter to walk me through the rounds: for each one, how long it is, who I'll meet, and what they want to see. Then I ask more about the demo and the technical round, where preparation helps most. I say the plan back in one sentence and ask for it by email. If they don't know something, I ask who does.",
      points: ["**Walk me through.** For each round: the length, who I'll meet, and what they want to see.", "**The demo.** Who chooses the product, is there a brief, and may I ask the manager questions first?", "**The technical round.** A conversation, a design or live code, and are AI tools allowed?", "**Say it back.** The plan in one sentence, and ask for it by email.", "**Gaps.** If the recruiter doesn't know, ask who does."],
      basis: "sample",
      s: "gl_loop dbx_post tally backblaze survey"
    },
    {
      id: "loopfde",
      group: "process",
      imp: "more",
      title: "The forward deployed engineer rounds, in order",
      why: "Knowing these rounds is the plan for everything else you practice: code, a vague problem, a design and the customer. Exercises that employers publish show the same mix of code and customer. [[cassi coframe ethyca]] The difference is asked too: why forward deployed work, and not a regular software engineer job, comes up in 8 Palantir reports in our question bank, sometimes with a check that you know how the two differ. [[qb1_tally qb1_pal_fde1]]",
      terms: ["forward-deployed-engineer", "decomposition", "live-coding", "take-home"],
      see: "design#t-kinds devops#t-rounds",
      what: "A forward deployed engineer (FDE) builds with the customer, inside the customer's systems. The first calls are the same as for a solutions engineer. After that there is more building: code, a vague problem to break down, a design, and often a take-home. Not every job with this title is that job. Vultr's forward deployed engineer posting of December 22, 2026 is for a 24/7 shift group that troubleshoots customers' GPU, bare metal, storage and network faults, so read the posting first, and where it fits, use the sheets under Support and operations. [[vultr_fde]]",
      table: {
        head: ["Round", "In 25 jobs", "In 45 reports", "What it looks like"],
        rows: [
          ["A case or a vague problem", "14", "11", "Break it down in one to two hours. There is no single right answer"],
          ["Live or timed coding", "5", "14", "Practical code, SQL or debugging"],
          ["Founder or senior leader", "18", "Not counted", "Whether they would let you work alone at a customer"],
          ["Take-home project", "6", "12", "Build something small, then defend it"],
          ["Values and motivation", "3", "13", "Real stories, and why this company"],
          ["A trial day with the team", "8", "Not counted", "A real task. Ask if it is paid"],
          ["Talk or demo", "6", "8", "Present a project or the take-home"],
          ["Your past work", "2", "8", "What you did yourself, sometimes about one project"],
          ["System or AI design", "4", "5", "Draw it, then change it"],
          ["Acting with a customer", "4", "4", "A made-up customer: a call, a pitch or a case"],
          ["Code you did not write", "0", "6", "Mostly finding a fault in somebody else's code"]
        ]
      },
      more: [
        "**How to read the numbers.** The second column counts 25 jobs whose employers print the steps, nearly all at small companies. The third comes from 45 candidate reports. For those we could read a summary, the list of rounds and the text of the first round. The later rounds are for members of the site only. So read every number as \"at least\", and do not use the order to decide what to practice. [[tally]]",
        "**Not every loop has code.** Clicks Health prints that no coding is needed. [[clicks]] Cognition's has no classic coding round, says a prep guide. [[ac_cog]] At ClickHouse you write and tune SQL live, without AI tools. [[clickhouse]]",
        "**Why this tag.** It is the plan for everything else you practice. Exercises that employers publish show the same mix of code and customer. [[cassi coframe ethyca]]",
        "**What two teams look for.** Baseten asks for the same technical bar as for its other engineers, and also for interest in customers. Experience with them is not needed. [[baseten]] Ramp names four things: drive, engineering basics, understanding customers, and clear speech. It calls drive the best sign of all. Coding, debugging and design are a bar to pass, not a contest. Some of its best people were only \"okay\" in the coding rounds. Work with customers is not required. Having taught others, or having supported other teams in your company, also counts. [[ramp]]",
        "**The question that comes back most.** Why forward deployed work, and not a regular software engineer job, is asked in 8 Palantir reports in our question bank, from October 2024 to March 2026, sometimes with a check that you know how the two differ. [[qb1_tally qb1_pal_fde1]] One London report from February 2026 adds why the job suits you, and which skills you bring to it. [[qb1_pal_fde2]] So prepare a contrast with a product engineer, not only with a solutions engineer. What they ask next, in this topic, starts with that contrast."
      ],
      breaks: [
        "They practice puzzles and forget the customer. One person with a Databricks offer called the vague problem the most important round. The people, the scope and the number to move came before any architecture. [[c_dbx]]",
        "They practice the customer talk and forget the code. In 4 of the 16 rejections where the writer says what went badly, it was the code or the time for it. [[tally]]",
        "They bring one company's rules on AI tools to the next company."
      ],
      checks: [
        "Each week, practice all three: code on messy data, one vague problem out loud, and one story.",
        "Ask about the coding round: is it an algorithm test or a practical task, in which language, and may I look things up?",
        "Read the posting for the words production, ambiguous, travel and prototype. They hint at the rounds to come."
      ],
      next: [
        { q: "\"Why forward deployed, and not a software engineer job on a product team?\"", a: "Contrast the two. A product engineer builds one product for many users, from a roadmap, deep in one codebase. A forward deployed engineer solves one customer's problem inside their data and systems, in short cycles, with unclear requests and often travel, and is judged by use. Then say which you want, and why." },
        { q: "And \"What will you miss?\"", a: "Be honest: a codebase that you own for years, and long stretches of quiet focus. Then say why the trade is worth it, with one moment when the customer side gave you more than the code did." },
        { q: "And \"Which of your skills will make you good at it?\"", a: "Two skills, each with proof in one sentence. One technical, such as a pipeline that you shipped and that runs every night. One with people, such as turning a vague request into a plan that the customer signed off." },
        { q: "How many rounds will there be?", a: "Ask for the full list, because it changes fast. In May 2026 a newsletter for engineers heard that Google had gone from four to six interviews over several weeks to as few as two in two days. [[pragmatic]]" },
        { q: "Is it like a software engineer loop?", a: "At some companies, nearly. Scale AI's rounds had a hard coding test and debugging in a very large code base, and one person there felt that the bar was the same. [[c_scale]] At Cognition the hard part was the questions about why, not the code. [[c_cog]]" },
        { q: "Is it like a solutions engineer loop?", a: "The customer part is. The rest has fewer demos and more code. Demos are named in 59% of solutions engineer postings and in 20% of forward deployed ones. [[tally]]" }
      ],
      q: "What is the difference between a solutions engineer and a forward deployed engineer, and which one are you?",
      a: "Both are technical, and both work with customers. The difference is when they join and what they leave behind. A solutions engineer works before the sale. They learn the problem, show that the product solves it, and win the technical yes. What they leave behind is a decision. A forward deployed engineer works mostly after the sale, inside the customer's systems. They write code that runs there, and they bring back what the product is missing. What they leave behind is working software. So the first is measured by deals won, and the second by use and results. I'm closer to [one of the two], because [what you enjoy most: many customers and short cycles, or one customer and something that runs on Monday]. My proof is [one project in a sentence]. Titles are not always reliable, though. So I'd like to ask you: who owns the code when the project ends, and what would you measure me on after six months?",
      short: "The difference is when they join and what they leave behind. A solutions engineer works before the sale and wins the technical yes, so they leave a decision and are measured by deals won. A forward deployed engineer works mostly after it, inside the customer's systems, and leaves working software, measured by use and results. I'm closer to [one of the two], because [what you enjoy most].",
      points: ["**When and what.** The difference is when each one joins and what they leave behind.", "**Solutions engineer.** Before the sale: wins the technical yes, leaves a decision, measured by deals won.", "**Forward deployed.** After the sale: code inside the customer's systems, leaves working software, measured by use.", "**Your side.** Which one you are closer to, why, and one project as proof.", "**Ask back.** Who owns the code at the end, and what would you measure me on after six months?"],
      basis: "frame",
      own: "Fill the blanks before the first call. If the job is the other kind, change the third blank, not the truth.",
      s: "firstround cresta tally ramp",
      deep: [
        "Titles are loose. Words like demo, discovery, prospects and account executive point to work before the sale. Words like production, on-site and prototype point to work after it. The word code does not help much, because half of the solutions engineer postings use it too. [[tally]]",
        "The skills in the postings differ less than you may think. Python is named in 79% of forward deployed postings and 66% of solutions engineer ones. [[tally]]",
        "A Cresta recruiter puts the forward deployed job at about half customer work and half technical work, with one to five or more customers at a time. [[cresta]]"
      ]
    },
    {
      id: "recruiter",
      group: "process",
      imp: "more",
      title: "The recruiter call",
      why: "It is the most common round in the reports, in 56 of 76. [[tally]] The recruiter checks pay, place and dates, and writes down what you say for the hiring manager to read, so your answer has to be short, plain and easy to note.",
      terms: ["recruiter-screen", "on-target-earnings"],
      see: "support#t-y-why support#t-y-resume hire#t-screen hire#t-intro",
      what: "This is a call of about 30 minutes with someone who is often not an engineer. They check pay, place and dates, and they write down what you say. The hiring manager then reads those notes.",
      table: {
        head: ["They need to write down", "So give them"],
        rows: [
          ["What you did", "One sentence with a number, in plain words"],
          ["Why this company", "One thing about the product, one about its customers"],
          ["Pay", "A range you would accept, or a question about theirs"],
          ["Place and travel", "A clear yes or no"],
          ["Dates", "Your start date, and any other deadline"]
        ]
      },
      more: ["**Why this tag.** It is the most common round in the reports, in 56 of 76. [[tally]] GitLab and Databricks both print 30 minutes for it. [[gl_loop dbx_pdf]]",
        "**The first talk may be with a machine.** In a 2026 survey, 63% of job seekers in the United States said that they had already had an interview run by AI. One in five of them noticed only when it began. That is for all kinds of jobs, and the company behind the survey sells such tools. [[gh_ai]] Prepare for it like for the recruiter: short answers, with the number first.",
        "**What our question bank adds.** First calls also ask about an industry that you have not served. A Snowflake sales engineer was asked about financial services clients, in a search summary of one review from May 2026. [[qb1_snow_fs]] A Palantir screen asked about the main decisions that brought the person to where they are. [[qb1_pal_path]] A prep guide for Google's forward deployed jobs lists what you are learning outside your day job. [[qb1_ac_goog]] OpenAI's screens asked whether you still code. [[qb1_oai1 qb1_oai2]]"],
      breaks: [
        "The answer is too technical to write down. A Cresta recruiter wants detail that a person outside engineering can note, such as which systems you connected and what came out of it. [[cresta]]",
        "They do not know the company. In one collected report, somebody had no real answer to \"What do you know about Databricks?\" and made something up. The no came minutes after the call, but the report does not say why. [[fastprep]]",
        "They recite a prepared speech. PostHog's recruiter says that the people who do well listen to the question, and then change what they planned to say. They can also name a past choice that was wrong, and why. [[posthog_csm]]",
        "They ask no questions at the end. Interviewers write that down as well. [[cresta]]",
        "They behave as if it did not count: a change of time at the last minute, or no laptop. [[cresta]]",
        "In any round: they open the code of their present employer to show it. Forward deployed engineers see customers' data, so this one is serious. [[cresta]]"
      ],
      checks: [
        "Say your introduction to somebody who does not work with software. Then ask them what you do. In Sauna's first call, forward deployed engineers explain something technical as if the listener were not technical. [[sauna]]",
        "Use the product for 30 minutes, or read one customer story. Note one thing that you liked and one question.",
        "Decide on your pay range before the call, and write it down.",
        "Prepare three questions: the rounds, why the job is open, and what the first months look like."
      ],
      next: [
        { q: "\"Tell me about your cloud experience.\"", a: "Name the cloud and the services that you used most, what you built on them, and one number. Say plainly what you have not used. If they run another cloud, name the matching service, such as Amazon S3 and Google Cloud Storage for files." },
        { q: "What pay do you expect?", a: "\"What range is set for this job, and how is it split between base and variable pay?\" If they need a number from you, give a range where both ends are fine for you." },
        { q: "Are you talking to other companies?", a: "Yes or no, and any deadline. You do not have to give names." },
        { q: "How much of your work was with customers?", a: "Give an honest share. Count users inside your own company, and say so. A Stripe candidate was asked for this share on the first call. [[c_stripe]]" },
        { q: "And \"Do you still code?\"", a: "Give an honest share, and the last thing that you built, with its date. If it was a while ago, say what you build in your own time, and how you keep up, such as reading the release notes of the tools you use every week." },
        { q: "And \"What have you built or learned lately that nobody asked you to?\"", a: "One thing, why you did it, what it taught you, and how it ties to this job. A small project that runs says more than a list of courses." },
        { q: "\"Most of our customers are banks. Have you worked with any?\"", a: "Say your closest experience honestly, such as finance users inside your company, or data with strict rules. Then name two things that you know about how banks buy, such as long security reviews before they buy software, and risk and compliance teams who must approve new uses of data or AI. End with what you would learn first." },
        { q: "And \"Why should a bank trust you with this?\"", a: "Do not argue. Say what carries over, such as careful work with sensitive data, and how you would close the gap in the first month: their main rules, three customer stories, and time with a colleague who has sold to banks." },
        { q: "\"Walk me through the big choices in your career so far.\"", a: "Two or three choices, each with its reason and what it taught you. End with the choice in front of you now: this job." }
      ],
      q: "Tell me about yourself.",
      a: "I'm a [your role], and for the past [number] years I've built [what] for [who used it]. The work I'm proudest of is [project]. The problem was [the problem, in words a customer would use]. I [what you did yourself], and [the number] went from [before] to [after]. The part I liked best was [the customer side: watching people use it, explaining it, changing it with them]. That's why this job caught my eye. You need someone who can [the first need in the posting], and the closest thing I've done is [your proof]. What I haven't done yet is [your gap], and I've started on that by [what you are doing about it]. I tried your product this week, and [one thing you noticed]. I'd love to hear how your team works with customers after the first call.",
      short: "I'm a [your role], and for [number] years I've built [what] for [who used it]. My proudest project: I [what you did], and [the number] went from [before] to [after]. The customer side was the part I liked best, and you need someone who can [the first need in the posting]. My gap is [your gap], and I've started on it by [what you are doing].",
      points: ["**Now.** Your role, how many years, and what you built for whom.", "**One project.** What you did yourself, and the number before and after.", "**Why this job.** The customer side you liked, matched to the first need in the posting.", "**Your gap.** Name it, and what you have started doing about it.", "**Short and plain.** Under 90 seconds, with no tool names the listener would have to look up."],
      basis: "frame",
      own: "Keep it under 90 seconds. Leave out every tool name that the listener would have to look up.",
      s: "cresta gl_loop"
    },
    {
      id: "manager",
      group: "process",
      imp: "more",
      title: "The hiring manager, and your past work",
      why: "About 95% of the managers in the survey published in 2023 used this interview, and about 88% rated it a strong or good way to judge people. [[survey]] Some managers go deep into one project until they reach the end of what you did yourself, so they learn your real part in it.",
      terms: ["trade-off", "starting-value", "technical-win"],
      see: "design#t-ownproject support#t-y-resume bi#t-walkthrough",
      what: "You spend 30 to 60 minutes with your future manager. GitLab and Databricks print an hour, and Mistral 30 minutes. [[gl_hm dbx_pdf mistral]] Expect questions about why you want this job, what you did before, and how you handled real situations. [[gl_hm]] Some managers go deep into one project, until they reach the end of what you did yourself.",
      table: {
        head: ["Level", "They ask", "Have ready"],
        rows: [
          ["1", "What did you build, and for whom?", "One sentence with the result"],
          ["2", "Why that way? What else did you look at?", "The option you turned down, and the reason"],
          ["3", "What went wrong? What would you change?", "A real cost, a number, and what you do now"]
        ]
      },
      more: [
        "**Why this tag.** About 95% of the managers in the survey published in 2023 used this interview, and about 88% rated it a strong or good way to judge people. [[survey]] In 11 of the 76 reports the writer's own past work is a clear part, but few of them describe a whole round on one project. [[tally]]",
        "**For solutions jobs, bring deals as well.** An older Databricks guide, from April 2025, names deals that you won and lost. [[dbx_pdf]] Two hiring guides suggest asking about a deal that you lost for a technical reason, and about one that you told your salesperson to walk away from. [[quota kore1]] No deals yet? Take a project that you stopped, or one that a customer turned down.",
        "**Managers also ask about your risks in the new job.** A Pennylane partner architect was asked which risks they saw for themselves six months in. That comes from a search summary of one review from September 2025. [[qb1_psa_risk]] It is the same skill as a weakness question, aimed at this job."
      ],
      breaks: [
        "They pick the project with the best technology. Ashby asks its software engineers for one that they led, with decisions they can explain, and that people used after release. [[ashby]]",
        "They tell it in the order it happened, so the result comes last.",
        "They say \"we\" all the way, and nobody learns what they did.",
        "They do not know a size, a date or a number for their own project."
      ],
      checks: [
        "Choose two projects. For each, write down the user, the problem, the number, three decisions, one option you turned down, what broke, and what you would change.",
        "Draw each one from memory with five boxes or fewer.",
        "Ask a friend to say \"why?\" three times after every answer.",
        "For a solutions job, prepare one test or pilot that you ran, with a result the customer did not like. Backblaze says in its posting that it will ask about this. [[backblaze]]"
      ],
      next: [
        { q: "What was the hardest part?", a: "Name one decision where both options had a real price. Technical trouble alone is a weaker answer." },
        { q: "And \"Were you ever really stuck on it? What did you do?\"", a: "Say what you tried first and why it failed, the moment that you changed course, and who you asked. End with what you do earlier now, such as asking after an hour instead of after a day." },
        { q: "How did you know that it worked?", a: "Say what you measured, for how long, and who looked at it." },
        { q: "Why are you looking for a new job?", a: "One true sentence, then turn to this job: \"I'm looking for more work with customers, and that is what this team does all day.\"" },
        { q: "\"Six months in, what is most likely to go wrong for you here?\"", a: "One real risk tied to your gap, such as knowing the product less well than the customers' own engineers do. Then the early sign that you would watch for, and what you would do in the first month to prevent it." },
        { q: "And \"How would we know early?\"", a: "Offer one thing that your manager could check at 30 and at 90 days, such as the first customer call that you lead alone. Then ask what they would expect by then." },
        { q: "And \"What would you need from me?\"", a: "Ask for one concrete thing: a colleague to shadow on deals, five customer calls to sit in on, or a review of your first workshop. Small and specific shows that you have thought it through." }
      ],
      q: "Walk me through a project that you led.",
      a: "I cut the time our support team spent looking for answers from about six minutes a ticket to two. They had hundreds of help pages and a search that nobody liked. Before I built anything, I sat with four agents for a morning. The search wasn't the real problem. They didn't trust old answers. So my main decision was to show the source and its date next to every result. We also talked about a chatbot. I said no for the first version, because one wrong answer would have cost us that trust again. I built the first version in two weeks with one team. What went wrong was access. One folder had customer contracts in it, and I had to add permissions before we could open it to everyone. That cost a week. Now I ask about permissions on the first day. After two months, all 30 agents used it daily. I can go deeper into the search, the rollout or the numbers. Which would help you most?",
      short: "I cut the time our support agents spent finding answers from about six minutes a ticket to two. Sitting with four agents, I found they didn't trust old answers. So I showed each answer's source and date, and said no to a chatbot, because one wrong answer would cost that trust. After two months, all 30 agents used it daily.",
      points: ["**Result first.** Open with the change: about six minutes a ticket down to two.", "**What you found.** Watching four agents showed the real problem was trust, not search.", "**Decision and option dropped.** Show source and date; no chatbot, because one wrong answer costs trust.", "**What broke.** A folder with contracts needed permissions and cost a week; now I ask on day one.", "**Result again.** All 30 agents used it daily after two months, then offer to go deeper."],
      basis: "sample",
      own: "This story is made up. Keep its order: result, problem, what you found, decision, option turned down, what broke, result again. Put your own project into it.",
      s: "ashby backblaze survey",
      deep: [
        "Ashby spends 10 to 20 minutes on a past project in the first call and 30 to 45 in the last round. You may use the same project both times. [[ashby]]",
        "Ashby also tells people to ask the hiring manager which project to choose, and says that asking does not count against them. Try the same question elsewhere. [[ashby]]",
        "It is less interested in projects that were never released, because you did not see the result. The same goes for plain migrations, because few decisions about the product were made there. [[ashby]]",
        "At Palantir, the last round can go back to a weaker area from before. A prep guide says that you may ask your recruiter which one. [[ac_pal]]"
      ]
    },
    {
      id: "why",
      group: "process",
      imp: "more",
      title: "Why this job, why us, why now",
      why: "Pre-sales managers in a survey published in 2023 gave motivation 9.3 out of 10 for importance, and technical skills that a person already has on the first day 6.1. [[survey]] Baseten's lead looks for people who choose this job on purpose, over another technical one. [[baseten]] A staffing firm says that former software engineers are among the best and the worst people it places, and the difference is whether they enjoy the customer's problem more than the code. [[kore1]]",
      terms: ["solutions-engineer", "forward-deployed-engineer"],
      see: "support#t-y-why support#t-y-product hire#t-switch hire#t-citizen",
      what: "These are three questions, and each needs its own answer. In a survey published in 2023, pre-sales managers gave motivation 9.3 out of 10 for importance, and technical skills that a person already has on the first day 6.1. [[survey]] That does not make technical skill optional. The same managers gave demos 9.1.",
      table: {
        head: ["Question", "A strong answer has", "A weak answer has"],
        rows: [
          ["Why this kind of job?", "A moment when you enjoyed the customer's side", "\"I'm a people person\""],
          ["Why this company?", "Something you tried, and a customer it helps", "\"You are a leader in AI\""],
          ["Why now?", "What you have done, and what comes next", "A complaint about the last job"]
        ]
      },
      more: ["**Why this tag.** Besides the survey, values, behavior or motivation is a real part of at least 21 of the 76 reports. In 6 of them, \"why this company or role\" was pressed hard. [[tally]] Baseten's lead looks for people who choose this job on purpose, over another technical one. [[baseten]]",
        "**What people say who made this move.** They had been the customer first. A DevOps engineer had run a rival product for years, and now hears customers describe problems that they know from their own work. [[infisical]] An engineering manager had bought such a product before, and the company loved that. [[hn_move]] So start with the vendors whose products you have used.",
        "**What our question bank adds.** Of 417 questions reported from 2024 to 2026, \"why this job, this company, this kind of work\" is the largest group, with 32 rows. Questions about what the employer sells or does add 12 more. [[qb1_tally]] Palantir asks why Palantir and what you believe in, in at least three reports. [[c_palds c_palwhy qb1_pal_why]] It has also asked whether you are comfortable with all of its work, and why you want to work for the government. [[qb1_pal_all qb1_pal_gov c_palinf]] One Anthropic HR screen was mostly about AI safety and ethics. The writer, who got the offer, advises reading the CEO's essays. That rests on one report. [[qb1_anth]]",
        "**Questions about the company and the job.** OpenAI's screens for solutions architects asked how the company started and what sets it apart, whether you still code, and how you keep up, in reports from October 2025 to July 2026. [[qb1_oai1 qb1_oai2]] Databricks and Sierra asked what you look for in your next role in the first call, and so did a Palantir screen. [[qb1_dbx_next qb1_sierra qb1_pal_next]] A Google sales engineer was asked how long they would stay. That comes from a list of users' questions. [[qb1_pf_se]] A MongoDB candidate was asked what matters most in presales, and a Salesforce operations candidate what the company's main challenges would be over five years. Both come from search summaries of single reviews. [[qb1_mongo qb1_sfops]]"],
      breaks: [
        "One answer for all three questions.",
        "Praise that fits any company. If a competitor's name fits just as well, start again.",
        "No reason for leaving pure engineering. A staffing firm says that former software engineers are among the best and the worst people it places here. The difference is whether they enjoy the customer's problem more than the code. [[kore1]]"
      ],
      checks: [
        "Use the product for 30 minutes, and write down where you got stuck.",
        "Read one customer story and one page of the documentation.",
        "Read two postings from the same team, and mark the words that come up in both.",
        "Write each answer in three sentences. Say each one in under 45 seconds.",
        "Read the pages on the mission and on the customers, including customers that people argue about, and one critic. Then write down where you stand, in two sentences.",
        "For a public company, read the risk factors in the last annual report and a summary of the last earnings call. Note two challenges, and what you would do about one of them in this job. [[qb1_sfops]]",
        "To learn a product fast, read the getting started guide, the price page, one customer story and the last two release notes. Then say in three sentences what it sells, to whom, and how it differs."
      ],
      next: [
        { q: "\"What do you care about, and why does it lead here and not to a normal software company?\"", a: "Name one belief that already changed a choice at work, such as \"software only counts when people use it\". Tie it to one line on their own mission page. Then give the example in two sentences." },
        { q: "And \"Some of our customers are ones that people argue about. Would you work on their accounts?\"", a: "Read their own statement and one critic before the call. Say where you stand and why, in two sentences, and never give a yes that you do not mean. If one kind of work is a no for you, say so now, not after the offer." },
        { q: "And \"What do you think about AI safety?\"", a: "Name one risk that you take seriously in a product like theirs, such as a confident wrong answer. Say what you once did about it, such as a test set or a launch that you held back. Then connect it to what the employer itself has published on safety." },
        { q: "\"Tell me what you know about us.\"", a: "In under a minute: what they sell and to whom, one customer story with its result, and one thing that you tried yourself. Homework on the product, in the support guide, has a frame for it." },
        { q: "And \"How did we start, and what makes us different?\"", a: "Two sentences of the founding story, from their own About page or the founder's posts. Then one difference that you can explain and check, such as how they price or how they deploy. \"Better technology\" is not one." },
        { q: "What do you not like about our product?", a: "Name one real thing that you noticed, and who it would trouble. Then ask how the team thinks about it." },
        { q: "And \"What will be hardest for us over the next five years?\"", a: "Name two challenges from their annual report or from their competitors, and say what you would do about one of them in this job. For a private company, use its blog, its rivals' pages and its customers' complaints." },
        { q: "\"What are you looking for in your next role?\"", a: "Three must-haves, each with a reason, such as a share of time with customers, code that runs in production, and a field that you care about. Then one thing that you can live without, and how this job matches." },
        { q: "And \"Why that?\", two or three times", a: "Each answer goes one level down, to a real event: the project where you learned it. If the third answer is \"I don't know\", the must-have was not really yours. Practice with a friend who asks why three times." },
        { q: "Where do you want to be in three years?", a: "Name a direction that this job leads to, such as harder customers, one industry, or teaching others." },
        { q: "And \"If we hired you, how long would you stay?\"", a: "Say what you want to learn and do there over two or three years, and what would keep you longer. Do not promise a number of years." },
        { q: "Why not stay in engineering?", a: "Say what you will miss, and why the trade is worth it. An answer with only good sides is hard to believe." },
        { q: "\"Which part of presales matters most?\"", a: "Pick one and defend it. Trust is a good pick: in a survey published in 2023, pre-sales managers rated building trust 9.4 out of 10, the top trait in the survey and above every task they rated, such as discovery at 8.4. [[survey]] Then say how you earn it: honest limits, and doing what you promised by the date." },
        { q: "\"This team works for government agencies. Why would you want that?\"", a: "One real reason, such as work at public scale or rules that make it matter, and any work that you did with public bodies. Ask early whether the work needs US citizenship or a clearance. \"Are you a US citizen?\" Clearances and Northern Virginia, in the hiring guide, says how." }
      ],
      q: "You are an engineer. Why do you want to spend your day with customers?",
      a: "Because the part I like best is finding out what the problem really is. On [a project], I [spent time with the people who used it], and I learned [something that no ticket had said]. It changed what we built, and [the result]. I want to do that every week, not twice a year. I know what I give up. I'll write less code, and some things I start will be finished by others. I'm fine with that, because [your true reason]. I've also tested it a little. I [gave a demo, answered support questions, taught a class, or ran a workshop], and I noticed that [what you learned about yourself]. What I still have to learn is [a gap, such as how a deal is run from start to end]. So in my first weeks I'd ask to sit in on as many customer calls as I can.",
      short: "Because the part I like best is finding out what the problem really is. On [a project], I [spent time with its users] and learned [something no ticket had said], and it changed what we built. I know I'll write less code, and I'm fine with that because [your true reason]. I've tested it by [giving a demo or teaching a class].",
      points: ["**The reason.** You like finding out what the problem really is.", "**One real moment.** Time with users taught you something no ticket said, and changed what you built.", "**The trade.** Less code, and others finish some things; say why that is fine.", "**Tested it.** A demo, a class or a workshop, and what you learned about yourself.", "**Your gap.** Name it, and ask to sit in on many customer calls early."],
      basis: "frame",
      own: "The third blank decides this answer. If you cannot fill it yet, give one demo or teach one short class this week, and then write it.",
      s: "survey kore1",
      deep: [
        "**A product map, with Databricks as the example.** Its own guide for field engineering, from April 2025, says that the hiring manager may ask what you know of its products, and how deep your data and AI knowledge is. [[dbx_pdf]] Its platform page in December 2026 gives the map to learn. Data sits in open table formats, Delta Lake and Apache Iceberg, so other tools can read the same files. Unity Catalog decides who may see what, and records where data came from. Then come a SQL warehouse, Lakeflow for loading data and running pipelines, Agent Bricks for building and testing AI agents, Lakebase, a managed Postgres database for apps, and Genie, which answers business questions asked in plain words. [[qb1_dbx_plat]] Write five such lines for each employer, from its own pages."
      ]
    },
    {
      id: "stories",
      group: "process",
      imp: "more",
      title: "Behavioral questions",
      why: "These questions come up in every kind of loop. AWS says that its interviews focus on them, and a former AWS solutions architect counts three behavioral rounds out of five. [[aws_hire raj]] A Cresta recruiter says that this round decides more forward deployed offers than people expect. [[cresta]]",
      terms: ["bar-raiser", "root-cause"],
      see: "support#t-y-stories support#t-g-fail",
      what: "These questions start with \"Tell me about a time\". They ask for one real case, not for your opinion. They come up in every kind of loop, sometimes as a full round and sometimes inside a technical one.",
      table: {
        head: ["Have a story where", "It fits questions about"],
        rows: [
          ["You found the real need behind a request", "Customers, listening, discovery"],
          ["You said no, or changed someone's mind", "Conflict, honesty, influence"],
          ["Something failed because of you", "Mistakes, learning"],
          ["The plan changed halfway", "Change, deadlines, unclear work"],
          ["You learned something fast", "New tools, gaps in your experience"],
          ["You took something from start to end", "Ownership, results"],
          ["Someone gave you a strong reason not to go ahead", "Objections, persuasion"],
          ["You handed work to someone and let them own it", "Delegation, leading"],
          ["Something you built or explained helped a customer say yes", "Sales, value, customers"]
        ]
      },
      more: ["**Why this tag.** AWS says that its interviews focus on these questions, and that brain teasers are not used. [[aws_hire]] A former AWS solutions architect counts three behavioral rounds out of five. [[raj]] A Cresta recruiter says that this round decides more forward deployed offers than people expect. [[cresta]]",
        "**Snowflake names the ones to prepare:** a conflict, a project that went off track, a hard decision, a failure, and a time when things were unclear. [[snow_tips]]",
        "**Some companies add a talk about their values,** such as GitLab, Mistral and Roboflow. [[tally]] Read their page on values, and have one story for each value that you really share. GitLab set its six CREDIT values aside in 2026. Its page on values now shows three operating principles: speed with quality, an ownership mindset, and customer outcomes. [[gl_values]]",
        "**Stories that our question bank adds.** A time you handled an objection, at Glean. [[qb1_glean_obj]] A time you handed work to someone else, in Airbnb's values round for integration engineers. [[qb1_airbnb]] A time you helped sales win a deal, at PwC, from a list of users' questions. [[qb1_pf_sol2]] Each of these rests on one report, and the practice prompts have one for each. Palantir also asked one candidate which weakness could stop them in the job, then to go deeper, and how it would show with a customer or a team. [[c_palds]] And Stripe asked how you would make decisions on a client's behalf. [[qb1_stripe_cl]]"],
      breaks: [
        "A general answer. \"I would have a conversation with them\" is a process, not a story. [[cresta]]",
        "Two minutes of background before anything happens.",
        "No number and no ending.",
        "A failure that turns out to be somebody else's fault."
      ],
      checks: [
        "Write six stories on one page. One line for the situation, three for what you did, one for the result.",
        "Next to each story, note two questions that it can answer.",
        "Practice with a timer. A Cresta recruiter says to keep each answer to about three minutes. [[cresta]] Aim for two, so there is time for their questions.",
        "Someone who passed the AWS rounds for a technical account manager job had prepared 22 stories, used 13 of them, and recorded their practice more than 75 times. [[amir]] Six good ones are a fair start."
      ],
      next: [
        { q: "What was your part in it?", a: "One decision that was yours, and who did the rest." },
        { q: "What would you do differently?", a: "One real change. Then say where you have already done it that way." },
        { q: "What did the customer say?", a: "One sentence that they really said, good or bad." },
        { q: "\"Which weakness could get in your way in this job?\"", a: "One real weakness that matters here, not a strength in disguise. Say the moment it would show, such as giving a date on a customer call too fast, and the habit that catches it now." },
        { q: "And \"When did it last show, and who noticed?\"", a: "A recent case with a cost, such as a teammate who had to redo work, or a customer who waited. Then what you changed, and how you know that it helps." },
        { q: "And \"Why do you think you do that?\"", a: "Go one level down, to the cause, such as wanting to please the customer in the moment. Name the cause and the rule that you follow now: \"I never give a date on the call. I give it by the end of the day.\"" },
        { q: "\"The client is away, and something must be decided for them today. How do you choose?\"", a: "Weigh what they would want, whether it can be undone, and the cost and the risk. Decide alone only inside limits that you agreed with them before. Tell them the same day, and write it down." }
      ],
      q: "Tell me about a time you had to tell a customer something they did not want to hear.",
      a: "A customer wanted ten years of history loaded before their launch, and I told them that it wouldn't be ready. It was a small retailer, and the launch was four weeks away. My first tests showed two date formats in the old records, and about one record in twelve was wrong. I could have said, \"We'll try.\" I called their operations lead the same day. I showed three bad records and what they would do to the first report. Then I gave two choices: launch with two clean years, or move the date by three weeks. They weren't happy. They asked for both, and I said that I couldn't promise that. They took the two years. We launched on time, and the rest was loaded five weeks later. What I learned is to test the oldest data first. Now I ask for a sample of the worst records before I name any date.",
      short: "A retailer wanted ten years of history loaded before a launch four weeks away, and I told them it wouldn't be ready. About one old record in twelve was wrong, so I called their operations lead that day and showed three of them. I offered two clean years on time, or a date three weeks later. They took the two years, and now I test the oldest data first.",
      points: ["**Bad news first.** The first sentence says what they would not get.", "**Proof.** Real bad records, and what they would do to the first report.", "**Two choices.** Two clean years on time, or the date moved by three weeks.", "**Hold the line.** When they asked for both, I did not promise it.", "**What changed.** I now test the oldest data first, before naming any date."],
      basis: "sample",
      own: "This story is made up. Use the shape: the bad news in the first sentence, the proof, two choices, what they chose, what you changed afterwards.",
      s: "aws_hire cresta",
      deep: [
        "AWS asks for a structured answer, for metrics or data where they fit, and for recent situations. [[aws_hire]]",
        "One round of an AWS loop is with a bar raiser, a trained interviewer from another team. [[ac_aws]]",
        "At Palantir, behavioral questions sit inside nearly every round, so there may be no separate one. [[ac_pal]]",
        "One person's four AWS rounds, for the same kind of job, held five behavioral questions with the hiring manager alone, and three more in a technical round. [[amir]]"
      ]
    },
    {
      id: "leader",
      group: "process",
      imp: "more",
      title: "The talk with a founder, a senior leader or a salesperson",
      why: "34 of the 54 jobs that print their steps name a founder, an executive or another senior leader, and in some it is the first call, so prepare it early. [[tally]] There is little technology in it: the person asks themselves one thing, whether they would send you to their best customer.",
      terms: ["account-executive", "executive-sponsor"],
      what: "You often meet somebody who will not be your manager: a founder, a vice president, or the salesperson you would work with. Mostly it is one of the last talks. At a small company it can be the very first one. There is little technology in it. They ask themselves one thing: would I send this person to our best customer?",
      table: {
        head: ["Who", "What they want to know", "What to give them"],
        rows: [
          ["A founder or CEO", "Do you see what we are building? Will you do more than your task?", "A view on their product or market, with a reason. One thing that you started without being asked"],
          ["A vice president", "Can you talk about money, risk and time?", "One project in four sentences: what it cost before, what changed, what it took, what went wrong"],
          ["A salesperson", "Will you help me in front of a customer?", "A story in which you and a colleague with another goal both got what you needed"],
          ["Someone from another team", "Are you easy to work with?", "One real disagreement, and how it ended"]
        ]
      },
      more: [
        "**Why this tag.** 34 of the 54 jobs that print their steps name a founder, an executive or another senior leader: 10 of 22 solutions jobs, 18 of 25 forward deployed ones and 6 of 7 in customer success. In 23 of them it is one of the last steps. In the others it is the first call or a round in the middle, so prepare it early. [[tally]] In the survey published in 2023, about 89% of pre-sales managers used a senior manager besides the hiring manager. About 17% call that a strong sign, and another 56% a good one. Together that is as much as for the demo. [[survey]]",
        "**Salespeople count, too.** One hiring guide wants the account executive you would work with in the room for 40 minutes. [[kore1]] The survey's author says that their yes helps a lot. [[psc_inside]] Grafana Labs adds a talk with somebody from another team for sales and senior jobs. [[grafana]]",
        "**The table is our own reading.** No employer prints it.",
        "**Questions about what you want.** Palantir's screens have asked which problem you would choose to solve, and what you would build with unlimited resources. [[qb1_pal_ds1 qb1_pal_ds2]] One intern's behavioral screen ended on what they want in their career and what they would like to create one day. [[qb1_pal_goal]] Palantir's own page says that its onsite interviews ask what you are passionate about. [[pal_hired]] OpenAI asked one solutions architect candidate whether they were used to working with executives. [[qb1_oai_exec]] Short answers to all of these are under What they ask next, in this topic."
      ],
      breaks: [
        "Treating it as a formality, because the technical rounds are done.",
        "Explaining the architecture to a person who asked what it brought.",
        "Praise that stands on their own front page.",
        "No opinion. \"I don't mind either way\" is hard to remember.",
        "Asking a founder something that the recruiter could answer."
      ],
      checks: [
        "Look the person up: what they did before, and what they said in public this year.",
        "Prepare one opinion about their product or their market, with a reason, and say how sure you are.",
        "Cut one project to 60 seconds, without the name of a single tool. Let a friend tell it back to you.",
        "Prepare two questions that only this person can answer, such as which customer they would turn down.",
        "For a salesperson, ask what the best engineer on their deals did differently. [[psc_inside]]"
      ],
      next: [
        { q: "\"What would you change about our product?\"", a: "One thing that you met when you used it, who it slows down, and what you would try first. Then ask if they have tried it." },
        { q: "\"Why should we take you, and not somebody who has done this for ten years?\"", a: "Do not argue against the ten years. Say what you bring that this job needs now, with one proof, and what you would have to learn." },
        { q: "\"What do you want to do in three years?\"", a: "Something that this company could give you. A founder also wants to hear that you will finish what you start." },
        { q: "\"If you could work on any problem at all, which would you pick?\"", a: "A real one that you have touched, such as how clinics schedule their staff, and why it matters to you. Then connect it to their customers. Keep it to 30 or 45 seconds." },
        { q: "And \"When does work count as impact, for you?\"", a: "When people feel the change, and you can show it with a number: hours saved, errors gone, a decision made faster. Give one example of your own, and say that you check it weeks after the launch, not on launch day." },
        { q: "And \"What would you like to build one day?\"", a: "One thing, with a reason from your past, such as a tool that lets small clinics use their own data. Then say what this job would teach you on the way there." },
        { q: "\"Have you worked with senior executives?\"", a: "Give the honest share and your closest example. Then say what you change for them: you start with the decision, its cost and its risk, on one page, and you keep the detail for their questions." },
        { q: "\"What do you care about enough to do in your own time?\"", a: "One thing, proof that you really spend time on it, and why it fits this job. A list of five interests sounds like none." }
      ],
      see: "se#t-why hire#t-switch",
      q: "The founder has half an hour and starts with: \"So, why you, and why here?\"",
      a: "\"Because of [one customer problem that this company solves], and because [where you met this problem yourself]. At [a former company], [who had the problem] lost [what it cost them]. [Only if it is true: Nobody had asked me to look at it.] I [what you did in one sentence], and [the number] went from [before] to [after]. That taught me what I'm good at: I find out what is really in the way, and I stay until people use the thing. As for here, I tried your product this week. [One thing] was better than I expected. [One thing] stopped me for ten minutes, and I think it would stop [a kind of customer] as well. I'd like to work on problems like that, close to the people who have them. What I don't have yet is [your gap]. I'd close it by [how]. May I ask you something, too? When a customer asks for something that doesn't fit your plan, how do you decide?\" Then I'd stop. The whole answer takes about a minute and a half, and it leaves them something to pick up.",
      short: "Because of [a customer problem you solve], which I met at [a former company]. I [what you did], and [the number] went from [before] to [after]: I find what is really in the way, and stay until people use it. I tried your product this week, and [one thing] stopped me for ten minutes. My gap is [your gap], and I'd close it by [how].",
      points: ["**Why you.** One customer problem they solve, and where you met it yourself.", "**Proof.** What you did, the number before and after, and what it taught you.", "**Why here.** You tried the product: one thing better than expected, one that stopped you.", "**Gap.** Name what you lack, and how you would close it.", "**Ask and stop.** About a minute and a half, then ask how they decide on requests off the plan."],
      basis: "frame",
      own: "Write down the opinion first, because it is the hardest blank. Use the product for an hour, and note the first place where you had to stop and think. If they don't let strangers in, watch a recorded demo or read the documentation, and say that this is what you did.",
      s: "tally survey kore1 psc_inside"
    },
    {
      id: "discovery",
      group: "customer",
      imp: "more",
      title: "The discovery round",
      why: "Discovery is named in 59% of solutions engineer postings and in 19% of forward deployed ones, and 75% of managers in the survey published in 2023 rated the skill 8 or more out of 10. [[tally survey]] It shows whether you find the problem before you offer a solution: offering one too early is the most common reason for failing the round, says one open guide. [[dg_sa]]",
      terms: ["discovery-call", "open-ended-question", "identify-pain", "happy-ears", "champion", "success-criteria"],
      see: "design#t-clarify support#t-u-call",
      what: "The interviewer plays a customer. You ask questions until you know what the problem costs, who decides, and what a good result would be. Sometimes it is a round of its own. At other companies it is the first part of the demo round, and GitLab gives it 10 to 15 minutes. [[gl_panel]]",
      table: {
        head: ["You want to know", "Ask", "Listen for"],
        rows: [
          ["What happens today", "\"Walk me through the last time this went wrong.\"", "Steps, people, tools"],
          ["What it costs", "\"What does that cost you in a normal week?\"", "Hours, money, lost customers"],
          ["Who feels it", "\"Who notices first? Who gets the call?\"", "The person who will help you"],
          ["Why now", "\"What happens if nothing changes by summer?\"", "A real date, or no hurry at all"],
          ["What good is", "\"In three months, how would you know that it worked?\"", "A number"],
          ["How they decide", "\"Who has to agree before you can start?\"", "Names, steps, budget"],
          ["What could stop it", "\"What did you try before, and why did it end?\"", "The objection you will hear later"]
        ]
      },
      more: [
        "**One setup you may meet.** A staffing firm tells companies to run it for 30 minutes, plus 15 to talk about it. You get one paragraph the day before. The \"buyer\" holds back four facts. Finding two is normal, and three is good. [[kore1]]",
        "**Why this tag.** About 42% of managers in the survey published in 2023 used a separate discovery exercise, and 75% rated the skill 8 or more out of 10. [[survey]] Discovery is named in 59% of solutions engineer postings and in 19% of forward deployed ones. [[tally]] Practice it for both. Cognition and Zymbly play a customer with forward deployed candidates, too. [[ac_cog zymbly]]",
        "**Partner architect loops are different.** None of the partner sources in our counts has a discovery call or a demo with a buyer. [[tally_se]] The partner reports in our question bank, from Pennylane, Lakeside and older AWS pages, and Shopify's posting agree. [[qb1_partner]] For those jobs, see Partner solutions architect."
      ],
      breaks: [
        "Offering a solution before the questions are done. One open guide calls this the most common reason for failing the round. [[dg_sa]]",
        "Reading a list of questions, and not following up on the answers.",
        "Talking more than the customer. A useful target is less than a third of the time. [[dg_sa]]",
        "Never asking who decides, or by when."
      ],
      checks: [
        "Learn the seven goals in the first column. Use your own words for the questions.",
        "Practice the follow-up. After each answer, ask \"How often?\", \"How much?\" or \"Who?\"",
        "Ask your first question within a minute. [[kore1]]",
        "End with a summary: \"So it costs you this, it has to be solved by then, and these two people decide. What did I get wrong?\"",
        "Then do the role-plays under Customer situations in the guide for solutions engineers."
      ],
      next: [
        { q: "The buyer answers with one word.", a: "Go smaller. \"Tell me about yesterday morning\" works better than \"Tell me about your process\"." },
        { q: "\"Can you just show us the product?\"", a: "\"Gladly. What must I be sure to show?\" One answer is enough to start." },
        { q: "\"Do you use MEDDPICC or BANT?\"", a: "Both are checklists of what to know about a deal. Use them after the call, to see what is missing. Do not read them out during the call." },
        { q: "The buyer names a problem. How far do you dig?", a: "Three levels: what happens, what it costs, and who feels it. \"How often? What does one case cost you? Who gets the call?\" Stop when you have a number and a name." },
        { q: "And \"We don't know what it costs.\"", a: "Offer a guess for them to correct: \"Is it closer to an hour a week, or to a day?\" Then ask who would know, and offer to work it out with that person after the call." },
        { q: "And \"Why are you asking so many questions?\"", a: "\"So that I show you the two things that matter to you, and not twenty. One more question, and then I'll show you something.\" Then keep that promise." }
      ],
      q: "How do you run a first call with a new customer?",
      a: "I have one goal: to leave knowing what the problem costs them and who wants it solved. Before the call I read their website and our notes, and I write down two guesses. I open with a plan. \"I'd like to ask how you do this today. Then I'll show you one thing if it fits, and we'll agree on a next step.\" Then I ask about the last time it went wrong, because a real case gets better answers than a general question. When I hear a problem, I stay on it. How often? Who has to fix it? What does that cost? I say little, and I write down their own words. Near the end I ask how they'd know that it worked, and who has to agree. Then I say it all back in three sentences, and ask what I got wrong. We agree on one next step with a date and a name. After the call I check my list for gaps, such as budget or security. Those become my first questions next time.",
      short: "My goal is to leave knowing what the problem costs them and who wants it solved. I open with a plan, ask about the last time it went wrong, then dig: how often, who fixes it, what it costs. Near the end I ask how they'd know it worked and who must agree. I say it back, ask what I got wrong, and agree one next step with a date.",
      points: ["**One goal.** Leave knowing what the problem costs and who wants it solved.", "**Open with a plan.** How they do it today, one thing shown if it fits, then a next step.", "**A real case.** The last time it went wrong, then how often, who, and the cost.", "**Success and deciders.** How they would know it worked, and who has to agree.", "**Say it back.** Three sentences, ask what you got wrong, then one next step with a date and a name."],
      basis: "know",
      s: "dg_sa kore1 gl_disc gl_panel",
      deep: [
        "GitLab's handbook tells its people to plan each call: the result they want, the questions and their order, the likely objections, and the next step they will suggest. [[gl_disc]]",
        "An open guide lists four people the interviewer may play: a skeptical engineering leader, an executive who watches cost, a security team that blocks the project, and a customer of a competitor. Each one needs different proof. [[dg_sa]]",
        "Managers in a survey published in 2023 rated building trust at 9.4 out of 10, the top trait in the survey and higher than every task they rated, discovery itself included at 8.4. [[survey]] So do not trade the person for the checklist."
      ]
    },
    {
      id: "demo",
      group: "customer",
      imp: "more",
      title: "The mock demo",
      why: "About 81% of managers in the survey published in 2023 used a demo exercise, and about 71% call it a strong or a good sign. [[survey]] A demo or a presentation is in 15 of the 22 solutions jobs that print their steps. [[tally]] PostHog says that it does not care about the content of the demo: it wants to see how you deal with the customer. [[posthog]]",
      terms: ["mock-demo", "feature-tour", "parking-lot", "demo-environment", "before-and-after-scenario"],
      see: "design#t-defense",
      what: "You show a product to a panel that plays a customer. For solutions engineers it is one of the three steps that weigh most in a survey published in 2023, next to the hiring manager and the panel. [[survey]] Forward deployed engineers more often show their own project or take-home.",
      table: {
        head: ["Minutes", "Part", "What you do"],
        rows: [
          ["0 to 3", "Recap", "Say their problem in their words. Ask what to add"],
          ["3 to 5", "The end first", "Show the finished result before the way to it"],
          ["5 to 12", "The daily job", "What the main user does. Stop and ask"],
          ["12 to 19", "The second job", "What the manager or the skeptic needs"],
          ["19 to 25", "Questions", "Short answers. Write down the rest"],
          ["25 to 30", "Next step", "One step, one date, one name"]
        ]
      },
      more: [
        "**This plan is ours, for 30 minutes.** GitLab's panel has 10 to 15 minutes of discovery, 20 to 30 of demo and 15 to 20 of discussion. [[gl_panel]] Sourcegraph puts discovery and demo into 20 to 30 minutes, with notes from the sales team to start from. [[sourcegraph]] An article on Salesforce's blog describes the usual round as 30 to 45 minutes with slides and a demo, and the sales leader plays the customer. [[sf_what]]",
        "**Why this tag.** About 81% of managers in the survey published in 2023 used a demo exercise, and about 71% call it a strong or a good sign. [[survey]] A demo or a presentation is in 15 of the 22 solutions jobs that print their steps. Demos are named in 59% of solutions engineer postings, by 29 of 32 employers, and in 20% of forward deployed ones. [[tally]]",
        "**Two cases from our question bank.** ThoughtSpot has asked how you would change a demo for a CTO and for a product manager. That comes from a list of users' questions. [[qb1_pf_sol]] Samsara's final round for one sales engineer was a demo with the company's own devices, which the candidate installed. [[qb1_samsara]] Partner architect loops are the exception: no source that we have shows a demo to a buyer there. [[qb1_partner]] See Partner solutions architect."
      ],
      breaks: [
        "A tour of features. PostHog says it does not care about the content of the demo. It wants to see how you deal with the customer. [[posthog]]",
        "Ten minutes without a question to the room.",
        "Login pages, menus and settings at the start.",
        "Panic when something breaks. One staffing firm tells companies to break the demo on purpose, and to look for a recovery in under a minute. [[kore1]]",
        "No next step at the end."
      ],
      checks: [
        "If you may choose the product, take one that you know well. If they give you theirs, learn two jobs in it, not ten.",
        "Ask for a practice run or a short call before the day. Then use the advice, and let them see that you did.",
        "If the brief says very little, ask. It may be short on purpose. The author of a survey published in 2023 tells companies to do this, and to offer a call, to see who asks questions. [[survey]]",
        "Write down the one sentence that they should repeat to a colleague afterwards.",
        "Have a backup: screenshots in the right order, a second account, one recorded minute.",
        "Send an agenda first. One Datadog candidate invented a company and gave each of the five people in the panel a role, duties and worries. Later they heard that this had set them apart. [[oscar]]"
      ],
      next: [
        { q: "\"Can it do this?\" (It cannot.)", a: "\"Not today. What would you use it for?\" Then show the closest thing, or write it down for after." },
        { q: "\"Is this the version with the problem that our security team read about?\" (You have never heard of it.)", a: "\"I don't know that one, and I don't want to guess. I'll check today and write to you.\" Then go on with the demo. A staffing firm tells companies to ask about something that does not exist, to see who bluffs. [[kore1]]" },
        { q: "The screen freezes.", a: "Say so in one sentence, go to the backup, and keep talking about their task. Do not repair it in front of them." },
        { q: "\"Sorry, we only have ten minutes.\"", a: "Show the end result and the one job that hurts most. Offer the rest for another day." },
        { q: "The head of engineering and a product manager share the call. How do you split it?", a: "Ask each what they need to see. Show the product person the user's job and the result first. Then give the engineer how it fits their systems, its security, and the work to run it. Keep one customer story through both halves." },
        { q: "And the engineer keeps cutting in with deep technical questions.", a: "Answer briefly if it takes a minute. Otherwise park it: write it down where they can see it, and offer a technical session. Then say when you will come back to it." },
        { q: "And at the end, the product manager asks: \"Which part would we need first?\"", a: "Tie it to the user's job that hurts most, and to the first result that they could show within a month. Offer a short plan with one owner on each side, and ask who else must agree." },
        { q: "\"You will set up our devices yourself and demo them.\"", a: "Install and test them days before, on the kind of network that you will use. Record a short video of it working, and decide what you show if a device fails, such as yesterday's data. Bring spares and cables." }
      ],
      q: "You have two minutes to open a demo. What do you say?",
      a: "\"Thanks for making time. Last week you told me that your branch managers start the day without yesterday's returns, and that it costs each of them about half an hour. You also said that the bigger problem is trust. They've stopped believing the report. Did I get that right? Good. In the next twenty minutes I'll show you two things. First, what a branch manager sees at half past six. Then, how you can tell that the numbers are complete. I'll leave out setup and price for now, and we can talk about both at the end. Please stop me at any point. And for your data team, I'll show where the checks run. Let me start with the finished result.\" Then I'd show that screen, and stay quiet for a moment. I open like this for three reasons. It proves that I listened. It gives them a chance to correct me. And it tells each person in the room what's in it for them, before I show a single feature.",
      short: "I recap their problem in their own words and ask if I got it right. Then I say the two things I'll show, what I'll leave out until the end, like setup and price, and invite them to stop me. I start with the finished result. That proves I listened, lets them correct me, and tells each person what's in it for them.",
      points: ["**Recap in their words.** Their problem and its cost, then ask: did I get that right?", "**Agenda.** The two things you will show in the next twenty minutes.", "**Leave out, for now.** Setup and price wait until the end; invite them to stop you.", "**End result first.** Show the finished screen, then stay quiet for a moment.", "**Something for each person.** Tell each one in the room what is in it for them."],
      basis: "sample",
      s: "gl_panel posthog quotain",
      deep: [
        "GitLab gives about a week to prepare. [[gl_loop]] It tells people to choose two or three areas, and it grades seven things: preparation, discovery, value, customer engagement, examples that fit the customer's industry, the demo, and how you come across on video. [[gl_panel]]",
        "Sourcegraph lists what it measures: a convincing demo, use of the notes, value and not only features, questions that bring the people in, and code that shows you understand developers. [[sourcegraph]]",
        "At PostHog, for a technical account manager job, the team lead first asks you questions for 25 to 30 minutes. Then you demo your current product for 15 to 20. [[posthog]]",
        "One practice site splits 30 minutes like this: recap 3, agenda 1, first workflow 8, second workflow 8, questions 7, next step 3. [[quotain]]",
        "One scorecard has six categories, each scored 1 to 3. A 1 in discovery or in the demo means no, whatever the total is. [[scorecard]]",
        "Algolia publishes its next steps. First you explain what you built and why. Then comes a call of 45 minutes with people who play a technology leader and a product leader, with more discovery, a demo and questions. [[algolia]]"
      ]
    },
    {
      id: "present",
      group: "customer",
      imp: "more",
      title: "Presenting your own work",
      why: "14 of the 76 reports have a prepared talk, a demo or a defense of own work, and eight of them are for forward deployed jobs. [[tally]] The short version tests whether you lead with the business problem: a former AWS solutions architect calls too much architecture the usual mistake in the AWS presentation, where the business problem should lead. [[raj]]",
      terms: ["payback-period", "trade-off", "parking-lot"],
      see: "design#t-defense bi#t-dashboard",
      what: "You get 20 to 45 minutes to present a project or your take-home, and then questions. In forward deployed loops this is more common than a product demo.",
      table: {
        head: ["Minutes", "Part", "The point"],
        rows: [
          ["2", "The result", "What changed, in one number"],
          ["3", "The customer", "Who had the problem, and what it cost them"],
          ["3", "The options", "What you looked at, and why you chose this one"],
          ["4", "How it works", "One picture, and one part in depth"],
          ["3", "What went wrong", "What it cost, and what you changed"],
          ["3", "What is next", "What you would do with two more weeks"]
        ]
      },
      more: [
        "**Why this tag.** 14 of the 76 reports have a prepared talk, a demo or a defense of own work. Eight of them are for forward deployed jobs. [[tally]] At Cognition the session on a past project takes about 45 minutes. Speak so that an outsider understands, but expect engineers and leaders in the room, and some who play a difficult customer. Say why the project mattered in the first five minutes. [[ac_cog]]",
        "**The questions afterwards can count more than the talk.** One manager who hires solutions engineers says that you can see in 10 to 15 minutes if somebody presents well. So now they keep plenty of time to ask how the person prepares and solves problems. [[pslc]]",
        "**Some panels want more architecture, not less.** One Google Cloud customer engineer passed the round on knowledge for the role, then heard that the presentation needed more architectural depth. That rests on one Reddit post from May 2026, relayed by a prep site. [[qb1_gce_arch]] So the right level depends on the room, as the AWS advice under How people fail it shows from the other side. Bring one diagram with the choices and their costs, even to a business talk, and open it when engineers ask.",
        "**Talks for leaders who are not technical.** Google has asked customer engineers how they would prepare a talk about the cloud for such leaders. That comes from a search summary of a review from May 2025. [[qb1_gce_gd]]"
      ],
      breaks: [
        "The result comes at minute 15.",
        "Slides full of text, read out loud.",
        "The wrong level for the room. One candidate for a deployment job at OpenAI was told that the talk was for teammates. In the room they were asked to present to executives. [[c_oaids]]",
        "Too much architecture. A former AWS solutions architect calls this the usual mistake in the AWS presentation, where the business problem should lead. [[raj]]",
        "Running over, so that no time is left for questions."
      ],
      checks: [
        "Ask who will be in the room, and what their jobs are.",
        "Prepare two openings: one for engineers, one for executives.",
        "Plan 18 minutes of talk for a slot of 20. Keep a few extra slides for questions. [[dg_sa]]",
        "Write down the five questions that you hope nobody asks. Answer them out loud.",
        "Leave out names and numbers that belong to an employer, and say that you did."
      ],
      next: [
        { q: "\"Say that again, for our finance lead.\"", a: "The cost before, the cost after, and what it took to get there. No system names." },
        { q: "\"Why not buy something?\"", a: "Say what you looked at, and what it could not do or what it would have cost." },
        { q: "\"How much of this was you?\"", a: "Name your parts. Then name the parts that were not yours. The second half makes the first half believable." },
        { q: "\"We expected more architecture.\"", a: "Open your one diagram. Walk one request through it, name two choices and what each cost, and say what breaks first at ten times the load." },
        { q: "And \"Why not the other design?\"", a: "Name the option that you turned down, the reason, and when you would choose it after all, such as at another size, budget or deadline." },
        { q: "And \"What would you change if you built it again?\"", a: "One change with its reason, such as a queue, a waiting line for work, between two parts that failed together, and what it would have cost at the time. Then say why you did not do it then." },
        { q: "\"Prepare a talk about the cloud for leaders who are not technical.\"", a: "Start from their goal, such as opening in a new country faster. Explain the cloud as renting computers by the hour instead of buying them. Then give one cost, one risk and one example from their industry, with no service names." }
      ],
      q: "Give me the two-minute version, as if I ran the business.",
      a: "\"Your support team was losing about a day a week to one task: finding the right answer in old documents. We cut that by two thirds. An agent now types a question and sees the answer, the page it came from, and the date. We started with one team of six for two weeks, because I wanted to know if people would trust it before we paid for more. They did, but only after we showed the date. That was the one change that mattered. Two things to know before you decide on the rest. First, it's only as good as the documents, so somebody on your side has to own them. That's about two hours a week. Second, it doesn't answer customers directly, and I'd keep it that way for now. If you want to go on, the next step is the second team, and we'd know within a month if it holds there.\" Then I'd stop and ask what they'd want to see before saying yes.",
      short: "Your support team lost about a day a week finding answers in old documents, and we cut that by two thirds. We tested it with one team of six for two weeks, and they trusted it once we showed the date. Two things to know: someone on your side must own the documents, and it doesn't answer customers directly. Next is the second team, and we'd know within a month.",
      points: ["**Cost, then change.** About a day a week lost, cut by two thirds.", "**How you tested it.** One team of six for two weeks, before paying for more.", "**Two things to know.** Someone owns the documents; it doesn't answer customers directly.", "**Next step.** The second team, with an answer within a month.", "**Then stop.** Ask what they would want to see before saying yes, with no tool names."],
      basis: "sample",
      own: "Say your own project in this order: what it cost, what changed, how you tested it, two things to know, the next step. No tool names at all.",
      s: "dg_sa ac_cog raj"
    },
    {
      id: "objections",
      group: "customer",
      imp: "more",
      title: "Objections and competitors",
      why: "Managers in a survey published in 2023 rated handling objections 8.6 out of 10, close to demos at 9.1, and Salesforce's recruiters for sales jobs want to see how you handle them. [[survey sf_tips]] Competitors come up in 24% of solutions engineer postings and in 2% of forward deployed ones, so this matters more for solutions engineers. [[tally]]",
      terms: ["objection-handling", "fud", "proof-point", "trap-setting-question"],
      see: "design#t-pushback incident#t-adv-hard support#t-u-idea",
      what: "An objection is a reason not to go on, such as the price, security, a competitor, or \"we tried that before\". It usually comes in the middle of a demo or a role-play, and often it is not the real reason.",
      table: {
        head: ["They say", "It may mean", "Ask first"],
        rows: [
          ["\"It's too expensive.\"", "No budget, or no value seen yet", "\"Compared with what?\""],
          ["\"We already use another tool.\"", "Change is work, and somebody chose it", "\"What would have to be better for you to look at something new?\""],
          ["\"Security will never allow it.\"", "A real rule, or a bad memory", "\"What did they turn down last time, and why?\""],
          ["\"We can build this ourselves.\"", "Strong engineers, or pride", "\"What would that team not build this year?\""],
          ["\"Not now.\"", "Another project comes first", "\"What would have to change for this to matter?\""]
        ]
      },
      more: ["**Why this tag.** Managers in a survey published in 2023 rated handling objections 8.6 out of 10, close to demos at 9.1. [[survey]] Salesforce's recruiters for sales jobs want to see how you handle them, and how you close a meeting. [[sf_tips]] Competitors, or phrases such as \"competitive scenarios\", come up in 24% of solutions engineer postings, more than half of them from Databricks, and in 2% of forward deployed ones. [[tally]] So this matters more for solutions engineers."],
      breaks: [
        "Answering at once. The first sentence is often not the real worry.",
        "Speaking badly about the competitor. Somebody in the room may have chosen it.",
        "Offering a discount. The price is not yours to change.",
        "Moving on without asking if the answer was enough."
      ],
      checks: [
        "Learn four steps: show that you heard it, ask one question, answer with proof, check. [[dg_sa]] GitLab's own handbook ends the same way, with asking if the worry is gone and if there are others. [[gl_obj]]",
        "Write down the five objections this product will get. Its price page, its user forum and two competitors' sites will tell you.",
        "For each one, find one proof: a document, a customer story, or a test that they can run themselves.",
        "Practice with a friend who does not give up after your first answer."
      ],
      next: [
        { q: "The time is nearly up. How do you close the meeting?", a: "Say in one sentence what you heard. Name one next step, with a date and a person. Then ask, \"Is there anything that could stop this?\"" },
        { q: "\"Which competitor worries you?\"", a: "Name one. Say what it does well, and for whom you would choose it." },
        { q: "\"Is your product better than theirs?\"", a: "\"For this job yes, because of this. For that other job, I'd pick theirs.\" An honest limit makes the rest believable." },
        { q: "In a demo: \"My system already integrates with Salesforce. Why is yours better?\"", a: "\"Integrates\" can mean a button that opens a record, or a full sync in both directions. Ask what theirs does. Does the right record open when a call comes in? Are calls and notes logged without typing? Are calls routed by what Salesforce knows? Then show live the one gap that costs them most. If theirs does it all, say so, and move to where you differ. A Talkdesk panel asked this in 2026. [[qb2_bank]]" },
        { q: "And for a database: \"Why yours, and not Hadoop?\"", a: "Ask what they want to do first. Hadoop's file system is built for batch work on very large files: it moves a lot of data at once, rather than answering fast. [[qb1_hdfs]] An app database answers many small reads and writes quickly. Say which job yours does best, and where Hadoop still fits. One MongoDB report has this question. [[qb1_mongo]]" },
        { q: "They repeat the same objection.", a: "\"It sounds as if I haven't answered it. What am I missing?\"" },
        { q: "And then: \"Let me think about it.\"", a: "Ask what they will think about, and what would make it a yes. Then offer one small next step with a date, such as a call with a customer who had the same worry." },
        { q: "And \"Tell me about an objection that you could not answer.\"", a: "A real one: what they said, what you asked, the proof that you tried, and how it ended, even if it ended in a no. Then what you would do earlier next time. The practice prompts have one on this." }
      ],
      q: "The customer says: \"Your competitor does the same for half the price.\"",
      a: "\"That's a big gap, so let's look at it properly. What's in their offer?\" I want to know if it covers the same people, the same data and the same support. Then I ask what they liked about it. If price is the only difference left, that's good news for me. If they liked something else, then that is the real talk. Next I go back to their own numbers. \"You told me that each late order costs you about 40 dollars, and that you have 200 a month. Which product cuts that more? We can test it in two weeks, side by side.\" I don't say anything bad about the other product. If it's good enough for this job, I say so. They'd find out anyway. And I don't offer a discount. \"The price is my colleague's side. I'll make sure they know what you're comparing it with, and they'll call you tomorrow.\" Then I check. \"If the test shows what we expect, is the price still a problem?\"",
      short: "I take it seriously and ask what's in their offer: the same people, data and support? Then I go back to their own numbers, such as 200 late orders a month at about 40 dollars each, and offer a two-week test side by side. I say nothing bad about the other product, and I don't offer a discount. Then I check: if the test works, is price still a problem?",
      points: ["**Ask first.** What is in their offer: the same people, data and support?", "**Find what they liked.** If only price is left, that is good news.", "**Their own numbers.** Which product cuts their cost more, tested side by side in two weeks?", "**No attacks, no discount.** Say so if theirs is good enough; price goes to your colleague.", "**Check.** If the test shows what you expect, is price still a problem?"],
      basis: "sample",
      s: "dg_sa gl_obj survey"
    },
    {
      id: "pilot",
      group: "customer",
      imp: "less",
      title: "Planning a proof of concept",
      terms: ["proof-of-concept", "proof-of-value", "success-criteria", "time-box", "evaluation-plan", "scope-creep"],
      see: "design#t-golive",
      what: "A proof of concept (POC) is a short test, best done with the customer's own data. Many people also say proof of value or pilot, but ask what the company means. At GitLab, a pilot is a test with a small group of real users. [[gl_pov]] The test exists to settle one decision. Interviewers ask how you would plan one, and about one that you ran.",
      why: "2 of the 20 solutions engineer loops that print their steps ask about a proof of concept or a technical win of yours. Backblaze wants one whose result the customer did not hope for, and Deepgram a past win with its success criteria and trade-offs. [[tally_se backblaze deepgram]] Our count of 10 named forward deployed employers and 24 implementation employers found no such question. [[tally_fde]] The work itself is common: proofs of concept are named in 60% of solutions engineer postings and in 19% of forward deployed ones. [[tally]] Treat it as More important for Backblaze, and for deployment jobs that ask you to defend a pilot's result, as Cursor does for its deployment managers. [[ac_cursor]]",
      table: {
        head: ["On one page", "Example with a made-up clinic group"],
        rows: [
          ["The decision", "Use it in all 12 clinics, yes or no"],
          ["Tests for success", "9 of 10 reminder calls need no person. No wrong appointment in 500 calls"],
          ["Their person", "One clinic manager, two hours a week"],
          ["What is in", "One clinic, 500 past calls. No live patients"],
          ["The end", "Three weeks. The last day is fixed before the first"],
          ["After it", "If all tests pass, contract talks start within a week"]
        ]
      },
      breaks: [
        "Starting before anyone has written down what success is.",
        "Saying yes to 90 days with everything open.",
        "Testing clean sample data. The real data then fails later, in front of more people.",
        "Nobody on the customer's side has time for it.",
        "Adding wishes in the middle and keeping the same end date."
      ],
      checks: [
        "Learn the six lines of the table. Fill them in for one product that you know.",
        "Practice this question: \"If these three tests pass by the 14th, are you ready to go ahead? If not, what else would you need to see?\"",
        "Have one real test ready to talk about: what you measured, what surprised you, and how you told them."
      ],
      next: [
        { q: "\"What if it fails?\"", a: "Say so plainly, and why. A clear no after three weeks saves both sides money. GitLab's playbook names three outcomes: a technical win, a technical loss, or inconclusive. Its sales record keeps only successful or unsuccessful. [[gl_pov]]" },
        { q: "\"We need one more month.\"", a: "Ask which question the month would answer. A new question gets a new test and a new date. No question means that it is time to decide." },
        { q: "\"Do we need a test at all?\"", a: "Not always. A talk with another customer, a workshop or a test account can settle it faster." }
      ],
      q: "The customer asks for a free trial of 90 days, with everything switched on. What do you say?",
      a: "\"I'm glad you want to try it with your own work. Let me ask one thing first. What do you need to know at the end of it?\" Usually there are two or three real questions, and none of them takes 90 days. So I offer something shorter with a clear end. \"Let's take three weeks and the one team that has the problem today. We'll write down three tests now. For example, the report is ready by 6:30 on nine days out of ten. If they pass, we go ahead. If they don't, you've lost three weeks and not three months.\" Then I ask for what I need from them: one person with two hours a week, a sample of real data, and the name of whoever decides. If they still want 90 days, I ask what happens in the last 60. Sometimes there's a good reason, such as the end of a quarter. Then we test exactly that. A long, open trial sounds generous. But nobody looks at it after the second week.",
      short: "First I ask what they need to know at the end of it. Usually that's two or three questions, and none takes 90 days. So I offer three weeks with the one team that has the problem, and three tests we write down now. I also ask for one person for two hours a week, real data, and the name of whoever decides.",
      points: ["**Ask the question.** What do they need to know at the end of it?", "**Shorter, with an end.** Three weeks, and the one team with the problem today.", "**Written tests.** Three tests agreed now; if they pass, we go ahead.", "**What you need.** One person two hours a week, real data, and the decider's name.", "**Still 90 days?** Ask what happens in the last 60, and test exactly that."],
      basis: "sample",
      s: "kore1 gl_pov redshift",
      deep: [
        "One staffing firm looks for this reply: two to four weeks, three or four written criteria, one named person who judges it, and a decision date. [[kore1]]",
        "Sourcegraph gives real numbers to people who apply to lead its team. The goal for a trial was 30 days, and it took 49. The goal was a technical yes in 80% of the trials, and the result was 77%. The numbers are from January 2023. [[sourcegraph_nums]]",
        "GitLab uses one to three measurable goals in 30 days, with a check every week. It wants a reason, named people, a scope, an owner, a decision date and a recorded result. [[gl_pov]]",
        "AWS's playbook for one of its databases starts the same way, with setting goals for the test. [[redshift]]"
      ]
    },
    {
      id: "value",
      group: "customer",
      imp: "less",
      title: "The business case: does it pay for itself?",
      why: "About 52% of managers in the survey published in 2023 used a business case exercise. [[survey]] Few postings say \"business case\", but 42% of solutions engineer postings talk about business value, return on investment or total cost, and 15% of forward deployed ones. [[tally]] The same skill helps when somebody says \"too expensive\".",
      terms: ["payback-period", "starting-value", "positive-business-outcome"],
      see: "design#t-numbers bi#t-saas incident#t-adv-leaders",
      what: "Some companies give you facts about a customer and ask if the purchase pays. You turn the problem into money, with the customer's own numbers. The same skill helps when somebody says \"too expensive\".",
      table: {
        head: ["Step", "What you ask or say", "Example: a maker of kitchen counters"],
        rows: [
          ["How much work?", "\"How many, and how long does each one take?\"", "1,200 delivery notes a month at 6 minutes: 120 hours"],
          ["What does it cost?", "\"What does an hour cost you?\"", "$30 an hour, so $3,600 a month"],
          ["What changes?", "\"In the test, 70% needed no person.\"", "84 hours less, or $2,520 a month"],
          ["What do they pay?", "The monthly price, plus the setup", "$900 a month, and $6,000 once"],
          ["When is it paid back?", "Setup, divided by what is left each month", "$6,000 / $1,620, so in about four months"],
          ["If it goes half as well?", "The same again with 35%", "$360 left each month, so about 17 months"]
        ]
      },
      more: [
        "**The last row matters most.** It shows which number the decision depends on. Here it is the share that needs no person. So that is what a pilot has to measure.",
        "**Saved hours are not always money.** They count when people do other useful work with them, or when overtime and temporary staff go away. Say which of the two you mean.",
        "**Why this tag.** In the survey published in 2023, about 52% of managers used a business case exercise, and 42% a separate discovery exercise. [[survey]] Postings rarely say \"business case\", only 3% of them for solutions engineers. But 42% talk about business value, return on investment, total cost or the like. For forward deployed jobs it is 15%. [[tally]] Mistral has a talk of 45 minutes on business sense in its solution architect postings. [[tally]]"
      ],
      breaks: [
        "A number that you made up. If you have to guess, say so: \"I'll assume $30. Please correct me.\"",
        "Only the good case. Somebody from finance will look for the bad one.",
        "Forgetting what the customer has to put in: the setup, the training, and somebody's time.",
        "\"$2,518.60 a month.\" Rough inputs give a rough result, so round it."
      ],
      checks: [
        "Do the example above on paper without looking. It should take two minutes.",
        "Do the same for one project of your own: hours, money, and what it cost to build.",
        "Say each result twice, once for the team (hours) and once for finance (money and months)."
      ],
      next: [
        { q: "\"Our finance lead doesn't believe in saved hours.\"", a: "\"Then let's leave them out. What shows up on a bill today? Overtime, temporary staff, late fees?\" A small number that they believe is worth more than a large one." },
        { q: "\"We can't give you those numbers.\"", a: "Offer a guess that they can correct. \"Would you say it's closer to five minutes each, or to fifteen?\" Most people like to correct a guess." }
      ],
      q: "\"Nice demo. But why should we pay $900 a month for this?\"",
      a: "\"Fair question. Let me do it with your numbers, and stop me if one is wrong. You get about 1,200 delivery notes a month, and each one takes six minutes. That's 120 hours, or about 3,600 dollars. In the test with your own notes, 70% went through without a person. So we'd take over about 84 hours, which is 2,500 dollars. You'd pay us 900. That leaves about 1,600 a month, and the setup is paid back in four months. Now the honest part. It depends on the 70%. If it were half of that, you'd wait almost a year and a half, and I wouldn't buy it for the hours alone. So let's measure exactly this in a two-week pilot, with your normal mix of notes. And one question from me. What would your team do with 84 free hours? If the answer is that customers get called back the same day, then that's the better reason, and your sales lead should hear it.\"",
      short: "I do it with their own numbers. 1,200 delivery notes a month at six minutes each is 120 hours, about 3,600 dollars. Their test showed 70% need no person, which saves about 2,500 against our 900, so the setup pays back in four months. It depends on that 70%: at half, payback takes almost a year and a half, so a two-week pilot measures it.",
      points: ["**Their numbers.** 1,200 notes at six minutes: 120 hours, about 3,600 dollars a month.", "**What changes.** 70% need no person: about 84 hours, or 2,500 dollars.", "**Payback.** About 1,600 a month left after the 900, so setup pays back in four months.", "**The honest part.** At half the 70%, it takes almost a year and a half.", "**Measure it.** A two-week pilot with their normal mix, and ask what the freed hours buy."],
      basis: "sample",
      s: "survey tally"
    },
    {
      id: "sales",
      group: "customer",
      imp: "more",
      title: "Working with the account executive",
      why: "Managers in a survey published in 2023 rated working in account teams 9.2 out of 10, above every other part of the job. [[survey]] Salespeople may interview you, and their yes helps a lot, so interviewers want to hear that you respect the other half of the job. [[psc_inside]]",
      terms: ["account-executive", "sales-stage", "economic-buyer", "technical-win", "sales-quota"],
      what: "The account executive (AE) is the salesperson. They own the deal and the price, and you own the technical side. Interviewers want to hear that you respect the other half of the job.",
      table: {
        head: ["Step", "Account executive", "You"],
        rows: [
          ["First call", "Opens it, asks about budget and dates", "Ask about systems, data and daily work"],
          ["Demo", "Brings the right people", "Show the product, answer technical questions"],
          ["Objections", "Price, contract, timing", "Features, security, integration"],
          ["Pilot", "Agrees what happens after it", "Plan it, run it, report the result"],
          ["Close", "Negotiates and signs", "Hand over what was promised"]
        ]
      },
      more: ["**Why this tag.** Managers in a survey published in 2023 rated working in account teams 9.2 out of 10, about the same as demos at 9.1 and above every other part of the job. [[survey]] Account executives are named in 31% of solutions engineer postings and in 3% of forward deployed ones, so there this topic matters less. [[tally]]",
        "**How much it matters in the job.** A working sales engineer wrote in 2026 that everything depends on how well you get along with your account executive. With a good one it is the best job, and without that it is hard, tiring work. [[hn_se]]",
        "**When you are the seller.** Some jobs hold both halves, such as a technical account executive. PostHog's technical interview for that job asks about talks with engineers, prospecting and closing, and long customer relationships. [[posthog]] Prospecting means finding the companies and the people to contact. Closing means getting to a signed yes."],
      breaks: [
        "Jokes about salespeople. Your interviewer may be one.",
        "Taking over the call, or not saying a word in it.",
        "Correcting the account executive in front of the customer when it could wait an hour.",
        "Promising dates or prices."
      ],
      checks: [
        "Prepare one clear story about work with a salesperson. Salespeople may interview you, and their yes helps a lot. [[psc_inside]] A survey published in 2023 says that this skill is often tested with only a few general questions. [[survey]] So a good example can set you apart. If you never worked with sales, take a colleague whose goal was different from yours.",
        "Learn the words pipeline, quota, stage and champion. The Terms part of this site explains them.",
        "Prepare what you would say when a colleague has promised too much. That is the question below."
      ],
      next: [
        { q: "\"How many account executives would you support?\"", a: "Ask them. In January 2023, Sourcegraph's public handbook said three for each customer engineer, its name for the job. [[sourcegraph_nums]] The head of a software company wrote four in 2023, without a source. [[psc_metric]]" },
        { q: "\"The demo is tomorrow, and you know nothing about the customer.\"", a: "Ask for ten minutes with the account executive or the customer today. Three questions are enough to choose what to show." },
        { q: "For a technical account executive job: \"How would you find new customers for us?\"", a: "Start from signals: free accounts that grow fast, a team that hits a limit, or a company that uses a tool next to ours. Pick ten, find the person who has the problem, and write a short note about their own use, not a pitch." },
        { q: "And \"The first call went well. How do you get to a yes?\"", a: "Agree with them on what a yes needs: the problem in their words, a test with success criteria, the person who signs, and a date. Then ask for the decision plainly: \"If the test passes by the 14th, will you sign?\"" },
        { q: "And \"They said yes, and then nothing happened for three weeks.\"", a: "Ask your champion, the person inside who wants it, what changed and who else must agree now. Offer one small step that keeps it moving, such as a call with their security team, and set a date to decide whether to go on." }
      ],
      see: "se#t-tam se#t-objections",
      q: "On a call, the account executive tells the customer that the product can do something it cannot do. What do you do?",
      a: "If nobody is about to decide on it, I don't correct them in front of the customer. I say, \"Let me add some detail there. I want to check how it works for your case, and I'll write to you today.\" That is true, and it keeps the door open. Right after the call I talk to the account executive alone. I say what the product does today and what it doesn't. I assume it was a mistake, because it nearly always is. Then we agree on who tells the customer, and it happens the same day, in writing. \"We said this. Today it does that. Here is how other customers handle it.\" If the customer is about to sign because of that feature, I say it on the call, politely. I'd rather lose the deal than have them find out in the first week. Later I'd offer the account executive a ten-minute check before big calls. That's cheaper for both of us.",
      short: "If nobody is about to decide on it, I don't correct them in front of the customer. I say I'll check how it works for their case and write today. Right after the call, I tell the account executive alone what it does, and we agree who tells the customer, in writing, that day. If the customer is about to sign because of it, I say it on the call, politely.",
      points: ["**Not live.** Unless a decision rests on it, don't correct the account executive on the call.", "**A true holding line.** Say you will check how it works for their case and write today.", "**Talk alone after.** Assume a mistake; agree who tells the customer, the same day, in writing.", "**About to sign?** Then say it on the call, politely; losing the deal beats a surprise.", "**Prevent it.** Offer the account executive a ten-minute check before big calls."],
      basis: "sample",
      s: "survey psc_metric"
    },
    {
      id: "teach",
      group: "customer",
      imp: "more",
      title: "Teach me something in three minutes",
      terms: ["workshop"],
      see: "support#t-r-learn design#t-agents design#t-llmwork",
      what: "You explain one technical idea to someone who does not know it. It is short, but it shows the daily work: finding the right level, and noticing when the other person is lost.",
      why: "Asked in 15 of 417 rows of the 2026-12-23 question bank (research note 45): 10 ask you to explain a technical idea simply, and 5 ask for a teaching or training session. [[qb1_tally]] Some name the idea: the difference between AI and machine learning at Elastic, what generative AI is at Snowflake, and AI agents for two audiences at MongoDB. Each comes from a search summary of one review. [[qb1_elastic qb1_snow_gen qb1_mongo]] And 6 of the 10 solutions and presales postings that we read in depth name AI, most of them for someone who can explain the ideas. [[qb1_jd]] As a round of its own it is still rare: none of the 20 solutions engineer loops that print their steps has one. [[tally_se]] One hiring guide has it as a standard question and calls it a small version of the whole job. [[quota]] GitLab says it may ask you to explain technical ideas at different levels. [[gl_peer]] Sauna has it in the first call for forward deployed engineers. [[sauna]] For enablement jobs, a teaching session is in 4 of 12 sources. [[tally_fde]] See Product enablement engineer.",
      table: {
        head: ["Listener", "What a database index is"],
        rows: [
          ["A relative", "The list at the back of a cookbook. You find \"onions\" and a page number, and you do not read the whole book"],
          ["A manager", "It makes common searches fast. It costs storage, and saving gets a little slower. So we add it only where people search a lot"],
          ["An engineer", "A sorted copy of one or more columns that points to the rows. Reads that start with the first column get fast. Every new row has to go into it too, and so does every change to an indexed column"]
        ]
      },
      breaks: [
        "Starting with a definition.",
        "Three new words in one sentence.",
        "Never asking what the listener knows already.",
        "A picture that is nice but wrong, with no word about where it stops being true."
      ],
      checks: [
        "Prepare three ideas at the three levels in the table. An API, an index and an AI agent are good choices.",
        "Start with something the listener did today.",
        "End with a question that shows if it worked, such as \"So when would you not want one?\""
      ],
      next: [
        { q: "\"I still don't get it.\"", a: "Change the example. Do not repeat the same words more slowly." },
        { q: "\"Now explain it to an engineer.\"", a: "Add the limit and the cost, and drop the picture." },
        { q: "In a coding round: \"Explain your approach to someone who does not code.\"", a: "Start with what the code does for a person, then the steps in plain words, like a recipe. Name one choice and its price in everyday terms, such as \"faster, but it keeps more in memory\". Check with a question." },
        { q: "\"AI and machine learning: are they the same thing?\"", a: "No. AI is the broad goal: software that does tasks we link with thinking. Machine learning is the main way to get there today: instead of writing the rules, you let a program learn them from examples. Deep learning is machine learning with large neural networks, many layers of simple math units that learn together." },
        { q: "And \"So what is generative AI?\"", a: "Machine learning that makes new content, such as text, images or code, instead of picking a label. A spam filter answers yes or no. A language model writes the next word, again and again, from patterns in a huge amount of text." },
        { q: "And \"Explain an AI agent to our office manager.\"", a: "An assistant that does not only answer, but takes steps. It reads the request, picks a tool such as the calendar, checks the result, and goes on until the task is done. Like a new hire with a checklist, it needs limits on what it may touch." },
        { q: "And \"Now to an engineer.\"", a: "A loop around a language model. The model gets the goal and a list of tools, and returns a tool call. Our code runs it and sends back the result, until the model says it is done. Add limits in code, logs and tests. What happens inside the model is in How a language model works." },
        { q: "\"Teach us something for ten or fifteen minutes. You choose the topic.\"", a: "Choose a small topic that you know well, with one skill that people can try. Say why it matters, show it once, let them try it, and check with a question. Product enablement engineer has the full plan. One Simpro report asked for about 10 minutes, and one training job for 15. [[qb1_simpro qb1_training]]" },
        { q: "\"Our product is complex. Explain its hardest part to a new customer who is lost.\"", a: "First ask what they are trying to do this week. Explain only the part that blocks it, with an example from their own work, and check with a question. One Ashby posting, now closed, listed a 30-minute talk named Product Complexity with its vice president of customer success, without saying what is in it. [[ashby_spec]]" }
      ],
      q: "Explain what an API is to someone who works in accounting.",
      a: "\"When you need a number from the payroll team, you don't walk into their office and open their files. You fill in a request form. The form says what you may ask for, what you have to put in, and what you'll get back. An API is that form, but between two programs. Our app fills in the form, 'Give me the invoices for March', and the other program sends back the list. That has two good sides. The other team can rearrange its files whenever it likes, as long as the form stays the same. And it can say no, if you're not allowed to see something. Where it's different from paper: a program can fill in the form a thousand times a minute. So there's usually a limit on how often you may ask. Does that fit with something you use today? For example, how do your bank payments get into your system?\"",
      short: "When you need a number from payroll, you don't open their files; you fill in a request form that says what you may ask for and what you'll get back. An API is that form, between two programs. The other team can rearrange its files as long as the form stays the same, and it can say no. Does that fit something you use, like bank payments?",
      points: ["**Start from their day.** A request form to the payroll team, not a definition.", "**The picture.** An API is that form, but between two programs.", "**Why it helps.** The other side can change its files, and can say no.", "**Where it differs.** A program asks a thousand times a minute, so there is a limit.", "**Check.** End with a question tied to their work, such as bank payments."],
      basis: "sample",
      s: "quota gl_peer"
    },
    {
      id: "upset",
      group: "customer",
      imp: "less",
      title: "The upset customer",
      terms: ["account-escalation", "service-level-agreement", "root-cause"],
      see: "support#t-u-angry incident#t-inc-update incident#t-adv-hard",
      what: "Someone plays a customer whose system is down, or who was promised something that did not come. We found it in a guide, an exercise and a posting: at Stripe and Ethyca for forward deployed jobs, and at Sira for customer success. [[ac_stripe ethyca sira]] An Ashby posting for a manager of implementations has one too, as a 45-minute mock customer escalation call. [[qb1_ashby_esc]]",
      why: "Asked in 7 of 417 rows of the 2026-12-23 question bank (research note 45): a difficult, stubborn or unhappy customer, or an escalation. Examples are Adyen for implementation engineers, Google for customer engineers and Stripe for forward deployed engineers. [[qb1_tally qb1_adyen qb1_gce_gd qb1_stripe_cl]] Most are behavioral questions, and Behavioral questions has the frame for them. One open implementation posting acts it out: Ashby's 45-minute escalation call. [[qb1_ashby_esc]] So this is tested, and it is not Can skip. It stays below More important for solutions engineers, because none of the 20 solutions engineer loops that print their steps has an upset customer. No implementation or integration report in our second count has a played angry customer either. [[tally_se tally_fde]] It comes from forward deployed and customer success sources. Acting with a customer is in at least 4 of the 76 reports, and in 9 of the 54 jobs that print their steps. [[tally]] Stripe mixes a customer support simulation into a design round, says a prep guide. [[ac_stripe]] Ethyca's published exercise asks for the reply to the customer as well as the technical finding. [[ethyca]] Treat it as More important for customer success jobs, and for the role plays that 3 of 24 implementation employers run. [[tally_fde]]",
      ex: {
        label: "An update in five lines, for a made-up fault",
        code: "What you see: orders placed since 9:10 are missing from your dashboard.\nWhat we know: the orders are safe. The copy to the dashboard has stopped.\nWhat we are doing: two people are on it. They are testing a restart now.\nWhat you can do: use the order list in the shop system until then.\nNext update: 10:30, even if nothing has changed."
      },
      breaks: [
        "Explaining the cause before you show that you understand the damage.",
        "Saying when it will be fixed, without knowing.",
        "Blaming another team or a supplier.",
        "Going quiet until it is solved."
      ],
      checks: [
        "Learn the order: what they feel, what you know, what you are doing, when they hear from you again.",
        "Practice with a friend who raises their voice. The first ten seconds are the hard part.",
        "Write one update like the example, and cut every word that the customer does not need."
      ],
      next: [
        { q: "\"When will it be fixed?\"", a: "\"I don't know yet, and I won't guess. I'll know more after this test, and I'll call you at 10:30.\"" },
        { q: "\"I want to speak to your boss.\"", a: "\"Of course. I'll set it up now. Is there something I can do for you in the meantime?\" Then really set it up." },
        { q: "In a behavioral round: \"How do you stay calm when a customer escalates?\"", a: "Say what you do in the first minute: let them finish, write down their words, and say back the damage. Then one real case, and what you did on time afterwards. A list of questions that users report has this one from PwC. [[qb1_pf_sol2]]" }
      ],
      q: "The customer is angry: \"This is the third time this month. Why should we stay with you?\"",
      a: "\"You're right to ask that. Three times in a month is not what you pay for. Before I say anything about the cause, tell me what it did to you today.\" Then I listen, and I write it down. I don't defend us. When they're done, I say it back: \"So your drivers left without routes, twice, and you had to call each of them.\" Then I give only what I know. \"The first two had the same cause, and we fixed that on the ninth. Today is something else. I don't know what yet, and I won't guess. By four o'clock I'll send you what happened, and by Friday, what we change so that it can't happen the same way again.\" I also ask what would help until then. As for why they should stay, I wouldn't argue. \"I'd like to earn that with the next four weeks. Let's agree now on what you'd need to see.\" Then I'd do every small thing on time, because that's the only answer that counts.",
      short: "I agree it's fair to ask, and before any cause I ask what it did to them today. I listen, write it down, and say it back without defending us. Then I give only what I know, without guessing, and promise what happened by four o'clock and what we change by Friday. I don't argue about staying; I offer to earn it over the next four weeks.",
      points: ["**Agree first.** Three times in a month is not what they pay for.", "**Damage before cause.** Ask what it did to them today, listen, and say it back.", "**Only what you know.** No guessing; give times for the next updates.", "**Earn it.** Don't argue about staying; agree what they need to see in four weeks.", "**Small things on time.** Every promised update, on time, is the real answer."],
      basis: "sample",
      s: "ethyca ac_stripe"
    },
    {
      id: "rfp",
      group: "customer",
      imp: "less",
      title: "Security questionnaires and requests for proposal",
      terms: ["request-for-proposal", "security-questionnaire", "soc-2-report", "data-residency"],
      see: "design#t-security",
      what: "A request for proposal (RFP) is a long list of questions that a buyer sends to several sellers. A security questionnaire is the same idea for security. Both are part of the work at larger companies, and seldom a round of their own.",
      why: "Named in 3 of the 10 solutions and presales postings that we read in depth: Appspace, SAI360 and NICE ask you to answer requests for proposal or for information. [[qb1_jd]] No source says that interviews leave it out, so it is not Can skip. As a round it is rare. None of the 20 solutions engineer loops that print their steps has a round on it. It shows up only as one essay on an application form and as a duty in one posting. [[tally_se]] Requests for proposal are named in 2% of solutions engineer postings, and security reviews in 3%. [[tally]] Managers in a survey published in 2023 rated filling in requests for proposal second lowest of nine parts of the job, at 5.8 out of 10. The survey did not ask about security questionnaires. [[survey]] It is More important when the posting names requests for proposal or for information, as Appspace's junior sales engineer posting and NICE's product solution consultant posting do in December 2026. Then be ready to say how you would answer one, and to say honestly if you have not done it yet.",
      table: {
        head: ["Security area", "What buyers want to know"],
        rows: [
          ["Data protection", "Is it encrypted, where is it stored, how is it deleted?"],
          ["Access", "Who can see our data, and how do you check that?"],
          ["Certificates", "Which audits have you passed, and when was the last one?"],
          ["Incidents", "What happens after a breach, and how fast do we hear?"],
          ["Continuity", "What happens to our work when you are down?"],
          ["AI", "Is our data used to train a model? How long is it kept, and where does the model run? [[kore1]]"]
        ]
      },
      more: ["**Where the table comes from.** The first five areas come from a pre-sales community guide. [[psc_sec]] The questions about AI are new: a staffing firm says that they now come up in nearly every security review at large companies, so practice them in plain words. [[kore1]]"],
      breaks: [
        "Guessing an answer about security. It ends up in a contract.",
        "Answering every request, also the ones that you cannot win.",
        "A page of marketing before the yes or the no."
      ],
      checks: [
        "Ask about the security review on the first call: how it works, and how long it takes. [[psc_sec]]",
        "Learn the order for a written answer: the answer first, then the context. Be honest about any gap. [[psc_rfp]]",
        "Know what a **SOC 2** report is: a report by an outside auditor on how a company protects data."
      ],
      next: [
        { q: "\"There are 300 questions, and it is due on Friday.\"", a: "Ask what happens if it comes on Tuesday. Take the known answers from your company's saved answers, send the hard ones to security today, and tell the customer which ones will come later." },
        { q: "\"We don't have that certificate.\"", a: "Say so. Then say what you do have, and offer a call with your security team." }
      ],
      q: "A 60-page request for proposal arrives from a company that you have never spoken to. Do you answer it?",
      a: "Not yet. First I'd find out if we can win it. A long request takes a team several days, and that time is taken from customers we already know. So I'd sit down with the account executive for ten minutes. Do we know anyone there? Who wrote the questions, and do they sound like a competitor's product? Is there a budget and a date? Do we meet the hard requirements, or do we fail on page three? Then I'd ask the buyer for a short call before we commit. If they agree, I learn what sits behind the questions. If they refuse any contact, that tells me something too. If we go ahead, I take the known answers from what we have saved, and I keep my own time for the ten questions that decide it. The answer comes first, then the detail. If we can't do something, I write that we can't, and what we'd suggest. And if we don't go ahead, I'd say so quickly and politely, because they may come back.",
      short: "Not yet. First I find out if we can win, because a long request takes a team several days away from customers we know. I check with the account executive: do we know anyone, do the questions sound like a competitor's product, is there a budget, and do we meet the hard requirements? Then I ask the buyer for a short call before we commit.",
      points: ["**Not yet.** First find out if you can win it.", "**Ten minutes with sales.** Contacts, who wrote it, budget and date, hard requirements.", "**Ask for a call.** A refusal of any contact tells you something too.", "**If you answer.** Reuse saved answers; spend your time on the ten questions that decide it.", "**Answer first, honest gaps.** Say what you can't do and what you'd suggest instead."],
      basis: "know",
      s: "psc_rfp psc_sec survey"
    }
  ];
})();
