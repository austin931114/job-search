// Quiz questions, primary topic Working with customers. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log, a table or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "sp-01",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer's case will take you several hours. The first reply is due in 20 minutes. What do you send?",
  "o": [
   "What you understood, what you check now, and when you write again",
   "Nothing yet, because an incomplete answer looks worse than a late one",
   "\"We are looking into it.\"",
   "A long list of all possible causes"
  ],
  "a": [
   0
  ],
  "e": "A first reply doesn't have to solve the problem. It shows that you understood it, and it names the next step and a time. If you understood something wrong, the customer can correct you now, and not hours later.",
  "w": [
   "",
   "Silence looks worst of all. The customer doesn't know whether anyone is working on it.",
   "That shows neither that you understood the problem nor when the next news comes.",
   "It moves the work to the customer and hides what you will do."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-on-tickets/",
  "from": [
   "support-reports:sp-01"
  ]
 },
 {
  "id": "sp-02",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "In a mock call, the interviewer plays a customer: \"This is the third person I have to explain this to!\" What is the best way to begin?",
  "o": [
   "\"I'm sorry. Checkout has failed since 9:00, I see. Is that still so?\"",
   "\"Please calm down. I can only help you if you speak to me politely.\"",
   "\"The others should have written better notes. I'll tell their manager.\"",
   "\"Let's start from the beginning. Can you describe the problem to me?\""
  ],
  "a": [
   0
  ],
  "e": "One sentence for the trouble, then show that you know the case, then one question that moves things on. Interviewers use this exercise to see whether you stay calm and take the lead. After the call, sum up what you do next and when.",
  "w": [
   "",
   "Telling someone to calm down makes most people angrier.",
   "Blaming colleagues doesn't help the customer, and it looks bad.",
   "That is the fourth time they have to explain it."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-on-tickets/",
  "from": [
   "support-reports:sp-02"
  ]
 },
 {
  "id": "sp-03",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The interviewer asks: \"You can write code. Why do you want to work in support and not in development?\" Which kind of answer works best?",
  "o": [
   "What you like about helping people, with one real example",
   "\"It's a good way to get into the company and move on from there.\"",
   "\"Development interviews are too hard.\"",
   "\"I like both, so I don't mind.\""
  ],
  "a": [
   0
  ],
  "e": "Employers ask this because the job means talking to people every day. Say what draws you: many different problems, finding the cause, and hearing that it works again. Then prove it with one short story. Don't talk badly about development.",
  "w": [
   "",
   "It says that you will leave as soon as you can.",
   "It makes support your second choice.",
   "It gives no reason to choose you."
  ],
  "s": "https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/",
  "from": [
   "support-reports:sp-03"
  ]
 },
 {
  "id": "sp-04",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A shop owner asks why some visitors still see the old website after the move. Which explanation fits a person without technical knowledge?",
  "o": [
   "\"Some computers still use an old phone book. By noon tomorrow all have the new one.\"",
   "\"The TTL of your A record was 86,400 seconds, so resolvers still serve the cached answer.\"",
   "\"It's complicated. Please just wait.\"",
   "\"Your visitors should clear their DNS cache.\""
  ],
  "a": [
   0
  ],
  "e": "Use one picture from daily life, say what it means for them, and give a time. Then ask whether that answers the question. Practise this: explain the same topic in two minutes to an engineer, and then to someone in your family.",
  "w": [
   "",
   "It's correct, but the shop owner knows none of these words.",
   "It sounds as if you were hiding something, and it gives no time.",
   "The owner can't reach every visitor, and the copies are mostly not on the visitors' computers."
  ],
  "s": "https://aws.amazon.com/blogs/training-and-certification/landing-your-early-cloud-career-role-blog-3-sharpening-your-presentation-skills/",
  "from": [
   "support-reports:sp-04"
  ]
 },
 {
  "id": "sp-05",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The interviewer asks about a tool you have never used. What do you do?",
  "o": [
   "Say so, and name the closest thing you do know",
   "Guess, and sound sure",
   "Say \"I don't know\" and wait",
   "Explain at length that you were going to learn it soon"
  ],
  "a": [
   0
  ],
  "e": "Many interviewers ask further and further until you reach your limit, so reaching it is normal. For example: \"I haven't used Kinesis. I know Kafka, which also splits a stream into parts. Is that close?\" Then follow where the interviewer leads.",
  "w": [
   "",
   "A wrong answer that sounds sure is worse than \"I don't know\". In this job it could break a customer's system.",
   "It's honest, but the interviewer learns nothing about how you think.",
   "It takes time and shows nothing. AWS's own advice warns against it."
  ],
  "s": "https://aws.amazon.com/blogs/training-and-certification/landing-your-early-cloud-career-role-blog-3-sharpening-your-presentation-skills/",
  "from": [
   "support-reports:sp-05"
  ]
 },
 {
  "id": "sp-06",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer writes: \"The app doesn't work.\" You can ask one question first. Which one tells you the most?",
  "o": [
   "\"Does it fail for everybody, or only for some?\"",
   "\"Have you tried to restart it?\"",
   "\"Which version of the app is it?\"",
   "\"Can you send us all the logs of the last seven days?\""
  ],
  "a": [
   0
  ],
  "e": "The answer cuts the problem in half: \"everybody\" points to the server side or to a change, \"some\" points to what these people have in common. Next: since when, what changed, what exactly do they see. In an interview, ask such questions before you name a cause.",
  "w": [
   "",
   "It may hide the cause, and you still don't know what is wrong.",
   "It's useful later. It doesn't show where to look.",
   "Logs of what? You would search through a week without a direction."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-06"
  ]
 },
 {
  "id": "sp-07",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A release went out at 14:00. Since 14:10 the shop has failed for all customers. You don't know why yet. What comes first?",
  "o": [
   "Go back to the last version, and keep the logs from the failure",
   "Find the cause first, so that you fix the right thing and not a symptom",
   "Restart all servers and wait",
   "Write a report about the release"
  ],
  "a": [
   0
  ],
  "e": "First make it work, then find out why. Google's book on running services says it like this: stopping the bleeding comes first, but save evidence such as logs. In an interview, say both parts aloud, because leaving out the second one is a common gap.",
  "w": [
   "",
   "Every minute of searching costs the customers money. The cause can wait.",
   "The new version starts again with the same problem, and a restart can destroy evidence.",
   "That comes when the shop works again."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-07"
  ]
 },
 {
  "id": "sp-08",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A process hangs, and a restart will bring the service back. You have one minute before you restart. What do you save?",
  "o": [
   "The last logs, the process state and the open connections",
   "A full copy of the disk, so that nothing at all gets lost",
   "Nothing, because the restart solves the problem",
   "The list of installed programs"
  ],
  "a": [
   0
  ],
  "e": "Save what the restart destroys. For example, send `ps auxf`, `ss -tnp` and the last lines of the log to a file. For Java, add `jstack`. Write down the time with its time zone. If this happens often, make a small script for it.",
  "w": [
   "",
   "That takes far longer than a minute.",
   "It solves it for today. Without evidence you will be here again next week.",
   "It's still there after the restart."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-08"
  ]
 },
 {
  "id": "sp-09",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You pass a case to the engineering team. Which note helps them most?",
  "o": [
   "What fails since when, how to repeat it, a request ID, and what you ruled out",
   "\"The customer says it's broken. Please check urgently.\"",
   "All 60 messages of the case, so that they can read every detail themselves",
   "Your best guess about the cause, so that they can start with the repair at once"
  ],
  "a": [
   0
  ],
  "e": "A good note lets a stranger start at once. Facts first, then what you tested and what came out, then your idea. If the problem can be shown with one command, put that command at the top.",
  "w": [
   "",
   "They would have to ask you for everything.",
   "The facts are in there, but somebody has to find them first.",
   "A guess can send them the wrong way. Give the facts first, and mark the guess as a guess."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-09"
  ]
 },
 {
  "id": "sp-10",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer's upload fails every time. The same upload works for you. What do you do next?",
  "o": [
   "Compare your try with theirs, one difference at a time",
   "Close the case, because it works",
   "Ask the customer to try again tomorrow",
   "Pass it to engineering at once, because it can't be repeated"
  ],
  "a": [
   0
  ],
  "e": "\"Works here, fails there\" means that one difference matters. Change one thing at a time: your account with their file, then their account with your file. Ask for the exact time and a HAR file or a request ID, so that you can find their try in the logs.",
  "w": [
   "",
   "It doesn't work for the customer.",
   "It fails every time, so waiting changes nothing.",
   "They can't make it happen either, and they will ask the same questions."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-10"
  ]
 },
 {
  "id": "sp-11",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Errors rose at 14:05. A release went out at 14:00. How do you test whether the release is the cause?",
  "o": [
   "Compare the errors on servers with the new and the old version",
   "There's no need to test it, because the times fit well enough",
   "Ask the developers whether the release was tested",
   "Wait for an hour, and see whether the errors stop by themselves"
  ],
  "a": [
   0
  ],
  "e": "Two things at the same time are a clue, not proof. Look for a test that gives a different result if you are wrong. If the servers with the old version have the same errors, the release is probably not the cause, unless it changed something that they share, such as the database. If all customers are down, go back first and test later.",
  "w": [
   "",
   "It's a good suspicion, but other things can start at 14:05 too, such as a scheduled job.",
   "They will say yes. That doesn't answer the question.",
   "If they stop, you still don't know why."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:sp-11"
  ]
 },
 {
  "id": "sp-12",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "You promised an update at 15:00. It's 14:55, and you have found nothing new. What do you do?",
  "o": [
   "Write on time: what you ruled out, and when you write next",
   "Wait until you have good news, because bad news upsets people",
   "Write \"no news\"",
   "Ask the customer to be patient"
  ],
  "a": [
   0
  ],
  "e": "What you have ruled out is news too: \"It isn't the database. We are now checking the network between A and B. Next update at 16:00.\" Agree with the customer how often they want to hear from you.",
  "w": [
   "",
   "The customer sees only that you broke a promise.",
   "It gives no reason to trust that someone is working on it.",
   "That puts the burden on the customer."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-on-tickets/",
  "from": [
   "support-reports:sp-12"
  ]
 },
 {
  "id": "sp-13",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The customer's manager asks: \"When will it be fixed?\" You don't know the cause yet. What do you answer?",
  "o": [
   "\"I can't say yet. I'll write to you by 15:30 with the next result.\"",
   "\"In about an hour, I think. Our engineers are very good at such things.\"",
   "\"I don't know.\"",
   "\"That depends on the engineers. I only pass the information on.\""
  ],
  "a": [
   0
  ],
  "e": "Never invent a time for the repair. Give a time that you control: the next update. If there is a way around the problem, offer it now, because it often helps more than a date.",
  "w": [
   "",
   "If it takes longer, you lose their trust. They may also tell their own customers.",
   "It's true, but it leaves them with nothing to plan with.",
   "It sounds as if nobody were in charge."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-on-tickets/",
  "from": [
   "support-reports:sp-13"
  ]
 },
 {
  "id": "sp-14",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Your fix works in your test. What do you do before you close the case?",
  "o": [
   "Ask the customer to confirm it, and sum up the case",
   "Close it at once, because your own test has proved the fix",
   "Close it and wait for a complaint",
   "Leave it open for a month, to be safe"
  ],
  "a": [
   0
  ],
  "e": "The case is solved when it works for the customer. A short summary helps the customer's team, and it helps the colleague who gets the same case next month. If the same question comes up often, write an article.",
  "w": [
   "",
   "Your test isn't the customer's system. If it still fails there, they have to begin again.",
   "Then the customer does your checking.",
   "Agree on a time instead, such as \"I'll close this on Friday if all is well\"."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-on-tickets/",
  "from": [
   "support-reports:sp-14"
  ]
 },
 {
  "id": "sp-15",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You tell a story in an Amazon interview. Which sentence is the strongest?",
  "o": [
   "\"I compared both exports, found 312 missing orders, and wrote a daily check.\"",
   "\"We worked hard on the quality of our data, and it improved a lot.\"",
   "\"My team was very happy with the result.\"",
   "\"Usually I would compare the exports in such a case and then report the gaps.\""
  ],
  "a": [
   0
  ],
  "e": "Amazon's own guide asks for \"I\" and not \"we\", for numbers, and for what you learned. Two or three minutes per story are enough. Expect questions behind it: why this way, what else you tried, what you would do differently.",
  "w": [
   "",
   "It doesn't say what you did, or how much better it got.",
   "It's nice, but nobody can check it.",
   "It's about what you would do. They ask for what you did."
  ],
  "s": "https://www.aboutamazon.com/news/workplace/amazon-interview-guide",
  "from": [
   "support-reports:sp-15"
  ]
 },
 {
  "id": "sp-16",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "In a live exercise on a broken server, you can't remember the right option of a command. What do you do?",
  "o": [
   "Say what you need, and look it up with `man`",
   "Try options until one works",
   "Skip this step without a word",
   "Say that you would normally know it, and wait for help"
  ],
  "a": [
   0
  ],
  "e": "GitLab, for one, writes that you may search the web during its technical interview, and that knowing how to find an answer matters as much as knowing it. Ask for the rules at the start. And talk all the time: what you expect, what you see, what you try next.",
  "w": [
   "",
   "On a live system that is dangerous, and it looks like guessing.",
   "The interviewer can't see that you know what is missing.",
   "That doesn't move you on."
  ],
  "s": "https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/",
  "from": [
   "support-reports:sp-16"
  ]
 },
 {
  "id": "sp-17",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "An employer sends you a take-home task with customer emails and a small script. What do you do last, before you send it back?",
  "o": [
   "Run the script once more, and read the emails aloud",
   "Add more features to the script",
   "Make the emails longer, to show how much you know about it",
   "Send it as fast as possible, to show interest"
  ],
  "a": [
   0
  ],
  "e": "GitLab's page names these points: check that your scripts run, read your text again for errors, write in your own words, and name your sources. Also check that every question has an answer.",
  "w": [
   "",
   "Extra parts bring extra errors. Answer what was asked.",
   "A customer wants a clear answer.",
   "Use the time you have. Quality counts more here."
  ],
  "s": "https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/",
  "from": [
   "support-reports:sp-17"
  ]
 },
 {
  "id": "sp-18",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "\"Tell me about a mistake you made at work.\" Which story do you choose?",
  "o": [
   "A real one, what you did at once, and what you changed after it",
   "\"I work too hard sometimes.\"",
   "One that a colleague made, and that you repaired without a word",
   "A real one, without a lesson, because you want to be honest about it"
  ],
  "a": [
   0
  ],
  "e": "They want to see that you tell the truth early and learn from it. Say how you told the people it affected. Give most of the time to what you changed: a check, a test, a list of steps. For support work, a story in which you told a customer yourself is very strong.",
  "w": [
   "",
   "It isn't a mistake, and every interviewer has heard it.",
   "They ask about yours.",
   "Honest is good, but the lesson is what they want to hear."
  ],
  "s": "https://www.aboutamazon.com/news/workplace/amazon-interview-guide",
  "from": [
   "support-reports:sp-18"
  ]
 },
 {
  "id": "sp-19",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "During an outage, the customer's head of operations joins the call for two minutes and asks for the status. What do you say?",
  "o": [
   "The impact, what happens now, and the decision you need from them",
   "The error messages from the log, in the order in which you found them",
   "Everything that you have ruled out so far, so that they see the work",
   "\"We are working on it\", so that you can go back to the logs quickly"
  ],
  "a": [
   0
  ],
  "e": "Senior people decide things: whether to switch over, what to tell their own customers, who else to call. Give them what they need for that. \"Since 14:05, one payment in five fails. We are rolling back the release. That takes ten minutes. If it doesn't help, we suggest switching to the second Region. Is that all right with you?\"",
  "w": [
   "",
   "They can't act on log lines. Keep those for the engineers.",
   "That describes your effort. They asked about their situation.",
   "They learn nothing, and in five minutes they ask again."
  ],
  "s": "https://sre.google/workbook/incident-response/",
  "from": [
   "support-reports:sp-19"
  ]
 },
 {
  "id": "sp-20",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer asks how to open the port of their database to the whole internet, \"only for today\", because of a deadline. What do you do?",
  "o": [
   "Name the risk, and show a safer way that is just as quick",
   "Explain the steps. It's their account, and they are in a hurry",
   "Say no, and close the case, because it would be a bad practice",
   "Explain the steps today, and mention the risk in a message tomorrow"
  ],
  "a": [
   0
  ],
  "e": "Say in one sentence what can happen. Then offer something that also meets the deadline: open the port for one address only, or use a Session Manager tunnel through a server in the same network, so that nothing is open to the internet. If they still want it, it's their account and their decision. Write the risk and the decision into the case.",
  "w": [
   "",
   "It is their decision, but they should know the risk before they make it.",
   "You reject the idea and leave them alone with the deadline.",
   "By then the port has been open for a day."
  ],
  "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html",
  "from": [
   "support-reports:sp-20"
  ]
 },
 {
  "id": "sp-21",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A customer asks for a feature that the product doesn't have. \"When will you build it?\" You don't know. What do you answer?",
  "o": [
   "\"Not today. This way works now, and I'll pass on what you need\"",
   "\"It's planned for the next quarter, so please wait a little longer\"",
   "\"You're the first customer who has ever asked for this feature\"",
   "\"Then our product is probably not the right one for your company\""
  ],
  "a": [
   0
  ],
  "e": "Three parts: a clear no for today, a way around it, and the request passed on with the reason behind it. Ask what they want to achieve, because another feature often does the job. Never give a date that nobody gave you.",
  "w": [
   "",
   "You don't know that. They may build their own plans on this date.",
   "It doesn't help them, and it sounds like blame.",
   "Maybe in the end. First find out what they want to achieve."
  ],
  "s": "https://handbook.gitlab.com/handbook/support/workflows/working-with-issues/",
  "from": [
   "support-reports:sp-21"
  ]
 },
 {
  "id": "sp-22",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Microsoft's careers page asks candidates to answer in STAR(R) order. What does the last R add to Situation, Task, Action and Result?",
  "o": [
   "Reflection: what you learned, and what you've done differently since",
   "A second Result, with more numbers than the first one",
   "A Recommendation: what the company should change next",
   "References: who can confirm that the story is true"
  ],
  "a": [
   0
  ],
  "e": "The R is Reflection. Microsoft's tips also ask you to think about what you learned. Say it as one habit and one later time you used it, not as a feeling. Ending each story this way answers the most common follow-up before they ask it.",
  "w": [
   "",
   "The Result is already in STAR. A second one adds length, not the lesson.",
   "The story is about you. A suggestion for the company answers a different question.",
   "Nobody checks references inside an answer. They come at the end of the process."
  ],
  "s": "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html",
  "from": [
   "sup-bank-2026-12-23:sp-22"
  ]
 },
 {
  "id": "sp-23",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A scenario question names a task you've never done. Which approach do Microsoft's interview tips suggest?",
  "o": [
   "Ask clarifying questions, say your assumptions, and work through it out loud",
   "Say that you haven't done it, and ask for a different question",
   "Give the most detailed answer you can, so that you sound sure",
   "Wait for the interviewer to give you the first step"
  ],
  "a": [
   0
  ],
  "e": "The page says that Microsoft doesn't expect candidates to know everything, and that asking clarifying questions and stating assumptions helps. It's the same thing that works with a real customer: find out what's needed, then say what you'd do first.",
  "w": [
   "",
   "Saying that you're new to it is fine. Refusing to try ends the question.",
   "Sounding sure about things you don't know is the risk, not the strength.",
   "They want to see how you start on your own."
  ],
  "s": "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html",
  "from": [
   "sup-bank-2026-12-23:sp-23"
  ]
 },
 {
  "id": "sp-24",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer success loop asks for a mock business review with the panel as the customer. Which outline fits best?",
  "o": [
   "Their goals, a few numbers and what they mean, problems, next steps",
   "Every number from the account, in order, so that nothing is missing",
   "Only good news, so that the customer leaves happy",
   "A product demo of the newest features, then questions"
  ],
  "a": [
   0
  ],
  "e": "A guide for customer success candidates says that the mock business review is the most common presentation format, and that it recaps the goals, the key numbers and what they mean, the problems or openings, and the recommendations and next steps.",
  "w": [
   "",
   "Leaders can't tell which number matters. Pick a few and say what each means.",
   "They know what went wrong. Hiding it costs trust.",
   "A demo may fit a different round. A review starts from their goals."
  ],
  "s": "https://csinsider.gitbook.io/csm-job-hunter-survival-guide/applying-and-interviewing/mastering-presentation-style-interviews",
  "from": [
   "sup-bank-2026-12-23:sp-24"
  ]
 },
 {
  "id": "sp-25",
  "t": "customers",
  "topics": [
   "customers"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Before a mock onboarding presentation, the company offers you a prep call with someone from the team. What do you do?",
  "o": [
   "Take it, ask what they want to see, and change your slides after it",
   "Skip it, so that the presentation shows only your own work",
   "Take it, but keep the slides as they are, so that you stay consistent",
   "Ask them to send the scoring sheet instead of a call"
  ],
  "a": [
   0
  ],
  "e": "MongoDB describes this kind of challenge, with slides, a basic script and demo instructions supplied, and a prep call for feedback. It says the challenge looks at, among other things, adaptability and coachability. Using the feedback shows both.",
  "w": [
   "",
   "The call is part of the process. Skipping it throws away the best hint you'll get.",
   "If you don't use the feedback, the call shows the opposite of coachability.",
   "Ask good questions on the call instead. A demand for the scoring sheet sounds like you want a shortcut."
  ],
  "s": "https://www.mongodb.com/company/blog/culture/recruiting-tips/how-land-your-next-customer-success-role-mongodb",
  "from": [
   "sup-bank-2026-12-23:sp-25"
  ]
 },
 {
  "id": "sp-26",
  "t": "customers",
  "topics": [
   "customers",
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "You've led an incident for two hours and hand it to a colleague. What makes the handoff clean?",
  "o": [
   "Tell them plainly that they're now in charge, and wait until they agree",
   "Post in the chat that you're leaving, and let them pick it up",
   "Stay on the call too, so that both of you lead",
   "Send them the whole chat log and log off"
  ],
  "a": [
   0
  ],
  "e": "Google's SRE book says that the handoff of the incident commander role should be explicit, and gives an example of saying that the other person is now in charge and asking them to confirm. Then everyone on the call knows whom to ask.",
  "w": [
   "",
   "Nobody knows whether they picked it up. For a while nobody leads.",
   "Two leads give two sets of orders.",
   "A log isn't a summary. Say the state, the next steps and the update time."
  ],
  "s": "https://sre.google/sre-book/managing-incidents/",
  "from": [
   "sup-bank-2026-12-23:sp-26"
  ]
 },
 {
  "id": "sp-27",
  "t": "customers",
  "topics": [
   "customers",
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "In the incident roles of Google's SRE book, who should change the system while the incident runs?",
  "o": [
   "Only the operations team, which works with the incident commander",
   "Anyone on the call who sees a fix",
   "The person who sends the updates to customers",
   "Nobody, until the review afterwards"
  ],
  "a": [
   0
  ],
  "e": "The book names separate roles: incident command, operations, communication and planning. The operations team should be the only group that changes the system during the incident, so that two people don't change things at once and nobody can tell which change helped.",
  "w": [
   "",
   "That's how two changes collide, and the evidence is lost.",
   "That person keeps everyone informed. Doing both means both get worse.",
   "The harm has to stop now. Changes happen, but by one group, on purpose."
  ],
  "s": "https://sre.google/sre-book/managing-incidents/",
  "from": [
   "sup-bank-2026-12-23:sp-27"
  ]
 }
]);
