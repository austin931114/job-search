// Term cards, primary topic Practical code under time. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "live-coding",
    "term": "Live coding",
    "full": "",
    "topic": "livecoding",
    "match": [
      "live coding",
      "live-coding",
      "coding round",
      "coding rounds"
    ],
    "short": "You write or fix code while an interviewer watches, mostly for 45 to 60 minutes.",
    "more": "For forward deployed jobs it is often practical: clean a file, call a service, find a bug, change code that somebody else wrote. They listen as much as they read, so say what you are thinking.",
    "ex": "\"Here are two files from a customer. Tell us which orders are missing in the second one.\"",
    "vs": "In a take-home, nobody sees your way. In live coding, the way is half of the grade.",
    "test": "Practice out loud: ask, plan in two sentences, write the simple version, test it, talk about limits.",
    "see": [
      "take-home",
      "edge-case",
      "clarifying-question"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:live-coding"
    ]
  },
  {
    "id": "clarifying-question",
    "term": "Clarifying question",
    "full": "",
    "topic": "livecoding",
    "match": [
      "clarifying question",
      "clarifying questions"
    ],
    "short": "A question whose answer changes what you build.",
    "more": "Two or three are enough. Ask about the input, the odd cases, and what the result is used for. Say what you will do with the answer.",
    "ex": "\"If the same order comes twice, should I keep the newer one?\"",
    "vs": "\"How many employees do you have?\" may be interesting, but it changes nothing here.",
    "test": "Before you type, ask one question about the data and one about the result.",
    "see": [
      "live-coding",
      "problem-statement"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:clarifying-question"
    ]
  },
  {
    "id": "happy-path",
    "term": "Happy path",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "happy path"
    ],
    "short": "The normal case, where the input is clean and nothing goes wrong.",
    "more": "Make it work first, so that you have something to show. Then add the cases that hurt, one after the other.",
    "ex": "Ten clean rows go in, and three customers with the right totals come out.",
    "vs": "Edge cases start where the happy path ends.",
    "test": "Say it: \"This is the happy path. Next I'll take an empty file and a missing amount.\"",
    "see": [
      "edge-case"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:happy-path"
    ]
  },
  {
    "id": "unit-test",
    "term": "Unit test",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "unit test",
      "unit tests"
    ],
    "short": "A small check in code: for this input, this function must give that result.",
    "more": "In an interview, two or three short ones are enough. Take one normal case and one that could break it. You can use plain `assert` lines.",
    "ex": "`assert to_cents({\"amount\": \"1,200.50\"}) == 120050`",
    "vs": "An example shows how it works. A test tells you when it stops working.",
    "test": "Write the first test before you improve anything. Then you can change the code without fear.",
    "see": [
      "edge-case",
      "regression-set"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:unit-test"
    ]
  },
  {
    "id": "reproduce-a-bug",
    "term": "Reproduce a bug",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "reproduce the bug",
      "reproduce a bug",
      "reproduce it"
    ],
    "short": "Make the mistake happen again, on purpose, with the smallest input that still shows it.",
    "more": "If you can't make it happen, you can't know that you fixed it. Cut the input in half, again and again, until only the bad row is left.",
    "ex": "The import fails with 4,000 rows. It also fails with row 2,817 alone.",
    "vs": "Guessing changes the code until it looks right. Reproducing shows you what is wrong.",
    "test": "Say: \"First I want to see it fail with one row.\"",
    "see": [
      "stack-trace",
      "unit-test"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:reproduce-a-bug"
    ]
  },
  {
    "id": "off-by-one",
    "term": "Off-by-one error",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "off-by-one",
      "off by one"
    ],
    "short": "A loop or a range that ends one step too early or too late.",
    "more": "Typical places are the last page of an API, the last day of a month, and the end of a list. Try the smallest numbers: none, one, exactly one full page.",
    "ex": "250 records at 100 per page need three calls. The code stops after two.",
    "vs": "A wrong rule gives wrong results everywhere. An off-by-one error shows only at the edges.",
    "test": "For every loop, say out loud what happens in the last round.",
    "see": [
      "edge-case",
      "pagination"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:off-by-one"
    ]
  },
  {
    "id": "trace-by-hand",
    "term": "Trace by hand",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "trace by hand",
      "trace it by hand"
    ],
    "short": "Go through the code line by line with a tiny input, and write down the values.",
    "more": "It finds most small mistakes, and it shows the interviewer how you think. It also helps when you read code that you have never seen.",
    "ex": "\"The list is 5, 0, 0, 7. Now s is 0, so it goes. The loop moves on, and s is 7.\"",
    "vs": "A debugger shows you the values. Here you say them yourself, before you run it.",
    "test": "Do it once before you say \"I'm done\".",
    "see": [
      "off-by-one",
      "live-coding"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "se-fde:trace-by-hand"
    ]
  }
]);
