// Solutions and forward deployed interview guide, part 3b: technical rounds, forward deployed rounds, similar jobs, and the end.
// Every story and customer here is made up. The code sample was run before it was put here.
(function () {
  var G = window.INTERVIEW.se;
  G.topics = G.topics.concat([
    {
      id: "screen",
      group: "tech",
      imp: "more",
      title: "The technical talk without code",
      terms: ["rest-api", "http-status-code", "join-fan-out", "webhook"],
      see: "web#t-web-open design#t-basics web#t-web-status",
      what: "For about an hour, a future colleague asks how systems work. You explain, compare and find faults out loud. Nobody writes code, and clear explaining counts as much as knowing.",
      table: {
        head: ["Area", "In SE postings", "Employers, of 32", "Be able to say"],
        rows: [
          ["Python", "66%", "24", "What a short script does, line by line"],
          ["AI models and agents", "49%", "26", "When a model helps, how it gets the customer's data, how you check its answers"],
          ["A big cloud", "41%", "19", "Network, storage, access, and what costs money"],
          ["SQL", "41%", "9", "Joins and grouping, and why a total can be wrong"],
          ["Kubernetes", "23%", "16", "What it does, and when a customer does not need it"],
          ["Finding faults", "22%", "16", "The order in which you check things"]
        ]
      },
      more: [
        "**Where the numbers come from.** Each one is a percentage of 552 solutions engineer postings. Sentences in which a company only describes itself are left out. Almost half of the postings are from Databricks, MongoDB and Snowflake, so look at the number of employers, too. At the other 29 employers, SQL is in 5% of the postings, Python in 43% and a big cloud in 27%. So learn SQL first only if the company sells a database or a data platform. [[tally]]",
        "**Why this tag.** 46 of the 76 reports have a round called technical interview. In at least 13 of them people wrote code, so ask which kind yours is. [[tally]] GitLab's has three parts: its field and AI, its values, and working from home. [[gl_peer]] Databricks' guide from 2025 lists storing data, pipelines, making systems larger and ready for real use, the cloud, and working with customers. [[dbx_pdf]]"
      ],
      breaks: [
        "Naming tools without saying what they are for.",
        "Claiming an area, and then failing the second question about it.",
        "A guess that sounds like a fact.",
        "The wrong balance between technical depth and selling. With a missing experience, it is one of the two reasons for a no that come up most in our second count, though every count there is small. [[tally_se]] One Google customer engineer did well on the technical questions and poorly on the sales ones. [[c_gce19]] Another was too technical in the role-related round: the panel wanted a short message for executives, and depth only when it asked. [[c_gce20]]"
      ],
      checks: [
        "Say the same point twice, once for an engineer and once for an executive. Then practice switching when a listener changes.",
        "Pick two areas to know deeply. In each, answer five \"why\" questions in a row.",
        "For every other area, have two sentences: what it is, and when you would use it.",
        "Read the company's own page on how the product is built. Explain it in one minute.",
        "Practice the reply to something you do not know: \"I haven't used that. I'd expect it to work like this, and I'd check it here.\""
      ],
      next: [
        { q: "\"What if there were a hundred times more data?\"", a: "Say what breaks first. Often it is the memory of one machine, or one query that reads a whole table." },
        { q: "\"Which one would you choose?\"", a: "Choose. Then say what would change your mind." }
      ],
      q: "A customer clicks Buy. How does that order get into a dashboard, and what do you check if it is missing?",
      a: "The browser sends a request to the shop's API. The API checks who the user is and what they sent, and then writes the order into a database. That's the moment when the order is real. The dashboard usually doesn't read that database, because big reports would slow the shop down. So the order gets copied. Either a job copies new rows every few minutes or hours, or the app sends an event to a queue, and another program loads it within seconds. In the warehouse the data is cleaned and joined, and the dashboard reads the result. If the order is missing, I walk the same path. Is it in the shop's database? Did the copy run? Was the row rejected on the way? Is the dashboard showing an old saved result? And I'd ask the customer one more thing: how fresh does it have to be? Five minutes is cheap. Five seconds is a different system, and somebody has to pay for it.",
      basis: "know",
      s: "gl_peer dbx_pdf tally"
    },
    {
      id: "coding",
      group: "tech",
      imp: "more",
      title: "Coding on messy data",
      terms: ["live-coding", "clarifying-question", "happy-path", "edge-case", "pagination", "set-lookup"],
      see: "support#t-r-code devops#t-coding web#t-code-write",
      what: "You get 30 to 60 minutes for something practical: read a file, call an API, clean and join records, count something. It is common for forward deployed engineers. For solutions engineers it depends on the company, so ask.",
      ex: {
        label: "A typical small task: the latest city for each customer",
        code: "rows = [\n    {\"id\": \"7\", \"city\": \"Reston\", \"seen\": \"2026-11-03\"},\n    {\"id\": \"7 \", \"city\": \"Herndon\", \"seen\": \"2026-12-01\"},\n    {\"id\": \"\", \"city\": \"Vienna\", \"seen\": \"2026-12-02\"},\n]\n\ndef latest_by_customer(rows):\n    latest, bad = {}, []\n    for row in rows:\n        value = row.get(\"id\")\n        key = \"\" if value is None else str(value).strip()\n        if not key or not row.get(\"seen\"):\n            bad.append(row)\n        elif key not in latest or row[\"seen\"] > latest[key][\"seen\"]:\n            latest[key] = row\n    return latest, bad\n\nlatest, bad = latest_by_customer(rows)\nprint(latest[\"7\"][\"city\"], len(bad))   # Herndon 1",
        note: "The space after the second 7 is the trap. A row without an id or a date goes into a list of its own, so it does not vanish without a word. `get` and `str` are there for the rows that an interviewer tries next: no id at all, or an id that is a number. Dates written like this sort correctly as text."
      },
      more: [
        "**Why this tag.** At least 14 of 45 forward deployed reports have live or timed coding. None of the 24 for solutions architects does, but do not count on that: Databricks prints live coding for solutions engineers and architects. [[tally dbx_post dbx_arch]] One person with a forward deployed offer there called the coding round practical, and not an absurd puzzle. [[c_dbx]] Other loops do use puzzles. The topic When the coding round is a puzzle is about those.",
        "**Tasks that grow.** At Anthropic and OpenAI, prep guides describe one task in several steps, and each step adds something new. [[ac_anth ac_openai]] So write small functions with clear names, and keep the old tests running.",
        "**Which language.** Python is in 79% of forward deployed postings. TypeScript, JavaScript or React is in 51%, so be able to read and fix a small web page as well. [[tally]] For Stripe, a prep guide tells you to review how these behave in the browser. [[ac_stripe]] At ClickHouse it is SQL, live and without AI tools. [[clickhouse]]"
      ],
      breaks: [
        "Typing before asking. A Cresta candidate was finished in 30 minutes with working code, and was turned down because the task called for questions and a comparison of options first. [[cresta]]",
        "Code that works only for clean rows.",
        "Practicing only the demo. A Cresta recruiter says that solutions engineers who apply for forward deployed jobs often fail here, because demos do not need much code. [[cresta]]",
        "Silence. Nobody can score what you do not say.",
        "A clever half-finished solution. Get a simple one running first."
      ],
      checks: [
        "Do these without help until they are easy: read CSV and JSON, group and count, join two lists by a key, drop repeats, page through an API, try again after an error, compare dates.",
        "Say each step before you type it, and why.",
        "Test three rows by hand every time: a normal one, an empty one, a repeated one.",
        "Use one language only, and know its dictionaries, lists and strings without looking them up."
      ],
      next: [
        { q: "\"What if the file is larger than the memory?\"", a: "Read it line by line and keep only the dictionary. If that is too large as well, let a database do it." },
        { q: "\"How slow is this?\"", a: "One pass over the rows. It needs memory for each customer, not for each row." },
        { q: "\"What would you do with the bad rows?\"", a: "Count them, show them to the customer, and agree on a limit where the job stops." }
      ],
      q: "What do you ask before you write any code?",
      a: "I ask only what would change the code. First, the goal: \"Who uses the result, and what do they do with it?\" It sounds slow, but it often tells me which mistakes matter. Then the data. \"Can an id be missing or repeated? Which record wins, the newest or the first? Are the dates all in one format?\" Then the size. \"Is this a thousand rows or a hundred million?\" Then the rules of the round: may I look things up, and are AI tools allowed? That takes two minutes. After that I say my plan and one alternative. \"I could sort first and take the last row for each customer. I'd rather go through once with a dictionary, because it's simpler and it needs one pass. Is that fine for you?\" Then I write the smallest version, run it on three rows, and only then make it better. If I run out of time, there's still something that works, and I can say what's missing.",
      basis: "know",
      s: "cresta pal_code",
      deep: [
        "Palantir's own page asks you to think about edge cases and about ways that your code could break, and to know what each library call does and costs. [[pal_code]]"
      ]
    },
    {
      id: "algo",
      group: "tech",
      imp: "less",
      title: "When the coding round is a puzzle",
      terms: ["big-o", "sliding-window", "binary-search", "breadth-first-search", "stack-and-queue", "set-lookup"],
      see: "web#t-code-cs",
      what: "Some forward deployed loops have a classic problem: a list, a text or a small network, and 30 to 45 minutes. They want to hear how you get from a slow idea to a better one. A few patterns solve many of these problems.",
      why: "14 forward deployed reports have code, and 4 of them describe a puzzle. It was easy at OpenAI, medium at Cresta and hard at Scale AI. At Palantir it was the first technical screen. [[tally c_openai c_cresta c_scale c_palinf]] The person at Cresta did not get through, and says that more practice was needed. A page that collects reports has one person with two hard ones at Databricks. [[fastprep]] A list of sources by fdeprep has a medium one at Google in July 2026. [[fdeprep]] Outside forward deployed jobs we found almost none: 0 of the 20 solutions engineer loops that print their steps, 0 of the 24 solutions architect reports and 0 of the 8 GTM engineer loops. [[tally_se]] GrowthBook's posting promises a technical screen without algorithm puzzles. [[growthbook]] No implementation or integration report names one either. [[tally_fde]] So it stays Less important for forward deployed jobs, and you can skip it for the others.",
      table: {
        head: ["What the task says", "What to try first", "In Python"],
        rows: [
          ["\"Find two that fit together\", \"the first one that comes again\"", "Remember what you have seen", "`seen = {}` or `set()`"],
          ["\"How often\", \"the most common\"", "Count, then sort", "`Counter(rows)`"],
          ["\"The same thing, written in different ways\"", "One clean key for each group", "`groups[clean(x)].append(x)`"],
          ["\"Overlap\", \"free time\", \"join the blocks\"", "Sort by the start, then one pass", "`sorted(rows)`, compare with `out[-1]`"],
          ["\"The longest\", \"the busiest\", \"in a row\"", "A window with two borders that only move forward", "`while too_long: left += 1`"],
          ["\"Sorted\", \"the first one that fails\"", "Halve it", "`low, high`, or `bisect`"],
          ["\"Connected\", \"fewest steps\", \"what else is hit\"", "Walk from neighbor to neighbor, and remember where you were", "a `deque` and a `seen` set"],
          ["\"Open and close\", \"undo\", \"nested\"", "A pile: the last one in comes out first", "`append()` and `pop()`"]
        ]
      },
      more: [
        "**How much is enough.** Two or three problems for each row of this table, and each one again a few days later from an empty page. That is about 20 problems, not 300."
      ],
      breaks: [
        "Typing in the first minute. Say the problem back, and do one small example by hand first.",
        "Waiting in silence for a clever idea. A slow idea, said out loud, is a start. Palantir's advice is the same: just try something. [[pal_solve]]",
        "Learning solutions by heart. One changed word in the task, and they do not fit any more.",
        "Forgetting the empty list, a single item, and two equal ones."
      ],
      checks: [
        "Ask the recruiter: \"Is it an algorithm problem or a practical task?\" Do this topic for the first one, or if they do not know.",
        "On the Scenarios page, \"Write a small program\" has eleven tasks for these patterns, from easy to harder.",
        "Give each task 25 minutes. After ten minutes without an idea, open the hint and go on.",
        "After each task, write one line: which words in the text should have told me the pattern?"
      ],
      next: [
        { q: "\"Can you make it faster?\"", a: "Say what your code does again and again: \"For each order I search the whole list.\" Then say what would remember it." },
        { q: "\"What does it cost?\"", a: "Give time and memory in words: \"One pass over the orders, and one entry for each customer in memory.\"" },
        { q: "\"What if there are a hundred million rows?\"", a: "Ask if they fit into memory. If not, read them in order and keep only a little, or let a database sort them first." }
      ],
      q: "You get a problem that you have never seen. Talk me through your first minutes.",
      a: "First I say it back in my own words, and I make a tiny example, maybe four rows. I solve it by hand and write down the result that I expect. That shows me very early if I've misunderstood something. Then I ask one or two questions. Can the list be empty? Can two entries be equal, and what should happen then? After that I say the slow solution out loud, even if it's ugly. \"I could compare each booking with every other one. For ten thousand bookings, that's fifty million comparisons.\" Then I look for what it does again and again. Often one of a few old friends helps: remember things in a dictionary, sort first, or keep a window that only moves forward. I say which one I try, and why. Then I write it, and I go through my tiny example line by line before I say that it's done. If I find nothing better in about ten minutes, I write the slow version. A slow answer that works is worth more than a fast one that's half there, and I can still say where I'd go on.",
      basis: "know",
      s: "pal_solve",
      deep: [
        "**Count the steps, not the seconds.** For 100,000 rows, one pass is 100,000 steps, sorting is about 1.7 million, and every pair is 5 billion. Only the last one is a problem.",
        "Palantir asks you to know what your code costs, in memory as well as in time. It also asks what a faster version would change in real life. [[pal_eff]]",
        "Its page on problems says that a new problem is rarely unique: take away the details, and it is often one that you have solved before. So the story in the task is there to be taken off. [[pal_solve]]",
        "One person with a Palantir loop behind them gives this advice: a working solution first, not a clever one that is unfinished. [[c_palfde]]"
      ]
    },
    {
      id: "aicoding",
      group: "tech",
      imp: "less",
      title: "Coding with an AI assistant",
      terms: ["unit-test", "agentic-loop", "edge-case"],
      see: "design#t-verify devops#t-ai support#t-y-ai",
      what: "Some employers now let you use an AI coding tool in the interview, or even expect it. Then they watch how you split the work, check the result and explain it.",
      table: {
        head: ["The rule", "Who"],
        rows: [
          ["Not in live interviews and not at home", "Anthropic, unless it says otherwise [[anth_ai]]. Snowflake, also not in the answers on its form [[snow_ai]]"],
          ["Not in interviews", "Google [[google]]. Two prep guides say the same about Amazon and Palantir [[ac_aws ac_pal]]. Since January 2026, Amazon's online coding test for software development engineers comes with an AI assistant [[amz_ai]], so ask what your own round allows"],
          ["Not live, unless the interview is announced as AI coding", "Datadog [[dd_ai]]"],
          ["It depends on the round", "OpenAI's notes say which [[openai]]. Stripe allows them in the last coding round, says a prep guide [[ac_stripe]]"],
          ["Expected, and judged", "Provectus, when you plan a solution for 90 minutes [[provectus]]"],
          ["Welcome", "WorkOS [[workos]]. Sierra, for software engineers [[sierra]]. Algolia, if you understand every setting [[algolia]]. Clicks Health, if you say how you used them [[clicks]]"]
        ]
      },
      more: ["**Why this tag.** Three of the 76 reports mention AI tools, and in one of them the use was judged. [[tally c_stripe]] Published exercises go further. Several allow AI or expect it, and some ask for a record of how you used it. [[cassi matic coframe polar]]",
        "**Recorded interviews and AI notetakers: Less important.** Some employers record the interview themselves. Talkdesk's application form asks if you agree that it records and transcribes interviews with a tool called BrightHire, and says that saying no will not affect your candidacy. [[talkdesk_job]] Others forbid your own tools. Lumana asks you to answer on your own, without real-time AI help, transcription or answer prompts, unless it has allowed them first. [[lumana]] So do not run a notetaker of your own unless the employer has said yes."],
      breaks: [
        "Keeping code that you cannot explain.",
        "One huge request for the whole program.",
        "Not running it before saying that it works.",
        "Using a tool where it is not allowed. At Datadog, hidden use can end the application. [[dd_ai]] Snowflake holds one coding interview in person, also to check that the work is your own. [[snow_ai]]"
      ],
      checks: [
        "Practice one hour with the tool and one hour without it, on the same kind of task.",
        "Say your plan first. Then ask the tool for one piece at a time.",
        "Read every change out loud: what it does, what you do not trust, and how you will test it.",
        "Keep a list of what the tool got wrong. Matic's published exercise asks for at least one case where you had to correct it. [[matic]]"
      ],
      next: [
        { q: "\"How much of this did the tool write?\"", a: "Say it honestly. Then explain any line that they point at." },
        { q: "\"What would you not use it for?\"", a: "Name one thing, such as secrets, customer data without permission, or a decision that a person has to answer for." }
      ],
      q: "How do you work with AI tools when you code?",
      a: "I treat the tool like a fast new colleague who never says \"I'm not sure\". So I do the thinking first. I write down what the code has to do, and three cases that it must pass. Then I ask for one piece at a time, not for the whole program. When it comes back, I read it before I run it. I look for the usual problems: a field that doesn't exist, an error that is swallowed, a query that reads too much. Then I run my three cases. If something fails twice, I stop asking and find the cause myself, because the third answer is usually a longer version of the second. I also decide what stays out of it. I don't paste customer data unless the customer and my company allow it. What I like about working this way is the time it leaves for the other half of the job. I can talk to the user in the morning and show them something in the afternoon.",
      basis: "sample",
      own: "Name one real mistake that a tool made for you, and how you noticed it. That one example says more than the rest.",
      s: "c_stripe ac_stripe",
      deep: [
        "A Stripe candidate wrote that the round was less about a finished answer and more about breaking the work down, steering the model and reviewing it. [[c_stripe]]",
        "Cassi's published exercise asks for written decisions, including what you checked in each fix that an AI tool suggested. [[cassi]]"
      ]
    },
    {
      id: "takehome",
      group: "tech",
      imp: "more",
      title: "The take-home project",
      terms: ["take-home", "first-version", "unit-test", "trade-off"],
      see: "design#t-defense bi#t-takehome",
      what: "You build something small, or write a plan, in your own time. Often it is one and a half to six hours of work. Then you defend it in a call, and that call is where most of the judging happens.",
      table: {
        head: ["Share of your time", "What to do"],
        rows: [
          ["10%", "Choose what to build, and write down what you leave out"],
          ["50%", "The smallest version that runs from start to end, then one improvement at a time"],
          ["15%", "Test it on real cases with known answers, and note the number"],
          ["25%", "The write-up, and a short recording if they want one"]
        ]
      },
      more: [
        "**This split comes from an open guide** for forward deployed interviews. [[dg_fde]]",
        "**Why this tag.** 19 of the 76 reports have a take-home: 12 forward deployed, 4 customer success and 3 solutions architect. Of the 54 jobs that print their steps, 14 name work at home. [[tally]] Published exercises run from 90 minutes to about four hours. [[cassi ethyca matic]] ClickHouse says three to four hours, and gives you three working days. [[clickhouse]] OpenAI gives about a week to hand it in, but a prep guide says that the building may take only a few hours. [[ac_openai]]",
        "**Some ask you to build nothing.** Ethyca wants you to find faults in a product that you do not know, and to say what to do about them. [[ethyca]] Clicks Health wants written instructions for an AI agent, and the places where you expect it to fail. [[clicks]] Terminal gives 72 hours for a case, and then you present it. [[terminal]]"
      ],
      breaks: [
        "Too much building, too little explaining.",
        "It runs only on your own computer.",
        "The limits are hidden. The reviewer finds them, and then wonders what else is missing.",
        "Spending three times the hours they asked for, and not saying so."
      ],
      checks: [
        "Read the rule on AI tools before you start. Anthropic and Snowflake want take-homes done without them. [[anth_ai snow_ai]]",
        "Ask how long they expect it to take. Stop there, and write down what you would do next.",
        "Start the readme with four lines: what it does, how to run it, what you chose, what you left out.",
        "Ask a friend to run it with nothing but the readme.",
        "Read some exercises that employers have published, to see the form: Polar, Ethyca, Diagrid, Cassi, Matic. The last three also print what they grade. [[polar ethyca diagrid cassi matic]] If a page asks you not to do the task before your interview, respect that. WorkOS's does. [[workos]]"
      ],
      next: [
        { q: "\"Why did you build it this way?\"", a: "The user, the option you turned down, and the reason. In that order." },
        { q: "\"What breaks first with real customers?\"", a: "Have an honest answer ready: the slowest part, the part without tests, the part you copied." },
        { q: "\"Please change it now.\"", a: "Expect this. Keep the project open, know how to run it, and say your plan before you type." }
      ],
      q: "Present your take-home in three minutes.",
      a: "\"The question was how to help a travel company answer booking questions faster. I chose one kind of question, changes to a booking, because it was the largest group in the sample. Here's the result: on 40 test questions it gave the right answer to 34, and it passed 4 on to a person. Two were wrong, and I'll show you both. It works in three steps. It finds the booking, it checks the change rules in plain code, and only then does a model write the reply. I kept the rules out of the model on purpose, because a wrong fee costs money. I also tried one big prompt that did everything. It was quicker to build, but it got nine wrong. What I left out: refunds, other languages and a login. With two more weeks I'd do refunds first, because they're the second largest group. It took me about five hours. Would you like to see it run, or the two wrong answers?\"",
      basis: "sample",
      own: "Copy the order, not the story: the question, what you chose and why, the number, how it works, the option you turned down, what is missing, the time it took.",
      s: "dg_fde diagrid",
      deep: [
        "Diagrid prints what it grades: good use of an agent framework that you choose, business value, clarity, code, and thinking about real use. It gives extra credit for showing failure and recovery, and for trade-offs. [[diagrid]]",
        "Polar gives messy data about who a person is, expects heavy use of AI, and says that the work is worth something only if the business can trust it and use it. [[polar]]",
        "Coframe gives two hours, and wants the code and a recorded video. [[coframe]]",
        "In one OpenAI report, much of the grading seemed to be about explaining decisions and tying them to what the customer needs. [[c_openai]]"
      ]
    },
    {
      id: "unfamiliar",
      group: "tech",
      imp: "more",
      title: "Working in code you did not write",
      terms: ["reproduce-a-bug", "stack-trace", "trace-by-hand", "off-by-one"],
      see: "design#t-debug web#t-code-read",
      what: "You get someone else's code with something wrong in it, and about an hour. They watch your method: how you read, how you guess, and how you prove that the fix is right.",
      why: "Debugging code that somebody else wrote is in the loops of 5 of 10 named forward deployed employers. [[tally_fde]] Palantir gives several hundred lines with faults in them, says a prep guide. [[ac_pal]] A Scale AI candidate debugged a very large code base. [[c_scale]] Honeycomb's work sample asks for small fixes in older code, then a talk about your change. [[honeycomb]] Ramp checks debugging as a bar to pass. [[ramp]] Anthropic has it inside its coding rounds, says a prep guide. [[ac_anth]] It is also in at least 6 of 45 forward deployed reports. [[tally]] For solutions engineers it can wait: none of the 20 loops that print their steps has it, and none of the 24 solutions architect reports. [[tally_se]]",
      table: {
        head: ["Step", "Say it like this"],
        rows: [
          ["1. See it fail", "\"Let me run it and write down the wrong result.\""],
          ["2. Guess one cause", "\"If the end date is left out, I'd expect exactly this.\""],
          ["3. Make it small", "\"Here are two rows that still show it.\""],
          ["4. Fix the cause", "\"I'm changing one line, and this is why.\""],
          ["5. Check the rest", "\"The case works now. Do the old ones still work?\""]
        ]
      },
      more: ["**Why it matters in the job.** Palantir says that its people spend far more time on existing code than on new code. [[pal_exist]] The five steps follow an open guide. [[dg_fde]]"],
      breaks: [
        "Reading everything from the first line to the last.",
        "Changing three things at once.",
        "\"This should all be rewritten.\" Palantir tells people to reject that urge. [[pal_exist]]",
        "Stopping when the test is green, without a word about the customer."
      ],
      checks: [
        "Take a small open project. Ask a friend to break one thing in it, and find it with a timer.",
        "Practice reading from the place where a request comes in, along one path to the end.",
        "Say your guess before you test it. A wrong guess that you test well still counts."
      ],
      next: [
        { q: "\"Who was hit by this?\"", a: "Say how you would count them: which customers, since when, and which numbers they saw." },
        { q: "\"How do you clean up?\"", a: "Fix the code first. Then repair the stored results, and compare the totals before and after." }
      ],
      q: "You have 45 minutes and code that you have never seen. A customer says that the last day of every month is missing from their report. Where do you start?",
      a: "I start by seeing it myself. I run the report for one month and compare the days with the source table. Say the 31st is in the source and not in the report. Now I know that the data arrives and gets lost on the way. My first guess is the date range. Many bugs like this come from an end date without a time. \"Up to the 31st\" then means midnight at the start of the 31st, and the whole day falls out. I search the code for the place where the range is built. I don't read the rest yet. To prove it, I make a tiny case with two orders, one at 00:00 and one at 15:00 on the last day. If only the first one shows up, that's my cause. The fix is to ask for everything before the first day of the next month. Then I run February, a normal month and December, because the ends are where this breaks. Last, I tell the customer which months were wrong and by how much, since they may have used those numbers.",
      basis: "know",
      s: "dg_fde pal_exist",
      deep: [
        "One guide lists the usual faults: counting twice, a missing first or last item, an empty value, something kept from an earlier call, and a wrong unit or time zone. [[dg_fde]]",
        "Cassi's exercise wants more than the fix. It asks for a test that would have caught the fault, and for a written decision about a request from the customer. [[cassi]]"
      ]
    },
    {
      id: "design",
      group: "tech",
      imp: "more",
      title: "The design round",
      terms: ["non-functional-requirement", "trade-off", "message-queue", "permission-filter"],
      see: "design#t-structure design#t-kinds design#t-rag design#t-app",
      what: "You design a system for a made-up customer and draw it while you talk. It is a conversation, not a test with one answer. The questions you ask at the start count as much as the picture.",
      table: {
        head: ["Minutes", "What you do"],
        rows: [
          ["0 to 8", "Ask about users, size, deadline, budget, what they have, and what must never break"],
          ["8 to 12", "Say the goal and the numbers back"],
          ["12 to 25", "Draw the simplest version that works, from the user to the data"],
          ["25 to 38", "Go deep in one or two parts: cost, failure, access, growth"],
          ["38 to 45", "Say what you left out, the risk that worries you, and the first two weeks"]
        ]
      },
      more: ["**This plan is ours, for 45 minutes.**", "**Why this tag.** 10 of the 76 reports have a design round, half of them for solutions architects. 10 of the 54 jobs that print their steps name one. [[tally]] Databricks prints a design and architecture interview for solutions engineers. [[dbx_post]]", "**There is a guide of its own.** It is called Solution design, and the links at the end of this topic lead to it. It counts wider than this topic. With broad problems, AI cases, role-plays and small builds that you defend, it finds a design round in 42 of 99 reports."],
      breaks: [
        "A list of services. A former AWS hiring manager turned such answers down even when they were correct, because they showed no decision. [[exaws]]",
        "No numbers at all: users, records per day, seconds, dollars.",
        "Defending the first drawing after the facts have changed.",
        "Silence while you draw."
      ],
      checks: [
        "Practice with three decisions for each design: what you chose, what you turned down, and why.",
        "Know a few parts very well: one database, one queue, one way to run code.",
        "Do one design out loud per week, with a friend who changes a requirement in the middle.",
        "Practice without a drawing too. In one Amazon report the interviewer wanted no diagram and kept raising the requirements. [[c_amzgen]]"
      ],
      next: [
        { q: "\"Now it has to work in Europe as well.\"", a: "Ask why: the law, or speed? The first moves the data, the second may need only copies." },
        { q: "\"What does it cost?\"", a: "Name the biggest part and what drives it. Give a rough range, and say how you would check it." }
      ],
      q: "A company wants an assistant that answers staff questions from 10,000 internal documents. What do you draw first?",
      a: "Before I draw, I ask four things. Who asks, and what do they do with the answer? Are all staff allowed to see all documents? How often do the documents change? And what happens today when somebody gets a wrong answer? The second one matters most, because access rules shape everything. Then I draw one line from left to right: a person, a small app, a search step, a model, an answer with its source. Below it I draw how documents get in. We split them into passages, store them for search, and keep the owner and the access group with each passage. The search looks only at passages which that person may read. The rule is applied before the model sees anything. My three decisions are these. Answers always show their source. If the search finds nothing good, the assistant says so. And we start with one department and its 500 documents, not with all 10,000. The risk I'd name is old documents. The first two weeks would be 50 real questions with known answers, so that we can measure it.",
      basis: "know",
      s: "exaws agents evals",
      deep: [
        "Two people who used to hire at AWS disagree on breadth. One says that you need solid knowledge in every main area for the phone round. [[raj]] The other says that depth in what you have really used beats a wide list. [[exaws]] Two sentences on each area and two areas in depth cover both.",
        "A prep guide describes Amazon's design round in the same way, as a talk without a diagram, but it may rest on the same report. [[ac_aws]] So ask, and practice both."
      ]
    },
    {
      id: "assessment",
      group: "tech",
      imp: "less",
      title: "Online tests",
      terms: ["edge-case", "big-o"],
      see: "web#t-code-cs",
      what: "This is a test that you take alone, before or after the first call. It can be a personality test, work situations, multiple choice about the cloud, or timed code. Most of the ones we found are at a few employers.",
      why: "19 of the 76 reports have one, and 8 of those are at Amazon or AWS. [[tally]] For forward deployed jobs, 3 of 10 named employers use a timed coding test: ElevenLabs, Palantir and Salesforce. [[tally_fde]] None of the 20 solutions engineer loops that print their steps has one, but Veeva requires a personality test in all 22 of its presales postings that print their steps. [[tally_se veeva]] So it stays Less important in general. If you apply to one of these employers, treat it as More important.",
      table: {
        head: ["Kind", "What it checks", "Where we saw it"],
        rows: [
          ["Personality", "How you like to work. About 30 minutes, done within 3 days of getting the link, before any interview", "Veeva, required [[veeva]]"],
          ["Work style", "Which of two statements fits you. 10 to 20 minutes", "AWS [[aws_hire]]"],
          ["Work situations", "Decisions with a chart, a customer or a queue of tasks. 20 to 60 minutes", "AWS [[aws_hire]]"],
          ["Cloud knowledge", "Short cases on computing, networks, storage and security. Harder than the Associate exam, easier than the Professional one", "AWS [[raj ac_aws]]"],
          ["Timed code", "Algorithm tasks, sometimes with SQL or an API call", "Scale AI, Palantir [[c_scale ac_pal]]. ElevenLabs, 60 minutes on CodeSignal [[ac_eleven]]. Salesforce, on HackerRank in one report [[sc_sf]]"],
          ["An online assessment, then a craft assessment", "Not described in the posting", "Shopify, for partner solutions architects [[shopify_psa]]"]
        ]
      },
      breaks: [
        "Starting it in the evening, tired, because it looked short.",
        "Answering as you think they want. The questions repeat in other words, and the answers then do not fit together.",
        "Reading the chart before the question."
      ],
      checks: [
        "Read the invitation for the length, the kind and the deadline. Then choose a quiet hour.",
        "For Amazon, read the Leadership Principles first, and practice with the work situations on this site.",
        "For timed code, do two practice tests with a clock in the same week, not a month of puzzles."
      ],
      next: [
        { q: "\"May I use notes or AI?\"", a: "Read the rules of that test. If they say nothing, ask the recruiter in writing." }
      ],
      q: "In a work situation, two of the answers look good. How do you choose?",
      a: "I ask who is hurt if I choose wrong. If a customer is affected right now, the answer that helps them first usually wins, even if it isn't perfect. Then I look for the answer where I do something myself. \"Tell my manager\" is rarely the best one, unless there is a danger, or a rule that says so. Then I check what each answer leaves out. One often fixes the problem but tells nobody. The other tells people but fixes nothing. The better one does both, even in a small way. I also watch for answers that wait for more data when a decision is easy to undo. In that case I act, and I look again later. If it's hard to undo, I take the slower one. And I try to stay the same person through the whole test. The questions come back in other words, and I can only be consistent if I answer honestly.",
      basis: "know",
      s: "aws_hire raj"
    },
    {
      id: "evals",
      group: "tech",
      imp: "less",
      title: "Testing an AI feature",
      terms: ["eval-set", "grader", "rubric", "outcome-check", "pass-at-k", "regression-set"],
      see: "design#t-aieval design#t-guardrails bi#t-ai",
      what: "This is how you know that an AI feature works before a customer relies on it. You need real cases, a way to score the answers, and a number that must not fall. People call these tests **evals**. At AI companies, treat this topic as More important.",
      why: "Evals are named in 23% of forward deployed postings, by 12 employers. In solutions engineer postings it is 11%, and most of those are at Anthropic and OpenAI. [[tally]] Nine of the 76 reports have questions on running AI for real, such as agents, evals or the choice of a model. [[tally]] None of the 20 solutions engineer loops that print their steps tests it. [[tally_se]] So for a solutions engineer job you can skip it, unless the employer sells AI.",
      table: {
        head: ["Step", "Example: an assistant for refund questions"],
        rows: [
          ["Collect cases", "30 real questions with the right answer for each. Anthropic calls 20 to 50 simple tasks a great start [[evals]]"],
          ["Score them", "A fixed rule where you can (was the amount right?). A person, or a second model, for tone"],
          ["Set the bar", "At least 28 of 30, and no wrong amount"],
          ["Run it on every change", "A new prompt, a new model, new documents"],
          ["Watch real use", "Read 20 conversations a week. Add the bad ones to the cases"]
        ]
      },
      more: [
        "**How far 30 cases carry you.** They give a first, rough number. If you need to know whether one answer in twenty is wrong, use a few hundred."],
      breaks: [
        "\"We tried it, and it looked good.\"",
        "Only easy cases, and none where the right answer is \"I don't know\".",
        "One average that hides the one mistake which costs money.",
        "Changing the prompt and the cases on the same day."
      ],
      checks: [
        "Build one small test for something of your own: 20 cases, one rule, one number.",
        "Practice explaining it without the word eval: \"thirty questions where we know the right answer\".",
        "Prepare an answer for the case where the score goes up and the customer is still unhappy."
      ],
      next: [
        { q: "\"It passes, but not every time.\"", a: "Run each case several times. If it passes three times out of four, then three passes in a row happen in only about 42 of 100 tries. [[evals]]" },
        { q: "\"Can a model grade a model?\"", a: "Yes, for things like tone. First compare it with a person on 20 cases. Use fixed rules for amounts, dates and names." }
      ],
      q: "The customer says: \"The assistant is good, but sometimes it's wrong.\" How do you make that useful?",
      a: "I turn \"sometimes\" into a list. I ask for the last five wrong answers, or I sit next to someone and collect them. Then I sort them. Usually there are only a few kinds. It found the wrong document. It found the right one and read it badly. Or it should have said, \"I don't know.\" Each kind has a different fix, so sorting saves days. Next I build a small set with them, about thirty real questions with the answer we want, and I include some that it already gets right. Then we agree on the bar together. \"For opening hours, one mistake in twenty may be fine. For prices, none.\" That talk matters more than the tooling, because it's the customer who decides what is good enough. Now I change one thing at a time and run the set again. And I add every new mistake to it. After a month the customer no longer says \"sometimes\". They say, \"28 of 30, and we know the two.\"",
      basis: "know",
      s: "evals",
      deep: [
        "Two questions hide behind \"does it work\". Can it do this at all, in one of several tries? And does it do it every time? For a customer who sees one answer, the second is the one that counts. [[evals]]",
        "Glean says in its postings that every candidate does a short exercise or talk about how they use AI. [[glean]] So have one example of your own ready, with a number."
      ]
    },
    {
      id: "decomp",
      group: "fde",
      imp: "more",
      title: "Breaking down a vague problem",
      terms: ["decomposition", "problem-statement", "work-and-waiting-time", "bottleneck", "starting-value", "first-version", "riskiest-assumption"],
      see: "design#t-structure design#t-clarify bi#t-case",
      what: "You get one open sentence from a made-up customer, and about an hour, at some companies up to two. There is no single right answer. They watch how you find the person, the goal, the data and the first step. It is the round that forward deployed interviews are known for.",
      table: {
        head: ["Minutes", "What you do", "What you say"],
        rows: [
          ["0 to 5", "Say it back. Ask who it is for", "\"Who has this problem every morning?\""],
          ["5 to 15", "Choose one person, one number, the limits", "\"I'll take the shelter manager, and days until adoption.\""],
          ["15 to 25", "List today's steps. Find the weak one", "\"Most of the wait is before the first photo.\""],
          ["25 to 40", "Plan a first version for that step, and its data", "\"Version one is a list, sorted every morning.\""],
          ["40 to 50", "What fails, and what comes next", "\"If nobody updates the records, this is useless. So...\""],
          ["50 to 55", "Close", "\"In two weeks we would know this one thing.\""]
        ]
      },
      more: [
        "**The same round has other names.** Palantir calls it decomposition, in the timeline on its page for students and new graduates. [[pal_students]] Others say case, open-ended problem or scoping.",
        "**What small companies print.** Provectus: 90 minutes to look at one part of a business, say what you would build, and how you would measure it. [[provectus]] Zymbly: two hours on a real problem, while they play the users. [[zymbly]] Turing Labs: 75 minutes, half for finding the problem and half for building. [[turing]]",
        "**Why this tag.** 11 of 45 forward deployed reports have a vague problem or a case, and 14 of the 25 forward deployed jobs that print their steps have one. [[tally]] Palantir publishes a page about open-ended questions. [[pal_open]] People who had it at Databricks and Palantir call it the most important or the most distinctive round. [[c_dbx c_palds]] For a pure solutions engineer job you can leave it for later."
      ],
      breaks: [
        "Starting with technology.",
        "Taking it for the wrong kind. At Palantir, treating it like a consulting case is exactly the wrong mindset, says someone with an offer there. [[c_palds]] At ServiceNow one person did get consulting questions. [[aced_fde]] So ask which kind it is.",
        "Trying to solve everything.",
        "Treating the interviewer as an examiner. They are the customer, and they know things that you need."
      ],
      checks: [
        "Do one a day for a week, out loud, with a timer. There are ten in the guide for solutions engineers, under Three kinds of question.",
        "Ask the same five things each time: who, which number, what happens today, which data, which limits.",
        "Practice making it smaller: \"I'll start with one shelter and one kind of animal, because...\""
      ],
      next: [
        { q: "\"That data does not exist.\"", a: "\"Then the first step is to collect it by hand for two weeks. Who could write down three things a day?\"" },
        { q: "\"Why not use a model to predict it?\"", a: "\"Maybe later. First I want to know if a simple sorted list changes what people do.\"" },
        { q: "\"How do you know that it worked?\"", a: "Name the number from the start, compare it with before, and say what else could have moved it." }
      ],
      q: "\"Our county's animal shelter is always full. Help us.\" How do you start?",
      a: "\"Let me say it back. More animals come in than leave, and you'd like fewer full days. Is that right?\" Then I ask who feels it most. Say it's the shelter manager, who turns people away on weekends. I choose a number with them. \"Full\" has two sides: how many come in, and how long each one stays. We can't change the first quickly, so I'd take the average days until adoption. Then I ask what happens to one dog, step by step, from the door to a new home. Check by a vet, photo, listing, visits, papers. How long does each step take? Suppose we learn that a dog waits nine days for the first photo, because one volunteer does all of them. Then I don't need a clever system. The first version is a list on a tablet. It shows each animal without a photo or a vet check, oldest first, and staff take the top five every morning. The data is the intake record, if somebody fills it in, so I'd check that first. In two weeks we'd see if nine days becomes three. I leave out predicting who will adopt. It's interesting, but it doesn't free a single place this month.",
      basis: "sample",
      s: "pal_open dg_fde fde_decomp",
      deep: [
        "Palantir's page asks you to lay out the alternatives and their trade-offs, but to stay pragmatic enough to arrive at a concrete approach. It says to deliver a working idea first and to expand it afterwards. [[pal_open]]",
        "An open guide says that such rounds grade five things: a clear breakdown, care for a named user, thinking about data, a first version that can be built in weeks, and changing the plan when a limit changes. [[dg_fde]]",
        "It can end in code. Be ready to write a table layout, a query or a short function when they ask. [[fde_decomp]]",
        "Some prep sites print a pass rate for this round. One site that checks its claims found no source for it. [[fde_decomp]] Do not let the number scare you."
      ]
    },
    {
      id: "fit",
      group: "fde",
      imp: "skip",
      title: "What fits into two weeks",
      terms: ["scope-creep", "first-version"],
      see: "design#t-productize design#t-golive",
      what: "You get a list of wishes that is too long, and a short, fixed time. They watch what you cut, how you explain it, and how you say it to the customer.",
      why: "Its only source is one forward deployed round. A prep guide describes it at Stripe: you get a list of requests and choose what a team can deliver in two weeks. [[ac_stripe]] That is 1 of 10 named forward deployed employers. [[tally_fde]] Nothing in the solutions engineer, partner, presales or GTM sources has it. [[tally_se]] The skill still matters. Scoping the work, or breaking a problem down, is named in 48% of forward deployed postings and 18% of solutions engineer ones. [[tally]] Breaking down a vague problem covers it, so practice it there.",
      table: {
        head: ["Ask about each wish", "Then"],
        rows: [
          ["Who stops working if it is missing on day one?", "Nobody: it moves to later"],
          ["Does it need something that we do not have yet?", "Ask for it today. It is the real deadline"],
          ["Can a person do it by hand for a month?", "Then it does not have to be built now"],
          ["Do we know how it works?", "No: try it for one day first, before promising it"]
        ]
      },
      breaks: [
        "Saying yes to everything, a bit of each.",
        "Cutting the tests and the access rules first.",
        "Planning ten full days of work into ten days.",
        "Not asking who is on the team."
      ],
      checks: [
        "Take any list of features and sort it into three groups: now, by hand for now, later. Give one reason for each.",
        "Leave a fifth of the time empty, and say so.",
        "End with what the customer will be able to do on the last day, in one sentence."
      ],
      next: [
        { q: "\"The customer insists on item seven.\"", a: "\"Then what may I move out?\" Show the trade, and let them choose." },
        { q: "\"You get one more engineer.\"", a: "It helps only with work that can be split. The first week often goes to getting them started." }
      ],
      q: "A customer gives you twelve wishes and two weeks. How do you choose?",
      a: "First I ask what must be true on the last day. \"If only one thing works, which one lets your team start?\" That gives me a goal, and most of the twelve then sort themselves. Next I ask who builds it. Two people for two weeks is about sixteen useful days, not twenty, because of meetings and surprises. Then I go through the list. Some things are needed on day one, such as the login and the data feed. Some can be done by hand for a month, like the monthly report. Some are nice, like the color themes. I also look for anything that waits for somebody else, like a firewall rule. I ask for that on the first morning. I end up with perhaps four wishes in, three by hand, and five later. Then I show the customer the whole list, not only my four. \"This is what you'll have on the 14th. This we do by hand until March. What did I get wrong?\" I'd rather hear the argument on day one than on day ten.",
      basis: "know",
      s: "ac_stripe"
    },
    {
      id: "change",
      group: "fde",
      imp: "skip",
      title: "When they change the problem halfway",
      terms: ["riskiest-assumption", "trade-off"],
      see: "design#t-pushback",
      what: "In the middle of your answer, the interviewer adds a fact. The data is wrong, the budget is half, or the user is somebody else. This is planned. They want to see you change the plan without starting again.",
      why: "It is rare. 3 of the 76 reports show a change in the middle: 2 for solutions architects and 1 of the 45 forward deployed ones. Others mention follow-up questions. [[tally]] None of the 20 solutions engineer loops and none of the 8 GTM engineer loops that print their steps has it. [[tally_se]] A former hiring manager at AWS changed the problem on purpose. Good candidates adapted their design, and did not start again with another one. [[exaws]] So treat it as one more question inside The design round, not as a round of its own.",
      table: {
        head: ["Say these four things", "Example"],
        rows: [
          ["What I heard", "\"So the data comes once a week, not every hour.\""],
          ["What still holds", "\"The user and the goal stay the same.\""],
          ["What changes, and what it costs", "\"We lose the morning alert. We keep the weekly plan.\""],
          ["What I check next", "\"Is there any other sign during the week?\""]
        ]
      },
      breaks: [
        "Defending the old plan.",
        "Starting again from zero.",
        "Being annoyed. The customer in the job will do this every week."
      ],
      checks: [
        "Give a friend five cards with changes, such as half the time, no access or a new user. Let them play one in the middle of your answer.",
        "Learn the four sentences in the table."
      ],
      next: [
        { q: "\"And now the old fact is true again.\"", a: "Smile, and say which parts you would keep anyway." }
      ],
      q: "You have planned for half an hour around hourly data. Now you hear that it arrives only once a week. What do you do?",
      a: "\"All right. So hourly data is gone, and we get one file a week. Let me see what survives.\" The person and the goal haven't changed. The store manager still wants fewer empty shelves. What dies is the alert during the day, because we can't see the day. So I ask, \"Is there anything we do see daily? Deliveries, or a photo of the shelf?\" If there is, a small daily signal may be worth more than the big weekly file. If there isn't, I change the decision that we support. Instead of \"What is empty now?\" we answer, \"What should we order more of for next week?\" A weekly file is good enough for that. I say what we lose. \"We'll no longer catch a surprise on a Tuesday.\" And I'd note one step for later: find out why it comes once a week. Sometimes it's only a setting that nobody has touched in years. Then we could have the first plan after all.",
      basis: "sample",
      s: "exaws tally dg_fde"
    },
    {
      id: "learning",
      group: "fde",
      imp: "less",
      title: "Learning something new in front of them",
      terms: ["first-version"],
      see: "support#t-r-learn support#t-g-labs",
      what: "You get a tool, a document or a small language that you have never seen, and then tasks that use it. The point is how fast and how carefully you learn. It may be a real library, one of the company's own products, or an invented language that works like SQL. Then you change or extend something with it, step by step.",
      why: "As a round it is known mostly from Palantir, 1 of 10 named forward deployed employers. [[tally_fde]] Palantir's timeline for students names it next to decomposition. [[pal_students]] One infrastructure candidate had it next to a vague problem and a debugging round. [[c_palinf]] For its strategists, a prep site describes an invented query language, and says that you should be quick in normal SQL first. [[pf_pal]] No solutions engineer source names it, but GTM engineer hiring measures it. Clay's guide for hiring GTM engineers looks for people who learn by tinkering, and a Clay posting expects your skill with Clay to grow during the interviews. [[clay_hire clay_job]] So it stays Less important. For Palantir, treat it as More important.",
      table: {
        head: ["Minutes", "What you do"],
        rows: [
          ["0 to 3", "Read the task, then the headings. Pick the two sections that matter"],
          ["3 to 6", "Follow one example from start to end"],
          ["6 to 8", "Look at the shape of the data"],
          ["8 to 10", "Say your plan, and ask one precise question"]
        ]
      },
      more: ["**Where the plan comes from.** The first ten minutes above follow an open guide. [[dg_fde]]"],
      breaks: [
        "Typing after one minute of reading.",
        "Pretending to know it.",
        "Vague questions. \"How does this work?\" shows nothing. \"What comes back when the record is missing?\" shows that you have read it. [[dg_fde]]"
      ],
      checks: [
        "Once a week, take a library that you have never used. Build one small thing in 45 minutes with only its documentation.",
        "Afterwards, write down every question you had, and make each one more precise.",
        "Say what you still do not know. \"I haven't read the part on errors, so I won't touch it.\""
      ],
      next: [
        { q: "\"Do you want a hint?\"", a: "\"Yes, please.\" Taking a hint well is part of the round." }
      ],
      q: "You get the documentation of a tool that you have never seen, and an hour. How do you spend the first ten minutes?",
      a: "I read, even if it feels slow. First the task, twice, because it tells me which part of the document matters. Then the headings, and I choose two sections. I skip the history and the options. Then I take the smallest example in the document and run it, or follow it by hand. I want to see one thing go in and one thing come out. After that I say it back to you. \"So a rule has a filter and an action, and rules run from top to bottom. Is that right?\" If I'm wrong, I want to know it now. Then I ask one precise question, the one that the document doesn't answer. And I say my first step: \"I'll make it work for one record, then for the whole file.\" For the rest of the hour I work in small steps and run each one. If I'm stuck for more than three minutes, I say where, and what I've ruled out. That's also how I'd work in the first week with a customer's system.",
      basis: "know",
      s: "dg_fde"
    },
    {
      id: "trial",
      group: "fde",
      imp: "less",
      title: "The trial day",
      terms: ["clarifying-question", "first-version"],
      see: "support#t-r-trial",
      what: "Some startups want to work with you before they decide. It can be half a day, a full day or two days, in their office or at a customer. You get a real task, or one that is close to it. 4 of the 10 postings with a trial say that it is paid. If yours does not say, ask.",
      why: "8 of the 25 forward deployed jobs that print their steps have a trial, and 1 of 22 solutions jobs. All of them are small companies. [[tally]] None of the 10 named forward deployed employers, which are larger, has one. [[tally_fde]] GTM engineer loops use it more: 3 of the 8 that print their steps have a work trial. HUD's lasts 5 days, Weave's 3 to 5 paid days, and Folsom AI's 1 to 3 paid days in person. [[tally_se hud weave folsom]] Among 24 implementation employers, 2 have a paid day or a day of shadowing the team. [[tally_fde]] So it stays Less important. If the posting prints a trial, treat it as More important.",
      table: {
        head: ["When", "What you do", "What you say"],
        rows: [
          ["First half hour", "Find the user and the goal. Ask what is already there", "\"Who will use this tomorrow, and for what?\""],
          ["Until noon", "The smallest version that runs from start to end", "\"It is ugly, but it works. Is this the right direction?\""],
          ["After lunch", "One improvement that they or the user asked for", "\"I have time for one of these two. Which one helps more?\""],
          ["Last hour", "Show it, and write down how to run it", "\"This works, this does not, and I would do this next.\""]
        ]
      },
      more: [
        "**This plan is ours, for one day.**",
        "**What small companies print.** Zymbly's is paid and takes place at a customer, where you speak to the users. [[zymbly]] Arini's is two days on one project. [[arini]] The Prompting Company pays for a short real task. [[prompting]] PostHog has a paid day for its sales and customer success jobs. In customer success you do not work with real customers that day, because it calls that risky. [[posthog]]"
      ],
      breaks: [
        "Working in silence all day, and showing everything at five o'clock.",
        "Starting three things and finishing none.",
        "Asking nobody, so as not to disturb. They want to see how you work with them.",
        "Copying a customer's file to your own laptop, or into an AI tool, without asking.",
        "Forgetting that you are choosing as well. You see their real day, so look at it."
      ],
      checks: [
        "Ask before you say yes: how long is it, is it paid, who will I work with, whose data will I see, may I use AI tools, and who owns what I build?",
        "If you have a job, read your contract first. Some do not allow paid work for others. A work visa can forbid it, too.",
        "Practice one full day at home: a small tool for a friend, from the first question to the last demo.",
        "Bring a working setup: your editor, a small project that you can copy from, and a way to show your screen.",
        "Write down three things that you want to find out about them, such as how they talk about a customer who is not in the room."
      ],
      next: [
        { q: "They ask for a week without pay.", a: "\"I'd love to show you how I work. Could we do one day, or a paid week?\" A serious company has an answer to that." },
        { q: "You are stuck at two o'clock.", a: "Say so. \"I've lost an hour on the login. Can somebody show me, or shall I use a test user and go on?\"" }
      ],
      q: "It is nine o'clock on your trial day. They give you a customer's messy export and say, \"Help them with this.\" What do you do first?",
      a: "I don't open the file yet. I ask three questions. \"Who sent this, and what are they trying to do this week?\" \"Are there real names in it, where may I open it, and may it go into an AI tool?\" And, \"What would make you say at five o'clock that it was a good day?\" Say a customer wants to see which orders arrive late, and the export has 12 columns that nobody explained. Now I look at the file for 15 minutes. How many rows, which dates, what is empty, what comes twice? I write down three things that I don't understand, and I ask them all at once, so I don't disturb you ten times. By eleven I want something ugly that runs: read the file, clean two columns, print the late orders. I show it to you right away, and to the customer if I may. \"Is this list right? Which of these would you have known already?\" The answer decides my afternoon. I fix the one thing that matters most to them, and I leave the rest on a list. At four I stop building. I write down how to run it, what it gets wrong, and what I'd do next week. Then I show it, and I ask what you would have done differently.",
      basis: "know",
      s: "tally zymbly arini prompting posthog"
    },
    {
      id: "sa",
      group: "similar",
      imp: "more",
      title: "Solutions architect",
      terms: ["solutions-architect", "non-functional-requirement", "rto", "rpo"],
      see: "design#t-app design#t-clouds design#t-recovery",
      what: "This is the closest relative. At GitLab and Databricks it is a pre-sales job, much like a solutions engineer. At AWS the account solutions architect advises the customer from the first meeting through production and after, so the job is before and after the sale, with more design and more breadth. [[aws_sa]] Microsoft's cloud solution architect sits in its customer success organization and works mostly after the sale. [[ms_csa]]",
      table: {
        head: ["In 24 reports", "At least"],
        rows: [
          ["An online test", "10, and 7 of these at Amazon or AWS"],
          ["Behavioral as a real part", "6"],
          ["A design round", "5"],
          ["A take-home", "3"],
          ["A prepared talk or demo", "1"],
          ["Live coding", "0, but Databricks prints it"]
        ]
      },
      more: [
        "**Read the numbers with care.** Ten of the 24 reports are from Amazon or AWS, so they describe those two best. The text of the later rounds was hidden, so talks and designs are counted too low. [[tally aced_sa]]",
        "**Why this tag.** Many postings with this title are solutions engineer jobs. GitLab's solutions architect panel is a discovery and a demo. [[gl_panel]] Databricks prints its steps in many postings for this job: recruiter, hiring manager, a design and architecture interview, live coding, a presentation where you build, demo and pitch, and a reference check. [[tally]] Its older guide from April 2025 still says coding assignment. [[dbx_pdf]]"
      ],
      breaks: [
        "Studying two hundred services and none in depth. [[exaws]]",
        "Forgetting the behavioral part. At AWS it can be more than half of the final day. [[raj]]",
        "Showing a design to executives as if they were engineers."
      ],
      checks: [
        "Read the posting for the words demo, prospects and account executive. They tell you if it is a solutions engineer job. If you read adoption and customer success instead, bring stories about getting people to use something.",
        "For AWS, expect a test, a phone round that goes wide, and four to six interviews at the end. Many teams also ask for a presentation or a written work sample. Build it around the customer's problem, not around the services. [[ac_aws raj]]",
        "For Google, practice drawing on camera while you talk. One person with an offer wished they had. Another found the topics of the Professional Cloud Architect exam useful. [[aced_sa]]"
      ],
      next: [
        { q: "\"Which AWS service would you use?\"", a: "Name one, the reason, and the one that you would not use here." },
        { q: "\"Do you have the certificate?\"", a: "Yes or no. If no, say what you have built instead. A certificate shows that you studied. It does not show that you can build." }
      ],
      q: "They ask about a cloud service that you have never used. What do you say?",
      a: "\"I haven't used that one in a project. Let me tell you what I'd expect, and then how I'd check.\" Then I reason from something I know. \"From the name and from what you've said, it's a managed queue. So I'd expect that messages are kept until a worker confirms them, and that a message can arrive twice. If that's right, my worker has to handle repeats, and I'd keep a list of ids that are already done.\" Then I say where I'm unsure. \"What I don't know is how long it keeps a message, and what it costs at your size. I'd look up both before I put it in front of a customer.\" That takes less than a minute. It's honest, and it still shows how I think. What I try not to do is hide it. The next question goes one level deeper, and then the interviewer stops believing the things that I do know.",
      basis: "know",
      s: "exaws ac_aws",
      deep: [
        "Solutions architects at Amazon can also meet a written work sample or a project presentation in the final round. It differs by team, so ask. [[ac_aws]]",
        "One person with an Amazon offer suggests asking to split the final round over two days. Otherwise you interview for four to five hours in a row. [[aced_sa]]"
      ]
    },
    {
      id: "tam",
      group: "similar",
      imp: "less",
      title: "Technical account manager and customer success",
      terms: ["csm", "health-score", "churn", "nrr", "ebr"],
      see: "bi#t-saas incident#t-adv-leaders",
      what: "Here the customer has already bought. You keep them running, using the product and renewing. Interviews ask less about winning and more about priorities, bad news and use.",
      table: {
        head: ["Employer", "What is printed or reported"],
        rows: [
          ["AWS", "An assessment, a one-hour technical screen and four to five final interviews, without coding [[pf_aws]]"],
          ["MongoDB (2021), specialist", "A role-play with a future colleague after a preparation call, then a list of made-up accounts to put in order [[mongo_cs]]"],
          ["MongoDB (2021), manager", "A use case that they send before a peer interview, discussed there for about 20 minutes, then a mock onboarding meeting that you plan and lead, with a preparation call first [[mongo_cs]]"],
          ["PostHog, customer success", "A short pitch and scenario questions, then a paid day of tasks like those in the job, with a demo [[posthog]]"],
          ["PostHog, technical account manager", "You demo your current product for 15 to 20 minutes to somebody who plays a customer, then a paid day [[posthog]]"],
          ["ClickHouse, technical account manager", "Work at home, four to five hours. Then you write and tune SQL live, without AI tools [[tally]]"]
        ]
      },
      more: ["**Why this tag.** Only 7 of the 76 reports are for customer success jobs. [[tally]] But the questions overlap with those for solutions engineers, and a career in support or data work fits well here. One title can mean two jobs: a customer success manager at Amazon works with the companies whose products Amazon.com sells, not with AWS customers. [[amz_csm]]"],
      breaks: [
        "Talking only about friendly calls. PostHog says that the question is whether the customer set it up and uses it. [[posthog_csm]]",
        "Saying \"I'll raise a ticket\" when something breaks. PostHog wants you to look into it yourself first. [[posthog_csm]]",
        "Treating all customers as equally urgent."
      ],
      checks: [
        "Take ten made-up accounts with size, use and renewal date. Put them in order, and say why in two minutes.",
        "Prepare one story where you noticed a problem before the customer did.",
        "For AWS, go wide over the main areas first, and choose two or three that you can defend in depth. [[pf_aws]]"
      ],
      next: [
        { q: "\"Two customers need you at the same time.\"", a: "Say who is losing what, right now. Help that one first, and give the other a time." },
        { q: "\"How do you measure success?\"", a: "By use and results, then by renewal. A happy call is not a measure." }
      ],
      q: "A customer pays for your product but hardly uses it. The contract ends in four months. What do you do?",
      a: "I find out why before I offer anything. I look at who used it, when it dropped, and what they tried last. Then I call the person who uses it, not only the one who signed. \"Show me how you did this task last week.\" Often it's something small. A person who knew it well has left, or the first setup was never finished. Then I pick one job that matters to them, and I get it working with them in two weeks. Not ten features, one job. I agree on a number with their manager, such as hours saved a week. After a month I show it. If it's good, the talk about the contract is easy, and I bring in the account manager early. If it isn't, I say so. Sometimes the honest answer is a smaller contract. PostHog tells of a customer whose bill they helped to cut by about a fifth, and who later signed again for about double. Four months is enough for this, if I start this week.",
      basis: "know",
      s: "posthog_csm mongo_cs",
      deep: [
        "PostHog shared its numbers for one of these jobs: about 6,000 people applied or were contacted, 479 had a first call, 187 a technical interview, 41 a paid day, and 12 got an offer. [[posthog_csm]] Silence after an application says little about you.",
        "One person who passed the AWS loop describes four one-hour rounds over two days. One was a fast quiz over six areas. Another went deeper after each right answer. [[amir]] Being pushed until you do not know is normal there."
      ]
    },
    {
      id: "impl",
      group: "similar",
      imp: "more",
      title: "Implementation and onboarding",
      terms: ["field-map", "data-migration-validation", "user-acceptance-test", "cutover", "hypercare", "pivot", "xlookup"],
      see: "design#t-crm design#t-golive design#t-migrate bi#t-sql",
      what: "You take a customer from the signed contract to daily use: plan, data, connections, training, going live. The titles are implementation analyst, consultant, specialist or engineer. The work is close to forward deployed work, with more planning and less new code.",
      why: "For implementation engineers, consultants and specialists, a case study, take-home or work sample is in the interviews of 12 of 24 employers, and 7 of the 24 have you present a case or a topic. A mock customer call is rarer, at 3 of 24. For implementation analysts, a SQL test is in the interviews of 6 of 8 employers, and an Excel test in 4 of 8. [[tally_fde]] Most of this comes from short excerpts of reviews, many of them old, so read each number as a lower limit.",
      table: {
        head: ["Stage", "What they ask about it"],
        rows: [
          ["Start", "Who has to be there, and what do you need from them?"],
          ["Data", "How do you move it, and how do you know that nothing is missing?"],
          ["Connections", "What if the other system has no good way in?"],
          ["Test", "Who says that it is ready, and with which proof?"],
          ["Going live", "What do you do if it fails on the first morning?"]
        ]
      },
      more: [
        "**Our count, by title.** Reports for 8 analyst employers and for 24 employers of implementation engineers, consultants and specialists. The title changes the interview more than the company does. [[tally_fde]]",
        { head: ["What the interview has", "Analysts, of 8", "Engineers and consultants, of 24"], rows: [
          ["SQL, as a test or a task", "6", "2"],
          ["Excel, as a test", "4", "0"],
          ["A case study, take-home or work sample", "0, but MeridianLink may add an exercise", "12"],
          ["Presenting a case or a topic you pick", "0", "7"],
          ["A recruiter screen", "3", "11"],
          ["Behavioral questions", "2", "6"],
          ["A mock customer call", "0", "3"],
          ["A paid day or a day of shadowing", "0", "2"],
          ["Questions on mapping data, going live or troubleshooting", "0", "0"]
        ] },
        "**What employers print.** Ashby gives a take-home, then a 30-minute deep dive on it with two implementation specialists. [[ashby_impl]] In 2 of its 4 postings it also has a 60-minute mock customer call. [[ashby_spec tally_fde]] Agave prints a mock onboarding call of 30 minutes, with a team member as the customer. [[agave]] MeridianLink says that its video interview may include an exercise for the job. [[meridian]]",
        "**The job and the interview differ.** Postings name mapping data, going live and troubleshooting often, but no report for these titles asks about them. [[tally_fde]] Learn them for the job, and practice the case, the test and the call for the interview.",
        "**One take-home in full.** One take-home for a job in professional services had four parts: a kickoff call with a played customer, a written recap, a build, and a call to show the result. We found it in a private person's account, so we do not name or link it."
      ],
      breaks: [
        "Starting with the software and not with the customer's day.",
        "No plan for wrong or missing data.",
        "Saying \"ready\" without somebody on the customer's side who agrees.",
        "Hiding a delay until the last week."
      ],
      checks: [
        "For an analyst title, take a timed SQL test and an Excel test at home: joins and grouping, a pivot table, a lookup, splitting text and fixing dates. Give each about 15 minutes.",
        "For an engineer or consultant title, practice a case: read it, plan it, and present it in 10 minutes, then take questions.",
        "Write a one-page plan for a made-up customer: five stages, who does what, and one test for each stage.",
        "Practice the recap. Half a page after a call: what we agreed, what does not fit together, what happens next.",
        "Prepare the check for moved data: count the rows, add up one amount, and open ten records by hand."
      ],
      next: [
        { q: "\"The customer does not send the data.\"", a: "Find out what is hard about it. Offer to do the first export together on a call. Then show what the delay does to the date." },
        { q: "\"Do you go live on Friday?\"", a: "Not if nobody is there on Saturday." }
      ],
      q: "You start a new implementation on Monday. What do you do in the first week?",
      a: "On Monday I read what we sold them, and I ask our salesperson what was promised out loud. Those two are not always the same. On Tuesday I meet the customer. I want three people there: the one who pays, the one who will use it every day, and the one who has the data. I ask what must work on the first day, and what date can't move, such as the end of the quarter. On Wednesday I ask for a sample of the real data, the ugly part too. Old records, special characters, empty fields. On Thursday I load that sample, and I count. If a thousand rows went in, are there a thousand, and is the total the same? That's where I find the surprises, while there's still time. On Friday I send half a page. What we agreed, who owes what by when, the two risks I see, and the test that decides whether we go live. Then I ask them to correct it. If that page is right, the next six weeks are much easier.",
      basis: "know",
      s: "meridian agave"
    },
    {
      id: "strategist",
      group: "similar",
      imp: "less",
      title: "Deployment strategist and deployment manager",
      terms: ["deployment-strategist", "problem-statement", "work-and-waiting-time"],
      see: "design#t-kinds design#t-agents",
      what: "You find out where a customer should use the product, prove that it pays, and get people to use it. There is less code than in a forward deployed job, and more presenting to leaders.",
      why: "The job is newer and rarer. Mistral prints its steps. [[mistral_jobs]] Palantir prints none for its deployment strategists, only a timeline for students and new graduates, so most of what we know rests on candidate reports and prep sites. [[pal_students tally_fde]] The rounds are close to those for forward deployed engineers: a vague problem, a talk and a customer. If you apply to Palantir or to one of its partner firms, treat it as More important.",
      table: {
        head: ["Employer", "What is printed or reported"],
        rows: [
          ["Palantir, printed for students and new graduates", "A coding test on HackerRank, a 30-minute recruiter chat, a 30 to 45 minute technical interview with an engineer, then two one-hour interviews, learning and decomposition, and a hiring manager interview based on them [[pal_students]]"],
          ["Palantir, reported for strategists", "A talk about motivation, a vague problem, a new query language or a data case [[pf_pal]]. Lately some candidates build a demo in Foundry at home and record a short video about it. A prep guide calls this recent and not universal [[ac_palds tally_fde]]"],
          ["Palantir's partner firms", "Firms that deliver Foundry projects for clients, such as Unit8, hire deployment strategists too, and run their own interviews [[unit8 tally_fde]]. Two reports from partner firms, both for engineering titles, had live coding or a coding project in Foundry [[tally_fde]]"],
          ["Sierra", "Values, a take-home that you present, a talk about designing an agent, the hiring manager [[ac_sierra]]"],
          ["Cursor", "Teach a large group with a live demo, then defend the result of a pilot to executives. No coding [[ac_cursor]]"],
          ["OpenAI", "Fast questions on product and project decisions, then a presentation [[c_oaids]]"],
          ["Mistral, printed", "Most 2026 postings: 45 minutes on business sense, 60 minutes deep on LLMs, a panel on work that you prepare at home, a 30 minute value talk, then references. One Palo Alto posting for physics uses the panel for a customer meeting to play and a use case to scope [[mistral mistral_jobs]]"]
        ]
      },
      more: [
        "**Foundry is Palantir's data platform.** Palantir's own title is deployment strategist. [[pal_ds_pay]] \"Foundry deployment strategist\" is a title used by its partner firms, not by Palantir. [[tally_fde unit8]] Unit8's posting for the United States asked for deep hands-on skill in Foundry and in AIP, Palantir's AI platform. [[unit8]]",
        "**Pay.** Palantir's own postings in Chicago pay deployment strategists $110,000 to $170,000 a year, and forward deployed software engineers $135,000 to $200,000. Both may add restricted stock. [[pal_ds_pay pal_fdse_pay]] Unit8's posting paid $130,000 to $180,000 before it was removed in October 2026. [[unit8]]"
      ],
      breaks: [
        "Talking about the technology to people who asked about money.",
        "A result with no \"before\". Nobody can tell what changed.",
        "Being vague about why you want this job. One person with an offer for this job at Palantir warns that they can tell at once if you did not prepare. [[c_palds]]"
      ],
      checks: [
        "Prepare one example of a pilot result with before, after, cost, and what else could explain it.",
        "Teach something to a group of three or more people, and ask them what was unclear.",
        "Write one page for an executive: the result, the decision that you want, the risk.",
        "For Palantir or a partner firm, be ready to build a small thing in Foundry and to show it in a short recorded video. Partner firms test the hands-on work that their client projects need. [[tally_fde]]"
      ],
      next: [
        { q: "\"How do you get people to use it?\"", a: "Start with one team that wants it. Let them show it to the others." },
        { q: "\"What if it does not pay?\"", a: "Say so, and say where it might. That is worth something to them, too." }
      ],
      q: "How would you show a customer that a pilot was worth the money?",
      a: "I agree on the measure before the pilot starts, because afterwards everybody chooses the number they like. Say 40 people write reports, and each one takes about two hours. I'd time ten real reports first, so we have a \"before\" that nobody can argue with. After four weeks I time ten more. Say it's now one hour and a quarter. That saves 45 minutes a report. With 40 people and three reports a week each, it's 90 hours a week. Then I'm careful with the claim. Saved hours are not saved money, unless something else gets done in them. So I ask the manager what happened with the time, and I use their answer. I also say what doesn't fit. \"Two people became slower, and here's why.\" At the end I show one page: before, after, what it cost, what we don't know, and what I'd do next. If the honest number is small, I say that too. A leader who was once shown a wrong number won't sign a second time.",
      basis: "know",
      s: "ac_cursor ac_sierra"
    },
    {
      id: "ask",
      group: "end",
      imp: "more",
      title: "The questions you ask them",
      see: "support#t-g-ask",
      what: "Every round ends with \"What questions do you have?\" It is still part of the interview. Good questions show that you already think about the work, and the answers tell you if the job is a good one.",
      table: {
        head: ["Ask", "A good sign", "A warning"],
        rows: [
          ["How many account executives does each solutions engineer support?", "A clear number, about four or fewer", "\"It depends\", and nobody knows"],
          ["Who looks after the demo system?", "A named person or team", "\"Everybody has their own\""],
          ["How many pilots did you run last quarter, and how many became customers?", "They know both numbers", "They count only the pilots"],
          ["Who owns the code when a project ends?", "A named team", "You, for every customer, for ever"],
          ["Tell me about the last deal or project that went badly.", "A real one, and what changed", "\"We can't think of one\""]
        ]
      },
      more: ["**Why this tag.** It is in every round. A Cresta recruiter sees it come up in the feedback again and again when someone asked nothing. [[cresta]] The first three questions come from a staffing firm's list. [[kore1]] The number four is from a 2023 article by the head of a software company, who gives no source. [[psc_metric]] At Sourcegraph it was three. [[sourcegraph_nums]]"],
      breaks: [
        "\"No, you've answered everything.\"",
        "Asking the final panel what the job is. A solutions architect candidate at VMware did that in 2023. In the feedback call it was named as one of two reasons for the no. [[hn_vmware]] Ask the recruiter and the manager, early.",
        "Questions that the website answers.",
        "Only questions about pay and holidays.",
        "The same question to all five people."
      ],
      checks: [
        "Prepare two questions for each kind of person: recruiter, manager, colleague, executive.",
        "Write down one thing that they say in the round, and ask about that. It is always the best question.",
        "Keep pay and holidays for the recruiter."
      ],
      next: [
        { q: "There is time for only one question.", a: "\"What would the person in this job have to do in the first six months for you to say that it was a good choice?\"" }
      ],
      q: "What questions do you have for us?",
      a: "\"Three, if we have time. First, you said earlier that security reviews slow down most of your deals. Who works on those today, and would that be part of this job? Second, tell me about the last pilot that didn't turn into a customer. What did the team learn from it? I ask because I'd like to know how you talk about things that went wrong. And third, think of the best person you've had in this role. What did they do that others didn't?\" Then I listen, and I ask one more thing about whatever sounded most honest. If only a minute is left, I take the third one. For the manager I'd add how success is measured, and by whom. For a future colleague I'd ask what they spent yesterday on. That gives a better picture of the job than any posting. At the end I ask about the next step and the date, and I thank them.",
      basis: "sample",
      s: "cresta kore1"
    },
    {
      id: "pay",
      group: "end",
      imp: "less",
      title: "Pay",
      terms: ["on-target-earnings", "sales-quota", "sales-pipeline"],
      what: "Many solutions engineer jobs pay a base and a variable part. The two together are called **on-target earnings** (OTE). You get the full amount only if the target is met, so ask how often that happens. Forward deployed jobs are often paid like engineering jobs, with a base and company stock.",
      table: {
        head: ["Example", "What was printed"],
        rows: [
          ["Usual split for solutions engineers", "70/30, 75/25 or 80/20 [[psc_pay]]"],
          ["Fivetran, customer solutions architect", "80% base and 20% variable [[fivetran]]"],
          ["Backblaze, solutions engineer", "$99,000 to $108,000 base, plus variable pay and company stock [[backblaze]]"],
          ["Sales engineers in the US, official count, May 2025", "Half earn more and half less than $124,900 [[kore1]]"],
          ["Sales engineers in the US, a pay site, June 2026", "Half earn more and half less than $145,000 base, and $203,000 if the target is met. About 60% meet it [[quota]]"],
          ["Cresta, senior forward deployed engineer (AI agent), US remote", "$185,000 to $235,000 base [[cresta_job]]"]
        ]
      },
      more: ["**Why this tag.** Pay comes up in the first call and at the end. It is rarely a test, but a number that you say too early can cost you."],
      breaks: [
        "Comparing one job's base with another job's total.",
        "Naming a number before you know the split.",
        "Accepting on the phone, on the same day."
      ],
      checks: [
        "Write down your lowest base, and keep it apart from the total.",
        "Ask four things: the split, what the variable part is tied to, how many people reached the target last year, and what happens in the first months.",
        "Ask if the target is your own or shared by the team. [[kore1]]"
      ],
      next: [
        { q: "\"Would you take less for a great team?\"", a: "\"The range we talked about works for me. Let's first see if it's the right job for both of us.\"" }
      ],
      q: "What are your pay expectations?",
      a: "\"I'd like to understand the job a bit better before I name a number. What range have you set for it, and how is it split between base and variable?\" Most recruiters answer that, and often it's in the posting already. If it fits, I say so. \"That range works for me. Where I'd land in it depends on the split, and on what the variable part is tied to.\" If they need a number first, I give a base, not a total. \"For the base, I'm looking at this range.\" I choose a range where I'd be happy at the lower end, because that's often where the offer starts. Then I ask one more question. \"How many people on the team reached their target last year?\" If it was most of them, the total is real. If it was a few, I count only the base. I stay friendly about it. It's a normal question in this kind of job, and people in sales respect it.",
      basis: "sample",
      s: "psc_pay kore1 quota"
    },
    {
      id: "close",
      group: "end",
      imp: "less",
      title: "References, timing and the offer",
      terms: ["back-channel-reference"],
      what: "After the last round they check your story, compare people and decide. Some employers ask for references earlier than you may expect. Many also ask people you did not name.",
      table: {
        head: ["Employer", "What it says about timing or references"],
        rows: [
          ["AWS", "Tries to answer within two business days after the phone interview [[aws_hire]]"],
          ["OpenAI", "An answer within a week after the final interviews. May ask for references then [[openai]]"],
          ["PostHog", "Aims to answer within 48 hours after its paid day [[posthog]]"],
          ["Databricks", "Aims to give feedback within 48 hours after the last interview, and says that the whole process typically takes two to three months [[dbx_prep]]. References come after the presentation, before the offer [[dbx_pdf]]"],
          ["Anthropic", "References may be asked for early, says a prep guide [[ac_anth]]"]
        ]
      },
      more: ["**Why this tag.** 67% of managers in the survey asked people they knew about a candidate, and 60% took formal references. [[survey]] You cannot practice this part, but you can prepare it in an hour."],
      breaks: [
        "Asking a former manager for a reference on the day it is needed.",
        "Using another offer as a threat.",
        "Going silent after a rejection. Teams do come back."
      ],
      checks: [
        "Ask three people now: a manager, a close colleague, and somebody from the customer's side. A salesperson who worked with you is a good choice as well. [[psc_inside]]",
        "Send each of them the posting and two things that they saw you do.",
        "Write a thank-you note of three lines within a day. Name one thing from the talk."
      ],
      next: [
        { q: "\"Can you decide by tomorrow?\"", a: "\"I'm very interested. I'd like to read it properly and answer by Friday. Is that possible?\"" },
        { q: "You are turned down.", a: "Thank them, and ask one question: \"What one thing should I work on?\" Some will answer." }
      ],
      q: "Another company has made you an offer. How do you tell the one you like more?",
      a: "I tell the recruiter the same day, and I keep it simple and true. \"I want to be open with you. I have an offer from another company, and they need an answer by the 14th. Your job is the one I'd like most, because of the work with customers that we talked about. Is there a way to finish the last step before then?\" I name the date, because that's what they can work with. I name the other company only if they ask and I don't mind. I don't name the pay unless it helps, and I never invent an offer. If they can't be faster, I ask the other company for a few more days. That's a normal request. If they do speed up, I still prepare the last round as if there were no offer. And if it doesn't work out, I've lost nothing by saying it early. Recruiters move between companies, and they remember who was straight with them.",
      basis: "know",
      s: "openai aws_hire"
    },
    {
      id: "leaveout",
      group: "end",
      imp: "skip",
      title: "What you can leave out",
      terms: ["bant", "meddpicc"],
      what: "These things appear in many guides, but we found little sign of them in postings, employers' pages or reports. Leave them until everything else is easy.",
      table: {
        head: ["Leave out", "Because"],
        rows: [
          ["Saying MEDDPICC letter by letter", "Only 2 of the 32 employers in our count name it [[tally]]. Backblaze is not in that count, and lists it as a plus [[backblaze]]. For the others, know what it is for"],
          ["Hard algorithm puzzles", "Solutions engineers can leave them out. For forward deployed jobs, learn the eight patterns in \"When the coding round is a puzzle\", and stop there. Scale AI is harder [[c_scale]]"],
          ["Brain teasers", "AWS says that it avoids them [[aws_hire]]"],
          ["Learning 200 cloud services", "A former AWS hiring manager calls it wasted effort [[exaws]]"],
          ["A plan for your first 90 days", "None of the 54 jobs that print their steps asks for one, and no report that we could read names it [[tally]]"],
          ["Studying for personality and thinking tests in general", "Each was used by just under 20% of managers [[survey]]. But when an employer requires one, it is not optional. Veeva requires a personality test [[veeva]], Shopify starts with an online assessment [[shopify_psa]], and AWS has a work style test [[aws_hire]]. Google's customer engineer loop has a general cognitive ability interview [[iga_gce]]. See Online tests"]
        ]
      },
      breaks: ["Spending the last evening on these, because they feel like studying. Speaking out loud feels worse, and helps more."],
      checks: [
        "Look at your list of things to learn. Cross out what no round on your own list will ask for.",
        "Use the time for one more practice run, out loud, with another person."
      ],
      q: "You have one week before the interviews. What do you leave out?",
      a: "I start from the rounds, not from the subject. I write down what each round will ask me to do, and I leave out everything that none of them needs. For most of these jobs, that means no hard algorithm puzzles, no long lists of cloud services, and no sales method by heart. What stays is short. On two days I practice the demo or the talk out loud, once with a friend who interrupts. On one day I do vague problems, or a design, with a timer. On one day I write small programs on messy data, if there's a coding round. On one day I tell my six stories, and I cut each one to two minutes. One evening goes to the company: use the product, read a customer story, write three questions. The last evening is free. If I'm not sure whether something belongs on the list, I ask the recruiter. That costs one email, and it can save me two days.",
      basis: "know",
      s: "tally exaws"
    }
  ]);
})();
