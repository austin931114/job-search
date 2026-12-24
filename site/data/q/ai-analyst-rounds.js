// Quiz questions, primary topics LLM applications, hiring, sales operations, Leadership Principles, healthcare data and analytics. Original practice questions written from the source in s. None is an employer's test question.
// Fields: as in the other question files.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "arl-01",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "Four teams each want an AI pilot, and you can run one this month. Which one do you pick?",
    "o": [
      "A bot that tells customers whether they will get the loan, which would save the most hours",
      "A sales forecast like one the CEO saw at a conference, with the data still in six systems",
      "Meeting notes for 40 people who write them every week, in a tool that is already allowed",
      "A first draft of the monthly newsletter, which takes one person about two hours today"
    ],
    "a": [2],
    "e": "It saves time for 40 people every week, the tool is already allowed, and each person can check their own notes: high value, low effort, low risk. The loan bot may be worth more, but it decides something important about customers, so it waits for a full review.",
    "w": [
      "It decides something important about customers, so it needs a full risk review first, however many hours it saves.",
      "The most exciting idea isn't the most valuable one, and here the data isn't ready.",
      "",
      "It is safe and easy, but two hours a month for one person is little value."
    ],
    "s": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    "from": ["quiz-2026-12-24:arl-01"]
  },
  {
    "id": "arl-02",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "A team wants to start an AI pilot on Monday. What matters most to write down before it starts?",
    "o": [
      "The name and version of the model, and what one request to it costs on average",
      "The time per task today, an end date, and the result that makes you stop or scale",
      "The best prompts that they have found, and a list of everybody who wants a license",
      "The plan and the budget for giving the tool to everybody once the pilot has ended"
    ],
    "a": [1],
    "e": "Without the time per task from before, nobody can show what the pilot saved. With an end date and a result agreed in advance, the decision at the end rests on a number, not on who likes the tool.",
    "w": [
      "It helps with the cost, but it can't show whether the work got faster or better.",
      "",
      "Prompts and names help people to start, but they don't tell you whether the pilot worked.",
      "It plans for a success that the pilot hasn't shown yet."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": ["quiz-2026-12-24:arl-02"]
  },
  {
    "id": "arl-03",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "A form has one question: customers pick one of six reasons, and each reason belongs to one team. A manager wants an LLM to read the forms and send each to the right team. What do you suggest?",
    "o": [
      "A small, cheap model, since there are only six possible answers",
      "A model trained on last year's forms, so that it knows the teams",
      "The LLM, with a person who checks some of its choices",
      "A short table in code that links each of the reasons to its team"
    ],
    "a": [3],
    "e": "The answer is already known, so a lookup is right every time, takes milliseconds and costs almost nothing. An LLM earns its place when people write in their own words.",
    "w": [
      "Even a cheap model adds cost, delay and a chance of mistakes to a question that is already answered.",
      "It would learn, with some mistakes, a table of six lines that you already have.",
      "The person would check a guess that nobody had to make.",
      ""
    ],
    "s": "https://developers.openai.com/api/docs/guides/latency-optimization",
    "from": ["quiz-2026-12-24:arl-03"]
  },
  {
    "id": "arl-04",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "A help desk's rules sort 70% of emails at once, all correctly. The rest use wordings that no rule matches. An LLM alone sorts 90% of all emails correctly. Which design do you propose?",
    "o": [
      "The LLM for every email, since one system is simpler to run",
      "Rules first, and the LLM for the emails that no rule matches",
      "Rules for every email, with a new rule for each new wording",
      "Rules and the LLM for every email, and a person where they differ"
    ],
    "a": [1],
    "e": "Seven in ten emails stay instant, cheap and right, and the LLM does the part that rules can't: messy wording. If it gets 90% of those right too, the two together reach 97%.",
    "w": [
      "It is slower, costs more, and gives up rules that are right for seven emails in ten.",
      "",
      "The list of special cases never ends, and a big pile of rules gets too hard to maintain.",
      "The rules have no answer for 30% of the emails, so a person would get all of those."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": ["quiz-2026-12-24:arl-04"]
  },
  {
    "id": "arl-05",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "A manager in New York City wants to start on Monday with an AI tool that ranks job applicants. What do you ask first?",
    "o": [
      "Was it audited for bias in the past year, and have applicants been told?",
      "Does the contract with the vendor put all of the legal risk on the vendor?",
      "Does it rank people in the same order as our own recruiters would do it?",
      "Is it the tool that the other large employers in the city use?"
    ],
    "a": [0],
    "e": "New York City's Local Law 144 bars such a tool unless it had a bias audit within a year, information on the audit is public, and people got notice 10 business days ahead. If one is missing, Monday is too early.",
    "w": [
      "",
      "The city's rule binds the employer that uses the tool, whatever the contract says about risk.",
      "If the recruiters have a bias, a perfect match copies it, and the city asks for an audit, not a match.",
      "What others use doesn't show that this tool was audited or that your applicants got a notice."
    ],
    "s": "https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page",
    "from": ["quiz-2026-12-24:arl-05"]
  },
  {
    "id": "arl-06",
    "t": "llm",
    "topics": ["llm"],
    "roles": ["data-ai", "analyst"],
    "imp": { "data-ai": "more", "analyst": "more" },
    "q": "200 people each have an AI assistant license at $25 a month, and 80 of them use it. Those 80 each save half an hour a week, 50 weeks a year, at $50 an hour. What is it worth a year, minus the license cost?",
    "o": [
      "$40,000",
      "$76,000",
      "$100,000",
      "$190,000"
    ],
    "a": [0],
    "e": "The 80 active people save 25 hours each, worth $100,000, and all 200 licenses cost $60,000, used or not. That leaves $40,000, and a usage report such as Microsoft's shows both counts, licensed and active.",
    "w": [
      "",
      "This charges for 80 licenses, but the company pays for all 200.",
      "This is the value of the saved time before the $60,000 for licenses.",
      "This counts saved time for all 200 people, and 120 of them don't use the tool."
    ],
    "s": "https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage",
    "from": ["quiz-2026-12-24:arl-06"]
  },
  {
    "id": "arl-07",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "An employer's page says: no AI tools in interviews or tests unless we tell you. Your interview is next week. Which use is still fine?",
    "o": [
      "Mock interviews with an AI tool on the evenings before the call",
      "An AI note taker that joins the video call to write a summary",
      "An AI assistant in the coding test, whose page doesn't mention AI",
      "AI answers in the interview, if you say so at the end of the call"
    ],
    "a": [0],
    "e": "The rule covers interviews and tests, not practice: LinkedIn's page (read in December 2026) has a rule like this one, and it encourages mock interviews with AI. When you aren't sure about a round, ask the recruiter before it starts.",
    "w": [
      "",
      "It is an AI tool inside a live interview, so the rule covers it.",
      "Silence isn't permission here, because the rule says no unless they tell you.",
      "Telling them afterward doesn't make it allowed."
    ],
    "s": "https://careers.linkedin.com/Howwehire/ai-usage",
    "from": ["quiz-2026-12-24:arl-07"]
  },
  {
    "id": "arl-08",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "In a coding round, you're expected to use an AI assistant. The task is large and a bit vague. How do you work with it?",
    "o": [
      "Paste in the whole task, run what comes back, and repair whatever fails after that",
      "Write all of the code by hand first, and use the assistant only for a last check",
      "Clear up the gaps with the interviewer, plan it yourself, and give it small pieces",
      "Ask it for three complete solutions, compare them, and hand in the one that runs best"
    ],
    "a": [2],
    "e": "Canva wrote in June 2025 that it expects candidates to use AI in such a round, and that the best ones asked clarifying questions and gave AI well-defined pieces while they kept control of the whole. Say your plan out loud, and read each piece before you run it.",
    "w": [
      "The tool guesses at the vague parts, and you no longer know why the code looks the way it does.",
      "They want to see how you work with the tool, and this hides it until the end.",
      "",
      "That makes three programs to read, and running well doesn't show that one of them solves the right problem."
    ],
    "s": "https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews",
    "from": ["quiz-2026-12-24:arl-08"]
  },
  {
    "id": "arl-09",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "The rule: 10% off for 10 or more items. The test with 12 items fails. The AI assistant adds `if qty == 12: price *= 0.9`, and the test passes. What do you do?",
    "o": [
      "Accept it, since every test passes now, and go on",
      "Make the rule `qty >= 10`, and add tests for 9, 10 and 11 items",
      "Ask the assistant whether its fix is right, and keep it if it says yes",
      "Keep the line, and add one like it for each size that a customer orders"
    ],
    "a": [1],
    "e": "The fix fits the one failing test, not the rule, so 10 and 11 items still cost the full price. Tests on both sides of the edge show that the rule itself works.",
    "w": [
      "One passing test doesn't show that 10, 11 or 13 items get the discount.",
      "",
      "The tool that wrote the wrong fix can also approve it, so let a test decide.",
      "The list would never end, and the rule needs only one comparison."
    ],
    "s": "https://blog.angellist.com/the-interview-that-ships-to-production",
    "from": ["quiz-2026-12-24:arl-09"]
  },
  {
    "id": "arl-10",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "An AI engineer job posting from December 2026 names accuracy, hallucination risk (made-up answers), latency and cost. The interviewer asks about a system that you built. Which sentence fits the posting best?",
    "o": [
      "\"It has two agents, a vector database, a reranker and the newest model, all behind one API.\"",
      "\"Everybody at the demo liked it, and two other teams asked for a version of their own.\"",
      "\"Wrong answers fell from 12% to 4% on 150 test questions, at two seconds and one cent each.\"",
      "\"It could cut our support work by 80% once every team has moved over to the new version.\""
    ],
    "a": [2],
    "e": "It answers the posting with results: fewer wrong answers on a test set, and the time and the cost of each one. Be ready to say how you built the test set and what you changed. The source is the posting itself, so the link may stop working.",
    "w": [
      "A list of parts shows what you used, not how well it worked.",
      "People who liked a demo haven't shown that the answers were right.",
      "",
      "This is a hope for later, not a result that somebody measured."
    ],
    "s": "https://jobs.ashbyhq.com/bjakcareer/a88550fb-d5ce-4ecf-ba8a-9583629a02d7",
    "from": ["quiz-2026-12-24:arl-10"]
  },
  {
    "id": "arl-11",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["analyst"],
    "imp": { "analyst": "more" },
    "q": "In a case interview, the interviewer reads out six numbers and a question, and shows nothing on the screen. What do you do first?",
    "o": [
      "Write each number down with its unit, then say how you will use them",
      "Start on the first two at once, so that there is no silent moment",
      "Keep them in your head, and ask again later for the ones that you forgot",
      "Ask them to put the numbers on the screen, and wait until they do"
    ],
    "a": [0],
    "e": "Capital One's page (read in December 2026) warns that candidates who lose track of their numbers early can get stuck later, when they need them. Notes with units keep the numbers safe, and saying your plan first lets the interviewer follow you.",
    "w": [
      "",
      "You start to calculate before you know which numbers the question needs.",
      "Six numbers are a lot to hold while you think, and asking twice costs time.",
      "You can ask, but the case may go on without it, and your own notes solve the problem at once."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": ["quiz-2026-12-24:arl-11"]
  },
  {
    "id": "arl-12",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["analyst"],
    "imp": { "analyst": "more" },
    "q": "In a case interview, you're asked why a shop's sales fell. You solved the same problem in your last job. What do you do?",
    "o": [
      "Tell that story first, since it proves that you can do this",
      "Work on this case, and save the story for a question about your past",
      "Ask whether you may present your old project, because its numbers are real",
      "Name your old job at each step, so that they keep your experience in mind"
    ],
    "a": [1],
    "e": "Capital One's own tips (read in December 2026) say to leave your resume out of the case, because other interviews cover it. Your experience still shows, in the questions you ask and in the causes you check first.",
    "w": [
      "The case tests how you work through a problem in front of them, and a story skips that.",
      "",
      "They picked this case to watch you think, and a finished project can't show that.",
      "It takes time from the problem, and your steps already show what you know."
    ],
    "s": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": ["quiz-2026-12-24:arl-12"]
  },
  {
    "id": "arl-13",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["analyst"],
    "imp": { "analyst": "more" },
    "q": "\"A poll says 52%, with a margin of error of 3 points. What does that mean?\" The person asking has no training in statistics. Which answer is best?",
    "o": [
      "\"It is 1.96 times the standard error, for a confidence level of 95%.\"",
      "\"There is a 3% chance that the poll is completely wrong.\"",
      "\"If we asked everybody, we'd probably get between 49% and 55%.\"",
      "\"About three of every hundred people gave an answer that was not true.\""
    ],
    "a": [2],
    "e": "It says what the number means for the result, in words that anybody knows. Capital One's tips for its cases (read in December 2026) say the same: explain it as you would to somebody from a completely different field.",
    "w": [
      "It may be right, but it explains one hard term with two others.",
      "The 3 is a distance in points on each side of 52%, not the chance of being wrong.",
      "",
      "The margin comes from asking a sample instead of everybody, not from false answers."
    ],
    "s": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": ["quiz-2026-12-24:arl-13"]
  },
  {
    "id": "arl-14",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["analyst"],
    "imp": { "analyst": "more" },
    "q": "After your panel interview with a county, HR asks for your references. You have no offer yet. What does it mean, and what do you do?",
    "o": [
      "The job is yours: give notice at work today, and send the names after that",
      "The panel has doubts: ask which answer went wrong before you send any names",
      "It is too early: hold the names back until you have the offer in writing",
      "It is a normal step before an offer: tell your references to expect a call"
    ],
    "a": [3],
    "e": "Fairfax County, for example, finishes its reference checks before it makes an offer, and does the background check after the offer (page read in December 2026). So keep your job, and get your references ready.",
    "w": [
      "A reference check isn't an offer, so wait for the real one before you give notice.",
      "Nothing says so: the check is a normal step on the way to an offer.",
      "If the offer comes only after the check, you hold up your own offer.",
      ""
    ],
    "s": "https://www.fairfaxcounty.gov/hr/hiring-process-overview",
    "from": ["quiz-2026-12-24:arl-14"]
  },
  {
    "id": "arl-15",
    "t": "salesops",
    "topics": ["salesops"],
    "roles": ["analyst", "solutions"],
    "imp": { "analyst": "more", "solutions": "more" },
    "q": "The recruiter says that the next round is \"a case\". Which question helps you most to prepare?",
    "o": [
      "\"How many other people are still in the running for this job right now?\"",
      "\"Do I get a file and a question, or do I build something that runs?\"",
      "\"Which of the sales teams would I work with most in the first months?\"",
      "\"When will I hear from you, and who will call me with the result?\""
    ],
    "a": [1],
    "e": "A file with a question needs analysis and a short answer, and a build needs something that runs and that you can change live. Then ask how long it should take, and for the rule on AI tools.",
    "w": [
      "You would prepare the same way for two rivals or for twenty.",
      "",
      "It is a good question about the job, but it doesn't tell you what to practice.",
      "It helps you plan your weeks, not your preparation."
    ],
    "s": "https://gtmengineersearch.com/gtm-engineer-case-study-interview/",
    "from": ["quiz-2026-12-24:arl-15"]
  },
  {
    "id": "arl-16",
    "t": "salesops",
    "topics": ["salesops"],
    "roles": ["analyst", "solutions"],
    "imp": { "analyst": "more", "solutions": "more" },
    "q": "A take-home asks which sales region did \"best\" last year, and doesn't say what best means. You asked, but no answer will come before the deadline. What do you do?",
    "o": [
      "Wait for the answer, and tell them that you will hand it in a day late",
      "Rank the regions in five different ways, and let them pick the right one",
      "Pick one meaning, and hand in a clean answer without a note",
      "Pick one meaning, state it, and say what another one would change"
    ],
    "a": [3],
    "e": "The reader can follow your choice, and can see at once what a different one would do to the answer. Clipboard's hiring blog (February 2026) asks for this: name your assumptions, and say how the answers to your questions would change your approach.",
    "w": [
      "You miss the deadline over a question that one clear sentence can settle.",
      "It hands the decision back to them, and deciding was the task.",
      "A reader who means something else by best can't see why your answer differs from theirs.",
      ""
    ],
    "s": "https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard",
    "from": ["quiz-2026-12-24:arl-16"]
  },
  {
    "id": "arl-17",
    "t": "salesops",
    "topics": ["salesops"],
    "roles": ["analyst", "solutions"],
    "imp": { "analyst": "more", "solutions": "more" },
    "q": "In a walkthrough, you change a rule that gives accounts to sales reps. You expect about 15 to move. The dry run, which only lists the changes, shows 1,400. What do you do?",
    "o": [
      "Run it for real, since the rule reads correctly and the time is short",
      "Run it for the first 15 on the list, and look at the others afterward",
      "Say that the data must be wrong, and go on with your next point",
      "Stop, say so, and open a few accounts that should not be on the list"
    ],
    "a": [3],
    "e": "A count that far off usually means that the rule catches accounts that it shouldn't, such as ones that already have an owner. The dry run did its job, so show them how you find the mistake.",
    "w": [
      "A rule can read well and still catch too much, and 1,400 instead of 15 is the warning.",
      "The first 15 of 1,400 aren't the 15 that you meant.",
      "The number points at your rule, and going on hides what the dry run just found.",
      ""
    ],
    "s": "https://hireopus.com/blog/revops-crm-change-control-work-sample/",
    "from": ["quiz-2026-12-24:arl-17"]
  },
  {
    "id": "arl-18",
    "t": "salesops",
    "topics": ["salesops"],
    "roles": ["analyst", "solutions"],
    "imp": { "analyst": "more", "solutions": "more" },
    "q": "You present a plan with five callers for 200 construction firms. The interviewer says: \"Now you have one caller.\" What do they want to hear?",
    "o": [
      "What you keep, what you cut, and why that trade is worth it",
      "Why five callers is still the right number for this market",
      "A completely new plan that starts again from an empty page",
      "The rest of the slides first, and a new plan by email later"
    ],
    "a": [0],
    "e": "The change tests whether you can let go of one part of a plan and keep what still holds. For example, call the 40 best firms instead of all 200, and say what you give up.",
    "w": [
      "",
      "It defends the one part of the plan that is gone.",
      "Much of the work still holds, such as which firms fit best, and this throws it away.",
      "They stopped you to hear how you think now, and the slides are built for five callers."
    ],
    "s": "https://gtmengineersearch.com/gtm-engineer-case-study-interview/",
    "from": ["quiz-2026-12-24:arl-18"]
  },
  {
    "id": "arl-19",
    "t": "salesops",
    "topics": ["salesops"],
    "roles": ["analyst", "solutions"],
    "imp": { "analyst": "more", "solutions": "more" },
    "q": "A sales leader wants 3,000 accounts moved to new owners by noon. Your check finds 250 with a deal that should close this month. What do you do?",
    "o": [
      "Move all 3,000 by noon, since the leader owns the decision and has made it",
      "Move none of them, and ask for time until the month ends",
      "Show the leader the 250 now, and offer to move the other 2,750 by noon",
      "Move the other 2,750 by noon, and tell the leader about the 250 next week"
    ],
    "a": [2],
    "e": "Give the number, and a safe way to still meet the deadline for all the others. Until the leader decides about the 250, those accounts stay as they are.",
    "w": [
      "The leader may not know about the 250, and a change of owner right now could cost those deals.",
      "The other 2,750 are safe to move, so this says no where a smaller yes works.",
      "",
      "The leader will think that all 3,000 moved, and hears the truth too late to decide."
    ],
    "s": "https://hireopus.com/blog/revops-crm-change-control-work-sample/",
    "from": ["quiz-2026-12-24:arl-19"]
  },
  {
    "id": "arl-20",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A rival launches a chat bot, and your team wants one too. You read 50 tickets first: most people want to see where their order is. You build that page instead. Which principle does this show best?",
    "o": [
      "Learn and Be Curious",
      "Deliver Results",
      "Customer Obsession",
      "Bias for Action"
    ],
    "a": [2],
    "e": "In Amazon's text, leaders start from the customer and work back from there, and rivals get some attention but customers come first. Here the customers' need decided what was built, not the rival's launch.",
    "w": [
      "It is about improving yourself and exploring what is new, and here you followed what customers needed.",
      "It is about good work on time despite setbacks, and the story has no deadline and no setback.",
      "",
      "You read the tickets before you built anything, and the story turns on who decided, not on speed."
    ],
    "s": "https://www.aboutamazon.com/about-us/leadership-principles",
    "from": ["quiz-2026-12-24:arl-20"]
  },
  {
    "id": "arl-21",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A dashboard says that 99.9% of calls work. Two customers say that theirs keep failing. You read the raw logs, and find that the dashboard leaves out timeouts. Which principle does this show best?",
    "o": [
      "Dive Deep",
      "Bias for Action",
      "Are Right, A Lot",
      "Deliver Results"
    ],
    "a": [0],
    "e": "In Amazon's text, leaders who dive deep stay close to the details, check often, and doubt a number when it disagrees with what people tell them. That doubt, and the look at the raw logs, is the heart of this story.",
    "w": [
      "",
      "It is about deciding fast without a long study, and here you stopped to check the number.",
      "It is about judgment and hearing other views, and here the raw logs settled the matter.",
      "Nothing is fixed or delivered yet: you found out that the number was wrong."
    ],
    "s": "https://www.aboutamazon.com/about-us/leadership-principles",
    "from": ["quiz-2026-12-24:arl-21"]
  },
  {
    "id": "arl-22",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "An alert fires for a service that has had no team since a reorganization. Nobody asks you to help. You clear the full disk, tell its users, and find a team that will run it from now on. Which principle fits best?",
    "o": [
      "Earn Trust",
      "Invent and Simplify",
      "Dive Deep",
      "Ownership"
    ],
    "a": [3],
    "e": "In Amazon's text, owners act for the whole company, beyond their own team, and think long term. You took on a job that was nobody's, and finding it a permanent team is the long-term part.",
    "w": [
      "It is about speaking openly and admitting mistakes, and the story turns on whose job it was.",
      "Nothing was invented or made simpler: a service that nobody looked after got a team.",
      "There was some digging, but the story turns on taking the job at all.",
      ""
    ],
    "s": "https://www.aboutamazon.com/about-us/leadership-principles",
    "from": ["quiz-2026-12-24:arl-22"]
  },
  {
    "id": "arl-23",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "In a review with three other teams, you say first that the outage began with your own mistake. Nobody else knew that. Which principle does this show best, by Amazon's own wording?",
    "o": [
      "Ownership",
      "Earn Trust",
      "Are Right, A Lot",
      "Dive Deep"
    ],
    "a": [1],
    "e": "Earn Trust asks leaders to speak openly and to criticize themselves out loud, even when that is awkward. Saying it before anybody asked, in front of other teams, is just that.",
    "w": [
      "\"Owning a mistake\" sounds like it, but Amazon's text for Ownership is about the long term and the whole company.",
      "",
      "It is about good judgment and testing your own beliefs, not about admitting a mistake to others.",
      "It is about details and checks, and the story is about what you said, not how you found the cause."
    ],
    "s": "https://www.aboutamazon.com/about-us/leadership-principles",
    "from": ["quiz-2026-12-24:arl-23"]
  },
  {
    "id": "arl-24",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "Asked about a time you disagreed, you say: \"I asked for a test stage and gave my reasons. My manager chose to ship without it. Two bugs got through, so I was right.\" What is missing most?",
    "o": [
      "The names of the colleagues who agreed with you then",
      "What you did to make the manager's decision work",
      "The reason why you didn't go to the director",
      "A stronger case for the test stage, with numbers"
    ],
    "a": [1],
    "e": "The principle, Have Backbone; Disagree and Commit, has two halves: challenge a decision with respect, then commit to it fully once it is made. This story stops after the first half and ends on being right.",
    "w": [
      "Names don't change what the story shows about you.",
      "",
      "Even with a good reason, the story would still not say what you did once it was decided.",
      "Numbers would help the first half, but the second half is missing completely."
    ],
    "s": "https://www.aboutamazon.com/about-us/leadership-principles",
    "from": ["quiz-2026-12-24:arl-24"]
  },
  {
    "id": "arl-25",
    "t": "lp",
    "topics": ["lp"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "You tell this story: \"We found the slow query, we added the missing index, and pages now load in one second instead of four.\" What will the interviewer miss most?",
    "o": [
      "Which database and which version it was",
      "Why the pages had become slow over time",
      "How many people were on the team",
      "Which of these steps you took yourself"
    ],
    "a": [3],
    "e": "Amazon's interview guide (April 2025) asks for \"I\" statements, so that your own part is clear. The story already has a good number, four seconds to one.",
    "w": [
      "It is a detail for a follow-up, and it says little about you.",
      "The slow query and the missing index already explain it, and you can add more if they ask.",
      "The size of the team doesn't show what you did.",
      ""
    ],
    "s": "https://www.aboutamazon.com/news/workplace/amazon-interview-guide",
    "from": ["quiz-2026-12-24:arl-25"]
  },
  {
    "id": "arl-26",
    "t": "health",
    "topics": ["health"],
    "roles": ["analyst", "solutions", "support", "data-ai", "bi-ae"],
    "imp": { "analyst": "less", "solutions": "less", "support": "less", "data-ai": "less", "bi-ae": "less" },
    "q": "HIPAA is the US health privacy law. Your company's software keeps patient names and visit dates for clinics that bill insurers electronically. A colleague says: \"HIPAA isn't our problem, we aren't a hospital.\" What do you answer?",
    "o": [
      "\"Right, it covers only hospitals, doctors and health insurers.\"",
      "\"It matters only if we also store a diagnosis or a lab result.\"",
      "\"It covers us too: we keep patient data on the clinics' behalf.\"",
      "\"Right, as long as the clinics, and not we, type in all of the data.\""
    ],
    "a": [2],
    "e": "HIPAA also covers business associates: companies that create, receive, keep or send patient data for a covered entity, such as a clinic that bills insurers electronically. They need a written agreement with the clinic before they get any data.",
    "w": [
      "It leaves out their vendors, which the law calls business associates.",
      "A patient's name next to a visit date already counts as protected health information.",
      "",
      "Keeping the data for the clinics is enough, whoever types it in."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/45/160.103",
    "from": ["quiz-2026-12-24:arl-26"]
  },
  {
    "id": "arl-27",
    "t": "health",
    "topics": ["health"],
    "roles": ["analyst", "solutions", "support", "data-ai", "bi-ae"],
    "imp": { "analyst": "less", "solutions": "less", "support": "less", "data-ai": "less", "bi-ae": "less" },
    "q": "You build a monthly report on missed visits per clinic. The source table also holds names, birth dates and diagnoses. Which columns do you pull?",
    "o": [
      "Every column, and then hide what the report doesn't show",
      "Clinic, visit date and whether the patient came",
      "Clinic, visit date, outcome, and names in case somebody asks",
      "Every column except the patients' names"
    ],
    "a": [1],
    "e": "The minimum necessary standard in HIPAA, the US health privacy law, asks for reasonable efforts to use only the patient data that the purpose needs. A count per clinic and month needs no names, birth dates or diagnoses.",
    "w": [
      "Hidden columns have still left the source table, and anybody with the file can bring them back.",
      "",
      "\"In case somebody asks\" isn't a purpose, and you can look a name up when a real need comes.",
      "Birth dates and diagnoses are protected too, and the report doesn't use them."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/45/164.502",
    "from": ["quiz-2026-12-24:arl-27"]
  },
  {
    "id": "arl-28",
    "t": "health",
    "topics": ["health"],
    "roles": ["analyst", "solutions", "support", "data-ai", "bi-ae"],
    "imp": { "analyst": "less", "solutions": "less", "support": "less", "data-ai": "less", "bi-ae": "less" },
    "q": "A customer pasted a patient's lab report into a ticket. You removed it and told the privacy team. The customer asks: \"So was this a breach?\" What do you answer?",
    "o": [
      "\"No, because we took it down again within the hour.\"",
      "\"Yes, and every case like this has to be reported.\"",
      "\"No, because it was you who posted it, and not us.\"",
      "\"That isn't my call. Our privacy team is on it.\""
    ],
    "a": [3],
    "e": "When patient data goes where it shouldn't, HIPAA presumes a breach unless a documented risk assessment shows a low probability that it was compromised. That is the privacy team's call, so say who decides, and don't guess.",
    "w": [
      "Quick removal lowers the risk, but it is only one of the points that the assessment weighs.",
      "The assessment can show a low probability that the data was compromised, and then it doesn't count as a breach.",
      "Who posted it doesn't settle the question, because the assessment asks who received the data and whether they viewed it.",
      ""
    ],
    "s": "https://www.law.cornell.edu/cfr/text/45/164.402",
    "from": ["quiz-2026-12-24:arl-28"]
  },
  {
    "id": "arl-29",
    "t": "health",
    "topics": ["health"],
    "roles": ["analyst", "solutions", "support", "data-ai", "bi-ae"],
    "imp": { "analyst": "less", "solutions": "less", "support": "less", "data-ai": "less", "bi-ae": "less" },
    "q": "You de-identify data for a partner with Safe Harbor, the HIPAA method that removes 18 kinds of identifiers. A colleague wants to add a hash of each record number, to link results back. What do you say?",
    "o": [
      "\"Use a random code, because a hash is made from the number.\"",
      "\"Good idea, because nobody can turn a hash back.\"",
      "\"Fine, if we use a strong hash and don't tell them which one.\"",
      "\"Drop the link, because Safe Harbor allows no code of any kind.\""
    ],
    "a": [0],
    "e": "Safe Harbor allows a code for linking records back only if it isn't derived from information about the person. A hash of a record number is, so use a random code, and keep the list that links codes to records private.",
    "w": [
      "",
      "The rule asks what the code is made from, and a hash is made from the record number.",
      "A strong or secret hash is still derived from the record number.",
      "It goes too far: a code is allowed if it isn't derived from patient data and you keep the method to yourself."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/45/164.514",
    "from": ["quiz-2026-12-24:arl-29"]
  },
  {
    "id": "arl-30",
    "t": "health",
    "topics": ["health"],
    "roles": ["analyst", "solutions", "support", "data-ai", "bi-ae"],
    "imp": { "analyst": "less", "solutions": "less", "support": "less", "data-ai": "less", "bi-ae": "less" },
    "q": "An app reads lab results from a hospital's system over FHIR, a web standard for health data. It shows 50 results for a patient, but the hospital's own screen shows 212. No call fails. What do you check first?",
    "o": [
      "Whether the app's access token has expired",
      "Whether the app asks for the next page of the results",
      "Whether the missing results have been deleted on the server",
      "Whether the server still speaks HL7 v2, the older standard"
    ],
    "a": [1],
    "e": "A FHIR server may split a search into pages, and the answer then carries a link to the next page. An app that reads only the first page shows too little, and nobody sees an error.",
    "w": [
      "An expired token gives an error, 401, and here no call fails.",
      "",
      "The hospital's own screen still shows all 212 of them.",
      "Then the app couldn't have read any results over FHIR."
    ],
    "s": "https://hl7.org/fhir/R4/http.html",
    "from": ["quiz-2026-12-24:arl-30"]
  },
  {
    "id": "arl-31",
    "t": "analytics",
    "topics": ["analytics"],
    "roles": ["analyst", "data-ai", "support"],
    "imp": { "analyst": "less", "data-ai": "less", "support": "less" },
    "q": "A DSP, the software that bids for advertisers, answers 90% of your bid requests with HTTP 204, an empty reply. A colleague calls it an outage. What do you say?",
    "o": [
      "\"Yes, a working DSP answers each request with a price.\"",
      "\"No, 204 is how it says no bid, so ask for its reasons.\"",
      "\"Yes, 204 means that it could not read our requests.\"",
      "\"No, 204 means that it won, and that the ad comes later.\""
    ],
    "a": [1],
    "e": "In OpenRTB, the standard for these auctions, an empty 204 is a normal way to say no bid. If 90% seems high, ask the DSP why, since a reply can also carry a reason code.",
    "w": [
      "A DSP bids only when the ad slot fits one of its campaigns.",
      "",
      "A request that it can't read should get HTTP 400, not 204.",
      "A bid has to name a price, and an empty reply can't win an auction."
    ],
    "s": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md",
    "from": ["quiz-2026-12-24:arl-31"]
  },
  {
    "id": "arl-32",
    "t": "analytics",
    "topics": ["analytics"],
    "roles": ["analyst", "data-ai", "support"],
    "imp": { "analyst": "less", "data-ai": "less", "support": "less" },
    "q": "Monday: 1,000,000 ad requests, 500,000 impressions, $2,000. Tuesday, after the floor price (the lowest bid accepted) was cut: 1,000,000 requests, 800,000 impressions, $1,600. What happened to the fill rate and the eCPM?",
    "o": [
      "Fill rose from 50% to 80%, and eCPM fell from $4.00 to $2.00",
      "Fill rose from 50% to 80%, and eCPM fell from $2.00 to $1.60",
      "Fill rose from 50% to 80%, and eCPM stayed the same at $4.00",
      "Fill fell from 80% to 50%, and eCPM rose from $2.00 to $4.00"
    ],
    "a": [0],
    "e": "Fill rate is impressions divided by requests: 50%, then 80%. eCPM is revenue per 1,000 impressions: $2,000 / 500,000 x 1,000 = $4.00, then $1,600 / 800,000 x 1,000 = $2.00, so more ads ran and the day earned $400 less.",
    "w": [
      "",
      "$2.00 and $1.60 are the revenue per 1,000 requests, not per 1,000 impressions.",
      "At $4.00, 800,000 impressions would have earned $3,200, not $1,600.",
      "This swaps the two days."
    ],
    "s": "https://support.google.com/admanager/answer/6334268?hl=en",
    "from": ["quiz-2026-12-24:arl-32"]
  },
  {
    "id": "arl-33",
    "t": "analytics",
    "topics": ["analytics"],
    "roles": ["analyst", "data-ai", "support"],
    "imp": { "analyst": "less", "data-ai": "less", "support": "less" },
    "q": "Prebid.js, the code on a page that collects bids, gets its bids in time and passes them to the ad server. But the ad server never picks one, at any price. What do you check?",
    "o": [
      "Whether the bidders answer before the page's time limit",
      "Whether the page has more ad slots than there are bidders",
      "Whether the site's ads.txt names each of the advertisers",
      "Whether active line items in the ad server match the bids"
    ],
    "a": [3],
    "e": "A line item is the ad server's setting that says which ads may fill a slot and at what price. If none matches the key-values (labels) on the bids, or its order isn't active, the ad server ignores every header bid.",
    "w": [
      "The bids came in time, so the time limit isn't the problem.",
      "That could leave some slots empty, but it doesn't explain why no bid ever wins.",
      "ads.txt names the companies that may sell the site's ad space, not the advertisers.",
      ""
    ],
    "s": "https://docs.prebid.org/overview/intro-to-header-bidding.html",
    "from": ["quiz-2026-12-24:arl-33"]
  },
  {
    "id": "arl-34",
    "t": "analytics",
    "topics": ["analytics"],
    "roles": ["analyst", "data-ai", "support"],
    "imp": { "analyst": "less", "data-ai": "less", "support": "less" },
    "q": "Your ad server counts 500,000 impressions. The partner that hosts the ads counts 430,000. Your manager says that something is broken. What do you do first?",
    "o": [
      "Stop the campaign until both of the systems show the same number",
      "Report the lower number, because it is the safer one",
      "Check that both counts cover the same dates, time zone and ads",
      "Install the partner's tags again on every page of the site"
    ],
    "a": [2],
    "e": "The gap is 14% of your count, and Google's help page calls up to 20% common when a third party hosts the ads, so it may be normal. Make the comparison fair first, then split the gap by day, browser and page.",
    "w": [
      "Two systems never match exactly, and you need the campaign live to find a real fault.",
      "The systems count at different moments, so the lower number isn't more right.",
      "",
      "It repairs something before you know that it is broken."
    ],
    "s": "https://support.google.com/admanager/answer/6160380?hl=en",
    "from": ["quiz-2026-12-24:arl-34"]
  },
  {
    "id": "arl-35",
    "t": "analytics",
    "topics": ["analytics"],
    "roles": ["analyst", "data-ai", "support"],
    "imp": { "analyst": "less", "data-ai": "less", "support": "less" },
    "q": "An exchange's log shows 10,000 wins for a bidder in one day. The bidder was billed for 8,900. Which explanation do you check first?",
    "o": [
      "The exchange lost 1,100 of its billing records that day",
      "The bidder paid less than it had bid for 1,100 of the ads",
      "The time limit ran out before 1,100 of its bids arrived",
      "A win isn't a billed ad yet, and some were never shown"
    ],
    "a": [3],
    "e": "In OpenRTB, a win notice doesn't say that the ad was delivered, seen or billable, and billing has its own notice. So compare the billing notices with the bill, not the wins.",
    "w": [
      "Records can get lost, but first check whether the two numbers should match at all.",
      "That changes the price of a win, not how many wins are billed.",
      "A bid that comes too late can't win, so it isn't among the 10,000 wins.",
      ""
    ],
    "s": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md",
    "from": ["quiz-2026-12-24:arl-35"]
  }
]);
