// Quiz questions, primary topic Practical code under time. Original practice questions written from the source in s.
// Fields: see demo.js. None is an employer's interview question.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "lc-01",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "\"Write a function that merges two customer lists.\" You have 40 minutes and a shared editor. What comes first?",
    "o": [
      "Type the function at once, and ask when something is unclear",
      "Ask what makes two customers the same and which list wins when they differ. Then write one tiny example with the result",
      "Ask which design pattern and which naming style they would like to see in the solution",
      "Write tests for empty lists, wrong types and very long names, and only then ask about the task"
    ],
    "a": [
      1
    ],
    "e": "The task is open on purpose. \"The same customer\" can mean the same email or the same number, and your code depends on the answer. The tiny example becomes your first test, and it shows that you both mean the same thing. A Cresta recruiter describes a person with working code who was turned down, because they had asked nothing and compared nothing.",
    "w": [
      "You may write the right code for the wrong question.",
      "",
      "Style matters little here. What the code should do matters first.",
      "Tests are good, but you don't know yet what the right result is."
    ],
    "s": "https://richcareers.substack.com/p/an-engineer-passed-the-technical",
    "from": [
      "se-fde:lc-01"
    ]
  },
  {
    "id": "lc-02",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "The service has 250 records, and sends up to 100 per page. What does `fetch_all` return?",
    "x": "def fetch_all(get):\n    rows, page = [], 1\n    while True:\n        data = get(page)\n        if len(data) < 100:\n            break\n        rows.extend(data)\n        page += 1\n    return rows",
    "o": [
      "All 250 records, in three calls",
      "300 records, because the code reads the last page twice",
      "200 records, because the last page is thrown away",
      "Nothing, because the loop never ends"
    ],
    "a": [
      2
    ],
    "e": "The third page has only 50 records, so the loop stops before it adds them. Add the rows first, and then decide if there is another page. Better still, follow what the service tells you. GitHub, for example, sends the address of the next page in the `link` header of its answer.",
    "w": [
      "The three calls are right, but the rows of the third one are never added.",
      "Each page is read once.",
      "",
      "It ends at the first page with fewer than 100 records."
    ],
    "s": "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api",
    "from": [
      "se-fde:lc-02"
    ]
  },
  {
    "id": "lc-03",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "You get this function in a file that you have never seen. What does the last line print?",
    "x": "def pick(rows, key=\"id\"):\n    best = {}\n    for r in rows:\n        k = r[key]\n        if k not in best or r[\"at\"] > best[k][\"at\"]:\n            best[k] = r\n    return list(best.values())\n\nrows = [\n    {\"id\": 7, \"at\": \"2026-12-01\", \"city\": \"Reston\"},\n    {\"id\": 9, \"at\": \"2026-12-02\", \"city\": \"Vienna\"},\n    {\"id\": 7, \"at\": \"2026-12-03\", \"city\": \"Herndon\"},\n    {\"id\": 9, \"at\": \"2026-12-02\", \"city\": \"Fairfax\"},\n]\nprint([r[\"city\"] for r in pick(rows)])",
    "o": [
      "`['Herndon', 'Vienna']`",
      "`['Reston', 'Vienna']`",
      "`['Herndon', 'Fairfax']`",
      "`['Vienna', 'Herndon']`"
    ],
    "a": [
      0
    ],
    "e": "It keeps one row for each id: the one with the latest date. For id 7 that is Herndon. For id 9, both rows have the same date. The check is `>` and not `>=`, so the first one stays. When you read code out loud, say three things: what goes in, what comes out, and what happens with a tie. Dates written as year, month, day compare correctly even as text.",
    "w": [
      "",
      "Reston is the older row for id 7. The later date replaces it.",
      "Fairfax has the same date as Vienna, and `>` does not replace a row on a tie.",
      "A dictionary keeps the order in which its keys came in. Id 7 came first."
    ],
    "s": "https://docs.python.org/3/library/stdtypes.html#mapping-types-dict",
    "from": [
      "se-fde:lc-03"
    ]
  },
  {
    "id": "lc-04",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "The goal is to drop the zeros. What does this code print?",
    "x": "sizes = [5, 0, 0, 7]\nfor s in sizes:\n    if s == 0:\n        sizes.remove(s)\nprint(sizes)",
    "o": [
      "`[5, 7]`",
      "`[5, 0, 7]`",
      "`[5, 0, 0, 7]`",
      "An error, because the list changes during the loop"
    ],
    "a": [
      1
    ],
    "e": "When the first zero is removed, everything after it moves one place to the left. The loop goes on with the next place, so it jumps over the second zero. The Python tutorial warns about this. It suggests looping over a copy, or building a new list: `[s for s in sizes if s != 0]`.",
    "w": [
      "That is the goal, but one zero is skipped.",
      "",
      "The first zero does get removed.",
      "A dictionary would raise an error here. A list does not."
    ],
    "s": "https://docs.python.org/3/tutorial/controlflow.html",
    "from": [
      "se-fde:lc-04"
    ]
  },
  {
    "id": "lc-05",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "These four addresses belong to two people. What does the last line print, and how do you fix it?",
    "x": "emails = [\"ana@shop.example\", \"Ana@shop.example\",\n          \"ana@shop.example \", \"li@shop.example\"]\nprint(len(set(emails)))",
    "o": [
      "`2`. Nothing has to be fixed",
      "`3`. Remove the space at the end of the third address with `strip()`",
      "`4`. Use a list and not a set",
      "`4`. Clean each address with `strip().lower()` before you compare"
    ],
    "a": [
      3
    ],
    "e": "A set compares text exactly, so a capital letter or a space at the end makes a new value. After cleaning, two are left. In an interview, ask first if the rule is right: \"May I treat Ana and ana as the same person?\" Then count how many rows the cleaning changed, because the customer will want to know.",
    "w": [
      "Two is the number of people. The set sees four different texts.",
      "There are four values, and the capital letter would still be a problem.",
      "A list has four entries as well. What is missing is the cleaning.",
      ""
    ],
    "s": "https://docs.python.org/3/library/stdtypes.html#str.strip",
    "from": [
      "se-fde:lc-05"
    ]
  },
  {
    "id": "lc-06",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "An invoice tool compares totals like this, and some correct invoices are refused. What does the line print, and what do you use for money?",
    "x": "print(0.10 + 0.20 == 0.30)",
    "o": [
      "`False`. Count in whole cents, or use `Decimal`",
      "`True`. The mistake must be somewhere else in the tool",
      "`False`. Put `round()` around the whole comparison",
      "An error, because numbers with a decimal point can't be compared"
    ],
    "a": [
      0
    ],
    "e": "0.1 has no exact form in binary, so tiny differences appear when you add. Whole cents are exact. `Decimal` is exact too, if you make it from text, such as `Decimal('0.10')`.",
    "w": [
      "",
      "It prints `False`, and that is why correct invoices are refused.",
      "The comparison gives true or false. The rounding has to happen before it.",
      "Python compares them without an error. Only the result is a surprise."
    ],
    "s": "https://docs.python.org/3/tutorial/floatingpoint.html",
    "from": [
      "se-fde:lc-06"
    ]
  },
  {
    "id": "lc-07",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "The customer asks for the average order in both stores together. The code says 30. What is the right answer?",
    "x": "Store A: 100 orders, 10 dollars on average\nStore B:  10 orders, 50 dollars on average\n\nfrom statistics import fmean\nprint(fmean([10, 50]))     # 30.0",
    "o": [
      "30, because it is the average of the two stores",
      "About 45, because the orders in store B are larger",
      "About 13.64, because store A has ten times as many orders",
      "Nobody can know it without a full list of all 110 orders and amounts"
    ],
    "a": [
      2
    ],
    "e": "All orders together are 100 x 10 + 10 x 50 = 1,500 dollars for 110 orders, so 13.64 dollars. An average of averages is right only when the groups have the same size. `fmean` can take weights: `fmean([10, 50], weights=[100, 10])`. When a customer shows you a report, this is a good first thing to check.",
    "w": [
      "This counts ten orders as much as a hundred.",
      "Store B has fewer orders, so it should count less and not more.",
      "",
      "The number of orders and the average of each store are enough to get the total."
    ],
    "s": "https://docs.python.org/3/library/statistics.html#statistics.fmean",
    "from": [
      "se-fde:lc-07"
    ]
  },
  {
    "id": "lc-08",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "You get a project with 2,000 lines that you have never seen. One of its 60 tests fails, and you have 45 minutes. What do you do first?",
    "o": [
      "Read all files from top to bottom, so that you understand the whole project",
      "Run only the failing test, read the last line of the message, and open the function that it names",
      "Write the failing function again in your own style, because that is faster than reading it",
      "Change small things near the error, one after the other, until the test passes"
    ],
    "a": [
      1
    ],
    "e": "The failing test is your map. One test runs in seconds, and its message tells you where to look. Palantir's page on existing code asks: did you have to read every line of every file, or can you form an idea, test it, and improve it? Say your idea before you change something: \"I think that the date is empty here.\"",
    "w": [
      "The time is over before you reach the problem.",
      "",
      "You lose cases that the old code handles, and you don't know them yet.",
      "It may pass for the wrong reason, and then you can't explain it."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/",
    "from": [
      "se-fde:lc-08"
    ]
  },
  {
    "id": "lc-09",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "A customer's import stops with this message. What happened?",
    "x": "Traceback (most recent call last):\n  File \"load.py\", line 19, in <module>\n    main()\n  File \"load.py\", line 15, in main\n    total += to_cents(row)\n             ^^^^^^^^^^^^^\n  File \"load.py\", line 9, in to_cents\n    return round(float(row[\"amount\"]) * 100)\n                 ^^^^^^^^^^^^^^^^^^^^\nValueError: could not convert string to float: '1,200.50'",
    "o": [
      "Line 19 of `load.py` has a mistake",
      "The column `amount` is missing in the file that the customer sent",
      "The total became too large for Python",
      "One amount has a comma in it, and `float` can't read it"
    ],
    "a": [
      3
    ],
    "e": "Read it from the bottom. The last line says what happened, and here it even shows the value. The lines above it show the way there. The quick fix is to take out the comma before `float`. Then ask the better questions: how many rows look like this, and does a comma ever stand for the decimal point in their files?",
    "w": [
      "Line 19 only started the program. Begin at the last line of the message.",
      "Then the last line would say `KeyError`.",
      "Nothing here is about size, and Python handles very large numbers.",
      ""
    ],
    "s": "https://docs.python.org/3/tutorial/errors.html",
    "from": [
      "se-fde:lc-09"
    ]
  },
  {
    "id": "lc-10",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "This function returns the hour with the most orders. Which two inputs are the most useful tests? Choose two.",
    "x": "from collections import Counter\n\ndef busiest(hours):\n    return Counter(hours).most_common(1)[0][0]",
    "o": [
      "`[9, 9, 14]`, `[9, 9, 15]` and `[9, 9, 16]`",
      "`[]`, a day without any orders",
      "A list with a million random hours",
      "`[14, 9]`, two hours with the same count"
    ],
    "a": [
      1,
      3
    ],
    "e": "The empty list stops the function with an `IndexError`. With a tie it returns 14, the hour that came first, and the customer may want something else. Both tests tell you something new. Palantir gives the same advice for coding rounds: think about edge cases, and about the ways in which your code could break.",
    "w": [
      "The same case three times. One of them is enough.",
      "",
      "You don't know the right answer, so you can't check the result.",
      ""
    ],
    "s": "https://www.palantir.com/careers/getting-hired/writing-good-code/",
    "from": [
      "se-fde:lc-10"
    ]
  },
  {
    "id": "lc-11",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "In this round you may use an AI assistant. It writes 60 lines, and your one example passes. What next?",
    "o": [
      "Read the code, explain its main steps out loud, and try a case that should be hard for it",
      "Hand it in. The example passes, and the time is short",
      "Ask the assistant if the code is right, let it repair what it finds, and hand it in when it says yes",
      "Delete it, and write everything yourself to show that you can"
    ],
    "a": [
      0
    ],
    "e": "When the tool is allowed, they watch how you steer it and how you check it. At Sierra, for example, people build for two hours with the AI tools of their choice. Then the interviewers go through the code with them, and ask how they used AI along the way. So you must be able to explain every line, and to change it.",
    "w": [
      "",
      "One example proves little. The next question may be about line 30.",
      "It can say yes and be wrong. A test gives you a fact.",
      "They allowed the tool because they want to see you work with it."
    ],
    "s": "https://sierra.ai/blog/the-ai-native-interview",
    "from": [
      "se-fde:lc-11"
    ]
  },
  {
    "id": "lc-12",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "q": "Ten minutes are left. Your code is right, but slow for large files, and there is no test yet. What is the best use of the time?",
    "o": [
      "Write it again in the fast way, because slow code makes a bad impression, and hope that it works in time",
      "Add a comment to every line, so that it is easy to read",
      "Leave it as it is. Test one odd case, and say in two sentences how you would make it faster",
      "Stop here, and ask the interviewer how you did"
    ],
    "a": [
      2
    ],
    "e": "Working code that you understand is worth more than fast code that is half finished. Name the limit yourself: \"This compares every pair. For a million rows I'd use a dictionary.\" Palantir's advice for open problems fits here too: deliver a working idea first, and expand it afterwards.",
    "w": [
      "If it isn't finished, you have nothing that works.",
      "Comments on every line help nobody. Good names do more.",
      "",
      "Ten minutes are a sixth of an hour. You can still show how you think about mistakes."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:lc-12"
    ]
  },
  {
    "id": "lc-13",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "You must find the customer for each of 200,000 orders. There are 10,000 customers. Your first version has a loop inside a loop. What is the usual fix?",
    "o": [
      "Sort both lists first, and keep the two loops as they are",
      "Put the customers into a dictionary by their id. Then each order needs one lookup",
      "Run the two loops on more processor cores at the same time",
      "Read the orders in small parts of 1,000 rows, and use the two loops for each part, one after the other"
    ],
    "a": [
      1
    ],
    "e": "The two loops need up to 10,000 x 200,000 comparisons, and that is 2 billion. With a dictionary it is 10,000 steps to fill it, and 200,000 lookups. A lookup takes about the same time on average, however large the dictionary is.",
    "w": [
      "Sorting alone changes nothing if both loops still run in full.",
      "",
      "Eight cores still leave 250 million comparisons for each one.",
      "The number of comparisons stays the same."
    ],
    "s": "https://docs.python.org/3/builtins/time-complexity.html",
    "from": [
      "se-fde:lc-13"
    ]
  },
  {
    "id": "lc-14",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "q": "Your function adds up the sales per customer, and it works. The interviewer says: \"Now the file is larger than the memory of the computer.\" What do you say first?",
    "o": [
      "\"Then the customer needs a larger computer.\"",
      "\"That was not a part of the task, so I left it out.\"",
      "\"I'd read the file line by line, and keep only one total per customer. How many customers are there?\"",
      "\"Then I'd use Spark on a small cluster, because it is made for files that don't fit on one computer.\""
    ],
    "a": [
      2
    ],
    "e": "Say what stays and what changes, and ask the one question that decides. If there are a few thousand customers, their totals fit into memory, however long the file is. The Python tutorial calls reading a file line by line memory efficient. A larger tool may be right later, but show first that you know what takes up the space.",
    "w": [
      "Sometimes true. But it skips the thinking that they asked for.",
      "Changes like this are a normal part of the round.",
      "",
      "A name is not a plan. What would it do with the rows?"
    ],
    "s": "https://docs.python.org/3/tutorial/inputoutput.html",
    "from": [
      "se-fde:lc-14"
    ]
  }
]);
