// Solution design interview guide, part 3a: the round itself. Level 1 is what and the spoken answer (a). Level 2 is the table,
// the example, what goes wrong, weak answers and follow-ups. Level 3 is deep. why names the evidence for the tag.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = [
    { id: "round", title: "The round" },
    { id: "integ", title: "Integrations" },
    { id: "access", title: "Access and security" },
    { id: "blocks", title: "Building blocks" },
    { id: "ai", title: "AI systems" },
    { id: "cloud", title: "Cloud, data and delivery" },
    { id: "show", title: "Present and defend" }
  ];
  G.topics = (G.topics || []).concat([
    {
      id: "structure",
      group: "round",
      imp: "more",
      title: "The answer structure: ask, trace, draw, break, choose",
      why: "In our table, 14 of 56 reports and exercises name trade-offs or pushback, and 7 name questions before the design [[accounts]]. The five steps are our own mix. Qualtrics describes an order: requirements, a first design, then details. Palantir wants a simple working idea first, then more [[qualtrics palantir]]. Following one record is our addition.",
      what: "Ask about the need, follow one record, draw the parts, break the design, and choose. The order matters more than the parts, because it lets the interviewer hear how you think.",
      terms: ["problem-statement", "non-functional-requirement", "trade-off", "first-version"],
      table: {
        head: ["Step", "What it shows", "If you skip it"],
        rows: [
          ["1. Ask", "You solve their problem, not a textbook one", "A good design for the wrong need"],
          ["2. Trace", "You can tell the story of one record", "Boxes with no story"],
          ["3. Draw", "Every box answers something they said", "Extra parts that you have to defend"],
          ["4. Break", "You think about the bad day too", "\"And if their system is down?\" catches you"],
          ["5. Choose", "You can decide, and you know the price", "A list of options and no answer"]
        ]
      },
      more: [
        "A rough plan for 45 minutes: ask until minute 8, follow one record until 13, draw until 25, break it until 35, choose until 40, then the first version and their questions. Do not recite the names of the steps in the interview. One sentence on how you go on is enough, then follow them.",
        "**Four ways to break it.** The other side is down. The same thing comes twice. Somebody sees what they must not see. Ten times as much comes in one hour. For each one, say what the user sees, where the work waits, and who notices.",
        "**Three to five boxes are enough.** Name each box after its job, and write on each arrow what moves, and how often. One row fits most integrations: a receiver that checks, saves and answers fast, a queue, a worker that can do the same job twice without harm, and a database. What fails five times goes aside with an alert, and a nightly comparison finds what got lost.",
        "**How to practice.** For each design, write down three decisions: what you chose, what you turned down, and why. Know one database, one queue and one way to run code very well. Do one design out loud each week, with a friend who changes a requirement in the middle. Practice once with a drawing and once without: in one Amazon report the interviewer wanted no diagram and kept raising the requirements [[a_amazon2]].",
        "**Broad or deep?** Two people who used to hire at AWS disagree. One wants solid knowledge in every main area for the phone round. The other says that depth in what you have really used beats a wide list. Two sentences on each area and two areas in depth cover both. [[aws_hire26 djinn]]",
        "**Your last sentences.** Name the first version and the number that should move, what you left out, and the risk that worries you most, with how you would test it."
      ],
      ex: {
        label: "Worked scenario: the first minutes",
        code: "PROMPT  \"Our 22 library branches want book reservations on the tablets\n         that staff use to pick books from the shelves.\"\n\nYOU ASK                      THEY SAY               SO\nWhat happens today?          A printed list, 8 a.m. Goal: picked the same hour\nHow many a day?              About 6,000            One every 14 seconds\nHow soon does someone act?   Within the hour        Every 5 minutes is enough\nCan the catalog call us?     No, but it has an API  We ask the catalog\nWhich system is right?       The catalog            It owns the reservation\nDoes the tablet always work? Not in the basement    Keep the last list on it\n\nSAY IT BACK\n\"So 6,000 reservations a day go from the catalog to the tablets, every\n five minutes. Only one thing comes back: picked, and when. The tablet\n still works in the basement. We judge it by how many books are picked\n within the hour. Is that right?\"",
        note: "Two minutes, six questions, and each answer changed something. Only now do you draw."
      },
      breaks: [
        "**The questions eat the time.** One Google candidate ran out of time this way [[a_google]]. Stop when the next answer would not change a box.",
        "**You draw too early.** Say one sentence first: \"Let me repeat the goal before I draw.\"",
        "**You give every box the same time.** Go quickly over the easy ones. Stop at the one box that carries the risk.",
        "**You end with a list.** End with the first version, its price, and the one fact that would change it."
      ],
      checks: [
        "\"I would use Kafka\" in the first minute, before anyone said how fresh the data must be. Say first what the box has to do. Then name one product you know, and why it fits here.",
        "Twenty questions and no design.",
        "Only the path where everything works.",
        "\"It depends\", and then nothing.",
        "Silence while you draw.",
        "No numbers at all: users, records per day, seconds, dollars.",
        "Defending the first drawing after the facts have changed.",
        "A list of services without a decision. A former AWS hiring manager turned such answers down even when the list was correct [[djinn]]."
      ],
      next: [
        { q: "Nobody knows the volume. Now what?", a: "I assume a number, say which box depends on it, and move on. We can correct it later." },
        { q: "Now make it ten times bigger.", a: "I name the one box that fills up first. It is usually the worker or the other system's limit. The rest often stays." },
        { q: "The worker fills up first. What do you do?", a: "I add workers, because the queue lets them share the load. Then I check what they call next, since ten times the workers also means ten times the calls to the database and to the partner." },
        { q: "The partner allows only 50 calls a second. Now?", a: "Then more workers do not help. I keep the queue, hold our rate under their limit, and ask whether they take many records in one call. If the busy hour still does not fit, the line gets longer and empties later, and I tell the customer by when." },
        { q: "You have two weeks.", a: "One team, one direction, one type of record. A person handles the rare cases by hand." },
        { q: "Which part would you build first?", a: "The riskiest one that I can test in a day. Often that is access to the other system." },
        { q: "80,000 records, 100 in each call, 10 calls a second. How long does it take?", a: "800 calls, so 80 seconds. The limit is not the problem. I would spend the time on the rows that get refused." }
      ],
      q: "How do you approach a design question?",
      a: "I start with the customer, not with the boxes. First I ask who uses this, what they do today, and how we will know that it worked. Then I pin down four things: how much data, how fresh it has to be, which system is right when two disagree, and what is sensitive. If nobody knows, I say my assumption out loud. Next I follow one record from start to finish, and only then do I draw the parts: where data comes in, where it waits, what processes it, where it is stored, and who sees it. Then I try to break it. What if the other system is down, sends the same thing twice, or sends it late? I finish with a choice: the simple version I would ship first, what it gives up, and the one fact that would make me change it. Then I check that with the customer, and we agree on a small pilot.",
      short: "I start with the customer: who uses it, what they do today, how much data, how fresh, and which system is right when two disagree. Then I follow one record from start to finish, and only then draw the parts. Next I break it: what if the other system is down, or sends twice or late? I end with a choice: the simple first version, what it gives up, and what would change it.",
      points: ["**Customer first.** Ask who uses it, what they do today, and how we will know it worked.", "**Four facts.** Pin down how much data, how fresh, which system is right, and what is sensitive.", "**One record, then boxes.** Follow one record from start to finish before drawing the parts.", "**Break it.** Ask what happens if the other system is down, sends twice, or sends late.", "**End with a choice.** The simple first version, what it gives up, and the one fact that would change it."],
      basis: "sample",
      deep: [
        "**How this round differs from a senior software round.** You get a customer's vague need instead of a product with known features. The hard part is mostly scope and other people's systems. Huge scale comes up too, mainly for architects at the cloud companies: see the topic 'A web app that stays up: the standard cloud picture'. The winning move is a simple plan that the customer can run. This is our reading of the sources, not one employer's rule.",
        "**Where to go deep.** Pick the box where a mistake costs the most, and say why you picked it. If you are not sure, ask: \"Shall I finish the overview first, or go deeper here?\"",
        "**Drawing on camera.** Three of our reports name a whiteboard [[accounts]]. Practice once with a shared drawing page and talk while you draw. If it fails in the call, say the boxes in order.",
        "**Who leads.** Qualtrics says that junior candidates may get direction from the interviewers, and that senior ones should lead [[qualtrics]]. So a hint is not a failure. Take it out loud.",
        "**A 30-minute round.** Keep the order and cut the middle: 5 minutes for questions, 3 for the trace, 8 for the boxes, 8 for failures, 4 for the choice, 2 to spare.",
        "**Four problems hide in \"make it work with our system\".** A one-way copy, a two-way sync, a button inside the other system, or one sign-in. They need different designs, so ask for one real example record and follow it."
      ],
      s: "palantir qualtrics accounts",
      own: "one time you found out what people really needed before you built something.",
      see: "devops#t-design"
    },
    {
      id: "kinds",
      group: "round",
      imp: "more",
      title: "Which round is this: eight shapes of the same interview",
      why: "You need this in the first minute of every round. Of our 26 forward deployed reports with a design-type round, 9 name an AI system, 6 a talk about something you built, 5 a broad problem, and 5 a system that somebody else built [[accounts]]. For architects, one prep site lists 17 design questions, about 9 of them on a web or cloud app [[qlist_sa]].",
      what: "The same interview has many names: case, architecture, decomposition, technical scenario, role-play, take-home. Find out in the first minute which shape you have, because the first step is different.",
      terms: ["decomposition", "take-home", "mock-discovery", "live-coding"],
      table: {
        head: ["Shape", "It may sound like (our words)", "What we would show", "Reported at"],
        rows: [
          ["1. A broad problem", "\"Our deliveries are late. Help us.\"", "Good questions, a split into parts, a small first version", "Palantir, Databricks [[b_palantir a_dbx]]"],
          ["2. An integration", "\"Connect our system to yours.\"", "One owner for each field, safe repeats, proof that both sides match", "Google, Cassi, Coframe [[a_google cassi coframe]]"],
          ["3. An AI system", "\"Build an assistant for our team.\"", "A reason for the model, access rules, tests, a person who approves", "OpenAI, AWS, Google [[a_openai a_aws b_google2]]"],
          ["4. A cloud app", "\"We expect ten times the traffic.\"", "Two zones, a load balancer, the database choice, recovery", "Microsoft, and AWS in the words of a former hiring manager [[a_ms djinn]]"],
          ["5. Find the fault", "\"It worked yesterday.\"", "Where you look first, and why", "Cohere, Palantir [[gaij_cohere a_pal3]]"],
          ["6. A customer role-play", "The interviewer plays the customer", "Discovery, plain words, honest limits", "Google, GitLab, Algolia [[b_google1 gitlabpanel algolianext]]"],
          ["7. Build and defend", "A small build, then a talk about it", "Choices, limits, next steps", "Algolia, Diagrid, WorkOS [[algolia diagrid workos]]"],
          ["8. A plain software service", "\"We need our own sign-in.\"", "The calls, the data, one request, two at the same moment", "Cohere [[a_cohere]]"]
        ]
      },
      more: [
        "One Cohere candidate was told to prepare AI design and then got a backend design [[a_cohere]]. So ask the recruiter, and still practice two shapes."
      ],
      ex: {
        label: "Worked scenario: one prompt, three shapes",
        code: "\"We run 140 car washes. Members complain about their bills.\"\n\nIF THEY SAY             IT IS                 START WITH\n\"What would you do?\"    A broad problem       Which complaints? How many? What do\n                                              you do by hand today?\n\"The bank file and      Find the fault        One member with a wrong bill. Follow\n our list differ.\"                            that one through both systems\n\"Connect the gate       An integration        Which system knows that a car was\n system to billing.\"                          washed? What is its ID?",
        note: "If you can't tell, ask: \"Would you like me to design something new, or find out what is going wrong first?\""
      },
      breaks: [
        "**You prepared one shape and got another.** Fall back on the five steps. They fit all eight.",
        "**Two shapes at once.** A role-play often turns into an integration. Finish the discovery, repeat the goal, then draw.",
        "**You miss that it is a role-play.** If they say \"I am the operations lead\", answer that person. Use no product names until they need one."
      ],
      checks: [
        "Treating a broad business problem as a request for a cloud diagram.",
        "Treating \"find the fault\" as a request for a new design. Keep the system, find the cause.",
        "Asking the recruiter nothing, and finding out in the call."
      ],
      next: [
        { q: "What do you ask the recruiter?", a: "Is it a case, a design, a live build or a presentation? How long? Who plays the customer? May I draw? Is AI help allowed? Do you have a preparation guide?" },
        { q: "May I use AI in the interview?", a: "Only if they say so. Anthropic allows no AI help in live interviews or in take-homes unless it says otherwise. OpenAI says to ask the recruiter [[anthropicai openaiguide]]." },
        { q: "The prompt is one sentence. Is that all?", a: "Yes. A short prompt is a test of your questions. Take a minute, write down five, and start with the need." },
        { q: "Which five questions would you write down?", a: "Who uses it and what they do today, how many records a day, which systems it must talk to, what may never go wrong, and by when. Each answer moves a box, so each one is worth the minute." },
        { q: "They answer only two of them. Then?", a: "I assume the other three out loud, write them at the side, and start. A design built on named guesses is easy to fix. Later I come back to the guess that would change the most boxes." },
        { q: "They will watch you deploy small apps with Docker and Helm. What do you set up before?", a: "Everything that can fail in the first minute: Docker running, a reachable cluster, Helm installed, their command-line tool signed in, and one test deploy the day before. I deploy with `helm upgrade --install` and `--wait`, so a rerun is safe and I see when it is ready [[qb3_helm]]. If an AI tool writes the files, I read each one before I run it and explain it, because explaining the generated code is part of the round [[qb3_mistral_deploy]]." }
      ],
      q: "We run a chain of clinics. We like your product. Make it work for us. Where do you start?",
      a: "I start by finding out what kind of problem this is. \"Make it work for us\" can mean four things. Maybe your data has to flow into our product, and that is an integration. Maybe your staff want one sign-in. Maybe something works today and annoys people, and then I look for the cause first. Or maybe you have a goal, such as fewer missed appointments, and nobody knows yet what to build. So my first question is: what would be different in three months if this goes well? Then I ask to see one real case from last week, from the first phone call to the end. That shows me the systems, the people and the step that hurts. After that I repeat the goal in one sentence, with a number in it, and ask if I have it right. Only then do I choose what to design, and I start with the smallest part that one clinic can use.",
      short: "First I find out what kind of problem this is: data that flows into our product, one sign-in, the cause of something that annoys people, or a goal nobody knows how to reach yet. I ask what would be different in three months if this goes well, then for one real case from last week. I say the goal back with a number. Then I design the smallest part that one clinic can use.",
      points: ["**Name the shape.** \"Make it work\" can mean an integration, one sign-in, a cause to find, or an open goal.", "**Ask about the outcome.** What would be different in three months if this goes well?", "**One real case.** Follow one case from last week, from the first phone call to the end.", "**Say the goal back.** One sentence with a number in it, then ask if it is right.", "**Start small.** Design the smallest part that one clinic can use."],
      basis: "sample",
      deep: [
        "**By role.** Postings for solutions and sales engineers name demos (89%) and proofs of concept (68%) most often [[postings]]. Forward deployed engineers meet AI systems, broad problems and systems that somebody else built. They also get coding: 21 of 55 forward deployed reports name it, and none of the 26 for architects [[accounts]]. The topics for solutions engineers count other postings and only 76 reports, so their numbers differ a little. They point the same way [[note33]].",
        "**Implementation roles.** The first count for this guide found no report for this role that we could open, and none of its 16 exercises is for it. The question bank of 2026-12-23 found some. A Stripe integration engineer had a system design round, an online point of sale, and a solutioning round: two parts in 35 minutes, 10 minutes to read and ask, a writing tool, and the interviewer as a client on an intake call. That rests on one report [[qb3_stripe_ie]]. Tennr asked for a rate limiting system, and Adyen asked why you need a webhook when you already have event handlers [[qb3_tennr qb3_adyen]]. The topic Implementation and onboarding describes one take-home from a job in professional services, which is close: a call, a written recap, a build and a call to show it. A search summary says that Adyen gave an hour-long case about an integration plan [[note20]]. In the 28 postings, 71% name APIs or integrations, 57% troubleshooting, 50% going live, 39% SQL or data models and 18% a migration [[postings]]. So learn one integration, finding a fault and going live first.",
        "**At Amazon and AWS.** One prep guide says that some teams give a written work sample and no talk: a broken template to repair at home, and a short proposal for a customer [[amazonguide]]. A former AWS architect who sells a course says that three of five final rounds are now behavioral, and that the other two are a design round and a depth round for the role [[aws_hire26]].",
        "**Databricks.** On Blind, a commenter with a Databricks tag says that the forward deployed design round is about a whole system, with questions from data engineering and machine learning, and more about your way of working than about tools [[b_dbx]]. A forum post, so treat it as a hint.",
        "**Google.** One forward deployed candidate reports a 60-minute role-play with a customer's CTO. The process also had coding [[b_google1]]. Another reports short scenarios one after another, without a drawing [[p_google]].",
        "**A live deployment.** A Mistral AI applied AI round in November 2026 asked the candidate to set up Docker, Helm and the company's command-line tool beforehand, then deploy small applications while sharing the screen. The report calls it live vibe coding: an AI tool writes much of the code, and you explain what it generated and how the deploy works. That rests on one report [[qb3_mistral_deploy]]."
      ],
      s: "accounts postings note33",
      own: "which of the eight shapes you have already done at work, and one example of it.",
      see: "se#t-loopfde se#t-sa se#t-impl se#t-decomp"
    },
    {
      id: "clarify",
      group: "round",
      imp: "more",
      title: "Questions that change the design: ask eight, then start",
      why: "Candidates at Databricks and Google say that questions came first [[a_dbx a_google]]. WorkOS gives them 10 of its 60 live minutes [[workos]]. 49% of the 269 postings name discovery [[postings]], and one author calls the cost of a wrong answer the most useful question of all [[vergadia]].",
      what: "A good question changes a box. A weak question only fills time. Eight questions cover most prompts, and after them you say the goal back in one sentence.",
      terms: ["clarifying-question", "field-owner", "non-functional-requirement", "discovery-call"],
      table: {
        head: ["Ask", "The answer decides"],
        rows: [
          ["What happens today, and what does a mistake cost?", "How much safety to pay for"],
          ["How soon does someone act on this: seconds, minutes, tomorrow?", "Events, a check every few minutes, or a nightly job"],
          ["How many a day, and in the busiest hour?", "One worker or many"],
          ["Which system is right when two disagree?", "The direction of the flow and the conflict rule"],
          ["What can the other system do: API, webhooks, a file? With which limits?", "The way in"],
          ["Who may see this data? Is any of it regulated?", "Sign-in, storage, logs"],
          ["Who runs this after we leave?", "How simple it has to be"],
          ["Which number should move if this works?", "The pilot and its success test"]
        ]
      },
      ex: {
        label: "Worked scenario: three questions, three boxes",
        code: "PROMPT  \"Our 40 repair shops want to see each other's parts stock.\"\n\n1  What do you do today when a part is missing?\n   \"We phone three other shops.\"\n   -> Success = fewer calls. Measure them this week.\n\n2  How old may the number be?\n   \"An hour is fine. But a wrong yes is a wasted drive.\"\n   -> Show the time of the last update. Under 2 pieces, show \"call first\".\n\n3  Can we read the stock of all 40?\n   \"31 have an API. 9 send a file at night.\"\n   -> Two ways in, one table. Mark the 9 as \"last night\".\n\nStop asking. Draw.",
        note: "The third answer is the one that changes the design the most. Many candidates never ask it."
      },
      breaks: [
        "**They do not know the number.** Offer a range: \"More like a hundred a day or ten thousand?\" People can pick from two.",
        "**They say \"you decide\".** Say your assumption, write it where they can see it, and go on.",
        "**You ask what they already said.** Take notes while they talk, and start with \"You said...\".",
        "**The answers get lost.** Keep the list visible. At the end, check the design against it line by line."
      ],
      checks: [
        "\"What are the requirements?\" That hands your job back to them.",
        "\"Which cloud do you use?\" as the first question. The need comes first.",
        "Ten questions about scale for a system with 300 users."
      ],
      next: [
        { q: "How long do you ask?", a: "5 to 8 minutes of 45. I stop when the next answer would not change a box." },
        { q: "Everything is important. What first?", a: "Then I ask about cost: \"Which of these cost you money last week?\" That usually leaves two." },
        { q: "I can't tell you that.", a: "Fine. I will assume one and mark it. If it turns out different, this box changes and the others stay." },
        { q: "What do you assume, and why that number?", a: "A round number, with what it rests on: \"You have 40 stores, so I assume 2,000 orders a day, and five times the average rate in the busiest hour.\" A number with a reason is easy to correct." },
        { q: "Your guess was ten times too low. What changes?", a: "I go back to the box that depended on it, as I said at the start. Usually the number of workers and the partner's limit change, and the rest stays. If the database was sized on that number, I say what it costs to grow it." },
        { q: "A manager asks for \"a report of late payments\". How do you turn that into requirements?", a: "I ask which decision it supports and who uses it, for example a collections lead who decides each morning whom to call. The story: as a collections lead, I want a daily list of members 30 or more days late, sorted by balance, so that I call the largest risks first. A criterion: given a member is 31 days late, when the list runs at 7 a.m., then the member appears with the balance. I agree with the data owner what counts as late, and I show a quick mock-up before anyone builds it." },
        { q: "How do you gather the requirements of a whole project, not of one talk?", a: "I read what exists, interview each stakeholder alone, and watch the work, because people forget to mention steps and workarounds. A workshop then agrees the scope and the order. Each requirement goes back to the person who gave it to confirm. \"Jira's levels, and what a BRD holds\" compares the four ways." }
      ],
      q: "You have five minutes with the customer's operations lead. What do you ask?",
      a: "I ask for a real case first: show me the last time this went wrong. Who noticed, what did it cost, and what did they do by hand? A real case gives me names, numbers and steps that a general description hides. Then I ask three short ones. How many of these a day? How soon does someone act on it? And who else touches this data? Now I know the size, the speed and the people. Then I ask what they already tried, because that saves me from proposing it again. My last question is about the end: what would make you call this a success in three months? I want a number, such as fewer calls or a day saved. Then I say it all back in two sentences and ask what I got wrong. They almost always correct something, and that correction is the most useful minute of the talk.",
      short: "First a real case: the last time this went wrong, who noticed, what it cost, and what they did by hand. Then three short ones: how many a day, how soon someone acts, and who else touches the data. I ask what they already tried, and what number would mean success in three months. Then I say it back in two sentences and ask what I got wrong.",
      points: ["**A real case first.** The last time it went wrong: who noticed, what it cost, what they did by hand.", "**Size, speed, people.** How many a day, how soon someone acts, and who else touches the data.", "**What they tried.** Ask, so that I do not propose the same thing again.", "**Success as a number.** What would make this a success in three months, such as fewer calls?", "**Say it back.** Two sentences, then ask what I got wrong."],
      basis: "sample",
      deep: [
        "**Order.** Need, people, volume, freshness, other systems, rules, who runs it, success. If you have time for three, take the need, the other system and the success number.",
        "**Words that hide a trap.** \"Everyone\" hides access rules. \"Real time\" hides a business need. \"All the data\" hides a first load. \"Simple\" hides a system nobody has looked at.",
        "**Regulated data.** Ask which fields, not only \"is it sensitive\". A design without the birth date may avoid a long review.",
        "**The other system is a black box.** Ask for one example record, the name of the person who runs it, and the last time it was down. Three answers tell you more than its brochure.",
        "**Three more that can change the plan.** By when must it run? What may it cost? What must never break?"
      ],
      s: "accounts postings",
      own: "one question that changed a project of yours.",
      see: "se#t-discovery se#p-vague"
    },
    {
      id: "numbers",
      group: "round",
      imp: "more",
      title: "Numbers: size, load, cost and value",
      why: "Value, return or cost is in 39% of the 269 postings, and 5 of our reports describe a business case [[postings accounts]]. One Amazon forward deployed candidate says that they should have prepared more to tell about business impact [[a_amzfde]].",
      what: "A few small sums carry most designs: how much, how fast, what it costs and what it is worth. Round hard, say them out loud, and end with what the number means for a box.",
      terms: ["peak-load", "latency-and-throughput", "batch-call", "queue-backlog"],
      table: {
        head: ["Number", "How to get it", "Example", "It decides"],
        rows: [
          ["Load", "Records a day / 86,400, then times 10 for the busy hour", "100,000 a day is about 1.2 a second, about 12 at the peak", "One worker or many"],
          ["Workers", "Arrivals per second x seconds per job", "10 a second x 0.5 seconds = 5 busy workers, so run about 7", "Size of the pool"],
          ["First load", "Records / records per call / calls per second", "600,000 / 100 / 10 = 10 minutes", "Tonight or a weekend"],
          ["Storage", "Records x size", "1 million x 2 KB = 2 GB", "One database is enough"],
          ["AI cost", "Tokens per question x price x questions", "5,000 tokens x $2 per million x 20,000 = $200. Answers: 300 x $10 per million x 20,000 = $60", "Model and prompt length"],
          ["Value", "Minutes saved x people x days", "10 minutes x 50 people x 20 days = 167 hours a month", "Whether to build it"]
        ]
      },
      more: [
        "The prices in the table are those of Claude Sonnet 5.6 on 2026-12-22, $2 for input and $10 for output [[claude_models]]. Look them up again before an interview. The tokens that a model uses to think count as output too, so measure them [[claude_think]].",
        "**Write the goal as a formula.** What you count, divided by what, in which time, from which table. Example: orders delivered in the promised hour, divided by all orders of that day, from the delivery table. Then add a second number that must not get worse, such as returns."
      ],
      ex: {
        label: "Worked scenario: is it worth building?",
        code: "A clinic group types 900 referral forms a day into its system.\n\nToday         900 x 4 minutes                    = 60 hours a day\nWith a draft  900 x 1 minute to check            = 15 hours a day\nSaved         45 hours a day x 21 days           = about 950 hours a month\n\nAI cost       900 x 21 x 3 pages x 3,000 tokens  = 170 million tokens\n              170 x $2                           = $340 a month, plus the answers\n\nRisk          1 form in 20 needs a full retype   = 3 hours a day\n              We still save 42 hours a day",
        note: "Now the customer can decide. The pilot has to test two of these numbers: the 1 minute to check, and the 1 in 20."
      },
      breaks: [
        "**You forget the peak.** The average hides the Monday morning. Ask for the busiest hour, or multiply by ten and say so.",
        "**Too exact.** \"11.57 a second\" sounds like a calculator. Say \"about 12\".",
        "**Speed without cost.** Say both: \"seconds is possible, but it needs people on call\".",
        "**A saving nobody measured.** Measure today's time for one week before the pilot. Without a start there is no result."
      ],
      checks: [
        "\"It scales.\" To what?",
        "A number with no meaning: \"that is 6 a second\", and then silence. Add \"at 0.1 seconds each, one worker is enough\".",
        "Promising a return without saying what you would measure."
      ],
      next: [
        { q: "Where does your factor of ten come from?", a: "It is my assumption for the busy hour. I would check it in their logs. If it is 20, we need twice as many workers for that hour, or the line gets longer and empties a little later. Then you choose." },
        { q: "What will it cost per month?", a: "Three lines: what runs all the time, what we pay per use, and the hours of the person who looks after it. The third is often the largest." },
        { q: "The bill came in at twice your estimate. Where do you look first?", a: "At the bill split by service and by day. A jump on one day points to a change or a loop. A steady rise points to use itself. I also check logs and data sent between zones or out to the internet, because both are billed and easy to forget." },
        { q: "How do you stop that from happening again?", a: "A budget alert at 80 percent of the plan, tags that say which team and feature each cost belongs to, and a look at the bill every week in the first month. Then a surprise shows up within days, not at the end of the month." },
        { q: "How would you prove the value?", a: "One number, measured the same way before and after, in one team, over four weeks." }
      ],
      q: "What will this cost us, and what do we get for it?",
      a: "Let me do it in three numbers. First, what you spend today. You told me that 12 people retype orders for about an hour a day. That is about 250 hours a month. Second, what the new way costs. The parts that run all the time are small. The part that grows is the AI service, and I can estimate it from the number of orders. The cost that people forget is a person who looks at the unclear cases, maybe an hour a day. Third, what is left. If nine of ten drafts are right and checking one takes a quarter of the time, you save about 160 hours a month, and orders go out the same day. I am not sure about the nine of ten. So the pilot is there to test that number: one team, four weeks, and we count before and after. If it is seven of ten, I would tell you, and we would fix the hard cases first or stop.",
      short: "Three numbers. Today 12 people retype orders for about an hour a day: about 250 hours a month. The new way costs little for the parts that always run, plus the AI service and a person for the unclear cases. If nine of ten drafts are right and checking one takes a quarter of the time, you save about 160 hours a month, and a four-week pilot tests that nine of ten.",
      points: ["**Today's cost.** 12 people retype orders for about an hour a day: about 250 hours a month.", "**The new cost.** Small parts that run all the time, the AI service, and a person for unclear cases.", "**What is left.** About 160 hours a month saved, if nine of ten drafts are right and checking takes a quarter of the time.", "**Test the guess.** One team, four weeks, and we count before and after.", "**If it falls short.** At seven of ten, I tell you, and we fix the hard cases or stop."],
      basis: "sample",
      deep: [
        "**Workers.** Busy workers = arrivals per second x seconds per job. This is Little's law. At 20 a second and half a second each, 10 workers are busy, so run 13 or 14 to leave room.",
        "**Look at the slow ones.** An average hides pain. Say \"99 of 100 answers come within two seconds\". Amazon sets timeouts from such a percentile, not from the average [[bl_retries]].",
        "**Uptime.** 99.9% allows 43 minutes of downtime in 30 days, or 8 hours 45 minutes a year. 99.95% allows 4 hours 22 minutes a year [[aws_avail]].",
        "**Parts in a row.** If five parts must all work and each one is up 99.9% of the time, the whole is up 99.5%. That is 3.6 hours down in 30 days. A queue breaks the chain, because the front no longer waits for the back.",
        "**Know a few sizes.** A plain page of 500 words is roughly 900 tokens on a current Claude model (as of December 2026) [[claude_models]]. A page of a PDF is 1,500 to 3,000, plus up to about 1,600 for its picture [[claude_pdf]]. A row in a table is often under 1 KB. A photo from a phone is a few megabytes. These are rules of thumb, so say \"roughly\".",
        "**Check a number that you are given.** \"97% of our orders are on time\" can mean the hour, the day or the week. Ask how it is counted before you promise to move it."
      ],
      s: "postings accounts aws_avail",
      own: "one number that a project of yours changed, and how you measured it.",
      see: "se#t-value incident#t-res-nines"
    },
    {
      id: "pushback",
      group: "round",
      imp: "more",
      title: "Pushback: they disagree, change the rules, or allow no drawing",
      why: "Trade-offs or pushback are in 14 of our 56 reports and exercises. Only AI systems are named more often. Changing requirements are in 3 reports, and no drawing in 2 [[accounts]]. Algolia says openly that it will challenge some of your choices in the debrief [[algolianext]].",
      what: "They push to see how you reason. It does not mean that you are wrong. Say what stays, what changes, and why.",
      terms: ["trade-off", "non-functional-requirement", "riskiest-assumption"],
      table: {
        head: ["They do this", "It tests", "You do this"],
        rows: [
          ["\"Why not something simpler?\"", "Did you choose on purpose?", "Say when the simple one wins, then the fact that rules it out here"],
          ["They doubt it a second time", "Do you fold?", "Ask what worries them. Change it for a reason, not for the mood"],
          ["They add a requirement", "Does the design bend?", "Repeat it, name the boxes that change, touch only those"],
          ["\"Now ten times bigger\"", "Do you know the limit?", "Name the one box that fills up first"],
          ["No drawing allowed", "Can you tell the story?", "One record, step by step, with numbers: first, second, third"],
          ["They go quiet", "Can you lead?", "\"I will do failures next, then the choice. Is that all right?\""],
          ["They give a hint", "Do you listen?", "\"Good point. That changes this box.\""],
          ["They ask for something unsafe", "Can you say no, and stay friendly?", "Name the harm in one sentence. Then offer a safe way that is nearly as easy"]
        ]
      },
      more: [
        "A choice has four parts: what you pick, why in the customer's words, what you give up, and what would change your mind."
      ],
      ex: {
        label: "Worked scenario: one new rule",
        code: "DESIGN     Orders --> Queue --> Worker --> Partner API --> Status page\n\nNEW RULE   \"The partner closes its API at night.\"\n\nSTAYS      Orders, queue, status page\nCHANGES    The worker runs from 06:00 to 22:00.\n           The queue keeps messages for 4 days, so a long weekend fits.\nNEW RISK   A rush at 06:00. Cap the worker at the partner's limit.\n\nSAY        \"Nothing is lost at night. Orders after 22:00 reach them at 6.\n            The status page says: waiting for the partner.\"",
        note: "Four days is the default for Amazon SQS, and 14 is the most [[sqs_msg]]."
      },
      breaks: [
        "**You defend everything.** Keep the two choices that matter. Give away the rest gladly.",
        "**You give in at once.** \"You are right\" with no reason looks like guessing. Say which fact convinced you.",
        "**You get lost after the third change.** Keep the requirements in a corner of the page. Add the new one there first.",
        "**You go silent.** Say what you are weighing: \"I am comparing two things here.\""
      ],
      checks: [
        "\"It is best practice.\" That is not a reason.",
        "\"We could do A, or B, or C.\" Pick one.",
        "Redesigning everything because one fact changed."
      ],
      next: [
        { q: "My team has never run a queue.", a: "Then that is a real cost. For 5,000 orders a day, a table with a status column and a job every minute does the same. I would start there." },
        { q: "How does a table with a status column work?", a: "Each order is a row with a status: new, sent or failed. A job every minute picks up the new rows, sends them, and writes the result back. A failed row waits for the next run, and the table itself shows what is stuck." },
        { q: "When does that stop being enough?", a: "When two copies of the job pick up the same row, or one run can't finish before the next one starts. The first needs a lock on each row a job takes. The second is when a real queue with several workers pays for itself." },
        { q: "Just put the password in the script. It is only for us.", a: "Then everyone who can read the script can open your customer data. I put it in your secret store. That takes ten minutes, and you can change it without me." },
        { q: "What is the weakest part?", a: "The partner's limit at six in the morning, when everything from the night goes out. I would test it with one real night of orders in week one." },
        { q: "Convince me in one sentence.", a: "This version loses no order when the partner is down, and your two people can run it." }
      ],
      q: "I don't agree. Why would you not just call the partner directly?",
      a: "In many cases I would. If a person is waiting on the screen and needs the answer now, a direct call with a short timeout is simpler, and simpler is better. Here two things you told me speak against it. Nobody waits for the result, and the partner is down for maintenance most Sundays. With a direct call, a Sunday order fails, and someone has to notice and enter it again. With a queue, it waits and goes through at night. What I give up is one more part to watch, and the user sees \"saved, on its way\" and not \"done\". I think that is a fair price for not losing orders. What would change my mind? If you tell me that the partner has not been down this year, or that the user must see the confirmation number right away, I take the queue out. Is it the extra part that worries you, or the delay?",
      short: "In many cases I would: if a person waits on the screen for the answer, a direct call with a short timeout is simpler. But nobody waits here, and the partner is down most Sundays, so a Sunday order would fail, while a queue lets it wait. The price is one more part to watch. If the partner was not down this year, or users need the confirmation number at once, I drop the queue.",
      points: ["**When I would agree.** A person waiting for the answer gets a direct call with a short timeout.", "**Their facts.** Nobody waits for the result, and the partner is down most Sundays.", "**What the queue buys.** A Sunday order waits and goes through at night, instead of failing.", "**The price.** One more part to watch, and users see \"saved, on its way\", not \"done\".", "**What would change it.** No downtime this year, or the confirmation number needed right away."],
      basis: "sample",
      deep: [
        "**Two rejected options.** At Cresta, the interviewers of a technical task wanted to hear \"I looked at three options, here's why this one wins, here's why the other two don't\", says a recruiter [[cresta]]. Prepare that for the main choice of every practice design.",
        "**Decisions, not services.** A former AWS hiring manager turned down candidates who described every component and never a decision. Their advice: \"Don't list components. List decisions.\" [[djinn]]",
        "**No drawing.** One Amazon and one Google candidate report a design round without a diagram [[a_amazon2 p_google]]. Practice telling the flow in numbered steps: \"First the order is saved. Second it waits.\"",
        "**Hold a view, but not too tightly.** One recruiting lead told First Round that a dogmatic candidate is a warning sign for forward deployed work [[firstround]]. So say your choice, and say what would change it.",
        "**When you do not know.** \"I have not used that. I would check two things: its limit and what happens when it fails.\" That is a better answer than a guess."
      ],
      s: "accounts cresta djinn",
      own: "one time you changed your mind because of a fact, and one time you did not.",
      see: "se#t-change se#t-objections se#p-push incident#t-adv-trade incident#t-adv-hard"
    },
    {
      id: "graded",
      group: "round",
      imp: "more",
      title: "How they grade, and why people are turned down",
      why: "It rests on what employers publish. No employer that we found says how much each point counts or what is enough to pass. So the seven rows come from six employers. The first and the fourth are from a page for software engineers.",
      what: "They grade how you get to the design more than the design. Give each interviewer one sentence worth writing down.",
      terms: ["rubric", "coachability", "trade-off", "happy-path"],
      table: {
        head: ["They look for", "In an employer's words", "It sounds like this from you"],
        rows: [
          ["You solve the stated need", "Missing the requirements \"significantly lowers your chances of passing\" [[qualtrics]]", "\"Let me repeat the goal before I draw.\""],
          ["You ask useful questions", "\"Discovery Skills\" [[gitlabpanel]]", "\"What does a mistake cost you today?\""],
          ["Something works early", "\"Deliver a functioning idea first, then expand it afterwards\" [[palantir]]", "\"Version one covers one branch and ten fields.\""],
          ["You plan for failure", "\"Anticipate various production failure scenarios\" [[qualtrics]]", "\"If their API is down, orders wait here and nothing is lost.\""],
          ["You scope with care", "\"tell a one-off from a missing platform feature, and scope a build honestly\" [[cassi]]", "\"By Friday I can do this part. That part needs two weeks.\""],
          ["You think out loud", "\"communicate your reasoning\" [[openaiguide]]", "\"I am choosing between two things here.\""],
          ["You check your own work", "\"verification and communication\" [[workos]]", "\"This is how we know that the totals match.\""]
        ]
      },
      ex: {
        label: "Worked scenario: one prompt, two answers",
        code: "PROMPT  \"A furniture maker wants its dealers to see delivery dates.\"\n\nWEAK    \"I would put the dates in Postgres, add Redis for speed, use Kafka\n         for updates and Kubernetes so that it scales.\"\n         Four products. No user, no number, no failure.\n\nSTRONG  \"Dealers email about 300 times a day. They plan the next day with the\n         date, so an hour old is fine.\n         I fetch the factory's report every 15 minutes, keep the dates in one\n         table, and show a page with the time of the last update.\n         If the factory system is down, the page keeps the old dates and says so.\n         I looked at live events. The factory only offers a report, so no.\n         If dealers start to book trucks from this page, I would look again.\n         Success is fewer date emails. I would start with ten dealers.\"",
        note: "The strong answer uses fewer parts. It shows need, number, failure, choice and value."
      },
      breaks: [
        "**The value did not come through.** One Amazon candidate names this [[a_amzfde]]. End every design with one number that should move.",
        "**Too much background before the recommendation.** One Palantir candidate names this [[a_pal2]]. Say the recommendation first, then two reasons.",
        "**Too clever to explain.** A candidate for an infrastructure role over-engineered the design and ran out of time to explain it [[b_anthropic]]. Start with the smallest version.",
        "**The wrong audience.** A Datadog candidate gave a sales talk to a technical panel, after advice to do so, and ran over time [[p_datadog]]. Ask who is in the room and what they want to see.",
        "**The basics were gone under stress.** Keep the short questions fresh. They are in the topic on quick questions."
      ],
      checks: [
        "Treating pushback as an attack.",
        "A silent minute. Nobody can score what you do not say.",
        "Claiming experience that you do not have."
      ],
      next: [
        { q: "What would you do with more time?", a: "Name two real gaps and the order: \"First alerts, then the second region. I left both out because the pilot does not need them.\"" },
        { q: "How sure are you?", a: "Give a level and a test: \"Fairly sure about the queue. Not sure about the match rate. I would test it with 500 records.\"" },
        { q: "How would the test with 500 records work?", a: "I take 500 real records from both sides, run the match, and check a sample of 100 by hand. I count wrong matches and missed ones apart, because they cost different things." },
        { q: "The match rate is lower than you hoped. Then?", a: "I look at the misses for a pattern, such as a field typed in two ways. If a rule fixes it, I add the rule and test again. If not, the unclear ones go to a person, and I tell the customer how many that is each day." },
        { q: "Explain it to the finance director.", a: "\"Today your team retypes 200 orders a day. After this, they check 10. If the link breaks, nothing is lost. We try it in one warehouse first.\"" }
      ],
      q: "What does a good solution design look like to you?",
      a: "A good design solves the customer's real problem in the simplest way that will hold up. I check it with five questions. Does it match what they asked for, in their numbers? Can I explain it both to the person who pays and to the engineer who will run it? Do we know what happens when each part fails? Did we choose on purpose, and do we know what we gave up? And can we prove that it works, with a small pilot and one number to watch? A clever design that ignores the customer's limits is a bad design, even if every box is right. I would rather ship a plain version in three weeks that one team uses every day. Then we learn from it, and we add parts when the numbers say so.",
      short: "A good design solves the customer's real problem in the simplest way that will hold up. It matches their numbers, I can explain it to the person who pays and to the engineer who runs it, and we know what happens when each part fails. We chose on purpose and know what we gave up. A small pilot with one number to watch proves that it works.",
      points: ["**Their need, their numbers.** It matches what they asked for, in their numbers.", "**Two audiences.** I can explain it to the person who pays and to the engineer who runs it.", "**Failure planned.** We know what happens when each part fails.", "**A choice on purpose.** We know what we chose, and what we gave up.", "**Proof.** A small pilot and one number to watch show that it works."],
      basis: "sample",
      deep: [
        "**How a scorecard works.** GitLab's interviewers write pros and cons, can't see each other's scorecards, and vote on a scale from Strong Yes to Strong No [[gitlabscore]]. A friendly talk with nothing to write down doesn't help you.",
        "**\"Yes\" may not be enough.** One Databricks candidate reports three rounds of yes, no strong yes, and a rejection [[fastprep]]. The Cresta recruiter says that an unsure interviewer means no [[cresta]].",
        "**What is on the lists.** GitLab, Algolia, WorkOS and Ramp publish what they look for. Understanding the customer and explaining clearly are on all four lists. Scale is on none of these four [[gitlabpanel algolianext workos ramp]]. Qualtrics, which writes for software engineers, does grade it [[qualtrics]]. Diagrid names it, together with resilience and security, under \"Future production considerations\" [[diagrid]].",
        "**A bar to pass.** Ramp treats technical skill, system design included, as a bar to pass, and does not try to push it higher. It names drive first, as its best sign of how someone will do on the job, and also looks for care for the customer and clear communication [[ramp]].",
        "**One printed set of rows.** For its billing exercise, Cassi asks: are the totals right, is a second run safe, does each customer's data stay apart, is the scope honest, and is it clear [[cassi]]?",
        "**Score yourself.** After each practice run, give 1 to 4 points for: questions, the story of one record, a reason for each box, failures, the choice, plain words. Repeat the lowest line the next day.",
        "**Similar roles.** In a survey of 103 pre-sales managers, solution design scored 8.22 of 10 in importance, discovery 8.44 and demos 9.11 [[survey]]. For solutions engineers, the design has to end in something you can show.",
        "**What reports can't tell you.** People often guess why they were turned down. Only a part of our 49 rejected reports gives a reason, so read these as warnings, not as statistics [[accounts]]."
      ],
      s: "qualtrics palantir gitlabpanel cassi workos openaiguide ramp",
      own: "one design of yours that was simple on purpose.",
      see: "support#t-g-fail"
    }
  ]);
})();
