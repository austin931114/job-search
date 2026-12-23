// Quiz questions, primary topic birounds (interview rounds, take-homes and AI rules). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-rnd-01",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The interviewer puts a SQL question on the shared screen. What do you do before you type?",
    "o": [
      "Say it back in your own words, and ask what one row of each table means",
      "Open with the window function you expect to need",
      "Read it in silence until you have worked out the whole query in your head",
      "Ask whether they prefer common table expressions or subqueries"
    ],
    "a": [
      0
    ],
    "e": "Amazon tells BI engineer candidates to write down the requirements first and to keep asking questions. Ties, missing values and canceled orders are worth one question each. Write the answers as comments, and check against them at the end.",
    "w": [
      "",
      "You may solve the wrong problem quickly.",
      "They can only judge what they hear and see.",
      "That is a style choice, and it can wait."
    ],
    "s": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
    "from": [
      "bi-ae:ae-rnd-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-02",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Tomorrow you have a live round. Nobody has said whether AI tools are allowed. What do you do?",
    "o": [
      "Use one, and mention it only if they ask",
      "Use one only for syntax, since that is not really cheating",
      "Ask the recruiter, and use none unless they say yes",
      "Skip the question, because asking makes you look unsure"
    ],
    "a": [
      2
    ],
    "e": "Rules differ between employers, and between rounds at one employer. Datadog allows none in live rounds unless it tells you in advance. GitLab welcomes open use in technical assessments if you can explain it. So ask before each round.",
    "w": [
      "Datadog says that failing to disclose it can end your application.",
      "The rule is theirs to set, and many live rounds allow no AI at all.",
      "",
      "Asking about the rules is normal. Employers publish these rules because people ask."
    ],
    "s": "https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/",
    "from": [
      "bi-ae:ae-rnd-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-03",
    "t": "birounds",
    "topics": [
      "birounds",
      "pipelines"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Two hours into a three-hour take-home, you find that 3% of rows have a station ID that does not exist. What do you do first?",
    "o": [
      "Delete those rows and carry on",
      "Work out how much of the total they hold",
      "Email the company and wait for an answer",
      "Rebuild the station table so that every ID exists"
    ],
    "a": [
      1
    ],
    "e": "Rows are not money. If the 3% hold 20% of revenue, this matters more than anything left on your list. Fix the IDs you can prove, put the rest under \"Unknown station\" so that the total still matches, and say so in the README. Some homework has faults planted in it, to see whether you notice.",
    "w": [
      "Your total no longer matches the source, and nobody knows why.",
      "",
      "You have an hour left. Choose a rule, write it down, and ask in the debrief.",
      "You would be inventing stations."
    ],
    "s": "https://getthedataoffer.substack.com/p/inside-the-data-interview-tim-frazer",
    "from": [
      "bi-ae:ae-rnd-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-04",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which README line helps the person who grades your take-home most?",
    "o": [
      "\"All tests pass.\"",
      "\"I would add more tests with more time.\"",
      "\"Built with the latest version of dbt, and finished in under three hours.\"",
      "\"Refunds that cross a month end are not handled: 2 rows, $40.\""
    ],
    "a": [
      3
    ],
    "e": "A gap with a count and an amount shows judgment, and it lets the reader decide whether it matters. In the debrief they will ask what you assumed and what you would do next, so the README is also your script.",
    "w": [
      "It does not say what the tests prove.",
      "Everyone writes this. It names no real gap.",
      "Neither fact says whether the answer is right.",
      ""
    ],
    "s": "https://incident.io/blog/our-data-interview-process",
    "from": [
      "bi-ae:ae-rnd-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-05",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "\"Walk me through a project you are proud of.\" Which opening works best?",
    "o": [
      "\"I used dbt, Snowflake, Airflow and Looker to build a modern analytics platform.\"",
      "\"We modernized the whole data stack for the company.\"",
      "\"Operations had two numbers for the same thing, so nobody trusted either.\"",
      "\"It has 140 models and 600 tests.\""
    ],
    "a": [
      2
    ],
    "e": "Start with who had a problem and what it cost them. Then your part, the hard choice, the result, and what you would do differently. Monzo asks for the problem, the impact, the trade-offs, how it was used and what you learned.",
    "w": [
      "A list of tools does not say what was hard, or why it mattered.",
      "\"We\" hides your part, and nobody can check it.",
      "",
      "Size is not a result."
    ],
    "s": "https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo",
    "from": [
      "bi-ae:ae-rnd-05"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-06",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The interviewer asks, \"What was your part in that?\" What are they checking?",
    "o": [
      "Whether you did the work you just described",
      "Whether you are willing to work alone",
      "Whether your team was too small for the project",
      "Whether you will criticize the people you worked with"
    ],
    "a": [
      0
    ],
    "e": "Monzo puts it plainly: \"we're interviewing you, not your team\". Say \"I\" for your work, and name what others did. \"I wrote the model. A teammate built the dashboard\" is a strong answer.",
    "w": [
      "",
      "Working with others is fine. They want to know which part was yours.",
      "The size of the team is not the point.",
      "Blaming others counts against you."
    ],
    "s": "https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo",
    "from": [
      "bi-ae:ae-rnd-06"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-07",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "In a role-play, a director says, \"I need a churn dashboard by Friday.\" What is the best first reply?",
    "o": [
      "\"Yes, no problem.\"",
      "\"That is not possible in three days.\"",
      "\"Please open a ticket, and we will put it in the next sprint if there is room.\"",
      "\"What will you decide with it, and what counts as a lost customer?\""
    ],
    "a": [
      3
    ],
    "e": "Two or three questions first, then a choice: \"One number with a trend by Friday, or the full breakdown by the 15th.\" Say what Friday's version leaves out. Managers from dbt Labs and Vercel describe rounds that copy a meeting with a stakeholder.",
    "w": [
      "You have promised something nobody has defined.",
      "True or not, it ends the talk without another option.",
      "It hides behind a process. The round tests how you work with people.",
      ""
    ],
    "s": "https://getthedataoffer.substack.com/p/inside-the-data-interview-brandon",
    "from": [
      "bi-ae:ae-rnd-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-08",
    "t": "birounds",
    "topics": [
      "birounds",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Ten minutes are left. Your query returns 150 kWh, but the sessions table adds up to 110. What do you say?",
    "o": [
      "Nothing yet, so that you can fix it before they notice",
      "\"My total is 150 and the source says 110, so something repeats.\"",
      "\"The logic is right, so the sessions table must be missing some rows.\"",
      "\"I will add `DISTINCT` and we should be fine.\""
    ],
    "a": [
      1
    ],
    "e": "Say what you see, then find the step: count the rows before and after each join. Total the fees to one row per session, join again, and check that 110 comes back. Catching your own mistake out loud shows the habit they are looking for.",
    "w": [
      "They can see the screen. Going quiet costs you the point you could win here.",
      "",
      "Check your own joins before you blame the source.",
      "It may hide the repeat, and it can merge real rows that look the same."
    ],
    "s": "https://getthedataoffer.substack.com/p/what-interviewers-are-actually-looking",
    "from": [
      "bi-ae:ae-rnd-08"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-09",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "\"Tell me about a number you published that turned out to be wrong.\" Which answer is weakest?",
    "o": [
      "\"A manager noticed that my report counted some charges twice.\"",
      "\"I found it myself two weeks later, and I had to correct a slide.\"",
      "\"I test my work, so that has never happened to me.\"",
      "\"The definition changed, and I missed it for one month.\""
    ],
    "a": [
      2
    ],
    "e": "One recruiting firm's guide says a person who claims it has never happened is either very new or not paying attention. Pick a real case and cover four things: how wrong it was, who found it, what you told people and when, and what stops it now.",
    "w": [
      "This is a good start. Add whom you told, how fast, and what now stops it.",
      "Honest and specific. Say what you changed afterward.",
      "",
      "A real cause that you can explain is fine."
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rnd-09"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-rnd-10",
    "t": "birounds",
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Amazon's BI engineer loop has five interviews with two or three behavioral questions each. How many stories should you prepare?",
    "o": [
      "Two or three strong ones",
      "About ten",
      "One for each Leadership Principle, word for word",
      "None, because the loop is technical"
    ],
    "a": [
      1
    ],
    "e": "Five interviews with two or three questions each make 10 to 15. Match every story to one of the Leadership Principles, and practice each one out loud in two or three minutes.",
    "w": [
      "You would repeat yourself by the second interview.",
      "",
      "Reciting shows. Know the facts of each story, and tell it fresh.",
      "Every interviewer asks behavioral questions."
    ],
    "s": "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer",
    "from": [
      "bi-ae:ae-rnd-10"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-rnd-11",
    "t": "birounds",
    "topics": [
      "birounds",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The editor cannot run your query. How do you check it?",
    "o": [
      "Read it once more from top to bottom",
      "Ask the interviewer whether it is right",
      "Tell them that you would normally run it on real data first, and then move on",
      "Work through three rows by hand: a normal one, a tie and a missing match"
    ],
    "a": [
      3
    ],
    "e": "A tie and a key with no match are the rows most likely to break a query. Say the result for each one aloud. If a 20 kWh session comes out as 40, you have found a join that repeats rows. An interviewer who runs SQL screens says that missed edge cases are a common way to fail.",
    "w": [
      "Reading finds typing mistakes, not wrong logic.",
      "They want to see how you would find out.",
      "True, but it leaves the question open.",
      ""
    ],
    "s": "https://getthedataoffer.substack.com/p/what-interviewers-are-actually-looking",
    "from": [
      "bi-ae:ae-rnd-11"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-rnd-12",
    "t": "birounds",
    "topics": [
      "birounds",
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You were allowed to use AI on a take-home. In the debrief they ask how you used it. Which answer is strongest?",
    "o": [
      "\"It drafted the staging models. One join was wrong, and I caught it by checking the total.\"",
      "\"Only a little, for formatting.\"",
      "\"It wrote most of the project from one long prompt, and everything ran the first time I tried it.\"",
      "\"I would rather not say, since everyone does it.\""
    ],
    "a": [
      0
    ],
    "e": "Say what it did, how you checked it, and one thing it got wrong. You must be able to explain every line as your own. Know the rule before you start: for a take-home, GitLab lets you research with AI, but you must cite it and answer in your own words.",
    "w": [
      "",
      "If it did more than that, this is the answer that can end your application.",
      "Running is not the same as right, and nobody seems to have checked.",
      "GitLab asks candidates to say when they used AI, and which tools."
    ],
    "s": "https://about.gitlab.com/jobs/ai-interview-process/",
    "from": [
      "bi-ae:ae-rnd-12"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
