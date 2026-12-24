// Quiz questions, primary topics Online tests and screens, Pipelines and data quality, Practical Python, Support practice, Cloud data platforms, and Working with customers. Original practice questions written from the source in s. None is an employer's test question.
// Fields: as in the other question files. x is an exhibit, such as a trace or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "tool-01",
    "t": "oatests",
    "topics": ["oatests"],
    "roles": ["support", "solutions", "bi-ae", "analyst", "data-ai", "dc-capacity", "pm"],
    "imp": { "support": "more", "solutions": "more", "bi-ae": "more", "analyst": "more", "data-ai": "more", "dc-capacity": "more", "pm": "less" },
    "q": "You have one free evening and two test invitations. Test A is due in two days, and only people who finish it are considered. Test B is due in a week and can't be paused. What do you do tonight?",
    "o": [
      "Practice for A tonight, and take it in the last hours before it's due",
      "Take B tonight, because it can't be paused, and fit A in tomorrow",
      "Read A's rules and take it now, then do one timed practice set for B",
      "Practice for both tests, and ask both recruiters for a few more days"
    ],
    "a": [2],
    "e": "A closes first, and a missed deadline ends the application. Lumen, for example, wants its skills test done at the latest 3 days after you apply, and considers only people who finish it (December 2026). The timed set shows you B's pace before you book a quiet hour for it.",
    "w": [
      "If the connection or the camera fails then, the whole application is lost.",
      "Tonight is your only free evening, and A closes long before B.",
      "",
      "More time isn't certain, and you don't need it if you take A tonight."
    ],
    "s": "https://jobs.lumen.com/global/en/faq",
    "from": ["quiz-2026-12-24:tool-01"]
  },
  {
    "id": "tool-02",
    "t": "oatests",
    "topics": ["oatests"],
    "roles": ["support", "solutions", "bi-ae", "analyst", "data-ai", "dc-capacity", "pm"],
    "imp": { "support": "more", "solutions": "more", "bi-ae": "more", "analyst": "more", "data-ai": "more", "dc-capacity": "more", "pm": "less" },
    "q": "An invitation names a test platform that you know for algorithm puzzles. The test is called \"Data Science Assessment\" and is due in five days. How do you choose what to practice?",
    "o": [
      "Look the test up by its name on the platform's page, and practice what it lists",
      "Do algorithm puzzles every day, since one platform builds all its tests the same way",
      "Follow the reports of people who took a test at this employer in recent years",
      "Give each day to another field: puzzles, SQL, statistics, models and charts"
    ],
    "a": [0],
    "e": "One platform sells many tests. CodeSignal's Data Science Assessment, for example, covers cleaning and querying data, exploring it and basic models, and its SQL test is a separate one (December 2026). So the exact name tells you more than the platform does.",
    "w": [
      "",
      "A data test on the same platform checks work with data, so puzzles may not help at all.",
      "Such reports are often old or about another job, so take them as a hint and not as a plan.",
      "You would spend whole days on skills that this test may not check."
    ],
    "s": "https://app.codesignal.com/explore-assessments/data-science-assessment",
    "from": ["quiz-2026-12-24:tool-02"]
  },
  {
    "id": "tool-03",
    "t": "oatests",
    "topics": ["oatests"],
    "roles": ["support", "solutions", "bi-ae", "analyst", "data-ai", "dc-capacity", "pm"],
    "imp": { "support": "more", "solutions": "more", "bi-ae": "more", "analyst": "more", "data-ai": "more", "dc-capacity": "more", "pm": "less" },
    "q": "Work simulation practice (original): You look after a sign-up form. Since this morning's change, only half as many people sign up. One click brings the old form back. What is the best step?",
    "o": [
      "Wait for a full week of data, so that you don't react to chance",
      "Bring back the old form, tell the team, and look for the cause",
      "Ask your manager to decide, and leave the new form up until then",
      "Bring back the old form, and repair the new one before anybody asks"
    ],
    "a": [1],
    "e": "Each hour costs you sign-ups, and this step is easy to undo, so act now and look closer later. The answer also fixes the problem and tells people. AWS says that its simulations show problem solving, prioritization and interpersonal skills.",
    "w": [
      "A drop by half on the day of a change is hardly chance, and a week of it is expensive.",
      "",
      "You look after the form, and a step that is so easy to undo needs no decision from above.",
      "It fixes the problem but tells nobody, so a colleague may switch the new form on again."
    ],
    "s": "https://aws.amazon.com/careers/how-we-hire/",
    "from": ["quiz-2026-12-24:tool-03"]
  },
  {
    "id": "tool-04",
    "t": "oatests",
    "topics": ["oatests"],
    "roles": ["support", "solutions", "bi-ae", "analyst", "data-ai", "dc-capacity", "pm"],
    "imp": { "support": "more", "solutions": "more", "bi-ae": "more", "analyst": "more", "data-ai": "more", "dc-capacity": "more", "pm": "less" },
    "q": "Your function finds the best total over any three days in a row, from a list of daily profits and losses. It starts with `best = 0`, and both examples pass. Which input of your own shows the bug?",
    "o": [
      "Three days with the same profit",
      "One loss, and then three days of profit",
      "A whole year in which every day is a profit",
      "Three days that are all losses"
    ],
    "a": [3],
    "e": "For -5, -2 and -4, the right answer is -11, but the function says 0, because no sum beats its start value. HackerRank's hidden test cases check such boundary values and don't show you the expected output. So work out a few odd cases by hand before you submit.",
    "w": [
      "The sum is above 0, so the start value does no harm.",
      "The three good days add up to more than 0, so the function finds them.",
      "It tests the speed, but every sum is above 0, so the answer is still right.",
      ""
    ],
    "s": "https://candidatesupport.hackerrank.com/articles/6052652546-hidden-test-cases",
    "from": ["quiz-2026-12-24:tool-04"]
  },
  {
    "id": "tool-05",
    "t": "pipelines",
    "topics": ["pipelines"],
    "roles": ["data-ai", "bi-ae", "analyst"],
    "imp": { "data-ai": "more", "bi-ae": "more", "analyst": "less" },
    "q": "In your take-home, one function reads the CSV file, cleans each row and writes it to the database. The reviewer asks for tests of the cleaning rules. What do you change first?",
    "o": [
      "Start a real database for every test, and compare the table after the load",
      "Move the rules into functions that take rows and give rows back",
      "Write one test that runs the whole script and sees that it doesn't fail",
      "Replace the file and the database with stand-ins, and keep the function"
    ],
    "a": [1],
    "e": "With no file and no database inside, you test a rule with a few rows typed into the test. Such tests are fast, and a red one names the broken rule. Spark's testing guide does the same: one function changes the data, and its test feeds it four small rows.",
    "w": [
      "It is slow, and a failure can come from the rule, the file or the load.",
      "",
      "A script can run to the end and still clean the data wrongly.",
      "Each test then depends on how the function reads and writes, not only on the rule."
    ],
    "s": "https://spark.apache.org/docs/latest/api/python/getting_started/testing_pyspark.html",
    "from": ["quiz-2026-12-24:tool-05"]
  },
  {
    "id": "tool-06",
    "t": "pipelines",
    "topics": ["pipelines"],
    "roles": ["data-ai", "bi-ae", "analyst"],
    "imp": { "data-ai": "more", "bi-ae": "more", "analyst": "less" },
    "q": "Your take-home loads a file of 4,000 orders. In one row, the amount is `n/a`. What should the loader do with this row?",
    "o": [
      "Load it with an amount of 0, so that the number of rows still matches the file",
      "Skip it and go on, because one row in 4,000 changes very little",
      "Stop the whole load, and wait until somebody sends a file without faults",
      "Keep it in a table of rejects, with its line number and the reason"
    ],
    "a": [3],
    "e": "The good rows load, and nothing is lost or made up. The reviewer sees what came in and why it was refused, and you can load the row again after a fix. Spark's default mode for JSON can keep the text of a broken line in a similar way, in a column of its own.",
    "w": [
      "A zero is an amount that nobody reported, and it pulls down every average.",
      "Nobody learns that a row is missing, so nobody can fix it and load it again.",
      "One bad row then holds back 3,999 good ones.",
      ""
    ],
    "s": "https://spark.apache.org/docs/latest/sql-data-sources-json.html",
    "from": ["quiz-2026-12-24:tool-06"]
  },
  {
    "id": "tool-07",
    "t": "pipelines",
    "topics": ["pipelines"],
    "roles": ["data-ai", "bi-ae", "analyst"],
    "imp": { "data-ai": "more", "bi-ae": "more", "analyst": "less" },
    "q": "You run your loader twice on one file. The orders are right, because the load updates them by order ID. But the table of rejected rows, shared by all files, now holds 4 rows of this file instead of 2. What is the best fix?",
    "o": [
      "In one transaction, delete this file's old rejects and insert the new ones",
      "Update the rejects by order ID as well, just as the load does with the orders",
      "Empty the whole table of rejects each time that the loader starts to run",
      "Let the loader refuse every file that it has already loaded once before"
    ],
    "a": [0],
    "e": "Then every run leaves exactly this file's rejects, however often you start it. One transaction means that both steps happen or neither does. In Python's `sqlite3`, a `with` block on the connection commits when all goes well and rolls back when something fails.",
    "w": [
      "",
      "A row is often rejected because its order ID is missing, so there is no key to update by.",
      "That also deletes the rejects of all the other files.",
      "After you correct a rule, you want to load the same file again."
    ],
    "s": "https://docs.python.org/3/library/sqlite3.html",
    "from": ["quiz-2026-12-24:tool-07"]
  },
  {
    "id": "tool-08",
    "t": "pipelines",
    "topics": ["pipelines"],
    "roles": ["data-ai", "bi-ae", "analyst"],
    "imp": { "data-ai": "more", "bi-ae": "more", "analyst": "less" },
    "q": "In the review call they say: \"Please reject orders with a negative amount.\" In your loader, one function checks each row, and the load is a single transaction. What do you do?",
    "o": [
      "Add a rule to the table, so that the database refuses a negative amount",
      "Delete the orders with a negative amount from the table after each load",
      "Add one check to that function and one test with a negative amount",
      "Leave the loader as it is, and filter those orders out in the report"
    ],
    "a": [2],
    "e": "The check sits with the other rules, so the row lands in the rejects with a reason, and the test proves it. A rule in the table alone raises an error during the load, and the single transaction then takes back the good rows too.",
    "w": [
      "On its own, it stops the whole load at the first negative amount instead of rejecting one row.",
      "The orders disappear from the table, and nobody learns why.",
      "",
      "The bad rows stay in the table, and the next report has to filter them again."
    ],
    "s": "https://docs.python.org/3/library/sqlite3.html",
    "from": ["quiz-2026-12-24:tool-08"]
  },
  {
    "id": "tool-09",
    "t": "pipelines",
    "topics": ["pipelines"],
    "roles": ["data-ai", "bi-ae", "analyst"],
    "imp": { "data-ai": "more", "bi-ae": "more", "analyst": "less" },
    "q": "For a file of 5 GB, your loader now works in 100 chunks, one after the other. It stops in chunk 60. What lets the next start go on from there, with no order missing or doubled?",
    "o": [
      "One transaction around all 100 chunks, so that nothing is ever half done",
      "One transaction for each chunk, which also saves that the chunk is done",
      "Three tries for each chunk, so that a short fault can't stop the loader",
      "A machine with more memory, so that the loader gets through in one go"
    ],
    "a": [1],
    "e": "A chunk's rows and the note that it is done are saved together or not at all. So the next start finds 59 chunks done and begins with chunk 60. This also answers \"What if the file were a hundred times as big?\": say what breaks first, then name this change.",
    "w": [
      "A stop in chunk 60 then takes back the 59 chunks before it.",
      "",
      "It helps against short faults, but after a real stop nothing tells the loader where it was.",
      "Memory is only one reason to stop, and a second start would begin at zero."
    ],
    "s": "https://docs.python.org/3/library/sqlite3.html",
    "from": ["quiz-2026-12-24:tool-09"]
  },
  {
    "id": "tool-10",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai", "devops", "support", "solutions"],
    "imp": { "data-ai": "less", "devops": "less", "support": "less", "solutions": "less" },
    "q": "A friend writes Python every day, but the posting asks for Java, which they use only now and then. The coding round is next week. What do you advise?",
    "o": [
      "Ask which languages the round allows, and use Python if it's on the list",
      "Use Java, because they will judge how well you know the team's language",
      "Use Java, because it shows the team that you're willing to learn something new",
      "Open the task first, and then choose the language that seems to suit it"
    ],
    "a": [0],
    "e": "Most big companies offer a list of languages to choose from, and you make fewer errors in one that you know well. But ask first: some teams want their own language, and an online test offers only the languages on its platform's list.",
    "w": [
      "",
      "Most rounds judge how you solve the problem, and an unfamiliar language costs time.",
      "A timed round is a poor place to learn, so talk about the plan to learn Java instead.",
      "The list may leave no choice, and it's a bad moment to find out when the clock is running."
    ],
    "s": "https://www.educative.io/blog/coding-interview-faq-preparation-guide",
    "from": ["quiz-2026-12-24:tool-10"]
  },
  {
    "id": "tool-11",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai", "devops", "support", "solutions"],
    "imp": { "data-ai": "less", "devops": "less", "support": "less", "solutions": "less" },
    "q": "A customer's Java import stops with this trace. In Python, the error would stand at the end. Which line here shows where it really went wrong?",
    "x": "shop.ImportException: import of orders.csv failed\n    at shop.ImportJob.run(ImportJob.java:52)\n    at shop.Main.main(Main.java:14)\nCaused by: shop.NoTaxCodeException: no tax code for region \"NW\"\n    at shop.Tax.find(Tax.java:23)\n    at shop.ImportJob.run(ImportJob.java:47)\n    ... 1 more",
    "o": [
      "`Main.java:14`, the last line of the first block",
      "`ImportJob.java:52`, right under the first line",
      "`ImportJob.java:47`, the last line that names a file",
      "`Tax.java:23`, right under \"Caused by\""
    ],
    "a": [3],
    "e": "Java prints the newest call first, and \"Caused by\" names the error underneath. The error at the top is only a wrapper: the import failed because `Tax.find` had no code for the region. \"... 1 more\" means that the remaining call is the same as in the block above.",
    "w": [
      "That is where the program began, because the oldest call stands last in a block.",
      "There the program only wrapped the tax error in a new one and passed it on.",
      "That line called `Tax.find`, and the error came up one call deeper.",
      ""
    ],
    "s": "https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Throwable.html",
    "from": ["quiz-2026-12-24:tool-11"]
  },
  {
    "id": "tool-12",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai", "devops", "support", "solutions"],
    "imp": { "data-ai": "less", "devops": "less", "support": "less", "solutions": "less" },
    "q": "An interviewer shows you this JavaScript and asks what it prints, and in which order. What do you say?",
    "x": "setTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"main\");",
    "o": [
      "timer, promise, main",
      "main, timer, promise",
      "main, promise, timer",
      "promise, main, timer"
    ],
    "a": [2],
    "e": "JavaScript first finishes the code that is running. Then it runs the waiting promise callbacks (microtasks), and only then the next task, such as a timer, even one of 0 milliseconds. All of this shares one thread, so one long loop can freeze a page.",
    "w": [
      "That is the order in the file, but the timer and the promise callback both have to wait.",
      "Even a timer of 0 milliseconds waits until the promise callbacks have run.",
      "",
      "A promise callback doesn't interrupt the code that is running."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide",
    "from": ["quiz-2026-12-24:tool-12"]
  },
  {
    "id": "tool-13",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai", "devops", "support", "solutions"],
    "imp": { "data-ai": "less", "devops": "less", "support": "less", "solutions": "less" },
    "q": "Your editor marks a type error in `report.ts`, a TypeScript file. You run the file anyway with a recent Node.js, and it starts without a complaint. Why?",
    "o": [
      "Node takes the types out and checks none of them",
      "Node checks only the types in files that it imports",
      "The editor checks the types by stricter rules than Node",
      "Node turns the wrong value into the type that you named"
    ],
    "a": [0],
    "e": "Recent versions of Node.js run a `.ts` file directly, but they only take out the types. Checking them is the job of the TypeScript compiler, which your editor or your build runs. Without that step, the mistake shows up later, as a wrong value.",
    "w": [
      "",
      "It checks the types in no file, imported or not.",
      "Node has no looser rules, because it doesn't check the types at all.",
      "Types in TypeScript don't change a value, so the wrong one goes through as it is."
    ],
    "s": "https://nodejs.org/api/typescript.html",
    "from": ["quiz-2026-12-24:tool-13"]
  },
  {
    "id": "tool-14",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai", "devops", "support", "solutions"],
    "imp": { "data-ai": "less", "devops": "less", "support": "less", "solutions": "less" },
    "q": "In a Go service, many goroutines (light threads) add to one counter. Under load, the total is sometimes too low. `go test -race` reports nothing. What does that tell you?",
    "o": [
      "The counter is safe, so the counts get lost somewhere else",
      "No race came up in the code that these tests ran",
      "The race detector looks at maps and lists, not at counters",
      "A race needs more processor cores than the test machine has"
    ],
    "a": [1],
    "e": "The race detector sees only what happens while the code runs. If no test adds from several goroutines at once, it finds nothing. Go's guide suggests running a program built with `-race` under a realistic load. A lock (mutex) around the counter, or an atomic counter, fixes the race.",
    "w": [
      "A total that is too low only under load is a typical sign of a race.",
      "",
      "It watches all the memory that goroutines share, a simple counter included.",
      "Goroutines can lose an update on one core too, because they take turns."
    ],
    "s": "https://go.dev/doc/articles/race_detector",
    "from": ["quiz-2026-12-24:tool-14"]
  },
  {
    "id": "tool-15",
    "t": "support",
    "topics": ["support"],
    "roles": ["support", "solutions", "analyst", "bi-ae", "pm"],
    "imp": { "support": "less", "solutions": "less", "analyst": "less", "bi-ae": "less", "pm": "less" },
    "q": "Four friends have interviews soon. Each posting names a tool that they have never used. Who most needs to build something small in a trial account?",
    "o": [
      "The support engineer: \"Zendesk or a similar tool is a plus\"",
      "The HubSpot administrator: \"three years of HubSpot required\"",
      "The data analyst: \"you know a CRM such as Salesforce or HubSpot\"",
      "The program manager: \"we plan in Jira and talk in Slack\""
    ],
    "a": [1],
    "e": "The job title names the tool, and the posting asks for years with it, so expect questions that go deep. One guide for Salesforce developer screens looks for what people have built, because certificates show exam knowledge. The others can say honestly that the tool is new to them, and explain the idea behind it.",
    "w": [
      "\"A similar tool\" is enough here, so it helps more to explain how such a tool works.",
      "",
      "\"Such as\" means that any CRM (a customer database) will do, and the ideas carry over.",
      "Here the tools only hold the plan and the messages, and the interview is about running programs."
    ],
    "s": "https://interviewersignal.com/blog/salesforce-developer-screening-questions",
    "from": ["quiz-2026-12-24:tool-15"]
  },
  {
    "id": "tool-16",
    "t": "support",
    "topics": ["support"],
    "roles": ["support", "solutions", "analyst", "bi-ae", "pm"],
    "imp": { "support": "less", "solutions": "less", "analyst": "less", "bi-ae": "less", "pm": "less" },
    "q": "In Zendesk, an urgent ticket that has waited for more than 4 hours should go to a team lead. What do you set up?",
    "o": [
      "A trigger, which acts as soon as somebody creates or changes a ticket",
      "A macro, which an agent applies to each ticket that has waited long",
      "An automation, which goes through the tickets once an hour",
      "A view with the oldest tickets on top, for the lead to look through"
    ],
    "a": [2],
    "e": "While a ticket waits, nobody changes it, so no trigger runs. An automation acts when time has passed: Zendesk runs it once an hour on all tickets that aren't closed. Let it add a tag and check for that tag, or it acts on the same ticket every hour.",
    "w": [
      "A waiting ticket is neither created nor changed, so nothing starts the trigger.",
      "An agent has to apply a macro by hand, so a forgotten ticket stays forgotten.",
      "",
      "The ticket doesn't go to anybody by itself, and it works only while the lead keeps looking."
    ],
    "s": "https://support.zendesk.com/hc/en-us/articles/4408832701850-About-automations-and-how-they-work",
    "from": ["quiz-2026-12-24:tool-16"]
  },
  {
    "id": "tool-17",
    "t": "support",
    "topics": ["support"],
    "roles": ["support", "solutions", "analyst", "bi-ae", "pm"],
    "imp": { "support": "less", "solutions": "less", "analyst": "less", "bi-ae": "less", "pm": "less" },
    "q": "You want the Jira issues (work items) that were escalated this week, and no others. Your search `status = \"Escalated\"` misses some, because they have moved on since. What do you search for?",
    "o": [
      "`status != \"Open\" AND created >= startOfWeek()`",
      "`status = \"Escalated\" AND updated >= startOfWeek()`",
      "`status WAS \"Escalated\" AND updated >= startOfWeek()`",
      "`status CHANGED TO \"Escalated\" AFTER startOfWeek()`"
    ],
    "a": [3],
    "e": "`status =` looks only at the issue as it is now. `CHANGED` looks at its history, so it also finds issues that have moved on since. Save the search as a filter, so that a board or a dashboard can use it.",
    "w": [
      "It goes by the day on which the issue was created, and an older issue can be escalated this week.",
      "It still looks at the status now, so it misses the same issues.",
      "It also finds issues that were escalated long ago and only got a small edit this week.",
      ""
    ],
    "s": "https://support.atlassian.com/jira-software-cloud/docs/jql-operators/",
    "from": ["quiz-2026-12-24:tool-17"]
  },
  {
    "id": "tool-18",
    "t": "support",
    "topics": ["support"],
    "roles": ["support", "solutions", "analyst", "bi-ae", "pm"],
    "imp": { "support": "less", "solutions": "less", "analyst": "less", "bi-ae": "less", "pm": "less" },
    "q": "A manager wants to share a Google Sheet with the whole team, but nobody else may see the salaries on its second tab. What do you suggest?",
    "o": [
      "Move the salaries to a file of their own that only the manager can open",
      "Protect the second tab, so that nobody but the manager can edit it there",
      "Hide the second tab, so that the team sees only the first one",
      "Share the file as view only, so that nobody can change the salaries"
    ],
    "a": [0],
    "e": "Whoever can open the file can get at every tab in it. Google says that protection shouldn't be used as a security measure, and that viewers can still reach the content of hidden sheets.",
    "w": [
      "",
      "Protection decides who may edit a tab, not who may read it.",
      "An editor can unhide the tab, and a viewer can do it in a copy of the file.",
      "Everybody could still read the salaries."
    ],
    "s": "https://support.google.com/docs/answer/1218656?hl=en",
    "from": ["quiz-2026-12-24:tool-18"]
  },
  {
    "id": "tool-19",
    "t": "support",
    "topics": ["support"],
    "roles": ["support", "solutions", "analyst", "bi-ae", "pm"],
    "imp": { "support": "less", "solutions": "less", "analyst": "less", "bi-ae": "less", "pm": "less" },
    "q": "A Power App shows the average cost of all repairs in a SharePoint list. With 300 repairs it was right. Now there are 9,000, and it is wrong, with no error message. What is the likely reason?",
    "o": [
      "SharePoint takes no more rows after the first 5,000, so the rest are missing",
      "The app keeps the average from the day on which it was published",
      "The app loads only the first 500 rows and takes the average of those",
      "Each user sees only the repairs that they have entered themselves"
    ],
    "a": [2],
    "e": "Power Apps lets the data source do the work if the source can, which is called delegation. SharePoint can't do an average this way, so the app works with the first rows only, 500 by default (December 2026). The editor warns with a yellow triangle, and in a test, a row limit of 1 shows such formulas at once.",
    "w": [
      "That number is the limit of one list view, and a view above it shows an error, not a wrong number.",
      "The app reads the list when it runs, so its average does change.",
      "",
      "Then the average would have been wrong with 300 repairs too."
    ],
    "s": "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview",
    "from": ["quiz-2026-12-24:tool-19"]
  },
  {
    "id": "tool-20",
    "t": "cloud",
    "topics": ["cloud"],
    "roles": ["devops", "solutions", "data-ai", "support"],
    "imp": { "devops": "less", "solutions": "less", "data-ai": "less", "support": "less" },
    "q": "A customer moves this chain from AWS to Google Cloud: Kinesis Data Streams takes in clicks, S3 keeps the files, and Athena runs SQL on them. What are the closest matches?",
    "o": [
      "Dataflow, Cloud Storage and Cloud SQL",
      "Pub/Sub, Cloud Storage and Cloud SQL",
      "Dataflow, Cloud Storage and BigQuery",
      "Pub/Sub, Cloud Storage and BigQuery"
    ],
    "a": [3],
    "e": "Google's comparison page sets these services side by side (December 2026). It calls them similar or comparable, so say \"the closest match\", not \"the same\". Its match for Kinesis with managed Flink is Dataflow, and its match for RDS is Cloud SQL.",
    "w": [
      "Dataflow processes a stream instead of taking it in, and Cloud SQL is the match for RDS.",
      "Cloud SQL runs databases such as PostgreSQL, so it is the match for RDS and not for Athena.",
      "Dataflow processes a stream, and Pub/Sub is the one that takes the clicks in.",
      ""
    ],
    "s": "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison",
    "from": ["quiz-2026-12-24:tool-20"]
  },
  {
    "id": "tool-21",
    "t": "cloud",
    "topics": ["cloud"],
    "roles": ["devops", "solutions", "data-ai", "support"],
    "imp": { "devops": "less", "solutions": "less", "data-ai": "less", "support": "less" },
    "q": "A team has a small web API in a container. It stores nothing itself, and nobody wants to look after a Kubernetes cluster. Which Google Cloud service fits best?",
    "o": [
      "Google Kubernetes Engine (GKE), because it is made for containers",
      "Compute Engine, with the container on a virtual machine of its own",
      "Cloud Run, because it runs a container without any cluster",
      "Cloud Run functions, because the API is small and stores nothing"
    ],
    "a": [2],
    "e": "Google calls Cloud Run best suited for stateless services, which keep no data of their own. You hand over the container and pay for use. GKE fits teams that need Kubernetes itself. On AWS, you would weigh ECS on Fargate against EKS in the same way.",
    "w": [
      "GKE runs containers too, but it brings the cluster that nobody wants to look after.",
      "Then the team looks after a whole machine, with its updates and restarts.",
      "",
      "That service, like AWS Lambda, is for single functions, and this team already has a container."
    ],
    "s": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gke-and-cloud-run",
    "from": ["quiz-2026-12-24:tool-21"]
  },
  {
    "id": "tool-22",
    "t": "cloud",
    "topics": ["cloud"],
    "roles": ["devops", "solutions", "data-ai", "support"],
    "imp": { "devops": "less", "solutions": "less", "data-ai": "less", "support": "less" },
    "q": "A service on Cloud Run must read the files in one Cloud Storage bucket. On AWS, you would attach an IAM role to it. What do you do on Google Cloud?",
    "o": [
      "Attach a service account that has a read role on this one bucket",
      "Attach a role with read rights directly to the service, as on AWS",
      "Give the service a key file of an account that may read the bucket",
      "Give the project's default account a broad role such as Editor"
    ],
    "a": [0],
    "e": "On Google Cloud, a role is only a set of permissions. The identity of a program is a service account, which you attach to the service. Give that account the role on the bucket, not on the project, and no key file is needed.",
    "w": [
      "",
      "A role on Google Cloud is not an identity, so there has to be an account that holds it.",
      "It works, but a key file is a lasting secret that can leak, and Google advises against it.",
      "Then the service can change far more than one bucket, and Google advises against such broad roles."
    ],
    "s": "https://docs.cloud.google.com/iam/docs/overview",
    "from": ["quiz-2026-12-24:tool-22"]
  },
  {
    "id": "tool-23",
    "t": "cloud",
    "topics": ["cloud"],
    "roles": ["devops", "solutions", "data-ai", "support"],
    "imp": { "devops": "less", "solutions": "less", "data-ai": "less", "support": "less" },
    "q": "On Google Cloud, a virtual machine in Virginia and one in Frankfurt must talk on internal addresses. On AWS, you would connect two VPCs. What do you need here?",
    "o": [
      "Two VPC networks with peering between them, as on AWS",
      "One VPC network, and a firewall rule that allows the traffic",
      "One VPC network, and a VPN tunnel between its two subnets",
      "Public addresses for both, because a subnet ends at its region"
    ],
    "a": [1],
    "e": "On Google Cloud, a VPC network is global, and only its subnets belong to a region. So both machines can sit in one network and use internal addresses. The firewall has to allow it, because incoming traffic is blocked unless a rule lets it in.",
    "w": [
      "It would work, but you would build two networks where one is enough.",
      "",
      "Subnets of one network reach each other without a tunnel, even across regions.",
      "The subnet ends there, but the network around it doesn't."
    ],
    "s": "https://docs.cloud.google.com/vpc/docs/vpc",
    "from": ["quiz-2026-12-24:tool-23"]
  },
  {
    "id": "tool-24",
    "t": "cloud",
    "topics": ["cloud"],
    "roles": ["devops", "solutions", "data-ai", "support"],
    "imp": { "devops": "less", "solutions": "less", "data-ai": "less", "support": "less" },
    "q": "A contractor left, but can still read files in the Google Cloud project `reports`. The project's own list of roles names only two people who still work here. Where do you look next?",
    "o": [
      "In the other projects that sit in the same folder",
      "In the firewall rules of the network that the project uses",
      "In the deny rules of the project, where one may be missing",
      "In the folder and the organization above the project"
    ],
    "a": [3],
    "e": "A role granted on a folder or on the organization also applies to every project inside it. Google's Policy Troubleshooter shows which policy gives this person access to a file. Take the role away where it was granted.",
    "w": [
      "Roles are passed down the tree, not sideways from one project to the next.",
      "Firewall rules decide about network traffic, not about who may read a file.",
      "A missing deny rule gives nobody access, so a role somewhere must still grant it.",
      ""
    ],
    "s": "https://docs.cloud.google.com/iam/docs/overview",
    "from": ["quiz-2026-12-24:tool-24"]
  },
  {
    "id": "tool-25",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "In ten days you have a live round on a broken Linux server. For two weeks you have read about Linux, alone and in silence. What do you change now?",
    "o": [
      "Read a second book, so that no command can surprise you in the round",
      "Learn a hundred questions and their answers from other candidates by heart",
      "Repair broken servers against a clock, and talk while somebody listens",
      "Watch videos in which experts repair servers, and note their commands"
    ],
    "a": [2],
    "e": "The round tests what you do and say while the clock runs, so practice exactly that. SadServers, for example, gives you broken servers in the browser. Somebody who got an offer from Meta wrote that four weeks of solo study brought little, and that practice interviews with others were the turning point.",
    "w": [
      "Reading more adds knowledge, but you still haven't done it once against a clock.",
      "A live server doesn't follow a list of questions, and learned answers end at the first follow-up.",
      "",
      "Watching feels like practice, but your own hands and voice get none of it."
    ],
    "s": "https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta",
    "from": ["quiz-2026-12-24:tool-25"]
  },
  {
    "id": "tool-26",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "Imagine that a technical interview has just ended. Twice they asked about DNS until you had nothing left to say. Your next interview, at another company, is in a week. What do you do first?",
    "o": [
      "Write down their questions and where you stopped, then study DNS first",
      "Forget this one, and go through all of your topics again from the start",
      "Wait for the company's answer, because it will say what was missing",
      "Learn good answers to exactly these DNS questions, word for word"
    ],
    "a": [0],
    "e": "Write the questions down within ten minutes, while you still remember them. Then start where they went deepest. In a thread of 2021 about an AWS support interview, somebody who had just passed their own interviews and got the job gave the same advice: focus on the areas that drew the most follow-up questions.",
    "w": [
      "",
      "You would spend the week on everything, though you know where it broke.",
      "Companies rarely say why, and a week is short.",
      "The next interviewer asks other questions, and follow-ups go past learned lines."
    ],
    "s": "https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr",
    "from": ["quiz-2026-12-24:tool-26"]
  },
  {
    "id": "tool-27",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "In an interview for a technical support job, they ask: \"What do you think you'd do here on a normal Tuesday?\" Which answer shows best that you know the work?",
    "o": [
      "\"Answer calls with the help of a script, and pass on what it doesn't cover.\"",
      "\"Take the open cases by urgency, recreate one hard problem, write it up.\"",
      "\"Repair bugs in the product's code, with a few tickets in between.\"",
      "\"That depends on the day, so I'd see what comes in and react to it.\""
    ],
    "a": [1],
    "e": "This answer names the parts of the job: sort the cases, test, and write. One support engineer at MongoDB, for example, starts the day with two queues, works by urgency and severity, and says that the team also writes help articles. Teams differ, so ask something back, such as how many cases one person has open.",
    "w": [
      "That is a help desk that reads from a script, and in this job you look for the cause yourself.",
      "",
      "That is mostly the developers' job, even if some support engineers fix bugs as well.",
      "It is honest, but it shows no picture of the work."
    ],
    "s": "https://www.mongodb.com/company/blog/culture/solving-complex-technical-challenges-mongodbs-technical-services-team",
    "from": ["quiz-2026-12-24:tool-27"]
  }
]);
