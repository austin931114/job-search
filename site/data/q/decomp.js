// Quiz questions, primary topic Vague problems, broken down. Original practice questions written from the source in s.
// Fields: see demo.js. None is an employer's interview question.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dec-01",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A ski resort says: \"The lines at our lifts are too long. Fix it.\" What is the best first answer?",
    "o": [
      "\"I'd put a camera at every lift, and a large screen in the valley that shows the waiting times.\"",
      "\"How many lifts, guests, employees and computer systems do you have, and what is the budget?\"",
      "\"So guests wait too long. Is it all day, or only at some hours? And what does it cost you?\"",
      "\"Please send me all the data that you have. I'll look for patterns, and then I'll come back to you.\""
    ],
    "a": [
      2
    ],
    "e": "Say the problem back, and ask the one or two things that decide where to look. Palantir describes its open questions as problems with several possible solutions, each with its own trade-offs. If you name the first solution at once, you never find out if it fits.",
    "w": [
      "This solves a problem that nobody has described yet. Perhaps only one lift is full, for one hour a day.",
      "Five questions without a direction. The answers don't help you to choose anything.",
      "",
      "Without a question, a pile of data tells you nothing."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:dec-01"
    ]
  },
  {
    "id": "dec-02",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A chain of hardware stores says: \"We need a chatbot on our website.\" How do you start?",
    "o": [
      "\"What can't your customers do on the website today? What do they ask you on the phone?\"",
      "\"Which chatbots do you like on other websites? Then I know what style you have in mind.\"",
      "\"Should it run on your own servers or in the cloud? That decides nearly everything else.\"",
      "\"No problem. We can have a first chatbot on your website within two weeks, and improve it later.\""
    ],
    "a": [
      0
    ],
    "e": "The customer brought a solution and not a problem. The UK government's service manual tells teams to question a solution like this, and to turn it into a problem to be solved, before they start their research. It also says to agree on what is not part of the problem.",
    "w": [
      "",
      "This makes the solution prettier, before anyone knows what it is for.",
      "A good question for later. It doesn't show what is missing today.",
      "Fast, and maybe useless. You promised something before you knew the problem."
    ],
    "s": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
    "from": [
      "se-fde:dec-02"
    ]
  },
  {
    "id": "dec-03",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "For the ski resort with the long lines, you plan a first version for two weeks. Which number tells you best if it worked?",
    "o": [
      "How satisfied the guests say they are in the big survey at the end of the season",
      "Minutes in line at the three busiest lifts, on Saturdays from 10 to 12, counted in the same way",
      "How many guests opened the page with the waiting times",
      "What the resort earned this winter, compared with the same weeks of last winter"
    ],
    "a": [
      1
    ],
    "e": "A good number belongs to the purpose, moves within the time that you have, and can be measured by somebody next week. The waiting time at the busy hour does all three. Write down its value before you start. Without that, you can't show a change.",
    "w": [
      "It comes too late, and many other things change it too.",
      "",
      "This counts how many people look at the page. They may look, and still wait.",
      "Snow, prices and holidays change it far more than your two weeks do."
    ],
    "s": "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
    "from": [
      "se-fde:dec-03"
    ]
  },
  {
    "id": "dec-04",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A tool rental company says: \"Our broken tools take too long to come back.\" You drew the steps together with them. Where do you look first?",
    "x": "A drill on its way back to the shelf\n\nStep                  Work      Waiting before it\nReturn desk            5 min    none\nCheck by a mechanic   15 min    2 days\nOrder a spare part    10 min    1 day\nRepair                40 min    6 days, until the part comes\nCleaning              10 min    half a day",
    "o": [
      "At the repair itself, because it is the longest piece of work in the whole process",
      "At the check, because it comes early and holds up everything that follows",
      "At all five steps a little, so that everybody gets some help and nobody feels left out",
      "At the six days before the repair, when the drill waits for its part"
    ],
    "a": [
      3
    ],
    "e": "The work adds up to 80 minutes, and the waiting to nine and a half days. Six of those days are the wait for a part. If the repair took half as long, you would save 20 minutes. So ask which parts are missing most often, and if they could lie on a shelf. DORA's guide to mapping the steps of a process asks you to write down the waiting times and the handoffs for the same reason.",
    "w": [
      "It is 40 minutes of work, next to six days of waiting.",
      "Two days are worth a look, but six days come first.",
      "If you spread two weeks over five steps, the customer notices nothing.",
      ""
    ],
    "s": "https://dora.dev/guides/value-stream-management/",
    "from": [
      "se-fde:dec-04"
    ]
  },
  {
    "id": "dec-05",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A hotel group says: \"Guests write to us in nine languages, and we answer too late.\" A message waits about ten hours. For most of that time it lies unread in one shared inbox. What is the best first version for two weeks?",
    "o": [
      "A chatbot that answers every guest in all nine languages, day and night, without any waiting time",
      "Each new message is sorted by language, topic and urgency, and goes to the right person",
      "A dashboard that shows the average answer time of each hotel, updated every hour of the day",
      "A new app for guests, with a chat window, a list of common questions and a map of the hotel"
    ],
    "a": [
      1
    ],
    "e": "The time is lost before anybody reads the message, so this is the step to fix. Staff still write the answers, so nothing wrong reaches a guest, and sorting is easy to check. Anthropic gives the same advice for AI systems: find the simplest solution possible, and make it more complex only when that is needed. Drafts for the most common questions can come next.",
    "w": [
      "Maybe later. In two weeks, nobody can check answers in nine languages.",
      "",
      "It shows the problem that they have already told you about.",
      "It adds one more place where messages wait."
    ],
    "s": "https://www.anthropic.com/research/building-effective-agents",
    "from": [
      "se-fde:dec-05"
    ]
  },
  {
    "id": "dec-06",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Halfway through your answer about the ski resort, the interviewer adds: \"By the way, the counters at the lifts send their data only once a day.\" What do you do?",
    "o": [
      "Say that nobody can solve this exercise with data that comes once a day",
      "Go on with your plan, and mention the problem at the end as something to solve later",
      "Say what stays, what no longer works, and what you would do now with numbers from the day before",
      "Start again from the beginning, with a new plan"
    ],
    "a": [
      2
    ],
    "e": "For example: \"The goal and the user stay the same. The live screen is gone. With yesterday's numbers I can still plan tomorrow's staff, so that comes first.\" New facts in the middle are often planned. A former hiring manager at AWS describes doing this on purpose. They want to see if you can keep what is still good.",
    "w": [
      "Real customers tell you such things every week.",
      "Everything you say from now on stands on a fact that is no longer true.",
      "",
      "You lose time, and you show that you can't tell what is still good."
    ],
    "s": "https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o",
    "from": [
      "se-fde:dec-06"
    ]
  },
  {
    "id": "dec-07",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "You ask how long guests wait at the lifts today. The answer: \"Nobody has ever measured it.\" What is the best next step?",
    "o": [
      "Let two people count at one lift on one Saturday, with a watch and a sheet of paper",
      "Choose another problem of this customer, one that already has good data",
      "Take the average waiting time of other resorts from the internet",
      "Build the system first, because it will measure all waiting times by itself from the first day on"
    ],
    "a": [
      0
    ],
    "e": "You need a number from before, or nobody will believe the number from after. One Saturday by hand is cheap, and it shows if the problem is as big as they say. If it is, count at all three lifts on two or three Saturdays, because snow and holidays change the lines too. GitLab asks for the same before a proof of value: a baseline, a target, and where the evidence comes from.",
    "w": [
      "",
      "Missing data is normal. The problem is still there.",
      "Other resorts have other lifts and other guests. Their number can't show your change.",
      "Then your very first number already contains your change."
    ],
    "s": "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/",
    "from": [
      "se-fde:dec-07"
    ]
  },
  {
    "id": "dec-08",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "You have 45 minutes for an open problem. After 25 minutes, you are still asking how things work today. What now?",
    "o": [
      "Go on until everything is clear, because a solution without all the facts is worth nothing",
      "Ask the interviewer for another 20 minutes, because the problem is so large",
      "Leave the rest out, and list ten ideas as fast as you can",
      "Sum up in one sentence, name one assumption, pick one step, and describe a first version"
    ],
    "a": [
      3
    ],
    "e": "You will never know everything, and they know that. Say it openly: \"I'll assume that the mornings are the problem. If that's wrong, step two changes.\" Palantir tells people to be pragmatic, to arrive at some concrete approach, and to deliver a working idea first and expand it afterwards.",
    "w": [
      "Then the time is over, and there is no idea on the table.",
      "The time is part of the task. A customer meeting also ends.",
      "Ten loose ideas show less than one that is thought through.",
      ""
    ],
    "s": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:dec-08"
    ]
  },
  {
    "id": "dec-09",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "You said that the lines are a weekend problem. The interviewer asks: \"Are you sure that it's the weekend?\" What is this, most likely?",
    "o": [
      "A trick to make you nervous. Stay with your answer, and go on",
      "A hint. Stop and check it: \"Good point. What do the numbers say for the other days?\"",
      "A sign that you have already failed, so it no longer matters what you say",
      "A question about your wording. Say the same sentence again, a bit more slowly and a bit louder"
    ],
    "a": [
      1
    ],
    "e": "People in this round want to see how you work with others. Palantir's page tells you to talk through your approach, to ask questions if you need to, and not to be afraid to engage with your interviewer. A question like this one is usually an offer. Take it, and say what it changes.",
    "w": [
      "You may be right. But checking costs ten seconds.",
      "",
      "If they had given up on you, they would not help you.",
      "Your words were clear. The doubt is about the fact."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/",
    "from": [
      "se-fde:dec-09"
    ]
  },
  {
    "id": "dec-10",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A driving school wants fewer empty lessons. You have two weeks. Which assumption do you test first?",
    "x": "Plan: students get a message two days before the lesson,\nand can move it with one tap.\n\nAssumption                        How sure   If it is wrong\nA  We can send messages           high       use another tool\nB  The text sounds friendly       medium     change the text\nC  Students answer the message    low        the plan does nothing\nD  Teachers like the new list     medium     show it to them again",
    "o": [
      "A, because nothing else in the plan can work if you can't send messages",
      "B, because it is the easiest one to test",
      "C, because you are least sure of it, and the plan falls without it",
      "D, because teachers work with the list every day"
    ],
    "a": [
      2
    ],
    "e": "Start with the one that you are least sure of and that would break the plan. The UK government's service manual calls these your riskiest assumptions, and says to do the minimum that you need to test them. Here that means: write 50 messages by hand this week, and count the answers.",
    "w": [
      "You are quite sure of this one, and there are other tools.",
      "Easy to test and easy to change. So it can wait.",
      "",
      "Worth asking them, but the plan survives if they don't like it at first."
    ],
    "s": "https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works",
    "from": [
      "se-fde:dec-10"
    ]
  },
  {
    "id": "dec-11",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "After your two weeks at the ski resort, the lines are 20% shorter. It also snowed less than before. How could you have known if your change was the reason?",
    "o": [
      "By asking the guests if they liked the new system",
      "By waiting until the end of the season, so that you have many more days to compare with each other",
      "By counting before and after, also at three lifts in another valley that stay the same",
      "By comparing your two weeks with the same two weeks of last year, lift by lift and hour by hour"
    ],
    "a": [
      2
    ],
    "e": "A simple before and after can't rule out that something else caused the change. If a similar group stays as it was, you see what would have happened anyway. The UK government's guide calls this a controlled before-and-after study. The other lifts must be far enough away. If your sign sends guests from lift A to lift B, the line at B changes because of you, and B is no longer a fair comparison.",
    "w": [
      "They can like it, and still wait as long as before.",
      "More numbers with the same problem. The weather stays mixed in.",
      "",
      "Better than nothing. But last year had other snow and other holidays."
    ],
    "s": "https://www.gov.uk/guidance/before-and-after-study-comparative-studies",
    "from": [
      "se-fde:dec-11"
    ]
  },
  {
    "id": "dec-12",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "For the driving school you suggest text messages. The interviewer asks: \"Why not an app?\" Which answer is best?",
    "o": [
      "\"An app is a bad idea. Nobody installs apps any more, they cost a lot of money, and the stores take weeks to allow every new version.\"",
      "\"Messages reach every student next week, and cost little. An app could show free lessons too. For a later step, I'd think again.\"",
      "\"You're right, an app is better. Then let's build the app, and leave the messages out.\"",
      "\"We could do both at the same time, so that every student can choose what they like.\""
    ],
    "a": [
      1
    ],
    "e": "Say what each one is good at, which one you take for this goal, and what would change your mind. Palantir asks for this: name the alternatives and the trade-offs, and still arrive at a concrete approach.",
    "w": [
      "A general opinion. It weighs nothing for this customer.",
      "",
      "You gave up your plan without a reason. They wanted to hear you weigh the two.",
      "This avoids the choice, and it is twice the work."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:dec-12"
    ]
  },
  {
    "id": "dec-13",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Two minutes are left in the round about the ski resort. What do you say last?",
    "o": [
      "\"There are many more things that one could do here, such as cameras, other prices, a new lift or an app.\"",
      "\"I'd need a lot more information from them before I could say anything definite about this problem.\"",
      "\"That was all from my side. How did I do, and what would have been the right answer to this problem?\"",
      "\"For guests at three lifts: count first, then one sign. Nobody may follow it, so we test that.\""
    ],
    "a": [
      3
    ],
    "e": "This is the last thing that they hear from you. Name the user, the first version, the biggest risk and the next step, in two or three sentences. It also shows that you can sum up a messy hour for a customer.",
    "w": [
      "It opens everything again, and it sounds as if you had no plan.",
      "You had 45 minutes, and this sounds as if nothing had come out of them.",
      "They won't tell you, and you gave away your summary.",
      ""
    ],
    "s": "https://fdeprep.dev/decomposition-interview",
    "from": [
      "se-fde:dec-13"
    ]
  },
  {
    "id": "dec-14",
    "t": "decomp",
    "topics": [
      "decomp"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "A customer has three problems, and an hour of work costs 40 dollars. Which problem costs the most in a year?",
    "x": "A   400 cases a month,  5 minutes of work each\nB    30 cases a month,  4 hours of work each\nC     2 cases a year,   50,000 dollars of damage each",
    "o": [
      "A, because 400 cases a month are far more than the other two have",
      "B, because 120 hours of work a month add up to more than the rest",
      "C, because 2 cases a year cost more than A or B does",
      "All three cost about the same, if you add everything up"
    ],
    "a": [
      2
    ],
    "e": "A is about 33 hours a month, or 16,000 dollars a year. B is 120 hours a month, or 57,600 dollars a year. C is 100,000 dollars a year. So the rare one is the largest here. Do this out loud in the round. Then ask the second question: which of these could we really make smaller?",
    "w": [
      "Often, but tiny: about 16,000 dollars a year.",
      "57,600 dollars a year. More than A, and less than C.",
      "",
      "They are 16,000, 57,600 and 100,000 dollars a year."
    ],
    "s": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
    "from": [
      "se-fde:dec-14"
    ]
  }
]);
