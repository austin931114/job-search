// Online tests and screens guide, part 4: a task inside an AI interview, tests of how you work with AI, situational judgment
// tests, and the video about a take-home. Written 2026-12-24 from gaps 4, 5, 11 and 13 of
// research/67-check-interviews-employers.md. Every task here is made up. None is an employer's test question.
(function () {
  var G = window.INTERVIEW.oa;
  var OWN = "Employers' own postings and hiring pages", LAW = "Laws and government hiring rules", VEND = "Test vendors' own pages and fact sheets",
    CAND = "Candidate reports, including our own";
  Object.assign(G.sources, {
    ch_code: { g: VEND, t: "HackerRank: a coding question in a Chakra interview (read December 24, 2026)", u: "https://candidatesupport.hackerrank.com/articles/1957896999-attempt-a-coding-question-in-chakra" },
    ch_repo: { g: VEND, t: "HackerRank: a question in a whole project in a Chakra interview (read December 24, 2026)", u: "https://candidatesupport.hackerrank.com/articles/1747930083-attempt-a-code-repository-question-in-chakra" },
    ch_faq: { g: VEND, t: "HackerRank: questions of candidates about Chakra, with the microphone (read December 24, 2026)", u: "https://candidatesupport.hackerrank.com/articles/1458381865-frequently-asked-questions" },
    ch_setup: { g: VEND, t: "HackerRank: the setup of a Chakra interview (read December 24, 2026)", u: "https://candidatesupport.hackerrank.com/articles/4278399240-interview-with-chakra" },
    ch_try: { g: VEND, t: "HackerRank: Chakra's product page, with trial interviews and an example of a report (read December 24, 2026)", u: "https://www.hackerrank.com/chakra" },
    c_eightfold: { g: CAND, t: "A collection of interview reports on GitHub: a coding round with an AI interviewer at Eightfold (January 2026)", u: "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/interview/05-trends.md" },
    cod_biz: { g: VEND, t: "Codility: AI skills tests for business jobs (read December 24, 2026)", u: "https://www.codility.com/platform/business/screen/" },
    cs_lit: { g: VEND, t: "CodeSignal: AI literacy tests for jobs from sales to engineering (July 14, 2026)", u: "https://codesignal.com/newsroom/press-releases/codesignals-ai-literacy-assessments-measure-effectiveness-of-ai-skills-across-the-workforce/" },
    cs_len: { g: VEND, t: "CodeSignal: how long its AI tests take (read December 24, 2026)", u: "https://codesignal.com/agentic-assessments/" },
    zap_ai: { g: OWN, t: "Zapier: how it checks AI skills in hiring (March 31, 2026)", u: "https://zapier.com/blog/raising-ai-fluency-bar-in-hiring/" },
    opm_sjt: { g: LAW, t: "U.S. Office of Personnel Management: situational judgment tests (read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/situational-judgment-tests/" },
    opm_ex: { g: LAW, t: "U.S. Office of Personnel Management: one example of such a question (PDF, read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/examples/situational-judgement-test-example.pdf" },
    coframe: { g: OWN, t: "Coframe: take-home for forward deployed engineers", u: "https://github.com/Coframe/fde-take-home" },
    c_composio: { g: CAND, t: "PracHub: a Composio candidate on the video right after the take-home (August 2026)", u: "https://prachub.com/interview-experiences/composio-new-grad-fullstack-engineer-interview-experience-ai-assisted-take-home-plus-a-one-take-code-walkthrough-video" },
    c_luma: { g: CAND, t: "PracHub: a Luma AI candidate on a five-minute video, no offer (June 2026)", u: "https://prachub.com/interview-experiences/luma-ai-ai-engineer-interview-with-a-day-long-text-to-speech-take-home-13214" },
    c_xai: { g: CAND, t: "Aced: an xAI candidate on code and video within 24 hours (2025)", u: "https://www.aced.io/experiences/x-ai-software-engineer-interview-7fbd12" }
  });
  G.topics = G.topics.concat([
    {
      id: "aitask",
      group: "video",
      imp: "less",
      title: "An AI interviewer that also gives you a task",
      terms: ["ai-interviewer"],
      see: "oa#t-aiint coding#t-aisession coding#t-airound",
      why: "HackerRank's chief says that its AI interviewer Chakra puts three rounds into one: the recruiter's call, the take-home and the talk about it. [[techcrunch]] One candidate had such a round at Eightfold in January 2026: about 60 minutes and two coding questions, with follow-ups on edge cases, other ways to do it, and speed. [[c_eightfold]]",
      what: "The AI interviewer talks with you, opens an editor, gives you a task with a clock, and then asks about your solution. On Chakra there are two kinds. In a coding question you get no AI help. In a question about a whole project you work with an AI assistant. [[ch_code ch_repo]]",
      table: {
        title: "The two kinds of task on Chakra",
        head: ["", "A coding question", "A question in a project"],
        rows: [
          ["What you do", "Write a solution in the editor, and run it against test cases [[ch_code]]", "Build a feature or fix a problem in code that is already there [[ch_repo]]"],
          ["AI help", "None [[ch_code]]", "An assistant on the platform that plans and edits with you [[ch_repo]]"],
          ["Before you start", "Read the task, and ask what's unclear. The clock starts when you click Start Solving [[ch_code]]", "Ask the assistant for a plan in Plan Mode, which changes no code [[ch_repo]]"],
          ["When the time is up", "It hands in what you have. Then it asks about your idea and your tests [[ch_code]]", "The same [[ch_repo]]"],
          ["What gets a score", "The code, also by how many test cases pass, and the talk about it [[hr_chakra]]", "The code, the talk, and how you guide and check the assistant [[hr_chakra]]"]
        ]
      },
      more: [
        "**You may be silent while you work.** The microphone goes off by itself when the editor opens. Turn it on when you have a question, and again for the talk afterward. Silence costs you nothing. [[ch_faq]]",
        "**A failed run costs nothing either.** Only the code that you hand in gets a score, and not the attempts before it. [[hr_chakra]] So run it early and often.",
        "**One good part doesn't save a weak one.** Each part gets a score of its own. [[hr_chakra]]",
        "**What a bad report says.** HackerRank shows an example on its page. The result looked fine, but the candidate had said \"i trusted the AI\", and couldn't defend the choices. [[ch_try]]",
        "**The setup.** Your webcam is on, your screen is shared, and a second monitor has to go. The window stays in full screen until the end. [[ch_setup]]"
      ],
      breaks: [
        "You click Start Solving before you've read the examples.",
        "You make the code fast before it works.",
        "You accept what the assistant wrote, and can't say why it's right.",
        "You stop sharing the screen. Chakra can stop the talk until you share it again. [[ch_faq]]",
        "You hand it in without a run. After that you can't change the code. [[ch_code]]"
      ],
      checks: [
        "Do a trial interview first. HackerRank has them for four jobs, among them Forward Deployed Engineer and Customer Experience Engineer. You leave your email address, and get a link. [[ch_try]]",
        "Ask the recruiter: \"Is there a task in it, how long is it, and which languages can I use?\"",
        "Unplug the second monitor, and close everything else, before you open the link.",
        "Practice the talk with code that you wrote long ago: the idea, one choice, one test, one weak point, in two minutes."
      ],
      next: [
        { q: "\"Walk me through your solution.\"", a: "Always in the same order: the idea, one choice, one test, one weak point. \"I count the errors per minute in a dictionary, so I read the log only once. I tested a tie and an empty log. What I'd add is a check for broken lines.\"" },
        { q: "\"What changes if the log has ten million lines?\"", a: "\"The idea stays the same. I'd read the file line by line, and not all of it into memory. For one day the dictionary stays small, because a day has only 1,440 minutes. The time grows with the number of lines.\"" },
        { q: "You get a whole project and an AI assistant. How do you start?", a: "With a plan, before any code changes: \"Read the task and the files in `billing/`. Which files have to change, and what could break? Change nothing yet.\" Compare the plan with the task. Then ask for one part at a time, and check each one. HackerRank gives the same advice. [[ch_repo]]" },
        { q: "The time is up, and your code isn't finished.", a: "The talk still takes place, and it's about your idea and how you'd test it. [[ch_code]] Say what works, what's missing, and which test you'd run first." }
      ],
      q: "An AI interviewer shows you this task (made up): \"Each line of a log has a time and a status code. Return the minute with the most errors.\" The clock starts when you click. What do you say first?",
      a: "\"Let me say it back first. I get the lines of a log, each with a time and a status code, and I return the one minute with the most errors. I have three questions before I start. What counts as an error: only 500 and up, or also 400? What should I return if two minutes are equal? And can the log be empty? [It answers: 500 and up, the earlier minute, and yes.] Thank you. Then this is my plan. I go through the lines once. I cut each time down to the minute, and I count the errors per minute in a dictionary. At the end I return the minute with the highest count, and the earlier one if two are equal. For a log without errors I return nothing. I'll test your example, a tie, an empty log, and a log without errors. I'm starting now, and I'll be quiet while I type.\"",
      short: "\"Let me say it back: I get log lines with a time and a status code, and I return the minute with the most errors. Three questions: what counts as an error, what if two minutes are equal, and can the log be empty? My plan is one pass, with the errors per minute in a dictionary, and then the highest count. I'll test your example, a tie, an empty log, and one without errors. I'm starting now.\"",
      points: ["**Say it back.** What comes in, and what goes out.", "**Ask what's open.** Here: what an error is, a tie, and an empty log.", "**Your plan.** Two or three sentences, before any code.", "**Your tests, by name.** The example, a tie, and nothing at all.", "**Then start the clock.** Afterward, explain it in the same order, with one weak point."],
      basis: "sample",
      own: "Practice it with a task that you've solved before. The order stays the same: say it back, ask, plan, tests.",
      s: "ch_code ch_repo ch_faq hr_chakra ch_try"
    },
    {
      id: "aiskills",
      group: "self",
      imp: "less",
      title: "A test of how you work with AI, for jobs without code",
      terms: ["skills-assessment"],
      see: "oa#t-amazon support#t-y-ai coding#t-aisession",
      why: "Test vendors now sell it for jobs in support, sales, finance and operations. [[cod_biz cs_lit]] We found no candidate who describes one yet. So this rests on the pages of the vendors and of one employer.",
      what: "You get a task from a working day, some files and an AI assistant, and you hand in a finished reply or decision. They look at the result, and at how you got there. [[cod_biz]]",
      table: {
        head: ["Who", "What you do", "What counts"],
        rows: [
          ["Codility", "Answer an email from a manager, with files attached, in 5 to 60 minutes. Some tasks have errors in them on purpose [[cod_biz]]", "Your reply, compared with an answer key by experts. No AI gives the score, but people can read your prompts [[cod_biz]]"],
          ["CodeSignal", "Timed tasks from working life, with AI tools in the test. Usually 20 to 30 minutes [[cs_lit cs_len]]", "Also if you know when not to use AI [[cs_lit]]"],
          ["Zapier, for its own jobs", "Work with AI while they watch [[zap_ai]]", "How you ask, disagree and change course. A rough result with good reasons counts more than a smooth one without [[zap_ai]]"],
          ["SHL, to practice", "A free practice test with an AI assistant, on a computer, up to an hour [[shl_practice]]", "Nothing. It's only practice"]
        ]
      },
      more: [
        "**Look for what's missing, old or left out.** In Codility's own examples, a summary leaves out a fee of $60,000, a quote has last year's price, and a report leaves out paused accounts. [[cod_biz]] A fluent text hides all three.",
        "**Sometimes no AI is the better choice.** Looking up one number in a table takes ten seconds, and you'd have to check the assistant's answer anyway.",
        "**Another part can come without the assistant.** Codility has questions in which you choose the best reaction, with the AI off. [[cod_biz]] The question \"Situational judgment tests: what would you do?\" is about those."
      ],
      breaks: [
        "The question and the files go to the assistant, and you haven't read them.",
        "A smooth text with one wrong number in it.",
        "A promise that no file allows, such as a refund.",
        "You can't say what you changed in the draft."
      ],
      checks: [
        "Take an old email, without names or private data, and ask an assistant for a reply. Then mark each sentence that you can't prove.",
        "Do SHL's free practice test once. It's called AI Collaboration Work Simulation. [[shl_practice]]",
        "Ask the recruiter how long it takes, and which assistant you'll have.",
        "Before you send the reply, read it once as the customer."
      ],
      next: [
        { q: "\"Why didn't you use the assistant for this part?\"", a: "\"Because it was one number in a table. I found it in ten seconds, and I'd have had to check the assistant's answer anyway. For the text of the reply it did save me time.\"" },
        { q: "The draft has a number that's in none of the files.", a: "Take it out, and say so: \"I couldn't find this number in the contract or in the invoices, so I left it out. If we need it, I'd ask the billing team.\"" },
        { q: "\"What did you change in the AI's draft?\"", a: "Two sentences, with the reason: \"It said that our prices went up, but only the number of users did. And it offered a credit that none of the files allows.\"" }
      ],
      q: "A test gives you this task (made up): \"A customer asks why the bill went from $1,200 to $1,500. Use the assistant and the three files, and write the reply.\" How do you work?",
      a: "First I read the three files myself, before I ask the assistant for anything. The contract says $100 for each user and month. The April invoice has 12 users, and the May invoice has 15. The list of users shows three people who were added on May 4. So the price is the same, and the difference is three new users, 3 times $100. Now I know what the reply has to say, and I ask for it: \"Write a reply of five sentences, only from these files. Say what changed and when, and how to remove a user. Promise no refund.\" Then I check the draft, line by line. Let's say it writes that our prices went up by 25 percent, and offers a credit. Both are wrong. The total went up by 25 percent, but the price didn't, and none of the files allows a credit. I correct both, compare the names, the date and the sum with the files once more, and send it. And I can say in two sentences what the assistant wrote, and what I changed.",
      short: "First I read the files myself: $100 for each user, 12 users in April, 15 in May, and three people added on May 4. So the price is the same. Then I ask the assistant for five sentences, only from these files: what changed, when, and how to remove a user. I check every number, name and promise in the draft, correct what's wrong, and send it. And I can say what I changed.",
      points: ["**Read first.** Find the answer in the files yourself.", "**Say what must be in it.** The facts, the length, and what it must not promise.", "**One draft, from these files only.** So there's less to check.", "**Check every line.** Numbers, names, dates and promises, against the files.", "**Know what you changed.** Two sentences, with the reason."],
      basis: "sample",
      s: "cod_biz cs_lit cs_len zap_ai shl_practice"
    },
    {
      id: "sjt",
      group: "self",
      imp: "less",
      title: "Situational judgment tests: what would you do?",
      terms: ["work-sample-simulation"],
      see: "se#t-assessment oa#t-amazon oa#t-hirevue",
      why: "The federal government describes this kind of test for its own hiring [[opm_sjt]], and test vendors such as SHL and Codility have one. [[shl_practice cod_biz]] No candidate report that we read uses the name, so look for it in the invitation.",
      what: "You read or watch a short situation from work. Then you choose between several reactions, or you put them in order. Experts who know the job have decided which ones are the best and the worst. [[opm_sjt]]",
      table: {
        title: "Five ways to ask, and what to do with each",
        head: ["They ask", "What you do"],
        rows: [
          ["What would you do?", "Choose what you'd really do on a good day"],
          ["What are you most and least likely to do?", "Give two answers. Start with the worst one, because it's easier to see"],
          ["Which response is the best?", "Choose what works best, also if you'd do it another way"],
          ["Which are the best and the second best?", "Ask of each: is the problem solved, and who knows about it?"],
          ["What will most likely happen next?", "Say what will happen, and not what you hope for"]
        ]
      },
      more: [
        "**Where the table comes from.** The five ways to ask are in the government's guide to these tests. [[opm_sjt]] What to do with each is our own advice.",
        "**An example from the government.** Somebody on your team gives you a task that you aren't trained for. Do you do it as well as you can, ask your supervisor, ask somebody who knows how, or give it back? It prints no solution. [[opm_ex]]",
        "**On HireVue there are two kinds.** In a situational judgment question you explain what you'd do. In a simulation you act it out, as if the person were there. [[hv_faq]]",
        "**Some tests branch.** What comes next can depend on what you chose before. [[opm_sjt]] So keep what you promised in the first scene.",
        "**When two good answers are left,** the question \"Online tests\" has a way to choose between them."
      ],
      breaks: [
        "You choose the hero: alone, all night, and nobody knows about it.",
        "You give it to your manager first, although you could solve it.",
        "You pick the best answer where they ask for the worst one.",
        "You use rules of your old company that aren't in the text."
      ],
      checks: [
        "Read the last line of the question first, and then the situation.",
        "Do SHL's free Situational Judgment Test once. [[shl_practice]]",
        "Read the employer's values the day before. In Amazon's simulation, some decisions can be about its Leadership Principles. [[aws_hire]]",
        "For a test on video, practice three first sentences out loud: to an angry customer, to a late colleague, and to a manager who wants too much."
      ],
      next: [
        { q: "\"Which of these are you most likely to do, and which least?\"", a: "These are two questions. Most likely: the reaction that solves the problem and tells people. Least likely: the one that hurts somebody or hides something, and not just the one that you like less." },
        { q: "The camera is on, and an angry customer says: \"You promised me the report for today!\" Respond now.", a: "In a simulation, say the words themselves, and not \"I would tell her that I understand\". \"I'm sorry. We did promise it for today. You'll have the first part by five, and at half past four I'll call you and tell you how far we are.\" An apology, what happens, and when." },
        { q: "The next scene shows that your choice went badly.", a: "Go on from there. Tell the person what happened, and do what helps now. Don't defend the first choice." }
      ],
      q: "A test question (made up): \"It's 3 pm. A customer is waiting for a report that your sick teammate promised for 5 pm. A: leave your teammate a message. B: tell the customer that your teammate is sick. C: check what's missing, tell the customer what they'll get by 5, and tell your manager. D: finish it alone, and tell nobody.\" Which is the best, and which is the worst?",
      a: "The best is C, and the worst is A. I start with who is waiting, and until when: a customer, until 5 pm. A helps nobody today, because my teammate is sick and may not read it. B is honest, but it solves nothing. And it tells a customer about a colleague's health, which is private. D gets the work done, but it hides the risk. If I find out at a quarter to five that a number is missing, nobody has been warned. C does the two things that count. The customer gets something real by 5 pm, even if it's only the part that is finished, with a time for the rest. And my manager knows, so they can help or decide. If I also had to choose the second best, I'd take D, because the customer does get the report. When two answers look close, I ask the same three questions again: who is waiting, does it get solved, and does everybody know who has to know?",
      short: "The best is C, and the worst is A. A customer is waiting, until 5 pm, and A helps nobody today. B is honest, but it solves nothing and tells a customer about a colleague's health. D gets it done, but hides the risk. With C, the customer gets something real by 5 pm, and my manager knows. When two answers look close, I ask: who is waiting, does it get solved, and does everybody know who has to know?",
      points: ["**What do they ask for?** The best, the worst, or what you'd do yourself.", "**Who is waiting, and until when?** That comes first.", "**The worst one first.** It helps nobody, or it hurts somebody.", "**Solve it, and tell people.** The best answer usually does both.", "**On video, speak to the person.** If it's a simulation, say the words themselves."],
      basis: "sample",
      own: "We made up this situation and its solution. A real test has its own key, by experts for that job.",
      s: "opm_sjt opm_ex shl_practice hv_faq"
    },
    {
      id: "thvideo",
      group: "start",
      imp: "more",
      title: "A short video about your take-home",
      terms: ["take-home"],
      see: "se#t-takehome coding#t-aisession se#t-present",
      why: "Rootly wants a recording of less than five minutes with the project. [[rootly]] Three candidates had to make one too: at Composio in August 2026, at Luma AI in June 2026, and at xAI in 2025. [[c_composio c_luma c_xai]]",
      what: "You record your screen and your voice for a few minutes, often with a tool called Loom, and you send the link with your code. The video has to show two things: that it runs, and that you understand it.",
      table: {
        title: "Five minutes, one step at a time (our own plan)",
        head: ["Time", "On the screen", "What you say"],
        rows: [
          ["0:00 to 0:30", "The finished thing, running", "What it does, and for whom"],
          ["0:30 to 2:00", "One real case, from start to end", "What goes in, what comes out, and one number"],
          ["2:00 to 3:30", "The one or two files that matter most", "One choice in each, and what you turned down"],
          ["3:30 to 4:15", "A test, or a case that fails", "How you know that it's right"],
          ["4:15 to 5:00", "The readme", "What's missing, the hours it took, and what comes next"]
        ]
      },
      more: [
        "**What they ask for.** Rootly wants to see the product from start to end, the most important code, and your decisions with what they cost. [[rootly]] Coframe wants the code and a recorded video too. [[coframe]]",
        "**Sometimes there's only one try.** One candidate at Composio got the questions right after handing in the code: about a minute and a half for each, in one take, and without AI. [[c_composio]]",
        "**They may never start your project.** The candidate at Luma AI worked for about nine hours, and says that nobody even tried to reach the speech server. [[c_luma]] So show the part that's hard to start.",
        "**It can be due the next day.** At xAI, one candidate got a task of four hours, and had to send the code and the video within 24 hours. [[c_xai]]"
      ],
      breaks: [
        "Two minutes about yourself, and the product at minute four.",
        "You read the code aloud, line by line.",
        "A key, a password or a customer's name is on the screen.",
        "The link is private, and they can't open it.",
        "Eight minutes, although they asked for five."
      ],
      checks: [
        "Write down five key words, and no script. It should sound like talking.",
        "Close your mail and your chats, turn off the notifications, and use made-up data.",
        "Make the font bigger in the editor and in the terminal.",
        "Watch it once to the end. A small slip can stay in.",
        "Open the link in a private window, where you aren't signed in."
      ],
      next: [
        { q: "\"Explain the logic of your code, as you would to a coworker. You have 90 seconds, and one take.\"", a: "Four sentences: what goes in, what happens to it, what comes out, and the case that's easy to get wrong. Then stop. A candidate at Composio was asked nearly this in August 2026 [[c_composio]], so practice it out loud before you hand in the code." },
        { q: "\"What difficulties did you run into?\"", a: "Take one, and tell it to the end: \"Four of 500 rows had no date. First I skipped them, and nobody would have noticed. Now they're on a list of their own, with a count at the top.\" That candidate got this question too. [[c_composio]]" },
        { q: "They didn't ask for a video. Do you send one?", a: "If they gave you a list of what to hand in, keep to it. If the project is hard to start, two minutes can help: put the link at the top of the readme, and say how long it is." }
      ],
      q: "\"Send us the code, and a video of at most five minutes.\" What do you say in the video?",
      a: "\"Hi, I'm [your name], and this is my take-home: a page that shows which invoices are late. I'll upload this file with 500 invoices. It finds 37 that are late. Four rows have no date, so they're on a list of their own, and nobody counts them by mistake. Now two places in the code. This function decides what late means. Some customers have 30 days and others 60, so I keep that rule in one place. And here I read a plain file, without a database, because it's one file a day. With many users at once, I'd change that first. This test checks the last day: an invoice that's due today isn't late yet. One thing doesn't work: invoices in two currencies. The page shows a warning, and doesn't add them up. It took me about four hours. With one more day, I'd do the currencies first. The readme has the one command that starts it. Thank you for watching.\"",
      short: "\"This is [what it does, and for whom], and here it runs. One real case: [what goes in, what comes out, a number]. In the code, this part matters most: I chose [this] over [that], because [reason]. This test shows that [the risky case] works. What's missing is [the gap]. It took me [the hours], and with one more day I'd do [the next step]. The readme says how to start it.\"",
      points: ["**It runs, in the first half minute.** They see it before you explain it.", "**One real case.** What goes in, what comes out, and one number.", "**One or two choices.** What you took, what you turned down, and why.", "**A test, and a limit.** How you know that it's right, and what doesn't work yet.", "**The end.** The hours, the next step, and how to start it."],
      basis: "sample",
      own: "The invoices are made up. Keep the order, and use your own project and your own numbers. The words take a good minute, and the rest of the time is for the screen.",
      s: "rootly coframe c_composio c_luma c_xai"
    }
  ]);
})();
