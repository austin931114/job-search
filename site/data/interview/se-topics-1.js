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
  G.topics = (G.topics || []).concat([
    {
      id: "loopfde",
      group: "process",
      imp: "more",
      title: "The forward deployed engineer rounds, in order",
      why: "Knowing these rounds is the plan for everything else you practice. Exercises that employers publish show the same mix of code and customer. [[cassi coframe ethyca]] The difference is asked too: why forward deployed work, and not a regular software engineer job, comes up in 8 Palantir reports in our question bank, sometimes with a check that you know how the two differ. [[qb1_tally qb1_pal_fde1]]",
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
        "**What two teams look for.** Baseten asks for the same technical bar as for its other engineers, and also for interest in customers. Experience with them is not needed. [[baseten]] Ramp names four things: drive, engineering basics, understanding customers, and clear speech. It calls drive the best sign of all. Coding, debugging and design are a bar to pass, not a contest. Some of its best people were only \"okay\" in the coding rounds. Work with customers is not required. Having taught others, or having supported other teams in your company, also counts. [[ramp]]",
        "**The question that comes back most.** Why forward deployed work, and not a regular software engineer job, is asked in 8 Palantir reports in our question bank, from October 2024 to March 2026, sometimes with a check that you know how the two differ. [[qb1_tally qb1_pal_fde1]] One London report from February 2026 adds why the job suits you, and which skills you bring to it. [[qb1_pal_fde2]] So prepare a contrast with a product engineer, not only with a solutions engineer. What they ask next, in this topic, starts with that contrast."
      ],
      breaks: [
        "Reasons that fit any engineering job, such as \"hard problems\". Name what only this job has: one customer at a time, and work inside their systems.",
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
        { q: "\"What will you miss?\"", a: "Be honest: a codebase that you own for years, and long stretches of quiet focus. Then say why the trade is worth it, with one moment when the customer side gave you more than the code did." },
        { q: "And \"Which of your skills will make you good at it?\"", a: "Two skills, each with proof in one sentence. One technical, such as a pipeline that you shipped and that runs every night. One with people, such as turning a vague request into a plan that the customer signed off." },
        { q: "What is the difference between a solutions engineer and a forward deployed engineer, and which one are you?", a: "The difference is when they join and what they leave behind. A solutions engineer works before the sale and wins the technical yes, so they leave a decision and are measured by deals won. A forward deployed engineer works mostly after the sale, inside the customer's systems, and leaves working software, measured by use and results. I'm closer to [one of the two], because [what you enjoy most]." },
        { q: "How many rounds will there be?", a: "Ask for the full list, because it changes fast. In May 2026 a newsletter for engineers heard that Google had gone from four to six interviews over several weeks to as few as two in two days. [[pragmatic]]" },
        { q: "Is it like a software engineer loop?", a: "At some companies, nearly. Scale AI's rounds had a hard coding test and debugging in a very large code base, and one person there felt that the bar was the same. [[c_scale]] At Cognition the hard part was the questions about why, not the code. [[c_cog]]" },
        { q: "Is it like a solutions engineer loop?", a: "The customer part is. The rest has fewer demos and more code. Demos are named in 59% of solutions engineer postings and in 20% of forward deployed ones. [[tally]]" }
      ],
      q: "Why the forward deployed job, and not software engineering on a product team?",
      a: "The two jobs differ in who you build for. A product engineer builds one product for many users, from a roadmap, deep in one codebase. A forward deployed engineer solves one customer's problem inside their data and systems, in short cycles, with unclear requests and often travel, and is judged by use. I want the second, because [what you enjoy most, such as seeing somebody use it on Monday]. At [employer] I [a case where you worked next to the user]: we had [the problem], I [what you did], and [the result]. I know what I'd miss: [one true thing, such as a codebase that you own for years]. The trade is worth it, because [one moment when the customer side gave you more than the code did]. May I ask you something, too? What would you measure me on after six months?",
      short: "A product engineer builds one product for many users, from a roadmap, deep in one codebase. A forward deployed engineer solves one customer's problem inside their data and systems, in short cycles, with unclear requests and often travel. I want the second, because [what you enjoy most]. At [employer] I [a case where you worked next to the user], and [the result]. What I'd miss is [one true thing].",
      points: [
        "**Product team.** One product for many users, from a roadmap, deep in one codebase.",
        "**Forward deployed.** One customer's problem, in their data and systems, in short cycles, judged by use.",
        "**Your reason.** What you enjoy most about it.",
        "**One proof.** A case where you worked next to the user, with its result.",
        "**The price.** One true thing that you'd miss, and why the trade is worth it."
      ],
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
      id: "manager",
      group: "process",
      imp: "more",
      title: "Walk me through a past project",
      why: "About 95% of the managers in the survey published in 2023 used this interview, and about 88% rated it a strong or good way to judge people. [[survey]] Some managers go deep into one project until they reach the end of what you did yourself, so they learn your real part in it.",
      terms: ["trade-off", "starting-value", "technical-win"],
      see: "support#t-y-resume aieng#t-ps-project",
      what: "You spend 30 to 60 minutes with your future manager. GitLab and Databricks print an hour, and Mistral 30 minutes. [[gl_hm dbx_pdf mistral]] Expect questions about why you want this job, what you did before, and how you handled real situations. [[gl_hm]]",
      table: {
        head: ["Level", "They ask", "Have ready"],
        rows: [
          ["1", "What did you build, and for whom?", "One sentence with the result"],
          ["2", "Why that way? What else did you look at?", "The option you turned down, and the reason"],
          ["3", "What went wrong? What would you change?", "A real cost, a number, and what you do now"]
        ]
      },
      more: [
        "**In the reports.** In 11 of the 76 reports the writer's own past work is a clear part, but few of them describe a whole round on one project. [[tally]]",
        "**For solutions jobs, bring deals as well.** An older Databricks guide, from April 2025, names deals that you won and lost. [[dbx_pdf]] Two hiring guides suggest asking about a deal that you lost for a technical reason, and about one that you told your salesperson to walk away from. [[quota kore1]] No deals yet? Take a project that you stopped, or one that a customer turned down.",
        "**Managers also ask about your risks in the new job.** A Pennylane partner architect was asked which risks they saw for themselves six months in. That comes from a search summary of one review from September 2025. [[qb1_psa_risk]] It is the same skill as a weakness question, aimed at this job.",
        "**A five-minute plan.** The problem: who needed what, and what went wrong without it (45 seconds). Your part: \"I did this. A teammate did that.\" (15) The data: the main table and what one row means (45). The hard choice: two options, the one you picked, and what you gave up (90). The result: what people do now that they did not do before (45). One thing you would change (30). Then stop and ask: \"Which part would you like to go into?\"",
        "**How deep they go.** A dbt Labs manager describes four levels: you do not know the idea, you know the theory, you have done it, or you have done it, thought about the edge cases, and could teach them something. [[i-dbtlabs]] So bring one edge case that surprised you. Monzo's first interview after the recruiter call is 45 minutes about one or two of your projects: \"we're interviewing you, not your team\". [[monzo]]",
        "**Three lengths.** One minute, five minutes, and 15 minutes with slides. A course site says 10 to 15 minutes, with interruptions. [[b-aecom]] One Coinbase candidate had a 25-minute deck and 20 minutes of questions. [[c-coinbase]]",
        "**An example from data work (made up).** Operations had two numbers for how busy each station was, so nobody trusted either. One counted failed starts, the other did not. They agreed on completed charges, and I built one table with one row for each charge, and a daily check against the raw data. The hard choice: I fixed six months of history, not two years, because six months is all they compare against. The meeting stopped arguing about the number and moved on to two slow stations. Next time I would tell people a week before the change.",
        "**No number? Use what people do differently now:** a report they dropped, a question they stopped asking. Do not invent a percentage.",
        "**\"Tell me about a system you built.\"** Tell it like a design, one or two sentences each: the need, with a person in it. The picture: three to five boxes, and one record that goes through them from start to end. Your part. One choice, and what you did not take. What broke, and what you changed. One number, before and after. What you would do differently today. Most people leave out what broke, and the number before. Own projects are the subject in 8 of our 42 reports with a design round. [[accounts]]",
        "**A small project with a real fault beats a big one without any (a made-up example).** \"Eleven pickup sites of a food bank each kept stock in their own sheet, and twice a week the truck left with the wrong boxes. I built an import that reads the sheets each night, checks them, and puts them in one table. I kept the sheets, because the volunteers change every week and all know them. In week three, one site renamed a column, and for two days its stock looked like zero. Now the import stops for that site and tells me. Wrong boxes went from twice a week to about once a month.\"",
        "**Pick two projects.** One with an AI or data system, and one where another team or a customer said no at first. Have one part in each that you can explain down to the last line."
      ],
      breaks: [
        "They pick the project with the best technology. Ashby asks its software engineers for one that they led, with decisions they can explain, and that people used after release. [[ashby]]",
        "They tell it in the order it happened, so the result comes last.",
        "They say \"we\" all the way, and nobody learns what they did.",
        "They do not know a size, a date or a number for their own project.",
        "A perfect story. With no trade-off in it, there is nothing for them to ask about. Monzo says that examples that did not go perfectly are \"often the most insightful\". [[monzo]]",
        "A resume that repeats the posting's exact wording. It makes one head of data suspicious. They mark points on it beforehand, and ask for the details. [[i-gldn]]",
        "Five minutes about the company before the first box, or a list of tools instead of a story."
      ],
      checks: [
        "Choose two projects. For each, write down the user, the problem, the number, three decisions, one option you turned down, what broke, and what you would change.",
        "Draw each one from memory with five boxes or fewer.",
        "Ask a friend to say \"why?\" three times after every answer.",
        "For a solutions job, prepare one test or pilot that you ran, with a result the customer did not like. Backblaze says in its posting that it will ask about this. [[backblaze]]",
        "Write down answers to 20 likely questions, practice them out loud, and then do 20 more. A former Meta director is always surprised at how little people prepare for this round. [[i-metadir]]",
        "Answer five questions about your project out loud: Why this way? What if it fails? How did you know that it was right? What was hard with the people? What would you do for 100 times the size?"
      ],
      next: [
        { q: "What was the hardest part?", a: "Name one decision where both options had a real price. Technical trouble alone is a weaker answer." },
        { q: "And \"Were you ever really stuck on it? What did you do?\"", a: "Say what you tried first and why it failed, the moment that you changed course, and who you asked. End with what you do earlier now, such as asking after an hour instead of after a day." },
        { q: "How did you know that it worked?", a: "Say what you measured, for how long, and who looked at it." },
        { q: "Why are you looking for a new job?", a: "One true sentence, then turn to this job: \"I'm looking for more work with customers, and that is what this team does all day.\"" },
        { q: "\"Six months in, what is most likely to go wrong for you here?\"", a: "One real risk tied to your gap, such as knowing the product less well than the customers' own engineers do. Then the early sign that you would watch for, and what you would do in the first month to prevent it." },
        { q: "And \"How would we know early?\"", a: "Offer one thing that your manager could check at 30 and at 90 days, such as the first customer call that you lead alone. Then ask what they would expect by then." },
        { q: "And \"What would you need from me?\"", a: "Ask for one concrete thing: a colleague to shadow on deals, five customer calls to sit in on, or a review of your first workshop. Small and specific shows that you have thought it through." },
        { q: "The project is confidential.", a: "Change the names and the exact numbers, and say that you did. Keep the technical part true. \"A mid-size retailer\" and a ratio are enough: \"the refresh went from an hour to ten minutes\"." },
        { q: "Now it is 100 times bigger.", a: "That is a gift. Say which part breaks first, and what you would change there." },
        { q: "What did you change after it broke?", a: "One check that catches it early. \"The import now compares the file's columns with what it expects before it loads a row, and stops with a clear message. A renamed column became a two-minute fix instead of a bad morning.\"" },
        { q: "How did you know that the numbers were right after that?", a: "\"I compared the totals with the source system every day for two weeks, by count and by sum. When they matched, the users stopped checking by hand, and that was the real sign.\"" }
      ],
      q: "Walk me through a project that you led.",
      a: "I cut the time our support team spent looking for answers from about six minutes a ticket to two. They had hundreds of help pages and a search that nobody liked. Before I built anything, I sat with four agents for a morning. The search wasn't the real problem. They didn't trust old answers. So my main decision was to show the source and its date next to every result. We also talked about a chatbot. I said no for the first version, because one wrong answer would have cost us that trust again. I built the first version in two weeks with one team. What went wrong was access. One folder had customer contracts in it, and I had to add permissions before we could open it to everyone. That cost a week. Now I ask about permissions on the first day. After two months, all 30 agents used it daily. I can go deeper into the search, the rollout or the numbers. Which would help you most?",
      short: "I cut [the slow or costly thing] from [before] to [after] for [whom]. When I watched [the users], I saw that the real problem was [what I saw], not [what everybody thought]. So I decided to [the decision], and I said no to [the option I dropped], because [the reason]. The hardest part was [what went wrong], and it cost us [how long]. After [the period], [the result], and [what a user said about it].",
      points: ["**Result first.** Open with the change, before and after.", "**What you found.** What you saw when you watched the users.", "**Decision and option dropped.** One of each, with the reason.", "**What broke.** What it cost, and what you do since then.", "**Result again.** Who uses it now, then offer to go deeper."],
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
      id: "stories",
      group: "process",
      imp: "more",
      title: "How to tell a work story: a difficult situation, or bad news",
      why: "AWS says that its interviews focus on these questions, and a former AWS solutions architect counts three behavioral rounds out of five. [[aws_hire aws_hire26]] A Cresta recruiter says that this round decides more forward deployed offers than people expect. [[cresta]]",
      terms: ["bar-raiser", "root-cause"],
      see: "support#t-g-fail",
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
      more: ["**What AWS leaves out.** AWS says that it does not use brain teasers. [[aws_hire]]",
        "**Snowflake names the ones to prepare:** a conflict, a project that went off track, a hard decision, a failure, and a time when things were unclear. [[snow_tips]]",
        "**Some companies add a talk about their values,** such as GitLab, Mistral and Roboflow. [[tally]] Read their page on values, and have one story for each value that you really share. GitLab set its six CREDIT values aside in 2026. Its page on values now shows three operating principles: speed with quality, an ownership mindset, and customer outcomes. [[gl_values]]",
        "**Stories that our question bank adds.** A time you handled an objection, at Glean. [[qb1_glean_obj]] A time you handed work to someone else, in Airbnb's values round for integration engineers. [[qb1_airbnb]] A time you helped sales win a deal, at PwC, from a list of users' questions. [[qb1_pf_sol2]] Each of these rests on one report, and the practice prompts have one for each. Palantir also asked one candidate which weakness could stop them in the job, then to go deeper, and how it would show with a customer or a team. [[c_palds]] And Stripe asked how you would make decisions on a client's behalf. [[qb1_stripe_cl]]",
        "**When the bad news is partly your fault,** say which part, and ask what hurts most about the delay. Then do something for exactly that. It shows more than news that came from somebody else. Say also what they can use until the new date.",
        "**Eight situations cover most questions:** an upset customer, a conflict, a mistake, feedback, a hard fault, too much to do, learning fast, helping a colleague. Write the two themes that each story fits next to it, so you can move it when a question surprises you.",
        "**Five follow-ups in an AWS interviewer's public advice.** What else could you have done? What was the hard part? What did it change? What did you give up for it? What would you change today? And a test for your own part: if you hadn't been there, what would have been different?",
        "**At Amazon, don't tell one story twice.** Each round is built on two or three principles. [[c_amz]] One person wrote 26 stories and used 16, none of them twice. [[c_nde]]",
        "**Stories don't wait for their own round.** One person at AWS was asked for three of them in the middle of the round on technical depth. [[aws_tamloop]] Practice the jump: a technical answer, then a story, without a break.",
        "**They can decide it.** One person with an offer for an entry-level AWS support role says that the technical interviews went poorly, and that practicing the behavioral answers got them the job. [[c_l4]] Someone hired from college saw others who knew their networks well fail in this round. [[c_csa21]] 14 of the 15 support accounts that we counted had a round, or part of one, about the person.",
        "**STAR is the order they expect.** Situation: one sentence, where, when and what was at stake. Task: what you were responsible for. Action: three or four steps that you took, and most of the time goes here. Result: a number, and what you would do differently. About two minutes spoken is 250 to 300 words. Navy Federal's interview guidance recommends it. [[behav_nfcu]] The training that the US government gives to people who write interview questions uses it too. In such a structured interview, every candidate gets the same questions in the same order. [[behav_opm]]",
        "**For a data or analyst job, have these ready too.** A wrong number that you found and fixed: how you noticed, whom you told, and what stops it now. A definition or a method that people disagreed about: both sides, and how it was settled. A time you said \"not yet\": the reason, tied to their goal, and another option. Something technical that you explained in plain words. A project that did not go well: an honest cause, and what you changed. A recruiting firm's 2026 guide opens every data analyst interview with almost the same list. [[k-da]] Add two more: several requests at once, and how you chose what came first, and a team that you influenced but do not manage. Freddie Mac asks behavioral questions tied to its values, Capital One's Power Day has one or two job fit interviews for everybody and behavioral ones for most jobs, and Recidiviz has 3 to 4 interviews about your experience."],
      breaks: [
        "A general answer. \"I would have a conversation with them\" is a process, not a story. [[cresta]]",
        "Two minutes of background before anything happens.",
        "No number and no ending.",
        "A failure that turns out to be somebody else's fault.",
        "\"We\" from start to end. Amazon's own tips ask for your part, with \"I\" instead of \"we\", even for work in a team. [[amz_loop]]",
        "One story for every question."
      ],
      checks: [
        "Write six stories on one page. One line for the situation, three for what you did, one for the result.",
        "Next to each story, note two questions that it can answer.",
        "Practice with a timer. A Cresta recruiter says to keep each answer to about three minutes. [[cresta]] Aim for two, so there is time for their questions.",
        "Someone who passed the AWS rounds for a technical account manager job had prepared 22 stories, used 13 of them, and recorded their practice more than 75 times. [[aws_tamloop]] Six good ones are a fair start.",
        "Practice with interruptions. Real interviewers cut in with questions, and you need to find your way back.",
        "End with the other person: what could they do afterwards that they couldn't before?"
      ],
      next: [
        { q: "What was your part in it?", a: "One decision that was yours, and who did the rest." },
        { q: "What would you do differently?", a: "One real change. Then say where you have already done it that way." },
        { q: "What did the customer say?", a: "One sentence that they really said, good or bad." },
        { q: "\"Tell me about a time you had to tell a customer something they did not want to hear.\"", a: "Say in the first sentence what they will not get. Show the proof: the real problem, with its number. Offer two choices: a smaller part on time, or everything later. If they ask for both, don't promise it." },
        { q: "\"Which weakness could get in your way in this job?\"", a: "One real weakness that matters here, not a strength in disguise. Say the moment it would show, such as giving a date on a customer call too fast, and the habit that catches it now." },
        { q: "And \"When did it last show, and who noticed?\"", a: "A recent case with a cost, such as a teammate who had to redo work, or a customer who waited. Then what you changed, and how you know that it helps." },
        { q: "And \"Why do you think you do that?\"", a: "Go one level down, to the cause, such as wanting to please the customer in the moment. Name the cause and the rule that you follow now: \"I never give a date on the call. I give it by the end of the day.\"" },
        { q: "\"The client is away, and something must be decided for them today. How do you choose?\"", a: "Weigh what they would want, whether it can be undone, and the cost and the risk. Decide alone only inside limits that you agreed with them before. Tell them the same day, and write it down." },
        { q: "How many stories do I need?", a: "Five or six cover most loops. For Amazon, prepare about ten: five interviews with two or three behavioral questions each make 10 to 15. [[amazon-bie]] Match each story to one of its Leadership Principles." },
        { q: "\"Tell me about a time you had little help, or worked on your own.\"", a: "Show how you got unstuck without waiting: what you read, what you tried, whom you asked, and when. Name the moment you did ask, because on your own doesn't mean never asking. Datadog support asked this in 2024, and an Apple reliability manager in 2025. [[r_qtsed r_qsre]]" },
        { q: "\"Our values are on our website. Tell me about a time you showed one of them.\"", a: "Before the interview, write each value next to one of your stories. Say in the first sentence which value you picked, tell the story, and end with what it changed. Etsy's reliability loop had a round tied to its values. [[r_qsre]]" },
        { q: "No story fits the question.", a: "Say so, and ask for another one. The person with the 26 stories did that once, and got the offer. [[c_nde]]" },
        { q: "Tell me about a time you found an error in data that other people relied on.", a: "An example of the shape: \"Our monthly report showed a 15% jump in new accounts, and leadership was about to present it. I owned that report. I compared the count with the source system, and found that a changed join counted every account with two addresses twice. The real rise was 4%. I told my manager the same day, sent the corrected number, and added a row count check that now runs before every report. It has caught two more problems since then.\"" }
      ],
      q: "Tell me about a difficult situation at work, and how you handled it.",
      a: "A customer wanted ten years of history loaded before their launch, and I told them that it wouldn't be ready. It was a small retailer, and the launch was four weeks away. My first tests showed two date formats in the old records, and about one record in twelve was wrong. I could have said, \"We'll try.\" I called their operations lead the same day. I showed three bad records and what they would do to the first report. Then I gave two choices: launch with two clean years, or move the date by three weeks. They weren't happy. They asked for both, and I said that I couldn't promise that. They took the two years. We launched on time, and the rest was loaded five weeks later. What I learned is to test the oldest data first. Now I ask for a sample of the worst records before I name any date.",
      short: "[A customer, a user or my boss] wanted [what they asked for] by [their date], and I had to tell them it wouldn't be ready. I'd found [the problem, with its number], so I called [the person] the same day and showed them [the proof]. I offered two choices: [a smaller part] on time, or all of it by [a later date]. They took [their choice], and [the result]. Now I [what I do differently].",
      points: [
        "**The situation.** One sentence: who wanted what, and what stood in the way.",
        "**Your part.** What you did the same day, said with \"I\".",
        "**Proof and choices.** The real problem with its number, and two ways out of it.",
        "**The result.** How it ended, with a number.",
        "**What changed.** One thing that you do differently since then."
      ],
      basis: "sample",
      own: "This story is made up. Use the shape: the bad news in the first sentence, the proof, two choices, what they chose, what you changed afterwards.",
      s: "aws_hire cresta",
      deep: [
        "AWS asks for a structured answer, for metrics or data where they fit, and for recent situations. [[aws_hire]]",
        "One round of an AWS loop is with a bar raiser, a trained interviewer from another team. [[ac_aws]]",
        "At Palantir, behavioral questions sit inside nearly every round, so there may be no separate one. [[ac_pal]]",
        "One person's four AWS rounds, for the same kind of job, held five behavioral questions with the hiring manager alone, and three more in a technical round. [[aws_tamloop]]"
      ]
    },
    {
      id: "leader",
      group: "process",
      imp: "more",
      title: "The talk with a founder, a senior leader or a salesperson",
      why: "34 of the 54 jobs that print their steps name a founder, an executive or another senior leader, and in some it is the first call, so prepare it early. [[tally]] They ask themselves one thing: would I send this person to our best customer?",
      terms: ["account-executive", "executive-sponsor"],
      what: "You often meet somebody who will not be your manager: a founder, a vice president, or the salesperson you would work with. Mostly it is one of the last talks. At a small company it can be the very first one. There is little technology in it.",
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
        "**Who meets a leader, and when.** 10 of 22 solutions jobs, 18 of 25 forward deployed ones and 6 of 7 in customer success. In 23 of these 34 it is one of the last steps. In the others it is the first call or a round in the middle. [[tally]] In the survey published in 2023, about 89% of pre-sales managers used a senior manager besides the hiring manager. About 17% call that a strong sign, and another 56% a good one. Together that is as much as for the demo. [[survey]]",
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
      see: "hire#t-manager hire#t-switch",
      q: "The founder has half an hour and starts with: \"So, why you, and why here?\"",
      a: "\"Because of [one customer problem that this company solves], and because [where you met this problem yourself]. At [a former company], [who had the problem] lost [what it cost them]. [Only if it is true: Nobody had asked me to look at it.] I [what you did in one sentence], and [the number] went from [before] to [after]. That taught me what I'm good at: I find out what is really in the way, and I stay until people use the thing. As for here, I tried your product this week. [One thing] was better than I expected. [One thing] stopped me for ten minutes, and I think it would stop [a kind of customer] as well. I'd like to work on problems like that, close to the people who have them. What I don't have yet is [your gap]. I'd close it by [how]. May I ask you something, too? When a customer asks for something that doesn't fit your plan, how do you decide?\" Then I'd stop. The whole answer takes about a minute and a half, and it leaves them something to pick up.",
      short: "Because of [a customer problem this company solves], which I met at [a former company]. I [what you did], and [the number] went from [before] to [after]: I find what is really in the way, and stay until people use it. I tried your product this week, and [one thing] stopped me for ten minutes. My gap is [your gap], and I'd close it by [how].",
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
      why: "59% of solutions engineer postings name discovery, and 19% of forward deployed ones [[tally]]. In a survey published in 2023, 75% of managers rated the skill 8 or more out of 10 [[survey]]. One open guide says that offering a solution too early is the most common reason for failing this round [[dg_sa]].",
      terms: ["discovery-call", "open-ended-question", "identify-pain", "happy-ears", "champion", "success-criteria", "meddpicc", "bant", "economic-buyer", "coach", "decision-criteria", "decision-process", "paper-process", "command-of-the-message"],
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
        "**Practice it for both kinds of job.** About 42% of managers in the survey published in 2023 used a separate discovery exercise. [[survey]] Cognition and Zymbly play a customer with forward deployed candidates, too. [[ac_cog zymbly]]",
        "**Partner architect loops are different.** None of the partner sources in our counts has a discovery call or a demo with a buyer. [[tally_se]] The partner reports in our question bank, from Pennylane, Lakeside and older AWS pages, and Shopify's posting agree. [[qb1_partner]] For those jobs, see Partner solutions architect.",
        "**Put a number on the problem.** Get three things: the value today, the target, and who owns that number. Ask also what it costs them to change nothing.",
        "**Four kinds of question.** Open: \"Tell me how a change gets to production today.\" Closed, to confirm one fact: \"Do you use Jenkins?\" Why, again and again, until a wish for a feature becomes a business goal: \"Why does uptime matter right now?\" And one level up, when the talk gets too technical: \"What business problem does this solve?\"",
        "**What the first talks decide.** GitLab splits them into three parts: go on with this deal or not, what the customer needs, and how they will buy. [[gl_disc]]",
        "**Five mistakes that GitLab names:** no preparation, pitching before you understand the problem (\"happy ears\"), not getting to the biggest problem, not finding out what it costs to do nothing, and talking to only one person. [[gl_disc]]",
        "**Words you may hear: Command of the Message.** It is a way to talk about value: the situation today and its cost, the situation afterwards and what it brings the business, what a solution must be able to do, the numbers, what only your product does, questions that lead the buyer to see that difference (trap-setting questions), and proof such as customer stories."
      ],
      breaks: [
        "Offering a solution before the questions are done. One open guide calls this the most common reason for failing the round. [[dg_sa]]",
        "Reading a list of questions, and not following up on the answers.",
        "Talking more than the customer. A useful target is less than a third of the time. [[dg_sa]]",
        "Never asking who decides, or by when.",
        "Talking to only one person. A group decides: the technical people who judge the fit, the users, and the person who controls the money."
      ],
      checks: [
        "Learn the seven goals in the first column. Use your own words for the questions.",
        "Practice the follow-up. After each answer, ask \"How often?\", \"How much?\" or \"Who?\"",
        "Ask your first question within a minute. [[kore1]]",
        "End with a summary: \"So it costs you this, it has to be solved by then, and these two people decide. What did I get wrong?\"",
        "Then do the role plays under Practice, Tasks."
      ],
      next: [
        { q: "The buyer answers with one word.", a: "Go smaller. \"Tell me about yesterday morning\" works better than \"Tell me about your process\"." },
        { q: "\"Can you just show us the product?\"", a: "\"Gladly. What must I be sure to show?\" One answer is enough to start." },
        { q: "\"Do you use MEDDPICC or BANT?\"", a: "Both are checklists of what to know about a deal. Use them after the call, to see what is missing. Do not read them out during the call." },
        { q: "The buyer names a problem. How far do you dig?", a: "Three levels: what happens, what it costs, and who feels it. \"How often? What does one case cost you? Who gets the call?\" Stop when you have a number and a name." },
        { q: "And \"We don't know what it costs.\"", a: "Offer a guess for them to correct: \"Is it closer to an hour a week, or to a day?\" Then ask who would know, and offer to work it out with that person after the call." },
        { q: "And \"Why are you asking so many questions?\"", a: "\"So that I show you the two things that matter to you, and not twenty. One more question, and then I'll show you something.\" Then keep that promise." },
        { q: "What do the letters of MEDDPICC stand for?", a: "Metrics: the gain in numbers. Economic buyer: the person whose final yes is required. Decision criteria: what each option is judged on. Decision process: the steps and dates until they buy. Paper process: contract, approvals and signatures. Identify pain: the problems of today. Champion: the person inside who sells for you. Competition, which includes a tool that they build themselves, and doing nothing. It began as MEDDIC at PTC in 1996. Competition and Paper process came later. GitLab adds one more P for Partner, such as a cloud platform, a reseller or an integrator." },
        { q: "Why is BANT not enough for a large deal?", a: "BANT asks about budget, authority, need and timeline. It is a quick first filter. It has no champion, no paper process and no competition, so it falls short when a group of people decides." },
        { q: "How do you tell a champion from a coach?", a: "A champion has power and influence, gains something from it, and sells for you when you are not there. A coach wants you to win, but cannot move the decision. The test: ask for an introduction to the economic buyer, who controls the money. If they will not make it, they are a coach." },
        { q: "What if the product lacks something that they need?", a: "Look for a workaround first, then bring in product management. If it is far from what they need, say so early." }
      ],
      q: "How do you run a first call with a new customer?",
      a: "I have one goal: to leave knowing what the problem costs them and who wants it solved. Before the call I read their website and our notes, and I write down two guesses. I open with a plan. \"I'd like to ask how you do this today. Then I'll show you one thing if it fits, and we'll agree on a next step.\" Then I ask about the last time it went wrong, because a real case gets better answers than a general question. When I hear a problem, I stay on it. How often? Who has to fix it? What does that cost? I say little, and I write down their own words. Near the end I ask how they'd know that it worked, and who has to agree. Then I say it all back in three sentences, and ask what I got wrong. We agree on one next step with a date and a name. After the call I check my list for gaps, such as budget or security. Those become my first questions next time.",
      short: "My goal is to leave knowing what the problem costs them and who wants it solved. I open with a plan, ask about the last time it went wrong, then dig: how often, who fixes it, what it costs. Near the end I ask how they'd know it worked and who must agree. I say it back, ask what I got wrong, and agree on one next step with a date and a name.",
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
        "**In the postings.** Demos are named in 59% of solutions engineer postings, by 29 of 32 employers, and in 20% of forward deployed ones. [[tally]]",
        "**Two cases from our question bank.** ThoughtSpot has asked how you would change a demo for a CTO and for a product manager. That comes from a list of users' questions. [[qb1_pf_sol]] Samsara's final round for one sales engineer was a demo with the company's own devices, which the candidate installed. [[qb1_samsara]] Partner architect loops are the exception: no source that we have shows a demo to a buyer there. [[qb1_partner]] See Partner solutions architect.",
        "**Build it on the first talk.** GitLab wants a demo to cover at least 3 problems that the customer named, one part for each. It calls one call for questions and demo together \"suboptimal\", because you can't fit the demo to answers that you haven't heard yet.",
        "**The parking lot** is a list that everyone can see, for questions that you can't answer now. Send a confirmed answer afterwards: GitLab suggests 24 to 48 hours.",
        "**A feature that is missing.** Say plainly that it is not there today. Then give the reason, what the public roadmap says, or a workaround."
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
        "Send an agenda first. One Datadog candidate invented a company and gave each of the five people in the panel a role, duties and worries. Later they heard that this had set them apart (a personal blog, 2022, not linked because its address names a private person). GitLab's panel brief has the same parts: a scenario company, the title of each person who attends, and an agenda that you set in the first minutes. [[gl_panel]]",
        "Rehearse the whole demo, and test it in more than one environment."
      ],
      next: [
        { q: "\"Can it do this?\" (It cannot.)", a: "\"No, it can't do that. What would you use it for?\" Then show the closest thing, or write it down for after." },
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
      short: "I recap their problem in their own words and ask if I got it right. Then I say the two things I'll show, what I'll leave out until the end, like setup and price, and invite them to stop me. I start with the finished result. Opening like this proves I listened, lets them correct me, and tells each person what's in it for them.",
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
      why: "14 of the 76 reports have a prepared talk, a demo or a defense of your own work, 8 of them for forward deployed jobs [[tally]]. It tests whether you lead with the business problem: a former AWS solutions architect calls too much architecture the usual mistake [[aws_hire26]].",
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
        "**What Cognition expects.** Its session on a past project takes about 45 minutes. Speak so that an outsider understands, but expect engineers and leaders in the room, and some who play a difficult customer. Say why the project mattered in the first five minutes. [[ac_cog]]",
        "**The questions afterwards can count more than the talk.** One manager who hires solutions engineers says that you can see in 10 to 15 minutes if somebody presents well. So now they keep plenty of time to ask how the person prepares and solves problems. [[pslc]]",
        "**Some panels want more architecture, not less.** One Google Cloud customer engineer passed the round on knowledge for the role, then heard that the presentation needed more architectural depth. That rests on one Reddit post from May 2026, relayed by a prep site. [[qb1_gce_arch]] So the right level depends on the room, as the AWS advice under How people fail it shows from the other side. Bring one diagram with the choices and their costs, even to a business talk, and open it when engineers ask.",
        "**Talks for leaders who are not technical.** Google has asked customer engineers how they would prepare a talk about the cloud for such leaders. That comes from a search summary of a review from May 2025. [[qb1_gce_gd]]",
        "**A technical talk to a panel.** Several people who interviewed at MITRE in McLean describe one of about 20 minutes, on a topic they could choose, with questions after it. [[c-mitre]] For a remote panel, put the answer on the first slide, one chart on each slide, and the tests at the back."
      ],
      breaks: [
        "The result comes at minute 15.",
        "Slides full of text, read out loud.",
        "The wrong level for the room. One candidate for a deployment job at OpenAI was told that the talk was for teammates. In the room they were asked to present to executives. [[c_oaids]]",
        "Too much architecture. A former AWS solutions architect calls this the usual mistake in the AWS presentation, where the business problem should lead. [[aws_hire26]]",
        "Running over, so that no time is left for questions."
      ],
      checks: [
        "Ask who will be in the room, and what their jobs are.",
        "Prepare two openings: one for engineers, one for executives.",
        "Plan 18 minutes of talk for a slot of 20. Keep three to five extra slides for detailed questions. [[dg_pres]]",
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
      short: "Your [team] lost about [how much time or money] every [week or month] on [the problem]. We built [the solution, in plain words], and that went down to [the number after]. [Who] tried it for [how long], and they only trusted it after [what we changed]. Two things to know: [what they must do on their side], and [what it doesn't do]. Next is [the next step], by [the date].",
      points: ["**Cost, then change.** What it cost them, and the number after.", "**How you tested it.** Who tried it, and for how long.", "**Two things to know.** What they must do, and what it doesn't do.", "**Next step.** One step, with a date.", "**Then stop.** Ask what they would want to see before saying yes."],
      basis: "sample",
      own: "Say your own project in this order: what it cost, what changed, how you tested it, two things to know, the next step. No tool names at all.",
      s: "dg_sa ac_cog aws_hire26"
    },
    {
      id: "objections",
      group: "customer",
      imp: "more",
      title: "Objections and competitors",
      why: "In a survey published in 2023, managers rated handling objections 8.6 out of 10, close to demos at 9.1 [[survey]]. Salesforce's recruiters for sales jobs want to see how you do it [[sf_tips]]. Competitors come up in 24% of solutions engineer postings and in 2% of forward deployed ones [[tally]].",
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
      more: ["**In the postings.** Competitors come up there in phrases such as \"competitive scenarios\", and more than half of the solutions engineer postings that name them are from Databricks. [[tally]] Salesforce's recruiters also look at how you close a meeting. [[sf_tips]]", "**LACE** is one technique for objections in GitLab's handbook: listen, accept the objection, agree on a commitment, then act. Lead with facts, never with fear or doubt about a competitor. [[gl_obj]]"],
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
        { q: "In a demo: \"My system already integrates with Salesforce. Why is yours better?\"", a: "\"Integrates\" can mean a button that opens a record, or a full sync in both directions. Ask what theirs does today. Does the right record open by itself when a call comes in? Are calls and notes logged without typing? Can a call go to the right person by what Salesforce knows, such as the account owner? Then show the one gap that costs them most, live. A Talkdesk panel asked this in 2026. [[qb2_bank]]" },
        { q: "And \"Ours does all of that already.\"", a: "Ask one more thing: who fixes it when a field changes? If theirs covers that too, say so, and move to the problem where you differ." },
        { q: "And for a database: \"Why yours, and not Hadoop?\"", a: "Ask what they want to do first. Hadoop's file system is built for batch work on very large files: it moves a lot of data at once, rather than answering fast. [[qb1_hdfs]] An app database answers many small reads and writes quickly. Say which job yours does best, and where Hadoop still fits. One MongoDB report has this question. [[qb1_mongo]]" },
        { q: "They repeat the same objection.", a: "\"It sounds as if I haven't answered it. What am I missing?\"" },
        { q: "And then: \"Let me think about it.\"", a: "Ask what they will think about, and what would make it a yes. Then offer one small next step with a date, such as a call with a customer who had the same worry." },
        { q: "And \"Tell me about an objection that you could not answer.\"", a: "A real one: what they said, what you asked, the proof that you tried, and how it ended, even if it ended in a no. Then what you would do earlier next time. The practice prompts have one on this." }
      ],
      q: "The customer says: \"Your competitor does the same for half the price.\"",
      a: "\"That's a big gap, so let's look at it properly. What's in their offer?\" I want to know if it covers the same people, the same data and the same support. Then I ask what they liked about it. If price is the only difference left, that's good news for me. If they liked something else, then that is the real talk. Next I go back to their own numbers. \"You told me that each late order costs you about 40 dollars, and that you have 200 a month. Which product cuts that more? We can test it in two weeks, side by side.\" I don't say anything bad about the other product. If it's good enough for this job, I say so. They'd find out anyway. And I don't offer a discount. \"The price is my colleague's side. I'll make sure they know what you're comparing it with, and they'll call you tomorrow.\" Then I check. \"If the test shows what we expect, is the price still a problem?\"",
      short: "I take it seriously and ask what's in their offer: the same people, data and support? Then I go back to their own numbers, such as 200 late orders a month at about 40 dollars each, and offer a two-week test side by side. I say nothing bad about the other product, and I don't offer a discount. Then I check: if the test shows what we expect, is price still a problem?",
      points: ["**Ask first.** What is in their offer: the same people, data and support?", "**Find what they liked.** If only price is left, that is good news.", "**Their own numbers.** Which product cuts their cost more, tested side by side in two weeks?", "**No attacks, no discount.** Say so if theirs is good enough; price goes to your colleague.", "**Check.** If the test shows what you expect, is price still a problem?"],
      basis: "sample",
      s: "dg_sa gl_obj survey"
    },
    {
      id: "pilot",
      group: "customer",
      imp: "less",
      title: "Planning a proof of concept",
      terms: ["proof-of-concept", "proof-of-value", "success-criteria", "time-box", "evaluation-plan", "scope-creep", "technical-win", "champion"],
      see: "design#t-golive",
      what: "A proof of concept (POC) is a short test, best done with the customer's own data. Many people also say proof of value or pilot, but ask what the company means. At GitLab, a pilot is a test with a small group of real users. [[gl_pov]] The test exists to settle one decision. Interviewers ask how you would plan one, and about one that you ran.",
      why: "60% of solutions engineer postings name proofs of concept, and 19% of forward deployed ones [[tally]]. Interviews ask about them less: 2 of the 20 solutions engineer loops that print their steps do, at Backblaze and Deepgram [[tally_se backblaze deepgram]]. Treat it as More important there, and for deployment jobs where you defend a pilot's result, as at Cursor [[ac_cursor]].",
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
        { q: "\"Do we need a test at all?\"", a: "Not always. A talk with another customer, a workshop or a test account can settle it faster." },
        { q: "What is the difference between a demo, a workshop, a trial and a proof of value?", a: "A demo takes 30 to 60 minutes: they watch you show something for problems that you know. A workshop takes 2 to 4 hours: they try several things themselves, and it often replaces a proof of value. A trial is only access to the product for a fixed time. A proof of value is a managed test that is tied to a decision, with criteria and a last meeting for the results. GitLab's takes 30 days. [[gl_pov]] Many people use proof of concept for a narrower test: can it work at all?" },
        { q: "What must be true before you agree to a proof of value?", a: "You know the problem and what it costs. You have a champion, the person inside who wants it. You know how and when they decide. And the criteria are written down and can be measured. Not \"developers like the new tool\", but \"the median pipeline time on 3 repositories drops from 40 minutes to under 15, from the pipeline logs\". If one is missing, finish the questions first and offer a workshop. [[gl_pov]]" },
        { q: "The test passed, and then the budget was frozen. Did you win?", a: "Technically yes. A technical win means that their technical people confirm that it fits, prefer it and have no open worries. The signed contract is a separate result. A deal can still be lost on the budget." }
      ],
      q: "The customer asks for a free trial of 90 days, with everything switched on. What do you say?",
      a: "\"I'm glad you want to try it with your own work. Let me ask one thing first. What do you need to know at the end of it?\" Usually there are two or three real questions, and none of them takes 90 days. So I offer something shorter with a clear end. \"Let's take three weeks and the one team that has the problem today. We'll write down three tests now. For example, the report is ready by 6:30 on nine days out of ten. If they pass, we go ahead. If they don't, you've lost three weeks and not three months.\" Then I ask for what I need from them: one person with two hours a week, a sample of real data, and the name of whoever decides. If they still want 90 days, I ask what happens in the last 60. Sometimes there's a good reason, such as the end of a quarter. Then we test exactly that. A long, open trial sounds generous. But nobody looks at it after the second week.",
      short: "First I ask what they need to know at the end of it. Usually that's two or three questions, and none takes 90 days. So I offer three weeks with the one team that has the problem, and three tests we write down now. I also ask for one person for two hours a week, real data, and the name of whoever decides.",
      points: ["**Ask the question.** What do they need to know at the end of it?", "**Shorter, with an end.** Three weeks, and the one team with the problem today.", "**Written tests.** Three tests agreed now; if they pass, we go ahead.", "**What you need.** One person two hours a week, real data, and the decider's name.", "**Still 90 days?** Ask what happens in the last 60, and if there is a good reason, test exactly that."],
      basis: "sample",
      s: "kore1 gl_pov redshift",
      deep: [
        "One staffing firm looks for this reply: two to four weeks, three or four written criteria, one named person who judges it, and a decision date. [[kore1]]",
        "Sourcegraph gives real numbers to people who apply to lead its team. The goal for a trial was 30 days, and it took 49. The goal was a technical yes in 80% of the trials, and the result was 77%. The numbers are from January 2023. [[sourcegraph_nums]]",
        "GitLab uses one to three measurable goals in 30 days, with a check every week. It wants a reason, named people, a scope, an owner, a decision date and a recorded result. [[gl_pov]]",
        "AWS's playbook for one of its databases starts the same way, with setting goals for the test. [[redshift]]",
        "**Dates in the plan.** GitLab adds a check near day 15 and a last meeting with the results. The clock starts when the customer can run the first test. A later wish changes the content or the end date only when both sides agree in writing. [[gl_pov]]"
      ]
    },
    {
      id: "value",
      group: "customer",
      imp: "less",
      title: "The business case: does it pay for itself?",
      why: "About 52% of managers in the survey published in 2023 used a business case exercise. [[survey]] Few postings say \"business case\", but 42% of solutions engineer postings talk about business value, return on investment or total cost, and 15% of forward deployed ones. [[tally]]",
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
        "**In the postings.** Only 3% of the ones for solutions engineers say \"business case\". Mistral has a talk of 45 minutes on business sense in its solution architect postings. [[tally]]"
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
        { q: "\"We can't give you those numbers.\"", a: "Offer a guess that they can correct. \"Would you say it's closer to five minutes each, or to fifteen?\" Most people like to correct a guess." },
        { q: "\"How would you explain the same value to the security chief and to the finance chief?\"", a: "Fortinet asked this, and the candidate's advice was risk and rules for the first, cost and payback for the second. [[c_fortinet26]] So it's one product with two first sentences. For the security chief (CISO): \"You see a stolen account within minutes, and you have the proof for the auditor.\" For the finance chief (CFO): \"It replaces three tools and pays back in ten months.\" The facts stay the same in both talks, because the two will compare them." }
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
      why: "Managers in a survey published in 2023 rated working in account teams 9.2 out of 10, about the same as demos at 9.1 and above every other part of the job. [[survey]] Salespeople may interview you, and their yes helps a lot. [[psc_inside]] Interviewers want to hear that you respect the other half of the job.",
      terms: ["account-executive", "sales-stage", "economic-buyer", "technical-win", "sales-quota"],
      what: "The account executive (AE) is the salesperson. They own the deal and the price, and you own the technical side.",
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
      more: ["**In the postings.** Account executives are named in 31% of solutions engineer postings and in 3% of forward deployed ones, so for forward deployed jobs this topic matters less. [[tally]]",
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
        { q: "And \"They said yes, and then nothing happened for three weeks.\"", a: "Ask your champion, the person inside who wants it, what changed and who else must agree now. Offer one small step that keeps it moving, such as a call with their security team, and set a date to decide whether to go on." },
        { q: "When does a solutions engineer join a deal?", a: "At GitLab usually from the second stage, scoping, after the account executive has checked that the deal is real. Some also join a first meeting, decided case by case. Ask how it works in this team." },
        { q: "\"The customer needs SaaS, you are pitching IaaS, and they don't see the difference. What do you do?\"", a: "I tell them, because after signing they would find out anyway. With infrastructure (IaaS) they rent servers, storage and networks, and they install and run the software themselves. With SaaS the provider runs the software, and they manage only their users, their data and some settings. [[nist145]] Then I ask who on their side would run the software. If there is nobody, I say that our product alone doesn't solve this, and look for a partner who can run it for them. Fortinet asked this in 2026, and also whether the candidate would use the confusion. [[c_fortinet26]]" }
      ],
      see: "support#t-a-churn se#t-objections",
      q: "On a call, the account executive tells the customer that the product can do something it cannot do. What do you do?",
      a: "If nobody is about to decide on it, I don't correct them in front of the customer. I say, \"Let me add some detail there. I want to check how it works for your case, and I'll write to you today.\" That is true, and it keeps the door open. Right after the call I talk to the account executive alone. I say what the product does today and what it doesn't. I assume it was a mistake, because it nearly always is. Then we agree on who tells the customer, and it happens the same day, in writing. \"We said this. Today it does that. Here is how other customers handle it.\" If the customer is about to sign because of that feature, I say it on the call, politely. I'd rather lose the deal than have them find out in the first week. Later I'd offer the account executive a ten-minute check before big calls. That's cheaper for both of us.",
      short: "If nobody is about to decide on it, I don't correct them in front of the customer. I say I'll check how it works for their case and write today. Right after the call, I tell the account executive alone what it does and doesn't do, and we agree on who tells the customer, in writing, that day. If the customer is about to sign because of it, I say it on the call, politely.",
      points: ["**Not live.** Unless a decision rests on it, don't correct the account executive on the call.", "**A true holding line.** Say you will check how it works for their case and write today.", "**Talk alone after.** Assume a mistake; agree on who tells the customer, the same day, in writing.", "**About to sign?** Then say it on the call, politely; losing the deal beats a surprise.", "**Prevent it.** Offer the account executive a ten-minute check before big calls."],
      basis: "sample",
      s: "survey psc_metric"
    },
    {
      id: "teach",
      group: "customer",
      imp: "more",
      title: "Teach me something in three minutes",
      terms: ["workshop"],
      see: "se#t-learning aieng#t-a-design design#t-llmwork",
      what: "You explain one technical idea to someone who does not know it. It is short, but it shows the daily work: finding the right level, and noticing when the other person is lost.",
      why: "One hiring guide makes it a standard question, and calls it a small version of the whole job [[quota]]. 10 of 417 reported questions ask you to explain a technical idea simply, and 5 ask for a training session [[qb1_tally]]. Elastic, Snowflake and MongoDB asked it about AI ideas [[qb1_elastic qb1_snow_gen qb1_mongo]].",
      table: {
        head: ["Listener", "What a database index is"],
        rows: [
          ["A relative", "The list at the back of a cookbook. You find \"onions\" and a page number, and you do not read the whole book"],
          ["A manager", "It makes common searches fast. It costs storage, and saving gets a little slower. So we add it only where people search a lot"],
          ["An engineer", "A sorted copy of one or more columns that points to the rows. Reads that start with the first column get fast. Every new row has to go into it too, and so does every change to an indexed column"]
        ]
      },
      more: [
        "**As a round of its own it is still rare.** Sauna has it in the first call for forward deployed engineers [[sauna]], and GitLab says that it may ask you to explain technical ideas at different levels [[gl_peer]]. For enablement jobs, a teaching session is in 4 of 12 sources [[tally_fde]]: see Product enablement engineer."
      ],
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
      points: ["**Start from their day.** A request form to the payroll team, not a definition.", "**The picture.** An API is that form, but between two programs.", "**Why it helps.** The other side can rearrange its files if the form stays the same, and it can say no.", "**Where it differs.** A program can ask a thousand times a minute, so there is usually a limit.", "**Check.** End with a question tied to their work, such as bank payments."],
      basis: "sample",
      s: "quota gl_peer"
    },
    {
      id: "rfp",
      group: "customer",
      imp: "less",
      title: "Security questionnaires and requests for proposal",
      terms: ["request-for-proposal", "security-questionnaire", "soc-2-report", "data-residency", "soc-type-1-type-2"],
      see: "design#t-security",
      what: "A request for proposal (RFP) is a long list of questions that a buyer sends to several sellers. A security questionnaire is the same idea for security. Both are part of the work at larger companies, and seldom a round of their own.",
      why: "3 of the 10 solutions and presales postings that we read in depth ask you to answer requests for proposal or for information: Appspace, SAI360 and NICE [[qb1_jd]]. As an interview round it is rare [[tally_se]]. If your posting names it, treat it as More important, and say honestly if you have not answered one yet.",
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
      more: ["**Where the table comes from.** The first five areas come from a pre-sales community guide. [[psc_sec]] The questions about AI are new: a staffing firm says that they now come up in nearly every security review at large companies, so practice them in plain words. [[kore1]]", "**How much it counts.** In a survey published in 2023, managers rated filling in requests for proposal second lowest of nine parts of the job, at 5.8 out of 10 [[survey]]. 2% of solutions engineer postings name such requests, and 3% name security reviews [[tally]].", "**Dates and roles at GitLab.** The account executive owns the answer to a request for proposal, and the solutions architect writes the technical parts. The date inside the company is at least 24 to 36 hours before the customer's date. For a security questionnaire: point to the public trust center, for example the SOC 2 Type 2 report, answer what you can from saved answers, then ask the security team. Their target is 10 business days."],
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
  ]);
})();
