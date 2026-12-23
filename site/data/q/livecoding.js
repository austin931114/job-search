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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "more"
    },
    "q": "\"Write a function that merges two customer lists.\" You have 40 minutes and a shared editor. What comes first?",
    "o": [
      "Type the function at once, because time is short, and ask when something is unclear on the way",
      "Ask when two customers are the same and which list wins. Then write one tiny example",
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "The service has 250 records, and sends up to 100 per page. What does `fetch_all` return?",
    "x": "def fetch_all(get):\n    rows, page = [], 1\n    while True:\n        data = get(page)\n        if len(data) < 100:\n            break\n        rows.extend(data)\n        page += 1\n    return rows",
    "o": [
      "All 250 records, in three calls",
      "300 records, because the code reads the last page twice",
      "200 records, because the last page is thrown away",
      "Nothing, because the loop never ends and keeps on asking for pages"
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "less"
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
    "s": "https://docs.python.org/3/builtins/stdtypes.html#typesmapping",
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "data-ai": "less"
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
      "livecoding",
      "python"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more",
      "data-ai": "more"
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
    "s": "https://docs.python.org/3/builtins/stdtypes.html#str.strip",
    "from": [
      "se-fde:lc-05"
    ]
  },
  {
    "id": "lc-06",
    "t": "livecoding",
    "topics": [
      "livecoding",
      "python"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "bi-ae": "less",
      "data-ai": "less"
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
      "livecoding",
      "python"
    ],
    "roles": [
      "solutions",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "The customer asks for the average order in both stores together. The code says 30. What is the right answer?",
    "x": "Store A: 100 orders, 10 dollars on average\nStore B:  10 orders, 50 dollars on average\n\nfrom statistics import fmean\nprint(fmean([10, 50]))     # 30.0",
    "o": [
      "30, because it is the average of the two stores",
      "About 45, because the orders in store B are five times as large",
      "About 13.64, because store A has ten times as many orders",
      "Nobody can know it without a full list of all 110 orders and amounts"
    ],
    "a": [
      2
    ],
    "e": "All orders together are 100 x 10 + 10 x 50 = 1,500 dollars for 110 orders, so 13.64 dollars. An average of averages is safe only when the groups have the same size. `fmean` can take weights: `fmean([10, 50], weights=[100, 10])`. When a customer shows you a report, this is a good first thing to check.",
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "more"
    },
    "q": "You get a project with 2,000 lines that you have never seen. One of its 60 tests fails, and you have 45 minutes. What do you do first?",
    "o": [
      "Read all files from top to bottom, so that you understand the whole project before you touch anything",
      "Run only that test, read its message from the bottom, and open the function where it stopped",
      "Write the failing function again in your own style, because that is faster than reading old code",
      "Change small things near the error, one after the other, until the test passes and nothing else fails"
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "A customer's import stops with this message. What happened?",
    "x": "Traceback (most recent call last):\n  File \"load.py\", line 19, in <module>\n    main()\n  File \"load.py\", line 15, in main\n    total += to_cents(row)\n             ^^^^^^^^^^^^^\n  File \"load.py\", line 9, in to_cents\n    return round(float(row[\"amount\"]) * 100)\n                 ^^^^^^^^^^^^^^^^^^^^\nValueError: could not convert string to float: '1,200.50'",
    "o": [
      "Line 19 of `load.py` has a mistake",
      "The column `amount` is missing in the file that the customer sent",
      "The total became too large for Python, because the file has so many rows",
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
      "livecoding",
      "python"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "bi-ae": "less",
      "data-ai": "more"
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
      "livecoding",
      "aidata"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "more"
    },
    "q": "In this round you may use an AI assistant. It writes 60 lines, and your one example passes. What next?",
    "o": [
      "Read the code, explain its main steps out loud, and try a case that should be hard for it",
      "Hand it in. The example passes, and the time is short",
      "Ask the assistant if the code is right, let it repair what it finds, and hand it in when it says yes",
      "Delete it, and write everything yourself, to show that you can do it without the help of a tool"
    ],
    "a": [
      0
    ],
    "e": "When the tool is allowed, they watch how you steer it and how you check it. At Sierra, for example, people build for two hours with the AI tools of their choice. Then the interviewers go through the code with them, and ask how they used AI along the way. So know the main parts and why they are built like that, and be ready to change one of them.",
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "more"
    },
    "q": "Ten minutes are left. Your code is right, but slow for large files, and there is no test yet. What is the best use of the time?",
    "o": [
      "Write it again in the fast way, because slow code makes a bad impression, and hope that it works in time",
      "Add a comment to every line, so that it is easy to read",
      "Test one odd case first. Then say how you would make it faster, and do it only if it is a small step",
      "Stop here, because the result is right, and use the ten minutes to ask the interviewer how you did so far"
    ],
    "a": [
      2
    ],
    "e": "Working code that you understand is worth more than fast code that is half finished. Name the limit yourself: \"This compares every pair. For a million rows I'd use a dictionary.\" If the faster way is only a few lines, change it now, and run your test again. Palantir's advice for open problems fits here too: deliver a working idea first, and expand it afterwards.",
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
      "livecoding",
      "python"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "more",
      "bi-ae": "less",
      "data-ai": "more"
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
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "more",
      "data-ai": "more"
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
  },
  {
    "id": "lc-15",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "less"
    },
    "q": "A maker of coffee machines has a list of 80,000 serial numbers, in the order of sale. You need the first number that comes up a second time. What fits best?",
    "o": [
      "Compare each number with all the later ones, and stop at the first match",
      "Sort the list, and then compare each number with the one next to it",
      "Go through once, and ask for each number if it's already in a set",
      "Count every number in the list, and take the one with the highest count"
    ],
    "a": [
      2
    ],
    "e": "\"Have I seen this before?\" is a question for a set. One pass is enough: ask first, then add the number. That is 80,000 steps at most. The words to listen for are \"first\", \"again\" and \"a second time\".",
    "w": [
      "That can take 3.2 billion comparisons. It also finds the wrong one: the number whose first sale came earliest, not the one that was repeated first.",
      "Sorting loses the order of sale, so you can't tell which repeat came first.",
      "",
      "The highest count says nothing about which repeat came first."
    ],
    "s": "https://docs.python.org/3/tutorial/datastructures.html",
    "from": [
      "se-fde:lc-15"
    ]
  },
  {
    "id": "lc-16",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "You want to join overlapping bookings into blocks. You go through the list once, from the first to the last, and compare each booking only with the newest block. How do you sort them first?",
    "x": "bookings = [(10, 11), (12, 13), (9, 17)]   # start, end\n# wanted: [(9, 17)]",
    "o": [
      "By the start",
      "By the end",
      "By the length, the longest first",
      "Not at all, one pass works in any order"
    ],
    "a": [
      0
    ],
    "e": "Sorted by the start, each booking can only touch the last block, so one comparison is enough. Sorted by the end, (9, 17) comes last here, and it would have to reach back over two blocks that you have already closed.",
    "w": [
      "",
      "It looks just as good, but a long booking can come last and cover blocks that are already finished.",
      "The next one in the list can then be anywhere in the day, so you'd have to compare it with all blocks.",
      "With (10, 11) first and (9, 17) last, the first block would have to change again at the end."
    ],
    "s": "https://docs.python.org/3/howto/sorting.html",
    "from": [
      "se-fde:lc-16"
    ]
  },
  {
    "id": "lc-17",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "more",
      "data-ai": "less"
    },
    "q": "You have 200,000 rows. Assume that your program does 20 million simple steps in a second. Which plan is finished in about a second?",
    "o": [
      "Compare each row with every other row, but only once for each pair",
      "For each of the rows, look through a list of 10,000 customers",
      "For each row, sort all the rows again and take the first one",
      "Sort the rows once, and then go through them one time"
    ],
    "a": [
      3
    ],
    "e": "Sorting takes about n times log n steps: 200,000 x 18 is 3.6 million, and the pass adds 200,000. Every pair would be 20 billion steps, and that is about 17 minutes. You don't need exact numbers in an interview. \"Every row with every row\" is the sentence that should worry you.",
    "w": [
      "Half of the pairs is still 20 billion steps.",
      "That is 2 billion steps, about 100 seconds. A dictionary makes it 200,000.",
      "Sorting 200,000 times is the slowest of the four.",
      ""
    ],
    "s": "https://docs.python.org/3/builtins/time-complexity.html",
    "from": [
      "se-fde:lc-17"
    ]
  },
  {
    "id": "lc-18",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "An import worked in version 1 of a program and fails in version 1,000. Some version in between broke it, and it has failed ever since. One test takes 3 minutes. How long do you need at most, if you plan it well?",
    "o": [
      "About 5 hours, with a test of every tenth version from the start",
      "About 30 minutes, by testing in the middle each time",
      "About 25 hours, because on average you test half of them",
      "About 3 hours, with 60 versions picked by chance from all of them"
    ],
    "a": [
      1
    ],
    "e": "Each test in the middle throws away half of what is left: 1,000, 500, 250 and so on. After 10 tests one version is left, and 10 x 3 is 30 minutes. `git bisect` does this for you. It only works if everything before the break is good and everything after it is bad.",
    "w": [
      "This works, and it takes ten times longer than it has to.",
      "",
      "That is testing one after the other, from the start.",
      "Chance may bring you close, but it doesn't show which version was the first."
    ],
    "s": "https://git-scm.com/docs/git-bisect",
    "from": [
      "se-fde:lc-18"
    ]
  },
  {
    "id": "lc-19",
    "t": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "data-ai": "less"
    },
    "q": "This function lists everything that is inside a machine. It works in your test. With the customer's real data it stops with `RecursionError`. What is the most likely reason?",
    "x": "def all_parts(contains, item):\n    found = []\n    for part in contains.get(item, []):\n        found.append(part)\n        found += all_parts(contains, part)\n    return found",
    "o": [
      "One of the parts has no entry of its own in the dictionary",
      "Some parts contain each other, so the walk goes in a circle",
      "The list of parts is too long for the memory of the computer",
      "Two machines share a part, so this part is found two times"
    ],
    "a": [
      1
    ],
    "e": "Real lists of parts have mistakes: the pump contains the seal kit, and somebody entered that the seal kit contains the pump. Then the function calls itself until Python stops it. Remember the parts that you are inside of, and report the circle to the customer. It is a mistake in their data, and they'll want to know about it.",
    "w": [
      "`contains.get(item, [])` gives an empty list in this case, so nothing breaks.",
      "",
      "Then you'd see a `MemoryError`, or a very slow computer.",
      "Then the part is in the result twice. That may be wrong, but it ends."
    ],
    "s": "https://docs.python.org/3/builtins/exceptions.html#RecursionError",
    "from": [
      "se-fde:lc-19"
    ]
  },
  {
    "id": "lc-20",
    "t": "livecoding",
    "topics": [
      "livecoding",
      "python"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "less",
      "solutions": "less"
    },
    "q": "A log has n = 10 million requests, and you need the k = 100 slowest. This function keeps a heap of at most k items. In big-O terms, which say how the work grows with the input, what does it cost?",
    "x": "import heapq\n\ndef slowest(requests, k):\n    heap = []  # the k slowest so far; heap[0] is the fastest of them\n    for ms, path in requests:\n        if len(heap) < k:\n            heapq.heappush(heap, (ms, path))\n        elif ms > heap[0][0]:\n            heapq.heapreplace(heap, (ms, path))\n    return sorted(heap, reverse=True)",
    "o": [
      "O(n log k) time and O(k) memory",
      "O(n log n) time and O(n) memory, the same as sorting all the requests",
      "O(n k) time, because each request is compared with all k items",
      "O(1) time, because heap[0] is always at hand"
    ],
    "a": [
      0
    ],
    "e": "A heap is a list kept in an order where the smallest item is always at index 0. Python's heapq docs say so, and describe heapreplace as a pop and a push in one step. Each push or replace takes about log k steps (log2 of 100 is under 7), and the loop runs once per request: about n log k steps in all. Only k items are ever kept. For a small k, `heapq.nlargest(k, requests)` does the same in one line. Puzzle rounds ask for this pattern more at big tech than at AI startups, so it is Less important for AI engineer roles. It matters more where the employer points to puzzles: Lumen's posting asks for data structures and algorithms, and Twilio says that its tests and live interviews may use HackerRank.",
    "w": [
      "",
      "Sorting keeps and orders all n requests. The heap never holds more than k, and it never orders the ones that it drops.",
      "A new request is compared with heap[0] first. A push or a replace then takes about log k steps, not k.",
      "Reading heap[0] is instant, but the loop still runs once per request, and each push or replace takes about log k steps."
    ],
    "s": "https://docs.python.org/3/library/heapq.html",
    "from": [
      "ai-eng-2026-12-23:lc-20"
    ]
  },
  {
    "id": "lc-21",
    "t": "livecoding",
    "topics": [
      "livecoding",
      "python"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "less",
      "solutions": "less"
    },
    "q": "This breadth-first search returns the fewest steps from start to goal on a grid of open cells (\".\") and walls (\"#\"). Why is the first path that reaches the goal the shortest, and what does it cost on a grid of R rows and C columns?",
    "x": "from collections import deque\n\ndef fewest_steps(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    queue = deque([(start, 0)])\n    seen = {start}\n    while queue:\n        (r, c), steps = queue.popleft()\n        if (r, c) == goal:\n            return steps\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == \".\" and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                queue.append(((nr, nc), steps + 1))\n    return -1",
    "o": [
      "The queue hands out cells in order of distance: all cells 1 step away, then all cells 2 steps away, and so on. Each cell enters the queue once, so it takes O(R x C) time and memory",
      "It tries every path and keeps the shortest, so its time grows exponentially with the size of the grid",
      "It always moves toward the goal first, so the first path that it finds is the shortest. It takes O(R + C) time",
      "The `seen` set keeps the cells sorted by distance. It takes O(R x C x log(R x C)) time"
    ],
    "a": [
      0
    ],
    "e": "The queue is first in, first out, so cells come out in the order in which they went in: every cell at distance 1 before any cell at distance 2. MIT's 6.006 notes describe breadth-first search as exploring the graph in increasing order of distance, and show that it runs in time linear in the number of vertices plus edges. On a grid, each cell is a vertex with at most four edges, so that is O(R x C). Marking a cell as seen when it goes into the queue, not when it comes out, keeps it from going in twice. All of this needs every step to cost the same. Puzzle rounds ask for this pattern more at big tech than at AI startups. It matters more where the employer points to puzzles: Lumen's posting asks for data structures and algorithms, and Twilio says that its tests and live interviews may use HackerRank.",
    "w": [
      "",
      "It never follows a second path to a cell that it has seen. That is what keeps the work linear.",
      "It doesn't know where the goal is. It spreads out in every direction, one ring of distance at a time.",
      "A set has no order. The order comes from the queue."
    ],
    "s": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec9/",
    "from": [
      "ai-eng-2026-12-23:lc-21"
    ]
  }
]);
