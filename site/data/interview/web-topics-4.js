// Web and mobile interview guide, part 6: code, logs and Git, then workflows, events and devices.
(function () {
  var G = window.INTERVIEW.web;
  G.topics = (G.topics || []).concat([
    { id: "code-read", group: "code", imp: "more", title: "Read an error: stack traces and logs",
      terms: ["stack-trace", "request-id", "source-map"],
      what: "A stack trace is the list of functions that were running when the code failed, with file names and line numbers. It tells you where the program noticed the problem, and the cause is often a little earlier. [[mdn_callstack py_err]]",
      why: "Customers send stack traces and log lines. A report from the same support area describes a phone interview on web, Git, Linux and a programming language, and reading an error out loud is where those meet.",
      ex: { label: "A Python trace. Read the last line first, then go up to the first file you own",
        code: "Traceback (most recent call last):\n  File \"/app/server.py\", line 41, in handler\n    total = price_of(order)\n  File \"/app/pricing.py\", line 12, in price_of\n    return order[\"price\"] * order[\"count\"]\nTypeError: can't multiply sequence by non-int of type 'str'" },
      breaks: [
        "**You read it from the wrong end.** Python puts the error at the bottom. JavaScript puts it at the top. [[py_err mdn_stack]]",
        "**You blame the library.** The last line in your own code is usually the one that passed the bad value.",
        "**You study the newest error.** Look for the first one. The later ones are often only fallout.",
        "**The trace is unreadable.** Browser code is packed into one line for release. A source map turns it back into real file names."
      ],
      checks: [
        "What type of error is it, and what value caused it? In the example, price and count both arrived as text.",
        "Which release first shows this trace? Compare that time with your deployments.",
        "Is it one trace a thousand times, or many different ones? Group them by the error and the line."
      ],
      q: "Here is an error from a customer's log. Talk me through how you read it.",
      a: "I read a trace in three steps. First, the error itself. In Python that's the last line. It gives the type, such as TypeError, and a short reason. Second, I look for the last line that belongs to our own code, because that's usually where a bad value was passed on. Third, I ask where that value came from. In this example, a price was multiplied by a count, and both were text. So the line is right, and the data is wrong. I wouldn't fix that line. I'd find the door where text came in. The lasting fix is a strict type check at that door, so that a wrong value is refused when it arrives, not when it's used. For a customer, I'd send the line, the value and the request ID, because those three let their developer find it in minutes.",
      basis: "know",
      short: "I read a trace in three steps. First the error itself: in Python, the last line gives the type and a short reason. Second, the last line in our own code, because that's usually where a bad value was passed on. Third, where it came from. Here, a price and a count arrived as text, so the line is right and the data is wrong. I'd send the line, the value and the request ID.",
      points: [
        "Reads the error type and reason first.",
        "Knows Python puts the error last, and JavaScript first.",
        "Finds the last line in the customer's own code.",
        "Asks where the bad value came from, not only where it failed.",
        "Sends the line, the value and the request ID."
      ],
      next: [
        { q: "The log says only \"Internal Server Error\". What now?",
          a: "That's the message for the user. The real error is in the server's own log. Search by time and request ID, and if nothing's there, the code is hiding its errors." },
        { q: "Why log a request ID?",
          a: "One request passes through many services. The same ID in every log lets you follow it. Without one, you match by time and hope." },
        { q: "What should never be in a log?",
          a: "Passwords, tokens, card numbers and personal data. Logs are read by many people and kept for a long time." }
      ] },
    { id: "code-logs", group: "code", imp: "more", title: "Search a log from the command line",
      terms: ["grep", "awk", "sort-uniq", "logs-insights", "http-status-code", "utc"],
      what: "A log is a text file with one event per line, so a few small commands can find the pattern in a million lines. First you filter the lines, then you cut out one field, then you count. [[man_grep man_awk]] In order: the last 20 lines with a 502, a count of every status code, the paths that fail most, and each crash with the lines around it.",
      why: "Support work means reading large logs under time pressure. One report from an AWS Support Engineer I candidate mentions log files and shell scripts later in the process, though its details are unsure.",
      ex: { label: "An access log line, and the four searches you need most",
        code: "203.0.113.9 - - [22/Dec/2026:10:15:32 +0000] \"POST /orders HTTP/1.1\" 502 157 0.041\n\nawk '$9 == 502' access.log | tail -20\nawk '{print $9}' access.log | sort | uniq -c | sort -rn\nawk '$9 == 502 {print $7}' access.log | sort | uniq -c | sort -rn | head\ngrep -B2 -A30 'Traceback' app.log | less" },
      breaks: [
        "**You search for \"error\" and get thousands of lines.** Count by type first, then open the biggest group.",
        "**The time zones differ.** The customer says 10:15, and the log is in UTC.",
        "**The log was rotated.** Yesterday's lines are in `access.log.1`, or in a `.gz` file that `zgrep` can read.",
        "**The lines are JSON.** Use `jq`, not `awk`: `jq -r 'select(.status==502) | .path' app.log`"
      ],
      checks: [
        "In CloudWatch, Logs Insights does the same job: `filter status = 502 | stats count(*) as errors by path | sort errors desc`. [[o_insights cw_insights]]",
        "Compare with a good hour. Is 502 new, or were there always ten a day?"
      ],
      q: "You get an access log with a million lines. The customer says \"it's failing\". What do you do first?",
      a: "I don't read it. I count it. First, how many lines have each status code? That one command tells me if we have ten errors or a hundred thousand, and which kind. Then I take the biggest group of errors and count by path. Is it one page or all of them? Then by minute. Did it start at one moment, or has it always been there? It's the same idea as in SQL, which is a big part of my work: filter, group, count, sort. On the command line, that's grep, awk, sort and uniq. In CloudWatch it's a query with filter and stats. Only then do I read single lines, and I pick two: one that fails and one that works, close together in time. I'd also ask the customer for one exact failed call with its time and time zone. One exact time is worth more than a long description.",
      basis: "know",
      short: "I don't read it, I count it. First, how many lines have each status code. That tells me ten errors or a hundred thousand, and which kind. Then I count the biggest error group by path, then by minute, to see whether it started at one moment. On the command line that's grep, awk, sort and uniq. In CloudWatch it's Logs Insights. Only then do I read two lines, one failing and one working.",
      points: [
        "Counts before reading any single line.",
        "Groups by status code, then by path, then by minute.",
        "Uses grep, awk, sort and uniq, or Logs Insights.",
        "Compares one failing line with one working line.",
        "Asks for one exact failed call with its time zone."
      ],
      next: [
        { q: "What does `sort | uniq -c | sort -rn` do?", a: "It puts equal lines together, counts them, and shows the biggest count first." },
        { q: "How do you match two or more spellings?",
          a: "With a pattern, called a regular expression. `grep -Ei 'time(d)? ?out' app.log` finds timeout, time out and timed out. [[man_grep]]" },
        { q: "How would you find errors that happen every hour?",
          a: "Cut the time down to the minute and count: `grep ERROR app.log | cut -c1-16 | uniq -c`. A spike at the same minute of every hour points to a scheduled job." }
      ] },
    { id: "code-git", group: "code", imp: "more", title: "Undo a change in Git without hurting anyone",
      terms: ["git-revert", "git-reset", "rollback", "git-reflog"],
      what: "Git keeps the history of your code as a chain of saved versions, called commits. To undo a commit that others already have, add a new commit that reverses it, and don't erase the old one. [[git_revert git_undo]]",
      why: "A report from the same support area names Git in the phone interview. In cases, a bad release needs a safe undo that doesn't break other people's copies.",
      table: { head: ["Your situation", "Command", "What it does"],
        rows: [
          ["The bad change is already shared", "`git revert COMMIT`", "Adds a new commit that reverses it. History stays [[git_revert]]"],
          ["An edit you haven't added yet with `git add`", "`git restore FILE`", "Puts the saved version back. Your edit is gone [[git_restore]]"],
          ["A local commit nobody has seen", "`git reset --soft HEAD~1`", "Removes the commit, keeps your files [[git_reset]]"],
          ["You lost a commit", "`git reflog`", "Lists where your branch was, so you can go back [[git_reflog]]"],
          ["You don't know which commit broke it", "`git bisect`", "Halves the list until one commit is left [[git_bisect]]"]
        ] },
      breaks: [
        "`git reset --hard` also throws away work you haven't committed. [[git_reset]]",
        "Rewriting commits that others already use, by rebase or by a forced push, breaks their copies. [[git_rebase]]",
        "You reverted the code, but the database change is still there. Code and data need separate undo steps."
      ],
      checks: [
        "`git log --oneline -10` and `git show COMMIT`: what changed, and when?",
        "`git diff GOOD BAD -- path/` shows only the difference between the working release and the broken one.",
        "Is the reverted code really live? Compare the commit on the server with the one you expect."
      ],
      q: "A bad commit went to the main branch an hour ago. Three people have pulled it. How do you undo it?",
      a: "Three people already have it, so I wouldn't erase it. I'd use git revert. That makes a new commit that does the opposite of the bad one. Everybody pulls it like any other change, and the history shows what happened and why. If users are hurt right now, I wouldn't even wait for that. I'd redeploy the last good release first, and clean up the code after. One thing I'd always check is whether the change also touched data. Then rolling back the code is only the first step, because the old code would meet the same bad record. If nobody knew which commit was bad, I'd use git bisect. It checks the middle of the list, then the middle of the bad half, so 1,000 commits take about ten tests.",
      basis: "know",
      short: "Three people already have it, so I wouldn't erase it. I'd use git revert, which adds a new commit that does the opposite. Everyone pulls it like any other change, and the history shows what happened. If users are hurt right now, I'd redeploy the last good release first. I'd also check whether the change touched data, because rolling back the code doesn't undo a change to the data.",
      points: [
        "Uses `git revert` for a commit others already have.",
        "Avoids reset and a forced push on shared history.",
        "Redeploys the last good release first if users are hurt.",
        "Checks whether data changed too.",
        "Mentions `git bisect` when the bad commit is unknown."
      ],
      next: [
        { q: "What's the difference between revert and reset?",
          a: "Revert adds a commit. Reset moves your branch back, as if the commit never happened. Use revert for shared work and reset for your own." },
        { q: "Merge or rebase?",
          a: "A merge joins two lines and keeps both. A rebase rewrites your commits on top of the other line. Don't rebase commits that other people already use. [[git_rebase]]" },
        { q: "Someone committed a password. Is a revert enough?", a: "No. It's still in the history. Change the password first, and then clean up." }
      ] },
    { id: "code-python", group: "code", imp: "more", title: "Python basics that come up",
      terms: ["memory-leak", "connection-leak", "file-descriptor", "oomkilled", "execution-environment"],
      what: "They can ask about the language you name, so know how it fails and not only how to write it. Python runs your code line by line and finds a wrong type only when that line runs, which is why some errors reach users. [[py_err]]",
      why: "A report from the same support area says the phone interview checked a programming language chosen from what the candidate was good at. In cases, what matters is how code fails, such as a leak that grows until a restart.",
      table: { head: ["Question", "Answer"],
        rows: [
          ["List or tuple?", "A list can change. A tuple can't"],
          ["What is a dictionary?", "Pairs of key and value. Finding a key takes about the same time in a small one and a huge one [[py_design]]"],
          ["Why not `def add(x, items=[])`?", "The list is made once and shared by all calls, so old items come back [[py_faq]]"],
          [
            "Threads for heavy maths?",
            "They don't help plain Python code, because only one thread runs it at a time. Use several processes, or a library such as NumPy. Threads do help with waiting [[py_gil]]"
          ],
          ["What does `with open(...)` do?", "It closes the file, even if an error happens [[py_err]]"]
        ] },
      breaks: [
        "**A memory leak.** Memory grows until the process is killed. Common causes are a global list or cache that only grows, and connections that are never closed.",
        "**A blocked server.** In FastAPI, a slow, ordinary call inside an `async def` endpoint stops every other request. In a plain `def` endpoint, it runs in a side thread. [[fastapi_async]]",
        "**A swallowed error.** `except: pass` hides the reason. Catch the error you expect, log it, and let the rest through."
      ],
      checks: [
        "Memory: does it climb with every request, and fall after a restart? That's a leak. A high, flat line is just normal use.",
        "`tracemalloc` compares two moments and shows which lines hold the new memory. [[py_tracemalloc]]",
        "In Lambda, one environment serves many calls, so a leak shows as `Max Memory Used` that grows from call to call. [[l_logs l_env]]"
      ],
      q: "A Python service is fine after each restart, but gets slower and dies after two days. What do you do?",
      a: "\"Fine after a restart\" tells me something builds up. It's memory, connections or open files. First I'd protect the users: restart it on a schedule for now, and set an alarm before the limit. That's a bandage, and I'd call it that. Then I'd find what grows. I'd put memory, open connections and traffic on one graph. If memory climbs while traffic is flat, it's a leak. In Python, I'd look for a global list or a cache without a limit, because those live as long as the process does. A tool called tracemalloc takes two snapshots and shows which lines hold the new memory. If connections climb, I'd look for code that opens one and doesn't close it when an error happens. In a container, I'd also check the memory limit. The platform kills the container when it goes over, and that looks like a random crash.",
      basis: "know",
      short: "\"Fine after a restart\" tells me something builds up: memory, connections or open files. First I'd protect users with a scheduled restart and an alarm, and call it a bandage. Then I'd graph memory, connections and traffic together. Memory that climbs while traffic is flat is a leak, often a global list or a cache without a limit. tracemalloc compares two snapshots and shows which lines hold the new memory.",
      points: [
        "Names the suspects: memory, connections, open files.",
        "Protects users first with a restart and an alarm.",
        "Graphs memory against traffic to confirm a leak.",
        "Looks for global lists or caches without a limit.",
        "Uses `tracemalloc` to find the lines holding memory."
      ],
      next: [
        { q: "Two calls to one function give different results for the same input. Why?",
          a: "It remembers something: a global variable, a default list, or a cache. In Lambda, that memory survives from one call to the next in the same environment. [[l_env]]" },
        { q: "`==` or `is`?", a: "`==` compares values. `is` asks if it's the very same object." },
        { q: "How do you make a slow job faster?",
          a: "Find out if it waits or computes. If it waits, do many at once with threads or async. If it computes, use more processes, or a better method." }
      ] },
    { id: "code-js", group: "code", imp: "less", title: "JavaScript basics: one thread, promises and fetch",
      what: "A web page runs its JavaScript on one main thread, so one slow task freezes clicks and scrolling. Work that waits, such as a network call, happens outside it, and your code continues when the answer is ready. [[mdn_exec mdn_thread]]",
      why: "JavaScript is only one language in a long list, so the guide tags it Less important. Web cases still need it: a missing `await` or an unchecked `fetch` reply explains many \"random\" bugs.",
      ex: { label: "The two mistakes behind many \"random\" errors",
        code: "const res = await fetch(\"/api/orders\");\nif (!res.ok) throw new Error(\"HTTP \" + res.status);  // without this line, a 500 looks fine\nconst orders = await res.json();                     // without await, you get a promise, not the data" },
      breaks: [
        "**A missing `await`.** The next line runs too early, and gets a promise, not the data. If it only needs the step before to be finished, it may work on a fast network and fail on a slow one. [[mdn_prom]]",
        "**`fetch` didn't throw.** It fails only when no answer reaches your code, because the network is down or CORS blocks it. A 404 or a 500 counts as an answer. [[mdn_fetch]]",
        "**An unhandled rejection.** A promise failed and no code caught it. That piece of work just stops, and the user sees nothing. There's only one line in the console. On a server, Node.js ends the whole process. [[mdn_unhandled node_unh]]",
        "**`Cannot read properties of null`.** The reply came back empty or in another shape, and the code didn't expect it.",
        "**Two answers arrive in the wrong order.** The user types fast, and the older search result overwrites the newer one."
      ],
      checks: [
        "Console first: the red line and its file. Then the Network panel: did the call go out, and what came back?",
        "Performance panel: a long yellow bar means that the code itself blocks the page.",
        "Slow the network down in the browser's tools. A timing mistake shows up much more often."
      ],
      q: "A page works for the developer, but for some users the list is sometimes empty. No request failed. Why?",
      a: "No failed request, and only sometimes. That sounds like timing. I'd suspect that the page uses the data before it has arrived. I'd ask what the empty cases share. Slow phones? Slow networks? Then I'd slow down my own network in the browser tools and try to make it happen. If the list is empty now and then, I'd look at the code around that call. Is an await missing? Does it check whether the answer was OK, or does it treat an error page as an empty list? And if the user can trigger two calls, does the older answer overwrite the newer one? I'd fix the cause, and I'd also show three clear states on the screen: loading, empty and failed. If \"failed\" looks like \"empty\", nobody reports the real problem. The browser's Console and the Network panel are where I'd start, because they show the order in which things really happened.",
      basis: "know",
      short: "No failed request, and only sometimes: that sounds like timing. I'd suspect the page uses the data before it arrives. I'd find what the empty cases share, then slow my own network in the browser tools to make it happen. In the code I'd look for a missing await, a reply not checked with `res.ok`, and an older answer that overwrites a newer one. And I'd show loading, empty and failed as separate states.",
      points: [
        "Suspects timing when it fails only sometimes.",
        "Reproduces it by slowing the network in the browser tools.",
        "Looks for a missing `await`.",
        "Checks that the code tests `res.ok`, since `fetch` doesn't throw on a 500.",
        "Shows loading, empty and failed as separate states."
      ],
      next: [
        { q: "How can one thread handle many things?",
          a: "It never waits. It starts the call, does other work, and picks up the answer from a queue when it's ready. One job always finishes before the next one starts. [[mdn_exec]]" },
        { q: "How do you run three calls at the same time?",
          a: "Start all three and wait for them together with `Promise.all`. If one fails, the whole group counts as failed. [[mdn_prom]]" },
        { q: "Same code in Node.js on the server. What changes?",
          a: "One slow calculation now blocks every user, not just one page. Move it to a worker or to another service." }
      ] },
    { id: "code-sql", group: "code", imp: "more", title: "SQL or NoSQL, and what a transaction is",
      terms: ["relational-database", "nosql", "dynamodb", "transaction", "acid", "db-index"],
      what: "A SQL database, such as Postgres, keeps data in tables with fixed columns and can join them in any way you ask. A NoSQL database, such as DynamoDB, gives up most of that freedom so that it can stay fast at any size. [[cmp_sqlnosql ddb_nosql]] **A transaction** is a group of changes that all happen, or none of them does. The four promises are called ACID: all or nothing (atomic), rules are kept (consistent), others don't see half of it (isolated), and saved means saved (durable). [[pg_acid cmp_acid]]",
      why: "Customers ask which database to choose. Many database cases trace back to that choice: a DynamoDB table designed like a SQL one, or two changes that weren't in one transaction.",
      table: { head: ["Ask the customer", "Points to SQL", "Points to NoSQL"],
        rows: [
          ["Do you know your questions in advance?", "No, reports change every week", "Yes, always by customer ID [[ddb_nosql]]"],
          ["Do several records have to change together?", "Yes, money moves", "Rarely"],
          ["What is the size and traffic?", "Fits on one strong server", "Grows without a clear end [[cmp_sqlnosql]]"],
          ["Do the records look alike?", "Yes", "Each one is different"]
        ] },
      breaks: [
        "A DynamoDB table was designed like a SQL one. Now each page needs a scan of the whole table. [[ddb_nosql]]",
        "A user saves a change and doesn't see it. The read came from a copy that is a moment behind. [[d_read]]",
        "Money left one account and never reached the other. The two changes weren't in one transaction. [[pg_acid]]",
        "Two people edit the same record, and the second save wipes out the first."
      ],
      checks: [
        "Ask for the three most common questions the app asks. Do they match the keys and indexes?",
        "Postgres: `EXPLAIN ANALYZE` shows if a query reads the whole table. It really runs the query, so take care with a write. [[pg_index]]",
        "For a lost change, compare the times of the two writes."
      ],
      q: "A customer asks whether to use Postgres or DynamoDB for a new mobile app. How do you help them decide?",
      a: "I'd ask what the app will ask the database. If they can list the questions, like \"show this user's last 20 orders\", and the traffic may grow a lot, DynamoDB fits. If they don't know the questions yet, or they need reports, joins and changes that belong together, I'd start with Postgres. I'd also ask who will run it. A small team that already knows SQL moves faster with SQL. With DynamoDB you design for your questions first. If the questions change later, you may have to add an index or rebuild the table. So I'd have the customer write down their top five questions before they choose.",
      basis: "know",
      short: "I'd ask what the app will ask the database. If they can list the questions, like \"this user's last 20 orders\", and traffic may grow a lot, DynamoDB fits. If they don't know the questions yet, or need reports, joins and changes that belong together, I'd start with Postgres. I'd also ask who will run it. And I'd ask for their top five questions first.",
      points: [
        "Starts from the questions the app will ask.",
        "Known questions and large growth point to DynamoDB.",
        "Unknown questions, reports and joins point to Postgres.",
        "Considers what the team already knows.",
        "Explains a transaction as all of the changes or none."
      ],
      next: [
        { q: "What does \"eventually consistent\" mean for a user?",
          a: "For a moment, a read can show the old value. For a like counter that's fine. For a bank balance it isn't. In DynamoDB you can ask for a strong read on a table, and it costs more. [[d_read]]" },
        { q: "What is an index, in one sentence?",
          a: "A sorted side list that lets the database jump to the right rows and not read them all. Each write then has to update it too." },
        { q: "How do you stop two people from overwriting each other?",
          a: "Give each record a version number. Save only if the version is still the one you read. If not, load it again." },
        { q: "Can NoSQL do transactions?",
          a: "DynamoDB can, for a limited group of items. If you need them for almost every action, SQL is the simpler choice." }
      ] },
    { id: "code-cs", group: "code", imp: "less", title: "Computer science in five minutes",
      what: "Amazon's posting for the sister job asks for \"knowledge of data structures, algorithms, and operating systems\". A full coding round is rare in reports from support candidates, so know the ideas and how they show up in a slow or broken app. [[z_dms]]",
      why: "The posting for the sister Developer and Mobile Services job asks for data structures, algorithms and operating systems. [[z_dms]] Support interviews rarely have a full coding round, so the ideas matter as they show up in slow or broken apps.",
      table: { head: ["Idea", "In plain words", "Where it bites"],
        rows: [
          ["List", "Items in a row. To find one, you may look at all of them", "A page that gets slower as data grows"],
          ["Hash table (dictionary)", "Jumps straight to a key [[py_design]]", "A cache, or a DynamoDB partition key"],
          ["Tree", "Splits the search at each step", "A database index"],
          ["Queue and stack", "First in, first out. Last in, first out", "An SQS FIFO queue. The call stack in an error [[mdn_callstack]]"],
          ["O(n) and O(n²)", "Twice the data takes twice as long, or four times as long", "A loop inside a loop: fine in a test, dead in production"],
          [
            "Process and thread",
            "A process has its own memory. Threads share it [[man_proc]]",
            "Two threads change one value, and one change is lost"
          ],
          [
            "Deadlock",
            "Two workers each wait for the other",
            "A program that hangs with no error. A database notices it, and ends one of the two with an error [[pg_locks]]"
          ]
        ] },
      breaks: [
        "Works with 100 rows and times out with 100,000. Look for a loop inside a loop, or one query for each row.",
        "Memory runs out. The code loads the whole file, where it could read it piece by piece."
      ],
      checks: ["Double the input and time it. Twice as long is fine. Four times as long is a warning."],
      q: "Our export takes 2 seconds for 1,000 rows and more than 3 minutes for 10,000. Why?",
      a: "Ten times the data takes about a hundred times as long. So the work grows with the square of the data. That's the mark of a loop inside a loop: for each row, the code looks through all the other rows. I'd ask to see the part that builds the export. Often it searches a list again and again. The fix is to put the data into a dictionary first, because finding a key there takes about the same time at any size. If the database does the searching, the same fix is called an index. I'd prove it with three sizes, for example 1,000, 2,000 and 4,000 rows, before and after. Not every slow job has this shape. If the parts don't depend on each other, doing them at the same time can help more than a better algorithm. So my first question is always the same: does it wait, or does it do too much work?",
      basis: "know",
      short: "Ten times the data takes a hundred times as long, so the work grows with the square of the data. That's a loop inside a loop: for each row, the code searches all the others. The fix is to put the data in a dictionary first, because finding a key there takes about the same time at any size. In a database, that fix is an index. I'd prove it by timing three sizes.",
      points: [
        "Spots that 10 times the data took about 100 times as long.",
        "Names the cause: a loop inside a loop, O(n²).",
        "Fixes it with a dictionary, or an index in a database.",
        "Proves it by timing three input sizes.",
        "Asks whether the job waits, or does too much work."
      ],
      next: [
        { q: "What is a race condition?",
          a: "Two things run at the same time, and the result depends on who is first. It fails rarely and never in a test. The fix is a lock, a transaction with strict isolation, or a \"save only if unchanged\" rule." },
        { q: "Explain inheritance and polymorphism.",
          a: "Inheritance: a subclass takes over the behavior of its parent class and can add to it or change it. In Oracle's Java tutorial, MountainBike and RoadBike are subclasses of Bicycle. Each one overrides printDescription(): it calls the parent's version with super.printDescription(), then prints its own line. Polymorphism: a variable declared as Bicycle can hold a MountainBike, and then the MountainBike version runs. The Java virtual machine picks the method by the object that the variable refers to, not by the variable's type. The tutorial calls this virtual method invocation. [[java_poly]]" },
        { q: "Overloading or overriding?",
          a: "Overriding: a subclass has an instance method with the same signature as one it inherits, meaning the same name and the same number and types of parameters, and the same return type or a subtype of it. For objects of the subclass, its version runs. Put @Override on it: if no superclass has that method, the compiler reports an error, which catches a typo in the name. Overloading: methods with the same name and different parameter lists, which Java tells apart by their signatures. A subclass can overload a method it inherits, and the new method neither overrides nor hides the old one. A static method with the same signature as a static method of the parent hides it instead, so which one runs depends on whether you call it from the parent class or from the subclass. [[java_override java_methods]]" }
      ] },
    { id: "code-write", group: "code", imp: "less", title: "Write a small function out loud",
      what: "Amazon's interview page for software developers tells you to practice code outside an IDE, the editor that checks and completes your code, because interviewers look at how you use what you know. [[amz_topics]] These five are small jobs from support work, so learn the shape and not every line.",
      why: "Amazon's interview page for software developers says to practice code outside an IDE. [[amz_topics]] Support work also needs small scripts that count, compare and retry, explained while you write them.",
      ex: { label: "Five small functions in Python",
        code: "# 1. Count the status codes in a log\ncounts = {}\nfor line in open(\"access.log\"):\n    parts = line.split()\n    if len(parts) > 2:              # skip broken lines\n        counts[parts[2]] = counts.get(parts[2], 0) + 1\n\n# 2. Try a call again, but only when that can help\ndef call_with_retry(call, tries=4):\n    for attempt in range(tries):\n        try:\n            return call()\n        except HttpError as err:\n            last = attempt == tries - 1\n            if last or err.status not in (429, 500, 502, 503, 504):\n                raise\n            time.sleep(random.uniform(0, 2 ** attempt))\n\n# 3. Which orders came twice?\nseen, twice = set(), set()\nfor order in orders:\n    if order[\"id\"] in seen:\n        twice.add(order[\"id\"])\n    seen.add(order[\"id\"])\n\n# 4. Which orders never reached the second system?\narrived = {row[\"id\"] for row in target}\nmissing = [r[\"id\"] for r in source if r[\"id\"] not in arrived]\n\n# 5. Read every page of a list, not only the first\nrows, token = [], None\nwhile True:\n    page = get_page(token)\n    rows += page[\"items\"]\n    token = page.get(\"next\")\n    if not token:\n        break" },
      breaks: [
        "**You start to type at once.** Say the task back first, and ask for one example of the input.",
        "**You forget the odd cases.** An empty file, a broken line, a missing field.",
        "**You put a loop inside a loop.** With 100 rows it's fine. With 100,000 it takes forever. A set or a dictionary finds a row at once. [[py_design]]",
        "**You retry everything.** Most 400s fail the same way again. One exception: DynamoDB reports throttling as a 400. And a payment may be charged twice if it isn't safe to repeat. [[d_err]]"
      ],
      checks: [
        "Walk through the code with three lines of input, and say each value out loud.",
        "Then try an empty input.",
        "Say the cost in one sentence: \"It reads the file once, so twice the file takes twice the time.\""
      ],
      q: "Write a function that counts the status codes in a log file, and talk while you write.",
      a: "Let me say it back. I get a log file with one request per line, and you want to know how often each status code appears. Is the status always the third word? Good. My plan is one pass over the file, with a dictionary that maps each status to its count. I go line by line, so a huge file doesn't fill the memory. I split each line. If a line has fewer than three parts, it's broken, so I skip it. I'd also count the skipped lines, so that nobody trusts a wrong total. Then I add one for that status. Let me test it with three lines: 200, 502, 200. I get two for 200 and one for 502. An empty file gives an empty result, and that's right. It reads the file once, so twice the file takes twice the time. For a quick look, I wouldn't write Python at all, because `awk` and `sort` do this in one line. If they add a condition, I'd say what changes and touch only that part. It shows that I understand my own code.",
      basis: "know",
      short: "Let me say it back: one request per line, and you want how often each status code appears. Is the status always the third word? Then one pass over the file, with a dictionary from status to count. Going line by line, a huge file doesn't fill the memory. I skip broken lines and count them. A test with 200, 502, 200 gives two and one. Twice the file takes twice the time.",
      points: [
        "Repeats the task and asks about the input format.",
        "Plans one pass with a dictionary of counts.",
        "Handles broken lines and an empty file.",
        "Tests out loud with a few sample lines.",
        "States the cost: twice the file, twice the time."
      ],
      next: [
        { q: "What if the file has 100 GB?",
          a: "The code still works, because it keeps only the counts in memory. To go faster, split the file, count the parts at the same time and add the results." },
        { q: "How do you test it?", a: "A normal line, a broken line and an empty file. Then compare the total with `wc -l`." },
        { q: "You don't remember the exact command. What do you do?",
          a: "Say what the step should do, write a plain word in its place, and go on. A clear plan with a gap is better than silence." }
      ] },
    { id: "sfn", group: "flow", imp: "less", title: "Step Functions: one process, many steps",
      what: "Step Functions runs a process as a list of steps, called a state machine, and remembers where each run is. It handles the waiting, the retries and the errors between the steps, so your functions don't have to. [[sfn_what sfn_err]] The limits in the table and below are as of December 2026. Sources for the table: [[sfn_types sfn_limits sfn_redrive]]",
      why: "No report or posting names Step Functions, so the guide tags it Less important. It still appears in workflow cases, where a failed step leaves orders half done.",
      table: { head: ["Question", "Standard", "Express"],
        rows: [
          ["How long can one run take?", "Up to 1 year", "Up to 5 minutes"],
          [
            "How often does a step run?",
            "Once, unless you add a retry",
            "If nobody waits for the result: at least once, so it may run twice. If the caller waits: at most once"
          ],
          ["Good for", "Orders, payments, approvals", "Many short events"],
          ["Restart from the failed step?", "Yes, for 14 days", "No"]
        ] },
      breaks: [
        "One failed step ends the whole run. That's the default. You add `Retry` for short problems and `Catch` for a plan B. [[sfn_err]]",
        "A step waits for an answer that never comes, and the run hangs. Give such steps a `TimeoutSeconds`. [[sfn_best]]",
        "The data passed between steps is over 256 KiB. Put it in S3 and pass its address. [[sfn_limits sfn_best]]",
        "A loop runs so long that a Standard run reaches 25,000 history events and fails. [[sfn_limits]]",
        "The state machine's own role may not call the function or the queue."
      ],
      checks: [
        "Console: open the run. The failed step is marked, with its error, its cause and its input. An Express run shows this only if logging is on. [[sfn_exec]]",
        "Before you run it again, ask what each finished step did. Did it charge a card? Did it send an email?",
        "After the fix, use redrive on a Standard run. It continues from the failed step and doesn't repeat the finished ones. It uses the same input and the same version of the workflow. If you changed the workflow itself, start a new run. [[sfn_redrive]]"
      ],
      q: "A workflow has five steps. Step four failed for 200 orders overnight. What do you do?",
      a: "I'd start with the state of those orders. Steps one to three are done, step four failed, and step five never ran. So first I'd ask what steps one to three did. If one of them charged a card, I must not run it twice. Next, the cause. I'd open one failed run and read the error and the input. Then I'd check whether all 200 failed the same way. If a service was down for ten minutes, the fix is a retry. If the input is bad, a retry won't help, and the function has to learn to handle it. Once the function or the service is fixed, I'd continue from step four. A Standard workflow can do that for 14 days with a redrive, and it doesn't repeat the finished steps. I'd try one order, check it end to end, and then do the rest. The order is the same as in any failure: stop the harm, see what state the data is in, repair it, and then close the gap.",
      basis: "know",
      short: "I'd start with the state of those orders: steps one to three are done, four failed, five never ran. I'd ask what the first three did, because a card must not be charged twice. Then the cause: one failed run's error and input, and whether all 200 failed the same way. A short outage needs a retry, and bad input needs a fix. Then a redrive, a restart from step four, on one order first.",
      points: [
        "Works out what the finished steps already did.",
        "Reads the error and the input of one failed run.",
        "Separates a short outage from bad input.",
        "Uses redrive on a Standard run to continue from step four.",
        "Tests one order end to end before the rest."
      ],
      next: [
        { q: "How do you undo steps one to three if step four can never work?",
          a: "Add steps that reverse them, like a refund for a charge. `Catch` sends the run there. [[sfn_err]]" },
        { q: "Which errors should you retry?",
          a: "Short ones, such as a timeout or throttling. Not bad input, because it fails the same way each time." },
        { q: "Why not write this as one Lambda function that calls the others?",
          a: "In a plain function you'd pay for the waiting, a timeout would lose your place, and you'd write the retries yourself." },
        { q: "Can Lambda remember the place by itself?",
          a: "Yes, with durable functions. The code saves a checkpoint after each step, skips finished steps after a failure, and can go on for up to a year. AWS suggests them for logic inside Lambda, and Step Functions for work across many services. [[l_durable l_dursfn]]" }
      ] },
    { id: "events", group: "flow", imp: "less", title: "EventBridge, and choosing between SNS, SQS and Step Functions",
      what: "EventBridge receives events, compares each one with your rules, and sends the matches to targets such as a Lambda function. If a rule doesn't match or a target can't be called, nothing crashes, so the only sign may be silence. [[eb_what]]",
      why: "Silent failures in event routing are hard cases, because nothing crashes. The posting for the sister Developer and Mobile Services job names messaging among its preferred skills. [[z_dms]]",
      table: { head: ["Service", "Use it to", "Easy way to remember"],
        rows: [
          ["SQS", "Keep work until someone finishes it, for up to 14 days", "A to-do list"],
          ["SNS", "Send one message to many places at once", "A loudspeaker"],
          ["EventBridge", "Send each event to the right place by its content", "A sorting desk"],
          ["Step Functions", "Run steps in order and remember the place", "A checklist"]
        ] },
      breaks: [
        "The pattern doesn't match. One wrong capital letter or field is enough.",
        "EventBridge isn't allowed to call the rule's target. That isn't retried. The event goes to the dead-letter queue, or it's lost. [[eb_dlq]]",
        "The target is down for a long time. By default, EventBridge tries a rule's target again for 24 hours and up to 185 times. Then it drops the event, unless there's a dead-letter queue. [[eb_retry]]",
        "The same event arrives twice. A rule can run more than once, so make the target safe to repeat. [[eb_trouble]]",
        "SNS sends to SQS, but nothing arrives: the queue's policy must let the topic send. If your own KMS key encrypts the queue, the key's policy must let SNS use it too. [[sns_sqs n_kms]]"
      ],
      checks: [
        "Metrics tell you where it stopped. No data for `TriggeredRules`: the event never came, or the pattern doesn't match. `FailedInvocations` goes up: the target or its permission. It counts only the final failures, so look at `RetryInvocationAttempts` too. [[eb_metrics]]",
        "Dead-letter queue: each message carries the rule, the target and an `ERROR_CODE`, such as `NO_PERMISSIONS`. [[eb_dlq]]"
      ],
      q: "A rule should start a function for every new order. Some days nothing runs. Where do you look?",
      a: "I'd find out which half is broken: does the rule match, or does the call fail? The metrics tell me. If the rule never triggers on those days, the event didn't arrive or it doesn't match the pattern. I'd take one real event and compare it with the pattern, field by field. If the rule triggers and the call fails, I'd look at the target's permission. If EventBridge shows no failure, I'd look at the function's own metrics, because EventBridge only hands the event over. Next I'd ask what happened to the lost orders. Without a dead-letter queue, EventBridge drops an event after its retries. So I'd add that queue first, because it saves the next one, and it tells me the reason. Silence is the hard part here. So I'd suggest one simple check: orders created, compared with orders handled.",
      basis: "know",
      short: "I'd find which half is broken: does the rule match, or does the call fail? If `TriggeredRules` shows nothing on those days, the event didn't arrive or doesn't match, so I'd compare one real event with the pattern, field by field. If the rule triggers and the call fails, I'd check the target's permission. Without a dead-letter queue, events are dropped after the retries, so I'd add one first.",
      points: [
        "Splits it: the rule doesn't match, or the target call fails.",
        "Uses `TriggeredRules` and `FailedInvocations` to tell them apart.",
        "Compares a real event with the pattern, field by field.",
        "Adds a dead-letter queue so lost events are kept.",
        "Suggests counting orders created against orders handled."
      ],
      next: [
        { q: "EventBridge or SNS?",
          a: "SNS for one message to many subscribers at high speed. EventBridge when the content decides where an event goes, or when it comes from an AWS service or a partner. SNS can filter too, with a simple policy for each subscriber. [[n_filter]]" },
        { q: "How do two services react to one order without knowing each other?",
          a: "Send the event to SNS or EventBridge, and give each service its own SQS queue. If one is down, its queue keeps the work." },
        { q: "Is a dropped event gone for good?",
          a: "On a classic bus it is, unless you set up an archive or a dead-letter queue. A newer kind of custom bus, out since September 2026, keeps events for 24 hours or longer. It has subscribers in place of rules, and by default it gives up after 5 retries or 5 minutes. So ask which kind it is. [[eb_arch nw_eb eb_newretry]]" }
      ] },
    { id: "iot", group: "flow", imp: "more", title: "AWS IoT Core: devices that can't connect",
      terms: ["mqtt", "certificate", "cognito-pools", "openssl-s-client"],
      what: "AWS IoT Core lets devices, such as sensors, send and receive small messages, usually over a protocol called MQTT. A device usually proves who it is with a certificate, a mobile app does it with Cognito, and a policy says what they may do. [[iot_what iot_mqtt iot_policies]]",
      why: "The posting for the sister Developer and Mobile Services job names IoT among its preferred skills. [[z_dms]] Most IoT cases come down to three checks: can the device reach the address, is its certificate known, and does its policy allow the action.",
      breaks: [
        "**It never connects.** The certificate isn't active, no policy is attached, or the device uses the wrong address. [[iot_conn]]",
        "**It connects, but its messages go nowhere.** The policy doesn't allow that topic. Everything is refused until a policy allows it. The connection may also be cut, with the reason `AUTH_ERROR`. [[iot_conn iot_life]]",
        "**Two devices throw each other off, again and again.** They use the same client ID. The newer connection wins, and the older one is cut. [[iot_life]]",
        "**It drops after quiet periods.** The device sent nothing for one and a half times its keep-alive time. [[iot_life]]",
        "**You fixed the policy, and it still fails.** Policy changes take 6 to 8 minutes. [[iot_policies]]",
        "**Messages arrive, but the rule does nothing.** Most often the rule's role isn't allowed to write to the target. [[iot_rdiag]]"
      ],
      checks: [
        "Get the right address with `aws iot describe-endpoint --endpoint-type iot:Data-ATS`. [[iot_conn]]",
        "`openssl s_client` with the device's certificate and key shows whether the connection itself works. [[iot_conn]]",
        "Turn on IoT logs in CloudWatch, and look for `AUTHORIZATION_FAILURE`. [[iot_conn]]"
      ],
      deep: [
        "The device connects to the account's own IoT Core address, which `aws iot describe-endpoint --endpoint-type iot:Data-ATS` returns. [[iot_conn]]",
        "During the TLS handshake it shows its certificate. IoT Core accepts the connection only if that certificate is registered and active. [[iot_conn]]",
        "It then sends an MQTT CONNECT with its client ID and a keep-alive time. If it sends nothing for one and a half times that, IoT Core closes the connection. [[iot_life]]",
        "Each connect, publish and subscribe is checked against the policies attached to the certificate. Anything they don't allow is refused. [[iot_policies]]",
        "The message broker passes each message to the subscribers of its topic. A persistent session keeps an offline device's subscriptions and its undelivered QoS 1 messages, by default for one hour in MQTT 3. Rules can forward messages to other services, with a role that must be allowed to write there. [[iot_mqtt iot_rdiag]]"
      ],
      q: "Two of our sensors keep connecting and disconnecting, every few seconds. The others are fine. Why?",
      a: "Two devices, on and off, every few seconds. That sounds like they're fighting over the same name. In IoT Core each connection has a client ID, and only one device can use it at a time. When the second one connects, the first is cut. It reconnects, and the second is cut. I'd confirm it in the logs. The disconnect reason would be \"duplicate client ID\". Then I'd ask how the devices get their names. Often someone copied the settings from one device to another. The fix is a unique ID for each device, for example its serial number. The order of checks is the same as for any client: can it reach us, do we know who it is, and is it allowed to do this?",
      basis: "know",
      short: "Two devices, on and off every few seconds, sounds like they share a client ID. In IoT Core only one connection can use an ID, so when the second connects, the first is cut. It reconnects and cuts the second. I'd confirm it in the logs, where the disconnect reason is a duplicate client ID. Often someone copied settings between devices. The fix is a unique ID for each device, such as its serial number.",
      points: [
        "Suspects two devices sharing one client ID.",
        "Explains that the newer connection cuts the older one.",
        "Confirms it with the disconnect reason in the logs.",
        "Fixes it with a unique ID, such as the serial number.",
        "Checks reach, identity, then permission for any client."
      ],
      next: [
        { q: "How sure can you be that a message arrived?",
          a: "With QoS 0 nobody confirms it, so it may be lost, and in IoT Core it may even arrive twice. With QoS 1 it's sent until it's confirmed, so it can arrive twice. IoT Core has no QoS 2. [[iot_mqtt]]" },
        { q: "Which three things does every device need?",
          a: "A certificate that is registered and active, a policy that allows connect, publish, subscribe and receive, and the right address. [[iot_conn]]" }
      ] }
  ]);
})();
