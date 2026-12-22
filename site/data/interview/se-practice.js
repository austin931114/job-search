// Solutions and forward deployed interview guide, part 6: practice questions, easy to hard. Original questions with short answers.
(function () {
  var G = window.INTERVIEW.se;
  G.practice = [
    {
      level: "easy",
      imp: "more",
      q: "What does a solutions engineer do, in one sentence that a relative would understand?",
      a: "They find out what a company needs, and show in a believable way that the product can do it, before the company buys."
    },
    {
      level: "easy",
      imp: "more",
      q: "And a forward deployed engineer?",
      a: "They work with one customer, often inside that customer's systems, and build what makes the product useful there."
    },
    {
      level: "easy",
      imp: "more",
      q: "Which round do managers of solutions engineers use most, after the interview with themselves?",
      a: "An interview with another senior manager (89%), then a panel (82%) and a demo exercise (81%). [[survey]]"
    },
    {
      level: "easy",
      imp: "more",
      q: "You get a product demo as a task. What is the first thing that you ask the recruiter?",
      a: "Who will be in the room, and may I choose the product? After that: how long, is there a brief, and may I ask questions before the day?"
    },
    {
      level: "easy",
      imp: "more",
      q: "How long should your answer to \"Tell me about yourself\" be?",
      a: "About 90 seconds. What you do, one result with a number, why this job. For other questions, three minutes is the limit. [[cresta]]"
    },
    {
      level: "easy",
      imp: "more",
      q: "What is an open question? Turn \"Do you have problems with your reports?\" into one.",
      a: "A question that can't be answered with yes or no. \"What happened the last time a report was late?\""
    },
    {
      level: "easy",
      imp: "more",
      q: "What does \"technical win\" mean?",
      a: "The people who judge the technology say that they would choose your product. The deal can still fail, because of money, timing or somebody else's no."
    },
    {
      level: "easy",
      imp: "more",
      q: "Name the three things that a proof of concept needs before it starts.",
      a: "Written tests for success, one named person who judges them, and an end date with a decision. [[kore1]]"
    },
    {
      level: "easy",
      imp: "more",
      q: "The customer asks for something that your product cannot do. What is the first word of your answer?",
      a: "\"No\", or \"Not today\". Then ask what they need it for. A long introduction sounds like hiding."
    },
    {
      level: "easy",
      imp: "less",
      q: "What are on-target earnings?",
      a: "Base pay plus the variable part that you get if the target is met in full. Common splits for solutions engineers are 70/30, 75/25 and 80/20. [[psc_pay]]"
    },
    {
      level: "easy",
      imp: "less",
      q: "What is the difference between a champion and a friendly contact?",
      a: "A champion has influence, gains something from your success, and speaks for you when you are not in the room. A friendly contact only likes you."
    },
    {
      level: "easy",
      imp: "more",
      q: "You may not use AI tools in one interview, and are expected to use them in the next. How do you know which is which?",
      a: "You ask, for every round. OpenAI, for example, says that the rule differs by interview and tells people to ask the recruiter if they are not sure. [[openai]]"
    },
    {
      level: "easy",
      imp: "more",
      q: "What are the two halves of a good \"I don't know\"?",
      a: "What you do know or expect, and how and when you will find out the rest."
    },
    {
      level: "easy",
      imp: "less",
      q: "What does Elastic's panel round contain, according to its own page?",
      a: "45 to 90 minutes with role-play and a product demonstration. It is meant to look like the real job. [[elastic]] Many employers use this form, so prepare for it even if the name is different."
    },
    {
      level: "medium",
      imp: "more",
      q: "In a role-play, the customer says: \"We lose a lot of time with this.\" Give three follow-up questions.",
      a: "\"How much time, in a normal week?\" \"Whose time is it?\" \"What would they do with it instead?\" The first gives a number, the second a person, the third the value."
    },
    {
      level: "medium",
      imp: "more",
      q: "Turn this into the first sentence of a demo: \"Our platform has a powerful real-time alerting engine.\"",
      a: "\"When a delivery is going to miss its slot, your dispatcher knows it 40 minutes before the customer does.\" A person, a moment and a number, and no feature name."
    },
    {
      level: "medium",
      imp: "more",
      q: "You have 25 minutes for a demo and five pains to cover. What do you do?",
      a: "Choose two, and say so. \"You named five things. I'll show the two that cost you the most, and I'll tell you in one sentence each how we'd handle the others.\" Then check that you chose the right two."
    },
    {
      level: "medium",
      imp: "more",
      q: "Write one test for success for a pilot of a tool that sorts support tickets.",
      a: "For example: \"On 200 tickets from last month, at least 180 go to the same team that your lead would have chosen, and no complaint about safety is sorted wrong.\" It has a sample, a number, a judge and one thing that must never happen."
    },
    {
      level: "medium",
      imp: "more",
      q: "What is wrong with this test for success: \"The users like the new tool\"?",
      a: "Nobody can say when it is reached. Which users, how many, and how would you see it? Better: \"8 of the 10 people in the pilot open it every working day of the third week.\""
    },
    {
      level: "medium",
      imp: "more",
      q: "You are asked for a story and nothing comes to mind. What do you say?",
      a: "\"Give me a moment to pick a good one.\" Ten seconds of silence are fine. Then take the nearest of your six stories, and say how it fits: \"This one is about a teammate and not a customer, but it is the same problem.\""
    },
    {
      level: "medium",
      imp: "more",
      q: "Join two lists: orders and payments. An order can have two payments. What goes wrong when you add up the order amounts afterwards?",
      a: "The order appears twice, so its amount counts twice. Add up the payments for each order first, and join after that. Then check: is the total before the join the same as after it?"
    },
    {
      level: "medium",
      imp: "more",
      q: "The file has two rows for the same customer with different phone numbers. Which one do you keep?",
      a: "Ask first. Newest wins is a common rule, but it needs a date that you can trust. Say your rule out loud, keep the other row in a separate list, and count how often it happens."
    },
    {
      level: "medium",
      imp: "more",
      q: "An API gives you 100 records per call, and there are 2,350. What does your code have to handle?",
      a: "24 calls, and the last one has 50 records. Stop when the API says that there is no next page, not after a fixed count. Wait and try again after a temporary error. Also decide what happens if a record is added while you read."
    },
    {
      level: "medium",
      imp: "more",
      q: "\"Why do you want to leave engineering for a customer job?\" What are the two halves of a believable answer?",
      a: "What draws you to it, with a real moment as proof. And what you give up, and why that is fine for you. With only the first half it sounds like a speech."
    },
    {
      level: "medium",
      imp: "less",
      q: "The recruiter says: \"I'm not technical, so keep it simple. What did you build?\" Give your answer in two sentences.",
      a: "For example: \"Our support people needed six minutes to find an answer, and now they need two. I built the search that shows them the right page, and I sat next to them until it worked for them.\" No tool names."
    },
    {
      level: "medium",
      imp: "less",
      q: "A competitor comes up in the call. Which three sentences do you never say?",
      a: "\"They're terrible at that.\" \"I don't know them.\" \"We do everything they do.\" The first makes you small, the second makes you look unprepared, and the third invites a list."
    },
    {
      level: "medium",
      imp: "less",
      q: "Palantir says that its interview process is personal to each candidate. What does that change in how you prepare?",
      a: "You can't copy somebody else's list of rounds. Its page says that the number and the format depend on your skills and the role. [[pal_hired]] So prepare the skills (a vague problem, code, learning, stories), and ask the recruiter which rounds you will get."
    },
    {
      level: "medium",
      imp: "less",
      q: "A take-home says \"about four hours\". You need ten to finish it. What do you do?",
      a: "Stop near four, hand in what runs, and write down what you left out and what you would do next. If you did use more time, say so. They compare people, and they plan with your estimate later."
    },
    {
      level: "medium",
      imp: "more",
      q: "Your friend's advice is: \"Learn 100 algorithm puzzles for a solutions engineer job.\" Is that a good plan?",
      a: "Mostly not. Live coding is in 1 of 25 solutions architect reports and in 13 of 44 forward deployed ones, and much of that is practical code. [[tally]] Ask what the coding round is. If it is a puzzle test, practice for that. If not, clean messy data."
    },
    {
      level: "medium",
      imp: "less",
      q: "Someone offers you a practice run before the final demo. You feel ready. Do you take it?",
      a: "Yes. You learn what they care about, and you show that you can use advice. One company saw a \"no\" as a warning sign. [[pslc]] Then change something visible, so that they notice it in the real one."
    },
    {
      level: "medium",
      imp: "less",
      q: "How much of a \"hiring manager\" hour should you talk?",
      a: "About half, in short parts. Answer in two or three minutes, then let them ask. If you hear yourself for five minutes, stop and say, \"Shall I go on, or is there something else that you'd like to know?\""
    },
    {
      level: "hard",
      imp: "more",
      q: "A museum says: \"We're full on Sundays and empty on Tuesdays.\" Name the person, the number, and a first version for two weeks.",
      a: "Person: the one who plans staff and opening hours. Number: visitors on Tuesdays, or the share of Sunday visitors who turn back at the door. First version: ask 200 Sunday visitors one question at the door, \"Could you have come on a weekday, and what would it take?\" It needs no software, and it tells you if a price, the hours or schools are the way in."
    },
    {
      level: "hard",
      imp: "more",
      q: "The customer wants \"99% accuracy\" from an AI assistant. How do you answer?",
      a: "\"Let's say what counts as a mistake first.\" Then sort the questions: for which is a mistake annoying, and for which is it expensive? Set a bar for each group, and measure on real questions. With 40 questions you can't prove 99%, even if all 40 are right. And for the expensive group, a rule or a person makes the final check."
    },
    {
      level: "hard",
      imp: "more",
      q: "In a 40-question test, version A gets 30 right and version B gets 33. The customer wants to switch to B today. What do you say?",
      a: "Look at the questions where the two differ. Say B fixes 5 and breaks 2. Seven questions are too few to be sure that B is better. Read the two that broke. If they are harmless, trying B with a small group is fine. If one is about money, wait. Then add more questions."
    },
    {
      level: "hard",
      imp: "more",
      q: "You find out in the demo that the person who asked for it is not the one with the problem. What do you do?",
      a: "Ask them on the spot: \"Who would use this every day? Could we get that person for five minutes, or could you answer as if you were them?\" Then shorten the demo. Your next step is a call with the real user, not another demo."
    },
    {
      level: "hard",
      imp: "more",
      q: "Two weeks before the end of the quarter, the account executive wants you to say that a feature is \"nearly ready\". It is not. What do you say to them?",
      a: "\"I can't say that. If they buy because of it, we lose them in spring, and we both lose the renewal. I can say what works today, and offer a way around it. If they still need the feature, let's put the true date in writing and let them choose.\" Offer help with the deal in the same breath."
    },
    {
      level: "hard",
      imp: "more",
      q: "A job that runs every night suddenly takes three hours and not twenty minutes. The customer is on the phone. Give your first four questions.",
      a: "\"Since when, exactly?\" \"What changed that day: data, code or settings?\" \"Is one step slow, or all of them?\" \"What do you need by when this morning?\" The last one decides if you first find a way around it, and only then the cause."
    },
    {
      level: "hard",
      imp: "less",
      q: "The interviewer plays a customer who says yes to everything. Why is that a hard case?",
      a: "Because nothing is tested. Ask questions that a polite person can't answer with yes: \"What would stop you?\", \"Who will be against it?\", \"What happens if you do nothing?\" If there is still no problem and no date, say kindly that this may not be the right time."
    },
    {
      level: "hard",
      imp: "more",
      q: "You have ten minutes left in a design round, and the interviewer says, \"Your budget is half of that.\" What do you change first?",
      a: "Ask what must stay. Then cut what costs most and matters least. That is often live data where hourly is enough, or a second region, or keeping everything for ever. Say what the customer loses with each cut. Don't make every part a bit smaller, because then nothing works well."
    },
    {
      level: "hard",
      imp: "less",
      q: "You read on a prep site that \"40% of people pass this round\". How much is that worth?",
      a: "Nothing, unless it says where the number comes from. No employer publishes one, and a site that checked such claims found no source. [[fde_decomp]] For facts about a process, trust the employer's page first, then several candidate reports, then guides that name their sources. [[aced_fde fdeprep]]"
    },
    {
      level: "hard",
      imp: "less",
      q: "You must show the value of your product in five minutes, before the demo itself. What is the structure?",
      a: "The problem in their words, what it costs them, what changes with the product, and one proof from a similar customer. Then the question, \"Is this the right problem?\" A pre-sales community suggests three to five minutes for this part, and then a demo of 15 to 20. [[psc_best]]"
    },
    {
      level: "hard",
      imp: "less",
      q: "The final round at Talkdesk is called \"Challenge/Panel\". You don't know more than that. How do you prepare?",
      a: "Ask for the form, the length and the people. The page says only that many roles include a challenge or a panel. [[talkdesk]] Until you hear more, prepare one demo of 15 minutes and one project talk of ten. Those two cover most forms of it."
    },
    {
      level: "hard",
      imp: "more",
      q: "After your take-home, they say: \"We'd have done it differently.\" What do you say?",
      a: "\"I'd like to hear how.\" Then listen for what their way is better at. Say what you saw the same way, and what you didn't know. If you still prefer yours for this case, give one reason and the price of it. They are testing how it feels to work with you on a Tuesday."
    },
    {
      level: "hard",
      imp: "more",
      q: "You have done data and AI work, and no pre-sales. Write the two sentences that you say before they ask.",
      a: "For example: \"I haven't carried a sales target or run a deal. What I have done is [the closest thing: showing work to users, choosing a tool with a team, running a test], and since [month] I've given [number] practice demos to people who said no.\" The gap, the proof, and what you're doing about it."
    }
  ];
})();
