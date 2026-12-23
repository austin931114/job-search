// Quiz questions, primary topic aidata (data for AI tools). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-aid-01",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "An AI assistant says October revenue is exactly twice what you expect. Its query ran without errors. What do you suspect first?",
    "o": [
      "The model behind the assistant is too old for this kind of question",
      "A rounding problem",
      "A table that holds both daily and monthly rows",
      "A time zone that is wrong by one day"
    ],
    "a": [
      2
    ],
    "e": "Snowflake shows this case in its documentation: one table held daily and monthly rows for the same sales, and two of the totals came out exactly 2.00 times too high (a third was 1.94 times). Nothing in the answer looked wrong. Keep one grain per table, or split it in two.",
    "w": [
      "A newer model reads the same table and can make the same mistake.",
      "Rounding moves the last digit. It does not double a total.",
      "",
      "That shifts sales near midnight, a small part of the month."
    ],
    "s": "https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/mixed-grain-and-verified-queries",
    "from": [
      "bi-ae:ae-aid-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-aid-02",
    "t": "aidata",
    "topics": [
      "aidata",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You review a query that an AI tool wrote. Which check catches the most costly mistakes?",
    "o": [
      "Compare one total with a number you already trust",
      "Check that the query runs",
      "Check that the column names look right and belong to the right tables",
      "Ask the same tool whether the query is correct"
    ],
    "a": [
      0
    ],
    "e": "Then ask what one row is before and after each join, whether the last day is included, and what the filters left out. dbt Labs, which sells a semantic layer, puts the danger this way: SQL written by AI fails by giving a wrong number that looks right.",
    "w": [
      "",
      "A wrong query can run perfectly.",
      "They usually do. The mistakes hide in joins, dates and filters.",
      "It can agree with its own mistake."
    ],
    "s": "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026",
    "from": [
      "bi-ae:ae-aid-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-aid-03",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which column description helps an AI tool the most?",
    "o": [
      "\"amount\"",
      "\"Important revenue field. Please use it with care, and ask finance if unsure.\"",
      "\"Sum of amt_2 where flag = 1\"",
      "\"US dollars, after refunds, before tax, by the date the charge started\""
    ],
    "a": [
      3
    ],
    "e": "Snowflake advises describing every table and column. Which facts go in is our advice: say the unit, what is included, what is left out, and which date applies. A new analyst needs the same four facts. If a person would misread the table, so will the tool.",
    "w": [
      "It repeats the name and adds nothing.",
      "A warning without a rule.",
      "It copies the code. It does not say what the number means.",
      ""
    ],
    "s": "https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling",
    "from": [
      "bi-ae:ae-aid-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-aid-04",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Sales wants to ask an AI assistant about revenue, and you have two weeks. What do you give it first?",
    "o": [
      "Every table in the warehouse, so that nothing is missing",
      "One small star schema of 5 to 10 tables, with clear descriptions",
      "The original source tables, since they have the most detail",
      "A single table that holds daily, weekly and monthly totals together"
    ],
    "a": [
      1
    ],
    "e": "Snowflake suggests starting small. Collect real questions from the sales team, model that one subject, define each metric once, and test with questions whose answers you know. Grow from there.",
    "w": [
      "More tables mean more ways to join them wrongly.",
      "",
      "In one published test, answers were right far less often on original tables than on modeled ones.",
      "Mixed grains can double a total without any warning."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling",
    "from": [
      "bi-ae:ae-aid-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-aid-05",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You asked the assistant ten test questions, and it got all ten right. Is it ready for the whole company?",
    "o": [
      "Yes, ten out of ten is enough",
      "No, because an AI tool can never be trusted with numbers that people use",
      "Not yet: ask them several times, then start with a few people",
      "Yes, if the model behind it is the newest one"
    ],
    "a": [
      2
    ],
    "e": "Microsoft says Copilot \"doesn't always produce the exact same response, even with the same input\". So repeat each question. Then release it to a small group, read what they ask, and turn every wrong answer into a new test question.",
    "w": [
      "One run proves one run.",
      "It can, with tested questions and defined metrics.",
      "",
      "A newer model still reads your tables and your descriptions."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai",
    "from": [
      "bi-ae:ae-aid-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-aid-06",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "When a question cannot be answered, what does a semantic layer do that free AI-written SQL often does not?",
    "o": [
      "It gives an error instead of a wrong number",
      "It writes the missing data",
      "It guesses the closest metric",
      "It sends the question to the data team"
    ],
    "a": [
      0
    ],
    "e": "A defined metric either exists or it does not. AI-written SQL nearly always returns something. For numbers that people rely on, let the tool ask for a defined metric. Free SQL is fine for exploring, if a person reads the query.",
    "w": [
      "",
      "No tool can create data that is not there.",
      "That is what free SQL tends to do.",
      "It only answers, or refuses."
    ],
    "s": "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026",
    "from": [
      "bi-ae:ae-aid-06"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-aid-07",
    "t": "aidata",
    "topics": [
      "aidata",
      "sql"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "An AI tool wrote `WHERE started_at BETWEEN '2026-10-01' AND '2026-10-31'` for October sessions. `started_at` is a timestamp. What is wrong?",
    "o": [
      "`BETWEEN` leaves out both end dates",
      "Nothing, because October has 31 days",
      "It also counts November 1",
      "Almost all of October 31 is missing"
    ],
    "a": [
      3
    ],
    "e": "`'2026-10-31'` becomes midnight at the start of that day, so every later session on the 31st is dropped. Write `started_at >= '2026-10-01' AND started_at < '2026-11-01'`. This is a common fault in SQL written by people, too.",
    "w": [
      "It includes both ends. The trouble is what the second end means.",
      "The date alone means midnight at the start of the 31st.",
      "The range ends before that.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/functions-comparison.html",
    "from": [
      "bi-ae:ae-aid-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-aid-08",
    "t": "aidata",
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What is a verified query in Snowflake's semantic views?",
    "o": [
      "A query that has been running for more than 30 days",
      "A question with a checked SQL answer, kept as an example for the tool",
      "A query that only administrators may run, because it reads private tables",
      "A query that Snowflake has made faster"
    ],
    "a": [
      1
    ],
    "e": "When someone asks a similar question, the assistant can follow the example instead of inventing a join. Start with the questions people ask most (our advice).",
    "w": [
      "Age does not make a query right.",
      "",
      "It has nothing to do with rights.",
      "It is about being right, not about speed."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository",
    "from": [
      "bi-ae:ae-aid-08"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);
