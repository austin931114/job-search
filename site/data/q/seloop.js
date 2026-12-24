// Quiz questions, primary topic Solutions and forward deployed interviews: the rounds. Original practice questions written from the source in s.
// Fields: see demo.js. None is an employer's interview question.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sel-01",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Your first call with a recruiter is tomorrow. It lasts 30 minutes, for a solutions engineer job. You have one evening. Which preparation fits this call best?",
    "o": [
      "Set up the product tonight, and rehearse a 20 minute demo of it until it runs twice without a mistake",
      "Solve ten coding problems with a timer, in the language that the posting names",
      "What the company sells, why you want this job, your pay range, and three questions about the rounds",
      "Learn the history of the company, its founders, its investors and its last three press releases"
    ],
    "a": [
      2
    ],
    "e": "The first call is an introduction. Elastic, for example, calls it a brief call of about 30 minutes, with room for your own questions before the formal interviews start. Its page also asks people to come ready to talk about their experience and about why they want to join. So know what the company does, say why you apply, and leave the call with the list of rounds.",
    "w": [
      "The demo comes later, after the recruiter has given you the brief. Tonight it would take the whole evening.",
      "Nobody tests code in this call. Use the call to ask if a coding round is planned.",
      "",
      "One line of this is enough. What the company sells, and to whom, matters more."
    ],
    "s": "https://www.elastic.co/careers/how-we-hire",
    "from": [
      "se-fde:sel-01"
    ]
  },
  {
    "id": "sel-02",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "GitLab publishes the plan for its panel with solutions architects. You play the solutions architect, and the panel plays a customer. What should you expect?",
    "o": [
      "One long demo that fills nearly all of the time, because the panel wants to see the product",
      "10 to 15 minutes of discovery, 20 to 30 minutes of demo, and then a discussion",
      "A talk with slides about your career and your best projects, without showing any product",
      "A written test about the product first, and then a short demo for the same panel"
    ],
    "a": [
      1
    ],
    "e": "The page gives 10 to 15 minutes to the start and the discovery, 20 to 30 to the demo, and 15 to 20 to the discussion. So about half of the time is not demo. The grades also cover discovery, value, and how you deal with the customer. Practice all three parts. One GitLab page says 60 minutes for the panel and another one says 90, so ask the recruiter.",
    "w": [
      "A long demo leaves no room for the other graded parts: discovery, and how you deal with the customer.",
      "",
      "The page describes a meeting with a mock customer, not a talk about your past.",
      "This panel has no written test."
    ],
    "s": "https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/",
    "from": [
      "se-fde:sel-02"
    ]
  },
  {
    "id": "sel-03",
    "t": "seloop",
    "topics": [
      "seloop",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more"
    },
    "q": "The recruiter writes: \"Next is a technical interview, 60 minutes.\" Nothing else. Which two questions help you most? Choose two.",
    "o": [
      "\"Will I write code, design something, or explain a technology? And in which language or tool?\"",
      "\"Which questions will they ask, and in which order?\"",
      "\"May I use documentation, a search engine or an AI assistant in this round?\"",
      "\"Which score do I need in order to pass this round?\""
    ],
    "a": [
      0,
      2
    ],
    "e": "\"Technical interview\" can mean code, SQL, a design or a product talk, and each one needs different practice. The rules on AI tools differ too. OpenAI says that its rule depends on the interview, and tells people to ask their recruiter if they are not sure. Recruiters hear both questions all the time.",
    "w": [
      "",
      "They can't tell you, and it looks bad. Ask about the kind of task, not about the questions.",
      "",
      "Most interviews have no pass mark, and the recruiter would not share one."
    ],
    "s": "https://openai.com/interview-guide/",
    "from": [
      "se-fde:sel-03"
    ]
  },
  {
    "id": "sel-04",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Tomorrow you have a live interview. The invitation says nothing about AI tools. At another company last week, an assistant was welcome. What do you do?",
    "o": [
      "Use it. It was fine last week, and most companies work with AI by now",
      "Use it quietly, and mention it only if they ask you about it",
      "Use it only for the hard parts, and do the easy parts yourself",
      "Ask the recruiter today. If no answer comes, work without it"
    ],
    "a": [
      3
    ],
    "e": "The rules differ from company to company, and from round to round. Anthropic asks people not to use AI in live interviews unless it tells them otherwise. Datadog allows none in live interviews, except in the coding interviews that it announces as AI ones. One question the day before costs nothing.",
    "w": [
      "Another company's rule says nothing about this one.",
      "If it was not allowed, this can end the process. It is also a poor start for a job that is built on trust.",
      "Half of a broken rule is still a broken rule.",
      ""
    ],
    "s": "https://www.anthropic.com/candidate-ai-guidance",
    "from": [
      "se-fde:sel-04"
    ]
  },
  {
    "id": "sel-05",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Which job does this posting describe, whatever its title says?",
    "x": "You will work inside one customer's team for three to six months.\nYou write the connectors and small tools that they need, you get\nthem running in their systems, and you bring what you learn back\nto our product team.",
    "o": [
      "A solutions engineer in pre-sales",
      "A forward deployed engineer",
      "A customer success manager",
      "A sales development representative"
    ],
    "a": [
      1
    ],
    "e": "Building inside one customer's systems, and bringing what you learned back to the product, is the forward deployed job. First Round Review puts it like this: the engineer works directly with a customer on the last mile of the product, and still writes and debugs production code. Titles are not reliable, so read what people do all day, and prepare for that. Here: a vague problem, practical code, and your own projects.",
    "w": [
      "Pre-sales work mostly ends with the signature, and one person supports many deals at the same time.",
      "",
      "They look after use and renewal, and usually write no connectors.",
      "They find first meetings for the sales team."
    ],
    "s": "https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/",
    "from": [
      "se-fde:sel-05"
    ]
  },
  {
    "id": "sel-06",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A posting says: \"On-target earnings $190,000, split 75/25.\" The recruiter asks if that fits. What does it mean?",
    "o": [
      "$142,500 base pay, and $47,500 more if the target is met in full",
      "$190,000 base pay, and up to 25% on top for good work",
      "$142,500 in the first year, and $190,000 from the second year on",
      "$190,000 a year, of which 25% is paid in company shares over four years"
    ],
    "a": [
      0
    ],
    "e": "On-target earnings are the base pay plus the variable part at 100% of the target. 75% of 190,000 is 142,500. For pre-sales jobs, 70/30, 75/25 and 80/20 are common splits. Ask what the variable part depends on (your own number, the team's, or the company's), and how the team did against its targets this year and last.",
    "w": [
      "",
      "The total already contains the variable part.",
      "The split is between fixed and variable pay, not between years.",
      "Shares come on top, and are named separately."
    ],
    "s": "https://www.presalescollective.com/content/what-to-know-about-compensation-plans",
    "from": [
      "se-fde:sel-06"
    ]
  },
  {
    "id": "sel-07",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "103 managers in pre-sales rated what they hire for. Motivation got 9.3 of 10, cultural fit and soft skills 8.6 each, and hard skills 6.1. You have two hours left to prepare. What do you do with them?",
    "o": [
      "Both hours on product details, because hard skills have the lowest score",
      "Both hours on your slides, because everybody in the panel sees them and talks about them later",
      "One hour on your reason for this job and two stories about people, and one hour on the task",
      "Nothing more, because nobody can practice motivation"
    ],
    "a": [
      2
    ],
    "e": "These managers look for people who want this job, and who can work with others. Product facts can be learned later. A clear reason with a real moment behind it, and two good stories, help you in every round. Most answers in this survey are from late 2022, so take it as a direction and not as an exact measure.",
    "w": [
      "The score says how much it counts when they hire. It doesn't say where you are weak.",
      "Slides show little of what they rated highest.",
      "",
      "You can. Say your reason out loud three times, and it gets shorter and clearer."
    ],
    "s": "https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf",
    "from": [
      "se-fde:sel-07"
    ]
  },
  {
    "id": "sel-08",
    "t": "seloop",
    "topics": [
      "seloop",
      "birounds"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "q": "One minute into a task, you see a solution that would work. An interviewer is watching. What do you do with the next three minutes?",
    "o": [
      "Say the problem back, ask two questions that matter, and compare two ways out loud",
      "Start to type at once, so that you finish early and have time left for questions at the end of the hour",
      "Explain your solution in full detail first, before you ask anything or name another way",
      "Ask every question that comes to your mind, until the interviewer tells you to begin"
    ],
    "a": [
      0
    ],
    "e": "A recruiter at Cresta describes a candidate who had working code after 30 minutes, and was turned down. This person had asked nothing and had compared nothing. In jobs with customers, the way to the answer is a part of the answer. Two or three good questions are enough.",
    "w": [
      "",
      "Fast and right can still be a no, if nobody saw how you got there.",
      "You may be explaining the answer to a different problem.",
      "A long list shows no plan. Ask the two or three that could change your solution."
    ],
    "s": "https://richcareers.substack.com/p/an-engineer-passed-the-technical",
    "from": [
      "se-fde:sel-08"
    ]
  },
  {
    "id": "sel-09",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Next week you have two interviews: a solutions engineer job at one company, and a forward deployed job at another. You have time for one long practice session for each. Which plan fits best?",
    "o": [
      "The same coding practice for both, because both are engineering jobs",
      "The same product demo for both, because both jobs work with customers",
      "Solutions engineer: practical code first, then algorithms. Forward deployed: a mock customer, then a product demo for a panel",
      "Solutions engineer: a demo that starts with questions to the customer. Forward deployed: a vague problem, then practical code"
    ],
    "a": [
      3
    ],
    "e": "22 solutions jobs in our count print their steps. 15 have a demo or a presentation. Of 25 forward deployed ones, 14 have a case, and in 45 candidate reports for these jobs, 14 have live code or debugging. Companies differ. Databricks prints a coding round for solutions jobs as well, so ask the recruiter.",
    "w": [
      "Of 22 solutions jobs whose employers print their steps, only 3 name live code or SQL.",
      "A demo helps in both, but it leaves the typical forward deployed rounds without practice.",
      "This is the wrong way round.",
      ""
    ],
    "s": "https://github.com/austin931114/job-search/blob/main/research/31-solutions-and-forward-deployed-interviews-2026-12-22.md",
    "from": [
      "se-fde:sel-09"
    ]
  },
  {
    "id": "sel-10",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Your last interview was on Tuesday. It is Friday, and you have heard nothing. The company's page says that it tries to answer within 48 hours, but that it can take longer. What do you do?",
    "o": [
      "Write to every interviewer today, and ask each of them how it went for you",
      "Wait until Tuesday, and then send the recruiter two friendly lines that ask when you may expect news",
      "Say that you have another offer and need an answer by Monday, so that they hurry",
      "Take it as a no, and forget about this company"
    ],
    "a": [
      1
    ],
    "e": "Databricks' page says this about its own process, and asks people to contact the recruiter if they have heard nothing after a week. So give it the week, and then ask once. If another company really gives you a deadline, tell the recruiter at once, with the true date.",
    "w": [
      "Interviewers usually can't say anything, and you put them in a difficult position.",
      "",
      "Only if it is true. An invented offer can cost you the real one.",
      "Slow answers are normal. Holidays and travel are enough to cause them."
    ],
    "s": "https://www.databricks.com/company/careers/interview-prep",
    "from": [
      "se-fde:sel-10"
    ]
  },
  {
    "id": "sel-11",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "The company asks for references. Your manager does not know that you are looking for a new job. What do you offer?",
    "o": [
      "Your manager anyway, because nobody else knows your work as well, and honesty pays off",
      "No names, and a short explanation that your present manager must not hear about it",
      "A former manager and a former customer, and ask them not to call your company yet",
      "Two colleagues from your present team, because they know your work best, and ask them to keep it quiet"
    ],
    "a": [
      2
    ],
    "e": "References are common. In a survey of 103 pre-sales managers, published in 2023, 60% took formal ones, and 67% asked around among people they knew. So ask your three people early, send them the posting, and remind them of two things that you did together. Expect also that somebody asks a former colleague without telling you.",
    "w": [
      "It may cost you the job that you have. Companies hear this reason often, and accept it.",
      "The reason is fine, but the answer stops there. Offer people who can talk now.",
      "",
      "Word gets around, and your manager may hear it."
    ],
    "s": "https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf",
    "from": [
      "se-fde:sel-11"
    ]
  },
  {
    "id": "sel-12",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "At the end of a coding round, the interviewer asks: \"Tell me about something that you built and that failed.\" What is going on?",
    "o": [
      "It is a normal part of the round. Give one real case in about two minutes",
      "It is small talk before the end. A short joke about bugs is enough, and then you can ask your own questions",
      "You failed the coding part, and they are being polite. Ask what the right solution was",
      "It belongs to another round. Ask if you may leave it for the behavioral interview"
    ],
    "a": [
      0
    ],
    "e": "Questions like this can come in any round. Palantir tells people to expect questions about how they carried things out, motivated others and made judgments, and about where they failed. So keep your stories ready in the technical rounds as well.",
    "w": [
      "",
      "They write down what you say here. It counts.",
      "This question says nothing about the code.",
      "Nobody has to keep the two apart, and it looks as if you had no story."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/",
    "from": [
      "se-fde:sel-12"
    ]
  },
  {
    "id": "sel-13",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Before the final round, somebody from the team offers you a practice run of your demo, with feedback. You feel ready. What is the best answer?",
    "o": [
      "\"Thanks, that's kind, but I'm well prepared.\"",
      "\"Yes, please.\" Then change one visible thing before the real one",
      "\"Yes, please.\" Then explain why the feedback doesn't fit your plan",
      "\"Yes, please.\" Then ask which answers the panel would like to hear"
    ],
    "a": [
      1
    ],
    "e": "A manager from Eightfold told a hiring talk that they offer such a run before the presentation, and that not taking it is a red flag. Taking the coaching well is a good sign, even when the run itself goes badly. So say yes, and let them see in the final round that you used it.",
    "w": [
      "You miss a free lesson, and you may look as if you don't take advice.",
      "",
      "Listening matters more here than being right. Try the advice first.",
      "That asks for the solution. Ask what was unclear, or where they lost interest."
    ],
    "s": "https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates",
    "from": [
      "se-fde:sel-13"
    ]
  },
  {
    "id": "sel-14",
    "t": "seloop",
    "topics": [
      "seloop",
      "demo"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A tool costs $500 a month, and $4,000 once for the setup. It saves a team 60 hours a month. One hour costs the company $25. After how many months is the setup paid back?",
    "o": [
      "After about 3 months, because it saves $1,500 a month",
      "After 4 months, because $1,000 is left each month",
      "After 8 months, because the tool costs $500 a month",
      "Never, because the setup costs more than one month saves"
    ],
    "a": [
      1
    ],
    "e": "60 hours at $25 are $1,500 a month. The tool costs $500 of that, so $1,000 is left. $4,000 divided by $1,000 makes 4 months. Then name the number that the result hangs on. If the team saves 40 hours instead of 60, only $500 is left each month, and it takes 8 months.",
    "w": [
      "This is $4,000 divided by $1,500. It forgets the $500 that they pay every month.",
      "",
      "This divides the setup by the price. You need what is left after the price: $1,000.",
      "A setup is paid back over time. Compare it with what is left each month."
    ],
    "s": "https://openstax.org/books/principles-finance/pages/16-1-payback-period-method",
    "from": [
      "se-fde:sel-14"
    ]
  },
  {
    "id": "sel-15",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In a screen for a forward deployed job, you are asked why you want it, and not a software engineer job on a product team. Which answer shows best that you know the difference?",
    "o": [
      "\"Both jobs write code for customers, so I want the one with more customer contact. That is what I liked most in my last job.\"",
      "\"A product engineer builds one product for many users. Here I'd solve one customer's problem in their systems, in short cycles, and be judged by whether they use it. That is what I liked most in my last job.\"",
      "\"A forward deployed engineer is a solutions engineer who also codes. Here I'd bring my demos and my deals, show customers what the product can do, and write less code than before. That is what I liked most in my last job.\"",
      "\"A forward deployed engineer builds the core features of the product for all its customers, faster than the product team can. That is what I liked most in my last job.\""
    ],
    "a": [
      1
    ],
    "e": "The best answer contrasts the two jobs: what is built, for whom, how fast, and how success is judged. Then it ties the choice to proof from your own work. In our question bank of 2026-12-23, this is the forward deployed question that comes back most, in 8 Palantir reports from October 2024 to March 2026. The contrast is our frame, not an employer's.",
    "w": [
      "It names only one difference, more customer contact. It leaves out what you build, for whom, and how success is judged.",
      "",
      "It mixes up two jobs. A forward deployed engineer writes far more code than a solutions engineer, and has fewer demos.",
      "The product team builds the core product. A forward deployed engineer builds for one customer, and passes what many customers need back to the product team."
    ],
    "s": "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20GTM%20question%20bank/fde_strategist.md",
    "from": [
      "question-bank-2026-12-23:FD-2"
    ]
  },
  {
    "id": "sel-16",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "An interviewer asks you to explain to a manager how AI, machine learning and deep learning relate. Which explanation is right?",
    "o": [
      "AI and machine learning are two names for the same thing: software that learns from data. Deep learning is the part of it that writes text.",
      "Machine learning is the broad field, and AI is the part of it that uses neural networks.",
      "AI is the broad field, machine learning is the part that learns from data, and deep learning is machine learning with deep neural networks.",
      "Deep learning is AI with rules written by experts, and machine learning is AI that learns from data."
    ],
    "a": [
      2
    ],
    "e": "The three are nested, from the widest to the narrowest: AI, software that does tasks we link with thinking; machine learning, which learns from data instead of from rules that people write; and deep learning, built on neural networks with many layers. Generative AI, which makes new text, images or code, relies on foundation models: large, general models trained on huge amounts of data.",
    "w": [
      "Machine learning is one part of AI, not all of it. And deep learning does far more than write text.",
      "This turns the nesting around. Machine learning sits inside AI.",
      "",
      "Rules written by experts are an older kind of AI, often called expert systems. Deep learning learns from data, like all machine learning."
    ],
    "s": "https://www.ibm.com/think/topics/ai-vs-machine-learning-vs-deep-learning-vs-neural-networks",
    "from": [
      "question-bank-2026-12-23:SE-40",
      "question-bank-2026-12-23:PD-28"
    ]
  },
  {
    "id": "sel-17",
    "t": "seloop",
    "topics": [
      "seloop"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "You lead a project for a client who is away today. A choice has to be made before they are back, and it is inside the limits that you agreed with them. What do you do?",
    "o": [
      "Wait until they are back. A decision for a client is never yours to make.",
      "Make the choice that is best on the merits, and mention it at the next weekly meeting.",
      "Choose the cheapest option, because cost is what clients care about most.",
      "Choose what they would most likely want, prefer an option that can be undone, tell them the same day, and write the decision down."
    ],
    "a": [
      3
    ],
    "e": "Deciding for a client is a matter of trust. Weigh what they would want, whether the choice can be undone, and the cost and the risk. Decide alone only inside limits that you agreed with them before, and tell them at once, so that they can still change it. A Stripe loop for forward deployed engineers asked how you would decide on a client's behalf, in one report. The answer is our frame, not Stripe's.",
    "w": [
      "Inside agreed limits, waiting can cost the client more than a careful choice.",
      "A week is too late. They should hear it from you the same day, while they can still change it.",
      "Cost is one factor. What they would want, and whether it can be undone, count as much.",
      ""
    ],
    "s": "https://www.aced.io/experiences/stripe-forward-deployed-engineer-interview-6a178a",
    "from": [
      "question-bank-2026-12-23:FD-79"
    ]
  }
]);
